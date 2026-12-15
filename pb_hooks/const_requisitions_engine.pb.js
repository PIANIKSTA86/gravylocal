/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — const_requisitions_engine.pb.js
 * Motor de Requisiciones de Obra:
 * POST /api/const/requisitions/{id}/approve
 * - RBAC explícito + prevención de doble aprobación (TOCTOU) dentro de transacción
 * - Valida existencias en bodega de obra (inventory_stock)
 * - Genera SALIDA en inventory_movements e inventory_movement_lines
 * - Contabiliza Débito Costo de Obra (71xx/15xx + cost_center_id) vs Crédito Inventario (14xx)
 */

routerAdd("POST", "/api/const/requisitions/{id}/approve", (e) => {
  try {
    const authRecord = e.auth;
    if (!authRecord) {
      return e.json(401, { ok: false, message: "No autenticado." });
    }

    // RBAC
    let role = "superadmin";
    try {
      const colName = authRecord.collection ? (typeof authRecord.collection === "function" ? authRecord.collection().name : authRecord.collection.name) : "";
      if (colName !== "_superusers" && colName !== "_admins") {
        role = String(authRecord.getString("role") || "").toLowerCase().trim();
      }
    } catch (_) {}
    const ALLOWED = ["superadmin", "administrador", "admin", "contador", "auxiliar"];
    if (role && ALLOWED.indexOf(role) === -1) {
      return e.json(403, { ok: false, message: "No tienes permisos para aprobar salidas de almacén de obra." });
    }

    const reqId = String(e.request.pathValue("id") || "").trim();
    if (!reqId) {
      return e.json(400, { ok: false, message: "ID de requisición requerido." });
    }

    let totalCost = 0;
    const warnings = [];

    $app.runInTransaction((txApp) => {
      const reqRec = txApp.findRecordById("const_requisitions", reqId);
      if (reqRec.getString("status") !== "draft") {
        throw new Error("Solo se pueden aprobar requisiciones en borrador.");
      }
      if (!String(reqRec.getString("requested_by") || "").trim()) {
        throw new Error("El solicitante es obligatorio para aprobar la requisición.");
      }

      const projectRec = txApp.findRecordById("const_projects", reqRec.getString("project_id"));
      const warehouseId = reqRec.getString("warehouse_id") || projectRec.getString("warehouse_id");
      if (!warehouseId) {
        throw new Error("La obra o requisición no tiene bodega de obra asignada.");
      }

      const lines = txApp.findRecordsByFilter(
        "const_requisition_lines",
        "requisition_id = {:rid}",
        "",
        500,
        0,
        { rid: reqId }
      );
      if (!lines || lines.length === 0) {
        throw new Error("La requisición no tiene líneas de materiales.");
      }

      const movLinesPayload = [];
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const productId = line.getString("product_id");
        if (!String(line.getString("apu_item_id") || "").trim()) {
          throw new Error("Todas las líneas deben tener un Ítem APU Destino asignado.");
        }
        const qty = Number(line.getFloat("qty") || 0);
        if (qty <= 0) {
          throw new Error("Todas las cantidades de la requisición deben ser mayores a 0.");
        }

        let stockRec = null;
        try {
          stockRec = txApp.findFirstRecordByFilter(
            "inventory_stock",
            "product_id = {:pid} && warehouse_id = {:wid}",
            { pid: productId, wid: warehouseId }
          );
        } catch (_) {
          stockRec = null;
        }

        const onHand = stockRec ? Number(stockRec.getFloat("qty_on_hand") || 0) : 0;
        if (!stockRec || onHand < qty) {
          const prodRec = txApp.findRecordById("products", productId);
          throw new Error("Stock insuficiente en bodega de obra para " + prodRec.getString("name") + " (disponible: " + onHand + ", solicitado: " + qty + ").");
        }

        const avgCost = Number(stockRec.getFloat("avg_cost") || line.getFloat("unit_cost") || 0);
        const lineTotal = Number((qty * avgCost).toFixed(2));
        totalCost += lineTotal;

        stockRec.set("qty_on_hand", Number((onHand - qty).toFixed(4)));
        stockRec.set("last_mov_date", reqRec.getString("date"));
        txApp.save(stockRec);

        line.set("unit_cost", avgCost);
        line.set("line_total", lineTotal);
        txApp.save(line);

        movLinesPayload.push({
          product_id: productId,
          qty: qty,
          unit_cost: avgCost,
          line_total: lineTotal,
        });
      }

      const authDefaultBranchId = (() => {
        try {
          const b = String(authRecord ? authRecord.getString("default_branch_id") : "").trim();
          return /^[a-z0-9]{15}$/.test(b) ? b : "";
        } catch (_) {
          return "";
        }
      })();
      const effectiveBranchId = String(projectRec.getString("branch_id") || authDefaultBranchId || "").trim();

      const movCol = txApp.findCollectionByNameOrId("inventory_movements");
      const movRec = new Record(movCol);
      movRec.set("number", "REQ-" + reqRec.getString("number"));
      movRec.set("mov_type", "SALIDA");
      movRec.set("date", reqRec.getString("date"));
      movRec.set("warehouse_id", warehouseId);
      movRec.set("notes", "Salida de obra " + projectRec.getString("code") + " - Req " + reqRec.getString("number"));
      movRec.set("status", "applied");
      if (effectiveBranchId) movRec.set("branch_id", effectiveBranchId);
      txApp.save(movRec);

      const movLineCol = txApp.findCollectionByNameOrId("inventory_movement_lines");
      for (let j = 0; j < movLinesPayload.length; j++) {
        const ml = new Record(movLineCol);
        ml.set("movement_id", movRec.id);
        ml.set("product_id", movLinesPayload[j].product_id);
        ml.set("qty", movLinesPayload[j].qty);
        ml.set("unit_cost", movLinesPayload[j].unit_cost);
        ml.set("line_total", movLinesPayload[j].line_total);
        txApp.save(ml);
      }

      let createdTxId = "";
      const accCost = projectRec.getString("account_cost_id");
      const accInv = projectRec.getString("account_inv_id");
      if (accCost && accInv && totalCost > 0) {
        let txTypeId = "";
        try {
          const tt = txApp.findFirstRecordByFilter("transaction_types", "code = 'CO' || code = 'INV' || code = 'CD'", {});
          if (tt) txTypeId = tt.id;
        } catch (_) {}

        const txCol = txApp.findCollectionByNameOrId("transactions");
        const txRec = new Record(txCol);
        txRec.set("number", "CONST-REQ-" + reqRec.getString("number"));
        txRec.set("date", reqRec.getString("date"));
        txRec.set("description", "Consumo materiales obra " + projectRec.getString("name") + " (" + reqRec.getString("number") + ")");
        txRec.set("status", "active");
        if (txTypeId) txRec.set("tx_type_id", txTypeId);
        if (effectiveBranchId) txRec.set("branch_id", effectiveBranchId);
        if (projectRec.getString("cost_center_id")) txRec.set("cost_center_id", projectRec.getString("cost_center_id"));
        txApp.save(txRec);
        createdTxId = txRec.id;

        const txLineCol = txApp.findCollectionByNameOrId("tx_lines");
        const ccId = projectRec.getString("cost_center_id");

        const debitLine = new Record(txLineCol);
        debitLine.set("tx_id", txRec.id);
        debitLine.set("account_id", accCost);
        debitLine.set("debit", Number(totalCost.toFixed(2)));
        debitLine.set("credit", 0);
        debitLine.set("description", "Costo materiales obra " + projectRec.getString("code"));
        debitLine.set("line_order", 1);
        if (ccId) debitLine.set("cost_center_id", ccId);
        if (effectiveBranchId) debitLine.set("branch_id", effectiveBranchId);
        txApp.save(debitLine);

        const creditLine = new Record(txLineCol);
        creditLine.set("tx_id", txRec.id);
        creditLine.set("account_id", accInv);
        creditLine.set("debit", 0);
        creditLine.set("credit", Number(totalCost.toFixed(2)));
        creditLine.set("description", "Salida almacén de obra " + projectRec.getString("code"));
        creditLine.set("line_order", 2);
        if (ccId) creditLine.set("cost_center_id", ccId);
        if (effectiveBranchId) creditLine.set("branch_id", effectiveBranchId);
        txApp.save(creditLine);

        movRec.set("tx_id", createdTxId);
        txApp.save(movRec);
      } else if (totalCost > 0) {
        warnings.push("Salida de inventario aplicada sin asiento contable: configura Cuenta Costo (71xx) e Inventario (14xx) en la obra.");
      }

      reqRec.set("status", "approved");
      reqRec.set("inv_movement_id", movRec.id);
      if (createdTxId) reqRec.set("tx_id", createdTxId);
      reqRec.set("total_cost", Number(totalCost.toFixed(2)));
      txApp.save(reqRec);
    });

    return e.json(200, {
      ok: true,
      requisition_id: reqId,
      total_cost: Number(totalCost.toFixed(2)),
      warnings: warnings,
    });
  } catch (err) {
    return e.json(400, { ok: false, message: String(err && err.message ? err.message : err) });
  }
});
