const S=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),q=t=>typeof formatCOP=="function"?formatCOP(t||0):"$"+Number(t||0).toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:0});async function st(){const t=window.API,e=(a,i="")=>t!=null&&t.getSetting?t.getSetting(a).catch(()=>i):Promise.resolve(i),[o,s,d,c,b]=await Promise.all([e("company_name","GRAVY S.A.S."),e("company_nit",""),e("company_address",""),e("company_phone",""),e("company_logo","")]);return{name:o,nit:s,address:d,phone:c,logo:b}}function ot(t,e,o,s,d,c){const b=window.open("","_blank","width=980,height=780");if(!b){alert("Por favor permite las ventanas emergentes (pop-ups) para generar el PDF.");return}const a=c.logo?`<img src="data:image/png;base64,${c.logo}" alt="Logo" style="max-height:54px;max-width:140px;object-fit:contain;" />`:'<div style="width:46px;height:46px;border-radius:10px;background:#4F46E5;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;">G</div>';b.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<title>${S(t)}</title>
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
        ${a}
        <div>
          <p class="comp-name">${S(c.name)}</p>
          ${c.nit?`<p class="comp-sub">NIT: ${S(c.nit)}</p>`:""}
          ${c.address||c.phone?`<p class="comp-sub">${S(c.address)} ${c.phone?"· Tel: "+S(c.phone):""}</p>`:""}
        </div>
      </div>
      <div class="doc-box">
        <p class="doc-title">${S(e)}</p>
        <p class="doc-meta"><strong>N°:</strong> ${S(o)}</p>
        <p class="doc-meta"><strong>Fecha:</strong> ${S(s)}</p>
      </div>
    </div>
    ${d}
  </div>
</body>
</html>`),b.document.close()}async function At(t,e){var n,x,v,w;const o=await st(),s=(e==null?void 0:e.chapters)||[],d=(e==null?void 0:e.items)||[],c=Number(((n=e==null?void 0:e.summary)==null?void 0:n.total_budget)||0),b=Number(((x=e==null?void 0:e.summary)==null?void 0:x.total_executed)||0),a=(t==null?void 0:t.contract_type)==="AIU",i=Number((t==null?void 0:t.pct_admin)||0),u=Number((t==null?void 0:t.pct_imprevistos)||0),r=Number((t==null?void 0:t.pct_utilidad)||0),m=a?c*i/100:0,p=a?c*u/100:0,f=a?c*r/100:0,_=a?f*.19:c*.19,L=c+m+p+f+_,h=s.map(A=>{const N=d.filter($=>$.chapter_id===A.id),E=N.reduce(($,T)=>$+Number(T.budget_total||0),0);return`
      <tr class="tr-chap">
        <td>${S(A.code)}</td>
        <td colspan="4">${S(A.name)}</td>
        <td class="text-right">${q(E)}</td>
        <td class="text-right" colspan="2"></td>
      </tr>
      ${N.map($=>`
        <tr>
          <td style="padding-left:14px;">${S($.code)}</td>
          <td>${S($.description)}</td>
          <td class="text-center">${S($.unit)}</td>
          <td class="text-right">${Number($.budget_qty||0).toLocaleString("es-CO")}</td>
          <td class="text-right">${q($.unit_price||0)}</td>
          <td class="text-right"><strong>${q($.budget_total||0)}</strong></td>
          <td class="text-right">${q($.executed||0)}</td>
          <td class="text-center">${$.pct_used||0}%</td>
        </tr>
      `).join("")}
    `}).join(""),P=`
    <div class="meta-grid">
      <div class="meta-row"><strong>Obra:</strong> ${S(t==null?void 0:t.code)} — ${S(t==null?void 0:t.name)}</div>
      <div class="meta-row"><strong>Cliente:</strong> ${S(((w=(v=t==null?void 0:t.expand)==null?void 0:v.client_id)==null?void 0:w.name)||"-")}</div>
      <div class="meta-row"><strong>Modalidad:</strong> ${S((t==null?void 0:t.contract_type)||"AIU")}</div>
      <div class="meta-row"><strong>Ejecutado Acumulado:</strong> ${q(b)}</div>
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
      <tbody>${h||'<tr><td colspan="8" class="text-center">Sin ítems registrados.</td></tr>'}</tbody>
    </table>
    <div class="summary-box">
      <div class="summary-row"><span>Total Costo Directo</span><strong>${q(c)}</strong></div>
      ${a?`
        <div class="summary-row"><span>Administración (${i}%)</span><span>${q(m)}</span></div>
        <div class="summary-row"><span>Imprevistos (${u}%)</span><span>${q(p)}</span></div>
        <div class="summary-row"><span>Utilidad (${r}%)</span><span>${q(f)}</span></div>
        <div class="summary-row"><span>IVA 19% sobre Utilidad (Art. 462-1 ET)</span><span>${q(_)}</span></div>
      `:`
        <div class="summary-row"><span>IVA General (19%)</span><span>${q(_)}</span></div>
      `}
      <div class="summary-row total"><span>PRESUPUESTO TOTAL</span><span>${q(L)}</span></div>
    </div>
    <div class="signatures cols-3">
      <div class="sig-box"><strong>Elaboró</strong>Ing. / Arq. Presupuestador</div>
      <div class="sig-box"><strong>Revisó</strong>Director de Obra</div>
      <div class="sig-box"><strong>Aprobó</strong>Gerencia / Contratante</div>
    </div>
  `;ot(`Presupuesto_${t==null?void 0:t.code}`,"Presupuesto General de Obra (APU)",(t==null?void 0:t.code)||"-",new Date().toISOString().slice(0,10),P,o)}async function qt(t,e,o){var b,a;const s=await st(),d=o.map((i,u)=>{var r,m,p;return`
    <tr>
      <td class="text-center">${u+1}</td>
      <td>${S(((m=(r=i.expand)==null?void 0:r.product_id)==null?void 0:m.name)||i.product_id)}</td>
      <td>${S((p=i.expand)!=null&&p.apu_item_id?`${i.expand.apu_item_id.code} - ${i.expand.apu_item_id.description}`:"General Obra")}</td>
      <td class="text-right">${Number(i.qty||0).toLocaleString("es-CO")}</td>
      <td class="text-right">${q(i.unit_cost||0)}</td>
      <td class="text-right"><strong>${q(i.line_total||0)}</strong></td>
    </tr>
  `}).join(""),c=`
    <div class="meta-grid">
      <div class="meta-row"><strong>Obra:</strong> ${S(t==null?void 0:t.code)} — ${S(t==null?void 0:t.name)}</div>
      <div class="meta-row"><strong>Bodega de Obra:</strong> ${S(((a=(b=e==null?void 0:e.expand)==null?void 0:b.warehouse_id)==null?void 0:a.name)||"-")}</div>
      <div class="meta-row"><strong>Solicitante:</strong> ${S((e==null?void 0:e.requested_by)||"-")}</div>
      <div class="meta-row"><strong>Estado:</strong> ${(e==null?void 0:e.status)==="approved"?"APROBADA / CONTABILIZADA":"BORRADOR"}</div>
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
      <tbody>${d||'<tr><td colspan="6" class="text-center">Sin líneas.</td></tr>'}</tbody>
    </table>
    <div class="summary-box">
      <div class="summary-row total"><span>COSTO TOTAL DESPACHO</span><span>${q((e==null?void 0:e.total_cost)||0)}</span></div>
    </div>
    <div class="signatures cols-3">
      <div class="sig-box"><strong>Solicita</strong>${S((e==null?void 0:e.requested_by)||"Residente de Obra")}</div>
      <div class="sig-box"><strong>Despacha</strong>Almacenista de Obra</div>
      <div class="sig-box"><strong>Recibe Conforme</strong>Encargado / Maestro</div>
    </div>
  `;ot(`Requisicion_${e==null?void 0:e.number}`,"Requisición / Salida de Almacén de Obra",(e==null?void 0:e.number)||"-",(e==null?void 0:e.date)||"-",c,s)}async function Et(t,e,o){var _,L;const s=await st(),d=(t==null?void 0:t.contract_type)==="AIU",c=Number((e==null?void 0:e.gross_amount)||0),b=Number((e==null?void 0:e.admin_amount)||0)+Number((e==null?void 0:e.imprevistos_amount)||0)+Number((e==null?void 0:e.utilidad_amount)||0),a=c+b,i=a+Number((e==null?void 0:e.iva_amount)||0),u=Number((t==null?void 0:t.advance_total)||0),r=Number((t==null?void 0:t.advance_amortized)||0),m=Math.max(0,u-r),p=o.map(h=>{var v,w,A,N,E,$;const P=Number(h.prev_qty||0),n=Number(h.current_qty||0),x=P+n;return`
      <tr>
        <td>${S(((w=(v=h.expand)==null?void 0:v.apu_item_id)==null?void 0:w.code)||"-")}</td>
        <td>${S(((N=(A=h.expand)==null?void 0:A.apu_item_id)==null?void 0:N.description)||"-")}</td>
        <td class="text-center">${S((($=(E=h.expand)==null?void 0:E.apu_item_id)==null?void 0:$.unit)||"UND")}</td>
        <td class="text-right">${P.toLocaleString("es-CO")}</td>
        <td class="text-right"><strong>${n.toLocaleString("es-CO")}</strong></td>
        <td class="text-right">${x.toLocaleString("es-CO")}</td>
        <td class="text-right">${q(h.unit_price||0)}</td>
        <td class="text-right"><strong>${q(h.line_total||n*(h.unit_price||0))}</strong></td>
      </tr>
    `}).join(""),f=`
    <div class="meta-grid">
      <div class="meta-row"><strong>Contrato / Obra:</strong> ${S(t==null?void 0:t.code)} — ${S(t==null?void 0:t.name)}</div>
      <div class="meta-row"><strong>Contratante:</strong> ${S(((L=(_=t==null?void 0:t.expand)==null?void 0:_.client_id)==null?void 0:L.name)||"-")}</div>
      <div class="meta-row"><strong>Modalidad:</strong> ${S((t==null?void 0:t.contract_type)||"AIU")} ${d?`(A:${t==null?void 0:t.pct_admin}% I:${t==null?void 0:t.pct_imprevistos}% U:${t==null?void 0:t.pct_utilidad}%)`:""}</div>
      <div class="meta-row"><strong>Valor Contrato:</strong> ${q((t==null?void 0:t.contract_value)||0)}</div>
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
      <tbody>${p||'<tr><td colspan="8" class="text-center">Sin líneas registradas.</td></tr>'}</tbody>
    </table>

    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; break-inside:avoid;">
      <div style="flex:1; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px; font-size:10px;">
        <strong style="display:block; margin-bottom:4px; color:#0F172A;">Estado del Anticipo y Garantías</strong>
        <div>Anticipo Pactado (${Number((t==null?void 0:t.advance_pct)||0)}%): <strong>${q(u)}</strong></div>
        <div>Amortizado Acumulado: <strong>${q(r)}</strong></div>
        <div>Saldo Anticipo por Amortizar: <strong>${q(m)}</strong></div>
        <div style="margin-top:4px;">Retegarantía Pactada: <strong>${Number((t==null?void 0:t.retention_pct)||0)}%</strong></div>
      </div>

      <div class="summary-box" style="margin-left:0;">
        <div class="summary-row"><span>A. Costo Directo del Corte</span><strong>${q(c)}</strong></div>
        ${d?`
          <div class="summary-row"><span>B. Administración (${(t==null?void 0:t.pct_admin)||0}%)</span><span>${q((e==null?void 0:e.admin_amount)||0)}</span></div>
          <div class="summary-row"><span>C. Imprevistos (${(t==null?void 0:t.pct_imprevistos)||0}%)</span><span>${q((e==null?void 0:e.imprevistos_amount)||0)}</span></div>
          <div class="summary-row"><span>D. Utilidad (${(t==null?void 0:t.pct_utilidad)||0}%)</span><span>${q((e==null?void 0:e.utilidad_amount)||0)}</span></div>
        `:""}
        <div class="summary-row"><span>Subtotal Acta</span><strong>${q(a)}</strong></div>
        <div class="summary-row"><span>IVA 19% ${d?"(s/ Utilidad)":""}</span><span>${q((e==null?void 0:e.iva_amount)||0)}</span></div>
        <div class="summary-row"><span>Valor Bruto Factura</span><strong>${q(i)}</strong></div>
        <div class="summary-row"><span>(-) Amortización Anticipo</span><span>-${q((e==null?void 0:e.advance_amortization)||0)}</span></div>
        <div class="summary-row"><span>(-) Retegarantía (${(t==null?void 0:t.retention_pct)||0}%)</span><span>-${q((e==null?void 0:e.retention_amount)||0)}</span></div>
        <div class="summary-row"><span>(-) ReteFuente (${(t==null?void 0:t.retefuente_pct)||2}%)</span><span>-${q((e==null?void 0:e.retefuente_amount)||0)}</span></div>
        <div class="summary-row total"><span>NETO A PAGAR</span><span>${q((e==null?void 0:e.net_payable)||0)}</span></div>
      </div>
    </div>

    <div class="note-legal">
      Para constancia y trámite de pago conforme a la legislación colombiana (Ley 789/2002 - aportes PILA y Art. 462-1 E.T. para contratos AIU), firman las partes:
    </div>
    <div class="signatures">
      <div class="sig-box"><strong>Contratista / Representante Legal</strong>C.C. / NIT: ______________________</div>
      <div class="sig-box"><strong>Interventor / Supervisor de Obra</strong>Matrícula Prof.: ___________________</div>
    </div>
  `;ot(`Acta_${e==null?void 0:e.code}`,`Acta de Avance de Obra N° ${(e==null?void 0:e.act_number)||""}`,(e==null?void 0:e.code)||"-",(e==null?void 0:e.date)||"-",f,s)}const R=(t,e,o,s)=>{const d=window.gravyInfoTip;return typeof d=="function"?d({title:t,whatIs:e,purpose:o,howItWorks:s}):""},l=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),O=t=>String(t||"").replace(/[^a-zA-Z0-9_-]/g,""),C=t=>typeof formatCOP=="function"?formatCOP(t||0):"$"+Number(t||0).toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:0});let k="",z=[],ht=[],yt=[],J=[],_t=[],Y=[];async function dt(){const[t,e,o,s,d,c]=await Promise.all([pb.collection("const_projects").getFullList({sort:"code",expand:"client_id,cost_center_id,warehouse_id"}).catch(()=>[]),pb.collection("third_parties").getFullList({sort:"name",filter:"active = true"}).catch(()=>[]),pb.collection("cost_centers").getFullList({sort:"code"}).catch(()=>[]),pb.collection("warehouses").getFullList({sort:"name"}).catch(()=>[]),pb.collection("accounts").getFullList({sort:"code"}).catch(()=>[]),pb.collection("products").getFullList({sort:"name",filter:"active = true"}).catch(()=>[])]);z=t,ht=e,yt=o,J=s,_t=d,Y=c,!k&&z.length>0&&(k=z[0].id)}function rt(){return`
    <div class="flex items-center gap-2">
      <label class="text-xs font-semibold text-slate-600">Obra:</label>
      <select data-const-project-select class="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white min-w-[220px]">
        ${z.map(e=>`<option value="${l(e.id)}" ${e.id===k?"selected":""}>${l(e.code)} — ${l(e.name)}</option>`).join("")||'<option value="">Sin obras creadas</option>'}
      </select>
    </div>
  `}function Q(t,e){var o;(o=t.querySelector("[data-const-project-select]"))==null||o.addEventListener("change",s=>{k=s.target.value,e()})}async function lt(t){var o;const e=z.map(s=>{var r,m,p,f,_,L;const d=Number(s.advance_total||0),c=Number(s.advance_amortized||0),b=Math.max(0,d-c),a=((m=(r=s.expand)==null?void 0:r.client_id)==null?void 0:m.name)||"Cliente",i=((f=(p=s.expand)==null?void 0:p.cost_center_id)==null?void 0:f.name)||"Sin Centro Costos",u=((L=(_=s.expand)==null?void 0:_.warehouse_id)==null?void 0:L.name)||"Sin Bodega";return`
      <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
        <div class="flex items-start justify-between gap-2 mb-2">
          <div>
            <span class="text-[11px] font-mono text-indigo-600 font-semibold">${l(s.code)}</span>
            <h3 class="text-sm font-bold text-slate-800">${l(s.name)}</h3>
            <p class="text-xs text-slate-500">${l(a)}</p>
          </div>
          <div class="flex items-center gap-1">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${s.contract_type==="AIU"?"bg-amber-50 text-amber-700 border border-amber-200":"bg-sky-50 text-sky-700 border border-sky-200"}">${l(s.contract_type)}</span>
            <button type="button" data-edit-proj="${l(s.id)}" title="Editar obra y porcentajes AIU" class="p-1 text-slate-400 hover:text-indigo-600 rounded">
              <i class="fas fa-pen-to-square"></i>
            </button>
            <button type="button" data-del-proj="${l(s.id)}" title="Eliminar obra" class="p-1 text-slate-400 hover:text-rose-600 rounded">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
        ${s.contract_type==="AIU"?`
          <div class="text-[11px] bg-amber-50/70 border border-amber-200/70 text-amber-900 rounded-lg px-2.5 py-1.5 mb-2 flex items-center justify-between">
            <span><strong>AIU:</strong> A ${Number(s.pct_admin||0)}% · I ${Number(s.pct_imprevistos||0)}% · U ${Number(s.pct_utilidad||0)}%</span>
            <span class="font-bold">${(Number(s.pct_admin||0)+Number(s.pct_imprevistos||0)+Number(s.pct_utilidad||0)).toFixed(1)}%</span>
          </div>
        `:""}
        <div class="grid grid-cols-2 gap-2 text-xs my-3 bg-slate-50 p-2.5 rounded-lg">
          <div>
            <span class="text-slate-400 block text-[10px]">Valor Contrato</span>
            <span class="font-bold text-slate-700">${C(s.contract_value||0)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">Anticipo x Amortizar</span>
            <span class="font-bold text-slate-700">${C(b)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">Centro Costos</span>
            <span class="font-medium text-slate-600 truncate block">${l(i)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">Bodega Obra</span>
            <span class="font-medium text-slate-600 truncate block">${l(u)}</span>
          </div>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-slate-100">
          <span class="text-[11px] text-slate-500">Retegarantía: <strong>${Number(s.retention_pct||0)}%</strong></span>
          <button type="button" data-open-proj-budget="${l(s.id)}" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">
            Presupuesto APU <i class="fas fa-arrow-right ml-1"></i>
          </button>
        </div>
      </div>
    `}).join("");t.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-helmet-safety text-amber-600 mr-2"></i>Obras y Contratos</h2>
        ${R("Obras y Contratos","Registro maestro de cada proyecto de construcción.","Centraliza modalidad (AIU o Todo Costo), bodega de obra y centro de costos.","Vincule un cliente, un centro de costos y una bodega para consolidar ingresos y costos.")}
      </div>
      <button type="button" data-new-const-project class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm">
        <i class="fas fa-plus mr-1"></i> Nueva Obra
      </button>
    </div>
    ${e?`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">${e}</div>`:'<div class="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center text-slate-500 text-xs">No hay obras registradas. Haz clic en <strong>Nueva Obra</strong> para iniciar.</div>'}
  `,(o=t.querySelector("[data-new-const-project]"))==null||o.addEventListener("click",()=>vt(t)),t.querySelectorAll("[data-edit-proj]").forEach(s=>{s.addEventListener("click",()=>{const d=z.find(c=>c.id===s.dataset.editProj);d&&vt(t,d)})}),t.querySelectorAll("[data-del-proj]").forEach(s=>{s.addEventListener("click",async()=>{const d=s.dataset.delProj,c=z.find(b=>b.id===d);try{const[b,a,i]=await Promise.all([pb.collection("const_chapters").getList(1,1,{filter:`project_id = "${O(d)}"`}),pb.collection("const_requisitions").getList(1,1,{filter:`project_id = "${O(d)}"`}),pb.collection("const_progress_acts").getList(1,1,{filter:`project_id = "${O(d)}"`})]);if((b.totalItems||0)>0||(a.totalItems||0)>0||(i.totalItems||0)>0){showToast("No puedes eliminar una obra con capítulos, requisiciones o actas asociadas. Cámbiala a estado Cerrada o Suspendida.","error");return}if(!confirm(`¿Eliminar la obra "${(c==null?void 0:c.code)||""} — ${(c==null?void 0:c.name)||""}"?`))return;await pb.collection("const_projects").delete(d),k===d&&(k=""),showToast("Obra eliminada correctamente","success"),await dt(),await lt(t)}catch(b){showToast((b==null?void 0:b.message)||"Error eliminando obra","error")}})}),t.querySelectorAll("[data-open-proj-budget]").forEach(s=>{s.addEventListener("click",()=>{k=s.dataset.openProjBudget,typeof window.navigate=="function"?window.navigate("const-presupuesto"):V(t)})})}async function V(t){var a,i,u;const e=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-calculator text-indigo-600 mr-2"></i>Presupuesto APU y Control</h2>
        ${R("Presupuesto y APU","Estructura de capítulos e ítems con Análisis de Precios Unitarios.","Controla el costo estimado frente a lo comprometido y ejecutado en obra.","Cree capítulos, agregue ítems con cantidad y precio unitario, y monitoree el semáforo de desviación.")}
      </div>
      ${rt()}
    </div>
  `;if(!k){t.innerHTML=e+'<div class="p-6 bg-white rounded-xl border text-xs text-slate-500">Crea primero una obra en la sección <strong>Obras</strong>.</div>',Q(t,()=>V(t));return}let o=null;try{o=await pb.send(`/api/const/projects/${k}/budget-vs-actual`,{method:"GET"})}catch(r){showToast("Error cargando presupuesto: "+((r==null?void 0:r.message)||r),"error")}const s=(o==null?void 0:o.summary)||{total_budget:0,total_committed:0,total_executed:0,variance:0},d=(o==null?void 0:o.chapters)||[],c=(o==null?void 0:o.items)||[];let b="";d.length>0&&(b=d.map(r=>{const m=c.filter(h=>h.chapter_id===r.id),p=m.reduce((h,P)=>h+Number(P.budget_total||0),0),f=m.reduce((h,P)=>h+Number(P.executed||0),0),_=`
        <tr class="bg-slate-100/90 border-b border-slate-200 text-xs">
          <td class="py-2 px-3 font-mono font-bold text-indigo-700">${l(r.code)}</td>
          <td colspan="3" class="py-2 px-3 font-bold text-slate-800"><i class="fas fa-folder-open text-amber-500 mr-1.5"></i>${l(r.name)}</td>
          <td class="py-2 px-3 text-right font-bold text-slate-800">${C(p)}</td>
          <td class="py-2 px-3"></td>
          <td class="py-2 px-3 text-right font-bold text-indigo-700">${C(f)}</td>
          <td class="py-2 px-3"></td>
          <td class="py-2 px-3 text-center">
            <div class="inline-flex items-center gap-1">
              <button type="button" data-add-item-chapter="${l(r.id)}" title="Agregar ítem" class="px-2 py-0.5 bg-white border border-indigo-200 hover:bg-indigo-50 text-indigo-700 rounded text-[11px] font-semibold">
                <i class="fas fa-plus mr-0.5"></i> Ítem
              </button>
              <button type="button" data-edit-chapter="${l(r.id)}" title="Editar capítulo" class="p-1 text-slate-500 hover:text-indigo-600 rounded">
                <i class="fas fa-pen-to-square"></i>
              </button>
              <button type="button" data-del-chapter="${l(r.id)}" title="Eliminar capítulo" class="p-1 text-slate-500 hover:text-rose-600 rounded">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      `,L=m.length>0?m.map(h=>{const P=h.status_flag==="OVER_BUDGET"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">Sobrecosto</span>':h.status_flag==="WARNING"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Alerta ≥85%</span>':'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Normal</span>';return`
              <tr class="border-b border-slate-100 hover:bg-slate-50 text-xs">
                <td class="py-2 px-3 pl-6 font-mono text-slate-600">${l(h.code)}</td>
                <td class="py-2 px-3 font-medium text-slate-800">${l(h.description)}</td>
                <td class="py-2 px-3 text-center text-slate-500">${l(h.unit)}</td>
                <td class="py-2 px-3 text-right">${Number(h.budget_qty||0)}</td>
                <td class="py-2 px-3 text-right font-semibold">${C(h.budget_total)}</td>
                <td class="py-2 px-3 text-right text-amber-700">${C(h.committed)}</td>
                <td class="py-2 px-3 text-right text-indigo-700 font-semibold">${C(h.executed)}</td>
                <td class="py-2 px-3 text-center">${h.pct_used}%</td>
                <td class="py-2 px-3 text-center">
                  <div class="inline-flex items-center gap-1.5">
                    ${P}
                    <button type="button" data-edit-apu="${l(h.id)}" title="Editar ítem" class="p-1 text-slate-400 hover:text-indigo-600 rounded">
                      <i class="fas fa-pen-to-square"></i>
                    </button>
                    <button type="button" data-del-apu="${l(h.id)}" title="Eliminar ítem" class="p-1 text-slate-400 hover:text-rose-600 rounded">
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            `}).join(""):'<tr><td colspan="9" class="py-2 px-6 text-[11px] text-slate-400 italic border-b border-slate-100">Sin ítems APU en este capítulo todavía.</td></tr>';return _+L}).join("")),t.innerHTML=e+`
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Presupuestado ${R("Presupuestado","Valor total estimado según el APU.","Sirve de línea base para medir desviaciones.","Suma Cantidad x Precio Unitario de todos los ítems.")}</span>
        <div class="text-base font-bold text-slate-800 mt-1">${C(s.total_budget)}</div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Comprometido ${R("Comprometido","Órdenes de compra abiertas de la obra.","Anticipa salidas de dinero antes de recibir factura.","Lee órdenes de compra vinculadas a esta obra.")}</span>
        <div class="text-base font-bold text-amber-600 mt-1">${C(s.total_committed)}</div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Ejecutado Real ${R("Ejecutado Real","Costo real consumido en obra.","Incluye requisiciones de almacén, compras directas y nómina del centro de costos.","Consolida salidas de bodega + facturas + asientos contables clase 7/5.")}</span>
        <div class="text-base font-bold text-indigo-600 mt-1">${C(s.total_executed)}</div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Disponible</span>
        <div class="text-base font-bold ${s.variance<0?"text-rose-600":"text-emerald-600"} mt-1">${C(s.variance)}</div>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <h3 class="text-sm font-bold text-slate-800">Capítulos e Ítems APU (${d.length} capítulos)</h3>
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
          ${b||'<tr><td colspan="9" class="py-6 text-center text-xs text-slate-400">Sin ítems APU registrados en esta obra.</td></tr>'}
        </tbody>
      </table>
    </div>
  `,Q(t,()=>V(t)),(a=t.querySelector("[data-print-budget]"))==null||a.addEventListener("click",()=>{const r=z.find(m=>m.id===k);At(r,o)}),(i=t.querySelector("[data-new-chapter]"))==null||i.addEventListener("click",()=>at(t,void 0,d)),(u=t.querySelector("[data-new-apu-item]"))==null||u.addEventListener("click",()=>tt(t,d,void 0,void 0,c)),t.querySelectorAll("[data-add-item-chapter]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.addItemChapter;tt(t,d,m,void 0,c)})}),t.querySelectorAll("[data-edit-chapter]").forEach(r=>{r.addEventListener("click",()=>{const m=d.find(p=>p.id===r.dataset.editChapter);m&&at(t,m,d)})}),t.querySelectorAll("[data-del-chapter]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.delChapter,p=d.find(_=>_.id===m),f=c.filter(_=>_.chapter_id===m);if(f.some(_=>Number(_.executed_qty||0)>0||Number(_.executed||0)>0)){showToast("No puedes eliminar un capítulo con ítems ya ejecutados o facturados.","error");return}if(confirm(`¿Eliminar el capítulo "${(p==null?void 0:p.name)||""}"${f.length?` y sus ${f.length} ítems`:""}?`))try{await pb.collection("const_chapters").delete(m),showToast("Capítulo eliminado","success"),await V(t)}catch(_){showToast((_==null?void 0:_.message)||"Error eliminando capítulo","error")}})}),t.querySelectorAll("[data-edit-apu]").forEach(r=>{r.addEventListener("click",()=>{const m=c.find(p=>p.id===r.dataset.editApu);m&&tt(t,d,m.chapter_id,m,c)})}),t.querySelectorAll("[data-del-apu]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.delApu,p=c.find(f=>f.id===m);if(p&&(Number(p.executed_qty||0)>0||Number(p.executed||0)>0)){showToast("No puedes eliminar un ítem APU que ya tiene ejecución o facturación.","error");return}if(confirm(`¿Eliminar el ítem APU "${(p==null?void 0:p.description)||""}"?`))try{await pb.collection("const_apu_items").delete(m),showToast("Ítem APU eliminado","success"),await V(t)}catch(f){showToast((f==null?void 0:f.message)||"Error eliminando ítem APU","error")}})})}const nt="const_req_numbering_v1",it="const_act_numbering_v1";async function ct(t,e){const o={prefix:e,next_number:1,padding:4};try{const s=await pb.collection("settings").getFirstListItem(`key = "${t}"`),d=JSON.parse(s.value||"{}");return{recordId:s.id,cfg:{prefix:typeof d.prefix=="string"?d.prefix:e,next_number:Math.max(1,Number(d.next_number||1)),padding:Math.max(1,Math.min(8,Number(d.padding||4)))}}}catch{return{recordId:null,cfg:o}}}async function pt(t,e,o){const s={key:t,value:JSON.stringify(e)};if(o)await pb.collection("settings").update(o,s);else{const d=await ct(t,e.prefix);d.recordId?await pb.collection("settings").update(d.recordId,s):await pb.collection("settings").create(s)}}function et(t,e,o){return`${t}${String(Math.max(1,e)).padStart(o,"0")}`}async function wt(t,e,o,s){const{recordId:d,cfg:c}=await ct(t,e),b=await pb.collection(o).getFullList({fields:`id,${s}`}).catch(()=>[]);let a=0;const i=c.prefix||"";for(const r of b){const m=String(r[s]||"").trim();if(i&&m.startsWith(i)){const p=m.slice(i.length);/^\d+$/.test(p)&&(a=Math.max(a,Number(p)))}else!i&&/^\d+$/.test(m)&&(a=Math.max(a,Number(m)))}const u=Math.max(c.next_number,a+1);return{suggestion:et(i,u,c.padding),nextSeq:u,cfg:c,recordId:d}}const St=(t,e)=>pt(nt,t,e),Ct=()=>wt(nt,"RQ-","const_requisitions","number"),Nt=()=>wt(it,"ACT-","const_progress_acts","code");function $t(t,e,o,s){ct(e,o).then(({recordId:d,cfg:c})=>{Z(t,`
      <div class="grid grid-cols-3 gap-3 text-xs">
        <div>
          <label class="font-semibold block mb-1">Prefijo</label>
          <input id="rn-prefix" class="w-full border rounded-lg px-2.5 py-1.5" value="${l(c.prefix)}" placeholder="${l(o)}">
        </div>
        <div>
          <label class="font-semibold block mb-1">Próximo N°</label>
          <input id="rn-next" type="number" min="1" class="w-full border rounded-lg px-2.5 py-1.5" value="${c.next_number}">
        </div>
        <div>
          <label class="font-semibold block mb-1">Dígitos</label>
          <input id="rn-pad" type="number" min="1" max="8" class="w-full border rounded-lg px-2.5 py-1.5" value="${c.padding}">
        </div>
        <div class="col-span-3 bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-600">
          Vista previa: <strong id="rn-preview" class="font-mono text-indigo-700">${l(et(c.prefix,c.next_number,c.padding))}</strong>
        </div>
      </div>
    `,async b=>{const a=b.querySelector("#rn-prefix").value.trim(),i=Math.max(1,Math.floor(Number(b.querySelector("#rn-next").value||1))),u=Math.max(1,Math.min(8,Math.floor(Number(b.querySelector("#rn-pad").value||4))));await pt(e,{prefix:a,next_number:i,padding:u},d),showToast("Numeración actualizada","success"),await s()}),setTimeout(()=>{const b=document.getElementById("rn-prefix"),a=document.getElementById("rn-next"),i=document.getElementById("rn-pad"),u=document.getElementById("rn-preview"),r=()=>{u&&b&&a&&i&&(u.textContent=et(b.value.trim(),Number(a.value||1),Number(i.value||4)))};b==null||b.addEventListener("input",r),a==null||a.addEventListener("input",r),i==null||i.addEventListener("input",r)},30)})}function mt(t){$t("Configurar Numeración de Requisiciones",nt,"RQ-",()=>G(t))}function xt(t){$t("Configurar Numeración de Actas",it,"ACT-",()=>D(t))}async function G(t){var d,c,b;const e=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-boxes-packing text-emerald-600 mr-2"></i>Requisiciones y Almacén de Obra</h2>
        ${R("Aprobar Salida","Despacho físico de materiales desde la bodega de obra.","Descuenta el stock de la bodega de obra y traslada el costo al proyecto.","Crea una SALIDA en Inventarios y genera el asiento Débito Costo (71xx) vs Crédito Inventario (14xx).")}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        ${rt()}
        <button type="button" data-config-req-num title="Configurar numeración secuencial" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg">
          <i class="fas fa-hashtag mr-1"></i> Numeración
        </button>
        ${k?'<button type="button" data-new-req class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg"><i class="fas fa-plus mr-1"></i> Nueva Requisición</button>':""}
      </div>
    </div>
  `;if(!k){t.innerHTML=e+'<div class="p-6 bg-white rounded-xl border text-xs text-slate-500">Crea primero una obra en la sección <strong>Obras</strong>.</div>',Q(t,()=>G(t)),(d=t.querySelector("[data-config-req-num]"))==null||d.addEventListener("click",()=>mt(t));return}const o=await pb.collection("const_requisitions").getFullList({filter:`project_id = "${O(k)}"`,sort:"-date,-created",expand:"warehouse_id"}).catch(()=>[]),s=o.map(a=>{var u,r;const i=a.status==="approved"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Aprobada</span>':a.status==="voided"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">Anulada</span>':'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Borrador</span>';return`
      <tr class="border-b border-slate-100 text-xs hover:bg-slate-50">
        <td class="py-2.5 px-3 font-mono font-semibold">${l(a.number)}</td>
        <td class="py-2.5 px-3">${l(a.date)}</td>
        <td class="py-2.5 px-3">${l(((r=(u=a.expand)==null?void 0:u.warehouse_id)==null?void 0:r.name)||"-")}</td>
        <td class="py-2.5 px-3">${l(a.requested_by||"-")}</td>
        <td class="py-2.5 px-3 text-right font-semibold">${C(a.total_cost||0)}</td>
        <td class="py-2.5 px-3 text-center">${i}</td>
        <td class="py-2.5 px-3 text-right">
          <div class="inline-flex items-center gap-1">
            <button type="button" data-print-req="${l(a.id)}" title="Imprimir / Exportar PDF" class="p-1.5 text-slate-500 hover:text-rose-600 rounded">
              <i class="fas fa-file-pdf"></i>
            </button>
            <button type="button" data-view-req="${l(a.id)}" title="Ver detalle" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
              <i class="fas fa-eye"></i>
            </button>
            ${a.status==="draft"?`
              <button type="button" data-edit-req="${l(a.id)}" title="Editar borrador" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
                <i class="fas fa-pen-to-square"></i>
              </button>
              <button type="button" data-del-req="${l(a.id)}" title="Eliminar borrador" class="p-1.5 text-slate-500 hover:text-rose-600 rounded">
                <i class="fas fa-trash"></i>
              </button>
              <button type="button" data-approve-req="${l(a.id)}" class="ml-1 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[11px] font-semibold">Aprobar Salida</button>
            `:'<span class="text-[11px] text-slate-400 ml-1">Contabilizada</span>'}
          </div>
        </td>
      </tr>
    `}).join("");t.innerHTML=e+`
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
          ${s||'<tr><td colspan="7" class="py-6 text-center text-xs text-slate-400">Sin requisiciones registradas para esta obra.</td></tr>'}
        </tbody>
      </table>
    </div>
  `,Q(t,()=>G(t)),(c=t.querySelector("[data-config-req-num]"))==null||c.addEventListener("click",()=>mt(t)),(b=t.querySelector("[data-new-req]"))==null||b.addEventListener("click",()=>ft(t)),t.querySelectorAll("[data-print-req]").forEach(a=>{a.addEventListener("click",async()=>{const i=a.dataset.printReq,u=o.find(p=>p.id===i),r=z.find(p=>p.id===k),m=await pb.collection("const_requisition_lines").getFullList({filter:`requisition_id = "${O(i)}"`,expand:"product_id,apu_item_id"}).catch(()=>[]);qt(r,u,m)})}),t.querySelectorAll("[data-view-req]").forEach(a=>{a.addEventListener("click",()=>{const i=o.find(u=>u.id===a.dataset.viewReq);i&&Pt(i)})}),t.querySelectorAll("[data-edit-req]").forEach(a=>{a.addEventListener("click",()=>{const i=o.find(u=>u.id===a.dataset.editReq);i&&ft(t,i)})}),t.querySelectorAll("[data-del-req]").forEach(a=>{a.addEventListener("click",async()=>{const i=a.dataset.delReq,u=o.find(r=>r.id===i);if(confirm(`¿Eliminar la requisición en borrador "${(u==null?void 0:u.number)||""}"?`))try{await pb.collection("const_requisitions").delete(i),showToast("Requisición eliminada","success"),await G(t)}catch(r){showToast((r==null?void 0:r.message)||"Error eliminando requisición","error")}})}),t.querySelectorAll("[data-approve-req]").forEach(a=>{a.addEventListener("click",async()=>{var u;const i=a.dataset.approveReq;try{const r=await pb.send(`/api/const/requisitions/${i}/approve`,{method:"POST"});showToast(`Salida aprobada por ${C(r.total_cost||0)}`,"success"),(u=r.warnings)!=null&&u.length&&showToast(r.warnings[0],"warning"),G(t)}catch(r){showToast((r==null?void 0:r.message)||"Error aprobando requisición","error")}})})}async function D(t){var d,c,b;const e=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-file-invoice-dollar text-amber-600 mr-2"></i>Actas de Avance y Liquidación AIU</h2>
        ${R("Facturación AIU","Liquidación tributaria para contratos de construcción (Art. 462-1 ET).","Aplica IVA 19% únicamente sobre la Utilidad, amortiza anticipo y descuenta retegarantía.","Genera una factura en Ventas con líneas separadas para Costo Directo, A, I y Utilidad lista para DIAN.")}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        ${rt()}
        <button type="button" data-config-act-num title="Configurar numeración estándar de actas" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg">
          <i class="fas fa-hashtag mr-1"></i> Numeración
        </button>
        ${k?'<button type="button" data-new-act class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg"><i class="fas fa-plus mr-1"></i> Nueva Acta</button>':""}
      </div>
    </div>
  `;if(!k){t.innerHTML=e+'<div class="p-6 bg-white rounded-xl border text-xs text-slate-500">Crea primero una obra en la sección <strong>Obras</strong>.</div>',Q(t,()=>D(t)),(d=t.querySelector("[data-config-act-num]"))==null||d.addEventListener("click",()=>xt(t));return}const o=await pb.collection("const_progress_acts").getFullList({filter:`project_id = "${O(k)}"`,sort:"-act_number"}).catch(()=>[]),s=o.map(a=>{const i=a.status==="approved"||a.status==="draft",u=a.status==="pending_billing",r=a.status==="invoiced"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Facturada</span>':u?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200">En Ventas (Borrador)</span>':a.status==="voided"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">Anulada</span>':'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Pendiente Facturar</span>';return`
      <tr class="border-b border-slate-100 text-xs hover:bg-slate-50">
        <td class="py-2.5 px-3 font-mono font-semibold">#${a.act_number} (${l(a.code)})</td>
        <td class="py-2.5 px-3">${l(a.date)}</td>
        <td class="py-2.5 px-3 text-right">${C(a.gross_amount||0)}</td>
        <td class="py-2.5 px-3 text-right">${C((a.admin_amount||0)+(a.imprevistos_amount||0)+(a.utilidad_amount||0))}</td>
        <td class="py-2.5 px-3 text-right">${C(a.iva_amount||0)}</td>
        <td class="py-2.5 px-3 text-right text-amber-700">-${C(a.advance_amortization||0)}</td>
        <td class="py-2.5 px-3 text-right text-slate-600">-${C(a.retention_amount||0)}</td>
        <td class="py-2.5 px-3 text-right font-bold text-indigo-700">${C(a.net_payable||0)}</td>
        <td class="py-2.5 px-3 text-center">${r}</td>
        <td class="py-2.5 px-3 text-right">
          <div class="inline-flex items-center gap-1">
            <button type="button" data-print-act="${l(a.id)}" title="Imprimir / Exportar PDF" class="p-1.5 text-slate-500 hover:text-rose-600 rounded">
              <i class="fas fa-file-pdf"></i>
            </button>
            <button type="button" data-view-act="${l(a.id)}" title="Ver detalle" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
              <i class="fas fa-eye"></i>
            </button>
            ${i?`
              <button type="button" data-edit-act="${l(a.id)}" title="Editar acta" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
                <i class="fas fa-pen-to-square"></i>
              </button>
              <button type="button" data-del-act="${l(a.id)}" title="Eliminar acta" class="p-1.5 text-slate-500 hover:text-rose-600 rounded">
                <i class="fas fa-trash"></i>
              </button>
              <button type="button" data-invoice-act="${l(a.id)}" class="ml-1 px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[11px] font-semibold">Enviar a Ventas</button>
            `:u&&a.invoice_id?`
              <button type="button" data-open-draft-inv="${l(a.invoice_id)}" class="ml-1 px-2.5 py-1 bg-sky-600 hover:bg-sky-700 text-white rounded text-[11px] font-semibold">Completar en Ventas</button>
            `:""}
          </div>
        </td>
      </tr>
    `}).join("");t.innerHTML=e+`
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
          ${s||'<tr><td colspan="10" class="py-6 text-center text-xs text-slate-400">Sin actas registradas para esta obra.</td></tr>'}
        </tbody>
      </table>
    </div>
  `,Q(t,()=>D(t)),(c=t.querySelector("[data-config-act-num]"))==null||c.addEventListener("click",()=>xt(t)),(b=t.querySelector("[data-new-act]"))==null||b.addEventListener("click",()=>gt(t,o)),t.querySelectorAll("[data-print-act]").forEach(a=>{a.addEventListener("click",async()=>{const i=a.dataset.printAct,u=o.find(p=>p.id===i),r=z.find(p=>p.id===k),m=await pb.collection("const_progress_act_lines").getFullList({filter:`act_id = "${O(i)}"`,expand:"apu_item_id"}).catch(()=>[]);Et(r,u,m)})}),t.querySelectorAll("[data-view-act]").forEach(a=>{a.addEventListener("click",()=>{const i=o.find(u=>u.id===a.dataset.viewAct);i&&It(i)})}),t.querySelectorAll("[data-edit-act]").forEach(a=>{a.addEventListener("click",()=>{const i=o.find(u=>u.id===a.dataset.editAct);i&&gt(t,o,i)})}),t.querySelectorAll("[data-del-act]").forEach(a=>{a.addEventListener("click",async()=>{const i=a.dataset.delAct,u=o.find(r=>r.id===i);if(confirm(`¿Eliminar el Acta #${(u==null?void 0:u.act_number)||""} (${(u==null?void 0:u.code)||""})?`))try{await pb.collection("const_progress_acts").delete(i),showToast("Acta eliminada","success"),await D(t)}catch(r){showToast((r==null?void 0:r.message)||"Error eliminando acta","error")}})}),t.querySelectorAll("[data-invoice-act]").forEach(a=>{a.addEventListener("click",async()=>{var u;const i=a.dataset.invoiceAct;try{const r=await pb.send(`/api/const/acts/${i}/invoice`,{method:"POST"});showToast(`Pre-factura enviada a Ventas en Borrador. Neto estimado: ${C(((u=r.breakdown)==null?void 0:u.net_payable)||0)}`,"success"),D(t)}catch(r){showToast((r==null?void 0:r.message)||"Error enviando acta a Ventas","error")}})}),t.querySelectorAll("[data-open-draft-inv]").forEach(a=>{a.addEventListener("click",async()=>{const i=a.dataset.openDraftInv;typeof window.navigate=="function"&&await window.navigate("ventas"),setTimeout(()=>{typeof window.editSalesInvoice=="function"&&window.editSalesInvoice(i)},250)})})}function Z(t,e,o,s="max-w-lg"){var c;const d=document.createElement("div");return d.className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto",d.innerHTML=`
    <div class="bg-white rounded-2xl shadow-xl w-full ${s} max-h-[92vh] flex flex-col overflow-hidden my-auto">
      <div class="px-5 py-3 border-b border-slate-200 flex items-center justify-between shrink-0">
        <h3 class="text-sm font-bold text-slate-800">${l(t)}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg leading-none px-1">&times;</button>
      </div>
      <div class="p-4 sm:p-5 space-y-3 overflow-y-auto flex-1">${e}</div>
      <div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2 shrink-0">
        <button type="button" data-close-modal class="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-300 rounded-lg">Cancelar</button>
        <button type="button" data-save-modal class="px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">Guardar</button>
      </div>
    </div>
  `,document.body.appendChild(d),d.querySelectorAll("[data-close-modal]").forEach(b=>b.addEventListener("click",()=>d.remove())),(c=d.querySelector("[data-save-modal]"))==null||c.addEventListener("click",async()=>{var b,a;try{await o(d),d.remove()}catch(i){const u=((b=i==null?void 0:i.data)==null?void 0:b.data)||((a=i==null?void 0:i.response)==null?void 0:a.data),r=u&&typeof u=="object"?Object.entries(u).map(([m,p])=>`${m}: ${(p==null?void 0:p.message)||p}`).join(" | "):"";showToast(((i==null?void 0:i.message)||"Error guardando registro")+(r?` (${r})`:""),"error")}}),d}function vt(t,e){var m;const o=!!e,s=ht.map(p=>`<option value="${l(p.id)}" ${p.id===(e==null?void 0:e.client_id)?"selected":""}>${l(p.name)}</option>`).join(""),d=yt.map(p=>`<option value="${l(p.id)}" ${p.id===(e==null?void 0:e.cost_center_id)?"selected":""}>${l(p.code)} - ${l(p.name)}</option>`).join(""),c=J.map(p=>`<option value="${l(p.id)}" ${p.id===(e==null?void 0:e.warehouse_id)?"selected":""}>${l(p.name)}</option>`).join(""),b=p=>_t.map(f=>`<option value="${l(f.id)}" ${f.id===p?"selected":""}>${l(f.code)} - ${l(f.name)}</option>`).join(""),a=(e==null?void 0:e.contract_type)||"AIU",i=(e==null?void 0:e.status)||"active",u=Z(o?"Editar Obra / Contrato y AIU":"Nueva Obra / Contrato",`
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
      <div><label class="font-semibold block mb-1">Código</label><input id="m-code" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="OBR-001" value="${l((e==null?void 0:e.code)||"")}"></div>
      <div class="sm:col-span-2"><label class="font-semibold block mb-1">Nombre de la Obra</label><input id="m-name" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="Ej. Edificio Parque Central" value="${l((e==null?void 0:e.name)||"")}"></div>
      <div><label class="font-semibold block mb-1">Estado</label>
        <select id="m-status" class="w-full border rounded-lg px-2.5 py-1.5">
          <option value="planning" ${i==="planning"?"selected":""}>Planeación</option>
          <option value="active" ${i==="active"?"selected":""}>Activa</option>
          <option value="suspended" ${i==="suspended"?"selected":""}>Suspendida</option>
          <option value="closed" ${i==="closed"?"selected":""}>Cerrada</option>
        </select>
      </div>

      <div class="sm:col-span-2"><label class="font-semibold block mb-1">Cliente</label><select id="m-client" class="w-full border rounded-lg px-2.5 py-1.5">${s}</select></div>
      <div><label class="font-semibold block mb-1">Centro Costos</label><select id="m-cc" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${d}</select></div>
      <div><label class="font-semibold block mb-1">Bodega Obra</label><select id="m-wh" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${c}</select></div>

      <div><label class="font-semibold block mb-1">Modalidad ${R("Modalidad","Tipo tributario del contrato.","Define si el IVA aplica sobre la Utilidad (AIU) o total.","AIU grava 19% solo sobre Utilidad; Todo Costo sobre el total.")}</label>
        <select id="m-type" class="w-full border rounded-lg px-2.5 py-1.5">
          <option value="AIU" ${a==="AIU"?"selected":""}>AIU (IVA s/ Utilidad)</option>
          <option value="TODO_COSTO" ${a==="TODO_COSTO"?"selected":""}>Todo Costo (IVA Gen.)</option>
        </select>
      </div>
      <div id="m-aiu-box" class="sm:col-span-3 bg-amber-50/60 border border-amber-200 rounded-xl p-2.5 grid grid-cols-3 gap-2.5 items-end">
        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="font-semibold text-amber-900">% Admin (A) ${R("AIU Variable","Porcentajes pactados por contrato (A + I + U).","Cada obra puede tener su propio % de Administración, Imprevistos y Utilidad.","Se aplican automáticamente al liquidar Actas y exportar PDF.")}</label>
          </div>
          <input id="m-a" type="number" step="0.1" min="0" max="100" value="${Number((e==null?void 0:e.pct_admin)??10)}" class="w-full border rounded-lg px-2.5 py-1.5 bg-white">
        </div>
        <div>
          <label class="font-semibold text-amber-900 block mb-1">% Imprev. (I)</label>
          <input id="m-i" type="number" step="0.1" min="0" max="100" value="${Number((e==null?void 0:e.pct_imprevistos)??5)}" class="w-full border rounded-lg px-2.5 py-1.5 bg-white">
        </div>
        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="font-semibold text-amber-900">% Utilidad (U)</label>
            <span id="m-aiu-total" class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-900">AIU: 20.0%</span>
          </div>
          <input id="m-u" type="number" step="0.1" min="0" max="100" value="${Number((e==null?void 0:e.pct_utilidad)??5)}" class="w-full border rounded-lg px-2.5 py-1.5 bg-white">
        </div>
      </div>

      <div><label class="font-semibold block mb-1">Valor Contrato</label><input id="m-val" type="number" min="0" value="${Number((e==null?void 0:e.contract_value)??0)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">% Anticipo ${R("Anticipo","Porcentaje de amortización por acta.","Reduce el saldo del pasivo 2805 en cada cobro.","Se descuenta en cada acta hasta completar el anticipo recibido.")}</label><input id="m-adv-pct" type="number" step="0.1" min="0" max="100" value="${Number((e==null?void 0:e.advance_pct)??20)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">Anticipo Recibido $</label><input id="m-adv-tot" type="number" min="0" value="${Number((e==null?void 0:e.advance_total)??0)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div class="grid grid-cols-2 gap-2">
        <div><label class="font-semibold block mb-1">% Retegar. ${R("Retegarantía","Garantía retenida por el cliente.","Asegura calidad de obra hasta la liquidación final.","Se descuenta del neto a pagar en cada acta (PUC 1345/1380).")}</label><input id="m-ret" type="number" step="0.1" min="0" max="100" value="${Number((e==null?void 0:e.retention_pct)??5)}" class="w-full border rounded-lg px-2 py-1.5"></div>
        <div><label class="font-semibold block mb-1">% ReteFte</label><input id="m-rf" type="number" step="0.1" min="0" max="100" value="${Number((e==null?void 0:e.retefuente_pct)??2)}" class="w-full border rounded-lg px-2 py-1.5"></div>
      </div>

      <div class="sm:col-span-2"><label class="font-semibold block mb-1">Cuenta Costo (71xx)</label><select id="m-acc-cost" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${b((e==null?void 0:e.account_cost_id)||"")}</select></div>
      <div class="sm:col-span-2"><label class="font-semibold block mb-1">Cuenta Inventario (14xx)</label><select id="m-acc-inv" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${b((e==null?void 0:e.account_inv_id)||"")}</select></div>
    </div>
  `,async p=>{const f=v=>{var w;return((w=p.querySelector(`#${v}`))==null?void 0:w.value)||""},_=f("m-code").trim(),L=f("m-name").trim(),h=f("m-client").trim(),P=f("m-type");if(!_||!L||!h)throw new Error("Código, Nombre y Cliente son obligatorios.");const n=v=>Math.max(0,Math.min(100,isNaN(v)?0:v)),x={code:_,name:L,client_id:h,cost_center_id:f("m-cc")||null,warehouse_id:f("m-wh")||null,contract_type:P,pct_admin:P==="AIU"?n(Number(f("m-a"))):0,pct_imprevistos:P==="AIU"?n(Number(f("m-i"))):0,pct_utilidad:P==="AIU"?n(Number(f("m-u"))):0,contract_value:Math.max(0,Number(f("m-val")||0)),advance_pct:n(Number(f("m-adv-pct"))),advance_total:Math.max(0,Number(f("m-adv-tot")||0)),retention_pct:n(Number(f("m-ret"))),retefuente_pct:n(Number(f("m-rf")||2)),account_cost_id:f("m-acc-cost")||null,account_inv_id:f("m-acc-inv")||null,status:f("m-status")||"active"};o?(await pb.collection("const_projects").update(e.id,x),showToast("Obra actualizada correctamente","success")):(x.advance_amortized=0,k=(await pb.collection("const_projects").create(x)).id,showToast("Obra creada correctamente","success")),await dt(),await lt(t)},"max-w-4xl"),r=()=>{var x,v,w;const p=u.querySelector("#m-type"),f=u.querySelector("#m-aiu-box"),_=u.querySelector("#m-aiu-total"),L=Number(((x=u.querySelector("#m-a"))==null?void 0:x.value)||0),h=Number(((v=u.querySelector("#m-i"))==null?void 0:v.value)||0),P=Number(((w=u.querySelector("#m-u"))==null?void 0:w.value)||0),n=(p==null?void 0:p.value)==="AIU";f&&(f.style.display=n?"grid":"none"),_&&(_.textContent=`Total AIU: ${(L+h+P).toFixed(1)}%`)};(m=u.querySelector("#m-type"))==null||m.addEventListener("change",r),["#m-a","#m-i","#m-u"].forEach(p=>{var f;return(f=u.querySelector(p))==null?void 0:f.addEventListener("input",r)}),r()}function kt(t){const e=new Set(t.map(s=>String(s.code||"").trim().toUpperCase()));let o=t.length+1;for(;e.has(String(o).padStart(2,"0"));)o++;return String(o).padStart(2,"0")}function Lt(t,e){const o=String((t==null?void 0:t.code)||"01").trim(),s=new Set(e.map(b=>String(b.code||"").trim().toUpperCase()));let c=e.filter(b=>b.chapter_id===(t==null?void 0:t.id)).length+1;for(;s.has(`${o}.${String(c).padStart(2,"0")}`.toUpperCase());)c++;return`${o}.${String(c).padStart(2,"0")}`}function at(t,e,o=[]){const s=(e==null?void 0:e.code)||kt(o);Z(e?"Editar Capítulo de Obra":"Nuevo Capítulo de Obra",`
    <div class="grid grid-cols-3 gap-3 text-xs">
      <div><label class="font-semibold block mb-1">Código</label><input id="ch-code" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="01" value="${l(s)}"></div>
      <div class="col-span-2"><label class="font-semibold block mb-1">Nombre del Capítulo</label><input id="ch-name" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="Preliminares y Cimentación" value="${l((e==null?void 0:e.name)||"")}"></div>
      <div><label class="font-semibold block mb-1">Orden</label><input id="ch-order" type="number" min="0" class="w-full border rounded-lg px-2.5 py-1.5" value="${Number((e==null?void 0:e.order_index)??o.length+1)}"></div>
    </div>
  `,async d=>{const c=d.querySelector("#ch-code").value.trim().toUpperCase(),b=d.querySelector("#ch-name").value.trim(),a=Math.max(0,Number(d.querySelector("#ch-order").value||0));if(!c||!b)throw new Error("Código y Nombre son obligatorios.");if(o.find(u=>u.id!==(e==null?void 0:e.id)&&String(u.code||"").trim().toUpperCase()===c))throw new Error(`Ya existe un capítulo con el código "${c}" en esta obra.`);e?(await pb.collection("const_chapters").update(e.id,{code:c,name:b,order_index:a}),showToast("Capítulo actualizado","success")):(await pb.collection("const_chapters").create({project_id:k,code:c,name:b,order_index:a}),showToast("Capítulo creado","success")),await V(t)})}function tt(t,e,o,s,d=[]){var u;if(!e||e.length===0){showToast("Primero crea al menos un capítulo para esta obra.","warning"),at(t,void 0,e);return}const c=(s==null?void 0:s.chapter_id)||o||((u=e[0])==null?void 0:u.id),b=e.find(r=>r.id===c)||e[0],a=(s==null?void 0:s.code)||Lt(b,d),i=e.map(r=>`<option value="${l(r.id)}" ${r.id===c?"selected":""}>${l(r.code)} - ${l(r.name)}</option>`).join("");Z(s?"Editar Ítem APU":"Nuevo Ítem APU",`
    <div class="grid grid-cols-2 gap-3 text-xs">
      <div class="col-span-2"><label class="font-semibold block mb-1">Capítulo</label><select id="ai-ch" class="w-full border rounded-lg px-2.5 py-1.5">${i}</select></div>
      <div><label class="font-semibold block mb-1">Código</label><input id="ai-code" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="01.01" value="${l(a)}"></div>
      <div><label class="font-semibold block mb-1">Unidad</label><input id="ai-unit" class="w-full border rounded-lg px-2.5 py-1.5" value="${l((s==null?void 0:s.unit)||"M2")}"></div>
      <div class="col-span-2"><label class="font-semibold block mb-1">Descripción</label><input id="ai-desc" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="Excavación manual en tierra" value="${l((s==null?void 0:s.description)||"")}"></div>
      <div><label class="font-semibold block mb-1">Cantidad Presupuestada</label><input id="ai-qty" type="number" step="0.01" min="0" value="${Number((s==null?void 0:s.budget_qty)??1)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">Precio Unitario</label><input id="ai-price" type="number" step="1" min="0" value="${Number((s==null?void 0:s.unit_price)??0)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
    </div>
  `,async r=>{const m=r.querySelector("#ai-ch").value,p=r.querySelector("#ai-code").value.trim().toUpperCase(),f=r.querySelector("#ai-desc").value.trim(),_=r.querySelector("#ai-unit").value.trim(),L=Math.max(0,Number(r.querySelector("#ai-qty").value||0)),h=Math.max(0,Number(r.querySelector("#ai-price").value||0));if(!p||!f||!_)throw new Error("Código, Descripción y Unidad son obligatorios.");if(d.find(x=>x.id!==(s==null?void 0:s.id)&&String(x.code||"").trim().toUpperCase()===p))throw new Error(`Ya existe un ítem APU con el código "${p}" en esta obra.`);const n={chapter_id:m,code:p,description:f,unit:_,budget_qty:L,unit_price:h,budget_total:Number((L*h).toFixed(2))};s?(await pb.collection("const_apu_items").update(s.id,n),showToast("Ítem APU actualizado","success")):(await pb.collection("const_apu_items").create({...n,project_id:k,executed_qty:0}),showToast("Ítem APU agregado","success")),await V(t)})}async function Pt(t){var d,c;const o=(await pb.collection("const_requisition_lines").getFullList({filter:`requisition_id = "${O(t.id)}"`,expand:"apu_item_id,product_id"}).catch(()=>[])).map(b=>{var a,i,u;return`
    <tr class="border-b border-slate-100 text-xs">
      <td class="py-2 px-2.5 font-mono text-slate-600">${l((a=b.expand)!=null&&a.apu_item_id?`${b.expand.apu_item_id.code} - ${b.expand.apu_item_id.description}`:"-")}</td>
      <td class="py-2 px-2.5 font-medium text-slate-800">${l(((u=(i=b.expand)==null?void 0:i.product_id)==null?void 0:u.name)||"-")}</td>
      <td class="py-2 px-2.5 text-right">${Number(b.qty||0)}</td>
      <td class="py-2 px-2.5 text-right">${C(b.unit_cost||0)}</td>
      <td class="py-2 px-2.5 text-right font-semibold">${C(b.line_total||0)}</td>
    </tr>
  `}).join(""),s=document.createElement("div");s.className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",s.innerHTML=`
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">Detalle Requisición ${l(t.number)}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
          <div><span class="text-slate-400 block text-[10px]">Fecha</span><strong>${l(t.date)}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Bodega</span><strong>${l(((c=(d=t.expand)==null?void 0:d.warehouse_id)==null?void 0:c.name)||"-")}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Solicitante</span><strong>${l(t.requested_by||"-")}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Costo Total</span><strong class="text-indigo-700">${C(t.total_cost||0)}</strong></div>
        </div>
        ${t.notes?`<div class="text-slate-600"><strong>Notas:</strong> ${l(t.notes)}</div>`:""}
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
          <tbody>${o||'<tr><td colspan="5" class="py-4 text-center text-slate-400">Sin líneas registradas.</td></tr>'}</tbody>
        </table>
      </div>
      <div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
        <button type="button" data-close-modal class="px-4 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg">Cerrar</button>
      </div>
    </div>
  `,document.body.appendChild(s),s.querySelectorAll("[data-close-modal]").forEach(b=>b.addEventListener("click",()=>s.remove()))}async function ft(t,e){var L,h,P;const o=z.find(n=>n.id===k),[s,d,c]=await Promise.all([pb.collection("const_apu_items").getFullList({filter:`project_id = "${O(k)}"`,sort:"code"}).catch(()=>[]),e?Promise.resolve(null):Ct(),e?pb.collection("const_requisition_lines").getFullList({filter:`requisition_id = "${O(e.id)}"`,expand:"product_id"}).catch(()=>[]):Promise.resolve([])]);if(s.length===0){showToast("Primero debes registrar al menos un Ítem APU en Presupuesto para asignarlo a la requisición.","warning");return}if(Y.length===0){showToast("No hay productos activos en el catálogo para requisitar.","warning");return}if(J.length===0){showToast("No hay bodegas configuradas para despachar la requisición.","warning");return}const b=(e==null?void 0:e.warehouse_id)||(o==null?void 0:o.warehouse_id)||((L=J[0])==null?void 0:L.id)||"",a=J.map(n=>`<option value="${l(n.id)}" ${n.id===b?"selected":""}>${l(n.name)}</option>`).join(""),i=n=>'<option value="">-- Seleccionar Ítem APU --</option>'+s.map(x=>`<option value="${l(x.id)}" ${x.id===n?"selected":""}>${l(x.code)} - ${l(x.description)}</option>`).join(""),u=e?e.number:(d==null?void 0:d.suggestion)||"RQ-0001",r=e?e.date:new Date().toISOString().slice(0,10),m=n=>String(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),p=document.createElement("div");p.className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",p.innerHTML=`
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">${e?`Editar Requisición ${l(e.number)}`:"Nueva Requisición de Almacén"}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <label class="font-semibold block mb-1">Número <span class="text-rose-500">*</span></label>
            <input id="rq-num" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 font-mono" value="${l(u)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Fecha <span class="text-rose-500">*</span></label>
            <input id="rq-date" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${l(r)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Solicitante <span class="text-rose-500">*</span></label>
            <input id="rq-by" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" placeholder="Residente de obra" value="${l((e==null?void 0:e.requested_by)||"")}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Bodega Obra <span class="text-rose-500">*</span></label>
            <select id="rq-wh" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5">${a}</select>
          </div>
          <div class="col-span-2 md:col-span-4">
            <label class="font-semibold block mb-1">Notas (opcional)</label>
            <input id="rq-notes" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" placeholder="Observaciones del despacho" value="${l((e==null?void 0:e.notes)||"")}">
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
        <button type="button" data-save-modal class="px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">${e?"Guardar Cambios":"Guardar Borrador"}</button>
      </div>
    </div>
  `,document.body.appendChild(p),p.querySelectorAll("[data-close-modal]").forEach(n=>n.addEventListener("click",()=>p.remove()));const f=p.querySelector("#rq-lines-container"),_=n=>{var U;const x=document.createElement("div");x.className="grid grid-cols-12 gap-2 items-start bg-slate-50 p-2.5 rounded-xl border border-slate-200 rq-line-row",n!=null&&n.id&&(x.dataset.lineId=n.id);const v=n!=null&&n.product_id?Y.find(y=>y.id===n.product_id):null,w=(n==null?void 0:n.product_label)||(v?`${v.code||v.sku?`[${v.code||v.sku}] `:""}${v.name}`:"");x.innerHTML=`
      <div class="col-span-12 md:col-span-4">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Ítem APU Destino <span class="text-rose-500">*</span></label>
        <select class="rq-line-apu w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white">${i((n==null?void 0:n.apu_item_id)||"")}</select>
      </div>
      <div class="col-span-9 md:col-span-5 relative">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Buscar Producto / Material <span class="text-rose-500">*</span></label>
        <input type="hidden" class="rq-line-prod-id" value="${l((n==null?void 0:n.product_id)||"")}">
        <div class="relative">
          <input type="text" autocomplete="off" class="rq-line-prod-search w-full border border-slate-300 rounded-lg pl-7 pr-7 py-1.5 bg-white" placeholder="Escribe nombre o código..." value="${l(w)}">
          <i class="fas fa-search absolute left-2.5 top-2 text-slate-400 text-[11px]"></i>
          <button type="button" class="rq-line-prod-clear absolute right-2 top-1.5 text-slate-400 hover:text-rose-600 ${n!=null&&n.product_id?"":"hidden"}" title="Limpiar selección">&times;</button>
        </div>
        <div class="rq-line-prod-results hidden absolute left-0 right-0 z-50 mt-1 bg-white border border-slate-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"></div>
      </div>
      <div class="col-span-3 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Cantidad <span class="text-rose-500">*</span></label>
        <input type="number" step="0.01" min="0.01" class="rq-line-qty w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white text-right" value="${Number((n==null?void 0:n.qty)??1)}">
      </div>
      <div class="col-span-12 md:col-span-1 flex justify-end md:pt-5">
        <button type="button" class="rq-del-line p-1.5 text-slate-400 hover:text-rose-600 rounded" title="Quitar línea"><i class="fas fa-trash"></i></button>
      </div>
    `;const A=x.querySelector(".rq-line-prod-search"),N=x.querySelector(".rq-line-prod-id"),E=x.querySelector(".rq-line-prod-clear"),$=x.querySelector(".rq-line-prod-results"),T=y=>{const F=m(y.trim()),I=(F?Y.filter(g=>m(`${g.code||""} ${g.sku||""} ${g.barcode||""} ${g.name||""}`).includes(F)):Y).slice(0,25);I.length===0?$.innerHTML=`<div class="px-3 py-2 text-[11px] text-slate-400 italic">Sin coincidencias para "${l(y)}"</div>`:($.innerHTML=I.map(g=>{const M=g.code||g.sku||g.barcode||"";return`
            <button type="button" data-pick-prod="${l(g.id)}" class="w-full text-left px-3 py-1.5 hover:bg-indigo-50 border-b border-slate-100 last:border-0 flex items-center justify-between gap-2">
              <span class="truncate"><strong class="font-mono text-indigo-700">${M?l(M)+" ":""}</strong>${l(g.name)}</span>
              ${g.unit?`<span class="text-[10px] text-slate-400 shrink-0">${l(g.unit)}</span>`:""}
            </button>
          `}).join(""),$.querySelectorAll("[data-pick-prod]").forEach(g=>{g.addEventListener("mousedown",M=>{M.preventDefault();const H=g.dataset.pickProd,B=Y.find(X=>X.id===H);if(!B)return;const W=B.code||B.sku||"";N.value=B.id,A.value=`${W?`[${W}] `:""}${B.name}`,E.classList.remove("hidden"),$.classList.add("hidden")})})),$.classList.remove("hidden")};A.addEventListener("focus",()=>T(N.value?"":A.value)),A.addEventListener("input",()=>{N.value="",E.classList.add("hidden"),T(A.value)}),A.addEventListener("blur",()=>setTimeout(()=>$.classList.add("hidden"),150)),E.addEventListener("click",()=>{N.value="",A.value="",E.classList.add("hidden"),A.focus()}),(U=x.querySelector(".rq-del-line"))==null||U.addEventListener("click",()=>{if(f.querySelectorAll(".rq-line-row").length<=1){showToast("La requisición debe tener al menos una línea de material.","warning");return}x.remove()}),f.appendChild(x)};e&&c.length>0?c.forEach(n=>{var x;return _({id:n.id,apu_item_id:n.apu_item_id,product_id:n.product_id,product_label:(x=n.expand)!=null&&x.product_id?`${n.expand.product_id.code||n.expand.product_id.sku?`[${n.expand.product_id.code||n.expand.product_id.sku}] `:""}${n.expand.product_id.name}`:"",qty:n.qty})}):_(),(h=p.querySelector("#rq-add-line"))==null||h.addEventListener("click",()=>_()),(P=p.querySelector("[data-save-modal]"))==null||P.addEventListener("click",async()=>{var n,x;try{const v=p.querySelector("#rq-num").value.trim(),w=p.querySelector("#rq-date").value,A=p.querySelector("#rq-by").value.trim(),N=p.querySelector("#rq-wh").value,E=p.querySelector("#rq-notes").value.trim();if(!v)throw new Error("El Número de requisición es obligatorio.");if(!w)throw new Error("La Fecha es obligatoria.");if(!A)throw new Error("El Solicitante es obligatorio.");if(!N)throw new Error("La Bodega de Obra es obligatoria.");const $=Array.from(f.querySelectorAll(".rq-line-row"));if($.length===0)throw new Error("Agrega al menos un material.");const T=$.map((U,y)=>{const F=U.querySelector(".rq-line-apu").value,I=U.querySelector(".rq-line-prod-id").value,g=Number(U.querySelector(".rq-line-qty").value||0);if(!F)throw new Error(`Línea ${y+1}: El Ítem APU Destino es obligatorio.`);if(!I)throw new Error(`Línea ${y+1}: Debes seleccionar un producto del buscador.`);if(g<=0)throw new Error(`Línea ${y+1}: La cantidad debe ser mayor a 0.`);return{id:U.dataset.lineId||"",apu_item_id:F,product_id:I,qty:g}});if(e){await pb.collection("const_requisitions").update(e.id,{number:v,date:w,requested_by:A,warehouse_id:N,notes:E});const U=new Set(T.filter(y=>y.id).map(y=>y.id));for(const y of c)U.has(y.id)||await pb.collection("const_requisition_lines").delete(y.id);for(const y of T)y.id?await pb.collection("const_requisition_lines").update(y.id,{apu_item_id:y.apu_item_id,product_id:y.product_id,qty:y.qty}):await pb.collection("const_requisition_lines").create({requisition_id:e.id,apu_item_id:y.apu_item_id,product_id:y.product_id,qty:y.qty});showToast("Requisición actualizada","success")}else{const U=await pb.collection("const_requisitions").create({number:v,project_id:k,warehouse_id:N,date:w,requested_by:A,notes:E,status:"draft"});try{for(const y of T)await pb.collection("const_requisition_lines").create({requisition_id:U.id,apu_item_id:y.apu_item_id,product_id:y.product_id,qty:y.qty})}catch(y){throw await pb.collection("const_requisitions").delete(U.id).catch(()=>{}),y}if(d){const y=d.cfg.prefix||"",F=y&&v.startsWith(y)?v.slice(y.length):v,I=/^\d+$/.test(F)?Number(F):d.nextSeq;I>=d.cfg.next_number&&await St({...d.cfg,next_number:I+1},d.recordId).catch(()=>{})}showToast("Requisición creada en borrador","success")}p.remove(),await G(t)}catch(v){const w=((n=v==null?void 0:v.data)==null?void 0:n.data)||((x=v==null?void 0:v.response)==null?void 0:x.data),A=w&&typeof w=="object"?Object.entries(w).map(([N,E])=>`${N}: ${(E==null?void 0:E.message)||E}`).join(" | "):"";showToast(((v==null?void 0:v.message)||"Error guardando requisición")+(A?` (${A})`:""),"error")}})}async function It(t){const o=(await pb.collection("const_progress_act_lines").getFullList({filter:`act_id = "${O(t.id)}"`,expand:"apu_item_id"}).catch(()=>[])).map(d=>{var c;return`
    <tr class="border-b border-slate-100 text-xs">
      <td class="py-2 px-2.5 font-mono text-slate-700">${l((c=d.expand)!=null&&c.apu_item_id?`${d.expand.apu_item_id.code} - ${d.expand.apu_item_id.description}`:"-")}</td>
      <td class="py-2 px-2.5 text-right text-slate-500">${Number(d.prev_qty||0)}</td>
      <td class="py-2 px-2.5 text-right font-semibold">${Number(d.current_qty||0)}</td>
      <td class="py-2 px-2.5 text-right">${C(d.unit_price||0)}</td>
      <td class="py-2 px-2.5 text-right font-semibold">${C(d.line_total||0)}</td>
    </tr>
  `}).join(""),s=document.createElement("div");s.className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",s.innerHTML=`
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">Detalle Acta #${t.act_number} (${l(t.code)})</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
          <div><span class="text-slate-400 block text-[10px]">Fecha Corte</span><strong>${l(t.date)}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Costo Directo</span><strong>${C(t.gross_amount||0)}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">AIU + IVA</span><strong>${C((t.admin_amount||0)+(t.imprevistos_amount||0)+(t.utilidad_amount||0)+(t.iva_amount||0))}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Neto a Cobrar</span><strong class="text-indigo-700">${C(t.net_payable||0)}</strong></div>
        </div>
        ${t.period_from||t.period_to?`<div class="text-slate-600"><strong>Período:</strong> ${l(t.period_from||"-")} al ${l(t.period_to||"-")}</div>`:""}
        ${t.notes?`<div class="text-slate-600"><strong>Notas:</strong> ${l(t.notes)}</div>`:""}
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
          <tbody>${o||'<tr><td colspan="5" class="py-4 text-center text-slate-400">Sin líneas registradas.</td></tr>'}</tbody>
        </table>
      </div>
      <div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
        <button type="button" data-close-modal class="px-4 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg">Cerrar</button>
      </div>
    </div>
  `,document.body.appendChild(s),s.querySelectorAll("[data-close-modal]").forEach(d=>d.addEventListener("click",()=>s.remove()))}async function gt(t,e=[],o){var h,P;const[s,d,c]=await Promise.all([pb.collection("const_apu_items").getFullList({filter:`project_id = "${O(k)}"`,sort:"code"}).catch(()=>[]),o?Promise.resolve(null):Nt(),o?pb.collection("const_progress_act_lines").getFullList({filter:`act_id = "${O(o.id)}"`}).catch(()=>[]):Promise.resolve([])]);if(s.length===0){showToast("Primero registra ítems APU en Presupuesto para poder crear un Acta.","warning");return}const b=e.reduce((n,x)=>Math.max(n,Number(x.act_number||0)),0),a=o?Number(o.act_number||1):b+1,i=o?o.code:(d==null?void 0:d.suggestion)||"ACT-0001",u=o?o.date:new Date().toISOString().slice(0,10),r=n=>'<option value="">-- Seleccionar Ítem APU --</option>'+s.map(x=>`<option value="${l(x.id)}" data-price="${Number(x.unit_price||0)}" data-exec="${Number(x.executed_qty||0)}" data-budget="${Number(x.budget_qty||0)}" ${x.id===n?"selected":""}>${l(x.code)} - ${l(x.description)} (${C(x.unit_price)})</option>`).join(""),m=document.createElement("div");m.className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",m.innerHTML=`
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">${o?`Editar Acta #${o.act_number} (${l(o.code)})`:"Nueva Acta de Avance"}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <label class="font-semibold block mb-1">N° Acta <span class="text-rose-500">*</span></label>
            <input id="ac-num" type="number" min="1" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${a}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Código <span class="text-rose-500">*</span></label>
            <input id="ac-code" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 font-mono" value="${l(i)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Fecha Corte <span class="text-rose-500">*</span></label>
            <input id="ac-date" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${l(u)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Costo Directo Total</label>
            <div id="ac-gross-preview" class="w-full bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-indigo-700 text-right">$0</div>
          </div>
          <div>
            <label class="font-semibold block mb-1">Período Desde</label>
            <input id="ac-from" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${l((o==null?void 0:o.period_from)||"")}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Período Hasta</label>
            <input id="ac-to" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${l((o==null?void 0:o.period_to)||"")}">
          </div>
          <div class="col-span-2">
            <label class="font-semibold block mb-1">Notas (opcional)</label>
            <input id="ac-notes" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" placeholder="Observaciones del corte de obra" value="${l((o==null?void 0:o.notes)||"")}">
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
        <button type="button" data-save-modal class="px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">${o?"Guardar Cambios":"Guardar Acta"}</button>
      </div>
    </div>
  `,document.body.appendChild(m),m.querySelectorAll("[data-close-modal]").forEach(n=>n.addEventListener("click",()=>m.remove()));const p=m.querySelector("#ac-lines-container"),f=m.querySelector("#ac-gross-preview"),_=()=>{let n=0;p.querySelectorAll(".ac-line-row").forEach(x=>{var T;const w=x.querySelector(".ac-line-apu").selectedOptions[0],A=Number(((T=w==null?void 0:w.dataset)==null?void 0:T.price)||0),N=Number(x.querySelector(".ac-line-qty").value||0),E=Math.max(0,N*A);n+=E;const $=x.querySelector(".ac-line-sub");$&&($.textContent=C(E))}),f.textContent=C(n)},L=n=>{var E;const x=document.createElement("div");x.className="grid grid-cols-12 gap-2 items-start bg-slate-50 p-2.5 rounded-xl border border-slate-200 ac-line-row",n!=null&&n.id&&(x.dataset.lineId=n.id),x.innerHTML=`
      <div class="col-span-12 md:col-span-5">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Ítem APU <span class="text-rose-500">*</span></label>
        <select class="ac-line-apu w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white">${r((n==null?void 0:n.apu_item_id)||"")}</select>
      </div>
      <div class="col-span-4 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Ejec. Ant.</label>
        <div class="ac-line-prev bg-slate-100 border border-slate-200 rounded-lg px-2 py-1.5 text-right text-slate-600">0</div>
      </div>
      <div class="col-span-4 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Cant. Corte <span class="text-rose-500">*</span></label>
        <input type="number" step="0.01" min="0.01" class="ac-line-qty w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white text-right" value="${Number((n==null?void 0:n.current_qty)??1)}">
      </div>
      <div class="col-span-4 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Subtotal</label>
        <div class="ac-line-sub bg-slate-100 border border-slate-200 rounded-lg px-2 py-1.5 text-right font-semibold text-slate-700">$0</div>
      </div>
      <div class="col-span-12 md:col-span-1 flex justify-end md:pt-5">
        <button type="button" class="ac-del-line p-1.5 text-slate-400 hover:text-rose-600 rounded" title="Quitar línea"><i class="fas fa-trash"></i></button>
      </div>
    `;const v=x.querySelector(".ac-line-apu"),w=x.querySelector(".ac-line-prev"),A=x.querySelector(".ac-line-qty"),N=()=>{var U;const $=v.selectedOptions[0],T=(n==null?void 0:n.prev_qty)!==void 0&&v.value===n.apu_item_id?Number(n.prev_qty):Number(((U=$==null?void 0:$.dataset)==null?void 0:U.exec)||0);w.textContent=String(T),_()};v.addEventListener("change",N),A.addEventListener("input",_),(E=x.querySelector(".ac-del-line"))==null||E.addEventListener("click",()=>{if(p.querySelectorAll(".ac-line-row").length<=1){showToast("El acta debe tener al menos un ítem APU.","warning");return}x.remove(),_()}),p.appendChild(x),N()};o&&c.length>0?c.forEach(n=>L({id:n.id,apu_item_id:n.apu_item_id,prev_qty:n.prev_qty,current_qty:n.current_qty})):L(),(h=m.querySelector("#ac-add-line"))==null||h.addEventListener("click",()=>L()),(P=m.querySelector("[data-save-modal]"))==null||P.addEventListener("click",async()=>{var n,x;try{const v=Math.floor(Number(m.querySelector("#ac-num").value||0)),w=m.querySelector("#ac-code").value.trim().toUpperCase(),A=m.querySelector("#ac-date").value,N=m.querySelector("#ac-from").value,E=m.querySelector("#ac-to").value,$=m.querySelector("#ac-notes").value.trim();if(v<1||!w||!A)throw new Error("N° Acta, Código y Fecha Corte son obligatorios.");if(e.find(I=>I.id!==(o==null?void 0:o.id)&&Number(I.act_number)===v))throw new Error(`Ya existe un Acta #${v} en esta obra.`);const U=Array.from(p.querySelectorAll(".ac-line-row"));if(U.length===0)throw new Error("Agrega al menos un ítem APU.");let y=0;const F=U.map((I,g)=>{var bt;const M=I.querySelector(".ac-line-apu"),H=M.value,B=M.selectedOptions[0],W=Number(((bt=B==null?void 0:B.dataset)==null?void 0:bt.price)||0),X=Number(I.querySelector(".ac-line-prev").textContent||0),j=Number(I.querySelector(".ac-line-qty").value||0);if(!H)throw new Error(`Línea ${g+1}: Selecciona un Ítem APU.`);if(j<=0)throw new Error(`Línea ${g+1}: La cantidad ejecutada debe ser mayor a 0.`);const ut=Number((j*W).toFixed(2));return y+=ut,{id:I.dataset.lineId||"",apu_item_id:H,prev_qty:X,current_qty:j,unit_price:W,line_total:ut}});if(y=Number(y.toFixed(2)),o){await pb.collection("const_progress_acts").update(o.id,{act_number:v,code:w,date:A,period_from:N,period_to:E,notes:$,gross_amount:y});const I=new Set(F.filter(g=>g.id).map(g=>g.id));for(const g of c)I.has(g.id)||await pb.collection("const_progress_act_lines").delete(g.id);for(const g of F)g.id?await pb.collection("const_progress_act_lines").update(g.id,{apu_item_id:g.apu_item_id,prev_qty:g.prev_qty,current_qty:g.current_qty,unit_price:g.unit_price,line_total:g.line_total}):await pb.collection("const_progress_act_lines").create({act_id:o.id,apu_item_id:g.apu_item_id,prev_qty:g.prev_qty,current_qty:g.current_qty,unit_price:g.unit_price,line_total:g.line_total});showToast("Acta actualizada","success")}else{const I=await pb.collection("const_progress_acts").create({project_id:k,act_number:v,code:w,date:A,period_from:N,period_to:E,notes:$,gross_amount:y,status:"approved"});try{for(const g of F)await pb.collection("const_progress_act_lines").create({act_id:I.id,apu_item_id:g.apu_item_id,prev_qty:g.prev_qty,current_qty:g.current_qty,unit_price:g.unit_price,line_total:g.line_total})}catch(g){throw await pb.collection("const_progress_acts").delete(I.id).catch(()=>{}),g}if(d){const g=d.cfg.prefix||"",M=g&&w.startsWith(g)?w.slice(g.length):w,H=/^\d+$/.test(M)?Number(M):d.nextSeq;H>=d.cfg.next_number&&await pt(it,{...d.cfg,next_number:H+1},d.recordId).catch(()=>{})}showToast("Acta registrada. Lista para facturar AIU/DIAN.","success")}m.remove(),await D(t)}catch(v){const w=((n=v==null?void 0:v.data)==null?void 0:n.data)||((x=v==null?void 0:v.response)==null?void 0:x.data),A=w&&typeof w=="object"?Object.entries(w).map(([N,E])=>`${N}: ${(E==null?void 0:E.message)||E}`).join(" | "):"";showToast(((v==null?void 0:v.message)||"Error guardando acta")+(A?` (${A})`:""),"error")}})}async function K(t,e="proyectos"){t.innerHTML='<div class="p-6 text-xs text-slate-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>',await dt(),e==="proyectos"?await lt(t):e==="presupuesto"?await V(t):e==="requisiciones"?await G(t):e==="actas"&&await D(t)}window.renderConstruccion=t=>K(t,"proyectos");window.renderConstPresupuestoPage=t=>K(t,"presupuesto");window.renderConstRequisicionesPage=t=>K(t,"requisiciones");window.renderConstActasPage=t=>K(t,"actas");export{K as renderConstruccion};
