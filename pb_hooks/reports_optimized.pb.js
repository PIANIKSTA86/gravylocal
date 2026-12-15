/// <reference path="../pb_data/types.d.ts" />

/**
 * GRAVY v2.0 — reports_optimized.pb.js
 * 
 * Endpoints optimizados para la generación inmediata de reportes contables
 * con filtrado uniforme por Sucursal (branch_id), Centro de Costo (cost_center_id)
 * y Libro Contable Multilibro (book_type: 'niif', 'local', 'all').
 */

routerAdd("GET", "/api/gravy/report-balances", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};

  let branchId = String(queryParams.branch_id || queryParams.branch || '').trim();
  if (Array.isArray(branchId)) branchId = String(branchId[0] || '').trim();

  let costCenterId = String(queryParams.cost_center_id || queryParams.cost_center || queryParams.costCenterId || '').trim();
  if (Array.isArray(costCenterId)) costCenterId = String(costCenterId[0] || '').trim();

  let bookType = String((queryParams && (queryParams.book_type || queryParams.bookType)) || '').toLowerCase().trim();
  if (Array.isArray(bookType)) bookType = String(bookType[0] || '').toLowerCase().trim();
  if (!bookType) bookType = 'niif';
  let bookCond = " ";
  if (bookType === 'niif') {
    bookCond = " AND (t.book_type != 'local' OR t.book_type IS NULL OR t.book_type = '') ";
  } else if (bookType === 'local') {
    bookCond = " AND (t.book_type != 'niif' OR t.book_type IS NULL OR t.book_type = '') ";
  }

  if (branchId === "TODAS" || branchId === "TODOS" || branchId === "ALL" || branchId === "null" || branchId === "undefined") branchId = "";
  if (costCenterId === "TODOS" || costCenterId === "TODAS" || costCenterId === "ALL" || costCenterId === "null" || costCenterId === "undefined") costCenterId = "";

  let startDate = String(queryParams.startDate || '').trim();
  let endDate = String(queryParams.endDate || '').trim();

  if (!endDate) {
    return c.json(400, { error: "El parámetro endDate es requerido." });
  }

  if (startDate) startDate = startDate.slice(0, 10);
  endDate = endDate.slice(0, 10);

  let includeProperty = false;
  const ip = String(queryParams.includeProperty || '').trim();
  includeProperty = (ip === "true" || ip === "1");

  try {
    let sql = "";
    if (includeProperty) {
      sql = `
        SELECT
          l.account_id AS accountId,
          COALESCE(prop.tower, 'Sin Torre / General') AS tower,
          SUM(l.debit - l.credit) AS balance
        FROM tx_lines l
        INNER JOIN transactions t ON t.id = l.tx_id
        LEFT JOIN ph_invoices phi ON (
          (l.cross_doc_ref != '' AND (
            l.cross_doc_ref = phi.number
            OR l.cross_doc_ref LIKE phi.number || '-%'
          ))
          OR (t.cross_type = 'ph_invoices' AND t.cross_number != '' AND phi.number = t.cross_number)
          OR (l.cross_doc_ref = '' AND phi.tx_id = t.id AND (SELECT count(*) FROM ph_invoices WHERE tx_id = t.id) = 1)
        )
        LEFT JOIN ph_properties prop ON prop.id = COALESCE(
          phi.property_id,
          json_extract(t.teso_params, '$.ph_property_id'),
          CASE 
            WHEN l.cross_doc_ref LIKE 'ANTICIPO-%' THEN SUBSTR(l.cross_doc_ref, -15)
            WHEN l.cross_doc_ref LIKE 'ANT-%' THEN SUBSTR(l.cross_doc_ref, 5) 
            ELSE NULL 
          END
        )
        WHERE t.status = 'active'
          AND t.date <= {:endDate}
      `;
    } else {
      sql = `
        SELECT
          l.account_id AS accountId,
          SUM(l.debit - l.credit) AS balance
        FROM tx_lines l
        INNER JOIN transactions t ON t.id = l.tx_id
        WHERE t.status = 'active'
          AND t.date <= {:endDate}
      `;
    }

    const binds = { endDate };

    if (startDate) {
      sql += " AND t.date >= {:startDate}";
      binds.startDate = startDate;
    }
    if (branchId) {
      sql += " AND COALESCE(NULLIF(TRIM(l.branch_id), ''), NULLIF(TRIM(t.branch_id), '')) = {:branchId}";
      binds.branchId = branchId;
    }
    if (costCenterId) {
      sql += " AND l.cost_center_id = {:costCenterId}";
      binds.costCenterId = costCenterId;
    }
    sql += bookCond;

    if (includeProperty) {
      sql += " GROUP BY l.account_id, COALESCE(prop.tower, 'Sin Torre / General')";
    } else {
      sql += " GROUP BY l.account_id";
    }

    const query = $app.db().newQuery(sql);
    query.bind(binds);

    if (includeProperty) {
      const data = arrayOf(new DynamicModel({ accountId: "", tower: "", balance: -0 }));
      query.all(data);
      const saldos = {};
      const towers = {};
      for (const row of data) {
        const bal = Number(row.balance) || 0;
        saldos[row.accountId] = (saldos[row.accountId] || 0) + bal;
        const tw = row.tower ? String(row.tower).trim() : 'Sin Torre / General';
        if (!towers[row.accountId]) towers[row.accountId] = {};
        towers[row.accountId][tw] = (towers[row.accountId][tw] || 0) + bal;
      }
      return c.json(200, { saldos, towers });
    } else {
      const data = arrayOf(new DynamicModel({ accountId: "", balance: -0 }));
      query.all(data);
      const saldos = {};
      for (const row of data) {
        saldos[row.accountId] = Number(row.balance) || 0;
      }
      return c.json(200, saldos);
    }
  } catch (err) {
    return c.json(500, { error: "Error obteniendo saldos de reporte: " + err.message });
  }
});

routerAdd("GET", "/api/gravy/treasury-metrics", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};

  let branchId = String(queryParams.branch_id || queryParams.branch || '').trim();
  if (Array.isArray(branchId)) branchId = String(branchId[0] || '').trim();

  let costCenterId = String(queryParams.cost_center_id || queryParams.cost_center || queryParams.costCenterId || '').trim();
  if (Array.isArray(costCenterId)) costCenterId = String(costCenterId[0] || '').trim();

  if (branchId === "TODAS" || branchId === "TODOS" || branchId === "ALL" || branchId === "null" || branchId === "undefined") branchId = "";
  if (costCenterId === "TODOS" || costCenterId === "TODAS" || costCenterId === "ALL" || costCenterId === "null" || costCenterId === "undefined") costCenterId = "";

  let mode = String(queryParams.mode || "recaudos").toLowerCase();
  let asOfDate = String(queryParams.asOfDate || "").trim();

  if (!asOfDate) {
    asOfDate = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
  } else {
    asOfDate = asOfDate.slice(0, 10);
  }

  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const defaultStart = `${y}-${m}-01`;
  const lastDay = new Date(y, now.getMonth() + 1, 0).getDate();
  const defaultEnd = `${y}-${m}-${String(lastDay).padStart(2, '0')}`;

  let startDate = String(queryParams.startDate || defaultStart).trim();
  let endDate = String(queryParams.endDate || defaultEnd).trim();

  try {
    const isRecaudo = mode === 'recaudos' || mode === 'cxc' || mode === 'rc';
    const accountPrefixes = isRecaudo ? ['13'] : ['22', '23', '25'];
    const filterClause = accountPrefixes.map(p => `a.code LIKE '${p}%'`).join(' OR ');

    let sqlAging = `
      SELECT
        l.account_id,
        a.code AS account_code,
        a.maneja_cruce AS account_maneja_cruce,
        COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id, 'NO_TERCERO') AS third_party_id,
        l.cross_doc_ref,
        l.debit,
        l.credit
      FROM tx_lines l
      INNER JOIN accounts a ON a.id = l.account_id
      INNER JOIN transactions t ON t.id = l.tx_id
      WHERE t.status = 'active'
        AND t.date <= {:asOfDateLimit}
        AND (${filterClause})
    `;

    const agingBinds = { asOfDateLimit: asOfDate + " 23:59:59" };
    if (branchId) {
      sqlAging += " AND COALESCE(NULLIF(TRIM(l.branch_id), ''), NULLIF(TRIM(t.branch_id), '')) = {:branchId}";
      agingBinds.branchId = branchId;
    }
    if (costCenterId) {
      sqlAging += " AND l.cost_center_id = {:costCenterId}";
      agingBinds.costCenterId = costCenterId;
    }

    const agingQuery = $app.db().newQuery(sqlAging);
    agingQuery.bind(agingBinds);

    const agingData = arrayOf(new DynamicModel({
      account_id: "",
      account_code: "",
      account_maneja_cruce: 0,
      third_party_id: "",
      cross_doc_ref: "",
      debit: -0,
      credit: -0
    }));
    agingQuery.all(agingData);

    const docs = {};
    for (const r of agingData) {
      const manejaCruce = r.account_maneja_cruce === 1 || r.account_maneja_cruce === true || r.account_maneja_cruce === "1" || r.account_maneja_cruce === "true";
      const refRaw = String(r.cross_doc_ref || '').trim();
      if (!manejaCruce && !refRaw) continue;

      const ref = refRaw || 'SIN_DOC';
      const key = `${r.account_id}|${r.third_party_id}|${ref}`;
      if (!docs[key]) {
        docs[key] = { debit: 0, credit: 0, account_code: String(r.account_code || '') };
      }
      docs[key].debit += Number(r.debit || 0);
      docs[key].credit += Number(r.credit || 0);
    }

    const EPS = 0.001;

    // Métricas segregadas de Cartera (Recaudos)
    let portfolioGross = 0;
    let portfolioCreditBalances = 0;
    let portfolioCount = 0;
    let portfolioCreditCount = 0;

    // Métricas segregadas de Obligaciones (Egresos)
    let provGross = 0, provCount = 0, provCredit = 0;
    let labGross = 0, labCount = 0, labCredit = 0;
    let costosGross = 0, costosCount = 0, costosCredit = 0;
    let totalObligGross = 0, totalObligCount = 0, totalObligCredit = 0;

    if (isRecaudo) {
      for (const k in docs) {
        const open = docs[k].debit - docs[k].credit;
        if (open > EPS) {
          portfolioGross += open;
          portfolioCount++;
        } else if (open < -EPS) {
          portfolioCreditBalances += Math.abs(open);
          portfolioCreditCount++;
        }
      }
    } else {
      for (const k in docs) {
        const open = docs[k].credit - docs[k].debit;
        const code = String(docs[k].account_code || '');
        if (open > EPS) {
          totalObligGross += open;
          totalObligCount++;
          if (code.startsWith('22')) {
            provGross += open;
            provCount++;
          } else if (code.startsWith('25')) {
            labGross += open;
            labCount++;
          } else {
            costosGross += open;
            costosCount++;
          }
        } else if (open < -EPS) {
          const absVal = Math.abs(open);
          totalObligCredit += absVal;
          if (code.startsWith('22')) {
            provCredit += absVal;
          } else if (code.startsWith('25')) {
            labCredit += absVal;
          } else {
            costosCredit += absVal;
          }
        }
      }
    }

    const portfolioNet = isRecaudo
      ? Math.max(0, portfolioGross - portfolioCreditBalances)
      : Math.max(0, provGross - provCredit);

    let sqlMonth = isRecaudo ? `
      SELECT 
        COALESCE(SUM(l.debit), 0) as total_11
      FROM tx_lines l
      INNER JOIN transactions t ON t.id = l.tx_id
      LEFT JOIN transaction_types tt ON tt.id = t.tx_type_id
      INNER JOIN accounts a ON a.id = l.account_id
      WHERE t.status = 'active'
        AND t.date >= {:startDateStr} AND t.date <= {:endDateStr}
        AND (tt.code = 'RC' OR tt.code LIKE 'RC%' OR t.number LIKE 'RC%')
        AND a.code LIKE '11%'
    ` : `
      SELECT 
        COALESCE(SUM(l.credit), 0) as total_11
      FROM tx_lines l
      INNER JOIN transactions t ON t.id = l.tx_id
      LEFT JOIN transaction_types tt ON tt.id = t.tx_type_id
      INNER JOIN accounts a ON a.id = l.account_id
      WHERE t.status = 'active'
        AND t.date >= {:startDateStr} AND t.date <= {:endDateStr}
        AND (tt.code = 'CE' OR tt.code LIKE 'CE%' OR t.number LIKE 'CE%' OR t.number LIKE 'CG%' OR t.number LIKE 'EF%')
        AND a.code LIKE '11%'
    `;

    const monthBinds = {
      startDateStr: startDate,
      endDateStr: endDate + " 23:59:59"
    };
    if (branchId) {
      sqlMonth += " AND COALESCE(NULLIF(TRIM(l.branch_id), ''), NULLIF(TRIM(t.branch_id), '')) = {:branchId}";
      monthBinds.branchId = branchId;
    }
    if (costCenterId) {
      sqlMonth += " AND l.cost_center_id = {:costCenterId}";
      monthBinds.costCenterId = costCenterId;
    }

    const monthQuery = $app.db().newQuery(sqlMonth);
    monthQuery.bind(monthBinds);

    const monthData = new DynamicModel({ total_11: -0 });
    monthQuery.one(monthData);

    let monthTotal = Number(monthData.total_11 || 0);

    return c.json(200, {
      mode: isRecaudo ? 'recaudos' : 'egresos',
      // Recaudos
      portfolioTotal: portfolioNet,
      portfolioNet: portfolioNet,
      portfolioGross: isRecaudo ? portfolioGross : totalObligGross,
      portfolioCreditBalances: isRecaudo ? portfolioCreditBalances : totalObligCredit,
      portfolioCount: isRecaudo ? portfolioCount : totalObligCount,
      portfolioCreditCount: isRecaudo ? portfolioCreditCount : 0,

      // Egresos (desglose por PUC)
      proveedoresGross: provGross,
      proveedoresNet: Math.max(0, provGross - provCredit),
      proveedoresCount: provCount,
      proveedoresCreditBalances: provCredit,

      obligacionesGross: totalObligGross,
      obligacionesNet: Math.max(0, totalObligGross - totalObligCredit),
      obligacionesCount: totalObligCount,
      obligacionesCreditBalances: totalObligCredit,

      laboralesGross: labGross,
      laboralesCount: labCount,
      costosGross: costosGross,
      costosCount: costosCount,

      monthTotal,
      startDate,
      endDate,
      asOfDate
    });
  } catch (err) {
    return c.json(500, { error: "Error obteniendo métricas de tesorería: " + err.message });
  }
});

routerAdd("GET", "/api/gravy/report-portfolio-aging", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};

  let branchId = String(queryParams.branch_id || queryParams.branch || '').trim();
  if (Array.isArray(branchId)) branchId = String(branchId[0] || '').trim();

  let costCenterId = String(queryParams.cost_center_id || queryParams.cost_center || queryParams.costCenterId || '').trim();
  if (Array.isArray(costCenterId)) costCenterId = String(costCenterId[0] || '').trim();

  if (branchId === "TODAS" || branchId === "TODOS" || branchId === "ALL" || branchId === "null" || branchId === "undefined") branchId = "";
  if (costCenterId === "TODOS" || costCenterId === "TODAS" || costCenterId === "ALL" || costCenterId === "null" || costCenterId === "undefined") costCenterId = "";

  let mode = String(queryParams.mode || "cxc").trim();
  let thirdType = String(queryParams.thirdType || "").trim().toUpperCase();
  let sellerId = String(queryParams.sellerId || "").trim();
  let asOfDate = String(queryParams.asOfDate || "").trim();
  let accountCodesParam = String(queryParams.accountCodes || queryParams.account_codes || queryParams.accountIds || queryParams.account_ids || queryParams.accountId || "").trim();

  if (!asOfDate) {
    asOfDate = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
  } else {
    asOfDate = asOfDate.slice(0, 10);
  }

  try {
    const isCxC = mode === 'cxc';
    const binds = { asOfDateLimit: asOfDate + " 23:59:59" };

    const selectedAccountCodes = accountCodesParam
      ? accountCodesParam.split(',').map(s => s.trim()).filter(Boolean)
      : [];

    let filterClause = "";
    if (selectedAccountCodes.length > 0) {
      const codePlaceholders = selectedAccountCodes.map((_, idx) => `{:acc_code_${idx}}`).join(',');
      const idPlaceholders = selectedAccountCodes.map((_, idx) => `{:acc_id_${idx}}`).join(',');
      selectedAccountCodes.forEach((val, idx) => {
        binds[`acc_code_${idx}`] = val;
        binds[`acc_id_${idx}`] = val;
      });
      filterClause = `(a.code IN (${codePlaceholders}) OR a.id IN (${idPlaceholders}))`;
    } else {
      // Cartera CxC: cuenta 1305 (Clientes) o cuentas del grupo 13 con requiere tercero y maneja cruce
      // Cartera CxP: cuenta 2205 (Proveedores) o cuentas del grupo 22/23/25 con requiere tercero y maneja cruce
      filterClause = isCxC
        ? "(a.code LIKE '1305%' OR (a.code LIKE '13%' AND (a.requires_third_party = 1 OR a.requires_third_party = 'true') AND (a.maneja_cruce = 1 OR a.maneja_cruce = 'true')))"
        : "(a.code LIKE '2205%' OR ((a.code LIKE '22%' OR a.code LIKE '23%' OR a.code LIKE '25%') AND (a.requires_third_party = 1 OR a.requires_third_party = 'true') AND (a.maneja_cruce = 1 OR a.maneja_cruce = 'true')))";
    }

    let sqlAging = `
      SELECT
        l.id,
        l.debit,
        l.credit,
        l.cross_doc_ref,
        COALESCE(l.cross_doc_date, '') AS line_cross_doc_date,
        COALESCE(l.due_date, '') AS line_due_date,
        l.account_id,
        a.code AS account_code,
        a.name AS account_name,
        a.nature AS account_nature,
        a.maneja_cruce AS account_maneja_cruce,
        a.requires_third_party AS account_requires_third_party,
        COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id, 'NO_TERCERO') AS third_party_id,
        COALESCE(tp.name, 'Sin tercero') AS third_party_name,
        COALESCE(tp.doc_number, '') AS third_party_doc,
        COALESCE(tp.type, 'OTRO') AS third_party_type,
        COALESCE(tp.advisor, '') AS tp_advisor,
        COALESCE(seller_tp.name, 'Sin Vendedor') AS seller_name,
        COALESCE(seller_tp.doc_number, '') AS seller_doc,
        t.date AS tx_date,
        COALESCE(t.payment_days, tp.payment_days, 0) AS tx_payment_days
      FROM tx_lines l
      INNER JOIN accounts a ON a.id = l.account_id
      INNER JOIN transactions t ON t.id = l.tx_id
      LEFT JOIN third_parties tp ON tp.id = COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id)
      LEFT JOIN third_parties seller_tp ON seller_tp.id = tp.advisor
      WHERE t.status = 'active'
        AND t.date <= {:asOfDateLimit}
        AND (${filterClause})
    `;

    if (branchId) {
      sqlAging += " AND COALESCE(NULLIF(TRIM(l.branch_id), ''), NULLIF(TRIM(t.branch_id), '')) = {:branchId}";
      binds.branchId = branchId;
    }
    if (costCenterId) {
      sqlAging += " AND l.cost_center_id = {:costCenterId}";
      binds.costCenterId = costCenterId;
    }

    const query = $app.db().newQuery(sqlAging);
    query.bind(binds);

    const data = arrayOf(new DynamicModel({
      id: "",
      debit: -0,
      credit: -0,
      cross_doc_ref: "",
      line_cross_doc_date: "",
      line_due_date: "",
      account_id: "",
      account_code: "",
      account_name: "",
      account_nature: "",
      account_maneja_cruce: 0,
      account_requires_third_party: 0,
      third_party_id: "",
      third_party_name: "",
      third_party_doc: "",
      third_party_type: "",
      tp_advisor: "",
      seller_name: "",
      seller_doc: "",
      tx_date: "",
      tx_payment_days: 0
    }));
    query.all(data);

    const docs = {};
    const defaultNature = isCxC ? 'debit' : 'credit';

    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      const accCode = String(row.account_code || '').trim();
      const manejaCruce = row.account_maneja_cruce === 1 || row.account_maneja_cruce === true || row.account_maneja_cruce === "1" || row.account_maneja_cruce === "true";
      const reqThird = row.account_requires_third_party === 1 || row.account_requires_third_party === true || row.account_requires_third_party === "1" || row.account_requires_third_party === "true";

      if (selectedAccountCodes.length > 0) {
        if (!selectedAccountCodes.includes(accCode) && !selectedAccountCodes.includes(row.account_id)) {
          continue;
        }
      } else {
        const isEligible = isCxC
          ? (accCode.startsWith('1305') || (accCode.startsWith('13') && reqThird && manejaCruce))
          : (accCode.startsWith('2205') || ((accCode.startsWith('22') || accCode.startsWith('23') || accCode.startsWith('25')) && reqThird && manejaCruce));

        if (!isEligible) continue;
      }

      const tpType = String(row.third_party_type || '').toUpperCase();
      if (thirdType && tpType !== thirdType) continue;

      const currentSellerId = String(row.tp_advisor || '').trim();
      if (sellerId) {
        if (sellerId === 'sin_vendedor') {
          if (currentSellerId) continue;
        } else if (currentSellerId !== sellerId) {
          continue;
        }
      }

      const refRaw = String(row.cross_doc_ref || '').trim();
      const accNature = String(row.account_nature || '').toLowerCase() || defaultNature;
      const ref = refRaw || 'SIN_DOC';
      const key = `${row.account_id}|${row.third_party_id}|${ref}`;
      const lineCrossDate = String(row.line_cross_doc_date || '').trim();
      const lineDueDate = String(row.line_due_date || '').trim();
      const effectiveDocDate = lineCrossDate || row.tx_date;

      if (!docs[key]) {
        docs[key] = {
          account_id: row.account_id,
          account_code: row.account_code,
          account_name: row.account_name,
          nature: accNature,
          third_id: row.third_party_id,
          third_name: row.third_party_name,
          third_doc: row.third_party_doc,
          third_type: tpType || 'OTRO',
          seller_id: currentSellerId,
          seller_name: row.seller_name || 'Sin Vendedor',
          seller_doc: row.seller_doc || '',
          doc_ref: ref,
          doc_date: effectiveDocDate,
          explicit_due_date: lineDueDate,
          payment_days: Number(row.tx_payment_days || 0),
          debit: 0,
          credit: 0
        };
      }

      const doc = docs[key];
      if (effectiveDocDate < String(doc.doc_date)) {
        doc.doc_date = effectiveDocDate;
        doc.payment_days = Number(row.tx_payment_days || 0);
        if (lineDueDate) {
          doc.explicit_due_date = lineDueDate;
        }
      }
      doc.debit += Number(row.debit || 0);
      doc.credit += Number(row.credit || 0);
    }

    const EPS = 0.0001;
    const items = [];

    function diffDays(fromDate, toDate) {
      const from = new Date(fromDate + "T00:00:00");
      const to = new Date(toDate + "T00:00:00");
      if (isNaN(from.getTime()) || isNaN(to.getTime())) return 0;
      return Math.max(0, Math.floor((to.getTime() - from.getTime()) / 86400000));
    }

    function diffDaysSigned(fromDate, toDate) {
      const from = new Date(fromDate + "T00:00:00");
      const to = new Date(toDate + "T00:00:00");
      if (isNaN(from.getTime()) || isNaN(to.getTime())) return 0;
      return Math.floor((to.getTime() - from.getTime()) / 86400000);
    }

    function addDays(dateStr, n) {
      const d = new Date(dateStr + "T00:00:00");
      d.setDate(d.getDate() + Number(n || 0));
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const r = String(d.getDate()).padStart(2, "0");
      return y + "-" + m + "-" + r;
    }

    function agingBucket(openVal, expiredDays) {
      if (openVal < -0.0001) return 'saldo_a_favor';
      if (expiredDays < 0) return 'por_vencer';
      if (expiredDays <= 30) return 'b0_30';
      if (expiredDays <= 60) return 'b31_60';
      if (expiredDays <= 90) return 'b61_90';
      return 'b90p';
    }

    const keys = Object.keys(docs);
    for (let k = 0; k < keys.length; k++) {
      const d = docs[keys[k]];
      const open = d.nature === 'debit'
        ? Number(d.debit || 0) - Number(d.credit || 0)
        : Number(d.credit || 0) - Number(d.debit || 0);

      if (Math.abs(open) <= EPS) continue;

      const dateOnly = String(d.doc_date).split(" ")[0];
      const due_date = d.explicit_due_date ? String(d.explicit_due_date).split(" ")[0] : addDays(dateOnly, d.payment_days || 0);
      const expired_days = diffDaysSigned(due_date, asOfDate);
      const days = diffDays(dateOnly, asOfDate);

      items.push({
        account_id: d.account_id,
        account_code: d.account_code,
        account_name: d.account_name,
        nature: d.nature,
        third_id: d.third_id,
        third_name: d.third_name,
        third_doc: d.third_doc,
        third_type: d.third_type,
        seller_id: d.seller_id,
        seller_name: d.seller_name,
        seller_doc: d.seller_doc,
        doc_ref: d.doc_ref,
        doc_date: dateOnly,
        payment_days: d.payment_days,
        debit: d.debit,
        credit: d.credit,
        open: open,
        days: days,
        due_date: due_date,
        expired_days: expired_days,
        bucket: agingBucket(open, expired_days)
      });
    }

    items.sort((a, b) => {
      const aKey = `${a.account_code}|${a.third_name}|${a.doc_date}|${a.doc_ref}`;
      const bKey = `${b.account_code}|${b.third_name}|${b.doc_date}|${b.doc_ref}`;
      return aKey.localeCompare(bKey);
    });

    return c.json(200, items);
  } catch (err) {
    return c.json(500, { error: "Error en cartera optimizada: " + err.message });
  }
});

routerAdd("GET", "/api/gravy/report-trial-balance", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};

  let branchId = String(queryParams.branch_id || queryParams.branch || '').trim();
  if (Array.isArray(branchId)) branchId = String(branchId[0] || '').trim();

  let costCenterId = String(queryParams.cost_center_id || queryParams.cost_center || queryParams.costCenterId || '').trim();
  if (Array.isArray(costCenterId)) costCenterId = String(costCenterId[0] || '').trim();

  if (branchId === "TODAS" || branchId === "TODOS" || branchId === "ALL" || branchId === "null" || branchId === "undefined") branchId = "";
  if (costCenterId === "TODOS" || costCenterId === "TODAS" || costCenterId === "ALL" || costCenterId === "null" || costCenterId === "undefined") costCenterId = "";

  let fromDate = String(queryParams.fromDate || '').trim();
  let toDate = String(queryParams.toDate || '').trim();

  if (!fromDate || !toDate) {
    return c.json(400, { error: "Los parámetros fromDate y toDate son requeridos." });
  }

  fromDate = fromDate.slice(0, 10);
  toDate = toDate.slice(0, 10);

  let includeThird = false;
  const it = String(queryParams.includeThird || '').trim();
  includeThird = (it === "true" || it === "1");

  let includeProperty = false;
  const ip = String(queryParams.includeProperty || '').trim();
  includeProperty = (ip === "true" || ip === "1");

  let accountPrefix = String(queryParams.accountPrefix || queryParams.accountCode || '').trim();
  accountPrefix = accountPrefix.replace(/[^a-zA-Z0-9]/g, "");

  let propertyId = String(queryParams.propertyId || queryParams.property_id || '').trim();
  if (propertyId) {
    includeProperty = true;
  }

  try {
    let sql = "";
    let toDateLimit = toDate + " 23:59:59";
    let binds = {
      fromDate1: fromDate,
      fromDate2: fromDate,
      fromDate3: fromDate,
      toDate1: toDateLimit,
      toDate2: toDateLimit,
      toDate3: toDateLimit
    };
    let accountWhere = "";

    if (accountPrefix) {
      accountWhere = " AND a.code LIKE {:accountPrefixPattern} ";
      binds.accountPrefixPattern = accountPrefix + "%";
    }

    if (propertyId) {
      accountWhere += " AND prop.id = {:propertyId} ";
      binds.propertyId = propertyId;
    }

    if (branchId) {
      accountWhere += " AND COALESCE(NULLIF(TRIM(l.branch_id), ''), NULLIF(TRIM(t.branch_id), '')) = {:branchId} ";
      binds.branchId = branchId;
    }
    if (costCenterId) {
      accountWhere += " AND l.cost_center_id = {:costCenterId} ";
      binds.costCenterId = costCenterId;
    }

    let tbBookType = String((queryParams && (queryParams.book_type || queryParams.bookType)) || '').toLowerCase().trim();
    if (Array.isArray(tbBookType)) tbBookType = String(tbBookType[0] || '').toLowerCase().trim();
    if (!tbBookType) tbBookType = 'niif';
    if (tbBookType === 'niif') {
      accountWhere += " AND (t.book_type != 'local' OR t.book_type IS NULL OR t.book_type = '') ";
    } else if (tbBookType === 'local') {
      accountWhere += " AND (t.book_type != 'niif' OR t.book_type IS NULL OR t.book_type = '') ";
    }

    if (includeThird && includeProperty) {
      sql = `
        SELECT
          l.account_id AS accountId,
          COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id, 'NO_TERCERO') AS thirdPartyId,
          COALESCE(tp.name, 'Sin tercero') AS thirdPartyName,
          COALESCE(tp.doc_number, '') AS thirdPartyDoc,
          COALESCE(prop.id, '') AS propertyId,
          COALESCE(prop.code, '') AS propertyCode,
          COALESCE(prop.name, '') AS propertyName,
          COALESCE(prop.tower, '') AS propertyTower,
          SUM(CASE WHEN t.date < {:fromDate1} THEN l.debit - l.credit ELSE 0 END) AS prevBalance,
          SUM(CASE WHEN t.date >= {:fromDate2} AND t.date <= {:toDate1} THEN l.debit ELSE 0 END) AS debitSum,
          SUM(CASE WHEN t.date >= {:fromDate3} AND t.date <= {:toDate2} THEN l.credit ELSE 0 END) AS creditSum
        FROM tx_lines l
        INNER JOIN transactions t ON t.id = l.tx_id
        INNER JOIN accounts a ON a.id = l.account_id
        LEFT JOIN third_parties tp ON tp.id = COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id)
        LEFT JOIN ph_invoices phi ON (
          (l.cross_doc_ref != '' AND (
            l.cross_doc_ref = phi.number
            OR l.cross_doc_ref LIKE phi.number || '-%'
          ))
          OR (t.cross_type = 'ph_invoices' AND t.cross_number != '' AND phi.number = t.cross_number)
          OR (l.cross_doc_ref = '' AND phi.tx_id = t.id AND (SELECT count(*) FROM ph_invoices WHERE tx_id = t.id) = 1)
        )
        LEFT JOIN ph_properties prop ON prop.id = COALESCE(
          phi.property_id,
          json_extract(t.teso_params, '$.ph_property_id'),
          CASE 
            WHEN l.cross_doc_ref LIKE 'ANTICIPO-%' THEN SUBSTR(l.cross_doc_ref, -15)
            WHEN l.cross_doc_ref LIKE 'ANT-%' THEN SUBSTR(l.cross_doc_ref, 5) 
            ELSE NULL 
          END
        )
        WHERE t.status = 'active'
          AND t.date <= {:toDate3}
          ${accountWhere}
        GROUP BY
          l.account_id,
          COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id, 'NO_TERCERO'),
          COALESCE(prop.id, '')
      `;
    } else if (includeProperty) {
      sql = `
        SELECT
          l.account_id AS accountId,
          COALESCE(prop.id, '') AS propertyId,
          COALESCE(prop.code, '') AS propertyCode,
          COALESCE(prop.name, '') AS propertyName,
          COALESCE(prop.tower, '') AS propertyTower,
          SUM(CASE WHEN t.date < {:fromDate1} THEN l.debit - l.credit ELSE 0 END) AS prevBalance,
          SUM(CASE WHEN t.date >= {:fromDate2} AND t.date <= {:toDate1} THEN l.debit ELSE 0 END) AS debitSum,
          SUM(CASE WHEN t.date >= {:fromDate3} AND t.date <= {:toDate2} THEN l.credit ELSE 0 END) AS creditSum
        FROM tx_lines l
        INNER JOIN transactions t ON t.id = l.tx_id
        INNER JOIN accounts a ON a.id = l.account_id
        LEFT JOIN ph_invoices phi ON (
          (l.cross_doc_ref != '' AND (
            l.cross_doc_ref = phi.number
            OR l.cross_doc_ref LIKE phi.number || '-%'
          ))
          OR (t.cross_type = 'ph_invoices' AND t.cross_number != '' AND phi.number = t.cross_number)
          OR (l.cross_doc_ref = '' AND phi.tx_id = t.id AND (SELECT count(*) FROM ph_invoices WHERE tx_id = t.id) = 1)
        )
        LEFT JOIN ph_properties prop ON prop.id = COALESCE(
          phi.property_id,
          json_extract(t.teso_params, '$.ph_property_id'),
          CASE 
            WHEN l.cross_doc_ref LIKE 'ANTICIPO-%' THEN SUBSTR(l.cross_doc_ref, -15)
            WHEN l.cross_doc_ref LIKE 'ANT-%' THEN SUBSTR(l.cross_doc_ref, 5) 
            ELSE NULL 
          END
        )
        WHERE t.status = 'active'
          AND t.date <= {:toDate3}
          ${accountWhere}
        GROUP BY
          l.account_id,
          COALESCE(prop.id, '')
      `;
    } else if (includeThird) {
      sql = `
        SELECT
          l.account_id AS accountId,
          COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id, 'NO_TERCERO') AS thirdPartyId,
          COALESCE(tp.name, 'Sin tercero') AS thirdPartyName,
          COALESCE(tp.doc_number, '') AS thirdPartyDoc,
          SUM(CASE WHEN t.date < {:fromDate1} THEN l.debit - l.credit ELSE 0 END) AS prevBalance,
          SUM(CASE WHEN t.date >= {:fromDate2} AND t.date <= {:toDate1} THEN l.debit ELSE 0 END) AS debitSum,
          SUM(CASE WHEN t.date >= {:fromDate3} AND t.date <= {:toDate2} THEN l.credit ELSE 0 END) AS creditSum
        FROM tx_lines l
        INNER JOIN transactions t ON t.id = l.tx_id
        INNER JOIN accounts a ON a.id = l.account_id
        LEFT JOIN third_parties tp ON tp.id = COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id)
        WHERE t.status = 'active'
          AND t.date <= {:toDate3}
          ${accountWhere}
        GROUP BY l.account_id, COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id, 'NO_TERCERO')
      `;
    } else {
      sql = `
        SELECT
          l.account_id AS accountId,
          SUM(CASE WHEN t.date < {:fromDate1} THEN l.debit - l.credit ELSE 0 END) AS prevBalance,
          SUM(CASE WHEN t.date >= {:fromDate2} AND t.date <= {:toDate1} THEN l.debit ELSE 0 END) AS debitSum,
          SUM(CASE WHEN t.date >= {:fromDate3} AND t.date <= {:toDate2} THEN l.credit ELSE 0 END) AS creditSum
        FROM tx_lines l
        INNER JOIN transactions t ON t.id = l.tx_id
        INNER JOIN accounts a ON a.id = l.account_id
        WHERE t.status = 'active'
          AND t.date <= {:toDate3}
          ${accountWhere}
        GROUP BY l.account_id
      `;
    }

    const query = $app.db().newQuery(sql);
    query.bind(binds);

    if (includeThird && includeProperty) {
      const data = arrayOf(new DynamicModel({
        accountId: "",
        thirdPartyId: "",
        thirdPartyName: "",
        thirdPartyDoc: "",
        propertyId: "",
        propertyCode: "",
        propertyName: "",
        propertyTower: "",
        prevBalance: -0,
        debitSum: -0,
        creditSum: -0
      }));
      query.all(data);
      return c.json(200, data);
    } else if (includeProperty) {
      const data = arrayOf(new DynamicModel({
        accountId: "",
        propertyId: "",
        propertyCode: "",
        propertyName: "",
        propertyTower: "",
        prevBalance: -0,
        debitSum: -0,
        creditSum: -0
      }));
      query.all(data);
      return c.json(200, data);
    } else if (includeThird) {
      const data = arrayOf(new DynamicModel({
        accountId: "",
        thirdPartyId: "",
        thirdPartyName: "",
        thirdPartyDoc: "",
        prevBalance: -0,
        debitSum: -0,
        creditSum: -0
      }));
      query.all(data);
      return c.json(200, data);
    } else {
      const data = arrayOf(new DynamicModel({
        accountId: "",
        prevBalance: -0,
        debitSum: -0,
        creditSum: -0
      }));
      query.all(data);
      return c.json(200, data);
    }
  } catch (err) {
    return c.json(500, { error: "Error en balance de prueba optimizado: " + err.message });
  }
});

routerAdd("GET", "/api/gravy/report-journal", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};

  let branchId = String(queryParams.branch_id || queryParams.branch || '').trim();
  if (Array.isArray(branchId)) branchId = String(branchId[0] || '').trim();

  let costCenterId = String(queryParams.cost_center_id || queryParams.cost_center || queryParams.costCenterId || '').trim();
  if (Array.isArray(costCenterId)) costCenterId = String(costCenterId[0] || '').trim();

  if (branchId === "TODAS" || branchId === "TODOS" || branchId === "ALL" || branchId === "null" || branchId === "undefined") branchId = "";
  if (costCenterId === "TODOS" || costCenterId === "TODAS" || costCenterId === "ALL" || costCenterId === "null" || costCenterId === "undefined") costCenterId = "";

  let fromDate = String(queryParams.fromDate || '').trim();
  let toDate = String(queryParams.toDate || '').trim();
  let txTypeId = String(queryParams.txTypeId || '').trim();

  if (!fromDate || !toDate) {
    return c.json(400, { error: "Los parámetros fromDate y toDate son requeridos." });
  }

  fromDate = fromDate.slice(0, 10);
  toDate = toDate.slice(0, 10);

  try {
    let sql = `
      SELECT
        t.date AS fecha,
        t.number AS comprobante,
        COALESCE(NULLIF(TRIM(l.description), ''), NULLIF(TRIM(t.description), ''), '') AS descripcion,
        COALESCE(tp.name, 'Sin tercero') AS tercero,
        COALESCE(tp.doc_number, '') AS terceroDoc,
        a.code AS accountCode,
        a.name AS accountName,
        COALESCE(NULLIF(TRIM(l.cross_doc_ref), ''), NULLIF(TRIM(t.cross_number), ''), '') AS doc_cruce,
        l.debit AS debito,
        l.credit AS credito,
        t.tx_type_id AS typeId,
        COALESCE(tt.code, 'OTROS') AS typeCode,
        COALESCE(tt.name, 'Otros Comprobantes') AS typeName,
        COALESCE(b.name, 'Principal') AS sucursal
      FROM tx_lines l
      INNER JOIN transactions t ON t.id = l.tx_id
      INNER JOIN accounts a ON a.id = l.account_id
      LEFT JOIN third_parties tp ON tp.id = COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id)
      LEFT JOIN transaction_types tt ON tt.id = t.tx_type_id
      LEFT JOIN branches b ON b.id = COALESCE(NULLIF(TRIM(l.branch_id), ''), NULLIF(TRIM(t.branch_id), ''))
      WHERE t.status = 'active'
        AND t.date >= {:fromDate}
        AND t.date <= {:toDate}
    `;

    let jnlBookType = String((queryParams && (queryParams.book_type || queryParams.bookType)) || '').toLowerCase().trim();
    if (Array.isArray(jnlBookType)) jnlBookType = String(jnlBookType[0] || '').toLowerCase().trim();
    if (!jnlBookType) jnlBookType = 'niif';
    if (jnlBookType === 'niif') {
      sql += " AND (t.book_type != 'local' OR t.book_type IS NULL OR t.book_type = '') ";
    } else if (jnlBookType === 'local') {
      sql += " AND (t.book_type != 'niif' OR t.book_type IS NULL OR t.book_type = '') ";
    }

    const binds = { fromDate, toDate: toDate + " 23:59:59" };
    if (txTypeId) {
      sql += " AND t.tx_type_id = {:txTypeId}";
      binds.txTypeId = txTypeId;
    }
    if (branchId) {
      sql += " AND COALESCE(NULLIF(TRIM(l.branch_id), ''), NULLIF(TRIM(t.branch_id), '')) = {:branchId}";
      binds.branchId = branchId;
    }
    if (costCenterId) {
      sql += " AND l.cost_center_id = {:costCenterId}";
      binds.costCenterId = costCenterId;
    }

    const query = $app.db().newQuery(sql);
    query.bind(binds);

    const data = arrayOf(new DynamicModel({
      fecha: "",
      comprobante: "",
      descripcion: "",
      tercero: "",
      terceroDoc: "",
      accountCode: "",
      accountName: "",
      doc_cruce: "",
      debito: -0,
      credito: -0,
      typeId: "",
      typeCode: "",
      typeName: "",
      sucursal: ""
    }));
    query.all(data);

    return c.json(200, data);
  } catch (err) {
    return c.json(500, { error: "Error en libro diario optimizado: " + err.message });
  }
});

routerAdd("GET", "/api/gravy/report-auxiliary", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};

  let branchId = String(queryParams.branch_id || queryParams.branch || '').trim();
  if (Array.isArray(branchId)) branchId = String(branchId[0] || '').trim();

  let costCenterId = String(queryParams.cost_center_id || queryParams.cost_center || queryParams.costCenterId || '').trim();
  if (Array.isArray(costCenterId)) costCenterId = String(costCenterId[0] || '').trim();

  if (branchId === "TODAS" || branchId === "TODOS" || branchId === "ALL" || branchId === "null" || branchId === "undefined") branchId = "";
  if (costCenterId === "TODOS" || costCenterId === "TODAS" || costCenterId === "ALL" || costCenterId === "null" || costCenterId === "undefined") costCenterId = "";

  let fromDate = String(queryParams.fromDate || (c.queryParam ? c.queryParam("fromDate") : '') || '').trim();
  let toDate = String(queryParams.toDate || (c.queryParam ? c.queryParam("toDate") : '') || '').trim();
  let accountIdsStr = String(queryParams.accountIds || (c.queryParam ? c.queryParam("accountIds") : '') || '').trim();
  let thirdId = String(queryParams.thirdId || (c.queryParam ? c.queryParam("thirdId") : '') || '').trim();
  let auxPropertyId = String(queryParams.propertyId || queryParams.property_id || (c.queryParam ? (c.queryParam("propertyId") || c.queryParam("property_id")) : '') || '').trim();

  if (!fromDate || !toDate) {
    return c.json(400, { error: "Los parámetros fromDate y toDate son requeridos." });
  }

  fromDate = fromDate.slice(0, 10);
  toDate = toDate.slice(0, 10);

  const accountIds = accountIdsStr ? accountIdsStr.split(",").filter(Boolean) : [];

  try {
    const openingBinds = { fromDate };
    const periodBinds = { fromDate, toDate: toDate + " 23:59:59" };

    let accountFilter = "";
    if (accountIds.length > 0) {
      const placeholders = [];
      accountIds.forEach((id, index) => {
        const key = `accId${index}`;
        placeholders.push(`{:${key}}`);
        openingBinds[key] = id;
        periodBinds[key] = id;
      });
      accountFilter = " AND l.account_id IN (" + placeholders.join(", ") + ") ";
    }

    let thirdFilter = "";
    if (thirdId) {
      thirdFilter = " AND COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id) = {:thirdId} ";
      openingBinds.thirdId = thirdId;
      periodBinds.thirdId = thirdId;
    }

    let extraCond = "";
    if (branchId) {
      extraCond += " AND COALESCE(NULLIF(TRIM(l.branch_id), ''), NULLIF(TRIM(t.branch_id), '')) = {:branchId} ";
      openingBinds.branchId = branchId;
      periodBinds.branchId = branchId;
    }
    if (costCenterId) {
      extraCond += " AND l.cost_center_id = {:costCenterId} ";
      openingBinds.costCenterId = costCenterId;
      periodBinds.costCenterId = costCenterId;
    }

    let auxBookType = String((queryParams && (queryParams.book_type || queryParams.bookType)) || '').toLowerCase().trim();
    if (Array.isArray(auxBookType)) auxBookType = String(auxBookType[0] || '').toLowerCase().trim();
    if (!auxBookType) auxBookType = 'niif';
    if (auxBookType === 'niif') {
      extraCond += " AND (t.book_type != 'local' OR t.book_type IS NULL OR t.book_type = '') ";
    } else if (auxBookType === 'local') {
      extraCond += " AND (t.book_type != 'niif' OR t.book_type IS NULL OR t.book_type = '') ";
    }

    // ── Filtro por Unidad Habitacional (propertyId) ──────────────────
    // Para el saldo inicial, el join con ph_invoices/ph_properties es necesario
    let propertyJoinOpening = "";
    let propertyCondOpening = "";
    let propertyJoinPeriod = "";
    let propertyCondPeriod = "";
    if (auxPropertyId) {
      openingBinds.auxPropertyId = auxPropertyId;
      periodBinds.auxPropertyId = auxPropertyId;
      propertyJoinOpening = `
        LEFT JOIN ph_invoices phi_o ON (
          (l.cross_doc_ref != '' AND (l.cross_doc_ref = phi_o.number OR l.cross_doc_ref LIKE phi_o.number || '-%'))
          OR (t.cross_type = 'ph_invoices' AND t.cross_number != '' AND phi_o.number = t.cross_number)
          OR (l.cross_doc_ref = '' AND phi_o.tx_id = t.id AND (SELECT count(*) FROM ph_invoices WHERE tx_id = t.id) = 1)
        )
        LEFT JOIN ph_properties prop_o ON prop_o.id = COALESCE(
          phi_o.property_id,
          json_extract(t.teso_params, '$.ph_property_id'),
          CASE 
            WHEN l.cross_doc_ref LIKE 'ANTICIPO-%' THEN SUBSTR(l.cross_doc_ref, -15)
            WHEN l.cross_doc_ref LIKE 'ANT-%' THEN SUBSTR(l.cross_doc_ref, 5) 
            ELSE NULL 
          END
        )`;
      propertyCondOpening = " AND prop_o.id = {:auxPropertyId} ";
      propertyJoinPeriod = "";
      propertyCondPeriod = " AND prop.id = {:auxPropertyId} ";
    }

    const sqlOpening = `
      SELECT
        l.account_id AS accountId,
        COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id, 'NO_TERCERO') AS thirdId,
        (CASE WHEN a.maneja_cruce = 1 OR a.maneja_cruce = 'true' THEN COALESCE(NULLIF(TRIM(l.cross_doc_ref), ''), 'SIN_DOC') ELSE 'NO_CRUCE' END) AS docCruce,
        SUM(l.debit - l.credit) AS balance
      FROM tx_lines l
      INNER JOIN transactions t ON t.id = l.tx_id
      INNER JOIN accounts a ON a.id = l.account_id
      ` + propertyJoinOpening + `
      WHERE t.status = 'active'
        AND t.date < {:fromDate}
        ` + accountFilter + `
        ` + thirdFilter + `
        ` + extraCond + `
        ` + propertyCondOpening + `
      GROUP BY
        l.account_id,
        COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id, 'NO_TERCERO'),
        (CASE WHEN a.maneja_cruce = 1 OR a.maneja_cruce = 'true' THEN COALESCE(NULLIF(TRIM(l.cross_doc_ref), ''), 'SIN_DOC') ELSE 'NO_CRUCE' END)
    `;

    const queryOpening = $app.db().newQuery(sqlOpening);
    queryOpening.bind(openingBinds);
    const dataOpening = arrayOf(new DynamicModel({
      accountId: "",
      thirdId: "",
      docCruce: "",
      balance: -0
    }));
    queryOpening.all(dataOpening);

    const sqlPeriod = `
      SELECT
        t.date AS fecha,
        t.number AS comprobante,
        t.id AS txId,
        l.account_id AS accountId,
        a.code AS accountCode,
        a.name AS accountName,
        a.nature AS accountNature,
        a.maneja_cruce AS accountManejaCruce,
        COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id, 'NO_TERCERO') AS thirdId,
        COALESCE(tp.name, 'Sin tercero') AS thirdName,
        COALESCE(tp.doc_number, '') AS thirdDoc,
        COALESCE(prop.code, '') AS propertyCode,
        COALESCE(prop.name, '') AS propertyName,
        COALESCE(TRIM(l.cross_doc_ref), '') AS doc_cruce,
        COALESCE(NULLIF(TRIM(l.description), ''), NULLIF(TRIM(t.description), ''), '') AS descripcion,
        l.debit AS debito,
        l.credit AS credito
      FROM tx_lines l
      INNER JOIN transactions t ON t.id = l.tx_id
      INNER JOIN accounts a ON a.id = l.account_id
      LEFT JOIN third_parties tp ON tp.id = COALESCE(NULLIF(TRIM(l.third_party_id), ''), t.third_party_id)
      LEFT JOIN ph_invoices phi ON (
        (l.cross_doc_ref != '' AND (
          l.cross_doc_ref = phi.number
          OR l.cross_doc_ref LIKE phi.number || '-%'
        ))
        OR (t.cross_type = 'ph_invoices' AND t.cross_number != '' AND phi.number = t.cross_number)
        OR (l.cross_doc_ref = '' AND phi.tx_id = t.id AND (SELECT count(*) FROM ph_invoices WHERE tx_id = t.id) = 1)
      )
      LEFT JOIN ph_properties prop ON prop.id = COALESCE(
        phi.property_id,
        json_extract(t.teso_params, '$.ph_property_id'),
        CASE 
          WHEN l.cross_doc_ref LIKE 'ANTICIPO-%' THEN SUBSTR(l.cross_doc_ref, -15)
          WHEN l.cross_doc_ref LIKE 'ANT-%' THEN SUBSTR(l.cross_doc_ref, 5) 
          ELSE NULL 
        END
      )
      WHERE t.status = 'active'
        AND t.date >= {:fromDate}
        AND t.date <= {:toDate}
        ` + accountFilter + `
        ` + thirdFilter + `
        ` + extraCond + `
        ` + propertyCondPeriod + `
      ORDER BY t.date ASC, t.number ASC, COALESCE(l.line_order, 0) ASC, l.id ASC
    `;

    const queryPeriod = $app.db().newQuery(sqlPeriod);
    queryPeriod.bind(periodBinds);
    const dataPeriod = arrayOf(new DynamicModel({
      fecha: "",
      comprobante: "",
      txId: "",
      accountId: "",
      accountCode: "",
      accountName: "",
      accountNature: "",
      accountManejaCruce: 0,
      thirdId: "",
      thirdName: "",
      thirdDoc: "",
      propertyCode: "",
      propertyName: "",
      doc_cruce: "",
      descripcion: "",
      debito: -0,
      credito: -0
    }));
    queryPeriod.all(dataPeriod);

    return c.json(200, {
      openingBalances: dataOpening,
      periodLines: dataPeriod
    });
  } catch (err) {
    return c.json(500, { error: "Error en libro auxiliar optimizado: " + err.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// ENDPOINT OPTIMIZADO: Cartera de Propiedad Horizontal (ph_cartera)
// Resuelve en una sola consulta SQLite: facturas + líneas + abonos de tesorería
// Params: cutoffDate, propertyId (opcional), conceptId (opcional)
// ─────────────────────────────────────────────────────────────────────────────
routerAdd("GET", "/api/gravy/report-ph-cartera", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};
  let cutoffDate = String(queryParams.cutoffDate || queryParams.asOfDate || '').trim();
  if (!cutoffDate) {
    cutoffDate = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
  } else {
    cutoffDate = cutoffDate.slice(0, 10);
  }

  let phPropertyId = String(queryParams.propertyId || queryParams.property_id || '').trim();
  let phConceptId = String(queryParams.conceptId || queryParams.concept_id || '').trim();

  try {
    // ── 1. Facturas activas (no anuladas) hasta la fecha de corte ─────────────
    let invFilter = `status IN ('draft','posted','paid') AND date <= {:cutoffDate}`;
    const invBinds = { cutoffDate: cutoffDate + " 23:59:59" };

    if (phPropertyId) {
      invFilter += " AND property_id = {:phPropertyId}";
      invBinds.phPropertyId = phPropertyId;
    }

    const sqlInvoices = `
      SELECT
        phi.id          AS invoice_id,
        phi.number      AS invoice_number,
        phi.period      AS period,
        phi.date        AS invoice_date,
        phi.due_date    AS due_date,
        phi.total       AS total,
        phi.status      AS status,
        phi.property_id AS property_id,
        prop.code       AS property_code,
        prop.name       AS property_name,
        COALESCE(prop.tower, '')     AS tower,
        COALESCE(prop.apartment, '') AS apartment,
        COALESCE(prop.coef_participacion, 0) AS coef,
        COALESCE(tp.id,   '')        AS owner_id,
        COALESCE(tp.name, '')        AS owner_name,
        COALESCE(tp.doc_number, '')  AS owner_doc
      FROM ph_invoices phi
      LEFT JOIN ph_properties prop ON prop.id = phi.property_id
      LEFT JOIN third_parties  tp  ON tp.id   = prop.owner_id
      WHERE ${invFilter}
      ORDER BY phi.date, phi.number
    `;

    const qInv = $app.db().newQuery(sqlInvoices);
    qInv.bind(invBinds);
    const invoices = arrayOf(new DynamicModel({
      invoice_id: "", invoice_number: "", period: "", invoice_date: "",
      due_date: "", total: -0, status: "", property_id: "",
      property_code: "", property_name: "", tower: "", apartment: "",
      coef: -0, owner_id: "", owner_name: "", owner_doc: ""
    }));
    qInv.all(invoices);

    if (invoices.length === 0) {
      return c.json(200, { rows: [], totals: { grandTotal: 0, por_vencer: 0, de_0_a_30: 0, de_31_a_60: 0, de_61_a_90: 0, mayor_a_90: 0 } });
    }

    // ── 2. Líneas de factura con concepto ────────────────────────────────────
    const invIds = invoices.map(i => i.invoice_id).filter(Boolean);
    const invIdPlaceholders = invIds.map((_, idx) => `{:invId${idx}}`).join(",");
    const linesBinds = {};
    invIds.forEach((id, idx) => { linesBinds[`invId${idx}`] = id; });
    if (phConceptId) linesBinds.phConceptId = phConceptId;

    const sqlLines = `
      SELECT
        phl.invoice_id AS invoice_id,
        phl.concept_id AS concept_id,
        COALESCE(bc.name, phl.description, '') AS concept_name,
        SUM(phl.amount) AS amount
      FROM ph_invoice_lines phl
      LEFT JOIN ph_billing_concepts bc ON bc.id = phl.concept_id
      WHERE phl.invoice_id IN (${invIdPlaceholders})
        ${phConceptId ? "AND phl.concept_id = {:phConceptId}" : ""}
      GROUP BY phl.invoice_id, phl.concept_id, COALESCE(bc.name, phl.description, '')
    `;
    const qLines = $app.db().newQuery(sqlLines);
    qLines.bind(linesBinds);
    const lines = arrayOf(new DynamicModel({
      invoice_id: "", concept_id: "", concept_name: "", amount: -0
    }));
    qLines.all(lines);

    // ── 3. Abonos de tesorería (tx_lines que cruzan facturas PH) ────────────
    // Agrupamos créditos netos por referencia de cruce hasta la fecha de corte
    const invNumbers = invoices.map(i => String(i.invoice_number || '').toUpperCase()).filter(Boolean);
    const numPlaceholders = invNumbers.map((_, idx) => `{:invNum${idx}}`).join(",");
    const abonoBinds = { cutoffAbono: cutoffDate + " 23:59:59" };
    invNumbers.forEach((n, idx) => { abonoBinds[`invNum${idx}`] = n; });

    // Excluimos los tx de causación original de ph_invoices para no restarlos como abonos negativos
    const sqlAbonos = `
      SELECT
        l.cross_doc_ref                     AS cross_ref,
        SUM(l.credit - l.debit)             AS abono
      FROM tx_lines l
      INNER JOIN transactions t ON t.id = l.tx_id
      WHERE t.status = 'active'
        AND t.date <= {:cutoffAbono}
        AND t.id NOT IN (
          SELECT DISTINCT tx_id FROM ph_invoices WHERE tx_id IS NOT NULL AND tx_id != ''
        )
        AND (
          UPPER(TRIM(l.cross_doc_ref)) IN (${numPlaceholders})
          OR UPPER(TRIM(l.cross_doc_ref)) LIKE 'ANTICIPO-%'
          OR UPPER(TRIM(l.cross_doc_ref)) LIKE 'ANT-%'
          OR UPPER(TRIM(l.cross_doc_ref)) LIKE 'CF-%'
          OR UPPER(TRIM(l.cross_doc_ref)) LIKE 'SI-%'
        )
        AND l.account_id IN (SELECT id FROM accounts WHERE code LIKE '13%')
      GROUP BY l.cross_doc_ref
    `;
    const qAbonos = $app.db().newQuery(sqlAbonos);
    qAbonos.bind(abonoBinds);
    const abonosRaw = arrayOf(new DynamicModel({ cross_ref: "", abono: -0 }));
    qAbonos.all(abonosRaw);

    // Pre-indexar facturas en O(1) para evitar búsquedas O(N*M)
    const invByPeriodProp = {};
    const invByUpperNum = {};
    const propInfoCache = {};
    for (const inv of invoices) {
      const invNumUpper = String(inv.invoice_number || '').toUpperCase().trim();
      if (invNumUpper) invByUpperNum[invNumUpper] = inv;
      const invPCode = String(inv.period || '').replace('-', '').toUpperCase();
      const invPropUpper = String(inv.property_id || '').toUpperCase();
      if (invPCode && invPropUpper) invByPeriodProp[invPCode + '|' + invPropUpper] = inv;
      if (inv.property_id && !propInfoCache[inv.property_id]) {
        propInfoCache[inv.property_id] = inv;
      }
    }

    // Mapa de abonos acumulados por número de factura y bolsa de anticipos por propiedad
    const abonosMap = {};
    const advancesByProp = {};
    for (const a of abonosRaw) {
      const ref = String(a.cross_ref || '').toUpperCase().trim();
      const val = Number(a.abono || 0);
      if (ref.startsWith('ANTICIPO-')) {
        const parts = ref.split('-');
        if (parts.length >= 3) {
          const pCode = parts[1];
          const pId = parts.slice(2).join('-');
          const matchInv = invByPeriodProp[pCode + '|' + pId.toUpperCase()];
          if (matchInv && matchInv.invoice_number) {
            const mKey = String(matchInv.invoice_number).toUpperCase().trim();
            abonosMap[mKey] = (abonosMap[mKey] || 0) + val;
          } else {
            const pKey = pId.toUpperCase();
            advancesByProp[pKey] = (advancesByProp[pKey] || 0) + val;
          }
        }
      } else if (ref.startsWith('ANT-')) {
        const pKey = ref.substring(4).toUpperCase();
        advancesByProp[pKey] = (advancesByProp[pKey] || 0) + val;
      } else if (ref.startsWith('CF-') || ref.startsWith('SI-') || /^[A-Z]+-\d{6}-\d+/.test(ref)) {
        // Cuota anticipada, saldo inicial o pago por concepto (ej: CF-202609-000078-ADM, SI-202605-0152-ADM)
        const baseInv = ref.split('-').slice(0, 3).join('-');
        const matchInv = invByUpperNum[baseInv];
        if (matchInv) {
          const mKey = String(matchInv.invoice_number || '').toUpperCase().trim();
          abonosMap[mKey] = (abonosMap[mKey] || 0) + val;
        } else {
          abonosMap[ref] = (abonosMap[ref] || 0) + val;
        }
      } else {
        abonosMap[ref] = (abonosMap[ref] || 0) + val;
      }
    }

    // ── 4. Ensamblar filas de respuesta ─────────────────────────────────────
    // Mapa líneas por invoice_id
    const linesByInv = {};
    for (const l of lines) {
      if (!linesByInv[l.invoice_id]) linesByInv[l.invoice_id] = [];
      linesByInv[l.invoice_id].push(l);
    }

    const today = new Date(cutoffDate + "T00:00:00");
    const daysDiff = (dateStr) => {
      if (!dateStr) return 0;
      const d = new Date(String(dateStr).slice(0, 10) + "T00:00:00");
      return Math.floor((today - d) / 86400000);
    };

    const rows = [];
    const totals = { grandTotal: 0, por_vencer: 0, de_0_a_30: 0, de_31_a_60: 0, de_61_a_90: 0, mayor_a_90: 0 };

    for (const inv of invoices) {
      const pKey = String(inv.property_id || '').toUpperCase();
      let propAdvance = advancesByProp[pKey] || 0;
      const numKey = String(inv.invoice_number || '').toUpperCase().trim();
      let totalAbonado = abonosMap[numKey] || 0;
      let saldo = Number(inv.total || 0) - totalAbonado;
      if (propAdvance > 0 && saldo > 0) {
        const applyAdv = Math.min(propAdvance, saldo);
        saldo -= applyAdv;
        totalAbonado += applyAdv;
        propAdvance -= applyAdv;
        advancesByProp[pKey] = propAdvance;
      }

      if (totalAbonado > Number(inv.total || 0)) {
        const surplus = totalAbonado - Number(inv.total || 0);
        advancesByProp[pKey] = (advancesByProp[pKey] || 0) + surplus;
      }

      if (saldo <= 0.01) continue; // factura totalmente pagada

      const dueStr = String(inv.due_date || inv.invoice_date || '').slice(0, 10);
      const daysOverdue = daysDiff(dueStr);

      let por_vencer = 0, de_0_a_30 = 0, de_31_a_60 = 0, de_61_a_90 = 0, mayor_a_90 = 0;
      if (daysOverdue < 0) { por_vencer = saldo; }
      else if (daysOverdue <= 30) { de_0_a_30 = saldo; }
      else if (daysOverdue <= 60) { de_31_a_60 = saldo; }
      else if (daysOverdue <= 90) { de_61_a_90 = saldo; }
      else { mayor_a_90 = saldo; }

      totals.grandTotal += saldo;
      totals.por_vencer += por_vencer;
      totals.de_0_a_30 += de_0_a_30;
      totals.de_31_a_60 += de_31_a_60;
      totals.de_61_a_90 += de_61_a_90;
      totals.mayor_a_90 += mayor_a_90;

      const invLines = linesByInv[inv.invoice_id] || [];

      rows.push({
        invoice_id: inv.invoice_id,
        invoice_number: inv.invoice_number,
        period: inv.period,
        invoice_date: inv.invoice_date,
        due_date: dueStr,
        days_overdue: daysOverdue,
        property_id: inv.property_id,
        property_code: inv.property_code,
        property_name: inv.property_name,
        tower: inv.tower,
        apartment: inv.apartment,
        coef: inv.coef,
        owner_id: inv.owner_id,
        owner_name: inv.owner_name,
        owner_doc: inv.owner_doc,
        total_facturado: Number(inv.total || 0),
        total_abonado: totalAbonado,
        saldo: saldo,
        por_vencer: por_vencer,
        de_0_a_30: de_0_a_30,
        de_31_a_60: de_31_a_60,
        de_61_a_90: de_61_a_90,
        mayor_a_90: mayor_a_90,
        lines: invLines.map(l => ({
          concept_id: l.concept_id,
          concept_name: l.concept_name,
          amount: Number(l.amount || 0)
        }))
      });
    }

    // Agregar saldos a favor (anticipos no absorbidos) bajo Cuota de Administración
    const ownerCache = {};
    for (const pKey in advancesByProp) {
      const rem = advancesByProp[pKey];
      if (rem > 0.01) {
        const pIdLower = pKey.toLowerCase();
        const cachedProp = propInfoCache[pIdLower];
        if (cachedProp) {
          rows.push({
            invoice_id: "ADV-" + pKey,
            invoice_number: "ANTICIPO",
            period: "Anticipo",
            invoice_date: "",
            due_date: "",
            days_overdue: -1,
            property_id: cachedProp.property_id,
            property_code: cachedProp.property_code,
            property_name: cachedProp.property_name,
            tower: cachedProp.tower,
            apartment: cachedProp.apartment,
            coef: cachedProp.coef,
            owner_id: cachedProp.owner_id,
            owner_name: cachedProp.owner_name,
            owner_doc: cachedProp.owner_doc,
            total_facturado: 0,
            total_abonado: rem,
            saldo: -rem,
            por_vencer: -rem,
            de_0_a_30: 0,
            de_31_a_60: 0,
            de_61_a_90: 0,
            mayor_a_90: 0,
            lines: [{
              concept_id: "ADM",
              concept_name: "Cuota de administración",
              amount: -rem
            }]
          });
          continue;
        }
        let propRec = null;
        try { propRec = $app.findRecordById("ph_properties", pIdLower); } catch (_) { }
        if (propRec) {
          let ownerRec = null;
          const oId = propRec.getString("owner_id");
          if (oId) {
            if (!ownerCache.hasOwnProperty(oId)) {
              try { ownerCache[oId] = $app.findRecordById("third_parties", oId); } catch (_) { ownerCache[oId] = null; }
            }
            ownerRec = ownerCache[oId];
          }

          rows.push({
            invoice_id: "ADV-" + pKey,
            invoice_number: "ANTICIPO",
            period: "Anticipo",
            invoice_date: "",
            due_date: "",
            days_overdue: -1,
            property_id: propRec.id,
            property_code: propRec.getString("code"),
            property_name: propRec.getString("name"),
            tower: propRec.getString("tower"),
            apartment: propRec.getString("apartment"),
            coef: propRec.getFloat("coef_participacion"),
            owner_id: ownerRec ? ownerRec.id : "",
            owner_name: ownerRec ? ownerRec.getString("name") : "",
            owner_doc: ownerRec ? ownerRec.getString("doc_number") : "",
            total_facturado: 0,
            total_abonado: rem,
            saldo: -rem,
            por_vencer: -rem,
            de_0_a_30: 0,
            de_31_a_60: 0,
            de_61_a_90: 0,
            mayor_a_90: 0,
            lines: [{
              concept_id: "ADM",
              concept_name: "Cuota de administración",
              amount: -rem
            }]
          });
          totals.grandTotal -= rem;
          totals.por_vencer -= rem;
        }
      }
    }

    return c.json(200, { rows, totals });
  } catch (err) {
    return c.json(500, { error: "Error en report-ph-cartera: " + err.message });
  }
});

routerAdd("GET", "/api/gravy/report-cash-flow", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};

  let branchId = String(queryParams.branch_id || queryParams.branch || '').trim();
  if (Array.isArray(branchId)) branchId = String(branchId[0] || '').trim();

  let costCenterId = String(queryParams.cost_center_id || queryParams.cost_center || queryParams.costCenterId || '').trim();
  if (Array.isArray(costCenterId)) costCenterId = String(costCenterId[0] || '').trim();

  if (branchId === "TODAS" || branchId === "TODOS" || branchId === "ALL" || branchId === "null" || branchId === "undefined") branchId = "";
  if (costCenterId === "TODOS" || costCenterId === "TODAS" || costCenterId === "ALL" || costCenterId === "null" || costCenterId === "undefined") costCenterId = "";

  let fromDate = String(queryParams.fromDate || '').trim();
  let toDate = String(queryParams.toDate || '').trim();

  if (!fromDate || !toDate) {
    return c.json(400, { error: "Los parámetros fromDate y toDate son requeridos." });
  }

  fromDate = fromDate.slice(0, 10);
  toDate = toDate.slice(0, 10);

  function classifyCashFlow(accCode) {
    if (!accCode) return { category: "Operación", subcategory: "Otros Egresos" };
    const first = accCode.charAt(0);
    const group2 = accCode.substring(0, 2);
    const group4 = accCode.substring(0, 4);

    if (first === "4") return { category: "Operación", subcategory: "Ventas de Contado" };
    if (group2 === "13") return { category: "Operación", subcategory: "Recaudo de Clientes / Cartera" };
    if (group2 === "22" || group2 === "23") return { category: "Operación", subcategory: "Pago a Proveedores y Acreedores" };
    if (group2 === "25" || group4 === "5105" || group4 === "5205") return { category: "Operación", subcategory: "Nómina y Beneficios a Empleados" };
    if (group2 === "24") return { category: "Operación", subcategory: "Pago de Impuestos y Tasas" };
    if (first === "5" || first === "6") return { category: "Operación", subcategory: "Gastos y Costos Directos" };
    if (group2 === "15") return { category: "Inversión", subcategory: "Adquisición de Activos Fijos" };
    if (["12", "14", "16", "17", "18", "19"].includes(group2)) return { category: "Inversión", subcategory: "Inversiones y Otros Activos" };
    if (group2 === "21") return { category: "Financiación", subcategory: "Obligaciones Financieras (Créditos)" };
    if (first === "3") return { category: "Financiación", subcategory: "Aportes de Capital / Dividendos" };

    return { category: "Operación", subcategory: "Otros Movimientos Operativos" };
  }

  try {
    let extraCond = "";
    const initialBinds = { fromDate };
    const periodBinds = { fromDate, toDate: toDate + " 23:59:59" };

    if (branchId) {
      extraCond += " AND COALESCE(NULLIF(TRIM(l.branch_id), ''), NULLIF(TRIM(t.branch_id), '')) = {:branchId} ";
      initialBinds.branchId = branchId;
      periodBinds.branchId = branchId;
    }
    if (costCenterId) {
      extraCond += " AND l.cost_center_id = {:costCenterId} ";
      initialBinds.costCenterId = costCenterId;
      periodBinds.costCenterId = costCenterId;
    }

    const sqlInitial = `
      SELECT COALESCE(SUM(l.debit - l.credit), 0) AS balance
      FROM tx_lines l
      INNER JOIN transactions t ON t.id = l.tx_id
      INNER JOIN accounts a ON a.id = l.account_id
      WHERE t.status = 'active'
        AND t.date < {:fromDate}
        AND a.code LIKE '11%'
        ${extraCond}
    `;
    const queryInitial = $app.db().newQuery(sqlInitial);
    queryInitial.bind(initialBinds);
    const initialModel = new DynamicModel({ balance: -0 });
    queryInitial.one(initialModel);
    const initialBalance = Number(initialModel.balance) || 0;

    const sqlPeriod = `
      SELECT
        l.tx_id AS txId,
        t.date AS txDate,
        t.number AS txNumber,
        t.description AS txDescription,
        l.debit AS debit,
        l.credit AS credit,
        a.code AS accountCode,
        a.name AS accountName
      FROM tx_lines l
      INNER JOIN transactions t ON t.id = l.tx_id
      INNER JOIN accounts a ON a.id = l.account_id
      WHERE t.status = 'active'
        AND t.date >= {:fromDate}
        AND t.date <= {:toDate}
        ${extraCond}
        AND t.id IN (
          SELECT DISTINCT l2.tx_id
          FROM tx_lines l2
          INNER JOIN accounts a2 ON a2.id = l2.account_id
          WHERE a2.code LIKE '11%'
        )
    `;
    const queryPeriod = $app.db().newQuery(sqlPeriod);
    queryPeriod.bind(periodBinds);
    const periodData = arrayOf(new DynamicModel({
      txId: "",
      txDate: "",
      txNumber: "",
      txDescription: "",
      debit: -0,
      credit: -0,
      accountCode: "",
      accountName: ""
    }));
    queryPeriod.all(periodData);

    const txMap = {};
    for (const row of periodData) {
      if (!txMap[row.txId]) {
        txMap[row.txId] = {
          date: row.txDate,
          number: row.txNumber,
          description: row.txDescription,
          lines: []
        };
      }
      txMap[row.txId].lines.push({
        debit: Number(row.debit) || 0,
        credit: Number(row.credit) || 0,
        code: row.accountCode,
        name: row.accountName
      });
    }

    const flowItems = [];
    const txIds = Object.keys(txMap);

    for (const txId of txIds) {
      const tx = txMap[txId];
      const cashLines = [];
      const nonCashLines = [];

      for (const line of tx.lines) {
        if (line.code.indexOf('11') === 0) {
          cashLines.push(line);
        } else {
          nonCashLines.push(line);
        }
      }

      if (cashLines.length === 0) continue;

      const totalCashDebit = cashLines.reduce((s, cl) => s + cl.debit, 0);
      const totalCashCredit = cashLines.reduce((s, cl) => s + cl.credit, 0);
      const netCashChange = totalCashDebit - totalCashCredit;

      if (Math.abs(netCashChange) < 0.01) continue;

      const isFlowIn = netCashChange > 0;
      const flowAmount = Math.abs(netCashChange);

      let mainCounterpart = null;
      if (nonCashLines.length > 0) {
        nonCashLines.sort((a, b) => {
          const valA = Math.max(a.debit, a.credit);
          const valB = Math.max(b.debit, b.credit);
          return valB - valA;
        });
        mainCounterpart = nonCashLines[0];
      }

      const counterpartCode = mainCounterpart ? mainCounterpart.code : '';
      const counterpartName = mainCounterpart ? mainCounterpart.name : 'Transferencia / Ajuste';
      const classification = classifyCashFlow(counterpartCode);

      flowItems.push({
        type: isFlowIn ? 'Ingreso' : 'Egreso',
        amount: flowAmount,
        category: classification.category,
        subcategory: classification.subcategory,
        accountCode: counterpartCode || '11',
        accountName: counterpartName,
        txDate: tx.date,
        txNumber: tx.number,
        description: tx.description || 'Movimiento de disponible'
      });
    }

    return c.json(200, {
      initialBalance,
      flowItems
    });
  } catch (err) {
    return c.json(500, { error: "Error en flujo de caja optimizado: " + err.message });
  }
});

routerAdd("GET", "/api/gravy/report-sales-by-seller", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};

  let branchId = String(queryParams.branch_id || queryParams.branch || '').trim();
  if (Array.isArray(branchId)) branchId = String(branchId[0] || '').trim();
  if (branchId === "TODAS" || branchId === "TODOS" || branchId === "ALL" || branchId === "null" || branchId === "undefined") branchId = "";

  let startDate = String(queryParams.startDate || '').trim();
  let endDate = String(queryParams.endDate || '').trim();
  let sellerId = String(queryParams.sellerId || '').trim();

  if (!startDate || !endDate) {
    return c.json(400, { error: "Los parámetros startDate y endDate son requeridos." });
  }

  startDate = startDate.slice(0, 10);
  endDate = endDate.slice(0, 10);

  try {
    let sql = `
      SELECT
        inv.id AS invoice_id,
        inv.number AS invoice_number,
        inv.date AS invoice_date,
        COALESCE(inv.payment_method, 'EFECTIVO') AS payment_method,
        inv.status AS status,
        COALESCE(inv.subtotal, 0) AS subtotal,
        COALESCE(inv.iva_total, 0) AS iva_total,
        COALESCE(inv.ret_total, 0) AS ret_total,
        COALESCE(inv.total, 0) AS total,
        COALESCE(inv.seller_id, cust.advisor, '') AS seller_id,
        COALESCE(seller_tp.name, 'Sin Vendedor') AS seller_name,
        COALESCE(seller_tp.doc_number, '') AS seller_doc,
        COALESCE(inv.customer_id, '') AS customer_id,
        COALESCE(cust.name, 'Sin Cliente') AS customer_name,
        COALESCE(cust.doc_number, '') AS customer_doc
      FROM invoices inv
      LEFT JOIN third_parties cust ON cust.id = inv.customer_id
      LEFT JOIN third_parties seller_tp ON seller_tp.id = COALESCE(inv.seller_id, cust.advisor)
      WHERE inv.status != 'voided'
        AND inv.date >= {:startDate}
        AND inv.date <= {:endDateLimit}
    `;

    const binds = {
      startDate: startDate + " 00:00:00",
      endDateLimit: endDate + " 23:59:59"
    };

    if (branchId) {
      sql += " AND inv.branch_id = {:branchId}";
      binds.branchId = branchId;
    }

    const query = $app.db().newQuery(sql);
    query.bind(binds);

    const data = arrayOf(new DynamicModel({
      invoice_id: "",
      invoice_number: "",
      invoice_date: "",
      payment_method: "",
      status: "",
      subtotal: -0,
      iva_total: -0,
      ret_total: -0,
      total: -0,
      seller_id: "",
      seller_name: "",
      seller_doc: "",
      customer_id: "",
      customer_name: "",
      customer_doc: ""
    }));
    query.all(data);

    const items = [];
    for (const row of data) {
      const rowSellerId = String(row.seller_id || '').trim();
      if (sellerId) {
        if (sellerId === 'sin_vendedor' || sellerId === 'NONE') {
          if (rowSellerId) continue;
        } else if (rowSellerId !== sellerId) {
          continue;
        }
      }

      items.push({
        invoice_id: row.invoice_id,
        invoice_number: row.invoice_number,
        invoice_date: String(row.invoice_date).split(" ")[0],
        payment_method: row.payment_method,
        status: row.status,
        subtotal: Number(row.subtotal || 0),
        iva_total: Number(row.iva_total || 0),
        ret_total: Number(row.ret_total || 0),
        total: Number(row.total || 0),
        seller_id: rowSellerId,
        seller_name: row.seller_name || 'Sin Vendedor',
        seller_doc: row.seller_doc || '',
        customer_id: row.customer_id,
        customer_name: row.customer_name || 'Sin Cliente',
        customer_doc: row.customer_doc || ''
      });
    }

    items.sort((a, b) => {
      const aKey = `${a.seller_name}|${a.invoice_date}|${a.invoice_number}`;
      const bKey = `${b.seller_name}|${b.invoice_date}|${b.invoice_number}`;
      return aKey.localeCompare(bKey);
    });

    return c.json(200, items);
  } catch (err) {
    return c.json(500, { error: "Error en reporte de ventas por vendedor: " + err.message });
  }
});

routerAdd("GET", "/api/gravy/report-inventory-as-of", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};

  let branchId = String(queryParams.branch_id || queryParams.branch || '').trim();
  if (Array.isArray(branchId)) branchId = String(branchId[0] || '').trim();
  if (branchId === "TODAS" || branchId === "TODOS" || branchId === "ALL" || branchId === "null" || branchId === "undefined") branchId = "";

  let asOfDate = String(queryParams.asOfDate || '').trim();

  if (!asOfDate) {
    asOfDate = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
  } else {
    asOfDate = asOfDate.slice(0, 10);
  }

  let warehouseId = String(queryParams.warehouseId || '').trim();
  let categoryId = String(queryParams.category || '').trim();
  let lineId = String(queryParams.line || '').trim();

  try {
    let prodSql = `SELECT id, code, name, unit, cost_price, stock_min, stock_max, categoria, linea FROM products WHERE type = 'BIEN' AND active = 1`;
    const prodBinds = {};
    if (categoryId) {
      prodSql += ` AND categoria = {:category}`;
      prodBinds.category = categoryId;
    }
    if (lineId) {
      prodSql += ` AND linea = {:line}`;
      prodBinds.line = lineId;
    }
    prodSql += ` ORDER BY code ASC`;

    const prodQuery = $app.db().newQuery(prodSql);
    prodQuery.bind(prodBinds);

    const prodsData = arrayOf(new DynamicModel({
      id: "",
      code: "",
      name: "",
      unit: "",
      cost_price: -0,
      stock_min: -0,
      stock_max: -0,
      categoria: "",
      linea: ""
    }));
    prodQuery.all(prodsData);

    const prodMap = {};
    for (const p of prodsData) {
      prodMap[p.id] = {
        id: p.id,
        code: p.code,
        name: p.name,
        unit: p.unit || 'UND',
        cost_price: Number(p.cost_price || 0),
        stock_min: p.stock_min !== null ? Number(p.stock_min) : null,
        stock_max: p.stock_max !== null ? Number(p.stock_max) : null,
        categoria: p.categoria || '',
        linea: p.linea || ''
      };
    }

    let movSql = `
      SELECT
        l.product_id,
        l.qty,
        l.unit_cost,
        l.line_order,
        m.id AS mov_id,
        m.mov_type,
        m.warehouse_id,
        m.dest_warehouse_id,
        m.date AS mov_date
      FROM inventory_movement_lines l
      INNER JOIN inventory_movements m ON m.id = l.movement_id
      WHERE m.status = 'applied'
        AND m.date <= {:asOfDateLimit}
    `;

    const movBinds = { asOfDateLimit: asOfDate + " 23:59:59" };
    if (warehouseId) {
      movSql += ` AND (m.warehouse_id = {:warehouseId} OR m.dest_warehouse_id = {:warehouseId})`;
      movBinds.warehouseId = warehouseId;
    }
    if (branchId) {
      movSql += ` AND m.branch_id = {:branchId}`;
      movBinds.branchId = branchId;
    }

    movSql += ` ORDER BY m.date ASC, 
      CASE 
        WHEN m.mov_type IN ('ENTRADA', 'AJUSTE_POSITIVO') THEN 1
        WHEN m.mov_type = 'TRASLADO' THEN 2
        WHEN m.mov_type IN ('SALIDA', 'AJUSTE_NEGATIVO') THEN 3
        ELSE 4
      END ASC,
      m.number ASC,
      l.line_order ASC`;

    const movQuery = $app.db().newQuery(movSql);
    movQuery.bind(movBinds);

    const movsData = arrayOf(new DynamicModel({
      product_id: "",
      qty: -0,
      unit_cost: -0,
      line_order: 0,
      mov_id: "",
      mov_type: "",
      warehouse_id: "",
      dest_warehouse_id: "",
      mov_date: ""
    }));
    movQuery.all(movsData);

    let costingScope = "GLOBAL";
    try {
      const invSetting = $app.findFirstRecordByFilter("settings", "key = 'inventory_settings_v1'");
      if (invSetting) {
        const parsed = JSON.parse(invSetting.getString("value") || "{}");
        if (parsed.costing_scope) costingScope = parsed.costing_scope;
      }
    } catch (_) { }

    const stockMap = {};
    const globalStock = {};

    for (const mov of movsData) {
      if (!prodMap[mov.product_id]) continue;

      const prodId = mov.product_id;
      const qty = Number(mov.qty || 0);
      const cost = Number(mov.unit_cost || 0);
      const mType = mov.mov_type;
      const whOrig = mov.warehouse_id;
      const whDest = mov.dest_warehouse_id;

      const adjust = (pId, wId, qtyDelta, unitCost) => {
        if (!wId) return 0;

        const key = pId + "_" + wId;
        if (!stockMap[key]) {
          stockMap[key] = {
            product_id: pId,
            warehouse_id: wId,
            qty_on_hand: 0,
            avg_cost: prodMap[pId] ? prodMap[pId].cost_price : 0,
            last_mov_date: mov.mov_date
          };
        }

        const st = stockMap[key];
        const curQty = st.qty_on_hand;
        const curCost = st.avg_cost;
        const newQty = curQty + qtyDelta;
        let newCost = curCost;

        if (costingScope !== "GLOBAL") {
          if (qtyDelta > 0 && unitCost !== null && unitCost !== undefined && unitCost > 0) {
            if (newQty > 0) {
              newCost = ((curQty * curCost) + (qtyDelta * unitCost)) / newQty;
            } else {
              newCost = unitCost;
            }
            newCost = Math.round(newCost * 100) / 100;
          }
        }

        st.qty_on_hand = newQty;
        st.avg_cost = newCost;
        st.last_mov_date = mov.mov_date;
        return newCost;
      };

      if (costingScope === "GLOBAL") {
        const g = globalStock[prodId] || { qty: 0, avg_cost: prodMap[prodId] ? prodMap[prodId].cost_price : 0 };
        if (mType === "ENTRADA" || mType === "AJUSTE_POSITIVO") {
          adjust(prodId, whOrig, qty, cost);
          const newGQty = g.qty + qty;
          if (cost > 0) {
            g.avg_cost = newGQty > 0 ? (((Math.max(0, g.qty) * g.avg_cost) + (qty * cost)) / newGQty) : cost;
            g.avg_cost = Math.round(g.avg_cost * 100) / 100;
          }
          g.qty = newGQty;
        } else if (mType === "SALIDA" || mType === "AJUSTE_NEGATIVO") {
          adjust(prodId, whOrig, -qty, null);
          g.qty -= qty;
        } else if (mType === "TRASLADO") {
          adjust(prodId, whOrig, -qty, null);
          if (whDest) {
            adjust(prodId, whDest, qty, null);
          }
        }
        globalStock[prodId] = g;
      } else {
        if (mType === "ENTRADA" || mType === "AJUSTE_POSITIVO") {
          adjust(prodId, whOrig, qty, cost);
        } else if (mType === "SALIDA" || mType === "AJUSTE_NEGATIVO") {
          adjust(prodId, whOrig, -qty, null);
        } else if (mType === "TRASLADO") {
          const keyOrig = prodId + "_" + whOrig;
          const origAvg = stockMap[keyOrig] ? stockMap[keyOrig].avg_cost : 0;
          const transferCost = (cost > 0) ? cost : (origAvg > 0 ? origAvg : (prodMap[prodId]?.cost_price || 0));
          adjust(prodId, whOrig, -qty, null);
          if (whDest) {
            adjust(prodId, whDest, qty, transferCost);
          }
        }
      }
    }

    if (costingScope === "GLOBAL") {
      for (const k in stockMap) {
        const st = stockMap[k];
        const g = globalStock[st.product_id];
        if (g && g.avg_cost > 0) {
          st.avg_cost = g.avg_cost;
        }
      }
    }

    const results = [];
    const keys = Object.keys(stockMap);

    for (const k of keys) {
      const st = stockMap[k];
      if (warehouseId && st.warehouse_id !== warehouseId) continue;
      const prod = prodMap[st.product_id];
      if (!prod) continue;

      results.push({
        product_id: st.product_id,
        warehouse_id: st.warehouse_id,
        qty_on_hand: st.qty_on_hand,
        avg_cost: st.avg_cost,
        last_mov_date: st.last_mov_date,
        expand: {
          product_id: prod
        }
      });
    }

    return c.json(200, {
      asOfDate: asOfDate,
      items: results
    });
  } catch (err) {
    return c.json(500, { error: "Error obteniendo inventario a fecha de corte: " + err.message });
  }
});

routerAdd("GET", "/api/gravy/report-cost-centers", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};

  let branchId = String(queryParams.branch_id || queryParams.branch || '').trim();
  if (Array.isArray(branchId)) branchId = String(branchId[0] || '').trim();

  let costCenterId = String(queryParams.cost_center_id || queryParams.cost_center || queryParams.costCenterId || '').trim();
  if (Array.isArray(costCenterId)) costCenterId = String(costCenterId[0] || '').trim();

  if (branchId === "TODAS" || branchId === "TODOS" || branchId === "ALL" || branchId === "null" || branchId === "undefined") branchId = "";
  if (costCenterId === "TODOS" || costCenterId === "TODAS" || costCenterId === "ALL" || costCenterId === "null" || costCenterId === "undefined") costCenterId = "";

  let fromDate = String(queryParams.fromDate || '').trim();
  let toDate = String(queryParams.toDate || '').trim();

  if (!fromDate || !toDate) {
    return c.json(400, { error: "Los parámetros fromDate y toDate son requeridos." });
  }

  fromDate = fromDate.slice(0, 10);
  toDate = toDate.slice(0, 10);

  try {
    let sql = `
      SELECT
        l.cost_center_id AS cost_center_id,
        COALESCE(cc.code, 'SIN_CENCO') AS cost_center_code,
        COALESCE(cc.name, 'Sin centro de costo') AS cost_center_name,
        SUM(l.debit) AS debit,
        SUM(l.credit) AS credit,
        SUM(l.debit - l.credit) AS balance
      FROM tx_lines l
      INNER JOIN transactions t ON t.id = l.tx_id
      LEFT JOIN cost_centers cc ON cc.id = l.cost_center_id
      WHERE t.status = 'active'
        AND t.date >= {:fromDate}
        AND t.date <= {:toDateLimit}
    `;

    const binds = {
      fromDate: fromDate,
      toDateLimit: toDate + " 23:59:59"
    };

    if (branchId) {
      sql += " AND COALESCE(NULLIF(TRIM(l.branch_id), ''), NULLIF(TRIM(t.branch_id), '')) = {:branchId}";
      binds.branchId = branchId;
    }
    if (costCenterId) {
      sql += " AND l.cost_center_id = {:costCenterId}";
      binds.costCenterId = costCenterId;
    }

    let ccBookType = String((queryParams && (queryParams.book_type || queryParams.bookType)) || '').toLowerCase().trim();
    if (Array.isArray(ccBookType)) ccBookType = String(ccBookType[0] || '').toLowerCase().trim();
    if (!ccBookType) ccBookType = 'niif';
    if (ccBookType === 'niif') {
      sql += " AND (t.book_type != 'local' OR t.book_type IS NULL OR t.book_type = '') ";
    } else if (ccBookType === 'local') {
      sql += " AND (t.book_type != 'niif' OR t.book_type IS NULL OR t.book_type = '') ";
    }

    sql += " GROUP BY l.cost_center_id";

    const query = $app.db().newQuery(sql);
    query.bind(binds);

    const data = arrayOf(new DynamicModel({
      cost_center_id: "",
      cost_center_code: "",
      cost_center_name: "",
      debit: -0,
      credit: -0,
      balance: -0
    }));
    query.all(data);

    return c.json(200, data);
  } catch (err) {
    return c.json(500, { error: "Error en reporte de centros de costo: " + err.message });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// ENDPOINT OPTIMIZADO: Historial Integral de Pagos y Cartera por Cliente
// Resuelve en SQLite la auditoría Maestro-Detalle por Factura:
// Bruto original, retenciones en venta, retenciones en recaudo, pagos aplicados,
// notas crédito, saldo pendiente y anticipos/abonos no cruzados.
// ─────────────────────────────────────────────────────────────────────────────
routerAdd("GET", "/api/gravy/report-client-cartera-history", (c) => {
  let authRecord = null;
  try {
    if (c && c.auth) authRecord = c.auth;
    else if (c && typeof c.requestInfo === "function") {
      const ri = c.requestInfo();
      authRecord = ri ? (ri.auth || ri.authRecord) : null;
    }
  } catch (_) { }
  if (!authRecord) {
    return c.json(401, { error: "No autorizado" });
  }

  let queryParams = {};
  try {
    if (c && typeof c.requestInfo === "function") {
      queryParams = c.requestInfo().query || {};
    }
  } catch (_) { }
  if (!queryParams) queryParams = {};

  let thirdId = String(queryParams.thirdId || (c.queryParam ? c.queryParam("thirdId") : '') || '').trim();
  if (!thirdId) {
    return c.json(400, { error: "El parámetro thirdId es requerido." });
  }

  let fromDate = String(queryParams.fromDate || (c.queryParam ? c.queryParam("fromDate") : '') || '').trim();
  let toDate = String(queryParams.toDate || (c.queryParam ? c.queryParam("toDate") : '') || '').trim();
  let branchId = String(queryParams.branch_id || queryParams.branch || '').trim();
  let costCenterId = String(queryParams.cost_center_id || queryParams.cost_center || '').trim();
  let statusFilter = String(queryParams.statusFilter || queryParams.status || 'ALL').trim().toUpperCase();

  if (branchId === "TODAS" || branchId === "TODOS" || branchId === "ALL" || branchId === "null" || branchId === "undefined") branchId = "";
  if (costCenterId === "TODOS" || costCenterId === "TODAS" || costCenterId === "ALL" || costCenterId === "null" || costCenterId === "undefined") costCenterId = "";

  try {
    // 1. Obtener datos del tercero
    const thirdModel = new DynamicModel({
      id: "",
      name: "",
      doc_number: "",
      doc_type: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      type: ""
    });
    try {
      $app.db().newQuery("SELECT id, name, doc_number, doc_type, phone, email, address, city, type FROM third_parties WHERE id = {:id} LIMIT 1")
        .bind({ id: thirdId })
        .one(thirdModel);
    } catch (_) { }

    // 2. Facturas registradas en la tabla 'invoices' para este cliente
    let sqlInvoices = `
      SELECT 
        inv.id,
        inv.number,
        inv.date,
        COALESCE(NULLIF(TRIM(inv.due_date), ''), inv.date) as due_date,
        inv.total,
        inv.subtotal,
        inv.iva_total,
        inv.ret_total,
        inv.payable_total,
        inv.status,
        COALESCE(inv.notes, '') as notes,
        COALESCE(inv.payment_method, '') as payment_method
      FROM invoices inv
      WHERE inv.customer_id = {:thirdId}
        AND inv.status != 'cancelled'
        AND inv.number NOT LIKE 'NC-%'
    `;
    const invBinds = { thirdId: thirdId };
    if (branchId) {
      sqlInvoices += " AND inv.branch_id = {:branchId} ";
      invBinds.branchId = branchId;
    }
    sqlInvoices += " ORDER BY inv.date ASC, inv.number ASC ";

    const invQuery = $app.db().newQuery(sqlInvoices);
    invQuery.bind(invBinds);
    const invoicesData = arrayOf(new DynamicModel({
      id: "",
      number: "",
      date: "",
      due_date: "",
      total: -0,
      subtotal: -0,
      iva_total: -0,
      ret_total: -0,
      payable_total: -0,
      status: "",
      notes: "",
      payment_method: ""
    }));
    invQuery.all(invoicesData);

    // Mapeo indexado de facturas
    const invMap = {};
    for (let i = 0; i < invoicesData.length; i++) {
      const row = invoicesData[i];
      invMap[row.number] = row;
      const matches = row.number.match(/\\d+$/);
      if (matches && matches[0]) {
        invMap[matches[0]] = row;
        const trimmedNum = String(parseInt(matches[0], 10));
        invMap[trimmedNum] = row;
      }
    }

    // 3. Obtener todas las líneas de cartera (cuentas 13) para este tercero
    let sqlLines = `
      SELECT
        l.id as line_id,
        l.debit,
        l.credit,
        COALESCE(TRIM(l.cross_doc_ref), '') as cross_doc_ref,
        COALESCE(NULLIF(TRIM(l.description), ''), NULLIF(TRIM(t.description), ''), '') as line_desc,
        t.id as tx_id,
        t.date as tx_date,
        t.number as tx_number,
        t.description as tx_desc,
        COALESCE(t.teso_params, '') as teso_params,
        COALESCE(tt.name, 'Movimiento') as tx_type_name,
        COALESCE(tt.code, '') as tx_type_code,
        a.code as account_code,
        a.name as account_name
      FROM tx_lines l
      INNER JOIN transactions t ON t.id = l.tx_id
      INNER JOIN accounts a ON a.id = l.account_id
      LEFT JOIN transaction_types tt ON tt.id = t.tx_type_id
      WHERE t.status = 'active'
        AND (l.third_party_id = {:thirdId} OR (COALESCE(l.third_party_id, '') = '' AND t.third_party_id = {:thirdId}))
        AND (a.code LIKE '1305%' OR (a.code LIKE '13%' AND (a.maneja_cruce = 1 OR a.maneja_cruce = 'true')))
    `;
    const lineBinds = { thirdId: thirdId };
    if (branchId) {
      sqlLines += " AND COALESCE(NULLIF(TRIM(l.branch_id), ''), NULLIF(TRIM(t.branch_id), '')) = {:branchId} ";
      lineBinds.branchId = branchId;
    }
    if (costCenterId) {
      sqlLines += " AND l.cost_center_id = {:costCenterId} ";
      lineBinds.costCenterId = costCenterId;
    }
    sqlLines += " ORDER BY t.date ASC, t.number ASC, COALESCE(l.line_order, 0) ASC ";

    const lineQuery = $app.db().newQuery(sqlLines);
    lineQuery.bind(lineBinds);
    const linesData = arrayOf(new DynamicModel({
      line_id: "",
      debit: -0,
      credit: -0,
      cross_doc_ref: "",
      line_desc: "",
      tx_id: "",
      tx_date: "",
      tx_number: "",
      tx_desc: "",
      teso_params: "",
      tx_type_name: "",
      tx_type_code: "",
      account_code: "",
      account_name: ""
    }));
    lineQuery.all(linesData);

    // 4. Agrupación Maestro-Detalle por Factura
    const docGroups = {};
    const uncrossedPayments = [];

    // Sembrar primero todas las facturas
    for (let i = 0; i < invoicesData.length; i++) {
      const inv = invoicesData[i];
      docGroups[inv.number] = {
        invoice_id: inv.id,
        invoice_number: inv.number,
        invoice_date: inv.date,
        due_date: inv.due_date,
        gross_amount: Number(inv.total || 0),
        subtotal: Number(inv.subtotal || 0),
        iva_total: Number(inv.iva_total || 0),
        ret_invoice: Number(inv.ret_total || 0),
        ret_payments: 0,
        total_payments: 0,
        total_notes: 0,
        initial_debits: Number(inv.payable_total || inv.total || 0),
        payments: []
      };
    }

    // Procesar cada línea de cartera
    for (let i = 0; i < linesData.length; i++) {
      const line = linesData[i];
      const ref = String(line.cross_doc_ref || '').trim();

      if (!ref || ref === 'SIN_DOC' || ref.startsWith('ANTICIPO-') || ref.startsWith('ANT-')) {
        if (Number(line.credit || 0) > 0.0001) {
          uncrossedPayments.push({
            tx_id: line.tx_id,
            date: line.tx_date,
            number: line.tx_number,
            tx_type: line.tx_type_name,
            description: line.line_desc || line.tx_desc || 'Abono sin cruce / anticipo',
            amount: Number(line.credit || 0)
          });
        }
        continue;
      }

      let matchedInv = invMap[ref];
      let canonicalRef = matchedInv ? matchedInv.number : ref;

      if (!docGroups[canonicalRef]) {
        docGroups[canonicalRef] = {
          invoice_id: matchedInv ? matchedInv.id : "",
          invoice_number: canonicalRef,
          invoice_date: matchedInv ? matchedInv.date : line.tx_date,
          due_date: matchedInv ? matchedInv.due_date : line.tx_date,
          gross_amount: matchedInv ? Number(matchedInv.total || 0) : 0,
          subtotal: 0,
          iva_total: 0,
          ret_invoice: matchedInv ? Number(matchedInv.ret_total || 0) : 0,
          ret_payments: 0,
          total_payments: 0,
          total_notes: 0,
          initial_debits: 0,
          payments: []
        };
      }

      const grp = docGroups[canonicalRef];

      if (Number(line.debit || 0) > 0.0001) {
        grp.initial_debits += Number(line.debit || 0);
        if (grp.gross_amount === 0) {
          grp.gross_amount = Number(line.debit || 0);
        }
      }

      if (Number(line.credit || 0) > 0.0001) {
        const isNC = (
          line.tx_type_code === 'NC' ||
          line.tx_number.startsWith('NC-') ||
          (line.tx_type_name || '').toLowerCase().indexOf('crédito') !== -1 ||
          (line.line_desc || '').toLowerCase().indexOf('nota crédito') !== -1
        );

        if (isNC) {
          grp.total_notes += Number(line.credit || 0);
        } else {
          grp.total_payments += Number(line.credit || 0);
        }

        grp.payments.push({
          tx_id: line.tx_id,
          date: line.tx_date,
          number: line.tx_number,
          tx_type: line.tx_type_name || (isNC ? 'Nota Crédito' : 'Recibo de Caja'),
          is_nc: isNC,
          description: line.line_desc || line.tx_desc,
          amount: Number(line.credit || 0)
        });
      }
    }

    const today = new Date().toISOString().slice(0, 10);
    const finalInvoices = [];

    let sumGross = 0;
    let sumRetentions = 0;
    let sumPayments = 0;
    let sumNotes = 0;
    let sumBalance = 0;

    const groupKeys = Object.keys(docGroups);
    for (let k = 0; k < groupKeys.length; k++) {
      const g = docGroups[groupKeys[k]];

      if (g.gross_amount === 0 && g.initial_debits === 0 && g.total_payments === 0 && g.total_notes === 0) {
        continue;
      }

      const totalRet = g.ret_invoice + g.ret_payments;
      const baseOriginal = g.gross_amount > 0 ? g.gross_amount : g.initial_debits;

      let rawBalance = baseOriginal - totalRet - g.total_notes - g.total_payments;
      if (Math.abs(rawBalance) < 0.5) rawBalance = 0;

      g.total_retentions = totalRet;
      g.pending_balance = rawBalance;

      let daysOverdue = 0;
      if (rawBalance > 0.5 && g.due_date && g.due_date < today) {
        const d1 = new Date(g.due_date + "T00:00:00");
        const d2 = new Date(today + "T00:00:00");
        daysOverdue = Math.max(0, Math.floor((d2.getTime() - d1.getTime()) / 86400000));
      }
      g.days_overdue = daysOverdue;

      if (rawBalance < -0.5) {
        g.status_cartera = 'A_FAVOR';
      } else if (rawBalance <= 0.5) {
        g.status_cartera = 'PAGADA';
      } else if (daysOverdue > 0) {
        g.status_cartera = 'MORA';
      } else if (g.total_payments > 0 || g.total_notes > 0) {
        g.status_cartera = 'PARCIAL';
      } else {
        g.status_cartera = 'PENDIENTE';
      }

      let inDateRange = true;
      if (fromDate || toDate) {
        const invDateOk = (!fromDate || g.invoice_date >= fromDate) && (!toDate || g.invoice_date <= toDate);
        let hasPaymentInRange = false;
        for (let pIdx = 0; pIdx < g.payments.length; pIdx++) {
          const p = g.payments[pIdx];
          if ((!fromDate || p.date >= fromDate) && (!toDate || p.date <= toDate)) {
            hasPaymentInRange = true;
            break;
          }
        }
        inDateRange = invDateOk || hasPaymentInRange;
      }

      if (!inDateRange) continue;

      if (statusFilter === 'PENDING' && (g.status_cartera === 'PAGADA' || g.status_cartera === 'A_FAVOR')) continue;
      if (statusFilter === 'PAID' && g.status_cartera !== 'PAGADA') continue;
      if (statusFilter === 'A_FAVOR' && g.status_cartera !== 'A_FAVOR') continue;

      sumGross += baseOriginal;
      sumRetentions += totalRet;
      sumPayments += g.total_payments;
      sumNotes += g.total_notes;
      sumBalance += rawBalance;

      finalInvoices.push(g);
    }

    finalInvoices.sort((a, b) => {
      const dateA = a.invoice_date || '';
      const dateB = b.invoice_date || '';
      if (dateB !== dateA) return dateB.localeCompare(dateA);
      return (b.invoice_number || '').localeCompare(a.invoice_number || '');
    });

    const filteredUncrossed = [];
    for (let u = 0; u < uncrossedPayments.length; u++) {
      const up = uncrossedPayments[u];
      if (fromDate && up.date < fromDate) continue;
      if (toDate && up.date > toDate) continue;
      filteredUncrossed.push(up);
    }

    let sumUncrossed = 0;
    for (let u = 0; u < filteredUncrossed.length; u++) {
      sumUncrossed += filteredUncrossed[u].amount;
    }

    let countPaid = 0;
    let countPending = 0;
    let countInFavor = 0;
    let totalInFavor = 0;
    for (let f = 0; f < finalInvoices.length; f++) {
      const invItem = finalInvoices[f];
      if (invItem.status_cartera === 'PAGADA') countPaid++;
      else if (invItem.status_cartera === 'A_FAVOR') {
        countInFavor++;
        totalInFavor += Math.abs(Number(invItem.pending_balance || 0));
      } else countPending++;
    }

    return c.json(200, {
      third: {
        id: thirdModel.id || thirdId,
        name: thirdModel.name || "Cliente",
        doc_number: thirdModel.doc_number || "",
        doc_type: thirdModel.doc_type || "",
        phone: thirdModel.phone || "",
        email: thirdModel.email || "",
        address: thirdModel.address || ""
      },
      invoices: finalInvoices,
      uncrossed_payments: filteredUncrossed,
      summary: {
        total_gross: sumGross,
        total_retentions: sumRetentions,
        total_payments: sumPayments,
        total_notes: sumNotes,
        total_pending: sumBalance,
        total_in_favor: totalInFavor,
        total_uncrossed: sumUncrossed,
        total_collected: sumPayments + sumUncrossed,
        count_invoices: finalInvoices.length,
        count_paid: countPaid,
        count_pending: countPending,
        count_in_favor: countInFavor
      }
    });
  } catch (err) {
    return c.json(500, { error: "Error en historial de cartera: " + err.message });
  }
});
