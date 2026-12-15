/**
 * GRAVY v2.0 — documentos-electronicos.ts
 * Centro de Documentos Electrónicos (CDE).
 * Permite cargar archivos XML/ZIP, extraer información de facturas electrónicas de la DIAN
 * (UBL 2.1, incluyendo AttachedDocuments), gestionar reglas de homologación contable,
 * asociar referencias/códigos de productos ERP mediante un buscador dinámico navegable por mouse y teclado,
 * discriminar múltiples tarifas de impuestos (IVA 19%, 5%, etc.) y aplicar retenciones fiscales
 * (ReteFuente, ReteIVA, ReteICA) automáticamente según el perfil fiscal del tercero.
 */

'use strict';

import JSZip from 'jszip';
import { calculateSalePriceFromCost } from './productos';

interface ElecDoc {
  id: string;
  uuid: string;
  number: string;
  document_type: string;
  status: string;
  issue_date: string;
  reception_date?: string;
  supplier_nit: string;
  supplier_name: string;
  customer_nit: string;
  customer_name: string;
  subtotal: number;
  tax_amount: number;
  total: number;
  xml_file?: string;
  pdf_file?: string;
  processed: boolean;
  transaction_id?: string;
  hash?: string;
  import_date: string;
  notes?: string;
  supplier_details?: string;
  user_id: string;
  branch_id?: string;
  reception_source?: string;
  matias_reception_id?: string;
  radian_030_status?: string;
  radian_030_date?: string;
  radian_030_cude?: string;
  radian_032_status?: string;
  radian_032_date?: string;
  radian_032_cude?: string;
  radian_033_status?: string;
  radian_033_date?: string;
  radian_033_cude?: string;
  radian_031_status?: string;
  radian_031_claim_code?: string;
  radian_031_notes?: string;
  radian_last_response?: string;
  expand?: any;
}

export async function renderDocumentosElectronicos(container?: HTMLElement) {
  const getContainer = (window as any).getPageContainer || ((c: any) => c || document.getElementById('page-content'));
  const target = getContainer(container);
  if (!target) return;
  target.innerHTML = `<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando documentos electrónicos...</div>`;
  try {
    await loadCdePage(target);
  } catch (err: any) {
    target.innerHTML = `<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${(window as any).esc(err.message)}</div>`;
  }
}

async function loadCdePage(c: HTMLElement) {
  const [docs, rules, companyNit] = await Promise.all([
    (window as any).pb.listAll('electronic_documents', { sort: '-issue_date', expand: 'transaction_id' }),
    (window as any).pb.listAll('homologation_rules'),
    (window as any).API.getSetting('company_nit').catch(() => '')
  ]);

  const totalCount = docs.length;
  const pendingCount = docs.filter((d: any) => d.status === 'pendiente').length;
  const postedCount = docs.filter((d: any) => d.status === 'contabilizado').length;
  const rad030Count = docs.filter((d: any) => d.radian_030_status === 'sent').length;
  const rad032Count = docs.filter((d: any) => d.radian_032_status === 'sent').length;
  const rad033Count = docs.filter((d: any) => d.radian_033_status === 'sent').length;

  c.innerHTML = `
    <!-- Header & Acciones de Ingesta -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">Centro de Documentos Electrónicos & Buzón RADIAN</h3>
        <span class="badge badge-indigo text-[11px] font-semibold">RADIAN · XML</span>
        ${((window as any).gravyInfoTip || (() => ''))({
          title: 'Buzón Tributario & RADIAN',
          normative: 'Res. DIAN 000085/2022 · Art. 616-1 ET',
          whatIs: 'Recepción centralizada de facturas electrónicas de proveedores (IMAP, Excel DIAN, XML o CUFE).',
          purpose: 'Emitir eventos RADIAN (Acuse de recibo, Recibo de mercancía, Aceptación) para habilitar la deducibilidad fiscal y contabilizar en el ERP.',
          howItWorks: 'Sincroniza desde DIAN/correo o arrastra archivos XML/ZIP; luego emite los eventos y causa la factura.',
        })}
      </div>
      <div class="flex flex-wrap gap-2">
        <button class="btn btn-primary" id="btn-sync-dian-token" style="background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%); color: white; border: none; box-shadow: 0 4px 12px rgba(37,99,235,0.25);" title="Descargar facturas emitidas y recibidas directamente desde la DIAN con el enlace de acceso del representante legal"><i class="fas fa-bolt mr-1.5 text-amber-300"></i>Sincronizar DIAN con Token</button>
        <button class="btn btn-outline" id="btn-audit-dian" style="border-color: #0284C7; color: #0369A1;" title="Auditoría tributaria y cruce automático de compras y ventas GRAVY vs DIAN con detección de compras manuales"><i class="fas fa-scale-balanced mr-1.5 text-sky-600"></i>Auditoría Fiscal DIAN</button>
        <button class="btn btn-outline" id="btn-sync-imap" title="Conectar al buzón de correo IMAP y sincronizar facturas"><i class="fas fa-inbox mr-1.5"></i>Sincronizar Correo</button>
        <button class="btn btn-outline" id="btn-import-excel-dian" title="Importar reporte oficial Excel descargado de DIAN Muisca"><i class="fas fa-file-excel mr-1.5 text-emerald-600"></i>Importar Excel DIAN</button>
        <button class="btn btn-outline" id="btn-import-cufe" title="Importar documento directamente por su CUFE / TrackId"><i class="fas fa-barcode mr-1.5 text-indigo-600"></i>Importar CUFE</button>
        <button class="btn btn-outline" id="btn-cde-config" title="Configurar cuentas predeterminadas y reglas"><i class="fas fa-gear mr-1"></i>Configuración</button>
      </div>
    </div>

    <!-- KPIs -->
    <div class="grid grid-cols-2 md:grid-cols-6 gap-3 mb-5">
      ${cdeKpi('Total Documentos', totalCount, 'fas fa-file-invoice', '#7C3AED', '#EDE9FE')}
      ${cdeKpi('Pendientes ERP', pendingCount, 'fas fa-clock', '#D97706', '#FEF3C7')}
      ${cdeKpi('Acuse DIAN (030)', rad030Count, 'fas fa-envelope-circle-check', '#0284C7', '#E0F2FE')}
      ${cdeKpi('Recibo Bien (032)', rad032Count, 'fas fa-box-open', '#7C3AED', '#EDE9FE')}
      ${cdeKpi('Título Valor (033)', rad033Count, 'fas fa-award', '#059669', '#DCFCE7')}
      ${cdeKpi('Contabilizados', postedCount, 'fas fa-circle-check', '#059669', '#DCFCE7')}
    </div>

    <!-- Drag & Drop Zone -->
    <div id="cde-drop-zone" class="border-2 border-dashed rounded-2xl p-8 mb-5 text-center cursor-pointer transition-all hover:bg-slate-50 flex flex-col items-center justify-center" 
         style="border-color: #CBD5E1; background: #FAFDFE;">
      <i class="fas fa-cloud-arrow-up text-4xl mb-3" style="color: #64748B;"></i>
      <h4 class="font-bold text-sm" style="color: #334155;">Arrastra tus archivos XML, ZIP o PDF+XML aquí</h4>
      <p class="text-xs mt-1" style="color: #64748B;">O haz clic para seleccionar archivos desde tu equipo (almacena automáticamente el XML y el PDF original del proveedor)</p>
      <input type="file" id="cde-file-input" multiple accept=".xml,.zip,.pdf" class="hidden">
    </div>

    <!-- Progress Indicator -->
    <div id="cde-progress-container" class="hidden bg-white border rounded-2xl p-4 mb-5" style="border-color: #F0F0F0;">
      <div class="flex items-center justify-between mb-2">
        <span id="cde-progress-label" class="text-xs font-semibold" style="color: #475569;">Procesando archivos...</span>
        <span id="cde-progress-percent" class="text-xs font-bold" style="color: #7C3AED;">0%</span>
      </div>
      <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <div id="cde-progress-bar" class="bg-violet-600 h-full w-0 transition-all duration-300"></div>
      </div>
    </div>

    <!-- Filtros -->
    <div class="bg-white rounded-2xl border p-3 mb-4 flex flex-wrap gap-3 items-center" style="border-color:#F0F0F0">
      <input id="cde-q" class="form-input flex-1 min-w-48" placeholder="Buscar por número, proveedor o CUFE...">
      <select id="cde-status-f" class="form-input" style="max-width:180px">
        <option value="">Todos los estados ERP</option>
        <option value="pendiente">Pendiente</option>
        <option value="homologado">Homologado</option>
        <option value="contabilizado">Contabilizado</option>
        <option value="error">Con Error</option>
      </select>
      <select id="cde-radian-f" class="form-input" style="max-width:200px">
        <option value="">Todos los eventos DIAN</option>
        <option value="contado">Pago de Contado (Sin RADIAN)</option>
        <option value="pending_030">Pendiente Acuse (030)</option>
        <option value="pending_032">Pendiente Recibo Bien (032)</option>
        <option value="033">Aceptada Título (033)</option>
        <option value="031">Reclamada DIAN (031)</option>
      </select>
      <select id="cde-source-f" class="form-input" style="max-width:160px">
        <option value="">Todos los orígenes</option>
        <option value="dian_token">Token DIAN</option>
        <option value="email">Buzón IMAP</option>
        <option value="excel_dian">Excel DIAN</option>
        <option value="manual_cufe">CUFE Manual</option>
        <option value="xml">Carga XML/ZIP</option>
      </select>
      <button class="btn btn-outline btn-sm text-xs" id="btn-cde-clear" title="Restablecer todos los filtros">
        <i class="fas fa-eraser mr-1"></i>Limpiar
      </button>
    </div>

    <!-- Tabla -->
    <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
      <div class="overflow-x-auto">
        <table class="data-table" id="cde-table">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Número</th>
              <th>Emisor (Proveedor)</th>
              <th>Fecha Emisión</th>
              <th class="text-right">Subtotal</th>
              <th class="text-right">IVA</th>
              <th class="text-right">Total</th>
              <th>Estado ERP</th>
              <th>Eventos RADIAN (DIAN)</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="cde-tbody">
            ${docs.length ? docs.map(d => renderDocRow(d)).join('') : `<tr><td colspan="10" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-file-invoice mr-2"></i>No hay documentos electrónicos en el buzón.</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Attach Event Listeners
  const dropZone = document.getElementById('cde-drop-zone');
  const fileInput = document.getElementById('cde-file-input') as HTMLInputElement;

  dropZone?.addEventListener('click', () => fileInput?.click());
  fileInput?.addEventListener('change', (e: any) => handleFilesSelected(e.target.files, c));
  document.getElementById('btn-sync-dian-token')?.addEventListener('click', () => openDianTokenSyncModal());
  document.getElementById('btn-audit-dian')?.addEventListener('click', () => openDianAuditModal());
  document.getElementById('btn-cde-config')?.addEventListener('click', () => openCdeSettingsModal(c));
  document.getElementById('btn-sync-imap')?.addEventListener('click', () => syncImapInbox());
  document.getElementById('btn-import-excel-dian')?.addEventListener('click', () => openExcelImportModal());
  document.getElementById('btn-import-cufe')?.addEventListener('click', () => openCufeImportModal());

  dropZone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    if (dropZone) dropZone.style.borderColor = '#7C3AED';
  });

  dropZone?.addEventListener('dragleave', () => {
    if (dropZone) dropZone.style.borderColor = '#CBD5E1';
  });

  dropZone?.addEventListener('drop', (e) => {
    e.preventDefault();
    if (dropZone) dropZone.style.borderColor = '#CBD5E1';
    if (e.dataTransfer?.files) {
      handleFilesSelected(e.dataTransfer.files, c);
    }
  });

  // Filters
  const applyFilter = () => {
    const q = (document.getElementById('cde-q') as HTMLInputElement)?.value.toLowerCase().trim();
    const st = (document.getElementById('cde-status-f') as HTMLSelectElement)?.value;
    const rad = (document.getElementById('cde-radian-f') as HTMLSelectElement)?.value;
    const src = (document.getElementById('cde-source-f') as HTMLSelectElement)?.value;
    const rows = document.querySelectorAll('#cde-tbody tr');

    rows.forEach((tr: any) => {
      if (tr.children.length === 1 && tr.textContent.includes('No hay')) return;
      const text = tr.textContent.toLowerCase();
      const status = tr.dataset.status;
      const radian = tr.dataset.radian;
      const source = tr.dataset.source;

      const matchesQ = !q || text.includes(q);
      const matchesStatus = !st || status === st;
      let matchesRadian = true;
      if (rad === 'contado') {
        matchesRadian = radian === 'contado';
      } else if (rad === 'pending_030') {
        matchesRadian = radian !== '030' && radian !== '032' && radian !== '033' && radian !== '031' && radian !== 'contado';
      } else if (rad === 'pending_032') {
        matchesRadian = radian === '030';
      } else if (rad) {
        matchesRadian = radian === rad;
      }
      const matchesSource = !src || source === src;

      tr.style.display = (matchesQ && matchesStatus && matchesRadian && matchesSource) ? '' : 'none';
    });
  };

  document.getElementById('cde-q')?.addEventListener('input', applyFilter);
  document.getElementById('cde-status-f')?.addEventListener('change', applyFilter);
  document.getElementById('cde-radian-f')?.addEventListener('change', applyFilter);
  document.getElementById('cde-source-f')?.addEventListener('change', applyFilter);
  document.getElementById('btn-cde-clear')?.addEventListener('click', () => {
    const qEl = document.getElementById('cde-q') as HTMLInputElement;
    const stEl = document.getElementById('cde-status-f') as HTMLSelectElement;
    const radEl = document.getElementById('cde-radian-f') as HTMLSelectElement;
    const srcEl = document.getElementById('cde-source-f') as HTMLSelectElement;
    if (qEl) qEl.value = '';
    if (stEl) stEl.value = '';
    if (radEl) radEl.value = '';
    if (srcEl) srcEl.value = '';
    applyFilter();
  });

  const tbl = document.getElementById('cde-table') as HTMLTableElement;
  if (tbl) (window as any).makeTableSortable(tbl);
}

function cdeKpi(title: string, value: any, icon: string, color: string, bg: string) {
  return `
    <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${title}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${color};background:${bg}">
          <i class="${icon}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950 font-mono" style="font-variant-numeric:tabular-nums">${value}</p>
    </div>
  `;
}

function renderDocRow(d: ElecDoc) {
  const typeLabels: Record<string, string> = {
    invoice_purchase: 'Compra / Servicio',
    invoice_sale: 'Venta',
    credit_note: 'Nota Crédito',
    debit_note: 'Nota Débito',
    support_document: 'Doc. Soporte',
    payroll: 'Nómina',
    payroll_adjust: 'Ajuste Nómina'
  };

  const statusBadges: Record<string, string> = {
    pendiente: 'badge-gray',
    homologado: 'badge-blue',
    contabilizado: 'badge-green',
    error: 'badge-red'
  };

  const typeIcons: Record<string, string> = {
    invoice_purchase: 'fa-cart-shopping text-blue-500',
    invoice_sale: 'fa-file-invoice text-emerald-500',
    credit_note: 'fa-file-signature text-orange-500',
    debit_note: 'fa-file-lines text-red-500',
    support_document: 'fa-file-contract text-purple-500'
  };

  const tx = d.expand?.transaction_id;
  const txNum = tx?.number || '';
  const txStatus = tx?.status || '';
  const isDraftTx = txStatus === 'draft';
  const userRole = ((window as any).pb.currentUser?.role || '').toLowerCase();
  const canApprove = (window as any).can ? (window as any).can('canApprove') : ['superadmin', 'administrador', 'admin', 'contador'].includes(userRole);
  const canReverse = ['superadmin', 'administrador', 'admin', 'contador'].includes(userRole);

  const isPurchase = d.document_type === 'invoice_purchase' || !d.document_type.includes('sale');
  let radianCellHtml = '';

  const isContado = (
    d.radian_030_status === 'not_applicable' ||
    d.radian_030_status === 'contado' ||
    (d.radian_last_response && d.radian_last_response.toLowerCase().includes('contado'))
  );

  if (!isPurchase) {
    radianCellHtml = `<span class="text-[11px] text-slate-400 italic">Emisión Propia</span>`;
  } else if (isContado) {
    radianCellHtml = `
      <div class="flex items-center gap-1.5" title="Factura de Contado: Conforme a la Res. DIAN 000085 de 2022, no requiere ni admite acuses de recibo en RADIAN al no constituir título valor para circulación.">
        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
          <i class="fas fa-money-bill-wave text-slate-400 text-[9px]"></i>
          Pago de Contado
        </span>
        <span class="text-[10px] text-slate-400 cursor-help" title="Exenta de eventos RADIAN por pago de contado (Res. DIAN 000085 de 2022)">
          <i class="fas fa-circle-info hover:text-slate-600"></i>
        </span>
      </div>
    `;
  } else if (d.radian_031_status === 'sent') {
    radianCellHtml = `
      <div class="flex items-center gap-1.5 flex-wrap">
        <span class="badge bg-rose-100 text-rose-800 text-[10px] font-bold border border-rose-300" title="Causal ${d.radian_031_claim_code || '01'}: ${(window as any).esc(d.radian_031_notes || '')}">
          <i class="fas fa-ban mr-1"></i>031 Reclamada
        </span>
        <button class="btn btn-ghost btn-sm text-[10px] py-0 px-1 text-slate-400 hover:text-slate-700" title="Ver auditoría de eventos DIAN" onclick="window.openRadianHistoryModal('${d.id}')">
          <i class="fas fa-clock-rotate-left"></i>
        </button>
      </div>
    `;
  } else if (d.radian_033_status === 'sent') {
    radianCellHtml = `
      <div class="flex items-center gap-1.5 flex-wrap">
        <span class="badge bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-300" title="Título Valor RADIAN constituido (${d.radian_033_date || ''})">
          <i class="fas fa-award mr-1"></i>033 Título Valor
        </span>
        <button class="btn btn-ghost btn-sm text-[10px] py-0 px-1 text-slate-400 hover:text-slate-700" title="Ver auditoría de eventos DIAN" onclick="window.openRadianHistoryModal('${d.id}')">
          <i class="fas fa-clock-rotate-left"></i>
        </button>
      </div>
    `;
  } else {
    const is030 = d.radian_030_status === 'sent';
    const is032 = d.radian_032_status === 'sent';

    radianCellHtml = `
      <div class="relative inline-block text-left" id="radian-dropdown-wrapper-${d.id}">
        <div class="flex items-center gap-1 flex-wrap">
          ${is030 ? `
            <span class="badge badge-green text-[10px] font-semibold" title="DIAN 030 - Acuse de Recibo enviado (${d.radian_030_date || ''})">
              <i class="fas fa-check mr-0.5"></i>030
            </span>
          ` : ''}

          ${is032 ? `
            <span class="badge badge-green text-[10px] font-semibold" title="DIAN 032 - Recibo de bien/servicio confirmado (${d.radian_032_date || ''})">
              <i class="fas fa-check mr-0.5"></i>032
            </span>
          ` : ''}

          <!-- Botón Menú Desplegable [ Emitir Evento ▼ ] -->
          <button type="button" class="btn btn-outline btn-sm text-[10px] py-0.5 px-2 font-medium border-violet-300 text-violet-700 hover:bg-violet-50 flex items-center gap-1 rounded-md transition active:scale-98" onclick="window._toggleRadianMenu(event, '${d.id}')" title="Opciones de eventos y reclamos DIAN">
            <span>Emitir Evento</span>
            <i class="fas fa-chevron-down text-[8px] ml-0.5"></i>
          </button>

          <!-- Historial -->
          <button class="btn btn-ghost btn-sm text-[10px] py-0 px-1 text-slate-400 hover:text-slate-700 ml-0.5" title="Ver auditoría de eventos DIAN" onclick="window.openRadianHistoryModal('${d.id}')">
            <i class="fas fa-clock-rotate-left"></i>
          </button>
        </div>

        <!-- Menú Flotante de Opciones RADIAN -->
        <div id="radian-menu-${d.id}" class="radian-dropdown-menu hidden absolute left-0 z-50 mt-1 w-56 rounded-xl shadow-xl bg-white border border-slate-200 py-1.5 ring-1 ring-black ring-opacity-5 divide-y divide-slate-100 text-left">
          <div class="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Eventos RADIAN DIAN
          </div>
          <div class="py-1">
            ${is030 ? `
              <div class="px-3 py-1.5 flex items-center justify-between text-slate-400 bg-slate-50 text-[11px] cursor-default">
                <span class="flex items-center gap-1.5"><i class="fas fa-check text-emerald-500"></i>030 Acuse de Recibo</span>
                <span class="text-[9px] text-emerald-600 font-mono font-bold">Enviado</span>
              </div>
            ` : `
              <a href="javascript:void(0)" onclick="window._closeAllRadianMenus(); window.openRadianEventModal('${d.id}', '030')" class="px-3 py-2 flex items-center justify-between text-slate-700 hover:bg-violet-50 hover:text-violet-700 text-[11px] font-medium transition">
                <span class="flex items-center gap-1.5"><i class="fas fa-envelope-open-text text-violet-600"></i>030 Acuse de Recibo</span>
                <span class="text-[9px] text-violet-600 bg-violet-100 px-1.5 py-0.2 rounded font-bold">Paso 1</span>
              </a>
            `}

            ${is032 ? `
              <div class="px-3 py-1.5 flex items-center justify-between text-slate-400 bg-slate-50 text-[11px] cursor-default">
                <span class="flex items-center gap-1.5"><i class="fas fa-check text-emerald-500"></i>032 Recibo del Bien</span>
                <span class="text-[9px] text-emerald-600 font-mono font-bold">Enviado</span>
              </div>
            ` : (is030 ? `
              <a href="javascript:void(0)" onclick="window._closeAllRadianMenus(); window.openRadianEventModal('${d.id}', '032')" class="px-3 py-2 flex items-center justify-between text-slate-700 hover:bg-violet-50 hover:text-violet-700 text-[11px] font-medium transition">
                <span class="flex items-center gap-1.5"><i class="fas fa-box-open text-indigo-600"></i>032 Recibo del Bien</span>
                <span class="text-[9px] text-indigo-600 bg-indigo-100 px-1.5 py-0.2 rounded font-bold">Paso 2</span>
              </a>
            ` : `
              <div class="px-3 py-1.5 flex items-center justify-between text-slate-300 text-[11px] cursor-not-allowed" title="Requiere emitir primero el Evento 030">
                <span class="flex items-center gap-1.5"><i class="fas fa-lock text-slate-300"></i>032 Recibo del Bien</span>
                <span class="text-[9px] text-slate-400">Req. 030</span>
              </div>
            `)}

            ${is032 ? `
              <a href="javascript:void(0)" onclick="window._closeAllRadianMenus(); window.openRadianEventModal('${d.id}', '033')" class="px-3 py-2 flex items-center justify-between text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 text-[11px] font-medium transition">
                <span class="flex items-center gap-1.5"><i class="fas fa-award text-emerald-600"></i>033 Aceptación Expresa</span>
                <span class="text-[9px] text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded font-bold">Título</span>
              </a>
            ` : `
              <div class="px-3 py-1.5 flex items-center justify-between text-slate-300 text-[11px] cursor-not-allowed" title="Requiere confirmar primero el Recibo del Bien (032)">
                <span class="flex items-center gap-1.5"><i class="fas fa-lock text-slate-300"></i>033 Aceptación Expresa</span>
                <span class="text-[9px] text-slate-400">Req. 032</span>
              </div>
            `}
          </div>

          <div class="py-1">
            <a href="javascript:void(0)" onclick="window._closeAllRadianMenus(); window.openRadianClaimModal('${d.id}', '${(window as any).esc(d.number)}', '${(window as any).esc(d.supplier_name)}')" class="px-3 py-2 flex items-center justify-between text-rose-600 hover:bg-rose-50 hover:text-rose-700 text-[11px] font-medium transition">
              <span class="flex items-center gap-1.5"><i class="fas fa-triangle-exclamation text-rose-500"></i>031 Reclamo / Rechazo</span>
              <span class="text-[9px] text-rose-700 bg-rose-100 border border-rose-200 px-1.5 py-0.2 rounded font-semibold">Disputa</span>
            </a>
          </div>

          <div class="py-1 border-t border-slate-100 bg-slate-50/70 rounded-b-xl">
            <a href="javascript:void(0)" onclick="window._closeAllRadianMenus(); window._syncRadianDocEvents('${d.id}')" class="px-3 py-2 flex items-center justify-between text-indigo-600 hover:bg-indigo-50 hover:text-indigo-800 text-[11px] font-semibold transition" title="Consultar en tiempo real ante la DIAN si este documento ya tiene eventos registrados (030, 032, 033)">
              <span class="flex items-center gap-1.5"><i class="fas fa-arrows-rotate text-indigo-500"></i>Sincronizar Eventos DIAN</span>
              <span class="text-[9px] text-indigo-700 bg-indigo-100 border border-indigo-200 px-1.5 py-0.2 rounded font-bold">Consultar</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  const radianAttr = isContado ? 'contado' : (d.radian_031_status === 'sent' ? '031' : (d.radian_033_status === 'sent' ? '033' : (d.radian_032_status === 'sent' ? '032' : (d.radian_030_status === 'sent' ? '030' : 'none'))));
  const sourceAttr = d.reception_source || 'xml';

  return `
    <tr data-id="${d.id}" data-status="${d.status}" data-radian="${radianAttr}" data-source="${sourceAttr}">
      <td class="font-medium text-xs">
        <i class="fas ${typeIcons[d.document_type] || 'fa-file text-slate-500'} mr-2"></i>
        ${typeLabels[d.document_type] || d.document_type}
      </td>
      <td><span class="font-mono font-semibold">${(window as any).esc(d.number)}</span></td>
      <td>
        <div class="font-medium text-xs">${(window as any).esc(d.supplier_name)}</div>
        <div class="text-[10px] text-gray-400">NIT: ${(window as any).esc(d.supplier_nit)}</div>
      </td>
      <td><span class="text-xs">${(window as any).esc(d.issue_date)}</span></td>
      <td class="text-right font-mono text-xs" style="font-variant-numeric:tabular-nums">${(window as any).fmt(d.subtotal)}</td>
      <td class="text-right font-mono text-xs" style="font-variant-numeric:tabular-nums">${(window as any).fmt(d.tax_amount)}</td>
      <td class="text-right font-mono text-xs font-bold text-violet-800" style="font-variant-numeric:tabular-nums">${(window as any).fmt(d.total)}</td>
      <td>
        <span class="badge ${statusBadges[d.status] || 'badge-gray'} text-xs capitalize">${(window as any).esc((window as any).translateStatus ? (window as any).translateStatus(d.status) : d.status)}</span>
      </td>
      <td>
        ${radianCellHtml}
      </td>
      <td>
        <div class="flex items-center gap-1.5">
          <button class="btn btn-outline btn-sm text-[11px] py-1 px-2" title="Ver Detalle XML" onclick="viewDocXmlDetails('${d.id}')">
            <i class="fas fa-eye"></i>
          </button>
          ${d.pdf_file ? `
            <a href="${((window as any).PB_URL || (window as any).pb?.baseUrl || '').replace(/\/+$/, '')}/api/files/electronic_documents/${d.id}/${encodeURIComponent(d.pdf_file)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm text-rose-600 hover:bg-rose-50 border-rose-200 text-[11px] py-1 px-2 transition" title="Ver PDF original del proveedor">
              <i class="fas fa-file-pdf"></i>
            </a>
          ` : `
            <button type="button" disabled class="btn btn-outline btn-sm text-slate-300 border-slate-200 text-[11px] py-1 px-2 cursor-not-allowed opacity-60" title="Sin PDF original adjunto">
              <i class="fas fa-file-pdf"></i>
            </button>
          `}

          ${d.status !== 'contabilizado' ? `
            <button class="btn btn-primary btn-sm text-[11px] py-1 px-2" title="Homologar y Contabilizar en ERP" onclick="openDocHomologationModal('${d.id}')">
              <i class="fas fa-magic"></i> Contabilizar
            </button>
            <button class="btn btn-outline btn-sm text-red-500 hover:bg-red-50 text-[11px] py-1 px-2 transition" title="Eliminar registro no contabilizado" onclick="deleteDocElectronico('${d.id}')">
              <i class="fas fa-trash-can"></i>
            </button>
          ` : `
            ${isDraftTx ? `
              <span class="badge badge-orange text-xs" title="Comprobante en Borrador: ${txNum}">
                <i class="fas fa-file-pen mr-1"></i>${txNum || 'Borrador'}
              </span>
              ${canApprove ? `
                <button class="btn btn-primary btn-sm text-[10px] py-0.5 px-1.5 transition ml-1" title="Aprobar comprobante contable y aplicar inventario" onclick="window.approveCdeTx('${d.id}', '${tx?.id}')">
                  <i class="fas fa-check mr-0.5"></i> Aprobar
                </button>
              ` : ''}
            ` : `
              <span class="text-xs text-emerald-600 font-semibold" title="Transacción Aprobada: ${txNum}">
                <i class="fas fa-check-double mr-1"></i>${txNum || 'Listo'}
              </span>
            `}
            ${canReverse ? `
              <button class="btn btn-outline btn-sm text-red-500 hover:bg-red-50 text-[10px] py-0.5 px-1.5 transition ml-1" title="Reversar contabilización" onclick="window.reverseDocContabilization('${d.id}')">
                <i class="fas fa-undo"></i> Reversar
              </button>
            ` : ''}
          `}
        </div>
      </td>
    </tr>
  `;
}

// ──────────────────────────────────────────────────────────
// IMPORTACIÓN & PARSING DE XML
// ──────────────────────────────────────────────────────────

async function handleFilesSelected(files: FileList, c: HTMLElement) {
  if (!files || !files.length) return;

  const progressContainer = document.getElementById('cde-progress-container');
  const progressLabel = document.getElementById('cde-progress-label');
  const progressPercent = document.getElementById('cde-progress-percent');
  const progressBar = document.getElementById('cde-progress-bar');

  progressContainer?.classList.remove('hidden');
  updateProgress(0, 'Iniciando importación...');

  let processedCount = 0;
  let skippedCount = 0;
  let enrichedCount = 0;
  let orphanPdfCount = 0;
  let errorCount = 0;
  const MAX_PDF_BYTES = 20 * 1024 * 1024;

  interface XmlToProcess {
    name: string;
    content: string;
    parsedData: NonNullable<ReturnType<typeof parseDianXml>>;
    pdfName?: string;
    pdfBlob?: Blob;
  }
  interface PdfCandidate {
    name: string;
    blob: Blob;
    used: boolean;
  }

  const getBaseName = (filePath: string) => {
    const fileOnly = filePath.split('/').pop()?.split('\\').pop() || filePath;
    return fileOnly.replace(/\.[^/.]+$/, '');
  };

  const matchPdfsInScope = (xmls: XmlToProcess[], pdfs: PdfCandidate[]) => {
    if (!xmls.length || !pdfs.length) return;
    const tryAttach = (x: XmlToProcess, p: PdfCandidate) => {
      if (p.blob.size > MAX_PDF_BYTES) {
        (window as any).showToast(`El PDF "${p.name}" supera los 20 MB y fue omitido.`, 'warning');
        p.used = true;
        return;
      }
      x.pdfName = p.name.split('/').pop()?.split('\\').pop() || p.name;
      x.pdfBlob = p.blob;
      p.used = true;
    };

    if (xmls.length === 1 && pdfs.length === 1) {
      tryAttach(xmls[0], pdfs[0]);
      return;
    }

    for (const x of xmls) {
      const xmlBase = getBaseName(x.name).toLowerCase();
      let matched = pdfs.find((p) => !p.used && getBaseName(p.name).toLowerCase() === xmlBase);
      if (!matched) {
        const invNum = String(x.parsedData.number || '').trim().toLowerCase();
        const invNumClean = invNum.replace(/[^a-z0-9]/g, '');
        if (invNum.length >= 3) {
          matched = pdfs.find((p) => {
            if (p.used) return false;
            const pdfBase = getBaseName(p.name).toLowerCase();
            return pdfBase.includes(invNum) || (invNumClean.length >= 3 && pdfBase.replace(/[^a-z0-9]/g, '').includes(invNumClean));
          });
        }
      }
      if (matched) tryAttach(x, matched);
    }
  };

  const xmlFilesToProcess: XmlToProcess[] = [];
  const looseXmls: XmlToProcess[] = [];
  const loosePdfs: PdfCandidate[] = [];

  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    const lowerName = f.name.toLowerCase();
    updateProgress(0, `Abriendo ${f.name}...`);

    if (lowerName.endsWith('.zip')) {
      try {
        const zip = await JSZip.loadAsync(f);
        const zipXmls: XmlToProcess[] = [];
        const zipPdfs: PdfCandidate[] = [];
        const entries = Object.keys(zip.files).filter((name) => !zip.files[name].dir);

        for (const name of entries) {
          const entryLower = name.toLowerCase();
          if (entryLower.endsWith('.xml')) {
            const content = await zip.files[name].async('string');
            try {
              const parsedData = parseDianXml(content);
              if (parsedData) zipXmls.push({ name, content, parsedData });
              else errorCount++;
            } catch {
              errorCount++;
            }
          } else if (entryLower.endsWith('.pdf')) {
            const blob = await zip.files[name].async('blob');
            zipPdfs.push({ name, blob: new Blob([blob], { type: 'application/pdf' }), used: false });
          }
        }

        matchPdfsInScope(zipXmls, zipPdfs);
        if (zipXmls.length === 0 && zipPdfs.length > 0) orphanPdfCount += zipPdfs.length;
        xmlFilesToProcess.push(...zipXmls);
      } catch (err: any) {
        console.error(`Error descompresión ZIP ${f.name}:`, err);
        errorCount++;
      }
    } else if (lowerName.endsWith('.xml')) {
      try {
        const content = await readFileAsText(f);
        const parsedData = parseDianXml(content);
        if (parsedData) looseXmls.push({ name: f.name, content, parsedData });
        else errorCount++;
      } catch (err: any) {
        console.error(`Error leyendo XML ${f.name}:`, err);
        errorCount++;
      }
    } else if (lowerName.endsWith('.pdf')) {
      loosePdfs.push({ name: f.name, blob: new Blob([f], { type: 'application/pdf' }), used: false });
    }
  }

  matchPdfsInScope(looseXmls, loosePdfs);
  if (looseXmls.length === 0 && loosePdfs.length > 0) orphanPdfCount += loosePdfs.length;
  xmlFilesToProcess.push(...looseXmls);

  const totalXmls = xmlFilesToProcess.length;
  if (!totalXmls) {
    updateProgress(100, 'Completado');
    const msg = orphanPdfCount > 0
      ? `Se omitieron ${orphanPdfCount} PDF(s) sin XML/CUFE válido.`
      : 'No se encontraron archivos XML válidos para importar';
    (window as any).showToast(msg, 'warning');
    setTimeout(() => progressContainer?.classList.add('hidden'), 2500);
    return;
  }

  const user = (window as any).pb.currentUser;

  for (let i = 0; i < totalXmls; i++) {
    const item = xmlFilesToProcess[i];
    const pct = Math.round((i / totalXmls) * 100);
    updateProgress(pct, `Procesando ${item.name} (${i + 1}/${totalXmls})...`);

    try {
      const parsedData = item.parsedData;

      const existing = await (window as any).pb.list('electronic_documents', {
        filter: `uuid = "${(window as any).pb.escapeFilterValue(parsedData.uuid)}"`,
        perPage: 1
      });

      if (existing.items.length) {
        const existingDoc = existing.items[0];
        const needsPdf = !existingDoc.pdf_file && item.pdfBlob;
        const needsXml = !existingDoc.xml_file && item.content;
        if (needsPdf || needsXml) {
          const enrichForm = new FormData();
          if (needsPdf && item.pdfBlob) {
            const pdfFileName = (item.pdfName || `factura_${parsedData.number || parsedData.uuid.slice(0, 12)}.pdf`).replace(/[^a-zA-Z0-9_\-\.]/g, '_');
            enrichForm.append('pdf_file', item.pdfBlob, pdfFileName);
          }
          if (needsXml) {
            const xmlFileName = (item.name.split('/').pop()?.split('\\').pop() || `factura_${parsedData.number || parsedData.uuid.slice(0, 12)}.xml`).replace(/[^a-zA-Z0-9_\-\.]/g, '_');
            enrichForm.append('xml_file', new Blob([item.content], { type: 'text/xml' }), xmlFileName);
          }
          await (window as any).pb.update('electronic_documents', existingDoc.id, enrichForm);
          if (needsPdf) enrichedCount++;
        }
        skippedCount++;
        continue;
      }

      const docPayload: Partial<ElecDoc> & { supplier_details?: string } = {
        uuid: parsedData.uuid,
        number: parsedData.number,
        document_type: parsedData.documentType,
        status: 'pendiente',
        issue_date: parsedData.issueDate,
        supplier_nit: parsedData.supplierNit,
        supplier_name: parsedData.supplierName,
        customer_nit: parsedData.customerNit,
        customer_name: parsedData.customerName,
        subtotal: parsedData.subtotal,
        tax_amount: parsedData.taxAmount,
        total: parsedData.total,
        processed: false,
        import_date: (window as any).todayStr(),
        user_id: user?.id || '',
        supplier_details: JSON.stringify(parsedData.supplierDetails)
      };

      const formData = new FormData();
      Object.entries(docPayload).forEach(([k, v]) => {
        if (v !== undefined && v !== null) formData.append(k, String(v));
      });
      const xmlFileName = (item.name.split('/').pop()?.split('\\').pop() || `factura_${parsedData.number || parsedData.uuid.slice(0, 12)}.xml`).replace(/[^a-zA-Z0-9_\-\.]/g, '_');
      formData.append('xml_file', new Blob([item.content], { type: 'text/xml' }), xmlFileName);
      if (item.pdfBlob) {
        const pdfFileName = (item.pdfName || `factura_${parsedData.number || parsedData.uuid.slice(0, 12)}.pdf`).replace(/[^a-zA-Z0-9_\-\.]/g, '_');
        formData.append('pdf_file', item.pdfBlob, pdfFileName);
      }

      const docRecord = await (window as any).pb.create('electronic_documents', formData);

      // Auto-encolar CUFE en el servicio de eventos DIAN para disponibilidad inmediata
      if (parsedData.uuid) {
        const baseUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
        fetch(`${baseUrl}/api/radian/import-cufe`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cufe: parsedData.uuid,
            number: parsedData.number,
            supplier_name: parsedData.supplierName,
            supplier_nit: parsedData.supplierNit
          })
        }).catch(() => { });
      }

      for (const line of parsedData.lines) {
        await (window as any).pb.create('electronic_document_items', {
          document_id: docRecord.id,
          code: line.code,
          unspsc_code: line.unspscCode,
          description: line.description,
          qty: line.qty,
          price: line.price,
          subtotal: line.subtotal
        });
      }

      for (const tax of parsedData.taxes) {
        await (window as any).pb.create('electronic_document_taxes', {
          document_id: docRecord.id,
          tax_type: tax.taxType,
          rate: tax.rate,
          base: tax.base,
          amount: tax.amount
        });
      }

      processedCount++;
    } catch (err) {
      console.error(`Error parseando/guardando XML ${item.name}:`, err);
      errorCount++;
    }
  }

  const extraInfo = [
    enrichedCount > 0 ? `PDFs adjuntados a existentes: ${enrichedCount}` : '',
    orphanPdfCount > 0 ? `PDFs sin XML omitidos: ${orphanPdfCount}` : ''
  ].filter(Boolean).join(', ');
  updateProgress(100, `Importación finalizada. Nuevos: ${processedCount}, Omitidos: ${skippedCount}, Errores: ${errorCount}${extraInfo ? ` (${extraInfo})` : ''}`);
  (window as any).showToast(`Importación masiva: ${processedCount} nuevos, ${skippedCount} duplicados${extraInfo ? ` (${extraInfo})` : ''}.`, 'success');

  setTimeout(() => {
    progressContainer?.classList.add('hidden');
    loadCdePage(c);
  }, 3500);

  function updateProgress(percent: number, text: string) {
    if (progressPercent) progressPercent.textContent = `${percent}%`;
    if (progressLabel) progressLabel.textContent = text;
    if (progressBar) progressBar.style.width = `${percent}%`;
  }
}

function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}

function findElement(parent: any, tagName: string): any {
  let el = parent.getElementsByTagName(tagName)[0];
  if (!el) {
    const localName = tagName.split(':').pop() || '';
    el = parent.getElementsByTagName(localName)[0];
    if (!el) {
      el = parent.querySelector(`[localName="${localName}"]`);
    }
  }
  return el;
}

function getElementText(parent: any, tagName: string): string {
  const el = findElement(parent, tagName);
  return el ? el.textContent.trim() : '';
}

function findElementPath(parent: any, tags: string[]): any {
  let curr = parent;
  for (const tag of tags) {
    curr = findElement(curr, tag);
    if (!curr) return null;
  }
  return curr;
}

function getElementPathText(parent: any, tags: string[]): string {
  const el = findElementPath(parent, tags);
  return el ? el.textContent.trim() : '';
}

function consolidateDocTaxes(rawTaxes: any[], docSubtotal = 0, docTaxAmount = 0): any[] {
  if (!rawTaxes || !rawTaxes.length) return [];
  const taxGroupMap: { [key: string]: any[] } = {};
  for (const t of rawTaxes) {
    const type = (t.tax_type || t.taxType || 'iva').toLowerCase();
    const rate = parseFloat(t.rate) || 0;
    const key = `${type}_${rate}`;
    if (!taxGroupMap[key]) taxGroupMap[key] = [];
    taxGroupMap[key].push(t);
  }

  const result: any[] = [];
  for (const key of Object.keys(taxGroupMap)) {
    const groupItems = taxGroupMap[key];
    const headerMatch = groupItems.find((x: any) =>
      (Math.abs(parseFloat(x.amount || 0) - docTaxAmount) < 0.05 && parseFloat(x.amount || 0) > 0) ||
      (Math.abs(parseFloat(x.base || 0) - docSubtotal) < 0.05 && parseFloat(x.base || 0) > 0)
    );
    if (headerMatch && groupItems.length > 1) {
      result.push({
        id: headerMatch.id,
        tax_type: (headerMatch.tax_type || headerMatch.taxType || 'iva').toLowerCase(),
        taxType: (headerMatch.tax_type || headerMatch.taxType || 'iva').toLowerCase(),
        rate: parseFloat(headerMatch.rate) || 0,
        base: parseFloat(headerMatch.base) || docSubtotal,
        amount: parseFloat(headerMatch.amount) || docTaxAmount
      });
    } else {
      const first = groupItems[0];
      const allIdentical = groupItems.length > 1 && groupItems.every((x: any) =>
        Math.abs(parseFloat(x.base || 0) - parseFloat(first.base || 0)) < 0.01 &&
        Math.abs(parseFloat(x.amount || 0) - parseFloat(first.amount || 0)) < 0.01
      );

      let totalBase = 0;
      let totalAmount = 0;
      if (allIdentical && (Math.abs(parseFloat(first.amount || 0) - docTaxAmount) < 0.05 || Math.abs(parseFloat(first.base || 0) - docSubtotal) < 0.05)) {
        totalBase = parseFloat(first.base) || 0;
        totalAmount = parseFloat(first.amount) || 0;
      } else {
        totalBase = groupItems.reduce((acc: number, cur: any) => acc + (parseFloat(cur.base) || 0), 0);
        totalAmount = groupItems.reduce((acc: number, cur: any) => acc + (parseFloat(cur.amount) || 0), 0);
      }

      result.push({
        id: first.id,
        tax_type: (first.tax_type || first.taxType || 'iva').toLowerCase(),
        taxType: (first.tax_type || first.taxType || 'iva').toLowerCase(),
        rate: parseFloat(first.rate) || 0,
        base: Math.round(totalBase * 100) / 100,
        amount: Math.round(totalAmount * 100) / 100
      });
    }
  }
  return result;
}

function parseDianXml(xmlText: string) {
  const parser = new DOMParser();
  let xmlDoc = parser.parseFromString(xmlText, 'text/xml');

  if (xmlDoc.getElementsByTagName('parsererror').length) {
    throw new Error('El archivo XML no tiene un formato válido.');
  }

  let root = xmlDoc.documentElement;

  if (root.localName === 'AttachedDocument' || root.tagName.endsWith('AttachedDocument')) {
    const descEl = xmlDoc.getElementsByTagName('cbc:Description')[0] || xmlDoc.getElementsByTagName('Description')[0];
    if (descEl && descEl.textContent) {
      const innerText = descEl.textContent.trim();
      const innerParser = new DOMParser();
      xmlDoc = innerParser.parseFromString(innerText, 'text/xml');
      root = xmlDoc.documentElement;
    }
  }

  const rootName = root.localName || root.tagName.split(':').pop() || '';

  const validTypes = ['Invoice', 'CreditNote', 'DebitNote'];
  if (!validTypes.includes(rootName)) {
    throw new Error(`Tipo de documento XML no soportado: ${rootName}`);
  }

  const uuid = getElementText(xmlDoc, 'cbc:UUID') || getElementText(xmlDoc, 'UUID');
  const number = getElementText(xmlDoc, 'cbc:ID') || getElementText(xmlDoc, 'ID');
  const issueDate = getElementText(xmlDoc, 'cbc:IssueDate') || getElementText(xmlDoc, 'IssueDate');

  if (!uuid || !number) {
    throw new Error('No se pudo extraer el CUFE o el número del documento.');
  }

  let supplierNIT = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PartyTaxScheme', 'cbc:CompanyID']);
  if (!supplierNIT) {
    supplierNIT = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PartyIdentification', 'cbc:ID']);
  }

  let supplierName = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PartyLegalEntity', 'cbc:RegistrationName']);
  if (!supplierName) {
    supplierName = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PartyName', 'cbc:Name']);
  }
  if (!supplierName) {
    supplierName = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PartyLegalEntity', 'cbc:Name']);
  }

  const supplierContactEmail = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:Contact', 'cbc:ElectronicMail']);
  const supplierContactPhone = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:Contact', 'cbc:Telephone']);

  let addressLine = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PhysicalLocation', 'cac:Address', 'cac:AddressLine', 'cbc:Line']);
  if (!addressLine) {
    addressLine = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:RegistrationAddress', 'cac:AddressLine', 'cbc:Line']);
  }
  let cityName = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PhysicalLocation', 'cac:Address', 'cbc:CityName']);
  if (!cityName) {
    cityName = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:RegistrationAddress', 'cbc:CityName']);
  }
  let deptSubentity = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PhysicalLocation', 'cac:Address', 'cbc:CountrySubentity']);
  if (!deptSubentity) {
    deptSubentity = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:RegistrationAddress', 'cbc:CountrySubentity']);
  }
  let countryCode = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PhysicalLocation', 'cac:Address', 'cac:Country', 'cbc:IdentificationCode']);
  if (!countryCode) {
    countryCode = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:RegistrationAddress', 'cac:Country', 'cbc:IdentificationCode']) || 'CO';
  }

  const taxLevelCode = getElementPathText(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PartyTaxScheme', 'cbc:TaxLevelCode']);
  let taxRegime = 'COMUN';
  if (taxLevelCode) {
    if (taxLevelCode.includes('O-13')) {
      taxRegime = 'GRAN_CONTR';
    } else if (taxLevelCode.includes('O-48') || taxLevelCode.includes('R-99')) {
      taxRegime = 'NO_RESP';
    } else if (taxLevelCode.includes('O-49')) {
      taxRegime = 'SIMPLIFICADO';
    }
  }

  const supplierIdEl = findElementPath(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PartyTaxScheme', 'cbc:CompanyID']) ||
    findElementPath(xmlDoc, ['cac:AccountingSupplierParty', 'cac:Party', 'cac:PartyIdentification', 'cbc:ID']);
  const dv = supplierIdEl ? supplierIdEl.getAttribute('schemeID') || '' : '';

  let customerNIT = getElementPathText(xmlDoc, ['cac:AccountingCustomerParty', 'cac:Party', 'cac:PartyTaxScheme', 'cbc:CompanyID']);
  if (!customerNIT) {
    customerNIT = getElementPathText(xmlDoc, ['cac:AccountingCustomerParty', 'cac:Party', 'cac:PartyIdentification', 'cbc:ID']);
  }

  let customerName = getElementPathText(xmlDoc, ['cac:AccountingCustomerParty', 'cac:Party', 'cac:PartyLegalEntity', 'cbc:RegistrationName']);
  if (!customerName) {
    customerName = getElementPathText(xmlDoc, ['cac:AccountingCustomerParty', 'cac:Party', 'cac:PartyName', 'cbc:Name']);
  }

  const subtotal = parseFloat(getElementPathText(xmlDoc, ['cac:LegalMonetaryTotal', 'cbc:LineExtensionAmount'])) || 0;
  const taxAmount = parseFloat(getElementText(xmlDoc, 'cbc:TaxAmount')) || 0;
  let total = parseFloat(getElementPathText(xmlDoc, ['cac:LegalMonetaryTotal', 'cbc:PayableAmount'])) || 0;
  if (!total) {
    total = parseFloat(getElementPathText(xmlDoc, ['cac:LegalMonetaryTotal', 'cbc:TaxInclusiveAmount'])) || 0;
  }

  let documentType = 'invoice_purchase';
  if (rootName === 'CreditNote') {
    documentType = 'credit_note';
  } else if (rootName === 'DebitNote') {
    documentType = 'debit_note';
  }

  const lines: any[] = [];
  const lineTagName = rootName === 'Invoice' ? 'cac:InvoiceLine' : (rootName === 'CreditNote' ? 'cac:CreditNoteLine' : 'cac:DebitNoteLine');
  const xmlLines = xmlDoc.getElementsByTagName(lineTagName);

  for (let i = 0; i < xmlLines.length; i++) {
    const xLine = xmlLines[i];
    const lineId = getElementText(xLine, 'cbc:ID');
    const description = getElementPathText(xLine, ['cac:Item', 'cbc:Description']);
    const code = getElementPathText(xLine, ['cac:Item', 'cac:SellersItemIdentification', 'cbc:ID']);
    const unspscCode = getElementPathText(xLine, ['cac:Item', 'cac:StandardItemIdentification', 'cbc:ID']);

    let qtyEl = xLine.getElementsByTagName('cbc:InvoicedQuantity')[0] || xLine.getElementsByTagName('cbc:CreditedQuantity')[0] || xLine.getElementsByTagName('cbc:DebitedQuantity')[0];
    if (!qtyEl) {
      qtyEl = xLine.querySelector('*[tagName*="Quantity"]');
    }
    const qty = parseFloat(qtyEl?.textContent || '0') || 0;

    const lineSubtotal = parseFloat(getElementText(xLine, 'cbc:LineExtensionAmount')) || 0;
    const price = parseFloat(getElementPathText(xLine, ['cac:Price', 'cbc:PriceAmount'])) || lineSubtotal / (qty || 1);

    lines.push({
      code: code || lineId,
      unspscCode,
      description,
      qty,
      price,
      subtotal: lineSubtotal
    });
  }

  const rawTaxes: any[] = [];
  const docTaxTotals = xmlDoc.getElementsByTagName('cac:TaxTotal');
  for (let i = 0; i < docTaxTotals.length; i++) {
    const dtt = docTaxTotals[i];
    if (dtt.parentNode !== root) continue;

    const subtotals = dtt.getElementsByTagName('cac:TaxSubtotal');
    for (let j = 0; j < subtotals.length; j++) {
      const sub = subtotals[j];
      const code = getElementPathText(sub, ['cac:TaxCategory', 'cac:TaxScheme', 'cbc:ID']);
      const rate = parseFloat(getElementPathText(sub, ['cac:TaxCategory', 'cbc:Percent'])) || 0;
      const base = parseFloat(getElementText(sub, 'cbc:TaxableAmount')) || 0;
      const amount = parseFloat(getElementText(sub, 'cbc:TaxAmount')) || 0;

      let taxType = 'iva';
      if (code === '02') taxType = 'ica';
      else if (code === '03' || code === '04') taxType = 'inc';

      rawTaxes.push({ taxType, rate, base, amount });
    }
  }

  const taxes = consolidateDocTaxes(rawTaxes, subtotal, taxAmount);

  return {
    uuid,
    number,
    documentType,
    issueDate,
    supplierNit: supplierNIT.replace(/[^0-9\-]/g, ''),
    supplierName: supplierName || 'Proveedor Desconocido',
    customerNit: customerNIT.replace(/[^0-9\-]/g, ''),
    customerName: customerName || 'Adquirente',
    subtotal,
    taxAmount,
    total,
    lines,
    taxes,
    supplierDetails: {
      email: supplierContactEmail || '',
      phone: supplierContactPhone || '',
      address: addressLine || '',
      city: cityName || '',
      department: deptSubentity || '',
      country: countryCode || '',
      dv: dv || '',
      tax_regime: taxRegime,
      person_type: (supplierNIT.replace(/[^0-9]/g, '').length >= 9 && (supplierNIT.startsWith('8') || supplierNIT.startsWith('9'))) ? 'JURIDICA' : 'NATURAL'
    }
  };
}

// ──────────────────────────────────────────────────────────
// OPERACIONES DE ELIMINACIÓN
// ──────────────────────────────────────────────────────────

async function deleteDocElectronico(id: string) {
  try {
    const d = await (window as any).pb.get('electronic_documents', id);
    if (d.status === 'contabilizado') {
      return (window as any).showToast('No se puede eliminar un documento que ya fue contabilizado. Reversa la contabilización primero.', 'warning');
    }

    if (!confirm(`¿Estás seguro de eliminar el documento ${d.number} (${d.supplier_name})? Esta acción borrará el registro del grid.`)) {
      return;
    }

    const [items, taxes] = await Promise.all([
      (window as any).pb.listAll('electronic_document_items', { filter: `document_id = "${id}"` }),
      (window as any).pb.listAll('electronic_document_taxes', { filter: `document_id = "${id}"` })
    ]);

    for (const item of items) {
      await (window as any).pb.delete('electronic_document_items', item.id).catch(() => { });
    }
    for (const tax of taxes) {
      await (window as any).pb.delete('electronic_document_taxes', tax.id).catch(() => { });
    }

    await (window as any).pb.delete('electronic_documents', id);

    (window as any).showToast('Documento electrónico eliminado correctamente', 'success');

    renderDocumentosElectronicos();
  } catch (err: any) {
    (window as any).showToast(`Error al eliminar documento: ${err.message}`, 'error');
  }
}

// ──────────────────────────────────────────────────────────
// MODALES: VER DETALLE & HOMOLOGACIÓN AVANZADA CON AUTOCOMPLETES NAVEGABLES
// ──────────────────────────────────────────────────────────

async function viewDocXmlDetails(id: string) {
  try {
    const d = await (window as any).pb.get('electronic_documents', id);
    const items = await (window as any).pb.listAll('electronic_document_items', { filter: `document_id = "${id}"` });
    const rawTaxes = await (window as any).pb.listAll('electronic_document_taxes', { filter: `document_id = "${id}"` });
    const taxes = consolidateDocTaxes(rawTaxes, d.subtotal, d.tax_amount);

    const htmlBody = `
      <div class="space-y-4">
        <div class="grid grid-cols-2 gap-2 text-xs border-b pb-3">
          <div><strong>CUFE/CUDE:</strong> <span class="font-mono break-all text-[11px]">${d.uuid}</span></div>
          <div><strong>Número:</strong> <span class="font-mono font-bold text-slate-800">${d.number}</span></div>
          <div><strong>Emisor (Proveedor):</strong> ${d.supplier_name} (NIT: ${d.supplier_nit})</div>
          <div><strong>Receptor:</strong> ${d.customer_name} (NIT: ${d.customer_nit})</div>
          <div><strong>Fecha Emisión:</strong> ${d.issue_date}</div>
          <div><strong>Importado:</strong> ${d.import_date}</div>
        </div>

        <div class="font-semibold text-xs text-slate-700">Ítems del XML (${items.length}):</div>
        <div class="border rounded-lg overflow-hidden max-h-56 overflow-y-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 border-b sticky top-0">
              <tr>
                <th class="p-2">Cód. / Ref. XML</th>
                <th class="p-2">Descripción</th>
                <th class="p-2 text-right">Cant.</th>
                <th class="p-2 text-right">Precio Unit.</th>
                <th class="p-2 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${items.map((it: any) => `
                <tr class="border-b hover:bg-slate-50">
                  <td class="p-2 font-mono text-[11px] text-slate-600">${(window as any).esc(it.code || 'N/A')}</td>
                  <td class="p-2">
                    ${(window as any).esc(it.description)}
                    ${it.unspsc_code ? `<span class="text-[9px] text-gray-400 block">UNSPSC: ${it.unspsc_code}</span>` : ''}
                  </td>
                  <td class="p-2 text-right font-mono">${(window as any).fmtN(it.qty)}</td>
                  <td class="p-2 text-right font-mono">${(window as any).fmt(it.price)}</td>
                  <td class="p-2 text-right font-mono font-bold">${(window as any).fmt(it.subtotal)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="grid grid-cols-2 gap-4 pt-2">
          <div>
            <div class="font-semibold text-xs text-slate-700 mb-1">Impuestos declarados:</div>
            <div class="border rounded-lg p-2 text-xs space-y-1 bg-slate-50">
              ${taxes.length ? taxes.map((t: any) => `
                <div class="flex justify-between font-mono">
                  <span>${t.tax_type.toUpperCase()} (${t.rate}%)</span>
                  <span>Base: ${(window as any).fmt(t.base)} | Imp: ${(window as any).fmt(t.amount)}</span>
                </div>
              `).join('') : '<div class="text-gray-400 text-center">Exento de impuestos</div>'}
            </div>
          </div>
          <div class="flex flex-col justify-end items-end space-y-1 text-xs">
            <div>Subtotal: <span class="font-mono font-semibold">${(window as any).fmt(d.subtotal)}</span></div>
            <div>Impuestos: <span class="font-mono font-semibold">${(window as any).fmt(d.tax_amount)}</span></div>
            <div class="text-sm font-bold" style="color: #7C3AED;">Total: <span class="font-mono">${(window as any).fmt(d.total)}</span></div>
          </div>
        </div>
      </div>
    `;

    (window as any).openModal('Detalles de XML Factura Electrónica', htmlBody, `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>`, true);
  } catch (err: any) {
    (window as any).showToast(err.message, 'error');
  }
}

async function findThirdPartyByNit(rawNit: string) {
  if (!rawNit) return null;
  const nitStr = String(rawNit).trim();
  const cleanBase = nitStr.split('-')[0].replace(/[^0-9a-zA-Z]/g, '');
  const cleanDigits = nitStr.replace(/[^0-9a-zA-Z]/g, '');

  try {
    let res = await (window as any).pb.list('third_parties', {
      filter: `doc_number = "${nitStr}" || doc_number = "${cleanBase}" || doc_number = "${cleanDigits}"`,
      perPage: 1
    }).catch(() => ({ items: [] }));
    if (res.items && res.items.length) return res.items[0];

    if (cleanBase) {
      const all = await (window as any).pb.listAll('third_parties', {
        filter: `doc_number ~ "${cleanBase}"`
      }).catch(() => []);
      if (all && all.length) {
        const match = all.find((t: any) => {
          const tNum = (t.doc_number || '').replace(/[^0-9a-zA-Z]/g, '');
          return tNum === cleanBase || tNum === cleanDigits || tNum.includes(cleanBase);
        });
        if (match) return match;
      }
    }
  } catch (err) {
    console.warn('[findThirdPartyByNit] Error al buscar tercero:', err);
  }
  return null;
}

async function openDocHomologationModal(id: string) {
  try {
    const d = await (window as any).pb.get('electronic_documents', id);
    const items = await (window as any).pb.listAll('electronic_document_items', { filter: `document_id = "${id}"` });
    const rawTaxes = await (window as any).pb.listAll('electronic_document_taxes', { filter: `document_id = "${id}"` });
    const taxes = consolidateDocTaxes(rawTaxes, d.subtotal, d.tax_amount);

    const NitLimpio = d.supplier_nit.split('-')[0].trim();
    let thirdParty = await findThirdPartyByNit(d.supplier_nit);

    const rules = await (window as any).pb.listAll('homologation_rules');
    const supplierRule = rules.find((r: any) => r.rule_type === 'supplier' && (r.key_value === d.supplier_nit || r.key_value === NitLimpio));

    // Preferencia de auto-homologación para este proveedor (recuerda si el usuario la desactivó)
    const prefKey = `OPT_AUTORULES_${NitLimpio}`;
    const prefRule = rules.find((r: any) => r.rule_type === 'keyword' && r.key_value === prefKey);
    const isRememberEnabledForSupplier = prefRule ? prefRule.account_code !== 'disabled' : true;

    const [allAccounts, txTypes, productsList, treasuryAccounts] = await Promise.all([
      (window as any).API.getAccounts(true),
      (window as any).pb.listAll('transaction_types', { filter: 'active=true' }),
      (window as any).pb.listAll('products', { filter: 'active=true', sort: 'name' }),
      (window as any).pb.listAll('bank_accounts', { filter: 'active=true', sort: 'name', expand: 'account_id' }).catch(() => [])
    ]);

    const paymentAccounts = allAccounts.filter((ac: any) =>
      ac.active !== false &&
      (ac.code.startsWith('1105') || ac.code.startsWith('1110') || ac.code.startsWith('1120'))
    ).sort((a: any, b: any) => a.code.localeCompare(b.code));

    const payableAccounts = allAccounts.filter((ac: any) =>
      ac.active !== false &&
      (ac.code.startsWith('22') || ac.code.startsWith('23'))
    ).sort((a: any, b: any) => a.code.localeCompare(b.code));

    const defPayableCode = await (window as any).API.getSetting('cde_default_payable_account').catch(() => '') || '220501';

    const calcSuggestedDueDate = (issueDateStr: string, days = 30) => {
      try {
        const dt = new Date((issueDateStr || (window as any).todayStr()) + 'T12:00:00');
        dt.setDate(dt.getDate() + days);
        return (window as any).getColombiaDateStr(dt);
      } catch {
        return issueDateStr || (window as any).todayStr();
      }
    };
    const suggestedDueDate = calcSuggestedDueDate(d.issue_date || d.date, 30);

    const defExpense = await (window as any).API.getSetting('cde_default_expense_account').catch(() => '') || '519530';
    const defInvAccount = await (window as any).API.getSetting('cde_default_inventory_account').catch(() => '') || '143501';
    const defaultExpenseCode = supplierRule?.account_code || defExpense;
    const isConsolidated = await (window as any).API.getSetting('cde_consolidate_accounting').catch(() => '') === 'true';

    const isThirdPartyExists = !!thirdParty;

    // Perfil Fiscal del Tercero para Retenciones
    const taxRegime = thirdParty?.tax_regime || 'COMUN';
    const isAutoRetenedor = taxRegime === 'AUTORRETENEDOR' || taxRegime === 'REGIMEN_SIMPLE';
    const isGranContribuyente = taxRegime === 'GRAN_CONTR';

    let defRentaConcept = 'COMPRAS_DECL';
    let suggestedReteRentaRate = 2.5;
    let shouldApplyRenta = true;
    if (isAutoRetenedor) {
      suggestedReteRentaRate = 0;
      shouldApplyRenta = false;
    } else if (thirdParty?.person_type === 'NATURAL') {
      defRentaConcept = 'COMPRAS_NODECL';
      suggestedReteRentaRate = 3.5;
    }

    // Detección de la condición tributaria de la Empresa Receptora (Adquirente en GRAVY)
    const companyTpId = await (window as any).API.getSetting('company_third_party_id').catch(() => '');
    let companyThirdParty: any = null;
    if (companyTpId) {
      companyThirdParty = await (window as any).pb.get('third_parties', companyTpId).catch(() => null);
    }
    if (!companyThirdParty) {
      const compNit = d.customer_nit || await (window as any).API.getSetting('company_nit').catch(() => '');
      if (compNit) {
        companyThirdParty = await findThirdPartyByNit(compNit);
      }
    }

    const companyRegime = (companyThirdParty?.tax_regime || '').toUpperCase();
    let companyRespList: string[] = [];
    if (companyThirdParty?.resp) {
      try {
        companyRespList = typeof companyThirdParty.resp === 'string' ? JSON.parse(companyThirdParty.resp) : companyThirdParty.resp;
      } catch { }
    }
    const isCompanyNoRespIva = companyRegime === 'NO_RESP' ||
      companyRegime === 'SIMPLIFICADO' ||
      companyRespList.includes('49') ||
      companyRespList.includes('53') ||
      companyThirdParty?.tax_regime === 'NO_RESP';
    const defaultIvaTreatment = isCompanyNoRespIva ? 'MAYOR_COSTO' : 'DESCONTABLE';

    // Preselección estricta y correcta del Tipo de Comprobante Contable (Serie ERP)
    const findBestTxType = (docType: string) => {
      if (docType === 'invoice_purchase') {
        let found = txTypes.find((t: any) => t.prefix === 'FC');
        if (found) return found.id;
        found = txTypes.find((t: any) => t.prefix?.startsWith('FC') && !t.prefix.includes('NC') && !t.prefix.includes('ND'));
        if (found) return found.id;
        found = txTypes.find((t: any) => t.name?.toLowerCase().includes('factura de compra'));
        if (found) return found.id;
        found = txTypes.find((t: any) => {
          const n = (t.name || '').toLowerCase();
          const p = (t.prefix || '').toUpperCase();
          return n.includes('compra') && !n.includes('crédito') && !n.includes('credito') &&
            !n.includes('débito') && !n.includes('debito') && !n.includes('devolución') &&
            !n.includes('devolucion') && !p.startsWith('NC') && !p.startsWith('ND');
        });
        if (found) return found.id;
      } else if (docType === 'credit_note') {
        let found = txTypes.find((t: any) => t.prefix === 'NCFC' || t.prefix === 'NCC');
        if (found) return found.id;
        found = txTypes.find((t: any) => (t.prefix?.startsWith('NC') || t.name?.toLowerCase().includes('crédito') || t.name?.toLowerCase().includes('credito')) && (t.name?.toLowerCase().includes('compra') || t.name?.toLowerCase().includes('devolución')));
        if (found) return found.id;
        found = txTypes.find((t: any) => t.prefix?.startsWith('NC'));
        if (found) return found.id;
      } else if (docType === 'debit_note') {
        let found = txTypes.find((t: any) => t.prefix === 'NDFC' || t.prefix === 'NDC');
        if (found) return found.id;
        found = txTypes.find((t: any) => t.prefix?.startsWith('ND'));
        if (found) return found.id;
      } else if (docType === 'support_document') {
        let found = txTypes.find((t: any) => t.prefix === 'DS');
        if (found) return found.id;
        found = txTypes.find((t: any) => t.name?.toLowerCase().includes('soporte'));
        if (found) return found.id;
      }
      return txTypes[0]?.id || '';
    };

    const initialTxTypeId = findBestTxType(d.document_type || 'invoice_purchase');

    const isPurchaseDoc = d.document_type === 'invoice_purchase' || d.document_type === 'credit_note';

    const resolveInitialAccount = (it: any) => {
      if (it.unspsc_code) {
        const rUnspsc = rules.find((r: any) => r.rule_type === 'unspsc' && r.key_value === it.unspsc_code);
        if (rUnspsc) return rUnspsc.account_code;
      }
      if (it.code) {
        const cleanCode = String(it.code).trim();
        const rExpItem = rules.find((r: any) => r.rule_type === 'keyword' && (r.key_value === `EXP_${NitLimpio}_${cleanCode}` || r.key_value === `EXP_${d.supplier_nit}_${cleanCode}`));
        if (rExpItem) return rExpItem.account_code;
      }
      const rKeyword = rules.find((r: any) => r.rule_type === 'keyword' && !r.key_value.startsWith('OPT_') && !r.key_value.startsWith('SKU_') && !r.key_value.startsWith('INVACC_') && !r.key_value.startsWith('EXP_') && it.description?.toLowerCase().includes(r.key_value.toLowerCase()));
      if (rKeyword) return rKeyword.account_code;
      return defaultExpenseCode;
    };

    const resolveInitialProductMatch = (it: any) => {
      const cleanCode = it.code ? String(it.code).trim() : '';
      if (cleanCode) {
        const skuKey = `SKU_${NitLimpio}_${cleanCode}`;
        const ruleKey = `${NitLimpio}_${cleanCode}`;
        const oldRuleKey = `${d.supplier_nit}_${cleanCode}`;
        const ruleMatch = rules.find((r: any) => r.rule_type === 'keyword' && (r.key_value === skuKey || r.key_value === ruleKey || r.key_value === oldRuleKey));
        if (ruleMatch && ruleMatch.account_code) {
          const foundByRule = productsList.find((p: any) => p.code.toLowerCase() === ruleMatch.account_code.toLowerCase());
          if (foundByRule) return foundByRule;
        }

        const exactCode = productsList.find((p: any) => p.code.toLowerCase() === cleanCode.toLowerCase());
        if (exactCode) return exactCode;
      }

      return null;
    };

    const resolveInitialInventoryAccount = (it: any, matchedProd: any) => {
      if (matchedProd && matchedProd.inventory_account_id) {
        const accFromProd = allAccounts.find((a: any) => a.id === matchedProd.inventory_account_id);
        if (accFromProd) return accFromProd.code;
      }
      const cleanCode = it.code ? String(it.code).trim() : '';
      if (cleanCode) {
        const invAccRuleKey = `INVACC_${NitLimpio}_${cleanCode}`;
        const ruleMatch = rules.find((r: any) => r.rule_type === 'keyword' && (r.key_value === invAccRuleKey || r.key_value === `INVACC_${d.supplier_nit}_${cleanCode}`));
        if (ruleMatch && ruleMatch.account_code) return ruleMatch.account_code;
      }
      return defInvAccount;
    };

    const htmlBody = `
      <div class="space-y-4 text-xs">
        <!-- Encabezado Proveedor -->
        <div class="bg-slate-50 border rounded-xl p-3 grid grid-cols-2 md:grid-cols-4 gap-2">
          <div><span class="text-slate-400 block text-[10px]">PROVEEDOR</span> <strong>${(window as any).esc(d.supplier_name)}</strong> (NIT: ${(window as any).esc(d.supplier_nit)})</div>
          <div><span class="text-slate-400 block text-[10px]">DOCUMENTO NRO</span> <strong class="font-mono">${(window as any).esc(d.number)}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">FECHA EMISIÓN</span> ${d.issue_date}</div>
          <div><span class="text-slate-400 block text-[10px]">VALOR TOTAL</span> <strong class="text-sm font-mono" style="color: #7C3AED;">${(window as any).fmt(d.total)}</strong></div>
        </div>

        ${d.radian_031_status === 'sent' ? `
          <div class="p-3 rounded-xl border bg-rose-50 border-rose-200 text-rose-900 flex items-start gap-2.5">
            <i class="fas fa-triangle-exclamation text-rose-600 mt-0.5 text-base"></i>
            <div>
              <div class="font-bold text-xs">Aviso DIAN / Fiscal: Factura Reclamada Formalmente (Evento 031)</div>
              <div class="text-[11px] text-rose-700 mt-0.5 leading-relaxed">
                Esta factura tiene un Reclamo registrado ante la DIAN (Causal ${d.radian_031_claim_code || '01'}: ${(window as any).esc(d.radian_031_notes || 'Reclamada')}).
                Como líder contable, puedes continuar con la homologación si requiere registro contable interno bajo tu criterio.
              </div>
            </div>
          </div>
        ` : ''}

        <!-- Alerta de Tercero y Perfil Fiscal -->
        <div id="cde-thirdparty-warning" class="p-3 rounded-xl border flex items-center justify-between ${isThirdPartyExists ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-amber-50 border-amber-200 text-amber-800'}">
          <div>
            <i class="fas ${isThirdPartyExists ? 'fa-circle-check' : 'fa-circle-exclamation'} mr-2"></i>
            <span>
              ${isThirdPartyExists ? `
                Tercero: <strong>${(window as any).esc(thirdParty.name)}</strong> | Régimen: <span class="badge ${isAutoRetenedor ? 'badge-blue' : 'badge-gray'} uppercase">${taxRegime}</span>
                ${isAutoRetenedor ? `<strong class="ml-1 text-indigo-700">(Exento ReteFuente)</strong>` : ''}
              ` : `El proveedor <strong>${(window as any).esc(d.supplier_name)}</strong> no está registrado en GRAVY.`}
            </span>
          </div>
          ${!isThirdPartyExists ? `
            <button class="btn btn-secondary btn-sm text-xs py-1 px-3" id="btn-cde-create-tp">
              <i class="fas fa-user-plus mr-1"></i> Registrar Tercero Automático
            </button>
          ` : ''}
        </div>

        <!-- Resumen de Impuestos Declarados en el XML (Múltiples Tarifas IVA 5%, 19%, etc.) -->
        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200">
          <div class="font-bold text-slate-700 mb-1 flex items-center justify-between">
            <span><i class="fas fa-percent mr-1 text-indigo-600"></i> Tarifas de Impuestos Declaradas en XML</span>
            <span class="font-mono text-slate-500">Subtotal: ${(window as any).fmt(d.subtotal)} | IVA Total: ${(window as any).fmt(d.tax_amount)}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
            ${taxes.length ? taxes.map((t: any) => `
              <div class="bg-white p-2 rounded-lg border flex justify-between items-center text-xs font-mono">
                <span class="font-bold text-indigo-900">${t.tax_type.toUpperCase()} (${t.rate}%)</span>
                <span>Base: ${(window as any).fmt(t.base)} <br><strong>Imp: ${(window as any).fmt(t.amount)}</strong></span>
              </div>
            `).join('') : '<div class="text-slate-400 text-xs italic">Sin impuestos declarados (0% Exento)</div>'}
          </div>
        </div>

        <!-- Tratamiento Contable del IVA (Mayor Valor del Costo vs Descontable - Art. 488/490 E.T.) -->
        <div class="bg-indigo-50/50 border border-indigo-200 p-3 rounded-xl space-y-2">
          <div class="flex items-center justify-between font-bold text-indigo-950 text-xs">
            <span class="flex items-center gap-1.5">
              <i class="fas fa-balance-scale text-indigo-600"></i>
              <span>Tratamiento Contable del IVA en la Compra (NIIF / Estatuto Tributario / Exógena)</span>
            </span>
            <span class="text-[10px] text-indigo-700 font-semibold px-2 py-0.5 rounded-full ${isCompanyNoRespIva ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-900 border border-emerald-300'}">
              ${isCompanyNoRespIva ? '⚠️ Empresa Receptora: No Responsable de IVA' : '✓ Empresa Receptora: Responsable de IVA'}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-center pt-1">
            <div>
              <label class="block text-[11px] font-semibold text-slate-700 mb-1">Destino Contable del IVA</label>
              <select id="cde-iva-treatment" class="form-input w-full font-bold text-xs" style="border-color:#818CF8;">
                <option value="MAYOR_COSTO" ${defaultIvaTreatment === 'MAYOR_COSTO' ? 'selected' : ''}>
                  📦 IVA Mayor Valor del Costo / Gasto (Art. 488 E.T.)
                </option>
                <option value="DESCONTABLE" ${defaultIvaTreatment === 'DESCONTABLE' ? 'selected' : ''}>
                  📊 IVA Descontable en Compras (Cuenta PUC 2408)
                </option>
              </select>
            </div>

            <div id="cde-iva-treatment-info" class="text-[11px] p-2.5 rounded-lg border ${defaultIvaTreatment === 'MAYOR_COSTO' ? 'bg-amber-50/80 border-amber-200 text-amber-900' : 'bg-indigo-50/80 border-indigo-200 text-indigo-950'} leading-tight">
              ${defaultIvaTreatment === 'MAYOR_COSTO' ? `
                <i class="fas fa-info-circle mr-1 text-amber-600"></i>
                <strong>Mayor Valor del Costo/Gasto:</strong> El IVA (${(window as any).fmt(d.tax_amount)}) se acumulará directamente a las cuentas de inventario o gasto del comprobante. No se debitará saldo a la cuenta 2408.
              ` : `
                <i class="fas fa-info-circle mr-1 text-indigo-600"></i>
                <strong>IVA Descontable:</strong> El IVA (${(window as any).fmt(d.tax_amount)}) se causará a la cuenta PUC 2408 para deducción en la declaración bimestral/cuatrimestral de IVA ante la DIAN.
              `}
            </div>
          </div>
        </div>

        <!-- Selección Tipo de Documento ERP & Tipo de Transacción -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border">
          <div>
            <label class="block font-bold text-slate-700 mb-1">1. Clasificación del Documento</label>
            <select id="cde-doc-type-select" class="form-input w-full">
              <option value="invoice_purchase" ${d.document_type === 'invoice_purchase' ? 'selected' : ''}>Factura de Compra / Servicios</option>
              <option value="credit_note" ${d.document_type === 'credit_note' ? 'selected' : ''}>Nota Crédito de Proveedor</option>
              <option value="debit_note" ${d.document_type === 'debit_note' ? 'selected' : ''}>Nota Débito de Proveedor</option>
              <option value="support_document" ${d.document_type === 'support_document' ? 'selected' : ''}>Documento Soporte Electrónico</option>
            </select>
          </div>

          <div>
            <label class="block font-bold text-slate-700 mb-1">2. Tipo de Comprobante Contable (Serie ERP)</label>
            <select id="cde-tx-type-id" class="form-input w-full">
              ${txTypes.map((t: any) => `
                <option value="${t.id}" ${t.id === initialTxTypeId ? 'selected' : ''}>[${t.prefix}] ${t.name}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <!-- Selección de Forma de Pago: Contado vs Crédito y Medios de Pago / Cruce -->
        <div class="bg-indigo-50/40 border border-indigo-200 p-3 rounded-xl space-y-3">
          <div class="font-bold text-indigo-900 flex items-center justify-between text-xs">
            <span><i class="fas fa-wallet mr-1 text-indigo-600"></i> Forma y Medio de Pago de la Transacción</span>
            <span class="text-[10px] text-indigo-600 font-normal">Contado o Crédito Comercial</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Forma de Pago</label>
              <select id="cde-payment-form" class="form-input w-full font-bold text-xs">
                <option value="CREDITO" ${(d.payment_form === '2' || d.payment_method === 'CREDITO') ? 'selected' : ''}>💳 A Crédito (Cuentas por Pagar CxP)</option>
                <option value="CONTADO" ${(d.payment_form === '1' || (d.payment_form !== '2' && d.payment_method !== 'CREDITO')) ? 'selected' : ''}>💵 De Contado (Pago Inmediato)</option>
              </select>
            </div>

            <!-- Modo CONTADO: Selección de Cuentas y Métodos Registrados en Tesorería -->
            <div id="cde-panel-contado" class="${(d.payment_form === '1' || (d.payment_form !== '2' && d.payment_method !== 'CREDITO')) ? '' : 'hidden'}">
              <label class="block font-semibold mb-1 text-slate-700">Cuenta y Método de Pago (Módulo de Tesorería)</label>
              <select id="cde-payment-account-id" class="form-input w-full font-mono text-xs font-semibold">
                ${treasuryAccounts.length ? treasuryAccounts.map((b: any) => {
      const accCode = b.expand?.account_id?.code || '';
      const extraNum = b.number ? ` N° ${b.number}` : '';
      const pucTag = accCode ? ` — PUC: ${accCode}` : '';
      return `
                    <option value="${b.id}">
                      🏦 ${(window as any).esc(b.name)}${(window as any).esc(extraNum)}${pucTag}
                    </option>
                  `;
    }).join('') : `
                  ${paymentAccounts.map((acc: any) => `
                    <option value="${acc.id}">
                      [${acc.code}] ${acc.name} (${acc.code.startsWith('1105') ? '💵 Efectivo / Caja' : '🏦 Banco / Tarjeta'})
                    </option>
                  `).join('')}
                `}
              </select>
            </div>

            <!-- Modo CRÉDITO: Cuenta CxP / Pasivo, Documento de Cruce y Fecha de Vencimiento -->
            <div id="cde-panel-credito" class="${(d.payment_form === '2' || d.payment_method === 'CREDITO') ? '' : 'hidden'} space-y-2">
              <div>
                <label class="block font-semibold mb-1 text-slate-700">Cuenta Pasivo / CxP (Proveedores 2205 / Gastos 2335)</label>
                <select id="cde-payable-account-code" class="form-input w-full font-mono text-xs font-semibold">
                  ${payableAccounts.map((acc: any) => `
                    <option value="${acc.code}" ${(acc.code === defPayableCode || (acc.code.startsWith('2205') && defPayableCode.startsWith('2205'))) ? 'selected' : ''}>
                      [${acc.code}] ${acc.name}
                    </option>
                  `).join('')}
                </select>
              </div>

              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="block font-semibold mb-1 text-slate-700">Doc. Cruce CxP</label>
                  <input type="text" id="cde-cross-doc-ref" class="form-input w-full font-mono text-xs font-bold" value="${(window as any).esc(d.number)}">
                </div>
                <div>
                  <label class="block font-semibold mb-1 text-slate-700">F. Vencimiento</label>
                  <input type="date" id="cde-due-date" class="form-input w-full font-mono text-xs" value="${suggestedDueDate}">
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Panel de Retenciones Fiscales Dinámicas (ReteFuente, ReteIVA, ReteICA) -->
        <div class="bg-indigo-50/50 border border-indigo-200 p-3 rounded-xl space-y-2.5">
          <div class="flex items-center justify-between font-bold text-indigo-900 text-xs">
            <span class="flex items-center gap-1.5">
              <i class="fas fa-hand-holding-dollar text-indigo-600"></i>
              <span>Retenciones Fiscales (Causación de Compra / NIIF)</span>
            </span>
            <span class="text-[10px] text-indigo-700 font-medium">Sugerencia según perfil fiscal del tercero</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <!-- 1. ReteFuente (Renta) -->
            <div class="bg-white p-2.5 rounded-lg border border-indigo-100 flex flex-col justify-between space-y-2 shadow-xs">
              <div class="flex items-center justify-between">
                <label for="cde-apply-reterenta" class="font-bold cursor-pointer select-none text-slate-800 text-xs flex items-center gap-1.5">
                  <input type="checkbox" id="cde-apply-reterenta" class="w-4 h-4 accent-indigo-600 cursor-pointer" ${shouldApplyRenta ? 'checked' : ''}>
                  <span>ReteFuente (Renta)</span>
                </label>
                <span id="cde-val-reterenta" class="font-mono font-bold text-indigo-900 text-xs">$ 0</span>
              </div>
              <div>
                <label class="block text-[10px] text-slate-500 font-semibold mb-0.5">Concepto Tributario DIAN</label>
                <select id="cde-concept-reterenta" class="form-input text-xs w-full py-1 px-2 font-medium">
                  <option value="COMPRAS_DECL" data-rate="2.5" data-acc="236540" ${defRentaConcept === 'COMPRAS_DECL' ? 'selected' : ''}>Compras Generales - Declarante (2.5%)</option>
                  <option value="COMPRAS_NODECL" data-rate="3.5" data-acc="236540" ${defRentaConcept === 'COMPRAS_NODECL' ? 'selected' : ''}>Compras Generales - No Declarante (3.5%)</option>
                  <option value="SERVICIOS_DECL" data-rate="4.0" data-acc="236525">Servicios Generales - Declarante (4.0%)</option>
                  <option value="SERVICIOS_NODECL" data-rate="6.0" data-acc="236525">Servicios Generales - No Declarante (6.0%)</option>
                  <option value="TRANSPORTE" data-rate="1.0" data-acc="236525">Transporte de Carga y Fletes (1.0%)</option>
                  <option value="ARRIENDO_INM" data-rate="3.5" data-acc="236530">Arrendamiento Inmuebles (3.5%)</option>
                  <option value="ARRIENDO_MUEB" data-rate="4.0" data-acc="236530">Arrendamiento Bienes Muebles (4.0%)</option>
                  <option value="HONORARIOS_PN" data-rate="10.0" data-acc="236515">Honorarios / Comisiones PN (10.0%)</option>
                  <option value="HONORARIOS_PJ" data-rate="11.0" data-acc="236515">Honorarios / Consultoría PJ (11.0%)</option>
                  <option value="COMBUSTIBLES" data-rate="0.1" data-acc="236540">Combustibles y Derivados (0.1%)</option>
                  <option value="CUSTOM" data-rate="${suggestedReteRentaRate}" data-acc="236540">Personalizada / Otra Tarifa...</option>
                </select>
              </div>
              <div class="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                <span class="text-[10px] text-slate-500 font-mono">Base: ${(window as any).fmt(d.subtotal)}</span>
                <div class="flex items-center gap-1">
                  <span class="text-[10px] text-slate-400">Tarifa:</span>
                  <input type="number" step="0.1" id="cde-rate-reterenta" class="form-input text-xs w-16 py-0.5 px-1 font-bold font-mono text-right" value="${suggestedReteRentaRate}">
                  <span class="text-xs font-mono font-bold">%</span>
                </div>
              </div>
            </div>

            <!-- 2. ReteIVA -->
            <div class="bg-white p-2.5 rounded-lg border border-indigo-100 flex flex-col justify-between space-y-2 shadow-xs">
              <div class="flex items-center justify-between">
                <label for="cde-apply-reteiva" class="font-bold cursor-pointer select-none text-slate-800 text-xs flex items-center gap-1.5">
                  <input type="checkbox" id="cde-apply-reteiva" class="w-4 h-4 accent-indigo-600 cursor-pointer" ${isGranContribuyente ? 'checked' : ''}>
                  <span>ReteIVA (del IVA facturado)</span>
                </label>
                <span id="cde-val-reteiva" class="font-mono font-bold text-indigo-900 text-xs">$ 0</span>
              </div>
              <div>
                <label class="block text-[10px] text-slate-500 font-semibold mb-0.5">Concepto / Aplicabilidad</label>
                <select id="cde-concept-reteiva" class="form-input text-xs w-full py-1 px-2 font-medium">
                  <option value="GEN_15" data-rate="15.0" selected>Tarifa General DIAN (15% del IVA - Art. 437-1)</option>
                  <option value="EXT_100" data-rate="100.0">Servicios Prestados en Exterior (100% del IVA)</option>
                  <option value="CUSTOM" data-rate="15.0">Personalizada / Otra Tarifa...</option>
                </select>
              </div>
              <div class="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                <span class="text-[10px] text-slate-500 font-mono">IVA Base: ${(window as any).fmt(d.tax_amount)}</span>
                <div class="flex items-center gap-1">
                  <span class="text-[10px] text-slate-400">Tarifa:</span>
                  <input type="number" step="0.1" id="cde-rate-reteiva" class="form-input text-xs w-16 py-0.5 px-1 font-bold font-mono text-right" value="15">
                  <span class="text-xs font-mono font-bold">%</span>
                </div>
              </div>
            </div>

            <!-- 3. ReteICA -->
            <div class="bg-white p-2.5 rounded-lg border border-indigo-100 flex flex-col justify-between space-y-2 shadow-xs">
              <div class="flex items-center justify-between">
                <label for="cde-apply-reteica" class="font-bold cursor-pointer select-none text-slate-800 text-xs flex items-center gap-1.5">
                  <input type="checkbox" id="cde-apply-reteica" class="w-4 h-4 accent-indigo-600 cursor-pointer">
                  <span>ReteICA (x mil municipal)</span>
                </label>
                <span id="cde-val-reteica" class="font-mono font-bold text-slate-800 text-xs">$ 0</span>
              </div>
              <div>
                <label class="block text-[10px] text-slate-500 font-semibold mb-0.5">Actividad Económica / Tarifa Municipal</label>
                <select id="cde-concept-reteica" class="form-input text-xs w-full py-1 px-2 font-medium">
                  <option value="ICA_7_70" data-rate="7.7" data-acc="236840" selected>Comercial General (7.70 ‰)</option>
                  <option value="ICA_4_14" data-rate="4.14" data-acc="236801">Comercial / Industrial (4.14 ‰)</option>
                  <option value="ICA_6_90" data-rate="6.9" data-acc="236801">Servicios / Comercial (6.90 ‰)</option>
                  <option value="ICA_7_00" data-rate="7.0" data-acc="236801">Producción Industrial (7.00 ‰)</option>
                  <option value="ICA_8_00" data-rate="8.0" data-acc="236801">Comercial Minorista (8.00 ‰)</option>
                  <option value="ICA_9_66" data-rate="9.66" data-acc="236801">Servicios Profesionales (9.66 ‰)</option>
                  <option value="ICA_10_00" data-rate="10.0" data-acc="236801">Servicios Especiales (10.00 ‰)</option>
                  <option value="ICA_11_04" data-rate="11.04" data-acc="236801">Comercio al por Menor (11.04 ‰)</option>
                  <option value="ICA_13_80" data-rate="13.8" data-acc="236801">Servicios Financieros (13.80 ‰)</option>
                  <option value="CUSTOM" data-rate="7.7" data-acc="236840">Personalizada / Otra Tarifa...</option>
                </select>
              </div>
              <div class="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                <span class="text-[10px] text-slate-500 font-mono">Base: ${(window as any).fmt(d.subtotal)}</span>
                <div class="flex items-center gap-1">
                  <span class="text-[10px] text-slate-400">Tarifa:</span>
                  <input type="number" step="0.01" id="cde-rate-reteica" class="form-input text-xs w-16 py-0.5 px-1 font-bold font-mono text-right" value="7.7">
                  <span class="text-xs font-mono font-bold">‰</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-indigo-200 text-xs font-semibold">
            <span>Total Retenciones: <strong id="cde-total-retenciones-val" class="font-mono text-amber-700">$ 0</strong></span>
            <span>Neto a Pagar Proveedor (CxP): <strong id="cde-neto-cxp-val" class="font-mono text-indigo-900 text-sm font-extrabold">${(window as any).fmt(d.total)}</strong></span>
          </div>
        </div>

        <!-- Checkbox de Contabilización Consolidada per Documento -->
        <div class="form-group flex items-center justify-between bg-indigo-50/70 border border-indigo-200 p-3 rounded-xl">
          <label for="cde-doc-consolidate" class="font-bold text-indigo-950 cursor-pointer flex items-center gap-2 select-none text-xs">
            <input type="checkbox" id="cde-doc-consolidate" class="w-4 h-4 accent-indigo-600 cursor-pointer" ${isConsolidated ? 'checked' : ''}>
            <span>Consolidar contabilización (Un solo asiento contable global para todo el documento)</span>
          </label>
        </div>

        <!-- Panel 1: Consolidado General (Modo Consolidado) -->
        <div id="cde-consolidated-panel" class="${isConsolidated ? '' : 'hidden'} border rounded-xl p-3 bg-white grid grid-cols-1 md:grid-cols-2 gap-3 items-center shadow-sm border-slate-200">
          <div>
            <div class="font-semibold text-slate-800">Consolidado General de Compra / Gasto</div>
            <div id="cde-consolidated-help-text" class="text-[10px] text-gray-500 mt-0.5">
              ${defaultIvaTreatment === 'MAYOR_COSTO' ? `Se imputará el total completo ($ ${(window as any).fmt(d.subtotal + d.tax_amount)} con IVA incluido) a una sola cuenta contable global.` : `Se imputará el subtotal completo ($ ${(window as any).fmt(d.subtotal)}) a una sola cuenta contable global.`}
            </div>
          </div>
          <div class="relative">
            <label class="block text-[10px] uppercase font-bold text-slate-600 mb-1">Cuenta PUC (Gasto / Activo)</label>
            <input type="text" 
                   class="form-input cde-account-search w-full text-xs font-mono" 
                   id="cde-acc-input-0" 
                   data-index="0" 
                   placeholder="Buscar cuenta PUC por código o nombre..." 
                   value="${defaultExpenseCode}">
            <input type="hidden" id="cde-acc-code-0" value="${defaultExpenseCode}">
            <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-40 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-acc-results-0"></div>
          </div>
        </div>

        <!-- Panel 2: Detallado por Ítems -->
        <div id="cde-itemized-panel" class="${isConsolidated ? 'hidden' : ''} space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div class="font-bold text-slate-800 text-sm">
              <i class="fas fa-boxes-stacked mr-1 text-indigo-600"></i> Asignación de Códigos ERP & Buscador Dinámico (${items.length} Ítems)
            </div>
            <div class="flex gap-1.5">
              <button class="btn btn-outline btn-xs py-1 px-2 text-[10px]" id="btn-cde-all-inv" title="Marcar todas las líneas como Inventario / Producto">
                <i class="fas fa-boxes-packing text-indigo-500 mr-1"></i>Todos a Inventario
              </button>
              <button class="btn btn-outline btn-xs py-1 px-2 text-[10px]" id="btn-cde-all-exp" title="Marcar todas las líneas como Servicio / Gasto">
                <i class="fas fa-receipt text-amber-500 mr-1"></i>Todos a Gasto
              </button>
            </div>
          </div>

          <!-- Opción global de Cálculo Automático de Precio 1 para Productos de esta Compra -->
          <div class="border p-3.5 rounded-xl bg-slate-50/80 border-slate-200">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-1">
              <div class="flex items-center gap-2">
                <input type="checkbox" id="cde-auto-calc-price-global" class="rounded text-blue-600 focus:ring-blue-500 h-4 w-4 cursor-pointer">
                <label for="cde-auto-calc-price-global" class="form-label mb-0 cursor-pointer font-bold text-gray-800 text-xs select-none">
                  <i class="fas fa-calculator mr-1 text-blue-600"></i> APLICAR FACTOR / MARGEN % PARA CALCULAR PRECIO 1 AUTOMÁTICAMENTE (OPCIONAL)
                </label>
              </div>
              <span id="cde-calc-preview-badge-global" class="text-xs px-2.5 py-1 rounded-full font-semibold bg-gray-100 text-gray-600 border border-gray-200">
                Sin cálculo automático
              </span>
            </div>

            <div id="cde-calc-container-global" class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3" style="display:none;">
              <div class="form-group mb-0">
                <label class="form-label text-xs">FACTOR O % MARGEN</label>
                <div class="relative">
                  <input id="cde-margin-factor-global" type="number" min="0" step="0.01" class="form-input text-xs text-right pr-7 font-bold" value="" placeholder="Ej: 30">
                  <span id="cde-margin-unit-label-global" class="absolute right-2.5 top-2 text-xs font-semibold text-gray-400">%</span>
                </div>
              </div>

              <div class="form-group mb-0">
                <label class="form-label text-xs">TIPO DE MARGEN</label>
                <select id="cde-margin-type-global" class="form-input text-xs font-medium">
                  <option value="MARKUP_COST" selected>Margen % sobre Costo (Markup)</option>
                  <option value="MARGIN_SALE">Margen % sobre Venta (Utilidad)</option>
                  <option value="FACTOR">Factor Multiplicador Directo (x N)</option>
                </select>
              </div>

              <div class="form-group mb-0">
                <label class="form-label text-xs">REGLA DE REDONDEO COMERCIAL</label>
                <select id="cde-rounding-type-global" class="form-input text-xs font-medium">
                  <option value="NEAREST_100" selected>A la centena más cercana ($100)</option>
                  <option value="NEAREST_1000">Al millar más cercano ($1,000)</option>
                  <option value="CEIL_100">Techo centena ($100 arriba)</option>
                  <option value="CEIL_1000">Techo millar ($1,000 arriba)</option>
                  <option value="NEAREST_10">A la decena más cercana ($10)</option>
                  <option value="NONE">Sin redondeo (Decimal exacto)</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Anotación General al inicio de la toma de productos -->
          <div class="px-3 py-2 bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200/80 rounded-xl flex items-center justify-between text-xs text-indigo-900 shadow-sm">
            <div class="flex items-center gap-2">
              <i class="fas fa-info-circle text-indigo-600 text-sm"></i>
              <span>
                <strong>Catálogo & Kardex:</strong> Si el producto no existe en el catálogo ERP, se creará automáticamente con el SKU especificado, su costo unitario y la cuenta PUC seleccionada.
              </span>
            </div>
            <span class="text-[10px] font-semibold text-indigo-700 bg-white/90 px-2 py-0.5 rounded-full border border-indigo-200 shadow-xs">
              <i class="fas fa-magic mr-1 text-indigo-500"></i>Auto-alta activa
            </span>
          </div>

          <div class="space-y-2 max-h-96 overflow-y-auto pr-1">
            ${items.map((it: any, index: number) => {
      const matchedProd = resolveInitialProductMatch(it);
      const initialMode = isPurchaseDoc ? 'inventory' : 'expense';
      const suggestedAcc = resolveInitialAccount(it);
      const suggestedInvAcc = resolveInitialInventoryAccount(it, matchedProd);

      const initialSku = matchedProd ? matchedProd.code : (it.code || '');
      const initialProdText = matchedProd ? `${matchedProd.code} — ${matchedProd.name}` : '';
      const initialProdId = matchedProd ? matchedProd.id : '';

      return `
                <div class="border rounded-xl p-2.5 bg-white space-y-2 shadow-sm border-slate-200 hover:border-indigo-200 transition-colors" id="cde-item-card-${index}">
                  <!-- Encabezado del Ítem XML -->
                  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                    <div class="flex-1 min-w-[240px]">
                      <span class="font-bold text-slate-800 text-xs">${index + 1}. ${(window as any).esc(it.description)}</span>
                      <div class="text-[10px] text-slate-500 font-mono mt-0.5">
                        Cód. Proveedor XML: <strong class="text-slate-700">${(window as any).esc(it.code || 'S/N')}</strong> 
                        ${it.unspsc_code ? ` | UNSPSC: ${it.unspsc_code}` : ''} | 
                        Cant: ${(window as any).fmtN(it.qty)} | Val Unit: ${(window as any).fmt(it.price)} | 
                        <strong>Subtotal: ${(window as any).fmt(it.subtotal)}</strong>
                      </div>
                    </div>
                    <!-- Dropdown de Tipo de Imputación -->
                    <div class="flex items-center gap-1">
                      <label class="text-[10px] font-bold text-slate-500">Destino:</label>
                      <select class="form-input text-xs py-1 px-2 font-bold cde-line-type-select ${initialMode === 'inventory' ? 'bg-indigo-50 text-indigo-700 border-indigo-300' : 'bg-amber-50 text-amber-700 border-amber-300'}" 
                              id="cde-line-type-${index}" data-index="${index}">
                        <option value="inventory" ${initialMode === 'inventory' ? 'selected' : ''}>📦 Inventario (Kardex)</option>
                        <option value="expense" ${initialMode === 'expense' ? 'selected' : ''}>📋 Servicio / Gasto (PUC)</option>
                      </select>
                    </div>
                  </div>

                  <!-- Panel MODO 1: Producto Inventario (1 Sola Fila Compacta: PUC | SKU | Buscador Dinámico) -->
                  <div id="cde-panel-inventory-${index}" class="${initialMode === 'inventory' ? '' : 'hidden'} bg-indigo-50/40 p-2 rounded-xl border border-indigo-100">
                    <div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                      
                      <!-- Campo A: Cuenta PUC Inventario (3 de 12) -->
                      <div class="md:col-span-3 relative">
                        <label class="block text-[9px] uppercase font-bold text-slate-600 mb-0.5">
                          <i class="fas fa-book-bookmark mr-1 text-indigo-500"></i> Cuenta PUC Inventario
                        </label>
                        <input type="text" 
                               class="form-input cde-account-search w-full text-xs font-mono bg-white" 
                               id="cde-inv-acc-input-${index}" 
                               data-index="${index}" 
                               placeholder="Ej. 143501" 
                               value="${suggestedInvAcc}">
                        <input type="hidden" id="cde-inv-acc-code-${index}" value="${suggestedInvAcc}">
                        <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-40 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-inv-acc-results-${index}"></div>
                      </div>

                      <!-- Campo B: Código / SKU Interno ERP (3 de 12) -->
                      <div class="md:col-span-3">
                        <label class="block text-[9px] uppercase font-bold text-slate-600 mb-0.5">
                          <i class="fas fa-barcode mr-1 text-indigo-500"></i> Cód. / SKU Interno ERP
                        </label>
                        <input type="text" 
                               class="form-input w-full font-mono font-bold text-xs border-indigo-200 focus:border-indigo-600 bg-white" 
                               id="cde-prod-sku-${index}" 
                               placeholder="Ej. REF-1002" 
                               value="${(window as any).esc(initialSku)}">
                      </div>

                      <!-- Campo C: BUSCADOR DINÁMICO de Productos ERP en Vivo (6 de 12) -->
                      <div class="md:col-span-6 relative">
                        <div class="flex justify-between items-center mb-0.5">
                          <label class="block text-[9px] uppercase font-bold text-slate-600">
                            <i class="fas fa-magnifying-glass mr-1 text-indigo-500"></i> Buscador Dinámico de Producto ERP
                          </label>
                          <span id="cde-prod-status-badge-${index}" class="text-[9px] px-1.5 py-0.2 rounded font-semibold ${matchedProd ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}">
                            ${matchedProd ? '✓ En Catálogo ERP' : '★ Nuevo Producto'}
                          </span>
                        </div>
                        <input type="text" 
                               class="form-input cde-product-search w-full text-xs bg-white font-medium" 
                               id="cde-prod-input-${index}" 
                               data-index="${index}" 
                               placeholder="Buscar por código o nombre en catálogo ERP..." 
                               value="${(window as any).esc(initialProdText)}">
                        <input type="hidden" id="cde-prod-id-${index}" value="${initialProdId}">
                        <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-48 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-prod-results-${index}"></div>
                      </div>

                    </div>
                  </div>

                  <!-- Panel MODO 2: Cuenta PUC Servicio / Gasto -->
                  <div id="cde-panel-expense-${index}" class="${initialMode === 'expense' ? '' : 'hidden'} space-y-1 bg-amber-50/50 p-2.5 rounded-xl border border-amber-100 relative">
                    <label class="block text-[9px] uppercase font-bold text-amber-900 mb-0.5">
                      <i class="fas fa-book-bookmark mr-1 text-amber-600"></i> Cuenta Contable PUC (Gasto / Servicio)
                    </label>
                    <input type="text" 
                           class="form-input cde-account-search w-full text-xs font-mono bg-white" 
                           id="cde-acc-input-${index}" 
                           data-index="${index}" 
                           placeholder="Buscar código PUC (ej. 519530) o nombre..." 
                           value="${suggestedAcc}">
                    <input type="hidden" id="cde-acc-code-${index}" value="${suggestedAcc}">
                    <div class="absolute bg-white border rounded-lg shadow-xl w-full hidden z-50 max-h-40 overflow-y-auto left-0 right-0 top-full mt-1" id="cde-acc-results-${index}"></div>
                  </div>

                </div>
              `;
    }).join('')}
          </div>
        </div>

        <div class="flex items-center gap-2 pt-2 border-t">
          <input type="checkbox" id="cde-save-rules" ${isRememberEnabledForSupplier ? 'checked' : ''} class="w-4 h-4 accent-indigo-600 cursor-pointer">
          <label for="cde-save-rules" class="cursor-pointer font-medium select-none text-slate-700">
            Recordar estos códigos SKU y cuentas PUC como reglas de homologación automáticas para este proveedor
            ${!isRememberEnabledForSupplier ? '<span class="ml-2 text-[10px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200"><i class="fas fa-ban mr-1"></i>Preferencia guardada: Desactivado para este NIT</span>' : ''}
          </label>
        </div>
      </div>
    `;

    const htmlFooter = `
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-cde-submit-accounting" ${!isThirdPartyExists ? 'disabled' : ''}>
        <i class="fas fa-receipt mr-1"></i> Contabilizar Transacción
      </button>
    `;

    (window as any).openModal('Homologación & Asignación de Códigos ERP', htmlBody, htmlFooter, true);

    // Conmutador interactivo entre Forma de Pago Contado vs Crédito
    const paymentFormSelect = document.getElementById('cde-payment-form') as HTMLSelectElement;
    const panelContado = document.getElementById('cde-panel-contado');
    const panelCredito = document.getElementById('cde-panel-credito');

    paymentFormSelect?.addEventListener('change', () => {
      if (paymentFormSelect.value === 'CONTADO') {
        panelContado?.classList.remove('hidden');
        panelCredito?.classList.add('hidden');
      } else {
        panelCredito?.classList.remove('hidden');
        panelContado?.classList.add('hidden');
      }
    });

    // Conmutador interactivo entre modo Consolidado e Ítems Detallados
    const docConsolidateChk = document.getElementById('cde-doc-consolidate') as HTMLInputElement;
    const consolidatedPanel = document.getElementById('cde-consolidated-panel');
    const itemizedPanel = document.getElementById('cde-itemized-panel');

    docConsolidateChk?.addEventListener('change', () => {
      if (docConsolidateChk.checked) {
        consolidatedPanel?.classList.remove('hidden');
        itemizedPanel?.classList.add('hidden');
      } else {
        itemizedPanel?.classList.remove('hidden');
        consolidatedPanel?.classList.add('hidden');
      }
    });

    // Autocomplete para la cuenta consolidada global
    setupDynamicAccountAutocomplete(
      document.getElementById('cde-acc-input-0') as HTMLInputElement,
      document.getElementById('cde-acc-code-0') as HTMLInputElement,
      document.getElementById('cde-acc-results-0') as HTMLElement,
      allAccounts
    );

    // Cálculo dinámico en vivo de retenciones fiscales
    const updateRetentionsCalculation = () => {
      const docSubtotal = d.subtotal || 0;
      const docTaxesAmount = d.tax_amount || 0;
      const docTotal = d.total || 0;

      const applyRenta = (document.getElementById('cde-apply-reterenta') as HTMLInputElement)?.checked;
      const applyReteIva = (document.getElementById('cde-apply-reteiva') as HTMLInputElement)?.checked;
      const applyReteIca = (document.getElementById('cde-apply-reteica') as HTMLInputElement)?.checked;

      const rateRenta = parseFloat((document.getElementById('cde-rate-reterenta') as HTMLInputElement)?.value || '0') || 0;
      const rateReteIva = parseFloat((document.getElementById('cde-rate-reteiva') as HTMLInputElement)?.value || '0') || 0;
      const rateReteIca = parseFloat((document.getElementById('cde-rate-reteica') as HTMLInputElement)?.value || '0') || 0;

      const valRenterenta = applyRenta ? Math.round(docSubtotal * (rateRenta / 100)) : 0;
      const valReteIva = applyReteIva ? Math.round(docTaxesAmount * (rateReteIva / 100)) : 0;
      const valReteIca = applyReteIca ? Math.round(docSubtotal * (rateReteIca / 1000)) : 0;

      const totalRetenciones = valRenterenta + valReteIva + valReteIca;
      const netoCxP = docTotal - totalRetenciones;

      const elValRenta = document.getElementById('cde-val-reterenta');
      const elValReteIva = document.getElementById('cde-val-reteiva');
      const elValReteIca = document.getElementById('cde-val-reteica');
      const elTotalRet = document.getElementById('cde-total-retenciones-val');
      const elNetoCxP = document.getElementById('cde-neto-cxp-val');

      if (elValRenta) elValRenta.textContent = (window as any).fmt(valRenterenta);
      if (elValReteIva) elValReteIva.textContent = (window as any).fmt(valReteIva);
      if (elValReteIca) elValReteIca.textContent = (window as any).fmt(valReteIca);
      if (elTotalRet) elTotalRet.textContent = (window as any).fmt(totalRetenciones);
      if (elNetoCxP) elNetoCxP.textContent = (window as any).fmt(netoCxP);
    };

    // Vincular selectores de conceptos y tarifas de retenciones
    const conceptRentaEl = document.getElementById('cde-concept-reterenta') as HTMLSelectElement;
    const rateRentaEl = document.getElementById('cde-rate-reterenta') as HTMLInputElement;
    conceptRentaEl?.addEventListener('change', () => {
      const opt = conceptRentaEl.options[conceptRentaEl.selectedIndex];
      const r = opt.getAttribute('data-rate');
      if (r !== null && opt.value !== 'CUSTOM') {
        rateRentaEl.value = r;
      }
      updateRetentionsCalculation();
    });
    rateRentaEl?.addEventListener('input', () => {
      const opt = conceptRentaEl.options[conceptRentaEl.selectedIndex];
      if (opt.getAttribute('data-rate') !== rateRentaEl.value) {
        conceptRentaEl.value = 'CUSTOM';
      }
      updateRetentionsCalculation();
    });

    const conceptReteIvaEl = document.getElementById('cde-concept-reteiva') as HTMLSelectElement;
    const rateReteIvaEl = document.getElementById('cde-rate-reteiva') as HTMLInputElement;
    conceptReteIvaEl?.addEventListener('change', () => {
      const opt = conceptReteIvaEl.options[conceptReteIvaEl.selectedIndex];
      const r = opt.getAttribute('data-rate');
      if (r !== null && opt.value !== 'CUSTOM') {
        rateReteIvaEl.value = r;
      }
      updateRetentionsCalculation();
    });
    rateReteIvaEl?.addEventListener('input', () => {
      const opt = conceptReteIvaEl.options[conceptReteIvaEl.selectedIndex];
      if (opt.getAttribute('data-rate') !== rateReteIvaEl.value) {
        conceptReteIvaEl.value = 'CUSTOM';
      }
      updateRetentionsCalculation();
    });

    const conceptReteIcaEl = document.getElementById('cde-concept-reteica') as HTMLSelectElement;
    const rateReteIcaEl = document.getElementById('cde-rate-reteica') as HTMLInputElement;
    conceptReteIcaEl?.addEventListener('change', () => {
      const opt = conceptReteIcaEl.options[conceptReteIcaEl.selectedIndex];
      const r = opt.getAttribute('data-rate');
      if (r !== null && opt.value !== 'CUSTOM') {
        rateReteIcaEl.value = r;
      }
      updateRetentionsCalculation();
    });
    rateReteIcaEl?.addEventListener('input', () => {
      const opt = conceptReteIcaEl.options[conceptReteIcaEl.selectedIndex];
      if (opt.getAttribute('data-rate') !== rateReteIcaEl.value) {
        conceptReteIcaEl.value = 'CUSTOM';
      }
      updateRetentionsCalculation();
    });

    ['cde-apply-reterenta', 'cde-apply-reteiva', 'cde-apply-reteica', 'cde-rate-reterenta', 'cde-rate-reteiva', 'cde-rate-reteica'].forEach(idEl => {
      const el = document.getElementById(idEl);
      el?.addEventListener('change', updateRetentionsCalculation);
      el?.addEventListener('input', updateRetentionsCalculation);
    });

    updateRetentionsCalculation();

    // Manejador interactivo para Tratamiento del IVA (Mayor Valor del Costo vs Descontable)
    const ivaTreatmentSelect = document.getElementById('cde-iva-treatment') as HTMLSelectElement;
    const ivaTreatmentInfo = document.getElementById('cde-iva-treatment-info');
    const consolidatedHelpText = document.getElementById('cde-consolidated-help-text');

    ivaTreatmentSelect?.addEventListener('change', () => {
      const isMC = ivaTreatmentSelect.value === 'MAYOR_COSTO';
      if (ivaTreatmentInfo) {
        if (isMC) {
          ivaTreatmentInfo.className = 'text-[11px] p-2.5 rounded-lg border bg-amber-50/80 border-amber-200 text-amber-900 leading-tight';
          ivaTreatmentInfo.innerHTML = `
            <i class="fas fa-info-circle mr-1 text-amber-600"></i>
            <strong>Mayor Valor del Costo/Gasto:</strong> El IVA (${(window as any).fmt(d.tax_amount)}) se acumulará directamente a las cuentas de inventario o gasto del comprobante. No se debitará saldo a la cuenta 2408.
          `;
        } else {
          ivaTreatmentInfo.className = 'text-[11px] p-2.5 rounded-lg border bg-indigo-50/80 border-indigo-200 text-indigo-950 leading-tight';
          ivaTreatmentInfo.innerHTML = `
            <i class="fas fa-info-circle mr-1 text-indigo-600"></i>
            <strong>IVA Descontable:</strong> El IVA (${(window as any).fmt(d.tax_amount)}) se causará a la cuenta PUC 2408 para deducción en la declaración bimestral/cuatrimestral de IVA ante la DIAN.
          `;
        }
      }

      if (consolidatedHelpText) {
        consolidatedHelpText.textContent = isMC
          ? `Se imputará el total completo ($ ${(window as any).fmt(d.subtotal + d.tax_amount)} con IVA incluido) a una sola cuenta contable global.`
          : `Se imputará el subtotal completo ($ ${(window as any).fmt(d.subtotal)}) a una sola cuenta contable global.`;
      }
    });

    // Cálculo dinámico en vivo de Precio 1 global opcional para productos de la compra
    const updateCdeAutoCalcPriceGlobal = () => {
      const chk = document.getElementById('cde-auto-calc-price-global') as HTMLInputElement;
      const container = document.getElementById('cde-calc-container-global');
      const badge = document.getElementById('cde-calc-preview-badge-global');
      const unitLabel = document.getElementById('cde-margin-unit-label-global');
      const marginTypeSelect = document.getElementById('cde-margin-type-global') as HTMLSelectElement;
      const factorInput = document.getElementById('cde-margin-factor-global') as HTMLInputElement;
      const roundingTypeSelect = document.getElementById('cde-rounding-type-global') as HTMLSelectElement;

      const isChecked = chk?.checked || false;
      if (container) container.style.display = isChecked ? '' : 'none';
      if (unitLabel && marginTypeSelect) {
        unitLabel.textContent = marginTypeSelect.value === 'FACTOR' ? 'x' : '%';
      }

      if (!isChecked) {
        if (badge) {
          badge.className = 'text-xs px-2.5 py-1 rounded-full font-semibold bg-gray-100 text-gray-600 border border-gray-200';
          badge.textContent = 'Sin cálculo automático';
        }
        return;
      }

      const factor = parseFloat(factorInput?.value || '0') || 0;
      const marginType = marginTypeSelect?.value || 'MARKUP_COST';
      const roundingType = roundingTypeSelect?.value || 'NEAREST_100';

      if (factor <= 0) {
        if (badge) {
          badge.className = 'text-xs px-2.5 py-1 rounded-full font-semibold bg-amber-50 text-amber-700 border border-amber-200';
          badge.textContent = 'Ingresa Factor / Margen > 0 para calcular';
        }
        return;
      }

      const sampleItem = items.find((it: any) => (it.price || 0) > 0) || items[0];
      const sampleCost = sampleItem ? Number(sampleItem.price) || 0 : 0;

      if (sampleCost > 0) {
        const calcResult = calculateSalePriceFromCost(sampleCost, factor, marginType, roundingType);
        if (badge) {
          const typeStr = marginType === 'MARGIN_SALE' ? 's/Venta' : marginType === 'FACTOR' ? 'Mult.' : 'Markup';
          badge.className = 'text-xs px-2.5 py-1 rounded-full font-semibold bg-blue-50 text-blue-700 border border-blue-200';
          badge.innerHTML = `<i class="fas fa-check-circle mr-1 text-blue-600"></i>Ejemplo Precio 1: ${(window as any).fmt(calcResult.price)} <span class="opacity-80 font-normal ml-1">(Ganancia: ${(window as any).fmt(calcResult.profit)} · ${calcResult.marginOnSalePercent.toFixed(1)}% ${typeStr})</span>`;
        }
      } else {
        if (badge) {
          badge.className = 'text-xs px-2.5 py-1 rounded-full font-semibold bg-blue-50 text-blue-700 border border-blue-200';
          badge.textContent = 'Cálculo automático activo para la compra';
        }
      }
    };

    ['cde-auto-calc-price-global', 'cde-margin-factor-global', 'cde-margin-type-global', 'cde-rounding-type-global'].forEach(idEl => {
      const el = document.getElementById(idEl);
      el?.addEventListener('change', updateCdeAutoCalcPriceGlobal);
      el?.addEventListener('input', updateCdeAutoCalcPriceGlobal);
    });

    updateCdeAutoCalcPriceGlobal();

    // Batch Selectors
    document.getElementById('btn-cde-all-inv')?.addEventListener('click', () => {
      items.forEach((_, idx) => {
        const sel = document.getElementById(`cde-line-type-${idx}`) as HTMLSelectElement;
        if (sel) {
          sel.value = 'inventory';
          sel.dispatchEvent(new Event('change'));
        }
      });
    });

    document.getElementById('btn-cde-all-exp')?.addEventListener('click', () => {
      items.forEach((_, idx) => {
        const sel = document.getElementById(`cde-line-type-${idx}`) as HTMLSelectElement;
        if (sel) {
          sel.value = 'expense';
          sel.dispatchEvent(new Event('change'));
        }
      });
    });

    // Dynamic Tx Type Selector matching Document Type change
    const docTypeSelect = document.getElementById('cde-doc-type-select') as HTMLSelectElement;
    const txTypeSelect = document.getElementById('cde-tx-type-id') as HTMLSelectElement;

    docTypeSelect?.addEventListener('change', () => {
      const selectedType = docTypeSelect.value;
      const matchedId = findBestTxType(selectedType);
      if (matchedId) txTypeSelect.value = matchedId;
    });

    // Event listener para crear Tercero
    if (!isThirdPartyExists) {
      document.getElementById('btn-cde-create-tp')?.addEventListener('click', async () => {
        try {
          let parsedDetails: any = {};
          if (d.supplier_details) {
            try {
              parsedDetails = JSON.parse(d.supplier_details);
            } catch (errParse) {
              console.warn('Error parsing supplier details:', errParse);
            }
          }

          const payload = {
            name: d.supplier_name,
            doc_type: 'NIT',
            doc_number: NitLimpio,
            type: 'PROVEEDOR',
            person_type: parsedDetails.person_type || (NitLimpio.length >= 9 ? 'JURIDICA' : 'NATURAL'),
            active: true,
            email: parsedDetails.email || '',
            phone: parsedDetails.phone || '',
            address: parsedDetails.address || '',
            city: parsedDetails.city || '',
            department: parsedDetails.department || '',
            country: parsedDetails.country || 'CO',
            dv: parsedDetails.dv || '',
            tax_regime: parsedDetails.tax_regime || 'COMUN'
          };
          thirdParty = await (window as any).pb.create('third_parties', payload);
          (window as any).showToast('Tercero registrado exitosamente', 'success');

          const warnBanner = document.getElementById('cde-thirdparty-warning');
          if (warnBanner) {
            warnBanner.className = "p-3 rounded-xl border flex items-center justify-between bg-emerald-50 border-emerald-200 text-emerald-800";
            warnBanner.innerHTML = `<div><i class="fas fa-circle-check mr-2"></i>Tercero registrado: <strong>${(window as any).esc(payload.name)}</strong></div>`;
          }
          const submitBtn = document.getElementById('btn-cde-submit-accounting') as HTMLButtonElement;
          if (submitBtn) submitBtn.disabled = false;
        } catch (err: any) {
          (window as any).showToast(err.message, 'error');
        }
      });
    }

    // Vinculación de Autocompletes Dinámicos para ítems
    items.forEach((_, index: number) => {
      const typeSelect = document.getElementById(`cde-line-type-${index}`) as HTMLSelectElement;
      const expensePanel = document.getElementById(`cde-panel-expense-${index}`);
      const inventoryPanel = document.getElementById(`cde-panel-inventory-${index}`);

      typeSelect?.addEventListener('change', () => {
        if (typeSelect.value === 'inventory') {
          typeSelect.className = 'form-input text-xs py-1 px-2.5 font-bold cde-line-type-select bg-indigo-50 text-indigo-700 border-indigo-300';
          expensePanel?.classList.add('hidden');
          inventoryPanel?.classList.remove('hidden');
        } else {
          typeSelect.className = 'form-input text-xs py-1 px-2.5 font-bold cde-line-type-select bg-amber-50 text-amber-700 border-amber-300';
          inventoryPanel?.classList.add('hidden');
          expensePanel?.classList.remove('hidden');
        }
      });

      // 1. Autocomplete Cuentas PUC (Gasto/Servicio)
      setupDynamicAccountAutocomplete(
        document.getElementById(`cde-acc-input-${index}`) as HTMLInputElement,
        document.getElementById(`cde-acc-code-${index}`) as HTMLInputElement,
        document.getElementById(`cde-acc-results-${index}`) as HTMLElement,
        allAccounts
      );

      // 2. Autocomplete Cuentas PUC (Inventario)
      setupDynamicAccountAutocomplete(
        document.getElementById(`cde-inv-acc-input-${index}`) as HTMLInputElement,
        document.getElementById(`cde-inv-acc-code-${index}`) as HTMLInputElement,
        document.getElementById(`cde-inv-acc-results-${index}`) as HTMLElement,
        allAccounts
      );

      // 3. Autocomplete Productos ERP (Buscador Dinámico en tiempo real para Productos)
      setupDynamicProductAutocomplete(
        document.getElementById(`cde-prod-input-${index}`) as HTMLInputElement,
        document.getElementById(`cde-prod-id-${index}`) as HTMLInputElement,
        document.getElementById(`cde-prod-sku-${index}`) as HTMLInputElement,
        document.getElementById(`cde-prod-results-${index}`) as HTMLElement,
        productsList,
        document.getElementById(`cde-prod-status-badge-${index}`) as HTMLElement,
        document.getElementById(`cde-inv-acc-input-${index}`) as HTMLInputElement,
        document.getElementById(`cde-inv-acc-code-${index}`) as HTMLInputElement,
        allAccounts
      );
    });

    // Acción Final de Contabilización
    document.getElementById('btn-cde-submit-accounting')?.addEventListener('click', async () => {
      const chosenDocType = (document.getElementById('cde-doc-type-select') as HTMLSelectElement).value;
      const txTypeId = (document.getElementById('cde-tx-type-id') as HTMLSelectElement).value;
      const saveRules = (document.getElementById('cde-save-rules') as HTMLInputElement).checked;

      // Persistir preferencia de auto-homologación para este proveedor (recuerda si el usuario la desactivó)
      const prefKey = `OPT_AUTORULES_${NitLimpio}`;
      await saveOrUpdateRule('keyword', prefKey, saveRules ? 'enabled' : 'disabled', `Preferencia auto-homologación proveedor NIT ${NitLimpio}: ${saveRules ? 'Activa' : 'Desactivada'}`);

      if (!thirdParty || !thirdParty.id) {
        thirdParty = await findThirdPartyByNit(d.supplier_nit);
      }
      if (!thirdParty || !thirdParty.id) {
        return (window as any).showToast(`El proveedor ${d.supplier_name} (NIT: ${d.supplier_nit}) debe estar registrado en el sistema para poder contabilizar.`, 'error');
      }

      const isConsolidatedDoc = (document.getElementById('cde-doc-consolidate') as HTMLInputElement)?.checked;
      const ivaTreatment = (document.getElementById('cde-iva-treatment') as HTMLSelectElement)?.value || 'MAYOR_COSTO';
      const isMayorCosto = ivaTreatment === 'MAYOR_COSTO';

      const lines: any[] = [];
      const inventoryItemsToProcess: any[] = [];

      const isCreditNote = chosenDocType === 'credit_note';

      if (isConsolidatedDoc) {
        const code = (document.getElementById(`cde-acc-code-0`) as HTMLInputElement).value;
        const accQuery = await (window as any).pb.list('accounts', { filter: `code="${code}"`, perPage: 1 });
        if (!accQuery.items.length) {
          return (window as any).showToast(`La cuenta contable ${code} no existe en el PUC.`, 'error');
        }

        const lineAccId = accQuery.items[0].id;
        const subtotalVal = isMayorCosto ? (d.subtotal + d.tax_amount) : d.subtotal;

        if (isCreditNote) {
          lines.push({ account_id: lineAccId, third_party_id: thirdParty.id, debit: 0, credit: subtotalVal, description: `Nota Crédito XML Consolidada${isMayorCosto && d.tax_amount > 0 ? ' (IVA Inc.)' : ''}: ${d.supplier_name}` });
        } else {
          lines.push({ account_id: lineAccId, third_party_id: thirdParty.id, debit: subtotalVal, credit: 0, description: `Compra/Gasto XML Consolidado${isMayorCosto && d.tax_amount > 0 ? ' (IVA Inc.)' : ''}: ${d.supplier_name}` });
        }

        if (saveRules) {
          saveOrUpdateRule('supplier', NitLimpio, code, `Regla consolidada de ${d.supplier_name}`);
          if (d.supplier_nit !== NitLimpio) {
            saveOrUpdateRule('supplier', d.supplier_nit, code, `Regla consolidada de ${d.supplier_name}`);
          }
        }
      } else {
        const isGlobalCalcPrice = (document.getElementById('cde-auto-calc-price-global') as HTMLInputElement)?.checked || false;
        const globalMarginFactor = parseFloat((document.getElementById('cde-margin-factor-global') as HTMLInputElement)?.value || '0') || 0;
        const globalMarginType = (document.getElementById('cde-margin-type-global') as HTMLSelectElement)?.value || 'MARKUP_COST';
        const globalRoundingType = (document.getElementById('cde-rounding-type-global') as HTMLSelectElement)?.value || 'NEAREST_100';
        const defaultProductConfig = await (window as any).API.getDefaultProductAccountingAndTaxConfig().catch(() => null);

        let remainingIva = d.tax_amount || 0;

        for (let index = 0; index < items.length; index++) {
          const it = items[index];
          const lineTypeSelect = document.getElementById(`cde-line-type-${index}`) as HTMLSelectElement;
          const isInv = lineTypeSelect?.value === 'inventory';

          let itemIva = 0;
          if (isMayorCosto && d.tax_amount > 0) {
            if (index === items.length - 1) {
              itemIva = Math.round(remainingIva * 100) / 100;
            } else {
              itemIva = Math.round(((it.subtotal || 0) / (d.subtotal || 1)) * d.tax_amount * 100) / 100;
              remainingIva -= itemIva;
            }
          }
          const effectiveItemTotal = isMayorCosto ? (it.subtotal + itemIva) : it.subtotal;

          let lineAccId = '';

          if (isInv) {
            const prodIdVal = (document.getElementById(`cde-prod-id-${index}`) as HTMLInputElement).value;
            const prodSkuVal = (document.getElementById(`cde-prod-sku-${index}`) as HTMLInputElement)?.value.trim() || it.code || `PROD-${Date.now()}`;
            const invAccCodeVal = (document.getElementById(`cde-inv-acc-code-${index}`) as HTMLInputElement)?.value || defInvAccount;

            let productRecord: any = null;

            if (prodIdVal) {
              productRecord = productsList.find((p: any) => p.id === prodIdVal);
            } else if (prodSkuVal) {
              const safeCode = (window as any).pb.escapeFilterValue(prodSkuVal);
              const exProd = await (window as any).pb.list('products', { filter: `code="${safeCode}"`, perPage: 1 });
              if (exProd.items.length) {
                productRecord = exProd.items[0];
              }
            }

            const invAccQuery = await (window as any).pb.list('accounts', { filter: `code="${invAccCodeVal}"`, perPage: 1 });
            const invAccIdResolved = invAccQuery.items[0]?.id || '';

            const unitCost = (isMayorCosto && it.qty > 0) ? (effectiveItemTotal / it.qty) : (Number(it.price) || 0);
            let computedBasePrice = unitCost > 0 ? unitCost * 1.3 : 0;
            let isAutoCalc = false;
            let marginFactorToUse = 0;
            let marginTypeToUse = 'MARKUP_COST';
            let roundingTypeToUse = 'NEAREST_100';

            if (isGlobalCalcPrice && globalMarginFactor > 0) {
              isAutoCalc = true;
              marginFactorToUse = globalMarginFactor;
              marginTypeToUse = globalMarginType;
              roundingTypeToUse = globalRoundingType;
              const res = calculateSalePriceFromCost(unitCost, globalMarginFactor, globalMarginType, globalRoundingType);
              if (res.price > 0) computedBasePrice = res.price;
            } else if (productRecord && productRecord.auto_calc_price && productRecord.margin_factor > 0) {
              isAutoCalc = true;
              marginFactorToUse = productRecord.margin_factor;
              marginTypeToUse = productRecord.margin_type || 'MARKUP_COST';
              roundingTypeToUse = productRecord.rounding_type || 'NEAREST_100';
              const res = calculateSalePriceFromCost(unitCost, marginFactorToUse, marginTypeToUse, roundingTypeToUse);
              if (res.price > 0) computedBasePrice = res.price;
            }

            if (!productRecord) {
              const itemIvaRate = Number(it.tax_rate ?? it.iva_rate ?? defaultProductConfig?.defaultIvaRate ?? 19);
              productRecord = await (window as any).pb.create('products', {
                code: prodSkuVal,
                name: it.description,
                description: `Producto cargado desde XML DIAN — Proveedor ${d.supplier_name}`,
                type: 'BIEN',
                unit: '94',
                unspsc_code: it.unspsc_code || '',
                active: true,
                cost_price: unitCost,
                base_price: computedBasePrice,
                auto_calc_price: isAutoCalc,
                margin_factor: marginFactorToUse > 0 ? marginFactorToUse : null,
                margin_type: marginTypeToUse,
                rounding_type: roundingTypeToUse,
                iva_rate: itemIvaRate,
                income_account_id: defaultProductConfig?.incomeAccountId || '',
                cost_account_id: defaultProductConfig?.costAccountId || '',
                inventory_account_id: invAccIdResolved || defaultProductConfig?.inventoryAccountId || ''
              });
            } else {
              const updateData: any = {
                cost_price: unitCost
              };
              if (isAutoCalc || (isGlobalCalcPrice && globalMarginFactor > 0)) {
                updateData.base_price = computedBasePrice;
                updateData.auto_calc_price = isAutoCalc;
                if (marginFactorToUse > 0) updateData.margin_factor = marginFactorToUse;
                updateData.margin_type = marginTypeToUse;
                updateData.rounding_type = roundingTypeToUse;
              }
              await (window as any).pb.update('products', productRecord.id, updateData).catch((errUp: any) => {
                console.warn('Error updating existing product price on purchase contabilización:', errUp);
              });
            }

            lineAccId = productRecord.inventory_account_id || invAccIdResolved;
            if (!lineAccId) {
              const fallbackAcc = await (window as any).pb.list('accounts', { filter: `code="${defInvAccount}"`, perPage: 1 });
              lineAccId = fallbackAcc.items[0]?.id || '';
            }

            inventoryItemsToProcess.push({
              item: it,
              product_id: productRecord.id,
              sku: prodSkuVal,
              unit_cost: unitCost
            });

            if (saveRules && it.code) {
              const cleanCode = String(it.code).trim();
              const ruleKey = `${d.supplier_nit}_${cleanCode}`;
              const skuRuleKey = `SKU_${NitLimpio}_${cleanCode}`;
              const invAccRuleKey = `INVACC_${NitLimpio}_${cleanCode}`;

              saveOrUpdateRule('keyword', ruleKey, prodSkuVal, `Homologación ítem XML ${cleanCode} -> SKU ERP ${prodSkuVal}`);
              saveOrUpdateRule('keyword', skuRuleKey, prodSkuVal, `SKU ítem XML ${cleanCode} -> ${prodSkuVal}`);
              if (invAccCodeVal) {
                saveOrUpdateRule('keyword', invAccRuleKey, invAccCodeVal, `Cuenta PUC Inventario ítem ${cleanCode} (NIT ${NitLimpio})`);
              }
            }

          } else {
            const code = (document.getElementById(`cde-acc-code-${index}`) as HTMLInputElement).value;
            const accQuery = await (window as any).pb.list('accounts', { filter: `code="${code}"`, perPage: 1 });
            if (!accQuery.items.length) {
              return (window as any).showToast(`La cuenta contable ${code} no existe en el PUC.`, 'error');
            }
            lineAccId = accQuery.items[0].id;

            if (saveRules) {
              if (it.unspsc_code) {
                saveOrUpdateRule('unspsc', it.unspsc_code, code, `Regla UNSPSC ${it.unspsc_code}`);
              } else if (it.code) {
                const expRuleKey = `EXP_${NitLimpio}_${String(it.code).trim()}`;
                saveOrUpdateRule('keyword', expRuleKey, code, `Gasto ítem ${it.code} (${d.supplier_name})`);
              } else {
                saveOrUpdateRule('supplier', NitLimpio, code, `Regla de ${d.supplier_name}`);
              }
            }
          }

          if (isCreditNote) {
            lines.push({ account_id: lineAccId, third_party_id: thirdParty.id, debit: 0, credit: effectiveItemTotal, description: `NC XML [${isInv ? 'INV' : 'GASTO'}]${isMayorCosto && itemIva > 0 ? ' (IVA Inc.)' : ''}: ${it.description}` });
          } else {
            lines.push({ account_id: lineAccId, third_party_id: thirdParty.id, debit: effectiveItemTotal, credit: 0, description: `Compra XML [${isInv ? 'INV' : 'GASTO'}]${isMayorCosto && itemIva > 0 ? ' (IVA Inc.)' : ''}: ${it.description}` });
          }
        }
      }

      // Impuestos (Solo se causan a la cuenta 2408 si el IVA es descontable!)
      if (!isMayorCosto) {
        const iva19Code = await (window as any).API.getSetting('cde_iva_19_account').catch(() => '') || '240810';
        const iva5Code = await (window as any).API.getSetting('cde_iva_5_account').catch(() => '') || '240805';
        const otherTaxesCode = await (window as any).API.getSetting('cde_other_taxes_account').catch(() => '') || '240890';

        for (const tax of taxes) {
          if (!tax.amount) continue;
          let taxCode = otherTaxesCode;
          if (tax.tax_type === 'iva') {
            const rateVal = parseFloat(tax.rate) || 0;
            if (Math.abs(rateVal - 19) < 0.1) {
              taxCode = iva19Code;
            } else if (Math.abs(rateVal - 5) < 0.1) {
              taxCode = iva5Code;
            }
          }

          let taxAcc = await (window as any).pb.list('accounts', { filter: `code="${taxCode}"`, perPage: 1 });
          if (!taxAcc.items.length) {
            taxAcc = await (window as any).pb.list('accounts', { filter: `code="240810"`, perPage: 1 });
          }

          if (taxAcc.items.length) {
            if (isCreditNote) {
              lines.push({ account_id: taxAcc.items[0].id, third_party_id: thirdParty.id, debit: 0, credit: tax.amount, description: `${tax.tax_type.toUpperCase()} (${tax.rate}%) NC ${d.number}` });
            } else {
              lines.push({ account_id: taxAcc.items[0].id, third_party_id: thirdParty.id, debit: tax.amount, credit: 0, description: `${tax.tax_type.toUpperCase()} (${tax.rate}%) Factura ${d.number}` });
            }
          }
        }
      }

      // Retenciones
      const docSubtotal = d.subtotal || 0;
      const docTaxesAmount = d.tax_amount || 0;

      const applyRenta = (document.getElementById('cde-apply-reterenta') as HTMLInputElement)?.checked;
      const applyReteIva = (document.getElementById('cde-apply-reteiva') as HTMLInputElement)?.checked;
      const applyReteIca = (document.getElementById('cde-apply-reteica') as HTMLInputElement)?.checked;

      const rateRenta = parseFloat((document.getElementById('cde-rate-reterenta') as HTMLInputElement)?.value || '0') || 0;
      const rateReteIva = parseFloat((document.getElementById('cde-rate-reteiva') as HTMLInputElement)?.value || '0') || 0;
      const rateReteIca = parseFloat((document.getElementById('cde-rate-reteica') as HTMLInputElement)?.value || '0') || 0;

      const valRenterenta = applyRenta ? Math.round(docSubtotal * (rateRenta / 100)) : 0;
      const valReteIva = applyReteIva ? Math.round(docTaxesAmount * (rateReteIva / 100)) : 0;
      const valReteIca = applyReteIca ? Math.round(docSubtotal * (rateReteIca / 1000)) : 0;

      const totalRetenciones = valRenterenta + valReteIva + valReteIca;
      const netPayableTotal = d.total - totalRetenciones;

      if (valRenterenta > 0) {
        const retConceptEl = document.getElementById('cde-concept-reterenta') as HTMLSelectElement;
        const selectedConceptOpt = retConceptEl?.options[retConceptEl.selectedIndex];
        const targetAccPrefix = selectedConceptOpt?.getAttribute('data-acc') || '236540';

        let accRentaList = await (window as any).pb.list('accounts', {
          filter: `active=true && (code="${targetAccPrefix}" || code ~ "${targetAccPrefix}")`,
          sort: '-code',
          perPage: 15
        }).catch(() => ({ items: [] }));

        let accRentaRecord = accRentaList.items.find((a: any) => a.name.includes(`${rateRenta}%`) || a.name.includes(`${rateRenta}`)) ||
          accRentaList.items.find((a: any) => a.code.length > 6) ||
          accRentaList.items[0];

        if (!accRentaRecord) {
          const fb = await (window as any).pb.list('accounts', { filter: 'code ~ "2365"', perPage: 1 }).catch(() => ({ items: [] }));
          accRentaRecord = fb.items[0];
        }

        if (accRentaRecord?.id) {
          if (isCreditNote) {
            lines.push({ account_id: accRentaRecord.id, third_party_id: thirdParty.id, debit: valRenterenta, credit: 0, description: `Reversión ReteFuente (${rateRenta}%) NC ${d.number}` });
          } else {
            lines.push({ account_id: accRentaRecord.id, third_party_id: thirdParty.id, debit: 0, credit: valRenterenta, description: `Retención en la Fuente (${rateRenta}%) Factura ${d.number}` });
          }
        }
      }

      if (valReteIva > 0) {
        let accReteIva = await (window as any).pb.list('accounts', {
          filter: 'active=true && (code ~ "236705" || code ~ "236701" || code ~ "2367")',
          sort: '-code',
          perPage: 10
        }).catch(() => ({ items: [] }));
        const accReteIvaRecord = accReteIva.items.find((a: any) => a.code.length > 6) || accReteIva.items[0];
        if (accReteIvaRecord?.id) {
          if (isCreditNote) {
            lines.push({ account_id: accReteIvaRecord.id, third_party_id: thirdParty.id, debit: valReteIva, credit: 0, description: `Reversión ReteIVA (${rateReteIva}%) NC ${d.number}` });
          } else {
            lines.push({ account_id: accReteIvaRecord.id, third_party_id: thirdParty.id, debit: 0, credit: valReteIva, description: `ReteIVA (${rateReteIva}%) Factura ${d.number}` });
          }
        }
      }

      if (valReteIca > 0) {
        const retIcaEl = document.getElementById('cde-concept-reteica') as HTMLSelectElement;
        const selectedIcaOpt = retIcaEl?.options[retIcaEl.selectedIndex];
        const targetIcaPrefix = selectedIcaOpt?.getAttribute('data-acc') || '236801';

        let accReteIca = await (window as any).pb.list('accounts', {
          filter: `active=true && (code ~ "${targetIcaPrefix}" || code ~ "2368")`,
          sort: '-code',
          perPage: 15
        }).catch(() => ({ items: [] }));
        const accReteIcaRecord = accReteIca.items.find((a: any) => a.name.includes(`${rateReteIca}`) || a.code.length > 6) || accReteIca.items[0];
        if (accReteIcaRecord?.id) {
          if (isCreditNote) {
            lines.push({ account_id: accReteIcaRecord.id, third_party_id: thirdParty.id, debit: valReteIca, credit: 0, description: `Reversión ReteICA (${rateReteIca}‰) NC ${d.number}` });
          } else {
            lines.push({ account_id: accReteIcaRecord.id, third_party_id: thirdParty.id, debit: 0, credit: valReteIca, description: `ReteICA (${rateReteIca}‰) Factura ${d.number}` });
          }
        }
      }

      // Forma de Pago (Contado vs Crédito) y Tesorería / Cruce CxP
      const paymentFormMode = (document.getElementById('cde-payment-form') as HTMLSelectElement)?.value || 'CREDITO';
      const selectedPaymentAccountId = (document.getElementById('cde-payment-account-id') as HTMLSelectElement)?.value;
      const crossDocRefVal = (document.getElementById('cde-cross-doc-ref') as HTMLInputElement)?.value.trim() || d.number;
      const dueDateVal = (document.getElementById('cde-due-date') as HTMLInputElement)?.value || d.issue_date;

      if (paymentFormMode === 'CONTADO') {
        if (!selectedPaymentAccountId) {
          return (window as any).showToast('Debes seleccionar un método o cuenta de tesorería para la compra de contado.', 'error');
        }

        let cashAccId = '';
        let cashAccName = 'Tesorería';

        // 1. Resolver desde Cuentas/Métodos de Tesorería (bank_accounts)
        const selectedTreasury = treasuryAccounts.find((b: any) => b.id === selectedPaymentAccountId);
        if (selectedTreasury) {
          cashAccName = selectedTreasury.name;
          cashAccId = selectedTreasury.account_id || selectedTreasury.expand?.account_id?.id || '';
          if (!cashAccId && selectedTreasury.expand?.account_id?.code) {
            const accRes = await (window as any).pb.list('accounts', { filter: `code="${selectedTreasury.expand.account_id.code}"`, perPage: 1 }).catch(() => ({ items: [] }));
            cashAccId = accRes.items[0]?.id || '';
          }
        }

        // 2. Fallback a selección directa de cuenta PUC
        if (!cashAccId) {
          const directPuc = paymentAccounts.find((a: any) => a.id === selectedPaymentAccountId);
          if (directPuc) {
            cashAccId = directPuc.id;
            cashAccName = directPuc.name;
          }
        }

        // 3. Fallback a 110505
        if (!cashAccId) {
          const fallbackCaja = await (window as any).pb.list('accounts', { filter: `code="110505"`, perPage: 1 }).catch(() => ({ items: [] }));
          cashAccId = fallbackCaja.items[0]?.id || '';
        }

        if (!cashAccId) {
          return (window as any).showToast('La cuenta de tesorería seleccionada no tiene una cuenta PUC auxiliar (1105 / 1110) vinculada.', 'error');
        }

        if (isCreditNote) {
          lines.push({
            account_id: cashAccId,
            third_party_id: thirdParty.id,
            debit: netPayableTotal,
            credit: 0,
            description: `Reembolso de Contado (${cashAccName}) NC ${d.number}`
          });
        } else {
          lines.push({
            account_id: cashAccId,
            third_party_id: thirdParty.id,
            debit: 0,
            credit: netPayableTotal,
            description: `Pago de Contado (${cashAccName}) Factura ${d.number}`
          });
        }
      } else {
        // A Crédito: Imputación a Pasivo (Proveedores 2205 / Gastos 2335) con documento de cruce
        const payAccCode = (document.getElementById('cde-payable-account-code') as HTMLSelectElement)?.value ||
          await (window as any).API.getSetting('cde_default_payable_account').catch(() => '') || '220501';
        const payAcc = await (window as any).pb.list('accounts', { filter: `code="${payAccCode}"`, perPage: 1 });
        if (!payAcc.items.length) {
          return (window as any).showToast(`La cuenta de pasivo/proveedores ${payAccCode} no existe en el PUC.`, 'error');
        }

        if (isCreditNote) {
          lines.push({
            account_id: payAcc.items[0].id,
            third_party_id: thirdParty.id,
            debit: netPayableTotal,
            credit: 0,
            description: `Disminución CxP Proveedor ${d.supplier_name} - NC ${d.number}`,
            cross_doc_ref: crossDocRefVal,
            cross_doc_date: d.issue_date,
            due_date: dueDateVal,
            doc_cruce: crossDocRefVal,
            fecha_doc_cruce: d.issue_date,
            fecha_vencimiento: dueDateVal
          });
        } else {
          lines.push({
            account_id: payAcc.items[0].id,
            third_party_id: thirdParty.id,
            debit: 0,
            credit: netPayableTotal,
            description: `CxP Proveedor ${d.supplier_name} - Factura ${d.number}`,
            cross_doc_ref: crossDocRefVal,
            cross_doc_date: d.issue_date,
            due_date: dueDateVal,
            doc_cruce: crossDocRefVal,
            fecha_doc_cruce: d.issue_date,
            fecha_vencimiento: dueDateVal
          });
        }
      }

      const userRole = ((window as any).pb.currentUser?.role || '').toLowerCase();
      const canApprove = (window as any).can ? (window as any).can('canApprove') : ['superadmin', 'administrador', 'admin', 'contador'].includes(userRole);
      const immediatePosting = await (window as any).API.getSetting('cde_immediate_posting').catch(() => 'false') === 'true';
      const isApproved = canApprove && immediatePosting;

      const txPayload = {
        tx_type_id: txTypeId,
        number: 'AUTO',
        date: d.issue_date,
        description: `Contabilización automática XML DIAN: Doc ${d.number} (${d.supplier_name})`,
        third_party_id: thirdParty.id,
        cross_doc_ref: paymentFormMode === 'CREDITO' ? crossDocRefVal : '',
        cross_enabled: paymentFormMode === 'CREDITO',
        status: isApproved ? 'active' : 'draft',
        user_id: (window as any).pb.currentUser?.id || ''
      };

      const submitAccountingBtn = document.getElementById('btn-cde-submit-accounting') as HTMLButtonElement;
      if (submitAccountingBtn) {
        submitAccountingBtn.disabled = true;
        submitAccountingBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-2"></i> Procesando...`;
      }

      try {
        // Agrupar movimientos contables por cuenta PUC (account_id) para resumir el asiento contable
        const aggregateAccountingLines = (rawLines: any[]) => {
          const accMap = new Map<string, {
            account_id: string;
            third_party_id?: string;
            debit: number;
            credit: number;
            descriptions: string[];
            count: number;
            cross_doc_ref?: string;
            cross_doc_date?: string;
            due_date?: string;
            doc_cruce?: string;
            fecha_doc_cruce?: string;
            fecha_vencimiento?: string;
          }>();

          for (const line of rawLines) {
            if (!line.account_id) continue;
            const lineThirdId = line.third_party_id || thirdParty?.id || '';
            const key = `${line.account_id}_${lineThirdId}`;
            const docRef = line.cross_doc_ref || line.doc_cruce || '';
            const docDate = line.cross_doc_date || line.fecha_doc_cruce || '';
            const dueDate = line.due_date || line.fecha_vencimiento || '';

            if (accMap.has(key)) {
              const item = accMap.get(key)!;
              item.debit += line.debit || 0;
              item.credit += line.credit || 0;
              item.count += 1;
              if (line.description && !item.descriptions.includes(line.description)) {
                item.descriptions.push(line.description);
              }
              if (docRef && !item.cross_doc_ref) {
                item.cross_doc_ref = docRef;
                item.doc_cruce = docRef;
              }
              if (docDate && !item.cross_doc_date) {
                item.cross_doc_date = docDate;
                item.fecha_doc_cruce = docDate;
              }
              if (dueDate && !item.due_date) {
                item.due_date = dueDate;
                item.fecha_vencimiento = dueDate;
              }
              if (!item.third_party_id && lineThirdId) {
                item.third_party_id = lineThirdId;
              }
            } else {
              accMap.set(key, {
                account_id: line.account_id,
                third_party_id: lineThirdId,
                debit: line.debit || 0,
                credit: line.credit || 0,
                descriptions: line.description ? [line.description] : [],
                count: 1,
                cross_doc_ref: docRef,
                cross_doc_date: docDate,
                due_date: dueDate,
                doc_cruce: docRef,
                fecha_doc_cruce: docDate,
                fecha_vencimiento: dueDate
              });
            }
          }

          return Array.from(accMap.values()).map(item => {
            let desc = item.descriptions[0] || `Causación CDE — Doc ${d.number}`;
            if (item.count > 1) {
              const cleanBase = desc.split(':')[0] || 'Causación CDE';
              desc = `${cleanBase} (${item.count} ítems acumulados — Doc ${d.number})`;
            }
            return {
              account_id: item.account_id,
              third_party_id: item.third_party_id || thirdParty?.id || '',
              debit: Math.round(item.debit),
              credit: Math.round(item.credit),
              description: desc,
              cross_doc_ref: item.cross_doc_ref || '',
              cross_doc_date: item.cross_doc_date || '',
              due_date: item.due_date || '',
              doc_cruce: item.cross_doc_ref || '',
              fecha_doc_cruce: item.cross_doc_date || '',
              fecha_vencimiento: item.due_date || ''
            };
          });
        };

        const finalTxLines = aggregateAccountingLines(lines);
        const txRecord = await (window as any).API.createTransaction(txPayload, finalTxLines);

        if (inventoryItemsToProcess.length > 0) {
          try {
            const warehouses = await (window as any).pb.listAll('warehouses', { filter: 'active=true' });
            if (warehouses.length) {
              const warehouseId = warehouses[0].id;
              const today = (window as any).todayStr();
              const movType = isCreditNote ? 'SALIDA' : 'ENTRADA';
              const movNumber = await (window as any).API.getNextInventoryMovementNumber(today, movType);

              const mov = await (window as any).pb.create('inventory_movements', {
                number: movNumber,
                mov_type: movType,
                date: today,
                warehouse_id: warehouseId,
                third_party_id: thirdParty.id,
                notes: `Movimiento automático por CDE - Documento ${d.number}`,
                status: 'draft',
                tx_id: txRecord.id
              });

              for (let k = 0; k < inventoryItemsToProcess.length; k++) {
                const invIt = inventoryItemsToProcess[k];
                await (window as any).pb.create('inventory_movement_lines', {
                  movement_id: mov.id,
                  product_id: invIt.product_id,
                  qty: invIt.item.qty,
                  unit_cost: invIt.unit_cost !== undefined ? invIt.unit_cost : invIt.item.price,
                  notes: `SKU ERP: ${invIt.sku} | Doc XML ${d.number}`,
                  line_order: k + 1
                });
              }

              if (isApproved) {
                await (window as any).API.applyInventoryMovement(mov.id);
              }
            }
          } catch (errMov: any) {
            console.error('[CDE-INVENTARIOS] Error al procesar inventarios:', errMov);
            (window as any).showToast(`Advertencia: Transacción creada pero falló el ingreso de inventario: ${errMov.message}`, 'warning');
          }
        }

        await (window as any).pb.update('electronic_documents', d.id, {
          document_type: chosenDocType,
          status: 'contabilizado',
          processed: true,
          transaction_id: txRecord.id
        });

        if (isApproved) {
          (window as any).showToast(`Transacción ${txRecord.number || ''} contabilizada y aprobada exitosamente`, 'success');
        } else {
          (window as any).showToast(`Transacción ${txRecord.number || ''} guardada en Borrador. Pendiente de aprobación por Administrador o Contador.`, 'success');
        }
        (window as any).closeModal();

        renderDocumentosElectronicos();
      } catch (errTx: any) {
        (window as any).showToast(`Error al contabilizar: ${errTx.message}`, 'error');
        if (submitAccountingBtn) {
          submitAccountingBtn.disabled = false;
          submitAccountingBtn.innerHTML = `<i class="fas fa-receipt"></i> Contabilizar Transacción`;
        }
      }
    });

  } catch (err: any) {
    (window as any).showToast(err.message, 'error');
  }
}

// ──────────────────────────────────────────────────────────
// FUNCIONES AUXILIARES PARA AUTOCOMPLETES DINÁMICOS (MOUSE & TECLADO)
// ──────────────────────────────────────────────────────────

function setupDynamicAccountAutocomplete(
  inputEl: HTMLInputElement,
  hiddenEl: HTMLInputElement,
  resultsEl: HTMLElement,
  allAccounts: any[]
) {
  if (!inputEl || !resultsEl) return;

  let activeIndex = -1;

  const renderResults = () => {
    const query = inputEl.value.toLowerCase().trim();
    if (!query) {
      resultsEl.innerHTML = '';
      resultsEl.classList.add('hidden');
      activeIndex = -1;
      return;
    }

    const filtered = allAccounts.filter((a: any) =>
      a.code.startsWith(query) || a.name.toLowerCase().includes(query)
    ).slice(0, 15);

    if (!filtered.length) {
      resultsEl.innerHTML = `<div class="p-2.5 text-slate-400 text-center text-xs">No se encontraron cuentas PUC</div>`;
      resultsEl.classList.remove('hidden');
      activeIndex = -1;
      return;
    }

    resultsEl.innerHTML = filtered.map((a: any, idx: number) => `
      <div class="p-2 hover:bg-indigo-50 cursor-pointer border-b font-mono text-xs flex justify-between items-center transition cde-acc-opt ${idx === activeIndex ? 'bg-indigo-100 text-indigo-900 font-bold' : ''}" 
           data-index="${idx}" 
           data-code="${a.code}" 
           data-name="${(window as any).esc(a.name)}">
        <strong class="text-indigo-700 font-bold">${a.code}</strong>
        <span class="text-slate-600 text-right truncate max-w-48 ml-2 font-sans">${(window as any).esc(a.name)}</span>
      </div>
    `).join('');

    resultsEl.classList.remove('hidden');

    resultsEl.querySelectorAll('.cde-acc-opt').forEach((div: any) => {
      div.addEventListener('click', (e: any) => {
        e.stopPropagation();
        selectOption(div);
      });
      div.addEventListener('mouseenter', () => {
        resultsEl.querySelectorAll('.cde-acc-opt').forEach(el => el.classList.remove('bg-indigo-100', 'text-indigo-900', 'font-bold'));
        div.classList.add('bg-indigo-100', 'text-indigo-900', 'font-bold');
        activeIndex = parseInt(div.dataset.index || '0');
      });
    });
  };

  const selectOption = (optEl: HTMLElement) => {
    const code = optEl.getAttribute('data-code') || '';
    const name = optEl.getAttribute('data-name') || '';
    inputEl.value = `${code} — ${name}`;
    if (hiddenEl) hiddenEl.value = code;
    resultsEl.classList.add('hidden');
    activeIndex = -1;
  };

  inputEl.addEventListener('focus', renderResults);
  inputEl.addEventListener('input', () => {
    activeIndex = -1;
    renderResults();
  });

  inputEl.addEventListener('keydown', (e: KeyboardEvent) => {
    const items = resultsEl.querySelectorAll('.cde-acc-opt');
    if (resultsEl.classList.contains('hidden') || !items.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % items.length;
      updateHighlight(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + items.length) % items.length;
      updateHighlight(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && items[activeIndex]) {
        selectOption(items[activeIndex] as HTMLElement);
      } else if (items[0]) {
        selectOption(items[0] as HTMLElement);
      }
    } else if (e.key === 'Escape') {
      resultsEl.classList.add('hidden');
      activeIndex = -1;
    }
  });

  const updateHighlight = (items: NodeListOf<Element>) => {
    items.forEach((item, idx) => {
      if (idx === activeIndex) {
        item.classList.add('bg-indigo-100', 'text-indigo-900', 'font-bold');
        (item as HTMLElement).scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('bg-indigo-100', 'text-indigo-900', 'font-bold');
      }
    });
  };

  document.addEventListener('click', (e: any) => {
    if (!inputEl.contains(e.target) && !resultsEl.contains(e.target)) {
      resultsEl.classList.add('hidden');
      activeIndex = -1;
    }
  });
}

function setupDynamicProductAutocomplete(
  inputEl: HTMLInputElement,
  hiddenEl: HTMLInputElement,
  skuEl: HTMLInputElement,
  resultsEl: HTMLElement,
  productsList: any[],
  badgeEl?: HTMLElement | null,
  invAccInputEl?: HTMLInputElement | null,
  invAccCodeEl?: HTMLInputElement | null,
  allAccounts?: any[]
) {
  if (!inputEl || !resultsEl) return;

  let activeIndex = -1;

  const renderResults = () => {
    const query = inputEl.value.toLowerCase().trim();
    if (!query) {
      resultsEl.innerHTML = '';
      resultsEl.classList.add('hidden');
      activeIndex = -1;
      if (badgeEl) {
        badgeEl.className = 'text-[9px] px-1.5 py-0.2 rounded font-semibold bg-amber-50 text-amber-700 border border-amber-200';
        badgeEl.textContent = '★ Nuevo Producto';
      }
      return;
    }

    const filtered = productsList.filter((p: any) =>
      p.code.toLowerCase().includes(query) || p.name.toLowerCase().includes(query)
    ).slice(0, 15);

    if (!filtered.length) {
      resultsEl.innerHTML = `<div class="p-2.5 text-slate-500 text-center text-xs">Sin coincidencias exactas (se creará con SKU asignado)</div>`;
      resultsEl.classList.remove('hidden');
      activeIndex = -1;
      return;
    }

    resultsEl.innerHTML = filtered.map((p: any, idx: number) => `
      <div class="p-2 hover:bg-indigo-50/70 cursor-pointer border-b text-xs flex justify-between items-center transition cde-prod-opt ${idx === activeIndex ? 'bg-indigo-100 text-indigo-900 font-bold' : ''}" 
           data-index="${idx}" 
           data-id="${p.id}" 
           data-code="${p.code}" 
           data-name="${(window as any).esc(p.name)}">
        <div>
          <strong class="font-mono text-indigo-700 mr-1">[${p.code}]</strong>
          <span class="font-semibold text-slate-800">${(window as any).esc(p.name)}</span>
        </div>
        <span class="text-slate-500 font-mono text-[10px] ml-2">${(window as any).fmt(p.cost_price)}</span>
      </div>
    `).join('');

    resultsEl.classList.remove('hidden');

    resultsEl.querySelectorAll('.cde-prod-opt').forEach((div: any) => {
      div.addEventListener('click', (e: any) => {
        e.stopPropagation();
        selectOption(div);
      });
      div.addEventListener('mouseenter', () => {
        resultsEl.querySelectorAll('.cde-prod-opt').forEach(el => el.classList.remove('bg-indigo-100', 'text-indigo-900', 'font-bold'));
        div.classList.add('bg-indigo-100', 'text-indigo-900', 'font-bold');
        activeIndex = parseInt(div.dataset.index || '0');
      });
    });
  };

  const selectOption = (optEl: HTMLElement) => {
    const id = optEl.getAttribute('data-id') || '';
    const code = optEl.getAttribute('data-code') || '';
    const name = optEl.getAttribute('data-name') || '';
    inputEl.value = `${code} — ${name}`;
    if (hiddenEl) hiddenEl.value = id;
    if (skuEl) skuEl.value = code;

    // Actualizar badge visual a producto vinculado
    if (badgeEl) {
      badgeEl.className = 'text-[9px] px-1.5 py-0.2 rounded font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200';
      badgeEl.textContent = '✓ En Catálogo ERP';
    }

    // Si el producto seleccionado tiene cuenta de inventario en el catálogo, autocompletar la cuenta
    if (id && productsList.length && invAccInputEl && invAccCodeEl && allAccounts) {
      const prod = productsList.find((p: any) => p.id === id);
      if (prod && prod.inventory_account_id) {
        const acc = allAccounts.find((a: any) => a.id === prod.inventory_account_id);
        if (acc) {
          invAccInputEl.value = `${acc.code} — ${acc.name}`;
          invAccCodeEl.value = acc.code;
        }
      }
    }

    resultsEl.classList.add('hidden');
    activeIndex = -1;
  };

  inputEl.addEventListener('focus', renderResults);
  inputEl.addEventListener('input', () => {
    activeIndex = -1;
    if (hiddenEl) hiddenEl.value = '';
    if (badgeEl) {
      badgeEl.className = 'text-[9px] px-1.5 py-0.2 rounded font-semibold bg-amber-50 text-amber-700 border border-amber-200';
      badgeEl.textContent = '★ Nuevo Producto';
    }
    renderResults();
  });

  inputEl.addEventListener('keydown', (e: KeyboardEvent) => {
    const items = resultsEl.querySelectorAll('.cde-prod-opt');
    if (resultsEl.classList.contains('hidden') || !items.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % items.length;
      updateHighlight(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + items.length) % items.length;
      updateHighlight(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && items[activeIndex]) {
        selectOption(items[activeIndex] as HTMLElement);
      } else if (items[0]) {
        selectOption(items[0] as HTMLElement);
      }
    } else if (e.key === 'Escape') {
      resultsEl.classList.add('hidden');
      activeIndex = -1;
    }
  });

  const updateHighlight = (items: NodeListOf<Element>) => {
    items.forEach((item, idx) => {
      if (idx === activeIndex) {
        item.classList.add('bg-indigo-100', 'text-indigo-900', 'font-bold');
        (item as HTMLElement).scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('bg-indigo-100', 'text-indigo-900', 'font-bold');
      }
    });
  };

  document.addEventListener('click', (e: any) => {
    if (!inputEl.contains(e.target) && !resultsEl.contains(e.target)) {
      resultsEl.classList.add('hidden');
      activeIndex = -1;
    }
  });
}

async function saveOrUpdateRule(ruleType: string, keyValue: string, accountCode: string, description: string) {
  try {
    const existingRule = await (window as any).pb.list('homologation_rules', {
      filter: `rule_type="${ruleType}" && key_value="${keyValue}"`,
      perPage: 1
    });
    if (existingRule.items.length) {
      await (window as any).pb.update('homologation_rules', existingRule.items[0].id, { account_code: accountCode });
    } else {
      await (window as any).pb.create('homologation_rules', {
        rule_type: ruleType,
        key_value: keyValue,
        account_code: accountCode,
        description: description
      });
    }
  } catch (errRule) {
    console.warn('Aviso: no se pudo guardar regla de homologación:', errRule);
  }
}

// ──────────────────────────────────────────────────────────
// MODAL DE CONFIGURACIÓN CDE
// ──────────────────────────────────────────────────────────

async function openCdeSettingsModal(parentContainer: HTMLElement) {
  try {
    const [
      defExpense, defPayable, defInventory, defIva19, defIva5, defOtherTaxes, isImmediatePosting, rules, allAccounts,
      respDni, respFirstName, respLastName, respJobTitle, respDept, respEmail
    ] = await Promise.all([
      (window as any).API.getSetting('cde_default_expense_account').catch(() => '') || '519530',
      (window as any).API.getSetting('cde_default_payable_account').catch(() => '') || '220501',
      (window as any).API.getSetting('cde_default_inventory_account').catch(() => '') || '143501',
      (window as any).API.getSetting('cde_iva_19_account').catch(() => '') || '240810',
      (window as any).API.getSetting('cde_iva_5_account').catch(() => '') || '240805',
      (window as any).API.getSetting('cde_other_taxes_account').catch(() => '') || '240890',
      (window as any).API.getSetting('cde_immediate_posting').catch(() => '') === 'true',
      (window as any).pb.listAll('homologation_rules', { sort: '-id' }),
      (window as any).API.getAccounts(true),
      (window as any).API.getSetting('radian_responsible_dni').catch(() => ''),
      (window as any).API.getSetting('radian_responsible_first_name').catch(() => ''),
      (window as any).API.getSetting('radian_responsible_last_name').catch(() => ''),
      (window as any).API.getSetting('radian_responsible_job_title').catch(() => ''),
      (window as any).API.getSetting('radian_responsible_department').catch(() => ''),
      (window as any).API.getSetting('radian_responsible_email').catch(() => '')
    ]);

    const htmlBody = `
      <div class="space-y-4 text-xs">
        <div class="flex border-b" style="border-color: #E2E8F0;">
          <button class="px-4 py-2 font-bold border-b-2" id="tab-cde-defaults" style="border-color: #7C3AED; color: #7C3AED;" onclick="window._cdeSwitchTab(0)">Cuentas por Defecto</button>
          <button class="px-4 py-2 font-bold border-b-2 border-transparent text-slate-500" id="tab-cde-rules" onclick="window._cdeSwitchTab(1)">Reglas Guardadas (${rules.length})</button>
          <button class="px-4 py-2 font-bold border-b-2 border-transparent text-slate-500" id="tab-cde-responsible" onclick="window._cdeSwitchTab(2)">Responsable RADIAN</button>
        </div>

        <!-- Panel 1: Defaults -->
        <div id="panel-cde-defaults" class="space-y-3 pt-2">
          <p class="text-slate-500 mb-2">Define las cuentas PUC predeterminadas que se sugerirán o utilizarán automáticamente al procesar compras, inventarios y servicios.</p>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="form-group relative">
              <label class="block font-semibold mb-1">Cuenta de Gasto Predeterminada</label>
              <input type="text" id="cde-cfg-expense-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${defExpense}">
              <input type="hidden" id="cde-cfg-expense-code" value="${defExpense}">
              <div id="cde-cfg-expense-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
            </div>

            <div class="form-group relative">
              <label class="block font-semibold mb-1">Cuenta de Inventario Predeterminada</label>
              <input type="text" id="cde-cfg-inventory-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${defInventory}">
              <input type="hidden" id="cde-cfg-inventory-code" value="${defInventory}">
              <div id="cde-cfg-inventory-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
            </div>

            <div class="form-group relative">
              <label class="block font-semibold mb-1">Cuenta de Proveedores (CxP)</label>
              <input type="text" id="cde-cfg-payable-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${defPayable}">
              <input type="hidden" id="cde-cfg-payable-code" value="${defPayable}">
              <div id="cde-cfg-payable-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
            </div>
          </div>

          <div class="border-t pt-3 mt-3" style="border-color: #E2E8F0;">
            <span class="block font-bold text-slate-700 mb-2">Configuración de Cuentas de Impuestos por Tarifa:</span>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div class="form-group relative">
                <label class="block font-semibold mb-1">IVA del 19%</label>
                <input type="text" id="cde-cfg-iva19-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${defIva19}">
                <input type="hidden" id="cde-cfg-iva19-code" value="${defIva19}">
                <div id="cde-cfg-iva19-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
              </div>

              <div class="form-group relative">
                <label class="block font-semibold mb-1">IVA del 5%</label>
                <input type="text" id="cde-cfg-iva5-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${defIva5}">
                <input type="hidden" id="cde-cfg-iva5-code" value="${defIva5}">
                <div id="cde-cfg-iva5-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
              </div>

              <div class="form-group relative">
                <label class="block font-semibold mb-1">Otros Impuestos</label>
                <input type="text" id="cde-cfg-other-taxes-search" class="form-input w-full" placeholder="Buscar cuenta..." value="${defOtherTaxes}">
                <input type="hidden" id="cde-cfg-other-taxes-code" value="${defOtherTaxes}">
                <div id="cde-cfg-other-taxes-results" class="autocomplete-results hidden absolute z-50 left-0 right-0 max-h-40 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg top-full mt-1"></div>
              </div>
            </div>
          </div>

          <div class="border-t pt-3 mt-3 space-y-2" style="border-color: #E2E8F0;">
            <span class="block font-bold text-slate-700 mb-1">Aprobación y Contabilización Directa:</span>
            <label class="flex items-start gap-3 cursor-pointer select-none text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 hover:bg-slate-100 transition">
              <input type="checkbox" id="cde-cfg-immediate-posting" ${isImmediatePosting ? 'checked' : ''} class="w-4 h-4 mt-0.5 accent-indigo-600">
              <div>
                <span class="font-bold text-slate-800 text-xs">Contabilización directa / Aprobación automática</span>
                <p class="text-[11px] text-slate-500 font-normal mt-0.5">Si está activado y el usuario tiene rol de Administrador o Contador, los comprobantes y movimientos de inventario se aprueban inmediatamente (estado Activo). Si está desactivado, se guardan en estado <strong>Borrador</strong> para su debida revisión y visto bueno contable.</p>
              </div>
            </label>
          </div>
        </div>

        <!-- Panel 2: Rules -->
        <div id="panel-cde-rules" class="hidden pt-2 space-y-2">
          <p class="text-slate-500 mb-2">Aquí puedes ver y eliminar las reglas de homologación que el sistema ha "aprendido" al asociar proveedores con cuentas contables o códigos SKU de producto.</p>
          <div class="max-h-64 overflow-y-auto border rounded-lg" style="border-color: #E2E8F0;">
            <table class="data-table w-full text-left" style="font-size: 11px;">
              <thead>
                <tr class="bg-slate-50">
                  <th class="p-2 border-b">Tipo / Clave</th>
                  <th class="p-2 border-b">Cuenta / SKU Asignado</th>
                  <th class="p-2 border-b text-center" style="width: 60px;">Acción</th>
                </tr>
              </thead>
              <tbody>
                ${rules.length ? rules.map((r: any) => `
                  <tr class="hover:bg-slate-50" id="row-rule-${r.id}">
                    <td class="p-2 border-b font-semibold">
                      <span class="badge badge-blue text-[9px] uppercase mr-1">${r.rule_type}</span>
                      ${(window as any).esc(r.key_value)} 
                      <span class="block text-slate-400 font-normal">${(window as any).esc(r.description || 'Regla homologada')}</span>
                    </td>
                    <td class="p-2 border-b font-mono font-bold">${(window as any).esc(r.account_code)}</td>
                    <td class="p-2 border-b text-center">
                      <button class="p-1 text-red-500 hover:text-red-700 transition" onclick="window.deleteCdeRule('${r.id}')" title="Eliminar regla">
                        <i class="fas fa-trash-can"></i>
                      </button>
                    </td>
                  </tr>
                `).join('') : `
                  <tr>
                    <td colspan="3" class="text-center py-6 text-slate-400">No hay reglas de homologación registradas aún.</td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Panel 3: Responsable RADIAN -->
        <div id="panel-cde-responsible" class="hidden pt-2 space-y-3">
          <div class="p-3 bg-violet-50 rounded-xl border border-violet-200 text-violet-950">
            <div class="font-bold mb-1 flex items-center gap-1.5"><i class="fas fa-user-shield text-violet-700"></i> Responsable Legal de Eventos RADIAN</div>
            <p class="text-[11px] text-slate-600">Persona natural autorizada por la empresa para certificar acuses de recibo y recibo de bienes ante la DIAN (Res. 000085 de 2022).</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Cédula de Ciudadanía (DNI) *</label>
              <input type="text" id="cde-cfg-resp-dni" class="form-input w-full text-xs" placeholder="Ej: 1130636393" value="${(window as any).esc(respDni || '')}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Correo Electrónico</label>
              <input type="email" id="cde-cfg-resp-email" class="form-input w-full text-xs" placeholder="Ej: contacto@empresa.com" value="${(window as any).esc(respEmail || '')}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Nombres *</label>
              <input type="text" id="cde-cfg-resp-first-name" class="form-input w-full text-xs" placeholder="Ej: Julian" value="${(window as any).esc(respFirstName || '')}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Apellidos *</label>
              <input type="text" id="cde-cfg-resp-last-name" class="form-input w-full text-xs" placeholder="Ej: Espinosa Arrubla" value="${(window as any).esc(respLastName || '')}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Cargo u Ocupación</label>
              <input type="text" id="cde-cfg-resp-job-title" class="form-input w-full text-xs" placeholder="Ej: Representante Legal / Contador" value="${(window as any).esc(respJobTitle || 'Representante Legal / Contador')}">
            </div>
            <div>
              <label class="block font-semibold mb-1 text-slate-700">Área o Departamento</label>
              <input type="text" id="cde-cfg-resp-dept" class="form-input w-full text-xs" placeholder="Ej: Contabilidad / Dirección" value="${(window as any).esc(respDept || 'Contabilidad')}">
            </div>
          </div>

          <!-- Estado y Vinculación con DIAN API -->
          <div class="mt-4 pt-3 border-t border-violet-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-violet-50/70 p-3.5 rounded-xl border border-violet-200">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wider text-violet-700 mb-0.5">Estado en Proveedor Tecnológico DIAN (DIAN API)</div>
              <div id="matias-sync-status-indicator" class="flex items-center gap-1.5 mt-1">
                <span class="badge bg-slate-100 text-slate-500 text-[11px]"><i class="fas fa-spinner fa-spin mr-1"></i>Consultando DIAN API...</span>
              </div>
            </div>
            <div>
              <button type="button" id="btn-sync-matias-person" class="btn btn-sm btn-outline border-violet-400 text-violet-700 hover:bg-violet-600 hover:text-white text-xs py-1.5 px-3 rounded-lg flex items-center gap-1.5 font-semibold transition active:scale-98">
                <i class="fas fa-cloud-arrow-up"></i>Vincular Firmante en DIAN API
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    const htmlFooter = `
      <div class="flex gap-2">
        <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-primary" id="btn-cde-save-settings"><i class="fas fa-floppy-disk mr-1"></i>Guardar Cambios</button>
      </div>
    `;

    (window as any).openModal('Configuración del CDE', htmlBody, htmlFooter, false);

    (window as any)._cdeSwitchTab = (tabIdx: number) => {
      const defTab = document.getElementById('tab-cde-defaults');
      const rulesTab = document.getElementById('tab-cde-rules');
      const defPanel = document.getElementById('panel-cde-defaults');
      const rulesPanel = document.getElementById('panel-cde-rules');

      const respTab = document.getElementById('tab-cde-responsible');
      const respPanel = document.getElementById('panel-cde-responsible');

      const tabs = [defTab, rulesTab, respTab];
      const panels = [defPanel, rulesPanel, respPanel];

      tabs.forEach((t, i) => {
        if (i === tabIdx) {
          t?.classList.add('border-b-2');
          t?.classList.remove('border-transparent', 'text-slate-500');
          t?.setAttribute('style', 'border-color: #7C3AED; color: #7C3AED;');
        } else {
          t?.classList.remove('border-b-2');
          t?.classList.add('border-transparent', 'text-slate-500');
          t?.removeAttribute('style');
        }
      });

      panels.forEach((p, i) => {
        if (i === tabIdx) {
          p?.classList.remove('hidden');
        } else {
          p?.classList.add('hidden');
        }
      });
    };

    (window as any).deleteCdeRule = async (ruleId: string) => {
      if (confirm('¿Estás seguro de eliminar esta regla de homologación contable? El sistema tendrá que volver a aprender la cuenta o SKU.')) {
        try {
          await (window as any).pb.delete('homologation_rules', ruleId);
          document.getElementById(`row-rule-${ruleId}`)?.remove();
          (window as any).showToast('Regla eliminada correctamente', 'success');
        } catch (errDel: any) {
          (window as any).showToast(`Error al eliminar: ${errDel.message}`, 'error');
        }
      }
    };

    // Vincular autocompletes dinámicos para el modal de configuración CDE
    setupDynamicAccountAutocomplete(
      document.getElementById('cde-cfg-expense-search') as HTMLInputElement,
      document.getElementById('cde-cfg-expense-code') as HTMLInputElement,
      document.getElementById('cde-cfg-expense-results') as HTMLElement,
      allAccounts
    );
    setupDynamicAccountAutocomplete(
      document.getElementById('cde-cfg-inventory-search') as HTMLInputElement,
      document.getElementById('cde-cfg-inventory-code') as HTMLInputElement,
      document.getElementById('cde-cfg-inventory-results') as HTMLElement,
      allAccounts
    );
    setupDynamicAccountAutocomplete(
      document.getElementById('cde-cfg-payable-search') as HTMLInputElement,
      document.getElementById('cde-cfg-payable-code') as HTMLInputElement,
      document.getElementById('cde-cfg-payable-results') as HTMLElement,
      allAccounts
    );
    setupDynamicAccountAutocomplete(
      document.getElementById('cde-cfg-iva19-search') as HTMLInputElement,
      document.getElementById('cde-cfg-iva19-code') as HTMLInputElement,
      document.getElementById('cde-cfg-iva19-results') as HTMLElement,
      allAccounts
    );
    setupDynamicAccountAutocomplete(
      document.getElementById('cde-cfg-iva5-search') as HTMLInputElement,
      document.getElementById('cde-cfg-iva5-code') as HTMLInputElement,
      document.getElementById('cde-cfg-iva5-results') as HTMLElement,
      allAccounts
    );
    setupDynamicAccountAutocomplete(
      document.getElementById('cde-cfg-other-taxes-search') as HTMLInputElement,
      document.getElementById('cde-cfg-other-taxes-code') as HTMLInputElement,
      document.getElementById('cde-cfg-other-taxes-results') as HTMLElement,
      allAccounts
    );

    // Consulta de estado de vinculación del responsable en MATIAS API
    const checkMatiasPersonStatus = async () => {
      const container = document.getElementById('matias-sync-status-indicator');
      if (!container) return;
      try {
        const baseUrl = (window as any).pb?.baseUrl || (window as any).PB_URL || window.location.origin;
        const authToken = (window as any).pb?.authToken || '';
        const res = await fetch(`${baseUrl}/api/radian/reception-person-status`, {
          headers: authToken ? { 'Authorization': `Bearer ${authToken}` } : {}
        });
        const data = await res.json();
        if (data.success && data.linked && data.default_person) {
          const p = data.default_person;
          container.innerHTML = `
            <span class="badge bg-emerald-100 text-emerald-800 text-[11px] font-semibold border border-emerald-300 flex items-center gap-1">
              <i class="fas fa-circle-check text-emerald-600"></i>Vinculado como Firmante Principal: <strong>${(window as any).esc(p.first_name)} ${(window as any).esc(p.last_name)}</strong> (CC: ${(window as any).esc(p.dni)})
            </span>
          `;
        } else {
          container.innerHTML = `
            <span class="badge bg-amber-100 text-amber-800 text-[11px] font-semibold border border-amber-300 flex items-center gap-1">
              <i class="fas fa-triangle-exclamation text-amber-600"></i>Sin vincular en DIAN API. Presione el botón lateral para sincronizar.
            </span>
          `;
        }
      } catch (_) {
        container.innerHTML = `
          <span class="badge bg-slate-100 text-slate-500 text-[11px]">No se pudo verificar el estado con DIAN API</span>
        `;
      }
    };

    checkMatiasPersonStatus();

    // Listener para el botón "Vincular Firmante en DIAN API"
    document.getElementById('btn-sync-matias-person')?.addEventListener('click', async () => {
      const btn = document.getElementById('btn-sync-matias-person') as HTMLButtonElement;
      const dni = (document.getElementById('cde-cfg-resp-dni') as HTMLInputElement)?.value.trim();
      const fn = (document.getElementById('cde-cfg-resp-first-name') as HTMLInputElement)?.value.trim();
      const ln = (document.getElementById('cde-cfg-resp-last-name') as HTMLInputElement)?.value.trim();
      const email = (document.getElementById('cde-cfg-resp-email') as HTMLInputElement)?.value.trim();
      const job = (document.getElementById('cde-cfg-resp-job-title') as HTMLInputElement)?.value.trim();
      const dept = (document.getElementById('cde-cfg-resp-dept') as HTMLInputElement)?.value.trim();

      if (!dni || !fn) {
        return (window as any).showToast('Cédula y Nombres del responsable son obligatorios para vincular.', 'error');
      }

      const origText = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `<i class="fas fa-spinner fa-spin mr-1"></i>Vinculando en DIAN API...`;

      try {
        // Guardar primero en settings local
        await Promise.all([
          (window as any).API.setSetting('radian_responsible_dni', dni),
          (window as any).API.setSetting('radian_responsible_first_name', fn),
          (window as any).API.setSetting('radian_responsible_last_name', ln),
          (window as any).API.setSetting('radian_responsible_email', email),
          (window as any).API.setSetting('radian_responsible_job_title', job),
          (window as any).API.setSetting('radian_responsible_department', dept)
        ]);

        const baseUrl = (window as any).pb?.baseUrl || (window as any).PB_URL || window.location.origin;
        const authToken = (window as any).pb?.authToken || '';
        const res = await fetch(`${baseUrl}/api/radian/sync-reception-person`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {})
          },
          body: JSON.stringify({
            dni,
            first_name: fn,
            last_name: ln,
            email,
            job_title: job,
            department: dept
          })
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Error al vincular persona en DIAN API');
        }

        (window as any).showToast(data.message || 'Firmante vinculado exitosamente en DIAN API.', 'success');
        await checkMatiasPersonStatus();
      } catch (err: any) {
        (window as any).showToast(`Error al sincronizar firmante: ${err.message}`, 'error');
      } finally {
        btn.disabled = false;
        btn.innerHTML = origText;
      }
    });

    document.getElementById('btn-cde-save-settings')?.addEventListener('click', async () => {
      const expenseInput = document.getElementById('cde-cfg-expense-search') as HTMLInputElement;
      const inventoryInput = document.getElementById('cde-cfg-inventory-search') as HTMLInputElement;
      const payableInput = document.getElementById('cde-cfg-payable-search') as HTMLInputElement;
      const iva19Input = document.getElementById('cde-cfg-iva19-search') as HTMLInputElement;
      const iva5Input = document.getElementById('cde-cfg-iva5-search') as HTMLInputElement;
      const otherTaxesInput = document.getElementById('cde-cfg-other-taxes-search') as HTMLInputElement;

      const expenseVal = expenseInput.value.split('—')[0].trim();
      const inventoryVal = inventoryInput.value.split('—')[0].trim();
      const payableVal = payableInput.value.split('—')[0].trim();
      const iva19Val = iva19Input.value.split('—')[0].trim();
      const iva5Val = iva5Input.value.split('—')[0].trim();
      const otherTaxesVal = otherTaxesInput.value.split('—')[0].trim();
      const immediatePostingVal = (document.getElementById('cde-cfg-immediate-posting') as HTMLInputElement)?.checked ? 'true' : 'false';

      if (!expenseVal || !inventoryVal || !payableVal || !iva19Val || !iva5Val || !otherTaxesVal) {
        return (window as any).showToast('Todas las cuentas PUC de configuración son obligatorias.', 'error');
      }

      try {
        await Promise.all([
          (window as any).API.setSetting('cde_default_expense_account', expenseVal),
          (window as any).API.setSetting('cde_default_inventory_account', inventoryVal),
          (window as any).API.setSetting('cde_default_payable_account', payableVal),
          (window as any).API.setSetting('cde_iva_19_account', iva19Val),
          (window as any).API.setSetting('cde_iva_5_account', iva5Val),
          (window as any).API.setSetting('cde_other_taxes_account', otherTaxesVal),
          (window as any).API.setSetting('cde_immediate_posting', immediatePostingVal),
          (window as any).API.setSetting('radian_responsible_dni', (document.getElementById('cde-cfg-resp-dni') as HTMLInputElement)?.value.trim() || ''),
          (window as any).API.setSetting('radian_responsible_first_name', (document.getElementById('cde-cfg-resp-first-name') as HTMLInputElement)?.value.trim() || ''),
          (window as any).API.setSetting('radian_responsible_last_name', (document.getElementById('cde-cfg-resp-last-name') as HTMLInputElement)?.value.trim() || ''),
          (window as any).API.setSetting('radian_responsible_job_title', (document.getElementById('cde-cfg-resp-job-title') as HTMLInputElement)?.value.trim() || ''),
          (window as any).API.setSetting('radian_responsible_department', (document.getElementById('cde-cfg-resp-dept') as HTMLInputElement)?.value.trim() || ''),
          (window as any).API.setSetting('radian_responsible_email', (document.getElementById('cde-cfg-resp-email') as HTMLInputElement)?.value.trim() || '')
        ]);

        (window as any).showToast('Configuración del CDE guardada con éxito', 'success');
        (window as any).closeModal();

        renderDocumentosElectronicos(parentContainer);
      } catch (saveErr: any) {
        (window as any).showToast(`Error al guardar configuración: ${saveErr.message}`, 'error');
      }
    });

  } catch (err: any) {
    (window as any).showToast(`Error al cargar configuración: ${err.message}`, 'error');
  }
}

async function approveCdeTx(docId: string, txId: string) {
  const userRole = ((window as any).pb.currentUser?.role || '').toLowerCase();
  const canApprove = (window as any).can ? (window as any).can('canApprove') : ['superadmin', 'administrador', 'admin', 'contador'].includes(userRole);
  if (!canApprove) {
    return (window as any).showToast('Solo el contador o administrador pueden aprobar transacciones contables.', 'error');
  }

  try {
    const tx = await (window as any).API.approveTx(txId);

    // Si hay movimientos de inventario en borrador vinculados, aplicarlos
    const invMovs = await (window as any).pb.listAll('inventory_movements', {
      filter: `tx_id = "${txId}" && status = "draft"`
    }).catch(() => []);

    for (const mov of invMovs) {
      try {
        await (window as any).API.applyInventoryMovement(mov.id);
      } catch (errMov: any) {
        console.warn('Advertencia al aplicar movimiento de inventario al aprobar:', errMov);
      }
    }

    (window as any).showToast(`Transacción ${tx.number || ''} aprobada exitosamente y contabilizada en libros.`, 'success');
    renderDocumentosElectronicos();
  } catch (err: any) {
    (window as any).showToast(`Error al aprobar transacción: ${err.message}`, 'error');
  }
}

async function reverseDocContabilization(docId: string) {
  const userRole = ((window as any).pb.currentUser?.role || '').toLowerCase();
  const isAdmin = ['superadmin', 'administrador', 'admin', 'contador'].includes(userRole);
  if (!isAdmin) {
    return (window as any).showToast('Solo los usuarios administradores o contadores pueden reversar contabilizaciones.', 'error');
  }

  if (!confirm('¿Estás seguro de reversar la contabilización de este documento? Esto eliminará la transacción contable del PUC y revertirá/eliminará cualquier movimiento de inventario asociado.')) {
    return;
  }

  try {
    const d = await (window as any).pb.get('electronic_documents', docId);
    if (!d.transaction_id) {
      return (window as any).showToast('El documento no tiene una transacción asociada.', 'warning');
    }

    const invMovs = await (window as any).pb.listAll('inventory_movements', {
      filter: `tx_id = "${d.transaction_id}"`
    });

    for (const mov of invMovs) {
      try {
        if (mov.status === 'applied') {
          await (window as any).API.voidInventoryMovement(mov.id, 'Reversión automática de CDE');
        }
        await (window as any).pb.delete('inventory_movements', mov.id);
      } catch (errMov) {
        console.warn('Advertencia al anular movimiento de inventario:', errMov);
      }
    }

    await (window as any).pb.delete('transactions', d.transaction_id);

    await (window as any).pb.update('electronic_documents', d.id, {
      status: 'pendiente',
      processed: false,
      transaction_id: ''
    });

    (window as any).showToast('Contabilización reversada correctamente.', 'success');

    renderDocumentosElectronicos();
  } catch (err: any) {
    (window as any).showToast(`Error al reversar: ${err.message}`, 'error');
  }
}

// ──────────────────────────────────────────────────────────
// BUZÓN TRIBUTARIO & EVENTOS RADIAN (MATIAS API)
// ──────────────────────────────────────────────────────────

async function syncImapInbox() {
  const btn = document.getElementById('btn-sync-imap') as HTMLButtonElement;
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<i class="fas fa-spinner fa-spin mr-1.5"></i>Sincronizando buzón...`;
  }
  (window as any).showToast('Conectando al servidor IMAP y analizando facturas XML adjuntas...', 'info');

  try {
    const data = await (window as any).pb.send('/api/radian/sync-email', { method: 'POST' });
    if (!data || !data.success) {
      throw new Error(data?.error || 'Error al sincronizar buzón IMAP.');
    }
    (window as any).showToast(data.message || `Buzón sincronizado. Nuevas: ${data.importedCount}, Existentes: ${data.existingCount}`, 'success');
    renderDocumentosElectronicos();
  } catch (err: any) {
    const errorMsg = err?.data?.error || err?.data?.message || err?.message || 'Error desconocido';
    (window as any).showToast(`Error IMAP: ${errorMsg}`, 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<i class="fas fa-inbox mr-1.5"></i>Sincronizar Correo`;
    }
  }
}

function openExcelImportModal() {
  const htmlBody = `
    <div class="space-y-4 text-xs">
      <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-900 leading-relaxed">
        <i class="fas fa-info-circle mr-1.5 text-blue-600"></i>
        Descargue el archivo Excel de <strong>Documentos Recibidos</strong> desde el portal <strong>DIAN Muisca</strong> (Menú Facturación Electrónica -> Documentos Recibidos -> Descargar Excel). Al procesarlo, el sistema validará los CUFEs y los incorporará al buzón tributario oficial.
      </div>
      <div id="excel-drop-zone" class="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center cursor-pointer hover:bg-slate-50 transition">
        <i class="fas fa-file-excel text-4xl text-emerald-600 mb-2"></i>
        <p class="font-bold text-slate-700">Arrastre su archivo Excel (.xlsx / .xls) aquí</p>
        <p class="text-slate-400 text-[11px] mt-1">O haga clic para seleccionarlo desde su equipo</p>
        <input type="file" id="excel-file-input" accept=".xlsx,.xls" class="hidden">
      </div>
      <div id="excel-file-name" class="hidden text-xs text-emerald-700 font-semibold p-2 bg-emerald-50 rounded-lg border border-emerald-200"></div>
    </div>
  `;

  const htmlFooter = `
    <div class="flex gap-2">
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-submit-excel-import" disabled>
        <i class="fas fa-upload mr-1"></i>Procesar Excel DIAN
      </button>
    </div>
  `;

  (window as any).openModal('Importación Masiva de Facturas desde Excel DIAN', htmlBody, htmlFooter, false);

  let selectedFile: File | null = null;
  const dropZone = document.getElementById('excel-drop-zone');
  const fileInput = document.getElementById('excel-file-input') as HTMLInputElement;
  const fileNameDiv = document.getElementById('excel-file-name');
  const submitBtn = document.getElementById('btn-submit-excel-import') as HTMLButtonElement;

  const onFile = (file: File) => {
    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      return (window as any).showToast('Seleccione un archivo Excel válido (.xlsx o .xls)', 'warning');
    }
    selectedFile = file;
    if (fileNameDiv) {
      fileNameDiv.textContent = `Archivo seleccionado: ${file.name} (${Math.round(file.size / 1024)} KB)`;
      fileNameDiv.classList.remove('hidden');
    }
    if (submitBtn) submitBtn.disabled = false;
  };

  dropZone?.addEventListener('click', () => fileInput?.click());
  fileInput?.addEventListener('change', (e: any) => {
    if (e.target.files?.[0]) onFile(e.target.files[0]);
  });
  dropZone?.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.style.borderColor = '#10B981'; });
  dropZone?.addEventListener('dragleave', () => { dropZone.style.borderColor = '#CBD5E1'; });
  dropZone?.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = '#CBD5E1';
    if (e.dataTransfer?.files?.[0]) onFile(e.dataTransfer.files[0]);
  });

  submitBtn?.addEventListener('click', async () => {
    if (!selectedFile) return;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-1"></i>Transmitiendo a la DIAN...`;

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64Data = (reader.result as string).split(',')[1];
          const baseUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
          const res = await fetch(`${baseUrl}/api/radian/import-excel`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ document_base64: base64Data })
          });
          const result = await res.json();
          if (!res.ok || !result.success) {
            throw new Error(result.error || 'Error procesando el archivo Excel.');
          }
          (window as any).closeModal();
          (window as any).showToast(result.message || 'Excel procesado con éxito.', 'success');
          renderDocumentosElectronicos();
        } catch (err: any) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<i class="fas fa-upload mr-1"></i>Procesar Excel DIAN`;
          (window as any).showToast(`Error: ${err.message}`, 'error');
        }
      };
      reader.readAsDataURL(selectedFile);
    } catch (err: any) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<i class="fas fa-upload mr-1"></i>Procesar Excel DIAN`;
      (window as any).showToast(`Error de lectura: ${err.message}`, 'error');
    }
  });
}

function openCufeImportModal() {
  const htmlBody = `
    <div class="space-y-4 text-xs">
      <p class="text-slate-500">Ingrese el CUFE (Código Único de Factura Electrónica) o TrackID del documento para solicitar su consulta y vinculación ante la DIAN.</p>
      <div>
        <label class="block font-bold mb-1 text-slate-700">CUFE / TrackID *</label>
        <textarea id="cufe-import-input" class="form-input w-full font-mono text-xs h-24" placeholder="Pegue aquí el CUFE alfanumérico (ej: ad20e8c21f359c96...)"></textarea>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block font-bold mb-1 text-slate-700">Número de Factura (Opcional)</label>
          <input type="text" id="cufe-import-num" class="form-input w-full text-xs" placeholder="Ej: SETP123">
        </div>
        <div>
          <label class="block font-bold mb-1 text-slate-700">Nombre del Emisor (Opcional)</label>
          <input type="text" id="cufe-import-name" class="form-input w-full text-xs" placeholder="Ej: PROVEEDOR S.A.S.">
        </div>
      </div>
    </div>
  `;

  const htmlFooter = `
    <div class="flex gap-2">
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-submit-cufe-import">
        <i class="fas fa-check mr-1"></i>Importar a Buzón
      </button>
    </div>
  `;

  (window as any).openModal('Importar Factura por CUFE', htmlBody, htmlFooter, false);

  document.getElementById('btn-submit-cufe-import')?.addEventListener('click', async () => {
    const cufe = (document.getElementById('cufe-import-input') as HTMLTextAreaElement)?.value.trim();
    const number = (document.getElementById('cufe-import-num') as HTMLInputElement)?.value.trim();
    const supplier_name = (document.getElementById('cufe-import-name') as HTMLInputElement)?.value.trim();

    if (!cufe) {
      return (window as any).showToast('Debe ingresar un CUFE válido.', 'warning');
    }

    const btn = document.getElementById('btn-submit-cufe-import') as HTMLButtonElement;
    btn.disabled = true;
    btn.innerHTML = `<i class="fas fa-spinner fa-spin mr-1"></i>Consultando...`;

    try {
      const baseUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
      const res = await fetch(`${baseUrl}/api/radian/import-cufe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cufe, number, supplier_name })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'No se pudo importar el documento.');
      }
      (window as any).closeModal();
      (window as any).showToast(data.message || 'Factura importada correctamente.', 'success');
      renderDocumentosElectronicos();
    } catch (err: any) {
      btn.disabled = false;
      btn.innerHTML = `<i class="fas fa-check mr-1"></i>Importar a Buzón`;
      (window as any).showToast(`Error: ${err.message}`, 'error');
    }
  });
}

/**
 * Modal táctil para la sincronización oficial de documentos DIAN mediante Token de Acceso Único
 */
function openDianTokenSyncModal() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const firstDayOfMonth = `${yyyy}-${mm}-01`;
  const todayStr = `${yyyy}-${mm}-${dd}`;

  // Cálculo mes anterior
  const prevMonthDate = new Date(yyyy, now.getMonth() - 1, 1);
  const prevMonthEnd = new Date(yyyy, now.getMonth(), 0);
  const prevMonthFrom = `${prevMonthDate.getFullYear()}-${String(prevMonthDate.getMonth() + 1).padStart(2, '0')}-01`;
  const prevMonthTo = `${prevMonthEnd.getFullYear()}-${String(prevMonthEnd.getMonth() + 1).padStart(2, '0')}-${String(prevMonthEnd.getDate()).padStart(2, '0')}`;

  const htmlBody = `
    <div class="space-y-4 text-xs" id="dian-token-modal-content">
      <!-- Explicativo Normativo y Operativo -->
      <div class="p-3.5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl flex items-start gap-3">
        <div class="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
          <i class="fas fa-key text-sm"></i>
        </div>
        <div class="leading-relaxed text-slate-700">
          <div class="font-bold text-blue-950 text-xs mb-0.5">Autenticación Segura mediante Token Único DIAN</div>
          Pegue el enlace oficial o código Token enviado al correo del Representante Legal tras solicitar el ingreso en 
          <strong class="text-blue-700">catalogo-vpfe.dian.gov.co</strong>. GRAVY establecerá la sesión autenticada y conciliará los documentos oficiales directamente en su buzón tributario.
        </div>
      </div>

      <!-- Campo de Entrada del Token -->
      <div class="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
        <div class="flex items-center justify-between">
          <label class="block font-bold text-slate-800 text-xs">
            <i class="fas fa-link text-indigo-500 mr-1"></i>Enlace de Acceso / Token DIAN *
          </label>
          <button type="button" id="btn-paste-dian-token" class="text-[11px] text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 transition">
            <i class="fas fa-paste"></i>Pegar del Portapapeles
          </button>
        </div>
        <textarea id="dian-token-input" rows="3" 
          class="form-input w-full font-mono text-xs p-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" 
          placeholder="Pegue aquí el enlace completo recibido (ej: https://catalogo-vpfe.dian.gov.co/User/AuthToken?token=... o el GUID)"></textarea>
        <p class="text-[11px] text-slate-400">
          <i class="fas fa-clock mr-1"></i>Vigencia DIAN: Recuerde que el token vence a los 60 minutos o tras ser consumido en otra ventana.
        </p>
      </div>

      <!-- Selector de Tipo de Documentos y Fechas -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <!-- Grupo de Documentos -->
        <div class="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
          <label class="block font-bold text-slate-800 text-xs">
            <i class="fas fa-folder-tree text-amber-500 mr-1"></i>Grupo de Documentos
          </label>
          <div class="space-y-1.5 pt-1">
            <label class="flex items-center gap-2 cursor-pointer p-1.5 rounded-lg hover:bg-slate-50 transition">
              <input type="radio" name="dian-doc-group" value="received" checked class="text-blue-600 focus:ring-blue-500">
              <span class="font-medium text-slate-700">Documentos Recibidos (Compras)</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer p-1.5 rounded-lg hover:bg-slate-50 transition">
              <input type="radio" name="dian-doc-group" value="sent" class="text-blue-600 focus:ring-blue-500">
              <span class="font-medium text-slate-700">Documentos Emitidos (Ventas)</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer p-1.5 rounded-lg hover:bg-slate-50 transition">
              <input type="radio" name="dian-doc-group" value="all" class="text-blue-600 focus:ring-blue-500">
              <span class="font-medium text-slate-700">Todos (Conciliación Global)</span>
            </label>
          </div>
        </div>

        <!-- Rango de Fechas con Presets -->
        <div class="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
          <label class="block font-bold text-slate-800 text-xs">
            <i class="fas fa-calendar-day text-blue-500 mr-1"></i>Rango de Fechas
          </label>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <span class="text-[10px] text-slate-400 font-semibold block mb-0.5">Desde</span>
              <input type="date" id="dian-sync-from" class="form-input w-full text-xs" value="${firstDayOfMonth}">
            </div>
            <div>
              <span class="text-[10px] text-slate-400 font-semibold block mb-0.5">Hasta</span>
              <input type="date" id="dian-sync-to" class="form-input w-full text-xs" value="${todayStr}">
            </div>
          </div>
          <div class="flex gap-1.5 pt-1">
            <button type="button" class="btn-preset-date text-[10px] px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded-md text-slate-700 font-medium transition" 
              data-from="${firstDayOfMonth}" data-to="${todayStr}">Mes Actual</button>
            <button type="button" class="btn-preset-date text-[10px] px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded-md text-slate-700 font-medium transition" 
              data-from="${prevMonthFrom}" data-to="${prevMonthTo}">Mes Anterior</button>
          </div>
        </div>
      </div>

      <!-- Opciones Avanzadas -->
      <div class="flex items-center justify-between px-1">
        <label class="flex items-center gap-2 cursor-pointer text-[11px] text-slate-600 font-medium">
          <input type="checkbox" id="dian-dry-run-check" class="rounded text-blue-600 focus:ring-blue-500">
          <span>Solo previsualizar conciliación (Sin alterar registros de la base)</span>
        </label>
      </div>

      <!-- Contenedor Dinámico de Progreso / Resultados -->
      <div id="dian-sync-progress-area" class="hidden"></div>
    </div>
  `;

  const htmlFooter = `
    <div class="flex items-center justify-between w-full" id="dian-token-modal-footer">
      <div class="text-[11px] text-slate-400 flex items-center gap-1.5">
        <i class="fas fa-shield-halved text-emerald-600"></i>Cifrado TLS 1.3 directo con DIAN
      </div>
      <div class="flex gap-2">
        <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-primary" id="btn-submit-dian-sync" style="background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);">
          <i class="fas fa-cloud-arrow-down mr-1.5"></i>Iniciar Descarga y Conciliación
        </button>
      </div>
    </div>
  `;

  (window as any).openModal('Sincronización Oficial DIAN vía Token de Acceso', htmlBody, htmlFooter, false);

  // Botón pegar del portapapeles
  document.getElementById('btn-paste-dian-token')?.addEventListener('click', async () => {
    try {
      const text = await navigator.clipboard.readText();
      const input = document.getElementById('dian-token-input') as HTMLTextAreaElement;
      if (input && text) {
        input.value = text.trim();
        (window as any).showToast('Enlace pegado desde el portapapeles.', 'info');
      }
    } catch (_) {
      (window as any).showToast('Haga clic derecho o Ctrl+V para pegar el enlace.', 'info');
    }
  });

  // Presets de fecha
  document.querySelectorAll('.btn-preset-date').forEach((btn: any) => {
    btn.addEventListener('click', () => {
      const fromInput = document.getElementById('dian-sync-from') as HTMLInputElement;
      const toInput = document.getElementById('dian-sync-to') as HTMLInputElement;
      if (fromInput && btn.dataset.from) fromInput.value = btn.dataset.from;
      if (toInput && btn.dataset.to) toInput.value = btn.dataset.to;
    });
  });

  // Evento principal de sincronización
  const submitBtn = document.getElementById('btn-submit-dian-sync') as HTMLButtonElement;
  submitBtn?.addEventListener('click', async () => {
    const tokenInput = (document.getElementById('dian-token-input') as HTMLTextAreaElement)?.value.trim();
    if (!tokenInput) {
      return (window as any).showToast('Por favor ingrese el enlace o código Token de la DIAN.', 'warning');
    }

    const docGroup = (document.querySelector('input[name="dian-doc-group"]:checked') as HTMLInputElement)?.value || 'received';
    const dateFrom = (document.getElementById('dian-sync-from') as HTMLInputElement)?.value;
    const dateTo = (document.getElementById('dian-sync-to') as HTMLInputElement)?.value;
    const dryRun = (document.getElementById('dian-dry-run-check') as HTMLInputElement)?.checked;

    const progressArea = document.getElementById('dian-sync-progress-area');
    if (progressArea) {
      progressArea.classList.remove('hidden');
      progressArea.innerHTML = `
        <div class="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
          <div class="flex items-center justify-between text-xs font-bold text-slate-700">
            <span id="dian-sync-status-msg"><i class="fas fa-spinner fa-spin mr-2 text-blue-600"></i>Estableciendo conexión segura con DIAN...</span>
            <span class="text-blue-600" id="dian-sync-step-badge">Fase 1/4</span>
          </div>
          <div class="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div id="dian-sync-progress-bar" class="bg-blue-600 h-full w-1/4 transition-all duration-500"></div>
          </div>
          <div class="grid grid-cols-4 gap-2 text-[10px] text-slate-400 font-medium text-center pt-1">
            <div class="text-blue-600 font-bold" id="step-lbl-1"><i class="fas fa-circle-check mr-1"></i>1. Token</div>
            <div id="step-lbl-2">2. Sesión ASP</div>
            <div id="step-lbl-3">3. Listados</div>
            <div id="step-lbl-4">4. Conciliar</div>
          </div>
        </div>
      `;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-1.5"></i>Procesando...`;

    // Animación visual de fases progresivas
    const updateProgress = (step: number, msg: string, percent: string) => {
      const msgEl = document.getElementById('dian-sync-status-msg');
      const badgeEl = document.getElementById('dian-sync-step-badge');
      const barEl = document.getElementById('dian-sync-progress-bar');
      if (msgEl) msgEl.innerHTML = `<i class="fas fa-spinner fa-spin mr-2 text-blue-600"></i>${msg}`;
      if (badgeEl) badgeEl.textContent = `Fase ${step}/4`;
      if (barEl) barEl.style.width = percent;
      for (let s = 1; s <= 4; s++) {
        const lbl = document.getElementById(`step-lbl-${s}`);
        if (lbl) {
          if (s < step) {
            lbl.className = 'text-emerald-600 font-bold';
            lbl.innerHTML = `<i class="fas fa-circle-check mr-1"></i>${lbl.textContent?.replace(/^[0-9]\.\s*/, '')}`;
          } else if (s === step) {
            lbl.className = 'text-blue-600 font-bold';
          } else {
            lbl.className = 'text-slate-400';
          }
        }
      }
    };

    setTimeout(() => updateProgress(2, 'Validando cookies y sesión segura en catalogo-vpfe...', '50%'), 800);
    setTimeout(() => updateProgress(3, 'Extrayendo reportes oficiales de documentos...', '75%'), 1800);

    try {
      const baseUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
      const res = await fetch(`${baseUrl}/api/dian/sync-by-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token_url: tokenInput,
          document_group: docGroup,
          date_from: dateFrom,
          date_to: dateTo,
          dry_run: dryRun
        })
      });

      const data = await res.json();
      updateProgress(4, 'Finalizando conciliación en base de datos local...', '100%');

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'La DIAN no autorizó la sesión o el token es inválido.');
      }

      // Renderizar resumen de conciliación
      const summary = data.summary || {};
      const recons = data.reconciliation || [];
      const totalEval = summary.totalEvaluated || 0;
      const createdCount = summary.created || 0;
      const updatedCount = summary.updated || 0;

      const modalContent = document.getElementById('dian-token-modal-content');
      if (modalContent) {
        modalContent.innerHTML = `
          <div class="space-y-4 text-xs animate-fadeIn">
            <!-- Header Éxito -->
            <div class="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3.5">
              <div class="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 text-lg shadow-sm">
                <i class="fas fa-circle-check"></i>
              </div>
              <div>
                <h4 class="font-bold text-emerald-950 text-sm">Sincronización Oficial DIAN Finalizada</h4>
                <p class="text-emerald-800 text-xs mt-0.5">${data.message || 'La consulta tributaria concluyó exitosamente.'}</p>
              </div>
            </div>

            <!-- KPIs de Conciliación -->
            <div class="grid grid-cols-3 gap-3">
              <div class="p-3 bg-white rounded-xl border border-slate-200 text-center">
                <div class="text-[11px] text-slate-400 font-semibold uppercase">Documentos DIAN</div>
                <div class="text-xl font-bold text-slate-800 mt-0.5">${totalEval}</div>
              </div>
              <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-center">
                <div class="text-[11px] text-emerald-700 font-semibold uppercase">Nuevos en ERP</div>
                <div class="text-xl font-bold text-emerald-700 mt-0.5">+${createdCount}</div>
              </div>
              <div class="p-3 bg-blue-50 rounded-xl border border-blue-200 text-center">
                <div class="text-[11px] text-blue-700 font-semibold uppercase">Verificados/Al Día</div>
                <div class="text-xl font-bold text-blue-700 mt-0.5">${updatedCount}</div>
              </div>
            </div>

            <!-- Tabla de Documentos Conciliados -->
            <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div class="p-2.5 bg-slate-50 border-b border-slate-200 font-bold text-slate-700 text-xs flex justify-between items-center">
                <span><i class="fas fa-list-check mr-1.5 text-blue-600"></i>Detalle de Documentos Conciliados</span>
                <span class="text-[10px] text-slate-400 font-normal">Período: ${summary.dateFrom} al ${summary.dateTo}</span>
              </div>
              <div class="max-h-56 overflow-y-auto">
                <table class="w-full text-left text-xs">
                  <thead class="bg-slate-50 text-slate-500 font-semibold text-[11px] border-b border-slate-200 sticky top-0">
                    <tr>
                      <th class="p-2">Número</th>
                      <th class="p-2">Emisor</th>
                      <th class="p-2 text-right">Total</th>
                      <th class="p-2 text-center">Resultado</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${recons.length > 0 ? recons.map((r: any) => `
                      <tr class="hover:bg-slate-50">
                        <td class="p-2 font-mono font-bold text-slate-800">${(window as any).esc(r.number || 'RECIBIDA')}</td>
                        <td class="p-2 text-slate-600 truncate max-w-44">${(window as any).esc(r.emitter || 'PROVEEDOR')}</td>
                        <td class="p-2 text-right font-semibold text-slate-800">$${Number(r.total || 0).toLocaleString('es-CO')}</td>
                        <td class="p-2 text-center">
                          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${r.action === 'created' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}">
                            ${r.action === 'created' ? '<i class="fas fa-plus mr-1"></i>Incorporado' : '<i class="fas fa-check mr-1"></i>Conciliado'}
                          </span>
                        </td>
                      </tr>
                    `).join('') : `
                      <tr>
                        <td colspan="4" class="p-6 text-center text-slate-400">
                          <i class="fas fa-inbox text-2xl mb-1 block"></i>
                          No se encontraron documentos adicionales en el período seleccionado.
                        </td>
                      </tr>
                    `}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;
      }

      const modalFooter = document.getElementById('dian-token-modal-footer');
      if (modalFooter) {
        modalFooter.innerHTML = `
          <div class="text-[11px] text-emerald-600 font-semibold flex items-center gap-1.5">
            <i class="fas fa-circle-check"></i>Buzón sincronizado en el Centro de Documentos
          </div>
          <div>
            <button class="btn btn-primary" id="btn-close-and-refresh-cde" style="background: linear-gradient(135deg, #059669 0%, #047857 100%);">
              <i class="fas fa-check mr-1.5"></i>Aceptar y Ver en Buzón
            </button>
          </div>
        `;
        document.getElementById('btn-close-and-refresh-cde')?.addEventListener('click', () => {
          (window as any).closeModal();
          renderDocumentosElectronicos();
        });
      }

      (window as any).showToast('Sincronización completada exitosamente.', 'success');

    } catch (err: any) {
      if (progressArea) progressArea.classList.add('hidden');
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<i class="fas fa-cloud-arrow-down mr-1.5"></i>Iniciar Descarga y Conciliación`;
      (window as any).showToast(err.message, 'error', 8000);
    }
  });
}

/**
 * -----------------------------------------------------------------------------
 * MÓDULO DE AUDITORÍA Y CRUCE TRIBUTARIO (GRAVY vs DIAN)
 * Conciliación algorítmica de facturas y compras manuales, detección de omisiones,
 * descarga de XMLs y exportación en Excel (.xlsx) y PDF.
 * -----------------------------------------------------------------------------
 */
async function openDianAuditModal() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const todayStr = `${yyyy}-${mm}-${dd}`;
  
  // Por defecto 90 días atrás para abarcar el trimestre contable
  const pastDate = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
  const pastYyyy = pastDate.getFullYear();
  const pastMm = String(pastDate.getMonth() + 1).padStart(2, '0');
  const pastDd = String(pastDate.getDate()).padStart(2, '0');
  const pastStr = `${pastYyyy}-${pastMm}-${pastDd}`;

  let currentAuditData: any = null;
  let activeTabFilter = 'all';

  const htmlBody = `
    <div class="space-y-4 text-xs font-sans max-h-[82vh] flex flex-col" id="dian-audit-container">
      <!-- Toolbar Superior: Fechas y Botones de Acción -->
      <div class="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div class="flex flex-wrap items-center gap-2">
          <label class="font-bold text-slate-700 text-xs">Período de Cruce:</label>
          <div class="flex items-center gap-1.5">
            <input type="date" id="audit-date-from" value="${pastStr}" class="form-input text-xs py-1 px-2 rounded-lg border-slate-300">
            <span class="text-slate-400 font-semibold">a</span>
            <input type="date" id="audit-date-to" value="${todayStr}" class="form-input text-xs py-1 px-2 rounded-lg border-slate-300">
          </div>
          <button class="btn btn-primary btn-sm py-1 px-3 text-xs" id="btn-run-audit-query">
            <i class="fas fa-arrows-rotate mr-1"></i>Cruzar Ahora
          </button>
        </div>

        <div class="flex items-center gap-2">
          <button class="btn btn-outline btn-sm py-1 px-2.5 text-xs text-emerald-700 border-emerald-300 hover:bg-emerald-50" id="btn-export-audit-excel" title="Exportar papel de trabajo de auditoría a Excel">
            <i class="fas fa-file-excel mr-1 text-emerald-600"></i>Excel (.xlsx)
          </button>
          <button class="btn btn-outline btn-sm py-1 px-2.5 text-xs text-blue-700 border-blue-300 hover:bg-blue-50" id="btn-trigger-xml-sync" title="Encolar y descargar XMLs oficiales vía DIAN API">
            <i class="fas fa-cloud-arrow-down mr-1 text-blue-600"></i>Descargar XMLs
          </button>
        </div>
      </div>

      <!-- Tarjetas KPI -->
      <div class="grid grid-cols-2 md:grid-cols-6 gap-2 shrink-0" id="audit-kpi-cards">
        <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-center">
          <div class="text-[10px] text-slate-500 font-semibold uppercase">Total DIAN</div>
          <div class="text-sm font-bold text-slate-800 mt-0.5" id="kpi-total-dian">$0</div>
          <div class="text-[10px] text-slate-400" id="kpi-count-dian">0 documentos</div>
        </div>
        <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-center">
          <div class="text-[10px] text-slate-500 font-semibold uppercase">Total ERP</div>
          <div class="text-sm font-bold text-slate-800 mt-0.5" id="kpi-total-erp">$0</div>
          <div class="text-[10px] text-slate-400" id="kpi-count-erp">Causado en libros</div>
        </div>
        <div class="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
          <div class="text-[10px] text-emerald-700 font-semibold uppercase">Conciliados 100%</div>
          <div class="text-sm font-bold text-emerald-700 mt-0.5" id="kpi-conciliados">0</div>
          <div class="text-[10px] text-emerald-600">Pleno soporte</div>
        </div>
        <div class="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-center">
          <div class="text-[10px] text-amber-700 font-semibold uppercase">Manuales por Unificar</div>
          <div class="text-sm font-bold text-amber-700 mt-0.5" id="kpi-manual-match">0</div>
          <div class="text-[10px] text-amber-600">Evita duplicado</div>
        </div>
        <div class="p-2.5 bg-blue-50 border border-blue-200 rounded-xl text-center">
          <div class="text-[10px] text-blue-700 font-semibold uppercase">Pendientes en ERP</div>
          <div class="text-sm font-bold text-blue-700 mt-0.5" id="kpi-pending">0</div>
          <div class="text-[10px] text-blue-600">Por contabilizar</div>
        </div>
        <div class="p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-center">
          <div class="text-[10px] text-rose-700 font-semibold uppercase">Riesgo Fiscal</div>
          <div class="text-sm font-bold text-rose-700 mt-0.5" id="kpi-riesgo">0</div>
          <div class="text-[10px] text-rose-600">Solo en ERP</div>
        </div>
      </div>

      <!-- Pestañas de Filtro Rápido -->
      <div class="flex items-center gap-1 border-b border-slate-200 pb-1 text-xs shrink-0 overflow-x-auto" id="audit-filter-tabs">
        <button class="px-3 py-1 font-bold text-blue-600 border-b-2 border-blue-600 audit-tab-btn" data-filter="all">
          Todos (<span id="tab-count-all">0</span>)
        </button>
        <button class="px-3 py-1 font-semibold text-slate-500 hover:text-slate-700 audit-tab-btn" data-filter="manual">
          <i class="fas fa-link text-amber-500 mr-1"></i>Manuales por Unificar (<span id="tab-count-manual">0</span>)
        </button>
        <button class="px-3 py-1 font-semibold text-slate-500 hover:text-slate-700 audit-tab-btn" data-filter="pending">
          <i class="fas fa-clock text-blue-500 mr-1"></i>Pendientes Contabilizar (<span id="tab-count-pending">0</span>)
        </button>
        <button class="px-3 py-1 font-semibold text-slate-500 hover:text-slate-700 audit-tab-btn" data-filter="conciliated">
          <i class="fas fa-circle-check text-emerald-500 mr-1"></i>Conciliados 100% (<span id="tab-count-conciliated">0</span>)
        </button>
        <button class="px-3 py-1 font-semibold text-slate-500 hover:text-slate-700 audit-tab-btn" data-filter="risk">
          <i class="fas fa-triangle-exclamation text-rose-500 mr-1"></i>Riesgo Fiscal (<span id="tab-count-risk">0</span>)
        </button>
      </div>

      <!-- Tabla de Cruce Fila a Fila con Scroll -->
      <div class="flex-1 overflow-y-auto border border-slate-200 rounded-xl bg-white min-h-[300px]">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 sticky top-0 z-10">
            <tr>
              <th class="p-2.5">Estado Cruce</th>
              <th class="p-2.5">Fecha</th>
              <th class="p-2.5">Folio / Número</th>
              <th class="p-2.5">Proveedor / Tercero</th>
              <th class="p-2.5 text-right">Total DIAN</th>
              <th class="p-2.5 text-right">Total ERP</th>
              <th class="p-2.5 text-center">XML</th>
              <th class="p-2.5 text-center">Acción</th>
            </tr>
          </thead>
          <tbody id="audit-table-body" class="divide-y divide-slate-100">
            <tr>
              <td colspan="8" class="p-8 text-center text-slate-400">
                <i class="fas fa-arrows-rotate fa-spin text-2xl mb-2 block"></i>
                Ejecutando cruce tributario inteligente...
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  const htmlFooter = `
    <div class="flex items-center justify-between w-full text-xs">
      <div class="text-slate-500 flex items-center gap-1.5">
        <i class="fas fa-shield-halved text-blue-600"></i> Auditoría fiscal en tiempo real conforme a la Resolución 000085 de 2022 y Art. 771-2 E.T.
      </div>
      <div>
        <button class="btn btn-outline text-xs py-1.5 px-3" onclick="window.closeModal()">Cerrar</button>
      </div>
    </div>
  `;

  (window as any).openModal('Auditoría & Cruce Fiscal DIAN vs GRAVY', htmlBody, htmlFooter, true);

  // Función para renderizar la tabla según los datos y el filtro activo
  function renderAuditTable() {
    if (!currentAuditData || !currentAuditData.items) return;
    const tbody = document.getElementById('audit-table-body');
    if (!tbody) return;

    let items = currentAuditData.items;
    if (activeTabFilter === 'manual') {
      items = items.filter((it: any) => it.match_type === 'coincidencia_manual_exacta' || it.match_type === 'coincidencia_manual_fuzzy');
    } else if (activeTabFilter === 'pending') {
      items = items.filter((it: any) => it.match_type === 'pendiente');
    } else if (activeTabFilter === 'conciliated') {
      items = items.filter((it: any) => it.match_type === 'conciliado_100');
    } else if (activeTabFilter === 'risk') {
      items = items.filter((it: any) => it.match_type === 'solo_en_erp_riesgo');
    }

    if (items.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="p-8 text-center text-slate-400">
            <i class="fas fa-inbox text-2xl mb-1 block"></i>
            No hay documentos en este criterio de auditoría.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = items.map((it: any) => {
      let badgeHtml = '';
      let actionBtnHtml = '';

      if (it.match_type === 'conciliado_100') {
        badgeHtml = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800"><i class="fas fa-check-circle mr-1"></i>100% Conciliado</span>`;
        actionBtnHtml = `<span class="text-emerald-600 font-semibold text-[11px]"><i class="fas fa-lock mr-1"></i>Al Día</span>`;
      } else if (it.match_type === 'coincidencia_manual_exacta' || it.match_type === 'coincidencia_manual_fuzzy') {
        const isExact = it.match_type === 'coincidencia_manual_exacta';
        badgeHtml = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800" title="Detectada compra manual en ERP (${it.matched_erp_number || ''}) sin CUFE"><i class="fas fa-link mr-1"></i>${isExact ? 'Compra Manual (Exacta)' : 'Posible Manual (Fuzzy)'}</span>`;
        actionBtnHtml = `
          <button class="btn btn-warning btn-xs py-1 px-2 text-[10px] font-bold" onclick="window._linkDianManualPurchase('${it.cufe}', '${it.matched_erp_id}', '${it.matched_erp_type}')" title="Asignar CUFE y XML oficial a la compra manual existente sin duplicar contabilidad">
            <i class="fas fa-link mr-1"></i>Unificar CUFE
          </button>
        `;
      } else if (it.match_type === 'solo_en_erp_riesgo') {
        badgeHtml = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800" title="Gasto o compra registrado en ERP que no figura en la DIAN"><i class="fas fa-triangle-exclamation mr-1"></i>Solo en ERP (Riesgo)</span>`;
        actionBtnHtml = `<span class="text-rose-600 font-semibold text-[11px]"><i class="fas fa-flag mr-1"></i>Sin Soporte DIAN</span>`;
      } else {
        badgeHtml = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800"><i class="fas fa-clock mr-1"></i>Pendiente ERP</span>`;
        actionBtnHtml = `
          <button class="btn btn-primary btn-xs py-1 px-2 text-[10px] font-bold" onclick="window.openDocHomologationModal('${it.id}')" title="Homologar y Contabilizar en ERP">
            <i class="fas fa-magic mr-1"></i>Contabilizar
          </button>
        `;
      }

      const baseUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
      const xmlIcon = it.has_xml 
        ? `<a href="${baseUrl}/api/files/electronic_documents/${it.id}/${it.xml_file || ''}?download=1" target="_blank" class="text-emerald-600 hover:text-emerald-800 font-bold" title="Descargar XML oficial DIAN"><i class="fas fa-file-code text-base"></i></a>`
        : `<span class="text-slate-300" title="XML pendiente de descarga"><i class="fas fa-file-code text-sm"></i></span>`;

      return `
        <tr class="hover:bg-slate-50">
          <td class="p-2.5">${badgeHtml}</td>
          <td class="p-2.5 font-mono text-slate-600">${it.date || ''}</td>
          <td class="p-2.5 font-bold font-mono text-slate-800">${(window as any).esc(it.number || '')}</td>
          <td class="p-2.5">
            <div class="font-semibold text-slate-800 truncate max-w-44">${(window as any).esc(it.emitter_name || '')}</div>
            <div class="text-[10px] text-slate-400 font-mono">NIT: ${it.emitter_nit || ''}</div>
          </td>
          <td class="p-2.5 text-right font-mono font-bold text-slate-800">$${Number(it.total_dian || 0).toLocaleString('es-CO')}</td>
          <td class="p-2.5 text-right font-mono text-slate-700">$${Number(it.total_erp || 0).toLocaleString('es-CO')}</td>
          <td class="p-2.5 text-center">${xmlIcon}</td>
          <td class="p-2.5 text-center">${actionBtnHtml}</td>
        </tr>
      `;
    }).join('');
  }

  // Función para ejecutar la consulta de auditoría
  async function runAudit() {
    const fromVal = (document.getElementById('audit-date-from') as HTMLInputElement)?.value || '';
    const toVal = (document.getElementById('audit-date-to') as HTMLInputElement)?.value || '';

    const tbody = document.getElementById('audit-table-body');
    if (tbody) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="p-8 text-center text-slate-400">
            <i class="fas fa-arrows-rotate fa-spin text-2xl mb-2 block text-blue-600"></i>
            Cruzando registros contables y fiscales...
          </td>
        </tr>
      `;
    }

    try {
      const baseUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
      const authToken = (window as any).pb?.authToken || (window as any).pb?.authStore?.token || localStorage.getItem('pb_token') || '';
      const resp = await fetch(`${baseUrl}/api/dian/audit-reconciliation`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {})
        },
        body: JSON.stringify({ date_from: fromVal, date_to: toVal })
      });

      const resData = await resp.json();
      if (!resData.success) throw new Error(resData.error || 'Fallo al ejecutar auditoría.');

      currentAuditData = resData;
      const kpis = resData.kpis || {};

      // Actualizar KPIs
      const elKpiTotalDian = document.getElementById('kpi-total-dian');
      if (elKpiTotalDian) elKpiTotalDian.textContent = `$${Number(kpis.totalDianAmount || 0).toLocaleString('es-CO')}`;
      const elKpiCountDian = document.getElementById('kpi-count-dian');
      if (elKpiCountDian) elKpiCountDian.textContent = `${(resData.items || []).filter((i: any) => i.total_dian > 0).length} en DIAN`;

      const elKpiTotalErp = document.getElementById('kpi-total-erp');
      if (elKpiTotalErp) elKpiTotalErp.textContent = `$${Number(kpis.totalErpAmount || 0).toLocaleString('es-CO')}`;

      const elKpiConciliados = document.getElementById('kpi-conciliados');
      if (elKpiConciliados) elKpiConciliados.textContent = String(kpis.countConciliados || 0);

      const elKpiManual = document.getElementById('kpi-manual-match');
      if (elKpiManual) elKpiManual.textContent = String(kpis.countManualMatch || 0);

      const elKpiPending = document.getElementById('kpi-pending');
      if (elKpiPending) elKpiPending.textContent = String(kpis.countPending || 0);

      const elKpiRiesgo = document.getElementById('kpi-riesgo');
      if (elKpiRiesgo) elKpiRiesgo.textContent = String(kpis.countRiesgo || 0);

      // Actualizar conteos en pestañas
      const allItems = resData.items || [];
      const elTabAll = document.getElementById('tab-count-all');
      if (elTabAll) elTabAll.textContent = String(allItems.length);
      const elTabManual = document.getElementById('tab-count-manual');
      if (elTabManual) elTabManual.textContent = String(allItems.filter((i: any) => i.match_type === 'coincidencia_manual_exacta' || i.match_type === 'coincidencia_manual_fuzzy').length);
      const elTabPending = document.getElementById('tab-count-pending');
      if (elTabPending) elTabPending.textContent = String(allItems.filter((i: any) => i.match_type === 'pendiente').length);
      const elTabConciliated = document.getElementById('tab-count-conciliated');
      if (elTabConciliated) elTabConciliated.textContent = String(allItems.filter((i: any) => i.match_type === 'conciliado_100').length);
      const elTabRisk = document.getElementById('tab-count-risk');
      if (elTabRisk) elTabRisk.textContent = String(allItems.filter((i: any) => i.match_type === 'solo_en_erp_riesgo').length);

      renderAuditTable();

    } catch (eAudit: any) {
      if (tbody) {
        tbody.innerHTML = `
          <tr>
            <td colspan="8" class="p-8 text-center text-rose-500 font-semibold">
              <i class="fas fa-circle-exclamation text-2xl mb-1 block"></i>
              ${eAudit.message}
            </td>
          </tr>
        `;
      }
    }
  }

  // Listener para pestañas de filtro
  document.querySelectorAll('.audit-tab-btn').forEach(btn => {
    btn.addEventListener('click', (ev) => {
      document.querySelectorAll('.audit-tab-btn').forEach(b => {
        b.classList.remove('font-bold', 'text-blue-600', 'border-b-2', 'border-blue-600');
        b.classList.add('font-semibold', 'text-slate-500');
      });
      const target = ev.currentTarget as HTMLElement;
      target.classList.remove('text-slate-500');
      target.classList.add('font-bold', 'text-blue-600', 'border-b-2', 'border-blue-600');
      activeTabFilter = target.getAttribute('data-filter') || 'all';
      renderAuditTable();
    });
  });

  // Botón "Cruzar Ahora"
  document.getElementById('btn-run-audit-query')?.addEventListener('click', () => runAudit());

  // Botón "Descargar XMLs"
  document.getElementById('btn-trigger-xml-sync')?.addEventListener('click', async () => {
    const btn = document.getElementById('btn-trigger-xml-sync') as HTMLButtonElement;
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<i class="fas fa-spinner fa-spin mr-1"></i>Descargando XMLs...`;
    }
    try {
      const baseUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
      const authToken = (window as any).pb?.authToken || (window as any).pb?.authStore?.token || localStorage.getItem('pb_token') || '';
      
      let targetCufes: string[] = [];
      if (currentAuditData && Array.isArray(currentAuditData.items)) {
        targetCufes = currentAuditData.items.filter((it: any) => !it.has_xml && it.cufe).map((it: any) => it.cufe);
      }

      const resp = await fetch(`${baseUrl}/api/dian/sync-xml-files`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {})
        },
        body: JSON.stringify({ cufes: targetCufes.slice(0, 50), limit: 50 })
      });
      const data = await resp.json();
      (window as any).showToast(data.message || 'Descarga de XMLs procesada.', (data.downloaded > 0) ? 'success' : 'info');
      runAudit();
    } catch (eXml: any) {
      (window as any).showToast(`Error al descargar XMLs: ${eXml.message}`, 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = `<i class="fas fa-cloud-arrow-down mr-1 text-blue-600"></i>Descargar XMLs`;
      }
    }
  });

  // Exportar a Excel (.xlsx)
  document.getElementById('btn-export-audit-excel')?.addEventListener('click', () => {
    if (!currentAuditData || !currentAuditData.items) {
      return (window as any).showToast('No hay datos para exportar. Ejecute el cruce primero.', 'warning');
    }
    const XLSX = (window as any).XLSX;
    if (!XLSX) {
      return (window as any).showToast('Librería XLSX no disponible.', 'error');
    }

    const items = currentAuditData.items;
    const kpis = currentAuditData.kpis || {};

    // Hoja 1: Resumen
    const summaryData = [
      ['AUDITORÍA Y CRUCE FISCAL DIAN vs GRAVY'],
      ['Fecha de Generación:', new Date().toLocaleString('es-CO')],
      ['Período Evaluado:', `${currentAuditData.date_from || 'Histórico'} al ${currentAuditData.date_to || 'Hoy'}`],
      [],
      ['INDICADOR DE CONCILIACIÓN', 'VALOR'],
      ['Total Facturación DIAN:', kpis.totalDianAmount || 0],
      ['Total Causado en ERP:', kpis.totalErpAmount || 0],
      ['Tasa de Conciliación:', `${kpis.reconciliationRate || 0}%`],
      ['Documentos 100% Conciliados:', kpis.countConciliados || 0],
      ['Compras Manuales por Unificar:', kpis.countManualMatch || 0],
      ['Pendientes de Causar en ERP:', kpis.countPending || 0],
      ['Riesgo Fiscal (Solo en ERP):', kpis.countRiesgo || 0]
    ];

    // Hoja 2: Detalle
    const detailData = [
      ['Estado Cruce', 'Fecha Emisión', 'Folio / Número', 'NIT Proveedor', 'Razón Social Proveedor', 'Total DIAN (COP)', 'Total ERP (COP)', 'Diferencia (COP)', 'XML Descargado', 'CUFE Oficial', 'Ref. Compra ERP']
    ];

    items.forEach((it: any) => {
      let stName = 'Pendiente ERP';
      if (it.match_type === 'conciliado_100') stName = '100% Conciliado';
      else if (it.match_type === 'coincidencia_manual_exacta') stName = 'Compra Manual (Exacta)';
      else if (it.match_type === 'coincidencia_manual_fuzzy') stName = 'Compra Manual (Aproximada)';
      else if (it.match_type === 'solo_en_erp_riesgo') stName = 'Solo en ERP (Riesgo Fiscal)';

      detailData.push([
        stName,
        it.date || '',
        it.number || '',
        it.emitter_nit || '',
        it.emitter_name || '',
        it.total_dian || 0,
        it.total_erp || 0,
        it.difference || 0,
        it.has_xml ? 'SÍ' : 'NO',
        it.cufe || '',
        it.matched_erp_number || ''
      ]);
    });

    const wb = XLSX.utils.book_new();
    const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
    const wsDetail = XLSX.utils.aoa_to_sheet(detailData);

    XLSX.utils.book_append_sheet(wb, wsSummary, 'Resumen_Ejecutivo');
    XLSX.utils.book_append_sheet(wb, wsDetail, 'Detalle_Cruce_Fiscal');

    XLSX.writeFile(wb, `Auditoria_DIAN_vs_GRAVY_${todayStr}.xlsx`);
    (window as any).showToast('Archivo Excel descargado exitosamente.', 'success');
  });

  // Ejecutar primera carga
  runAudit();
}

// Acción global para enlazar compra manual con CUFE
(window as any)._linkDianManualPurchase = async function(cufe: string, erpId: string, erpType: string) {
  if (!confirm('¿Confirma unificar esta compra manual con el documento oficial DIAN? El CUFE y el XML quedarán asociados al registro contable existente sin duplicar el asiento.')) {
    return;
  }
  try {
    const baseUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
    const authToken = (window as any).pb?.authToken || (window as any).pb?.authStore?.token || localStorage.getItem('pb_token') || '';
    const resp = await fetch(`${baseUrl}/api/dian/link-manual-purchase`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {})
      },
      body: JSON.stringify({ cufe, erp_id: erpId, erp_type: erpType })
    });
    const resData = await resp.json();
    if (!resData.success) throw new Error(resData.error || 'Error al unificar compra.');

    (window as any).showToast(resData.message || 'Compra manual unificada exitosamente.', 'success');
    
    // Disparar recarga de la auditoría
    const runBtn = document.getElementById('btn-run-audit-query');
    if (runBtn) runBtn.click();

  } catch (err: any) {
    (window as any).showToast(`Error al unificar: ${err.message}`, 'error');
  }
};

(window as any).openDianAuditModal = openDianAuditModal;

async function openRadianEventModal(docId: string, code: '030' | '032' | '033') {
  try {
    const [d, respDni, respFn, respLn, respJob] = await Promise.all([
      (window as any).pb.get('electronic_documents', docId),
      (window as any).API.getSetting('radian_responsible_dni').catch(() => ''),
      (window as any).API.getSetting('radian_responsible_first_name').catch(() => ''),
      (window as any).API.getSetting('radian_responsible_last_name').catch(() => ''),
      (window as any).API.getSetting('radian_responsible_job_title').catch(() => 'Representante Legal / Contador')
    ]);

    const eventConfig: Record<string, { title: string; subtitle: string; defaultNote: string; badgeColor: string }> = {
      '030': {
        title: 'DIAN - Evento 030: Acuse de Recibo de Factura Electrónica',
        subtitle: 'Certificación oficial ante la DIAN de la recepción formal del documento electrónico conforme a la Resolución 000085 de 2022.',
        defaultNote: 'Acuse de recibo de factura electrónica conforme a la Resolución DIAN 000085 de 2022',
        badgeColor: 'bg-blue-50 border-blue-200 text-blue-900'
      },
      '032': {
        title: 'DIAN - Evento 032: Recibo del Bien y/o Prestación del Servicio',
        subtitle: 'Certificación de recibo a entera satisfacción. Requisito tributario obligatorio para la procedencia de costos, deducciones e impuestos descontables (Estatuto Tributario Art. 616-1).',
        defaultNote: 'Recibo del bien y/o prestación del servicio a entera satisfacción conforme a la normativa DIAN',
        badgeColor: 'bg-indigo-50 border-indigo-200 text-indigo-900'
      },
      '033': {
        title: 'DIAN - Evento 033: Aceptación Expresa (Título Valor)',
        subtitle: 'Aceptación formal que convierte la factura electrónica en título valor negociable en el sistema RADIAN para su libre circulación comercial.',
        defaultNote: 'Aceptación expresa de la factura electrónica como título valor conforme a la normativa DIAN',
        badgeColor: 'bg-emerald-50 border-emerald-200 text-emerald-900'
      }
    };

    if (d.radian_030_status === 'not_applicable' || d.radian_030_status === 'contado' || (d.radian_last_response && d.radian_last_response.toLowerCase().includes('contado'))) {
      (window as any).showToast('Esta factura fue emitida como Pago de Contado y no admite eventos RADIAN (Res. DIAN 000085/2022).', 'info');
      return;
    }

    const cfg = eventConfig[code] || eventConfig['030'];

    const htmlBody = `
      <div class="space-y-4 text-xs">
        <div class="p-3 border rounded-xl ${cfg.badgeColor} leading-relaxed">
          <div class="font-bold flex items-center gap-1.5 mb-1">
            <i class="fas fa-shield-halved"></i>
            ${cfg.title}
          </div>
          <p class="text-[11px] opacity-90">${cfg.subtitle}</p>
        </div>

        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div class="font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-2">Detalles del Documento</div>
          <div class="grid grid-cols-2 gap-2 text-slate-600">
            <div><span class="text-slate-400">Factura:</span> <strong class="font-mono text-slate-800">${(window as any).esc(d.number)}</strong></div>
            <div><span class="text-slate-400">Fecha Emisión:</span> <strong class="text-slate-800">${(window as any).esc(d.issue_date)}</strong></div>
            <div class="col-span-2"><span class="text-slate-400">Emisor:</span> <strong class="text-slate-800">${(window as any).esc(d.supplier_name)}</strong> (NIT: ${(window as any).esc(d.supplier_nit)})</div>
            <div><span class="text-slate-400">Total:</span> <strong class="font-bold text-indigo-700">${(window as any).fmt(d.total)}</strong></div>
            <div><span class="text-slate-400">Origen:</span> <span class="capitalize font-mono text-[11px]">${(window as any).esc(d.reception_source || 'XML')}</span></div>
          </div>
        </div>

        <div class="p-3 border rounded-xl bg-violet-50/70 border-violet-200">
          <div class="font-bold text-violet-950 flex items-center justify-between mb-1">
            <span class="flex items-center gap-1.5"><i class="fas fa-user-shield text-violet-600"></i> Firmante Responsable DIAN:</span>
            ${respDni ? `<span class="badge bg-emerald-100 text-emerald-800 text-[10px] font-semibold">Configurado</span>` : `<span class="badge bg-amber-100 text-amber-800 text-[10px] font-semibold">Sin configurar</span>`}
          </div>
          ${respDni ? `
            <div class="text-[11px] text-slate-700 leading-normal">
              <strong>${(window as any).esc(respFn)} ${(window as any).esc(respLn)}</strong> — ${(window as any).esc(respJob)} (CC: <span class="font-mono font-bold">${(window as any).esc(respDni)}</span>)
            </div>
          ` : `
            <div class="text-[11px] text-amber-800 leading-normal">
              No ha definido el responsable de recepción en GRAVY. Ingréselo abajo para adjuntarlo al evento:
            </div>
            <div class="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-violet-200">
              <div>
                <label class="block text-[10px] font-bold text-slate-600">Cédula (DNI) *</label>
                <input id="quick-resp-dni" class="form-input w-full text-xs py-1" placeholder="Ej: 1130636393" value="">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-600">Nombre Completo *</label>
                <input id="quick-resp-name" class="form-input w-full text-xs py-1" placeholder="Ej: Julian Espinosa" value="">
              </div>
            </div>
          `}
        </div>

        <div>
          <label class="block font-bold mb-1 text-slate-700">Observaciones Oficiales del Evento</label>
          <textarea id="radian-event-notes" class="form-input w-full text-xs h-20">${(window as any).esc(cfg.defaultNote)}</textarea>
        </div>

        <div class="flex items-center gap-2 p-2.5 bg-slate-100 rounded-xl">
          <input type="checkbox" id="radian-event-notify" class="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" checked>
          <label for="radian-event-notify" class="cursor-pointer text-slate-700 font-medium select-none">
            Notificar electrónicamente al emisor al registrar la autorización DIAN
          </label>
        </div>
      </div>
    `;

    const htmlFooter = `
      <div class="flex justify-end gap-2">
        <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-primary" id="btn-submit-radian-event">
          <i class="fas fa-paper-plane mr-1.5"></i>Transmitir a la DIAN (${code})
        </button>
      </div>
    `;

    (window as any).openModal(cfg.title, htmlBody, htmlFooter, false);

    document.getElementById('btn-submit-radian-event')?.addEventListener('click', async () => {
      const notes = (document.getElementById('radian-event-notes') as HTMLTextAreaElement)?.value.trim();
      const notifySupplier = (document.getElementById('radian-event-notify') as HTMLInputElement)?.checked;
      const quickDni = (document.getElementById('quick-resp-dni') as HTMLInputElement)?.value.trim();
      const quickName = (document.getElementById('quick-resp-name') as HTMLInputElement)?.value.trim();

      let quickPerson = undefined;
      if (quickDni && quickName) {
        const parts = quickName.split(' ');
        quickPerson = {
          dni: quickDni,
          first_name: parts.slice(0, Math.ceil(parts.length / 2)).join(' '),
          last_name: parts.slice(Math.ceil(parts.length / 2)).join(' ') || quickName,
          job_title: 'Representante Legal / Contador'
        };
        // Persistir en segundo plano para futuros eventos
        try {
          API.setSetting('radian_responsible_dni', quickDni).catch(() => {});
          API.setSetting('radian_responsible_first_name', quickPerson.first_name).catch(() => {});
          API.setSetting('radian_responsible_last_name', quickPerson.last_name).catch(() => {});
          API.setSetting('radian_responsible_job_title', quickPerson.job_title).catch(() => {});
        } catch (_) {}
      }

      const btn = document.getElementById('btn-submit-radian-event') as HTMLButtonElement;
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fas fa-spinner fa-spin mr-1.5"></i>Transmitiendo a la DIAN...`;
      }
      (window as any).closeModal();

      await sendRadianEvent(docId, code, undefined, notes, notifySupplier, quickPerson);
    });

  } catch (err: any) {
    (window as any).showToast(`Error al preparar evento: ${err.message}`, 'error');
  }
}

async function sendRadianEvent(docId: string, code: '030' | '032' | '033' | '031', claimCode?: string, notes?: string, notifySupplier: boolean = false, receptionPerson?: any) {
  const eventNames: Record<string, string> = {
    '030': 'DIAN - Evento 030 (Acuse de Recibo)',
    '032': 'DIAN - Evento 032 (Recibo del Bien o Servicio)',
    '033': 'DIAN - Evento 033 (Aceptación Expresa)',
    '031': 'DIAN - Evento 031 (Reclamo Formal)'
  };

  (window as any).showToast(`Transmitiendo ${eventNames[code]} a la DIAN...`, 'info');

  try {
    const baseUrl = (window as any).pb?.baseUrl || (window as any).PB_URL || window.location.origin;
    const authToken = (window as any).pb?.authToken || '';
    const res = await fetch(`${baseUrl}/api/radian/send-event`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {})
      },
      body: JSON.stringify({
        docId,
        code,
        claim_code: claimCode,
        notes,
        notifySupplier,
        reception_person: receptionPerson
      })
    });

    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Error al emitir evento ante la DIAN');
    }

    (window as any).showToast(data.message || `DIAN - Evento ${code} autorizado exitosamente.`, 'success');
    renderDocumentosElectronicos();
  } catch (err: any) {
    (window as any).showToast(`Error en transmisión DIAN: ${err.message}`, 'error');
  }
}

async function openRadianClaimModal(docId: string, number: string, supplierName: string) {
  try {
    const [respDni, respFn, respLn, respJob] = await Promise.all([
      (window as any).API.getSetting('radian_responsible_dni').catch(() => ''),
      (window as any).API.getSetting('radian_responsible_first_name').catch(() => ''),
      (window as any).API.getSetting('radian_responsible_last_name').catch(() => ''),
      (window as any).API.getSetting('radian_responsible_job_title').catch(() => '')
    ]);

    const htmlBody = `
      <div class="space-y-4 text-xs">
        <div class="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800">
          <i class="fas fa-triangle-exclamation mr-1.5 text-red-600"></i>
          Está a punto de emitir un <strong>Reclamo Legal (Evento 031)</strong> ante la DIAN para la factura <strong>${(window as any).esc(number)}</strong> de <strong>${(window as any).esc(supplierName)}</strong>.
        </div>

        <div class="p-2.5 bg-violet-50/70 border border-violet-200 rounded-xl">
          <div class="text-[10px] font-bold text-violet-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <i class="fas fa-user-shield"></i> Responsable Legal del Reclamo (Res. DIAN 000085):
          </div>
          <div class="text-[11px] text-slate-700">
            <strong>${(window as any).esc(respFn || '')} ${(window as any).esc(respLn || '')}</strong> — ${(window as any).esc(respJob || 'Representante Legal')} (CC: ${(window as any).esc(respDni || 'N/A')})
          </div>
        </div>

        <div>
          <label class="block font-bold mb-1 text-slate-700">Causal Legal de Reclamo DIAN *</label>
          <select id="radian-claim-code" class="form-input w-full text-xs font-semibold">
            <option value="01">01 - Documento con inconsistencias</option>
            <option value="02">02 - Mercancía no entregada totalmente</option>
            <option value="03">03 - Mercancía no entregada parcialmente</option>
            <option value="04">04 - Servicio no prestado</option>
          </select>
        </div>
        <div>
          <label class="block font-bold mb-1 text-slate-700">Observaciones / Motivo Detallado del Reclamo *</label>
          <textarea id="radian-claim-notes" class="form-input w-full text-xs h-20" placeholder="Escriba la justificación fiscal o comercial detallada del reclamo..."></textarea>
        </div>
        <div class="flex items-center gap-2 p-2.5 bg-slate-100 rounded-xl">
          <input type="checkbox" id="radian-claim-notify" class="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" checked>
          <label for="radian-claim-notify" class="cursor-pointer text-slate-700 font-medium select-none text-[11px]">
            Notificar electrónicamente por correo al emisor al registrar el reclamo formal ante la DIAN
          </label>
        </div>
      </div>
    `;

    const htmlFooter = `
      <div class="flex gap-2">
        <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-danger" id="btn-submit-radian-claim" style="background:#DC2626;color:#fff;">
          <i class="fas fa-ban mr-1"></i>Transmitir Reclamo a la DIAN (031)
        </button>
      </div>
    `;

    (window as any).openModal('DIAN - Evento 031: Reclamo Formal de Factura Electrónica', htmlBody, htmlFooter, false);

    document.getElementById('btn-submit-radian-claim')?.addEventListener('click', async () => {
      const code = (document.getElementById('radian-claim-code') as HTMLSelectElement)?.value;
      const notes = (document.getElementById('radian-claim-notes') as HTMLTextAreaElement)?.value.trim();
      const notifySupplier = (document.getElementById('radian-claim-notify') as HTMLInputElement)?.checked;
      if (!notes) {
        return (window as any).showToast('Debe ingresar una observación o motivo para el reclamo.', 'warning');
      }
      const btn = document.getElementById('btn-submit-radian-claim') as HTMLButtonElement;
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fas fa-spinner fa-spin mr-1"></i>Transmitiendo Reclamo a la DIAN...`;
      }
      (window as any).closeModal();
      await sendRadianEvent(docId, '031', code, notes, notifySupplier);
    });
  } catch (err: any) {
    (window as any).showToast(`Error al preparar reclamo: ${err.message}`, 'error');
  }
}

async function openRadianHistoryModal(docId: string) {
  try {
    const d = await (window as any).pb.get('electronic_documents', docId);

    const formatEventItem = (code: string, title: string, status: string, date: string, cude: string, desc: string) => {
      const isSent = status === 'sent';
      return `
        <div class="p-3 border rounded-xl ${isSent ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50 border-slate-200'}">
          <div class="flex items-center justify-between mb-1">
            <span class="font-bold text-xs ${isSent ? 'text-emerald-800' : 'text-slate-600'}">
              <i class="fas ${isSent ? 'fa-circle-check text-emerald-600' : 'fa-circle-pause text-slate-400'} mr-1.5"></i>
              DIAN - Evento ${code}: ${title}
            </span>
            <span class="badge ${isSent ? 'badge-green' : 'badge-gray'} text-[10px]">
              ${isSent ? 'AUTORIZADO DIAN' : 'PENDIENTE'}
            </span>
          </div>
          <p class="text-[11px] text-slate-500 mb-1">${desc}</p>
          ${isSent ? `
            <div class="text-[10px] text-slate-600 mt-2 space-y-1 font-mono bg-white/70 p-2 rounded-lg border border-emerald-100">
              <div><strong>Fecha DIAN:</strong> ${d[`radian_${code}_date`] || 'Registrado'}</div>
              ${cude ? `
                <div class="flex items-center justify-between gap-2">
                  <div class="truncate"><strong>CUDE:</strong> ${(window as any).esc(cude)}</div>
                  <button class="btn btn-ghost btn-sm text-[10px] py-0 px-1.5 text-indigo-600 hover:bg-indigo-50" title="Copiar CUDE" onclick="navigator.clipboard.writeText('${(window as any).esc(cude)}'); window.showToast('CUDE copiado al portapapeles', 'info')">
                    <i class="fas fa-copy mr-1"></i>Copiar
                  </button>
                </div>
              ` : '<div class="text-amber-600 font-sans text-[10px]"><i class="fas fa-clock mr-1"></i>En proceso de validación final por la DIAN</div>'}
            </div>
          ` : ''}
        </div>
      `;
    };

    const htmlBody = `
      <div class="space-y-3 text-xs">
        <div class="flex justify-between items-center p-3 bg-slate-100 rounded-xl">
          <div>
            <div class="font-bold text-sm text-slate-800">${(window as any).esc(d.number)}</div>
            <div class="text-slate-500 text-[11px]">${(window as any).esc(d.supplier_name)} (NIT: ${(window as any).esc(d.supplier_nit)})</div>
          </div>
          <div class="text-right">
            <div class="font-bold text-sm text-slate-800">${(window as any).fmt(d.total)}</div>
            <div class="text-[10px] text-slate-400">Origen: ${d.reception_source || 'XML Directo'}</div>
          </div>
        </div>

        <div class="space-y-2">
          ${formatEventItem('030', 'Acuse de Recibo de Factura', d.radian_030_status, d.radian_030_date, d.radian_030_cude, 'Confirma a la DIAN la recepción formal del documento electrónico.')}
          ${formatEventItem('032', 'Recibo del Bien y/o Servicio', d.radian_032_status, d.radian_032_date, d.radian_032_cude, 'Certifica que la mercancía o prestación del servicio fue recibida a satisfacción (Requisito DIAN para deducción de costos y gastos).')}
          ${formatEventItem('033', 'Aceptación Expresa (Título Valor)', d.radian_033_status, d.radian_033_date, d.radian_033_cude, 'Convierte formalmente la factura en título valor transferible y negociable en el sistema RADIAN.')}
        </div>

        ${d.radian_031_status === 'sent' ? `
          <div class="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800">
            <div class="font-bold text-xs"><i class="fas fa-ban mr-1.5"></i>DIAN - Evento 031: Reclamo Registrado</div>
            <div class="text-[11px] mt-1"><strong>Causal:</strong> ${d.radian_031_claim_code}</div>
            <div class="text-[11px] mt-0.5"><strong>Motivo:</strong> ${(window as any).esc(d.radian_031_notes || 'Sin notas')}</div>
          </div>
        ` : ''}

        ${d.radian_last_response ? `
          <div class="p-2.5 bg-slate-50 border rounded-lg text-[10px] text-slate-600">
            <strong>Respuesta de Validación DIAN:</strong> ${(window as any).esc(d.radian_last_response)}
          </div>
        ` : ''}
      </div>
    `;

    const htmlFooter = `
      <div class="flex justify-between items-center w-full">
        <button class="btn btn-outline text-indigo-600 border-indigo-200 hover:bg-indigo-50 text-xs" id="btn-sync-dian-status" title="Consultar estado de autorización en tiempo real ante la DIAN">
          <i class="fas fa-arrows-rotate mr-1.5"></i>Sincronizar con DIAN
        </button>
        <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
      </div>
    `;

    (window as any).openModal(`Historial de Eventos DIAN — ${(window as any).esc(d.number)}`, htmlBody, htmlFooter, false);

    document.getElementById('btn-sync-dian-status')?.addEventListener('click', async () => {
      const syncBtn = document.getElementById('btn-sync-dian-status') as HTMLButtonElement;
      if (syncBtn) {
        syncBtn.disabled = true;
        syncBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-1.5"></i>Consultando DIAN...`;
      }
      try {
        const baseUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
        const res = await fetch(`${baseUrl}/api/radian/sync-event-status`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ docId })
        });
        const resData = await res.json();
        if (res.ok && resData.success) {
          const toastType = resData.hasEvents === false ? 'info' : 'success';
          (window as any).showToast(resData.message || 'Estado DIAN sincronizado correctamente.', toastType);
          (window as any).closeModal();
          openRadianHistoryModal(docId);
          renderDocumentosElectronicos();
        } else {
          throw new Error(resData.error || 'No se pudo sincronizar con la DIAN.');
        }
      } catch (errSync: any) {
        (window as any).showToast(errSync.message, 'warning');
        if (syncBtn) {
          syncBtn.disabled = false;
          syncBtn.innerHTML = `<i class="fas fa-arrows-rotate mr-1.5"></i>Sincronizar con DIAN`;
        }
      }
    });

  } catch (err: any) {
    (window as any).showToast(`Error al cargar historial: ${err.message}`, 'error');
  }
}

function closeAllRadianMenus() {
  document.querySelectorAll('.radian-dropdown-menu').forEach(m => m.classList.add('hidden'));
}

function toggleRadianMenu(event: MouseEvent, docId: string) {
  event.stopPropagation();
  const btn = event.currentTarget as HTMLElement;
  const targetMenu = document.getElementById(`radian-menu-${docId}`);
  const isHidden = targetMenu?.classList.contains('hidden');

  closeAllRadianMenus();

  if (isHidden && targetMenu && btn) {
    const rect = btn.getBoundingClientRect();
    targetMenu.style.position = 'fixed';
    targetMenu.style.top = `${rect.bottom + 4}px`;
    targetMenu.style.left = `${Math.min(rect.left, window.innerWidth - 240)}px`;
    targetMenu.style.zIndex = '9999';
    targetMenu.classList.remove('hidden');
  }
}

// Cerrar menús de eventos al hacer clic fuera o al hacer scroll
if (typeof window !== 'undefined' && !(window as any)._radianMenuListenerAttached) {
  window.addEventListener('click', () => closeAllRadianMenus());
  window.addEventListener('scroll', () => closeAllRadianMenus(), true);
  (window as any)._radianMenuListenerAttached = true;
}

async function syncRadianDocEvents(docId: string) {
  try {
    (window as any).showToast('Consultando estado de eventos ante la DIAN...', 'info');
    const baseUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
    const authToken = (window as any).pb?.authToken || (window as any).pb?.authStore?.token || localStorage.getItem('pb_token') || '';
    const res = await fetch(`${baseUrl}/api/radian/sync-event-status`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {})
      },
      body: JSON.stringify({ docId })
    });
    const resData = await res.json();
    if (res.ok && resData.success) {
      const toastType = resData.hasEvents ? 'success' : (resData.isContado ? 'info' : 'warning');
      (window as any).showToast(resData.message || 'Estado DIAN sincronizado correctamente.', toastType);
      await renderDocumentosElectronicos();
    } else {
      throw new Error(resData.error || 'No se pudo sincronizar los eventos con la DIAN.');
    }
  } catch (err: any) {
    (window as any).showToast(`Error al sincronizar eventos: ${err.message}`, 'error');
  }
}

(window as any)._syncRadianDocEvents = syncRadianDocEvents;
(window as any)._toggleRadianMenu = toggleRadianMenu;
(window as any)._closeAllRadianMenus = closeAllRadianMenus;
(window as any).viewDocXmlDetails = viewDocXmlDetails;
(window as any).openDocHomologationModal = openDocHomologationModal;
(window as any).renderDocumentosElectronicos = renderDocumentosElectronicos;
(window as any).openCdeSettingsModal = openCdeSettingsModal;
(window as any).approveCdeTx = approveCdeTx;
(window as any).reverseDocContabilization = reverseDocContabilization;
(window as any).deleteDocElectronico = deleteDocElectronico;
(window as any).syncImapInbox = syncImapInbox;
(window as any).openExcelImportModal = openExcelImportModal;
(window as any).openCufeImportModal = openCufeImportModal;
(window as any).openRadianEventModal = openRadianEventModal;
(window as any).sendRadianEvent = sendRadianEvent;
(window as any).openRadianClaimModal = openRadianClaimModal;
(window as any).openRadianHistoryModal = openRadianHistoryModal;


