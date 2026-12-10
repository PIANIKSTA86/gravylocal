/**
 * Panel lateral deslizable (Drawer) para especificaciones técnicas de una línea de importación.
 * Reduce la carga cognitiva de la tabla principal manteniendo sincronizados los inputs del DOM.
 */

import { formatUnitOfMeasure } from './constants';

export function openImpLineDrawer(idx: number, initialTab: 'pesos' | 'aduana' = 'pesos') {
  const tr = document.getElementById(`imp-row-${idx}`);
  if (!tr) return;

  const esc = (window as any).esc || ((s: string) => String(s));
  const prodName = tr.querySelector('.imp-line-prod-name')?.textContent || 'Producto';
  const qtyVal = parseFloat((document.getElementById(`impl-qty-${idx}`) as HTMLInputElement)?.value || '0');
  const unitLabel = formatUnitOfMeasure(tr.getAttribute('data-prod-unit') || 'UND');

  const getVal = (id: string) => (document.getElementById(id) as HTMLInputElement)?.value || '';
  const setVal = (id: string, val: string, markOverridden = false) => {
    const el = document.getElementById(id) as HTMLInputElement;
    if (el) {
      el.value = val;
      if (markOverridden) el.dataset.overridden = 'true';
    }
  };

  const existing = document.getElementById('imp-line-drawer-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'imp-line-drawer-overlay';
  overlay.className = 'imp-drawer-backdrop';
  overlay.style.cssText = 'display:flex;justify-content:flex-end;z-index:10040;';

  overlay.innerHTML = `
    <div class="imp-drawer-panel imp-surface w-full max-w-md h-full flex flex-col shadow-2xl" role="dialog" aria-modal="true">
      <div class="p-4 border-b flex items-center justify-between" style="border-color:var(--imp-border-subtle)">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--imp-primary)">Especificaciones de Línea</span>
          <h4 class="font-bold text-sm truncate max-w-xs" style="color:var(--imp-text-main)">${esc(prodName)}</h4>
          <span class="text-[11px]" style="color:var(--imp-text-muted)">Cantidad actual: <strong class="font-mono">${qtyVal} ${esc(unitLabel)}</strong></span>
        </div>
        <button type="button" id="imp-drawer-close" class="btn btn-outline btn-xs imp-touch-target" title="Cerrar panel">
          <i class="fas fa-xmark"></i>
        </button>
      </div>

      <div class="flex border-b px-4 pt-2 gap-2" style="border-color:var(--imp-border-subtle)">
        <button type="button" class="imp-drawer-tab px-3 py-2 text-xs font-bold border-b-2 ${initialTab === 'pesos' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500'}" data-dtab="pesos">
          <i class="fas fa-weight-hanging mr-1"></i> Pesos & Cubicaje
        </button>
        <button type="button" class="imp-drawer-tab px-3 py-2 text-xs font-bold border-b-2 ${initialTab === 'aduana' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500'}" data-dtab="aduana">
          <i class="fas fa-file-invoice mr-1"></i> Manifiesto & Origen
        </button>
      </div>

      <div class="p-4 overflow-y-auto flex-1 space-y-4">
        <div id="imp-dpanel-pesos" class="${initialTab === 'pesos' ? '' : 'hidden'} space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="form-label text-xs font-bold">Peso Neto Total (Kg)</label>
              <input type="number" step="0.01" min="0" id="drw-peso-neto" class="form-input font-mono text-right" value="${esc(getVal(`impl-peso-neto-${idx}`))}">
            </div>
            <div>
              <label class="form-label text-xs font-bold">Peso Bruto Total (Kg)</label>
              <input type="number" step="0.01" min="0" id="drw-peso-bruto" class="form-input font-mono text-right" value="${esc(getVal(`impl-peso-bruto-${idx}`))}">
            </div>
          </div>
          <div id="drw-weight-warning" class="hidden p-2.5 rounded-lg bg-rose-50 border border-rose-300 text-rose-800 text-xs font-semibold">
            <i class="fas fa-triangle-exclamation mr-1"></i>
            El Peso Neto Total no puede ser mayor que el Peso Bruto Total (por definición aduanera, Peso Bruto ≥ Peso Neto).
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div>
              <label class="form-label text-[11px] font-bold">Largo (cm)</label>
              <input type="number" step="0.1" min="0" id="drw-largo" class="form-input font-mono text-right" value="${esc(getVal(`impl-largo-cm-${idx}`))}">
            </div>
            <div>
              <label class="form-label text-[11px] font-bold">Ancho (cm)</label>
              <input type="number" step="0.1" min="0" id="drw-ancho" class="form-input font-mono text-right" value="${esc(getVal(`impl-ancho-cm-${idx}`))}">
            </div>
            <div>
              <label class="form-label text-[11px] font-bold">Alto (cm)</label>
              <input type="number" step="0.1" min="0" id="drw-alto" class="form-input font-mono text-right" value="${esc(getVal(`impl-alto-cm-${idx}`))}">
            </div>
          </div>
          <div>
            <label class="form-label text-xs font-bold">Volumen Total CBM (m³)</label>
            <input type="number" step="0.0001" min="0" id="drw-cbm" class="form-input font-mono text-right" value="${esc(getVal(`impl-cbm-${idx}`))}">
            <p class="text-[10px] mt-1" style="color:var(--imp-text-muted)">Se recalcula automáticamente si editas Largo × Ancho × Alto.</p>
          </div>
        </div>

        <div id="imp-dpanel-aduana" class="${initialTab === 'aduana' ? '' : 'hidden'} space-y-3">
          <div>
            <label class="form-label text-xs font-bold">Nro. Manifiesto / Declaración</label>
            <input type="text" id="drw-manifest-num" class="form-input font-mono" placeholder="Ej: 260500..." value="${esc(getVal(`impl-manifest-num-${idx}`))}">
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="form-label text-xs font-bold">País de Origen</label>
              <input type="text" id="drw-pais-origen" class="form-input uppercase" placeholder="Ej: CN, US" value="${esc(getVal(`impl-pais-origen-${idx}`))}">
            </div>
            <div>
              <label class="form-label text-xs font-bold">Certificado de Origen</label>
              <input type="text" id="drw-cert-origen" class="form-input font-mono" placeholder="Nro. Certificado" value="${esc(getVal(`impl-cert-origen-${idx}`))}">
            </div>
          </div>
          <div>
            <label class="form-label text-xs font-bold">Soporte PDF / Manifiesto de Línea</label>
            <button type="button" class="btn btn-outline w-full imp-touch-target text-xs" id="drw-upload-manif">
              <i class="fas fa-upload mr-1.5"></i> Seleccionar o Reemplazar PDF
            </button>
          </div>
        </div>
      </div>

      <div class="p-4 border-t flex justify-end gap-2" style="border-color:var(--imp-border-subtle)">
        <button type="button" class="btn btn-outline btn-sm imp-touch-target" id="imp-drawer-cancel">Cancelar</button>
        <button type="button" class="btn btn-primary btn-sm imp-touch-target" id="imp-drawer-apply"><i class="fas fa-check mr-1"></i> Aplicar Cambios</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const switchTab = (tab: 'pesos' | 'aduana') => {
    overlay.querySelectorAll('.imp-drawer-tab').forEach((btn: any) => {
      const active = btn.getAttribute('data-dtab') === tab;
      btn.className = `imp-drawer-tab px-3 py-2 text-xs font-bold border-b-2 ${active ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500'}`;
    });
    overlay.querySelector('#imp-dpanel-pesos')?.classList.toggle('hidden', tab !== 'pesos');
    overlay.querySelector('#imp-dpanel-aduana')?.classList.toggle('hidden', tab !== 'aduana');
  };

  overlay.querySelectorAll('.imp-drawer-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-dtab') as any));
  });

  // Validación en vivo Peso Bruto >= Peso Neto
  const checkDrawerWeights = () => {
    const net = parseFloat((overlay.querySelector('#drw-peso-neto') as HTMLInputElement)?.value || '0');
    const gross = parseFloat((overlay.querySelector('#drw-peso-bruto') as HTMLInputElement)?.value || '0');
    const warnEl = overlay.querySelector('#drw-weight-warning');
    const invalid = gross > 0 && net > gross;
    if (warnEl) warnEl.classList.toggle('hidden', !invalid);
    return !invalid;
  };
  overlay.querySelector('#drw-peso-neto')?.addEventListener('input', checkDrawerWeights);
  overlay.querySelector('#drw-peso-bruto')?.addEventListener('input', checkDrawerWeights);
  checkDrawerWeights();

  // Recalcular CBM en vivo al cambiar dimensiones
  ['drw-largo', 'drw-ancho', 'drw-alto'].forEach((id) => {
    overlay.querySelector(`#${id}`)?.addEventListener('input', () => {
      const l = parseFloat((overlay.querySelector('#drw-largo') as HTMLInputElement)?.value || '0');
      const a = parseFloat((overlay.querySelector('#drw-ancho') as HTMLInputElement)?.value || '0');
      const h = parseFloat((overlay.querySelector('#drw-alto') as HTMLInputElement)?.value || '0');
      if (l > 0 && a > 0 && h > 0 && qtyVal > 0) {
        const cbmEl = overlay.querySelector('#drw-cbm') as HTMLInputElement;
        if (cbmEl) cbmEl.value = ((l * a * h * qtyVal) / 1000000).toFixed(4);
      }
    });
  });

  overlay.querySelector('#drw-upload-manif')?.addEventListener('click', () => {
    document.getElementById(`file-manifest-${idx}`)?.click();
  });

  const close = () => overlay.remove();
  overlay.querySelector('#imp-drawer-close')?.addEventListener('click', close);
  overlay.querySelector('#imp-drawer-cancel')?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  overlay.querySelector('#imp-drawer-apply')?.addEventListener('click', () => {
    if (!checkDrawerWeights()) {
      if (typeof (window as any).showToast === 'function') {
        (window as any).showToast('El Peso Neto Total no puede superar el Peso Bruto Total.', 'error');
      }
      return;
    }
    setVal(`impl-peso-neto-${idx}`, (overlay.querySelector('#drw-peso-neto') as HTMLInputElement)?.value || '0', true);
    setVal(`impl-peso-bruto-${idx}`, (overlay.querySelector('#drw-peso-bruto') as HTMLInputElement)?.value || '0', true);
    setVal(`impl-largo-cm-${idx}`, (overlay.querySelector('#drw-largo') as HTMLInputElement)?.value || '0', true);
    setVal(`impl-ancho-cm-${idx}`, (overlay.querySelector('#drw-ancho') as HTMLInputElement)?.value || '0', true);
    setVal(`impl-alto-cm-${idx}`, (overlay.querySelector('#drw-alto') as HTMLInputElement)?.value || '0', true);
    setVal(`impl-cbm-${idx}`, (overlay.querySelector('#drw-cbm') as HTMLInputElement)?.value || '0', true);
    setVal(`impl-manifest-num-${idx}`, (overlay.querySelector('#drw-manifest-num') as HTMLInputElement)?.value || '');
    setVal(`impl-pais-origen-${idx}`, (overlay.querySelector('#drw-pais-origen') as HTMLInputElement)?.value || '');
    setVal(`impl-cert-origen-${idx}`, (overlay.querySelector('#drw-cert-origen') as HTMLInputElement)?.value || '');

    if (typeof (window as any).impUpdateLinePesosStatus === 'function') {
      (window as any).impUpdateLinePesosStatus(idx);
    }
    const manifVal = (overlay.querySelector('#drw-manifest-num') as HTMLInputElement)?.value?.trim();
    const manifLbl = document.getElementById(`lbl-manif-btn-${idx}`);
    if (manifLbl) manifLbl.textContent = manifVal ? `Manif: ${manifVal}` : '+ Manif/PDF';

    if (typeof (window as any).impRecalcTotals === 'function') {
      (window as any).impRecalcTotals();
    }
    close();
  });
}
