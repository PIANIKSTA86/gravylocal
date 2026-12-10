/**
 * GRAVY v2.0 — comisiones.ts
 * Módulo integral de Comisiones a Vendedores (Empleados & Independientes).
 * Soporta esquemas multi-método (Venta, Recaudo proporcional, Recaudo escalonado por días),
 * reglas con prioridad explícita, liquidación anti-doble-pago, causación PUC y envío a Nómina.
 */

'use strict';

import { hasEmployeeRole } from '../utils/employee-roles';

interface CommissionSettings {
  basis: 'facturada' | 'cobrada';
  method: 'dinamico' | 'historico';
}

interface CommissionAccountingSettings {
  emp_debit_code: string;
  emp_credit_code: string;
  ind_debit_code: string;
  ind_credit_code: string;
  rete_credit_code: string;
  default_rete_rate: number;
}

const SETTINGS_KEY = 'commission_settings_v1';
const ACCOUNTING_KEY = 'commission_accounting_v1';

function defaultSettings(): CommissionSettings {
  return { basis: 'facturada', method: 'dinamico' };
}

function defaultAccounting(): CommissionAccountingSettings {
  return {
    emp_debit_code: '520518',
    emp_credit_code: '250505',
    ind_debit_code: '529505',
    ind_credit_code: '233520',
    rete_credit_code: '236520',
    default_rete_rate: 11
  };
}

async function getJsonSetting<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await (window as any).API.getSetting(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

async function saveJsonSetting(key: string, val: any, auditMsg: string) {
  await (window as any).API.setSetting(key, JSON.stringify(val));
  await (window as any).API.logAudit('CONFIG', key, null, auditMsg);
}

async function callCommApi(path: string, body: any): Promise<any> {
  const pb = (window as any).pb;
  const baseUrl = pb?.baseUrl || pb?.client?.baseUrl || '';
  const token = pb?.authStore?.token || pb?.client?.authStore?.token || localStorage.getItem('pb_token') || '';
  const res = await fetch(`${baseUrl}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: token } : {})
    },
    body: JSON.stringify(body || {})
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Error HTTP ${res.status}`);
  }
  return data;
}

let LATEST_REPORT_DATA: any[] = [];
let LATEST_PREVIEW_SUMMARY: any = null;

/* ═══════════════════════════════════════════════════════════
   RENDER PRINCIPAL
   ═══════════════════════════════════════════════════════════ */
export async function renderComisiones(container: HTMLElement) {
  const esc = (window as any).esc;
  const fmt = (window as any).fmt;
  const pb = (window as any).pb;

  container.innerHTML = `
    <div class="space-y-4 p-2">
      <div class="h-10 rounded-xl animate-pulse" style="background:var(--border-soft)"></div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        ${[1, 2, 3, 4].map(() => `<div class="h-24 rounded-2xl animate-pulse" style="background:var(--border-soft)"></div>`).join('')}
      </div>
      <div class="h-64 rounded-2xl animate-pulse" style="background:var(--border-soft)"></div>
    </div>
  `;

  try {
    const [cfg, accCfg, schemes, rules, sellers, products, settlements] = await Promise.all([
      getJsonSetting<CommissionSettings>(SETTINGS_KEY, defaultSettings()),
      getJsonSetting<CommissionAccountingSettings>(ACCOUNTING_KEY, defaultAccounting()),
      pb.listAll('commission_schemes', { sort: 'name' }).catch(() => [] as any[]),
      pb.listAll('commission_rules', { sort: 'priority,name', expand: 'product_id,seller_id,scheme_id' }).catch(() => [] as any[]),
      pb.listAll('third_parties', { filter: 'active=true', sort: 'name' }),
      pb.listAll('products', { filter: 'active=true', sort: 'name' }),
      pb.listAll('commission_settlements', { sort: '-period_to,-code', expand: 'seller_id' }).catch(() => [] as any[])
    ]);

    const sellerCandidates = sellers.filter((s: any) =>
      hasEmployeeRole(s, 'VENDEDOR') || (s.type === 'PROVEEDOR' && !!s.commission_scheme_id)
    );
    const categories = Array.from(new Set(products.map((p: any) => String(p.category || '').trim()).filter(Boolean))).sort();

    container.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="text-xl font-extrabold tracking-tight" style="color:var(--text-strong)">Comisiones a Vendedores</h3>
          ${((window as any).gravyInfoTip || (() => ''))({
            title: 'Motor de Comisiones',
            normative: 'PUC Colombia · Integración Nómina',
            whatIs: 'Cálculo multi-método de comisiones (por venta, por recaudo o por días de recaudo/mora).',
            purpose: 'Liquidar comisiones sin doble pago y contabilizarlas automáticamente hacia PUC y Nómina.',
            howItWorks: 'Define esquemas y reglas por prioridad, precalcula el período y genera la liquidación oficial.',
          })}
        </div>
      </div>

      <!-- PESTAÑAS -->
      <div class="flex flex-wrap gap-1 border-b mb-5" style="border-color:var(--border-soft)">
        <button class="tab-btn active" id="tab-btn-report" onclick="window.switchCommTab('report')"><i class="fas fa-calculator mr-2"></i>Liquidación y Pre-cálculo</button>
        <button class="tab-btn" id="tab-btn-settlements" onclick="window.switchCommTab('settlements')"><i class="fas fa-file-invoice-dollar mr-2"></i>Historial de Liquidaciones</button>
        <button class="tab-btn" id="tab-btn-schemes" onclick="window.switchCommTab('schemes')"><i class="fas fa-layer-group mr-2"></i>Esquemas y Reglas</button>
        <button class="tab-btn" id="tab-btn-settings" onclick="window.switchCommTab('settings')"><i class="fas fa-gears mr-2"></i>Configuración Contable</button>
      </div>

      <!-- 1. PESTAÑA LIQUIDACIÓN Y PRE-CÁLCULO -->
      <div id="comm-sect-report" class="comm-tab-panel">
        <div class="rounded-2xl border p-4 mb-5" style="background:var(--bg-panel);border-color:var(--border-soft)">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div class="form-group mb-0 md:col-span-3">
              <label class="form-label font-bold">Vendedor</label>
              <select id="comm-rep-seller" class="form-input">
                <option value="">— Todos los vendedores —</option>
                ${sellerCandidates.map((s: any) => `<option value="${s.id}">${esc(s.name)} (${s.type === 'EMPLEADO' ? 'Empleado' : 'Indep.'})</option>`).join('')}
              </select>
            </div>
            <div class="form-group mb-0 md:col-span-2">
              <label class="form-label font-bold">Desde</label>
              <input id="comm-rep-from" type="date" class="form-input" value="${(window as any).todayStr().slice(0, 8)}01">
            </div>
            <div class="form-group mb-0 md:col-span-2">
              <label class="form-label font-bold">Hasta</label>
              <input id="comm-rep-to" type="date" class="form-input" value="${(window as any).todayStr()}">
            </div>
            <div class="form-group mb-0 md:col-span-2">
              <label class="form-label font-bold">Simular Esquema</label>
              <select id="comm-rep-scheme" class="form-input">
                <option value="">(Según vendedor / global)</option>
                ${schemes.filter((sc: any) => sc.active).map((sc: any) => `<option value="${sc.id}">${esc(sc.name)}</option>`).join('')}
              </select>
            </div>
            <div class="flex flex-wrap gap-2 md:col-span-3 justify-end">
              <button class="btn btn-primary" id="btn-comm-run"><i class="fas fa-play mr-1"></i> Calcular</button>
              <button class="btn btn-outline" id="btn-comm-excel" disabled><i class="fas fa-file-excel mr-1"></i> Excel</button>
              <button class="btn btn-success" id="btn-comm-settle" disabled style="background:var(--color-success);color:#fff"><i class="fas fa-lock mr-1"></i> Liquidar</button>
            </div>
          </div>
        </div>

        <div id="comm-rep-kpis" class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5" style="display:none"></div>

        <div class="rounded-2xl border overflow-hidden" style="background:var(--bg-panel);border-color:var(--border-soft)">
          <div class="overflow-x-auto">
            <table class="data-table" id="comm-table-results">
              <thead>
                <tr>
                  <th style="width:36px"><input type="checkbox" id="comm-check-all" title="Seleccionar pendientes"></th>
                  <th>Factura / Recibo</th>
                  <th>Fecha</th>
                  <th>Vendedor</th>
                  <th>Esquema / Regla</th>
                  <th class="text-right">Base Neta</th>
                  <th class="text-right">Días</th>
                  <th class="text-right">% Com.</th>
                  <th class="text-right">Comisión</th>
                  <th>Estado Corte</th>
                </tr>
              </thead>
              <tbody id="comm-tbody-results">
                <tr><td colspan="10" class="text-center py-10" style="color:var(--text-tertiary)"><i class="fas fa-circle-info mr-2"></i>Selecciona filtros y haz clic en Calcular.</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 2. PESTAÑA HISTORIAL DE LIQUIDACIONES -->
      <div id="comm-sect-settlements" class="comm-tab-panel" style="display:none">
        <div class="rounded-2xl border overflow-hidden" style="background:var(--bg-panel);border-color:var(--border-soft)">
          <div class="overflow-x-auto">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Código Corte</th>
                  <th>Vendedor</th>
                  <th>Naturaleza</th>
                  <th>Período</th>
                  <th class="text-right">Bruto</th>
                  <th class="text-right">Retefuente</th>
                  <th class="text-right">Neto a Pagar</th>
                  <th>Integración</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                ${settlements.length ? settlements.map((st: any) => `
                  <tr>
                    <td class="font-mono font-bold" style="color:var(--brand-primary)">${esc(st.code)}</td>
                    <td class="font-medium">${esc(st.expand?.seller_id?.name || 'Vendedor')}</td>
                    <td><span class="badge ${st.seller_type === 'EMPLEADO' ? 'badge-blue' : 'badge-orange'}">${esc(st.seller_type)}</span></td>
                    <td class="text-xs">${esc(st.period_from)} → ${esc(st.period_to)}</td>
                    <td class="text-right font-semibold">${fmt(st.gross_commission)}</td>
                    <td class="text-right text-xs" style="color:var(--color-danger)">${st.retefuente_amount > 0 ? '-' + fmt(st.retefuente_amount) : '$0'}</td>
                    <td class="text-right font-extrabold" style="color:var(--color-success)">${fmt(st.net_payable)}</td>
                    <td class="text-xs">
                      ${st.transaction_id ? '<span class="badge badge-green">PUC</span>' : ''}
                      ${st.payroll_novelty_id ? '<span class="badge badge-blue">Nómina</span>' : ''}
                      ${!st.transaction_id && !st.payroll_novelty_id ? '<span class="text-gray-400">—</span>' : ''}
                    </td>
                    <td><span class="badge ${st.status === 'voided' ? 'badge-gray' : st.status === 'accounted' ? 'badge-green' : 'badge-blue'}">${esc((window as any).translateStatus ? (window as any).translateStatus(st.status) : st.status)}</span></td>
                    <td>
                      ${st.status !== 'voided' ? `<button class="btn btn-danger btn-sm" onclick="window.voidCommSettlement('${st.id}')"><i class="fas fa-ban"></i> Anular</button>` : '<span class="text-xs text-gray-400">Anulada</span>'}
                    </td>
                  </tr>
                `).join('') : `<tr><td colspan="10" class="text-center py-10" style="color:var(--text-tertiary)">No hay liquidaciones registradas.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 3. PESTAÑA ESQUEMAS Y REGLAS -->
      <div id="comm-sect-schemes" class="comm-tab-panel" style="display:none">
        <div class="flex justify-between items-center mb-3">
          <div>
            <h4 class="font-bold" style="color:var(--text-strong)"><i class="fas fa-layer-group mr-1" style="color:var(--brand-primary)"></i> Esquemas de Cálculo (Métodos y Tablas de Días)</h4>
            <p class="text-xs" style="color:var(--text-muted)">Define cómo se causa la comisión: por venta, por recaudo proporcional o escalonada según días de recaudo/mora.</p>
          </div>
          <button class="btn btn-primary btn-sm" id="btn-new-scheme"><i class="fas fa-plus mr-1"></i> Nuevo Esquema</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          ${schemes.length ? schemes.map((sc: any) => {
            let brackets: any[] = [];
            try { brackets = typeof sc.time_brackets === 'string' ? JSON.parse(sc.time_brackets) : (sc.time_brackets || []); } catch {}
            return `
              <div class="rounded-2xl border p-4 transition-all hover:shadow-md" style="background:var(--bg-panel);border-color:var(--border-soft)">
                <div class="flex justify-between items-start mb-2">
                  <div>
                    <h5 class="font-bold text-sm" style="color:var(--text-strong)">${esc(sc.name)}</h5>
                    <span class="badge ${sc.basis === 'venta_facturada' ? 'badge-blue' : sc.basis === 'recaudo_escalonado' ? 'badge-orange' : 'badge-green'} mt-1">${esc(sc.basis)}</span>
                  </div>
                  <button class="btn btn-outline btn-sm" onclick="window.editCommScheme('${sc.id}')"><i class="fas fa-pen"></i></button>
                </div>
                ${sc.basis === 'recaudo_escalonado' && brackets.length ? `
                  <div class="flex flex-wrap gap-1 mt-3">
                    ${brackets.map((b: any) => `<span class="text-[11px] px-2 py-0.5 rounded-full font-semibold" style="background:var(--brand-primary-soft);color:var(--brand-primary)">${b.min_days}-${b.max_days}d: ${b.rate}%</span>`).join('')}
                  </div>
                ` : `<p class="text-xs mt-2" style="color:var(--text-muted)">Ref: ${esc(sc.time_reference || 'emision_factura')} · Neto sin IVA</p>`}
              </div>
            `;
          }).join('') : `<div class="col-span-3 rounded-2xl border p-6 text-center text-sm" style="color:var(--text-tertiary);border-color:var(--border-soft)">No hay esquemas creados. Se usará el estándar global.</div>`}
        </div>

        <div class="flex justify-between items-center mb-3">
          <h4 class="font-bold" style="color:var(--text-strong)"><i class="fas fa-scale-balanced mr-1" style="color:var(--brand-blue)"></i> Reglas de Tarifa por Prioridad</h4>
          <button class="btn btn-primary btn-sm" id="btn-new-rule"><i class="fas fa-plus mr-1"></i> Nueva Regla</button>
        </div>
        <div class="rounded-2xl border overflow-hidden" style="background:var(--bg-panel);border-color:var(--border-soft)">
          <table class="data-table">
            <thead>
              <tr>
                <th class="text-center">Prioridad</th>
                <th>Nombre Regla</th>
                <th>Tipo Aplicación</th>
                <th>Vendedor</th>
                <th>Producto / Categoría</th>
                <th class="text-right">% Base</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${rules.length ? rules.map((r: any) => `
                <tr>
                  <td class="text-center font-mono font-bold">${r.priority ?? 100}</td>
                  <td class="font-semibold">${esc(r.name)}</td>
                  <td><span class="badge ${r.type === 'total_sale' ? 'badge-blue' : r.type === 'per_category' ? 'badge-green' : 'badge-orange'}">${esc(r.type)}</span></td>
                  <td>${r.expand?.seller_id ? esc(r.expand.seller_id.name) : '<span class="text-gray-400">— Global —</span>'}</td>
                  <td>${r.expand?.product_id ? `[${esc(r.expand.product_id.code)}] ${esc(r.expand.product_id.name)}` : r.category_name ? `Cat: ${esc(r.category_name)}` : '<span class="text-gray-400">— Todos —</span>'}</td>
                  <td class="text-right font-bold" style="color:var(--brand-blue)">${r.rate}%</td>
                  <td>${r.active ? '<span class="badge badge-green">Activa</span>' : '<span class="badge badge-gray">Inactiva</span>'}</td>
                  <td>
                    <div class="flex gap-2">
                      <button class="btn btn-outline btn-sm" onclick="window.editCommRule('${r.id}')"><i class="fas fa-pen"></i></button>
                      <button class="btn btn-danger btn-sm" onclick="window.toggleCommRule('${r.id}', ${r.active ? 'false' : 'true'})">
                        <i class="fas ${r.active ? 'fa-ban' : 'fa-check'}"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('') : `<tr><td colspan="8" class="text-center py-10" style="color:var(--text-tertiary)">No hay reglas de comisión configuradas.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      <!-- 4. PESTAÑA CONFIGURACIÓN CONTABLE (PUC) -->
      <div id="comm-sect-settings" class="comm-tab-panel" style="display:none">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="rounded-2xl border p-6" style="background:var(--bg-panel);border-color:var(--border-soft)">
            <h4 class="font-bold mb-4" style="color:var(--text-strong)"><i class="fas fa-sliders mr-2" style="color:var(--brand-primary)"></i> Parámetros Generales</h4>
            <div class="form-group">
              <label class="form-label font-bold">1. Base Global por Defecto</label>
              <select id="comm-cfg-basis" class="form-input">
                <option value="facturada" ${cfg.basis === 'facturada' ? 'selected' : ''}>Venta Facturada (Emisión)</option>
                <option value="cobrada" ${cfg.basis === 'cobrada' ? 'selected' : ''}>Venta Cobrada (Recaudos)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label font-bold">2. Método de Valoración</label>
              <select id="comm-cfg-method" class="form-input">
                <option value="dinamico" ${cfg.method === 'dinamico' ? 'selected' : ''}>Cálculo Dinámico (Reglas vigentes)</option>
                <option value="historico" ${cfg.method === 'historico' ? 'selected' : ''}>Histórico (Congela tarifa al facturar)</option>
              </select>
            </div>
            <div class="flex justify-end mt-4">
              <button class="btn btn-primary" id="btn-save-comm-settings"><i class="fas fa-floppy-disk mr-1"></i> Guardar Generales</button>
            </div>
          </div>

          <div class="rounded-2xl border p-6" style="background:var(--bg-panel);border-color:var(--border-soft)">
            <h4 class="font-bold mb-4" style="color:var(--text-strong)"><i class="fas fa-book mr-2" style="color:var(--brand-teal)"></i> Mapeo Contable PUC (Colombia)</h4>
            <div class="grid grid-cols-2 gap-3 text-sm">
              <div class="form-group">
                <label class="form-label font-bold">Gasto Empleado (Débito)</label>
                <input id="acc-emp-debit" class="form-input font-mono" value="${esc(accCfg.emp_debit_code)}">
              </div>
              <div class="form-group">
                <label class="form-label font-bold">Por Pagar Empleado (Crédito)</label>
                <input id="acc-emp-credit" class="form-input font-mono" value="${esc(accCfg.emp_credit_code)}">
              </div>
              <div class="form-group">
                <label class="form-label font-bold">Gasto Indep. (Débito)</label>
                <input id="acc-ind-debit" class="form-input font-mono" value="${esc(accCfg.ind_debit_code)}">
              </div>
              <div class="form-group">
                <label class="form-label font-bold">CxP Indep. (Crédito)</label>
                <input id="acc-ind-credit" class="form-input font-mono" value="${esc(accCfg.ind_credit_code)}">
              </div>
              <div class="form-group">
                <label class="form-label font-bold">Retefuente Comisiones</label>
                <input id="acc-rete-credit" class="form-input font-mono" value="${esc(accCfg.rete_credit_code)}">
              </div>
              <div class="form-group">
                <label class="form-label font-bold">% Retefuente Default</label>
                <input id="acc-rete-rate" type="number" step="0.1" class="form-input" value="${accCfg.default_rete_rate}">
              </div>
            </div>
            <div class="flex justify-end mt-4">
              <button class="btn btn-primary" id="btn-save-comm-accounting"><i class="fas fa-floppy-disk mr-1"></i> Guardar Mapeo PUC</button>
            </div>
          </div>
        </div>
      </div>

      <!-- DRAWER AUDITORÍA DE FACTURA -->
      <div id="comm-audit-drawer" class="fixed inset-y-0 right-0 w-full max-w-md shadow-2xl z-50 p-6 overflow-y-auto transition-transform" style="display:none;background:var(--bg-panel);border-left:1px solid var(--border-soft)">
        <div class="flex justify-between items-center mb-4 pb-3 border-b" style="border-color:var(--border-soft)">
          <h4 class="font-bold text-base" style="color:var(--text-strong)">Desglose de Cálculo</h4>
          <button class="btn btn-outline btn-sm" onclick="document.getElementById('comm-audit-drawer').style.display='none'"><i class="fas fa-xmark"></i></button>
        </div>
        <div id="comm-audit-drawer-body" class="space-y-3 text-sm"></div>
      </div>
    `;

    // Bind events INSIDE renderComisiones (corrige bug del botón Excel)
    document.getElementById('btn-save-comm-settings')?.addEventListener('click', async () => {
      const basis = (document.getElementById('comm-cfg-basis') as HTMLSelectElement).value as any;
      const method = (document.getElementById('comm-cfg-method') as HTMLSelectElement).value as any;
      await saveJsonSetting(SETTINGS_KEY, { basis, method }, 'Configuración de comisiones actualizada');
      (window as any).showToast('Parámetros globales guardados.', 'success');
      renderComisiones(container);
    });

    document.getElementById('btn-save-comm-accounting')?.addEventListener('click', async () => {
      const payload: CommissionAccountingSettings = {
        emp_debit_code: (document.getElementById('acc-emp-debit') as HTMLInputElement).value.trim(),
        emp_credit_code: (document.getElementById('acc-emp-credit') as HTMLInputElement).value.trim(),
        ind_debit_code: (document.getElementById('acc-ind-debit') as HTMLInputElement).value.trim(),
        ind_credit_code: (document.getElementById('acc-ind-credit') as HTMLInputElement).value.trim(),
        rete_credit_code: (document.getElementById('acc-rete-credit') as HTMLInputElement).value.trim(),
        default_rete_rate: parseFloat((document.getElementById('acc-rete-rate') as HTMLInputElement).value) || 11
      };
      await saveJsonSetting(ACCOUNTING_KEY, payload, 'Mapeo contable PUC de comisiones actualizado');
      (window as any).showToast('Mapeo contable PUC guardado.', 'success');
      renderComisiones(container);
    });

    document.getElementById('btn-new-rule')?.addEventListener('click', () =>
      (window as any).openCommRuleForm(null, () => renderComisiones(container), sellerCandidates, products, schemes, categories)
    );
    document.getElementById('btn-new-scheme')?.addEventListener('click', () =>
      (window as any).openCommSchemeForm(null, () => renderComisiones(container))
    );
    document.getElementById('btn-comm-run')?.addEventListener('click', () => (window as any).runCommissionsPreview(cfg));

    document.getElementById('btn-comm-excel')?.addEventListener('click', () => {
      if (!LATEST_REPORT_DATA.length) return;
      const headers = [
        { label: 'Factura', key: 'invoice_number' },
        { label: 'Fecha Factura', key: 'invoice_date' },
        { label: 'Recibo', key: 'receipt_number' },
        { label: 'Fecha Recaudo', key: 'receipt_date' },
        { label: 'Vendedor', key: 'seller_name' },
        { label: 'Naturaleza', key: 'seller_type' },
        { label: 'Esquema', key: 'scheme_name' },
        { label: 'Base Neta COP', key: 'base_amount' },
        { label: 'Días', key: 'days_elapsed' },
        { label: 'Tarifa %', key: 'applied_rate' },
        { label: 'Comisión COP', key: 'commission_amount' },
        { label: 'Corte', key: 'settled_code' }
      ];
      (window as any).exportToExcel(LATEST_REPORT_DATA, headers, 'Reporte_Comisiones');
    });

    document.getElementById('btn-comm-settle')?.addEventListener('click', () =>
      (window as any).openSettleModal(accCfg, () => {
        (window as any).runCommissionsPreview(cfg);
      })
    );

    document.getElementById('comm-check-all')?.addEventListener('change', (e: any) => {
      const checked = !!e.target.checked;
      document.querySelectorAll('.comm-row-chk:not(:disabled)').forEach((chk: any) => { chk.checked = checked; });
    });

    (window as any).editCommRule = (id: string) => {
      const match = rules.find((r: any) => r.id === id);
      if (match) (window as any).openCommRuleForm(match, () => renderComisiones(container), sellerCandidates, products, schemes, categories);
    };

    (window as any).editCommScheme = (id: string) => {
      const match = schemes.find((s: any) => s.id === id);
      if (match) (window as any).openCommSchemeForm(match, () => renderComisiones(container));
    };

    (window as any).toggleCommRule = async (id: string, active: boolean) => {
      await pb.update('commission_rules', id, { active });
      (window as any).showToast('Estado de regla actualizado.', 'success');
      renderComisiones(container);
    };

    (window as any).voidCommSettlement = async (settlementId: string) => {
      if (!confirm('¿Confirmas anular esta liquidación? Se liberarán las facturas/recibos y se anulará el asiento PUC si existe.')) return;
      try {
        await callCommApi('/api/gravy/commissions/void', { settlement_id: settlementId });
        (window as any).showToast('Liquidación anulada correctamente.', 'success');
        renderComisiones(container);
      } catch (err: any) {
        (window as any).showToast(err.message, 'error');
      }
    };

  } catch (err: any) {
    container.innerHTML = `<div class="p-8 text-center" style="color:var(--color-danger)"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

(window as any).switchCommTab = function (tabName: 'report' | 'settlements' | 'schemes' | 'settings') {
  document.querySelectorAll('.comm-tab-panel').forEach((el: any) => (el.style.display = 'none'));
  document.querySelectorAll('.tab-btn').forEach((el: any) => el.classList.remove('active'));
  const activePanel = document.getElementById(`comm-sect-${tabName}`);
  const activeBtn = document.getElementById(`tab-btn-${tabName}`);
  if (activePanel) activePanel.style.display = 'block';
  if (activeBtn) activeBtn.classList.add('active');
};

/* ═══════════════════════════════════════════════════════════
   PREVIEW DEL MOTOR UNIFICADO
   ═══════════════════════════════════════════════════════════ */
(window as any).runCommissionsPreview = async function (cfg: CommissionSettings) {
  const esc = (window as any).esc;
  const fmt = (window as any).fmt;
  const sellerId = (document.getElementById('comm-rep-seller') as HTMLSelectElement).value;
  const fromDate = (document.getElementById('comm-rep-from') as HTMLInputElement).value;
  const toDate = (document.getElementById('comm-rep-to') as HTMLInputElement).value;
  const schemeId = (document.getElementById('comm-rep-scheme') as HTMLSelectElement).value;
  const runBtn = document.getElementById('btn-comm-run') as HTMLButtonElement;
  const tbody = document.getElementById('comm-tbody-results');

  if (!fromDate || !toDate) {
    (window as any).showToast('Define el rango de fechas.', 'warning');
    return;
  }

  runBtn.disabled = true;
  if (tbody) {
    tbody.innerHTML = `<tr><td colspan="10" class="text-center py-10" style="color:var(--text-tertiary)"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando comisiones en motor unificado...</td></tr>`;
  }

  try {
    const res = await callCommApi('/api/gravy/commissions/preview', {
      seller_id: sellerId,
      from_date: fromDate,
      to_date: toDate,
      method: cfg.method,
      scheme_id: schemeId
    });

    LATEST_REPORT_DATA = res.rows || [];
    LATEST_PREVIEW_SUMMARY = res.summary || {};

    const kpiWrap = document.getElementById('comm-rep-kpis');
    if (kpiWrap) {
      kpiWrap.style.display = 'grid';
      kpiWrap.innerHTML = `
        ${commKpi('Base Neta Comisionable', fmt(LATEST_PREVIEW_SUMMARY.total_base || 0), 'fas fa-file-invoice', 'var(--brand-primary)', 'var(--brand-primary-light)')}
        ${commKpi('Recaudo Efectivo', fmt(LATEST_PREVIEW_SUMMARY.total_collected || 0), 'fas fa-sack-dollar', 'var(--brand-teal)', 'var(--brand-teal-soft)')}
        ${commKpi('Comisiones Totales', fmt(LATEST_PREVIEW_SUMMARY.total_commission || 0), 'fas fa-percent', 'var(--brand-blue)', 'var(--brand-blue-soft)')}
        ${commKpi('Ítems Pendientes / Liquidados', `${LATEST_PREVIEW_SUMMARY.pending_count || 0} / ${LATEST_PREVIEW_SUMMARY.settled_count || 0}`, 'fas fa-list-check', 'var(--color-warning)', 'var(--color-warning-bg)')}
      `;
    }

    if (tbody) {
      if (!LATEST_REPORT_DATA.length) {
        tbody.innerHTML = `<tr><td colspan="10" class="text-center py-10" style="color:var(--text-tertiary)">No se encontraron comisiones para los filtros seleccionados.</td></tr>`;
      } else {
        tbody.innerHTML = LATEST_REPORT_DATA.map((r: any, idx: number) => `
          <tr class="hover:bg-slate-50 cursor-pointer" onclick="window.inspectCommRow(${idx})">
            <td onclick="event.stopPropagation()">
              <input type="checkbox" class="comm-row-chk" data-idx="${idx}" ${r.settled_code ? 'disabled' : 'checked'}>
            </td>
            <td>
              <div class="font-mono font-bold text-xs" style="color:var(--brand-primary)">${esc(r.invoice_number)}</div>
              ${r.receipt_number ? `<div class="text-[11px]" style="color:var(--text-muted)">Rec: ${esc(r.receipt_number)}</div>` : ''}
            </td>
            <td class="text-xs">${esc(r.receipt_date || r.invoice_date)}</td>
            <td>
              <div class="font-medium text-xs">${esc(r.seller_name)}</div>
              <span class="text-[10px]" style="color:var(--text-muted)">${esc(r.seller_type)}</span>
            </td>
            <td>
              <div class="text-xs font-semibold">${esc(r.scheme_name)}</div>
              <div class="text-[11px]" style="color:var(--text-muted)">${esc(r.bracket_label)}</div>
            </td>
            <td class="text-right font-medium">${fmt(r.base_amount)}</td>
            <td class="text-right text-xs">${r.days_elapsed}d</td>
            <td class="text-right font-bold" style="color:var(--brand-blue)">${r.applied_rate}%</td>
            <td class="text-right font-extrabold" style="color:var(--color-success)">${fmt(r.commission_amount)}</td>
            <td>
              ${r.settled_code
                ? `<span class="badge badge-gray"><i class="fas fa-lock mr-1"></i>${esc(r.settled_code)}</span>`
                : `<span class="badge badge-green">Pendiente</span>`}
            </td>
          </tr>
        `).join('');
      }
    }

    (document.getElementById('btn-comm-excel') as HTMLButtonElement).disabled = LATEST_REPORT_DATA.length === 0;
    (document.getElementById('btn-comm-settle') as HTMLButtonElement).disabled = (LATEST_PREVIEW_SUMMARY.pending_count || 0) === 0;
  } catch (err: any) {
    if (tbody) tbody.innerHTML = `<tr><td colspan="10" class="text-center py-10" style="color:var(--color-danger)">${esc(err.message)}</td></tr>`;
    (window as any).showToast(err.message, 'error');
  } finally {
    runBtn.disabled = false;
  }
};

(window as any).inspectCommRow = function (idx: number) {
  const r = LATEST_REPORT_DATA[idx];
  if (!r) return;
  const fmt = (window as any).fmt;
  const esc = (window as any).esc;
  const drawer = document.getElementById('comm-audit-drawer');
  const body = document.getElementById('comm-audit-drawer-body');
  if (!drawer || !body) return;

  body.innerHTML = `
    <div class="p-3 rounded-xl" style="background:var(--bg-soft)">
      <div class="text-xs font-bold uppercase" style="color:var(--brand-primary)">Factura ${esc(r.invoice_number)}</div>
      <div class="font-semibold">${esc(r.customer_name)}</div>
      <div class="text-xs" style="color:var(--text-muted)">Vendedor: ${esc(r.seller_name)} (${esc(r.seller_type)})</div>
    </div>
    <div class="space-y-2 border-t pt-3" style="border-color:var(--border-soft)">
      <div class="flex justify-between"><span>Subtotal bruto factura:</span><strong>${fmt(r.raw_subtotal)}</strong></div>
      <div class="flex justify-between"><span>Devoluciones / Notas Crédito:</span><strong style="color:var(--color-danger)">-${fmt(r.returned_subtotal)}</strong></div>
      <div class="flex justify-between"><span>Base Neta aplicada:</span><strong>${fmt(r.base_amount)}</strong></div>
      <div class="flex justify-between"><span>Esquema / Regla:</span><strong>${esc(r.scheme_name)} / ${esc(r.rule_name)}</strong></div>
      <div class="flex justify-between"><span>Tramo temporal:</span><strong>${esc(r.bracket_label)} (${r.days_elapsed} días)</strong></div>
      <div class="flex justify-between"><span>Tarifa aplicada:</span><strong>${r.applied_rate}%</strong></div>
      <div class="flex justify-between text-base border-t pt-2" style="border-color:var(--border-soft)">
        <span>Comisión calculada:</span><strong style="color:var(--color-success)">${fmt(r.commission_amount)}</strong>
      </div>
    </div>
  `;
  drawer.style.display = 'block';
};

/* ═══════════════════════════════════════════════════════════
   MODAL DE LIQUIDACIÓN Y CIERRE
   ═══════════════════════════════════════════════════════════ */
(window as any).openSettleModal = function (accCfg: CommissionAccountingSettings, onDone: () => void) {
  const checkedIdxs = Array.from(document.querySelectorAll('.comm-row-chk:checked')).map((el: any) => Number(el.dataset.idx));
  const selected = checkedIdxs.map((i) => LATEST_REPORT_DATA[i]).filter((r) => r && !r.settled_code);
  if (!selected.length) {
    (window as any).showToast('Selecciona al menos un ítem pendiente para liquidar.', 'warning');
    return;
  }

  const sellerIds = Array.from(new Set(selected.map((s) => s.seller_id)));
  if (sellerIds.length > 1) {
    (window as any).showToast('Para generar un corte contable, filtra o selecciona ítems de un solo vendedor.', 'warning');
    return;
  }

  const sellerName = selected[0].seller_name;
  const sellerType = selected[0].seller_type;
  const gross = selected.reduce((s, x) => s + Number(x.commission_amount || 0), 0);
  const fromDate = (document.getElementById('comm-rep-from') as HTMLInputElement).value;
  const toDate = (document.getElementById('comm-rep-to') as HTMLInputElement).value;

  const html = `
    <div class="space-y-4 text-sm">
      <div class="p-3 rounded-xl" style="background:var(--bg-soft)">
        <div><strong>Vendedor:</strong> ${(window as any).esc(sellerName)} <span class="badge badge-blue">${sellerType}</span></div>
        <div><strong>Ítems seleccionados:</strong> ${selected.length} · <strong>Bruto:</strong> ${(window as any).fmt(gross)}</div>
      </div>
      ${sellerType === 'INDEPENDIENTE' ? `
        <div class="form-group">
          <label class="form-label font-bold">% Retención en la Fuente</label>
          <input id="settle-rete" type="number" step="0.1" class="form-input" value="${accCfg.default_rete_rate}">
        </div>
      ` : `
        <label class="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" id="settle-payroll" checked>
          <span>Enviar automáticamente como novedad <strong>COMISION</strong> al período de Nómina abierto</span>
        </label>
      `}
      <label class="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" id="settle-account" checked>
        <span>Generar causación contable automática en PUC</span>
      </label>
      <div class="form-group">
        <label class="form-label font-bold">Notas del corte</label>
        <input id="settle-notes" class="form-input" placeholder="Ej: Corte quincenal de comisiones">
      </div>
    </div>
  `;

  const footer = `
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-confirm-settle"><i class="fas fa-check mr-1"></i> Confirmar Liquidación</button>
  `;

  (window as any).openModal('Generar Corte y Liquidación de Comisiones', html, footer);

  document.getElementById('btn-confirm-settle')?.addEventListener('click', async () => {
    const btn = document.getElementById('btn-confirm-settle') as HTMLButtonElement;
    btn.disabled = true;
    try {
      const reteRate = sellerType === 'INDEPENDIENTE'
        ? parseFloat((document.getElementById('settle-rete') as HTMLInputElement).value) || 0
        : 0;
      const sendToPayroll = sellerType === 'EMPLEADO' && !!(document.getElementById('settle-payroll') as HTMLInputElement)?.checked;
      const autoAccount = !!(document.getElementById('settle-account') as HTMLInputElement)?.checked;
      const notes = (document.getElementById('settle-notes') as HTMLInputElement)?.value || '';

      const res = await callCommApi('/api/gravy/commissions/settle', {
        seller_id: sellerIds[0],
        period_from: fromDate,
        period_to: toDate,
        items: selected,
        retefuente_rate: reteRate,
        send_to_payroll: sendToPayroll,
        auto_account: autoAccount,
        notes
      });
      (window as any).closeModal();
      (window as any).showToast(`Liquidación ${res.code} generada por ${(window as any).fmt(res.net_payable)}.`, 'success');
      onDone();
    } catch (err: any) {
      (window as any).showToast(err.message, 'error');
      btn.disabled = false;
    }
  });
};

/* ═══════════════════════════════════════════════════════════
   MODAL DE ESQUEMAS (MÉTODOS Y TRAMOS DE DÍAS)
   ═══════════════════════════════════════════════════════════ */
(window as any).openCommSchemeForm = function (row: any = null, onSaved: () => void) {
  let brackets: any[] = [];
  try {
    brackets = row?.time_brackets
      ? (typeof row.time_brackets === 'string' ? JSON.parse(row.time_brackets) : row.time_brackets)
      : [{ min_days: 0, max_days: 30, rate: 5 }, { min_days: 31, max_days: 60, rate: 3 }, { min_days: 61, max_days: 999, rate: 0 }];
  } catch { brackets = []; }

  const html = `
    <div class="space-y-4 text-sm">
      <div class="form-group">
        <label class="form-label font-bold">Nombre del Esquema *</label>
        <input id="sch-name" class="form-input" value="${(window as any).esc(row?.name || '')}" placeholder="Ej: Recaudo Escalonado 30/60d">
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label font-bold">Método de Cálculo *</label>
          <select id="sch-basis" class="form-input">
            <option value="venta_facturada" ${row?.basis === 'venta_facturada' ? 'selected' : ''}>Por Venta Facturada</option>
            <option value="recaudo_proporcional" ${row?.basis === 'recaudo_proporcional' ? 'selected' : ''}>Por Recaudo Proporcional</option>
            <option value="recaudo_escalonado" ${row?.basis === 'recaudo_escalonado' ? 'selected' : ''}>Por Recaudo Variable según Días</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Referencia de Días</label>
          <select id="sch-tref" class="form-input">
            <option value="emision_factura" ${row?.time_reference !== 'vencimiento_mora' ? 'selected' : ''}>Desde Fecha de Emisión</option>
            <option value="vencimiento_mora" ${row?.time_reference === 'vencimiento_mora' ? 'selected' : ''}>Días de Mora (desde Vencimiento)</option>
          </select>
        </div>
      </div>
      <div>
        <div class="flex justify-between items-center mb-2">
          <label class="form-label font-bold mb-0">Tabla de Porcentajes por Tiempo de Recaudo</label>
          <button type="button" class="btn btn-outline btn-sm" id="btn-add-bracket"><i class="fas fa-plus"></i> Tramo</button>
        </div>
        <div id="sch-brackets-list" class="space-y-2">
          ${brackets.map((b: any) => bracketRowHtml(b)).join('')}
        </div>
      </div>
      <label class="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" id="sch-active" ${row?.active !== false ? 'checked' : ''}>
        <span>Esquema activo</span>
      </label>
    </div>
  `;

  (window as any).openModal(row ? 'Editar Esquema de Comisión' : 'Nuevo Esquema de Comisión', html, `
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-scheme"><i class="fas fa-floppy-disk mr-1"></i> Guardar Esquema</button>
  `);

  document.getElementById('btn-add-bracket')?.addEventListener('click', () => {
    document.getElementById('sch-brackets-list')?.insertAdjacentHTML('beforeend', bracketRowHtml({ min_days: 0, max_days: 30, rate: 0 }));
  });

  document.getElementById('btn-save-scheme')?.addEventListener('click', async () => {
    const name = (document.getElementById('sch-name') as HTMLInputElement).value.trim();
    const basis = (document.getElementById('sch-basis') as HTMLSelectElement).value;
    const time_reference = (document.getElementById('sch-tref') as HTMLSelectElement).value;
    const active = !!(document.getElementById('sch-active') as HTMLInputElement).checked;
    const rows = Array.from(document.querySelectorAll('.sch-bracket-row')).map((el: any) => ({
      min_days: Number(el.querySelector('.br-min').value || 0),
      max_days: Number(el.querySelector('.br-max').value || 999),
      rate: Number(el.querySelector('.br-rate').value || 0)
    }));

    if (!name) return (window as any).showToast('El nombre es obligatorio.', 'warning');

    const payload = {
      name,
      basis,
      time_reference,
      time_brackets: rows,
      tax_treatment: 'neto_sin_iva',
      include_withholdings_as_collected: true,
      active
    };

    const pb = (window as any).pb;
    if (row?.id) await pb.update('commission_schemes', row.id, payload);
    else await pb.create('commission_schemes', payload);
    (window as any).closeModal();
    (window as any).showToast('Esquema guardado.', 'success');
    onSaved();
  });
};

function bracketRowHtml(b: any) {
  return `
    <div class="sch-bracket-row grid grid-cols-4 gap-2 items-center">
      <input type="number" class="form-input br-min" value="${b.min_days ?? 0}" placeholder="Desde (d)">
      <input type="number" class="form-input br-max" value="${b.max_days ?? 30}" placeholder="Hasta (d)">
      <input type="number" step="0.01" class="form-input br-rate" value="${b.rate ?? 0}" placeholder="%">
      <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()"><i class="fas fa-trash"></i></button>
    </div>
  `;
}

/* ═══════════════════════════════════════════════════════════
   MODAL DE REGLAS CON PRIORIDAD Y CATEGORÍA
   ═══════════════════════════════════════════════════════════ */
(window as any).openCommRuleForm = function (row: any = null, onSaved: any, sellers: any[], products: any[], schemes: any[], categories: string[]) {
  const esc = (window as any).esc;
  const formHtml = `
    <div class="space-y-4 text-sm">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Nombre de la Regla *</label>
          <input id="rule-name" class="form-input" value="${esc(row?.name || '')}">
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Prioridad (1 = mayor)</label>
          <input id="rule-priority" type="number" min="1" class="form-input" value="${row?.priority ?? 10}">
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label font-bold">Tipo de Regla *</label>
          <select id="rule-type" class="form-input" onchange="window.onRuleTypeChange(this.value)">
            <option value="total_sale" ${row?.type === 'total_sale' ? 'selected' : ''}>Total de la Venta</option>
            <option value="per_product" ${row?.type === 'per_product' ? 'selected' : ''}>Por Producto Específico</option>
            <option value="per_category" ${row?.type === 'per_category' ? 'selected' : ''}>Por Categoría de Producto</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Porcentaje Base (%) *</label>
          <input id="rule-rate" type="number" min="0" max="100" step="0.01" class="form-input" value="${row?.rate ?? ''}">
        </div>
      </div>

      <div class="form-group" id="rule-product-wrap" style="${row?.type === 'per_product' ? '' : 'display:none'}">
        <label class="form-label font-bold">Producto Asociado</label>
        <select id="rule-product" class="form-input">
          <option value="">— Seleccionar Producto —</option>
          ${products.map((p) => `<option value="${p.id}" ${row?.product_id === p.id ? 'selected' : ''}>[${esc(p.code)}] ${esc(p.name)}</option>`).join('')}
        </select>
      </div>

      <div class="form-group" id="rule-category-wrap" style="${row?.type === 'per_category' ? '' : 'display:none'}">
        <label class="form-label font-bold">Categoría</label>
        <select id="rule-category" class="form-input">
          <option value="">— Seleccionar Categoría —</option>
          ${categories.map((c) => `<option value="${esc(c)}" ${row?.category_name === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
        </select>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label font-bold">Vendedor (vacío = Global)</label>
          <select id="rule-seller" class="form-input">
            <option value="">— Todos —</option>
            ${sellers.map((s) => `<option value="${s.id}" ${row?.seller_id === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Esquema asociado (opcional)</label>
          <select id="rule-scheme" class="form-input">
            <option value="">— Heredar del vendedor —</option>
            ${schemes.map((sc) => `<option value="${sc.id}" ${row?.scheme_id === sc.id ? 'selected' : ''}>${esc(sc.name)}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>
  `;

  (window as any).openModal(row ? 'Editar Regla de Comisión' : 'Nueva Regla de Comisión', formHtml, `
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-rule"><i class="fas fa-floppy-disk mr-1"></i> Guardar Regla</button>
  `);

  (window as any).onRuleTypeChange = (val: string) => {
    const pWrap = document.getElementById('rule-product-wrap');
    const cWrap = document.getElementById('rule-category-wrap');
    if (pWrap) pWrap.style.display = val === 'per_product' ? 'block' : 'none';
    if (cWrap) cWrap.style.display = val === 'per_category' ? 'block' : 'none';
  };

  document.getElementById('btn-save-rule')?.addEventListener('click', async () => {
    const name = (document.getElementById('rule-name') as HTMLInputElement).value.trim();
    const priority = parseInt((document.getElementById('rule-priority') as HTMLInputElement).value, 10) || 10;
    const type = (document.getElementById('rule-type') as HTMLSelectElement).value;
    const rate = parseFloat((document.getElementById('rule-rate') as HTMLInputElement).value);
    const product_id = (document.getElementById('rule-product') as HTMLSelectElement).value || null;
    const category_name = (document.getElementById('rule-category') as HTMLSelectElement).value || '';
    const seller_id = (document.getElementById('rule-seller') as HTMLSelectElement).value || null;
    const scheme_id = (document.getElementById('rule-scheme') as HTMLSelectElement).value || null;

    if (!name || isNaN(rate)) return (window as any).showToast('Nombre y porcentaje son obligatorios.', 'warning');

    const payload = {
      name,
      priority,
      type,
      rate,
      product_id: type === 'per_product' ? product_id : null,
      category_name: type === 'per_category' ? category_name : '',
      seller_id,
      scheme_id,
      active: row?.active !== false
    };

    const pb = (window as any).pb;
    if (row?.id) await pb.update('commission_rules', row.id, payload);
    else await pb.create('commission_rules', payload);
    (window as any).closeModal();
    (window as any).showToast('Regla guardada.', 'success');
    onSaved();
  });
};

function commKpi(title: string, value: any, icon: string, color: string, bg: string) {
  return `
    <div class="stat-card rounded-2xl border p-4 transition-all hover:shadow-md" style="background:var(--bg-panel);border-color:var(--border-soft)">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider" style="color:var(--text-muted)">${(window as any).esc(title)}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${color};background:${bg}">
          <i class="${icon}"></i>
        </div>
      </div>
      <p class="text-xl font-extrabold tracking-tight" style="color:var(--text-strong)">${(window as any).esc(String(value))}</p>
    </div>
  `;
}

(window as any).renderComisiones = renderComisiones;
