/// <reference path="../pb_data/types.d.ts" />

/**
 * GRAVY v2.0 — recalculate_stock.pb.js
 * Hook de PocketBase para recalcular todas las existencias y costos promedio.
 * Disponible para administradores (ADMIN y SUPERADMIN).
 * Optimizado: cálculo 100% en memoria + escritura por diferencias en transacción corta.
 */

routerAdd("POST", "/api/gravy/recalculate-stock", (e) => {
  const authRecord = e.auth;
  if (!authRecord) {
    return e.json(401, { message: "No autenticado en el servidor" });
  }

  const role = String(authRecord.getString("role") || "").toLowerCase().trim();
  if (role !== "superadmin" && role !== "admin") {
    return e.json(403, { message: "No tienes permisos para ejecutar esta acción (requiere ADMIN o SUPERADMIN)" });
  }

  try {
    console.log("[GRAVY-STOCK-RECALC] Iniciando recalculación optimizada de existencias y costos...");

    // 1. Precarga masiva en memoria (sin mantener bloqueo de escritura en SQLite)
    let stocks = [];
    try {
      stocks = $app.findRecordsByFilter("inventory_stock", "1=1", "", 150000);
    } catch (err) {
      console.warn("[Recalculate Stock] Error al obtener stocks: " + err.message);
    }

    let movements = [];
    try {
      movements = $app.findRecordsByFilter("inventory_movements", "status = 'applied'", "+date, +id", 150000);
    } catch (err) {
      console.warn("[Recalculate Stock] Error al obtener movimientos: " + err.message);
    }

    let allLines = [];
    try {
      allLines = $app.findRecordsByFilter("inventory_movement_lines", "1=1", "+line_order, +id", 500000);
    } catch (err) {
      console.warn("[Recalculate Stock] Error al obtener líneas: " + err.message);
    }

    let allProducts = [];
    try {
      allProducts = $app.findRecordsByFilter("products", "1=1", "", 150000);
    } catch (_) {}

    const linesByMov = {};
    for (let i = 0; i < allLines.length; i++) {
      const ln = allLines[i];
      const mId = ln.getString("movement_id");
      if (!linesByMov[mId]) linesByMov[mId] = [];
      linesByMov[mId].push(ln);
    }

    const productsById = {};
    for (let i = 0; i < allProducts.length; i++) {
      productsById[allProducts[i].id] = allProducts[i];
    }

    // 2. Estado inicial en memoria (reseteado a 0 en memoria, preservando registro original para diff)
    const stockMap = {}; // key -> { rec, origQty, origCost, origDate, qty, avg_cost, last_mov_date, isNew }
    for (let i = 0; i < stocks.length; i++) {
      const st = stocks[i];
      const key = st.getString("product_id") + "_" + st.getString("warehouse_id");
      stockMap[key] = {
        rec: st,
        prodId: st.getString("product_id"),
        whId: st.getString("warehouse_id"),
        origQty: st.getFloat("qty_on_hand") || 0,
        origCost: st.getFloat("avg_cost") || 0,
        origDate: st.getString("last_mov_date") || "",
        qty: 0,
        avg_cost: 0,
        last_mov_date: st.getString("last_mov_date") || "",
        isNew: false
      };
    }

    // Ordenamiento cronológico estricto
    const typePriority = {
      "ENTRADA": 1,
      "AJUSTE_POSITIVO": 1,
      "TRASLADO": 2,
      "SALIDA": 3,
      "AJUSTE_NEGATIVO": 3
    };
    movements.sort((a, b) => {
      const dateA = a.getString("date") || "";
      const dateB = b.getString("date") || "";
      if (dateA !== dateB) return dateA.localeCompare(dateB);

      const pA = typePriority[a.getString("mov_type")] || 4;
      const pB = typePriority[b.getString("mov_type")] || 4;
      if (pA !== pB) return pA - pB;

      const numA = a.getString("number") || "";
      const numB = b.getString("number") || "";
      if (numA !== numB) return numA.localeCompare(numB);

      return a.id.localeCompare(b.id);
    });

    let costingScope = "GLOBAL";
    try {
      const invSetting = $app.findFirstRecordByFilter("settings", "key = 'inventory_settings_v1'");
      if (invSetting) {
        const parsed = JSON.parse(invSetting.getString("value") || "{}");
        if (parsed.costing_scope) costingScope = parsed.costing_scope;
      }
    } catch (_) {}
    console.log("[GRAVY-STOCK-RECALC] Enfoque de costeo configurado: " + costingScope);

    const stockCollection = $app.findCollectionByNameOrId("inventory_stock");
    const globalStock = {}; // prodId -> { qty: 0, avg_cost: 0 }
    const modifiedLines = [];

    function adjustStockValues(prodId, whId, qtyDelta, unitCost, dateStr, isTransfer) {
      if (!prodId || !whId) return 0;
      const key = prodId + "_" + whId;
      let st = stockMap[key];

      if (!st) {
        st = {
          rec: new Record(stockCollection, {
            product_id: prodId,
            warehouse_id: whId,
            qty_on_hand: 0,
            avg_cost: 0,
            last_mov_date: dateStr
          }),
          prodId: prodId,
          whId: whId,
          origQty: 0,
          origCost: 0,
          origDate: "",
          qty: 0,
          avg_cost: 0,
          last_mov_date: dateStr,
          isNew: true
        };
        stockMap[key] = st;
      }

      const currentQty = st.qty;
      const currentCost = st.avg_cost;
      let newQty = currentQty + qtyDelta;
      let newCost = currentCost;

      if (costingScope === "GLOBAL") {
        const g = globalStock[prodId] || { qty: 0, avg_cost: 0 };
        const priorGQty = g.qty;
        const priorGCost = g.avg_cost;

        if (!isTransfer) {
          if (qtyDelta > 0 && unitCost !== null && unitCost !== undefined && unitCost > 0) {
            const newGQty = priorGQty + qtyDelta;
            if (newGQty > 0) {
              newCost = ((Math.max(0, priorGQty) * priorGCost) + (qtyDelta * unitCost)) / newGQty;
            } else {
              newCost = unitCost;
            }
            newCost = Math.round(newCost * 100) / 100;
            g.qty = newGQty;
            g.avg_cost = newCost;
          } else if (qtyDelta < 0) {
            g.qty += qtyDelta;
            newCost = g.avg_cost;
          }
          globalStock[prodId] = g;
        } else {
          newCost = g.avg_cost;
        }
      } else {
        if (qtyDelta > 0 && unitCost !== null && unitCost !== undefined && unitCost > 0) {
          if (newQty > 0) {
            newCost = ((currentQty * currentCost) + (qtyDelta * unitCost)) / newQty;
          } else {
            newCost = unitCost;
          }
          newCost = Math.round(newCost * 100) / 100;
        }
      }

      st.qty = newQty;
      st.avg_cost = newCost;
      st.last_mov_date = dateStr;

      return newCost;
    }

    // 3. Procesar movimientos 100% en memoria
    const defaultDate = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
    for (let i = 0; i < movements.length; i++) {
      const mov = movements[i];
      const movId = mov.id;
      const movType = mov.getString("mov_type");
      const whId = mov.getString("warehouse_id");
      const destWhId = mov.getString("dest_warehouse_id");
      const movDate = mov.getString("date") || defaultDate;
      const lines = linesByMov[movId] || [];

      for (let j = 0; j < lines.length; j++) {
        const line = lines[j];
        const prodId = line.getString("product_id");
        const qty = line.getFloat("qty") || 0;
        const cost = line.getFloat("unit_cost") || 0;

        if (movType === "ENTRADA" || movType === "AJUSTE_POSITIVO") {
          adjustStockValues(prodId, whId, qty, cost, movDate, false);
        } else if (movType === "SALIDA" || movType === "AJUSTE_NEGATIVO") {
          let exitCost = 0;
          if (costingScope === "GLOBAL") {
            const g = globalStock[prodId];
            exitCost = g && g.avg_cost > 0 ? g.avg_cost : cost;
          } else {
            const originStockRec = stockMap[prodId + "_" + whId];
            exitCost = originStockRec ? originStockRec.avg_cost : cost;
          }
          if (exitCost > 0 && Math.abs(cost - exitCost) > 0.009) {
            line.set("unit_cost", exitCost);
            modifiedLines.push(line);
          }
          adjustStockValues(prodId, whId, -qty, null, movDate, false);
        } else if (movType === "TRASLADO") {
          if (costingScope === "GLOBAL") {
            const g = globalStock[prodId] || { qty: 0, avg_cost: 0 };
            const transferCost = g.avg_cost > 0 ? g.avg_cost : (cost > 0 ? cost : 0);

            if (transferCost > 0 && Math.abs(cost - transferCost) > 0.009) {
              line.set("unit_cost", transferCost);
              modifiedLines.push(line);
            }

            adjustStockValues(prodId, whId, -qty, null, movDate, true);
            if (destWhId) {
              adjustStockValues(prodId, destWhId, qty, null, movDate, true);
            }
          } else {
            const originStockRec = stockMap[prodId + "_" + whId];
            const sourceAvgCost = originStockRec ? originStockRec.avg_cost : 0;
            const transferCost = sourceAvgCost > 0 ? sourceAvgCost : (cost > 0 ? cost : 0);

            if (transferCost > 0 && Math.abs(cost - transferCost) > 0.009) {
              line.set("unit_cost", transferCost);
              modifiedLines.push(line);
            }

            adjustStockValues(prodId, whId, -qty, null, movDate, true);
            if (destWhId) {
              adjustStockValues(prodId, destWhId, qty, transferCost, movDate, false);
            }
          }
        }
      }
    }

    // 4. Unificar costos globales y detectar cambios reales de productos
    const modifiedProducts = [];
    if (costingScope === "GLOBAL") {
      for (const k in stockMap) {
        const st = stockMap[k];
        const g = globalStock[st.prodId];
        if (g && g.avg_cost > 0) {
          st.avg_cost = g.avg_cost;
        }
      }
      for (const pId in globalStock) {
        const g = globalStock[pId];
        if (g && g.avg_cost > 0 && productsById[pId]) {
          const prodRec = productsById[pId];
          const oldPrice = prodRec.getFloat("cost_price") || 0;
          if (Math.abs(oldPrice - g.avg_cost) > 0.009) {
            prodRec.set("cost_price", g.avg_cost);
            modifiedProducts.push(prodRec);
          }
        }
      }
    } else {
      const latestProdCosts = {};
      for (const k in stockMap) {
        const st = stockMap[k];
        if (st.avg_cost > 0 && st.qty > 0) {
          latestProdCosts[st.prodId] = st.avg_cost;
        } else if (st.avg_cost > 0 && !latestProdCosts[st.prodId]) {
          latestProdCosts[st.prodId] = st.avg_cost;
        }
      }
      for (const pId in latestProdCosts) {
        if (productsById[pId]) {
          const prodRec = productsById[pId];
          const oldPrice = prodRec.getFloat("cost_price") || 0;
          if (Math.abs(oldPrice - latestProdCosts[pId]) > 0.009) {
            prodRec.set("cost_price", latestProdCosts[pId]);
            modifiedProducts.push(prodRec);
          }
        }
      }
    }

    // 5. Persistir únicamente registros nuevos o modificados dentro de una transacción breve
    $app.runInTransaction((txApp) => {
      for (const k in stockMap) {
        const st = stockMap[k];
        const changed = st.isNew
          || Math.abs(st.origQty - st.qty) > 0.0001
          || Math.abs(st.origCost - st.avg_cost) > 0.009
          || st.origDate !== st.last_mov_date;
        if (changed) {
          st.rec.set("qty_on_hand", st.qty);
          st.rec.set("avg_cost", st.avg_cost);
          st.rec.set("last_mov_date", st.last_mov_date);
          txApp.save(st.rec);
        }
      }

      for (let i = 0; i < modifiedLines.length; i++) {
        txApp.save(modifiedLines[i]);
      }

      for (let i = 0; i < modifiedProducts.length; i++) {
        txApp.save(modifiedProducts[i]);
      }
    });

    console.log("[GRAVY-STOCK-RECALC] Completado exitosamente.");
    return e.json(200, { success: true, message: "Existencias y costo promedio recalculados correctamente." });
  } catch (err) {
    console.error("[Recalculate Stock Hook Error]", err);
    return e.json(500, { message: "Error al recalcular stock: " + err.message });
  }
});
