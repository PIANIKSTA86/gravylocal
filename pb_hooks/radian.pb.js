/// <reference path="../pb_data/types.d.ts" />

/**
 * GRAVY v2.0 — radian.pb.js
 * Módulo de integración para Eventos RADIAN y Buzón Tributario DIAN vía MATIAS API.
 * 
 * Gestiona:
 * 1. Conexión y llamada unificada a MATIAS API (/api/ubl2.1/events/...)
 * 2. Ingesta por Correo IMAP (dispara al hub :8088/api/imap/sync e importa CUFEs)
 * 3. Ingesta Masiva por Excel oficial DIAN (POST /events/import-excel)
 * 4. Ingesta puntual por CUFE (POST /events/import-track-id)
 * 5. Emisión de eventos legales DIAN:
 *    - 030: Acuse de Recibo
 *    - 032: Recibo del Bien y/o Prestación del Servicio
 *    - 033: Aceptación Expresa (Título Valor)
 *    - 031: Reclamo con Causales (Inconsistencias, No entrega, etc.)
 */

// Helper para obtener configuración segura
function getRadianSetting(key, defVal) {
  try {
    const r = $app.findFirstRecordByFilter("settings", "key = '" + String(key || '').replace(/'/g, "''") + "'");
    return (r ? r.get("value") : null) || defVal;
  } catch (_) {
    return defVal;
  }
}
globalThis.getRadianSetting = getRadianSetting;

// Obtener URL base de MATIAS API según ambiente
function getMatiasBaseUrl() {
  const env = getRadianSetting("matias_environment", "sandbox");
  if (env === "production") {
    const customUrl = getRadianSetting("matias_custom_url", "");
    return customUrl ? customUrl.replace(/\/+$/, "") : "https://api-v2.matias-api.com/api/ubl2.1";
  }
  return "https://sandbox-api.matias-api.com/api/ubl2.1";
}
globalThis.getMatiasBaseUrl = getMatiasBaseUrl;

// Invocador HTTP centralizado para DIAN API
function callMatiasApi(endpoint, method, payload) {
  const baseUrl = getMatiasBaseUrl();
  const token = getRadianSetting("matias_api_token", "");
  const clientUuid = getRadianSetting("matias_client_uuid", "");

  if (!token) {
    throw new Error("Token de DIAN API no configurado. Vaya a Configuración -> Facturación Electrónica.");
  }

  let fullUrl = baseUrl + endpoint;
  if (clientUuid) {
    fullUrl += (fullUrl.includes("?") ? "&" : "?") + "client_uuid=" + encodeURIComponent(clientUuid);
  }

  const reqOptions = {
    url: fullUrl,
    method: method || "GET",
    headers: {
      "Authorization": "Bearer " + token,
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    timeout: 120
  };

  if (payload && (method === "POST" || method === "PUT" || method === "PATCH")) {
    reqOptions.body = JSON.stringify(payload);
  }

  const res = $http.send(reqOptions);
  let parsed = null;
  try {
    parsed = JSON.parse(res.raw);
  } catch (_) {
    parsed = { raw: res.raw };
  }

  return {
    statusCode: res.statusCode,
    ok: res.statusCode >= 200 && res.statusCode < 300,
    data: parsed,
    raw: res.raw
  };
}
globalThis.callMatiasApi = callMatiasApi;
function getMatiasCaller() {
  if (typeof callMatiasApi === 'function') return callMatiasApi;
  if (typeof globalThis.callMatiasApi === 'function') return globalThis.callMatiasApi;
  throw new Error("El conector de DIAN API no está disponible en este servidor.");
}
globalThis.getMatiasCaller = getMatiasCaller;

// Helper para registrar y asignar el Responsable de Recepción en DIAN API
function syncMatiasReceptionPerson(personOverride) {
  const dni = String(personOverride?.dni || getRadianSetting("radian_responsible_dni", "")).trim();
  const firstName = String(personOverride?.first_name || getRadianSetting("radian_responsible_first_name", "")).trim();
  const lastName = String(personOverride?.last_name || getRadianSetting("radian_responsible_last_name", "")).trim();
  const email = String(personOverride?.email || getRadianSetting("radian_responsible_email", "")).trim() || "notificaciones@empresa.com";
  const jobTitle = String(personOverride?.job_title || getRadianSetting("radian_responsible_job_title", "Representante Legal")).trim();
  const department = String(personOverride?.department || getRadianSetting("radian_responsible_department", "Contabilidad")).trim();

  if (!dni || !firstName) {
    throw new Error("Cédula (DNI) y Nombres del responsable son requeridos para vincular en DIAN API.");
  }

  // 1. Consultar personas existentes
  let personUuid = null;
  const listRes = callMatiasApi("/events/reception-people", "GET");
  if (listRes.ok && listRes.data?.dataRecord?.people) {
    const people = listRes.data.dataRecord.people;
    for (let i = 0; i < people.length; i++) {
      if (String(people[i].dni).trim() === dni) {
        personUuid = people[i].uuid;
        break;
      }
    }
  }

  // 2. Si no existe, crearla
  if (!personUuid) {
    const createRes = callMatiasApi("/events/reception-people", "POST", {
      identity_document_id: 1, // CC
      dni: dni,
      first_name: firstName,
      last_name: lastName || firstName,
      email: email,
      job_title: jobTitle || "Representante Legal",
      department: department || "Contabilidad"
    });

    if (!createRes.ok) {
      const err = createRes.data?.message || createRes.data?.error || ("Error registrando persona en DIAN API (" + createRes.statusCode + ")");
      throw new Error(err);
    }
    personUuid = createRes.data?.dataRecord?.uuid || createRes.data?.data?.uuid || createRes.data?.uuid;
  }

  // 3. Establecer como predeterminado
  if (personUuid) {
    callMatiasApi("/events/reception-people/" + encodeURIComponent(personUuid) + "/default", "POST", {});
  }

  // 4. Asegurar modo manual ERP
  callMatiasApi("/events/reception-people/mode", "PUT", { send_events: false });

  return {
    success: true,
    uuid: personUuid,
    dni: dni,
    name: firstName + " " + lastName,
    job_title: jobTitle
  };
}
globalThis.syncMatiasReceptionPerson = syncMatiasReceptionPerson;


// --- 1. PROBAR CONEXIÓN IMAP ---
routerAdd('POST', '/api/radian/test-imap', (c) => {
  try {
    const body = c.requestInfo()?.body || {};
    const res = $http.send({
      url: 'http://127.0.0.1:8088/api/imap/test',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      timeout: 30
    });

    let parsed = {};
    try { parsed = JSON.parse(res.raw); } catch (_) { parsed = { error: res.raw }; }
    if (res.statusCode !== 200) {
      return c.json(200, { success: false, error: parsed.error || parsed.message || 'Error al conectar con el servidor IMAP' });
    }
    return c.json(res.statusCode, parsed);
  } catch (err) {
    return c.json(200, { success: false, error: 'Error contactando el microservicio IMAP: ' + err.message });
  }
});

// --- 2. SINCRONIZAR CORREO DE FACTURACIÓN (BUZÓN IMAP) ---
routerAdd('POST', '/api/radian/sync-email', (c) => {
  function getRadianSetting(key, defVal) {
    try {
      const r = $app.findFirstRecordByFilter("settings", "key = '" + String(key || '').replace(/'/g, "''") + "'");
      return (r ? r.get("value") : null) || defVal;
    } catch (_) {
      return defVal;
    }
  }

  function getMatiasBaseUrl() {
    const env = getRadianSetting("matias_environment", "sandbox");
    if (env === "production") {
      const customUrl = getRadianSetting("matias_custom_url", "");
      return customUrl ? customUrl.replace(/\/+$/, "") : "https://api-v2.matias-api.com/api/ubl2.1";
    }
    return "https://sandbox-api.matias-api.com/api/ubl2.1";
  }

  function callMatiasApi(endpoint, method, payload) {
    const baseUrl = getMatiasBaseUrl();
    const token = getRadianSetting("matias_api_token", "");
    const clientUuid = getRadianSetting("matias_client_uuid", "");

    if (!token) {
      throw new Error("Token de DIAN API no configurado. Vaya a Configuración -> Facturación Electrónica.");
    }

    let fullUrl = baseUrl + endpoint;
    if (clientUuid) {
      fullUrl += (fullUrl.includes("?") ? "&" : "?") + "client_uuid=" + encodeURIComponent(clientUuid);
    }

    const reqOptions = {
      url: fullUrl,
      method: method || "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      timeout: 120
    };

    if (payload && (method === "POST" || method === "PUT" || method === "PATCH")) {
      reqOptions.body = JSON.stringify(payload);
    }

    const res = $http.send(reqOptions);
    let parsed = null;
    try {
      parsed = JSON.parse(res.raw);
    } catch (_) {
      parsed = { raw: res.raw };
    }

    return {
      statusCode: res.statusCode,
      ok: res.statusCode >= 200 && res.statusCode < 300,
      data: parsed,
      raw: res.raw
    };
  }

  try {
    const getSetting = (typeof globalThis.getRadianSetting === 'function')
      ? globalThis.getRadianSetting
      : (typeof getRadianSetting === 'function' ? getRadianSetting : function(k, d) {
          try {
            const r = $app.findFirstRecordByFilter("settings", "key = '" + String(k || '').replace(/'/g, "''") + "'");
            return (r ? r.get("value") : null) || d;
          } catch (_) { return d; }
        });

    const imapEnabled = getSetting("imap_enabled", "0") === "1";
    const imapHost = getSetting("imap_host", "");
    const imapPort = getSetting("imap_port", "993");
    const imapUser = getSetting("imap_username", "");
    const imapPass = getSetting("imap_password", "");
    const imapTls = getSetting("imap_tls", "1") === "1";

    if (!imapEnabled || !imapHost || !imapUser || !imapPass) {
      return c.json(400, {
        success: false,
        error: "El buzón IMAP no está configurado o está inactivo. Configure el servidor, usuario y contraseña en Configuración -> Buzón IMAP."
      });
    }

    // Llamar al microservicio IMAP en el hub :8088
    const hubRes = $http.send({
      url: 'http://127.0.0.1:8088/api/imap/sync',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        host: imapHost,
        port: imapPort,
        user: imapUser,
        pass: imapPass,
        tls: imapTls,
        maxEmails: 50
      }),
      timeout: 180
    });

    if (hubRes.statusCode !== 200) {
      let errDetails = hubRes.raw;
      try {
        const parsedErr = JSON.parse(hubRes.raw);
        errDetails = parsedErr.error || parsedErr.message || hubRes.raw;
      } catch (_) {}
      return c.json(hubRes.statusCode || 500, { success: false, error: "Error en sincronización IMAP: " + errDetails });
    }

    const hubData = JSON.parse(hubRes.raw);
    const invoices = hubData.invoices || [];
    const orphanPdfCount = Number(hubData.orphanPdfCount || 0);
    const hubWarnings = Array.isArray(hubData.warnings) ? hubData.warnings : [];
    let importedCount = 0;
    let existingCount = 0;
    let foreignCount = 0;
    let enrichedPdfCount = 0;

    const b64Chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    function b64ToByteArray(b64) {
      const str = String(b64).replace(/[\r\n\s]/g, '').replace(/=+$/, '');
      const bytes = [];
      let bc = 0, bs = 0;
      for (let idx = 0; idx < str.length; idx++) {
        const buffer = b64Chars.indexOf(str.charAt(idx));
        if (buffer === -1) continue;
        bs = bc % 4 ? bs * 64 + buffer : buffer;
        if (bc++ % 4) {
          bytes.push(255 & bs >> (-2 * bc & 6));
        }
      }
      return bytes;
    }

    function sanitizeFilename(rawName, fallbackExt) {
      const clean = String(rawName || ('documento' + fallbackExt)).replace(/[^a-zA-Z0-9_\-\.]/g, '_');
      return clean.toLowerCase().endsWith(fallbackExt) ? clean : (clean + fallbackExt);
    }

    function attachFilesToDoc(doc, inv) {
      let attachedPdf = false;
      let attachedXml = false;
      try {
        if (!doc.get("pdf_file") && inv.pdfBase64) {
          const pdfBytes = b64ToByteArray(inv.pdfBase64);
          if (pdfBytes.length > 0) {
            const pdfName = sanitizeFilename(inv.pdfFilename || ('factura_' + (inv.number || inv.cufe.slice(0, 12))), '.pdf');
            doc.set("pdf_file", $filesystem.fileFromBytes(pdfBytes, pdfName));
            attachedPdf = true;
          }
        }
      } catch (pdfErr) {
        console.warn("[GRAVY RADIAN] Advertencia adjuntando pdf_file: " + pdfErr.message);
      }
      try {
        if (!doc.get("xml_file") && inv.xmlContent) {
          const xmlName = sanitizeFilename(inv.xmlFilename || ('factura_' + (inv.number || inv.cufe.slice(0, 12))), '.xml');
          doc.set("xml_file", $filesystem.fileFromBytes(inv.xmlContent, xmlName));
          attachedXml = true;
        }
      } catch (xmlErr) {
        console.warn("[GRAVY RADIAN] Advertencia adjuntando xml_file: " + xmlErr.message);
      }
      return { attachedPdf, attachedXml };
    }

    // Obtener NIT de nuestra empresa para filtrar documentos ajenos
    let companyNit = "";
    try {
      const rNit = $app.findFirstRecordByFilter("settings", "key = 'company_nit'");
      if (rNit) {
        companyNit = String(rNit.get("value") || "").split("-")[0].replace(/[^0-9]/g, "");
      }
    } catch (_) {}

    // Obtener ID del usuario responsable para el registro del documento
    let defaultUserId = c.get("authRecord")?.id || "";
    if (!defaultUserId) {
      try {
        const uRec = $app.findFirstRecordByFilter("users", "id != ''");
        if (uRec) defaultUserId = uRec.id;
      } catch (_) {}
    }

    const col = $app.findCollectionByNameOrId("electronic_documents");
    const colItems = $app.findCollectionByNameOrId("electronic_document_items");
    const colTaxes = $app.findCollectionByNameOrId("electronic_document_taxes");

    for (let i = 0; i < invoices.length; i++) {
      const inv = invoices[i];
      if (!inv.cufe) continue;

      // 1. Filtrar si la factura NO pertenece a esta empresa (Adquirente / Cliente)
      const docCustomerNit = String(inv.customerNit || "").split("-")[0].replace(/[^0-9]/g, "");
      if (companyNit && docCustomerNit && docCustomerNit !== companyNit) {
        console.warn(`[GRAVY RADIAN] Factura ${inv.number} (CUFE ${inv.cufe}) omitida: el adquirente (NIT ${docCustomerNit}) no coincide con nuestra empresa (NIT ${companyNit}).`);
        foreignCount++;
        continue;
      }

      // 2. Verificar si ya existe en la base de datos local
      let existingRecord = null;
      try {
        existingRecord = $app.findFirstRecordByFilter("electronic_documents", "uuid = '" + inv.cufe + "'");
      } catch (_) {}

      if (existingRecord) {
        // Enriquecer archivos (PDF/XML) si aún no los tiene registrados
        const fileRes = attachFilesToDoc(existingRecord, inv);
        if (fileRes.attachedPdf || fileRes.attachedXml) {
          try {
            $app.save(existingRecord);
            if (fileRes.attachedPdf) enrichedPdfCount++;
          } catch (saveFileErr) {
            console.warn("[GRAVY RADIAN] Advertencia guardando archivos en documento existente: " + saveFileErr.message);
          }
        }

        // Enriquecer ítems e impuestos si aún no los tiene registrados
        try {
          let hasItem = null;
          try {
            hasItem = colItems ? $app.findFirstRecordByFilter("electronic_document_items", "document_id = '" + existingRecord.id + "'") : null;
          } catch (_) {
            hasItem = null;
          }

          if (!hasItem && Array.isArray(inv.lines) && colItems) {
            for (let j = 0; j < inv.lines.length; j++) {
              const l = inv.lines[j];
              const itemRec = new Record(colItems, {
                document_id: existingRecord.id,
                code: l.code || "",
                description: l.description || "Producto / Servicio",
                qty: l.qty || 1,
                price: l.price || 0,
                subtotal: l.subtotal || 0
              });
              $app.save(itemRec);
            }
          }

          let hasTax = null;
          try {
            hasTax = colTaxes ? $app.findFirstRecordByFilter("electronic_document_taxes", "document_id = '" + existingRecord.id + "'") : null;
          } catch (_) {
            hasTax = null;
          }

          if (!hasTax && Array.isArray(inv.taxes) && colTaxes) {
            for (let j = 0; j < inv.taxes.length; j++) {
              const t = inv.taxes[j];
              const taxRec = new Record(colTaxes, {
                document_id: existingRecord.id,
                tax_type: t.taxType || "iva",
                rate: t.rate || 0,
                base: t.base || 0,
                amount: t.amount || 0
              });
              $app.save(taxRec);
            }
          }
        } catch (enrichErr) {
          console.warn("[GRAVY RADIAN] Advertencia enriqueciendo documento: " + enrichErr.message);
        }

        existingCount++;
        continue;
      }

      // 3. Encolar en MATIAS API si hay token configurado
      try {
        const token = getRadianSetting("matias_api_token", "");
        if (token) {
          callMatiasApi("/events/import-track-id", "POST", { trackId: inv.cufe });
        }
      } catch (eMatias) {
        console.warn("[GRAVY RADIAN] Advertencia encolando CUFE en MATIAS API: " + eMatias.message);
      }

      // 4. Crear registro en electronic_documents
      const newDoc = new Record(col, {
        uuid: inv.cufe,
        number: inv.number || "SIN-NUMERO",
        document_type: inv.documentType || "invoice_purchase",
        status: "pendiente",
        issue_date: inv.issueDate || new Date().toISOString().slice(0, 10),
        reception_date: new Date().toISOString().replace("T", " ").slice(0, 19),
        supplier_nit: inv.supplierNit || "",
        supplier_name: inv.supplierName || "PROVEEDOR",
        customer_nit: inv.customerNit || "",
        customer_name: inv.customerName || "",
        subtotal: inv.subtotal || 0,
        tax_amount: inv.taxAmount || 0,
        total: inv.total || 0,
        processed: false,
        import_date: new Date().toISOString().replace("T", " ").slice(0, 19),
        reception_source: "email",
        user_id: defaultUserId,
        radian_030_status: "none",
        radian_032_status: "none",
        radian_033_status: "none",
        radian_031_status: "none"
      });

      attachFilesToDoc(newDoc, inv);
      $app.save(newDoc);

      // 5. Guardar cada ítem del documento
      if (Array.isArray(inv.lines) && colItems) {
        for (let j = 0; j < inv.lines.length; j++) {
          const l = inv.lines[j];
          try {
            const itemRec = new Record(colItems, {
              document_id: newDoc.id,
              code: l.code || "",
              description: l.description || "Producto / Servicio",
              qty: l.qty || 1,
              price: l.price || 0,
              subtotal: l.subtotal || 0
            });
            $app.save(itemRec);
          } catch (_) {}
        }
      }

      // 6. Guardar cada impuesto del documento
      if (Array.isArray(inv.taxes) && colTaxes) {
        for (let j = 0; j < inv.taxes.length; j++) {
          const t = inv.taxes[j];
          try {
            const taxRec = new Record(colTaxes, {
              document_id: newDoc.id,
              tax_type: t.taxType || "iva",
              rate: t.rate || 0,
              base: t.base || 0,
              amount: t.amount || 0
            });
            $app.save(taxRec);
          } catch (_) {}
        }
      }

      importedCount++;
    }

    let summaryMsg = `Buzón sincronizado. Facturas nuevas: ${importedCount}, existentes: ${existingCount}.`;
    if (enrichedPdfCount > 0) {
      summaryMsg += ` PDFs adjuntados a existentes: ${enrichedPdfCount}.`;
    }
    if (foreignCount > 0) {
      summaryMsg += ` Omitidas de otra empresa/NIT: ${foreignCount}.`;
    }
    if (orphanPdfCount > 0) {
      summaryMsg += ` PDFs sueltos sin XML omitidos: ${orphanPdfCount}.`;
    }

    return c.json(200, {
      success: true,
      foundCount: invoices.length,
      importedCount: importedCount,
      existingCount: existingCount,
      enrichedPdfCount: enrichedPdfCount,
      foreignCount: foreignCount,
      orphanPdfCount: orphanPdfCount,
      warnings: hubWarnings,
      message: summaryMsg
    });
  } catch (err) {
    console.error("[GRAVY RADIAN] Error en /api/radian/sync-email:", err);
    return c.json(500, { success: false, error: err.message });
  }
});

// --- 3. IMPORTACIÓN MASIVA DESDE EXCEL DE LA DIAN ---
routerAdd('POST', '/api/radian/import-excel', (c) => {
  function getRadianSetting(key, defVal) {
    try {
      const r = $app.findFirstRecordByFilter("settings", "key = '" + String(key || '').replace(/'/g, "''") + "'");
      return (r ? r.get("value") : null) || defVal;
    } catch (_) {
      return defVal;
    }
  }

  function getMatiasBaseUrl() {
    const env = getRadianSetting("matias_environment", "sandbox");
    if (env === "production") {
      const customUrl = getRadianSetting("matias_custom_url", "");
      return customUrl ? customUrl.replace(/\/+$/, "") : "https://api-v2.matias-api.com/api/ubl2.1";
    }
    return "https://sandbox-api.matias-api.com/api/ubl2.1";
  }

  function callMatiasApi(endpoint, method, payload) {
    const baseUrl = getMatiasBaseUrl();
    const token = getRadianSetting("matias_api_token", "");
    const clientUuid = getRadianSetting("matias_client_uuid", "");

    if (!token) {
      throw new Error("Token de DIAN API no configurado. Vaya a Configuración -> Facturación Electrónica.");
    }

    let fullUrl = baseUrl + endpoint;
    if (clientUuid) {
      fullUrl += (fullUrl.includes("?") ? "&" : "?") + "client_uuid=" + encodeURIComponent(clientUuid);
    }

    const reqOptions = {
      url: fullUrl,
      method: method || "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      timeout: 120
    };

    if (payload && (method === "POST" || method === "PUT" || method === "PATCH")) {
      reqOptions.body = JSON.stringify(payload);
    }

    const res = $http.send(reqOptions);
    let parsed = null;
    try {
      parsed = JSON.parse(res.raw);
    } catch (_) {
      parsed = { raw: res.raw };
    }

    return {
      statusCode: res.statusCode,
      ok: res.statusCode >= 200 && res.statusCode < 300,
      data: parsed,
      raw: res.raw
    };
  }

  try {
    const rawBody = c.requestInfo()?.body || {};
    const excelBase64 = rawBody.document_base64 || rawBody.excelBase64 || "";

    if (!excelBase64) {
      return c.json(400, { success: false, error: "Debe suministrar el archivo Excel codificado en Base64." });
    }

    // 1. Transmitir archivo Excel a MATIAS API
    const matiasRes = callMatiasApi("/events/import-excel", "POST", {
      document_base64: excelBase64
    });

    if (!matiasRes.ok) {
      const errMsg = matiasRes.data?.message || matiasRes.data?.error || `Error en el servicio de procesamiento DIAN (${matiasRes.statusCode})`;
      return c.json(matiasRes.statusCode, { success: false, error: errMsg, details: matiasRes.data });
    }

    // 2. Consultar listado de documentos encolados en MATIAS API para sincronizar la base local
    let syncedLocal = 0;
    try {
      const recRes = callMatiasApi("/events/document-receptions?limit=50", "GET");
      if (recRes.ok && recRes.data?.dataRecords?.data) {
        const records = recRes.data.dataRecords.data;
        const col = $app.findCollectionByNameOrId("electronic_documents");

        for (let i = 0; i < records.length; i++) {
          const r = records[i];
          const cufe = r.trackId || r.cufe || r.uuid;
          if (!cufe) continue;

          let localDoc = null;
          try {
            localDoc = $app.findFirstRecordByFilter("electronic_documents", "uuid = '" + cufe + "'");
          } catch (_) {}

          if (!localDoc) {
            localDoc = new Record(col, {
              uuid: cufe,
              number: r.number || r.document_number || "RECIBIDA",
              document_type: "invoice_purchase",
              status: "pendiente",
              issue_date: r.date || r.issue_date || new Date().toISOString().slice(0, 10),
              supplier_nit: r.sender_nit || r.emitter_nit || "",
              supplier_name: r.sender_name || r.emitter_name || "PROVEEDOR",
              subtotal: parseFloat(r.subtotal || 0) || 0,
              tax_amount: parseFloat(r.tax_amount || 0) || 0,
              total: parseFloat(r.total || 0) || 0,
              processed: false,
              import_date: new Date().toISOString().replace("T", " ").slice(0, 19),
              reception_source: "excel_dian",
              matias_reception_id: String(r.id || ""),
              radian_030_status: "none",
              radian_032_status: "none",
              radian_033_status: "none",
              radian_031_status: "none"
            });
            $app.save(localDoc);
            syncedLocal++;
          }
        }
      }
    } catch (eSync) {
      console.warn("[GRAVY RADIAN] Aviso sincronizando recepciones locales: " + eSync.message);
    }

    return c.json(200, {
      success: true,
      matiasResult: matiasRes.data,
      syncedLocal: syncedLocal,
      message: `Excel procesado exitosamente. Facturas sincronizadas: ${syncedLocal}`
    });
  } catch (err) {
    console.error("[GRAVY RADIAN] Error en /api/radian/import-excel:", err);
    return c.json(500, { success: false, error: err.message });
  }
});

// --- 4. IMPORTACIÓN PUNTUAL POR CUFE ---
routerAdd('POST', '/api/radian/import-cufe', (c) => {
  function getRadianSetting(key, defVal) {
    try {
      const r = $app.findFirstRecordByFilter("settings", "key = '" + String(key || '').replace(/'/g, "''") + "'");
      return (r ? r.get("value") : null) || defVal;
    } catch (_) {
      return defVal;
    }
  }

  function getMatiasBaseUrl() {
    const env = getRadianSetting("matias_environment", "sandbox");
    if (env === "production") {
      const customUrl = getRadianSetting("matias_custom_url", "");
      return customUrl ? customUrl.replace(/\/+$/, "") : "https://api-v2.matias-api.com/api/ubl2.1";
    }
    return "https://sandbox-api.matias-api.com/api/ubl2.1";
  }

  function callMatiasApi(endpoint, method, payload) {
    const baseUrl = getMatiasBaseUrl();
    const token = getRadianSetting("matias_api_token", "");
    const clientUuid = getRadianSetting("matias_client_uuid", "");

    if (!token) {
      throw new Error("Token de DIAN API no configurado. Vaya a Configuración -> Facturación Electrónica.");
    }

    let fullUrl = baseUrl + endpoint;
    if (clientUuid) {
      fullUrl += (fullUrl.includes("?") ? "&" : "?") + "client_uuid=" + encodeURIComponent(clientUuid);
    }

    const reqOptions = {
      url: fullUrl,
      method: method || "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      timeout: 120
    };

    if (payload && (method === "POST" || method === "PUT" || method === "PATCH")) {
      reqOptions.body = JSON.stringify(payload);
    }

    const res = $http.send(reqOptions);
    let parsed = null;
    try {
      parsed = JSON.parse(res.raw);
    } catch (_) {
      parsed = { raw: res.raw };
    }

    return {
      statusCode: res.statusCode,
      ok: res.statusCode >= 200 && res.statusCode < 300,
      data: parsed,
      raw: res.raw
    };
  }

  try {
    const rawBody = c.requestInfo()?.body || {};
    const cufe = (rawBody.cufe || rawBody.trackId || "").trim();

    if (!cufe) {
      return c.json(400, { success: false, error: "Debe ingresar el CUFE o TrackID de la factura." });
    }

    // Llamar al servicio para importar el documento
    const matiasRes = callMatiasApi("/events/import-track-id", "POST", { trackId: cufe });

    if (!matiasRes.ok) {
      const errMsg = matiasRes.data?.message || matiasRes.data?.error || `Error al verificar CUFE (${matiasRes.statusCode})`;
      return c.json(matiasRes.statusCode, { success: false, error: errMsg, details: matiasRes.data });
    }

    // Registrar o actualizar localmente
    const col = $app.findCollectionByNameOrId("electronic_documents");
    let localDoc = null;
    try {
      localDoc = $app.findFirstRecordByFilter("electronic_documents", "uuid = '" + cufe + "'");
    } catch (_) {}

    if (!localDoc) {
      localDoc = new Record(col, {
        uuid: cufe,
        number: rawBody.number || "POR-ASIGNAR",
        document_type: "invoice_purchase",
        status: "pendiente",
        issue_date: rawBody.issue_date || new Date().toISOString().slice(0, 10),
        supplier_nit: rawBody.supplier_nit || "",
        supplier_name: rawBody.supplier_name || "PROVEEDOR",
        subtotal: parseFloat(rawBody.subtotal || 0) || 0,
        total: parseFloat(rawBody.total || 0) || 0,
        processed: false,
        import_date: new Date().toISOString().replace("T", " ").slice(0, 19),
        reception_source: "manual_cufe",
        radian_030_status: "none",
        radian_032_status: "none",
        radian_033_status: "none",
        radian_031_status: "none"
      });
      $app.save(localDoc);
    }

    return c.json(200, {
      success: true,
      message: "Factura registrada y vinculada exitosamente con el buzón tributario DIAN.",
      matiasData: matiasRes.data
    });
  } catch (err) {
    console.error("[GRAVY RADIAN] Error en /api/radian/import-cufe:", err);
    return c.json(500, { success: false, error: err.message });
  }
});

// --- 5. EMISIÓN DE EVENTOS RADIAN (030, 032, 033, 031) ---
routerAdd('POST', '/api/radian/send-event', (c) => {
  function getRadianSetting(key, defVal) {
    try {
      const r = $app.findFirstRecordByFilter("settings", "key = '" + String(key || '').replace(/'/g, "''") + "'");
      return (r ? r.get("value") : null) || defVal;
    } catch (_) {
      return defVal;
    }
  }

  function getMatiasBaseUrl() {
    const env = getRadianSetting("matias_environment", "sandbox");
    if (env === "production") {
      const customUrl = getRadianSetting("matias_custom_url", "");
      return customUrl ? customUrl.replace(/\/+$/, "") : "https://api-v2.matias-api.com/api/ubl2.1";
    }
    return "https://sandbox-api.matias-api.com/api/ubl2.1";
  }

  function callMatiasApi(endpoint, method, payload) {
    const baseUrl = getMatiasBaseUrl();
    const token = getRadianSetting("matias_api_token", "");
    const clientUuid = getRadianSetting("matias_client_uuid", "");

    if (!token) {
      throw new Error("Token de DIAN API no configurado. Vaya a Configuración -> Facturación Electrónica.");
    }

    let fullUrl = baseUrl + endpoint;
    if (clientUuid) {
      fullUrl += (fullUrl.includes("?") ? "&" : "?") + "client_uuid=" + encodeURIComponent(clientUuid);
    }

    const reqOptions = {
      url: fullUrl,
      method: method || "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      timeout: 120
    };

    if (payload && (method === "POST" || method === "PUT" || method === "PATCH")) {
      reqOptions.body = JSON.stringify(payload);
    }

    const res = $http.send(reqOptions);
    let parsed = null;
    try {
      parsed = JSON.parse(res.raw);
    } catch (_) {
      parsed = { raw: res.raw };
    }

    return {
      statusCode: res.statusCode,
      ok: res.statusCode >= 200 && res.statusCode < 300,
      data: parsed,
      raw: res.raw
    };
  }

  try {
    const rawBody = c.requestInfo()?.body || {};
    const docId = rawBody.docId || "";
    const eventCode = rawBody.code || "030"; // '030', '032', '033', '031'
    const notes = rawBody.notes || "";
    const claimCode = rawBody.claim_code || "";
    const notifySupplier = !!rawBody.notifySupplier;

    if (!docId) {
      return c.json(400, { success: false, error: "Identificador del documento no suministrado." });
    }

    let docRecord = null;
    if (docId) {
      try {
        docRecord = $app.findRecordById("electronic_documents", docId);
      } catch (_) {
        try {
          docRecord = $app.findFirstRecordByFilter("electronic_documents", "uuid = '" + String(docId).replace(/'/g, "''") + "'");
        } catch (_) {}
      }
    }
    if (!docRecord) {
      return c.json(404, { success: false, error: "Documento electrónico no encontrado en el buzón tributario (" + docId + ")." });
    }

    const cufe = String(docRecord.getString("uuid") || "").trim();
    if (!cufe) {
      return c.json(400, { success: false, error: "El documento no cuenta con un CUFE válido para transmitir ante la DIAN." });
    }

    const s031 = docRecord.getString("radian_031_status");
    if (s031 === "sent" && eventCode !== "031") {
      return c.json(400, { success: false, error: "Este documento tiene un Reclamo Legal (Evento 031) registrado ante la DIAN y no admite eventos posteriores." });
    }

    // Validar orden secuencial RADIAN
    if (eventCode === "032") {
      const s030 = docRecord.getString("radian_030_status");
      if (s030 !== "sent") {
        return c.json(400, { success: false, error: "Debe emitir primero el Evento 030 (Acuse de Recibo) antes de confirmar el recibo del bien o servicio." });
      }
    } else if (eventCode === "033") {
      const s032 = docRecord.getString("radian_032_status");
      if (s032 !== "sent") {
        return c.json(400, { success: false, error: "Debe emitir primero el Evento 032 (Recibo del Bien o Servicio) antes de la Aceptación Expresa." });
      }
    } else if (eventCode === "031") {
      if (!claimCode) {
        return c.json(400, { success: false, error: "Para registrar un reclamo (Evento 031) debe seleccionar una causal legal oficial (01, 02, 03, 04)." });
      }
    }

    // 1. Asegurar que el documento esté registrado previamente en el servicio de transmisión
    try {
      callMatiasApi("/events/import-track-id", "POST", { trackId: cufe });
    } catch (ePreImport) {
      // Si ya estaba registrado o responde aviso, se continúa normalmente
    }

    // 2. Construir payload del evento
    const defaultNotes = {
      "030": "Acuse de recibo de factura electrónica conforme a la Resolución DIAN 000085 de 2022",
      "032": "Recibo del bien y/o prestación del servicio a satisfacción",
      "033": "Aceptación expresa de la factura electrónica como título valor",
      "031": "Reclamo formal de la factura electrónica ante la DIAN"
    };

    const eventPayload = {
      code: eventCode,
      notes: notes || defaultNotes[eventCode] || "Evento de Facturación Electrónica"
    };

    if (eventCode === "031") {
      eventPayload.claim_code = claimCode;
    }

    // Datos del Responsable de Recepción (Res. DIAN 000085 de 2022)
    const respDni = rawBody.reception_person?.dni || getRadianSetting("radian_responsible_dni", "");
    const respFirstName = rawBody.reception_person?.first_name || getRadianSetting("radian_responsible_first_name", "");
    const respLastName = rawBody.reception_person?.last_name || getRadianSetting("radian_responsible_last_name", "");
    const respJobTitle = rawBody.reception_person?.job_title || getRadianSetting("radian_responsible_job_title", "Contador General");
    const respDept = rawBody.reception_person?.department || getRadianSetting("radian_responsible_department", "Contabilidad");
    const respEmail = rawBody.reception_person?.email || getRadianSetting("radian_responsible_email", "");

    if (respDni && respFirstName) {
      eventPayload.reception_person = {
        identity_document_id: 1, // CC
        dni: String(respDni).trim(),
        first_name: String(respFirstName).trim(),
        last_name: String(respLastName || '').trim(),
        job_title: String(respJobTitle || 'Responsable de Recepción').trim(),
        department: String(respDept || 'Contabilidad').trim(),
        email: String(respEmail || '').trim()
      };
    }

    // 3. Transmitir evento a la DIAN a través del servicio
    let matiasRes = callMatiasApi(`/events/send/${encodeURIComponent(cufe)}`, "POST", eventPayload);

    if (!matiasRes.ok) {
      let errMsg = matiasRes.data?.message || matiasRes.data?.error || `Error en el servicio de transmisión DIAN (${matiasRes.statusCode})`;

      // Auto-recuperación si falta persona de recepción en MATIAS API
      if (errMsg.toLowerCase().includes("persona de recepción") || errMsg.toLowerCase().includes("recepción")) {
        try {
          syncMatiasReceptionPerson(rawBody.reception_person);
          matiasRes = callMatiasApi(`/events/send/${encodeURIComponent(cufe)}`, "POST", eventPayload);
        } catch (_) {}
      }
    }

    if (!matiasRes.ok) {
      const errMsg = matiasRes.data?.message || matiasRes.data?.error || `Error en el servicio de transmisión DIAN (${matiasRes.statusCode})`;

      // Detección automática de Facturas de Contado (Res. DIAN 000085 de 2022)
      if (errMsg.toLowerCase().includes("contado")) {
        try {
          docRecord.set("radian_030_status", "not_applicable");
          docRecord.set("radian_032_status", "not_applicable");
          docRecord.set("radian_033_status", "not_applicable");
          docRecord.set("radian_last_response", "Documento de contado: No requiere ni admite eventos RADIAN (Res. DIAN 000085 de 2022).");
          $app.save(docRecord);
        } catch (_) {}

        return c.json(200, {
          success: true,
          isContado: true,
          eventCode: eventCode,
          message: "Factura emitida como Pago de Contado. Conforme a la Res. DIAN 000085 de 2022, no requiere acuse de recibo en RADIAN.",
          dianData: matiasRes.data
        });
      }

      // Manejo inteligente de 409 Conflict (el evento ya fue encolado o procesado previamente por la DIAN)
      if (matiasRes.statusCode === 409 || errMsg.toLowerCase().includes("ya existe") || errMsg.toLowerCase().includes("conflicto") || errMsg.toLowerCase().includes("en proceso")) {
        try {
          const statusCheck = callMatiasApi(`/events/status/${encodeURIComponent(cufe)}`, "GET");
          if (statusCheck.ok && statusCheck.data) {
            const sd = statusCheck.data;
            const respDian = sd.ResponseDian || sd.responseDian || {};
            const isOk = respDian.IsValid === "true" || respDian.StatusCode === "00" || sd.success;
            if (isOk) {
              const nowIso = new Date().toISOString().replace("T", " ").slice(0, 19);
              const detectedCude = respDian.XmlDocumentKey || respDian.cude || sd.cude || cufe;
              const msgDian = respDian.StatusMessage || sd.message || "Evento ya registrado y validado ante la DIAN.";
              if (eventCode === "030") {
                docRecord.set("radian_030_status", "sent");
                docRecord.set("radian_030_date", nowIso);
                docRecord.set("radian_030_cude", detectedCude);
              } else if (eventCode === "032") {
                docRecord.set("radian_032_status", "sent");
                docRecord.set("radian_032_date", nowIso);
                docRecord.set("radian_032_cude", detectedCude);
              } else if (eventCode === "033") {
                docRecord.set("radian_033_status", "sent");
                docRecord.set("radian_033_date", nowIso);
                docRecord.set("radian_033_cude", detectedCude);
              } else if (eventCode === "031") {
                docRecord.set("radian_031_status", "sent");
                docRecord.set("radian_031_claim_code", claimCode || "01");
                docRecord.set("radian_031_notes", notes);
              }
              docRecord.set("radian_last_response", msgDian);
              $app.save(docRecord);

              return c.json(200, {
                success: true,
                eventCode: eventCode,
                message: msgDian,
                cude: detectedCude,
                dianData: sd
              });
            }
          }
        } catch (_) {}
      }

      return c.json(matiasRes.statusCode, { success: false, error: errMsg, details: matiasRes.data });
    }

    const resData = matiasRes.data || {};
    const nowIso = new Date().toISOString().replace("T", " ").slice(0, 19);
    let eventCude = resData.cude || resData.uuid || "";
    let lastResponse = resData.message || "Evento emitido y encolado para firma ante la DIAN.";

    // 4. Intentar consultar de inmediato el estado por si la DIAN ya generó el CUDE
    try {
      const statusRes = callMatiasApi(`/events/status/${encodeURIComponent(cufe)}`, "GET");
      if (statusRes.ok && statusRes.data) {
        const d = statusRes.data;
        const respDian = d.ResponseDian || d.responseDian || {};
        if (respDian.XmlDocumentKey || respDian.cude || d.cude) {
          eventCude = respDian.XmlDocumentKey || respDian.cude || d.cude;
          lastResponse = respDian.StatusMessage || d.message || "Evento validado exitosamente ante la DIAN.";
        }
      }
    } catch (_) {}

    // 5. Actualizar campos correspondientes en el registro local
    if (eventCode === "030") {
      docRecord.set("radian_030_status", "sent");
      docRecord.set("radian_030_date", nowIso);
      if (eventCude) docRecord.set("radian_030_cude", eventCude);
    } else if (eventCode === "032") {
      docRecord.set("radian_032_status", "sent");
      docRecord.set("radian_032_date", nowIso);
      if (eventCude) docRecord.set("radian_032_cude", eventCude);
    } else if (eventCode === "033") {
      docRecord.set("radian_033_status", "sent");
      docRecord.set("radian_033_date", nowIso);
      if (eventCude) docRecord.set("radian_033_cude", eventCude);
    } else if (eventCode === "031") {
      docRecord.set("radian_031_status", "sent");
      docRecord.set("radian_031_claim_code", claimCode);
      docRecord.set("radian_031_notes", notes);
    }

    docRecord.set("radian_last_response", lastResponse);
    $app.save(docRecord);

    // 6. Notificar por correo al emisor si fue solicitado
    let mailSent = false;
    if (notifySupplier) {
      try {
        const mailRes = callMatiasApi(`/send/mail/${encodeURIComponent(cufe)}`, "POST", {});
        mailSent = mailRes.ok;
      } catch (eMail) {
        console.warn("[GRAVY RADIAN] Notificación por correo: " + eMail.message);
      }
    }

    return c.json(200, {
      success: true,
      eventCode: eventCode,
      message: `DIAN - Evento ${eventCode} procesado exitosamente.`,
      cude: eventCude,
      mailNotified: mailSent,
      dianData: resData
    });
  } catch (err) {
    console.error("[GRAVY RADIAN] Error en /api/radian/send-event:", err);
    return c.json(500, { success: false, error: "Error en el servicio de transmisión DIAN: " + err.message });
  }
});

// --- 6. LISTADO Y ESTADOS DEL BUZÓN TRIBUTARIO RADIAN ---
routerAdd('GET', '/api/radian/documents', (c) => {
  try {
    const query = c.requestInfo()?.query || {};
    const filterParts = [];

    if (query.status) {
      filterParts.push(`status = '${query.status}'`);
    }

    if (query.search) {
      const q = String(query.search).replace(/'/g, "''");
      filterParts.push(`(number ~ '${q}' || supplier_name ~ '${q}' || supplier_nit ~ '${q}' || uuid ~ '${q}')`);
    }

    const filter = filterParts.join(" && ");
    const records = $app.findRecordsByFilter(
      "electronic_documents",
      filter || "id != ''",
      "-issue_date",
      parseInt(query.limit || 50, 10),
      0
    );

    const docs = records.map((r) => ({
      id: r.id,
      uuid: r.getString("uuid"),
      number: r.getString("number"),
      document_type: r.getString("document_type"),
      status: r.getString("status"),
      issue_date: r.getString("issue_date"),
      reception_date: r.getString("reception_date"),
      supplier_nit: r.getString("supplier_nit"),
      supplier_name: r.getString("supplier_name"),
      customer_nit: r.getString("customer_nit"),
      customer_name: r.getString("customer_name"),
      subtotal: r.getFloat("subtotal"),
      tax_amount: r.getFloat("tax_amount"),
      total: r.getFloat("total"),
      transaction_id: r.getString("transaction_id"),
      reception_source: r.getString("reception_source"),
      radian_030_status: r.getString("radian_030_status") || "none",
      radian_030_date: r.getString("radian_030_date"),
      radian_030_cude: r.getString("radian_030_cude"),
      radian_032_status: r.getString("radian_032_status") || "none",
      radian_032_date: r.getString("radian_032_date"),
      radian_032_cude: r.getString("radian_032_cude"),
      radian_033_status: r.getString("radian_033_status") || "none",
      radian_033_date: r.getString("radian_033_date"),
      radian_033_cude: r.getString("radian_033_cude"),
      radian_031_status: r.getString("radian_031_status") || "none",
      radian_031_claim_code: r.getString("radian_031_claim_code"),
      radian_031_notes: r.getString("radian_031_notes"),
      radian_last_response: r.getString("radian_last_response")
    }));

    return c.json(200, { success: true, count: docs.length, documents: docs });
  } catch (err) {
    console.error("[GRAVY RADIAN] Error en /api/radian/documents:", err);
    return c.json(500, { success: false, error: err.message });
  }
});

// --- 7. SINCRONIZAR Y CONSULTAR ESTADO DE EVENTO DIAN EN TIEMPO REAL ---
routerAdd('POST', '/api/radian/sync-event-status', (c) => {
  function getRadianSetting(key, defVal) {
    try {
      const r = $app.findFirstRecordByFilter("settings", "key = '" + String(key || '').replace(/'/g, "''") + "'");
      return (r ? r.get("value") : null) || defVal;
    } catch (_) {
      return defVal;
    }
  }

  function getMatiasBaseUrl() {
    const env = getRadianSetting("matias_environment", "sandbox");
    if (env === "production") {
      const customUrl = getRadianSetting("matias_custom_url", "");
      return customUrl ? customUrl.replace(/\/+$/, "") : "https://api-v2.matias-api.com/api/ubl2.1";
    }
    return "https://sandbox-api.matias-api.com/api/ubl2.1";
  }

  function callMatiasApi(endpoint, method, payload) {
    const baseUrl = getMatiasBaseUrl();
    const token = getRadianSetting("matias_api_token", "");
    const clientUuid = getRadianSetting("matias_client_uuid", "");

    if (!token) {
      throw new Error("Token de DIAN API no configurado. Vaya a Configuración -> Facturación Electrónica.");
    }

    let fullUrl = baseUrl + endpoint;
    if (clientUuid) {
      fullUrl += (fullUrl.includes("?") ? "&" : "?") + "client_uuid=" + encodeURIComponent(clientUuid);
    }

    const reqOptions = {
      url: fullUrl,
      method: method || "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      timeout: 120
    };

    if (payload && (method === "POST" || method === "PUT" || method === "PATCH")) {
      reqOptions.body = JSON.stringify(payload);
    }

    const res = $http.send(reqOptions);
    let parsed = null;
    try {
      parsed = JSON.parse(res.raw);
    } catch (_) {
      parsed = { raw: res.raw };
    }

    return {
      statusCode: res.statusCode,
      ok: res.statusCode >= 200 && res.statusCode < 300,
      data: parsed,
      raw: res.raw
    };
  }

  try {
    const rawBody = c.requestInfo()?.body || {};
    const docId = rawBody.docId || "";
    let trackId = rawBody.trackId || rawBody.cufe || "";

    let docRecord = null;
    if (docId) {
      try {
        docRecord = $app.findRecordById("electronic_documents", docId);
      } catch (_) {
        try {
          docRecord = $app.findFirstRecordByFilter("electronic_documents", "uuid = '" + String(docId).replace(/'/g, "''") + "'");
        } catch (_) {}
      }
      if (docRecord) {
        trackId = docRecord.getString("uuid") || trackId;
      }
    } else if (trackId) {
      try {
        docRecord = $app.findFirstRecordByFilter("electronic_documents", "uuid = '" + trackId.replace(/'/g, "''") + "'");
      } catch (_) {}
    }

    if (!trackId) {
      return c.json(400, { success: false, error: "CUFE o Identificador del documento requerido." });
    }

    const res = callMatiasApi(`/events/status/${encodeURIComponent(trackId)}`, "GET");
    if (!res.ok) {
      const errMsg = res.data?.message || res.data?.error || `Error consultando estado DIAN (${res.statusCode})`;
      const rawText = JSON.stringify(res.data || {}).toLowerCase();
      if (res.statusCode === 400 || res.statusCode === 404 || rawText.includes("no se encontraron") || rawText.includes("not found") || rawText.includes("no registra") || rawText.includes("sin eventos")) {
        return c.json(200, {
          success: true,
          hasEvents: false,
          message: "Aún no se registran eventos RADIAN en la DIAN para este documento. Puedes emitir el primer Acuse (030).",
          status: "pending"
        });
      }
      return c.json(res.statusCode, { success: false, error: errMsg, details: res.data });
    }

    // Helper para decodificar Base64 a UTF-8 de forma segura en Goja
    function decodeBase64Utf8(b64) {
      if (!b64 || typeof b64 !== "string") return "";
      var input = b64.trim();
      if (input.indexOf("<") !== -1) return input;
      try {
        var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
        input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");
        var i = 0, bytes = [];
        while (i < input.length) {
          var enc1 = chars.indexOf(input.charAt(i++));
          var enc2 = chars.indexOf(input.charAt(i++));
          var enc3 = chars.indexOf(input.charAt(i++));
          var enc4 = chars.indexOf(input.charAt(i++));
          var chr1 = (enc1 << 2) | (enc2 >> 4);
          var chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
          var chr3 = ((enc3 & 3) << 6) | enc4;
          bytes.push(chr1);
          if (enc3 !== 64 && enc3 !== -1) bytes.push(chr2);
          if (enc4 !== 64 && enc4 !== -1) bytes.push(chr3);
        }
        var out = "", pos = 0;
        while (pos < bytes.length) {
          var c1 = bytes[pos++];
          if (c1 < 128) {
            out += String.fromCharCode(c1);
          } else if (c1 > 191 && c1 < 224) {
            var c2 = bytes[pos++];
            out += String.fromCharCode(((c1 & 31) << 6) | (c2 & 63));
          } else if (c1 > 223 && c1 < 240) {
            var c2 = bytes[pos++];
            var c3 = bytes[pos++];
            out += String.fromCharCode(((c1 & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
          } else {
            out += String.fromCharCode(c1);
          }
        }
        return out;
      } catch (_) {
        return "";
      }
    }

    const d = res.data || {};
    const respDian = d.ResponseDian || d.responseDian || {};
    const dianCude = respDian.XmlDocumentKey || respDian.cude || d.cude || "";
    const dianMessage = respDian.StatusMessage || d.message || "Consulta de estado exitosa.";
    const eventsFound = [];
    let isContado = false;

    // 1. Analizar si en MATIAS API la recepción fue clasificada de contado o tiene eventos
    try {
      const recRes = callMatiasApi('/events/document-receptions?limit=100', 'GET');
      if (recRes.ok && recRes.data && recRes.data.dataRecords && recRes.data.dataRecords.data) {
        const list = recRes.data.dataRecords.data || [];
        let item = null;
        for (let li = 0; li < list.length; li++) {
          if (list[li].cufe_cude && list[li].cufe_cude.toLowerCase() === trackId.toLowerCase()) {
            item = list[li];
            break;
          }
        }
        if (item) {
          if (item.id && docRecord && !docRecord.getString("matias_reception_id")) {
            docRecord.set("matias_reception_id", String(item.id));
          }
          if (item.payment_method && item.payment_method.payment_method && item.payment_method.payment_method.toLowerCase() === 'contado') {
            isContado = true;
          } else if (item.payment_method_id === 1) {
            isContado = true;
          } else if (item.status_reason && item.status_reason.toLowerCase().indexOf('contado') !== -1) {
            isContado = true;
          }

          // Si MATIAS ya tiene eventos procesados para este documento
          if (Array.isArray(item.events) && item.events.length > 0) {
            for (let ei = 0; ei < item.events.length; ei++) {
              const ev = item.events[ei];
              let evCode = (ev.type_event && ev.type_event.code) ? ev.type_event.code : '';
              if (!evCode) {
                if (ev.type_event_id === 1 || ev.type_event_id === 3) evCode = '030';
                else if (ev.type_event_id === 2) evCode = '032';
                else if (ev.type_event_id === 4) evCode = '033';
              }
              const evStatus = String(ev.document_status || '').toUpperCase();
              const isApproved = (evStatus === 'ACCEPTED' || evStatus === 'SENT' || evStatus === 'COMPLETED');
              const isPending = (evStatus === 'PENDING' || evStatus === 'PROCESSING');
              const evDate = ev.date_event || new Date().toISOString().replace('T', ' ').slice(0, 19);
              const evCude = ev.event_cude || ev.cude || dianCude || '';

              if (docRecord) {
                if (evCode === '030') {
                  docRecord.set("radian_030_status", isApproved ? "sent" : (isPending ? "sent" : "none"));
                  if (evDate) docRecord.set("radian_030_date", evDate);
                  if (evCude) docRecord.set("radian_030_cude", evCude);
                  if (eventsFound.indexOf("030 - Acuse de Recibo") === -1) eventsFound.push("030 - Acuse de Recibo");
                } else if (evCode === '032') {
                  docRecord.set("radian_032_status", isApproved ? "sent" : (isPending ? "sent" : "none"));
                  if (evDate) docRecord.set("radian_032_date", evDate);
                  if (evCude) docRecord.set("radian_032_cude", evCude);
                  if (eventsFound.indexOf("032 - Recibo del Bien") === -1) eventsFound.push("032 - Recibo del Bien");
                } else if (evCode === '033') {
                  docRecord.set("radian_033_status", isApproved ? "sent" : (isPending ? "sent" : "none"));
                  if (evDate) docRecord.set("radian_033_date", evDate);
                  if (evCude) docRecord.set("radian_033_cude", evCude);
                  if (eventsFound.indexOf("033 - Aceptación Expresa") === -1) eventsFound.push("033 - Aceptación Expresa");
                } else if (evCode === '031') {
                  docRecord.set("radian_031_status", isApproved ? "sent" : "none");
                  if (ev.claim_code) docRecord.set("radian_031_claim_code", ev.claim_code);
                  if (ev.description) docRecord.set("radian_031_notes", ev.description);
                  if (eventsFound.indexOf("031 - Reclamo") === -1) eventsFound.push("031 - Reclamo");
                }
              }
            }
          }
        }
      }
    } catch (eRec) {
      console.warn("[RADIAN SYNC] Aviso consultando /events/document-receptions:", eRec);
    }

    // 2. Decodificar y procesar XmlBase64Bytes de la DIAN si existe
    const rawB64 = respDian.XmlBase64Bytes || "";
    if (rawB64 && typeof rawB64 === "string" && rawB64.length > 20) {
      const decodedXml = decodeBase64Utf8(rawB64);
      if (decodedXml && decodedXml.indexOf("<") !== -1) {
        let docResponses = decodedXml.match(/<cac:DocumentResponse[\s\S]*?<\/cac:DocumentResponse>/gi);
        if (!docResponses || docResponses.length === 0) {
          docResponses = [decodedXml];
        }

        for (let di = 0; di < docResponses.length; di++) {
          const block = docResponses[di];
          const codeMatch = block.match(/<cbc:ResponseCode[^>]*>\s*([0-9]{3})\s*<\/cbc:ResponseCode>/i);
          if (codeMatch) {
            const xmlCode = codeMatch[1];
            const dateM = block.match(/<cbc:EffectiveDate[^>]*>\s*([^<]+)\s*<\/cbc:EffectiveDate>/i) ||
                          decodedXml.match(/<cbc:IssueDate[^>]*>\s*([^<]+)\s*<\/cbc:IssueDate>/i);
            const timeM = block.match(/<cbc:EffectiveTime[^>]*>\s*([^<]+)\s*<\/cbc:EffectiveTime>/i) ||
                          decodedXml.match(/<cbc:IssueTime[^>]*>\s*([^<]+)\s*<\/cbc:IssueTime>/i);
            const cudeM = decodedXml.match(/<cbc:UUID[^>]*schemeName=["']CUDE-SHA384["'][^>]*>\s*([a-fA-F0-9]{64,96})\s*<\/cbc:UUID>/i) ||
                          block.match(/<cbc:UUID[^>]*>\s*([a-fA-F0-9]{64,96})\s*<\/cbc:UUID>/i);

            const xmlEventDate = (dateM ? dateM[1].trim() : '') + (timeM ? ' ' + timeM[1].trim() : '');
            const xmlEventCude = cudeM ? cudeM[1].trim() : (dianCude || '');

            if (docRecord) {
              if (xmlCode === '030') {
                docRecord.set("radian_030_status", "sent");
                if (xmlEventDate) docRecord.set("radian_030_date", xmlEventDate);
                if (xmlEventCude) docRecord.set("radian_030_cude", xmlEventCude);
                if (eventsFound.indexOf("030 - Acuse de Recibo") === -1) eventsFound.push("030 - Acuse de Recibo");
              } else if (xmlCode === '032') {
                docRecord.set("radian_032_status", "sent");
                if (xmlEventDate) docRecord.set("radian_032_date", xmlEventDate);
                if (xmlEventCude) docRecord.set("radian_032_cude", xmlEventCude);
                if (eventsFound.indexOf("032 - Recibo del Bien") === -1) eventsFound.push("032 - Recibo del Bien");
              } else if (xmlCode === '033') {
                docRecord.set("radian_033_status", "sent");
                if (xmlEventDate) docRecord.set("radian_033_date", xmlEventDate);
                if (xmlEventCude) docRecord.set("radian_033_cude", xmlEventCude);
                if (eventsFound.indexOf("033 - Aceptación Expresa") === -1) eventsFound.push("033 - Aceptación Expresa");
              } else if (xmlCode === '031') {
                docRecord.set("radian_031_status", "sent");
                if (eventsFound.indexOf("031 - Reclamo") === -1) eventsFound.push("031 - Reclamo");
              }
            }
          }
        }
      }
    }

    // 3. Manejar caso de Factura de Contado (Normativa Res. 000085 de 2022)
    if (isContado && eventsFound.length === 0) {
      if (docRecord) {
        docRecord.set("radian_030_status", "not_applicable");
        docRecord.set("radian_last_response", "Factura de Contado: Conforme a la Res. DIAN 000085 de 2022 no admite eventos RADIAN.");
        $app.save(docRecord);
      }
      return c.json(200, {
        success: true,
        hasEvents: false,
        isContado: true,
        message: "Esta factura fue emitida como Pago de Contado. Conforme a la Resolución DIAN 000085 de 2022, no requiere ni admite acuses ni eventos RADIAN al no constituir título valor para circulación.",
        status: "not_applicable"
      });
    }

    // 4. Si se detectaron eventos
    if (eventsFound.length > 0) {
      if (docRecord) {
        docRecord.set("radian_last_response", "Eventos DIAN sincronizados: " + eventsFound.join(", "));
        $app.save(docRecord);
      }
      return c.json(200, {
        success: true,
        hasEvents: true,
        eventsFound: eventsFound,
        message: "Sincronización exitosa: Se encontraron " + eventsFound.length + " evento(s) en la DIAN (" + eventsFound.join(", ") + ").",
        status: "synced",
        cude: dianCude,
        dianDetails: d
      });
    }

    // 5. Si no hay eventos
    const statusCode = String(respDian.StatusCode || '');
    if (statusCode === '67' || (respDian.StatusDescription && respDian.StatusDescription.indexOf('no tiene a la fecha eventos') !== -1)) {
      if (docRecord) {
        docRecord.set("radian_last_response", "DIAN: No registra eventos asociados a la fecha.");
        $app.save(docRecord);
      }
      return c.json(200, {
        success: true,
        hasEvents: false,
        message: "La DIAN confirma que este documento no registra eventos RADIAN asociados a la fecha. Puedes emitir el primer Acuse (030).",
        status: "pending"
      });
    }

    if (statusCode === '68') {
      if (docRecord) {
        docRecord.set("radian_last_response", "DIAN: TrackId no corresponde a un CUFE.");
        $app.save(docRecord);
      }
      return c.json(200, {
        success: true,
        hasEvents: false,
        message: "La DIAN informa: TrackId no corresponde a un CUFE válido o el documento no es una factura electrónica a crédito.",
        status: "invalid_cufe"
      });
    }

    if (docRecord) {
      docRecord.set("radian_last_response", dianMessage);
      $app.save(docRecord);
    }

    return c.json(200, {
      success: true,
      hasEvents: false,
      message: dianMessage,
      cude: dianCude,
      dianDetails: d
    });
  } catch (err) {
    return c.json(500, { success: false, error: "Error al sincronizar estado con la DIAN: " + err.message });
  }
});

// Alias compatible para consultas de estado
routerAdd('POST', '/api/radian/check-event-status', (c) => {
  function getRadianSetting(key, defVal) {
    try {
      const r = $app.findFirstRecordByFilter("settings", "key = '" + String(key || '').replace(/'/g, "''") + "'");
      return (r ? r.get("value") : null) || defVal;
    } catch (_) {
      return defVal;
    }
  }

  function getMatiasBaseUrl() {
    const env = getRadianSetting("matias_environment", "sandbox");
    if (env === "production") {
      const customUrl = getRadianSetting("matias_custom_url", "");
      return customUrl ? customUrl.replace(/\/+$/, "") : "https://api-v2.matias-api.com/api/ubl2.1";
    }
    return "https://sandbox-api.matias-api.com/api/ubl2.1";
  }

  function callMatiasApi(endpoint, method, payload) {
    const baseUrl = getMatiasBaseUrl();
    const token = getRadianSetting("matias_api_token", "");
    const clientUuid = getRadianSetting("matias_client_uuid", "");

    if (!token) {
      throw new Error("Token de DIAN API no configurado. Vaya a Configuración -> Facturación Electrónica.");
    }

    let fullUrl = baseUrl + endpoint;
    if (clientUuid) {
      fullUrl += (fullUrl.includes("?") ? "&" : "?") + "client_uuid=" + encodeURIComponent(clientUuid);
    }

    const reqOptions = {
      url: fullUrl,
      method: method || "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      timeout: 120
    };

    if (payload && (method === "POST" || method === "PUT" || method === "PATCH")) {
      reqOptions.body = JSON.stringify(payload);
    }

    const res = $http.send(reqOptions);
    let parsed = null;
    try {
      parsed = JSON.parse(res.raw);
    } catch (_) {
      parsed = { raw: res.raw };
    }

    return {
      statusCode: res.statusCode,
      ok: res.statusCode >= 200 && res.statusCode < 300,
      data: parsed,
      raw: res.raw
    };
  }

  try {
    const rawBody = c.requestInfo()?.body || {};
    const trackId = rawBody.trackId || rawBody.cufe || "";
    if (!trackId) {
      return c.json(400, { success: false, error: "TrackId / CUFE requerido." });
    }
    const res = callMatiasApi(`/events/status/${encodeURIComponent(trackId)}`, "GET");
    return c.json(res.statusCode, { success: res.ok, data: res.data });
  } catch (err) {
    return c.json(500, { success: false, error: err.message });
  }
});

// --- 8. REENVIAR CORREO DE EVENTO DIAN ---
routerAdd('POST', '/api/radian/resend-email', (c) => {
  function getRadianSetting(key, defVal) {
    try {
      const r = $app.findFirstRecordByFilter("settings", "key = '" + String(key || '').replace(/'/g, "''") + "'");
      return (r ? r.get("value") : null) || defVal;
    } catch (_) {
      return defVal;
    }
  }

  function getMatiasBaseUrl() {
    const env = getRadianSetting("matias_environment", "sandbox");
    if (env === "production") {
      const customUrl = getRadianSetting("matias_custom_url", "");
      return customUrl ? customUrl.replace(/\/+$/, "") : "https://api-v2.matias-api.com/api/ubl2.1";
    }
    return "https://sandbox-api.matias-api.com/api/ubl2.1";
  }

  function callMatiasApi(endpoint, method, payload) {
    const baseUrl = getMatiasBaseUrl();
    const token = getRadianSetting("matias_api_token", "");
    const clientUuid = getRadianSetting("matias_client_uuid", "");

    if (!token) {
      throw new Error("Token de DIAN API no configurado. Vaya a Configuración -> Facturación Electrónica.");
    }

    let fullUrl = baseUrl + endpoint;
    if (clientUuid) {
      fullUrl += (fullUrl.includes("?") ? "&" : "?") + "client_uuid=" + encodeURIComponent(clientUuid);
    }

    const reqOptions = {
      url: fullUrl,
      method: method || "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      timeout: 120
    };

    if (payload && (method === "POST" || method === "PUT" || method === "PATCH")) {
      reqOptions.body = JSON.stringify(payload);
    }

    const res = $http.send(reqOptions);
    let parsed = null;
    try {
      parsed = JSON.parse(res.raw);
    } catch (_) {
      parsed = { raw: res.raw };
    }

    return {
      statusCode: res.statusCode,
      ok: res.statusCode >= 200 && res.statusCode < 300,
      data: parsed,
      raw: res.raw
    };
  }

  try {
    const rawBody = c.requestInfo()?.body || {};
    const trackId = rawBody.trackId || rawBody.cufe || "";
    if (!trackId) {
      return c.json(400, { success: false, error: "TrackId / CUFE requerido." });
    }
    const res = callMatiasApi(`/send/mail/${encodeURIComponent(trackId)}`, "POST", rawBody);
    return c.json(res.statusCode, { success: res.ok, data: res.data, message: "Notificación enviada al proveedor." });
  } catch (err) {
    return c.json(500, { success: false, error: "Error enviando notificación electrónica: " + err.message });
  }
});

// --- 9. CONSULTAR ESTADO DE VINCULACIÓN EN MATIAS API ---
routerAdd('GET', '/api/radian/reception-person-status', (c) => {
  function getRadianSetting(key, defVal) {
    try {
      const r = $app.findFirstRecordByFilter("settings", "key = '" + String(key || '').replace(/'/g, "''") + "'");
      return (r ? r.get("value") : null) || defVal;
    } catch (_) {
      return defVal;
    }
  }

  function getMatiasBaseUrl() {
    const env = getRadianSetting("matias_environment", "sandbox");
    if (env === "production") {
      const customUrl = getRadianSetting("matias_custom_url", "");
      return customUrl ? customUrl.replace(/\/+$/, "") : "https://api-v2.matias-api.com/api/ubl2.1";
    }
    return "https://sandbox-api.matias-api.com/api/ubl2.1";
  }

  function callMatiasApi(endpoint, method, payload) {
    const baseUrl = getMatiasBaseUrl();
    const token = getRadianSetting("matias_api_token", "");
    const clientUuid = getRadianSetting("matias_client_uuid", "");

    if (!token) {
      throw new Error("Token de DIAN API no configurado.");
    }

    let fullUrl = baseUrl + endpoint;
    if (clientUuid) {
      fullUrl += (fullUrl.includes("?") ? "&" : "?") + "client_uuid=" + encodeURIComponent(clientUuid);
    }

    const reqOptions = {
      url: fullUrl,
      method: method || "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      timeout: 30
    };

    if (payload && (method === "POST" || method === "PUT" || method === "PATCH")) {
      reqOptions.body = JSON.stringify(payload);
    }

    const res = $http.send(reqOptions);
    let parsed = null;
    try { parsed = JSON.parse(res.raw); } catch (_) { parsed = { raw: res.raw }; }

    return {
      statusCode: res.statusCode,
      ok: res.statusCode >= 200 && res.statusCode < 300,
      data: parsed,
      raw: res.raw
    };
  }

  try {
    const listRes = callMatiasApi("/events/reception-people", "GET");
    if (!listRes.ok) {
      return c.json(listRes.statusCode, { success: false, error: listRes.data?.message || "Error consultando DIAN API" });
    }
    const rec = listRes.data?.dataRecord || {};
    const defaultUuid = rec.default_person_uuid;
    const people = rec.people || [];
    let defaultPerson = null;
    for (let i = 0; i < people.length; i++) {
      if (people[i].uuid === defaultUuid) {
        defaultPerson = people[i];
        break;
      }
    }

    return c.json(200, {
      success: true,
      linked: !!defaultPerson,
      default_person_uuid: defaultUuid,
      default_person: defaultPerson,
      total_people: people.length
    });
  } catch (err) {
    return c.json(500, { success: false, error: err.message });
  }
});

// --- 10. VINCULAR RESPONSABLE EN MATIAS API ---
routerAdd('POST', '/api/radian/sync-reception-person', (c) => {
  function getRadianSetting(key, defVal) {
    try {
      const r = $app.findFirstRecordByFilter("settings", "key = '" + String(key || '').replace(/'/g, "''") + "'");
      return (r ? r.get("value") : null) || defVal;
    } catch (_) {
      return defVal;
    }
  }

  function getMatiasBaseUrl() {
    const env = getRadianSetting("matias_environment", "sandbox");
    if (env === "production") {
      const customUrl = getRadianSetting("matias_custom_url", "");
      return customUrl ? customUrl.replace(/\/+$/, "") : "https://api-v2.matias-api.com/api/ubl2.1";
    }
    return "https://sandbox-api.matias-api.com/api/ubl2.1";
  }

  function callMatiasApi(endpoint, method, payload) {
    const baseUrl = getMatiasBaseUrl();
    const token = getRadianSetting("matias_api_token", "");
    const clientUuid = getRadianSetting("matias_client_uuid", "");

    if (!token) {
      throw new Error("Token de DIAN API no configurado.");
    }

    let fullUrl = baseUrl + endpoint;
    if (clientUuid) {
      fullUrl += (fullUrl.includes("?") ? "&" : "?") + "client_uuid=" + encodeURIComponent(clientUuid);
    }

    const reqOptions = {
      url: fullUrl,
      method: method || "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      timeout: 30
    };

    if (payload && (method === "POST" || method === "PUT" || method === "PATCH")) {
      reqOptions.body = JSON.stringify(payload);
    }

    const res = $http.send(reqOptions);
    let parsed = null;
    try { parsed = JSON.parse(res.raw); } catch (_) { parsed = { raw: res.raw }; }

    return {
      statusCode: res.statusCode,
      ok: res.statusCode >= 200 && res.statusCode < 300,
      data: parsed,
      raw: res.raw
    };
  }

  try {
    const rawBody = c.requestInfo()?.body || {};
    const dni = String(rawBody.dni || getRadianSetting("radian_responsible_dni", "")).trim();
    const firstName = String(rawBody.first_name || getRadianSetting("radian_responsible_first_name", "")).trim();
    const lastName = String(rawBody.last_name || getRadianSetting("radian_responsible_last_name", "")).trim();
    const email = String(rawBody.email || getRadianSetting("radian_responsible_email", "")).trim() || "notificaciones@empresa.com";
    const jobTitle = String(rawBody.job_title || getRadianSetting("radian_responsible_job_title", "Representante Legal")).trim();
    const department = String(rawBody.department || getRadianSetting("radian_responsible_department", "Contabilidad")).trim();

    if (!dni || !firstName) {
      return c.json(400, { success: false, error: "Cédula y Nombres del responsable son obligatorios." });
    }

    // 1. Consultar si ya existe
    let personUuid = null;
    const listRes = callMatiasApi("/events/reception-people", "GET");
    if (listRes.ok && listRes.data?.dataRecord?.people) {
      const people = listRes.data.dataRecord.people;
      for (let i = 0; i < people.length; i++) {
        if (String(people[i].dni).trim() === dni) {
          personUuid = people[i].uuid;
          break;
        }
      }
    }

    // 2. Si no existe, crearla
    if (!personUuid) {
      const createRes = callMatiasApi("/events/reception-people", "POST", {
        identity_document_id: 1, // CC
        dni: dni,
        first_name: firstName,
        last_name: lastName || firstName,
        email: email,
        job_title: jobTitle,
        department: department
      });

      if (!createRes.ok) {
        return c.json(createRes.statusCode, { success: false, error: createRes.data?.message || "Error registrando persona en DIAN API" });
      }

      personUuid = createRes.data?.dataRecord?.uuid || createRes.data?.data?.uuid || createRes.data?.uuid;
    }

    // 3. Asignar como predeterminada
    if (personUuid) {
      callMatiasApi("/events/reception-people/" + encodeURIComponent(personUuid) + "/default", "POST", {});
    }

    // 4. Asegurar modo manual ERP
    callMatiasApi("/events/reception-people/mode", "PUT", { send_events: false });

    return c.json(200, {
      success: true,
      message: "Responsable vinculado exitosamente en DIAN API como firmante predeterminado.",
      data: {
        uuid: personUuid,
        dni: dni,
        name: firstName + " " + lastName,
        job_title: jobTitle
      }
    });
  } catch (err) {
    return c.json(500, { success: false, error: err.message });
  }
});

