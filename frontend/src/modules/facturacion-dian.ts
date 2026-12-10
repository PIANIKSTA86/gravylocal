/**
 * GRAVY v2.0 – facturacion-dian.ts
 */
'use strict';

// Declare external globals to satisfy TS compiler if needed
declare var pb: any;
declare var esc: (val: any) => string;
declare var can: (perm: string) => boolean;
declare var showToast: (msg: string, type?: string) => void;
declare var confirmDialog: (title: string, msg: string, callback: () => void) => void;
declare var openModal: (title: string, body: string, footer: string, large?: boolean) => void;
declare var closeModal: () => void;
declare var fmtDate: (dateStr: string) => string;
declare var navigate: (page: string) => void;
declare var getInputVal: (id: string) => string;
declare var getSelectVal: (id: string) => string;
declare var setInputVal: (id: string, val: string) => void;
declare var $: (selector: string) => HTMLElement | null;
declare var $$: (selector: string) => NodeListOf<HTMLElement>;
declare var debounce: (fn: Function, ms: number) => any;

async function renderFacturacionDIAN(c: HTMLElement) {
  const getContainer = (window as any).getPageContainer || ((x: any) => x || document.getElementById('page-content'));
  c = getContainer(c);
  if (!c) return;
  c.innerHTML = `
    <div class="animate-pulse space-y-4 p-4">
      <div class="flex justify-between items-center mb-6">
        <div class="h-8 w-64 bg-slate-200 rounded-lg"></div>
        <div class="h-9 w-32 bg-slate-200 rounded-lg"></div>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div class="h-24 bg-slate-100 rounded-2xl border border-slate-200"></div>
        <div class="h-24 bg-slate-100 rounded-2xl border border-slate-200"></div>
        <div class="h-24 bg-slate-100 rounded-2xl border border-slate-200"></div>
        <div class="h-24 bg-slate-100 rounded-2xl border border-slate-200"></div>
      </div>
      <div class="h-14 bg-slate-100 rounded-2xl border border-slate-200 mb-4"></div>
      <div class="h-80 bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
        <div class="h-8 bg-slate-100 rounded w-full"></div>
        <div class="h-8 bg-slate-50 rounded w-full"></div>
        <div class="h-8 bg-slate-100 rounded w-full"></div>
        <div class="h-8 bg-slate-50 rounded w-full"></div>
      </div>
    </div>
  `;
  try {
    const loadErrors: string[] = [];
    
    // Calibrar ventana temporal para no saturar memoria ni red (últimos 12 meses)
    const cutoffDate = new Date();
    cutoffDate.setMonth(cutoffDate.getMonth() - 12);
    const minDateStr = `${cutoffDate.getFullYear()}-${String(cutoffDate.getMonth() + 1).padStart(2, '0')}-01`;

    // Fetch all required tables in parallel with field & date scoping
    const [resolutions, docs, txs, invoices, purchases, inmoInvoices] = await Promise.all([
      pb.listAll('dian_resolutions', { filter: 'active=true && document_type != "DS" && document_type != "NDS"' }).catch((err: any) => { loadErrors.push(`resoluciones: ${err.message}`); return []; }),
      pb.listAll('einvoice_docs', { 
        fields: 'id,tx_id,status,cufe,dian_response,sent_at,ftech_transaction_id,email_status,email_last_error',
        sort: '-id' 
      }).catch((err: any) => { loadErrors.push(`documentos: ${err.message}`); return []; }),
      pb.listAll('transactions', { 
        sort: '-date,-id', 
        filter: `(status="active" || status="draft") && date >= "${minDateStr}"`, 
        expand: 'tx_type_id,third_party_id' 
      }).catch((err: any) => { loadErrors.push(`transacciones: ${err.message}`); return []; }),
      pb.listAll('invoices', { 
        fields: 'id,tx_id,total',
        filter: `tx_id != "" && date >= "${minDateStr}"`
      }).catch((err: any) => { loadErrors.push(`facturas: ${err.message}`); return []; }),
      pb.listAll('purchase_invoices', { 
        fields: 'id,tx_id,total',
        filter: `tx_id != "" && date >= "${minDateStr}"`
      }).catch((err: any) => { loadErrors.push(`compras: ${err.message}`); return []; }),
      pb.listAll('inmo_invoices', { 
        fields: 'id,tx_id,total',
        filter: `tx_id != "" && date >= "${minDateStr}"`
      }).catch((err: any) => { loadErrors.push(`inmobiliarias: ${err.message}`); return []; })
    ]);

    // Create maps for quick lookup
    const totalMap = new Map<string, number>();
    const invoiceIdMap = new Map<string, string>();
    invoices.forEach((i: any) => { if (i.tx_id) { totalMap.set(i.tx_id, i.total); invoiceIdMap.set(i.tx_id, i.id); } });
    // purchases excluida: los documentos soporte se gestionan en su propio módulo doc-soporte
    inmoInvoices.forEach((ii: any) => { if (ii.tx_id) { totalMap.set(ii.tx_id, ii.total); invoiceIdMap.set(ii.tx_id, ii.id); } });

    // Map docRecord by tx_id
    const docMap = new Map<string, any>();
    docs.forEach((d: any) => { if (d.tx_id) docMap.set(d.tx_id, d); });

    // Get active resolutions prefixes and docTypes
    const activePrefixes = new Set(resolutions.map((r: any) => String(r.prefix || '').toUpperCase()));
    const activeDocTypes = new Set(resolutions.map((r: any) => String(r.document_type || '').toUpperCase()));

    // Filter transactions to only those matching DIAN Resolutions or Real Estate (IA)
    const signableTxs = txs.filter((t: any) => {
      const prefix = String(t.expand?.tx_type_id?.prefix || '').toUpperCase();
      const code = String(t.expand?.tx_type_id?.code || '').toUpperCase();
      return activePrefixes.has(prefix) || activeDocTypes.has(code) || code === 'IA';
    });

    const statusInfo: Record<string, { cls: string; icon: string; label: string }> = {
      pendiente: { cls: 'badge-orange', icon: 'fa-clock', label: 'Pendiente' },
      enviada:   { cls: 'badge-blue',   icon: 'fa-paper-plane', label: 'Enviada' },
      aceptada:  { cls: 'badge-green',  icon: 'fa-circle-check', label: 'Aceptada' },
      rechazada: { cls: 'badge-red',    icon: 'fa-circle-xmark', label: 'Rechazada' },
    };
    const si = (s: string) => statusInfo[s] || statusInfo.pendiente;

    // Map each signable transaction to its full display representation
    const items = signableTxs.map((t: any) => {
      const doc = docMap.get(t.id);
      const status = doc?.status || 'pendiente';
      const prefix = String(t.expand?.tx_type_id?.prefix || '').toUpperCase();
      return {
        tx: t,
        doc: doc,
        id: doc?.id || '',
        number: t.number || '',
        date: t.date || '',
        thirdPartyName: t.expand?.third_party_id?.name || 'Consumidor Final',
        total: totalMap.has(t.id) ? totalMap.get(t.id) : (t.cross_amount || 0),
        status: status,
        cufe: doc?.cufe || '',
        dianResponse: doc?.dian_response || '',
        xmlContent: doc?.xml_content || '',
        sentAt: doc?.sent_at || '',
        emailStatus: doc?.email_status || '',
        emailLastError: doc?.email_last_error || '',
        ftechTransactionId: doc?.ftech_transaction_id || '',
        prefix: prefix,
        docType: String(t.expand?.tx_type_id?.code || '').toUpperCase()
      };
    });

    // Extract unique periods (YYYY-MM) from transaction dates and generate recent months
    const periodsSet = new Set<string>();
    const currentMonth = (window as any).todayStr().slice(0, 7);
    periodsSet.add(currentMonth);
    for (let i = 1; i <= 12; i++) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      periodsSet.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
    }
    items.forEach(item => { if (item.date) periodsSet.add(item.date.slice(0, 7)); });
    const periods = Array.from(periodsSet).filter(Boolean).sort().reverse();
    const activePrefixFilters = Array.from(new Set(items.map(item => item.prefix))).filter(Boolean).sort();
    const defaultPeriod = currentMonth;

    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="text-lg font-bold" style="color:var(--text-strong)">Validación de documentos DIAN</h3>
          ${((window as any).gravyInfoTip || (() => ''))({
            title: 'Validación DIAN (FE / NC / ND)',
            normative: 'Res. DIAN 000165/2023 · Anexo Técnico 1.9',
            whatIs: 'Panel de consulta, firma electrónica, CUFE/CUDE y trazabilidad ante la DIAN.',
            purpose: 'Monitorear estados de aceptación, reintentar envíos fallidos y reenviar XML/PDF al cliente.',
            howItWorks: 'Filtra por período o prefijo y usa las acciones de cada fila para consultar estado o descargar soportes.',
          })}
        </div>
        ${can('canWrite') ? '<button class="btn btn-primary" id="btn-new-dian"><i class="fas fa-plus"></i> Cargar Manual</button>' : ''}
      </div>

      ${loadErrors.length ? `<div class="mb-4 p-4 rounded-2xl border" style="background:#FEF2F2;border-color:#FECACA">
        <p class="font-semibold" style="color:#B91C1C"><i class="fas fa-triangle-exclamation mr-2"></i>Se detectaron errores de carga</p>
        <p class="text-sm" style="color:#6B7280">${esc(loadErrors.join(' | '))}</p>
      </div>` : ''}

      <!-- KPI cards -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4" id="dian-kpis-container">
        <!-- Rendered dynamically on period filter changes -->
      </div>

      <!-- Filters panel -->
      <div class="bg-white rounded-2xl border p-4 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap gap-3">
          <div class="flex-1 min-w-48">
            <input id="dian-q" class="form-input w-full" placeholder="Buscar número de documento, tercero o CUFE...">
          </div>
          
          <div class="w-48">
            <select id="dian-period-filter" class="form-input w-full">
              <option value="">Todos los periodos</option>
              ${periods.map(p => `<option value="${p}" ${p === defaultPeriod ? 'selected' : ''}>${p}</option>`).join('')}
            </select>
          </div>

          <div class="w-44">
            <select id="dian-prefix-filter" class="form-input w-full">
              <option value="">Todos los prefijos</option>
              ${activePrefixFilters.map(p => `<option value="${p}">${p}</option>`).join('')}
            </select>
          </div>

          <div class="w-44">
            <select id="dian-status-filter" class="form-input w-full">
              <option value="">Todos los estados</option>
              <option value="pendiente">Pendiente</option>
              <option value="enviada">Enviada</option>
              <option value="aceptada">Aceptada</option>
              <option value="rechazada">Rechazada</option>
            </select>
          </div>
          
          <button class="btn btn-outline btn-sm" id="btn-dian-clear"><i class="fas fa-eraser"></i> Limpiar</button>
        </div>
      </div>

      <!-- Grid container -->
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table" id="dian-table" data-sort-col="0" data-sort-dir="desc">
            <thead>
              <tr>
                <th>Comprobante</th>
                <th>Fecha</th>
                <th>Tercero</th>
                <th class="text-right">Total</th>
                <th>CUFE / CUDE</th>
                <th>Estado</th>
                <th>Respuesta DIAN</th>
                <th class="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody id="dian-table-body">
              <!-- Rendered dynamically -->
            </tbody>
          </table>
        </div>
      </div>`;

    const formatCurrency = (val: number) => {
      return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(val);
    };

    const renderGridAndKPIs = () => {
      const q = getInputVal('dian-q').toLowerCase();
      const period = getSelectVal('dian-period-filter');
      const prefix = getSelectVal('dian-prefix-filter');
      const status = getSelectVal('dian-status-filter');

      // Filter the items list
      const filtered = items.filter(item => {
        const okQ = !q || item.number.toLowerCase().includes(q) || item.thirdPartyName.toLowerCase().includes(q) || item.cufe.toLowerCase().includes(q);
        const okPeriod = !period || (item.date || '').startsWith(period);
        const okPrefix = !prefix || item.prefix === prefix;
        const okStatus = !status || item.status === status;
        return okQ && okPeriod && okPrefix && okStatus;
      });

      // Sort by invoice/document number descending by default
      filtered.sort((a, b) => b.number.localeCompare(a.number, undefined, { numeric: true, sensitivity: 'base' }));

      // Update KPI counters based on current filters (except the status filter itself so they show general breakdown)
      const kpiItems = items.filter(item => {
        const okQ = !q || item.number.toLowerCase().includes(q) || item.thirdPartyName.toLowerCase().includes(q) || item.cufe.toLowerCase().includes(q);
        const okPeriod = !period || (item.date || '').startsWith(period);
        const okPrefix = !prefix || item.prefix === prefix;
        return okQ && okPeriod && okPrefix;
      });

      const counts = { pendiente: 0, enviada: 0, aceptada: 0, rechazada: 0 };
      kpiItems.forEach(item => {
        if (counts[item.status] !== undefined) counts[item.status]++;
      });

      const kpisContainer = $('#dian-kpis-container');
      if (kpisContainer) {
        kpisContainer.innerHTML = [
          ['pendiente', '#D97706', 'fas fa-clock', counts.pendiente],
          ['enviada', '#2563EB', 'fas fa-paper-plane', counts.enviada],
          ['aceptada', '#059669', 'fas fa-check-circle', counts.aceptada],
          ['rechazada', '#DC2626', 'fas fa-times-circle', counts.rechazada]
        ].map(([s, color, icon, val]) => `
          <div class="stat-card cursor-pointer dian-kpi" data-status="${s}" onclick="window.filterDianByStatus('${s}')" style="background:#F5F3FF;border:1.5px solid ${status === s ? '#7C3AED' : '#DDD6FE'};border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
              <span style="font-size:11.5px;font-weight:600;color:#5B21B6;text-transform:uppercase;letter-spacing:0.04em">${si(String(s)).label}</span>
              <div style="width:30px;height:30px;border-radius:8px;background:${color}15;display:flex;align-items:center;justify-content:center">
                <i class="${icon}" style="color:${color};font-size:13px"></i>
              </div>
            </div>
            <div style="font-size:22px;font-weight:800;color:#2E1065;line-height:1.2;margin:0;font-variant-numeric:tabular-nums">${val}</div>
          </div>
        `).join('');
      }

      // Render Table Rows
      const tableBody = $('#dian-table-body');
      if (tableBody) {
        if (filtered.length) {
          tableBody.innerHTML = filtered.map(item => {
            const info = si(item.status);
            const truncatedCufe = item.cufe ? item.cufe.slice(0, 16) + '...' : '—';
            const mappedInvId = invoiceIdMap.get(item.tx.id) || '';
            
            // Actions logic
            const canEmit = can('canWrite') && (item.status === 'pendiente' || item.status === 'rechazada');
            const canCheck = can('canWrite') && item.status === 'enviada' && item.ftechTransactionId;
            const canDownload = item.status === 'aceptada' || item.status === 'enviada';
            const canResend = item.status === 'aceptada';
            const canCreditNote = can('canWrite') && item.status === 'aceptada' && (item.docType === 'POS' || item.docType === 'FV');

            return `
              <tr data-status="${item.status}">
                <td>
                  <span class="font-mono font-semibold text-sm block" style="color:#7C3AED">${esc(item.number)}</span>
                  <span class="text-[10px] text-gray-400 font-medium tracking-wider uppercase block mt-0.5">${esc(item.prefix || 'DOC')}</span>
                </td>
                <td class="text-sm">${esc(item.date)}</td>
                <td class="text-sm font-medium text-gray-700">${esc(item.thirdPartyName)}</td>
                <td class="text-sm text-right font-semibold text-gray-900">${formatCurrency(item.total)}</td>
                <td class="font-mono text-xs max-w-xs truncate" title="${esc(item.cufe)}">${esc(truncatedCufe)}</td>
                <td>
                  <span class="badge ${info.cls}"><i class="fas ${info.icon} mr-1"></i>${info.label}</span>
                  ${item.status === 'aceptada' && item.emailStatus === 'failed' ? `<span class="badge badge-red ml-1 text-[10px]" title="${esc(item.emailLastError || 'Error al enviar correo al cliente')}"><i class="fas fa-envelope-circle-check mr-1"></i>Correo fallido</span>` : ''}
                  ${item.status === 'aceptada' && item.emailStatus === 'sent' ? `<span class="badge badge-green ml-1 text-[10px]" title="Correo enviado al cliente"><i class="fas fa-envelope mr-1"></i>Correo ✓</span>` : ''}
                </td>
                <td class="text-sm max-w-xs truncate text-gray-500" title="${esc(item.dianResponse)}">${esc(item.dianResponse || '—')}</td>
                <td>
                  <div class="flex items-center justify-center gap-1">
                    <button class="btn btn-outline btn-sm p-1.5" title="Ver Detalle" onclick="window.viewDianDetail('${esc(item.tx.id)}')"><i class="fas fa-eye text-gray-600"></i></button>
                    
                    ${canEmit ? `<button class="btn btn-outline btn-sm p-1.5 border-orange-500 hover:bg-orange-50" title="Solicitar Firma DIAN" onclick="window.emitDianDocFromList('${esc(item.id)}','${esc(item.tx.id)}','${esc(item.number)}')"><i class="fas fa-paper-plane text-orange-600"></i></button>` : ''}
                    
                    ${canCheck ? `<button class="btn btn-outline btn-sm p-1.5 border-blue-500 hover:bg-blue-50" title="Consultar Estado DIAN" onclick="window.checkFtechStatus('${esc(item.id)}','${esc(item.tx.id)}')"><i class="fas fa-arrows-rotate text-blue-600"></i></button>` : ''}
                    
                    ${canDownload ? `<button class="btn btn-outline btn-sm p-1.5 border-emerald-500 hover:bg-emerald-50" title="Descargar ZIP XML" onclick="window.downloadDianZip('${esc(item.tx.id)}','${esc(item.number)}')"><i class="fas fa-file-zipper text-emerald-600"></i></button>` : ''}
                    
                    ${canResend ? `<button class="btn btn-outline btn-sm p-1.5 ${item.emailStatus === 'failed' ? 'border-amber-500 bg-amber-50 hover:bg-amber-100' : 'border-sky-500 hover:bg-sky-50'}" title="${item.emailStatus === 'failed' ? `Reintentar correo (${esc(item.emailLastError || 'falló al firmar')})` : 'Reenviar Correo Cliente'}" onclick="window.resendDianEmail('${esc(item.tx.id)}','${esc(item.number)}')"><i class="fas fa-envelope ${item.emailStatus === 'failed' ? 'text-amber-600' : 'text-sky-600'}"></i></button>` : ''}
                    
                    ${canCreditNote ? `<button class="btn btn-outline btn-sm p-1.5 border-purple-500 hover:bg-purple-50" title="Crear Nota de Ajuste / Devolución" onclick="window.openSalesNotePreModal('${esc(mappedInvId)}','${esc(item.number)}')"><i class="fas fa-rotate-left text-purple-600"></i></button>` : ''}
                  </div>
                </td>
              </tr>`;
          }).join('');
        } else {
          tableBody.innerHTML = `<tr><td colspan="8" class="text-center py-10 text-gray-400"><i class="fas fa-folder-open block text-2xl mb-2"></i>No hay documentos electrónicos que coincidan con los filtros.</td></tr>`;
        }
        const tbl = $('#dian-table') as HTMLTableElement;
        if (tbl) (window as any).reapplyTableSort(tbl);
      }
    };

    // Attach local events
    $('#dian-q')?.addEventListener('input', debounce(renderGridAndKPIs, 150));
    $('#dian-period-filter')?.addEventListener('change', renderGridAndKPIs);
    $('#dian-prefix-filter')?.addEventListener('change', renderGridAndKPIs);
    $('#dian-status-filter')?.addEventListener('change', renderGridAndKPIs);

    $('#btn-dian-clear')?.addEventListener('click', () => {
      setInputVal('dian-q', '');
      const ep = $('#dian-period-filter') as HTMLSelectElement; if (ep) ep.value = defaultPeriod;
      const ex = $('#dian-prefix-filter') as HTMLSelectElement; if (ex) ex.value = '';
      const es = $('#dian-status-filter') as HTMLSelectElement; if (es) es.value = '';
      renderGridAndKPIs();
    });

    $('#btn-new-dian')?.addEventListener('click', () => openDianForm(txs));

    // Expose helpers globally for events
    (window as any).filterDianByStatus = (statusVal: string) => {
      const es = $('#dian-status-filter') as HTMLSelectElement;
      if (es) {
        es.value = (es.value === statusVal) ? '' : statusVal; // toggle selection
        renderGridAndKPIs();
      }
    };

    // Initial render
    const tbl = $('#dian-table') as HTMLTableElement;
    if (tbl) (window as any).makeTableSortable(tbl);
    renderGridAndKPIs();

  } catch (err: any) {
    c.innerHTML = `<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>Error al cargar panel: ${esc(err.message)}</div>`;
  }
}

async function viewDianDetail(txId: string) {
  try {
    showToast('Cargando detalle...', 'info');
    // Fetch doc by txId
    const docs = await pb.listAll('einvoice_docs', { filter: `tx_id="${pb.escapeFilterValue(txId)}"` });
    if (!docs.length) {
      showToast('Este documento no tiene un registro electrónico de firma aún.', 'warning');
      return;
    }
    const d = docs[0];
    const tx = await pb.get('transactions', txId);
    
    const statusInfo: Record<string, { cls: string; label: string }> = {
      pendiente: { cls: 'badge-orange', label: 'Pendiente' },
      enviada:   { cls: 'badge-blue',   label: 'Enviada'   },
      aceptada:  { cls: 'badge-green',  label: 'Aceptada'  },
      rechazada: { cls: 'badge-red',    label: 'Rechazada' },
    };
    const si = statusInfo[d.status || 'pendiente'] || statusInfo.pendiente;

    const xmlContent = d.xml_content || `<?xml version="1.0" encoding="UTF-8"?>
<!-- Documento Electrónico DIAN - Sin XML firmado generado -->
<Invoice>
  <ID>${esc(tx.number)}</ID>
  <Note>Documento pendiente de firma digital o transmisión ante el hub.</Note>
</Invoice>`;

    openModal(
      `Detalle Electrónico — ${esc(tx.number)}`,
      `<div class="space-y-4 text-sm">
        <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div><span class="form-label font-bold text-gray-500">Comprobante</span><p class="font-mono font-semibold text-blue-800">${esc(tx.number)}</p></div>
          <div><span class="form-label font-bold text-gray-500">Estado</span><p><span class="badge ${si.cls}">${si.label}</span></p></div>
          <div><span class="form-label font-bold text-gray-500">Fecha Envío</span><p>${esc(d.sent_at ? fmtDate(d.sent_at) : 'No enviado aún')}</p></div>
          <div class="col-span-2 md:col-span-3"><span class="form-label font-bold text-gray-500">CUFE / CUDE</span><p class="font-mono text-xs break-all p-2 rounded" style="background:#F9FAFB;border:1px solid #E5E7EB">${esc(d.cufe || 'Pendiente de generación')}</p></div>
          <div class="col-span-2 md:col-span-3"><span class="form-label font-bold text-gray-500">Respuesta Servidor DIAN</span><p class="p-2 rounded text-sm text-gray-600 font-medium" style="background:#F9FAFB;border:1px solid #E5E7EB">${esc(d.dian_response || '—')}</p></div>
        </div>
        <div>
          <span class="form-label font-bold text-gray-500">Contenido XML (Firmado / UBL 2.1)</span>
          <textarea readonly class="form-input font-mono text-xs mt-1 w-full" rows="12" style="resize:vertical;background:#F9FAFB">${esc(xmlContent)}</textarea>
        </div>
      </div>`,
      `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>`,
      true
    );
  } catch (err: any) {
    showToast(err.message, 'error');
  }
}

const inFlightDianRequests = new Set<string>();

window.checkFtechStatus = async function(id: string, txId: string, docNumber?: string) {
  if (!txId && !id && !docNumber) {
    showToast('No hay una transacción vinculada a este documento.', 'warning');
    return;
  }
  const reqKey = `status:${txId || id || docNumber}`;
  if (inFlightDianRequests.has(reqKey)) return;
  inFlightDianRequests.add(reqKey);
  try {
    showToast('Consultando estado en la DIAN...', 'info');
    const res = await pb.send('/api/dian/check-status', {
      method: 'POST',
      body: JSON.stringify({ txId: txId, id: id, documentNumber: docNumber, force: true }),
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (res && res.success) {
      if (res.status === 'aceptada') {
        const cufeDisplay = res.cufe ? ` (CUFE/CUDS: ${res.cufe.substring(0, 16)}...)` : '';
        showToast(`¡Documento aceptado y firmado por la DIAN!${cufeDisplay} ${res.simulated ? '(MODO SIMULADO)' : ''}`, 'success', 7000);
      } else if (res.status === 'rechazada') {
        showToast(`Documento rechazado por DIAN: ${res.dianResponse || 'Rechazado'}`, 'error', 9000);
      } else {
        showToast(`Estado DIAN: ${String(res.status || 'EN_PROCESO').toUpperCase()} (${res.dianResponse || 'En proceso de firma'}).`, 'info', 6000);
      }
      const container = $('#page-content');
      if (container) {
        if ((window as any).currentPage === 'doc-soporte' && typeof (window as any).renderDocSoporte === 'function') {
          (window as any).renderDocSoporte(container);
        } else if (typeof renderFacturacionDIAN === 'function') {
          renderFacturacionDIAN(container);
        }
      }
    } else {
      const errMsg = res?.dianResponse || res?.message || 'Respuesta desconocida';
      showToast(`DIAN: ${errMsg}`, 'error', 9000);
      const container = $('#page-content');
      if (container) {
        if ((window as any).currentPage === 'doc-soporte' && typeof (window as any).renderDocSoporte === 'function') {
          (window as any).renderDocSoporte(container);
        } else if (typeof renderFacturacionDIAN === 'function') {
          renderFacturacionDIAN(container);
        }
      }
    }
  } catch (err: any) {
    const errMsg = (window as any).getDianErrorMessage ? (window as any).getDianErrorMessage(err) : (err.data?.message || err.message || 'Error en comunicación con la DIAN');
    showToast(`DIAN: ${errMsg}`, 'error', 9500);
    const container = $('#page-content');
    if (container) {
      if ((window as any).currentPage === 'doc-soporte' && typeof (window as any).renderDocSoporte === 'function') {
        (window as any).renderDocSoporte(container);
      } else if (typeof renderFacturacionDIAN === 'function') {
        renderFacturacionDIAN(container);
      }
    }
  } finally {
    inFlightDianRequests.delete(reqKey);
  }
};

window.emitDianDocFromList = async function(id: string, txId: string, docNumber: string) {
  if (!txId) {
    showToast('No hay una transacción vinculada a este documento.', 'warning');
    return;
  }
  const emitKey = `emit:${txId}`;
  if (inFlightDianRequests.has(emitKey)) return;
  confirmDialog('Emitir Documento a DIAN', `¿Confirmas el firmado digital y envío del documento <strong>${esc(docNumber)}</strong> ante la DIAN?`, async () => {
    if (inFlightDianRequests.has(emitKey)) return;
    inFlightDianRequests.add(emitKey);
    try {
      showToast('Transmitiendo a la DIAN...', 'info');
      const res = await pb.send('/api/dian/emit', {
        method: 'POST',
        body: JSON.stringify({ txId: txId }),
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (res && res.success) {
        const emailMsg = res.emailSent ? ' y enviado por correo al destinatario' : (res.emailError ? `. Aviso correo: ${res.emailError}` : '');
        showToast(`Documento emitido correctamente. Estado: ${res.status}${emailMsg}. ${res.simulated ? '(MODO SIMULADO)' : ''}`, res.emailError ? 'warning' : 'success', 6000);
        const container = $('#page-content');
        if (container) renderFacturacionDIAN(container);
      } else {
        const errorMsg = res?.dianResponse || res?.message || 'Respuesta de DIAN rechazada';
        showToast(`DIAN: ${errorMsg}`, 'error', 9000);
        const container = $('#page-content');
        if (container) renderFacturacionDIAN(container);
      }
    } catch (err: any) {
      const errMsg = (window as any).getDianErrorMessage ? (window as any).getDianErrorMessage(err) : (err.data?.message || err.message || 'Error en comunicación con la DIAN');
      showToast(`DIAN: ${errMsg}`, 'error', 9500);
      const container = $('#page-content');
      if (container) renderFacturacionDIAN(container);
    } finally {
      inFlightDianRequests.delete(emitKey);
    }
  });
};

async function buildDianInvoiceDataPayload(txId: string, number: string) {
  // 1. Resolve signed document from einvoice_docs
  let docs = await pb.listAll('einvoice_docs', {
    filter: `tx_id = "${pb.escapeFilterValue(txId)}" || id = "${pb.escapeFilterValue(txId)}"${number ? ` || document_number = "${pb.escapeFilterValue(number)}"` : ''}`
  });
  if ((!docs.length || !docs[0].xml_content) && number) {
    docs = await pb.listAll('einvoice_docs', {
      filter: `document_number = "${pb.escapeFilterValue(number)}"`
    });
  }
  if (!docs.length || !docs[0].xml_content) {
    throw new Error('No hay XML firmado disponible para este documento.');
  }
  const doc = docs[0];
  const xmlContent = doc.xml_content;

  // 2. Resolve support document if applicable
  let supportDoc: any = null;
  const suppDocs = await pb.listAll('support_documents', {
    filter: `id = "${pb.escapeFilterValue(txId)}" || tx_id = "${pb.escapeFilterValue(txId)}"${number ? ` || number = "${pb.escapeFilterValue(number)}"` : ''}`,
    expand: 'supplier_id,dian_resolution_id,tx_type_id'
  });
  if (suppDocs.length > 0) {
    supportDoc = suppDocs[0];
  }

  // 3. Resolve transaction
  const realTxId = supportDoc?.tx_id || txId;
  let tx: any = null;
  try {
    tx = await pb.get('transactions', realTxId, { expand: 'third_party_id,tx_type_id' });
  } catch (_) {}

  // 4. Resolve invoices / purchase_invoices if not a support_document
  let invoices: any[] = [];
  let isPurchase = false;
  let invoice: any = null;
  if (!supportDoc) {
    invoices = await pb.listAll('invoices', { filter: `tx_id = "${pb.escapeFilterValue(realTxId)}"` });
    invoice = invoices[0];
    if (!invoice) {
      invoices = await pb.listAll('purchase_invoices', { filter: `tx_id = "${pb.escapeFilterValue(realTxId)}"` });
      invoice = invoices[0];
      isPurchase = true;
    }
  }

  const txTypeCode = String(supportDoc?.expand?.tx_type_id?.code || tx?.expand?.tx_type_id?.code || supportDoc?.doc_type || '').toUpperCase();
  const txTypePrefix = String(supportDoc?.expand?.tx_type_id?.prefix || tx?.expand?.tx_type_id?.prefix || '').toUpperCase();
  const docNumberUpper = String(supportDoc?.number || tx?.number || number || '').toUpperCase();

  const isNDS = supportDoc?.doc_type === 'NDS' || txTypeCode === 'NDS' || txTypePrefix.includes('NDS') || docNumberUpper.includes('NDS') || docNumberUpper.includes('NDSE');
  const isDS = !isNDS && (
    supportDoc != null ||
    txTypeCode === 'DS' || 
    txTypePrefix.includes('DS') || 
    docNumberUpper.includes('DS') || 
    docNumberUpper.includes('DSE') || 
    isPurchase
  );

  // 5. Resolve lines
  let linesList: any[] = [];
  let isPOSFallback = false;

  if (supportDoc) {
    linesList = await pb.listAll('support_document_lines', {
      filter: `document_id = "${supportDoc.id}"`,
      sort: 'line_order',
      expand: 'product_id,account_id'
    });
  } else if (invoice) {
    if (!isPurchase) {
      linesList = await pb.listAll('invoice_lines', {
        filter: `invoice_id = "${invoice.id}"`,
        expand: 'product_id,account_id'
      });
    } else {
      linesList = await pb.listAll('purchase_invoice_lines', {
        filter: `invoice_id = "${invoice.id}"`,
        expand: 'product_id,account_id'
      });
    }
  } else if (realTxId) {
    linesList = await pb.listAll('tx_lines', {
      filter: `tx_id = "${pb.escapeFilterValue(realTxId)}"`,
      expand: 'account_id'
    });
    isPOSFallback = true;
  }

  let linesData: any[] = [];
  if (supportDoc) {
    linesData = linesList.map((line: any) => {
      const directDesc = (line.description || '').trim();
      const prodName = line.expand?.product_id?.name;
      const accDesc = line.expand?.account_id ? `${line.expand.account_id.code} - ${line.expand.account_id.name}` : '';
      const finalDesc = directDesc || prodName || accDesc || 'Servicio / Concepto No Obligado';
      const finalCode = line.expand?.product_id?.code || line.expand?.account_id?.code || '—';
      const qty = line.qty != null ? line.qty : 1;
      const unitPrice = line.unit_price || 0;
      const lineTotal = line.total != null ? line.total : (line.subtotal != null ? line.subtotal : (qty * unitPrice));
      return {
        desc: finalDesc,
        code: finalCode,
        qty: qty,
        unitPrice: unitPrice,
        lineTotal: lineTotal,
        ivaRate: 0,
        taxName: '—',
        taxVal: 0,
        um: 'EA'
      };
    });
  } else if (isPOSFallback) {
    linesData = linesList
      .filter((l: any) => {
        if (isDS || isPurchase) {
          const accCode = String(l.expand?.account_id?.code || '');
          return (l.debit || 0) > 0 && !accCode.startsWith('22') && !accCode.startsWith('23');
        } else {
          const accCode = String(l.expand?.account_id?.code || '');
          return (l.credit || 0) > 0 && !accCode.startsWith('13') && !accCode.startsWith('11');
        }
      })
      .map((l: any) => {
        const amount = (l.debit || 0) > 0 ? (l.debit || 0) : (l.credit || 0);
        const directDesc = (l.description || '').trim();
        const accDesc = l.expand?.account_id ? `${l.expand.account_id.code} - ${l.expand.account_id.name}` : '';
        return {
          desc: directDesc || accDesc || 'Concepto Contable',
          code: l.expand?.account_id?.code || '—',
          qty: 1,
          unitPrice: amount,
          lineTotal: amount,
          ivaRate: 0,
          taxName: '—',
          taxVal: 0
        };
      });
  } else {
    linesData = linesList.map((line: any) => {
      const directDesc = (line.description || '').trim();
      const prodName = line.expand?.product_id?.name;
      const accDesc = line.expand?.account_id ? `${line.expand.account_id.code} - ${line.expand.account_id.name}` : '';
      const finalDesc = directDesc || prodName || accDesc || (isDS ? 'Servicio / Concepto No Obligado' : 'Producto');
      const finalCode = line.expand?.product_id?.code || line.expand?.account_id?.code || '—';
      return {
        desc: finalDesc,
        code: finalCode,
        qty: line.qty || 1,
        unitPrice: line.unit_price || 0,
        lineTotal: line.total || (line.subtotal || 0),
        ivaRate: line.iva_rate || 0,
        um: line.expand?.product_id?.unit || '94'
      };
    });
  }

  // 6. Withholdings array for support documents
  const withholdings: any[] = [];
  if (supportDoc) {
    let hasLineWithholdings = false;
    linesList.forEach((line: any) => {
      if ((line.ret_renta_amount || 0) > 0) {
        hasLineWithholdings = true;
        withholdings.push({
          name: 'ReteRenta',
          rate: line.ret_renta_rate || 0,
          base: line.subtotal || line.total || 0,
          amount: line.ret_renta_amount || 0
        });
      }
      if ((line.ret_ica_amount || 0) > 0) {
        hasLineWithholdings = true;
        withholdings.push({
          name: 'ReteICA',
          rate: line.ret_ica_rate || 0,
          base: line.subtotal || line.total || 0,
          amount: line.ret_ica_amount || 0
        });
      }
    });
    if (!hasLineWithholdings && (supportDoc.ret_total || 0) > 0) {
      withholdings.push({
        name: 'ReteRenta',
        rate: 0,
        base: supportDoc.subtotal || supportDoc.total || 0,
        amount: supportDoc.ret_total || 0
      });
    }
  }

  const totalFromLines = linesData.reduce((acc: number, cur: any) => acc + (cur.lineTotal || 0), 0);
  const payableAmount = supportDoc?.payable_total || supportDoc?.total || invoice?.total || totalFromLines || tx?.amount || 0;
  const subtotal = supportDoc?.subtotal || supportDoc?.total || invoice?.subtotal || totalFromLines || payableAmount;

  const settingsList = await pb.listAll('settings');
  const settingsMap = new Map<string, string>();
  settingsList.forEach((s: any) => settingsMap.set(s.key, s.value));

  let cashierName = 'Admin';
  const posShiftId = invoice?.pos_shift_id || tx?.pos_shift_id;
  if (posShiftId) {
    try {
      const shift = await pb.get('pos_shifts', posShiftId, { expand: 'user_id' });
      if (shift.expand?.user_id?.name) {
        cashierName = shift.expand.user_id.name;
      }
    } catch (_) {}
  }

  // Resolve resolution info
  let resName = isNDS 
    ? "Nota de Ajuste al Documento Soporte Electrónico" 
    : isDS 
    ? "Documento electrónico de soporte para no obligados a facturar" 
    : "Factura de Venta POS";
  let resDesc = "";
  let resNum = "";
  let resDate = "";
  let resExpiry = "";
  let resFrom = "";
  let resTo = "";
  let resPrefix = isNDS ? "NDS" : isDS ? "DS" : "";

  let prefix = "";
  const docNumberToInspect = supportDoc?.number || tx?.number || number || '';
  if (docNumberToInspect && docNumberToInspect.includes('-')) {
    prefix = docNumberToInspect.split('-')[0].trim().toUpperCase();
  }
  let docType = (invoice?.pos_shift_id || tx?.pos_shift_id) 
    ? "POS" 
    : (isNDS ? "NDS" : isDS ? "DS" : "FV");

  try {
    if (supportDoc?.expand?.dian_resolution_id) {
      const r = supportDoc.expand.dian_resolution_id;
      resName = isNDS
        ? "Nota de Ajuste al Documento Soporte Electrónico"
        : "Documento electrónico de soporte para no obligados a facturar";
      resDesc = r.description || "";
      resNum = r.resolution_number || "";
      resDate = r.resolution_date ? r.resolution_date.slice(0, 10) : "";
      resExpiry = r.expiration_date ? r.expiration_date.slice(0, 10) : "";
      resFrom = r.number_from || "";
      resTo = r.number_to || "";
      resPrefix = r.prefix || "";
    } else {
      const registerId = (invoice?.pos_shift_id || tx?.pos_shift_id) 
        ? (await pb.get('pos_shifts', invoice?.pos_shift_id || tx?.pos_shift_id).then((s: any) => s.pos_register_id || ''))
        : '';
      const resRecords = await pb.listAll('dian_resolutions', { filter: 'active = true' });
      let resolution = null;
      if (resRecords.length > 0) {
        if (docType === 'POS' && registerId) {
          resolution = resRecords.find((r: any) => r.pos_register_id === registerId && r.document_type === 'POS');
        }
        if (!resolution && prefix) {
          resolution = resRecords.find((r: any) => (r.prefix || '').trim().toUpperCase() === prefix);
        }
        if (!resolution) {
          resolution = resRecords.find((r: any) => r.document_type === docType);
        }
        if (!resolution && !isDS && !isNDS) {
          resolution = resRecords[0];
        }
        if (resolution) {
          resName = isNDS
            ? "Nota de Ajuste al Documento Soporte Electrónico"
            : isDS
            ? "Documento electrónico de soporte para no obligados a facturar"
            : (resolution.name || "Factura Electrónica de Venta");
          resDesc = resolution.description || "";
          resNum = resolution.resolution_number || "";
          resDate = resolution.resolution_date ? resolution.resolution_date.slice(0, 10) : "";
          resExpiry = resolution.expiration_date ? resolution.expiration_date.slice(0, 10) : "";
          resFrom = resolution.number_from || "";
          resTo = resolution.number_to || "";
          resPrefix = resolution.prefix || prefix || (isNDS ? "NDS" : isDS ? "DS" : "");
        } else if (prefix) {
          resPrefix = prefix;
        }
      }
    }
  } catch (_) {}

  const companyName = settingsMap.get('company_name') || 'GRAVY S.A.S';
  const companyNit = settingsMap.get('company_nit') || '900123456';
  const companyAddr = settingsMap.get('company_address') || '';
  const companyPhone = settingsMap.get('company_phone') || '';
  const companyEmail = settingsMap.get('company_email') || '';

  const customer = supportDoc?.expand?.supplier_id || tx?.expand?.third_party_id;
  const vendorName = customer?.name || 'Proveedor / Vendedor No Obligado';
  const vendorNit = customer?.doc_number || '222222222';
  const vendorAddr = customer?.address || '';
  const vendorPhone = customer?.phone || '';
  const vendorEmail = customer?.email || '';

  const companyCity = settingsMap.get('company_city') || 'Cali';
  const companyDept = settingsMap.get('company_department') || 'Valle del Cauca';
  const custCity = customer?.city || 'Cali';
  const custDept = customer?.department || 'Valle del Cauca';

  const docNotes = (supportDoc?.notes || invoice?.notes || tx?.description || '').trim();

  const invDateStr = (supportDoc?.date || invoice?.date || tx?.date || '').slice(0, 10);
  const dueDateStr = (supportDoc?.due_date || invoice?.due_date) ? (supportDoc?.due_date || invoice?.due_date).slice(0, 10) : '';
  let creditDays = 0;
  if (dueDateStr && invDateStr) {
    try {
      const d1 = new Date(invDateStr + 'T00:00:00');
      const d2 = new Date(dueDateStr + 'T00:00:00');
      const diff = Math.round((d2.getTime() - d1.getTime()) / 86400000);
      if (diff > 0) creditDays = diff;
    } catch (_) {}
  }
  if (!creditDays && customer?.payment_days) {
    const pd = parseInt(customer.payment_days, 10);
    if (pd > 0) creditDays = pd;
  }

  const invoiceData = {
    docId: supportDoc?.number || tx?.number || number,
    issueDate: supportDoc?.date || tx?.date,
    dueDate: dueDateStr || supportDoc?.date || tx?.date,
    creditDays: creditDays,
    issueTime: doc.sent_at ? doc.sent_at.split(' ')[1] || '12:00:00' : '12:00:00',
    cufe: doc.cufe || 'N/A',
    payableAmount: payableAmount,
    subtotal: subtotal,
    isDS: isDS,
    isNDS: isNDS,
    docType: isNDS ? 'NDS' : isDS ? 'DS' : docType,
    supplierName: isDS ? vendorName : companyName,
    supplierNit: isDS ? vendorNit : companyNit,
    supplierAddress: isDS ? vendorAddr : companyAddr,
    supplierCity: isDS ? custCity : companyCity,
    supplierDepartment: isDS ? custDept : companyDept,
    supplierPhone: isDS ? vendorPhone : companyPhone,
    supplierEmail: isDS ? vendorEmail : companyEmail,

    customerName: isDS ? companyName : vendorName,
    customerNit: isDS ? companyNit : vendorNit,
    customerAddress: isDS ? companyAddr : vendorAddr,
    customerCity: isDS ? companyCity : custCity,
    customerDepartment: isDS ? companyDept : custDept,
    customerPhone: isDS ? companyPhone : vendorPhone,
    customerEmail: isDS ? companyEmail : vendorEmail,

    lines: linesData,
    withholdings: withholdings,
    notes: docNotes,
    companyLogo: settingsMap.get('company_logo') || '',
    cajero: cashierName,
    paymentMethod: supportDoc?.payment_method || invoice?.payment_method || 'EFECTIVO',
    paymentForm: supportDoc?.payment_form || invoice?.payment_form || ((supportDoc?.payment_method || invoice?.payment_method) === 'CREDITO' ? 'CREDITO' : 'CONTADO'),
    paymentDianCode: supportDoc?.payment_dian_code || invoice?.payment_dian_code || '',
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

  const filename = doc.zip_filename || number || supportDoc?.number || tx?.number || 'documento_dian';

  return { xmlContent, filename, invoiceData };
}

(window as any).downloadDianZip = async function(txId: string, number: string) {
  try {
    showToast('Generando paquete ZIP oficial...', 'info');
    const { xmlContent, filename, invoiceData } = await buildDianInvoiceDataPayload(txId, number);

    const downloadUrl = (typeof pb !== 'undefined' && pb.baseUrl) ? `${pb.baseUrl}/api/dian/download-zip` : '/api/dian/download-zip';
    const res = await fetch(downloadUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(typeof pb !== 'undefined' && pb.authToken ? { 'Authorization': `Bearer ${pb.authToken}` } : {})
      },
      body: JSON.stringify({
        xmlContent,
        filename,
        invoiceData
      })
    });
    if (!res.ok) {
      let errMsg = 'El orquestador no pudo generar el ZIP';
      try {
        const errJson = await res.json();
        if (errJson.message || errJson.error) errMsg = errJson.message || errJson.error;
      } catch (_) {}
      throw new Error(errMsg);
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.zip`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Archivo ZIP descargado exitosamente.', 'success');
  } catch (err: any) {
    showToast(err.message || 'Error al descargar el ZIP', 'error');
  }
};

(window as any).viewDianPdf = async function(txId: string, number: string) {
  try {
    showToast('Generando representación gráfica PDF...', 'info');
    const { xmlContent, filename, invoiceData } = await buildDianInvoiceDataPayload(txId, number);

    const pdfUrl = (typeof pb !== 'undefined' && pb.baseUrl) ? `${pb.baseUrl}/api/dian/generate-pdf` : '/api/dian/generate-pdf';
    const res = await fetch(pdfUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(typeof pb !== 'undefined' && pb.authToken ? { 'Authorization': `Bearer ${pb.authToken}` } : {})
      },
      body: JSON.stringify({
        xmlContent,
        filename,
        invoiceData
      })
    });
    if (!res.ok) {
      let errMsg = 'El orquestador no pudo generar el PDF';
      try {
        const errJson = await res.json();
        if (errJson.message || errJson.error) errMsg = errJson.message || errJson.error;
      } catch (_) {}
      throw new Error(errMsg);
    }
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    window.open(blobUrl, '_blank');
    showToast('PDF generado exitosamente.', 'success');
  } catch (err: any) {
    showToast(err.message || 'Error al generar el PDF', 'error');
  }
};

(window as any).printDocSoportePdf = (window as any).viewDianPdf;

(window as any).resendDianEmail = async function(txId: string, number: string) {
  try {
    showToast('Consultando información del documento...', 'info');
    const tx = await pb.get('transactions', txId, { expand: 'third_party_id' });
    const defaultEmail = tx.expand?.third_party_id?.email || '';
    const thirdPartyName = tx.expand?.third_party_id?.name || 'Destinatario';

    const modalBody = `
      <div class="space-y-4">
        <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
          <i class="fas fa-paper-plane text-blue-600 mt-1"></i>
          <div class="text-xs text-blue-800">
            <p class="font-bold text-sm text-blue-900 mb-1">Reenvío Oficial de Documento DIAN</p>
            <p>Se enviará el correo con el contenedor <strong>ZIP</strong> (XML firmado + Representación gráfica PDF) correspondiente al comprobante <strong>${esc(number)}</strong>.</p>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label font-bold text-gray-700 text-sm">Tercero Registrado</label>
          <input type="text" class="form-input w-full bg-gray-100 text-gray-600 cursor-not-allowed text-sm" value="${esc(thirdPartyName)}" disabled readonly>
        </div>

        <div class="form-group">
          <label class="form-label font-bold text-gray-700 text-sm">Correo Electrónico Destinatario <span class="text-red-500">*</span></label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <i class="fas fa-envelope"></i>
            </span>
            <input id="resend-email-input" type="email" class="form-input w-full pl-9 text-sm" placeholder="ejemplo@correo.com" value="${esc(defaultEmail)}">
          </div>
          <p class="text-xs text-gray-400 mt-1">Puede confirmar el correo registrado o ingresar uno alternativo para este reenvío.</p>
        </div>
      </div>
    `;

    const modalFooter = `
      <button class="btn btn-outline text-sm" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary text-sm flex items-center gap-1.5" id="btn-confirm-resend-email">
        <i class="fas fa-paper-plane"></i> Enviar Correo
      </button>
    `;

    openModal(`Reenviar Documento ${number}`, modalBody, modalFooter);

    setTimeout(() => {
      const input = document.getElementById('resend-email-input') as HTMLInputElement;
      if (input) {
        input.focus();
        input.select();
      }
    }, 150);

    const btnSend = document.getElementById('btn-confirm-resend-email') as HTMLButtonElement;
    btnSend?.addEventListener('click', async () => {
      const emailInput = (document.getElementById('resend-email-input') as HTMLInputElement)?.value || '';
      const cleanEmail = emailInput.trim();
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!cleanEmail || !emailRegex.test(cleanEmail)) {
        return showToast('Por favor ingrese un correo electrónico válido (ej: nombre@dominio.com).', 'warning');
      }

      btnSend.disabled = true;
      btnSend.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando correo...';

      try {
        const res = await pb.send('/api/dian/resend-email', {
          method: 'POST',
          body: JSON.stringify({ txId, email: cleanEmail }),
          headers: { 'Content-Type': 'application/json' }
        });

        if (res && res.success) {
          closeModal();
          showToast(res.message || `Correo reenviado exitosamente a ${cleanEmail}.`, 'success');
        } else {
          btnSend.disabled = false;
          btnSend.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Correo';
          showToast(res?.message || 'Error al reenviar correo.', 'error');
        }
      } catch (sendErr: any) {
        btnSend.disabled = false;
        btnSend.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Correo';
        showToast(sendErr.message || 'Error al conectar con el servidor para reenviar.', 'error');
      }
    });

  } catch (err: any) {
    showToast(err.message || 'Error al preparar el reenvío de correo.', 'error');
  }
};

function openDianForm(transactions: any[], row: any = null) {
  if (!row && (!transactions || !transactions.length)) {
    return showToast('No hay transacciones activas disponibles para asociar al documento DIAN', 'warning');
  }

  openModal(
    row ? 'Editar Documento DIAN' : 'Nuevo Documento DIAN (Carga Manual)',
    `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="form-group md:col-span-2"><label class="form-label font-bold text-gray-500">Transacción Contable</label>
        <select id="df-tx" class="form-input w-full" ${row ? 'disabled' : ''}>
          <option value="">Seleccione transacción...</option>
          ${transactions.map(t => `<option value="${esc(t.id)}" ${row?.tx_id === t.id ? 'selected' : ''}>${esc(t.number)} — ${esc(t.expand?.tx_type_id?.name || '')} | ${esc(t.expand?.third_party_id?.name || 'Sin tercero')}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label font-bold text-gray-500">Estado</label>
        <select id="df-status" class="form-input w-full" ${!row || row?.status === 'aceptada' || row?.status === 'rechazada' ? 'disabled' : ''}>
          ${(row ? ['pendiente','enviada','aceptada','rechazada'] : ['pendiente']).map(s => `<option value="${s}" ${(row?.status || 'pendiente') === s ? 'selected' : ''}>${s.charAt(0).toUpperCase()+s.slice(1)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label font-bold text-gray-500">Fecha Envío</label><input id="df-sent" type="date" class="form-input w-full" value="${esc((row?.sent_at || '').slice(0, 10))}"></div>
      <div class="form-group md:col-span-2"><label class="form-label font-bold text-gray-500">CUFE / CUDE</label><input id="df-cufe" class="form-input font-mono text-xs w-full" placeholder="Se genera automáticamente al enviar" value="${esc(row?.cufe || '')}"></div>
      <div class="form-group md:col-span-2"><label class="form-label font-bold text-gray-500">Respuesta DIAN</label><textarea id="df-resp" class="form-input w-full" rows="3">${esc(row?.dian_response || '')}</textarea></div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" id="btn-save-dian">Guardar</button>`
  );
  $('#btn-save-dian')?.addEventListener('click', async () => {
    const btn = $('#btn-save-dian') as HTMLButtonElement;
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...';
    }
    try {
      const payload: any = {
        tx_id: row?.tx_id || getSelectVal('df-tx'),
        cufe: getInputVal('df-cufe'),
        status: getSelectVal('df-status') || row?.status || 'pendiente',
        dian_response: getInputVal('df-resp'),
        sent_at: getInputVal('df-sent') || '',
      };
      if (!payload.tx_id) return showToast('Selecciona una transacción', 'warning');

      // Check duplicates
      if (!row?.id) {
        payload.status = 'pendiente';
        const existing = await pb.list('einvoice_docs', { filter: `tx_id="${pb.escapeFilterValue(payload.tx_id)}"`, perPage: 1 });
        if (existing.items?.length) {
          return showToast('Esta transacción ya tiene documento DIAN asociado. Usa editar.', 'warning');
        }
      }

      if (row?.id) {
        await pb.update('einvoice_docs', row.id, payload);
      } else {
        await pb.create('einvoice_docs', payload);
      }
      closeModal();
      showToast('Documento DIAN guardado', 'success');
      const container = $('#page-content');
      if (container) renderFacturacionDIAN(container);
    } catch (err: any) {
      const details = err?.data?.data
        ? Object.values(err.data.data).map((v: any) => v?.message).filter(Boolean).join(' | ')
        : '';
      showToast(details || err.message || 'No se pudo guardar el documento DIAN', 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = 'Guardar';
      }
    }
  });
}

async function editDianDoc(id: string) {
  try {
    const [row, tx] = await Promise.all([
      pb.get('einvoice_docs', id),
      pb.listAll('transactions', { sort: '-date,-created', filter: 'status="active"', expand: 'tx_type_id,third_party_id' }),
    ]);
    openDianForm(tx, row);
  } catch (err: any) { showToast(err.message, 'error'); }
}

// Bind methods to window for Vite global compatibility
(window as any).checkFtechStatus = window.checkFtechStatus;
(window as any).emitDianDocFromList = window.emitDianDocFromList;
(window as any).viewDianDetail = viewDianDetail;
(window as any).editDianDoc = editDianDoc;
(window as any).openDianForm = openDianForm;
(window as any).renderFacturacionDIAN = renderFacturacionDIAN;
