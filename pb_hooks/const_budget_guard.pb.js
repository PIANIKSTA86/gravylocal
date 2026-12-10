/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — const_budget_guard.pb.js
 * Control Presupuestal (Presupuestado vs. Comprometido vs. Ejecutado):
 * - GET /api/const/projects/{id}/budget-vs-actual
 */

routerAdd("GET", "/api/const/projects/{id}/budget-vs-actual", (e) => {
  try {
    const authRecord = e.auth;
    if (!authRecord) {
      return e.json(401, { ok: false, message: "No autenticado. Inicia sesión nuevamente." });
    }

    const projectId = String(e.request.pathValue("id") || "").trim();
    if (!projectId) {
      return e.json(400, { ok: false, message: "ID de obra requerido." });
    }

    let project = null;
    try {
      project = $app.findRecordById("const_projects", projectId);
    } catch (_) {
      return e.json(404, { ok: false, message: "Obra no encontrada." });
    }

    let chapters = [];
    try {
      chapters = $app.findRecordsByFilter("const_chapters", "project_id = {:pid}", "order_index,code", 500, 0, { pid: projectId }) || [];
    } catch (_) {
      chapters = [];
    }

    let items = [];
    try {
      items = $app.findRecordsByFilter("const_apu_items", "project_id = {:pid}", "code", 1000, 0, { pid: projectId }) || [];
    } catch (_) {
      items = [];
    }

    // Requisiciones aprobadas de la obra
    const reqTotalByItem = {};
    let totalRequisitions = 0;
    try {
      const reqs = $app.findRecordsByFilter("const_requisitions", "project_id = {:pid} && status = 'approved'", "", 500, 0, { pid: projectId }) || [];
      for (let i = 0; i < reqs.length; i++) {
        const rLines = $app.findRecordsByFilter("const_requisition_lines", "requisition_id = {:rid}", "", 500, 0, { rid: reqs[i].id }) || [];
        for (let j = 0; j < rLines.length; j++) {
          const val = Number(rLines[j].getFloat("line_total") || 0);
          totalRequisitions += val;
          const itemId = rLines[j].getString("apu_item_id") || "_general";
          reqTotalByItem[itemId] = (reqTotalByItem[itemId] || 0) + val;
        }
      }
    } catch (_) {}

    // Órdenes de compra comprometidas
    let totalCommitted = 0;
    const committedByItem = {};
    try {
      const pos = $app.findRecordsByFilter("purchase_orders", "const_project_id = {:pid} && status != 'voided' && status != 'cancelled'", "", 500, 0, { pid: projectId }) || [];
      for (let i = 0; i < pos.length; i++) {
        const val = Number(pos[i].getFloat("total") || 0);
        totalCommitted += val;
        const itemId = pos[i].getString("const_apu_item_id") || "_general";
        committedByItem[itemId] = (committedByItem[itemId] || 0) + val;
      }
    } catch (_) {}

    // Facturas de compra directas
    let totalDirectPurchases = 0;
    const purchasesByItem = {};
    try {
      const pis = $app.findRecordsByFilter("purchase_invoices", "const_project_id = {:pid} && status = 'posted'", "", 500, 0, { pid: projectId }) || [];
      for (let i = 0; i < pis.length; i++) {
        const val = Number(pis[i].getFloat("subtotal") || pis[i].getFloat("total") || 0);
        totalDirectPurchases += val;
        const itemId = pis[i].getString("const_apu_item_id") || "_general";
        purchasesByItem[itemId] = (purchasesByItem[itemId] || 0) + val;
      }
    } catch (_) {}

    // Costos contabilizados en el Centro de Costos (Nómina, Doc. Soporte, Costos directos en tx_lines)
    let totalCostCenterCharges = 0;
    const ccId = project.getString("cost_center_id");
    if (ccId) {
      try {
        const row = new DynamicModel({ total_debit: -0 });
        $app.db().newQuery(
          "SELECT COALESCE(SUM(tl.debit - tl.credit), 0) AS total_debit " +
          "FROM tx_lines tl " +
          "JOIN transactions t ON t.id = tl.tx_id " +
          "JOIN accounts a ON a.id = tl.account_id " +
          "WHERE tl.cost_center_id = {:ccid} AND t.status = 'active' AND (a.code LIKE '7%' OR a.code LIKE '5%' OR a.code LIKE '15%')"
        ).bind({ ccid: ccId }).one(row);
        totalCostCenterCharges = Number(row.total_debit || 0);
      } catch (_) {}
    }

    let totalBudget = 0;
    const itemSummaries = [];
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const bQty = Number(it.getFloat("budget_qty") || 0);
      const uPrice = Number(it.getFloat("unit_price") || 0);
      const bTotal = Number(it.getFloat("budget_total") || (bQty * uPrice) || 0);
      totalBudget += bTotal;
      const executed = (reqTotalByItem[it.id] || 0) + (purchasesByItem[it.id] || 0);
      const committed = committedByItem[it.id] || 0;
      const pct = bTotal > 0 ? Number(((executed / bTotal) * 100).toFixed(1)) : 0;
      itemSummaries.push({
        id: it.id,
        chapter_id: it.getString("chapter_id"),
        code: it.getString("code"),
        description: it.getString("description"),
        unit: it.getString("unit"),
        budget_qty: bQty,
        unit_price: uPrice,
        executed_qty: Number(it.getFloat("executed_qty") || 0),
        budget_total: Number(bTotal.toFixed(2)),
        committed: Number(committed.toFixed(2)),
        executed: Number(executed.toFixed(2)),
        pct_used: pct,
        status_flag: pct > 100 ? "OVER_BUDGET" : (pct >= 85 ? "WARNING" : "OK"),
      });
    }

    const totalExecuted = Math.max(totalRequisitions + totalDirectPurchases, totalCostCenterCharges);

    return e.json(200, {
      ok: true,
      project_id: project.id,
      project_name: project.getString("name"),
      summary: {
        total_budget: Number(totalBudget.toFixed(2)),
        total_committed: Number(totalCommitted.toFixed(2)),
        total_requisitions: Number(totalRequisitions.toFixed(2)),
        total_direct_purchases: Number(totalDirectPurchases.toFixed(2)),
        total_cost_center_charges: Number(totalCostCenterCharges.toFixed(2)),
        total_executed: Number(totalExecuted.toFixed(2)),
        variance: Number((totalBudget - totalExecuted).toFixed(2)),
      },
      chapters: chapters.map((c) => ({ id: c.id, code: c.getString("code"), name: c.getString("name"), order_index: c.getInt("order_index") })),
      items: itemSummaries,
    });
  } catch (err) {
    return e.json(500, { ok: false, message: String(err && err.message ? err.message : err) });
  }
});

// ── Validación de código único por obra en Capítulos e Ítems APU ────────────
// Nota PocketBase JSVM: cada callback se ejecuta en un VM aislado (sin closures ni funciones externas).
onRecordCreateRequest((e) => {
  const rec = e.record;
  const projectId = String(rec.getString("project_id") || "").trim();
  const code = String(rec.getString("code") || "").trim().toUpperCase();
  if (!code) throw new BadRequestError("El código de capítulo es obligatorio.");
  rec.set("code", code);
  if (projectId) {
    const existing = $app.findRecordsByFilter("const_chapters", "project_id = {:pid}", "", 1000, 0, { pid: projectId }) || [];
    for (let i = 0; i < existing.length; i++) {
      if (existing[i].id !== rec.id && String(existing[i].getString("code") || "").trim().toUpperCase() === code) {
        throw new BadRequestError("Ya existe un capítulo con el código '" + code + "' en esta obra.");
      }
    }
  }
  e.next();
}, "const_chapters");

onRecordUpdateRequest((e) => {
  const rec = e.record;
  const projectId = String(rec.getString("project_id") || "").trim();
  const code = String(rec.getString("code") || "").trim().toUpperCase();
  if (!code) throw new BadRequestError("El código de capítulo es obligatorio.");
  rec.set("code", code);
  if (projectId) {
    const existing = $app.findRecordsByFilter("const_chapters", "project_id = {:pid}", "", 1000, 0, { pid: projectId }) || [];
    for (let i = 0; i < existing.length; i++) {
      if (existing[i].id !== rec.id && String(existing[i].getString("code") || "").trim().toUpperCase() === code) {
        throw new BadRequestError("Ya existe un capítulo con el código '" + code + "' en esta obra.");
      }
    }
  }
  e.next();
}, "const_chapters");

onRecordCreateRequest((e) => {
  const rec = e.record;
  const projectId = String(rec.getString("project_id") || "").trim();
  const code = String(rec.getString("code") || "").trim().toUpperCase();
  if (!code) throw new BadRequestError("El código de ítem APU es obligatorio.");
  rec.set("code", code);
  if (projectId) {
    const existing = $app.findRecordsByFilter("const_apu_items", "project_id = {:pid}", "", 1000, 0, { pid: projectId }) || [];
    for (let i = 0; i < existing.length; i++) {
      if (existing[i].id !== rec.id && String(existing[i].getString("code") || "").trim().toUpperCase() === code) {
        throw new BadRequestError("Ya existe un ítem APU con el código '" + code + "' en esta obra.");
      }
    }
  }
  e.next();
}, "const_apu_items");

onRecordUpdateRequest((e) => {
  const rec = e.record;
  const projectId = String(rec.getString("project_id") || "").trim();
  const code = String(rec.getString("code") || "").trim().toUpperCase();
  if (!code) throw new BadRequestError("El código de ítem APU es obligatorio.");
  rec.set("code", code);
  if (projectId) {
    const existing = $app.findRecordsByFilter("const_apu_items", "project_id = {:pid}", "", 1000, 0, { pid: projectId }) || [];
    for (let i = 0; i < existing.length; i++) {
      if (existing[i].id !== rec.id && String(existing[i].getString("code") || "").trim().toUpperCase() === code) {
        throw new BadRequestError("Ya existe un ítem APU con el código '" + code + "' en esta obra.");
      }
    }
  }
  e.next();
}, "const_apu_items");

// ── Validación de campos obligatorios en Requisiciones y Líneas ─────────────
onRecordCreateRequest((e) => {
  const rec = e.record;
  if (!String(rec.getString("number") || "").trim()) throw new BadRequestError("El número de requisición es obligatorio.");
  if (!String(rec.getString("requested_by") || "").trim()) throw new BadRequestError("El solicitante es obligatorio.");
  e.next();
}, "const_requisitions");

onRecordUpdateRequest((e) => {
  const rec = e.record;
  if (!String(rec.getString("number") || "").trim()) throw new BadRequestError("El número de requisición es obligatorio.");
  if (!String(rec.getString("requested_by") || "").trim()) throw new BadRequestError("El solicitante es obligatorio.");
  e.next();
}, "const_requisitions");

onRecordCreateRequest((e) => {
  const rec = e.record;
  if (!String(rec.getString("apu_item_id") || "").trim()) throw new BadRequestError("El ítem APU destino es obligatorio.");
  if (!String(rec.getString("product_id") || "").trim()) throw new BadRequestError("El producto/material es obligatorio.");
  if (Number(rec.getFloat("qty") || 0) <= 0) throw new BadRequestError("La cantidad debe ser mayor a 0.");
  e.next();
}, "const_requisition_lines");

onRecordUpdateRequest((e) => {
  const rec = e.record;
  if (!String(rec.getString("apu_item_id") || "").trim()) throw new BadRequestError("El ítem APU destino es obligatorio.");
  if (!String(rec.getString("product_id") || "").trim()) throw new BadRequestError("El producto/material es obligatorio.");
  if (Number(rec.getFloat("qty") || 0) <= 0) throw new BadRequestError("La cantidad debe ser mayor a 0.");
  e.next();
}, "const_requisition_lines");
