/**
 * GRAVY DIAN Mailer Module (dian_mailer.js)
 * Sistema Unificado de Mensajería Electrónica (DIAN Colombia)
 * Compatible con Goja Runtime de PocketBase via require(`${__hooks}/dian_mailer.js`)
 */

function sanitizeName(val) {
  return String(val || '').replace(/^[\/\s]+|[\/\s]+$/g, '').trim();
}

function getSetting(key, defaultValue) {
  try {
    const r = $app.findFirstRecordByFilter("settings", "key = '" + String(key || '').replace(/'/g, "''") + "'");
    return (r ? r.get("value") : null) || defaultValue;
  } catch (_) {
    return defaultValue;
  }
}

function syncSmtpSettings() {
  const smtpEnabled = getSetting("smtp_enabled", "0") === "1";
  try {
    const pbSettings = $app.settings();
    let changed = false;
    if (smtpEnabled) {
      const host = getSetting("smtp_host", "");
      const port = parseInt(getSetting("smtp_port", "587"), 10);
      const user = getSetting("smtp_username", "");
      const pass = String(getSetting("smtp_password", "")).replace(/\s+/g, "");
      const senderName = getSetting("smtp_sender_name", "") || getSetting("company_name", "GRAVY S.A.S");
      const senderAddr = getSetting("smtp_sender_address", "") || user;
      const tls = (port === 465);

      if (
        pbSettings.smtp.enabled !== true ||
        pbSettings.smtp.host !== host ||
        pbSettings.smtp.port !== port ||
        pbSettings.smtp.username !== user ||
        pbSettings.smtp.password !== pass ||
        pbSettings.smtp.tls !== tls ||
        pbSettings.meta.senderName !== senderName ||
        pbSettings.meta.senderAddress !== senderAddr
      ) {
        pbSettings.smtp.enabled = true;
        pbSettings.smtp.host = host;
        pbSettings.smtp.port = port;
        pbSettings.smtp.username = user;
        pbSettings.smtp.password = pass;
        pbSettings.smtp.tls = tls;
        pbSettings.meta.senderName = senderName;
        pbSettings.meta.senderAddress = senderAddr;
        changed = true;
      }
    } else if (pbSettings.smtp.enabled !== false) {
      pbSettings.smtp.enabled = false;
      changed = true;
    }
    if (changed) {
      $app.save(pbSettings);
    }
  } catch (err) {
    console.error("[GRAVY DIAN SMTP SYNC] Falló al aplicar settings SMTP locales a PocketBase:", err);
  }
}

function sendInvoiceEmailHelper(txId, customEmail) {
  let docRecord = null;
  let tx = null;
  let resolvedTxId = String(txId || '').trim();

  try {
    // 1. Intentar buscar la transacción directamente por ID
    try {
      tx = $app.findRecordById("transactions", resolvedTxId);
    } catch (_) {}

    // 2. Si no es transacción, verificar si es ID de factura de venta (invoices)
    if (!tx) {
      try {
        const inv = $app.findRecordById("invoices", resolvedTxId);
        if (inv && inv.getString("tx_id")) {
          resolvedTxId = inv.getString("tx_id");
          tx = $app.findRecordById("transactions", resolvedTxId);
        }
      } catch (_) {}
    }

    // 3. Verificar si es ID de factura de compra / documento soporte (purchase_invoices)
    if (!tx) {
      try {
        const pur = $app.findRecordById("purchase_invoices", resolvedTxId);
        if (pur && pur.getString("tx_id")) {
          resolvedTxId = pur.getString("tx_id");
          tx = $app.findRecordById("transactions", resolvedTxId);
        }
      } catch (_) {}
    }

    // 4. Verificar si es ID de einvoice_docs
    if (!tx) {
      try {
        const ed = $app.findRecordById("einvoice_docs", resolvedTxId);
        if (ed) {
          docRecord = ed;
          if (ed.getString("tx_id")) {
            resolvedTxId = ed.getString("tx_id");
            tx = $app.findRecordById("transactions", resolvedTxId);
          }
        }
      } catch (_) {}
    }

    // 5. Buscar einvoice_docs por tx_id resuelto
    if (!docRecord && resolvedTxId) {
      try {
        docRecord = $app.findFirstRecordByFilter("einvoice_docs", "tx_id = '" + resolvedTxId + "'");
      } catch (_) {}
    }

    // 6. Fallback final para einvoice_docs por txId original
    if (!docRecord) {
      try {
        docRecord = $app.findFirstRecordByFilter("einvoice_docs", "tx_id = '" + txId + "' || id = '" + txId + "'");
      } catch (_) {}
    }

    if (!docRecord) {
      throw new Error("Documento de facturación electrónica no encontrado para el identificador (" + txId + ").");
    }

    if (!tx && docRecord.getString("tx_id")) {
      try {
        tx = $app.findRecordById("transactions", docRecord.getString("tx_id"));
      } catch (_) {}
    }

    if (!tx) {
      throw new Error("No se encontró la transacción contable asociada a este documento electrónico.");
    }

    let xmlContent = docRecord.getString("xml_content");
    if (!xmlContent || !xmlContent.trim()) {
      const respStr = docRecord.getString("dian_response") || "";
      if (respStr.includes("<") && respStr.includes("</")) {
        xmlContent = respStr;
      }
    }
    if (!xmlContent || !xmlContent.trim()) {
      throw new Error("El documento no posee contenido XML firmado para adjuntar.");
    }

    $app.expandRecord(tx, ["third_party_id", "tx_type_id"], null);
    const customer = tx.expandedOne("third_party_id");
    let custEmail = customEmail;
    if (!custEmail) {
      custEmail = customer ? (customer.getString("email") || customer.getString("email2") || "") : "";
    }
    if (!custEmail || !String(custEmail).trim()) {
      throw new Error("El tercero (" + (customer ? (customer.getString("name") || customer.getString("doc_number")) : "Cliente") + ") no tiene un correo electrónico configurado.");
    }

    // Separar posibles múltiples correos (por coma, punto y coma o espacio) y sanitizar
    const emailList = String(custEmail).split(/[,;|\s]+/)
      .map(s => s.trim())
      .filter(s => s && s.includes("@") && s.includes("."));

    if (emailList.length === 0) {
      throw new Error("El correo electrónico registrado ('" + custEmail + "') no tiene un formato válido.");
    }

    const companyName = getSetting("company_name", "GRAVY S.A.S");
    const companyEmail = getSetting("company_email", "noreply@gravy.com");
    const docNumber = tx.getString("number") || docRecord.getString("document_number") || "Documento";

    const txType = tx.expandedOne("tx_type_id");
    const txTypeCode = txType ? (txType.getString("code") || "").toUpperCase() : "";
    const txTypeName = txType ? (txType.getString("name") || "").toUpperCase() : "";

    let isPurchase = false;
    let isSupportDoc = false;
    let isSupportDocAdjustment = false;
    let docTypeCode = "01";
    let docTitle = "Factura Electrónica de Venta";
    let recipientLabel = "cliente";

    if (txTypeCode === "DS" || txTypeName.includes("DOCUMENTO SOPORTE") || docNumber.startsWith("DS")) {
      isSupportDoc = true;
      isPurchase = true;
      docTypeCode = "05";
      docTitle = "Documento Soporte Electrónico";
      recipientLabel = "proveedor / contratista";
    } else if (txTypeCode === "NDS" || txTypeCode === "NAS" || txTypeName.includes("AJUSTE A DOCUMENTO SOPORTE") || txTypeName.includes("AJUSTE CREDITO A DOCUMENTO SOPORTE") || docNumber.startsWith("NDS") || docNumber.startsWith("NAS")) {
      isSupportDocAdjustment = true;
      isPurchase = true;
      docTypeCode = "95";
      docTitle = "Nota de Ajuste a Documento Soporte";
      recipientLabel = "proveedor / contratista";
    } else if (txTypeCode === "ND" || docNumber.startsWith("ND")) {
      docTypeCode = "92"; // Anexo 1.9 DIAN: 92 para Nota Débito Electrónica
      docTitle = "Nota Débito Electrónica";
      recipientLabel = "cliente";
    } else if (txTypeCode === "NC" || docNumber.startsWith("NC")) {
      docTypeCode = "91"; // Anexo 1.9 DIAN: 91 para Nota Crédito Electrónica
      docTitle = "Nota Crédito Electrónica";
      recipientLabel = "cliente";
    } else if (txTypeCode === "POS" || txTypeName.includes("POS") || docNumber.startsWith("DPOS")) {
      docTypeCode = "20"; // Anexo 1.9 DIAN: 20 para Documento Equivalente Electrónico POS
      docTitle = "Factura Electrónica de Venta";
      recipientLabel = "cliente";
    } else if (txTypeCode === "FC") {
      isPurchase = true;
    }

    let badgeText = "Documento Oficial DIAN";
    let badgeBg = "#E0F2FE";
    let badgeColor = "#0369A1";
    if (docTypeCode === "05") {
      badgeText = "Documento Soporte DIAN";
      badgeBg = "#FEF3C7";
      badgeColor = "#92400E";
    } else if (docTypeCode === "95") {
      badgeText = "Ajuste a Documento Soporte";
      badgeBg = "#FEE2E2";
      badgeColor = "#991B1B";
    } else if (docTypeCode === "91") {
      badgeText = "Nota Crédito DIAN";
      badgeBg = "#F3E8FF";
      badgeColor = "#6B21A8";
    } else if (docTypeCode === "92") {
      badgeText = "Nota Débito DIAN";
      badgeBg = "#FFEDD5";
      badgeColor = "#9A3412";
    } else if (docTypeCode === "20") {
      badgeText = "Documento Equivalente POS DIAN";
      badgeBg = "#CCFBF1";
      badgeColor = "#0F766E";
    } else if (docTypeCode === "01") {
      badgeText = "Factura Electrónica DIAN";
      badgeBg = "#E0F2FE";
      badgeColor = "#0369A1";
    }

    const safeTxLookupId = String(resolvedTxId || txId).replace(/'/g, "''");
    let totalVal = 0;
    try {
      const invRec = $app.findFirstRecordByFilter("invoices", "tx_id = '" + safeTxLookupId + "'");
      totalVal = invRec.getFloat("total") || 0;
    } catch (_) {
      try {
        const purRec = $app.findFirstRecordByFilter("purchase_invoices", "tx_id = '" + safeTxLookupId + "'");
        totalVal = purRec.getFloat("total") || 0;
        isPurchase = true;
      } catch (_2) { }
    }
    const fmtTotal = "$ " + Math.round(totalVal).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    const companyNitRaw = getSetting("company_nit", "900123456");
    const companyNit = companyNitRaw.split('-')[0].replace(/[^0-9]/g, '');
    const commercialName = getSetting("company_name", "GRAVY S.A.S");

    // Formato obligatorio DIAN: NitEmisor;NombreEmisor;NumDoc;TipoDoc;NombreComercial;
    const emailSubject = `${companyNit};${companyName};${docNumber};${docTypeCode};${commercialName};`;

    const einvoiceMethod = getSetting("einvoice_method", "dian");
    let integrationComment = "";
    if (einvoiceMethod === "facturatech") {
      integrationComment = "La integración de datos es realizada por proveedor tecnológico CADENA S.A. / NIT. 890.930.534-0";
    } else {
      integrationComment = "La integración de datos es realizada directamente por la UAE DIAN bajo la modalidad de software propio a nombre del emisor de este documento electrónico";
    }

    let invoiceData = null;
    try {
      let invRec = null;
      try {
        invRec = $app.findFirstRecordByFilter("invoices", "tx_id = '" + safeTxLookupId + "'");
      } catch (_) {
        try {
          invRec = $app.findFirstRecordByFilter("purchase_invoices", "tx_id = '" + safeTxLookupId + "'");
        } catch (_2) { }
      }

      if (invRec) {
        let linesList = [];
        if (!isPurchase) {
          linesList = $app.findRecordsByFilter("invoice_lines", "invoice_id = '" + invRec.id + "'");
        } else {
          linesList = $app.findRecordsByFilter("purchase_invoice_lines", "invoice_id = '" + invRec.id + "'");
        }

        $app.expandRecords(linesList, ["product_id"], null);
        const rawNotesStr = (invRec.getString("notes") || "") || (tx.getString("description") || "");
        let parsedSpecialOp = null;
        const spMatch = rawNotesStr.match(/\[DIAN_SPECIAL_OP:(.*?)\]/);
        if (spMatch && spMatch[1]) {
          try { parsedSpecialOp = JSON.parse(spMatch[1]); } catch (_) {}
        }
        let posTaxMetaMap = {};
        const ptmMatch = rawNotesStr.match(/\[POS_TAX_META:(.*?)\]/);
        if (ptmMatch && ptmMatch[1]) {
          try {
            const ptm = JSON.parse(ptmMatch[1]);
            if (ptm && Array.isArray(ptm.lines)) {
              ptm.lines.forEach((ml) => { posTaxMetaMap[Number(ml.idx)] = ml; });
            }
          } catch (_) {}
        }

        const linesData = [];
        for (let i = 0; i < linesList.length; i++) {
          const l = linesList[i];
          const prod = l.expandedOne("product_id");
          const mTax = posTaxMetaMap[i] || {};
          const qty = l.getFloat("qty") || 0;
          const unitPrice = l.getFloat("unit_price") || 0;
          const grossSub = qty * unitPrice;
          const netSub = l.getFloat("subtotal") || grossSub;
          const discPct = l.getFloat("discount_pct") || l.getFloat("discount_rate") || 0;
          const discAmt = Math.max(0, grossSub - netSub);
          linesData.push({
            desc: (l.getString("description") || (prod ? prod.getString("name") : "Producto")).trim(),
            code: prod ? prod.getString("code") : "—",
            qty: qty,
            unitPrice: unitPrice,
            subtotal: netSub,
            lineTotal: l.getFloat("total") || 0,
            ivaRate: l.getFloat("iva_rate") || 0,
            ivaAmount: l.getFloat("iva_amount") || 0,
            discountPct: discPct,
            discountAmount: discAmt,
            incRate: l.getFloat("inc_rate") || mTax.incRate || 0,
            incAmount: l.getFloat("inc_amount") || mTax.incAmount || 0,
            bagTaxPerUnit: l.getFloat("bag_tax_per_unit") || mTax.bagTaxPerUnit || 0,
            bagTaxAmount: l.getFloat("bag_tax_amount") || mTax.bagTaxAmount || 0,
            otherTaxRate: l.getFloat("other_tax_rate") || mTax.otherTaxRate || 0,
            otherTaxAmount: l.getFloat("other_tax_amount") || mTax.otherTaxAmount || 0,
            unitCode: prod ? (prod.getString("unit") || "94") : "94",
          });
        }

        const supplierAddress = getSetting("company_address", "");
        const supplierPhone = getSetting("company_phone", "");
        const supplierEmail = getSetting("company_email", "");
        let supplierTaxRegime = "";
        try {
          const compTpId = getSetting("company_third_party_id", "");
          if (compTpId) {
            const compTp = $app.findRecordById("third_parties", compTpId);
            if (compTp) {
              const parts = [];
              if (compTp.getBool("gc")) parts.push("GRAN CONTRIBUYENTE");
              if (compTp.getBool("ar")) parts.push("AUTORRETENEDOR");
              if (compTp.getBool("is_retention_agent")) parts.push("AGENTE DE RETENCIÓN");
              const reg = String(compTp.getString("tax_regime") || "").toUpperCase();
              const respArr = String(compTp.getString("resp") || "");
              if (reg.includes("SIMPLE") || respArr.includes('"47"')) parts.push("RÉGIMEN SIMPLE DE TRIBUTACIÓN");
              else if (reg === "NO_RESP" || respArr.includes('"49"')) parts.push("NO RESPONSABLE DE IVA");
              else if (reg === "COMUN" || reg.includes("RESP") || respArr.includes('"48"')) parts.push("RESPONSABLE DE IVA");
              supplierTaxRegime = parts.join(" - ");
            }
          }
        } catch (_) {}
        if (!supplierTaxRegime) {
          supplierTaxRegime = getSetting("tax_regime_label", "") || "RESPONSABLE DE IVA";
        }

        const customerName = sanitizeName(customer ? customer.getString("name") : (isSupportDoc ? "Proveedor / Contratista" : "Consumidor Final"));
        const customerNit = customer ? customer.getString("doc_number") : "222222222";
        const customerAddress = customer ? customer.getString("address") : "";
        const customerPhone = customer ? customer.getString("phone") : "";
        const customerEmail = customer ? customer.getString("email") : "";

        const issueTime = docRecord.getString("sent_at") ? docRecord.getString("sent_at").split(" ")[1] || "12:00:00" : "12:00:00";

        let cajeroName = "Admin";
        let cajaName = "Principal";
        let turnoName = "—";
        const posShiftId = invRec.getString("pos_shift_id");
        if (posShiftId) {
          try {
            const shift = $app.findRecordById("pos_shifts", posShiftId);
            $app.expandRecord(shift, ["user_id", "pos_register_id"], null);
            const user = shift.expandedOne("user_id");
            if (user) {
              cajeroName = user.getString("name") || user.getString("email") || "Admin";
            }
            const reg = shift.expandedOne("pos_register_id");
            if (reg) {
              cajaName = reg.getString("name") || "Principal";
            }
            turnoName = shift.getString("shift_number") || String(posShiftId).slice(-6).toUpperCase();
          } catch (_) { }
        }

        let resName = docTitle;
        let resDesc = "";
        let resNum = "";
        let resDate = "";
        let resExpiry = "";
        let resFrom = "";
        let resTo = "";
        let resPrefix = "";

        let prefix = "";
        if (docNumber.includes('-')) {
          prefix = docNumber.split('-')[0].trim().toUpperCase();
        }
        let docTypeResolution = invRec.getString("pos_shift_id") ? "POS" : (isSupportDoc ? "DS" : "FV");

        try {
          const registerId = invRec.getString("pos_shift_id") ? ($app.findRecordById("pos_shifts", invRec.getString("pos_shift_id")).getString("pos_register_id") || "") : "";
          let filter = "document_type=\"" + docTypeResolution + "\" && active=true";
          let resList = [];
          if (registerId && docTypeResolution === "POS") {
            resList = $app.findRecordsByFilter("dian_resolutions", filter + " && pos_register_id=\"" + registerId + "\"");
          }
          if (!resList.length) {
            let fallbackFilter = filter;
            if (docTypeResolution === "POS") {
              fallbackFilter += " && pos_register_id=\"\"";
            }
            if (prefix) {
              fallbackFilter += " && prefix=\"" + prefix + "\"";
            }
            resList = $app.findRecordsByFilter("dian_resolutions", fallbackFilter);
          }
          if (!resList.length) {
            resList = $app.findRecordsByFilter("dian_resolutions", "document_type=\"" + docTypeResolution + "\" && active=true");
          }
          if (resList.length) {
            const parts = docNumber.split('-');
            const invNum = parseInt(parts[parts.length - 1], 10) || 0;
            let resolution = resList.find(r => invNum >= r.getInt("number_from") && invNum <= r.getInt("number_to"));
            if (!resolution) {
              resolution = resList.find(r => r.getBool("active")) || resList[0];
            }
            if (resolution) {
              resName = resolution.getString("name") || docTitle;
              resDesc = resolution.getString("description") || "";
              resNum = resolution.getString("resolution_number") || "";
              resDate = resolution.getString("resolution_date") ? resolution.getString("resolution_date").slice(0, 10) : "";
              resExpiry = resolution.getString("expiration_date") ? resolution.getString("expiration_date").slice(0, 10) : "";
              resFrom = resolution.getInt("number_from") || "";
              resTo = resolution.getInt("number_to") || "";
              resPrefix = resolution.getString("prefix") || "";
            }
          }
        } catch (_) { }

        const defaultFooter = "Esta factura es un título valor según art. 774 del C.C. Factura generada por Software GRAVY / Autoriza Julian Espinosa Arrubla / NIT. 1130636393-2 / Cali - Colombia.";
        const tenantFooterText = getSetting(isSupportDoc ? "doc_soporte_footer_text" : "invoice_footer_text", "") || defaultFooter;
        const tenantHeaderText = getSetting("invoice_header_text", "");

        invoiceData = {
          docId: docNumber,
          docType: txTypeCode || (docTypeCode === "20" ? "POS" : "FV"),
          isPOS: (docTypeCode === "20" || txTypeCode === "POS" || !!invRec.getString("pos_shift_id")),
          specialOp: parsedSpecialOp,
          discountAmount: invRec.getFloat("discount_amount") || 0,
          cleanNotes: rawNotesStr.replace(/\[DIAN_SPECIAL_OP:.*?\]\s*/g, '').replace(/\[POS_TAX_META:.*?\]\s*/g, '').trim(),
          footerText: tenantFooterText,
          headerText: tenantHeaderText,
          issueDate: tx.getString("date"),
          issueTime: issueTime,
          certificationDate: docRecord.getString("sent_at") || "",
          cufe: docRecord.getString("cufe") || "N/A",
          payableAmount: totalVal,
          supplierName: companyName,
          supplierNit: companyNitRaw,
          supplierTaxRegime: supplierTaxRegime,
          supplierAddress: supplierAddress,
          supplierPhone: supplierPhone,
          supplierEmail: supplierEmail,
          customerName: customerName,
          customerNit: customerNit,
          customerAddress: customerAddress,
          customerPhone: customerPhone,
          customerEmail: customerEmail,
          lines: linesData,
          companyLogo: getSetting("company_logo", ""),
          cajero: cajeroName,
          caja: cajaName,
          turno: turnoName,
          einvoiceMethod: einvoiceMethod,
          softwareName: getSetting("software_manufacturer_name", "GRAVY POS"),
          softwareManufacturerCompany: getSetting("software_manufacturer_company", "JULIAN ESPINOSA ARRUBLA"),
          softwareManufacturerNit: getSetting("software_manufacturer_nit", "1130636393-2"),
          paymentForm: invRec.getString("payment_form") || "1",
          paymentDianCode: invRec.getString("payment_dian_code") || "10",
          paymentMethod: invRec.getString("payment_method") || "EFECTIVO",
          received: 0,
          change: 0,
          resolutionName: resName,
          resolutionDesc: resDesc,
          resolutionNumber: resNum,
          resolutionDate: resDate,
          resolutionExpiry: resExpiry,
          resolutionRangeFrom: resFrom,
          resolutionRangeTo: resTo,
          resolutionPrefix: resPrefix
        };
      }
    } catch (errData) {
      console.warn("[GRAVY HOOK] Error al preparar structured invoiceData:", errData);
    }

    try {
      syncSmtpSettings();
    } catch (e) {
      console.warn("[GRAVY] Error syncing SMTP settings:", e);
    }

    let zipPath = "";
    const zipBasenameForEmail = docRecord.getString("zip_filename") || docNumber;
    try {
      const zipRes = $http.send({
        url: "http://127.0.0.1:8088/api/dian/generate-zip-file",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ xmlContent: xmlContent, filename: zipBasenameForEmail, invoiceData: invoiceData })
      });
      if (zipRes.statusCode === 200) {
        const zipData = JSON.parse(zipRes.raw);
        if (zipData.success) {
          zipPath = zipData.zipPath;
        }
      }
    } catch (err) {
      console.error("[GRAVY HOOK] Error al generar ZIP en el orquestador:", err);
    }

    const fromAddr = getSetting("smtp_sender_address", "") || getSetting("smtp_username", "") || companyEmail;
    const fromName = getSetting("smtp_sender_name", "") || companyName;

    const cufeLabel = (isSupportDoc || isSupportDocAdjustment || docTypeCode === '02' || docTypeCode === '03' || docTypeCode === '20' || docTypeCode === '91' || docTypeCode === '92') ? "CUDE" : "CUFE";
    const cufeValue = docRecord.getString("cufe") || 'N/A';
    const recipientName = sanitizeName(customer ? customer.getString("name") : (isSupportDoc ? "Proveedor / Contratista" : "Consumidor Final"));

    const message = new MailerMessage({
      from: {
        address: fromAddr,
        name: fromName
      },
      to: emailList.map(addr => ({ address: addr })),
      subject: emailSubject,
      html: `
        <div style="font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F8FAFC; padding: 40px 20px; color: #1E293B; max-width: 600px; margin: 0 auto; border-radius: 16px;">
          <div style="text-align: center; margin-bottom: 24px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin: 0 auto;">
              <tr>
                <td align="center" style="vertical-align: middle;">
                  <img src="cid:gravy-logo.png" alt="GRAVY" width="48" height="48" style="height: 48px; width: 48px; display: block; margin: 0 auto; border: 0; outline: none; border-radius: 10px; font-family: 'Plus Jakarta Sans', -apple-system, sans-serif; font-weight: 800; color: #7C3AED; font-size: 18px;" />
                </td>
              </tr>
            </table>
          </div>
          <div style="background-color: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 16px; padding: 32px; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);">
            <div style="text-align: center; margin-bottom: 24px;">
              <span style="background-color: ${badgeBg}; color: ${badgeColor}; padding: 6px 16px; border-radius: 9999px; font-size: 12px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">
                ${badgeText}
              </span>
            </div>
            
            <h2 style="color: #0F172A; font-size: 22px; font-weight: 800; text-align: center; margin-top: 12px; margin-bottom: 8px;">
              ¡Su ${docTitle} está disponible!
            </h2>
            <p style="text-align: center; color: #64748B; font-size: 14px; margin-top: 0; margin-bottom: 28px;">
              Emitido por <strong>${companyName}</strong>
            </p>
            
            <div style="background-color: #F8FAFC; border-radius: 12px; padding: 20px; border: 1px solid #F1F5F9; margin-bottom: 28px;">
              <p style="font-size: 14px; margin: 0 0 12px 0; color: #475569;">
                Estimado(a) ${recipientLabel} <strong>${recipientName}</strong>,
              </p>
              <p style="font-size: 14px; margin: 0; line-height: 1.6; color: #475569;">
                Adjunto en este correo encontrará el archivo comprimido <strong>ZIP</strong> que contiene el XML firmado con validación DIAN y la representación gráfica en formato PDF correspondientes a: <strong>${docTitle} No. ${docNumber}</strong>.
              </p>
            </div>
            
            <h3 style="color: #0F172A; font-size: 14px; font-weight: 700; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.05em;">
              Detalles del Documento
            </h3>
            
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 28px;">
              <tr>
                <td style="padding: 10px 0; color: #64748B; border-bottom: 1px solid #F1F5F9;">Número de Documento:</td>
                <td style="padding: 10px 0; text-align: right; font-weight: 700; color: #0F172A; border-bottom: 1px solid #F1F5F9;">${docNumber}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748B; border-bottom: 1px solid #F1F5F9;">Fecha de Emisión:</td>
                <td style="padding: 10px 0; text-align: right; font-weight: 600; color: #0F172A; border-bottom: 1px solid #F1F5F9;">${tx.getString("date")}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748B; border-bottom: 1px solid #F1F5F9;">Monto Total:</td>
                <td style="padding: 10px 0; text-align: right; font-size: 16px; font-weight: 800; color: #0284C7; border-bottom: 1px solid #F1F5F9;">${fmtTotal}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748B; vertical-align: top;">${cufeLabel}:</td>
                <td style="padding: 10px 0; text-align: right; font-family: monospace; font-size: 11px; word-break: break-all; color: #475569; max-width: 200px;">
                  ${cufeValue}
                </td>
              </tr>
            </table>
            
            <div style="text-align: center; margin-top: 20px;">
              <p style="font-size: 13px; color: #94A3B8; margin: 0;">
                Gracias por su preferencia y confianza.
              </p>
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 24px; padding: 0 16px;">
            <p style="font-size: 11px; color: #94A3B8; line-height: 1.5; margin: 0;">
              ${integrationComment}
            </p>
            <p style="font-size: 10px; color: #CBD5E1; margin-top: 12px; margin-bottom: 0;">
              Este es un mensaje automático generado por GRAVY. Por favor no responda a este correo.
            </p>
          </div>
        </div>
      `,
    });

    const attachments = {};
    if (zipPath) {
      try {
        const zipFile = $filesystem.fileFromPath(zipPath);
        attachments[`${zipBasenameForEmail}.zip`] = zipFile.reader.open();
      } catch (zipErr) {
        console.error("[GRAVY HOOK] No se pudo abrir el archivo ZIP generado:", zipErr);
        const xmlFile = $filesystem.fileFromBytes(xmlContent, `${zipBasenameForEmail}.xml`);
        attachments[`${zipBasenameForEmail}.xml`] = xmlFile.reader.open();
      }
    } else {
      const xmlFile = $filesystem.fileFromBytes(xmlContent, `${zipBasenameForEmail}.xml`);
      attachments[`${zipBasenameForEmail}.xml`] = xmlFile.reader.open();
    }

    message.attachments = attachments;

    const inlineAttachments = {};
    const cleanHooks = String(typeof __hooks !== "undefined" ? __hooks : "").replace(/\\/g, "/");
    const candidateLogoPaths = [
      cleanHooks + "/assets/gravy-logo.png",
      cleanHooks + "/../../../pb_public/assets/gravy-logo-email.png",
      cleanHooks + "/../../../pb_public/assets/gravy-logo.png",
      cleanHooks + "/../../pb_public/assets/gravy-logo.png",
      cleanHooks + "/../pb_public/assets/gravy-logo.png",
      "C:/Users/JULIAN/Desktop/GravyLocalTABS/pb_public/assets/gravy-logo-email.png",
      "C:/Users/JULIAN/Desktop/GravyLocalTABS/pb_public/assets/gravy-logo.png",
      "pb_public/assets/gravy-logo.png"
    ];

    for (let i = 0; i < candidateLogoPaths.length; i++) {
      try {
        const logoFile = $filesystem.fileFromPath(candidateLogoPaths[i]);
        if (logoFile && logoFile.size > 0) {
          inlineAttachments["gravy-logo.png"] = logoFile.reader.open();
          console.log("[GRAVY HOOK] Logo inline embebido con éxito desde:", candidateLogoPaths[i]);
          break;
        }
      } catch (_) { }
    }

    if (Object.keys(inlineAttachments).length > 0) {
      message.inlineAttachments = inlineAttachments;
    }

    $app.newMailClient().send(message);
    const sentToStr = emailList.join(", ");
    console.log("[GRAVY HOOK] Correo enviado exitosamente a:", sentToStr);

    if (docRecord) {
      try {
        const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 19);
        $app.db().newQuery(
          "UPDATE einvoice_docs SET email_sent = 1, email_sent_to = {:to}, email_sent_at = {:now}, email_status = 'sent', email_last_error = '' WHERE id = {:id}"
        ).bind({
          to: sentToStr,
          now: nowStr,
          id: docRecord.id
        }).execute();
      } catch (saveErr) {
        console.warn("[GRAVY HOOK] Advertencia al persistir email_sent en einvoice_docs:", saveErr);
      }
    }

    return {
      success: true,
      recipients: sentToStr,
      docNumber: docNumber
    };
  } catch (err) {
    const errMsg = String(err && err.message ? err.message : err || "Error desconocido al enviar correo");
    const docNumLog = docRecord ? (docRecord.getString("document_number") || txId) : txId;
    console.error(`[GRAVY-ALERT][EMAIL-FAILED] doc=${docNumLog} txId=${txId} error=${errMsg}`);
    if (docRecord) {
      try {
        $app.db().newQuery(
          "UPDATE einvoice_docs SET email_status = 'failed', email_last_error = {:err} WHERE id = {:id}"
        ).bind({
          err: errMsg.slice(0, 250),
          id: docRecord.id
        }).execute();
      } catch (_) {}
    }
    throw err;
  }
}


function formatNumeroALetras(num) {
  const tempNum = parseFloat(String(num || 0)).toFixed(2).split('.');
  const entero = parseInt(tempNum[0], 10);
  const centavos = tempNum[1];
  if (entero === 0) return 'CERO PESOS M/CTE CON ' + centavos + '/100';

  function letras(n) {
    if (n < 10) return ['', 'Un', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve'][n];
    if (n < 20) return ['Diez', 'Once', 'Doce', 'Trece', 'Catorce', 'Quince', 'Dieciséis', 'Diecisiete', 'Dieciocho', 'Diecinueve'][n - 10];
    if (n < 30) return n === 20 ? 'Veinte' : 'Veinti' + letras(n - 20).toLowerCase();
    if (n < 100) {
      const u = n % 10;
      const d = Math.floor(n / 10);
      const decenas = ['', '', '', 'Treinta', 'Cuarenta', 'Cincuenta', 'Sesenta', 'Setenta', 'Ochenta', 'Noventa'];
      return decenas[d] + (u > 0 ? ' y ' + letras(u).toLowerCase() : '');
    }
    if (n < 1000) {
      const d_u = n % 100;
      const c = Math.floor(n / 100);
      const centenas = ['', 'Cien', 'Doscientos', 'Trescientos', 'Cuatrocientos', 'Quinientos', 'Seiscientos', 'Setecientos', 'Ochocientos', 'Novecientos'];
      if (n === 100) return 'Cien';
      if (c === 1) return 'Ciento ' + letras(d_u).toLowerCase();
      return centenas[c] + (d_u > 0 ? ' ' + letras(d_u).toLowerCase() : '');
    }
    if (n < 1000000) {
      const mil = Math.floor(n / 1000);
      const resto = n % 1000;
      const t = mil === 1 ? 'Mil' : letras(mil) + ' mil';
      return t + (resto > 0 ? ' ' + letras(resto).toLowerCase() : '');
    }
    if (n < 1000000000) {
      const millon = Math.floor(n / 1000000);
      const resto = n % 1000000;
      const t = millon === 1 ? 'Un millón' : letras(millon) + ' millones';
      return t + (resto > 0 ? ' ' + letras(resto).toLowerCase() : '');
    }
    return String(n);
  }

  return (letras(entero) + ' PESOS M/CTE CON ' + centavos + '/100').toUpperCase();
}

function buildNominaPayrollPayload(rec) {
  const prefijo = rec.getString("prefijo") || "NOM";
  const consecutivo = rec.getInt("consecutivo") || 1;
  const docNumber = `${prefijo}-${consecutivo}`;
  const cune = rec.getString("cufe") || "—";
  const xmlGenerado = rec.getString("xml_generado") || "";
  const totalDevengos = rec.getFloat("total_devengos") || 0;
  const totalDeducciones = rec.getFloat("total_deducciones") || 0;
  const totalNeto = rec.getFloat("total_neto") || (totalDevengos - totalDeducciones);

  let emp = null;
  const empId = rec.getString("employee_id");
  if (empId) {
    try { emp = $app.findRecordById("third_parties", empId); } catch (_) { }
    if (!emp) {
      try { emp = $app.findRecordById("employees", empId); } catch (_) { }
    }
  }

  let empRule = {};
  if (emp) {
    try {
      const parts = $app.findRecordsByFilter("settings", "key ~ 'payroll_accounting_config_v1_employee_rules'");
      if (parts && parts.length > 0) {
        let allRulesJson = "";
        parts.forEach((p) => { allRulesJson += (p.getString("value") || ""); });
        const parsedRules = JSON.parse(allRulesJson);
        const found = parsedRules.find((r) => r.employee_id === emp.id);
        if (found) empRule = found;
      }
    } catch (_) { }
  }

  const formatPaymentMethod = function (m) {
    const str = String(m || '').trim();
    const code = (str.match(/\d+/) || [str])[0];
    const methods = {
      '10': '10 - Efectivo',
      '42': '42 - Consignación Bancaria',
      '30': '30 - Transferencia ACH',
      '47': '47 - Transferencia Débito Bancaria',
      '20': '20 - Cheque',
      '48': '48 - Tarjeta Crédito',
      '49': '49 - Tarjeta Débito',
      '1': '01 - Instrumento no definido'
    };
    if (methods[code]) return methods[code];
    if (str.length > 3) return str;
    return str ? (str + ' - Transferencia Bancaria') : '42 - Consignación Bancaria';
  };

  const resolveThirdName = (id) => {
    if (!id) return "";
    try {
      const t = $app.findRecordById("third_parties", id);
      return t ? (t.getString("name") || t.getString("commercial_name") || "") : "";
    } catch (_) {
      return "";
    }
  };

  const epsName = resolveThirdName(empRule.tercero_salud_id);
  const afpName = resolveThirdName(empRule.tercero_pension_id);
  const arlName = resolveThirdName(empRule.tercero_arl_id);
  const cajaName = resolveThirdName(empRule.tercero_caja_id);

  const arlRates = { 1: "0.522%", 2: "1.044%", 3: "2.436%", 4: "4.350%", 5: "6.960%" };
  const arlRiskLevel = empRule.arl_risk_level || 1;
  const arlRate = arlRates[arlRiskLevel] || "0.522%";

  let empName = "";
  let empDoc = "";
  let empAddress = "";
  let empCityDept = "";
  let empPhone = "";
  let empEmail = "";

  if (emp) {
    const fName = (emp.getString("first_name") || "").trim();
    const lName = (emp.getString("last_name") || "").trim();
    empName = (fName && lName) ? `${fName} ${lName}` : (emp.getString("name") || emp.getString("commercial_name") || "Colaborador");
    empDoc = emp.getString("doc_number") || "";
    empAddress = emp.getString("address") || "";
    const city = emp.getString("city") || "";
    const dept = emp.getString("department") || "";
    empCityDept = (city && dept) ? `${city}, ${dept}` : (city || dept || "");
    empPhone = emp.getString("phone") || emp.getString("phone2") || emp.getString("contact_phone") || "";
    empEmail = emp.getString("email") || emp.getString("email2") || "";
  }

  if (!empName) {
    const mPName = (xmlGenerado.match(/PrimerNombre="([^"]*)"/i) || [])[1] || "";
    const mSName = (xmlGenerado.match(/SegundoNombre="([^"]*)"/i) || [])[1] || "";
    const mPApellido = (xmlGenerado.match(/PrimerApellido="([^"]*)"/i) || [])[1] || "";
    const mSApellido = (xmlGenerado.match(/SegundoApellido="([^"]*)"/i) || [])[1] || "";
    const full = [mPName, mSName, mPApellido, mSApellido].filter(Boolean).join(" ");
    empName = full || "Colaborador";
  }
  if (!empDoc) {
    empDoc = (xmlGenerado.match(/NumeroDocumento="([^"]*)"/i) || [])[1] || "";
  }
  if (!empAddress) {
    empAddress = (xmlGenerado.match(/LugarTrabajoDireccion="([^"]*)"/i) || [])[1] || "";
  }

  const fIngreso = empRule.start_date || (xmlGenerado.match(/FechaIngreso="([^"]*)"/i) || [])[1] || (emp ? (emp.getString("date_hired") || emp.getString("hire_date")) : "") || "";

  let fRetiro = empRule.end_date || empRule.retirement_date || (xmlGenerado.match(/FechaRetiro="([^"]*)"/i) || [])[1] || "";
  if (!fRetiro && emp) {
    try {
      const sett = $app.findFirstRecordByFilter("payroll_settlements", "employee_id = '" + emp.id + "'");
      if (sett) {
        fRetiro = sett.getString("settlement_date") || "";
      }
    } catch (_) { }
  }

  const cargo = empRule.position || (emp ? (emp.getString("cargo") || emp.getString("notes") || "") : "") || "Colaborador";

  let predNumber = "";
  let predCune = "";
  let predDate = "";
  let payrollType = "";
  if (xmlGenerado.trim().startsWith('{')) {
    try {
      const jx = JSON.parse(xmlGenerado);
      payrollType = jx.payroll_type || "";
      const p = jx.deleting_predecessor || jx.replacing_predecessor || jx.relevant_predecessor;
      if (p) {
        predNumber = p.number || p.document_number || "";
        predCune = p.cune || "";
        predDate = p.generation_date || "";
      }
    } catch (_) {}
  }

  const recAno = rec.getInt("ano") || 2026;
  const recMes = rec.getInt("mes") || 9;
  const recMesStr = String(recMes).padStart(2, "0");

  return {
    companyName: getSetting("company_name", "DOMESTIKO SAS"),
    companyNit: getSetting("company_nit", "901428834"),
    companyAddress: getSetting("company_address", ""),
    empName: empName,
    empDoc: empDoc,
    empAddress: empAddress,
    empCityDept: empCityDept,
    empPhone: empPhone,
    empEmail: empEmail,
    cargo: cargo,
    costCenter: emp ? (emp.getString("cost_center") || "General / Colaboradores") : "General / Colaboradores",
    basicSalary: empRule.basic_salary || (emp ? emp.getFloat("salary_base") : 0) || totalDevengos || 0,
    bankName: emp ? (emp.getString("bank_name") || "") : "",
    bankAccountType: emp ? (emp.getString("bank_account_type") || "Ahorros") : "Ahorros",
    bankAccount: emp ? (emp.getString("bank_account") || "") : "",
    dateHired: fIngreso,
    startDate: fIngreso,
    fIngreso: fIngreso,
    dateEnd: fRetiro,
    retirementDate: fRetiro,
    paymentMethod: formatPaymentMethod(emp ? emp.getString("payment_method") : "42"),
    healthEntity: epsName || (emp ? emp.getString("eps") : "") || "No asignada",
    pensionEntity: afpName || (empRule.is_pensioner ? "Pensionado (Exento)" : (emp ? emp.getString("afp") : "")) || "No asignada",
    arlEntity: arlName ? `${arlName} - Riesgo ${arlRiskLevel} (${arlRate})` : ((emp ? emp.getString("arl") : "") || "No asignada"),
    cajaEntity: cajaName || (emp ? emp.getString("caja_compensacion") : "") || "No asignada",
    fechasPago: rec.getString("fecha_envio")?.slice(0, 10) || `${recAno}-${recMesStr}-30`,
    issueDate: rec.getString("fecha_envio") || new Date().toISOString().replace('T', ' ').slice(0, 19),
    cune: cune,
    totalDevengos: totalDevengos,
    totalDeducciones: totalDeducciones,
    totalNeto: totalNeto,
    valorEnLetras: formatNumeroALetras(totalNeto),
    ano: recAno,
    mes: recMes,
    settlementStartDate: `${recAno}-${recMesStr}-01`,
    settlementEndDate: `${recAno}-${recMesStr}-30`,
    predecessorNumber: predNumber,
    predecessorCune: predCune,
    predecessorDate: predDate,
    payrollType: payrollType
  };
}

module.exports = {
  sanitizeName,
  getSetting,
  syncSmtpSettings,
  sendInvoiceEmailHelper,
  formatNumeroALetras,
  buildNominaPayrollPayload
};

