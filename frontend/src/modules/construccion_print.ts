/**
 * GRAVY v2.0 — construccion_print.ts
 * Formatos oficiales de impresión / exportación a PDF (estándar Colombia)
 * para Presupuesto APU, Requisiciones de Almacén de Obra y Actas de Avance AIU.
 */

declare const formatCOP: (v: number) => string;

const esc = (s: any): string =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const money = (v: number): string => {
  if (typeof formatCOP === 'function') return formatCOP(v || 0);
  return '$' + Number(v || 0).toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
};

async function getCompanyHeader() {
  const api = (window as any).API;
  const get = (k: string, def = '') =>
    api?.getSetting ? api.getSetting(k).catch(() => def) : Promise.resolve(def);

  const [name, nit, address, phone, logo] = await Promise.all([
    get('company_name', 'GRAVY S.A.S.'),
    get('company_nit', ''),
    get('company_address', ''),
    get('company_phone', ''),
    get('company_logo', ''),
  ]);
  return { name, nit, address, phone, logo };
}

function openPrintDocument(docTitle: string, headerTitle: string, headerCode: string, headerDate: string, bodyHtml: string, comp: any) {
  const win = window.open('', '_blank', 'width=980,height=780');
  if (!win) {
    alert('Por favor permite las ventanas emergentes (pop-ups) para generar el PDF.');
    return;
  }

  const logoHtml = comp.logo
    ? `<img src="data:image/png;base64,${comp.logo}" alt="Logo" style="max-height:54px;max-width:140px;object-fit:contain;" />`
    : `<div style="width:46px;height:46px;border-radius:10px;background:#4F46E5;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;">G</div>`;

  win.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<title>${esc(docTitle)}</title>
<style>
  @page { size: letter; margin: 13mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #0F172A; font-size: 11px; line-height: 1.4; margin: 0; padding: 16px; background: #F8FAFC; }
  .sheet { max-width: 820px; margin: 0 auto; background: #FFFFFF; padding: 24px 28px; border-radius: 10px; box-shadow: 0 4px 20px rgba(15,23,42,0.08); }
  .toolbar { max-width: 820px; margin: 0 auto 12px; display: flex; justify-content: flex-end; gap: 8px; }
  .btn { padding: 7px 14px; border-radius: 8px; border: 1px solid #CBD5E1; background: #fff; font-size: 12px; font-weight: 600; cursor: pointer; }
  .btn-primary { background: #4F46E5; color: #fff; border-color: #4F46E5; }
  .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #1E293B; padding-bottom: 12px; margin-bottom: 14px; }
  .comp-info { display: flex; align-items: center; gap: 12px; }
  .comp-name { font-size: 15px; font-weight: 800; color: #0F172A; margin: 0; }
  .comp-sub { font-size: 10px; color: #475569; margin: 1px 0 0; }
  .doc-box { text-align: right; }
  .doc-title { font-size: 13px; font-weight: 800; color: #4338CA; text-transform: uppercase; margin: 0; }
  .doc-meta { font-size: 10px; color: #475569; margin: 2px 0 0; }
  .meta-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px 16px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px 12px; margin-bottom: 14px; font-size: 10.5px; }
  .meta-row strong { color: #334155; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 14px; }
  thead { display: table-header-group; }
  th { background: #1E293B; color: #FFFFFF; font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.03em; padding: 6px 7px; text-align: left; }
  td { padding: 5px 7px; border-bottom: 1px solid #E2E8F0; font-size: 10.5px; }
  tr { break-inside: avoid; }
  .tr-chap td { background: #EEF2FF; font-weight: 700; color: #1E293B; border-top: 1px solid #C7D2FE; }
  .text-right { text-align: right; }
  .text-center { text-align: center; }
  .summary-box { width: 340px; margin-left: auto; border: 1px solid #CBD5E1; border-radius: 8px; overflow: hidden; margin-bottom: 18px; break-inside: avoid; }
  .summary-row { display: flex; justify-content: space-between; padding: 5px 10px; border-bottom: 1px solid #E2E8F0; font-size: 10.5px; }
  .summary-row.total { background: #1E293B; color: #fff; font-weight: 800; font-size: 11.5px; border-bottom: none; }
  .signatures { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; margin-top: 34px; break-inside: avoid; }
  .signatures.cols-3 { grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .sig-box { border-top: 1px solid #334155; padding-top: 6px; text-align: center; font-size: 10px; color: #334155; }
  .sig-box strong { display: block; color: #0F172A; font-size: 10.5px; }
  .note-legal { font-size: 9.5px; color: #64748B; border-top: 1px dashed #CBD5E1; padding-top: 8px; margin-top: 10px; }
  @media print {
    body { background: #fff; padding: 0; }
    .sheet { box-shadow: none; padding: 0; max-width: none; }
    .no-print { display: none !important; }
  }
</style>
</head>
<body>
  <div class="toolbar no-print">
    <button class="btn" onclick="window.close()">Cerrar</button>
    <button class="btn btn-primary" onclick="window.print()">Imprimir / Guardar como PDF</button>
  </div>
  <div class="sheet">
    <div class="header">
      <div class="comp-info">
        ${logoHtml}
        <div>
          <p class="comp-name">${esc(comp.name)}</p>
          ${comp.nit ? `<p class="comp-sub">NIT: ${esc(comp.nit)}</p>` : ''}
          ${comp.address || comp.phone ? `<p class="comp-sub">${esc(comp.address)} ${comp.phone ? '· Tel: ' + esc(comp.phone) : ''}</p>` : ''}
        </div>
      </div>
      <div class="doc-box">
        <p class="doc-title">${esc(headerTitle)}</p>
        <p class="doc-meta"><strong>N°:</strong> ${esc(headerCode)}</p>
        <p class="doc-meta"><strong>Fecha:</strong> ${esc(headerDate)}</p>
      </div>
    </div>
    ${bodyHtml}
  </div>
</body>
</html>`);
  win.document.close();
}

// 1. PRESUPUESTO GENERAL DE OBRA Y CONTROL APU
export async function printPresupuestoPDF(project: any, data: any) {
  const comp = await getCompanyHeader();
  const chapters = data?.chapters || [];
  const items = data?.items || [];
  const totalDirect = Number(data?.summary?.total_budget || 0);
  const totalExec = Number(data?.summary?.total_executed || 0);

  const isAiu = project?.contract_type === 'AIU';
  const pctA = Number(project?.pct_admin || 0);
  const pctI = Number(project?.pct_imprevistos || 0);
  const pctU = Number(project?.pct_utilidad || 0);
  const valA = isAiu ? (totalDirect * pctA) / 100 : 0;
  const valI = isAiu ? (totalDirect * pctI) / 100 : 0;
  const valU = isAiu ? (totalDirect * pctU) / 100 : 0;
  const valIva = isAiu ? valU * 0.19 : totalDirect * 0.19;
  const grandTotal = totalDirect + valA + valI + valU + valIva;

  const rowsHtml = chapters.map((ch: any) => {
    const chItems = items.filter((it: any) => it.chapter_id === ch.id);
    const chSum = chItems.reduce((a: number, it: any) => a + Number(it.budget_total || 0), 0);
    return `
      <tr class="tr-chap">
        <td>${esc(ch.code)}</td>
        <td colspan="4">${esc(ch.name)}</td>
        <td class="text-right">${money(chSum)}</td>
        <td class="text-right" colspan="2"></td>
      </tr>
      ${chItems.map((it: any) => `
        <tr>
          <td style="padding-left:14px;">${esc(it.code)}</td>
          <td>${esc(it.description)}</td>
          <td class="text-center">${esc(it.unit)}</td>
          <td class="text-right">${Number(it.budget_qty || 0).toLocaleString('es-CO')}</td>
          <td class="text-right">${money(it.unit_price || 0)}</td>
          <td class="text-right"><strong>${money(it.budget_total || 0)}</strong></td>
          <td class="text-right">${money(it.executed || 0)}</td>
          <td class="text-center">${it.pct_used || 0}%</td>
        </tr>
      `).join('')}
    `;
  }).join('');

  const body = `
    <div class="meta-grid">
      <div class="meta-row"><strong>Obra:</strong> ${esc(project?.code)} — ${esc(project?.name)}</div>
      <div class="meta-row"><strong>Cliente:</strong> ${esc(project?.expand?.client_id?.name || '-')}</div>
      <div class="meta-row"><strong>Modalidad:</strong> ${esc(project?.contract_type || 'AIU')}</div>
      <div class="meta-row"><strong>Ejecutado Acumulado:</strong> ${money(totalExec)}</div>
    </div>
    <table>
      <thead>
        <tr>
          <th style="width:62px;">Ítem</th>
          <th>Descripción de Actividad / Capítulo</th>
          <th class="text-center" style="width:45px;">Und</th>
          <th class="text-right" style="width:65px;">Cant.</th>
          <th class="text-right" style="width:85px;">V/r Unitario</th>
          <th class="text-right" style="width:95px;">V/r Total</th>
          <th class="text-right" style="width:90px;">Ejecutado</th>
          <th class="text-center" style="width:48px;">% Uso</th>
        </tr>
      </thead>
      <tbody>${rowsHtml || '<tr><td colspan="8" class="text-center">Sin ítems registrados.</td></tr>'}</tbody>
    </table>
    <div class="summary-box">
      <div class="summary-row"><span>Total Costo Directo</span><strong>${money(totalDirect)}</strong></div>
      ${isAiu ? `
        <div class="summary-row"><span>Administración (${pctA}%)</span><span>${money(valA)}</span></div>
        <div class="summary-row"><span>Imprevistos (${pctI}%)</span><span>${money(valI)}</span></div>
        <div class="summary-row"><span>Utilidad (${pctU}%)</span><span>${money(valU)}</span></div>
        <div class="summary-row"><span>IVA 19% sobre Utilidad (Art. 462-1 ET)</span><span>${money(valIva)}</span></div>
      ` : `
        <div class="summary-row"><span>IVA General (19%)</span><span>${money(valIva)}</span></div>
      `}
      <div class="summary-row total"><span>PRESUPUESTO TOTAL</span><span>${money(grandTotal)}</span></div>
    </div>
    <div class="signatures cols-3">
      <div class="sig-box"><strong>Elaboró</strong>Ing. / Arq. Presupuestador</div>
      <div class="sig-box"><strong>Revisó</strong>Director de Obra</div>
      <div class="sig-box"><strong>Aprobó</strong>Gerencia / Contratante</div>
    </div>
  `;
  openPrintDocument(`Presupuesto_${project?.code}`, 'Presupuesto General de Obra (APU)', project?.code || '-', new Date().toISOString().slice(0, 10), body, comp);
}

// 2. REQUISICIÓN Y SALIDA DE ALMACÉN DE OBRA
export async function printRequisicionPDF(project: any, req: any, lines: any[]) {
  const comp = await getCompanyHeader();
  const rowsHtml = lines.map((l: any, idx: number) => `
    <tr>
      <td class="text-center">${idx + 1}</td>
      <td>${esc(l.expand?.product_id?.name || l.product_id)}</td>
      <td>${esc(l.expand?.apu_item_id ? `${l.expand.apu_item_id.code} - ${l.expand.apu_item_id.description}` : 'General Obra')}</td>
      <td class="text-right">${Number(l.qty || 0).toLocaleString('es-CO')}</td>
      <td class="text-right">${money(l.unit_cost || 0)}</td>
      <td class="text-right"><strong>${money(l.line_total || 0)}</strong></td>
    </tr>
  `).join('');

  const body = `
    <div class="meta-grid">
      <div class="meta-row"><strong>Obra:</strong> ${esc(project?.code)} — ${esc(project?.name)}</div>
      <div class="meta-row"><strong>Bodega de Obra:</strong> ${esc(req?.expand?.warehouse_id?.name || '-')}</div>
      <div class="meta-row"><strong>Solicitante:</strong> ${esc(req?.requested_by || '-')}</div>
      <div class="meta-row"><strong>Estado:</strong> ${req?.status === 'approved' ? 'APROBADA / CONTABILIZADA' : 'BORRADOR'}</div>
    </div>
    <table>
      <thead>
        <tr>
          <th class="text-center" style="width:36px;">#</th>
          <th>Material / Insumo</th>
          <th>Ítem APU Destino</th>
          <th class="text-right" style="width:70px;">Cantidad</th>
          <th class="text-right" style="width:90px;">Costo Unit.</th>
          <th class="text-right" style="width:95px;">Costo Total</th>
        </tr>
      </thead>
      <tbody>${rowsHtml || '<tr><td colspan="6" class="text-center">Sin líneas.</td></tr>'}</tbody>
    </table>
    <div class="summary-box">
      <div class="summary-row total"><span>COSTO TOTAL DESPACHO</span><span>${money(req?.total_cost || 0)}</span></div>
    </div>
    <div class="signatures cols-3">
      <div class="sig-box"><strong>Solicita</strong>${esc(req?.requested_by || 'Residente de Obra')}</div>
      <div class="sig-box"><strong>Despacha</strong>Almacenista de Obra</div>
      <div class="sig-box"><strong>Recibe Conforme</strong>Encargado / Maestro</div>
    </div>
  `;
  openPrintDocument(`Requisicion_${req?.number}`, 'Requisición / Salida de Almacén de Obra', req?.number || '-', req?.date || '-', body, comp);
}

// 3. ACTA DE AVANCE DE OBRA Y LIQUIDACIÓN AIU (ESTÁNDAR COLOMBIA)
export async function printActaAiuPDF(project: any, act: any, lines: any[]) {
  const comp = await getCompanyHeader();
  const isAiu = project?.contract_type === 'AIU';
  const gross = Number(act?.gross_amount || 0);
  const aiuTotal = Number(act?.admin_amount || 0) + Number(act?.imprevistos_amount || 0) + Number(act?.utilidad_amount || 0);
  const subtotal = gross + aiuTotal;
  const totalBruto = subtotal + Number(act?.iva_amount || 0);
  const advTotal = Number(project?.advance_total || 0);
  const advAmort = Number(project?.advance_amortized || 0);
  const advPending = Math.max(0, advTotal - advAmort);

  const rowsHtml = lines.map((l: any) => {
    const prev = Number(l.prev_qty || 0);
    const curr = Number(l.current_qty || 0);
    const acum = prev + curr;
    return `
      <tr>
        <td>${esc(l.expand?.apu_item_id?.code || '-')}</td>
        <td>${esc(l.expand?.apu_item_id?.description || '-')}</td>
        <td class="text-center">${esc(l.expand?.apu_item_id?.unit || 'UND')}</td>
        <td class="text-right">${prev.toLocaleString('es-CO')}</td>
        <td class="text-right"><strong>${curr.toLocaleString('es-CO')}</strong></td>
        <td class="text-right">${acum.toLocaleString('es-CO')}</td>
        <td class="text-right">${money(l.unit_price || 0)}</td>
        <td class="text-right"><strong>${money(l.line_total || (curr * (l.unit_price || 0)))}</strong></td>
      </tr>
    `;
  }).join('');

  const body = `
    <div class="meta-grid">
      <div class="meta-row"><strong>Contrato / Obra:</strong> ${esc(project?.code)} — ${esc(project?.name)}</div>
      <div class="meta-row"><strong>Contratante:</strong> ${esc(project?.expand?.client_id?.name || '-')}</div>
      <div class="meta-row"><strong>Modalidad:</strong> ${esc(project?.contract_type || 'AIU')} ${isAiu ? `(A:${project?.pct_admin}% I:${project?.pct_imprevistos}% U:${project?.pct_utilidad}%)` : ''}</div>
      <div class="meta-row"><strong>Valor Contrato:</strong> ${money(project?.contract_value || 0)}</div>
    </div>

    <table>
      <thead>
        <tr>
          <th style="width:55px;">Ítem</th>
          <th>Descripción de Actividad</th>
          <th class="text-center" style="width:40px;">Und</th>
          <th class="text-right" style="width:58px;">Ant.</th>
          <th class="text-right" style="width:58px;">Corte</th>
          <th class="text-right" style="width:58px;">Acum.</th>
          <th class="text-right" style="width:82px;">V/r Unit.</th>
          <th class="text-right" style="width:92px;">V/r Parcial</th>
        </tr>
      </thead>
      <tbody>${rowsHtml || '<tr><td colspan="8" class="text-center">Sin líneas registradas.</td></tr>'}</tbody>
    </table>

    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; break-inside:avoid;">
      <div style="flex:1; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px; font-size:10px;">
        <strong style="display:block; margin-bottom:4px; color:#0F172A;">Estado del Anticipo y Garantías</strong>
        <div>Anticipo Pactado (${Number(project?.advance_pct || 0)}%): <strong>${money(advTotal)}</strong></div>
        <div>Amortizado Acumulado: <strong>${money(advAmort)}</strong></div>
        <div>Saldo Anticipo por Amortizar: <strong>${money(advPending)}</strong></div>
        <div style="margin-top:4px;">Retegarantía Pactada: <strong>${Number(project?.retention_pct || 0)}%</strong></div>
      </div>

      <div class="summary-box" style="margin-left:0;">
        <div class="summary-row"><span>A. Costo Directo del Corte</span><strong>${money(gross)}</strong></div>
        ${isAiu ? `
          <div class="summary-row"><span>B. Administración (${project?.pct_admin || 0}%)</span><span>${money(act?.admin_amount || 0)}</span></div>
          <div class="summary-row"><span>C. Imprevistos (${project?.pct_imprevistos || 0}%)</span><span>${money(act?.imprevistos_amount || 0)}</span></div>
          <div class="summary-row"><span>D. Utilidad (${project?.pct_utilidad || 0}%)</span><span>${money(act?.utilidad_amount || 0)}</span></div>
        ` : ''}
        <div class="summary-row"><span>Subtotal Acta</span><strong>${money(subtotal)}</strong></div>
        <div class="summary-row"><span>IVA 19% ${isAiu ? '(s/ Utilidad)' : ''}</span><span>${money(act?.iva_amount || 0)}</span></div>
        <div class="summary-row"><span>Valor Bruto Factura</span><strong>${money(totalBruto)}</strong></div>
        <div class="summary-row"><span>(-) Amortización Anticipo</span><span>-${money(act?.advance_amortization || 0)}</span></div>
        <div class="summary-row"><span>(-) Retegarantía (${project?.retention_pct || 0}%)</span><span>-${money(act?.retention_amount || 0)}</span></div>
        <div class="summary-row"><span>(-) ReteFuente (${project?.retefuente_pct || 2}%)</span><span>-${money(act?.retefuente_amount || 0)}</span></div>
        <div class="summary-row total"><span>NETO A PAGAR</span><span>${money(act?.net_payable || 0)}</span></div>
      </div>
    </div>

    <div class="note-legal">
      Para constancia y trámite de pago conforme a la legislación colombiana (Ley 789/2002 - aportes PILA y Art. 462-1 E.T. para contratos AIU), firman las partes:
    </div>
    <div class="signatures">
      <div class="sig-box"><strong>Contratista / Representante Legal</strong>C.C. / NIT: ______________________</div>
      <div class="sig-box"><strong>Interventor / Supervisor de Obra</strong>Matrícula Prof.: ___________________</div>
    </div>
  `;
  openPrintDocument(`Acta_${act?.code}`, `Acta de Avance de Obra N° ${act?.act_number || ''}`, act?.code || '-', act?.date || '-', body, comp);
}
