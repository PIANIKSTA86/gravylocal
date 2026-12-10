/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — dian_resolutions_hook.pb.js
 * Interceptor de base de datos para la asignación secuencial y atómica
 * de consecutivos de facturación bajo resoluciones oficiales de la DIAN.
 */

function extractDocPrefixAndDigits(nStr) {
  const s = String(nStr || "").trim();
  let docPrefix = "";
  let digitsPart = "";
  if (s.includes("-")) {
    const parts = s.split("-");
    docPrefix = parts[0].toUpperCase();
    digitsPart = parts[parts.length - 1];
  } else {
    const m = s.match(/^([A-Za-z]+)(\d+)$/);
    if (m) {
      docPrefix = m[1].toUpperCase();
      digitsPart = m[2];
    } else {
      const mDigits = s.match(/(\d+)$/);
      if (mDigits) digitsPart = mDigits[1];
    }
  }
  return { prefix: docPrefix, digits: digitsPart };
}

function getMaxConsecutiveFromDB(tableName, prefix) {
  let maxVal = 0;
  try {
    const db = $app.nonconcurrentDB();
    const cleanPrefix = String(prefix || "").trim().toUpperCase();
    let sql = "";
    if (cleanPrefix) {
      sql = "SELECT number FROM " + tableName + " WHERE (number LIKE '" + cleanPrefix + "-%' OR number LIKE '" + cleanPrefix + "%') AND number NOT LIKE 'BORR-%' AND number NOT LIKE 'TEMP-%' AND number NOT LIKE 'FC-BORR-%' AND number NOT LIKE 'DS-BORR-%' AND number NOT LIKE '%SUG%'";
    } else {
      sql = "SELECT number FROM " + tableName + " WHERE number NOT LIKE 'BORR-%' AND number NOT LIKE 'TEMP-%' AND number NOT LIKE 'FC-BORR-%' AND number NOT LIKE 'DS-BORR-%' AND number != ''";
    }
    const result = arrayOf(new DynamicModel({ number: "" }));
    db.newQuery(sql).all(result);
    for (let i = 0; i < result.length; i++) {
      const info = extractDocPrefixAndDigits(result[i].number);
      // Validación estricta: si se solicita 'NC', no admitir 'NCFC', 'NCFE', etc.
      if (cleanPrefix && info.prefix && info.prefix !== cleanPrefix) {
        continue;
      }
      if (info.digits) {
        const val = parseInt(info.digits, 10);
        // Descartar timestamps mayores a 10 dígitos
        if (!isNaN(val) && val > maxVal && info.digits.length <= 10) {
          maxVal = val;
        }
      }
    }
  } catch (err) {
    console.log("[GRAVY-HOOK] Error querying max consecutive from " + tableName + " for prefix '" + prefix + "': " + err);
  }
  return maxVal;
}

const resolutionHandler = (e) => {
  function extractDocPrefixAndDigitsLocal(nStr) {
    const s = String(nStr || "").trim();
    let docPrefix = "";
    let digitsPart = "";
    if (s.includes("-")) {
      const parts = s.split("-");
      docPrefix = parts[0].toUpperCase();
      digitsPart = parts[parts.length - 1];
    } else {
      const m = s.match(/^([A-Za-z]+)(\d+)$/);
      if (m) {
        docPrefix = m[1].toUpperCase();
        digitsPart = m[2];
      } else {
        const mDigits = s.match(/(\d+)$/);
        if (mDigits) digitsPart = mDigits[1];
      }
    }
    return { prefix: docPrefix, digits: digitsPart };
  }

  function fetchMaxConsecutive(tableName, prefix) {
    if (typeof getMaxConsecutiveFromDB === "function") {
      try {
        return getMaxConsecutiveFromDB(tableName, prefix);
      } catch (_) {}
    }
    let maxVal = 0;
    try {
      const db = $app.nonconcurrentDB();
      const cleanPrefix = String(prefix || "").trim().toUpperCase();
      let sql = "";
      if (cleanPrefix) {
        sql = "SELECT number FROM " + tableName + " WHERE (number LIKE '" + cleanPrefix + "-%' OR number LIKE '" + cleanPrefix + "%') AND number NOT LIKE 'BORR-%' AND number NOT LIKE 'TEMP-%' AND number NOT LIKE 'FC-BORR-%' AND number NOT LIKE 'DS-BORR-%' AND number NOT LIKE '%SUG%'";
      } else {
        sql = "SELECT number FROM " + tableName + " WHERE number NOT LIKE 'BORR-%' AND number NOT LIKE 'TEMP-%' AND number NOT LIKE 'FC-BORR-%' AND number NOT LIKE 'DS-BORR-%' AND number != ''";
      }
      const result = arrayOf(new DynamicModel({ number: "" }));
      db.newQuery(sql).all(result);
      for (let i = 0; i < result.length; i++) {
        const info = extractDocPrefixAndDigitsLocal(result[i].number);
        if (cleanPrefix && info.prefix && info.prefix !== cleanPrefix) {
          continue;
        }
        if (info.digits) {
          const val = parseInt(info.digits, 10);
          if (!isNaN(val) && val > maxVal && info.digits.length <= 10) {
            maxVal = val;
          }
        }
      }
    } catch (err) {
      console.log("[GRAVY-HOOK] Error querying max consecutive from " + tableName + " for prefix '" + prefix + "': " + err);
    }
    return maxVal;
  }

  const record = e.record;
  const collectionName = record.collection().name;
  const status = String(record.getString("status") || "").toLowerCase();

  // Blindaje normativo DIAN (Res. 000165/2023): impedir anular o revertir a borrador una factura ya transmitida/aceptada ante la DIAN
  if (collectionName === "invoices" && !record.isNew()) {
    try {
      const origStatus = String(record.original().getString("status") || "").toLowerCase();
      if (origStatus === "posted" && (status === "draft" || status === "voided" || status === "cancelled")) {
        const txIdCheck = String(record.getString("tx_id") || record.original().getString("tx_id") || "").trim();
        const numCheck = String(record.getString("number") || record.original().getString("number") || "").trim();
        let dianDoc = null;
        if (txIdCheck) {
          try { dianDoc = $app.findFirstRecordByFilter("einvoice_docs", "tx_id = '" + txIdCheck.replace(/'/g, "''") + "'"); } catch (_) {}
        }
        if (!dianDoc && numCheck) {
          try { dianDoc = $app.findFirstRecordByFilter("einvoice_docs", "document_number = '" + numCheck.replace(/'/g, "''") + "'"); } catch (_) {}
        }
        if (dianDoc) {
          const dStatus = String(dianDoc.getString("status") || "").toLowerCase();
          if (dStatus === "aceptada" || dStatus === "enviada" || dStatus === "en_validacion") {
            throw new BadRequestError("Operación bloqueada por normativa DIAN: la factura " + numCheck + " ya fue transmitida/aceptada ante la DIAN (estado: " + dStatus + "). Debe emitir una Nota Crédito Electrónica.");
          }
        }
      }
    } catch (eGuard) {
      if (eGuard instanceof BadRequestError) throw eGuard;
    }
  }

  let currentNum = record.getString("number");

  const isDraftOrTemp = !currentNum ||
    currentNum.startsWith("BORR-") ||
    currentNum.startsWith("TEMP-") ||
    currentNum.startsWith("AUTO") ||
    currentNum.startsWith("FC-BORR-") ||
    currentNum.startsWith("DS-BORR-") ||
    currentNum.includes("SUG");

  // Si se está editando un registro que YA EXISTÍA previamente en la BD:
  // 1. Si sigue en estado borrador ('draft') y ya tiene un número, lo conservamos sin alterar resolución.
  // 2. Si ya tenía un número oficial no temporal, lo conservamos sin volver a consumir o modificar resolución.
  if (!record.isNew()) {
    if (status === "draft" && currentNum && currentNum !== "AUTO") {
      e.next();
      return;
    }
    if (currentNum && !isDraftOrTemp) {
      e.next();
      return;
    }
  }

  // Si el número enviado por el cliente/frontend ya es un consecutivo oficial (ej: FV-00003766, DSE-00000311, etc.),
  // verificamos si YA existe en la BD. Si NO existe, lo respetamos y actualizamos la resolución.
  if (currentNum && !isDraftOrTemp) {
    const safeCurrentNum = String(currentNum).replace(/'/g, "''");
    let alreadyExists = false;
    try {
      const existingInv = $app.findFirstRecordByFilter(collectionName, "number='" + safeCurrentNum + "' && id != '" + record.id + "'");
      if (existingInv) alreadyExists = true;
    } catch (_) {}

    if (!alreadyExists) {
      try {
        const existingTx = $app.findFirstRecordByFilter("transactions", "number='" + safeCurrentNum + "' && id != '" + record.id + "'");
        if (existingTx) alreadyExists = true;
      } catch (_) {}
    }

    if (!alreadyExists) {
      // Extracción universal de dígitos terminales y prefijo
      let numVal = 0;
      let prefixLocal = "";
      const matchDigits = String(currentNum).match(/(\d+)$/);
      if (matchDigits) {
        numVal = parseInt(matchDigits[1], 10) || 0;
        const pfxMatch = String(currentNum).slice(0, matchDigits.index).replace(/-+$/, "").trim().toUpperCase();
        prefixLocal = pfxMatch;
      } else {
        const parts = currentNum.split("-");
        numVal = parseInt(parts[parts.length - 1], 10) || 0;
        if (parts.length > 1) prefixLocal = parts[0].toUpperCase().trim();
      }

      const rawTxTypeId = record.get("tx_type_id");
      const txTypeIdLocal = String(Array.isArray(rawTxTypeId) ? (rawTxTypeId[0] || "") : (rawTxTypeId || "")).trim();
      let txTypeRecordLocal = null;
      if (txTypeIdLocal) {
        try { txTypeRecordLocal = $app.findRecordById("transaction_types", txTypeIdLocal); } catch (_) {}
      }

      // Detectar document_type real
      let docTypeLocal = "FV";
      const txCodeLocal = (txTypeRecordLocal ? txTypeRecordLocal.getString("code") : "").toUpperCase().trim();
      const txPfxLocal = (txTypeRecordLocal ? txTypeRecordLocal.getString("prefix") : "").toUpperCase().trim();
      const txNameLocal = (txTypeRecordLocal ? txTypeRecordLocal.getString("name") : "").toUpperCase();

      if (collectionName === "purchase_invoices") {
        if (txCodeLocal === "NDS" || txPfxLocal === "NDS" || txPfxLocal === "NADS" || prefixLocal === "NDS" || prefixLocal === "NDSE" || prefixLocal === "NADS") docTypeLocal = "NDS";
        else if (txCodeLocal === "DS" || txPfxLocal === "DS" || prefixLocal === "DS" || prefixLocal === "DSE") docTypeLocal = "DS";
        else docTypeLocal = "FC"; // Factura de Compra ordinaria (NO es Documento Soporte)
      } else {
        if (txCodeLocal === "NC" || txPfxLocal === "NC" || prefixLocal === "NC" || txNameLocal.includes("CRÉDITO") || txNameLocal.includes("CREDITO")) {
          docTypeLocal = "NC";
        } else if (txCodeLocal === "ND" || txPfxLocal === "ND" || prefixLocal === "ND" || txNameLocal.includes("DÉBITO") || txNameLocal.includes("DEBITO")) {
          docTypeLocal = "ND";
        } else if (record.getString("pos_shift_id") || txCodeLocal === "POS" || txPfxLocal === "POS" || prefixLocal === "POS") {
          docTypeLocal = "POS";
        } else {
          docTypeLocal = "FV";
        }
      }

      if (!prefixLocal && txPfxLocal) {
        prefixLocal = txPfxLocal;
      }

      // Si es una compra ordinaria (FC), guardar directamente sin afectar resoluciones DIAN
      if (docTypeLocal === "FC") {
        e.next();
        if (numVal > 0 && txTypeIdLocal) {
          try {
            const ttDirect = $app.findRecordById("transaction_types", txTypeIdLocal);
            if (numVal > Number(ttDirect.get("consecutive") || 0)) {
              ttDirect.set("consecutive", numVal);
              $app.save(ttDirect);
              console.log("[GRAVY-HOOK] Consecutivo interno FC actualizado a: " + numVal);
            }
          } catch (_) {}
        }
        return;
      }
      
      let resolutionLocal = null;
      if (numVal > 0 && status !== "draft") {
        const safeDocTypeLocal = String(docTypeLocal).replace(/'/g, "''");
        const safePrefixLocal = String(prefixLocal || "").replace(/'/g, "''");
        if (safePrefixLocal) {
          try { resolutionLocal = $app.findFirstRecordByFilter("dian_resolutions", "active = true && document_type = '" + safeDocTypeLocal + "' && prefix = '" + safePrefixLocal + "'"); } catch (_) {}
          if (!resolutionLocal) {
            try { resolutionLocal = $app.findFirstRecordByFilter("dian_resolutions", "active = true && prefix = '" + safePrefixLocal + "'"); } catch (_) {}
          }
        }
        if (!resolutionLocal) {
          try { resolutionLocal = $app.findFirstRecordByFilter("dian_resolutions", "active = true && document_type = '" + safeDocTypeLocal + "'"); } catch (_) {}
        }
        if (resolutionLocal) {
          const expStrLocal = resolutionLocal.getString("expiration_date");
          if (expStrLocal) {
            const expDateLocal = new Date(expStrLocal.slice(0, 10) + "T23:59:59-05:00");
            if (new Date() > expDateLocal) {
              throw new BadRequestError("La resolución DIAN para " + docTypeLocal + " (" + (resolutionLocal.getString("prefix") || "") + ") ha expirado el " + expStrLocal.slice(0, 10) + ".");
            }
          }
          const minAuth = resolutionLocal.getInt("number_from") || 1;
          const maxAuth = resolutionLocal.getInt("number_to");
          if (numVal < minAuth || (maxAuth > 0 && numVal > maxAuth)) {
            throw new BadRequestError("El consecutivo " + numVal + " está fuera del rango autorizado por la DIAN (" + minAuth + " - " + maxAuth + ") para " + docTypeLocal + ".");
          }
        }
      }

      e.next();

      if (numVal > 0) {
        try {
          if (resolutionLocal && status !== "draft") {
            $app.runInTransaction((txApp) => {
              const freshRes = txApp.findRecordById("dian_resolutions", resolutionLocal.id);
              if (numVal > freshRes.getInt("current_number")) {
                freshRes.set("current_number", numVal);
                txApp.save(freshRes);
                console.log("[GRAVY-RESOLUCIONES] Consecutivo de resolución DIAN guardado directo a: " + numVal);
              }
            });
          }
          if (txTypeIdLocal) {
            const parts = currentNum.split("-");
            try {
              const ttDirect = $app.findRecordById("transaction_types", txTypeIdLocal);
              if ((ttDirect.getString("numbering_mode") || "continuous") === "period" && parts.length === 3) {
                const periodTagLocal = parts[1];
                const counters = JSON.parse(ttDirect.getString("period_counters") || "{}") || {};
                if (numVal > (counters[periodTagLocal] || 0)) {
                  counters[periodTagLocal] = numVal;
                  ttDirect.set("period_counters", JSON.stringify(counters));
                  $app.save(ttDirect);
                }
              } else if (numVal > Number(ttDirect.get("consecutive") || 0)) {
                ttDirect.set("consecutive", numVal);
                $app.save(ttDirect);
              }
            } catch (_) {}
          }
        } catch (errSync) {
          console.log("[GRAVY-RESOLUCIONES] Error sincronizando consecutivo DIAN: " + errSync);
        }
      }
      return;
    }
    // Si ya existía el número en la BD, la ejecución NO retorna y cae en el bloque de auto-generación de abajo.
  }

  let docType = "FV"; // Por defecto Factura de Venta
  const posShiftId = record.getString("pos_shift_id");
  const rawTxTypeId = record.get("tx_type_id");
  const txTypeId = String(Array.isArray(rawTxTypeId) ? (rawTxTypeId[0] || "") : (rawTxTypeId || "")).trim();
  let txTypePrefix = "";

  if (collectionName === "purchase_invoices") {
    let isDS = false;
    let txTypeRecord = null;
    if (txTypeId) {
      try {
        txTypeRecord = $app.findRecordById("transaction_types", txTypeId);
        const code = (txTypeRecord.getString("code") || "").toUpperCase().trim();
        if (code === "DS") { isDS = true; docType = "DS"; }
        if (code === "NDS") { isDS = true; docType = "NDS"; }
      } catch (err) {}
    }
    // Si no es Documento Soporte ni su Nota de Ajuste, usamos el consecutivo interno de transaction_types
    if (!isDS) {
      let txNumber = "";
      let finalConsecutive = 0;
      let periodMode = false;
      let periodTag = "";
      if (txTypeRecord) {
        try {
          const txType = $app.findRecordById("transaction_types", txTypeId);
          const prefix = String(txType.getString("prefix") || txType.getString("code") || "FC").trim().toUpperCase() || "FC";
          periodMode = (txType.getString("numbering_mode") || "continuous") === "period";

          if (periodMode) {
            const docDate = String(record.getString("date") || "").trim();
            periodTag = docDate.slice(0, 7).replace("-", "");
            const counters = JSON.parse(txType.getString("period_counters") || "{}") || {};
            let counter = Number(counters[periodTag]) || 0;

            while (true) {
              counter++;
              txNumber = `${prefix}-${periodTag}-${String(counter).padStart(6, "0")}`;
              let found = false;
              try { $app.findFirstRecordByFilter("purchase_invoices", "number='" + txNumber + "'"); found = true; } catch (e) {}
              if (!found) { try { $app.findFirstRecordByFilter("transactions", "number='" + txNumber + "'"); found = true; } catch (e) {} }
              if (!found) { finalConsecutive = counter; break; }
            }
          } else {
            let consecutiveRaw = Number(txType.get("consecutive") || 0);

            while (true) {
              consecutiveRaw++;
              txNumber = `${prefix}-${String(consecutiveRaw).padStart(8, "0")}`;
              let found = false;
              try {
                $app.findFirstRecordByFilter("purchase_invoices", "number='" + txNumber + "'");
                found = true;
              } catch (e) {}

              if (!found) {
                try {
                  $app.findFirstRecordByFilter("transactions", "number='" + txNumber + "'");
                  found = true;
                } catch (e) {}
              }

              if (!found) {
                finalConsecutive = consecutiveRaw;
                break;
              }
            }
          }
          if (txNumber) {
            record.set("number", txNumber);
            const currentTxNum = record.getString("tx_number");
            if (!currentTxNum || currentTxNum === "AUTO" || currentTxNum.startsWith("BORR-") || currentTxNum.startsWith("FC-BORR-")) {
              record.set("tx_number", txNumber);
            }
            console.log("[GRAVY-HOOK] Asignado consecutivo interno para compra (pre-guardado): " + txNumber);
          }
        } catch(e) {
          console.log("[GRAVY-HOOK] Error generando consecutivo interno para compra", e);
        }
      }
      
      // Guardamos primero en la base de datos
      e.next();

      // Si tiene éxito, actualizamos el consecutivo/contador de período en la serie
      if (finalConsecutive > 0 && txTypeId) {
        try {
          const tt = $app.findRecordById("transaction_types", txTypeId);
          if (periodMode) {
            const counters = JSON.parse(tt.getString("period_counters") || "{}") || {};
            if (finalConsecutive > (counters[periodTag] || 0)) {
              counters[periodTag] = finalConsecutive;
              tt.set("period_counters", JSON.stringify(counters));
              $app.save(tt);
              console.log("[GRAVY-HOOK] Guardado contador de período para compra en DB: " + finalConsecutive);
            }
          } else {
            const currentConsec = Number(tt.get("consecutive") || 0);
            if (finalConsecutive > currentConsec) {
              tt.set("consecutive", finalConsecutive);
              $app.save(tt);
              console.log("[GRAVY-HOOK] Guardado consecutivo interno para compra en DB: " + finalConsecutive);
            }
          }
        } catch (err) {
          console.log("[GRAVY-HOOK] Error al actualizar consecutivo interno para compra post-creacion: " + err);
        }
      }
      return;
    }
  } else {
    let isElectronic = true;
    if (txTypeId) {
      try {
        const txType = $app.findRecordById("transaction_types", txTypeId);
        const code = (txType.getString("code") || "").toUpperCase().trim();
        const prefix = (txType.getString("prefix") || "").toUpperCase().trim();
        const name = (txType.getString("name") || "").toUpperCase();
        txTypePrefix = prefix;

        if (code === "NC" || prefix === "NC" || name.includes("CRÉDITO") || name.includes("CREDITO")) {
          docType = "NC";
        } else if (code === "ND" || prefix === "ND" || name.includes("DÉBITO") || name.includes("DEBITO")) {
          docType = "ND";
        }
      } catch (err) {
        console.log("[GRAVY-HOOK] Error looking up txType:", err);
      }
    }

    // Si no se detectó como Nota y tiene turno POS, verificar si es Factura Electrónica o POS estándar
    if (docType === "FV" && posShiftId) {
      if (!record.getBool("is_electronic")) {
        docType = "POS";
      }
    }

    // Verificar si existe alguna resolución DIAN activa para este docType y prefix
    let hasResolution = false;
    let testFilter = "active = true && document_type = '" + docType + "'";
    if (txTypePrefix) {
      testFilter += " && prefix = '" + txTypePrefix + "'";
    }
    try {
      const testRes = $app.findFirstRecordByFilter("dian_resolutions", testFilter);
      if (testRes) {
        hasResolution = true;
      }
    } catch (_) {
      // Si no encontramos con el prefijo, probar con el tipo de documento general sin prefijo (solo para prefijos electrónicos típicos)
      const isElectronicPrefix = txTypePrefix === "FV" || txTypePrefix === "NC" || txTypePrefix === "ND" || txTypePrefix === "POS" || txTypePrefix === "FE" || txTypePrefix === "";
      if (isElectronicPrefix) {
        try {
          const testResFallback = $app.findFirstRecordByFilter("dian_resolutions", "active = true && document_type = '" + docType + "'");
          if (testResFallback) {
            hasResolution = true;
          }
        } catch (_) {}
      }
    }

    if (!hasResolution) {
      isElectronic = false;
    }

    if (!isElectronic) {
      let txNumber = "";
      let finalConsecutive = 0;
      let periodMode = false;
      let periodTag = "";
      try {
        const txType = $app.findRecordById("transaction_types", txTypeId);
        const prefix = String(txType.getString("prefix") || txType.getString("code") || "RM").trim().toUpperCase() || "RM";
        periodMode = (txType.getString("numbering_mode") || "continuous") === "period";

        if (periodMode) {
          const docDate = String(record.getString("date") || "").trim();
          periodTag = docDate.slice(0, 7).replace("-", "");
          const counters = JSON.parse(txType.getString("period_counters") || "{}") || {};
          let counter = Number(counters[periodTag]) || 0;

          while (true) {
            counter++;
            txNumber = `${prefix}-${periodTag}-${String(counter).padStart(6, "0")}`;
            let found = false;
            try { $app.findFirstRecordByFilter("invoices", "number='" + txNumber + "'"); found = true; } catch (e) {}
            if (!found) { try { $app.findFirstRecordByFilter("transactions", "number='" + txNumber + "'"); found = true; } catch (e) {} }
            if (!found) { finalConsecutive = counter; break; }
          }
        } else {
          let consecutiveRaw = Number(txType.get("consecutive") || 0);

          while (true) {
            consecutiveRaw++;
            txNumber = `${prefix}-${String(consecutiveRaw).padStart(8, "0")}`;
            let found = false;
            try {
              $app.findFirstRecordByFilter("invoices", "number='" + txNumber + "'");
              found = true;
            } catch (e) {}

            if (!found) {
              try {
                $app.findFirstRecordByFilter("transactions", "number='" + txNumber + "'");
                found = true;
              } catch (e) {}
            }

            if (!found) {
              finalConsecutive = consecutiveRaw;
              break;
            }
          }
        }
        if (txNumber) {
          record.set("number", txNumber);
          console.log("[GRAVY-HOOK] Asignado consecutivo interno para no-electrónico (pre-guardado): " + txNumber);
        }
      } catch(e) {
        console.log("[GRAVY-HOOK] Error generando consecutivo interno para no-electrónico", e);
      }
      
      // Guardar en la base de datos primero
      e.next();

      // Si tiene éxito, actualizamos el consecutivo/contador de período en la serie
      if (finalConsecutive > 0 && txTypeId) {
        try {
          const tt = $app.findRecordById("transaction_types", txTypeId);
          if (periodMode) {
            const counters = JSON.parse(tt.getString("period_counters") || "{}") || {};
            if (finalConsecutive > (counters[periodTag] || 0)) {
              counters[periodTag] = finalConsecutive;
              tt.set("period_counters", JSON.stringify(counters));
              $app.save(tt);
              console.log("[GRAVY-HOOK] Guardado contador de período para no-electrónico en DB: " + finalConsecutive);
            }
          } else {
            const currentConsec = Number(tt.get("consecutive") || 0);
            if (finalConsecutive > currentConsec) {
              tt.set("consecutive", finalConsecutive);
              $app.save(tt);
              console.log("[GRAVY-HOOK] Guardado consecutivo interno para no-electrónico en DB: " + finalConsecutive);
            }
          }
        } catch (err) {
          console.log("[GRAVY-HOOK] Error al actualizar consecutivo interno para no-electrónico post-creacion: " + err);
        }
      }
      return;
    }
  }

  console.log("[GRAVY-HOOK] Creating " + collectionName + ". Final docType:", docType);

  // Determinar filtro inicial de resolución activa
  if (txTypeId) {
    try {
      const txType = $app.findRecordById("transaction_types", txTypeId);
      txTypePrefix = (txType.getString("prefix") || "").trim().toUpperCase();
    } catch (_) {}
  }

  let filter = "active = true && document_type = '" + docType + "'";
  if (txTypePrefix) {
    const prefixFilter = filter + " && prefix = '" + txTypePrefix + "'";
    try {
      const testRes = $app.findFirstRecordByFilter("dian_resolutions", prefixFilter);
      if (testRes) {
        filter = prefixFilter;
      }
    } catch (_) {}
  }
  let registerId = "";

  // Si es POS y tiene turno, intentar obtener la caja del turno
  if (posShiftId) {
    try {
      const shift = $app.findRecordById("pos_shifts", posShiftId);
      registerId = shift.getString("pos_register_id");
    } catch (_) {}
  }

  let resolutionIdToUpdate = "";
  let nextNumberToSave = 0;
  let formattedNumberLog = "";
  let formattedNumber = "";

  try {
    // Buscar resoluciones
    let resolution = null;
    
    // Si la terminal tiene una caja asociada, buscar la resolución de esa caja primero
    if (registerId) {
      try {
        resolution = $app.findFirstRecordByFilter("dian_resolutions", filter + " && pos_register_id = '" + registerId + "'");
      } catch (_) {
        // Si no hay resolución específica de caja, buscar una genérica sin caja asignada
        try {
          resolution = $app.findFirstRecordByFilter("dian_resolutions", filter + " && pos_register_id = ''");
        } catch (_) {}
      }
    } else {
      // Buscar resolución genérica
      try {
        resolution = $app.findFirstRecordByFilter("dian_resolutions", filter + " && pos_register_id = ''");
      } catch (_) {}
    }

    if (!resolution) {
      // Intentar obtener cualquier resolución activa de este tipo si no se encontró con los filtros anteriores
      try {
        resolution = $app.findFirstRecordByFilter("dian_resolutions", filter);
      } catch (_) {}
    }

    if (!resolution) {
      throw new BadRequestError("No se encontró ninguna resolución activa de tipo " + docType + ".");
    }

    const minNumber = resolution.getInt("number_from") || 1;
    const maxNumber = resolution.getInt("number_to");
    const expirationStr = resolution.getString("expiration_date");

    // Validar fecha de expiración en zona horaria Colombia (UTC-5)
    if (expirationStr) {
      const expDate = new Date(expirationStr.slice(0, 10) + "T23:59:59-05:00");
      const today = new Date();
      if (today > expDate) {
        throw new BadRequestError("La resolución DIAN para " + docType + " ha expirado el " + expirationStr.slice(0, 10) + ".");
      }
    }

    const prefix = resolution.getString("prefix");

    let realMaxInDB = 0;
    if (collectionName === "purchase_invoices" || docType === "DS" || docType === "NDS") {
      const maxPur = fetchMaxConsecutive("purchase_invoices", prefix);
      const maxTx = fetchMaxConsecutive("transactions", prefix);
      realMaxInDB = Math.max(maxPur, maxTx);
    } else {
      const maxInv = fetchMaxConsecutive("invoices", prefix);
      const maxTx = fetchMaxConsecutive("transactions", prefix);
      realMaxInDB = Math.max(maxInv, maxTx);
    }

    // Reserva atómica dentro de transacción para eliminar race conditions entre cajas/usuarios
    let reservedNumber = 0;
    $app.runInTransaction((txApp) => {
      const freshRes = txApp.findRecordById("dian_resolutions", resolution.id);
      const freshMin = freshRes.getInt("number_from") || 1;
      const freshMax = freshRes.getInt("number_to");
      let baseNum = Math.max(freshRes.getInt("current_number") || 0, freshMin - 1);
      if (realMaxInDB > baseNum && (freshMax <= 0 || realMaxInDB <= freshMax)) {
        baseNum = realMaxInDB;
      }

      let candidate = baseNum;
      while (true) {
        candidate++;
        if (freshMax > 0 && candidate > freshMax) {
          throw new BadRequestError("Rango de consecutivos agotado para la resolución DIAN de " + docType + " (Máx autorizado: " + freshMax + ").");
        }
        const candFormatted = prefix ? (prefix + "-" + String(candidate).padStart(8, '0')) : String(candidate).padStart(8, '0');
        let found = false;
        try {
          txApp.findFirstRecordByFilter(collectionName, "number='" + candFormatted.replace(/'/g, "''") + "'");
          found = true;
        } catch (_) {}
        if (!found) {
          try {
            txApp.findFirstRecordByFilter("transactions", "number='" + candFormatted.replace(/'/g, "''") + "'");
            found = true;
          } catch (_) {}
        }
        if (!found) {
          reservedNumber = candidate;
          formattedNumber = candFormatted;
          freshRes.set("current_number", candidate);
          txApp.save(freshRes);
          break;
        }
      }
    });

    const nextNumber = reservedNumber;
    record.set("number", formattedNumber);
    if (collectionName === "purchase_invoices") {
      record.set("tx_number", formattedNumber);
    }

    resolutionIdToUpdate = resolution.id;
    nextNumberToSave = nextNumber;
    formattedNumberLog = formattedNumber;

    console.log("[GRAVY-RESOLUCIONES] Consecutivo reservado atómicamente: " + formattedNumber);
  } catch (err) {
    // Fallback de contingencia: si no hay ninguna resolución configurada en la DB (ej: primer arranque local)
    // generamos un número automático para que el sistema siga operando sin fallar.
    let count = 0;
    try {
      const result = $app.findRecordsByFilter("dian_resolutions", "1=1", "", 1);
      count = result.length;
    } catch (_) {}

    if (count === 0) {
      const today = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10).replaceAll("-", "");
      const rand = String(Date.now()).slice(-4);
      let fbPrefix = "FV";
      if (docType === "POS") fbPrefix = "POS";
      if (docType === "NC") fbPrefix = "NC";
      if (docType === "ND") fbPrefix = "ND";
      if (docType === "DS") fbPrefix = "DS";
      if (docType === "NDS") fbPrefix = "NDS";
      record.set("number", fbPrefix + "-" + today + "-" + rand);
    } else {
      throw new BadRequestError("Error de Numeración DIAN: " + err.message);
    }
  }

  // Guardamos primero en la base de datos
  e.next();

  // Si tiene éxito y hay una resolución a actualizar, incrementamos el consecutivo en DB
  if (resolutionIdToUpdate && nextNumberToSave > 0) {
    try {
      const freshRes = $app.findRecordById("dian_resolutions", resolutionIdToUpdate);
      const maxAuth = freshRes.getInt("number_to");
      if (maxAuth > 0 && nextNumberToSave > maxAuth) {
        console.log("[GRAVY-RESOLUCIONES] ADVERTENCIA: nextNumberToSave " + nextNumberToSave + " excede el rango máximo autorizado (" + maxAuth + ").");
      } else if (nextNumberToSave > freshRes.getInt("current_number")) {
        freshRes.set("current_number", nextNumberToSave);
        $app.save(freshRes);
        console.log("[GRAVY-RESOLUCIONES] Consecutivo guardado directo en resolución DIAN: " + formattedNumberLog);
      }
    } catch (errRes) {
      console.log("[GRAVY-RESOLUCIONES] Error guardando resolución DIAN post-creación: " + errRes);
    }

    if (txTypeId) {
      try {
        const tt = $app.findRecordById("transaction_types", txTypeId);
        if (nextNumberToSave > Number(tt.get("consecutive") || 0)) {
          tt.set("consecutive", nextNumberToSave);
          $app.save(tt);
        }
      } catch (_) {}
    }
  }
};

onRecordCreateRequest(resolutionHandler, "invoices");
onRecordUpdateRequest(resolutionHandler, "invoices");
onRecordCreateRequest(resolutionHandler, "purchase_invoices");
onRecordUpdateRequest(resolutionHandler, "purchase_invoices");

onBootstrap((e) => {
  e.next();
  
  function syncResolution(res) {
    const prefix = (res.getString("prefix") || "").trim().toUpperCase();
    const docType = res.getString("document_type");
    if (!prefix) return;
    try {
      const ttCol = $app.findCollectionByNameOrId("transaction_types");
      let existing = null;
      try {
        existing = $app.findFirstRecordByFilter("transaction_types", "code = '" + docType + "' && prefix = '" + prefix + "'");
      } catch (_) {}
      let typeName = "";
      if (docType === "POS") typeName = "Factura de Venta POS " + prefix;
      else if (docType === "FV") typeName = "Factura de Venta " + prefix;
      else if (docType === "NC") typeName = "Nota Crédito " + prefix;
      else if (docType === "ND") typeName = "Nota Débito " + prefix;
      else if (docType === "DS") typeName = "Documento Soporte " + prefix;
      else if (docType === "NDS") typeName = "Nota Ajuste DS " + prefix;
      else typeName = docType + " " + prefix;

      if (existing) {
        let changed = false;
        if (!existing.getBool("active")) { existing.set("active", true); changed = true; }
        const resConsec = res.getInt("current_number");
        if (existing.getInt("consecutive") !== resConsec) {
          existing.set("consecutive", resConsec);
          changed = true;
        }
        if (changed) { $app.save(existing); console.log("[GRAVY-RESOLUCIONES] Sincronizado: " + docType + "-" + prefix + " -> " + resConsec); }
      } else {
        const newTt = new Record(ttCol, {
          code: docType,
          prefix: prefix,
          name: typeName,
          description: "Generada por resolución DIAN " + prefix,
          consecutive: res.getInt("current_number"),
          active: true
        });
        $app.save(newTt);
        console.log("[GRAVY-RESOLUCIONES] Creado: " + docType + "-" + prefix);
      }
    } catch (err) {
      console.log("[GRAVY-RESOLUCIONES] Error al sincronizar " + prefix + ": " + err);
    }
  }

  try {
    function extractDocPrefixAndDigitsBoot(nStr) {
      const s = String(nStr || "").trim();
      let docPrefix = "";
      let digitsPart = "";
      if (s.includes("-")) {
        const parts = s.split("-");
        docPrefix = parts[0].toUpperCase();
        digitsPart = parts[parts.length - 1];
      } else {
        const m = s.match(/^([A-Za-z]+)(\d+)$/);
        if (m) {
          docPrefix = m[1].toUpperCase();
          digitsPart = m[2];
        } else {
          const mDigits = s.match(/(\d+)$/);
          if (mDigits) digitsPart = mDigits[1];
        }
      }
      return { prefix: docPrefix, digits: digitsPart };
    }

    function fetchMaxConsecutiveBoot(tableName, prefix) {
      let maxVal = 0;
      try {
        const db = $app.nonconcurrentDB();
        const cleanPrefix = String(prefix || "").trim().toUpperCase();
        let sql = "";
        if (cleanPrefix) {
          sql = "SELECT number FROM " + tableName + " WHERE (number LIKE '" + cleanPrefix + "-%' OR number LIKE '" + cleanPrefix + "%') AND number NOT LIKE 'BORR-%' AND number NOT LIKE 'TEMP-%' AND number NOT LIKE 'FC-BORR-%' AND number NOT LIKE 'DS-BORR-%' AND number NOT LIKE '%SUG%'";
        } else {
          sql = "SELECT number FROM " + tableName + " WHERE number NOT LIKE 'BORR-%' AND number NOT LIKE 'TEMP-%' AND number NOT LIKE 'FC-BORR-%' AND number NOT LIKE 'DS-BORR-%' AND number != ''";
        }
        const result = arrayOf(new DynamicModel({ number: "" }));
        db.newQuery(sql).all(result);
        for (let i = 0; i < result.length; i++) {
          const info = extractDocPrefixAndDigitsBoot(result[i].number);
          if (cleanPrefix && info.prefix && info.prefix !== cleanPrefix) {
            continue;
          }
          if (info.digits) {
            const val = parseInt(info.digits, 10);
            if (!isNaN(val) && val > maxVal && info.digits.length <= 10) {
              maxVal = val;
            }
          }
        }
      } catch (err) {
        console.log("[GRAVY-RESOLUCIONES Bootstrap] Error querying " + tableName + " for prefix '" + prefix + "': " + err);
      }
      return maxVal;
    }

    const resolutions = $app.findRecordsByFilter("dian_resolutions", "active = true", "");
    for (const res of resolutions) {
      const pfx = (res.getString("prefix") || "").trim().toUpperCase();
      const docType = res.getString("document_type");
      if (pfx) {
        const isPurDoc = (docType === "DS" || docType === "NDS");
        const maxInv = isPurDoc ? 0 : fetchMaxConsecutiveBoot("invoices", pfx);
        const maxTx = fetchMaxConsecutiveBoot("transactions", pfx);
        const maxPur = isPurDoc ? fetchMaxConsecutiveBoot("purchase_invoices", pfx) : 0;
        const realMax = Math.max(maxInv, maxTx, maxPur);
        const maxAuth = res.getInt("number_to");
        if (maxAuth > 0 && realMax > maxAuth) {
          console.log("[GRAVY-RESOLUCIONES Bootstrap] ADVERTENCIA: Consecutivo en BD (" + realMax + ") excede límite autorizado (" + maxAuth + ") para resolución " + pfx + ". No se inflará current_number.");
        } else if (realMax > res.getInt("current_number")) {
          res.set("current_number", realMax);
          $app.save(res);
          console.log("[GRAVY-RESOLUCIONES Bootstrap] Consecutivo ajustado para resolución " + pfx + " a " + realMax);
        }
      }
      syncResolution(res);
    }
  } catch (err) {
    console.log("[GRAVY-RESOLUCIONES] Error en sincronización bootstrap:", err);
  }
});

onRecordCreateRequest((e) => {
  e.next();
  syncResolution(e.record);
}, "dian_resolutions");

onRecordUpdateRequest((e) => {
  e.next();
  syncResolution(e.record);
}, "dian_resolutions");

