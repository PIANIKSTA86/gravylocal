/**
 * GRAVY v2.0 — reportes-importaciones.ts
 * Reportes Consolidados de Importaciones (1.1 Landed Cost & TRM, 1.2 Cartera por Tercero).
 * Optimizado con carga batch única + caché en memoria para desempeño inmediato.
 */
'use strict';

interface ImportDatasetCache {
  fetchedAt: number;
  imports: any[];
  txLines: any[];
  transactions: any[];
  invoices: any[];
}

let DATASET_CACHE: ImportDatasetCache | null = null;
const CACHE_TTL_MS = 60_000;

const CONCEPT_ROLE_MAP: Record<string, string> = {
  fob: 'Proveedor Exterior',
  freight: 'Naviera / Flete Int.',
  insurance: 'Seguro Internacional',
  customs: 'Aduana / DIAN / SIA',
  arancel: 'Aduana / Tributos',
  local_carrier: 'Transporte Local',
  local_other: 'Operador Portuario / Otros',
  bank_fees: 'Comisión Bancaria / SWIFT',
};

function escHtml(v: any): string {
  if (typeof (window as any).esc === 'function') return (window as any).esc(v ?? '');
  return String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c));
}

function fmtCop(v: number): string {
  if (typeof (window as any).fmt === 'function') return (window as any).fmt(v || 0);
  return '$ ' + Math.round(v || 0).toLocaleString('es-CO');
}

function fmtNum(v: number, dec = 2): string {
  if (typeof (window as any).fmtN === 'function') return (window as any).fmtN(v || 0, dec);
  return Number(v || 0).toLocaleString('es-CO', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

async function loadImportReportsDataset(forceRefresh = false): Promise<ImportDatasetCache> {
  if (!forceRefresh && DATASET_CACHE && (Date.now() - DATASET_CACHE.fetchedAt) < CACHE_TTL_MS) {
    return DATASET_CACHE;
  }
  const pb = (window as any).pb;
  const [imports, txLines, transactions, invoices] = await Promise.all([
    pb.listAll('imports', { expand: 'supplier_id', sort: '-date_created' }),
    pb.listAll('tx_lines', {
      filter: 'import_id != ""',
      expand: 'tx_id,tx_id.tx_type_id,third_party_id,tx_id.third_party_id,account_id',
      ignoreBranch: true,
      ignoreCostCenter: true,
    }).catch(() => []),
    pb.listAll('transactions', {
      filter: 'import_id != "" && status != "cancelled" && status != "voided"',
      expand: 'tx_type_id,third_party_id',
      ignoreBranch: true,
    }).catch(() => []),
    pb.listAll('import_invoices', { expand: 'supplier_id' }).catch(() => []),
  ]);

  DATASET_CACHE = {
    fetchedAt: Date.now(),
    imports: imports || [],
    txLines: txLines || [],
    transactions: transactions || [],
    invoices: invoices || [],
  };
  return DATASET_CACHE;
}

function resolveImportStageCosts(imp: any, impTxLines: any[]) {
  const getConceptCOP = (concept: string, fallback: number) => {
    const matching = impTxLines.filter((l: any) => l.import_concept === concept && l.import_concept !== 'capitalization' && l.import_concept !== 'payment');
    if (matching.length > 0) {
      const sum = matching.reduce((s: number, l: any) => s + (Number(l.debit || 0) - Number(l.credit || 0)), 0);
      if (sum > 0) return sum;
    }
    if (imp.stage_expenses) {
      let se = imp.stage_expenses;
      if (typeof se === 'string') {
        try { se = JSON.parse(se); } catch (_) { se = {}; }
      }
      const expList = Array.isArray(se?.[concept]) ? se[concept] : (se?.[concept] ? [se[concept]] : []);
      const expSum = expList.reduce((s: number, it: any) => s + (Number(it.amount || it.cost || 0) * Number(it.trm || 1)), 0);
      if (expSum > 0) return expSum;
    }
    return fallback;
  };

  const er = Number(imp.exchange_rate) || 1;
  const fobCop = getConceptCOP('fob', (Number(imp.fob_total) || 0) * er);
  const freightCop = getConceptCOP('freight', (Number(imp.freight_cost) || 0) * (Number(imp.freight_exchange_rate) || er));
  const insuranceCop = getConceptCOP('insurance', (Number(imp.insurance_cost) || 0) * (Number(imp.insurance_exchange_rate) || er));
  const customsCop = getConceptCOP('customs', Number(imp.gastos_nacionalizacion) || 0);
  const arancelCop = getConceptCOP('arancel', Number(imp.arancel_total) || 0);
  const carrierCop = getConceptCOP('local_carrier', (Number(imp.transporte_nacional) || 0) * (Number(imp.local_carrier_trm) || 1));
  const otherCop = getConceptCOP('local_other', (Number(imp.otros_gastos) || 0) * (Number(imp.local_other_trm) || 1));
  const bankFeesCop = getConceptCOP('bank_fees', (Number(imp.bank_fees_cost) || 0) * (Number(imp.bank_fees_trm) || 1));

  const cifExpensesCop = freightCop + insuranceCop;
  const aduanaCop = customsCop + arancelCop;
  const localCop = carrierCop + otherCop + bankFeesCop;
  const computedTotal = fobCop + cifExpensesCop + aduanaCop + localCop;
  const landedCop = Number(imp.total) > 0 ? Number(imp.total) : computedTotal;

  return { fobCop, cifExpensesCop, aduanaCop, localCop, bankFeesCop, landedCop };
}

function getHostElement(): HTMLElement | null {
  return document.getElementById('report-view-modal') || document.getElementById('report-view');
}

function defaultYearRange() {
  const now = new Date();
  const y = now.getFullYear();
  const to = now.toISOString().slice(0, 10);
  return { from: `${y}-01-01`, to };
}

function openPrintWindow(title: string, subtitle: string, kpisHtml: string, tableHtml: string) {
  const win = window.open('', '_blank', 'width=1100,height=800');
  if (!win) {
    (window as any).showToast?.('Habilita las ventanas emergentes para exportar a PDF.', 'warning');
    return;
  }
  win.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>${escHtml(title)}</title>
      <style>
        body { font-family: 'Segoe UI', system-ui, sans-serif; color: #0F172A; margin: 24px; font-size: 11px; }
        .hdr { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #1E3A8A; padding-bottom: 10px; margin-bottom: 14px; }
        .hdr h1 { margin: 0; font-size: 16px; color: #0D2137; }
        .hdr p { margin: 2px 0 0; color: #64748B; font-size: 11px; }
        .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; }
        .kpi { border: 1px solid #E2E8F0; border-radius: 8px; padding: 8px 10px; background: #F8FAFC; }
        .kpi-lbl { font-size: 9px; text-transform: uppercase; color: #64748B; font-weight: 700; }
        .kpi-val { font-size: 13px; font-weight: 800; color: #0F172A; margin-top: 2px; font-family: monospace; }
        table { width: 100%; border-collapse: collapse; font-size: 10px; }
        th { background: #F1F5F9; color: #334155; text-align: left; padding: 6px; border-bottom: 1.5px solid #CBD5E1; font-weight: 700; }
        td { padding: 5px 6px; border-bottom: 1px solid #E2E8F0; }
        .text-right { text-align: right; font-family: monospace; }
        .font-bold { font-weight: 700; }
        tfoot td { background: #F1F5F9; font-weight: 800; border-top: 2px solid #94A3B8; }
        .no-print { margin-top: 16px; text-align: right; }
        .btn-print { background: #2563EB; color: #fff; border: 0; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: 700; }
        @media print { .no-print { display: none; } body { margin: 10px; } }
      </style>
    </head>
    <body>
      <div class="hdr">
        <div>
          <h1>${escHtml(title)}</h1>
          <p>${escHtml(subtitle)}</p>
        </div>
        <div style="text-align:right;color:#64748B;font-size:10px;">Generado: ${new Date().toLocaleString('es-CO')}</div>
      </div>
      <div class="kpis">${kpisHtml}</div>
      ${tableHtml}
      <div class="no-print"><button class="btn-print" onclick="window.print()">Imprimir / Guardar PDF</button></div>
    </body>
    </html>
  `);
  win.document.close();
}

// ============================================================================
// REPORTE 1.1: CONSOLIDADO ANUAL / RANGO DE COSTO LANDED Y DESVIACIÓN TRM
// ============================================================================
export async function renderImportLandedConsolidatedReport() {
  const host = getHostElement();
  if (!host) return;

  const { from: defFrom, to: defTo } = defaultYearRange();
  host.innerHTML = `<div class="p-8 text-center text-slate-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando consolidado de importaciones...</div>`;

  let dataset: ImportDatasetCache;
  try {
    dataset = await loadImportReportsDataset(false);
  } catch (err: any) {
    host.innerHTML = `<div class="p-6 text-center text-rose-600">Error cargando datos: ${escHtml(err.message)}</div>`;
    return;
  }

  // Agrupar txLines por import_id en O(N) una sola vez
  const txLinesByImport = new Map<string, any[]>();
  dataset.txLines.forEach((l: any) => {
    if (!l.import_id) return;
    if (!txLinesByImport.has(l.import_id)) txLinesByImport.set(l.import_id, []);
    txLinesByImport.get(l.import_id)!.push(l);
  });

  const enrichedImports = dataset.imports.map((imp: any) => {
    const costs = resolveImportStageCosts(imp, txLinesByImport.get(imp.id) || []);
    const er = Number(imp.exchange_rate) || 0;
    const dianTrm = Number(imp.dian_trm) || 0;
    const trmDevPct = (er > 0 && dianTrm > 0) ? (((dianTrm - er) / er) * 100) : 0;
    const factorNac = costs.fobCop > 0 ? (costs.landedCop / costs.fobCop) : 0;
    return {
      ...imp,
      ...costs,
      dianTrm,
      trmDevPct,
      factorNac,
      supplierName: imp.expand?.supplier_id?.name || (imp.is_consolidated ? 'Consolidada (Multi-Prov.)' : '—'),
    };
  });

  host.innerHTML = `
    <div class="space-y-4 text-xs">
      <!-- Filtros -->
      <div class="imp-surface rounded-xl p-3 flex flex-wrap items-end gap-3">
        <div>
          <label class="form-label text-[11px] font-bold">Criterio de Fecha</label>
          <select id="imp-r11-date-field" class="form-input text-xs py-1 h-8">
            <option value="date_created" selected>Fecha Creación</option>
            <option value="dian_levante_date">Fecha Levante DIAN</option>
          </select>
        </div>
        <div>
          <label class="form-label text-[11px] font-bold">Desde</label>
          <input type="date" id="imp-r11-from" class="form-input text-xs py-1 h-8" value="${defFrom}">
        </div>
        <div>
          <label class="form-label text-[11px] font-bold">Hasta</label>
          <input type="date" id="imp-r11-to" class="form-input text-xs py-1 h-8" value="${defTo}">
        </div>
        <div>
          <label class="form-label text-[11px] font-bold">Estado</label>
          <select id="imp-r11-status" class="form-input text-xs py-1 h-8">
            <option value="ACTIVOS" selected>Activos (Sin Anulados)</option>
            <option value="recibido">Recibido (Finalizado)</option>
            <option value="nacionalizacion">Nacionalización</option>
            <option value="transito">En Tránsito</option>
            <option value="planeacion">Planeación</option>
            <option value="ALL">Todos</option>
          </select>
        </div>
        <div class="flex-1 min-w-[180px]">
          <label class="form-label text-[11px] font-bold">Buscar</label>
          <input type="text" id="imp-r11-q" class="form-input text-xs py-1 h-8 w-full" placeholder="Nro, proveedor, B/L...">
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" class="btn btn-outline btn-xs imp-touch-target" id="imp-r11-refresh" title="Recargar desde servidor"><i class="fas fa-arrows-rotate"></i></button>
          <button type="button" class="btn btn-outline btn-xs imp-touch-target text-emerald-700 border-emerald-300" id="imp-r11-excel"><i class="fas fa-file-excel mr-1"></i> Excel</button>
          <button type="button" class="btn btn-primary btn-xs imp-touch-target" id="imp-r11-pdf"><i class="fas fa-file-pdf mr-1"></i> PDF</button>
        </div>
      </div>

      <!-- KPIs -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3" id="imp-r11-kpis"></div>

      <!-- Tabla -->
      <div class="imp-surface rounded-xl overflow-hidden">
        <div class="overflow-x-auto max-h-[420px]">
          <table class="data-table w-full text-xs" id="imp-r11-table">
            <thead class="sticky top-0 bg-slate-50 z-10">
              <tr>
                <th>Número</th>
                <th>Fecha</th>
                <th>Levante</th>
                <th>Proveedor</th>
                <th>Estado</th>
                <th class="text-right">TRM Base</th>
                <th class="text-right">TRM DIAN</th>
                <th class="text-right">Desv. TRM</th>
                <th class="text-right">FOB (COP)</th>
                <th class="text-right">Flete+Seg (COP)</th>
                <th class="text-right">Aduana/Aranc.</th>
                <th class="text-right">Locales (COP)</th>
                <th class="text-right">Landed (COP)</th>
                <th class="text-right">Factor</th>
              </tr>
            </thead>
            <tbody id="imp-r11-tbody"></tbody>
            <tfoot id="imp-r11-tfoot" class="bg-slate-100 font-bold border-t-2 border-slate-300"></tfoot>
          </table>
        </div>
      </div>
    </div>
  `;

  let currentFiltered: any[] = [];

  const applyAndRender = () => {
    const dateField = (document.getElementById('imp-r11-date-field') as HTMLSelectElement)?.value || 'date_created';
    const from = (document.getElementById('imp-r11-from') as HTMLInputElement)?.value || '';
    const to = (document.getElementById('imp-r11-to') as HTMLInputElement)?.value || '';
    const status = (document.getElementById('imp-r11-status') as HTMLSelectElement)?.value || 'ACTIVOS';
    const q = ((document.getElementById('imp-r11-q') as HTMLInputElement)?.value || '').toLowerCase().trim();

    currentFiltered = enrichedImports.filter((imp: any) => {
      if (status === 'ACTIVOS' && imp.status === 'anulado') return false;
      if (status !== 'ACTIVOS' && status !== 'ALL' && imp.status !== status) return false;

      const rawDate = String(imp[dateField] || '').slice(0, 10);
      if (from && (!rawDate || rawDate < from)) return false;
      if (to && (!rawDate || rawDate > to)) return false;

      if (q) {
        const hay = `${imp.number || ''} ${imp.supplierName || ''} ${imp.bl_awb || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sumFob = currentFiltered.reduce((s, r) => s + r.fobCop, 0);
    const sumCifExp = currentFiltered.reduce((s, r) => s + r.cifExpensesCop, 0);
    const sumAduana = currentFiltered.reduce((s, r) => s + r.aduanaCop, 0);
    const sumLocal = currentFiltered.reduce((s, r) => s + r.localCop, 0);
    const sumLanded = currentFiltered.reduce((s, r) => s + r.landedCop, 0);
    const sumContainers = currentFiltered.reduce((s, r) => s + (Number(r.containers_total) || 0), 0);
    const avgFactor = sumFob > 0 ? (sumLanded / sumFob) : 0;

    const kpisEl = document.getElementById('imp-r11-kpis');
    if (kpisEl) {
      kpisEl.innerHTML = `
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Expedientes / Contenedores</div>
          <div class="text-xl font-extrabold text-purple-950 font-mono mt-1">${currentFiltered.length} <span class="text-xs font-semibold text-slate-500">(${sumContainers} cont.)</span></div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total FOB (COP)</div>
          <div class="text-xl font-extrabold text-slate-900 font-mono mt-1">${fmtCop(sumFob)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total Landed Cost (COP)</div>
          <div class="text-xl font-extrabold text-blue-900 font-mono mt-1">${fmtCop(sumLanded)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Factor Nacionalización Prom.</div>
          <div class="text-xl font-extrabold text-emerald-700 font-mono mt-1">${avgFactor.toFixed(2)}× <span class="text-[11px] font-semibold text-slate-500">(+${sumFob > 0 ? (((sumLanded - sumFob) / sumFob) * 100).toFixed(1) : '0.0'}%)</span></div>
        </div>
      `;
    }

    const tbody = document.getElementById('imp-r11-tbody');
    if (tbody) {
      tbody.innerHTML = currentFiltered.length ? currentFiltered.map((r: any) => `
        <tr>
          <td class="font-mono font-bold text-indigo-700">${escHtml(r.number)}</td>
          <td class="font-mono">${escHtml((r.date_created || '').slice(0, 10) || '—')}</td>
          <td class="font-mono">${escHtml((r.dian_levante_date || '').slice(0, 10) || '—')}</td>
          <td class="font-medium">${escHtml(r.supplierName)}</td>
          <td><span class="badge badge-gray text-[10px]">${escHtml(r.status)}</span></td>
          <td class="text-right font-mono">${fmtNum(r.exchange_rate || 0, 2)}</td>
          <td class="text-right font-mono">${r.dianTrm > 0 ? fmtNum(r.dianTrm, 2) : '—'}</td>
          <td class="text-right font-mono ${r.trmDevPct > 1 ? 'text-rose-600 font-bold' : r.trmDevPct < -1 ? 'text-emerald-700 font-bold' : 'text-slate-500'}">
            ${r.dianTrm > 0 ? `${r.trmDevPct >= 0 ? '+' : ''}${r.trmDevPct.toFixed(2)}%` : '—'}
          </td>
          <td class="text-right font-mono">${fmtCop(r.fobCop)}</td>
          <td class="text-right font-mono">${fmtCop(r.cifExpensesCop)}</td>
          <td class="text-right font-mono">${fmtCop(r.aduanaCop)}</td>
          <td class="text-right font-mono">${fmtCop(r.localCop)}</td>
          <td class="text-right font-mono font-bold text-blue-900">${fmtCop(r.landedCop)}</td>
          <td class="text-right font-mono font-bold">${r.factorNac > 0 ? r.factorNac.toFixed(2) + '×' : '—'}</td>
        </tr>
      `).join('') : `<tr><td colspan="14" class="text-center py-8 text-slate-400">No hay importaciones en el rango seleccionado.</td></tr>`;
    }

    const tfoot = document.getElementById('imp-r11-tfoot');
    if (tfoot) {
      tfoot.innerHTML = currentFiltered.length ? `
        <tr>
          <td colspan="8" class="text-right uppercase text-[11px]">Totales Consolidados (${currentFiltered.length}):</td>
          <td class="text-right font-mono">${fmtCop(sumFob)}</td>
          <td class="text-right font-mono">${fmtCop(sumCifExp)}</td>
          <td class="text-right font-mono">${fmtCop(sumAduana)}</td>
          <td class="text-right font-mono">${fmtCop(sumLocal)}</td>
          <td class="text-right font-mono text-blue-950">${fmtCop(sumLanded)}</td>
          <td class="text-right font-mono">${avgFactor.toFixed(2)}×</td>
        </tr>
      ` : '';
    }
  };

  ['imp-r11-date-field', 'imp-r11-from', 'imp-r11-to', 'imp-r11-status', 'imp-r11-q'].forEach(id => {
    const el = document.getElementById(id);
    el?.addEventListener(id === 'imp-r11-q' ? 'input' : 'change', applyAndRender);
  });

  document.getElementById('imp-r11-refresh')?.addEventListener('click', async () => {
    await loadImportReportsDataset(true);
    renderImportLandedConsolidatedReport();
  });

  document.getElementById('imp-r11-excel')?.addEventListener('click', () => {
    const XLSX = (window as any).XLSX;
    if (!XLSX) { (window as any).showToast?.('Librería XLSX no disponible.', 'error'); return; }
    const rows = currentFiltered.map(r => ({
      Numero: r.number,
      Fecha_Creacion: (r.date_created || '').slice(0, 10),
      Fecha_Levante: (r.dian_levante_date || '').slice(0, 10),
      Proveedor: r.supplierName,
      Estado: r.status,
      Divisa: r.currency,
      TRM_Base: r.exchange_rate || 0,
      TRM_DIAN: r.dianTrm || 0,
      Desviacion_TRM_Pct: Number(r.trmDevPct.toFixed(2)),
      FOB_COP: Math.round(r.fobCop),
      Flete_Seguro_COP: Math.round(r.cifExpensesCop),
      Aduana_Arancel_COP: Math.round(r.aduanaCop),
      Gastos_Locales_COP: Math.round(r.localCop),
      Landed_Total_COP: Math.round(r.landedCop),
      Factor_Nacionalizacion: Number(r.factorNac.toFixed(3)),
      Contenedores: r.containers_total || 0,
    }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), 'Consolidado_Landed');
    XLSX.writeFile(wb, `Consolidado_Importaciones_${new Date().toISOString().slice(0, 10)}.xlsx`);
  });

  document.getElementById('imp-r11-pdf')?.addEventListener('click', () => {
    const kpisHtml = document.getElementById('imp-r11-kpis')?.innerHTML.replace(/imp-kpi-card/g, 'kpi') || '';
    const tbl = document.getElementById('imp-r11-table')?.outerHTML || '';
    const from = (document.getElementById('imp-r11-from') as HTMLInputElement)?.value || '';
    const to = (document.getElementById('imp-r11-to') as HTMLInputElement)?.value || '';
    openPrintWindow('Consolidado de Costo Landed y Desviación TRM', `Periodo: ${from || 'Inicio'} a ${to || 'Hoy'}`, kpisHtml, tbl);
  });

  applyAndRender();
}

// ============================================================================
// REPORTE 1.2: CARTERA Y EJECUCIÓN DE PAGOS POR TERCERO (EXTERIOR Y LOCAL)
// ============================================================================
export async function renderImportThirdPartyPortfolioReport() {
  const host = getHostElement();
  if (!host) return;

  const { from: defFrom, to: defTo } = defaultYearRange();
  host.innerHTML = `<div class="p-8 text-center text-slate-400"><i class="fas fa-spinner fa-spin mr-2"></i>Consolidando cartera y pagos por tercero...</div>`;

  let dataset: ImportDatasetCache;
  try {
    dataset = await loadImportReportsDataset(false);
  } catch (err: any) {
    host.innerHTML = `<div class="p-6 text-center text-rose-600">Error cargando datos: ${escHtml(err.message)}</div>`;
    return;
  }

  host.innerHTML = `
    <div class="space-y-4 text-xs">
      <!-- Filtros -->
      <div class="imp-surface rounded-xl p-3 flex flex-wrap items-end gap-3">
        <div>
          <label class="form-label text-[11px] font-bold">Criterio de Fecha</label>
          <select id="imp-r12-date-field" class="form-input text-xs py-1 h-8">
            <option value="date_created" selected>Fecha Creación</option>
            <option value="dian_levante_date">Fecha Levante DIAN</option>
          </select>
        </div>
        <div>
          <label class="form-label text-[11px] font-bold">Desde</label>
          <input type="date" id="imp-r12-from" class="form-input text-xs py-1 h-8" value="${defFrom}">
        </div>
        <div>
          <label class="form-label text-[11px] font-bold">Hasta</label>
          <input type="date" id="imp-r12-to" class="form-input text-xs py-1 h-8" value="${defTo}">
        </div>
        <div>
          <label class="form-label text-[11px] font-bold">Estado Imp.</label>
          <select id="imp-r12-status" class="form-input text-xs py-1 h-8">
            <option value="ACTIVOS" selected>Activos (Sin Anulados)</option>
            <option value="recibido">Recibido</option>
            <option value="nacionalizacion">Nacionalización</option>
            <option value="transito">En Tránsito</option>
            <option value="ALL">Todos</option>
          </select>
        </div>
        <div class="flex-1 min-w-[160px]">
          <label class="form-label text-[11px] font-bold">Buscar Tercero / NIT</label>
          <input type="text" id="imp-r12-q" class="form-input text-xs py-1 h-8 w-full" placeholder="Nombre, NIT, rol...">
        </div>
        <label class="flex items-center gap-1.5 cursor-pointer pb-1 text-xs font-semibold text-slate-700">
          <input type="checkbox" id="imp-r12-only-due" class="rounded"> Solo con saldo
        </label>
        <div class="flex items-center gap-1.5">
          <button type="button" class="btn btn-outline btn-xs imp-touch-target" id="imp-r12-refresh" title="Recargar desde servidor"><i class="fas fa-arrows-rotate"></i></button>
          <button type="button" class="btn btn-outline btn-xs imp-touch-target text-emerald-700 border-emerald-300" id="imp-r12-excel"><i class="fas fa-file-excel mr-1"></i> Excel</button>
          <button type="button" class="btn btn-primary btn-xs imp-touch-target" id="imp-r12-pdf"><i class="fas fa-file-pdf mr-1"></i> PDF</button>
        </div>
      </div>

      <!-- KPIs -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3" id="imp-r12-kpis"></div>

      <!-- Tabla -->
      <div class="imp-surface rounded-xl overflow-hidden">
        <div class="overflow-x-auto max-h-[420px]">
          <table class="data-table w-full text-xs" id="imp-r12-table">
            <thead class="sticky top-0 bg-slate-50 z-10">
              <tr>
                <th>Tercero / Beneficiario</th>
                <th>NIT / Doc</th>
                <th>Rol(es)</th>
                <th class="text-center">Expedientes</th>
                <th>Próx. Vencimiento</th>
                <th class="text-right">Total Causado (COP)</th>
                <th class="text-right">Total Pagado (COP)</th>
                <th class="text-right">Saldo Pendiente (COP)</th>
                <th class="text-right">% Pago</th>
              </tr>
            </thead>
            <tbody id="imp-r12-tbody"></tbody>
            <tfoot id="imp-r12-tfoot" class="bg-slate-100 font-bold border-t-2 border-slate-300"></tfoot>
          </table>
        </div>
      </div>
    </div>
  `;

  let currentRows: any[] = [];

  const applyAndRender = () => {
    const dateField = (document.getElementById('imp-r12-date-field') as HTMLSelectElement)?.value || 'date_created';
    const from = (document.getElementById('imp-r12-from') as HTMLInputElement)?.value || '';
    const to = (document.getElementById('imp-r12-to') as HTMLInputElement)?.value || '';
    const status = (document.getElementById('imp-r12-status') as HTMLSelectElement)?.value || 'ACTIVOS';
    const q = ((document.getElementById('imp-r12-q') as HTMLInputElement)?.value || '').toLowerCase().trim();
    const onlyDue = Boolean((document.getElementById('imp-r12-only-due') as HTMLInputElement)?.checked);

    const validImpIds = new Set<string>();
    const impNumberById = new Map<string, string>();
    dataset.imports.forEach((imp: any) => {
      if (status === 'ACTIVOS' && imp.status === 'anulado') return;
      if (status !== 'ACTIVOS' && status !== 'ALL' && imp.status !== status) return;
      const rawDate = String(imp[dateField] || '').slice(0, 10);
      if (from && (!rawDate || rawDate < from)) return;
      if (to && (!rawDate || rawDate > to)) return;
      validImpIds.add(imp.id);
      impNumberById.set(imp.id, imp.number || imp.id);
    });

    interface TpAgg {
      key: string;
      name: string;
      doc: string;
      roles: Set<string>;
      imports: Set<string>;
      nextDue: string;
      caused: number;
      paid: number;
    }
    const tpMap = new Map<string, TpAgg>();

    const getOrCreate = (tp: any, fallbackName: string): TpAgg => {
      const id = tp?.id || '';
      const doc = String(tp?.doc_number || tp?.nit || '').trim();
      const normNit = doc ? doc.split('-')[0].replace(/[^0-9A-Za-z]/g, '') : '';
      const name = String(tp?.name || fallbackName || 'Tercero').trim();
      const key = id || (normNit ? `nit_${normNit}` : `name_${name.toUpperCase()}`);
      if (!tpMap.has(key)) {
        tpMap.set(key, { key, name, doc: doc || '—', roles: new Set(), imports: new Set(), nextDue: '', caused: 0, paid: 0 });
      }
      return tpMap.get(key)!;
    };

    // 1. Vencimientos desde import_invoices
    dataset.invoices.forEach((inv: any) => {
      if (!validImpIds.has(inv.import_id)) return;
      const tp = inv.expand?.supplier_id;
      const entry = getOrCreate(tp, 'Proveedor Exterior');
      entry.roles.add('Proveedor Exterior');
      entry.imports.add(impNumberById.get(inv.import_id) || inv.import_id);
      const due = String(inv.payment_due_date || '').slice(0, 10);
      if (due && (!entry.nextDue || due < entry.nextDue)) entry.nextDue = due;
    });

    // 2. Causaciones y pagos explícitos desde tx_lines
    const txWithExplicitPayment = new Set<string>();
    dataset.txLines.forEach((l: any) => {
      if (!validImpIds.has(l.import_id)) return;
      if (l.import_concept === 'capitalization') return;
      const tp = l.expand?.third_party_id || l.expand?.tx_id?.expand?.third_party_id;
      const entry = getOrCreate(tp, 'Tercero');
      entry.imports.add(impNumberById.get(l.import_id) || l.import_id);

      if (l.import_concept === 'payment') {
        if (l.tx_id) txWithExplicitPayment.add(l.tx_id);
        entry.paid += Math.max(Number(l.debit || 0), Number(l.credit || 0));
      } else {
        const net = Number(l.debit || 0) - Number(l.credit || 0);
        entry.caused += net;
        if (CONCEPT_ROLE_MAP[l.import_concept]) entry.roles.add(CONCEPT_ROLE_MAP[l.import_concept]);
      }
    });

    // 3. Pagos desde transactions vinculadas que no tuvieron línea payment explícita
    dataset.transactions.forEach((t: any) => {
      if (!validImpIds.has(t.import_id) || txWithExplicitPayment.has(t.id)) return;
      const code = t.expand?.tx_type_id?.code || '';
      if (code !== 'CE' && code !== 'NA') return;
      const amt = Number(t.total || 0);
      if (amt <= 0) return;
      const entry = getOrCreate(t.expand?.third_party_id, 'Beneficiario Pago');
      entry.imports.add(impNumberById.get(t.import_id) || t.import_id);
      entry.paid += amt;
    });

    currentRows = Array.from(tpMap.values())
      .map(e => {
        const balance = Math.max(0, e.caused - e.paid);
        const pct = e.caused > 0 ? Math.min(100, Math.round((e.paid / e.caused) * 100)) : (e.paid > 0 ? 100 : 0);
        return { ...e, rolesText: Array.from(e.roles).join(', ') || 'Gasto / Pago', importsCount: e.imports.size, balance, pct };
      })
      .filter(r => (r.caused !== 0 || r.paid !== 0))
      .filter(r => (!onlyDue || r.balance > 0))
      .filter(r => !q || `${r.name} ${r.doc} ${r.rolesText}`.toLowerCase().includes(q))
      .sort((a, b) => b.balance - a.balance || b.caused - a.caused);

    const sumCaused = currentRows.reduce((s, r) => s + r.caused, 0);
    const sumPaid = currentRows.reduce((s, r) => s + r.paid, 0);
    const sumBalance = currentRows.reduce((s, r) => s + r.balance, 0);
    const globalPct = sumCaused > 0 ? Math.min(100, Math.round((sumPaid / sumCaused) * 100)) : 0;

    const kpisEl = document.getElementById('imp-r12-kpis');
    if (kpisEl) {
      kpisEl.innerHTML = `
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total Causado (COP)</div>
          <div class="text-xl font-extrabold text-slate-900 font-mono mt-1">${fmtCop(sumCaused)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total Pagado (COP)</div>
          <div class="text-xl font-extrabold text-emerald-700 font-mono mt-1">${fmtCop(sumPaid)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Saldo Pendiente (COP)</div>
          <div class="text-xl font-extrabold ${sumBalance > 0 ? 'text-amber-700' : 'text-emerald-700'} font-mono mt-1">${fmtCop(sumBalance)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Ejecución de Pagos</div>
          <div class="text-xl font-extrabold text-indigo-700 font-mono mt-1">${globalPct}% <span class="text-xs font-semibold text-slate-500">(${currentRows.length} terceros)</span></div>
        </div>
      `;
    }

    const tbody = document.getElementById('imp-r12-tbody');
    if (tbody) {
      tbody.innerHTML = currentRows.length ? currentRows.map(r => `
        <tr>
          <td class="font-bold text-slate-800">${escHtml(r.name)}</td>
          <td class="font-mono text-slate-500">${escHtml(r.doc)}</td>
          <td class="text-[11px] text-slate-600">${escHtml(r.rolesText)}</td>
          <td class="text-center font-mono font-bold">${r.importsCount}</td>
          <td class="font-mono ${r.nextDue ? 'text-amber-700 font-bold' : 'text-slate-400'}">${escHtml(r.nextDue || '—')}</td>
          <td class="text-right font-mono">${fmtCop(r.caused)}</td>
          <td class="text-right font-mono text-emerald-700 font-semibold">${fmtCop(r.paid)}</td>
          <td class="text-right font-mono font-bold ${r.balance > 0 ? 'text-amber-700' : 'text-slate-400'}">${fmtCop(r.balance)}</td>
          <td class="text-right font-mono font-bold">${r.pct}%</td>
        </tr>
      `).join('') : `<tr><td colspan="9" class="text-center py-8 text-slate-400">Sin movimientos de terceros en el rango seleccionado.</td></tr>`;
    }

    const tfoot = document.getElementById('imp-r12-tfoot');
    if (tfoot) {
      tfoot.innerHTML = currentRows.length ? `
        <tr>
          <td colspan="5" class="text-right uppercase text-[11px]">Totales Consolidados (${currentRows.length} terceros):</td>
          <td class="text-right font-mono">${fmtCop(sumCaused)}</td>
          <td class="text-right font-mono text-emerald-700">${fmtCop(sumPaid)}</td>
          <td class="text-right font-mono text-amber-800">${fmtCop(sumBalance)}</td>
          <td class="text-right font-mono">${globalPct}%</td>
        </tr>
      ` : '';
    }
  };

  ['imp-r12-date-field', 'imp-r12-from', 'imp-r12-to', 'imp-r12-status', 'imp-r12-q', 'imp-r12-only-due'].forEach(id => {
    const el = document.getElementById(id);
    el?.addEventListener(id === 'imp-r12-q' ? 'input' : 'change', applyAndRender);
  });

  document.getElementById('imp-r12-refresh')?.addEventListener('click', async () => {
    await loadImportReportsDataset(true);
    renderImportThirdPartyPortfolioReport();
  });

  document.getElementById('imp-r12-excel')?.addEventListener('click', () => {
    const XLSX = (window as any).XLSX;
    if (!XLSX) { (window as any).showToast?.('Librería XLSX no disponible.', 'error'); return; }
    const rows = currentRows.map(r => ({
      Tercero: r.name,
      NIT_Doc: r.doc,
      Roles: r.rolesText,
      Expedientes: r.importsCount,
      Proximo_Vencimiento: r.nextDue || '',
      Total_Causado_COP: Math.round(r.caused),
      Total_Pagado_COP: Math.round(r.paid),
      Saldo_Pendiente_COP: Math.round(r.balance),
      Porcentaje_Pago: r.pct,
    }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), 'Cartera_Terceros_Imp');
    XLSX.writeFile(wb, `Cartera_Importaciones_Terceros_${new Date().toISOString().slice(0, 10)}.xlsx`);
  });

  document.getElementById('imp-r12-pdf')?.addEventListener('click', () => {
    const kpisHtml = document.getElementById('imp-r12-kpis')?.innerHTML.replace(/imp-kpi-card/g, 'kpi') || '';
    const tbl = document.getElementById('imp-r12-table')?.outerHTML || '';
    const from = (document.getElementById('imp-r12-from') as HTMLInputElement)?.value || '';
    const to = (document.getElementById('imp-r12-to') as HTMLInputElement)?.value || '';
    openPrintWindow('Estado de Cartera y Pagos por Tercero (Importaciones)', `Periodo: ${from || 'Inicio'} a ${to || 'Hoy'}`, kpisHtml, tbl);
  });

  applyAndRender();
}
