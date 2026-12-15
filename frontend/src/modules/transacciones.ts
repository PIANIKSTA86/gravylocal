/**
 * GRAVY v2.0 — transacciones.js
 */
'use strict';

// Tarifas de retención por defecto (Colombia)
const RET_DEFAULT_RATES = { reterenta: 3.5, reteiva: 15, reteica: 0.414 };
const RET_RATE_FIELD_BY_TYPE = {
  reterenta: 'ret_rate_reterenta',
  reteiva: 'ret_rate_reteiva',
  reteica: 'ret_rate_reteica',
};
function defaultRetRate(tipos, account = null) {
  for (const raw of tipos) {
    const t = raw.trim();
    const f = RET_RATE_FIELD_BY_TYPE[t];
    const accRate = account && f ? Number(account[f] || 0) : 0;
    if (accRate > 0) return accRate;
    if (RET_DEFAULT_RATES[t]) return RET_DEFAULT_RATES[t];
  }
  return RET_DEFAULT_RATES.reterenta;
}
function retLabel(tipo) {
  return { reterenta: 'Reterenta', reteiva: 'Reteiva', reteica: 'Reteica' }[tipo.trim()] || tipo;
}
function retRateLabel(tipo, account = null) {
  const t = String(tipo || '').trim();
  const f = RET_RATE_FIELD_BY_TYPE[t];
  const accRate = account && f ? Number(account[f] || 0) : 0;
  const rate = accRate > 0 ? accRate : (RET_DEFAULT_RATES[t] || 0);
  return `${retLabel(t)} ${rate}%`;
}

function addDaysToDate(dateStr: string, days: number): string {
  if (!dateStr) return typeof todayStr === 'function' ? todayStr() : '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  d.setDate(d.getDate() + Number(days || 0));
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function calcPaymentDays(issueDateStr: string, dueDateStr: string): number {
  if (!issueDateStr || !dueDateStr) return 0;
  const p1 = issueDateStr.split('-');
  const p2 = dueDateStr.split('-');
  if (p1.length !== 3 || p2.length !== 3) return 0;
  const d1 = new Date(Number(p1[0]), Number(p1[1]) - 1, Number(p1[2]));
  const d2 = new Date(Number(p2[0]), Number(p2[1]) - 1, Number(p2[2]));
  const diffTime = d2.getTime() - d1.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
}

let TX_STATE = {
  accounts: [],
  txTypes: [],
  terceros: [],
  lines: [],
  postableAccountIds: new Set(),
  accountMap: new Map(),
};

let PH_PROPERTIES_CACHE: any[] = [];
let PH_PROPERTIES_PROMISE: Promise<any[]> | null = null;

async function ensurePhPropertiesForTx(): Promise<any[]> {
  const isPhActive = Boolean((window as any).ENABLED_MODULES?.has('copropiedades') || (window as any).ENABLED_MODULES?.has('full'));
  if (!isPhActive) {
    PH_PROPERTIES_CACHE = [];
    return [];
  }
  if (PH_PROPERTIES_CACHE.length) return PH_PROPERTIES_CACHE;
  if (PH_PROPERTIES_PROMISE) return PH_PROPERTIES_PROMISE;

  PH_PROPERTIES_PROMISE = pb.listAll('ph_properties', {
    filter: 'active=true',
    expand: 'owner_id',
    sort: 'code',
  }).then(list => {
    PH_PROPERTIES_CACHE = list || [];
    return PH_PROPERTIES_CACHE;
  }).catch(() => {
    PH_PROPERTIES_CACHE = [];
    return [];
  }).finally(() => {
    PH_PROPERTIES_PROMISE = null;
  });

  return PH_PROPERTIES_PROMISE;
}

async function ensureActiveImportsForTx(): Promise<any[]> {
  try {
    const res = await API.getImports({
      page: 1,
      perPage: 200,
      filter: 'status != "anulado" && status != "recibido"',
      sort: '-date_created',
    });
    if (res && Array.isArray(res.items) && res.items.length > 0) {
      return res.items;
    }
  } catch (err) {
    console.warn('[ensureActiveImportsForTx] API.getImports error:', err);
  }

  try {
    const list = await pb.listAll('imports', {
      filter: 'status != "anulado" && status != "recibido"',
      sort: '-date_created',
    });
    return list || [];
  } catch (err) {
    console.warn('[ensureActiveImportsForTx] pb.listAll error:', err);
    try {
      const all = await pb.listAll('imports');
      return (all || []).filter((i: any) => i.status !== 'anulado' && i.status !== 'recibido');
    } catch (_) {
      return [];
    }
  }
}

function buildImportHeaderHtml(activeImports: any[] = [], currentData: any = {}, prefix = 'tx') {
  const isImport = !!currentData.is_import;
  const impId = currentData.import_id || '';
  const invRef = currentData.import_invoice_ref || '';
  const trmVal = currentData.import_trm || '';

  return `
    <div class="col-span-1 md:col-span-4 p-3.5 rounded-xl border border-blue-200/90 bg-gradient-to-r from-slate-50 via-blue-50/40 to-indigo-50/30 shadow-xs mb-1" id="${prefix}-import-container">
      <div class="flex items-center justify-between flex-wrap gap-2">
        <label class="flex items-center gap-2.5 cursor-pointer select-none">
          <input type="checkbox" id="${prefix}-is-import" class="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 border-slate-300" ${isImport ? 'checked' : ''} onchange="window.toggleTxImportMode(this.checked, '${prefix}')">
          <span class="font-bold text-xs text-slate-800 flex items-center gap-1.5">
            <i class="fas fa-ship text-blue-600"></i>
            Transacción / Gasto de Importación
          </span>
        </label>
        <span id="${prefix}-import-badge" class="${isImport ? 'badge badge-blue text-[10px] font-bold' : 'badge badge-gray text-[10px] font-semibold'}">
          ${isImport ? 'Importación Activa' : 'Contabilidad Estándar'}
        </span>
      </div>

      <div id="${prefix}-import-fields" class="${isImport ? '' : 'hidden'} grid grid-cols-1 md:grid-cols-3 gap-3 mt-3 pt-3 border-t border-blue-100">
        <div>
          <label class="block font-semibold text-xs text-slate-700 mb-1">Código de Importación <span class="text-red-500">*</span></label>
          <select id="${prefix}-import-id" class="form-input text-xs py-1.5 w-full font-semibold" onchange="window.onTxImportSelected(this.value, '${prefix}')">
            <option value="">-- Seleccionar Importación Activa --</option>
            ${(!activeImports || activeImports.length === 0) ? '<option value="" disabled>⚠️ No hay importaciones activas registradas</option>' : ''}
            ${(activeImports || []).map((imp: any) => {
              const supp = imp.expand?.supplier_id?.name || '';
              const desc = supp ? `(${supp})` : (imp.notes ? `(${imp.notes.slice(0, 25)})` : '');
              return `<option value="${esc(imp.id)}" ${imp.id === impId ? 'selected' : ''}>${esc(imp.number)} ${desc ? ` - ${esc(desc)}` : ''}</option>`;
            }).join('')}
          </select>
          ${(!activeImports || activeImports.length === 0) ? `
            <div class="mt-1.5 p-2 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-800 leading-tight">
              <i class="fas fa-circle-exclamation text-amber-600 mr-1"></i>
              No hay importaciones activas en el sistema. Crea una en el menú lateral: <strong>Logística e Importaciones &gt; Importaciones &gt; + Nueva Importación</strong>.
            </div>
          ` : ''}
        </div>
        <div>
          <label class="block font-semibold text-xs text-slate-700 mb-1">N° Factura de Referencia</label>
          <input id="${prefix}-import-invoice-ref" class="form-input text-xs py-1.5 font-mono w-full" placeholder="Ej: INV-98765 / BL / Factura Soporte" value="${esc(invRef)}" oninput="window.onTxImportRefChanged(this.value, '${prefix}')">
        </div>
        <div>
          <label class="block font-semibold text-xs text-slate-700 mb-1">TRM de la Transacción (COP) <span class="text-[10px] font-normal text-slate-400">(Opcional)</span></label>
          <input id="${prefix}-import-trm" type="number" step="0.01" class="form-input text-xs py-1.5 text-right font-mono w-full" placeholder="Opcional (Ej: 4250.00)" value="${trmVal || ''}" oninput="window.onTxImportTrmChanged(this.value, '${prefix}')">
        </div>
      </div>
    </div>
  `;
}

(window as any).toggleTxImportMode = function(isChecked: boolean, prefix = 'tx') {
  if (prefix === 'edit-tx') {
    if ((window as any).TX_EDIT_STATE) (window as any).TX_EDIT_STATE.isImport = isChecked;
    const f = document.getElementById('edit-tx-import-fields');
    const badge = document.getElementById('edit-tx-import-badge');
    if (f) {
      if (isChecked) f.classList.remove('hidden');
      else f.classList.add('hidden');
    }
    if (badge) {
      badge.className = isChecked ? 'badge badge-blue text-[10px] font-bold' : 'badge badge-gray text-[10px] font-semibold';
      badge.textContent = isChecked ? 'Importación Activa' : 'Contabilidad Estándar';
    }
    if (typeof (window as any).renderEditTxLines === 'function') (window as any).renderEditTxLines(true);
  } else {
    TX_STATE.isImport = isChecked;
    const f = document.getElementById('tx-import-fields');
    const badge = document.getElementById('tx-import-badge');
    if (f) {
      if (isChecked) f.classList.remove('hidden');
      else f.classList.add('hidden');
    }
    if (badge) {
      badge.className = isChecked ? 'badge badge-blue text-[10px] font-bold' : 'badge badge-gray text-[10px] font-semibold';
      badge.textContent = isChecked ? 'Importación Activa' : 'Contabilidad Estándar';
    }
    renderTxLines(true);
  }
};

(window as any).onTxImportSelected = function(impId: string, prefix = 'tx') {
  const importsList = prefix === 'edit-tx' ? ((window as any).TX_EDIT_STATE?.activeImports || TX_ACTIVE_IMPORTS_CACHE) : (TX_STATE?.activeImports || TX_ACTIVE_IMPORTS_CACHE);
  const selectedImp = importsList?.find((x: any) => x.id === impId);
  const trmInput = document.getElementById(`${prefix}-import-trm`) as HTMLInputElement;
  if (selectedImp && selectedImp.exchange_rate && trmInput && !trmInput.value) {
    trmInput.value = String(selectedImp.exchange_rate);
    if (prefix === 'edit-tx' && (window as any).TX_EDIT_STATE) (window as any).TX_EDIT_STATE.importTrm = selectedImp.exchange_rate;
    else if (TX_STATE) TX_STATE.importTrm = selectedImp.exchange_rate;
  }
  if (prefix === 'edit-tx' && (window as any).TX_EDIT_STATE) (window as any).TX_EDIT_STATE.importId = impId;
  else if (TX_STATE) TX_STATE.importId = impId;
};

(window as any).onTxImportRefChanged = function(ref: string, prefix = 'tx') {
  if (prefix === 'edit-tx' && (window as any).TX_EDIT_STATE) (window as any).TX_EDIT_STATE.importInvoiceRef = ref;
  else if (TX_STATE) TX_STATE.importInvoiceRef = ref;
};

(window as any).onTxImportTrmChanged = function(trm: string, prefix = 'tx') {
  const val = parseFloat(trm) || 0;
  if (prefix === 'edit-tx' && (window as any).TX_EDIT_STATE) (window as any).TX_EDIT_STATE.importTrm = val;
  else if (TX_STATE) TX_STATE.importTrm = val;
};

function thirdDisplay(t) {
  return `${t?.doc_number || ''} - ${t?.name || ''}`.trim();
}

function getThirdById(state, thirdId) {
  if (!thirdId || !state?.terceros?.length) return null;
  return state.terceros.find(t => t.id === thirdId) || null;
}

function renderThirdSearchResults(state, query) {
  const list = Array.isArray(state?.terceros) ? state.terceros : [];
  const q = String(query || '').toLowerCase().trim();
  const isPhActive = Boolean((window as any).ENABLED_MODULES?.has('copropiedades') || (window as any).ENABLED_MODULES?.has('full'));

  let propResults: any[] = [];
  if (isPhActive && PH_PROPERTIES_CACHE.length && q) {
    const terms = q.split(/\s+/).filter(Boolean);
    propResults = PH_PROPERTIES_CACHE.filter(p => {
      const ownerName = p.expand?.owner_id?.name || '';
      const ownerDoc = p.expand?.owner_id?.doc_number || '';
      const hay = `${p.code || ''} ${p.name || ''} ${p.apartment || ''} ${p.tower || ''} ${ownerName} ${ownerDoc}`.toLowerCase();
      return terms.every(t => hay.includes(t));
    }).slice(0, 12);
  }

  let thirdResults: any[] = [];
  if (!q) {
    thirdResults = list.slice(0, 30);
  } else {
    const terms = q.split(/\s+/).filter(Boolean);
    thirdResults = list.filter(t => {
      const hay = `${t.doc_number || ''} ${t.name || ''}`.toLowerCase();
      return terms.every(term => hay.includes(term));
    }).slice(0, 30);
  }

  return { propResults, thirdResults };
}

function initThirdSearchInput({ state, hiddenId, inputId, resultsId, onSelected }) {
  const wrap = document.getElementById(`${inputId}-wrap`);
  const hidden = document.getElementById(hiddenId);
  const input = document.getElementById(inputId);
  const results = document.getElementById(resultsId);
  if (!wrap || !hidden || !input || !results) return;

  const paint = (query = '') => {
    const { propResults, thirdResults } = renderThirdSearchResults(state, query);
    if (!propResults.length && !thirdResults.length) {
      results.innerHTML = '<div class="px-3 py-2 text-xs" style="color:#9CA3AF">Sin resultados</div>';
      return;
    }

    let html = '';
    if (propResults.length) {
      html += `<div class="px-3 py-1.5 text-xs font-bold uppercase tracking-wider" style="background:#EFF6FF;color:#1E40AF;border-bottom:1px solid #DBEAFE"><i class="fas fa-building mr-1"></i> Inmuebles / Unidades PH</div>`;
      html += propResults.map(p => {
        const owner = p.expand?.owner_id;
        const ownerLabel = owner ? `${owner.name} (NIT: ${owner.doc_number || 'S/N'})` : 'Sin propietario registrado';
        const pTag = p.code || p.name || 'Unidad';
        return `
          <button type="button" data-third-id="${esc(p.owner_id || '')}" data-prop-tag="${esc(pTag)}" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#F8FAFC;color:#0D2137;cursor:pointer;border-bottom:1px solid #F1F5F9">
            <div style="font-weight:700;color:#1E40AF"><i class="fas fa-house-chimney mr-1.5" style="color:#3B82F6"></i>${esc(p.code || '')} - ${esc(p.name || '')}</div>
            <div style="font-size:11.5px;color:#4B5563">Propietario: <strong>${esc(ownerLabel)}</strong></div>
          </button>
        `;
      }).join('');
    }

    if (thirdResults.length) {
      if (propResults.length) {
        html += `<div class="px-3 py-1.5 text-xs font-bold uppercase tracking-wider" style="background:#F1F5F9;color:#475569;border-bottom:1px solid #E2E8F0"><i class="fas fa-user-tag mr-1"></i> Terceros / Personas</div>`;
      }
      html += thirdResults.map(t => `
        <button type="button" data-third-id="${esc(t.id)}" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer;border-bottom:1px solid #F8FAFC">
          <div style="font-weight:600">${esc(t.doc_number || 'SIN DOC')}</div>
          <div style="font-size:12px;color:#6B7280">${esc(t.name || '')}</div>
        </button>
      `).join('');
    }

    results.innerHTML = html;
  };

  const show = () => {
    paint(input.value);
    results.style.display = 'block';
  };
  const hide = () => { results.style.display = 'none'; };

  const syncInputFromHidden = () => {
    const third = getThirdById(state, hidden.value);
    input.value = third ? thirdDisplay(third) : '';
  };

  syncInputFromHidden();
  input.onfocus = () => show();
  input.oninput = () => {
    hidden.value = '';
    if (typeof onSelected === 'function') onSelected('');
    paint(input.value);
    results.style.display = 'block';
  };
  results.onclick = (ev) => {
    const btn = ev.target.closest('[data-third-id]');
    if (!btn) return;
    const id = btn.getAttribute('data-third-id') || '';
    const propTag = btn.getAttribute('data-prop-tag') || '';
    const third = getThirdById(state, id);
    hidden.value = id;
    if (propTag && third) {
      input.value = `[${propTag}] ${thirdDisplay(third)}`;
    } else {
      input.value = third ? thirdDisplay(third) : '';
    }
    hide();
    if (typeof onSelected === 'function') onSelected(id, propTag);
  };

  if (input._thirdOutsideHandler) document.removeEventListener('click', input._thirdOutsideHandler);
  input._thirdOutsideHandler = (ev) => {
    if (!wrap.contains(ev.target)) hide();
  };
  setTimeout(() => document.addEventListener('click', input._thirdOutsideHandler), 0);

  (window as any).initKeyboardAutocomplete({
    input,
    results,
    itemSelector: '[data-third-id]',
  });
}

function initLineThirdSearchInput({ state, hidden, input, results, onSelected }) {
  if (!hidden || !input || !results) return;

  const paint = (query = '') => {
    const { propResults, thirdResults } = renderThirdSearchResults(state, query);
    let html = `
      <button type="button" data-third-id="" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer;border-bottom:1px solid #F1F5F9">
        Usar tercero del encabezado
      </button>
    `;

    if (propResults.length) {
      html += `<div class="px-3 py-1.5 text-xs font-bold uppercase tracking-wider" style="background:#EFF6FF;color:#1E40AF;border-bottom:1px solid #DBEAFE"><i class="fas fa-building mr-1"></i> Inmuebles / Unidades PH</div>`;
      html += propResults.map(p => {
        const owner = p.expand?.owner_id;
        const ownerLabel = owner ? `${owner.name} (NIT: ${owner.doc_number || 'S/N'})` : 'Sin propietario registrado';
        const pTag = p.code || p.name || 'Unidad';
        return `
          <button type="button" data-third-id="${esc(p.owner_id || '')}" data-prop-tag="${esc(pTag)}" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#F8FAFC;color:#0D2137;cursor:pointer;border-bottom:1px solid #F1F5F9">
            <div style="font-weight:700;color:#1E40AF"><i class="fas fa-house-chimney mr-1.5" style="color:#3B82F6"></i>${esc(p.code || '')} - ${esc(p.name || '')}</div>
            <div style="font-size:11.5px;color:#4B5563">Propietario: <strong>${esc(ownerLabel)}</strong></div>
          </button>
        `;
      }).join('');
    }

    if (thirdResults.length) {
      if (propResults.length) {
        html += `<div class="px-3 py-1.5 text-xs font-bold uppercase tracking-wider" style="background:#F1F5F9;color:#475569;border-bottom:1px solid #E2E8F0"><i class="fas fa-user-tag mr-1"></i> Terceros / Personas</div>`;
      }
      html += thirdResults.map(t => `
        <button type="button" data-third-id="${esc(t.id)}" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer;border-bottom:1px solid #F8FAFC">
          <div style="font-weight:600">${esc(t.doc_number || 'SIN DOC')}</div>
          <div style="font-size:12px;color:#6B7280">${esc(t.name || '')}</div>
        </button>
      `).join('');
    }

    results.innerHTML = html;
  };

  const syncInputFromHidden = () => {
    const third = getThirdById(state, hidden.value);
    input.value = third ? thirdDisplay(third) : '';
  };

  syncInputFromHidden();
  input.onfocus = () => {
    paint(input.value);
    results.style.display = 'block';
  };
  input.oninput = () => {
    hidden.value = '';
    if (typeof onSelected === 'function') onSelected('');
    paint(input.value);
    results.style.display = 'block';
  };
  input.onblur = () => setTimeout(() => { results.style.display = 'none'; }, 120);
  results.onmousedown = (ev) => ev.preventDefault();
  results.onclick = (ev) => {
    const btn = ev.target.closest('[data-third-id]');
    if (!btn) return;
    const id = btn.getAttribute('data-third-id') || '';
    const propTag = btn.getAttribute('data-prop-tag') || '';
    hidden.value = id;
    const third = getThirdById(state, id);
    if (propTag && third) {
      input.value = `[${propTag}] ${thirdDisplay(third)}`;
    } else {
      input.value = third ? thirdDisplay(third) : '';
    }
    results.style.display = 'none';
    if (typeof onSelected === 'function') onSelected(id, propTag);
  };

  (window as any).initKeyboardAutocomplete({
    input,
    results,
    itemSelector: '[data-third-id]',
  });
}

function bindTxLineThirdSearches(mode = 'new') {
  const isEdit = mode === 'edit';
  const state = isEdit ? TX_EDIT_STATE : TX_STATE;
  if (!state?.lines?.length) return;

  state.lines.forEach((_, i) => {
    const base = isEdit ? `edit-tx-line-third-${i}` : `tx-line-third-${i}`;
    const hidden = document.getElementById(base) as HTMLInputElement;
    const input = document.getElementById(`${base}-search`) as HTMLInputElement;
    const results = document.getElementById(`${base}-results`);
    initLineThirdSearchInput({
      state,
      hidden,
      input,
      results,
      onSelected: (id, propTag) => {
        if (isEdit) updateEditTxLine(i, 'third_party_id', id);
        else updateTxLine(i, 'third_party_id', id);

        if (propTag) {
          const line = state.lines[i];
          if (line) {
            const currentDesc = String(line.description || '').trim();
            if (!currentDesc.startsWith('[')) {
              const newDesc = currentDesc ? `[${propTag}] ${currentDesc}` : `[${propTag}] `;
              if (isEdit) updateEditTxLine(i, 'description', newDesc);
              else updateTxLine(i, 'description', newDesc);
            }
          }
        }

        if (id) {
          setTimeout(() => {
            const line = state.lines[i];
            const acct = state.accountMap?.get(line?.account_id);
            const needsCruce = !!acct?.maneja_cruce;
            if (needsCruce) {
              const cruceInput = document.getElementById(isEdit ? `edit-tx-line-cruce-${i}` : `tx-line-cruce-${i}`);
              cruceInput?.focus();
            } else {
              const debitInput = document.getElementById(isEdit ? `edit-tx-line-debit-${i}` : `tx-line-debit-${i}`);
              debitInput?.focus();
            }
          }, 30);
        }
      }
    });

    input?.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) {
        if (!results || results.style.display === 'none') {
          e.preventDefault();
          const line = state.lines[i];
          const acct = state.accountMap?.get(line?.account_id);
          const needsCruce = !!acct?.maneja_cruce;
          if (needsCruce) {
            document.getElementById(isEdit ? `edit-tx-line-cruce-${i}` : `tx-line-cruce-${i}`)?.focus();
          } else {
            document.getElementById(isEdit ? `edit-tx-line-debit-${i}` : `tx-line-debit-${i}`)?.focus();
          }
        }
      }
    });
  });
}

function renderAccountSearchResults(state, query = '') {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const list = Array.isArray(state?.accounts) ? state.accounts : [];
  return list
    .filter(a => {
      const isPostable = state.postableAccountIds.has(a.id);
      if (!isPostable) return false;
      if (!terms.length) return true;
      const hay = `${a.code || ''} ${a.name || ''}`.toLowerCase();
      return terms.every(term => hay.includes(term));
    })
    .slice(0, 30);
}

function initLineAccountSearchInput({ state, hidden, input, results, onSelected }) {
  if (!hidden || !input || !results) return;

  const paint = (query = '') => {
    const found = renderAccountSearchResults(state, query);
    if (!found.length) {
      results.innerHTML = '<div class="px-3 py-2 text-xs" style="color:#9CA3AF">Sin resultados</div>';
      return;
    }
    results.innerHTML = found.map(a => `
      <button type="button" data-account-id="${esc(a.id)}" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer">
        <div style="font-weight:600">${esc(a.code || '')}</div>
        <div style="font-size:12px;color:#6B7280">${esc(a.name || '')}</div>
      </button>
    `).join('');
  };

  const syncInputFromHidden = () => {
    const acct = state.accountMap.get(hidden.value);
    input.value = acct ? `${acct.code} - ${acct.name}` : '';
  };

  syncInputFromHidden();
  input.onfocus = () => {
    paint(input.value);
    results.style.display = 'block';
    input.select();
  };
  input.oninput = () => {
    if (hidden.value) {
      hidden.value = '';
      input.value = input.value.slice(-1); // Evitar que siga el texto autocompletado
    }
    if (typeof onSelected === 'function') onSelected('');
    paint(input.value);
    results.style.display = 'block';
  };
  input.onkeydown = (e) => {
    if (e.key === 'Escape') {
      results.style.display = 'none';
    }
  };
  input.onblur = () => setTimeout(() => { results.style.display = 'none'; }, 120);
  results.onmousedown = (ev) => ev.preventDefault();
  results.onclick = (ev) => {
    const btn = ev.target.closest('[data-account-id]');
    if (!btn) return;
    const id = btn.getAttribute('data-account-id') || '';
    hidden.value = id;
    const acct = state.accountMap.get(id);
    input.value = acct ? `${acct.code} - ${acct.name}` : '';
    results.style.display = 'none';
    if (typeof onSelected === 'function') onSelected(id);
  };

  (window as any).initKeyboardAutocomplete({
    input,
    results,
    itemSelector: '[data-account-id]',
  });
}

function bindTxLineAccountSearches(mode = 'new') {
  const isEdit = mode === 'edit';
  const state = isEdit ? TX_EDIT_STATE : TX_STATE;
  if (!state?.lines?.length) return;

  state.lines.forEach((_, i) => {
    const base = isEdit ? `edit-tx-line-account-${i}` : `tx-line-account-${i}`;
    const hidden = document.getElementById(base) as HTMLInputElement;
    const input = document.getElementById(`${base}-search`) as HTMLInputElement;
    const results = document.getElementById(`${base}-results`);
    initLineAccountSearchInput({
      state,
      hidden,
      input,
      results,
      onSelected: (id) => {
        if (isEdit) updateEditTxLine(i, 'account_id', id);
        else updateTxLine(i, 'account_id', id);
        if (id) {
          setTimeout(() => {
            const nextInputId = isEdit ? `edit-tx-line-third-${i}-search` : `tx-line-third-${i}-search`;
            document.getElementById(nextInputId)?.focus();
          }, 30);
        }
      }
    });

    input?.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) {
        if (!results || results.style.display === 'none') {
          e.preventDefault();
          document.getElementById(isEdit ? `edit-tx-line-third-${i}-search` : `tx-line-third-${i}-search`)?.focus();
        }
      }
    });
  });
}


async function openNuevaTxModal(initialOpts: any = null) {
  if (!can('canWrite')) return showToast('Sin permisos para registrar transacciones', 'error');
  (window as any).__txModalOpen = true;
  openModal('Nueva Transacci\u00f3n', '<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando datos...</div>', '', true);
  try {
    const [accounts, txTypes, terceros, branches, costCenters, _phProps, activeImports] = await Promise.all([
      API.getAccounts(true),
      API.getTxTypes(),
      API.getTerceros({}),
      pb.listAll('branches', { filter: 'active=true', ignoreBranch: true }),
      pb.listAll('cost_centers', { filter: 'active=true', sort: 'code' }),
      ensurePhPropertiesForTx(),
      ensureActiveImportsForTx(),
    ]);
    const user = pb.currentUser;
    let allowedBranches = branches;
    if (user && user.allowed_branches && user.allowed_branches.length > 0) {
      allowedBranches = branches.filter((b: any) => user.allowed_branches.includes(b.id));
    }
    const activeBranchId = localStorage.getItem('active_branch_id') || 'TODAS';
    const defaultBranchId = (activeBranchId !== 'TODAS') ? activeBranchId : (user?.default_branch_id || (allowedBranches[0]?.id || ''));

    const parentCodes = new Set(accounts.map(a => a.parent_code).filter(Boolean));
    const postableAccountIds = new Set(
      accounts.filter(a => !parentCodes.has(a.code)).map(a => a.id)
    );
    const accountMap = new Map(accounts.map(a => [a.id, a]));
    const isInitImport = Boolean(initialOpts?.is_import || initialOpts?.import_id);
    TX_STATE = {
      accounts,
      txTypes,
      terceros,
      branches: allowedBranches,
      costCenters,
      lines: [],
      postableAccountIds,
      accountMap,
      inModal: true,
      activeImports,
      isImport: isInitImport,
      selectedImportId: initialOpts?.import_id || '',
      importConcept: initialOpts?.import_concept || 'fob',
      defaultConcept: initialOpts?.import_concept || 'fob',
      importInvoiceRef: initialOpts?.import_invoice_ref || '',
      importTrm: initialOpts?.import_trm || null,
      onSavedCallback: initialOpts?.onSaved || null,
    };
    (window as any).TX_STATE = TX_STATE;

    const body = `
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border-b" style="border-color:#F3F4F6">
        <div class="form-group"><label class="form-label">Tipo / Serie</label><select id="tx-type" class="form-input">${buildTxTypeOptions(txTypes)}</select></div>
        <div class="form-group"><label class="form-label">Consecutivo</label><input id="tx-number" class="form-input" readonly placeholder="Auto"></div>
        <div class="form-group"><label class="form-label">Fecha</label><input id="tx-date" type="date" class="form-input" value="${todayStr()}"></div>
        <div class="form-group"><label class="form-label">Vencimiento</label><input id="tx-due-date" type="date" class="form-input" value="${todayStr()}"></div>
        
        <div class="form-group md:col-span-2">
          <label class="form-label">Tercero</label>
          <div class="flex gap-2">
            <div id="tx-third-search-wrap" class="relative" style="flex:1">
              <input id="tx-third-search" class="form-input" autocomplete="off" placeholder="Buscar tercero por documento o nombre">
              <input id="tx-third" type="hidden" value="">
              <div id="tx-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
            </div>
            <button class="btn btn-outline btn-sm" id="btn-cartera" title="Ver saldo de cartera del tercero" style="white-space:nowrap;border-color:#7C3AED;color:#7C3AED" disabled>
              <i class="fas fa-file-invoice-dollar"></i> Cartera
            </button>
            <button class="btn btn-outline btn-sm" id="btn-new-third-from-tx" title="Crear nuevo tercero" style="white-space:nowrap;border-color:#16A34A;color:#16A34A">
              <i class="fas fa-user-plus"></i>
            </button>
          </div>
        </div>
        <div class="form-group md:col-span-2"><label class="form-label">Descripción <span style="color:#EF4444">*</span></label><input id="tx-desc" class="form-input" placeholder="Descripción o comentario del comprobante (requerido)"></div>
        <div class="form-group"><label class="form-label">Sucursal</label><select id="tx-branch" class="form-input">${allowedBranches.map(b => `<option value="${esc(b.id)}" ${b.id === defaultBranchId ? 'selected' : ''}>${esc(b.code)} - ${esc(b.name)}</option>`).join('')}</select></div>
        <div class="form-group">
          <label class="form-label">Libro Contable</label>
          <select id="tx-book-type" class="form-input">
            <option value="both" selected>NIIF y Local</option>
            <option value="local">Solo Local</option>
            <option value="niif">Solo NIIF</option>
          </select>
        </div>
        ${buildImportHeaderHtml(activeImports, initialOpts || {}, 'tx')}
      </div>
      <div class="p-4">
        <div class="flex items-center justify-between mb-3">
          <h4 class="font-bold text-sm" style="color:#0D2137">L\u00edneas contables</h4>
          <button class="btn btn-outline btn-sm" id="btn-add-line" onclick="addTxLine()"><i class="fas fa-plus"></i> Agregar l\u00ednea</button>
        </div>
        <div id="tx-lines"></div>
        <div id="tx-balance" class="balance-indicator balance-err mt-3"><i class="fas fa-triangle-exclamation"></i> Descuadrada</div>
      </div>`;

    const footer = `
      <button class="btn btn-outline" id="btn-close-tx-modal" onclick="_closeTxModal()">Cancelar</button>
      <button class="btn btn-outline" onclick="saveTransaction(false)" style="border-color:#D97706;color:#D97706"><i class="fas fa-file-pen"></i> Guardar Borrador</button>
      ${can('canApprove') ? `<button class="btn btn-primary" onclick="saveTransaction(true)"><i class="fas fa-check-circle"></i> Guardar y Aprobar</button>` : ''}`;

    openModal('Nueva Transacci\u00f3n', body, footer, true);

    setTimeout(async () => {
      bindNewTxModalEvents();
      await refreshConsecutive();
      addTxLine();
      addTxLine();
    }, 0);
  } catch (err) {
    (window as any).__txModalOpen = false;
    openModal('Error al cargar', `<p class="p-4 text-sm" style="color:#EF4444">${esc(err.message)}</p>`,
      '<button class="btn btn-outline" onclick="_closeTxModal()">Cerrar</button>', false);
  }
}

function bindNewTxModalEvents() {
  const typeEl = $('#tx-type');
  const addLineBtn = $('#btn-add-line');
  const thirdEl = $('#tx-third');
  const carteraBtn = $('#btn-cartera');
  const btnNewThird = $('#btn-new-third-from-tx');
  if (typeEl) typeEl.onchange = refreshConsecutive;
  if (addLineBtn) {
    addLineBtn.onclick = (e) => {
      e.preventDefault();
      addTxLine();
    };
  }
  if (btnNewThird) {
    btnNewThird.onclick = () => {
      // Guardar estado visual del modal
      const prevTitle  = $('#modal-title')?.innerHTML || '';
      const prevBody   = $('#modal-body')?.innerHTML  || '';
      const prevFooter = $('#modal-footer')?.innerHTML || '';
      const isWide     = $('#modal-box')?.classList.contains('wide') || false;

      // Valores del form para restaurarlos
      const fType    = ($('#tx-type') as HTMLSelectElement)?.value || '';
      const fNum     = ($('#tx-number') as HTMLInputElement)?.value || '';
      const fDate    = ($('#tx-date') as HTMLInputElement)?.value || '';
      const fDesc    = ($('#tx-desc') as HTMLInputElement)?.value || '';
      const fDueDate = ($('#tx-due-date') as HTMLInputElement)?.value || ($('#tx-date') as HTMLInputElement)?.value || todayStr();
      const fBook    = ($('#tx-book-type') as HTMLSelectElement)?.value || 'both';
      const fIsImport = ($('#tx-is-import') as HTMLInputElement)?.checked || false;
      const fImpId   = ($('#tx-import-id') as HTMLSelectElement)?.value || '';
      const fImpRef  = ($('#tx-import-invoice-ref') as HTMLInputElement)?.value || '';
      const fImpTrm  = ($('#tx-import-trm') as HTMLInputElement)?.value || '';

      const restoreTxModal = (newThird = null) => {
        openModal(prevTitle, prevBody, prevFooter, isWide);
        setTimeout(() => {
          const nType = $('#tx-type') as HTMLSelectElement;
          const nNum  = $('#tx-number') as HTMLInputElement;
          const nDate = $('#tx-date') as HTMLInputElement;
          const nThird = $('#tx-third') as HTMLInputElement;
          const nThirdLabel = $('#tx-third-search') as HTMLInputElement;
          const nDesc = $('#tx-desc') as HTMLInputElement;
          const nDueDate = $('#tx-due-date') as HTMLInputElement;
          const nBook = $('#tx-book-type') as HTMLSelectElement;
          const nIsImport = $('#tx-is-import') as HTMLInputElement;
          const nImpId = $('#tx-import-id') as HTMLSelectElement;
          const nImpRef = $('#tx-import-invoice-ref') as HTMLInputElement;
          const nImpTrm = $('#tx-import-trm') as HTMLInputElement;

          if (nType) nType.value = fType;
          if (nNum)  nNum.value = fNum;
          if (nDate) nDate.value = fDate;
          if (nDesc) nDesc.value = fDesc;
          if (nDueDate) nDueDate.value = fDueDate;
          if (nBook) nBook.value = fBook;
          if (nIsImport) {
            nIsImport.checked = fIsImport;
            (window as any).toggleTxImportMode(fIsImport, 'tx');
          }
          if (nImpId) nImpId.value = fImpId;
          if (nImpRef) nImpRef.value = fImpRef;
          if (nImpTrm) nImpTrm.value = fImpTrm;
          
          if (nThird && newThird) {
            nThird.value = newThird.id;
            if (nThirdLabel) nThirdLabel.value = `${newThird.doc_number||''} - ${newThird.name||''}`;
            const cBtn = $('#btn-cartera') as HTMLButtonElement;
            if (cBtn) cBtn.disabled = false;
          }
          bindNewTxModalEvents();
          (window as any).__txModalOpen = true;
          renderTxLines(true); // Restaurar líneas contables en el dom visual
        }, 30);
      };

      (window as any).openTerceroForm(null, async (newThird: any) => {
        try {
          TX_STATE.terceros = await API.getTerceros({});
        } catch (e) {
          console.error("Error refreshing third parties list:", e);
        }
        restoreTxModal(newThird);
      }, () => {
        restoreTxModal(null);
      });
    };
  }
  
  initThirdSearchInput({
    state: TX_STATE,
    hiddenId: 'tx-third',
    inputId: 'tx-third-search',
    resultsId: 'tx-third-results',
    onSelected: (thirdId) => {
      if (carteraBtn) carteraBtn.disabled = !thirdId;
      if (thirdId) $('#tx-desc')?.focus();
    }
  });

  $('#tx-date')?.addEventListener('change', () => {
    const dateVal = ($('#tx-date') as HTMLInputElement)?.value;
    const dueDateEl = $('#tx-due-date') as HTMLInputElement;
    if (dueDateEl && dateVal && !dueDateEl.value) {
      dueDateEl.value = dateVal;
    }
    if (getSelectVal('tx-type')) refreshConsecutive();
  });

  if (thirdEl && carteraBtn) carteraBtn.disabled = !thirdEl.value;
  if (carteraBtn) carteraBtn.onclick = () => showCarteraModal(getSelectVal('tx-third'), { returnToPrevious: true });

  $('#tx-type')?.addEventListener('keydown', (e) => { if((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) { e.preventDefault(); $('#tx-date')?.focus(); }});
  $('#tx-date')?.addEventListener('keydown', (e) => { if((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) { e.preventDefault(); $('#tx-due-date')?.focus(); }});
  $('#tx-due-date')?.addEventListener('keydown', (e) => { if((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) { e.preventDefault(); $('#tx-third-search')?.focus(); }});
  $('#tx-third-search')?.addEventListener('keydown', (e) => {
    if((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) {
      const res = $('#tx-third-results');
      if (!res || res.style.display === 'none') {
        e.preventDefault();
        $('#tx-desc')?.focus();
      }
    }
  });
  $('#tx-desc')?.addEventListener('keydown', (e) => { if((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) { e.preventDefault(); $('#tx-line-account-0-search')?.focus(); }});
}

function _closeTxModal() {
  (window as any).__txModalOpen = false;
  closeModal();
}

(window as any).openAjusteModal = async function openAjusteModal(originalTxId, tipoAjuste = 'NC') {
  if (!can('canWrite')) return showToast('Sin permisos para registrar transacciones', 'error');
  (window as any).__txModalOpen = true;
  openModal('Generar Ajuste / Nota', '<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando datos originales...</div>', '', true);

  try {
    const [originalTx, originalLines, accounts, txTypes, terceros] = await Promise.all([
      pb.get('transactions', originalTxId, { expand: 'tx_type_id' }),
      API.getTxLines(originalTxId),
      API.getAccounts(true),
      API.getTxTypes(),
      API.getTerceros({}),
      ensurePhPropertiesForTx(),
    ]);

    const parentCodes = new Set(accounts.map(a => a.parent_code).filter(Boolean));
    const postableAccountIds = new Set(accounts.filter(a => !parentCodes.has(a.code)).map(a => a.id));
    const accountMap = new Map(accounts.map(a => [a.id, a]));

    const targetType = txTypes.find(t => t.code === tipoAjuste);
    if (!targetType) throw new Error(`No se encontró un tipo de transacción con código ${tipoAjuste} en tu configuración.`);

    TX_STATE = { accounts, txTypes, terceros, lines: [], postableAccountIds, accountMap, inModal: true };
    (window as any).TX_STATE = TX_STATE;
    
    // Invertir saldos por defecto si es Nota Crédito (para revertir la cuenta por cobrar/ingreso)
    const isInvert = (tipoAjuste === 'NC');
    
    TX_STATE.lines = originalLines.map(l => ({
      account_id: l.account_id,
      third_party_id: l.third_party_id || originalTx.third_party_id || '',
      debit: isInvert ? Number(l.credit || 0) : Number(l.debit || 0),
      credit: isInvert ? Number(l.debit || 0) : Number(l.credit || 0),
      description: l.description || '',
      cross_doc_ref: originalTx.number || originalTx.id, // Se cruza con el documento original
      ret_base: '',
      ret_rate: ''
    }));

    const conceptSelector = `
      <div class="form-group md:col-span-4" style="background:#FEF2F2; padding:12px; border-radius:8px; border:1px solid #FECACA">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
          <label class="form-label mb-0" style="color:#991B1B"><i class="fas fa-asterisk"></i> Concepto de Corrección DIAN</label>
          <label class="flex items-center gap-2 text-xs font-bold text-red-900 cursor-pointer select-none bg-red-100/80 px-2 py-1 rounded border border-red-300">
            <input type="checkbox" id="tx-dian-sin-ref" class="w-4 h-4 accent-red-600 rounded cursor-pointer">
            <span>Nota SIN Referencia a Factura (Sin CUFE)</span>
          </label>
        </div>
        <select id="tx-dian-concept" class="form-input" style="border-color:#FCA5A5">
          <option value="">-- Selecciona el motivo de ajuste --</option>
          <option value="1">1 - Devolución de parte de los bienes</option>
          <option value="2">2 - Anulación de factura electrónica</option>
          <option value="3">3 - Rebaja total aplicada</option>
          <option value="4">4 - Descuento total aplicado</option>
          <option value="5">5 - Rescisión: nulidad por falta de requisitos / Otros</option>
          <option value="6">6 - Otros (Especificar en descripción)</option>
        </select>
      </div>
    `;

    let origCufe = '';
    if (originalTxId) {
      try {
        const einvs = await pb.listAll('einvoice_docs', { filter: `tx_id="${pb.escapeFilterValue(originalTxId)}"` }).catch(() => []);
        if (einvs && einvs.length && einvs[0].cufe) {
          origCufe = einvs[0].cufe;
        }
      } catch (_) {}
    }
    const docTypeName = tipoAjuste === 'NC' ? 'Nota Crédito' : (tipoAjuste === 'ND' ? 'Nota Débito' : 'Nota de Ajuste');
    const txNumStr = originalTx.number || originalTx.id || '';
    const cufeStr = origCufe || 'No disponible';
    const defaultTxDesc = `${docTypeName} referente a la Factura Electrónica N° ${txNumStr}. CUFE: ${cufeStr}`;

    const body = `
      <div class="p-3 mb-4 rounded bg-blue-50 text-blue-800 text-sm border border-blue-200 flex items-center">
        <i class="fas fa-info-circle mr-2 text-lg"></i> 
        <div>Generando Ajuste (<strong>${tipoAjuste}</strong>) clonado a partir del documento <strong>${originalTx.number || originalTx.id}</strong>.</div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border-b" style="border-color:#F3F4F6">
        <div class="form-group"><label class="form-label">Tipo / Serie</label>
          <select id="tx-type" class="form-input" disabled><option value="${targetType.id}">${targetType.prefix} - ${targetType.name}</option></select>
        </div>
        <div class="form-group"><label class="form-label">Consecutivo</label><input id="tx-number" class="form-input" readonly placeholder="Auto"></div>
        <div class="form-group"><label class="form-label">Fecha</label><input id="tx-date" type="date" class="form-input" value="${todayStr()}"></div>
        <div class="form-group">
          <label class="form-label">Tercero</label>
          <div class="flex gap-2">
            <div id="tx-third-search-wrap" class="relative" style="flex:1">
              <input id="tx-third-search" class="form-input" autocomplete="off" placeholder="Buscar tercero...">
              <input id="tx-third" type="hidden" value="${originalTx.third_party_id || ''}">
              <div id="tx-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
            </div>
          </div>
        </div>
        <div class="form-group md:col-span-3"><label class="form-label">Descripción</label><input id="tx-desc" class="form-input" value="${esc(defaultTxDesc)}"></div>
        <div class="form-group">
          <label class="form-label">Libro Contable</label>
          <select id="tx-book-type" class="form-input">
            <option value="both" ${originalTx.book_type !== 'local' && originalTx.book_type !== 'niif' ? 'selected' : ''}>NIIF y Local</option>
            <option value="local" ${originalTx.book_type === 'local' ? 'selected' : ''}>Solo Local</option>
            <option value="niif" ${originalTx.book_type === 'niif' ? 'selected' : ''}>Solo NIIF</option>
          </select>
        </div>
        ${conceptSelector}
      </div>
      <div class="p-4">
        <div class="flex items-center justify-between mb-3">
          <h4 class="font-bold text-sm" style="color:#0D2137">Líneas contables</h4>
          <button class="btn btn-outline btn-sm" id="btn-add-line" onclick="addTxLine()"><i class="fas fa-plus"></i> Agregar línea</button>
        </div>
        <div id="tx-lines"></div>
        <div id="tx-balance" class="balance-indicator balance-err mt-3"><i class="fas fa-triangle-exclamation"></i> Descuadrada</div>
      </div>`;

    const footer = `
      <button class="btn btn-outline" id="btn-close-tx-modal" onclick="_closeTxModal()">Cancelar</button>
      <button class="btn btn-outline" onclick="saveTransaction(false)" style="border-color:#D97706;color:#D97706"><i class="fas fa-file-pen"></i> Guardar Borrador</button>
      ${can('canApprove') ? `<button class="btn btn-primary" onclick="saveTransaction(true)"><i class="fas fa-check-circle"></i> Guardar y Aprobar</button>` : ''}`;

    openModal('Generar Ajuste / Nota', body, footer, true);

    setTimeout(async () => {
      bindNewTxModalEvents();
      // Set consecutive for the target type
      setInputVal('tx-number', previewTxNumber(targetType, ($('#tx-date') as HTMLInputElement)?.value));

      renderTxLines(true);
      
      const hidden = document.getElementById('tx-third') as HTMLInputElement;
      if (hidden && hidden.value) {
        const t = terceros.find(x => x.id === hidden.value);
        if (t) (document.getElementById('tx-third-search') as HTMLInputElement).value = `${t.doc_number || ''} - ${t.name || ''}`.trim();
      }
    }, 0);

  } catch (err) {
    (window as any).__txModalOpen = false;
    openModal('Error al cargar', `<p class="p-4 text-sm" style="color:#EF4444">${esc(err.message)}</p>`, '<button class="btn btn-outline" onclick="_closeTxModal()">Cerrar</button>', false);
  }
}

async function renderNuevaTx(c) {
  const getContainer = (window as any).getPageContainer || ((x: any, k: string) => x || document.getElementById('tab-pane-' + k));
  c = getContainer(c, 'consulta-tx');
  if (!c) return;
  c.innerHTML = `<div class="p-8 text-center" style="color:#9CA3AF">Cargando datos...</div>`;
  try {
    const [accounts, txTypes, terceros, _phProps, activeImports] = await Promise.all([
      API.getAccounts(true),
      API.getTxTypes(),
      API.getTerceros({}),
      ensurePhPropertiesForTx(),
      ensureActiveImportsForTx(),
    ]);
    const parentCodes = new Set(accounts.map(a => a.parent_code).filter(Boolean));
    const postableAccountIds = new Set(
      accounts.filter(a => !parentCodes.has(a.code)).map(a => a.id)
    );
    const accountMap = new Map(accounts.map(a => [a.id, a]));
    TX_STATE = { accounts, txTypes, terceros, lines: [], postableAccountIds, accountMap, inModal: false, activeImports, isImport: false };
    (window as any).TX_STATE = TX_STATE;

    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="text-lg font-bold" style="color:#0D2137">Nueva Transacción</h3>
          <span class="badge badge-blue text-[11px] font-semibold">Partida Doble</span>
          ${((window as any).gravyInfoTip || (() => ''))({
            title: 'Registro Contable por Partida Doble',
            normative: 'Decreto 2649/93 · NIIF',
            whatIs: 'Comprobante manual o asistido con líneas débito y crédito balanceadas.',
            purpose: 'Registrar asientos contables, ajustes, causaciones o cruces de cartera con trazabilidad por tercero y centro de costo.',
            howItWorks: 'Selecciona tipo/serie, tercero y agrega líneas PUC hasta que la diferencia (Débito - Crédito) sea cero.',
          })}
        </div>
      </div>

      <div class="bg-white rounded-2xl border p-5 mb-4" style="border-color:#F0F0F0">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="form-group"><label class="form-label">Tipo / Serie</label><select id="tx-type" class="form-input">${buildTxTypeOptions(txTypes)}</select></div>
          <div class="form-group"><label class="form-label">Consecutivo</label><input id="tx-number" class="form-input" readonly placeholder="Auto"></div>
          <div class="form-group"><label class="form-label">Fecha</label><input id="tx-date" type="date" class="form-input" value="${todayStr()}"></div>
          <div class="form-group"><label class="form-label">Vencimiento</label><input id="tx-due-date" type="date" class="form-input" value="${todayStr()}"></div>
          <div class="form-group md:col-span-2">
            <label class="form-label">Tercero</label>
            <div class="flex gap-2">
              <div id="tx-third-search-wrap" class="relative" style="flex:1">
                <input id="tx-third-search" class="form-input" autocomplete="off" placeholder="Buscar tercero por documento o nombre">
                <input id="tx-third" type="hidden" value="">
                <div id="tx-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:20"></div>
              </div>
              <button class="btn btn-outline btn-sm" id="btn-cartera" title="Ver saldo de cartera del tercero" style="white-space:nowrap;border-color:#7C3AED;color:#7C3AED" disabled>
                <i class="fas fa-file-invoice-dollar"></i> Cartera
              </button>
            </div>
          </div>
          <div class="form-group md:col-span-2"><label class="form-label">Descripción <span style="color:#EF4444">*</span></label><input id="tx-desc" class="form-input" placeholder="Descripción o comentario del comprobante (requerido)"></div>
          <div class="form-group">
            <label class="form-label">Libro Contable</label>
            <select id="tx-book-type" class="form-input">
              <option value="both" selected>NIIF y Local</option>
              <option value="local">Solo Local</option>
              <option value="niif">Solo NIIF</option>
            </select>
          </div>
          ${buildImportHeaderHtml(activeImports, {}, 'tx')}
        </div>
      </div>

      <div class="bg-white rounded-2xl border p-5" style="border-color:#F0F0F0">
        <div class="flex items-center justify-between mb-4">
          <h4 class="font-bold" style="color:#0D2137">Líneas contables</h4>
          ${can('canWrite') ? '<button class="btn btn-outline btn-sm" id="btn-add-line" onclick="addTxLine()"><i class="fas fa-plus"></i> Agregar línea</button>' : ''}
        </div>
        <div id="tx-lines"></div>
        <div class="flex flex-wrap items-center justify-between mt-4 gap-3">
          <div id="tx-balance" class="balance-indicator balance-err"><i class="fas fa-triangle-exclamation"></i> Descuadrada</div>
          ${can('canWrite') ? '<button class="btn btn-primary" id="btn-save-tx"><i class="fas fa-floppy-disk"></i> Guardar Transacción</button>' : ''}
        </div>
      </div>`;

    bindNewTxModalEvents();
    $('#btn-save-tx')?.addEventListener('click', saveTransaction);

    await refreshConsecutive();
    addTxLine();
    addTxLine();
  } catch (err) {
    c.innerHTML = `<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

// Construye opciones del selector de tipo agrupadas por código con <optgroup>
function buildTxTypeOptions(txTypes) {
  const groups = new Map();
  for (const t of txTypes) {
    if (!groups.has(t.code)) groups.set(t.code, []);
    groups.get(t.code).push(t);
  }
  const parts = [];
  parts.push(`<option value="" disabled selected>Seleccione tipo de transacción...</option>`);
  for (const [code, series] of groups) {
    if (series.length === 1) {
      const t = series[0];
      parts.push(`<option value="${esc(t.id)}">${esc(t.prefix)} — ${esc(t.name)}</option>`);
    } else {
      // Múltiples series: usar optgroup
      const label = `${esc(code)} — ${esc(series[0].name.replace(/ ?[\-–—].*$/, '').trim())}`;
      parts.push(`<optgroup label="${label}">${series.map(t => `<option value="${esc(t.id)}">[${esc(t.prefix)}] ${esc(t.name)}</option>`).join('')}</optgroup>`);
    }
  }
  return parts.join('');
}

// Construye el número de comprobante sugerido según el modo de numeración de la serie
function previewTxNumber(tt: any, dateVal?: string): string {
  const prefix = tt.prefix || tt.code || 'TX';
  if (tt.numbering_mode === 'period') {
    const docDate = dateVal || todayStr();
    const periodTag = docDate.slice(0, 7).replace('-', '');
    let counters: any = {};
    try { counters = typeof tt.period_counters === 'string' ? JSON.parse(tt.period_counters || '{}') : (tt.period_counters || {}); } catch (_) {}
    const next = (Number(counters?.[periodTag]) || 0) + 1;
    return `${prefix}-${periodTag}-${String(next).padStart(6, '0')}`;
  }
  return `${prefix}-${String((tt.consecutive ?? 0) + 1).padStart(8, '0')}`;
}

async function refreshConsecutive() {
  const typeId = getSelectVal('tx-type');
  const tt = TX_STATE.txTypes.find(t => t.id === typeId);
  if (!tt) return;
  setInputVal('tx-number', previewTxNumber(tt, ($('#tx-date') as HTMLInputElement)?.value));
}

function addTxLine(row: any = null) {
  // Solo la primera línea hereda defaultConcept si se abrió intencionalmente desde una etapa de importación;
  // las contrapartidas o líneas siguientes se crean con '-- Sin concepto --' ('')
  const isFirstLine = (!TX_STATE?.lines || TX_STATE.lines.length === 0);
  const initialConcept = (isFirstLine && TX_STATE?.defaultConcept) ? TX_STATE.defaultConcept : '';
  TX_STATE.lines.push(row || {
    account_id: '',
    third_party_id: '',
    cost_center_id: '',
    debit: 0,
    credit: 0,
    description: '',
    cross_doc_ref: '',
    ret_base: '',
    ret_rate: '',
    import_concept: initialConcept
  });
  renderTxLines(true);
}

function removeTxLine(i) {
  TX_STATE.lines.splice(i, 1);
  renderTxLines();
}

function autoAppendTxLineFrom(i) {
  const line = TX_STATE.lines[i];
  if (!line) return;
  const isLast = i === (TX_STATE.lines.length - 1);
  if (!isLast) return;
  const debit = Number(line.debit || 0);
  const credit = Number(line.credit || 0);
  const hasSingleSideAmount = (debit > 0 && credit <= 0) || (credit > 0 && debit <= 0);
  if (!line.account_id || !hasSingleSideAmount) return;
  addTxLine();
}

function handleTxLineDebitKeydown(e: KeyboardEvent, i: number, isEdit: boolean = false) {
  if (e.shiftKey) return;
  if (e.key === 'Enter' || e.key === 'Tab') {
    e.preventDefault();
    const state = isEdit ? TX_EDIT_STATE : TX_STATE;
    const line = state?.lines?.[i];
    const prefix = isEdit ? 'edit-tx-line' : 'tx-line';
    const debitVal = Number(line?.debit || 0);

    if (debitVal > 0) {
      const nextAcc = document.getElementById(`${prefix}-account-${i + 1}-search`);
      if (nextAcc) {
        nextAcc.focus();
      } else {
        if (isEdit) addEditTxLine();
        else addTxLine();
        setTimeout(() => {
          document.getElementById(`${prefix}-account-${i + 1}-search`)?.focus();
        }, 50);
      }
    } else {
      const creditInput = document.getElementById(`${prefix}-credit-${i}`) as HTMLInputElement;
      if (creditInput && !creditInput.disabled) {
        creditInput.focus();
        creditInput.select?.();
      }
    }
  }
}

function handleTxLineCreditKeydown(e: KeyboardEvent, i: number, isEdit: boolean = false) {
  if (e.shiftKey) return;
  if (e.key === 'Enter' || e.key === 'Tab') {
    e.preventDefault();
    const prefix = isEdit ? 'edit-tx-line' : 'tx-line';
    const nextAcc = document.getElementById(`${prefix}-account-${i + 1}-search`);
    if (nextAcc) {
      nextAcc.focus();
    } else {
      if (isEdit) addEditTxLine();
      else addTxLine();
      setTimeout(() => {
        document.getElementById(`${prefix}-account-${i + 1}-search`)?.focus();
      }, 50);
    }
  }
}

(window as any).handleTxLineDebitKeydown = handleTxLineDebitKeydown;
(window as any).handleTxLineCreditKeydown = handleTxLineCreditKeydown;

function editTxLineComment(i) {
  openLineComment(i, 'new');
}

function updateTxLine(i, field, value) {
  TX_STATE.lines[i][field] = value;
  if (field === 'debit' && Number(value) > 0) TX_STATE.lines[i].credit = 0;
  if (field === 'credit' && Number(value) > 0) TX_STATE.lines[i].debit = 0;
  if (field === 'account_id') {
    TX_STATE.lines[i].cross_doc_ref = '';
    TX_STATE.lines[i].ret_base = '';
    // Pre-fill default rate when a retention account is selected
    const acct = TX_STATE.accountMap.get(value);
    if (acct?.maneja_retenciones) {
      const tipos = (acct.tipos_retencion || '').split(',').filter(Boolean);
      TX_STATE.lines[i].ret_rate = String(defaultRetRate(tipos, acct));
    } else {
      TX_STATE.lines[i].ret_rate = '';
    }

    // Auto-detectar importación si la cuenta es de tránsito (ej: 14650596 -> IMP-96, 14650593 -> IMP-93)
    if (acct?.code && acct.code.startsWith('146505')) {
      const digits = acct.code.replace(/^146505/, '').trim();
      const importsList = Array.isArray(TX_STATE.activeImports) ? TX_STATE.activeImports : [];
      const matchedImp = importsList.find((imp: any) => {
        const numDigits = String(imp.number || '').replace(/\D/g, '');
        return (digits && numDigits === digits) || (digits && String(imp.number || '').toLowerCase().includes(digits.toLowerCase()));
      });
      if (matchedImp) {
        const chk = document.getElementById('tx-is-import') as HTMLInputElement;
        if (chk && !chk.checked) {
          chk.checked = true;
          (window as any).toggleTxImportMode(true, 'tx');
        }
        const impSel = document.getElementById('tx-import-id') as HTMLSelectElement;
        if (impSel) {
          impSel.value = matchedImp.id;
          (window as any).onTxImportSelected(matchedImp.id, 'tx');
        }
        if (!TX_STATE.lines[i].import_concept) {
          TX_STATE.lines[i].import_concept = 'fob';
        }
        (window as any).showToast?.(`Importación ${matchedImp.number} detectada por la cuenta ${acct.code}`, 'info');
      }
    }
    renderTxLines(value !== ''); // No repintar si el valor es vacío (el usuario está escribiendo)
  } else if (field === 'ret_base' || field === 'ret_rate') {
    // Update calculated display in-place — no full repaint needed
    const base = Number(TX_STATE.lines[i].ret_base || 0);
    const rate = Number(TX_STATE.lines[i].ret_rate  || 0);
    const el = document.getElementById(`ret-calc-${i}`);
    if (el) el.textContent = base && rate ? fmt(base * rate / 100) : '$0';
  } else if (field === 'debit' || field === 'credit') {
    // Update only the counterpart input in-place to avoid destroying focus.
    const counterField = field === 'debit' ? 'credit' : 'debit';
    const counterEl = document.getElementById(`tx-line-${counterField}-${i}`);
    if (counterEl) {
      const lock = Number(value) > 0;
      counterEl.disabled = lock;
      if (lock) counterEl.value = '';
    }
    updateTxBalance();
  } else {
    renderTxLines(false);
  }
}

function applyRetentionCalc(i) {
  const line = TX_STATE.lines[i];
  const base   = Number(line.ret_base || 0);
  const acct   = TX_STATE.accountMap.get(line.account_id);
  const tipos  = (acct?.tipos_retencion || '').split(',').filter(Boolean);
  const rate   = Number(line.ret_rate || defaultRetRate(tipos, acct) || 0);
  TX_STATE.lines[i].ret_rate = rate ? String(rate) : '';
  if (!base || !rate) return showToast('Ingresa la base gravable para calcular la retención', 'warning');
  const amount = Math.round(base * rate / 100);
  // Credit nature → retención registrada al haber (pasivo); debit nature → al debe (activo/deducible)
  if (acct?.nature === 'debit') {
    TX_STATE.lines[i].debit  = amount;
    TX_STATE.lines[i].credit = 0;
  } else {
    TX_STATE.lines[i].credit = amount;
    TX_STATE.lines[i].debit  = 0;
  }
  renderTxLines(true);
  autoAppendTxLineFrom(i);
  showToast(`Retención aplicada: ${fmt(amount)}`, 'success');
}

function updateTxBalance() {
  const decimals = typeof (window as any).getDecimalPlaces === 'function' ? (window as any).getDecimalPlaces() : 2;
  const factor = Math.pow(10, decimals);
  const totals = TX_STATE.lines.reduce((acc, l) => {
    acc.d += Number(l.debit || 0);
    acc.c += Number(l.credit || 0);
    return acc;
  }, { d: 0, c: 0 });

  const roundedD = Math.round((totals.d + Number.EPSILON) * factor) / factor;
  const roundedC = Math.round((totals.c + Number.EPSILON) * factor) / factor;
  const diff = Math.abs(roundedD - roundedC);
  const ok = diff < Math.pow(10, -decimals) && roundedD > 0;
  const b = $('#tx-balance');
  if (!b) return;
  b.className = `balance-indicator ${ok ? 'balance-ok' : 'balance-err'}`;
  b.innerHTML = ok
    ? `<i class="fas fa-check-circle"></i> Cuadrada: Débito ${fmt(roundedD)} = Crédito ${fmt(roundedC)}`
    : `<i class="fas fa-triangle-exclamation"></i> Diferencia: ${fmt(diff)}`;
}

function renderTxLines(repaint = true) {
  const isImportMode = !!(TX_STATE.isImport || ($('#tx-is-import') as HTMLInputElement)?.checked);
  const gridTemplate = isImportMode
    ? 'minmax(170px,210px) minmax(170px,210px) minmax(95px,115px) minmax(125px,145px) minmax(95px,110px) minmax(95px,110px) minmax(90px,110px) minmax(90px,110px) auto auto'
    : 'minmax(190px,220px) minmax(190px,220px) minmax(100px,120px) minmax(100px,120px) minmax(100px,120px) minmax(90px,110px) minmax(90px,110px) auto auto';

  if (repaint) {
    const html = TX_STATE.lines.map((line, i) => {
      const acct       = TX_STATE.accountMap.get(line.account_id);
      const needsThird  = !!acct?.requires_third_party;
      const needsCruce  = !!acct?.maneja_cruce;
      const needsRet    = !!acct?.maneja_retenciones;
      const hasComment  = !!String(line.description || '').trim();
      const tiposRet    = (acct?.tipos_retencion || '').split(',').filter(Boolean);
      const calcBase    = Number(line.ret_base || 0);
      const calcRate    = Number(line.ret_rate  !== '' ? line.ret_rate : (tiposRet.length ? defaultRetRate(tiposRet, acct) : 0));
      const calcAmount  = calcBase && calcRate ? fmt(calcBase * calcRate / 100) : '$0';
      const debitVal    = Number(line.debit || 0);
      const creditVal   = Number(line.credit || 0);
      const headerBranchId = getSelectVal('tx-branch');
      const lineBranchId = line.branch_id || headerBranchId || '';
      return `
      <div class="tx-line-row" data-i="${i}" style="display:grid;grid-template-columns:${gridTemplate};gap:8px;align-items:center">
        <div style="display:flex;flex-direction:column;gap:3px;min-width:0">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-list-tree" style="color:#334155;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#334155;white-space:nowrap">Cuenta contable</span>
            <span class="text-xs" style="color:#B91C1C">Obligatorio</span>
          </div>
          <div id="tx-line-account-${i}-wrap" class="relative">
            <input id="tx-line-account-${i}-search" class="form-input" style="font-size:13px" autocomplete="off" placeholder="Buscar cuenta...">
            <input id="tx-line-account-${i}" type="hidden" value="${esc(line.account_id || '')}">
            <div id="tx-line-account-${i}-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:220px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:20"></div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:3px;min-width:0">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-user-tag" style="color:#334155;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#334155;white-space:nowrap">Tercero línea</span>
            ${needsThird ? '<span class="text-xs" style="color:#B91C1C">Obligatorio</span>' : '<span class="text-xs" style="color:#94A3B8">Opcional</span>'}
          </div>
          <div id="tx-line-third-${i}-wrap" class="relative">
            <input id="tx-line-third-${i}-search" class="form-input" style="font-size:13px" autocomplete="off" placeholder="Buscar tercero de la línea">
            <input id="tx-line-third-${i}" type="hidden" value="${esc(line.third_party_id || '')}">
            <div id="tx-line-third-${i}-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:220px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:20"></div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:3px">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-link" style="color:#7C3AED;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#7C3AED;white-space:nowrap">Doc. de Cruce</span>
            ${needsCruce ? '<span class="text-xs font-bold" style="color:#B91C1C">Obligatorio</span>' : ''}
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <input id="tx-line-cruce-${i}" class="form-input" style="font-size:13px;${needsCruce && !line.cross_doc_ref ? 'border-color:#FCA5A5;' : ''}" ${needsCruce ? '' : 'disabled'} placeholder="${needsCruce ? 'N° Doc/Factura *' : 'N° factura'}" value="${esc(line.cross_doc_ref || '')}" oninput="updateTxLine(${i}, 'cross_doc_ref', this.value)" onkeydown="if((event.key==='Enter' || event.key==='Tab') && !event.shiftKey){ event.preventDefault(); document.getElementById('tx-line-debit-${i}')?.focus(); }">
            ${needsCruce ? `<button class="btn btn-outline btn-sm" style="padding:3px 8px;font-size:11px;border-color:#7C3AED;color:#7C3AED;flex-shrink:0" title="Consultar cartera de este tercero" onclick="showCarteraForLine(${i}, 'new')"><i class="fas fa-search"></i></button>` : ''}
          </div>
        </div>

        ${isImportMode ? `
        <div style="display:flex;flex-direction:column;gap:3px">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-boxes-stacked" style="color:#2563EB;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#2563EB;white-space:nowrap">Concepto Imp.</span>
          </div>
          <select class="form-input" style="font-size:12px;padding:4px 6px;height:32px;border-color:#93C5FD;background:#EFF6FF" onchange="updateTxLine(${i}, 'import_concept', this.value)">
            <option value="">-- Sin concepto --</option>
            <option value="fob" ${line.import_concept === 'fob' ? 'selected' : ''}>1. FOB Mercancía</option>
            <option value="freight" ${line.import_concept === 'freight' ? 'selected' : ''}>2. Flete Int.</option>
            <option value="insurance" ${line.import_concept === 'insurance' ? 'selected' : ''}>3. Seguro Int.</option>
            <option value="customs" ${line.import_concept === 'customs' ? 'selected' : ''}>4. Aduana / DIAN</option>
            <option value="local_carrier" ${line.import_concept === 'local_carrier' ? 'selected' : ''}>5. Transporte Local</option>
            <option value="local_other" ${line.import_concept === 'local_other' ? 'selected' : ''}>6. Otros Gastos</option>
            <option value="bank_fees" ${line.import_concept === 'bank_fees' ? 'selected' : ''}>7. Gastos Bancarios / Comisiones</option>
            <option value="payment" ${line.import_concept === 'payment' ? 'selected' : ''}>8. Pago / Abono (Informativo - Tesorería)</option>
            <option value="capitalization" ${line.import_concept === 'capitalization' ? 'selected' : ''}>9. Capitalización / Cierre Inventario</option>
          </select>
        </div>
        ` : ''}

        <div style="display:flex;flex-direction:column;gap:3px">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-building" style="color:#4B5563;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#4B5563;white-space:nowrap">Sucursal</span>
          </div>
          <select class="form-input" style="font-size:13px;padding:4px 8px;height:32px" onchange="updateTxLine(${i}, 'branch_id', this.value)">
            ${(TX_STATE.branches || []).map(b => `<option value="${esc(b.id)}" ${b.id === lineBranchId ? 'selected' : ''}>${esc(b.code)} - ${esc(b.name)}</option>`).join('')}
          </select>
        </div>

        <div style="display:flex;flex-direction:column;gap:3px">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-folder-tree" style="color:#4B5563;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#4B5563;white-space:nowrap">Centro Costo</span>
          </div>
          <select class="form-input" style="font-size:13px;padding:4px 8px;height:32px" onchange="updateTxLine(${i}, 'cost_center_id', this.value)">
            <option value="">-- Ninguno --</option>
            ${(TX_STATE.costCenters || []).map(cc => `<option value="${esc(cc.id)}" ${cc.id === line.cost_center_id ? 'selected' : ''}>${esc(cc.code)} - ${esc(cc.name)}</option>`).join('')}
          </select>
        </div>

        <input id="tx-line-debit-${i}" class="form-input text-right" ${creditVal > 0 ? 'disabled' : ''} value="${line.debit ? esc(line.debit) : ''}" placeholder="Débito" oninput="updateTxLine(${i}, 'debit', parseNum(this.value))" onkeydown="handleTxLineDebitKeydown(event, ${i}, false)" onblur="autoAppendTxLineFrom(${i})">
        <input id="tx-line-credit-${i}" class="form-input text-right" ${debitVal > 0 ? 'disabled' : ''} value="${line.credit ? esc(line.credit) : ''}" placeholder="Crédito" oninput="updateTxLine(${i}, 'credit', parseNum(this.value))" onkeydown="handleTxLineCreditKeydown(event, ${i}, false)" onblur="autoAppendTxLineFrom(${i})">

        <button class="btn btn-outline btn-sm" title="Comentario por registro" style="${hasComment ? 'border-color:#16A34A;color:#16A34A;background:#F0FDF4' : 'border-color:#64748B;color:#334155'}" onclick="editTxLineComment(${i})"><i class="fas fa-comment-dots"></i></button>
        <button class="btn btn-danger btn-sm" onclick="removeTxLine(${i})"><i class="fas fa-xmark"></i></button>
      </div>
      ${needsRet ? `
      <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:-2px 0 6px 0;padding:7px 10px;background:#FFFBEB;border-left:3px solid #D97706;border-radius:0 6px 6px 0">
        <i class="fas fa-percent" style="color:#D97706;font-size:11px"></i>
        <span class="text-xs font-semibold" style="color:#92400E;white-space:nowrap">Calculadora de Retención</span>
         ${tiposRet.map(t => `<span class="badge" style="background:#FEF3C7;color:#92400E;font-size:10px">${retRateLabel(t, acct)}</span>`).join('')}
        <span class="text-xs" style="color:#92400E">Base:</span>
        <input class="form-input" style="max-width:140px;font-size:13px" type="number" min="0" step="1" placeholder="Base gravable"
               value="${esc(line.ret_base || '')}" oninput="updateTxLine(${i}, 'ret_base', this.value)">
        <span class="text-xs" style="color:#92400E">×</span>
         <span class="badge" style="background:#FDE68A;color:#92400E;font-size:11px">${esc(calcRate)}%</span>
        <span class="text-xs" style="color:#92400E">=</span>
        <span id="ret-calc-${i}" class="text-sm font-bold" style="color:#D97706;min-width:70px">${calcAmount}</span>
        <button class="btn btn-sm" style="background:#D97706;color:#fff;padding:4px 10px;font-size:12px" onclick="applyRetentionCalc(${i})">
          <i class="fas fa-check"></i> Aplicar al comprobante
        </button>
      </div>` : ''}`;
    
    }).join('');
    $('#tx-lines').innerHTML = html || '<p style="color:#9CA3AF">Agrega al menos una línea.</p>';
    bindTxLineThirdSearches('new');
    bindTxLineAccountSearches('new');
  }

  updateTxBalance();
}

// ── Cartera: saldo de documentos de cruce por tercero ────────────────────────
let CARTERA_MODAL_PREV = null;
let CARTERA_CONTEXT = 'new';
let CARTERA_TARGET_LINE = null; // índice de línea destino al abrir cartera desde lupa de línea

function closeCarteraModal() {
  CARTERA_TARGET_LINE = null;
  if (CARTERA_MODAL_PREV) {
    const prev = CARTERA_MODAL_PREV;
    CARTERA_MODAL_PREV = null;
    openModal(prev.title, prev.body, prev.footer, prev.wide);
    if (prev.editForm) {
      const d = $('#edit-tx-date');
      const t = $('#edit-tx-third');
      const tLabel = $('#edit-tx-third-search');
      const x = $('#edit-tx-desc');
      if (d) d.value = prev.editForm.date || '';
      if (t) t.value = prev.editForm.third || '';
      if (tLabel) tLabel.value = prev.editForm.thirdLabel || '';
      if (x) x.value = prev.editForm.desc || '';
      if (TX_EDIT_STATE) TX_EDIT_STATE.selectedThird = prev.editForm.third || '';
      renderEditTxLines(true);
    }
    if (prev.newForm) {
      const nType = $('#tx-type');
      const nNum  = $('#tx-number');
      const nDate = $('#tx-date');
      const nThird = $('#tx-third');
      const nThirdLabel = $('#tx-third-search');
      const nDesc = $('#tx-desc');
      const nDueDate = $('#tx-due-date');
      if (nType  && prev.newForm.type)    nType.value    = prev.newForm.type;
      if (nNum)                           nNum.value     = prev.newForm.number || '';
      if (nDate)                          nDate.value    = prev.newForm.date   || '';
      if (nThird && prev.newForm.third)   nThird.value   = prev.newForm.third;
      if (nThirdLabel)                    nThirdLabel.value = prev.newForm.thirdLabel || '';
      if (nDesc)                          nDesc.value    = prev.newForm.desc   || '';
      if (nDueDate)                       nDueDate.value = prev.newForm.dueDate || prev.newForm.date || '';
      // Sync btn-cartera enabled state
      const btnCartera = $('#btn-cartera');
      if (btnCartera) btnCartera.disabled = !prev.newForm.third;
      bindNewTxModalEvents();
      renderTxLines(true);
    }
    bindEditCarteraEvents();
    return;
  }
  closeModal();
}

// Abre cartera desde botón lupa de una línea específica
function showCarteraForLine(lineIdx, ctx) {
  const state = ctx === 'edit' ? TX_EDIT_STATE : TX_STATE;
  const thirdId = state.lines[lineIdx]?.third_party_id ||
    (ctx === 'edit'
      ? ($('#edit-tx-third')?.value || TX_EDIT_STATE?.selectedThird)
      : getSelectVal('tx-third'));
  if (!thirdId) { showToast('Selecciona un tercero para esta línea o en el encabezado', 'warning'); return; }
  CARTERA_TARGET_LINE = lineIdx;
  CARTERA_CONTEXT = ctx;
  showCarteraModal(thirdId, { returnToPrevious: true, skipCtxOverride: true });
}

// ── Cartera PH por Conceptos: Estado y utilidades ───────────────────────────
let CARTERA_PH_CURRENT_PARTIES: any[] = [];
let CARTERA_PH_CONFIG: any = null;
let CARTERA_PH_SELECTED_THIRD: string = '';
let CARTERA_PH_CURRENT_TAB: string = 'ph'; // 'ph' | 'docs'

(window as any).switchCarteraTab = function(tabName: string) {
  CARTERA_PH_CURRENT_TAB = tabName;
  const panePh = document.getElementById('cartera-pane-ph');
  const paneDocs = document.getElementById('cartera-pane-docs');
  const btnPh = document.getElementById('tab-btn-cartera-ph');
  const btnDocs = document.getElementById('tab-btn-cartera-docs');

  if (panePh && paneDocs) {
    if (tabName === 'ph') {
      panePh.style.display = 'block';
      paneDocs.style.display = 'none';
      if (btnPh) {
        btnPh.className = 'px-4 py-2 text-xs font-bold border-b-2 border-blue-600 text-blue-700 bg-blue-50/50 flex items-center gap-2 cursor-pointer transition';
      }
      if (btnDocs) {
        btnDocs.className = 'px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 border-b-2 border-transparent flex items-center gap-2 cursor-pointer transition';
      }
    } else {
      panePh.style.display = 'none';
      paneDocs.style.display = 'block';
      if (btnPh) {
        btnPh.className = 'px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 border-b-2 border-transparent flex items-center gap-2 cursor-pointer transition';
      }
      if (btnDocs) {
        btnDocs.className = 'px-4 py-2 text-xs font-bold border-b-2 border-blue-600 text-blue-700 bg-blue-50/50 flex items-center gap-2 cursor-pointer transition';
      }
    }
  }
};

(window as any).onPhConceptAbonoChange = function(index: number, val: any) {
  const item = CARTERA_PH_CURRENT_PARTIES[index];
  if (!item) return;
  const num = Math.max(0, Math.min(item.amount, Number(parseNum(val) || 0)));
  item.abono = num;
  const inp = document.getElementById(`ph-abono-input-${index}`) as HTMLInputElement;
  if (inp && document.activeElement !== inp) {
    inp.value = num > 0 ? String(num) : '';
  }
  const chk = document.getElementById(`ph-abono-chk-${index}`) as HTMLInputElement;
  if (chk) chk.checked = num > 0;
  _updatePhCarteraTotalDisplay();
};

(window as any).togglePhConceptCheckbox = function(index: number, isChecked: boolean) {
  const item = CARTERA_PH_CURRENT_PARTIES[index];
  if (!item) return;
  item.abono = isChecked ? item.amount : 0;
  const inp = document.getElementById(`ph-abono-input-${index}`) as HTMLInputElement;
  if (inp) inp.value = item.abono > 0 ? String(item.abono) : '';
  _updatePhCarteraTotalDisplay();
};

(window as any).fillPhConceptFullAbono = function(index: number) {
  const item = CARTERA_PH_CURRENT_PARTIES[index];
  if (!item) return;
  item.abono = item.amount;
  const inp = document.getElementById(`ph-abono-input-${index}`) as HTMLInputElement;
  if (inp) inp.value = String(item.amount);
  const chk = document.getElementById(`ph-abono-chk-${index}`) as HTMLInputElement;
  if (chk) chk.checked = true;
  _updatePhCarteraTotalDisplay();
};

(window as any).fillAllPhAbonos = function() {
  CARTERA_PH_CURRENT_PARTIES.forEach((item, i) => {
    item.abono = item.amount;
    const inp = document.getElementById(`ph-abono-input-${i}`) as HTMLInputElement;
    if (inp) inp.value = String(item.amount);
    const chk = document.getElementById(`ph-abono-chk-${i}`) as HTMLInputElement;
    if (chk) chk.checked = true;
  });
  _updatePhCarteraTotalDisplay();
  showToast('Se asignó el saldo total a todos los conceptos.', 'info');
};

(window as any).clearAllPhAbonos = function() {
  CARTERA_PH_CURRENT_PARTIES.forEach((item, i) => {
    item.abono = 0;
    const inp = document.getElementById(`ph-abono-input-${i}`) as HTMLInputElement;
    if (inp) inp.value = '';
    const chk = document.getElementById(`ph-abono-chk-${i}`) as HTMLInputElement;
    if (chk) chk.checked = false;
  });
  const gInp = document.getElementById('ph-global-abono-amt') as HTMLInputElement;
  if (gInp) gInp.value = '';
  _updatePhCarteraTotalDisplay();
};

(window as any).autoDistributePhAbono = function() {
  const gInp = document.getElementById('ph-global-abono-amt') as HTMLInputElement;
  let remaining = Math.max(0, Number(parseNum(gInp?.value || '0')));
  if (remaining <= 0) {
    showToast('Ingresa un monto global mayor a 0 para distribuir.', 'warning');
    return;
  }

  // 1. Limpiar abonos previos
  CARTERA_PH_CURRENT_PARTIES.forEach(item => { item.abono = 0; });

  // 2. Orden de prelación legal (Ley 675 / Art 881 C.Co):
  //    1º: Intereses de mora (MORA) más antiguos
  //    2º: Sanciones y multas (SANC / MULT)
  //    3º: Cuotas extraordinarias (EXT)
  //    4º: Cuotas ordinarias de administración (ADM / GEN) por fecha más antigua
  //    5º: Otros conceptos
  const sortedIndices = CARTERA_PH_CURRENT_PARTIES.map((item, idx) => ({ item, idx }))
    .sort((a, b) => {
      const priority = (it: any) => {
        const c = String(it.conceptCode || '').toUpperCase();
        if (c === 'MORA') return 1;
        if (c.includes('SANC') || c.includes('MULT')) return 2;
        if (c === 'EXT') return 3;
        if (c === 'ADM') return 4;
        return 5;
      };
      const pDiff = priority(a.item) - priority(b.item);
      if (pDiff !== 0) return pDiff;
      const d1 = String(a.item.periodo || a.item.fechaDoc || '');
      const d2 = String(b.item.periodo || b.item.fechaDoc || '');
      return d1.localeCompare(d2);
    });

  for (const entry of sortedIndices) {
    if (remaining <= 0) break;
    const it = entry.item;
    const canCover = Math.min(remaining, it.amount);
    it.abono = canCover;
    remaining -= canCover;
  }

  // Refrescar inputs visuales
  CARTERA_PH_CURRENT_PARTIES.forEach((item, i) => {
    const inp = document.getElementById(`ph-abono-input-${i}`) as HTMLInputElement;
    if (inp) inp.value = item.abono > 0 ? String(item.abono) : '';
    const chk = document.getElementById(`ph-abono-chk-${i}`) as HTMLInputElement;
    if (chk) chk.checked = item.abono > 0;
  });

  _updatePhCarteraTotalDisplay();

  if (remaining > 0) {
    showToast(`Monto distribuido. Queda un excedente de ${fmt(remaining)} que se sugiere registrar como anticipo en cuenta 28.`, 'info');
  } else {
    showToast('Abono distribuido exitosamente por prelación legal.', 'success');
  }
};

function _updatePhCarteraTotalDisplay() {
  const total = CARTERA_PH_CURRENT_PARTIES.reduce((sum, it) => sum + (Number(it.abono) || 0), 0);
  const count = CARTERA_PH_CURRENT_PARTIES.filter(it => (Number(it.abono) || 0) > 0).length;
  const disp = document.getElementById('ph-total-abono-display');
  const cntDisp = document.getElementById('ph-selected-concepts-count');
  const btnApply = document.getElementById('btn-apply-ph-cartera') as HTMLButtonElement;
  if (disp) disp.textContent = fmt(total);
  if (cntDisp) cntDisp.textContent = String(count);
  if (btnApply) btnApply.disabled = total <= 0;
}

(window as any).applyPhConceptsToTx = function() {
  const itemsToApply = CARTERA_PH_CURRENT_PARTIES.filter(it => Number(it.abono || 0) > 0);
  if (!itemsToApply.length) {
    showToast('Debes seleccionar o ingresar un monto a abonar en al menos un concepto.', 'warning');
    return;
  }

  const inEdit = CARTERA_CONTEXT === 'edit' || (!!$('#edit-tx-lines') && !!TX_EDIT_STATE?.accountMap?.size);
  const state = inEdit ? TX_EDIT_STATE : TX_STATE;
  const rerender = inEdit ? renderEditTxLines : renderTxLines;
  const thirdId = CARTERA_PH_SELECTED_THIRD;

  // 1. Determinar cuenta de cartera (CxC 13) para copropiedades
  let cxcAcc = null;
  const phCxcCode = String(CARTERA_PH_CONFIG?.cxc_code || '130505').trim();
  cxcAcc = [...(state.accountMap?.values?.() || [])].find(a => String(a.code).trim() === phCxcCode);

  if (!cxcAcc) {
    cxcAcc = [...(state.accountMap?.values?.() || [])].find(a => String(a.code).startsWith('13') && a.maneja_cruce);
  }
  if (!cxcAcc && CARTERA_TARGET_LINE !== null && state.lines[CARTERA_TARGET_LINE]?.account_id) {
    cxcAcc = state.accountMap.get(state.lines[CARTERA_TARGET_LINE].account_id);
  }
  if (!cxcAcc) {
    cxcAcc = [...(state.accountMap?.values?.() || [])].find(a => a.maneja_cruce) || (state.accounts || [])[0];
  }

  const cxcAccountId = cxcAcc?.id || '';
  const headerBranchId = inEdit ? ($('#edit-tx-branch')?.value || '') : (getSelectVal('tx-branch') || '');

  // 2. Aplicar partidas por concepto a las líneas contables (Crédito a CxC)
  let isFirstLineTargeted = false;
  itemsToApply.forEach((item, idx) => {
    const crossRef = item.crossDocRef || `${item.invoiceNumber}-${item.conceptCode || 'GEN'}`;
    const desc = `Abono ${item.concepto || 'Cuota'} - Factura ${item.invoiceNumber}${item.propertyCode ? ` (Unidad ${item.propertyCode})` : ''}`;
    const creditAmt = Number(item.abono || 0);

    if (CARTERA_TARGET_LINE !== null && !isFirstLineTargeted && state.lines[CARTERA_TARGET_LINE]) {
      // Reemplaza la línea desde la cual se abrió la cartera
      const line = state.lines[CARTERA_TARGET_LINE];
      line.account_id = line.account_id || cxcAccountId;
      line.third_party_id = thirdId;
      line.cross_doc_ref = crossRef;
      line.description = desc;
      line.credit = creditAmt;
      line.debit = 0;
      isFirstLineTargeted = true;
    } else {
      // Busca si hay alguna línea en blanco al final para reusarla
      const emptyIdx = state.lines.findIndex(l => !l.account_id && !l.debit && !l.credit && !l.cross_doc_ref);
      if (emptyIdx !== -1) {
        const line = state.lines[emptyIdx];
        line.account_id = cxcAccountId;
        line.third_party_id = thirdId;
        line.cross_doc_ref = crossRef;
        line.description = desc;
        line.credit = creditAmt;
        line.debit = 0;
        line.branch_id = line.branch_id || headerBranchId;
      } else {
        state.lines.push({
          account_id: cxcAccountId,
          third_party_id: thirdId,
          cost_center_id: '',
          branch_id: headerBranchId,
          debit: 0,
          credit: creditAmt,
          description: desc,
          cross_doc_ref: crossRef,
          ret_base: '',
          ret_rate: '',
          import_concept: ''
        });
      }
    }
  });

  // 3. Revisar si el usuario seleccionó cuenta de contrapartida (Débito: Banco o Caja)
  const contrapartidaSelect = document.getElementById('ph-contrapartida-account') as HTMLSelectElement;
  const contraAccId = contrapartidaSelect?.value || '';
  const totalAbonado = itemsToApply.reduce((s, it) => s + Number(it.abono || 0), 0);

  if (contraAccId) {
    const contraAcc = state.accountMap.get(contraAccId);
    state.lines.push({
      account_id: contraAccId,
      third_party_id: thirdId,
      cost_center_id: '',
      branch_id: headerBranchId,
      debit: totalAbonado,
      credit: 0,
      description: `Recaudo cartera PH (${itemsToApply.length} concepto${itemsToApply.length > 1 ? 's' : ''}) - Doc. ${itemsToApply[0]?.invoiceNumber || ''}`,
      cross_doc_ref: '',
      ret_base: '',
      ret_rate: '',
      import_concept: ''
    });
  }

  CARTERA_TARGET_LINE = null;
  closeCarteraModal();
  rerender(true);
  showToast(`Se aplicaron ${itemsToApply.length} abono(s) por concepto a la transacción por total de ${fmt(totalAbonado)}`, 'success');
};

async function showCarteraModal(thirdId, opts = {}) {
    const { returnToPrevious = false, skipCtxOverride = false } = opts;
    if (!thirdId) return;
    const usingEdit = !!$('#edit-tx-third') && !!TX_EDIT_STATE?.accountMap?.size;
    if (!skipCtxOverride) {
      CARTERA_CONTEXT = (returnToPrevious || usingEdit) ? 'edit' : 'new';
    }
    const state = usingEdit ? TX_EDIT_STATE : TX_STATE;
    CARTERA_PH_SELECTED_THIRD = thirdId;

    let tercero = (state.terceros || []).find(t => t.id === thirdId);
    if (!tercero) {
      try {
        tercero = await pb.getOne('third_parties', thirdId);
      } catch (_) {}
    }
    let cruceAccountIds = new Set(
      [...(state.accountMap?.values?.() || [])]
        .filter(a => a.maneja_cruce)
        .map(a => a.id)
    );
    if (!cruceAccountIds.size) {
      try {
        const accounts = await API.getAccounts(true);
        cruceAccountIds = new Set(accounts.filter(a => a.maneja_cruce).map(a => a.id));
      } catch (_) {}
    }

    if (returnToPrevious && $('#modal-overlay')?.classList.contains('show')) {
      CARTERA_MODAL_PREV = {
        title: $('#modal-title')?.innerHTML || '',
        body: $('#modal-body')?.innerHTML || '',
        footer: $('#modal-footer')?.innerHTML || '',
        wide: $('#modal-box')?.classList.contains('wide') || false,
        editForm: {
          date: $('#edit-tx-date')?.value || '',
          third: $('#edit-tx-third')?.value || '',
          thirdLabel: $('#edit-tx-third-search')?.value || '',
          desc: $('#edit-tx-desc')?.value || '',
        },
        newForm: {
          type: $('#tx-type')?.value || '',
          number: $('#tx-number')?.value || '',
          date: $('#tx-date')?.value || '',
          third: $('#tx-third')?.value || '',
          thirdLabel: $('#tx-third-search')?.value || '',
          desc: $('#tx-desc')?.value || '',
          dueDate: $('#tx-due-date')?.value || $('#tx-date')?.value || '',
        },
      };
    } else {
      CARTERA_MODAL_PREV = null;
    }

    openModal(
      `<i class="fas fa-file-invoice-dollar mr-2" style="color:#7C3AED"></i>Cartera: ${esc(tercero?.name || thirdId)}`,
      `<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando movimientos de cartera...</div>`,
      `<button class="btn btn-outline" onclick="closeCarteraModal()">Cerrar</button>`,
      true
    );

    try {
      // 1. Consultar en paralelo:
      //    A. tx_lines contables de cruce general
      //    B. Partidas abiertas por concepto de PH para este tercero
      //    C. Configuración contable PH
      const safeId = pb.escapeFilterValue(thirdId);
      const isPhModuleActive = Boolean((window as any).ENABLED_MODULES?.has('copropiedades') || (window as any).ENABLED_MODULES?.has('full') || true);

      let linesPromise: Promise<any>;
      if (cruceAccountIds.size > 0) {
        linesPromise = pb.listAll('tx_lines', {
          filter: `third_party_id="${safeId}" && account_id.maneja_cruce=true && (tx_id.status="active" || tx_id.status="posted")`,
          expand: 'account_id,tx_id',
          sort: 'tx_id.date',
        }).catch(() => []);
      } else {
        linesPromise = Promise.resolve([]);
      }

      let phPartiesPromise: Promise<any[]> = Promise.resolve([]);
      let phCfgPromise: Promise<any> = Promise.resolve({});

      if (isPhModuleActive) {
        phPartiesPromise = API.getPhCarteraOpenPartiesByThird(thirdId).catch(() => []);
        phCfgPromise = API.getSetting('ph_config_v1').then(r => r ? JSON.parse(r) : {}).catch(() => ({}));
      }

      const [linesResult, phParties, phCfg] = await Promise.all([
        linesPromise,
        phPartiesPromise,
        phCfgPromise,
      ]);

      CARTERA_PH_CONFIG = phCfg || {};
      CARTERA_PH_CURRENT_PARTIES = (phParties || []).map(p => ({ ...p, abono: 0 }));

      // 2. Procesar documentos de cruce contables tradicionales
      const items = Array.isArray(linesResult) ? linesResult : (linesResult?.items || []);
      const docs = new Map();
      for (const l of items) {
        const txStatus = String(l.expand?.tx_id?.status || '').toLowerCase();
        if (txStatus === 'voided' || txStatus === 'draft') continue;
        const ref = (l.cross_doc_ref || '').trim();
        if (!ref) continue;
        if (!docs.has(ref)) {
          const acct = l.expand?.account_id;
          docs.set(ref, {
            ref,
            account: acct?.name || l.account_id,
            accountCode: acct?.code || '',
            accountNat: acct?.naturaleza || '',
            firstDate: l.expand?.tx_id?.date || '',
            debit: 0,
            credit: 0,
            txNumbers: new Set(),
          });
        }
        const d = docs.get(ref);
        d.debit  += Number(l.debit  || 0);
        d.credit += Number(l.credit || 0);
        if (l.expand?.tx_id?.number) d.txNumbers.add(l.expand.tx_id.number);
      }

      const isCreditNature = (code = '', nat = '') => {
        const n = String(nat || '').trim().toLowerCase();
        if (n === 'c' || n === 'credito' || n === 'crédito') return true;
        if (n === 'd' || n === 'debito' || n === 'débito') return false;
        const firstChar = String(code || '').trim()[0];
        return firstChar === '2' || firstChar === '3' || firstChar === '4';
      };

      const rows = [...docs.values()].map(d => {
        const isCred = isCreditNature(d.accountCode, d.accountNat);
        const netVal = isCred ? (d.credit - d.debit) : (d.debit - d.credit);
        const absSaldo = Math.abs(netVal);
        const esCancelado = absSaldo < 0.0001;
        const esAFavor = !esCancelado && netVal < 0;
        return { ...d, netVal, absSaldo, esCancelado, esAFavor };
      });

      const pendientes = rows.filter(r => !r.esCancelado);
      const cancelados = rows.filter(r => r.esCancelado);

      // 3. Determinar qué pestaña mostrar activada por defecto
      const hasPhParties = CARTERA_PH_CURRENT_PARTIES.length > 0;
      CARTERA_PH_CURRENT_TAB = hasPhParties ? 'ph' : 'docs';

      // 4. Renderizar HTML completo con pestañas y herramientas de abono
      const totalCarteraPh = CARTERA_PH_CURRENT_PARTIES.reduce((s, it) => s + (Number(it.amount) || 0), 0);
      const uniqueUnits = [...new Set(CARTERA_PH_CURRENT_PARTIES.map(it => it.propertyCode).filter(Boolean))].join(', ');

      // Cuentas de disponible para contrapartida automática (Caja 1105, Banco 1110)
      const availableAccs = [...(state.accountMap?.values?.() || [])].filter(a => {
        const c = String(a.code || '').trim();
        return (c.startsWith('1105') || c.startsWith('1110') || c.startsWith('1120')) && state.postableAccountIds.has(a.id);
      });

      const conceptBadge = (code: string) => {
        const c = String(code || '').toUpperCase();
        if (c === 'MORA') return '<span class="badge" style="background:#FEE2E2;color:#991B1B;font-weight:700"><i class="fas fa-triangle-exclamation mr-1"></i>Mora</span>';
        if (c === 'EXT') return '<span class="badge" style="background:#F3E8FF;color:#6B21A8;font-weight:700"><i class="fas fa-star mr-1"></i>Extraordinaria</span>';
        if (c === 'ADM') return '<span class="badge" style="background:#DBEAFE;color:#1E40AF;font-weight:700"><i class="fas fa-house-chimney mr-1"></i>Admin</span>';
        return `<span class="badge" style="background:#F1F5F9;color:#334155;font-weight:600">${esc(c)}</span>`;
      };

      const docRowHtml = (r, dimmed) => {
        let saldoCellHtml = '';
        if (r.esCancelado) {
          saldoCellHtml = `<span style="color:#16A34A"><i class="fas fa-check"></i> Cancelado</span>`;
        } else if (r.esAFavor) {
          saldoCellHtml = `<span class="font-bold" style="color:#DC2626">-${fmt(r.absSaldo)}</span>`;
        } else {
          saldoCellHtml = `<span class="font-bold" style="color:#16A34A">${fmt(r.absSaldo)}</span>`;
        }

        return `
        <tr style="${dimmed ? 'opacity:0.45' : ''}">
          <td><span class="font-mono font-semibold text-sm" style="color:#7C3AED">${esc(r.ref)}</span></td>
          <td class="text-xs" style="color:#6B7280">${esc(r.firstDate)}</td>
          <td class="text-xs">${esc(r.account)}</td>
          <td class="text-right">${fmt(r.debit)}</td>
          <td class="text-right">${fmt(r.credit)}</td>
          <td class="text-right font-bold">${saldoCellHtml}</td>
          <td>
            ${!r.esCancelado ? `<button class="btn btn-outline btn-sm" style="border-color:#7C3AED;color:#7C3AED;font-size:11px" onclick="useCrossDoc('${esc(r.ref)}', ${Number(r.netVal || 0)})">
              <i class="fas fa-arrow-down-to-line"></i> Usar
            </button>` : ''}
          </td>
        </tr>`;
      };

      const totalNetoAbierto = pendientes.reduce((sum, r) => sum + r.netVal, 0);
      const totalAbs = Math.abs(totalNetoAbierto);
      const totalAFavor = totalNetoAbierto < -0.0001;
      const totalFormatted = totalAFavor ? `-${fmt(totalAbs)}` : fmt(totalAbs);
      const totalColor = totalAFavor ? '#DC2626' : '#16A34A';

      _carteraSetContent(`
        <!-- Barra de Pestañas Superiores -->
        <div class="flex items-center gap-1 border-b border-slate-200 mb-4 bg-slate-50/50 -mt-2 -mx-4 px-4 pt-1">
          <button id="tab-btn-cartera-ph" type="button" onclick="window.switchCarteraTab('ph')"
                  class="${hasPhParties ? 'px-4 py-2 text-xs font-bold border-b-2 border-blue-600 text-blue-700 bg-blue-50/50 flex items-center gap-2 cursor-pointer transition' : 'px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 border-b-2 border-transparent flex items-center gap-2 cursor-pointer transition'}">
            <i class="fas fa-building text-blue-600"></i>
            Cartera Copropiedades por Conceptos (PH)
            <span class="badge ${hasPhParties ? 'badge-blue' : 'badge-gray'} text-[10px] py-0.5 px-1.5">${CARTERA_PH_CURRENT_PARTIES.length}</span>
          </button>
          <button id="tab-btn-cartera-docs" type="button" onclick="window.switchCarteraTab('docs')"
                  class="${!hasPhParties ? 'px-4 py-2 text-xs font-bold border-b-2 border-blue-600 text-blue-700 bg-blue-50/50 flex items-center gap-2 cursor-pointer transition' : 'px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 border-b-2 border-transparent flex items-center gap-2 cursor-pointer transition'}">
            <i class="fas fa-folder-open text-slate-500"></i>
            Documentos Contables Generales
            <span class="badge badge-gray text-[10px] py-0.5 px-1.5">${pendientes.length}</span>
          </button>
        </div>

        <!-- PANE 1: CARTERA PH POR CONCEPTOS -->
        <div id="cartera-pane-ph" style="display:${hasPhParties ? 'block' : 'none'}">
          ${hasPhParties ? `
            <!-- Resumen superior PH -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              <div class="p-3 bg-gradient-to-br from-blue-50 to-indigo-50/40 rounded-xl border border-blue-200/80">
                <span class="block text-[11px] font-semibold text-blue-700 uppercase">Unidad(es) Copropiedad</span>
                <span class="block text-sm font-bold text-slate-800 mt-0.5"><i class="fas fa-house-chimney text-blue-600 mr-1.5"></i>${esc(uniqueUnits || 'Unidad')}</span>
              </div>
              <div class="p-3 bg-gradient-to-br from-emerald-50 to-teal-50/40 rounded-xl border border-emerald-200/80">
                <span class="block text-[11px] font-semibold text-emerald-700 uppercase">Saldo Pendiente PH</span>
                <span class="block text-base font-black text-emerald-800 mt-0.5">${fmt(totalCarteraPh)}</span>
              </div>
              <div class="p-3 bg-gradient-to-br from-purple-50 to-pink-50/40 rounded-xl border border-purple-200/80">
                <span class="block text-[11px] font-semibold text-purple-700 uppercase">Conceptos por Saldar</span>
                <span class="block text-base font-bold text-purple-900 mt-0.5">${CARTERA_PH_CURRENT_PARTIES.length} partidas abiertas</span>
              </div>
            </div>

            <!-- Herramienta de Distribución Rápida de Abonos -->
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200 mb-4 flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-2 flex-wrap">
                <label class="text-xs font-bold text-slate-700">Monto total recibido (COP):</label>
                <div class="relative">
                  <span class="absolute left-2.5 top-1.5 text-xs text-slate-400 font-bold">$</span>
                  <input id="ph-global-abono-amt" type="number" step="1" class="form-input text-xs font-mono font-bold pl-6 py-1.5 w-36" placeholder="0" onkeydown="if(event.key==='Enter'){ event.preventDefault(); window.autoDistributePhAbono(); }">
                </div>
                <button type="button" class="btn btn-outline btn-sm text-xs font-semibold py-1.5" onclick="window.autoDistributePhAbono()" style="border-color:#1E40AF;color:#1E40AF">
                  <i class="fas fa-scale-balanced mr-1 text-blue-600"></i>Auto-Distribuir (Prelación Legal)
                </button>
              </div>

              <div class="flex items-center gap-2">
                <button type="button" class="btn btn-outline btn-sm text-xs py-1.5 text-emerald-700 border-emerald-300 hover:bg-emerald-50" onclick="window.fillAllPhAbonos()">
                  <i class="fas fa-check-double mr-1 text-emerald-600"></i>Saldar Todo
                </button>
                <button type="button" class="btn btn-outline btn-sm text-xs py-1.5 text-slate-600 border-slate-300 hover:bg-slate-100" onclick="window.clearAllPhAbonos()">
                  <i class="fas fa-rotate-left mr-1"></i>Limpiar
                </button>
              </div>
            </div>

            <!-- Grilla de Conceptos PH -->
            <div class="overflow-x-auto rounded-xl border border-slate-200 max-h-[360px] overflow-y-auto mb-4">
              <table class="data-table text-xs">
                <thead class="sticky top-0 bg-slate-100 shadow-xs z-10">
                  <tr>
                    <th style="width:36px" class="text-center">#</th>
                    <th>Doc. Factura</th>
                    <th>Unidad</th>
                    <th>Concepto</th>
                    <th>Vencimiento</th>
                    <th class="text-right">Facturado</th>
                    <th class="text-right">Abonos</th>
                    <th class="text-right font-bold text-slate-800">Saldo Pendiente</th>
                    <th class="text-center" style="width:170px">Abono a Aplicar</th>
                  </tr>
                </thead>
                <tbody>
                  ${CARTERA_PH_CURRENT_PARTIES.map((p, idx) => `
                    <tr class="hover:bg-blue-50/30 transition">
                      <td class="text-center">
                        <input type="checkbox" id="ph-abono-chk-${idx}" class="rounded text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer" onchange="window.togglePhConceptCheckbox(${idx}, this.checked)">
                      </td>
                      <td>
                        <span class="font-mono font-bold text-blue-900">${esc(p.invoiceNumber)}</span>
                        <span class="block text-[10px] text-slate-500">${esc(p.periodo || '')}</span>
                      </td>
                      <td>
                        <span class="font-bold text-slate-700">${esc(p.propertyCode || '—')}</span>
                      </td>
                      <td>
                        <div class="flex items-center gap-1.5">
                          ${conceptBadge(p.conceptCode)}
                          <span class="font-medium text-slate-800">${esc(p.concepto || 'Cuota')}</span>
                        </div>
                      </td>
                      <td>
                        <span class="${p.diasMora > 0 ? 'text-red-600 font-bold' : 'text-slate-600'}">${esc(p.dueDate || p.fechaDoc || '—')}</span>
                        ${p.diasMora > 0 ? `<span class="block text-[10px] text-red-500 font-semibold">${p.diasMora} d mora</span>` : ''}
                      </td>
                      <td class="text-right text-slate-600">${fmt(p.originalAmount)}</td>
                      <td class="text-right text-slate-500">${p.abono > 0 ? fmt(p.abono) : '—'}</td>
                      <td class="text-right font-bold text-emerald-700 font-mono">${fmt(p.amount)}</td>
                      <td>
                        <div class="flex items-center gap-1">
                          <input id="ph-abono-input-${idx}" type="number" step="1" max="${p.amount}" min="0"
                                 class="form-input text-xs py-1 text-right font-mono font-bold text-blue-900 w-full"
                                 placeholder="0"
                                 oninput="window.onPhConceptAbonoChange(${idx}, this.value)">
                          <button type="button" class="btn btn-outline btn-xs px-1.5 py-1 text-[10px] font-bold text-blue-600 border-blue-300 hover:bg-blue-50" title="Abonar todo este concepto" onclick="window.fillPhConceptFullAbono(${idx})">
                            Todo
                          </button>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>

            <!-- Barra de Aplicación y Contrapartida -->
            <div class="p-3.5 bg-gradient-to-r from-slate-50 to-blue-50/50 rounded-xl border border-blue-200/90 flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-2.5 flex-wrap">
                <label class="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <i class="fas fa-coins text-amber-600"></i>
                  Contrapartida Débito (Caja/Banco):
                </label>
                <select id="ph-contrapartida-account" class="form-input text-xs py-1.5 font-medium max-w-xs">
                  <option value="">-- No generar contrapartida automática --</option>
                  ${availableAccs.map(a => `<option value="${esc(a.id)}" ${a.code.startsWith('1105') ? 'selected' : ''}>${esc(a.code)} - ${esc(a.name)}</option>`).join('')}
                </select>
              </div>

              <div class="flex items-center gap-4">
                <div class="text-right">
                  <span class="block text-[10px] uppercase font-bold text-slate-500">Total Abono Seleccionado (<span id="ph-selected-concepts-count">0</span>)</span>
                  <span id="ph-total-abono-display" class="text-lg font-black text-emerald-700 font-mono">$0</span>
                </div>
                <button type="button" id="btn-apply-ph-cartera" class="btn btn-primary text-xs font-bold py-2 px-4 shadow-sm" onclick="window.applyPhConceptsToTx()" disabled>
                  <i class="fas fa-check-double mr-1.5"></i>Aplicar Abono a la Transacción
                </button>
              </div>
            </div>
          ` : `
            <div class="p-8 text-center text-slate-400">
              <i class="fas fa-circle-check text-4xl text-emerald-500 mb-2"></i>
              <p class="font-bold text-slate-700">Sin cartera pendiente de copropiedades</p>
              <p class="text-xs text-slate-500 mt-1">Este tercero no tiene facturas ni conceptos de cuotas de administración pendientes de cobro.</p>
            </div>
          `}
        </div>

        <!-- PANE 2: DOCUMENTOS CONTABLES GENERALES -->
        <div id="cartera-pane-docs" style="display:${!hasPhParties ? 'block' : 'none'}">
          <div class="mb-3 flex items-center gap-4 flex-wrap">
            <span class="text-sm font-semibold" style="color:#0D2137">Documentos pendientes: <span style="color:#7C3AED">${pendientes.length}</span></span>
            <span class="text-sm font-semibold" style="color:#0D2137">Saldo total abierto: <span style="color:${totalColor}">${totalFormatted}</span></span>
          </div>
          <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="data-table text-xs">
              <thead><tr><th>Doc. Cruce</th><th>Fecha</th><th>Cuenta</th><th class="text-right">Débito Acum.</th><th class="text-right">Crédito Acum.</th><th class="text-right">Saldo</th><th></th></tr></thead>
              <tbody>
                ${pendientes.map(r => docRowHtml(r, false)).join('')}
                ${cancelados.map(r => docRowHtml(r, true)).join('')}
              </tbody>
            </table>
          </div>
          <p class="text-xs mt-3 text-slate-400"><i class="fas fa-info-circle mr-1"></i>Haz clic en <strong>Usar</strong> para aplicar el saldo total del documento a la línea contable.</p>
        </div>
      `);
    } catch (err) {
      _carteraSetContent(`<p class="text-center py-6" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</p>`);
    }
  }

function _carteraSetContent(html) {
  const getPane = (window as any).getActivePane;
  const activePane = (typeof getPane === 'function' ? getPane() : document.querySelector('#page-content .tab-pane.active')) || document;
  const body = activePane.querySelector('#modal-body, .modal-body, .form-body-area') || 
               document.querySelector('#modal-body, .modal-body, .form-body-area');
  if (body) body.innerHTML = html;
}

function getCrossAutoMode() {
  const txTypeId = getSelectVal('tx-type');
  const tt = TX_STATE.txTypes.find(t => t.id === txTypeId);
  if (!tt) return null;
  const text = `${tt.code || ''} ${tt.prefix || ''} ${tt.name || ''} ${tt.description || ''}`.toLowerCase();
  if (/(recaudo|recibo|ingreso\s+de\s+caja|recaudo\s+de\s+cartera)/.test(text)) return 'recaudo';
  if (/(egreso|pago\s+a\s+proveedores|pago\s+proveedor|pago\s+proveedores|salida\s+de\s+caja)/.test(text)) return 'egreso';
  return null;
}

function applyCrossAmountByType(lineIdx, netOpen, state = TX_STATE) {
  const amount = Math.abs(Number(netOpen || 0));
  if (!Number.isFinite(amount)) return false;

  const line = state.lines[lineIdx];
  if (!line) return false;

  const mode = getCrossAutoMode();
  const acct = state.accountMap?.get(line.account_id);
  const code = String(acct?.code || '').trim();
  const nature = String(acct?.nature || '').toLowerCase().trim();

  let isDebit = false;
  let isCredit = false;

  if (mode === 'recaudo') {
    isCredit = true;
  } else if (mode === 'egreso') {
    isDebit = true;
  } else if (code.startsWith('13') || nature === 'debit') {
    if (netOpen < 0) isCredit = true;
    else isDebit = true;
  } else if (code.startsWith('22') || code.startsWith('23') || nature === 'credit') {
    if (netOpen > 0) isDebit = true;
    else isCredit = true;
  } else {
    if (netOpen < 0) isCredit = true;
    else isDebit = true;
  }

  if (isCredit) {
    line.credit = amount;
    line.debit = 0;
  } else {
    line.debit = amount;
    line.credit = 0;
  }
  return true;
}

function useCrossDoc(ref, netOpen = 0) {
  const inEdit = CARTERA_CONTEXT === 'edit' || (!!$('#edit-tx-lines') && !!TX_EDIT_STATE?.accountMap?.size);
  const state = inEdit ? TX_EDIT_STATE : TX_STATE;
  const rerender = inEdit ? renderEditTxLines : renderTxLines;
  const saldoTotal = Math.abs(Number(netOpen || 0));

  // Si viene del botón lupa de una línea específica, aplicar directamente a esa línea
  if (CARTERA_TARGET_LINE !== null && state.lines[CARTERA_TARGET_LINE]) {
    const targetIdx = CARTERA_TARGET_LINE;
    CARTERA_TARGET_LINE = null;
    state.lines[targetIdx].cross_doc_ref = ref;
    applyCrossAmountByType(targetIdx, netOpen, state);
    closeCarteraModal();
    rerender(true);
    showToast(`Documento "${ref}" aplicado a la línea ${targetIdx + 1} con saldo total de ${fmt(saldoTotal)}`, 'success');
    return;
  }

  let idx = state.lines.findIndex(l => {
    const a = state.accountMap.get(l.account_id);
    return a?.maneja_cruce && !l.cross_doc_ref;
  });

  if (idx === -1) {
    idx = state.lines.findIndex(l => state.accountMap.get(l.account_id)?.maneja_cruce);
  }

  if (idx === -1) {
    idx = state.lines.findIndex(l => !l.account_id || (!l.debit && !l.credit));
  }

  if (idx === -1 && state.lines.length > 0) {
    idx = 0;
  }

  if (idx === -1) {
    closeCarteraModal();
    showToast('Primero agrega una línea contable o selecciona una cuenta con documento de cruce', 'warning');
    return;
  }

  state.lines[idx].cross_doc_ref = ref;
  applyCrossAmountByType(idx, netOpen, state);
  closeCarteraModal();
  rerender(true);
  showToast(`Documento "${ref}" aplicado a la línea ${idx + 1} con saldo total de ${fmt(saldoTotal)}`, 'success');
}

async function saveTransaction(approve = false) {
  if (!can('canWrite')) return showToast('No tienes permisos para registrar transacciones', 'error');
  try {
    const txTypeId = getSelectVal('tx-type');
    const txDate = getInputVal('tx-date');
    let txDesc = getInputVal('tx-desc');
    const thirdId = getSelectVal('tx-third');
    const bookType = getSelectVal('tx-book-type') || 'both';
    const validLines = TX_STATE.lines.filter(l => l.account_id && (Number(l.debit) > 0 || Number(l.credit) > 0));

    // Validar concepto DIAN si estamos en modo Ajuste
    const conceptEl = $('#tx-dian-concept') as HTMLSelectElement;
    const sinRefEl = $('#tx-dian-sin-ref') as HTMLInputElement;
    const isSinRef = sinRefEl ? sinRefEl.checked : false;

    if (conceptEl && !conceptEl.value) {
      return showToast('Por favor, selecciona un Concepto de Corrección DIAN válido', 'warning');
    }
    if (conceptEl && conceptEl.value) {
      txDesc = `[Ajuste DIAN: ${conceptEl.value}] ${txDesc}`;
    }
    if (isSinRef) {
      if (conceptEl && ['1', '2', '4', '6'].includes(conceptEl.value)) {
        return showToast('Para Notas SIN referencia, la DIAN solo permite conceptos "5 - Otros" o "3 - Rebaja total"', 'warning');
      }
      txDesc = `[SIN_REFERENCIA] ${txDesc}`;
      validLines.forEach(l => { l.cross_doc_ref = ''; });
    }

    if (!txTypeId) return showToast('Por favor, seleccione un tipo de transacción', 'warning');
    if (!txDate) return showToast('La fecha es obligatoria', 'warning');
    if (!txDesc || !txDesc.trim()) return showToast('La descripción o comentario de la transacción es obligatorio', 'warning');

    // Cierre: verify period is not closed
    if (typeof isPeriodClosed === 'function') {
      const closed = await isPeriodClosed(txDate);
      if (closed) return showToast(`El período ${txDate.slice(0,7)} no está habilitado o está cerrado. Habilítalo en Cierre Contable antes de registrar.`, 'error');
    }

    if (!validLines.length) return showToast('Debe existir al menos una línea válida', 'warning');
    if (validLines.length < 2) return showToast('Se requieren al menos 2 líneas contables', 'warning');

    // Regla 1: solo cuentas de movimiento (no cuentas padre)
    const nonPostableLine = validLines.find(l => !TX_STATE.postableAccountIds.has(l.account_id));
    if (nonPostableLine) {
      const acc = TX_STATE.accounts.find(a => a.id === nonPostableLine.account_id);
      return showToast(`La cuenta ${acc?.code || ''} es de mayor; usa una cuenta auxiliar para registrar movimientos`, 'error');
    }

    // Regla 2: cuentas que requieren tercero deben tener tercero por línea o por encabezado
    const missingThirdLine = validLines.find((l) => {
      const a = TX_STATE.accounts.find(x => x.id === l.account_id);
      return !!a?.requires_third_party && !(l.third_party_id || thirdId);
    });
    if (missingThirdLine) {
      const idx = TX_STATE.lines.indexOf(missingThirdLine);
      return showToast(`La línea ${idx + 1} requiere tercero. Selecciónalo en la línea o en el encabezado.`, 'error');
    }

    // Regla 3: cuentas con documento de cruce obligatorio
    if (!isSinRef) {
      const missingCrossDocLine = validLines.find((l) => {
        const a = TX_STATE.accountMap.get(l.account_id) || TX_STATE.accounts.find(x => x.id === l.account_id);
        return !!a?.maneja_cruce && !String(l.cross_doc_ref || '').trim();
      });
      if (missingCrossDocLine) {
        const idx = TX_STATE.lines.indexOf(missingCrossDocLine);
        const a = TX_STATE.accountMap.get(missingCrossDocLine.account_id) || TX_STATE.accounts.find(x => x.id === missingCrossDocLine.account_id);
        const accLabel = a ? `${a.code} - ${a.name}` : 'seleccionada';
        const cruceInput = document.getElementById(`tx-line-cruce-${idx}`) as HTMLInputElement;
        if (cruceInput) cruceInput.focus();
        return showToast(`La línea ${idx + 1} (Cuenta ${accLabel}) está configurada para uso de documento de cruce. Es obligatorio ingresar un documento de cruce.`, 'warning');
      }
    }

    const decimals = typeof (window as any).getDecimalPlaces === 'function' ? (window as any).getDecimalPlaces() : 2;
    const factor = Math.pow(10, decimals);
    const sum = validLines.reduce((acc, l) => ({ d: acc.d + Number(l.debit || 0), c: acc.c + Number(l.credit || 0) }), { d: 0, c: 0 });
    const roundedD = Math.round((sum.d + Number.EPSILON) * factor) / factor;
    const roundedC = Math.round((sum.c + Number.EPSILON) * factor) / factor;
    const diff = Math.abs(roundedD - roundedC);

    if (roundedD <= 0 && roundedC <= 0) {
      return showToast('Los montos de la transacción deben ser mayores a cero', 'warning');
    }
    if (diff >= Math.pow(10, -decimals) || roundedD <= 0) {
      return showToast(`La transacción no está cuadrada. Diferencia: ${fmt(diff)}`, 'error');
    }

    const importCheckEl = $('#tx-is-import') as HTMLInputElement | null;
    const isImportMode = importCheckEl ? !!importCheckEl.checked : !!TX_STATE.isImport;
    const impId = isImportMode ? (($('#tx-import-id') as HTMLSelectElement)?.value || '') : '';
    const invRef = isImportMode ? (($('#tx-import-invoice-ref') as HTMLInputElement)?.value.trim() || '') : '';
    const trmVal = isImportMode ? (parseFloat(($('#tx-import-trm') as HTMLInputElement)?.value || '0') || 0) : 0;

    if (isImportMode && !impId) {
      return showToast('Has marcado esta transacción como Gasto de Importación. Debes seleccionar la importación correspondiente.', 'warning');
    }

    const txBranchId = getSelectVal('tx-branch') || null;
    const txDueDate = getInputVal('tx-due-date') || txDate;
    const payDays = calcPaymentDays(txDate, txDueDate);

    const tx = await API.createTransaction({
      tx_type_id: txTypeId,
      number: '',
      date: txDate,
      description: txDesc,
      third_party_id: thirdId || null,
      user_id: pb.currentUser?.id,
      payment_days: payDays,
      cross_enabled: validLines.some(l => TX_STATE.accountMap.get(l.account_id)?.maneja_cruce),
      status: 'draft',
      branch_id: txBranchId,
      book_type: bookType,
      is_import: isImportMode,
      import_id: isImportMode ? impId : null,
      import_invoice_ref: isImportMode ? invRef : '',
      import_trm: isImportMode && trmVal > 0 ? trmVal : null,
    }, validLines.map((l, i) => ({
      account_id: l.account_id,
      third_party_id: l.third_party_id || thirdId || null,
      cost_center_id: l.cost_center_id || null,
      debit: Number(l.debit || 0),
      credit: Number(l.credit || 0),
      description: l.description || '', // Ítem 8: No hacer fallback a txDesc. Si está vacío, es vacío.
      line_order: i + 1,
      cross_doc_ref: l.cross_doc_ref || '',
      branch_id: l.branch_id || txBranchId || null,
      import_id: (isImportMode && l.import_concept) ? impId : null,
      import_concept: (isImportMode && l.import_concept) ? l.import_concept : null,
      import_invoice_ref: (isImportMode && l.import_concept) ? invRef : '',
      import_trm: (isImportMode && l.import_concept && trmVal > 0) ? trmVal : null,
    })));

    if (approve && can('canApprove')) {
      await API.approveTx(tx.id);
      showToast(`Transacción ${tx.number} guardada y aprobada.`, 'success');
      
      // Sincronizar con Agenda de Pagos/Cobros si cruza documentos
      if (typeof (window as any).SupplyChainOrchestrator?.syncTreasuryTransactionWithAgenda === 'function') {
        const refs = [txDesc, ...validLines.map(l => l.cross_doc_ref)].filter(Boolean);
        for (const ref of refs) {
          (window as any).SupplyChainOrchestrator.syncTreasuryTransactionWithAgenda(ref, tx.id).catch(() => {});
        }
      }
    } else {
      showToast(`Transacción ${tx.number} guardada como borrador. Pendiente de aprobación.`, 'success');
    }
    if (TX_STATE.inModal) {
      closeModal();
      if (typeof TX_STATE.onSavedCallback === 'function') {
        try { TX_STATE.onSavedCallback(tx); } catch (_) {}
      }
      // Invalidate the period cache so the new type appears in the dropdown
      const savedPeriodKey = txDate.slice(0, 7);
      if (CTXQ_STATE.typeIdsByPeriod[savedPeriodKey]) {
        delete CTXQ_STATE.typeIdsByPeriod[savedPeriodKey];
      }
      if ($('#ctxq-results')) {
        await updateTypeOptionsForPeriod();
        loadConsultaTxPage();
      }
    } else {
      navigate('consulta-tx');
    }
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ── Consulta de Transacciones ─────────────────────────────────────────────────
let CTXQ_STATE = { page: 1, perPage: 50, total: 0, txTypes: [], periods: [], typeIdsByPeriod: {} };

function calcPeriodRange(periodKey) {
  const [yStr, mStr] = String(periodKey || '').split('-');
  const y = Number(yStr);
  const m = Number(mStr);
  if (!Number.isFinite(y) || !Number.isFinite(m) || m < 1 || m > 12) return null;
  const from = `${yStr}-${String(m).padStart(2, '0')}-01`;
  const next = m === 12 ? `${String(y + 1)}-01-01` : `${yStr}-${String(m + 1).padStart(2, '0')}-01`;
  return { from, next };
}

function normalizeConsultaPeriods(raw) {
  if (!raw) return [];
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (_) {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .filter(p => p && /^\d{4}-\d{2}$/.test(String(p.key || '')) && p.enabled !== false)
    .map(p => ({ key: String(p.key), closed: !!p.closed }))
    .sort((a, b) => b.key.localeCompare(a.key));
}

function currentPeriodKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

async function updateTypeOptionsForPeriod() {
  const typeEl = $('#txq-type');
  const periodKey = getSelectVal('txq-period');
  if (!typeEl) return;

  if (!periodKey) {
    typeEl.innerHTML = '<option value="">Selecciona tipo de transacción</option>';
    typeEl.value = '';
    typeEl.disabled = true;
    return;
  }

  typeEl.innerHTML = '<option value="">Cargando tipos del período...</option>';
  typeEl.disabled = true;

  try {
    let usedTypeIds = CTXQ_STATE.typeIdsByPeriod[periodKey];
    if (!Array.isArray(usedTypeIds)) {
      const range = calcPeriodRange(periodKey);
      if (!range) {
        typeEl.innerHTML = '<option value="">Período inválido</option>';
        typeEl.value = '';
        typeEl.disabled = true;
        return;
      }

      const periodTx = await pb.listAll('transactions', {
        filter: `date>="${range.from}" && date<"${range.next}"`,
        fields: 'tx_type_id',
      });
      usedTypeIds = [...new Set(periodTx.map(t => t.tx_type_id).filter(Boolean))];
      CTXQ_STATE.typeIdsByPeriod[periodKey] = usedTypeIds;
    }

    const usedTypes = CTXQ_STATE.txTypes
      .filter(t => usedTypeIds.includes(t.id))
      .sort((a, b) => `${a.prefix || ''}${a.name || ''}`.localeCompare(`${b.prefix || ''}${b.name || ''}`));

    if (!usedTypes.length) {
      typeEl.innerHTML = '<option value="">Sin tipos usados en este período</option>';
      typeEl.value = '';
      typeEl.disabled = true;
      return;
    }

    typeEl.innerHTML = `<option value="">Selecciona tipo de transacción</option>${usedTypes.map(t => `<option value="${esc(t.id)}">${esc(t.prefix)} - ${esc(t.name)}</option>`).join('')}`;
    typeEl.value = '';
    typeEl.disabled = false;
  } catch (err) {
    typeEl.innerHTML = '<option value="">Error cargando tipos</option>';
    typeEl.value = '';
    typeEl.disabled = true;
    showToast(err.message || 'No se pudieron cargar los tipos del período.', 'error');
  }
}

async function renderConsultaTx(c) {
  const getContainer = (window as any).getPageContainer || ((x: any, k: string) => x || document.getElementById('tab-pane-' + k));
  c = getContainer(c, 'consulta-tx');
  if (!c) return;
  c.innerHTML = `<div class="p-8 text-center" style="color:#9CA3AF">Cargando transacciones...</div>`;
  try {
    const [txTypes, periodosRaw] = await Promise.all([
      API.getTxTypes(),
      API.getSetting('periodos_cierre'),
    ]);
    const periods = normalizeConsultaPeriods(periodosRaw);
    CTXQ_STATE = { page: 1, perPage: 50, total: 0, txTypes, periods, typeIdsByPeriod: {} };
    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="text-lg font-bold" style="color:#0D2137">Consulta de Transacciones</h3>
          ${((window as any).gravyInfoTip || (() => ''))({
            title: 'Consulta de Comprobantes',
            whatIs: 'Buscador histórico de comprobantes contables y documentos.',
            purpose: 'Inspeccionar, imprimir, clonar, anular o revertir movimientos contables.',
            howItWorks: 'Filtra por período y tipo de comprobante para mantener alto rendimiento con grandes volúmenes.',
          })}
        </div>
        <div class="flex gap-2">
          ${can('canWrite') ? '<button class="btn btn-primary" id="btn-nueva-tx" onclick="openNuevaTxModal()"><i class="fas fa-file-circle-plus"></i> Nueva Transacci\u00f3n</button>' : ''}
          ${can('canExport') ? '<button class="btn btn-outline" id="btn-export-tx"><i class="fas fa-file-excel"></i> Exportar</button>' : ''}
        </div>
      </div>

      <div class="bg-white rounded-2xl border p-4 mb-4" style="border-color:#F0F0F0">
        <div class="grid grid-cols-1 md:grid-cols-5 gap-3">
          <select id="txq-period-state" class="form-input">
            <option value="">Estado del período</option>
            <option value="open">Abiertos</option>
            <option value="closed">Cerrados</option>
          </select>
          <select id="txq-period" class="form-input" disabled>
            <option value="">Selecciona un período</option>
          </select>
          <select id="txq-type" class="form-input" disabled>
            <option value="">Selecciona tipo de transacción</option>
            ${txTypes.map(t => `<option value="${esc(t.id)}">${esc(t.prefix)} - ${esc(t.name)}</option>`).join('')}
          </select>
          <input id="txq" class="form-input md:col-span-2" placeholder="Buscar número, tercero, descripción...">
        </div>
        <div class="flex flex-wrap gap-3 mt-3">
          <select id="txq-status" class="form-input" style="max-width:180px">
            <option value="">Todos los estados</option>
            <option value="draft">Borrador</option>
            <option value="active">Activa</option>
            <option value="voided">Anulada</option>
          </select>
          <select id="txq-book-type" class="form-input" style="max-width:210px">
            <option value="">Todos los libros</option>
            <option value="niif">📘 Solo NIIF (Financiero)</option>
            <option value="local">📙 Solo Local (Fiscal)</option>
            <option value="both">📚 NIIF y Local (Común)</option>
          </select>
          <button class="btn btn-primary btn-sm" id="btn-txq-search"><i class="fas fa-search"></i> Buscar</button>
          <button class="btn btn-outline btn-sm" id="btn-txq-clear"><i class="fas fa-eraser"></i> Limpiar</button>
        </div>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div id="ctxq-results">
          <div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-filter mr-2"></i>Selecciona estado de período, período y tipo para consultar.</div>
        </div>
        <div id="ctxq-pagination" class="flex items-center justify-between px-4 py-3 border-t" style="border-color:#F0F0F0; display:none!important"></div>
      </div>`;

    const updatePeriodOptions = (preferredKey = '') => {
      const state = getSelectVal('txq-period-state');
      const periodEl = $('#txq-period');
      const typeEl = $('#txq-type');
      if (!periodEl || !typeEl) return;

      const filtered = CTXQ_STATE.periods.filter(p => state === 'open' ? !p.closed : state === 'closed' ? p.closed : false);
      periodEl.innerHTML = `<option value="">Selecciona un período</option>${filtered.map(p => `<option value="${esc(p.key)}">${esc(p.key)} (${p.closed ? 'Cerrado' : 'Abierto'})</option>`).join('')}`;
      periodEl.disabled = !state;
      if (!state || !filtered.length) {
        periodEl.value = '';
      } else {
        const wanted = preferredKey && filtered.some(p => p.key === preferredKey)
          ? preferredKey
          : filtered[0].key;
        periodEl.value = wanted;
      }
      typeEl.value = '';
      typeEl.disabled = true;
    };

    const doSearch = () => {
      if (!getSelectVal('txq-period-state')) return showToast('Selecciona el estado del período (abierto/cerrado).', 'warning');
      if (!getSelectVal('txq-period')) return showToast('Selecciona un período para filtrar la consulta.', 'warning');
      if (!getSelectVal('txq-type')) return showToast('Selecciona el tipo de transacción a consultar.', 'warning');
      CTXQ_STATE.page = 1;
      loadConsultaTxPage();
    };
    $('#btn-txq-search')?.addEventListener('click', doSearch);
    $('#txq')?.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
    $('#txq-period-state')?.addEventListener('change', async () => {
      updatePeriodOptions();
      await updateTypeOptionsForPeriod();
    });
    $('#txq-period')?.addEventListener('change', async () => {
      await updateTypeOptionsForPeriod();
    });
    $('#btn-txq-clear')?.addEventListener('click', async () => {
      ['txq'].forEach(id => setInputVal(id, ''));
      ['txq-type','txq-status','txq-book-type'].forEach(id => { const el = $(`#${id}`); if (el) el.value = ''; });

      const stateEl = $('#txq-period-state');
      if (stateEl) stateEl.value = 'open';
      updatePeriodOptions(currentPeriodKey());
      await updateTypeOptionsForPeriod();

      $('#ctxq-results').innerHTML = '<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-filter mr-2"></i>Selecciona estado de período, período y tipo para consultar.</div>';
      $('#ctxq-pagination').style.display = 'none';
    });
    $('#btn-export-tx')?.addEventListener('click', exportConsultaTx);

    // Valores por defecto: períodos abiertos + período actual.
    const openPeriods = periods.filter(p => !p.closed);
    if (openPeriods.length) {
      const stateEl = $('#txq-period-state');
      if (stateEl) stateEl.value = 'open';
      updatePeriodOptions(currentPeriodKey());
      await updateTypeOptionsForPeriod();
    }

    if (!periods.length) {
      showToast('No hay períodos configurados. Habilítalos en Cierre Contable para usar esta consulta.', 'warning');
    }
  } catch (err) {
    c.innerHTML = `<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

async function loadConsultaTxPage() {
  const resultsDiv = $('#ctxq-results');
  const paginDiv = $('#ctxq-pagination');
  if (!resultsDiv) return;

  resultsDiv.innerHTML = '<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>';

  try {
    const q = getInputVal('txq').trim();
    const periodState = getSelectVal('txq-period-state');
    const periodKey = getSelectVal('txq-period');
    const typeId = getSelectVal('txq-type');
    const status = getSelectVal('txq-status');

    if (!periodState || !periodKey || !typeId) {
      resultsDiv.innerHTML = '<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-filter mr-2"></i>Completa los filtros obligatorios para consultar.</div>';
      paginDiv.style.display = 'none';
      return;
    }

    const range = calcPeriodRange(periodKey);
    if (!range) {
      resultsDiv.innerHTML = '<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>Período inválido.</div>';
      paginDiv.style.display = 'none';
      return;
    }

    const filters = [];
    const safeType = pb.escapeFilterValue(typeId);
    filters.push(`tx_type_id="${safeType}"`);
    filters.push(`date>="${range.from}"`);
    filters.push(`date<"${range.next}"`);
    if (status) {
      const safe = pb.escapeFilterValue(status);
      filters.push(`status="${safe}"`);
    }
    const bookType = getSelectVal('txq-book-type');
    if (bookType) {
      const safeBook = pb.escapeFilterValue(bookType);
      if (bookType === 'both') {
        filters.push(`(book_type="both" || book_type="" || book_type=null)`);
      } else {
        filters.push(`book_type="${safeBook}"`);
      }
    }
    if (q) {
      const safe = pb.escapeFilterValue(q);
      filters.push(`(number~"${safe}" || description~"${safe}")`);
    }

    const request = {
      page: CTXQ_STATE.page,
      perPage: CTXQ_STATE.perPage,
      sort: '-number',
      filter: filters.join(' && ') || '',
      expand: 'tx_type_id,third_party_id',
    };

    const res = await pb.list('transactions', request);
    CTXQ_STATE.total = res.totalItems;
    const totalPages = Math.ceil(res.totalItems / CTXQ_STATE.perPage) || 1;

    // Totales por transacción (débito/crédito) para mostrar balance en la grilla
    const totalsByTx = new Map();
    const txIds = res.items.map(t => t.id).filter(Boolean);
    if (txIds.length) {
      const linesFilter = txIds.map(id => `tx_id="${pb.escapeFilterValue(id)}"`).join(' || ');
      const lines = await pb.listAll('tx_lines', { filter: linesFilter, ignoreBranch: true });
      lines.forEach(l => {
        const key = l.tx_id;
        if (!totalsByTx.has(key)) totalsByTx.set(key, { d: 0, c: 0 });
        const acc = totalsByTx.get(key);
        acc.d += Number(l.debit || 0);
        acc.c += Number(l.credit || 0);
      });
    }

    if (!res.items.length) {
      resultsDiv.innerHTML = '<div class="p-10 text-center" style="color:#9CA3AF">No se encontraron transacciones con los filtros aplicados.</div>';
      paginDiv.style.display = 'none';
      return;
    }

    resultsDiv.innerHTML = `
      <div class="overflow-x-auto">
        <table class="data-table" id="tx-table">
          <thead><tr><th>Número</th><th>Fecha</th><th>Libro</th><th>Tercero</th><th>Descripción</th><th>Débito</th><th>Crédito</th><th>Balance</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>
            ${res.items.map(t => {
              const sums = totalsByTx.get(t.id) || { d: 0, c: 0 };
              const decimals = typeof (window as any).getDecimalPlaces === 'function' ? (window as any).getDecimalPlaces() : 2;
              const factor = Math.pow(10, decimals);
              const roundedD = Math.round(((sums.d || 0) + Number.EPSILON) * factor) / factor;
              const roundedC = Math.round(((sums.c || 0) + Number.EPSILON) * factor) / factor;
              const diff = Math.abs(roundedD - roundedC);
              const balanced = diff < Math.pow(10, -decimals);
              const bookBadge = t.book_type === 'niif'
                ? '<span class="badge text-[10px] font-bold" style="background:#EDE9FE;color:#5B21B6;border:1px solid #DDD6FE" title="Comprobante exclusivo de Libro NIIF (Financiero)"><i class="fas fa-book-bookmark mr-1"></i>NIIF</span>'
                : t.book_type === 'local'
                ? '<span class="badge text-[10px] font-bold" style="background:#FEF3C7;color:#92400E;border:1px solid #FDE68A" title="Comprobante exclusivo de Libro Local (Fiscal)"><i class="fas fa-scale-balanced mr-1"></i>Local</span>'
                : '<span class="badge text-[10px] font-semibold" style="background:#F3F4F6;color:#374151;border:1px solid #E5E7EB" title="Afecta ambos libros (NIIF y Local)">NIIF y Local</span>';
              return `
              <tr>
                <td><span class="font-mono font-semibold text-sm" style="color:#7C3AED">${esc(t.number || '')}</span></td>
                <td>${esc(t.date)}</td>
                <td>${bookBadge}</td>
                <td>${esc(t.expand?.third_party_id?.name || '—')}</td>
                <td class="max-w-xs truncate" title="${esc(t.description || '')}">${esc(t.description || '—')}</td>
                <td class="font-semibold" style="color:#065F46">${fmt(sums.d || 0)}</td>
                <td class="font-semibold" style="color:#1E3A8A">${fmt(sums.c || 0)}</td>
                <td>
                  ${balanced
                    ? '<span class="badge badge-green">Cuadrada</span>'
                    : `<span class="badge badge-red" title="Diferencia entre débito y crédito"><i class="fas fa-triangle-exclamation mr-1"></i>Descuadre ${fmt(diff)}</span>`}
                </td>
                <td>${t.status === 'voided' ? '<span class="badge badge-red">Anulada</span>' : t.status === 'draft' ? '<span class="badge badge-orange">Borrador</span>' : '<span class="badge badge-green">Activa</span>'}</td>
                <td>
                  <div class="flex gap-1">
                    <button class="btn btn-outline btn-sm" title="Ver detalle" onclick="seeTxDetail('${esc(t.id)}')"><i class="fas fa-eye"></i></button>
                    <button class="btn btn-outline btn-sm" title="Imprimir nota contable" style="border-color:#334155;color:#334155" onclick="printTxNotaContable('${esc(t.id)}')"><i class="fas fa-print"></i></button>
                    ${can('canApprove') && t.status === 'draft' ? `<button class="btn btn-primary btn-sm" title="Aprobar transacción" onclick="approveTx('${esc(t.id)}', '${esc(t.number||'')}')"><i class="fas fa-check"></i> Aprobar</button>` : ''}
                    ${requireRole('superadmin', 'administrador', 'admin', 'contador') && t.status === 'active' ? `<button class="btn btn-outline btn-sm" title="Revertir a Borrador" style="border-color:#D97706;color:#D97706" onclick="revertTxToDraft('${esc(t.id)}', '${esc(t.number||'')}')"><i class="fas fa-rotate-left"></i></button>` : ''}
                    ${can('canWrite') && t.status === 'draft' ? `<button class="btn btn-outline btn-sm" title="Modificar" style="border-color:#7C3AED;color:#7C3AED" onclick="editTx('${esc(t.id)}')"><i class="fas fa-pencil"></i></button>` : ''}
                    ${can('canDelete') && t.status !== 'voided' ? `<button class="btn btn-danger btn-sm" title="Anular" onclick="voidTx('${esc(t.id)}')"><i class="fas fa-ban"></i></button>` : ''}
                    ${requireRole('admin', 'administrador', 'superadmin', 'superadministrador', 'contador') ? `<button class="btn btn-sm" title="Eliminar permanentemente" style="background:#7F1D1D;color:#fff;border-color:#7F1D1D" onclick="deleteTxPhysical('${esc(t.id)}','${esc(t.number||'')}')"><i class="fas fa-trash"></i></button>` : ''}
                  </div>
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>`;

    // Pagination controls
    paginDiv.style.display = 'flex';
    paginDiv.innerHTML = `
      <span class="text-sm" style="color:#6B7280">
        Mostrando ${(CTXQ_STATE.page - 1) * CTXQ_STATE.perPage + 1}–${Math.min(CTXQ_STATE.page * CTXQ_STATE.perPage, CTXQ_STATE.total)} de ${CTXQ_STATE.total} registros
      </span>
      <div class="flex gap-2">
        <button class="btn btn-outline btn-sm" id="ctxq-prev" ${CTXQ_STATE.page <= 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i> Ant.</button>
        <span class="text-sm font-medium px-2 flex items-center">Pág. ${CTXQ_STATE.page} / ${totalPages}</span>
        <button class="btn btn-outline btn-sm" id="ctxq-next" ${CTXQ_STATE.page >= totalPages ? 'disabled' : ''}>Sig. <i class="fas fa-chevron-right"></i></button>
      </div>`;
    $('#ctxq-prev')?.addEventListener('click', () => { CTXQ_STATE.page--; loadConsultaTxPage(); });
    $('#ctxq-next')?.addEventListener('click', () => { CTXQ_STATE.page++; loadConsultaTxPage(); });

    const tbl = document.getElementById('tx-table') as HTMLTableElement;
    if (tbl) (window as any).makeTableSortable(tbl);
  } catch (err) {
    resultsDiv.innerHTML = `<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

async function exportConsultaTx() {
  if (!can('canExport')) return showToast('Sin permisos de exportación', 'error');
  try {
    showToast('Generando exportación...', 'info');
    const q = getInputVal('txq').trim();
    const periodState = getSelectVal('txq-period-state');
    const periodKey = getSelectVal('txq-period');
    const typeId = getSelectVal('txq-type');
    const status = getSelectVal('txq-status');

    if (!periodState || !periodKey || !typeId) {
      return showToast('Para exportar debes seleccionar estado de período, período y tipo.', 'warning');
    }
    const range = calcPeriodRange(periodKey);
    if (!range) return showToast('Período inválido para exportación.', 'error');

    const filters = [];
    const safeType = pb.escapeFilterValue(typeId);
    filters.push(`tx_type_id="${safeType}"`);
    filters.push(`date>="${range.from}"`);
    filters.push(`date<"${range.next}"`);
    if (status) {
      const safe = pb.escapeFilterValue(status);
      filters.push(`status="${safe}"`);
    }
    if (q) {
      const safe = pb.escapeFilterValue(q);
      filters.push(`(number~"${safe}" || description~"${safe}")`);
    }
    const all = await pb.listAll('transactions', { sort: '-number', filter: filters.join(' && ') || '', expand: 'tx_type_id,third_party_id' });
    exportToExcel(
      all.map(t => ({
        'Número': t.number || '',
        'Fecha': t.date,
        'Tipo': t.expand?.tx_type_id?.name || '',
        'Tercero': t.expand?.third_party_id?.name || '',
        'Descripción': t.description || '',
        'Estado': t.status === 'voided' ? 'Anulada' : 'Activa',
      })),
      `transacciones_${todayStr()}`
    );
  } catch (err) { showToast(err.message, 'error'); }
}

async function resolveTxAuditInfo(tx: any, id: string): Promise<{
  creatorName: string;
  creatorEmail: string;
  realCreatedAt: string;
  updaterName: string;
  realUpdatedAt: string;
}> {
  let creatorName = '';
  let creatorEmail = '';
  let realCreatedAt = '';
  let updaterName = '';
  let realUpdatedAt = '';

  // 1. Intentar endpoint especializado en backend (pb_hooks)
  try {
    const res: any = await pb.send(`/api/gravy/tx-audit-detail?tx_id=${encodeURIComponent(id)}`, { method: 'GET' });
    if (res && res.success && (res.creator_name || res.real_created_at)) {
      if (res.creator_name && res.creator_name !== 'Sistema') creatorName = res.creator_name;
      if (res.creator_email) creatorEmail = res.creator_email;
      if (res.real_created_at) realCreatedAt = res.real_created_at;
      if (res.updater_name) updaterName = res.updater_name;
      if (res.real_updated_at) realUpdatedAt = res.real_updated_at;
    }
  } catch (_) {}

  // 2. Intentar consulta directa a audit_log
  try {
    const auditRes = await pb.list('audit_log', {
      filter: `entity="transactions" && entity_id="${id}"`,
      sort: 'event_at',
      perPage: 50,
      expand: 'user_id',
    });
    if (auditRes && Array.isArray(auditRes.items) && auditRes.items.length > 0) {
      const items = auditRes.items;
      const createLog = items.find((l: any) => String(l.action || '').toUpperCase() === 'CREATE') || items[0];
      const updateLogs = items.filter((l: any) => ['UPDATE', 'APPROVE', 'REVERT_DRAFT'].includes(String(l.action || '').toUpperCase()));
      const lastUpdateLog = updateLogs.length > 0 ? updateLogs[updateLogs.length - 1] : null;

      if (createLog) {
        if (!realCreatedAt) realCreatedAt = createLog.event_at || createLog.created || '';
        if (!creatorName || creatorName === 'Sistema') {
          creatorName = createLog.expand?.user_id?.name || createLog.expand?.user_id?.full_name || createLog.username || '';
          creatorEmail = createLog.expand?.user_id?.email || (createLog.username?.includes('@') ? createLog.username : '');
        }
      }

      if (lastUpdateLog) {
        if (!realUpdatedAt) realUpdatedAt = lastUpdateLog.event_at || lastUpdateLog.created || '';
        if (!updaterName) {
          updaterName = lastUpdateLog.expand?.user_id?.name || lastUpdateLog.expand?.user_id?.full_name || lastUpdateLog.username || '';
        }
      }
    }
  } catch (_) {}

  // 3. Si aún no tenemos fecha real de registro o creador, buscar en documentos origen vinculados
  if (!realCreatedAt || !creatorName || creatorName === 'Sistema') {
    const crossNum = tx.cross_number || tx.number || '';
    const crossType = tx.cross_type || '';

    // Buscar en Facturas de Venta / Notas Crédito
    if (!realCreatedAt || crossType === 'invoices' || crossNum.startsWith('FV-') || crossNum.startsWith('NC-') || crossNum.startsWith('ND-')) {
      try {
        const invList = await pb.list('invoices', {
          filter: `tx_id="${id}" || number="${crossNum}"`,
          perPage: 1,
          expand: 'user_id,seller_id'
        });
        if (invList && invList.items.length > 0) {
          const inv = invList.items[0];
          if (!realCreatedAt) realCreatedAt = inv.created || '';
          if (!creatorName || creatorName === 'Sistema') {
            creatorName = inv.expand?.user_id?.name || inv.expand?.user_id?.full_name || inv.expand?.seller_id?.name || '';
            creatorEmail = inv.expand?.user_id?.email || '';
          }
        }
      } catch (_) {}
    }

    // Buscar en Facturas de Compra
    if (!realCreatedAt || crossType === 'purchase_invoices' || crossNum.startsWith('FC-')) {
      try {
        const purList = await pb.list('purchase_invoices', {
          filter: `tx_id="${id}" || number="${crossNum}"`,
          perPage: 1,
          expand: 'user_id'
        });
        if (purList && purList.items.length > 0) {
          const pinv = purList.items[0];
          if (!realCreatedAt) realCreatedAt = pinv.created || '';
          if (!creatorName || creatorName === 'Sistema') {
            creatorName = pinv.expand?.user_id?.name || pinv.expand?.user_id?.full_name || '';
            creatorEmail = pinv.expand?.user_id?.email || '';
          }
        }
      } catch (_) {}
    }

    // Buscar en Facturas de Copropiedad (PH)
    if (!realCreatedAt || crossType === 'ph_invoices') {
      try {
        const phInvList = await pb.list('ph_invoices', {
          filter: `tx_id="${id}"${crossNum ? ` || number="${pb.escapeFilterValue(crossNum)}"` : ''}`,
          perPage: 1
        });
        if (phInvList && phInvList.items.length > 0) {
          const phInv = phInvList.items[0];
          if (!realCreatedAt) realCreatedAt = phInv.created || '';
        }
      } catch (_) {}
    }

    // Buscar en Movimientos de Inventario
    if (!realCreatedAt || crossType === 'inventory_movements' || crossNum.startsWith('MOV-') || crossNum.startsWith('SI-')) {
      try {
        const movList = await pb.list('inventory_movements', {
          filter: `tx_id="${id}" || number="${crossNum}"`,
          perPage: 1,
          expand: 'user_id'
        });
        if (movList && movList.items.length > 0) {
          const mov = movList.items[0];
          if (!realCreatedAt) realCreatedAt = mov.created || '';
          if (!creatorName || creatorName === 'Sistema') {
            creatorName = mov.expand?.user_id?.name || mov.expand?.user_id?.full_name || '';
            creatorEmail = mov.expand?.user_id?.email || '';
          }
        }
      } catch (_) {}
    }
  }

  // 4. Fallback con tx.user_id directo si existe
  if (!creatorName || creatorName === 'Sistema') {
    if (tx.expand?.user_id?.name || tx.expand?.user_id?.full_name) {
      creatorName = tx.expand.user_id.name || tx.expand.user_id.full_name;
      creatorEmail = tx.expand.user_id.email || '';
    } else if (tx.user_id) {
      try {
        const u = await pb.get('users', tx.user_id);
        creatorName = u.name || u.full_name || u.email || 'Proceso Automático (Sistema)';
        creatorEmail = u.email || '';
      } catch (_) {
        creatorName = 'Proceso Automático (Sistema)';
      }
    } else {
      creatorName = 'Proceso Automático (Sistema)';
    }
  }

  if (tx.cross_type === 'ph_invoices' && creatorName && !creatorName.startsWith('Sistema') && !creatorName.startsWith('Proceso Automático')) {
    creatorName = `Sistema — ejecutado por ${creatorName}`;
  }

  if (!realCreatedAt) {
    realCreatedAt = tx.created || tx.updated || '';
  }

  return {
    creatorName: creatorName || 'Proceso Automático (Sistema)',
    creatorEmail: creatorEmail || '',
    realCreatedAt: realCreatedAt || '',
    updaterName: updaterName || '',
    realUpdatedAt: realUpdatedAt || '',
  };
}

async function seeTxDetail(id) {
  try {
    let tx: any = null;
    let lines: any[] = [];

    try {
      const [txRes, linesRes] = await Promise.all([
        pb.get('transactions', id, { expand: 'tx_type_id,third_party_id,branch_id,import_id,user_id' }),
        pb.listAll('tx_lines', {
          filter: `tx_id="${id}"`,
          sort: 'line_order',
          expand: 'account_id,third_party_id,cost_center_id,branch_id',
          ignoreBranch: true,
        })
      ]);
      tx = txRes;
      lines = linesRes || [];
    } catch (_) {
      tx = await pb.get('transactions', id, { expand: 'tx_type_id,third_party_id,user_id' });
      lines = await API.getTxLines(id);
    }

    const auditInfo = await resolveTxAuditInfo(tx, id);

    const txTypeCode = tx.expand?.tx_type_id?.code || '';
    const txTypeName = tx.expand?.tx_type_id?.name || 'Comprobante Contable';
    const isDianDoc = ['FV', 'POS', 'NC', 'ND'].includes(txTypeCode);
    
    let isEmitted = false;
    let dianStatus = 'no_enviado';
    let cufe = '';
    let dianResponse = '';
    if (isDianDoc) {
      try {
        const docList = await pb.list('einvoice_docs', { page: 1, perPage: 1, filter: `tx_id="${id}"` });
        if (docList.items.length) {
          const doc = docList.items[0];
          isEmitted = true;
          dianStatus = doc.status || 'pendiente';
          cufe = doc.cufe || '';
          dianResponse = doc.dian_response || '';
        }
      } catch (_) {}
    }
    
    let dianHtml = '';
    if (isDianDoc) {
      const badgeClass = dianStatus === 'aceptada' ? 'badge-green' : (dianStatus === 'rechazada' ? 'badge-red' : 'badge-orange');
      const badgeIcon = dianStatus === 'aceptada' ? 'fa-circle-check' : (dianStatus === 'rechazada' ? 'fa-circle-xmark' : 'fa-clock');
      const statusLabel = dianStatus.charAt(0).toUpperCase() + dianStatus.slice(1);
      
      dianHtml = `
      <div class="p-3.5 rounded-xl mb-4 border text-xs shadow-xs" style="background:#F8FAFC;border-color:#E2E8F0">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <i class="fas fa-satellite-dish text-indigo-600"></i> Estado Facturación Electrónica (DIAN)
            </span>
            <div class="flex items-center gap-2 mt-1.5 flex-wrap">
              <span class="badge ${badgeClass}"><i class="fas ${badgeIcon} mr-1"></i>${statusLabel}</span>
              ${cufe ? `<span class="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-200/80 text-slate-700" title="${esc(cufe)}">CUFE: ${esc(cufe.slice(0, 24))}...</span>` : ''}
            </div>
            ${dianResponse ? `<p class="text-xs mt-1.5 text-slate-600"><strong>Respuesta DIAN:</strong> ${esc(dianResponse)}</p>` : ''}
          </div>
          <div class="flex items-center gap-2">
            <button class="btn btn-outline btn-sm" style="border-color:#6366F1;color:#4F46E5" onclick="window.showDianLogsModal ? window.showDianLogsModal('${esc(tx.id)}', '${esc(tx.number||'')}') : showToast('Módulo de logs no disponible', 'info')">
              <i class="fas fa-list-check mr-1"></i> Ver Log DIAN
            </button>
            ${(dianStatus !== 'aceptada' && tx.status === 'active') ? `
              <button class="btn btn-secondary btn-sm" onclick="window.emitTxToDianFromDetail('${esc(tx.id)}', '${esc(tx.number||'')}')">
                <i class="fas fa-paper-plane mr-1"></i> Emitir a DIAN
              </button>
            ` : ''}
          </div>
        </div>
      </div>`;
    }

    // Datos del Tercero Principal
    const third = tx.expand?.third_party_id;
    const thirdName = third?.name || '—';
    const thirdDocNum = third?.doc_number || third?.id_number || third?.nit || '';
    const thirdDv = (third?.dv !== undefined && third?.dv !== null && third?.dv !== '') ? `-${third.dv}` : '';
    const thirdDocType = third?.document_type || (thirdDocNum ? 'NIT/CC' : '');
    const thirdDocFull = thirdDocNum ? `${thirdDocType} ${thirdDocNum}${thirdDv}` : '';

    // Fechas de Causación y Vencimiento
    let dueDate = tx.due_date || '';
    if (!dueDate && tx.payment_days) {
      dueDate = addDaysToDate(tx.date || todayStr(), tx.payment_days);
    }
    if (!dueDate) {
      dueDate = tx.date || '';
    }
    const paymentDays = tx.payment_days || (typeof calcPaymentDays === 'function' ? calcPaymentDays(tx.date, dueDate) : 0);

    // Auditoría y Fecha Real de Registro
    const createdUser = auditInfo.creatorName || (tx.expand?.user_id?.name || tx.expand?.user_id?.email || 'Sistema');
    const createdEmail = auditInfo.creatorEmail || (tx.expand?.user_id?.email || '');
    const realCreatedAt = auditInfo.realCreatedAt || tx.created || '';
    const updatedUser = auditInfo.updaterName || '';
    const realUpdatedAt = auditInfo.realUpdatedAt || tx.updated || '';

    const fmtAuditDateTimeStr = (dtStr: string): string => {
      if (!dtStr || dtStr === '—') return '—';
      try {
        const raw = String(dtStr).trim();
        const parts = raw.split(/[T\s]/);
        const datePart = parts[0];
        const timePart = parts[1] ? parts[1].slice(0, 8) : '';
        const dParts = datePart.split('-');
        if (dParts.length === 3) {
          return `${dParts[2]}/${dParts[1]}/${dParts[0]}${timePart ? ' ' + timePart : ''}`;
        }
      } catch (_) {}
      return dtStr;
    };

    // Sucursal y Libro Contable
    const branch = tx.expand?.branch_id;
    const branchName = branch ? `${branch.code ? branch.code + ' - ' : ''}${branch.name}` : 'Principal';
    let bookTypeLabel = 'NIIF y Local';
    if (tx.book_type === 'local') bookTypeLabel = 'Solo Local (Fiscal)';
    else if (tx.book_type === 'niif') bookTypeLabel = 'Solo NIIF (Financiero)';

    // Estado del Comprobante
    let statusBadge = '';
    const st = String(tx.status || 'active').toLowerCase();
    if (st === 'active' || st === 'activa') {
      statusBadge = `<span class="badge badge-green" style="background:#ECFDF5;color:#065F46;border:1px solid #A7F3D0;font-weight:700"><i class="fas fa-circle-check mr-1 text-xs"></i>Activa</span>`;
    } else if (st === 'draft' || st === 'borrador') {
      statusBadge = `<span class="badge badge-orange" style="background:#FFFBEB;color:#92400E;border:1px solid #FDE68A;font-weight:700"><i class="fas fa-clock mr-1 text-xs"></i>Borrador</span>`;
    } else if (st === 'voided' || st === 'anulada') {
      statusBadge = `<span class="badge badge-red" style="background:#FEF2F2;color:#991B1B;border:1px solid #FECACA;font-weight:700"><i class="fas fa-ban mr-1 text-xs"></i>Anulada</span>`;
    } else {
      statusBadge = `<span class="badge badge-gray font-semibold">${esc(st.toUpperCase())}</span>`;
    }

    // Totales y Sumas Iguales
    const totalDebit = lines.reduce((acc, l) => acc + (Number(l.debit) || 0), 0);
    const totalCredit = lines.reduce((acc, l) => acc + (Number(l.credit) || 0), 0);
    const diff = Math.abs(totalDebit - totalCredit);
    const isBalanced = diff < 0.01;

    const sumasIgualesBadge = isBalanced
      ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold text-emerald-800 bg-emerald-100/90 border border-emerald-300">
          <i class="fas fa-circle-check text-emerald-600"></i> Partida Doble Cuadrada ($0,00)
         </span>`
      : `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold text-red-800 bg-red-100/90 border border-red-300">
          <i class="fas fa-triangle-exclamation text-red-600"></i> Descuadrado (Dif: $ ${fmt(diff)})
         </span>`;

    // Bloque de Comercio Exterior / Importación
    const isImportTx = !!(tx.is_import || tx.import_id || tx.import_trm || tx.import_invoice_ref);
    let importHtml = '';
    if (isImportTx) {
      const impObj = tx.expand?.import_id;
      const impNumber = impObj?.number || tx.import_id || 'IMP';
      const impNotes = impObj?.notes || '';
      const trmFormatted = tx.import_trm ? `$ ${fmt(tx.import_trm)} COP` : 'No registrada';

      importHtml = `
      <div class="mb-4 p-3.5 rounded-xl border border-blue-200 bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-slate-50 shadow-xs">
        <div class="flex items-center justify-between flex-wrap gap-2 mb-2 pb-2 border-b border-blue-100">
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs shadow-xs">
              <i class="fas fa-ship"></i>
            </span>
            <div>
              <span class="text-xs font-bold text-slate-800 uppercase tracking-wide">Transacción / Gasto de Importación (Comercio Exterior)</span>
              <p class="text-[11px] text-slate-500">Imputación a liquidación de costos de importación</p>
            </div>
          </div>
          <span class="badge badge-blue text-[11px] font-bold"><i class="fas fa-anchor mr-1"></i>Importación Activa</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div class="bg-white/80 p-2.5 rounded-lg border border-blue-100">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Código de Importación</span>
            <span class="font-bold text-blue-900 text-sm font-mono">${esc(impNumber)}</span>
            ${impNotes ? `<span class="text-[11px] text-slate-600 block truncate mt-0.5" title="${esc(impNotes)}">${esc(impNotes)}</span>` : ''}
          </div>
          <div class="bg-white/80 p-2.5 rounded-lg border border-blue-100">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">N° Factura de Referencia / BL</span>
            <span class="font-mono font-semibold text-slate-800 text-sm">${esc(tx.import_invoice_ref || '—')}</span>
          </div>
          <div class="bg-white/80 p-2.5 rounded-lg border border-blue-100">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">TRM de la Transacción</span>
            <span class="font-mono font-bold text-emerald-700 text-sm">${trmFormatted}</span>
          </div>
        </div>
      </div>`;
    }

    // Generación de Líneas Contables
    const linesRowsHtml = lines.map((l: any, idx: number) => {
      const lineOrder = l.line_order || (idx + 1);
      const accCode = l.expand?.account_id?.code || '';
      const accName = l.expand?.account_id?.name || 'Cuenta no especificada';
      
      const lineThirdObj = l.expand?.third_party_id;
      const lineThirdName = lineThirdObj?.name || (l.third_party_id ? 'Tercero: ' + l.third_party_id : '—');
      const lineThirdDoc = lineThirdObj?.doc_number || lineThirdObj?.id_number || lineThirdObj?.nit || '';
      const lineThirdDv = (lineThirdObj?.dv !== undefined && lineThirdObj?.dv !== null && lineThirdObj?.dv !== '') ? `-${lineThirdObj.dv}` : '';
      const lineThirdFullDoc = lineThirdDoc ? `${lineThirdDoc}${lineThirdDv}` : '';

      const ccObj = l.expand?.cost_center_id;
      const ccDisplay = ccObj ? `${ccObj.code ? ccObj.code + ' - ' : ''}${ccObj.name}` : '';

      const brObj = l.expand?.branch_id;
      const brDisplay = brObj ? `${brObj.code ? brObj.code + ' - ' : ''}${brObj.name}` : '';

      const hasCrossDoc = !!l.cross_doc_ref;
      const hasImpConcept = !!l.import_concept;

      const debitVal = Number(l.debit || 0);
      const creditVal = Number(l.credit || 0);

      return `
      <tr class="hover:bg-slate-50/80 transition-colors text-xs border-b border-slate-100">
        <td class="text-center font-mono text-slate-400 py-2.5 px-2 font-medium">${lineOrder}</td>
        <td class="py-2.5 px-3 min-w-[200px]">
          <div class="font-mono font-bold text-slate-800 text-[13px]">${esc(accCode)}</div>
          <div class="text-[11px] text-slate-600 line-clamp-1" title="${esc(accName)}">${esc(accName)}</div>
        </td>
        <td class="py-2.5 px-3 min-w-[170px]">
          <div class="font-medium text-slate-800 text-[12px]">${esc(lineThirdName)}</div>
          ${lineThirdFullDoc ? `<span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-100 text-slate-600 font-semibold mt-0.5">${esc(lineThirdFullDoc)}</span>` : ''}
        </td>
        <td class="py-2.5 px-3 min-w-[140px]">
          ${ccObj ? `<span class="badge badge-gray text-[11px] font-medium block truncate" title="${esc(ccDisplay)}"><i class="fas fa-layer-group text-[10px] mr-1 text-slate-400"></i>${esc(ccDisplay)}</span>` : '<span class="text-slate-400">—</span>'}
          ${brDisplay ? `<div class="text-[10px] text-slate-500 mt-0.5 truncate" title="${esc(brDisplay)}"><i class="fas fa-store text-[9px] mr-1"></i>${esc(brDisplay)}</div>` : ''}
        </td>
        <td class="py-2.5 px-3 min-w-[120px]">
          ${hasCrossDoc ? `<span class="badge" style="background:#EDE9FE;color:#6D28D9;border:1px solid #DDD6FE;font-size:11px" title="Documento Cruce"><i class="fas fa-link mr-1"></i>${esc(l.cross_doc_ref)}</span>` : '<span class="text-slate-400">—</span>'}
          ${hasImpConcept ? `<div class="mt-1"><span class="badge badge-blue text-[10px]"><i class="fas fa-ship mr-1"></i>${esc(l.import_concept)}</span></div>` : ''}
        </td>
        <td class="py-2.5 px-3 text-slate-700 min-w-[180px]" title="${esc(String(l.description || '').trim() || String(tx.description || '').trim())}">
          <div class="text-[12px] leading-snug break-words">${esc(String(l.description || '').trim() || String(tx.description || '').trim() || '—')}</div>
        </td>
        <td class="py-2.5 px-3 text-right font-mono font-semibold ${debitVal > 0 ? 'text-slate-900 bg-emerald-50/25' : 'text-slate-400'} text-[13px] whitespace-nowrap">
          ${debitVal > 0 ? '$ ' + fmt(debitVal) : '$ 0,00'}
        </td>
        <td class="py-2.5 px-3 text-right font-mono font-semibold ${creditVal > 0 ? 'text-slate-900 bg-blue-50/25' : 'text-slate-400'} text-[13px] whitespace-nowrap">
          ${creditVal > 0 ? '$ ' + fmt(creditVal) : '$ 0,00'}
        </td>
      </tr>`;
    }).join('');

    const descHtml = tx.description ? `
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 mb-4 flex items-start gap-2.5 shadow-2xs">
        <i class="fas fa-quote-left text-slate-400 mt-0.5 text-xs"></i>
        <div class="flex-1">
          <strong class="text-slate-800 block mb-0.5 text-[11px] uppercase tracking-wider font-bold">Descripción / Justificación Contable</strong>
          <span class="text-slate-600 leading-relaxed">${esc(tx.description)}</span>
        </div>
      </div>` : '';

    const canEdit = (typeof can === 'function' ? can('canWrite') : true) && tx.status !== 'voided';

    openModal(
      `Transacción ${esc(tx.number || '')}`,
      `
      <!-- Tarjetas de Información Clave (KPI Cards) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <!-- Tarjeta 1: Tercero Principal -->
        <div class="p-3 rounded-xl border border-slate-200/90 bg-white shadow-xs">
          <div class="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span class="font-bold uppercase tracking-wider text-[10px] text-slate-500">Tercero Principal</span>
            <i class="fas fa-building text-slate-400"></i>
          </div>
          <div class="font-bold text-slate-800 text-sm truncate" title="${esc(thirdName)}">${esc(thirdName)}</div>
          <div class="text-xs text-slate-500 font-mono mt-0.5">${esc(thirdDocFull || '— Sin identificación —')}</div>
        </div>

        <!-- Tarjeta 2: Fechas del Comprobante (Contable vs Real) -->
        <div class="p-3 rounded-xl border border-slate-200/90 bg-white shadow-xs">
          <div class="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span class="font-bold uppercase tracking-wider text-[10px] text-slate-500">Fechas del Comprobante</span>
            <i class="fas fa-calendar-alt text-slate-400"></i>
          </div>
          <div class="text-xs font-medium text-slate-700">
            <strong>Fecha Contable:</strong> <span class="font-semibold text-slate-900">${typeof fmtDate === 'function' ? fmtDate(tx.date) : esc(tx.date)}</span>
          </div>
          <div class="text-[11px] text-slate-600 mt-0.5" title="Fecha y hora real en que se digitó en el sistema">
            <strong>Digitado (Real):</strong> <span class="font-mono font-medium text-slate-800">${fmtAuditDateTimeStr(realCreatedAt)}</span>
          </div>
          <div class="text-[11px] text-slate-500 mt-0.5">
            <strong>Vence:</strong> ${typeof fmtDate === 'function' ? fmtDate(dueDate) : esc(dueDate)}
            ${paymentDays > 0 ? `<span class="badge badge-gray text-[10px] ml-1 font-bold">${paymentDays} d</span>` : ''}
          </div>
        </div>

        <!-- Tarjeta 3: Sede y Libro -->
        <div class="p-3 rounded-xl border border-slate-200/90 bg-white shadow-xs">
          <div class="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span class="font-bold uppercase tracking-wider text-[10px] text-slate-500">Sede y Libro Contable</span>
            <i class="fas fa-book text-slate-400"></i>
          </div>
          <div class="text-xs font-semibold text-slate-800 truncate" title="${esc(branchName)}">
            <i class="fas fa-store text-slate-400 mr-1 text-[11px]"></i>${esc(branchName)}
          </div>
          <div class="text-[11px] text-indigo-700 font-medium mt-0.5">
            <i class="fas fa-layer-group text-indigo-500 mr-1 text-[10px]"></i>${esc(bookTypeLabel)}
          </div>
        </div>

        <!-- Tarjeta 4: Total y Cuadre -->
        <div class="p-3 rounded-xl border border-slate-200/90 bg-white shadow-xs">
          <div class="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span class="font-bold uppercase tracking-wider text-[10px] text-slate-500">Total y Cuadre</span>
            <i class="fas fa-scale-balanced text-slate-400"></i>
          </div>
          <div class="font-mono font-bold text-slate-900 text-sm">
            $ ${fmt(totalDebit)}
          </div>
          <div class="mt-1">
            ${sumasIgualesBadge}
          </div>
        </div>
      </div>

      <!-- Justificación / Descripción -->
      ${descHtml}

      <!-- Banner DIAN (si aplica) -->
      ${dianHtml}

      <!-- Banner Importación / Comercio Exterior (si aplica) -->
      ${importHtml}

      <!-- Tabla Detallada de Asientos Contables -->
      <div class="border border-slate-200 rounded-xl overflow-hidden shadow-xs bg-white mb-2">
        <div class="overflow-x-auto">
          <table class="data-table w-full mb-0">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs uppercase tracking-wider font-semibold">
                <th class="w-10 text-center py-2.5 px-2">#</th>
                <th class="py-2.5 px-3">Cuenta Contable</th>
                <th class="py-2.5 px-3">Tercero Línea</th>
                <th class="py-2.5 px-3">Centro Costo / Sucursal</th>
                <th class="py-2.5 px-3">Doc. Cruce / Concepto</th>
                <th class="py-2.5 px-3">Descripción</th>
                <th class="py-2.5 px-3 text-right">Débito</th>
                <th class="py-2.5 px-3 text-right">Crédito</th>
              </tr>
            </thead>
            <tbody>
              ${linesRowsHtml || `<tr><td colspan="8" class="text-center py-6 text-slate-400">No se encontraron líneas contables para esta transacción.</td></tr>`}
            </tbody>
            <tfoot>
              <tr class="bg-slate-100/90 border-t-2 border-slate-300 font-semibold text-xs text-slate-800">
                <td colspan="6" class="py-3 px-4 text-right">
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <span class="font-bold text-[11px] uppercase tracking-wider text-slate-600">SUMAS IGUALES (PARTIDA DOBLE):</span>
                    <div>${sumasIgualesBadge}</div>
                  </div>
                </td>
                <td class="py-3 px-3 text-right font-mono font-bold text-sm text-slate-900 bg-emerald-100/30 whitespace-nowrap">
                  $ ${fmt(totalDebit)}
                </td>
                <td class="py-3 px-3 text-right font-mono font-bold text-sm text-slate-900 bg-blue-100/30 whitespace-nowrap">
                  $ ${fmt(totalCredit)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <!-- Pie de Auditoría e Inmutabilidad -->
      <div class="pt-2 flex items-center justify-between flex-wrap gap-2 text-[11px] text-slate-500">
        <div class="flex items-center gap-3 flex-wrap">
          <span>
            <i class="fas fa-user-pen mr-1 text-slate-400"></i> Elaborado por: 
            <strong class="text-slate-800">${esc(createdUser)}</strong>
            ${createdEmail && createdEmail !== createdUser ? `<span class="text-slate-400 font-mono text-[10px] ml-0.5">(${esc(createdEmail)})</span>` : ''}
          </span>
          <span>
            <i class="fas fa-calendar-check mr-1 text-slate-400"></i> Digitado en Sistema: 
            <span class="font-mono font-semibold text-slate-700">${fmtAuditDateTimeStr(realCreatedAt)}</span>
          </span>
          ${realUpdatedAt && realUpdatedAt !== realCreatedAt ? `
            <span>
              <i class="fas fa-clock-rotate-left mr-1 text-slate-400"></i> Modificado: 
              <span class="font-mono text-slate-700">${fmtAuditDateTimeStr(realUpdatedAt)}</span>
              ${updatedUser ? ` por <strong class="text-slate-700">${esc(updatedUser)}</strong>` : ''}
            </span>
          ` : ''}
        </div>
        <div class="font-mono text-[10px] text-slate-400">ID: ${esc(tx.id)}</div>
      </div>`,
      `
      <div class="flex items-center justify-between w-full flex-wrap gap-2">
        <div class="flex items-center gap-2">
          <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
          <button class="btn btn-outline" title="Copiar resumen del comprobante" onclick="window.copyTxSummaryToClipboard('${esc(id)}')">
            <i class="fas fa-copy mr-1 text-slate-500"></i> Copiar Resumen
          </button>
        </div>
        <div class="flex items-center gap-2">
          <button class="btn btn-outline" style="border-color:#10B981;color:#047857" onclick="window.exportSingleTxLinesToExcel('${esc(id)}')">
            <i class="fas fa-file-excel mr-1 text-emerald-600"></i> Exportar Excel
          </button>
          <button class="btn btn-outline" style="border-color:#334155;color:#334155" onclick="printTxNotaContable('${esc(id)}')">
            <i class="fas fa-print mr-1 text-slate-600"></i> Imprimir nota contable
          </button>
          ${canEdit ? `
            <button class="btn btn-primary" onclick="closeModal(); setTimeout(() => editTx('${esc(id)}'), 150)">
              <i class="fas fa-pencil mr-1"></i> Editar transacción
            </button>
          ` : ''}
        </div>
      </div>`,
      true
    );
  } catch (err: any) {
    showToast(err.message, 'error');
  }
}

window.emitTxToDianFromDetail = async function(txId: string, txNumber: string) {
  // Pre-validar seguridad para facturas de venta: deben tener factura comercial asociada con productos
  try {
    const txRec = await (window as any).pb.get('transactions', txId, { expand: 'tx_type_id' }).catch(() => null);
    const code = String(txRec?.expand?.tx_type_id?.code || '').toUpperCase();
    if (code === 'FV' || code === 'POS' || String(txNumber).startsWith('FE') || String(txNumber).startsWith('POS')) {
      const invs = await (window as any).pb.listAll('invoices', { filter: `tx_id="${(window as any).pb.escapeFilterValue(txId)}" || number="${(window as any).pb.escapeFilterValue(txNumber)}"` }).catch(() => []);
      if (!invs.length) {
        return (window as any).showToast('No se puede emitir a la DIAN: No se encontró la factura comercial de venta con productos asociada a este comprobante.', 'error', 7000);
      }
    }
  } catch (_) {}

  (window as any).confirmDialog(
    'Emitir Documento a la DIAN',
    `¿Deseas firmar digitalmente y emitir el documento <strong>${txNumber}</strong> a la DIAN?<br><br>Esta acción enviará la información de la transacción y generará el XML UBL 2.1 firmado.`,
    async () => {
      try {
        (window as any).showToast('Transmitiendo a la DIAN...', 'info');
        const res = await (window as any).pb.send('/api/dian/emit', {
          method: 'POST',
          body: JSON.stringify({ txId: txId }),
          headers: { 'Content-Type': 'application/json' }
        });
        
        if (res && res.success) {
          const emailMsg = res.emailSent ? ' y enviado por correo al destinatario' : (res.emailError ? `. Aviso correo: ${res.emailError}` : '');
          (window as any).showToast(`Documento ${txNumber} emitido correctamente. Estado: ${res.status}${emailMsg}. ${res.simulated ? '(MODO SIMULADO)' : ''}`, res.emailError ? 'warning' : 'success', 6000);
          (window as any).closeModal();
          if (typeof (window as any).reloadTab === 'function') {
            (window as any).reloadTab('consulta-tx');
          } else if (typeof (window as any).loadConsultaTxPage === 'function') {
            (window as any).loadConsultaTxPage();
          }
        } else {
          const errorMsg = res?.dianResponse || res?.message || 'Respuesta de DIAN rechazada';
          (window as any).showToast(`DIAN: ${errorMsg}`, 'error', 9000);
        }
      } catch (err: any) {
        const errMsg = (window as any).getDianErrorMessage ? (window as any).getDianErrorMessage(err) : (err.data?.message || err.message || 'Error al emitir a la DIAN');
        (window as any).showToast(`DIAN: ${errMsg}`, 'error', 9500);
      }
    }
  );
};

(window as any).exportSingleTxLinesToExcel = async function(id: string) {
  try {
    const [tx, lines] = await Promise.all([
      pb.get('transactions', id, { expand: 'tx_type_id,third_party_id,branch_id,import_id' }),
      pb.listAll('tx_lines', {
        filter: `tx_id="${id}"`,
        sort: 'line_order',
        expand: 'account_id,third_party_id,cost_center_id,branch_id',
        ignoreBranch: true,
      }).catch(async () => await API.getTxLines(id))
    ]);

    const exportRows = (lines || []).map((l: any, idx: number) => {
      const acc = l.expand?.account_id;
      const th = l.expand?.third_party_id || tx.expand?.third_party_id;
      const cc = l.expand?.cost_center_id;
      const br = l.expand?.branch_id || tx.expand?.branch_id;
      const thDoc = th?.doc_number || th?.id_number || th?.nit || '';
      const thDv = (th?.dv !== undefined && th?.dv !== null && th?.dv !== '') ? `-${th.dv}` : '';
      return {
        '# Línea': l.line_order || (idx + 1),
        'Comprobante': tx.number || '',
        'Tipo': tx.expand?.tx_type_id?.name || '',
        'Fecha': tx.date || '',
        'Vencimiento': tx.due_date || tx.date || '',
        'Cuenta Código': acc?.code || '',
        'Cuenta Nombre': acc?.name || '',
        'Tercero': th?.name || '',
        'NIT / Identificación': thDoc ? `${thDoc}${thDv}` : '',
        'Centro de Costo': cc ? `${cc.code ? cc.code + ' - ' : ''}${cc.name}` : '',
        'Sucursal': br ? `${br.code ? br.code + ' - ' : ''}${br.name}` : '',
        'Doc. Cruce': l.cross_doc_ref || '',
        'Concepto Importación': l.import_concept || '',
        'Importación Código': tx.is_import ? (tx.expand?.import_id?.number || tx.import_id || '') : '',
        'Factura Ref': tx.is_import ? (tx.import_invoice_ref || '') : '',
        'TRM': tx.is_import ? (tx.import_trm || '') : '',
        'Descripción': l.description || tx.description || '',
        'Débito': Number(l.debit || 0),
        'Crédito': Number(l.credit || 0),
      };
    });

    if (typeof (window as any).exportToExcel === 'function') {
      (window as any).exportToExcel(exportRows, `comprobante_${tx.number || id}_${tx.date || ''}`);
    } else {
      showToast('No se encontró el módulo de exportación a Excel', 'warning');
    }
  } catch (err: any) {
    showToast(err.message, 'error');
  }
};

(window as any).copyTxSummaryToClipboard = async function(id: string) {
  try {
    const tx = await pb.get('transactions', id, { expand: 'tx_type_id,third_party_id' });
    const lines = await API.getTxLines(id);
    const totalDebit = lines.reduce((acc: number, l: any) => acc + (Number(l.debit) || 0), 0);
    const totalCredit = lines.reduce((acc: number, l: any) => acc + (Number(l.credit) || 0), 0);

    const th = tx.expand?.third_party_id;
    const thDoc = th?.doc_number || th?.id_number || '';
    const text = [
      `COMPROBANTE: ${tx.number || id} (${tx.expand?.tx_type_id?.name || 'TX'})`,
      `FECHA: ${tx.date || ''} | ESTADO: ${tx.status || 'active'}`,
      `TERCERO: ${th?.name || '—'} ${thDoc ? `[NIT: ${thDoc}]` : ''}`,
      `DESCRIPCIÓN: ${tx.description || '—'}`,
      `TOTAL DÉBITO: $ ${fmt(totalDebit)} | TOTAL CRÉDITO: $ ${fmt(totalCredit)}`,
      `LÍNEAS CONTABLES:`,
      ...lines.map((l: any, i: number) => ` ${i + 1}. [${l.expand?.account_id?.code || ''}] ${l.expand?.account_id?.name || ''} | Débito: $ ${fmt(l.debit || 0)} | Crédito: $ ${fmt(l.credit || 0)} | ${l.description || ''}`)
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      showToast('Resumen del comprobante copiado al portapapeles', 'success');
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('Resumen copiado al portapapeles', 'success');
    }
  } catch (err: any) {
    showToast(err.message, 'error');
  }
};

function approveTx(id, number) {
  if (!can('canApprove')) return showToast('No tienes permisos para aprobar transacciones', 'error');
  confirmDialog(
    'Aprobar transacción',
    `¿Confirmas aprobar la transacción <strong>${esc(number)}</strong>? Quedará <strong>Activa</strong> y se reflejará en los reportes contables.`,
    async () => {
      try {
        await API.approveTx(id);
        showToast(`Transacción ${number} aprobada exitosamente.`, 'success');
        if (typeof loadConsultaTxPage === 'function') loadConsultaTxPage();
      } catch (err) {
        showToast(err.message, 'error');
      }
    }
  );
}

async function revertTxToDraft(id, number) {
  if (!requireRole('superadmin', 'administrador', 'admin', 'contador')) return showToast('Solo un usuario Contador, Administrador o Superadministrador puede revertir transacciones a Borrador', 'error');
  try {
    const tx = await pb.get('transactions', id);
    if (tx?.date && typeof isPeriodClosed === 'function') {
      const closed = await isPeriodClosed(tx.date);
      if (closed) {
        return showToast(`El período ${String(tx.date).slice(0, 7)} está cerrado. No se puede revertir a Borrador.`, 'error');
      }
    }
  } catch (_) {}
  confirmDialog(
    'Revertir a Borrador',
    `¿Confirmas revertir la transacción <strong>${esc(number)}</strong> a estado <strong>Borrador</strong>? Dejará de reflejarse en los reportes hasta ser aprobada nuevamente.`,
    async () => {
      try {
        await API.revertTxToDraft(id);
        showToast(`Transacción ${number} revertida a Borrador.`, 'success');
        if (typeof loadConsultaTxPage === 'function') loadConsultaTxPage();
      } catch (err) {
        showToast(err.message, 'error');
      }
    }
  );
}

async function performVoidTransaction(id: string, reason: string) {
  const safeId = pb.escapeFilterValue(id);

  // 1. Obtener facturas de venta vinculadas y sus movimientos
  const sales = await pb.listAll('invoices', { filter: `tx_id="${safeId}"` }).catch(() => []);
  
  // 2. Obtener facturas de compra vinculadas y sus movimientos
  const purchases = await pb.listAll('purchase_invoices', { filter: `tx_id="${safeId}"` }).catch(() => []);
  
  // 3. Obtener movimientos de inventario directos por tx_id
  const directMovs = await pb.listAll('inventory_movements', { filter: `tx_id="${safeId}"` }).catch(() => []);

  const movMap = new Map<string, any>();
  (directMovs || []).forEach((m: any) => movMap.set(m.id, m));

  // 4. Anular la transacción contable principal
  await API.voidTransaction(id, `Anulación desde consulta | Motivo: ${reason}`);

  // 5. Anular facturas de venta vinculadas
  for (const s of sales) {
    if (s.status !== 'voided') {
      await API.voidInvoice(s.id, reason).catch((err: any) => {
        console.warn(`Aviso al anular factura de venta relacionada ${s.id}:`, err);
      });
    }
    if (s.inv_movement_id && !movMap.has(s.inv_movement_id)) {
      const m = await pb.get('inventory_movements', s.inv_movement_id).catch(() => null);
      if (m) movMap.set(m.id, m);
    }
  }

  // 6. Anular facturas de compra vinculadas
  for (const p of purchases) {
    if (p.status !== 'voided') {
      await API.voidPurchaseInvoice(p.id, reason).catch((err: any) => {
        console.warn(`Aviso al anular factura de compra relacionada ${p.id}:`, err);
      });
    }
    if (p.inv_movement_id && !movMap.has(p.inv_movement_id)) {
      const m = await pb.get('inventory_movements', p.inv_movement_id).catch(() => null);
      if (m) movMap.set(m.id, m);
    }
  }

  // 7. Anular todos los movimientos de inventario asociados
  for (const [movId, mov] of movMap) {
    if (mov.status !== 'voided') {
      try {
        if (mov.status === 'applied') {
          await API.voidInventoryMovement(movId, `Anulación por anulación de transacción | Motivo: ${reason}`);
        } else {
          await pb.update('inventory_movements', movId, { status: 'voided' });
          await API.logAudit('VOID', 'InventoryMovement', movId, `Anulación automática ${mov.mov_type || 'MOV'} - ${mov.number || ''} | Motivo: ${reason}`);
        }
      } catch (errMov) {
        console.warn(`Aviso al anular movimiento de inventario relacionado ${movId}:`, errMov);
      }
    }
  }
}

function voidTx(id) {
  if (!can('canDelete')) return showToast('No tienes permisos para anular', 'error');

  openModal(
    'Anular Transacción',
    `
      <div class="space-y-4 text-sm" style="color:#374151">
        <div>
          <p>Esta acción cambiará el estado de la transacción a anulada y afectará a todos los movimientos de inventario y documentos relacionados.</p>
        </div>
        <div>
          <label class="form-label font-bold text-gray-700">Motivo de Anulación <span style="color:#EF4444">*</span></label>
          <textarea id="tx-void-reason" class="form-input w-full" rows="4" placeholder="Escribe la explicación detallada de por qué se realiza esta acción..."></textarea>
          <p class="text-xs text-gray-500 mt-1">Este motivo quedará registrado en los logs de auditoría contable (mínimo 8 caracteres).</p>
        </div>
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-danger" id="tx-void-confirm-btn">Anular Transacción</button>
    `
  );

  setTimeout(() => {
    const text = document.getElementById('tx-void-reason') as HTMLTextAreaElement;
    const btn = document.getElementById('tx-void-confirm-btn') as HTMLButtonElement;
    text?.focus();

    btn?.addEventListener('click', async () => {
      const reason = text?.value.trim() || '';
      if (reason.length < 8) {
        showToast('Ingresa un motivo descriptivo de al menos 8 caracteres', 'warning');
        return;
      }
      try {
        btn.disabled = true;
        btn.textContent = 'Procesando...';

        // Verificar cierre de período
        if (typeof isPeriodClosed === 'function') {
          const tx = await pb.get('transactions', id);
          const closed = await isPeriodClosed(tx.date);
          if (closed) {
            closeModal();
            return showToast(`El período ${(tx.date||'').slice(0,7)} no está habilitado o está cerrado. No se puede anular.`, 'error');
          }
        }

        // Anular transacción y movimientos relacionados
        await performVoidTransaction(id, reason);

        closeModal();
        showToast('Transacción y movimientos asociados anulados con éxito', 'success');
        if (typeof (window as any).reloadTab === 'function') {
          (window as any).reloadTab('consulta-tx');
        } else {
          renderConsultaTx();
        }
      } catch (err: any) {
        showToast(err.message || 'Error al anular la transacción', 'error');
        btn.disabled = false;
        btn.textContent = 'Anular Transacción';
      }
    });
  }, 50);
}

// ── Estado para edición de transacción ───────────────────────────────────────
let TX_EDIT_STATE = {
  txId: null,
  accounts: [],
  txTypes: [],
  terceros: [],
  selectedThird: '',
  lines: [],
  postableAccountIds: new Set(),
  accountMap: new Map(),
};

async function editTx(id) {
  if (!can('canWrite')) return showToast('No tienes permisos para modificar transacciones', 'error');

  const tabKey = `doc-edit-tx-${id}`;
  (window as any).__txModalOpen = true;  // Ítem 5: bloquear cierre
  openModal('<i class="fas fa-spinner fa-spin mr-2"></i>Verificando transacción...',
    '<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando datos...</div>', '', true, tabKey);

  try {
    const [tx, lines, accounts, txTypes, terceros, branches, costCenters, _phProps, activeImports] = await Promise.all([
      pb.get('transactions', id, { expand: 'tx_type_id,third_party_id' }),
      API.getTxLines(id),
      API.getAccounts(true),
      API.getTxTypes(),
      API.getTerceros({}),
      pb.listAll('branches', { filter: 'active=true', ignoreBranch: true }),
      pb.listAll('cost_centers', { filter: 'active=true', sort: 'code' }),
      ensurePhPropertiesForTx(),
      ensureActiveImportsForTx(),
    ]);

    if (tx.status !== 'draft') {
      (window as any).__txModalOpen = false;
      return openModal('No permitido',
        `<p class="text-sm mb-2" style="color:#374151">No se puede modificar directamente una transacción en estado <strong>${esc((window as any).translateStatus ? (window as any).translateStatus(tx.status) : tx.status)}</strong>.</p>
         <p class="text-sm" style="color:#6B7280">Para modificarla, primero un usuario <strong>Contador, Administrador o Superadministrador</strong> debe revertirla a <strong>Borrador</strong>.</p>`,
        '<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>', true, tabKey);
    }

    if (typeof isPeriodClosed === 'function') {
      const closed = await isPeriodClosed(tx.date);
      if (closed) {
        (window as any).__txModalOpen = false;
        return openModal('Período cerrado',
          `<p class="text-sm" style="color:#374151">El período <strong>${esc((tx.date||'').slice(0,7))}</strong> está cerrado. Habilítalo en Cierre Contable para poder modificar esta transacción.</p>`,
          '<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>', true, tabKey);
      }
    }

    const deps = await API.checkTxDependencies(id);
    if (deps.blocks.length) {
      (window as any).__txModalOpen = false;
      const listHtml = deps.blocks.map(b => `<li class="text-sm py-1"><i class="fas fa-ban mr-2" style="color:#EF4444"></i>${esc(b)}</li>`).join('');
      return openModal('<i class="fas fa-lock mr-2" style="color:#EF4444"></i>No se puede modificar',
        `<p class="text-sm mb-3" style="color:#374151">Esta transacción tiene dependencias que impiden su modificación:</p><ul class="space-y-1">${listHtml}</ul>`,
        '<button class="btn btn-outline" onclick="closeModal()">Entendido</button>', true, tabKey);
    }

    const user = pb.currentUser;
    let allowedBranches = branches;
    if (user && user.allowed_branches && user.allowed_branches.length > 0) {
      allowedBranches = branches.filter((b: any) => user.allowed_branches.includes(b.id));
    }
    if (tx.branch_id && !allowedBranches.some(b => b.id === tx.branch_id)) {
      try {
        const txBranch = await pb.get('branches', tx.branch_id);
        allowedBranches.push(txBranch);
      } catch (_) {}
    }

    const parentCodes = new Set(accounts.map(a => a.parent_code).filter(Boolean));
    const postableAccountIds = new Set(accounts.filter(a => !parentCodes.has(a.code)).map(a => a.id));
    const accountMap = new Map(accounts.map(a => [a.id, a]));
    const hasImportData = !!(tx.is_import || tx.import_id);
    TX_EDIT_STATE = {
      txId: id, accounts, txTypes, terceros, branches: allowedBranches, costCenters, postableAccountIds, accountMap,
      txBranchId: tx.branch_id || '',
      selectedThird: tx.third_party_id || '',
      activeImports,
      isImport: hasImportData,
      importId: tx.import_id || '',
      importInvoiceRef: tx.import_invoice_ref || '',
      importTrm: tx.import_trm || 0,
      lines: lines.map(l => ({
        account_id: l.account_id,
        third_party_id: l.third_party_id || tx.third_party_id || '',
        cost_center_id: l.cost_center_id || '',
        debit: l.debit || 0,
        credit: l.credit || 0,
        description: l.description || '',
        cross_doc_ref: l.cross_doc_ref || '',
        ret_base: '',
        ret_rate: '',
        line_order: l.line_order || 0,
        branch_id: l.branch_id || tx.branch_id || '',
        import_id: l.import_id || tx.import_id || '',
        import_concept: l.import_concept || '',
        import_invoice_ref: l.import_invoice_ref || tx.import_invoice_ref || '',
        import_trm: l.import_trm || tx.import_trm || 0,
      })),
    };
    (window as any).TX_EDIT_STATE = TX_EDIT_STATE;

    const warnHtml = deps.warnings.length
      ? `<div class="mb-4 p-3 rounded-lg" style="background:#FFFBEB;border:1px solid #D97706">${deps.warnings.map(w => `<p class="text-sm" style="color:#92400E"><i class="fas fa-triangle-exclamation mr-2"></i>${esc(w)}</p>`).join('')}</div>`
      : '';

    openModal(
      `<i class="fas fa-pencil mr-2" style="color:#7C3AED"></i>Modificar — ${esc(tx.number || '')}`,
      `${warnHtml}
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <div class="form-group">
          <label class="form-label">Tipo</label>
          <input class="form-input" value="${esc(tx.expand?.tx_type_id?.name || '')}" readonly style="background:#F9FAFB">
        </div>
        <div class="form-group">
          <label class="form-label">Número</label>
          <input class="form-input" value="${esc(tx.number || '')}" readonly style="background:#F9FAFB">
        </div>
        <div class="form-group">
          <label class="form-label">Fecha</label>
          <input id="edit-tx-date" type="date" class="form-input" value="${esc(tx.date || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Vencimiento</label>
          <input id="edit-tx-due-date" type="date" class="form-input" value="${esc(addDaysToDate(tx.date || todayStr(), tx.payment_days || 0))}">
        </div>
        <div class="form-group md:col-span-2">
          <label class="form-label">Tercero</label>
          <div class="flex gap-2">
            <div id="edit-tx-third-search-wrap" class="relative" style="flex:1">
              <input id="edit-tx-third-search" class="form-input" autocomplete="off" placeholder="Buscar tercero por documento o nombre" value="${esc(thirdDisplay(terceros.find(t => t.id === tx.third_party_id) || null))}">
              <input id="edit-tx-third" type="hidden" value="${esc(tx.third_party_id || '')}">
              <div id="edit-tx-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
            </div>
            <button id="btn-edit-cartera" class="btn btn-outline btn-sm" title="Ver saldo de cartera del tercero" style="white-space:nowrap;border-color:#7C3AED;color:#7C3AED" ${tx.third_party_id ? '' : 'disabled'}>
              <i class="fas fa-file-invoice-dollar"></i> Cartera
            </button>
          </div>
        </div>
        <div class="form-group md:col-span-2">
          <label class="form-label">Descripción</label>
          <input id="edit-tx-desc" class="form-input" value="${esc(tx.description || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Sucursal</label>
          <select id="edit-tx-branch" class="form-input">
            ${allowedBranches.map(b => `<option value="${esc(b.id)}" ${b.id === tx.branch_id ? 'selected' : ''}>${esc(b.code)} - ${esc(b.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Libro Contable</label>
          <select id="edit-tx-book-type" class="form-input">
            <option value="both" ${tx.book_type !== 'local' && tx.book_type !== 'niif' ? 'selected' : ''}>NIIF y Local</option>
            <option value="local" ${tx.book_type === 'local' ? 'selected' : ''}>Solo Local</option>
            <option value="niif" ${tx.book_type === 'niif' ? 'selected' : ''}>Solo NIIF</option>
          </select>
        </div>
        ${buildImportHeaderHtml(activeImports, { is_import: hasImportData, import_id: tx.import_id, import_invoice_ref: tx.import_invoice_ref, import_trm: tx.import_trm }, 'edit-tx')}
      </div>
      <div class="border-t pt-4" style="border-color:#F0F0F0">
        <div class="flex items-center justify-between mb-3">
          <h4 class="font-bold text-sm" style="color:#0D2137">Líneas contables</h4>
          <button class="btn btn-outline btn-sm" onclick="addEditTxLine()"><i class="fas fa-plus"></i> Agregar línea</button>
        </div>
        <div id="edit-tx-lines"></div>
        <div id="edit-tx-balance" class="balance-indicator balance-err mt-3"><i class="fas fa-triangle-exclamation"></i> Descuadrada</div>
      </div>`,
      `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" onclick="saveEditTx('${esc(id)}')"><i class="fas fa-floppy-disk"></i> Guardar cambios</button>`,
      true,
      tabKey
    );

    renderEditTxLines(true);
    bindEditCarteraEvents();
  } catch (err) {
    (window as any).__txModalOpen = false;
    openModal('Error', `<p class="text-sm" style="color:#EF4444">${esc(err.message)}</p>`, '<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>', true, tabKey);
  }
}

function bindEditCarteraEvents() {
  const third = $('#edit-tx-third');
  const thirdInput = $('#edit-tx-third-search');
  const btn = $('#btn-edit-cartera');
  if (!third || !btn || !thirdInput) return;

  if (TX_EDIT_STATE) TX_EDIT_STATE.selectedThird = third.value || TX_EDIT_STATE.selectedThird || '';

  $('#edit-tx-date')?.addEventListener('change', () => {
    const dateVal = ($('#edit-tx-date') as HTMLInputElement)?.value;
    const dueDateEl = $('#edit-tx-due-date') as HTMLInputElement;
    const thirdId = third.value || TX_EDIT_STATE.selectedThird;
    const thirdObj = TX_EDIT_STATE.terceros?.find(t => t.id === thirdId);
    const payDays = Number(thirdObj?.payment_days || 0);
    if (dueDateEl && dateVal) {
      dueDateEl.value = addDaysToDate(dateVal, payDays);
    }
  });

  initThirdSearchInput({
    state: TX_EDIT_STATE,
    hiddenId: 'edit-tx-third',
    inputId: 'edit-tx-third-search',
    resultsId: 'edit-tx-third-results',
    onSelected: (thirdId) => {
      btn.disabled = !thirdId;
      if (TX_EDIT_STATE) TX_EDIT_STATE.selectedThird = thirdId || '';
      const dueDateInput = $('#edit-tx-due-date') as HTMLInputElement;
      const txDateInput = $('#edit-tx-date') as HTMLInputElement;
      if (dueDateInput && thirdId) {
        const thirdObj = TX_EDIT_STATE.terceros?.find(t => t.id === thirdId);
        const payDays = Number(thirdObj?.payment_days || 0);
        const baseDate = txDateInput?.value || todayStr();
        dueDateInput.value = addDaysToDate(baseDate, payDays);
      }
    }
  });
  btn.disabled = !third.value;
  btn.onclick = () => showCarteraModal(third.value, { returnToPrevious: true });

  $('#edit-tx-date')?.addEventListener('keydown', (e) => { if((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) { e.preventDefault(); $('#edit-tx-due-date')?.focus(); }});
  $('#edit-tx-due-date')?.addEventListener('keydown', (e) => { if((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) { e.preventDefault(); $('#edit-tx-third-search')?.focus(); }});
  $('#edit-tx-third-search')?.addEventListener('keydown', (e) => {
    if((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) {
      const res = $('#edit-tx-third-results');
      if (!res || res.style.display === 'none') {
        e.preventDefault();
        $('#edit-tx-desc')?.focus();
      }
    }
  });
  $('#edit-tx-desc')?.addEventListener('keydown', (e) => { if((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) { e.preventDefault(); $('#edit-tx-line-account-0-search')?.focus(); }});
}

function addEditTxLine(row = null) {
  TX_EDIT_STATE.lines.push(row || { account_id: '', third_party_id: '', cost_center_id: '', debit: 0, credit: 0, description: '', cross_doc_ref: '', ret_base: '', ret_rate: '' });
  renderEditTxLines(true);
}

function removeEditTxLine(i) {
  TX_EDIT_STATE.lines.splice(i, 1);
  renderEditTxLines(true);
}

function autoAppendEditTxLineFrom(i) {
  const line = TX_EDIT_STATE.lines[i];
  if (!line) return;
  const isLast = i === (TX_EDIT_STATE.lines.length - 1);
  if (!isLast) return;
  const debit = Number(line.debit || 0);
  const credit = Number(line.credit || 0);
  const hasSingleSideAmount = (debit > 0 && credit <= 0) || (credit > 0 && debit <= 0);
  if (!line.account_id || !hasSingleSideAmount) return;
  addEditTxLine();
}

function editEditTxLineComment(i) {
  openLineComment(i, 'edit');
}

function updateEditTxLine(i, field, value) {
  TX_EDIT_STATE.lines[i][field] = value;
  if (field === 'debit'  && Number(value) > 0) TX_EDIT_STATE.lines[i].credit = 0;
  if (field === 'credit' && Number(value) > 0) TX_EDIT_STATE.lines[i].debit  = 0;
  if (field === 'account_id') {
    TX_EDIT_STATE.lines[i].cross_doc_ref = '';
    TX_EDIT_STATE.lines[i].ret_base = '';
    const acct = TX_EDIT_STATE.accountMap.get(value);
    if (acct?.maneja_retenciones) {
      const tipos = (acct.tipos_retencion || '').split(',').filter(Boolean);
      TX_EDIT_STATE.lines[i].ret_rate = String(defaultRetRate(tipos, acct));
    } else {
      TX_EDIT_STATE.lines[i].ret_rate = '';
    }

    // Auto-detectar importación si la cuenta es de tránsito (ej: 14650596 -> IMP-96, 14650593 -> IMP-93)
    if (acct?.code && acct.code.startsWith('146505')) {
      const digits = acct.code.replace(/^146505/, '').trim();
      const importsList = Array.isArray(TX_EDIT_STATE.activeImports) ? TX_EDIT_STATE.activeImports : [];
      const matchedImp = importsList.find((imp: any) => {
        const numDigits = String(imp.number || '').replace(/\D/g, '');
        return (digits && numDigits === digits) || (digits && String(imp.number || '').toLowerCase().includes(digits.toLowerCase()));
      });
      if (matchedImp) {
        const chk = document.getElementById('edit-tx-is-import') as HTMLInputElement;
        if (chk && !chk.checked) {
          chk.checked = true;
          (window as any).toggleTxImportMode(true, 'edit-tx');
        }
        const impSel = document.getElementById('edit-tx-import-id') as HTMLSelectElement;
        if (impSel) {
          impSel.value = matchedImp.id;
          (window as any).onTxImportSelected(matchedImp.id, 'edit-tx');
        }
        if (!TX_EDIT_STATE.lines[i].import_concept) {
          TX_EDIT_STATE.lines[i].import_concept = 'fob';
        }
        (window as any).showToast?.(`Importación ${matchedImp.number} detectada por la cuenta ${acct.code}`, 'info');
      }
    }
    renderEditTxLines(value !== ''); // No repintar si el valor es vacío (el usuario está escribiendo)
  } else if (field === 'ret_base' || field === 'ret_rate') {
    const base = Number(TX_EDIT_STATE.lines[i].ret_base || 0);
    const rate = Number(TX_EDIT_STATE.lines[i].ret_rate  || 0);
    const el = document.getElementById(`edit-ret-calc-${i}`);
    if (el) el.textContent = base && rate ? fmt(base * rate / 100) : '$0';
  } else if (field === 'debit' || field === 'credit') {
    // Update only the counterpart input in-place to avoid destroying focus.
    const counterField = field === 'debit' ? 'credit' : 'debit';
    const counterEl = document.getElementById(`edit-tx-line-${counterField}-${i}`);
    if (counterEl) {
      const lock = Number(value) > 0;
      counterEl.disabled = lock;
      if (lock) counterEl.value = '';
    }
    updateEditTxBalance();
  } else {
    renderEditTxLines(false);
  }
}

function applyEditRetentionCalc(i) {
  const line = TX_EDIT_STATE.lines[i];
  const base = Number(line.ret_base || 0);
  const acct = TX_EDIT_STATE.accountMap.get(line.account_id);
  const tipos = (acct?.tipos_retencion || '').split(',').filter(Boolean);
  const rate = Number(line.ret_rate || defaultRetRate(tipos, acct) || 0);
  TX_EDIT_STATE.lines[i].ret_rate = rate ? String(rate) : '';
  if (!base || !rate) return showToast('Ingresa la base gravable para calcular la retención', 'warning');
  const amount = Math.round(base * rate / 100);
  if (acct?.nature === 'debit') {
    TX_EDIT_STATE.lines[i].debit  = amount;
    TX_EDIT_STATE.lines[i].credit = 0;
  } else {
    TX_EDIT_STATE.lines[i].credit = amount;
    TX_EDIT_STATE.lines[i].debit  = 0;
  }
  renderEditTxLines(true);
  autoAppendEditTxLineFrom(i);
  showToast(`Retención aplicada: ${fmt(amount)}`, 'success');
}

function updateEditTxBalance() {
  const decimals = typeof (window as any).getDecimalPlaces === 'function' ? (window as any).getDecimalPlaces() : 2;
  const factor = Math.pow(10, decimals);
  const totals = TX_EDIT_STATE.lines.reduce((acc, l) => {
    acc.d += Number(l.debit  || 0);
    acc.c += Number(l.credit || 0);
    return acc;
  }, { d: 0, c: 0 });

  const roundedD = Math.round((totals.d + Number.EPSILON) * factor) / factor;
  const roundedC = Math.round((totals.c + Number.EPSILON) * factor) / factor;
  const diff = Math.abs(roundedD - roundedC);
  const ok = diff < Math.pow(10, -decimals) && roundedD > 0;
  const b  = document.getElementById('edit-tx-balance');
  if (!b) return;
  b.className = `balance-indicator ${ok ? 'balance-ok' : 'balance-err'}`;
  b.innerHTML = ok
    ? `<i class="fas fa-check-circle"></i> Cuadrada: Débito ${fmt(roundedD)} = Crédito ${fmt(roundedC)}`
    : `<i class="fas fa-triangle-exclamation"></i> Diferencia: ${fmt(diff)}`;
}

function renderEditTxLines(repaint = true) {
  const isImportMode = !!(TX_EDIT_STATE.isImport || ($('#edit-tx-is-import') as HTMLInputElement)?.checked);
  const gridTemplate = isImportMode
    ? 'minmax(170px,210px) minmax(170px,210px) minmax(95px,115px) minmax(125px,145px) minmax(95px,110px) minmax(95px,110px) minmax(90px,110px) minmax(90px,110px) auto auto'
    : 'minmax(190px,220px) minmax(190px,220px) minmax(100px,120px) minmax(100px,120px) minmax(100px,120px) minmax(90px,110px) minmax(90px,110px) auto auto';

  if (repaint) {
    const html = TX_EDIT_STATE.lines.map((line, i) => {
      const acct      = TX_EDIT_STATE.accountMap.get(line.account_id);
      const needsThird = !!acct?.requires_third_party;
      const needsCruce = !!acct?.maneja_cruce;
      const needsRet   = !!acct?.maneja_retenciones;
      const hasComment = !!String(line.description || '').trim();
      const tiposRet   = (acct?.tipos_retencion || '').split(',').filter(Boolean);
      const calcBase   = Number(line.ret_base || 0);
      const calcRate   = Number(line.ret_rate !== '' ? line.ret_rate : (tiposRet.length ? defaultRetRate(tiposRet, acct) : 0));
      const calcAmount = calcBase && calcRate ? fmt(calcBase * calcRate / 100) : '$0';
      const debitVal   = Number(line.debit || 0);
      const creditVal  = Number(line.credit || 0);
      const headerBranchId = (document.getElementById('edit-tx-branch') as HTMLSelectElement)?.value || TX_EDIT_STATE.txBranchId || '';
      const lineBranchId = line.branch_id || headerBranchId || '';
      return `
      <div class="tx-line-row" data-i="${i}" style="display:grid;grid-template-columns:${gridTemplate};gap:8px;align-items:center">
        <div style="display:flex;flex-direction:column;gap:3px;min-width:0">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-list-tree" style="color:#334155;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#334155;white-space:nowrap">Cuenta contable</span>
            <span class="text-xs" style="color:#B91C1C">Obligatorio</span>
          </div>
          <div id="edit-tx-line-account-${i}-wrap" class="relative">
            <input id="edit-tx-line-account-${i}-search" class="form-input" style="font-size:13px" autocomplete="off" placeholder="Buscar cuenta...">
            <input id="edit-tx-line-account-${i}" type="hidden" value="${esc(line.account_id || '')}">
            <div id="edit-tx-line-account-${i}-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:220px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:20"></div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:3px;min-width:0">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-user-tag" style="color:#334155;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#334155;white-space:nowrap">Tercero línea</span>
            ${needsThird ? '<span class="text-xs" style="color:#B91C1C">Obligatorio</span>' : '<span class="text-xs" style="color:#94A3B8">Opcional</span>'}
          </div>
          <div id="edit-tx-line-third-${i}-wrap" class="relative">
            <input id="edit-tx-line-third-${i}-search" class="form-input" style="font-size:13px" autocomplete="off" placeholder="Buscar tercero de la línea">
            <input id="edit-tx-line-third-${i}" type="hidden" value="${esc(line.third_party_id || '')}">
            <div id="edit-tx-line-third-${i}-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:220px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:20"></div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:3px">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-link" style="color:#7C3AED;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#7C3AED;white-space:nowrap">Doc. de Cruce</span>
            ${needsCruce ? '<span class="text-xs font-bold" style="color:#B91C1C">Obligatorio</span>' : ''}
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <input id="edit-tx-line-cruce-${i}" class="form-input" style="font-size:13px;${needsCruce && !line.cross_doc_ref ? 'border-color:#FCA5A5;' : ''}" ${needsCruce ? '' : 'disabled'} placeholder="${needsCruce ? 'N° Doc/Factura *' : 'N° factura'}" value="${esc(line.cross_doc_ref || '')}" oninput="updateEditTxLine(${i}, 'cross_doc_ref', this.value)" onkeydown="if((event.key==='Enter' || event.key==='Tab') && !event.shiftKey){ event.preventDefault(); document.getElementById('edit-tx-line-debit-${i}')?.focus(); }">
            ${needsCruce ? `<button class="btn btn-outline btn-sm" style="padding:3px 8px;font-size:11px;border-color:#7C3AED;color:#7C3AED;flex-shrink:0" title="Consultar cartera de este tercero" onclick="showCarteraForLine(${i}, 'edit')"><i class="fas fa-search"></i></button>` : ''}
          </div>
        </div>

        ${isImportMode ? `
        <div style="display:flex;flex-direction:column;gap:3px">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-boxes-stacked" style="color:#2563EB;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#2563EB;white-space:nowrap">Concepto Imp.</span>
          </div>
          <select class="form-input" style="font-size:12px;padding:4px 6px;height:32px;border-color:#93C5FD;background:#EFF6FF" onchange="updateEditTxLine(${i}, 'import_concept', this.value)">
            <option value="">-- Sin concepto --</option>
            <option value="fob" ${line.import_concept === 'fob' ? 'selected' : ''}>1. FOB Mercancía</option>
            <option value="freight" ${line.import_concept === 'freight' ? 'selected' : ''}>2. Flete Int.</option>
            <option value="insurance" ${line.import_concept === 'insurance' ? 'selected' : ''}>3. Seguro Int.</option>
            <option value="customs" ${line.import_concept === 'customs' ? 'selected' : ''}>4. Aduana / DIAN</option>
            <option value="local_carrier" ${line.import_concept === 'local_carrier' ? 'selected' : ''}>5. Transporte Local</option>
            <option value="local_other" ${line.import_concept === 'local_other' ? 'selected' : ''}>6. Otros Gastos</option>
            <option value="bank_fees" ${line.import_concept === 'bank_fees' ? 'selected' : ''}>7. Gastos Bancarios / Comisiones</option>
            <option value="payment" ${line.import_concept === 'payment' ? 'selected' : ''}>8. Pago / Abono (Informativo - Tesorería)</option>
            <option value="capitalization" ${line.import_concept === 'capitalization' ? 'selected' : ''}>9. Capitalización / Cierre Inventario</option>
          </select>
        </div>
        ` : ''}

        <div style="display:flex;flex-direction:column;gap:3px">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-building" style="color:#4B5563;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#4B5563;white-space:nowrap">Sucursal</span>
          </div>
          <select class="form-input" style="font-size:13px;padding:4px 8px;height:32px" onchange="updateEditTxLine(${i}, 'branch_id', this.value)">
            ${(TX_EDIT_STATE.branches || []).map(b => `<option value="${esc(b.id)}" ${b.id === lineBranchId ? 'selected' : ''}>${esc(b.code)} - ${esc(b.name)}</option>`).join('')}
          </select>
        </div>

        <div style="display:flex;flex-direction:column;gap:3px">
          <div style="display:flex;align-items:center;gap:6px">
            <i class="fas fa-folder-tree" style="color:#4B5563;font-size:11px"></i>
            <span class="text-xs font-semibold" style="color:#4B5563;white-space:nowrap">Centro Costo</span>
          </div>
          <select class="form-input" style="font-size:13px;padding:4px 8px;height:32px" onchange="updateEditTxLine(${i}, 'cost_center_id', this.value)">
            <option value="">-- Ninguno --</option>
            ${(TX_EDIT_STATE.costCenters || []).map(cc => `<option value="${esc(cc.id)}" ${cc.id === line.cost_center_id ? 'selected' : ''}>${esc(cc.code)} - ${esc(cc.name)}</option>`).join('')}
          </select>
        </div>

        <input id="edit-tx-line-debit-${i}" class="form-input text-right" ${creditVal > 0 ? 'disabled' : ''} value="${line.debit ? esc(line.debit) : ''}" placeholder="Débito" oninput="updateEditTxLine(${i}, 'debit', parseNum(this.value))" onkeydown="handleTxLineDebitKeydown(event, ${i}, true)" onblur="autoAppendEditTxLineFrom(${i})">
        <input id="edit-tx-line-credit-${i}" class="form-input text-right" ${debitVal > 0 ? 'disabled' : ''} value="${line.credit ? esc(line.credit) : ''}" placeholder="Crédito" oninput="updateEditTxLine(${i}, 'credit', parseNum(this.value))" onkeydown="handleTxLineCreditKeydown(event, ${i}, true)" onblur="autoAppendEditTxLineFrom(${i})">

        <button class="btn btn-outline btn-sm" title="Comentario por registro" style="${hasComment ? 'border-color:#16A34A;color:#16A34A;background:#F0FDF4' : 'border-color:#64748B;color:#334155'}" onclick="editEditTxLineComment(${i})"><i class="fas fa-comment-dots"></i></button>
        <button class="btn btn-danger btn-sm" onclick="removeEditTxLine(${i})"><i class="fas fa-xmark"></i></button>
      </div>
      ${needsRet ? `
      <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:-2px 0 6px 0;padding:7px 10px;background:#FFFBEB;border-left:3px solid #D97706;border-radius:0 6px 6px 0">
        <i class="fas fa-percent" style="color:#D97706;font-size:11px"></i>
        <span class="text-xs font-semibold" style="color:#92400E;white-space:nowrap">Calculadora de Retención</span>
         ${tiposRet.map(t => `<span class="badge" style="background:#FEF3C7;color:#92400E;font-size:10px">${retRateLabel(t, acct)}</span>`).join('')}
        <span class="text-xs" style="color:#92400E">Base:</span>
        <input class="form-input" style="max-width:140px;font-size:13px" type="number" min="0" step="1" placeholder="Base gravable"
               value="${esc(line.ret_base || '')}" oninput="updateEditTxLine(${i}, 'ret_base', this.value)">
        <span class="text-xs" style="color:#92400E">×</span>
         <span class="badge" style="background:#FDE68A;color:#92400E;font-size:11px">${esc(calcRate)}%</span>
        <span id="edit-ret-calc-${i}" class="text-sm font-bold" style="color:#D97706;min-width:70px">${calcAmount}</span>
        <button class="btn btn-sm" style="background:#D97706;color:#fff;padding:4px 10px;font-size:12px" onclick="applyEditRetentionCalc(${i})">
          <i class="fas fa-check"></i> Aplicar
        </button>
      </div>` : ''}`;
    }).join('');
    const el = document.getElementById('edit-tx-lines');
    if (el) el.innerHTML = html || '<p style="color:#9CA3AF">Agrega al menos una línea.</p>';
    bindTxLineThirdSearches('edit');
    bindTxLineAccountSearches('edit');
  }

  updateEditTxBalance();
}

async function saveEditTx(txId) {
  if (!can('canWrite')) return showToast('No tienes permisos para modificar transacciones', 'error');
  const txDate  = document.getElementById('edit-tx-date')?.value || '';
  const txDesc  = (document.getElementById('edit-tx-desc')?.value || '').trim();
  const thirdId = document.getElementById('edit-tx-third')?.value || TX_EDIT_STATE.selectedThird || '';

  if (!txDate) return showToast('La fecha es obligatoria', 'warning');
  if (!txDesc) return showToast('La descripción es obligatoria', 'warning');

  const validLines = TX_EDIT_STATE.lines.filter(l => l.account_id && (Number(l.debit) > 0 || Number(l.credit) > 0));
  if (validLines.length < 2) return showToast('Se requieren al menos 2 líneas contables', 'warning');

  const nonPostable = validLines.find(l => !TX_EDIT_STATE.postableAccountIds.has(l.account_id));
  if (nonPostable) {
    const acc = TX_EDIT_STATE.accounts.find(a => a.id === nonPostable.account_id);
    return showToast(`La cuenta ${acc?.code || ''} es de mayor; usa una cuenta auxiliar`, 'error');
  }

  const missingThirdLine = validLines.find((l) => {
    const a = TX_EDIT_STATE.accounts.find(x => x.id === l.account_id);
    return !!a?.requires_third_party && !(l.third_party_id || thirdId);
  });
  if (missingThirdLine) {
    const idx = TX_EDIT_STATE.lines.indexOf(missingThirdLine);
    return showToast(`La línea ${idx + 1} requiere tercero. Selecciónalo en la línea o en el encabezado.`, 'error');
  }

  // Regla 3: cuentas con documento de cruce obligatorio en edición
  const missingCrossDocLine = validLines.find((l) => {
    const a = TX_EDIT_STATE.accountMap.get(l.account_id) || TX_EDIT_STATE.accounts.find(x => x.id === l.account_id);
    return !!a?.maneja_cruce && !String(l.cross_doc_ref || '').trim();
  });
  if (missingCrossDocLine) {
    const idx = TX_EDIT_STATE.lines.indexOf(missingCrossDocLine);
    const a = TX_EDIT_STATE.accountMap.get(missingCrossDocLine.account_id) || TX_EDIT_STATE.accounts.find(x => x.id === missingCrossDocLine.account_id);
    const accLabel = a ? `${a.code} - ${a.name}` : 'seleccionada';
    const cruceInput = document.getElementById(`edit-tx-line-cruce-${idx}`) as HTMLInputElement;
    if (cruceInput) cruceInput.focus();
    return showToast(`La línea ${idx + 1} (Cuenta ${accLabel}) está configurada para uso de documento de cruce. Es obligatorio ingresar un documento de cruce.`, 'warning');
  }

  const decimals = typeof (window as any).getDecimalPlaces === 'function' ? (window as any).getDecimalPlaces() : 2;
  const factor = Math.pow(10, decimals);
  const sum = validLines.reduce((acc, l) => ({ d: acc.d + Number(l.debit || 0), c: acc.c + Number(l.credit || 0) }), { d: 0, c: 0 });
  const roundedD = Math.round((sum.d + Number.EPSILON) * factor) / factor;
  const roundedC = Math.round((sum.c + Number.EPSILON) * factor) / factor;
  const diff = Math.abs(roundedD - roundedC);

  if (roundedD <= 0 && roundedC <= 0) {
    return showToast('Los montos de la transacción deben ser mayores a cero', 'warning');
  }
  if (diff >= Math.pow(10, -decimals) || roundedD <= 0) {
    return showToast(`La transacción no está cuadrada. Diferencia: ${fmt(diff)}`, 'error');
  }

  if (typeof isPeriodClosed === 'function') {
    const closed = await isPeriodClosed(txDate);
    if (closed) return showToast(`El período ${txDate.slice(0,7)} está cerrado. No se puede modificar.`, 'error');
  }

  const btn = document.querySelector('#modal-footer .btn-primary');
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...'; }

  try {
    const editImportCheckEl = $('#edit-tx-is-import') as HTMLInputElement | null;
    const isImportMode = editImportCheckEl ? !!editImportCheckEl.checked : !!TX_EDIT_STATE.isImport;
    const impId = isImportMode ? (($('#edit-tx-import-id') as HTMLSelectElement)?.value || '') : '';
    const invRef = isImportMode ? (($('#edit-tx-import-invoice-ref') as HTMLInputElement)?.value.trim() || '') : '';
    const trmVal = isImportMode ? (parseFloat(($('#edit-tx-import-trm') as HTMLInputElement)?.value || '0') || 0) : 0;

    if (isImportMode && !impId) {
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-floppy-disk"></i> Guardar cambios'; }
      return showToast('Has marcado esta transacción como Gasto de Importación. Debes seleccionar la importación correspondiente.', 'warning');
    }

    const txBranchId = (document.getElementById('edit-tx-branch') as HTMLSelectElement)?.value || null;

    const bookType = (document.getElementById('edit-tx-book-type') as HTMLSelectElement)?.value || 'both';

    await API.updateTransaction(txId, {
      date: txDate,
      description: txDesc,
      third_party_id: thirdId || null,
      payment_days: calcPaymentDays(txDate, (document.getElementById('edit-tx-due-date') as HTMLInputElement)?.value || txDate),
      branch_id: txBranchId,
      book_type: bookType,
      is_import: isImportMode,
      import_id: isImportMode ? impId : null,
      import_invoice_ref: isImportMode ? invRef : '',
      import_trm: isImportMode && trmVal > 0 ? trmVal : null,
    }, validLines.map((l, idx) => ({
      account_id: l.account_id,
      third_party_id: l.third_party_id || thirdId || null,
      cost_center_id: l.cost_center_id || null,
      debit: Number(l.debit || 0),
      credit: Number(l.credit || 0),
      description: l.description || '', // Ítem 8: sin fallback
      line_order: idx + 1,
      cross_doc_ref: l.cross_doc_ref || '',
      branch_id: l.branch_id || txBranchId || null,
      import_id: (isImportMode && l.import_concept) ? impId : null,
      import_concept: (isImportMode && l.import_concept) ? l.import_concept : null,
      import_invoice_ref: (isImportMode && l.import_concept) ? invRef : '',
      import_trm: (isImportMode && l.import_concept && trmVal > 0) ? trmVal : null,
    })));
    _closeTxModal();
    showToast('Transacción modificada exitosamente', 'success');
    loadConsultaTxPage();
  } catch (err) {
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-floppy-disk"></i> Guardar cambios'; }
    showToast(err.message, 'error');
  }
}

// ── Eliminación física (admin y contador) ──────────────────────────────────────────
function deleteTxPhysical(id, number) {
  if (!requireRole('admin', 'administrador', 'superadmin', 'superadministrador', 'contador')) return showToast('Solo el administrador, superadministrador o contador puede eliminar transacciones físicamente', 'error');

  openModal(
    '<i class="fas fa-spinner fa-spin mr-2"></i>Verificando dependencias...',
    '<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Analizando...</div>',
    '', false
  );

  API.checkTxDependencies(id).then(deps => {
    if (deps.blocks.length) {
      const listHtml = deps.blocks.map(b => `<li class="text-sm py-1"><i class="fas fa-ban mr-2" style="color:#EF4444"></i>${esc(b)}</li>`).join('');
      return openModal(
        '<i class="fas fa-lock mr-2" style="color:#EF4444"></i>No se puede eliminar',
        `<p class="text-sm mb-3" style="color:#374151">Esta transacción no puede eliminarse por las siguientes razones:</p>
         <ul class="space-y-1">${listHtml}</ul>
         <p class="text-sm mt-4" style="color:#6B7280">Usa <strong>Anular</strong> para invalidarla contablemente sin perder la trazabilidad.</p>`,
        '<button class="btn btn-outline" onclick="closeModal()">Entendido</button>'
      );
    }

    const warnHtml = deps.warnings.length
      ? `<div class="mb-3 p-3 rounded-lg" style="background:#FFFBEB;border:1px solid #D97706">${deps.warnings.map(w => `<p class="text-sm" style="color:#92400E"><i class="fas fa-triangle-exclamation mr-2"></i>${esc(w)}</p>`).join('')}</div>`
      : '';

    openModal(
      '<i class="fas fa-trash mr-2" style="color:#991B1B"></i>Eliminación Total por Registro',
      `${warnHtml}
       <div class="p-3 rounded-lg mb-4" style="background:#FEF2F2;border:1px solid #FECACA">
         <p class="text-sm font-semibold mb-1" style="color:#991B1B"><i class="fas fa-triangle-exclamation mr-2"></i>Esta acción es IRREVERSIBLE (Eliminación Total)</p>
         <p class="text-sm" style="color:#374151">Se eliminará permanentemente el comprobante <strong>${esc(number)}</strong>, sus líneas contables y <strong>todos los movimientos de inventario asociados</strong> (revertiendo el stock en bodega). No podrá recuperarse.</p>
       </div>
       <div class="form-group">
         <label class="form-label">Para confirmar, escribe el número del comprobante: <strong>${esc(number)}</strong></label>
         <input id="delete-tx-confirm-input" class="form-input" placeholder="${esc(number)}" autocomplete="off">
       </div>
       <div class="form-group mt-3">
         <label class="form-label">Motivo/Explicación de la eliminación <span style="color:#EF4444">*</span></label>
         <textarea id="delete-tx-reason-input" class="form-input w-full" rows="3" placeholder="Escribe la explicación detallada de por qué eliminas este comprobante..."></textarea>
         <p class="text-xs text-gray-500 mt-1">Este motivo quedará registrado en los logs de auditoría contable (mínimo 8 caracteres).</p>
       </div>`,
      `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-danger" id="btn-confirm-delete-tx" onclick="_confirmDeleteTx('${esc(id)}','${esc(number)}')">
         <i class="fas fa-trash"></i> Eliminar definitivamente todo
       </button>`
    );
  }).catch(err => {
    openModal('Error', `<p class="text-sm" style="color:#EF4444">${esc(err.message)}</p>`, '<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>');
  });
}

async function _confirmDeleteTx(id: string, number: string) {
  const input = ((document.getElementById('delete-tx-confirm-input') as HTMLInputElement)?.value || '').trim();
  if (input !== number) return showToast(`Escribe exactamente: ${number}`, 'warning');

  const reason = ((document.getElementById('delete-tx-reason-input') as HTMLTextAreaElement)?.value || '').trim();
  if (reason.length < 8) return showToast('Ingresa un motivo descriptivo de al menos 8 caracteres', 'warning');

  const btn = document.getElementById('btn-confirm-delete-tx') as HTMLButtonElement;
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Eliminando registro e inventario...'; }

  try {
    const safeId = pb.escapeFilterValue(id);

    // 1. Obtener movimientos de inventario directos por tx_id
    const directMovs = await pb.listAll('inventory_movements', { filter: `tx_id="${safeId}"` }).catch(() => []);
    
    // 2. Obtener facturas de venta vinculadas y sus movimientos
    const sales = await pb.listAll('invoices', { filter: `tx_id="${safeId}"` }).catch(() => []);
    
    // 3. Obtener facturas de compra vinculadas y sus movimientos
    const purchases = await pb.listAll('purchase_invoices', { filter: `tx_id="${safeId}"` }).catch(() => []);

    const movMap = new Map<string, any>();
    (directMovs || []).forEach((m: any) => movMap.set(m.id, m));

    for (const s of sales) {
      if (s.inv_movement_id && !movMap.has(s.inv_movement_id)) {
        const m = await pb.get('inventory_movements', s.inv_movement_id).catch(() => null);
        if (m) movMap.set(m.id, m);
      }
    }
    for (const p of purchases) {
      if (p.inv_movement_id && !movMap.has(p.inv_movement_id)) {
        const m = await pb.get('inventory_movements', p.inv_movement_id).catch(() => null);
        if (m) movMap.set(m.id, m);
      }
    }

    // 4. Procesar, anular (revertir stock) y eliminar físicamente cada movimiento de inventario
    for (const [movId, mov] of movMap) {
      try {
        if (mov.status === 'applied') {
          await API.voidInventoryMovement(movId, `Reversión por eliminación física de transacción ${number} | Motivo: ${reason}`).catch((e: any) => {
            console.warn(`Aviso al revertir stock de movimiento ${movId}:`, e);
          });
        }
        await pb.delete('inventory_movements', movId);
      } catch (errMov) {
        console.warn(`Aviso al eliminar movimiento de inventario ${movId}:`, errMov);
      }
    }

    // 5. Desvincular facturas de venta o compra
    for (const s of sales) {
      await pb.update('invoices', s.id, { tx_id: '', inv_movement_id: '', status: 'draft' }).catch(() => {});
    }
    for (const p of purchases) {
      await pb.update('purchase_invoices', p.id, { tx_id: '', inv_movement_id: '', status: 'draft' }).catch(() => {});
    }

    // 6. Eliminar la transacción contable principal
    await pb.delete('transactions', id);
    await API.logAudit('DELETE', 'transactions', id, `Eliminación física total del comprobante ${number} y ${movMap.size} movimiento(s) de inventario asociado(s) | Motivo: ${reason}`);

    closeModal();
    showToast(`Comprobante ${number} y su inventario asociado eliminados permanentemente`, 'success');
    loadConsultaTxPage();
  } catch (err: any) {
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-trash"></i> Eliminar definitivamente todo'; }
    showToast(err.message, 'error');
  }
}

// ── Impresión: Nota Contable ─────────────────────────────────────────────────
async function printTxNotaContable(id) {
  try {
    let tx: any = null;
    let lines: any[] = [];
    let salesInvoices: any[] = [];
    let purchaseInvoices: any[] = [];
    let companyName = '';
    let companyNit = '';
    let companyAddress = '';
    let companyPhone = '';

    try {
      const [txRes, linesRes, sInvRes, pInvRes, cName, cNit, cAddr, cPhone] = await Promise.all([
        pb.get('transactions', id, { expand: 'tx_type_id,third_party_id,branch_id,import_id,user_id' }),
        pb.listAll('tx_lines', {
          filter: `tx_id="${id}"`,
          sort: 'line_order',
          expand: 'account_id,third_party_id,cost_center_id,branch_id',
          ignoreBranch: true,
        }).catch(async () => await API.getTxLines(id)),
        pb.listAll('invoices', { filter: `tx_id="${id}"` }).catch(() => []),
        pb.listAll('purchase_invoices', { filter: `tx_id="${id}"` }).catch(() => []),
        API.getSetting('company_name').catch(() => ''),
        API.getSetting('company_nit').catch(() => ''),
        API.getSetting('company_address').catch(() => ''),
        API.getSetting('company_phone').catch(() => ''),
      ]);
      tx = txRes;
      lines = linesRes || [];
      salesInvoices = sInvRes || [];
      purchaseInvoices = pInvRes || [];
      companyName = cName || 'EMPRESA';
      companyNit = cNit || '';
      companyAddress = cAddr || '';
      companyPhone = cPhone || '';
    } catch (_) {
      tx = await pb.get('transactions', id, { expand: 'tx_type_id,third_party_id,user_id' });
      lines = await API.getTxLines(id);
    }

    // Resolución limpia del creador para el bloque de firmas (obviando detalles técnicos de auditoría)
    const auditInfo = await resolveTxAuditInfo(tx, id);
    const createdByName = auditInfo.creatorName || tx.expand?.user_id?.name || tx.expand?.user_id?.email || 'Sistema';
    const printedByName = pb.currentUser?.name || pb.currentUser?.email || 'Usuario del Sistema';

    const totalDebit  = lines.reduce((s, l) => s + Number(l.debit  || 0), 0);
    const totalCredit = lines.reduce((s, l) => s + Number(l.credit || 0), 0);
    const diff = Math.abs(totalDebit - totalCredit);
    const isBalanced = diff < 0.005;

    const txTypeCode = tx.expand?.tx_type_id?.code || '';
    const txTypeName = tx.expand?.tx_type_id?.name || tx.expand?.tx_type_id?.prefix || 'COMPROBANTE CONTABLE';

    // Datos del Tercero Principal
    const third = tx.expand?.third_party_id;
    const thirdName = third?.name || tx.third_party_name || '—';
    const thirdDocNum = third?.doc_number || third?.id_number || third?.nit || '';
    const thirdDv = (third?.dv !== undefined && third?.dv !== null && third?.dv !== '') ? `-${third.dv}` : '';
    const thirdDocType = third?.document_type || (thirdDocNum ? 'NIT/CC' : '');
    const thirdDocFull = thirdDocNum ? `${thirdDocType} ${thirdDocNum}${thirdDv}` : '';

    // Determinación de fechas y plazos
    let dueDate = tx.due_date || '';
    if (!dueDate && salesInvoices.length > 0 && salesInvoices[0].due_date) {
      dueDate = salesInvoices[0].due_date;
    }
    if (!dueDate && purchaseInvoices.length > 0 && purchaseInvoices[0].due_date) {
      dueDate = purchaseInvoices[0].due_date;
    }
    if (!dueDate && tx.payment_days) {
      dueDate = addDaysToDate(tx.date || todayStr(), tx.payment_days);
    }
    if (!dueDate) {
      dueDate = tx.date || '';
    }

    const docDate = tx.date || '—';
    const docDueDate = dueDate || docDate;
    const paymentDays = tx.payment_days || (typeof calcPaymentDays === 'function' ? calcPaymentDays(tx.date, docDueDate) : 0);

    // Sede y Libro
    const branchObj = tx.expand?.branch_id;
    const branchName = branchObj ? `${branchObj.code ? branchObj.code + ' - ' : ''}${branchObj.name}` : 'Principal';
    let bookTypeLabel = 'Multilibro (NIIF y Local)';
    if (tx.book_type === 'local') bookTypeLabel = 'Solo Local (Fiscal)';
    else if (tx.book_type === 'niif') bookTypeLabel = 'Solo NIIF (Financiero)';

    // Bloque opcional de Comercio Exterior / Importación
    const isImportTx = !!(tx.is_import || tx.import_id || tx.import_trm || tx.import_invoice_ref);
    let importBannerHtml = '';
    if (isImportTx) {
      const impObj = tx.expand?.import_id;
      const impCode = impObj?.number || tx.import_id || 'IMP';
      const trmFormatted = tx.import_trm ? `$ ${fmt(tx.import_trm)} COP` : '—';
      importBannerHtml = `
      <div class="import-block">
        <div class="import-title">OPERACIÓN DE COMERCIO EXTERIOR / IMPORTACIÓN</div>
        <div class="import-grid">
          <div><span class="lbl">Código Importación:</span> <strong class="val">${esc(impCode)}</strong></div>
          <div><span class="lbl">Factura / BL Ref:</span> <strong class="val">${esc(tx.import_invoice_ref || '—')}</strong></div>
          <div><span class="lbl">TRM Liquidada:</span> <strong class="val">${trmFormatted}</strong></div>
        </div>
      </div>`;
    }

    const linesHtml = lines.map((l, i) => {
      const accCode = l.expand?.account_id?.code || '';
      const accName = l.expand?.account_id?.name || '';
      const lineThirdObj = l.expand?.third_party_id;
      const lineThirdName = lineThirdObj?.name || (l.third_party_id ? 'Tercero: ' + l.third_party_id : (thirdName !== '—' ? thirdName : '—'));
      const lineThirdDoc = lineThirdObj?.doc_number || lineThirdObj?.id_number || lineThirdObj?.nit || '';
      const lineThirdDv = (lineThirdObj?.dv !== undefined && lineThirdObj?.dv !== null && lineThirdObj?.dv !== '') ? `-${lineThirdObj.dv}` : '';
      const lineThirdFullDoc = lineThirdDoc ? `${lineThirdDoc}${lineThirdDv}` : '';

      const ccObj = l.expand?.cost_center_id;
      const ccDisplay = ccObj ? `${ccObj.code ? ccObj.code + ' - ' : ''}${ccObj.name}` : '';

      const crossRef  = l.cross_doc_ref || '';
      const lineDesc = String(l.description || '').trim() || String(tx.description || '').trim();
      const debit  = Number(l.debit  || 0);
      const credit = Number(l.credit || 0);

      return `
        <tr class="${i % 2 === 0 ? 'row-even' : 'row-odd'}">
          <td class="col-num">${i + 1}</td>
          <td class="col-code">${esc(accCode)}</td>
          <td class="col-acct">${esc(accName)}</td>
          <td class="col-third">
            <div class="third-name">${esc(lineThirdName)}</div>
            ${lineThirdFullDoc ? `<div class="sub-text">${esc(lineThirdFullDoc)}</div>` : ''}
          </td>
          <td class="col-cc">${ccDisplay ? esc(ccDisplay) : '<span class="sub-text">—</span>'}</td>
          <td class="col-cross">${crossRef ? esc(crossRef) : '<span class="sub-text">—</span>'}</td>
          <td class="col-desc">${esc(lineDesc)}</td>
          <td class="col-money debit">${debit > 0 ? fmt(debit) : '0,00'}</td>
          <td class="col-money credit">${credit > 0 ? fmt(credit) : '0,00'}</td>
        </tr>`;
    }).join('');

    const now = new Date();
    const printDate = now.toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' }) + ' ' + now.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>${esc(txTypeName)} - ${esc(tx.number || '')}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      font-size: 8.5pt;
      color: #0F172A;
      background: #fff;
      padding: 14mm 12mm 12mm 12mm;
      line-height: 1.35;
    }

    /* Encabezado */
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #0F172A;
      padding-bottom: 8px;
      margin-bottom: 10px;
    }
    .company-block { flex: 1; }
    .company-name {
      font-size: 14pt;
      font-weight: 800;
      color: #0F172A;
      letter-spacing: -0.3px;
    }
    .company-sub {
      font-size: 8.5pt;
      color: #475569;
      margin-top: 1px;
    }
    .doc-block {
      text-align: right;
      min-width: 220px;
    }
    .doc-type {
      font-size: 8.5pt;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      font-weight: 700;
    }
    .doc-number {
      font-family: 'JetBrains Mono', monospace;
      font-size: 15pt;
      font-weight: 800;
      color: #4338CA;
      letter-spacing: 0.5px;
      margin: 1px 0;
    }
    .void-badge {
      display: inline-block;
      margin-top: 4px;
      padding: 2px 8px;
      background: #FEE2E2;
      color: #991B1B;
      border: 1px solid #FCA5A5;
      font-size: 8.5pt;
      font-weight: 800;
      letter-spacing: 1px;
      border-radius: 4px;
    }

    /* Grilla de Metadatos del Documento */
    .meta-box {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 6px;
      padding: 8px 12px;
      margin-bottom: 10px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px 14px;
      font-size: 8pt;
    }
    .meta-item { display: flex; flex-direction: column; }
    .meta-item.span-2 { grid-column: span 2; }
    .meta-item.span-4 { grid-column: span 4; }
    .meta-label {
      font-size: 7pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #64748B;
      margin-bottom: 1px;
    }
    .meta-value {
      color: #0F172A;
      font-weight: 600;
      word-break: break-word;
    }
    .meta-value.mono {
      font-family: 'JetBrains Mono', monospace;
    }

    /* Bloque de Comercio Exterior / Importación */
    .import-block {
      background: #EFF6FF;
      border: 1px solid #BFDBFE;
      border-radius: 6px;
      padding: 6px 12px;
      margin-bottom: 10px;
      font-size: 8pt;
    }
    .import-title {
      font-size: 7.5pt;
      font-weight: 800;
      color: #1E40AF;
      letter-spacing: 0.6px;
      margin-bottom: 4px;
      border-bottom: 1px solid #DBEAFE;
      padding-bottom: 2px;
    }
    .import-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }
    .import-grid .lbl { color: #64748B; font-size: 7.5pt; }
    .import-grid .val { color: #1E3A8A; font-weight: 700; font-family: 'JetBrains Mono', monospace; }

    /* Tabla de Partidas Contables */
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8pt;
      margin-bottom: 10px;
      page-break-inside: auto;
    }
    thead tr {
      background: #0F172A;
      color: #FFFFFF;
    }
    thead th {
      padding: 5px 6px;
      text-align: left;
      font-weight: 700;
      border: 1px solid #0F172A;
      white-space: nowrap;
      font-size: 7.5pt;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }
    thead th.col-money { text-align: right; }
    tbody tr { page-break-inside: avoid; }
    tbody tr.row-even { background: #F8FAFC; }
    tbody tr.row-odd  { background: #FFFFFF; }
    tbody td {
      padding: 4px 6px;
      border: 1px solid #E2E8F0;
      vertical-align: top;
      color: #1E293B;
    }
    td.debit, td.credit, th.col-money {
      text-align: right;
      font-variant-numeric: tabular-nums;
      font-family: 'JetBrains Mono', monospace;
      white-space: nowrap;
      font-weight: 600;
    }
    td.debit  { color: #065F46; }
    td.credit { color: #1E3A8A; }

    .col-num   { width: 22px; text-align: center; color: #94A3B8; font-family: 'JetBrains Mono', monospace; }
    .col-code  { width: 85px; font-family: 'JetBrains Mono', monospace; font-weight: 600; color: #0F172A; }
    .col-acct  { min-width: 130px; font-weight: 500; }
    .col-third { min-width: 120px; }
    .third-name { font-weight: 600; }
    .col-cc    { width: 95px; font-size: 7.5pt; }
    .col-cross { width: 75px; font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; }
    .col-desc  { min-width: 120px; color: #475569; }
    .col-money { width: 92px; font-size: 8pt; }
    .sub-text  { font-size: 7pt; color: #64748B; font-family: 'JetBrains Mono', monospace; }

    /* Totales y Sumas Iguales */
    tfoot tr.totals-row td {
      border: 1px solid #CBD5E1;
      background: #F1F5F9;
      padding: 6px 8px;
      font-weight: 800;
      font-size: 8.5pt;
    }
    .totals-label { text-align: right; color: #0F172A; }
    .totals-debit  { text-align: right; color: #065F46; font-family: 'JetBrains Mono', monospace; }
    .totals-credit { text-align: right; color: #1E3A8A; font-family: 'JetBrains Mono', monospace; }

    .balance-status-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 6px 10px;
      border-radius: 5px;
      margin-bottom: 16px;
      font-size: 8pt;
      font-weight: 700;
    }
    .balance-ok {
      background: #ECFDF5;
      color: #065F46;
      border: 1px solid #A7F3D0;
    }
    .balance-err {
      background: #FEF2F2;
      color: #991B1B;
      border: 1px solid #FECACA;
    }

    /* Bloque Oficial de Firmas (Norma Colombiana Art. 124 D. 2649/93) */
    .signatures-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-top: 14px;
      page-break-inside: avoid;
    }
    .sig-box {
      border: 1px solid #CBD5E1;
      border-radius: 4px;
      padding: 8px 6px;
      text-align: center;
      min-height: 80px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: #FFFFFF;
    }
    .sig-name {
      font-size: 8pt;
      font-weight: 700;
      color: #0F172A;
      margin-bottom: 24px;
      min-height: 12px;
    }
    .sig-line {
      border-top: 1px solid #475569;
      padding-top: 3px;
      font-size: 7.5pt;
      font-weight: 800;
      color: #0F172A;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .sig-role {
      font-size: 6.5pt;
      color: #64748B;
      margin-top: 1px;
    }

    /* Pie de página */
    .print-footer {
      margin-top: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 7pt;
      color: #94A3B8;
      border-top: 1px solid #E2E8F0;
      padding-top: 6px;
      page-break-inside: avoid;
    }

    @media print {
      body { padding: 0; }
      @page {
        margin: 10mm 10mm 10mm 10mm;
        size: letter portrait;
      }
      table { page-break-inside: auto; }
      tr { page-break-inside: avoid; page-break-after: auto; }
      .signatures-grid, .print-footer, .balance-status-bar {
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <!-- Encabezado Institucional -->
  <div class="header">
    <div class="company-block">
      <div class="company-name">${esc(companyName)}</div>
      ${companyNit ? `<div class="company-sub"><strong>NIT:</strong> ${esc(companyNit)}</div>` : ''}
      ${companyAddress ? `<div class="company-sub">${esc(companyAddress)}${companyPhone ? ' &bull; Tel: ' + esc(companyPhone) : ''}</div>` : ''}
    </div>
    <div class="doc-block">
      <div class="doc-type">${esc(txTypeName)}</div>
      <div class="doc-number">${esc(tx.number || '')}</div>
      ${tx.status === 'voided' ? '<div class="void-badge">&#x26D4; DOCUMENTO ANULADO</div>' : ''}
    </div>
  </div>

  <!-- Ficha de Datos del Comprobante -->
  <div class="meta-box">
    <div class="meta-item span-2">
      <span class="meta-label">Tercero Principal / Razón Social:</span>
      <span class="meta-value">${esc(thirdName)}</span>
    </div>
    <div class="meta-item">
      <span class="meta-label">Identificación (NIT/CC):</span>
      <span class="meta-value mono">${esc(thirdDocFull || '—')}</span>
    </div>
    <div class="meta-item">
      <span class="meta-label">Sede / Sucursal:</span>
      <span class="meta-value">${esc(branchName)}</span>
    </div>

    <div class="meta-item">
      <span class="meta-label">Fecha Contable:</span>
      <span class="meta-value mono">${esc(docDate)}</span>
    </div>
    <div class="meta-item">
      <span class="meta-label">Fecha Vencimiento:</span>
      <span class="meta-value mono">${esc(docDueDate)}${paymentDays > 0 ? ` (${paymentDays} días)` : ''}</span>
    </div>
    <div class="meta-item">
      <span class="meta-label">Libro Contable:</span>
      <span class="meta-value">${esc(bookTypeLabel)}</span>
    </div>
    <div class="meta-item">
      <span class="meta-label">Estado:</span>
      <span class="meta-value" style="text-transform:capitalize">${esc((window as any).translateStatus ? (window as any).translateStatus(tx.status, 'Activa') : (tx.status || 'Activa'))}</span>
    </div>

    <div class="meta-item span-4">
      <span class="meta-label">Concepto General / Detalle:</span>
      <span class="meta-value" style="font-weight:400;color:#334155">${esc(tx.description || '—')}</span>
    </div>
  </div>

  <!-- Bloque Opcional de Comercio Exterior -->
  ${importBannerHtml}

  <!-- Partidas Contables -->
  <table>
    <thead>
      <tr>
        <th class="col-num">#</th>
        <th class="col-code">Código</th>
        <th class="col-acct">Cuenta</th>
        <th class="col-third">Tercero</th>
        <th class="col-cc">C. Costo</th>
        <th class="col-cross">Doc. Cruce</th>
        <th class="col-desc">Descripción</th>
        <th class="col-money">Débito</th>
        <th class="col-money">Crédito</th>
      </tr>
    </thead>
    <tbody>${linesHtml}</tbody>
    <tfoot>
      <tr class="totals-row">
        <td colspan="7" class="totals-label">TOTALES:</td>
        <td class="totals-debit">${fmt(totalDebit)}</td>
        <td class="totals-credit">${fmt(totalCredit)}</td>
      </tr>
    </tfoot>
  </table>

  <!-- Barra de Verificación de Partida Doble -->
  <div class="balance-status-bar ${isBalanced ? 'balance-ok' : 'balance-err'}">
    <div>
      ${isBalanced
        ? '&#x2713; SUMAS IGUALES VERIFICADAS &mdash; Partida doble cuadrada correctamente ($0,00)'
        : `&#x26A0; ATENCIÓN: COMPROBANTE DESCUADRADO &mdash; Diferencia: $ ${fmt(diff)}`}
    </div>
    <div>Partidas registradas: ${lines.length}</div>
  </div>

  <!-- Bloque Oficial de Firmas (Responsables Contables) -->
  <div class="signatures-grid">
    <div class="sig-box">
      <div class="sig-name">${esc(createdByName)}</div>
      <div class="sig-line">ELABORÓ</div>
      <div class="sig-role">Digitador / Responsable</div>
    </div>
    <div class="sig-box">
      <div class="sig-name">&nbsp;</div>
      <div class="sig-line">REVISÓ</div>
      <div class="sig-role">Auxiliar / Coordinador</div>
    </div>
    <div class="sig-box">
      <div class="sig-name">&nbsp;</div>
      <div class="sig-line">APROBÓ</div>
      <div class="sig-role">Gerencia / Auditoría</div>
    </div>
    <div class="sig-box">
      <div class="sig-name">&nbsp;</div>
      <div class="sig-line">CONTABILIZÓ</div>
      <div class="sig-role">Contador Público &bull; T.P. N°</div>
    </div>
  </div>

  <!-- Pie de Impresión Institucional -->
  <div class="print-footer">
    <div>GRAVY ERP &bull; Comprobante oficial de contabilidad &bull; Conforme al Art. 124 D. 2649/93 y Anexo 6 DUR 2420/15</div>
    <div>Impreso por: ${esc(printedByName)} &bull; ${printDate}</div>
  </div>

  <script>window.onload = function(){ window.print(); }<\/script>
</body>
</html>`;

    const win = window.open('', '_blank', 'width=950,height=720,scrollbars=yes');
    if (!win) return showToast('El navegador bloqueó la ventana emergente. Permite ventanas emergentes para imprimir.', 'warning');
    win.document.open();
    win.document.write(html);
    win.document.close();
  } catch (err: any) {
    showToast('Error al generar la nota contable: ' + err.message, 'error');
  }
}

async function renderTransacciones(c) {
  return renderNuevaTx(c);
}

// --- VITE MIGRATION GLOBALS ---
(window as any).emitTxToDianFromDetail = window.emitTxToDianFromDetail;
(window as any).TX_EDIT_STATE = TX_EDIT_STATE;
(window as any).editEditTxLineComment = editEditTxLineComment;
(window as any).renderNuevaTx = renderNuevaTx;
(window as any).getCrossAutoMode = getCrossAutoMode;
(window as any).loadConsultaTxPage = loadConsultaTxPage;
(window as any).RET_RATE_FIELD_BY_TYPE = RET_RATE_FIELD_BY_TYPE;
(window as any).addEditTxLine = addEditTxLine;
(window as any).bindNewTxModalEvents = bindNewTxModalEvents;
(window as any).updateEditTxLine = updateEditTxLine;
(window as any).editTxLineComment = editTxLineComment;
(window as any)._confirmDeleteTx = _confirmDeleteTx;
(window as any).exportConsultaTx = exportConsultaTx;
(window as any).buildTxTypeOptions = buildTxTypeOptions;
(window as any).closeCarteraModal = closeCarteraModal;
(window as any).updateTypeOptionsForPeriod = updateTypeOptionsForPeriod;
(window as any).renderThirdSearchResults = renderThirdSearchResults;
(window as any).CTXQ_STATE = CTXQ_STATE;
(window as any).seeTxDetail = seeTxDetail;
(window as any).editTx = editTx;
(window as any).useCrossDoc = useCrossDoc;
(window as any).applyCrossAmountByType = applyCrossAmountByType;
(window as any).saveEditTx = saveEditTx;
(window as any).bindEditCarteraEvents = bindEditCarteraEvents;
(window as any).revertTxToDraft = revertTxToDraft;
(window as any).getThirdById = getThirdById;
(window as any).applyRetentionCalc = applyRetentionCalc;
(window as any)._carteraSetContent = _carteraSetContent;
(window as any).showCarteraForLine = showCarteraForLine;
(window as any).calcPeriodRange = calcPeriodRange;
(window as any).approveTx = approveTx;
(window as any).currentPeriodKey = currentPeriodKey;
(window as any).RET_DEFAULT_RATES = RET_DEFAULT_RATES;
(window as any).CARTERA_MODAL_PREV = CARTERA_MODAL_PREV;
(window as any).voidTx = voidTx;
(window as any).updateTxBalance = updateTxBalance;
(window as any).autoAppendTxLineFrom = autoAppendTxLineFrom;
(window as any).renderTxLines = renderTxLines;
(window as any).initThirdSearchInput = initThirdSearchInput;
(window as any).autoAppendEditTxLineFrom = autoAppendEditTxLineFrom;
(window as any).CARTERA_TARGET_LINE = CARTERA_TARGET_LINE;
(window as any).renderEditTxLines = renderEditTxLines;
(window as any).TX_STATE = TX_STATE;
(window as any).addTxLine = addTxLine;
(window as any).bindTxLineThirdSearches = bindTxLineThirdSearches;
(window as any).bindTxLineAccountSearches = bindTxLineAccountSearches;
(window as any).retRateLabel = retRateLabel;
(window as any).removeTxLine = removeTxLine;
(window as any).openNuevaTxModal = openNuevaTxModal;
(window as any).initLineThirdSearchInput = initLineThirdSearchInput;
(window as any).updateTxLine = updateTxLine;
(window as any).CARTERA_CONTEXT = CARTERA_CONTEXT;
(window as any).removeEditTxLine = removeEditTxLine;
(window as any).updateEditTxBalance = updateEditTxBalance;
(window as any).retLabel = retLabel;
(window as any).refreshConsecutive = refreshConsecutive;
(window as any).saveTransaction = saveTransaction;
(window as any).renderConsultaTx = renderConsultaTx;
(window as any).normalizeConsultaPeriods = normalizeConsultaPeriods;
(window as any).showCarteraModal = showCarteraModal;
(window as any).applyEditRetentionCalc = applyEditRetentionCalc;
(window as any).defaultRetRate = defaultRetRate;
(window as any).deleteTxPhysical = deleteTxPhysical;
(window as any).thirdDisplay = thirdDisplay;
(window as any).printTxNotaContable = printTxNotaContable;
(window as any).renderTransacciones = renderTransacciones;

async function archiveTxPdf(txId: string) {
  try {
    if (typeof (window as any).toast === 'function') {
      (window as any).toast('Generando y archivando soporte PDF...', 'info');
    }
    const res = await (window as any).API.archiveTransactionPdf(txId);
    if (res && res.archived) {
      if (typeof (window as any).toast === 'function') {
        (window as any).toast(`Soporte PDF archivado en servidor: ${res.archived.filename}`, 'success');
      } else {
        alert(`Soporte PDF archivado exitosamente: ${res.archived.filename}`);
      }
    }
  } catch (err: any) {
    console.error('Error archivando PDF:', err);
    if (typeof (window as any).toast === 'function') {
      (window as any).toast(`Error al archivar PDF: ${err.message || String(err)}`, 'error');
    } else {
      alert(`Error al archivar PDF: ${err.message || String(err)}`);
    }
  }
}
(window as any).archiveTxPdf = archiveTxPdf;

