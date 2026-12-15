/// <reference path="../pb_data/types.d.ts" />

/* ═══════════════════════════════════════════════════════════════════════════
   UTILIDAD: AJUSTE Y REASIGNACIÓN MASIVA DE SUCURSALES Y CENTROS DE COSTO
   ─ Endpoint 1: GET  /api/gravy/bulk-assign-branch-cc/preview
     Busca y previsualiza transacciones contables según filtros combinables
     (fechas, tipo de comprobante, sucursal actual / sin sucursal, centro de
     costo actual / sin centro de costo, rango de consecutivos, búsqueda),
     informando períodos cerrados, documentos DIAN y documentos origen vinculados.
   ─ Endpoint 2: POST /api/gravy/bulk-assign-branch-cc
     Reasigna branch_id (transactions + tx_lines) y/o cost_center_id (tx_lines)
     sobre los documentos seleccionados, con sincronización opcional al
     documento origen y registro completo en audit_log.
   ═══════════════════════════════════════════════════════════════════════════ */

routerAdd("GET", "/api/gravy/bulk-assign-branch-cc/preview", (e) => {
  // 1. Validar autenticación y rol (contador, admin, superadmin)
  let authRecord = e.auth;
  if (!authRecord) {
    try { authRecord = e.requestInfo().authRecord || e.requestInfo().auth; } catch (_) {}
  }
  if (!authRecord) {
    try { authRecord = $apis.requestInfo(e).authRecord; } catch (_) {}
  }
  if (!authRecord) {
    return e.json(401, { success: false, message: "No autenticado en el servidor" });
  }

  const role = String(authRecord.getString("role") || "").toLowerCase().trim();
  if (role !== "superadmin" && role !== "admin" && role !== "contador") {
    return e.json(403, {
      success: false,
      message: "No tienes permisos para usar esta utilidad (requiere CONTADOR, ADMIN o SUPERADMIN)"
    });
  }

  // 2. Leer parámetros de consulta
  let q = {};
  try { q = e.requestInfo().query || {}; } catch (_) {}

  const startDate           = String(q.startDate || q.start_date || "").trim();
  const endDate             = String(q.endDate   || q.end_date   || "").trim();
  const txTypeId            = String(q.txTypeId  || q.tx_type_id || "").trim();
  const currentBranchId     = String(q.currentBranchId || q.current_branch_id || "").trim();
  const currentCostCenterId = String(q.currentCostCenterId || q.current_cost_center_id || "").trim();
  const numberFrom          = String(q.numberFrom || q.number_from || "").trim();
  const numberTo            = String(q.numberTo   || q.number_to   || "").trim();
  const search              = String(q.search || "").trim();
  const statusFilter        = String(q.status || "non_voided").trim().toLowerCase();

  if (startDate && !/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
    return e.json(400, { success: false, message: "Formato de fecha inicial inválido (YYYY-MM-DD)" });
  }
  if (endDate && !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
    return e.json(400, { success: false, message: "Formato de fecha final inválido (YYYY-MM-DD)" });
  }
  if (startDate && endDate && startDate > endDate) {
    return e.json(400, { success: false, message: "La fecha inicial no puede ser posterior a la fecha final" });
  }

  try {
    const db = $app.nonconcurrentDB();

    // 3. Cargar períodos cerrados desde settings ('periodos_cierre')
    const closedPeriods = {};
    try {
      const settingRec = $app.findFirstRecordByFilter("settings", "key = 'periodos_cierre'");
      if (settingRec) {
        const parsed = JSON.parse(settingRec.getString("value") || "[]");
        if (Array.isArray(parsed)) {
          for (let i = 0; i < parsed.length; i++) {
            if (parsed[i] && parsed[i].closed && parsed[i].key) {
              closedPeriods[String(parsed[i].key).trim()] = true;
            }
          }
        }
      }
    } catch (_) {}

    // 4. Construir WHERE dinámico con parámetros enlazados
    const whereClauses = ["1=1"];
    const bindParams = {};

    if (startDate) {
      whereClauses.push("substr(t.date, 1, 10) >= {:startDate}");
      bindParams.startDate = startDate;
    }
    if (endDate) {
      whereClauses.push("substr(t.date, 1, 10) <= {:endDate}");
      bindParams.endDate = endDate;
    }
    if (txTypeId) {
      whereClauses.push("t.tx_type_id = {:txTypeId}");
      bindParams.txTypeId = txTypeId;
    }
    if (statusFilter === "active" || statusFilter === "draft" || statusFilter === "voided") {
      whereClauses.push("LOWER(COALESCE(t.status, 'active')) = {:statusFilter}");
      bindParams.statusFilter = statusFilter;
    } else if (statusFilter === "non_voided") {
      whereClauses.push("LOWER(COALESCE(t.status, 'active')) != 'voided'");
    }

    if (currentBranchId === "__EMPTY__") {
      whereClauses.push(
        "(TRIM(COALESCE(t.branch_id, '')) = '' OR EXISTS (" +
        "  SELECT 1 FROM tx_lines l WHERE l.tx_id = t.id AND TRIM(COALESCE(l.branch_id, '')) = ''" +
        "))"
      );
    } else if (currentBranchId) {
      whereClauses.push(
        "(t.branch_id = {:currentBranchId} OR EXISTS (" +
        "  SELECT 1 FROM tx_lines l WHERE l.tx_id = t.id AND l.branch_id = {:currentBranchId}" +
        "))"
      );
      bindParams.currentBranchId = currentBranchId;
    }

    if (currentCostCenterId === "__EMPTY__") {
      whereClauses.push(
        "EXISTS (SELECT 1 FROM tx_lines l WHERE l.tx_id = t.id AND TRIM(COALESCE(l.cost_center_id, '')) = '')"
      );
    } else if (currentCostCenterId) {
      whereClauses.push(
        "EXISTS (SELECT 1 FROM tx_lines l WHERE l.tx_id = t.id AND l.cost_center_id = {:currentCostCenterId})"
      );
      bindParams.currentCostCenterId = currentCostCenterId;
    }

    if (numberFrom) {
      whereClauses.push("t.number >= {:numberFrom}");
      bindParams.numberFrom = numberFrom;
    }
    if (numberTo) {
      whereClauses.push("t.number <= {:numberTo}");
      bindParams.numberTo = numberTo;
    }
    if (search) {
      whereClauses.push(
        "(t.number LIKE {:searchLike} OR COALESCE(t.description, '') LIKE {:searchLike} " +
        "OR COALESCE(tp.name, '') LIKE {:searchLike} OR COALESCE(tp.doc_number, '') LIKE {:searchLike})"
      );
      bindParams.searchLike = "%" + search + "%";
    }

    const whereSql = whereClauses.join(" AND ");

    // 5. Contar total de coincidencias
    const countSql =
      "SELECT COUNT(*) AS cnt " +
      "FROM transactions t " +
      "LEFT JOIN third_parties tp ON tp.id = t.third_party_id " +
      "WHERE " + whereSql;
    const countRow = new DynamicModel({ cnt: 0 });
    db.newQuery(countSql).bind(bindParams).one(countRow);
    const totalMatching = Number(countRow.cnt || 0);

    // 6. Consultar hasta 500 documentos para previsualización
    const listSql =
      "SELECT " +
      "  t.id, " +
      "  t.number, " +
      "  substr(t.date, 1, 10) AS tx_date, " +
      "  COALESCE(t.description, '') AS description, " +
      "  COALESCE(t.status, 'active') AS status, " +
      "  COALESCE(t.branch_id, '') AS branch_id, " +
      "  COALESCE(b.name, '') AS branch_name, " +
      "  COALESCE(tt.code, '') AS tx_type_code, " +
      "  COALESCE(tt.name, '') AS tx_type_name, " +
      "  COALESCE(tp.name, '') AS third_party_name, " +
      "  COALESCE(tp.doc_number, '') AS third_party_doc " +
      "FROM transactions t " +
      "LEFT JOIN branches b ON b.id = t.branch_id " +
      "LEFT JOIN transaction_types tt ON tt.id = t.tx_type_id " +
      "LEFT JOIN third_parties tp ON tp.id = t.third_party_id " +
      "WHERE " + whereSql + " " +
      "ORDER BY substr(t.date, 1, 10) DESC, t.number DESC " +
      "LIMIT 500";

    const txRows = arrayOf(new DynamicModel({
      id: "",
      number: "",
      tx_date: "",
      description: "",
      status: "",
      branch_id: "",
      branch_name: "",
      tx_type_code: "",
      tx_type_name: "",
      third_party_name: "",
      third_party_doc: ""
    }));
    db.newQuery(listSql).bind(bindParams).all(txRows);

    if (txRows.length === 0) {
      return e.json(200, {
        success: true,
        total_matching: 0,
        truncated: false,
        summary: {
          docs_count: 0,
          docs_without_branch: 0,
          lines_without_branch: 0,
          lines_without_cc: 0,
          closed_period_docs: 0,
          dian_docs: 0,
          linked_source_docs: 0
        },
        items: []
      });
    }

    // 7. Enriquecer con estadísticas de tx_lines, documentos DIAN y origen vinculado
    const txIds = [];
    for (let i = 0; i < txRows.length; i++) {
      txIds.push(txRows[i].id);
    }
    const idPlaceholders = txIds.map((_, idx) => "{:id" + idx + "}").join(", ");
    const idBind = {};
    for (let i = 0; i < txIds.length; i++) {
      idBind["id" + i] = txIds[i];
    }

    // 7a. Líneas contables por transacción
    const lineStatsMap = {};
    const lineStatsSql =
      "SELECT " +
      "  l.tx_id, " +
      "  COUNT(*) AS total_lines, " +
      "  SUM(CASE WHEN TRIM(COALESCE(l.branch_id, '')) = '' THEN 1 ELSE 0 END) AS lines_no_branch, " +
      "  SUM(CASE WHEN TRIM(COALESCE(l.cost_center_id, '')) = '' THEN 1 ELSE 0 END) AS lines_no_cc, " +
      "  COALESCE(GROUP_CONCAT(DISTINCT NULLIF(TRIM(cc.name), '')), '') AS cc_names " +
      "FROM tx_lines l " +
      "LEFT JOIN cost_centers cc ON cc.id = l.cost_center_id " +
      "WHERE l.tx_id IN (" + idPlaceholders + ") " +
      "GROUP BY l.tx_id";

    const lineStatRows = arrayOf(new DynamicModel({
      tx_id: "",
      total_lines: 0,
      lines_no_branch: 0,
      lines_no_cc: 0,
      cc_names: ""
    }));
    db.newQuery(lineStatsSql).bind(idBind).all(lineStatRows);
    for (let i = 0; i < lineStatRows.length; i++) {
      const r = lineStatRows[i];
      lineStatsMap[r.tx_id] = {
        total_lines: Number(r.total_lines || 0),
        lines_no_branch: Number(r.lines_no_branch || 0),
        lines_no_cc: Number(r.lines_no_cc || 0),
        cc_names: String(r.cc_names || "")
      };
    }

    // 7b. Documentos electrónicos DIAN (einvoice_docs)
    const dianMap = {};
    try {
      const dianSql = "SELECT tx_id FROM einvoice_docs WHERE tx_id IN (" + idPlaceholders + ")";
      const dianRows = arrayOf(new DynamicModel({ tx_id: "" }));
      db.newQuery(dianSql).bind(idBind).all(dianRows);
      for (let i = 0; i < dianRows.length; i++) {
        dianMap[dianRows[i].tx_id] = true;
      }
    } catch (_) {}

    // 7c. Documentos origen vinculados por tx_id
    const sourceMap = {};
    const sourceCollections = [
      { col: "invoices", label: "Factura Venta" },
      { col: "purchase_invoices", label: "Factura Compra" },
      { col: "inventory_movements", label: "Mov. Inventario" },
      { col: "payroll_periods", label: "Nómina" },
      { col: "ph_invoices", label: "Factura PH" },
      { col: "inmo_invoices", label: "Factura Inmo." }
    ];
    for (let s = 0; s < sourceCollections.length; s++) {
      const sc = sourceCollections[s];
      try {
        const srcSql = "SELECT tx_id FROM " + sc.col + " WHERE tx_id IN (" + idPlaceholders + ")";
        const srcRows = arrayOf(new DynamicModel({ tx_id: "" }));
        db.newQuery(srcSql).bind(idBind).all(srcRows);
        for (let j = 0; j < srcRows.length; j++) {
          if (!sourceMap[srcRows[j].tx_id]) {
            sourceMap[srcRows[j].tx_id] = sc.label;
          }
        }
      } catch (_) {}
    }

    // 8. Armar respuesta final
    let docsWithoutBranch = 0;
    let totalLinesWithoutBranch = 0;
    let totalLinesWithoutCc = 0;
    let closedPeriodDocs = 0;
    let dianDocs = 0;
    let linkedSourceDocs = 0;

    const items = [];
    for (let i = 0; i < txRows.length; i++) {
      const t = txRows[i];
      const ls = lineStatsMap[t.id] || {
        total_lines: 0,
        lines_no_branch: 0,
        lines_no_cc: 0,
        cc_names: ""
      };
      const periodKey = String(t.tx_date || "").slice(0, 7);
      const isClosed = Boolean(periodKey && closedPeriods[periodKey]);
      const isDian = Boolean(dianMap[t.id]);
      const linkedSource = sourceMap[t.id] || "";
      const headerMissingBranch = String(t.branch_id || "").trim() === "";

      if (headerMissingBranch || ls.lines_no_branch > 0) docsWithoutBranch++;
      totalLinesWithoutBranch += ls.lines_no_branch;
      totalLinesWithoutCc += ls.lines_no_cc;
      if (isClosed) closedPeriodDocs++;
      if (isDian) dianDocs++;
      if (linkedSource) linkedSourceDocs++;

      items.push({
        id: t.id,
        number: t.number,
        date: t.tx_date,
        description: t.description,
        status: t.status,
        tx_type_code: t.tx_type_code,
        tx_type_name: t.tx_type_name,
        third_party_name: t.third_party_name,
        third_party_doc: t.third_party_doc,
        branch_id: t.branch_id,
        branch_name: t.branch_name,
        header_missing_branch: headerMissingBranch,
        total_lines: ls.total_lines,
        lines_without_branch: ls.lines_no_branch,
        lines_without_cc: ls.lines_no_cc,
        cost_centers_summary: ls.cc_names,
        is_closed_period: isClosed,
        is_dian_doc: isDian,
        linked_source: linkedSource
      });
    }

    return e.json(200, {
      success: true,
      total_matching: totalMatching,
      truncated: totalMatching > txRows.length,
      summary: {
        docs_count: items.length,
        docs_without_branch: docsWithoutBranch,
        lines_without_branch: totalLinesWithoutBranch,
        lines_without_cc: totalLinesWithoutCc,
        closed_period_docs: closedPeriodDocs,
        dian_docs: dianDocs,
        linked_source_docs: linkedSourceDocs
      },
      items: items
    });
  } catch (err) {
    console.error("[Bulk Assign Branch/CC Preview Error]", err);
    return e.json(500, { success: false, message: "Error al previsualizar documentos: " + err.message });
  }
});

/* ── Endpoint 2: Ejecución de ajuste / reasignación masiva ───────────────── */

routerAdd("POST", "/api/gravy/bulk-assign-branch-cc", (e) => {
  // 1. Validar autenticación y rol (contador, admin, superadmin)
  let authRecord = e.auth;
  if (!authRecord) {
    try { authRecord = e.requestInfo().authRecord || e.requestInfo().auth; } catch (_) {}
  }
  if (!authRecord) {
    try { authRecord = $apis.requestInfo(e).authRecord; } catch (_) {}
  }
  if (!authRecord) {
    return e.json(401, { success: false, message: "No autenticado en el servidor" });
  }

  const role = String(authRecord.getString("role") || "").toLowerCase().trim();
  if (role !== "superadmin" && role !== "admin" && role !== "contador") {
    return e.json(403, {
      success: false,
      message: "No tienes permisos para ejecutar esta acción (requiere CONTADOR, ADMIN o SUPERADMIN)"
    });
  }

  // 2. Leer y validar parámetros
  let body = {};
  try { body = e.requestInfo().body || {}; } catch (_) {}

  const rawTxIds             = Array.isArray(body.txIds) ? body.txIds : [];
  const targetBranchId       = String(body.targetBranchId || "").trim();
  const targetCostCenterId   = String(body.targetCostCenterId || "").trim();
  const applyMode            = String(body.applyMode || "empty_or_filtered").trim();
  const syncSourceDocs       = body.syncSourceDocs !== false;
  const overrideClosedPeriod = body.overrideClosedPeriod === true && role === "superadmin";
  const filterContext        = (body.filterContext && typeof body.filterContext === "object") ? body.filterContext : {};
  const filterBranchId       = String(filterContext.currentBranchId || "").trim();
  const filterCostCenterId   = String(filterContext.currentCostCenterId || "").trim();

  const txIds = [];
  const seenIds = {};
  for (let i = 0; i < rawTxIds.length; i++) {
    const id = String(rawTxIds[i] || "").trim();
    if (/^[a-z0-9]+$/i.test(id) && !seenIds[id]) {
      seenIds[id] = true;
      txIds.push(id);
    }
  }

  if (txIds.length === 0) {
    return e.json(400, { success: false, message: "Debes seleccionar al menos un documento para ajustar" });
  }
  if (!targetBranchId && !targetCostCenterId) {
    return e.json(400, { success: false, message: "Debes seleccionar una Sucursal destino y/o un Centro de Costo destino" });
  }
  if (applyMode !== "empty_or_filtered" && applyMode !== "all_lines") {
    return e.json(400, { success: false, message: "Modo de aplicación inválido" });
  }

  try {
    // 3. Validar existencia de sucursal / centro de costo destino
    let targetBranch = null;
    let targetCostCenter = null;
    if (targetBranchId) {
      try { targetBranch = $app.findRecordById("branches", targetBranchId); } catch (_) {}
      if (!targetBranch) {
        return e.json(404, { success: false, message: "La sucursal de destino no existe" });
      }
    }
    if (targetCostCenterId) {
      try { targetCostCenter = $app.findRecordById("cost_centers", targetCostCenterId); } catch (_) {}
      if (!targetCostCenter) {
        return e.json(404, { success: false, message: "El centro de costo de destino no existe" });
      }
    }

    // 4. Cargar períodos cerrados
    const closedPeriods = {};
    try {
      const settingRec = $app.findFirstRecordByFilter("settings", "key = 'periodos_cierre'");
      if (settingRec) {
        const parsed = JSON.parse(settingRec.getString("value") || "[]");
        if (Array.isArray(parsed)) {
          for (let i = 0; i < parsed.length; i++) {
            if (parsed[i] && parsed[i].closed && parsed[i].key) {
              closedPeriods[String(parsed[i].key).trim()] = true;
            }
          }
        }
      }
    } catch (_) {}

    const db = $app.nonconcurrentDB();

    // 5. Filtrar períodos cerrados antes de ejecutar actualizaciones
    const idPlaceholders = txIds.map((_, idx) => "{:id" + idx + "}").join(", ");
    const idBind = {};
    for (let i = 0; i < txIds.length; i++) {
      idBind["id" + i] = txIds[i];
    }

    const txMetaRows = arrayOf(new DynamicModel({
      id: "",
      number: "",
      tx_date: "",
      branch_id: ""
    }));
    db.newQuery(
      "SELECT id, number, substr(date, 1, 10) AS tx_date, COALESCE(branch_id, '') AS branch_id " +
      "FROM transactions WHERE id IN (" + idPlaceholders + ")"
    ).bind(idBind).all(txMetaRows);

    const allowedTxIds = [];
    const skippedClosedNumbers = [];
    const updatedDocNumbers = [];

    for (let i = 0; i < txMetaRows.length; i++) {
      const r = txMetaRows[i];
      const periodKey = String(r.tx_date || "").slice(0, 7);
      const isClosed = Boolean(periodKey && closedPeriods[periodKey]);
      if (isClosed && !overrideClosedPeriod) {
        skippedClosedNumbers.push(r.number || r.id);
      } else {
        allowedTxIds.push(r.id);
        updatedDocNumbers.push(r.number || r.id);
      }
    }

    if (allowedTxIds.length === 0) {
      return e.json(409, {
        success: false,
        message: "Todos los documentos seleccionados pertenecen a períodos contables cerrados (" +
                 skippedClosedNumbers.slice(0, 5).join(", ") +
                 (skippedClosedNumbers.length > 5 ? "..." : "") +
                 "). Solo un Superadmin puede forzar ajustes en períodos cerrados.",
        skipped_closed: skippedClosedNumbers.length
      });
    }

    const allowedPlaceholders = allowedTxIds.map((_, idx) => "{:aid" + idx + "}").join(", ");
    const allowedBind = {};
    for (let i = 0; i < allowedTxIds.length; i++) {
      allowedBind["aid" + i] = allowedTxIds[i];
    }

    let updatedHeaders = 0;
    let updatedBranchLines = 0;
    let updatedCcLines = 0;
    let syncedSourceDocs = 0;

    // 6. Ejecutar actualizaciones dentro de transacción de BD
    $app.runInTransaction((txApp) => {
      const txDb = txApp.db();

      // 6a. Actualizar Sucursal en cabeceras y líneas
      if (targetBranchId) {
        let headerWhere = "id IN (" + allowedPlaceholders + ")";
        const headerBind = Object.assign({ targetBranchId: targetBranchId }, allowedBind);

        if (applyMode === "empty_or_filtered") {
          if (filterBranchId && filterBranchId !== "__EMPTY__") {
            headerWhere += " AND (TRIM(COALESCE(branch_id, '')) = '' OR branch_id = {:filterBranchId})";
            headerBind.filterBranchId = filterBranchId;
          } else {
            headerWhere += " AND TRIM(COALESCE(branch_id, '')) = ''";
          }
        }

        const countHdrRow = new DynamicModel({ cnt: 0 });
        txDb.newQuery("SELECT COUNT(*) AS cnt FROM transactions WHERE " + headerWhere).bind(headerBind).one(countHdrRow);
        updatedHeaders = Number(countHdrRow.cnt || 0);

        if (updatedHeaders > 0) {
          txDb.newQuery("UPDATE transactions SET branch_id = {:targetBranchId} WHERE " + headerWhere)
            .bind(headerBind)
            .execute();
        }

        let lineBranchWhere = "tx_id IN (" + allowedPlaceholders + ")";
        const lineBranchBind = Object.assign({ targetBranchId: targetBranchId }, allowedBind);

        if (applyMode === "empty_or_filtered") {
          if (filterBranchId && filterBranchId !== "__EMPTY__") {
            lineBranchWhere += " AND (TRIM(COALESCE(branch_id, '')) = '' OR branch_id = {:filterBranchId})";
            lineBranchBind.filterBranchId = filterBranchId;
          } else {
            lineBranchWhere += " AND TRIM(COALESCE(branch_id, '')) = ''";
          }
        }

        const countLbRow = new DynamicModel({ cnt: 0 });
        txDb.newQuery("SELECT COUNT(*) AS cnt FROM tx_lines WHERE " + lineBranchWhere).bind(lineBranchBind).one(countLbRow);
        updatedBranchLines = Number(countLbRow.cnt || 0);

        if (updatedBranchLines > 0) {
          txDb.newQuery("UPDATE tx_lines SET branch_id = {:targetBranchId} WHERE " + lineBranchWhere)
            .bind(lineBranchBind)
            .execute();
        }
      }

      // 6b. Actualizar Centro de Costo en líneas
      if (targetCostCenterId) {
        let lineCcWhere = "tx_id IN (" + allowedPlaceholders + ")";
        const lineCcBind = Object.assign({ targetCostCenterId: targetCostCenterId }, allowedBind);

        if (applyMode === "empty_or_filtered") {
          if (filterCostCenterId && filterCostCenterId !== "__EMPTY__") {
            lineCcWhere += " AND (TRIM(COALESCE(cost_center_id, '')) = '' OR cost_center_id = {:filterCostCenterId})";
            lineCcBind.filterCostCenterId = filterCostCenterId;
          } else {
            lineCcWhere += " AND TRIM(COALESCE(cost_center_id, '')) = ''";
          }
        }

        const countLcRow = new DynamicModel({ cnt: 0 });
        txDb.newQuery("SELECT COUNT(*) AS cnt FROM tx_lines WHERE " + lineCcWhere).bind(lineCcBind).one(countLcRow);
        updatedCcLines = Number(countLcRow.cnt || 0);

        if (updatedCcLines > 0) {
          txDb.newQuery("UPDATE tx_lines SET cost_center_id = {:targetCostCenterId} WHERE " + lineCcWhere)
            .bind(lineCcBind)
            .execute();
        }
      }

      // 6c. Sincronizar sucursal en documentos origen vinculados si existe link (tx_id)
      if (syncSourceDocs && targetBranchId) {
        const sourceCols = [
          "invoices",
          "purchase_invoices",
          "inventory_movements",
          "payroll_periods",
          "ph_invoices",
          "inmo_invoices"
        ];
        const srcBind = Object.assign({ targetBranchId: targetBranchId }, allowedBind);

        for (let s = 0; s < sourceCols.length; s++) {
          const colName = sourceCols[s];
          try {
            const colObj = txApp.findCollectionByNameOrId(colName);
            if (!colObj || !colObj.fields || !colObj.fields.getByName("branch_id")) {
              continue;
            }
            const srcCountRow = new DynamicModel({ cnt: 0 });
            txDb.newQuery(
              "SELECT COUNT(*) AS cnt FROM " + colName + " WHERE tx_id IN (" + allowedPlaceholders + ")"
            ).bind(allowedBind).one(srcCountRow);
            const cnt = Number(srcCountRow.cnt || 0);
            if (cnt > 0) {
              txDb.newQuery(
                "UPDATE " + colName + " SET branch_id = {:targetBranchId} WHERE tx_id IN (" + allowedPlaceholders + ")"
              ).bind(srcBind).execute();
              syncedSourceDocs += cnt;
            }
          } catch (_) {}
        }
      }
    });

    // 7. Registrar en audit_log
    try {
      const auditCol = $app.findCollectionByNameOrId("audit_log");
      const branchLabel = targetBranch
        ? (targetBranch.getString("code") ? targetBranch.getString("code") + " - " : "") + targetBranch.getString("name")
        : "Sin cambio";
      const ccLabel = targetCostCenter
        ? (targetCostCenter.getString("code") ? targetCostCenter.getString("code") + " - " : "") + targetCostCenter.getString("name")
        : "Sin cambio";

      const details =
        "Reasignación masiva Sucursal/C.C. (" + applyMode + ") | " +
        "Sucursal destino: [" + branchLabel + "] | C.C. destino: [" + ccLabel + "] | " +
        "Docs procesados: " + allowedTxIds.length + " (" + updatedDocNumbers.slice(0, 10).join(", ") +
        (updatedDocNumbers.length > 10 ? "..." : "") + ") | " +
        "Cabeceras act.: " + updatedHeaders + ", Líneas Sucursal: " + updatedBranchLines +
        ", Líneas C.C.: " + updatedCcLines + ", Docs origen sinc.: " + syncedSourceDocs +
        (skippedClosedNumbers.length > 0 ? " | Omitidos por período cerrado: " + skippedClosedNumbers.length : "") +
        (overrideClosedPeriod ? " | [SUPERADMIN OVERRIDE PERÍODO CERRADO]" : "");

      const auditRec = new Record(auditCol, {
        event_at:  new Date(Date.now() - 5 * 3600 * 1000).toISOString().replace("T", " ").slice(0, 19),
        action:    "BULK_ASSIGN_BRANCH_CC",
        entity:    "transactions",
        entity_id: allowedTxIds[0] || "",
        details:   details,
        user_id:   authRecord.id,
        username:  authRecord.getString("email") || authRecord.getString("username") || "system"
      });
      $app.save(auditRec);
    } catch (auditErr) {
      console.warn("[Bulk Assign Branch/CC Audit Error]", auditErr.message);
    }

    return e.json(200, {
      success: true,
      message:
        "Ajuste completado en " + allowedTxIds.length + " documento(s). " +
        "Cabeceras actualizadas: " + updatedHeaders +
        ", líneas (sucursal): " + updatedBranchLines +
        ", líneas (C.C.): " + updatedCcLines +
        (syncedSourceDocs > 0 ? ", documentos origen sincronizados: " + syncedSourceDocs : "") +
        (skippedClosedNumbers.length > 0 ? ". Omitidos por período cerrado: " + skippedClosedNumbers.length : "") + ".",
      updated_docs: allowedTxIds.length,
      updated_headers: updatedHeaders,
      updated_branch_lines: updatedBranchLines,
      updated_cc_lines: updatedCcLines,
      synced_source_docs: syncedSourceDocs,
      skipped_closed: skippedClosedNumbers.length
    });
  } catch (err) {
    console.error("[Bulk Assign Branch/CC Execute Error]", err);
    return e.json(500, { success: false, message: "Error al ejecutar el ajuste masivo: " + err.message });
  }
});
