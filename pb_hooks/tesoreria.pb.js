/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — tesoreria.pb.js
 * Motor transaccional y contable de Tesorería (Recibos de Caja RC y Comprobantes de Egreso CE).
 * Garantiza integridad contable, partida doble estricta y atomicidad de registro.
 */

onRecordCreateRequest((e) => {
  const rec = e.record;
  if (!rec) return e.next();
  
  const colName = String(rec.collection().name);
  if (colName !== 'transactions') return e.next();

  // Asegurar que user_id quede asignado al usuario autenticado si no fue provisto
  try {
    if (!rec.get('user_id')) {
      const authRecord = e.auth || (typeof $apis !== "undefined" ? $apis.requestInfo(e).authRecord : null);
      if (authRecord && authRecord.id) {
        rec.set('user_id', authRecord.id);
      }
    }
  } catch (_) {}
  
  const txTypeId = rec.get('tx_type_id');
  if (!txTypeId) return e.next();
  
  let txType = '';
  try {
    const txTypeRec = $app.findRecordById("transaction_types", txTypeId);
    txType = String(txTypeRec.get("code") || "").toUpperCase();
    if (!txType) {
      const prefix = String(txTypeRec.get("prefix") || "").toUpperCase();
      if (prefix.indexOf('RC') === 0) txType = 'RC';
      else if (prefix.indexOf('CE') === 0) txType = 'CE';
    }
  } catch(_) {}

  const modo = String(rec.get('teso_mode') || 'auto');
  let paramsStr = rec.get('teso_params');
  let isCruceContable = false;
  if (paramsStr) {
    try {
      const pTest = JSON.parse(String(paramsStr));
      if (pTest.cruzar_anticipos || pTest.ph_property_id || pTest.is_cruce_anticipo) {
        isCruceContable = true;
      }
    } catch(_) {}
  }

  if (txType !== 'RC' && txType !== 'CE' && !isCruceContable) return e.next();
  if (isCruceContable && txType !== 'CE') txType = 'RC';

  if (!paramsStr) {
    throw new BadRequestError("Operación denegada: Faltan los parámetros de tesorería (teso_params) requeridos para generar el comprobante contable.");
  }

  let params = {};
  try {
    params = JSON.parse(String(paramsStr));
  } catch(err) {
    throw new BadRequestError("Parámetros de tesorería corruptos o formato JSON inválido.");
  }

  // ─── Validaciones Previas Esenciales ─────────────────────────────────────
  const third_party_id = String(params.third_party_id || rec.get('third_party_id') || '').trim();
  if (!third_party_id) {
    throw new BadRequestError("Debe seleccionar un tercero o beneficiario válido para la transacción.");
  }

  const isRC = txType === 'RC';
  const propertyId = params.ph_property_id || null;
  const rawAmount = Number(params.amount || 0);
  // Regla contable estricta PH / Tesorería:
  // En recaudos bancarios o de tesorería (RC con monto real > 0), el recibo de caja
  // procesa ÚNICAMENTE el dinero físico/bancario recibido contra las partidas pendientes (facturas).
  // NUNCA debe auto-cruzar anticipos o saldos a favor preexistentes (los anticipos preexistentes
  // se liquidan/cruzan exclusivamente en la facturación o mediante comprobante explícito de cruce contable).
  const isCrucePuro = params.is_cruce_anticipo === true || (rawAmount <= 0.001 && params.cruzar_anticipos === true);
  const cruzarAnticipos = isCrucePuro || (params.cruzar_anticipos === true);
  let branch_id = rec.get("branch_id") || null;
  if (!branch_id) {
    try {
      const authRecord = e.auth || (typeof $apis !== "undefined" ? $apis.requestInfo(e).authRecord : null);
      const defBranch = authRecord && typeof authRecord.getString === "function"
        ? String(authRecord.getString("default_branch_id") || "").trim()
        : "";
      if (/^[a-z0-9]{15}$/.test(defBranch)) {
        branch_id = defBranch;
        rec.set("branch_id", defBranch);
      }
    } catch (_) {}
  }
  const cost_center_id = params.cost_center_id || null;

  // ─── Cache y utilidades de cuentas contables ──────────────────────────────
  const accountsCache = {};
  function getAccountRecord(accId) {
    if (!accId) return null;
    if (accountsCache[accId]) return accountsCache[accId];
    try {
      const a = $app.findRecordById("accounts", accId);
      accountsCache[accId] = a;
      return a;
    } catch(_) {
      return null;
    }
  }

  function accountManejaCruce(accId) {
    const a = getAccountRecord(accId);
    if (!a) return false;
    return !!(a.getBool("maneja_cruce") || a.get("maneja_cruce") === true || a.get("maneja_cruce") === 1);
  }

  // ─── Cuenta de anticipos (RC -> 28 / CE -> 1330) ──────────────────────────
  function getAnticipoAccountId(txType) {
    try {
      const tesoRulesRec = $app.findFirstRecordByFilter('settings', 'key="treasury_rules"');
      if (tesoRulesRec) {
        const cfg = JSON.parse(tesoRulesRec.get('value') || '{}');
        if (txType === 'CE' && cfg.anticipo_proveedor_account_id) return cfg.anticipo_proveedor_account_id;
        if (txType === 'RC' && cfg.anticipo_cliente_account_id) return cfg.anticipo_cliente_account_id;
      }
    } catch(_) {}

    try {
      const cfgRec = $app.findFirstRecordByFilter('settings', 'key="ph_config_v1"');
      if (cfgRec) {
        const cfg = JSON.parse(cfgRec.get('value') || '{}');
        if (txType === 'CE' && cfg.anticipo_proveedor_account_id) return cfg.anticipo_proveedor_account_id;
        if (txType === 'RC' && cfg.anticipo_account_id) return cfg.anticipo_account_id;
      }
    } catch(_) {}

    try {
      if (txType === 'CE') {
        const acc = $app.findFirstRecordByFilter('accounts', 'code ~ "133005%" || code = "133005" || code ~ "1330%" || code = "1330"');
        if (acc) return acc.id;
      } else {
        const acc = $app.findFirstRecordByFilter('accounts', 'code ~ "280505%" || code ~ "2805%" || code = "2805" || code ~ "28%"');
        if (acc) return acc.id;
      }
    } catch(_) {}
    return null;
  }

  let phConfig = {};
  try {
    const cfgRec = $app.findFirstRecordByFilter('settings', 'key="ph_config_v1"');
    if (cfgRec) {
      phConfig = JSON.parse(cfgRec.get('value') || '{}');
    }
  } catch(_) {}
  const metodoSaldosFavor = phConfig.metodo_saldos_favor || 'CARTERA_DIRECTA';

  const anticipoAccountId = getAnticipoAccountId(txType);
  const anticipoRef = propertyId ? `ANT-${propertyId}` : `ANT-${third_party_id}`;

  // ─── Obtener partidas abiertas reales ────────────────────────────────────
  function getOpenItems(thirdPartyId, propId, type, cruzarAnt) {
    const isRec = type === 'RC';
    const antAccId = getAnticipoAccountId(type);
    const antRef = propId ? `ANT-${propId}` : `ANT-${thirdPartyId}`;

    let lines = [];
    try {
      let filter = `third_party_id = '${thirdPartyId}'`;
      if (propId) {
        filter += ` || cross_doc_ref = '${antRef}' || cross_doc_ref ~ 'ANTICIPO-%-${propId}' || cross_doc_ref ~ 'ANT-${propId}'`;
      }
      lines = $app.findRecordsByFilter("tx_lines", filter, "", 10000, 0) || [];
    } catch(_) {
      lines = $app.findRecordsByFilter("tx_lines", `third_party_id = '${thirdPartyId}'`, "", 10000, 0) || [];
    }

    let allowedRefs = null;
    let blockedRefs = null;

    if (propId) {
      allowedRefs = {};
      const invoices = $app.findRecordsByFilter("ph_invoices", `property_id = '${propId}' && status != 'voided'`, "", 10000, 0) || [];
      for (const inv of invoices) allowedRefs[inv.get("number")] = true;
      if (cruzarAnt) allowedRefs[antRef] = true;
    } else {
      // En modo comercial, permitir cruce de facturas del tercero
      allowedRefs = {};
      try {
        const commInvoices = $app.findRecordsByFilter("invoices", `customer_id = '${thirdPartyId}' && status != 'voided'`, "", 10000, 0) || [];
        for (const inv of commInvoices) allowedRefs[inv.get("number")] = true;
      } catch(_) {}

      blockedRefs = {};
      try {
        const props = $app.findRecordsByFilter("ph_properties", `owner_id = '${thirdPartyId}'`, "", 1000, 0) || [];
        if (props.length > 0) {
          const propIds = {};
          for (const p of props) propIds[p.id] = true;
          const phInvoices = $app.findRecordsByFilter("ph_invoices", `status != 'voided'`, "", 10000, 0) || [];
          for (const inv of phInvoices) {
            if (propIds[inv.get("property_id")]) blockedRefs[inv.get("number")] = true;
          }
          for (const p of props) blockedRefs[`ANT-${p.id}`] = true;
        }
      } catch(_) {}
    }

    const txCache = {};
    function getTxRecord(txId) {
      if (!txId) return null;
      if (txCache.hasOwnProperty(txId)) return txCache[txId];
      try {
        const tx = $app.findRecordById("transactions", txId);
        txCache[txId] = tx || null;
      } catch (_) {
        txCache[txId] = null;
      }
      return txCache[txId];
    }

    const docsMap = {};
    for (const line of lines) {
      try {
        const lineAccountId = line.get("account_id");
        let ref = String(line.get("cross_doc_ref") || "").trim();

        let code = '';
        const acct = getAccountRecord(lineAccountId);
        if (acct) code = String(acct.get("code") || "");

        let esCuentaCruce = false;
        let esCuentaAnticipo = false;

        if (isRec) {
          esCuentaCruce = code.indexOf('13') === 0 && code.indexOf('1330') !== 0;
          esCuentaAnticipo = code.indexOf('28') === 0 || ref === antRef || ref.indexOf('ANT-') === 0 || ref.indexOf('ANTICIPO-') === 0 || (antAccId && lineAccountId === antAccId);
        } else {
          esCuentaCruce = code.indexOf('21') === 0 || code.indexOf('22') === 0 || code.indexOf('23') === 0 || code.indexOf('25') === 0;
          esCuentaAnticipo = code.indexOf('1330') === 0 || ref === antRef || (antAccId && lineAccountId === antAccId);
        }

        // Si es cuenta de anticipo (28 / 1330) y no trae referencia, asignar la canónica antRef
        if (esCuentaAnticipo && !ref) {
          ref = antRef;
        }

        if (!ref) continue;
        if (!cruzarAnt && esCuentaAnticipo) continue;
        if (!esCuentaCruce && !esCuentaAnticipo) continue;

        const possibleBase = ref.lastIndexOf('-') > 0 ? ref.substring(0, ref.lastIndexOf('-')) : ref;
        const inAllowed = allowedRefs && (allowedRefs[ref] || allowedRefs[possibleBase]);
        const inBlocked = blockedRefs && (blockedRefs[ref] || blockedRefs[possibleBase]);
        const isAntRefForProp = ref === antRef || (propId && (ref.indexOf(propId) !== -1 || ref.indexOf('ANT-') === 0 || ref.indexOf('ANTICIPO-') === 0));

        if (propId && !inAllowed && !esCuentaAnticipo && !isAntRefForProp) continue;
        if (!propId && inBlocked && !esCuentaAnticipo) continue;

        let txDate = "";
        const tx = getTxRecord(line.get("tx_id"));
        if (tx) {
          const txStatus = String(tx.get("status") || "").toLowerCase();
          if (txStatus === "voided" || txStatus === "draft") continue;
          txDate = String(tx.get("date") || "").slice(0, 10);
        }

        const lineDueDate = String(line.get("due_date") || "").slice(0, 10);
        const lineCrossDate = String(line.get("cross_doc_date") || "").slice(0, 10);
        const effectiveDate = lineCrossDate || txDate || "";

        // Agrupar anticipos bajo antRef para consolidar el saldo neto a favor disponible
        const docRefKey = esCuentaAnticipo ? antRef : ref;
        const key = docRefKey + "|" + lineAccountId;
        if (!docsMap[key]) {
          docsMap[key] = {
            key, cross_doc_ref: docRefKey, account_id: lineAccountId, account_code: code,
            isAnticipo: esCuentaAnticipo,
            debit: 0, credit: 0,
            firstDate: effectiveDate,
            dueDate: lineDueDate || effectiveDate
          };
        } else {
          if (effectiveDate && (!docsMap[key].firstDate || effectiveDate < docsMap[key].firstDate)) {
            docsMap[key].firstDate = effectiveDate;
          }
          if (lineDueDate && (!docsMap[key].dueDate || lineDueDate < docsMap[key].dueDate)) {
            docsMap[key].dueDate = lineDueDate;
          }
        }
        docsMap[key].debit  += Number(line.get("debit")  || 0);
        docsMap[key].credit += Number(line.get("credit") || 0);
      } catch(_) {}
    }

    const validItems = [];
    for (const key in docsMap) {
      const d = docsMap[key];
      let netOpen = 0;
      if (d.isAnticipo) {
        netOpen = isRec ? (d.credit - d.debit) : (d.debit - d.credit);
        if (netOpen > 0.01) {
          d.saldo = netOpen;
          d.isReceivable = false;
          validItems.push(d);
        }
      } else {
        netOpen = isRec ? (d.debit - d.credit) : (d.credit - d.debit);
        if (netOpen < -0.01) {
          // Saldo a favor / Nota Crédito (Crédito > Débito) en cuenta de cartera 13
          d.saldo = Math.abs(netOpen);
          d.isReceivable = false;
          d.isCreditDoc = true;
          d.isAnticipo = false;
          validItems.push(d);
        } else if (netOpen > 0.01) {
          d.saldo = netOpen;
          d.isReceivable = true;
          d.isCreditDoc = false;
          d.isAnticipo = false;
          validItems.push(d);
        }
      }
    }
    return validItems;
  }

  // ─── Planificar Asientos en Memoria ───────────────────────────────────────
  const openItems = getOpenItems(third_party_id, propertyId, txType, cruzarAnticipos);
  const amount = Number(params.amount || 0);

  const retFuenteAmt = Number(params.ret_fuente_amount || 0);
  const retFuenteAcc = params.ret_fuente_account_id;
  const retIcaAmt = Number(params.ret_ica_amount || 0);
  const retIcaAcc = params.ret_ica_account_id;
  const descAmt = Number(params.descuento_amount || 0);
  const descAcc = params.descuento_account_id;
  const ajustePesoAmt = Number(params.ajuste_peso_amount || 0);
  const ajustePesoAcc = params.ajuste_peso_account_id;
  const ajustePesoType = params.ajuste_peso_type || 'faltante';

  // El monto total de cartera que esta transacción cubre / cancela:
  // En RC: Si faltante (gasto), el cliente pagó menos en banco, por ende cancela amount + retenciones + desc + faltante
  //        Si sobrante (ingreso), el cliente pagó de más, cancela amount + retenciones + desc - sobrante
  // En CE: Si sobrante (aprovechamiento/ingreso), pagamos menos en banco, por ende cancela amount + retenciones + desc + sobrante
  //        Si faltante (gasto), pagamos de más en banco, cancela amount + retenciones + desc - faltante
  let totalCarteraACancelar = amount + retFuenteAmt + retIcaAmt + descAmt;
  if (ajustePesoAmt > 0.001) {
    if (isRC) {
      totalCarteraACancelar += (ajustePesoType === 'faltante' ? ajustePesoAmt : -ajustePesoAmt);
    } else {
      totalCarteraACancelar += (ajustePesoType === 'sobrante' ? ajustePesoAmt : -ajustePesoAmt);
    }
  }
  totalCarteraACancelar = Math.round(totalCarteraACancelar * 100) / 100;

  let anticipoAbonos = [];
  let cashAbonos = [];
  let nuevoAnticipo = 0;
  let anticipoConsumido = 0;

  if (modo === 'manual') {
    const rawDist = Array.isArray(params.distribucion) ? params.distribucion : [];
    for (const d of rawDist) {
      const m = Number(d.monto || 0);
      if (m > 0.001) {
        const match = openItems.find(i => i.key === d.key || i.cross_doc_ref === d.cross_doc_ref);
        const isNCByRef = String(d.cross_doc_ref || '').trim().toUpperCase().startsWith('NC');
        const isCreditDoc = d.is_credit === true || d.nature === 'CREDITO' || isNCByRef || (match && (match.isCreditDoc || match.saldo < 0 || match.isAnticipo || !match.isReceivable));
        const absSaldo = match ? Math.abs(match.saldo) : m;
        cashAbonos.push({
          key: d.key || (d.cross_doc_ref + '|' + d.account_id),
          cross_doc_ref: d.cross_doc_ref,
          account_id: d.account_id || (match ? match.account_id : null),
          monto: match ? Math.min(m, absSaldo) : m,
          isReceivable: !isCreditDoc,
          isAnticipo: match ? match.isAnticipo : false,
          isCreditDoc: isCreditDoc,
          nature: isCreditDoc ? 'CREDITO' : 'DEBITO',
          description: d.description || (isCreditDoc ? ("Cruce Nota Crédito " + d.cross_doc_ref) : ("Abono a " + d.cross_doc_ref))
        });
      }
    }

    // Si hay ajuste al peso en modo manual, asegurar que los abonos a cartera cuadren con el total a cancelar
    if (ajustePesoAmt > 0.001 && cashAbonos.length > 0) {
      const currentCashSum = cashAbonos.reduce((s, a) => s + (a.isCreditDoc ? -a.monto : a.monto), 0);
      const diffToCover = Math.round((totalCarteraACancelar - currentCashSum) * 100) / 100;
      
      if (Math.abs(diffToCover) > 0.005) {
        let targetAbono = null;
        for (const ab of cashAbonos) {
          if (!ab.isCreditDoc) {
            const match = openItems.find(i => i.cross_doc_ref === ab.cross_doc_ref);
            if (match && Math.abs((match.saldo - ab.monto) - diffToCover) < 0.05) {
              targetAbono = ab;
              break;
            }
          }
        }
        if (!targetAbono) targetAbono = cashAbonos.find(a => !a.isCreditDoc) || cashAbonos[0];
        targetAbono.monto = Math.round((targetAbono.monto + diffToCover) * 100) / 100;
      }
    }
  } else {
    // Modo automático:
    // Si el cliente envió una distribución calculada directamente desde UI
    const clientDist = Array.isArray(params.distribucion) ? params.distribucion.filter(d => Number(d.monto || 0) > 0.01) : [];
    
    if (clientDist.length > 0 && openItems.length === 0) {
      for (const d of clientDist) {
        cashAbonos.push({
          key: d.key,
          cross_doc_ref: d.cross_doc_ref,
          account_id: d.account_id,
          monto: Number(d.monto),
          isReceivable: true,
          isAnticipo: false
        });
      }
      const sumDist = cashAbonos.reduce((s, a) => s + a.monto, 0);
      if (totalCarteraACancelar > sumDist + 0.01) {
        nuevoAnticipo = totalCarteraACancelar - sumDist;
      }
    } else {
      // 1. Separar anticipos disponibles, notas crédito / saldos a favor, y facturas exigibles
      const anticipoItems = cruzarAnticipos ? openItems.filter(i => i.isAnticipo && !i.isReceivable) : [];
      const ncItems       = openItems.filter(i => !i.isAnticipo && (i.isCreditDoc || !i.isReceivable));
      const invoiceItems  = openItems.filter(i => !i.isAnticipo && !i.isCreditDoc && i.isReceivable);
      const rules         = params.reglas || {};

      function isPartidaInteres(item) {
        const ref = String(item.cross_doc_ref || "").toUpperCase();
        if (ref.endsWith("-MORA") || ref.includes("-INT-") || ref.endsWith("-INT") || ref.includes("[MORA]")) return true;
        const code = String(item.account_code || "");
        if (code.startsWith("13459502") || code === "134510" || code.startsWith("134510")) return true;
        if (Array.isArray(rules.cuentasInteres) && rules.cuentasInteres.length > 0 && rules.cuentasInteres.includes(code)) return true;
        try {
          const acct = $app.findRecordById("accounts", item.account_id);
          if (acct) {
            const name = String(acct.get("name") || "").toUpperCase();
            if (name.includes("INTERES") || name.includes("MORA")) return true;
            const acctCode = String(acct.get("code") || "");
            if (Array.isArray(rules.cuentasInteres) && rules.cuentasInteres.includes(acctCode)) return true;
          }
        } catch(_) {}
        return false;
      }

      // Ordenar facturas: 1° Intereses de mora, 2° FIFO por antigüedad
      invoiceItems.sort((a, b) => {
        const aIsInt = isPartidaInteres(a);
        const bIsInt = isPartidaInteres(b);
        if (rules.interesPrioridad !== false) {
          if (aIsInt && !bIsInt) return -1;
          if (!aIsInt && bIsInt) return 1;
        }
        const aDate = a.firstDate || a.dueDate || "";
        const bDate = b.firstDate || b.dueDate || "";
        if (aDate && bDate && aDate !== bDate) return aDate.localeCompare(bDate);
        return String(a.cross_doc_ref || "").localeCompare(String(b.cross_doc_ref || ""));
      });

      // Ordenar notas crédito: FIFO por antigüedad
      ncItems.sort((a, b) => {
        const aDate = a.firstDate || a.dueDate || "";
        const bDate = b.firstDate || b.dueDate || "";
        if (aDate && bDate && aDate !== bDate) return aDate.localeCompare(bDate);
        return String(a.cross_doc_ref || "").localeCompare(String(b.cross_doc_ref || ""));
      });

      const saldosFacturas = invoiceItems.map(i => ({ ...i, saldoRestante: Number(i.saldo || 0) }));

      // A. Cruce automático de Notas Crédito / Saldos a favor contra Facturas (Compensación directa)
      for (const nc of ncItems) {
        let ncRemanente = Number(nc.saldo || 0);
        for (const inv of saldosFacturas) {
          if (ncRemanente <= 0.005) break;
          if (inv.saldoRestante <= 0.005) continue;
          const cruzar = Math.min(ncRemanente, inv.saldoRestante);
          if (cruzar > 0.005) {
            cashAbonos.push({
              key: nc.key,
              cross_doc_ref: nc.cross_doc_ref,
              account_id: nc.account_id,
              monto: cruzar,
              isCreditDoc: true,
              isReceivable: false,
              isAnticipo: false,
              description: isRC ? ("Cruce Nota Crédito " + nc.cross_doc_ref + " contra " + inv.cross_doc_ref) : ("Cruce Nota Débito " + nc.cross_doc_ref)
            });
            cashAbonos.push({
              key: inv.key,
              cross_doc_ref: inv.cross_doc_ref,
              account_id: inv.account_id,
              monto: cruzar,
              isCreditDoc: false,
              isReceivable: true,
              isAnticipo: false,
              description: isRC ? ("Abono por compensación Nota Crédito " + nc.cross_doc_ref) : ("Abono por compensación Nota Débito " + nc.cross_doc_ref)
            });
            inv.saldoRestante = Math.round((inv.saldoRestante - cruzar) * 100) / 100;
            ncRemanente = Math.round((ncRemanente - cruzar) * 100) / 100;
          }
        }
      }

      // B. Cruce de Anticipos disponibles si está habilitado
      let anticipoDisponible = anticipoItems.reduce((s, i) => s + Number(i.saldo || 0), 0);
      let anticoporConsumir = anticipoDisponible;
      if (anticoporConsumir > 0.005) {
        for (const inv of saldosFacturas) {
          if (anticoporConsumir <= 0.005) break;
          if (inv.saldoRestante <= 0.005) continue;
          const aplicar = Math.min(anticoporConsumir, inv.saldoRestante);
          if (aplicar > 0.005) {
            anticipoAbonos.push({
              key: inv.key,
              cross_doc_ref: inv.cross_doc_ref,
              account_id: inv.account_id,
              monto: aplicar,
              isReceivable: true,
              isAnticipo: false
            });
            inv.saldoRestante = Math.round((inv.saldoRestante - aplicar) * 100) / 100;
            anticoporConsumir = Math.round((anticoporConsumir - aplicar) * 100) / 100;
          }
        }
      }

      // C. Abonos con Cash / Medios de Pago a Cartera (Fondos reales de Caja/Bancos)
      let saldoCash = totalCarteraACancelar;
      for (const inv of saldosFacturas) {
        if (saldoCash <= 0.005) break;
        if (inv.saldoRestante <= 0.005) continue;
        const aplicar = Math.min(saldoCash, inv.saldoRestante);
        if (aplicar > 0.005) {
          cashAbonos.push({
            key: inv.key,
            cross_doc_ref: inv.cross_doc_ref,
            account_id: inv.account_id,
            monto: aplicar,
            isReceivable: true,
            isAnticipo: false,
            isCreditDoc: false
          });
          inv.saldoRestante = Math.round((inv.saldoRestante - aplicar) * 100) / 100;
          saldoCash = Math.round((saldoCash - aplicar) * 100) / 100;
        }
      }

      nuevoAnticipo = saldoCash > 0.005 ? saldoCash : 0;
      anticipoConsumido = Math.min(anticipoDisponible, anticipoAbonos.reduce((s, a) => s + a.monto, 0));
    }
  }

  // ─── Resolver cuenta de Cartera PH para copropiedades (Cuentas 13) ─────────
  let cxcAccId = null;
  if (isRC && propertyId) {
    // 1. Prioridad: Parámetro explícito de cartera enviado en el recaudo masivo o individual
    if (params.cxc_account_id) {
      cxcAccId = params.cxc_account_id;
    } else if (params.cxc_code) {
      try {
        const cxcAcc = $app.findFirstRecordByFilter('accounts', `code = '${params.cxc_code}'`);
        if (cxcAcc) cxcAccId = cxcAcc.id;
      } catch(_) {}
    }
    // 2. Parámetro configurado de cartera PH (ph_config_v1.cxc_code) con sintaxis válida PocketBase
    if (!cxcAccId && phConfig.cxc_code) {
      try {
        const cxcAcc = $app.findFirstRecordByFilter('accounts', `code = '${phConfig.cxc_code}'`);
        if (cxcAcc) cxcAccId = cxcAcc.id;
      } catch(_) {}
      if (!cxcAccId) {
        try {
          const cxcAcc = $app.findFirstRecordByFilter('accounts', `code ~ '${phConfig.cxc_code}%'`);
          if (cxcAcc) cxcAccId = cxcAcc.id;
        } catch(_) {}
      }
    }
    // 3. Heredar de facturas de cartera abiertas del inmueble
    if (!cxcAccId) {
      const matchCxc = openItems.find(i => i.account_code && i.account_code.indexOf('13') === 0 && i.account_code.indexOf('1330') !== 0);
      if (matchCxc) cxcAccId = matchCxc.account_id;
    }
    // 4. Fallback específico para copropiedades: buscar cuentas auxiliares PH (134595 / 1345) con maneja_cruce
    if (!cxcAccId) {
      try {
        const cxcAcc = $app.findFirstRecordByFilter('accounts', 'code ~ "134595%" && maneja_cruce = true') ||
                       $app.findFirstRecordByFilter('accounts', 'code ~ "1345%" && maneja_cruce = true') ||
                       $app.findFirstRecordByFilter('accounts', 'code ~ "130505%" && maneja_cruce = true');
        if (cxcAcc) cxcAccId = cxcAcc.id;
      } catch(_) {}
    }
  }

  // ─── Construir y validar lista de líneas en memoria ───────────────────────
  const plannedLines = [];

  // 1. Anticipo existente consumido
  if (anticipoAbonos.length > 0 && anticipoConsumido > 0.01) {
    // En CARTERA_DIRECTA o comercial, resolver cuenta exacta del anticipo preexistente
    const cuentaAnticipoConsumo = (anticipoItems.length > 0 && anticipoItems[0].account_id)
      ? anticipoItems[0].account_id
      : ((isRC && propertyId && metodoSaldosFavor === 'CARTERA_DIRECTA')
        ? (cxcAccId || anticipoAccountId)
        : anticipoAccountId);
    const activeAntRef = (anticipoItems.length > 0 && anticipoItems[0].cross_doc_ref)
      ? anticipoItems[0].cross_doc_ref
      : anticipoRef;

    if (cuentaAnticipoConsumo) {
      plannedLines.push({
        account_id: cuentaAnticipoConsumo,
        third_party_id: third_party_id,
        cross_doc_ref: activeAntRef,
        debit: isRC ? anticipoConsumido : 0,
        credit: isRC ? 0 : anticipoConsumido,
        description: (isRC && propertyId && metodoSaldosFavor === 'CARTERA_DIRECTA')
          ? "Aplicación saldo a favor cartera " + activeAntRef
          : "Aplicación anticipo " + activeAntRef
      });
      for (const ab of anticipoAbonos) {
        if (!ab.account_id || ab.monto <= 0) continue;
        plannedLines.push({
          account_id: ab.account_id,
          third_party_id: third_party_id,
          cross_doc_ref: ab.cross_doc_ref,
          debit: isRC ? 0 : ab.monto,
          credit: isRC ? ab.monto : 0,
          description: "Abono desde anticipo a " + ab.cross_doc_ref
        });
      }
    }
  }

  // 2. Abonos con Cash / Medios de Pago a Cartera (CxC / CxP)
  for (const ab of cashAbonos) {
    if (!ab.account_id || ab.monto <= 0) continue;
    const isCredit = ab.isCreditDoc || ab.nature === 'CREDITO' || (ab.isReceivable === false && !ab.isAnticipo);

    let lineDebit = 0;
    let lineCredit = 0;
    let desc = ab.description || ("Abono a " + ab.cross_doc_ref);

    if (isRC) {
      if (isCredit) {
        lineDebit = ab.monto;
        lineCredit = 0;
        desc = "Cruce / Aplicación Nota Crédito " + ab.cross_doc_ref;
      } else {
        lineDebit = 0;
        lineCredit = ab.monto;
      }
    } else {
      if (isCredit) {
        lineDebit = 0;
        lineCredit = ab.monto;
        desc = "Cruce / Deducción Nota Crédito " + ab.cross_doc_ref;
      } else {
        lineDebit = ab.monto;
        lineCredit = 0;
      }
    }

    plannedLines.push({
      account_id: ab.account_id,
      third_party_id: third_party_id,
      cross_doc_ref: ab.cross_doc_ref,
      debit: lineDebit,
      credit: lineCredit,
      description: desc
    });
  }

  // 3. Nuevo Anticipo (Excedente)
  if (nuevoAnticipo > 0.01) {
    if (isRC && propertyId && metodoSaldosFavor === 'CARTERA_DIRECTA') {
      // ─── Modalidad CARTERA DIRECTA (Cuentas 13) ──────────────────────────
      if (!cxcAccId) cxcAccId = anticipoAccountId;

      // Obtener cuota de administración recurrente de la unidad
      let propRecord = null;
      try { propRecord = $app.findRecordById("ph_properties", propertyId); } catch(_) {}
      let adminFee = 0;
      if (propRecord) {
        adminFee = Number(propRecord.get("admin_fee") || 0);
        if (adminFee <= 0) {
          try {
            const coef = Number(propRecord.get("coef_participacion") || 0);
            const concepts = $app.findRecordsByFilter("ph_billing_concepts", "active=true", "", 200, 0) || [];
            let feeSum = 0;
            for (const c of concepts) {
              const cAmt = Number(c.get("amount") || 0);
              const cCode = String(c.get("code") || "").toUpperCase();
              const isAdm = cCode === 'ADM' || String(c.get("name") || "").toUpperCase().indexOf('ADMIN') !== -1;
              if (cCode === 'MORA') continue;
              if (c.get("applies_coef") && coef > 0) {
                feeSum += cAmt * (coef / 100);
              } else if (!c.get("is_variable") || isAdm) {
                feeSum += cAmt;
              }
            }
            if (feeSum > 0) adminFee = Math.round(feeSum);
          } catch(_) {}
        }
      }

      // Período de inicio para la proyección de cuotas futuras
      let startPeriod = '';
      let hasPriorInvs = false;
      try {
        const latestInvs = $app.findRecordsByFilter("ph_invoices", `property_id = '${propertyId}' && status != 'voided'`, "-period", 1, 0);
        if (latestInvs && latestInvs.length > 0) {
          startPeriod = latestInvs[0].get("period");
          hasPriorInvs = true;
        }
      } catch(_) {}
      if (!startPeriod) {
        startPeriod = String(rec.get("date") || "").slice(0, 7) || new Date().toISOString().slice(0, 7);
      }

      function getNextPeriodStr(p) {
        let parts = p.split('-').map(Number);
        let y = parts[0];
        let m = parts[1];
        m++;
        if (m > 12) { m = 1; y++; }
        return y + '-' + (m < 10 ? '0' + m : m);
      }

      // Descomposición en cascada continua (FIFO)
      let curPeriod = hasPriorInvs ? getNextPeriodStr(startPeriod) : startPeriod;
      let remainingAnt = Math.round(nuevoAnticipo * 100) / 100;
      const targetQuota = adminFee > 0 ? adminFee : remainingAnt;
      const propCodeName = propRecord ? (propRecord.get("code") || propRecord.get("name") || propertyId) : propertyId;

      while (remainingAnt > 0.01) {
        const quotaAmt = Math.round(Math.min(remainingAnt, targetQuota) * 100) / 100;
        const pCode = curPeriod.replace('-', '');
        const isPartial = quotaAmt < targetQuota && adminFee > 0;
        const partialLabel = isPartial ? ` (Abono parcial: ${quotaAmt} de ${targetQuota})` : '';

        // Determinar la referencia limpia de cuota de administración CF-YYYYMM-XXXXXX-ADM
        let targetDocRef = "";
        try {
          const existingInv = $app.findFirstRecordByFilter("ph_invoices", "property_id = '" + propertyId + "' && period = '" + curPeriod + "' && status != 'voided'");
          if (existingInv && existingInv.get("number")) {
            targetDocRef = existingInv.get("number") + "-ADM";
          }
        } catch(_) {}

        if (!targetDocRef) {
          // Si la factura del período aún no existe en el sistema, NUNCA adivinamos el consecutivo numérico.
          // En su lugar, generamos una referencia de anticipo vinculada indisolublemente al inmueble y período:
          // ANTICIPO-YYYYMM-{propertyId}
          targetDocRef = "ANTICIPO-" + pCode + "-" + propertyId;
        }

        const isAdvance = targetDocRef.startsWith("ANTICIPO-");
        const lineDesc = isAdvance
          ? ("Anticipo cuota de administración " + curPeriod + partialLabel + " - " + propCodeName)
          : ("Abono a " + targetDocRef + partialLabel + " - " + propCodeName);

        plannedLines.push({
          account_id: cxcAccId,
          third_party_id: third_party_id,
          cross_doc_ref: targetDocRef,
          debit: 0,
          credit: quotaAmt,
          description: lineDesc
        });
        remainingAnt = Math.round((remainingAnt - quotaAmt) * 100) / 100;
        curPeriod = getNextPeriodStr(curPeriod);
        if (quotaAmt >= remainingAnt && remainingAnt <= 0.01) break;
      }
    } else {
      // ─── Modalidad Estándar (Pasivo 2805 / 1330) ──────────────────────────
      if (!anticipoAccountId) {
        throw new BadRequestError("No se encontró la cuenta contable de anticipos (2805 / 1330) configurada para registrar el excedente.");
      }
      plannedLines.push({
        account_id: anticipoAccountId,
        third_party_id: third_party_id,
        cross_doc_ref: anticipoRef,
        debit: isRC ? 0 : nuevoAnticipo,
        credit: isRC ? nuevoAnticipo : 0,
        description: "Anticipo / Saldo a favor " + anticipoRef
      });
    }
  }

  // 4. Medios de pago / Contrapartida caja-bancos (Valor neto transado real)
  if (params.medios_pago && Array.isArray(params.medios_pago) && params.medios_pago.length > 0) {
    for (const mp of params.medios_pago) {
      const mpAmount = Number(mp.monto || 0);
      const mpAccId = mp.account_id;
      if (mpAmount > 0.01 && mpAccId) {
        const descPrefix = isRC ? 'Ingreso ' : 'Salida ';
        const descMetodo = mp.metodo ? mp.metodo : 'Caja/Bancos';
        const descRef = mp.referencia ? ` Ref: ${mp.referencia}` : '';
        plannedLines.push({
          account_id: mpAccId,
          third_party_id: third_party_id,
          debit: isRC ? mpAmount : 0,
          credit: isRC ? 0 : mpAmount,
          description: `${descPrefix}${descMetodo}${descRef}`
        });
      }
    }
  } else if (amount > 0.01 && params.contrapartida_account_id) {
    plannedLines.push({
      account_id: params.contrapartida_account_id,
      third_party_id: third_party_id,
      debit: isRC ? amount : 0,
      credit: isRC ? 0 : amount,
      description: isRC ? 'Ingreso a Caja/Bancos por Recaudo' : 'Salida de Caja/Bancos por Pago'
    });
  }

  // Determinar documento principal de cruce para retenciones, descuentos y ajuste al peso
  const primaryDocRef = (cashAbonos.length > 0 && cashAbonos[0].cross_doc_ref) 
    ? cashAbonos[0].cross_doc_ref 
    : ((params.distribucion && params.distribucion.length > 0 && params.distribucion[0].cross_doc_ref) 
        ? params.distribucion[0].cross_doc_ref 
        : anticipoRef);

  // 5. Retención en la Fuente
  if (retFuenteAmt > 0.01 && retFuenteAcc) {
    plannedLines.push({
      account_id: retFuenteAcc,
      third_party_id: third_party_id,
      cross_doc_ref: accountManejaCruce(retFuenteAcc) ? primaryDocRef : null,
      debit: isRC ? retFuenteAmt : 0,
      credit: isRC ? 0 : retFuenteAmt,
      description: "Retención en la Fuente"
    });
  }

  // 6. Retención ICA
  if (retIcaAmt > 0.01 && retIcaAcc) {
    plannedLines.push({
      account_id: retIcaAcc,
      third_party_id: third_party_id,
      cross_doc_ref: accountManejaCruce(retIcaAcc) ? primaryDocRef : null,
      debit: isRC ? retIcaAmt : 0,
      credit: isRC ? 0 : retIcaAmt,
      description: "Retención ICA"
    });
  }

  // 7. Descuento
  if (descAmt > 0.01 && descAcc) {
    plannedLines.push({
      account_id: descAcc,
      third_party_id: third_party_id,
      cross_doc_ref: accountManejaCruce(descAcc) ? primaryDocRef : null,
      debit: isRC ? descAmt : 0,
      credit: isRC ? 0 : descAmt,
      description: "Descuento comercial condicionado"
    });
  }

  // 8. Ajuste al Peso (Afecta la CxC/CxP mediante su contrapartida de Ingreso/Gasto)
  let resolvedAjustePesoAcc = ajustePesoAcc;
  if (ajustePesoAmt > 0.001) {
    if (!resolvedAjustePesoAcc) {
      try {
        const tesoRulesRec = $app.findFirstRecordByFilter('settings', 'key="treasury_rules"');
        if (tesoRulesRec) {
          const cfg = JSON.parse(tesoRulesRec.get('value') || '{}');
          resolvedAjustePesoAcc = (ajustePesoType === 'sobrante') 
            ? cfg.ajuste_peso_sobrante_account_id 
            : cfg.ajuste_peso_faltante_account_id;
        }
      } catch(_) {}
    }
    if (!resolvedAjustePesoAcc) {
      try {
        const isSob = ajustePesoType === 'sobrante';
        const filterStr = isSob 
          ? 'code ~ "429581%" || code ~ "4210%" || name ~ "AJUSTE AL PESO%"' 
          : 'code ~ "530595%" || code ~ "5305%" || name ~ "AJUSTE AL PESO%"';
        const fallbackAcc = $app.findFirstRecordByFilter('accounts', filterStr);
        if (fallbackAcc) resolvedAjustePesoAcc = fallbackAcc.id;
      } catch(_) {}
    }

    if (resolvedAjustePesoAcc) {
      const isSobrante = ajustePesoType === 'sobrante';
      plannedLines.push({
        account_id: resolvedAjustePesoAcc,
        third_party_id: third_party_id,
        // Cuentas de resultado (Ingreso 42 / Gasto 53) no manejan documento de cruce
        cross_doc_ref: accountManejaCruce(resolvedAjustePesoAcc) ? primaryDocRef : null,
        debit: isSobrante ? 0 : ajustePesoAmt,
        credit: isSobrante ? ajustePesoAmt : 0,
        description: `Ajuste al peso (${isSobrante ? 'Sobrante' : 'Faltante'})`
      });
    }
  }

  // ─── VALIDACIÓN ESTRICTA DE PARTIDA DOBLE EN MEMORIA ──────────────────────
  let sumDebits = 0;
  let sumCredits = 0;
  for (const pl of plannedLines) {
    sumDebits += Number(pl.debit || 0);
    sumCredits += Number(pl.credit || 0);
  }

  sumDebits = Math.round(sumDebits * 100) / 100;
  sumCredits = Math.round(sumCredits * 100) / 100;

  if (plannedLines.length < 2) {
    throw new BadRequestError(`No se puede registrar el comprobante: Debe generar al menos 2 movimientos contables. Líneas planificadas: ${plannedLines.length}. Verifique la cartera y los medios de pago.`);
  }

  if (sumDebits <= 0.01 || sumCredits <= 0.01) {
    throw new BadRequestError(`No se puede registrar un comprobante con valor $0. (Débitos: $${sumDebits}, Créditos: $${sumCredits}). Ingrese un valor válido.`);
  }

  const diff = Math.abs(sumDebits - sumCredits);
  if (diff >= 0.05) {
    throw new BadRequestError(`Asiento contable descuadrado. La suma de débitos ($${sumDebits}) no coincide con créditos ($${sumCredits}). Diferencia: $${diff.toFixed(2)}.`);
  }

  // ─── Persistencia Atómica ────────────────────────────────────────────────
  // Primero se guarda la cabecera
  try {
    e.next();
  } catch (err) {
    throw new BadRequestError("Error en base de datos al crear transacción: " + (err.message || err));
  }

  // Ahora se guardan las líneas asociadas a la transacción creada
  const txLinesCollection = $app.findCollectionByNameOrId('tx_lines');
  const savedLineRecords = [];

  try {
    for (const pl of plannedLines) {
      const lineRec = new Record(txLinesCollection);
      lineRec.set("tx_id", rec.id);
      lineRec.set("account_id", pl.account_id);
      lineRec.set("third_party_id", pl.third_party_id);
      // Respetar estrictamente la configuración 'maneja_cruce' de la cuenta contable o referencias canónicas de anticipo PH
      const isPhAntRef = pl.cross_doc_ref && (String(pl.cross_doc_ref).indexOf('ANTICIPO-') === 0 || String(pl.cross_doc_ref).indexOf('ANT-') === 0);
      if (pl.cross_doc_ref && (accountManejaCruce(pl.account_id) || isPhAntRef)) {
        lineRec.set("cross_doc_ref", pl.cross_doc_ref);
      } else {
        lineRec.set("cross_doc_ref", "");
      }
      lineRec.set("debit", pl.debit);
      lineRec.set("credit", pl.credit);
      lineRec.set("description", pl.description);
      if (branch_id) lineRec.set("branch_id", branch_id);
      if (cost_center_id) lineRec.set("cost_center_id", cost_center_id);

      $app.save(lineRec);
      savedLineRecords.push(lineRec);
    }

    // ── Auto-sincronización de facturas PH saldadas tras el recaudo (individual o masivo) ──
    try {
      const phInvsToCheck = {};
      for (const pl of plannedLines) {
        if (pl.cross_doc_ref) {
          const rawRef = String(pl.cross_doc_ref).trim();
          const baseRef = rawRef.lastIndexOf('-') > 0 ? rawRef.substring(0, rawRef.lastIndexOf('-')) : rawRef;
          phInvsToCheck[rawRef] = true;
          phInvsToCheck[baseRef] = true;
        }
      }
      for (const refNum in phInvsToCheck) {
        if (!refNum || refNum.startsWith('ANT-')) continue;
        const foundInvs = $app.findRecordsByFilter('ph_invoices', "number = '" + refNum + "' && status != 'voided'", "", 10, 0);
        if (foundInvs && foundInvs.length > 0) {
          for (const invRec of foundInvs) {
            try {
              if (typeof autoMarkPaidIfSettled === 'function') {
                autoMarkPaidIfSettled(invRec);
              } else {
                var invNum = invRec.getString("number");
                var invTot = invRec.getFloat("total");
                var q = $app.db().newQuery(
                  "SELECT COALESCE(SUM(l.credit), 0) AS total_paid FROM tx_lines l " +
                  "INNER JOIN transactions t ON t.id = l.tx_id " +
                  "INNER JOIN accounts a ON a.id = l.account_id " +
                  "WHERE t.status = 'active' AND a.code LIKE '13%' " +
                  "AND (l.cross_doc_ref = {:num} OR l.cross_doc_ref LIKE {:numLike})"
                );
                q.bind({ num: invNum, numLike: invNum + '-%' });
                var resD = new DynamicModel({ total_paid: 0 });
                q.one(resD);
                if (Number(resD.total_paid || 0) >= invTot - 0.01) {
                  invRec.set("status", "paid");
                  $app.save(invRec);
                  console.log('[GRAVY TESORERIA] Factura PH ' + invNum + ' marcada automáticamente como paid.');
                }
              }
            } catch (errOne) {
              console.warn('[GRAVY TESORERIA] Error evaluando saldo factura ' + refNum + ':', errOne);
            }
          }
        }

        // Sincronización de facturas comerciales (invoices)
        try {
          const commInvs = $app.findRecordsByFilter('invoices', "number = '" + refNum + "' && status != 'voided' && status != 'paid'", "", 10, 0);
          if (commInvs && commInvs.length > 0) {
            for (const cInv of commInvs) {
              const cInvNum = cInv.getString("number");
              const cInvTot = cInv.getFloat("total");
              const qComm = $app.db().newQuery(
                "SELECT COALESCE(SUM(l.credit), 0) AS total_paid FROM tx_lines l " +
                "INNER JOIN transactions t ON t.id = l.tx_id " +
                "INNER JOIN accounts a ON a.id = l.account_id " +
                "WHERE t.status = 'active' AND a.code LIKE '13%' " +
                "AND (l.cross_doc_ref = {:num} OR l.cross_doc_ref LIKE {:numLike})"
              );
              qComm.bind({ num: cInvNum, numLike: cInvNum + '-%' });
              const resC = new DynamicModel({ total_paid: 0 });
              qComm.one(resC);
              if (Number(resC.total_paid || 0) >= cInvTot - 0.01) {
                cInv.set("status", "paid");
                $app.save(cInv);
                console.log('[GRAVY TESORERIA] Factura comercial ' + cInvNum + ' marcada automáticamente como paid.');
              }
            }
          }
        } catch (_) {}
      }
    } catch (errSync) {
      console.warn('[GRAVY TESORERIA] Aviso sincronizando facturas tras recaudo:', errSync);
    }
  } catch (saveErr) {
    // Si falla el guardado de alguna línea, ROLLBACK: eliminar líneas creadas y la cabecera
    for (const sl of savedLineRecords) {
      try { $app.delete(sl); } catch(_) {}
    }
    try { $app.delete(rec); } catch(_) {}

    console.error("[GRAVY] Error guardando líneas de tesorería, rollback ejecutado:", saveErr);
    throw new BadRequestError("Error crítico al asentar líneas contables: " + (saveErr.message || saveErr));
  }
}, 'transactions');
