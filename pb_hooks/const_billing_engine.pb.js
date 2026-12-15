/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — const_billing_engine.pb.js
 * Motor de Facturación de Actas de Avance de Obra (AIU y Todo Costo - Colombia):
 * POST /api/const/acts/{id}/invoice
 * - RBAC estricto + prevención de doble facturación (TOCTOU) dentro de transacción
 * - AIU: IVA 19% exclusivamente sobre Utilidad (Art. 462-1 E.T. / Dto. 1372/1992)
 * - Todo Costo: IVA 19% sobre base gravable total
 * - Amortiza Anticipo (PUC 2805), descuenta Retegarantía (PUC 1345/1380) y ReteFuente
 * - Genera `invoices` + `invoice_lines` con campos exactos (`subtotal`, `total`, `line_order`)
 */

routerAdd("POST", "/api/const/acts/{id}/invoice", (e) => {
  try {
    const authRecord = e.auth;
    if (!authRecord) {
      return e.json(401, { ok: false, message: "No autenticado." });
    }

    let role = "superadmin";
    try {
      const colName = authRecord.collection ? (typeof authRecord.collection === "function" ? authRecord.collection().name : authRecord.collection.name) : "";
      if (colName !== "_superusers" && colName !== "_admins") {
        role = String(authRecord.getString("role") || "").toLowerCase().trim();
      }
    } catch (_) {}
    const ALLOWED = ["superadmin", "administrador", "admin", "contador"];
    if (role && ALLOWED.indexOf(role) === -1) {
      return e.json(403, { ok: false, message: "Solo roles administrativos o contables pueden facturar Actas de Obra." });
    }

    const actId = String(e.request.pathValue("id") || "").trim();
    if (!actId) {
      return e.json(400, { ok: false, message: "ID de acta requerido." });
    }

    let createdInvoiceId = "";
    let breakdown = null;

    $app.runInTransaction((txApp) => {
      const act = txApp.findRecordById("const_progress_acts", actId);
      const st = act.getString("status");
      if (st === "pending_billing" || st === "invoiced" || st === "voided") {
        throw new Error("El acta ya fue enviada a Ventas, facturada o anulada.");
      }

      const project = txApp.findRecordById("const_projects", act.getString("project_id"));
      const lines = txApp.findRecordsByFilter("const_progress_act_lines", "act_id = {:aid}", "", 500, 0, { aid: actId });
      if (!lines || lines.length === 0) {
        throw new Error("El acta no tiene líneas de avance registradas.");
      }

      let grossAmount = 0;
      for (let i = 0; i < lines.length; i++) {
        const qty = Number(lines[i].getFloat("current_qty") || 0);
        const price = Number(lines[i].getFloat("unit_price") || 0);
        if (qty < 0 || price < 0) {
          throw new Error("Las cantidades y precios del acta no pueden ser negativos.");
        }
        grossAmount += Number((qty * price).toFixed(2));
      }
      grossAmount = Number(grossAmount.toFixed(2));
      if (grossAmount <= 0) {
        throw new Error("El valor ejecutado del acta debe ser mayor a 0.");
      }

      const contractType = project.getString("contract_type") || "AIU";
      const pctA = Number(project.getFloat("pct_admin") || 0);
      const pctI = Number(project.getFloat("pct_imprevistos") || 0);
      const pctU = Number(project.getFloat("pct_utilidad") || 0);

      let adminAmount = 0;
      let impAmount = 0;
      let utilAmount = 0;
      let ivaAmount = 0;

      if (contractType === "AIU") {
        adminAmount = Number(((grossAmount * pctA) / 100).toFixed(2));
        impAmount   = Number(((grossAmount * pctI) / 100).toFixed(2));
        utilAmount  = Number(((grossAmount * pctU) / 100).toFixed(2));
        ivaAmount   = Number((utilAmount * 0.19).toFixed(2));
      } else {
        ivaAmount   = Number((grossAmount * 0.19).toFixed(2));
      }

      const subtotal = Number((grossAmount + adminAmount + impAmount + utilAmount).toFixed(2));
      const totalFactura = Number((subtotal + ivaAmount).toFixed(2));

      const retePct = Math.max(0, Number(project.getFloat("retefuente_pct") || 0));
      const retefuenteAmount = Number(((subtotal * retePct) / 100).toFixed(2));

      const advPct = Number(project.getFloat("advance_pct") || 0);
      const advPending = Math.max(0, Number(project.getFloat("advance_total") || 0) - Number(project.getFloat("advance_amortized") || 0));
      const advAmortization = Math.min(advPending, Number(((subtotal * advPct) / 100).toFixed(2)));

      const retGarPct = Number(project.getFloat("retention_pct") || 0);
      const retentionAmount = Number(((subtotal * retGarPct) / 100).toFixed(2));

      const netPayable = Number(Math.max(0, totalFactura - retefuenteAmount - advAmortization - retentionAmount).toFixed(2));

      let warehouseId = project.getString("warehouse_id");
      if (!warehouseId) {
        try {
          const wh = txApp.findFirstRecordByFilter("warehouses", "active = true", {});
          warehouseId = wh ? wh.id : "";
        } catch (_) {}
      }
      if (!warehouseId) {
        throw new Error("La obra no tiene una bodega asignada y no se encontró una bodega activa para emitir la factura.");
      }

      const invCol = txApp.findCollectionByNameOrId("invoices");
      const invRec = new Record(invCol);
      invRec.set("number", "BORR-ACTA-" + act.getString("code"));
      invRec.set("customer_id", project.getString("client_id"));
      invRec.set("warehouse_id", warehouseId);
      const authDefaultBranchId = (() => {
        try {
          const b = String(authRecord ? authRecord.getString("default_branch_id") : "").trim();
          return /^[a-z0-9]{15}$/.test(b) ? b : "";
        } catch (_) {
          return "";
        }
      })();
      const effectiveBranchId = String(project.getString("branch_id") || authDefaultBranchId || "").trim();
      if (effectiveBranchId) invRec.set("branch_id", effectiveBranchId);
      if (project.getString("cost_center_id")) invRec.set("cost_center_id", project.getString("cost_center_id"));
      invRec.set("date", act.getString("date"));
      invRec.set("due_date", act.getString("date"));
      invRec.set("payment_method", "CREDITO");
      invRec.set("status", "draft");
      invRec.set("subtotal", subtotal);
      invRec.set("iva_total", ivaAmount);
      invRec.set("ret_total", retefuenteAmount);
      invRec.set("total", totalFactura);
      invRec.set("payable_total", netPayable);
      const aiuMeta = contractType === "AIU" ? {
        type: "aiu",
        contractObject: project.getString("name") || "Contrato de Obra",
        contractNumber: project.getString("contract_number") || project.getString("code") || "",
        contractDate: (project.getString("start_date") || project.getString("created") || "").slice(0, 10),
        workType: project.getString("work_type") || "Obra Civil / Construcción",
        actNumber: act.getInt("act_number"),
        pctA: pctA,
        pctI: pctI,
        pctU: pctU,
        baseCost: grossAmount
      } : null;
      const aiuTag = aiuMeta ? "[DIAN_SPECIAL_OP:" + JSON.stringify(aiuMeta) + "] " : "";
      invRec.set(
        "notes",
        aiuTag + "Factura Acta #" + act.getInt("act_number") + " - Obra: " + project.getString("name") +
        " | Modalidad: " + contractType +
        (contractType === "AIU" ? " (IVA 19% sobre Utilidad Art. 462-1 ET)" : "") +
        " | Amort. Anticipo: $" + advAmortization + " | Retegarantía: $" + retentionAmount
      );
      txApp.save(invRec);
      createdInvoiceId = invRec.id;

      const invLineCol = txApp.findCollectionByNameOrId("invoice_lines");
      let lineOrder = 1;
      const addInvLine = (desc, amount, ivaPct, ivaVal) => {
        if (amount <= 0) return;
        const l = new Record(invLineCol);
        l.set("invoice_id", invRec.id);
        l.set("line_order", lineOrder++);
        l.set("description", desc);
        l.set("qty", 1);
        l.set("unit_price", amount);
        l.set("discount_rate", 0);
        l.set("discount_pct", 0);
        l.set("iva_rate", ivaPct);
        l.set("iva_amount", ivaVal);
        l.set("subtotal", amount);
        l.set("total", Number((amount + ivaVal).toFixed(2)));
        txApp.save(l);
      };

      if (contractType === "AIU") {
        addInvLine("Costo Directo de Obra - Acta #" + act.getInt("act_number"), grossAmount, 0, 0);
        addInvLine("Administración (" + pctA + "%)", adminAmount, 0, 0);
        addInvLine("Imprevistos (" + pctI + "%)", impAmount, 0, 0);
        addInvLine("Utilidad (" + pctU + "%)", utilAmount, 19, ivaAmount);
      } else {
        addInvLine("Ejecución de Obra - Acta #" + act.getInt("act_number"), grossAmount, 19, ivaAmount);
      }

      act.set("gross_amount", grossAmount);
      act.set("admin_amount", adminAmount);
      act.set("imprevistos_amount", impAmount);
      act.set("utilidad_amount", utilAmount);
      act.set("iva_amount", ivaAmount);
      act.set("retefuente_amount", retefuenteAmount);
      act.set("advance_amortization", advAmortization);
      act.set("retention_amount", retentionAmount);
      act.set("net_payable", netPayable);
      act.set("invoice_id", createdInvoiceId);
      act.set("status", "pending_billing");
      txApp.save(act);

      breakdown = {
        gross_amount: grossAmount,
        admin_amount: adminAmount,
        imprevistos_amount: impAmount,
        utilidad_amount: utilAmount,
        iva_amount: ivaAmount,
        retefuente_amount: retefuenteAmount,
        advance_amortization: advAmortization,
        retention_amount: retentionAmount,
        net_payable: netPayable,
      };
    });

    return e.json(200, {
      ok: true,
      act_id: actId,
      invoice_id: createdInvoiceId,
      status: "pending_billing",
      breakdown: breakdown,
    });
  } catch (err) {
    return e.json(400, { ok: false, message: String(err && err.message ? err.message : err) });
  }
});

// ── Sincronización bidireccional Ventas (invoices) <-> Actas de Obra ────────
// Cada callback es autocontenido para cumplir con el VM aislado de PocketBase.
onRecordUpdateRequest((e) => {
  e.next();
  const inv = e.record;
  if (!inv) return;
  try {
    const invStatus = String(inv.getString("status") || "").toLowerCase();
    const acts = $app.findRecordsByFilter("const_progress_acts", "invoice_id = {:iid}", "", 20, 0, { iid: inv.id }) || [];
    if (acts.length === 0) return;

    for (let i = 0; i < acts.length; i++) {
      const act = acts[i];
      const actStatus = act.getString("status");
      if (invStatus === "posted" && actStatus === "pending_billing") {
        const lines = $app.findRecordsByFilter("const_progress_act_lines", "act_id = {:aid}", "", 500, 0, { aid: act.id }) || [];
        for (let j = 0; j < lines.length; j++) {
          const it = $app.findRecordById("const_apu_items", lines[j].getString("apu_item_id"));
          const newExec = Number(it.getFloat("executed_qty") || 0) + Number(lines[j].getFloat("current_qty") || 0);
          it.set("executed_qty", Number(newExec.toFixed(4)));
          $app.save(it);
        }
        const project = $app.findRecordById("const_projects", act.getString("project_id"));
        const advAmort = Number(act.getFloat("advance_amortization") || 0);
        if (advAmort > 0) {
          project.set("advance_amortized", Number((Number(project.getFloat("advance_amortized") || 0) + advAmort).toFixed(2)));
          $app.save(project);
        }
        if (inv.getString("tx_id")) act.set("tx_id", inv.getString("tx_id"));
        act.set("status", "invoiced");
        $app.save(act);
      } else if ((invStatus === "voided" || invStatus === "cancelled") && (actStatus === "pending_billing" || actStatus === "invoiced")) {
        if (actStatus === "invoiced") {
          const lines = $app.findRecordsByFilter("const_progress_act_lines", "act_id = {:aid}", "", 500, 0, { aid: act.id }) || [];
          for (let j = 0; j < lines.length; j++) {
            const it = $app.findRecordById("const_apu_items", lines[j].getString("apu_item_id"));
            const newExec = Math.max(0, Number(it.getFloat("executed_qty") || 0) - Number(lines[j].getFloat("current_qty") || 0));
            it.set("executed_qty", Number(newExec.toFixed(4)));
            $app.save(it);
          }
          const project = $app.findRecordById("const_projects", act.getString("project_id"));
          const advAmort = Number(act.getFloat("advance_amortization") || 0);
          if (advAmort > 0) {
            project.set("advance_amortized", Number(Math.max(0, Number(project.getFloat("advance_amortized") || 0) - advAmort).toFixed(2)));
            $app.save(project);
          }
        }
        act.set("status", "approved");
        act.set("invoice_id", "");
        act.set("tx_id", "");
        $app.save(act);
      }
    }
  } catch (err) {
    console.log("[GRAVY-CONST] Error sincronizando factura con acta: " + err);
  }
}, "invoices");

onRecordDeleteRequest((e) => {
  const inv = e.record;
  const invId = inv ? inv.id : "";
  e.next();
  if (!invId) return;
  try {
    const acts = $app.findRecordsByFilter("const_progress_acts", "invoice_id = {:iid}", "", 20, 0, { iid: invId }) || [];
    for (let i = 0; i < acts.length; i++) {
      const act = acts[i];
      if (act.getString("status") === "pending_billing") {
        act.set("status", "approved");
        act.set("invoice_id", "");
        $app.save(act);
      }
    }
  } catch (err) {
    console.log("[GRAVY-CONST] Error revirtiendo acta al eliminar borrador de factura: " + err);
  }
}, "invoices");
