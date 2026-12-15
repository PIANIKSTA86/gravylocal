/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — commissions_engine.pb.js
 * Motor unificado de cálculo multi-método, liquidación anti-doble-pago,
 * causación contable PUC e integración con Nómina (Colombia).
 */

(function () {
  function getAuthRecord(c) {
    try {
      if (c && c.auth) return c.auth;
      if (c && typeof c.requestInfo === "function") {
        const ri = c.requestInfo();
        return ri ? (ri.auth || ri.authRecord) : null;
      }
    } catch (_) {}
    return null;
  }

  function getBody(c) {
    try {
      if (c && typeof c.requestInfo === "function") {
        const ri = c.requestInfo();
        if (ri && ri.body) return ri.body;
      }
    } catch (_) {}
    return {};
  }

  function round2(n) {
    return Math.round((Number(n || 0) + Number.EPSILON) * 100) / 100;
  }

  function diffDays(dateA, dateB) {
    if (!dateA || !dateB) return 0;
    const a = new Date(String(dateA).slice(0, 10) + "T00:00:00Z");
    const b = new Date(String(dateB).slice(0, 10) + "T00:00:00Z");
    if (isNaN(a.getTime()) || isNaN(b.getTime())) return 0;
    return Math.round((a.getTime() - b.getTime()) / 86400000);
  }

  function getSettingValue(key, fallback) {
    try {
      const rows = arrayOf(new DynamicModel({ value: "" }));
      $app.db()
        .newQuery("SELECT value FROM settings WHERE key = {:k} LIMIT 1")
        .bind({ k: key })
        .all(rows);
      if (rows.length > 0 && rows[0].value) {
        return JSON.parse(rows[0].value);
      }
    } catch (_) {}
    return fallback;
  }

  function resolveRuleForLine(rules, sellerId, productId, categoryName) {
    // Prioridad explícita: las reglas ya vienen ordenadas por priority ASC, name ASC
    // 1. Vendedor + Producto
    // 2. Global + Producto
    // 3. Vendedor + Categoría
    // 4. Global + Categoría
    // 5. Vendedor + Total Venta
    // 6. Global + Total Venta
    return (
      rules.find((r) => r.seller_id === sellerId && r.product_id && r.product_id === productId) ||
      rules.find((r) => !r.seller_id && r.product_id && r.product_id === productId) ||
      (categoryName
        ? rules.find((r) => r.seller_id === sellerId && r.type === "per_category" && r.category_name === categoryName) ||
          rules.find((r) => !r.seller_id && r.type === "per_category" && r.category_name === categoryName)
        : null) ||
      rules.find((r) => r.seller_id === sellerId && r.type === "total_sale") ||
      rules.find((r) => !r.seller_id && r.type === "total_sale") ||
      null
    );
  }

  function computeInvoiceBaseCommission(inv, lines, rules, method, prodCatMap) {
    const netSubtotal = Math.max(0, Number(inv.net_subtotal != null ? inv.net_subtotal : inv.subtotal || 0));
    const rawSubtotal = Number(inv.subtotal || 0);
    const returnRatio = rawSubtotal > 0 ? Math.min(1, netSubtotal / rawSubtotal) : 1;

    if (method === "historico" && inv.commission_rate !== null && inv.commission_rate !== undefined && inv.commission_rate !== "") {
      const rate = Number(inv.commission_rate || 0);
      const amt = round2(netSubtotal * (rate / 100));
      return { baseCommission: amt, rate: round2(rate), appliedRuleName: "Histórico congelado" };
    }

    let baseCommission = 0;
    let appliedRuleName = "Sin regla";

    if (lines && lines.length > 0) {
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const cat = prodCatMap[line.product_id] || "";
        const rule = resolveRuleForLine(rules, inv.seller_id, line.product_id, cat);
        if (rule) {
          appliedRuleName = rule.name || appliedRuleName;
          baseCommission += (Number(rule.rate || 0) / 100) * Number(line.subtotal || 0) * returnRatio;
        }
      }
    } else {
      const rule = resolveRuleForLine(rules, inv.seller_id, "", "");
      if (rule) {
        appliedRuleName = rule.name || appliedRuleName;
        baseCommission = (Number(rule.rate || 0) / 100) * netSubtotal;
      }
    }

    baseCommission = round2(baseCommission);
    const rate = netSubtotal > 0 ? round2((baseCommission / netSubtotal) * 100) : 0;
    return { baseCommission, rate, appliedRuleName };
  }

  function applyTimeBracket(scheme, daysElapsed, baseRate, baseAmount) {
    let brackets = scheme.time_brackets;
    if (typeof brackets === "string") {
      try { brackets = JSON.parse(brackets); } catch (_) { brackets = []; }
    }
    if (!Array.isArray(brackets) || brackets.length === 0) {
      return { rate: baseRate, commission: round2(baseAmount * (baseRate / 100)), bracketLabel: "Tarifa base" };
    }
    const match = brackets.find((b) => {
      const minD = Number(b.min_days != null ? b.min_days : -999999);
      const maxD = Number(b.max_days != null ? b.max_days : 999999);
      return daysElapsed >= minD && daysElapsed <= maxD;
    });
    if (!match) {
      return { rate: 0, commission: 0, bracketLabel: `Fuera de rango (${daysElapsed}d)` };
    }
    const rate = Number(match.rate != null ? match.rate : baseRate);
    return {
      rate: round2(rate),
      commission: round2(baseAmount * (rate / 100)),
      bracketLabel: `${match.min_days ?? 0}-${match.max_days ?? "∞"}d (${rate}%)`
    };
  }

  // ═══════════════════════════════════════════════════════════
  // 1. PREVIEW / CÁLCULO MULTI-MÉTODO
  // ═══════════════════════════════════════════════════════════
  routerAdd("POST", "/api/gravy/commissions/preview", (c) => {
    const authRecord = getAuthRecord(c);
    if (!authRecord) return c.json(401, { error: "No autorizado" });

    const body = getBody(c);
    const sellerIdFilter = String(body.seller_id || "").trim();
    const fromDate = String(body.from_date || "").slice(0, 10);
    const toDate = String(body.to_date || "").slice(0, 10);
    const method = String(body.method || "dinamico");
    const overrideSchemeId = String(body.scheme_id || "").trim();

    if (!fromDate || !toDate) {
      return c.json(400, { error: "from_date y to_date son obligatorios." });
    }

    try {
      const cfgSettings = getSettingValue("commission_settings_v1", { basis: "facturada", method: "dinamico" });

      // Cargar esquemas activos
      const schemes = arrayOf(new DynamicModel({
        id: "", name: "", basis: "", time_reference: "", time_brackets: "", include_withholdings_as_collected: 0, active: 0
      }));
      $app.db().newQuery("SELECT id, name, basis, time_reference, time_brackets, include_withholdings_as_collected, active FROM commission_schemes WHERE active = 1").all(schemes);
      const schemesMap = {};
      for (const s of schemes) schemesMap[s.id] = s;

      // Cargar reglas activas ordenadas por prioridad
      const rules = arrayOf(new DynamicModel({
        id: "", name: "", type: "", rate: 0, product_id: "", seller_id: "", scheme_id: "", category_name: "", priority: 0
      }));
      $app.db().newQuery("SELECT id, name, type, rate, product_id, seller_id, scheme_id, category_name, COALESCE(priority, 100) AS priority FROM commission_rules WHERE active = 1 ORDER BY COALESCE(priority, 100) ASC, name ASC").all(rules);

      // Cargar vendedores (Empleados e Independientes/Terceros con esquema o ventas)
      const sellers = arrayOf(new DynamicModel({
        id: "", name: "", type: "", doc_number: "", commission_scheme_id: "", commission_retefuente_rate: 0
      }));
      $app.db().newQuery("SELECT id, name, type, COALESCE(doc_number,'') AS doc_number, COALESCE(commission_scheme_id,'') AS commission_scheme_id, COALESCE(commission_retefuente_rate, 0) AS commission_retefuente_rate FROM third_parties WHERE active = 1").all(sellers);
      const sellersMap = {};
      for (const s of sellers) sellersMap[s.id] = s;

      // Cargar categorías de productos
      const prods = arrayOf(new DynamicModel({ id: "", category: "" }));
      try {
        $app.db().newQuery("SELECT id, COALESCE(category, '') AS category FROM products").all(prods);
      } catch (_) {}
      const prodCatMap = {};
      for (const p of prods) prodCatMap[p.id] = p.category;

      // Cargar hashes ya liquidados (anti-doble-pago)
      const settledRows = arrayOf(new DynamicModel({ item_hash: "", settlement_code: "" }));
      try {
        $app.db().newQuery(`
          SELECT i.item_hash, s.code AS settlement_code
          FROM commission_settlement_items i
          INNER JOIN commission_settlements s ON s.id = i.settlement_id
          WHERE s.status != 'voided'
        `).all(settledRows);
      } catch (_) {}
      const settledMap = {};
      for (const sr of settledRows) settledMap[sr.item_hash] = sr.settlement_code;

      // Cargar devoluciones / Notas Crédito de venta contabilizadas para descontar de subtotal
      const returnsMap = {};
      try {
        const retRows = arrayOf(new DynamicModel({ invoice_id: "", subtotal: 0 }));
        $app.db().newQuery(`
          SELECT invoice_id, SUM(COALESCE(subtotal, 0)) AS subtotal
          FROM merchandise_returns
          WHERE return_type = 'VENTA' AND status = 'posted' AND invoice_id != ''
          GROUP BY invoice_id
        `).all(retRows);
        for (const rr of retRows) returnsMap[rr.invoice_id] = Number(rr.subtotal || 0);
      } catch (_) {}

      const defaultScheme = {
        id: "default",
        name: "Estándar Global",
        basis: cfgSettings.basis === "cobrada" ? "recaudo_proporcional" : "venta_facturada",
        time_reference: "emision_factura",
        time_brackets: "[]",
        include_withholdings_as_collected: 1
      };

      const resolveSchemeForSeller = (sellerId) => {
        if (overrideSchemeId && schemesMap[overrideSchemeId]) return schemesMap[overrideSchemeId];
        const s = sellersMap[sellerId];
        if (s && s.commission_scheme_id && schemesMap[s.commission_scheme_id]) return schemesMap[s.commission_scheme_id];
        return defaultScheme;
      };

      // ── A. Facturas emitidas en el rango (para venta_facturada y ventas de contado) ──
      let invSql = `
        SELECT i.id, i.number, i.date, COALESCE(i.due_date, i.date) AS due_date,
               i.seller_id, i.customer_id, COALESCE(c.name, 'Cliente') AS customer_name,
               COALESCE(i.subtotal, 0) AS subtotal,
               COALESCE(i.payable_total, i.total, 0) AS total_inv,
               COALESCE(i.payment_method, 'EFECTIVO') AS payment_method,
               i.commission_rate, i.commission_amount
        FROM invoices i
        LEFT JOIN third_parties c ON c.id = i.customer_id
        WHERE i.status = 'posted' AND i.seller_id != ''
          AND i.date >= {:fromDate} AND i.date <= {:toDate}
      `;
      const invBinds = { fromDate, toDate };
      if (sellerIdFilter) {
        invSql += " AND i.seller_id = {:sellerId}";
        invBinds.sellerId = sellerIdFilter;
      }
      invSql += " ORDER BY i.date ASC, i.number ASC";

      const periodInvoices = arrayOf(new DynamicModel({
        id: "", number: "", date: "", due_date: "", seller_id: "", customer_id: "", customer_name: "",
        subtotal: 0, total_inv: 0, payment_method: "", commission_rate: 0, commission_amount: 0
      }));
      $app.db().newQuery(invSql).bind(invBinds).all(periodInvoices);

      // Cargar líneas de facturas del período
      const linesByInv = {};
      if (periodInvoices.length > 0) {
        const periodLines = arrayOf(new DynamicModel({ invoice_id: "", product_id: "", subtotal: 0 }));
        $app.db().newQuery(`
          SELECT il.invoice_id, il.product_id, COALESCE(il.subtotal, 0) AS subtotal
          FROM invoice_lines il
          INNER JOIN invoices i ON i.id = il.invoice_id
          WHERE i.status = 'posted' AND i.date >= {:fromDate} AND i.date <= {:toDate}
        `).bind({ fromDate, toDate }).all(periodLines);
        for (const pl of periodLines) {
          if (!linesByInv[pl.invoice_id]) linesByInv[pl.invoice_id] = [];
          linesByInv[pl.invoice_id].push(pl);
        }
      }

      // ── B. Recaudos (Recibos de Caja / Abonos a 13*) en el rango de fechas ──
      // Excluye Notas Crédito y Devoluciones para no inflar recaudos
      const receiptRows = arrayOf(new DynamicModel({
        tx_id: "", tx_number: "", tx_date: "", cross_doc_ref: "", credit_amount: 0,
        inv_id: "", inv_number: "", inv_date: "", inv_due_date: "", inv_seller_id: "",
        customer_name: "", inv_subtotal: 0, inv_total: 0, inv_comm_rate: 0
      }));
      let recSql = `
        SELECT t.id AS tx_id, COALESCE(t.number, '') AS tx_number, t.date AS tx_date,
               TRIM(l.cross_doc_ref) AS cross_doc_ref, SUM(l.credit) AS credit_amount,
               i.id AS inv_id, i.number AS inv_number, i.date AS inv_date,
               COALESCE(i.due_date, i.date) AS inv_due_date, i.seller_id AS inv_seller_id,
               COALESCE(c.name, 'Cliente') AS customer_name,
               COALESCE(i.subtotal, 0) AS inv_subtotal,
               COALESCE(i.payable_total, i.total, 0) AS inv_total,
               COALESCE(i.commission_rate, 0) AS inv_comm_rate
        FROM tx_lines l
        INNER JOIN transactions t ON t.id = l.tx_id
        INNER JOIN accounts a ON a.id = l.account_id
        LEFT JOIN tx_types tt ON tt.id = t.tx_type_id
        INNER JOIN invoices i ON i.number = TRIM(l.cross_doc_ref) AND i.status = 'posted'
        LEFT JOIN third_parties c ON c.id = i.customer_id
        WHERE t.status = 'active'
          AND t.date >= {:fromDate} AND t.date <= {:toDate}
          AND a.code LIKE '13%'
          AND l.credit > 0
          AND TRIM(l.cross_doc_ref) != ''
          AND i.seller_id != ''
          AND LOWER(COALESCE(tt.code, '')) NOT IN ('nc', 'nd', 'dev', 'ncc')
          AND LOWER(COALESCE(t.description, '')) NOT LIKE '%nota cr%'
          AND LOWER(COALESCE(t.description, '')) NOT LIKE '%devoluci%'
      `;
      const recBinds = { fromDate, toDate };
      if (sellerIdFilter) {
        recSql += " AND i.seller_id = {:sellerId}";
        recBinds.sellerId = sellerIdFilter;
      }
      recSql += " GROUP BY t.id, i.id ORDER BY t.date ASC, i.number ASC";
      $app.db().newQuery(recSql).bind(recBinds).all(receiptRows);

      // Cargar líneas de facturas asociadas a recaudos (si no están ya en linesByInv)
      if (receiptRows.length > 0) {
        const recLines = arrayOf(new DynamicModel({ invoice_id: "", product_id: "", subtotal: 0 }));
        $app.db().newQuery(`
          SELECT il.invoice_id, il.product_id, COALESCE(il.subtotal, 0) AS subtotal
          FROM invoice_lines il
          WHERE il.invoice_id IN (
            SELECT DISTINCT i.id
            FROM tx_lines l
            INNER JOIN transactions t ON t.id = l.tx_id
            INNER JOIN accounts a ON a.id = l.account_id
            INNER JOIN invoices i ON i.number = TRIM(l.cross_doc_ref)
            WHERE t.status = 'active' AND t.date >= {:fromDate} AND t.date <= {:toDate} AND a.code LIKE '13%' AND l.credit > 0
          )
        `).bind({ fromDate, toDate }).all(recLines);
        for (const rl of recLines) {
          if (!linesByInv[rl.invoice_id]) linesByInv[rl.invoice_id] = [];
          // Evitar duplicados si ya se cargó
          if (!linesByInv[rl.invoice_id].some((x) => x.product_id === rl.product_id && x.subtotal === rl.subtotal)) {
            linesByInv[rl.invoice_id].push(rl);
          }
        }
      }

      const reportRows = [];
      let sumNetSales = 0;
      let sumCollected = 0;
      let sumCommission = 0;
      let settledCount = 0;

      // Procesar facturas emitidas en el período (para esquemas de venta_facturada o ventas de contado en esquemas de recaudo)
      for (const inv of periodInvoices) {
        const scheme = resolveSchemeForSeller(inv.seller_id);
        const isCashSale = inv.payment_method !== "CREDITO" && inv.payment_method !== "MIXTO";
        if (scheme.basis !== "venta_facturada" && !isCashSale) {
          continue; // Las ventas a crédito bajo esquema de recaudo se procesan por sus recibos en B
        }

        const returnedSub = returnsMap[inv.id] || 0;
        const netSub = Math.max(0, Number(inv.subtotal || 0) - returnedSub);
        inv.net_subtotal = netSub;

        const lines = linesByInv[inv.id] || [];
        const calc = computeInvoiceBaseCommission(inv, lines, rules, method, prodCatMap);
        let finalRate = calc.rate;
        let finalComm = calc.baseCommission;
        let bracketLabel = "Venta directa";

        if (scheme.basis === "recaudo_escalonado" && isCashSale) {
          const br = applyTimeBracket(scheme, 0, calc.rate, netSub);
          finalRate = br.rate;
          finalComm = br.commission;
          bracketLabel = br.bracketLabel;
        }

        const itemHash = `${inv.id}::SALE`;
        const settledCode = settledMap[itemHash] || "";
        if (settledCode) settledCount++;

        const sellerObj = sellersMap[inv.seller_id] || {};
        sumNetSales += netSub;
        sumCollected += isCashSale ? netSub : Number(inv.total_inv || 0);
        sumCommission += finalComm;

        reportRows.push({
          item_hash: itemHash,
          settled_code: settledCode,
          invoice_id: inv.id,
          invoice_number: inv.number,
          invoice_date: inv.date,
          receipt_tx_id: "",
          receipt_number: isCashSale ? "CONTADO" : "",
          receipt_date: isCashSale ? inv.date : "",
          seller_id: inv.seller_id,
          seller_name: sellerObj.name || "Sin asignar",
          seller_type: sellerObj.type === "EMPLEADO" ? "EMPLEADO" : "INDEPENDIENTE",
          customer_name: inv.customer_name,
          scheme_name: scheme.name,
          basis: scheme.basis,
          rule_name: calc.appliedRuleName,
          bracket_label: bracketLabel,
          raw_subtotal: round2(inv.subtotal),
          returned_subtotal: round2(returnedSub),
          base_amount: round2(netSub),
          collected_amount: round2(netSub),
          days_elapsed: 0,
          applied_rate: finalRate,
          commission_amount: finalComm,
          payment_method: inv.payment_method
        });
      }

      // Procesar recaudos recibidos en el período para esquemas de recaudo
      for (const rec of receiptRows) {
        const scheme = resolveSchemeForSeller(rec.inv_seller_id);
        if (scheme.basis === "venta_facturada") continue;
        if (Number(rec.inv_total || 0) <= 0) continue;

        const returnedSub = returnsMap[rec.inv_id] || 0;
        const netSub = Math.max(0, Number(rec.inv_subtotal || 0) - returnedSub);
        const collectedFraction = Math.min(1, Math.max(0, Number(rec.credit_amount || 0) / Number(rec.inv_total)));
        const baseProp = round2(netSub * collectedFraction);

        const invStub = {
          id: rec.inv_id,
          seller_id: rec.inv_seller_id,
          subtotal: rec.inv_subtotal,
          net_subtotal: netSub,
          commission_rate: rec.inv_comm_rate
        };
        const lines = linesByInv[rec.inv_id] || [];
        const calc = computeInvoiceBaseCommission(invStub, lines, rules, method, prodCatMap);

        const refDate = scheme.time_reference === "vencimiento_mora" ? rec.inv_due_date : rec.inv_date;
        const daysElapsed = diffDays(rec.tx_date, refDate);

        let finalRate = calc.rate;
        let finalComm = round2(calc.baseCommission * collectedFraction);
        let bracketLabel = `${Math.round(collectedFraction * 100)}% recaudado`;

        if (scheme.basis === "recaudo_escalonado") {
          const br = applyTimeBracket(scheme, daysElapsed, calc.rate, baseProp);
          finalRate = br.rate;
          finalComm = br.commission;
          bracketLabel = br.bracketLabel;
        }

        const itemHash = `${rec.inv_id}::${rec.tx_id}`;
        const settledCode = settledMap[itemHash] || "";
        if (settledCode) settledCount++;

        const sellerObj = sellersMap[rec.inv_seller_id] || {};
        sumNetSales += baseProp;
        sumCollected += Number(rec.credit_amount || 0);
        sumCommission += finalComm;

        reportRows.push({
          item_hash: itemHash,
          settled_code: settledCode,
          invoice_id: rec.inv_id,
          invoice_number: rec.inv_number,
          invoice_date: rec.inv_date,
          receipt_tx_id: rec.tx_id,
          receipt_number: rec.tx_number || rec.tx_id.slice(-6),
          receipt_date: rec.tx_date,
          seller_id: rec.inv_seller_id,
          seller_name: sellerObj.name || "Sin asignar",
          seller_type: sellerObj.type === "EMPLEADO" ? "EMPLEADO" : "INDEPENDIENTE",
          customer_name: rec.customer_name,
          scheme_name: scheme.name,
          basis: scheme.basis,
          rule_name: calc.appliedRuleName,
          bracket_label: bracketLabel,
          raw_subtotal: round2(rec.inv_subtotal),
          returned_subtotal: round2(returnedSub),
          base_amount: baseProp,
          collected_amount: round2(rec.credit_amount),
          days_elapsed: daysElapsed,
          applied_rate: finalRate,
          commission_amount: finalComm,
          payment_method: "RECAUDO"
        });
      }

      return c.json(200, {
        rows: reportRows,
        summary: {
          count: reportRows.length,
          settled_count: settledCount,
          pending_count: reportRows.length - settledCount,
          total_base: round2(sumNetSales),
          total_collected: round2(sumCollected),
          total_commission: round2(sumCommission)
        }
      });
    } catch (err) {
      console.error("[COMMISSIONS-PREVIEW] Error:", err);
      return c.json(500, { error: String(err.message || err) });
    }
  });

  // ═══════════════════════════════════════════════════════════
  // 2. LIQUIDAR / CERRAR COMISIONES (ANTI-DOBLE-PAGO + PUC + NÓMINA)
  // ═══════════════════════════════════════════════════════════
  routerAdd("POST", "/api/gravy/commissions/settle", (c) => {
    const authRecord = getAuthRecord(c);
    if (!authRecord) return c.json(401, { error: "No autorizado" });

    const body = getBody(c);
    const sellerId = String(body.seller_id || "").trim();
    const periodFrom = String(body.period_from || "").slice(0, 10);
    const periodTo = String(body.period_to || "").slice(0, 10);
    const items = Array.isArray(body.items) ? body.items : [];
    const autoAccount = Boolean(body.auto_account);
    const sendToPayroll = Boolean(body.send_to_payroll);
    const notes = String(body.notes || "").trim();

    if (!sellerId || !periodFrom || !periodTo || items.length === 0) {
      return c.json(400, { error: "seller_id, period_from, period_to e items son obligatorios." });
    }

    try {
      const result = $app.runInTransaction((txApp) => {
        const seller = txApp.findRecordById("third_parties", sellerId);
        const sellerType = seller.getString("type") === "EMPLEADO" ? "EMPLEADO" : "INDEPENDIENTE";

        // Verificar anti-doble-pago
        for (const item of items) {
          const h = String(item.item_hash || "").trim();
          if (!h) throw new Error("Todos los ítems deben incluir item_hash.");
          const existing = arrayOf(new DynamicModel({ code: "" }));
          txApp.db().newQuery(`
            SELECT s.code
            FROM commission_settlement_items i
            INNER JOIN commission_settlements s ON s.id = i.settlement_id
            WHERE i.item_hash = {:h} AND s.status != 'voided'
            LIMIT 1
          `).bind({ h }).all(existing);
          if (existing.length > 0) {
            throw new Error(`El documento ${item.invoice_number || h} ya fue liquidado en el corte ${existing[0].code}.`);
          }
        }

        let gross = 0;
        for (const item of items) gross += Number(item.commission_amount || 0);
        gross = round2(gross);

        const defaultRete = sellerType === "INDEPENDIENTE"
          ? Number(body.retefuente_rate != null ? body.retefuente_rate : (seller.getFloat("commission_retefuente_rate") || 11))
          : 0;
        const reteAmount = sellerType === "INDEPENDIENTE" ? round2(gross * (defaultRete / 100)) : 0;
        const netPayable = round2(gross - reteAmount);

        const code = `LIQ-COM-${periodTo.replace(/-/g, "").slice(0, 6)}-${String(Date.now()).slice(-4)}`;
        const settleCol = txApp.findCollectionByNameOrId("commission_settlements");
        const settleRec = new Record(settleCol);
        settleRec.set("code", code);
        settleRec.set("seller_id", sellerId);
        settleRec.set("seller_type", sellerType);
        settleRec.set("period_from", periodFrom);
        settleRec.set("period_to", periodTo);
        settleRec.set("gross_commission", gross);
        settleRec.set("retefuente_rate", defaultRete);
        settleRec.set("retefuente_amount", reteAmount);
        settleRec.set("net_payable", netPayable);
        settleRec.set("status", "approved");
        settleRec.set("notes", notes);
        settleRec.set("created_by", authRecord.id);
        txApp.save(settleRec);

        const itemCol = txApp.findCollectionByNameOrId("commission_settlement_items");
        for (const item of items) {
          const ir = new Record(itemCol);
          ir.set("settlement_id", settleRec.id);
          ir.set("invoice_id", String(item.invoice_id));
          ir.set("invoice_number", String(item.invoice_number || ""));
          ir.set("receipt_tx_id", String(item.receipt_tx_id || ""));
          ir.set("receipt_number", String(item.receipt_number || ""));
          ir.set("receipt_date", String(item.receipt_date || ""));
          ir.set("base_amount", round2(item.base_amount));
          ir.set("collected_amount", round2(item.collected_amount));
          ir.set("days_elapsed", Number(item.days_elapsed || 0));
          ir.set("applied_rate", round2(item.applied_rate));
          ir.set("commission_amount", round2(item.commission_amount));
          ir.set("item_hash", String(item.item_hash));
          txApp.save(ir);
        }

        // Integración con Nómina (solo EMPLEADO)
        let payrollNoveltyId = "";
        if (sendToPayroll && sellerType === "EMPLEADO" && gross > 0) {
          try {
            const periods = arrayOf(new DynamicModel({ id: "", date_from: "", date_to: "" }));
            txApp.db().newQuery("SELECT id, date_from, date_to FROM payroll_periods WHERE status != 'closed' ORDER BY date_to DESC LIMIT 1").all(periods);
            if (periods.length > 0) {
              const novCol = txApp.findCollectionByNameOrId("payroll_novelties");
              const novRec = new Record(novCol);
              novRec.set("period_id", periods[0].id);
              novRec.set("employee_id", sellerId);
              novRec.set("type", "COMISION");
              novRec.set("date_from", periodFrom);
              novRec.set("date_to", periodTo);
              novRec.set("qty", 1);
              novRec.set("amount", gross);
              novRec.set("support_number", code);
              novRec.set("description", `Comisiones liquidadas ${code}`);
              novRec.set("status", "draft");
              txApp.save(novRec);
              payrollNoveltyId = novRec.id;
              settleRec.set("payroll_novelty_id", payrollNoveltyId);
              txApp.save(settleRec);
            }
          } catch (payErr) {
            console.warn("[COMMISSIONS-SETTLE] Aviso al enviar a nómina:", payErr);
          }
        }

        // Causación contable PUC automática
        let txId = "";
        if (autoAccount && gross > 0) {
          const accCfg = getSettingValue("commission_accounting_v1", {});
          const debitCode = sellerType === "EMPLEADO" ? (accCfg.emp_debit_code || "520518") : (accCfg.ind_debit_code || "529505");
          const creditCode = sellerType === "EMPLEADO" ? (accCfg.emp_credit_code || "250505") : (accCfg.ind_credit_code || "233520");
          const reteCode = accCfg.rete_credit_code || "236520";

          const findAccByCode = (pfx) => {
            const rows = arrayOf(new DynamicModel({ id: "" }));
            txApp.db().newQuery("SELECT id FROM accounts WHERE code LIKE {:p} AND active = 1 ORDER BY LENGTH(code) ASC LIMIT 1").bind({ p: pfx + "%" }).all(rows);
            return rows.length > 0 ? rows[0].id : "";
          };

          const debitAccId = accCfg.debit_account_id || findAccByCode(debitCode);
          const creditAccId = accCfg.credit_account_id || findAccByCode(creditCode);
          const reteAccId = reteAmount > 0 ? (accCfg.rete_account_id || findAccByCode(reteCode)) : "";

          if (debitAccId && creditAccId && (!reteAmount || reteAccId)) {
            const txTypes = arrayOf(new DynamicModel({ id: "" }));
            txApp.db().newQuery("SELECT id FROM tx_types ORDER BY code ASC LIMIT 1").all(txTypes);
            const txTypeId = accCfg.tx_type_id || (txTypes.length > 0 ? txTypes[0].id : "");

            if (txTypeId) {
              const authDefaultBranchId = (() => {
                try {
                  const b = String(authRecord ? authRecord.getString("default_branch_id") : "").trim();
                  return /^[a-z0-9]{15}$/.test(b) ? b : "";
                } catch (_) {
                  return "";
                }
              })();

              const txCol = txApp.findCollectionByNameOrId("transactions");
              const txRec = new Record(txCol);
              txRec.set("tx_type_id", txTypeId);
              txRec.set("number", code);
              txRec.set("date", periodTo);
              txRec.set("description", `Causación comisiones ${code} - ${seller.getString("name")}`);
              txRec.set("status", "active");
              txRec.set("third_party_id", sellerId);
              txRec.set("user_id", authRecord.id);
              if (authDefaultBranchId) txRec.set("branch_id", authDefaultBranchId);
              txApp.save(txRec);
              txId = txRec.id;

              const linesCol = txApp.findCollectionByNameOrId("tx_lines");
              const addLine = (accId, d, cr) => {
                const l = new Record(linesCol);
                l.set("tx_id", txId);
                l.set("account_id", accId);
                l.set("third_party_id", sellerId);
                l.set("debit", round2(d));
                l.set("credit", round2(cr));
                l.set("description", `Comisiones ${code}`);
                l.set("cross_doc_ref", code);
                if (authDefaultBranchId) l.set("branch_id", authDefaultBranchId);
                txApp.save(l);
              };

              addLine(debitAccId, gross, 0);
              if (reteAmount > 0 && reteAccId) addLine(reteAccId, 0, reteAmount);
              addLine(creditAccId, 0, netPayable);

              settleRec.set("transaction_id", txId);
              settleRec.set("status", "accounted");
              txApp.save(settleRec);
            }
          }
        }

        return {
          id: settleRec.id,
          code,
          gross_commission: gross,
          retefuente_amount: reteAmount,
          net_payable: netPayable,
          status: settleRec.getString("status"),
          transaction_id: txId,
          payroll_novelty_id: payrollNoveltyId
        };
      });

      return c.json(200, result);
    } catch (err) {
      return c.json(400, { error: String(err.message || err) });
    }
  });

  // ═══════════════════════════════════════════════════════════
  // 3. ANULAR LIQUIDACIÓN
  // ═══════════════════════════════════════════════════════════
  routerAdd("POST", "/api/gravy/commissions/void", (c) => {
    const authRecord = getAuthRecord(c);
    if (!authRecord) return c.json(401, { error: "No autorizado" });

    const body = getBody(c);
    const settlementId = String(body.settlement_id || "").trim();
    if (!settlementId) return c.json(400, { error: "settlement_id es obligatorio." });

    try {
      $app.runInTransaction((txApp) => {
        const rec = txApp.findRecordById("commission_settlements", settlementId);
        if (rec.getString("status") === "voided") throw new Error("La liquidación ya está anulada.");
        rec.set("status", "voided");
        txApp.save(rec);

        const txId = rec.getString("transaction_id");
        if (txId) {
          try {
            const tx = txApp.findRecordById("transactions", txId);
            tx.set("status", "voided");
            txApp.save(tx);
          } catch (_) {}
        }
      });
      return c.json(200, { ok: true });
    } catch (err) {
      return c.json(400, { error: String(err.message || err) });
    }
  });
})();
