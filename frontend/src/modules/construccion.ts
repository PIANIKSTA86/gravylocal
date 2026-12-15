/**
 * GRAVY v2.0 — Módulo Vertical: Construcción y Contratistas de Obra (Colombia)
 * Pantallas independientes por opción del menú lateral:
 * - Obras y Contratos (`construccion`)
 * - Presupuesto APU y Control (`const-presupuesto`)
 * - Requisiciones de Almacén (`const-requisiciones`)
 * - Actas de Avance y AIU (`const-actas`)
 */

import { printPresupuestoPDF, printRequisicionPDF, printActaAiuPDF } from './construccion_print';

declare const pb: any;
declare const showToast: (msg: string, type?: string) => void;
declare const formatCOP: (v: number) => string;

const tip = (title: string, whatIs: string, purpose: string, howItWorks: string): string => {
  const fn = (window as any).gravyInfoTip;
  if (typeof fn === 'function') {
    return fn({ title, whatIs, purpose, howItWorks });
  }
  return '';
};

const escHtml = (s: any): string =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const safeId = (id: string): string => String(id || '').replace(/[^a-zA-Z0-9_-]/g, '');

const fmtMoney = (v: number): string => {
  if (typeof formatCOP === 'function') return formatCOP(v || 0);
  return '$' + Number(v || 0).toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
};

type ConstPage = 'proyectos' | 'presupuesto' | 'requisiciones' | 'actas';

let selectedProjectId = '';
let cachedProjects: any[] = [];
let cachedClients: any[] = [];
let cachedCostCenters: any[] = [];
let cachedWarehouses: any[] = [];
let cachedAccounts: any[] = [];
let cachedProducts: any[] = [];

async function ensureBaseCatalogs() {
  const [projs, clients, ccs, whs, accs, prods] = await Promise.all([
    pb.collection('const_projects').getFullList({ sort: 'code', expand: 'client_id,cost_center_id,warehouse_id' }).catch(() => []),
    pb.collection('third_parties').getFullList({ sort: 'name', filter: 'active = true' }).catch(() => []),
    pb.collection('cost_centers').getFullList({ sort: 'code' }).catch(() => []),
    pb.collection('warehouses').getFullList({ sort: 'name' }).catch(() => []),
    pb.collection('accounts').getFullList({ sort: 'code' }).catch(() => []),
    pb.collection('products').getFullList({ sort: 'name', filter: 'active = true' }).catch(() => []),
  ]);
  cachedProjects = projs;
  cachedClients = clients;
  cachedCostCenters = ccs;
  cachedWarehouses = whs;
  cachedAccounts = accs;
  cachedProducts = prods;
  if (!selectedProjectId && cachedProjects.length > 0) {
    selectedProjectId = cachedProjects[0].id;
  }
}

function renderProjectSelector(): string {
  const projectOpts = cachedProjects.map(
    (p) => `<option value="${escHtml(p.id)}" ${p.id === selectedProjectId ? 'selected' : ''}>${escHtml(p.code)} — ${escHtml(p.name)}</option>`
  ).join('');
  return `
    <div class="flex items-center gap-2">
      <label class="text-xs font-semibold text-slate-600">Obra:</label>
      <select data-const-project-select class="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white min-w-[220px]">
        ${projectOpts || '<option value="">Sin obras creadas</option>'}
      </select>
    </div>
  `;
}

function bindProjectSelector(container: HTMLElement, onReload: () => Promise<void>) {
  container.querySelector('[data-const-project-select]')?.addEventListener('change', (e) => {
    selectedProjectId = (e.target as HTMLSelectElement).value;
    onReload();
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. PANTALLA INDEPENDIENTE: OBRAS Y CONTRATOS
// ─────────────────────────────────────────────────────────────────────────────
async function renderProyectosPage(container: HTMLElement) {
  const cards = cachedProjects.map((p) => {
    const advTotal = Number(p.advance_total || 0);
    const advAmort = Number(p.advance_amortized || 0);
    const advPending = Math.max(0, advTotal - advAmort);
    const clientName = p.expand?.client_id?.name || 'Cliente';
    const ccName = p.expand?.cost_center_id?.name || 'Sin Centro Costos';
    const whName = p.expand?.warehouse_id?.name || 'Sin Bodega';
    return `
      <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
        <div class="flex items-start justify-between gap-2 mb-2">
          <div>
            <span class="text-[11px] font-mono text-indigo-600 font-semibold">${escHtml(p.code)}</span>
            <h3 class="text-sm font-bold text-slate-800">${escHtml(p.name)}</h3>
            <p class="text-xs text-slate-500">${escHtml(clientName)}</p>
          </div>
          <div class="flex items-center gap-1">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
              p.contract_type === 'AIU' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-sky-50 text-sky-700 border border-sky-200'
            }">${escHtml(p.contract_type)}</span>
            <button type="button" data-edit-proj="${escHtml(p.id)}" title="Editar obra y porcentajes AIU" class="p-1 text-slate-400 hover:text-indigo-600 rounded">
              <i class="fas fa-pen-to-square"></i>
            </button>
            <button type="button" data-del-proj="${escHtml(p.id)}" title="Eliminar obra" class="p-1 text-slate-400 hover:text-rose-600 rounded">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
        ${p.contract_type === 'AIU' ? `
          <div class="text-[11px] bg-amber-50/70 border border-amber-200/70 text-amber-900 rounded-lg px-2.5 py-1.5 mb-2 flex items-center justify-between">
            <span><strong>AIU:</strong> A ${Number(p.pct_admin || 0)}% · I ${Number(p.pct_imprevistos || 0)}% · U ${Number(p.pct_utilidad || 0)}%</span>
            <span class="font-bold">${(Number(p.pct_admin || 0) + Number(p.pct_imprevistos || 0) + Number(p.pct_utilidad || 0)).toFixed(1)}%</span>
          </div>
        ` : ''}
        <div class="grid grid-cols-2 gap-2 text-xs my-3 bg-slate-50 p-2.5 rounded-lg">
          <div>
            <span class="text-slate-400 block text-[10px]">Valor Contrato</span>
            <span class="font-bold text-slate-700">${fmtMoney(p.contract_value || 0)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">Anticipo x Amortizar</span>
            <span class="font-bold text-slate-700">${fmtMoney(advPending)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">Centro Costos</span>
            <span class="font-medium text-slate-600 truncate block">${escHtml(ccName)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">Bodega Obra</span>
            <span class="font-medium text-slate-600 truncate block">${escHtml(whName)}</span>
          </div>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-slate-100">
          <span class="text-[11px] text-slate-500">Retegarantía: <strong>${Number(p.retention_pct || 0)}%</strong></span>
          <button type="button" data-open-proj-budget="${escHtml(p.id)}" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">
            Presupuesto APU <i class="fas fa-arrow-right ml-1"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-helmet-safety text-amber-600 mr-2"></i>Obras y Contratos</h2>
        ${tip('Obras y Contratos', 'Registro maestro de cada proyecto de construcción.', 'Centraliza modalidad (AIU o Todo Costo), bodega de obra y centro de costos.', 'Vincule un cliente, un centro de costos y una bodega para consolidar ingresos y costos.')}
      </div>
      <button type="button" data-new-const-project class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm">
        <i class="fas fa-plus mr-1"></i> Nueva Obra
      </button>
    </div>
    ${cards
      ? `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">${cards}</div>`
      : `<div class="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center text-slate-500 text-xs">No hay obras registradas. Haz clic en <strong>Nueva Obra</strong> para iniciar.</div>`
    }
  `;

  container.querySelector('[data-new-const-project]')?.addEventListener('click', () => openProjectModal(container));
  container.querySelectorAll('[data-edit-proj]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const proj = cachedProjects.find((p) => p.id === (btn as HTMLElement).dataset.editProj);
      if (proj) openProjectModal(container, proj);
    });
  });
  container.querySelectorAll('[data-del-proj]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = (btn as HTMLElement).dataset.delProj!;
      const proj = cachedProjects.find((p) => p.id === id);
      try {
        const [ch, reqs, acts] = await Promise.all([
          pb.collection('const_chapters').getList(1, 1, { filter: `project_id = "${safeId(id)}"` }),
          pb.collection('const_requisitions').getList(1, 1, { filter: `project_id = "${safeId(id)}"` }),
          pb.collection('const_progress_acts').getList(1, 1, { filter: `project_id = "${safeId(id)}"` }),
        ]);
        if ((ch.totalItems || 0) > 0 || (reqs.totalItems || 0) > 0 || (acts.totalItems || 0) > 0) {
          showToast('No puedes eliminar una obra con capítulos, requisiciones o actas asociadas. Cámbiala a estado Cerrada o Suspendida.', 'error');
          return;
        }
        if (!confirm(`¿Eliminar la obra "${proj?.code || ''} — ${proj?.name || ''}"?`)) return;
        await pb.collection('const_projects').delete(id);
        if (selectedProjectId === id) selectedProjectId = '';
        showToast('Obra eliminada correctamente', 'success');
        await ensureBaseCatalogs();
        await renderProyectosPage(container);
      } catch (err: any) {
        showToast(err?.message || 'Error eliminando obra', 'error');
      }
    });
  });
  container.querySelectorAll('[data-open-proj-budget]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedProjectId = (btn as HTMLElement).dataset.openProjBudget!;
      if (typeof (window as any).navigate === 'function') {
        (window as any).navigate('const-presupuesto');
      } else {
        renderPresupuestoPage(container);
      }
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. PANTALLA INDEPENDIENTE: PRESUPUESTO APU Y CONTROL
// ─────────────────────────────────────────────────────────────────────────────
async function renderPresupuestoPage(container: HTMLElement) {
  const headerHtml = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-calculator text-indigo-600 mr-2"></i>Presupuesto APU y Control</h2>
        ${tip('Presupuesto y APU', 'Estructura de capítulos e ítems con Análisis de Precios Unitarios.', 'Controla el costo estimado frente a lo comprometido y ejecutado en obra.', 'Cree capítulos, agregue ítems con cantidad y precio unitario, y monitoree el semáforo de desviación.')}
      </div>
      ${renderProjectSelector()}
    </div>
  `;

  if (!selectedProjectId) {
    container.innerHTML = headerHtml + `<div class="p-6 bg-white rounded-xl border text-xs text-slate-500">Crea primero una obra en la sección <strong>Obras</strong>.</div>`;
    bindProjectSelector(container, () => renderPresupuestoPage(container));
    return;
  }

  let data: any = null;
  try {
    data = await pb.send(`/api/const/projects/${selectedProjectId}/budget-vs-actual`, { method: 'GET' });
  } catch (err: any) {
    showToast('Error cargando presupuesto: ' + (err?.message || err), 'error');
  }

  const s = data?.summary || { total_budget: 0, total_committed: 0, total_executed: 0, variance: 0 };
  const chapters = data?.chapters || [];
  const items = data?.items || [];

  let rowsHtml = '';
  if (chapters.length > 0) {
    rowsHtml = chapters.map((ch: any) => {
      const chItems = items.filter((it: any) => it.chapter_id === ch.id);
      const chBudget = chItems.reduce((acc: number, it: any) => acc + Number(it.budget_total || 0), 0);
      const chExec = chItems.reduce((acc: number, it: any) => acc + Number(it.executed || 0), 0);
      const chHeader = `
        <tr class="bg-slate-100/90 border-b border-slate-200 text-xs">
          <td class="py-2 px-3 font-mono font-bold text-indigo-700">${escHtml(ch.code)}</td>
          <td colspan="3" class="py-2 px-3 font-bold text-slate-800"><i class="fas fa-folder-open text-amber-500 mr-1.5"></i>${escHtml(ch.name)}</td>
          <td class="py-2 px-3 text-right font-bold text-slate-800">${fmtMoney(chBudget)}</td>
          <td class="py-2 px-3"></td>
          <td class="py-2 px-3 text-right font-bold text-indigo-700">${fmtMoney(chExec)}</td>
          <td class="py-2 px-3"></td>
          <td class="py-2 px-3 text-center">
            <div class="inline-flex items-center gap-1">
              <button type="button" data-add-item-chapter="${escHtml(ch.id)}" title="Agregar ítem" class="px-2 py-0.5 bg-white border border-indigo-200 hover:bg-indigo-50 text-indigo-700 rounded text-[11px] font-semibold">
                <i class="fas fa-plus mr-0.5"></i> Ítem
              </button>
              <button type="button" data-edit-chapter="${escHtml(ch.id)}" title="Editar capítulo" class="p-1 text-slate-500 hover:text-indigo-600 rounded">
                <i class="fas fa-pen-to-square"></i>
              </button>
              <button type="button" data-del-chapter="${escHtml(ch.id)}" title="Eliminar capítulo" class="p-1 text-slate-500 hover:text-rose-600 rounded">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
      const chRows = chItems.length > 0
        ? chItems.map((it: any) => {
            const badge = it.status_flag === 'OVER_BUDGET'
              ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">Sobrecosto</span>'
              : it.status_flag === 'WARNING'
              ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Alerta ≥85%</span>'
              : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Normal</span>';
            return `
              <tr class="border-b border-slate-100 hover:bg-slate-50 text-xs">
                <td class="py-2 px-3 pl-6 font-mono text-slate-600">${escHtml(it.code)}</td>
                <td class="py-2 px-3 font-medium text-slate-800">${escHtml(it.description)}</td>
                <td class="py-2 px-3 text-center text-slate-500">${escHtml(it.unit)}</td>
                <td class="py-2 px-3 text-right">${Number(it.budget_qty || 0)}</td>
                <td class="py-2 px-3 text-right font-semibold">${fmtMoney(it.budget_total)}</td>
                <td class="py-2 px-3 text-right text-amber-700">${fmtMoney(it.committed)}</td>
                <td class="py-2 px-3 text-right text-indigo-700 font-semibold">${fmtMoney(it.executed)}</td>
                <td class="py-2 px-3 text-center">${it.pct_used}%</td>
                <td class="py-2 px-3 text-center">
                  <div class="inline-flex items-center gap-1.5">
                    ${badge}
                    <button type="button" data-edit-apu="${escHtml(it.id)}" title="Editar ítem" class="p-1 text-slate-400 hover:text-indigo-600 rounded">
                      <i class="fas fa-pen-to-square"></i>
                    </button>
                    <button type="button" data-del-apu="${escHtml(it.id)}" title="Eliminar ítem" class="p-1 text-slate-400 hover:text-rose-600 rounded">
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            `;
          }).join('')
        : `<tr><td colspan="9" class="py-2 px-6 text-[11px] text-slate-400 italic border-b border-slate-100">Sin ítems APU en este capítulo todavía.</td></tr>`;
      return chHeader + chRows;
    }).join('');
  }

  container.innerHTML = headerHtml + `
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Presupuestado ${tip('Presupuestado', 'Valor total estimado según el APU.', 'Sirve de línea base para medir desviaciones.', 'Suma Cantidad x Precio Unitario de todos los ítems.')}</span>
        <div class="text-base font-bold text-slate-800 mt-1">${fmtMoney(s.total_budget)}</div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Comprometido ${tip('Comprometido', 'Órdenes de compra abiertas de la obra.', 'Anticipa salidas de dinero antes de recibir factura.', 'Lee órdenes de compra vinculadas a esta obra.')}</span>
        <div class="text-base font-bold text-amber-600 mt-1">${fmtMoney(s.total_committed)}</div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Ejecutado Real ${tip('Ejecutado Real', 'Costo real consumido en obra.', 'Incluye requisiciones de almacén, compras directas y nómina del centro de costos.', 'Consolida salidas de bodega + facturas + asientos contables clase 7/5.')}</span>
        <div class="text-base font-bold text-indigo-600 mt-1">${fmtMoney(s.total_executed)}</div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Disponible</span>
        <div class="text-base font-bold ${s.variance < 0 ? 'text-rose-600' : 'text-emerald-600'} mt-1">${fmtMoney(s.variance)}</div>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <h3 class="text-sm font-bold text-slate-800">Capítulos e Ítems APU (${chapters.length} capítulos)</h3>
      <div class="flex gap-2">
        <button type="button" data-print-budget class="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg">
          <i class="fas fa-file-pdf text-rose-600 mr-1"></i> Exportar PDF
        </button>
        <button type="button" data-new-chapter class="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg">
          <i class="fas fa-folder-plus mr-1"></i> Capítulo
        </button>
        <button type="button" data-new-apu-item class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg">
          <i class="fas fa-plus mr-1"></i> Ítem APU
        </button>
      </div>
    </div>

    <div class="bg-white border border-slate-200 rounded-xl overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase">
            <th class="py-2.5 px-3">Código</th>
            <th class="py-2.5 px-3">Ítem APU</th>
            <th class="py-2.5 px-3 text-center">Und</th>
            <th class="py-2.5 px-3 text-right">Cant. Pres.</th>
            <th class="py-2.5 px-3 text-right">Presupuesto</th>
            <th class="py-2.5 px-3 text-right">Comprometido</th>
            <th class="py-2.5 px-3 text-right">Ejecutado</th>
            <th class="py-2.5 px-3 text-center">% Uso</th>
            <th class="py-2.5 px-3 text-center">Estado</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml || '<tr><td colspan="9" class="py-6 text-center text-xs text-slate-400">Sin ítems APU registrados en esta obra.</td></tr>'}
        </tbody>
      </table>
    </div>
  `;

  bindProjectSelector(container, () => renderPresupuestoPage(container));
  container.querySelector('[data-print-budget]')?.addEventListener('click', () => {
    const proj = cachedProjects.find((p) => p.id === selectedProjectId);
    printPresupuestoPDF(proj, data);
  });
  container.querySelector('[data-new-chapter]')?.addEventListener('click', () => openChapterModal(container, undefined, chapters));
  container.querySelector('[data-new-apu-item]')?.addEventListener('click', () => openNewApuItemModal(container, chapters, undefined, undefined, items));
  container.querySelectorAll('[data-add-item-chapter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chId = (btn as HTMLElement).dataset.addItemChapter!;
      openNewApuItemModal(container, chapters, chId, undefined, items);
    });
  });
  container.querySelectorAll('[data-edit-chapter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ch = chapters.find((c: any) => c.id === (btn as HTMLElement).dataset.editChapter);
      if (ch) openChapterModal(container, ch, chapters);
    });
  });
  container.querySelectorAll('[data-del-chapter]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const chId = (btn as HTMLElement).dataset.delChapter!;
      const ch = chapters.find((c: any) => c.id === chId);
      const chItems = items.filter((it: any) => it.chapter_id === chId);
      if (chItems.some((it: any) => Number(it.executed_qty || 0) > 0 || Number(it.executed || 0) > 0)) {
        showToast('No puedes eliminar un capítulo con ítems ya ejecutados o facturados.', 'error');
        return;
      }
      if (!confirm(`¿Eliminar el capítulo "${ch?.name || ''}"${chItems.length ? ` y sus ${chItems.length} ítems` : ''}?`)) return;
      try {
        await pb.collection('const_chapters').delete(chId);
        showToast('Capítulo eliminado', 'success');
        await renderPresupuestoPage(container);
      } catch (err: any) {
        showToast(err?.message || 'Error eliminando capítulo', 'error');
      }
    });
  });
  container.querySelectorAll('[data-edit-apu]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const it = items.find((i: any) => i.id === (btn as HTMLElement).dataset.editApu);
      if (it) openNewApuItemModal(container, chapters, it.chapter_id, it, items);
    });
  });
  container.querySelectorAll('[data-del-apu]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const itId = (btn as HTMLElement).dataset.delApu!;
      const it = items.find((i: any) => i.id === itId);
      if (it && (Number(it.executed_qty || 0) > 0 || Number(it.executed || 0) > 0)) {
        showToast('No puedes eliminar un ítem APU que ya tiene ejecución o facturación.', 'error');
        return;
      }
      if (!confirm(`¿Eliminar el ítem APU "${it?.description || ''}"?`)) return;
      try {
        await pb.collection('const_apu_items').delete(itId);
        showToast('Ítem APU eliminado', 'success');
        await renderPresupuestoPage(container);
      } catch (err: any) {
        showToast(err?.message || 'Error eliminando ítem APU', 'error');
      }
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. PANTALLA INDEPENDIENTE: REQUISICIONES DE OBRA (CRUD + NUMERACIÓN + BUSCADOR)
// ─────────────────────────────────────────────────────────────────────────────
interface ReqNumberingCfg {
  prefix: string;
  next_number: number;
  padding: number;
}

const REQ_NUM_SETTING_KEY = 'const_req_numbering_v1';
const ACT_NUM_SETTING_KEY = 'const_act_numbering_v1';

async function loadDocNumberingConfig(settingKey: string, defaultPrefix: string): Promise<{ recordId: string | null; cfg: ReqNumberingCfg }> {
  const def: ReqNumberingCfg = { prefix: defaultPrefix, next_number: 1, padding: 4 };
  try {
    const rec = await pb.collection('settings').getFirstListItem(`key = "${settingKey}"`);
    const parsed = JSON.parse(rec.value || '{}');
    return {
      recordId: rec.id,
      cfg: {
        prefix: typeof parsed.prefix === 'string' ? parsed.prefix : defaultPrefix,
        next_number: Math.max(1, Number(parsed.next_number || 1)),
        padding: Math.max(1, Math.min(8, Number(parsed.padding || 4))),
      },
    };
  } catch {
    return { recordId: null, cfg: def };
  }
}

async function saveDocNumberingConfig(settingKey: string, cfg: ReqNumberingCfg, existingId?: string | null) {
  const payload = { key: settingKey, value: JSON.stringify(cfg) };
  if (existingId) {
    await pb.collection('settings').update(existingId, payload);
  } else {
    const found = await loadDocNumberingConfig(settingKey, cfg.prefix);
    if (found.recordId) await pb.collection('settings').update(found.recordId, payload);
    else await pb.collection('settings').create(payload);
  }
}

function formatReqNumber(prefix: string, seq: number, padding: number): string {
  return `${prefix}${String(Math.max(1, seq)).padStart(padding, '0')}`;
}

async function getNextDocNumberSuggestion(
  settingKey: string,
  defaultPrefix: string,
  collectionName: string,
  fieldName: 'number' | 'code'
): Promise<{ suggestion: string; nextSeq: number; cfg: ReqNumberingCfg; recordId: string | null }> {
  const { recordId, cfg } = await loadDocNumberingConfig(settingKey, defaultPrefix);
  const allDocs = await pb.collection(collectionName).getFullList({ fields: `id,${fieldName}` }).catch(() => []);
  let maxUsed = 0;
  const pref = cfg.prefix || '';
  for (const r of allDocs) {
    const numStr = String(r[fieldName] || '').trim();
    if (pref && numStr.startsWith(pref)) {
      const tail = numStr.slice(pref.length);
      if (/^\d+$/.test(tail)) maxUsed = Math.max(maxUsed, Number(tail));
    } else if (!pref && /^\d+$/.test(numStr)) {
      maxUsed = Math.max(maxUsed, Number(numStr));
    }
  }
  const nextSeq = Math.max(cfg.next_number, maxUsed + 1);
  return {
    suggestion: formatReqNumber(pref, nextSeq, cfg.padding),
    nextSeq,
    cfg,
    recordId,
  };
}

const loadReqNumberingConfig = () => loadDocNumberingConfig(REQ_NUM_SETTING_KEY, 'RQ-');
const saveReqNumberingConfig = (cfg: ReqNumberingCfg, id?: string | null) => saveDocNumberingConfig(REQ_NUM_SETTING_KEY, cfg, id);
const getNextReqNumberSuggestion = () => getNextDocNumberSuggestion(REQ_NUM_SETTING_KEY, 'RQ-', 'const_requisitions', 'number');
const getNextActCodeSuggestion = () => getNextDocNumberSuggestion(ACT_NUM_SETTING_KEY, 'ACT-', 'const_progress_acts', 'code');

function openNumberingConfigModal(
  title: string,
  settingKey: string,
  defaultPrefix: string,
  onSaved: () => Promise<void>
) {
  loadDocNumberingConfig(settingKey, defaultPrefix).then(({ recordId, cfg }) => {
    showSimpleModal(title, `
      <div class="grid grid-cols-3 gap-3 text-xs">
        <div>
          <label class="font-semibold block mb-1">Prefijo</label>
          <input id="rn-prefix" class="w-full border rounded-lg px-2.5 py-1.5" value="${escHtml(cfg.prefix)}" placeholder="${escHtml(defaultPrefix)}">
        </div>
        <div>
          <label class="font-semibold block mb-1">Próximo N°</label>
          <input id="rn-next" type="number" min="1" class="w-full border rounded-lg px-2.5 py-1.5" value="${cfg.next_number}">
        </div>
        <div>
          <label class="font-semibold block mb-1">Dígitos</label>
          <input id="rn-pad" type="number" min="1" max="8" class="w-full border rounded-lg px-2.5 py-1.5" value="${cfg.padding}">
        </div>
        <div class="col-span-3 bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-600">
          Vista previa: <strong id="rn-preview" class="font-mono text-indigo-700">${escHtml(formatReqNumber(cfg.prefix, cfg.next_number, cfg.padding))}</strong>
        </div>
      </div>
    `, async (m) => {
      const prefix = (m.querySelector('#rn-prefix') as HTMLInputElement).value.trim();
      const next_number = Math.max(1, Math.floor(Number((m.querySelector('#rn-next') as HTMLInputElement).value || 1)));
      const padding = Math.max(1, Math.min(8, Math.floor(Number((m.querySelector('#rn-pad') as HTMLInputElement).value || 4))));
      await saveDocNumberingConfig(settingKey, { prefix, next_number, padding }, recordId);
      showToast('Numeración actualizada', 'success');
      await onSaved();
    });

    setTimeout(() => {
      const pEl = document.getElementById('rn-prefix') as HTMLInputElement | null;
      const nEl = document.getElementById('rn-next') as HTMLInputElement | null;
      const dEl = document.getElementById('rn-pad') as HTMLInputElement | null;
      const prevEl = document.getElementById('rn-preview');
      const upd = () => {
        if (prevEl && pEl && nEl && dEl) {
          prevEl.textContent = formatReqNumber(pEl.value.trim(), Number(nEl.value || 1), Number(dEl.value || 4));
        }
      };
      pEl?.addEventListener('input', upd);
      nEl?.addEventListener('input', upd);
      dEl?.addEventListener('input', upd);
    }, 30);
  });
}

function openReqNumberingModal(container: HTMLElement) {
  openNumberingConfigModal('Configurar Numeración de Requisiciones', REQ_NUM_SETTING_KEY, 'RQ-', () => renderRequisicionesPage(container));
}

function openActNumberingModal(container: HTMLElement) {
  openNumberingConfigModal('Configurar Numeración de Actas', ACT_NUM_SETTING_KEY, 'ACT-', () => renderActasPage(container));
}

async function renderRequisicionesPage(container: HTMLElement) {
  const headerHtml = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-boxes-packing text-emerald-600 mr-2"></i>Requisiciones y Almacén de Obra</h2>
        ${tip('Aprobar Salida', 'Despacho físico de materiales desde la bodega de obra.', 'Descuenta el stock de la bodega de obra y traslada el costo al proyecto.', 'Crea una SALIDA en Inventarios y genera el asiento Débito Costo (71xx) vs Crédito Inventario (14xx).')}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        ${renderProjectSelector()}
        <button type="button" data-config-req-num title="Configurar numeración secuencial" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg">
          <i class="fas fa-hashtag mr-1"></i> Numeración
        </button>
        ${selectedProjectId ? `<button type="button" data-new-req class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg"><i class="fas fa-plus mr-1"></i> Nueva Requisición</button>` : ''}
      </div>
    </div>
  `;

  if (!selectedProjectId) {
    container.innerHTML = headerHtml + `<div class="p-6 bg-white rounded-xl border text-xs text-slate-500">Crea primero una obra en la sección <strong>Obras</strong>.</div>`;
    bindProjectSelector(container, () => renderRequisicionesPage(container));
    container.querySelector('[data-config-req-num]')?.addEventListener('click', () => openReqNumberingModal(container));
    return;
  }

  const reqs = await pb.collection('const_requisitions').getFullList({
    filter: `project_id = "${safeId(selectedProjectId)}"`,
    sort: '-date,-created',
    expand: 'warehouse_id',
  }).catch(() => []);

  const rows = reqs.map((r: any) => {
    const statusBadge = r.status === 'approved'
      ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Aprobada</span>'
      : r.status === 'voided'
      ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">Anulada</span>'
      : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Borrador</span>';
    return `
      <tr class="border-b border-slate-100 text-xs hover:bg-slate-50">
        <td class="py-2.5 px-3 font-mono font-semibold">${escHtml(r.number)}</td>
        <td class="py-2.5 px-3">${escHtml(r.date)}</td>
        <td class="py-2.5 px-3">${escHtml(r.expand?.warehouse_id?.name || '-')}</td>
        <td class="py-2.5 px-3">${escHtml(r.requested_by || '-')}</td>
        <td class="py-2.5 px-3 text-right font-semibold">${fmtMoney(r.total_cost || 0)}</td>
        <td class="py-2.5 px-3 text-center">${statusBadge}</td>
        <td class="py-2.5 px-3 text-right">
          <div class="inline-flex items-center gap-1">
            <button type="button" data-print-req="${escHtml(r.id)}" title="Imprimir / Exportar PDF" class="p-1.5 text-slate-500 hover:text-rose-600 rounded">
              <i class="fas fa-file-pdf"></i>
            </button>
            <button type="button" data-view-req="${escHtml(r.id)}" title="Ver detalle" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
              <i class="fas fa-eye"></i>
            </button>
            ${r.status === 'draft' ? `
              <button type="button" data-edit-req="${escHtml(r.id)}" title="Editar borrador" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
                <i class="fas fa-pen-to-square"></i>
              </button>
              <button type="button" data-del-req="${escHtml(r.id)}" title="Eliminar borrador" class="p-1.5 text-slate-500 hover:text-rose-600 rounded">
                <i class="fas fa-trash"></i>
              </button>
              <button type="button" data-approve-req="${escHtml(r.id)}" class="ml-1 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[11px] font-semibold">Aprobar Salida</button>
            ` : '<span class="text-[11px] text-slate-400 ml-1">Contabilizada</span>'}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  container.innerHTML = headerHtml + `
    <div class="bg-white border border-slate-200 rounded-xl overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase">
            <th class="py-2.5 px-3">Número</th>
            <th class="py-2.5 px-3">Fecha</th>
            <th class="py-2.5 px-3">Bodega</th>
            <th class="py-2.5 px-3">Solicitante</th>
            <th class="py-2.5 px-3 text-right">Costo Total</th>
            <th class="py-2.5 px-3 text-center">Estado</th>
            <th class="py-2.5 px-3 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${rows || '<tr><td colspan="7" class="py-6 text-center text-xs text-slate-400">Sin requisiciones registradas para esta obra.</td></tr>'}
        </tbody>
      </table>
    </div>
  `;

  bindProjectSelector(container, () => renderRequisicionesPage(container));
  container.querySelector('[data-config-req-num]')?.addEventListener('click', () => openReqNumberingModal(container));
  container.querySelector('[data-new-req]')?.addEventListener('click', () => openRequisitionModal(container));
  container.querySelectorAll('[data-print-req]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = (btn as HTMLElement).dataset.printReq!;
      const req = reqs.find((x: any) => x.id === id);
      const proj = cachedProjects.find((p) => p.id === selectedProjectId);
      const rLines = await pb.collection('const_requisition_lines').getFullList({
        filter: `requisition_id = "${safeId(id)}"`,
        expand: 'product_id,apu_item_id',
      }).catch(() => []);
      printRequisicionPDF(proj, req, rLines);
    });
  });
  container.querySelectorAll('[data-view-req]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = reqs.find((x: any) => x.id === (btn as HTMLElement).dataset.viewReq);
      if (r) openViewRequisitionModal(r);
    });
  });
  container.querySelectorAll('[data-edit-req]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = reqs.find((x: any) => x.id === (btn as HTMLElement).dataset.editReq);
      if (r) openRequisitionModal(container, r);
    });
  });
  container.querySelectorAll('[data-del-req]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = (btn as HTMLElement).dataset.delReq!;
      const r = reqs.find((x: any) => x.id === id);
      if (!confirm(`¿Eliminar la requisición en borrador "${r?.number || ''}"?`)) return;
      try {
        await pb.collection('const_requisitions').delete(id);
        showToast('Requisición eliminada', 'success');
        await renderRequisicionesPage(container);
      } catch (err: any) {
        showToast(err?.message || 'Error eliminando requisición', 'error');
      }
    });
  });
  container.querySelectorAll('[data-approve-req]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = (btn as HTMLElement).dataset.approveReq!;
      try {
        const res = await pb.send(`/api/const/requisitions/${id}/approve`, { method: 'POST' });
        showToast(`Salida aprobada por ${fmtMoney(res.total_cost || 0)}`, 'success');
        if (res.warnings?.length) showToast(res.warnings[0], 'warning');
        renderRequisicionesPage(container);
      } catch (err: any) {
        showToast(err?.message || 'Error aprobando requisición', 'error');
      }
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. PANTALLA INDEPENDIENTE: ACTAS DE AVANCE Y AIU (CRUD + NUMERACIÓN ESTÁNDAR)
// ─────────────────────────────────────────────────────────────────────────────
async function renderActasPage(container: HTMLElement) {
  const headerHtml = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-file-invoice-dollar text-amber-600 mr-2"></i>Actas de Avance y Liquidación AIU</h2>
        ${tip('Facturación AIU', 'Liquidación tributaria para contratos de construcción (Art. 462-1 ET).', 'Aplica IVA 19% únicamente sobre la Utilidad, amortiza anticipo y descuenta retegarantía.', 'Genera una factura en Ventas con líneas separadas para Costo Directo, A, I y Utilidad lista para DIAN.')}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        ${renderProjectSelector()}
        <button type="button" data-config-act-num title="Configurar numeración estándar de actas" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg">
          <i class="fas fa-hashtag mr-1"></i> Numeración
        </button>
        ${selectedProjectId ? `<button type="button" data-new-act class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg"><i class="fas fa-plus mr-1"></i> Nueva Acta</button>` : ''}
      </div>
    </div>
  `;

  if (!selectedProjectId) {
    container.innerHTML = headerHtml + `<div class="p-6 bg-white rounded-xl border text-xs text-slate-500">Crea primero una obra en la sección <strong>Obras</strong>.</div>`;
    bindProjectSelector(container, () => renderActasPage(container));
    container.querySelector('[data-config-act-num]')?.addEventListener('click', () => openActNumberingModal(container));
    return;
  }

  const acts = await pb.collection('const_progress_acts').getFullList({
    filter: `project_id = "${safeId(selectedProjectId)}"`,
    sort: '-act_number',
  }).catch(() => []);

  const rows = acts.map((a: any) => {
    const canEditOrSend = a.status === 'approved' || a.status === 'draft';
    const isPendingBilling = a.status === 'pending_billing';
    const statusBadge = a.status === 'invoiced'
      ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Facturada</span>'
      : isPendingBilling
      ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200">En Ventas (Borrador)</span>'
      : a.status === 'voided'
      ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">Anulada</span>'
      : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Pendiente Facturar</span>';
    return `
      <tr class="border-b border-slate-100 text-xs hover:bg-slate-50">
        <td class="py-2.5 px-3 font-mono font-semibold">#${a.act_number} (${escHtml(a.code)})</td>
        <td class="py-2.5 px-3">${escHtml(a.date)}</td>
        <td class="py-2.5 px-3 text-right">${fmtMoney(a.gross_amount || 0)}</td>
        <td class="py-2.5 px-3 text-right">${fmtMoney((a.admin_amount || 0) + (a.imprevistos_amount || 0) + (a.utilidad_amount || 0))}</td>
        <td class="py-2.5 px-3 text-right">${fmtMoney(a.iva_amount || 0)}</td>
        <td class="py-2.5 px-3 text-right text-amber-700">-${fmtMoney(a.advance_amortization || 0)}</td>
        <td class="py-2.5 px-3 text-right text-slate-600">-${fmtMoney(a.retention_amount || 0)}</td>
        <td class="py-2.5 px-3 text-right font-bold text-indigo-700">${fmtMoney(a.net_payable || 0)}</td>
        <td class="py-2.5 px-3 text-center">${statusBadge}</td>
        <td class="py-2.5 px-3 text-right">
          <div class="inline-flex items-center gap-1">
            <button type="button" data-print-act="${escHtml(a.id)}" title="Imprimir / Exportar PDF" class="p-1.5 text-slate-500 hover:text-rose-600 rounded">
              <i class="fas fa-file-pdf"></i>
            </button>
            <button type="button" data-view-act="${escHtml(a.id)}" title="Ver detalle" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
              <i class="fas fa-eye"></i>
            </button>
            ${canEditOrSend ? `
              <button type="button" data-edit-act="${escHtml(a.id)}" title="Editar acta" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
                <i class="fas fa-pen-to-square"></i>
              </button>
              <button type="button" data-del-act="${escHtml(a.id)}" title="Eliminar acta" class="p-1.5 text-slate-500 hover:text-rose-600 rounded">
                <i class="fas fa-trash"></i>
              </button>
              <button type="button" data-invoice-act="${escHtml(a.id)}" class="ml-1 px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[11px] font-semibold">Enviar a Ventas</button>
            ` : isPendingBilling && a.invoice_id ? `
              <button type="button" data-open-draft-inv="${escHtml(a.invoice_id)}" class="ml-1 px-2.5 py-1 bg-sky-600 hover:bg-sky-700 text-white rounded text-[11px] font-semibold">Completar en Ventas</button>
            ` : ''}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  container.innerHTML = headerHtml + `
    <div class="bg-white border border-slate-200 rounded-xl overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase">
            <th class="py-2.5 px-3">Acta</th>
            <th class="py-2.5 px-3">Fecha</th>
            <th class="py-2.5 px-3 text-right">Costo Directo</th>
            <th class="py-2.5 px-3 text-right">AIU</th>
            <th class="py-2.5 px-3 text-right">IVA</th>
            <th class="py-2.5 px-3 text-right">Amort. Ant.</th>
            <th class="py-2.5 px-3 text-right">Retegarantía</th>
            <th class="py-2.5 px-3 text-right">Neto a Cobrar</th>
            <th class="py-2.5 px-3 text-center">Estado</th>
            <th class="py-2.5 px-3 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${rows || '<tr><td colspan="10" class="py-6 text-center text-xs text-slate-400">Sin actas registradas para esta obra.</td></tr>'}
        </tbody>
      </table>
    </div>
  `;

  bindProjectSelector(container, () => renderActasPage(container));
  container.querySelector('[data-config-act-num]')?.addEventListener('click', () => openActNumberingModal(container));
  container.querySelector('[data-new-act]')?.addEventListener('click', () => openActModal(container, acts));
  container.querySelectorAll('[data-print-act]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = (btn as HTMLElement).dataset.printAct!;
      const act = acts.find((x: any) => x.id === id);
      const proj = cachedProjects.find((p) => p.id === selectedProjectId);
      const aLines = await pb.collection('const_progress_act_lines').getFullList({
        filter: `act_id = "${safeId(id)}"`,
        expand: 'apu_item_id',
      }).catch(() => []);
      printActaAiuPDF(proj, act, aLines);
    });
  });
  container.querySelectorAll('[data-view-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const a = acts.find((x: any) => x.id === (btn as HTMLElement).dataset.viewAct);
      if (a) openViewActModal(a);
    });
  });
  container.querySelectorAll('[data-edit-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const a = acts.find((x: any) => x.id === (btn as HTMLElement).dataset.editAct);
      if (a) openActModal(container, acts, a);
    });
  });
  container.querySelectorAll('[data-del-act]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = (btn as HTMLElement).dataset.delAct!;
      const a = acts.find((x: any) => x.id === id);
      if (!confirm(`¿Eliminar el Acta #${a?.act_number || ''} (${a?.code || ''})?`)) return;
      try {
        await pb.collection('const_progress_acts').delete(id);
        showToast('Acta eliminada', 'success');
        await renderActasPage(container);
      } catch (err: any) {
        showToast(err?.message || 'Error eliminando acta', 'error');
      }
    });
  });
  container.querySelectorAll('[data-invoice-act]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = (btn as HTMLElement).dataset.invoiceAct!;
      try {
        const res = await pb.send(`/api/const/acts/${id}/invoice`, { method: 'POST' });
        showToast(`Pre-factura enviada a Ventas en Borrador. Neto estimado: ${fmtMoney(res.breakdown?.net_payable || 0)}`, 'success');
        renderActasPage(container);
      } catch (err: any) {
        showToast(err?.message || 'Error enviando acta a Ventas', 'error');
      }
    });
  });
  container.querySelectorAll('[data-open-draft-inv]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const invId = (btn as HTMLElement).dataset.openDraftInv!;
      if (typeof (window as any).navigate === 'function') {
        await (window as any).navigate('ventas');
      }
      setTimeout(() => {
        if (typeof (window as any).editSalesInvoice === 'function') {
          (window as any).editSalesInvoice(invId);
        }
      }, 250);
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// MODALES DE CREACIÓN
// ─────────────────────────────────────────────────────────────────────────────
function showSimpleModal(
  title: string,
  bodyHtml: string,
  onSave: (modalEl: HTMLElement) => Promise<void>,
  maxWidthClass = 'max-w-lg'
) {
  const wrap = document.createElement('div');
  wrap.className = 'fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto';
  wrap.innerHTML = `
    <div class="bg-white rounded-2xl shadow-xl w-full ${maxWidthClass} max-h-[92vh] flex flex-col overflow-hidden my-auto">
      <div class="px-5 py-3 border-b border-slate-200 flex items-center justify-between shrink-0">
        <h3 class="text-sm font-bold text-slate-800">${escHtml(title)}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg leading-none px-1">&times;</button>
      </div>
      <div class="p-4 sm:p-5 space-y-3 overflow-y-auto flex-1">${bodyHtml}</div>
      <div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2 shrink-0">
        <button type="button" data-close-modal class="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-300 rounded-lg">Cancelar</button>
        <button type="button" data-save-modal class="px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">Guardar</button>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);
  wrap.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', () => wrap.remove()));
  wrap.querySelector('[data-save-modal]')?.addEventListener('click', async () => {
    try {
      await onSave(wrap);
      wrap.remove();
    } catch (err: any) {
      const fieldErrs = err?.data?.data || err?.response?.data;
      const detail = fieldErrs && typeof fieldErrs === 'object'
        ? Object.entries(fieldErrs).map(([k, v]: any) => `${k}: ${v?.message || v}`).join(' | ')
        : '';
      showToast((err?.message || 'Error guardando registro') + (detail ? ` (${detail})` : ''), 'error');
    }
  });
  return wrap;
}

function openProjectModal(container: HTMLElement, existing?: any) {
  const isEdit = !!existing;
  const clientOpts = cachedClients.map((c) => `<option value="${escHtml(c.id)}" ${c.id === existing?.client_id ? 'selected' : ''}>${escHtml(c.name)}</option>`).join('');
  const ccOpts = cachedCostCenters.map((c) => `<option value="${escHtml(c.id)}" ${c.id === existing?.cost_center_id ? 'selected' : ''}>${escHtml(c.code)} - ${escHtml(c.name)}</option>`).join('');
  const whOpts = cachedWarehouses.map((w) => `<option value="${escHtml(w.id)}" ${w.id === existing?.warehouse_id ? 'selected' : ''}>${escHtml(w.name)}</option>`).join('');
  const accOpts = (selId: string) => cachedAccounts.map((a) => `<option value="${escHtml(a.id)}" ${a.id === selId ? 'selected' : ''}>${escHtml(a.code)} - ${escHtml(a.name)}</option>`).join('');
  const cType = existing?.contract_type || 'AIU';
  const curStatus = existing?.status || 'active';

  const modal = showSimpleModal(isEdit ? 'Editar Obra / Contrato y AIU' : 'Nueva Obra / Contrato', `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
      <div><label class="font-semibold block mb-1">Código</label><input id="m-code" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="OBR-001" value="${escHtml(existing?.code || '')}"></div>
      <div class="sm:col-span-2"><label class="font-semibold block mb-1">Nombre de la Obra</label><input id="m-name" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="Ej. Edificio Parque Central" value="${escHtml(existing?.name || '')}"></div>
      <div><label class="font-semibold block mb-1">Estado</label>
        <select id="m-status" class="w-full border rounded-lg px-2.5 py-1.5">
          <option value="planning" ${curStatus === 'planning' ? 'selected' : ''}>Planeación</option>
          <option value="active" ${curStatus === 'active' ? 'selected' : ''}>Activa</option>
          <option value="suspended" ${curStatus === 'suspended' ? 'selected' : ''}>Suspendida</option>
          <option value="closed" ${curStatus === 'closed' ? 'selected' : ''}>Cerrada</option>
        </select>
      </div>

      <div class="sm:col-span-2"><label class="font-semibold block mb-1">Cliente</label><select id="m-client" class="w-full border rounded-lg px-2.5 py-1.5">${clientOpts}</select></div>
      <div><label class="font-semibold block mb-1">Centro Costos</label><select id="m-cc" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${ccOpts}</select></div>
      <div><label class="font-semibold block mb-1">Bodega Obra</label><select id="m-wh" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${whOpts}</select></div>

      <div><label class="font-semibold block mb-1">Modalidad ${tip('Modalidad', 'Tipo tributario del contrato.', 'Define si el IVA aplica sobre la Utilidad (AIU) o total.', 'AIU grava 19% solo sobre Utilidad; Todo Costo sobre el total.')}</label>
        <select id="m-type" class="w-full border rounded-lg px-2.5 py-1.5">
          <option value="AIU" ${cType === 'AIU' ? 'selected' : ''}>AIU (IVA s/ Utilidad)</option>
          <option value="TODO_COSTO" ${cType === 'TODO_COSTO' ? 'selected' : ''}>Todo Costo (IVA Gen.)</option>
        </select>
      </div>
      <div id="m-aiu-box" class="sm:col-span-3 bg-amber-50/60 border border-amber-200 rounded-xl p-2.5 grid grid-cols-3 gap-2.5 items-end">
        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="font-semibold text-amber-900">% Admin (A) ${tip('AIU Variable', 'Porcentajes pactados por contrato (A + I + U).', 'Cada obra puede tener su propio % de Administración, Imprevistos y Utilidad.', 'Se aplican automáticamente al liquidar Actas y exportar PDF.')}</label>
          </div>
          <input id="m-a" type="number" step="0.1" min="0" max="100" value="${Number(existing?.pct_admin ?? 10)}" class="w-full border rounded-lg px-2.5 py-1.5 bg-white">
        </div>
        <div>
          <label class="font-semibold text-amber-900 block mb-1">% Imprev. (I)</label>
          <input id="m-i" type="number" step="0.1" min="0" max="100" value="${Number(existing?.pct_imprevistos ?? 5)}" class="w-full border rounded-lg px-2.5 py-1.5 bg-white">
        </div>
        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="font-semibold text-amber-900">% Utilidad (U)</label>
            <span id="m-aiu-total" class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-900">AIU: 20.0%</span>
          </div>
          <input id="m-u" type="number" step="0.1" min="0" max="100" value="${Number(existing?.pct_utilidad ?? 5)}" class="w-full border rounded-lg px-2.5 py-1.5 bg-white">
        </div>
      </div>

      <div><label class="font-semibold block mb-1">Valor Contrato</label><input id="m-val" type="number" min="0" value="${Number(existing?.contract_value ?? 0)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">% Anticipo ${tip('Anticipo', 'Porcentaje de amortización por acta.', 'Reduce el saldo del pasivo 2805 en cada cobro.', 'Se descuenta en cada acta hasta completar el anticipo recibido.')}</label><input id="m-adv-pct" type="number" step="0.1" min="0" max="100" value="${Number(existing?.advance_pct ?? 20)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">Anticipo Recibido $</label><input id="m-adv-tot" type="number" min="0" value="${Number(existing?.advance_total ?? 0)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div class="grid grid-cols-2 gap-2">
        <div><label class="font-semibold block mb-1">% Retegar. ${tip('Retegarantía', 'Garantía retenida por el cliente.', 'Asegura calidad de obra hasta la liquidación final.', 'Se descuenta del neto a pagar en cada acta (PUC 1345/1380).')}</label><input id="m-ret" type="number" step="0.1" min="0" max="100" value="${Number(existing?.retention_pct ?? 5)}" class="w-full border rounded-lg px-2 py-1.5"></div>
        <div><label class="font-semibold block mb-1">% ReteFte</label><input id="m-rf" type="number" step="0.1" min="0" max="100" value="${Number(existing?.retefuente_pct ?? 2)}" class="w-full border rounded-lg px-2 py-1.5"></div>
      </div>

      <div class="sm:col-span-2"><label class="font-semibold block mb-1">Cuenta Costo (71xx)</label><select id="m-acc-cost" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${accOpts(existing?.account_cost_id || '')}</select></div>
      <div class="sm:col-span-2"><label class="font-semibold block mb-1">Cuenta Inventario (14xx)</label><select id="m-acc-inv" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${accOpts(existing?.account_inv_id || '')}</select></div>
    </div>
  `, async (m) => {
    const val = (id: string) => (m.querySelector(`#${id}`) as HTMLInputElement | HTMLSelectElement)?.value || '';
    const code = val('m-code').trim();
    const name = val('m-name').trim();
    const client = val('m-client').trim();
    const contractType = val('m-type');
    if (!code || !name || !client) throw new Error('Código, Nombre y Cliente son obligatorios.');
    const clampPct = (n: number) => Math.max(0, Math.min(100, isNaN(n) ? 0 : n));
    const payload: any = {
      code,
      name,
      client_id: client,
      cost_center_id: val('m-cc') || null,
      warehouse_id: val('m-wh') || null,
      contract_type: contractType,
      pct_admin: contractType === 'AIU' ? clampPct(Number(val('m-a'))) : 0,
      pct_imprevistos: contractType === 'AIU' ? clampPct(Number(val('m-i'))) : 0,
      pct_utilidad: contractType === 'AIU' ? clampPct(Number(val('m-u'))) : 0,
      contract_value: Math.max(0, Number(val('m-val') || 0)),
      advance_pct: clampPct(Number(val('m-adv-pct'))),
      advance_total: Math.max(0, Number(val('m-adv-tot') || 0)),
      retention_pct: clampPct(Number(val('m-ret'))),
      retefuente_pct: clampPct(Number(val('m-rf') || 2)),
      account_cost_id: val('m-acc-cost') || null,
      account_inv_id: val('m-acc-inv') || null,
      status: val('m-status') || 'active',
    };
    if (isEdit) {
      await pb.collection('const_projects').update(existing.id, payload);
      showToast('Obra actualizada correctamente', 'success');
    } else {
      payload.advance_amortized = 0;
      const created = await pb.collection('const_projects').create(payload);
      selectedProjectId = created.id;
      showToast('Obra creada correctamente', 'success');
    }
    await ensureBaseCatalogs();
    await renderProyectosPage(container);
  }, 'max-w-4xl');

  const syncAiuUi = () => {
    const typeEl = modal.querySelector('#m-type') as HTMLSelectElement;
    const boxEl = modal.querySelector('#m-aiu-box') as HTMLElement;
    const totEl = modal.querySelector('#m-aiu-total') as HTMLElement;
    const a = Number((modal.querySelector('#m-a') as HTMLInputElement)?.value || 0);
    const i = Number((modal.querySelector('#m-i') as HTMLInputElement)?.value || 0);
    const u = Number((modal.querySelector('#m-u') as HTMLInputElement)?.value || 0);
    const isAiu = typeEl?.value === 'AIU';
    if (boxEl) boxEl.style.display = isAiu ? 'grid' : 'none';
    if (totEl) totEl.textContent = `Total AIU: ${(a + i + u).toFixed(1)}%`;
  };
  modal.querySelector('#m-type')?.addEventListener('change', syncAiuUi);
  ['#m-a', '#m-i', '#m-u'].forEach((id) => modal.querySelector(id)?.addEventListener('input', syncAiuUi));
  syncAiuUi();
}

function suggestNextChapterCode(chapters: any[]): string {
  const used = new Set(chapters.map((c: any) => String(c.code || '').trim().toUpperCase()));
  let n = chapters.length + 1;
  while (used.has(String(n).padStart(2, '0'))) n++;
  return String(n).padStart(2, '0');
}

function suggestNextItemCode(chapter: any, items: any[]): string {
  const prefix = String(chapter?.code || '01').trim();
  const used = new Set(items.map((i: any) => String(i.code || '').trim().toUpperCase()));
  const chCount = items.filter((i: any) => i.chapter_id === chapter?.id).length;
  let n = chCount + 1;
  while (used.has(`${prefix}.${String(n).padStart(2, '0')}`.toUpperCase())) n++;
  return `${prefix}.${String(n).padStart(2, '0')}`;
}

function openChapterModal(container: HTMLElement, existing?: any, allChapters: any[] = []) {
  const suggestedCode = existing?.code || suggestNextChapterCode(allChapters);
  showSimpleModal(existing ? 'Editar Capítulo de Obra' : 'Nuevo Capítulo de Obra', `
    <div class="grid grid-cols-3 gap-3 text-xs">
      <div><label class="font-semibold block mb-1">Código</label><input id="ch-code" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="01" value="${escHtml(suggestedCode)}"></div>
      <div class="col-span-2"><label class="font-semibold block mb-1">Nombre del Capítulo</label><input id="ch-name" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="Preliminares y Cimentación" value="${escHtml(existing?.name || '')}"></div>
      <div><label class="font-semibold block mb-1">Orden</label><input id="ch-order" type="number" min="0" class="w-full border rounded-lg px-2.5 py-1.5" value="${Number(existing?.order_index ?? (allChapters.length + 1))}"></div>
    </div>
  `, async (m) => {
    const code = (m.querySelector('#ch-code') as HTMLInputElement).value.trim().toUpperCase();
    const name = (m.querySelector('#ch-name') as HTMLInputElement).value.trim();
    const order_index = Math.max(0, Number((m.querySelector('#ch-order') as HTMLInputElement).value || 0));
    if (!code || !name) throw new Error('Código y Nombre son obligatorios.');
    const dup = allChapters.find((c: any) => c.id !== existing?.id && String(c.code || '').trim().toUpperCase() === code);
    if (dup) throw new Error(`Ya existe un capítulo con el código "${code}" en esta obra.`);
    if (existing) {
      await pb.collection('const_chapters').update(existing.id, { code, name, order_index });
      showToast('Capítulo actualizado', 'success');
    } else {
      await pb.collection('const_chapters').create({ project_id: selectedProjectId, code, name, order_index });
      showToast('Capítulo creado', 'success');
    }
    await renderPresupuestoPage(container);
  });
}

function openNewApuItemModal(container: HTMLElement, chapters: any[], defaultChapterId?: string, existing?: any, allItems: any[] = []) {
  if (!chapters || chapters.length === 0) {
    showToast('Primero crea al menos un capítulo para esta obra.', 'warning');
    openChapterModal(container, undefined, chapters);
    return;
  }
  const selectedChId = existing?.chapter_id || defaultChapterId || chapters[0]?.id;
  const selectedChObj = chapters.find((c: any) => c.id === selectedChId) || chapters[0];
  const suggestedItemCode = existing?.code || suggestNextItemCode(selectedChObj, allItems);
  const chOpts = chapters.map((c) => `<option value="${escHtml(c.id)}" ${c.id === selectedChId ? 'selected' : ''}>${escHtml(c.code)} - ${escHtml(c.name)}</option>`).join('');
  showSimpleModal(existing ? 'Editar Ítem APU' : 'Nuevo Ítem APU', `
    <div class="grid grid-cols-2 gap-3 text-xs">
      <div class="col-span-2"><label class="font-semibold block mb-1">Capítulo</label><select id="ai-ch" class="w-full border rounded-lg px-2.5 py-1.5">${chOpts}</select></div>
      <div><label class="font-semibold block mb-1">Código</label><input id="ai-code" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="01.01" value="${escHtml(suggestedItemCode)}"></div>
      <div><label class="font-semibold block mb-1">Unidad</label><input id="ai-unit" class="w-full border rounded-lg px-2.5 py-1.5" value="${escHtml(existing?.unit || 'M2')}"></div>
      <div class="col-span-2"><label class="font-semibold block mb-1">Descripción</label><input id="ai-desc" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="Excavación manual en tierra" value="${escHtml(existing?.description || '')}"></div>
      <div><label class="font-semibold block mb-1">Cantidad Presupuestada</label><input id="ai-qty" type="number" step="0.01" min="0" value="${Number(existing?.budget_qty ?? 1)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">Precio Unitario</label><input id="ai-price" type="number" step="1" min="0" value="${Number(existing?.unit_price ?? 0)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
    </div>
  `, async (m) => {
    const chapter_id = (m.querySelector('#ai-ch') as HTMLSelectElement).value;
    const code = (m.querySelector('#ai-code') as HTMLInputElement).value.trim().toUpperCase();
    const description = (m.querySelector('#ai-desc') as HTMLInputElement).value.trim();
    const unit = (m.querySelector('#ai-unit') as HTMLInputElement).value.trim();
    const qty = Math.max(0, Number((m.querySelector('#ai-qty') as HTMLInputElement).value || 0));
    const price = Math.max(0, Number((m.querySelector('#ai-price') as HTMLInputElement).value || 0));
    if (!code || !description || !unit) throw new Error('Código, Descripción y Unidad son obligatorios.');
    const dup = allItems.find((i: any) => i.id !== existing?.id && String(i.code || '').trim().toUpperCase() === code);
    if (dup) throw new Error(`Ya existe un ítem APU con el código "${code}" en esta obra.`);
    const payload = {
      chapter_id,
      code,
      description,
      unit,
      budget_qty: qty,
      unit_price: price,
      budget_total: Number((qty * price).toFixed(2)),
    };
    if (existing) {
      await pb.collection('const_apu_items').update(existing.id, payload);
      showToast('Ítem APU actualizado', 'success');
    } else {
      await pb.collection('const_apu_items').create({
        ...payload,
        project_id: selectedProjectId,
        executed_qty: 0,
      });
      showToast('Ítem APU agregado', 'success');
    }
    await renderPresupuestoPage(container);
  });
}

async function openViewRequisitionModal(req: any) {
  const lines = await pb.collection('const_requisition_lines').getFullList({
    filter: `requisition_id = "${safeId(req.id)}"`,
    expand: 'apu_item_id,product_id',
  }).catch(() => []);

  const lineRows = lines.map((l: any) => `
    <tr class="border-b border-slate-100 text-xs">
      <td class="py-2 px-2.5 font-mono text-slate-600">${escHtml(l.expand?.apu_item_id ? `${l.expand.apu_item_id.code} - ${l.expand.apu_item_id.description}` : '-')}</td>
      <td class="py-2 px-2.5 font-medium text-slate-800">${escHtml(l.expand?.product_id?.name || '-')}</td>
      <td class="py-2 px-2.5 text-right">${Number(l.qty || 0)}</td>
      <td class="py-2 px-2.5 text-right">${fmtMoney(l.unit_cost || 0)}</td>
      <td class="py-2 px-2.5 text-right font-semibold">${fmtMoney(l.line_total || 0)}</td>
    </tr>
  `).join('');

  const wrap = document.createElement('div');
  wrap.className = 'fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4';
  wrap.innerHTML = `
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">Detalle Requisición ${escHtml(req.number)}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
          <div><span class="text-slate-400 block text-[10px]">Fecha</span><strong>${escHtml(req.date)}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Bodega</span><strong>${escHtml(req.expand?.warehouse_id?.name || '-')}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Solicitante</span><strong>${escHtml(req.requested_by || '-')}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Costo Total</span><strong class="text-indigo-700">${fmtMoney(req.total_cost || 0)}</strong></div>
        </div>
        ${req.notes ? `<div class="text-slate-600"><strong>Notas:</strong> ${escHtml(req.notes)}</div>` : ''}
        <table class="w-full text-left border-collapse border border-slate-200 rounded-lg overflow-hidden">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600">
              <th class="py-2 px-2.5">Ítem APU Destino</th>
              <th class="py-2 px-2.5">Material</th>
              <th class="py-2 px-2.5 text-right">Cant.</th>
              <th class="py-2 px-2.5 text-right">Costo Unit.</th>
              <th class="py-2 px-2.5 text-right">Total</th>
            </tr>
          </thead>
          <tbody>${lineRows || '<tr><td colspan="5" class="py-4 text-center text-slate-400">Sin líneas registradas.</td></tr>'}</tbody>
        </table>
      </div>
      <div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
        <button type="button" data-close-modal class="px-4 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg">Cerrar</button>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);
  wrap.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', () => wrap.remove()));
}

async function openRequisitionModal(container: HTMLElement, existing?: any) {
  const proj = cachedProjects.find((p) => p.id === selectedProjectId);
  const [apuItems, numInfo, existingLines] = await Promise.all([
    pb.collection('const_apu_items').getFullList({ filter: `project_id = "${safeId(selectedProjectId)}"`, sort: 'code' }).catch(() => []),
    existing ? Promise.resolve(null) : getNextReqNumberSuggestion(),
    existing
      ? pb.collection('const_requisition_lines').getFullList({ filter: `requisition_id = "${safeId(existing.id)}"`, expand: 'product_id' }).catch(() => [])
      : Promise.resolve([]),
  ]);

  if (apuItems.length === 0) {
    showToast('Primero debes registrar al menos un Ítem APU en Presupuesto para asignarlo a la requisición.', 'warning');
    return;
  }
  if (cachedProducts.length === 0) {
    showToast('No hay productos activos en el catálogo para requisitar.', 'warning');
    return;
  }
  if (cachedWarehouses.length === 0) {
    showToast('No hay bodegas configuradas para despachar la requisición.', 'warning');
    return;
  }

  const defaultWh = existing?.warehouse_id || proj?.warehouse_id || cachedWarehouses[0]?.id || '';
  const whOpts = cachedWarehouses.map((w) => `<option value="${escHtml(w.id)}" ${w.id === defaultWh ? 'selected' : ''}>${escHtml(w.name)}</option>`).join('');
  const apuOpts = (selId: string) =>
    `<option value="">-- Seleccionar Ítem APU --</option>` +
    apuItems.map((i: any) => `<option value="${escHtml(i.id)}" ${i.id === selId ? 'selected' : ''}>${escHtml(i.code)} - ${escHtml(i.description)}</option>`).join('');

  const initialNum = existing ? existing.number : (numInfo?.suggestion || 'RQ-0001');
  const initialDate = existing ? existing.date : new Date().toISOString().slice(0, 10);

  const normalizeTxt = (s: string) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  const wrap = document.createElement('div');
  wrap.className = 'fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4';
  wrap.innerHTML = `
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">${existing ? `Editar Requisición ${escHtml(existing.number)}` : 'Nueva Requisición de Almacén'}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <label class="font-semibold block mb-1">Número <span class="text-rose-500">*</span></label>
            <input id="rq-num" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 font-mono" value="${escHtml(initialNum)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Fecha <span class="text-rose-500">*</span></label>
            <input id="rq-date" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${escHtml(initialDate)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Solicitante <span class="text-rose-500">*</span></label>
            <input id="rq-by" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" placeholder="Residente de obra" value="${escHtml(existing?.requested_by || '')}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Bodega Obra <span class="text-rose-500">*</span></label>
            <select id="rq-wh" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5">${whOpts}</select>
          </div>
          <div class="col-span-2 md:col-span-4">
            <label class="font-semibold block mb-1">Notas (opcional)</label>
            <input id="rq-notes" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" placeholder="Observaciones del despacho" value="${escHtml(existing?.notes || '')}">
          </div>
        </div>

        <div class="border-t border-slate-200 pt-3">
          <div class="flex items-center justify-between mb-2">
            <span class="font-bold text-slate-700">Materiales Solicitados <span class="text-rose-500">*</span></span>
            <button type="button" id="rq-add-line" class="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-semibold">
              <i class="fas fa-plus mr-1"></i> Agregar Material
            </button>
          </div>
          <div id="rq-lines-container" class="space-y-2.5"></div>
        </div>
      </div>
      <div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
        <button type="button" data-close-modal class="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-300 rounded-lg">Cancelar</button>
        <button type="button" data-save-modal class="px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">${existing ? 'Guardar Cambios' : 'Guardar Borrador'}</button>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);
  wrap.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', () => wrap.remove()));

  const linesContainer = wrap.querySelector('#rq-lines-container') as HTMLElement;

  const addLineRow = (lineData?: { id?: string; apu_item_id?: string; product_id?: string; product_label?: string; qty?: number }) => {
    const row = document.createElement('div');
    row.className = 'grid grid-cols-12 gap-2 items-start bg-slate-50 p-2.5 rounded-xl border border-slate-200 rq-line-row';
    if (lineData?.id) row.dataset.lineId = lineData.id;

    const prodObj = lineData?.product_id ? cachedProducts.find((p) => p.id === lineData.product_id) : null;
    const prodLabel = lineData?.product_label || (prodObj ? `${prodObj.code || prodObj.sku ? `[${prodObj.code || prodObj.sku}] ` : ''}${prodObj.name}` : '');

    row.innerHTML = `
      <div class="col-span-12 md:col-span-4">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Ítem APU Destino <span class="text-rose-500">*</span></label>
        <select class="rq-line-apu w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white">${apuOpts(lineData?.apu_item_id || '')}</select>
      </div>
      <div class="col-span-9 md:col-span-5 relative">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Buscar Producto / Material <span class="text-rose-500">*</span></label>
        <input type="hidden" class="rq-line-prod-id" value="${escHtml(lineData?.product_id || '')}">
        <div class="relative">
          <input type="text" autocomplete="off" class="rq-line-prod-search w-full border border-slate-300 rounded-lg pl-7 pr-7 py-1.5 bg-white" placeholder="Escribe nombre o código..." value="${escHtml(prodLabel)}">
          <i class="fas fa-search absolute left-2.5 top-2 text-slate-400 text-[11px]"></i>
          <button type="button" class="rq-line-prod-clear absolute right-2 top-1.5 text-slate-400 hover:text-rose-600 ${lineData?.product_id ? '' : 'hidden'}" title="Limpiar selección">&times;</button>
        </div>
        <div class="rq-line-prod-results hidden absolute left-0 right-0 z-50 mt-1 bg-white border border-slate-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"></div>
      </div>
      <div class="col-span-3 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Cantidad <span class="text-rose-500">*</span></label>
        <input type="number" step="0.01" min="0.01" class="rq-line-qty w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white text-right" value="${Number(lineData?.qty ?? 1)}">
      </div>
      <div class="col-span-12 md:col-span-1 flex justify-end md:pt-5">
        <button type="button" class="rq-del-line p-1.5 text-slate-400 hover:text-rose-600 rounded" title="Quitar línea"><i class="fas fa-trash"></i></button>
      </div>
    `;

    const searchInput = row.querySelector('.rq-line-prod-search') as HTMLInputElement;
    const hiddenId = row.querySelector('.rq-line-prod-id') as HTMLInputElement;
    const clearBtn = row.querySelector('.rq-line-prod-clear') as HTMLButtonElement;
    const resultsBox = row.querySelector('.rq-line-prod-results') as HTMLElement;

    const renderMatches = (q: string) => {
      const nq = normalizeTxt(q.trim());
      const matches = (nq
        ? cachedProducts.filter((p) => {
            const txt = normalizeTxt(`${p.code || ''} ${p.sku || ''} ${p.barcode || ''} ${p.name || ''}`);
            return txt.includes(nq);
          })
        : cachedProducts
      ).slice(0, 25);

      if (matches.length === 0) {
        resultsBox.innerHTML = `<div class="px-3 py-2 text-[11px] text-slate-400 italic">Sin coincidencias para "${escHtml(q)}"</div>`;
      } else {
        resultsBox.innerHTML = matches.map((p) => {
          const ref = p.code || p.sku || p.barcode || '';
          return `
            <button type="button" data-pick-prod="${escHtml(p.id)}" class="w-full text-left px-3 py-1.5 hover:bg-indigo-50 border-b border-slate-100 last:border-0 flex items-center justify-between gap-2">
              <span class="truncate"><strong class="font-mono text-indigo-700">${ref ? escHtml(ref) + ' ' : ''}</strong>${escHtml(p.name)}</span>
              ${p.unit ? `<span class="text-[10px] text-slate-400 shrink-0">${escHtml(p.unit)}</span>` : ''}
            </button>
          `;
        }).join('');
        resultsBox.querySelectorAll('[data-pick-prod]').forEach((btn) => {
          btn.addEventListener('mousedown', (ev) => {
            ev.preventDefault();
            const pid = (btn as HTMLElement).dataset.pickProd!;
            const p = cachedProducts.find((x) => x.id === pid);
            if (!p) return;
            const ref = p.code || p.sku || '';
            hiddenId.value = p.id;
            searchInput.value = `${ref ? `[${ref}] ` : ''}${p.name}`;
            clearBtn.classList.remove('hidden');
            resultsBox.classList.add('hidden');
          });
        });
      }
      resultsBox.classList.remove('hidden');
    };

    searchInput.addEventListener('focus', () => renderMatches(hiddenId.value ? '' : searchInput.value));
    searchInput.addEventListener('input', () => {
      hiddenId.value = '';
      clearBtn.classList.add('hidden');
      renderMatches(searchInput.value);
    });
    searchInput.addEventListener('blur', () => setTimeout(() => resultsBox.classList.add('hidden'), 150));
    clearBtn.addEventListener('click', () => {
      hiddenId.value = '';
      searchInput.value = '';
      clearBtn.classList.add('hidden');
      searchInput.focus();
    });
    row.querySelector('.rq-del-line')?.addEventListener('click', () => {
      if (linesContainer.querySelectorAll('.rq-line-row').length <= 1) {
        showToast('La requisición debe tener al menos una línea de material.', 'warning');
        return;
      }
      row.remove();
    });

    linesContainer.appendChild(row);
  };

  if (existing && existingLines.length > 0) {
    existingLines.forEach((l: any) => addLineRow({
      id: l.id,
      apu_item_id: l.apu_item_id,
      product_id: l.product_id,
      product_label: l.expand?.product_id ? `${l.expand.product_id.code || l.expand.product_id.sku ? `[${l.expand.product_id.code || l.expand.product_id.sku}] ` : ''}${l.expand.product_id.name}` : '',
      qty: l.qty,
    }));
  } else {
    addLineRow();
  }

  wrap.querySelector('#rq-add-line')?.addEventListener('click', () => addLineRow());

  wrap.querySelector('[data-save-modal]')?.addEventListener('click', async () => {
    try {
      const number = (wrap.querySelector('#rq-num') as HTMLInputElement).value.trim();
      const date = (wrap.querySelector('#rq-date') as HTMLInputElement).value;
      const requested_by = (wrap.querySelector('#rq-by') as HTMLInputElement).value.trim();
      const warehouse_id = (wrap.querySelector('#rq-wh') as HTMLSelectElement).value;
      const notes = (wrap.querySelector('#rq-notes') as HTMLInputElement).value.trim();

      if (!number) throw new Error('El Número de requisición es obligatorio.');
      if (!date) throw new Error('La Fecha es obligatoria.');
      if (!requested_by) throw new Error('El Solicitante es obligatorio.');
      if (!warehouse_id) throw new Error('La Bodega de Obra es obligatoria.');

      const rowEls = Array.from(linesContainer.querySelectorAll('.rq-line-row')) as HTMLElement[];
      if (rowEls.length === 0) throw new Error('Agrega al menos un material.');

      const parsedLines = rowEls.map((row, idx) => {
        const apu_item_id = (row.querySelector('.rq-line-apu') as HTMLSelectElement).value;
        const product_id = (row.querySelector('.rq-line-prod-id') as HTMLInputElement).value;
        const qty = Number((row.querySelector('.rq-line-qty') as HTMLInputElement).value || 0);
        if (!apu_item_id) throw new Error(`Línea ${idx + 1}: El Ítem APU Destino es obligatorio.`);
        if (!product_id) throw new Error(`Línea ${idx + 1}: Debes seleccionar un producto del buscador.`);
        if (qty <= 0) throw new Error(`Línea ${idx + 1}: La cantidad debe ser mayor a 0.`);
        return { id: row.dataset.lineId || '', apu_item_id, product_id, qty };
      });

      if (existing) {
        await pb.collection('const_requisitions').update(existing.id, { number, date, requested_by, warehouse_id, notes });
        const keptIds = new Set(parsedLines.filter((l) => l.id).map((l) => l.id));
        for (const old of existingLines) {
          if (!keptIds.has(old.id)) await pb.collection('const_requisition_lines').delete(old.id);
        }
        for (const l of parsedLines) {
          if (l.id) {
            await pb.collection('const_requisition_lines').update(l.id, { apu_item_id: l.apu_item_id, product_id: l.product_id, qty: l.qty });
          } else {
            await pb.collection('const_requisition_lines').create({ requisition_id: existing.id, apu_item_id: l.apu_item_id, product_id: l.product_id, qty: l.qty });
          }
        }
        showToast('Requisición actualizada', 'success');
      } else {
        const req = await pb.collection('const_requisitions').create({
          number,
          project_id: selectedProjectId,
          warehouse_id,
          date,
          requested_by,
          notes,
          status: 'draft',
        });
        try {
          for (const l of parsedLines) {
            await pb.collection('const_requisition_lines').create({
              requisition_id: req.id,
              apu_item_id: l.apu_item_id,
              product_id: l.product_id,
              qty: l.qty,
            });
          }
        } catch (lineErr) {
          await pb.collection('const_requisitions').delete(req.id).catch(() => {});
          throw lineErr;
        }
        if (numInfo) {
          const pref = numInfo.cfg.prefix || '';
          const tail = pref && number.startsWith(pref) ? number.slice(pref.length) : number;
          const usedNum = /^\d+$/.test(tail) ? Number(tail) : numInfo.nextSeq;
          if (usedNum >= numInfo.cfg.next_number) {
            await saveReqNumberingConfig({ ...numInfo.cfg, next_number: usedNum + 1 }, numInfo.recordId).catch(() => {});
          }
        }
        showToast('Requisición creada en borrador', 'success');
      }
      wrap.remove();
      await renderRequisicionesPage(container);
    } catch (err: any) {
      const fieldErrs = err?.data?.data || err?.response?.data;
      const detail = fieldErrs && typeof fieldErrs === 'object'
        ? Object.entries(fieldErrs).map(([k, v]: any) => `${k}: ${v?.message || v}`).join(' | ')
        : '';
      showToast((err?.message || 'Error guardando requisición') + (detail ? ` (${detail})` : ''), 'error');
    }
  });
}

async function openViewActModal(act: any) {
  const lines = await pb.collection('const_progress_act_lines').getFullList({
    filter: `act_id = "${safeId(act.id)}"`,
    expand: 'apu_item_id',
  }).catch(() => []);

  const lineRows = lines.map((l: any) => `
    <tr class="border-b border-slate-100 text-xs">
      <td class="py-2 px-2.5 font-mono text-slate-700">${escHtml(l.expand?.apu_item_id ? `${l.expand.apu_item_id.code} - ${l.expand.apu_item_id.description}` : '-')}</td>
      <td class="py-2 px-2.5 text-right text-slate-500">${Number(l.prev_qty || 0)}</td>
      <td class="py-2 px-2.5 text-right font-semibold">${Number(l.current_qty || 0)}</td>
      <td class="py-2 px-2.5 text-right">${fmtMoney(l.unit_price || 0)}</td>
      <td class="py-2 px-2.5 text-right font-semibold">${fmtMoney(l.line_total || 0)}</td>
    </tr>
  `).join('');

  const wrap = document.createElement('div');
  wrap.className = 'fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4';
  wrap.innerHTML = `
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">Detalle Acta #${act.act_number} (${escHtml(act.code)})</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
          <div><span class="text-slate-400 block text-[10px]">Fecha Corte</span><strong>${escHtml(act.date)}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Costo Directo</span><strong>${fmtMoney(act.gross_amount || 0)}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">AIU + IVA</span><strong>${fmtMoney((act.admin_amount || 0) + (act.imprevistos_amount || 0) + (act.utilidad_amount || 0) + (act.iva_amount || 0))}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Neto a Cobrar</span><strong class="text-indigo-700">${fmtMoney(act.net_payable || 0)}</strong></div>
        </div>
        ${act.period_from || act.period_to ? `<div class="text-slate-600"><strong>Período:</strong> ${escHtml(act.period_from || '-')} al ${escHtml(act.period_to || '-')}</div>` : ''}
        ${act.notes ? `<div class="text-slate-600"><strong>Notas:</strong> ${escHtml(act.notes)}</div>` : ''}
        <table class="w-full text-left border-collapse border border-slate-200 rounded-lg overflow-hidden">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600">
              <th class="py-2 px-2.5">Ítem APU</th>
              <th class="py-2 px-2.5 text-right">Ejec. Ant.</th>
              <th class="py-2 px-2.5 text-right">Cant. Corte</th>
              <th class="py-2 px-2.5 text-right">Precio Unit.</th>
              <th class="py-2 px-2.5 text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody>${lineRows || '<tr><td colspan="5" class="py-4 text-center text-slate-400">Sin líneas registradas.</td></tr>'}</tbody>
        </table>
      </div>
      <div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
        <button type="button" data-close-modal class="px-4 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg">Cerrar</button>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);
  wrap.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', () => wrap.remove()));
}

async function openActModal(container: HTMLElement, existingActs: any[] = [], existing?: any) {
  const [apuItems, codeInfo, existingLines] = await Promise.all([
    pb.collection('const_apu_items').getFullList({ filter: `project_id = "${safeId(selectedProjectId)}"`, sort: 'code' }).catch(() => []),
    existing ? Promise.resolve(null) : getNextActCodeSuggestion(),
    existing
      ? pb.collection('const_progress_act_lines').getFullList({ filter: `act_id = "${safeId(existing.id)}"` }).catch(() => [])
      : Promise.resolve([]),
  ]);

  if (apuItems.length === 0) {
    showToast('Primero registra ítems APU en Presupuesto para poder crear un Acta.', 'warning');
    return;
  }

  const maxActNum = existingActs.reduce((mx: number, a: any) => Math.max(mx, Number(a.act_number || 0)), 0);
  const initialActNum = existing ? Number(existing.act_number || 1) : maxActNum + 1;
  const initialCode = existing ? existing.code : (codeInfo?.suggestion || 'ACT-0001');
  const initialDate = existing ? existing.date : new Date().toISOString().slice(0, 10);

  const apuOpts = (selId: string) =>
    `<option value="">-- Seleccionar Ítem APU --</option>` +
    apuItems.map((i: any) =>
      `<option value="${escHtml(i.id)}" data-price="${Number(i.unit_price || 0)}" data-exec="${Number(i.executed_qty || 0)}" data-budget="${Number(i.budget_qty || 0)}" ${i.id === selId ? 'selected' : ''}>${escHtml(i.code)} - ${escHtml(i.description)} (${fmtMoney(i.unit_price)})</option>`
    ).join('');

  const wrap = document.createElement('div');
  wrap.className = 'fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4';
  wrap.innerHTML = `
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">${existing ? `Editar Acta #${existing.act_number} (${escHtml(existing.code)})` : 'Nueva Acta de Avance'}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <label class="font-semibold block mb-1">N° Acta <span class="text-rose-500">*</span></label>
            <input id="ac-num" type="number" min="1" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${initialActNum}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Código <span class="text-rose-500">*</span></label>
            <input id="ac-code" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 font-mono" value="${escHtml(initialCode)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Fecha Corte <span class="text-rose-500">*</span></label>
            <input id="ac-date" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${escHtml(initialDate)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Costo Directo Total</label>
            <div id="ac-gross-preview" class="w-full bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-indigo-700 text-right">$0</div>
          </div>
          <div>
            <label class="font-semibold block mb-1">Período Desde</label>
            <input id="ac-from" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${escHtml(existing?.period_from || '')}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Período Hasta</label>
            <input id="ac-to" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${escHtml(existing?.period_to || '')}">
          </div>
          <div class="col-span-2">
            <label class="font-semibold block mb-1">Notas (opcional)</label>
            <input id="ac-notes" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" placeholder="Observaciones del corte de obra" value="${escHtml(existing?.notes || '')}">
          </div>
        </div>

        <div class="border-t border-slate-200 pt-3">
          <div class="flex items-center justify-between mb-2">
            <span class="font-bold text-slate-700">Ítems APU Ejecutados <span class="text-rose-500">*</span></span>
            <button type="button" id="ac-add-line" class="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-semibold">
              <i class="fas fa-plus mr-1"></i> Agregar Ítem APU
            </button>
          </div>
          <div id="ac-lines-container" class="space-y-2.5"></div>
        </div>
      </div>
      <div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
        <button type="button" data-close-modal class="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-300 rounded-lg">Cancelar</button>
        <button type="button" data-save-modal class="px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">${existing ? 'Guardar Cambios' : 'Guardar Acta'}</button>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);
  wrap.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', () => wrap.remove()));

  const linesContainer = wrap.querySelector('#ac-lines-container') as HTMLElement;
  const grossPreviewEl = wrap.querySelector('#ac-gross-preview') as HTMLElement;

  const recalcGross = () => {
    let sum = 0;
    linesContainer.querySelectorAll('.ac-line-row').forEach((row) => {
      const sel = row.querySelector('.ac-line-apu') as HTMLSelectElement;
      const opt = sel.selectedOptions[0];
      const price = Number(opt?.dataset?.price || 0);
      const qty = Number((row.querySelector('.ac-line-qty') as HTMLInputElement).value || 0);
      const sub = Math.max(0, qty * price);
      sum += sub;
      const subEl = row.querySelector('.ac-line-sub');
      if (subEl) subEl.textContent = fmtMoney(sub);
    });
    grossPreviewEl.textContent = fmtMoney(sum);
  };

  const addLineRow = (lineData?: { id?: string; apu_item_id?: string; prev_qty?: number; current_qty?: number }) => {
    const row = document.createElement('div');
    row.className = 'grid grid-cols-12 gap-2 items-start bg-slate-50 p-2.5 rounded-xl border border-slate-200 ac-line-row';
    if (lineData?.id) row.dataset.lineId = lineData.id;

    row.innerHTML = `
      <div class="col-span-12 md:col-span-5">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Ítem APU <span class="text-rose-500">*</span></label>
        <select class="ac-line-apu w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white">${apuOpts(lineData?.apu_item_id || '')}</select>
      </div>
      <div class="col-span-4 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Ejec. Ant.</label>
        <div class="ac-line-prev bg-slate-100 border border-slate-200 rounded-lg px-2 py-1.5 text-right text-slate-600">0</div>
      </div>
      <div class="col-span-4 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Cant. Corte <span class="text-rose-500">*</span></label>
        <input type="number" step="0.01" min="0.01" class="ac-line-qty w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white text-right" value="${Number(lineData?.current_qty ?? 1)}">
      </div>
      <div class="col-span-4 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Subtotal</label>
        <div class="ac-line-sub bg-slate-100 border border-slate-200 rounded-lg px-2 py-1.5 text-right font-semibold text-slate-700">$0</div>
      </div>
      <div class="col-span-12 md:col-span-1 flex justify-end md:pt-5">
        <button type="button" class="ac-del-line p-1.5 text-slate-400 hover:text-rose-600 rounded" title="Quitar línea"><i class="fas fa-trash"></i></button>
      </div>
    `;

    const sel = row.querySelector('.ac-line-apu') as HTMLSelectElement;
    const prevEl = row.querySelector('.ac-line-prev') as HTMLElement;
    const qtyEl = row.querySelector('.ac-line-qty') as HTMLInputElement;

    const syncPrev = () => {
      const opt = sel.selectedOptions[0];
      const prev = lineData?.prev_qty !== undefined && sel.value === lineData.apu_item_id
        ? Number(lineData.prev_qty)
        : Number(opt?.dataset?.exec || 0);
      prevEl.textContent = String(prev);
      recalcGross();
    };

    sel.addEventListener('change', syncPrev);
    qtyEl.addEventListener('input', recalcGross);
    row.querySelector('.ac-del-line')?.addEventListener('click', () => {
      if (linesContainer.querySelectorAll('.ac-line-row').length <= 1) {
        showToast('El acta debe tener al menos un ítem APU.', 'warning');
        return;
      }
      row.remove();
      recalcGross();
    });

    linesContainer.appendChild(row);
    syncPrev();
  };

  if (existing && existingLines.length > 0) {
    existingLines.forEach((l: any) => addLineRow({
      id: l.id,
      apu_item_id: l.apu_item_id,
      prev_qty: l.prev_qty,
      current_qty: l.current_qty,
    }));
  } else {
    addLineRow();
  }

  wrap.querySelector('#ac-add-line')?.addEventListener('click', () => addLineRow());

  wrap.querySelector('[data-save-modal]')?.addEventListener('click', async () => {
    try {
      const actNum = Math.floor(Number((wrap.querySelector('#ac-num') as HTMLInputElement).value || 0));
      const code = (wrap.querySelector('#ac-code') as HTMLInputElement).value.trim().toUpperCase();
      const date = (wrap.querySelector('#ac-date') as HTMLInputElement).value;
      const period_from = (wrap.querySelector('#ac-from') as HTMLInputElement).value;
      const period_to = (wrap.querySelector('#ac-to') as HTMLInputElement).value;
      const notes = (wrap.querySelector('#ac-notes') as HTMLInputElement).value.trim();

      if (actNum < 1 || !code || !date) throw new Error('N° Acta, Código y Fecha Corte son obligatorios.');
      const dupNum = existingActs.find((a: any) => a.id !== existing?.id && Number(a.act_number) === actNum);
      if (dupNum) throw new Error(`Ya existe un Acta #${actNum} en esta obra.`);

      const rowEls = Array.from(linesContainer.querySelectorAll('.ac-line-row')) as HTMLElement[];
      if (rowEls.length === 0) throw new Error('Agrega al menos un ítem APU.');

      let grossAmount = 0;
      const parsedLines = rowEls.map((row, idx) => {
        const sel = row.querySelector('.ac-line-apu') as HTMLSelectElement;
        const apu_item_id = sel.value;
        const opt = sel.selectedOptions[0];
        const price = Number(opt?.dataset?.price || 0);
        const prev_qty = Number((row.querySelector('.ac-line-prev') as HTMLElement).textContent || 0);
        const current_qty = Number((row.querySelector('.ac-line-qty') as HTMLInputElement).value || 0);
        if (!apu_item_id) throw new Error(`Línea ${idx + 1}: Selecciona un Ítem APU.`);
        if (current_qty <= 0) throw new Error(`Línea ${idx + 1}: La cantidad ejecutada debe ser mayor a 0.`);
        const line_total = Number((current_qty * price).toFixed(2));
        grossAmount += line_total;
        return { id: row.dataset.lineId || '', apu_item_id, prev_qty, current_qty, unit_price: price, line_total };
      });
      grossAmount = Number(grossAmount.toFixed(2));

      if (existing) {
        await pb.collection('const_progress_acts').update(existing.id, {
          act_number: actNum,
          code,
          date,
          period_from,
          period_to,
          notes,
          gross_amount: grossAmount,
        });
        const keptIds = new Set(parsedLines.filter((l) => l.id).map((l) => l.id));
        for (const old of existingLines) {
          if (!keptIds.has(old.id)) await pb.collection('const_progress_act_lines').delete(old.id);
        }
        for (const l of parsedLines) {
          if (l.id) {
            await pb.collection('const_progress_act_lines').update(l.id, {
              apu_item_id: l.apu_item_id,
              prev_qty: l.prev_qty,
              current_qty: l.current_qty,
              unit_price: l.unit_price,
              line_total: l.line_total,
            });
          } else {
            await pb.collection('const_progress_act_lines').create({
              act_id: existing.id,
              apu_item_id: l.apu_item_id,
              prev_qty: l.prev_qty,
              current_qty: l.current_qty,
              unit_price: l.unit_price,
              line_total: l.line_total,
            });
          }
        }
        showToast('Acta actualizada', 'success');
      } else {
        const act = await pb.collection('const_progress_acts').create({
          project_id: selectedProjectId,
          act_number: actNum,
          code,
          date,
          period_from,
          period_to,
          notes,
          gross_amount: grossAmount,
          status: 'approved',
        });
        try {
          for (const l of parsedLines) {
            await pb.collection('const_progress_act_lines').create({
              act_id: act.id,
              apu_item_id: l.apu_item_id,
              prev_qty: l.prev_qty,
              current_qty: l.current_qty,
              unit_price: l.unit_price,
              line_total: l.line_total,
            });
          }
        } catch (lineErr) {
          await pb.collection('const_progress_acts').delete(act.id).catch(() => {});
          throw lineErr;
        }
        if (codeInfo) {
          const pref = codeInfo.cfg.prefix || '';
          const tail = pref && code.startsWith(pref) ? code.slice(pref.length) : code;
          const usedNum = /^\d+$/.test(tail) ? Number(tail) : codeInfo.nextSeq;
          if (usedNum >= codeInfo.cfg.next_number) {
            await saveDocNumberingConfig(ACT_NUM_SETTING_KEY, { ...codeInfo.cfg, next_number: usedNum + 1 }, codeInfo.recordId).catch(() => {});
          }
        }
        showToast('Acta registrada. Lista para facturar AIU/DIAN.', 'success');
      }
      wrap.remove();
      await renderActasPage(container);
    } catch (err: any) {
      const fieldErrs = err?.data?.data || err?.response?.data;
      const detail = fieldErrs && typeof fieldErrs === 'object'
        ? Object.entries(fieldErrs).map(([k, v]: any) => `${k}: ${v?.message || v}`).join(' | ')
        : '';
      showToast((err?.message || 'Error guardando acta') + (detail ? ` (${detail})` : ''), 'error');
    }
  });
}

export async function renderConstruccion(container: HTMLElement, page: ConstPage = 'proyectos') {
  container.innerHTML = `<div class="p-6 text-xs text-slate-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>`;
  await ensureBaseCatalogs();
  if (page === 'proyectos') await renderProyectosPage(container);
  else if (page === 'presupuesto') await renderPresupuestoPage(container);
  else if (page === 'requisiciones') await renderRequisicionesPage(container);
  else if (page === 'actas') await renderActasPage(container);
}

(window as any).renderConstruccion = (c: HTMLElement) => renderConstruccion(c, 'proyectos');
(window as any).renderConstPresupuestoPage = (c: HTMLElement) => renderConstruccion(c, 'presupuesto');
(window as any).renderConstRequisicionesPage = (c: HTMLElement) => renderConstruccion(c, 'requisiciones');
(window as any).renderConstActasPage = (c: HTMLElement) => renderConstruccion(c, 'actas');
