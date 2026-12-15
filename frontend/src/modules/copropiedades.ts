/**
 * GRAVY v2.0 — copropiedades.js
 * F8: Módulo de Copropiedades / Propiedad Horizontal.
 * - Gestión de unidades habitacionales
 * - Facturación mensual de conceptos con integración contable
 * - Reservas de zonas comunes
 * - PQRs (Peticiones, Quejas, Reclamos, Sugerencias)
 * - Configuración contable del módulo
 */
'use strict';

// ── Constantes ─────────────────────────────────────────────────────────────
const PH_STATUS = {
  draft:  { label: 'Borrador',       badge: 'badge-orange' },
  posted: { label: 'Contabilizada',  badge: 'badge-green'  },
  paid:   { label: 'Pagada',         badge: 'badge-blue'   },
  voided: { label: 'Anulada',        badge: 'badge-red'    },
};
const PH_RES_STATUS = {
  pending:   { label: 'Pendiente',  badge: 'badge-orange' },
  confirmed: { label: 'Confirmada', badge: 'badge-green'  },
  cancelled: { label: 'Cancelada',  badge: 'badge-red'    },
};
const PH_PQRS_STATUS = {
  open:       { label: 'Abierta',       badge: 'badge-orange' },
  in_process: { label: 'En proceso',    badge: 'badge-blue'   },
  resolved:   { label: 'Resuelta',      badge: 'badge-green'  },
  closed:     { label: 'Cerrada',       badge: 'badge-gray'   },
};
const PH_PQRS_PRIORITY = {
  baja:  { label: 'Baja',  badge: 'badge-gray'   },
  media: { label: 'Media', badge: 'badge-orange' },
  alta:  { label: 'Alta',  badge: 'badge-red'    },
};
const PH_PQRS_TYPES = [
  { value: 'PETICION',    label: 'Petición'     },
  { value: 'QUEJA',       label: 'Queja'        },
  { value: 'RECLAMO',     label: 'Reclamo'      },
  { value: 'SUGERENCIA',  label: 'Sugerencia'   },
  { value: 'FELICITACION',label: 'Felicitación' },
];
const PH_UNIT_TYPES = [
  'APARTAMENTO','PARQUEADERO','DEPOSITO','LOCAL','CASA','OFICINA','OTRO',
];

// ── Helpers locales ─────────────────────────────────────────────────────────
const _fmt = (v: any) => typeof (window as any).fmt === 'function' ? (window as any).fmt(v) : (typeof fmt === 'function' ? fmt(v) : `$${Number(v || 0).toLocaleString('es-CO')}`);

function phKpi(label, value, iconClass, color, bg) {
  return `
    <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${label}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${color};background:${bg}">
          <i class="${iconClass}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950">${value}</p>
    </div>
  `;
}

// Obtiene el período actual en formato YYYY-MM
function currentPeriod() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function fmtPeriod(p) {
  if (!p) return '—';
  const [y, m] = String(p).split('-');
  const months = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  return `${months[(parseInt(m, 10) || 1) - 1]} ${y}`;
}

// ══════════════════════════════════════════════════════════════════════════════
// RENDER PRINCIPAL
// ══════════════════════════════════════════════════════════════════════════════
async function renderCopropiedades(c) {
  c.innerHTML = `<div class="p-8 text-center" style="color:#9CA3AF">
    <i class="fas fa-spinner fa-spin mr-2"></i>Cargando módulo Copropiedades...</div>`;
  _renderPhPage(c, 'facturacion');
}

function _renderPhPage(c, activeTab) {
  const tabs = [
    { id: 'facturacion', label: 'Facturación',   icon: 'fa-file-invoice-dollar' },
    { id: 'cartera',     label: 'Cartera',       icon: 'fa-chart-line'          },
    { id: 'presupuesto', label: 'Presupuesto',   icon: 'fa-sack-dollar'         },
    { id: 'unidades',    label: 'Unidades',       icon: 'fa-building'            },
    { id: 'reservas',    label: 'Reservas',       icon: 'fa-calendar-check'      },
    { id: 'pqrs',        label: 'PQRs',           icon: 'fa-comments'            },
    { id: 'votaciones',  label: 'Votaciones PH',  icon: 'fa-check-to-slot'       },
    { id: 'documentos',  label: 'Documental',     icon: 'fa-folder-open'         },
    { id: 'config',      label: 'Configuración',  icon: 'fa-sliders'             },
  ];

  c.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-city mr-2" style="color:#7C3AED"></i>Copropiedades
        </h3>
        <span class="badge badge-indigo text-[11px] font-semibold">Ley 675/2001</span>
        ${((window as any).gravyInfoTip || (() => ''))({
          title: 'Propiedad Horizontal (PH)',
          normative: 'Ley 675 de 2001 · Orientación Técnica CTCP 015',
          whatIs: 'Gestión integral de conjuntos residenciales, comerciales y mixtos.',
          purpose: 'Administrar inmuebles, coeficientes de copropiedad, facturación masiva de expensas, recaudo e intereses de mora.',
          howItWorks: 'Navega por las pestañas para configurar unidades, generar cuotas mensuales y consultar cartera.',
        })}
      </div>
    </div>
    <div class="flex gap-1 mb-5 border-b flex-wrap" style="border-color:#E5E7EB">
      ${tabs.map(t => `
        <button class="tab-btn${t.id === activeTab ? ' active' : ''}" data-tab="${t.id}">
          <i class="fas ${t.icon} mr-2"></i>${t.label}
        </button>`).join('')}
    </div>
    <div id="ph-tab-content"></div>`;

  const tabContent = c.querySelector('#ph-tab-content');

  function switchTab(tabId) {
    c.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
    if (tabId === 'facturacion') renderPhFacturacion(tabContent);
    if (tabId === 'cartera')     renderPhCartera(tabContent);
    if (tabId === 'presupuesto') renderPhPresupuesto(tabContent);
    if (tabId === 'unidades')    renderPhUnidades(tabContent);
    if (tabId === 'reservas')    renderPhReservas(tabContent);
    if (tabId === 'pqrs')        renderPhPqrs(tabContent);
    if (tabId === 'votaciones')  renderPhVotaciones(tabContent);
    if (tabId === 'documentos')  renderPhDocumentos(tabContent);
    if (tabId === 'config')      renderPhConfig(tabContent);
  }

  c.querySelectorAll('.tab-btn').forEach(btn =>
    btn.addEventListener('click', () => switchTab(btn.dataset.tab))
  );
  switchTab(activeTab);
}

// ══════════════════════════════════════════════════════════════════════════════
// TAB: FACTURACIÓN
// ══════════════════════════════════════════════════════════════════════════════
async function renderPhFacturacion(c) {
  c.innerHTML = `<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>`;
  try {
    const period = currentPeriod();
    const safePeriod = pb.escapeFilterValue(period);
    const [invoicesRes, allRes] = await Promise.all([
      API.getPhInvoices({ filter: `period="${safePeriod}"`, perPage: 200 }),
      API.getPhInvoices({ filter: '', perPage: 1 }),
    ]);
    const invoices    = invoicesRes.items || [];
    const totalAll    = allRes.totalItems || 0;
    const posted      = invoices.filter(i => i.status === 'posted').length;
    const paid        = invoices.filter(i => i.status === 'paid').length;
    const draft       = invoices.filter(i => i.status === 'draft').length;
    const totalMonth  = invoices.reduce((s, i) => s + (i.total || 0), 0);

    c.innerHTML = `
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        ${phKpi('Facturas del mes', invoices.length,       'fas fa-file-invoice', '#7C3AED', '#EDE9FE')}
        ${phKpi('Borradores',       draft,                  'fas fa-pen-to-square','#D97706', '#FEF3C7')}
        ${phKpi('Contabilizadas',   posted,                 'fas fa-check-circle', '#059669', '#DCFCE7')}
        ${phKpi('Valor del mes',    fmt(totalMonth),        'fas fa-coins',        '#7C3AED', '#EDE9FE')}
      </div>

      <!-- Barra de acciones -->
      <div class="bg-white rounded-2xl border p-4 mb-4 flex flex-wrap items-center gap-3" style="border-color:#F0F0F0">
        <div>
          <label class="form-label mb-1">Período</label>
          <input id="ph-period-filter" type="month" class="form-input" style="max-width:180px" value="${esc(period)}">
        </div>
        <div class="flex-1"></div>
        ${can('canApprove') ? `
          <button class="btn btn-outline" id="ph-post-period-btn" title="Contabilizar todas las facturas en borrador del período"
            style="color:#059669;border-color:#6EE7B7">
            <i class="fas fa-layer-group"></i> Contabilizar período
          </button>
          <button class="btn btn-outline" id="ph-unpost-period-btn" title="Descontabilizar liquidación del período"
            style="color:#7C3AED;border-color:#DDD6FE">
            <i class="fas fa-rotate-left"></i> Descontabilizar período
          </button>
          <button class="btn btn-outline" id="ph-delete-period-btn" title="Eliminar liquidación del período"
            style="color:#DC2626;border-color:#FECACA">
            <i class="fas fa-trash"></i> Eliminar período
          </button>` : ''}
        ${can('canWrite') ? `
          <button class="btn btn-outline" id="ph-config-btn" title="Configuración Copropiedades" style="color:#7C3AED;border-color:#DDD6FE">
            <i class="fas fa-cog"></i>
          </button>
          <button class="btn btn-outline" id="ph-bulk-pdf-btn" title="Descargar PDF unificado con todas las facturas del período para impresión masiva" style="color:#1D4ED8;border-color:#93C5FD">
            <i class="fas fa-file-pdf"></i> Imprimir período (PDF)
          </button>
          <button class="btn btn-outline" id="ph-bulk-email-btn" title="Enviar masivo de facturas o estados de cuenta por correo" style="color:#7C3AED;border-color:#C4B5FD">
            <i class="fas fa-mail-bulk"></i> Enviar masivo
          </button>
          <button class="btn btn-primary" id="ph-gen-btn">
            <i class="fas fa-wand-magic-sparkles"></i> Generar facturas del período
          </button>` : ''}
      </div>

      <!-- Tabla de facturas -->
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="px-5 py-3 border-b flex items-center justify-between" style="border-color:#F0F0F0">
          <span class="font-bold text-sm" style="color:#0D2137">
            Facturas — <span id="ph-period-label">${fmtPeriod(period)}</span>
          </span>
          <input id="ph-inv-search" class="form-input text-sm" placeholder="Buscar unidad..." style="max-width:200px">
        </div>
        <div class="overflow-x-auto">
          <table class="data-table" id="ph-inv-table">
            <thead>
              <tr>
                <th>N°</th>
                <th>Unidad</th>
                <th>Propietario</th>
                <th>Período</th>
                <th class="text-right">Total</th>
                <th>Vence</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="ph-inv-tbody">
              ${renderPhInvRows(invoices)}
            </tbody>
          </table>
        </div>
        ${invoices.length === 0 ? `
          <div class="py-12 text-center" style="color:#9CA3AF">
            <i class="fas fa-file-invoice text-3xl mb-3 block"></i>
            No hay facturas para este período. Usa <strong>Generar facturas</strong> para crearlas.
          </div>` : ''}
      </div>`;

    // Filtro por período
    document.getElementById('ph-period-filter')?.addEventListener('change', async (e) => {
      const p = e.target.value;
      if (!p) return;
      document.getElementById('ph-period-label').textContent = fmtPeriod(p);
      const safep = pb.escapeFilterValue(p);
      const res = await API.getPhInvoices({ filter: `period="${safep}"`, perPage: 200 });
      document.getElementById('ph-inv-tbody').innerHTML = renderPhInvRows(res.items || []);
      attachPhInvActions();
      const tbl = document.getElementById('ph-inv-table') as HTMLTableElement;
      if (tbl) (window as any).reapplyTableSort(tbl);
    });

    // Búsqueda
    document.getElementById('ph-inv-search')?.addEventListener('input', debounce(() => {
      const q = (document.getElementById('ph-inv-search')?.value || '').toLowerCase();
      document.querySelectorAll('#ph-inv-table tbody tr').forEach(row => {
        row.style.display = q && !row.textContent.toLowerCase().includes(q) ? 'none' : '';
      });
    }, 150));

    // Generar
    document.getElementById('ph-gen-btn')?.addEventListener('click', () => openPhGenerateModal());
    document.getElementById('ph-bulk-pdf-btn')?.addEventListener('click', () => openPhBulkPdfModal());
    document.getElementById('ph-bulk-email-btn')?.addEventListener('click', () => openPhBulkEmailModal());
    document.getElementById('ph-post-period-btn')?.addEventListener('click', () => openPhPostPeriodModal(c));
    document.getElementById('ph-unpost-period-btn')?.addEventListener('click', () => openPhUnpostPeriodModal(c));
    document.getElementById('ph-delete-period-btn')?.addEventListener('click', () => openPhDeletePeriodModal(c));
    document.getElementById('ph-config-btn')?.addEventListener('click', () => {
      openModal(
        'Configuración Copropiedades',
        `<div id="ph-config-modal-body" style="min-height: 450px;"></div>`,
        `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>`,
        true
      );
      renderPhConfig(document.getElementById('ph-config-modal-body'));
    });

    const tbl = document.getElementById('ph-inv-table') as HTMLTableElement;
    if (tbl) (window as any).makeTableSortable(tbl);

    attachPhInvActions();
  } catch (err) {
    c.innerHTML = `<div class="p-6 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

function renderPhInvRows(invoices) {
  if (!invoices.length) {
    return `<tr><td colspan="8" class="text-center py-8" style="color:#9CA3AF">Sin registros</td></tr>`;
  }
  return invoices.map(inv => {
    const prop    = inv.expand?.property_id;
    const owner   = prop?.expand?.owner_id || inv.expand?.['property_id.owner_id'];
    const meta    = PH_STATUS[inv.status] || PH_STATUS.draft;
    const isVoid  = inv.status === 'voided';
    return `<tr data-id="${esc(inv.id)}" style="${isVoid ? 'opacity:.55' : ''}">
      <td class="font-mono text-xs">${esc(inv.number)}</td>
      <td>
        <span class="font-semibold" style="color:#0D2137">${esc(prop?.name || prop?.code || inv.property_id)}</span>
        <br><span class="text-xs" style="color:#9CA3AF">${esc(prop?.unit_type || '')}</span>
      </td>
      <td class="text-sm">${esc(owner?.name || '—')}</td>
      <td>${fmtPeriod(inv.period)}</td>
      <td class="text-right font-semibold">${fmt(inv.total || 0)}</td>
      <td class="text-sm">${esc(inv.due_date || '—')}</td>
      <td><span class="badge ${meta.badge}">${meta.label}</span></td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-inv-view" data-id="${esc(inv.id)}" title="Ver detalle">
            <i class="fas fa-eye"></i>
          </button>
          <button class="btn btn-outline btn-sm ph-inv-download-pdf" data-id="${esc(inv.id)}" title="Descargar PDF (Estado de Cuenta Integral)"
            style="color:#DC2626;border-color:#FCA5A5">
            <i class="fas fa-file-pdf"></i>
          </button>
          ${inv.status === 'draft' ? `
            <button class="btn btn-outline btn-sm ph-inv-edit-draft" data-id="${esc(inv.id)}" title="Editar factura borrador (conceptos y valores)"
              style="color:#D97706;border-color:#FDE68A">
              <i class="fas fa-pen-to-square"></i>
            </button>
            <button class="btn btn-outline btn-sm ph-inv-add-individual" data-id="${esc(inv.id)}" title="Añadir concepto individual"
              style="color:#7C3AED;border-color:#C4B5FD">
              <i class="fas fa-plus-circle"></i>
            </button>
            <button class="btn btn-sm ph-inv-post" data-id="${esc(inv.id)}" title="Contabilizar"
              style="background:#ECFDF5;color:#059669;border:1.5px solid #6EE7B7">
              <i class="fas fa-check"></i>
            </button>` : ''}
          ${inv.status === 'posted' ? `
            <button class="btn btn-sm ph-inv-paid" data-id="${esc(inv.id)}" title="Marcar pagada"
              style="background:#EDE9FE;color:#7C3AED;border:1.5px solid #DDD6FE">
              <i class="fas fa-coins"></i>
            </button>` : ''}
          ${(can('canApprove') && (inv.status === 'posted' || inv.status === 'paid')) ? `
            <button class="btn btn-outline btn-sm ph-inv-unpost" data-id="${esc(inv.id)}" title="Descontabilizar factura"
              style="color:#7C3AED;border-color:#DDD6FE">
              <i class="fas fa-rotate-left"></i>
            </button>` : ''}
          ${(inv.status === 'draft' || inv.status === 'posted') ? `
            <button class="btn btn-outline btn-sm ph-inv-void" data-id="${esc(inv.id)}" title="Anular"
              style="color:#DC2626;border-color:#FECACA">
              <i class="fas fa-ban"></i>
            </button>` : ''}
        </div>
      </td>
    </tr>`;
  }).join('');
}

function attachPhInvActions() {
  const bindOnce = (selector: string, handler: (btn: HTMLElement, e: Event) => void) => {
    document.querySelectorAll(selector).forEach(el => {
      const btn = el as HTMLElement;
      if (btn.dataset.bound === 'true') return;
      btn.dataset.bound = 'true';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        handler(btn, e);
      });
    });
  };

  bindOnce('.ph-inv-view', (btn) => openPhInvoiceDetail(btn.dataset.id!));
  bindOnce('.ph-inv-edit-draft', (btn) => openPhInvoiceDetail(btn.dataset.id!));
  bindOnce('.ph-inv-download-pdf', (btn) => openPhDownloadPdfModal(btn.dataset.id!));
  bindOnce('.ph-inv-add-individual', (btn) => openPhAddIndividualLinesModal(btn.dataset.id));
  bindOnce('.ph-inv-post', (btn) => postPhInvoiceConfirm(btn.dataset.id, btn as HTMLButtonElement));
  bindOnce('.ph-inv-paid', (btn) => markPhPaidConfirm(btn.dataset.id, btn as HTMLButtonElement));
  bindOnce('.ph-inv-unpost', (btn) => unpostPhInvoiceConfirm(btn.dataset.id, btn as HTMLButtonElement));
  bindOnce('.ph-inv-void', (btn) => voidPhInvoiceModal(btn.dataset.id));
}

function openPhPostPeriodModal(container) {
  const period = document.getElementById('ph-period-filter')?.value || currentPeriod();
  openModal(
    'Contabilizar Liquidación del Período',
    `<div class="space-y-4">
      <p class="text-sm" style="color:#374151">
        Esta acción contabilizará en lote todas las facturas en estado <strong>Borrador</strong> del período <strong>${fmtPeriod(period)}</strong>.
      </p>
      <ul class="text-sm list-disc pl-5" style="color:#6B7280">
        <li>Las facturas ya contabilizadas o pagadas serán omitidas.</li>
        <li>Si alguna factura falla, el proceso continuará con las demás.</li>
      </ul>
      <div class="form-group mb-0">
        <label class="form-label">Confirma escribiendo el período</label>
        <input id="ph-post-period-confirm" class="form-input" placeholder="${esc(period)}">
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-post-period-confirm-btn"><i class="fas fa-layer-group mr-1"></i>Contabilizar</button>`
  );

  setTimeout(() => {
    document.getElementById('ph-post-period-confirm-btn')?.addEventListener('click', async () => {
      const typed = (document.getElementById('ph-post-period-confirm')?.value || '').trim();
      if (typed !== period) {
        showToast(`Debes escribir exactamente ${period}.`, 'warning');
        return;
      }
      const btn = document.getElementById('ph-post-period-confirm-btn') as HTMLButtonElement;
      if (btn?.dataset.submitting === 'true' || btn?.disabled) return;
      if (btn) {
        btn.dataset.submitting = 'true';
        btn.disabled = true;
        btn.textContent = 'Procesando...';
      }
      try {
        const r = await API.postPhInvoicesByPeriod(period);
        showToast(`Período ${period}: ${r.posted} contabilizadas, ${r.skipped} omitidas, ${r.failed} fallidas.`, r.failed ? 'warning' : 'success');
        closeModal();
        renderPhFacturacion(container);
      } catch (err: any) {
        showToast(err.message || 'Error al contabilizar período.', 'error');
        if (btn) {
          btn.dataset.submitting = 'false';
          btn.disabled = false;
          btn.innerHTML = '<i class="fas fa-layer-group mr-1"></i>Contabilizar';
        }
      }
    }, { once: true });
  }, 50);
}

function openPhUnpostPeriodModal(container) {
  const period = document.getElementById('ph-period-filter')?.value || currentPeriod();
  openModal(
    'Descontabilizar Liquidación del Período',
    `<div class="space-y-4">
      <p class="text-sm" style="color:#374151">
        Esta acción quitará la contabilización de todas las facturas del período <strong>${fmtPeriod(period)}</strong>.
      </p>
      <ul class="text-sm list-disc pl-5" style="color:#6B7280">
        <li>Facturas en estado Contabilizada pasarán a Borrador.</li>
        <li>Se eliminarán completamente los comprobantes contables de causación asociados en el módulo de Contabilidad.</li>
        <li><strong class="text-amber-600">Nota:</strong> Las facturas con recaudos registrados (pagadas) están protegidas y no se revertirán.</li>
      </ul>
      <div class="form-group mb-0">
        <label class="form-label">Confirma escribiendo el período</label>
        <input id="ph-unpost-period-confirm" class="form-input" placeholder="${esc(period)}">
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-unpost-period-confirm-btn"><i class="fas fa-rotate-left mr-1"></i>Descontabilizar</button>`
  );

  setTimeout(() => {
    document.getElementById('ph-unpost-period-confirm-btn')?.addEventListener('click', async () => {
      const typed = (document.getElementById('ph-unpost-period-confirm')?.value || '').trim();
      if (typed !== period) {
        showToast(`Debes escribir exactamente ${period}.`, 'warning');
        return;
      }
      const btn = document.getElementById('ph-unpost-period-confirm-btn') as HTMLButtonElement;
      if (btn?.dataset.submitting === 'true' || btn?.disabled) return;
      if (btn) {
        btn.dataset.submitting = 'true';
        btn.disabled = true;
        btn.textContent = 'Procesando...';
      }
      try {
        const r = await API.unpostPhInvoicesByPeriod(period);
        showToast(`Período ${period}: ${r.reverted} facturas descontabilizadas.`, 'success');
        closeModal();
        renderPhFacturacion(container);
      } catch (err: any) {
        showToast(err.message || 'Error al descontabilizar período.', 'error');
        if (btn) {
          btn.dataset.submitting = 'false';
          btn.disabled = false;
          btn.innerHTML = '<i class="fas fa-rotate-left mr-1"></i>Descontabilizar';
        }
      }
    }, { once: true });
  }, 50);
}

function openPhDeletePeriodModal(container) {
  const period = document.getElementById('ph-period-filter')?.value || currentPeriod();
  openModal(
    'Eliminar Liquidación del Período',
    `<div class="space-y-4">
      <p class="text-sm" style="color:#374151">
        Esta acción eliminará todas las facturas del período <strong>${fmtPeriod(period)}</strong>.
      </p>
      <ul class="text-sm list-disc pl-5" style="color:#DC2626">
        <li>Se eliminarán cabeceras y líneas de factura del período.</li>
        <li>Se eliminarán definitivamente los comprobantes contables en el módulo de Contabilidad.</li>
        <li>Las facturas con pagos/recaudos registrados no pueden eliminarse (debe anular sus recibos de caja primero).</li>
        <li>Esta acción no se puede deshacer.</li>
      </ul>
      <div class="form-group mb-0">
        <label class="form-label">Confirma escribiendo <strong>ELIMINAR ${esc(period)}</strong></label>
        <input id="ph-delete-period-confirm" class="form-input" placeholder="ELIMINAR ${esc(period)}">
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-danger" id="ph-delete-period-confirm-btn"><i class="fas fa-trash mr-1"></i>Eliminar Todo</button>`
  );

  setTimeout(() => {
    document.getElementById('ph-delete-period-confirm-btn')?.addEventListener('click', async () => {
      const typed = (document.getElementById('ph-delete-period-confirm')?.value || '').trim().toUpperCase();
      const expected = `ELIMINAR ${period}`.toUpperCase();
      if (typed !== expected) {
        showToast(`Debes escribir exactamente: ${expected}`, 'warning');
        return;
      }
      const btn = document.getElementById('ph-delete-period-confirm-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Eliminando...'; }
      try {
        const r = await API.deletePhInvoicesByPeriod(period);
        showToast(`Período ${period}: ${r.deleted} facturas eliminadas.`, 'success');
        closeModal();
        renderPhFacturacion(container);
      } catch (err) {
        showToast(err.message || 'Error al eliminar período.', 'error');
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-trash mr-1"></i>Eliminar Todo'; }
      }
    }, { once: true });
  }, 50);
}

async function openPhGenerateModal() {
  const period = (document.getElementById('ph-period-filter') as HTMLInputElement)?.value || currentPeriod();
  // Calcular fecha de vencimiento (día 10 del siguiente mes)
  const [y, m] = period.split('-').map(Number);
  const nextMonth = m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`;
  const dueDateDefault = `${nextMonth.replace('-', '-')}10`.replace(/(\d{4})-(\d{2})(\d{2})/, '$1-$2-$3')
    .replace(/(\d{4}-\d{2})(\d{2})/, '$1-$2');

  let warningNoOwner = '';
  try {
    const props = await API.getPhProperties(true);
    const withoutOwner = props.filter(p => !p.owner_id);
    if (withoutOwner.length > 0) {
      warningNoOwner = `<div class="p-3 rounded-xl text-xs bg-amber-50 border border-amber-200 text-amber-800 flex items-start gap-2">
        <i class="fas fa-triangle-exclamation mt-0.5 text-amber-600"></i>
        <span><strong>Aviso contable:</strong> Hay ${withoutOwner.length} unidad(es) sin propietario asignado (${withoutOwner.slice(0, 3).map(p => esc(p.name || p.code)).join(', ')}${withoutOwner.length > 3 ? '...' : ''}). Podrás generar sus borradores, pero para contabilizarlas contablemente requerirán un propietario con NIT asignado.</span>
      </div>`;
    }
  } catch (_) {}

  openModal(
    'Generar Facturas del Período',
    `<div class="space-y-4">
      <p class="text-sm" style="color:#374151">
        Se generará una factura en estado <strong>Borrador</strong> para cada unidad activa que no tenga factura en este período.
        Los conceptos y montos se toman de la configuración de <em>Conceptos de Facturación</em>.
      </p>
      ${warningNoOwner}
      <div class="grid grid-cols-2 gap-4">
        <div class="form-group mb-0">
          <label class="form-label">Período</label>
          <input id="ph-gen-period" type="month" class="form-input" value="${esc(period)}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Fecha de Vencimiento</label>
          <input id="ph-gen-due" type="date" class="form-input" value="${esc(period + '-10')}">
        </div>
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-gen-confirm-btn">
       <i class="fas fa-wand-magic-sparkles"></i> Generar
     </button>`
  );

  setTimeout(() => {
    document.getElementById('ph-gen-confirm-btn')?.addEventListener('click', async () => {
      const p    = document.getElementById('ph-gen-period')?.value;
      const due  = document.getElementById('ph-gen-due')?.value;
      const btn  = document.getElementById('ph-gen-confirm-btn');
      if (!p) { showToast('Selecciona un período.', 'warning'); return; }
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Generando...';
      try {
        const count = await API.generatePhInvoices(p, due);
        showToast(`${count} facturas generadas para ${fmtPeriod(p)}.`, 'success');
        closeModal();
        // Actualizar filtro y tabla
        const filterInput = document.getElementById('ph-period-filter');
        if (filterInput) filterInput.value = p;
        const tbody = document.getElementById('ph-inv-tbody');
        if (tbody) {
          const safep = pb.escapeFilterValue(p);
          const res = await API.getPhInvoices({ filter: `period="${safep}"`, perPage: 200 });
          tbody.innerHTML = renderPhInvRows(res.items || []);
          attachPhInvActions();
        }
      } catch (err) {
        showToast(err.message || 'Error al generar facturas.', 'error');
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> Generar';
      }
    }, { once: true });
  }, 50);
}

async function openPhInvoiceDetail(invoiceId) {
  try {
    const [inv, lines] = await Promise.all([
      pb.get('ph_invoices', invoiceId, { expand: 'property_id,property_id.owner_id,tx_id' }),
      API.getPhInvoiceLines(invoiceId),
    ]);
    const prop  = inv.expand?.property_id;
    const owner = prop?.expand?.owner_id;
    const meta  = PH_STATUS[inv.status] || PH_STATUS.draft;
    const canEditDraftLines = inv.status === 'draft' && (typeof (window as any).can === 'function' ? (window as any).can('canWrite') : true);
    const getLineBadge = (line: any) => {
      const code = String(line?.expand?.concept_id?.code || '').trim().toUpperCase();
      if (code === 'MORA') return '<span class="badge badge-orange text-xs mr-1.5" title="Interés de mora">MORA</span>';
      if (code) return `<span class="badge badge-purple text-xs mr-1.5" title="Concepto maestro: ${esc(line?.expand?.concept_id?.name || '')}">${esc(code)}</span>`;
      const desc = String(line?.description || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (desc.includes('interes') || desc.includes('mora')) return '<span class="badge badge-orange text-xs mr-1.5" title="Interés de mora">MORA</span>';
      return '<span class="badge badge-gray text-xs mr-1.5" title="Concepto individual / manual">MANUAL</span>';
    };

    openModal(
      `Factura ${inv.number}`,
      `<div class="space-y-4">
        <div class="grid grid-cols-2 gap-3 p-3 rounded-xl" style="background:#F8FAFF">
          <div><p class="text-xs" style="color:#6B7280">Unidad</p><p class="font-bold" style="color:#0D2137">${esc(prop?.name || prop?.code || inv.property_id)}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Tipo</p><p class="font-semibold" style="color:#374151">${esc(prop?.unit_type || '—')}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Propietario</p><p class="font-semibold" style="color:#374151">${esc(owner?.name || '—')}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Período</p><p class="font-semibold" style="color:#374151">${fmtPeriod(inv.period)}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Fecha</p><p class="font-semibold" style="color:#374151">${esc(inv.date)}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Vence</p><p class="font-semibold" style="color:#374151">${esc(inv.due_date || '—')}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Estado</p><span class="badge ${meta.badge}">${meta.label}</span></div>
          ${inv.tx_id ? `<div><p class="text-xs" style="color:#6B7280">Asiento</p><p class="font-mono text-xs" style="color:#374151">${esc(inv.expand?.tx_id?.number || inv.tx_id)}</p></div>` : ''}
        </div>
        ${canEditDraftLines ? `
          <div class="p-3 rounded-xl border flex items-center justify-between gap-3 text-xs" style="background:#FFFBEB;border-color:#FDE68A;color:#92400E">
            <div class="flex items-center gap-2">
              <i class="fas fa-pen-to-square text-amber-600 text-sm"></i>
              <span>Factura en <strong>Borrador</strong>: Puedes editar valores o eliminar conceptos antes de contabilizar. El total se recalculará automáticamente.</span>
            </div>
            <button class="btn btn-outline btn-xs flex-shrink-0 ph-inv-detail-add-concept" data-id="${esc(inv.id)}" style="color:#7C3AED;border-color:#C4B5FD">
              <i class="fas fa-plus-circle mr-1"></i>Añadir concepto
            </button>
          </div>
        ` : ''}
        <table class="data-table text-sm">
          <thead><tr><th>Concepto</th><th class="text-right">Valor</th>${canEditDraftLines ? '<th style="width:90px" class="text-center">Acciones</th>' : ''}</tr></thead>
          <tbody>
            ${lines.map(l => `<tr>
              <td>${getLineBadge(l)}<span class="font-medium text-gray-800">${esc(l.description)}</span></td>
              <td class="text-right font-semibold">${fmt(l.amount || 0)}</td>
              ${canEditDraftLines ? `<td class="text-center">
                <div class="flex items-center justify-center gap-1">
                  <button class="btn btn-outline btn-sm ph-line-edit" data-line-id="${esc(l.id)}" data-inv-id="${esc(inv.id)}" title="Editar valor o descripción"><i class="fas fa-pen"></i></button>
                  <button class="btn btn-outline btn-sm ph-line-del" data-line-id="${esc(l.id)}" data-inv-id="${esc(inv.id)}" data-desc="${esc(l.description)}" title="Eliminar concepto de la factura" style="color:#DC2626;border-color:#FECACA"><i class="fas fa-trash"></i></button>
                </div>
              </td>` : ''}
            </tr>`).join('')}
            <tr style="border-top:2px solid #E5E7EB">
              <td class="font-bold" style="color:#0D2137">TOTAL</td>
              <td class="text-right font-bold text-lg" style="color:#0D2137">${fmt(inv.total || 0)}</td>
              ${canEditDraftLines ? '<td></td>' : ''}
            </tr>
          </tbody>
        </table>
        <div class="p-3.5 rounded-xl border bg-gray-50 flex items-start justify-between gap-3 mt-3" style="border-color:#E5E7EB">
          <div class="flex-1">
            <p class="text-xs font-bold text-gray-700 uppercase mb-1 flex items-center gap-1.5">
              <i class="fas fa-comment-dots text-indigo-500"></i>Comentario / Pie de Factura:
            </p>
            <p class="text-xs text-gray-600 italic whitespace-pre-line" id="ph-inv-detail-note-display">${esc(inv.notes || '— Sin nota individual asignada (usará el comentario configurado en la copropiedad) —')}</p>
          </div>
          ${canEditDraftLines ? `
            <button class="btn btn-outline btn-sm flex-shrink-0" id="ph-edit-inv-note-btn" title="Editar nota de esta factura">
              <i class="fas fa-pen mr-1"></i>Editar nota
            </button>
          ` : ''}
        </div>
      </div>`,
      `<div class="flex flex-wrap gap-2">
        <button class="btn btn-outline" id="ph-inv-detail-download-pdf" style="color:#DC2626;border-color:#FCA5A5"><i class="fas fa-file-pdf mr-1"></i> Descargar PDF</button>
        <button class="btn btn-outline" id="ph-inv-detail-print-statement"><i class="fas fa-print mr-1"></i> Imprimir Estado de Cuenta</button>
        <button class="btn btn-primary" id="ph-inv-detail-send-email"><i class="fas fa-envelope mr-1"></i> Enviar Correo</button>
        <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
       </div>`
    );

    setTimeout(() => {
      document.getElementById('ph-inv-detail-download-pdf')?.addEventListener('click', () => openPhDownloadPdfModal(invoiceId));
      document.getElementById('ph-inv-detail-print-statement')?.addEventListener('click', () => printPhInvoice(invoiceId, 'statement'));
      document.getElementById('ph-inv-detail-send-email')?.addEventListener('click', () => openPhInvoiceEmailModal(invoiceId));

      if (canEditDraftLines) {
        document.getElementById('ph-edit-inv-note-btn')?.addEventListener('click', () => {
          openModal(
            'Editar Pie de Factura',
            `<div class="space-y-3">
               <p class="text-xs text-gray-600">Instrucción o cuentas bancarias para el pie de esta factura:</p>
               <textarea id="ph-modal-edit-note" class="form-input text-xs font-sans" rows="4" style="resize:vertical;">${esc(inv.notes || '')}</textarea>
             </div>`,
            `<button class="btn btn-outline" onclick="openPhInvoiceDetail('${esc(invoiceId)}')">Cancelar</button>
             <button class="btn btn-primary" id="ph-modal-save-note-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`
          );
          setTimeout(() => {
            document.getElementById('ph-modal-save-note-btn')?.addEventListener('click', async () => {
              const newNote = ((document.getElementById('ph-modal-edit-note') as HTMLTextAreaElement)?.value || '').trim();
              try {
                await pb.update('ph_invoices', invoiceId, { notes: newNote });
                showToast('Nota de la factura actualizada.', 'success');
                openPhInvoiceDetail(invoiceId);
              } catch (e: any) {
                showToast(e.message || 'Error al actualizar nota.', 'error');
              }
            });
          }, 50);
        });

        document.querySelectorAll('.ph-inv-detail-add-concept').forEach(btn => {
          btn.addEventListener('click', () => openPhAddIndividualLinesModal((btn as HTMLElement).dataset.id));
        });
        document.querySelectorAll('.ph-line-edit').forEach(btn => {
          btn.addEventListener('click', () => openPhEditDraftLineModal((btn as HTMLElement).dataset.lineId, (btn as HTMLElement).dataset.invId));
        });
        document.querySelectorAll('.ph-line-del').forEach(btn => {
          const b = btn as HTMLElement;
          b.addEventListener('click', () => removePhDraftLineConfirm(b.dataset.lineId, b.dataset.invId, b.dataset.desc));
        });
      }
    }, 40);
  } catch (err) {
    showToast(err.message || 'Error al cargar la factura.', 'error');
  }
}

async function openPhEditDraftLineModal(lineId, invoiceId) {
  let line;
  try {
    line = await pb.get('ph_invoice_lines', lineId);
  } catch (err) {
    showToast('No se pudo cargar la línea.', 'error');
    return;
  }
  openModal(
    'Editar Concepto en Borrador',
    `<div class="space-y-4">
      <div class="form-group mb-0">
        <label class="form-label">Descripción del Concepto <span class="text-red-500">*</span></label>
        <input id="ph-line-edit-desc" class="form-input" value="${esc(line.description || '')}">
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Valor ($) <span class="text-red-500">*</span></label>
        <input id="ph-line-edit-amount" type="number" min="0" step="1" class="form-input" value="${esc(line.amount || 0)}">
      </div>
      <p class="text-xs text-gray-500 italic">
        Al guardar, el subtotal y total de la factura borrador se recalcularán automáticamente.
      </p>
    </div>`,
    `<button class="btn btn-outline" onclick="openPhInvoiceDetail('${esc(invoiceId)}')">Cancelar</button>
     <button class="btn btn-primary" id="ph-line-edit-save-btn"><i class="fas fa-save mr-1"></i>Guardar Cambios</button>`
  );

  setTimeout(() => {
    document.getElementById('ph-line-edit-save-btn')?.addEventListener('click', async () => {
      const desc = (document.getElementById('ph-line-edit-desc')?.value || '').trim();
      const amount = parseFloat(document.getElementById('ph-line-edit-amount')?.value || 0) || 0;
      if (!desc || amount <= 0) {
        showToast('Descripción y valor (mayor a 0) son obligatorios.', 'warning');
        return;
      }
      const btn = document.getElementById('ph-line-edit-save-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }
      try {
        const res = await API.updatePhDraftInvoiceLine(lineId, {
          description: desc,
          amount,
          account_code: line.account_code || '',
        });
        showToast('Concepto actualizado y total recalculado.', 'success');
        const row = document.querySelector(`tr[data-id="${CSS.escape(invoiceId)}"]`);
        if (row && res?.total !== undefined) {
          const totalCell = row.querySelector('td:nth-child(5)');
          if (totalCell) totalCell.textContent = fmt(res.total);
        }
        openPhInvoiceDetail(invoiceId);
      } catch (err: any) {
        showToast(err.message || 'Error al actualizar línea.', 'error');
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-save mr-1"></i>Guardar Cambios'; }
      }
    }, { once: true });
  }, 40);
}

async function removePhDraftLineConfirm(lineId, invoiceId, lineDesc = '') {
  const label = lineDesc ? `"${lineDesc}"` : 'este concepto';
  if (!confirm(`¿Estás seguro de eliminar el concepto ${label} de esta factura en borrador?\n\nEl total de la factura se recalculará automáticamente.`)) return;
  try {
    const res = await API.deletePhDraftInvoiceLine(lineId);
    showToast('Concepto eliminado y total recalculado.', 'success');
    const row = document.querySelector(`tr[data-id="${CSS.escape(invoiceId)}"]`);
    if (row && res?.total !== undefined) {
      const totalCell = row.querySelector('td:nth-child(5)');
      if (totalCell) totalCell.textContent = fmt(res.total);
    }
    openPhInvoiceDetail(invoiceId);
  } catch (err: any) {
    showToast(err.message || 'Error al eliminar concepto.', 'error');
  }
}

async function postPhInvoiceConfirm(invoiceId, btn) {
  if (btn && (btn.dataset.submitting === 'true' || btn.disabled)) return;
  if (!confirm('¿Contabilizar esta factura? Se generará el asiento contable correspondiente.')) return;
  if (btn) {
    btn.dataset.submitting = 'true';
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
  }
  try {
    await API.postPhInvoice(invoiceId);
    showToast('Factura contabilizada correctamente.', 'success');
    // Refrescar fila
    const row = document.querySelector(`tr[data-id="${CSS.escape(invoiceId)}"]`);
    if (row) {
      const inv = await pb.get('ph_invoices', invoiceId, { expand: 'property_id,property_id.owner_id' });
      const meta = PH_STATUS[inv.status];
      row.querySelector('td:nth-child(7)').innerHTML = `<span class="badge ${meta.badge}">${meta.label}</span>`;
      row.querySelector('td:nth-child(8)').innerHTML = `
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-inv-view" data-id="${esc(inv.id)}" title="Ver detalle"><i class="fas fa-eye"></i></button>
          <button class="btn btn-outline btn-sm ph-inv-download-pdf" data-id="${esc(inv.id)}" title="Descargar PDF" style="color:#DC2626;border-color:#FCA5A5"><i class="fas fa-file-pdf"></i></button>
          <button class="btn btn-sm ph-inv-paid" data-id="${esc(inv.id)}" title="Marcar pagada"
            style="background:#EDE9FE;color:#7C3AED;border:1.5px solid #DDD6FE"><i class="fas fa-coins"></i></button>
          ${can('canApprove') ? `<button class="btn btn-outline btn-sm ph-inv-unpost" data-id="${esc(inv.id)}" title="Descontabilizar factura"
            style="color:#7C3AED;border-color:#DDD6FE"><i class="fas fa-rotate-left"></i></button>` : ''}
          <button class="btn btn-outline btn-sm ph-inv-void" data-id="${esc(inv.id)}" title="Anular"
            style="color:#DC2626;border-color:#FECACA"><i class="fas fa-ban"></i></button>
        </div>`;
      attachPhInvActions();
    }
  } catch (err: any) {
    showToast(err.message || 'Error al contabilizar.', 'error');
    if (btn) {
      btn.dataset.submitting = 'false';
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-check"></i>';
    }
  }
}

async function openPhPayInvoiceModal(invoiceId, btn) {
  try {
    const [inv, accounts] = await Promise.all([
      pb.get('ph_invoices', invoiceId, { expand: 'property_id,property_id.owner_id' }),
      API.getAccounts(true).catch(() => []),
    ]);

    const prop = inv.expand?.property_id;
    const owner = prop?.expand?.owner_id;
    const tesoreriaAccounts = (accounts || [])
      .filter((a: any) => a.active !== false && String(a.code || '').startsWith('11') && Number(a.level || 0) >= 3)
      .sort((a: any, b: any) => String(a.code || '').localeCompare(String(b.code || '')));

    const today = new Date().toISOString().slice(0, 10);
    const totalFmt = fmt(inv.total || 0);

    openModal(
      `Registrar Recaudo — Factura ${inv.number}`,
      `<div class="space-y-4">
        <div class="grid grid-cols-2 gap-3 p-3 rounded-xl text-xs" style="background:#F8FAFF;border:1px solid #E2E8F0">
          <div><p class="text-gray-500">Unidad</p><p class="font-bold text-gray-800">${esc(prop?.name || prop?.code || '—')}</p></div>
          <div><p class="text-gray-500">Propietario</p><p class="font-semibold text-gray-800">${esc(owner?.name || '—')}</p></div>
          <div><p class="text-gray-500">Período</p><p class="font-semibold text-gray-800">${fmtPeriod(inv.period)}</p></div>
          <div><p class="text-gray-500">Total a Recaudar</p><p class="font-bold text-sm text-indigo-700">${totalFmt}</p></div>
        </div>

        <div class="form-group mb-0">
          <label class="form-label font-semibold">Cuenta de Tesorería (Caja / Bancos) <span class="text-red-500">*</span></label>
          <select id="ph-pay-acc" class="form-input text-xs font-mono">
            ${tesoreriaAccounts.map((a: any) => `<option value="${esc(a.id)}">${esc(a.code)} — ${esc(a.name)}</option>`).join('')}
            ${!tesoreriaAccounts.length ? '<option value="">Sin cuentas de Disponible (11) activas</option>' : ''}
          </select>
          <p class="text-xs text-gray-500 mt-1">Cuenta donde ingresa el dinero (se debitará en el Recibo de Caja RC).</p>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="form-group mb-0">
            <label class="form-label font-semibold">Fecha de Pago</label>
            <input id="ph-pay-date" type="date" class="form-input text-xs" value="${today}">
          </div>
          <div class="form-group mb-0">
            <label class="form-label font-semibold">Referencia / Comprobante</label>
            <input id="ph-pay-ref" class="form-input text-xs" placeholder="Ej. Transf. Bancolombia #1234">
          </div>
        </div>

        <div class="p-3 rounded-lg border bg-gray-50 text-xs text-gray-600 flex items-center gap-2">
          <input type="checkbox" id="ph-pay-skip-accounting" style="width:16px;height:16px;cursor:pointer">
          <label for="ph-pay-skip-accounting" class="cursor-pointer">
            Solo cambiar estado a <strong>Pagada</strong> sin generar comprobante contable (para pagos históricos o migración).
          </label>
        </div>
      </div>`,
      `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="ph-pay-confirm-btn"><i class="fas fa-coins mr-1"></i>Confirmar Recaudo</button>`
    );

    setTimeout(() => {
      document.getElementById('ph-pay-confirm-btn')?.addEventListener('click', async () => {
        const accId = (document.getElementById('ph-pay-acc') as HTMLSelectElement)?.value;
        const date = (document.getElementById('ph-pay-date') as HTMLInputElement)?.value;
        const ref = (document.getElementById('ph-pay-ref') as HTMLInputElement)?.value;
        const skipAcc = (document.getElementById('ph-pay-skip-accounting') as HTMLInputElement)?.checked;

        if (!skipAcc && !accId) {
          showToast('Selecciona la cuenta de Caja o Bancos.', 'warning');
          return;
        }

        const confirmBtn = document.getElementById('ph-pay-confirm-btn') as HTMLButtonElement;
        if (confirmBtn) {
          confirmBtn.disabled = true;
          confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Procesando recaudo...';
        }

        try {
          const res = await API.payPhInvoice(invoiceId, {
            paymentAccountId: accId,
            date: date || today,
            reference: ref || '',
            skipAccounting: !!skipAcc,
          });

          showToast(res.txNumber ? `Recaudo registrado exitosamente (RC ${res.txNumber}).` : 'Factura marcada como pagada.', 'success');
          closeModal();

          const row = document.querySelector(`tr[data-id="${CSS.escape(invoiceId)}"]`);
          if (row) {
            row.querySelector('td:nth-child(7)').innerHTML = `<span class="badge badge-blue">Pagada</span>`;
            row.querySelector('td:nth-child(8)').innerHTML = `
              <div class="flex gap-1">
                <button class="btn btn-outline btn-sm ph-inv-view" data-id="${esc(invoiceId)}" title="Ver detalle"><i class="fas fa-eye"></i></button>
                <button class="btn btn-outline btn-sm ph-inv-download-pdf" data-id="${esc(invoiceId)}" title="Descargar PDF" style="color:#DC2626;border-color:#FCA5A5"><i class="fas fa-file-pdf"></i></button>
              </div>`;
            attachPhInvActions();
          }
        } catch (err: any) {
          showToast(err.message || 'Error al procesar recaudo.', 'error');
          if (confirmBtn) {
            confirmBtn.disabled = false;
            confirmBtn.innerHTML = '<i class="fas fa-coins mr-1"></i>Confirmar Recaudo';
          }
        }
      });
    }, 50);

  } catch (err: any) {
    showToast(err.message || 'Error al cargar datos para recaudo.', 'error');
  }
}

async function markPhPaidConfirm(invoiceId, btn) {
  return openPhPayInvoiceModal(invoiceId, btn);
}

async function unpostPhInvoiceConfirm(invoiceId, btn) {
  if (btn && (btn.dataset.submitting === 'true' || btn.disabled)) return;
  if (!confirm('¿Descontabilizar esta factura? Volverá a estado Borrador y se eliminará su comprobante contable.')) return;
  if (btn) {
    btn.dataset.submitting = 'true';
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
  }
  try {
    await API.unpostPhInvoice(invoiceId);
    showToast('Factura descontabilizada correctamente.', 'success');
    const row = document.querySelector(`tr[data-id="${CSS.escape(invoiceId)}"]`);
    if (row) {
      const draftMeta = PH_STATUS.draft || { badge: 'badge-orange', label: 'Borrador' };
      row.style.opacity = '';
      row.querySelector('td:nth-child(7)').innerHTML = `<span class="badge ${draftMeta.badge}">${draftMeta.label}</span>`;
      row.querySelector('td:nth-child(8)').innerHTML = `
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-inv-view" data-id="${esc(invoiceId)}" title="Ver detalle"><i class="fas fa-eye"></i></button>
          <button class="btn btn-outline btn-sm ph-inv-download-pdf" data-id="${esc(invoiceId)}" title="Descargar PDF" style="color:#DC2626;border-color:#FCA5A5"><i class="fas fa-file-pdf"></i></button>
          <button class="btn btn-outline btn-sm ph-inv-edit-draft" data-id="${esc(invoiceId)}" title="Editar factura borrador (conceptos y valores)"
            style="color:#D97706;border-color:#FDE68A"><i class="fas fa-pen-to-square"></i></button>
          <button class="btn btn-outline btn-sm ph-inv-add-individual" data-id="${esc(invoiceId)}" title="Añadir concepto individual"
            style="color:#7C3AED;border-color:#C4B5FD"><i class="fas fa-plus-circle"></i></button>
          <button class="btn btn-sm ph-inv-post" data-id="${esc(invoiceId)}" title="Contabilizar"
            style="background:#ECFDF5;color:#059669;border:1.5px solid #6EE7B7"><i class="fas fa-check"></i></button>
          <button class="btn btn-outline btn-sm ph-inv-void" data-id="${esc(invoiceId)}" title="Anular"
            style="color:#DC2626;border-color:#FECACA"><i class="fas fa-ban"></i></button>
        </div>`;
      attachPhInvActions();
    }
  } catch (err: any) {
    showToast(err.message || 'Error al descontabilizar factura.', 'error');
    if (btn) {
      btn.dataset.submitting = 'false';
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-rotate-left"></i>';
    }
  }
}

function voidPhInvoiceModal(invoiceId) {
  openModal(
    'Anular Factura PH',
    `<div class="space-y-4">
      <p class="text-sm" style="color:#374151">
        <i class="fas fa-triangle-exclamation text-orange-500 mr-1"></i>
        Si la factura está contabilizada, el asiento contable también será anulado.
      </p>
      <div class="form-group mb-0">
        <label class="form-label">Motivo de anulación <span class="text-red-500">*</span></label>
        <textarea id="ph-void-reason" class="form-input" rows="3" placeholder="Describe el motivo..."></textarea>
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-danger" id="ph-void-confirm-btn"><i class="fas fa-ban mr-1"></i>Anular</button>`
  );
  setTimeout(() => {
    document.getElementById('ph-void-confirm-btn')?.addEventListener('click', async () => {
      const reason = (document.getElementById('ph-void-reason')?.value || '').trim();
      if (reason.length < 8) { showToast('Indica un motivo de al menos 8 caracteres.', 'warning'); return; }
      const btn = document.getElementById('ph-void-confirm-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Anulando...'; }
      try {
        await API.voidPhInvoice(invoiceId, reason);
        showToast('Factura anulada.', 'success');
        closeModal();
        const row = document.querySelector(`tr[data-id="${CSS.escape(invoiceId)}"]`);
        if (row) {
          row.style.opacity = '.55';
          row.querySelector('td:nth-child(7)').innerHTML = `<span class="badge badge-red">Anulada</span>`;
          row.querySelector('td:nth-child(8)').innerHTML = `
            <div class="flex gap-1">
              <button class="btn btn-outline btn-sm ph-inv-view" data-id="${esc(invoiceId)}" title="Ver detalle"><i class="fas fa-eye"></i></button>
              <button class="btn btn-outline btn-sm ph-inv-download-pdf" data-id="${esc(invoiceId)}" title="Descargar PDF" style="color:#DC2626;border-color:#FCA5A5"><i class="fas fa-file-pdf"></i></button>
            </div>`;
          attachPhInvActions();
        }
      } catch (err) {
        showToast(err.message || 'Error al anular.', 'error');
        if (btn) { btn.disabled = false; btn.textContent = 'Anular'; }
      }
    }, { once: true });
  }, 50);
}

// ══════════════════════════════════════════════════════════════════════════════
// TAB: CARTERA POR CONCEPTO
// ══════════════════════════════════════════════════════════════════════════════
async function renderPhCartera(c) {
  c.innerHTML = `<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando cartera...</div>`;
  try {
    const properties = await API.getPhProperties(false);

    c.innerHTML = `
      <!-- KPI Bar Contable Ley 675 -->
      <div id="ph-cartera-kpi-bar" class="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
        <div class="p-3.5 rounded-2xl border border-purple-100 bg-purple-50/40 animate-pulse col-span-2 md:col-span-5 text-xs text-purple-700 font-medium">
          <i class="fas fa-spinner fa-spin mr-1.5"></i>Cargando métricas de cartera...
        </div>
      </div>

      <!-- Barra de Control Unificada (Estilo Devoluciones) -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-2xs p-4 space-y-3.5 mb-4">
        <!-- Fila 1: Segmented Tabs (Izquierda) + Fecha de Corte & Refrescar (Derecha) -->
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div class="inline-flex p-1 bg-gray-100 rounded-xl text-xs font-semibold select-none" id="ph-cartera-type-tabs">
            <button class="px-3.5 py-1.5 rounded-lg transition-all ph-cartera-tab-btn active bg-white shadow-2xs text-purple-900 font-bold" data-tab="resumen">
              <i class="fas fa-table-list mr-1.5 text-purple-600"></i> Saldos Cuentas por Cobrar
            </button>
            <button class="px-3.5 py-1.5 rounded-lg transition-all ph-cartera-tab-btn text-gray-600 hover:text-gray-900 font-semibold" data-tab="detalle">
              <i class="fas fa-hourglass-half mr-1.5 text-amber-600"></i> Cartera por Edades
            </button>
          </div>
          <div class="flex items-center gap-2.5 flex-wrap">
            <span class="text-xs font-medium text-gray-500 select-none">Fecha de corte:</span>
            <div class="relative">
              <input id="ph-cartera-to" type="date" class="form-input text-xs py-1.5 px-3 rounded-xl border-gray-200 bg-gray-50/60 focus:bg-white text-gray-800 font-medium shadow-2xs" value="${new Date().toISOString().slice(0, 10)}">
            </div>
            <button id="ph-cartera-refresh-btn" class="btn btn-primary btn-sm text-xs font-semibold py-1.5 px-3.5 rounded-xl shadow-2xs flex items-center gap-1.5">
              <i class="fas fa-rotate"></i> Actualizar
            </button>
          </div>
        </div>

        <!-- Fila 2: Omni-Search + Selector Unidad + Selector Concepto + Selector Estado -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div class="md:col-span-5 relative">
            <i class="fas fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs"></i>
            <input id="ph-cartera-omni-search" type="text" class="w-full pl-8 pr-7 py-2 text-xs rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all outline-none" placeholder="Buscar por unidad (ej: 101), torre, propietario o cédula...">
            <button id="ph-cartera-search-clear" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs hidden" title="Limpiar búsqueda">
              <i class="fas fa-xmark"></i>
            </button>
          </div>
          <div class="md:col-span-3">
            <select id="ph-cartera-unit-filter" class="w-full py-2 px-3 text-xs rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-purple-400 transition-all outline-none text-gray-700 font-medium">
              <option value="">— Todas las unidades —</option>
              ${properties.map(p => `<option value="${esc(p.id)}">${esc(p.code)} - ${esc(p.name)}</option>`).join('')}
            </select>
          </div>
          <div class="md:col-span-2">
            <select id="ph-cartera-concept-filter" class="w-full py-2 px-3 text-xs rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-purple-400 transition-all outline-none text-gray-700 font-medium">
              <option value="">Todos los Conceptos</option>
            </select>
          </div>
          <div class="md:col-span-2">
            <select id="ph-cartera-status-filter" class="w-full py-2 px-3 text-xs rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-purple-400 transition-all outline-none text-gray-700 font-medium">
              <option value="ALL">Todos los Estados</option>
              <option value="WITH_DEBT">Con Saldo Pendiente</option>
              <option value="CRITICAL_90">Cobro Prejurídico (&gt;90d)</option>
              <option value="CREDIT_BALANCE">Saldos a Favor (Anticipos)</option>
              <option value="UP_TO_DATE">Al Día (Sin saldo)</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Banner de Auditoría e Integridad Contable (Progressive Disclosure) -->
      <div id="ph-cartera-integrity" class="mb-4"></div>

      <!-- Tab Content: Saldos Cuentas por Cobrar -->
      <div id="ph-cartera-resumen" class="cartera-tab-content">
        <div class="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
          <div class="px-5 py-3.5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3 bg-gray-50/40">
            <div class="flex items-center gap-2">
              <span class="font-bold text-sm text-gray-900">Saldos CxC PH por Unidad y Concepto</span>
              <span id="ph-cartera-bal-count-badge" class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-purple-100 text-purple-800">0 unidades</span>
            </div>
            <div class="flex items-center gap-2">
              <button class="btn btn-outline btn-sm rounded-xl text-gray-700 hover:text-emerald-700 border-gray-200 hover:border-emerald-300" id="ph-cartera-excel-bal" disabled title="Exportar vista filtrada a Excel">
                <i class="fas fa-file-excel mr-1.5 text-emerald-600"></i> Excel
              </button>
              <button class="btn btn-outline btn-sm rounded-xl text-gray-700 hover:text-rose-700 border-gray-200 hover:border-rose-300" id="ph-cartera-pdf-bal" disabled title="Exportar vista filtrada a PDF">
                <i class="fas fa-file-pdf mr-1.5 text-rose-600"></i> PDF
              </button>
            </div>
          </div>
          <div id="ph-cartera-bal-meta" class="px-5 py-2.5 border-b border-gray-100 text-xs text-gray-500 bg-white">
            <i class="fas fa-spinner fa-spin mr-1.5"></i>Cargando saldos...
          </div>
          <div class="overflow-x-auto">
            <table class="data-table w-full text-xs" id="ph-cartera-resumen-table">
              <colgroup id="ph-cartera-resumen-colgroup">
                <col style="width:180px">
                <col style="width:230px">
                <col style="width:160px">
              </colgroup>
              <thead id="ph-cartera-resumen-thead">
                <tr>
                  <th>Unidad</th>
                  <th>Propietario / Tercero</th>
                  <th class="text-right">Total general</th>
                </tr>
              </thead>
              <tbody id="ph-cartera-resumen-tbody">
                <tr><td colspan="3" class="text-center py-6 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando cartera...</td></tr>
              </tbody>
              <tfoot id="ph-cartera-resumen-tfoot"></tfoot>
            </table>
          </div>
        </div>
      </div>

      <!-- Tab Content: Cartera por Edades -->
      <div id="ph-cartera-detalle" class="cartera-tab-content" style="display:none">
        <div class="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
          <div class="px-5 py-3.5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3 bg-gray-50/40">
            <div class="flex items-center gap-2">
              <span class="font-bold text-sm text-gray-900">Cartera por Edades PH por Concepto</span>
              <span id="ph-cartera-aging-count-badge" class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">0 unidades</span>
            </div>
            <div class="flex items-center gap-2">
              <button class="btn btn-outline btn-sm rounded-xl text-gray-700 hover:text-emerald-700 border-gray-200 hover:border-emerald-300" id="ph-cartera-excel-aging" disabled title="Exportar vista filtrada a Excel">
                <i class="fas fa-file-excel mr-1.5 text-emerald-600"></i> Excel
              </button>
              <button class="btn btn-outline btn-sm rounded-xl text-gray-700 hover:text-rose-700 border-gray-200 hover:border-rose-300" id="ph-cartera-pdf-aging" disabled title="Exportar vista filtrada a PDF">
                <i class="fas fa-file-pdf mr-1.5 text-rose-600"></i> PDF
              </button>
            </div>
          </div>
          <div id="ph-cartera-aging-meta" class="px-5 py-2.5 border-b border-gray-100 text-xs text-gray-500 bg-white">
            <i class="fas fa-hourglass-half mr-1.5 text-amber-500"></i>Distribución por vencer / 0-30 / 31-60 / 61-90 / más de 90 días (Ley 675).
          </div>
          <div class="overflow-x-auto">
            <table class="data-table w-full text-xs" id="ph-cartera-detalle-table">
              <thead>
                <tr>
                  <th>Unidad</th>
                  <th>Propietario / Tercero</th>
                  <th>Concepto</th>
                  <th class="text-right">Por Vencer</th>
                  <th class="text-right">0-30 días</th>
                  <th class="text-right">31-60 días</th>
                  <th class="text-right">61-90 días</th>
                  <th class="text-right">Más de 90 (Prejurídico)</th>
                  <th class="text-right">Total</th>
                </tr>
              </thead>
              <tbody id="ph-cartera-detalle-tbody">
                <tr><td colspan="9" class="text-center py-6 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando cartera por edades...</td></tr>
              </tbody>
              <tfoot id="ph-cartera-detalle-tfoot"></tfoot>
            </table>
          </div>
        </div>
      </div>`;

    c.querySelectorAll('.ph-cartera-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        c.querySelectorAll('.ph-cartera-tab-btn').forEach(b => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.classList.toggle('bg-white', isActive);
          b.classList.toggle('shadow-2xs', isActive);
          b.classList.toggle('text-purple-900', isActive);
          b.classList.toggle('font-bold', isActive);
          b.classList.toggle('text-gray-600', !isActive);
          b.classList.toggle('font-semibold', !isActive);
        });
        const tab = (btn as HTMLElement).dataset.tab;
        c.querySelectorAll('.cartera-tab-content').forEach((t: any) => t.style.display = 'none');
        const targetTab = c.querySelector(`#ph-cartera-${tab}`) as HTMLElement;
        if (targetTab) targetTab.style.display = '';
      });
    });

    let lastBalPdf = null;
    let lastAgingPdf = null;

    function getPhPdfDateStamp() {
      const d = new Date();
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}${m}${day}`;
    }

    async function exportPhCarteraBalPdf() {
      if (!lastBalPdf?.rows?.length) {
        showToast('No hay datos para exportar en Saldos CxC.', 'warning');
        return;
      }
      const jsPdfCtor = typeof getPdfCtorOrWarn === 'function' ? getPdfCtorOrWarn() : null;
      if (!jsPdfCtor) return;
      try {
        const headerCtx = typeof getPdfHeaderContext === 'function'
          ? await getPdfHeaderContext()
          : {
              companyName: 'GRAVY',
              companyNit: 'N/A',
              companyAddress: '',
              softwareName: 'GRAVY v2.0',
              userName: String(sessionStorage.getItem('user_name') || 'Usuario').trim(),
              generatedAt: new Date().toLocaleString('es-CO'),
            };
        const doc = new jsPdfCtor({ orientation: 'landscape', unit: 'pt', format: 'letter' });
        const unitSel = document.getElementById('ph-cartera-unit-filter') as HTMLSelectElement;
        const unitLabel = unitSel?.selectedOptions?.[0]?.textContent?.trim() || 'Todas las unidades';
        const toDate = (document.getElementById('ph-cartera-to') as HTMLInputElement)?.value || new Date().toISOString().slice(0, 10);
        const omniSearch = (document.getElementById('ph-cartera-omni-search') as HTMLInputElement)?.value?.trim();
        const statusSel = document.getElementById('ph-cartera-status-filter') as HTMLSelectElement;
        const statusLabel = statusSel && statusSel.value !== 'ALL' ? statusSel.selectedOptions?.[0]?.textContent?.trim() : '';

        const subtitles = [
          `Unidad: ${unitLabel}`,
          `Fecha de corte: ${toDate}`,
        ];
        if (omniSearch) subtitles.push(`Búsqueda: "${omniSearch}"`);
        if (statusLabel) subtitles.push(`Estado: ${statusLabel}`);

        const header = typeof drawPdfHeader === 'function'
          ? drawPdfHeader(doc, headerCtx, {
              title: 'Copropiedades - Saldos CxC por Concepto (Vista Filtrada)',
              subtitles,
            })
          : { marginLeft: 24, marginRight: doc.internal.pageSize.getWidth() - 24, startY: 50 };

        const head = [['Unidad', 'Propietario / Tercero', ...lastBalPdf.concepts.map(c => c.label), 'Cartera Exigible', 'Saldos a Favor', 'Saldo Neto', 'Estado']];
        const numCols = head[0].length;
        const body = lastBalPdf.rows.map((r) => {
          const ownerLabel = r.ownerName
            ? (r.ownerDoc ? `${r.ownerName} (${r.ownerDoc})` : r.ownerName)
            : '—';
          const statusText = r.saldoAnticipo > 0 && r.carteraExigible <= 0
            ? 'A favor'
            : (r.maxDiasMora > 90 && r.carteraExigible > 0
              ? 'Prejurídico (>90d)'
              : (r.carteraExigible > 0
                ? 'En mora'
                : 'Al día'));
          return [
            r.unidad,
            ownerLabel,
            ...lastBalPdf.concepts.map((c) => {
              const v = Number(r.byConcept[c.id] || 0);
              return v ? (typeof fmtPdfNum === 'function' ? fmtPdfNum(v) : fmt(v)) : '';
            }),
            typeof fmtPdfNum === 'function' ? fmtPdfNum(r.carteraExigible || 0) : fmt(r.carteraExigible || 0),
            r.saldoAnticipo > 0 ? `(${typeof fmtPdfNum === 'function' ? fmtPdfNum(r.saldoAnticipo) : fmt(r.saldoAnticipo)})` : '',
            typeof fmtPdfNum === 'function' ? fmtPdfNum(r.totalNeto || 0) : fmt(r.totalNeto || 0),
            statusText,
          ];
        });
        body.push([
          'TOTAL GENERAL',
          '',
          ...lastBalPdf.concepts.map((c) => {
            const v = Number(lastBalPdf.totalByConcept[c.id] || 0);
            return v ? (typeof fmtPdfNum === 'function' ? fmtPdfNum(v) : fmt(v)) : '';
          }),
          typeof fmtPdfNum === 'function' ? fmtPdfNum(lastBalPdf.grandExigible || 0) : fmt(lastBalPdf.grandExigible || 0),
          lastBalPdf.grandAnticipos > 0 ? `(${typeof fmtPdfNum === 'function' ? fmtPdfNum(lastBalPdf.grandAnticipos) : fmt(lastBalPdf.grandAnticipos)})` : '',
          typeof fmtPdfNum === 'function' ? fmtPdfNum(lastBalPdf.grandNeto || 0) : fmt(lastBalPdf.grandNeto || 0),
          '',
        ]);

        doc.autoTable({
          startY: header.startY,
          head,
          body,
          theme: 'plain',
          margin: { top: header.startY, left: header.marginLeft, right: 24, bottom: 24 },
          styles: { font: 'helvetica', fontSize: 7, textColor: [55, 55, 55], cellPadding: 2.2, lineWidth: 0 },
          headStyles: { fillColor: [230, 230, 230], textColor: [13, 33, 55], fontStyle: 'bold', fontSize: 7.2, lineWidth: { bottom: 0.25 } },
          columnStyles: {
            0: { cellWidth: 95, halign: 'left' },
            1: { cellWidth: 125, halign: 'left' },
          },
          didParseCell: (data) => {
            // Alineación contable: conceptos y valores numéricos a la derecha, Estado al centro
            if (data.column.index >= 2 && data.column.index < numCols - 1) {
              data.cell.styles.halign = 'right';
            } else if (data.column.index === numCols - 1) {
              data.cell.styles.halign = 'center';
            }
            if (data.section !== 'body') return;
            const isTotal = data.row.index === body.length - 1;
            if (isTotal) {
              data.cell.styles.fontStyle = 'bold';
              data.cell.styles.fillColor = [236, 236, 236];
              data.cell.styles.textColor = [13, 33, 55];
              data.cell.styles.lineWidth = { top: 0.2 };
              data.cell.styles.lineColor = [13, 33, 55];
            }
          },
          didDrawPage: (data) => {
            if (typeof drawPdfFooter === 'function') drawPdfFooter(doc, data.pageNumber);
          },
        });

        doc.save(`ph_saldos_cxc_${getPhPdfDateStamp()}.pdf`);
      } catch (err) {
        showToast(`Error al generar PDF: ${err.message}`, 'error');
      }
    }

    async function exportPhCarteraBalExcel() {
      if (!lastBalPdf?.rows?.length) {
        showToast('No hay datos para exportar en Saldos CxC.', 'warning');
        return;
      }
      const XLSX = (window as any).XLSX;
      if (!XLSX) {
        showToast('La librería XLSX no se encuentra disponible.', 'error');
        return;
      }
      try {
        const unitSel = document.getElementById('ph-cartera-unit-filter') as HTMLSelectElement;
        const unitLabel = unitSel?.selectedOptions?.[0]?.textContent?.trim() || 'Todas las unidades';
        const toDate = (document.getElementById('ph-cartera-to') as HTMLInputElement)?.value || new Date().toISOString().slice(0, 10);
        const omniSearch = (document.getElementById('ph-cartera-omni-search') as HTMLInputElement)?.value?.trim();
        const statusSel = document.getElementById('ph-cartera-status-filter') as HTMLSelectElement;
        const statusLabel = statusSel && statusSel.value !== 'ALL' ? statusSel.selectedOptions?.[0]?.textContent?.trim() : '';

        const headerInfo = typeof getPdfHeaderContext === 'function'
          ? await getPdfHeaderContext()
          : (typeof (window as any).getActiveCompanyHeaderSync === 'function' ? (window as any).getActiveCompanyHeaderSync() : {});
        const companyName = String(headerInfo?.companyName || sessionStorage.getItem('company_name') || 'COPROPIEDAD').trim();
        const companyNit = String(headerInfo?.companyNit || '').trim();

        const aoa: any[][] = [];
        aoa.push([companyName.toUpperCase(), companyNit ? `NIT: ${companyNit}` : '']);
        aoa.push(['SALDOS CUENTAS POR COBRAR PH POR CONCEPTO (VISTA FILTRADA)']);
        const metaRow = [`Fecha de Corte: ${toDate}`, `Filtro Unidad: ${unitLabel}`];
        if (omniSearch) metaRow.push(`Búsqueda: "${omniSearch}"`);
        if (statusLabel) metaRow.push(`Estado: ${statusLabel}`);
        metaRow.push(`Generado: ${new Date().toLocaleString('es-CO')}`);
        aoa.push(metaRow);
        aoa.push([]);

        // Encabezados
        aoa.push([
          'Unidad',
          'Propietario / Tercero',
          'Documento',
          ...lastBalPdf.concepts.map(c => c.label),
          'Cartera Exigible',
          'Saldos a Favor (Anticipos)',
          'Saldo Neto',
          'Estado',
        ]);

        lastBalPdf.rows.forEach(r => {
          const statusText = r.saldoAnticipo > 0 && r.carteraExigible <= 0
            ? 'A favor'
            : (r.maxDiasMora > 90 && r.carteraExigible > 0
              ? 'Prejurídico (>90d)'
              : (r.carteraExigible > 0
                ? 'En mora'
                : 'Al día'));
          aoa.push([
            r.unidad,
            r.ownerName || '—',
            r.ownerDoc || '—',
            ...lastBalPdf.concepts.map(c => Number(r.byConcept[c.id] || 0)),
            Number(r.carteraExigible || 0),
            Number(r.saldoAnticipo ? -r.saldoAnticipo : 0),
            Number(r.totalNeto || 0),
            statusText,
          ]);
        });

        // Fila Total General
        aoa.push([
          'TOTAL GENERAL',
          '',
          '',
          ...lastBalPdf.concepts.map(c => Number(lastBalPdf.totalByConcept[c.id] || 0)),
          Number(lastBalPdf.grandExigible || 0),
          Number(lastBalPdf.grandAnticipos ? -lastBalPdf.grandAnticipos : 0),
          Number(lastBalPdf.grandNeto || 0),
          '',
        ]);

        const ws = XLSX.utils.aoa_to_sheet(aoa);
        ws['!cols'] = [
          { wch: 20 },
          { wch: 30 },
          { wch: 15 },
          ...lastBalPdf.concepts.map(() => ({ wch: 18 })),
          { wch: 18 },
          { wch: 18 },
          { wch: 18 },
          { wch: 16 },
        ];

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Saldos CxC PH');
        XLSX.writeFile(wb, `ph_saldos_cxc_${getPhPdfDateStamp()}.xlsx`);
        showToast('Saldos CxC exportados exitosamente a Excel.', 'success');
      } catch (err: any) {
        showToast(`Error al exportar Excel: ${err.message}`, 'error');
      }
    }

    async function exportPhCarteraAgingPdf() {
      if (!lastAgingPdf?.rows?.length) {
        showToast('No hay datos para exportar en Cartera por Edades.', 'warning');
        return;
      }
      const jsPdfCtor = typeof getPdfCtorOrWarn === 'function' ? getPdfCtorOrWarn() : null;
      if (!jsPdfCtor) return;
      try {
        const headerCtx = typeof getPdfHeaderContext === 'function'
          ? await getPdfHeaderContext()
          : {
              companyName: 'GRAVY',
              companyNit: 'N/A',
              companyAddress: '',
              softwareName: 'GRAVY v2.0',
              userName: String(sessionStorage.getItem('user_name') || 'Usuario').trim(),
              generatedAt: new Date().toLocaleString('es-CO'),
            };
        const doc = new jsPdfCtor({ orientation: 'landscape', unit: 'pt', format: 'letter' });
        const unitSel = document.getElementById('ph-cartera-unit-filter') as HTMLSelectElement;
        const unitLabel = unitSel?.selectedOptions?.[0]?.textContent?.trim() || 'Todas las unidades';
        const toDate = (document.getElementById('ph-cartera-to') as HTMLInputElement)?.value || new Date().toISOString().slice(0, 10);
        const omniSearch = (document.getElementById('ph-cartera-omni-search') as HTMLInputElement)?.value?.trim();
        const statusSel = document.getElementById('ph-cartera-status-filter') as HTMLSelectElement;
        const statusLabel = statusSel && statusSel.value !== 'ALL' ? statusSel.selectedOptions?.[0]?.textContent?.trim() : '';

        const subtitles = [
          `Unidad: ${unitLabel}`,
          `Fecha de corte: ${toDate}`,
        ];
        if (omniSearch) subtitles.push(`Búsqueda: "${omniSearch}"`);
        if (statusLabel) subtitles.push(`Estado: ${statusLabel}`);

        const header = typeof drawPdfHeader === 'function'
          ? drawPdfHeader(doc, headerCtx, {
              title: 'Copropiedades - Cartera por Edades (Vista Filtrada)',
              subtitles,
            })
          : { marginLeft: 24, marginRight: doc.internal.pageSize.getWidth() - 24, startY: 50 };

        // Agrupar por unidad y agregar subtotales por unidad en el PDF (sin duplicados)
        const rows = lastAgingPdf.rows;
        const body = [];
        let currentUnidad = null;
        let subtotal = { por_vencer: 0, de_0_a_30: 0, de_31_a_60: 0, de_61_a_90: 0, mayor_a_90: 0, total: 0 };
        for (let i = 0; i < rows.length; i++) {
          const r = rows[i];
          if (currentUnidad !== r.unidad) {
            currentUnidad = r.unidad;
            subtotal = { por_vencer: 0, de_0_a_30: 0, de_31_a_60: 0, de_61_a_90: 0, mayor_a_90: 0, total: 0 };
          }
          const ownerLabel = r.ownerName
            ? (r.ownerDoc ? `${r.ownerName} (${r.ownerDoc})` : r.ownerName)
            : '—';
          body.push([
            r.unidad,
            ownerLabel,
            r.concepto,
            typeof fmtPdfNum === 'function' ? fmtPdfNum(r.por_vencer || 0) : fmt(r.por_vencer || 0),
            typeof fmtPdfNum === 'function' ? fmtPdfNum(r.de_0_a_30 || 0) : fmt(r.de_0_a_30 || 0),
            typeof fmtPdfNum === 'function' ? fmtPdfNum(r.de_31_a_60 || 0) : fmt(r.de_31_a_60 || 0),
            typeof fmtPdfNum === 'function' ? fmtPdfNum(r.de_61_a_90 || 0) : fmt(r.de_61_a_90 || 0),
            typeof fmtPdfNum === 'function' ? fmtPdfNum(r.mayor_a_90 || 0) : fmt(r.mayor_a_90 || 0),
            typeof fmtPdfNum === 'function' ? fmtPdfNum(r.total || 0) : fmt(r.total || 0),
          ]);
          subtotal.por_vencer += r.por_vencer;
          subtotal.de_0_a_30 += r.de_0_a_30;
          subtotal.de_31_a_60 += r.de_31_a_60;
          subtotal.de_61_a_90 += r.de_61_a_90;
          subtotal.mayor_a_90 += r.mayor_a_90;
          subtotal.total += r.total;
          // Si es el último row o cambia de unidad en el siguiente, agregar subtotal
          const nextUnidad = rows[i + 1]?.unidad;
          if (nextUnidad !== currentUnidad) {
            body.push([
              `Subtotal ${currentUnidad}`, '', '',
              typeof fmtPdfNum === 'function' ? fmtPdfNum(subtotal.por_vencer) : fmt(subtotal.por_vencer),
              typeof fmtPdfNum === 'function' ? fmtPdfNum(subtotal.de_0_a_30) : fmt(subtotal.de_0_a_30),
              typeof fmtPdfNum === 'function' ? fmtPdfNum(subtotal.de_31_a_60) : fmt(subtotal.de_31_a_60),
              typeof fmtPdfNum === 'function' ? fmtPdfNum(subtotal.de_61_a_90) : fmt(subtotal.de_61_a_90),
              typeof fmtPdfNum === 'function' ? fmtPdfNum(subtotal.mayor_a_90) : fmt(subtotal.mayor_a_90),
              typeof fmtPdfNum === 'function' ? fmtPdfNum(subtotal.total) : fmt(subtotal.total),
            ]);
          }
        }
        // Fila total general
        body.push([
          'TOTAL', '', '',
          typeof fmtPdfNum === 'function' ? fmtPdfNum(lastAgingPdf.totals.por_vencer || 0) : fmt(lastAgingPdf.totals.por_vencer || 0),
          typeof fmtPdfNum === 'function' ? fmtPdfNum(lastAgingPdf.totals.de_0_a_30 || 0) : fmt(lastAgingPdf.totals.de_0_a_30 || 0),
          typeof fmtPdfNum === 'function' ? fmtPdfNum(lastAgingPdf.totals.de_31_a_60 || 0) : fmt(lastAgingPdf.totals.de_31_a_60 || 0),
          typeof fmtPdfNum === 'function' ? fmtPdfNum(lastAgingPdf.totals.de_61_a_90 || 0) : fmt(lastAgingPdf.totals.de_61_a_90 || 0),
          typeof fmtPdfNum === 'function' ? fmtPdfNum(lastAgingPdf.totals.mayor_a_90 || 0) : fmt(lastAgingPdf.totals.mayor_a_90 || 0),
          typeof fmtPdfNum === 'function' ? fmtPdfNum(lastAgingPdf.totals.total || 0) : fmt(lastAgingPdf.totals.total || 0),
        ]);

        doc.autoTable({
          startY: header.startY,
          head: [['Unidad', 'Propietario / Tercero', 'Concepto', 'Por Vencer', '0-30', '31-60', '61-90', 'Más de 90', 'Total']],
          body,
          theme: 'plain',
          margin: { top: header.startY, left: header.marginLeft, right: 24, bottom: 24 },
          styles: { font: 'helvetica', fontSize: 7, textColor: [55, 55, 55], cellPadding: 2.4, lineWidth: 0 },
          headStyles: { fillColor: [230, 230, 230], textColor: [13, 33, 55], fontStyle: 'bold', fontSize: 7.2, lineWidth: { bottom: 0.25 } },
          columnStyles: {
            0: { cellWidth: 110, halign: 'left' },
            1: { cellWidth: 144, halign: 'left' },
            2: { cellWidth: 130, halign: 'left' },
            3: { cellWidth: 60, halign: 'right' },
            4: { cellWidth: 60, halign: 'right' },
            5: { cellWidth: 60, halign: 'right' },
            6: { cellWidth: 60, halign: 'right' },
            7: { cellWidth: 60, halign: 'right' },
            8: { cellWidth: 60, halign: 'right' },
          },
          didParseCell: (data) => {
            // Alineación contable: a partir de columna 3 (tramos de mora y total) siempre a la derecha
            // Aplica a 'head', 'body' y 'foot' para que títulos coincidan con las cifras
            if (data.column.index >= 3) {
              data.cell.styles.halign = 'right';
            }
            if (data.section !== 'body') return;
            const isTotal = data.row.index === body.length - 1;
            const isSubtotal = String(data.row.raw[0] || '').startsWith('Subtotal ');
            if (isTotal || isSubtotal) {
              data.cell.styles.fontStyle = 'bold';
              data.cell.styles.fillColor = [236, 236, 236];
              data.cell.styles.textColor = [13, 33, 55];
              data.cell.styles.lineWidth = { top: 0.2 };
              data.cell.styles.lineColor = [13, 33, 55];
            }
          },
          didDrawPage: (data) => {
            if (typeof drawPdfFooter === 'function') drawPdfFooter(doc, data.pageNumber);
          },
        });

        doc.save(`ph_cartera_edades_${getPhPdfDateStamp()}.pdf`);
      } catch (err) {
        showToast(`Error al generar PDF: ${err.message}`, 'error');
      }
    }

    async function exportPhCarteraAgingExcel() {
      if (!lastAgingPdf?.rows?.length) {
        showToast('No hay datos para exportar en Cartera por Edades.', 'warning');
        return;
      }
      const XLSX = (window as any).XLSX;
      if (!XLSX) {
        showToast('La librería XLSX no se encuentra disponible.', 'error');
        return;
      }
      try {
        const unitSel = document.getElementById('ph-cartera-unit-filter') as HTMLSelectElement;
        const unitLabel = unitSel?.selectedOptions?.[0]?.textContent?.trim() || 'Todas las unidades';
        const toDate = (document.getElementById('ph-cartera-to') as HTMLInputElement)?.value || new Date().toISOString().slice(0, 10);
        const omniSearch = (document.getElementById('ph-cartera-omni-search') as HTMLInputElement)?.value?.trim();
        const statusSel = document.getElementById('ph-cartera-status-filter') as HTMLSelectElement;
        const statusLabel = statusSel && statusSel.value !== 'ALL' ? statusSel.selectedOptions?.[0]?.textContent?.trim() : '';

        const headerInfo = typeof getPdfHeaderContext === 'function'
          ? await getPdfHeaderContext()
          : (typeof (window as any).getActiveCompanyHeaderSync === 'function' ? (window as any).getActiveCompanyHeaderSync() : {});
        const companyName = String(headerInfo?.companyName || sessionStorage.getItem('company_name') || 'COPROPIEDAD').trim();
        const companyNit = String(headerInfo?.companyNit || '').trim();

        const rows = lastAgingPdf.rows;
        const aoa: any[][] = [];

        // Encabezado institucional
        aoa.push([companyName.toUpperCase(), companyNit ? `NIT: ${companyNit}` : '']);
        aoa.push(['CARTERA POR EDADES PH POR CONCEPTO Y UNIDAD (VISTA FILTRADA)']);
        const metaRow = [`Fecha de Corte: ${toDate}`, `Filtro Unidad: ${unitLabel}`];
        if (omniSearch) metaRow.push(`Búsqueda: "${omniSearch}"`);
        if (statusLabel) metaRow.push(`Estado: ${statusLabel}`);
        metaRow.push(`Generado: ${new Date().toLocaleString('es-CO')}`);
        aoa.push(metaRow);
        aoa.push([]);

        // Encabezados de columnas
        aoa.push([
          'Unidad',
          'Propietario / Tercero',
          'Documento',
          'Concepto',
          'Por Vencer',
          '0 a 30 días',
          '31 a 60 días',
          '61 a 90 días',
          'Más de 90 días',
          'Total',
        ]);

        let currentUnidad = null;
        let subtotal = { por_vencer: 0, de_0_a_30: 0, de_31_a_60: 0, de_61_a_90: 0, mayor_a_90: 0, total: 0 };

        for (let i = 0; i < rows.length; i++) {
          const r = rows[i];
          if (currentUnidad !== r.unidad) {
            currentUnidad = r.unidad;
            subtotal = { por_vencer: 0, de_0_a_30: 0, de_31_a_60: 0, de_61_a_90: 0, mayor_a_90: 0, total: 0 };
          }

          aoa.push([
            r.unidad,
            r.ownerName || '—',
            r.ownerDoc || '—',
            r.concepto,
            Number(r.por_vencer || 0),
            Number(r.de_0_a_30 || 0),
            Number(r.de_31_a_60 || 0),
            Number(r.de_61_a_90 || 0),
            Number(r.mayor_a_90 || 0),
            Number(r.total || 0),
          ]);

          subtotal.por_vencer += Number(r.por_vencer || 0);
          subtotal.de_0_a_30 += Number(r.de_0_a_30 || 0);
          subtotal.de_31_a_60 += Number(r.de_31_a_60 || 0);
          subtotal.de_61_a_90 += Number(r.de_61_a_90 || 0);
          subtotal.mayor_a_90 += Number(r.mayor_a_90 || 0);
          subtotal.total += Number(r.total || 0);

          // Si es el último row o cambia de unidad en el siguiente, agregar subtotal por unidad habitacional
          const nextUnidad = rows[i + 1]?.unidad;
          if (nextUnidad !== currentUnidad) {
            aoa.push([
              `Subtotal ${currentUnidad}`,
              '',
              '',
              'SUBTOTAL UNIDAD',
              subtotal.por_vencer,
              subtotal.de_0_a_30,
              subtotal.de_31_a_60,
              subtotal.de_61_a_90,
              subtotal.mayor_a_90,
              subtotal.total,
            ]);
            aoa.push([]); // Línea en blanco estética entre unidades
          }
        }

        // Fila Total General
        aoa.push([
          'TOTAL GENERAL',
          '',
          '',
          'TOTAL CARTERA COPROPIEDAD',
          Number(lastAgingPdf.totals.por_vencer || 0),
          Number(lastAgingPdf.totals.de_0_a_30 || 0),
          Number(lastAgingPdf.totals.de_31_a_60 || 0),
          Number(lastAgingPdf.totals.de_61_a_90 || 0),
          Number(lastAgingPdf.totals.mayor_a_90 || 0),
          Number(lastAgingPdf.totals.total || 0),
        ]);

        const ws = XLSX.utils.aoa_to_sheet(aoa);
        ws['!cols'] = [
          { wch: 22 },
          { wch: 30 },
          { wch: 15 },
          { wch: 25 },
          { wch: 16 },
          { wch: 16 },
          { wch: 16 },
          { wch: 16 },
          { wch: 16 },
          { wch: 18 },
        ];

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Cartera por Edades');
        XLSX.writeFile(wb, `ph_cartera_edades_${getPhPdfDateStamp()}.xlsx`);
        showToast('Cartera por Edades exportada exitosamente a Excel.', 'success');
      } catch (err: any) {
        showToast(`Error al exportar Excel: ${err.message}`, 'error');
      }
    }

    let rawActiveParties: any[] = [];
    let rawCarteraList: any[] = [];
    let rawIntegrityInfo: any = null;
    let rawSysIntegrityInfo: any = null;

    const conceptKey = (label: string) => {
      let s = String(label || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s*\((?:proporcional|prorrateo)[^)]*\)/gi, '')
        .replace(/\s+/g, ' ')
        .trim()
        .toUpperCase();
      if (s.includes('ADMINISTRA')) return 'CUOTA DE ADMINISTRACION';
      if (s.includes('INTERES') && s.includes('MORA')) return 'INTERES DE MORA';
      return s;
    };

    const norm = (str: string) => String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();

    const conceptSort = (labelA: string, labelB: string) => {
      const normA = norm(labelA);
      const normB = norm(labelB);

      const isCuotaA = normA.includes('cuota de administracion') || normA.includes('cuota administracion');
      const isCuotaB = normB.includes('cuota de administracion') || normB.includes('cuota administracion');

      const isMoraA = normA.includes('interes de mora') || normA.includes('intereses de mora') || normA.includes('interes mora') || normA.includes('intereses mora');
      const isMoraB = normB.includes('interes de mora') || normB.includes('intereses de mora') || normB.includes('interes mora') || normB.includes('intereses mora');

      if (isCuotaA && !isCuotaB) return -1;
      if (!isCuotaA && isCuotaB) return 1;

      if (isMoraA && !isMoraB) return -1;
      if (!isMoraA && isMoraB) return 1;

      return labelA.localeCompare(labelB, 'es');
    };

    function renderIntegrity(info: any, sysIntegrity: any = null) {
      const box = document.getElementById('ph-cartera-integrity');
      if (!box) return;
      if (!info && !sysIntegrity) {
        box.innerHTML = '';
        return;
      }

      const difSys = Math.abs(Number(sysIntegrity?.diferenciaGlobal || 0));
      const difInfo = Math.abs(Number(info?.totals?.diferenciaGlobal || 0));
      const isGloballyBalanced = (sysIntegrity ? difSys <= 1 : true) && (info ? difInfo <= 1 : true);
      const isSysExactUnits = sysIntegrity && sysIntegrity.ok && sysIntegrity.balanced;
      const isTotallyBalanced = isGloballyBalanced && isSysExactUnits && (info ? info.isBalanced : true);

      let html = `
        <div class="rounded-2xl border transition-all overflow-hidden ${isGloballyBalanced ? 'bg-emerald-50/60 border-emerald-200' : 'bg-rose-50/60 border-rose-200'}">
          <div class="px-4 py-3 flex flex-wrap items-center justify-between gap-3 cursor-pointer select-none" id="ph-integrity-toggle">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-xl flex items-center justify-center text-sm shadow-2xs ${isGloballyBalanced ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">
                <i class="fas ${isGloballyBalanced ? 'fa-shield-check' : 'fa-triangle-exclamation'}"></i>
              </div>
              <div>
                <span class="text-xs font-bold ${isGloballyBalanced ? 'text-emerald-950' : 'text-rose-950'} block">
                  ${isTotallyBalanced
                    ? 'Integridad Contable 100% Cuadrada (Cartera PH === Libro Auxiliar 13459501)'
                    : (isGloballyBalanced
                      ? 'Integridad Contable Cuadrada Globalmente (Diferencia: $ 0,00)'
                      : 'Alerta: Se detectaron inconsistencias en la auditoría contable (Ley 675 / CTCP)')}
                </span>
                <span class="text-[11px] text-gray-500 block mt-0.5">
                  ${sysIntegrity ? `${sysIntegrity.balancedUnits || 0}/${sysIntegrity.unitsCount || 0} unidades en balance perfecto` : ''} · Diferencia global: <strong class="${isGloballyBalanced ? 'text-emerald-700' : 'text-rose-700'}">${_fmt(sysIntegrity?.diferenciaGlobal || 0)}</strong>
                </span>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" class="text-xs font-semibold px-3 py-1.5 rounded-xl border ${isGloballyBalanced ? 'bg-white/80 border-emerald-200 text-emerald-800 hover:bg-emerald-100' : 'bg-white/80 border-rose-200 text-rose-800 hover:bg-rose-100'} transition-all flex items-center gap-1.5">
                <span id="ph-integrity-btn-label">${isGloballyBalanced ? 'Ver detalles' : 'Ocultar detalles'}</span>
                <i class="fas fa-chevron-${isGloballyBalanced ? 'down' : 'up'}" id="ph-integrity-icon"></i>
              </button>
            </div>
          </div>
          <div id="ph-integrity-details" class="px-4 pb-4 pt-2 border-t ${isGloballyBalanced ? 'border-emerald-100 hidden' : 'border-rose-100'} space-y-3">
            ${sysIntegrity && sysIntegrity.ok ? `
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs ${isGloballyBalanced ? 'text-emerald-900' : 'text-rose-900'}">
                <div>Total Cartera PH: <strong>${_fmt(sysIntegrity.totalCartera)}</strong></div>
                <div>Total Libro (13459501): <strong>${_fmt(sysIntegrity.totalLibro)}</strong></div>
                <div>Diferencia Global: <strong>${_fmt(sysIntegrity.diferenciaGlobal)}</strong></div>
                <div>Auditoría: <span class="font-mono text-[11px]">${new Date(sysIntegrity.auditedAt || Date.now()).toLocaleTimeString()}</span></div>
              </div>
              ${sysIntegrity.mismatches && sysIntegrity.mismatches.length ? `
                <div class="mt-2 p-3 rounded-xl bg-white/90 border ${isGloballyBalanced ? 'border-amber-200 text-amber-900' : 'border-rose-200 text-rose-900'} text-xs">
                  <div class="font-bold mb-1">${sysIntegrity.mismatches.length} unidad(es) con micro-diferencia contable por centavos:</div>
                  ${sysIntegrity.mismatches.map((m: any) => `
                    <div>Unidad ${esc(m.code)} (${esc(m.name)}): Cartera ${_fmt(m.carteraBalance)} vs Libro ${_fmt(m.libroBalance)} (Dif: ${_fmt(m.diferencia)})</div>
                  `).join('')}
                </div>
              ` : ''}
            ` : ''}

            ${info ? `
              <div class="pt-2 border-t ${isGloballyBalanced ? 'border-emerald-100' : 'border-rose-100'}">
                <div class="flex items-center justify-between text-xs mb-2 ${isGloballyBalanced ? 'text-emerald-900' : 'text-rose-900'}">
                  <span class="font-semibold"><i class="fas fa-file-invoice mr-1.5"></i>Consistencia Operativa de Facturas y Recaudos</span>
                  <span>Facturas: <strong>${info.totals?.invoices || 0}</strong> | Líneas: <strong>${info.totals?.lines || 0}</strong></span>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-6 gap-2 text-[11px] text-gray-700">
                  <div>Facturas Emitidas: <strong>${_fmt(info.totals?.totalFacturas || 0)}</strong></div>
                  <div>Recaudo Total: <strong class="text-emerald-800">${_fmt(info.totals?.totalRecaudado || 0)}</strong></div>
                  <div>Canceladas 100%: <strong>${_fmt(info.totals?.totalCancelado || 0)}</strong></div>
                  <div>Abonos Parciales: <strong>${_fmt(info.totals?.totalAbonosParciales || 0)}</strong></div>
                  <div>Cartera Neta: <strong class="text-purple-900">${_fmt(info.totals?.totalPendiente || 0)}</strong></div>
                  <div>Diferencia: <strong class="${difInfo <= 1 ? 'text-emerald-700' : 'text-rose-700'}">${_fmt(info.totals?.diferenciaGlobal || 0)}</strong></div>
                </div>
                ${info.mismatches && info.mismatches.length ? `
                  <div class="mt-2 text-xs text-rose-800">
                    <div class="font-semibold mb-1">Facturas descuadradas (Top ${Math.min(5, info.mismatches.length)}):</div>
                    ${info.mismatches.slice(0, 5).map((m: any) =>
                      `<div>#${esc(m.number)} (${esc(m.period)}): Factura ${_fmt(m.totalFactura)} vs Líneas ${_fmt(m.totalOriginalLines || m.totalLineas)} (dif ${_fmt(m.diferencia)})</div>`
                    ).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>
        </div>
      `;
      box.innerHTML = html;

      const toggleBtn = document.getElementById('ph-integrity-toggle');
      toggleBtn?.addEventListener('click', () => {
        const details = document.getElementById('ph-integrity-details');
        const icon = document.getElementById('ph-integrity-icon');
        const label = document.getElementById('ph-integrity-btn-label');
        if (details && icon && label) {
          const isHidden = details.classList.contains('hidden');
          details.classList.toggle('hidden', !isHidden);
          icon.className = `fas fa-chevron-${isHidden ? 'up' : 'down'}`;
          label.textContent = isHidden ? 'Ocultar detalles' : 'Ver detalles';
        }
      });
    }

    function renderKpis(filteredParties: any[], rowsBal: any[]) {
      const kpiContainer = document.getElementById('ph-cartera-kpi-bar');
      if (!kpiContainer) return;

      let grandDebits = 0;
      let grandCredits = 0;
      let totalAdm = 0;
      let totalMora = 0;
      let totalPrejuridico = 0;
      let creditUnitsCount = 0;
      const otherConceptsMap = new Map<string, number>();

      for (const r of rowsBal) {
        grandDebits += Number(r.carteraExigible || 0);
        const ant = Number(r.saldoAnticipo || 0);
        if (ant > 0.01) {
          grandCredits += ant;
          creditUnitsCount++;
        }
        for (const [cKey, cVal] of Object.entries(r.byConcept || {})) {
          const numVal = Number(cVal || 0);
          if (numVal <= 0.01) continue;
          if (cKey === 'CUOTA DE ADMINISTRACION') {
            totalAdm += numVal;
          } else if (cKey === 'INTERES DE MORA') {
            totalMora += numVal;
          } else {
            otherConceptsMap.set(cKey, (otherConceptsMap.get(cKey) || 0) + numVal);
          }
        }
      }

      totalAdm = Math.round(totalAdm * 100) / 100;
      totalMora = Math.round(totalMora * 100) / 100;
      grandDebits = Math.round(grandDebits * 100) / 100;
      grandCredits = Math.round(grandCredits * 100) / 100;

      let totalOtros = 0;
      for (const val of otherConceptsMap.values()) {
        totalOtros += val;
      }
      totalOtros = Math.round(totalOtros * 100) / 100;

      for (const p of filteredParties) {
        const amt = Number(p.amount || 0);
        const days = Number(p.diasMoraRaw !== undefined ? p.diasMoraRaw : p.diasMora || 0);
        if (days > 90 && amt > 0 && p.estado !== 'saldo_a_favor') {
          totalPrejuridico += amt;
        }
      }

      const totalNeto = Math.round((grandDebits - grandCredits) * 100) / 100;
      const hasOtherConcepts = totalOtros > 0.01;

      kpiContainer.className = hasOtherConcepts
        ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4'
        : 'grid grid-cols-2 md:grid-cols-5 gap-3 mb-4';

      let otherConceptSubtitle = 'Extras, multas y otros';
      if (otherConceptsMap.size === 1) {
        const singleKey = Array.from(otherConceptsMap.keys())[0];
        otherConceptSubtitle = singleKey.charAt(0) + singleKey.slice(1).toLowerCase();
      } else if (otherConceptsMap.size > 1) {
        otherConceptSubtitle = `${otherConceptsMap.size} conceptos adicionales`;
      }

      kpiContainer.innerHTML = `
        <div class="p-3.5 rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
          <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
            <span>Cartera Exigible</span>
            <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-purple-50 text-purple-700">
              <i class="fas fa-coins text-xs"></i>
            </div>
          </div>
          <div class="text-lg font-black tracking-tight text-purple-950">${_fmt(grandDebits)}</div>
          <div class="text-[11px] text-gray-400 mt-0.5">Saldo neto: ${_fmt(totalNeto)}</div>
        </div>

        <div class="p-3.5 rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
          <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
            <span>Cuotas Admón</span>
            <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-blue-50 text-blue-700">
              <i class="fas fa-building text-xs"></i>
            </div>
          </div>
          <div class="text-lg font-black tracking-tight text-blue-950">${_fmt(totalAdm)}</div>
          <div class="text-[11px] text-gray-400 mt-0.5">Capital ordinario causante</div>
        </div>

        <div class="p-3.5 rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
          <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
            <span>Intereses de Mora</span>
            <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-amber-50 text-amber-700">
              <i class="fas fa-percent text-xs"></i>
            </div>
          </div>
          <div class="text-lg font-black tracking-tight text-amber-950">${_fmt(totalMora)}</div>
          <div class="text-[11px] text-gray-400 mt-0.5">Tasa máxima Ley 675</div>
        </div>

        ${hasOtherConcepts ? `
          <div class="p-3.5 rounded-2xl border border-indigo-200/80 bg-white shadow-2xs">
            <div class="flex items-center justify-between text-xs text-indigo-700 font-semibold mb-1">
              <span>Otros Conceptos</span>
              <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-indigo-50 text-indigo-700">
                <i class="fas fa-layer-group text-xs"></i>
              </div>
            </div>
            <div class="text-lg font-black tracking-tight text-indigo-950">${_fmt(totalOtros)}</div>
            <div class="text-[11px] text-indigo-600 font-medium mt-0.5 truncate" title="${esc(otherConceptSubtitle)}">${esc(otherConceptSubtitle)}</div>
          </div>
        ` : ''}

        <div class="p-3.5 rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
          <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
            <span>Cobro Prejurídico</span>
            <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-rose-50 text-rose-700">
              <i class="fas fa-gavel text-xs"></i>
            </div>
          </div>
          <div class="text-lg font-black tracking-tight text-rose-950">${_fmt(totalPrejuridico)}</div>
          <div class="text-[11px] text-rose-600 font-medium mt-0.5">Cartera &gt; 90 días</div>
        </div>

        <div class="p-3.5 rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
          <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
            <span>Saldos a Favor</span>
            <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-emerald-50 text-emerald-700">
              <i class="fas fa-piggy-bank text-xs"></i>
            </div>
          </div>
          <div class="text-lg font-black tracking-tight text-emerald-950">${_fmt(grandCredits)}</div>
          <div class="text-[11px] text-emerald-700 font-medium mt-0.5">${creditUnitsCount} unidades con anticipos</div>
        </div>
      `;
    }

    function applyFilterAndRender() {
      const searchRaw = (document.getElementById('ph-cartera-omni-search') as HTMLInputElement)?.value || '';
      const searchNorm = norm(searchRaw);
      const selectedUnitId = (document.getElementById('ph-cartera-unit-filter') as HTMLSelectElement)?.value || '';
      const selectedConceptVal = (document.getElementById('ph-cartera-concept-filter') as HTMLSelectElement)?.value || '';
      const selectedStatus = (document.getElementById('ph-cartera-status-filter') as HTMLSelectElement)?.value || 'ALL';

      // 1. Agrupar previamente por unidad para calcular estado de la unidad
      const unitSummaryMap = new Map();
      for (const p of rawActiveParties) {
        const uId = String(p.propertyId || '');
        if (!unitSummaryMap.has(uId)) {
          unitSummaryMap.set(uId, {
            deuda: 0,
            anticipo: 0,
            hasCritical90: false,
            hasCredit: false,
          });
        }
        const s = unitSummaryMap.get(uId);
        const amt = Number(p.amount || 0);
        const days = Number(p.diasMoraRaw !== undefined ? p.diasMoraRaw : p.diasMora || 0);
        if (p.estado === 'saldo_a_favor' || amt < -0.01) {
          s.anticipo += Math.abs(amt);
          s.hasCredit = true;
        } else {
          s.deuda += amt;
          if (days > 90 && amt > 0) s.hasCritical90 = true;
        }
        if (Number(p.saldoAnticipo || 0) > 0) {
          s.hasCredit = true;
        }
      }

      // 2. Filtrar partidas abiertas según criterios
      const filteredParties = rawActiveParties.filter(p => {
        // Filtro por unidad específica en dropdown
        if (selectedUnitId && String(p.propertyId) !== selectedUnitId) {
          return false;
        }

        // Filtro por concepto en dropdown
        if (selectedConceptVal) {
          if (String(p.conceptoId || '') !== selectedConceptVal && conceptKey(p.concepto || '') !== conceptKey(selectedConceptVal)) {
            return false;
          }
        }

        // Filtro por estado de cartera
        const uSum = unitSummaryMap.get(String(p.propertyId || '')) || { deuda: 0, anticipo: 0, hasCritical90: false, hasCredit: false };
        if (selectedStatus === 'WITH_DEBT' && uSum.deuda <= 0.01) return false;
        if (selectedStatus === 'CRITICAL_90' && !uSum.hasCritical90) return false;
        if (selectedStatus === 'CREDIT_BALANCE' && !uSum.hasCredit && uSum.anticipo <= 0.01) return false;
        if (selectedStatus === 'UP_TO_DATE' && uSum.deuda > 0.01) return false;

        // Búsqueda Omni (Unidad, Nombre, Tercero, Documento, Concepto)
        if (searchNorm) {
          const matchCode = norm(p.propertyCode).includes(searchNorm);
          const matchName = norm(p.propertyName).includes(searchNorm);
          const matchOwner = norm(p.ownerName).includes(searchNorm);
          const matchDoc = norm(p.ownerDoc).includes(searchNorm);
          const matchConcept = norm(p.concepto).includes(searchNorm);
          const matchInvoice = norm(p.invoiceNumber).includes(searchNorm);
          if (!matchCode && !matchName && !matchOwner && !matchDoc && !matchConcept && !matchInvoice) {
            return false;
          }
        }

        return true;
      });

      // 3. Renderizar Tab 1: Saldos Cuentas por Cobrar
      const thead = document.getElementById('ph-cartera-resumen-thead');
      const colgroup = document.getElementById('ph-cartera-resumen-colgroup');
      const tbody = document.getElementById('ph-cartera-resumen-tbody');
      const tfoot = document.getElementById('ph-cartera-resumen-tfoot');
      const balMeta = document.getElementById('ph-cartera-bal-meta');
      const balBadge = document.getElementById('ph-cartera-bal-count-badge');
      const pdfBalBtn = document.getElementById('ph-cartera-pdf-bal') as HTMLButtonElement;
      const excelBalBtn = document.getElementById('ph-cartera-excel-bal') as HTMLButtonElement;

      if (filteredParties.length === 0) {
        if (colgroup) {
          colgroup.innerHTML = `
            <col style="width:170px">
            <col style="width:200px">
            <col style="width:140px">
            <col style="width:130px">
            <col style="width:140px">
            <col style="width:115px">`;
        }
        if (thead) {
          thead.innerHTML = `
          <tr>
            <th>Unidad</th>
            <th>Propietario / Tercero</th>
            <th class="text-right">Cartera Exigible</th>
            <th class="text-right">Saldos a Favor</th>
            <th class="text-right">Saldo Neto</th>
            <th class="text-center">Estado</th>
          </tr>`;
        }
        if (tbody) {
          tbody.innerHTML = `<tr><td colspan="6" class="text-center py-6 text-gray-400">No se encontraron saldos para los filtros aplicados.</td></tr>`;
        }
        if (tfoot) tfoot.innerHTML = '';
        if (balMeta) balMeta.innerHTML = `<i class="fas fa-info-circle mr-1 text-purple-600"></i>Sin datos con los filtros seleccionados.`;
        if (balBadge) balBadge.textContent = '0 unidades';
        if (pdfBalBtn) pdfBalBtn.disabled = true;
        if (excelBalBtn) excelBalBtn.disabled = true;
        lastBalPdf = null;
        renderKpis([], []);
      } else {
        const conceptMap = new Map();
        for (const p of filteredParties) {
          if (p.estado === 'saldo_a_favor' || Number(p.amount || 0) < -0.01) continue;
          let cLabel = String(p.concepto || 'Concepto').trim() || 'Concepto';
          const cKey = conceptKey(cLabel);
          if (cKey === 'CUOTA DE ADMINISTRACION') {
            cLabel = 'Cuota de administración';
          } else if (cKey === 'INTERES DE MORA') {
            cLabel = 'Interés de mora';
          } else {
            cLabel = cLabel.replace(/\s*\((?:proporcional|prorrateo)[^)]*\)/gi, '').trim() || 'Concepto';
          }
          if (!conceptMap.has(cKey)) conceptMap.set(cKey, cLabel);
        }
        const concepts = [...conceptMap.entries()]
          .map(([id, label]) => ({ id, label }))
          .sort((a, b) => conceptSort(a.label, b.label));

        const byUnit = new Map();
        for (const p of filteredParties) {
          const uLabel = [p.propertyCode, p.propertyName].filter(Boolean).join(' - ') || 'Unidad';
          const unitKey = `${p.propertyId}|${uLabel}`;
          if (!byUnit.has(unitKey)) {
            byUnit.set(unitKey, {
              propertyId: p.propertyId,
              unidad: uLabel,
              ownerName: p.ownerName || '',
              ownerDoc: p.ownerDoc || '',
              byConcept: {},
              carteraExigible: 0,
              saldoAnticipo: 0,
              totalNeto: 0,
              maxDiasMora: 0,
            });
          }
          const row = byUnit.get(unitKey);
          if (!row.ownerName && p.ownerName) {
            row.ownerName = p.ownerName;
            row.ownerDoc = p.ownerDoc || '';
          }
          const amt = Number(p.amount || 0);
          const days = Number(p.diasMoraRaw !== undefined ? p.diasMoraRaw : p.diasMora || 0);
          if (days > row.maxDiasMora && amt > 0) row.maxDiasMora = days;

          if (p.estado === 'saldo_a_favor' || amt < -0.01) {
            row.saldoAnticipo += Math.abs(amt);
          } else {
            const cKey = conceptKey(p.concepto || 'Concepto');
            row.byConcept[cKey] = (row.byConcept[cKey] || 0) + amt;
            row.carteraExigible += amt;
          }
          if (p.saldoAnticipo && Number(p.saldoAnticipo) > 0) {
            row.saldoAnticipo = Math.max(row.saldoAnticipo, Number(p.saldoAnticipo));
          }
        }

        const rows = [...byUnit.values()].sort((a, b) => a.unidad.localeCompare(b.unidad, 'es'));

        const totalByConcept: any = {};
        let grandExigible = 0;
        let grandAnticipos = 0;
        let grandNeto = 0;
        let creditUnitsCount = 0;

        for (const r of rows) {
          r.carteraExigible = Math.round(r.carteraExigible * 100) / 100;
          r.saldoAnticipo = Math.round(r.saldoAnticipo * 100) / 100;
          r.totalNeto = Math.round((r.carteraExigible - r.saldoAnticipo) * 100) / 100;

          grandExigible += r.carteraExigible;
          grandAnticipos += r.saldoAnticipo;
          grandNeto += r.totalNeto;
          if (r.saldoAnticipo > 0.01) creditUnitsCount++;

          for (const c of concepts) {
            totalByConcept[c.id] = (totalByConcept[c.id] || 0) + Number(r.byConcept[c.id] || 0);
          }
        }
        grandExigible = Math.round(grandExigible * 100) / 100;
        grandAnticipos = Math.round(grandAnticipos * 100) / 100;
        grandNeto = Math.round(grandNeto * 100) / 100;

        if (balBadge) balBadge.textContent = `${rows.length} ${rows.length === 1 ? 'unidad' : 'unidades'}`;
        if (balMeta) {
          balMeta.innerHTML = `Unidades: <strong>${rows.length}</strong> · Cartera Exigible: <strong class="text-purple-950 font-bold">${_fmt(grandExigible)}</strong>${grandAnticipos > 0 ? ` · Saldos a favor: <strong class="text-emerald-700 font-semibold">-${_fmt(grandAnticipos)} (${creditUnitsCount} unidades)</strong>` : ''} · Saldo neto CxC: <strong class="text-gray-950 font-black">${_fmt(grandNeto)}</strong>`;
        }

        if (colgroup) {
          colgroup.innerHTML = `
            <col style="width:170px">
            <col style="width:200px">
            ${concepts.map(() => '<col style="width:135px">').join('')}
            <col style="width:145px">
            <col style="width:135px">
            <col style="width:145px">
            <col style="width:115px">`;
        }

        if (thead) {
          thead.innerHTML = `
          <tr>
            <th>Unidad</th>
            <th>Propietario / Tercero</th>
            ${concepts.map(c => `<th class="text-right">${esc(c.label)}</th>`).join('')}
            <th class="text-right text-purple-950 font-bold bg-purple-50/50">Cartera Exigible</th>
            <th class="text-right text-emerald-900 font-bold bg-emerald-50/50">Saldos a Favor</th>
            <th class="text-right text-gray-900 font-bold bg-gray-100/60">Saldo Neto</th>
            <th class="text-center">Estado</th>
          </tr>`;
        }

        if (tbody) {
          tbody.innerHTML = rows.map(r => {
            const hasCredit = r.saldoAnticipo > 0 && r.carteraExigible <= 0;
            const hasCritical = r.maxDiasMora > 90 && r.carteraExigible > 0;
            return `
            <tr class="${hasCredit ? 'bg-emerald-50/20' : (hasCritical ? 'bg-rose-50/15' : 'hover:bg-gray-50/50')} transition-colors">
              <td class="font-semibold text-gray-900">${esc(r.unidad)}</td>
              <td>
                <span class="text-xs font-medium text-gray-800">${esc(r.ownerName || '—')}</span>
                ${r.ownerDoc ? `<br><span class="text-[11px] text-gray-400 font-mono">${esc(r.ownerDoc)}</span>` : ''}
              </td>
              ${concepts.map(c => {
                const v = Number(r.byConcept[c.id] || 0);
                if (Math.abs(v) < 0.01) return `<td class="text-right text-gray-300 font-mono">—</td>`;
                return `<td class="text-right font-medium font-mono text-gray-800">${_fmt(v)}</td>`;
              }).join('')}
              <td class="text-right font-bold font-mono text-purple-950 bg-purple-50/20">
                ${r.carteraExigible > 0 ? _fmt(r.carteraExigible) : '—'}
              </td>
              <td class="text-right font-semibold font-mono text-emerald-700 bg-emerald-50/20">
                ${r.saldoAnticipo > 0 ? `(${_fmt(r.saldoAnticipo)})` : '—'}
              </td>
              <td class="text-right font-black font-mono bg-gray-50/40 ${r.totalNeto < 0 ? 'text-emerald-700' : (r.totalNeto > 0 ? 'text-gray-900' : 'text-gray-400')}">
                ${r.totalNeto < 0 ? `(${_fmt(Math.abs(r.totalNeto))})` : _fmt(r.totalNeto)}
              </td>
              <td class="text-center">
                ${hasCredit
                  ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800" title="Saldo a favor disponible para cuotas futuras"><i class="fas fa-piggy-bank mr-1"></i>A favor</span>`
                  : (hasCritical
                    ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800" title="Cartera mayor a 90 días (Cobro prejurídico Ley 675)"><i class="fas fa-gavel mr-1"></i>Prejurídico</span>`
                    : (r.carteraExigible > 0
                      ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800" title="Mora corriente"><i class="fas fa-clock mr-1"></i>En mora</span>`
                      : `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800" title="Sin deuda pendiente"><i class="fas fa-check mr-1"></i>Al día</span>`))}
              </td>
            </tr>`;
          }).join('');
        }

        if (tfoot) {
          tfoot.innerHTML = `
            <tr class="bg-gray-100/90 border-t-2 border-gray-300">
              <td colspan="2" class="font-bold text-gray-900">Total general (${rows.length} unidades)</td>
              ${concepts.map(c => {
                const tv = Number(totalByConcept[c.id] || 0);
                return `<td class="font-bold font-mono text-right text-gray-900">${tv ? _fmt(tv) : '—'}</td>`;
              }).join('')}
              <td class="font-black font-mono text-right text-purple-950 bg-purple-100/60">${_fmt(grandExigible)}</td>
              <td class="font-bold font-mono text-right text-emerald-700 bg-emerald-100/60">${grandAnticipos > 0 ? `(${_fmt(grandAnticipos)})` : '—'}</td>
              <td class="font-black font-mono text-right text-gray-950 bg-gray-200/70">${grandNeto < 0 ? `(${_fmt(Math.abs(grandNeto))})` : _fmt(grandNeto)}</td>
              <td></td>
            </tr>`;
        }

        lastBalPdf = { concepts, rows, totalByConcept, grandExigible, grandAnticipos, grandNeto };
        if (pdfBalBtn) pdfBalBtn.disabled = false;
        if (excelBalBtn) excelBalBtn.disabled = false;

        // 4. Renderizar KPIs
        renderKpis(filteredParties, rows);
      }

      // 5. Renderizar Tab 2: Cartera por Edades
      const agingTbody = document.getElementById('ph-cartera-detalle-tbody');
      const agingTfoot = document.getElementById('ph-cartera-detalle-tfoot');
      const agingMeta = document.getElementById('ph-cartera-aging-meta');
      const agingBadge = document.getElementById('ph-cartera-aging-count-badge');
      const pdfAgingBtn = document.getElementById('ph-cartera-pdf-aging') as HTMLButtonElement;
      const excelAgingBtn = document.getElementById('ph-cartera-excel-aging') as HTMLButtonElement;

      if (filteredParties.length === 0) {
        if (agingTbody) {
          agingTbody.innerHTML = `<tr><td colspan="9" class="text-center py-6 text-gray-400">No se encontró cartera por edades para los filtros aplicados.</td></tr>`;
        }
        if (agingTfoot) agingTfoot.innerHTML = '';
        if (agingMeta) agingMeta.innerHTML = `<i class="fas fa-info-circle mr-1 text-amber-600"></i>Sin datos con los filtros seleccionados.`;
        if (agingBadge) agingBadge.textContent = '0 unidades';
        if (pdfAgingBtn) pdfAgingBtn.disabled = true;
        if (excelAgingBtn) excelAgingBtn.disabled = true;
        lastAgingPdf = null;
      } else {
        const bucketize = (days: any) => {
          const d = Number(days || 0);
          if (d < 0) return 'por_vencer';
          if (d <= 30) return 'b0_30';
          if (d <= 60) return 'b31_60';
          if (d <= 90) return 'b61_90';
          return 'b90p';
        };

        const grouped: any = {};
        for (const p of filteredParties) {
          const bucket = bucketize(p.diasMoraRaw !== undefined ? p.diasMoraRaw : p.diasMora);
          const amount = Number(p.amount || 0);
          const uLabel = [p.propertyCode, p.propertyName].filter(Boolean).join(' - ') || 'Unidad';
          let concept = String(p.concepto || 'Concepto').trim();
          const cKey = conceptKey(concept);
          if (cKey === 'CUOTA DE ADMINISTRACION') {
            concept = 'Cuota de administración';
          } else if (cKey === 'INTERES DE MORA') {
            concept = 'Interés de mora';
          } else {
            concept = concept.replace(/\s*\((?:proporcional|prorrateo)[^)]*\)/gi, '').trim() || 'Concepto';
          }
          if (!grouped[uLabel]) grouped[uLabel] = {};
          if (!grouped[uLabel][concept]) {
            grouped[uLabel][concept] = {
              unidad: uLabel,
              ownerName: p.ownerName || '',
              ownerDoc: p.ownerDoc || '',
              concepto: concept,
              por_vencer: 0,
              de_0_a_30: 0,
              de_31_a_60: 0,
              de_61_a_90: 0,
              mayor_a_90: 0,
              total: 0,
            };
          }
          const row = grouped[uLabel][concept];
          if (!row.ownerName && p.ownerName) {
            row.ownerName = p.ownerName;
            row.ownerDoc = p.ownerDoc || '';
          }
          if (bucket === 'por_vencer') row.por_vencer += amount;
          else if (bucket === 'b0_30') row.de_0_a_30 += amount;
          else if (bucket === 'b31_60') row.de_31_a_60 += amount;
          else if (bucket === 'b61_90') row.de_61_a_90 += amount;
          else if (bucket === 'b90p') row.mayor_a_90 += amount;
          row.total += amount;
        }

        const allRows: any[] = [];
        const bodyRows: string[] = [];
        let totals = { por_vencer: 0, de_0_a_30: 0, de_31_a_60: 0, de_61_a_90: 0, mayor_a_90: 0, total: 0 };
        const unitKeys = Object.keys(grouped).sort((a, b) => a.localeCompare(b, 'es'));

        unitKeys.forEach(unidad => {
          const concepts = grouped[unidad];
          let subtotal = { por_vencer: 0, de_0_a_30: 0, de_31_a_60: 0, de_61_a_90: 0, mayor_a_90: 0, total: 0 };
          bodyRows.push(`<tr class="bg-gray-100/70 border-t border-gray-200">
            <td colspan="9" class="font-bold px-3 py-1.5 text-xs text-gray-800">
              <i class="fas fa-building mr-1.5 text-purple-600"></i>${esc(unidad)}
            </td>
          </tr>`);

          Object.keys(concepts).sort(conceptSort).forEach(concepto => {
            const r = concepts[concepto];
            const hasCritical = Number(r.mayor_a_90 || 0) > 0;
            bodyRows.push(`<tr class="hover:bg-gray-50/50 transition-colors">
              <td class="font-semibold text-gray-900">${esc(r.unidad)}</td>
              <td>
                <span class="text-xs font-medium text-gray-800">${esc(r.ownerName || '—')}</span>
                ${r.ownerDoc ? `<br><span class="text-[11px] text-gray-400 font-mono">${esc(r.ownerDoc)}</span>` : ''}
              </td>
              <td class="text-gray-700">${esc(r.concepto)}</td>
              <td class="text-right font-mono ${r.por_vencer > 0 ? 'text-emerald-700 font-medium' : 'text-gray-400'}">${r.por_vencer ? _fmt(r.por_vencer) : '—'}</td>
              <td class="text-right font-mono ${r.de_0_a_30 > 0 ? 'text-gray-800 font-medium' : 'text-gray-400'}">${r.de_0_a_30 ? _fmt(r.de_0_a_30) : '—'}</td>
              <td class="text-right font-mono ${r.de_31_a_60 > 0 ? 'text-amber-800 font-medium' : 'text-gray-400'}">${r.de_31_a_60 ? _fmt(r.de_31_a_60) : '—'}</td>
              <td class="text-right font-mono ${r.de_61_a_90 > 0 ? 'text-orange-800 font-medium' : 'text-gray-400'}">${r.de_61_a_90 ? _fmt(r.de_61_a_90) : '—'}</td>
              <td class="text-right font-mono ${hasCritical ? 'text-rose-700 font-bold' : 'text-gray-400'}">
                ${r.mayor_a_90 ? _fmt(r.mayor_a_90) : '—'}
                ${hasCritical ? `<span class="ml-1 inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-100 text-rose-800" title="Tramo mayor a 90 días (Pase a Cobro Prejurídico Ley 675)">Prejurídico</span>` : ''}
              </td>
              <td class="text-right font-bold font-mono text-gray-900">${_fmt(r.total)}</td>
            </tr>`);

            allRows.push({ ...r });
            subtotal.por_vencer += r.por_vencer;
            subtotal.de_0_a_30 += r.de_0_a_30;
            subtotal.de_31_a_60 += r.de_31_a_60;
            subtotal.de_61_a_90 += r.de_61_a_90;
            subtotal.mayor_a_90 += r.mayor_a_90;
            subtotal.total += r.total;
          });

          // Fila Subtotal por Unidad
          bodyRows.push(`<tr class="bg-amber-50/40 border-b border-gray-200">
            <td colspan="3" class="font-bold text-xs text-amber-950">Subtotal ${esc(unidad)}</td>
            <td class="font-bold font-mono text-right text-emerald-800">${subtotal.por_vencer ? _fmt(subtotal.por_vencer) : '—'}</td>
            <td class="font-bold font-mono text-right text-gray-900">${subtotal.de_0_a_30 ? _fmt(subtotal.de_0_a_30) : '—'}</td>
            <td class="font-bold font-mono text-right text-amber-900">${subtotal.de_31_a_60 ? _fmt(subtotal.de_31_a_60) : '—'}</td>
            <td class="font-bold font-mono text-right text-orange-900">${subtotal.de_61_a_90 ? _fmt(subtotal.de_61_a_90) : '—'}</td>
            <td class="font-bold font-mono text-right text-rose-900">${subtotal.mayor_a_90 ? _fmt(subtotal.mayor_a_90) : '—'}</td>
            <td class="font-black font-mono text-right text-gray-900">${_fmt(subtotal.total)}</td>
          </tr>`);

          totals.por_vencer += subtotal.por_vencer;
          totals.de_0_a_30 += subtotal.de_0_a_30;
          totals.de_31_a_60 += subtotal.de_31_a_60;
          totals.de_61_a_90 += subtotal.de_61_a_90;
          totals.mayor_a_90 += subtotal.mayor_a_90;
          totals.total += subtotal.total;
        });

        if (agingBadge) agingBadge.textContent = `${unitKeys.length} ${unitKeys.length === 1 ? 'unidad' : 'unidades'}`;
        if (agingMeta) {
          agingMeta.innerHTML = `Unidades con cartera: <strong>${unitKeys.length}</strong> · Total Cartera por Edades: <strong class="text-amber-950 font-bold">${_fmt(totals.total)}</strong> · Crítico &gt; 90d: <strong class="text-rose-700">${_fmt(totals.mayor_a_90)}</strong>`;
        }

        if (agingTbody) agingTbody.innerHTML = bodyRows.join('');
        if (agingTfoot) {
          agingTfoot.innerHTML = `
            <tr class="bg-gray-100 border-t-2 border-gray-300">
              <td colspan="3" class="font-black text-gray-900">Total General Cartera por Edades</td>
              <td class="font-bold font-mono text-right text-emerald-800">${totals.por_vencer ? _fmt(totals.por_vencer) : '—'}</td>
              <td class="font-bold font-mono text-right text-gray-900">${totals.de_0_a_30 ? _fmt(totals.de_0_a_30) : '—'}</td>
              <td class="font-bold font-mono text-right text-amber-900">${totals.de_31_a_60 ? _fmt(totals.de_31_a_60) : '—'}</td>
              <td class="font-bold font-mono text-right text-orange-900">${totals.de_61_a_90 ? _fmt(totals.de_61_a_90) : '—'}</td>
              <td class="font-bold font-mono text-right text-rose-900">${totals.mayor_a_90 ? _fmt(totals.mayor_a_90) : '—'}</td>
              <td class="font-black font-mono text-right text-gray-900">${_fmt(totals.total)}</td>
            </tr>`;
        }

        lastAgingPdf = { rows: allRows, totals };
        if (pdfAgingBtn) pdfAgingBtn.disabled = false;
        if (excelAgingBtn) excelAgingBtn.disabled = false;
      }
    }

    async function loadCartera(force = false) {
      const refreshBtn = document.getElementById('ph-cartera-refresh-btn') as HTMLButtonElement;
      const toDate = (document.getElementById('ph-cartera-to') as HTMLInputElement)?.value || '';

      if (refreshBtn) {
        refreshBtn.disabled = true;
        refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Actualizando...';
      }

      const tbody = document.getElementById('ph-cartera-resumen-tbody');
      const agingTbody = document.getElementById('ph-cartera-detalle-tbody');
      if (tbody) tbody.innerHTML = `<tr><td colspan="3" class="text-center py-6 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando saldos al corte...</td></tr>`;
      if (agingTbody) agingTbody.innerHTML = `<tr><td colspan="9" class="text-center py-6 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando cartera por edades...</td></tr>`;

      try {
        const { openParties, cartera, integrity, sysIntegrity } = await (API as any).getPhCarteraBundle('', '', toDate, { forceRefresh: force });

        rawActiveParties = (openParties || []).filter((p: any) => p.estado !== 'cancelado');
        rawCarteraList = cartera || [];
        rawIntegrityInfo = integrity;
        rawSysIntegrityInfo = sysIntegrity;

        renderIntegrity(integrity, sysIntegrity);

        // Actualizar opciones de concepto en el select
        const conceptFilter = document.getElementById('ph-cartera-concept-filter') as HTMLSelectElement;
        if (conceptFilter) {
          const currentVal = conceptFilter.value;
          conceptFilter.innerHTML = `<option value="">Todos los Conceptos</option>${cartera.map((x: any) =>
            `<option value="${esc(x.conceptoId)}">${esc(x.concepto)}</option>`).join('')}`;
          conceptFilter.value = currentVal;
        }

        applyFilterAndRender();
      } catch (err: any) {
        console.error(err);
        showToast(`Error al cargar cartera: ${err.message}`, 'error');
        if (tbody) tbody.innerHTML = `<tr><td colspan="3" class="text-center py-6 text-rose-500">${esc(err.message)}</td></tr>`;
        if (agingTbody) agingTbody.innerHTML = `<tr><td colspan="9" class="text-center py-6 text-rose-500">${esc(err.message)}</td></tr>`;
      } finally {
        if (refreshBtn) {
          refreshBtn.disabled = false;
          refreshBtn.innerHTML = '<i class="fas fa-rotate"></i> Actualizar';
        }
      }
    }

    // Configuración de listeners reactivos
    let debounceTimer: any = null;
    const searchInput = document.getElementById('ph-cartera-omni-search') as HTMLInputElement;
    const clearBtn = document.getElementById('ph-cartera-search-clear') as HTMLButtonElement;

    searchInput?.addEventListener('input', () => {
      if (clearBtn) clearBtn.classList.toggle('hidden', !searchInput.value);
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        applyFilterAndRender();
      }, 150);
    });

    clearBtn?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      clearBtn.classList.add('hidden');
      applyFilterAndRender();
    });

    document.getElementById('ph-cartera-unit-filter')?.addEventListener('change', applyFilterAndRender);
    document.getElementById('ph-cartera-concept-filter')?.addEventListener('change', applyFilterAndRender);
    document.getElementById('ph-cartera-status-filter')?.addEventListener('change', applyFilterAndRender);

    document.getElementById('ph-cartera-refresh-btn')?.addEventListener('click', () => loadCartera(true));
    document.getElementById('ph-cartera-to')?.addEventListener('change', () => loadCartera(true));

    document.getElementById('ph-cartera-pdf-bal')?.addEventListener('click', exportPhCarteraBalPdf);
    document.getElementById('ph-cartera-excel-bal')?.addEventListener('click', exportPhCarteraBalExcel);
    document.getElementById('ph-cartera-pdf-aging')?.addEventListener('click', exportPhCarteraAgingPdf);
    document.getElementById('ph-cartera-excel-aging')?.addEventListener('click', exportPhCarteraAgingExcel);

    // Cargar automáticamente al entrar para experiencia fluida
    loadCartera();

  } catch (err) {
    c.innerHTML = `<div class="p-6 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

// ══════════════════════════════════════════════════════════════════════════════
// TAB: UNIDADES HABITACIONALES
// ══════════════════════════════════════════════════════════════════════════════
async function renderPhUnidades(c) {
  c.innerHTML = `<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>`;
  try {
    const properties = await API.getPhProperties(false);
    const canEditUnits = can('canWrite');
    const activeProps = properties.filter(p => p.active !== false);
    const active   = activeProps.length;
    const inactive = properties.length - active;
    const totalCoef = Math.round(activeProps.reduce((s, p) => s + Number(p.coef_participacion || 0), 0) * 10000) / 10000;
    const coefOk = Math.abs(totalCoef - 100) <= 0.01;
    const coefColor = coefOk ? '#059669' : (totalCoef > 100.01 ? '#DC2626' : '#D97706');
    const coefBg    = coefOk ? '#ECFDF5' : (totalCoef > 100.01 ? '#FEE2E2' : '#FEF3C7');
    const towers = Array.from(new Set(properties.map(p => String(p.tower || '').trim()).filter(Boolean))).sort();

    c.innerHTML = `
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        ${phKpi('Total unidades',  properties.length, 'fas fa-building',    '#7C3AED', '#F5F3FF')}
        ${phKpi('Activas',         active,             'fas fa-check-circle','#059669', '#ECFDF5')}
        ${phKpi('Inactivas',       inactive,           'fas fa-pause-circle','#C46516', '#FFF8F0')}
        ${phKpi('Coef. Total (Ley 675)', `${totalCoef.toFixed(4)}%`, 'fas fa-chart-pie', coefColor, coefBg)}
      </div>
      ${!coefOk && active > 0 ? `
        <div class="mb-4 p-3 rounded-xl border text-xs flex items-center justify-between gap-2"
          style="background:${coefBg};border-color:${coefColor}33;color:${coefColor}">
          <span><i class="fas fa-triangle-exclamation mr-1.5"></i>
            <strong>Alerta Ley 675 (Art. 25):</strong> La suma de coeficientes de unidades activas es <strong>${totalCoef.toFixed(4)}%</strong> (debe sumar exactamente 100.0000%).
          </span>
        </div>` : ''}
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="px-5 py-3 border-b flex items-center justify-between flex-wrap gap-2" style="border-color:#F0F0F0">
          <span class="font-bold text-sm" style="color:#0D2137">Unidades Habitacionales</span>
          <div class="flex gap-2 flex-wrap">
            <input id="ph-unit-search" class="form-input text-sm" placeholder="Buscar..." style="max-width:170px">
            <select id="ph-unit-type-filter" class="form-input text-sm" style="max-width:140px">
              <option value="">Todos los tipos</option>
              ${PH_UNIT_TYPES.map(t => `<option value="${t}">${t}</option>`).join('')}
            </select>
            ${towers.length ? `
              <select id="ph-unit-tower-filter" class="form-input text-sm" style="max-width:130px">
                <option value="">Todas las torres</option>
                ${towers.map(tw => `<option value="${esc(tw)}">${esc(tw)}</option>`).join('')}
              </select>` : ''}
            <select id="ph-unit-status-filter" class="form-input text-sm" style="max-width:130px">
              <option value="">Todos estados</option>
              <option value="active">Activas</option>
              <option value="inactive">Inactivas</option>
            </select>
            ${canEditUnits ? `
            <button class="btn btn-outline btn-sm" id="ph-unit-import-btn" title="Cargar unidades masivamente desde Excel o CSV">
              <i class="fas fa-file-excel mr-1 text-emerald-600"></i>Carga Masiva
            </button>
            <button class="btn btn-primary btn-sm" id="ph-unit-add-btn">
              <i class="fas fa-plus mr-1"></i>Nueva Unidad
            </button>` : ''}
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table" id="ph-unidades-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Tipo</th>
                <th>Apartamento</th>
                <th>Coef. %</th>
                <th>Cuota Admin.</th>
                <th>F. Entrega</th>
                <th>Propietario</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="ph-units-tbody">
              ${renderPhUnitRows(properties, canEditUnits)}
            </tbody>
          </table>
        </div>
      </div>`;

    const applyUnitFilters = () => {
      const q = ((document.getElementById('ph-unit-search') as HTMLInputElement)?.value || '').toLowerCase();
      const fType = (document.getElementById('ph-unit-type-filter') as HTMLSelectElement)?.value || '';
      const fTower = (document.getElementById('ph-unit-tower-filter') as HTMLSelectElement)?.value || '';
      const fStatus = (document.getElementById('ph-unit-status-filter') as HTMLSelectElement)?.value || '';
      const filtered = properties.filter(p => {
        if (fType && p.unit_type !== fType) return false;
        if (fTower && String(p.tower || '').trim() !== fTower) return false;
        const isAct = p.active !== false;
        if (fStatus === 'active' && !isAct) return false;
        if (fStatus === 'inactive' && isAct) return false;
        if (q) {
          const hay = `${p.code || ''} ${p.name || ''} ${p.apartment || ''} ${p.tower || ''} ${p.matricula_inmobiliaria || ''} ${p.assigned_parking || ''} ${p.expand?.owner_id?.name || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      document.getElementById('ph-units-tbody').innerHTML = renderPhUnitRows(filtered, canEditUnits);
      if (canEditUnits) {
        c.querySelectorAll('.ph-unit-edit').forEach(btn => {
          btn.addEventListener('click', () => openPhUnitModal((btn as HTMLElement).dataset.id, c));
        });
        c.querySelectorAll('.ph-unit-mobile').forEach(btn => {
          btn.addEventListener('click', () => openPhUnitMobileUsersModal((btn as HTMLElement).dataset.id, c));
        });
        c.querySelectorAll('.ph-unit-toggle').forEach(btn => {
          btn.addEventListener('click', () => togglePhUnit((btn as HTMLElement).dataset.id, (btn as HTMLElement).dataset.active === 'true', c));
        });
      }
    };

    document.getElementById('ph-unit-search')?.addEventListener('input', debounce(applyUnitFilters, 150));
    document.getElementById('ph-unit-type-filter')?.addEventListener('change', applyUnitFilters);
    document.getElementById('ph-unit-tower-filter')?.addEventListener('change', applyUnitFilters);
    document.getElementById('ph-unit-status-filter')?.addEventListener('change', applyUnitFilters);

    document.getElementById('ph-unit-import-btn')?.addEventListener('click', () => {
      if (typeof (window as any)._openMassPhUnitsImportModal === 'function') {
        (window as any)._openMassPhUnitsImportModal();
      }
    });

    document.getElementById('ph-unit-add-btn')?.addEventListener('click', () => openPhUnitModal(null, c));

    if (canEditUnits) {
      c.querySelectorAll('.ph-unit-edit').forEach(btn => {
        btn.addEventListener('click', () => openPhUnitModal(btn.dataset.id, c));
      });
      c.querySelectorAll('.ph-unit-mobile').forEach(btn => {
        btn.addEventListener('click', () => openPhUnitMobileUsersModal((btn as HTMLElement).dataset.id, c));
      });
      c.querySelectorAll('.ph-unit-toggle').forEach(btn => {
        btn.addEventListener('click', () => togglePhUnit(btn.dataset.id, btn.dataset.active === 'true', c));
      });
    }

    const tbl = document.getElementById('ph-unidades-table') as HTMLTableElement;
    if (tbl) (window as any).makeTableSortable(tbl);
  } catch (err) {
    c.innerHTML = `<div class="p-6 text-center" style="color:#EF4444">${esc(err.message)}</div>`;
  }
}

function renderPhUnitRows(properties, canEditUnits = can('canWrite')) {
  if (!properties.length) {
    return `<tr><td colspan="10" class="text-center py-10" style="color:#9CA3AF">No hay unidades registradas.</td></tr>`;
  }
  return properties.map(p => {
    const owner   = p.expand?.owner_id;
    const active  = p.active !== false;
    const dDate   = p.delivery_date ? String(p.delivery_date).slice(0, 10) : '';
    return `<tr>
      <td class="font-mono text-xs font-bold">${esc(p.code)}</td>
      <td>
        <div class="font-semibold" style="color:#0D2137">${esc(p.name)}</div>
        ${(p.matricula_inmobiliaria || p.assigned_parking) ? `
          <div class="text-[11px] flex flex-wrap gap-1.5 mt-0.5" style="color:#6B7280">
            ${p.matricula_inmobiliaria ? `<span class="font-mono">Mat: ${esc(p.matricula_inmobiliaria)}</span>` : ''}
            ${p.assigned_parking ? `<span><i class="fas fa-square-parking mr-0.5"></i>${esc(p.assigned_parking)}</span>` : ''}
          </div>` : ''}
      </td>
      <td><span class="badge badge-gray">${esc(p.unit_type || '—')}</span></td>
      <td class="text-sm font-semibold">${esc(p.apartment || '—')}</td>
      <td class="text-sm text-right">${p.coef_participacion ? fmtN(p.coef_participacion) + '%' : '—'}</td>
      <td class="text-sm text-right font-semibold" style="color:#E87D1E">${p.admin_fee ? fmt(p.admin_fee) : '—'}</td>
      <td class="text-xs text-center">${dDate ? `<span class="badge badge-blue" title="Fecha de entrega material">${esc(dDate)}</span>` : '<span class="text-gray-400">—</span>'}</td>
      <td class="text-sm">${esc(owner?.name || '—')}</td>
      <td><span class="badge ${active ? 'badge-green' : 'badge-gray'}">${active ? 'Activa' : 'Inactiva'}</span></td>
      <td>
        ${canEditUnits ? `<div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-unit-edit" data-id="${esc(p.id)}" title="Editar">
            <i class="fas fa-pen"></i>
          </button>
          <button class="btn btn-outline btn-sm ph-unit-mobile" data-id="${esc(p.id)}" title="Accesos App Móvil (Propietario / Inquilino)"
            style="color:#1B4332;border-color:#A7F3D0">
            <i class="fas fa-mobile-screen-button"></i>
          </button>
          <button class="btn btn-outline btn-sm ph-unit-toggle" data-id="${esc(p.id)}"
            data-active="${active}" title="${active ? 'Desactivar' : 'Activar'}"
            style="${active ? 'color:#DC2626;border-color:#FECACA' : 'color:#059669;border-color:#6EE7B7'}">
            <i class="fas ${active ? 'fa-toggle-on' : 'fa-toggle-off'}"></i>
          </button>
        </div>` : `<span class="text-xs" style="color:#9CA3AF">Solo lectura</span>`}
      </td>
    </tr>`;
  }).join('');
}

async function openPhUnitModal(unitId, container) {
  if (!can('canWrite')) {
    showToast('No tienes permisos para guardar unidades.', 'warning');
    return;
  }
  let unit = null;
  let terceros = [];
  try {
    [terceros] = await Promise.all([
      API.getTerceros(),
      unitId ? pb.get('ph_properties', unitId).then(u => { unit = u; }) : Promise.resolve(),
    ]);
    terceros = (terceros || []).filter(t => {
      if (unit && unit.owner_id === t.id) return true;
      const role = String(t.role || '').toLowerCase();
      if (role === 'proveedor' || role === 'empleado') return false;
      return true;
    });
  } catch (err) {
    showToast('Error al cargar datos de la unidad.', 'error');
    return;
  }

  const title = unit ? 'Editar Unidad' : 'Nueva Unidad';
  openModal(
    title,
    `<div class="grid grid-cols-2 gap-4">
      <div class="form-group">
        <label class="form-label">Código <span class="text-red-500">*</span></label>
        <input id="pu-code" class="form-input" value="${esc(unit?.code || '')}" placeholder="Ej: 101, P-02">
      </div>
      <div class="form-group">
        <label class="form-label">Nombre <span class="text-red-500">*</span></label>
        <input id="pu-name" class="form-input" value="${esc(unit?.name || '')}" placeholder="Ej: Apartamento 101">
      </div>
      <div class="form-group">
        <label class="form-label">Tipo <span class="text-red-500">*</span></label>
        <select id="pu-type" class="form-input">
          ${PH_UNIT_TYPES.map(t => `<option value="${t}" ${unit?.unit_type === t ? 'selected' : ''}>${t}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Torre</label>
        <input id="pu-tower" class="form-input" value="${esc(unit?.tower || '')}" placeholder="Ej: Torre 1, A, Norte">
      </div>
      <div class="form-group">
        <label class="form-label">Piso / Nivel</label>
        <input id="pu-floor" class="form-input" value="${esc(unit?.floor || '')}" placeholder="Ej: 1, 2, PB, S1">
      </div>
      <div class="form-group">
        <label class="form-label">Apartamento (número sin torre)</label>
        <input id="pu-apartment" class="form-input" value="${esc(unit?.apartment || '')}" placeholder="Ej: 101, 305, PB-01">
      </div>
      <div class="form-group">
        <label class="form-label">Matrícula Inmobiliaria (ORIP)</label>
        <input id="pu-matricula" class="form-input font-mono" value="${esc(unit?.matricula_inmobiliaria || '')}" placeholder="Ej: 050N-20458912">
      </div>
      <div class="form-group">
        <label class="form-label">Parqueadero Asignado</label>
        <input id="pu-parking" class="form-input" value="${esc(unit?.assigned_parking || '')}" placeholder="Ej: P-104, S1-12">
      </div>
      <div class="form-group">
        <label class="form-label">Coef. Participación (%)</label>
        <input id="pu-coef" type="number" step="0.0001" min="0" max="100" class="form-input"
          value="${esc(unit?.coef_participacion ?? '')}" placeholder="0.0000">
      </div>
      <div class="form-group">
        <label class="form-label">Cuota Administración (valor fijo)</label>
        <input id="pu-admin-fee" type="number" min="0" step="0.01" class="form-input"
          value="${esc(unit?.admin_fee ?? '')}" placeholder="0.00">
        <p class="text-xs mt-1" style="color:#6B7280">Si se completa, esta unidad pagará este valor fijo en vez del coeficiente.</p>
      </div>
      <div class="form-group">
        <label class="form-label">Área (m²)</label>
        <input id="pu-area" type="number" min="0" step="0.01" class="form-input"
          value="${esc(unit?.area_m2 ?? '')}" placeholder="0.00">
      </div>
      <div class="form-group">
        <label class="form-label">Estado</label>
        <select id="pu-active" class="form-input">
          <option value="true"  ${unit?.active !== false ? 'selected' : ''}>Activa</option>
          <option value="false" ${unit?.active === false  ? 'selected' : ''}>Inactiva</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Propietario</label>
        <select id="pu-owner" class="form-input">
          <option value="">— Sin asignar —</option>
          ${terceros.map(t => `<option value="${esc(t.id)}" ${unit?.owner_id === t.id ? 'selected' : ''}>${esc(t.name)} (${esc(t.doc_number || 'N/A')})</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Arrendatario / Residente</label>
        <select id="pu-occupant" class="form-input">
          <option value="">— Sin asignar —</option>
          ${terceros.map(t => `<option value="${esc(t.id)}" ${unit?.occupant_id === t.id ? 'selected' : ''}>${esc(t.name)} (${esc(t.doc_number || 'N/A')})</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Fecha de Entrega</label>
        <input id="pu-delivery-date" type="date" class="form-input"
          value="${esc(unit?.delivery_date ? String(unit.delivery_date).slice(0, 10) : '')}">
        <p class="text-xs mt-1" style="color:#6B7280">Si la entrega ocurrió en el mes de facturación, se causará la expensa proporcional a los días transcurridos.</p>
      </div>
      <div class="form-group">
        <label class="form-label">Notas</label>
        <textarea id="pu-notes" class="form-input" rows="2" placeholder="Observaciones...">${esc(unit?.notes || '')}</textarea>
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pu-save-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`
  );

  const saveBtn = document.getElementById('pu-save-btn');
  saveBtn?.addEventListener('click', async () => {
    const code  = ((document.getElementById('pu-code') as HTMLInputElement)?.value  || '').trim();
    const name  = ((document.getElementById('pu-name') as HTMLInputElement)?.value  || '').trim();
    const utype = (document.getElementById('pu-type') as HTMLSelectElement)?.value   || 'APARTAMENTO';
    if (!code || !name) { showToast('Código y nombre son obligatorios.', 'warning'); return; }

    const rawOwner = (document.getElementById('pu-owner') as HTMLSelectElement)?.value || '';
    const rawOccupant = (document.getElementById('pu-occupant') as HTMLSelectElement)?.value || '';

    const data = {
      code,
      name,
      unit_type:           utype,
      tower:                  ((document.getElementById('pu-tower') as HTMLInputElement)?.value     || '').trim(),
      floor:                  ((document.getElementById('pu-floor') as HTMLInputElement)?.value     || '').trim(),
      apartment:              ((document.getElementById('pu-apartment') as HTMLInputElement)?.value || '').trim(),
      matricula_inmobiliaria: ((document.getElementById('pu-matricula') as HTMLInputElement)?.value || '').trim(),
      assigned_parking:       ((document.getElementById('pu-parking') as HTMLInputElement)?.value   || '').trim(),
      coef_participacion:  parseFloat((document.getElementById('pu-coef') as HTMLInputElement)?.value  || '0') || 0,
      admin_fee:           parseFloat((document.getElementById('pu-admin-fee') as HTMLInputElement)?.value || '0') || 0,
      area_m2:             parseFloat((document.getElementById('pu-area') as HTMLInputElement)?.value   || '0') || 0,
      delivery_date:       ((document.getElementById('pu-delivery-date') as HTMLInputElement)?.value || '').trim() || null,
      owner_id:            rawOwner ? rawOwner : null,
      occupant_id:         rawOccupant ? rawOccupant : null,
      notes:               (document.getElementById('pu-notes') as HTMLTextAreaElement)?.value  || '',
      active:              (document.getElementById('pu-active') as HTMLSelectElement)?.value === 'true',
    };

    saveBtn.setAttribute('disabled', 'true');
    saveBtn.textContent = 'Guardando...';
    try {
      if (data.active && data.coef_participacion > 0) {
        const allProps = await API.getPhProperties(true).catch(() => []);
        const otherCoef = (allProps || []).filter((p: any) => !unit || p.id !== unit.id)
          .reduce((s: number, p: any) => s + Number(p.coef_participacion || 0), 0);
        const projectedTotal = Math.round((otherCoef + data.coef_participacion) * 10000) / 10000;
        if (projectedTotal > 100.01 && !confirm(`Advertencia Ley 675: Con este coeficiente, el total de unidades activas sumará ${projectedTotal.toFixed(4)}% (supera el 100%). ¿Deseas guardar de todas formas?`)) {
          saveBtn.removeAttribute('disabled');
          saveBtn.textContent = 'Guardar';
          return;
        }
      }
      if (unit && unit.id) {
        await pb.update('ph_properties', unit.id, data);
        await API.logAudit('UPDATE', 'PhProperty', unit.id, `Unidad ${code} actualizada`);
        showToast('Unidad actualizada.', 'success');
      } else {
        const created = await pb.create('ph_properties', data);
        await API.logAudit('CREATE', 'PhProperty', created.id, `Nueva unidad ${code}`);
        showToast('Unidad creada.', 'success');
      }
      closeModal();
      renderPhUnidades(container);
    } catch (err: any) {
      showToast(err.message || 'Error al guardar.', 'error');
      saveBtn.removeAttribute('disabled');
      saveBtn.textContent = 'Guardar';
    }
  });
}

async function togglePhUnit(unitId, currentActive, container) {
  if (!can('canWrite')) {
    showToast('No tienes permisos para actualizar unidades.', 'warning');
    return;
  }
  const action = currentActive ? 'desactivar' : 'activar';
  if (!confirm(`¿${action.charAt(0).toUpperCase() + action.slice(1)} esta unidad?`)) return;
  try {
    await pb.update('ph_properties', unitId, { active: !currentActive });
    showToast(`Unidad ${action}da.`, 'success');
    renderPhUnidades(container);
  } catch (err) {
    showToast(err.message || 'Error.', 'error');
  }
}

async function openPhUnitMobileUsersModal(unitId, container) {
  let unit: any = null;
  let mobileUsers: any[] = [];
  try {
    [unit, mobileUsers] = await Promise.all([
      pb.get('ph_properties', unitId, { expand: 'owner_id,occupant_id' }),
      API.getPhMobileUsersByProperty(unitId).catch(() => []),
    ]);
  } catch (err) {
    showToast('Error al cargar accesos móviles.', 'error');
    return;
  }

  const owner = unit.expand?.owner_id;
  const occ = unit.expand?.occupant_id;
  openModal(
    `Accesos App Móvil — ${esc(unit.name)} (${esc(unit.code)})`,
    `<div class="space-y-4">
      <div class="p-3 rounded-xl border text-xs" style="background:#FBF9F5;border-color:#E5E7EB">
        <p class="font-bold" style="color:#1B4332"><i class="fas fa-shield-halved mr-1"></i>Colección separada (<code>ph_mobile_users</code>)</p>
        <p class="mt-0.5" style="color:#6B7280">Estos usuarios solo pueden iniciar sesión en la App Móvil de Copropiedades, nunca en el ERP de escritorio.</p>
      </div>
      <div class="space-y-2 max-h-48 overflow-y-auto">
        ${!mobileUsers.length ? `<p class="text-xs text-center py-4" style="color:#9CA3AF">Sin usuarios móviles asignados a esta unidad.</p>` : mobileUsers.map(mu => `
          <div class="flex items-center justify-between p-2.5 rounded-xl border text-xs" style="border-color:#E5E7EB">
            <div>
              <span class="badge ${mu.resident_type === 'PROPIETARIO' ? 'badge-green' : 'badge-blue'} mr-1">${esc(mu.resident_type)}</span>
              <strong>${esc(mu.full_name)}</strong> · <span class="font-mono">${esc(mu.email)}</span>
              <div class="mt-0.5" style="color:#6B7280">
                Doc: ${esc(mu.doc_number)} · ${mu.can_vote ? 'Vota' : 'Sin voto'} · ${mu.can_view_billing ? 'Ve cartera' : 'Sin cartera'}
                ${mu.expires_at ? ` · Expira: <strong>${esc(mu.expires_at)}</strong>` : ' · Sin vencimiento'}
              </div>
            </div>
            <button class="btn btn-outline btn-sm ph-mob-toggle" data-id="${esc(mu.id)}" data-active="${mu.active !== false}">
              <span class="badge ${mu.active !== false ? 'badge-green' : 'badge-red'}">${mu.active !== false ? 'Activo' : 'Suspendido'}</span>
            </button>
          </div>`).join('')}
      </div>
      <div class="border-t pt-3" style="border-color:#E5E7EB">
        <p class="font-bold text-xs uppercase tracking-wider mb-2" style="color:#0D2137">Crear nuevo acceso móvil</p>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <label class="form-label">Tipo de Residente</label>
            <select id="pmu-type" class="form-input">
              <option value="PROPIETARIO">Propietario</option>
              <option value="INQUILINO">Inquilino (Temporal)</option>
              <option value="AUTORIZADO">Autorizado</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Nombre completo <span class="text-red-500">*</span></label>
            <input id="pmu-name" class="form-input" value="${esc(owner?.name || '')}">
          </div>
          <div class="form-group">
            <label class="form-label">Documento <span class="text-red-500">*</span></label>
            <input id="pmu-doc" class="form-input" value="${esc(owner?.doc_number || '')}">
          </div>
          <div class="form-group">
            <label class="form-label">Correo electrónico <span class="text-red-500">*</span></label>
            <input id="pmu-email" type="email" class="form-input" value="${esc(owner?.email || '')}">
          </div>
          <div class="form-group">
            <label class="form-label">Contraseña inicial <span class="text-red-500">*</span></label>
            <input id="pmu-pass" type="password" class="form-input" placeholder="Mín. 8 caracteres">
          </div>
          <div class="form-group">
            <label class="form-label">Fecha de vencimiento (Inquilinos)</label>
            <input id="pmu-exp" type="date" class="form-input">
          </div>
          <div class="col-span-2 flex gap-4 text-xs">
            <label class="flex items-center gap-1.5 cursor-pointer"><input id="pmu-bill" type="checkbox" checked> Puede consultar cartera/facturas</label>
            <label class="flex items-center gap-1.5 cursor-pointer"><input id="pmu-vote" type="checkbox" checked> Puede votar en asambleas</label>
          </div>
        </div>
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
     <button class="btn btn-primary" id="pmu-create-btn"><i class="fas fa-user-plus mr-1"></i>Crear Acceso Móvil</button>`
  );

  setTimeout(() => {
    const typeSel = document.getElementById('pmu-type') as HTMLSelectElement;
    typeSel?.addEventListener('change', () => {
      const isTenant = typeSel.value === 'INQUILINO';
      (document.getElementById('pmu-vote') as HTMLInputElement).checked = !isTenant;
      (document.getElementById('pmu-bill') as HTMLInputElement).checked = !isTenant;
      if (isTenant && occ) {
        (document.getElementById('pmu-name') as HTMLInputElement).value = occ.name || '';
        (document.getElementById('pmu-doc') as HTMLInputElement).value = occ.doc_number || '';
        (document.getElementById('pmu-email') as HTMLInputElement).value = occ.email || '';
      } else if (!isTenant && owner) {
        (document.getElementById('pmu-name') as HTMLInputElement).value = owner.name || '';
        (document.getElementById('pmu-doc') as HTMLInputElement).value = owner.doc_number || '';
        (document.getElementById('pmu-email') as HTMLInputElement).value = owner.email || '';
      }
    });

    document.querySelectorAll('.ph-mob-toggle').forEach(btn => {
      btn.addEventListener('click', async () => {
        const b = btn as HTMLElement;
        try {
          await pb.update('ph_mobile_users', b.dataset.id, { active: b.dataset.active !== 'true' });
          showToast('Estado de acceso móvil actualizado.', 'success');
          openPhUnitMobileUsersModal(unitId, container);
        } catch (err) { showToast(err.message || 'Error.', 'error'); }
      });
    });

    document.getElementById('pmu-create-btn')?.addEventListener('click', async () => {
      const email = (document.getElementById('pmu-email') as HTMLInputElement)?.value.trim();
      const pass = (document.getElementById('pmu-pass') as HTMLInputElement)?.value || '';
      const fullName = (document.getElementById('pmu-name') as HTMLInputElement)?.value.trim();
      const docNumber = (document.getElementById('pmu-doc') as HTMLInputElement)?.value.trim();
      const resType = typeSel?.value || 'PROPIETARIO';
      if (!email || pass.length < 8 || !fullName || !docNumber) {
        showToast('Completa nombre, documento, correo y contraseña (mín. 8 caracteres).', 'warning');
        return;
      }
      try {
        await pb.create('ph_mobile_users', {
          email,
          password: pass,
          passwordConfirm: pass,
          full_name: fullName,
          doc_number: docNumber,
          resident_type: resType,
          third_party_id: resType === 'INQUILINO' ? (occ?.id || null) : (owner?.id || null),
          property_ids: [unitId],
          can_view_billing: !!(document.getElementById('pmu-bill') as HTMLInputElement)?.checked,
          can_vote: !!(document.getElementById('pmu-vote') as HTMLInputElement)?.checked,
          expires_at: (document.getElementById('pmu-exp') as HTMLInputElement)?.value || '',
          active: true,
        });
        showToast('Acceso móvil creado.', 'success');
        openPhUnitMobileUsersModal(unitId, container);
      } catch (err) { showToast(err.message || 'Error al crear acceso móvil.', 'error'); }
    }, { once: true });
  }, 50);
}

// ══════════════════════════════════════════════════════════════════════════════
// TAB: RESERVAS
// ══════════════════════════════════════════════════════════════════════════════
const PH_DEPOSIT_STATUS = {
  none:      { label: 'N/A',         badge: 'badge-gray'   },
  pending:   { label: 'Por cobrar',  badge: 'badge-orange' },
  held:      { label: 'En custodia', badge: 'badge-blue'   },
  released:  { label: 'Devuelto',    badge: 'badge-green'  },
  forfeited: { label: 'Retenido',    badge: 'badge-red'    },
};

async function renderPhReservas(c) {
  c.innerHTML = `<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>`;
  try {
    const today = (window as any).todayStr();
    const [resRes, areas] = await Promise.all([
      API.getPhReservations({ filter: `date>="${pb.escapeFilterValue(today)}"`, sort: 'date,time_from', perPage: 100 }),
      API.getPhCommonAreas(true),
    ]);
    const reservations = resRes.items || [];
    const heldDeposits = reservations.filter(r => r.deposit_status === 'held').reduce((s, r) => s + Number(r.deposit_amount || 0), 0);
    const pendingFees = reservations.filter(r => r.status !== 'cancelled' && r.charge_status === 'pending').reduce((s, r) => s + Number(r.rental_fee || 0), 0);

    c.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5">
        <div class="lg:col-span-7 bg-white rounded-2xl border p-4 flex items-center justify-between" style="border-color:#E5E7EB;background:#FBF9F5">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider" style="color:#6B7280">Control Operativo de Reservas</p>
            <p class="text-2xl font-extrabold mt-1" style="color:#1B4332">${reservations.length} <span class="text-sm font-medium" style="color:#6B7280">activas/próximas</span></p>
            <p class="text-xs mt-1" style="color:#6B7280">${areas.length} zonas comunes habilitadas · ${reservations.filter(r => r.status === 'confirmed').length} confirmadas</p>
          </div>
          <button class="btn btn-primary" id="ph-res-add-btn" style="background:#1B4332;border-color:#1B4332">
            <i class="fas fa-plus mr-1"></i>Nueva Reserva
          </button>
        </div>
        <div class="lg:col-span-5 grid grid-cols-2 gap-3">
          ${phKpi('Depósitos en custodia', _fmt(heldDeposits), 'fas fa-shield-halved', '#1B4332', '#E8F3EE')}
          ${phKpi('Tarifas por facturar',  _fmt(pendingFees),  'fas fa-file-invoice',   '#C85A32', '#FDF0EB')}
        </div>
      </div>
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#E5E7EB">
        <div class="px-5 py-3 border-b flex items-center justify-between flex-wrap gap-2" style="border-color:#E5E7EB">
          <span class="font-bold text-sm" style="color:#0D2137">Agenda de Zonas Comunes</span>
          <div class="flex gap-2 flex-wrap">
            <select id="ph-res-scope-filter" class="form-input text-sm" style="max-width:150px">
              <option value="upcoming">Desde hoy</option>
              <option value="all">Histórico completo</option>
            </select>
            <select id="ph-res-status-filter" class="form-input text-sm" style="max-width:150px">
              <option value="">Todos los estados</option>
              <option value="pending">Pendiente</option>
              <option value="confirmed">Confirmada</option>
              <option value="cancelled">Cancelada</option>
            </select>
            <select id="ph-res-area-filter" class="form-input text-sm" style="max-width:190px">
              <option value="">Todas las zonas</option>
              ${areas.map(a => `<option value="${esc(a.id)}">${esc(a.name)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table" id="ph-reservas-table">
            <thead><tr>
              <th>Zona</th><th>Unidad</th><th>Fecha / Horario</th>
              <th>Asist.</th><th>Tarifa / Depósito</th><th>Estado</th><th>Acciones</th>
            </tr></thead>
            <tbody id="ph-res-tbody">
              ${renderPhResRows(reservations)}
            </tbody>
          </table>
        </div>
      </div>`;

    async function reloadReservas() {
      const areaId = (document.getElementById('ph-res-area-filter') as HTMLSelectElement)?.value || '';
      const status = (document.getElementById('ph-res-status-filter') as HTMLSelectElement)?.value || '';
      const scope  = (document.getElementById('ph-res-scope-filter') as HTMLSelectElement)?.value || 'upcoming';
      const parts = [];
      if (scope === 'upcoming') parts.push(`date>="${pb.escapeFilterValue(today)}"`);
      if (areaId) parts.push(`area_id="${pb.escapeFilterValue(areaId)}"`);
      if (status) parts.push(`status="${pb.escapeFilterValue(status)}"`);
      const res = await API.getPhReservations({ filter: parts.join(' && '), sort: scope === 'upcoming' ? 'date,time_from' : '-date,-time_from', perPage: 100 });
      document.getElementById('ph-res-tbody').innerHTML = renderPhResRows(res.items || []);
      attachPhResActions(c, areas);
      const tbl = document.getElementById('ph-reservas-table') as HTMLTableElement;
      if (tbl) (window as any).reapplyTableSort(tbl);
    }

    document.getElementById('ph-res-area-filter')?.addEventListener('change', reloadReservas);
    document.getElementById('ph-res-status-filter')?.addEventListener('change', reloadReservas);
    document.getElementById('ph-res-scope-filter')?.addEventListener('change', reloadReservas);
    document.getElementById('ph-res-add-btn')?.addEventListener('click', () => openPhResModal(null, c, areas));
    attachPhResActions(c, areas);
    const tbl = document.getElementById('ph-reservas-table') as HTMLTableElement;
    if (tbl) (window as any).makeTableSortable(tbl);
  } catch (err) {
    c.innerHTML = `<div class="p-6 text-center" style="color:#EF4444">${esc(err.message)}</div>`;
  }
}

function renderPhResRows(reservations) {
  if (!reservations.length) {
    return `<tr><td colspan="7" class="text-center py-10" style="color:#9CA3AF">No hay reservas que coincidan con los filtros seleccionados.</td></tr>`;
  }
  return reservations.map(r => {
    const area = r.expand?.area_id;
    const prop = r.expand?.property_id;
    const meta = PH_RES_STATUS[r.status] || PH_RES_STATUS.pending;
    const depMeta = PH_DEPOSIT_STATUS[r.deposit_status || 'none'] || PH_DEPOSIT_STATUS.none;
    const fee = Number(r.rental_fee || 0);
    const dep = Number(r.deposit_amount || 0);
    const canBill = r.status !== 'cancelled' && ((fee > 0 && r.charge_status !== 'billed' && r.charge_status !== 'paid') || (dep > 0 && r.deposit_status === 'pending'));
    const canRelease = r.status !== 'cancelled' && r.deposit_status === 'held';
    return `<tr data-res-id="${esc(r.id)}">
      <td class="font-semibold" style="color:#0D2137">${esc(area?.name || '—')}</td>
      <td>${esc(prop?.name || prop?.code || '—')}</td>
      <td>
        <div class="font-medium text-sm">${esc(r.date)}</div>
        <div class="text-xs" style="color:#6B7280">${esc(r.time_from)} – ${esc(r.time_to)}</div>
      </td>
      <td class="text-center">${r.attendees || '—'}</td>
      <td class="text-xs">
        ${fee > 0 ? `<div>Alq: <strong>${_fmt(fee)}</strong> <span class="badge ${r.charge_status === 'billed' || r.charge_status === 'paid' ? 'badge-green' : 'badge-orange'}">${r.charge_status === 'billed' ? 'Facturado' : r.charge_status === 'paid' ? 'Pagado' : 'Pend.'}</span></div>` : ''}
        ${dep > 0 ? `<div class="mt-0.5">Dep: <strong>${_fmt(dep)}</strong> <span class="badge ${depMeta.badge}">${depMeta.label}</span></div>` : ''}
        ${fee <= 0 && dep <= 0 ? '<span style="color:#9CA3AF">Gratuita</span>' : ''}
      </td>
      <td><span class="badge ${meta.badge}">${meta.label}</span></td>
      <td>
        <div class="flex gap-1 flex-wrap">
          <button class="btn btn-outline btn-sm ph-res-edit" data-id="${esc(r.id)}" title="Ver / Editar"><i class="fas fa-pen"></i></button>
          ${r.status === 'pending' ? `
            <button class="btn btn-sm ph-res-confirm" data-id="${esc(r.id)}" title="Confirmar"
              style="background:#ECFDF5;color:#059669;border:1.5px solid #6EE7B7"><i class="fas fa-check"></i></button>` : ''}
          ${canBill ? `
            <button class="btn btn-sm ph-res-bill" data-id="${esc(r.id)}" title="Cargar tarifa/depósito a borrador"
              style="background:#EFF6FF;color:#1D4ED8;border:1.5px solid #BFDBFE"><i class="fas fa-file-invoice-dollar"></i></button>` : ''}
          ${canRelease ? `
            <button class="btn btn-sm ph-res-release" data-id="${esc(r.id)}" title="Devolver depósito"
              style="background:#ECFDF5;color:#059669;border:1.5px solid #6EE7B7"><i class="fas fa-hand-holding-dollar"></i></button>
            <button class="btn btn-sm ph-res-forfeit" data-id="${esc(r.id)}" title="Retener depósito por daños"
              style="background:#FEF2F2;color:#DC2626;border:1.5px solid #FECACA"><i class="fas fa-gavel"></i></button>` : ''}
          ${r.status !== 'cancelled' ? `
            <button class="btn btn-sm ph-res-cancel" data-id="${esc(r.id)}" title="Cancelar"
              style="background:#FEF2F2;color:#DC2626;border:1.5px solid #FECACA"><i class="fas fa-xmark"></i></button>` : ''}
        </div>
      </td>
    </tr>`;
  }).join('');
}

function attachPhResActions(c, areas) {
  c.querySelectorAll('.ph-res-edit').forEach(btn => {
    btn.addEventListener('click', () => openPhResModal((btn as HTMLElement).dataset.id, c, areas));
  });
  c.querySelectorAll('.ph-res-confirm').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await pb.update('ph_reservations', (btn as HTMLElement).dataset.id, { status: 'confirmed' });
        showToast('Reserva confirmada.', 'success');
        renderPhReservas(c);
      } catch (err) { showToast(err.message || 'No se pudo confirmar.', 'error'); }
    });
  });
  c.querySelectorAll('.ph-res-bill').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        const out = await API.billPhReservationDeposit((btn as HTMLElement).dataset.id);
        showToast(`Cargado ${_fmt(out.addedAmount)} a factura borrador ${out.invoiceNumber}.`, 'success');
        renderPhReservas(c);
      } catch (err) { showToast(err.message || 'No se pudo cargar a borrador.', 'error'); }
    });
  });
  c.querySelectorAll('.ph-res-release').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('¿Confirmas que la zona fue entregada sin novedades y deseas marcar el depósito como Devuelto?')) return;
      try {
        await pb.update('ph_reservations', (btn as HTMLElement).dataset.id, { deposit_status: 'released' });
        showToast('Depósito marcado como devuelto.', 'success');
        renderPhReservas(c);
      } catch (err) { showToast(err.message || 'Error al liberar depósito.', 'error'); }
    });
  });
  c.querySelectorAll('.ph-res-forfeit').forEach(btn => {
    btn.addEventListener('click', async () => {
      const reason = prompt('Motivo de retención del depósito por daños o incumplimiento:');
      if (reason === null) return;
      try {
        await pb.update('ph_reservations', (btn as HTMLElement).dataset.id, {
          deposit_status: 'forfeited',
          notes: reason ? `[Depósito retenido: ${reason}]` : '[Depósito retenido]',
        });
        showToast('Depósito marcado como retenido.', 'warning');
        renderPhReservas(c);
      } catch (err) { showToast(err.message || 'Error al retener depósito.', 'error'); }
    });
  });
  c.querySelectorAll('.ph-res-cancel').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('¿Cancelar esta reserva? Esta acción liberará el horario en la agenda.')) return;
      try {
        await pb.update('ph_reservations', (btn as HTMLElement).dataset.id, { status: 'cancelled' });
        showToast('Reserva cancelada.', 'success');
        renderPhReservas(c);
      } catch (err) { showToast(err.message || 'No se pudo cancelar.', 'error'); }
    });
  });
}

async function openPhResModal(resId, container, areasPreloaded) {
  let res    = null;
  let areas  = areasPreloaded || [];
  let props  = [];
  try {
    [props] = await Promise.all([
      API.getPhProperties(true),
      resId ? pb.get('ph_reservations', resId, { expand: 'area_id,property_id' }).then(r => { res = r; }) : Promise.resolve(),
    ]);
    if (!areas.length) areas = await API.getPhCommonAreas(true);
  } catch (err) {
    showToast('Error al cargar datos de reserva.', 'error');
    return;
  }

  const today = (window as any).todayStr();
  openModal(
    res ? 'Editar Reserva' : 'Nueva Reserva',
    `<div class="grid grid-cols-2 gap-4">
      <div class="form-group col-span-2">
        <label class="form-label">Zona Común <span class="text-red-500">*</span></label>
        <select id="pr-area" class="form-input">
          <option value="">Seleccionar zona...</option>
          ${areas.map(a => `<option value="${esc(a.id)}" ${res?.area_id === a.id ? 'selected' : ''}>
            ${esc(a.name)}${a.capacity ? ` (cap: ${a.capacity})` : ''}${a.is_paid && a.hourly_rate ? ` · ${_fmt(a.hourly_rate)}/h` : ''}
          </option>`).join('')}
        </select>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Unidad <span class="text-red-500">*</span></label>
        <select id="pr-prop" class="form-input">
          <option value="">Seleccionar unidad...</option>
          ${props.map(p => `<option value="${esc(p.id)}" ${res?.property_id === p.id ? 'selected' : ''}>${esc(p.name)} (${esc(p.code)})</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Fecha <span class="text-red-500">*</span></label>
        <input id="pr-date" type="date" class="form-input" ${res ? '' : `min="${today}"`} value="${esc(res?.date || today)}">
      </div>
      <div class="form-group">
        <label class="form-label">Número de asistentes</label>
        <input id="pr-att" type="number" min="0" class="form-input" value="${esc(res?.attendees || '')}">
      </div>
      <div class="form-group">
        <label class="form-label">Hora inicio <span class="text-red-500">*</span></label>
        <input id="pr-from" type="time" class="form-input" value="${esc(res?.time_from || '08:00')}">
      </div>
      <div class="form-group">
        <label class="form-label">Hora fin <span class="text-red-500">*</span></label>
        <input id="pr-to" type="time" class="form-input" value="${esc(res?.time_to || '10:00')}">
      </div>
      <div class="form-group">
        <label class="form-label">Tarifa alquiler (COP)</label>
        <input id="pr-fee" type="number" min="0" step="100" class="form-input" value="${esc(res?.rental_fee ?? 0)}">
      </div>
      <div class="form-group">
        <label class="form-label">Depósito garantía (COP)</label>
        <input id="pr-dep" type="number" min="0" step="100" class="form-input" value="${esc(res?.deposit_amount ?? 0)}">
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Notas / Observaciones</label>
        <textarea id="pr-notes" class="form-input" rows="2" placeholder="Ej: Reunión familiar...">${esc(res?.notes || '')}</textarea>
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pr-save-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`
  );

  setTimeout(() => {
    document.getElementById('pr-save-btn')?.addEventListener('click', async () => {
      const areaId = (document.getElementById('pr-area') as HTMLSelectElement)?.value;
      const propId = (document.getElementById('pr-prop') as HTMLSelectElement)?.value;
      const date   = (document.getElementById('pr-date') as HTMLInputElement)?.value;
      const tFrom  = (document.getElementById('pr-from') as HTMLInputElement)?.value;
      const tTo    = (document.getElementById('pr-to') as HTMLInputElement)?.value;
      if (!areaId || !propId || !date || !tFrom || !tTo) {
        showToast('Completa los campos obligatorios.', 'warning');
        return;
      }
      if (tTo <= tFrom) { showToast('La hora fin debe ser posterior a la hora inicio.', 'warning'); return; }

      const feeVal = parseFloat((document.getElementById('pr-fee') as HTMLInputElement)?.value || '0') || 0;
      const depVal = parseFloat((document.getElementById('pr-dep') as HTMLInputElement)?.value || '0') || 0;
      const data: any = {
        area_id: areaId, property_id: propId, date, time_from: tFrom, time_to: tTo,
        attendees: parseInt((document.getElementById('pr-att') as HTMLInputElement)?.value || '0', 10) || 0,
        notes:     (document.getElementById('pr-notes') as HTMLTextAreaElement)?.value || '',
        rental_fee: feeVal,
        deposit_amount: depVal,
        status:    res ? (res.status || 'pending') : 'pending',
      };
      if (!res) {
        data.charge_status = feeVal > 0 ? 'pending' : 'none';
        data.deposit_status = depVal > 0 ? 'pending' : 'none';
      }

      const btn = document.getElementById('pr-save-btn') as HTMLButtonElement;
      if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }
      try {
        if (res) {
          await pb.update('ph_reservations', res.id, data);
          showToast('Reserva actualizada.', 'success');
        } else {
          await pb.create('ph_reservations', data);
          showToast('Reserva creada.', 'success');
        }
        closeModal();
        renderPhReservas(container);
      } catch (err) {
        showToast(err.message || 'No se pudo guardar la reserva.', 'error');
        if (btn) { btn.disabled = false; btn.textContent = 'Guardar'; }
      }
    }, { once: true });
  }, 50);
}

// ══════════════════════════════════════════════════════════════════════════════
// TAB: PQRs
// ══════════════════════════════════════════════════════════════════════════════
async function renderPhPqrs(c) {
  c.innerHTML = `<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>`;
  try {
    const [pqrsRes, props] = await Promise.all([
      API.getPhPqrs({ perPage: 100 }),
      API.getPhProperties(true),
    ]);
    const allPqrs = pqrsRes.items || [];
    const pqrs    = allPqrs.filter(p => (p.status || 'open') !== 'closed');
    const open   = pqrs.filter(p => p.status === 'open').length;
    const inProc = pqrs.filter(p => p.status === 'in_process').length;
    const alta   = pqrs.filter(p => p.priority === 'alta').length;

    c.innerHTML = `
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        ${phKpi('Abiertas',     open,        'fas fa-inbox',            '#D97706','#FEF3C7')}
        ${phKpi('En proceso',   inProc,      'fas fa-arrows-spin',      '#7C3AED','#EDE9FE')}
        ${phKpi('Prioridad Alta',alta,        'fas fa-triangle-exclamation','#DC2626','#FEE2E2')}
        ${phKpi('Total activas',pqrs.length, 'fas fa-comments',         '#7C3AED','#EDE9FE')}
      </div>
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="px-5 py-3 border-b flex items-center justify-between flex-wrap gap-2" style="border-color:#F0F0F0">
          <span class="font-bold text-sm" style="color:#0D2137">PQRs Activas</span>
          <div class="flex gap-2 flex-wrap">
            <select id="ph-pqr-status-filter" class="form-input text-sm" style="max-width:160px">
              <option value="">Todos los estados</option>
              ${Object.entries(PH_PQRS_STATUS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
            </select>
            <select id="ph-pqr-type-filter" class="form-input text-sm" style="max-width:160px">
              <option value="">Todos los tipos</option>
              ${PH_PQRS_TYPES.map(t => `<option value="${t.value}">${t.label}</option>`).join('')}
            </select>
            <button class="btn btn-primary btn-sm" id="ph-pqr-add-btn">
              <i class="fas fa-plus mr-1"></i>Nueva PQR
            </button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table" id="ph-pqrs-table">
            <thead><tr>
              <th>N°</th><th>Tipo</th><th>Asunto</th><th>Unidad</th>
              <th>Prioridad</th><th>Estado</th><th>Venc. Ley 1755</th><th>Fecha</th><th>Acciones</th>
            </tr></thead>
            <tbody id="ph-pqrs-tbody">
              ${renderPhPqrRows(pqrs)}
            </tbody>
          </table>
        </div>
      </div>`;

    async function reloadPqrs() {
      const status = document.getElementById('ph-pqr-status-filter')?.value;
      const type   = document.getElementById('ph-pqr-type-filter')?.value;
      const res = await API.getPhPqrs({ perPage: 100 });
      const items = (res.items || []).filter(p => {
        const currentStatus = p.status || 'open';
        if (!status && currentStatus === 'closed') return false;
        if (status && currentStatus !== status) return false;
        if (type && p.pqrs_type !== type) return false;
        return true;
      });
      document.getElementById('ph-pqrs-tbody').innerHTML = renderPhPqrRows(items);
      attachPhPqrActions(c, props);
      const tbl = document.getElementById('ph-pqrs-table') as HTMLTableElement;
      if (tbl) (window as any).reapplyTableSort(tbl);
    }

    document.getElementById('ph-pqr-status-filter')?.addEventListener('change', reloadPqrs);
    document.getElementById('ph-pqr-type-filter')?.addEventListener('change', reloadPqrs);
    document.getElementById('ph-pqr-add-btn')?.addEventListener('click', () => openPhPqrModal(null, c, props));
    attachPhPqrActions(c, props);
    const tbl = document.getElementById('ph-pqrs-table') as HTMLTableElement;
    if (tbl) (window as any).makeTableSortable(tbl);
  } catch (err) {
    c.innerHTML = `<div class="p-6 text-center" style="color:#EF4444">${esc(err.message)}</div>`;
  }
}

function phPqrDueBadge(p) {
  if (p.status === 'resolved' || p.status === 'closed') {
    return '<span class="badge badge-green">Atendida</span>';
  }
  if (!p.due_date) return '<span class="text-xs" style="color:#9CA3AF">—</span>';
  const today = (window as any).todayStr();
  const diffMs = new Date(`${p.due_date}T00:00:00Z`).getTime() - new Date(`${today}T00:00:00Z`).getTime();
  const daysLeft = Math.ceil(diffMs / 86400000);
  if (daysLeft < 0) return `<span class="badge badge-red">Vencida (${Math.abs(daysLeft)}d)</span>`;
  if (daysLeft <= 2) return `<span class="badge badge-red">Vence ${p.due_date}</span>`;
  if (daysLeft <= 5) return `<span class="badge badge-orange">${daysLeft}d (${p.due_date})</span>`;
  return `<span class="badge badge-green">${daysLeft}d (${p.due_date})</span>`;
}

function renderPhPqrRows(pqrs) {
  if (!pqrs.length) {
    return `<tr><td colspan="9" class="text-center py-10" style="color:#9CA3AF">No hay PQRs activas.</td></tr>`;
  }
  return pqrs.map(p => {
    const prop     = p.expand?.property_id;
    const sttMeta  = PH_PQRS_STATUS[p.status]   || PH_PQRS_STATUS.open;
    const priMeta  = PH_PQRS_PRIORITY[p.priority] || PH_PQRS_PRIORITY.media;
    const typeLabel= PH_PQRS_TYPES.find(t => t.value === p.pqrs_type)?.label || p.pqrs_type || '—';
    const dateStr  = p.created ? new Date(p.created).toLocaleDateString('es-CO') : '—';
    const evCount  = Array.isArray(p.evidences) ? p.evidences.length : (p.evidences ? 1 : 0);
    return `<tr>
      <td class="font-mono text-xs font-bold">${esc(p.number)}</td>
      <td><span class="badge badge-gray">${esc(typeLabel)}</span></td>
      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"
          title="${esc(p.subject)}">${esc(p.subject)}${evCount ? ` <i class="fas fa-paperclip text-xs ml-1" style="color:#6B7280" title="${evCount} adjunto(s)"></i>` : ''}</td>
      <td class="text-sm">${esc(prop?.name || prop?.code || '—')}</td>
      <td><span class="badge ${priMeta.badge}">${priMeta.label}</span></td>
      <td><span class="badge ${sttMeta.badge}">${sttMeta.label}</span></td>
      <td class="text-xs">${phPqrDueBadge(p)}</td>
      <td class="text-xs">${dateStr}</td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-pqr-view" data-id="${esc(p.id)}" title="Ver / Responder">
            <i class="fas fa-eye"></i>
          </button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function attachPhPqrActions(c, props) {
  c.querySelectorAll('.ph-pqr-view').forEach(btn => {
    btn.addEventListener('click', () => openPhPqrModal(btn.dataset.id, c, props));
  });
}

async function openPhPqrModal(pqrId, container, propsPreloaded) {
  let pqr   = null;
  let props = propsPreloaded || [];
  try {
    if (pqrId) {
      pqr = await pb.get('ph_pqrs', pqrId, { expand: 'property_id' });
    }
    if (!props.length) props = await API.getPhProperties(false);
  } catch (err) {
    showToast('Error al cargar datos.', 'error');
    return;
  }

  const isView = !!pqrId;
  const title  = pqr ? `PQR ${pqr.number}` : 'Nueva PQR';
  const statusOptions = Object.entries(PH_PQRS_STATUS)
    .map(([k, v]) => `<option value="${k}" ${pqr?.status === k ? 'selected' : ''}>${v.label}</option>`)
    .join('');

  const evList = pqr ? (Array.isArray(pqr.evidences) ? pqr.evidences : (pqr.evidences ? [pqr.evidences] : [])) : [];
  let historyList: any[] = [];
  if (pqr?.history_json) {
    try { historyList = JSON.parse(pqr.history_json); } catch (_) {}
  }

  openModal(
    title,
    `<div class="space-y-4">
      ${pqr ? `
        <div class="grid grid-cols-4 gap-3 p-3 rounded-xl text-sm" style="background:#FBF9F5;border:1px solid #E5E7EB">
          <div><p class="text-xs" style="color:#6B7280">Número</p><p class="font-bold font-mono">${esc(pqr.number)}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Tipo</p><p class="font-semibold">${esc(PH_PQRS_TYPES.find(t=>t.value===pqr.pqrs_type)?.label || pqr.pqrs_type)}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Venc. Ley 1755</p>${phPqrDueBadge(pqr)}</div>
          <div><p class="text-xs" style="color:#6B7280">Prioridad</p>
            <span class="badge ${PH_PQRS_PRIORITY[pqr.priority]?.badge || 'badge-gray'}">${PH_PQRS_PRIORITY[pqr.priority]?.label || pqr.priority || '—'}</span>
          </div>
        </div>` : ''}
      <div class="grid grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label">Tipo <span class="text-red-500">*</span></label>
          <select id="pq-type" class="form-input" ${pqr ? 'disabled' : ''}>
            ${PH_PQRS_TYPES.map(t => `<option value="${t.value}" ${pqr?.pqrs_type === t.value ? 'selected' : ''}>${t.label}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Prioridad</label>
          <select id="pq-priority" class="form-input">
            <option value="baja"  ${pqr?.priority === 'baja'  ? 'selected' : ''}>Baja</option>
            <option value="media" ${pqr?.priority === 'media' ? 'selected' : ''}>Media</option>
            <option value="alta"  ${pqr?.priority === 'alta'  ? 'selected' : ''}>Alta</option>
          </select>
        </div>
        <div class="form-group col-span-2">
          <label class="form-label">Unidad</label>
          <select id="pq-prop" class="form-input" ${pqr ? 'disabled' : ''}>
            <option value="">— Sin unidad específica —</option>
            ${props.map(p => `<option value="${esc(p.id)}" ${pqr?.property_id === p.id ? 'selected' : ''}>${esc(p.name)} (${esc(p.code)})</option>`).join('')}
          </select>
        </div>
        <div class="form-group col-span-2">
          <label class="form-label">Asunto <span class="text-red-500">*</span></label>
          <input id="pq-subject" class="form-input" value="${esc(pqr?.subject || '')}" placeholder="Descripción breve del motivo" ${pqr ? 'readonly' : ''}>
        </div>
        <div class="form-group col-span-2">
          <label class="form-label">Descripción <span class="text-red-500">*</span></label>
          <textarea id="pq-desc" class="form-input" rows="3" placeholder="Detalle completo de la solicitud..." ${pqr ? 'readonly' : ''}>${esc(pqr?.description || '')}</textarea>
        </div>
        ${evList.length ? `
          <div class="form-group col-span-2">
            <label class="form-label">Evidencias adjuntas (${evList.length})</label>
            <div class="flex flex-wrap gap-2">
              ${evList.map((fname: string) => {
                const fileUrl = `${pb.baseUrl || ''}/api/files/ph_pqrs/${encodeURIComponent(pqr.id)}/${encodeURIComponent(fname)}`;
                const isImg = /\.(jpg|jpeg|png|gif|webp)$/i.test(fname);
                return `<a href="${fileUrl}" target="_blank" rel="noopener" class="flex items-center gap-2 p-2 rounded-lg border text-xs hover:bg-gray-50" style="border-color:#E5E7EB">
                  ${isImg ? `<img src="${fileUrl}?thumb=80x80" alt="${esc(fname)}" class="w-10 h-10 object-cover rounded">` : '<i class="fas fa-file-pdf text-red-500 text-lg"></i>'}
                  <span class="truncate max-w-[140px]">${esc(fname)}</span>
                </a>`;
              }).join('')}
            </div>
          </div>` : ''}
        ${pqr ? `
          <div class="form-group">
            <label class="form-label">Estado</label>
            <select id="pq-status" class="form-input">${statusOptions}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Asignado a</label>
            <input id="pq-assigned" class="form-input" value="${esc(pqr.assigned_to || '')}" placeholder="Nombre del responsable">
          </div>
          <div class="form-group col-span-2">
            <label class="form-label">Respuesta / Gestión</label>
            <textarea id="pq-response" class="form-input" rows="3" placeholder="Describe las acciones tomadas...">${esc(pqr.response || '')}</textarea>
            <label class="flex items-center gap-2 text-xs mt-1.5 cursor-pointer" style="color:#6B7280">
              <input id="pq-internal" type="checkbox">
              <span>Registrar en bitácora como nota interna (no visible al residente)</span>
            </label>
          </div>
          ${historyList.length ? `
            <div class="form-group col-span-2">
              <label class="form-label">Bitácora de trazabilidad</label>
              <div class="max-h-36 overflow-y-auto space-y-1.5 p-2.5 rounded-xl border text-xs" style="background:#FBF9F5;border-color:#E5E7EB">
                ${historyList.map(h => `
                  <div class="flex justify-between gap-2 border-b pb-1 last:border-b-0" style="border-color:#E5E7EB">
                    <div>
                      <span class="font-bold" style="color:#1B4332">${esc(h.action || 'GESTIÓN')}</span>
                      ${h.internal ? '<span class="badge badge-gray ml-1">Interna</span>' : ''}
                      <span class="ml-1" style="color:#374151">${esc(h.note || '')}</span>
                    </div>
                    <span class="whitespace-nowrap" style="color:#9CA3AF">${esc(h.by || '')} · ${esc(String(h.at || '').slice(0, 16))}</span>
                  </div>`).join('')}
              </div>
            </div>` : ''}` : ''}
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
     <button class="btn btn-primary" id="pq-save-btn">
       <i class="fas fa-save mr-1"></i>${pqr ? 'Actualizar' : 'Crear PQR'}
     </button>`
  );

  setTimeout(() => {
    document.getElementById('pq-save-btn')?.addEventListener('click', async () => {
      const btn = document.getElementById('pq-save-btn') as HTMLButtonElement;
      if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }

      try {
        if (pqr) {
          const newStatus   = (document.getElementById('pq-status') as HTMLSelectElement)?.value;
          const newResponse = (document.getElementById('pq-response') as HTMLTextAreaElement)?.value || '';
          const assigned    = (document.getElementById('pq-assigned') as HTMLInputElement)?.value || '';
          const priority    = (document.getElementById('pq-priority') as HTMLSelectElement)?.value || 'media';
          const isInternal  = !!(document.getElementById('pq-internal') as HTMLInputElement)?.checked;
          const nowStr      = (window as any).nowStr();
          const nextHistory = historyList.concat([{
            at: nowStr,
            by: (window as any).currentUser?.name || (window as any).currentUser?.email || 'Admin',
            action: `${pqr.status || 'open'} → ${newStatus}`,
            note: newResponse || 'Actualización de estado/asignación.',
            internal: isInternal,
          }]);
          const updateData: any = {
            status: newStatus,
            response: isInternal ? (pqr.response || '') : newResponse,
            assigned_to: assigned,
            priority,
            history_json: JSON.stringify(nextHistory),
          };
          if (newStatus === 'closed' || newStatus === 'resolved') {
            updateData.closed_at = nowStr;
          }
          await pb.update('ph_pqrs', pqr.id, updateData);
          await API.logAudit('UPDATE', 'PhPqr', pqr.id, `PQR ${pqr.number} → ${newStatus}`);
          showToast('PQR actualizada.', 'success');
        } else {
          // Crear nueva PQR
          const subject  = (document.getElementById('pq-subject')?.value || '').trim();
          const desc     = (document.getElementById('pq-desc')?.value    || '').trim();
          const pqrType  = document.getElementById('pq-type')?.value     || 'PETICION';
          const priority = document.getElementById('pq-priority')?.value  || 'media';
          const propId   = document.getElementById('pq-prop')?.value      || null;
          if (!subject) { showToast('El asunto es obligatorio.', 'warning'); if (btn) { btn.disabled=false; btn.textContent='Crear PQR'; } return; }
          if (!desc)    { showToast('La descripción es obligatoria.', 'warning'); if (btn) { btn.disabled=false; btn.textContent='Crear PQR'; } return; }

          const number = await API.nextPhPqrNumber();
          const created = await pb.create('ph_pqrs', {
            number, subject, description: desc, pqrs_type: pqrType, priority,
            property_id: propId || null,
            status:      'open',
            opened_at:   (window as any).nowStr(),
          });
          await API.logAudit('CREATE', 'PhPqr', created.id, `Nueva PQR ${number} — ${subject}`);
          showToast('PQR creada correctamente.', 'success');
        }
        closeModal();
        renderPhPqrs(container);
      } catch (err) {
        showToast(err.message || 'Error.', 'error');
        if (btn) { btn.disabled = false; btn.textContent = pqr ? 'Actualizar' : 'Crear PQR'; }
      }
    }, { once: true });
  }, 50);
}

// ══════════════════════════════════════════════════════════════════════════════
// TAB: CONFIGURACIÓN
// ══════════════════════════════════════════════════════════════════════════════
async function renderPhConfig(c) {
  c.id = c.id || 'ph-config-container';
  c.innerHTML = `<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>`;
  try {
    const [concepts, areas, phCfgRaw, accounts, properties, indConceptsRes, rawFooterNote, rawMailSubject, rawMailBody, rawMailNotice, activeTxTypes] = await Promise.all([
      API.getPhBillingConcepts(false),
      API.getPhCommonAreas(false),
      API.getSetting('ph_config_v1'),
      API.getAccounts(true),
      API.getPhProperties(true),
      API.getPhIndividualCharges({ filter: '' }).catch(() => ({ items: [] })),
      API.getSetting('ph_invoice_footer_note').catch(() => ''),
      API.getSetting('ph_email_template_invoice_subject').catch(() => ''),
      API.getSetting('ph_email_template_invoice_body').catch(() => ''),
      API.getSetting('ph_email_monthly_notice').catch(() => ''),
      pb.listAll('transaction_types', { filter: 'active=true', sort: 'code,prefix' }).catch(() => []),
    ]);
    const indConcepts = (indConceptsRes?.items || []).slice().sort((a, b) => {
      const an = String(a?.name || a?.description || '').toLowerCase();
      const bn = String(b?.name || b?.description || '').toLowerCase();
      return an.localeCompare(bn);
    });
    const propMap = new Map((properties || []).map(p => [p.id, p]));
    let phCfg = {};
    try { phCfg = phCfgRaw ? JSON.parse(phCfgRaw) : {}; } catch (_) { phCfg = {}; }
    const defaultFooterNote = 'CONSIGNAR EN LAS CUENTAS BANCARIAS AUTORIZADAS DE LA COPROPIEDAD INDICANDO LA REFERENCIA DE UNIDAD PARA RECAUDO.';
    const invoiceFooterNote = (rawFooterNote || phCfg.invoice_footer_note || defaultFooterNote).trim();

    const defaultEmailSubject = '{copropiedad} — Estado de Cuenta {periodo} — Unidad {unidad}';
    const defaultEmailBody = `Estimado(a) {propietario},\n\nLe compartimos su estado de cuenta integral correspondiente al período {periodo} para la unidad {unidad}.\n\n{aviso_adicional}\n\nAdjunto a este correo encontrará su documento oficial en formato PDF.\n\nInstrucciones de Pago:\n{instrucciones_pago}\n\nAgradecemos realizar su pago oportunamente.\nAtentamente,\nAdministración {copropiedad}`;
    const emailSubject = rawMailSubject || defaultEmailSubject;
    const emailBody = rawMailBody || defaultEmailBody;
    const emailNotice = rawMailNotice || '';

    const cxcCode    = phCfg.cxc_code    || '130505';
    const incomeCode = phCfg.income_code || '413505';
    const lateFeeIncomeCode = phCfg.late_fee_income_code || incomeCode;
    const anticipoAccountCode = phCfg.anticipo_account_code || '';
    const cruceTxTypeId = phCfg.cruce_anticipo_tx_type_id || '';
    const metodoSaldosFavor = phCfg.metodo_saldos_favor || 'CARTERA_DIRECTA';
    const activeLeafAccounts = (accounts || [])
      .filter(a => a.active !== false && Number(a.level || 0) >= 3)
      .sort((a, b) => String(a.code || '').localeCompare(String(b.code || '')));
    const accountByCode = new Map(activeLeafAccounts.map(a => [String(a.code || ''), a]));
    const cxcAccounts = activeLeafAccounts.filter(a => String(a.code || '').startsWith('1'));
    const incomeAccounts = activeLeafAccounts.filter(a => String(a.code || '').startsWith('4'));
    const liabilityAccounts = activeLeafAccounts.filter(a => String(a.code || '').startsWith('2'));
    const accountOptions = (rows, selectedCode = '') => {
      const selected = String(selectedCode || '');
      const hasSelected = rows.some(a => String(a.code || '') === selected);
      const orphanOption = selected && !hasSelected
        ? `<option value="${esc(selected)}" selected>${esc(selected)} — (No encontrada en PUC activo)</option>`
        : '';
      return `${orphanOption}<option value="">— Seleccionar cuenta —</option>${rows.map(a => `<option value="${esc(a.code)}"${String(a.code || '') === selected ? ' selected' : ''}>${esc(a.code)} — ${esc(a.name || '')}</option>`).join('')}`;
    };
    const txTypeOptions = (types: any[], selectedId = '') => {
      return `<option value="">— Automático (Sugerido: Nota Contable NC / CC / AJ) —</option>${(types || []).map(t => {
        const sel = String(t.id) === String(selectedId || '') ? ' selected' : '';
        return `<option value="${esc(t.id)}"${sel}>[${esc(t.prefix || t.code)}] ${esc(t.name)}</option>`;
      }).join('')}`;
    };

    c.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <!-- Plantilla de Correo y Avisos para Facturación PH -->
        <div class="bg-white rounded-2xl border p-5 lg:col-span-2" style="border-color:#F0F0F0">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h4 class="font-bold text-base" style="color:#0D2137">
                <i class="fas fa-envelope-open-text mr-2" style="color:#7C3AED"></i>Plantilla de Correo y Avisos para Facturación PH
              </h4>
              <p class="text-xs text-gray-500">
                Personaliza el asunto predeterminado, el cuerpo del correo y los avisos o circulares (ej: convocatorias a asamblea) que recibirán los copropietarios.
              </p>
            </div>
            <button class="btn btn-primary btn-sm" id="ph-cfg-save-email-btn">
              <i class="fas fa-save mr-1"></i>Guardar Plantilla de Correo
            </button>
          </div>

          <!-- Barra de ayuda de variables dinámicas -->
          <div class="p-3 rounded-xl bg-purple-50 border border-purple-100 mb-4 text-xs">
            <span class="font-bold text-purple-900 block mb-1.5"><i class="fas fa-tags mr-1"></i>Variables dinámicas disponibles (haz clic para insertar en el campo activo):</span>
            <div class="flex flex-wrap gap-1.5" id="ph-cfg-email-tokens">
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{propietario}">{propietario}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{unidad}">{unidad}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{periodo}">{periodo}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{numero_factura}">{numero_factura}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{total_mes}">{total_mes}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{saldo_anterior}">{saldo_anterior}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{total_pagar}">{total_pagar}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{fecha_vencimiento}">{fecha_vencimiento}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{copropiedad}">{copropiedad}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{instrucciones_pago}">{instrucciones_pago}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-amber-100 border border-amber-300 text-amber-800 font-mono font-bold hover:bg-amber-200 transition cursor-pointer" data-token="{aviso_adicional}">📢 {aviso_adicional}</button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="space-y-3">
              <div class="form-group mb-0">
                <label class="form-label font-semibold">Asunto Predeterminado del Correo</label>
                <input id="ph-cfg-email-subject" class="form-input text-xs font-mono" value="${esc(emailSubject)}" placeholder="[{copropiedad}] Cuenta de Cobro No. {numero_factura} — Unidad {unidad}">
                <p class="text-xs text-gray-400 mt-1">Soporta tokens como {copropiedad}, {periodo}, {unidad}, {propietario}, etc.</p>
              </div>
              <div class="form-group mb-0">
                <label class="form-label font-semibold">
                  <span class="text-amber-600 mr-1">📢</span>Aviso / Circular del Mes (Opcional)
                </label>
                <textarea id="ph-cfg-email-notice" class="form-input font-sans text-xs bg-amber-50/40 border-amber-200" rows="4" style="resize:vertical;"
                  placeholder="Ej: Recuerde la asamblea extraordinaria de copropietarios el sábado 28 de marzo a las 9:00 a.m. en el salón comunal.">${esc(emailNotice)}</textarea>
                <p class="text-xs text-amber-700 mt-1">Si se diligencia, se resalta como comunicado oficial de la administración.</p>
              </div>
            </div>

            <div class="form-group mb-0">
              <label class="form-label font-semibold">Cuerpo Predeterminado del Correo</label>
              <textarea id="ph-cfg-email-body" class="form-input font-sans text-xs" rows="8" style="resize:vertical;"
                placeholder="Texto del cuerpo del correo...">${esc(emailBody)}</textarea>
              <p class="text-xs text-gray-400 mt-1">La cuenta de cobro oficial siempre irá adjunta en formato PDF.</p>
            </div>
          </div>
        </div>

        <!-- Parámetros de Facturación y Pie de Factura -->
        <div class="bg-white rounded-2xl border p-5" style="border-color:#F0F0F0">
          <h4 class="font-bold mb-4" style="color:#0D2137">
            <i class="fas fa-file-invoice-dollar mr-2" style="color:#7C3AED"></i>Parámetros de Facturación y Pie de Factura
          </h4>
          <p class="text-sm mb-4" style="color:#6B7280">
            Define el comentario, instrucciones de consignación y cuentas bancarias oficiales que se imprimirán al pie de las facturas y cuentas de cobro de esta copropiedad.
          </p>
          <div class="form-group">
            <label class="form-label font-semibold">Comentario / Instrucciones de Pago al Pie de Factura</label>
            <textarea id="ph-cfg-footer-note" class="form-input font-sans text-xs" rows="5" style="resize:vertical;"
              placeholder="Ej: CONSIGNAR EN LA CUENTA CORRIENTE BANCOLOMBIA No. 123-456789-01 A NOMBRE DE LA COPROPIEDAD...">${esc(invoiceFooterNote)}</textarea>
            <p class="text-xs mt-1.5" style="color:#9CA3AF">
              Indica números de cuenta, convenios bancarios, PSE, Nequi/Daviplata o advertencias de recaudo específicas de este conjunto.
            </p>
          </div>
          <button class="btn btn-primary" id="ph-cfg-save-note-btn">
            <i class="fas fa-save mr-1"></i>Guardar Parámetros de Facturación
          </button>
        </div>

        <!-- Configuración Contable -->
        <div class="bg-white rounded-2xl border p-5" style="border-color:#F0F0F0">
          <h4 class="font-bold mb-4" style="color:#0D2137">
            <i class="fas fa-calculator mr-2" style="color:#7C3AED"></i>Cuentas Contables PH
          </h4>
          <p class="text-sm mb-4" style="color:#6B7280">
            Cuentas utilizadas al contabilizar facturas de copropiedad.
          </p>
          <div class="form-group">
            <label class="form-label">Cuenta CxC Propietarios (Débito)</label>
            <select id="ph-cfg-cxc" class="form-input font-mono">${accountOptions(cxcAccounts, cxcCode)}</select>
            <p class="text-xs mt-1" style="color:#9CA3AF">Cuenta a debitar al generar la factura (cartera de propietarios).</p>
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta de Ingreso por Defecto (Crédito)</label>
            <select id="ph-cfg-income" class="form-input font-mono">${accountOptions(incomeAccounts, incomeCode)}</select>
            <p class="text-xs mt-1" style="color:#9CA3AF">Usada cuando el concepto no tiene cuenta propia asignada.</p>
          </div>
          <div class="form-group">
            <label class="form-label"><i class="fas fa-piggy-bank mr-1" style="color:#059669"></i>Cuenta de Anticipos de Propietarios (Pasivo)</label>
            <select id="ph-cfg-anticipo" class="form-input font-mono">${accountOptions(liabilityAccounts, anticipoAccountCode)}</select>
            <p class="text-xs mt-1" style="color:#9CA3AF">Cuenta clase 2 donde se registran los saldos a favor de propietarios (ej: 280505 Anticipos de Clientes).</p>
          </div>
          <div class="form-group mb-4 p-3 bg-blue-50/50 rounded-xl border border-blue-200">
            <label class="form-label font-bold text-sm text-blue-900 mb-1">
              <i class="fas fa-layer-group mr-1.5 text-blue-600"></i>Método para Manejo de Saldos a Favor de Copropietarios
            </label>
            <p class="text-xs text-blue-800/80 mb-2">
              Define dónde y cómo se gestionan los recaudos anticipados o excedentes de pago de las unidades habitacionales.
            </p>
            <div class="space-y-2">
              <label class="flex items-start gap-2.5 p-2 bg-white rounded-lg border border-blue-100 hover:border-blue-300 cursor-pointer">
                <input type="radio" name="ph-cfg-metodo-saldos" value="CARTERA_DIRECTA" class="mt-1" ${metodoSaldosFavor === 'CARTERA_DIRECTA' ? 'checked' : ''}>
                <div class="text-xs">
                  <span class="font-bold text-gray-900">Cartera Directa (Cuentas 13 — Recomendado PH)</span>
                  <p class="text-gray-500 mt-0.5">El excedente se abona directamente como saldo crédito en la cuenta de cartera (134595) de la unidad, descomponiéndose por cuotas mensuales futuras (FIFO) y amortizándose automáticamente en las próximas facturaciones sin comprobantes artificiales de cruce.</p>
                </div>
              </label>
              <label class="flex items-start gap-2.5 p-2 bg-white rounded-lg border border-blue-100 hover:border-blue-300 cursor-pointer">
                <input type="radio" name="ph-cfg-metodo-saldos" value="ANTICIPOS_PASIVO_2805" class="mt-1" ${metodoSaldosFavor === 'ANTICIPOS_PASIVO_2805' ? 'checked' : ''}>
                <div class="text-xs">
                  <span class="font-bold text-gray-900">Pasivo Separado (Cuenta 2805 — Estándar NIIF Estricto)</span>
                  <p class="text-gray-500 mt-0.5">Los anticipos se contabilizan en la cuenta 280505 de pasivos y requieren la emisión de un comprobante contable de cruce para aplicarse contra las facturas mensuales.</p>
                </div>
              </label>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label"><i class="fas fa-file-invoice mr-1" style="color:#2563EB"></i>Tipo de Comprobante para Cruce de Anticipos</label>
            <select id="ph-cfg-cruce-tx-type" class="form-input">${txTypeOptions(activeTxTypes, cruceTxTypeId)}</select>
            <p class="text-xs mt-1" style="color:#9CA3AF">Tipo de comprobante utilizado para registrar los cruces contables de saldos a favor cuando se use el modo de Pasivo 2805 (ej: Nota de Contabilidad NC, Comprobante CC o Ajustes AJ).</p>
          </div>
          <button class="btn btn-primary" id="ph-cfg-save-btn">
            <i class="fas fa-save mr-1"></i>Guardar Cuentas Contables
          </button>
        </div>

        <!-- Zonas Comunes -->
        <div class="bg-white rounded-2xl border p-5" style="border-color:#F0F0F0">
          <div class="flex items-center justify-between mb-4">
            <h4 class="font-bold" style="color:#0D2137">
              <i class="fas fa-map-marked-alt mr-2" style="color:#7C3AED"></i>Zonas Comunes
            </h4>
            <button class="btn btn-primary btn-sm" id="ph-area-add-btn">
              <i class="fas fa-plus mr-1"></i>Nueva zona
            </button>
          </div>
          <div id="ph-areas-list">
            ${renderPhAreasList(areas, c)}
          </div>
        </div>

        <!-- Conceptos de Facturación -->
        <div class="bg-white rounded-2xl border p-5 lg:col-span-2" style="border-color:#F0F0F0">
          <div class="flex items-center justify-between mb-4">
            <h4 class="font-bold" style="color:#0D2137">
              <i class="fas fa-tags mr-2" style="color:#059669"></i>Conceptos de Facturación
            </h4>
            <button class="btn btn-primary btn-sm" id="ph-concept-add-btn">
              <i class="fas fa-plus mr-1"></i>Nuevo concepto
            </button>
          </div>
          <div class="overflow-x-auto">
            <table class="data-table text-sm">
              <thead>
                <tr>
                  <th>Código</th><th>Nombre</th><th>Valor</th>
                  <th>Aplica Coef.</th><th>Cuenta Cartera (CxC 13)</th><th>Cuenta Ingreso (4)</th><th>Estado</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody id="ph-concepts-tbody">
                ${renderPhConceptRows(concepts, accounts)}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Intereses de Mora -->
        <div class="bg-white rounded-2xl border p-5" style="border-color:#F0F0F0">
          <h4 class="font-bold mb-4" style="color:#0D2137">
            <i class="fas fa-hourglass-end mr-2" style="color:#DC2626"></i>Configuración de Intereses de Mora
          </h4>
          <p class="text-sm mb-4" style="color:#6B7280">
            Define qué conceptos generan interés de mora y la tasa mensual aplicable sobre saldos vencidos.
          </p>
          <div class="form-group">
            <label class="form-label">Tasa de Mora (% mensual)</label>
            <input id="ph-late-rate" type="number" min="0" max="100" step="0.01" class="form-input" 
              value="${phCfg.late_fee_rate || 2}" placeholder="2">
            <p class="text-xs mt-1" style="color:#6B7280">Ingresa el valor entero. Ej: <strong>2</strong> para aplicar el 2% mensual sobre el saldo vencido.</p>
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta de Ingreso para Intereses de Mora</label>
            <select id="ph-late-income" class="form-input font-mono">${accountOptions(incomeAccounts, lateFeeIncomeCode)}</select>
            <p class="text-xs mt-1" style="color:#6B7280">Cuenta clase 4 donde se contabilizarán los intereses de mora.</p>
          </div>
          <div class="form-group">
            <label class="form-label">Conceptos que generan mora</label>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:8px;margin-top:8px">
              ${concepts.filter(c => c.active !== false).map(c => `
                <label class="flex items-center gap-2 p-3 rounded-lg" style="background:#F8FAFF;border:1px solid #E5E7EB;cursor:pointer">
                  <input type="checkbox" class="ph-mora-concept" value="${esc(c.id)}" 
                    ${(phCfg.late_fee_concepts || []).includes(c.id) ? 'checked' : ''}>
                  <span class="text-sm font-medium">${esc(c.code)} — ${esc(c.name)}</span>
                </label>`).join('')}
            </div>
          </div>
          <button class="btn btn-primary mt-4" id="ph-mora-save-btn">
            <i class="fas fa-save mr-1"></i>Guardar Configuración de Mora
          </button>
        </div>

        <!-- Conceptos Individuales -->
        <div class="bg-white rounded-2xl border p-5 lg:col-span-2" style="border-color:#F0F0F0">
          <div class="flex items-center justify-between mb-4">
            <h4 class="font-bold" style="color:#0D2137">
              <i class="fas fa-receipt mr-2" style="color:#7C3AED"></i>Conceptos Individuales
            </h4>
            <button class="btn btn-primary btn-sm" id="ph-individual-concept-add-btn">
              <i class="fas fa-plus mr-1"></i>Nuevo concepto individual
            </button>
          </div>
          <p class="text-sm mb-4" style="color:#6B7280">
            Conceptos que se añaden manualmente a facturas individuales en borrador (sanciones, servicios adicionales, etc.).
            No se agregan automáticamente; se seleccionan por unidad luego de generar las facturas del período.
          </p>
          <div class="overflow-x-auto">
            <table class="data-table text-sm">
              <thead>
                <tr>
                  <th>Código</th><th>Nombre</th><th>Descripción</th><th class="text-right">Valor ref.</th>
                  <th>Cuenta ingreso</th><th>Estado</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody id="ph-ind-concepts-tbody">
                ${renderPhIndividualConceptRows(indConcepts, accounts)}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;

    // Guardar plantilla de correo y avisos
    document.getElementById('ph-cfg-save-email-btn')?.addEventListener('click', async () => {
      const subj = ((document.getElementById('ph-cfg-email-subject') as HTMLInputElement)?.value || '').trim();
      const body = ((document.getElementById('ph-cfg-email-body') as HTMLTextAreaElement)?.value || '').trim();
      const noti = ((document.getElementById('ph-cfg-email-notice') as HTMLTextAreaElement)?.value || '').trim();
      const btn = document.getElementById('ph-cfg-save-email-btn') as HTMLButtonElement;
      if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...'; }
      try {
        await Promise.all([
          API.setSetting('ph_email_template_invoice_subject', subj),
          API.setSetting('ph_email_template_invoice_body', body),
          API.setSetting('ph_email_monthly_notice', noti),
        ]);
        showToast('Plantilla de correo y avisos guardados exitosamente.', 'success');
      } catch (err: any) {
        showToast(err.message || 'Error al guardar plantilla.', 'error');
      } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-save mr-1"></i>Guardar Plantilla de Correo'; }
      }
    });

    // Helper para insertar tokens en el campo enfocado
    let lastFocusedConfigInput: HTMLInputElement | HTMLTextAreaElement | null = document.getElementById('ph-cfg-email-body') as HTMLTextAreaElement;
    ['ph-cfg-email-subject', 'ph-cfg-email-body', 'ph-cfg-email-notice'].forEach(id => {
      document.getElementById(id)?.addEventListener('focus', (e) => {
        lastFocusedConfigInput = e.target as any;
      });
    });
    document.querySelectorAll('#ph-cfg-email-tokens .ph-token-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const token = btn.getAttribute('data-token');
        if (!token || !lastFocusedConfigInput) return;
        const start = lastFocusedConfigInput.selectionStart || 0;
        const end = lastFocusedConfigInput.selectionEnd || 0;
        const text = lastFocusedConfigInput.value;
        lastFocusedConfigInput.value = text.substring(0, start) + token + text.substring(end);
        lastFocusedConfigInput.focus();
        lastFocusedConfigInput.selectionStart = lastFocusedConfigInput.selectionEnd = start + token.length;
      });
    });

    // Guardar parámetros de facturación (Pie de factura)
    document.getElementById('ph-cfg-save-note-btn')?.addEventListener('click', async () => {
      const noteVal = ((document.getElementById('ph-cfg-footer-note') as HTMLTextAreaElement)?.value || '').trim();
      const btn = document.getElementById('ph-cfg-save-note-btn') as HTMLButtonElement;
      if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...'; }
      try {
        const cfg = { ...phCfg, invoice_footer_note: noteVal };
        await Promise.all([
          API.setSetting('ph_config_v1', JSON.stringify(cfg)),
          API.setSetting('ph_invoice_footer_note', noteVal),
        ]);
        phCfg.invoice_footer_note = noteVal;
        showToast('Parámetros de facturación guardados exitosamente.', 'success');
      } catch (err: any) {
        showToast(err.message || 'Error al guardar parámetros.', 'error');
      } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-save mr-1"></i>Guardar Parámetros de Facturación'; }
      }
    });

    // Guardar config contable
    document.getElementById('ph-cfg-save-btn')?.addEventListener('click', async () => {
      const cxc    = (document.getElementById('ph-cfg-cxc')?.value    || '').trim();
      const income = (document.getElementById('ph-cfg-income')?.value  || '').trim();
      const anticipo = (document.getElementById('ph-cfg-anticipo')?.value || '').trim();
      const noteVal = ((document.getElementById('ph-cfg-footer-note') as HTMLTextAreaElement)?.value || '').trim();
      if (!cxc || !income) { showToast('Completa la cuenta CxC y la cuenta de ingreso.', 'warning'); return; }
      if (!accountByCode.has(cxc) || !accountByCode.has(income)) {
        showToast('Selecciona cuentas válidas del PUC activo.', 'warning');
        return;
      }
      if (!cxc.startsWith('1')) {
        showToast('La cuenta CxC debe ser de clase 1 (Activo).', 'warning');
        return;
      }
      if (!income.startsWith('4')) {
        showToast('La cuenta de ingreso debe ser de clase 4 (Ingreso).', 'warning');
        return;
      }
      const btn = document.getElementById('ph-cfg-save-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }
      try {
        // Obtener el account_id del anticipo (para el backend que usa ID no código)
        let anticipoAccountId = null;
        if (anticipo) {
          try {
            const antiRes = await pb.listAll('accounts', { filter: `code="${anticipo}"`, perPage: 1 });
            if (antiRes.length) anticipoAccountId = antiRes[0].id;
          } catch(_) {}
        }
        const cruceTxTypeId = ((document.getElementById('ph-cfg-cruce-tx-type') as HTMLSelectElement)?.value || '').trim() || null;
        const metodoSaldos = ((document.querySelector('input[name="ph-cfg-metodo-saldos"]:checked') as HTMLInputElement)?.value || 'CARTERA_DIRECTA');
        const cfg = {
          ...phCfg,
          cxc_code: cxc,
          income_code: income,
          anticipo_account_code: anticipo || null,
          anticipo_account_id: anticipoAccountId,
          cruce_anticipo_tx_type_id: cruceTxTypeId,
          metodo_saldos_favor: metodoSaldos,
          invoice_footer_note: noteVal
        };
        await Promise.all([
          API.setSetting('ph_config_v1', JSON.stringify(cfg)),
          API.setSetting('ph_invoice_footer_note', noteVal),
        ]);
        phCfg = cfg;
        showToast('Configuración contable guardada.', 'success');
      } catch (err) {
        showToast(err.message || 'Error.', 'error');
      } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-save mr-1"></i>Guardar Cuentas Contables'; }
      }
    });

    // Guardar config de mora
    document.getElementById('ph-mora-save-btn')?.addEventListener('click', async () => {
      const rate = parseFloat(document.getElementById('ph-late-rate')?.value || 0.5) || 0.5;
      const lateIncome = (document.getElementById('ph-late-income')?.value || '').trim();
      const selectedConcepts = Array.from(document.querySelectorAll('.ph-mora-concept:checked')).map(cb => cb.value);
      if (!lateIncome) {
        showToast('Selecciona la cuenta de ingreso para mora.', 'warning');
        return;
      }
      if (!accountByCode.has(lateIncome) || !lateIncome.startsWith('4')) {
        showToast('La cuenta de mora debe existir en el PUC activo y ser clase 4.', 'warning');
        return;
      }
      const btn = document.getElementById('ph-mora-save-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }
      try {
        const cfg = {
          ...phCfg,
          late_fee_rate: rate,
          late_fee_concepts: selectedConcepts,
          late_fee_income_code: lateIncome,
        };
        await API.setSetting('ph_config_v1', JSON.stringify(cfg));
        showToast('Configuración de mora guardada.', 'success');
      } catch (err) {
        showToast(err.message || 'Error.', 'error');
      } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-save mr-1"></i>Guardar Configuración de Mora'; }
      }
    });

    // Conceptos individuales — botones
    document.getElementById('ph-individual-concept-add-btn')?.addEventListener('click', () => openPhIndividualConceptModal(null, c, accounts));
    c.querySelectorAll('.ph-ind-concept-edit').forEach(btn => {
      btn.addEventListener('click', () => openPhIndividualConceptModal(btn.dataset.id, c, accounts));
    });
    c.querySelectorAll('.ph-ind-concept-toggle').forEach(btn => {
      btn.addEventListener('click', async () => {
        const active = btn.dataset.active === 'true';
        await pb.update('ph_individual_charges', btn.dataset.id, { active: !active });
        showToast(`Concepto ${active ? 'desactivado' : 'activado'}.`, 'success');
        renderPhConfig(c);
      });
    });

    // Zonas comunes
    document.getElementById('ph-area-add-btn')?.addEventListener('click', () => openPhAreaModal(null, c));
    c.querySelectorAll('.ph-area-edit').forEach(btn => {
      btn.addEventListener('click', () => openPhAreaModal(btn.dataset.id, c));
    });
    c.querySelectorAll('.ph-area-toggle').forEach(btn => {
      btn.addEventListener('click', async () => {
        const active = btn.dataset.active === 'true';
        await pb.update('ph_common_areas', btn.dataset.id, { active: !active });
        showToast(`Zona ${active ? 'desactivada' : 'activada'}.`, 'success');
        renderPhConfig(c);
      });
    });

    // Conceptos
    document.getElementById('ph-concept-add-btn')?.addEventListener('click', () => openPhConceptModal(null, c, accounts));
    c.querySelectorAll('.ph-concept-edit').forEach(btn => {
      btn.addEventListener('click', () => openPhConceptModal(btn.dataset.id, c, accounts));
    });
    c.querySelectorAll('.ph-concept-toggle').forEach(btn => {
      btn.addEventListener('click', async () => {
        const active = btn.dataset.active === 'true';
        await pb.update('ph_billing_concepts', btn.dataset.id, { active: !active });
        showToast(`Concepto ${active ? 'desactivado' : 'activado'}.`, 'success');
        renderPhConfig(c);
      });
    });

  } catch (err) {
    c.innerHTML = `<div class="p-6 text-center" style="color:#EF4444">${esc(err.message)}</div>`;
  }
}

function renderPhAreasList(areas, c) {
  if (!areas.length) {
    return `<p class="text-sm text-center py-4" style="color:#9CA3AF">No hay zonas comunes registradas.</p>`;
  }
  return `<div class="space-y-2">
    ${areas.map(a => {
      const metaParts = [];
      if (a.capacity) metaParts.push(`Cap: ${a.capacity} pers.`);
      if (a.open_time || a.close_time) metaParts.push(`${a.open_time || '00:00'}–${a.close_time || '23:59'}`);
      if (a.is_paid && a.hourly_rate) metaParts.push(`Tarifa: ${_fmt(a.hourly_rate)}/h`);
      if (a.deposit_amount) metaParts.push(`Depósito: ${_fmt(a.deposit_amount)}`);
      if (a.block_if_delinquent) metaParts.push('Restringe mora');
      if (a.description) metaParts.push(esc(a.description));
      return `
      <div class="flex items-center justify-between p-3 rounded-xl border" style="background:#FBF9F5;border-color:#E5E7EB">
        <div>
          <p class="font-semibold text-sm" style="color:#0D2137">
            <span class="font-mono text-xs px-1.5 py-0.5 rounded mr-1.5" style="background:#E5E7EB;color:#374151">${esc(a.code)}</span>
            ${esc(a.name)}
          </p>
          <p class="text-xs mt-0.5" style="color:#6B7280">${metaParts.join(' · ') || 'Sin reglas adicionales'}</p>
        </div>
        <div class="flex gap-1 items-center">
          <span class="badge ${a.active !== false ? 'badge-green' : 'badge-gray'} mr-2">
            ${a.active !== false ? 'Activa' : 'Inactiva'}
          </span>
          <button class="btn btn-outline btn-sm ph-area-edit" data-id="${esc(a.id)}" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn btn-outline btn-sm ph-area-toggle" data-id="${esc(a.id)}"
            data-active="${a.active !== false}"
            style="${a.active !== false ? 'color:#DC2626;border-color:#FECACA' : 'color:#059669;border-color:#6EE7B7'}" title="${a.active !== false ? 'Desactivar' : 'Activar'}">
            <i class="fas ${a.active !== false ? 'fa-toggle-on' : 'fa-toggle-off'}"></i>
          </button>
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

function renderPhIndividualConceptRows(concepts, accounts) {
  if (!concepts.length) {
    return `<tr><td colspan="6" class="text-center py-8" style="color:#9CA3AF">No hay conceptos individuales. Crea el primero.</td></tr>`;
  }
  const accByCode = new Map((accounts || []).map(a => [String(a.code || ''), a]));
  return concepts.map(con => {
    const active = con.active !== false;
    const effectiveAccCode = getIndividualConceptAccountCode(con);
    const accName = effectiveAccCode ? (accByCode.get(effectiveAccCode)?.name || effectiveAccCode) : '—';
    return `<tr>
      <td class="font-mono text-xs font-bold">${esc(con.code || 'GEN')}</td>
      <td class="font-semibold" style="color:#0D2137">${esc(con.name || con.description || '—')}</td>
      <td class="text-xs" style="color:#6B7280">${esc(con.description || '')}</td>
      <td class="text-right font-semibold">${con.amount ? fmt(con.amount) : '—'}</td>
      <td class="font-mono text-xs">${effectiveAccCode ? esc(effectiveAccCode + ' — ' + accName) : '—'}</td>
      <td><span class="badge ${active ? 'badge-green' : 'badge-gray'}">${active ? 'Activo' : 'Inactivo'}</span></td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-ind-concept-edit" data-id="${esc(con.id)}" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn btn-outline btn-sm ph-ind-concept-toggle" data-id="${esc(con.id)}"
            data-active="${active}"
            style="${active ? 'color:#DC2626;border-color:#FECACA' : 'color:#059669;border-color:#6EE7B7'}">
            <i class="fas ${active ? 'fa-toggle-on' : 'fa-toggle-off'}"></i>
          </button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function getIndividualConceptAccountCode(concept) {
  const direct = String(concept?.account_code || '').trim();
  if (direct) return direct;
  const notes = String(concept?.notes || '');
  const m = notes.match(/\[ACC:([^\]]+)\]/i);
  return m ? String(m[1] || '').trim() : '';
}

function upsertIndividualConceptAccInNotes(notes, accountCode) {
  const clean = String(notes || '').replace(/\[ACC:[^\]]+\]\s*/ig, '').trim();
  const code = String(accountCode || '').trim();
  if (!code) return clean;
  return `[ACC:${code}]${clean ? ' ' + clean : ''}`;
}

function renderPhConceptRows(concepts, accounts) {
  if (!concepts.length) {
    return `<tr><td colspan="8" class="text-center py-8" style="color:#9CA3AF">No hay conceptos de facturación. Crea el primero.</td></tr>`;
  }
  return concepts.map(con => {
    const incomeAcc = con.expand?.account_id;
    const cxcAcc    = con.expand?.cxc_account_id;
    const active    = con.active !== false;
    return `<tr>
      <td class="font-mono text-xs font-bold">${esc(con.code)}</td>
      <td class="font-semibold" style="color:#0D2137">${esc(con.name)}</td>
      <td class="text-right font-semibold">${fmt(con.amount || 0)}</td>
      <td class="text-center">${con.applies_coef ? '<i class="fas fa-check text-green-500"></i>' : '<i class="fas fa-minus text-gray-300"></i>'}</td>
      <td class="font-mono text-xs">
        ${cxcAcc ? `<div class="flex items-center gap-1.5"><span class="px-1.5 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-blue-800 border border-blue-200">${esc(cxcAcc.code)}</span><span class="text-gray-600 truncate max-w-[140px]" title="${esc(cxcAcc.name)}">${esc(cxcAcc.name)}</span></div>` : '<span class="text-gray-400 italic font-sans text-xs">Global (130505)</span>'}
      </td>
      <td class="font-mono text-xs">
        ${incomeAcc ? `<div class="flex items-center gap-1.5"><span class="px-1.5 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">${esc(incomeAcc.code)}</span><span class="text-gray-600 truncate max-w-[140px]" title="${esc(incomeAcc.name)}">${esc(incomeAcc.name)}</span></div>` : '<span class="text-gray-400 italic font-sans text-xs">Por defecto</span>'}
      </td>
      <td><span class="badge ${active ? 'badge-green' : 'badge-gray'}">${active ? 'Activo' : 'Inactivo'}</span></td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-concept-edit" data-id="${esc(con.id)}" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn btn-outline btn-sm ph-concept-toggle" data-id="${esc(con.id)}"
            data-active="${active}"
            style="${active ? 'color:#DC2626;border-color:#FECACA' : 'color:#059669;border-color:#6EE7B7'}">
            <i class="fas ${active ? 'fa-toggle-on' : 'fa-toggle-off'}"></i>
          </button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

async function openPhAreaModal(areaId, container) {
  let area = null;
  try {
    if (areaId) area = await pb.get('ph_common_areas', areaId);
  } catch (err) { showToast('Error al cargar zona.', 'error'); return; }

  openModal(
    area ? 'Editar Zona Común' : 'Nueva Zona Común',
    `<div class="grid grid-cols-2 gap-4">
      <div class="form-group">
        <label class="form-label">Código <span class="text-red-500">*</span></label>
        <input id="pa-code" class="form-input" value="${esc(area?.code || '')}" placeholder="Ej: SALON, PISCINA">
      </div>
      <div class="form-group">
        <label class="form-label">Nombre <span class="text-red-500">*</span></label>
        <input id="pa-name" class="form-input" value="${esc(area?.name || '')}" placeholder="Ej: Salón Comunal">
      </div>
      <div class="form-group">
        <label class="form-label">Capacidad (personas)</label>
        <input id="pa-cap" type="number" min="0" class="form-input" value="${esc(area?.capacity ?? '')}">
      </div>
      <div class="form-group">
        <label class="form-label">Máx. reservas / mes por unidad</label>
        <input id="pa-maxmonth" type="number" min="0" class="form-input" value="${esc(area?.max_monthly_per_unit ?? '')}" placeholder="0 = sin límite">
      </div>
      <div class="form-group">
        <label class="form-label">Horas mín. reserva</label>
        <input id="pa-minhrs" type="number" min="0" step="0.5" class="form-input" value="${esc(area?.min_hours ?? '')}">
      </div>
      <div class="form-group">
        <label class="form-label">Horas máx. reserva</label>
        <input id="pa-maxhrs" type="number" min="0" step="0.5" class="form-input" value="${esc(area?.max_hours ?? '')}">
      </div>
      <div class="form-group">
        <label class="form-label">Hora apertura</label>
        <input id="pa-open" type="time" class="form-input" value="${esc(area?.open_time || '07:00')}">
      </div>
      <div class="form-group">
        <label class="form-label">Hora cierre</label>
        <input id="pa-close" type="time" class="form-input" value="${esc(area?.close_time || '22:00')}">
      </div>
      <div class="form-group col-span-2 p-3 rounded-xl border" style="background:#FBF9F5;border-color:#E5E7EB">
        <p class="text-xs font-bold mb-2" style="color:#1B4332">Tarifas, Depósito en Garantía y Normativa PH</p>
        <div class="grid grid-cols-2 gap-3">
          <label class="flex items-center gap-2 text-sm cursor-pointer">
            <input id="pa-ispaid" type="checkbox" ${area?.is_paid ? 'checked' : ''}>
            <span>Zona con tarifa de alquiler</span>
          </label>
          <label class="flex items-center gap-2 text-sm cursor-pointer">
            <input id="pa-blockmora" type="checkbox" ${area?.block_if_delinquent ? 'checked' : ''}>
            <span>Restringir a unidades en mora</span>
          </label>
          <div class="form-group">
            <label class="form-label">Tarifa por hora (COP)</label>
            <input id="pa-rate" type="number" min="0" step="100" class="form-input" value="${esc(area?.hourly_rate ?? 0)}">
          </div>
          <div class="form-group">
            <label class="form-label">Depósito reembolsable (Pasivo 28xx)</label>
            <input id="pa-deposit" type="number" min="0" step="100" class="form-input" value="${esc(area?.deposit_amount ?? 0)}">
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta ingreso alquiler (PUC)</label>
            <input id="pa-incacc" class="form-input font-mono text-sm" value="${esc(area?.income_account_code || '')}" placeholder="Ej: 413595">
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta depósito garantía (PUC)</label>
            <input id="pa-depacc" class="form-input font-mono text-sm" value="${esc(area?.deposit_account_code || '280505')}" placeholder="280505">
          </div>
        </div>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Descripción</label>
        <input id="pa-desc" class="form-input" value="${esc(area?.description || '')}" placeholder="Breve descripción de la zona">
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Reglamento / Reglas de uso</label>
        <textarea id="pa-rules" class="form-input" rows="3" placeholder="Reglas de uso de la zona común...">${esc(area?.rules || '')}</textarea>
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pa-save-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`
  );

  setTimeout(() => {
    document.getElementById('pa-save-btn')?.addEventListener('click', async () => {
      const code = (document.getElementById('pa-code')?.value || '').trim().toUpperCase();
      const name = (document.getElementById('pa-name')?.value || '').trim();
      if (!code || !name) { showToast('Código y nombre son obligatorios.', 'warning'); return; }
      const btn = document.getElementById('pa-save-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }
      try {
        const data = {
          code, name,
          capacity:             parseInt(document.getElementById('pa-cap')?.value   || 0) || 0,
          max_monthly_per_unit: parseInt(document.getElementById('pa-maxmonth')?.value || 0) || 0,
          min_hours:            parseFloat(document.getElementById('pa-minhrs')?.value || 0) || 0,
          max_hours:            parseFloat(document.getElementById('pa-maxhrs')?.value || 0) || 0,
          open_time:            document.getElementById('pa-open')?.value  || '',
          close_time:           document.getElementById('pa-close')?.value || '',
          is_paid:              !!(document.getElementById('pa-ispaid') as HTMLInputElement)?.checked,
          block_if_delinquent:  !!(document.getElementById('pa-blockmora') as HTMLInputElement)?.checked,
          hourly_rate:          parseFloat(document.getElementById('pa-rate')?.value || 0) || 0,
          deposit_amount:       parseFloat(document.getElementById('pa-deposit')?.value || 0) || 0,
          income_account_code:  (document.getElementById('pa-incacc')?.value || '').trim(),
          deposit_account_code: (document.getElementById('pa-depacc')?.value || '').trim(),
          description:          document.getElementById('pa-desc')?.value  || '',
          rules:                document.getElementById('pa-rules')?.value || '',
          active:               area ? area.active !== false : true,
        };
        if (area) {
          await pb.update('ph_common_areas', area.id, data);
          showToast('Zona actualizada.', 'success');
        } else {
          await pb.create('ph_common_areas', data);
          showToast('Zona creada.', 'success');
        }
        closeModal();
        renderPhConfig(container);
      } catch (err) {
        showToast(err.message || 'Error.', 'error');
        if (btn) { btn.disabled = false; btn.textContent = 'Guardar'; }
      }
    }, { once: true });
  }, 50);
}

async function openPhConceptModal(conceptId, container, accountsPreloaded) {
  let concept  = null;
  let accounts = accountsPreloaded || [];
  try {
    if (conceptId) concept = await pb.get('ph_billing_concepts', conceptId, { expand: 'account_id,cxc_account_id' });
    if (!accounts.length) accounts = await API.getAccounts(true);
  } catch (err) { showToast('Error al cargar datos.', 'error'); return; }

  // Filtrar cuentas auxiliares
  const leafAccounts = accounts.filter(a => a.active !== false && Number(a.level || 0) >= 3);
  const incomeAccounts = (leafAccounts.length ? leafAccounts : accounts).filter(a => String(a.code || '').startsWith('4'));
  const cxcAccounts = (leafAccounts.length ? leafAccounts : accounts).filter(a => String(a.code || '').startsWith('1'));

  openModal(
    concept ? 'Editar Concepto' : 'Nuevo Concepto de Facturación',
    `<div class="grid grid-cols-2 gap-4">
      <div class="form-group">
        <label class="form-label">Código <span class="text-red-500">*</span></label>
        <input id="pc-code" class="form-input font-mono font-bold" value="${esc(concept?.code || '')}" placeholder="Ej: ADM, FIM, MORA, EXTRA">
      </div>
      <div class="form-group">
        <label class="form-label">Nombre <span class="text-red-500">*</span></label>
        <input id="pc-name" class="form-input" value="${esc(concept?.name || '')}" placeholder="Ej: Cuota de administración ordinaria">
      </div>
      <div class="form-group">
        <label class="form-label">Valor Base <span class="text-xs text-gray-400 font-normal">(0 si es variable o mora)</span></label>
        <input id="pc-amount" type="number" min="0" step="1" class="form-input"
          value="${esc(concept?.amount ?? 0)}" placeholder="0">
      </div>
      <div class="form-group">
        <label class="form-label">¿Aplicar coeficiente de participación?</label>
        <select id="pc-coef" class="form-input">
          <option value="false" ${!concept?.applies_coef ? 'selected' : ''}>No — Valor fijo igual para todos</option>
          <option value="true"  ${concept?.applies_coef   ? 'selected' : ''}>Sí — Proporcional al coeficiente</option>
        </select>
      </div>

      <div class="form-group col-span-2 p-3 bg-blue-50/50 rounded-xl border border-blue-200">
        <label class="form-label font-bold text-xs text-blue-900 mb-1">
          <i class="fas fa-file-invoice text-blue-600 mr-1.5"></i>Cuenta Contable de Cartera / CxC (Clase 13 — Opcional)
        </label>
        <select id="pc-cxc-account" class="form-input font-mono text-xs">
          <option value="">— Usar cuenta de cartera global configurada en la copropiedad —</option>
          ${cxcAccounts.map(a =>
            `<option value="${esc(a.id)}" ${concept?.cxc_account_id === a.id ? 'selected' : ''}>
              ${esc(a.code)} — ${esc(a.name)}
            </option>`).join('')}
        </select>
        <p class="text-[11px] mt-1 text-blue-800/80">
          Permite segregar la cartera de este concepto (ej. 13050501 Ordinaria, 13050502 Extraordinaria, 13050503 Intereses de Mora) para emitir balances de comprobación y reportes financieros discriminados.
        </p>
      </div>

      <div class="form-group col-span-2 p-3 bg-emerald-50/40 rounded-xl border border-emerald-200">
        <label class="form-label font-bold text-xs text-emerald-900 mb-1">
          <i class="fas fa-hand-holding-usd text-emerald-600 mr-1.5"></i>Cuenta Contable de Ingreso (Clase 4 — Opcional)
        </label>
        <select id="pc-account" class="form-input font-mono text-xs">
          <option value="">— Usar cuenta de ingreso por defecto —</option>
          ${incomeAccounts.map(a =>
            `<option value="${esc(a.id)}" ${concept?.account_id === a.id ? 'selected' : ''}>
              ${esc(a.code)} — ${esc(a.name)}
            </option>`).join('')}
        </select>
        <p class="text-[11px] mt-1 text-emerald-800/80">
          Cuenta donde se causará el crédito de ingresos de este concepto (ej. 413505 Cuotas ordinarias, 413510 Cuotas extraordinarias, 421005 Intereses de mora).
        </p>
      </div>

      <div class="form-group col-span-2">
        <label class="form-label">Descripción</label>
        <input id="pc-desc" class="form-input" value="${esc(concept?.description || '')}" placeholder="Descripción explicativa del concepto">
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pc-save-btn"><i class="fas fa-save mr-1"></i>Guardar Concepto</button>`
  );

  setTimeout(() => {
    document.getElementById('pc-save-btn')?.addEventListener('click', async () => {
      const code      = (document.getElementById('pc-code')?.value   || '').trim().toUpperCase();
      const name      = (document.getElementById('pc-name')?.value   || '').trim();
      const amountVal = (document.getElementById('pc-amount')?.value || '').trim();
      const amount    = amountVal === '' ? 0 : (parseFloat(amountVal) || 0);
      if (!code || !name) { showToast('Código y nombre son obligatorios.', 'warning'); return; }
      if (isNaN(amount) || amount < 0) { showToast('El valor base no puede ser negativo.', 'warning'); return; }
      const btn = document.getElementById('pc-save-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }
      try {
        const accountVal = (document.getElementById('pc-account')?.value || '').trim();
        const cxcAccountVal = (document.getElementById('pc-cxc-account')?.value || '').trim();
        const data: any = {
          code, name, amount,
          applies_coef: document.getElementById('pc-coef')?.value === 'true',
          is_variable:  amount === 0 || code === 'MORA',
          description:  (document.getElementById('pc-desc')?.value || '').trim(),
          account_id:   accountVal || '',
          cxc_account_id: cxcAccountVal || '',
          active:       true,
        };
        if (concept) {
          await pb.update('ph_billing_concepts', concept.id, data);
          showToast('Concepto actualizado.', 'success');
        } else {
          await pb.create('ph_billing_concepts', data);
          showToast('Concepto creado.', 'success');
        }
        closeModal();
        renderPhConfig(container);
      } catch (err: any) {
        showToast(err.message || 'Error.', 'error');
        if (btn) { btn.disabled = false; btn.textContent = 'Guardar Concepto'; }
      }
    }, { once: true });
  }, 50);
}

// ══════════════════════════════════════════════════════════════════════════════
// ══════════════════════════════════════════════════════════════════════════════
// AÑADIR CONCEPTOS INDIVIDUALES A UNA FACTURA EN BORRADOR
// ══════════════════════════════════════════════════════════════════════════════
async function openPhAddIndividualLinesModal(invoiceId) {
  let inv = null;
  let concepts = [];
  try {
    [inv, concepts] = await Promise.all([
      pb.get('ph_invoices', invoiceId, { expand: 'property_id' }),
      API.getPhIndividualCharges({ filter: '' }),
    ]);
    concepts = (concepts?.items || []).filter(c => c?.active !== false);
  } catch (err) { showToast('Error al cargar datos.', 'error'); return; }

  if (!concepts.length) {
    showToast('No hay conceptos individuales activos. Crea al menos uno en Configuración.', 'warning');
    return;
  }

  const prop = inv.expand?.property_id;
  const propLabel = prop ? `${esc(prop.name || prop.code || '')}` : esc(inv.property_id);
  const sortedConcepts = concepts.slice().sort((a, b) => {
    const an = String(a?.name || a?.description || '').toLowerCase();
    const bn = String(b?.name || b?.description || '').toLowerCase();
    return an.localeCompare(bn);
  });

  openModal(
    `Añadir conceptos individuales — ${propLabel}`,
    `<div class="space-y-3">
      <p class="text-sm" style="color:#6B7280">
        Selecciona los conceptos a añadir y ajusta el valor si es necesario.
        Solo se puede modificar facturas en estado <strong>Borrador</strong>.
      </p>
      <div class="space-y-2" id="ph-add-ind-list">
        ${sortedConcepts.map((con, i) => {
          const effectiveAccCode = getIndividualConceptAccountCode(con);
          return `
          <div class="flex items-center gap-3 p-3 rounded-lg" style="background:#F8FAFF;border:1px solid #E5E7EB">
            <input type="checkbox" class="ph-add-ind-check" id="pic-chk-${i}"
              data-idx="${i}" data-name="${esc(con.name || con.description || '')}"
              data-code="${esc(con.code || 'GEN')}"
              data-account="${esc(effectiveAccCode || '')}" style="width:18px;height:18px;cursor:pointer">
            <label for="pic-chk-${i}" class="flex-1 cursor-pointer">
              <p class="font-medium text-sm" style="color:#0D2137"><span class="badge badge-gray mr-2">${esc(con.code || 'GEN')}</span>${esc(con.name || con.description || '—')}</p>
              ${con.description ? `<p class="text-xs" style="color:#9CA3AF">${esc(con.description)}</p>` : ''}
            </label>
            <input type="number" class="form-input ph-add-ind-amount" data-idx="${i}"
              min="0" step="1" style="max-width:130px;text-align:right"
              value="${esc(con.amount || '')}" placeholder="Valor">
          </div>`;
        }).join('')}
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-add-ind-confirm-btn">
       <i class="fas fa-plus-circle mr-1"></i>Añadir a factura
     </button>`
  );

  setTimeout(() => {
    document.getElementById('ph-add-ind-confirm-btn')?.addEventListener('click', async () => {
      const selected = [];
      document.querySelectorAll('.ph-add-ind-check:checked').forEach(chk => {
        const idx = chk.dataset.idx;
        const amountEl = document.querySelector(`.ph-add-ind-amount[data-idx="${idx}"]`);
        const amount = parseFloat(amountEl?.value || 0) || 0;
        if (amount <= 0) return; // skip conceptos sin valor
        selected.push({
          description: `[${chk.dataset.code || 'GEN'}] ${chk.dataset.name}`,
          amount,
          account_code: chk.dataset.account || '',
        });
      });
      if (!selected.length) {
        showToast('Selecciona al menos un concepto con valor mayor a 0.', 'warning');
        return;
      }
      const btn = document.getElementById('ph-add-ind-confirm-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }
      try {
        const newTotal = await API.addPhIndividualLinesToInvoice(invoiceId, selected);
        showToast(`${selected.length} concepto(s) añadido(s). Nuevo total: ${fmt(newTotal)}`, 'success');
        closeModal();
        // Actualizar celda de total en la fila
        const row = document.querySelector(`tr[data-id="${CSS.escape(invoiceId)}"]`);
        if (row) {
          row.querySelector('td:nth-child(5)').textContent = fmt(newTotal);
        }
      } catch (err) {
        showToast(err.message || 'Error al añadir conceptos.', 'error');
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-plus-circle mr-1"></i>Añadir a factura'; }
      }
    }, { once: true });
  }, 50);
}

// ══════════════════════════════════════════════════════════════════════════════
// CONCEPTOS INDIVIDUALES (manuales, seleccionables por unidad al liquidar)
// ══════════════════════════════════════════════════════════════════════════════
async function openPhIndividualConceptModal(conceptId, container, accountsPreloaded) {
  let concept  = null;
  let accounts = accountsPreloaded || [];
  let properties = [];
  try {
    if (conceptId) concept = await pb.get('ph_individual_charges', conceptId);
    if (!accounts.length) accounts = await API.getAccounts(true);
    properties = await API.getPhProperties(true);
  } catch (err) { showToast('Error al cargar datos.', 'error'); return; }

  const conceptAccCode = getIndividualConceptAccountCode(concept);
  openModal(
    concept ? 'Editar Concepto Individual' : 'Nuevo Concepto Individual',
    `<div class="grid grid-cols-2 gap-4">
      <div class="form-group">
        <label class="form-label">Código <span class="text-red-500">*</span></label>
        <input id="pic-code" class="form-input" value="${esc(concept?.code || '')}"
          placeholder="Ej: MUL, PAR">
      </div>
      <div class="form-group">
        <label class="form-label">Nombre <span class="text-red-500">*</span></label>
        <input id="pic-name" class="form-input" value="${esc(concept?.name || concept?.description || '')}"
          placeholder="Ej: Sanción de convivencia, Parqueadero extra">
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Descripción</label>
        <input id="pic-desc" class="form-input" value="${esc(concept?.description || '')}"
          placeholder="Descripción adicional del concepto">
      </div>
      <div class="form-group">
        <label class="form-label">Valor de referencia</label>
        <input id="pic-amount" type="number" min="0" step="1" class="form-input"
          value="${esc(concept?.amount || '')}" placeholder="0 (ajustable al aplicar)">
        <p class="text-xs mt-1" style="color:#6B7280">Opcional. Se puede modificar al añadir a cada factura.</p>
      </div>
      <div class="form-group">
        <label class="form-label">Estado</label>
        <select id="pic-active" class="form-input">
          <option value="true"  ${concept?.active !== false ? 'selected' : ''}>Activo</option>
          <option value="false" ${concept?.active === false ? 'selected' : ''}>Inactivo</option>
        </select>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Cuenta de Ingreso (opcional)</label>
        <select id="pic-account" class="form-input font-mono">
          <option value="">— Usar cuenta por defecto de la configuración —</option>
          ${accounts.filter(a => String(a.code||'').startsWith('4')).map(a =>
            `<option value="${esc(a.code)}" ${conceptAccCode === a.code ? 'selected' : ''}>
              ${esc(a.code)} — ${esc(a.name)}
            </option>`).join('')}
        </select>
        <p class="text-xs mt-1" style="color:#6B7280">Cuenta clase 4. Si no seleccionas, se usa la cuenta de ingreso por defecto al contabilizar.</p>
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pic-save-btn"><i class="fas fa-save mr-1"></i>${concept ? 'Actualizar' : 'Crear'}</button>`
  );

  setTimeout(() => {
    document.getElementById('pic-save-btn')?.addEventListener('click', async () => {
      const code   = (document.getElementById('pic-code')?.value || '').trim().toUpperCase();
      const name   = (document.getElementById('pic-name')?.value || '').trim();
      const desc   = (document.getElementById('pic-desc')?.value || '').trim();
      const amount = parseFloat(document.getElementById('pic-amount')?.value || 0) || 0;
      const active = document.getElementById('pic-active')?.value !== 'false';
      const accCode = (document.getElementById('pic-account')?.value || '').trim();
      if (!name || !code) { showToast('El código y el nombre son obligatorios.', 'warning'); return; }
      const btn = document.getElementById('pic-save-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }
      try {
        const fallbackPropertyId = concept?.property_id || properties?.[0]?.id || '';
        const data: Record<string, any> = {
          // Esquema nuevo
          code: code || 'GEN',
          name,
          description: desc || name,
          amount: amount || 0,
          active,
          account_code: accCode || '',
          // Compatibilidad con esquema legado (evita 400 si aún no aplicó migración)
          period: concept?.period || currentPeriod(),
          notes: upsertIndividualConceptAccInNotes(concept?.notes || '', accCode),
        };
        if (fallbackPropertyId) {
          data.property_id = fallbackPropertyId;
        }
        if (concept) {
          await pb.update('ph_individual_charges', concept.id, data);
          showToast('Concepto actualizado.', 'success');
        } else {
          await pb.create('ph_individual_charges', data);
          showToast('Concepto creado. Disponible para añadir a facturas en borrador.', 'success');
        }
        closeModal();
        renderPhConfig(container);
      } catch (err) {
        showToast(err.message || 'Error al guardar. Si persiste, reinicia el servidor para aplicar la migración.', 'error');
        if (btn) { btn.disabled = false; btn.textContent = concept ? 'Actualizar' : 'Crear'; }
      }
    }, { once: true });
  }, 50);
}

async function renderPhFacturacionPage(c) {
  c.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-file-invoice-dollar mr-2" style="color:#7C3AED"></i>Facturación PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Gestión y generación de facturas mensuales por unidad.</p>
      </div>
    </div>
    <div id="ph-facturacion-inner"></div>`;
  renderPhFacturacion(c.querySelector('#ph-facturacion-inner'));
}

async function renderPhCarteraPage(c) {
  c.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-wallet mr-2" style="color:#7C3AED"></i>Cartera PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Control de cartera, saldos por concepto y edades.</p>
      </div>
    </div>
    <div id="ph-cartera-inner"></div>`;
  renderPhCartera(c.querySelector('#ph-cartera-inner'));
}

async function renderPhPresupuestoPage(c) {
  c.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-sack-dollar mr-2" style="color:#059669"></i>Presupuesto PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Presupuesto anual y comparación de ejecución.</p>
      </div>
    </div>
    <div id="ph-presupuesto-inner"></div>`;
  renderPhPresupuesto(c.querySelector('#ph-presupuesto-inner'));
}

async function renderPhUnidadesPage(c) {
  c.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-building mr-2" style="color:#7C3AED"></i>Unidades PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Administración de unidades habitacionales y coeficientes.</p>
      </div>
    </div>
    <div id="ph-unidades-inner"></div>`;
  renderPhUnidades(c.querySelector('#ph-unidades-inner'));
}

async function renderPhReservasPage(c) {
  c.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-calendar-days mr-2" style="color:#7C3AED"></i>Reservas PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Reservación de zonas comunes y control de depósitos.</p>
      </div>
    </div>
    <div id="ph-reservas-inner"></div>`;
  renderPhReservas(c.querySelector('#ph-reservas-inner'));
}

async function renderPhPqrsPage(c) {
  c.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-comments mr-2" style="color:#059669"></i>PQRs PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Peticiones, Quejas, Reclamos y Sugerencias de copropietarios.</p>
      </div>
    </div>
    <div id="ph-pqrs-inner"></div>`;
  renderPhPqrs(c.querySelector('#ph-pqrs-inner'));
}

// ══════════════════════════════════════════════════════════════════════════════
// TAB: VOTACIONES PH (LEY 675 DE 2001 — ASAMBLEAS Y CONSULTAS MÓVILES)
// ══════════════════════════════════════════════════════════════════════════════
const PH_ASM_STATUS = {
  scheduled:    { label: 'Programada',        badge: 'badge-gray'   },
  checkin_open: { label: 'Registro Abierto',  badge: 'badge-blue'   },
  in_session:   { label: 'En Sesión',         badge: 'badge-green'  },
  closed:       { label: 'Cerrada',           badge: 'badge-red'    },
};

async function renderPhVotacionesPage(c) {
  c.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-check-to-slot mr-2" style="color:#1B4332"></i>Votaciones PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Asambleas con quórum por coeficiente (Ley 675), poderes digitales y consultas móviles.</p>
      </div>
    </div>
    <div id="ph-votaciones-inner"></div>`;
  renderPhVotaciones(c.querySelector('#ph-votaciones-inner'));
}

async function renderPhVotaciones(c, selectedAsmId = null) {
  c.innerHTML = `<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando asambleas y votaciones...</div>`;
  try {
    const asmRes = await API.getPhAssemblies({ perPage: 50 });
    const assemblies = asmRes.items || [];
    const activeAsm = (selectedAsmId && assemblies.find(a => a.id === selectedAsmId)) || assemblies[0] || null;

    let summary: any = null;
    let proxies: any[] = [];
    let attendees: any[] = [];
    if (activeAsm) {
      [summary, proxies, attendees] = await Promise.all([
        API.getPhAssemblySummary(activeAsm.id).catch(() => null),
        API.getPhProxies(activeAsm.id).catch(() => []),
        API.getPhAssemblyAttendees(activeAsm.id).catch(() => []),
      ]);
    }

    const q = summary?.quorum || { presentUnits: 0, totalUnits: 0, presentCoef: 0, totalCoef: 100, quorumPct: 0, quorumReached: false };
    const polls = summary?.polls || [];

    c.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-4 space-y-4">
          <div class="bg-white rounded-2xl border p-4" style="border-color:#E5E7EB;background:#FBF9F5">
            <div class="flex items-center justify-between mb-3">
              <span class="font-bold text-sm" style="color:#0D2137">Asambleas y Consultas</span>
              <button class="btn btn-primary btn-sm" id="ph-asm-add-btn" style="background:#1B4332;border-color:#1B4332">
                <i class="fas fa-plus mr-1"></i>Nueva
              </button>
            </div>
            ${!assemblies.length ? `<p class="text-sm py-6 text-center" style="color:#6B7280">No hay asambleas ni consultas creadas.</p>` : `
              <div class="space-y-2">
                ${assemblies.map(a => {
                  const st = PH_ASM_STATUS[a.status] || PH_ASM_STATUS.scheduled;
                  const isSel = activeAsm && a.id === activeAsm.id;
                  return `
                    <div class="p-3 rounded-xl border cursor-pointer ph-asm-select ${isSel ? 'ring-2' : ''}" data-id="${esc(a.id)}"
                      style="background:${isSel ? '#FFFFFF' : '#F7F9F8'};border-color:${isSel ? '#1B4332' : '#E5E7EB'}">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-mono text-xs font-bold" style="color:#1B4332">${esc(a.code)}</span>
                        <span class="badge ${st.badge}">${st.label}</span>
                      </div>
                      <p class="font-semibold text-sm mt-1" style="color:#0D2137">${esc(a.title)}</p>
                      <p class="text-xs mt-0.5" style="color:#6B7280">${esc(a.assembly_type)} · ${esc(a.scheduled_at)}</p>
                    </div>`;
                }).join('')}
              </div>`}
          </div>
        </div>

        <div class="lg:col-span-8 space-y-4">
          ${!activeAsm ? `
            <div class="bg-white rounded-2xl border p-8 text-center" style="border-color:#E5E7EB">
              <i class="fas fa-check-to-slot text-3xl mb-2" style="color:#9CA3AF"></i>
              <p class="font-semibold" style="color:#0D2137">Crea tu primera Asamblea o Consulta Móvil</p>
              <p class="text-sm mt-1" style="color:#6B7280">Los copropietarios podrán registrar asistencia, poderes y votar desde la app móvil.</p>
            </div>` : `
            <div class="bg-white rounded-2xl border p-5" style="border-color:#E5E7EB">
              <div class="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-mono text-xs px-2 py-0.5 rounded font-bold" style="background:#E8F3EE;color:#1B4332">${esc(activeAsm.code)}</span>
                    <span class="badge ${(PH_ASM_STATUS[activeAsm.status] || PH_ASM_STATUS.scheduled).badge}">${(PH_ASM_STATUS[activeAsm.status] || PH_ASM_STATUS.scheduled).label}</span>
                  </div>
                  <h4 class="text-base font-bold mt-1" style="color:#0D2137">${esc(activeAsm.title)}</h4>
                  <p class="text-xs" style="color:#6B7280">Convocatoria ${activeAsm.convocation_num || 1} · Morosos habilitados según Ley 675 (Sentencia C-318/02)</p>
                </div>
                <div class="flex gap-1.5 flex-wrap">
                  <select id="ph-asm-status-sel" class="form-input text-xs" style="max-width:155px">
                    ${Object.entries(PH_ASM_STATUS).map(([k, v]) => `<option value="${k}" ${activeAsm.status === k ? 'selected' : ''}>${v.label}</option>`).join('')}
                  </select>
                  <button class="btn btn-outline btn-sm" id="ph-asm-refresh-btn" title="Actualizar escrutinio"><i class="fas fa-rotate"></i></button>
                  <button class="btn btn-outline btn-sm" id="ph-asm-checkin-btn"><i class="fas fa-user-check mr-1"></i>Check-in</button>
                  <button class="btn btn-outline btn-sm" id="ph-asm-publish-btn" title="Publicar resultado en Biblioteca Documental de la App"><i class="fas fa-bullhorn mr-1"></i>Publicar Resultado</button>
                  <button class="btn btn-primary btn-sm" id="ph-poll-add-btn" style="background:#C85A32;border-color:#C85A32"><i class="fas fa-plus mr-1"></i>Pregunta</button>
                </div>
              </div>

              <div class="p-3 rounded-xl border mb-4" style="background:#FBF9F5;border-color:#E5E7EB">
                <div class="flex justify-between text-xs font-semibold mb-1.5">
                  <span style="color:#0D2137">Quórum en vivo: ${q.presentUnits}/${q.totalUnits} unidades (${q.presentCoef}% de ${q.totalCoef}%)</span>
                  <span style="color:${q.quorumReached ? '#059669' : '#D97706'}">${q.quorumReached ? 'Quórum alcanzado' : `Requiere ${activeAsm.quorum_required_pct || 0}%`}</span>
                </div>
                <div class="w-full h-2.5 rounded-full overflow-hidden" style="background:#E5E7EB">
                  <div class="h-full rounded-full" style="width:${Math.min(100, q.quorumPct)}%;background:${q.quorumReached ? '#1B4332' : '#D97706'}"></div>
                </div>
              </div>

              <div class="space-y-3">
                <h5 class="font-bold text-sm" style="color:#0D2137">Proposiciones / Votaciones (${polls.length})</h5>
                ${!polls.length ? `<p class="text-xs py-4 text-center" style="color:#9CA3AF">Aún no hay preguntas en esta sesión.</p>` : polls.map(p => `
                  <div class="p-3.5 rounded-xl border" style="border-color:#E5E7EB">
                    <div class="flex items-center justify-between gap-2 mb-2">
                      <div>
                        <span class="badge ${p.status === 'open' ? 'badge-green' : p.status === 'closed' ? 'badge-red' : 'badge-gray'} mr-1.5">${p.status === 'open' ? 'Abierta' : p.status === 'closed' ? 'Cerrada' : 'Borrador'}</span>
                        <span class="font-semibold text-sm" style="color:#0D2137">${esc(p.title)}</span>
                        <span class="text-xs ml-1.5" style="color:#6B7280">(${esc(p.majority_type)} · ${p.totalVotes} votos)</span>
                      </div>
                      <div class="flex gap-1">
                        ${p.status !== 'open' ? `<button class="btn btn-outline btn-sm ph-poll-status" data-id="${esc(p.id)}" data-status="open">Abrir</button>` : ''}
                        ${p.status === 'open' ? `<button class="btn btn-outline btn-sm ph-poll-status" data-id="${esc(p.id)}" data-status="closed">Cerrar</button>` : ''}
                      </div>
                    </div>
                    <div class="space-y-1.5">
                      ${(p.breakdown || []).map(b => `
                        <div class="text-xs">
                          <div class="flex justify-between mb-0.5">
                            <span>${esc(b.option)}</span>
                            <span class="font-mono">${b.votesCount} votos · ${b.coefSum}% (${b.pctOfPresent}% pres. / ${b.pctOfTotal}% total)</span>
                          </div>
                          <div class="w-full h-1.5 rounded-full overflow-hidden" style="background:#F3F4F6">
                            <div class="h-full rounded-full" style="width:${Math.min(100, b.pctOfPresent)}%;background:#1B4332"></div>
                          </div>
                        </div>`).join('')}
                    </div>
                  </div>`).join('')}
              </div>

              <div class="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-2 gap-4" style="border-color:#E5E7EB">
                <div>
                  <h5 class="font-bold text-xs uppercase tracking-wider mb-2" style="color:#6B7280">Poderes registrados (${proxies.length})</h5>
                  <div class="space-y-1.5 max-h-40 overflow-y-auto">
                    ${!proxies.length ? `<p class="text-xs" style="color:#9CA3AF">Sin poderes.</p>` : proxies.map(pr => `
                      <div class="flex items-center justify-between p-2 rounded-lg border text-xs" style="border-color:#E5E7EB">
                        <div>
                          <span class="font-semibold">${esc(pr.expand?.property_id?.code || pr.property_id)}</span> → ${esc(pr.proxy_holder_name)} (${esc(pr.proxy_holder_doc)})
                        </div>
                        <div class="flex gap-1 items-center">
                          <span class="badge ${pr.status === 'approved' ? 'badge-green' : pr.status === 'rejected' ? 'badge-red' : 'badge-orange'}">${esc((window as any).translateStatus ? (window as any).translateStatus(pr.status) : pr.status)}</span>
                          ${pr.status === 'pending' ? `
                            <button class="btn btn-outline btn-sm ph-proxy-act" data-id="${esc(pr.id)}" data-status="approved" title="Aprobar"><i class="fas fa-check text-green-600"></i></button>
                            <button class="btn btn-outline btn-sm ph-proxy-act" data-id="${esc(pr.id)}" data-status="rejected" title="Rechazar"><i class="fas fa-xmark text-red-600"></i></button>` : ''}
                        </div>
                      </div>`).join('')}
                  </div>
                </div>
                <div>
                  <h5 class="font-bold text-xs uppercase tracking-wider mb-2" style="color:#6B7280">Unidades en Quórum (${attendees.length})</h5>
                  <div class="space-y-1 max-h-40 overflow-y-auto text-xs">
                    ${!attendees.length ? `<p class="text-xs" style="color:#9CA3AF">Sin check-in registrado.</p>` : attendees.map(at => `
                      <div class="flex justify-between p-1.5 rounded border" style="border-color:#F3F4F6">
                        <span class="font-medium">${esc(at.expand?.property_id?.name || at.expand?.property_id?.code || at.property_id)}</span>
                        <span class="font-mono" style="color:#1B4332">${at.coef_snapshot}%</span>
                      </div>`).join('')}
                  </div>
                </div>
              </div>
            </div>`}
        </div>
      </div>`;

    c.querySelectorAll('.ph-asm-select').forEach(el => {
      el.addEventListener('click', () => renderPhVotaciones(c, (el as HTMLElement).dataset.id));
    });
    document.getElementById('ph-asm-add-btn')?.addEventListener('click', () => openPhAssemblyModal(c));
    document.getElementById('ph-asm-refresh-btn')?.addEventListener('click', () => renderPhVotaciones(c, activeAsm?.id));
    document.getElementById('ph-asm-status-sel')?.addEventListener('change', async (e) => {
      const st = (e.target as HTMLSelectElement).value;
      try {
        await pb.update('ph_assemblies', activeAsm.id, { status: st });
        showToast('Estado de asamblea actualizado.', 'success');
        renderPhVotaciones(c, activeAsm.id);
      } catch (err) { showToast(err.message || 'Error al actualizar estado.', 'error'); }
    });
    document.getElementById('ph-poll-add-btn')?.addEventListener('click', () => openPhPollModal(activeAsm.id, c));
    document.getElementById('ph-asm-checkin-btn')?.addEventListener('click', () => openPhCheckinModal(activeAsm.id, c));
    document.getElementById('ph-asm-publish-btn')?.addEventListener('click', () => publishPhAssemblyResultToApp(activeAsm, summary));
    c.querySelectorAll('.ph-poll-status').forEach(btn => {
      btn.addEventListener('click', async () => {
        const b = btn as HTMLElement;
        try {
          await pb.update('ph_polls', b.dataset.id, { status: b.dataset.status });
          showToast(`Votación ${b.dataset.status === 'open' ? 'abierta' : 'cerrada'}.`, 'success');
          renderPhVotaciones(c, activeAsm.id);
        } catch (err) { showToast(err.message || 'Error.', 'error'); }
      });
    });
    c.querySelectorAll('.ph-proxy-act').forEach(btn => {
      btn.addEventListener('click', async () => {
        const b = btn as HTMLElement;
        try {
          await pb.update('ph_proxies', b.dataset.id, { status: b.dataset.status });
          showToast('Poder actualizado.', 'success');
          renderPhVotaciones(c, activeAsm.id);
        } catch (err) { showToast(err.message || 'Error.', 'error'); }
      });
    });

    // Suscripción SSE en tiempo real para actualizar quórum y escrutinio en vivo
    if (activeAsm && typeof (pb as any).subscribe === 'function') {
      const rtRefresh = debounce(() => {
        if (document.body.contains(c) && document.getElementById('ph-asm-refresh-btn')) {
          renderPhVotaciones(c, activeAsm.id);
        }
      }, 1000);
      try {
        (pb as any).subscribe('ph_votes', '*', rtRefresh);
        (pb as any).subscribe('ph_assembly_attendees', '*', rtRefresh);
      } catch (_) {}
    }
  } catch (err) {
    c.innerHTML = `<div class="p-6 text-center" style="color:#EF4444">${esc(err.message)}</div>`;
  }
}

function openPhAssemblyModal(container) {
  const today = (window as any).todayStr();
  openModal(
    'Nueva Asamblea / Consulta Móvil',
    `<div class="grid grid-cols-2 gap-4">
      <div class="form-group">
        <label class="form-label">Código <span class="text-red-500">*</span></label>
        <input id="pa-asm-code" class="form-input" placeholder="Ej: ASM-2026-01">
      </div>
      <div class="form-group">
        <label class="form-label">Tipo</label>
        <select id="pa-asm-type" class="form-input">
          <option value="ORDINARIA">Asamblea Ordinaria (Ley 675)</option>
          <option value="EXTRAORDINARIA">Asamblea Extraordinaria</option>
          <option value="CONSULTA_MOVIL">Consulta Móvil Asincrónica</option>
        </select>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Título <span class="text-red-500">*</span></label>
        <input id="pa-asm-title" class="form-input" placeholder="Ej: Asamblea General Ordinaria 2026">
      </div>
      <div class="form-group">
        <label class="form-label">Fecha y hora</label>
        <input id="pa-asm-date" type="datetime-local" class="form-input" value="${today}T18:00">
      </div>
      <div class="form-group">
        <label class="form-label">Convocatoria / Quórum (%)</label>
        <div class="flex gap-2">
          <select id="pa-asm-conv" class="form-input" style="max-width:90px">
            <option value="1">1ra</option>
            <option value="2">2da</option>
          </select>
          <input id="pa-asm-quorum" type="number" step="0.01" class="form-input" value="50.01">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Máx. poderes por persona</label>
        <input id="pa-asm-maxp" type="number" min="0" class="form-input" value="2">
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pa-asm-save">Crear Asamblea</button>`
  );
  setTimeout(() => {
    document.getElementById('pa-asm-save')?.addEventListener('click', async () => {
      const code = (document.getElementById('pa-asm-code') as HTMLInputElement)?.value.trim().toUpperCase();
      const title = (document.getElementById('pa-asm-title') as HTMLInputElement)?.value.trim();
      if (!code || !title) { showToast('Código y título son obligatorios.', 'warning'); return; }
      try {
        const created = await pb.create('ph_assemblies', {
          code, title,
          assembly_type: (document.getElementById('pa-asm-type') as HTMLSelectElement)?.value || 'ORDINARIA',
          status: 'scheduled',
          convocation_num: parseInt((document.getElementById('pa-asm-conv') as HTMLSelectElement)?.value || '1', 10),
          scheduled_at: (document.getElementById('pa-asm-date') as HTMLInputElement)?.value || today,
          quorum_required_pct: parseFloat((document.getElementById('pa-asm-quorum') as HTMLInputElement)?.value || '50.01') || 0,
          max_proxies_per_user: parseInt((document.getElementById('pa-asm-maxp') as HTMLInputElement)?.value || '2', 10) || 0,
          allow_delinquent_in_poll: true,
        });
        showToast('Asamblea creada.', 'success');
        closeModal();
        renderPhVotaciones(container, created.id);
      } catch (err) { showToast(err.message || 'Error al crear asamblea.', 'error'); }
    }, { once: true });
  }, 50);
}

function openPhPollModal(assemblyId, container) {
  openModal(
    'Nueva Proposición / Pregunta',
    `<div class="space-y-3">
      <div class="form-group">
        <label class="form-label">Pregunta o Proposición <span class="text-red-500">*</span></label>
        <input id="pp-title" class="form-input" placeholder="Ej: ¿Aprueba el presupuesto de gastos 2027?">
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label">Tipo de Mayoría</label>
          <select id="pp-maj" class="form-input">
            <option value="SIMPLE_COEF">Mayoría Simple por Coeficiente</option>
            <option value="QUALIFIED_70_COEF">Mayoría Calificada 70% (Art. 46)</option>
            <option value="UNIT_COUNT">Encuesta (1 voto por unidad)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Modalidad</label>
          <select id="pp-mode" class="form-input">
            <option value="NOMINAL">Nominal</option>
            <option value="SECRET">Secreta</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Opciones (una por línea)</label>
        <textarea id="pp-opts" class="form-input" rows="3">A favor\nEn contra\nAbstención</textarea>
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pp-save">Crear Pregunta</button>`
  );
  setTimeout(() => {
    document.getElementById('pp-save')?.addEventListener('click', async () => {
      const title = (document.getElementById('pp-title') as HTMLInputElement)?.value.trim();
      const opts = ((document.getElementById('pp-opts') as HTMLTextAreaElement)?.value || '').split('\n').map(s => s.trim()).filter(Boolean);
      if (!title || opts.length < 2) { showToast('Ingresa la pregunta y al menos 2 opciones.', 'warning'); return; }
      try {
        await pb.create('ph_polls', {
          assembly_id: assemblyId,
          title,
          majority_type: (document.getElementById('pp-maj') as HTMLSelectElement)?.value || 'SIMPLE_COEF',
          vote_mode: (document.getElementById('pp-mode') as HTMLSelectElement)?.value || 'NOMINAL',
          options: opts,
          status: 'draft',
        });
        showToast('Pregunta agregada.', 'success');
        closeModal();
        renderPhVotaciones(container, assemblyId);
      } catch (err) { showToast(err.message || 'Error al crear pregunta.', 'error'); }
    }, { once: true });
  }, 50);
}

async function openPhCheckinModal(assemblyId, container) {
  let props = [];
  try { props = await API.getPhProperties(true); } catch (_) {}
  openModal(
    'Registrar Check-in de Unidad',
    `<div class="form-group">
      <label class="form-label">Unidad <span class="text-red-500">*</span></label>
      <select id="pc-prop" class="form-input">
        <option value="">Seleccionar unidad...</option>
        ${props.map(p => `<option value="${esc(p.id)}">${esc(p.name)} (${esc(p.code)}) — ${p.coef_participacion || 0}%</option>`).join('')}
      </select>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pc-save">Registrar Asistencia</button>`
  );
  setTimeout(() => {
    document.getElementById('pc-save')?.addEventListener('click', async () => {
      const propId = (document.getElementById('pc-prop') as HTMLSelectElement)?.value;
      if (!propId) { showToast('Selecciona una unidad.', 'warning'); return; }
      try {
        await pb.create('ph_assembly_attendees', {
          assembly_id: assemblyId,
          property_id: propId,
          coef_snapshot: 0,
          checkin_at: (window as any).nowStr(),
        });
        showToast('Asistencia registrada en quórum.', 'success');
        closeModal();
        renderPhVotaciones(container, assemblyId);
      } catch (err) { showToast(err.message || 'No se pudo registrar asistencia.', 'error'); }
    }, { once: true });
  }, 50);
}

// ══════════════════════════════════════════════════════════════════════════════
// TAB: GESTIÓN DOCUMENTAL Y CARTELERA DIGITAL PH (WEB -> APP MÓVIL)
// ══════════════════════════════════════════════════════════════════════════════
const PH_ANN_CATEGORIES = [
  { value: 'ANUNCIO',   label: 'Anuncio General', badge: 'badge-blue'   },
  { value: 'AVISO',     label: 'Aviso Operativo', badge: 'badge-orange' },
  { value: 'SOLICITUD', label: 'Solicitud',       badge: 'badge-gray'   },
  { value: 'URGENTE',   label: 'Urgente',         badge: 'badge-red'    },
];
const PH_DOC_CATEGORIES = [
  { value: 'ACTA_ASAMBLEA',      label: 'Acta de Asamblea'       },
  { value: 'ESTADO_FINANCIERO',  label: 'Estado Financiero'      },
  { value: 'PRESUPUESTO',        label: 'Presupuesto Anual'      },
  { value: 'REGLAMENTO',         label: 'Reglamento / Manual'    },
  { value: 'RESULTADO_VOTACION', label: 'Resultado de Votación'  },
  { value: 'OTRO',               label: 'Otro Documento'         },
];

async function renderPhDocumentosPage(c) {
  c.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-folder-open mr-2" style="color:#1B4332"></i>Gestión Documental y Cartelera PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Publicación de anuncios, avisos, actas, estados financieros y resultados hacia la app móvil de copropietarios.</p>
      </div>
    </div>
    <div id="ph-documentos-inner"></div>`;
  renderPhDocumentos(c.querySelector('#ph-documentos-inner'));
}

async function renderPhDocumentos(c, subTab: 'announcements' | 'documents' = 'announcements') {
  c.innerHTML = `
    <div class="flex gap-2 mb-5">
      <button class="btn btn-outline ${subTab === 'announcements' ? 'btn-primary active' : ''}" id="ph-doc-tab-ann">
        <i class="fas fa-bullhorn mr-1.5"></i>Cartelera y Comunicados
      </button>
      <button class="btn btn-outline ${subTab === 'documents' ? 'btn-primary active' : ''}" id="ph-doc-tab-lib">
        <i class="fas fa-book mr-1.5"></i>Biblioteca Documental (Actas / EEFF)
      </button>
    </div>
    <div id="ph-docs-subcontent"></div>`;

  const sub = c.querySelector('#ph-docs-subcontent');
  c.querySelector('#ph-doc-tab-ann')?.addEventListener('click', () => renderPhDocumentos(c, 'announcements'));
  c.querySelector('#ph-doc-tab-lib')?.addEventListener('click', () => renderPhDocumentos(c, 'documents'));

  if (subTab === 'announcements') await _renderPhAnnouncements(sub, c);
  else await _renderPhDocuments(sub, c);
}

async function _renderPhAnnouncements(sub, rootContainer) {
  sub.innerHTML = `<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando cartelera...</div>`;
  try {
    const res = await API.getPhAnnouncements({ perPage: 100 });
    const items = res.items || [];
    const publishedCount = items.filter((i: any) => i.status === 'published').length;
    const pinnedCount = items.filter((i: any) => i.is_pinned && i.status === 'published').length;
    const draftCount = items.filter((i: any) => i.status === 'draft').length;

    sub.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5">
        <div class="lg:col-span-7 rounded-2xl border p-4 flex items-center justify-between" style="border-color:#E5E7EB;background:#FBF9F5">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider" style="color:#6B7280">Cartelera Móvil de Copropietarios</p>
            <p class="text-2xl font-extrabold mt-1" style="color:#1B4332">${publishedCount} <span class="text-sm font-medium" style="color:#6B7280">publicados</span></p>
            <p class="text-xs mt-1" style="color:#6B7280">${pinnedCount} fijados en cabecera · ${draftCount} borradores</p>
          </div>
          <button class="btn btn-primary" id="ph-ann-add-btn" style="background:#1B4332;border-color:#1B4332">
            <i class="fas fa-plus mr-1"></i>Nuevo Comunicado
          </button>
        </div>
        <div class="lg:col-span-5 grid grid-cols-2 gap-3">
          ${phKpi('Fijados', pinnedCount, 'fas fa-thumbtack', '#C85A32', '#FDF0EB')}
          ${phKpi('Borradores', draftCount, 'fas fa-file-pen', '#D97706', '#FEF3C7')}
        </div>
      </div>
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#E5E7EB">
        <div class="px-5 py-3 border-b flex items-center justify-between flex-wrap gap-2" style="border-color:#E5E7EB">
          <span class="font-bold text-sm" style="color:#0D2137">Anuncios, Avisos y Solicitudes</span>
          <div class="flex gap-2">
            <select id="ph-ann-cat-filter" class="form-input text-sm" style="max-width:170px">
              <option value="">Todas las categorías</option>
              ${PH_ANN_CATEGORIES.map(cat => `<option value="${cat.value}">${cat.label}</option>`).join('')}
            </select>
            <select id="ph-ann-st-filter" class="form-input text-sm" style="max-width:150px">
              <option value="">Todos los estados</option>
              <option value="published">Publicado</option>
              <option value="draft">Borrador</option>
              <option value="archived">Archivado</option>
            </select>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table">
            <thead><tr>
              <th>Título</th><th>Categoría</th><th>Audiencia</th><th>Vigencia</th><th>Estado</th><th>Acciones</th>
            </tr></thead>
            <tbody id="ph-ann-tbody">
              ${_renderPhAnnRows(items)}
            </tbody>
          </table>
        </div>
      </div>`;

    const applyFilter = () => {
      const cat = (document.getElementById('ph-ann-cat-filter') as HTMLSelectElement)?.value || '';
      const st = (document.getElementById('ph-ann-st-filter') as HTMLSelectElement)?.value || '';
      const filtered = items.filter((i: any) => (!cat || i.category === cat) && (!st || i.status === st));
      document.getElementById('ph-ann-tbody').innerHTML = _renderPhAnnRows(filtered);
      attachAnnActions();
    };
    const attachAnnActions = () => {
      sub.querySelectorAll('.ph-ann-edit').forEach(b => b.addEventListener('click', () => openPhAnnouncementModal((b as HTMLElement).dataset.id, rootContainer)));
      sub.querySelectorAll('.ph-ann-reads').forEach(b => b.addEventListener('click', () => openPhNoticeReadsModal('announcement', (b as HTMLElement).dataset.id, (b as HTMLElement).dataset.title)));
      sub.querySelectorAll('.ph-ann-pub').forEach(b => b.addEventListener('click', async () => {
        try {
          await pb.update('ph_announcements', (b as HTMLElement).dataset.id, { status: 'published', published_at: (window as any).nowStr() });
          showToast('Comunicado publicado en la app móvil.', 'success');
          renderPhDocumentos(rootContainer, 'announcements');
        } catch (err) { showToast(err.message || 'Error.', 'error'); }
      }));
    };

    document.getElementById('ph-ann-cat-filter')?.addEventListener('change', applyFilter);
    document.getElementById('ph-ann-st-filter')?.addEventListener('change', applyFilter);
    document.getElementById('ph-ann-add-btn')?.addEventListener('click', () => openPhAnnouncementModal(null, rootContainer));
    attachAnnActions();
  } catch (err) {
    sub.innerHTML = `<div class="p-6 text-center" style="color:#EF4444">${esc(err.message)}</div>`;
  }
}

function _renderPhAnnRows(items: any[]) {
  if (!items.length) return `<tr><td colspan="6" class="text-center py-10" style="color:#9CA3AF">No hay comunicados registrados.</td></tr>`;
  return items.map(a => {
    const catMeta = PH_ANN_CATEGORIES.find(c => c.value === a.category) || PH_ANN_CATEGORIES[0];
    const stBadge = a.status === 'published' ? 'badge-green' : (a.status === 'archived' ? 'badge-gray' : 'badge-orange');
    const stLabel = a.status === 'published' ? 'Publicado' : (a.status === 'archived' ? 'Archivado' : 'Borrador');
    const attCount = Array.isArray(a.attachments) ? a.attachments.length : (a.attachments ? 1 : 0);
    return `<tr>
      <td>
        <div class="font-semibold text-sm" style="color:#0D2137">
          ${a.is_pinned ? '<i class="fas fa-thumbtack text-xs mr-1" style="color:#C85A32" title="Fijado"></i>' : ''}
          ${esc(a.title)}
          ${attCount ? `<i class="fas fa-paperclip text-xs ml-1" style="color:#6B7280" title="${attCount} adjunto(s)"></i>` : ''}
        </div>
        ${a.summary ? `<div class="text-xs truncate max-w-[260px]" style="color:#6B7280">${esc(a.summary)}</div>` : ''}
      </td>
      <td><span class="badge ${catMeta.badge}">${catMeta.label}</span></td>
      <td class="text-xs">${esc(a.audience_type || 'ALL')}${a.audience_target ? `: ${esc(a.audience_target)}` : ''}</td>
      <td class="text-xs">${a.expires_at ? `Hasta ${esc(a.expires_at)}` : 'Permanente'}</td>
      <td><span class="badge ${stBadge}">${stLabel}</span></td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-ann-edit" data-id="${esc(a.id)}" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn btn-outline btn-sm ph-ann-reads" data-id="${esc(a.id)}" data-title="${esc(a.title)}" title="Acuses de lectura"><i class="fas fa-eye"></i></button>
          ${a.status !== 'published' ? `<button class="btn btn-outline btn-sm ph-ann-pub" data-id="${esc(a.id)}" title="Publicar"><i class="fas fa-paper-plane text-emerald-600"></i></button>` : ''}
        </div>
      </td>
    </tr>`;
  }).join('');
}

async function _renderPhDocuments(sub, rootContainer) {
  sub.innerHTML = `<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando biblioteca documental...</div>`;
  try {
    const res = await API.getPhDocuments({ perPage: 100 });
    const items = res.items || [];
    const years = Array.from(new Set(items.map((d: any) => d.fiscal_year).filter(Boolean))).sort((a: any, b: any) => b - a);

    sub.innerHTML = `
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#E5E7EB">
        <div class="px-5 py-3 border-b flex items-center justify-between flex-wrap gap-2" style="border-color:#E5E7EB">
          <span class="font-bold text-sm" style="color:#0D2137">Repositorio Documental (Actas, Estados Financieros, Votaciones)</span>
          <div class="flex gap-2 flex-wrap">
            <select id="ph-doc-cat-filter" class="form-input text-sm" style="max-width:190px">
              <option value="">Todas las categorías</option>
              ${PH_DOC_CATEGORIES.map(cat => `<option value="${cat.value}">${cat.label}</option>`).join('')}
            </select>
            <select id="ph-doc-year-filter" class="form-input text-sm" style="max-width:120px">
              <option value="">Todos años</option>
              ${years.map(y => `<option value="${y}">${y}</option>`).join('')}
            </select>
            <button class="btn btn-primary btn-sm" id="ph-doc-add-btn" style="background:#1B4332;border-color:#1B4332">
              <i class="fas fa-upload mr-1"></i>Subir Documento
            </button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table">
            <thead><tr>
              <th>Documento</th><th>Categoría</th><th>Año / Período</th><th>Archivo</th><th>Estado</th><th>Acciones</th>
            </tr></thead>
            <tbody id="ph-doc-tbody">
              ${_renderPhDocRows(items)}
            </tbody>
          </table>
        </div>
      </div>`;

    const applyFilter = () => {
      const cat = (document.getElementById('ph-doc-cat-filter') as HTMLSelectElement)?.value || '';
      const yr = (document.getElementById('ph-doc-year-filter') as HTMLSelectElement)?.value || '';
      const filtered = items.filter((d: any) => (!cat || d.category === cat) && (!yr || String(d.fiscal_year) === yr));
      document.getElementById('ph-doc-tbody').innerHTML = _renderPhDocRows(filtered);
      attachDocActions();
    };
    const attachDocActions = () => {
      sub.querySelectorAll('.ph-doc-edit').forEach(b => b.addEventListener('click', () => openPhDocumentModal((b as HTMLElement).dataset.id, rootContainer)));
      sub.querySelectorAll('.ph-doc-reads').forEach(b => b.addEventListener('click', () => openPhNoticeReadsModal('document', (b as HTMLElement).dataset.id, (b as HTMLElement).dataset.title)));
    };

    document.getElementById('ph-doc-cat-filter')?.addEventListener('change', applyFilter);
    document.getElementById('ph-doc-year-filter')?.addEventListener('change', applyFilter);
    document.getElementById('ph-doc-add-btn')?.addEventListener('click', () => openPhDocumentModal(null, rootContainer));
    attachDocActions();
  } catch (err) {
    sub.innerHTML = `<div class="p-6 text-center" style="color:#EF4444">${esc(err.message)}</div>`;
  }
}

function _renderPhDocRows(items: any[]) {
  if (!items.length) return `<tr><td colspan="6" class="text-center py-10" style="color:#9CA3AF">No hay documentos cargados.</td></tr>`;
  return items.map(d => {
    const catLabel = PH_DOC_CATEGORIES.find(c => c.value === d.category)?.label || d.category;
    const fileUrl = d.file ? `${pb.baseUrl || ''}/api/files/ph_documents/${encodeURIComponent(d.id)}/${encodeURIComponent(d.file)}` : '';
    const stBadge = d.status === 'published' ? 'badge-green' : (d.status === 'archived' ? 'badge-gray' : 'badge-orange');
    return `<tr>
      <td>
        <div class="font-semibold text-sm" style="color:#0D2137">${esc(d.title)}</div>
        ${d.description ? `<div class="text-xs truncate max-w-[260px]" style="color:#6B7280">${esc(d.description)}</div>` : ''}
      </td>
      <td><span class="badge badge-blue">${esc(catLabel)}</span></td>
      <td class="text-xs font-mono">${d.fiscal_year || '—'}${d.period ? ` · ${esc(d.period)}` : ''}</td>
      <td class="text-xs">${fileUrl ? `<a href="${fileUrl}" target="_blank" rel="noopener" class="underline" style="color:#1B4332"><i class="fas fa-file-arrow-down mr-1"></i>${esc(d.file)}</a>` : '<span style="color:#9CA3AF">Registro digital</span>'}</td>
      <td><span class="badge ${stBadge}">${d.status === 'published' ? 'Publicado' : (d.status === 'archived' ? 'Archivado' : 'Borrador')}</span></td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-doc-edit" data-id="${esc(d.id)}" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn btn-outline btn-sm ph-doc-reads" data-id="${esc(d.id)}" data-title="${esc(d.title)}" title="Acuses de lectura"><i class="fas fa-eye"></i></button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

async function openPhAnnouncementModal(annId, rootContainer) {
  let ann: any = null;
  if (annId) {
    try { ann = await pb.get('ph_announcements', annId); } catch (err) { showToast('Error al cargar comunicado.', 'error'); return; }
  }
  openModal(
    ann ? 'Editar Comunicado' : 'Nuevo Comunicado para App Móvil',
    `<div class="grid grid-cols-2 gap-4">
      <div class="form-group col-span-2">
        <label class="form-label">Título <span class="text-red-500">*</span></label>
        <input id="pa-ann-title" class="form-input" value="${esc(ann?.title || '')}" placeholder="Ej: Suspensión programada de agua - Torre 1">
      </div>
      <div class="form-group">
        <label class="form-label">Categoría</label>
        <select id="pa-ann-cat" class="form-input">
          ${PH_ANN_CATEGORIES.map(c => `<option value="${c.value}" ${ann?.category === c.value ? 'selected' : ''}>${c.label}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Estado</label>
        <select id="pa-ann-st" class="form-input">
          <option value="published" ${!ann || ann.status === 'published' ? 'selected' : ''}>Publicado (visible en App)</option>
          <option value="draft" ${ann?.status === 'draft' ? 'selected' : ''}>Borrador</option>
          <option value="archived" ${ann?.status === 'archived' ? 'selected' : ''}>Archivado</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Audiencia</label>
        <select id="pa-ann-aud" class="form-input">
          <option value="ALL" ${!ann || ann.audience_type === 'ALL' ? 'selected' : ''}>Toda la copropiedad</option>
          <option value="TOWER" ${ann?.audience_type === 'TOWER' ? 'selected' : ''}>Torre específica</option>
          <option value="SPECIFIC_UNITS" ${ann?.audience_type === 'SPECIFIC_UNITS' ? 'selected' : ''}>Unidades específicas</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Torre / Unidades destino</label>
        <input id="pa-ann-target" class="form-input" value="${esc(ann?.audience_target || '')}" placeholder="Ej: Torre 1 o 101,102">
      </div>
      <div class="form-group">
        <label class="form-label">Fecha de expiración (opcional)</label>
        <input id="pa-ann-exp" type="date" class="form-input" value="${esc(ann?.expires_at || '')}">
      </div>
      <div class="form-group flex items-end pb-2">
        <label class="flex items-center gap-2 text-sm cursor-pointer">
          <input id="pa-ann-pin" type="checkbox" ${ann?.is_pinned ? 'checked' : ''}>
          <span>Fijar en parte superior</span>
        </label>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Resumen corto</label>
        <input id="pa-ann-sum" class="form-input" value="${esc(ann?.summary || '')}" placeholder="Vista previa en la notificación">
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Contenido completo <span class="text-red-500">*</span></label>
        <textarea id="pa-ann-body" class="form-input" rows="4" placeholder="Detalle del comunicado...">${esc(ann?.body || '')}</textarea>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Adjuntos (PDF / Imágenes, máx 5)</label>
        <input id="pa-ann-files" type="file" multiple accept="image/*,.pdf,.xlsx,.docx,.txt" class="form-input">
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pa-ann-save">Guardar Comunicado</button>`
  );
  setTimeout(() => {
    document.getElementById('pa-ann-save')?.addEventListener('click', async () => {
      const title = (document.getElementById('pa-ann-title') as HTMLInputElement)?.value.trim();
      const body  = (document.getElementById('pa-ann-body') as HTMLTextAreaElement)?.value.trim();
      if (!title || !body) { showToast('Título y contenido son obligatorios.', 'warning'); return; }
      const st = (document.getElementById('pa-ann-st') as HTMLSelectElement)?.value || 'published';
      const fd = new FormData();
      fd.append('title', title);
      fd.append('body', body);
      fd.append('summary', (document.getElementById('pa-ann-sum') as HTMLInputElement)?.value || '');
      fd.append('category', (document.getElementById('pa-ann-cat') as HTMLSelectElement)?.value || 'ANUNCIO');
      fd.append('status', st);
      fd.append('audience_type', (document.getElementById('pa-ann-aud') as HTMLSelectElement)?.value || 'ALL');
      fd.append('audience_target', (document.getElementById('pa-ann-target') as HTMLInputElement)?.value || '');
      fd.append('expires_at', (document.getElementById('pa-ann-exp') as HTMLInputElement)?.value || '');
      fd.append('is_pinned', (document.getElementById('pa-ann-pin') as HTMLInputElement)?.checked ? 'true' : 'false');
      if (st === 'published' && !ann?.published_at) fd.append('published_at', (window as any).nowStr());
      const files = (document.getElementById('pa-ann-files') as HTMLInputElement)?.files;
      if (files?.length) {
        for (let i = 0; i < Math.min(files.length, 5); i++) fd.append('attachments', files[i]);
      }
      try {
        if (ann) await pb.update('ph_announcements', ann.id, fd);
        else await pb.create('ph_announcements', fd);
        showToast('Comunicado guardado.', 'success');
        closeModal();
        renderPhDocumentos(rootContainer, 'announcements');
      } catch (err) { showToast(err.message || 'Error al guardar comunicado.', 'error'); }
    }, { once: true });
  }, 50);
}

async function openPhDocumentModal(docId, rootContainer) {
  let doc: any = null;
  if (docId) {
    try { doc = await pb.get('ph_documents', docId); } catch (err) { showToast('Error al cargar documento.', 'error'); return; }
  }
  const curYear = new Date().getFullYear();
  openModal(
    doc ? 'Editar Documento' : 'Subir Documento a Biblioteca PH',
    `<div class="grid grid-cols-2 gap-4">
      <div class="form-group col-span-2">
        <label class="form-label">Título <span class="text-red-500">*</span></label>
        <input id="pd-title" class="form-input" value="${esc(doc?.title || '')}" placeholder="Ej: Estados Financieros Octubre 2026">
      </div>
      <div class="form-group">
        <label class="form-label">Categoría</label>
        <select id="pd-cat" class="form-input">
          ${PH_DOC_CATEGORIES.map(c => `<option value="${c.value}" ${doc?.category === c.value ? 'selected' : ''}>${c.label}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Estado</label>
        <select id="pd-st" class="form-input">
          <option value="published" ${!doc || doc.status === 'published' ? 'selected' : ''}>Publicado (visible en App)</option>
          <option value="draft" ${doc?.status === 'draft' ? 'selected' : ''}>Borrador</option>
          <option value="archived" ${doc?.status === 'archived' ? 'selected' : ''}>Archivado</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Año Fiscal</label>
        <input id="pd-year" type="number" class="form-input" value="${esc(doc?.fiscal_year || curYear)}">
      </div>
      <div class="form-group">
        <label class="form-label">Período (opcional)</label>
        <input id="pd-period" class="form-input" value="${esc(doc?.period || '')}" placeholder="Ej: 2026-11">
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Descripción / Nota</label>
        <textarea id="pd-desc" class="form-input" rows="3" placeholder="Resumen o detalle del documento...">${esc(doc?.description || '')}</textarea>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Archivo (PDF, Excel, Word o Imagen)</label>
        <input id="pd-file" type="file" accept=".pdf,image/*,.xlsx,.xls,.docx,.txt" class="form-input">
      </div>
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pd-save">Guardar Documento</button>`
  );
  setTimeout(() => {
    document.getElementById('pd-save')?.addEventListener('click', async () => {
      const title = (document.getElementById('pd-title') as HTMLInputElement)?.value.trim();
      if (!title) { showToast('El título es obligatorio.', 'warning'); return; }
      const st = (document.getElementById('pd-st') as HTMLSelectElement)?.value || 'published';
      const fd = new FormData();
      fd.append('title', title);
      fd.append('category', (document.getElementById('pd-cat') as HTMLSelectElement)?.value || 'OTRO');
      fd.append('status', st);
      fd.append('fiscal_year', (document.getElementById('pd-year') as HTMLInputElement)?.value || String(curYear));
      fd.append('period', (document.getElementById('pd-period') as HTMLInputElement)?.value || '');
      fd.append('description', (document.getElementById('pd-desc') as HTMLTextAreaElement)?.value || '');
      if (!doc) fd.append('source_type', 'manual');
      if (st === 'published' && !doc?.published_at) fd.append('published_at', (window as any).nowStr());
      const file = (document.getElementById('pd-file') as HTMLInputElement)?.files?.[0];
      if (file) fd.append('file', file);
      try {
        if (doc) await pb.update('ph_documents', doc.id, fd);
        else await pb.create('ph_documents', fd);
        showToast('Documento guardado.', 'success');
        closeModal();
        renderPhDocumentos(rootContainer, 'documents');
      } catch (err) { showToast(err.message || 'Error al guardar documento.', 'error'); }
    }, { once: true });
  }, 50);
}

async function openPhNoticeReadsModal(recordType: 'announcement' | 'document', recordId: string, title: string) {
  let reads: any[] = [];
  try { reads = await API.getPhNoticeReads(recordType, recordId); } catch (_) {}
  openModal(
    `Acuses de Lectura — ${esc(title || '')}`,
    `<div class="space-y-2 max-h-80 overflow-y-auto">
      <p class="text-xs" style="color:#6B7280">Total de lecturas confirmadas desde la App Móvil: <strong>${reads.length}</strong></p>
      ${!reads.length ? `<p class="text-sm text-center py-6" style="color:#9CA3AF">Aún no se registran lecturas para esta publicación.</p>` : `
        <table class="data-table text-xs">
          <thead><tr><th>Usuario</th><th>Unidad</th><th>Fecha Lectura</th></tr></thead>
          <tbody>
            ${reads.map(r => `<tr>
              <td>${esc(r.expand?.user_id?.name || r.expand?.user_id?.email || r.user_id)}</td>
              <td>${esc(r.expand?.property_id?.name || r.expand?.property_id?.code || '—')}</td>
              <td class="font-mono">${esc(r.read_at)}</td>
            </tr>`).join('')}
          </tbody>
        </table>`}
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>`
  );
}

async function publishPhAssemblyResultToApp(asm: any, summary: any) {
  if (!asm) return;
  try {
    const q = summary?.quorum || {};
    const polls = summary?.polls || [];
    const lines = [
      `Quórum registrado: ${q.presentUnits || 0}/${q.totalUnits || 0} unidades (${q.presentCoef || 0}% de coeficientes).`,
      ...polls.map((p: any, idx: number) => {
        const optsText = (p.breakdown || []).map((b: any) => `• ${b.option}: ${b.votesCount} votos (${b.coefSum}% coef., ${b.pctOfPresent}% pres.)`).join(' | ');
        return `${idx + 1}. ${p.title} [${p.majority_type}]: ${optsText}`;
      }),
    ];
    await pb.create('ph_documents', {
      title: `Resultados Votación: ${asm.title} (${asm.code})`,
      description: lines.join('\n'),
      category: 'RESULTADO_VOTACION',
      fiscal_year: new Date().getFullYear(),
      source_type: 'assembly',
      source_id: asm.id,
      published_at: (window as any).nowStr(),
      status: 'published',
    });
    showToast('Resultados publicados en la Biblioteca Documental de la App Móvil.', 'success');
  } catch (err) {
    showToast(err.message || 'No se pudieron publicar los resultados.', 'error');
  }
}

async function publishPhBudgetToApp(budgetId: string) {
  try {
    const b = await pb.get('ph_budgets', budgetId);
    await pb.create('ph_documents', {
      title: `Presupuesto PH ${b.year}: ${b.name}`,
      description: `Estado: ${b.status === 'approved' ? 'Aprobado por Asamblea' : 'Borrador'} · Monto total: ${fmt(b.total_amount || 0)}`,
      category: 'PRESUPUESTO',
      fiscal_year: Number(b.year || new Date().getFullYear()),
      source_type: 'budget',
      source_id: b.id,
      published_at: (window as any).nowStr(),
      status: 'published',
    });
    showToast('Presupuesto publicado en la Biblioteca Documental de la App Móvil.', 'success');
  } catch (err) {
    showToast(err.message || 'No se pudo publicar el presupuesto.', 'error');
  }
}
(window as any).publishPhBudgetToApp = publishPhBudgetToApp;

// --- VITE MIGRATION GLOBALS ---
(window as any).renderPhDocumentosPage = renderPhDocumentosPage;
(window as any).renderPhDocumentos = renderPhDocumentos;
(window as any).renderPhVotacionesPage = renderPhVotacionesPage;
(window as any).renderPhVotaciones = renderPhVotaciones;
(window as any).renderPhFacturacionPage = renderPhFacturacionPage;
(window as any).renderPhCarteraPage = renderPhCarteraPage;
(window as any).renderPhPresupuestoPage = renderPhPresupuestoPage;
(window as any).renderPhUnidadesPage = renderPhUnidadesPage;
(window as any).renderPhReservasPage = renderPhReservasPage;
(window as any).renderPhPqrsPage = renderPhPqrsPage;
(window as any).postPhInvoiceConfirm = postPhInvoiceConfirm;
(window as any).renderPhIndividualConceptRows = renderPhIndividualConceptRows;
(window as any).PH_UNIT_TYPES = PH_UNIT_TYPES;
(window as any).renderPhConfig = renderPhConfig;
(window as any).attachPhInvActions = attachPhInvActions;
(window as any).PH_PQRS_STATUS = PH_PQRS_STATUS;
(window as any).phKpi = phKpi;
(window as any).attachPhPqrActions = attachPhPqrActions;
(window as any).openPhPostPeriodModal = openPhPostPeriodModal;
(window as any).getIndividualConceptAccountCode = getIndividualConceptAccountCode;
(window as any).voidPhInvoiceModal = voidPhInvoiceModal;
(window as any).openPhEditDraftLineModal = openPhEditDraftLineModal;
(window as any).renderPhFacturacion = renderPhFacturacion;
(window as any).renderPhUnitRows = renderPhUnitRows;
(window as any).removePhDraftLineConfirm = removePhDraftLineConfirm;
(window as any).renderPhAreasList = renderPhAreasList;
(window as any).renderCopropiedades = renderCopropiedades;
(window as any).openPhAreaModal = openPhAreaModal;
(window as any).openPhResModal = openPhResModal;
(window as any).openPhIndividualConceptModal = openPhIndividualConceptModal;
(window as any).openPhUnpostPeriodModal = openPhUnpostPeriodModal;
(window as any).openPhConceptModal = openPhConceptModal;
(window as any).openPhDeletePeriodModal = openPhDeletePeriodModal;
(window as any).upsertIndividualConceptAccInNotes = upsertIndividualConceptAccInNotes;
(window as any).openPhGenerateModal = openPhGenerateModal;
(window as any).attachPhResActions = attachPhResActions;
(window as any).openPhPqrModal = openPhPqrModal;
(window as any).renderPhPqrs = renderPhPqrs;
(window as any).PH_RES_STATUS = PH_RES_STATUS;
(window as any).renderPhCartera = renderPhCartera;

// ══════════════════════════════════════════════════════════════════════════════
// TAB: PRESUPUESTO
// ══════════════════════════════════════════════════════════════════════════════
async function renderPhPresupuesto(c) {
  c.innerHTML = `
    <div class="flex gap-1 mb-5">
      <button class="btn btn-outline active" id="ph-pres-list-tab">Listado de Presupuestos</button>
      <button class="btn btn-outline" id="ph-pres-exec-tab">Ejecución Presupuestal</button>
    </div>
    <div id="ph-pres-content"></div>`;

  const content = c.querySelector('#ph-pres-content');
  const tabs = {
    list: c.querySelector('#ph-pres-list-tab'),
    exec: c.querySelector('#ph-pres-exec-tab')
  };

  const switchSubTab = (t) => {
    Object.values(tabs).forEach(b => b.classList.remove('active', 'btn-primary'));
    tabs[t].classList.add('active', 'btn-primary');
    if (t === 'list') _renderPhPresList(content);
    if (t === 'exec') _renderPhPresExec(content);
  };

  tabs.list.addEventListener('click', () => switchSubTab('list'));
  tabs.exec.addEventListener('click', () => switchSubTab('exec'));
  switchSubTab('list');
}

async function _renderPhPresList(c) {
  c.innerHTML = `<div class="py-10 text-center"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>`;
  try {
    const budgets = await API.getPhBudgets();
    c.innerHTML = `
      <div class="flex justify-between items-center mb-4">
        <h4 class="font-bold">Presupuestos Anuales</h4>
        <div class="flex gap-2">
          <button class="btn btn-outline" onclick="if (typeof window.launchReportModal === 'function' && typeof window.renderDetailedBudgetExecutionReport === 'function') { window.launchReportModal('Ejecución Presupuestal Detallada', () => window.renderDetailedBudgetExecutionReport()); } else { window.showToast('Módulo de Reportes no cargado aún.', 'warning'); }">
            <i class="fas fa-chart-line mr-1 text-emerald-600"></i>Ejecución Detallada
          </button>
          <button class="btn btn-primary" onclick="openPhBudgetModal()">
            <i class="fas fa-plus mr-1"></i>Nuevo Presupuesto
          </button>
        </div>
      </div>
      <div class="bg-white rounded-2xl border overflow-hidden">
        <table class="data-table">
          <thead>
            <tr>
              <th>Año</th><th>Nombre</th><th>Monto Total</th><th>Estado</th><th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${budgets.map(b => `
              <tr>
                <td>${b.year}</td>
                <td>${esc(b.name)}</td>
                <td>${fmt(b.total_amount || 0)}</td>
                <td><span class="badge ${b.status === 'approved' ? 'badge-green' : 'badge-orange'}">${esc((window as any).translateStatus ? (window as any).translateStatus(b.status) : b.status)}</span></td>
                <td>
                  <div class="flex gap-1">
                    <button class="btn btn-outline btn-sm" onclick="openPhBudgetModal('${b.id}')" title="Editar"><i class="fas fa-pen"></i></button>
                    <button class="btn btn-outline btn-sm" onclick="printPhBudget('${b.id}')" title="Imprimir"><i class="fas fa-print"></i></button>
                    <button class="btn btn-outline btn-sm text-emerald-600 border-emerald-300" onclick="if (typeof window.launchReportModal === 'function' && typeof window.renderDetailedBudgetExecutionReport === 'function') { window.launchReportModal('Ejecución Presupuestal Detallada', () => window.renderDetailedBudgetExecutionReport('${b.id}', '${b.year}')); } else { window.showToast('Módulo de Reportes no cargado aún.', 'warning'); }" title="Ejecución Detallada"><i class="fas fa-chart-line"></i></button>
                    <button class="btn btn-outline btn-sm" onclick="publishPhBudgetToApp('${b.id}')" title="Publicar resumen en App Móvil"><i class="fas fa-bullhorn text-amber-700"></i></button>
                  </div>
                </td>
              </tr>
            `).join('')}
            ${budgets.length === 0 ? '<tr><td colspan="5" class="text-center py-10">No hay presupuestos registrados.</td></tr>' : ''}
          </tbody>
        </table>
      </div>`;
  } catch (err) {
    c.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
  }
}

function phBudgetAccountNature(code: string) {
  const c = String(code || '').trim();
  if (c.startsWith('4')) return 'INCOME';
  if (c.startsWith('5') || c.startsWith('6')) return 'EXPENSE';
  return 'OTHER';
}

async function openPhBudgetModal(id = null) {
  let budget: any = { name: '', year: new Date().getFullYear(), status: 'draft', total_amount: 0 };
  let lines: any[] = [];
  
  if (id) {
    try {
      budget = await pb.get('ph_budgets', id);
      lines = await API.getPhBudgetLines(id);
    } catch (err) { return showToast(err.message, 'error'); }
  }

  const isLocked = budget.status === 'approved';
  const rawAccounts = await API.getAccounts();
  const accounts = (rawAccounts || []).slice().sort((a: any, b: any) => {
    const na = phBudgetAccountNature(a.code) === 'OTHER' ? 1 : 0;
    const nb = phBudgetAccountNature(b.code) === 'OTHER' ? 1 : 0;
    if (na !== nb) return na - nb;
    return String(a.code || '').localeCompare(String(b.code || ''));
  });
  const accById = new Map(accounts.map((a: any) => [a.id, a]));
  const formatAccOpt = (a: any, selectedId: string) => {
    const nat = phBudgetAccountNature(a.code);
    const tag = nat === 'INCOME' ? '[Ingreso] ' : nat === 'EXPENSE' ? '[Gasto/Costo] ' : '';
    return `<option value="${a.id}" data-code="${esc(a.code || '')}" ${selectedId === a.id ? 'selected' : ''}>${tag}${a.code} - ${esc(a.name)}</option>`;
  };

  openModal(
    id ? 'Editar Presupuesto' : 'Nuevo Presupuesto',
    `
    ${isLocked ? `
      <div class="mb-4 p-3 rounded-xl border text-xs flex items-center justify-between gap-2" style="background:#ECFDF5;border-color:#6EE7B7;color:#065F46">
        <span><i class="fas fa-lock mr-1.5"></i><strong>Presupuesto Aprobado por Asamblea:</strong> Las partidas están bloqueadas contra edición accidental (Ley 675 Art. 38).</span>
        <button class="btn btn-outline btn-sm" id="reopen-pres-btn" style="border-color:#059669;color:#065F46">Reabrir a Borrador</button>
      </div>` : ''}
    <div class="grid grid-cols-3 gap-4 mb-4">
      <div class="form-group">
        <label class="form-label">Año</label>
        <input id="pres-year" type="number" class="form-input" value="${budget.year}" ${isLocked ? 'disabled' : ''}>
      </div>
      <div class="form-group">
        <label class="form-label">Nombre</label>
        <input id="pres-name" class="form-input" value="${esc(budget.name)}" placeholder="Ej: Presupuesto 2026" ${isLocked ? 'disabled' : ''}>
      </div>
      <div class="form-group">
        <label class="form-label">Estado</label>
        <select id="pres-status" class="form-input" ${isLocked ? 'disabled' : ''}>
          <option value="draft" ${budget.status === 'draft' ? 'selected' : ''}>Borrador</option>
          <option value="approved" ${budget.status === 'approved' ? 'selected' : ''}>Aprobado</option>
        </select>
      </div>
    </div>
    <div class="mb-2 flex justify-between items-center">
      <h5 class="font-bold text-sm">Cuentas y Montos</h5>
      ${!isLocked ? `<button class="btn btn-sm btn-outline" id="add-pres-line"><i class="fas fa-plus mr-1"></i>Añadir Cuenta</button>` : ''}
    </div>
    <div class="overflow-x-auto" style="max-height: 340px">
      <table class="data-table text-sm" id="pres-lines-table">
        <thead>
          <tr>
            <th>Cuenta (PUC)</th><th class="text-right">Monto Anual</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${lines.map((l, idx) => `
            <tr data-idx="${idx}">
              <td>
                <select class="form-input pres-acc-select" style="min-width: 260px" ${isLocked ? 'disabled' : ''}>
                  ${accounts.map(a => formatAccOpt(a, l.account_id)).join('')}
                </select>
              </td>
              <td><input type="number" class="form-input text-right pres-amount" value="${l.annual_amount}" ${isLocked ? 'disabled' : ''}></td>
              <td>${!isLocked ? `<button class="btn btn-danger btn-sm remove-line"><i class="fas fa-trash"></i></button>` : '—'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
    <div id="pres-modal-summary" class="mt-3 p-3 rounded-xl border grid grid-cols-3 gap-2 text-xs" style="background:#FBF9F5;border-color:#E5E7EB"></div>
    `,
    `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
     ${!isLocked ? `<button class="btn btn-primary" id="save-pres-btn"><i class="fas fa-save mr-1"></i>Guardar</button>` : ''}`
  );

  const table = document.getElementById('pres-lines-table').querySelector('tbody');
  const updateModalSummary = () => {
    let inc = 0, exp = 0;
    table.querySelectorAll('tr').forEach(tr => {
      const sel = tr.querySelector('.pres-acc-select') as HTMLSelectElement;
      const amt = parseFloat((tr.querySelector('.pres-amount') as HTMLInputElement)?.value || '0') || 0;
      const acc = accById.get(sel?.value);
      const nat = phBudgetAccountNature(acc?.code || '');
      if (nat === 'INCOME') inc += amt;
      else exp += amt;
    });
    const diff = inc - exp;
    const sumEl = document.getElementById('pres-modal-summary');
    if (sumEl) {
      sumEl.innerHTML = `
        <div><span style="color:#6B7280">Ingresos (Clase 4):</span> <strong class="block text-sm" style="color:#059669">${fmt(inc)}</strong></div>
        <div><span style="color:#6B7280">Gastos/Costos (5/6):</span> <strong class="block text-sm" style="color:#DC2626">${fmt(exp)}</strong>
          <span class="text-[11px]" style="color:#6B7280">Imprevistos 1% ref.: ${fmt(exp * 0.01)}</span>
        </div>
        <div><span style="color:#6B7280">Equilibrio (Ing. − Gas.):</span> <strong class="block text-sm" style="color:${Math.abs(diff) < 1 ? '#059669' : '#D97706'}">${fmt(diff)}</strong></div>`;
    }
  };
  updateModalSummary();

  document.getElementById('reopen-pres-btn')?.addEventListener('click', async () => {
    if (!confirm('¿Reabrir este presupuesto aprobado a estado Borrador? Esta acción quedará registrada en auditoría.')) return;
    try {
      await pb.update('ph_budgets', id, { status: 'draft' });
      await API.logAudit('REOPEN_PH_BUDGET', 'PhBudget', id, `Presupuesto ${budget.year} - ${budget.name} reabierto a borrador`);
      showToast('Presupuesto reabierto a Borrador.', 'success');
      closeModal();
      openPhBudgetModal(id);
    } catch (err) { showToast(err.message || 'No se pudo reabrir.', 'error'); }
  });

  document.getElementById('add-pres-line')?.addEventListener('click', () => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <select class="form-input pres-acc-select" style="min-width: 260px">
          ${accounts.map(a => formatAccOpt(a, '')).join('')}
        </select>
      </td>
      <td><input type="number" class="form-input text-right pres-amount" value="0"></td>
      <td><button class="btn btn-danger btn-sm remove-line"><i class="fas fa-trash"></i></button></td>
    `;
    table.appendChild(tr);
    tr.querySelector('.remove-line')?.addEventListener('click', () => { tr.remove(); updateModalSummary(); });
    tr.querySelector('.pres-acc-select')?.addEventListener('change', updateModalSummary);
    tr.querySelector('.pres-amount')?.addEventListener('input', updateModalSummary);
    updateModalSummary();
  });

  table.querySelectorAll('.remove-line').forEach(btn => {
    btn.addEventListener('click', () => { btn.closest('tr').remove(); updateModalSummary(); });
  });
  table.querySelectorAll('.pres-acc-select').forEach(el => el.addEventListener('change', updateModalSummary));
  table.querySelectorAll('.pres-amount').forEach(el => el.addEventListener('input', updateModalSummary));

  document.getElementById('save-pres-btn')?.addEventListener('click', async () => {
    const btn = document.getElementById('save-pres-btn') as HTMLButtonElement;
    const newLines: any[] = [];
    let incTotal = 0, expTotal = 0;
    table.querySelectorAll('tr').forEach(tr => {
      const accId = (tr.querySelector('.pres-acc-select') as HTMLSelectElement).value;
      const amt = parseFloat((tr.querySelector('.pres-amount') as HTMLInputElement).value) || 0;
      const acc = accById.get(accId);
      if (phBudgetAccountNature(acc?.code || '') === 'INCOME') incTotal += amt;
      else expTotal += amt;
      newLines.push({ account_id: accId, annual_amount: amt });
    });

    const total = expTotal > 0 ? expTotal : incTotal;
    const data = {
      id,
      year: parseInt((document.getElementById('pres-year') as HTMLInputElement).value, 10),
      name: (document.getElementById('pres-name') as HTMLInputElement).value,
      status: (document.getElementById('pres-status') as HTMLSelectElement).value,
      total_amount: total
    };

    if (!data.name || !data.year) return showToast('Nombre y Año son requeridos', 'warning');

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...';
    try {
      await API.savePhBudget(data, newLines);
      showToast('Presupuesto guardado correctamente', 'success');
      closeModal();
      _renderPhPresList(document.getElementById('ph-pres-content'));
    } catch (err) {
      showToast(err.message, 'error');
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-save mr-1"></i>Guardar';
    }
  });
}

async function _renderPhPresExec(c) {
  c.innerHTML = `<div class="py-10 text-center"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando comparativa...</div>`;
  try {
    const budgets = await API.getPhBudgets();
    if (budgets.length === 0) {
      c.innerHTML = `<div class="py-12 text-center text-gray-500">No hay presupuestos creados para comparar ejecución.</div>`;
      return;
    }

    const months = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    const curMonth = new Date().getMonth() + 1;

    c.innerHTML = `
      <div class="bg-white rounded-2xl border p-4 mb-4 flex flex-wrap gap-4 items-end">
        <div class="flex-1 min-w-[220px]">
          <label class="form-label">Selecciona Presupuesto</label>
          <select id="exec-pres-id" class="form-input">
            ${budgets.map(b => `<option value="${b.id}" data-year="${b.year}">${b.year} - ${esc(b.name)}</option>`).join('')}
          </select>
        </div>
        <div style="min-width:170px">
          <label class="form-label">Corte YTD al mes de</label>
          <select id="exec-cutoff-month" class="form-input">
            ${months.map((m, i) => `<option value="${i + 1}" ${i + 1 === curMonth ? 'selected' : ''}>${m} (${i + 1}/12)</option>`).join('')}
          </select>
        </div>
        <button class="btn btn-primary" id="refresh-exec-btn"><i class="fas fa-sync mr-1"></i>Actualizar</button>
      </div>
      <div id="exec-results"></div>`;

    const results = c.querySelector('#exec-results');
    const refresh = async () => {
      const select = document.getElementById('exec-pres-id') as HTMLSelectElement;
      const cutoffMonth = parseInt((document.getElementById('exec-cutoff-month') as HTMLSelectElement)?.value || '12', 10);
      const bid = select.value;
      const year = select.options[select.selectedIndex].dataset.year;
      results.innerHTML = `<div class="py-10 text-center"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando ejecución...</div>`;
      try {
        const data = await API.getBudgetExecution(bid, year);
        const rowsWithCut = data.map((l: any) => {
          const mArr = Array.isArray(l.monthly_executed) ? l.monthly_executed : [];
          const execYtd = mArr.slice(0, cutoffMonth).reduce((s: number, v: number) => s + Number(v || 0), 0);
          const expectedYtd = (Number(l.annual_amount || 0) / 12) * cutoffMonth;
          const nature = phBudgetAccountNature(l.expand?.account_id?.code || '');
          return { ...l, execYtd, expectedYtd, nature };
        });

        const incomeRows = rowsWithCut.filter(r => r.nature === 'INCOME');
        const expenseRows = rowsWithCut.filter(r => r.nature !== 'INCOME');
        const renderSection = (title: string, rows: any[], isIncome: boolean) => {
          if (!rows.length) return '';
          const totAnnual = rows.reduce((s, r) => s + Number(r.annual_amount || 0), 0);
          const totExpYtd = rows.reduce((s, r) => s + r.expectedYtd, 0);
          const totExecYtd = rows.reduce((s, r) => s + Math.abs(r.execYtd), 0);
          const totDiff = isIncome ? (totExecYtd - totExpYtd) : (totExpYtd - totExecYtd);
          return `
            <tr style="background:#FBF9F5"><td colspan="6" class="font-bold text-xs uppercase tracking-wider" style="color:#1B4332">${title}</td></tr>
            ${rows.map(l => {
              const execVal = Math.abs(l.execYtd);
              const diff = isIncome ? (execVal - l.expectedYtd) : (l.expectedYtd - execVal);
              const perc = l.expectedYtd > 0 ? (execVal / l.expectedYtd * 100) : 0;
              const color = isIncome
                ? (perc >= 95 ? 'text-green-600' : (perc >= 75 ? 'text-orange-600' : 'text-red-600'))
                : (perc > 100 ? 'text-red-600' : (perc > 90 ? 'text-orange-600' : 'text-green-600'));
              return `
                <tr>
                  <td><span class="font-bold">${l.expand?.account_id?.code}</span> - ${esc(l.expand?.account_id?.name)}</td>
                  <td class="text-right">${fmt(l.annual_amount)}</td>
                  <td class="text-right font-semibold">${fmt(l.expectedYtd)}</td>
                  <td class="text-right font-semibold">${fmt(execVal)}</td>
                  <td class="text-right ${diff < 0 ? 'text-red-600' : 'text-green-600'}">${fmt(diff)}</td>
                  <td class="text-right font-bold ${color}">${perc.toFixed(1)}%</td>
                </tr>`;
            }).join('')}
            <tr class="bg-gray-50 font-bold">
              <td>Subtotal ${title}</td>
              <td class="text-right">${fmt(totAnnual)}</td>
              <td class="text-right">${fmt(totExpYtd)}</td>
              <td class="text-right">${fmt(totExecYtd)}</td>
              <td class="text-right ${totDiff < 0 ? 'text-red-600' : 'text-green-600'}">${fmt(totDiff)}</td>
              <td class="text-right">${totExpYtd > 0 ? ((totExecYtd / totExpYtd) * 100).toFixed(1) + '%' : '—'}</td>
            </tr>`;
        };

        const netExec = incomeRows.reduce((s, r) => s + Math.abs(r.execYtd), 0) - expenseRows.reduce((s, r) => s + Math.abs(r.execYtd), 0);
        results.innerHTML = `
          <div class="bg-white rounded-2xl border overflow-hidden">
            <table class="data-table text-sm">
              <thead>
                <tr>
                  <th>Cuenta</th>
                  <th class="text-right">Presup. Anual</th>
                  <th class="text-right">Esperado YTD (${cutoffMonth}/12)</th>
                  <th class="text-right">Ejecutado YTD</th>
                  <th class="text-right">Variación YTD</th>
                  <th class="text-right">% Ejec. YTD</th>
                </tr>
              </thead>
              <tbody>
                ${renderSection('Ingresos (Clase 4)', incomeRows, true)}
                ${renderSection('Gastos y Costos (Clases 5 y 6)', expenseRows, false)}
                <tr class="font-bold" style="background:#F3F4F6">
                  <td colspan="3">Resultado Neto Ejecutado YTD (Ingresos − Gastos)</td>
                  <td class="text-right ${netExec < 0 ? 'text-red-600' : 'text-green-600'}">${fmt(netExec)}</td>
                  <td colspan="2"></td>
                </tr>
              </tbody>
            </table>
          </div>`;
      } catch (err) { results.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`; }
    };

    document.getElementById('refresh-exec-btn')?.addEventListener('click', refresh);
    document.getElementById('exec-cutoff-month')?.addEventListener('change', refresh);
    refresh();
  } catch (err) { c.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`; }
}

// ══════════════════════════════════════════════════════════════════════════════
// GENERACIÓN Y DESCARGA DE DOCUMENTOS OFICIALES (PDF VECTORIAL ORQUESTADO)
// ══════════════════════════════════════════════════════════════════════════════

async function buildPhStatementData(invoiceId: string, type: 'invoice' | 'statement') {
  const [inv, lines, billingConcepts] = await Promise.all([
    (window as any).pb.get('ph_invoices', invoiceId, { expand: 'property_id,property_id.owner_id' }),
    (window as any).API.getPhInvoiceLines(invoiceId),
    (window as any).API.getPhBillingConcepts(false).catch(() => []),
  ]);
  const prop = inv.expand?.property_id;
  let owner = prop?.expand?.owner_id;
  if (!owner && prop?.owner_id) {
    try {
      owner = await (window as any).pb.get('third_parties', prop.owner_id);
    } catch (_) {}
  }

  let outstandingInvoices: any[] = [];
  if (type === 'statement') {
    try {
      const safePropId = (window as any).pb.escapeFilterValue(inv.property_id);
      const res = await (window as any).pb.listAll('ph_invoices', {
        filter: `property_id="${safePropId}" && id!="${invoiceId}" && status!="paid" && status!="voided" && period < "${inv.period}"`,
        sort: 'period'
      });
      // Deduplicar por período: si existen múltiples registros de un mismo período previo, tomar solo el más reciente
      const byPeriod: Record<string, any> = {};
      (res || []).forEach((r: any) => {
        if (!byPeriod[r.period] || r.number > byPeriod[r.period].number) {
          byPeriod[r.period] = r;
        }
      });
      outstandingInvoices = Object.values(byPeriod);
    } catch (err) {
      console.warn('Error al cargar cartera pendiente:', err);
    }
  }

  const [compName, compNit, compAddress, compPhone, compEmail, compCity, logoBase64, customFooterNote] = await Promise.all([
    (window as any).API.getSetting('company_name').catch(() => 'GRAVY S.A.S'),
    (window as any).API.getSetting('company_nit').catch(() => ''),
    (window as any).API.getSetting('company_address').catch(() => ''),
    (window as any).API.getSetting('company_phone').catch(() => ''),
    (window as any).API.getSetting('company_email').catch(() => ''),
    (window as any).API.getSetting('company_city').catch(() => ''),
    (window as any).API.getSetting('company_logo').catch(() => ''),
    (window as any).API.getSetting('ph_invoice_footer_note').catch(() => ''),
  ]);

  function getCanonicalConceptName(rawDesc: string): string {
    if (!rawDesc) return 'CONCEPTO';
    const str = String(rawDesc).trim();
    const norm = str
      .toLowerCase()
      .replace(/[áàäâ]/g, 'a')
      .replace(/[éèëê]/g, 'e')
      .replace(/[íìïî]/g, 'i')
      .replace(/[óòöô]/g, 'o')
      .replace(/[úùüû]/g, 'u');

    if (
      (norm.includes('interes') && norm.includes('mora')) ||
      norm === 'mora' ||
      norm.startsWith('mora ') ||
      norm.includes('intereses mora')
    ) {
      return 'INTERESES DE MORA';
    }

    if (
      norm.includes('cuota de administracion') ||
      norm.includes('cuota administracion') ||
      norm.includes('cuota ordinaria') ||
      norm === 'administracion'
    ) {
      return 'CUOTA ADMINISTRACION';
    }

    if (
      norm.includes('fondo de imprevistos') ||
      norm.includes('fondo imprevistos')
    ) {
      return 'FONDO DE IMPREVISTOS';
    }

    return str;
  }

  const conceptsById: Record<string, any> = {};
  const conceptsByCanonical: Record<string, any> = {};
  let moraConceptId = '';
  (billingConcepts || []).forEach((c: any) => {
    const code = String(c.code || '').trim().toUpperCase();
    const name = String(c.name || '').trim();
    conceptsById[c.id] = c;
    if (code === 'MORA' || name.toUpperCase().includes('MORA')) {
      moraConceptId = c.id;
    }
    conceptsByCanonical[getCanonicalConceptName(name)] = c.id;
  });

  function resolveConceptGroup(line: any) {
    const rawId = line.concept_id || '';
    const rawDesc = line.description || 'Concepto';
    const canonicalDesc = getCanonicalConceptName(rawDesc);
    const conceptObj = rawId ? conceptsById[rawId] : null;

    const isMoraById = rawId && (rawId === moraConceptId || (conceptObj && (conceptObj.code === 'MORA' || String(conceptObj.name).toUpperCase().includes('MORA'))));
    const isMoraByText = canonicalDesc === 'INTERESES DE MORA';

    if (isMoraById || isMoraByText) {
      return {
        groupKey: '__MORA__',
        conceptId: (conceptObj ? conceptObj.id : moraConceptId) || '',
        description: 'INTERESES DE MORA'
      };
    }

    if (conceptObj) {
      return {
        groupKey: 'ID_' + conceptObj.id,
        conceptId: conceptObj.id,
        description: String(conceptObj.name).toUpperCase()
      };
    }

    if (conceptsByCanonical[canonicalDesc]) {
      const matchedId = conceptsByCanonical[canonicalDesc];
      const matched = conceptsById[matchedId];
      if (matched) {
        return {
          groupKey: 'ID_' + matched.id,
          conceptId: matched.id,
          description: String(matched.name).toUpperCase()
        };
      }
    }

    if (rawId) {
      return {
        groupKey: 'ID_' + rawId,
        conceptId: rawId,
        description: canonicalDesc || String(rawDesc).toUpperCase()
      };
    }

    return {
      groupKey: '__TEXT_' + canonicalDesc,
      conceptId: '',
      description: canonicalDesc || 'CONCEPTO'
    };
  }

  // Agrupar saldos por conceptos (ID-First con respaldo canónico)
  const conceptsMap: Record<string, { conceptId: string; description: string; saldoAnterior: number; cobrosMes: number; saldoActual: number }> = {};
  
  // Cargar cobros del mes
  lines.forEach((l: any) => {
    const group = resolveConceptGroup(l);
    if (!conceptsMap[group.groupKey]) {
      conceptsMap[group.groupKey] = {
        conceptId: group.conceptId,
        description: group.description,
        saldoAnterior: 0,
        cobrosMes: 0,
        saldoActual: 0
      };
    }
    conceptsMap[group.groupKey].cobrosMes += Number(l.amount) || 0;
    conceptsMap[group.groupKey].saldoActual += Number(l.amount) || 0;
  });

  // Consultar el estado de cartera real (pagos contables via tx_lines)
  let unitBalMap: Record<string, any> = {};
  try {
    const balUrl = `${(window as any).pb.baseUrl}/api/ph/unit-balance?propertyId=${encodeURIComponent(inv.property_id)}`;
    const balRes = await fetch(balUrl, { headers: (window as any).pb.headers() });
    if (balRes.ok) {
      const balData = await balRes.json();
      if (Array.isArray(balData?.invoices)) {
        balData.invoices.forEach((b: any) => { unitBalMap[b.invoiceId] = b; });
      }
    }
  } catch (balErr) {
    console.warn('Error al consultar saldo contable de unidad:', balErr);
  }

  // Fallback directo a contabilidad (tx_lines) si el endpoint backend no devolvió datos
  if (Object.keys(unitBalMap).length === 0 && outstandingInvoices.length > 0) {
    try {
      for (const oldInv of outstandingInvoices) {
        const safeInvNum = (window as any).pb.escapeFilterValue(oldInv.number);
        const credits = await (window as any).pb.listAll('tx_lines', {
          filter: `(cross_doc_ref="${safeInvNum}" || cross_doc_ref~"${safeInvNum}-") && credit > 0 && (tx_id.status="active" || tx_id.status="posted")`
        }).catch(() => []);
        const totalPaid = (credits || []).reduce((s: number, c: any) => s + (Number(c.credit) || 0), 0);
        const invTotal = Number(oldInv.total || 0);
        const pendingAmount = Math.max(0, invTotal - totalPaid);
        unitBalMap[oldInv.id] = {
          invoiceId: oldInv.id,
          invoiceNumber: oldInv.number,
          period: oldInv.period,
          total: invTotal,
          paidAmount: totalPaid,
          pendingAmount: pendingAmount,
          isSettled: pendingAmount < 0.01
        };
      }
    } catch (fbErr) {
      console.warn('Error en fallback contable de saldo anterior:', fbErr);
    }
  }

  // 1. Verificar si la unidad tenía paz y salvo o saldo a favor en contabilidad previo al período
  let netAccountingDebt = 999999;
  let totalAdvanceAvailable = 0;
  const asOfDateStr = `${inv.period}-01`;
  try {
    const safePropId = (window as any).pb.escapeFilterValue(inv.property_id);
    const ownerIdSafe = owner?.id ? (window as any).pb.escapeFilterValue(owner.id) : '';
    const [c13Lines, c28Lines] = await Promise.all([
      (window as any).pb.listAll('tx_lines', {
        filter: `account_id.code ~ "13%" && tx_id.status = "active" && tx_id.date < "${asOfDateStr}" && (cross_doc_ref ~ "${safePropId}" || third_party_id = "${ownerIdSafe}")`
      }).catch(() => []),
      (window as any).pb.listAll('tx_lines', {
        filter: `account_id.code ~ "28%" && tx_id.status = "active" && tx_id.date < "${asOfDateStr}" && (cross_doc_ref ~ "${safePropId}" || third_party_id = "${ownerIdSafe}")`
      }).catch(() => [])
    ]);
    const deb13 = (c13Lines || []).reduce((s: number, l: any) => s + (Number(l.debit) || 0) - (Number(l.credit) || 0), 0);
    const cred28 = (c28Lines || []).reduce((s: number, l: any) => s + (Number(l.credit) || 0) - (Number(l.debit) || 0), 0);
    netAccountingDebt = Math.max(0, deb13 - cred28);
    totalAdvanceAvailable = Math.max(0, -deb13) + Math.max(0, cred28);
  } catch (_) {}

  // Si la deuda contable neta antes de este período es 0, no hay saldos anteriores
  const effectiveOutstandingInvoices = (netAccountingDebt < 0.01) ? [] : outstandingInvoices;

  // Cargar saldos anteriores descontando pagos contables reales
  for (const oldInv of effectiveOutstandingInvoices) {
    try {
      const balInfo = unitBalMap[oldInv.id];
      // Si la factura está completamente saldada en contabilidad, NO se arrastra al saldo anterior
      if (balInfo && (balInfo.isSettled || Number(balInfo.pendingAmount || 0) < 0.01)) {
        continue;
      }
      const invTotal = Number(oldInv.total || 0);
      const pendingBalance = balInfo ? Number(balInfo.pendingAmount || 0) : invTotal;
      const proportionFactor = (invTotal > 0.01 && pendingBalance < invTotal) ? (pendingBalance / invTotal) : 1;

      const oldLines = await (window as any).API.getPhInvoiceLines(oldInv.id);
      oldLines.forEach((ol: any) => {
        const fullAmt = Number(ol.amount) || 0;
        const pendingAmt = Math.round(fullAmt * proportionFactor);
        if (pendingAmt < 0.01) return;

        const groupOld = resolveConceptGroup(ol);
        if (!conceptsMap[groupOld.groupKey]) {
          conceptsMap[groupOld.groupKey] = {
            conceptId: groupOld.conceptId,
            description: groupOld.description,
            saldoAnterior: 0,
            cobrosMes: 0,
            saldoActual: 0
          };
        }
        conceptsMap[groupOld.groupKey].saldoAnterior += pendingAmt;
        conceptsMap[groupOld.groupKey].saldoActual += pendingAmt;
      });
    } catch (_) {}
  }

  // ── Sincronización Contable Estricta: Calibrar saldos anteriores con el Libro Auxiliar (netAccountingDebt) ──
  if (netAccountingDebt > 0.01) {
    const rawPriorSum = Object.values(conceptsMap).reduce((s, c) => s + (c.saldoAnterior || 0), 0);
    if (rawPriorSum > 0.01 && Math.abs(rawPriorSum - netAccountingDebt) > 0.01) {
      // Ajustar proporcionalmente cada concepto al saldo real contable para cuadre exacto con el libro auxiliar
      const ratio = netAccountingDebt / rawPriorSum;
      let adjustedSum = 0;
      const priorEntries = Object.keys(conceptsMap).filter(k => conceptsMap[k].saldoAnterior > 0);
      priorEntries.forEach((k, idx) => {
        if (idx === priorEntries.length - 1) {
          const diff = Math.round((netAccountingDebt - adjustedSum) * 100) / 100;
          conceptsMap[k].saldoAnterior = diff;
        } else {
          const adj = Math.round(conceptsMap[k].saldoAnterior * ratio * 100) / 100;
          conceptsMap[k].saldoAnterior = adj;
          adjustedSum += adj;
        }
        conceptsMap[k].saldoActual = Math.round((conceptsMap[k].cobrosMes + conceptsMap[k].saldoAnterior) * 100) / 100;
      });
    } else if (rawPriorSum <= 0.01) {
      // Si la contabilidad refleja deuda anterior pero no se encontraron líneas históricas, asignar al concepto principal
      const adminKey = Object.keys(conceptsMap).find(k => k.includes('ADMIN') || conceptsMap[k].description.includes('ADMIN')) || Object.keys(conceptsMap)[0];
      if (adminKey && conceptsMap[adminKey]) {
        conceptsMap[adminKey].saldoAnterior = netAccountingDebt;
        conceptsMap[adminKey].saldoActual = Math.round((conceptsMap[adminKey].cobrosMes + netAccountingDebt) * 100) / 100;
      }
    }
  } else {
    // Si la deuda contable neta es 0, no puede existir saldo anterior positivo en ningún concepto
    Object.keys(conceptsMap).forEach(k => {
      if (conceptsMap[k].saldoAnterior > 0) {
        conceptsMap[k].saldoActual -= conceptsMap[k].saldoAnterior;
        conceptsMap[k].saldoAnterior = 0;
      }
    });
  }

  // Deducir anticipo aplicado para el período actual si existe saldo a favor acumulado
  const currentMonthCharges = Object.values(conceptsMap).reduce((s, c) => s + c.cobrosMes, 0);
  let advanceAppliedToThisMonth = 0;
  if (totalAdvanceAvailable > 0.01 && currentMonthCharges > 0) {
    advanceAppliedToThisMonth = Math.min(totalAdvanceAvailable, currentMonthCharges);
    const futureRem = Math.max(0, Math.round((totalAdvanceAvailable - advanceAppliedToThisMonth) * 100) / 100);
    const desc = (futureRem > 0.01)
      ? `SALDO A FAVOR APLICADO (ANTICIPO PREVIO - REMANENTE: ${_fmt(futureRem)})`
      : `SALDO A FAVOR APLICADO (ANTICIPO PREVIO)`;

    conceptsMap['__ANTICIPO_APLICADO__'] = {
      conceptId: '',
      description: desc,
      saldoAnterior: -advanceAppliedToThisMonth,
      cobrosMes: 0,
      saldoActual: -advanceAppliedToThisMonth
    };
  }

  // Calcular coberturas de anticipos para períodos futuros
  const futureAdvanceRemaining = Math.max(0, Math.round((totalAdvanceAvailable - advanceAppliedToThisMonth) * 100) / 100);
  const futureAdvances: any[] = [];
  if (futureAdvanceRemaining > 0.01) {
    let curP = getPreviousPeriod(inv.period); // next period logic
    const partsP = inv.period.split('-').map(Number);
    let nextY = partsP[0];
    let nextM = partsP[1] + 1;
    if (nextM > 12) { nextM = 1; nextY++; }
    curP = `${nextY}-${String(nextM).padStart(2, '0')}`;
    let rem = futureAdvanceRemaining;
    const targetQ = currentMonthCharges > 0 ? currentMonthCharges : rem;
    while (rem > 0.01) {
      const qAmt = Math.round(Math.min(rem, targetQ) * 100) / 100;
      const isP = qAmt < targetQ;
      futureAdvances.push({
        period: curP,
        monthName: getMonthNameUpper(curP),
        amount: qAmt,
        isPartial: isP,
        status: isP ? `Abono parcial (${_fmt(qAmt)} de ${_fmt(targetQ)})` : 'Cubierto por anticipado (100%)'
      });
      rem = Math.round((rem - qAmt) * 100) / 100;
      let [pY, pM] = curP.split('-').map(Number);
      pM++;
      if (pM > 12) { pM = 1; pY++; }
      curP = `${pY}-${String(pM).padStart(2, '0')}`;
      if (qAmt >= rem && rem <= 0.01) break;
    }
  }

  const conceptsList = Object.keys(conceptsMap).map(k => conceptsMap[k]);
  conceptsList.sort((a, b) => {
    const nameA = a.description.toUpperCase();
    const nameB = b.description.toUpperCase();
    const isAntA = nameA.includes('ANTICIPO') || nameA.includes('SALDO A FAVOR');
    const isAntB = nameB.includes('ANTICIPO') || nameB.includes('SALDO A FAVOR');
    if (isAntA && !isAntB) return 1;
    if (!isAntA && isAntB) return -1;

    if (nameA.includes('ADMIN') && !nameB.includes('ADMIN')) return -1;
    if (!nameA.includes('ADMIN') && nameB.includes('ADMIN')) return 1;
    if (nameA.includes('MORA') && !nameB.includes('MORA')) return 1;
    if (!nameA.includes('MORA') && nameB.includes('MORA')) return -1;
    return nameA.localeCompare(nameB, 'es');
  });

  const totalActual = conceptsList.reduce((s, c) => s + c.saldoActual, 0);

  function getPreviousPeriod(p: string): string {
    if (!p || typeof p !== 'string') return '';
    const parts = p.split('-');
    let y = parseInt(parts[0], 10);
    let m = parseInt(parts[1], 10) - 1;
    if (m < 1) {
      m = 12;
      y -= 1;
    }
    return `${y}-${String(m).padStart(2, '0')}`;
  }

  function getMonthNameUpper(p: string) {
    if (!p) return '';
    const parts = p.split('-');
    const m = parseInt(parts[1], 10) || 1;
    const months = ['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
    return months[m - 1] || '';
  }

  const prevPeriod = getPreviousPeriod(inv.period);
  const prevMonthName = getMonthNameUpper(prevPeriod);
  let prevMonthUnitRecaudo = 0;
  let prevMonthTotalRecaudo = 0;

  if (prevPeriod) {
    try {
      const safePropId = (window as any).pb.escapeFilterValue(inv.property_id);
      const ownerId = prop?.owner_id || owner?.id || '';
      const safeOwnerId = ownerId ? (window as any).pb.escapeFilterValue(ownerId) : '';
      const prevStart = `${prevPeriod}-01`;
      const prevEnd = `${prevPeriod}-31`;

      // 1. Recaudo real de la unidad en el mes anterior (consultar transacciones activas de recaudo RC)
      try {
        let filterTx = `date >= "${prevStart}" && date <= "${prevEnd}" && status="active" && (number ~ "RC-" || teso_mode != "")`;
        if (safeOwnerId) {
          filterTx += ` && (third_party_id="${safeOwnerId}" || teso_params~"${safePropId}")`;
        } else {
          filterTx += ` && teso_params~"${safePropId}"`;
        }
        const rcs = await (window as any).pb.listAll('transactions', { filter: filterTx }).catch(() => []);
        for (const tx of (rcs || [])) {
          let amt = 0;
          try {
            const p = JSON.parse(tx.teso_params || '{}');
            if (p.amount) amt = Number(p.amount) || 0;
          } catch (_) {}
          if (amt <= 0 && tx.id) {
            const lines = await (window as any).pb.listAll('tx_lines', {
              filter: `tx_id="${tx.id}" && credit > 0`,
              expand: 'account_id'
            }).catch(() => []);
            amt = (lines || []).reduce((s: number, l: any) => {
              const code = String(l.expand?.account_id?.code || l.account_code || '');
              if (!code || code.startsWith('13')) {
                return s + (Number(l.credit) || 0);
              }
              return s;
            }, 0);
          }
          prevMonthUnitRecaudo += amt;
        }
      } catch (eTx) {
        console.warn('Error al consultar transacciones de recaudo de unidad:', eTx);
      }

      // 2. Fallback a créditos contables en cuenta 13 del mes anterior (pagos reales en contabilidad)
      if (prevMonthUnitRecaudo <= 0) {
        try {
          const payLines = await (window as any).pb.listAll('tx_lines', {
            filter: `account_id.code ~ "13%" && tx_id.status = "active" && tx_id.date >= "${prevStart}" && tx_id.date <= "${prevEnd}" && credit > 0 && (cross_doc_ref ~ "${safePropId}" || third_party_id = "${safeOwnerId}")`
          }).catch(() => []);
          const payAmt = (payLines || []).reduce((s: number, l: any) => s + (Number(l.credit) || 0), 0);
          if (payAmt > 0) {
            prevMonthUnitRecaudo = payAmt;
          }
        } catch (_) {}
      }

      // 2. Recaudo total de la copropiedad en el mes anterior
      try {
        const allRcs = await (window as any).pb.listAll('transactions', {
          filter: `date >= "${prevStart}" && date <= "${prevEnd}" && status="active" && (number ~ "RC-" || teso_mode != "")`
        }).catch(() => []);
        if (allRcs && allRcs.length > 0) {
          for (const tx of allRcs) {
            try {
              const p = JSON.parse(tx.teso_params || '{}');
              if (p.amount) prevMonthTotalRecaudo += Number(p.amount) || 0;
              else if (tx.total) prevMonthTotalRecaudo += Number(tx.total) || 0;
            } catch (_) {
              if (tx.total) prevMonthTotalRecaudo += Number(tx.total) || 0;
            }
          }
        }
      } catch (eAll) {
        console.warn('Error al consultar recaudo total del mes:', eAll);
      }

      if (prevMonthTotalRecaudo <= 0) {
        const allPrevPaid = await (window as any).pb.listAll('ph_invoices', {
          filter: `period="${prevPeriod}" && status="paid"`
        }).catch(() => []);
        if (allPrevPaid && allPrevPaid.length > 0) {
          prevMonthTotalRecaudo = allPrevPaid.reduce((sum: number, x: any) => sum + (Number(x.total) || 0), 0);
        }
      }
    } catch (err) {
      console.warn('Error al calcular recaudos del mes anterior:', err);
    }
  }

  const ownerDocNumber = owner?.doc_number ? (owner.doc_number + (owner.dv ? '-' + owner.dv : '')) : (owner?.nit || owner?.document || '—');
  const numberText = inv.number || 'cuenta';
  const rawUnit = prop?.name || prop?.code || 'Unidad';
  const cleanUnit = rawUnit.replace(/[^a-zA-Z0-9_\-]/g, '_');
  const filename = `${type === 'statement' ? 'EstadoCuenta' : 'CuentaCobro'}_${numberText}_${cleanUnit}`;

  const notes = (inv.notes || customFooterNote || 'CONSIGNAR EN LAS CUENTAS BANCARIAS AUTORIZADAS DE LA COPROPIEDAD INDICANDO LA REFERENCIA DE UNIDAD PARA RECAUDO.').trim();

  return {
    filename,
    statementData: {
      companyName: compName,
      companyNit: compNit,
      companyAddress: compAddress,
      companyPhone: compPhone,
      companyEmail: compEmail,
      companyCity: compCity,
      companyLogo: logoBase64,
      docType: type,
      docNumber: numberText,
      period: inv.period,
      date: inv.date,
      dueDate: inv.due_date || inv.date,
      propertyName: prop?.name || prop?.code || 'Unidad',
      propertyCode: prop?.code || '',
      propertyArea: prop?.area_m2 || prop?.area || '',
      propertyCoef: prop?.coef_participacion ? `${prop.coef_participacion}%` : '',
      propertyMatricula: prop?.matricula || '',
      ownerName: owner?.name || 'Copropietario',
      ownerNit: ownerDocNumber,
      ownerDocNumber,
      ownerAddress: owner?.address || '',
      ownerPhone: owner?.phone || owner?.celular || '—',
      ownerEmail: owner?.email || owner?.correo || '—',
      conceptsList,
      totalActual,
      notes,
      previousBalance: totalAdvanceAvailable > 0.01 ? -totalAdvanceAvailable : (netAccountingDebt > 0.01 && netAccountingDebt < 900000000 ? netAccountingDebt : 0),
      totalAdvanceAvailable,
      advanceAppliedToThisMonth,
      prevMonthUnitRecaudo,
      prevMonthTotalRecaudo,
      prevMonthName,
      futureAdvances,
      futureAdvanceRemaining
    }
  };
}

async function printPhInvoice(invoiceId: string, type: 'invoice' | 'statement') {
  try {
    (window as any).showToast('Generando documento oficial en PDF...', 'info');
    const { filename, statementData } = await buildPhStatementData(invoiceId, type);
    
    // Generar PDF vectorial idéntico al enviado por correo
    let pdfBase64 = '';
    try {
      const directRes = await (window as any).API.generatePhStatementPdfDirect(statementData, filename);
      if (directRes && directRes.pdfBase64) {
        pdfBase64 = directRes.pdfBase64;
      }
    } catch (directErr) {
      console.warn('Fallo generación directa orquestador, intentando fallback backend:', directErr);
      const backendRes = await (window as any).API.downloadPhInvoicePdf(invoiceId, type);
      if (backendRes && backendRes.pdfBase64) {
        pdfBase64 = backendRes.pdfBase64;
      }
    }

    if (!pdfBase64) {
      throw new Error('No se pudo generar el archivo PDF oficial.');
    }

    const byteCharacters = atob(pdfBase64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);
    window.open(blobUrl, '_blank');
    (window as any).showToast('Documento PDF oficial abierto en nueva pestaña.', 'success');
  } catch (err: any) {
    console.error('Error al imprimir documento PDF:', err);
    (window as any).showToast('Error al generar PDF: ' + (err.message || err), 'error');
  }
}

async function openPhInvoiceEmailModal(invoiceId: string) {
  try {
    const inv = await (window as any).pb.get('ph_invoices', invoiceId, { expand: 'property_id,property_id.owner_id' });
    const prop = inv.expand?.property_id;
    const owner = prop?.expand?.owner_id;
    const defaultEmail = owner?.email || owner?.correo || '';

    (window as any).openModal(
      'Enviar Documento por Correo',
      `<div class="space-y-4">
        <p class="text-xs text-gray-500">Envía la factura o estado de cuenta al propietario de la unidad <strong>${(window as any).esc(prop?.name || '')}</strong>.</p>
        <div class="p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-700 flex items-center gap-2">
          <i class="fas fa-file-pdf text-red-500 text-base"></i>
          <span>Se adjuntará automáticamente el archivo <strong>PDF oficial</strong> de cobro en el correo.</span>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Correo Destinatario <span class="text-red-500">*</span></label>
          <input id="ph-email-dest" type="email" class="form-input" value="${(window as any).esc(defaultEmail)}" placeholder="correo@ejemplo.com">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Tipo de Documento</label>
          <select id="ph-email-type" class="form-input" disabled>
            <option value="statement" selected>Estado de Cuenta Completo (Incluye Cartera y Saldos Anteriores)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Asunto Personalizado (Opcional)</label>
          <input id="ph-email-subject" class="form-input" placeholder="Asunto predeterminado del sistema">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Mensaje Corto (Opcional)</label>
          <textarea id="ph-email-msg" class="form-input" rows="2" placeholder="Se enviará junto al cobro..."></textarea>
        </div>
      </div>`,
      `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="ph-email-send-btn"><i class="fas fa-paper-plane mr-1"></i> Enviar</button>`
    );

    setTimeout(() => {
      document.getElementById('ph-email-send-btn')?.addEventListener('click', async () => {
        const dest = (document.getElementById('ph-email-dest') as HTMLInputElement)?.value.trim();
        const type = (document.getElementById('ph-email-type') as HTMLSelectElement)?.value;
        const subject = (document.getElementById('ph-email-subject') as HTMLInputElement)?.value.trim();
        const message = (document.getElementById('ph-email-msg') as HTMLTextAreaElement)?.value.trim();

        if (!dest) {
          (window as any).showToast('El correo destinatario es obligatorio.', 'warning');
          return;
        }

        const btn = document.getElementById('ph-email-send-btn') as HTMLButtonElement;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Enviando...';

        try {
          const res = await (window as any).API.sendPhInvoiceEmail(invoiceId, type, dest, subject, message);
          (window as any).showToast(res.message || 'Correo enviado exitosamente', 'success');
          (window as any).closeModal();
        } catch (err: any) {
          (window as any).showToast(err.message || 'Error al enviar correo', 'error');
          btn.disabled = false;
          btn.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Enviar';
        }
      });
    }, 40);

  } catch (err: any) {
    (window as any).showToast('Error al cargar datos de contacto: ' + err.message, 'error');
  }
}

async function openPhDownloadPdfModal(invoiceId: string) {
  await executePhInvoicePdfDownload(invoiceId, 'statement');
}

async function executePhInvoicePdfDownload(invoiceId: string, type: 'invoice' | 'statement') {
  try {
    (window as any).showToast('Generando y descargando PDF oficial...', 'info');
    const { filename, statementData } = await buildPhStatementData(invoiceId, type);

    let pdfBase64 = '';
    let finalFilename = filename ? `${filename}.pdf` : `Factura_${invoiceId}.pdf`;

    try {
      const directRes = await (window as any).API.generatePhStatementPdfDirect(statementData, filename);
      if (directRes && directRes.pdfBase64) {
        pdfBase64 = directRes.pdfBase64;
        if (directRes.filename) finalFilename = directRes.filename.endsWith('.pdf') ? directRes.filename : `${directRes.filename}.pdf`;
      }
    } catch (directErr) {
      console.warn('Fallo generación directa orquestador, intentando fallback backend:', directErr);
      const backendRes = await (window as any).API.downloadPhInvoicePdf(invoiceId, type);
      if (backendRes && backendRes.pdfBase64) {
        pdfBase64 = backendRes.pdfBase64;
        if (backendRes.filename) finalFilename = backendRes.filename.endsWith('.pdf') ? backendRes.filename : `${backendRes.filename}.pdf`;
      }
    }

    if (!pdfBase64) {
      throw new Error('No se pudo generar el archivo PDF oficial desde el orquestador.');
    }

    const byteCharacters = atob(pdfBase64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'application/pdf' });

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = finalFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    (window as any).showToast('Archivo PDF oficial descargado exitosamente.', 'success');
  } catch (err: any) {
    console.error('[GRAVY PH DOWNLOAD PDF ERROR]', err);
    (window as any).showToast('Error al descargar PDF: ' + (err.message || err), 'error');
  }
}

async function openPhBulkPdfModal() {
  const filterInput = document.getElementById('ph-period-filter') as HTMLInputElement;
  const initialPeriod = (filterInput && filterInput.value ? filterInput.value.trim() : '') || currentPeriod();

  (window as any).openModal(
    'Imprimir Período en PDF (Lote Unificado)',
    `<div class="space-y-4">
      <p class="text-sm text-gray-600">
        Esta utilidad compila todas las facturas activas del período en un <strong>único documento PDF multipágina</strong> (1 página tamaño Carta por unidad), en orden correlativo, listo para impresión masiva inmediata con <code>Ctrl + P</code>.
      </p>
      <div class="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-800 flex items-center gap-2">
        <i class="fas fa-print text-blue-600 text-base"></i>
        <span>Ideal para la entrega física de cuentas de cobro en portería o casilleros sin necesidad de imprimir unidad por unidad.</span>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div class="form-group mb-0">
          <label class="form-label">Período de Facturación</label>
          <input id="ph-bulk-pdf-period" type="month" class="form-input" value="${(window as any).esc(initialPeriod)}" disabled>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Tipo de Documento</label>
          <select id="ph-bulk-pdf-type" class="form-input" disabled>
            <option value="statement" selected>Estados de Cuenta Integrales (Con Cartera / Saldos Anteriores)</option>
          </select>
        </div>
      </div>
      
      <!-- Estado y progreso -->
      <div id="ph-bulk-pdf-status" class="hidden text-xs font-semibold text-blue-600 flex items-center gap-2 p-3 rounded-lg bg-blue-50 border border-blue-100">
        <i class="fas fa-spinner fa-spin text-base"></i>
        <span>El orquestador está compilando el archivo PDF unificado en alta fidelidad... Por favor espere unos segundos.</span>
      </div>
    </div>`,
    `<button class="btn btn-outline" id="ph-bulk-pdf-cancel" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-bulk-pdf-download-btn"><i class="fas fa-download mr-1"></i> Descargar PDF Unificado</button>`
  );

  setTimeout(() => {
    document.getElementById('ph-bulk-pdf-download-btn')?.addEventListener('click', async () => {
      const modalPeriodInput = document.getElementById('ph-bulk-pdf-period') as HTMLInputElement;
      const pagePeriodInput = document.getElementById('ph-period-filter') as HTMLInputElement;
      const effectivePeriod = (modalPeriodInput && modalPeriodInput.value ? modalPeriodInput.value.trim() : '') ||
                              (pagePeriodInput && pagePeriodInput.value ? pagePeriodInput.value.trim() : '') ||
                              initialPeriod ||
                              currentPeriod();

      if (!effectivePeriod) {
        (window as any).showToast('Por favor seleccione un período válido.', 'error');
        return;
      }

      const type = 'statement';
      const downloadBtn = document.getElementById('ph-bulk-pdf-download-btn') as HTMLButtonElement;
      const cancelBtn = document.getElementById('ph-bulk-pdf-cancel') as HTMLButtonElement;
      const statusBox = document.getElementById('ph-bulk-pdf-status');

      downloadBtn.disabled = true;
      downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Generando PDF...';
      cancelBtn.disabled = true;
      if (statusBox) statusBox.classList.remove('hidden');

      try {
        (window as any).showToast('Compilando lote de facturas en PDF...', 'info');
        const res = await (window as any).API.downloadPhPeriodPdf(effectivePeriod, type);

        if (res && res.success && res.pdfBase64) {
          const byteCharacters = atob(res.pdfBase64);
          const byteNumbers = new Array(byteCharacters.length);
          for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
          }
          const byteArray = new Uint8Array(byteNumbers);
          const blob = new Blob([byteArray], { type: 'application/pdf' });

          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = res.filename || `Facturas_Copropiedad_${effectivePeriod}.pdf`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);

          (window as any).showToast(`PDF unificado descargado exitosamente (${res.totalInvoices || 'todas las'} unidades compiladas).`, 'success');
          (window as any).closeModal();
          return;
        }

        throw new Error(res?.message || 'No se recibió el archivo PDF consolidado desde el servidor.');
      } catch (err: any) {
        console.error('[GRAVY PH BULK PDF ERROR]', err);
        (window as any).showToast(err.message || 'Error al generar el PDF unificado', 'error');
        downloadBtn.disabled = false;
        downloadBtn.innerHTML = '<i class="fas fa-download mr-1"></i> Descargar PDF Unificado';
        cancelBtn.disabled = false;
        if (statusBox) statusBox.classList.add('hidden');
      }
    });
  }, 40);
}

async function openPhBulkEmailModal() {
  const filterInput = document.getElementById('ph-period-filter') as HTMLInputElement;
  const initialPeriod = (filterInput && filterInput.value ? filterInput.value.trim() : '') || currentPeriod();

  // Consultar configuración guardada de plantillas y muestra de datos reales
  let savedSubject = '';
  let savedBody = '';
  let savedNotice = '';
  let companyName = 'Copropiedad';
  let sampleInv: any = null;
  let initialTotalCount = 0;
  let initialPendingCount = 0;

  try {
    const [subRes, bodyRes, notRes, compRes, invsRes] = await Promise.all([
      (window as any).API.getSetting('ph_email_template_invoice_subject').catch(() => ''),
      (window as any).API.getSetting('ph_email_template_invoice_body').catch(() => ''),
      (window as any).API.getSetting('ph_email_monthly_notice').catch(() => ''),
      (window as any).API.getSetting('company_name').catch(() => 'Copropiedad'),
      (window as any).API.getPhInvoices({
        filter: `period="${(window as any).pb.escapeFilterValue(initialPeriod)}" && status != 'voided'`,
        perPage: 500,
        expand: 'property_id,property_id.owner_id'
      }).catch(() => ({ items: [] }))
    ]);
    savedSubject = subRes || '';
    savedBody = bodyRes || '';
    savedNotice = notRes || '';
    companyName = compRes || 'Copropiedad';
    if (invsRes && invsRes.items && invsRes.items.length > 0) {
      sampleInv = invsRes.items[0];
      initialTotalCount = invsRes.items.length;
      initialPendingCount = invsRes.items.filter((i: any) => !i.email_sent && i.email_status !== 'sent').length;
    }
  } catch (_) {}

  const defaultSubject = savedSubject || '{copropiedad} — Estado de Cuenta {periodo} — Unidad {unidad}';
  const defaultBody = savedBody || `Estimado(a) {propietario},\n\nLe compartimos su estado de cuenta integral correspondiente al período {periodo} para la unidad {unidad}.\n\n{aviso_adicional}\n\nAdjunto a este correo encontrará su documento oficial en formato PDF.\n\nInstrucciones de Pago:\n{instrucciones_pago}\n\nAgradecemos realizar su pago oportunamente.\nAtentamente,\nAdministración {copropiedad}`;
  const defaultNotice = savedNotice || '';

  (window as any).openModal(
    'Envío Masivo por Correo (Con PDF Adjunto)',
    `<div class="space-y-4">
      <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-center gap-2">
        <i class="fas fa-shield-alt text-amber-600 text-base"></i>
        <span>El proceso aplicará la plantilla personalizada y control de ráfagas (rate limiting) para garantizar la compatibilidad con el servidor <strong>SMTP de Gmail</strong> sin bloqueos.</span>
      </div>

      <!-- Selector de Período y Documento -->
      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label font-semibold">Período</label>
          <input id="ph-bulk-email-period" type="month" class="form-input" value="${(window as any).esc(initialPeriod)}" disabled>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-semibold">Tipo de Documento</label>
          <select id="ph-bulk-email-type" class="form-input" disabled>
            <option value="statement" selected>Estado de Cuenta Integral (Con Cartera y Saldos Anteriores)</option>
          </select>
        </div>
      </div>

      <!-- Pestañas del Modal -->
      <div class="flex border-b border-gray-200 text-xs font-semibold gap-4">
        <button type="button" id="ph-bulk-tab-edit-btn" class="pb-2 text-blue-600 border-b-2 border-blue-600 flex items-center gap-1 cursor-pointer">
          <i class="fas fa-pen-to-square"></i> Mensaje y Parámetros
        </button>
        <button type="button" id="ph-bulk-tab-prev-btn" class="pb-2 text-gray-500 hover:text-gray-700 flex items-center gap-1 cursor-pointer">
          <i class="fas fa-eye"></i> Vista Previa Simulada
        </button>
      </div>

      <!-- Pestaña 1: Editor -->
      <div id="ph-bulk-pane-edit" class="space-y-3">
        <div class="form-group mb-0">
          <label class="form-label font-semibold">Asunto del Correo (Con Tokens)</label>
          <input id="ph-bulk-email-subject" class="form-input font-mono text-xs" value="${(window as any).esc(defaultSubject)}" placeholder="Asunto...">
        </div>

        <!-- Chips interactivos de tokens -->
        <div class="p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs">
          <span class="font-bold text-gray-700 block mb-1"><i class="fas fa-tags mr-1"></i>Insertar variable en el campo activo:</span>
          <div class="flex flex-wrap gap-1" id="ph-bulk-email-tokens">
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{propietario}">{propietario}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{unidad}">{unidad}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{periodo}">{periodo}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{numero_factura}">{numero_factura}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{total_pagar}">{total_pagar}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{fecha_vencimiento}">{fecha_vencimiento}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-800 font-mono font-bold hover:bg-amber-200 transition cursor-pointer" data-token="{aviso_adicional}">📢 {aviso_adicional}</button>
          </div>
        </div>

        <div class="form-group mb-0">
          <label class="form-label font-semibold">
            <span class="text-amber-600 mr-1">📢</span>Aviso / Circular Especial del Mes (Opcional)
          </label>
          <textarea id="ph-bulk-email-notice" class="form-input font-sans text-xs bg-amber-50/50 border-amber-200" rows="2" style="resize:vertical;"
            placeholder="Ej: Recuerde la asamblea extraordinaria de copropietarios convocada para el sábado 28 de marzo...">${(window as any).esc(defaultNotice)}</textarea>
          <p class="text-xs text-amber-700 mt-0.5">Se resalta en el correo como comunicado oficial o sustituye el token {aviso_adicional}.</p>
        </div>

        <div class="form-group mb-0">
          <label class="form-label font-semibold">Cuerpo / Mensaje del Correo</label>
          <textarea id="ph-bulk-email-message" class="form-input font-sans text-xs" rows="5" style="resize:vertical;"
            placeholder="Texto que recibirá el copropietario...">${(window as any).esc(defaultBody)}</textarea>
        </div>

        <!-- Filtro inteligente para reanudar envíos pendientes -->
        <div class="p-2.5 rounded-lg bg-blue-50/80 border border-blue-200 text-xs mt-1">
          <label class="flex items-center gap-2 cursor-pointer font-semibold text-blue-950 select-none">
            <input type="checkbox" id="ph-bulk-email-only-pending" checked class="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer" />
            <span><i class="fas fa-filter text-blue-600 mr-1"></i> Omitir facturas ya enviadas exitosamente <span class="font-normal text-blue-700">(Reanudar solo pendientes del período)</span></span>
          </label>
        </div>
      </div>

      <!-- Pestaña 2: Vista Previa Simulada -->
      <div id="ph-bulk-pane-prev" class="hidden border rounded-xl p-3.5 bg-gray-50 border-gray-200 space-y-2.5">
        <div class="text-xs text-gray-500 font-semibold border-b pb-1.5 flex justify-between">
          <span>Vista Previa con datos de: <strong id="ph-prev-unit-label" class="text-blue-600">${sampleInv?.expand?.property_id?.name || 'Unidad de Ejemplo'}</strong></span>
          <span class="text-green-600"><i class="fas fa-paperclip"></i> PDF adjunto incluido</span>
        </div>
        <div class="bg-white p-3 rounded-lg border border-gray-200 text-xs space-y-2">
          <div><strong class="text-gray-500">Asunto:</strong> <span id="ph-prev-subject" class="font-bold text-gray-800"></span></div>
          <hr class="border-gray-100">
          <div id="ph-prev-notice-box" class="hidden p-2.5 rounded bg-amber-50 border-l-4 border-amber-500 text-amber-900 text-xs">
            <strong class="block text-amber-800 mb-0.5">📢 AVISO IMPORTANTE DE LA ADMINISTRACIÓN</strong>
            <span id="ph-prev-notice-text"></span>
          </div>
          <div id="ph-prev-body" class="text-gray-700 whitespace-pre-line leading-relaxed"></div>
        </div>
      </div>
      
      <!-- Panel de Registro / Progreso -->
      <div id="ph-bulk-email-progress-container" class="hidden border rounded-xl p-3 bg-gray-50" style="border-color:#e2e8f0;">
        <div class="flex justify-between items-center mb-2">
          <span class="text-xs font-bold text-gray-500 uppercase">Estado del Envío</span>
          <span id="ph-bulk-email-progress-counts" class="text-xs font-bold text-blue-600">${initialPendingCount} / ${initialTotalCount} Pendientes</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5 mb-3 overflow-hidden">
          <div id="ph-bulk-email-progress-bar" class="bg-blue-600 h-2.5 rounded-full transition-all duration-300" style="width: 0%"></div>
        </div>
        <div id="ph-bulk-email-log" class="text-xs font-mono bg-white border p-2 rounded-lg overflow-y-auto max-h-36 space-y-1" style="height: 120px; border-color:#e2e8f0;">
          <p class="text-gray-400">${initialTotalCount > 0 ? (initialPendingCount > 0 ? `Listo para enviar ${initialPendingCount} facturas pendientes.` : `Todas las facturas (${initialTotalCount}) de este período ya fueron enviadas.`) : `No se encontraron facturas activas para el período seleccionado.`}</p>
        </div>
      </div>
    </div>`,
    `<button class="btn btn-outline" id="ph-bulk-email-cancel" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-bulk-email-confirm-btn"><i class="fas fa-mail-bulk mr-1"></i> Iniciar Envío Masivo</button>`
  );

  setTimeout(() => {
    // Manejo de inserción de tokens con click en chips
    let lastFocusedBulkInput: HTMLInputElement | HTMLTextAreaElement | null = document.getElementById('ph-bulk-email-message') as HTMLTextAreaElement;
    ['ph-bulk-email-subject', 'ph-bulk-email-notice', 'ph-bulk-email-message'].forEach(id => {
      document.getElementById(id)?.addEventListener('focus', (e) => {
        lastFocusedBulkInput = e.target as any;
      });
    });

    document.querySelectorAll('#ph-bulk-email-tokens .ph-bulk-token').forEach(btn => {
      btn.addEventListener('click', () => {
        const token = btn.getAttribute('data-token');
        if (!token || !lastFocusedBulkInput) return;
        const start = lastFocusedBulkInput.selectionStart || 0;
        const end = lastFocusedBulkInput.selectionEnd || 0;
        const text = lastFocusedBulkInput.value;
        lastFocusedBulkInput.value = text.substring(0, start) + token + text.substring(end);
        lastFocusedBulkInput.focus();
        lastFocusedBulkInput.selectionStart = lastFocusedBulkInput.selectionEnd = start + token.length;
      });
    });

    // Pestañas (Editar vs Vista Previa)
    const tabEditBtn = document.getElementById('ph-bulk-tab-edit-btn');
    const tabPrevBtn = document.getElementById('ph-bulk-tab-prev-btn');
    const paneEdit = document.getElementById('ph-bulk-pane-edit');
    const panePrev = document.getElementById('ph-bulk-pane-prev');

    const updatePreview = () => {
      const subjTpl = (document.getElementById('ph-bulk-email-subject') as HTMLInputElement)?.value || '';
      const bodyTpl = (document.getElementById('ph-bulk-email-message') as HTMLTextAreaElement)?.value || '';
      const noticeVal = (document.getElementById('ph-bulk-email-notice') as HTMLTextAreaElement)?.value.trim() || '';

      const prop = sampleInv?.expand?.property_id;
      const owner = prop?.expand?.owner_id;

      const dummyCtx: Record<string, string> = {
        '{propietario}': owner?.name || 'Carlos Alberto Gómez',
        '{unidad}': prop?.name || 'Apto 302 - Torre A',
        '{periodo}': (window as any).fmtPeriod(initialPeriod),
        '{numero_factura}': sampleInv?.number || 'CC-2026-0001',
        '{total_mes}': (window as any).fmt(sampleInv?.total || 245000),
        '{saldo_anterior}': '$ 0',
        '{total_pagar}': (window as any).fmt(sampleInv?.total || 245000),
        '{fecha_vencimiento}': sampleInv?.due_date ? (window as any).fmtDate(sampleInv.due_date) : '15/03/2026',
        '{copropiedad}': companyName || 'Copropiedad',
        '{instrucciones_pago}': 'Consignar a la Cuenta de Ahorros Bancolombia No. 123-456789-00 a nombre de la copropiedad.',
        '{aviso_adicional}': noticeVal
      };

      let simSubj = subjTpl;
      let simBody = bodyTpl;
      Object.keys(dummyCtx).forEach(k => {
        const re = new RegExp(k, 'gi');
        simSubj = simSubj.replace(re, dummyCtx[k]);
        simBody = simBody.replace(re, dummyCtx[k]);
      });

      const prevSubjElem = document.getElementById('ph-prev-subject');
      const prevBodyElem = document.getElementById('ph-prev-body');
      const prevNoticeBox = document.getElementById('ph-prev-notice-box');
      const prevNoticeText = document.getElementById('ph-prev-notice-text');

      if (prevSubjElem) prevSubjElem.textContent = simSubj;
      if (prevBodyElem) prevBodyElem.textContent = simBody;

      if (noticeVal && !bodyTpl.includes('{aviso_adicional}')) {
        if (prevNoticeBox) prevNoticeBox.classList.remove('hidden');
        if (prevNoticeText) prevNoticeText.textContent = noticeVal;
      } else {
        if (prevNoticeBox) prevNoticeBox.classList.add('hidden');
      }
    };

    tabEditBtn?.addEventListener('click', () => {
      tabEditBtn.className = 'pb-2 text-blue-600 border-b-2 border-blue-600 flex items-center gap-1 cursor-pointer';
      tabPrevBtn!.className = 'pb-2 text-gray-500 hover:text-gray-700 flex items-center gap-1 cursor-pointer';
      paneEdit?.classList.remove('hidden');
      panePrev?.classList.add('hidden');
    });

    tabPrevBtn?.addEventListener('click', () => {
      tabPrevBtn.className = 'pb-2 text-blue-600 border-b-2 border-blue-600 flex items-center gap-1 cursor-pointer';
      tabEditBtn!.className = 'pb-2 text-gray-500 hover:text-gray-700 flex items-center gap-1 cursor-pointer';
      panePrev?.classList.remove('hidden');
      paneEdit?.classList.add('hidden');
      updatePreview();
    });

    // Acción de envío masivo
    document.getElementById('ph-bulk-email-confirm-btn')?.addEventListener('click', async () => {
      const modalPeriodInput = document.getElementById('ph-bulk-email-period') as HTMLInputElement;
      const pagePeriodInput = document.getElementById('ph-period-filter') as HTMLInputElement;
      const effectivePeriod = (modalPeriodInput && modalPeriodInput.value ? modalPeriodInput.value.trim() : '') ||
                              (pagePeriodInput && pagePeriodInput.value ? pagePeriodInput.value.trim() : '') ||
                              initialPeriod ||
                              currentPeriod();

      if (!effectivePeriod) {
        (window as any).showToast('Por favor seleccione un período válido.', 'error');
        return;
      }

      const type = 'statement';
      const subject = (document.getElementById('ph-bulk-email-subject') as HTMLInputElement)?.value.trim();
      const message = (document.getElementById('ph-bulk-email-message') as HTMLTextAreaElement)?.value.trim();
      const notice = (document.getElementById('ph-bulk-email-notice') as HTMLTextAreaElement)?.value.trim();
      const onlyPending = (document.getElementById('ph-bulk-email-only-pending') as HTMLInputElement)?.checked ?? true;
      
      const confirmBtn = document.getElementById('ph-bulk-email-confirm-btn') as HTMLButtonElement;
      const cancelBtn = document.getElementById('ph-bulk-email-cancel') as HTMLButtonElement;
      const progressContainer = document.getElementById('ph-bulk-email-progress-container') as HTMLDivElement;
      const progressCounts = document.getElementById('ph-bulk-email-progress-counts') as HTMLSpanElement;
      const progressBar = document.getElementById('ph-bulk-email-progress-bar') as HTMLDivElement;
      const log = document.getElementById('ph-bulk-email-log') as HTMLDivElement;

      confirmBtn.disabled = true;
      cancelBtn.disabled = true;
      progressContainer.classList.remove('hidden');
      log.innerHTML = `<p class="text-blue-500 font-bold"><i class="fas fa-spinner fa-spin mr-1"></i> Consultando facturas del período ${effectivePeriod}...</p>`;

      try {
        // 1. Consultar facturas activas del período
        const allInvsRes = await (window as any).API.getPhInvoices({
          filter: `period="${(window as any).pb.escapeFilterValue(effectivePeriod)}" && status != 'voided'`,
          perPage: 1000,
          sort: 'number'
        });
        
        const allInvoices = (allInvsRes && allInvsRes.items) ? allInvsRes.items : [];
        if (!allInvoices.length) {
          log.innerHTML = `<div class="p-3 bg-amber-50 border-l-4 border-amber-500 text-amber-900 rounded text-xs font-semibold">
            <i class="fas fa-exclamation-triangle text-amber-600 mr-1.5"></i> No se encontraron facturas activas para el período <strong>${effectivePeriod}</strong>.<br>
            <span class="text-gray-600 font-normal">Por favor verifique que la facturación de dicho mes ya haya sido emitida en el módulo.</span>
          </div>`;
          (window as any).showToast(`No hay facturas activas para el período ${effectivePeriod}.`, 'warning');
          confirmBtn.disabled = false;
          confirmBtn.innerHTML = '<i class="fas fa-mail-bulk mr-1"></i> Iniciar Envío Masivo';
          cancelBtn.disabled = false;
          return;
        }

        // 2. Filtrar si onlyPending está activo
        let targetInvoices = allInvoices;
        if (onlyPending) {
          targetInvoices = allInvoices.filter((inv: any) => !inv.email_sent && inv.email_status !== 'sent');
        }

        if (!targetInvoices.length) {
          progressCounts.textContent = `${allInvoices.length} / ${allInvoices.length} Enviadas`;
          progressBar.style.width = '100%';
          log.innerHTML = `<div class="p-3 bg-green-50 border-l-4 border-green-500 text-green-900 rounded text-xs font-semibold">
            <i class="fas fa-check-circle text-green-600 mr-1.5"></i> Todas las facturas (${allInvoices.length}) de este período ya fueron enviadas exitosamente.<br>
            <span class="text-gray-600 font-normal">Si desea reenviarlas a todos los copropietarios, desmarque la casilla "Omitir facturas ya enviadas".</span>
          </div>`;
          (window as any).showToast('Todas las facturas ya fueron enviadas previamente.', 'info');
          confirmBtn.disabled = false;
          confirmBtn.innerHTML = '<i class="fas fa-check mr-1"></i> Completado';
          cancelBtn.disabled = false;
          cancelBtn.textContent = 'Cerrar';
          return;
        }

        const totalToProcess = targetInvoices.length;
        progressCounts.textContent = `0 / ${totalToProcess} Procesados`;
        progressBar.style.width = '0%';
        log.innerHTML = `<p class="text-blue-600 font-bold mb-1">Iniciando envío seguro por lotes (${totalToProcess} facturas a procesar)...</p>`;

        // 3. Dividir en Chunks de 3 facturas por lote
        const chunkSize = 3;
        const chunks: any[][] = [];
        for (let i = 0; i < targetInvoices.length; i += chunkSize) {
          chunks.push(targetInvoices.slice(i, i + chunkSize));
        }

        let sentTotal = 0;
        let skippedTotal = 0;
        let failedTotal = 0;
        let processedTotal = 0;
        let circuitBreakerHit = false;
        let circuitBreakerReason = '';

        for (let cIdx = 0; cIdx < chunks.length; cIdx++) {
          const currentChunk = chunks[cIdx];
          const chunkIds = currentChunk.map((inv: any) => inv.id);

          try {
            const res = await (window as any).API.sendPhBulkEmails(
              effectivePeriod,
              type,
              subject,
              message,
              notice,
              onlyPending,
              chunkIds
            );

            sentTotal += (res.sent || 0);
            skippedTotal += (res.skipped || 0);
            failedTotal += (res.failed || 0);
            processedTotal += currentChunk.length;

            // Actualizar progreso visual en tiempo real
            const pct = Math.min(100, Math.round((processedTotal / totalToProcess) * 100));
            progressBar.style.width = `${pct}%`;
            progressCounts.textContent = `${processedTotal} / ${totalToProcess} (${pct}%)`;

            // Insertar líneas de log en tiempo real
            if (res.details && res.details.length > 0) {
              res.details.forEach((det: any) => {
                const p = document.createElement('p');
                if (det.status === 'sent') {
                  const pdfTag = det.pdfAttached ? ' <span style="color:#10b981;font-weight:bold;">[+PDF]</span>' : '';
                  p.className = 'text-green-600';
                  p.innerHTML = `[ENV] Unidad ${det.unit || ''} — Enviado a ${det.email} ${pdfTag}`;
                } else if (det.status === 'skipped') {
                  p.className = 'text-orange-500';
                  p.textContent = `[OMI] Factura ${det.number || ''} ${det.unit ? 'Unidad ' + det.unit : ''} — ${det.reason || ''}`;
                } else {
                  p.className = 'text-red-500';
                  p.textContent = `[ERR] Factura ${det.number || ''} — Error: ${det.reason || ''}`;
                }
                log.appendChild(p);
              });
              log.scrollTop = log.scrollHeight;
            }

            // Validar si saltó el Circuit Breaker de Gmail / SMTP
            if (res.circuitBreaker && res.circuitBreaker.triggered) {
              circuitBreakerHit = true;
              circuitBreakerReason = res.circuitBreaker.reason || 'Protección SMTP activada.';
              break; // Detener el bucle de chunks inmediatamente
            }

          } catch (chunkErr: any) {
            console.error('[GRAVY PH CHUNK ERROR]', chunkErr);
            failedTotal += currentChunk.length;
            processedTotal += currentChunk.length;
            const p = document.createElement('p');
            p.className = 'text-red-500 font-bold';
            p.textContent = `[ERR LOTE] Error en lote ${cIdx + 1}: ${chunkErr.message || chunkErr}`;
            log.appendChild(p);
            log.scrollTop = log.scrollHeight;
          }
        }

        // Resumen final
        let finalBanner = '';
        if (circuitBreakerHit) {
          finalBanner = `<div class="p-2.5 mt-2 bg-amber-50 border-l-4 border-amber-500 text-amber-900 rounded text-xs font-semibold">
            <i class="fas fa-shield-alt text-amber-600 mr-1.5"></i><strong>Envío en pausa preventiva (Circuit Breaker):</strong><br>
            <span>${circuitBreakerReason}</span><br>
            <span class="text-gray-600 font-normal">Los correos ya enviados están registrados. Cuando se renueve la cuota o configure Brevo, presione "Reintentar Pendientes".</span>
          </div>`;
          (window as any).showToast(`Envío pausado por seguridad: ${circuitBreakerReason}`, 'warning');
          confirmBtn.disabled = false;
          confirmBtn.innerHTML = '<i class="fas fa-redo mr-1"></i> Reintentar Pendientes';
        } else {
          finalBanner = `<p class="text-green-600 font-bold mt-2">¡Proceso de envío finalizado!</p>`;
          (window as any).showToast(`Envío masivo completo. ${sentTotal} enviados con PDF, ${skippedTotal} omitidos, ${failedTotal} fallidos.`, failedTotal > 0 ? 'warning' : 'success');
          confirmBtn.disabled = false;
          confirmBtn.innerHTML = '<i class="fas fa-check mr-1"></i> Finalizado';
        }

        const summaryDiv = document.createElement('div');
        summaryDiv.innerHTML = finalBanner + `<p class="text-xs font-semibold text-gray-700 mt-1 mb-2">Total procesado: ${sentTotal} enviados (+PDF), ${skippedTotal} omitidos, ${failedTotal} fallidos.</p>`;
        log.appendChild(summaryDiv);
        log.scrollTop = log.scrollHeight;

        cancelBtn.disabled = false;
        cancelBtn.textContent = 'Cerrar';

      } catch (err: any) {
        console.error('[GRAVY PH BULK EMAIL ERROR]', err);
        log.innerHTML += `<p class="text-red-500 font-bold"><i class="fas fa-exclamation-circle mr-1"></i> Fallo general: ${err.message}</p>`;
        (window as any).showToast(err.message || 'Error en envío masivo', 'error');
        confirmBtn.disabled = false;
        confirmBtn.innerHTML = '<i class="fas fa-mail-bulk mr-1"></i> Iniciar Envío Masivo';
        cancelBtn.disabled = false;
      }
    });
  }, 40);
}

(window as any).renderPhPresupuesto = renderPhPresupuesto;
(window as any).openPhBudgetModal = openPhBudgetModal;

async function printPhBudget(budgetId: string) {
  if (!budgetId) return showToast('Presupuesto no especificado.', 'warning');
  const jsPdfCtor = typeof getPdfCtorOrWarn === 'function' ? getPdfCtorOrWarn() : null;
  if (!jsPdfCtor) return;

  try {
    showToast('Generando PDF del presupuesto...', 'info');
    const [budget, lines, accounts] = await Promise.all([
      pb.get('ph_budgets', budgetId),
      API.getPhBudgetLines(budgetId),
      API.getAccounts().catch(() => [])
    ]);

    const accById = new Map<string, any>((accounts || []).map((a: any) => [a.id, a]));
    const enriched = (lines || []).map((l: any) => {
      const acc = l.expand?.account_id || accById.get(l.account_id) || {};
      const code = String(acc.code || '').trim();
      const name = String(acc.name || 'Cuenta').trim();
      const annual = Number(l.annual_amount || 0);
      return {
        code,
        name,
        nature: phBudgetAccountNature(code),
        monthly: annual / 12,
        annual
      };
    }).sort((a: any, b: any) => a.code.localeCompare(b.code));

    const headerCtx = typeof getPdfHeaderContext === 'function'
      ? await getPdfHeaderContext()
      : {
          companyName: 'GRAVY',
          companyNit: 'N/A',
          companyAddress: '',
          softwareName: 'GRAVY v2.0',
          userName: String(sessionStorage.getItem('user_name') || 'Usuario').trim(),
          generatedAt: new Date().toLocaleString('es-CO'),
        };

    const statusLabel = (window as any).translateStatus ? (window as any).translateStatus(budget.status) : (budget.status || 'Borrador');
    const doc = new jsPdfCtor({ orientation: 'portrait', unit: 'pt', format: 'letter' });
    const header = typeof drawPdfHeader === 'function'
      ? drawPdfHeader(doc, headerCtx, {
          title: `Presupuesto Anual PH — ${budget.year}`,
          subtitles: [
            `Presupuesto: ${budget.name || 'Sin nombre'}`,
            `Estado: ${statusLabel} · Total Presupuestado: ${fmt(budget.total_amount || 0)}`
          ],
        })
      : { marginLeft: 36, marginRight: doc.internal.pageSize.getWidth() - 36, startY: 60 };

    const bodyRows: any[] = [];
    const appendGroup = (title: string, items: any[]) => {
      if (!items.length) return;
      bodyRows.push([{ content: title, colSpan: 4, styles: { fillColor: [241, 245, 249], fontStyle: 'bold', textColor: [27, 67, 50] } }]);
      let subMonthly = 0;
      let subAnnual = 0;
      for (const it of items) {
        subMonthly += it.monthly;
        subAnnual += it.annual;
        bodyRows.push([
          it.code || '—',
          it.name,
          typeof fmtPdfNum === 'function' ? fmtPdfNum(it.monthly) : fmt(it.monthly),
          typeof fmtPdfNum === 'function' ? fmtPdfNum(it.annual) : fmt(it.annual)
        ]);
      }
      bodyRows.push([
        { content: `Subtotal ${title}`, colSpan: 2, styles: { fontStyle: 'bold', fillColor: [249, 250, 251] } },
        { content: typeof fmtPdfNum === 'function' ? fmtPdfNum(subMonthly) : fmt(subMonthly), styles: { fontStyle: 'bold', halign: 'right', fillColor: [249, 250, 251] } },
        { content: typeof fmtPdfNum === 'function' ? fmtPdfNum(subAnnual) : fmt(subAnnual), styles: { fontStyle: 'bold', halign: 'right', fillColor: [249, 250, 251] } }
      ]);
    };

    appendGroup('Ingresos (Clase 4)', enriched.filter((r: any) => r.nature === 'INCOME'));
    appendGroup('Gastos y Costos (Clases 5 y 6)', enriched.filter((r: any) => r.nature === 'EXPENSE'));
    appendGroup('Otras Cuentas', enriched.filter((r: any) => r.nature === 'OTHER'));

    if (!bodyRows.length) {
      bodyRows.push([{ content: 'Este presupuesto no tiene rubros/cuentas registradas.', colSpan: 4, styles: { halign: 'center' } }]);
    }

    (doc as any).autoTable({
      startY: header.startY,
      margin: { left: header.marginLeft, right: doc.internal.pageSize.getWidth() - header.marginRight },
      head: [['Código PUC', 'Cuenta / Rubro', 'Cuota Mensual', 'Presupuesto Anual']],
      body: bodyRows,
      theme: 'grid',
      styles: { fontSize: 8, cellPadding: 4 },
      headStyles: { fillColor: [13, 33, 55], textColor: 255, fontStyle: 'bold' },
      columnStyles: {
        0: { cellWidth: 75 },
        2: { halign: 'right', cellWidth: 95 },
        3: { halign: 'right', cellWidth: 105 },
      },
      didDrawPage: (dt: any) => {
        if (typeof drawPdfFooter === 'function') drawPdfFooter(doc, dt.pageNumber);
      }
    });

    const safeName = String(budget.name || `Presupuesto_${budget.year}`).replace(/[^\w\-]+/g, '_');
    doc.save(`Presupuesto_PH_${budget.year}_${safeName}.pdf`);
  } catch (err: any) {
    showToast('Error al imprimir presupuesto: ' + (err?.message || err), 'error');
  }
}

(window as any).printPhBudget = printPhBudget;

(window as any).renderPhPqrRows = renderPhPqrRows;
(window as any).openPhAddIndividualLinesModal = openPhAddIndividualLinesModal;
(window as any).PH_STATUS = PH_STATUS;
(window as any).renderPhReservas = renderPhReservas;
(window as any).PH_PQRS_TYPES = PH_PQRS_TYPES;
(window as any).markPhPaidConfirm = markPhPaidConfirm;
(window as any).openPhUnitModal = openPhUnitModal;
(window as any).fmtPeriod = fmtPeriod;
(window as any).openPhInvoiceDetail = openPhInvoiceDetail;
(window as any).renderPhInvRows = renderPhInvRows;
(window as any).renderPhUnidades = renderPhUnidades;
(window as any).PH_PQRS_PRIORITY = PH_PQRS_PRIORITY;
(window as any).renderPhConceptRows = renderPhConceptRows;
(window as any).renderPhResRows = renderPhResRows;
(window as any).currentPeriod = currentPeriod;
(window as any).unpostPhInvoiceConfirm = unpostPhInvoiceConfirm;
(window as any)._renderPhPage = _renderPhPage;
(window as any).togglePhUnit = togglePhUnit;

(window as any).printPhInvoice = printPhInvoice;
(window as any).openPhInvoiceEmailModal = openPhInvoiceEmailModal;
(window as any).openPhBulkEmailModal = openPhBulkEmailModal;
(window as any).openPhBulkPdfModal = openPhBulkPdfModal;
(window as any).openPhDownloadPdfModal = openPhDownloadPdfModal;
(window as any).executePhInvoicePdfDownload = executePhInvoicePdfDownload;

