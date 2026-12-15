/**
 * GRAVY v2.0 — ventas.ts
 * Módulo Comercial de Ventas y Facturación.
 * Rediseñado con paridad total al módulo de Compras para consistencia del sistema.
 */

'use strict';

import { filterEmployeesByRole } from '../utils/employee-roles';

import { SupplyChainOrchestrator } from '../services/supply-chain-orchestrator';

interface InvoiceStatusDetail {
  label: string;
  badge: string;
}

const INV_STATUS: Record<string, InvoiceStatusDetail> = {
  draft:  { label: 'Borrador',       badge: 'badge-orange' },
  posted: { label: 'Contabilizada',  badge: 'badge-green'  },
  voided: { label: 'Anulada',        badge: 'badge-red'    },
};

function isCreditNoteInvoice(inv: any): boolean {
  if (inv?.is_credit_note) return true;
  const num = String(inv?.number || '').trim().toUpperCase();
  const prefix = num.includes('-') ? num.split('-')[0] : '';
  if (prefix === 'NC' || prefix === 'NCFE') return true;
  const txCode = String(inv?.expand?.tx_type_id?.code || '').toUpperCase();
  const txPrefix = String(inv?.expand?.tx_type_id?.prefix || '').toUpperCase();
  const txName = String(inv?.expand?.tx_type_id?.name || '').toUpperCase();
  return txCode === 'NC' || txPrefix === 'NC' || txPrefix === 'NCFE' || txName.includes('CRÉDITO') || txName.includes('CREDITO');
}

async function enrichSalesInvoicesMeta(invoices: any[]) {
  const signedTxIds = new Set<string>();
  const emailInfoByTxId = new Map<string, any>();
  const notesByInvoiceId = new Map<string, string[]>();
  const pbClient = (window as any).pb;
  if (!pbClient || !invoices.length) {
    (window as any).__soSignedTxIds = signedTxIds;
    (window as any).__soEmailInfoByTxId = emailInfoByTxId;
    (window as any).__soNotesByInvoiceId = notesByInvoiceId;
    return { signedTxIds, emailInfoByTxId, notesByInvoiceId };
  }

  const chunk = <T,>(arr: T[], size: number): T[][] => {
    const out: T[][] = [];
    for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
    return out;
  };

  const txIds = Array.from(new Set(invoices.map((i: any) => i.tx_id).filter(Boolean)));
  const invIds = Array.from(new Set(invoices.map((i: any) => i.id).filter(Boolean)));

  const txChunks = chunk(txIds, 25);
  const invChunks = chunk(invIds, 25);

  const [einvResults, childInvResults, retResults] = await Promise.all([
    Promise.all(txChunks.map(ids => {
      const orFilter = ids.map(id => `tx_id="${pbClient.escapeFilterValue(id)}"`).join(' || ');
      return pbClient.listAll('einvoice_docs', {
        filter: `(${orFilter}) && (status="aceptada" || status="enviada")`,
        fields: 'id,tx_id,status,email_sent,email_sent_to,email_status,email_last_error'
      }).catch(() => []);
    })),
    Promise.all(invChunks.map(ids => {
      const orFilter = ids.map(id => `parent_invoice_id="${pbClient.escapeFilterValue(id)}"`).join(' || ');
      return pbClient.listAll('invoices', {
        filter: `(${orFilter}) && status!="voided"`,
        fields: 'id,number,parent_invoice_id,status'
      }).catch(() => []);
    })),
    Promise.all(invChunks.map(ids => {
      const orFilter = ids.map(id => `invoice_id="${pbClient.escapeFilterValue(id)}"`).join(' || ');
      return pbClient.listAll('merchandise_returns', {
        filter: `(${orFilter}) && status!="voided" && status!="cancelled"`,
        fields: 'id,number,invoice_id,status'
      }).catch(() => []);
    })),
  ]);

  einvResults.flat().forEach((d: any) => {
    if (d?.tx_id) {
      signedTxIds.add(d.tx_id);
      emailInfoByTxId.set(d.tx_id, d);
    }
  });

  const addNoteRef = (invId: string, label: string) => {
    if (!invId || !label) return;
    const list = notesByInvoiceId.get(invId) || [];
    if (!list.includes(label)) list.push(label);
    notesByInvoiceId.set(invId, list);
  };

  childInvResults.flat().forEach((n: any) => {
    addNoteRef(n.parent_invoice_id, n.number || 'Nota');
  });
  retResults.flat().forEach((r: any) => {
    addNoteRef(r.invoice_id, r.number || 'Devolución');
  });

  (window as any).__soSignedTxIds = signedTxIds;
  (window as any).__soEmailInfoByTxId = emailInfoByTxId;
  (window as any).__soNotesByInvoiceId = notesByInvoiceId;
  return { signedTxIds, emailInfoByTxId, notesByInvoiceId };
}

type SigningStepState = 'pending' | 'active' | 'done' | 'warning' | 'error';

function createSigningProgressOverlay(docLabel: string, includePostingStep: boolean = true) {
  document.getElementById('so-signing-progress-overlay')?.remove();
  const escFn = (window as any).esc || ((s: any) => String(s ?? ''));

  const overlay = document.createElement('div');
  overlay.id = 'so-signing-progress-overlay';
  overlay.className = 'fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4';

  const stepIcon = (state: SigningStepState) => {
    if (state === 'active') return '<i class="fas fa-spinner fa-spin text-purple-600"></i>';
    if (state === 'done') return '<i class="fas fa-circle-check text-emerald-600"></i>';
    if (state === 'warning') return '<i class="fas fa-triangle-exclamation text-amber-500"></i>';
    if (state === 'error') return '<i class="fas fa-circle-xmark text-rose-600"></i>';
    return '<i class="far fa-circle text-gray-300"></i>';
  };

  overlay.innerHTML = `
    <div class="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-md overflow-hidden">
      <div class="px-5 py-4 border-b border-gray-100 flex items-center gap-3 bg-gradient-to-r from-purple-50 to-indigo-50">
        <div id="so-sp-header-icon" class="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-sm">
          <i class="fas fa-file-signature"></i>
        </div>
        <div class="min-w-0 flex-1">
          <h4 class="font-bold text-gray-900 text-sm truncate" id="so-sp-title">Procesando ${escFn(docLabel)}</h4>
          <p class="text-xs text-gray-500" id="so-sp-subtitle">Por favor espera, no cierres ni recargues esta ventana...</p>
        </div>
      </div>

      <div class="p-5 space-y-3 text-sm">
        ${includePostingStep ? `
        <div class="flex items-start gap-3" id="so-sp-step-post">
          <span class="mt-0.5 w-5 text-center" data-sp-icon>${stepIcon('active')}</span>
          <div class="flex-1 min-w-0">
            <div class="font-semibold text-gray-800">Contabilización y Kardex</div>
            <div class="text-xs text-gray-500" data-sp-desc>Validando y registrando asiento contable...</div>
          </div>
        </div>` : ''}

        <div class="flex items-start gap-3" id="so-sp-step-dian">
          <span class="mt-0.5 w-5 text-center" data-sp-icon>${stepIcon(includePostingStep ? 'pending' : 'active')}</span>
          <div class="flex-1 min-w-0">
            <div class="font-semibold text-gray-800">Firma Digital y Emisión DIAN</div>
            <div class="text-xs text-gray-500" data-sp-desc>${includePostingStep ? 'En espera...' : 'Generando y firmando XML UBL 2.1...'}</div>
          </div>
        </div>

        <div class="flex items-start gap-3" id="so-sp-step-email">
          <span class="mt-0.5 w-5 text-center" data-sp-icon>${stepIcon('pending')}</span>
          <div class="flex-1 min-w-0">
            <div class="font-semibold text-gray-800">Envío de Correo al Cliente</div>
            <div class="text-xs text-gray-500" data-sp-desc>En espera de confirmación DIAN...</div>
          </div>
        </div>

        <div id="so-sp-summary" class="hidden mt-3 rounded-xl border p-3 text-xs space-y-2"></div>
      </div>

      <div id="so-sp-footer" class="hidden px-5 py-3 border-t border-gray-100 bg-gray-50 flex items-center justify-end gap-2">
        <button type="button" id="so-sp-resend-btn" class="hidden btn btn-outline btn-sm text-purple-700 border-purple-300 hover:bg-purple-50">
          <i class="fas fa-paper-plane mr-1"></i> Reenviar correo
        </button>
        <button type="button" id="so-sp-close-btn" class="btn btn-primary btn-sm">Cerrar</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const setStep = (step: 'post' | 'dian' | 'email', state: SigningStepState, desc: string) => {
    const el = document.getElementById(`so-sp-step-${step}`);
    if (!el) return;
    const iconEl = el.querySelector('[data-sp-icon]');
    const descEl = el.querySelector('[data-sp-desc]');
    if (iconEl) iconEl.innerHTML = stepIcon(state);
    if (descEl) descEl.textContent = desc;
  };

  const finish = (opts: {
    ok: boolean;
    title: string;
    subtitle: string;
    dianStatus?: string;
    cufe?: string;
    emailSent?: boolean;
    emailTo?: string;
    emailError?: string;
    txId?: string;
    errorMessage?: string;
    onClose?: () => void;
  }) => {
    const titleEl = document.getElementById('so-sp-title');
    const subEl = document.getElementById('so-sp-subtitle');
    const hdrIcon = document.getElementById('so-sp-header-icon');
    const summaryEl = document.getElementById('so-sp-summary');
    const footerEl = document.getElementById('so-sp-footer');
    const closeBtn = document.getElementById('so-sp-close-btn') as HTMLButtonElement | null;
    const resendBtn = document.getElementById('so-sp-resend-btn') as HTMLButtonElement | null;

    if (titleEl) titleEl.textContent = opts.title;
    if (subEl) subEl.textContent = opts.subtitle;
    if (hdrIcon) {
      hdrIcon.className = `w-9 h-9 rounded-xl text-white flex items-center justify-center shadow-sm ${
        opts.ok ? (opts.emailError ? 'bg-amber-500' : 'bg-emerald-600') : 'bg-rose-600'
      }`;
      hdrIcon.innerHTML = opts.ok
        ? (opts.emailError ? '<i class="fas fa-triangle-exclamation"></i>' : '<i class="fas fa-check"></i>')
        : '<i class="fas fa-xmark"></i>';
    }

    if (summaryEl) {
      summaryEl.classList.remove('hidden');
      if (opts.ok) {
        summaryEl.className = `mt-3 rounded-xl border p-3 text-xs space-y-1.5 ${
          opts.emailSent ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900' : 'bg-amber-50/70 border-amber-200 text-amber-900'
        }`;
        const emailLine = opts.emailSent
          ? `<div><strong>Correo:</strong> Enviado satisfactoriamente a <span class="font-semibold underline">${escFn(opts.emailTo || 'correo registrado del cliente')}</span></div>`
          : `<div><strong>Correo:</strong> ${escFn(opts.emailError || 'No fue posible confirmar el envío automático.')}</div>`;
        summaryEl.innerHTML = `
          <div><strong>Estado DIAN:</strong> ${escFn(opts.dianStatus || 'Aceptada')}</div>
          ${opts.cufe ? `<div class="truncate" title="${escFn(opts.cufe)}"><strong>CUFE:</strong> <span class="font-mono">${escFn(opts.cufe)}</span></div>` : ''}
          <div id="so-sp-email-summary-line">${emailLine}</div>
        `;
      } else {
        summaryEl.className = 'mt-3 rounded-xl border p-3 text-xs bg-rose-50 border-rose-200 text-rose-900';
        summaryEl.innerHTML = `<div><strong>Detalle:</strong> ${escFn(opts.errorMessage || 'No se pudo completar el proceso.')}</div>`;
      }
    }

    if (footerEl) footerEl.classList.remove('hidden');
    if (resendBtn && opts.ok && !opts.emailSent && opts.txId) {
      resendBtn.classList.remove('hidden');
      resendBtn.onclick = async () => {
        resendBtn.disabled = true;
        resendBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Reenviando...';
        try {
          const r: any = await (window as any).pb.send('/api/dian/resend-email', {
            method: 'POST',
            body: JSON.stringify({ txId: opts.txId }),
            headers: { 'Content-Type': 'application/json' }
          });
          setStep('email', 'done', r?.emailTo ? `Enviado a ${r.emailTo}` : 'Correo reenviado exitosamente');
          const lineEl = document.getElementById('so-sp-email-summary-line');
          if (lineEl) {
            lineEl.innerHTML = `<strong>Correo:</strong> Enviado satisfactoriamente a <span class="font-semibold underline">${escFn(r?.emailTo || 'correo registrado del cliente')}</span>`;
          }
          if (summaryEl) {
            summaryEl.className = 'mt-3 rounded-xl border p-3 text-xs space-y-1.5 bg-emerald-50/70 border-emerald-200 text-emerald-900';
          }
          resendBtn.classList.add('hidden');
          (window as any).showToast?.(r?.message || 'Correo reenviado exitosamente.', 'success');
        } catch (err: any) {
          resendBtn.disabled = false;
          resendBtn.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Reenviar correo';
          (window as any).showToast?.(err?.message || 'No se pudo reenviar el correo.', 'error');
        }
      };
    }

    if (closeBtn) {
      closeBtn.onclick = () => {
        overlay.remove();
        if (typeof opts.onClose === 'function') opts.onClose();
      };
    }
  };

  return { setStep, finish, close: () => overlay.remove() };
}

const SALES_CONFIG_KEY = 'sales_settings_v2';
const SO_IVA_RATES = [0, 5, 19];

// --- Helper para Conversión Dinámica de Cantidades ---
function convertQtyToUnits(qty: number, fromUnit: string, baseUnit: string, largoCm: number, anchoCm: number, undEmpaque: number, pesoBruto: number) {
  const areaPorFicha = (largoCm * anchoCm) / 10000;
  const areaPorCaja = areaPorFicha * undEmpaque;
  const pesoPorFicha = undEmpaque > 0 ? (pesoBruto / undEmpaque) : 0;

  // 1. Convertir a M2 como unidad intermedia
  let qtyInM2 = 0;
  if (fromUnit === 'M2') {
    qtyInM2 = qty;
  } else if (fromUnit === 'CJ') {
    qtyInM2 = qty * areaPorCaja;
  } else if (fromUnit === 'UND') {
    qtyInM2 = qty * areaPorFicha;
  } else if (fromUnit === 'KG') {
    const cajas = pesoBruto > 0 ? (qty / pesoBruto) : 0;
    qtyInM2 = cajas * areaPorCaja;
  } else {
    qtyInM2 = qty;
  }

  // 2. Convertir de M2 a la unidad base de inventario
  let qtyBase = 0;
  if (baseUnit === 'M2') {
    qtyBase = qtyInM2;
  } else if (baseUnit === 'UND') {
    qtyBase = areaPorFicha > 0 ? (qtyInM2 / areaPorFicha) : qty;
  } else if (baseUnit === 'CJ') {
    qtyBase = areaPorCaja > 0 ? (qtyInM2 / areaPorCaja) : qty;
  } else if (baseUnit === 'KG') {
    const pesoPorM2 = areaPorCaja > 0 ? (pesoBruto / areaPorCaja) : 0;
    qtyBase = pesoPorM2 > 0 ? (qtyInM2 * pesoPorM2) : qty;
  } else {
    qtyBase = qty;
  }

  return {
    baseQty: qtyBase,
    m2: qtyInM2,
    cajas: areaPorCaja > 0 ? (qtyInM2 / areaPorCaja) : 0,
    unidades: areaPorFicha > 0 ? (qtyInM2 / areaPorFicha) : 0,
    pesoKg: areaPorCaja > 0 ? ((qtyInM2 / areaPorCaja) * pesoBruto) : 0
  };
}

// --- Valores por Defecto ---
function defaultSalesConfig() {
  return {
    operational: {
      require_warehouse_for_goods: true,
      enable_discounts: true,
      enable_freight: false,
      enable_withholdings: true,
      withholdings: {
        reterenta: true,
        reteiva: false,
        reteica: true,
      },
      default_due_days: 30,
      immediate_posting: false,
      print_format: 'carta_standard',
      document_title: 'Factura de Venta',
      prices_include_iva: false,
      allow_price_edit: true,
      allow_negative_stock: false,
      default_warehouse_id: '',
      enable_multi_unit_conversions: false,
      dian_dependent_posting: false,
      enable_multi_warehouse_billing: false,
      enable_special_ops: true,
      auto_send_dian_email: true,
      require_parent_cufe_for_notes: true,
      default_pending_delivery: false,
      uvt_value: 49799,
      default_fv_resolution_id: '',
      default_nd_resolution_id: '',
    },
    accounting: {
      accounts: {
        receivable_code: '13050501',
        income_fallback_code: '41359501',
        cost_fallback_code: '61359501',
        inventory_fallback_code: '14350501',
        special_third_party_id: '',
        special_account_code: '',
        iva_by_rate: {
          '0': '240805',
          '5': '240805',
          '19': '240805',
        },
        discount_code: '',
        freight_code: '',
        cash_code: '',
        refund_code: '417505',
        inventory_loss_code: '531520',
      },
      withholding_rules: [
        { id: 'wr-renta-2.5', concept: 'RETERENTA', base_type: 'SUBTOTAL', min_base: 1100000, rate: 2.5, account_code: '135515' },
        { id: 'wr-ica-0.4', concept: 'RETEICA', base_type: 'SUBTOTAL', min_base: 0, rate: 0.414, account_code: '135518' },
      ],
    },
    refund_policy: {
      default_tx_type_id: '',
      default_resolution_id: '',
      warehouse_mode: 'ORIGIN', // 'ORIGIN' | 'SPECIFIC'
      default_warehouse_id: '',
      default_dian_concept: '1',
      auto_restock: true,
      refund_account_code: '417505',
      inventory_loss_account_code: '531520',
    },
  };
}

function normalizeSalesConfig(cfg: any) {
  const base = defaultSalesConfig();
  const op = cfg?.operational || {};
  const acc = cfg?.accounting?.accounts || {};
  const ivaByRate: any = {};
  
  if (acc.iva_by_rate && typeof acc.iva_by_rate === 'object') {
    Object.keys(acc.iva_by_rate).forEach(r => {
      const c = String(acc.iva_by_rate[r] || '').trim();
      if (c) ivaByRate[r] = c;
    });
  }

  const normalizedRules = (cfg?.accounting?.withholding_rules || [])
    .map((r: any) => ({
      id: String(r?.id || `wr-${Date.now()}-${Math.random()}`),
      concept: String(r?.concept || '').trim().toUpperCase(),
      base_type: String(r?.base_type || 'SUBTOTAL').trim().toUpperCase(),
      min_base: Math.max(0, Number(r?.min_base || 0) || 0),
      rate: Math.max(0, Number(r?.rate || 0) || 0),
      account_code: String(r?.account_code || '').trim(),
    }))
    .filter((r: any) => r.concept && r.rate > 0);

  return {
    operational: {
      require_warehouse_for_goods: op.require_warehouse_for_goods !== false,
      enable_discounts: op.enable_discounts !== false,
      enable_freight: op.enable_freight === true,
      enable_withholdings: op.enable_withholdings !== false,
      withholdings: {
        reterenta: op?.withholdings?.reterenta !== false,
        reteiva: !!op?.withholdings?.reteiva,
        reteica: op?.withholdings?.reteica !== false,
      },
      default_due_days: Math.max(0, Number(op.default_due_days ?? base.operational.default_due_days) || 0),
      immediate_posting: op.immediate_posting === true,
      print_format: String(op.print_format || 'carta_standard'),
      document_title: String(op.document_title || 'Factura de Venta'),
      prices_include_iva: op.prices_include_iva === true,
      allow_price_edit: op.allow_price_edit !== false,
      allow_negative_stock: op.allow_negative_stock === true,
      default_warehouse_id: String(op.default_warehouse_id || '').trim(),
      enable_multi_unit_conversions: op.enable_multi_unit_conversions === true,
      dian_dependent_posting: op.dian_dependent_posting === true,
      enable_multi_warehouse_billing: op.enable_multi_warehouse_billing === true,
      enable_special_ops: op.enable_special_ops !== false,
      auto_send_dian_email: op.auto_send_dian_email !== false,
      require_parent_cufe_for_notes: op.require_parent_cufe_for_notes !== false,
      default_pending_delivery: op.default_pending_delivery === true,
      uvt_value: Math.max(1, Number(op.uvt_value || base.operational.uvt_value) || 49799),
      default_fv_resolution_id: String(op.default_fv_resolution_id || '').trim(),
      default_nd_resolution_id: String(op.default_nd_resolution_id || '').trim(),
    },
    accounting: {
      accounts: {
        receivable_code: String(acc.receivable_code || base.accounting.accounts.receivable_code).trim(),
        income_fallback_code: String(acc.income_fallback_code || base.accounting.accounts.income_fallback_code).trim(),
        cost_fallback_code: String(acc.cost_fallback_code || base.accounting.accounts.cost_fallback_code).trim(),
        inventory_fallback_code: String(acc.inventory_fallback_code || base.accounting.accounts.inventory_fallback_code).trim(),
        special_third_party_id: String(acc.special_third_party_id || '').trim(),
        special_account_code: String(acc.special_account_code || '').trim(),
        iva_by_rate: Object.keys(ivaByRate).length ? ivaByRate : { ...base.accounting.accounts.iva_by_rate },
        discount_code: String(acc.discount_code || '').trim(),
        freight_code: String(acc.freight_code || '').trim(),
        cash_code: String(acc.cash_code || '').trim(),
        refund_code: String(acc.refund_code || cfg?.refund_policy?.refund_account_code || '417505').trim(),
        inventory_loss_code: String(acc.inventory_loss_code || cfg?.refund_policy?.inventory_loss_account_code || '531520').trim(),
      },

      withholding_rules: normalizedRules.length ? normalizedRules : [...base.accounting.withholding_rules],
    },
    refund_policy: {
      default_tx_type_id: String(cfg?.refund_policy?.default_tx_type_id || '').trim(),
      default_resolution_id: String(cfg?.refund_policy?.default_resolution_id || '').trim(),
      warehouse_mode: (cfg?.refund_policy?.warehouse_mode === 'SPECIFIC') ? 'SPECIFIC' : 'ORIGIN',
      default_warehouse_id: String(cfg?.refund_policy?.default_warehouse_id || '').trim(),
      default_dian_concept: String(cfg?.refund_policy?.default_dian_concept || '1').trim(),
      auto_restock: cfg?.refund_policy?.auto_restock !== false,
      refund_account_code: String(cfg?.refund_policy?.refund_account_code || acc.refund_code || '417505').trim(),
      inventory_loss_account_code: String(cfg?.refund_policy?.inventory_loss_account_code || acc.inventory_loss_code || '531520').trim(),
    },
  };
}

async function getSalesConfig() {
  try {
    const raw = await (window as any).API.getSetting(SALES_CONFIG_KEY);
    if (!raw) return defaultSalesConfig();
    return normalizeSalesConfig(JSON.parse(raw));
  } catch {
    return defaultSalesConfig();
  }
}

async function saveSalesConfig(cfg: any) {
  const normalized = normalizeSalesConfig(cfg || {});
  await (window as any).API.setSetting(SALES_CONFIG_KEY, JSON.stringify(normalized));
  await (window as any).API.logAudit('CONFIG', 'SalesConfig', null, 'Configuración de ventas y cartera actualizada');
  return normalized;
}

// --- Configuración Comercial de Ventas Modal ---
async function openSalesSettingsModal(onSaved: any = null) {
  try {
    const [cfg, accounts, warehouses, thirdParties, dianResolutions, txTypes] = await Promise.all([
      getSalesConfig(),
      (window as any).API.getAccounts(true),
      (window as any).API.getWarehouses(true).catch(() => []),
      (window as any).pb.listAll('third_parties', { filter: 'active=true', sort: 'name' }).catch(() => []),
      (window as any).pb.listAll('dian_resolutions', { filter: 'active=true' }).catch(() => []),
      (window as any).pb.listAll('transaction_types', { filter: 'active=true', sort: 'name' }).catch(() => []),
    ]);

    const warehouseOptions = (selectedId = '') => {
      return `<option value="">— Ninguna (Seleccionar al vender) —</option>${warehouses.map((w: any) => `<option value="${(window as any).esc(w.id)}"${w.id === selectedId ? ' selected' : ''}>${(window as any).esc(w.name)}</option>`).join('')}`;
    };

    const ncTxTypeOptions = (selectedId = '') => {
      const ncTypes = (txTypes || []).filter((t: any) => {
        const code = String(t.code || '').trim().toUpperCase();
        const pfx = String(t.prefix || '').trim().toUpperCase();
        const nm = String(t.name || '').toLowerCase();
        if (nm.includes('proveedor') || pfx.includes('FC') || code.includes('FC')) return false;
        return code === 'NC' || pfx === 'NC' || pfx === 'NCFE' || nm.includes('crédito') || nm.includes('credito');
      });
      return `<option value="">— Selección Automática —</option>${ncTypes.map((t: any) => `<option value="${(window as any).esc(t.id)}"${t.id === selectedId ? ' selected' : ''}>${(window as any).esc(t.prefix || t.code)} — ${(window as any).esc(t.name)}</option>`).join('')}`;
    };

    const ncResolutionOptions = (selectedId = '') => {
      const ncRes = (dianResolutions || []).filter((r: any) => r.document_type === 'NC');
      return `<option value="">— Selección Automática —</option>${ncRes.map((r: any) => `<option value="${(window as any).esc(r.id)}"${r.id === selectedId ? ' selected' : ''}>${(window as any).esc(r.prefix || '')} - ${(window as any).esc(r.resolution_number ? 'Res. ' + r.resolution_number : 'Interna')} (Rango: ${r.number_from} a ${r.number_to})</option>`).join('')}`;
    };

    const thirdPartyOptions = (selectedId = '') => {
      const rows = (thirdParties || []).sort((a: any, b: any) => (a.name || '').localeCompare(b.name || ''));
      return `<option value="">— Ninguno (Desactivado) —</option>${rows.map((t: any) => `<option value="${(window as any).esc(t.id)}"${t.id === selectedId ? ' selected' : ''}>${(window as any).esc(t.name)} (${(window as any).esc(t.nit || t.identification || 'Sin NIT')})</option>`).join('')}`;
    };

    const accountOptions = (selectedCode = '') => {
      const rows = accounts
        .filter((a: any) => a.active && Number(a.level) >= 3)
        .sort((a: any, b: any) => a.code.localeCompare(b.code));
      return `<option value="">— Sin definir —</option>${rows.map((a: any) => `<option value="${(window as any).esc(a.code)}"${a.code === selectedCode ? ' selected' : ''}>${(window as any).esc(a.code)} — ${(window as any).esc(a.name)}</option>`).join('')}`;
    };

    const initialIvaRates = Array.from(new Set([
      ...SO_IVA_RATES.map(r => String(r)),
      ...Object.keys(cfg.accounting.accounts.iva_by_rate || {}),
    ])).sort((a, b) => Number(a) - Number(b));

    const formHtml = `
      <div class="space-y-5" style="color:#374151">
        <div class="rounded-xl border p-4" style="border-color:#E5E7EB;background:#FCFCFD">
          <h4 class="font-bold mb-1" style="color:#0D2137"><i class="fas fa-sliders mr-2"></i>Parámetros operativos</h4>
          <p class="text-xs mb-3" style="color:#6B7280">Define opciones habilitadas para la facturación de ventas.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <label class="inline-flex items-center gap-2"><input id="so-cfg-req-wh" type="checkbox" ${cfg.operational.require_warehouse_for_goods ? 'checked' : ''}>Exigir bodega cuando hay bienes</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-discount" type="checkbox" ${cfg.operational.enable_discounts ? 'checked' : ''}>Habilitar descuentos</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-freight" type="checkbox" ${cfg.operational.enable_freight ? 'checked' : ''}>Habilitar fletes en ventas</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-withholding" type="checkbox" ${cfg.operational.enable_withholdings ? 'checked' : ''}>Habilitar retenciones (a favor)</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-prices-include-iva" type="checkbox" ${cfg.operational.prices_include_iva ? 'checked' : ''}>Precios incluyen IVA (precio tax-in)</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-allow-price-edit" type="checkbox" ${cfg.operational.allow_price_edit ? 'checked' : ''}>Permitir editar precio en venta</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-allow-negative-stock" type="checkbox" ${cfg.operational.allow_negative_stock ? 'checked' : ''}>Permitir stock negativo</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-multi-unit" type="checkbox" ${cfg.operational.enable_multi_unit_conversions ? 'checked' : ''}>Habilitar conversión de unidades dinámica (Pisos/Peso/M2)</label>
            <label class="inline-flex items-center gap-2 md:col-span-2"><input id="so-cfg-multi-warehouse-billing" type="checkbox" ${cfg.operational.enable_multi_warehouse_billing ? 'checked' : ''}><strong>Habilitar facturación multi-bodega (despacho por ítem / línea de factura)</strong></label>
            <label class="inline-flex items-center gap-2 md:col-span-2"><input id="so-cfg-immediate-posting" type="checkbox" ${cfg.operational.immediate_posting ? 'checked' : ''}><strong>Contabilización inmediata al guardar (Evitar Borrador)</strong></label>
            <label class="inline-flex items-center gap-2 md:col-span-2"><input id="so-cfg-dian-dependent" type="checkbox" ${cfg.operational.dian_dependent_posting ? 'checked' : ''}><strong>Vincular Contabilización a Firma DIAN (Firmar y Contabilizar)</strong></label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-special-ops" type="checkbox" ${cfg.operational.enable_special_ops !== false ? 'checked' : ''}>Habilitar Operaciones Especiales DIAN (AIU / Mandato / Salud / Exp.)</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-auto-email" type="checkbox" ${cfg.operational.auto_send_dian_email !== false ? 'checked' : ''}>Enviar correo automático tras aceptación DIAN</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-require-cufe" type="checkbox" ${cfg.operational.require_parent_cufe_for_notes !== false ? 'checked' : ''}>Exigir CUFE de factura origen en Notas Crédito/Débito</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-pending-delivery" type="checkbox" ${cfg.operational.default_pending_delivery ? 'checked' : ''}>Marcar pedidos facturados como entrega pendiente por defecto</label>
            
            <div class="form-group mb-0">
              <label class="form-label">Valor UVT Vigente (COP)</label>
              <input id="so-cfg-uvt-value" class="form-input" type="number" min="1" step="1" value="${(window as any).esc(String(cfg.operational.uvt_value || 49799))}">
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Resolución DIAN por Defecto (FV)</label>
              <select id="so-cfg-fv-resolution" class="form-input">
                <option value="">— Selección Automática —</option>
                ${(dianResolutions || []).filter((r: any) => r.document_type === 'FV').map((r: any) => `<option value="${(window as any).esc(r.id)}"${r.id === cfg.operational.default_fv_resolution_id ? ' selected' : ''}>${(window as any).esc(r.prefix || '')} — Res. ${(window as any).esc(r.resolution_number || '')}</option>`).join('')}
              </select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Resolución DIAN por Defecto (ND)</label>
              <select id="so-cfg-nd-resolution" class="form-input">
                <option value="">— Selección Automática —</option>
                ${(dianResolutions || []).filter((r: any) => r.document_type === 'ND').map((r: any) => `<option value="${(window as any).esc(r.id)}"${r.id === cfg.operational.default_nd_resolution_id ? ' selected' : ''}>${(window as any).esc(r.prefix || '')} — Res. ${(window as any).esc(r.resolution_number || '')}</option>`).join('')}
              </select>
            </div>
            
            <div class="form-group mb-0">
              <label class="form-label">Bodega por Defecto</label>
              <select id="so-cfg-default-warehouse" class="form-input">
                ${warehouseOptions(cfg.operational.default_warehouse_id)}
              </select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Plazo por defecto (días)</label>
              <input id="so-cfg-default-due" class="form-input" type="number" min="0" step="1" value="${(window as any).esc(String(cfg.operational.default_due_days || 0))}">
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Título del Documento Impreso</label>
              <input id="so-cfg-doc-title" class="form-input" type="text" placeholder="Ej: Factura de Venta, Remisión" value="${(window as any).esc(String(cfg.operational.document_title || 'Factura de Venta'))}">
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Formato de Impresión (Carta)</label>
              <select id="so-cfg-print-format" class="form-input">
                <option value="carta_standard"${cfg.operational.print_format === 'carta_standard' ? ' selected' : ''}>Carta Estándar (Tradicional)</option>
                <option value="carta_compact"${cfg.operational.print_format === 'carta_compact' ? ' selected' : ''}>Carta Compacto (Optimizado en espacio)</option>
                <option value="carta_modern"${cfg.operational.print_format === 'carta_modern' ? ' selected' : ''}>Carta Moderno (Diseño minimalista premium)</option>
                <option value="carta_remision"${cfg.operational.print_format === 'carta_remision' ? ' selected' : ''}>Carta Remisión (Logística y Entrega simplificada)</option>
              </select>
            </div>
          </div>
          <div class="mt-3 grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
            <label class="inline-flex items-center gap-2"><input id="so-cfg-ret-renta" type="checkbox" ${cfg.operational.withholdings.reterenta ? 'checked' : ''}>ReteRenta</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-ret-iva" type="checkbox" ${cfg.operational.withholdings.reteiva ? 'checked' : ''}>ReteIVA</label>
            <label class="inline-flex items-center gap-2"><input id="so-cfg-ret-ica" type="checkbox" ${cfg.operational.withholdings.reteica ? 'checked' : ''}>ReteICA</label>
          </div>
        </div>

        <div class="rounded-xl border p-4" style="border-color:#E5E7EB;background:#FCFCFD">
          <h4 class="font-bold mb-1" style="color:#0D2137"><i class="fas fa-book mr-2"></i>Parámetros contables</h4>
          <p class="text-xs mb-3" style="color:#6B7280">Estas cuentas se usan en la contabilización automática de la venta.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="form-group mb-0">
              <label class="form-label">Cuenta Clientes Nacionales (Dr)</label>
              <select id="so-cfg-receivable" class="form-input">${accountOptions(cfg.accounting.accounts.receivable_code)}</select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Cuenta Efectivo (Caja)</label>
              <select id="so-cfg-cash-acct" class="form-input">${accountOptions(cfg.accounting.accounts.cash_code)}</select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Cuenta Ingresos por Defecto (Clase 41)</label>
              <select id="so-cfg-inc-fallback" class="form-input">${accountOptions(cfg.accounting.accounts.income_fallback_code)}</select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Cuenta Costo de Ventas por Defecto (Clase 61)</label>
              <select id="so-cfg-cost-fallback" class="form-input">${accountOptions(cfg.accounting.accounts.cost_fallback_code)}</select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Cuenta Inventarios por Defecto (Clase 14)</label>
              <select id="so-cfg-inv-fallback" class="form-input">${accountOptions(cfg.accounting.accounts.inventory_fallback_code)}</select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Cuenta Descuentos Concedidos</label>
              <select id="so-cfg-discount-acct" class="form-input">${accountOptions(cfg.accounting.accounts.discount_code)}</select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Cuenta Fletes Cobrados</label>
              <select id="so-cfg-freight-acct" class="form-input">${accountOptions(cfg.accounting.accounts.freight_code)}</select>
            </div>
          </div>

          <div class="mt-4 rounded-xl border p-4" style="border-color:#E5E7EB;background:#F9FAFB">
            <div class="flex items-center gap-1.5 mb-3">
              <h4 class="font-bold" style="color:#0D2137"><i class="fas fa-user-tag mr-2"></i>Contabilización Especial por Tercero</h4>
              ${((window as any).gravyInfoTip || (() => ''))({
                title: 'Contabilización Especial por Tercero',
                whatIs: 'Regla de excepción contable para un tercero específico.',
                purpose: 'Omitir la forma/método de pago estándar y debitar directamente la cuenta PUC preestablecida.',
                howItWorks: 'Solo afecta la contabilización interna; no modifica los datos enviados en el XML a la DIAN.',
              })}
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="form-group mb-0">
                <label class="form-label">Tercero Parametrizado</label>
                <select id="so-cfg-special-third-party" class="form-input">${thirdPartyOptions(cfg.accounting.accounts.special_third_party_id)}</select>
              </div>
              <div class="form-group mb-0">
                <label class="form-label">Cuenta Contable Preestablecida</label>
                <select id="so-cfg-special-account" class="form-input">${accountOptions(cfg.accounting.accounts.special_account_code)}</select>
              </div>
            </div>
          </div>

          <div class="mt-4 rounded-xl border p-3" style="border-color:#E5E7EB;background:#fff">
            <div class="flex items-center justify-between mb-2">
              <label class="form-label" style="margin-bottom:0">Cuentas IVA Generado por tarifa</label>
              <button type="button" class="btn btn-outline btn-sm" id="btn-so-cfg-add-iva-rate"><i class="fas fa-plus"></i> Agregar tarifa</button>
            </div>
            <div id="so-cfg-iva-rates-wrap" class="space-y-2"></div>
            <p class="text-xs mt-2" style="color:#6B7280">La contabilización buscará la cuenta de pasivo según el IVA % de cada línea.</p>
          </div>
          <div class="mt-4 rounded-xl border p-3" style="border-color:#E5E7EB;background:#fff">
            <div class="flex items-center justify-between mb-2">
              <label class="form-label" style="margin-bottom:0">Reglas de Retenciones A Favor (base/tarifa/concepto)</label>
              <button type="button" class="btn btn-outline btn-sm" id="btn-so-cfg-add-ret-rule"><i class="fas fa-plus"></i> Agregar regla</button>
            </div>
            <div id="so-cfg-ret-rules-wrap" class="space-y-2"></div>
            <p class="text-xs mt-2" style="color:#6B7280">Cada regla define concepto de activo (ej: 1355 ReteFuente), base mínima, tarifa y cuenta contable.</p>
          </div>
        </div>

        <!-- ══ PARÁMETROS ESPECIALIZADOS DE DEVOLUCIONES Y NOTAS CRÉDITO (NC) ══ -->
        <div class="rounded-xl border p-4" style="border-color:#DDD6FE;background:#F5F3FF">
          <div class="flex items-center gap-2 mb-1">
            <i class="fas fa-rotate-left text-purple-700 text-base"></i>
            <h4 class="font-bold" style="color:#5B21B6">Parámetros de Devoluciones y Notas Crédito (NC)</h4>
          </div>
          <p class="text-xs mb-3" style="color:#6D28D9">Configuración especializada para la generación de ajustes, anulaciones y devoluciones en ventas sin alterar consecutivos ordinarios.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div class="form-group mb-0">
              <label class="form-label" style="color:#4C1D95">Comprobante Contable para NC</label>
              <select id="so-cfg-refund-tx-type" class="form-input">
                ${ncTxTypeOptions(cfg.refund_policy?.default_tx_type_id)}
              </select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label" style="color:#4C1D95">Resolución DIAN para NC por Defecto</label>
              <select id="so-cfg-refund-resolution" class="form-input">
                ${ncResolutionOptions(cfg.refund_policy?.default_resolution_id)}
              </select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label" style="color:#4C1D95">Destino de Mercancía Devuelta</label>
              <select id="so-cfg-refund-wh-mode" class="form-input" onchange="const s = document.getElementById('so-cfg-refund-wh-box'); if (s) s.style.display = this.value === 'SPECIFIC' ? 'block' : 'none';">
                <option value="ORIGIN"${cfg.refund_policy?.warehouse_mode !== 'SPECIFIC' ? ' selected' : ''}>Misma bodega de la venta original</option>
                <option value="SPECIFIC"${cfg.refund_policy?.warehouse_mode === 'SPECIFIC' ? ' selected' : ''}>Bodega específica (Averías, Garantías o Cuarentena)</option>
              </select>
            </div>
            <div class="form-group mb-0" id="so-cfg-refund-wh-box" style="display:${cfg.refund_policy?.warehouse_mode === 'SPECIFIC' ? 'block' : 'none'}">
              <label class="form-label" style="color:#4C1D95">Bodega de Destino (Averías / Cuarentena)</label>
              <select id="so-cfg-refund-wh-id" class="form-input">
                ${warehouseOptions(cfg.refund_policy?.default_warehouse_id)}
              </select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label" style="color:#4C1D95">Motivo / Concepto DIAN por Defecto</label>
              <select id="so-cfg-refund-dian-concept" class="form-input">
                <option value="1"${(cfg.refund_policy?.default_dian_concept || '1') === '1' ? ' selected' : ''}>1 - Devolución de parte de los bienes</option>
                <option value="2"${cfg.refund_policy?.default_dian_concept === '2' ? ' selected' : ''}>2 - Anulación de factura electrónica</option>
                <option value="3"${cfg.refund_policy?.default_dian_concept === '3' ? ' selected' : ''}>3 - Rebaja total aplicada</option>
                <option value="4"${cfg.refund_policy?.default_dian_concept === '4' ? ' selected' : ''}>4 - Descuento total aplicado</option>
                <option value="5"${cfg.refund_policy?.default_dian_concept === '5' ? ' selected' : ''}>5 - Rescisión: nulidad por falta de requisitos / Otros</option>
                <option value="6"${cfg.refund_policy?.default_dian_concept === '6' ? ' selected' : ''}>6 - Otros (Especificar en descripción)</option>
              </select>
            </div>
            <div class="form-group mb-0 flex items-center pt-5">
              <label class="inline-flex items-center gap-2 cursor-pointer font-medium text-purple-950">
                <input id="so-cfg-refund-auto-restock" type="checkbox" ${cfg.refund_policy?.auto_restock !== false ? 'checked' : ''} class="w-4 h-4 accent-purple-600 rounded">
                Reingresar existencias al stock físico por defecto
              </label>
            </div>
            <div class="form-group mb-0">
              <label class="form-label" style="color:#4C1D95">Cuenta Contable Devolución Ventas (Clase 4175)</label>
              <select id="so-cfg-refund-acct" class="form-input">${accountOptions(cfg.refund_policy?.refund_account_code || cfg.accounting.accounts.refund_code)}</select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label" style="color:#4C1D95">Cuenta Gasto Pérdida / Deterioro Inventario (Clase 5315)</label>
              <select id="so-cfg-refund-loss-acct" class="form-input">${accountOptions(cfg.refund_policy?.inventory_loss_account_code || cfg.accounting.accounts.inventory_loss_code)}</select>
            </div>
            <div class="col-span-1 md:col-span-2 p-3 rounded-xl bg-purple-50/80 border border-purple-200 text-xs text-purple-900 mt-1">
              <div class="flex items-center gap-1.5 font-bold text-purple-950 mb-1">
                <i class="fas fa-scale-balanced text-purple-700"></i> Criterios Contables y Operativos de Ajustes:
              </div>
              <ul class="list-disc ml-5 space-y-1 text-[11px] text-purple-800">
                <li><strong>Concepto 2 (Anulación de Factura):</strong> Reversa directamente las cuentas de ingreso originales de la factura (ej. 4135); <em>no utiliza la cuenta 4175</em>.</li>
                <li><strong>Concepto 1 (Devolución):</strong> Se contabiliza en la cuenta de Devolución en Ventas (Clase 4175).</li>
                <li><strong>Precedencia de Pérdida / Avería:</strong> El check de pérdida en el modal de captura prevalece por encima de la bodega configurada, enviando el costo al gasto (Clase 5315) sin reingresar al stock físico.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;

    const footer = `
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-save-so-config"><i class="fas fa-floppy-disk"></i> Guardar configuración</button>
    `;

    (window as any).openModal('Configuración Comercial de Ventas', formHtml, footer, true);

    const ivaWrap = document.getElementById('so-cfg-iva-rates-wrap');
    const addIvaRateRow = (rate = '', accountCode = '') => {
      if (!ivaWrap) return;
      const row = document.createElement('div');
      row.className = 'grid grid-cols-12 gap-2 items-center';
      row.innerHTML = `
        <div class="col-span-3">
          <input class="form-input so-cfg-iva-rate" type="number" min="0" step="0.01" placeholder="Tarifa %" value="${(window as any).esc(String(rate || ''))}">
        </div>
        <div class="col-span-8">
          <select class="form-input so-cfg-iva-acct">${accountOptions(accountCode)}</select>
        </div>
        <div class="col-span-1 text-right">
          <button type="button" class="btn btn-danger btn-sm so-cfg-iva-del"><i class="fas fa-trash"></i></button>
        </div>`;
      row.querySelector('.so-cfg-iva-del')?.addEventListener('click', () => row.remove());
      ivaWrap.appendChild(row);
    };

    if (initialIvaRates.length) {
      initialIvaRates.forEach((rate) => addIvaRateRow(rate, cfg.accounting.accounts.iva_by_rate?.[rate] || ''));
    } else {
      addIvaRateRow('19', '');
    }
    document.getElementById('btn-so-cfg-add-iva-rate')?.addEventListener('click', () => addIvaRateRow('', ''));

    const retWrap = document.getElementById('so-cfg-ret-rules-wrap');
    const conceptOpts = ['RETERENTA', 'RETEIVA', 'RETEICA', 'OTRA'];
    const baseTypeOpts = ['SUBTOTAL', 'IVA', 'TOTAL'];
    const addRetRuleRow = (rule: any = {}) => {
      if (!retWrap) return;
      const row = document.createElement('div');
      row.className = 'grid grid-cols-12 gap-2 items-center';
      if (rule.id) row.setAttribute('data-rule-id', String(rule.id));
      row.innerHTML = `
        <div class="col-span-2"><select class="form-input so-cfg-ret-concept">${conceptOpts.map(o => `<option value="${o}"${String(rule.concept || '') === o ? ' selected' : ''}>${o}</option>`).join('')}</select></div>
        <div class="col-span-2"><select class="form-input so-cfg-ret-base-type">${baseTypeOpts.map(o => `<option value="${o}"${String(rule.base_type || 'SUBTOTAL') === o ? ' selected' : ''}>${o}</option>`).join('')}</select></div>
        <div class="col-span-2"><input class="form-input so-cfg-ret-min-base" type="number" min="0" step="0.01" placeholder="Base mín." value="${(window as any).esc(String(rule.min_base ?? 0))}"></div>
        <div class="col-span-2"><input class="form-input so-cfg-ret-rate" type="number" min="0" step="0.01" placeholder="Tarifa %" value="${(window as any).esc(String(rule.rate ?? 0))}"></div>
        <div class="col-span-3"><select class="form-input so-cfg-ret-account">${accountOptions(rule.account_code || '')}</select></div>
        <div class="col-span-1 text-right"><button type="button" class="btn btn-danger btn-sm so-cfg-ret-del"><i class="fas fa-trash"></i></button></div>`;
      row.querySelector('.so-cfg-ret-del')?.addEventListener('click', () => row.remove());
      retWrap.appendChild(row);
    };

    const initialRules = Array.isArray(cfg.accounting.withholding_rules) ? cfg.accounting.withholding_rules : [];
    if (initialRules.length) {
      initialRules.forEach((r) => addRetRuleRow(r));
    } else {
      addRetRuleRow({ concept: 'RETERENTA', base_type: 'SUBTOTAL', min_base: 0, rate: 2.5, account_code: '' });
    }
    document.getElementById('btn-so-cfg-add-ret-rule')?.addEventListener('click', () => addRetRuleRow({ concept: 'RETERENTA', base_type: 'SUBTOTAL', min_base: 0, rate: 0, account_code: '' }));

    document.getElementById('btn-save-so-config')?.addEventListener('click', async () => {
      try {
        const ivaByRate: any = {};
        (document.querySelectorAll('#so-cfg-iva-rates-wrap .grid') || []).forEach((row) => {
          const rate = String((row.querySelector('.so-cfg-iva-rate') as HTMLInputElement)?.value || '').trim();
          const acct = String((row.querySelector('.so-cfg-iva-acct') as HTMLSelectElement)?.value || '').trim();
          if (!rate) return;
          ivaByRate[rate] = acct;
        });

        const withholdingRules: any[] = [];
        (document.querySelectorAll('#so-cfg-ret-rules-wrap .grid') || []).forEach((row, idx) => {
          const concept = String((row.querySelector('.so-cfg-ret-concept') as HTMLSelectElement)?.value || '').trim().toUpperCase();
          const baseType = String((row.querySelector('.so-cfg-ret-base-type') as HTMLSelectElement)?.value || 'SUBTOTAL').trim().toUpperCase();
          const minBase = Math.max(0, Number((row.querySelector('.so-cfg-ret-min-base') as HTMLInputElement)?.value || 0) || 0);
          const rate = Math.max(0, Number((row.querySelector('.so-cfg-ret-rate') as HTMLInputElement)?.value || 0) || 0);
          const accountCode = String((row.querySelector('.so-cfg-ret-account') as HTMLSelectElement)?.value || '').trim();
          if (!concept || rate <= 0) return;
          const existingId = String(row.getAttribute('data-rule-id') || '').trim();
          withholdingRules.push({
            id: existingId || `wr-sales-${Date.now()}-${idx}`,
            concept,
            base_type: baseType,
            min_base: minBase,
            rate,
            account_code: accountCode,
          });
        });

        const getCheckVal = (id: string) => (document.getElementById(id) as HTMLInputElement)?.checked;
        const getInputVal = (id: string) => (document.getElementById(id) as HTMLInputElement)?.value;
        const getSelectVal = (id: string) => (document.getElementById(id) as HTMLSelectElement)?.value;

        const refundPolicy = {
          default_tx_type_id: getSelectVal('so-cfg-refund-tx-type') || '',
          default_resolution_id: getSelectVal('so-cfg-refund-resolution') || '',
          warehouse_mode: (getSelectVal('so-cfg-refund-wh-mode') === 'SPECIFIC') ? 'SPECIFIC' : 'ORIGIN',
          default_warehouse_id: getSelectVal('so-cfg-refund-wh-id') || '',
          default_dian_concept: getSelectVal('so-cfg-refund-dian-concept') || '1',
          auto_restock: getCheckVal('so-cfg-refund-auto-restock') !== false,
          refund_account_code: getSelectVal('so-cfg-refund-acct') || '417505',
          inventory_loss_account_code: getSelectVal('so-cfg-refund-loss-acct') || '531520',
        };

        const payload = {
          operational: {
            require_warehouse_for_goods: getCheckVal('so-cfg-req-wh'),
            enable_discounts: getCheckVal('so-cfg-discount'),
            enable_freight: getCheckVal('so-cfg-freight'),
            enable_withholdings: getCheckVal('so-cfg-withholding'),
            default_due_days: Math.max(0, parseInt(getInputVal('so-cfg-default-due') || '0', 10) || 0),
            withholdings: {
              reterenta: getCheckVal('so-cfg-ret-renta'),
              reteiva: getCheckVal('so-cfg-ret-iva'),
              reteica: getCheckVal('so-cfg-ret-ica'),
            },
            immediate_posting: getCheckVal('so-cfg-immediate-posting'),
            dian_dependent_posting: getCheckVal('so-cfg-dian-dependent'),
            print_format: getSelectVal('so-cfg-print-format') || 'carta_standard',
            document_title: getInputVal('so-cfg-doc-title') || 'Factura de Venta',
            prices_include_iva: getCheckVal('so-cfg-prices-include-iva'),
            allow_price_edit: getCheckVal('so-cfg-allow-price-edit'),
            allow_negative_stock: getCheckVal('so-cfg-allow-negative-stock'),
            default_warehouse_id: getSelectVal('so-cfg-default-warehouse') || '',
            enable_multi_unit_conversions: getCheckVal('so-cfg-multi-unit'),
            enable_multi_warehouse_billing: getCheckVal('so-cfg-multi-warehouse-billing'),
            enable_special_ops: getCheckVal('so-cfg-special-ops'),
            auto_send_dian_email: getCheckVal('so-cfg-auto-email'),
            require_parent_cufe_for_notes: getCheckVal('so-cfg-require-cufe'),
            default_pending_delivery: getCheckVal('so-cfg-pending-delivery'),
            uvt_value: Math.max(1, parseInt(getInputVal('so-cfg-uvt-value') || '49799', 10) || 49799),
            default_fv_resolution_id: getSelectVal('so-cfg-fv-resolution') || '',
            default_nd_resolution_id: getSelectVal('so-cfg-nd-resolution') || '',
          },
          accounting: {
            accounts: {
              receivable_code: getSelectVal('so-cfg-receivable') || '130505',
              income_fallback_code: getSelectVal('so-cfg-inc-fallback') || '413505',
              cost_fallback_code: getSelectVal('so-cfg-cost-fallback') || '613595',
              inventory_fallback_code: getSelectVal('so-cfg-inv-fallback') || '143505',
              special_third_party_id: getSelectVal('so-cfg-special-third-party') || '',
              special_account_code: getSelectVal('so-cfg-special-account') || '',
              iva_by_rate: ivaByRate,
              discount_code: getSelectVal('so-cfg-discount-acct') || '',
              freight_code: getSelectVal('so-cfg-freight-acct') || '',
              cash_code: getSelectVal('so-cfg-cash-acct') || '',
              refund_code: refundPolicy.refund_account_code,
              inventory_loss_code: refundPolicy.inventory_loss_account_code,
            },
            withholding_rules: withholdingRules,
          },
          refund_policy: refundPolicy,
        };

        await saveSalesConfig(payload);
        (window as any).showToast('Configuración comercial de ventas guardada', 'success');
        (window as any).closeModal();
        if (typeof onSaved === 'function') onSaved();
      } catch (err: any) {
        (window as any).showToast(err.message || 'No se pudo guardar la configuración', 'error');
      }
    });
  } catch (err: any) {
    (window as any).showToast(err.message || 'No se pudo abrir la configuración comercial', 'error');
  }
}

// --- Render Principal ---
export async function renderVentas(container?: HTMLElement) {
  const getContainer = (window as any).getPageContainer || ((c: any, k: string) => c || document.getElementById('tab-pane-' + k));
  const target = getContainer(container, 'ventas');
  if (!target) return;
  target.innerHTML = `<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando historial de facturación...</div>`;
  try {
    await _loadVentasPage(target);
  } catch (err: any) {
    target.innerHTML = `<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${(window as any).esc(err.message)}</div>`;
  }
}

async function _loadVentasPage(c: HTMLElement) {
  // Pre-cargar lapso del mes actual por defecto
  const today = (window as any).todayStr ? (window as any).todayStr() : new Date().toISOString().slice(0, 10);
  const [curY, curM] = today.split('-');
  const defaultFrom = `${curY}-${curM}-01`;
  const lastDayNum = new Date(Number(curY), Number(curM), 0).getDate();
  const defaultTo = `${curY}-${curM}-${String(lastDayNum).padStart(2, '0')}`;

  const initialFilter = `date >= "${defaultFrom}" && date <= "${defaultTo} 23:59:59"`;

  const [result, soConfig] = await Promise.all([
    (window as any).API.getInvoices({ page: 1, perPage: 500, filter: initialFilter, sort: '-date,-number' }),
    getSalesConfig(),
  ]);
  (window as any).__soConfig = soConfig;
  const invoices = result.items || [];
  await enrichSalesInvoicesMeta(invoices);

  const total = invoices.length;
  const draft = invoices.filter((i: any) => i.status === 'draft').length;
  const posted = invoices.filter((i: any) => i.status === 'posted').length;
  const totalVal = invoices.filter((i: any) => i.status !== 'voided').reduce((s: number, i: any) => {
    const amt = Number(i.payable_total ?? i.total ?? 0);
    return s + (isCreditNoteInvoice(i) ? -amt : amt);
  }, 0);

  const prefixes = [...new Set(invoices.map((i: any) => {
    const num = String(i.number || '').trim();
    return num.includes('-') ? num.split('-')[0].toUpperCase() : 'SIN_PREFIJO';
  }))].filter(Boolean).sort();

  c.innerHTML = `
    <!-- KPIs -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">Ventas y Facturación Comercial</h3>
        ${((window as any).gravyInfoTip || (() => ''))({
          title: 'Ventas y Facturación Comercial',
          normative: 'Art. 616-1 ET · NIIF Sec. 23',
          whatIs: 'Emisión de facturas de venta con contabilización automática, costo de ventas (COGS) e inventario.',
          purpose: 'Registrar ingresos comerciales, calcular impuestos/retenciones y actualizar Kardex en tiempo real.',
          howItWorks: 'Crea una factura (FV), selecciona tercero e ítems, y contabiliza o firma electrónicamente ante la DIAN.',
        })}
      </div>
      <div class="flex gap-2">
        <button class="btn btn-outline border-purple-300 text-purple-700 bg-purple-50/50 hover:bg-purple-100" onclick="window.navigate('devoluciones')" title="Módulo Centralizado de Devoluciones"><i class="fas fa-arrow-right-arrow-left mr-1.5"></i> Devoluciones</button>
        <button class="btn btn-outline" id="btn-so-config" title="Configuración comercial"><i class="fas fa-gear"></i></button>
        <button class="btn btn-primary" id="btn-new-sales"><i class="fas fa-plus"></i> Nueva Factura de Venta (FV)</button>
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5" id="so-kpis-container">
      ${salesKpi('Total facturas',      total,                         'fas fa-file-invoice-dollar', '#7C3AED', '#EDE9FE')}
      ${salesKpi('Borradores',          draft,                         'fas fa-pencil',              '#D97706', '#FEF3C7')}
      ${salesKpi('Contabilizadas',      posted,                        'fas fa-check-circle',        '#059669', '#DCFCE7')}
      ${salesKpi('Valor total ventas',  (window as any).fmt(totalVal), 'fas fa-coins',               '#7C3AED', '#EDE9FE')}
    </div>

    <!-- Filtros -->
    <div class="bg-white rounded-2xl border p-3 mb-4 flex flex-wrap gap-3 items-center" style="border-color:#F0F0F0">
      <input id="so-q" class="form-input flex-1 min-w-48" placeholder="Buscar número de factura, cliente, NIT o notas...">
      <select id="so-status-f" class="form-input" style="max-width:180px">
        <option value="">Todos los estados</option>
        <option value="draft">Borrador</option>
        <option value="posted">Contabilizada</option>
        <option value="signed">Firmada</option>
        <option value="voided">Anulada</option>
      </select>
      <select id="so-prefix-f" class="form-input" style="max-width:180px">
        <option value="">Todos los prefijos</option>
        ${prefixes.map(p => `<option value="${p}">${p}</option>`).join('')}
      </select>
      <div class="flex items-center gap-1.5 bg-purple-50/60 p-1.5 rounded-xl border border-purple-200 shrink-0">
        <span class="text-xs font-bold text-purple-900 ml-1"><i class="fas fa-calendar-day mr-1"></i>Periodo:</span>
        <input id="so-from" type="date" class="form-input text-xs py-1 px-2 border-purple-300" style="max-width:140px" title="Desde" value="${defaultFrom}">
        <span class="text-xs text-purple-600 font-semibold">a</span>
        <input id="so-to"   type="date" class="form-input text-xs py-1 px-2 border-purple-300" style="max-width:140px" title="Hasta" value="${defaultTo}">
        <button id="btn-apply-so-dates" class="btn btn-primary py-1 px-2.5 text-xs whitespace-nowrap" title="Consultar período seleccionado">
          <i class="fas fa-filter mr-1"></i>Filtrar
        </button>
      </div>
    </div>

    <!-- Tabla -->
    <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
      <div class="overflow-x-auto">
        <table class="data-table" id="so-table">
          <thead>
            <tr>
              <th>Número</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Forma Pago</th>
              <th>Bodega</th>
              <th class="text-right">Subtotal</th>
              <th class="text-right">IVA</th>
              <th class="text-right">Total Neto</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="so-tbody">
            ${invoices.length ? invoices.map(renderSoRow).join('') : `<tr><td colspan="10" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-file-invoice-dollar mr-2"></i>No hay facturas de venta en el período seleccionado.</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById('btn-new-sales')?.addEventListener('click', () => openSalesForm(null, () => _loadVentasPage(c)));
  document.getElementById('btn-so-config')?.addEventListener('click', () => openSalesSettingsModal(() => _loadVentasPage(c)));

  const reloadInvoicesByDate = async () => {
    const fromVal = (document.getElementById('so-from') as HTMLInputElement)?.value || '';
    const toVal = (document.getElementById('so-to') as HTMLInputElement)?.value || '';
    const tbody = document.getElementById('so-tbody');
    if (tbody) {
      tbody.innerHTML = `<tr><td colspan="10" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando facturas del período...</td></tr>`;
    }

    let filterQuery = '';
    if (fromVal && toVal) {
      filterQuery = `date >= "${fromVal}" && date <= "${toVal} 23:59:59"`;
    } else if (fromVal) {
      filterQuery = `date >= "${fromVal}"`;
    } else if (toVal) {
      filterQuery = `date <= "${toVal} 23:59:59"`;
    }

    try {
      const res = await (window as any).API.getInvoices({
        page: 1,
        perPage: 500,
        filter: filterQuery,
        sort: '-date,-number'
      });
      const newInvoices = res.items || [];
      await enrichSalesInvoicesMeta(newInvoices);
      if (tbody) {
        tbody.innerHTML = newInvoices.length
          ? newInvoices.map(renderSoRow).join('')
          : `<tr><td colspan="10" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-file-invoice-dollar mr-2"></i>No hay facturas de venta en el período seleccionado.</td></tr>`;
      }

      // Actualizar selector de prefijos con los de este período
      const prefixSel = document.getElementById('so-prefix-f') as HTMLSelectElement;
      if (prefixSel) {
        const curPrefix = prefixSel.value;
        const newPrefixes = [...new Set(newInvoices.map((i: any) => {
          const num = String(i.number || '').trim();
          return num.includes('-') ? num.split('-')[0].toUpperCase() : 'SIN_PREFIJO';
        }))].filter(Boolean).sort();
        prefixSel.innerHTML = `<option value="">Todos los prefijos</option>${newPrefixes.map(p => `<option value="${p}"${p === curPrefix ? ' selected' : ''}>${p}</option>`).join('')}`;
      }

      filterSoTable();
    } catch (err: any) {
      if (tbody) {
        tbody.innerHTML = `<tr><td colspan="10" class="text-center py-6 text-red-500">${(window as any).esc(err.message)}</td></tr>`;
      }
    }
  };

  const applySoFilter = () => filterSoTable();
  document.getElementById('so-q')?.addEventListener('input', applySoFilter);
  document.getElementById('so-status-f')?.addEventListener('change', applySoFilter);
  document.getElementById('so-prefix-f')?.addEventListener('change', applySoFilter);
  document.getElementById('so-from')?.addEventListener('change', reloadInvoicesByDate);
  document.getElementById('so-to')?.addEventListener('change', reloadInvoicesByDate);
  document.getElementById('btn-apply-so-dates')?.addEventListener('click', reloadInvoicesByDate);

  const tbl = document.getElementById('so-table') as HTMLTableElement;
  if (tbl) (window as any).makeTableSortable(tbl);
}

function renderSoRow(inv: any) {
  const signedTxIds: Set<string> = (window as any).__soSignedTxIds || new Set();
  const emailInfoByTxId: Map<string, any> = (window as any).__soEmailInfoByTxId || new Map();
  const notesByInvoiceId: Map<string, string[]> = (window as any).__soNotesByInvoiceId || new Map();
  const isSigned = inv.status === 'posted' && (!!inv.cufe || (!!inv.tx_id && signedTxIds.has(inv.tx_id)));
  const emailInfo = inv.tx_id ? emailInfoByTxId.get(inv.tx_id) : null;
  const emailBadge = isSigned && emailInfo
    ? ((emailInfo.email_sent || emailInfo.email_status === 'sent')
        ? `<span class="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 max-w-[160px] truncate" title="Correo enviado a: ${(window as any).esc(emailInfo.email_sent_to || 'Cliente')}"><i class="fas fa-envelope-circle-check"></i><span class="truncate">${(window as any).esc(emailInfo.email_sent_to || 'Correo enviado')}</span></span>`
        : (emailInfo.email_status === 'failed'
            ? `<span class="inline-flex items-center gap-1 text-[10px] font-medium text-amber-700" title="Error correo: ${(window as any).esc(emailInfo.email_last_error || 'Error al enviar')}"><i class="fas fa-triangle-exclamation"></i>Correo pendiente</span>`
            : ''))
    : '';
  const meta = isSigned
    ? { label: '<i class="fas fa-signature mr-1"></i>Firmada', badge: 'badge-teal' }
    : (INV_STATUS[inv.status] || { label: inv.status, badge: 'badge-gray' });
  const appliedNotes = notesByInvoiceId.get(inv.id) || [];
  const isNC = isCreditNoteInvoice(inv);
  const client = inv.expand?.customer_id;
  const wh = inv.expand?.warehouse_id;
  const num = String(inv.number || '').trim();
  const prefix = num.includes('-') ? num.split('-')[0].toUpperCase() : 'SIN_PREFIJO';
  const deliveryStatus = String(inv.delivery_fulfillment_status || '').trim().toUpperCase();
  const deliveryBadge = deliveryStatus === 'ENTREGADO'
    ? '<span class="badge badge-green">Entrega: Completada</span>'
    : deliveryStatus === 'PARCIAL'
      ? '<span class="badge badge-blue">Entrega: Parcial</span>'
      : (inv.has_pending_delivery ? '<span class="badge badge-orange">Entrega: Pendiente</span>' : '');

  const isDianDep = !!(window as any).__soConfig?.operational?.dian_dependent_posting;
  const isElec = inv.is_electronic !== false;
  const isFirmar = isDianDep && isElec;

  return `
    <tr data-soid="${(window as any).esc(inv.id)}" data-sostatus="${(window as any).esc(inv.status)}" data-sosigned="${isSigned ? '1' : '0'}" data-soisnc="${isNC ? '1' : '0'}" data-sodate="${(window as any).esc(inv.date)}" data-soprefix="${(window as any).esc(prefix)}" data-sototal="${Number(inv.payable_total ?? inv.total ?? 0)}">
      <td>
        <span class="font-mono font-semibold text-sm" style="color:#7C3AED">${(window as any).esc(inv.number)}</span>
        ${appliedNotes.length > 0 ? `<div class="mt-0.5"><span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200" title="Notas / Ajustes aplicados: ${(window as any).esc(appliedNotes.join(', '))}"><i class="fas fa-file-pen"></i> Con nota/ajuste (${appliedNotes.length})</span></div>` : ''}
      </td>
      <td>${(window as any).esc(inv.date)}</td>
      <td class="font-medium">${client ? (window as any).esc(client.name) : '—'}</td>
      <td class="text-sm" style="color:#6B7280">${(window as any).esc(inv.payment_method)}</td>
      <td class="text-sm">${wh ? (window as any).esc(wh.name) : '—'}</td>
      <td class="text-right">${(window as any).fmt(inv.subtotal || 0)}</td>
      <td class="text-right">${inv.iva_total ? (window as any).fmt(inv.iva_total) : '—'}</td>
      <td class="text-right font-semibold">${(window as any).fmt(inv.payable_total ?? inv.total ?? 0)}</td>
      <td>
        <div class="flex flex-col gap-1">
          <span class="badge ${meta.badge}">${meta.label}</span>
          ${emailBadge}
          ${deliveryBadge}
          ${inv.cost_corrected ? `<span class="badge badge-blue text-[10px]" title="Costo de ventas corregido el ${(window as any).esc(inv.cost_corrected_at || '')} mediante Recálculo y Revalorización de Costos"><i class="fas fa-rotate mr-1"></i>Costo corregido</span>` : ''}
        </div>
      </td>
      <td class="text-right">
        <div class="inline-flex items-center gap-1.5 justify-end">
          ${inv.status === 'draft' ? `
            <button type="button" class="btn btn-outline btn-sm px-2 text-purple-700 border-purple-200 hover:bg-purple-50" title="Editar Borrador" onclick="window.editSalesInvoice('${(window as any).esc(inv.id)}')">
              <i class="fas fa-pen mr-1"></i>Editar
            </button>
            <button type="button" class="btn btn-primary btn-sm px-2 text-xs" title="${isFirmar ? 'Firmar y Contabilizar' : 'Contabilizar'}" onclick="window.contabilizarVenta('${(window as any).esc(inv.id)}', '${(window as any).esc(inv.number)}', ${isFirmar})">
              <i class="${isFirmar ? 'fas fa-paper-plane' : 'fas fa-check'} mr-1"></i>${isFirmar ? 'Firmar' : 'Contabilizar'}
            </button>
          ` : `
            <button type="button" class="btn btn-outline btn-sm px-2.5 text-gray-700 hover:text-purple-700 hover:border-purple-300 transition-all inline-flex items-center gap-1.5 shadow-2xs" title="Ver detalle de documento" onclick="window.viewSalesInvoiceDetail('${(window as any).esc(inv.id)}')">
              <i class="fas fa-eye text-xs text-purple-600"></i>
              <span class="text-xs font-semibold">Ver</span>
            </button>
          `}
          <button type="button" class="btn btn-outline btn-sm px-2 text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 border-emerald-300 shadow-2xs transition-colors" title="Enviar PDF por WhatsApp" onclick="window.sendInvoicePdfViaWhatsApp('${(window as any).esc(inv.id)}')">
            <i class="fab fa-whatsapp text-xs text-emerald-600"></i>
          </button>
          <button type="button" class="btn btn-outline btn-sm px-2 text-gray-500 hover:text-gray-900 border-gray-200 hover:border-gray-300 shadow-2xs transition-colors" title="Más opciones" onclick="window.openSoActionMenu(event, { id: '${(window as any).esc(inv.id)}', number: '${(window as any).esc(inv.number)}', status: '${(window as any).esc(inv.status)}', tx_id: '${(window as any).esc(inv.tx_id || '')}', isNC: ${prefix === 'NCFE' || prefix === 'NC'}, isSigned: ${isSigned} })">
            <i class="fas fa-ellipsis-vertical text-xs"></i>
          </button>
        </div>
      </td>
    </tr>
  `;
}

function filterSoTable() {
  const q = ((document.getElementById('so-q') as HTMLInputElement)?.value || '').toLowerCase().trim();
  const st = (document.getElementById('so-status-f') as HTMLSelectElement)?.value || '';
  const prefixF = (document.getElementById('so-prefix-f') as HTMLSelectElement)?.value || '';
  const from = (document.getElementById('so-from') as HTMLInputElement)?.value || '';
  const to = (document.getElementById('so-to') as HTMLInputElement)?.value || '';

  let visibleCount = 0;
  let draftCount = 0;
  let postedCount = 0;
  let totalAmount = 0;

  const rows = document.querySelectorAll('#so-table tbody tr[data-soid]');
  rows.forEach((row: any) => {
    const text = row.textContent.toLowerCase();
    const status = row.getAttribute('data-sostatus') || '';
    const isSigned = row.getAttribute('data-sosigned') === '1';
    const isNC = row.getAttribute('data-soisnc') === '1';
    const date = (row.getAttribute('data-sodate') || '').slice(0, 10);
    const prefix = row.getAttribute('data-soprefix') || '';
    const total = parseFloat(row.getAttribute('data-sototal') || '0');

    const matchesQ = !q || text.includes(q);
    const matchesStatus = !st || (st === 'signed' ? isSigned : (st === 'posted' ? (status === 'posted' && !isSigned) : status === st));
    const matchesPrefix = !prefixF || prefix === prefixF;
    const matchesFrom = !from || date >= from;
    const matchesTo = !to || date <= to;

    const isVisible = matchesQ && matchesStatus && matchesPrefix && matchesFrom && matchesTo;
    row.style.display = isVisible ? '' : 'none';

    if (isVisible) {
      visibleCount++;
      if (status === 'draft') draftCount++;
      if (status === 'posted') postedCount++;
      if (status !== 'voided') totalAmount += (isNC ? -total : total);
    }
  });

  // Actualizar Cards dinámicamente con los registros visibles/filtrados
  const kpiWrap = document.getElementById('so-kpis-container');
  if (kpiWrap) {
    kpiWrap.innerHTML = `
      ${salesKpi('Total facturas',      visibleCount,                     'fas fa-file-invoice-dollar', '#7C3AED', '#EDE9FE')}
      ${salesKpi('Borradores',          draftCount,                       'fas fa-pencil',              '#D97706', '#FEF3C7')}
      ${salesKpi('Contabilizadas',      postedCount,                      'fas fa-check-circle',        '#059669', '#DCFCE7')}
      ${salesKpi('Valor total ventas',  (window as any).fmt(totalAmount), 'fas fa-coins',               '#7C3AED', '#EDE9FE')}
    `;
  }
}

(window as any).openSalesNotePreModal = async (invoiceId: string, invoiceNum: string) => {
  let inv: any;
  try {
    inv = await (window as any).pb.get('invoices', invoiceId);
  } catch (err) {
    return (window as any).showToast('No se pudo cargar la factura', 'error');
  }

  if (!inv.tx_id) {
    return (window as any).showToast('La factura no está contabilizada. Genera el comprobante primero.', 'warning');
  }

  const cfg = await getSalesConfig().catch(() => ({ operational: {}, accounting: { accounts: {} }, refund_policy: {} }));
  const refundPolicy = (cfg as any).refund_policy || {};
  const defaultDianConcept = refundPolicy.default_dian_concept || '1';
  // Si auto_restock es false, por defecto se asume pérdida; si es true, por defecto reingresa
  const defaultIsLoss = refundPolicy.auto_restock === false;

  const html = `
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="p-3 rounded-xl bg-purple-50 text-purple-900 text-sm border border-purple-200">
        <i class="fas fa-info-circle mr-1 text-purple-600"></i> Generar ajuste / nota para la factura <strong>${(window as any).esc(invoiceNum)}</strong>.
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label font-semibold text-gray-700">Tipo de Documento</label>
          <select id="pre-note-type" class="form-input" onchange="window.updatePreNoteResolutions(this.value)">
            <option value="NC" selected>Nota Crédito (Devolución / Rebaja)</option>
            <option value="ND">Nota Débito (Ajuste al alza)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-semibold text-gray-700">Prefijo / Resolución DIAN</label>
          <select id="pre-note-resolution" class="form-input">
            <option value="">Cargando resoluciones...</option>
          </select>
        </div>
      </div>

      <div class="form-group mb-0">
        <label class="form-label font-semibold text-gray-700">Motivo / Concepto DIAN <span class="text-red-500">*</span></label>
        <select id="pre-note-dian-concept" class="form-input" onchange="window.updatePreNoteConceptHelp(this.value)">
          <option value="1"${defaultDianConcept === '1' ? ' selected' : ''}>1 - Devolución de parte de los bienes</option>
          <option value="2"${defaultDianConcept === '2' ? ' selected' : ''}>2 - Anulación de factura electrónica</option>
          <option value="3"${defaultDianConcept === '3' ? ' selected' : ''}>3 - Rebaja total aplicada</option>
          <option value="4"${defaultDianConcept === '4' ? ' selected' : ''}>4 - Descuento total aplicado</option>
          <option value="5"${defaultDianConcept === '5' ? ' selected' : ''}>5 - Rescisión: nulidad por falta de requisitos / Otros</option>
          <option value="6"${defaultDianConcept === '6' ? ' selected' : ''}>6 - Otros (Especificar en descripción)</option>
        </select>
        <p id="pre-note-concept-help" class="text-[11px] text-gray-500 mt-1 font-medium">
          ${defaultDianConcept === '2' 
            ? '<i class="fas fa-arrow-turn-down text-purple-600 mr-1"></i><strong>Anulación:</strong> Se reversará exactamente el ingreso original de la factura (no usa cuenta 4175).' 
            : '<i class="fas fa-arrow-turn-down text-purple-600 mr-1"></i><strong>Devolución:</strong> Se registrará en la cuenta de devoluciones en ventas (Clase 4175).'}
        </p>
      </div>

      <!-- Control interactivo de Pérdida vs Reingreso físico -->
      <div id="pre-note-loss-container" class="p-3 rounded-xl border border-amber-200 bg-amber-50/70 transition-all">
        <label class="flex items-start gap-2.5 cursor-pointer select-none">
          <input type="checkbox" id="pre-note-is-loss" class="w-4 h-4 mt-0.5 accent-amber-700 rounded cursor-pointer" ${defaultIsLoss ? 'checked' : ''} onchange="window.updatePreNoteLossDesc(this.checked)">
          <div>
            <span class="font-bold text-xs text-amber-950 block" id="pre-note-loss-title">
              ¿La devolución corresponde a una Pérdida / Avería / Deterioro?
            </span>
            <span class="text-[11px] text-amber-800 block mt-0.5" id="pre-note-loss-desc">
              ${defaultIsLoss 
                ? 'Marcado: La mercancía NO reingresará a la bodega física y se contabilizará como gasto por pérdida/deterioro (Clase 5315).' 
                : 'Desmarcado: La mercancía sí reingresará al stock físico de la bodega (origen o averías según configuración).'}
            </span>
            <span class="text-[10px] text-amber-900/80 font-semibold block mt-1">
              <i class="fas fa-shield-alt text-amber-700 mr-1"></i>Esta indicación manual en el modal tiene prioridad sobre el parámetro general de la bodega.
            </span>
          </div>
        </label>
      </div>
    </div>
  `;

  const footer = `
    <button class="btn btn-outline" onclick="window.closeModal()">Cancelar</button>
    <button class="btn btn-primary" onclick="window.continueToNoteForm('${(window as any).esc(inv.tx_id)}')">Continuar <i class="fas fa-arrow-right ml-1"></i></button>
  `;

  (window as any).openModal('Asistente de Ajustes (Notas)', html, footer, true);

  (window as any).updatePreNoteConceptHelp = (conceptVal: string) => {
    const helpEl = document.getElementById('pre-note-concept-help');
    if (!helpEl) return;
    if (conceptVal === '2') {
      helpEl.innerHTML = '<i class="fas fa-arrow-turn-down text-purple-600 mr-1"></i><strong>Anulación:</strong> Se reversará exactamente el ingreso original de la factura (no usa cuenta 4175).';
    } else {
      helpEl.innerHTML = '<i class="fas fa-arrow-turn-down text-purple-600 mr-1"></i><strong>Devolución:</strong> Se registrará en la cuenta de devoluciones en ventas (Clase 4175).';
    }
  };

  (window as any).updatePreNoteLossDesc = (checked: boolean) => {
    const descEl = document.getElementById('pre-note-loss-desc');
    if (!descEl) return;
    descEl.textContent = checked 
      ? 'Marcado: La mercancía NO reingresará a la bodega física y se contabilizará como gasto por pérdida/deterioro (Clase 5315).' 
      : 'Desmarcado: La mercancía sí reingresará al stock físico de la bodega (origen o averías según configuración).';
  };

  (window as any).updatePreNoteResolutions = async (type: string) => {
    const sel = document.getElementById('pre-note-resolution') as HTMLSelectElement;
    if (!sel) return;
    sel.innerHTML = '<option value="">Cargando...</option>';
    try {
      const activeCfg = await getSalesConfig();
      const defaultResId = type === 'NC' ? activeCfg.refund_policy?.default_resolution_id : '';
      const resolutions = await (window as any).pb.listAll('dian_resolutions', { filter: `active=true && document_type="${type}"` }).catch(() => []);
      const activeSel = document.getElementById('pre-note-resolution') as HTMLSelectElement;
      if (!activeSel) return;
      if (resolutions.length) {
        activeSel.innerHTML = resolutions.map((r: any) => {
          const isSelected = (defaultResId && r.id === defaultResId) || (!defaultResId && r.prefix === 'NC');
          return `<option value="${r.id}"${isSelected ? ' selected' : ''}>${r.prefix || ''} - ${r.resolution_number ? 'Res. ' + r.resolution_number : 'Interna'} (Rango: ${r.number_from} a ${r.number_to})</option>`;
        }).join('');
      } else {
        activeSel.innerHTML = '<option value="">Generación Automática (Según prefijo del tipo contable)</option>';
      }
    } catch {
      const activeSel = document.getElementById('pre-note-resolution') as HTMLSelectElement;
      if (activeSel) {
        activeSel.innerHTML = '<option value="">Generación Automática</option>';
      }
    }
  };

  (window as any).updatePreNoteResolutions('NC');

  (window as any).continueToNoteForm = async (txId: string) => {
    const type = (document.getElementById('pre-note-type') as HTMLSelectElement)?.value || 'NC';
    const resId = (document.getElementById('pre-note-resolution') as HTMLSelectElement)?.value || '';
    const dianConcept = (document.getElementById('pre-note-dian-concept') as HTMLSelectElement)?.value || defaultDianConcept;
    const isLossCheck = (document.getElementById('pre-note-is-loss') as HTMLInputElement)?.checked;
    (window as any).closeModal();

    window.openSalesForm(null, () => {
      const getTarget = (window as any).getPageContainer || ((c: any, k: string) => c || document.getElementById('tab-pane-' + k));
      const target = getTarget(null, 'ventas') || document.getElementById('content-area');
      if (target) _loadVentasPage(target);
    }, null, {
      originalInvoiceId: invoiceId,
      type,
      resolutionId: resId,
      originalInvoiceNum: invoiceNum,
      dianConcept,
      isLoss: !!isLossCheck,
      userExplicitlySetLoss: true,
    });
  };
};

window.soSuggestDueDate = function() {
  const dateStr = (document.getElementById('so-date') as HTMLInputElement)?.value;
  const dueFld = document.getElementById('so-due-date') as HTMLInputElement;
  const daysInput = document.getElementById('so-credit-days') as HTMLInputElement;
  if (!dueFld || !dateStr) return;

  const payForm = (document.getElementById('so-payment-form') as HTMLSelectElement)?.value;
  let days = 0;

  if (payForm === '2') { // Crédito
    if (daysInput) {
      days = Math.max(0, parseInt(daysInput.value, 10) || 0);
    } else {
      days = Math.max(0, Number((window as any).__soCustomerCreditDays || 0) || 0);
    }
  } else { // Contado
    days = 0;
    if (daysInput && daysInput.value !== '0') {
      daysInput.value = '0';
    }
  }

  const date = new Date(dateStr + 'T12:00:00');
  if (!isNaN(date.getTime())) {
    date.setDate(date.getDate() + days);
    dueFld.value = date.toISOString().slice(0, 10);
  }
};

window.soOnPaymentFormChange = function() {
  const payForm = (document.getElementById('so-payment-form') as HTMLSelectElement)?.value;
  const daysInput = document.getElementById('so-credit-days') as HTMLInputElement;
  if (daysInput) {
    if (payForm === '2') { // Crédito
      const custDays = Math.max(0, Number((window as any).__soCustomerCreditDays || 0));
      const curDays = Math.max(0, parseInt(daysInput.value, 10) || 0);
      daysInput.value = String(curDays > 0 ? curDays : (custDays > 0 ? custDays : 30));
    } else { // Contado
      daysInput.value = '0';
    }
  }
  window.soSuggestDueDate();
  // La visibilidad de las retenciones globales se gestiona mediante el selector de modo (soSetRetMode)
  // y no depende de la forma de pago (Contado / Crédito).
  window.soRecalcLine(0);
};

window.soOnPaymentDianCodeChange = function() {
  const code = (document.getElementById('so-payment-dian-code') as HTMLSelectElement)?.value;
  const bankWrap = document.getElementById('so-bank-account-wrap');
  if (bankWrap) {
    const showBank = ['42', '47', '48', '49'].includes(code);
    bankWrap.style.display = showBank ? 'block' : 'none';
  }
};

(window as any).soUpdateLossDisplay = function(idx: number) {
  const chk = document.getElementById(`sol-is-loss-${idx}`) as HTMLInputElement;
  const lbl = document.getElementById(`sol-loss-lbl-${idx}`);
  if (!chk || !lbl) return;
  if (chk.checked) {
    lbl.textContent = 'Pérdida/Gasto';
    lbl.className = 'font-bold text-[11px] text-red-700';
  } else {
    lbl.textContent = 'Reingreso';
    lbl.className = 'font-bold text-[11px] text-gray-500';
  }
  const allHdrChk = document.getElementById('so-loss-all-chk') as HTMLInputElement;
  if (allHdrChk) {
    const allChecks = Array.from(document.querySelectorAll('[id^="sol-is-loss-"]')) as HTMLInputElement[];
    if (allChecks.length > 0) {
      allHdrChk.checked = allChecks.every(c => c.checked);
    }
  }
};

(window as any).soToggleAllLoss = function(checked: boolean) {
  const allHdrChk = document.getElementById('so-loss-all-chk') as HTMLInputElement;
  if (allHdrChk && allHdrChk.checked !== checked) {
    allHdrChk.checked = checked;
  }
  const tableRows = document.querySelectorAll('#so-lines-body tr');
  tableRows.forEach((row: any) => {
    const idParts = row.id.split('-');
    const idx = idParts[idParts.length - 1];
    const chk = document.getElementById(`sol-is-loss-${idx}`) as HTMLInputElement;
    if (chk) {
      chk.checked = checked;
      const lbl = document.getElementById(`sol-loss-lbl-${idx}`);
      if (lbl) {
        if (checked) {
          lbl.textContent = 'Pérdida/Gasto';
          lbl.className = 'font-bold text-[11px] text-red-700';
        } else {
          lbl.textContent = 'Reingreso';
          lbl.className = 'font-bold text-[11px] text-gray-500';
        }
      }
    }
  });
};

(window as any).soToggleSinRef = function(checked: boolean) {
  const conceptSelect = document.getElementById('so-dian-concept') as HTMLSelectElement;
  if (!conceptSelect) return;
  const restrictedConcepts = ['1', '2', '4', '6'];
  Array.from(conceptSelect.options).forEach(opt => {
    if (restrictedConcepts.includes(opt.value)) {
      opt.disabled = checked;
      if (checked) {
        opt.setAttribute('data-orig-text', opt.text);
        if (!opt.text.includes('(Requiere factura)')) {
          opt.text = opt.text + ' (Requiere factura)';
        }
      } else {
        const orig = opt.getAttribute('data-orig-text');
        if (orig) opt.text = orig;
      }
    }
  });
  if (checked) {
    if (restrictedConcepts.includes(conceptSelect.value) || !conceptSelect.value) {
      conceptSelect.value = '5'; // 5 = Otros (Válido para notas sin referencia según Anexo 1.9 DIAN)
    }
    const showToast = (window as any).showToast;
    if (typeof showToast === 'function') {
      showToast('Modo Sin Referencia: La DIAN (Anexo 1.9) sólo admite concepto 5 (Otros) o 3 (Rebaja comercial)', 'info');
    }
  }
};

(window as any).soUpdateNcLossVisibility = function() {
  const txTypeId = (document.getElementById('so-tx-type') as HTMLSelectElement)?.value;
  const txTypes = (window as any).__soTxTypesCache || [];
  const selectedType = txTypes.find((t: any) => t.id === txTypeId);
  const noteCfg = (window as any).__soNoteConfig;
  const isNC = (noteCfg?.type === 'NC') || (selectedType?.code === 'NC') || (selectedType?.prefix === 'NC');

  const lossCols = document.querySelectorAll('.so-loss-col');
  lossCols.forEach((el: any) => {
    el.style.display = isNC ? '' : 'none';
  });

  const bulkWrap = document.getElementById('so-loss-bulk-wrap');
  if (bulkWrap) {
    bulkWrap.style.display = isNC ? 'flex' : 'none';
  }
};

window.soMixedCalc = function() {
  const method = (document.getElementById('so-payment-method') as HTMLSelectElement)?.value || 'EFECTIVO';
  if (method !== 'MIXTO') return;

  const totalNetEl = document.getElementById('so-total-net');
  if (!totalNetEl) return;
  const dataVal = totalNetEl.getAttribute('data-val');
  const rawText = totalNetEl.textContent || '$ 0';
  const numericVal = dataVal !== null ? (parseFloat(dataVal) || 0) : (parseFloat(rawText.replace(/\./g, '').replace(/[^0-9,-]/g, '').replace(',', '.')) || 0);
  
  const labelTotal = document.getElementById('so-mixed-total-lbl');
  if (labelTotal) labelTotal.textContent = (window as any).fmt(numericVal);

  const efec = parseFloat((document.getElementById('so-mixed-efectivo') as HTMLInputElement)?.value || '0') || 0;
  const trans = parseFloat((document.getElementById('so-mixed-transferencia') as HTMLInputElement)?.value || '0') || 0;
  const cred = parseFloat((document.getElementById('so-mixed-credito') as HTMLInputElement)?.value || '0') || 0;

  const assigned = efec + trans + cred;
  const diff = numericVal - assigned;

  const assignedVal = document.getElementById('so-mixed-assigned-val');
  const statusRow = document.getElementById('so-mixed-status-row');
  const statusVal = document.getElementById('so-mixed-status-val');
  const mixedBankSelect = document.getElementById('so-mixed-bank-account') as HTMLElement;

  if (assignedVal) {
    assignedVal.textContent = (window as any).fmt(assigned);
  }

  if (mixedBankSelect) {
    mixedBankSelect.style.display = trans > 0 ? 'block' : 'none';
  }

  if (Math.abs(diff) < 0.01) {
    if (assignedVal) assignedVal.className = "text-emerald-600 font-extrabold";
    if (statusRow) statusRow.style.display = 'none';
  } else {
    if (assignedVal) assignedVal.className = "text-red-500 font-extrabold";
    if (statusRow) {
      statusRow.style.display = 'inline-block';
      statusRow.firstElementChild!.textContent = diff > 0 ? 'Falta: ' : 'Exceso: ';
      if (statusVal) {
        statusVal.textContent = (window as any).fmt(Math.abs(diff));
      }
    }
  }
};

window.soToggleSpecialOpSec = function() {
  const container = document.getElementById('so-special-op-container');
  const chevron = document.getElementById('so-special-op-chevron');
  if (!container) return;
  const isHidden = container.style.display === 'none' || !container.style.display;
  container.style.display = isHidden ? 'block' : 'none';
  if (chevron) {
    if (isHidden) {
      chevron.classList.remove('fa-chevron-down');
      chevron.classList.add('fa-chevron-up');
    } else {
      chevron.classList.remove('fa-chevron-up');
      chevron.classList.add('fa-chevron-down');
    }
  }
};

window.soCalcDianDv = function(nitRaw: string): string {
  const clean = String(nitRaw || '').replace(/[^0-9]/g, '');
  if (!clean) return '';
  const weights = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
  let sum = 0;
  for (let i = 0; i < clean.length && i < weights.length; i++) {
    sum += parseInt(clean.charAt(clean.length - 1 - i), 10) * weights[i];
  }
  const rem = sum % 11;
  return String(rem > 1 ? 11 - rem : rem);
};

window.soOnMandateNitInput = function() {
  const nitEl = document.getElementById('so-mandate-nit') as HTMLInputElement;
  const dvEl = document.getElementById('so-mandate-dv') as HTMLInputElement;
  if (!nitEl || !dvEl) return;
  dvEl.value = (window as any).soCalcDianDv(nitEl.value);
};

window.soSelectSpecialOp = function(opType: string) {
  const typeEl = document.getElementById('so-special-op-type') as HTMLInputElement;
  if (typeEl) typeEl.value = opType;
  window.soOnSpecialOpChange();
};

window.soOnSpecialOpChange = function() {
  const typeEl = document.getElementById('so-special-op-type') as HTMLInputElement | HTMLSelectElement;
  const opType = typeEl ? typeEl.value : 'standard';
  const badge = document.getElementById('so-special-op-badge');
  const container = document.getElementById('so-special-op-container');
  const chevron = document.getElementById('so-special-op-chevron');

  const secHealth = document.getElementById('so-sec-health');
  const secExport = document.getElementById('so-sec-export');
  const secMandate = document.getElementById('so-sec-mandate');
  const secContingency = document.getElementById('so-sec-contingency');
  const secAiu = document.getElementById('so-sec-aiu');

  if (secHealth) secHealth.style.display = opType === 'health' ? 'block' : 'none';
  if (secExport) secExport.style.display = opType === 'export' ? 'block' : 'none';
  if (secMandate) secMandate.style.display = opType === 'mandate' ? 'block' : 'none';
  if (secContingency) secContingency.style.display = opType === 'contingency' ? 'block' : 'none';
  if (secAiu) secAiu.style.display = opType === 'aiu' ? 'block' : 'none';

  document.querySelectorAll('.so-op-pill').forEach((btn: any) => {
    const isActive = btn.dataset.op === opType;
    btn.className = isActive
      ? 'so-op-pill inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white shadow-xs cursor-pointer transition-all'
      : 'so-op-pill inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 cursor-pointer transition-all';
  });

  // Mostrar/ocultar selector por línea en Mandato
  document.querySelectorAll('.so-mandate-line-wrap').forEach((el: any) => {
    el.style.display = opType === 'mandate' ? 'flex' : 'none';
  });

  if (container && container.style.display === 'none') {
    container.style.display = 'block';
    if (chevron) {
      chevron.classList.remove('fa-chevron-down');
      chevron.classList.add('fa-chevron-up');
    }
  }

  const badgeLabels: Record<string, string> = {
    standard: 'Estándar',
    health: 'Sector Salud',
    export: 'Exportación',
    mandate: 'Mandato',
    contingency: 'Contingencia',
    aiu: 'Servicios AIU'
  };

  if (badge) {
    badge.textContent = badgeLabels[opType] || 'Estándar';
    badge.className = opType !== 'standard'
      ? 'px-2 py-0.5 rounded-full text-3xs font-extrabold bg-blue-600 text-white uppercase'
      : 'px-2 py-0.5 rounded-full text-3xs font-extrabold bg-slate-200 text-slate-700 uppercase';
  }
};

window.soGetSpecialOpPayload = function(validate: boolean = false): string {
  const typeEl = document.getElementById('so-special-op-type') as HTMLInputElement | HTMLSelectElement;
  const opType = typeEl ? typeEl.value : 'standard';
  if (!opType || opType === 'standard') return '';

  let specialData: any = { type: opType };

  if (opType === 'health') {
    const providerCode = (document.getElementById('so-health-provider-code') as HTMLInputElement)?.value?.trim() || '';
    const operationType = (document.getElementById('so-health-operation-type') as HTMLSelectElement)?.value || 'SS-CUFE';
    const paymentModalityId = (document.getElementById('so-health-payment-modality') as HTMLSelectElement)?.value || '01';
    const coverageId = (document.getElementById('so-health-coverage') as HTMLSelectElement)?.value || '01';
    const startDate = (document.getElementById('so-health-start-date') as HTMLInputElement)?.value || '';
    const endDate = (document.getElementById('so-health-end-date') as HTMLInputElement)?.value || '';
    const authNumber = (document.getElementById('so-health-auth-number') as HTMLInputElement)?.value?.trim() || '';
    const copayment = parseFloat((document.getElementById('so-health-copay') as HTMLInputElement)?.value || '0') || 0;
    const patientDocTypeId = (document.getElementById('so-health-patient-doctype') as HTMLSelectElement)?.value || '3';
    const patientDocNum = (document.getElementById('so-health-patient-docnum') as HTMLInputElement)?.value?.trim() || '';
    const patientFirstName = (document.getElementById('so-health-patient-name') as HTMLInputElement)?.value?.trim() || '';
    const patientLastName = (document.getElementById('so-health-patient-lastname') as HTMLInputElement)?.value?.trim() || '';

    if (validate && !patientDocNum) {
      throw new Error('Para Factura Sector Salud debes ingresar el número de identificación del paciente.');
    }

    specialData = {
      type: 'health',
      providerCode,
      operationType,
      paymentModalityId,
      coverageId,
      startDate,
      endDate,
      authNumber,
      copayment,
      patientDocTypeId,
      patientDocNum,
      patientFirstName,
      patientLastName
    };
  } else if (opType === 'export') {
    const currencyId = (document.getElementById('so-export-currency') as HTMLSelectElement)?.value || '169';
    const trm = parseFloat((document.getElementById('so-export-trm') as HTMLInputElement)?.value || '0') || 0;
    const incoterm = (document.getElementById('so-export-incoterm') as HTMLSelectElement)?.value || 'FOB';
    const countryId = (document.getElementById('so-export-country') as HTMLSelectElement)?.value || '239';

    if (validate && trm <= 0) {
      throw new Error('Para Factura de Exportación debes ingresar una TRM válida mayor a cero.');
    }

    specialData = {
      type: 'export',
      currencyId,
      trm,
      incoterm,
      countryId
    };
  } else if (opType === 'mandate') {
    const mandanteNit = (document.getElementById('so-mandate-nit') as HTMLInputElement)?.value?.trim() || '';
    const mandanteDv = (document.getElementById('so-mandate-dv') as HTMLInputElement)?.value?.trim() || (window as any).soCalcDianDv(mandanteNit);
    const mandanteName = (document.getElementById('so-mandate-name') as HTMLInputElement)?.value?.trim() || '';
    const incomeCode = (document.getElementById('so-mandate-income-code') as HTMLSelectElement)?.value || '1';
    const contractNumber = (document.getElementById('so-mandate-contract-num') as HTMLInputElement)?.value?.trim() || '';
    const contractDate = (document.getElementById('so-mandate-contract-date') as HTMLInputElement)?.value || '';
    const lineCodes: string[] = [];
    document.querySelectorAll('#so-lines-body tr').forEach((tr: any) => {
      const sel = tr.querySelector('.so-mandate-line-code') as HTMLSelectElement;
      lineCodes.push(sel ? sel.value : incomeCode);
    });

    if (validate && !mandanteNit) {
      throw new Error('Para Facturación por Mandato debes ingresar el NIT del mandante.');
    }

    specialData = {
      type: 'mandate',
      mandanteNit,
      mandanteDv,
      mandanteName,
      incomeCode,
      contractNumber,
      contractDate,
      lineCodes
    };
  } else if (opType === 'aiu') {
    const contractObject = (document.getElementById('so-aiu-contract') as HTMLInputElement)?.value?.trim() || '';
    const contractNumber = (document.getElementById('so-aiu-contract-num') as HTMLInputElement)?.value?.trim() || '';
    const contractDate = (document.getElementById('so-aiu-contract-date') as HTMLInputElement)?.value || '';
    const workType = (document.getElementById('so-aiu-work-type') as HTMLInputElement)?.value?.trim() || '';
    const pctA = parseFloat((document.getElementById('so-aiu-pct-a') as HTMLInputElement)?.value || '0') || 0;
    const pctI = parseFloat((document.getElementById('so-aiu-pct-i') as HTMLInputElement)?.value || '0') || 0;
    const pctU = parseFloat((document.getElementById('so-aiu-pct-u') as HTMLInputElement)?.value || '0') || 0;
    const baseCost = parseFloat((document.getElementById('so-aiu-base-cost') as HTMLInputElement)?.value || '0') || 0;
    if (validate && !contractObject) {
      throw new Error('Para Factura AIU debes ingresar el objeto del contrato.');
    }
    specialData = {
      type: 'aiu',
      contractObject,
      contractNumber,
      contractDate,
      workType,
      pctA,
      pctI,
      pctU,
      baseCost
    };
  } else if (opType === 'contingency') {
    const contingencyDate = (document.getElementById('so-contingency-date') as HTMLInputElement)?.value || '';
    const paperNumber = (document.getElementById('so-contingency-paper-num') as HTMLInputElement)?.value?.trim() || '';
    const reason = (document.getElementById('so-contingency-reason') as HTMLSelectElement)?.value || '1';

    if (validate && !paperNumber) {
      throw new Error('Para Factura de Contingencia debes ingresar el Folio o Número de papel talonario.');
    }

    specialData = {
      type: 'contingency',
      contingencyDate,
      paperNumber,
      reason
    };
  }

  return `[DIAN_SPECIAL_OP:${JSON.stringify(specialData)}]`;
};

// --- Recálculo Completo de Totales ---
window.soRecalcLine = function(rowIdx: number) {
  const roundDec = (v: number) => typeof (window as any).roundDecimals === 'function'
    ? (window as any).roundDecimals(v)
    : Math.round((v + Number.EPSILON) * 100) / 100;

  let subtotalSum = 0;
  let ivaSum = 0;
  let retSum = 0;
  let discountSum = 0;
  let qtyTotal = 0;

  const isPerLine = (window as any).__soRetMode === 'line';
  const tableRows = document.querySelectorAll('#so-lines-body tr');

  const soConfig = (window as any).__soConfig || defaultSalesConfig();
  const pricesIncludeIva = !!soConfig.operational.prices_include_iva;

  const noteCfg = (window as any).__soNoteConfig;
  const txSelVal = (document.getElementById('so-tx-type') as HTMLSelectElement)?.value || '';
  const txTypesCache = (window as any).__soTxTypesCache || [];
  const selectedTxType = txTypesCache.find((t: any) => t.id === txSelVal);
  const isDocCreditNote = Boolean(
    noteCfg?.type === 'NC' ||
    (selectedTxType?.code === 'NC') ||
    (selectedTxType?.prefix === 'NC') ||
    (String(selectedTxType?.name || '').toLowerCase().includes('crédito') || String(selectedTxType?.name || '').toLowerCase().includes('credito'))
  );

  tableRows.forEach((row: any) => {
    const idParts = row.id.split('-');
    const idx = idParts[idParts.length - 1];

    const qty      = parseFloat((document.getElementById(`sol-qty-${idx}`)   as HTMLInputElement)?.value || '0') || 0;
    const pr       = parseFloat((document.getElementById(`sol-price-${idx}`) as HTMLInputElement)?.value || '0') || 0;
    const ivaRate  = parseFloat((document.getElementById(`sol-iva-${idx}`)   as HTMLSelectElement)?.value || '0') || 0;
    const discPct  = parseFloat((document.getElementById(`sol-disc-${idx}`)  as HTMLInputElement)?.value || '0') || 0;

    qtyTotal += qty;

    // Recálculo de equivalencias y etiquetas descriptivas
    const baseUnit = (row.dataset.baseUnit || 'UND').toUpperCase();
    const largoCm = parseFloat(row.dataset.largoCm || '0') || 0;
    const anchoCm = parseFloat(row.dataset.anchoCm || '0') || 0;
    const undEmpaque = parseFloat(row.dataset.undEmpaque || '0') || 0;
    const pesoBruto = parseFloat(row.dataset.pesoBruto || '0') || 0;
    const hasConversions = row.dataset.hasConversions === 'true';

    const equivLbl = document.getElementById(`sol-equiv-lbl-${idx}`);
    if (hasConversions && equivLbl) {
      const unitSelect = document.getElementById(`sol-unit-${idx}`) as HTMLSelectElement;
      const selectedUnit = unitSelect ? unitSelect.value : baseUnit;
      const convs = convertQtyToUnits(qty, selectedUnit, baseUnit, largoCm, anchoCm, undEmpaque, pesoBruto);

      equivLbl.innerHTML = `Equivale a: <strong class="text-blue-700">${(window as any).fmtN(convs.cajas)} CJ</strong> | <strong class="text-blue-700">${(window as any).fmtN(convs.m2)} M²</strong> | <strong class="text-blue-700">${(window as any).fmtN(convs.unidades)} UND</strong> | <strong class="text-blue-700">${(window as any).fmtN(convs.pesoKg)} Kg</strong>`;
      equivLbl.classList.remove('hidden');
    } else if (equivLbl) {
      equivLbl.classList.add('hidden');
    }

    // Resaltar en rojo el input de cantidad si la cantidad supera el stock y stock negativo está desactivado
    const prodIdInRow = (document.getElementById(`sol-prod-id-${idx}`) as HTMLInputElement)?.value;
    const productsList = (window as any).__soProductsCache || [];
    const currentWhStockArr = (window as any).__soCurrentWhStock || [];
    const prodMatch = productsList.find((p: any) => p.id === prodIdInRow);
    const isService = prodMatch && (String(prodMatch.type || '').toUpperCase() === 'SERVICIO' || prodMatch.is_service === true);
    const allowNegative = (window as any).__soConfig?.operational?.allow_negative_stock === true;
    const qtyInputEl = document.getElementById(`sol-qty-${idx}`) as HTMLInputElement;

    if (prodIdInRow && !isService && !allowNegative && qtyInputEl) {
      const whId = (document.getElementById('so-warehouse') as HTMLSelectElement)?.value;
      const stockRow = currentWhStockArr.find((s: any) => s.product_id === prodIdInRow);
      const availableStock = stockRow ? Number(stockRow.qty_on_hand || 0) : 0;

      let reqBaseQty = qty;
      if (hasConversions) {
        const unitSelect = document.getElementById(`sol-unit-${idx}`) as HTMLSelectElement;
        const selectedUnit = unitSelect ? unitSelect.value : baseUnit;
        const convs = convertQtyToUnits(qty, selectedUnit, baseUnit, largoCm, anchoCm, undEmpaque, pesoBruto);
        reqBaseQty = convs.baseQty;
      }

      if (reqBaseQty > availableStock) {
        qtyInputEl.style.borderColor = '#EF4444';
        qtyInputEl.style.backgroundColor = '#FEF2F2';
        qtyInputEl.title = `Atención: La cantidad (${(window as any).fmtN(reqBaseQty)} unds) supera las existencias disponibles (${(window as any).fmtN(availableStock)} unds) en la bodega.`;
      } else {
        qtyInputEl.style.borderColor = '';
        qtyInputEl.style.backgroundColor = '';
        qtyInputEl.title = '';
      }
    }

    let lineGross, lineDisc, lineSub, lineIva;
    if (pricesIncludeIva) {
      const lineTotalGross = roundDec(qty * pr);
      const lineTotalDisc = roundDec(lineTotalGross * (discPct / 100));
      const lineTotalNet = roundDec(lineTotalGross - lineTotalDisc);
      
      lineSub = roundDec(lineTotalNet / (1 + ivaRate / 100));
      lineIva = roundDec(lineTotalNet - lineSub);
      lineGross = roundDec(lineTotalGross / (1 + ivaRate / 100));
      lineDisc = roundDec(lineGross * (discPct / 100));
    } else {
      lineGross = roundDec(qty * pr);
      lineDisc  = roundDec(lineGross * (discPct / 100));
      lineSub   = roundDec(lineGross - lineDisc);          // base after discount
      lineIva   = roundDec(lineSub * (ivaRate / 100));
    }
    let lineRet = 0;

    if (isPerLine) {
      const retId = (document.getElementById(`sol-ret-rule-${idx}`) as HTMLSelectElement)?.value;
      if (retId && (window as any).__soRetRulesCache) {
        const rule = (window as any).__soRetRulesCache.find((r: any) => r.id === retId);
        if (rule) {
          const baseType = String(rule.base_type || 'SUBTOTAL').toUpperCase();
          const targetBase = baseType === 'IVA' ? lineIva : (baseType === 'TOTAL' ? roundDec(lineSub + lineIva) : lineSub);
          if (isDocCreditNote || targetBase >= rule.min_base) {
            lineRet = roundDec(targetBase * (rule.rate / 100));
          }
        }
      }
      const retFld = document.getElementById(`sol-ret-val-${idx}`);
      if (retFld) retFld.textContent = (window as any).fmt(lineRet);
    }

    subtotalSum  = roundDec(subtotalSum + lineGross);
    ivaSum       = roundDec(ivaSum + lineIva);
    retSum       = roundDec(retSum + lineRet);
    discountSum  = roundDec(discountSum + lineDisc);

    const lineTot = roundDec(lineSub + lineIva - lineRet);
    const totFld = document.getElementById(`sol-total-${idx}`);
    if (totFld) totFld.textContent = (window as any).fmt(lineTot);
  });

  // Retenciones Globales (Header Mode)
  let valRenta = 0;
  let valIca = 0;
  let valIva = 0;

  subtotalSum = roundDec(subtotalSum);
  ivaSum = roundDec(ivaSum);
  discountSum = roundDec(discountSum);
  retSum = roundDec(retSum);

  const netSubtotal = roundDec(subtotalSum - discountSum); // subtotal real después de descuentos
  const totalSum = roundDec(netSubtotal + ivaSum);

  if (!isPerLine) {
    if ((window as any).__soRetRulesCache) {
      const rentaId = (document.getElementById('so-hdr-ret-rule-renta') as HTMLSelectElement)?.value;
      const icaId = (document.getElementById('so-hdr-ret-rule-ica') as HTMLSelectElement)?.value;
      const ivaId = (document.getElementById('so-hdr-ret-rule-iva') as HTMLSelectElement)?.value;

      if (rentaId) {
        const r = (window as any).__soRetRulesCache.find((x: any) => x.id === rentaId);
        if (r) {
          const base = String(r.base_type || '').toUpperCase() === 'TOTAL' ? totalSum : netSubtotal;
          if (isDocCreditNote || base >= r.min_base) valRenta = roundDec(base * (r.rate / 100));
        }
      }
      if (icaId) {
        const r = (window as any).__soRetRulesCache.find((x: any) => x.id === icaId);
        if (r) {
          const base = String(r.base_type || '').toUpperCase() === 'TOTAL' ? totalSum : netSubtotal;
          if (isDocCreditNote || base >= r.min_base) valIca = roundDec(base * (r.rate / 100));
        }
      }
      if (ivaId) {
        const r = (window as any).__soRetRulesCache.find((x: any) => x.id === ivaId);
        if (r && (isDocCreditNote || ivaSum >= r.min_base)) valIva = roundDec(ivaSum * (r.rate / 100));
      }
      retSum = roundDec(valRenta + valIca + valIva);
    }
  }

  const netTotal = roundDec(netSubtotal + ivaSum - retSum);

  if (document.getElementById('so-total-sub'))      (document.getElementById('so-total-sub') as any).textContent = (window as any).fmt(subtotalSum);
  if (document.getElementById('so-total-iva'))      (document.getElementById('so-total-iva') as any).textContent = (window as any).fmt(ivaSum);
  if (document.getElementById('so-total-discount')) (document.getElementById('so-total-discount') as any).textContent = discountSum > 0 ? `-${(window as any).fmt(discountSum)}` : '-$ 0';
  if (document.getElementById('so-total-ret-renta')) (document.getElementById('so-total-ret-renta') as any).textContent = (window as any).fmt(valRenta);
  if (document.getElementById('so-total-ret-ica'))  (document.getElementById('so-total-ret-ica') as any).textContent = (window as any).fmt(valIca);
  if (document.getElementById('so-total-ret-iva'))  (document.getElementById('so-total-ret-iva') as any).textContent = (window as any).fmt(valIva);
  if (document.getElementById('so-total-ret'))      (document.getElementById('so-total-ret') as any).textContent = (window as any).fmt(retSum);
  const totalNetEl = document.getElementById('so-total-net');
  if (totalNetEl) {
    totalNetEl.textContent = (window as any).fmt(netTotal);
    totalNetEl.setAttribute('data-val', String(netTotal));
  }

  const itemsCounterEl = document.getElementById('so-items-counter');
  if (itemsCounterEl) {
    const lineCount = tableRows.length;
    itemsCounterEl.textContent = `${lineCount} línea${lineCount === 1 ? '' : 's'} · ${(window as any).fmtN(qtyTotal)} unds`;
  }

  if (typeof (window as any).soMixedCalc === 'function') {
    (window as any).soMixedCalc();
  }

  if (typeof (window as any).soSaveTempState === 'function') {
    (window as any).soSaveTempState();
  }

  // Recalculate stock highlights when row qty or total changes
  if (rowIdx > 0) {
    const prodId = (document.getElementById(`sol-prod-id-${rowIdx}`) as HTMLInputElement)?.value;
    if (prodId && (window as any).soUpdateStockDisplay) {
      (window as any).soUpdateStockDisplay(rowIdx, prodId);
    }
  } else {
    const rows = document.querySelectorAll('#so-lines-body tr');
    rows.forEach((row: any) => {
      const idx = row.id.split('-').pop();
      const prodId = (document.getElementById(`sol-prod-id-${idx}`) as HTMLInputElement)?.value;
      if (prodId && (window as any).soUpdateStockDisplay) {
        (window as any).soUpdateStockDisplay(idx, prodId);
      }
    });
  }
};

// --- Retention Mode Toggle Logic ---
window.soSetRetMode = function(isPerLine: boolean) {
  (window as any).__soRetMode = isPerLine ? 'line' : 'header';
  document.querySelectorAll('.so-ret-col').forEach((el: any) => { el.style.display = isPerLine ? '' : 'none'; });
  
  const hdrWrap = document.getElementById('so-hdr-ret-wrap');
  if (hdrWrap) hdrWrap.style.display = isPerLine ? 'none' : 'block';

  const knob = document.getElementById('so-ret-mode-knob');
  if (knob) knob.style.transform = isPerLine ? 'translateX(18px)' : '';

  const track = document.getElementById('so-ret-mode-track');
  if (track) track.style.background = isPerLine ? '#6B7280' : '#7C3AED';

  const lblHdr = document.getElementById('so-ret-mode-lbl-hdr');
  if (lblHdr) lblHdr.style.color = isPerLine ? '#9CA3AF' : '#7C3AED';

  const lblLine = document.getElementById('so-ret-mode-lbl-line');
  if (lblLine) lblLine.style.color = isPerLine ? '#7C3AED' : '#9CA3AF';

  window.soRecalcLine(0);
};

// --- Formulario Reactivo de Creación / Edición ---
async function openSalesForm(invoiceId: string | null = null, onDone: any = null, preloadedOrderId: string | null = null, noteConfig: any = null, preloadedDealId: string | null = null, preloadedDeliveryId: string | null = null) {
  let inv: any = null, existingLines: any[] = [];
  let split = { EFECTIVO: 0, TRANSFERENCIA: 0, CREDITO: 0 };
  (window as any).__salesModalEditing = !!invoiceId;
  
  const [soConfig, customers, warehouses, products, txTypes, bankAccounts, dianResolutions] = await Promise.all([
    getSalesConfig(),
    (window as any).pb.listAll('third_parties', { filter: 'active=true', sort: 'name' }),
    (window as any).API.getWarehouses(true),
    (window as any).API.getProducts({ activeOnly: true }),
    (window as any).pb.listAll('transaction_types', { filter: 'active=true', sort: 'name' }),
    (window as any).pb.listAll('bank_accounts', { filter: 'active=true', sort: 'name' }).catch(() => []),
    (window as any).pb.listAll('dian_resolutions', { filter: 'active=true' }).catch(() => []),
  ]);

  // Evaluar estrictamente la configuración de stock negativo de ventas e inventario
  const invCfgRaw = await (window as any).API.getSetting('inventory_settings_v1').catch(() => null);
  let invAllowNegative = true;
  if (invCfgRaw) {
    try {
      const parsedInv = JSON.parse(invCfgRaw);
      if (typeof parsedInv?.allow_negative_stock === 'boolean') {
        invAllowNegative = parsedInv.allow_negative_stock;
      }
    } catch (_) {}
  }
  const salesAllowNegative = soConfig.operational?.allow_negative_stock === true;
  soConfig.operational.allow_negative_stock = salesAllowNegative && invAllowNegative;
  (window as any).__soConfig = soConfig;
  (window as any).__soNoteConfig = noteConfig;

  (window as any).__soTxTypesCache = txTypes;
  (window as any).__soResolutionsCache = dianResolutions;
  (window as any).__soWarehousesCache = warehouses;
  let isMultiWhEnabled = soConfig.operational?.enable_multi_warehouse_billing === true;

  const sellers = filterEmployeesByRole(customers, 'VENDEDOR');

  let restoredFromLocal = false;
  const preserved = (window as any).__soPreservedState;
  if (preserved) {
    inv = preserved.inv;
    existingLines = preserved.lines;
    (window as any).__soPreservedState = null;
  } else if (invoiceId) {
    [inv, existingLines] = await Promise.all([
      (window as any).pb.get('invoices', invoiceId, { expand: 'customer_id,warehouse_id,sales_order_id' }),
      (window as any).API.getInvoiceLines(invoiceId),
    ]);
  }

  let initialSpecialOp: any = { type: 'standard' };
  if (inv && inv.notes) {
    const specialOpMatch = inv.notes.match(/\[DIAN_SPECIAL_OP:(.*?)\]/);
    if (specialOpMatch && specialOpMatch[1]) {
      try { initialSpecialOp = JSON.parse(specialOpMatch[1]); } catch (_) {}
    }
  }

  if (inv && inv.payment_method === 'MIXTO' && inv.payment_split) {
    try {
      split = typeof inv.payment_split === 'string' ? JSON.parse(inv.payment_split) : inv.payment_split;
    } catch (_) {}
  }

  if (!inv && !invoiceId && !preserved) {
    if (preloadedDeliveryId) {
      try {
        const del = await (window as any).pb.get('logistica_deliveries', preloadedDeliveryId, { expand: 'client_id,sales_order_id' });
        const delLines = await (window as any).pb.listAll('logistica_delivery_lines', {
          filter: `delivery_id="${(window as any).pb.escapeFilterValue(preloadedDeliveryId)}"`,
          expand: 'product_id',
        }).catch(() => []);

        inv = {
          customer_id: del.client_id,
          delivery_id: del.id,
          sales_order_id: del.sales_order_id || null,
          notes: del.notes || `Facturación correspondiente al despacho ${del.number}`,
          date: (window as any).todayStr(),
          payment_method: 'CREDITO',
          has_pending_delivery: false,
          delivery_fulfillment_status: 'ENTREGADO',
          _delivery_number: del.number,
          _sales_order_number: del.expand?.sales_order_id?.number || ''
        };

        if (delLines.length > 0) {
          existingLines = delLines.map((dl: any) => {
            const prod = dl.expand?.product_id || products.find((p: any) => p.id === dl.product_id);
            const price = Number(prod?.sales_price || prod?.base_price || 0);
            const ivaRate = Number(prod?.iva_rate || 0);
            const qty = Number(dl.qty_planned || dl.qty_delivered || 1);
            const subtotal = qty * price;
            const iva_amount = subtotal * (ivaRate / 100);
            return {
              product_id: dl.product_id,
              qty: qty,
              unit_price: price,
              iva_rate: ivaRate,
              iva_amount: iva_amount,
              subtotal: subtotal,
              total: subtotal + iva_amount
            };
          });
        }
      } catch (err: any) {
        console.error("Error precargando despacho:", err);
        (window as any).showToast("Error al precargar datos del despacho: " + err.message, "error");
      }
    } else if (preloadedOrderId) {
      try {
        const preloadedOrder = await (window as any).pb.get('sales_orders', preloadedOrderId);
        const lines = await (window as any).API.getSalesOrderLines(preloadedOrderId);
        inv = {
          customer_id: preloadedOrder.customer_id,
          warehouse_id: preloadedOrder.warehouse_id,
          seller_id: preloadedOrder.seller_id,
          notes: preloadedOrder.notes || `Pedido ${preloadedOrder.number}`,
          date: (window as any).todayStr(),
          payment_method: 'CREDITO',
          sales_order_id: preloadedOrder.id,
          _sales_order_number: preloadedOrder.number
        };
        if (preloadedOrder?.has_pending_delivery || preloadedOrder?.fulfillment_status === 'RESERVADO_IMPORTACION') {
          inv.has_pending_delivery = true;
          inv.delivery_fulfillment_status = 'PENDIENTE';
        }
        existingLines = lines.map((l: any) => ({
          product_id: l.product_id,
          qty: l.qty,
          unit_price: l.unit_price,
          iva_rate: l.iva_rate,
          iva_amount: l.iva_amount,
          subtotal: l.subtotal,
          total: l.total,
          description: l.description || '',
          item_notes: l.item_notes || (l.description?.includes(' — ') ? l.description.split(' — ').slice(1).join(' — ').trim() : '')
        }));
      } catch (err: any) {
        console.error("Error precargando pedido:", err);
        (window as any).showToast("Error al precargar datos del pedido: " + err.message, "error");
      }
    } else if (preloadedDealId) {
      try {
        const deal = await (window as any).pb.get('crm_deals', preloadedDealId);
        inv = {
          customer_id: deal.client_id,
          seller_id: deal.seller_id || null,
          notes: `Facturado desde Oportunidad CRM: ${deal.title}`,
          date: (window as any).todayStr(),
          payment_method: 'CREDITO'
        };
      } catch (err: any) {
        console.error("Error precargando oportunidad CRM:", err);
        (window as any).showToast("Error al precargar oportunidad CRM: " + err.message, "error");
      }
    } else if (noteConfig) {
      try {
        const originalInvoice = await (window as any).pb.get('invoices', noteConfig.originalInvoiceId);
        const lines = await (window as any).API.getInvoiceLines(noteConfig.originalInvoiceId);
        
        let origCufe = '';
        if (originalInvoice.tx_id) {
          try {
            const einvs = await (window as any).pb.listAll('einvoice_docs', { filter: `tx_id="${(window as any).pb.escapeFilterValue(originalInvoice.tx_id)}"` }).catch(() => []);
            if (einvs && einvs.length && einvs[0].cufe) {
              origCufe = einvs[0].cufe;
            }
          } catch (_) {}
        }

        const noteTypeLabel = noteConfig.type === 'ND' ? 'Nota Débito' : 'Nota Crédito';
        const invNumStr = originalInvoice.number || noteConfig.originalInvoiceNum || '';
        const cufeStr = origCufe || 'No disponible';
        const defaultNotes = `${noteTypeLabel} referente a la Factura Electrónica N° ${invNumStr}. CUFE: ${cufeStr}`;

        const refundPolicy = soConfig?.refund_policy || {};
        const isSpecificWh = (noteConfig.type === 'NC' && refundPolicy.warehouse_mode === 'SPECIFIC' && refundPolicy.default_warehouse_id);
        const specificWhId = isSpecificWh ? refundPolicy.default_warehouse_id : null;
        let targetWhId = specificWhId || originalInvoice.warehouse_id;

        const defaultConcept = noteConfig.dianConcept || ((noteConfig.type === 'NC' && refundPolicy.default_dian_concept) ? refundPolicy.default_dian_concept : '1');
        
        // Prioridad absoluta: la indicación de pérdida del modal prevalece sobre la configuración general
        const isLoss = noteConfig.userExplicitlySetLoss !== undefined 
          ? Boolean(noteConfig.isLoss) 
          : (refundPolicy.auto_restock === false);

        const effectiveTxTypeId = (noteConfig.type === 'NC' && refundPolicy.default_tx_type_id)
          ? refundPolicy.default_tx_type_id
          : (txTypes.find((t: any) => t.code === noteConfig.type)?.id || '');

        inv = {
          customer_id: originalInvoice.customer_id,
          warehouse_id: targetWhId,
          seller_id: originalInvoice.seller_id,
          notes: defaultNotes,
          date: (window as any).todayStr(),
          payment_method: originalInvoice.payment_method,
          tx_type_id: effectiveTxTypeId,
          dian_resolution_id: noteConfig.resolutionId || refundPolicy.default_resolution_id || null,
          cross_doc_ref: invNumStr,
          dian_concept: defaultConcept,
          is_loss: isLoss,
          is_credit_note: noteConfig.type === 'NC',
          parent_invoice_id: originalInvoice.id,
          ret_mode: originalInvoice.ret_mode || 'header',
          ret_rule_renta_id: originalInvoice.ret_rule_renta_id || null,
          ret_rule_ica_id: originalInvoice.ret_rule_ica_id || null,
          ret_rule_iva_id: originalInvoice.ret_rule_iva_id || null,
        };
        (window as any).__soOriginalInvoice = originalInvoice;
        
        existingLines = lines.map((l: any) => {
          // Si la política es bodega específica (ej. averías), va a esa bodega específica.
          // Si es modo origen ('ORIGIN'), cada producto reingresa exactamente a su bodega de despacho original.
          const lineTargetWh = specificWhId || l.warehouse_id || originalInvoice.warehouse_id || targetWhId;
          return {
            product_id: l.product_id,
            qty: l.qty,
            unit_price: l.unit_price,
            iva_rate: l.iva_rate,
            iva_amount: l.iva_amount,
            subtotal: l.subtotal,
            total: l.total,
            account_id: l.account_id || null, // Conserva la cuenta de ingreso exacta de la factura original
            ret_rule_id: l.ret_rule_id || null, // Conserva la regla de retención por línea de la factura original
            description: l.description || '',
            is_loss: isLoss,
            warehouse_id: lineTargetWh,
            lot_id: l.lot_id || null,
            lot_number: l.lot_number || '',
            pallet_id: l.pallet_id || null,
            pallet_code: l.pallet_code || '',
            boxes_qty: l.boxes_qty || 0,
          };
        });

        // Si la factura original provino de múltiples bodegas, activamos la vista multi-bodega
        // para que cada producto muestre y permita verificar/modificar su bodega de retorno
        const distinctWhs = new Set(existingLines.map((l: any) => l.warehouse_id).filter(Boolean));
        if (distinctWhs.size > 1) {
          isMultiWhEnabled = true;
        }
      } catch (err: any) {
        console.error("Error precargando nota:", err);
        (window as any).showToast("Error al precargar la factura base: " + err.message, "error");
      }
    } else {
      // Restaurar borrador de nueva factura si existe
      const savedState = localStorage.getItem('__soTempState');
      if (savedState) {
        try {
          const state = JSON.parse(savedState);
          inv = state.inv;
          if (inv && !invoiceId) {
            // Asegurar que facturas nuevas NUNCA carguen un número residual del borrador
            delete inv.number;
          }
          const activeProductIds = new Set(products.map((p: any) => p.id));
          existingLines = (state.lines || []).filter((l: any) => activeProductIds.has(l.product_id));
          restoredFromLocal = true;
        } catch (err) {
          console.error("Error al restaurar borrador temporal de factura:", err);
        }
      }
    }
  }

  (window as any).__soProductsCache = products;

  const initialWhId = inv?.warehouse_id || (!inv && (soConfig.operational.default_warehouse_id || (warehouses.length === 1 ? warehouses[0].id : '')));
  let currentWhStock: any[] = [];
  if (initialWhId) {
    currentWhStock = await (window as any).API.getInventoryStock({ warehouseId: initialWhId }).catch(() => []);
  }
  (window as any).__soCurrentWhStock = currentWhStock;

  (window as any).soUpdateStockDisplay = async function(idx: number, productId: string) {
    const lineWhSel = document.getElementById(`sol-wh-${idx}`) as HTMLSelectElement;
    const whId = lineWhSel ? lineWhSel.value : ((document.getElementById('so-warehouse') as HTMLSelectElement)?.value || initialWhId);
    const qtyInput = document.getElementById(`sol-qty-${idx}`) as HTMLInputElement;
    const qtyRequested = parseFloat(qtyInput?.value || '0') || 0;

    const rowEl = document.getElementById(`so-row-${idx}`);
    let qtyBase = qtyRequested;
    if (rowEl) {
      const baseUnit = (rowEl.dataset.baseUnit || 'UND').toUpperCase();
      const largoCm = parseFloat(rowEl.dataset.largoCm || '0') || 0;
      const anchoCm = parseFloat(rowEl.dataset.anchoCm || '0') || 0;
      const undEmpaque = parseFloat(rowEl.dataset.undEmpaque || '0') || 0;
      const pesoBruto = parseFloat(rowEl.dataset.pesoBruto || '0') || 0;
      const hasConversions = rowEl.dataset.hasConversions === 'true';

      if (hasConversions) {
        const unitSelect = document.getElementById(`sol-unit-${idx}`) as HTMLSelectElement;
        const selectedUnit = unitSelect ? unitSelect.value : baseUnit;
        const convs = convertQtyToUnits(qtyRequested, selectedUnit, baseUnit, largoCm, anchoCm, undEmpaque, pesoBruto);
        qtyBase = convs.baseQty;
      }
    }

    const stockWhLabel = document.getElementById(`sol-stock-wh-lbl-${idx}`);
    const transitLabel = document.getElementById(`sol-transit-lbl-${idx}`);
    const stockContainer = document.getElementById(`sol-stock-container-${idx}`);
    
    if (!stockWhLabel || !transitLabel || !stockContainer) return;

    try {
      const [stocks, incoming] = await Promise.all([
        (window as any).API.getInventoryStock({ productId }),
        (window as any).API.getIncomingStockForProduct(productId).catch(() => [])
      ]);

      const currentWh = stocks.find((s: any) => s.warehouse_id === whId);
      const qtyAvailable = currentWh ? Number(currentWh.qty_on_hand || 0) : 0;
      
      const whName = warehouses.find((w: any) => w.id === whId)?.name || 'Sin bodega';
      if (whId) {
        stockWhLabel.innerHTML = `<i class="fas fa-warehouse mr-0.5"></i> ${whName}: <strong>${(window as any).fmtN(qtyAvailable)}</strong> disp.`;
        if (qtyBase > qtyAvailable + 0.0001) {
          stockWhLabel.style.cssText = 'color:#DC2626; background:#FEF2F2; border: 1px solid #FCA5A5; font-weight:700';
        } else {
          stockWhLabel.style.cssText = 'color:#059669; background:#ECFDF5; border: 1px solid #A7F3D0';
        }
      } else {
        const totalStock = stocks.reduce((sum: number, s: any) => sum + Number(s.qty_on_hand || 0), 0);
        stockWhLabel.innerHTML = `<i class="fas fa-warehouse mr-0.5"></i> Disp. Total: <strong>${(window as any).fmtN(totalStock)}</strong>`;
        stockWhLabel.style.cssText = 'color:#4B5563; background:#F3F4F6; border: 1px solid #E5E7EB';
      }

      const transitQty = incoming.reduce((sum: number, item: any) => sum + Number(item.qty_available ?? item.qty ?? 0), 0);
      if (transitQty > 0) {
        transitLabel.innerHTML = `<i class="fas fa-truck-ramp-box mr-0.5"></i> Tránsito: <strong>${(window as any).fmtN(transitQty)}</strong>`;
        transitLabel.style.cssText = 'color:#0284C7; background:#E0F2FE; border: 1px solid #BAE6FD';
        transitLabel.classList.remove('hidden');
      } else {
        transitLabel.classList.add('hidden');
      }
      
      stockContainer.classList.remove('hidden');
    } catch (err) {
      console.warn('Error fetching stock for line:', err);
    }
  };

  (window as any).soLineWarehouseChanged = function(idx: number) {
    const sel = document.getElementById(`sol-wh-${idx}`) as HTMLSelectElement;
    if (sel) sel.dataset.manualOverride = 'true';
    const prodId = (document.getElementById(`sol-prod-id-${idx}`) as HTMLInputElement)?.value;
    if (prodId && (window as any).soUpdateStockDisplay) {
      (window as any).soUpdateStockDisplay(idx, prodId);
    }
    window.soRecalcLine(idx);
    if (typeof (window as any).soSaveTempState === 'function') {
      (window as any).soSaveTempState();
    }
  };

  (window as any).soApplyHeaderWarehouseToAllLines = function() {
    const whSelect = document.getElementById('so-warehouse') as HTMLSelectElement;
    const whId = whSelect?.value || '';
    if (!whId) {
      (window as any).showToast('Selecciona primero una bodega en el encabezado.', 'warning');
      return;
    }
    const rows = document.querySelectorAll('#so-lines-body tr');
    let count = 0;
    rows.forEach((row: any) => {
      const idx = row.id.split('-').pop();
      const lineWhSel = document.getElementById(`sol-wh-${idx}`) as HTMLSelectElement;
      if (lineWhSel) {
        lineWhSel.value = whId;
        lineWhSel.dataset.manualOverride = 'true';
        count++;
        const prodId = (document.getElementById(`sol-prod-id-${idx}`) as HTMLInputElement)?.value;
        if (prodId && (window as any).soUpdateStockDisplay) {
          (window as any).soUpdateStockDisplay(idx, prodId);
        }
      }
    });
    const whName = warehouses.find((w: any) => w.id === whId)?.name || 'la bodega seleccionada';
    (window as any).showToast(`Bodega "${whName}" aplicada a ${count} línea(s).`, 'info');
    window.soRecalcLine(0);
    if (typeof (window as any).soSaveTempState === 'function') {
      (window as any).soSaveTempState();
    }
  };

  const whSelect = document.getElementById('so-warehouse') as HTMLSelectElement;
  if (whSelect) {
    const handleWhChange = async () => {
      const newWhId = whSelect.value;
      currentWhStock = newWhId ? await (window as any).API.getInventoryStock({ warehouseId: newWhId }).catch(() => []) : [];
      (window as any).__soCurrentWhStock = currentWhStock;
      const rows = document.querySelectorAll('#so-lines-body tr');
      rows.forEach((row: any) => {
        const idx = row.id.split('-').pop();
        const lineWhSel = document.getElementById(`sol-wh-${idx}`) as HTMLSelectElement;
        if (lineWhSel && (!isMultiWhEnabled || !lineWhSel.dataset.manualOverride) && newWhId) {
          lineWhSel.value = newWhId;
        }
        const prodId = (document.getElementById(`sol-prod-id-${idx}`) as HTMLInputElement)?.value;
        if (prodId && (window as any).soUpdateStockDisplay) {
          (window as any).soUpdateStockDisplay(idx, prodId);
        }
      });
    };
    whSelect.addEventListener('change', handleWhChange);
  }

  let lineCounter = 0;
  const billDate = inv?.date || (window as any).todayStr();
  const initialDays = inv?.credit_days !== undefined
    ? Number(inv.credit_days)
    : (inv?.date && inv?.due_date)
      ? Math.max(0, Math.round((new Date(inv.due_date + 'T12:00:00').getTime() - new Date(inv.date + 'T12:00:00').getTime()) / 86400000))
      : (soConfig.operational.default_due_days || 0);
  const defaultDueDate = inv?.due_date || (window as any).addDaysToDateStr(billDate, initialDays);

  let allowedTxTypes = txTypes.filter((t: any) => {
    const prefix = String(t.prefix || '').toUpperCase();
    const code = String(t.code || '').toUpperCase();
    const name = String(t.name || '').toLowerCase();
    return prefix === 'FV' || code === 'FV' || prefix === 'RM' || prefix === 'REM' || code === 'RM' || code === 'REM' || name.includes('factura') || name.includes('remision') || name.includes('remisión');
  });
  if (noteConfig) {
    const searchType = String(noteConfig.type || '').trim().toUpperCase(); // 'NC' or 'ND'
    allowedTxTypes = txTypes.filter((t: any) => {
      const code = String(t.code || '').trim().toUpperCase();
      const prefix = String(t.prefix || '').trim().toUpperCase();
      const name = String(t.name || '').toLowerCase();
      // EXCLUIR explícitamente notas crédito de compras / proveedor (ej. NCFC, NDFC)
      if (name.includes('proveedor') || prefix.includes('FC') || code.includes('FC')) return false;
      const fallbackName = searchType === 'NC' ? 'crédito' : 'débito';
      return code === searchType || prefix === searchType || name.includes(fallbackName);
    });

    if (allowedTxTypes.length) {
      if (!inv) inv = {};
      // If we have a resolution passed, try to map it to its transaction type
      if (noteConfig.resolutionId && dianResolutions) {
        const selectedRes = dianResolutions.find((r: any) => r.id === noteConfig.resolutionId);
        if (selectedRes && selectedRes.prefix) {
          const matchedTxType = allowedTxTypes.find((t: any) => String(t.prefix || '').toUpperCase() === String(selectedRes.prefix).toUpperCase());
          if (matchedTxType) {
            inv.tx_type_id = matchedTxType.id;
          }
        }
      }
      if (!inv.tx_type_id) {
        inv.tx_type_id = allowedTxTypes[0].id;
      }
    } else {
      (window as any).showToast(`Advertencia: No se encontró ningún tipo de comprobante para ${noteConfig.type} en la base de datos.`, 'warning');
    }
  }

  const txTypeOptions = (allowedTxTypes.length ? allowedTxTypes : txTypes)
    .map((t: any) => `<option value="${(window as any).esc(t.id)}"${(inv?.tx_type_id === t.id || (!inv && !noteConfig && t.prefix === 'FV')) ? ' selected' : ''}>${(window as any).esc(t.prefix)} — ${(window as any).esc(t.name)}</option>`)
    .join('');

  const withholdingRules = (soConfig?.accounting?.withholding_rules || [])
    .filter((r: any) => String(r.account_code || '').trim() && Number(r.rate || 0) > 0);
  
  (window as any).__soRetRulesCache = withholdingRules;
  (window as any).__soRetMode = inv?.ret_mode || (inv?.ret_total > 0 && !(inv?.ret_rule_renta_id || inv?.ret_rule_ica_id || inv?.ret_rule_iva_id) ? 'line' : 'header'); // Inicializa modo retención

  const retRuleLabel = (r: any) => `${r.concept} ${r.rate}% (${r.base_type}${Number(r.min_base || 0) > 0 ? `, >= ${(window as any).fmt(r.min_base || 0)}` : ''})`;
  const retRuleOptions = (rules = withholdingRules, selectedId = '') => `<option value="">— Sin retención —</option>${rules.map(r => `<option value="${(window as any).esc(r.id)}"${r.id === selectedId ? ' selected' : ''}>${(window as any).esc(retRuleLabel(r))}</option>`).join('')}`;
  
  const normRetText = (v: any) => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const retKindOfRule = (rule: any) => {
    const hay = normRetText(`${rule?.concept || ''} ${rule?.account_code || ''}`);
    if (hay.includes('ica')) return 'ica';
    if (hay.includes('iva')) return 'iva';
    return 'renta';
  };

  const retRulesRenta = withholdingRules.filter(r => retKindOfRule(r) === 'renta');
  const retRulesIca = withholdingRules.filter(r => retKindOfRule(r) === 'ica');
  const retRulesIva = withholdingRules.filter(r => retKindOfRule(r) === 'iva');

  const retRuleOptionsRenta = (sel = '') => retRuleOptions(retRulesRenta, sel);
  const retRuleOptionsIca = (sel = '') => retRuleOptions(retRulesIca, sel);
  const retRuleOptionsIva = (sel = '') => retRuleOptions(retRulesIva, sel);

  const formHtml = `
    <div class="space-y-4 text-sm" style="color:#374151">

      ${restoredFromLocal ? `
      <div class="rounded-xl px-4 py-2.5 flex items-center justify-between text-xs" style="background:#FFFBEB;border:1px solid #FCD34D;color:#92400E">
        <div class="flex items-center gap-2">
          <i class="fas fa-clock-rotate-left text-amber-600 text-sm"></i>
          <span>Se restauraron automáticamente los datos de un borrador no guardado en este equipo.</span>
        </div>
        <button type="button" id="btn-banner-reset-so" class="font-bold underline hover:text-amber-950 cursor-pointer">
          <i class="fas fa-eraser mr-1"></i> Descartar y Limpiar
        </button>
      </div>` : ''}

      <!-- ══ HEADER COMPACTO ══ -->
      ${noteConfig ? `
      <div class="rounded-xl p-3 mb-2 flex flex-col md:flex-row md:items-center gap-3 justify-between" style="background:#FEF2F2;border:1px solid #FECACA">
        <div class="flex items-center gap-3 flex-1">
          <i class="fas fa-file-invoice-dollar text-2xl" style="color:#991B1B"></i>
          <div class="flex-1">
            <label class="so-hdr-label" style="color:#991B1B">Concepto de Corrección DIAN para ${noteConfig.type} <span style="color:#EF4444">*</span></label>
            <select id="so-dian-concept" class="form-input so-compact-inp w-full" style="border-color:#FCA5A5; max-width:400px">
              <option value="">-- Selecciona el motivo de ajuste --</option>
              <option value="1"${(inv?.dian_concept === '1' || (!inv?.dian_concept && (soConfig?.refund_policy?.default_dian_concept || '1') === '1')) ? ' selected' : ''}>1 - Devolución de parte de los bienes</option>
              <option value="2"${(inv?.dian_concept === '2' || (!inv?.dian_concept && soConfig?.refund_policy?.default_dian_concept === '2')) ? ' selected' : ''}>2 - Anulación de factura electrónica</option>
              <option value="3"${(inv?.dian_concept === '3' || (!inv?.dian_concept && soConfig?.refund_policy?.default_dian_concept === '3')) ? ' selected' : ''}>3 - Rebaja total aplicada</option>
              <option value="4"${(inv?.dian_concept === '4' || (!inv?.dian_concept && soConfig?.refund_policy?.default_dian_concept === '4')) ? ' selected' : ''}>4 - Descuento total aplicado</option>
              <option value="5"${(inv?.dian_concept === '5' || (!inv?.dian_concept && soConfig?.refund_policy?.default_dian_concept === '5')) ? ' selected' : ''}>5 - Rescisión: nulidad por falta de requisitos / Otros</option>
              <option value="6"${(inv?.dian_concept === '6' || (!inv?.dian_concept && soConfig?.refund_policy?.default_dian_concept === '6')) ? ' selected' : ''}>6 - Otros (Especificar en descripción)</option>
            </select>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <label class="flex items-center gap-1.5 text-xs font-bold text-amber-900 cursor-pointer select-none bg-amber-100/90 hover:bg-amber-200/80 px-3 py-1.5 rounded-lg border border-amber-300 transition-colors" title="Al marcar, todas las líneas se considerarán pérdida/gasto y NO reingresarán a bodega. Prevalece sobre los parámetros de bodega.">
            <input type="checkbox" id="so-loss-all-chk" class="w-4 h-4 accent-amber-700 rounded cursor-pointer" ${inv?.is_loss ? 'checked' : ''} onchange="window.soToggleAllLoss(this.checked)">
            <span>¿Pérdida / Daño? (Gasto sin reingreso)</span>
          </label>
          <label class="flex items-center gap-2 text-xs font-bold text-red-900 cursor-pointer select-none bg-red-100/80 hover:bg-red-200/80 px-3 py-1.5 rounded-lg border border-red-300 transition-colors">
            <input type="checkbox" id="so-dian-sin-ref" class="w-4 h-4 accent-red-600 rounded cursor-pointer" onchange="window.soToggleSinRef ? window.soToggleSinRef(this.checked) : null">
            <span>Nota SIN Referencia a Factura</span>
          </label>
        </div>
        ${noteConfig?.type === 'NC' ? `
        <div class="w-full mt-2 pt-2 border-t border-red-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-purple-900">
          <div class="flex items-center gap-2">
            <i class="fas fa-scale-balanced text-purple-700 text-sm"></i>
            <span><strong>Reversión Tributaria Proporcional (Art. 1.2.4.16 DUT 1625/2016):</strong> Las retenciones aplicadas en la factura original se reversarán en proporción directa a las unidades/montos devueltos sin exigir base mínima.</span>
          </div>
          <span class="inline-flex items-center gap-1 bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-purple-300 whitespace-nowrap self-start sm:self-auto">
            <i class="fas fa-check text-purple-600"></i> Exento de base mínima
          </span>
        </div>` : ''}
      </div>` : ''}
      <div id="so-lagging-consecutivo-banner" class="hidden rounded-xl p-3 border border-amber-300 bg-amber-50 text-amber-950 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"></div>
      <div class="rounded-xl p-3" style="background:#F9FAFB;border:1px solid #E5E7EB">
        <!-- Fila 1: Cliente + Fecha + Plazo + Vence + Comprobante + Consecutivo -->
        <div class="grid gap-2 mb-2" style="grid-template-columns:2fr 125px 95px 125px 160px 140px">
          <!-- Cliente con botón integrado -->
          <div>
            <label class="so-hdr-label">Cliente / Adquirente <span style="color:#EF4444">*</span></label>
            <div id="so-supplier-search-wrap" class="relative flex gap-1 items-center">
              <input id="so-supplier-search" class="form-input so-compact-inp flex-1" autocomplete="off" placeholder="NIT o nombre del cliente...">
              <button type="button" class="btn btn-outline so-icon-btn" onclick="window.soQuickAddCustomer()" title="Nuevo Cliente">
                <i class="fas fa-user-plus" style="font-size:11px;color:#4B5563"></i>
              </button>
              <input id="so-invoice-id" type="hidden" value="${(window as any).esc(inv?.id || invoiceId || '')}">
              <input id="so-invoice-number" type="hidden" value="${(window as any).esc(inv?.number || '')}">
              <input id="so-supplier" type="hidden" value="${(window as any).esc(inv?.customer_id || '')}">
              <input id="so-sales-order-id" type="hidden" value="${(window as any).esc(inv?.sales_order_id || '')}">
              <input id="so-crm-deal-id" type="hidden" value="${preloadedDealId || ''}">
              <div id="so-supplier-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:40"></div>
            </div>
            <div id="so-branch-wrap" style="display:none;margin-top:4px;">
              <div class="flex items-center gap-1">
                <label class="so-hdr-label" style="color:#2563EB;margin:0;font-size:10px;white-space:nowrap;"><i class="fas fa-store mr-1"></i>Sede:</label>
                <select id="so-customer-branch" class="form-input so-compact-inp flex-1 text-xs" onchange="window.soOnBranchChange()" style="border-color:#93C5FD;background:#EFF6FF;height:24px;padding:2px 6px;">
                  <option value="">— Sede Principal —</option>
                </select>
              </div>
            </div>
          </div>
          <!-- Fecha Emisión -->
          <div>
            <label class="so-hdr-label">Fecha <span style="color:#EF4444">*</span></label>
            <input id="so-date" type="date" class="form-input so-compact-inp" value="${(window as any).esc(billDate)}" onchange="window.soSuggestDueDate()">
          </div>
          <!-- Plazo (días) -->
          <div>
            <label class="so-hdr-label">Plazo (días)</label>
            <input id="so-credit-days" type="number" min="0" step="1" class="form-input so-compact-inp font-semibold text-center" value="${initialDays}" placeholder="0" oninput="window.soSuggestDueDate()" onchange="window.soSuggestDueDate()">
          </div>
          <!-- Vencimiento (no editable) -->
          <div>
            <label class="so-hdr-label">Vencimiento</label>
            <input id="so-due-date" type="date" class="form-input so-compact-inp" value="${(window as any).esc(defaultDueDate || '')}" readonly style="background-color:#F3F4F6;color:#374151;cursor:not-allowed" title="Fecha de vencimiento calculada automáticamente según la fecha y el plazo en días (no editable)">
          </div>
          <!-- Comprobante -->
          <div>
            <label class="so-hdr-label">Comprobante <span style="color:#EF4444">*</span></label>
            <select id="so-tx-type" class="form-input so-compact-inp" onchange="window.soUpdateConsecutivoPreview(); window.soUpdateNcLossVisibility();">
              <option value="">— Seleccionar —</option>
              ${txTypeOptions}
            </select>
          </div>
          <!-- Consecutivo -->
          <div>
            <label class="so-hdr-label">Consecutivo</label>
            <input id="so-consecutivo-display" class="form-input so-compact-inp font-mono font-semibold" style="background-color:#F3F4F6;color:#374151;cursor:not-allowed" value="${(window as any).esc(inv?.number || '')}" disabled title="Consecutivo estimado según la resolución DIAN vigente para el comprobante seleccionado">
          </div>
        </div>
        <!-- Fila 2: Pago + Bodega + Vendedor + Referencias -->
        <div class="grid gap-2" style="grid-template-columns:110px 165px 130px 130px 140px 140px 140px auto">
          <!-- Forma de Pago -->
          <div>
            <label class="so-hdr-label">Forma de Pago <span style="color:#EF4444">*</span></label>
            <select id="so-payment-form" class="form-input so-compact-inp" onchange="window.soOnPaymentFormChange()">
              <option value="1"${(inv?.payment_form === '1' || (!inv?.payment_form && inv?.payment_method !== 'CREDITO')) ? ' selected' : ''}>1 - Contado</option>
              <option value="2"${(inv?.payment_form === '2' || (!inv?.payment_form && inv?.payment_method === 'CREDITO')) ? ' selected' : ''}>2 - Crédito Comercial</option>
            </select>
            <div id="so-payment-form-hint" style="display:none;font-size:9px;color:#B45309;margin-top:2px"><i class="fas fa-circle-info"></i> Cliente sin crédito asignado</div>
          </div>
          <!-- Método de Pago DIAN -->
          <div>
            <label class="so-hdr-label">Medio de Pago (DIAN) <span style="color:#EF4444">*</span></label>
            <select id="so-payment-dian-code" class="form-input so-compact-inp" onchange="window.soOnPaymentDianCodeChange()">
              <option value="10"${(inv?.payment_dian_code === '10' || (!inv?.payment_dian_code && inv?.payment_method === 'EFECTIVO')) ? ' selected' : ''}>10 - Efectivo</option>
              <option value="20"${inv?.payment_dian_code === '20' ? ' selected' : ''}>20 - Cheque</option>
              <option value="42"${inv?.payment_dian_code === '42' ? ' selected' : ''}>42 - Consignación bancaria</option>
              <option value="47"${(inv?.payment_dian_code === '47' || (!inv?.payment_dian_code && inv?.payment_method === 'TRANSFERENCIA')) ? ' selected' : ''}>47 - Transferencia</option>
              <option value="48"${inv?.payment_dian_code === '48' ? ' selected' : ''}>48 - Tarjeta de crédito</option>
              <option value="49"${inv?.payment_dian_code === '49' ? ' selected' : ''}>49 - Tarjeta débito</option>
              <option value="ZZZ"${inv?.payment_dian_code === 'ZZZ' ? ' selected' : ''}>ZZZ - Otro medio de pago</option>
            </select>
            <div id="so-bank-account-wrap" style="margin-top:4px; display:${(inv?.payment_dian_code === '47' || (!inv?.payment_dian_code && inv?.payment_method === 'TRANSFERENCIA')) ? 'block' : 'none'}">
              <select id="so-bank-account" class="form-input so-compact-inp text-xs">
                <option value="">— Seleccionar Banco —</option>
                ${bankAccounts.map(b => `<option value="${(window as any).esc(b.id)}"${inv?.bank_account_id === b.id ? ' selected' : ''}>${(window as any).esc(b.bank)} — ${(window as any).esc(b.number)}</option>`).join('')}
              </select>
            </div>
          </div>
          <!-- Bodega -->
          <div>
            <div class="flex items-center justify-between">
              <label class="so-hdr-label">Bodega ${isMultiWhEnabled ? '<span style="font-size:10px;color:#7C3AED;font-weight:700">(Predeterminada)</span>' : ''}</label>
              ${isMultiWhEnabled ? `<button type="button" class="text-[10px] text-blue-600 hover:underline font-semibold cursor-pointer" onclick="window.soApplyHeaderWarehouseToAllLines()" title="Asignar esta bodega a todas las líneas actuales">Aplicar a todas</button>` : ''}
            </div>
            <select id="so-warehouse" class="form-input so-compact-inp" onchange="window.soRecalcLine(0)">
              <option value="">${isMultiWhEnabled ? '— Sin bodega predeterminada —' : '— Seleccionar Bodega —'}</option>
              ${warehouses.map(w => `<option value="${(window as any).esc(w.id)}"${(inv?.warehouse_id === w.id || (!inv && (soConfig.operational.default_warehouse_id === w.id || warehouses.length === 1))) ? ' selected' : ''}>${(window as any).esc(w.name)}</option>`).join('')}
            </select>
          </div>
          <!-- Vendedor -->
          <div>
            <label class="so-hdr-label">Vendedor</label>
            <select id="so-seller" class="form-input so-compact-inp">
              <option value="">— Sin vendedor —</option>
              ${sellers.map(s => `<option value="${(window as any).esc(s.id)}"${inv?.seller_id === s.id ? ' selected' : ''}>${(window as any).esc(s.name)}</option>`).join('')}
            </select>
          </div>
          <!-- Orden de Compra + botón cargar pedido -->
          <div>
            <label class="so-hdr-label">Orden de Compra</label>
            <div class="flex gap-1 items-center">
              <input id="so-po-number" class="form-input so-compact-inp flex-1" placeholder="N.º orden" value="${(window as any).esc(inv?.po_number || '')}">
              <button type="button" class="btn btn-outline so-icon-btn" onclick="window.soLoadPendingOrderModal()" title="Cargar Pedido" style="color:#7C3AED">
                <i class="fas fa-file-import" style="font-size:11px"></i>
              </button>
            </div>
          </div>
          <!-- N.º de Pedido (heredado, no editable) -->
          <div>
            <label class="so-hdr-label">N.º de Pedido</label>
            <input id="so-order-number-display" class="form-input so-compact-inp" style="background-color:#F3F4F6;color:#6B7280;cursor:not-allowed" value="${(window as any).esc(inv?._sales_order_number || inv?.expand?.sales_order_id?.number || '')}" placeholder="— Sin pedido —" disabled title="Heredado del pedido cargado, no editable">
          </div>
          <!-- N.º de Remisión -->
          <div>
            <label class="so-hdr-label">N.º de Remisión</label>
            <input id="so-remision-number" class="form-input so-compact-inp" placeholder="N.º de remisión" value="${(window as any).esc(inv?.remision_number || '')}">
          </div>
          <!-- Despacho Logístico & Facturación Electrónica (DIAN) -->
          <div class="flex items-center gap-3">
            <div>
              <label class="so-hdr-label" style="visibility:hidden">&nbsp;</label>
              <label class="inline-flex items-center gap-1.5 cursor-pointer select-none whitespace-nowrap so-compact-inp" style="font-size:11px;font-weight:700;color:#9A3412;height:30px" title="Al guardar o contabilizar, el sistema programará automáticamente la orden de transporte en el módulo de Logística y Despachos.">
                <input id="so-pending-delivery" type="checkbox" ${inv?.has_pending_delivery ? 'checked' : ''}>
                <i class="fas fa-truck text-orange-600"></i> Despacho en Ruta / Logística
              </label>
              <input type="hidden" id="so-delivery-id" value="${(window as any).esc(inv?.delivery_id || '')}">
            </div>
            ${soConfig.operational.dian_dependent_posting ? `
            <div>
              <label class="so-hdr-label" style="visibility:hidden">&nbsp;</label>
              <label class="inline-flex items-center gap-1.5 cursor-pointer select-none whitespace-nowrap so-compact-inp" style="font-size:11px;font-weight:700;color:#7C3AED;height:30px" title="Marcar si esta factura se enviará electrónicamente a la DIAN.">
                <input id="so-is-electronic" type="checkbox" ${(!inv || inv.is_electronic !== false) ? 'checked' : ''} onchange="window.soUpdateSaveButton()">
                Emitir Factura Electrónica
              </label>
            </div>
            ` : ''}
          </div>
        </div>

        <!-- Notas -->
        <div class="mt-2">
          <label class="so-hdr-label">Notas / Observaciones</label>
          <input id="so-notes" class="form-input so-compact-inp" placeholder="Observaciones, condiciones de entrega..." value="${(window as any).esc((inv?.notes || '').replace(/\[DIAN_SPECIAL_OP:.*?\]\s*/g, ''))}">
        </div>

        <!-- ══ PANEL OPERACIÓN DIAN ESPECIAL ══ -->
        <div class="mt-2 border rounded-xl p-3 transition-all" style="background:#F8FAFC; border-color:#CBD5E1">
          <div class="flex items-center justify-between cursor-pointer select-none" onclick="window.soToggleSpecialOpSec()">
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shadow-2xs">
                <i class="fas fa-file-shield"></i>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-slate-800">Tipo de Operación</span>
                <span id="so-special-op-badge" class="px-2 py-0.5 rounded-full text-3xs font-extrabold ${initialSpecialOp.type !== 'standard' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'} uppercase">
                  ${initialSpecialOp.type === 'health' ? 'Sector Salud' : (initialSpecialOp.type === 'export' ? 'Exportación' : (initialSpecialOp.type === 'mandate' ? 'Mandato' : (initialSpecialOp.type === 'contingency' ? 'Contingencia' : (initialSpecialOp.type === 'aiu' ? 'Servicios AIU' : 'Estándar'))))}
                </span>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-3xs text-slate-400">Estándar, AIU, Mandato, Salud, Exportación</span>
              <i id="so-special-op-chevron" class="fas ${initialSpecialOp.type !== 'standard' ? 'fa-chevron-up' : 'fa-chevron-down'} text-slate-400 text-xs transition-transform duration-200"></i>
            </div>
          </div>

          <div id="so-special-op-container" style="display:${initialSpecialOp.type !== 'standard' ? 'block' : 'none'};" class="mt-3 pt-3 border-t border-slate-200 space-y-3">
            <!-- Selector visual compacto por pills -->
            <input type="hidden" id="so-special-op-type" value="${(window as any).esc(initialSpecialOp.type || 'standard')}">
            <div class="flex flex-wrap items-center gap-1.5">
              ${[
                { id: 'standard', icon: 'fa-file-invoice', label: 'Estándar', tip: 'Venta comercial nacional estándar' },
                { id: 'aiu', icon: 'fa-percent', label: 'AIU', tip: 'Servicios AIU (IVA sobre utilidad / base gravable)' },
                { id: 'mandate', icon: 'fa-handshake', label: 'Mandato', tip: 'Facturación por cuenta de un tercero mandante' },
                { id: 'health', icon: 'fa-hospital', label: 'Salud', tip: 'Sector Salud (IPS / RIPS)' },
                { id: 'export', icon: 'fa-globe-americas', label: 'Exportación', tip: 'Venta al exterior en divisa e Incoterm' },
                { id: 'contingency', icon: 'fa-triangle-exclamation', label: 'Contingencia', tip: 'Legalización de talonario por contingencia' },
              ].map(op => {
                const active = (initialSpecialOp.type || 'standard') === op.id;
                return `<button type="button" data-op="${op.id}" title="${op.tip}" onclick="window.soSelectSpecialOp('${op.id}')" class="so-op-pill inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs ${active ? 'font-bold bg-blue-600 text-white shadow-xs' : 'font-semibold bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'} cursor-pointer transition-all"><i class="fas ${op.icon} text-[11px]"></i><span>${op.label}</span></button>`;
              }).join('')}
            </div>

            <!-- 1. CAMPOS SECTOR SALUD -->
            <div id="so-sec-health" class="p-3 bg-white rounded-lg border border-blue-200 space-y-2.5" style="display:${initialSpecialOp.type === 'health' ? 'block' : 'none'};">
              <div class="flex items-center gap-1.5 text-xs font-bold text-blue-800">
                <i class="fas fa-hospital text-blue-600"></i>
                <span>Información del Sector Salud (Resolución 000948 / Circular 008)</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                <div>
                  <label class="so-hdr-label">Cód. Habilitación Prestador (IPS)</label>
                  <input id="so-health-provider-code" class="form-input so-compact-inp text-xs font-mono" placeholder="Ej: 110010000101" value="${(window as any).esc(initialSpecialOp.providerCode || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">Tipo Operación Salud</label>
                  <select id="so-health-operation-type" class="form-input so-compact-inp text-xs">
                    <option value="SS-CUFE" ${initialSpecialOp.operationType === 'SS-CUFE' ? 'selected' : ''}>SS-CUFE (Con validación previa)</option>
                    <option value="SS-SinAporte" ${initialSpecialOp.operationType === 'SS-SinAporte' ? 'selected' : ''}>SS-SinAporte (Sin aporte usuario)</option>
                    <option value="SS-Recaudo" ${initialSpecialOp.operationType === 'SS-Recaudo' ? 'selected' : ''}>SS-Recaudo (Recaudo cuotas/copagos)</option>
                  </select>
                </div>
                <div>
                  <label class="so-hdr-label">Modalidad Contratación</label>
                  <select id="so-health-payment-modality" class="form-input so-compact-inp text-xs">
                    <option value="01" ${initialSpecialOp.paymentModalityId === '01' ? 'selected' : ''}>01 — Pago por evento</option>
                    <option value="02" ${initialSpecialOp.paymentModalityId === '02' ? 'selected' : ''}>02 — Pago por capitación</option>
                    <option value="03" ${initialSpecialOp.paymentModalityId === '03' ? 'selected' : ''}>03 — Pago por caso / conjunto</option>
                    <option value="04" ${initialSpecialOp.paymentModalityId === '04' ? 'selected' : ''}>04 — Pago global prospectivo</option>
                  </select>
                </div>
                <div>
                  <label class="so-hdr-label">Cobertura / Plan</label>
                  <select id="so-health-coverage" class="form-input so-compact-inp text-xs">
                    <option value="01" ${initialSpecialOp.coverageId === '01' ? 'selected' : ''}>01 — Plan beneficios salud (PBS)</option>
                    <option value="02" ${initialSpecialOp.coverageId === '02' ? 'selected' : ''}>02 — Plan complementario</option>
                    <option value="03" ${initialSpecialOp.coverageId === '03' ? 'selected' : ''}>03 — Medicina prepagada</option>
                    <option value="04" ${initialSpecialOp.coverageId === '04' ? 'selected' : ''}>04 — Póliza de salud</option>
                    <option value="05" ${initialSpecialOp.coverageId === '05' ? 'selected' : ''}>05 — Cobertura ARL</option>
                    <option value="06" ${initialSpecialOp.coverageId === '06' ? 'selected' : ''}>06 — Cobertura SOAT</option>
                    <option value="07" ${initialSpecialOp.coverageId === '07' ? 'selected' : ''}>07 — Particular</option>
                  </select>
                </div>
                <div>
                  <label class="so-hdr-label">Inicio Periodo Atención</label>
                  <input type="date" id="so-health-start-date" class="form-input so-compact-inp text-xs" value="${(window as any).esc(initialSpecialOp.startDate || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">Fin Periodo Atención</label>
                  <input type="date" id="so-health-end-date" class="form-input so-compact-inp text-xs" value="${(window as any).esc(initialSpecialOp.endDate || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">Num. Autorización / MIPRES</label>
                  <input id="so-health-auth-number" class="form-input so-compact-inp text-xs font-mono" placeholder="Autorización EPS o MIPRES" value="${(window as any).esc(initialSpecialOp.authNumber || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">Copago / Cuota Moderadora ($)</label>
                  <input type="number" id="so-health-copay" class="form-input so-compact-inp text-xs" min="0" step="0.01" placeholder="0.00" value="${initialSpecialOp.copayment || ''}">
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <label class="so-hdr-label">Doc. Paciente / Usuario</label>
                  <div class="flex gap-1">
                    <select id="so-health-patient-doctype" class="form-input so-compact-inp text-xs w-20">
                      <option value="3" ${initialSpecialOp.patientDocTypeId === '3' ? 'selected' : ''}>CC</option>
                      <option value="2" ${initialSpecialOp.patientDocTypeId === '2' ? 'selected' : ''}>TI</option>
                      <option value="1" ${initialSpecialOp.patientDocTypeId === '1' ? 'selected' : ''}>RC</option>
                      <option value="4" ${initialSpecialOp.patientDocTypeId === '4' ? 'selected' : ''}>CE</option>
                      <option value="5" ${initialSpecialOp.patientDocTypeId === '5' ? 'selected' : ''}>PAS</option>
                      <option value="13" ${initialSpecialOp.patientDocTypeId === '13' ? 'selected' : ''}>MS</option>
                    </select>
                    <input id="so-health-patient-docnum" class="form-input so-compact-inp text-xs flex-1" placeholder="Num identificación" value="${(window as any).esc(initialSpecialOp.patientDocNum || '')}">
                  </div>
                </div>
                <div>
                  <label class="so-hdr-label">Primer Nombre Paciente</label>
                  <input id="so-health-patient-name" class="form-input so-compact-inp text-xs" placeholder="Nombre paciente" value="${(window as any).esc(initialSpecialOp.patientFirstName || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">Primer Apellido Paciente</label>
                  <input id="so-health-patient-lastname" class="form-input so-compact-inp text-xs" placeholder="Apellido paciente" value="${(window as any).esc(initialSpecialOp.patientLastName || '')}">
                </div>
              </div>
            </div>

            <!-- 2. CAMPOS EXPORTACIÓN -->
            <div id="so-sec-export" class="p-3 bg-white rounded-lg border border-emerald-200 space-y-2.5" style="display:${initialSpecialOp.type === 'export' ? 'block' : 'none'};">
              <div class="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                <i class="fas fa-globe-americas text-emerald-600"></i>
                <span>Información de Exportación (Venta en Divisa Extranjera — Tipo 8)</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                <div>
                  <label class="so-hdr-label">Divisa de Negociación</label>
                  <select id="so-export-currency" class="form-input so-compact-inp text-xs font-bold">
                    <option value="169" ${initialSpecialOp.currencyId === '169' ? 'selected' : ''}>USD — Dólar Estadounidense</option>
                    <option value="75" ${initialSpecialOp.currencyId === '75' ? 'selected' : ''}>EUR — Euro</option>
                    <option value="79" ${initialSpecialOp.currencyId === '79' ? 'selected' : ''}>GBP — Libra Esterlina</option>
                    <option value="43" ${initialSpecialOp.currencyId === '43' ? 'selected' : ''}>CAD — Dólar Canadiense</option>
                  </select>
                </div>
                <div>
                  <label class="so-hdr-label">Tasa de Cambio (TRM del Día)</label>
                  <input type="number" id="so-export-trm" class="form-input so-compact-inp text-xs font-mono font-bold" step="0.01" placeholder="Ej: 4150.00" value="${initialSpecialOp.trm || ''}">
                </div>
                <div>
                  <label class="so-hdr-label">Término de Entrega (Incoterm)</label>
                  <select id="so-export-incoterm" class="form-input so-compact-inp text-xs font-semibold">
                    <option value="FOB" ${initialSpecialOp.incoterm === 'FOB' ? 'selected' : ''}>FOB — Free On Board</option>
                    <option value="CIF" ${initialSpecialOp.incoterm === 'CIF' ? 'selected' : ''}>CIF — Cost, Insurance & Freight</option>
                    <option value="EXW" ${initialSpecialOp.incoterm === 'EXW' ? 'selected' : ''}>EXW — Ex Works</option>
                    <option value="FCA" ${initialSpecialOp.incoterm === 'FCA' ? 'selected' : ''}>FCA — Free Carrier</option>
                    <option value="CPT" ${initialSpecialOp.incoterm === 'CPT' ? 'selected' : ''}>CPT — Carriage Paid To</option>
                    <option value="CIP" ${initialSpecialOp.incoterm === 'CIP' ? 'selected' : ''}>CIP — Carriage & Insurance Paid</option>
                    <option value="DAP" ${initialSpecialOp.incoterm === 'DAP' ? 'selected' : ''}>DAP — Delivered at Place</option>
                    <option value="DDP" ${initialSpecialOp.incoterm === 'DDP' ? 'selected' : ''}>DDP — Delivered Duty Paid</option>
                    <option value="CFR" ${initialSpecialOp.incoterm === 'CFR' ? 'selected' : ''}>CFR — Cost and Freight</option>
                  </select>
                </div>
                <div>
                  <label class="so-hdr-label">País de Destino (Cliente)</label>
                  <select id="so-export-country" class="form-input so-compact-inp text-xs">
                    <option value="239" ${initialSpecialOp.countryId === '239' ? 'selected' : ''}>Estados Unidos (USA)</option>
                    <option value="73" ${initialSpecialOp.countryId === '73' ? 'selected' : ''}>España (ESP)</option>
                    <option value="142" ${initialSpecialOp.countryId === '142' ? 'selected' : ''}>México (MEX)</option>
                    <option value="63" ${initialSpecialOp.countryId === '63' ? 'selected' : ''}>Ecuador (ECU)</option>
                    <option value="169" ${initialSpecialOp.countryId === '169' ? 'selected' : ''}>Panamá (PAN)</option>
                    <option value="49" ${initialSpecialOp.countryId === '49' ? 'selected' : ''}>Chile (CHL)</option>
                    <option value="171" ${initialSpecialOp.countryId === '171' ? 'selected' : ''}>Perú (PER)</option>
                  </select>
                </div>
              </div>
              <p class="text-3xs text-emerald-700 italic">En Matías API se transmitirá como tipo documento 8 (Factura de Exportación) con conversión y sellado en divisa internacional.</p>
            </div>

            <!-- 3. CAMPOS MANDATO -->
            <div id="so-sec-mandate" class="p-3 bg-white rounded-lg border border-purple-200 space-y-2.5" style="display:${initialSpecialOp.type === 'mandate' ? 'block' : 'none'};">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-1.5 text-xs font-bold text-purple-800">
                  <i class="fas fa-handshake text-purple-600"></i>
                  <span>Mandato</span>
                  <span class="text-slate-400 cursor-help" title="Operación por cuenta de un tercero mandante (Art. 1.6.1.4.9 Dto. 1625/2016). Puedes diferenciar por línea si el ingreso es del Mandante o Propio."><i class="fas fa-circle-question"></i></span>
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-6 gap-2 text-xs">
                <div class="sm:col-span-2 relative">
                  <label class="so-hdr-label">Buscar Tercero Mandante</label>
                  <input id="so-mandate-search" class="form-input so-compact-inp text-xs" autocomplete="off" placeholder="Buscar por NIT o nombre...">
                  <div id="so-mandate-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:180px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:45"></div>
                </div>
                <div>
                  <label class="so-hdr-label">NIT Mandante <span class="text-red-500">*</span></label>
                  <input id="so-mandate-nit" class="form-input so-compact-inp text-xs font-mono" placeholder="NIT sin DV" oninput="window.soOnMandateNitInput()" value="${(window as any).esc(initialSpecialOp.mandanteNit || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">DV (Auto)</label>
                  <input id="so-mandate-dv" class="form-input so-compact-inp text-xs font-mono text-center font-bold bg-slate-50" placeholder="0" maxlength="1" value="${(window as any).esc(initialSpecialOp.mandanteDv || '')}">
                </div>
                <div class="sm:col-span-2">
                  <label class="so-hdr-label">Razón Social Mandante</label>
                  <input id="so-mandate-name" class="form-input so-compact-inp text-xs" placeholder="Nombre o Razón Social" value="${(window as any).esc(initialSpecialOp.mandanteName || '')}">
                </div>
                <div class="sm:col-span-2">
                  <label class="so-hdr-label">Ingreso por defecto</label>
                  <select id="so-mandate-income-code" class="form-input so-compact-inp text-xs">
                    <option value="1" ${(initialSpecialOp.incomeCode || '1') === '1' ? 'selected' : ''}>1 — Terceros (Mandante)</option>
                    <option value="0" ${initialSpecialOp.incomeCode === '0' ? 'selected' : ''}>0 — Propio (Mandatario)</option>
                  </select>
                </div>
                <div class="sm:col-span-2">
                  <label class="so-hdr-label">N.º Contrato Mandato</label>
                  <input id="so-mandate-contract-num" class="form-input so-compact-inp text-xs font-mono" placeholder="Opcional" value="${(window as any).esc(initialSpecialOp.contractNumber || '')}">
                </div>
                <div class="sm:col-span-2">
                  <label class="so-hdr-label">Fecha Contrato</label>
                  <input type="date" id="so-mandate-contract-date" class="form-input so-compact-inp text-xs" value="${(window as any).esc(initialSpecialOp.contractDate || '')}">
                </div>
              </div>
            </div>

            <!-- 5. CAMPOS AIU -->
            <div id="so-sec-aiu" class="p-3 bg-white rounded-lg border border-indigo-200 space-y-2.5" style="display:${initialSpecialOp.type === 'aiu' ? 'block' : 'none'};">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div class="flex items-center gap-1.5 text-xs font-bold text-indigo-800">
                  <i class="fas fa-percent text-indigo-600"></i>
                  <span>Servicios AIU</span>
                  <span class="text-slate-400 cursor-help" title="El IVA aplica únicamente sobre la Utilidad (Art. 462-1 E.T.). Puedes liquidar A, I y U automáticamente desde aquí sin usar el módulo de Construcción."><i class="fas fa-circle-question"></i></span>
                </div>
                <button type="button" class="btn btn-sm bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-1 rounded-lg cursor-pointer flex items-center gap-1.5" onclick="window.soCalculateAiuLines()">
                  <i class="fas fa-calculator"></i> Calcular y Agregar A.I.U.
                </button>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-6 gap-2 text-xs">
                <div class="sm:col-span-3">
                  <label class="so-hdr-label">Objeto del Contrato / Obra <span class="text-red-500">*</span></label>
                  <input id="so-aiu-contract" class="form-input so-compact-inp text-xs" placeholder="Ej: Mantenimiento locativo / Obra civil" value="${(window as any).esc(initialSpecialOp.contractObject || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">N.º Contrato</label>
                  <input id="so-aiu-contract-num" class="form-input so-compact-inp text-xs font-mono" placeholder="CTO-001" value="${(window as any).esc(initialSpecialOp.contractNumber || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">Fecha Contrato</label>
                  <input type="date" id="so-aiu-contract-date" class="form-input so-compact-inp text-xs" value="${(window as any).esc(initialSpecialOp.contractDate || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">Tipo de Obra / Servicio</label>
                  <input id="so-aiu-work-type" class="form-input so-compact-inp text-xs" placeholder="Obra / Aseo / Vigilancia" value="${(window as any).esc(initialSpecialOp.workType || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">% Admin (A)</label>
                  <input type="number" id="so-aiu-pct-a" class="form-input so-compact-inp text-xs font-mono text-right" min="0" step="0.1" value="${initialSpecialOp.pctA ?? 10}">
                </div>
                <div>
                  <label class="so-hdr-label">% Imprev. (I)</label>
                  <input type="number" id="so-aiu-pct-i" class="form-input so-compact-inp text-xs font-mono text-right" min="0" step="0.1" value="${initialSpecialOp.pctI ?? 5}">
                </div>
                <div>
                  <label class="so-hdr-label">% Utilidad (U)</label>
                  <input type="number" id="so-aiu-pct-u" class="form-input so-compact-inp text-xs font-mono text-right" min="0" step="0.1" value="${initialSpecialOp.pctU ?? 10}">
                </div>
                <div class="sm:col-span-3">
                  <label class="so-hdr-label">Costo Base / Ejecución ($) <span class="text-slate-400 font-normal">(si se deja en 0 toma los ítems actuales)</span></label>
                  <input type="number" id="so-aiu-base-cost" class="form-input so-compact-inp text-xs font-mono text-right" min="0" step="1" placeholder="0" value="${initialSpecialOp.baseCost || ''}">
                </div>
              </div>
            </div>

            <!-- 4. CAMPOS CONTINGENCIA -->
            <div id="so-sec-contingency" class="p-3 bg-white rounded-lg border border-amber-200 space-y-2.5" style="display:${initialSpecialOp.type === 'contingency' ? 'block' : 'none'};">
              <div class="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                <i class="fas fa-triangle-exclamation text-amber-600"></i>
                <span>Factura de Contingencia DIAN (Tipo 03)</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div>
                  <label class="so-hdr-label">Fecha/Hora Evento Contingencia</label>
                  <input type="datetime-local" id="so-contingency-date" class="form-input so-compact-inp text-xs" value="${(window as any).esc(initialSpecialOp.contingencyDate || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">Folio / Número Papel Talonario</label>
                  <input id="so-contingency-paper-num" class="form-input so-compact-inp text-xs font-mono" placeholder="Ej: CONT-045" value="${(window as any).esc(initialSpecialOp.paperNumber || '')}">
                </div>
                <div>
                  <label class="so-hdr-label">Causal de Contingencia</label>
                  <select id="so-contingency-reason" class="form-input so-compact-inp text-xs">
                    <option value="1" ${initialSpecialOp.reason === '1' ? 'selected' : ''}>1 — Falla tecnológica emisor</option>
                    <option value="2" ${initialSpecialOp.reason === '2' ? 'selected' : ''}>2 — Falla conectividad internet</option>
                    <option value="3" ${initialSpecialOp.reason === '3' ? 'selected' : ''}>3 — Indisponibilidad DIAN</option>
                  </select>
                </div>
              </div>
              <p class="text-3xs text-amber-700 italic">Se transmitirá con tipo documento 9 (Factura de Contingencia) legalizando la factura física previa ante la DIAN.</p>
            </div>
          </div>
        </div>

        <!-- Sección Pago Mixto en Venta -->
        <div id="so-pay-mixed-sec" class="p-3 rounded-xl border mt-2 space-y-3" style="background:#F9FAFB; border-color:#E5E7EB; display:${inv?.payment_method === 'MIXTO' ? 'block' : 'none'}">
          <p class="text-xs text-gray-500 font-bold mb-1">Distribución Pago Mixto (Total Factura: <span id="so-mixed-total-lbl">$ 0</span>):</p>
          <div class="grid grid-cols-3 gap-4">
            <div>
              <label class="text-xs font-semibold text-emerald-600 block mb-1">Efectivo</label>
              <input type="number" id="so-mixed-efectivo" class="form-input w-full text-xs py-1" min="0" value="${split.EFECTIVO || 0}" oninput="window.soMixedCalc()">
            </div>
            <div>
              <label class="text-xs font-semibold text-blue-600 block mb-1">Transferencia</label>
              <div class="flex gap-2">
                <input type="number" id="so-mixed-transferencia" class="form-input w-full text-xs py-1 flex-1" min="0" value="${split.TRANSFERENCIA || 0}" oninput="window.soMixedCalc()">
                <select id="so-mixed-bank-account" class="form-input w-full text-xs py-1 flex-1" style="display:${(split.TRANSFERENCIA || 0) > 0 ? 'block' : 'none'}">
                  <option value="">— Banco —</option>
                  ${bankAccounts.map(b => `<option value="${(window as any).esc(b.id)}"${inv?.bank_account_id === b.id ? ' selected' : ''}>${(window as any).esc(b.bank)} — ${(window as any).esc(b.number)}</option>`).join('')}
                </select>
              </div>
            </div>
            <div>
              <label class="text-xs font-semibold text-orange-600 block mb-1">Crédito</label>
              <input type="number" id="so-mixed-credito" class="form-input w-full text-xs py-1" min="0" value="${split.CREDITO || 0}" oninput="window.soMixedCalc()">
            </div>
          </div>
          <div class="flex justify-between items-center text-xs font-bold pt-2 border-t" style="border-color:#E5E7EB">
            <span>Asignado: <span id="so-mixed-assigned-val" class="text-emerald-600 font-extrabold">$ 0</span></span>
            <span id="so-mixed-status-row" class="text-red-500" style="display:none">Diferencia: <span id="so-mixed-status-val" class="font-extrabold">$ 0</span></span>
          </div>
        </div>
      </div>

      <!-- ══ BUSCADOR GLOBAL DE PRODUCTOS & CONSULTA DE INVENTARIO ══ -->
      <div class="flex items-center gap-2">
        <div class="relative flex-1">
          <i class="fas fa-search" style="position:absolute;left:13px;top:50%;transform:translateY(-50%);color:#9CA3AF;font-size:13px;pointer-events:none"></i>
          <input id="so-prod-search-global" class="form-input"
                 style="padding-left:38px;font-size:14px;border-color:#DCE6F8"
                 autocomplete="off"
                 placeholder="Buscar producto o servicio por nombre o código... (↑↓ para navegar · Enter o clic para agregar)">
          <div id="so-prod-results-global"
               style="display:none;position:absolute;left:0;right:0;top:calc(100% + 3px);max-height:300px;overflow:auto;background:#fff;border:1.5px solid #DCE6F8;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.14);z-index:50">
          </div>
        </div>
        <button type="button" class="btn btn-outline flex items-center gap-1.5 whitespace-nowrap shadow-xs" onclick="window.soShowActiveInventoryModal()" style="color:#7C3AED; border-color:#DDD6FE; background:#F5F3FF; height:42px; font-weight:700; font-size:12px; border-radius:10px" title="Consultar todo el inventario activo con existencias por bodega">
          <i class="fas fa-boxes-stacked text-purple-600"></i> Consultar Inventario
        </button>
      </div>

      <!-- ══ TABLA DE LÍNEAS ══ -->
      <div class="border rounded-xl overflow-hidden" style="border-color:#E5E7EB">
        <!-- Barra superior con toggle retención -->
        <div class="flex items-center justify-between px-4 py-2 flex-wrap gap-2" style="background:#F4F8FF;border-bottom:1px solid #E5E7EB">
          <span class="text-sm font-semibold" style="color:#0D2137"><i class="fas fa-boxes mr-1"></i> Artículos / Servicios <span id="so-items-counter" style="margin-left:6px;font-size:11px;font-weight:700;color:#7C3AED;background:#EDE9FE;border-radius:999px;padding:2px 9px">0 líneas · 0 unds</span></span>
          <div class="flex items-center gap-3">
            <div id="so-loss-bulk-wrap" class="items-center gap-2 cursor-pointer select-none" style="display:none;font-size:12px;font-weight:600;color:#991B1B" title="Marcar/desmarcar todos los productos como pérdida o gasto">
              <label class="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-900 px-2.5 py-1 rounded-lg border border-red-300 cursor-pointer">
                <input type="checkbox" id="so-loss-bulk-switch" class="w-4 h-4 accent-red-600 rounded cursor-pointer" onchange="window.soToggleAllLoss(this.checked)">
                <span>Dar de baja todas las líneas (Pérdida/Gasto)</span>
              </label>
            </div>
            <label class="flex items-center gap-2 cursor-pointer select-none" style="font-size:12px;font-weight:600;color:#374151" title="Modo de captura de retenciones">
              <span id="so-ret-mode-lbl-hdr" style="color:#7C3AED">Global</span>
              <div style="position:relative;display:inline-block;width:38px;height:20px">
                <input type="checkbox" id="so-ret-mode-switch" style="opacity:0;width:0;height:0;position:absolute" onchange="window.soSetRetMode(this.checked)">
                <span id="so-ret-mode-track" onclick="var sw=document.getElementById('so-ret-mode-switch');sw.checked=!sw.checked;window.soSetRetMode(sw.checked)" style="position:absolute;inset:0;background:#7C3AED;border-radius:10px;cursor:pointer;transition:background .2s"></span>
                <span id="so-ret-mode-knob" style="position:absolute;height:14px;width:14px;left:3px;top:3px;background:#fff;border-radius:50%;transition:transform .2s;pointer-events:none;box-shadow:0 1px 3px rgba(0,0,0,.25)"></span>
              </div>
              <span id="so-ret-mode-lbl-line" style="color:#9CA3AF">Por línea</span>
            </label>
          </div>
        </div>

        <!-- Tabla con scroll vertical -->
        <div style="overflow-x:auto;max-height:280px;overflow-y:auto">
          <table class="data-table so-lines-tbl" id="so-lines-table" style="min-width:960px">
            <thead style="position:sticky;top:0;z-index:10">
              <tr>
                <th style="min-width:200px;background:#F4F8FF;color:#374151">Código / Referencia — Producto</th>
                <th class="so-wh-col" style="width:140px;background:#F4F8FF;color:#374151;${isMultiWhEnabled ? '' : 'display:none'}">Bodega</th>
                <th class="text-right" style="width:110px;background:#F4F8FF;color:#374151">Cantidad</th>
                <th class="text-right" style="width:155px;background:#F4F8FF;color:#374151">P. Unitario</th>
                <th class="text-right" style="width:95px;background:#F4F8FF;color:#374151">IVA %</th>
                <th class="text-right" style="width:95px;background:#F4F8FF;color:#374151">Dscto %</th>
                <th class="so-ret-col" style="min-width:185px;background:#F4F8FF;color:#374151;display:none">Retención</th>
                <th class="so-ret-col text-right" style="width:105px;background:#F4F8FF;color:#374151;display:none">Vlr Ret.</th>
                <th class="so-loss-col text-center" style="width:140px;background:#FEF2F2;color:#991B1B;display:none" title="Si se marca, el producto devuelto se considera pérdida o daño y NO ingresa al inventario (se convierte en un gasto)">¿Pérdida / Gasto?</th>
                <th class="text-right" style="width:145px;background:#F4F8FF;color:#374151">Total línea</th>
                <th style="width:48px;background:#F4F8FF;color:#374151">Acción</th>
              </tr>
            </thead>
            <tbody id="so-lines-body"></tbody>
          </table>
        </div>

        <!-- ══ TOTALES EN GRID 3 COLUMNAS ══ -->
        <div class="border-t p-4" style="border-color:#E5E7EB;background:#F9FAFB">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">

            <!-- Col 1: Subtotal · IVA · Descuento -->
            <div class="space-y-2">
              <div class="flex justify-between gap-4">
                <span style="color:#6B7280">Subtotal:</span>
                <span id="so-total-sub" class="font-semibold" style="color:#0D2137">$ 0</span>
              </div>
              <div class="flex justify-between gap-4">
                <span style="color:#6B7280">IVA:</span>
                <span id="so-total-iva" class="font-semibold" style="color:#0D2137">$ 0</span>
              </div>
              <div class="flex justify-between gap-4" style="color:#EF4444">
                <span class="font-medium">Descuento líneas:</span>
                <span id="so-total-discount" class="font-semibold">-$ 0</span>
              </div>
            </div>

            <!-- Col 2: Retenciones -->
            <div id="so-hdr-ret-wrap" class="space-y-2">
              ${noteConfig?.type === 'NC' ? `
              <div class="flex items-center justify-between pb-1 mb-1 border-b border-purple-200">
                <span class="text-[11px] font-bold text-purple-900 flex items-center gap-1">
                  <i class="fas fa-arrow-rotate-left text-purple-600"></i> Reversión de Retenciones:
                </span>
                <span class="text-[10px] text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded font-semibold">Proporcional</span>
              </div>` : ''}
              <div class="flex items-center justify-between gap-2">
                <span style="color:#6B7280;white-space:nowrap;font-size:11px">ReteFuente (A favor):</span>
                <div class="flex items-center gap-1 flex-1 justify-end">
                  <select id="so-hdr-ret-rule-renta" class="form-input text-xs" style="min-width:115px;max-width:150px;height:26px;padding:2px 24px 2px 7px;font-size:11px" onchange="window.soRecalcLine(0)">
                    ${retRuleOptionsRenta(inv?.ret_rule_renta_id || '')}
                  </select>
                  <span id="so-total-ret-renta" class="font-semibold text-orange-600" style="min-width:68px;text-align:right">$ 0</span>
                </div>
              </div>
              <div class="flex items-center justify-between gap-2">
                <span style="color:#6B7280;white-space:nowrap;font-size:11px">ReteICA (A favor):</span>
                <div class="flex items-center gap-1 flex-1 justify-end">
                  <select id="so-hdr-ret-rule-ica" class="form-input text-xs" style="min-width:115px;max-width:150px;height:26px;padding:2px 24px 2px 7px;font-size:11px" onchange="window.soRecalcLine(0)">
                    ${retRuleOptionsIca(inv?.ret_rule_ica_id || '')}
                  </select>
                  <span id="so-total-ret-ica" class="font-semibold text-orange-600" style="min-width:68px;text-align:right">$ 0</span>
                </div>
              </div>
              <div class="flex items-center justify-between gap-2">
                <span style="color:#6B7280;white-space:nowrap;font-size:11px">ReteIVA (A favor):</span>
                <div class="flex items-center gap-1 flex-1 justify-end">
                  <select id="so-hdr-ret-rule-iva" class="form-input text-xs" style="min-width:115px;max-width:150px;height:26px;padding:2px 24px 2px 7px;font-size:11px" onchange="window.soRecalcLine(0)">
                    ${retRuleOptionsIva(inv?.ret_rule_iva_id || '')}
                  </select>
                  <span id="so-total-ret-iva" class="font-semibold text-orange-600" style="min-width:68px;text-align:right">$ 0</span>
                </div>
              </div>
              <div class="flex justify-between gap-4 text-orange-600 border-t pt-1" style="border-color:#FED7AA">
                <span class="font-semibold text-xs">${noteConfig?.type === 'NC' ? 'Total Retenciones Reversadas:' : 'Total Retenciones:'}</span>
                <span id="so-total-ret" class="font-bold">$ 0</span>
              </div>
            </div>

            <!-- Col 3: TOTAL NETO destacado -->
            <div class="flex flex-col justify-end">
              <div class="rounded-xl p-3 text-right" style="background:#F5F3FF;border:1.5px solid #DDD6FE">
                <p class="text-xs font-bold uppercase tracking-wide mb-1" style="color:#5B21B6">${noteConfig?.type === 'NC' ? 'Total Devolución / A Favor Cliente' : 'Total Neto (CxC)'}</p>
                <p id="so-total-net" class="text-2xl font-extrabold" style="color:#7C3AED">$ 0</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  `;

  const footer = `
    <div class="flex items-center justify-between w-full">
      <div>
        ${(!invoiceId && !preloadedOrderId && !noteConfig) ? `
          <button type="button" class="btn btn-outline border-amber-300 text-amber-800 hover:bg-amber-50 btn-sm" id="btn-reset-so-draft" title="Descartar borrador temporal e iniciar desde cero">
            <i class="fas fa-eraser mr-1.5 font-bold"></i> Limpiar Formulario
          </button>
        ` : ''}
      </div>
      <div class="flex items-center gap-2">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button type="button" class="btn btn-primary" id="btn-save-so">
          ${soConfig.operational.immediate_posting 
            ? '<i class="fas fa-check-double mr-1"></i> Guardar y Contabilizar' 
            : '<i class="fas fa-floppy-disk mr-1"></i> Guardar Borrador'}
        </button>
      </div>
    </div>
  `;

  (window as any).__soConfig = soConfig;
  (window as any).__salesModalOpen = true;

  if (typeof (window as any).openDocumentTab === 'function') {
    const tabKey = invoiceId ? `editar-factura-${invoiceId}` : 'nueva-factura';
    const tabTitle = invoiceId ? 'Editar Factura' : (noteConfig ? `Ajuste (${noteConfig.type})` : 'Nueva Factura de Venta');
    (window as any).openDocumentTab(tabKey, tabTitle, 'fa-receipt', formHtml, footer, () => {
      initSoSupplierSearch();
  if (typeof (window as any).initSoMandateSearch === 'function') (window as any).initSoMandateSearch();
    });
  } else {
    (window as any).openModal(invoiceId ? 'Editar Factura de Venta' : 'Nueva Factura de Venta', formHtml, footer, true);
    const mbox = document.getElementById('modal-box');
    if (mbox) { mbox.classList.add('xl'); mbox.classList.remove('wide'); }
  }

  // --- AutoComplete de Clientes ---
  function initSoSupplierSearch() {
    const input = document.getElementById('so-supplier-search') as HTMLInputElement;
    const hidden = document.getElementById('so-supplier') as HTMLInputElement;
    const results = document.getElementById('so-supplier-results');
    if (!input || !hidden || !results) return;

    if (inv && inv.customer_id) {
      const match = customers.find((c: any) => c.id === inv.customer_id) || inv.expand?.customer_id;
      if (match) {
        input.value = `${match.doc_number || match.nit || ''} - ${match.name}`;
        hidden.value = match.id || inv.customer_id;
        applyCustomerCreditPolicy(match);
        if (!inv.ret_rule_renta_id && !inv.ret_rule_ica_id && !inv.ret_rule_iva_id) applyCustomerWithholdingRates(match);
      }
    } else if (inv && inv.customer_search) {
      input.value = inv.customer_search;
    }

    const performSearch = (val: string) => {
      const query = val.toLowerCase().trim();
      const filtered = !query 
        ? customers.slice(0, 30) 
        : customers.filter((c: any) => `${c.name} ${c.doc_number} ${c.nit}`.toLowerCase().includes(query)).slice(0, 30);

      if (!filtered.length) {
        results.innerHTML = '<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>';
        return;
      }

      results.innerHTML = filtered.map((c: any) => `
        <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block"
                onclick="window.selectSoSupplier('${(window as any).esc(c.id)}', '${(window as any).esc(c.doc_number || c.nit || '')} - ${(window as any).esc(c.name)}')">
          <div class="font-bold text-gray-800">${(window as any).esc(c.name)}</div>
          <div class="text-[10px] text-gray-500">Doc: ${c.doc_number || c.nit || 'S/N'}</div>
        </button>
      `).join('');
    };

    input.addEventListener('focus', () => { performSearch(input.value); results.style.display = 'block'; });
    input.addEventListener('input', () => { hidden.value = ''; performSearch(input.value); results.style.display = 'block'; });
    input.addEventListener('blur', () => { setTimeout(() => { results.style.display = 'none'; }, 200); });

    (window as any).initKeyboardAutocomplete({
      input,
      results,
      itemSelector: 'button',
    });
  }

  (window as any).initSoMandateSearch = function() {
    const input = document.getElementById('so-mandate-search') as HTMLInputElement;
    const results = document.getElementById('so-mandate-results');
    if (!input || !results) return;

    const performSearch = (val: string) => {
      const query = val.toLowerCase().trim();
      const filtered = !query
        ? customers.slice(0, 30)
        : customers.filter((c: any) => `${c.name} ${c.doc_number} ${c.nit}`.toLowerCase().includes(query)).slice(0, 30);

      if (!filtered.length) {
        results.innerHTML = '<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>';
        return;
      }

      results.innerHTML = filtered.map((c: any) => `
        <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-purple-50 cursor-pointer block"
                onclick="window.soSelectMandateThirdParty('${(window as any).esc(c.id)}')">
          <div class="font-bold text-gray-800">${(window as any).esc(c.name)}</div>
          <div class="text-[10px] text-gray-500">Doc: ${c.doc_number || c.nit || 'S/N'}</div>
        </button>
      `).join('');
    };

    input.addEventListener('focus', () => { performSearch(input.value); results.style.display = 'block'; });
    input.addEventListener('input', () => { performSearch(input.value); results.style.display = 'block'; });
    input.addEventListener('blur', () => { setTimeout(() => { results.style.display = 'none'; }, 200); });

    (window as any).initKeyboardAutocomplete({
      input,
      results,
      itemSelector: 'button',
    });
  };

  (window as any).soSelectMandateThirdParty = function(id: string) {
    const tp = customers.find((c: any) => c.id === id);
    if (!tp) return;
    const rawDoc = String(tp.doc_number || tp.nit || '').split('-')[0].replace(/[^0-9]/g, '');
    const dv = tp.dv ? String(tp.dv) : (window as any).soCalcDianDv(rawDoc);
    const nitEl = document.getElementById('so-mandate-nit') as HTMLInputElement;
    const dvEl = document.getElementById('so-mandate-dv') as HTMLInputElement;
    const nameEl = document.getElementById('so-mandate-name') as HTMLInputElement;
    const searchEl = document.getElementById('so-mandate-search') as HTMLInputElement;
    if (nitEl) nitEl.value = rawDoc;
    if (dvEl) dvEl.value = dv;
    if (nameEl) nameEl.value = tp.name || '';
    if (searchEl) searchEl.value = `${rawDoc}${dv ? '-' + dv : ''} - ${tp.name || ''}`;
  };

  (window as any).soCalculateAiuLines = async function() {
    const pctA = parseFloat((document.getElementById('so-aiu-pct-a') as HTMLInputElement)?.value || '0') || 0;
    const pctI = parseFloat((document.getElementById('so-aiu-pct-i') as HTMLInputElement)?.value || '0') || 0;
    const pctU = parseFloat((document.getElementById('so-aiu-pct-u') as HTMLInputElement)?.value || '0') || 0;
    const baseInputEl = document.getElementById('so-aiu-base-cost') as HTMLInputElement;
    let baseCost = parseFloat(baseInputEl?.value || '0') || 0;

    const isAiuFeeDesc = (txt: string) => {
      const s = String(txt || '').toLowerCase();
      return s.includes('administraci') || s.includes('imprevisto') || s.includes('utilidad');
    };

    // Si baseCost es 0, sumar los ítems base actuales de la tabla
    const existingBaseRows: any[] = [];
    const oldFeeRows: any[] = [];
    document.querySelectorAll('#so-lines-body tr').forEach((tr: any) => {
      const rIdx = tr.id.replace('so-row-', '');
      const nameTxt = (tr.querySelector('.so-prod-name')?.textContent || '').trim();
      const commentTxt = (document.getElementById(`sol-comment-${rIdx}`) as HTMLInputElement)?.value || '';
      const qty = parseFloat((document.getElementById(`sol-qty-${rIdx}`) as HTMLInputElement)?.value || '0') || 0;
      const price = parseFloat((document.getElementById(`sol-price-${rIdx}`) as HTMLInputElement)?.value || '0') || 0;
      const disc = parseFloat((document.getElementById(`sol-disc-${rIdx}`) as HTMLInputElement)?.value || '0') || 0;
      if (isAiuFeeDesc(nameTxt) || isAiuFeeDesc(commentTxt)) {
        oldFeeRows.push(tr);
      } else if (qty > 0 && price > 0) {
        existingBaseRows.push({ qty, price, disc });
      }
    });

    if (baseCost <= 0) {
      baseCost = existingBaseRows.reduce((acc, r) => acc + (r.qty * r.price * (1 - r.disc / 100)), 0);
      if (baseInputEl && baseCost > 0) baseInputEl.value = String(Math.round(baseCost * 100) / 100);
    }

    if (baseCost <= 0) {
      (window as any).showToast('Ingresa un Costo Base ($) o agrega primero un ítem base en la factura.', 'warning');
      return;
    }

    const svcProd = products.find((p: any) => String(p.type || p.product_type || '').toUpperCase() === 'SERVICIO') || products[0];
    if (!svcProd) {
      (window as any).showToast('No hay productos/servicios registrados en el catálogo para generar las líneas AIU.', 'error');
      return;
    }

    // Remover líneas previas de A, I, U para recalcular limpio
    oldFeeRows.forEach(tr => tr.remove());

    // Si no había ningún ítem base en la tabla, agregar la línea de Costo Base (Exento)
    if (existingBaseRows.length === 0) {
      await (window as any).addSoInvoiceLine(svcProd, {
        qty: 1,
        unit_price: Math.round(baseCost * 100) / 100,
        iva_rate: 0,
        discount_pct: 0,
        comment: 'Costo Directo / Ejecución Servicio Base AIU (Exento)'
      });
    }

    const round2 = (v: number) => Math.round(v * 100) / 100;
    if (pctA > 0) {
      await (window as any).addSoInvoiceLine(svcProd, {
        qty: 1,
        unit_price: round2(baseCost * pctA / 100),
        iva_rate: 0,
        discount_pct: 0,
        comment: `Administración (${pctA}%)`
      });
    }
    if (pctI > 0) {
      await (window as any).addSoInvoiceLine(svcProd, {
        qty: 1,
        unit_price: round2(baseCost * pctI / 100),
        iva_rate: 0,
        discount_pct: 0,
        comment: `Imprevistos (${pctI}%)`
      });
    }
    if (pctU > 0) {
      await (window as any).addSoInvoiceLine(svcProd, {
        qty: 1,
        unit_price: round2(baseCost * pctU / 100),
        iva_rate: 19,
        discount_pct: 0,
        comment: `Utilidad (${pctU}% - Base Gravable IVA 19%)`
      });
    }

    window.soRecalcLine(0);
    (window as any).showToast('Líneas AIU calculadas y agregadas correctamente.', 'success');
  };

  (window as any).selectSoSupplier = function(id: string, text: string) {
    const hidden = document.getElementById('so-supplier') as HTMLInputElement;
    const input = document.getElementById('so-supplier-search') as HTMLInputElement;
    if (hidden && input) {
      hidden.value = id;
      input.value = text;
    }

    const customer = customers.find((c: any) => c.id === id);
    if (customer) {
      // Autocompletar vendedor asociado al tercero (solo si aún no se ha elegido uno)
      const sellerSel = document.getElementById('so-seller') as HTMLSelectElement;
      if (sellerSel && !sellerSel.value && customer.advisor) {
        sellerSel.value = customer.advisor;
      }
      (window as any).__soSelectedCustomer = customer;
      if (typeof (window as any).soLoadCustomerBranches === 'function') {
        (window as any).soLoadCustomerBranches(customer.id, inv?.third_party_branch_id || '');
      }
      applyCustomerCreditPolicy(customer);
      applyCustomerWithholdingRates(customer);
    }
  };

  (window as any).soLoadCustomerBranches = async function(customerId: string, selectedBranchId: string = '') {
    const branchWrap = document.getElementById('so-branch-wrap');
    const branchSelect = document.getElementById('so-customer-branch') as HTMLSelectElement;
    if (!branchWrap || !branchSelect) return;

    try {
      const branches = await (window as any).API.getThirdPartyBranches(customerId);
      (window as any).__soCustomerBranchesCache = branches;
      if (branches.length > 1) {
        branchSelect.innerHTML = branches.map((b: any) => `
          <option value="${(window as any).esc(b.id)}" ${b.id === selectedBranchId || (b.is_main && !selectedBranchId) ? 'selected' : ''}>
            ${(window as any).esc(b.code)} - ${(window as any).esc(b.name)} (${(window as any).esc(b.city || 'Principal')}) ${(b.pi ? `[ReteICA ${(window as any).esc(b.pi)}%]` : '')}
          </option>
        `).join('');
        branchWrap.style.display = 'block';
      } else if (branches.length === 1) {
        branchSelect.innerHTML = `<option value="${(window as any).esc(branches[0].id)}" selected>${(window as any).esc(branches[0].code)} - ${(window as any).esc(branches[0].name)}</option>`;
        branchWrap.style.display = 'none';
      } else {
        branchSelect.innerHTML = '<option value="">— Sede Principal —</option>';
        branchWrap.style.display = 'none';
      }
    } catch (_) {
      branchWrap.style.display = 'none';
    }
  };

  (window as any).soOnBranchChange = function() {
    const branchSelect = document.getElementById('so-customer-branch') as HTMLSelectElement;
    const branchId = branchSelect?.value;
    const branches = (window as any).__soCustomerBranchesCache || [];
    const branch = branches.find((b: any) => b.id === branchId);
    const customer = (window as any).__soSelectedCustomer;

    if (branch && branch.pi !== undefined && branch.pi !== null) {
      const isRetAgent = String(customer?.rf || '').toUpperCase() === 'SI';
      if (isRetAgent) {
        const findRuleByRate = (rules: any[], rate: number) => rules.find((r: any) => Math.abs(Number(r.rate || 0) - rate) < 0.01);
        const applyToSelect = (selectId: string, rules: any[], rate: number) => {
          const sel = document.getElementById(selectId) as HTMLSelectElement;
          if (!sel) return;
          if (rate > 0) {
            const rule = findRuleByRate(rules, rate);
            if (rule) sel.value = rule.id;
          }
        };
        applyToSelect('so-hdr-ret-rule-ica', retRulesIca, Math.max(0, Number(branch.pi || 0)));
        window.soRecalcLine(0);
      }
    }
  };

  // Aplica la política de crédito del tercero: si no tiene días de plazo asignados
  // (payment_days <= 0), la venta solo puede ser de contado.
  function applyCustomerCreditPolicy(customer: any) {
    const payForm = document.getElementById('so-payment-form') as HTMLSelectElement;
    const hint = document.getElementById('so-payment-form-hint');
    const daysInput = document.getElementById('so-credit-days') as HTMLInputElement;
    if (!payForm) return;
    const creditOpt = payForm.querySelector('option[value="2"]') as HTMLOptionElement;
    const days = Math.max(0, Number(customer?.payment_days || 0) || 0);
    (window as any).__soCustomerCreditDays = days;

    const hasCredit = days > 0;
    if (creditOpt) creditOpt.disabled = !hasCredit;
    payForm.title = hasCredit ? '' : 'El cliente no tiene días de crédito asignados: solo ventas de contado';
    if (hint) hint.style.display = hasCredit ? 'none' : 'block';

    if (!hasCredit && payForm.value === '2') {
      payForm.value = '1';
      (window as any).showToast?.('Cliente sin crédito: condición de pago ajustada a Contado', 'info');
    }

    if (daysInput) {
      if (payForm.value === '2') {
        daysInput.value = String(days > 0 ? days : 30);
      } else if (hasCredit && days > 0) {
        daysInput.value = String(days);
      } else {
        daysInput.value = '0';
      }
    }

    window.soOnPaymentFormChange();
  }

  // Selecciona automáticamente en el encabezado las reglas de retención (ReteFuente / ReteICA)
  // cuyo porcentaje coincida con la tarifa parametrizada en el tercero (campos prf / pi de terceros.ts).
  // Si el cliente no es agente de retención o no tiene tarifa parametrizada, no se selecciona nada.
  function applyCustomerWithholdingRates(customer: any) {
    const findRuleByRate = (rules: any[], rate: number) => rules.find((r: any) => Math.abs(Number(r.rate || 0) - rate) < 0.01);

    const applyToSelect = (selectId: string, rules: any[], rate: number) => {
      const sel = document.getElementById(selectId) as HTMLSelectElement;
      if (!sel) return;
      if (rate > 0) {
        const rule = findRuleByRate(rules, rate);
        if (rule) sel.value = rule.id;
      }
    };

    const isRetAgent = String(customer?.rf || '').toUpperCase() === 'SI';
    applyToSelect('so-hdr-ret-rule-renta', retRulesRenta, isRetAgent ? Math.max(0, Number(customer?.prf || 0) || 0) : 0);
    applyToSelect('so-hdr-ret-rule-ica', retRulesIca, isRetAgent ? Math.max(0, Number(customer?.pi || 0) || 0) : 0);
    applyToSelect('so-hdr-ret-rule-iva', retRulesIva, isRetAgent ? Math.max(0, Number(customer?.piv || 0) || 0) : 0);

    window.soRecalcLine(0);
  }

  (window as any).soQuickAddCustomer = function() {
    if (typeof (window as any).openTerceroForm === 'function') {
      const currentState = getSoFormCurrentState();
      (window as any).__soPreservedState = {
        invoiceId,
        onDone,
        noteConfig,
        inv: currentState.inv,
        lines: currentState.lines
      };

      (window as any).__modalCloseCallback = async () => {
        const preserved = (window as any).__soPreservedState;
        if (preserved) {
          await openSalesForm(preserved.invoiceId, preserved.onDone, null, preserved.noteConfig);
        }
      };

      (window as any).openTerceroForm(null, async (createdRecord: any) => {
        const docNum = createdRecord.doc_number || createdRecord.nit || '';
        const nameText = createdRecord.name || '';
        const selectText = docNum ? `${docNum} - ${nameText}` : nameText;
        (window as any).__soSelectCustomerAfterLoad = { id: createdRecord.id, text: selectText };
      });
    } else {
      (window as any).showToast('Módulo de terceros no disponible.', 'warning');
    }
  };

  (window as any).soLoadPendingOrderModal = async function() {
    const currentState = getSoFormCurrentState();
    (window as any).__soPreservedState = {
      invoiceId,
      onDone,
      noteConfig,
      inv: currentState.inv,
      lines: currentState.lines
    };

    (window as any).__modalCloseCallback = async () => {
      const preserved = (window as any).__soPreservedState;
      if (preserved) {
        await openSalesForm(preserved.invoiceId, preserved.onDone, null, preserved.noteConfig);
      }
    };

    const selectedCust = (document.getElementById('so-supplier') as HTMLInputElement)?.value;
    let filter = 'status="pending"';
    if (selectedCust) {
      filter += ` && customer_id="${(window as any).pb.escapeFilterValue(selectedCust)}"`;
    }
    
    try {
      const orders = await (window as any).API.getSalesOrders({ filter, perPage: 100 });
      const list = orders.items || [];
      
      let html = "";
      if (!list.length) {
        html = `<div class="p-8 text-center text-gray-400"><i class="fas fa-info-circle mr-2"></i>No hay pedidos pendientes ${selectedCust ? 'para este cliente' : ''}.</div>`;
      } else {
        html = `
          <div class="overflow-x-auto text-sm" style="color:#374151">
            <table class="data-table w-full">
              <thead>
                <tr style="background:#F4F8FF">
                  <th>Número</th>
                  <th>Fecha</th>
                  <th>Cliente</th>
                  <th class="text-right">Total</th>
                  <th class="text-center">Acción</th>
                </tr>
              </thead>
              <tbody>
                ${list.map((o: any) => `
                  <tr>
                    <td><span class="font-mono font-semibold">${(window as any).esc(o.number)}</span></td>
                    <td>${(window as any).esc(o.date)}</td>
                    <td>${(window as any).esc(o.expand?.customer_id?.name || '—')}</td>
                    <td class="text-right font-semibold font-mono">${(window as any).fmt(o.total || 0)}</td>
                    <td class="text-center">
                      <button class="btn btn-primary btn-sm" onclick="window.soApplyOrderToForm('${o.id}')">Cargar</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
      }
      
      (window as any).openModal('Cargar Pedido Pendiente', html, `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>`, false);
      
      (window as any).soApplyOrderToForm = function(orderId: string) {
        (window as any).__soPreservedState = null;
        (window as any).__modalCloseCallback = null;
        (window as any).closeModal();
        openSalesForm(invoiceId, onDone, orderId);
      };
    } catch (err: any) {
      (window as any).__soPreservedState = null;
      (window as any).__modalCloseCallback = null;
      (window as any).showToast('Error al cargar pedidos: ' + err.message, 'error');
    }
  };

  (window as any).soUpdateSaveButton = function() {
    const btn = document.getElementById('btn-save-so') as HTMLButtonElement;
    if (!btn) return;
    const cfg = (window as any).__soConfig?.operational;
    const immediate = !!cfg?.immediate_posting;
    const dianDependent = !!cfg?.dian_dependent_posting;
    const isElectronicEl = document.getElementById('so-is-electronic') as HTMLInputElement;
    const isElectronic = isElectronicEl ? isElectronicEl.checked : false;
    if (immediate) {
      if (dianDependent && isElectronic) {
        btn.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Firmar y Contabilizar';
      } else {
        btn.innerHTML = '<i class="fas fa-check-double mr-1"></i> Guardar y Contabilizar';
      }
    } else {
      btn.innerHTML = '<i class="fas fa-floppy-disk mr-1"></i> Guardar Borrador';
    }
  };

  // Estima el próximo consecutivo DIAN disponible según el comprobante seleccionado
  (window as any).soUpdateConsecutivoPreview = function() {
    const el = document.getElementById('so-consecutivo-display') as HTMLInputElement;
    if (!el) return;
    if (invoiceId) return; // Factura existente: conserva su consecutivo real ya asignado

    const txTypeSel = document.getElementById('so-tx-type') as HTMLSelectElement;
    const txType = ((window as any).__soTxTypesCache || []).find((t: any) => t.id === txTypeSel?.value);
    if (!txType) { el.value = ''; el.placeholder = 'Selecciona un comprobante'; return; }

    const prefix = String(txType.prefix || '').toUpperCase();
    const resolutions = (window as any).__soResolutionsCache || [];
    
    // Auto-adjust electronic flag based on selected tx_type prefix
    const isElectronicEl = document.getElementById('so-is-electronic') as HTMLInputElement;
    if (isElectronicEl) {
      const isFE = prefix === 'FV' || prefix === 'FE' || prefix === 'NC' || prefix === 'NCFE' || prefix === 'ND';
      isElectronicEl.checked = isFE;
      if (typeof (window as any).soUpdateSaveButton === 'function') {
        (window as any).soUpdateSaveButton();
      }
    }

    const today = new Date();
    // 1. Si hay una resolución DIAN asignada explícitamente en el estado (noteConfig.resolutionId)
    const noteCfg = (window as any).__soNoteConfig;
    if (noteCfg?.resolutionId) {
      const explicitRes = resolutions.find((r: any) => r.id === noteCfg.resolutionId && r.active);
      if (explicitRes) {
        const current = Number(explicitRes.current_number || 0);
        const from = Number(explicitRes.number_from || 0);
        const nextNum = current >= from ? current + 1 : from;
        const resPfx = explicitRes.prefix ? `${explicitRes.prefix}-` : (prefix ? `${prefix}-` : '');
        el.value = `${resPfx}${String(nextNum).padStart(8, '0')}`;
        el.placeholder = '';
        return;
      }
    }

    const todayLocalStr = (window as any).todayStr ? (window as any).todayStr() : new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
    // 2. Coincidencia exacta de prefijo
    let candidates = resolutions.filter((r: any) => {
      if (String(r.prefix || '').toUpperCase() !== prefix) return false;
      if (Number(r.current_number || 0) >= Number(r.number_to || 0)) return false;
      if (r.expiration_date && r.expiration_date.slice(0, 10) < todayLocalStr) return false;
      return true;
    }).sort((a: any, b: any) => new Date(a.expiration_date || 0).getTime() - new Date(b.expiration_date || 0).getTime());

    let res = candidates[0];
    if (!res) {
      // Fallback: buscar resolución activa por tipo de comprobante compatible
      const txCode = String(txType.code || '').toUpperCase();
      let matchDocType = 'FV';
      if (txCode === 'NC' || prefix === 'NC' || prefix === 'NCFE') matchDocType = 'NC';
      else if (txCode === 'ND' || prefix === 'ND') matchDocType = 'ND';
      else if (txCode === 'POS' || prefix === 'POS') matchDocType = 'POS';
      
      const fallbackCandidates = resolutions.filter((r: any) => {
        if (r.document_type !== matchDocType) return false;
        if (Number(r.current_number || 0) >= Number(r.number_to || 0)) return false;
        if (r.expiration_date && r.expiration_date.slice(0, 10) < todayLocalStr) return false;
        return true;
      });
      if (fallbackCandidates.length) {
        res = fallbackCandidates.find((r: any) => String(r.prefix || '').toUpperCase() === prefix) || fallbackCandidates[0];
      }
    }

    if (res) {
      const current = Number(res.current_number || 0);
      const from = Number(res.number_from || 0);
      const nextNum = current >= from ? current + 1 : from;
      const resPrefix = res.prefix ? String(res.prefix).toUpperCase() : prefix;
      const pfxStr = resPrefix ? `${resPrefix}-` : '';
      el.value = `${pfxStr}${String(nextNum).padStart(8, '0')}`;
      el.placeholder = '';
      return;
    }

    // Si no hay resolución DIAN vinculada, estimar según consecutivo interno de la serie contable (ej: Remisiones RM)
    const currentConsec = Number(txType.consecutive || 0);
    const nextConsec = currentConsec + 1;
    const pfxStr = txType.prefix ? `${txType.prefix}-` : (txType.code ? `${txType.code}-` : '');
    el.value = `${pfxStr}${String(nextConsec).padStart(8, '0')}`;
    el.placeholder = '';
  };

  initSoSupplierSearch();
  if (typeof (window as any).initSoMandateSearch === 'function') (window as any).initSoMandateSearch();

  // --- Modal y Gestión de Lote y Estiba en la Línea de Venta ---
  (window as any).soUpdateLineLotBadge = function(idx: number) {
    const lotNumEl = document.getElementById(`sol-lot-number-${idx}`) as HTMLInputElement;
    const palletCodeEl = document.getElementById(`sol-pallet-code-${idx}`) as HTMLInputElement;
    const summaryEl = document.getElementById(`sol-lot-summary-${idx}`);
    if (!summaryEl) return;

    const lotNum = lotNumEl?.value?.trim() || '';
    const palletCode = palletCodeEl?.value?.trim() || '';

    const badges: string[] = [];
    if (lotNum) {
      badges.push(`<span class="badge text-[9px] px-1.5 py-0.5" style="background:#F3E8FF;color:#7E22CE"><i class="fas fa-barcode mr-1"></i>Lote: ${(window as any).esc(lotNum)}</span>`);
    }
    if (palletCode) {
      badges.push(`<span class="badge text-[9px] px-1.5 py-0.5" style="background:#E0F2FE;color:#0369A1"><i class="fas fa-pallet mr-1"></i>${(window as any).esc(palletCode)}</span>`);
    }
    if (!lotNum && !palletCode) {
      const row = document.getElementById(`so-row-${idx}`);
      const trackLots = row?.dataset?.trackLots === 'true';
      if (trackLots) {
        badges.push(`<span class="text-[9px] text-purple-600 font-semibold italic">(Auto FEFO)</span>`);
      }
    }
    summaryEl.innerHTML = badges.join(' ');
  };

  (window as any).soOpenLineLotPalletModal = async function(idx: number) {
    const prodId = (document.getElementById(`sol-prod-id-${idx}`) as HTMLInputElement)?.value;
    const lineWhSel = document.getElementById(`sol-wh-${idx}`) as HTMLSelectElement;
    const whId = lineWhSel?.value || (document.getElementById('so-warehouse') as HTMLSelectElement)?.value || initialWhId;

    if (!whId) {
      (window as any).showToast('Selecciona primero la bodega para este producto o en el encabezado de la venta.', 'warning');
      return;
    }

    const prodsCache = (window as any).__soProductsCache || [];
    const prod = prodsCache.find((p: any) => p.id === prodId);
    const prodName = prod?.name || 'Producto';
    const prodUnit = prod?.unit || 'UND';
    const lineQty = parseFloat((document.getElementById(`sol-qty-${idx}`) as HTMLInputElement)?.value || '1') || 1;

    const currentLotId = (document.getElementById(`sol-lot-id-${idx}`) as HTMLInputElement)?.value || '';
    const currentPalletId = (document.getElementById(`sol-pallet-id-${idx}`) as HTMLInputElement)?.value || '';

    (window as any).openModal(
      `Selección de Lote / Estiba — ${prodName}`,
      `<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando lotes y estibas disponibles...</div>`,
      `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>`,
      true
    );

    try {
      const data = await (window as any).API.getAvailableLotsAndPallets(prodId, whId);
      const lots: any[] = data.lots || [];
      const pallets: any[] = data.pallets || [];

      const today = (window as any).todayStr();
      const calcDaysLeft = (exp: string) => {
        if (!exp) return null;
        const diff = new Date(exp).getTime() - new Date(today).getTime();
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
      };

      let html = `
        <div class="space-y-4 text-xs" style="color:#374151">
          <!-- Encabezado contextual -->
          <div class="p-3 rounded-xl border bg-slate-50 flex items-center justify-between" style="border-color:#E5E7EB">
            <div>
              <span class="text-gray-500 font-medium">Producto:</span>
              <span class="font-bold text-gray-900">${(window as any).esc(prodName)}</span>
              <span class="font-mono text-blue-700 font-bold ml-1">(${(window as any).esc(prod?.code || '')})</span>
            </div>
            <div>
              <span class="text-gray-500 font-medium">Cantidad requerida:</span>
              <span class="font-mono font-extrabold text-sm text-purple-700">${lineQty} ${prodUnit}</span>
            </div>
          </div>

          <!-- Pestaña / Sección 1: Lotes Disponibles (FEFO) -->
          <div class="rounded-xl border p-3.5 bg-white" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between mb-2.5">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold bg-purple-100 text-purple-800">
                  <i class="fas fa-barcode"></i>
                </span>
                <span class="font-bold text-sm text-gray-900">Lotes Activos (FEFO)</span>
              </div>
              <button type="button" class="btn btn-outline btn-xs text-[11px]" onclick="window.soSetLineLot('${idx}', '', '')">
                <i class="fas fa-wand-magic-sparkles mr-1 text-purple-600"></i> Automático (FEFO)
              </button>
            </div>

            ${lots.length === 0 ? `
              <div class="p-4 text-center text-gray-400 bg-gray-50 rounded-lg">
                <i class="fas fa-info-circle mr-1"></i>No hay lotes con saldo activo registrados en esta bodega.
              </div>
            ` : `
              <div class="overflow-x-auto">
                <table class="data-table w-full text-xs">
                  <thead>
                    <tr style="background:#FAF5FF">
                      <th>N° Lote</th>
                      <th>Vencimiento</th>
                      <th>Estado FEFO</th>
                      <th class="text-right">Disponible</th>
                      <th class="text-center">Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${lots.map((l: any) => {
                      const isSelected = l.id === currentLotId;
                      const dLeft = calcDaysLeft(l.expiry_date);
                      let fefoBadge = '<span class="badge badge-gray">Sin fecha</span>';
                      if (dLeft !== null) {
                        if (dLeft < 0) fefoBadge = `<span class="badge badge-red font-bold">Vencido (${Math.abs(dLeft)} d)</span>`;
                        else if (dLeft <= 60) fefoBadge = `<span class="badge badge-orange font-bold">Vence en ${dLeft} d</span>`;
                        else fefoBadge = `<span class="badge badge-green">Vigente (${dLeft} d)</span>`;
                      }
                      return `
                        <tr style="${isSelected ? 'background:#F3E8FF;font-weight:bold;' : ''}">
                          <td class="font-mono font-bold text-purple-900">${(window as any).esc(l.lot_number)}</td>
                          <td>${l.expiry_date || '—'}</td>
                          <td>${fefoBadge}</td>
                          <td class="text-right font-mono font-bold">${(window as any).fmtN(l.qty_on_hand)} ${prodUnit}</td>
                          <td class="text-center">
                            ${isSelected ? `
                              <span class="badge badge-purple text-xs"><i class="fas fa-check mr-1"></i>Asignado</span>
                            ` : `
                              <button type="button" class="btn btn-outline btn-xs" onclick="window.soSetLineLot('${idx}', '${l.id}', '${(window as any).esc(l.lot_number)}')">
                                Elegir
                              </button>
                            `}
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            `}
          </div>

          <!-- Pestaña / Sección 2: Estibas y Pallets en Bodega (WMS) -->
          <div class="rounded-xl border p-3.5 bg-white" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between mb-2.5">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold bg-blue-100 text-blue-800">
                  <i class="fas fa-pallet"></i>
                </span>
                <span class="font-bold text-sm text-gray-900">Estibas y Pallets en Almacén</span>
              </div>
              <button type="button" class="btn btn-outline btn-xs text-[11px]" onclick="window.soSetLinePallet('${idx}', '', '', 0)">
                <i class="fas fa-xmark mr-1 text-gray-500"></i> Sin Estiba Fija
              </button>
            </div>

            ${pallets.length === 0 ? `
              <div class="p-4 text-center text-gray-400 bg-gray-50 rounded-lg">
                <i class="fas fa-info-circle mr-1"></i>No hay estibas físicas con existencia registradas en esta bodega.
              </div>
            ` : `
              <div class="overflow-x-auto">
                <table class="data-table w-full text-xs">
                  <thead>
                    <tr style="background:#F0F9FF">
                      <th>LPN Estiba</th>
                      <th>Ubicación Rack</th>
                      <th>Cajas Actuales</th>
                      <th class="text-right">Unidades Disp.</th>
                      <th class="text-center">Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${pallets.map((plt: any) => {
                      const isSelected = plt.id === currentPalletId;
                      return `
                        <tr style="${isSelected ? 'background:#E0F2FE;font-weight:bold;' : ''}">
                          <td class="font-mono font-bold text-blue-900">${(window as any).esc(plt.pallet_code)}</td>
                          <td>
                            ${plt.location_code ? `<span class="badge badge-gray font-mono"><i class="fas fa-location-dot mr-1 text-blue-500"></i>${(window as any).esc(plt.location_code)}</span>` : '<span class="text-gray-400">Sin rack</span>'}
                          </td>
                          <td class="font-mono">${plt.boxes_current || 0} cjs (${plt.units_per_box || 1} u/cj)</td>
                          <td class="text-right font-mono font-bold">${(window as any).fmtN(plt.units_available || 0)} ${prodUnit}</td>
                          <td class="text-center">
                            ${isSelected ? `
                              <span class="badge badge-blue text-xs"><i class="fas fa-check mr-1"></i>Asignado</span>
                            ` : `
                              <button type="button" class="btn btn-outline btn-xs" onclick="window.soSetLinePallet('${idx}', '${plt.id}', '${(window as any).esc(plt.pallet_code)}', ${plt.boxes_current || 1})">
                                Despachar
                              </button>
                            `}
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            `}
          </div>
        </div>
      `;

      (window as any).openModal(
        `Selección de Lote / Estiba — ${prodName}`,
        html,
        `<button class="btn btn-primary" onclick="closeModal()"><i class="fas fa-check mr-1"></i>Listo</button>`,
        true
      );
    } catch (err: any) {
      (window as any).showToast('Error consultando lotes: ' + err.message, 'error');
      (window as any).closeModal();
    }
  };

  (window as any).soSetLineLot = function(idx: number, lotId: string, lotNumber: string) {
    const lotIdEl = document.getElementById(`sol-lot-id-${idx}`) as HTMLInputElement;
    const lotNumEl = document.getElementById(`sol-lot-number-${idx}`) as HTMLInputElement;
    if (lotIdEl) lotIdEl.value = lotId || '';
    if (lotNumEl) lotNumEl.value = lotNumber || '';
    (window as any).soUpdateLineLotBadge(idx);
    (window as any).closeModal();
    (window as any).showToast(lotNumber ? `Lote "${lotNumber}" asignado a la línea` : 'Asignación automática por FEFO configurada', 'success');
  };

  (window as any).soSetLinePallet = function(idx: number, palletId: string, palletCode: string, boxes: number) {
    const palletIdEl = document.getElementById(`sol-pallet-id-${idx}`) as HTMLInputElement;
    const palletCodeEl = document.getElementById(`sol-pallet-code-${idx}`) as HTMLInputElement;
    const boxesEl = document.getElementById(`sol-boxes-qty-${idx}`) as HTMLInputElement;
    if (palletIdEl) palletIdEl.value = palletId || '';
    if (palletCodeEl) palletCodeEl.value = palletCode || '';
    if (boxesEl) boxesEl.value = String(boxes || 0);
    (window as any).soUpdateLineLotBadge(idx);
    (window as any).closeModal();
    (window as any).showToast(palletCode ? `Estiba "${palletCode}" asignada a la línea` : 'Estiba desvinculada', 'success');
  };

  // --- Manejo de Líneas (sin buscador por fila — se usa el buscador global) ---
  (window as any).addSoInvoiceLine = async function(prod: any = null, preloadedLine: any = null) {
    // Datos del producto (viene del buscador global o de una línea existente al editar)
    const prodObj     = prod || preloadedLine?.expand?.product_id;
    const productId   = prodObj?.id   || preloadedLine?.product_id || '';

    // Validar restricción de stock negativo si el parámetro está desactivado
    if (prodObj && !preloadedLine) {
      const isService = String(prodObj.type || prodObj.product_type || '').toUpperCase() === 'SERVICIO' || prodObj.is_service === true;
      const soConfig = (window as any).__soConfig || defaultSalesConfig();
      const allowNegative = soConfig.operational?.allow_negative_stock === true;
      
      if (!isService && !allowNegative) {
        const whId = (document.getElementById('so-warehouse') as HTMLSelectElement)?.value || initialWhId;
        let qtyOnHand = 0;
        let whName = 'la bodega seleccionada';

        try {
          const stockRows = await (window as any).API.getInventoryStock(whId ? { warehouseId: whId, productId } : { productId });
          if (whId) {
            const stockRow = stockRows.find((s: any) => s.product_id === productId);
            qtyOnHand = stockRow ? Number(stockRow.qty_on_hand || 0) : 0;
            whName = warehouses.find((w: any) => w.id === whId)?.name || 'la bodega seleccionada';
          } else {
            qtyOnHand = stockRows.reduce((sum: number, s: any) => sum + Number(s.qty_on_hand || 0), 0);
            whName = 'todas las bodegas';
          }
        } catch (_) {
          const stockRow = (currentWhStock || []).find((s: any) => s.product_id === productId);
          qtyOnHand = stockRow ? Number(stockRow.qty_on_hand || 0) : 0;
        }

        if (qtyOnHand <= 0) {
          (window as any).showToast(
            `No es posible seleccionar "${prodObj.name}" porque no tiene stock disponible en ${whName} (${(window as any).fmtN(qtyOnHand)} unds) y la opción "Permitir stock negativo" está desactivada.`,
            'warning'
          );
          return false;
        }
      }
    }

    lineCounter++;
    const idx = lineCounter;
    const tbody = document.getElementById('so-lines-body');
    if (!tbody) return false;

    const productCode = prodObj?.code || preloadedLine?.code || '';
    const productName = prodObj?.name || preloadedLine?.name || preloadedLine?._name || '(producto)';
    const initQty     = preloadedLine?.qty        ?? 1;
    const initIva     = preloadedLine?.iva_rate   ?? prodObj?.iva_rate ?? 19;
    const initDisc    = preloadedLine?.discount_pct ?? preloadedLine?.discount_rate ?? 0;

    const soConfig = (window as any).__soConfig || defaultSalesConfig();
    const isTaxIn = soConfig.operational.prices_include_iva === true;
    let initPrice = 0;
    if (preloadedLine) {
      initPrice = isTaxIn 
        ? Math.round(preloadedLine.unit_price * (1 + (preloadedLine.iva_rate || 0) / 100) * 100) / 100
        : preloadedLine.unit_price;
    } else if (prodObj) {
      const prodPrice = prodObj.sales_price || prodObj.base_price || 0;
      const prodIva = prodObj.iva_rate ?? 19;
      initPrice = isTaxIn 
        ? Math.round(prodPrice * (1 + prodIva / 100) * 100) / 100
        : prodPrice;
    }

    // Configuración de conversiones dinámicas
    const isMultiUnitEnabled = soConfig.operational.enable_multi_unit_conversions === true;
    const undEmpaque = Number(prodObj?.und_empaque || 0);
    const largoCm = Number(prodObj?.largo_cm || 0);
    const anchoCm = Number(prodObj?.ancho_cm || 0);
    const pesoBruto = Number(prodObj?.peso_bruto || 0);
    const hasConversions = undEmpaque > 0 && largoCm > 0 && anchoCm > 0;
    const baseUnit = (prodObj?.unit || 'UND').toUpperCase();

    let salesUnit = baseUnit;
    let displayQty = initQty;
    let displayPrice = initPrice;

    if (isMultiUnitEnabled && hasConversions && prodObj) {
      const areaPorFicha = (largoCm * anchoCm) / 10000;
      const areaPorCaja = areaPorFicha * undEmpaque;

      // Intentar extraer unidad de negociación desde la descripción
      const descText = preloadedLine?.description || '';
      const matchDesc = descText.match(/\[Facturado:\s*([\d.]+)\s*(M2|CJ|UND|KG)/i);
      if (matchDesc) {
        displayQty = parseFloat(matchDesc[1]);
        salesUnit = matchDesc[2].toUpperCase();
      }

      // Calcular precio unitario base en M2
      let priceM2 = 0;
      if (baseUnit === 'M2') {
        priceM2 = initPrice;
      } else if (baseUnit === 'UND') {
        priceM2 = areaPorFicha > 0 ? (initPrice / areaPorFicha) : initPrice;
      } else if (baseUnit === 'CJ') {
        priceM2 = areaPorCaja > 0 ? (initPrice / areaPorCaja) : initPrice;
      } else if (baseUnit === 'KG') {
        const pesoPorM2 = areaPorCaja > 0 ? (pesoBruto / areaPorCaja) : 0;
        priceM2 = pesoPorM2 > 0 ? (initPrice * pesoPorM2) : initPrice;
      }

      // Convertir precio base a la unidad de visualización
      if (salesUnit === 'M2') {
        displayPrice = priceM2;
      } else if (salesUnit === 'CJ') {
        displayPrice = priceM2 * areaPorCaja;
      } else if (salesUnit === 'UND') {
        displayPrice = priceM2 * areaPorFicha;
      } else if (salesUnit === 'KG') {
        const pesoPorCaja = pesoBruto;
        displayPrice = pesoPorCaja > 0 ? ((priceM2 * areaPorCaja) / pesoPorCaja) : priceM2;
      }
    }

    const trackLots = !!(prodObj?.track_lots || preloadedLine?.lot_id || preloadedLine?.lot_number);
    const trackPallets = !!(prodObj?.track_pallets || preloadedLine?.pallet_id || preloadedLine?.pallet_code);
    const initialLotId = preloadedLine?.lot_id || '';
    const initialLotNum = preloadedLine?.lot_number || '';
    const initialPalletId = preloadedLine?.pallet_id || '';
    const initialPalletCode = preloadedLine?.pallet_code || '';
    const initialBoxesQty = preloadedLine?.boxes_qty || 0;

    const currentHdrWh = (document.getElementById('so-warehouse') as HTMLSelectElement)?.value || initialWhId;
    const lineWhId = preloadedLine?.warehouse_id || currentHdrWh || (warehouses[0]?.id || '');

    let lineComment = String(preloadedLine?.item_notes || preloadedLine?.comment || '');
    if (!lineComment && preloadedLine?.description) {
      const parts = String(preloadedLine.description).split(' — ');
      if (parts.length > 1) {
        lineComment = parts.slice(1).join(' — ').replace(/\s*\[(Pedido|Facturado):[^\]]+\]/g, '').trim();
      }
    }

    const tr = document.createElement('tr');
    tr.id = `so-row-${idx}`;
    tr.dataset.baseUnit = baseUnit;
    tr.dataset.largoCm = String(largoCm);
    tr.dataset.anchoCm = String(anchoCm);
    tr.dataset.undEmpaque = String(undEmpaque);
    tr.dataset.pesoBruto = String(pesoBruto);
    tr.dataset.hasConversions = String(hasConversions);
    tr.dataset.trackLots = String(trackLots);
    tr.dataset.trackPallets = String(trackPallets);

    tr.innerHTML = `
      <td>
        <div class="flex flex-col">
          <div class="flex items-center justify-between gap-1.5">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="text-[11px] font-extrabold flex-shrink-0" style="color:#7C3AED;background:#EDE9FE;border-radius:4px;padding:1px 6px">${(window as any).esc(productCode || 'S/C')}</span>
              <span class="text-[11px] text-gray-600 truncate" title="${(window as any).esc(productName)}">${(window as any).esc(productName)}</span>
            </div>
            <button type="button" 
              id="sol-comment-btn-${idx}" 
              class="p-1 rounded hover:bg-indigo-50 transition-colors ml-1 flex-shrink-0 ${lineComment ? 'text-indigo-600' : 'text-slate-300 hover:text-indigo-500'}" 
              title="${lineComment ? 'Editar comentario o especificación' : 'Añadir comentario o especificación al ítem'}" 
              onclick="window.soOpenLineCommentModal(${idx})">
              <i class="${lineComment ? 'fa-solid' : 'fa-regular'} fa-comment-dots text-xs"></i>
            </button>
          </div>
          <div id="sol-comment-preview-${idx}" class="text-[11px] text-indigo-700 italic truncate max-w-[260px] mt-0.5 ${lineComment ? '' : 'hidden'}" title="${(window as any).esc(lineComment)}">
            <i class="fa-solid fa-quote-left text-[9px] mr-1 text-indigo-400"></i>${(window as any).esc(lineComment)}
          </div>
          <div class="so-mandate-line-wrap items-center gap-1.5 mt-1 text-[10px]" style="display:${((document.getElementById('so-special-op-type') as HTMLInputElement)?.value || initialSpecialOp.type) === 'mandate' ? 'flex' : 'none'}">
            <span class="font-bold text-purple-700"><i class="fas fa-handshake mr-0.5"></i>Ingreso:</span>
            <select class="so-mandate-line-code form-input py-0 px-1.5 text-[10px] font-semibold border-purple-200 bg-purple-50 text-purple-900 rounded" style="height:20px;width:auto">
              <option value="1" ${((Array.isArray(initialSpecialOp.lineCodes) && initialSpecialOp.lineCodes[idx - 1] != null ? String(initialSpecialOp.lineCodes[idx - 1]) : String(initialSpecialOp.incomeCode || '1')) === '1') ? 'selected' : ''}>Terceros (Mandante)</option>
              <option value="0" ${((Array.isArray(initialSpecialOp.lineCodes) && initialSpecialOp.lineCodes[idx - 1] != null ? String(initialSpecialOp.lineCodes[idx - 1]) : String(initialSpecialOp.incomeCode || '1')) === '0') ? 'selected' : ''}>Propio (Mandatario)</option>
            </select>
          </div>
          <input type="hidden" id="sol-comment-${idx}" value="${(window as any).esc(lineComment)}">
          <input type="hidden" id="sol-prod-id-${idx}" value="${(window as any).esc(productId)}">
          <div class="flex items-center gap-2 mt-1.5 text-[10px] hidden" id="sol-stock-container-${idx}">
            <span class="cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform px-1.5 py-0.5 rounded flex items-center shadow-xs" id="sol-stock-wh-lbl-${idx}">
              <i class="fas fa-warehouse mr-0.5"></i> Bodega: ...
            </span>
            <span class="cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform px-1.5 py-0.5 rounded flex items-center shadow-xs hidden" id="sol-transit-lbl-${idx}">
              <i class="fas fa-truck-ramp-box mr-0.5"></i> Tránsito: ...
            </span>
          </div>
          <div class="text-[10px] text-gray-500 font-semibold mt-1 hidden" style="line-height:1.2" id="sol-equiv-lbl-${idx}"></div>

          <!-- Barra interactiva de Lote y Embalaje si el producto tiene control de lote o embalaje -->
          ${(trackLots || trackPallets) ? `
            <div class="flex flex-wrap items-center gap-1.5 mt-1.5" id="sol-lot-pallet-bar-${idx}">
              <button type="button" class="btn btn-outline btn-xs px-2 py-0.5 text-[10px] font-bold rounded-md flex items-center gap-1 cursor-pointer"
                id="sol-lot-btn-${idx}"
                style="color:#7E22CE;border-color:#D8B4FE;background:#FAF5FF"
                onclick="window.soOpenLineLotPalletModal(${idx})">
                <i class="fas fa-barcode"></i> <span>${trackLots && trackPallets ? 'Lote / Estiba' : trackLots ? 'Lote FEFO' : 'Estiba WMS'}</span>
              </button>
              <span id="sol-lot-summary-${idx}" class="text-[10px] font-mono font-bold" style="color:#6B7280"></span>
            </div>
          ` : ''}
          <input type="hidden" id="sol-lot-id-${idx}" value="${(window as any).esc(initialLotId)}">
          <input type="hidden" id="sol-lot-number-${idx}" value="${(window as any).esc(initialLotNum)}">
          <input type="hidden" id="sol-pallet-id-${idx}" value="${(window as any).esc(initialPalletId)}">
          <input type="hidden" id="sol-pallet-code-${idx}" value="${(window as any).esc(initialPalletCode)}">
          <input type="hidden" id="sol-boxes-qty-${idx}" value="${initialBoxesQty}">
        </div>
      </td>
      <td class="so-wh-col" style="${isMultiWhEnabled ? '' : 'display:none'}">
        <select id="sol-wh-${idx}" class="form-input so-compact-inp text-xs font-semibold sol-warehouse" onchange="window.soLineWarehouseChanged(${idx})" style="height:28px;padding:2px 4px;font-size:11px" title="Bodega origen de despacho">
          ${warehouses.map((w: any) => `<option value="${(window as any).esc(w.id)}"${w.id === lineWhId ? ' selected' : ''}>${(window as any).esc(w.name)}</option>`).join('')}
        </select>
      </td>
      <td>
        <div class="flex flex-col gap-1">
          <input type="number" id="sol-qty-${idx}" class="form-input text-right w-full font-bold" style="font-size:13px" min="0.001" step="0.001" value="${displayQty}" oninput="window.soRecalcLine(${idx})">
          ${isMultiUnitEnabled && hasConversions ? `
            <select id="sol-unit-${idx}" class="form-input text-right w-full py-0.5 text-xs font-semibold" style="height:24px; color:#7C3AED; padding: 2px 2px 2px 4px;">
              <option value="M2" ${salesUnit === 'M2' ? 'selected' : ''}>M² (Área)</option>
              <option value="CJ" ${salesUnit === 'CJ' ? 'selected' : ''}>CJ (Cajas)</option>
              <option value="UND" ${salesUnit === 'UND' ? 'selected' : ''}>UND (Fichas)</option>
              <option value="KG" ${salesUnit === 'KG' ? 'selected' : ''}>KG (Peso)</option>
            </select>
          ` : `
            <div class="text-right text-[10px] text-gray-400 font-semibold pr-1">${(window as any).esc(baseUnit)}</div>
          `}
        </div>
      </td>
      <td><input type="number" id="sol-price-${idx}" class="form-input text-right w-full" style="font-size:13px" min="0" step="0.01" value="${displayPrice || ''}" oninput="window.soRecalcLine(${idx})" ${soConfig.operational.allow_price_edit === false ? 'readonly style="background-color:#F3F4F6"' : ''}></td>
      <td>
        <select id="sol-iva-${idx}" class="form-input text-right w-full" style="font-size:12px" onchange="window.soRecalcLine(${idx})">
          ${Array.from(new Set([...SO_IVA_RATES.map(Number), ...Object.keys(soConfig?.accounting?.accounts?.iva_by_rate || {}).map(Number).filter(n => !isNaN(n)), Number(initIva || 0)])).sort((a, b) => a - b).map(r => `<option value="${r}" ${Number(initIva) === r ? 'selected' : ''}>${r} %</option>`).join('')}
        </select>
      </td>
      <td><input type="number" id="sol-disc-${idx}" class="form-input text-right w-full" style="font-size:12px" min="0" max="100" step="0.01" value="${initDisc}" placeholder="0" oninput="window.soRecalcLine(${idx})"></td>
      <td class="so-ret-col" style="display:none">
        <select id="sol-ret-rule-${idx}" class="form-input text-xs py-1 w-full" onchange="window.soRecalcLine(${idx})">
          ${retRuleOptions(withholdingRules, preloadedLine?.ret_rule_id || '')}
        </select>
      </td>
      <td class="so-loss-col" style="display:none">
        <div class="flex items-center justify-center">
          <label class="flex items-center gap-1.5 cursor-pointer text-xs select-none py-1 px-2 rounded hover:bg-red-50" title="Marcar si este producto es una pérdida/daño (no reingresa a bodega)">
            <input type="checkbox" id="sol-is-loss-${idx}" class="w-4 h-4 accent-red-600 rounded cursor-pointer" ${preloadedLine?.is_loss ? 'checked' : ''} onchange="window.soUpdateLossDisplay(${idx})">
            <span id="sol-loss-lbl-${idx}" class="font-bold text-[11px] ${preloadedLine?.is_loss ? 'text-red-700' : 'text-gray-500'}">${preloadedLine?.is_loss ? 'Pérdida/Gasto' : 'Reingreso'}</span>
          </label>
        </div>
      </td>
      <td class="text-right font-extrabold" style="color:#7C3AED;font-size:13px" id="sol-total-${idx}">$ 0</td>
      <td class="text-center">
        <button type="button" class="btn btn-danger btn-sm" onclick="document.getElementById('so-row-${idx}').remove(); window.soRecalcLine(0)"><i class="fas fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);

    // Visibilidad columnas retención y pérdida
    const isPerLine = (window as any).__soRetMode === 'line';
    tr.querySelectorAll('.so-ret-col').forEach((el: any) => { el.style.display = isPerLine ? '' : 'none'; });
    if (typeof (window as any).soUpdateNcLossVisibility === 'function') {
      (window as any).soUpdateNcLossVisibility();
    }

    setTimeout(() => {
      const whLbl = document.getElementById(`sol-stock-wh-lbl-${idx}`);
      const transLbl = document.getElementById(`sol-transit-lbl-${idx}`);
      whLbl?.addEventListener('click', () => (window as any).showStockBreakdownModal(productId, productName));
      transLbl?.addEventListener('click', () => (window as any).showStockBreakdownModal(productId, productName));
      
      const unitSel = document.getElementById(`sol-unit-${idx}`) as HTMLSelectElement;
      if (unitSel) {
        let prevUnit = salesUnit;
        unitSel.addEventListener('change', () => {
          const newUnit = unitSel.value;
          const priceInput = document.getElementById(`sol-price-${idx}`) as HTMLInputElement;
          const currentPrice = parseFloat(priceInput?.value || '0') || 0;
          const qtyInput = document.getElementById(`sol-qty-${idx}`) as HTMLInputElement;
          const currentQty = parseFloat(qtyInput?.value || '0') || 0;

          // Convertir cantidad
          const convs = convertQtyToUnits(currentQty, prevUnit, baseUnit, largoCm, anchoCm, undEmpaque, pesoBruto);
          let targetQty = currentQty;
          if (newUnit === 'M2') targetQty = convs.m2;
          else if (newUnit === 'CJ') targetQty = convs.cajas;
          else if (newUnit === 'UND') targetQty = convs.unidades;
          else if (newUnit === 'KG') targetQty = convs.pesoKg;

          if (qtyInput) {
            qtyInput.value = String(Math.round(targetQty * 1000) / 1000);
          }

          // Convertir precio
          let priceM2 = 0;
          const areaPorFicha = (largoCm * anchoCm) / 10000;
          const areaPorCaja = areaPorFicha * undEmpaque;
          const pesoPorCaja = pesoBruto;

          if (prevUnit === 'M2') {
            priceM2 = currentPrice;
          } else if (prevUnit === 'CJ') {
            priceM2 = areaPorCaja > 0 ? (currentPrice / areaPorCaja) : currentPrice;
          } else if (prevUnit === 'UND') {
            priceM2 = areaPorFicha > 0 ? (currentPrice / areaPorFicha) : currentPrice;
          } else if (prevUnit === 'KG') {
            const pesoPorM2 = areaPorCaja > 0 ? (pesoPorCaja / areaPorCaja) : 0;
            priceM2 = pesoPorM2 > 0 ? (currentPrice * pesoPorM2) : currentPrice;
          }

          let targetPrice = priceM2;
          if (newUnit === 'M2') {
            targetPrice = priceM2;
          } else if (newUnit === 'CJ') {
            targetPrice = priceM2 * areaPorCaja;
          } else if (newUnit === 'UND') {
            targetPrice = priceM2 * areaPorFicha;
          } else if (newUnit === 'KG') {
            targetPrice = pesoPorCaja > 0 ? ((priceM2 * areaPorCaja) / pesoPorCaja) : priceM2;
          }

          if (priceInput) {
            priceInput.value = String(Math.round(targetPrice * 100) / 100);
          }

          prevUnit = newUnit;
          window.soRecalcLine(idx);
        });
      }

      if ((window as any).soUpdateStockDisplay) {
        (window as any).soUpdateStockDisplay(idx, productId);
      }
      if (typeof (window as any).soUpdateLineLotBadge === 'function') {
        (window as any).soUpdateLineLotBadge(idx);
      }
    }, 20);

    window.soRecalcLine(idx);
  };

  // --- Buscador Global de Productos (único, con navegación por teclado) ---
  function initSoGlobalProductSearch() {
    const input = document.getElementById('so-prod-search-global') as HTMLInputElement;
    const dropdown = document.getElementById('so-prod-results-global');
    if (!input || !dropdown) return;

    let highlighted = -1;

    const renderResults = (filtered: any[]) => {
      if (!filtered.length) {
        dropdown.innerHTML = '<div class="px-4 py-3 text-xs text-gray-400"><i class="fas fa-box-open mr-1"></i>Sin resultados para esta búsqueda.</div>';
        return;
      }
      dropdown.innerHTML = filtered.map((p: any, i: number) => {
        const stockRow = currentWhStock.find((s: any) => s.product_id === p.id);
        const stockQty = stockRow ? Number(stockRow.qty_on_hand || 0) : 0;
        const whId = (document.getElementById('so-warehouse') as HTMLSelectElement)?.value;
        const whName = warehouses.find((w: any) => w.id === whId)?.name || 'Sin bodega';
        const stockText = whId ? `${(window as any).fmtN(stockQty)} en ${whName}` : 'Selecciona bodega';
        const stockColor = stockQty > 0 ? 'color:#059669;background:#ECFDF5' : 'color:#9CA3AF;background:#F3F4F6';
        
        return `
          <button type="button"
            id="so-gsr-item-${i}"
            data-prod-idx="${i}"
            class="w-full text-left px-4 py-2.5 text-xs border-none bg-white cursor-pointer block so-gsr-row"
            style="border-bottom:1px solid #F3F4F6;transition:background .1s"
            onmouseenter="window.soGlobalHighlightProduct(${i})"
            onclick="window.soGlobalSelectProduct(${i})">
            <div class="flex items-center justify-between gap-3">
              <div class="flex flex-col min-w-0">
                <div class="flex items-center gap-2">
                  <span class="text-[11px] font-extrabold flex-shrink-0" style="color:#7C3AED;background:#EDE9FE;border-radius:4px;padding:1px 6px">${(window as any).esc(p.code || 'S/C')}</span>
                  <span class="text-gray-700 truncate">${(window as any).esc(p.name)}</span>
                </div>
                <div class="text-[10px] text-gray-500 mt-0.5 flex items-center gap-1.5">
                  <span style="font-size:9px;font-weight:700;padding:1px 5px;border-radius:4px;${stockColor}">${(window as any).esc(stockText)}</span>
                </div>
              </div>
              <div class="flex items-center gap-3 flex-shrink-0 text-right">
                <span class="text-[10px] px-1.5 py-0.5 rounded font-bold" style="background:#EDE9FE;color:#7C3AED">IVA ${p.iva_rate ?? 19}%</span>
                <span class="font-extrabold text-blue-600 text-xs">${(window as any).fmt(p.sales_price || p.base_price || 0)}</span>
              </div>
            </div>
          </button>
        `;
      }).join('');
      highlighted = -1;
      (window as any).__soGlobalFilteredProds = filtered;
    };

    const highlightItem = (idx: number, items: NodeListOf<Element>) => {
      items.forEach((el: any) => { el.style.background = ''; el.style.fontWeight = ''; });
      if (idx >= 0 && idx < items.length) {
        (items[idx] as any).style.background = '#EEF4FF';
        (items[idx] as any).scrollIntoView({ block: 'nearest' });
      }
    };

    (window as any).soGlobalHighlightProduct = function(idx: number) {
      highlighted = idx;
      const items = dropdown.querySelectorAll('.so-gsr-row');
      highlightItem(idx, items);
    };

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.style.display = 'none';
        return;
      }
      const filtered = products.filter((p: any) => `${p.name} ${p.code} ${p.ean_code || ''}`.toLowerCase().includes(q)).slice(0, 40);
      renderResults(filtered);
      dropdown.style.display = 'block';
    });

    input.addEventListener('focus', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.style.display = 'none';
        return;
      }
      const filtered = products.filter((p: any) => `${p.name} ${p.code}`.toLowerCase().includes(q)).slice(0, 40);
      renderResults(filtered);
      dropdown.style.display = 'block';
    });

    input.addEventListener('keydown', (ev: KeyboardEvent) => {
      const items = dropdown.querySelectorAll('.so-gsr-row');
      if (ev.key === 'ArrowDown') { ev.preventDefault(); highlighted = Math.min(highlighted + 1, items.length - 1); highlightItem(highlighted, items); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); highlighted = Math.max(highlighted - 1, 0); highlightItem(highlighted, items); }
      else if (ev.key === 'Enter') {
        ev.preventDefault();
        if (!input.value.trim()) {
          return; // No agregar si el campo de búsqueda está vacío
        }
        if (highlighted >= 0) {
          window.soGlobalSelectProduct(highlighted);
        } else if (items.length > 0) {
          window.soGlobalSelectProduct(0);
        }
      } else if (ev.key === 'Escape') {
        dropdown.style.display = 'none';
      }
    });

    input.addEventListener('blur', () => setTimeout(() => { dropdown.style.display = 'none'; }, 200));

    // Prevenir pérdida de foco al hacer click en el dropdown
    dropdown.addEventListener('mousedown', (ev: MouseEvent) => {
      ev.preventDefault();
    });
  }

  (window as any).soGlobalSelectProduct = async function(idx: number) {
    const filtered: any[] = (window as any).__soGlobalFilteredProds || [];
    const prod = filtered[idx];
    if (!prod) return;
    const added = await (window as any).addSoInvoiceLine(prod, null);
    if (added === false) return;
    const input = document.getElementById('so-prod-search-global') as HTMLInputElement;
    const dropdown = document.getElementById('so-prod-results-global');
    if (input) { input.value = ''; input.focus(); }
    if (dropdown) dropdown.style.display = 'none';
    // Scroll al fondo de la tabla para ver la línea recién añadida
    const tableWrap = document.querySelector('#so-lines-table')?.closest('div[style*="overflow"]') as HTMLElement;
    if (tableWrap) setTimeout(() => { tableWrap.scrollTop = tableWrap.scrollHeight; }, 50);
  };

  // Carga líneas existentes (modo edición)
  if (existingLines.length) {
    existingLines.forEach((l: any) => {
      const match = products.find((p: any) => p.id === l.product_id) || l.expand?.product_id;
      (window as any).addSoInvoiceLine(match || null, l);
    });
    window.soRecalcLine(0);
  }

  // --- Persistencia Temporal (Borrador Autónomo) ---
  function getSoFormCurrentState() {
    const customerId = (document.getElementById('so-supplier') as HTMLInputElement)?.value || '';
    const customerSearch = (document.getElementById('so-supplier-search') as HTMLInputElement)?.value || '';
    const date = (document.getElementById('so-date') as HTMLInputElement)?.value || '';
    const creditDays = (document.getElementById('so-credit-days') as HTMLInputElement)?.value || '0';
    const due = (document.getElementById('so-due-date') as HTMLInputElement)?.value || '';
    const payForm = (document.getElementById('so-payment-form') as HTMLSelectElement)?.value || '';
    const payDianCode = (document.getElementById('so-payment-dian-code') as HTMLSelectElement)?.value || '';
    const payMethod = payForm === '2' ? 'CREDITO' : (payDianCode === '10' ? 'EFECTIVO' : 'TRANSFERENCIA');
    const warehouseId = (document.getElementById('so-warehouse') as HTMLSelectElement)?.value || '';
    const txTypeId = (document.getElementById('so-tx-type') as HTMLSelectElement)?.value || '';
    const sellerId = (document.getElementById('so-seller') as HTMLSelectElement)?.value || '';
    let notes = (document.getElementById('so-notes') as HTMLInputElement)?.value || '';
    const specialOpPayload = (window as any).soGetSpecialOpPayload ? (window as any).soGetSpecialOpPayload(false) : '';
    if (specialOpPayload) {
      notes = `${specialOpPayload} ${notes}`.trim();
    }
    const salesOrderId = (document.getElementById('so-sales-order-id') as HTMLInputElement)?.value || '';
    const dianConcept = (document.getElementById('so-dian-concept') as HTMLSelectElement)?.value || '';
    const poNumber = (document.getElementById('so-po-number') as HTMLInputElement)?.value || '';
    const remisionNumber = (document.getElementById('so-remision-number') as HTMLInputElement)?.value || '';
    const orderNumberDisplay = (document.getElementById('so-order-number-display') as HTMLInputElement)?.value || '';

    const retMode = (window as any).__soRetMode || 'header';
    const retRuleRenta = (document.getElementById('so-hdr-ret-rule-renta') as HTMLSelectElement)?.value || '';
    const retRuleIca = (document.getElementById('so-hdr-ret-rule-ica') as HTMLSelectElement)?.value || '';
    const retRuleIva = (document.getElementById('so-hdr-ret-rule-iva') as HTMLSelectElement)?.value || '';

    const tableRows = document.querySelectorAll('#so-lines-body tr');
    const lines: any[] = [];
    tableRows.forEach((row: any) => {
      const idParts = row.id.split('-');
      const idx = idParts[idParts.length - 1];

      const prodId = (document.getElementById(`sol-prod-id-${idx}`) as HTMLInputElement)?.value;
      const nameEl = row.querySelector('span.truncate');
      const prodName = nameEl ? nameEl.textContent || '' : '';

      const qty = parseFloat((document.getElementById(`sol-qty-${idx}`) as HTMLInputElement)?.value || '0') || 0;
      const price = parseFloat((document.getElementById(`sol-price-${idx}`) as HTMLInputElement)?.value || '0') || 0;
      const ivaRate = parseFloat((document.getElementById(`sol-iva-${idx}`) as HTMLSelectElement)?.value || '0') || 0;
      const discPct = parseFloat((document.getElementById(`sol-disc-${idx}`) as HTMLInputElement)?.value || '0') || 0;
      const retRuleId = (document.getElementById(`sol-ret-rule-${idx}`) as HTMLSelectElement)?.value || '';

      if (!prodId) return;

      const soConfig = (window as any).__soConfig || {};
      const isTaxIn = !!soConfig.operational?.prices_include_iva;
      const unitPriceDb = isTaxIn ? (price / (1 + ivaRate / 100)) : price;

      // Conversión de cantidades y precios de vuelta a la unidad base de inventario
      const baseUnit = (row.dataset.baseUnit || 'UND').toUpperCase();
      const largoCm = parseFloat(row.dataset.largoCm || '0') || 0;
      const anchoCm = parseFloat(row.dataset.anchoCm || '0') || 0;
      const undEmpaque = parseFloat(row.dataset.undEmpaque || '0') || 0;
      const pesoBruto = parseFloat(row.dataset.pesoBruto || '0') || 0;
      const hasConversions = row.dataset.hasConversions === 'true';

      const unitSelect = document.getElementById(`sol-unit-${idx}`) as HTMLSelectElement;
      const selectedUnit = unitSelect ? unitSelect.value : baseUnit;

      let finalQty = qty;
      let finalPrice = unitPriceDb;
      let descriptionText = '';

      if (hasConversions && selectedUnit !== baseUnit) {
        const convs = convertQtyToUnits(qty, selectedUnit, baseUnit, largoCm, anchoCm, undEmpaque, pesoBruto);
        finalQty = convs.baseQty;

        const areaPorFicha = (largoCm * anchoCm) / 10000;
        const areaPorCaja = areaPorFicha * undEmpaque;

        let priceInBase = unitPriceDb;
        if (selectedUnit === 'M2') {
          if (baseUnit === 'UND') priceInBase = unitPriceDb * areaPorFicha;
          else if (baseUnit === 'CJ') priceInBase = unitPriceDb * areaPorCaja;
          else if (baseUnit === 'KG') {
            const pesoPorM2 = areaPorCaja > 0 ? (pesoBruto / areaPorCaja) : 0;
            priceInBase = pesoPorM2 > 0 ? (unitPriceDb / pesoPorM2) : unitPriceDb;
          }
        } else if (selectedUnit === 'CJ') {
          if (baseUnit === 'M2') priceInBase = areaPorCaja > 0 ? (unitPriceDb / areaPorCaja) : unitPriceDb;
          else if (baseUnit === 'UND') priceInBase = undEmpaque > 0 ? (unitPriceDb / undEmpaque) : unitPriceDb;
          else if (baseUnit === 'KG') priceInBase = pesoBruto > 0 ? (unitPriceDb / pesoBruto) : unitPriceDb;
        } else if (selectedUnit === 'UND') {
          if (baseUnit === 'M2') priceInBase = areaPorFicha > 0 ? (unitPriceDb / areaPorFicha) : unitPriceDb;
          else if (baseUnit === 'CJ') priceInBase = unitPriceDb * undEmpaque;
          else if (baseUnit === 'KG') {
            const pesoPorFicha = undEmpaque > 0 ? (pesoBruto / undEmpaque) : 0;
            priceInBase = pesoPorFicha > 0 ? (unitPriceDb / pesoPorFicha) : unitPriceDb;
          }
        } else if (selectedUnit === 'KG') {
          const pesoPorCaja = pesoBruto;
          if (baseUnit === 'M2') {
            priceInBase = areaPorCaja > 0 ? ((unitPriceDb * pesoPorCaja) / areaPorCaja) : unitPriceDb;
          } else if (baseUnit === 'CJ') {
            priceInBase = unitPriceDb * pesoPorCaja;
          } else if (baseUnit === 'UND') {
            priceInBase = undEmpaque > 0 ? ((unitPriceDb * pesoPorCaja) / undEmpaque) : unitPriceDb;
          }
        }
        finalPrice = priceInBase;
        descriptionText = `[Facturado: ${qty} ${selectedUnit} a ${(window as any).fmt(price)}/${selectedUnit}]`;
      }

      const isLoss = !!(document.getElementById(`sol-is-loss-${idx}`) as HTMLInputElement)?.checked;

      const lotId = (document.getElementById(`sol-lot-id-${idx}`) as HTMLInputElement)?.value || '';
      const lotNumber = (document.getElementById(`sol-lot-number-${idx}`) as HTMLInputElement)?.value || '';
      const palletId = (document.getElementById(`sol-pallet-id-${idx}`) as HTMLInputElement)?.value || '';
      const palletCode = (document.getElementById(`sol-pallet-code-${idx}`) as HTMLInputElement)?.value || '';
      const boxesQty = parseFloat((document.getElementById(`sol-boxes-qty-${idx}`) as HTMLInputElement)?.value || '0') || 0;

      lines.push({
        product_id: prodId,
        _name: prodName,
        qty: finalQty,
        unit_price: finalPrice,
        iva_rate: ivaRate,
        discount_pct: discPct,
        ret_rule_id: retRuleId,
        description: descriptionText,
        is_loss: isLoss,
        lot_id: lotId || null,
        lot_number: lotNumber || '',
        pallet_id: palletId || null,
        pallet_code: palletCode || '',
        boxes_qty: boxesQty,
        warehouse_id: (document.getElementById(`sol-wh-${idx}`) as HTMLSelectElement)?.value || null,
      });
    });

    const currentInvId = (document.getElementById('so-invoice-id') as HTMLInputElement)?.value || null;
    const currentInvNum = currentInvId 
      ? ((document.getElementById('so-invoice-number') as HTMLInputElement)?.value || (document.getElementById('so-consecutivo-display') as HTMLInputElement)?.value || '')
      : '';

    return {
      inv: {
        id: currentInvId,
        number: currentInvNum,
        customer_id: customerId,
        customer_search: customerSearch,
        date,
        credit_days: creditDays,
        due_date: due,
        payment_method: payMethod,
        warehouse_id: warehouseId,
        tx_type_id: txTypeId,
        seller_id: sellerId,
        notes,
        sales_order_id: salesOrderId,
        dian_concept: dianConcept,
        po_number: poNumber,
        remision_number: remisionNumber,
        _sales_order_number: orderNumberDisplay,
        ret_rule_renta_id: retRuleRenta,
        ret_rule_ica_id: retRuleIca,
        ret_rule_iva_id: retRuleIva,
        ret_mode: retMode,
      },
      lines
    };
  }

  (window as any).soSaveTempState = function() {
    if (!document.getElementById('so-supplier-search')) {
      return; // El formulario de ventas no está en el DOM (se abrió otro modal)
    }
    if (!invoiceId && !preloadedOrderId && !noteConfig) {
      const state = getSoFormCurrentState();
      localStorage.setItem('__soTempState', JSON.stringify(state));
    }
  };

  // Delegar eventos para autoguardar en cambios dentro del modal
  const formWrap = document.getElementById('so-supplier-search-wrap')?.closest('.space-y-4');
  if (formWrap) {
    const triggerSave = () => {
      if (typeof (window as any).soSaveTempState === 'function') {
        (window as any).soSaveTempState();
      }
    };
    formWrap.addEventListener('input', triggerSave);
    formWrap.addEventListener('change', triggerSave);
  }

  // Configurar eventos del modal
  document.getElementById('btn-save-so')?.addEventListener('click', () => saveInvoiceDraftWrapper(invoiceId, onDone, inv, existingLines));

  const handleResetDraft = () => {
    (window as any).confirmDialog(
      'Limpiar Formulario de Factura',
      '¿Deseas descartar el borrador temporal guardado en este equipo e iniciar una nueva factura desde cero?',
      async () => {
        localStorage.removeItem('__soTempState');
        (window as any).soSaveTempState = null;
        (window as any).showToast('Borrador temporal eliminado. Formulario reiniciado.', 'info');
        await openSalesForm(null, onDone);
      }
    );
  };

  document.getElementById('btn-reset-so-draft')?.addEventListener('click', handleResetDraft);
  document.getElementById('btn-banner-reset-so')?.addEventListener('click', handleResetDraft);

  initSoGlobalProductSearch();
  window.soSuggestDueDate();
  window.soUpdateConsecutivoPreview();
  window.soSetRetMode((window as any).__soRetMode === 'line');

  // Detectar si una factura borrador existente tiene consecutivo rezagado frente a la resolución DIAN vigente
  const checkLaggingConsecutive = () => {
    const banner = document.getElementById('so-lagging-consecutivo-banner');
    if (!banner || !invoiceId || !inv?.number || inv?.status !== 'draft') return;

    const invNumMatch = String(inv.number || '').match(/(\d+)$/);
    const invPrefixMatch = String(inv.number || '').match(/^([A-Za-z]+)-/);
    const invNumVal = invNumMatch ? parseInt(invNumMatch[1], 10) : 0;
    const invPrefix = invPrefixMatch ? invPrefixMatch[1].toUpperCase() : '';
    if (!invNumVal) return;

    const resolutions: any[] = (window as any).__soResolutionsCache || [];
    const activeRes = resolutions.find((r: any) => r.active && (!invPrefix || String(r.prefix || '').toUpperCase() === invPrefix));
    if (!activeRes) return;

    const resCurrent = Number(activeRes.current_number || 0);
    if (invNumVal < resCurrent) {
      const nextAvailable = resCurrent + 1;
      const pfx = activeRes.prefix ? `${String(activeRes.prefix).toUpperCase()}-` : '';
      const nextFormatted = `${pfx}${String(nextAvailable).padStart(8, '0')}`;
      banner.classList.remove('hidden');
      banner.innerHTML = `
        <div class="flex items-start gap-2">
          <i class="fas fa-triangle-exclamation text-amber-600 text-sm mt-0.5"></i>
          <div>
            <strong>Consecutivo rezagado (${(window as any).esc(inv.number)}):</strong>
            La resolución DIAN actual va en <strong>${resCurrent}</strong>. Por normativa DIAN (secuencialidad y regla FAD09e), para firmarla hoy debes actualizarla al consecutivo vigente (<strong>${(window as any).esc(nextFormatted)}</strong>).
          </div>
        </div>
        <button type="button" id="btn-so-reassign-consecutivo" class="btn btn-sm bg-amber-600 hover:bg-amber-700 text-white border-0 whitespace-nowrap self-start sm:self-center">
          <i class="fas fa-arrow-up-right-from-square mr-1"></i> Reasignar a ${(window as any).esc(nextFormatted)}
        </button>
      `;

      document.getElementById('btn-so-reassign-consecutivo')?.addEventListener('click', async () => {
        const btnReassign = document.getElementById('btn-so-reassign-consecutivo') as HTMLButtonElement;
        if (btnReassign) {
          btnReassign.disabled = true;
          btnReassign.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Reasignando...';
        }
        try {
          const res = await (window as any).pb.send('/api/dian/reassign-consecutive', {
            method: 'POST',
            body: JSON.stringify({ invoiceId: inv.id }),
            headers: { 'Content-Type': 'application/json' }
          });
          if (res?.success && res?.newNumber) {
            inv.number = res.newNumber;
            const dispEl = document.getElementById('so-consecutivo-display') as HTMLInputElement;
            const hidEl = document.getElementById('so-invoice-number') as HTMLInputElement;
            if (dispEl) dispEl.value = res.newNumber;
            if (hidEl) hidEl.value = res.newNumber;
            await (window as any).API.logAudit('UPDATE', 'Invoice', inv.id, `Reasignado consecutivo rezagado ${res.oldNumber} -> ${res.newNumber}`);
            banner.classList.add('hidden');
            (window as any).showToast(`Consecutivo actualizado de ${res.oldNumber} a ${res.newNumber}. Ya puedes editar y firmar.`, 'success', 6000);
          } else {
            throw new Error(res?.message || 'No se pudo reasignar el consecutivo.');
          }
        } catch (err: any) {
          (window as any).showToast(err?.message || 'Error al reasignar consecutivo.', 'error');
          if (btnReassign) {
            btnReassign.disabled = false;
            btnReassign.innerHTML = `<i class="fas fa-arrow-up-right-from-square mr-1"></i> Reasignar a ${(window as any).esc(nextFormatted)}`;
          }
        }
      });
    }
  };
  checkLaggingConsecutive();
  if (typeof (window as any).soUpdateSaveButton === 'function') {
    (window as any).soUpdateSaveButton();
  }

  if ((window as any).__soSelectCustomerAfterLoad) {
    const sel = (window as any).__soSelectCustomerAfterLoad;
    (window as any).__soSelectCustomerAfterLoad = null;
    (window as any).selectSoSupplier(sel.id, sel.text);
    (window as any).showToast('Cliente creado y seleccionado en la venta.', 'success');
  }
}

// window.soSuggestDueDate está definido globalmente arriba.

let _isSavingSalesInvoice = false;
// --- Persistencia Borrador Factura ---
async function saveInvoiceDraftWrapper(invoiceId: string | null, onDone: any = null, inv: any = null, existingLines: any[] = []) {
  if (_isSavingSalesInvoice) return;
  _isSavingSalesInvoice = true;
  const btn = document.getElementById('btn-save-so') as HTMLButtonElement;
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
  }
  try {
  const soConfig = await getSalesConfig();
  const isMultiWhEnabled = soConfig.operational?.enable_multi_warehouse_billing === true;
  const warehouses: any[] = (window as any).__soWarehousesCache || (await (window as any).API.getWarehouses(true).catch(() => []));
  if (btn) {
    btn.innerHTML = soConfig.operational.immediate_posting
      ? '<i class="fas fa-spinner fa-spin"></i> Contabilizando...'
      : '<i class="fas fa-spinner fa-spin"></i> Guardando...';
  }
    const customerId = (document.getElementById('so-supplier') as HTMLInputElement)?.value;
    const date = (document.getElementById('so-date') as HTMLInputElement)?.value;
    const due = (document.getElementById('so-due-date') as HTMLInputElement)?.value;
    
    const payForm = (document.getElementById('so-payment-form') as HTMLSelectElement)?.value || '1';
    const payDianCode = (document.getElementById('so-payment-dian-code') as HTMLSelectElement)?.value || '10';
    // Map to legacy payMethod for compatibility:
    const payMethod = payForm === '2' ? 'CREDITO' : (payDianCode === '10' ? 'EFECTIVO' : 'TRANSFERENCIA');

    let warehouseId = (document.getElementById('so-warehouse') as HTMLSelectElement)?.value || '';
    if (!warehouseId && warehouses.length === 1) {
      warehouseId = warehouses[0].id;
    }
    const txTypeId = (document.getElementById('so-tx-type') as HTMLSelectElement)?.value;
    const domInvoiceId = (document.getElementById('so-invoice-id') as HTMLInputElement)?.value || null;
    const effectiveInvoiceId = invoiceId || domInvoiceId;

    const isElectronicEl = document.getElementById('so-is-electronic') as HTMLInputElement;
    const isElectronic = isElectronicEl ? isElectronicEl.checked : (txTypeId && (window as any).__soTxTypesCache?.find((t: any) => t.id === txTypeId)?.prefix === 'FV');
    const sellerId = (document.getElementById('so-seller') as HTMLSelectElement)?.value || null;
    const pendingDelivery = !!(document.getElementById('so-pending-delivery') as HTMLInputElement)?.checked;
    let notes = (document.getElementById('so-notes') as HTMLInputElement)?.value || '';

    const specialOpPayload = (window as any).soGetSpecialOpPayload ? (window as any).soGetSpecialOpPayload(true) : '';
    if (specialOpPayload) {
      notes = `${specialOpPayload} ${notes}`.trim();
    }

    const dianConcept = document.getElementById('so-dian-concept') as HTMLSelectElement;
    const isSinRef = (document.getElementById('so-dian-sin-ref') as HTMLInputElement)?.checked;
    if (dianConcept && !dianConcept.value) {
      throw new Error('Debes seleccionar el concepto de corrección DIAN.');
    }
    if (dianConcept && dianConcept.value) {
      notes = `[Ajuste DIAN: ${dianConcept.value}] ` + notes;
    }
    if (isSinRef) {
      if (dianConcept && ['1', '2', '4', '6'].includes(dianConcept.value)) {
        throw new Error('Para Notas SIN referencia a factura previa, la DIAN solo permite el concepto "5 - Otros" o "3 - Rebaja total". Por favor ajusta el concepto de ajuste.');
      }
      notes = `[SIN_REFERENCIA] ` + notes;
    }

    if (!customerId) throw new Error('Debes seleccionar un cliente.');
    if (!date) throw new Error('La fecha de emisión es obligatoria.');
    if (!payMethod) throw new Error('Selecciona la forma de pago.');
    // Se valida más abajo después de calcular gross y retTotal
    if (!txTypeId) throw new Error('Selecciona el tipo de comprobante.');

    const tableRows = document.querySelectorAll('#so-lines-body tr');
    const lines: any[] = [];
    let totalDiscount = 0;

    const isTaxIn = !!soConfig.operational.prices_include_iva;

    tableRows.forEach((row: any, lineIdx: number) => {
      const idParts = row.id.split('-');
      const idx = idParts[idParts.length - 1];

      const prodId = (document.getElementById(`sol-prod-id-${idx}`) as HTMLInputElement)?.value;
      const rawLineWhId = (document.getElementById(`sol-wh-${idx}`) as HTMLSelectElement)?.value;
      const lineWhId = rawLineWhId || warehouseId || (warehouses.length === 1 ? warehouses[0].id : null);
      const qty = parseFloat((document.getElementById(`sol-qty-${idx}`) as HTMLInputElement)?.value || '0') || 0;
      const price = parseFloat((document.getElementById(`sol-price-${idx}`) as HTMLInputElement)?.value || '0') || 0;
      const ivaRate = parseFloat((document.getElementById(`sol-iva-${idx}`) as HTMLInputElement)?.value || '0') || 0;
      const discPct = parseFloat((document.getElementById(`sol-disc-${idx}`) as HTMLInputElement)?.value || '0') || 0;
      const retRuleId = (window as any).__soRetMode === 'line' ? ((document.getElementById(`sol-ret-rule-${idx}`) as HTMLSelectElement)?.value || '') : '';

      if (!prodId) throw new Error(`Fila ${lineIdx + 1}: selecciona un producto.`);
      if (qty <= 0) throw new Error(`Fila ${lineIdx + 1}: la cantidad debe ser mayor que cero.`);

      const prodsCache = (window as any).__soProductsCache || [];
      const prodObj = prodsCache.find((p: any) => p.id === prodId);
      const isService = prodObj && (String(prodObj.type || '').toUpperCase() === 'SERVICIO' || prodObj.is_service === true);
      if (!isService && !lineWhId) {
        throw new Error(`Fila ${lineIdx + 1}: debes seleccionar la bodega origen (despacho) para "${prodObj?.name || 'este producto'}".`);
      }

      const roundDec = (v: number) => typeof (window as any).roundDecimals === 'function'
        ? (window as any).roundDecimals(v)
        : Math.round((v + Number.EPSILON) * 100) / 100;

      let subtotal, iva_amount, total, storedPrice, lineDiscountAmt;
      if (isTaxIn) {
        const lineTotalGross = roundDec(qty * price);
        const lineTotalDisc = roundDec(lineTotalGross * (discPct / 100));
        const lineTotalNet = roundDec(lineTotalGross - lineTotalDisc);
        
        subtotal = roundDec(lineTotalNet / (1 + ivaRate / 100));
        iva_amount = roundDec(lineTotalNet - subtotal);
        total = roundDec(lineTotalNet);
        storedPrice = roundDec(price / (1 + ivaRate / 100));
        lineDiscountAmt = roundDec(lineTotalDisc / (1 + ivaRate / 100));
      } else {
        const lineGross = roundDec(qty * price);
        const lineDisc = roundDec(lineGross * (discPct / 100));
        
        subtotal = roundDec(lineGross - lineDisc);
        iva_amount = roundDec(subtotal * (ivaRate / 100));
        total = roundDec(subtotal + iva_amount);
        storedPrice = roundDec(price);
        lineDiscountAmt = roundDec(lineDisc);
      }

      totalDiscount = roundDec(totalDiscount + lineDiscountAmt);

      const isLoss = !!(document.getElementById(`sol-is-loss-${idx}`) as HTMLInputElement)?.checked;

      const lotId = (document.getElementById(`sol-lot-id-${idx}`) as HTMLInputElement)?.value || '';
      const lotNumber = (document.getElementById(`sol-lot-number-${idx}`) as HTMLInputElement)?.value || '';
      const palletId = (document.getElementById(`sol-pallet-id-${idx}`) as HTMLInputElement)?.value || '';
      const palletCode = (document.getElementById(`sol-pallet-code-${idx}`) as HTMLInputElement)?.value || '';
      const boxesQty = parseFloat((document.getElementById(`sol-boxes-qty-${idx}`) as HTMLInputElement)?.value || '0') || 0;
      const lineComment = (document.getElementById(`sol-comment-${idx}`) as HTMLInputElement)?.value.trim() || '';
      const prodName = prodObj?.name || 'Producto';
      const finalLineDesc = lineComment ? `${prodName} — ${lineComment}` : prodName;

      lines.push({
        product_id: prodId,
        warehouse_id: lineWhId,
        description: finalLineDesc,
        item_notes: lineComment,
        qty: roundDec(qty),
        unit_price: storedPrice,
        iva_rate: ivaRate,
        iva_amount: roundDec(iva_amount),
        subtotal: roundDec(subtotal),
        total: roundDec(total),
        discount_rate: discPct,
        discount_pct: discPct,
        ret_rule_id: retRuleId,
        is_loss: isLoss,
        lot_id: lotId || null,
        lot_number: lotNumber || '',
        pallet_id: palletId || null,
        pallet_code: palletCode || '',
        boxes_qty: boxesQty,
      });
    });

    if (!lines.length) throw new Error('Agrega al menos una línea de venta.');

    // Validar existencias disponibles por (producto + bodega) si stock negativo no está permitido
    const allowNegative = (window as any).__soConfig?.operational?.allow_negative_stock === true;
    const prodsCache = (window as any).__soProductsCache || [];
    const txTypesCache = (window as any).__soTxTypesCache || [];
    const selectedTxType = txTypesCache.find((t: any) => t.id === txTypeId);
    const isNC = (selectedTxType?.code === 'NC') || (selectedTxType?.prefix === 'NC') || ((window as any).__soNoteConfig?.type === 'NC');

    if (!allowNegative && !isNC) {
      // Agrupar cantidades solicitadas por producto y bodega
      const qtyByProdWh: Record<string, number> = {};
      lines.forEach(l => {
        if (l.product_id) {
          const wId = l.warehouse_id || warehouseId || '';
          const key = `${l.product_id}_${wId}`;
          qtyByProdWh[key] = (qtyByProdWh[key] || 0) + Number(l.qty || 0);
        }
      });

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const prodObj = (prodsCache || []).find((p: any) => p.id === line.product_id);
        const isService = prodObj && (String(prodObj.type || '').toUpperCase() === 'SERVICIO' || prodObj.is_service === true);
        if (!isService && line.product_id) {
          const lWhId = line.warehouse_id || warehouseId;
          const key = `${line.product_id}_${lWhId || ''}`;
          let availableStock = 0;
          let whName = 'la bodega seleccionada';

          if (lWhId) {
            const stockRows = await (window as any).API.getInventoryStock({ warehouseId: lWhId, productId: line.product_id }).catch(() => []);
            const stockRow = stockRows.find((s: any) => s.product_id === line.product_id);
            availableStock = stockRow ? Number(stockRow.qty_on_hand || 0) : 0;
            whName = (warehouses || []).find((w: any) => w.id === lWhId)?.name || 'la bodega seleccionada';
          } else {
            const stockRows = await (window as any).API.getInventoryStock({ productId: line.product_id }).catch(() => []);
            availableStock = stockRows.reduce((sum: number, s: any) => sum + Number(s.qty_on_hand || 0), 0);
            whName = 'todas las bodegas';
          }

          // Si estamos editando una factura existente, sumar las cantidades previamente asociadas
          if (effectiveInvoiceId && existingLines && existingLines.length > 0) {
            const origQty = existingLines
              .filter((el: any) => el.product_id === line.product_id && (el.warehouse_id || inv?.warehouse_id) === lWhId)
              .reduce((sum: number, el: any) => sum + Number(el.qty || 0), 0);
            availableStock += origQty;
          }

          const totalReqQty = qtyByProdWh[key] || line.qty;
          if (totalReqQty > availableStock + 0.0001) {
            throw new Error(`Fila ${i + 1}: La cantidad solicitada para "${prodObj?.name || 'Producto'}" (${(window as any).fmtN(totalReqQty)} unds) supera las existencias disponibles (${(window as any).fmtN(availableStock)} unds) en ${whName}.`);
          }
        }
      }
    }

    const roundDec = (v: number) => typeof (window as any).roundDecimals === 'function'
      ? (window as any).roundDecimals(v)
      : Math.round((v + Number.EPSILON) * 100) / 100;

    // Calcula retenciones finales
    let retTotal = 0;
    let retRuleRenta = '';
    let retRuleIca = '';
    let retRuleIva = '';

    if ((window as any).__soRetMode === 'line') {
      lines.forEach(l => {
        if (l.ret_rule_id && (window as any).__soRetRulesCache) {
          const rule = (window as any).__soRetRulesCache.find((r: any) => r.id === l.ret_rule_id);
          if (rule && (isNC || l.subtotal >= rule.min_base)) {
            retTotal = roundDec(retTotal + (l.subtotal * (rule.rate / 100)));
          }
        }
      });
    } else {
      retRuleRenta = (document.getElementById('so-hdr-ret-rule-renta') as HTMLSelectElement)?.value || '';
      retRuleIca = (document.getElementById('so-hdr-ret-rule-ica') as HTMLSelectElement)?.value || '';
      retRuleIva = (document.getElementById('so-hdr-ret-rule-iva') as HTMLSelectElement)?.value || '';
      const subtotalSum = roundDec(lines.reduce((s, l) => s + l.subtotal, 0));
      const ivaSum = roundDec(lines.reduce((s, l) => s + l.iva_amount, 0));
      const totalSum = roundDec(subtotalSum + ivaSum);

      const applyHdrRetRule = (ruleId: string, kind: 'renta' | 'ica' | 'iva') => {
        if (!ruleId || !(window as any).__soRetRulesCache) return;
        const r = (window as any).__soRetRulesCache.find((x: any) => x.id === ruleId);
        if (!r) return;
        const base = kind === 'iva' ? ivaSum : (String(r.base_type || '').toUpperCase() === 'TOTAL' ? totalSum : subtotalSum);
        if (isNC || base >= (r.min_base || 0)) retTotal = roundDec(retTotal + (base * (r.rate / 100)));
      };
      applyHdrRetRule(retRuleRenta, 'renta');
      applyHdrRetRule(retRuleIca, 'ica');
      applyHdrRetRule(retRuleIva, 'iva');
    }

    const subtotal = roundDec(lines.reduce((s, l) => s + l.subtotal, 0));
    const iva_total = roundDec(lines.reduce((s, l) => s + l.iva_amount, 0));
    const gross = roundDec(subtotal + iva_total);
    const retTotalRounded = roundDec(retTotal);
    const payableTotal = roundDec(gross - retTotalRounded);

    let bankAccountId = null;
    let paymentSplit = null;

    if (payMethod === 'TRANSFERENCIA') {
      bankAccountId = (document.getElementById('so-bank-account') as HTMLSelectElement)?.value || null;
      if (!bankAccountId) throw new Error('Selecciona la cuenta bancaria de destino.');
    } else if (payMethod === 'MIXTO') {
      const efec = roundDec(parseFloat((document.getElementById('so-mixed-efectivo') as HTMLInputElement)?.value || '0') || 0);
      const trans = roundDec(parseFloat((document.getElementById('so-mixed-transferencia') as HTMLInputElement)?.value || '0') || 0);
      const cred = roundDec(parseFloat((document.getElementById('so-mixed-credito') as HTMLInputElement)?.value || '0') || 0);
      
      const payableTotalExpected = payableTotal;
      if (Math.abs(payableTotalExpected - (efec + trans + cred)) > 0.01) {
        throw new Error(`La asignación de valores (${(window as any).fmt(efec + trans + cred)}) no coincide con el total a pagar (${(window as any).fmt(payableTotalExpected)}).`);
      }
      
      paymentSplit = JSON.stringify({ EFECTIVO: efec, TRANSFERENCIA: trans, CREDITO: cred });

      if (trans > 0) {
        bankAccountId = (document.getElementById('so-mixed-bank-account') as HTMLSelectElement)?.value || null;
        if (!bankAccountId) throw new Error('Selecciona la cuenta bancaria de destino para la porción de transferencia.');
      }
    }

    // Consecutivo auto-generado o asignado según resolución para facturas nuevas
    let number = '';
    if (effectiveInvoiceId && inv?.number) {
      number = inv.number;
    } else {
      if (typeof (window as any).soUpdateConsecutivoPreview === 'function') {
        (window as any).soUpdateConsecutivoPreview();
      }
      number = (document.getElementById('so-consecutivo-display') as HTMLInputElement)?.value || '';
    }

    const salesOrderId = (document.getElementById('so-sales-order-id') as HTMLInputElement)?.value || null;
    const poNumber = (document.getElementById('so-po-number') as HTMLInputElement)?.value?.trim() || '';
    const remisionNumber = (document.getElementById('so-remision-number') as HTMLInputElement)?.value?.trim() || '';

    // Precalcular comisiones si es histórico
    let commissionRate = 0;
    let commissionAmount = 0;
    if (sellerId) {
      try {
        const commSettingsRaw = await (window as any).API.getSetting('commission_settings_v1');
        const commSettings = commSettingsRaw ? JSON.parse(commSettingsRaw) : { method: 'dinamico' };
        if (commSettings.method === 'historico') {
          const rules = await (window as any).pb.listAll('commission_rules', { filter: 'active=true', sort: 'priority,name' });
          if (lines.length > 0) {
            for (const line of lines) {
              const matchedRule = rules.find((r: any) => r.seller_id === sellerId && r.product_id === line.product_id) ||
                                  rules.find((r: any) => !r.seller_id && r.product_id === line.product_id) ||
                                  rules.find((r: any) => r.seller_id === sellerId && r.type === 'total_sale') ||
                                  rules.find((r: any) => !r.seller_id && r.type === 'total_sale');
              if (matchedRule) {
                commissionAmount += (Number(matchedRule.rate || 0) / 100) * Number(line.subtotal || 0);
              }
            }
          } else {
            const totalRule = rules.find((r: any) => r.seller_id === sellerId && r.type === 'total_sale') ||
                              rules.find((r: any) => !r.seller_id && r.type === 'total_sale');
            if (totalRule) {
              commissionAmount = (Number(totalRule.rate || 0) / 100) * Number(subtotal || 0);
            }
          }
          commissionAmount = roundDec(commissionAmount);
          commissionRate = subtotal > 0 ? roundDec((commissionAmount / subtotal) * 100) : 0;
        }
      } catch (err) {
        console.warn("Fallo al pre-calcular comisión histórica:", err);
      }
    }

    // Resolver sucursal activa o por defecto del usuario
    const activeBranchId = localStorage.getItem('active_branch_id');
    const currentUser = (window as any).pb.currentUser;
    const targetBranchId = (activeBranchId && activeBranchId !== 'TODAS')
      ? activeBranchId
      : (currentUser?.default_branch_id || null);

    const header = {
      number,
      customer_id: customerId,
      warehouse_id: warehouseId || null,
      seller_id: sellerId,
      commission_rate: commissionRate,
      commission_amount: commissionAmount,
      date,
      due_date: due || null,
      notes: notes.trim(),
      payment_method: payMethod,
      payment_form: payForm,
      payment_dian_code: payDianCode,
      bank_account_id: bankAccountId,
      po_number: poNumber,
      remision_number: remisionNumber,
      payment_split: paymentSplit,
      discount_amount: totalDiscount,
      subtotal,
      iva_total,
      ret_total: retTotalRounded,
      total: gross,
      payable_total: payableTotal,
      ret_rule_renta_id: retRuleRenta,
      ret_rule_ica_id: retRuleIca,
      ret_rule_iva_id: retRuleIva,
      ret_mode: (window as any).__soRetMode || 'header',
      parent_invoice_id: (window as any).__soNoteConfig?.originalInvoiceId || inv?.parent_invoice_id || null,
      tx_type_id: txTypeId,
      dian_resolution_id: inv?.dian_resolution_id || null,
      sales_order_id: salesOrderId || null,
      delivery_id: (document.getElementById('so-delivery-id') as HTMLInputElement)?.value || inv?.delivery_id || null,
      cross_doc_ref: inv?.cross_doc_ref || null,
      branch_id: inv?.branch_id || targetBranchId || null,
      third_party_branch_id: (document.getElementById('so-customer-branch') as HTMLSelectElement)?.value || inv?.third_party_branch_id || null,
      has_pending_delivery: pendingDelivery,
      delivery_fulfillment_status: inv?.delivery_fulfillment_status || (pendingDelivery ? 'PENDIENTE' : 'NO_REQUIERE'),
      status: 'draft',
      is_electronic: isElectronic,
      dian_concept: (document.getElementById('so-dian-concept') as HTMLSelectElement)?.value || inv?.dian_concept || null,
      is_loss: (document.getElementById('so-loss-all-chk') as HTMLInputElement)?.checked ?? (inv?.is_loss || false),
    };

    const crmDealId = (document.getElementById('so-crm-deal-id') as HTMLInputElement)?.value || null;
    let savedInvoiceId = effectiveInvoiceId;

    if (effectiveInvoiceId) {
      await (window as any).pb.update('invoices', effectiveInvoiceId, header);
      const oldLines = await (window as any).pb.listAll('invoice_lines', { filter: `invoice_id="${(window as any).pb.escapeFilterValue(effectiveInvoiceId)}"` });
      for (const ol of oldLines) await (window as any).pb.delete('invoice_lines', ol.id);
      for (let i = 0; i < lines.length; i++) {
        const rawLine = lines[i];
        const linePayload: any = {};
        for (const [k, v] of Object.entries(rawLine)) {
          linePayload[k] = (v === '' || v === undefined) ? null : v;
        }
        await (window as any).pb.create('invoice_lines', { invoice_id: effectiveInvoiceId, line_order: i + 1, ...linePayload });
      }
      await (window as any).API.logAudit('UPDATE', 'Invoice', effectiveInvoiceId, `Actualizada factura borrador ${number}`);
      
      if (soConfig.operational.immediate_posting) {
        if (soConfig.operational.dian_dependent_posting && isElectronic) {
          await (window as any).API.validateInvoiceForDianEmit(effectiveInvoiceId);
        }
        await (window as any).API.postInvoice(effectiveInvoiceId);
        if (soConfig.operational.dian_dependent_posting && isElectronic) {
          try {
            (window as any).showToast('Generando y firmando XML UBL 2.1...', 'info');
            const updatedInv = await (window as any).pb.get('invoices', effectiveInvoiceId);
            const res = await (window as any).pb.send('/api/dian/emit', {
              method: 'POST',
              body: JSON.stringify({ txId: updatedInv.tx_id }),
              headers: { 'Content-Type': 'application/json' }
            });
            if (res && res.success) {
              const emailMsg = res.emailSent
                ? ` y correo enviado a ${res.emailTo || 'cliente'}`
                : (res.emailError ? `. Aviso correo: ${res.emailError}` : '');
              (window as any).showToast(`Factura ${number} firmada en DIAN, aprobada${emailMsg}`, res.emailError ? 'warning' : 'success', 7000);
            } else {
              // Revertir contabilización y movimiento de inventario si falla la firma DIAN bajo el parámetro dian_dependent_posting
              await (window as any).API.rollbackInvoicePosting(effectiveInvoiceId, 'revertir_borrador', `Rechazo DIAN: ${res?.dianResponse || 'Error de emisión'}`).catch(() => {});
              await (window as any).pb.update('invoices', effectiveInvoiceId, { status: 'draft', tx_id: '', inv_movement_id: '' });
              (window as any).showToast(`Firma/Envío DIAN rechazado. La contabilización e inventario fueron revertidos y la factura permaneció en BORRADOR: ${res?.dianResponse || 'Error de emisión'}`, 'error');
            }
          } catch (dianErr: any) {
            await (window as any).API.rollbackInvoicePosting(effectiveInvoiceId, 'revertir_borrador', `Error DIAN: ${dianErr.message}`).catch(() => {});
            await (window as any).pb.update('invoices', effectiveInvoiceId, { status: 'draft', tx_id: '', inv_movement_id: '' });
            (window as any).showToast(`Error al emitir a la DIAN. La contabilización e inventario fueron revertidos y la factura permaneció en BORRADOR: ${dianErr.message}`, 'error');
          }
        } else {
          (window as any).showToast(`Factura ${number} guardada y contabilizada exitosamente`, 'success');
        }
      } else {
        (window as any).showToast('Factura comercial borrador actualizada', 'success');
      }
    } else {
      const payload = { ...header };
      if (inv?.dian_resolution_id) {
        (payload as any).dian_resolution_id = inv.dian_resolution_id;
      }
      const newInv = await (window as any).API.createInvoice(payload, lines);
      savedInvoiceId = newInv.id;
      
      if (soConfig.operational.immediate_posting) {
        if (soConfig.operational.dian_dependent_posting && isElectronic) {
          await (window as any).API.validateInvoiceForDianEmit(newInv.id);
        }
        await (window as any).API.postInvoice(newInv.id);
        if (soConfig.operational.dian_dependent_posting && isElectronic) {
          try {
            (window as any).showToast('Generando y firmando XML UBL 2.1...', 'info');
            const updatedInv = await (window as any).pb.get('invoices', newInv.id);
            const res = await (window as any).pb.send('/api/dian/emit', {
              method: 'POST',
              body: JSON.stringify({ txId: updatedInv.tx_id }),
              headers: { 'Content-Type': 'application/json' }
            });
            if (res && res.success) {
              const emailMsg = res.emailSent
                ? ` y correo enviado a ${res.emailTo || 'cliente'}`
                : (res.emailError ? `. Aviso correo: ${res.emailError}` : '');
              (window as any).showToast(`Nueva factura ${number} firmada en DIAN, aprobada y contabilizada${emailMsg}`, res.emailError ? 'warning' : 'success', 7000);
            } else {
              await (window as any).API.rollbackInvoicePosting(newInv.id, 'revertir_borrador', `Rechazo DIAN: ${res?.dianResponse || 'Error de emisión'}`).catch(() => {});
              await (window as any).pb.update('invoices', newInv.id, { status: 'draft', tx_id: '', inv_movement_id: '' });
              (window as any).showToast(`Firma/Envío DIAN rechazado. La contabilización e inventario fueron revertidos y la factura permaneció en BORRADOR: ${res?.dianResponse || 'Error de emisión'}`, 'error');
            }
          } catch (dianErr: any) {
            await (window as any).API.rollbackInvoicePosting(newInv.id, 'revertir_borrador', `Error DIAN: ${dianErr.message}`).catch(() => {});
            await (window as any).pb.update('invoices', newInv.id, { status: 'draft', tx_id: '', inv_movement_id: '' });
            (window as any).showToast(`Error al emitir a la DIAN. La contabilización e inventario fueron revertidos y la factura permaneció en BORRADOR: ${dianErr.message}`, 'error');
          }
        } else {
          (window as any).showToast(`Nueva factura ${number} guardada y contabilizada exitosamente`, 'success');
        }
      } else {
        (window as any).showToast('Nueva factura de venta guardada en borrador', 'success');
      }

      // Sincronizar integraciones automáticas (Agenda de Cobros y Logística)
      if (savedInvoiceId) {
        SupplyChainOrchestrator.handleInvoiceCreationIntegrations(savedInvoiceId).catch(() => {});
      }
    }
    if (crmDealId && savedInvoiceId) {
      try {
        await (window as any).pb.update('crm_deals', crmDealId, {
          invoice_id: savedInvoiceId,
          stage: 'GANADO'
        });
        (window as any).showToast('Oportunidad CRM vinculada y marcada como GANADO', 'success');

        // Guardar interacción de factura creada en el historial del CRM
        await (window as any).pb.create('crm_interactions', {
          deal_id: crmDealId,
          user_id: (window as any).pb.currentUser?.id || null,
          type: 'COTIZACION',
          request_details: `Factura de venta creada: ${number || 'Factura'}`,
          response_details: `Valor facturado: ${(window as any).fmt(gross || 0)}. Estado: Cierre de proceso de venta (Ganado).`,
          response_at: (window as any).todayStr()
        });
      } catch (crmErr: any) {
        console.error("Error al vincular factura en CRM:", crmErr);
      }
    }
    localStorage.removeItem('__soTempState');
    (window as any).soSaveTempState = null;
    (window as any).__salesModalOpen = false;
    (window as any).closeModal();
    if (typeof onDone === 'function') onDone();
  } catch (err: any) {
    (window as any).showToast(err.message || 'Error al guardar factura', 'error');
  } finally {
    _isSavingSalesInvoice = false;
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-check-double mr-1"></i> Guardar';
    }
  }
}

(window as any).openPendingDeliverySaleForm = function(onDone: any = null) {
  navigate('ventas');
  setTimeout(() => {
    openSalesForm(null, onDone || (() => ((window as any).reloadTab ? (window as any).reloadTab('ventas') : renderVentas())));
    setTimeout(() => {
      const pending = document.getElementById('so-pending-delivery') as HTMLInputElement | null;
      if (pending) {
        pending.checked = true;
        pending.dispatchEvent(new Event('change', { bubbles: true }));
      }
      (window as any).showToast('Factura preparada para reserva en importación y entrega pendiente', 'info');
    }, 150);
  }, 250);
};

// --- Impresión Carta Premium ---
window.printInvoiceCarta = async function(invoiceId: string, formatOverride?: string) {
  try {
    const cfg = await getSalesConfig();
    const defaultFormat = cfg.operational.print_format || 'carta_standard';
    const printFormat = formatOverride || defaultFormat;

    if (printFormat === 'carta_standard') {
      try {
        const baseUrl = (window as any).PB_URL || (window as any).pb?.baseUrl || '';
        const token = (window as any).pb.getToken();
        const response = await fetch(`${baseUrl}/api/dian/pdf-bytes`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : ''
          },
          body: JSON.stringify({ invoiceId })
        });
        if (response.ok) {
          const blob = await response.blob();
          const pdfUrl = URL.createObjectURL(blob);
          const pdfWin = window.open(pdfUrl, '_blank');
          if (!pdfWin) {
            (window as any).showToast('Por favor, permite abrir ventanas emergentes para visualizar el PDF.', 'warning');
          }
          return;
        }
      } catch (pdfErr) {
        console.warn('Fallback a formato HTML local por error al obtener PDF oficial:', pdfErr);
      }
    }

    const inv = await (window as any).pb.get('invoices', invoiceId, { expand: 'customer_id,warehouse_id,tx_id,tx_id.tx_type_id,pos_shift_id,seller_id,sales_order_id' });
    const lines = await (window as any).API.getInvoiceLines(invoiceId);

    const [compName, compNit, compAddress, compPhone, compEmail, compCity, compDept, compCountry, logoBase64, customFooterText, customHeaderText] = await Promise.all([
      (window as any).API.getSetting('company_name').catch(() => 'GRAVY S.A.S'),
      (window as any).API.getSetting('company_nit').catch(() => '1130636393-2'),
      (window as any).API.getSetting('company_address').catch(() => ''),
      (window as any).API.getSetting('company_phone').catch(() => ''),
      (window as any).API.getSetting('company_email').catch(() => ''),
      (window as any).API.getSetting('company_city').catch(() => ''),
      (window as any).API.getSetting('company_dept').catch(() => (window as any).API.getSetting('company_department').catch(() => '')),
      (window as any).API.getSetting('company_country').catch(() => ''),
      (window as any).API.getSetting('company_logo').catch(() => ''),
      (window as any).API.getSetting('invoice_footer_text').catch(() => ''),
      (window as any).API.getSetting('invoice_header_text').catch(() => ''),
    ]);

    // --- DIAN Resolution & CUFE / Signature Lookup ---
    let prefix = '';
    if (inv.number && inv.number.includes('-')) {
      prefix = inv.number.split('-')[0].trim().toUpperCase();
    }
    
    let docType = 'POS';
    if (inv.number && (inv.number.startsWith('FE') || inv.number.startsWith('FV') || inv.number.startsWith('NC') || inv.number.startsWith('ND'))) {
      if (inv.number.startsWith('FE') || inv.number.startsWith('FV')) docType = 'FV';
      else if (inv.number.startsWith('NC')) docType = 'NC';
      else if (inv.number.startsWith('ND')) docType = 'ND';
    } else if (!inv.pos_shift_id) {
      docType = 'FV';
    }

    let defaultDocTitle = 'Factura de Venta';
    if (docType === 'NC') defaultDocTitle = 'Nota Crédito de Venta';
    else if (docType === 'ND') defaultDocTitle = 'Nota Débito de Venta';
    else if (docType === 'FV') defaultDocTitle = 'Factura Electrónica de Venta';

    const docTitle = cfg.operational.document_title || defaultDocTitle;

    const formatGeoLocation = (cityVal?: string, deptVal?: string, cityCodeVal?: string, deptCodeVal?: string): string => {
      let cityName = (cityVal || '').trim();
      let deptName = (deptVal || '').trim();

      if (cityCodeVal && (window as any).geoMuni) {
        const muni = (window as any).geoMuni(cityCodeVal);
        if (muni && muni.name) {
          cityName = muni.name;
          if (!deptCodeVal && muni.dept_code) deptCodeVal = muni.dept_code;
        }
      }

      if (deptCodeVal && (window as any).geoDept) {
        const dept = (window as any).geoDept(deptCodeVal);
        if (dept && dept.name) {
          deptName = dept.name;
        }
      }

      if (cityName && deptName) {
        if (cityName.toUpperCase() === deptName.toUpperCase()) return cityName;
        return `${cityName} - ${deptName}`;
      }
      return cityName || deptName || '';
    };

    const compCityDeptStr = formatGeoLocation(compCity, compDept);
    const customerObj = inv.expand?.customer_id;
    const customerCityDeptStr = formatGeoLocation(customerObj?.city, customerObj?.department, customerObj?.city_code, customerObj?.dept_code);
    const poNumberStr = inv.po_number || '—';
    const orderNumberStr = inv._sales_order_number || inv.expand?.sales_order_id?.number || '—';
    const remisionNumberStr = inv.remision_number || '—';
    const sellerNameStr = inv.expand?.seller_id?.name || '—';
    const crossDocRefStr = inv.cross_doc_ref || '—';
    const dueDateStr = inv.due_date || inv.date;

    let resolutionStr = 'Autorización Numeración DIAN No. 18764087257379, Valida desde 2025-01-16 al 2026-01-16. Rango desde FE953 al FE2000. NO Gran Contribuyente, NO Autorretenedor.';
    try {
      const registerId = inv.expand?.pos_shift_id?.pos_register_id || '';
      let filter = `document_type="${docType}" && active=true`;
      
      let resList = [];
      if (registerId && docType === 'POS') {
        resList = await (window as any).pb.listAll('dian_resolutions', { 
          filter: `${filter} && pos_register_id="${(window as any).pb.escapeFilterValue(registerId)}"` 
        }).catch(() => []);
      }
      
      if (!resList.length) {
        let fallbackFilter = `${filter}`;
        if (docType === 'POS') {
          fallbackFilter += ` && pos_register_id=""`;
        }
        if (prefix) {
          fallbackFilter += ` && prefix="${(window as any).pb.escapeFilterValue(prefix)}"`;
        }
        resList = await (window as any).pb.listAll('dian_resolutions', { filter: fallbackFilter }).catch(() => []);
      }
      
      if (!resList.length) {
        resList = await (window as any).pb.listAll('dian_resolutions', { filter: `document_type="${docType}" && active=true` }).catch(() => []);
      }

      let resolution = null;
      if (resList.length) {
        const parts = inv.number ? inv.number.split('-') : [];
        const invNum = parts.length ? (parseInt(parts[parts.length - 1], 10) || 0) : 0;
        resolution = resList.find((r: any) => invNum >= r.number_from && invNum <= r.number_to);
        if (!resolution) {
          resolution = resList.find((r: any) => r.active) || resList[0];
        }
      }

      if (resolution) {
        const rDate = resolution.resolution_date ? resolution.resolution_date.slice(0, 10) : '—';
        const eDate = resolution.expiration_date ? resolution.expiration_date.slice(0, 10) : '—';
        const rPrefix = resolution.prefix || '';
        const docLabel = resolution.document_type === 'FV' ? 'Resolución Facturación Electrónica' : 'Autorización Facturación POS';
        resolutionStr = `${docLabel} No. ${resolution.resolution_number} del ${rDate}. Rango desde ${rPrefix}${resolution.number_from} al ${rPrefix}${resolution.number_to}. Vigente hasta ${eDate}.`;
      }
    } catch (_) {}

    let cufeVal = '';
    if (inv.tx_id) {
      try {
        const einvs = await (window as any).pb.listAll('einvoice_docs', { filter: `tx_id="${(window as any).pb.escapeFilterValue(inv.tx_id)}"` }).catch(() => []);
        if (einvs.length) {
          cufeVal = einvs[0].cufe || '';
        }
      } catch (_) {}
    }
    if (!cufeVal) {
      cufeVal = '898693ace5ddccf4130fe30b590ccc619554b73f00098ae746faa53495fec' + invoiceId.substring(0, 16);
    }

    // --- Spanish Number-to-Words Helper ---
    function numeroALetras(num: number): string {
      var tempNum = parseFloat(String(num)).toFixed(2).split('.');
      var entero = parseInt(tempNum[0], 10);
      var centavos = tempNum[1];
      
      if (entero === 0) return 'Cero Pesos M/CTE con ' + centavos + '/100';
      
      function letras(n: number): string {
        if (n < 10) {
          return ['', 'Un', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve'][n];
        }
        if (n < 20) {
          return ['Diez', 'Once', 'Doce', 'Trece', 'Catorce', 'Quince', 'Dieciséis', 'Diecisiete', 'Dieciocho', 'Diecinueve'][n - 10];
        }
        if (n < 30) {
          if (n === 20) return 'Veinte';
          return 'Veinti' + letras(n - 20).toLowerCase();
        }
        if (n < 100) {
          var u = n % 10;
          var d = Math.floor(n / 10);
          var decenas = ['', '', '', 'Treinta', 'Cuarenta', 'Cincuenta', 'Sesenta', 'Setenta', 'Ochenta', 'Noventa'];
          return decenas[d] + (u > 0 ? ' y ' + letras(u).toLowerCase() : '');
        }
        if (n < 1000) {
          var d_u = n % 100;
          var c = Math.floor(n / 100);
          var centenas = ['', 'Cien', 'Doscientos', 'Trescientos', 'Cuatrocientos', 'Quinientos', 'Seiscientos', 'Setecientos', 'Ochocientos', 'Novecientos'];
          if (n === 100) return 'Cien';
          if (c === 1) return 'Ciento ' + letras(d_u).toLowerCase();
          return centenas[c] + (d_u > 0 ? ' ' + letras(d_u).toLowerCase() : '');
        }
        if (n < 1000000) {
          var mil = Math.floor(n / 1000);
          var resto = n % 1000;
          var t = '';
          if (mil === 1) t = 'Mil';
          else t = letras(mil) + ' mil';
          return t + (resto > 0 ? ' ' + letras(resto).toLowerCase() : '');
        }
        if (n < 1000000000) {
          var millon = Math.floor(n / 1000000);
          var resto = n % 1000000;
          var t = '';
          if (millon === 1) t = 'Un millón';
          else t = letras(millon) + ' millones';
          return t + (resto > 0 ? ' ' + letras(resto).toLowerCase() : '');
        }
        return '';
      }
      
      var res = letras(entero);
      res = res.charAt(0).toUpperCase() + res.slice(1);
      return 'Son. ' + res + ' Pesos M/CTE con ' + centavos + '/100';
    }

    const totalNetoVal = inv.payable_total ?? inv.total ?? 0;
    const totalEnLetras = numeroALetras(totalNetoVal);

    // --- Tax & Withholding Calculations ---
    const ivaGroups: Record<number, { base: number; amount: number }> = {};
    lines.forEach((l: any) => {
      const rate = l.iva_rate || 0;
      if (!ivaGroups[rate]) {
        ivaGroups[rate] = { base: 0, amount: 0 };
      }
      ivaGroups[rate].base += l.subtotal || 0;
      ivaGroups[rate].amount += l.iva_amount || 0;
    });

    const rates = [19, 5, 0];
    const ivaRowsHtml = rates.map(r => {
      const data = ivaGroups[r] || { base: 0, amount: 0 };
      return `
        <div style="display:flex; justify-content:space-between; margin-bottom:2px; font-size:8.5px; border-bottom:1px dashed #ddd; padding-bottom:1px;">
          <span style="font-weight:bold; width:30%; text-align:left;">IVA ${r}%</span>
          <span style="width:35%; text-align:right;">$ ${(window as any).fmtN(data.base)}</span>
          <span style="width:35%; text-align:right;">$ ${(window as any).fmtN(data.amount)}</span>
        </div>
      `;
    }).join('');

    const allRules = (window as any).__soRetRulesCache || [];
    const ruleRenta = allRules.find((r: any) => r.id === inv.ret_rule_renta_id);
    const ruleIca = allRules.find((r: any) => r.id === inv.ret_rule_ica_id);
    
    let reteRentaVal = 0;
    let reteIcaVal = 0;
    const subtotalSum = inv.subtotal || 0;
    
    if (ruleRenta && subtotalSum >= ruleRenta.min_base) {
      reteRentaVal = subtotalSum * (ruleRenta.rate / 100);
    }
    if (ruleIca && subtotalSum >= ruleIca.min_base) {
      reteIcaVal = subtotalSum * (ruleIca.rate / 100);
    }

    const retRowsHtml = `
      <div style="display:flex; justify-content:space-between; margin-bottom:2px; font-size:8.5px; border-bottom:1px dashed #ddd; padding-bottom:1px;">
        <span style="font-weight:bold; text-align:left; color:#c2410c;">Fte. (${ruleRenta ? ruleRenta.rate + '%' : '-'})</span>
        <span style="text-align:right; color:#c2410c;">$ ${reteRentaVal > 0 ? (window as any).fmtN(reteRentaVal) : '-'}</span>
      </div>
      <div style="display:flex; justify-content:space-between; margin-bottom:2px; font-size:8.5px; border-bottom:1px dashed #ddd; padding-bottom:1px;">
        <span style="font-weight:bold; text-align:left; color:#c2410c;">ICA (${ruleIca ? ruleIca.rate + '%' : '-'})</span>
        <span style="text-align:right; color:#c2410c;">$ ${reteIcaVal > 0 ? (window as any).fmtN(reteIcaVal) : '-'}</span>
      </div>
      <div style="display:flex; justify-content:space-between; margin-bottom:2px; font-size:8.5px; border-bottom:1px dashed #ddd; padding-bottom:1px;">
        <span style="font-weight:bold; text-align:left; color:#c2410c;">IVA</span>
        <span style="text-align:right; color:#c2410c;">$ -</span>
      </div>
      <div style="display:flex; justify-content:space-between; margin-bottom:2px; font-size:8.5px;">
        <span style="font-weight:bold; text-align:left; color:#c2410c;">Otra</span>
        <span style="text-align:right; color:#c2410c;">$ -</span>
      </div>
    `;

    const totalUnits = lines.reduce((s: number, l: any) => s + (l.qty || 0), 0);

    const printWin = window.open('', '_blank');
    if (!printWin) {
      (window as any).showToast('Por favor, permite abrir ventanas emergentes para imprimir.', 'warning');
      return;
    }

    const docStr = printWin.document;
    let htmlContent = '';

    if (printFormat === 'carta_remision') {
      const watermarkHtml = logoBase64 
        ? `<img src="data:image/png;base64,${logoBase64}" style="position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); opacity:0.04; width:380px; height:auto; pointer-events:none; z-index:-10;" />`
        : '';

      htmlContent = `
        <html>
        <head>
          <title>${(window as any).esc(docTitle)} — ${inv.number}</title>
          <style>
            body {
              font-family: 'Arial', 'Helvetica', sans-serif;
              color: #000;
              margin: 15px;
              font-size: 11px;
              line-height: 1.4;
            }
            .lines-table {
              width: 100%;
              border-collapse: collapse;
              margin: 12px 0;
            }
            .lines-table th {
              border-top: 2px double #000;
              border-bottom: 1.5px solid #000;
              padding: 6px 5px;
              font-size: 11px;
              font-weight: bold;
              text-align: left;
              text-transform: uppercase;
            }
            .lines-table td {
              padding: 6px 5px;
              font-size: 10.5px;
              border-bottom: 1px solid #f1f5f9;
            }
            .lines-table tr:last-child td {
              border-bottom: 1.5px solid #000;
            }
            @media print {
              body { margin: 10px; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          ${watermarkHtml}
          
          <!-- Encabezado Principal (Remisión - 3 Columnas) -->
          <table style="width:100%; border-collapse:collapse; margin-bottom:12px; border-bottom:1.5px solid #000; padding-bottom:8px;">
            <tr>
              <!-- Logo de la Empresa (Izquierda) -->
              <td style="width:25%; vertical-align:middle; text-align:left;">
                ${logoBase64 
                  ? `<img src="data:image/png;base64,${logoBase64}" style="max-height:75px; max-width:180px; object-fit:contain;" />` 
                  : `<div style="font-weight:900; font-size:24px; color:#1e3a8a; font-family:sans-serif; letter-spacing:-1px;">${(window as any).esc(compName.substring(0, 3))}</div>`
                }
              </td>
              <!-- Detalles de la Empresa (Centro) -->
              <td style="width:45%; text-align:center; vertical-align:top; line-height:1.4;">
                <div style="font-size:14px; font-weight:bold; text-transform:uppercase; color:#000; letter-spacing:-0.2px;">${(window as any).esc(compName)}</div>
                <div style="font-size:10px; font-weight:bold;">NIT. ${(window as any).esc(compNit)}</div>
                <div style="font-size:9.5px; color:#333; margin-top:2px;">
                  ${compAddress ? `Dirección: ${(window as any).esc(compAddress)}<br>` : ''} 
                  ${compCityDeptStr ? `Ciudad / Depto: ${(window as any).esc(compCityDeptStr)}<br>` : ''}
                  ${compPhone ? `Tel: ${(window as any).esc(compPhone)}` : ''}
                  ${compEmail ? `${compPhone ? ' | ' : ''}E-mail: ${(window as any).esc(compEmail)}` : ''}
                </div>
              </td>
              <!-- Título y Número del Documento (Derecha) -->
              <td style="width:30%; text-align:right; vertical-align:top; line-height:1.4;">
                <div style="color:#1e3a8a; font-size:15px; font-weight:bold; text-transform:uppercase; margin-bottom:2px;">${(window as any).esc(docTitle)}</div>
                <div style="font-size:13px; font-weight:bold; font-family:monospace; color:#ef4444; margin-bottom:4px;">${inv.number}</div>
                <div style="font-size:9.5px; color:#333; line-height:1.35;">
                  <strong>Fecha Emisión:</strong> ${(window as any).fmtDate(inv.date)}<br>
                  <strong>Fecha Vencimiento:</strong> ${(window as any).fmtDate(dueDateStr)}<br>
                  <strong>Forma de Pago:</strong> ${inv.payment_method === 'CREDITO' ? 'Crédito' : 'Contado'}<br>
                  <strong>Orden Compra:</strong> ${(window as any).esc(poNumberStr)}<br>
                  <strong>N.º Pedido:</strong> ${(window as any).esc(orderNumberStr)}<br>
                  <strong>N.º Remisión:</strong> ${(window as any).esc(remisionNumberStr)}<br>
                  <strong>Vendedor:</strong> ${(window as any).esc(sellerNameStr)}
                  ${(docType === 'NC' || docType === 'ND') ? `<br><strong>Doc. Referenciado:</strong> ${(window as any).esc(crossDocRefStr)}` : ''}
                </div>
              </td>
            </tr>
          </table>

          <!-- Bloque de Datos de Cliente -->
          <table style="width:100%; border-collapse:collapse; margin-bottom:12px; border:1px solid #000; border-radius:4px;">
            <tr>
              <td style="padding:8px; font-size:10.5px; line-height:1.4;">
                <div style="border-bottom:1px solid #000; font-weight:bold; margin-bottom:6px; text-transform:uppercase; font-size:10.5px; padding-bottom:2px; color:#111;">Adquirente / Cliente</div>
                <table style="width:100%; border-collapse:collapse; font-size:10px;">
                  <tr>
                    <td style="width:50%; vertical-align:top; padding:3px 0;"><strong>Nombre/Razón Social:</strong> ${(window as any).esc(customerObj?.name || 'Consumidor Final')}</td>
                    <td style="width:50%; vertical-align:top; padding:3px 0;"><strong>NIT / Cédula:</strong> ${(window as any).esc(customerObj?.doc_number || customerObj?.nit || '—')}</td>
                  </tr>
                  <tr>
                    <td style="vertical-align:top; padding:3px 0;"><strong>Dirección:</strong> ${(window as any).esc(customerObj?.address || '—')}</td>
                    <td style="vertical-align:top; padding:3px 0;"><strong>Ciudad / Depto:</strong> ${(window as any).esc(customerCityDeptStr || '—')}</td>
                  </tr>
                  <tr>
                    <td style="vertical-align:top; padding:3px 0;"><strong>Teléfono:</strong> ${(window as any).esc(customerObj?.phone || '—')}</td>
                    <td style="vertical-align:top; padding:3px 0;"><strong>E-mail:</strong> ${(window as any).esc(customerObj?.email || '—')}</td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <!-- Tabla de Artículos -->
          <table class="lines-table">
            <thead>
              <tr>
                <th style="width:5%; text-align:center;">Ite</th>
                <th style="width:12%;">Código</th>
                <th style="width:43%;">Descripción del Producto / Servicio</th>
                <th style="width:12%;">Referencia</th>
                <th style="width:8%; text-align:center;">UM</th>
                <th style="width:8%; text-align:right;">Cant.</th>
                <th style="width:12%; text-align:right;">Precio</th>
                <th style="width:12%; text-align:right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${lines.map((l, index) => {
                const iteNum = String(index + 1).padStart(3, '0');
                const prodCode = l.expand?.product_id?.code || 'S/C';
                const baseName = l.expand?.product_id?.name || l.description || 'Línea de Venta';
                const prodName = baseName + (l.expand?.product_id?.name && l.description && l.expand.product_id.name !== l.description ? ' - ' + l.description : '');
                const prodRef = l.expand?.product_id?.presentacion || '—';
                const prodUnit = l.expand?.product_id?.unit || 'UND';
                const discountPct = l.discount_rate || l.discount_pct || 0;
                return `
                  <tr>
                    <td style="text-align:center; font-family:monospace;">${iteNum}</td>
                    <td style="font-family:monospace;">${(window as any).esc(prodCode)}</td>
                    <td style="font-weight:600;">
                      ${(window as any).esc(prodName)}
                      ${discountPct > 0 ? `<span style="font-size: 9px; color: #dc2626; font-weight: normal; margin-left: 6px;">(Dto. ${discountPct}%)</span>` : ''}
                    </td>
                    <td>${(window as any).esc(prodRef)}</td>
                    <td style="text-align:center;">${(window as any).esc(prodUnit)}</td>
                    <td style="text-align:right;">${(window as any).fmtN(l.qty)}</td>
                    <td style="text-align:right;">${(window as any).fmt(l.unit_price)}</td>
                    <td style="text-align:right; font-weight:700; color:#000;">${(window as any).fmt(l.total)}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>

          <!-- Cuadro de Totales Simplificado para Remisión -->
          <table style="width:100%; border-collapse:collapse; border:1px solid #000; font-size:9.5px; margin-bottom:12px;">
            <tr>
              <!-- Metadatos de la entrega -->
              <td style="width:60%; padding:8px; vertical-align:top; line-height:1.5; color:#333;">
                <div style="font-weight:bold; color:#111; margin-bottom:4px; text-transform:uppercase; border-bottom:1px solid #ddd; padding-bottom:2px;">Resumen de Entrega</div>
                <strong>Moneda:</strong> COP<br>
                <strong>Total Ítems:</strong> ${lines.length}<br>
                <strong>Total Unidades:</strong> ${totalUnits}
              </td>
              <!-- Totales Financieros Simplificados -->
              <td style="width:40%; border-left:1px solid #000; padding:8px; vertical-align:top; background:#f8fafc; line-height:1.5;">
                <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                  <span style="font-weight:bold; color:#475569;">SUB TOTAL:</span>
                  <span style="font-weight:bold; color:#0f172a;">$ ${(window as any).fmtN(inv.subtotal || 0)}</span>
                </div>
                ${inv.discount_amount > 0 ? `
                  <div style="display:flex; justify-content:space-between; margin-bottom:6px; color:#dc2626;">
                    <span style="font-weight:bold;">DESCUENTOS:</span>
                    <span style="font-weight:bold;">-$ ${(window as any).fmtN(inv.discount_amount)}</span>
                  </div>
                ` : ''}
                <div style="display:flex; justify-content:space-between; border-top:1.5px solid #000; padding-top:6px; margin-top:4px;">
                  <span style="font-weight:bold; color:#1e3a8a; font-size:11px;">TOTAL NETO:</span>
                  <span style="font-weight:900; color:#1e3a8a; font-size:13px;">$ ${(window as any).fmtN(totalNetoVal)}</span>
                </div>
              </td>
            </tr>
          </table>

          <!-- Sección de Notas y Total en Letras -->
          <div style="font-size:9.5px; line-height:1.4; color:#111; margin-top:15px; margin-bottom:15px;">
            ${inv.notes ? `
              <div style="margin-bottom:8px;">
                <strong>Notas / Observaciones:</strong>
                <div style="background:#f8fafc; padding:6px; border:1px solid #cbd5e1; border-radius:4px; margin-top:2px;">
                  ${(window as any).esc(inv.notes)}
                </div>
              </div>
            ` : ''}
            
            <div style="font-weight:bold; background:#f8fafc; padding:6px; border:1px solid #cbd5e1; border-radius:4px;">
              ${totalEnLetras}
            </div>
          </div>

          <!-- Bloque de Firmas -->
          <table style="width:100%; border-collapse:collapse; margin-top:40px; margin-bottom:20px;">
            <tr>
              <!-- Firma Entregado -->
              <td style="width:45%; border-top:1px solid #000; text-align:center; padding-top:6px; font-size:9.5px; vertical-align:top;">
                <div style="font-weight:bold; color:#0f172a;">Entregado por</div>
                <div style="color:#64748b; font-size:8.5px; margin-top:2px;">Firma Autorizada</div>
              </td>
              <!-- Espacio intermedio -->
              <td style="width:10%;"></td>
              <!-- Firma Recibido -->
              <td style="width:45%; border-top:1px solid #000; text-align:center; padding-top:6px; font-size:9.5px; vertical-align:top;">
                <div style="font-weight:bold; color:#0f172a;">Recibido Conforme</div>
                <div style="color:#64748b; font-size:8.5px; margin-top:2px;">Nombre, C.C. y Fecha</div>
              </td>
            </tr>
          </table>

          <!-- Footer simple -->
          <div style="clear:both; text-align:center; border-top:1px dashed #cbd5e1; padding-top:12px; color:#64748b; font-size:8.5px; margin-top:30px; line-height:1.4;">
            <p style="margin: 2px 0;">Este documento es una representación física simplificada (Remisión de Entrega) y no constituye una factura de venta electrónica.</p>
            <p style="margin: 2px 0;">Software de Gestión GRAVY v2.0 — Sistema ERP y Control Administrativo.</p>
          </div>

          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
        </html>
      `;
    } else if (printFormat === 'carta_modern') {
      htmlContent = `
        <html>
        <head>
          <title>${(window as any).esc(docTitle)} — ${inv.number}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
            body { font-family: 'Outfit', sans-serif; color: #1e293b; margin: 40px; font-size: 13px; line-height: 1.5; background: #ffffff; }
            .hdr-wrapper { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 35px; border-bottom: 2px solid #f1f5f9; padding-bottom: 25px; }
            .hdr-left { max-width: 65%; }
            .hdr-right { text-align: right; min-width: 30%; }
            .logo-container { height: 60px; margin-bottom: 12px; display: flex; align-items: center; }
            .logo-container img { max-height: 60px; max-width: 180px; object-fit: contain; }
            .company-name { font-size: 22px; font-weight: 800; color: #0f172a; letter-spacing: -0.5px; margin-bottom: 4px; }
            .company-details { color: #64748b; font-size: 12.5px; line-height: 1.4; }
            .invoice-title { font-size: 22px; font-weight: 900; color: #2563eb; letter-spacing: -1px; text-transform: uppercase; margin-bottom: 2px; }
            .invoice-number { font-size: 16px; font-weight: 700; color: #0f172a; margin-bottom: 15px; font-family: monospace; }
            .meta-list { display: flex; flex-direction: column; gap: 4px; color: #64748b; font-size: 12.5px; align-items: flex-end; }
            .meta-list div { display: flex; gap: 6px; }
            .meta-list span { font-weight: 600; color: #0f172a; }
            
            .customer-card { border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; background: #f8fafc; margin-bottom: 30px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02); }
            .customer-card-title { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: #64748b; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
            .customer-grid { display: grid; grid-template-cols: 1fr 1fr; gap: 12px 24px; font-size: 13px; }
            .customer-grid div { display: flex; flex-direction: column; }
            .customer-grid label { font-size: 11px; font-weight: 600; color: #94a3b8; text-transform: uppercase; margin-bottom: 2px; }
            .customer-grid value { font-weight: 600; color: #334155; }

            .lines-table { width: 100%; border-collapse: collapse; margin: 30px 0; font-size: 13px; }
            .lines-table th { background: #f1f5f9; color: #475569; font-weight: 700; text-align: left; padding: 12px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; }
            .lines-table th:first-child { border-radius: 8px 0 0 8px; }
            .lines-table th:last-child { border-radius: 0 8px 8px 0; text-align: right; }
            .lines-table td { padding: 14px 12px; border-bottom: 1px solid #f1f5f9; color: #334155; }
            .lines-table tr:last-child td { border-bottom: 2px solid #e2e8f0; }
            
            .footer-section { display: flex; justify-content: space-between; align-items: flex-start; margin-top: 30px; }
            .notes-container { max-width: 50%; color: #64748b; font-size: 12px; line-height: 1.6; }
            .notes-title { font-weight: bold; color: #475569; margin-bottom: 4px; text-transform: uppercase; font-size: 10px; letter-spacing: 0.5px; }
            
            .totals-wrapper { width: 40%; display: flex; flex-direction: column; gap: 8px; font-size: 13px; }
            .total-row { display: flex; justify-content: space-between; padding: 4px 0; color: #475569; }
            .total-row.grand-total { border-top: 2px solid #f1f5f9; padding-top: 12px; margin-top: 4px; }
            .total-row.grand-total .label { font-size: 13.5px; font-weight: 800; color: #0f172a; }
            .total-row.grand-total .value { font-size: 18px; font-weight: 800; color: #2563eb; }
            
            .legal-footer { clear: both; text-align: center; border-top: 1px solid #f1f5f9; padding-top: 25px; color: #94a3b8; font-size: 11px; margin-top: 60px; line-height: 1.6; }
            @media print {
              body { margin: 20px; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="hdr-wrapper">
            <div class="hdr-left">
              ${logoBase64 ? `<div class="logo-container"><img src="data:image/png;base64,${logoBase64}" alt="Logo" /></div>` : ''}
              <div class="company-name">${(window as any).esc(compName)}</div>
              <div class="company-details">
                NIT: ${(window as any).esc(compNit)}<br>
                ${compAddress ? `Dirección: ${(window as any).esc(compAddress)}<br>` : ''}
                ${compCityDeptStr ? `Ciudad / Depto: ${(window as any).esc(compCityDeptStr)}<br>` : ''}
                ${compPhone ? `Teléfono: ${(window as any).esc(compPhone)}<br>` : ''}
                ${compEmail ? `Email: ${(window as any).esc(compEmail)}<br>` : ''}
                ${customHeaderText ? `<div style="margin-top:6px; font-weight:500; color:#475569; font-size:11px; line-height:1.4;">${(window as any).esc(customHeaderText).replace(/\n/g, '<br>')}</div>` : ''}
              </div>
            </div>
            <div class="hdr-right">
              <div class="invoice-title">${(window as any).esc(docTitle)}</div>
              <div class="invoice-number">${inv.number}</div>
              <div class="meta-list">
                <div>Fecha Emisión: <span>${(window as any).fmtDate(inv.date)}</span></div>
                <div>Fecha Vencimiento: <span>${(window as any).fmtDate(dueDateStr)}</span></div>
                <div>Orden Compra: <span>${(window as any).esc(poNumberStr)}</span></div>
                <div>N.º Pedido: <span>${(window as any).esc(orderNumberStr)}</span></div>
                <div>N.º Remisión: <span>${(window as any).esc(remisionNumberStr)}</span></div>
                <div>Vendedor: <span>${(window as any).esc(sellerNameStr)}</span></div>
                ${(docType === 'NC' || docType === 'ND') ? `<div>Doc. Referenciado: <span>${(window as any).esc(crossDocRefStr)}</span></div>` : ''}
                <div>Estado: <span style="text-transform:uppercase;color:${inv.status === 'posted' ? '#16a34a' : '#ea580c'}">${inv.status === 'posted' ? 'VIGENTE' : 'BORRADOR'}</span></div>
              </div>
            </div>
          </div>

          <!-- Datos del Cliente -->
          <div class="customer-card">
            <div class="customer-card-title">Adquirente / Cliente</div>
            <div class="customer-grid">
              <div><label>Cliente / Razón Social</label><value>${(window as any).esc(customerObj?.name || 'Consumidor Final')}</value></div>
              <div><label>NIT / Cédula</label><value>${(window as any).esc(customerObj?.doc_number || customerObj?.nit || '—')}</value></div>
              <div><label>Dirección</label><value>${(window as any).esc(customerObj?.address || '—')}</value></div>
              <div><label>Ciudad / Departamento</label><value>${(window as any).esc(customerCityDeptStr || '—')}</value></div>
              <div><label>Teléfono</label><value>${(window as any).esc(customerObj?.phone || '—')}</value></div>
              <div><label>Forma de Pago</label><value>${inv.payment_method === 'CREDITO' ? 'Crédito' : 'Contado'}</value></div>
            </div>
          </div>

          <!-- Tabla de Artículos -->
          <table class="lines-table">
            <thead>
              <tr>
                <th>Detalle del Artículo / Servicio</th>
                <th style="text-align:right; width: 10%;">Cantidad</th>
                <th style="text-align:right; width: 20%;">Precio Unitario</th>
                <th style="text-align:right; width: 10%;">IVA</th>
                <th style="text-align:right; width: 20%;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${lines.map(l => {
                const discountPct = l.discount_rate || l.discount_pct || 0;
                const lotBadge = l.lot_number ? `<span style="font-size: 8px; font-family: monospace; background: #f3e8ff; color: #6b21a8; border: 1px solid #d8b4fe; padding: 1px 4px; border-radius: 3px; margin-left: 4px;">LOTE: ${(window as any).esc(l.lot_number)}</span>` : '';
                const palletBadge = l.pallet_code ? `<span style="font-size: 8px; font-family: monospace; background: #e0f2fe; color: #0369a1; border: 1px solid #7dd3fc; padding: 1px 4px; border-radius: 3px; margin-left: 4px;">ESTIBA: ${(window as any).esc(l.pallet_code)}</span>` : '';
                return `
                  <tr>
                    <td style="font-weight:600">
                      <div>
                        ${(window as any).esc(String(l.description || l.expand?.product_id?.name || 'Línea de Venta').split(' — ')[0])}
                        ${discountPct > 0 ? `<span style="font-size: 11px; color: #dc2626; font-weight: normal; margin-left: 8px;">(Dto. ${discountPct}%)</span>` : ''}
                        ${lotBadge}${palletBadge}
                      </div>
                      ${(l.item_notes || (l.description && l.description.includes(' — ') ? l.description.split(' — ').slice(1).join(' — ') : '')) ? `<div style="font-size: 10px; color: #475569; font-style: italic; margin-top: 2px; line-height: 1.3;">${(window as any).esc(l.item_notes || l.description.split(' — ').slice(1).join(' — '))}</div>` : ''}
                    </td>
                    <td style="text-align:right">${(window as any).fmtN(l.qty)}</td>
                    <td style="text-align:right">${(window as any).fmt(l.unit_price)}</td>
                    <td style="text-align:right">${l.iva_rate}%</td>
                    <td style="text-align:right;font-weight:700;color:#2563eb">${(window as any).fmt(l.total)}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>

          <!-- Sección inferior -->
          <div class="footer-section">
            <div class="notes-container">
              ${inv.notes ? `
                <div class="notes-title">Notas / Observaciones</div>
                <p>${(window as any).esc(inv.notes)}</p>
              ` : ''}
            </div>
            
            <div class="totals-wrapper">
              <div class="total-row"><span>Subtotal:</span><span>${(window as any).fmt(inv.subtotal || 0)}</span></div>
              ${inv.discount_amount > 0 ? `<div class="total-row" style="color:#dc2626"><span>Descuentos:</span><span>- ${(window as any).fmt(inv.discount_amount || 0)}</span></div>` : ''}
              <div class="total-row"><span>IVA Calculado:</span><span>${(window as any).fmt(inv.iva_total || 0)}</span></div>
              ${inv.ret_total > 0 ? `<div class="total-row" style="color:#ea580c"><span>Retenciones:</span><span>- ${(window as any).fmt(inv.ret_total || 0)}</span></div>` : ''}
              <div class="total-row grand-total">
                <span class="label">TOTAL NETO:</span>
                <span class="value">${(window as any).fmt(inv.payable_total ?? inv.total ?? 0)}</span>
              </div>
            </div>
          </div>

          <!-- Footer legal -->
          <div class="legal-footer">
            <p style="margin: 4px 0; font-weight: 600; color: #475569;">${resolutionStr}</p>
            ${customFooterText 
              ? `<div style="margin: 6px 0; color: #64748b; font-size: 10.5px; line-height: 1.5;">${(window as any).esc(customFooterText).replace(/\n/g, '<br>')}</div>` 
              : `<p>Esta factura de venta se asimila en sus efectos a una Letra de Cambio según el Artículo 779 del Código de Comercio colombiano.</p>
                 <p>Software de Gestión GRAVY v2.0 — Sistema de ERP y Control Administrativo Autorizado. Soporte Técnico: ${(window as any).esc(compEmail || 'soporte@gravy.com')}</p>`
            }
          </div>

          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
        </html>
      `;
    } else if (printFormat === 'carta_compact') {
      htmlContent = `
        <html>
        <head>
          <title>${(window as any).esc(docTitle)} — ${inv.number}</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #222; margin: 15px; font-size: 11px; line-height: 1.35; }
            .hdr-table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
            .hdr-left { vertical-align: top; width: 60%; }
            .hdr-right { vertical-align: top; width: 40%; text-align: right; }
            .company-name { font-size: 18px; font-weight: bold; color: #0f172a; margin-bottom: 2px; }
            .invoice-title { font-size: 16px; font-weight: 800; color: #1e3a8a; margin-bottom: 2px; }
            .box { border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; background: #f8fafc; margin-bottom: 12px; }
            .box-title { font-weight: bold; border-bottom: 1px solid #cbd5e1; padding-bottom: 2px; margin-bottom: 6px; color: #1e293b; font-size: 11px; }
            .details-grid { display: grid; grid-template-cols: 1fr 1fr; gap: 4px; }
            .details-grid div span { font-weight: bold; color: #475569; }
            .lines-table { width: 100%; border-collapse: collapse; margin: 15px 0 10px 0; }
            .lines-table th { background: #0f172a; color: #ffffff; text-align: left; padding: 6px; font-size: 10.5px; text-transform: uppercase; }
            .lines-table td { padding: 5px 6px; border-bottom: 1px solid #e2e8f0; }
            .lines-table tr:last-child td { border-bottom: 2px solid #0f172a; }
            .totals-table { width: 35%; float: right; border-collapse: collapse; margin-bottom: 15px; font-size: 11px; }
            .totals-table td { padding: 4px 6px; }
            .totals-table tr.grand-total td { font-size: 13px; font-weight: bold; color: #1e3a8a; border-top: 1px solid #cbd5e1; }
            .footer { clear: both; text-align: center; border-top: 1px dashed #cbd5e1; padding-top: 10px; color: #64748b; font-size: 10px; margin-top: 15px; }
            @media print {
              body { margin: 10px; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <table class="hdr-table">
            <tr>
              <td class="hdr-left">
                ${logoBase64 ? `<img src="data:image/png;base64,${logoBase64}" style="max-height:50px; max-width:150px; object-fit:contain; margin-bottom:5px;" /><br>` : ''}
                <div class="company-name">${(window as any).esc(compName)}</div>
                <div>NIT: ${(window as any).esc(compNit)}</div>
                ${compAddress ? `<div>Dirección: ${(window as any).esc(compAddress)}</div>` : ''}
                ${compCityDeptStr ? `<div>Ciudad / Depto: ${(window as any).esc(compCityDeptStr)}</div>` : ''}
                ${compPhone ? `<div>Teléfono: ${(window as any).esc(compPhone)}</div>` : ''}
                ${compEmail ? `<div>Email: ${(window as any).esc(compEmail)}</div>` : ''}
                ${customHeaderText ? `<div style="margin-top:4px; font-size:9.5px; color:#475569; line-height:1.35;">${(window as any).esc(customHeaderText).replace(/\n/g, '<br>')}</div>` : ''}
              </td>
              <td class="hdr-right">
                <div class="invoice-title">${(window as any).esc(docTitle.toUpperCase())}</div>
                <div style="font-size:14px;font-weight:bold;color:#ef4444;margin-bottom:5px">${inv.number}</div>
                <div>Fecha Emisión: ${(window as any).fmtDate(inv.date)}</div>
                <div>Fecha Vencimiento: ${(window as any).fmtDate(dueDateStr)}</div>
                <div>Orden Compra: ${(window as any).esc(poNumberStr)} | Pedido: ${(window as any).esc(orderNumberStr)}</div>
                <div>Remisión: ${(window as any).esc(remisionNumberStr)} | Vendedor: ${(window as any).esc(sellerNameStr)}</div>
                ${(docType === 'NC' || docType === 'ND') ? `<div>Doc. Ref: ${(window as any).esc(crossDocRefStr)}</div>` : ''}
                <div>Estado de Pago: <span style="font-weight:bold;text-transform:uppercase;color:${inv.status === 'posted' ? 'green' : 'orange'}">${inv.status === 'posted' ? 'CONTABILIZADA / VIGENTE' : 'BORRADOR'}</span></div>
              </td>
            </tr>
          </table>

          <!-- Datos del Cliente -->
          <div class="box">
            <div class="box-title">Adquirente / Cliente</div>
            <div class="details-grid">
              <div><span>Cliente:</span> ${(window as any).esc(customerObj?.name || 'Consumidor Final')}</div>
              <div><span>NIT/Documento:</span> ${(window as any).esc(customerObj?.doc_number || customerObj?.nit || '—')}</div>
              <div><span>Dirección:</span> ${(window as any).esc(customerObj?.address || '—')}</div>
              <div><span>Ciudad/Depto:</span> ${(window as any).esc(customerCityDeptStr || '—')}</div>
              <div><span>Teléfono:</span> ${(window as any).esc(customerObj?.phone || '—')}</div>
              <div><span>Forma de Pago:</span> ${inv.payment_method === 'CREDITO' ? 'Crédito' : 'Contado'}</div>
            </div>
          </div>

          <!-- Tabla de Artículos -->
          <table class="lines-table">
            <thead>
              <tr>
                <th>Detalle del Artículo / Servicio</th>
                <th style="text-align:right">Cantidad</th>
                <th style="text-align:right">Precio Unitario</th>
                <th style="text-align:right">IVA %</th>
                <th style="text-align:right">Total</th>
              </tr>
            </thead>
            <tbody>
              ${lines.map(l => {
                const discountPct = l.discount_rate || l.discount_pct || 0;
                const lotBadge = l.lot_number ? `<span style="font-size: 8px; font-family: monospace; background: #f3e8ff; color: #6b21a8; border: 1px solid #d8b4fe; padding: 1px 4px; border-radius: 3px; margin-left: 4px;">LOTE: ${(window as any).esc(l.lot_number)}</span>` : '';
                const palletBadge = l.pallet_code ? `<span style="font-size: 8px; font-family: monospace; background: #e0f2fe; color: #0369a1; border: 1px solid #7dd3fc; padding: 1px 4px; border-radius: 3px; margin-left: 4px;">ESTIBA: ${(window as any).esc(l.pallet_code)}</span>` : '';
                return `
                  <tr>
                    <td style="font-weight:600">
                      ${(window as any).esc((l.expand?.product_id?.name || l.description || 'Línea de Venta') + (l.expand?.product_id?.name && l.description ? ' ' + l.description : ''))}
                      ${discountPct > 0 ? `<span style="font-size: 9px; color: #dc2626; font-weight: normal; margin-left: 6px;">(Dto. ${discountPct}%)</span>` : ''}
                      ${lotBadge}${palletBadge}
                    </td>
                    <td style="text-align:right">${(window as any).fmtN(l.qty)}</td>
                    <td style="text-align:right">${(window as any).fmt(l.unit_price)}</td>
                    <td style="text-align:right">${l.iva_rate}%</td>
                    <td style="text-align:right;font-weight:bold;color:#1e3a8a">${(window as any).fmt(l.total)}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>

          <!-- Totales -->
          <table class="totals-table">
            <tr>
              <td>Subtotal:</td>
              <td style="text-align:right;font-weight:600">${(window as any).fmt(inv.subtotal || 0)}</td>
            </tr>
            ${inv.discount_amount > 0 ? `
              <tr>
                <td style="color:#dc2626">Descuentos:</td>
                <td style="text-align:right;font-weight:600;color:#dc2626">- ${(window as any).fmt(inv.discount_amount || 0)}</td>
              </tr>
            ` : ''}
            <tr>
              <td>IVA Calculado:</td>
              <td style="text-align:right;font-weight:600">${(window as any).fmt(inv.iva_total || 0)}</td>
            </tr>
            ${inv.ret_total > 0 ? `
              <tr>
                <td style="color:#d97706">Retenciones:</td>
                <td style="text-align:right;font-weight:600;color:#d97706">- ${(window as any).fmt(inv.ret_total || 0)}</td>
              </tr>
            ` : ''}
            <tr class="grand-total">
              <td>TOTAL NETO:</td>
              <td style="text-align:right">${(window as any).fmt(inv.payable_total ?? inv.total ?? 0)}</td>
            </tr>
          </table>

          <!-- Footer / Notas legales -->
          <div class="footer">
            ${inv.notes ? `<p><strong>Observaciones:</strong> ${(window as any).esc(inv.notes)}</p>` : ''}
            <p style="margin: 4px 0; font-weight: bold; color: #475569;">${resolutionStr}</p>
            ${customFooterText 
              ? `<div style="margin: 4px 0; color: #64748b; font-size: 9.5px; line-height: 1.4;">${(window as any).esc(customFooterText).replace(/\n/g, '<br>')}</div>` 
              : `<p>Esta factura de venta se asimila en sus efectos a una Letra de Cambio según el Artículo 779 del Código de Comercio colombiano.</p>
                 <p>Software de Gestión GRAVY v2.0 — Sistema de ERP y Control Administrativo Autorizado.</p>`
            }
          </div>

          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
        </html>
      `;
    } else {
      // DEFAULT: carta_standard (Basado en el modelo Factura1.pdf)
      const qrData = `Num: ${inv.number} | Nit: ${compNit} | Cliente: ${inv.expand?.customer_id?.doc_number || ''} | Total: ${totalNetoVal} | CUFE: ${cufeVal}`;
      const watermarkHtml = logoBase64 
        ? `<img src="data:image/png;base64,${logoBase64}" style="position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); opacity:0.04; width:380px; height:auto; pointer-events:none; z-index:-10;" />`
        : '';

      htmlContent = `
        <html>
        <head>
          <title>${(window as any).esc(docTitle)} — ${inv.number}</title>
          <style>
            body {
              font-family: 'Arial', 'Helvetica', sans-serif;
              color: #000;
              margin: 15px;
              font-size: 10px;
              line-height: 1.35;
            }
            .lines-table {
              width: 100%;
              border-collapse: collapse;
              margin: 12px 0;
            }
            .lines-table th {
              border-top: 2px double #000;
              border-bottom: 1.5px solid #000;
              padding: 5px;
              font-size: 9px;
              font-weight: bold;
              text-align: left;
              text-transform: uppercase;
            }
            .lines-table td {
              padding: 5px;
              font-size: 9px;
              border-bottom: 1px solid #f1f5f9;
            }
            .lines-table tr:last-child td {
              border-bottom: 1.5px solid #000;
            }
            @media print {
              body { margin: 10px; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          ${watermarkHtml}
          
          <!-- Encabezado Principal -->
          <table style="width:100%; border-collapse:collapse; margin-bottom:12px; border-bottom:1.5px solid #000; padding-bottom:8px;">
            <tr>
              <!-- Logo de la Empresa -->
              <td style="width:25%; vertical-align:middle; text-align:left;">
                ${logoBase64 
                  ? `<img src="data:image/png;base64,${logoBase64}" style="max-height:65px; max-width:180px; object-fit:contain;" />` 
                  : `<div style="font-weight:900; font-size:24px; color:#1e3a8a; font-family:sans-serif; letter-spacing:-1px;">${(window as any).esc(compName.substring(0, 3))}</div>`
                }
              </td>
              <!-- Detalles de la Empresa (Centrado) -->
              <td style="width:50%; text-align:center; vertical-align:top; line-height:1.4;">
                <div style="font-size:14px; font-weight:bold; text-transform:uppercase; color:#000; letter-spacing:-0.2px;">${(window as any).esc(compName)}</div>
                <div style="font-size:10px; font-weight:bold;">NIT. ${(window as any).esc(compNit)} — Responsable de IVA</div>
                <div style="font-size:9.5px; color:#333;">
                  ${compAddress ? `Dirección: ${(window as any).esc(compAddress)}` : ''} 
                  ${compCityDeptStr ? ` | Ciudad/Depto: ${(window as any).esc(compCityDeptStr)}` : ''}<br>
                  ${compPhone ? `Tel: ${(window as any).esc(compPhone)}` : ''}
                  ${compEmail ? ` | E-mail: ${(window as any).esc(compEmail)}` : ''}
                </div>
                ${customHeaderText ? `<div style="font-size:8.5px; color:#475569; font-weight:600; margin-top:3px; line-height:1.3;">${(window as any).esc(customHeaderText).replace(/\n/g, '<br>')}</div>` : ''}
              </td>
              <!-- Código QR -->
              <td style="width:25%; vertical-align:middle; text-align:right;">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(qrData)}" style="width:80px; height:80px; object-fit:contain; border:1px solid #e2e8f0; padding:2px; border-radius:4px;" />
              </td>
            </tr>
          </table>

          <!-- Bloque de Datos de Cliente y de Factura -->
          <table style="width:100%; border-collapse:collapse; margin-bottom:12px;">
            <tr>
              <!-- Cliente -->
              <td style="width:58%; border:1px solid #000; border-radius:4px; padding:6px; vertical-align:top; line-height:1.4; font-size:9.5px;">
                <div style="border-bottom:1px solid #000; font-weight:bold; margin-bottom:4px; text-transform:uppercase; font-size:9.5px; padding-bottom:1px; color:#111;">Cliente / Adquirente</div>
                <strong>Cliente:</strong> ${(window as any).esc(customerObj?.name || 'Consumidor Final')}<br>
                <strong>NIT / Id:</strong> ${(window as any).esc(customerObj?.doc_number || customerObj?.nit || '—')}<br>
                <strong>Dirección:</strong> ${(window as any).esc(customerObj?.address || '—')}<br>
                <strong>Ciudad / Depto:</strong> ${(window as any).esc(customerCityDeptStr || '—')}<br>
                <strong>Teléfono:</strong> ${(window as any).esc(customerObj?.phone || '—')}<br>
                <strong>E-mail:</strong> ${(window as any).esc(customerObj?.email || '—')}<br>
                <strong>Condición:</strong> ${inv.payment_method === 'CREDITO' ? 'Crédito' : 'Contado'}
              </td>
              <!-- Espacio intermedio -->
              <td style="width:2%;"></td>
              <!-- Factura Metadatos -->
              <td style="width:40%; border:1px solid #000; border-radius:4px; padding:6px; vertical-align:top; line-height:1.4; font-size:9.5px;">
                <div style="color:#DC2626; font-size:10.5px; font-weight:bold; text-align:center; margin-bottom:4px; text-transform:uppercase; border-bottom:1px dashed #DC2626; padding-bottom:2px;">${(window as any).esc(docTitle)}</div>
                <div style="font-size:12.5px; font-weight:bold; text-align:center; margin-bottom:6px; font-family:monospace; color:#000;">${inv.number}</div>
                <strong>Fecha Emisión:</strong> ${(window as any).fmtDate(inv.date)}<br>
                <strong>Fecha Vencimiento:</strong> ${(window as any).fmtDate(dueDateStr)}<br>
                <strong>Orden de Compra:</strong> ${(window as any).esc(poNumberStr)}<br>
                <strong>N.º Pedido:</strong> ${(window as any).esc(orderNumberStr)}<br>
                <strong>N.º Remisión:</strong> ${(window as any).esc(remisionNumberStr)}<br>
                <strong>Vendedor:</strong> ${(window as any).esc(sellerNameStr)}
                ${(docType === 'NC' || docType === 'ND') ? `<br><strong>Doc. Referenciado:</strong> ${(window as any).esc(crossDocRefStr)}` : ''}
              </td>
            </tr>
          </table>

          <!-- Tabla de Artículos -->
          <table class="lines-table">
            <thead>
              <tr>
                <th style="width:4%; text-align:center;">Ite</th>
                <th style="width:12%;">Código</th>
                <th style="width:40%;">Descripción del Producto / Servicio</th>
                <th style="width:10%;">Referencia</th>
                <th style="width:6%; text-align:center;">UM</th>
                <th style="width:6%; text-align:right;">Cant.</th>
                <th style="width:10%; text-align:right;">Precio</th>
                <th style="width:6%; text-align:right;">Dto %</th>
                <th style="width:6%; text-align:right;">Imp %</th>
                <th style="width:10%; text-align:right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${lines.map((l, index) => {
                const iteNum = String(index + 1).padStart(3, '0');
                const prodCode = l.expand?.product_id?.code || 'S/C';
                const baseName = l.expand?.product_id?.name || l.description || 'Línea de Venta';
                const prodName = baseName + (l.expand?.product_id?.name && l.description && l.expand.product_id.name !== l.description ? ' - ' + l.description : '');
                const prodRef = l.expand?.product_id?.presentacion || '—';
                const prodUnit = l.expand?.product_id?.unit || 'UND';
                const lotBadge = l.lot_number ? `<span style="display:inline-block; margin-top:2px; font-size:8px; font-weight:bold; color:#6b21a8; background:#f3e8ff; border:1px solid #d8b4fe; border-radius:3px; padding:1px 4px; font-family:monospace; margin-right:4px;">LOTE: ${(window as any).esc(l.lot_number)}</span>` : '';
                const palletBadge = l.pallet_code ? `<span style="display:inline-block; margin-top:2px; font-size:8px; font-weight:bold; color:#0369a1; background:#e0f2fe; border:1px solid #7dd3fc; border-radius:3px; padding:1px 4px; font-family:monospace;">ESTIBA: ${(window as any).esc(l.pallet_code)}</span>` : '';
                const traceabilityHtml = (lotBadge || palletBadge) ? `<div style="margin-top:2px;">${lotBadge}${palletBadge}</div>` : '';
                return `
                  <tr>
                    <td style="text-align:center; font-family:monospace;">${iteNum}</td>
                    <td style="font-family:monospace;">${(window as any).esc(prodCode)}</td>
                    <td style="font-weight:600;">${(window as any).esc(prodName)}${traceabilityHtml}</td>
                    <td>${(window as any).esc(prodRef)}</td>
                    <td style="text-align:center;">${(window as any).esc(prodUnit)}</td>
                    <td style="text-align:right;">${(window as any).fmtN(l.qty)}</td>
                    <td style="text-align:right;">${(window as any).fmt(l.unit_price)}</td>
                    <td style="text-align:right;">${l.discount_rate ? l.discount_rate + '%' : '0%'}</td>
                    <td style="text-align:right;">${l.iva_rate}%</td>
                    <td style="text-align:right; font-weight:700; color:#000;">${(window as any).fmt(l.total)}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>

          <!-- Cuadro de Totales Multisección -->
          <table style="width:100%; border-collapse:collapse; border:1px solid #000; font-size:9.5px; margin-bottom:12px;">
            <tr>
              <!-- Subtotal y Descuentos -->
              <td style="width:18%; border:1px solid #000; padding:6px; vertical-align:top; line-height:1.4;">
                <div style="font-weight:bold; color:#333; margin-bottom:2px; text-transform:uppercase;">SUB TOTAL</div>
                <div style="font-size:11px; font-weight:bold; color:#000;">$ ${(window as any).fmtN(inv.subtotal || 0)}</div>
                
                <div style="font-weight:bold; color:#333; margin-top:10px; margin-bottom:2px; text-transform:uppercase;">DESCUENTOS</div>
                <div style="font-size:11px; font-weight:bold; color:#000;">$ ${inv.discount_amount ? (window as any).fmtN(inv.discount_amount) : '-'}</div>
              </td>
              
              <!-- Desglose de Tarifas IVA -->
              <td style="width:25%; border:1px solid #000; padding:6px; vertical-align:top;">
                <div style="font-weight:bold; color:#333; margin-bottom:5px; text-transform:uppercase; display:flex; justify-content:space-between; border-bottom:1.5px solid #000; padding-bottom:1px;">
                  <span>Tarifa</span>
                  <span>BASE</span>
                  <span>Vr. IMPUESTO</span>
                </div>
                ${ivaRowsHtml}
              </td>

              <!-- Retenciones -->
              <td style="width:22%; border:1px solid #000; padding:6px; vertical-align:top;">
                <div style="font-weight:bold; color:#c2410c; margin-bottom:5px; text-transform:uppercase; border-bottom:1.5px solid #c2410c; padding-bottom:1px;">TOTAL RETENCIONES</div>
                ${retRowsHtml}
              </td>

              <!-- Flete / Seguro -->
              <td style="width:15%; border:1px solid #000; padding:6px; vertical-align:top; line-height:1.4;">
                <div style="font-weight:bold; color:#333; margin-bottom:2px; text-transform:uppercase;">FLETE</div>
                <div style="font-size:10px; font-weight:bold; color:#000; margin-bottom:8px;">$ -</div>
                <div style="font-weight:bold; color:#333; margin-bottom:2px; text-transform:uppercase;">SEGURO</div>
                <div style="font-size:10px; font-weight:bold; color:#000;">$ -</div>
              </td>

              <!-- Total Neto / Factura -->
              <td style="width:20%; border:1px solid #000; padding:6px; vertical-align:top; background:#f8fafc; text-align:right; line-height:1.4;">
                <div style="font-weight:bold; color:#1e3a8a; text-transform:uppercase; text-align:left; margin-bottom:2px; font-size:9.5px;">TOTAL FACTURA</div>
                <div style="font-size:14.5px; font-weight:900; color:#1e3a8a; margin-bottom:8px;">$ ${(window as any).fmtN(totalNetoVal)}</div>
                <div style="font-size:8px; text-align:left; color:#475569; border-top:1px solid #e2e8f0; padding-top:4px; line-height:1.35;">
                  <strong>MONEDA:</strong> COP<br>
                  <strong>UNDS:</strong> ${totalUnits}<br>
                  <strong>ITEMS:</strong> ${lines.length}
                </div>
              </td>
            </tr>
          </table>

          <!-- Sección de Notas Legales, Resolución DIAN y Firmas -->
          <div style="font-size:9.5px; line-height:1.4; color:#111;">
            <div style="margin-bottom:8px;">
              <strong>Notas:</strong>
              <div style="font-weight:bold; background:#f8fafc; padding:5px; border:1px solid #cbd5e1; border-radius:4px; margin-top:2px;">
                ${totalEnLetras}
              </div>
            </div>

            <div style="margin:4px 0; text-align:justify; font-size:9px; color:#333; line-height:1.4;">
              ${customFooterText 
                ? (window as any).esc(customFooterText).replace(/\n/g, '<br>') 
                : `Esta factura es un título valor según el Artículo 774 del Código de Comercio colombiano. Factura de venta generada por Software ERP GRAVY v2.0 (UBL 2.1 DIAN). Autoriza ${(window as any).esc(compName)} / NIT.${(window as any).esc(compNit)}.`}
            </div>

            <p style="margin:4px 0; font-size:8.5px; color:#475569; font-weight:semibold;">
              ${resolutionStr}
            </p>

            <div style="margin-top:8px; border-top:1px solid #000; padding-top:5px; font-size:8.5px;">
              <strong>CUFE:</strong> <span style="font-family:monospace; word-break:break-all; font-weight:bold; color:#333;">${cufeVal}</span>
            </div>

            <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:flex-end; font-size:8px; color:#64748b;">
              <span>ORIGINAL</span>
              <span>Pag 1 de 1</span>
            </div>
          </div>
          
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
        </html>
      `;
    }

    docStr.write(htmlContent);
    docStr.close();
  } catch (err: any) {
    (window as any).showToast(err.message || 'Error al imprimir factura', 'error');
  }
};

// --- Dialogo de Razón / Anulación Común ---
window.openSalesReasonDialog = function(opts: any, onConfirm: (reason: string) => Promise<void>) {
  (window as any).openModal(
    opts.title,
    `
      <div class="space-y-4 text-sm" style="color:#374151">
        <div>${opts.messageHtml}</div>
        <div>
          <label class="form-label font-bold text-gray-700">Motivo <span style="color:#EF4444">*</span></label>
          <textarea id="sales-action-reason" class="form-input w-full" rows="4" placeholder="${(window as any).esc(opts.placeholder)}"></textarea>
          <p class="text-xs text-gray-500 mt-1">Este motivo quedará registrado en los logs de auditoría contable.</p>
        </div>
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn ${opts.actionClass}" id="sales-action-confirm-btn">${opts.actionLabel}</button>
    `
  );

  setTimeout(() => {
    const text = document.getElementById('sales-action-reason') as HTMLTextAreaElement;
    const btn = document.getElementById('sales-action-confirm-btn') as HTMLButtonElement;
    text?.focus();

    btn?.addEventListener('click', async () => {
      const reason = text?.value.trim() || '';
      if (reason.length < 8) {
        (window as any).showToast('Ingresa un motivo descriptivo de al menos 8 caracteres', 'warning');
        return;
      }
      try {
        btn.disabled = true;
        btn.textContent = 'Procesando...';
        await onConfirm(reason);
        (window as any).closeModal();
      } catch (err: any) {
        (window as any).showToast(err.message || 'Error', 'error');
        btn.disabled = false;
        btn.textContent = opts.actionLabel;
      }
    });
  }, 50);
};

// --- Detalle Completo de Factura ---
window.viewSalesInvoiceDetail = async function(id: string) {
  try {
    const [inv, lines, history, soConfig] = await Promise.all([
      (window as any).pb.get('invoices', id, { expand: 'customer_id,warehouse_id,tx_type_id' }),
      (window as any).API.getInvoiceLines(id),
      (window as any).pb.listAll('audit_log', { filter: `entity="Invoice" && entity_id="${(window as any).pb.escapeFilterValue(id)}"`, sort: '-event_at' }).catch(() => []),
      getSalesConfig(),
    ]);

    const meta = INV_STATUS[inv.status] || { label: inv.status, badge: 'badge-gray' };
    const client = inv.expand?.customer_id;
    const wh = inv.expand?.warehouse_id;

    // Extraer manifiestos de importación asociados a los productos
    const productsWithManifests = lines
      .map((l: any) => l.expand?.product_id)
      .filter((p: any) => p && p.manifest_pdf);

    const uniqueProducts = Array.from(new Map(productsWithManifests.map((p: any) => [p.id, p])).values());

    let manifestsHtml = '';
    if (uniqueProducts.length > 0) {
      manifestsHtml = `
        <div class="p-3.5 rounded-xl border flex flex-col gap-2" style="border-color:#FCA5A5; background:#FFF5F5">
          <span class="text-xs font-extrabold text-red-800 uppercase tracking-wider flex items-center gap-1.5">
            <i class="fas fa-file-pdf text-red-600 text-sm"></i> Manifiestos de Importación Asociados (${uniqueProducts.length})
          </span>
          <div class="flex flex-wrap gap-2 mt-1">
            ${uniqueProducts.map((p: any) => {
              const url = `${(window as any).PB_URL}/api/files/products/${p.id}/${p.manifest_pdf}${(window as any).pb.authToken ? '?token=' + (window as any).pb.authToken : ''}`;
              return `
                <a href="${url}" target="_blank" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-bold bg-white text-red-700 border-red-200 hover:bg-red-50 hover:border-red-300 transition-all shadow-sm">
                  <i class="fas fa-external-link-alt text-[10px]"></i> [${(window as any).esc(p.code)}] ${(window as any).esc(p.name)}
                </a>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    // Comprobante Diario
    let txLines: any[] = [];
    if (inv.tx_id) {
      txLines = await (window as any).API.getTxLines(inv.tx_id).catch(() => []);
    }

    const isNC = (inv.number && String(inv.number).startsWith('NC')) || inv.type === 'NC' || inv.expand?.tx_type_id?.code === 'NC';

    let isDianSent = false;
    if (inv.tx_id) {
      try {
        const einv = await (window as any).pb.list('einvoice_docs', {
          filter: `tx_id="${(window as any).pb.escapeFilterValue(inv.tx_id)}" && (status="enviada" || status="aceptada")`,
          perPage: 1
        });
        isDianSent = Boolean(einv && einv.items && einv.items.length > 0);
      } catch (_) {}
    }

    const auditHtml = history.length ? `
      <div class="mt-5 rounded-xl border p-4" style="border-color:#E5E7EB;background:#FCFCFD">
        <h4 class="font-bold text-gray-800 mb-2"><i class="fas fa-clock-rotate-left mr-2"></i>Historial de Auditoría</h4>
        <div class="space-y-2">
          ${history.map((h: any) => {
            const actionLabel = (window as any).translateAuditAction ? (window as any).translateAuditAction(h.action) : (h.action === 'CREATE' ? 'Creación' : (h.action === 'POST' ? 'Contabilización' : (h.action === 'UPDATE' ? 'Actualización' : (h.action || 'Evento'))));
            const detailText = h.details || h.description || `Registro procesado por ${h.username || 'Sistema'}`;
            const userText = h.username ? ` por <span class="font-semibold">${(window as any).esc(h.username)}</span>` : '';
            const dtText = (h.created || h.event_at || '').slice(0, 19).replace('T', ' ');
            return `
            <div class="rounded-lg border px-3 py-2 text-xs" style="border-color:#E5E7EB;background:#fff">
              <div class="flex justify-between font-semibold text-blue-700">
                <span><i class="fas fa-caret-right mr-1.5 text-blue-500"></i>${actionLabel}${userText}</span>
                <span class="text-gray-500 font-mono">${dtText}</span>
              </div>
              <p class="text-gray-700 mt-1">${(window as any).esc(detailText)}</p>
            </div>
          `;}).join('')}
        </div>
      </div>` : '';

    const bodyHtml = `
      <div class="space-y-6 text-sm" style="color:#374151">
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 rounded-xl" style="background:#F9FAFB">
          <div><span class="text-xs text-gray-500 block">Número</span><p class="font-mono font-bold text-blue-700">${(window as any).esc(inv.number)}</p></div>
          <div><span class="text-xs text-gray-500 block">Estado</span><p><span class="badge ${meta.badge}">${meta.label}</span></p></div>
          <div><span class="text-xs text-gray-500 block">Fecha</span><p>${(window as any).esc(inv.date)}</p></div>
          <div><span class="text-xs text-gray-500 block">Cliente</span><p class="font-semibold">${client ? (window as any).esc(client.name) : '—'}</p></div>
          <div><span class="text-xs text-gray-500 block">Forma Pago</span><p>${(window as any).esc(inv.payment_method)}</p></div>
          <div><span class="text-xs text-gray-500 block">Bodega Origen</span><p>${wh ? (window as any).esc(wh.name) : '—'}</p></div>
          ${inv.due_date ? `<div><span class="text-xs text-gray-500 block">Vencimiento</span><p>${inv.due_date}</p></div>` : ''}
          ${inv.notes ? `<div class="md:col-span-3"><span class="text-xs text-gray-500 block">Notas</span><p class="text-gray-600 italic">${(window as any).esc(inv.notes)}</p></div>` : ''}
        </div>

        ${manifestsHtml}

        <div class="border rounded-xl overflow-hidden mb-4" style="border-color:#F0F0F0">
          <table class="data-table">
            <thead>
              <tr>
                <th style="color:#000">Producto / Servicio</th>
                <th class="text-right" style="color:#000">Cant.</th>
                <th class="text-right" style="color:#000">P. Unit.</th>
                <th class="text-right" style="color:#000">IVA %</th>
                <th class="text-right" style="color:#000">Total</th>
              </tr>
            </thead>
            <tbody>
              ${lines.map((l: any) => {
                const parts = String(l.description || l.expand?.product_id?.name || 'Línea de Venta').split(' — ');
                const mainName = parts[0] || 'Línea de Venta';
                const comment = l.item_notes || (parts.length > 1 ? parts.slice(1).join(' — ') : '');
                return `
                <tr>
                  <td>
                    <div>
                      <span class="font-mono text-xs text-blue-500 mr-1">[${(window as any).esc(l.expand?.product_id?.code || 'S/C')}]</span> 
                      <span class="font-semibold text-gray-800">${(window as any).esc(mainName)}</span>
                      ${l.lot_number ? `<span class="badge text-[10px] px-1.5 py-0.5 ml-1.5" style="background:#F3E8FF;color:#7E22CE"><i class="fas fa-barcode mr-1"></i>Lote: ${(window as any).esc(l.lot_number)}</span>` : ''}
                      ${l.pallet_code ? `<span class="badge text-[10px] px-1.5 py-0.5 ml-1" style="background:#E0F2FE;color:#0369A1"><i class="fas fa-pallet mr-1"></i>Estiba: ${(window as any).esc(l.pallet_code)}</span>` : ''}
                    </div>
                    ${comment ? `<div class="text-xs text-indigo-700/80 italic mt-0.5"><i class="fa-solid fa-quote-left text-[9px] mr-1 text-indigo-400"></i>${(window as any).esc(comment)}</div>` : ''}
                  </td>
                  <td class="text-right">${(window as any).fmtN(l.qty)}</td>
                  <td class="text-right">${(window as any).fmt(l.unit_price)}</td>
                  <td class="text-right">${l.iva_rate}%</td>
                  <td class="text-right font-bold text-gray-800">${(window as any).fmt(l.total)}</td>
                </tr>
              `;}).join('')}
            </tbody>
          </table>
        </div>

        <div class="flex justify-end p-4 rounded-xl" style="background:#F9FAFB">
          <div class="text-sm space-y-1 min-w-64">
            <div class="flex justify-between gap-8"><span style="color:#6B7280">Subtotal:</span><span class="font-semibold">${(window as any).fmt(inv.subtotal || 0)}</span></div>
            <div class="flex justify-between gap-8"><span style="color:#6B7280">IVA:</span>     <span class="font-semibold">${(window as any).fmt(inv.iva_total || 0)}</span></div>
            <div class="flex justify-between gap-8"><span style="color:#6B7280">Retenciones a favor:</span><span class="font-semibold text-orange-600">- ${(window as any).fmt(inv.ret_total || 0)}</span></div>
            <div class="flex justify-between gap-8 border-t pt-2 text-base" style="border-color:#E5E7EB"><span class="font-bold text-gray-800">TOTAL NETO (CxC):</span><span class="font-bold text-blue-700">${(window as any).fmt(inv.payable_total ?? inv.total ?? 0)}</span></div>
          </div>
        </div>

        <!-- Asiento Diario -->
        ${txLines.length ? `
          <div class="border rounded-xl p-4 space-y-3" style="border-color:#E5E7EB;background:#FCFCFD">
            <h4 class="font-bold text-gray-800 border-b pb-1.5"><i class="fas fa-book-open mr-2 text-purple-600"></i>Asiento Diario Contable [${(window as any).esc(inv.tx_number || 'FV')}]</h4>
            <table class="data-table text-xs">
              <thead>
                <tr>
                  <th style="color:#000">Cuenta</th>
                  <th style="color:#000">Tercero</th>
                  <th style="color:#000">Descripción</th>
                  <th class="text-right" style="color:#000">Débito</th>
                  <th class="text-right" style="color:#000">Crédito</th>
                </tr>
              </thead>
              <tbody>
                ${txLines.map(tl => `
                  <tr>
                    <td class="font-semibold">${(window as any).esc(tl.expand?.account_id?.code)} - ${(window as any).esc(tl.expand?.account_id?.name)}</td>
                    <td>${(window as any).esc(tl.expand?.third_party_id?.name || 'S/T')}</td>
                    <td class="text-gray-500">${(window as any).esc(tl.description)}</td>
                    <td class="text-right font-bold text-emerald-700">${tl.debit > 0 ? (window as any).fmt(tl.debit) : '—'}</td>
                    <td class="text-right font-bold text-rose-700">${tl.credit > 0 ? (window as any).fmt(tl.credit) : '—'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${auditHtml}
      </div>
    `;

    const footer = `
      <div class="w-full flex flex-wrap items-center justify-between gap-3 pt-1">
        <!-- Zona Izquierda: Salida -->
        <div class="flex items-center gap-2">
          <button type="button" class="btn btn-outline" onclick="closeModal()">
            <i class="fas fa-xmark mr-1"></i> Cerrar
          </button>
        </div>

        <!-- Zona Derecha: Impresión, Flujo DIAN y Menú Más Acciones -->
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" class="btn btn-outline btn-sm text-blue-700 border-blue-300 bg-blue-50/50 hover:bg-blue-100 flex items-center gap-1.5" onclick="window.openDocumentTrackingModal('invoice', '${inv.id}')" title="Ver Expediente de Seguimiento Comercial y Logístico">
            <i class="fas fa-route text-blue-600"></i>
            <span>Seguimiento</span>
          </button>
          <!-- Grupo de Impresión Rápida -->
          <button type="button" class="btn btn-outline btn-sm px-3 flex items-center gap-1.5" style="border-color:#10B981;color:#059669;background:#ECFDF5" onclick="window.sendInvoicePdfViaWhatsApp('${inv.id}')" title="Enviar PDF oficial de la Factura por WhatsApp">
            <i class="fab fa-whatsapp text-emerald-600"></i>
            <span>Enviar WhatsApp</span>
          </button>
          <div class="inline-flex rounded-xl shadow-2xs border border-purple-200 overflow-hidden bg-white">
            <button type="button" class="btn btn-primary btn-sm px-3 rounded-none border-0 flex items-center gap-1.5" onclick="window.printInvoiceCarta('${inv.id}')" title="Imprimir Formato Carta / PDF">
              <i class="fas fa-print"></i>
              <span>Imprimir Carta</span>
            </button>
            <button type="button" class="px-2.5 py-1.5 bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors border-l border-purple-200 text-xs font-semibold flex items-center gap-1" onclick="window.showThermalTicketReceipt('${inv.id}', 0, 0)" title="Imprimir Tirilla POS 80mm">
              <i class="fas fa-receipt"></i>
              <span>Tirilla</span>
            </button>
          </div>

          <!-- Si es Borrador -->
          ${inv.status === 'draft' ? `
            <button type="button" class="btn btn-outline btn-sm" onclick="closeModal(); window.editSalesInvoice('${inv.id}')">
              <i class="fas fa-pen mr-1"></i> Editar
            </button>
            ${(soConfig.operational.dian_dependent_posting && inv.is_electronic) ? `
              <button type="button" class="btn btn-primary btn-sm" onclick="closeModal(); window.contabilizarVenta('${inv.id}', '${inv.number}', true)">
                <i class="fas fa-paper-plane mr-1"></i> Firmar y Contabilizar
              </button>
            ` : `
              <button type="button" class="btn btn-primary btn-sm" onclick="closeModal(); window.contabilizarVenta('${inv.id}', '${inv.number}', false)">
                <i class="fas fa-check-double mr-1"></i> Contabilizar
              </button>
            `}
          ` : ''}

          <!-- Si es Contabilizada y tiene TX para DIAN -->
          ${(inv.status === 'posted' && inv.tx_id) ? `
            <button type="button" class="btn btn-secondary btn-sm" onclick="window.emitInvoiceToDian('${inv.tx_id}', '${inv.number}')">
              <i class="fas fa-paper-plane mr-1"></i> Emitir a DIAN
            </button>
          ` : ''}

          <!-- Dropdown Más Acciones -->
          <div class="relative inline-block text-left" id="so-modal-more-actions-wrap">
            <button type="button" class="btn btn-outline btn-sm flex items-center gap-1.5 text-gray-700 hover:bg-gray-50 border-gray-300 shadow-2xs" onclick="window.toggleSoModalActionDropdown(event)">
              <span>Más acciones</span>
              <i class="fas fa-chevron-down text-[10px] text-gray-500"></i>
            </button>
            <div id="so-modal-action-menu" class="hidden absolute right-0 bottom-full mb-2 w-56 rounded-2xl bg-white shadow-xl border border-gray-200/90 py-1.5 z-50">
              ${inv.status === 'posted' && ((window as any).can('canWrite') && !isNC) ? `
                <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="closeModal(); window.openChangePaymentMethodModal('${inv.id}', '${inv.number}')">
                  <i class="fas fa-credit-card text-emerald-600 w-4"></i>
                  <span>Cambiar forma de pago</span>
                </button>
              ` : ''}
              ${inv.status === 'posted' && inv.tx_id ? `
                <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-blue-700 hover:bg-blue-50 flex items-center gap-2.5 transition-colors font-semibold" onclick="window.checkSalesInvoiceDianStatus('${inv.tx_id}', '${inv.number}')">
                  <i class="fas fa-arrows-rotate text-blue-600 w-4"></i>
                  <span>Consultar Estado DIAN</span>
                </button>
                <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="window.showDianLogsModal('${inv.tx_id}', '${inv.number}')">
                  <i class="fas fa-list-check text-indigo-600 w-4"></i>
                  <span>Ver Log DIAN</span>
                </button>
                <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="closeModal(); window.seeSalesTxDetail('${inv.tx_id}')">
                  <i class="fas fa-book-open text-purple-600 w-4"></i>
                  <span>Ver asiento contable</span>
                </button>
              ` : ''}
              ${inv.status === 'posted' ? `
                <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="closeModal(); window.openSalesNotePreModal('${inv.id}', '${inv.number}')">
                  <i class="fas fa-file-invoice-dollar text-violet-600 w-4"></i>
                  <span>Generar Nota / Ajuste DIAN</span>
                </button>
              ` : ''}
              <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="closeModal(); window.duplicateSalesInvoice('${inv.id}')">
                <i class="fas fa-clone text-teal-600 w-4"></i>
                <span>Duplicar Factura</span>
              </button>
              ${(inv.status === 'posted' && !isNC && !isDianSent && (window as any).can('canWrite')) ? `
                <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-amber-800 hover:bg-amber-50 flex items-center gap-2.5 transition-colors font-medium" onclick="closeModal(); window.revertSalesInvoiceToDraftDirect('${inv.id}', '${inv.number}')">
                  <i class="fas fa-rotate-left text-amber-600 w-4"></i>
                  <span>Volver a Borrador</span>
                </button>
              ` : ''}
              ${inv.status === 'draft' ? `
                <div class="my-1 border-t border-gray-100"></div>
                <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-rose-700 hover:bg-rose-50 flex items-center gap-2.5 transition-colors font-medium" onclick="closeModal(); window.deleteSalesInvoiceDraft('${inv.id}', '${inv.number}')">
                  <i class="fas fa-trash text-rose-600 w-4"></i>
                  <span>Eliminar Borrador</span>
                </button>
              ` : ''}
              ${(inv.status === 'posted' && !isNC && !isDianSent) ? `
                <div class="my-1 border-t border-gray-100"></div>
                <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-rose-700 hover:bg-rose-50 flex items-center gap-2.5 transition-colors font-medium" onclick="closeModal(); window.voidSalesInvoiceDirect('${inv.id}', '${inv.number}')">
                  <i class="fas fa-ban text-rose-600 w-4"></i>
                  <span>Anular Factura</span>
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;

    (window as any).openModal(`Detalle de Documento Comercial`, bodyHtml, footer, true);
  } catch (err: any) {
    (window as any).showToast(err.message || 'Error al cargar detalle', 'error');
  }
};

window.emitInvoiceToDian = async function(txId: string, docNumber: string) {
  if (!txId) {
    (window as any).showToast('Esta factura no tiene una transacción contable asociada para emitir a la DIAN', 'warning');
    return;
  }
  
  (window as any).confirmDialog(
    'Emitir a la DIAN',
    `¿Deseas firmar digitalmente y emitir la factura <strong>${docNumber}</strong> a la DIAN?<br><br>Esta acción enviará la información de la transacción y generará el XML UBL 2.1 firmado.`,
    async () => {
      const progress = createSigningProgressOverlay(`Factura ${docNumber}`, false);
      const refreshList = () => {
        (window as any).closeModal();
        if (typeof (window as any).reloadTab === 'function') {
          (window as any).reloadTab('ventas');
        } else {
          (window as any).renderVentas();
        }
      };
      try {
        progress.setStep('dian', 'active', 'Firmando XML UBL 2.1 y enviando ante la DIAN...');
        progress.setStep('email', 'pending', 'Esperando respuesta de la DIAN...');
        const res = await (window as any).pb.send('/api/dian/emit', {
          method: 'POST',
          body: JSON.stringify({ txId: txId }),
          headers: { 'Content-Type': 'application/json' }
        });
        
        if (res && res.success) {
          progress.setStep('dian', 'done', `Estado DIAN: ${res.status || 'aceptada'}${res.simulated ? ' (Simulado)' : ''}`);
          progress.setStep(
            'email',
            res.emailSent ? 'done' : 'warning',
            res.emailSent ? `Enviado a ${res.emailTo || 'cliente'}` : (res.emailError || 'No se pudo enviar automáticamente')
          );
          progress.finish({
            ok: true,
            title: `Factura ${docNumber} firmada`,
            subtitle: 'Proceso de emisión electrónica completado.',
            dianStatus: res.status || 'aceptada',
            cufe: res.cufe || '',
            emailSent: !!res.emailSent,
            emailTo: res.emailTo || '',
            emailError: res.emailError || '',
            txId,
            onClose: refreshList
          });
        } else {
          const errMsg = res?.dianResponse || 'Respuesta desconocida';
          progress.setStep('dian', 'error', errMsg);
          progress.setStep('email', 'error', 'Cancelado por fallo en firma DIAN');
          progress.finish({
            ok: false,
            title: `Error al firmar ${docNumber}`,
            subtitle: 'La DIAN no aceptó el documento.',
            errorMessage: errMsg
          });
        }
      } catch (err: any) {
        const errMsg = err.response?.message || err.message || 'Error al emitir a la DIAN';
        progress.setStep('dian', 'error', errMsg);
        progress.setStep('email', 'error', 'No se ejecutó el envío de correo');
        progress.finish({
          ok: false,
          title: `Error al firmar ${docNumber}`,
          subtitle: 'Ocurrió un inconveniente durante la emisión.',
          errorMessage: errMsg
        });
      }
    }
  );
};

window.showDianLogsModal = async function(txId: string, docNumber: string) {
  (window as any).openModal(
    `<i class="fas fa-satellite-dish mr-2 text-indigo-600"></i>Logs de Transmisión DIAN — ${(window as any).esc(docNumber || txId)}`,
    `<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando historial de transmisión...</div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>`,
    true
  );

  try {
    const res: any = await (window as any).pb.send(`/api/dian/logs?tx_id=${encodeURIComponent(txId)}&limit=10`, { method: 'GET' });
    const logs = (res && res.data) ? res.data : [];

    if (!logs.length) {
      const emptyHtml = `
        <div class="p-6 text-center text-gray-500">
          <i class="fas fa-inbox text-3xl mb-2 text-gray-400 block"></i>
          <p>No se registran eventos de transmisión para el documento <strong>${(window as any).esc(docNumber || txId)}</strong>.</p>
          <p class="text-xs text-gray-400 mt-1">Usa el botón "Emitir a DIAN" para enviar este comprobante.</p>
        </div>
      `;
      (window as any).openModal(`<i class="fas fa-satellite-dish mr-2 text-indigo-600"></i>Logs de Transmisión DIAN — ${(window as any).esc(docNumber || txId)}`, emptyHtml, `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>`, true);
      return;
    }

    const bodyHtml = `
      <div class="space-y-4 text-xs">
        ${logs.map((l: any, i: number) => {
          const isOk = l.success;
          const statusBadge = isOk
            ? `<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Aceptada / OK (${l.status_code})</span>`
            : `<span class="badge badge-red"><i class="fas fa-circle-xmark mr-1"></i>Rechazada / Error (${l.status_code})</span>`;

          return `
            <div class="border rounded-xl p-3.5 ${isOk ? 'border-emerald-200 bg-emerald-50/20' : 'border-rose-200 bg-rose-50/20'}">
              <div class="flex items-center justify-between mb-2 pb-2 border-b border-gray-200">
                <div class="flex items-center gap-2">
                  <span class="font-bold text-gray-800 text-sm font-mono">Intento #${logs.length - i}</span>
                  ${statusBadge}
                  <span class="badge badge-gray text-[10px] font-mono">${(window as any).esc(l.provider && !/facturatech/i.test(l.provider) ? (l.provider.toUpperCase().includes('MATIAS') ? 'DIAN API' : l.provider) : 'UBL 2.1')} · ${l.duration_ms || 0}ms</span>
                </div>
                <span class="text-gray-500 font-mono">${l.created ? l.created.slice(0, 19).replace('T', ' ') : ''}</span>
              </div>

              ${l.cufe ? `
                <div class="mb-2">
                  <span class="font-bold text-gray-700 block text-[11px]">CUFE / CUDE:</span>
                  <p class="font-mono text-[10px] bg-white p-1.5 rounded border border-gray-200 break-all select-all text-slate-700">${(window as any).esc(l.cufe)}</p>
                </div>
              ` : ''}

              ${l.error_message ? `
                <div class="mb-2">
                  <span class="font-bold text-rose-700 block text-[11px]">Mensaje / Detalle de Respuesta:</span>
                  <div class="text-rose-800 bg-white p-2 rounded border border-rose-200 font-mono text-[11px] leading-relaxed break-words">${(window as any).esc(l.error_message)}</div>
                </div>
              ` : ''}

              <div class="flex gap-2 mt-2 pt-2 border-t border-gray-200">
                <details class="w-full text-[10px]">
                  <summary class="cursor-pointer text-indigo-600 font-semibold select-none hover:underline">
                    <i class="fas fa-code mr-1"></i>Ver Respuesta JSON Completa
                  </summary>
                  <pre class="mt-2 bg-slate-900 text-emerald-400 p-2.5 rounded-lg overflow-x-auto max-h-48 text-[10px]">${(window as any).esc(l.response_payload || '{}')}</pre>
                </details>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    (window as any).openModal(
      `<i class="fas fa-satellite-dish mr-2 text-indigo-600"></i>Logs de Transmisión DIAN — ${(window as any).esc(docNumber || txId)}`,
      bodyHtml,
      `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>`,
      true
    );
  } catch (err: any) {
    (window as any).showToast('Error cargando logs DIAN: ' + err.message, 'error');
  }
};

window.editSalesInvoice = async function(id: string) {
  try {
    await openSalesForm(id, () => ((window as any).reloadTab ? (window as any).reloadTab('ventas') : renderVentas()));
  } catch (err: any) {
    console.error("Error abriendo borrador para edición:", err);
    (window as any).showToast?.("Error al cargar la factura en borrador: " + (err.message || err), "error");
  }
};

window.duplicateSalesInvoice = async function(id: string) {
  try {
    (window as any).showToast?.('Preparando duplicado...', 'info');

    // 1. Obtener la factura original y sus líneas
    const [originalInv, originalLines] = await Promise.all([
      (window as any).pb.get('invoices', id),
      (window as any).API.getInvoiceLines(id),
    ]);

    // 2. Cargar la configuración de ventas para obtener el plazo de vencimiento por defecto
    const soConfig = await getSalesConfig();

    // 3. Generar el nuevo consecutivo (número temporal) en estado borrador
    const today = (window as any).todayStr();
    const todayStr = today.replaceAll('-', '');
    const rand = String(Date.now()).slice(-4);
    let draftPrefix = 'FV';
    
    // Intentar obtener el prefijo del tipo de comprobante seleccionado
    if (originalInv.tx_type_id) {
      try {
        const tObj = await (window as any).pb.get('transaction_types', originalInv.tx_type_id);
        if (tObj && tObj.prefix) {
          draftPrefix = tObj.prefix;
        }
      } catch (_) {}
    }
    const newNumber = '';

    // 4. Calcular nueva fecha de vencimiento
    const defaultDueDays = soConfig?.operational?.default_due_days || 0;
    const newDueDate = (window as any).addDaysToDateStr(today, defaultDueDays);

    // 5. Resolver sucursal activa o por defecto del usuario
    const activeBranchId = localStorage.getItem('active_branch_id');
    const currentUser = (window as any).pb.currentUser;
    const targetBranchId = (activeBranchId && activeBranchId !== 'TODAS')
      ? activeBranchId
      : (currentUser?.default_branch_id || null);

    // 6. Preparar cabecera limpia para el duplicado (sin guardar en BD hasta que el usuario confirme)
    const header = {
      number: newNumber,
      customer_id: originalInv.customer_id,
      warehouse_id: originalInv.warehouse_id || null,
      seller_id: originalInv.seller_id || null,
      commission_rate: 0,
      commission_amount: 0,
      date: today,
      due_date: newDueDate,
      notes: `Duplicado de factura ${originalInv.number}. ${originalInv.notes || ''}`.trim(),
      payment_method: originalInv.payment_method || 'EFECTIVO',
      payment_form: (originalInv.payment_form === '2' || originalInv.payment_method === 'CREDITO') ? '2' : '1',
      payment_dian_code: originalInv.payment_dian_code || '10',
      bank_account_id: originalInv.bank_account_id || null,
      po_number: originalInv.po_number || '',
      remision_number: originalInv.remision_number || '',
      payment_split: originalInv.payment_split || null,
      discount_amount: originalInv.discount_amount || 0,
      subtotal: originalInv.subtotal || 0,
      iva_total: originalInv.iva_total || 0,
      ret_total: originalInv.ret_total || 0,
      total: originalInv.total || 0,
      payable_total: originalInv.payable_total || 0,
      ret_mode: originalInv.ret_mode || 'header',
      ret_rule_renta_id: originalInv.ret_rule_renta_id || null,
      ret_rule_ica_id: originalInv.ret_rule_ica_id || null,
      ret_rule_iva_id: originalInv.ret_rule_iva_id || null,
      tx_type_id: originalInv.tx_type_id || null,
      dian_resolution_id: originalInv.dian_resolution_id || null,
      sales_order_id: null,
      cross_doc_ref: null,
      branch_id: targetBranchId || originalInv.branch_id || null,
      third_party_branch_id: originalInv.third_party_branch_id || null,
      has_pending_delivery: originalInv.has_pending_delivery || false,
      delivery_fulfillment_status: originalInv.has_pending_delivery ? 'PENDIENTE' : 'NO_REQUIERE',
      status: 'draft',
      is_electronic: originalInv.is_electronic !== false,
    };

    // 7. Preparar las líneas de la factura
    const lines = originalLines.map((l: any) => ({
      product_id: l.product_id,
      warehouse_id: l.warehouse_id || originalInv.warehouse_id || null,
      qty: l.qty,
      unit_price: l.unit_price,
      iva_rate: l.iva_rate,
      iva_amount: l.iva_amount,
      subtotal: l.subtotal,
      total: l.total,
      discount_rate: l.discount_rate || 0,
      discount_pct: l.discount_pct ?? l.discount_rate ?? 0,
      discount_amount: l.discount_amount || 0,
      account_id: l.account_id || null,
      ret_rule_id: l.ret_rule_id || null,
      description: l.description || '',
      item_notes: l.item_notes || '',
      notes: l.notes || '',
      cost_price: l.cost_price || 0,
      lot_id: l.lot_id || null,
      lot_number: l.lot_number || '',
      pallet_id: l.pallet_id || null,
      pallet_code: l.pallet_code || '',
      boxes_qty: l.boxes_qty || 0,
    }));

    // 8. Abrir el formulario precargado como nueva factura (respeta parámetros de contabilización/firma y evita borradores huérfanos)
    (window as any).__soPreservedState = { inv: header, lines };
    (window as any).showToast?.(`Factura ${originalInv.number} cargada como duplicado. Revisa y guarda para confirmar.`, 'info');
    await openSalesForm(null, () => ((window as any).reloadTab ? (window as any).reloadTab('ventas') : renderVentas()));

  } catch (err: any) {
    console.error("Error al duplicar factura:", err);
    (window as any).showToast?.("Error al duplicar la factura: " + (err.message || err), "error");
  }
};

let _isPostingSalesInvoice = false;
window.contabilizarVenta = function(id: string, number: string, isElectronic: boolean = false) {
  if (_isPostingSalesInvoice) return;
  const title = isElectronic ? 'Firmar y Contabilizar Factura' : 'Contabilizar Factura de Venta';
  const body = isElectronic
    ? `¿Confirmas la firma y contabilización de la factura de venta <strong>${number}</strong>?<br><br>
       Esta operación:<br>
       • Contabilizará localmente el asiento de diario y afectará Kardex<br>
       • Firmará y enviará inmediatamente el documento XML UBL 2.1 ante la DIAN.`
    : `¿Confirmas la contabilización en caliente de la factura de venta <strong>${number}</strong>?<br><br>
       Esta operación:<br>
       • Reducirá las existencias en bodega físicas vía Kardex (Movimiento SALIDA)<br>
       • Publicará el asiento contable diario de cobro e IVA generado<br>
       • Registrará automáticamente el Costo de Ventas (COGS) a costo promedio en el diario contable`;

  (window as any).confirmDialog(
    title,
    body,
    async () => {
      if (_isPostingSalesInvoice) return;
      _isPostingSalesInvoice = true;
      const progress = isElectronic ? createSigningProgressOverlay(`Factura ${number}`, true) : null;
      const refreshList = () => {
        if (typeof (window as any).reloadTab === 'function') {
          (window as any).reloadTab('ventas');
        } else {
          renderVentas();
        }
      };
      try {
        const isDianDep = !!(window as any).__soConfig?.operational?.dian_dependent_posting;
        if (isElectronic && isDianDep) {
          progress?.setStep('post', 'active', 'Validando requisitos DIAN y contabilizando...');
          await (window as any).API.validateInvoiceForDianEmit(id);
        }
        const postRes = await (window as any).API.postInvoice(id);
        progress?.setStep('post', 'done', 'Asiento contable aprobado y Kardex actualizado');

        if (isElectronic) {
          try {
            progress?.setStep('dian', 'active', 'Firmando XML UBL 2.1 y enviando ante la DIAN...');
            const resolvedTxId = postRes?.tx?.id || postRes?.inv?.tx_id || (await (window as any).pb.get('invoices', id)).tx_id;
            const res = await (window as any).pb.send('/api/dian/emit', {
              method: 'POST',
              body: JSON.stringify({ txId: resolvedTxId }),
              headers: { 'Content-Type': 'application/json' }
            });
            if (res && res.success) {
              progress?.setStep('dian', 'done', `Estado DIAN: ${res.status || 'aceptada'}`);
              progress?.setStep(
                'email',
                res.emailSent ? 'done' : 'warning',
                res.emailSent ? `Enviado a ${res.emailTo || 'cliente'}` : (res.emailError || 'No se pudo enviar automáticamente')
              );
              progress?.finish({
                ok: true,
                title: `Factura ${number} firmada y contabilizada`,
                subtitle: 'Proceso completado exitosamente.',
                dianStatus: res.status || 'aceptada',
                cufe: res.cufe || '',
                emailSent: !!res.emailSent,
                emailTo: res.emailTo || '',
                emailError: res.emailError || '',
                txId: resolvedTxId,
                onClose: refreshList
              });
            } else {
              const errMsg = res?.dianResponse || 'Error de emisión';
              if (isDianDep) {
                await (window as any).API.rollbackInvoicePosting(id, 'revertir_borrador', `Emisión rechazada: ${errMsg}`).catch(() => {});
                await (window as any).pb.update('invoices', id, { status: 'draft', tx_id: '', inv_movement_id: '' });
              }
              progress?.setStep('dian', 'error', errMsg);
              progress?.setStep('email', 'error', 'Cancelado por rechazo DIAN');
              progress?.finish({
                ok: false,
                title: `Firma DIAN rechazada (${number})`,
                subtitle: isDianDep ? 'Contabilización e inventario revertidos a borrador.' : 'Contabilizada localmente, falló envío DIAN.',
                errorMessage: errMsg,
                onClose: refreshList
              });
            }
          } catch (dianErr: any) {
            const errMsg = dianErr?.message || 'Error de emisión';
            if (isDianDep) {
              await (window as any).API.rollbackInvoicePosting(id, 'revertir_borrador', `Error DIAN: ${errMsg}`).catch(() => {});
              await (window as any).pb.update('invoices', id, { status: 'draft', tx_id: '', inv_movement_id: '' });
            }
            progress?.setStep('dian', 'error', errMsg);
            progress?.setStep('email', 'error', 'No se ejecutó el envío de correo');
            progress?.finish({
              ok: false,
              title: `Error al emitir ${number}`,
              subtitle: isDianDep ? 'Contabilización e inventario revertidos a borrador.' : 'Contabilizada localmente, falló envío DIAN.',
              errorMessage: errMsg,
              onClose: refreshList
            });
          }
        } else {
          (window as any).showToast(`Factura ${number} contabilizada exitosamente con Kardex y COGS`, 'success');
          refreshList();
        }
      } catch (err: any) {
        if (progress) {
          progress.setStep('post', 'error', err.message || 'Error al contabilizar');
          progress.setStep('dian', 'error', 'Detenido');
          progress.setStep('email', 'error', 'Detenido');
          progress.finish({
            ok: false,
            title: `Error al procesar ${number}`,
            subtitle: 'No se pudo completar la contabilización.',
            errorMessage: err.message || 'Error al contabilizar'
          });
        } else {
          (window as any).showToast(err.message || 'Error al contabilizar', 'error');
        }
      } finally {
        _isPostingSalesInvoice = false;
      }
    }
  );
};

window.deleteSalesInvoiceDraft = function(id: string, number: string) {
  (window as any).confirmDialog(
    'Eliminar Borrador de Factura',
    `¿Estás seguro de eliminar el borrador de factura comercial <strong>${number}</strong>? Esta acción es definitiva.`,
    async () => {
      try {
        await (window as any).API.deleteInvoiceDraft(id);
        (window as any).showToast('Factura borrador y componentes asociados eliminados', 'success');
        if (typeof (window as any).reloadTab === 'function') {
          (window as any).reloadTab('ventas');
        } else {
          renderVentas();
        }
      } catch (err: any) {
        (window as any).showToast(err.message || 'Error al eliminar borrador', 'error');
      }
    }
  );
};

window.voidSalesInvoiceDirect = function(id: string, number: string) {
  (window as any).openSalesReasonDialog(
    {
      title: 'Anular Factura de Venta',
      messageHtml: `<p>Se anulará definitivamente la factura de venta contabilizada <strong>${(window as any).esc(number)}</strong>.</p>
                    <p class="mt-2">• Se anulará el asiento contable vinculado</p>
                    <p>• Se revertirá el movimiento Kardex reingresando los productos a bodega</p>`,
      actionLabel: 'Anular Factura',
      actionClass: 'btn-danger',
      placeholder: 'Escribe el motivo legal de anulación de la factura...',
    },
    async (reason: string) => {
      await (window as any).API.voidInvoice(id, reason);
      (window as any).showToast(`Factura de venta ${number} anulada. Contabilidad e inventario revertidos.`, 'success');
      if (typeof (window as any).reloadTab === 'function') {
        (window as any).reloadTab('ventas');
      } else {
        renderVentas();
      }
    }
  );
};

window.revertSalesInvoiceToDraftDirect = function(id: string, number: string) {
  (window as any).openSalesReasonDialog(
    {
      title: 'Volver Factura a Borrador',
      messageHtml: `<p>Se devolverá la factura contabilizada <strong>${(window as any).esc(number)}</strong> a estado <strong>Borrador</strong> conservando su consecutivo.</p>
                    <div class="mt-2.5 p-3 rounded-xl bg-amber-50/60 border border-amber-200/80 text-xs text-amber-900 space-y-1.5">
                      <div class="font-bold flex items-center gap-1.5"><i class="fas fa-triangle-exclamation text-amber-600"></i> Efectos de la reversión contable:</div>
                      <div>• Se anulará el asiento contable diario vinculado (Cuentas 13 / 41 / 24).</div>
                      <div>• Se revertirá el Kardex de inventario reingresando los productos a bodega.</div>
                      <div>• Podrás editar clientes, cantidades, precios o productos y volver a contabilizarla.</div>
                    </div>`,
      actionLabel: 'Confirmar y Volver a Borrador',
      actionClass: 'btn-warning',
      placeholder: 'Escribe el motivo detallado de la reversión a borrador (mínimo 8 caracteres)...',
    },
    async (reason: string) => {
      try {
        await (window as any).API.revertInvoiceToDraft(id, reason);
        (window as any).showToast(`Factura ${number} devuelta a borrador exitosamente. Asiento contable e inventario revertidos.`, 'success');
        if (typeof (window as any).reloadTab === 'function') {
          (window as any).reloadTab('ventas');
        } else {
          renderVentas();
        }
      } catch (err: any) {
        (window as any).showToast(err.message || 'Error al devolver factura a borrador', 'error');
      }
    }
  );
};

(window as any).checkSalesInvoiceDianStatus = async function(txId: string, docNumber: string) {
  if (!txId) {
    (window as any).showToast('Este documento no tiene transacción DIAN vinculada.', 'warning');
    return;
  }
  try {
    (window as any).showToast(`Consultando estado DIAN de ${docNumber || 'documento'}...`, 'info');
    const res = await (window as any).pb.send('/api/dian/check-status', {
      method: 'POST',
      body: JSON.stringify({ txId, documentNumber: docNumber, force: true }),
      headers: { 'Content-Type': 'application/json' }
    });
    if (res && res.success) {
      if (res.status === 'aceptada') {
        const cufeStr = res.cufe ? ` (CUFE: ${String(res.cufe).slice(0, 16)}...)` : '';
        (window as any).showToast(`¡${docNumber} validada/aceptada por la DIAN!${cufeStr}`, 'success', 6000);
      } else if (res.status === 'rechazada') {
        (window as any).showToast(`${docNumber} rechazada por DIAN: ${res.dianResponse || 'Rechazada'}`, 'error', 8000);
      } else {
        (window as any).showToast(`Estado DIAN de ${docNumber}: ${String(res.status || 'pendiente').toUpperCase()}`, 'info', 5000);
      }
      if (typeof (window as any).reloadTab === 'function') {
        (window as any).reloadTab('ventas');
      } else {
        renderVentas();
      }
    } else {
      (window as any).showToast(res?.dianResponse || res?.message || 'No se pudo consultar el estado DIAN.', 'warning');
    }
  } catch (err: any) {
    (window as any).showToast(err?.data?.message || err?.message || 'Error consultando estado DIAN.', 'error');
  }
};

window.seeSalesTxDetail = function(txId: string) {
  if (typeof (window as any).seeTxDetail === 'function') {
    (window as any).seeTxDetail(txId);
  } else {
    (window as any).showToast('Modulo de transacciones contables no disponible', 'warning');
  }
};

window.toggleSoModalActionDropdown = function(e: MouseEvent) {
  e.stopPropagation();
  const menu = document.getElementById('so-modal-action-menu');
  if (!menu) return;
  const isHidden = menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !isHidden);

  if (isHidden) {
    const onDocClick = (ev: MouseEvent) => {
      if (!menu.contains(ev.target as Node)) {
        menu.classList.add('hidden');
        document.removeEventListener('click', onDocClick);
      }
    };
    setTimeout(() => document.addEventListener('click', onDocClick), 20);
  }
};

window.openSoActionMenu = function(e: MouseEvent, invData: any) {
  e.stopPropagation();
  const oldMenu = document.getElementById('so-row-action-floating-menu');
  if (oldMenu) oldMenu.remove();

  const btn = (e.currentTarget || e.target) as HTMLElement;
  const targetBtn = btn.closest('button') || btn;
  const rect = targetBtn.getBoundingClientRect();

  const menu = document.createElement('div');
  menu.id = 'so-row-action-floating-menu';
  menu.className = 'fixed z-50 bg-white rounded-2xl shadow-xl border border-gray-200/90 py-1.5 min-w-[210px] text-xs animate-in fade-in zoom-in-95 duration-100';

  const isPosted = invData.status === 'posted';
  const isDraft = invData.status === 'draft';
  const isNC = !!invData.isNC;

  let itemsHtml = `
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-blue-700 hover:bg-blue-50 hover:text-blue-900 flex items-center gap-2.5 transition-colors font-semibold" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.openDocumentTrackingModal('invoice', '${invData.id}')">
      <i class="fas fa-route text-blue-600 w-4"></i>
      <span>Expediente de Seguimiento</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.viewSalesInvoiceDetail('${invData.id}')">
      <i class="fas fa-eye text-gray-500 w-4"></i>
      <span>Ver detalle completo</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-emerald-700 hover:bg-emerald-50 hover:text-emerald-900 flex items-center gap-2.5 transition-colors font-semibold" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.sendInvoicePdfViaWhatsApp('${invData.id}')">
      <i class="fab fa-whatsapp text-emerald-600 w-4"></i>
      <span>Enviar PDF por WhatsApp</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.printInvoiceCarta('${invData.id}')">
      <i class="fas fa-print text-gray-500 w-4"></i>
      <span>Imprimir Formato Carta</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.showThermalTicketReceipt('${invData.id}', 0, 0)">
      <i class="fas fa-receipt text-gray-500 w-4"></i>
      <span>Imprimir Tirilla POS</span>
    </button>
  `;

  if (isPosted) {
    if (invData.tx_id) {
      itemsHtml += `
        <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-blue-700 hover:bg-blue-50 flex items-center gap-2.5 transition-colors font-semibold" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.checkSalesInvoiceDianStatus('${invData.tx_id}', '${invData.number}')">
          <i class="fas fa-arrows-rotate text-blue-600 w-4"></i>
          <span>Consultar Estado DIAN</span>
        </button>
        <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.seeSalesTxDetail('${invData.tx_id}')">
          <i class="fas fa-book-open text-purple-600 w-4"></i>
          <span>Ver comprobante contable</span>
        </button>
      `;
    }
    itemsHtml += `
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.openSalesNotePreModal('${invData.id}', '${invData.number}')">
        <i class="fas fa-file-invoice-dollar text-violet-600 w-4"></i>
        <span>Generar Nota / Ajuste DIAN</span>
      </button>
    `;
    if ((window as any).can('canWrite') && !isNC) {
      itemsHtml += `
        <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.openChangePaymentMethodModal('${invData.id}', '${invData.number}')">
          <i class="fas fa-credit-card text-emerald-600 w-4"></i>
          <span>Cambiar forma de pago</span>
        </button>
      `;
    }
  }

  itemsHtml += `
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.duplicateSalesInvoice('${invData.id}')">
      <i class="fas fa-clone text-teal-600 w-4"></i>
      <span>Duplicar Factura</span>
    </button>
  `;

  if (isPosted && !isNC && !invData.isSigned && (window as any).can('canWrite')) {
    itemsHtml += `
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-amber-800 hover:bg-amber-50 flex items-center gap-2.5 transition-colors font-medium" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.revertSalesInvoiceToDraftDirect('${invData.id}', '${invData.number}')">
        <i class="fas fa-rotate-left text-amber-600 w-4"></i>
        <span>Volver a Borrador</span>
      </button>
    `;
  }

  if (isDraft) {
    itemsHtml += `
      <div class="my-1 border-t border-gray-100"></div>
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-rose-700 hover:bg-rose-50 flex items-center gap-2.5 transition-colors font-medium" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.deleteSalesInvoiceDraft('${invData.id}', '${invData.number}')">
        <i class="fas fa-trash text-rose-600 w-4"></i>
        <span>Eliminar Borrador</span>
      </button>
    `;
  } else if (isPosted && !isNC && !invData.isSigned) {
    itemsHtml += `
      <div class="my-1 border-t border-gray-100"></div>
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-rose-700 hover:bg-rose-50 flex items-center gap-2.5 transition-colors font-medium" onclick="document.getElementById('so-row-action-floating-menu')?.remove(); window.voidSalesInvoiceDirect('${invData.id}', '${invData.number}')">
        <i class="fas fa-ban text-rose-600 w-4"></i>
        <span>Anular Factura</span>
      </button>
    `;
  }

  menu.innerHTML = itemsHtml;
  document.body.appendChild(menu);

  const menuWidth = 210;
  const menuHeight = menu.offsetHeight || 220;
  let top = rect.bottom + 4;
  let left = rect.right - menuWidth;

  if (left < 10) left = 10;
  if (top + menuHeight > window.innerHeight - 10) {
    top = Math.max(10, rect.top - menuHeight - 4);
  }

  menu.style.top = `${top}px`;
  menu.style.left = `${left}px`;

  const onDocClick = (ev: MouseEvent) => {
    if (!menu.contains(ev.target as Node) && ev.target !== targetBtn && !targetBtn.contains(ev.target as Node)) {
      menu.remove();
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    }
  };
  const onScroll = () => {
    menu.remove();
    document.removeEventListener('click', onDocClick);
    window.removeEventListener('scroll', onScroll, true);
    window.removeEventListener('resize', onScroll);
  };

  setTimeout(() => {
    document.addEventListener('click', onDocClick);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
  }, 10);
};

(window as any).openChangePaymentMethodModal = async function(id: string, number: string) {
  let inv: any;
  let bankAccounts: any[] = [];
  try {
    inv = await (window as any).pb.get('invoices', id);
    bankAccounts = await (window as any).pb.listAll('bank_accounts', { filter: 'active=true', sort: 'name' }).catch(() => []);
  } catch (err) {
    return (window as any).showToast('No se pudo cargar la factura o las cuentas bancarias', 'error');
  }

  // Verificar si ya fue emitida a la DIAN
  let einv = null;
  if (inv.tx_id) {
    try {
      einv = await (window as any).pb.list('einvoice_docs', {
        filter: `tx_id="${(window as any).pb.escapeFilterValue(inv.tx_id)}" && (status="enviada" || status="aceptada")`,
        perPage: 1
      });
    } catch (_) {}
  }
  const isDianSent = einv && einv.items.length > 0;

  const total = inv.payable_total ?? inv.total ?? 0;

  let split = { EFECTIVO: 0, TRANSFERENCIA: 0, CREDITO: 0 };
  if (inv.payment_method === 'MIXTO' && inv.payment_split) {
    try {
      split = typeof inv.payment_split === 'string' ? JSON.parse(inv.payment_split) : inv.payment_split;
    } catch (_) {}
  }

  const dianWarningHtml = isDianSent ? `
    <div class="p-3 rounded bg-amber-50 text-amber-800 text-xs border border-amber-200 mb-4">
      <i class="fas fa-exclamation-triangle mr-1"></i> <strong>Advertencia Fiscal:</strong> Esta factura ya fue emitida y aceptada por la DIAN. Cambiar la forma de pago corregirá el recaudo interno, los cierres de caja y el asiento contable local, pero el XML oficial de la DIAN mantendrá la forma de pago original.
    </div>
  ` : '';

  const html = `
    <div class="space-y-4 text-sm" style="color:#374151">
      ${dianWarningHtml}
      <div class="p-3 rounded bg-blue-50 text-blue-800 border border-blue-200 text-xs">
        Corregir el medio de pago para la factura <strong>${(window as any).esc(number)}</strong>. Total de la venta: <strong>${(window as any).fmt(total)}</strong>.
      </div>

      <div class="form-group">
        <label class="form-label font-bold">Nueva Forma de Pago</label>
        <select id="change-pay-method" class="form-input w-full" onchange="window.toggleChangePayMethodSecs(this.value)">
          <option value="EFECTIVO" ${inv.payment_method === 'EFECTIVO' ? 'selected' : ''}>Efectivo</option>
          <option value="TRANSFERENCIA" ${inv.payment_method === 'TRANSFERENCIA' ? 'selected' : ''}>Transferencia</option>
          <option value="CREDITO" ${inv.payment_method === 'CREDITO' ? 'selected' : ''}>Crédito</option>
          <option value="MIXTO" ${inv.payment_method === 'MIXTO' ? 'selected' : ''}>Mixto</option>
        </select>
      </div>

      <!-- Sección Cuenta Transferencia (visible si método es TRANSFERENCIA) -->
      <div id="change-pay-bank-wrap" class="form-group" style="display:${inv.payment_method === 'TRANSFERENCIA' ? 'block' : 'none'}">
        <label class="form-label font-bold">Cuenta Bancaria Destino <span style="color:#EF4444">*</span></label>
        <select id="change-pay-bank-account" class="form-input w-full">
          <option value="">— Seleccionar Banco —</option>
          ${bankAccounts.map(b => `<option value="${(window as any).esc(b.id)}"${inv?.bank_account_id === b.id ? ' selected' : ''}>${(window as any).esc(b.bank)} — ${(window as any).esc(b.number)}</option>`).join('')}
        </select>
      </div>

      <!-- Sección Pago Mixto -->
      <div id="change-pay-mixed-sec" class="space-y-3 border-t pt-3" style="border-color:#E5E7EB; display:${inv.payment_method === 'MIXTO' ? 'block' : 'none'}">
        <p class="text-xs text-gray-500 font-bold mb-2">Distribuye el total exacto (${(window as any).fmt(total)}):</p>
        <div class="space-y-2">
          <div class="grid grid-cols-12 gap-3 items-center">
            <div class="col-span-4 font-bold text-emerald-600">Efectivo</div>
            <div class="col-span-8">
              <input type="number" id="change-mixed-efectivo" class="form-input w-full text-right text-xs py-1" min="0" value="${split.EFECTIVO || 0}" oninput="window.changeMixedCalc()">
            </div>
          </div>
          <div class="grid grid-cols-12 gap-3 items-center">
            <div class="col-span-4 font-bold text-blue-600">Transferencia</div>
            <div class="col-span-8 flex gap-2">
              <input type="number" id="change-mixed-transferencia" class="form-input w-full text-right text-xs py-1 flex-1" min="0" value="${split.TRANSFERENCIA || 0}" oninput="window.changeMixedCalc()">
              <select id="change-mixed-bank-account" class="form-input w-full text-xs py-1 flex-1" style="display:${(split.TRANSFERENCIA || 0) > 0 ? 'block' : 'none'}">
                <option value="">— Banco —</option>
                ${bankAccounts.map(b => `<option value="${(window as any).esc(b.id)}"${inv?.bank_account_id === b.id ? ' selected' : ''}>${(window as any).esc(b.bank)} — ${(window as any).esc(b.number)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="grid grid-cols-12 gap-3 items-center">
            <div class="col-span-4 font-bold text-orange-600">Crédito</div>
            <div class="col-span-8">
              <input type="number" id="change-mixed-credito" class="form-input w-full text-right text-xs py-1" min="0" value="${split.CREDITO || 0}" oninput="window.changeMixedCalc()">
            </div>
          </div>
        </div>
        <div class="flex justify-between items-center text-xs font-bold pt-2 border-t" style="border-color:#E5E7EB">
          <span>Total asignado:</span>
          <span id="change-mixed-assigned-val" class="text-emerald-600 font-extrabold">$ 0</span>
        </div>
        <div class="flex justify-between items-center text-xs font-bold text-red-500" id="change-mixed-status-row" style="display:none">
          <span>Diferencia:</span>
          <span id="change-mixed-status-val" class="font-extrabold">$ 0</span>
        </div>
      </div>

      <div class="form-group border-t pt-3" style="border-color:#E5E7EB">
        <label class="form-label font-bold text-gray-700">Motivo de la corrección <span style="color:#EF4444">*</span></label>
        <textarea id="change-pay-reason" class="form-input w-full" rows="3" placeholder="Escribe el motivo por el cual corriges la forma de pago (mínimo 8 caracteres)..."></textarea>
      </div>
    </div>
  `;

  const footer = `
    <button class="btn btn-outline" onclick="window.closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="change-pay-confirm-btn" onclick="window.confirmChangePaymentMethod('${id}', ${total})"><i class="fas fa-circle-check mr-1"></i> CORREGIR PAGO</button>
  `;

  (window as any).openModal(`Corregir Forma de Pago`, html, footer, false);

  (window as any).toggleChangePayMethodSecs = function(val: string) {
    const mixedSec = document.getElementById('change-pay-mixed-sec');
    if (mixedSec) mixedSec.style.display = val === 'MIXTO' ? 'block' : 'none';

    const bankWrap = document.getElementById('change-pay-bank-wrap');
    if (bankWrap) bankWrap.style.display = val === 'TRANSFERENCIA' ? 'block' : 'none';

    (window as any).changeMixedCalc();
  };

  (window as any).changeMixedCalc = function() {
    const method = (document.getElementById('change-pay-method') as HTMLSelectElement)?.value || 'EFECTIVO';
    const confirmBtn = document.getElementById('change-pay-confirm-btn') as HTMLButtonElement;
    if (method !== 'MIXTO') {
      if (confirmBtn) confirmBtn.disabled = false;
      return;
    }

    const efec = parseFloat((document.getElementById('change-mixed-efectivo') as HTMLInputElement)?.value || '0') || 0;
    const trans = parseFloat((document.getElementById('change-mixed-transferencia') as HTMLInputElement)?.value || '0') || 0;
    const cred = parseFloat((document.getElementById('change-mixed-credito') as HTMLInputElement)?.value || '0') || 0;

    const assigned = efec + trans + cred;
    const diff = total - assigned;

    const assignedLbl = document.getElementById('change-mixed-assigned-val');
    const statusRow = document.getElementById('change-mixed-status-row');
    const statusVal = document.getElementById('change-mixed-status-val');
    const mixedBankSelect = document.getElementById('change-mixed-bank-account') as HTMLElement;

    if (assignedLbl) assignedLbl.textContent = (window as any).fmt(assigned);

    if (mixedBankSelect) {
      mixedBankSelect.style.display = trans > 0 ? 'block' : 'none';
    }

    if (Math.abs(diff) < 0.01) {
      if (assignedLbl) assignedLbl.className = "text-emerald-600 font-extrabold";
      if (statusRow) statusRow.style.display = 'none';
      if (confirmBtn) confirmBtn.disabled = false;
    } else {
      if (assignedLbl) assignedLbl.className = "text-red-500 font-extrabold";
      if (statusRow) {
        statusRow.style.display = 'flex';
        statusRow.firstElementChild!.textContent = diff > 0 ? 'Falta asignar:' : 'Excedente:';
        if (statusVal) {
          statusVal.textContent = (window as any).fmt(Math.abs(diff));
        }
      }
      if (confirmBtn) confirmBtn.disabled = true;
    }
  };

  (window as any).confirmChangePaymentMethod = async function(invoiceId: string, invoiceTotal: number) {
    const confirmBtn = document.getElementById('change-pay-confirm-btn') as HTMLButtonElement;
    const method = (document.getElementById('change-pay-method') as HTMLSelectElement)?.value || 'EFECTIVO';
    const reason = (document.getElementById('change-pay-reason') as HTMLTextAreaElement)?.value.trim() || '';

    if (reason.length < 8) {
      (window as any).showToast('Ingresa un motivo descriptivo de al menos 8 caracteres', 'warning');
      return;
    }

    let newSplit = null;
    let bankAccountId = null;

    if (method === 'TRANSFERENCIA') {
      bankAccountId = (document.getElementById('change-pay-bank-account') as HTMLSelectElement)?.value || null;
      if (!bankAccountId) {
        (window as any).showToast('Selecciona la cuenta bancaria de destino.', 'warning');
        return;
      }
    } else if (method === 'MIXTO') {
      const efec = parseFloat((document.getElementById('change-mixed-efectivo') as HTMLInputElement)?.value || '0') || 0;
      const trans = parseFloat((document.getElementById('change-mixed-transferencia') as HTMLInputElement)?.value || '0') || 0;
      const cred = parseFloat((document.getElementById('change-mixed-credito') as HTMLInputElement)?.value || '0') || 0;
      if (Math.abs(invoiceTotal - (efec + trans + cred)) > 0.01) {
        (window as any).showToast('La asignación de valores no coincide con el total.', 'warning');
        return;
      }
      newSplit = { EFECTIVO: efec, TRANSFERENCIA: trans, CREDITO: cred };
      
      if (trans > 0) {
        bankAccountId = (document.getElementById('change-mixed-bank-account') as HTMLSelectElement)?.value || null;
        if (!bankAccountId) {
          (window as any).showToast('Selecciona la cuenta bancaria para la porción de transferencia.', 'warning');
          return;
        }
      }
    }

    try {
      if (confirmBtn) {
        confirmBtn.disabled = true;
        confirmBtn.textContent = 'Procesando cambio...';
      }
      
      await (window as any).API.changeInvoicePaymentMethod(invoiceId, method, newSplit, reason, bankAccountId);
      (window as any).showToast('Forma de pago corregida exitosamente.', 'success');
      (window as any).closeModal();
      
      // Recargar el detalle y refrescar página de ventas
      if (typeof (window as any).reloadTab === 'function') {
        (window as any).reloadTab('ventas');
      } else {
        (window as any).renderVentas();
      }
    } catch (err: any) {
      (window as any).showToast(err.message || 'Error al cambiar la forma de pago', 'error');
      if (confirmBtn) {
        confirmBtn.disabled = false;
        confirmBtn.textContent = 'CORREGIR PAGO';
      }
    }
  };

  // Ejecución inicial de cálculo mixto si aplica
  (window as any).changeMixedCalc();
};

// --- KPI Helper ---
function salesKpi(label: string, value: any, icon: string, color: string, bg: string) {
  return `
    <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${label}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${color};background:${bg}">
          <i class="${icon}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950">${value}</p>
    </div>
  `;
}

// --- Consulta de Inventario Activo por Bodegas ---
(window as any).soShowActiveInventoryModal = async function() {
  (window as any).showToast('Cargando inventario activo por bodegas...', 'info');

  try {
    const [products, warehouses, allStock] = await Promise.all([
      (window as any).API.getProducts({ activeOnly: true }),
      (window as any).API.getWarehouses(true),
      (window as any).API.getInventoryStock().catch(() => [])
    ]);

    let overlay = document.getElementById('active-inventory-modal-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'active-inventory-modal-overlay';
      overlay.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(5,8,20,.65);backdrop-filter:blur(5px);z-index:260;align-items:center;justify-content:center;padding:16px';
      document.body.appendChild(overlay);
    }

    const stockMap: Record<string, Record<string, number>> = {};
    const stockTotalMap: Record<string, number> = {};

    (allStock || []).forEach((st: any) => {
      const pId = st.product_id;
      const wId = st.warehouse_id;
      const qty = Number(st.qty_on_hand || 0);
      if (pId) {
        if (!stockMap[pId]) stockMap[pId] = {};
        stockMap[pId][wId] = qty;
        stockTotalMap[pId] = (stockTotalMap[pId] || 0) + qty;
      }
    });

    overlay.innerHTML = `
      <div class="anim-slide-up" style="background:#fff;border-radius:20px;width:100%;max-width:1150px;box-shadow:0 25px 60px rgba(0,0,0,.25);overflow:hidden;display:flex;flex-direction:column;max-height:90vh">
        <div class="flex items-center justify-between px-6 py-4 border-b" style="background:#F8FAFC;border-color:#E2E8F0">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center text-purple-700 font-bold" style="background:#EDE9FE">
              <i class="fas fa-boxes-stacked text-lg"></i>
            </div>
            <div>
              <h3 class="font-extrabold text-gray-800 text-base m-0 flex items-center gap-2">
                Consulta de Inventario Activo por Bodegas
                <span class="badge badge-purple text-[10px] px-2 py-0.5 rounded-full font-extrabold">${products.length} Productos</span>
              </h3>
              <p class="text-xs text-gray-500 m-0">Existencias físicas cruzadas y disponibilidad en tiempo real por cada bodega</p>
            </div>
          </div>
          <button type="button" onclick="document.getElementById('active-inventory-modal-overlay').style.display='none'" class="text-gray-400 hover:text-gray-600 text-2xl border-none bg-transparent cursor-pointer p-1">
            <i class="fas fa-xmark"></i>
          </button>
        </div>

        <div class="p-4 border-b space-y-3" style="background:#FFFFFF;border-color:#F1F5F9">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div class="p-3 rounded-xl border flex items-center gap-3" style="background:#F8FAFC;border-color:#E2E8F0">
              <div class="w-8 h-8 rounded-lg flex items-center justify-center text-blue-600 bg-blue-50"><i class="fas fa-box text-sm"></i></div>
              <div>
                <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Prod. Activos</span>
                <span class="text-sm font-extrabold text-gray-800" id="inv-kpi-prods">${products.length}</span>
              </div>
            </div>
            <div class="p-3 rounded-xl border flex items-center gap-3" style="background:#F8FAFC;border-color:#E2E8F0">
              <div class="w-8 h-8 rounded-lg flex items-center justify-center text-emerald-600 bg-emerald-50"><i class="fas fa-cubes text-sm"></i></div>
              <div>
                <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Unidades Totales</span>
                <span class="text-sm font-extrabold text-emerald-700" id="inv-kpi-units">0</span>
              </div>
            </div>
            <div class="p-3 rounded-xl border flex items-center gap-3" style="background:#F8FAFC;border-color:#E2E8F0">
              <div class="w-8 h-8 rounded-lg flex items-center justify-center text-indigo-600 bg-indigo-50"><i class="fas fa-vault text-sm"></i></div>
              <div>
                <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Valoración Inv.</span>
                <span class="text-sm font-extrabold text-indigo-700" id="inv-kpi-val">$ 0</span>
              </div>
            </div>
            <div class="p-3 rounded-xl border flex items-center gap-3" style="background:#F8FAFC;border-color:#E2E8F0">
              <div class="w-8 h-8 rounded-lg flex items-center justify-center text-amber-600 bg-amber-50"><i class="fas fa-warehouse text-sm"></i></div>
              <div>
                <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Bodegas Activas</span>
                <span class="text-sm font-extrabold text-gray-800">${warehouses.length}</span>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex items-center gap-2 flex-1 min-w-[280px]">
              <div class="relative flex-1">
                <i class="fas fa-search" style="position:absolute;left:11px;top:50%;transform:translateY(-50%);color:#9CA3AF;font-size:12px"></i>
                <input id="inv-modal-search" class="form-input w-full text-xs" style="padding-left:32px;height:34px" placeholder="Buscar por código, referencia o nombre de producto...">
              </div>
              <select id="inv-modal-filter-wh" class="form-input text-xs" style="height:34px;width:160px">
                <option value="ALL">Todas las bodegas</option>
                ${warehouses.map((w: any) => `<option value="${(window as any).esc(w.id)}">${(window as any).esc(w.name)}</option>`).join('')}
              </select>
              <select id="inv-modal-filter-stock" class="form-input text-xs" style="height:34px;width:150px">
                <option value="ALL">Todos los estados</option>
                <option value="WITH_STOCK">Con Stock (> 0)</option>
                <option value="ZERO_STOCK">Sin Stock (= 0)</option>
              </select>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" id="btn-export-active-inv" class="btn btn-outline btn-sm text-emerald-700 border-emerald-300 bg-emerald-50 hover:bg-emerald-100 flex items-center gap-1.5" style="height:34px">
                <i class="fas fa-file-excel"></i> Exportar Excel
              </button>
            </div>
          </div>
        </div>

        <div class="flex-1 overflow-auto p-4" style="background:#F8FAFC">
          <div class="border rounded-xl bg-white shadow-xs overflow-hidden" style="border-color:#E2E8F0">
            <table class="w-full text-left text-xs border-collapse" id="active-inv-matrix-table">
              <thead>
                <tr style="background:#F1F5F9;color:#475569;border-bottom:1.5px solid #CBD5E1">
                  <th class="py-2.5 px-3 font-bold">Código</th>
                  <th class="py-2.5 px-3 font-bold">Producto / Referencia</th>
                  <th class="py-2.5 px-3 font-bold">Tipo</th>
                  <th class="py-2.5 px-3 font-bold text-right">P. Venta</th>
                  ${warehouses.map((w: any) => `<th class="py-2.5 px-3 font-bold text-right" style="color:#1E3A8A"><i class="fas fa-warehouse mr-1 text-[10px]"></i>${(window as any).esc(w.name)}</th>`).join('')}
                  <th class="py-2.5 px-3 font-bold text-right" style="background:#E2E8F0;color:#0F172A">Stock Total</th>
                  <th class="py-2.5 px-3 font-bold text-center" style="width:100px">Acción</th>
                </tr>
              </thead>
              <tbody id="active-inv-matrix-tbody">
              </tbody>
            </table>
          </div>
        </div>

        <div class="flex items-center justify-between px-6 py-3 border-t bg-white" style="border-color:#E2E8F0">
          <span class="text-xs text-gray-500 font-medium" id="inv-modal-footer-lbl">Mostrando 0 productos</span>
          <button type="button" onclick="document.getElementById('active-inventory-modal-overlay').style.display='none'" class="btn btn-secondary text-xs px-5 py-2">
            Cerrar
          </button>
        </div>
      </div>
    `;

    overlay.style.display = 'flex';

    const searchInput = document.getElementById('inv-modal-search') as HTMLInputElement;
    const whFilterSelect = document.getElementById('inv-modal-filter-wh') as HTMLSelectElement;
    const stockFilterSelect = document.getElementById('inv-modal-filter-stock') as HTMLSelectElement;
    const tbody = document.getElementById('active-inv-matrix-tbody');
    const footerLbl = document.getElementById('inv-modal-footer-lbl');

    const renderMatrix = () => {
      const q = (searchInput?.value || '').toLowerCase().trim();
      const selWh = whFilterSelect?.value || 'ALL';
      const selStock = stockFilterSelect?.value || 'ALL';

      let filtered = products.filter((p: any) => {
        const codeMatch = String(p.code || '').toLowerCase().includes(q);
        const nameMatch = String(p.name || '').toLowerCase().includes(q);
        if (q && !codeMatch && !nameMatch) return false;

        const totStock = stockTotalMap[p.id] || 0;

        if (selStock === 'WITH_STOCK' && totStock <= 0) return false;
        if (selStock === 'ZERO_STOCK' && totStock > 0) return false;

        if (selWh !== 'ALL') {
          const whStock = stockMap[p.id]?.[selWh] || 0;
          if (selStock === 'WITH_STOCK' && whStock <= 0) return false;
          if (selStock === 'ZERO_STOCK' && whStock > 0) return false;
        }

        return true;
      });

      let totalUnitsSum = 0;
      let totalValuationSum = 0;

      filtered.forEach((p: any) => {
        const pTot = stockTotalMap[p.id] || 0;
        totalUnitsSum += pTot;
        const cost = Number(p.cost_price || p.purchase_price || 0);
        totalValuationSum += (pTot > 0 ? pTot * cost : 0);
      });

      const kpiUnitsEl = document.getElementById('inv-kpi-units');
      const kpiValEl = document.getElementById('inv-kpi-val');
      const kpiProdsEl = document.getElementById('inv-kpi-prods');

      if (kpiUnitsEl) kpiUnitsEl.textContent = (window as any).fmtN(totalUnitsSum);
      if (kpiValEl) kpiValEl.textContent = (window as any).fmt(totalValuationSum);
      if (kpiProdsEl) kpiProdsEl.textContent = String(filtered.length);

      if (footerLbl) footerLbl.textContent = `Mostrando ${filtered.length} de ${products.length} productos activos`;

      if (!filtered.length) {
        if (tbody) {
          tbody.innerHTML = `<tr><td colspan="${5 + warehouses.length}" class="text-center py-10 text-gray-400"><i class="fas fa-boxes-stacked text-2xl mb-2 block"></i>No se encontraron productos con los filtros seleccionados.</td></tr>`;
        }
        return;
      }

      const salesModalOpen = !!document.getElementById('so-lines-body');

      if (tbody) {
        tbody.innerHTML = filtered.map((p: any) => {
          const isService = String(p.type || '').toUpperCase() === 'SERVICIO' || p.is_service === true;
          const totStock = stockTotalMap[p.id] || 0;
          const totBadgeClass = totStock > 0 ? 'text-emerald-700 bg-emerald-50 font-bold border-emerald-200' : 'text-gray-500 bg-gray-100 font-medium';

          const whCells = warehouses.map((w: any) => {
            const qty = stockMap[p.id]?.[w.id] || 0;
            const cellColor = qty > 0 ? 'color:#059669;font-weight:700' : 'color:#9CA3AF';
            return `<td class="py-2.5 px-3 text-right font-mono text-xs" style="${cellColor}">${isService ? '—' : (window as any).fmtN(qty)}</td>`;
          }).join('');

          const addBtnHtml = salesModalOpen ? `
            <button type="button" class="btn btn-primary btn-sm py-1 px-2.5 text-[11px] font-bold flex items-center justify-center gap-1 w-full"
                    onclick="window.soAddProductFromInventoryModal('${(window as any).esc(p.id)}')">
              <i class="fas fa-plus"></i> Agregar
            </button>
          ` : `<span class="text-gray-400 text-[10px]">—</span>`;

          return `
            <tr class="border-b hover:bg-blue-50/40 transition-colors" style="border-color:#F1F5F9">
              <td class="py-2.5 px-3 font-mono font-bold text-blue-900">${(window as any).esc(p.code || 'S/C')}</td>
              <td class="py-2.5 px-3 font-semibold text-gray-800">${(window as any).esc(p.name)}</td>
              <td class="py-2.5 px-3"><span class="badge ${isService ? 'badge-blue' : 'badge-green'} text-[10px] px-1.5 py-0.5 rounded font-bold">${isService ? 'SERVICIO' : 'BIEN'}</span></td>
              <td class="py-2.5 px-3 text-right font-mono text-gray-700">${(window as any).fmt(p.sales_price || p.base_price || 0)}</td>
              ${whCells}
              <td class="py-2.5 px-3 text-right font-mono text-xs border-l" style="background:#F8FAFC">
                <span class="px-2 py-0.5 rounded border ${totBadgeClass}">${isService ? 'SERVICIO' : (window as any).fmtN(totStock)}</span>
              </td>
              <td class="py-2.5 px-3 text-center">
                ${addBtnHtml}
              </td>
            </tr>
          `;
        }).join('');
      }
    };

    renderMatrix();

    if (searchInput) searchInput.oninput = (window as any).debounce(renderMatrix, 200);
    if (whFilterSelect) whFilterSelect.onchange = renderMatrix;
    if (stockFilterSelect) stockFilterSelect.onchange = renderMatrix;

    const exportBtn = document.getElementById('btn-export-active-inv');
    if (exportBtn) {
      exportBtn.onclick = () => {
        const rows: any[] = [];
        products.forEach((p: any) => {
          const isService = String(p.type || '').toUpperCase() === 'SERVICIO' || p.is_service === true;
          const totStock = stockTotalMap[p.id] || 0;
          const rowObj: any = {
            'Código': p.code || '',
            'Producto / Referencia': p.name || '',
            'Tipo': isService ? 'SERVICIO' : 'BIEN',
            'Precio Venta': p.sales_price || p.base_price || 0,
            'Costo Promedio': p.cost_price || 0,
          };
          warehouses.forEach((w: any) => {
            rowObj[`Bodega: ${w.name}`] = isService ? 0 : (stockMap[p.id]?.[w.id] || 0);
          });
          rowObj['Stock Total'] = isService ? 0 : totStock;
          rows.push(rowObj);
        });

        const headers = [
          { key: 'Código', label: 'Código' },
          { key: 'Producto / Referencia', label: 'Producto / Referencia' },
          { key: 'Tipo', label: 'Tipo' },
          { key: 'Precio Venta', label: 'Precio Venta' },
          { key: 'Costo Promedio', label: 'Costo Promedio' },
          ...warehouses.map((w: any) => ({ key: `Bodega: ${w.name}`, label: `Bodega: ${w.name}` })),
          { key: 'Stock Total', label: 'Stock Total' }
        ];

        (window as any).exportToExcel(rows, headers, 'Inventario_Activo_Por_Bodegas');
      };
    }

  } catch (err: any) {
    console.error('Error abriendo modal de inventario activo:', err);
    (window as any).showToast('Error al consultar inventario: ' + err.message, 'error');
  }
};

(window as any).showActiveInventoryStockModal = (window as any).soShowActiveInventoryModal;

(window as any).soAddProductFromInventoryModal = async function(productId: string) {
  const products = (window as any).__soProductsCache || [];
  const prod = products.find((p: any) => p.id === productId);
  if (prod && typeof (window as any).addSoInvoiceLine === 'function') {
    const added = await (window as any).addSoInvoiceLine(prod, null);
    if (added !== false) {
      // 1. Cerrar el modal de consulta de inventario
      const overlay = document.getElementById('active-inventory-modal-overlay');
      if (overlay) overlay.style.display = 'none';

      // 2. Enfocar y seleccionar el campo de cantidad del producto recién agregado en la factura
      setTimeout(() => {
        const rows = document.querySelectorAll('#so-lines-body tr');
        if (rows.length > 0) {
          const lastRow = rows[rows.length - 1];
          const lastIdx = lastRow.id.split('-').pop();
          const qtyInput = document.getElementById(`sol-qty-${lastIdx}`) as HTMLInputElement;
          if (qtyInput) {
            qtyInput.focus();
            qtyInput.select();
          }
          lastRow.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      }, 100);

      (window as any).showToast(`Producto "${prod.name}" añadido a la factura`, 'success');
    }
  } else {
    (window as any).showToast('No se pudo agregar el producto a la factura', 'warning');
  }
};

// Inyecciones globales
(window as any).salesKpi = salesKpi;
(window as any).renderVentas = renderVentas;
(window as any).openSalesSettingsModal = openSalesSettingsModal;
(window as any).saveSalesConfig = saveSalesConfig;
(window as any).openSalesForm = openSalesForm;
(window as any).soMixedCalc = (window as any).soMixedCalc || window.soMixedCalc;


// ── MODAL DE COMENTARIO EXTENSO POR ÍTEM (FACTURACIÓN) ──────────────
(window as any).soOpenLineCommentModal = function(idx: number) {
  const row = document.getElementById(`so-row-${idx}`);
  const prodId = (document.getElementById(`sol-prod-id-${idx}`) as HTMLInputElement)?.value;
  const prodsCache = (window as any).__soProductsCache || [];
  const prodObj = prodsCache.find((p: any) => p.id === prodId);
  const prodName = prodObj?.name || 'Ítem de Venta';
  const commentInput = document.getElementById(`sol-comment-${idx}`) as HTMLInputElement;
  const currentComment = commentInput?.value || '';

  const modalHtml = `
    <div class="space-y-3 p-1">
      <div class="flex items-center gap-2.5 p-3 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-950">
        <i class="fa-solid fa-circle-info text-indigo-600 text-base"></i>
        <div>
          <span class="font-bold">Ítem de Factura:</span> ${(window as any).esc(prodName)}<br>
          <span class="text-indigo-800/80">Este comentario se anexará a la factura electrónica, se transmitirá a la DIAN en el XML UBL 2.1 (&lt;cac:Item/&gt;&lt;cbc:Description/&gt;) y en la representación gráfica PDF oficial.</span>
        </div>
      </div>
      <div>
        <label class="form-label font-bold text-xs text-slate-700 flex items-center justify-between mb-1">
          <span>Comentario / Especificación Técnica Extensa</span>
          <span id="so-comment-char-cnt" class="text-[10px] text-slate-400 font-mono">${currentComment.length} / 5000</span>
        </label>
        <textarea id="modal-so-comment-txt" rows="5" class="form-input text-xs w-full leading-relaxed p-2.5" 
          placeholder="Ej: Número de serie, dimensiones exactas, condiciones de garantía (12 meses), lote de fabricación, notas de instalación o entrega..." 
          style="resize:vertical">${(window as any).esc(currentComment)}</textarea>
      </div>
    </div>
  `;

  const footer = `
    <button type="button" class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
    ${currentComment ? `<button type="button" class="btn btn-danger btn-sm" onclick="window.soClearLineComment(${idx})"><i class="fas fa-trash-can mr-1"></i> Borrar Nota</button>` : ''}
    <button type="button" class="btn btn-primary btn-sm" style="background:#4F46E5;border-color:#4338CA" onclick="window.soSaveLineComment(${idx})"><i class="fas fa-check mr-1"></i> Guardar Comentario</button>
  `;

  (window as any).openModal('Comentario de Línea de Factura', modalHtml, footer, false);

  const txt = document.getElementById('modal-so-comment-txt') as HTMLTextAreaElement;
  const cnt = document.getElementById('so-comment-char-cnt');
  if (txt && cnt) {
    txt.focus();
    txt.addEventListener('input', () => {
      cnt.textContent = `${txt.value.length} / 5000`;
    });
  }
};

(window as any).soSaveLineComment = function(idx: number) {
  const txt = (document.getElementById('modal-so-comment-txt') as HTMLTextAreaElement)?.value.trim() || '';
  const commentInput = document.getElementById(`sol-comment-${idx}`) as HTMLInputElement;
  const preview = document.getElementById(`sol-comment-preview-${idx}`);
  const btn = document.getElementById(`sol-comment-btn-${idx}`);

  if (commentInput) commentInput.value = txt;
  if (preview) {
    if (txt) {
      preview.innerHTML = `<i class="fa-solid fa-quote-left text-[9px] mr-1 text-indigo-400"></i>${(window as any).esc(txt)}`;
      preview.classList.remove('hidden');
    } else {
      preview.innerHTML = '';
      preview.classList.add('hidden');
    }
  }
  if (btn) {
    btn.className = `p-1 rounded hover:bg-indigo-50 transition-colors ml-1 flex-shrink-0 ${txt ? 'text-indigo-600' : 'text-slate-300 hover:text-indigo-500'}`;
    btn.title = txt ? 'Editar comentario o especificación' : 'Añadir comentario o especificación al ítem';
    btn.innerHTML = `<i class="${txt ? 'fa-solid' : 'fa-regular'} fa-comment-dots text-xs"></i>`;
  }
  (window as any).closeModal();
};

(window as any).soClearLineComment = function(idx: number) {
  const commentInput = document.getElementById(`sol-comment-${idx}`) as HTMLInputElement;
  const preview = document.getElementById(`sol-comment-preview-${idx}`);
  const btn = document.getElementById(`sol-comment-btn-${idx}`);
  if (commentInput) commentInput.value = '';
  if (preview) { preview.innerHTML = ''; preview.classList.add('hidden'); }
  if (btn) {
    btn.className = 'p-1 rounded hover:bg-indigo-50 transition-colors ml-1 flex-shrink-0 text-slate-300 hover:text-indigo-500';
    btn.title = 'Añadir comentario o especificación al ítem';
    btn.innerHTML = '<i class="fa-regular fa-comment-dots text-xs"></i>';
  }
  (window as any).closeModal();
};

// ── ENVÍO INTERACTIVO DE FACTURA EN PDF POR WHATSAPP (OPENWA) ─────────
(window as any).sendInvoicePdfViaWhatsApp = async function(invoiceId: string) {
  try {
    (window as any).showToast('Preparando factura para envío por WhatsApp...', 'info');
    const inv = await (window as any).pb.get('invoices', invoiceId, { expand: 'customer_id,warehouse_id,tx_id' });
    const lines = await (window as any).API.getInvoiceLines(invoiceId);
    const client = inv.expand?.customer_id;

    if (typeof (window as any).openWhatsAppSendModal === 'function') {
      (window as any).openWhatsAppSendModal({
        docType: 'FACTURA',
        docId: invoiceId,
        docNumber: inv.number,
        customerName: client?.name || 'Cliente',
        customerPhone: client?.phone || '',
        total: inv.payable_total ?? inv.total ?? 0,
        lines,
        docData: inv
      });
    } else {
      (window as any).showToast('Módulo de envío por WhatsApp no disponible.', 'error');
    }
  } catch (err: any) {
    console.error('Error enviando factura por WhatsApp:', err);
    (window as any).showToast(`Error al preparar WhatsApp: ${err.message}`, 'error');
  }
};
