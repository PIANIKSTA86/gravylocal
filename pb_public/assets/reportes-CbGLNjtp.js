let Me=null;const ca=6e4,mo={fob:"Proveedor Exterior",freight:"Naviera / Flete Int.",insurance:"Seguro Internacional",customs:"Aduana / DIAN / SIA",arancel:"Aduana / Tributos",local_carrier:"Transporte Local",local_other:"Operador Portuario / Otros",bank_fees:"Comisión Bancaria / SWIFT"};function xe(t){return typeof window.esc=="function"?window.esc(t??""):String(t??"").replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[r]||r)}function se(t){return typeof window.fmt=="function"?window.fmt(t||0):"$ "+Math.round(t||0).toLocaleString("es-CO")}function bo(t,r=2){return typeof window.fmtN=="function"?window.fmtN(t||0,r):Number(t||0).toLocaleString("es-CO",{minimumFractionDigits:r,maximumFractionDigits:r})}async function Ge(t=!1){if(!t&&Me&&Date.now()-Me.fetchedAt<ca)return Me;const r=window.pb,[c,v,d,T]=await Promise.all([r.listAll("imports",{expand:"supplier_id",sort:"-date_created"}),r.listAll("tx_lines",{filter:'import_id != ""',expand:"tx_id,tx_id.tx_type_id,third_party_id,tx_id.third_party_id,account_id",ignoreBranch:!0,ignoreCostCenter:!0}).catch(()=>[]),r.listAll("transactions",{filter:'import_id != "" && status != "cancelled" && status != "voided"',expand:"tx_type_id,third_party_id",ignoreBranch:!0}).catch(()=>[]),r.listAll("import_invoices",{expand:"supplier_id"}).catch(()=>[])]);return Me={fetchedAt:Date.now(),imports:c||[],txLines:v||[],transactions:d||[],invoices:T||[]},Me}function da(t,r){const c=(E,m)=>{const n=r.filter(s=>s.import_concept===E&&s.import_concept!=="capitalization"&&s.import_concept!=="payment");if(n.length>0){const s=n.reduce((e,i)=>e+(Number(i.debit||0)-Number(i.credit||0)),0);if(s>0)return s}if(t.stage_expenses){let s=t.stage_expenses;if(typeof s=="string")try{s=JSON.parse(s)}catch{s={}}const i=(Array.isArray(s==null?void 0:s[E])?s[E]:s!=null&&s[E]?[s[E]]:[]).reduce((p,u)=>p+Number(u.amount||u.cost||0)*Number(u.trm||1),0);if(i>0)return i}return m},v=Number(t.exchange_rate)||1,d=c("fob",(Number(t.fob_total)||0)*v),T=c("freight",(Number(t.freight_cost)||0)*(Number(t.freight_exchange_rate)||v)),N=c("insurance",(Number(t.insurance_cost)||0)*(Number(t.insurance_exchange_rate)||v)),D=c("customs",Number(t.gastos_nacionalizacion)||0),F=c("arancel",Number(t.arancel_total)||0),g=c("local_carrier",(Number(t.transporte_nacional)||0)*(Number(t.local_carrier_trm)||1)),l=c("local_other",(Number(t.otros_gastos)||0)*(Number(t.local_other_trm)||1)),f=c("bank_fees",(Number(t.bank_fees_cost)||0)*(Number(t.bank_fees_trm)||1)),y=T+N,o=D+F,L=g+l+f,_=d+y+o+L,w=Number(t.total)>0?Number(t.total):_;return{fobCop:d,cifExpensesCop:y,aduanaCop:o,localCop:L,bankFeesCop:f,landedCop:w}}function yo(){return document.getElementById("report-view-modal")||document.getElementById("report-view")}function vo(){const t=new Date,r=t.getFullYear(),c=t.toISOString().slice(0,10);return{from:`${r}-01-01`,to:c}}function $o(t,r,c,v){var T;const d=window.open("","_blank","width=1100,height=800");if(!d){(T=window.showToast)==null||T.call(window,"Habilita las ventanas emergentes para exportar a PDF.","warning");return}d.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>${xe(t)}</title>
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
          <h1>${xe(t)}</h1>
          <p>${xe(r)}</p>
        </div>
        <div style="text-align:right;color:#64748B;font-size:10px;">Generado: ${new Date().toLocaleString("es-CO")}</div>
      </div>
      <div class="kpis">${c}</div>
      ${v}
      <div class="no-print"><button class="btn-print" onclick="window.print()">Imprimir / Guardar PDF</button></div>
    </body>
    </html>
  `),d.document.close()}async function _o(){var F,g,l;const t=yo();if(!t)return;const{from:r,to:c}=vo();t.innerHTML='<div class="p-8 text-center text-slate-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando consolidado de importaciones...</div>';let v;try{v=await Ge(!1)}catch(f){t.innerHTML=`<div class="p-6 text-center text-rose-600">Error cargando datos: ${xe(f.message)}</div>`;return}const d=new Map;v.txLines.forEach(f=>{f.import_id&&(d.has(f.import_id)||d.set(f.import_id,[]),d.get(f.import_id).push(f))});const T=v.imports.map(f=>{var E,m;const y=da(f,d.get(f.id)||[]),o=Number(f.exchange_rate)||0,L=Number(f.dian_trm)||0,_=o>0&&L>0?(L-o)/o*100:0,w=y.fobCop>0?y.landedCop/y.fobCop:0;return{...f,...y,dianTrm:L,trmDevPct:_,factorNac:w,supplierName:((m=(E=f.expand)==null?void 0:E.supplier_id)==null?void 0:m.name)||(f.is_consolidated?"Consolidada (Multi-Prov.)":"—")}});t.innerHTML=`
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
          <input type="date" id="imp-r11-from" class="form-input text-xs py-1 h-8" value="${r}">
        </div>
        <div>
          <label class="form-label text-[11px] font-bold">Hasta</label>
          <input type="date" id="imp-r11-to" class="form-input text-xs py-1 h-8" value="${c}">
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
  `;let N=[];const D=()=>{var I,b,G,B,x;const f=((I=document.getElementById("imp-r11-date-field"))==null?void 0:I.value)||"date_created",y=((b=document.getElementById("imp-r11-from"))==null?void 0:b.value)||"",o=((G=document.getElementById("imp-r11-to"))==null?void 0:G.value)||"",L=((B=document.getElementById("imp-r11-status"))==null?void 0:B.value)||"ACTIVOS",_=(((x=document.getElementById("imp-r11-q"))==null?void 0:x.value)||"").toLowerCase().trim();N=T.filter(k=>{if(L==="ACTIVOS"&&k.status==="anulado"||L!=="ACTIVOS"&&L!=="ALL"&&k.status!==L)return!1;const H=String(k[f]||"").slice(0,10);return!(y&&(!H||H<y)||o&&(!H||H>o)||_&&!`${k.number||""} ${k.supplierName||""} ${k.bl_awb||""}`.toLowerCase().includes(_))});const w=N.reduce((k,H)=>k+H.fobCop,0),E=N.reduce((k,H)=>k+H.cifExpensesCop,0),m=N.reduce((k,H)=>k+H.aduanaCop,0),n=N.reduce((k,H)=>k+H.localCop,0),s=N.reduce((k,H)=>k+H.landedCop,0),e=N.reduce((k,H)=>k+(Number(H.containers_total)||0),0),i=w>0?s/w:0,p=document.getElementById("imp-r11-kpis");p&&(p.innerHTML=`
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Expedientes / Contenedores</div>
          <div class="text-xl font-extrabold text-purple-950 font-mono mt-1">${N.length} <span class="text-xs font-semibold text-slate-500">(${e} cont.)</span></div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total FOB (COP)</div>
          <div class="text-xl font-extrabold text-slate-900 font-mono mt-1">${se(w)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total Landed Cost (COP)</div>
          <div class="text-xl font-extrabold text-blue-900 font-mono mt-1">${se(s)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Factor Nacionalización Prom.</div>
          <div class="text-xl font-extrabold text-emerald-700 font-mono mt-1">${i.toFixed(2)}× <span class="text-[11px] font-semibold text-slate-500">(+${w>0?((s-w)/w*100).toFixed(1):"0.0"}%)</span></div>
        </div>
      `);const u=document.getElementById("imp-r11-tbody");u&&(u.innerHTML=N.length?N.map(k=>`
        <tr>
          <td class="font-mono font-bold text-indigo-700">${xe(k.number)}</td>
          <td class="font-mono">${xe((k.date_created||"").slice(0,10)||"—")}</td>
          <td class="font-mono">${xe((k.dian_levante_date||"").slice(0,10)||"—")}</td>
          <td class="font-medium">${xe(k.supplierName)}</td>
          <td><span class="badge badge-gray text-[10px]">${xe(k.status)}</span></td>
          <td class="text-right font-mono">${bo(k.exchange_rate||0,2)}</td>
          <td class="text-right font-mono">${k.dianTrm>0?bo(k.dianTrm,2):"—"}</td>
          <td class="text-right font-mono ${k.trmDevPct>1?"text-rose-600 font-bold":k.trmDevPct<-1?"text-emerald-700 font-bold":"text-slate-500"}">
            ${k.dianTrm>0?`${k.trmDevPct>=0?"+":""}${k.trmDevPct.toFixed(2)}%`:"—"}
          </td>
          <td class="text-right font-mono">${se(k.fobCop)}</td>
          <td class="text-right font-mono">${se(k.cifExpensesCop)}</td>
          <td class="text-right font-mono">${se(k.aduanaCop)}</td>
          <td class="text-right font-mono">${se(k.localCop)}</td>
          <td class="text-right font-mono font-bold text-blue-900">${se(k.landedCop)}</td>
          <td class="text-right font-mono font-bold">${k.factorNac>0?k.factorNac.toFixed(2)+"×":"—"}</td>
        </tr>
      `).join(""):'<tr><td colspan="14" class="text-center py-8 text-slate-400">No hay importaciones en el rango seleccionado.</td></tr>');const R=document.getElementById("imp-r11-tfoot");R&&(R.innerHTML=N.length?`
        <tr>
          <td colspan="8" class="text-right uppercase text-[11px]">Totales Consolidados (${N.length}):</td>
          <td class="text-right font-mono">${se(w)}</td>
          <td class="text-right font-mono">${se(E)}</td>
          <td class="text-right font-mono">${se(m)}</td>
          <td class="text-right font-mono">${se(n)}</td>
          <td class="text-right font-mono text-blue-950">${se(s)}</td>
          <td class="text-right font-mono">${i.toFixed(2)}×</td>
        </tr>
      `:"")};["imp-r11-date-field","imp-r11-from","imp-r11-to","imp-r11-status","imp-r11-q"].forEach(f=>{const y=document.getElementById(f);y==null||y.addEventListener(f==="imp-r11-q"?"input":"change",D)}),(F=document.getElementById("imp-r11-refresh"))==null||F.addEventListener("click",async()=>{await Ge(!0),_o()}),(g=document.getElementById("imp-r11-excel"))==null||g.addEventListener("click",()=>{var L;const f=window.XLSX;if(!f){(L=window.showToast)==null||L.call(window,"Librería XLSX no disponible.","error");return}const y=N.map(_=>({Numero:_.number,Fecha_Creacion:(_.date_created||"").slice(0,10),Fecha_Levante:(_.dian_levante_date||"").slice(0,10),Proveedor:_.supplierName,Estado:_.status,Divisa:_.currency,TRM_Base:_.exchange_rate||0,TRM_DIAN:_.dianTrm||0,Desviacion_TRM_Pct:Number(_.trmDevPct.toFixed(2)),FOB_COP:Math.round(_.fobCop),Flete_Seguro_COP:Math.round(_.cifExpensesCop),Aduana_Arancel_COP:Math.round(_.aduanaCop),Gastos_Locales_COP:Math.round(_.localCop),Landed_Total_COP:Math.round(_.landedCop),Factor_Nacionalizacion:Number(_.factorNac.toFixed(3)),Contenedores:_.containers_total||0})),o=f.utils.book_new();f.utils.book_append_sheet(o,f.utils.json_to_sheet(y),"Consolidado_Landed"),f.writeFile(o,`Consolidado_Importaciones_${new Date().toISOString().slice(0,10)}.xlsx`)}),(l=document.getElementById("imp-r11-pdf"))==null||l.addEventListener("click",()=>{var _,w,E,m;const f=((_=document.getElementById("imp-r11-kpis"))==null?void 0:_.innerHTML.replace(/imp-kpi-card/g,"kpi"))||"",y=((w=document.getElementById("imp-r11-table"))==null?void 0:w.outerHTML)||"",o=((E=document.getElementById("imp-r11-from"))==null?void 0:E.value)||"",L=((m=document.getElementById("imp-r11-to"))==null?void 0:m.value)||"";$o("Consolidado de Costo Landed y Desviación TRM",`Periodo: ${o||"Inicio"} a ${L||"Hoy"}`,f,y)}),D()}async function wo(){var N,D,F;const t=yo();if(!t)return;const{from:r,to:c}=vo();t.innerHTML='<div class="p-8 text-center text-slate-400"><i class="fas fa-spinner fa-spin mr-2"></i>Consolidando cartera y pagos por tercero...</div>';let v;try{v=await Ge(!1)}catch(g){t.innerHTML=`<div class="p-6 text-center text-rose-600">Error cargando datos: ${xe(g.message)}</div>`;return}t.innerHTML=`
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
          <input type="date" id="imp-r12-from" class="form-input text-xs py-1 h-8" value="${r}">
        </div>
        <div>
          <label class="form-label text-[11px] font-bold">Hasta</label>
          <input type="date" id="imp-r12-to" class="form-input text-xs py-1 h-8" value="${c}">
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
  `;let d=[];const T=()=>{var b,G,B,x,k,H;const g=((b=document.getElementById("imp-r12-date-field"))==null?void 0:b.value)||"date_created",l=((G=document.getElementById("imp-r12-from"))==null?void 0:G.value)||"",f=((B=document.getElementById("imp-r12-to"))==null?void 0:B.value)||"",y=((x=document.getElementById("imp-r12-status"))==null?void 0:x.value)||"ACTIVOS",o=(((k=document.getElementById("imp-r12-q"))==null?void 0:k.value)||"").toLowerCase().trim(),L=!!((H=document.getElementById("imp-r12-only-due"))!=null&&H.checked),_=new Set,w=new Map;v.imports.forEach(A=>{if(y==="ACTIVOS"&&A.status==="anulado"||y!=="ACTIVOS"&&y!=="ALL"&&A.status!==y)return;const S=String(A[g]||"").slice(0,10);l&&(!S||S<l)||f&&(!S||S>f)||(_.add(A.id),w.set(A.id,A.number||A.id))});const E=new Map,m=(A,S)=>{const U=(A==null?void 0:A.id)||"",P=String((A==null?void 0:A.doc_number)||(A==null?void 0:A.nit)||"").trim(),h=P?P.split("-")[0].replace(/[^0-9A-Za-z]/g,""):"",j=String((A==null?void 0:A.name)||S||"Tercero").trim(),O=U||(h?`nit_${h}`:`name_${j.toUpperCase()}`);return E.has(O)||E.set(O,{key:O,name:j,doc:P||"—",roles:new Set,imports:new Set,nextDue:"",caused:0,paid:0}),E.get(O)};v.invoices.forEach(A=>{var h;if(!_.has(A.import_id))return;const S=(h=A.expand)==null?void 0:h.supplier_id,U=m(S,"Proveedor Exterior");U.roles.add("Proveedor Exterior"),U.imports.add(w.get(A.import_id)||A.import_id);const P=String(A.payment_due_date||"").slice(0,10);P&&(!U.nextDue||P<U.nextDue)&&(U.nextDue=P)});const n=new Set;v.txLines.forEach(A=>{var P,h,j,O;if(!_.has(A.import_id)||A.import_concept==="capitalization")return;const S=((P=A.expand)==null?void 0:P.third_party_id)||((O=(j=(h=A.expand)==null?void 0:h.tx_id)==null?void 0:j.expand)==null?void 0:O.third_party_id),U=m(S,"Tercero");if(U.imports.add(w.get(A.import_id)||A.import_id),A.import_concept==="payment")A.tx_id&&n.add(A.tx_id),U.paid+=Math.max(Number(A.debit||0),Number(A.credit||0));else{const M=Number(A.debit||0)-Number(A.credit||0);U.caused+=M,mo[A.import_concept]&&U.roles.add(mo[A.import_concept])}}),v.transactions.forEach(A=>{var h,j,O;if(!_.has(A.import_id)||n.has(A.id))return;const S=((j=(h=A.expand)==null?void 0:h.tx_type_id)==null?void 0:j.code)||"";if(S!=="CE"&&S!=="NA")return;const U=Number(A.total||0);if(U<=0)return;const P=m((O=A.expand)==null?void 0:O.third_party_id,"Beneficiario Pago");P.imports.add(w.get(A.import_id)||A.import_id),P.paid+=U}),d=Array.from(E.values()).map(A=>{const S=Math.max(0,A.caused-A.paid),U=A.caused>0?Math.min(100,Math.round(A.paid/A.caused*100)):A.paid>0?100:0;return{...A,rolesText:Array.from(A.roles).join(", ")||"Gasto / Pago",importsCount:A.imports.size,balance:S,pct:U}}).filter(A=>A.caused!==0||A.paid!==0).filter(A=>!L||A.balance>0).filter(A=>!o||`${A.name} ${A.doc} ${A.rolesText}`.toLowerCase().includes(o)).sort((A,S)=>S.balance-A.balance||S.caused-A.caused);const s=d.reduce((A,S)=>A+S.caused,0),e=d.reduce((A,S)=>A+S.paid,0),i=d.reduce((A,S)=>A+S.balance,0),p=s>0?Math.min(100,Math.round(e/s*100)):0,u=document.getElementById("imp-r12-kpis");u&&(u.innerHTML=`
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total Causado (COP)</div>
          <div class="text-xl font-extrabold text-slate-900 font-mono mt-1">${se(s)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total Pagado (COP)</div>
          <div class="text-xl font-extrabold text-emerald-700 font-mono mt-1">${se(e)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Saldo Pendiente (COP)</div>
          <div class="text-xl font-extrabold ${i>0?"text-amber-700":"text-emerald-700"} font-mono mt-1">${se(i)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Ejecución de Pagos</div>
          <div class="text-xl font-extrabold text-indigo-700 font-mono mt-1">${p}% <span class="text-xs font-semibold text-slate-500">(${d.length} terceros)</span></div>
        </div>
      `);const R=document.getElementById("imp-r12-tbody");R&&(R.innerHTML=d.length?d.map(A=>`
        <tr>
          <td class="font-bold text-slate-800">${xe(A.name)}</td>
          <td class="font-mono text-slate-500">${xe(A.doc)}</td>
          <td class="text-[11px] text-slate-600">${xe(A.rolesText)}</td>
          <td class="text-center font-mono font-bold">${A.importsCount}</td>
          <td class="font-mono ${A.nextDue?"text-amber-700 font-bold":"text-slate-400"}">${xe(A.nextDue||"—")}</td>
          <td class="text-right font-mono">${se(A.caused)}</td>
          <td class="text-right font-mono text-emerald-700 font-semibold">${se(A.paid)}</td>
          <td class="text-right font-mono font-bold ${A.balance>0?"text-amber-700":"text-slate-400"}">${se(A.balance)}</td>
          <td class="text-right font-mono font-bold">${A.pct}%</td>
        </tr>
      `).join(""):'<tr><td colspan="9" class="text-center py-8 text-slate-400">Sin movimientos de terceros en el rango seleccionado.</td></tr>');const I=document.getElementById("imp-r12-tfoot");I&&(I.innerHTML=d.length?`
        <tr>
          <td colspan="5" class="text-right uppercase text-[11px]">Totales Consolidados (${d.length} terceros):</td>
          <td class="text-right font-mono">${se(s)}</td>
          <td class="text-right font-mono text-emerald-700">${se(e)}</td>
          <td class="text-right font-mono text-amber-800">${se(i)}</td>
          <td class="text-right font-mono">${p}%</td>
        </tr>
      `:"")};["imp-r12-date-field","imp-r12-from","imp-r12-to","imp-r12-status","imp-r12-q","imp-r12-only-due"].forEach(g=>{const l=document.getElementById(g);l==null||l.addEventListener(g==="imp-r12-q"?"input":"change",T)}),(N=document.getElementById("imp-r12-refresh"))==null||N.addEventListener("click",async()=>{await Ge(!0),wo()}),(D=document.getElementById("imp-r12-excel"))==null||D.addEventListener("click",()=>{var y;const g=window.XLSX;if(!g){(y=window.showToast)==null||y.call(window,"Librería XLSX no disponible.","error");return}const l=d.map(o=>({Tercero:o.name,NIT_Doc:o.doc,Roles:o.rolesText,Expedientes:o.importsCount,Proximo_Vencimiento:o.nextDue||"",Total_Causado_COP:Math.round(o.caused),Total_Pagado_COP:Math.round(o.paid),Saldo_Pendiente_COP:Math.round(o.balance),Porcentaje_Pago:o.pct})),f=g.utils.book_new();g.utils.book_append_sheet(f,g.utils.json_to_sheet(l),"Cartera_Terceros_Imp"),g.writeFile(f,`Cartera_Importaciones_Terceros_${new Date().toISOString().slice(0,10)}.xlsx`)}),(F=document.getElementById("imp-r12-pdf"))==null||F.addEventListener("click",()=>{var o,L,_,w;const g=((o=document.getElementById("imp-r12-kpis"))==null?void 0:o.innerHTML.replace(/imp-kpi-card/g,"kpi"))||"",l=((L=document.getElementById("imp-r12-table"))==null?void 0:L.outerHTML)||"",f=((_=document.getElementById("imp-r12-from"))==null?void 0:_.value)||"",y=((w=document.getElementById("imp-r12-to"))==null?void 0:w.value)||"";$o("Estado de Cartera y Pagos por Tercero (Importaciones)",`Periodo: ${f||"Inicio"} a ${y||"Hoy"}`,g,l)}),T()}let _t={accounts:null,saldos:null,transactions:null,txLines:null,thirdParties:null,bookType:localStorage.getItem("report_book_type")||"niif",portfolioCache:{}};function ge(){const t=localStorage.getItem("active_branch_id")||"TODAS",r=localStorage.getItem("active_cost_center_id")||"TODOS",c=_t.bookType||localStorage.getItem("report_book_type")||"niif";let v="";return t!=="TODAS"&&t!=="ALL"&&(v+=`&branch_id=${encodeURIComponent(t)}`),r!=="TODOS"&&r!=="ALL"&&(v+=`&cost_center_id=${encodeURIComponent(r)}`),v+=`&book_type=${encodeURIComponent(c)}`,v}function pa(t,r,c,v){if(!t||!r||!c)return;const d=N=>{var D;(D=t.parentElement)!=null&&D.contains(N.target)||(c.style.display="none")};document.addEventListener("click",d);const T=(N="")=>{const D=N.toLowerCase().split(/\s+/).filter(Boolean),F=v.filter(g=>{const l=`${g.code||""} ${g.name||""}`.toLowerCase();return D.every(f=>l.includes(f))}).slice(0,30);if(!F.length){c.innerHTML='<div class="px-3 py-2 text-xs text-gray-400">Sin resultados</div>';return}c.innerHTML=F.map(g=>`
      <button type="button" data-account-id="${window.esc(g.id)}" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer;border-bottom:1px solid #F1F5F9">
        <div style="font-weight:600">${window.esc(g.code||"")}</div>
        <div style="font-size:12px;color:#6B7280">${window.esc(g.name||"")}</div>
      </button>
    `).join("")};t.onfocus=()=>{T(t.value),c.style.display="block",t.select()},t.oninput=()=>{r.value="",T(t.value),c.style.display="block"},t.onblur=()=>setTimeout(()=>{c.style.display="none"},150),c.onmousedown=N=>N.preventDefault(),c.onclick=N=>{const D=N.target.closest("[data-account-id]");if(!D)return;const F=D.getAttribute("data-account-id")||"";r.value=F;const g=v.find(l=>l.id===F);t.value=g?`${g.code} - ${g.name}`:"",c.style.display="none"},window.initKeyboardAutocomplete({input:t,results:c,itemSelector:"[data-account-id]"})}function je(t,r,c,v){if(!t||!r||!c)return;const d=N=>{var D;(D=t.parentElement)!=null&&D.contains(N.target)||(c.style.display="none")};document.addEventListener("click",d);const T=(N="")=>{const D=N.toLowerCase().split(/\s+/).filter(Boolean),F=v.filter(g=>{const l=`${g.doc_number||""} ${g.name||""}`.toLowerCase();return D.every(f=>l.includes(f))}).slice(0,30);if(!F.length){c.innerHTML='<div class="px-3 py-2 text-xs text-gray-400">Sin resultados</div>';return}c.innerHTML=F.map(g=>`
      <button type="button" data-third-id="${window.esc(g.id)}" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer;border-bottom:1px solid #F1F5F9">
        <div style="font-weight:600">${window.esc(g.doc_number||"SIN DOC")}</div>
        <div style="font-size:12px;color:#6B7280">${window.esc(g.name||"")}</div>
      </button>
    `).join("")};t.onfocus=()=>{T(t.value),c.style.display="block",t.select()},t.oninput=()=>{r.value="",T(t.value),c.style.display="block"},t.onblur=()=>setTimeout(()=>{c.style.display="none"},150),c.onmousedown=N=>N.preventDefault(),c.onclick=N=>{const D=N.target.closest("[data-third-id]");if(!D)return;const F=D.getAttribute("data-third-id")||"";r.value=F;const g=v.find(l=>l.id===F);t.value=g?`${g.doc_number||""} - ${g.name}`:"",c.style.display="none"},window.initKeyboardAutocomplete({input:t,results:c,itemSelector:"[data-third-id]"})}async function ua(t){const r=pb.baseUrl||"",c=Date.now(),v=c-(_t.cachedAt||0)>6e4;(_t.cachedBaseUrl!==r||v)&&(_t.accounts=null,_t.saldos=null,_t.transactions=null,_t.txLines=null,_t.thirdParties=null,_t.portfolioCache={},_t.cachedBaseUrl=r,_t.cachedAt=c),t.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">Módulo de Reportes</h3>
        ${(window.gravyInfoTip||(()=>""))({title:"Reportes Financieros y Tributarios",normative:"NIIF · Libro Local Fiscal · DIAN",whatIs:"Centro de generación de estados financieros, libros auxiliares, cartera, impuestos e inventarios.",purpose:"Consultar cifras bajo demanda comparando Libro NIIF vs Libro Local Fiscal.",howItWorks:"Elige el libro contable en la cabecera, selecciona el reporte deseado y define el rango de fechas."})}
      </div>
      <div class="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-xl border shadow-sm" style="border-color:#E2E8F0">
        <label for="global-report-book-type" class="text-xs font-bold text-gray-700 flex items-center gap-1.5">
          <i class="fas fa-book-bookmark text-indigo-600"></i> Libro Contable:
        </label>
        <select id="global-report-book-type" class="form-input text-xs font-semibold py-1 px-2 border-0 bg-transparent focus:ring-0 cursor-pointer" style="min-width: 175px;">
          <option value="niif" ${_t.bookType==="niif"?"selected":""}>📘 Libro NIIF (Financiero)</option>
          <option value="local" ${_t.bookType==="local"?"selected":""}>📙 Libro Local (Fiscal)</option>
          <option value="all" ${_t.bookType==="all"?"selected":""}>📚 Multilibro (Todos)</option>
        </select>
      </div>
    </div>

    <!-- Categoría 1: Financieros & Contables -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-calculator"></i> Financieros y Contables
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-financial">
        ${Rt("trial","Balance de Prueba","Saldos débitos y créditos por cuenta.")}
        ${Rt("income","Estado de Resultados","Ingresos, gastos y utilidad neta.")}
        ${Rt("position","Estado de Situación Financiera","Activos, pasivos y patrimonio (Balance General).")}
        ${Rt("journal","Libro Diario","Detalle cronológico de movimientos contables.")}
        ${Rt("aux","Libro Auxiliar","Movimientos por Cuenta y Tercero o Tercero y Cuenta.")}
        ${Rt("cash-flow","Flujo de Caja","Detalle de ingresos y egresos de efectivo (Método Directo).")}
        ${Rt("financial-analysis","Análisis Financiero","Análisis integrado de cartera, flujo de caja y ejecución presupuestal con gráficos SVG.")}
        ${Rt("financial-notes","Notas a los Estados Financieros","Redacte y gestione las revelaciones vinculadas a cada número de nota del ESF y ER.")}
        ${Rt("cost-centers","Balance por Centro de Costo","Saldos débitos, créditos y saldo neto agrupados por centro de costo.")}
      </div>
    </div>

    <!-- Categoría 2: Ventas y Cartera -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-chart-line"></i> Ventas y Cartera
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-sales">
        ${Rt("ventas-emision","Reporte de Ventas por Emisión","Consulta ventas detalladas agrupadas por POS, Factura Estándar o Pedidos.")}
        ${Rt("ventas-vendedor","Reporte de Ventas por Vendedor","Detalle y acumulados de ventas agrupados por vendedor o asesor comercial.")}
        ${Rt("ventas-productos","Reporte de Ventas por Producto (Acumulado)","Consulta los productos vendidos acumulados en un rango de fechas por caja y tipo de emisión.")}
        ${Rt("ventas-calor","Horarios de Calor de Ventas","Visualiza el volumen y valor de ventas agrupado por hora del día y día de la semana para identificar horas pico.")}
        ${Rt("ar-bal","Saldos Cuentas por Cobrar","Pendientes por tercero y cuenta de cartera.")}
        ${Rt("ap-bal","Saldos Cuentas por Pagar","Pendientes por tercero y cuenta por pagar.")}
        ${Rt("aging","Cartera por Edades","Tramos 0-30-60-90+ para clientes o proveedores.")}
        ${Rt("historial-pagos","Historial de Pagos de Cartera","Detalle cronológico de abonos y pagos recibidos de un cliente en un rango de fechas.")}
        ${Rt("estado-cuenta-tercero","Estado de Cuenta por Tercero","Consulta detallada de saldos iniciales, movimientos del período y saldo acumulado por tercero y lapso de tiempo.")}
      </div>
    </div>

    <!-- Categoría 3: Impuestos y Certificaciones -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-file-invoice-dollar"></i> Impuestos y Certificaciones
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-taxes">
        ${Rt("iva","Reporte de IVA","Consulta IVA generado vs descontable con cuentas configurables.")}
        ${Rt("retenciones","Reporte de Retenciones","Consulta retenciones practicadas y a favor por cuenta.")}
        ${Rt("ret-cert","Certificados de Retención","Generar certificados de retención (ReteFuente, ReteIVA, ReteICA) para proveedores.")}
        ${Rt("paz-salvo","Certificado de Paz y Salvo","Generar certificado de paz y salvo de cartera para clientes.")}
      </div>
    </div>

    <!-- Categoría 4: Auditoría y Gestión -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-shield-alt"></i> Auditoría y Gestión
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-audit">
        ${Rt("consecutive-audit","Auditoría de Consecutivos","Verifica la secuencia de numeración de comprobantes en un período: detecta faltantes y descuadres.")}
        ${Rt("budget-execution","Ejecución Presupuestal Detallada","Seguimiento mensual detallado y transacciones de la ejecución presupuestal.")}
      </div>
    </div>

    <!-- Categoría 5: Inventarios y Almacén -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-boxes-stacked"></i> Inventarios y Almacén
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-inventory">
        ${Rt("inv-general","Reporte General de Inventarios y Ficha Maestra","Consolidado valorizado con costos CPP/último, desglose por bodega, condiciones especiales y exportación integral.")}
        ${Rt("inv-comparativo","Comparativo de Existencias","Matriz de existencias cruzadas por producto entre todas las bodegas creadas.")}
        ${Rt("inv-conteo","Listado para Conteo Físico","Planilla de auditoría para toma física de inventario en campo (modalidad ciega o con saldo).")}
        ${Rt("inv-precios","Lista de Precios Vigentes","Consulta y exportación de precios de venta (Precio base, Lista 2 y Lista 3).")}
        ${Rt("inv-alertas","Alertas de Stock Mínimo y Máximo","Control de puntos de reorden, reposición requerida y sobreabastecimiento.")}
        ${Rt("inv-rotacion","Análisis de Rotación de Inventarios","Indicadores de rotación y días promedio de permanencia por referencia.")}
      </div>
    </div>

    <!-- Categoría 6: Nómina y Talento Humano -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-users-line"></i> Nómina y Talento Humano
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4" id="report-cards-payroll">
        ${Rt("nom-sabana","Sábana de Nómina","Detalle periódico y acumulado de devengados, deducciones y neto a pagar por colaborador.")}
        ${Rt("nom-provisiones","Provisiones y Aportes Patronales","Cálculo de prestaciones sociales (Cesantías, Primas, Vacaciones) y aportes de seguridad social/parafiscales.")}
        ${Rt("nom-novedades","Historial de Novedades y Horas Extras","Registro detallado de horas extras, recargos nocturnos, incapacidades y licencias tramitadas.")}
        ${Rt("nom-dian","Auditoría Nómina Electrónica DIAN","Consolidado de volantes emitidos, consecutivos, estados DIAN, CUNEs y respuestas de validación.")}
      </div>
    </div>

    <!-- Categoría 7: Importaciones y Comercio Exterior -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-ship"></i> Importaciones y Comercio Exterior
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-imports">
        ${Rt("imp-landed-consolidado","Consolidado Anual / Rango de Costo Landed y TRM","Evaluación de costos FOB, fletes, aduana, gastos locales, factor de nacionalización y desviación TRM.")}
        ${Rt("imp-cartera-terceros","Cartera y Ejecución de Pagos por Tercero (Imp.)","Seguimiento de obligaciones causadas, pagos realizados, vencimientos y saldos por proveedor y agente.")}
      </div>
    </div>`;const d={"nom-sabana":()=>Mt("Sábana de Nómina (Devengados y Deducciones)",()=>ta()),"nom-provisiones":()=>Mt("Consolidado de Provisiones y Aportes Patronales",()=>ea()),"nom-novedades":()=>Mt("Historial de Novedades y Horas Extras",()=>oa()),"nom-dian":()=>Mt("Auditoría de Nómina Electrónica ante la DIAN",()=>aa()),trial:()=>Mt("Balance de Prueba",()=>Eo()),income:()=>Mt("Estado de Resultados",()=>To()),position:()=>Mt("Estado de Situación Financiera",()=>No()),"cost-centers":()=>Mt("Balance por Centro de Costo",()=>Xo()),journal:()=>Mt("Libro Diario",()=>Ao()),aux:()=>Mt("Libro Auxiliar",()=>Do()),"ar-bal":()=>Mt("Saldos Cuentas por Cobrar",()=>to("cxc")),"ap-bal":()=>Mt("Saldos Cuentas por Pagar",()=>to("cxp")),aging:()=>Mt("Cartera por Edades",()=>Co()),"ret-cert":()=>Mt("Certificados de Retención",()=>ao()),"paz-salvo":()=>Mt("Certificado de Paz y Salvo de Cartera",()=>so()),"historial-pagos":()=>Mt("Historial de Pagos de Cartera de un Cliente",()=>Io()),iva:()=>Mt("Reporte de IVA",()=>ko()),retenciones:()=>Mt("Reporte de Retenciones",()=>Bo()),"cash-flow":()=>Mt("Reporte de Flujo de Caja",()=>Wo()),"financial-analysis":()=>Mt("Análisis Financiero Integrado",()=>Uo()),"ventas-emision":()=>Mt("Reporte de Ventas por Tipo de Emisión",()=>Oo()),"ventas-vendedor":()=>Mt("Reporte de Ventas por Vendedor",()=>Zo()),"ventas-productos":()=>Mt("Reporte de Ventas por Producto (Acumulado)",()=>Vo()),"ventas-calor":()=>Mt("Horarios de Calor de Ventas",()=>jo()),"budget-execution":()=>Mt("Ejecución Presupuestal Detallada",()=>Yo()),"financial-notes":()=>Mt("Notas a los Estados Financieros",()=>Wa()),"consecutive-audit":()=>Mt("Auditoría de Consecutivos de Comprobantes",()=>Ha()),"estado-cuenta-tercero":()=>Mt("Estado de Cuenta por Tercero",()=>Qo()),"inv-general":()=>Mt("Reporte General de Inventarios",()=>ma()),"inv-comparativo":()=>Mt("Comparativo de Existencias entre Bodegas",()=>ba()),"inv-conteo":()=>Mt("Listado para Conteo Físico",()=>fa()),"inv-precios":()=>Mt("Lista de Precios Vigentes",()=>xa()),"inv-alertas":()=>Mt("Alertas de Stock Mínimo y Máximo",()=>ga()),"inv-rotacion":()=>Mt("Análisis de Rotación de Inventarios",()=>ha()),"imp-landed-consolidado":()=>Mt("Consolidado de Costo Landed y Desviación TRM",()=>_o()),"imp-cartera-terceros":()=>Mt("Estado de Cartera y Pagos por Tercero (Importaciones)",()=>wo())};t.addEventListener("click",D=>{const F=D.target.closest("[data-report-id]");if(!F)return;const g=F.getAttribute("data-report-id");g&&typeof d[g]=="function"&&(D.preventDefault(),d[g]())});const T=sessionStorage.getItem("gravy_open_report");T&&typeof d[T]=="function"&&(sessionStorage.removeItem("gravy_open_report"),setTimeout(()=>{d[T]()},120));const N=document.getElementById("global-report-book-type");N&&N.addEventListener("change",()=>{const D=N.value;_t.bookType=D,localStorage.setItem("report_book_type",D),_t.accounts=null,_t.saldos=null,_t.transactions=null,_t.txLines=null;const F=N.options[N.selectedIndex].text;typeof window.showToast=="function"&&window.showToast(`Libro activo actualizado a: ${F}`,"info")})}async function ma(){var N,D,F,g,l,f;const t=qt();if(!t)return;t.innerHTML=`
    <div class="space-y-4 text-left">
      <div class="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <!-- Fila 1: Filtros de Selección Principal -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
              <i class="fas fa-calendar-day mr-1 text-blue-600"></i>Fecha de Corte
            </label>
            <input type="date" id="rep-gen-date" class="form-input text-xs w-full font-medium" value="${todayStr()}">
          </div>
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
              <i class="fas fa-warehouse mr-1 text-amber-600"></i>Bodega
            </label>
            <select id="rep-gen-wh" class="form-input text-xs w-full font-medium">
              <option value="">— Todas las bodegas (Columnas dinámicas) —</option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
              <i class="fas fa-coins mr-1 text-emerald-600"></i>Tipo de Costeo (NIC 2)
            </label>
            <select id="rep-gen-cost" class="form-input text-xs w-full font-medium">
              <option value="promedio">Costo Promedio Ponderado (CPP - NIIF)</option>
              <option value="ultimo">Último Costo de Compra / Lista</option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">Categoría</label>
            <select id="rep-gen-cat" class="form-input text-xs w-full">
              <option value="">— Todas las categorías —</option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">Línea</label>
            <select id="rep-gen-line" class="form-input text-xs w-full">
              <option value="">— Todas las líneas —</option>
            </select>
          </div>
        </div>

        <!-- Fila 2: Conmutadores de Modo y Condiciones Especiales -->
        <div class="flex flex-wrap items-center justify-between gap-3 mt-3 pt-3 border-t border-gray-200">
          <div class="flex flex-wrap items-center gap-4 text-xs text-gray-700">
            <label class="flex items-center gap-2 cursor-pointer select-none">
              <input type="checkbox" id="rep-gen-include-zero" class="w-4 h-4 text-blue-600 rounded border-gray-300" checked>
              <span class="font-medium text-gray-800">Incluir referencias con saldo en cero</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer select-none bg-blue-50/70 border border-blue-200 px-2.5 py-1 rounded-lg text-blue-900">
              <input type="checkbox" id="rep-gen-detailed-view" class="w-4 h-4 text-blue-600 rounded border-blue-300">
              <span class="font-semibold"><i class="fas fa-sliders mr-1 text-blue-700"></i>Vista Detallada (Condiciones Especiales y Normativa)</span>
            </label>
          </div>

          <div class="flex items-center gap-2">
            <button type="button" id="btn-gen-inv" class="btn btn-primary text-xs px-4 py-2 flex items-center gap-1.5 shadow-sm">
              <i class="fas fa-arrows-rotate"></i> Generar Reporte
            </button>
            <button type="button" id="btn-exp-inv" class="btn btn-outline text-xs px-4 py-2 flex items-center gap-1.5 shadow-sm hover:border-emerald-600 hover:text-emerald-700" disabled title="Exporta todas las columnas del maestro de referencias, condiciones especiales y bodegas a Excel">
              <i class="fas fa-file-excel text-emerald-600"></i> Exportar Excel Integral
            </button>
            <button type="button" id="btn-print-inv" class="btn btn-outline text-xs px-4 py-2 flex items-center gap-1.5 shadow-sm" disabled>
              <i class="fas fa-print text-blue-600"></i> Imprimir
            </button>
          </div>
        </div>

        <!-- Fila 3: Buscador en tiempo real -->
        <div class="mt-3 pt-2">
          <div class="flex items-center gap-2 max-w-md">
            <i class="fas fa-search text-gray-400 text-xs"></i>
            <input type="text" id="rep-gen-filter" class="form-input text-xs w-full" placeholder="Filtrar por código, nombre, EAN, marca o proveedor...">
          </div>
        </div>
      </div>

      <div id="rep-gen-results">
        <div class="p-12 text-center text-gray-400">
          <i class="fas fa-boxes-stacked text-3xl mb-2 text-gray-300"></i>
          <p class="text-xs">Selecciona los criterios y haz clic en <strong>Generar Reporte</strong>.</p>
        </div>
      </div>
    </div>
  `;let r=[],c=[],v=[];try{const[y,o]=await Promise.all([API.getProducts({activeOnly:!1}),API.getWarehouses(!1)]);r=(o||[]).filter(n=>n.active!==!1);const L=$("#rep-gen-wh");L&&r.forEach(n=>{const s=document.createElement("option");s.value=n.id,s.textContent=`${n.name} (${n.code||"BOD"})`,L.appendChild(s)});const _=[...new Set(y.map(n=>n.categoria).filter(Boolean))].sort(),w=$("#rep-gen-cat");w&&_.forEach(n=>{const s=document.createElement("option");s.value=n,s.textContent=n,w.appendChild(s)});const E=[...new Set(y.map(n=>n.linea).filter(Boolean))].sort(),m=$("#rep-gen-line");m&&E.forEach(n=>{const s=document.createElement("option");s.value=n,s.textContent=n,m.appendChild(s)})}catch(y){console.warn("Error cargando filtros de inventario:",y)}const d=async()=>{var w;const y=$("#rep-gen-results"),o=$("#btn-exp-inv"),L=$("#btn-print-inv"),_=$("#btn-gen-inv");if(y){_&&(_.disabled=!0,_.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Generando...'),y.innerHTML=`
      <div class="p-12 text-center text-gray-500">
        <i class="fas fa-spinner fa-spin text-3xl text-blue-600 mb-3"></i>
        <p class="text-xs font-semibold text-gray-700">Calculando existencias por bodega y resolviendo condiciones especiales...</p>
        <p class="text-[11px] text-gray-400 mt-1">Auditando cuentas PUC, terceros de consignación y valorización NIIF</p>
      </div>
    `;try{const E=(getInputVal("rep-gen-date")||todayStr()).slice(0,10),m=E===todayStr(),n=getSelectVal("rep-gen-wh"),s=getSelectVal("rep-gen-cost"),e=getSelectVal("rep-gen-cat"),i=getSelectVal("rep-gen-line"),p=((w=$("#rep-gen-include-zero"))==null?void 0:w.checked)??!0,[u,R,I,b,G]=await Promise.all([pb.listAll("products",{filter:'type="BIEN"',sort:"code"}),API.getWarehouses(!1),m?API.getInventoryStock():API.getInventoryStockAsOf({asOfDate:E}),pb.listAll("accounts",{fields:"id,code,name"}).catch(()=>[]),pb.listAll("third_parties",{fields:"id,doc_number,name,commercial_name"}).catch(()=>[])]);r=(R||[]).filter(h=>h.active!==!1);const B=new Map;(b||[]).forEach(h=>B.set(h.id,`${h.code||""} - ${h.name||""}`.trim()));const x=new Map;(G||[]).forEach(h=>{const j=h.doc_number?`[${h.doc_number}] `:"";x.set(h.id,`${j}${h.name||h.commercial_name||""}`.trim())});const k=h=>{if(!h)return"—";const j=Array.isArray(h)?h[0]:h;return B.get(j)||"—"},H=h=>{if(!h)return"—";const j=Array.isArray(h)?h[0]:h;return x.get(j)||"—"},A=new Map,S=new Map;for(const h of I||[]){const j=h.product_id,O=h.warehouse_id,M=Number(h.qty_on_hand||0),V=Number(h.avg_cost||0);if(j&&O&&A.set(`${j}_${O}`,M),j){S.has(j)||S.set(j,{costSum:0,costCount:0,avgCost:0});const J=S.get(j);V>0&&(J.costSum+=M>0?V*M:V,J.costCount+=M>0?M:1,J.avgCost=V)}}let U=u;e&&(U=U.filter(h=>h.categoria===e)),i&&(U=U.filter(h=>h.linea===i));const P=U.map(h=>{const j=S.get(h.id)||{costSum:0,costCount:0,avgCost:0};let O=0;s==="promedio"?O=j.costCount>0?j.costSum/j.costCount:j.avgCost>0?j.avgCost:Number(h.cost_price||0):O=Number(h.cost_price||0),O=Math.round(O*100)/100;const M={};let V=0;r.forEach(X=>{const nt=A.get(`${h.id}_${X.id}`)||0;M[X.id]=nt,V+=nt});const J=n?M[n]||0:V,ot=Math.round(J*O*100)/100,et=Array.isArray(h.visto_bueno_entidad)?h.visto_bueno_entidad.join(", "):h.visto_bueno_entidad||"",ut=h.largo_cm||h.ancho_cm||h.alto_cm?`${h.largo_cm||0} x ${h.ancho_cm||0} x ${h.alto_cm||0} cm`:"—";return{id:h.id,code:h.code||"",name:h.name||"",description:h.description||"",ean_code:h.ean_code||"",unspsc_code:h.unspsc_code||"",unit:h.unit||"UND",categoria:h.categoria||"—",linea:h.linea||"—",marca:h.marca||"—",modelo:h.modelo||"—",whQty:M,totalQty:J,unitCost:O,totalVal:ot,base_price:Number(h.base_price||0),precio_venta_2:Number(h.precio_venta_2||0),precio_venta_3:Number(h.precio_venta_3||0),is_consigned:!!h.is_consigned,consignment_cost:Number(h.consignment_cost||0),consignment_supplier:H(h.consignment_supplier_id),track_lots:!!h.track_lots,track_pallets:!!h.track_pallets,is_combo:!!h.is_combo,posicion_arancelaria:h.posicion_arancelaria||"",arancel_rate:Number(h.arancel_rate_default||0),pais_origen:h.pais_origen||"",visto_bueno_required:!!h.visto_bueno_required,visto_bueno_entidad:et,registro_sanitario:h.registro_sanitario||"",iva_rate:h.iva_rate!==null&&h.iva_rate!==void 0?Number(h.iva_rate):0,inventory_account:k(h.inventory_account_id),cost_account:k(h.cost_account_id),income_account:k(h.income_account_id),presentacion:h.presentacion||"",und_empaque:Number(h.und_empaque||0),peso:Number(h.peso||0),peso_neto:Number(h.peso_neto||0),peso_bruto:Number(h.peso_bruto||0),cajas_en_pallet:Number(h.cajas_en_pallet||0),dimensiones:ut,stock_min:h.stock_min!==null&&h.stock_min!==void 0?Number(h.stock_min):null,stock_max:h.stock_max!==null&&h.stock_max!==void 0?Number(h.stock_max):null,active:h.active!==!1}});c=p?P:P.filter(h=>h.totalQty!==0),T(),o&&(o.disabled=!c.length),L&&(L.disabled=!c.length)}catch(E){y.innerHTML=`
        <div class="p-8 text-center text-red-500">
          <i class="fas fa-circle-exclamation mr-2 text-xl"></i>
          <p class="font-semibold mt-1">Error al compilar el reporte maestro:</p>
          <p class="text-xs text-gray-600 mt-1">${a(E.message)}</p>
        </div>
      `}finally{_&&(_.disabled=!1,_.innerHTML='<i class="fas fa-arrows-rotate"></i> Generar Reporte')}}},T=()=>{var i;const y=$("#rep-gen-results");if(!y)return;const o=(getInputVal("rep-gen-filter")||"").toLowerCase().trim(),L=((i=$("#rep-gen-detailed-view"))==null?void 0:i.checked)??!1,_=getSelectVal("rep-gen-wh"),w=_?r.filter(p=>p.id===_):r;v=o?c.filter(p=>p.code.toLowerCase().includes(o)||p.name.toLowerCase().includes(o)||p.ean_code.toLowerCase().includes(o)||p.marca.toLowerCase().includes(o)||p.consignment_supplier.toLowerCase().includes(o)):c;const E=v.reduce((p,u)=>p+u.totalQty,0),m=v.filter(p=>!p.is_consigned).reduce((p,u)=>p+u.totalVal,0),n=v.filter(p=>p.is_consigned),s=n.reduce((p,u)=>p+u.totalVal,0),e=v.filter(p=>p.track_lots).length;y.innerHTML=`
      <!-- Tarjetas KPI Resumen Ejecutivo / Contable -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <div class="bg-blue-50/70 border border-blue-200 rounded-xl p-3 text-left shadow-sm">
          <div class="text-[11px] font-bold text-blue-700 uppercase tracking-wider flex items-center justify-between">
            <span>Total Referencias</span>
            <i class="fas fa-barcode text-blue-400"></i>
          </div>
          <div class="text-xl font-extrabold text-blue-950 mt-1">${fmtN(v.length)}</div>
          <div class="text-[10px] text-blue-600 mt-0.5">${e} manejan lotes / vencimiento</div>
        </div>

        <div class="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 text-left shadow-sm">
          <div class="text-[11px] font-bold text-emerald-700 uppercase tracking-wider flex items-center justify-between">
            <span>Unidades en Existencia</span>
            <i class="fas fa-boxes-stacked text-emerald-400"></i>
          </div>
          <div class="text-xl font-extrabold text-emerald-950 mt-1">${fmtN(E)}</div>
          <div class="text-[10px] text-emerald-600 mt-0.5">En ${w.length} bodega(s) auditada(s)</div>
        </div>

        <div class="bg-indigo-50/70 border border-indigo-200 rounded-xl p-3 text-left shadow-sm">
          <div class="text-[11px] font-bold text-indigo-700 uppercase tracking-wider flex items-center justify-between">
            <span>Valor Stock Propio (NIC 2)</span>
            <i class="fas fa-sack-dollar text-indigo-400"></i>
          </div>
          <div class="text-xl font-extrabold text-indigo-950 mt-1">${fmt(m)}</div>
          <div class="text-[10px] text-indigo-600 mt-0.5">Base balance de prueba NIIF</div>
        </div>

        <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-3 text-left shadow-sm">
          <div class="text-[11px] font-bold text-amber-700 uppercase tracking-wider flex items-center justify-between">
            <span>En Consignación (Terceros)</span>
            <i class="fas fa-handshake text-amber-500"></i>
          </div>
          <div class="text-xl font-extrabold text-amber-950 mt-1">${fmtN(n.length)} ref.</div>
          <div class="text-[10px] text-amber-700 mt-0.5 font-medium">Valor: ${fmt(s)} (Fuera de Balance)</div>
        </div>
      </div>

      <!-- Tabla de Datos con Columnas Dinámicas de Bodega y Condiciones Especiales -->
      <div class="border border-gray-200 rounded-xl overflow-x-auto shadow-sm max-h-[550px] overflow-y-auto bg-white">
        <table class="w-full text-xs data-table border-collapse">
          <thead class="bg-gray-100 sticky top-0 z-10 border-b border-gray-200 text-gray-700">
            <tr>
              <th class="p-2.5 text-left whitespace-nowrap">Código</th>
              <th class="p-2.5 text-left min-w-[200px]">Referencia / Producto</th>
              <th class="p-2.5 text-left whitespace-nowrap">Categoría</th>
              <th class="p-2.5 text-left whitespace-nowrap">Línea</th>
              <th class="p-2.5 text-center whitespace-nowrap">Unidad</th>

              <!-- Columnas dinámicas de cantidad por bodega -->
              ${w.map(p=>`
                <th class="p-2.5 text-right whitespace-nowrap bg-blue-50/60 text-blue-900 border-l border-r border-blue-100 font-bold" title="${a(p.name)}">
                  ${a(p.code||p.name)}
                </th>
              `).join("")}

              <th class="p-2.5 text-right whitespace-nowrap bg-emerald-50 text-emerald-900 font-extrabold border-r border-emerald-200">
                ${_?"Existencia Bodega":"Total Consolidado"}
              </th>
              <th class="p-2.5 text-right whitespace-nowrap">Costo Unit.</th>
              <th class="p-2.5 text-right whitespace-nowrap">Valor Total</th>

              ${L?`
                <th class="p-2.5 text-left whitespace-nowrap bg-amber-50 text-amber-900">Condiciones Especiales</th>
                <th class="p-2.5 text-right whitespace-nowrap">IVA</th>
                <th class="p-2.5 text-right whitespace-nowrap">Precio Base</th>
                <th class="p-2.5 text-left whitespace-nowrap">Cuenta PUC Inventario</th>
              `:""}
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 text-gray-800">
            ${v.length?v.map(p=>{const u=[];if(p.is_consigned&&u.push(`<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800" title="Consignación - Proveedor: ${a(p.consignment_supplier)}"><i class="fas fa-handshake"></i> Consig.</span>`),p.track_lots&&u.push('<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-100 text-blue-800" title="Control de Lotes / Vencimiento"><i class="fas fa-barcode"></i> Lotes</span>'),p.track_pallets&&u.push('<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-purple-100 text-purple-800" title="Control de Pallets"><i class="fas fa-pallet"></i> Pallets</span>'),p.is_combo&&u.push('<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800" title="Kit / Combo"><i class="fas fa-layer-group"></i> Combo</span>'),p.visto_bueno_required||p.registro_sanitario){const I=[p.visto_bueno_entidad,p.registro_sanitario].filter(Boolean).join(" - ");u.push(`<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-teal-100 text-teal-800" title="Regulador: ${a(I)}"><i class="fas fa-shield-halved"></i> ${a(p.visto_bueno_entidad||"INVIMA")}</span>`)}return`
                <tr class="${p.is_consigned?"hover:bg-amber-50/50 bg-amber-50/20":p.totalQty<0?"bg-red-50/30 hover:bg-red-50":"hover:bg-gray-50"} transition-colors">
                  <td class="p-2.5 font-mono text-blue-800 font-semibold whitespace-nowrap">${a(p.code)}</td>
                  <td class="p-2.5 font-medium text-gray-900">
                    <div>${a(p.name)}</div>
                    ${p.ean_code?`<span class="text-[10px] text-gray-400 font-mono"><i class="fas fa-barcode mr-1"></i>${a(p.ean_code)}</span>`:""}
                    ${p.is_consigned?`<div class="text-[10px] text-amber-700 font-medium"><i class="fas fa-handshake mr-1"></i>${a(p.consignment_supplier)}</div>`:""}
                  </td>
                  <td class="p-2.5 text-gray-600 whitespace-nowrap">${a(p.categoria)}</td>
                  <td class="p-2.5 text-gray-600 whitespace-nowrap">${a(p.linea)}</td>
                  <td class="p-2.5 text-center text-gray-500 whitespace-nowrap">${a(p.unit)}</td>

                  <!-- Celdas dinámicas de cantidad por bodega -->
                  ${w.map(I=>{const b=p.whQty[I.id]||0;return`
                      <td class="p-2.5 text-right font-mono border-l border-r border-blue-50 ${b<0?"text-red-600 font-bold":b===0?"text-gray-300":"text-gray-800 font-medium"}">
                        ${b===0?"—":fmtN(b)}
                      </td>
                    `}).join("")}

                  <td class="p-2.5 text-right font-semibold font-mono bg-emerald-50/40 border-r border-emerald-100 ${p.totalQty<0?"text-red-600":p.totalQty===0?"text-gray-400":"text-emerald-900"}">
                    ${fmtN(p.totalQty)}
                  </td>
                  <td class="p-2.5 text-right text-gray-700 whitespace-nowrap">${fmt(p.unitCost)}</td>
                  <td class="p-2.5 text-right font-bold whitespace-nowrap ${p.is_consigned?"text-amber-800":"text-gray-900"}">
                    ${fmt(p.totalVal)}
                    ${p.is_consigned?'<span class="block text-[9px] text-amber-600 font-normal">NIC 2 Consig.</span>':""}
                  </td>

                  ${L?`
                    <td class="p-2.5 whitespace-nowrap">
                      <div class="flex flex-wrap gap-1 items-center">
                        ${u.length?u.join(""):'<span class="text-gray-400 text-[11px]">—</span>'}
                      </div>
                    </td>
                    <td class="p-2.5 text-right text-gray-700 font-mono whitespace-nowrap">${p.iva_rate}%</td>
                    <td class="p-2.5 text-right text-gray-800 font-medium whitespace-nowrap">${fmt(p.base_price)}</td>
                    <td class="p-2.5 text-gray-600 text-[11px] max-w-[200px] truncate" title="${a(p.inventory_account)}">
                      ${a(p.inventory_account)}
                    </td>
                  `:""}
                </tr>
              `}).join(""):`
              <tr>
                <td colspan="${5+w.length+3+(L?4:0)}" class="p-10 text-center text-gray-400">
                  <i class="fas fa-boxes-stacked text-2xl mb-1 text-gray-300 block"></i>
                  No se encontraron referencias bajo los filtros seleccionados.
                </td>
              </tr>
            `}
          </tbody>
          <tfoot class="bg-gray-100 font-bold sticky bottom-0 border-t-2 border-gray-300 text-gray-900">
            <tr>
              <td colspan="5" class="p-2.5 text-gray-900">
                TOTALES AUDITADOS (${v.length} ítems)
              </td>

              <!-- Totales por bodega -->
              ${w.map(p=>{const u=v.reduce((R,I)=>R+(I.whQty[p.id]||0),0);return`
                  <td class="p-2.5 text-right text-blue-950 font-mono border-l border-r border-blue-200 bg-blue-100/60">
                    ${fmtN(u)}
                  </td>
                `}).join("")}

              <td class="p-2.5 text-right text-emerald-950 font-extrabold font-mono bg-emerald-100 border-r border-emerald-300">
                ${fmtN(E)}
              </td>
              <td class="p-2.5 text-right"></td>
              <td class="p-2.5 text-right text-indigo-950 font-extrabold text-sm whitespace-nowrap">
                ${fmt(m)}
                ${n.length?`<span class="block text-[10px] text-amber-700 font-normal">+ ${fmt(s)} consig.</span>`:""}
              </td>

              ${L?`
                <td colspan="4" class="p-2.5 text-[11px] text-gray-500 font-normal">
                  Cifras de stock sujetas a normativa contable colombiana (NIC 2 / DIAN)
                </td>
              `:""}
            </tr>
          </tfoot>
        </table>
      </div>
    `};(N=$("#btn-gen-inv"))==null||N.addEventListener("click",d),(D=$("#rep-gen-filter"))==null||D.addEventListener("input",()=>T()),(F=$("#rep-gen-detailed-view"))==null||F.addEventListener("change",()=>T()),(g=$("#rep-gen-include-zero"))==null||g.addEventListener("change",()=>d()),(l=$("#btn-exp-inv"))==null||l.addEventListener("click",()=>{if(!c.length)return;const y=(getInputVal("rep-gen-date")||todayStr()).slice(0,10),o=getSelectVal("rep-gen-wh"),L=getSelectVal("rep-gen-cost"),_=v.length?v:c,w=o?r.filter(s=>s.id===o):r,E=_.map(s=>{const e={codigo:s.code,producto:s.name,descripcion:s.description||"—",ean:s.ean_code||"—",unspsc:s.unspsc_code||"—",unidad:s.unit,categoria:s.categoria,linea:s.linea,marca:s.marca,modelo:s.modelo};return w.forEach(i=>{e[`cant_bodega_${i.id}`]=s.whQty[i.id]||0}),e.total_existencia=s.totalQty,e.costo_unitario=s.unitCost,e.valor_total=s.totalVal,e.precio_base=s.base_price,e.precio_venta_2=s.precio_venta_2,e.precio_venta_3=s.precio_venta_3,e.es_consignacion=s.is_consigned?"SÍ (Propiedad Tercero)":"NO (Propio)",e.costo_consignacion=s.consignment_cost,e.proveedor_consignacion=s.consignment_supplier,e.maneja_lotes=s.track_lots?"SÍ":"NO",e.maneja_pallets=s.track_pallets?"SÍ":"NO",e.es_combo=s.is_combo?"SÍ":"NO",e.posicion_arancelaria=s.posicion_arancelaria||"—",e.arancel_rate=s.arancel_rate?`${s.arancel_rate}%`:"0%",e.pais_origen=s.pais_origen||"—",e.visto_bueno=s.visto_bueno_required?"SÍ":"NO",e.entidad_visto_bueno=s.visto_bueno_entidad||"—",e.registro_sanitario=s.registro_sanitario||"—",e.tarifa_iva=`${s.iva_rate}%`,e.cuenta_inventario=s.inventory_account,e.cuenta_costo=s.cost_account,e.cuenta_ingreso=s.income_account,e.presentacion=s.presentacion||"—",e.und_empaque=s.und_empaque,e.peso_neto=s.peso_neto,e.peso_bruto=s.peso_bruto,e.cajas_pallet=s.cajas_en_pallet,e.dimensiones=s.dimensiones,e.stock_min=s.stock_min!==null?s.stock_min:"—",e.stock_max=s.stock_max!==null?s.stock_max:"—",e.estado=s.active?"ACTIVO":"INACTIVO",e}),m=[{key:"codigo",label:"Código"},{key:"producto",label:"Referencia / Producto"},{key:"descripcion",label:"Descripción Detallada"},{key:"ean",label:"Código EAN / Barras"},{key:"unspsc",label:"Código UNSPSC"},{key:"unidad",label:"Unidad de Medida"},{key:"categoria",label:"Categoría"},{key:"linea",label:"Línea"},{key:"marca",label:"Marca"},{key:"modelo",label:"Modelo"}];w.forEach(s=>{m.push({key:`cant_bodega_${s.id}`,label:`Cant. Bodega: ${s.name} (${s.code||"BOD"})`})}),m.push({key:"total_existencia",label:o?"Existencia Bodega":"Total Existencia Consolidada"},{key:"costo_unitario",label:`Costo Unitario (${L==="promedio"?"CPP NIIF":"Último"})`},{key:"valor_total",label:"Valor Total Stock"},{key:"precio_base",label:"Precio Venta Base"},{key:"precio_venta_2",label:"Precio Venta Lista 2"},{key:"precio_venta_3",label:"Precio Venta Lista 3"},{key:"es_consignacion",label:"¿En Consignación? (NIC 2)"},{key:"costo_consignacion",label:"Costo Consignación"},{key:"proveedor_consignacion",label:"Proveedor Consignación (NIT/Nombre)"},{key:"maneja_lotes",label:"¿Maneja Lotes/Vencimientos?"},{key:"maneja_pallets",label:"¿Maneja Pallets?"},{key:"es_combo",label:"¿Es Combo / Kit?"},{key:"posicion_arancelaria",label:"Posición Arancelaria"},{key:"arancel_rate",label:"% Arancel"},{key:"pais_origen",label:"País de Origen"},{key:"visto_bueno",label:"¿Requiere Visto Bueno?"},{key:"entidad_visto_bueno",label:"Entidad Visto Bueno (ICA/INVIMA/etc.)"},{key:"registro_sanitario",label:"Registro Sanitario"},{key:"tarifa_iva",label:"Tarifa IVA (%)"},{key:"cuenta_inventario",label:"Cuenta PUC Inventarios (14)"},{key:"cuenta_costo",label:"Cuenta PUC Costos (61)"},{key:"cuenta_ingreso",label:"Cuenta PUC Ingresos (41)"},{key:"presentacion",label:"Presentación Comercial"},{key:"und_empaque",label:"Unidades por Empaque"},{key:"peso_neto",label:"Peso Neto (kg)"},{key:"peso_bruto",label:"Peso Bruto (kg)"},{key:"cajas_pallet",label:"Cajas por Pallet"},{key:"dimensiones",label:"Dimensiones (cm)"},{key:"stock_min",label:"Stock Mínimo"},{key:"stock_max",label:"Stock Máximo"},{key:"estado",label:"Estado Catálogo"});const n=`Reporte_Maestro_Inventarios_${y}_${o?"Bodega":"Consolidado"}`;exportToExcel(E,m,n,{title:`Reporte Maestro de Referencias y Saldos de Inventario al ${y}`})}),(f=$("#btn-print-inv"))==null||f.addEventListener("click",()=>{typeof window._printReport=="function"&&window._printReport("general")}),setTimeout(()=>d(),50)}async function ba(){var l,f,y,o,L,_;const t=qt();if(!t)return;const r=window.getColombiaFirstDayOfMonth?window.getColombiaFirstDayOfMonth():todayStr().slice(0,8)+"01",c=todayStr();t.innerHTML=`
    <div class="space-y-4 text-left">
      <div class="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
              <i class="fas fa-calendar-day mr-1 text-blue-600"></i>Fecha Desde
            </label>
            <input type="date" id="rep-comp-start" class="form-input text-xs w-full font-medium" value="${r}">
          </div>
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
              <i class="fas fa-calendar-check mr-1 text-emerald-600"></i>Fecha Hasta (Corte)
            </label>
            <input type="date" id="rep-comp-end" class="form-input text-xs w-full font-medium" value="${c}">
          </div>
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">Buscar Producto</label>
            <div class="relative">
              <i class="fas fa-search text-gray-400 text-xs absolute left-3 top-1/2 -translate-y-1/2"></i>
              <input type="text" id="rep-comp-search" class="form-input text-xs w-full pl-8" placeholder="Código o nombre...">
            </div>
          </div>
          <div class="flex items-center gap-2 justify-end">
            <button type="button" id="btn-gen-comp" class="btn btn-primary text-xs px-4 py-2 flex items-center gap-1.5">
              <i class="fas fa-arrows-rotate"></i> Consultar
            </button>
            <button type="button" id="btn-exp-comp" class="btn btn-outline text-xs px-3 py-2 flex items-center gap-1.5" disabled>
              <i class="fas fa-file-excel text-emerald-600"></i> Excel
            </button>
            <button type="button" id="btn-print-comp" class="btn btn-outline text-xs px-3 py-2 flex items-center gap-1.5" disabled>
              <i class="fas fa-print text-blue-600"></i> Imprimir
            </button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-5 pt-2 border-t border-gray-200 text-xs text-gray-700">
          <label class="flex items-center gap-2 cursor-pointer select-none">
            <input type="checkbox" id="rep-comp-hide-zero" class="w-4 h-4 text-blue-600 rounded" checked>
            <span>Ocultar referencias con stock 0</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer select-none">
            <input type="checkbox" id="rep-comp-show-variation" class="w-4 h-4 text-blue-600 rounded" checked>
            <span>Mostrar Saldo Inicial (Desde) y Variación del período</span>
          </label>
        </div>
      </div>

      <div id="rep-comp-results">
        <div class="p-12 text-center text-gray-500">
          <i class="fas fa-spinner fa-spin text-3xl text-blue-600 mb-3"></i>
          <p class="text-xs">Cargando matriz comparativa entre bodegas...</p>
        </div>
      </div>
    </div>
  `;let v=[],d=[],T=`${r} al ${c}`;const N=w=>{const[E,m,n]=w.split("-").map(Number);return new Date(Date.UTC(E,(m||1)-1,(n||1)-1)).toISOString().slice(0,10)},D=async()=>{const w=$("#rep-comp-results"),E=$("#btn-exp-comp"),m=$("#btn-print-comp"),n=$("#btn-gen-comp");if(!w)return;const s=(getInputVal("rep-comp-start")||r).slice(0,10),e=(getInputVal("rep-comp-end")||c).slice(0,10);if(s>e){typeof showToast=="function"&&showToast('La fecha "Desde" no puede ser mayor que la fecha "Hasta".',"warning");return}T=`${s} al ${e}`,n&&(n.disabled=!0,n.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Consultando...'),w.innerHTML=`
      <div class="p-12 text-center text-gray-500">
        <i class="fas fa-spinner fa-spin text-3xl text-blue-600 mb-3"></i>
        <p class="text-xs">Calculando existencias por bodega del ${a(s)} al ${a(e)}...</p>
      </div>
    `;try{const i=e>=todayStr(),p=N(s),[u,R,I,b]=await Promise.all([pb.listAll("products",{filter:'active=true && type="BIEN"',sort:"code"}),API.getWarehouses(!1),i?API.getInventoryStock():API.getInventoryStockAsOf({asOfDate:e}),API.getInventoryStockAsOf({asOfDate:p})]);d=(R||[]).filter(x=>x.active);const G=new Map;for(const x of I||[])G.set(`${x.product_id}_${x.warehouse_id}`,Number(x.qty_on_hand||0));const B=new Map;for(const x of b||[])B.set(`${x.product_id}_${x.warehouse_id}`,Number(x.qty_on_hand||0));v=u.map(x=>{let k=0,H=0;const A={},S={};return d.forEach(U=>{const P=G.get(`${x.id}_${U.id}`)||0,h=B.get(`${x.id}_${U.id}`)||0;A[U.id]=P,S[U.id]=h,k+=P,H+=h}),{id:x.id,code:x.code||"",name:x.name||"",unit:x.unit||"—",whQuantities:A,whStartQuantities:S,startTotal:H,total:k,variation:k-H}}),g(),E&&(E.disabled=!v.length),m&&(m.disabled=!v.length)}catch(i){w.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>Error: ${a(i.message)}</div>`}finally{n&&(n.disabled=!1,n.innerHTML='<i class="fas fa-arrows-rotate"></i> Consultar')}},F=()=>{var s,e;const w=(getInputVal("rep-comp-search")||"").toLowerCase().trim(),E=((s=$("#rep-comp-hide-zero"))==null?void 0:s.checked)??!0,m=((e=$("#rep-comp-show-variation"))==null?void 0:e.checked)??!0;let n=v;return E&&(n=n.filter(i=>m?i.total!==0||i.startTotal!==0:i.total>0)),w&&(n=n.filter(i=>i.code.toLowerCase().includes(w)||i.name.toLowerCase().includes(w))),n},g=()=>{var p;const w=$("#rep-comp-results");if(!w)return;const E=((p=$("#rep-comp-show-variation"))==null?void 0:p.checked)??!0,m=F(),n={};d.forEach(u=>{n[u.id]=0});let s=0,e=0;m.forEach(u=>{d.forEach(R=>{n[R.id]+=u.whQuantities[R.id]||0}),s+=u.startTotal,e+=u.total});const i=e-s;w.innerHTML=`
      <div class="flex items-center justify-between text-xs text-gray-500 mb-2 px-1">
        <span><i class="fas fa-calendar-range mr-1 text-blue-600"></i>Período consultado: <strong class="text-gray-800">${a(T)}</strong></span>
        <span>${m.length} referencia(s) listadas</span>
      </div>
      <div class="border border-gray-200 rounded-xl overflow-x-auto shadow-sm max-h-[520px] overflow-y-auto">
        <table class="w-full text-xs data-table">
          <thead class="bg-gray-100 sticky top-0 z-10 border-b border-gray-200 text-gray-700">
            <tr>
              <th class="p-2.5 text-left">Código</th>
              <th class="p-2.5 text-left min-w-[200px]">Producto</th>
              <th class="p-2.5 text-left">Unidad</th>
              ${E?'<th class="p-2.5 text-right font-semibold text-gray-600 bg-gray-50">Saldo Inicial</th>':""}
              ${d.map(u=>`<th class="p-2.5 text-right font-bold text-gray-800">${a(u.name)}</th>`).join("")}
              <th class="p-2.5 text-right font-extrabold text-blue-900 bg-blue-50/50">Total Corte</th>
              ${E?'<th class="p-2.5 text-right font-bold text-gray-700 bg-amber-50/50">Variación</th>':""}
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            ${m.length?m.map(u=>`
              <tr class="hover:bg-gray-50">
                <td class="p-2.5 font-mono text-blue-800 font-semibold">${a(u.code)}</td>
                <td class="p-2.5 font-medium text-gray-800">${a(u.name)}</td>
                <td class="p-2.5 text-gray-500">${a(u.unit)}</td>
                ${E?`<td class="p-2.5 text-right text-gray-600 bg-gray-50/40">${fmtN(u.startTotal)}</td>`:""}
                ${d.map(R=>{const I=u.whQuantities[R.id]||0,b=I-(u.whStartQuantities[R.id]||0),G=E&&b!==0?`<div class="text-[10px] ${b>0?"text-emerald-600":"text-red-500"}">${b>0?"+":""}${fmtN(b)}</div>`:"";return`<td class="p-2.5 text-right ${I>0?"font-semibold text-gray-800":"text-gray-300"}">${I!==0?fmtN(I):"—"}${G}</td>`}).join("")}
                <td class="p-2.5 text-right font-bold text-blue-900 bg-blue-50/30">${fmtN(u.total)}</td>
                ${E?`<td class="p-2.5 text-right font-bold bg-amber-50/30 ${u.variation>0?"text-emerald-700":u.variation<0?"text-red-600":"text-gray-400"}">${u.variation>0?"+":""}${fmtN(u.variation)}</td>`:""}
              </tr>
            `).join(""):`
              <tr><td colspan="${3+d.length+1+(E?2:0)}" class="p-8 text-center text-gray-400">No hay referencias que coincidan con la búsqueda.</td></tr>
            `}
          </tbody>
          <tfoot class="bg-gray-100 font-bold sticky bottom-0 border-t border-gray-300">
            <tr>
              <td colspan="3" class="p-2.5 text-gray-900">TOTALES POR BODEGA (${m.length} referencias)</td>
              ${E?`<td class="p-2.5 text-right font-bold text-gray-700">${fmtN(s)}</td>`:""}
              ${d.map(u=>`<td class="p-2.5 text-right font-extrabold text-emerald-800">${fmtN(n[u.id]||0)}</td>`).join("")}
              <td class="p-2.5 text-right font-black text-blue-950 text-sm bg-blue-100/50">${fmtN(e)}</td>
              ${E?`<td class="p-2.5 text-right font-black ${i>0?"text-emerald-700":i<0?"text-red-600":"text-gray-600"} bg-amber-100/50">${i>0?"+":""}${fmtN(i)}</td>`:""}
            </tr>
          </tfoot>
        </table>
      </div>
    `};(l=$("#btn-gen-comp"))==null||l.addEventListener("click",D),(f=$("#rep-comp-search"))==null||f.addEventListener("input",()=>g()),(y=$("#rep-comp-hide-zero"))==null||y.addEventListener("change",()=>g()),(o=$("#rep-comp-show-variation"))==null||o.addEventListener("change",()=>g()),(L=$("#btn-exp-comp"))==null||L.addEventListener("click",()=>{var s;if(!v.length)return;const w=((s=$("#rep-comp-show-variation"))==null?void 0:s.checked)??!0,m=F().map(e=>{const i={codigo:e.code,producto:e.name,unidad:e.unit};return w&&(i.saldo_inicial=e.startTotal),d.forEach(p=>{i[p.id]=e.whQuantities[p.id]||0}),i.total=e.total,w&&(i.variacion=e.variation),i}),n=[{key:"codigo",label:"Código"},{key:"producto",label:"Producto"},{key:"unidad",label:"Unidad"}];w&&n.push({key:"saldo_inicial",label:"Saldo Inicial"}),d.forEach(e=>n.push({key:e.id,label:e.name})),n.push({key:"total",label:"Total Corte"}),w&&n.push({key:"variacion",label:"Variación Período"}),exportToExcel(m,n,`Comparativo_Existencias_${T.replace(/\s+/g,"_")}`)}),(_=$("#btn-print-comp"))==null||_.addEventListener("click",()=>{var n;const w=F();if(!w.length)return;const E=((n=$("#rep-comp-show-variation"))==null?void 0:n.checked)??!0;let m=`
      <p style="margin-bottom:10px;font-size:12px;color:#374151;"><strong>Período:</strong> ${a(T)}</p>
      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Producto</th>
            <th>Unidad</th>
            ${E?'<th class="text-right">Saldo Inicial</th>':""}
            ${d.map(s=>`<th class="text-right">${a(s.name)}</th>`).join("")}
            <th class="text-right">Total Corte</th>
            ${E?'<th class="text-right">Variación</th>':""}
          </tr>
        </thead>
        <tbody>
          ${w.map(s=>`
            <tr>
              <td style="font-family:monospace">${a(s.code)}</td>
              <td>${a(s.name)}</td>
              <td>${a(s.unit)}</td>
              ${E?`<td class="text-right">${fmtN(s.startTotal)}</td>`:""}
              ${d.map(e=>`<td class="text-right">${(s.whQuantities[e.id]||0)!==0?fmtN(s.whQuantities[e.id]):"—"}</td>`).join("")}
              <td class="text-right" style="font-weight:bold">${fmtN(s.total)}</td>
              ${E?`<td class="text-right">${s.variation>0?"+":""}${fmtN(s.variation)}</td>`:""}
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;typeof window._printHTMLReport=="function"?window._printHTMLReport("Reporte Comparativo de Existencias por Bodega",m):typeof window._printReport=="function"&&window._printReport("comparativo")}),setTimeout(()=>D(),50)}async function fa(){var T,N,D,F,g;const t=qt();if(!t)return;t.innerHTML=`
    <div class="space-y-4 text-left">
      <div class="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">Bodega a Auditar <span class="text-red-500">*</span></label>
            <select id="rep-conteo-wh" class="form-input text-xs w-full"></select>
          </div>
          <div class="space-y-1">
            <label class="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
              <input type="checkbox" id="rep-conteo-show-stock" class="w-4 h-4 text-blue-600 rounded">
              <span>Mostrar existencias del sistema (No ciego)</span>
            </label>
            <label class="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
              <input type="checkbox" id="rep-conteo-only-mov" class="w-4 h-4 text-blue-600 rounded" checked>
              <span>Solo referencias con movimiento o saldo</span>
            </label>
          </div>
          <div class="flex items-center gap-2">
            <i class="fas fa-search text-gray-400 text-xs"></i>
            <input type="text" id="rep-conteo-search" class="form-input text-xs w-full" placeholder="Filtrar por código, nombre...">
          </div>
          <div class="flex items-center gap-2 justify-end">
            <button type="button" id="btn-gen-conteo" class="btn btn-primary text-xs px-4 py-2 flex items-center gap-1.5">
              <i class="fas fa-clipboard-check"></i> Generar Planilla
            </button>
            <button type="button" id="btn-exp-conteo" class="btn btn-outline text-xs px-4 py-2 flex items-center gap-1.5" disabled>
              <i class="fas fa-file-excel text-emerald-600"></i> Excel
            </button>
            <button type="button" id="btn-print-conteo" class="btn btn-outline text-xs px-4 py-2 flex items-center gap-1.5" disabled>
              <i class="fas fa-print text-blue-600"></i> Imprimir
            </button>
          </div>
        </div>
      </div>

      <div id="rep-conteo-results">
        <div class="p-12 text-center text-gray-400">
          <i class="fas fa-clipboard-list text-3xl mb-2 text-gray-300"></i>
          <p class="text-xs">Selecciona la bodega a auditar y presiona <strong>Generar Planilla</strong>.</p>
        </div>
      </div>
    </div>
  `;let r=[];try{r=await API.getWarehouses(!1);const l=$("#rep-conteo-wh");l&&r.forEach(f=>{const y=document.createElement("option");y.value=f.id,y.textContent=f.name,l.appendChild(y)})}catch{}let c=[];const v=async()=>{var _;const l=$("#rep-conteo-results"),f=$("#btn-exp-conteo"),y=$("#btn-print-conteo"),o=$("#btn-gen-conteo");if(!l)return;const L=getSelectVal("rep-conteo-wh");if(!L)return showToast("Selecciona una bodega para generar la planilla de conteo.","warning");o&&(o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Generando...');try{const[w,E]=await Promise.all([pb.listAll("products",{filter:'active=true && type="BIEN"',sort:"code"}),API.getInventoryStock()]),m=E.filter(i=>i.warehouse_id===L),n=new Map(m.map(i=>[i.product_id,Number(i.qty_on_hand||0)])),s=((_=$("#rep-conteo-only-mov"))==null?void 0:_.checked)??!0;let e=w;s&&(e=e.filter(i=>n.has(i.id))),c=e.map(i=>({id:i.id,code:i.code||"",name:i.name||"",unit:i.unit||"—",sysQty:n.get(i.id)||0})),d(),f&&(f.disabled=!c.length),y&&(y.disabled=!c.length)}catch(w){l.innerHTML=`<div class="p-8 text-center text-red-500">Error: ${a(w.message)}</div>`}finally{o&&(o.disabled=!1,o.innerHTML='<i class="fas fa-clipboard-check"></i> Generar Planilla')}},d=()=>{var E;const l=$("#rep-conteo-results");if(!l)return;const f=((E=$("#rep-conteo-show-stock"))==null?void 0:E.checked)??!1,y=(getInputVal("rep-conteo-search")||"").toLowerCase().trim(),o=y?c.filter(m=>m.code.toLowerCase().includes(y)||m.name.toLowerCase().includes(y)):c,L=getSelectVal("rep-conteo-wh"),_=r.find(m=>m.id===L),w=_?_.name:"Bodega";l.innerHTML=`
      <div class="bg-white border border-gray-200 rounded-xl p-4 shadow-sm text-left">
        <div class="flex items-center justify-between pb-3 mb-3 border-b border-gray-200">
          <div>
            <h4 class="font-bold text-gray-800 text-sm">Planilla para Toma Física — ${a(w)}</h4>
            <p class="text-xs text-gray-500">Modalidad: ${f?"Inventario Verificado (Con saldo en sistema)":"Inventario Ciego (Auditoría rigurosa)"} | Fecha: ${todayStr()}</p>
          </div>
          <span class="text-xs px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-lg font-bold">${o.length} referencias</span>
        </div>

        <div class="overflow-x-auto max-h-[480px] overflow-y-auto">
          <table class="w-full text-xs data-table">
            <thead class="bg-gray-100 sticky top-0 z-10 border-b border-gray-200 text-gray-700">
              <tr>
                <th class="p-2.5 text-left w-28">Código</th>
                <th class="p-2.5 text-left">Producto / Referencia</th>
                <th class="p-2.5 text-left w-20">Unidad</th>
                ${f?'<th class="p-2.5 text-right w-28">Stock Sistema</th>':""}
                <th class="p-2.5 text-center w-36 bg-amber-50/50">Conteo Físico</th>
                <th class="p-2.5 text-left w-48">Observaciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              ${o.length?o.map(m=>`
                <tr class="hover:bg-gray-50">
                  <td class="p-2.5 font-mono text-blue-800 font-semibold">${a(m.code)}</td>
                  <td class="p-2.5 font-medium text-gray-800">${a(m.name)}</td>
                  <td class="p-2.5 text-gray-500">${a(m.unit)}</td>
                  ${f?`<td class="p-2.5 text-right font-bold text-gray-700">${fmtN(m.sysQty)}</td>`:""}
                  <td class="p-2.5 text-center border-b border-gray-300" style="min-height:30px">
                    <span class="inline-block w-24 border-b border-dashed border-gray-400"></span>
                  </td>
                  <td class="p-2.5 border-b border-gray-300">
                    <span class="inline-block w-full border-b border-dashed border-gray-300"></span>
                  </td>
                </tr>
              `).join(""):`
                <tr><td colspan="${f?6:5}" class="p-8 text-center text-gray-400">No hay referencias en la bodega elegida.</td></tr>
              `}
            </tbody>
          </table>
        </div>

        <div class="grid grid-cols-2 gap-8 pt-8 mt-6 border-t border-gray-200">
          <div class="text-center">
            <div class="border-t border-gray-400 w-48 mx-auto mb-1"></div>
            <p class="text-xs font-bold text-gray-700">Firma Responsable Conteo</p>
            <p class="text-[10px] text-gray-400">C.C. _______________________</p>
          </div>
          <div class="text-center">
            <div class="border-t border-gray-400 w-48 mx-auto mb-1"></div>
            <p class="text-xs font-bold text-gray-700">Firma Revisor / Auditor</p>
            <p class="text-[10px] text-gray-400">C.C. _______________________</p>
          </div>
        </div>
      </div>
    `};(T=$("#btn-gen-conteo"))==null||T.addEventListener("click",v),(N=$("#rep-conteo-search"))==null||N.addEventListener("input",()=>d()),(D=$("#rep-conteo-show-stock"))==null||D.addEventListener("change",()=>d()),(F=$("#btn-exp-conteo"))==null||F.addEventListener("click",()=>{var w;if(!c.length)return;const l=((w=$("#rep-conteo-show-stock"))==null?void 0:w.checked)??!1,f=getSelectVal("rep-conteo-wh"),y=r.find(E=>E.id===f),o=y?y.name:"Bodega",L=c.map(E=>{const m={codigo:E.code,producto:E.name,unidad:E.unit};return l&&(m.stock_sistema=E.sysQty),m.conteo_fisico="",m.observacion="",m}),_=[{key:"codigo",label:"Código"},{key:"producto",label:"Producto"},{key:"unidad",label:"Unidad"}];l&&_.push({key:"stock_sistema",label:"Stock Sistema"}),_.push({key:"conteo_fisico",label:"Conteo Físico"}),_.push({key:"observacion",label:"Observación"}),exportToExcel(L,_,`Planilla_Conteo_${o}_${todayStr()}`)}),(g=$("#btn-print-conteo"))==null||g.addEventListener("click",()=>{typeof window._printReport=="function"&&window._printReport("conteo")}),setTimeout(()=>v(),50)}async function xa(){var d,T,N,D,F;const t=qt();if(!t)return;t.innerHTML=`
    <div class="space-y-4 text-left">
      <div class="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="flex items-center gap-2">
              <i class="fas fa-search text-gray-400 text-xs"></i>
              <input type="text" id="rep-prec-search" class="form-input text-xs w-64" placeholder="Buscar por código, nombre...">
            </div>
            <select id="rep-prec-cat" class="form-input text-xs w-48">
              <option value="">— Todas las categorías —</option>
            </select>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="btn-gen-prec" class="btn btn-primary text-xs px-4 py-2 flex items-center gap-1.5">
              <i class="fas fa-arrows-rotate"></i> Actualizar
            </button>
            <button type="button" id="btn-exp-prec" class="btn btn-outline text-xs px-4 py-2 flex items-center gap-1.5" disabled>
              <i class="fas fa-file-excel text-emerald-600"></i> Exportar Excel
            </button>
            <button type="button" id="btn-print-prec" class="btn btn-outline text-xs px-4 py-2 flex items-center gap-1.5" disabled>
              <i class="fas fa-print text-blue-600"></i> Imprimir
            </button>
          </div>
        </div>
      </div>

      <div id="rep-prec-results">
        <div class="p-12 text-center text-gray-500">
          <i class="fas fa-spinner fa-spin text-3xl text-purple-600 mb-3"></i>
          <p class="text-xs">Cargando lista de precios comerciales...</p>
        </div>
      </div>
    </div>
  `;let r=[];const c=async()=>{const g=$("#rep-prec-results"),l=$("#btn-exp-prec"),f=$("#btn-print-prec"),y=$("#btn-gen-prec");if(g){y&&(y.disabled=!0,y.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Cargando...');try{r=await pb.listAll("products",{filter:"active=true",sort:"code"});const o=[...new Set(r.map(_=>_.categoria).filter(Boolean))].sort(),L=$("#rep-prec-cat");L&&L.options.length<=1&&o.forEach(_=>{const w=document.createElement("option");w.value=_,w.textContent=_,L.appendChild(w)}),v(),l&&(l.disabled=!r.length),f&&(f.disabled=!r.length)}catch(o){g.innerHTML=`<div class="p-8 text-center text-red-500">Error: ${a(o.message)}</div>`}finally{y&&(y.disabled=!1,y.innerHTML='<i class="fas fa-arrows-rotate"></i> Actualizar')}}},v=()=>{const g=$("#rep-prec-results");if(!g)return;const l=(getInputVal("rep-prec-search")||"").toLowerCase().trim(),f=getSelectVal("rep-prec-cat");let y=r;f&&(y=y.filter(o=>o.categoria===f)),l&&(y=y.filter(o=>(o.code||"").toLowerCase().includes(l)||(o.name||"").toLowerCase().includes(l))),g.innerHTML=`
      <div class="border border-gray-200 rounded-xl overflow-x-auto shadow-sm max-h-[520px] overflow-y-auto">
        <table class="w-full text-xs data-table">
          <thead class="bg-gray-100 sticky top-0 z-10 border-b border-gray-200 text-gray-700">
            <tr>
              <th class="p-2.5 text-left">Código</th>
              <th class="p-2.5 text-left min-w-[200px]">Producto / Servicio</th>
              <th class="p-2.5 text-left">Categoría</th>
              <th class="p-2.5 text-left">Unidad</th>
              <th class="p-2.5 text-right font-bold text-gray-800">Precio Base (1)</th>
              <th class="p-2.5 text-right font-bold text-gray-800">Precio 2</th>
              <th class="p-2.5 text-right font-bold text-gray-800">Precio 3</th>
              <th class="p-2.5 text-right">Tarifa IVA</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            ${y.length?y.map(o=>`
              <tr class="hover:bg-gray-50">
                <td class="p-2.5 font-mono text-purple-800 font-semibold">${a(o.code)}</td>
                <td class="p-2.5 font-medium text-gray-800">${a(o.name)}</td>
                <td class="p-2.5 text-gray-500">${a(o.categoria||"—")}</td>
                <td class="p-2.5 text-gray-500">${a(o.unit||"—")}</td>
                <td class="p-2.5 text-right font-bold text-gray-900">${fmt(o.base_price||0)}</td>
                <td class="p-2.5 text-right text-gray-700">${o.precio_venta_2?fmt(o.precio_venta_2):"—"}</td>
                <td class="p-2.5 text-right text-gray-700">${o.precio_venta_3?fmt(o.precio_venta_3):"—"}</td>
                <td class="p-2.5 text-right font-semibold text-gray-600">${o.iva_rate?o.iva_rate+"%":"Exento"}</td>
              </tr>
            `).join(""):`
              <tr><td colspan="8" class="p-8 text-center text-gray-400">No se encontraron productos en la lista de precios.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    `};(d=$("#btn-gen-prec"))==null||d.addEventListener("click",c),(T=$("#rep-prec-search"))==null||T.addEventListener("input",()=>v()),(N=$("#rep-prec-cat"))==null||N.addEventListener("change",()=>v()),(D=$("#btn-exp-prec"))==null||D.addEventListener("click",()=>{if(!r.length)return;const g=getSelectVal("rep-prec-cat"),l=(getInputVal("rep-prec-search")||"").toLowerCase().trim();let f=r;g&&(f=f.filter(o=>o.categoria===g)),l&&(f=f.filter(o=>(o.code||"").toLowerCase().includes(l)||(o.name||"").toLowerCase().includes(l)));const y=f.map(o=>({codigo:o.code,producto:o.name,categoria:o.categoria||"—",unidad:o.unit||"—",precio_base:o.base_price||0,precio_2:o.precio_venta_2||0,precio_3:o.precio_venta_3||0,tarifa_iva:o.iva_rate?o.iva_rate+"%":"Exento"}));exportToExcel(y,[{key:"codigo",label:"Código"},{key:"producto",label:"Producto"},{key:"categoria",label:"Categoría"},{key:"unidad",label:"Unidad"},{key:"precio_base",label:"Precio Base (1)"},{key:"precio_2",label:"Precio 2"},{key:"precio_3",label:"Precio 3"},{key:"tarifa_iva",label:"IVA"}],`Lista_Precios_${todayStr()}`)}),(F=$("#btn-print-prec"))==null||F.addEventListener("click",()=>{typeof window._printReport=="function"&&window._printReport("precios")}),setTimeout(()=>c(),50)}async function ga(){var d,T,N,D,F;const t=qt();if(!t)return;t.innerHTML=`
    <div class="space-y-4 text-left">
      <div class="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">Bodega</label>
            <select id="rep-alert-wh" class="form-input text-xs w-full">
              <option value="">— Todas las bodegas (Consolidado) —</option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">Tipo de Alerta</label>
            <select id="rep-alert-type" class="form-input text-xs w-full">
              <option value="">Todos los desvíos (Mínimos y Máximos)</option>
              <option value="bajo_min">Solo bajo mínimo (Reposición Requerida)</option>
              <option value="sobre_max">Solo sobre máximo (Sobreabastecido)</option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">Filtrar</label>
            <input type="text" id="rep-alert-search" class="form-input text-xs w-full" placeholder="Buscar por código, nombre...">
          </div>
          <div class="flex items-center gap-2 justify-end">
            <button type="button" id="btn-gen-alert" class="btn btn-primary text-xs px-4 py-2 flex items-center gap-1.5">
              <i class="fas fa-arrows-rotate"></i> Consultar
            </button>
            <button type="button" id="btn-exp-alert" class="btn btn-outline text-xs px-4 py-2 flex items-center gap-1.5" disabled>
              <i class="fas fa-file-excel text-emerald-600"></i> Excel
            </button>
            <button type="button" id="btn-print-alert" class="btn btn-outline text-xs px-4 py-2 flex items-center gap-1.5" disabled>
              <i class="fas fa-print text-blue-600"></i> Imprimir
            </button>
          </div>
        </div>
      </div>

      <div id="rep-alert-results">
        <div class="p-12 text-center text-gray-500">
          <i class="fas fa-spinner fa-spin text-3xl text-orange-500 mb-3"></i>
          <p class="text-xs">Evaluando niveles de stock mínimo y máximo...</p>
        </div>
      </div>
    </div>
  `;try{const g=await API.getWarehouses(!1),l=$("#rep-alert-wh");l&&g.forEach(f=>{const y=document.createElement("option");y.value=f.id,y.textContent=f.name,l.appendChild(y)})}catch{}let r=[];const c=async()=>{const g=$("#rep-alert-results"),l=$("#btn-exp-alert"),f=$("#btn-print-alert"),y=$("#btn-gen-alert");if(g){y&&(y.disabled=!0,y.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Consultando...');try{const o=getSelectVal("rep-alert-wh"),[L,_]=await Promise.all([pb.listAll("products",{filter:'active=true && type="BIEN"',sort:"code"}),API.getInventoryStock()]),w=o?_.filter(m=>m.warehouse_id===o):_,E=new Map;for(const m of w){const n=m.product_id;E.has(n)||E.set(n,0),E.set(n,E.get(n)+Number(m.qty_on_hand||0))}r=[];for(const m of L){const n=E.get(m.id)||0,s=m.stock_min!==null&&m.stock_min!==void 0?Number(m.stock_min):null,e=m.stock_max!==null&&m.stock_max!==void 0?Number(m.stock_max):null;let i=!1,p="",u="",R=0,I="";if(n<=0){i=!0,p="Agotado",u="bg-red-100 text-red-800 border-red-200";const b=s!==null?s:0;R=-b,I=b>0?`Déficit: -${fmtN(b)}`:"Sin existencias"}else s!==null&&n<s?(i=!0,p="Bajo Mínimo",u="bg-orange-100 text-orange-800 border-orange-200",R=n-s,I=`Déficit: ${fmtN(R)}`):e!==null&&n>e&&(i=!0,p="Sobre Máximo",u="bg-blue-100 text-blue-800 border-blue-200",R=n-e,I=`Exceso: +${fmtN(R)}`);i&&r.push({id:m.id,code:m.code||"",name:m.name||"",unit:m.unit||"—",stockMin:s!==null?s:"—",stockMax:e!==null?e:"—",qty:n,diff:R,diffText:I,alertLabel:p,badgeColor:u})}v(),l&&(l.disabled=!r.length),f&&(f.disabled=!r.length)}catch(o){g.innerHTML=`<div class="p-8 text-center text-red-500">Error: ${a(o.message)}</div>`}finally{y&&(y.disabled=!1,y.innerHTML='<i class="fas fa-arrows-rotate"></i> Consultar')}}},v=()=>{const g=$("#rep-alert-results");if(!g)return;const l=getSelectVal("rep-alert-type"),f=(getInputVal("rep-alert-search")||"").toLowerCase().trim();let y=r;l==="bajo_min"?y=y.filter(_=>_.alertLabel==="Bajo Mínimo"||_.alertLabel==="Agotado"):l==="sobre_max"&&(y=y.filter(_=>_.alertLabel==="Sobre Máximo")),f&&(y=y.filter(_=>_.code.toLowerCase().includes(f)||_.name.toLowerCase().includes(f)));const o=r.filter(_=>_.alertLabel==="Bajo Mínimo"||_.alertLabel==="Agotado").length,L=r.filter(_=>_.alertLabel==="Sobre Máximo").length;g.innerHTML=`
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div class="bg-amber-50 border border-amber-100 rounded-xl p-3 text-left">
          <div class="text-[11px] font-bold text-amber-700 uppercase tracking-wider">Total Alertas Detectadas</div>
          <div class="text-xl font-extrabold text-amber-950 mt-0.5">${fmtN(r.length)}</div>
        </div>
        <div class="bg-red-50 border border-red-100 rounded-xl p-3 text-left">
          <div class="text-[11px] font-bold text-red-700 uppercase tracking-wider">Reposición Urgente (Bajo Mínimo)</div>
          <div class="text-xl font-extrabold text-red-950 mt-0.5">${fmtN(o)}</div>
        </div>
        <div class="bg-blue-50 border border-blue-100 rounded-xl p-3 text-left">
          <div class="text-[11px] font-bold text-blue-700 uppercase tracking-wider">Sobreabastecidos (Sobre Máximo)</div>
          <div class="text-xl font-extrabold text-blue-950 mt-0.5">${fmtN(L)}</div>
        </div>
      </div>

      <div class="border border-gray-200 rounded-xl overflow-x-auto shadow-sm max-h-[500px] overflow-y-auto">
        <table class="w-full text-xs data-table">
          <thead class="bg-gray-100 sticky top-0 z-10 border-b border-gray-200 text-gray-700">
            <tr>
              <th class="p-2.5 text-left">Código</th>
              <th class="p-2.5 text-left min-w-[200px]">Producto</th>
              <th class="p-2.5 text-left">Unidad</th>
              <th class="p-2.5 text-right">Stock Mínimo</th>
              <th class="p-2.5 text-right">Stock Máximo</th>
              <th class="p-2.5 text-right font-bold text-gray-800">Stock Actual</th>
              <th class="p-2.5 text-right font-bold">Desviación</th>
              <th class="p-2.5 text-center">Estado Alerta</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            ${y.length?y.map(_=>`
              <tr class="hover:bg-gray-50">
                <td class="p-2.5 font-mono text-blue-800 font-semibold">${a(_.code)}</td>
                <td class="p-2.5 font-medium text-gray-800">${a(_.name)}</td>
                <td class="p-2.5 text-gray-500">${a(_.unit)}</td>
                <td class="p-2.5 text-right text-gray-600">${typeof _.stockMin=="number"?fmtN(_.stockMin):_.stockMin}</td>
                <td class="p-2.5 text-right text-gray-600">${typeof _.stockMax=="number"?fmtN(_.stockMax):_.stockMax}</td>
                <td class="p-2.5 text-right font-bold ${_.qty<=0?"text-red-600":"text-gray-900"}">${fmtN(_.qty)}</td>
                <td class="p-2.5 text-right font-bold ${_.diff<0?"text-red-600":"text-blue-700"}">${a(_.diffText)}</td>
                <td class="p-2.5 text-center">
                  <span class="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${_.badgeColor}">${a(_.alertLabel)}</span>
                </td>
              </tr>
            `).join(""):`
              <tr><td colspan="8" class="p-8 text-center text-gray-400">No se detectaron desvíos bajo los filtros seleccionados.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    `};(d=$("#btn-gen-alert"))==null||d.addEventListener("click",c),(T=$("#rep-alert-search"))==null||T.addEventListener("input",()=>v()),(N=$("#rep-alert-type"))==null||N.addEventListener("change",()=>v()),(D=$("#btn-exp-alert"))==null||D.addEventListener("click",()=>{if(!r.length)return;const g=getSelectVal("rep-alert-type"),l=(getInputVal("rep-alert-search")||"").toLowerCase().trim();let f=r;g==="bajo_min"?f=f.filter(o=>o.alertLabel==="Bajo Mínimo"||o.alertLabel==="Agotado"):g==="sobre_max"&&(f=f.filter(o=>o.alertLabel==="Sobre Máximo")),l&&(f=f.filter(o=>o.code.toLowerCase().includes(l)||o.name.toLowerCase().includes(l)));const y=f.map(o=>({codigo:o.code,producto:o.name,unidad:o.unit,stock_minimo:o.stockMin,stock_maximo:o.stockMax,stock_actual:o.qty,desviacion:o.diffText,estado_alerta:o.alertLabel}));exportToExcel(y,[{key:"codigo",label:"Código"},{key:"producto",label:"Producto"},{key:"unidad",label:"Unidad"},{key:"stock_minimo",label:"Stock Mínimo"},{key:"stock_maximo",label:"Stock Máximo"},{key:"stock_actual",label:"Stock Actual"},{key:"desviacion",label:"Desviación"},{key:"estado_alerta",label:"Estado Alerta"}],`Alertas_Stock_${todayStr()}`)}),(F=$("#btn-print-alert"))==null||F.addEventListener("click",()=>{typeof window._printReport=="function"&&window._printReport("alertas")}),setTimeout(()=>c(),50)}async function ha(){var N,D,F,g;const t=qt();if(!t)return;const r=window.getColombiaFirstDayOfMonth?window.getColombiaFirstDayOfMonth():todayStr().slice(0,8)+"01",c=todayStr();t.innerHTML=`
    <div class="space-y-4 text-left">
      <div class="bg-blue-50/70 border border-blue-100 rounded-xl p-3 text-xs text-blue-900 flex items-start gap-2.5">
        <i class="fas fa-circle-info mt-0.5 text-blue-600 text-sm"></i>
        <div>
          <span class="font-bold">Índice de Rotación y Días de Permanencia (DSI)</span><br>
          Mide el número de veces que se renuevan las existencias en el período seleccionado. Los días de inventario (DSI) estiman el tiempo promedio que tarda una referencia en venderse o consumirse.
        </div>
      </div>

      <div class="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">Fecha Inicio <span class="text-red-500">*</span></label>
            <input type="date" id="rot-start-date" class="form-input text-xs w-full" value="${r}">
          </div>
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">Fecha Fin <span class="text-red-500">*</span></label>
            <input type="date" id="rot-end-date" class="form-input text-xs w-full" value="${c}">
          </div>
          <div>
            <label class="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">Bodega (Opcional)</label>
            <select id="rot-wh" class="form-input text-xs w-full">
              <option value="">— Todas las Bodegas (Consolidado) —</option>
            </select>
          </div>
          <div class="flex items-center gap-2 justify-end">
            <button type="button" id="btn-gen-rot" class="btn btn-primary text-xs px-4 py-2 flex items-center gap-1.5">
              <i class="fas fa-arrows-spin"></i> Ejecutar Análisis
            </button>
            <button type="button" id="btn-exp-rot" class="btn btn-outline text-xs px-4 py-2 flex items-center gap-1.5" disabled>
              <i class="fas fa-file-excel text-emerald-600"></i> Excel
            </button>
            <button type="button" id="btn-print-rot" class="btn btn-outline text-xs px-4 py-2 flex items-center gap-1.5" disabled>
              <i class="fas fa-print text-blue-600"></i> Imprimir
            </button>
          </div>
        </div>
        <div class="mt-3 pt-3 border-t border-gray-200 flex items-center gap-2 max-w-xs">
          <i class="fas fa-search text-gray-400 text-xs"></i>
          <input type="text" id="rot-search" class="form-input text-xs w-full" placeholder="Buscar producto...">
        </div>
      </div>

      <div id="rot-report-results">
        <div class="p-12 text-center text-gray-400">
          <i class="fas fa-chart-line text-3xl mb-2 text-gray-300"></i>
          <p class="text-xs">Define el rango de fechas y presiona <strong>Ejecutar Análisis</strong>.</p>
        </div>
      </div>
    </div>
  `;try{const l=await API.getWarehouses(!1),f=$("#rot-wh");f&&l.forEach(y=>{const o=document.createElement("option");o.value=y.id,o.textContent=y.name,f.appendChild(o)})}catch{}let v=[];const d=async()=>{var E;const l=$("#rot-report-results"),f=$("#btn-exp-rot"),y=$("#btn-print-rot"),o=$("#btn-gen-rot");if(!l)return;const L=getInputVal("rot-start-date"),_=getInputVal("rot-end-date"),w=getSelectVal("rot-wh");if(!L||!_)return showToast("Por favor selecciona las fechas de inicio y fin.","warning");o&&(o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Analizando...'),l.innerHTML=`
      <div class="p-12 text-center text-gray-500">
        <i class="fas fa-spinner fa-spin text-3xl text-blue-600 mb-3"></i>
        <p class="text-xs">Calculando flujos de inventario, costo de ventas e índices de permanencia...</p>
      </div>
    `;try{const[m,n,s]=await Promise.all([pb.listAll("products",{filter:'active=true && type="BIEN"',sort:"code"}),API.getInventoryStock(),API.getWarehouses(!1)]),e=w?n.filter(b=>b.warehouse_id===w):n,i=new Map;for(const b of e){const G=b.product_id;i.has(G)||i.set(G,{qty:0,costSum:0,costCount:0});const B=i.get(G);B.qty+=Number(b.qty_on_hand||0),Number(b.avg_cost||0)>0&&(B.costSum+=Number(b.avg_cost),B.costCount++)}let p=[];try{p=await pb.listAll("inventory_movement_lines",{filter:`movement_id.status = "applied" && movement_id.date >= "${L}"`,expand:"movement_id"})}catch(b){console.warn("Fallo filtro relacional en movement_lines, intentando fallback:",b),p=await pb.listAll("inventory_movement_lines",{expand:"movement_id"}).catch(()=>[])}const u=new Map;for(const b of p){const G=(E=b.expand)==null?void 0:E.movement_id;if(!G||G.status!=="applied")continue;const B=b.product_id;u.has(B)||u.set(B,{periodIn:0,periodOut:0,postIn:0,postOut:0,outCostSum:0});const x=u.get(B),k=Number(b.qty||0),H=Number(b.unit_cost||0),S=(G.date||"")>_;let U=!1,P=!1;w?G.mov_type==="TRASLADO"?G.dest_warehouse_id===w?U=!0:G.warehouse_id===w&&(P=!0):G.warehouse_id===w&&(U=G.mov_type==="ENTRADA"||G.mov_type==="AJUSTE_POSITIVO",P=G.mov_type==="SALIDA"||G.mov_type==="AJUSTE_NEGATIVO"):G.mov_type!=="TRASLADO"&&(U=G.mov_type==="ENTRADA"||G.mov_type==="AJUSTE_POSITIVO",P=G.mov_type==="SALIDA"||G.mov_type==="AJUSTE_NEGATIVO"),U?S?x.postIn+=k:x.periodIn+=k:P&&(S?x.postOut+=k:(x.periodOut+=k,x.outCostSum+=k*H))}const R=Math.max(1,Math.round((new Date(_).getTime()-new Date(L).getTime())/(1e3*60*60*24))+1);v=[];for(const b of m){const G=u.get(b.id)||{periodIn:0,periodOut:0,postIn:0,postOut:0,outCostSum:0},B=i.get(b.id)||{qty:0,costSum:0,costCount:0};let x=0;B.costCount>0?x=B.costSum/B.costCount:x=Number(b.cost_price||0),x=Math.round(x*100)/100;const k=B.qty-G.postIn+G.postOut,H=k-G.periodIn+G.periodOut,A=Math.max(0,(H+k)/2),S=Math.round(A*x*100)/100,U=G.periodOut,P=G.outCostSum>0?Math.round(G.outCostSum*100)/100:Math.round(U*x*100)/100;let h=0,j="0.00",O=0,M="—",V="";S>0?(h=P/S,j=fmtN(h),h>0&&(O=Math.round(R/h),M=`${O} días`)):P>0&&(h=99.9,j="Alta",O=0,M="0 días"),U===0?V="Sin movimiento (Estancado)":O<=30?V="Alta rotación: Monitorear reposición":O>30&&O<=90?V="Rotación saludable":O>90&&O<=180?V="Rotación lenta: Reducir compras":V="Exceso de stock: Liquidar excedente",v.push({id:b.id,sku:b.code||"",name:b.name||"",qtyInitial:H,qtyIn:G.periodIn,qtyOut:U,qtyFinal:k,cost:x,valOut:P,qtyAvg:A,valAvg:S,turnoverRate:h,turnoverStr:j,dsi:O,dsiStr:M,suggestion:V})}v.sort((b,G)=>G.turnoverRate-b.turnoverRate),window._lastTurnoverAnalysisData=v;const I=new Map(s.map(b=>[b.id,b.name]));window._lastTurnoverWhName=w?I.get(w):"Todas las Bodegas",window._lastTurnoverPeriod=`Desde ${L} hasta ${_} (${R} días)`,T(),f&&(f.disabled=!v.length),y&&(y.disabled=!v.length)}catch(m){l.innerHTML=`<div class="p-8 text-center text-red-500">Error: ${a(m.message)}</div>`}finally{o&&(o.disabled=!1,o.innerHTML='<i class="fas fa-arrows-spin"></i> Ejecutar Análisis')}},T=()=>{const l=$("#rot-report-results");if(!l)return;const f=(getInputVal("rot-search")||"").toLowerCase().trim(),y=f?v.filter(o=>o.sku.toLowerCase().includes(f)||o.name.toLowerCase().includes(f)):v;l.innerHTML=`
      <div class="border border-gray-200 rounded-xl overflow-x-auto shadow-sm max-h-[500px] overflow-y-auto">
        <table class="w-full text-xs data-table">
          <thead class="bg-blue-50 sticky top-0 z-10 border-b border-blue-200 text-gray-700">
            <tr>
              <th class="p-2.5 text-left">Código</th>
              <th class="p-2.5 text-left min-w-[180px]">Producto</th>
              <th class="p-2.5 text-right">Cant. Inicial</th>
              <th class="p-2.5 text-right font-semibold">Salidas (COGS)</th>
              <th class="p-2.5 text-right font-semibold">Valor Salidas</th>
              <th class="p-2.5 text-right">Stock Prom.</th>
              <th class="p-2.5 text-right font-bold text-blue-700">Rotación (Veces)</th>
              <th class="p-2.5 text-right font-bold text-purple-700">Permanencia (DSI)</th>
              <th class="p-2.5 text-left min-w-[160px]">Diagnóstico</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            ${y.length?y.map(o=>`
              <tr class="hover:bg-gray-50">
                <td class="p-2.5 font-mono text-blue-800 font-semibold">${a(o.sku)}</td>
                <td class="p-2.5 font-medium text-gray-800">${a(o.name)}</td>
                <td class="p-2.5 text-right text-gray-500">${fmtN(o.qtyInitial)}</td>
                <td class="p-2.5 text-right font-semibold text-gray-700">${fmtN(o.qtyOut)}</td>
                <td class="p-2.5 text-right font-bold text-gray-900">${fmt(o.valOut)}</td>
                <td class="p-2.5 text-right text-gray-500">${fmtN(o.qtyAvg)}</td>
                <td class="p-2.5 text-right font-bold text-blue-700">${o.turnoverStr}</td>
                <td class="p-2.5 text-right font-bold text-purple-700">${o.dsiStr}</td>
                <td class="p-2.5 text-xs text-gray-600">${a(o.suggestion)}</td>
              </tr>
            `).join(""):`
              <tr><td colspan="9" class="p-8 text-center text-gray-400">No hay datos de análisis para mostrar.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    `};(N=$("#btn-gen-rot"))==null||N.addEventListener("click",d),(D=$("#rot-search"))==null||D.addEventListener("input",()=>T()),(F=$("#btn-exp-rot"))==null||F.addEventListener("click",()=>{typeof window._exportReport=="function"&&window._exportReport("rotacion")}),(g=$("#btn-print-rot"))==null||g.addEventListener("click",()=>{typeof window._printReport=="function"&&window._printReport("rotacion")}),setTimeout(()=>d(),50)}function qt(){return $("#report-view-modal")||$("#report-view")}function Mt(t,r){openModal(`<i class="fas fa-chart-column mr-2" style="color:#7C3AED"></i>${a(t)}`,'<div id="report-view-modal" class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando reporte...</div>','<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0),setTimeout(()=>{r()},0)}function Rt(t,r,c){return`
    <div class="bg-white rounded-2xl border p-4 hover:shadow-md hover:border-[#DDD6FE] transition-all cursor-pointer report-card-item flex flex-col justify-between" data-report-id="${a(t)}" style="border-color:#E2E8F0">
      <div>
        <h4 class="font-bold mb-1" style="color:#0D2137">${a(r)}</h4>
        <p class="text-sm mb-3" style="color:#6B7280">${a(c)}</p>
      </div>
      <div>
        <button type="button" class="btn btn-primary btn-sm pointer-events-auto" id="btn-report-${a(t)}" data-report-id="${a(t)}"><i class="fas fa-play mr-1"></i> Generar</button>
      </div>
    </div>`}async function me(){const t=_t.bookType||localStorage.getItem("report_book_type")||"niif";if(!_t.accounts||!_t.saldos||_t.cachedSaldosBook!==t){const[r,c]=await Promise.all([API.getAccounts(!1),API.getAccountSaldos("",t)]);_t.accounts=r,_t.saldos=c,_t.cachedSaldosBook=t}return{accounts:_t.accounts,saldos:_t.saldos}}async function Le(){return _t.thirdParties||(_t.thirdParties=await pb.listAll("third_parties",{sort:"name"})),_t.thirdParties}async function Ue(t=""){let r=t;if(!r){const v=["trial-to","ledger-to","diary-to","income-to","balance-to","exogena-to","audit-to","cartera-to","aux-date-to"];for(const d of v){const T=document.getElementById(d);if(T&&T.value){r=T.value;break}}}const c=_t.bookType||localStorage.getItem("report_book_type")||"niif";if((_t.cachedToDate!==r||_t.cachedLedgerBook!==c)&&(_t.transactions=null,_t.txLines=null,_t.cachedToDate=r,_t.cachedLedgerBook=c),await Le(),!_t.transactions||!_t.txLines){let v='status="active"',d='tx_id.status="active"';r&&(v+=` && date <= "${r} 23:59:59"`,d+=` && tx_id.date <= "${r} 23:59:59"`),c==="niif"?(v+=' && book_type != "local"',d+=' && tx_id.book_type != "local"'):c==="local"&&(v+=' && book_type != "niif"',d+=' && tx_id.book_type != "niif"');const[T,N]=await Promise.all([pb.listAll("transactions",{sort:"-id",expand:"tx_type_id,third_party_id",filter:v}),pb.listAll("tx_lines",{sort:"id",expand:"account_id,tx_id",filter:d})]);_t.transactions=T,_t.txLines=N}return{transactions:_t.transactions,txLines:_t.txLines,thirdParties:_t.thirdParties}}function ya(t,r){const c={1:0,2:0,3:0,4:0,5:0,6:0,7:0};for(const v of t){const d=(v.code||"").charAt(0);c[d]=(c[d]||0)+Number(r[v.id]||0)}return c}async function ft(t,r=""){for(const c of t)try{const v=await API.getSetting(c);if(v)return v}catch{}return r}function De(t){const r=Number(t||0);return r<0?{text:`(${fmt(Math.abs(r))})`,isNegative:!0}:{text:fmt(r),isNegative:!1}}function Ne(t){const r=Number(t||0);return r<0?`-${fmt(Math.abs(r))}`:fmt(r)}function ue(t){const r=Number(t||0),c=De(r);return r<0?{text:c.text,color:"#B91C1C"}:r>0?{text:c.text,color:"#166534"}:{text:c.text,color:"#6B7280"}}function Bt(t,r){const c=Number(t||0),v=Number(r||0);if(!v||v===0)return{pct:0,text:"—",barWidth:0};const d=c/Math.abs(v)*100,T=Math.min(100,Math.max(0,Math.abs(d)));return{pct:d,text:`${d<0?"-":""}${Math.abs(d).toLocaleString("es-CO",{minimumFractionDigits:1,maximumFractionDigits:1})}%`,barWidth:T}}function ee(t,r){const c=Number(t||0),v=Number(r||0),d=c-v,T=ue(d);let N=0,D="0.0%",F='<span class="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-500 border border-gray-200"><i class="fas fa-minus text-xxs mr-1"></i>0.0%</span>';return v===0?c===0?(N=0,D="0.0%"):(N=c>0?100:-100,D=c>0?"+100.0%":"-100.0%",F=`<span class="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded ${c>0?"bg-emerald-100 text-emerald-800":"bg-rose-100 text-rose-800"}">${c>0?"▲ Nuevo (+100%)":"▼ Saldo 0 (-100%)"}</span>`):(N=(c-v)/Math.abs(v)*100,D=`${N>0?"+":""}${N.toLocaleString("es-CO",{minimumFractionDigits:1,maximumFractionDigits:1})}%`,N>.05?F=`<span class="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200"><i class="fas fa-arrow-trend-up text-xxs mr-1"></i>${D}</span>`:N<-.05?F=`<span class="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200"><i class="fas fa-arrow-trend-down text-xxs mr-1"></i>${D}</span>`:F='<span class="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-500 border border-gray-200"><i class="fas fa-minus text-xxs mr-1"></i>0.0%</span>'),{diff:d,pct:N,diffFmt:T,pctFmt:D,badgeHtml:F}}function ne(){var r;const t=(r=window.jspdf)==null?void 0:r.jsPDF;return typeof t!="function"?(showToast("No se pudo inicializar el generador PDF.","error"),null):t}function Z(t){return Number(t||0).toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2})}function pt(t){const r=Number(t||0),c=Z(Math.abs(r));return r<0?`-${c}`:c}let Re=null,Oe=null;async function va(t){const r=t!==void 0?t:localStorage.getItem("active_branch_id")||"TODAS";if(!r||r==="TODAS"||r==="ALL")return"Todas las sucursales";try{Re||(Re=await pb.listAll("branches",{ignoreBranch:!0}).catch(()=>[]));const c=Re.find(v=>v.id===r);if(c)return c.code?`${c.code} - ${c.name}`:c.name}catch{}return r}async function $a(t){const r=t!==void 0?t:localStorage.getItem("active_cost_center_id")||"TODOS";if(!r||r==="TODOS"||r==="ALL")return"Todos los centros de costo";try{Oe||(Oe=await pb.listAll("cost_centers").catch(()=>[]));const c=Oe.find(v=>v.id===r);if(c)return c.code?`${c.code} - ${c.name}`:c.name}catch{}return r}function _a(t){const r=t!==void 0?t:localStorage.getItem("active_branch_id")||"TODAS";if(!r||r==="TODAS"||r==="ALL")return"Todas las sucursales";if(Re){const c=Re.find(v=>v.id===r);if(c)return c.code?`${c.code} - ${c.name}`:c.name}return r}function wa(t){const r=t!==void 0?t:localStorage.getItem("active_cost_center_id")||"TODOS";if(!r||r==="TODOS"||r==="ALL")return"Todos los centros de costo";if(Oe){const c=Oe.find(v=>v.id===r);if(c)return c.code?`${c.code} - ${c.name}`:c.name}return r}window.getScopeBranchNameSync=_a;window.getScopeCostCenterNameSync=wa;async function Kt(t){var E,m;const[r,c,v,d,T,N,D,F,g]=await Promise.all([API.getSetting("company_name").catch(()=>""),API.getSetting("company_nit").catch(()=>""),API.getSetting("company_dv").catch(()=>""),API.getSetting("company_address").catch(()=>""),API.getSetting("company_city").catch(()=>""),API.getSetting("company_country").catch(()=>""),API.getSetting("software_name").catch(()=>""),va(t==null?void 0:t.branchId),$a(t==null?void 0:t.costCenterId)]);let l=String(r||"").trim();if(!l||l.toUpperCase()==="EMPRESA")try{const n=JSON.parse(localStorage.getItem("gravy_active_company")||"{}");n.company_name&&(l=String(n.company_name).trim())}catch{}(!l||l.toUpperCase()==="EMPRESA")&&(l=String(localStorage.getItem("active_company_name")||localStorage.getItem("company_name")||window.COMPANY_NAME_CACHE||"EMPRESA").trim());let f=String(c||"").trim();const y=String(v||"").trim();if(f&&y&&!f.includes("-")&&(f=`${f}-${y}`),!f||f==="N/A")try{const n=JSON.parse(localStorage.getItem("gravy_active_company")||"{}");(n.company_nit||n.nit)&&(f=String(n.company_nit||n.nit).trim())}catch{}(!f||f==="N/A")&&(f=String(localStorage.getItem("active_company_nit")||localStorage.getItem("company_nit")||window.COMPANY_NIT_CACHE||"").trim());let o=[d,T,N].map(n=>String(n||"").trim()).filter(Boolean).join(" / ");if(!o)try{const n=JSON.parse(localStorage.getItem("gravy_active_company")||"{}");n.company_address&&(o=String(n.company_address).trim())}catch{}o||(o=String(localStorage.getItem("active_company_address")||localStorage.getItem("company_address")||window.COMPANY_ADDRESS_CACHE||"").trim()),typeof window.syncActiveCompanyCache=="function"&&window.syncActiveCompanyCache({companyName:l,companyNit:f,companyAddress:o}),o||(o="Dirección no configurada");const L=window.pb||(typeof pb<"u"?pb:null),_=(L==null?void 0:L.currentUser)||((E=window.API)==null?void 0:E.currentUser)||((m=L==null?void 0:L.authStore)==null?void 0:m.model);let w="";if(_&&(w=String(_.full_name||_.name||_.username||_.email||"").trim()),!w||w.toLowerCase()==="usuario")try{const n=JSON.parse(localStorage.getItem("pb_user")||"null");n&&(w=String(n.full_name||n.name||n.username||n.email||"").trim())}catch{}return(!w||w.toLowerCase()==="usuario")&&(w=String(sessionStorage.getItem("user_name")||localStorage.getItem("user_name")||localStorage.getItem("hub_user_name")||"").trim()),w||(w="Usuario"),{companyName:l,companyNit:f||"N/A",companyAddress:o,softwareName:String(D||"GRAVY v2.0").trim(),userName:w,branchName:F,costCenterName:g,generatedAt:new Date().toLocaleString("es-CO")}}const Ca=`La copropiedad {empresa} con NIT {nit}, es una entidad sin ánimo de lucro constituida conforme a las leyes colombianas. Su objeto social principal consiste en la administración correcta y eficaz de los bienes y servicios comunes del conjunto, velando por el interés común de los propietarios.

Bases de preparación: Los estados financieros han sido preparados de acuerdo con el marco técnico normativo para los preparadores de información financiera que conforman el Grupo 3 (o Grupo 2 de NIIF para PYMES según corresponda), bajo el Decreto 2420 de 2015 y sus modificaciones reglamentarias.

Periodo contable: Las cifras presentadas corresponden al mes de corte {periodo} y se presentan de forma comparativa.`,Ea=`Las principales políticas y prácticas contables aplicadas en la preparación de estos estados financieros son:

1. Base de medición: Costo histórico.
2. Moneda funcional y de presentación: Pesos colombianos (COP).
3. Efectivo y equivalentes: Incluye fondos en caja general, cajas menores y depósitos a la vista en entidades bancarias de disponibilidad inmediata.
4. Propiedades, planta y equipo: Se miden al costo histórico menos depreciación acumulada. Las vidas útiles estimadas son acordes al reglamento de propiedad horizontal y políticas vigentes.
5. Reconocimiento de ingresos y gastos: Se reconocen por el método de causación o devengo.
6. Juicios y estimaciones de la gerencia: Evaluaciones continuas basadas en la experiencia histórica para estimación de cartera de difícil cobro o provisiones de imprevistos.`;async function fo(t,r){const c=await Kt(),v=c.companyName||"________________________",d=c.companyNit||"________________________";let T=r;try{const N=Number(r.slice(0,4)),D=Number(r.slice(5,7)),F=new Date(N,D-1,1);Number.isNaN(F.getTime())||(T=`${["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][D-1]} de ${N}`)}catch{}return t.replace(/{empresa}/g,v).replace(/{nit}/g,d).replace(/{periodo}/g,T)}function Ze(t,r,c,v){const d=[];for(const N of t){const D=String(N.code||"");if(!v.some(y=>D.startsWith(y)))continue;const F=Number(N.level||1);if(F!==3&&F!==4)continue;let g=Number(r[N.id]||0),l=Number(c[N.id]||0);for(const y of t)String(y.code||"").startsWith(D)&&y.id!==N.id&&(g+=Number(r[y.id]||0),l+=Number(c[y.id]||0));if(Math.abs(g)<.01&&Math.abs(l)<.01)continue;const f=D.charAt(0);(f==="2"||f==="3"||f==="4")&&(g=-g,l=-l),d.push({code:D,name:N.name||D,now:g,cmp:l,variation:g-l})}return d.sort((N,D)=>N.code.localeCompare(D.code))}function re(t,r,c){const v=t.internal.pageSize.getWidth(),d=24,T=v-24,N=String((c==null?void 0:c.title)||"").trim(),D=Array.isArray(c==null?void 0:c.subtitles)?c.subtitles:[];t.setFont("helvetica","bold"),t.setFontSize(10),t.setTextColor(13,33,55),t.text(r.companyName,d,20),t.setFont("helvetica","normal"),t.setFontSize(8),t.setTextColor(100,100,100);const F=r.companyNit?String(r.companyNit).toUpperCase().startsWith("NIT")?r.companyNit:`NIT: ${r.companyNit}`:"NIT: N/A";return t.text(F,d,30),t.text(r.companyAddress,d,40),t.setFont("helvetica","bold"),t.setFontSize(11),t.setTextColor(13,33,55),t.text(N,v/2,20,{align:"center"}),t.setFont("helvetica","normal"),t.setFontSize(8),t.setTextColor(80,80,80),D.slice(0,3).forEach((g,l)=>{t.text(String(g||""),v/2,30+l*10,{align:"center"})}),t.setFont("helvetica","normal"),t.setFontSize(8),t.setTextColor(100,100,100),t.text(r.softwareName,T,20,{align:"right"}),t.text(`Usuario: ${r.userName}`,T,30,{align:"right"}),t.text(`Sucursal: ${r.branchName}`,T,40,{align:"right"}),t.text(`C. Costo: ${r.costCenterName}`,T,50,{align:"right"}),t.text(`Impreso: ${r.generatedAt}`,T,60,{align:"right"}),t.setDrawColor(180,180,180),t.setLineWidth(.5),t.line(d,68,T,68),{marginLeft:d,marginRight:T,startY:76}}function Zt(t,r){const c=t.internal.pageSize.getWidth(),v=t.internal.pageSize.getHeight();t.setFont("helvetica","normal"),t.setFontSize(7),t.setTextColor(120,120,120),t.text("Reporte generado por GRAVY",24,v-10),t.text(`Pagina ${r}`,c-24,v-10,{align:"right"})}function Sa(t,r){const c=new Date(`${t}T00:00:00`),v=new Date(`${r}T00:00:00`);if(Number.isNaN(c.getTime())||Number.isNaN(v.getTime()))return 0;const d=v.getTime()-c.getTime();return Math.max(0,Math.floor(d/864e5))}function Ta(t,r){const c=new Date(`${t}T00:00:00`),v=new Date(`${r}T00:00:00`);return Number.isNaN(c.getTime())||Number.isNaN(v.getTime())?0:Math.floor((v.getTime()-c.getTime())/864e5)}function Na(t,r){const c=new Date(`${t}T00:00:00`);return c.setDate(c.getDate()+Number(r||0)),window.getColombiaDateStr(c)}function Aa(t){return t<0?"por_vencer":t<=30?"b0_30":t<=60?"b31_60":t<=90?"b61_90":"b90p"}async function We({mode:t="cxc",asOfDate:r=todayStr(),thirdType:c="",sellerId:v="",accountCodes:d="",bypassCache:T=!1}={}){const N=ge(),D=`${t}|${r}|${c}|${v}|${d}|${N}`;if(!T&&_t.portfolioCache[D])return _t.portfolioCache[D];const F=await pb.send(`/api/gravy/report-portfolio-aging?mode=${t}&asOfDate=${r}&thirdType=${encodeURIComponent(c)}&sellerId=${encodeURIComponent(v)}&accountCodes=${encodeURIComponent(d)}${N}`,{method:"GET"});return _t.portfolioCache[D]=F||[],F||[]}async function Da({mode:t="cxc",asOfDate:r=todayStr(),sellerId:c="",accountCodes:v=""}={}){return We({mode:t,asOfDate:r,thirdType:"",sellerId:c,accountCodes:v})}async function to(t){var g,l,f;const r=qt();if(!r)return;const c=t==="cxc",v=c?"Saldos de Cuentas por Cobrar":"Saldos de Cuentas por Pagar",d=c?"CLIENTE":"PROVEEDOR",T=c?"clientes":"proveedores";r.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">${a(v)}</h4>
      <div class="grid grid-cols-1 md:grid-cols-5 gap-3">
        <div class="form-group">
          <label class="form-label">Corte</label>
          <input id="bal-cutoff" type="date" class="form-input" value="${todayStr()}">
        </div>
        <div class="form-group">
          <label class="form-label">Tipo de tercero</label>
          <select id="bal-third-type" class="form-input">
            <option value="">Todos</option>
            <option value="CLIENTE" ${d==="CLIENTE"?"selected":""}>Cliente</option>
            <option value="PROVEEDOR" ${d==="PROVEEDOR"?"selected":""}>Proveedor</option>
            <option value="OTRO">Otro</option>
          </select>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-primary w-full" id="btn-gen-bal"><i class="fas fa-filter"></i> Generar</button>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-outline w-full" id="btn-pdf-bal" disabled><i class="fas fa-file-pdf"></i> PDF</button>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-outline w-full" id="btn-exp-bal" disabled><i class="fas fa-file-excel"></i> Exportar</button>
        </div>
      </div>
      <p class="text-xs mt-3" style="color:#6B7280">Reporte de saldo abierto por documento de cruce, agrupado por tercero y cuenta (${a(T)}).</p>
    </div>
    <div id="bal-results" class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-calendar-days mr-2"></i>Selecciona filtros y pulsa Generar.
    </div>`;let N=[],D=[];const F=async()=>{const y=$("#bal-results");if(!y)return;const o=getInputVal("bal-cutoff"),L=getSelectVal("bal-third-type");if(!o)return showToast("Selecciona la fecha de corte.","warning");y.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando reporte...</div>';try{const _=await We({mode:t,asOfDate:o,thirdType:L});if(!_.length){y.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF">No hay saldos abiertos para los filtros seleccionados.</div>',N=[],D=[],$("#btn-exp-bal")&&($("#btn-exp-bal").disabled=!0),$("#btn-pdf-bal")&&($("#btn-pdf-bal").disabled=!0);return}const w=new Map;for(const s of _){const e=`${s.third_id}|${s.account_id}`;w.has(e)||w.set(e,{third_name:s.third_name,third_doc:s.third_doc,third_type:s.third_type,account_code:s.account_code,account_name:s.account_name,docs_count:0,open_total:0,max_days:0});const i=w.get(e);i.docs_count+=1,i.open_total+=Number(s.open||0),i.max_days=Math.max(i.max_days,Number(s.days||0))}const E=[...w.values()].sort((s,e)=>{const i=`${s.third_name}|${s.account_code}`,p=`${e.third_name}|${e.account_code}`;return i.localeCompare(p)}),m=E.reduce((s,e)=>s+Number(e.open_total||0),0),n=E.reduce((s,e)=>s+Number(e.docs_count||0),0);y.innerHTML=`
        <div class="p-4 border-b flex flex-wrap items-center justify-between gap-3" style="border-color:#F3F4F6">
          <p class="text-sm" style="color:#6B7280">Terceros/cuentas: <strong>${fmtN(E.length)}</strong> · Documentos: <strong>${fmtN(n)}</strong> · Saldo abierto: <strong>${fmt(m)}</strong></p>
        </div>
        <div class="overflow-x-auto" style="max-height:460px">
          <table class="data-table">
            <thead><tr><th>Tercero</th><th>Cuenta</th><th># Docs</th><th>Antigüedad máx. (días)</th><th>Saldo abierto</th></tr></thead>
            <tbody>
              ${E.map(s=>`<tr>
                <td>${a(s.third_doc?`${s.third_doc} - ${s.third_name}`:s.third_name)}</td>
                <td>${a(s.account_code)} - ${a(s.account_name)}</td>
                <td>${fmtN(s.docs_count)}</td>
                <td>${fmtN(s.max_days)}</td>
                <td class="font-semibold" style="color:${c?"#065F46":"#1E3A8A"}">${fmt(s.open_total)}</td>
              </tr>`).join("")}
            </tbody>
            <tfoot><tr><td colspan="4" class="font-bold">Total saldo abierto</td><td class="font-bold">${fmt(m)}</td></tr></tfoot>
          </table>
        </div>`,N=E.map(s=>({tercero:s.third_name,documento:s.third_doc,tipo_tercero:s.third_type,cuenta_codigo:s.account_code,cuenta_nombre:s.account_name,documentos:s.docs_count,antiguedad_max_dias:s.max_days,saldo_abierto:s.open_total})),D=E.map(s=>({...s})),$("#btn-exp-bal")&&($("#btn-exp-bal").disabled=!N.length),$("#btn-pdf-bal")&&($("#btn-pdf-bal").disabled=!D.length)}catch(_){y.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(_.message)}</div>`,N=[],D=[],$("#btn-exp-bal")&&($("#btn-exp-bal").disabled=!0),$("#btn-pdf-bal")&&($("#btn-pdf-bal").disabled=!0)}};(g=$("#btn-gen-bal"))==null||g.addEventListener("click",F),(l=$("#btn-exp-bal"))==null||l.addEventListener("click",()=>{N.length&&exportToExcel(N,[{key:"tercero",label:"Tercero"},{key:"documento",label:"Documento"},{key:"cuenta_codigo",label:"Código cuenta"},{key:"cuenta_nombre",label:"Nombre cuenta"},{key:"documentos",label:"# Documentos"},{key:"antiguedad_max_dias",label:"Antigüedad máx. (días)"},{key:"saldo_abierto",label:"Saldo abierto"}],t==="cxc"?"saldos_cuentas_por_cobrar":"saldos_cuentas_por_pagar")}),(f=$("#btn-pdf-bal"))==null||f.addEventListener("click",async()=>{if(D.length)try{const y=ne();if(!y)return;const o=getInputVal("bal-cutoff")||todayStr(),L=getSelectVal("bal-third-type")||"TODOS",_=await Kt(),w=new y({orientation:"portrait",unit:"pt",format:"letter"}),E=re(w,_,{title:v,subtitles:[`Corte: ${o}`,`Tipo de tercero: ${L}`]}),m=D.reduce((e,i)=>e+Number(i.open_total||0),0),n=D.reduce((e,i)=>e+Number(i.docs_count||0),0),s=D.map(e=>[e.third_doc?`${e.third_doc} - ${e.third_name}`:e.third_name,`${e.account_code} - ${e.account_name}`.trim(),fmtN(e.docs_count),fmtN(e.max_days),Z(e.open_total||0)]);s.push(["TOTAL","",fmtN(n),"",Z(m)]),w.autoTable({startY:E.startY,head:[["Tercero","Cuenta","# Docs","Antiguedad max. (dias)","Saldo abierto"]],body:s,theme:"plain",margin:{top:E.startY,left:E.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.2,textColor:[55,55,55],cellPadding:2.4,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:7.3,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:170},1:{cellWidth:195},2:{cellWidth:56,halign:"right"},3:{cellWidth:63,halign:"right"},4:{cellWidth:80,halign:"right"}},didParseCell:e=>{if(e.section!=="body")return;e.row.index===s.length-1&&(e.cell.styles.fontStyle="bold",e.cell.styles.fillColor=[236,236,236],e.cell.styles.textColor=[13,33,55],e.cell.styles.lineWidth={top:.2},e.cell.styles.lineColor=[13,33,55])},didDrawPage:e=>Zt(w,e.pageNumber)}),w.save(`${t==="cxc"?"saldos_cuentas_por_cobrar":"saldos_cuentas_por_pagar"}_${o}.pdf`)}catch(y){showToast(`Error al generar PDF: ${y.message}`,"error")}})}async function Co(){var w,E,m;const t=qt();if(!t)return;let r=[],c=[];try{const[n,s]=await Promise.all([pb.listAll("third_parties",{filter:'type="EMPLEADO" || type="VENDEDOR"',sort:"name",fields:"id,name,doc_number"}).catch(()=>[]),API.getAccounts(!0).catch(()=>[])]);r=n||[],c=(s||[]).filter(e=>e.maneja_cruce===1||e.maneja_cruce===!0||e.maneja_cruce==="1"),c.sort((e,i)=>String(e.code||"").localeCompare(String(i.code||"")))}catch{}t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">Cartera por Edades (Por Vencer / 0-30-60-90+)</h4>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
        <div class="form-group">
          <label class="form-label">Fecha de corte</label>
          <input id="age-cutoff" type="date" class="form-input" value="${todayStr()}">
        </div>
        <div class="form-group">
          <label class="form-label">Tipo de cartera</label>
          <select id="age-mode" class="form-input">
            <option value="cxc">Clientes (CxC) — Ctas. 1305 / Cuentas con cruce</option>
            <option value="cxp">Proveedores (CxP) — Ctas. 2205 / Cuentas con cruce</option>
          </select>
        </div>
        <div class="form-group relative" id="age-accounts-wrap">
          <label class="form-label flex justify-between items-center">
            <span>Cuentas con Cruce</span>
            <span id="age-acc-badge" class="badge badge-info text-xs hidden" style="font-size:10px; padding:1px 6px;">0 sel.</span>
          </label>
          <div class="relative">
            <button type="button" id="age-acc-btn" class="form-input text-left flex justify-between items-center w-full" style="cursor:pointer; background:#fff;">
              <span id="age-acc-label" class="truncate text-sm" style="color:#374151;">Todas según tipo de cartera</span>
              <i class="fas fa-chevron-down text-xs ml-2 text-gray-400"></i>
            </button>
            <div id="age-acc-panel" class="hidden absolute z-50 left-0 right-0 mt-1 bg-white border rounded shadow-2xl p-2.5 max-h-64 overflow-y-auto" style="border-color:#D1D5DB; min-width: 320px;">
              <div class="mb-2">
                <input type="text" id="age-acc-search" placeholder="🔍 Filtrar cuenta..." class="form-input text-xs w-full py-1 px-2 mb-1.5" />
                <div class="flex justify-between items-center px-1 text-xs text-gray-500">
                  <button type="button" id="age-acc-select-all" class="text-primary hover:underline font-semibold">Seleccionar visibles</button>
                  <button type="button" id="age-acc-clear" class="text-red-500 hover:underline">Limpiar filtro</button>
                </div>
              </div>
              <div id="age-acc-items" class="space-y-1 text-xs">
                ${c.map(n=>`
                  <label class="flex items-center gap-2 p-1.5 rounded hover:bg-gray-100 cursor-pointer age-acc-item" data-code="${a(n.code)}" data-name="${a(n.name)}">
                    <input type="checkbox" class="age-acc-cb rounded" value="${a(n.code)}" />
                    <span class="font-mono text-gray-700 font-semibold">${a(n.code)}</span>
                    <span class="truncate text-gray-600">${a(n.name)}</span>
                  </label>
                `).join("")}
                ${c.length?"":'<div class="text-gray-400 p-2 text-center">No hay cuentas con cruce configuradas</div>'}
              </div>
            </div>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Vendedor / Asesor</label>
          <select id="age-seller" class="form-input">
            <option value="">Todos los vendedores</option>
            <option value="sin_vendedor">Sin vendedor asignado</option>
            ${r.map(n=>`<option value="${a(n.id)}">${a(n.name)}${n.doc_number?` (${a(n.doc_number)})`:""}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t" style="border-color:#F3F4F6;">
        <p class="text-xs text-gray-500 mb-0"><i class="fas fa-info-circle mr-1" style="color:#4F46E5"></i>Filtra una o varias cuentas específicas con manejo de cruce (ej. <strong>11050502</strong>, 13050501, 13459501), o déjalo sin selección para aplicar la cartera estándar.</p>
        <div class="flex items-center gap-2">
          <button class="btn btn-primary" id="btn-gen-aging"><i class="fas fa-filter mr-1"></i> Generar</button>
          <button class="btn btn-outline" id="btn-pdf-aging" disabled><i class="fas fa-file-pdf mr-1"></i> PDF</button>
          <button class="btn btn-outline" id="btn-exp-aging" disabled><i class="fas fa-file-excel mr-1"></i> Excel</button>
        </div>
      </div>
    </div>
    <div id="aging-results" class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-hourglass-half mr-2"></i>Selecciona filtros y pulsa Generar.
    </div>`;const v=$("#age-accounts-wrap"),d=$("#age-acc-btn"),T=$("#age-acc-panel"),N=$("#age-acc-label"),D=$("#age-acc-badge"),F=$("#age-acc-search"),g=$("#age-acc-select-all"),l=$("#age-acc-clear"),f=()=>{const n=Array.from(t.querySelectorAll(".age-acc-cb:checked"));if(n.length===0)N&&(N.textContent="Todas según tipo de cartera"),D&&(D.classList.add("hidden"),D.textContent="");else if(n.length===1){const s=n[0].value,e=c.find(i=>i.code===s);N&&(N.textContent=e?`${s} - ${e.name}`:s),D&&(D.classList.remove("hidden"),D.textContent="1 sel.")}else N&&(N.textContent=`${n.length} cuentas seleccionadas`),D&&(D.classList.remove("hidden"),D.textContent=`${n.length} sel.`)};d&&T&&(d.addEventListener("click",n=>{n.stopPropagation(),T.classList.toggle("hidden"),!T.classList.contains("hidden")&&F&&F.focus()}),document.addEventListener("click",n=>{v&&!v.contains(n.target)&&T.classList.add("hidden")})),F&&F.addEventListener("input",()=>{const n=F.value.toLowerCase().trim();t.querySelectorAll(".age-acc-item").forEach(e=>{const i=(e.getAttribute("data-code")||"").toLowerCase(),p=(e.getAttribute("data-name")||"").toLowerCase();!n||i.includes(n)||p.includes(n)?e.classList.remove("hidden"):e.classList.add("hidden")})}),t.querySelectorAll(".age-acc-cb").forEach(n=>{n.addEventListener("change",f)}),g&&g.addEventListener("click",n=>{n.preventDefault(),Array.from(t.querySelectorAll(".age-acc-item:not(.hidden) .age-acc-cb")).forEach(e=>e.checked=!0),f()}),l&&l.addEventListener("click",n=>{n.preventDefault(),Array.from(t.querySelectorAll(".age-acc-cb")).forEach(e=>e.checked=!1),f()});let y=[],o=[],L={};const _=async()=>{const n=$("#aging-results");if(!n)return;const s=getInputVal("age-cutoff"),e=getSelectVal("age-mode")||"cxc",i=getSelectVal("age-seller")||"";if(!s)return showToast("Selecciona la fecha de corte.","warning");n.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando cartera por edades...</div>';try{const p=Array.from(t.querySelectorAll(".age-acc-cb:checked")),u=p.map(S=>S.value.trim()).join(","),R=await Da({mode:e,asOfDate:s,sellerId:i,accountCodes:u});if(!R.length){n.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF">No hay cartera abierta para los filtros seleccionados.</div>',y=[],o=[],$("#btn-exp-aging")&&($("#btn-exp-aging").disabled=!0),$("#btn-pdf-aging")&&($("#btn-pdf-aging").disabled=!0);return}const I=R.map(S=>{const P=S.bucket==="saldo_a_favor"?Math.abs(Number(S.open||0)):0;return{tercero:S.third_name,documento_tercero:S.third_doc,vendedor:S.seller_name||"Sin Vendedor",vendedor_doc:S.seller_doc||"",vendedor_id:S.seller_id||"",cuenta_id:S.account_id,cuenta:`${S.account_code} - ${S.account_name}`.trim(),cuenta_code:S.account_code,documento_cruce:S.doc_ref,fecha_documento:S.doc_date,plazo_dias:Number(S.payment_days||0),vencimiento:S.due_date,expired_days:Number(S.expired_days||0),saldo_a_favor:P,por_vencer:S.bucket==="por_vencer"?Number(S.open||0):0,de_0_a_30:S.bucket==="b0_30"?Number(S.open||0):0,de_31_a_60:S.bucket==="b31_60"?Number(S.open||0):0,de_61_a_90:S.bucket==="b61_90"?Number(S.open||0):0,mayor_a_90:S.bucket==="b90p"?Number(S.open||0):0,total:Number(S.open||0)}}).sort((S,U)=>{const P=`${S.cuenta_code}|${S.tercero}|${S.fecha_documento}|${S.documento_cruce}`,h=`${U.cuenta_code}|${U.tercero}|${U.fecha_documento}|${U.documento_cruce}`;return P.localeCompare(h)}),b=I.reduce((S,U)=>(S.saldo_a_favor+=U.saldo_a_favor,S.por_vencer+=U.por_vencer,S.de_0_a_30+=U.de_0_a_30,S.de_31_a_60+=U.de_31_a_60,S.de_61_a_90+=U.de_61_a_90,S.mayor_a_90+=U.mayor_a_90,S.total+=U.total,S),{saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0}),G=e==="cxc"?"Clientes (CxC)":"Proveedores (CxP)",B=r.find(S=>S.id===i),x=i==="sin_vendedor"?"Sin Vendedor Asignado":B?B.name:"Todos los Vendedores",k=new Map;for(const S of I)k.has(S.cuenta)||k.set(S.cuenta,[]),k.get(S.cuenta).push(S);const H=[];for(const[S,U]of k){H.push(`<tr style="background:#F0F4F8">
            <td colspan="13" style="font-weight:600;padding:5px 10px;font-size:12px;color:#0D2137;border-top:1px solid #D1D5DB">
              <i class="fas fa-bookmark mr-1" style="color:#E87D1E"></i>${a(S)}
            </td>
          </tr>`);let P={saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};const h=new Map;for(const j of U){const O=j.tercero;h.has(O)||h.set(O,[]),h.get(O).push(j)}for(const[j,O]of h){let M={saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};for(const V of O){const J=V.saldo_a_favor>0?"#2563EB":V.expired_days<0?"#059669":V.expired_days<=30?"#D97706":"#EF4444";H.push(`<tr>
              <td>${a(V.documento_tercero?`${V.documento_tercero} - ${V.tercero}`:V.tercero)}</td>
              <td><span class="badge badge-gray text-xs" style="white-space:nowrap"><i class="fas fa-user-tag mr-1" style="color:#0D9488"></i>${a(V.vendedor)}</span></td>
              <td><span class="font-mono">${a(V.documento_cruce)}</span></td>
              <td>${a(V.fecha_documento)}</td>
              <td style="text-align:right">${fmtN(V.plazo_dias)}</td>
              <td>${a(V.vencimiento)}</td>
              <td style="color:#2563EB;font-weight:${V.saldo_a_favor>0?"600":"400"}">${V.saldo_a_favor>0?`-${fmt(V.saldo_a_favor)}`:fmt(0)}</td>
              <td style="color:${J};font-weight:${V.por_vencer>0?"600":"400"}">${fmt(V.por_vencer)}</td>
              <td>${fmt(V.de_0_a_30)}</td>
              <td>${fmt(V.de_31_a_60)}</td>
              <td>${fmt(V.de_61_a_90)}</td>
              <td>${fmt(V.mayor_a_90)}</td>
              <td class="font-semibold" style="color:#0D2137">${fmt(V.total)}</td>
            </tr>`),M.saldo_a_favor+=V.saldo_a_favor,M.por_vencer+=V.por_vencer,M.de_0_a_30+=V.de_0_a_30,M.de_31_a_60+=V.de_31_a_60,M.de_61_a_90+=V.de_61_a_90,M.mayor_a_90+=V.mayor_a_90,M.total+=V.total}H.push(`<tr style="background:#F9FAFB">
            <td colspan="6" class="font-semibold text-xs" style="padding-left: 20px; color:#4B5563">Subtotal ${a(j)}</td>
            <td class="font-semibold text-xs text-right" style="color:#2563EB">${M.saldo_a_favor>0?`-${fmt(M.saldo_a_favor)}`:fmt(0)}</td>
            <td class="font-semibold text-xs text-right" style="color:#059669">${fmt(M.por_vencer)}</td>
            <td class="font-semibold text-xs text-right" style="color:#4B5563">${fmt(M.de_0_a_30)}</td>
            <td class="font-semibold text-xs text-right" style="color:#4B5563">${fmt(M.de_31_a_60)}</td>
            <td class="font-semibold text-xs text-right" style="color:#4B5563">${fmt(M.de_61_a_90)}</td>
            <td class="font-semibold text-xs text-right" style="color:#4B5563">${fmt(M.mayor_a_90)}</td>
            <td class="font-semibold text-xs text-right" style="color:#1F2937">${fmt(M.total)}</td>
          </tr>`),P.saldo_a_favor+=M.saldo_a_favor,P.por_vencer+=M.por_vencer,P.de_0_a_30+=M.de_0_a_30,P.de_31_a_60+=M.de_31_a_60,P.de_61_a_90+=M.de_61_a_90,P.mayor_a_90+=M.mayor_a_90,P.total+=M.total}H.push(`<tr style="background:#FDF6E3">
            <td colspan="6" class="font-bold">Subtotal Cuenta ${a(S)}</td>
            <td class="font-bold" style="color:#2563EB">${P.saldo_a_favor>0?`-${fmt(P.saldo_a_favor)}`:fmt(0)}</td>
            <td class="font-bold" style="color:#059669">${fmt(P.por_vencer)}</td>
            <td class="font-bold">${fmt(P.de_0_a_30)}</td>
            <td class="font-bold">${fmt(P.de_31_a_60)}</td>
            <td class="font-bold">${fmt(P.de_61_a_90)}</td>
            <td class="font-bold">${fmt(P.mayor_a_90)}</td>
            <td class="font-bold" style="color:#0D2137">${fmt(P.total)}</td>
          </tr>`)}n.innerHTML=`
        <div class="p-4 border-b" style="border-color:#F3F4F6">
          <p class="text-sm" style="color:#6B7280">Cartera: <strong>${a(G)}</strong> · Vendedor: <strong>${a(x)}</strong> · Corte: <strong>${a(s)}</strong> · Documentos: <strong>${fmtN(I.length)}</strong> · Total Neto: <strong>${fmt(b.total)}</strong></p>
        </div>
        <div class="overflow-x-auto" style="max-height:480px">
          <table class="data-table">
            <thead><tr>
              <th>Tercero</th><th>Vendedor</th><th>Doc. Cruce</th><th>Fecha Doc.</th>
              <th style="text-align:right">Plazo</th><th>Vencimiento</th>
              <th style="color:#2563EB">Saldo a Favor</th><th>Por Vencer</th><th>0-30 días</th><th>31-60 días</th><th>61-90 días</th><th>Más de 90</th><th>Total</th>
            </tr></thead>
            <tbody>${H.join("")}</tbody>
            <tfoot>
              <tr>
                <td colspan="6" class="font-bold">Total general</td>
                <td class="font-bold" style="color:#2563EB">${b.saldo_a_favor>0?`-${fmt(b.saldo_a_favor)}`:fmt(0)}</td>
                <td class="font-bold" style="color:#059669">${fmt(b.por_vencer)}</td>
                <td class="font-bold">${fmt(b.de_0_a_30)}</td>
                <td class="font-bold">${fmt(b.de_31_a_60)}</td>
                <td class="font-bold">${fmt(b.de_61_a_90)}</td>
                <td class="font-bold">${fmt(b.mayor_a_90)}</td>
                <td class="font-bold">${fmt(b.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>`,y=I.map(S=>({...S})),o=I.map(S=>({...S}));const A=p.length?`${p.length} cuenta(s) filtrada(s)`:"";L={asOfDate:s,mode:e,carteraLabel:G,sellerLabel:x,accountLabel:A},$("#btn-exp-aging")&&($("#btn-exp-aging").disabled=!y.length),$("#btn-pdf-aging")&&($("#btn-pdf-aging").disabled=!o.length)}catch(p){n.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(p.message)}</div>`,y=[],o=[],$("#btn-exp-aging")&&($("#btn-exp-aging").disabled=!0),$("#btn-pdf-aging")&&($("#btn-pdf-aging").disabled=!0)}};(w=$("#btn-gen-aging"))==null||w.addEventListener("click",_),(E=$("#btn-exp-aging"))==null||E.addEventListener("click",()=>{y.length&&exportToExcel(y,[{key:"tercero",label:"Tercero"},{key:"documento_tercero",label:"Documento tercero"},{key:"vendedor",label:"Vendedor / Asesor"},{key:"cuenta",label:"Cuenta"},{key:"documento_cruce",label:"Doc. Cruce"},{key:"fecha_documento",label:"Fecha documento"},{key:"plazo_dias",label:"Plazo (días)"},{key:"vencimiento",label:"Vencimiento"},{key:"saldo_a_favor",label:"Saldo a Favor"},{key:"por_vencer",label:"Por Vencer"},{key:"de_0_a_30",label:"0-30 días"},{key:"de_31_a_60",label:"31-60 días"},{key:"de_61_a_90",label:"61-90 días"},{key:"mayor_a_90",label:"Más de 90 días"},{key:"total",label:"Total"}],`cartera_por_edades_${L.mode||"cxc"}`)}),(m=$("#btn-pdf-aging"))==null||m.addEventListener("click",async()=>{if(o.length)try{const n=ne();if(!n)return;const{asOfDate:s,carteraLabel:e,sellerLabel:i}=L,p=o.reduce((S,U)=>(S.saldo_a_favor+=Number(U.saldo_a_favor||0),S.por_vencer+=Number(U.por_vencer||0),S.de_0_a_30+=Number(U.de_0_a_30||0),S.de_31_a_60+=Number(U.de_31_a_60||0),S.de_61_a_90+=Number(U.de_61_a_90||0),S.mayor_a_90+=Number(U.mayor_a_90||0),S.total+=Number(U.total||0),S),{saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0}),u=await Kt(),R=new n({orientation:"landscape",unit:"pt",format:"letter"}),I=re(R,u,{title:"Cartera por Edades",subtitles:[`Corte: ${s}`,`Cartera: ${e}`,`Vendedor: ${i||"Todos los Vendedores"}`,L.accountLabel?`Cuentas: ${L.accountLabel}`:""].filter(Boolean)}),b=[],G=new Map;for(const S of o)G.has(S.cuenta)||G.set(S.cuenta,[]),G.get(S.cuenta).push(S);const B=new Set,x=new Set,k=new Set;let H=0;const A=G.size>1;for(const[S,U]of G){A&&(b.push([{content:S,colSpan:13,styles:{fontStyle:"bold",fillColor:[235,240,248],textColor:[13,33,55]}}]),B.add(H++));const P=new Map;for(const j of U){const O=j.tercero;P.has(O)||P.set(O,[]),P.get(O).push(j)}let h={saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};for(const[j,O]of P){let M={saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};for(const V of O)b.push([V.documento_tercero?`${V.documento_tercero} - ${V.tercero}`:V.tercero,V.vendedor||"Sin Vendedor",V.documento_cruce,V.fecha_documento,String(V.plazo_dias||0),V.vencimiento,V.saldo_a_favor>0?`-${Z(V.saldo_a_favor)}`:Z(0),Z(V.por_vencer),Z(V.de_0_a_30),Z(V.de_31_a_60),Z(V.de_61_a_90),Z(V.mayor_a_90),Z(V.total)]),M.saldo_a_favor+=Number(V.saldo_a_favor||0),M.por_vencer+=Number(V.por_vencer||0),M.de_0_a_30+=Number(V.de_0_a_30||0),M.de_31_a_60+=Number(V.de_31_a_60||0),M.de_61_a_90+=Number(V.de_61_a_90||0),M.mayor_a_90+=Number(V.mayor_a_90||0),M.total+=Number(V.total||0),H++;b.push([`Subtotal ${j}`,"","","","","",M.saldo_a_favor>0?`-${Z(M.saldo_a_favor)}`:Z(0),Z(M.por_vencer),Z(M.de_0_a_30),Z(M.de_31_a_60),Z(M.de_61_a_90),Z(M.mayor_a_90),Z(M.total)]),k.add(H++),h.saldo_a_favor+=M.saldo_a_favor,h.por_vencer+=M.por_vencer,h.de_0_a_30+=M.de_0_a_30,h.de_31_a_60+=M.de_31_a_60,h.de_61_a_90+=M.de_61_a_90,h.mayor_a_90+=M.mayor_a_90,h.total+=M.total}A&&(b.push([`Subtotal Cuenta ${S}`,"","","","","",h.saldo_a_favor>0?`-${Z(h.saldo_a_favor)}`:Z(0),Z(h.por_vencer),Z(h.de_0_a_30),Z(h.de_31_a_60),Z(h.de_61_a_90),Z(h.mayor_a_90),Z(h.total)]),x.add(H++))}b.push(["TOTAL","","","","","",p.saldo_a_favor>0?`-${Z(p.saldo_a_favor)}`:Z(0),Z(p.por_vencer),Z(p.de_0_a_30),Z(p.de_31_a_60),Z(p.de_61_a_90),Z(p.mayor_a_90),Z(p.total)]),R.autoTable({startY:I.startY,head:[["Tercero","Vendedor","Cruce","Fecha","Plazo","Vencimiento","Saldo a Favor","Por Vencer","0-30","31-60","61-90",">90","Total"]],body:b,theme:"plain",margin:{top:I.startY,left:I.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7,textColor:[55,55,55],cellPadding:2.2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:7.3,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:120},1:{cellWidth:80},2:{cellWidth:55},3:{cellWidth:44},4:{cellWidth:26,halign:"right"},5:{cellWidth:44},6:{cellWidth:50,halign:"right"},7:{cellWidth:50,halign:"right"},8:{cellWidth:40,halign:"right"},9:{cellWidth:40,halign:"right"},10:{cellWidth:40,halign:"right"},11:{cellWidth:40,halign:"right"},12:{cellWidth:55,halign:"right"}},didParseCell:S=>{if(S.section!=="body")return;const U=S.row.index===b.length-1,P=x.has(S.row.index),h=k.has(S.row.index);U?(S.cell.styles.fontStyle="bold",S.cell.styles.fillColor=[236,236,236],S.cell.styles.textColor=[13,33,55],S.cell.styles.lineWidth={top:.2},S.cell.styles.lineColor=[13,33,55]):P?(S.cell.styles.fontStyle="bold",S.cell.styles.fillColor=[253,246,227],S.cell.styles.textColor=[13,33,55],S.cell.styles.lineWidth={top:.1},S.cell.styles.lineColor=[13,33,55]):h&&(S.cell.styles.fontStyle="bold",S.cell.styles.fillColor=[249,250,251],S.cell.styles.textColor=[55,65,81],S.cell.styles.lineWidth={top:.05},S.cell.styles.lineColor=[200,200,200])},didDrawPage:S=>Zt(R,S.pageNumber)}),R.save(`cartera_por_edades_${L.mode||"cxc"}_${s}.pdf`)}catch(n){showToast(`Error al generar PDF: ${n.message}`,"error")}})}async function Eo(){var F,g,l;const t=qt();if(!t)return;const r=todayStr(),c=`${r.slice(0,7)}-01`,v=await ft(["trial_show_signatures_default","show_signatures_default"],"0"),d=String(v).trim()==="1"||String(v).toLowerCase()==="true";t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">Balance de Prueba (Detallado)</h4>
      <div class="grid grid-cols-1 md:grid-cols-10 gap-3">
        <div class="form-group">
          <label class="form-label">Libro Contable</label>
          <select id="trial-book-type" class="form-input">
            <option value="niif" ${_t.bookType==="niif"?"selected":""}>📘 NIIF (Financiero)</option>
            <option value="local" ${_t.bookType==="local"?"selected":""}>📙 Local (Fiscal)</option>
            <option value="all" ${_t.bookType==="all"?"selected":""}>📚 Multilibro (Todos)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Desde</label>
          <input id="trial-from" type="date" class="form-input" value="${c}">
        </div>
        <div class="form-group">
          <label class="form-label">Hasta</label>
          <input id="trial-to" type="date" class="form-input" value="${r}">
        </div>
        <div class="form-group">
          <label class="form-label">Cuenta / Grupo</label>
          <input id="trial-account-prefix" type="text" class="form-input" placeholder="Todas (ej. 24, 1105)" list="trial-accounts-list" autocomplete="off">
          <datalist id="trial-accounts-list"></datalist>
        </div>
        <div class="form-group">
          <label class="form-label">Nivel de información</label>
          <select id="trial-level" class="form-input">
            <option value="all">Todos</option>
            <option value="1">Nivel 1</option>
            <option value="2">Nivel 2</option>
            <option value="3" selected>Nivel 3</option>
            <option value="4">Nivel 4</option>
            <option value="5">Nivel 5</option>
            <option value="6">Nivel 6</option>
          </select>
        </div>
        <div class="form-group flex items-end">
          <label class="inline-flex items-center gap-2 text-sm" style="color:#374151">
            <input id="trial-show-third" type="checkbox">
            Mostrar terceros
          </label>
        </div>
        <div class="form-group flex items-end">
          <label class="inline-flex items-center gap-2 text-sm" style="color:#374151">
            <input id="trial-show-signatures" type="checkbox" ${d?"checked":""}>
            Mostrar firmas
          </label>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-primary w-full" id="btn-gen-trial"><i class="fas fa-filter"></i> Generar</button>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-outline w-full" id="btn-pdf-trial" disabled><i class="fas fa-file-pdf"></i> PDF</button>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-outline w-full" id="btn-exp-trial" disabled><i class="fas fa-file-excel"></i> Exportar</button>
        </div>
      </div>
    </div>
    <div id="trial-results" class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-calendar-days mr-2"></i>Selecciona el lapso y pulsa Generar.
    </div>`,me().then(({accounts:f})=>{const y=$("#trial-accounts-list");if(y&&f&&f.length){const o=[...f].sort((L,_)=>String(L.code||"").localeCompare(String(_.code||"")));y.innerHTML=o.map(L=>`<option value="${a(L.code)}">${a(L.code)} - ${a(L.name)}</option>`).join("")}}).catch(()=>{});let T=[],N=null;const D=async()=>{var e,i,p,u,R;const f=$("#trial-results");if(!f)return;const y=getSelectVal("trial-book-type");y&&(_t.bookType=y,localStorage.setItem("report_book_type",y));const o=getInputVal("trial-from"),L=getInputVal("trial-to"),w=getInputVal("trial-account-prefix").trim().split(" ")[0].replace(/[^a-zA-Z0-9]/g,""),E=getSelectVal("trial-level"),m=E==="all"?Number.POSITIVE_INFINITY:Number(E||3),n=getCheckVal("trial-show-third"),s=getCheckVal("trial-show-signatures");if(!o||!L)return showToast("Selecciona el lapso (desde y hasta).","warning");if(o>L)return showToast("La fecha Desde no puede ser mayor que Hasta.","warning");f.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Balance de Prueba...</div>';try{const{accounts:I}=await me(),b=!!((e=window.ENABLED_MODULES)!=null&&e.has("copropiedades")||(i=window.ENABLED_MODULES)!=null&&i.has("full")),G=new Set,B=new Map,x=new Map;if(b){try{const C=await api.getPhProperties(!1).catch(()=>[]),Y=Array.isArray(C)?C:(C==null?void 0:C.items)||[];for(const Q of Y)Q.id&&B.set(String(Q.id).toLowerCase(),Q),Q.code&&x.set(String(Q.code).toUpperCase().trim(),Q)}catch{}try{const C=await api.getPhBillingConcepts(!1).catch(()=>[]);for(const Y of C)Y.account_id&&G.add(Y.account_id),Y.cxc_account_id&&G.add(Y.cxc_account_id)}catch{}try{const C=await ft(["ph_config_v1"],"{}"),Y=JSON.parse(C||"{}");if(Y.cxc_code){const Q=I.find(K=>K.code===Y.cxc_code);Q&&G.add(Q.id)}if(Y.income_code){const Q=I.find(K=>K.code===Y.income_code);Q&&G.add(Q.id)}if(Y.late_fee_income_code){const Q=I.find(K=>K.code===Y.late_fee_income_code);Q&&G.add(Q.id)}}catch{}I.filter(C=>{const Y=String(C.code||"");return Y.startsWith("1345")||Y.startsWith("4170")||Y.startsWith("4210")}).forEach(C=>G.add(C.id))}const k=`/api/gravy/report-trial-balance?fromDate=${o}&toDate=${L}&includeThird=${n}${b?"&includeProperty=true":""}${w?`&accountPrefix=${encodeURIComponent(w)}`:""}${ge()}`,H=await pb.send(k,{method:"GET"}),A=new Map(I.map(C=>[C.id,{id:C.id,code:String(C.code||""),name:String(C.name||""),level:Number(C.level||1),parent_code:String(C.parent_code||""),ownPrev:0,ownDebit:0,ownCredit:0,prev:0,debit:0,credit:0,current:0,third:new Map,towers:new Map,children:[]}])),S=new Map;A.forEach(C=>{C.code&&S.set(C.code,C)});for(const C of H){const Y=A.get(C.accountId);if(!Y)continue;const Q=Number(C.prevBalance||0),K=Number(C.debitSum||0),st=Number(C.creditSum||0);if(Y.ownPrev+=Q,Y.ownDebit+=K,Y.ownCredit+=st,b&&G.has(Y.id)){let tt=String(C.propertyTower||"").trim(),at=null;if(C.propertyId&&(at=B.get(String(C.propertyId).toLowerCase())),!at&&C.propertyCode&&(at=x.get(String(C.propertyCode).toUpperCase().trim())),!tt&&at&&at.tower&&(tt=String(at.tower).trim()),!tt&&(C.propertyName||C.propertyCode)){const xt=String(C.propertyName||"").match(/Torre\s+([A-Za-z0-9]+)/i);xt&&(tt=`Torre ${xt[1].toUpperCase()}`)}tt||(tt="Sin Torre / General"),Y.towers.has(tt)||Y.towers.set(tt,{name:tt,prev:0,debit:0,credit:0,current:0,third:new Map});const it=Y.towers.get(tt);if(it.prev+=Q,it.debit+=K,it.credit+=st,it.current=it.prev+it.debit-it.credit,n){const xt=C.thirdPartyId||"NO_TERCERO",dt=C.thirdPartyName||"Sin tercero",St=C.thirdPartyDoc||"",Pt=(C.propertyId||"").trim(),At=(C.propertyCode||"").trim(),wt=(C.propertyName||"").trim(),ht=Pt?`__PROP_${Pt}`:"",Wt=`${xt}${ht}`;let Ht=St?`${dt} (NIT: ${St})`:dt;(At||wt)&&(Ht=`[${At&&wt?wt.toLowerCase().includes(At.toLowerCase())?wt:`${At} - ${wt}`:At||wt}] ${Ht}`),it.third.has(Wt)||it.third.set(Wt,{id:Wt,name:Ht,propertyId:Pt,propertyCode:At,propertyName:wt,prev:0,debit:0,credit:0,current:0});const Xt=it.third.get(Wt);Xt.prev+=Q,Xt.debit+=K,Xt.credit+=st,Xt.current=Xt.prev+Xt.debit-Xt.credit}}else if(n){const tt=C.thirdPartyId||"NO_TERCERO",at=C.thirdPartyName||"Sin tercero",it=C.thirdPartyDoc||"",xt=(C.propertyId||"").trim(),dt=(C.propertyCode||"").trim(),St=(C.propertyName||"").trim(),Pt=b&&xt?`__PROP_${xt}`:"",At=`${tt}${Pt}`;let wt=it?`${at} (NIT: ${it})`:at;b&&(dt||St)&&(wt=`[${dt&&St?St.toLowerCase().includes(dt.toLowerCase())?St:`${dt} - ${St}`:dt||St}] ${wt}`),Y.third.has(At)||Y.third.set(At,{id:At,name:wt,propertyId:xt,propertyCode:dt,propertyName:St,prev:0,debit:0,credit:0,current:0});const ht=Y.third.get(At);ht.prev+=Q,ht.debit+=K,ht.credit+=st,ht.current=ht.prev+ht.debit-ht.credit}}const U=[];A.forEach(C=>{const Y=C.parent_code?S.get(C.parent_code):null;Y?Y.children.push(C):U.push(C)});const P=(C,Y)=>C.code.localeCompare(Y.code);U.sort(P),A.forEach(C=>C.children.sort(P));const h=[],j=1e-4,O=C=>{let Y=C.ownPrev,Q=C.ownDebit,K=C.ownCredit;for(const tt of C.children){const at=O(tt);Y+=at.prev,Q+=at.debit,K+=at.credit}const st=Y+Q-K;return C.prev=Y,C.debit=Q,C.credit=K,C.current=st,{prev:Y,debit:Q,credit:K,current:st}};U.forEach(C=>O(C));const M=(C,Y)=>{const Q=[];for(const it of C.children)Q.push(...M(it,Y+1));if(!(Math.abs(C.prev)>j||Math.abs(C.debit)>j||Math.abs(C.credit)>j||Math.abs(C.current)>j||Q.length>0))return[];const tt=Number(C.level||Y+1),at={code:C.code,account:C.name,level:tt,depth:Y,isGroup:C.children.length>0,prev:C.prev,debit:C.debit,credit:C.credit,current:C.current,node:C};return tt<=m?[at,...Q]:Q};h.length=0,U.forEach(C=>h.push(...M(C,0)));const V=U.reduce((C,Y)=>(C.prev+=Y.prev,C.debit+=Y.debit,C.credit+=Y.credit,C.current+=Y.current,C),{prev:0,debit:0,credit:0,current:0});let J=0,ot=0;for(const C of U){const Y=String(C.code||"").charAt(0);Y==="4"?J+=C.credit-C.debit:["5","6","7"].includes(Y)&&(ot+=C.debit-C.credit)}const et=J-ot,ut=De(V.prev),X=De(V.debit),nt=De(V.credit),z=De(V.current),W=[];for(const C of h)if(W.push({...C,thirdName:""}),b&&G.has((p=C.node)==null?void 0:p.id)&&(C.level>=5||m>=5||((R=(u=C.node)==null?void 0:u.children)==null?void 0:R.length)===0)&&C.node&&C.node.towers&&C.node.towers.size>0){const Q=[...C.node.towers.values()].sort((K,st)=>K.name==="Sin Torre / General"?1:st.name==="Sin Torre / General"?-1:K.name.localeCompare(st.name,void 0,{numeric:!0}));for(const K of Q)if(Math.abs(K.prev)>j||Math.abs(K.debit)>j||Math.abs(K.credit)>j||Math.abs(K.current)>j)if(!n)W.push({code:"",account:K.name,level:C.level,depth:C.depth+1,isGroup:!1,prev:K.prev,debit:K.debit,credit:K.credit,current:K.current,thirdName:"",isTowerSubtotal:!0});else{W.push({code:"",account:`Subtotal ${K.name}`,level:C.level,depth:C.depth+1,isGroup:!0,prev:K.prev,debit:K.debit,credit:K.credit,current:K.current,thirdName:"",isTowerSubtotal:!0});const tt=[...K.third.values()].filter(at=>Math.abs(at.prev)>j||Math.abs(at.debit)>j||Math.abs(at.credit)>j||Math.abs(at.current)>j).sort((at,it)=>at.name.localeCompare(it.name,void 0,{numeric:!0}));for(const at of tt)W.push({code:"",account:"Detalle por tercero",level:C.level,depth:C.depth+2,isGroup:!1,prev:at.prev,debit:at.debit,credit:at.credit,current:at.current,thirdName:at.name,isThirdDetail:!0})}}else if(n&&C.node&&C.node.third&&C.node.third.size){const Q=[...C.node.third.values()].filter(K=>Math.abs(K.prev)>j||Math.abs(K.debit)>j||Math.abs(K.credit)>j||Math.abs(K.current)>j).sort((K,st)=>K.name.localeCompare(st.name));for(const K of Q)W.push({code:"",account:"Detalle por tercero",level:C.level,depth:C.depth+1,isGroup:!1,prev:K.prev,debit:K.debit,credit:K.credit,current:K.current,thirdName:K.name,isThirdDetail:!0})}T=W.map(C=>({codigo:C.code,descripcion:`${"  ".repeat(C.depth)}${C.account}`,tercero:C.thirdName||"",nivel:C.level,saldo_anterior:C.prev,mov_debito:C.debit,mov_credito:C.credit,saldo_actual:C.current})),$("#btn-exp-trial")&&($("#btn-exp-trial").disabled=!W.length),$("#btn-pdf-trial")&&($("#btn-pdf-trial").disabled=!W.length),N={fromDate:o,toDate:L,accountPrefix:w,includeThird:n,isPhActive:b,includeSignatures:s,displayRows:W.map(C=>({...C})),totals:{...V}};let q="";if(s){const[C,Y,Q,K,st,tt,at,it]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);q=`
          <div class="p-4 pt-2">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
              ${$e(C,Y,"")}
              ${$e(Q,K,st)}
              ${$e(tt,at,it)}
            </div>
          </div>`}f.innerHTML=`
        <div class="px-4 pt-4 text-center">
          <p class="text-xl font-bold" style="color:#0D2137">Balance de Comprobación Detallado</p>
          <p class="text-sm mt-1" style="color:#6B7280">
            DEL ${a(o)} AL ${a(L)}
            ${w?` &bull; <span class="font-semibold" style="color:#0D2137">FILTRADO POR CUENTA: ${a(w)}</span>`:""}
          </p>
        </div>
        <!-- Conciliación Paritaria con Estado de Resultados -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 px-4 pt-3 pb-1">
          <div class="stat-card p-3 rounded-xl border bg-emerald-50/50 border-emerald-200 text-xs">
            <div class="text-[10px] font-bold uppercase text-emerald-800">Total Ingresos Período (Cl. 4 Créd.)</div>
            <div class="text-base font-extrabold text-emerald-700">${fmt(J)}</div>
          </div>
          <div class="stat-card p-3 rounded-xl border bg-red-50/50 border-red-200 text-xs">
            <div class="text-[10px] font-bold uppercase text-red-800">Total Egresos Período (Cl. 5/6/7 Déb.)</div>
            <div class="text-base font-extrabold text-red-700">${fmt(ot)}</div>
          </div>
          <div class="stat-card p-3 rounded-xl border ${et>=0?"bg-purple-50/50 border-purple-200":"bg-rose-50/50 border-rose-200"} text-xs">
            <div class="text-[10px] font-bold uppercase ${et>=0?"text-purple-800":"text-rose-800"}">Resultado del Período (ER Conforme)</div>
            <div class="text-base font-extrabold ${et>=0?"text-purple-900":"text-rose-700"}">${fmt(et)}</div>
          </div>
        </div>
        <div class="overflow-x-auto p-4" style="max-height:520px">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 85px; min-width: 80px;">Cuenta</th>
                <th style="width: ${n?"20%":"38%"}; min-width: 140px; max-width: 200px;">Descripción</th>
                ${n?`<th style="width: 32%; min-width: 270px;">${b?"Inmueble / Tercero":"Tercero"}</th>`:""}
                <th style="text-align: right; min-width: 110px;">Saldo Anterior</th>
                <th style="text-align: right; min-width: 100px;">Mov. Débito</th>
                <th style="text-align: right; min-width: 100px;">Mov. Crédito</th>
                <th style="text-align: right; min-width: 110px;">Saldo Actual</th>
              </tr>
            </thead>
            <tbody>
              ${W.length?W.map(C=>{const Y=["2","3","4"].includes(String(C.code||"").charAt(0)),Q=Y?{text:De(-C.prev).text,color:C.prev<=0?"#166534":"#B91C1C"}:ue(C.prev),K=ue(C.debit),st=ue(C.credit),tt=Y?{text:De(-C.current).text,color:C.current<=0?"#166534":"#B91C1C"}:ue(C.current);return`
                <tr class="${C.isTowerSubtotal?"bg-purple-50/40":""}">
                  <td class="font-mono text-xs ${C.isGroup||C.isTowerSubtotal?"font-bold":""}">${a(C.code)}</td>
                  <td class="${C.isGroup||C.isTowerSubtotal?"font-bold":""}" style="padding-left:${8+C.depth*18}px">
                    ${C.isTowerSubtotal?`<i class="fas fa-layer-group text-purple-600 mr-1.5 text-xs"></i><span class="text-purple-900">${a(C.account)}</span>`:a(C.account)}
                  </td>
                  ${n?`<td class="${C.isThirdDetail?"font-medium":""}">${a(C.thirdName||"—")}</td>`:""}
                  <td class="${C.isGroup||C.isTowerSubtotal?"font-bold":""}" style="color:${Q.color}">${Q.text}</td>
                  <td class="${C.isGroup||C.isTowerSubtotal?"font-bold":""}" style="color:${K.color}">${K.text}</td>
                  <td class="${C.isGroup||C.isTowerSubtotal?"font-bold":""}" style="color:${st.color}">${st.text}</td>
                  <td class="${C.isGroup||C.isTowerSubtotal?"font-bold":""}" style="color:${tt.color}">${tt.text}</td>
                </tr>`}).join(""):`<tr><td colspan="${n?"7":"6"}" class="text-center py-10" style="color:#9CA3AF">No hay datos para el lapso o cuenta seleccionada.</td></tr>`}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="${n?"3":"2"}" class="font-bold">Total</td>
                <td class="font-bold" style="color:${ue(V.prev).color}">${ut.text}</td>
                <td class="font-bold" style="color:${ue(V.debit).color}">${X.text}</td>
                <td class="font-bold" style="color:${ue(V.credit).color}">${nt.text}</td>
                <td class="font-bold" style="color:${ue(V.current).color}">${z.text}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        ${q}`}catch(I){f.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(I.message)}</div>`,N=null,$("#btn-pdf-trial")&&($("#btn-pdf-trial").disabled=!0)}};(F=$("#btn-gen-trial"))==null||F.addEventListener("click",D),(g=$("#btn-exp-trial"))==null||g.addEventListener("click",()=>{if(!T.length)return;const f=N!=null&&N.accountPrefix?`_cuenta_${N.accountPrefix}`:"",y=getInputVal("trial-from")||todayStr(),o=getInputVal("trial-to")||todayStr(),L=!!(N!=null&&N.isPhActive);exportToExcel(T,[{key:"codigo",label:"CUENTA"},{key:"descripcion",label:"DESCRIPCIÓN"},{key:"nivel",label:"NIVEL"},{key:"tercero",label:L?"INMUEBLE / TERCERO":"TERCERO"},{key:"saldo_anterior",label:"BALANCE ANTERIOR"},{key:"mov_debito",label:"DÉBITOS"},{key:"mov_credito",label:"CRÉDITOS"},{key:"saldo_actual",label:"BALANCE ACTUAL"}],`balance_prueba${f}_n${getSelectVal("trial-level")}_${y}_${o}`,{title:"Balance de Prueba (Detallado)",subtitles:[`Desde: ${y}`,`Hasta: ${o}`,N!=null&&N.accountPrefix?`Cuenta/Grupo: ${N.accountPrefix}`:"Cuentas: Todas"]})}),(l=$("#btn-pdf-trial"))==null||l.addEventListener("click",async()=>{var f;if(!(!N||!N.displayRows.length))try{const y=ne();if(!y)return;const o=await Kt(),L=new y({orientation:"landscape",unit:"pt",format:"letter"}),_=re(L,o,{title:"Balance de Prueba (Detallado)",subtitles:[`Desde: ${N.fromDate}`,`Hasta: ${N.toDate}`,N.accountPrefix?`Cuenta/Grupo: ${N.accountPrefix}`:"Cuentas: Todas",`Detalle por tercero: ${N.includeThird?"Si":"No"}`]}),w=N.includeThird?["Cuenta","Descripcion",N.isPhActive?"Inmueble / Tercero":"Tercero","Saldo Anterior","Mov. Debito","Mov. Credito","Saldo Actual"]:["Cuenta","Descripcion","Saldo Anterior","Mov. Debito","Mov. Credito","Saldo Actual"],E=N.displayRows.map(m=>{const n=`${"  ".repeat(Number(m.depth||0))}${m.account||""}`;return N.includeThird?[m.code||"",n,m.thirdName||"",pt(m.prev||0),Z(m.debit||0),Z(m.credit||0),pt(m.current||0),m.isGroup?"group":m.isThirdDetail?"third":"detail"]:[m.code||"",n,pt(m.prev||0),Z(m.debit||0),Z(m.credit||0),pt(m.current||0),m.isGroup?"group":"detail"]});if(N.includeThird?E.push(["TOTAL","","",pt(N.totals.prev||0),Z(N.totals.debit||0),Z(N.totals.credit||0),pt(N.totals.current||0),"total"]):E.push(["TOTAL","",pt(N.totals.prev||0),Z(N.totals.debit||0),Z(N.totals.credit||0),pt(N.totals.current||0),"total"]),L.autoTable({startY:_.startY,head:[w],body:E.map(m=>m.slice(0,w.length)),theme:"plain",margin:{top:_.startY,left:_.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[55,55,55],cellPadding:2.7,lineWidth:0},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",lineWidth:{bottom:.25}},columnStyles:N.includeThird?{0:{cellWidth:55},1:{cellWidth:155},2:{cellWidth:234},3:{cellWidth:79,halign:"right"},4:{cellWidth:79,halign:"right"},5:{cellWidth:79,halign:"right"},6:{cellWidth:79,halign:"right"}}:{0:{cellWidth:70},1:{cellWidth:346},2:{cellWidth:88,halign:"right"},3:{cellWidth:88,halign:"right"},4:{cellWidth:88,halign:"right"},5:{cellWidth:88,halign:"right"}},didParseCell:m=>{var s;if(m.section!=="body")return;const n=(s=E[m.row.index])==null?void 0:s[w.length];n==="group"?(m.cell.styles.fontStyle="bold",m.cell.styles.textColor=[13,33,55]):n==="third"?m.cell.styles.fillColor=[248,250,252]:n==="total"&&(m.cell.styles.fontStyle="bold",m.cell.styles.fillColor=[236,236,236],m.cell.styles.textColor=[13,33,55],m.cell.styles.lineWidth={top:.2},m.cell.styles.lineColor=[13,33,55])},didDrawPage:m=>Zt(L,m.pageNumber)}),N.includeSignatures){const[m,n,s,e,i,p,u,R]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]),I=(((f=L.lastAutoTable)==null?void 0:f.finalY)||_.startY)+34,b=L.internal.pageSize.getWidth(),G=L.internal.pageSize.getHeight();let B=I;B>G-90&&(L.addPage(),B=80);const x=[b*.18,b*.5,b*.82],k=[{name:m||"",title:n||"",extra:""},{name:s||"",title:e||"",extra:i||""},{name:p||"",title:u||"",extra:R||""}];L.setDrawColor(70,70,70),L.setTextColor(60,60,60),k.forEach((H,A)=>{const S=x[A];L.line(S-75,B,S+75,B),L.setFont("helvetica","bold"),L.setFontSize(8),L.text(String(H.name||"________________________"),S,B+12,{align:"center"}),L.setFont("helvetica","normal"),L.setFontSize(7),L.text(String(H.title||""),S,B+22,{align:"center"}),H.extra&&L.text(String(H.extra),S,B+31,{align:"center"})})}L.save(`balance_prueba_${N.fromDate}_${N.toDate}.pdf`)}catch(y){showToast(`Error al generar PDF: ${y.message}`,"error")}})}function $e(t,r,c=""){return`
    <div class="pt-6">
      <div style="border-top:1px solid #111827; margin-bottom:6px"></div>
      <p class="text-sm font-semibold" style="color:#0D2137">${a(t||"________________________")}</p>
      <p class="text-xs" style="color:#6B7280">${a(r||"")}</p>
      ${c?`<p class="text-xs" style="color:#6B7280">${a(c)}</p>`:""}
    </div>`}async function ke(t,r){const[c,v,d,T,N,D,F,g]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]),l=t.internal.pageSize.getWidth(),f=t.internal.pageSize.getHeight();let y=r+45;y>f-95&&(t.addPage(),y=80);const o=[l*.18,l*.5,l*.82],L=[{name:c||"",title:v||"",extra:""},{name:d||"",title:T||"",extra:N||""},{name:D||"",title:F||"",extra:g||""}];return t.setDrawColor(70,70,70),t.setTextColor(60,60,60),L.forEach((_,w)=>{const E=o[w];t.line(E-75,y,E+75,y),t.setFont("helvetica","bold"),t.setFontSize(8),t.text(String(_.name||"________________________"),E,y+12,{align:"center"}),t.setFont("helvetica","normal"),t.setFontSize(7),t.text(String(_.title||""),E,y+22,{align:"center"}),_.extra&&t.text(String(_.extra),E,y+31,{align:"center"})}),y+45}function So(t,r){const c=(T,N=!1)=>{const D=Number(String(T||"").slice(0,4)),F=Number(String(T||"").slice(5,7));if(!Number.isFinite(D)||!Number.isFinite(F)||F<1||F>12)return"";if(!N)return`${String(D)}-${String(F).padStart(2,"0")}-01`;const g=new Date(D,F,0);return`${g.getFullYear()}-${String(g.getMonth()+1).padStart(2,"0")}-${String(g.getDate()).padStart(2,"0")}`},v=c(t,!1),d=c(r,!0);return!v||!d||String(v)>String(d)?null:{fromDate:v,toDate:d}}async function To(){var _,w,E;const t=qt();if(!t)return;const r=todayStr().slice(0,7),c=Number(r.slice(0,4)),v=Number(r.slice(5,7)),d=`${String(c-1)}-${String(v).padStart(2,"0")}`,T=await ft(["trial_show_signatures_default","show_signatures_default"],"0"),N=String(T).trim()==="1"||String(T).toLowerCase()==="true";t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">Estado de Resultados</h4>
      <div class="grid grid-cols-1 md:grid-cols-9 gap-3">
        <div class="form-group">
          <label class="form-label">Mes del reporte</label>
          <input id="inc-month" type="month" class="form-input" value="${r}">
        </div>
        <div class="form-group">
          <label class="form-label">Comparar con</label>
          <input id="inc-compare-month" type="month" class="form-input" value="${d}">
        </div>
        <div class="form-group">
          <label class="form-label">Periodo del cálculo</label>
          <select id="inc-period-type" class="form-input">
            <option value="year" selected>Acumulado del año</option>
            <option value="month">Solo el mes</option>
            <option value="historical">Histórico total</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Nivel de información</label>
          <select id="inc-level" class="form-input">
            <option value="all">Todos</option>
            <option value="1">Nivel 1</option>
            <option value="2">Nivel 2</option>
            <option value="3" selected>Nivel 3</option>
            <option value="4">Nivel 4</option>
            <option value="5">Nivel 5</option>
            <option value="6">Nivel 6</option>
          </select>
        </div>
        <div class="form-group flex items-end">
          <label class="inline-flex items-center gap-2 text-sm" style="color:#374151">
            <input id="inc-show-notes" type="checkbox" checked>
            Mostrar nota/revelación
          </label>
        </div>
        <div class="form-group flex items-end">
          <label class="inline-flex items-center gap-2 text-sm" style="color:#374151">
            <input id="inc-show-signatures" type="checkbox" ${N?"checked":""}>
            Mostrar firmas
          </label>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-primary w-full" id="btn-gen-er"><i class="fas fa-filter"></i> Generar</button>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-outline w-full" id="btn-pdf-er" disabled><i class="fas fa-file-pdf"></i> PDF</button>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-outline w-full" id="btn-exp-er" disabled><i class="fas fa-file-excel"></i> Exportar</button>
        </div>
      </div>
    </div>
    <div id="income-results" class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-calendar-days mr-2"></i>Selecciona mes y comparación para generar el reporte.
    </div>`;let D=[],F=null;const g=m=>{const n=Number(String(m||"").slice(0,4)),s=Number(String(m||"").slice(5,7));if(!Number.isFinite(n)||!Number.isFinite(s)||s<1||s>12)return"";const e=new Date(n,s,0);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},l=m=>{if(!m)return"—";const n=new Date(`${m}T00:00:00`);return Number.isNaN(n.getTime())?m:n.toLocaleDateString("es-CO",{day:"2-digit",month:"long",year:"numeric"})},f=(m,n,s,e,i={},p={})=>{const u=m.filter(x=>String(x.code||"").startsWith(e)),R=new Map(u.map(x=>{const k=Number(n[x.id]||0),H=Number(s[x.id]||0),A=e==="4"?-k:k,S=e==="4"?-H:H;return[x.id,{id:x.id,code:String(x.code||""),name:String(x.name||""),level:Number(x.level||1),parentCode:String(x.parent_code||""),ownNow:A,ownCmp:S,now:0,cmp:0,twNow:{...i[x.id]||{}},twCmp:{...p[x.id]||{}},children:[]}]})),I=new Map;R.forEach(x=>{x.code&&I.set(x.code,x)});const b=[];R.forEach(x=>{const k=x.parentCode?I.get(x.parentCode):null;k?k.children.push(x):b.push(x)});const G=(x,k)=>x.code.localeCompare(k.code);b.sort(G),R.forEach(x=>x.children.sort(G));const B=x=>{let k=x.ownNow,H=x.ownCmp;const A={...x.twNow},S={...x.twCmp};for(const U of x.children){const P=B(U);k+=P.now,H+=P.cmp;for(const[h,j]of Object.entries(P.twNow||{}))A[h]=(A[h]||0)+(Number(j)||0);for(const[h,j]of Object.entries(P.twCmp||{}))S[h]=(S[h]||0)+(Number(j)||0)}return x.now=k,x.cmp=H,x.twNow=A,x.twCmp=S,{now:k,cmp:H,twNow:A,twCmp:S}};return b.forEach(x=>B(x)),b},y=async()=>{var G,B,x,k;const m=$("#income-results");if(!m)return;const n=getInputVal("inc-month"),s=getInputVal("inc-compare-month"),e=getSelectVal("inc-period-type")||"year",i=getCheckVal("inc-show-notes"),p=getCheckVal("inc-show-signatures"),u=getSelectVal("inc-level"),R=u==="all"?Number.POSITIVE_INFINITY:Number(u||3);if(!n||!s)return showToast("Selecciona ambos meses para el reporte comparativo.","warning");const I=g(n)+" 23:59:59",b=g(s)+" 23:59:59";if(!I||!b)return showToast("Mes inválido. Revisa los filtros.","warning");m.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Estado de Resultados...</div>';try{const{accounts:H}=await me(),A=!!((G=window.ENABLED_MODULES)!=null&&G.has("copropiedades")||(B=window.ENABLED_MODULES)!=null&&B.has("full")),S=new Set;if(A){try{const yt=await api.getPhBillingConcepts(!1).catch(()=>[]);for(const Tt of yt)Tt.account_id&&S.add(Tt.account_id),Tt.cxc_account_id&&S.add(Tt.cxc_account_id)}catch{}try{const yt=await ft(["ph_config_v1"],"{}"),Tt=JSON.parse(yt||"{}");if(Tt.income_code){const $t=H.find(zt=>zt.code===Tt.income_code);$t&&S.add($t.id)}if(Tt.late_fee_income_code){const $t=H.find(zt=>zt.code===Tt.late_fee_income_code);$t&&S.add($t.id)}}catch{}H.filter(yt=>{const Tt=String(yt.code||"");return Tt.startsWith("4170")||Tt.startsWith("4210")}).forEach(yt=>S.add(yt.id))}let U="",P="";e==="month"?(U=`${n}-01 00:00:00`,P=`${s}-01 00:00:00`):e==="year"&&(U=`${n.slice(0,4)}-01-01 00:00:00`,P=`${s.slice(0,4)}-01-01 00:00:00`);const[h,j]=await Promise.all([pb.send(`/api/gravy/report-balances?startDate=${U}&endDate=${I}${A?"&includeProperty=true":""}${ge()}`,{method:"GET"}),pb.send(`/api/gravy/report-balances?startDate=${P}&endDate=${b}${A?"&includeProperty=true":""}${ge()}`,{method:"GET"})]),O=(h==null?void 0:h.saldos)||h||{},M=(h==null?void 0:h.towers)||{},V=(j==null?void 0:j.saldos)||j||{},J=(j==null?void 0:j.towers)||{},ot=f(H,O,V,"4",M,J),et=f(H,O,V,"5"),ut=f(H,O,V,"6"),X=f(H,O,V,"7"),nt=yt=>yt.startsWith("4")?"4":yt.startsWith("5")||yt.startsWith("6")||yt.startsWith("7")?"5":"",z=yt=>{const $t=[],zt=vt=>{const Ot=[];for(const lt of vt.children)Ot.push(...zt(lt));if(!(Math.abs(vt.now)>1e-4||Math.abs(vt.cmp)>1e-4)&&!Ot.length)return[];const oe=[];if(Number(vt.level||1)<=R&&(oe.push({note:i?nt(vt.code):"",label:vt.name,level:Number(vt.level||2),code:String(vt.code||""),now:vt.now,cmp:vt.cmp}),A&&(String(vt.code||"").startsWith("4")||S.has(vt.id))&&(Ot.length===0||vt.children.length===0))){const Et=vt.twNow||{},Yt=vt.twCmp||{},Vt=Array.from(new Set([...Object.keys(Et),...Object.keys(Yt)]));if(Vt.length>0){Vt.sort((Dt,Nt)=>Dt.includes("Sin Torre")?1:Nt.includes("Sin Torre")?-1:Dt.localeCompare(Nt,void 0,{numeric:!0}));for(const Dt of Vt){const Nt=Et[Dt]||0,jt=Yt[Dt]||0,kt=-Nt,Lt=-jt;(Math.abs(kt)>1e-4||Math.abs(Lt)>1e-4)&&oe.push({note:"",label:Dt,level:Number(vt.level||2)+1,code:"",now:kt,cmp:Lt,isTowerSubtotal:!0})}}}return oe.push(...Ot),oe};yt.forEach(vt=>$t.push(...zt(vt)));const Gt=yt.reduce((vt,Ot)=>vt+Number(Ot.now||0),0),mt=yt.reduce((vt,Ot)=>vt+Number(Ot.cmp||0),0);return{detail:$t,totalNow:Gt,totalCmp:mt}},W=z(ot),q=z(et),C=z(ut),Y=z(X),Q=C.totalNow+q.totalNow+Y.totalNow,K=C.totalCmp+q.totalCmp+Y.totalCmp,st=W.totalNow-Q,tt=W.totalCmp-K;let at="all",it=R;const xt=W.totalNow||1,dt=W.totalCmp||1,St=W.totalNow-C.totalNow,Pt=W.totalCmp-C.totalCmp,At=Bt(St,xt),wt=St-q.totalNow,ht=Pt-q.totalCmp,Wt=Bt(wt,xt),Ht=Bt(st,xt),Xt=ee(W.totalNow,W.totalCmp),Ct=ee(st,tt),he=ee(C.totalNow,C.totalCmp),be=ee(q.totalNow,q.totalCmp);let ye="";if(p){const[yt,Tt,$t,zt,Gt,mt,vt,Ot]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);ye=`
          <div class="p-4 pt-2">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
              ${$e(yt,Tt,"")}
              ${$e($t,zt,Gt)}
              ${$e(mt,vt,Ot)}
            </div>
          </div>`}D=[];const ve=(yt,Tt,$t)=>{const zt=Bt(Tt.totalNow,xt),Gt=Bt(Tt.totalCmp,dt),mt=ee(Tt.totalNow,Tt.totalCmp);D.push({codigo:"",rubro:yt,nota:"",actual:"",pctActual:"",comparativo:"",pctComparativo:"",varAbsoluta:"",varPorcentual:"",isBold:!0,level:1}),Tt.detail.forEach(vt=>{const Ot=Number(vt.level||2),ie=Ot<=2&&!vt.isTowerSubtotal,oe="  ".repeat(Math.max(0,Ot-2)),Ft=Bt(vt.now,xt),lt=Bt(vt.cmp,dt),Et=ee(vt.now,vt.cmp);D.push({codigo:vt.code||"",rubro:`${oe}${vt.isTowerSubtotal?"↳ ":""}${vt.label}`,nota:vt.note||"",actual:vt.now,pctActual:Ft.text,comparativo:vt.cmp,pctComparativo:lt.text,varAbsoluta:Et.diff,varPorcentual:Et.pctFmt,level:vt.level,code:vt.code,isBold:ie})}),D.push({codigo:"",rubro:$t,nota:"",actual:Tt.totalNow,pctActual:zt.text,comparativo:Tt.totalCmp,pctComparativo:Gt.text,varAbsoluta:mt.diff,varPorcentual:mt.pctFmt,isBold:!0,level:2})};ve("Ingresos (Clase 4)",W,"Total ingresos"),ve("Costos de venta (Clase 6)",C,"Total costos de venta"),ve("Gastos operacionales (Clase 5)",q,"Total gastos operacionales"),ve("Costos de producción/operación (Clase 7)",Y,"Total costos de producción/operación");const rt=Bt(Q,xt),bt=Bt(K,dt),It=ee(Q,K);D.push({codigo:"",rubro:"Total gastos y costos",nota:"",actual:Q,pctActual:rt.text,comparativo:K,pctComparativo:bt.text,varAbsoluta:It.diff,varPorcentual:It.pctFmt,isBold:!0,level:1}),D.push({codigo:"",rubro:"Resultado neto del periodo",nota:"",actual:st,pctActual:Ht.text,comparativo:tt,pctComparativo:Bt(tt,dt).text,varAbsoluta:Ct.diff,varPorcentual:Ct.pctFmt,isBold:!0,level:1});const gt=(yt,Tt)=>{const $t=i?'<th style="width:75px" class="text-center">Nota</th>':"",zt=(oe,Ft="bg-indigo-500")=>`
          <td class="text-right">
            <div class="inline-flex items-center justify-end gap-1.5 w-full">
              <span class="font-mono text-xs text-gray-700 font-medium">${oe.text}</span>
              <div class="w-10 bg-gray-100 rounded-full h-1.5 overflow-hidden flex-shrink-0">
                <div class="${Ft} h-1.5 rounded-full" style="width:${oe.barWidth}%"></div>
              </div>
            </div>
          </td>
        `,Gt=(oe,Ft="")=>{const lt=ue(oe);return`<td class="text-right ${Ft}" style="color:${lt.color}">${lt.text}</td>`},mt=oe=>oe.detail.filter(Ft=>Ft.isTowerSubtotal||Number(Ft.level||2)<=Tt).map(Ft=>{const lt=Number(Ft.level||2),Et=12+Math.max(0,lt-2)*16,Yt=lt<=2&&!Ft.isTowerSubtotal,Vt=Ft.isTowerSubtotal?"font-medium text-purple-900":Yt?"font-bold text-gray-900":"font-normal text-gray-700",Dt=Ft.isTowerSubtotal?"font-medium text-purple-900":Yt?"font-bold":"font-normal",Nt=Ft.isTowerSubtotal?"bg-purple-50/40":"",jt=Bt(Ft.now,xt),kt=Bt(Ft.cmp,dt),Lt=ee(Ft.now,Ft.cmp),te=Ft.isTowerSubtotal?`<i class="fas fa-layer-group text-purple-600 mr-1.5 text-xs"></i><span class="text-purple-900">${a(Ft.label)}</span>`:`<span class="font-mono text-xxs text-gray-400 mr-1.5">${a(Ft.code||"")}</span>${a(Ft.label)}`;return yt==="vertical"?`
                <tr data-er-lvl="${lt}" class="${Nt}">
                  <td style="padding-left:${Et}px" class="${Vt}">
                    ${te}
                  </td>
                  ${i?`<td class="text-center font-normal text-gray-500">${a(Ft.note)}</td>`:""}
                  ${Gt(Ft.now,Dt)}
                  ${zt(jt,"bg-indigo-500")}
                  ${Gt(Ft.cmp,Dt)}
                  ${zt(kt,"bg-gray-400")}
                </tr>`:yt==="comparative"?`
                <tr data-er-lvl="${lt}" class="${Nt}">
                  <td style="padding-left:${Et}px" class="${Vt}">
                    ${te}
                  </td>
                  ${i?`<td class="text-center font-normal text-gray-500">${a(Ft.note)}</td>`:""}
                  ${Gt(Ft.now,Dt)}
                  ${Gt(Ft.cmp,Dt)}
                  <td class="text-right ${Dt}" style="color:${Lt.diffFmt.color}">${Lt.diffFmt.text}</td>
                  <td class="text-center">${Lt.badgeHtml}</td>
                </tr>`:`
                <tr data-er-lvl="${lt}" class="${Nt}">
                  <td style="padding-left:${Et}px" class="${Vt}">
                    ${te}
                  </td>
                  ${i?`<td class="text-center font-normal text-gray-500">${a(Ft.note)}</td>`:""}
                  ${Gt(Ft.now,Dt)}
                  ${zt(jt,"bg-indigo-500")}
                  ${Gt(Ft.cmp,Dt)}
                  ${zt(kt,"bg-gray-400")}
                  <td class="text-right ${Dt}" style="color:${Lt.diffFmt.color}">${Lt.diffFmt.text}</td>
                  <td class="text-center">${Lt.badgeHtml}</td>
                </tr>`}).join(""),vt=(oe,Ft,lt,Et=!1,Yt="bg-gray-50/70")=>{const Vt=Bt(Ft,xt),Dt=Bt(lt,dt),Nt=ee(Ft,lt),jt=Et?"font-black text-gray-950 text-sm":"font-bold text-gray-900";return yt==="vertical"?`
            <tr class="${Yt}">
              <td class="${jt}">${a(oe)}</td>
              ${i?"<td></td>":""}
              ${Gt(Ft,jt)}
              ${zt(Vt,"bg-indigo-600")}
              ${Gt(lt,jt)}
              ${zt(Dt,"bg-gray-500")}
            </tr>`:yt==="comparative"?`
            <tr class="${Yt}">
              <td class="${jt}">${a(oe)}</td>
              ${i?"<td></td>":""}
              ${Gt(Ft,jt)}
              ${Gt(lt,jt)}
              <td class="text-right ${jt}" style="color:${Nt.diffFmt.color}">${Nt.diffFmt.text}</td>
              <td class="text-center">${Nt.badgeHtml}</td>
            </tr>`:`
            <tr class="${Yt}">
              <td class="${jt}">${a(oe)}</td>
              ${i?"<td></td>":""}
              ${Gt(Ft,jt)}
              ${zt(Vt,"bg-indigo-600")}
              ${Gt(lt,jt)}
              ${zt(Dt,"bg-gray-500")}
              <td class="text-right ${jt}" style="color:${Nt.diffFmt.color}">${Nt.diffFmt.text}</td>
              <td class="text-center">${Nt.badgeHtml}</td>
            </tr>`};let Ot="";yt==="vertical"?Ot=`
            <tr>
              <th>Rubro / Concepto</th>
              ${$t}
              <th class="text-right">${a(l(I))}</th>
              <th class="text-right" style="min-width:115px">% Vert. (Actual)</th>
              <th class="text-right">${a(l(b))}</th>
              <th class="text-right" style="min-width:115px">% Vert. (Comp.)</th>
            </tr>`:yt==="comparative"?Ot=`
            <tr>
              <th>Rubro / Concepto</th>
              ${$t}
              <th class="text-right">${a(l(I))}</th>
              <th class="text-right">${a(l(b))}</th>
              <th class="text-right">Var. Nominal ($)</th>
              <th class="text-center" style="min-width:110px">Var. Relativa (%)</th>
            </tr>`:Ot=`
            <tr>
              <th>Rubro / Concepto</th>
              ${$t}
              <th class="text-right">${a(l(I))}</th>
              <th class="text-right" style="min-width:110px">% Vert.</th>
              <th class="text-right">${a(l(b))}</th>
              <th class="text-right" style="min-width:110px">% Vert. Cmp</th>
              <th class="text-right">Var. ($)</th>
              <th class="text-center" style="min-width:105px">Var. (%)</th>
            </tr>`;const ie=yt==="vertical"||yt==="comparative"?i?6:5:i?8:7;return`
          <table class="data-table">
            <thead>${Ot}</thead>
            <tbody>
              <tr class="bg-indigo-50/40"><td class="font-bold text-indigo-900" colspan="${ie}"><i class="fas fa-arrow-down-long mr-1.5 text-indigo-600"></i>Ingresos de Actividades Ordinarias (Clase 4)</td></tr>
              ${mt(W)}
              ${vt("Total ingresos operacionales",W.totalNow,W.totalCmp,!0,"bg-indigo-50/60")}

              <tr class="bg-amber-50/40"><td class="font-bold text-amber-900" colspan="${ie}"><i class="fas fa-boxes-packing mr-1.5 text-amber-600"></i>Costos de Ventas (Clase 6)</td></tr>
              ${mt(C)}
              ${vt("Total costos de ventas",C.totalNow,C.totalCmp,!1,"bg-amber-50/60")}

              ${vt("(=) MARGEN BRUTO OPERACIONAL",St,Pt,!0,"bg-emerald-50/80")}

              <tr class="bg-rose-50/40"><td class="font-bold text-rose-900" colspan="${ie}"><i class="fas fa-briefcase mr-1.5 text-rose-600"></i>Gastos Operacionales de Administración y Ventas (Clase 5)</td></tr>
              ${mt(q)}
              ${vt("Total gastos operacionales",q.totalNow,q.totalCmp,!1,"bg-rose-50/60")}

              ${vt("(=) RESULTADO OPERACIONAL (EBITDA)",wt,ht,!0,"bg-blue-50/80")}

              ${Y.detail.length?`
                <tr class="bg-gray-100/50"><td class="font-bold text-gray-800" colspan="${ie}"><i class="fas fa-industry mr-1.5 text-gray-600"></i>Costos de Producción / Operación (Clase 7)</td></tr>
                ${mt(Y)}
                ${vt("Total costos de producción",Y.totalNow,Y.totalCmp,!1,"bg-gray-100/60")}
              `:""}

              ${vt("Total costos y gastos del periodo",Q,K,!0,"bg-gray-200/50")}
              ${vt("(=) RESULTADO NETO DEL PERIODO (UTILIDAD / PÉRDIDA)",st,tt,!0,st>=0?"bg-emerald-100/80":"bg-rose-100/80")}
            </tbody>
          </table>
        `},ct=()=>{const yt=document.getElementById("er-table-container");yt&&(yt.innerHTML=gt(at,it)),document.querySelectorAll(".er-view-mode").forEach(Tt=>{Tt.getAttribute("data-mode")===at?Tt.className="er-view-mode px-3 py-1.5 rounded-lg font-semibold transition bg-indigo-600 text-white shadow-xs":Tt.className="er-view-mode px-3 py-1.5 rounded-lg font-semibold transition text-gray-600 hover:bg-gray-100"})};if(m.innerHTML=`
        <div class="px-4 pt-4 text-center">
          <p class="text-xl font-bold" style="color:#0D2137">Estado de Resultados</p>
          <p class="text-xs text-indigo-700 font-bold uppercase tracking-wider mt-0.5">
            ${e==="month"?`[Período Mensual: ${a(n)}]`:e==="year"?`[Acumulado del Año a ${a(n)}]`:`[Histórico Total a ${a(n)}]`}
          </p>
          <p class="text-xs text-gray-500 font-medium">(Expresado en pesos colombianos — Estándares NIIF / Decreto 2420 de 2015)</p>
        </div>

        <!-- Tarjetas de KPIs Ejecutivos -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-coins text-indigo-500 mr-1.5"></i>Ingresos Netos</span>
              ${Xt.badgeHtml}
            </div>
            <div class="text-xl font-bold text-gray-900">${fmt(W.totalNow)}</div>
            <div class="text-xxs text-gray-400 mt-1 flex justify-between">
              <span>Comp: ${fmt(W.totalCmp)}</span>
              <span>${Bt(W.totalNow,W.totalNow).text}</span>
            </div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-chart-line text-emerald-500 mr-1.5"></i>Margen Bruto</span>
              <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">${At.text}</span>
            </div>
            <div class="text-xl font-bold text-gray-900">${fmt(St)}</div>
            <div class="text-xxs text-gray-400 mt-1">Costos de venta: ${fmt(C.totalNow)} (${Bt(C.totalNow,xt).text})</div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-briefcase text-blue-500 mr-1.5"></i>Margen EBITDA</span>
              <span class="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">${Wt.text}</span>
            </div>
            <div class="text-xl font-bold text-gray-900">${fmt(wt)}</div>
            <div class="text-xxs text-gray-400 mt-1">Gastos Op: ${fmt(q.totalNow)} (${Bt(q.totalNow,xt).text})</div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs ${st>=0?"bg-emerald-50/20":"bg-rose-50/20"}" style="border-color:${st>=0?"#A7F3D0":"#FECDD3"}">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-trophy ${st>=0?"text-emerald-600":"text-rose-600"} mr-1.5"></i>${st>=0?"Utilidad Neta":"Pérdida Neta"}</span>
              <span class="text-xs font-bold ${st>=0?"text-emerald-700 bg-emerald-100":"text-rose-700 bg-rose-100"} px-2 py-0.5 rounded">${Ht.text}</span>
            </div>
            <div class="text-xl font-bold ${st>=0?"text-emerald-800":"text-rose-800"}">${fmt(st)}</div>
            <div class="text-xxs text-gray-500 mt-1 flex items-center justify-between">
              <span>Margen Neto: <strong>${Ht.text}</strong></span>
              <span>${Ct.pctFmt}</span>
            </div>
          </div>
        </div>

        <!-- Barra de Modos de Vista y Filtro de Nivel -->
        <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-gray-50 border-y text-xs mb-3" style="border-color:#E5E7EB">
          <div class="inline-flex rounded-xl border border-gray-200 bg-white p-1 shadow-2xs gap-1">
            <button type="button" class="er-view-mode px-3 py-1.5 rounded-lg font-semibold transition bg-indigo-600 text-white shadow-xs" data-mode="all">
              <i class="fas fa-table-cells mr-1.5"></i>Vista Integral
            </button>
            <button type="button" class="er-view-mode px-3 py-1.5 rounded-lg font-semibold transition text-gray-600 hover:bg-gray-100" data-mode="vertical">
              <i class="fas fa-percent mr-1.5"></i>Análisis Vertical (%)
            </button>
            <button type="button" class="er-view-mode px-3 py-1.5 rounded-lg font-semibold transition text-gray-600 hover:bg-gray-100" data-mode="comparative">
              <i class="fas fa-arrows-split-up-and-left mr-1.5"></i>Comparativo (Var $ y %)
            </button>
            <button type="button" class="er-view-mode px-3 py-1.5 rounded-lg font-semibold transition text-gray-600 hover:bg-gray-100" data-mode="kpi">
              <i class="fas fa-chart-pie mr-1.5"></i>Resumen Gerencial
            </button>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-gray-400 font-medium">Nivel de visualización:</span>
            <button type="button" class="btn btn-outline btn-xs py-1" id="btn-er-collapse-grp" title="Mostrar solo grupos principales (Nivel 2)"><i class="fas fa-compress mr-1"></i>Grupos</button>
            <button type="button" class="btn btn-outline btn-xs py-1" id="btn-er-expand-all" title="Ver detalle de todas las cuentas"><i class="fas fa-expand mr-1"></i>Expandir Cuentas</button>
          </div>
        </div>

        <!-- Contenedor dinámico de la Tabla de Resultados -->
        <div id="er-table-container" class="overflow-x-auto p-4" style="max-height:560px">
          ${gt(at,it)}
        </div>

        <div class="px-4 py-2 text-center text-xs italic text-gray-500" style="border-top: 1px solid #F3F4F6">
          Las notas o revelaciones adjuntas son parte integral de los estados financieros.
        </div>
        ${ye}`,m.querySelectorAll(".er-view-mode").forEach(yt=>{yt.addEventListener("click",Tt=>{const $t=Tt.currentTarget.getAttribute("data-mode");$t&&$t!==at&&(at=$t,at==="kpi"&&(it=2),ct())})}),(x=document.getElementById("btn-er-collapse-grp"))==null||x.addEventListener("click",()=>{it=2,ct()}),(k=document.getElementById("btn-er-expand-all"))==null||k.addEventListener("click",()=>{it=Number.POSITIVE_INFINITY,ct()}),p){const[yt,Tt,$t,zt,Gt,mt,vt,Ot]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);D.push({rubro:"",nota:"",actual:"",comparativo:""}),D.push({rubro:"Las notas o revelaciones adjuntas son parte integral de los estados financieros.",nota:"",actual:"",comparativo:""}),D.push({rubro:"",nota:"",actual:"",comparativo:""}),D.push({rubro:yt||"________________________",nota:$t||"________________________",actual:mt||"________________________",comparativo:""}),D.push({rubro:Tt||"Representante Legal",nota:`${zt||"Contador"}${Gt?" ("+Gt+")":""}`,actual:`${vt||"Revisor Fiscal"}${Ot?" ("+Ot+")":""}`,comparativo:""})}else D.push({rubro:"",nota:"",actual:"",comparativo:""}),D.push({rubro:"Las notas o revelaciones adjuntas son parte integral de los estados financieros.",nota:"",actual:"",comparativo:""});F={reportMonth:n,compareMonth:s,reportDate:I,compareDate:b,showNotes:i,includeSignatures:p,sections:{ingresos:W,costos:C,gastos:q,otrosGastos:Y},totals:{totalGastosNow:Q,totalGastosCmp:K,utilidadNow:st,utilidadCmp:tt},accounts:H,balNow:O,balCmp:V},$("#btn-exp-er")&&($("#btn-exp-er").disabled=!D.length),$("#btn-pdf-er")&&($("#btn-pdf-er").disabled=!D.length)}catch(H){m.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(H.message)}</div>`,D=[],F=null,$("#btn-exp-er")&&($("#btn-exp-er").disabled=!0),$("#btn-pdf-er")&&($("#btn-pdf-er").disabled=!0)}};(_=$("#btn-gen-er"))==null||_.addEventListener("click",y);const o=sessionStorage.getItem("gravy_income_month"),L=sessionStorage.getItem("gravy_income_period_type");if(o){sessionStorage.removeItem("gravy_income_month"),sessionStorage.removeItem("gravy_income_period_type");const m=document.getElementById("inc-month");m&&(m.value=o);const n=document.getElementById("inc-period-type");n&&L&&(n.value=L),setTimeout(y,150)}(w=$("#btn-exp-er"))==null||w.addEventListener("click",()=>{D.length&&exportToExcel(D,[{key:"codigo",label:"Código"},{key:"rubro",label:"Rubro / Concepto"},{key:"nota",label:"Nota NIIF"},{key:"actual",label:`${getInputVal("inc-month")} ($)`},{key:"pctActual",label:"% Vert. (Actual)"},{key:"comparativo",label:`${getInputVal("inc-compare-month")} ($)`},{key:"pctComparativo",label:"% Vert. (Comp.)"},{key:"varAbsoluta",label:"Variación Nominal ($)"},{key:"varPorcentual",label:"Variación Relativa (%)"}],`estado_resultados_${getInputVal("inc-month")}_vs_${getInputVal("inc-compare-month")}`)}),(E=$("#btn-pdf-er"))==null||E.addEventListener("click",async()=>{if(F)try{const m=ne();if(!m)return;const{showNotes:n,sections:s,totals:e,reportDate:i,compareDate:p,reportMonth:u,compareMonth:R}=F,I=new m({orientation:"portrait",unit:"pt",format:"letter"}),b=await Kt(),G=re(I,b,{title:"Estado de Resultados",subtitles:[`Periodo mensual comparativo: ${u} vs ${R}`,`Cortes: ${i} / ${p}`]}),B=[],x=(U,P,h)=>{B.push([{content:U,colSpan:n?4:3,styles:{fontStyle:"bold",textColor:[13,33,55],fillColor:[245,245,245]}}]),P.detail.forEach(j=>{const O=Number(j.level||2),M=O<=2&&!j.isTowerSubtotal,J=`${"   ".repeat(Math.max(0,O-2))}${j.isTowerSubtotal?"↳ ":""}${j.label}`,ot=j.isTowerSubtotal?{fontStyle:"italic",textColor:[100,40,140]}:M?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]},et=j.isTowerSubtotal?{fontStyle:"normal",textColor:[100,40,140]}:M?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]};n?B.push([{content:J,styles:ot},{content:j.note||"",styles:{halign:"center",...M?{fontStyle:"bold"}:{}}},{content:pt(j.now),styles:et},{content:pt(j.cmp),styles:et}]):B.push([{content:J,styles:ot},{content:pt(j.now),styles:et},{content:pt(j.cmp),styles:et}])}),n?B.push([h,"",pt(P.totalNow),pt(P.totalCmp)]):B.push([h,pt(P.totalNow),pt(P.totalCmp)])};x("Ingresos (Clase 4)",s.ingresos,"Total ingresos"),x("Costos de venta (Clase 6)",s.costos,"Total costos de venta"),x("Gastos operacionales (Clase 5)",s.gastos,"Total gastos operacionales"),x("Costos de producción/operación (Clase 7)",s.otrosGastos,"Total costos de producción/operación"),n?B.push(["Total gastos y costos","",pt(e.totalGastosNow),pt(e.totalGastosCmp)]):B.push(["Total gastos y costos",pt(e.totalGastosNow),pt(e.totalGastosCmp)]),n?B.push(["Resultado neto del periodo","",pt(e.utilidadNow),pt(e.utilidadCmp)]):B.push(["Resultado neto del periodo",pt(e.utilidadNow),pt(e.utilidadCmp)]);const k=n?[[{content:"Rubro",styles:{halign:"left"}},{content:"Nota",styles:{halign:"center"}},{content:String(i),styles:{halign:"right"}},{content:String(p),styles:{halign:"right"}}]]:[[{content:"Rubro",styles:{halign:"left"}},{content:String(i),styles:{halign:"right"}},{content:String(p),styles:{halign:"right"}}]];I.autoTable({startY:G.startY,head:k,body:B,theme:"plain",margin:{top:G.startY,left:G.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.3,textColor:[55,55,55],cellPadding:2.5,lineWidth:0},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",lineWidth:{bottom:.25}},columnStyles:n?{0:{cellWidth:280,halign:"left"},1:{cellWidth:54,halign:"center"},2:{cellWidth:110,halign:"right"},3:{cellWidth:110,halign:"right"}}:{0:{cellWidth:334,halign:"left"},1:{cellWidth:110,halign:"right"},2:{cellWidth:110,halign:"right"}},didParseCell:U=>{var j;if(U.section==="head"){n?U.column.index===0?U.cell.styles.halign="left":U.column.index===1?U.cell.styles.halign="center":(U.column.index===2||U.column.index===3)&&(U.cell.styles.halign="right"):U.column.index===0?U.cell.styles.halign="left":(U.column.index===1||U.column.index===2)&&(U.cell.styles.halign="right");return}if(U.section!=="body")return;const P=(j=B[U.row.index])==null?void 0:j[0];if(typeof P=="object"&&(P!=null&&P.colSpan))return;const h=String(P||"").toLowerCase();(h.startsWith("total ")||h.startsWith("resultado "))&&(U.cell.styles.fontStyle="bold",U.cell.styles.fillColor=[236,236,236],U.cell.styles.textColor=[13,33,55])}});let H=I.lastAutoTable.finalY+25;I.setFont("helvetica","italic"),I.setFontSize(7.5),I.setTextColor(100,100,100),I.text("Las notas o revelaciones adjuntas son parte integral de los estados financieros.",I.internal.pageSize.getWidth()/2,H,{align:"center"}),H+=15;let A=[];try{const U=getInputVal("inc-month");U&&(A=await Ve(U,"ER"))}catch{}if(A.length>0){const U=lo(I,A,G.marginLeft,I.internal.pageSize.getWidth(),F.accounts,F.balNow,F.balCmp);F.includeSignatures&&await ke(I,U)}else F.includeSignatures&&await ke(I,H);const S=I.internal.getNumberOfPages();for(let U=1;U<=S;U++)I.setPage(U),Zt(I,U);I.save(`estado_resultados_${u}_vs_${R}.pdf`)}catch(m){showToast(`Error al generar PDF: ${m.message}`,"error")}})}async function No(){var _,w,E;const t=qt();if(!t)return;const r=todayStr().slice(0,7),c=Number(r.slice(0,4)),v=Number(r.slice(5,7)),d=`${String(c-1)}-${String(v).padStart(2,"0")}`,T=await ft(["trial_show_signatures_default","show_signatures_default"],"0"),N=String(T).trim()==="1"||String(T).toLowerCase()==="true";t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">Estado de Situación Financiera (Balance General)</h4>
      <div class="grid grid-cols-1 md:grid-cols-9 gap-3">
        <div class="form-group">
          <label class="form-label">Mes del reporte</label>
          <input id="pos-month" type="month" class="form-input" value="${r}">
        </div>
        <div class="form-group">
          <label class="form-label">Comparar con</label>
          <input id="pos-compare-month" type="month" class="form-input" value="${d}">
        </div>
        <div class="form-group">
          <label class="form-label">Periodo del cálculo</label>
          <select id="pos-period-type" class="form-input">
            <option value="year" selected>Acumulado del año</option>
            <option value="month">Solo el mes</option>
            <option value="historical">Histórico total</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Nivel de información</label>
          <select id="pos-level" class="form-input">
            <option value="all">Todos</option>
            <option value="1">Nivel 1</option>
            <option value="2">Nivel 2</option>
            <option value="3" selected>Nivel 3</option>
            <option value="4">Nivel 4</option>
            <option value="5">Nivel 5</option>
            <option value="6">Nivel 6</option>
          </select>
        </div>
        <div class="form-group flex items-end">
          <label class="inline-flex items-center gap-2 text-sm" style="color:#374151">
            <input id="pos-show-notes" type="checkbox" checked>
            Mostrar nota/revelación
          </label>
        </div>
        <div class="form-group flex items-end">
          <label class="inline-flex items-center gap-2 text-sm" style="color:#374151">
            <input id="pos-show-signatures" type="checkbox" ${N?"checked":""}>
            Mostrar firmas
          </label>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-primary w-full" id="btn-gen-position"><i class="fas fa-filter"></i> Generar</button>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-outline w-full" id="btn-pdf-position" disabled><i class="fas fa-file-pdf"></i> PDF</button>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-outline w-full" id="btn-exp-position" disabled><i class="fas fa-file-excel"></i> Exportar</button>
        </div>
      </div>
    </div>
    <div id="position-results" class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-calendar-days mr-2"></i>Selecciona mes y comparación para generar el reporte.
    </div>`;let D=[],F=null;const g=m=>{const n=Number(String(m||"").slice(0,4)),s=Number(String(m||"").slice(5,7));if(!Number.isFinite(n)||!Number.isFinite(s)||s<1||s>12)return"";const e=new Date(n,s,0),i=e.getFullYear(),p=String(e.getMonth()+1).padStart(2,"0"),u=String(e.getDate()).padStart(2,"0");return`${i}-${p}-${u}`},l=m=>{if(!m)return"—";const n=new Date(`${m}T00:00:00`);return Number.isNaN(n.getTime())?m:n.toLocaleDateString("es-CO",{day:"2-digit",month:"long",year:"numeric"})},f=(m,n)=>{const s=Number(m||0);return n==="asset"?s:-s},y=m=>m.startsWith("11")?"3.1":m.startsWith("12")||m.startsWith("13")?"3.2":m.startsWith("14")?"3.3":m.startsWith("15")||m.startsWith("16")||m.startsWith("17")||m.startsWith("18")||m.startsWith("19")?"3.4":m.startsWith("21")||m.startsWith("22")||m.startsWith("23")?"3.5":m.startsWith("24")||m.startsWith("25")||m.startsWith("26")||m.startsWith("27")||m.startsWith("28")||m.startsWith("29")?"3.6":m.startsWith("3")?"3.7":"",o=(m,n,s,e,i,p,u,R={},I={},b=!1,G=new Set)=>{const x=m.filter(e),k=new Map(x.map(M=>[M.id,{id:M.id,code:String(M.code||""),name:String(M.name||""),level:Number(M.level||1),parentCode:String(M.parent_code||""),ownNow:f(n[M.id],i),ownCmp:f(s[M.id],i),now:0,cmp:0,twNow:{...R[M.id]||{}},twCmp:{...I[M.id]||{}},children:[]}])),H=new Map;k.forEach(M=>{M.code&&H.set(M.code,M)});const A=[];k.forEach(M=>{const V=M.parentCode?H.get(M.parentCode):null;V?V.children.push(M):A.push(M)});const S=(M,V)=>M.code.localeCompare(V.code);A.sort(S),k.forEach(M=>M.children.sort(S));const U=M=>{let V=M.ownNow,J=M.ownCmp;const ot={...M.twNow},et={...M.twCmp};for(const ut of M.children){const X=U(ut);V+=X.now,J+=X.cmp;for(const[nt,z]of Object.entries(X.twNow||{}))ot[nt]=(ot[nt]||0)+(Number(z)||0);for(const[nt,z]of Object.entries(X.twCmp||{}))et[nt]=(et[nt]||0)+(Number(z)||0)}return M.now=V,M.cmp=J,M.twNow=ot,M.twCmp=et,{now:V,cmp:J,twNow:ot,twCmp:et}};A.forEach(M=>U(M));const P=M=>{const V=[];for(const ut of M.children)V.push(...P(ut));if(!(Math.abs(M.now)>1e-4||Math.abs(M.cmp)>1e-4||V.length>0))return[];const et=[];if(Number(M.level||1)<=u&&(et.push({note:p?y(M.code):"",label:M.name,level:Number(M.level||1),code:String(M.code||""),now:M.now,cmp:M.cmp}),b&&(String(M.code||"").startsWith("1345")||G.has(M.id))&&(V.length===0||M.children.length===0))){const X=M.twNow||{},nt=M.twCmp||{},z=Array.from(new Set([...Object.keys(X),...Object.keys(nt)]));if(z.length>0){z.sort((W,q)=>W.includes("Sin Torre")?1:q.includes("Sin Torre")?-1:W.localeCompare(q,void 0,{numeric:!0}));for(const W of z){const q=X[W]||0,C=nt[W]||0,Y=f(q,i),Q=f(C,i);(Math.abs(Y)>1e-4||Math.abs(Q)>1e-4)&&et.push({note:"",label:W,level:Number(M.level||1)+1,code:"",now:Y,cmp:Q,isTowerSubtotal:!0})}}}return et.push(...V),et},h=A.flatMap(M=>P(M)),j=A.reduce((M,V)=>M+V.now,0),O=A.reduce((M,V)=>M+V.cmp,0);return{detail:h,totalNow:j,totalCmp:O}},L=async()=>{var b,G,B,x;const m=$("#position-results");if(!m)return;const n=getInputVal("pos-month"),s=getInputVal("pos-compare-month");getSelectVal("pos-period-type");const e=getCheckVal("pos-show-notes"),i=getCheckVal("pos-show-signatures"),p=getSelectVal("pos-level"),u=p==="all"?Number.POSITIVE_INFINITY:Number(p||3);if(!n||!s)return showToast("Selecciona ambos meses para el reporte comparativo.","warning");const R=g(n),I=g(s);if(!R||!I)return showToast("Mes inválido. Revisa los filtros.","warning");m.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Estado de Situación Financiera...</div>';try{const{accounts:k}=await me(),H=!!((b=window.ENABLED_MODULES)!=null&&b.has("copropiedades")||(G=window.ENABLED_MODULES)!=null&&G.has("full")),A=new Set;if(H){try{const lt=await api.getPhBillingConcepts(!1).catch(()=>[]);for(const Et of lt)Et.account_id&&A.add(Et.account_id),Et.cxc_account_id&&A.add(Et.cxc_account_id)}catch{}try{const lt=await ft(["ph_config_v1"],"{}"),Et=JSON.parse(lt||"{}");if(Et.cxc_code){const Yt=k.find(Vt=>Vt.code===Et.cxc_code);Yt&&A.add(Yt.id)}}catch{}k.filter(lt=>String(lt.code||"").startsWith("1345")).forEach(lt=>A.add(lt.id))}const S="",U="",[P,h]=await Promise.all([pb.send(`/api/gravy/report-balances?startDate=${S}&endDate=${R}${H?"&includeProperty=true":""}${ge()}`,{method:"GET"}),pb.send(`/api/gravy/report-balances?startDate=${U}&endDate=${I}${H?"&includeProperty=true":""}${ge()}`,{method:"GET"})]),j=(P==null?void 0:P.saldos)||P||{},O=(P==null?void 0:P.towers)||{},M=(h==null?void 0:h.saldos)||h||{},V=(h==null?void 0:h.towers)||{},J=o(k,j,M,lt=>["11","12","13","14"].some(Et=>String(lt.code||"").startsWith(Et)),"asset",e,u,O,V,H,A),ot=o(k,j,M,lt=>String(lt.code||"").startsWith("1")&&!["11","12","13","14"].some(Et=>String(lt.code||"").startsWith(Et)),"asset",e,u,O,V,H,A),et=o(k,j,M,lt=>["21","22","23","24","25","26","28"].some(Et=>String(lt.code||"").startsWith(Et)),"liability",e,u),ut=o(k,j,M,lt=>String(lt.code||"").startsWith("2")&&!["21","22","23","24","25","26","28"].some(Et=>String(lt.code||"").startsWith(Et)),"liability",e,u),X=o(k,j,M,lt=>String(lt.code||"").startsWith("3"),"equity",e,u),nt=new Map;k.forEach(lt=>nt.set(lt.id,String(lt.code||"")));const z=lt=>{let Et=0;for(const[Yt,Vt]of Object.entries(lt||{})){const Dt=nt.get(Yt);Dt&&["4","5","6","7"].some(Nt=>Dt.startsWith(Nt))&&(Et-=Number(Vt||0))}return Et},W=z(j),q=z(M),C=J.totalNow+ot.totalNow,Y=J.totalCmp+ot.totalCmp,Q=et.totalNow+ut.totalNow,K=et.totalCmp+ut.totalCmp,st=X.totalNow+W,tt=X.totalCmp+q,at=Q+st,it=K+tt,xt=W>=0?"Resultado del ejercicio (Utilidad neta)":"Resultado del ejercicio (Pérdida neta)";let dt="all",St=u;const Pt=C||1,At=Y||1,wt=at||1,ht=it||1,Wt=ee(C,Y),Ht=ee(Q,K),Xt=ee(st,tt),Ct=et.totalNow!==0?J.totalNow/et.totalNow:J.totalNow>0?99:1,he=et.totalCmp!==0?J.totalCmp/et.totalCmp:J.totalCmp>0?99:1;let be="";Ct>=1.5?be='<span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Óptima (≥1.5)</span>':Ct>=1?be='<span class="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Aceptable (≥1.0)</span>':be='<span class="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">Alerta (&lt;1.0)</span>';const ye=J.totalNow-et.totalNow,ve=J.totalCmp-et.totalCmp,rt=ee(ye,ve),bt=Bt(Q,Pt);let It="";bt.pct<50?It='<span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Bajo (&lt;50%)</span>':bt.pct<=70?It='<span class="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Moderado (50-70%)</span>':It='<span class="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">Alto (&gt;70%)</span>';let gt="";if(i){const[lt,Et,Yt,Vt,Dt,Nt,jt,kt]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);gt=`
          <div class="p-4 pt-2">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
              ${$e(lt,Et,"")}
              ${$e(Yt,Vt,Dt)}
              ${$e(Nt,jt,kt)}
            </div>
          </div>`}D=[];const ct=(lt,Et,Yt,Vt,Dt)=>{const Nt=Bt(Et.totalNow,Vt),jt=Bt(Et.totalCmp,Dt),kt=ee(Et.totalNow,Et.totalCmp);D.push({codigo:"",rubro:lt,nota:"",actual:"",pctActual:"",comparativo:"",pctComparativo:"",varAbsoluta:"",varPorcentual:"",isBold:!0,level:1}),Et.detail.forEach(Lt=>{const te=Number(Lt.level||2),pe=te<=2&&!Lt.isTowerSubtotal,de="  ".repeat(Math.max(0,te-2)),Ce=Bt(Lt.now,Vt),Ut=Bt(Lt.cmp,Dt),_e=ee(Lt.now,Lt.cmp);D.push({codigo:Lt.code||"",rubro:`${de}${Lt.isTowerSubtotal?"↳ ":""}${Lt.label}`,nota:Lt.note||"",actual:Lt.now,pctActual:Ce.text,comparativo:Lt.cmp,pctComparativo:Ut.text,varAbsoluta:_e.diff,varPorcentual:_e.pctFmt,level:Lt.level,code:Lt.code,isBold:pe})}),D.push({codigo:"",rubro:Yt,nota:"",actual:Et.totalNow,pctActual:Nt.text,comparativo:Et.totalCmp,pctComparativo:jt.text,varAbsoluta:kt.diff,varPorcentual:kt.pctFmt,isBold:!0,level:2})};ct("Activos corrientes",J,"Total activos corrientes",Pt,At),ct("Activos no corrientes",ot,"Total activos no corrientes",Pt,At);const yt=ee(C,Y);D.push({codigo:"1",rubro:"Total activos",nota:"",actual:C,pctActual:"100.0%",comparativo:Y,pctComparativo:"100.0%",varAbsoluta:yt.diff,varPorcentual:yt.pctFmt,isBold:!0,level:1}),ct("Pasivos corrientes",et,"Total pasivos corrientes",wt,ht),ct("Pasivos no corrientes",ut,"Total pasivos no corrientes",wt,ht);const Tt=Bt(Q,wt),$t=Bt(K,ht),zt=ee(Q,K);D.push({codigo:"2",rubro:"Total pasivos",nota:"",actual:Q,pctActual:Tt.text,comparativo:K,pctComparativo:$t.text,varAbsoluta:zt.diff,varPorcentual:zt.pctFmt,isBold:!0,level:1}),D.push({codigo:"3",rubro:"Patrimonio",nota:"",actual:"",pctActual:"",comparativo:"",pctComparativo:"",varAbsoluta:"",varPorcentual:"",isBold:!0,level:1}),X.detail.forEach(lt=>{const Et=Number(lt.level||2),Yt=Et<=2&&!lt.isTowerSubtotal,Vt="  ".repeat(Math.max(0,Et-2)),Dt=Bt(lt.now,wt),Nt=Bt(lt.cmp,ht),jt=ee(lt.now,lt.cmp);D.push({codigo:lt.code||"",rubro:`${Vt}${lt.isTowerSubtotal?"↳ ":""}${lt.label}`,nota:lt.note||"",actual:lt.now,pctActual:Dt.text,comparativo:lt.cmp,pctComparativo:Nt.text,varAbsoluta:jt.diff,varPorcentual:jt.pctFmt,level:lt.level,code:lt.code,isBold:Yt})});const Gt=ee(W,q);D.push({codigo:"3.7",rubro:xt,nota:e?"3.7":"",actual:W,pctActual:Bt(W,wt).text,comparativo:q,pctComparativo:Bt(q,ht).text,varAbsoluta:Gt.diff,varPorcentual:Gt.pctFmt,level:2,code:"",isBold:!0});const mt=Bt(st,wt),vt=Bt(tt,ht),Ot=ee(st,tt);D.push({codigo:"",rubro:"Total patrimonio",nota:"",actual:st,pctActual:mt.text,comparativo:tt,pctComparativo:vt.text,varAbsoluta:Ot.diff,varPorcentual:Ot.pctFmt,isBold:!0,level:2});const ie=ee(at,it);D.push({codigo:"",rubro:"Total pasivos más patrimonio",nota:"",actual:at,pctActual:"100.0%",comparativo:it,pctComparativo:"100.0%",varAbsoluta:ie.diff,varPorcentual:ie.pctFmt,isBold:!0,level:1});const oe=(lt,Et)=>{const Yt=e?'<th style="width:75px" class="text-center">Nota</th>':"",Vt=(te,pe="bg-blue-500")=>`
          <td class="text-right">
            <div class="inline-flex items-center justify-end gap-1.5 w-full">
              <span class="font-mono text-xs text-gray-700 font-medium">${te.text}</span>
              <div class="w-10 bg-gray-100 rounded-full h-1.5 overflow-hidden flex-shrink-0">
                <div class="${pe} h-1.5 rounded-full" style="width:${te.barWidth}%"></div>
              </div>
            </div>
          </td>
        `,Dt=(te,pe="")=>{const de=ue(te);return`<td class="text-right ${pe}" style="color:${de.color}">${de.text}</td>`},Nt=(te,pe,de,Ce="bg-blue-500")=>te.detail.filter(Ut=>Ut.isTowerSubtotal||Number(Ut.level||2)<=Et).map(Ut=>{const _e=Number(Ut.level||2),Ee=12+Math.max(0,_e-2)*16,Se=_e<=2&&!Ut.isTowerSubtotal,Te=Ut.isTowerSubtotal?"font-medium text-purple-900":Se?"font-bold text-gray-900":"font-normal text-gray-700",Qt=Ut.isTowerSubtotal?"font-medium text-purple-900":Se?"font-bold":"font-normal",ae=Ut.isTowerSubtotal?"bg-purple-50/40":"",le=Bt(Ut.now,pe),Fe=Bt(Ut.cmp,de),fe=ee(Ut.now,Ut.cmp),ce=Ut.isTowerSubtotal?`<i class="fas fa-layer-group text-purple-600 mr-1.5 text-xs"></i><span class="text-purple-900">${a(Ut.label)}</span>`:`<span class="font-mono text-xxs text-gray-400 mr-1.5">${a(Ut.code||"")}</span>${a(Ut.label)}`;return lt==="vertical"?`
                <tr data-pos-lvl="${_e}" class="${ae}">
                  <td style="padding-left:${Ee}px" class="${Te}">
                    ${ce}
                  </td>
                  ${e?`<td class="text-center font-normal text-gray-500">${a(Ut.note)}</td>`:""}
                  ${Dt(Ut.now,Qt)}
                  ${Vt(le,Ce)}
                  ${Dt(Ut.cmp,Qt)}
                  ${Vt(Fe,"bg-gray-400")}
                </tr>`:lt==="comparative"?`
                <tr data-pos-lvl="${_e}" class="${ae}">
                  <td style="padding-left:${Ee}px" class="${Te}">
                    ${ce}
                  </td>
                  ${e?`<td class="text-center font-normal text-gray-500">${a(Ut.note)}</td>`:""}
                  ${Dt(Ut.now,Qt)}
                  ${Dt(Ut.cmp,Qt)}
                  <td class="text-right ${Qt}" style="color:${fe.diffFmt.color}">${fe.diffFmt.text}</td>
                  <td class="text-center">${fe.badgeHtml}</td>
                </tr>`:`
                <tr data-pos-lvl="${_e}" class="${ae}">
                  <td style="padding-left:${Ee}px" class="${Te}">
                    ${ce}
                  </td>
                  ${e?`<td class="text-center font-normal text-gray-500">${a(Ut.note)}</td>`:""}
                  ${Dt(Ut.now,Qt)}
                  ${Vt(le,Ce)}
                  ${Dt(Ut.cmp,Qt)}
                  ${Vt(Fe,"bg-gray-400")}
                  <td class="text-right ${Qt}" style="color:${fe.diffFmt.color}">${fe.diffFmt.text}</td>
                  <td class="text-center">${fe.badgeHtml}</td>
                </tr>`}).join(""),jt=(te,pe,de,Ce,Ut,_e=!1,Ee="bg-gray-50/70",Se="bg-blue-600")=>{const Te=Bt(pe,Ce),Qt=Bt(de,Ut),ae=ee(pe,de),le=_e?"font-black text-gray-950 text-sm":"font-bold text-gray-900";return lt==="vertical"?`
            <tr class="${Ee}">
              <td class="${le}">${a(te)}</td>
              ${e?"<td></td>":""}
              ${Dt(pe,le)}
              ${Vt(Te,Se)}
              ${Dt(de,le)}
              ${Vt(Qt,"bg-gray-500")}
            </tr>`:lt==="comparative"?`
            <tr class="${Ee}">
              <td class="${le}">${a(te)}</td>
              ${e?"<td></td>":""}
              ${Dt(pe,le)}
              ${Dt(de,le)}
              <td class="text-right ${le}" style="color:${ae.diffFmt.color}">${ae.diffFmt.text}</td>
              <td class="text-center">${ae.badgeHtml}</td>
            </tr>`:`
            <tr class="${Ee}">
              <td class="${le}">${a(te)}</td>
              ${e?"<td></td>":""}
              ${Dt(pe,le)}
              ${Vt(Te,Se)}
              ${Dt(de,le)}
              ${Vt(Qt,"bg-gray-500")}
              <td class="text-right ${le}" style="color:${ae.diffFmt.color}">${ae.diffFmt.text}</td>
              <td class="text-center">${ae.badgeHtml}</td>
            </tr>`};let kt="";lt==="vertical"?kt=`
            <tr>
              <th>Rubro / Clasificación NIIF</th>
              ${Yt}
              <th class="text-right">${a(l(R))}</th>
              <th class="text-right" style="min-width:115px">% Vert. (Actual)</th>
              <th class="text-right">${a(l(I))}</th>
              <th class="text-right" style="min-width:115px">% Vert. (Comp.)</th>
            </tr>`:lt==="comparative"?kt=`
            <tr>
              <th>Rubro / Clasificación NIIF</th>
              ${Yt}
              <th class="text-right">${a(l(R))}</th>
              <th class="text-right">${a(l(I))}</th>
              <th class="text-right">Var. Nominal ($)</th>
              <th class="text-center" style="min-width:110px">Var. Relativa (%)</th>
            </tr>`:kt=`
            <tr>
              <th>Rubro / Clasificación NIIF</th>
              ${Yt}
              <th class="text-right">${a(l(R))}</th>
              <th class="text-right" style="min-width:110px">% Vert.</th>
              <th class="text-right">${a(l(I))}</th>
              <th class="text-right" style="min-width:110px">% Vert. Cmp</th>
              <th class="text-right">Var. ($)</th>
              <th class="text-center" style="min-width:105px">Var. (%)</th>
            </tr>`;const Lt=lt==="vertical"||lt==="comparative"?e?6:5:e?8:7;return`
          <table class="data-table">
            <thead>${kt}</thead>
            <tbody>
              <!-- ACTIVOS -->
              <tr class="bg-blue-50/50"><td class="font-bold text-blue-950" colspan="${Lt}"><i class="fas fa-building-columns mr-1.5 text-blue-600"></i>ACTIVOS</td></tr>
              <tr class="bg-blue-50/20"><td class="font-semibold text-blue-900" colspan="${Lt}" style="padding-left:12px"><i class="fas fa-angles-right text-xxs mr-1 text-blue-500"></i>Activos Corrientes</td></tr>
              ${Nt(J,Pt,At,"bg-blue-500")}
              ${jt("Total activos corrientes",J.totalNow,J.totalCmp,Pt,At,!1,"bg-blue-50/60","bg-blue-600")}

              <tr class="bg-blue-50/20"><td class="font-semibold text-blue-900" colspan="${Lt}" style="padding-left:12px"><i class="fas fa-angles-right text-xxs mr-1 text-blue-500"></i>Activos No Corrientes</td></tr>
              ${Nt(ot,Pt,At,"bg-blue-500")}
              ${jt("Total activos no corrientes",ot.totalNow,ot.totalCmp,Pt,At,!1,"bg-blue-50/60","bg-blue-600")}

              ${jt("TOTAL ACTIVOS",C,Y,Pt,At,!0,"bg-blue-100/70","bg-blue-700")}

              <!-- PASIVOS -->
              <tr class="bg-amber-50/50"><td class="font-bold text-amber-950" colspan="${Lt}"><i class="fas fa-hand-holding-dollar mr-1.5 text-amber-600"></i>PASIVOS</td></tr>
              <tr class="bg-amber-50/20"><td class="font-semibold text-amber-900" colspan="${Lt}" style="padding-left:12px"><i class="fas fa-angles-right text-xxs mr-1 text-amber-500"></i>Pasivos Corrientes</td></tr>
              ${Nt(et,wt,ht,"bg-amber-500")}
              ${jt("Total pasivos corrientes",et.totalNow,et.totalCmp,wt,ht,!1,"bg-amber-50/60","bg-amber-600")}

              <tr class="bg-amber-50/20"><td class="font-semibold text-amber-900" colspan="${Lt}" style="padding-left:12px"><i class="fas fa-angles-right text-xxs mr-1 text-amber-500"></i>Pasivos No Corrientes</td></tr>
              ${Nt(ut,wt,ht,"bg-amber-500")}
              ${jt("Total pasivos no corrientes",ut.totalNow,ut.totalCmp,wt,ht,!1,"bg-amber-50/60","bg-amber-600")}

              ${jt("TOTAL PASIVOS",Q,K,wt,ht,!0,"bg-amber-100/70","bg-amber-700")}

              <!-- PATRIMONIO -->
              <tr class="bg-emerald-50/50"><td class="font-bold text-emerald-950" colspan="${Lt}"><i class="fas fa-chart-pie mr-1.5 text-emerald-600"></i>PATRIMONIO</td></tr>
              ${Nt(X,wt,ht,"bg-emerald-500")}

              <tr class="hover:bg-gray-50 font-semibold" data-pos-lvl="2">
                <td style="padding-left:12px" class="font-bold text-emerald-900">
                  <span class="font-mono text-xxs text-gray-400 mr-1.5">3.7</span>${a(xt)}
                </td>
                ${e?'<td class="text-center font-normal text-gray-500">3.7</td>':""}
                ${Dt(W,"font-bold")}
                ${lt==="vertical"||lt==="all"?Vt(Bt(W,wt),"bg-emerald-500"):""}
                ${Dt(q,"font-bold")}
                ${lt==="vertical"||lt==="all"?Vt(Bt(q,ht),"bg-gray-400"):""}
                ${lt==="comparative"||lt==="all"?`
                  <td class="text-right font-bold" style="color:${Gt.diffFmt.color}">${Gt.diffFmt.text}</td>
                  <td class="text-center">${Gt.badgeHtml}</td>
                `:""}
              </tr>

              ${jt("TOTAL PATRIMONIO",st,tt,wt,ht,!0,"bg-emerald-100/70","bg-emerald-700")}

              <!-- TOTAL PASIVO + PATRIMONIO -->
              ${jt("TOTAL PASIVOS MÁS PATRIMONIO",at,it,wt,ht,!0,"bg-indigo-100/80","bg-indigo-700")}
            </tbody>
          </table>
        `},Ft=()=>{const lt=document.getElementById("pos-table-container");lt&&(lt.innerHTML=oe(dt,St)),document.querySelectorAll(".pos-view-mode").forEach(Et=>{Et.getAttribute("data-mode")===dt?Et.className="pos-view-mode px-3 py-1.5 rounded-lg font-semibold transition bg-blue-600 text-white shadow-xs":Et.className="pos-view-mode px-3 py-1.5 rounded-lg font-semibold transition text-gray-600 hover:bg-gray-100"})};if(m.innerHTML=`
        <div class="px-4 pt-4 text-center">
          <p class="text-xl font-bold" style="color:#0D2137">Estado de Situación Financiera</p>
          <p class="text-xs text-gray-500 font-medium">(Expresado en pesos colombianos — NIIF para PYMES / NIC 1)</p>
        </div>

        <!-- Tarjetas de KPIs Ejecutivos -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-vault text-blue-500 mr-1.5"></i>Activo Total</span>
              ${Wt.badgeHtml}
            </div>
            <div class="text-xl font-bold text-gray-900">${fmt(C)}</div>
            <div class="text-xxs text-gray-400 mt-1 flex justify-between">
              <span>Comp: ${fmt(Y)}</span>
              <span>100.0%</span>
            </div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-scale-balanced text-indigo-500 mr-1.5"></i>Razón Corriente</span>
              ${be}
            </div>
            <div class="text-xl font-bold text-gray-900">${Ct.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2})}x</div>
            <div class="text-xxs text-gray-400 mt-1">Act. Cte / Pas. Cte (Comp: ${he.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2})}x)</div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-coins text-emerald-500 mr-1.5"></i>Capital de Trabajo (KTNO)</span>
              ${rt.badgeHtml}
            </div>
            <div class="text-xl font-bold text-gray-900">${fmt(ye)}</div>
            <div class="text-xxs text-gray-400 mt-1">Activo Cte - Pasivo Cte</div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-percent text-amber-500 mr-1.5"></i>Endeudamiento</span>
              ${It}
            </div>
            <div class="text-xl font-bold text-gray-900">${bt.text}</div>
            <div class="text-xxs text-gray-400 mt-1 flex justify-between">
              <span>Pasivo Total: ${fmt(Q)}</span>
              <span>${Ht.pctFmt}</span>
            </div>
          </div>
        </div>

        <!-- Barra de Modos de Vista y Nivel -->
        <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-gray-50 border-y text-xs mb-3" style="border-color:#E5E7EB">
          <div class="inline-flex rounded-xl border border-gray-200 bg-white p-1 shadow-2xs gap-1">
            <button type="button" class="pos-view-mode px-3 py-1.5 rounded-lg font-semibold transition bg-blue-600 text-white shadow-xs" data-mode="all">
              <i class="fas fa-table-cells mr-1.5"></i>Vista Integral
            </button>
            <button type="button" class="pos-view-mode px-3 py-1.5 rounded-lg font-semibold transition text-gray-600 hover:bg-gray-100" data-mode="vertical">
              <i class="fas fa-percent mr-1.5"></i>Análisis Vertical (%)
            </button>
            <button type="button" class="pos-view-mode px-3 py-1.5 rounded-lg font-semibold transition text-gray-600 hover:bg-gray-100" data-mode="comparative">
              <i class="fas fa-arrows-split-up-and-left mr-1.5"></i>Comparativo (Var $ y %)
            </button>
            <button type="button" class="pos-view-mode px-3 py-1.5 rounded-lg font-semibold transition text-gray-600 hover:bg-gray-100" data-mode="kpi">
              <i class="fas fa-chart-pie mr-1.5"></i>Resumen Gerencial
            </button>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-gray-400 font-medium">Nivel de visualización:</span>
            <button type="button" class="btn btn-outline btn-xs py-1" id="btn-pos-collapse-grp" title="Mostrar solo grupos principales (Nivel 2)"><i class="fas fa-compress mr-1"></i>Grupos</button>
            <button type="button" class="btn btn-outline btn-xs py-1" id="btn-pos-expand-all" title="Ver detalle de todas las cuentas"><i class="fas fa-expand mr-1"></i>Expandir Cuentas</button>
          </div>
        </div>

        <!-- Contenedor dinámico de la Tabla de Situación Financiera -->
        <div id="pos-table-container" class="overflow-x-auto p-4" style="max-height:560px">
          ${oe(dt,St)}
        </div>

        <div class="px-4 py-2 text-center text-xs italic text-gray-500" style="border-top: 1px solid #F3F4F6">
          Las notas o revelaciones adjuntas son parte integral de los estados financieros.
        </div>
        ${gt}`,m.querySelectorAll(".pos-view-mode").forEach(lt=>{lt.addEventListener("click",Et=>{const Yt=Et.currentTarget.getAttribute("data-mode");Yt&&Yt!==dt&&(dt=Yt,dt==="kpi"&&(St=2),Ft())})}),(B=document.getElementById("btn-pos-collapse-grp"))==null||B.addEventListener("click",()=>{St=2,Ft()}),(x=document.getElementById("btn-pos-expand-all"))==null||x.addEventListener("click",()=>{St=Number.POSITIVE_INFINITY,Ft()}),i){const[lt,Et,Yt,Vt,Dt,Nt,jt,kt]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);D.push({rubro:"",nota:"",actual:"",comparativo:""}),D.push({rubro:"Las notas o revelaciones adjuntas son parte integral de los estados financieros.",nota:"",actual:"",comparativo:""}),D.push({rubro:"",nota:"",actual:"",comparativo:""}),D.push({rubro:lt||"________________________",nota:Yt||"________________________",actual:Nt||"________________________",comparativo:""}),D.push({rubro:Et||"Representante Legal",nota:`${Vt||"Contador"}${Dt?" ("+Dt+")":""}`,actual:`${jt||"Revisor Fiscal"}${kt?" ("+kt+")":""}`,comparativo:""})}else D.push({rubro:"",nota:"",actual:"",comparativo:""}),D.push({rubro:"Las notas o revelaciones adjuntas son parte integral de los estados financieros.",nota:"",actual:"",comparativo:""});F={reportMonth:n,compareMonth:s,reportDate:R,compareDate:I,showNotes:e,includeSignatures:i,sections:{actCorr:J,actNoCorr:ot,pasCorr:et,pasNoCorr:ut,patrimonio:X},totals:{totalActivosNow:C,totalActivosCmp:Y,totalPasivosNow:Q,totalPasivosCmp:K,totalPatrimonioNow:st,totalPatrimonioCmp:tt,totalPyPNow:at,totalPyPCmp:it,resultadoNow:W,resultadoCmp:q,resultadoLabel:xt},accounts:k,balNow:j,balCmp:M},$("#btn-exp-position")&&($("#btn-exp-position").disabled=!D.length),$("#btn-pdf-position")&&($("#btn-pdf-position").disabled=!D.length)}catch(k){m.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(k.message)}</div>`,D=[],F=null,$("#btn-exp-position")&&($("#btn-exp-position").disabled=!0),$("#btn-pdf-position")&&($("#btn-pdf-position").disabled=!0)}};(_=$("#btn-gen-position"))==null||_.addEventListener("click",L),(w=$("#btn-exp-position"))==null||w.addEventListener("click",()=>{D.length&&exportToExcel(D,[{key:"codigo",label:"Código"},{key:"rubro",label:"Rubro / Clasificación NIIF"},{key:"nota",label:"Nota NIIF"},{key:"actual",label:`${getInputVal("pos-month")} ($)`},{key:"pctActual",label:"% Vert. (Actual)"},{key:"comparativo",label:`${getInputVal("pos-compare-month")} ($)`},{key:"pctComparativo",label:"% Vert. (Comp.)"},{key:"varAbsoluta",label:"Variación Nominal ($)"},{key:"varPorcentual",label:"Variación Relativa (%)"}],`estado_situacion_financiera_${getInputVal("pos-month")}_vs_${getInputVal("pos-compare-month")}`)}),(E=$("#btn-pdf-position"))==null||E.addEventListener("click",async()=>{if(F)try{const m=ne();if(!m)return;const{showNotes:n,sections:s,totals:e,reportDate:i,compareDate:p,reportMonth:u,compareMonth:R}=F,I=new m({orientation:"portrait",unit:"pt",format:"letter"}),b=await Kt(),G=re(I,b,{title:"Estado de Situacion Financiera",subtitles:[`Periodo mensual comparativo: ${u} vs ${R}`,`Cortes: ${i} / ${p}`]}),B=[],x=(P,h,j)=>{B.push([{content:P,colSpan:n?4:3,styles:{fontStyle:"bold",textColor:[13,33,55],fillColor:[245,245,245]}}]),h.detail.forEach(O=>{const M=Number(O.level||2),V=M<=2&&!O.isTowerSubtotal,ot=`${"   ".repeat(Math.max(0,M-2))}${O.isTowerSubtotal?"↳ ":""}${O.label}`,et=O.isTowerSubtotal?{fontStyle:"italic",textColor:[100,40,140]}:V?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]},ut=O.isTowerSubtotal?{fontStyle:"normal",textColor:[100,40,140]}:V?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]};n?B.push([{content:ot,styles:et},{content:O.note||"",styles:{halign:"center",...V?{fontStyle:"bold"}:{}}},{content:pt(O.now),styles:ut},{content:pt(O.cmp),styles:ut}]):B.push([{content:ot,styles:et},{content:pt(O.now),styles:ut},{content:pt(O.cmp),styles:ut}])}),n?B.push([j,"",pt(h.totalNow),pt(h.totalCmp)]):B.push([j,pt(h.totalNow),pt(h.totalCmp)])};x("Activos corrientes",s.actCorr,"Total activos corrientes"),x("Activos no corrientes",s.actNoCorr,"Total activos no corrientes"),n?B.push(["Total activos","",pt(e.totalActivosNow),pt(e.totalActivosCmp)]):B.push(["Total activos",pt(e.totalActivosNow),pt(e.totalActivosCmp)]),x("Pasivos corrientes",s.pasCorr,"Total pasivos corrientes"),x("Pasivos no corrientes",s.pasNoCorr,"Total pasivos no corrientes"),n?B.push(["Total pasivos","",pt(e.totalPasivosNow),pt(e.totalPasivosCmp)]):B.push(["Total pasivos",pt(e.totalPasivosNow),pt(e.totalPasivosCmp)]),B.push([{content:"Patrimonio",colSpan:n?4:3,styles:{fontStyle:"bold",textColor:[13,33,55],fillColor:[245,245,245]}}]),s.patrimonio.detail.forEach(P=>{const h=Number(P.level||2),j=h<=2&&!P.isTowerSubtotal,M=`${"   ".repeat(Math.max(0,h-2))}${P.isTowerSubtotal?"↳ ":""}${P.label}`,V=P.isTowerSubtotal?{fontStyle:"italic",textColor:[100,40,140]}:j?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]},J=P.isTowerSubtotal?{fontStyle:"normal",textColor:[100,40,140]}:j?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]};n?B.push([{content:M,styles:V},{content:P.note||"",styles:{halign:"center",...j?{fontStyle:"bold"}:{}}},{content:pt(P.now),styles:J},{content:pt(P.cmp),styles:J}]):B.push([{content:M,styles:V},{content:pt(P.now),styles:J},{content:pt(P.cmp),styles:J}])});const k=e.resultadoLabel||"Resultado del ejercicio";n?B.push([{content:k,styles:{fontStyle:"bold",textColor:[13,33,55]}},"3.7",pt(e.resultadoNow),pt(e.resultadoCmp)]):B.push([{content:k,styles:{fontStyle:"bold",textColor:[13,33,55]}},pt(e.resultadoNow),pt(e.resultadoCmp)]),n?B.push(["Total patrimonio","",pt(e.totalPatrimonioNow),pt(e.totalPatrimonioCmp)]):B.push(["Total patrimonio",pt(e.totalPatrimonioNow),pt(e.totalPatrimonioCmp)]),n?B.push(["Total pasivos mas patrimonio","",pt(e.totalPyPNow),pt(e.totalPyPCmp)]):B.push(["Total pasivos mas patrimonio",pt(e.totalPyPNow),pt(e.totalPyPCmp)]);const H=n?[[{content:"Rubro",styles:{halign:"left"}},{content:"Nota",styles:{halign:"center"}},{content:String(i),styles:{halign:"right"}},{content:String(p),styles:{halign:"right"}}]]:[[{content:"Rubro",styles:{halign:"left"}},{content:String(i),styles:{halign:"right"}},{content:String(p),styles:{halign:"right"}}]];I.autoTable({startY:G.startY,head:H,body:B,theme:"plain",margin:{top:G.startY,left:G.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.3,textColor:[55,55,55],cellPadding:2.5,lineWidth:0},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",lineWidth:{bottom:.25}},columnStyles:n?{0:{cellWidth:280,halign:"left"},1:{cellWidth:54,halign:"center"},2:{cellWidth:110,halign:"right"},3:{cellWidth:110,halign:"right"}}:{0:{cellWidth:334,halign:"left"},1:{cellWidth:110,halign:"right"},2:{cellWidth:110,halign:"right"}},didParseCell:P=>{var O;if(P.section==="head"){n?P.column.index===0?P.cell.styles.halign="left":P.column.index===1?P.cell.styles.halign="center":(P.column.index===2||P.column.index===3)&&(P.cell.styles.halign="right"):P.column.index===0?P.cell.styles.halign="left":(P.column.index===1||P.column.index===2)&&(P.cell.styles.halign="right");return}if(P.section!=="body")return;const h=(O=B[P.row.index])==null?void 0:O[0];if(typeof h=="object"&&(h!=null&&h.colSpan))return;String(h||"").toLowerCase().startsWith("total ")&&(P.cell.styles.fontStyle="bold",P.cell.styles.fillColor=[236,236,236],P.cell.styles.textColor=[13,33,55])}});let A=I.lastAutoTable.finalY+25;I.setFont("helvetica","italic"),I.setFontSize(7.5),I.setTextColor(100,100,100),I.text("Las notas o revelaciones adjuntas son parte integral de los estados financieros.",I.internal.pageSize.getWidth()/2,A,{align:"center"}),A+=15;let S=[];try{const P=getInputVal("pos-month");P&&(S=await Ve(P,"ESF"))}catch{}if(S.length>0){const P=lo(I,S,G.marginLeft,I.internal.pageSize.getWidth(),F.accounts,F.balNow,F.balCmp);F.includeSignatures&&await ke(I,P)}else F.includeSignatures&&await ke(I,A);const U=I.internal.getNumberOfPages();for(let P=1;P<=U;P++)I.setPage(P),Zt(I,P);I.save(`estado_situacion_financiera_${u}_vs_${R}.pdf`)}catch(m){showToast(`Error al generar PDF: ${m.message}`,"error")}})}async function Fa(t,r,c){return pb.send(`/api/gravy/report-journal?fromDate=${t}&toDate=${r}&txTypeId=${c||""}${ge()}`,{method:"GET"})}async function Ao(){var N,D,F;const t=qt();if(!t)return;const r=todayStr().slice(0,7);let c=[];try{c=await API.getTxTypes()}catch{c=[]}t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">Libro Diario</h4>
      <div class="grid grid-cols-1 md:grid-cols-8 gap-3">
        <div class="form-group">
          <label class="form-label">Libro Contable</label>
          <select id="journal-book-type" class="form-input">
            <option value="niif" ${_t.bookType==="niif"?"selected":""}>📘 NIIF (Financiero)</option>
            <option value="local" ${_t.bookType==="local"?"selected":""}>📙 Local (Fiscal)</option>
            <option value="all" ${_t.bookType==="all"?"selected":""}>📚 Multilibro (Todos)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Mes desde</label>
          <input id="journal-month-from" type="month" class="form-input" value="${r}">
        </div>
        <div class="form-group">
          <label class="form-label">Mes hasta</label>
          <input id="journal-month-to" type="month" class="form-input" value="${r}">
        </div>
        <div class="form-group">
          <label class="form-label">Tipo de transacción</label>
          <select id="journal-tx-type" class="form-input">
            <option value="">Todos</option>
            ${c.map(g=>`<option value="${a(g.id)}">${a(g.code||"")} - ${a(g.name||"")}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Formato</label>
          <select id="journal-format" class="form-input">
            <option value="detailed" selected>Detallado</option>
            <option value="summarized">Resumido</option>
          </select>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-primary w-full" id="btn-gen-journal"><i class="fas fa-filter"></i> Generar</button>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-outline w-full" id="btn-pdf-journal" disabled><i class="fas fa-file-pdf"></i> PDF</button>
        </div>
        <div class="form-group flex items-end">
          <button class="btn btn-outline w-full" id="btn-exp-journal" disabled><i class="fas fa-file-excel"></i> Exportar</button>
        </div>
      </div>
    </div>
    <div id="journal-results" class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-calendar-days mr-2"></i>Selecciona rango mensual y filtros para generar el Libro Diario.
    </div>`;let v=[],d=null;const T=async()=>{const g=$("#journal-results");if(!g)return;const l=getSelectVal("journal-book-type");l&&(_t.bookType=l,localStorage.setItem("report_book_type",l));const f=getInputVal("journal-month-from"),y=getInputVal("journal-month-to"),o=getSelectVal("journal-tx-type"),L=getSelectVal("journal-format")||"detailed",_=So(f,y);if(!_)return showToast("Rango mensual inválido. Verifica Desde/Hasta.","warning");g.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Libro Diario...</div>';try{const w=localStorage.getItem("active_branch_id")||"TODAS",E=w==="TODAS"||w==="ALL"||!w,n=(await Fa(_.fromDate,_.toDate,o)).map(B=>({fecha:B.fecha||"",comprobante:B.comprobante||"",descripcion:B.descripcion||"",tercero:B.tercero||"—",terceroDoc:B.terceroDoc||"",cuenta:`${B.accountCode||""} - ${B.accountName||""}`.trim(),accountCode:B.accountCode||"",accountName:B.accountName||"",doc_cruce:B.doc_cruce||"",debito:Number(B.debito||0),credito:Number(B.credito||0),typeId:B.typeId,typeCode:B.typeCode,typeName:B.typeName,sucursal:B.sucursal||"Principal"})).sort((B,x)=>`${B.fecha}|${B.comprobante}|${B.cuenta}`.localeCompare(`${x.fecha}|${x.comprobante}|${x.cuenta}`)),s=n.reduce((B,x)=>B+Number(x.debito||0),0),e=n.reduce((B,x)=>B+Number(x.credito||0),0),i=[];let p=null;for(const B of n)(!p||p.comprobante!==B.comprobante)&&(p={comprobante:B.comprobante,fecha:B.fecha,descripcion:B.descripcion,tercero:B.tercero,terceroDoc:B.terceroDoc,lines:[],totalDeb:0,totalCre:0},i.push(p)),p.lines.push(B),p.totalDeb+=B.debito,p.totalCre+=B.credito;const u=new Map;for(const B of n){const x=B.typeId;u.has(x)||u.set(x,{typeId:x,typeCode:B.typeCode,typeName:B.typeName,accountsMap:new Map});const k=u.get(x),H=B.accountCode;k.accountsMap.has(H)||k.accountsMap.set(H,{accountCode:H,accountName:B.accountName,debit:0,credit:0});const A=k.accountsMap.get(H);A.debit+=B.debito,A.credit+=B.credito}const R=Array.from(u.values()).sort((B,x)=>B.typeCode.localeCompare(x.typeCode));let I="";L==="summarized"?I=R.length?R.map(B=>{const x=Array.from(B.accountsMap.values()).sort((A,S)=>A.accountCode.localeCompare(S.accountCode)),k=x.reduce((A,S)=>A+S.debit,0),H=x.reduce((A,S)=>A+S.credit,0);return`
            <tr style="background-color: #F9FAFB; font-weight: bold; border-top: 1.5px solid #E5E7EB;">
              <td colspan="4" class="text-left" style="color: #0D2137; padding-top: 6px; padding-bottom: 6px;">
                Tipo de Transacción: <strong>${a(B.typeCode)} - ${a(B.typeName)}</strong>
              </td>
            </tr>
            ${x.map(A=>`
              <tr>
                <td>${a(A.accountCode)}</td>
                <td>${a(A.accountName)}</td>
                <td class="text-right">${A.debit>0?fmt(A.debit):"—"}</td>
                <td class="text-right">${A.credit>0?fmt(A.credit):"—"}</td>
              </tr>
            `).join("")}
            <tr class="font-semibold text-xs" style="background-color: #F3F4F6; border-bottom: 1.5px solid #D1D5DB;">
              <td colspan="2" class="text-right font-bold" style="color: #4B5563">Subtotal ${a(B.typeCode)}</td>
              <td class="text-right font-bold" style="color: #111827">${fmt(k)}</td>
              <td class="text-right font-bold" style="color: #111827">${fmt(H)}</td>
            </tr>
          `}).join(""):'<tr><td colspan="4" class="text-center py-10" style="color:#9CA3AF">No hay movimientos para reportar.</td></tr>':I=i.length?i.map(B=>B.lines.map((x,k)=>{const H=k===0;return`
              <tr>
                <td>${H?a(x.fecha):""}</td>
                <td>${H?`<strong>${a(x.comprobante)}</strong>`:""}</td>
                ${E?`<td><span class="px-1.5 py-0.5 rounded bg-gray-100 text-gray-700 font-semibold text-[10.5px]">${a(x.sucursal)}</span></td>`:""}
                <td>${H?x.terceroDoc?`<div class="font-medium text-slate-800 leading-tight">${a(x.tercero)}</div><div class="text-[11px] text-slate-500 font-mono mt-0.5"><i class="fas fa-id-card text-slate-400 mr-1 text-[10px]"></i>${a(x.terceroDoc)}</div>`:a(x.tercero):""}</td>
                <td>${a(x.cuenta)}</td>
                <td>${x.doc_cruce?`<span class="badge" style="background:#F3F4F6;color:#374151;font-family:monospace;font-size:11px">${a(x.doc_cruce)}</span>`:'<span class="text-gray-400">—</span>'}</td>
                <td class="text-xs text-gray-500" style="max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${a(x.descripcion||"")}">${a(x.descripcion||"")}</td>
                <td class="text-right">${fmt(x.debito)}</td>
                <td class="text-right">${fmt(x.credito)}</td>
              </tr>
            `}).join("")+`
            <tr class="font-semibold" style="background-color: #F9FAFB; border-bottom: 1.5px solid #E5E7EB;">
              <td colspan="${E?7:6}" class="text-right text-xs" style="color: #4B5563">Subtotal ${a(B.comprobante)}</td>
              <td class="text-right" style="color: #111827">${fmt(B.totalDeb)}</td>
              <td class="text-right" style="color: #111827">${fmt(B.totalCre)}</td>
            </tr>
          `).join(""):`<tr><td colspan="${E?9:8}" class="text-center py-10" style="color:#9CA3AF">No hay movimientos para reportar.</td></tr>`;const b=L==="summarized"?'<thead><tr><th>Código Cuenta</th><th>Cuenta</th><th class="text-right">Débito</th><th class="text-right">Crédito</th></tr></thead>':`<thead><tr><th>Fecha</th><th>Comp.</th>${E?"<th>Sucursal</th>":""}<th>Tercero</th><th>Cuenta</th><th>Doc. Cruce</th><th>Descripción</th><th class="text-right">Débito</th><th class="text-right">Crédito</th></tr></thead>`,G=L==="summarized"?2:E?7:6;g.innerHTML=`
        <div class="p-4 border-b" style="border-color:#F3F4F6">
          <p class="text-sm" style="color:#6B7280">Período: <strong>${a(f)}</strong> a <strong>${a(y)}</strong> · Comprobantes: <strong>${fmtN(i.length)}</strong> · Débito: <strong>${fmt(s)}</strong> · Crédito: <strong>${fmt(e)}</strong></p>
        </div>
        <div class="overflow-x-auto" style="max-height:420px">
          <table class="data-table">
            ${b}
            <tbody>
              ${I}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="${G}" class="font-bold">TOTAL GENERAL</td>
                <td class="text-right font-bold">${fmt(s)}</td>
                <td class="text-right font-bold">${fmt(e)}</td>
              </tr>
            </tfoot>
          </table>
        </div>`,v=n,d={fromMonth:f,toMonth:y,txTypeId:o,format:L,totalDeb:s,totalCre:e,showSucursalColumn:E},$("#btn-exp-journal")&&($("#btn-exp-journal").disabled=!n.length),$("#btn-pdf-journal")&&($("#btn-pdf-journal").disabled=!n.length)}catch(w){g.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(w.message)}</div>`,v=[],d=null,$("#btn-exp-journal")&&($("#btn-exp-journal").disabled=!0),$("#btn-pdf-journal")&&($("#btn-pdf-journal").disabled=!0)}};(N=$("#btn-gen-journal"))==null||N.addEventListener("click",T),(D=$("#btn-exp-journal"))==null||D.addEventListener("click",()=>{if(!v.length||!d)return;const g=[];if(d.format==="summarized"){const l=new Map;for(const y of v){const o=y.typeId;l.has(o)||l.set(o,{typeCode:y.typeCode,typeName:y.typeName,accountsMap:new Map});const L=l.get(o),_=y.accountCode;L.accountsMap.has(_)||L.accountsMap.set(_,{accountCode:_,accountName:y.accountName,debit:0,credit:0});const w=L.accountsMap.get(_);w.debit+=y.debito,w.credit+=y.credito}Array.from(l.values()).sort((y,o)=>y.typeCode.localeCompare(o.typeCode)).forEach(y=>{Array.from(y.accountsMap.values()).sort((L,_)=>L.accountCode.localeCompare(_.accountCode)).forEach(L=>{g.push({tipo_transaccion:`${y.typeCode} - ${y.typeName}`,codigo_cuenta:L.accountCode,cuenta:L.accountName,debito:L.debit,credito:L.credit})})}),g.push({tipo_transaccion:"TOTAL GENERAL",codigo_cuenta:"",cuenta:"",debito:d.totalDeb,credito:d.totalCre,isBold:!0}),exportToExcel(g,[{key:"tipo_transaccion",label:"Tipo Transacción"},{key:"codigo_cuenta",label:"Cod. Cuenta"},{key:"cuenta",label:"Cuenta"},{key:"debito",label:"Debe"},{key:"credito",label:"Haber"}],`libro_diario_resumido_${d.fromMonth}_a_${d.toMonth}`)}else{const l=!!d.showSucursalColumn;v.forEach(o=>{const L={fecha:o.fecha,comprobante:o.comprobante};l&&(L.sucursal=o.sucursal),L.tercero_doc=o.terceroDoc||"",L.tercero=o.tercero,L.cuenta=o.cuenta,L.doc_cruce=o.doc_cruce||"—",L.descripcion=o.descripcion,L.debito=o.debito,L.credito=o.credito,L.isBold=!1,g.push(L)});const f={fecha:"TOTAL GENERAL",comprobante:""};l&&(f.sucursal=""),f.tercero_doc="",f.tercero="",f.cuenta="",f.doc_cruce="",f.descripcion="",f.debito=d.totalDeb,f.credito=d.totalCre,f.isBold=!0,g.push(f);const y=[{key:"fecha",label:"Fecha"},{key:"comprobante",label:"Comp."}];l&&y.push({key:"sucursal",label:"Sucursal"}),y.push({key:"tercero_doc",label:"NIT / Doc."},{key:"tercero",label:"Tercero"},{key:"cuenta",label:"Cuenta"},{key:"doc_cruce",label:"Doc. Cruce"},{key:"descripcion",label:"Descripcion"},{key:"debito",label:"Debito"},{key:"credito",label:"Credito"}),exportToExcel(g,y,`libro_diario_detallado_${d.fromMonth}_a_${d.toMonth}`)}}),(F=$("#btn-pdf-journal"))==null||F.addEventListener("click",async()=>{if(!(!v.length||!d))try{const g=ne();if(!g)return;const l=!!d.showSucursalColumn,f=new g({orientation:l?"landscape":"portrait",unit:"pt",format:"letter"}),y=await Kt(),o=c.find(E=>String(E.id)===String(d.txTypeId)),L=re(f,y,{title:"Libro Diario",subtitles:[`Periodo mensual: ${d.fromMonth} a ${d.toMonth}`,`Tipo de transaccion: ${o?`${o.code||""} - ${o.name||""}`:"Todos"}`,`Formato: ${d.format==="summarized"?"Resumido":"Detallado"}`]}),_=[];if(d.format==="summarized"){const E=new Map;for(const n of v){const s=n.typeId;E.has(s)||E.set(s,{typeCode:n.typeCode,typeName:n.typeName,accountsMap:new Map});const e=E.get(s),i=n.accountCode;e.accountsMap.has(i)||e.accountsMap.set(i,{accountCode:i,accountName:n.accountName,debit:0,credit:0});const p=e.accountsMap.get(i);p.debit+=n.debito,p.credit+=n.credito}Array.from(E.values()).sort((n,s)=>n.typeCode.localeCompare(s.typeCode)).forEach(n=>{const s=Array.from(n.accountsMap.values()).sort((p,u)=>p.accountCode.localeCompare(u.accountCode)),e=s.reduce((p,u)=>p+u.debit,0),i=s.reduce((p,u)=>p+u.credit,0);_.push([{content:`Tipo de Transacción: ${n.typeCode} - ${n.typeName}`,colSpan:4,styles:{fontStyle:"bold",fillColor:[249,250,251]}}]),s.forEach(p=>{_.push([p.accountCode,p.accountName,p.debit>0?Z(p.debit):"—",p.credit>0?Z(p.credit):"—"])}),_.push([{content:`Subtotal ${n.typeCode}`,colSpan:2,styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}},{content:Z(e),styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}},{content:Z(i),styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}}])}),_.push([{content:"TOTAL GENERAL",colSpan:2,styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}},{content:Z(d.totalDeb),styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}},{content:Z(d.totalCre),styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}}]),f.autoTable({startY:L.startY,head:[["Código Cuenta","Cuenta","Débito","Crédito"]],body:_,theme:"plain",margin:{top:L.startY,left:L.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[55,55,55],cellPadding:3,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:8,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:80},1:{cellWidth:244},2:{cellWidth:120,halign:"right"},3:{cellWidth:120,halign:"right"}},didParseCell:n=>{n.section==="body"&&n.row.index===_.length-1&&(n.cell.styles.fontStyle="bold",n.cell.styles.fillColor=[236,236,236],n.cell.styles.textColor=[13,33,55],n.cell.styles.lineWidth={top:.2},n.cell.styles.lineColor=[13,33,55])},didDrawPage:n=>Zt(f,n.pageNumber)})}else{const E=[];let m=null;for(const e of v)(!m||m.comprobante!==e.comprobante)&&(m={comprobante:e.comprobante,fecha:e.fecha,descripcion:e.descripcion,tercero:e.tercero,lines:[],totalDeb:0,totalCre:0},E.push(m)),m.lines.push(e),m.totalDeb+=e.debito,m.totalCre+=e.credito;const n=l?[["Fecha","Comp.","Sucursal","Tercero","Cuenta","Doc. Cruce","Descripción","Débito","Crédito"]]:[["Fecha","Comp.","Tercero","Cuenta","Doc. Cruce","Descripción","Débito","Crédito"]],s=l?7:6;E.forEach(e=>{e.lines.forEach((i,p)=>{const u=[p===0?i.fecha:"",p===0?i.comprobante:""];l&&u.push(i.sucursal);const R=p===0?i.terceroDoc?`${i.terceroDoc}
${i.tercero}`:i.tercero:"";u.push(R,i.cuenta,i.doc_cruce||"—",i.descripcion,Z(i.debito),Z(i.credito)),_.push(u)}),_.push([{content:`Subtotal ${e.comprobante}`,colSpan:s,styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}},{content:Z(e.totalDeb),styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}},{content:Z(e.totalCre),styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}}])}),_.push([{content:"TOTAL GENERAL",colSpan:s,styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}},{content:Z(d.totalDeb),styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}},{content:Z(d.totalCre),styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}}]),f.autoTable({startY:L.startY,head:n,body:_,theme:"plain",margin:{top:L.startY,left:L.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.5,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:l?{0:{cellWidth:48},1:{cellWidth:50},2:{cellWidth:55},3:{cellWidth:95},4:{cellWidth:105},5:{cellWidth:60},6:{cellWidth:191},7:{cellWidth:70,halign:"right"},8:{cellWidth:70,halign:"right"}}:{0:{cellWidth:48},1:{cellWidth:50},2:{cellWidth:85},3:{cellWidth:95},4:{cellWidth:56},5:{cellWidth:100},6:{cellWidth:65,halign:"right"},7:{cellWidth:65,halign:"right"}},didParseCell:e=>{e.section==="body"&&e.row.index===_.length-1&&(e.cell.styles.fontStyle="bold",e.cell.styles.fillColor=[236,236,236],e.cell.styles.textColor=[13,33,55],e.cell.styles.lineWidth={top:.2},e.cell.styles.lineColor=[13,33,55])},didDrawPage:e=>Zt(f,e.pageNumber)})}const w=l?`libro_diario_multisucursal_${d.fromMonth}_a_${d.toMonth}.pdf`:`libro_diario_${d.fromMonth}_a_${d.toMonth}.pdf`;f.save(w)}catch(g){showToast(`Error al generar PDF: ${g.message}`,"error")}})}function Ia(t,r=14){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\/\\:*?"<>|]/g," ").split(/[^a-zA-Z0-9]+/).filter(Boolean).map(T=>T.charAt(0).toUpperCase()+T.slice(1)).join("").slice(0,r)}function ka(t,r=14){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"").replace(/[^a-zA-Z0-9-]/g,"").slice(0,r)}function Ae(t,r,c,v=28){const d=ka(r,14),T=Ia(c,14);let N="";return d&&T?N=`${d}-${T}`:d?N=d:T&&(N=T),N?`${t}_${N}`.slice(0,v):""}function xo(t,r,c=85){const v=[];if(r.account){const T=Ae("cta",r.account.code||"",r.account.name||"");T&&v.push(T)}if(r.third){const T=Ae("ter",r.third.doc_number||"",r.third.name||"");T&&v.push(T)}if(r.property){const T=Ae("uni",r.property.code||"",r.property.name||"");T&&v.push(T)}if(v.length===0)return t;const d=`${t}_${v.join("_")}`;return d.length<=c?d:d.slice(0,c).replace(/[_-]+$/,"")}async function Do(){var r,c,v;const t=qt();if(t){t.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Libro Auxiliar...</div>';try{const d=!!((r=window.ENABLED_MODULES)!=null&&r.has("copropiedades")||(c=window.ENABLED_MODULES)!=null&&c.has("full")),[{accounts:T},N]=await Promise.all([me(),Le()]);let D=[];if(d)try{D=await pb.send("/api/collections/ph_properties/records?sort=code&perPage=500",{method:"GET"}).then(g=>g.items||[])}catch{D=[]}const F=D.map(g=>`<option value="${a(g.id)}" data-code="${a(g.code||"")}" data-name="${a(g.name||"")}">[${a(g.code)}] ${a(g.name)}${g.tower?" — Torre "+a(g.tower):""}${g.apartment?" Apto "+a(g.apartment):""}</option>`).join("");t.innerHTML=`
      <div class="p-4 border-b" style="border-color:#F3F4F6">
        <h4 class="font-bold mb-3" style="color:#0D2137">Libro Auxiliar</h4>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
          <select id="aux-mode" class="form-input">
            <option value="cuenta-tercero">Cuenta y luego Tercero</option>
            <option value="tercero-cuenta">Tercero y luego Cuenta</option>
            <option value="cuenta-sin-tercero">Por Cuenta (Sin Terceros)</option>
          </select>
          <div class="relative">
            <input type="text" id="aux-account-search" class="form-input w-full" placeholder="Todas las cuentas (Escribe para buscar...)" autocomplete="off" />
            <input type="hidden" id="aux-account" value="" />
            <div id="aux-account-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:250px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:90"></div>
          </div>
          <div class="relative">
            <input type="text" id="aux-third-search" class="form-input w-full" placeholder="Todos los terceros (Escribe para buscar...)" autocomplete="off" />
            <input type="hidden" id="aux-third" value="" />
            <div id="aux-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:250px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:90"></div>
          </div>
        </div>
        ${d&&D.length>0?`
        <!-- Filtro por Unidad Habitacional PH -->
        <div class="mb-3">
          <label class="text-xs font-semibold block mb-1" style="color:#6B7280">
            <i class="fas fa-building mr-1" style="color:#7C3AED"></i>
            Filtrar por Unidad Habitacional <span class="ml-1 text-xs font-normal" style="color:#9CA3AF">(opcional — solo movimientos vinculados al inmueble)</span>
          </label>
          <select id="aux-property-id" class="form-input" style="max-width:480px">
            <option value="">— Todas las unidades —</option>
            ${F}
          </select>
        </div>`:'<input type="hidden" id="aux-property-id" value="" />'}
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label class="text-xs font-semibold" style="color:#6B7280">Fecha desde (saldo inicial)</label>
            <input type="date" id="aux-date-from" class="form-input mt-1" />
          </div>
          <div>
            <label class="text-xs font-semibold" style="color:#6B7280">Fecha hasta</label>
            <input type="date" id="aux-date-to" class="form-input mt-1" />
          </div>
          <div class="flex items-end">
            <button class="btn btn-primary w-full" id="btn-gen-aux"><i class="fas fa-filter"></i> Generar</button>
          </div>
        </div>
      </div>
      <div id="aux-results" class="p-4 text-sm" style="color:#6B7280">Configura filtros y pulsa Generar.</div>`,pa(document.getElementById("aux-account-search"),document.getElementById("aux-account"),document.getElementById("aux-account-results"),T),je(document.getElementById("aux-third-search"),document.getElementById("aux-third"),document.getElementById("aux-third-results"),N),(v=$("#btn-gen-aux"))==null||v.addEventListener("click",Fo)}catch(d){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(d.message)}</div>`}}}function eo(){const t=$("#aux-tx-detail-overlay");t&&t.remove()}async function La(t){var r,c;if(eo(),typeof window.seeTxDetail=="function")return window.seeTxDetail(t);try{const v=document.createElement("div");v.id="aux-tx-detail-overlay",v.style.cssText="position:fixed;inset:0;z-index:1200;background:rgba(13,33,55,.45);display:flex;align-items:center;justify-content:center;padding:20px",v.innerHTML='<div class="rounded-2xl border bg-white p-6 text-center" style="width:min(1080px,96vw);max-height:92vh;overflow:auto;border-color:#D1D5DB;box-shadow:0 24px 60px rgba(0,0,0,.25);color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando comprobante...</div>',document.body.appendChild(v);const d=await pb.get("transactions",t,{expand:"tx_type_id,third_party_id,user_id"}),T=await API.getTxLines(t);v.innerHTML=`
      <div class="rounded-2xl border bg-white" style="width:min(1080px,96vw);max-height:92vh;overflow:auto;border-color:#D1D5DB;box-shadow:0 24px 60px rgba(0,0,0,.25)">
        <div class="flex items-center justify-between px-4 py-3 border-b" style="border-color:#E5E7EB">
          <h4 class="font-bold" style="color:#0D2137">Comprobante ${a(d.number||"")}</h4>
          <button class="btn btn-outline btn-sm" onclick="closeAuxTxDetailPanel()"><i class="fas fa-xmark"></i> Cerrar</button>
        </div>
        <div class="p-4">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4 text-sm">
            <div><strong>Fecha:</strong> ${a(d.date||"—")}</div>
            <div><strong>Tercero:</strong> ${a(((c=(r=d.expand)==null?void 0:r.third_party_id)==null?void 0:c.name)||"—")}</div>
            <div><strong>Estado:</strong> ${a(d.status||"—")}</div>
          </div>
          <p class="mb-3" style="color:#6B7280">${a(d.description||"")}</p>
          <div class="overflow-x-auto" style="max-height:260px">
            <table class="data-table">
              <thead><tr><th>Cuenta</th><th>Tercero línea</th><th>Doc. Cruce</th><th>Descripción</th><th>Débito</th><th>Crédito</th></tr></thead>
              <tbody>
                ${T.map(N=>{var F,g,l,f,y,o;const D=String(N.description||"").trim()||String(d.description||"").trim();return`<tr>
                  <td>${a(((g=(F=N.expand)==null?void 0:F.account_id)==null?void 0:g.code)||"")} - ${a(((f=(l=N.expand)==null?void 0:l.account_id)==null?void 0:f.name)||"")}</td>
                  <td>${a(((o=(y=N.expand)==null?void 0:y.third_party_id)==null?void 0:o.name)||"—")}</td>
                  <td>${N.cross_doc_ref?`<span class="badge" style="background:#F3F4F6;color:#374151">${a(N.cross_doc_ref)}</span>`:"—"}</td>
                  <td title="${a(D)}" style="max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a(D||"—")}</td>
                  <td>${fmt(N.debit||0)}</td>
                  <td>${fmt(N.credit||0)}</td>
                </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="flex justify-end mt-3">
            <button class="btn btn-outline btn-sm" style="border-color:#374151;color:#374151" onclick="printTxNotaContable('${a(t)}')"><i class="fas fa-print"></i> Imprimir nota contable</button>
          </div>
        </div>
      </div>`,v.addEventListener("click",N=>{N.target===v&&eo()})}catch(v){const d=$("#aux-tx-detail-overlay");d&&(d.innerHTML=`<div class="rounded-xl border p-4 bg-white" style="width:min(780px,92vw);border-color:#FCA5A5;background:#FEF2F2;color:#991B1B"><div class="flex items-center justify-between gap-2"><div><i class="fas fa-circle-exclamation mr-2"></i>${a(v.message)}</div><button class="btn btn-outline btn-sm" onclick="closeAuxTxDetailPanel()">Cerrar</button></div></div>`)}}async function Fo(){var N,D,F,g,l,f,y,o,L;const t=$("#aux-results");if(!t)return;const r=getSelectVal("aux-mode");let c=getSelectVal("aux-account"),v=getSelectVal("aux-third");const d=(((N=$("#aux-date-from"))==null?void 0:N.value)||"").trim(),T=(((D=$("#aux-date-to"))==null?void 0:D.value)||"").trim();if(!d||!T){t.innerHTML='<div class="p-4 text-center text-orange-500 font-semibold"><i class="fas fa-exclamation-triangle mr-2"></i>Por favor selecciona ambas fechas (desde y hasta) para generar el Libro Auxiliar.</div>',showToast("Selecciona ambas fechas (desde/hasta).","warning");return}t.innerHTML='<div class="p-4 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando...</div>';try{const[{accounts:_},w]=await Promise.all([me(),Le()]),E=(F=$("#aux-account-search"))==null?void 0:F.value.trim();if(E&&!c){const z=_.find(W=>String(W.code||"").trim()===E||`${W.code} - ${W.name}`===E);if(z){c=z.id;const W=document.getElementById("aux-account");W&&(W.value=z.id)}else{t.innerHTML='<div class="p-4 text-center text-orange-500 font-semibold"><i class="fas fa-exclamation-triangle mr-2"></i>Por favor selecciona una cuenta válida de la lista sugerida.</div>',showToast("Selecciona una cuenta sugerida válida.","warning");return}}const m=(g=$("#aux-third-search"))==null?void 0:g.value.trim();if(m&&!v){const z=w.find(W=>String(W.doc_number||"").trim()===m||`${W.doc_number||""} - ${W.name}`===m);if(z){v=z.id;const W=document.getElementById("aux-third");W&&(W.value=z.id)}else{t.innerHTML='<div class="p-4 text-center text-orange-500 font-semibold"><i class="fas fa-exclamation-triangle mr-2"></i>Por favor selecciona un tercero válido de la lista sugerida.</div>',showToast("Selecciona un tercero sugerido válido.","warning");return}}let n=null;if(c){const z=_.find(W=>W.id===c);if(z){const W=String(z.code||"");n=new Set(_.filter(q=>{const C=String(q.code||"");return C===W||C.startsWith(W)}).map(q=>q.id))}else n=new Set([c])}const s=n?Array.from(n).join(","):"",e=(((l=document.getElementById("aux-property-id"))==null?void 0:l.value)||"").trim(),i=e?`&propertyId=${encodeURIComponent(e)}`:"",p=await pb.send(`/api/gravy/report-auxiliary?fromDate=${d}&toDate=${T}&accountIds=${s}&thirdId=${v||""}${i}${ge()}`,{method:"GET"}),{openingBalances:u,periodLines:R}=p,I=!!((f=window.ENABLED_MODULES)!=null&&f.has("copropiedades")||(y=window.ENABLED_MODULES)!=null&&y.has("full")),b=new Map(_.map(z=>[z.id,z])),G=new Map(w.map(z=>[z.id,z])),B=new Map,x=new Map,k=new Map;for(const z of u||[]){const W=Number(z.balance||0),q=String(z.accountId||""),C=String(z.thirdId||"NO_TERCERO"),Y=String(z.docCruce||"NO_CRUCE");B.set(q,(B.get(q)||0)+W);const Q=`${q}|${C}`;x.set(Q,(x.get(Q)||0)+W);const K=`${q}|${C}|${Y}`;k.set(K,(k.get(K)||0)+W)}const H=(R||[]).map(z=>{const W=z.accountManejaCruce===1||z.accountManejaCruce===!0||z.accountManejaCruce==="1",q=z.thirdName||"Sin tercero",C=z.thirdDoc||"",Q=`${I&&(z.propertyCode||z.propertyName)?`[${z.propertyCode||""}${z.propertyCode&&z.propertyName?" - ":""}${z.propertyName||""}] `:""}${C?`${C} - ${q}`:q}`;return{fecha:z.fecha||"",comprobante:z.comprobante||"",txId:z.txId||"",cuenta:`${z.accountCode} - ${z.accountName}`.trim(),accountCode:z.accountCode,accountName:z.accountName,tercero:Q,thirdName:q,thirdDoc:C,doc_cruce:z.doc_cruce||"",descripcion:z.descripcion||"",debito:Number(z.debito||0),credito:Number(z.credito||0),keyCuenta:`${z.accountCode} - ${z.accountName}`.trim(),keyTercero:Q,accountId:z.accountId,accountNature:z.accountNature||"debit",accountManejaCruce:W,thirdId:z.thirdId||"NO_TERCERO",isOpeningRow:!1}}),A=new Set,S=new Set,U=new Set;for(const z of H){const W=z.doc_cruce?z.doc_cruce:z.accountManejaCruce?"SIN_DOC":"NO_CRUCE";A.add(`${z.accountId}|${z.thirdId}|${W}`),S.add(`${z.accountId}|${z.thirdId}`),U.add(z.accountId)}for(const z of u||[]){const W=Number(z.balance||0);if(Math.abs(W)<1e-4)continue;const q=String(z.accountId||""),C=String(z.thirdId||"NO_TERCERO"),Y=String(z.docCruce||"NO_CRUCE"),Q=b.get(q)||{code:"",name:"Cuenta desconocida",nature:"debit",maneja_cruce:!1},K=Q.maneja_cruce===1||Q.maneja_cruce===!0||Q.maneja_cruce==="1";let st=!1;if(r==="cuenta-sin-tercero")U.has(q)||(st=!0,U.add(q));else{const tt=`${q}|${C}`;S.has(tt)||(st=!0,S.add(tt))}if(st){const tt=G.get(C),at=(tt==null?void 0:tt.name)||(C==="NO_TERCERO"?"Sin tercero":"Tercero"),it=(tt==null?void 0:tt.doc_number)||"",xt=`${it?`${it} - ${at}`:at}`,dt=Y==="NO_CRUCE"||Y==="SIN_DOC"?"":Y;H.push({fecha:d,comprobante:"SALDO INICIAL",txId:"",cuenta:`${Q.code} - ${Q.name}`.trim(),accountCode:Q.code,accountName:Q.name,tercero:xt,thirdName:at,thirdDoc:it,doc_cruce:dt,descripcion:"SALDO ANTERIOR PENDIENTE",debito:0,credito:0,keyCuenta:`${Q.code} - ${Q.name}`.trim(),keyTercero:xt,accountId:q,accountNature:Q.nature||"debit",accountManejaCruce:K,thirdId:C,isOpeningRow:!0})}}if(!H.length&&!(u||[]).some(z=>Math.abs(Number(z.balance||0))>1e-4)){t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF">No hay movimientos ni saldos para los filtros seleccionados.</div>';return}const P=r==="tercero-cuenta"?"keyTercero":"keyCuenta",h=r==="tercero-cuenta"?"keyCuenta":"keyTercero",j=r==="cuenta-sin-tercero"?"Cuenta":r==="tercero-cuenta"?I?"Inmueble / Tercero":"Tercero":"Cuenta",O=r==="cuenta-sin-tercero"?"Sin Terceros":r==="tercero-cuenta"?"Cuenta":I?"Inmueble / Tercero":"Tercero";if(r==="cuenta-sin-tercero"?H.sort((z,W)=>{const q=z.accountCode||"",C=W.accountCode||"";if(q!==C)return q.localeCompare(C,void 0,{numeric:!0});if(z.isOpeningRow!==W.isOpeningRow)return z.isOpeningRow?-1:1;const Y=z.fecha||"",Q=W.fecha||"";if(Y!==Q)return Y.localeCompare(Q);const K=z.comprobante||"",st=W.comprobante||"",tt=K.localeCompare(st,void 0,{numeric:!0});if(tt!==0)return tt;const at=z.doc_cruce||"",it=W.doc_cruce||"";return at!==it?at.localeCompare(it,void 0,{numeric:!0}):(z.txId||"").localeCompare(W.txId||"")}):H.sort((z,W)=>{const q=z[P]||"",C=W[P]||"";if(q!==C)return q.localeCompare(C,void 0,{numeric:!0});const Y=z[h]||"",Q=W[h]||"";if(Y!==Q)return Y.localeCompare(Q,void 0,{numeric:!0});if(z.isOpeningRow!==W.isOpeningRow)return z.isOpeningRow?-1:1;const K=z.fecha||"",st=W.fecha||"";if(K!==st)return K.localeCompare(st);const tt=z.comprobante||"",at=W.comprobante||"",it=tt.localeCompare(at,void 0,{numeric:!0});if(it!==0)return it;const xt=z.doc_cruce||"",dt=W.doc_cruce||"";return xt!==dt?xt.localeCompare(dt,void 0,{numeric:!0}):(z.txId||"").localeCompare(W.txId||"")}),r==="cuenta-sin-tercero"){const z=new Map;for(const W of H){W.balanceKey=`acc|${W.accountId}`;const q=z.has(W.accountId)?z.get(W.accountId):B.get(W.accountId)||0,C=W.debito-W.credito;W.saldo_anterior=q,W.saldo_actual=q+C,z.set(W.accountId,W.saldo_actual)}}else{const z=new Map;for(const W of H){const q=`${W.accountId}|${W.thirdId}`;W.balanceKey=q;const C=z.has(q)?z.get(q):x.get(q)||0,Y=W.debito-W.credito;W.saldo_anterior=C,W.saldo_actual=C+Y,z.set(q,W.saldo_actual)}}const M=(u||[]).reduce((z,W)=>z+Number(W.balance||0),0),V=H.reduce((z,W)=>z+W.debito,0),J=H.reduce((z,W)=>z+W.credito,0),ot=M+V-J,et=[];if(r==="cuenta-sin-tercero"){const z=new Map;for(const W of H){const q=W.keyCuenta||"—";z.has(q)||z.set(q,[]),z.get(q).push(W)}z.forEach((W,q)=>{const C=W[0]||{},Y=W.reduce((tt,at)=>tt+at.debito,0),Q=W.reduce((tt,at)=>tt+at.credito,0),K=B.get(C.accountId)||0,st=K+Y-Q;et.push({kind:"primary",cuenta:C.accountCode||q,detalle:(C.accountName||"").toUpperCase()}),W.forEach(tt=>{et.push({kind:"detail",cuenta:tt.accountCode,tercero:tt.tercero,fecha:tt.fecha,cruce:tt.doc_cruce,detalle:tt.descripcion,comprobante:tt.comprobante,txId:tt.txId,saldo_anterior:tt.saldo_anterior,debito:tt.debito,credito:tt.credito,saldo_actual:tt.saldo_actual})}),et.push({kind:"subtotal-primary",detalle:`SubTotal ${C.accountName||q}`,saldo_anterior:K,debito:Y,credito:Q,saldo_actual:st})})}else{const z=new Map;for(const W of H){const q=W[P]||"—",C=W[h]||"—";z.has(q)||z.set(q,new Map);const Y=z.get(q);Y.has(C)||Y.set(C,[]),Y.get(C).push(W)}z.forEach((W,q)=>{const C=[...W.values()].flat(),Y=C[0]||{},Q=C.reduce((at,it)=>at+it.debito,0),K=C.reduce((at,it)=>at+it.credito,0);let st=0;if(r==="cuenta-tercero")st=B.get(Y.accountId)||0;else{const at=Y.thirdId;for(const it of u||[])it.thirdId===at&&(st+=Number(it.balance||0))}const tt=st+Q-K;r==="cuenta-tercero"?et.push({kind:"primary",cuenta:Y.accountCode||q,detalle:(Y.accountName||"").toUpperCase()}):et.push({kind:"primary",nit:Y.thirdDoc||"",detalle:(Y.thirdName||q).toUpperCase()}),W.forEach((at,it)=>{const xt=at[0]||{},dt=at.reduce((ht,Wt)=>ht+Wt.debito,0),St=at.reduce((ht,Wt)=>ht+Wt.credito,0),Pt=`${xt.accountId}|${xt.thirdId}`,At=x.get(Pt)||0,wt=At+dt-St;r==="cuenta-tercero"?et.push({kind:"secondary",nit:xt.thirdDoc||"",detalle:(xt.thirdName||it).toUpperCase()}):et.push({kind:"secondary",cuenta:xt.accountCode||it,detalle:(xt.accountName||"").toUpperCase()}),at.forEach(ht=>{et.push({kind:"detail",cuenta:ht.accountCode,tercero:ht.tercero,fecha:ht.fecha,cruce:ht.doc_cruce,detalle:ht.descripcion,comprobante:ht.comprobante,txId:ht.txId,saldo_anterior:ht.saldo_anterior,debito:ht.debito,credito:ht.credito,saldo_actual:ht.saldo_actual})}),et.push({kind:"subtotal-secondary",detalle:`SubTotal ${r==="cuenta-tercero"?xt.thirdName||it:xt.accountName||it}`,saldo_anterior:At,debito:dt,credito:St,saldo_actual:wt})}),et.push({kind:"subtotal-primary",detalle:`SubTotal ${r==="cuenta-tercero"?Y.accountName||q:Y.thirdName||q}`,saldo_anterior:st,debito:Q,credito:K,saldo_actual:tt})})}et.push({kind:"grand-total",detalle:"GRAN TOTAL LIBRO AUXILIAR",saldo_anterior:M,debito:V,credito:J,saldo_actual:ot});const ut="cuenta",X="tercero",nt=et.map(z=>z.kind==="primary"?r==="tercero-cuenta"?`<tr style="background:#F9FAFB;border-top:1px solid #E5E7EB;border-bottom:1px solid #E5E7EB"><td></td><td style="font-weight:700;color:#0D2137">${a(z.nit||"")} - ${a(z.detalle||"")}</td><td colspan="4"></td><td></td><td></td><td></td><td></td></tr>`:`<tr style="background:#F9FAFB;border-top:1px solid #E5E7EB;border-bottom:1px solid #E5E7EB"><td style="font-weight:700;color:#0D2137">${a(z.cuenta||"")}</td><td colspan="4" style="font-weight:700;color:#0D2137">${a(z.detalle||"")}</td><td></td><td></td><td></td><td></td><td></td></tr>`:z.kind==="secondary"?r==="tercero-cuenta"?`<tr><td style="font-weight:700;color:#374151">${a(z.cuenta||"")}</td><td style="font-weight:700;color:#374151" colspan="4">${a(z.detalle||"")}</td><td></td><td></td><td></td><td></td><td></td></tr>`:`<tr><td></td><td style="font-weight:700;color:#374151" colspan="4">${a(z.nit||"")} - ${a(z.detalle||"")}</td><td></td><td></td><td></td><td></td><td></td></tr>`:z.kind==="subtotal-secondary"?`<tr style="background:#F5F5F5;border-top:1px solid #D0D0D0"><td colspan="6" style="font-weight:700;color:#0D2137">${a(z.detalle||"")}</td><td style="text-align:right;font-weight:700">${Ne(z.saldo_anterior||0)}</td><td style="text-align:right;font-weight:700">${fmt(z.debito||0)}</td><td style="text-align:right;font-weight:700">${fmt(z.credito||0)}</td><td style="text-align:right;font-weight:700">${Ne(z.saldo_actual||0)}</td></tr>`:z.kind==="subtotal-primary"?`<tr style="background:#ECECEC;border-top:1px solid #B0B0B0;border-bottom:1px solid #B0B0B0"><td colspan="6" style="font-weight:800;color:#0D2137">${a(z.detalle||"")}</td><td style="text-align:right;font-weight:800">${Ne(z.saldo_anterior||0)}</td><td style="text-align:right;font-weight:800">${fmt(z.debito||0)}</td><td style="text-align:right;font-weight:800">${fmt(z.credito||0)}</td><td style="text-align:right;font-weight:800">${Ne(z.saldo_actual||0)}</td></tr>`:z.kind==="grand-total"?`<tr style="background:#E2E2E2;border-top:2px solid #0D2137;border-bottom:2px solid #0D2137"><td colspan="6" style="font-weight:800;color:#0D2137">${a(z.detalle||"")}</td><td style="text-align:right;font-weight:800">${Ne(z.saldo_anterior||0)}</td><td style="text-align:right;font-weight:800">${fmt(z.debito||0)}</td><td style="text-align:right;font-weight:800">${fmt(z.credito||0)}</td><td style="text-align:right;font-weight:800">${Ne(z.saldo_actual||0)}</td></tr>`:`<tr>
        <td style="font-size:0.8rem;color:#4B5563">${a(z.cuenta||"")}</td>
        <td style="font-weight:600;color:#1F2937">${a(z.tercero||"")}</td>
        <td>${a(z.fecha||"")}</td>
        <td style="font-family:monospace;font-size:0.8rem">${a(z.cruce||"")}</td>
        <td title="${a(z.detalle||"")}" style="max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a(z.detalle||"")}</td>
        <td>${z.txId?`<a href="#" onclick="event.preventDefault(); openAuxTxDetailInReport('${a(z.txId)}');" style="color:#2563EB;font-weight:700;text-decoration:underline">${a(z.comprobante||"")}</a>`:a(z.comprobante||"")}</td>
        <td style="text-align:right">${Ne(z.saldo_anterior||0)}</td>
        <td style="text-align:right">${fmt(z.debito||0)}</td>
        <td style="text-align:right">${fmt(z.credito||0)}</td>
        <td style="text-align:right;font-weight:600">${Ne(z.saldo_actual||0)}</td>
      </tr>`).join("");t.innerHTML=`
      <div class="flex items-center justify-between mb-3">
        <p class="text-sm" style="color:#6B7280">Orden actual: <strong>${a(j)}${r==="cuenta-sin-tercero"?"":" → "+a(O)} → Fecha → Comprobante</strong> · Registros: <strong>${fmtN(H.length)}</strong></p>
        <div class="flex items-center gap-2">
          <button class="btn btn-outline btn-sm" id="btn-pdf-aux" style="border-color:#6B7280;color:#374151"><i class="fas fa-file-pdf"></i> PDF</button>
          <button class="btn btn-outline btn-sm" id="btn-exp-aux"><i class="fas fa-file-excel"></i> Exportar</button>
        </div>
      </div>
      <div class="overflow-x-auto" style="max-height:420px">
        <table class="data-table">
          <thead><tr>
            <th style="width: 70px; min-width: 65px;">CUENTA</th>
            <th style="width: 25%; min-width: 240px;">${I?"INMUEBLE / TERCERO":"TERCERO"}</th>
            <th style="width: 78px; min-width: 72px;">FECHA</th>
            <th style="width: 82px; min-width: 78px;">CRUCE</th>
            <th style="width: 17%; min-width: 130px; max-width: 190px;">DETALLE DOCTO.</th>
            <th style="width: 85px; min-width: 80px;">COMPROBANTE</th>
            <th style="text-align: right; min-width: 95px;">SALDO ANTERIOR</th>
            <th style="text-align: right; min-width: 85px;">DEBITO</th>
            <th style="text-align: right; min-width: 85px;">CREDITO</th>
            <th style="text-align: right; min-width: 95px;">NUEVO SALDO</th>
          </tr></thead>
          <tbody>${nt}</tbody>
        </table>
      </div>`,(o=$("#btn-exp-aux"))==null||o.addEventListener("click",async()=>{var z,W,q;try{const C=await Kt(),Y=C.companyName,Q=C.companyNit&&C.companyNit!=="N/A"?`NIT: ${C.companyNit}`:"",K=C.companyAddress,st=r==="cuenta-sin-tercero"?"Por Cuenta (Sin Terceros)":`${j} -> ${O}`,tt=`Desde: ${d||"Inicio"}  Hasta: ${T||"Hoy"}`,at=c?_.find(Ct=>Ct.id===c):null,it=v?w.find(Ct=>Ct.id===v):null,xt=document.getElementById("aux-property-id"),dt=e?(z=xt==null?void 0:xt.selectedOptions)==null?void 0:z[0]:null,St=e?{code:((W=dt==null?void 0:dt.dataset)==null?void 0:W.code)||"",name:((q=dt==null?void 0:dt.dataset)==null?void 0:q.name)||(dt==null?void 0:dt.textContent)||""}:null,Pt=xo("libro_auxiliar",{account:at,third:it,property:St}),wt=`Cuentas consultadas: ${at?[at.code,at.name].map(Ct=>String(Ct||"").trim()).filter(Boolean).join(" - ")||"Cuenta seleccionada":"Todas"}`,ht=C.softwareName,Wt=C.userName,Ht=C.generatedAt,Xt=et.map(Ct=>({cuenta:Ct.cuenta||"",tercero:Ct.tercero||"",fecha:Ct.fecha||"",cruce:Ct.cruce||"",detalle_docto:Ct.detalle||"",comprobante:Ct.comprobante||"",saldo_anterior:Ct.kind==="detail"||Ct.kind==="subtotal-secondary"||Ct.kind==="subtotal-primary"||Ct.kind==="grand-total"?Number(Ct.saldo_anterior||0):"",debito:Ct.kind==="detail"||Ct.kind==="subtotal-secondary"||Ct.kind==="subtotal-primary"||Ct.kind==="grand-total"?Number(Ct.debito||0):"",credito:Ct.kind==="detail"||Ct.kind==="subtotal-secondary"||Ct.kind==="subtotal-primary"||Ct.kind==="grand-total"?Number(Ct.credito||0):"",nuevo_saldo:Ct.kind==="detail"||Ct.kind==="subtotal-secondary"||Ct.kind==="subtotal-primary"||Ct.kind==="grand-total"?Number(Ct.saldo_actual||0):"",isBold:Ct.kind!=="detail"}));exportToExcel(Xt,[{key:"cuenta",label:"CUENTA"},{key:"tercero",label:"TERCERO"},{key:"fecha",label:"FECHA"},{key:"cruce",label:"CRUCE"},{key:"detalle_docto",label:"DETALLE DOCTO."},{key:"comprobante",label:"COMPROBANTE"},{key:"saldo_anterior",label:"SALDO ANTERIOR"},{key:"debito",label:"DEBITO"},{key:"credito",label:"CREDITO"},{key:"nuevo_saldo",label:"NUEVO SALDO"}],Pt,{title:"LIBRO AUXILIAR",companyName:Y,companyNit:Q,companyAddress:K,subtitles:[`Tipo: ${st}`,tt,wt,`Software: ${ht} | Usuario: ${Wt} | Fecha de generación: ${Ht}`]})}catch(C){showToast(`Error al exportar a Excel: ${C.message}`,"error")}}),(L=$("#btn-pdf-aux"))==null||L.addEventListener("click",async()=>{var z,W,q,C;try{const Y=(z=window.jspdf)==null?void 0:z.jsPDF;if(typeof Y!="function"){showToast("No se pudo inicializar el generador PDF.","error");return}const Q=await Kt(),K=new Y({orientation:"portrait",unit:"pt",format:"letter"}),st=K.internal.pageSize.getWidth(),tt=Q.generatedAt,at=24,it=st-24,xt=Q.companyName,dt=`NIT: ${Q.companyNit}`,St=Q.companyAddress,Pt=r==="cuenta-sin-tercero"?"Por Cuenta (Sin Terceros)":`${j} -> ${O}`,At=`Desde: ${d||"Inicio"}  Hasta: ${T||"Hoy"}`,wt=c?_.find(gt=>gt.id===c):null,ht=v?w.find(gt=>gt.id===v):null,Wt=document.getElementById("aux-property-id"),Ht=e?(W=Wt==null?void 0:Wt.selectedOptions)==null?void 0:W[0]:null,Xt=e?{code:((q=Ht==null?void 0:Ht.dataset)==null?void 0:q.code)||"",name:((C=Ht==null?void 0:Ht.dataset)==null?void 0:C.name)||(Ht==null?void 0:Ht.textContent)||""}:null,Ct=xo("libro_auxiliar",{account:wt,third:ht,property:Xt}),be=`Cuentas consultadas: ${wt?[wt.code,wt.name].map(gt=>String(gt||"").trim()).filter(Boolean).join(" - ")||"Cuenta seleccionada":"Todas"}`,ye=Q.softwareName,ve=Q.userName;K.setFont("helvetica","bold"),K.setFontSize(10),K.setTextColor(13,33,55),K.text(xt,at,20),K.setFont("helvetica","normal"),K.setFontSize(8),K.setTextColor(100,100,100),K.text(dt,at,30),K.text(St,at,40),K.setFont("helvetica","bold"),K.setFontSize(11),K.setTextColor(13,33,55),K.text("LIBRO AUXILIAR",st/2,20,{align:"center"}),K.setFont("helvetica","normal"),K.setFontSize(8),K.setTextColor(80,80,80),K.text(`Tipo: ${Pt}`,st/2,30,{align:"center"}),K.text(At,st/2,40,{align:"center"}),K.text(be,st/2,50,{align:"center"}),K.setFont("helvetica","normal"),K.setFontSize(8),K.setTextColor(100,100,100),K.text(ye,it,20,{align:"right"}),K.text(`Usuario: ${ve}`,it,30,{align:"right"}),K.text(`Impreso: ${tt}`,it,40,{align:"right"}),K.setDrawColor(180,180,180),K.setLineWidth(.5),K.line(at,58,it,58);const rt=gt=>Number(gt||0).toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2}),bt=gt=>{const ct=Number(gt||0),yt=rt(Math.abs(ct));return ct<0?`-${yt}`:yt},It=et.map(gt=>{const ct=[];return gt.kind==="primary"?r==="tercero-cuenta"?ct.push("",`${gt.nit||""} ${gt.detalle||""}`,"","","","","","","",""):ct.push(gt.cuenta||"",gt.detalle||"","","","","","","","",""):gt.kind==="secondary"?r==="tercero-cuenta"?ct.push(gt.cuenta||"",gt.detalle||"","","","","","","","",""):ct.push("",`${gt.nit||""} ${gt.detalle||""}`,"","","","","","","",""):gt.kind==="subtotal-secondary"||gt.kind==="subtotal-primary"||gt.kind==="grand-total"?ct.push("","","","","",gt.detalle||"",bt(gt.saldo_anterior||0),rt(gt.debito||0),rt(gt.credito||0),bt(gt.saldo_actual||0)):ct.push(gt.cuenta||"",gt.tercero||"",gt.fecha||"",gt.cruce||"",gt.detalle||"",gt.comprobante||"",bt(gt.saldo_anterior||0),rt(gt.debito||0),rt(gt.credito||0),bt(gt.saldo_actual||0)),ct._rowKind=gt.kind,ct});K.autoTable({startY:66,head:[["CUENTA",I?"INMUEBLE / TERCERO":"TERCERO","FECHA","CRUCE","DETALLE DOCTO.","COMPROBANTE","SALDO ANTERIOR","DEBITO","CREDITO","NUEVO SALDO"]],body:It,theme:"plain",margin:{top:66,left:at,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[55,55,55],lineColor:[225,225,225],lineWidth:0,cellPadding:2.8},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",lineColor:[180,180,180],lineWidth:{top:0,right:0,bottom:.25,left:0}},columnStyles:{0:{cellWidth:38},1:{cellWidth:110},2:{cellWidth:42},3:{cellWidth:32},4:{cellWidth:54},5:{cellWidth:46},6:{cellWidth:58,halign:"right"},7:{cellWidth:56,halign:"right"},8:{cellWidth:56,halign:"right"},9:{cellWidth:58,halign:"right"}},didParseCell:gt=>{var zt;if(gt.section!=="body")return;const{cell:ct,row:yt,column:Tt}=gt,$t=(zt=It[yt.index])==null?void 0:zt._rowKind;$t==="primary"?(ct.styles.fontStyle="bold",ct.styles.textColor=[13,33,55],ct.styles.fillColor=[255,255,255],ct.styles.lineWidth=0):$t==="secondary"?(ct.styles.fontStyle="bold",ct.styles.textColor=[20,20,20],ct.styles.fillColor=[255,255,255],ct.styles.lineWidth=0):$t==="subtotal-secondary"?(ct.styles.fillColor=[245,245,245],ct.styles.fontStyle="bold",ct.styles.lineWidth={top:.15,right:0,bottom:0,left:0},ct.styles.lineColor=[208,208,208]):$t==="subtotal-primary"?(ct.styles.fillColor=[236,236,236],ct.styles.fontStyle="bold",ct.styles.lineWidth={top:.15,right:0,bottom:.15,left:0},ct.styles.lineColor=[176,176,176]):$t==="grand-total"?(ct.styles.fillColor=[226,226,226],ct.styles.fontStyle="bold",ct.styles.lineWidth={top:.2,right:0,bottom:.2,left:0},ct.styles.lineColor=[13,33,55],ct.styles.textColor=[13,33,55]):$t==="detail"&&(ct.styles.fontSize=Tt.index>=6?6.1:6.4,ct.styles.cellPadding=Tt.index>=6?2.1:2.6,ct.styles.lineWidth=0)},didDrawPage:gt=>{const ct=K.internal.pageSize.getHeight();K.setFont("helvetica","normal"),K.setFontSize(7),K.setTextColor(120,120,120),K.text("Reporte generado por GRAVY - Escala de grises",at,ct-10),K.text(`Página ${gt.pageNumber}`,it,ct-10,{align:"right"})}}),K.save(`${Ct}_${todayStr()}.pdf`)}catch(Y){showToast(`Error al generar PDF: ${Y.message}`,"error")}})}catch(_){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(_.message)}</div>`}}window.launchReportModal=Mt;window.agingBucket=Aa;window.renderAgingPortfolio=Co;window.renderPortfolioBalances=to;window.buildOpenPortfolioDocs=We;window.ensureLedgerData=Ue;window.ensureThirdParties=Le;window.generateAuxiliaryRows=Fo;window.drawPdfHeader=re;window.renderTrialBalance=Eo;window.getSettingFirst=ft;window.monthRangeToDates=So;window.diffDays=Sa;window.getReportViewHost=qt;window.reportCard=Rt;window.openAuxTxDetailInReport=La;window.fmtSignedAmount=De;window.renderFinancialPosition=No;window.fmtPolarityAmount=ue;window.fmtSignedPlain=Ne;window.diffDaysSigned=Ta;window.renderJournalBook=Ao;window.closeAuxTxDetailPanel=eo;window.renderIncomeStatement=To;window.ensureAccountsSaldos=me;window.getByClass=ya;window.fmtPdfSignedNum=pt;window.renderAuxiliaryBook=Do;window.getPdfHeaderContext=Kt;window.addDays=Na;window.fmtPdfNum=Z;window.getPdfCtorOrWarn=ne;window.REPORT_STATE=_t;window.renderReportes=ua;window.drawPdfFooter=Zt;window.signatureBlock=$e;function go(t,r=[]){return{type:t,tag:"retenciones",title:"CERTIFICADO DE RETENCIONES",subtitle:"Retenciones en la fuente a título de Renta, IVA e ICA practicadas a proveedores",statutoryNote:"Certificado expedido en cumplimiento del Art. 381 del Estatuto Tributario, normatividad tributaria aplicable y el D.R. 836/91 (Art. 1.6.1.12.12 del DUR 1625 de 2016).",badgeColor:"#4F46E5",categoryLabel:"Certificado de Retenciones"}}async function ao(){var N,D;const t=qt();if(!t)return;const[r,c]=await Promise.all([API.getTerceros({}),API.getSetting("company_city").catch(()=>"Bogotá")]),v=String(c||"Bogotá").trim();r.sort((F,g)=>F.name.localeCompare(g.name)),t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137"><i class="fas fa-file-contract mr-2 text-indigo-600"></i>Certificados de Retención</h4>
      <div class="grid grid-cols-1 md:grid-cols-6 gap-3">
        <div class="form-group md:col-span-2">
          <label class="form-label">Tercero (Proveedor / Beneficiario)</label>
          <div class="relative">
            <input type="text" id="ret-third-search" class="form-input w-full text-xs" placeholder="— Seleccione Tercero (Escribe para buscar...) —" autocomplete="off" />
            <input type="hidden" id="ret-third" value="" />
            <div id="ret-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:250px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:90"></div>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Año Gravable</label>
          <input id="ret-year" type="number" class="form-input" value="${new Date().getFullYear()-1}">
        </div>
        <div class="form-group">
          <label class="form-label">Tipo Retención</label>
          <select id="ret-type" class="form-input font-medium">
            <option value="todos">Todos (Consolidado)</option>
            <option value="rente">Retención en la Fuente (Renta)</option>
            <option value="iva">Retención en la Fuente (IVA)</option>
            <option value="ica">Retención en la Fuente (ICA)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Ciudad Exp.</label>
          <input id="ret-city" class="form-input" value="${a(v)}">
        </div>
        <div class="form-group">
          <label class="form-label">Fecha Exp.</label>
          <input id="ret-date" type="date" class="form-input" value="${todayStr()}">
        </div>
      </div>
      
      <div class="flex gap-3 mt-3">
        <button class="btn btn-primary" id="btn-gen-ret-cert"><i class="fas fa-filter mr-1.5"></i> Generar Vista Previa</button>
        <button class="btn btn-outline" id="btn-pdf-ret-cert" disabled><i class="fas fa-file-pdf mr-1.5 text-red-500"></i> Generar Certificado PDF</button>
      </div>
    </div>
    <div id="ret-cert-results" class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-file-invoice mr-2"></i>Selecciona filtros y pulsa Generar Vista Previa.
    </div>
  `,je(document.getElementById("ret-third-search"),document.getElementById("ret-third"),document.getElementById("ret-third-results"),r);let d=null;const T=async()=>{var L,_,w,E,m,n,s;const F=$("#ret-cert-results");if(!F)return;const g=getSelectVal("ret-third"),l=getInputVal("ret-year"),f=getSelectVal("ret-type"),y=getInputVal("ret-city")||"Bogotá",o=getInputVal("ret-date")||todayStr();if(!g)return showToast("Seleccione un tercero.","warning");if(!l)return showToast("Ingrese el año gravable.","warning");F.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando movimientos contables...</div>';try{const e=pb.escapeFilterValue(g),[i,p,u,R]=await Promise.all([pb.listAll("tx_lines",{filter:`third_party_id="${e}" && tx_id.status="active"`,expand:"account_id,tx_id"}),API.getSetting("purchase_config_v1").catch(()=>null),API.getSetting("sales_settings_v2").catch(()=>null),API.getAccounts(!0).catch(()=>[])]),I=p?JSON.parse(p):null,b=u?JSON.parse(u):null,G=new Map;for(const O of R)O.code&&G.set(O.code,O);const B=((L=I==null?void 0:I.accounting)==null?void 0:L.withholding_rules)||[],x=((_=b==null?void 0:b.accounting)==null?void 0:_.withholding_rules)||[],k=(O,M,V,J)=>{const ot=Number(V||0);if(ot>0)return ot;const et=B.find(X=>X.account_code===O);if(et&&Number(et.rate||0)>0)return Number(et.rate);const ut=x.find(X=>X.account_code===O);if(ut&&Number(ut.rate||0)>0)return Number(ut.rate);if(M){if(O.startsWith("2365")&&Number(M.ret_rate_reterenta||0)>0)return Number(M.ret_rate_reterenta);if(O.startsWith("2367")&&Number(M.ret_rate_reteiva||0)>0)return Number(M.ret_rate_reteiva);if(O.startsWith("2368")&&Number(M.ret_rate_reteica||0)>0){const X=Number(M.ret_rate_reteica);return X>2?X/10:X}}if(J){const X=J.match(/(\d+(?:[.,]\d+)?)\s*%/);if(X){const z=parseFloat(X[1].replace(",","."));if(!isNaN(z)&&z>0)return z}const nt=J.match(/(\d+(?:[.,]\d+)?)\s*(?:\/|por\s+|x\s*)1000/i);if(nt){const z=parseFloat(nt[1].replace(",","."));if(!isNaN(z)&&z>0)return z/10}if(O.startsWith("2368")){const z=J.match(/tarifa\s+(\d+(?:[.,]\d+)?)/i);if(z){const W=parseFloat(z[1].replace(",","."));if(!isNaN(W)&&W>0)return W>2?W/10:W}}}return O.startsWith("2365")?3.5:O.startsWith("2367")?15:O.startsWith("2368")?.414:0},H=i.filter(O=>{var M,V;return((V=(M=O.expand)==null?void 0:M.tx_id)==null?void 0:V.date)&&O.expand.tx_id.date.startsWith(l)}),A=new Map;for(const O of H){const M=((E=(w=O.expand)==null?void 0:w.account_id)==null?void 0:E.code)||"",V=((n=(m=O.expand)==null?void 0:m.account_id)==null?void 0:n.name)||"";let J="";if(M.startsWith("2365"))J="rente";else if(M.startsWith("2367"))J="iva";else if(M.startsWith("2368"))J="ica";else continue;if(f!=="todos"&&f!==J)continue;const ot=Number(O.credit||0)-Number(O.debit||0);if(Math.abs(ot)<.001)continue;const et=((s=O.expand)==null?void 0:s.account_id)||G.get(M),ut=k(M,et,O.ret_rate,V),X=Math.round(ut*1e3)/1e3;let nt=Number(O.ret_base||0);(nt<=.01||X>0&&Math.abs(nt-Math.abs(ot))<.05&&Math.abs(X-100)>.01)&&(nt=X>0?Math.abs(ot)/(X/100):Math.abs(ot)),ot<0&&(nt=-Math.abs(nt));const z=M.length>=6?M.slice(0,6):M,W=`${z}|${X}`;if(!A.has(W)){const C=V.replace(/por DEVOLUCION /i,"").trim();A.set(W,{conceptCode:z,accountCode:M,accountName:C,type:J,rate:X,base:0,amount:0})}const q=A.get(W);q.base+=nt,q.amount+=ot,q.accountName.toLowerCase().includes("devolucion")&&!V.toLowerCase().includes("devolucion")&&(q.accountName=V,q.accountCode=M)}const S=[...A.values()].filter(O=>O.amount>.01).map(O=>({...O,base:Math.round(O.base*100)/100,amount:Math.round(O.amount*100)/100})).sort((O,M)=>O.accountCode.localeCompare(M.accountCode));if(S.length===0){F.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-info-circle mr-2"></i>No se encontraron retenciones aplicadas a este tercero en el año seleccionado (o fueron anuladas/devueltas en su totalidad).</div>',d=null;const O=document.getElementById("btn-pdf-ret-cert");O&&(O.disabled=!0);return}const U=Math.round(S.reduce((O,M)=>O+M.base,0)*100)/100,P=Math.round(S.reduce((O,M)=>O+M.amount,0)*100)/100,h=go(f,S);F.innerHTML=`
        <div class="p-4 border-b flex flex-wrap items-center justify-between gap-3 bg-gray-50 rounded-xl mb-4">
          <div>
            <div class="flex items-center gap-2">
              <span class="inline-block w-2.5 h-2.5 rounded-full" style="background:${h.badgeColor}"></span>
              <h5 class="text-sm font-bold text-gray-800">${a(h.title)}</h5>
            </div>
            <p class="text-xs text-gray-500 mt-0.5">${a(h.subtitle)}</p>
          </div>
          <div class="text-right">
            <p class="text-xs text-gray-500">Año Gravable: <strong class="text-gray-800 text-sm">${a(l)}</strong></p>
            <p class="text-xs text-gray-600">Base: <strong class="text-gray-800">${fmt(U)}</strong> · Retenido: <strong class="text-orange-600">${fmt(P)}</strong></p>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table">
            <thead>
              <tr>
                <th>Concepto / Cuenta Contable</th>
                <th class="text-center">Tarifa</th>
                <th class="text-right">Base Gravable</th>
                <th class="text-right">Valor Retenido</th>
              </tr>
            </thead>
            <tbody>
              ${S.map(O=>`
                <tr>
                  <td><span class="font-bold text-gray-700">${a(O.accountCode)}</span> - ${a(O.accountName)}</td>
                  <td class="text-center font-medium">${O.rate>0?`${O.rate}%`:"—"}</td>
                  <td class="text-right font-semibold">${fmt(O.base)}</td>
                  <td class="text-right font-semibold text-orange-600">${fmt(O.amount)}</td>
                </tr>
              `).join("")}
            </tbody>
            <tfoot>
              <tr class="font-bold bg-gray-50">
                <td colspan="2">TOTAL RETENCIONES</td>
                <td class="text-right text-gray-800">${fmt(U)}</td>
                <td class="text-right text-orange-600">${fmt(P)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      `,d={third:r.find(O=>O.id===g),year:l,type:f,meta:h,city:y,expDate:o,items:S,totalBase:U,totalAmount:P};const j=document.getElementById("btn-pdf-ret-cert");j&&(j.disabled=!1)}catch(e){F.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(e.message)}</div>`,d=null;const i=document.getElementById("btn-pdf-ret-cert");i&&(i.disabled=!0)}};(N=$("#btn-gen-ret-cert"))==null||N.addEventListener("click",T),(D=$("#btn-pdf-ret-cert"))==null||D.addEventListener("click",async()=>{if(d)try{const F=ne();if(!F)return;const g=await Kt(),l=new F({orientation:"portrait",unit:"pt",format:"letter"}),f=36,y=l.internal.pageSize.getWidth()-36,o=y-f,L=l.internal.pageSize.getWidth()/2,_=d.meta||go(d.type,d.items);l.setFont("helvetica","bold"),l.setFontSize(13),l.setTextColor(13,33,55),l.text(g.companyName.toUpperCase(),L,46,{align:"center"}),l.setFont("helvetica","normal"),l.setFontSize(9),l.setTextColor(70,70,70);const w=g.companyDv?`${g.companyNit}-${g.companyDv}`:g.companyNit;l.text(`NIT: ${w}`,L,59,{align:"center"}),g.companyAddress&&l.text(g.companyAddress,L,71,{align:"center"}),l.setFont("helvetica","bold"),l.setFontSize(12),l.setTextColor(24,43,73),l.text("CERTIFICADO DE RETENCIONES",L,96,{align:"center"}),l.setFont("helvetica","normal"),l.setFontSize(8.5),l.setTextColor(100,116,139),l.text(_.subtitle,L,108,{align:"center"}),l.setFont("helvetica","bold"),l.setFontSize(9.5),l.setTextColor(13,33,55),l.text(`AÑO GRAVABLE: ${d.year}`,L,123,{align:"center"}),l.setDrawColor(200,200,200),l.setLineWidth(.75),l.line(f,133,y,133);const E=d.third,m=E.dv?`${E.doc_number}-${E.dv}`:E.doc_number,n=140,s=12,e=o-s*2,i=n+26;l.setFont("helvetica","normal"),l.setFontSize(8);const u=l.splitTextToSize(String(E.name||""),310),R=Math.max(12,u.length*10),I=i+R+2,b=`Dirección: ${E.address||"No registrada"}   —   Ciudad: ${E.city||"No registrada"}`,G=l.splitTextToSize(b,e),B=(G.length-1)*10,x=Math.max(54,I-n+B+10);l.setFillColor(248,250,252),l.roundedRect(f,n,o,x,4,4,"F"),l.setDrawColor(226,232,240),l.setLineWidth(.75),l.roundedRect(f,n,o,x,4,4,"S"),l.setFont("helvetica","bold"),l.setFontSize(8.5),l.setTextColor(13,33,55),l.text("DATOS DEL RETENIDO (BENEFICIARIO DEL PAGO):",f+s,n+14),l.setFont("helvetica","bold"),l.setFontSize(8),l.setTextColor(75,85,99),l.text("Nombre / Razón Social: ",f+s,i);const k=l.getTextWidth("Nombre / Razón Social: ");l.setFont("helvetica","normal"),l.setTextColor(17,24,39),l.text(u,f+s+k,i);const H=f+s+340;l.setFont("helvetica","bold"),l.setTextColor(75,85,99),l.text("NIT / Cédula: ",H,i);const A=l.getTextWidth("NIT / Cédula: ");l.setFont("helvetica","normal"),l.setTextColor(17,24,39),l.text(String(m||""),H+A,i),l.setFont("helvetica","normal"),l.setFontSize(8),l.setTextColor(55,65,81),l.text(G,f+s,I);const S=n+x+12,U=d.items.map(O=>[`${O.accountCode} - ${O.accountName}`,O.rate>0?`${O.rate}%`:"—",Z(O.base),Z(O.amount)]);U.push(["TOTALES","",Z(d.totalBase),Z(d.totalAmount)]),l.autoTable({startY:S,head:[["Concepto de Retención","Tarifa","Base Gravable","Valor Retenido"]],body:U,theme:"plain",margin:{top:40,left:f,right:36,bottom:40},styles:{font:"helvetica",fontSize:8,textColor:[55,55,55],cellPadding:4,lineWidth:.1,lineColor:[220,220,220]},headStyles:{fillColor:[241,245,249],textColor:[13,33,55],fontStyle:"bold",fontSize:8},columnStyles:{0:{cellWidth:260},1:{cellWidth:50,halign:"center"},2:{cellWidth:115,halign:"right"},3:{cellWidth:115,halign:"right"}},didParseCell:O=>{if(O.section!=="body")return;O.row.index===U.length-1&&(O.cell.styles.fontStyle="bold",O.cell.styles.fillColor=[245,247,250],O.cell.styles.textColor=[13,33,55])}});const P=l.previousAutoTable.finalY+22;l.setFontSize(8),l.setFont("helvetica","normal"),l.setTextColor(55,55,55),l.text(`Ciudad donde se practicó la retención: ${d.city}`,f,P),l.text(`Fecha de Expedición: ${d.expDate}`,f,P+11),l.setFontSize(7.5),l.setTextColor(100,116,139),l.text(`${_.statutoryNote} Este documento no requiere firma autógrafa para su validez conforme al Art. 10 del D.R. 836/91 (Art. 1.6.1.12.12 del DUR 1625/2016).`,f,P+26,{maxWidth:o}),l.setDrawColor(180,180,180),l.setLineWidth(.5),l.line(f,P+70,f+190,P+70),l.setFontSize(8),l.setFont("helvetica","bold"),l.setTextColor(13,33,55),l.text("Firma Agente Retenedor / Pagador",f,P+81),l.setFont("helvetica","normal"),l.setFontSize(7.5),l.setTextColor(70,70,70),l.text(`${g.companyName}`,f,P+92),l.text(`NIT: ${w}`,f,P+102);const h=_.tag||"retencion",j=String(E.doc_number||"tercero").replace(/[^a-zA-Z0-9]/g,"");l.save(`certificado_${h}_${j}_${d.year}.pdf`),showToast("Certificado generado en PDF exitosamente.","success")}catch(F){showToast(`Error al generar PDF: ${F.message}`,"error")}})}async function so(){var o,L,_,w,E,m,n,s,e,i;const t=qt();if(!t)return;const r=!!((o=window.ENABLED_MODULES)!=null&&o.has("copropiedades")||(L=window.ENABLED_MODULES)!=null&&L.has("full")),[c,v]=await Promise.all([API.getTerceros({}),API.getSetting("company_city").catch(()=>"Bogotá")]),d=String(v||"Bogotá").trim();c.sort((p,u)=>p.name.localeCompare(u.name));let T=[];if(r)try{T=await pb.send("/api/collections/ph_properties/records?sort=code&perPage=500",{method:"GET"}).then(p=>p.items||[])}catch{T=[]}const N=T.map(p=>`<option value="${a(p.id)}">[${a(p.code)}] ${a(p.name)}${p.tower?" — Torre "+a(p.tower):""}${p.apartment?" Apto "+a(p.apartment):""}</option>`).join("");t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">Certificado de Paz y Salvo de Cartera</h4>

      ${r?`
      <!-- Selector de modo -->
      <div class="flex gap-2 mb-4 p-1 rounded-xl" style="background:#F1F5F9;width:fit-content">
        <button id="paz-mode-tercero" class="px-4 py-1.5 rounded-lg text-xs font-bold transition-all" style="background:#fff;color:#7C3AED;box-shadow:0 1px 4px rgba(0,0,0,.08)">
          <i class="fas fa-user mr-1"></i>General (por Tercero)
        </button>
        <button id="paz-mode-unidad" class="px-4 py-1.5 rounded-lg text-xs font-bold transition-all" style="background:transparent;color:#6B7280">
          <i class="fas fa-building mr-1"></i>Notarial por Unidad PH
        </button>
      </div>`:""}

      <!-- Panel: Por Tercero -->
      <div id="paz-panel-tercero">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div class="form-group md:col-span-2">
            <label class="form-label">Tercero (Cliente / Copropietario)</label>
            <div class="relative">
              <input type="text" id="paz-third-search" class="form-input w-full text-xs" placeholder="— Seleccione Tercero (Escribe para buscar...) —" autocomplete="off" />
              <input type="hidden" id="paz-third" value="" />
              <div id="paz-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:250px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:90"></div>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Fecha de Corte</label>
            <input id="paz-cutoff" type="date" class="form-input" value="${todayStr()}">
          </div>
          <div class="form-group">
            <label class="form-label">Ciudad Exp.</label>
            <input id="paz-city" class="form-input" value="${a(d)}">
          </div>
        </div>
      </div>

      ${r?`
      <!-- Panel: Por Unidad PH -->
      <div id="paz-panel-unidad" style="display:none">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div class="form-group md:col-span-2">
            <label class="form-label">Unidad Habitacional <span class="text-red-500">*</span></label>
            <select id="paz-property-id" class="form-input">
              <option value="">— Seleccionar Unidad —</option>
              ${N}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Fecha de Corte</label>
            <input id="paz-cutoff-ph" type="date" class="form-input" value="${todayStr()}">
          </div>
          <div class="form-group">
            <label class="form-label">Ciudad Exp.</label>
            <input id="paz-city-ph" class="form-input" value="${a(d)}">
          </div>
        </div>
        <div id="paz-property-info" class="hidden mb-3 p-3 rounded-xl text-xs" style="background:#F5F3FF;border:1px solid #DDD6FE;color:#7C3AED"></div>
      </div>`:""}

      <div class="form-group">
        <label class="form-label">Observaciones / Concepto (para incluir en el documento)</label>
        <input id="paz-concept" class="form-input" placeholder="Ej: Para trámites notariales, venta de inmueble, etc.">
      </div>

      <div class="flex gap-3">
        <button class="btn btn-primary" id="btn-gen-paz-salvo"><i class="fas fa-check-double"></i> Verificar y Generar</button>
        <button class="btn btn-outline" id="btn-pdf-paz-salvo" disabled><i class="fas fa-file-pdf"></i> Descargar Paz y Salvo PDF</button>
      </div>
    </div>
    <div id="paz-salvo-results" class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-check mr-2"></i>Selecciona filtros y pulsa Verificar y Generar.
    </div>
  `;let D="tercero";if(r){const p=$("#paz-mode-tercero"),u=$("#paz-mode-unidad"),R=document.getElementById("paz-panel-tercero"),I=document.getElementById("paz-panel-unidad"),b=B=>{D=B;const x=B==="tercero";p.style.background=x?"#fff":"transparent",p.style.color=x?"#7C3AED":"#6B7280",p.style.boxShadow=x?"0 1px 4px rgba(0,0,0,.08)":"none",u.style.background=x?"transparent":"#fff",u.style.color=x?"#6B7280":"#7C3AED",u.style.boxShadow=x?"none":"0 1px 4px rgba(0,0,0,.08)",R&&(R.style.display=x?"":"none"),I&&(I.style.display=x?"none":"")};p==null||p.addEventListener("click",()=>b("tercero")),u==null||u.addEventListener("click",()=>b("unidad"));const G=document.getElementById("paz-property-id");G==null||G.addEventListener("change",()=>{const B=G.value,x=document.getElementById("paz-property-info");if(!x)return;if(!B){x.classList.add("hidden");return}const k=T.find(H=>H.id===B);if(!k){x.classList.add("hidden");return}x.classList.remove("hidden"),x.innerHTML=`
        <div class="flex flex-wrap gap-4">
          <span><i class="fas fa-building mr-1"></i><strong>Unidad:</strong> ${a(k.code)} — ${a(k.name)}</span>
          ${k.tower?`<span><i class="fas fa-layer-group mr-1"></i><strong>Torre:</strong> ${a(k.tower)}</span>`:""}
          ${k.apartment?`<span><i class="fas fa-door-open mr-1"></i><strong>Apto:</strong> ${a(k.apartment)}</span>`:""}
          ${k.coef_participacion?`<span><i class="fas fa-percent mr-1"></i><strong>Coef.:</strong> ${Number(k.coef_participacion).toFixed(4)}%</span>`:""}
          ${k.admin_fee?`<span><i class="fas fa-coins mr-1"></i><strong>Cuota Admin.:</strong> ${fmt(k.admin_fee)}</span>`:""}
        </div>`})}je(document.getElementById("paz-third-search"),document.getElementById("paz-third"),document.getElementById("paz-third-results"),c);let F=null;const g=()=>{F=null;const p=document.getElementById("btn-pdf-paz-salvo");p&&(p.disabled=!0);const u=document.getElementById("paz-salvo-results");u&&(u.innerHTML='<i class="fas fa-check mr-2"></i>Selecciona filtros y pulsa Verificar y Generar.')},l=async p=>{const{accounts:u}=await me(),R=u.filter(S=>String(S.code||"").startsWith("13")).map(S=>S.id).filter(Boolean);if(R.length===0)return{balance:0,byAccount:[]};const I=p.thirdId?`&thirdId=${encodeURIComponent(p.thirdId)}`:"",b=p.propertyId?`&propertyId=${encodeURIComponent(p.propertyId)}`:"",G=`/api/gravy/report-auxiliary?fromDate=1900-01-01&toDate=${encodeURIComponent(p.cutoffDate)}&accountIds=${encodeURIComponent(R.join(","))}${I}${b}${ge()}`,B=await pb.send(G,{method:"GET"}),x=new Map,k=(S,U,P)=>{const h=S||"13";x.has(h)||x.set(h,{code:h,name:U||"Cartera",balance:0}),x.get(h).balance+=P};let H=0;for(const S of(B==null?void 0:B.openingBalances)||[]){const U=Number(S.balance||0);H+=U,Math.abs(U)>.001&&k(String(S.accountCode||""),String(S.accountName||""),U)}for(const S of(B==null?void 0:B.periodLines)||[]){const U=Number(S.debito||0)-Number(S.credito||0);H+=U,Math.abs(U)>.001&&k(String(S.accountCode||""),String(S.accountName||""),U)}const A=Array.from(x.values()).filter(S=>S.balance>.01);return{balance:H,byAccount:A}};(_=document.getElementById("paz-third-search"))==null||_.addEventListener("input",g),(w=document.getElementById("paz-cutoff"))==null||w.addEventListener("change",g),(E=document.getElementById("paz-property-id"))==null||E.addEventListener("change",g),(m=document.getElementById("paz-cutoff-ph"))==null||m.addEventListener("change",g),(n=document.getElementById("paz-mode-tercero"))==null||n.addEventListener("click",g),(s=document.getElementById("paz-mode-unidad"))==null||s.addEventListener("click",g);const f=async()=>{const p=$("#paz-salvo-results");if(!p)return;const u=getSelectVal("paz-third"),R=getInputVal("paz-cutoff"),I=getInputVal("paz-city")||"Bogotá",b=getInputVal("paz-concept")||"Trámites administrativos";if(!u)return showToast("Seleccione un tercero.","warning");if(!R)return showToast("Ingrese la fecha de corte.","warning");p.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Verificando saldos en cartera y contabilidad...</div>';try{const G=r?T.filter(J=>J.owner_id===u):[],[B,x,...k]=await Promise.all([We({mode:"cxc",asOfDate:R,thirdType:"",bypassCache:!0}),l({cutoffDate:R,thirdId:u}),...G.map(J=>pb.send(`/api/gravy/report-ph-cartera?cutoffDate=${encodeURIComponent(R)}&propertyId=${encodeURIComponent(J.id)}`,{method:"GET"}).then(ot=>{var et;return{prop:J,total:Number(((et=ot==null?void 0:ot.totals)==null?void 0:et.grandTotal)||0),rows:(ot==null?void 0:ot.rows)||[]}}).catch(()=>({prop:J,total:0,rows:[]})))]),H=B.filter(J=>J.third_id===u),A=H.reduce((J,ot)=>J+Number(ot.open||0),0),S=k.reduce((J,ot)=>J+Number(ot.total||0),0),U=k.flatMap(J=>(J.rows||[]).map(ot=>{var et;return{...ot,propCode:((et=J.prop)==null?void 0:et.code)||""}})),P=c.find(J=>J.id===u);if(!P)return showToast("Tercero no encontrado.","error");if(A>.01||x.balance>.01||S>.01){const J=H.length>0?`
          <div class="text-left bg-white p-4 rounded-xl border mb-3 overflow-x-auto" style="border-color:#F87171;color:#374151">
            <p class="font-bold text-xs uppercase mb-2" style="color:#991B1B">Detalle de Cartera Pendiente (Documentos con Cruce):</p>
            <table class="w-full text-xs">
              <thead><tr class="border-b" style="border-color:#E5E7EB"><th class="text-left pb-1">Doc. Ref</th><th class="text-left pb-1">Fecha</th><th class="text-right pb-1">Días Venc.</th><th class="text-right pb-1">Saldo Abierto</th></tr></thead>
              <tbody>${H.map(X=>`<tr class="border-b" style="border-color:#F3F4F6"><td class="py-1 font-mono">${a(X.doc_ref)}</td><td class="py-1">${a(X.doc_date)}</td><td class="py-1 text-right">${fmtN(X.expired_days)}</td><td class="py-1 text-right font-semibold">${fmt(X.open)}</td></tr>`).join("")}</tbody>
              <tfoot><tr class="font-bold"><td colspan="3" class="pt-2 text-left">TOTAL CARTERA DOCS:</td><td class="pt-2 text-right" style="color:#DC2626">${fmt(A)}</td></tr></tfoot>
            </table>
          </div>`:"",ot=x.balance>.01?`
          <div class="text-left bg-white p-4 rounded-xl border mb-3 overflow-x-auto" style="border-color:#F87171;color:#374151">
            <p class="font-bold text-xs uppercase mb-2" style="color:#991B1B">Saldo Contable Vigente en Cuentas 13% (Libro Auxiliar):</p>
            <table class="w-full text-xs">
              <thead><tr class="border-b" style="border-color:#E5E7EB"><th class="text-left pb-1">Cuenta</th><th class="text-right pb-1">Saldo</th></tr></thead>
              <tbody>${x.byAccount.map(X=>`<tr class="border-b" style="border-color:#F3F4F6"><td class="py-1">${a(X.code)} — ${a(X.name)}</td><td class="py-1 text-right font-semibold">${fmt(X.balance)}</td></tr>`).join("")}</tbody>
              <tfoot><tr class="font-bold"><td class="pt-2 text-left">TOTAL CONTABLE CXC:</td><td class="pt-2 text-right" style="color:#DC2626">${fmt(x.balance)}</td></tr></tfoot>
            </table>
          </div>`:"",et=U.length>0?`
          <div class="text-left bg-white p-4 rounded-xl border mb-3 overflow-x-auto" style="border-color:#F87171;color:#374151">
            <p class="font-bold text-xs uppercase mb-2" style="color:#991B1B">Cuotas PH Pendientes en Unidades del Propietario:</p>
            <table class="w-full text-xs">
              <thead><tr class="border-b" style="border-color:#E5E7EB"><th class="text-left pb-1">Unidad</th><th class="text-left pb-1">Factura</th><th class="text-left pb-1">Período</th><th class="text-right pb-1">Saldo</th></tr></thead>
              <tbody>${U.map(X=>`<tr class="border-b" style="border-color:#F3F4F6"><td class="py-1 font-mono">${a(X.propCode)}</td><td class="py-1 font-mono">${a(X.invoice_number)}</td><td class="py-1">${a(X.period)}</td><td class="py-1 text-right font-semibold">${fmt(X.saldo)}</td></tr>`).join("")}</tbody>
              <tfoot><tr class="font-bold"><td colspan="3" class="pt-2 text-left">TOTAL PH PENDIENTE:</td><td class="pt-2 text-right" style="color:#DC2626">${fmt(S)}</td></tr></tfoot>
            </table>
          </div>`:"";p.innerHTML=`
          <div class="p-6 border rounded-2xl text-center max-w-xl mx-auto" style="border-color:#FCA5A5;background:#FEF2F2;color:#DC2626">
            <i class="fas fa-triangle-exclamation text-3xl mb-3"></i>
            <h4 class="font-bold text-base mb-2">No se puede generar el Paz y Salvo</h4>
            <p class="text-sm mb-4" style="color:#374151">El tercero <strong>${a(P.name)}</strong> presenta saldos vigentes pendientes a la fecha de corte.</p>
            ${J}
            ${ot}
            ${et}
            <p class="text-xs" style="color:#9CA3AF">El tercero debe regularizar todos sus saldos para poder expedir el paz y salvo.</p>
          </div>`,F=null;const ut=document.getElementById("btn-pdf-paz-salvo");ut&&(ut.disabled=!0);return}const j=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],O=new Date,M=`${O.getDate()} de ${j[O.getMonth()]} de ${O.getFullYear()}`;p.innerHTML=`
        <div class="p-8 border rounded-2xl max-w-2xl mx-auto bg-white shadow-sm" style="border-color:#E5E7EB;color:#374151;font-family:serif;line-height:1.8">
          <div class="text-center mb-8 font-sans">
            <h3 class="font-bold text-lg" style="color:#0D2137">PAZ Y SALVO VERIFICADO</h3>
            <span class="badge badge-green mt-2 px-3 py-1 font-semibold"><i class="fas fa-check-circle mr-1"></i>Apto para Expedición</span>
          </div>
          <p class="text-right mb-6 text-sm font-sans" style="color:#6B7280">${a(I)}, ${M}</p>
          <div class="text-center font-bold text-base mb-8">CERTIFICADO DE PAZ Y SALVO</div>
          <p class="mb-4 text-justify">La administración y representación legal de la organización/copropiedad, hace constar que el Sr(a). <strong>${a(P.name)}</strong>, identificado(a) con Nit / Cédula No. <strong>${a(P.doc_number)}</strong>, a la fecha de corte de <strong>${a(R)}</strong>, se encuentra a <strong>PAZ Y SALVO</strong> por todo concepto de obligaciones financieras y cartera con nuestra entidad.</p>
          <p class="mb-6 text-justify">Se expide el presente certificado con destino a: <strong>${a(b)}</strong>.</p>
          <div class="mt-12 pt-8 border-t flex justify-around font-sans text-xs" style="border-color:#E5E7EB">
            <div class="text-center"><div class="w-36 h-px bg-gray-400 mx-auto mb-2"></div><p class="font-bold">ADMINISTRACIÓN</p><p style="color:#6B7280">Representante Legal</p></div>
            <div class="text-center"><div class="w-36 h-px bg-gray-400 mx-auto mb-2"></div><p class="font-bold">DEPARTAMENTO CONTABLE</p><p style="color:#6B7280">Contador Público</p></div>
          </div>
        </div>`,F={third:P,cutoffDate:R,city:I,concept:b,dateText:M};const V=document.getElementById("btn-pdf-paz-salvo");V&&(V.disabled=!1)}catch(G){p.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(G.message)}</div>`,F=null;const B=document.getElementById("btn-pdf-paz-salvo");B&&(B.disabled=!0)}},y=async()=>{var B,x;const p=$("#paz-salvo-results");if(!p)return;const u=((B=document.getElementById("paz-property-id"))==null?void 0:B.value)||"",R=getInputVal("paz-cutoff-ph")||getInputVal("paz-cutoff"),I=getInputVal("paz-city-ph")||getInputVal("paz-city")||"Bogotá",b=getInputVal("paz-concept")||"Trámites notariales de compraventa del inmueble";if(!u)return showToast("Selecciona una Unidad Habitacional.","warning");if(!R)return showToast("Ingresa la fecha de corte.","warning");const G=T.find(k=>k.id===u);if(!G)return showToast("Unidad no encontrada.","error");p.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Verificando cartera y contabilidad de la unidad...</div>';try{const[k,H]=await Promise.all([pb.send(`/api/gravy/report-ph-cartera?cutoffDate=${encodeURIComponent(R)}&propertyId=${encodeURIComponent(u)}`,{method:"GET"}),l({cutoffDate:R,propertyId:u})]),A=Number(((x=k==null?void 0:k.totals)==null?void 0:x.grandTotal)||0),S=(k==null?void 0:k.rows)||[],U=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],P=new Date,h=`${P.getDate()} de ${U[P.getMonth()]} de ${P.getFullYear()}`,j=G.code||u,O=G.name||"",M=G.tower?`Torre <strong>${a(G.tower)}</strong>, `:"",V=G.apartment?`Apartamento/Local <strong>${a(G.apartment)}</strong>, `:"",J=G.coef_participacion?Number(G.coef_participacion).toFixed(4)+"%":"N/A";let ot=G.owner_name||"",et=G.owner_doc||"";if(!ot&&G.owner_id){const X=c.find(nt=>nt.id===G.owner_id);X&&(ot=X.name,et=X.doc_number)}if(A>.01||H.balance>.01){const X=S.map(q=>`
          <tr class="border-b" style="border-color:#F3F4F6">
            <td class="py-1 font-mono text-xs">${a(q.invoice_number)}</td>
            <td class="py-1 text-xs">${a(q.period)}</td>
            <td class="py-1 text-xs">${a(q.due_date)}</td>
            <td class="py-1 text-right text-xs">${fmtN(Math.max(0,q.days_overdue))}</td>
            <td class="py-1 text-right font-semibold text-xs">${fmt(q.saldo)}</td>
          </tr>`).join(""),nt=S.length>0?`
            <div class="text-left bg-white p-4 rounded-xl border mb-3 overflow-x-auto" style="border-color:#F87171;color:#374151">
              <p class="font-bold text-xs uppercase mb-2" style="color:#991B1B">Cuotas Pendientes de Administración:</p>
              <table class="w-full">
                <thead><tr class="border-b" style="border-color:#E5E7EB"><th class="text-left text-xs pb-1">N° Factura</th><th class="text-left text-xs pb-1">Período</th><th class="text-left text-xs pb-1">Vcto.</th><th class="text-right text-xs pb-1">Días</th><th class="text-right text-xs pb-1">Saldo</th></tr></thead>
                <tbody>${X}</tbody>
                <tfoot><tr class="font-bold"><td colspan="4" class="pt-2 text-sm">TOTAL PENDIENTE PH:</td><td class="pt-2 text-right text-sm" style="color:#DC2626">${fmt(A)}</td></tr></tfoot>
              </table>
            </div>`:"",z=H.balance>.01?`
            <div class="text-left bg-white p-4 rounded-xl border mb-3 overflow-x-auto" style="border-color:#F87171;color:#374151">
              <p class="font-bold text-xs uppercase mb-2" style="color:#991B1B">Saldo Contable Vigente en Cuentas 13% (Unidad):</p>
              <table class="w-full text-xs">
                <thead><tr class="border-b" style="border-color:#E5E7EB"><th class="text-left pb-1">Cuenta</th><th class="text-right pb-1">Saldo</th></tr></thead>
                <tbody>${H.byAccount.map(q=>`<tr class="border-b" style="border-color:#F3F4F6"><td class="py-1">${a(q.code)} — ${a(q.name)}</td><td class="py-1 text-right font-semibold">${fmt(q.balance)}</td></tr>`).join("")}</tbody>
                <tfoot><tr class="font-bold"><td class="pt-2 text-left">TOTAL CONTABLE UNIDAD:</td><td class="pt-2 text-right" style="color:#DC2626">${fmt(H.balance)}</td></tr></tfoot>
              </table>
            </div>`:"";p.innerHTML=`
          <div class="p-6 border rounded-2xl max-w-2xl mx-auto" style="border-color:#FCA5A5;background:#FEF2F2;color:#DC2626">
            <div class="text-center mb-4">
              <i class="fas fa-triangle-exclamation text-3xl mb-3"></i>
              <h4 class="font-bold text-base mb-1">No se puede expedir el Paz y Salvo Notarial</h4>
              <p class="text-xs font-sans" style="color:#6B7280">Unidad: <strong style="color:#0D2137">[${a(j)}] ${a(O)}</strong></p>
            </div>
            ${nt}
            ${z}
            <p class="text-xs text-center" style="color:#9CA3AF">La unidad debe estar a paz y salvo en cuotas ordinarias y extraordinarias para expedir este certificado (Ley 675 de 2001).</p>
          </div>`,F=null;const W=document.getElementById("btn-pdf-paz-salvo");W&&(W.disabled=!0);return}p.innerHTML=`
        <div class="p-8 border rounded-2xl max-w-2xl mx-auto bg-white shadow-sm" style="border-color:#E5E7EB;color:#374151;font-family:serif;line-height:1.85">
          <!-- Encabezado -->
          <div class="text-center mb-6 font-sans">
            <h3 class="font-bold text-lg" style="color:#0D2137">PAZ Y SALVO NOTARIAL — PROPIEDAD HORIZONTAL</h3>
            <p class="text-xs mt-1" style="color:#6B7280">Conforme a la Ley 675 de 2001 — Régimen de Propiedad Horizontal</p>
            <span class="mt-2 inline-block px-3 py-1 rounded-full text-xs font-bold" style="background:#ECFDF5;color:#059669;border:1px solid #6EE7B7">
              <i class="fas fa-check-circle mr-1"></i>Unidad a Paz y Salvo
            </span>
          </div>

          <!-- Datos del inmueble -->
          <div class="mb-5 p-3 rounded-xl font-sans text-xs" style="background:#F8FAFC;border:1px solid #E2E8F0">
            <div class="grid grid-cols-2 gap-2">
              <div><span style="color:#6B7280">Código / Nomenclatura:</span> <strong>${a(j)}</strong></div>
              <div><span style="color:#6B7280">Nombre Unidad:</span> <strong>${a(O)}</strong></div>
              ${G.tower?`<div><span style="color:#6B7280">Torre / Bloque:</span> <strong>${a(G.tower)}</strong></div>`:""}
              ${G.apartment?`<div><span style="color:#6B7280">Apto / Local:</span> <strong>${a(G.apartment)}</strong></div>`:""}
              <div><span style="color:#6B7280">Coef. Participación:</span> <strong>${J}</strong></div>
              <div><span style="color:#6B7280">Fecha de corte:</span> <strong>${a(R)}</strong></div>
              ${ot?`<div><span style="color:#6B7280">Propietario:</span> <strong>${a(ot)}</strong></div>`:""}
              ${et?`<div><span style="color:#6B7280">Identificación:</span> <strong>${a(et)}</strong></div>`:""}
            </div>
          </div>

          <p class="text-right mb-6 text-sm font-sans" style="color:#6B7280">${a(I)}, ${h}</p>

          <div class="text-center font-bold text-base mb-8 uppercase tracking-wide">Certificado de Paz y Salvo</div>

          <p class="mb-4 text-justify">
            La administración del conjunto residencial/comercial, en uso de sus facultades legales y reglamentarias, hace constar que la unidad privada identificada como ${M}${V}con nomenclatura
            <strong>${a(j)} — ${a(O)}</strong>, con coeficiente de copropiedad del <strong>${J}</strong>,
            se encuentra a <strong>PAZ Y SALVO</strong> por concepto de cuotas de administración ordinarias y extraordinarias,
            intereses de mora, sanciones y demás obligaciones con la copropiedad, a la fecha de corte del <strong>${a(R)}</strong>.
          </p>

          <p class="mb-4 text-justify">
            ${ot?`El propietario registrado, <strong>${a(ot)}</strong>${et?", identificado con documento No. <strong>"+a(et)+"</strong>":""}, no registra deudas pendientes ante la administración de la copropiedad a la fecha indicada.`:"La unidad no registra deudas pendientes ante la administración de la copropiedad a la fecha indicada."}
          </p>

          <p class="mb-6 text-justify">
            El presente certificado se expide para: <strong>${a(b)}</strong>.
          </p>

          <div class="mt-12 pt-8 border-t flex flex-wrap justify-around gap-8 font-sans text-xs" style="border-color:#E5E7EB">
            <div class="text-center">
              <div class="w-40 h-px bg-gray-400 mx-auto mb-2"></div>
              <p class="font-bold">ADMINISTRADOR(A)</p>
              <p style="color:#6B7280">Representante Legal</p>
            </div>
            <div class="text-center">
              <div class="w-40 h-px bg-gray-400 mx-auto mb-2"></div>
              <p class="font-bold">CONTADOR PÚBLICO</p>
              <p style="color:#6B7280">T.P. —</p>
            </div>
          </div>

          <p class="mt-6 text-center text-xs font-sans" style="color:#9CA3AF">
            Este certificado es válido únicamente con los sellos y firmas de los representantes autorizados de la copropiedad.
          </p>
        </div>`,F={isPh:!0,prop:G,ownerName:ot,ownerDoc:et,propCode:j,propName:O,propCoef:J,propTower:M,propApto:V,cutoffDate:R,city:I,concept:b,dateText:h};const ut=document.getElementById("btn-pdf-paz-salvo");ut&&(ut.disabled=!1)}catch(k){p.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(k.message)}</div>`,F=null;const H=document.getElementById("btn-pdf-paz-salvo");H&&(H.disabled=!0)}};(e=$("#btn-gen-paz-salvo"))==null||e.addEventListener("click",()=>{D==="unidad"?y():f()}),(i=$("#btn-pdf-paz-salvo"))==null||i.addEventListener("click",async()=>{var p,u,R,I;if(F)try{const b=ne();if(!b)return;const G=await Kt(),B=new b({orientation:"portrait",unit:"pt",format:"letter"}),x=54,k=B.internal.pageSize.getWidth()-54,H=k-x;B.setFont("helvetica","bold"),B.setFontSize(14),B.setTextColor(13,33,55),B.text(G.companyName.toUpperCase(),B.internal.pageSize.getWidth()/2,70,{align:"center"}),B.setFontSize(10),B.text(`NIT: ${G.companyNit}`,B.internal.pageSize.getWidth()/2,85,{align:"center"}),B.setFont("helvetica","normal"),B.setTextColor(100,100,100),B.text(G.companyAddress,B.internal.pageSize.getWidth()/2,98,{align:"center"}),B.setDrawColor(200,200,200),B.line(x,115,k,115),B.setTextColor(55,55,55),B.setFontSize(10),B.text(`${F.city}, ${F.dateText}`,k,140,{align:"right"}),B.setFont("helvetica","bold"),B.setFontSize(13),B.setTextColor(13,33,55);const A=!!F.isPh;B.text(A?"CERTIFICADO DE PAZ Y SALVO NOTARIAL (LEY 675)":"CERTIFICADO DE PAZ Y SALVO",B.internal.pageSize.getWidth()/2,190,{align:"center"}),B.setFont("helvetica","normal"),B.setFontSize(10.5),B.setTextColor(55,55,55);let S="",U="";if(A){const ot=(p=F.prop)!=null&&p.tower?`Torre ${F.prop.tower}, `:"",et=(u=F.prop)!=null&&u.apartment?`Apartamento/Local ${F.prop.apartment}, `:"";S=`La administración de la copropiedad, en uso de sus facultades legales y reglamentarias (Ley 675 de 2001), certifica que la unidad privada identificada como ${ot}${et}con nomenclatura ${F.propCode} - ${F.propName}, coeficiente de copropiedad del ${F.propCoef}, se encuentra a PAZ Y SALVO por concepto de cuotas de administración ordinarias y extraordinarias, intereses de mora y demás obligaciones a la fecha de corte del ${F.cutoffDate}.`,F.ownerName&&(U=`Propietario registrado: ${F.ownerName}${F.ownerDoc?` (Doc. ${F.ownerDoc})`:""}.`)}else S=`La administración y representación legal de la entidad, de conformidad con los registros contables vigentes en el sistema, certifica que el Sr(a). ${F.third.name}, identificado(a) con Nit / Cédula No. ${F.third.doc_number}, a la fecha de corte de ${F.cutoffDate}, se encuentra a PAZ Y SALVO por todo concepto de obligaciones financieras y cartera.`;const P=B.splitTextToSize(S,H);B.text(P,x,230);let h=230+P.length*14+14;if(U){const ot=B.splitTextToSize(U,H);B.text(ot,x,h),h+=ot.length*14+10}const j=`El presente certificado se expide a solicitud del interesado con destino a: ${F.concept}.`,O=B.splitTextToSize(j,H);B.text(O,x,h),h+=O.length*14+12;const M=`Para constancia de lo anterior, se firma el presente documento en la ciudad de ${F.city}.`;B.text(M,x,h);const V=Math.max(480,h+90);B.line(x,V,x+160,V),B.setFont("helvetica","bold"),B.setFontSize(9.5),B.text("ADMINISTRACIÓN",x,V+15),B.setFont("helvetica","normal"),B.setFontSize(8.5),B.text("Representante Legal / Gerente",x,V+27),B.line(k-160,V,k,V),B.setFont("helvetica","bold"),B.setFontSize(9.5),B.text("DEPARTAMENTO CONTABLE",k,V+15,{align:"right"}),B.setFont("helvetica","normal"),B.setFontSize(8.5),B.text("Contador Público",k,V+27,{align:"right"}),B.setFontSize(7.5),B.setTextColor(120,120,120),B.text(`Documento emitido electrónicamente por ${G.softwareName}`,x,B.internal.pageSize.getHeight()-30);const J=A?Ae("uni",F.propCode||"",F.propName||"")||"unidad":Ae("ter",((R=F.third)==null?void 0:R.doc_number)||"",((I=F.third)==null?void 0:I.name)||"")||"tercero";B.save(`paz_y_salvo_${J}_${F.cutoffDate}.pdf`),showToast("Paz y salvo descargado.","success")}catch(b){showToast(`Error al generar PDF: ${b.message}`,"error")}})}window.renderWithholdingCertificates=ao;window.renderPazYSalvoCertificate=so;async function Io(){var l,f,y,o,L,_,w;const t=qt();if(!t)return;const r=await API.getTerceros({});r.sort((E,m)=>(E.name||"").localeCompare(m.name||""));const v=`${new Date().getFullYear()}-01-01`,d=todayStr();t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 class="font-bold text-base" style="color:#0D2137">Historial de Pagos y Cartera por Cliente</h4>
          <p class="text-xs text-gray-500 mt-0.5">Auditoría integral por factura: valor original, retenciones tributarias, abonos aplicados y saldos pendientes.</p>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-sm btn-outline text-xs" id="btn-pdf-hist" disabled><i class="fas fa-file-pdf text-red-500 mr-1.5"></i> PDF</button>
          <button class="btn btn-sm btn-outline text-xs" id="btn-exp-hist" disabled><i class="fas fa-file-excel text-emerald-600 mr-1.5"></i> Excel</button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-3 mb-3">
        <div class="form-group md:col-span-5">
          <label class="form-label text-xs font-semibold text-gray-700">Cliente / Tercero</label>
          <div class="relative">
            <input type="text" id="hist-third-search" class="form-input w-full text-xs" placeholder="— Seleccione Cliente (Escribe nombre o NIT...) —" autocomplete="off" />
            <input type="hidden" id="hist-third" value="" />
            <div id="hist-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 12px 28px rgba(0,0,0,.15);z-index:90"></div>
          </div>
        </div>
        <div class="form-group md:col-span-2">
          <label class="form-label text-xs font-semibold text-gray-700">Desde</label>
          <input id="hist-start" type="date" class="form-input text-xs" value="${v}">
        </div>
        <div class="form-group md:col-span-2">
          <label class="form-label text-xs font-semibold text-gray-700">Hasta</label>
          <input id="hist-end" type="date" class="form-input text-xs" value="${d}">
        </div>
        <div class="form-group md:col-span-3">
          <label class="form-label text-xs font-semibold text-gray-700">Filtro de Estado</label>
          <select id="hist-status-filter" class="form-input text-xs">
            <option value="ALL">Todas las Facturas</option>
            <option value="PENDING">Con Saldo / En Mora</option>
            <option value="PAID">100% Pagadas / Saldadas</option>
            <option value="A_FAVOR">Con Saldo a Favor</option>
          </select>
        </div>
      </div>
      
      <div class="flex flex-wrap gap-2 justify-between items-center mt-3 pt-3 border-t" style="border-color:#F3F4F6">
        <div class="flex flex-wrap gap-1.5">
          <button class="btn btn-xs btn-outline" id="btn-preset-30">Últimos 30 días</button>
          <button class="btn btn-xs btn-outline" id="btn-preset-month">Este Mes</button>
          <button class="btn btn-xs btn-outline" id="btn-preset-year">Este Año</button>
          <button class="btn btn-xs btn-outline" id="btn-preset-all">Histórico Completo</button>
        </div>
        <div>
          <button class="btn btn-primary text-xs px-4" id="btn-gen-hist"><i class="fas fa-magnifying-glass mr-1.5"></i> Consultar Cartera</button>
        </div>
      </div>
    </div>

    <div id="hist-results" class="p-10 text-center" style="color:#9CA3AF">
      <div class="max-w-md mx-auto">
        <div class="w-12 h-12 mx-auto mb-3 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
          <i class="fas fa-folder-open text-xl"></i>
        </div>
        <h5 class="text-sm font-bold text-gray-700 mb-1">Sin consulta activa</h5>
        <p class="text-xs text-gray-500">Selecciona un cliente para auditar sus facturas emitidas, retenciones tributarias practicadas, recibos de caja aplicados y saldo pendiente.</p>
      </div>
    </div>
  `,je(document.getElementById("hist-third-search"),document.getElementById("hist-third"),document.getElementById("hist-third-results"),r);let T=null,N="",D="";const F=(E,m)=>{const n=document.getElementById("hist-start"),s=document.getElementById("hist-end");n&&(n.value=E),s&&(s.value=m),g()};(l=$("#btn-preset-30"))==null||l.addEventListener("click",()=>{const E=todayStr(),m=new Date;m.setDate(m.getDate()-30);const n=`${m.getFullYear()}-${String(m.getMonth()+1).padStart(2,"0")}-${String(m.getDate()).padStart(2,"0")}`;F(n,E)}),(f=$("#btn-preset-month"))==null||f.addEventListener("click",()=>{const E=todayStr(),m=new Date,n=`${m.getFullYear()}-${String(m.getMonth()+1).padStart(2,"0")}-01`;F(n,E)}),(y=$("#btn-preset-year"))==null||y.addEventListener("click",()=>{const E=todayStr(),n=`${new Date().getFullYear()}-01-01`;F(n,E)}),(o=$("#btn-preset-all"))==null||o.addEventListener("click",()=>{F("2020-01-01",todayStr())});const g=async()=>{const E=$("#hist-results");if(!E)return;const m=getInputVal("hist-third"),n=getInputVal("hist-start"),s=getInputVal("hist-end"),e=getInputVal("hist-status-filter")||"ALL";if(!m)return showToast("Selecciona un cliente para consultar su historial de pagos.","warning");E.innerHTML=`
      <div class="p-12 text-center text-gray-500">
        <i class="fas fa-spinner fa-spin text-2xl text-blue-600 mb-3"></i>
        <p class="text-xs font-semibold text-gray-600">Auditando facturas, retenciones y pagos de cartera en SQLite...</p>
      </div>
    `;try{N=n,D=s;const i=`/api/gravy/report-client-cartera-history?thirdId=${m}&fromDate=${n}&toDate=${s}&statusFilter=${e}${ge()}`,p=await pb.send(i,{method:"GET"});T=p;const u=(p==null?void 0:p.invoices)||[],R=(p==null?void 0:p.uncrossed_payments)||[],I=(p==null?void 0:p.summary)||{},b=(p==null?void 0:p.third)||{};if(!u.length&&!R.length){E.innerHTML=`
          <div class="p-12 text-center text-gray-500">
            <div class="w-12 h-12 mx-auto mb-3 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
              <i class="fas fa-circle-info text-xl"></i>
            </div>
            <h5 class="text-sm font-bold text-gray-700 mb-1">Sin movimientos de cartera</h5>
            <p class="text-xs text-gray-400">No se encontraron facturas ni abonos registrados para ${a(b.name||"este cliente")} con los filtros seleccionados.</p>
          </div>
        `,$("#btn-pdf-hist").disabled=!0,$("#btn-exp-hist").disabled=!0;return}const G=`
        <div class="grid grid-cols-2 md:grid-cols-5 gap-3 mb-5 text-left">
          <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p class="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Facturación Bruta</p>
            <h4 class="text-base font-bold text-slate-800 mt-1 font-mono">${fmt(I.total_gross||0)}</h4>
            <span class="text-[10px] text-slate-400 font-medium">${I.count_invoices||0} facturas emitidas</span>
          </div>

          <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p class="text-[11px] font-semibold text-amber-700 uppercase tracking-wider flex items-center gap-1">
              <i class="fas fa-shield-halved text-amber-500"></i> Retenciones
            </p>
            <h4 class="text-base font-bold text-amber-700 mt-1 font-mono">- ${fmt(I.total_retentions||0)}</h4>
            <span class="text-[10px] text-amber-600/80 font-medium">ReteFuente / ICA / IVA</span>
          </div>

          <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p class="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
              <i class="fas fa-circle-check text-emerald-500"></i> Pagos Aplicados
            </p>
            <h4 class="text-base font-bold text-emerald-700 mt-1 font-mono">- ${fmt(I.total_payments||0)}</h4>
            <span class="text-[10px] text-emerald-600/80 font-medium">${I.count_paid||0} facturas saldadas</span>
          </div>

          <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p class="text-[11px] font-semibold text-purple-700 uppercase tracking-wider flex items-center gap-1">
              <i class="fas fa-file-invoice text-purple-500"></i> Notas Crédito
            </p>
            <h4 class="text-base font-bold text-purple-700 mt-1 font-mono">- ${fmt(I.total_notes||0)}</h4>
            <span class="text-[10px] text-purple-600/80 font-medium">Devoluciones / Ajustes</span>
          </div>

          <div class="bg-white p-3.5 rounded-xl border ${Math.abs(I.total_pending||0)>.5?"border-rose-200 bg-rose-50/20":"border-emerald-200 bg-emerald-50/20"} shadow-sm col-span-2 md:col-span-1">
            <p class="text-[11px] font-semibold ${Math.abs(I.total_pending||0)>.5?"text-rose-700":"text-emerald-700"} uppercase tracking-wider">Saldo Pendiente</p>
            <h4 class="text-base font-bold ${Math.abs(I.total_pending||0)>.5?"text-rose-700":"text-emerald-700"} mt-1 font-mono">${fmt(I.total_pending||0)}</h4>
            <span class="text-[10px] font-medium ${Math.abs(I.total_pending||0)>.5?"text-rose-600":"text-emerald-600"}">
              ${(()=>{const j=[];return(I.count_pending||0)>0&&j.push(`${I.count_pending} pendientes`),(I.count_in_favor||0)>0&&j.push(`${I.count_in_favor} a favor (-${fmt(I.total_in_favor||0)})`),j.length?j.join(" · "):"Al día"})()}
            </span>
          </div>
        </div>
      `,B=`
        <div class="flex items-center justify-between border-b border-slate-200 mb-4 pb-1">
          <div class="flex gap-2">
            <button type="button" class="px-4 py-2 text-xs font-bold border-b-2 border-blue-600 text-blue-600 transition-colors flex items-center gap-2" id="hist-tab-btn-invoices">
              <i class="fas fa-file-lines"></i> Facturas Compactas
              <span class="px-2 py-0.5 rounded-full text-[10px] bg-blue-100 text-blue-700 font-bold">${u.length}</span>
            </button>
            <button type="button" class="px-4 py-2 text-xs font-bold border-b-2 border-transparent text-gray-500 hover:text-gray-700 transition-colors flex items-center gap-2" id="hist-tab-btn-uncrossed">
              <i class="fas fa-hand-holding-dollar"></i> Recaudos No Cruzados / Anticipos
              <span class="px-2 py-0.5 rounded-full text-[10px] ${R.length?"bg-amber-100 text-amber-800":"bg-gray-100 text-gray-500"} font-bold">${R.length}</span>
            </button>
          </div>
          <div class="text-[11px] text-gray-500 hidden sm:block">
            Cliente: <strong class="text-gray-800">${a(b.name||"")}</strong> (NIT: ${a(b.doc_number||"S/N")})
          </div>
        </div>
      `;let x="";u.length===0?x='<tr><td colspan="10" class="p-8 text-center text-gray-400 text-xs">No hay facturas que coincidan con los filtros seleccionados.</td></tr>':x=u.map((j,O)=>{let M="";j.status_cartera==="A_FAVOR"?M='<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-100 text-violet-800"><i class="fas fa-arrow-trend-down mr-1"></i>Saldo a Favor</span>':j.status_cartera==="PAGADA"?M='<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800"><i class="fas fa-check mr-1"></i>Pagada</span>':j.status_cartera==="MORA"?M=`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800"><i class="fas fa-clock mr-1"></i>Mora ${j.days_overdue}d</span>`:j.status_cartera==="PARCIAL"?M='<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800"><i class="fas fa-pie-chart mr-1"></i>Parcial</span>':M='<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">Sin Abonos</span>';const V=j.payments&&j.payments.length||0;return`
            <tr class="hover:bg-blue-50/40 transition-colors border-b border-slate-200 text-xs">
              <td class="py-2.5 px-3 font-semibold text-slate-900 whitespace-nowrap text-left">
                <span class="text-blue-700 font-bold">${a(j.invoice_number)}</span>
              </td>
              <td class="py-2.5 px-3 text-gray-600 whitespace-nowrap text-left">${a(j.invoice_date)}</td>
              <td class="py-2.5 px-3 text-gray-600 whitespace-nowrap text-left">${a(j.due_date||j.invoice_date)}</td>
              <td class="py-2.5 px-3 whitespace-nowrap text-left">${M}</td>
              <td class="py-2.5 px-3 text-right font-mono font-medium text-slate-800">${fmt(j.gross_amount)}</td>
              <td class="py-2.5 px-3 text-right font-mono ${j.total_retentions>0?"text-amber-700 font-semibold":"text-gray-400"}">
                ${j.total_retentions>0?fmt(j.total_retentions):"$0"}
              </td>
              <td class="py-2.5 px-3 text-right font-mono ${j.total_notes>0?"text-purple-700 font-semibold":"text-gray-400"}">
                ${j.total_notes>0?fmt(j.total_notes):"$0"}
              </td>
              <td class="py-2.5 px-3 text-right font-mono ${j.total_payments>0?"text-emerald-700 font-bold":"text-gray-400"}">
                ${j.total_payments>0?fmt(j.total_payments):"$0"}
              </td>
              <td class="py-2.5 px-3 text-right font-mono font-bold ${Math.abs(j.pending_balance||0)>.5?"text-rose-700":"text-emerald-700"}">
                ${(j.pending_balance||0)<-.5?`-${fmt(Math.abs(j.pending_balance))}`:fmt(j.pending_balance)}
              </td>
              <td class="py-2 px-3 text-center whitespace-nowrap">
                ${V>0?`
                  <button type="button" class="btn btn-xs btn-outline py-0.5 px-2 text-[10px] btn-view-rc-modal hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300" data-idx="${O}" title="Ver recibos aplicados">
                    <i class="fas fa-receipt mr-1 text-blue-600"></i> ${V}
                  </button>
                `:`
                  <span class="text-[10px] text-gray-300">—</span>
                `}
              </td>
            </tr>
          `}).join("");const k=`
        <div id="hist-invoices-pane" style="display:block">
          <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div class="overflow-x-auto" style="max-height: 520px">
              <table class="data-table w-full text-left">
                <thead class="sticky top-0 bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wider z-10 border-b border-slate-300">
                  <tr>
                    <th class="py-2.5 px-3 text-left">Factura</th>
                    <th class="py-2.5 px-3 text-left">Emisión</th>
                    <th class="py-2.5 px-3 text-left">Vencimiento</th>
                    <th class="py-2.5 px-3 text-left">Estado</th>
                    <th class="py-2.5 px-3 text-right">Vr. Original (Bruto)</th>
                    <th class="py-2.5 px-3 text-right">Retenciones</th>
                    <th class="py-2.5 px-3 text-right">Notas Crédito</th>
                    <th class="py-2.5 px-3 text-right">Abonos Recaudados</th>
                    <th class="py-2.5 px-3 text-right">Saldo Pendiente</th>
                    <th class="py-2.5 px-3 text-center">Recibos</th>
                  </tr>
                </thead>
                <tbody>
                  ${x}
                </tbody>
                <tfoot>
                  <tr class="bg-slate-100 font-bold text-xs text-slate-800 border-t-2 border-slate-300">
                    <td colspan="4" class="py-3 px-3 text-left">TOTALES GENERALES</td>
                    <td class="py-3 px-3 text-right font-mono">${fmt(I.total_gross||0)}</td>
                    <td class="py-3 px-3 text-right font-mono text-amber-700">${fmt(I.total_retentions||0)}</td>
                    <td class="py-3 px-3 text-right font-mono text-purple-700">${fmt(I.total_notes||0)}</td>
                    <td class="py-3 px-3 text-right font-mono text-emerald-700">${fmt(I.total_payments||0)}</td>
                    <td class="py-3 px-3 text-right font-mono ${Math.abs(I.total_pending||0)>.5?"text-rose-700":"text-emerald-700"}">${(I.total_pending||0)<-.5?`-${fmt(Math.abs(I.total_pending))}`:fmt(I.total_pending||0)}</td>
                    <td class="py-3 px-3 text-center text-[10px] text-gray-500">—</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      `;let H="";R.length===0?H='<tr><td colspan="5" class="p-8 text-center text-gray-400 text-xs">No hay anticipos ni abonos sin cruce pendientes para este cliente.</td></tr>':H=R.map(j=>`
          <tr class="hover:bg-slate-50 border-b border-slate-100 text-xs">
            <td class="py-2 px-3 text-gray-600">${a(j.date)}</td>
            <td class="py-2 px-3 font-semibold text-slate-800 whitespace-nowrap">
              <span class="px-1.5 py-0.5 rounded text-[9px] bg-amber-100 text-amber-800 font-bold mr-1">RC</span>
              ${a(j.number)}
            </td>
            <td class="py-2 px-3 text-gray-500">${a(j.tx_type||"Recibo de Caja")}</td>
            <td class="py-2 px-3 text-gray-700">${a(j.description)}</td>
            <td class="py-2 px-3 text-right font-mono font-bold text-emerald-700">${fmt(j.amount)}</td>
          </tr>
        `).join("");const A=`
        <div id="hist-uncrossed-pane" style="display:none">
          <div class="bg-amber-50/50 p-3 rounded-lg border border-amber-200 mb-3 text-xs text-amber-800 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i class="fas fa-triangle-exclamation text-amber-600 text-sm"></i>
              <span>Abonos recibidos en tesorería sin documento de cruce formal (anticipos o pagos a cuenta general).</span>
            </div>
            <strong class="font-mono text-sm">${fmt(I.total_uncrossed||0)}</strong>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <table class="data-table w-full text-left">
              <thead class="bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wider border-b border-slate-300">
                <tr>
                  <th class="py-2.5 px-3 text-left">Fecha</th>
                  <th class="py-2.5 px-3 text-left">Comprobante</th>
                  <th class="py-2.5 px-3 text-left">Tipo</th>
                  <th class="py-2.5 px-3 text-left">Concepto</th>
                  <th class="py-2.5 px-3 text-right">Valor Recibido</th>
                </tr>
              </thead>
              <tbody>
                ${H}
              </tbody>
            </table>
          </div>
        </div>
      `;E.innerHTML=`
        ${G}
        ${B}
        ${k}
        ${A}
      `;const S=document.getElementById("hist-tab-btn-invoices"),U=document.getElementById("hist-tab-btn-uncrossed"),P=document.getElementById("hist-invoices-pane"),h=document.getElementById("hist-uncrossed-pane");S==null||S.addEventListener("click",()=>{S.classList.add("border-blue-600","text-blue-600"),S.classList.remove("border-transparent","text-gray-500"),U==null||U.classList.remove("border-blue-600","text-blue-600"),U==null||U.classList.add("border-transparent","text-gray-500"),P&&(P.style.display="block"),h&&(h.style.display="none")}),U==null||U.addEventListener("click",()=>{U.classList.add("border-blue-600","text-blue-600"),U.classList.remove("border-transparent","text-gray-500"),S==null||S.classList.remove("border-blue-600","text-blue-600"),S==null||S.classList.add("border-transparent","text-gray-500"),P&&(P.style.display="none"),h&&(h.style.display="block")}),E.querySelectorAll(".btn-view-rc-modal").forEach(j=>{j.addEventListener("click",O=>{O.stopPropagation();const M=parseInt(j.getAttribute("data-idx")||"0",10),V=u[M];if(!V)return;const J=document.createElement("div");J.className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4",J.style.backdropFilter="blur(2px)";const ot=(V.payments||[]).map(ut=>`
            <tr class="border-b border-slate-100 hover:bg-slate-50 text-xs">
              <td class="py-2 px-3 text-gray-600 whitespace-nowrap">${a(ut.date)}</td>
              <td class="py-2 px-3 font-semibold text-slate-800 whitespace-nowrap">
                <span class="px-1.5 py-0.5 rounded text-[9px] ${ut.is_nc?"bg-purple-100 text-purple-800":"bg-blue-100 text-blue-800"} font-bold mr-1">
                  ${ut.is_nc?"NC":"RC"}
                </span>
                ${a(ut.number)}
              </td>
              <td class="py-2 px-3 text-gray-500">${a(ut.tx_type||"Abono")}</td>
              <td class="py-2 px-3 text-gray-700">${a(ut.description)}</td>
              <td class="py-2 px-3 text-right font-mono font-bold ${ut.is_nc?"text-purple-700":"text-emerald-700"}">
                ${fmt(ut.amount)}
              </td>
            </tr>
          `).join("");J.innerHTML=`
            <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full p-5 overflow-hidden animate-scale-in">
              <div class="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
                <div>
                  <h4 class="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <i class="fas fa-receipt text-blue-600"></i> Recibos de Caja aplicados a ${a(V.invoice_number)}
                  </h4>
                  <p class="text-xs text-gray-500 mt-0.5">Total recaudado: <strong class="text-emerald-700 font-mono">${fmt(V.total_payments)}</strong></p>
                </div>
                <button type="button" class="btn-close-modal text-gray-400 hover:text-gray-700 text-lg p-1.5">&times;</button>
              </div>
              <div class="overflow-x-auto max-h-72">
                <table class="data-table w-full text-left">
                  <thead class="bg-slate-50 text-slate-600 text-[10px] font-bold uppercase tracking-wider">
                    <tr>
                      <th class="py-2 px-3">Fecha</th>
                      <th class="py-2 px-3">Comprobante</th>
                      <th class="py-2 px-3">Tipo</th>
                      <th class="py-2 px-3">Concepto</th>
                      <th class="py-2 px-3 text-right">Monto</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${ot}
                  </tbody>
                </table>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-100 text-right">
                <button type="button" class="btn btn-sm btn-primary px-4 btn-close-modal text-xs">Cerrar</button>
              </div>
            </div>
          `;const et=()=>J.remove();J.querySelectorAll(".btn-close-modal").forEach(ut=>ut.addEventListener("click",et)),J.addEventListener("click",ut=>{ut.target===J&&et()}),document.body.appendChild(J)})}),$("#btn-pdf-hist").disabled=!1,$("#btn-exp-hist").disabled=!1}catch(i){E.innerHTML=`
        <div class="p-8 text-center text-red-500">
          <i class="fas fa-circle-exclamation text-2xl mb-2"></i>
          <p class="text-xs font-semibold">Error al consultar el historial de cartera:</p>
          <p class="text-xs text-gray-500 mt-1">${a(i.message)}</p>
        </div>
      `,T=null,$("#btn-pdf-hist").disabled=!0,$("#btn-exp-hist").disabled=!0}};(L=$("#btn-gen-hist"))==null||L.addEventListener("click",g),(_=$("#btn-exp-hist"))==null||_.addEventListener("click",()=>{if(!T||!T.invoices)return;const E=T.invoices,m=T.third||{},n=E.map(s=>({factura:s.invoice_number,fecha_emision:s.invoice_date,fecha_vencimiento:s.due_date||s.invoice_date,estado_cartera:s.status_cartera,dias_mora:s.days_overdue||0,vr_original_bruto:s.gross_amount,retenciones_totales:s.total_retentions,notas_credito:s.total_notes,abonos_recaudados:s.total_payments,saldo_pendiente:s.pending_balance}));exportToExcel(n,[{key:"factura",label:"Factura / Doc"},{key:"fecha_emision",label:"Emisión"},{key:"fecha_vencimiento",label:"Vencimiento"},{key:"estado_cartera",label:"Estado"},{key:"dias_mora",label:"Días Mora"},{key:"vr_original_bruto",label:"Vr. Original (Bruto)"},{key:"retenciones_totales",label:"Retenciones"},{key:"notas_credito",label:"Notas Crédito"},{key:"abonos_recaudados",label:"Abonos Recaudados"},{key:"saldo_pendiente",label:"Saldo Pendiente"}],`Historial_Cartera_Compacto_${m.doc_number||"Cliente"}_${N}_a_${D}`)}),(w=$("#btn-pdf-hist"))==null||w.addEventListener("click",async()=>{if(!(!T||!T.invoices))try{const E=ne();if(!E)return;const m=T.third||{},n=T.summary||{},s=await Kt(),e=new E({orientation:"landscape",unit:"pt",format:"letter"}),i=re(e,s,{title:"ESTADO DE CUENTA E HISTORIAL DE PAGOS DE CARTERA",subtitles:[`Cliente: ${m.doc_number||""} - ${m.name||""}`,`Periodo Auditado: ${N} a ${D}`]}),p=T.invoices.map(u=>[u.invoice_number,u.invoice_date,u.due_date||u.invoice_date,u.status_cartera==="MORA"?`Mora (${u.days_overdue}d)`:u.status_cartera==="A_FAVOR"?"A FAVOR":u.status_cartera,Z(u.gross_amount),Z(u.total_retentions),Z(u.total_notes),Z(u.total_payments),Z(u.pending_balance)]);p.push(["TOTALES GENERALES","","","",Z(n.total_gross||0),Z(n.total_retentions||0),Z(n.total_notes||0),Z(n.total_payments||0),Z(n.total_pending||0)]),e.autoTable({startY:i.startY,head:[["Factura / Doc","Emisión","Vencimiento","Estado","Vr. Original","Retenciones","Notas Crédito","Recaudado","Saldo Pendiente"]],body:p,theme:"plain",margin:{top:i.startY,left:24,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[45,45,45],cellPadding:3,lineWidth:0},headStyles:{fillColor:[232,238,248],textColor:[13,33,55],fontStyle:"bold",fontSize:7.8,lineWidth:{bottom:.5}},columnStyles:{0:{cellWidth:85},1:{cellWidth:65},2:{cellWidth:65},3:{cellWidth:70},4:{cellWidth:90,halign:"right"},5:{cellWidth:80,halign:"right"},6:{cellWidth:75,halign:"right"},7:{cellWidth:95,halign:"right"},8:{cellWidth:95,halign:"right"}},didParseCell:u=>{if(u.section!=="body")return;if(u.row.index===p.length-1)u.cell.styles.fontStyle="bold",u.cell.styles.fillColor=[235,240,248],u.cell.styles.textColor=[13,33,55],u.cell.styles.lineWidth={top:.5},u.cell.styles.lineColor=[13,33,55],u.column.index===8&&(n.total_pending||0)<-.5&&(u.cell.styles.textColor=[190,18,60]);else if(u.column.index===8){const I=T.invoices[u.row.index];I&&Number(I.pending_balance||0)<-.5&&(u.cell.styles.textColor=[190,18,60],u.cell.styles.fontStyle="bold")}},didDrawPage:u=>Zt(e,u.pageNumber)}),e.save(`estado_cuenta_${m.doc_number||"Cliente"}_${N}_a_${D}.pdf`),showToast("Historial y Estado de Cartera PDF descargado.","success")}catch(E){showToast(`Error al generar PDF: ${E.message}`,"error")}})}window.renderClientPaymentsHistory=Io;function qe(t,r){return t?r.some(c=>t.startsWith(c)):!1}const a=window.esc||(t=>String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"));function ho(t){const r=document.getElementById(t.containerId),c=document.getElementById(t.inputId),v=document.getElementById(t.hiddenId),d=document.getElementById(t.resultsId);if(!r||!c||!v||!d)return;let T=v.value.split(",").map(_=>_.trim()).filter(Boolean);const N=_=>t.accounts.find(w=>String(w.code)===_),D=()=>{v.value=T.join(", ")},F=()=>{r.querySelectorAll(".iva-chip").forEach(w=>w.remove()),T.forEach(w=>{var s;const E=N(w),m=E?`${E.code} - ${E.name}`:`${w} (Prefijo)`,n=document.createElement("span");n.className="iva-chip flex items-center gap-1 px-2.5 py-0.5 rounded-md font-semibold text-xs transition duration-150 border ",t.themeColor==="rose"?n.className+="bg-rose-50 text-rose-700 border-rose-200/80 hover:bg-rose-100/50":n.className+="bg-emerald-50 text-emerald-700 border-emerald-200/80 hover:bg-emerald-100/50",n.innerHTML=`
        <span>${a(m)}</span>
        <button type="button" class="text-[14px] hover:text-red-600 transition ml-0.5" style="border:none; background:none; padding:0; cursor:pointer; color:inherit; line-height:1;">&times;</button>
      `,(s=n.querySelector("button"))==null||s.addEventListener("click",e=>{e.stopPropagation(),T=T.filter(i=>i!==w),D(),F()}),r.insertBefore(n,c)})},g=_=>{const w=_.trim();w&&(T.includes(w)||(T.push(w),D(),F()),c.value="",d.style.display="none")},l=(_="")=>{const w=_.toLowerCase().split(/\s+/).filter(Boolean),E=t.accounts.filter(s=>{const e=`${s.code||""} ${s.name||""}`.toLowerCase();return w.every(i=>e.includes(i))}).slice(0,15);let m="";const n=_.trim();n&&!T.includes(n)&&(m+=`
        <button type="button" data-custom-code="${a(n)}" class="w-full text-left px-3 py-2 bg-indigo-50 hover:bg-indigo-100/80 text-indigo-700 flex items-center gap-1.5 font-medium transition cursor-pointer border-none border-b border-gray-100">
          <i class="fas fa-plus-circle text-indigo-500"></i>
          <span>Agregar "${a(n)}" como prefijo personalizado</span>
        </button>
      `),E.length?m+=E.map(s=>`
        <button type="button" data-account-code="${a(s.code)}" class="w-full text-left px-3 py-2 hover:bg-gray-50 flex flex-col transition cursor-pointer border-none bg-white text-gray-800 border-b border-gray-100">
          <div style="font-weight:600; color:#0F172A;">${a(s.code||"")}</div>
          <div style="font-size:11px; color:#64748B;">${a(s.name||"")}</div>
        </button>
      `).join(""):n?m||(m+='<div class="px-3 py-3 text-xs text-gray-400 text-center">Sin resultados coincidentes</div>'):m+='<div class="px-3 py-3 text-xs text-gray-400 text-center">Escribe para buscar cuentas...</div>',d.innerHTML=m};let f=-1;const y=()=>Array.from(d.querySelectorAll("button[data-account-code], button[data-custom-code]")),o=()=>{y().forEach((w,E)=>{E===f?(w.style.backgroundColor="#F1F5F9",w.focus()):w.style.backgroundColor=w.hasAttribute("data-custom-code")?"#EEF2FF":"#FFFFFF"})};c.addEventListener("focus",()=>{l(c.value),d.style.display="block",f=-1}),c.addEventListener("input",()=>{l(c.value),d.style.display="block",f=-1});const L=_=>{var w;(w=r.parentElement)!=null&&w.contains(_.target)||(d.style.display="none")};document.addEventListener("click",L),r.addEventListener("click",_=>{(_.target===r||_.target.classList.contains("iva-chip")===!1)&&c.focus()}),d.addEventListener("click",_=>{const w=_.target.closest("button");if(!w)return;const E=w.getAttribute("data-account-code")||w.getAttribute("data-custom-code");E&&g(E)}),d.addEventListener("mousedown",_=>{_.preventDefault()}),c.addEventListener("keydown",_=>{const w=y();if(_.key==="ArrowDown"){if(_.preventDefault(),d.style.display==="none"){d.style.display="block",l(c.value);return}f=(f+1)%w.length,o()}else if(_.key==="ArrowUp")_.preventDefault(),f=f-1<0?w.length-1:f-1,o();else if(_.key==="Enter")if(_.preventDefault(),d.style.display!=="none"&&f>=0&&f<w.length){const E=w[f],m=E.getAttribute("data-account-code")||E.getAttribute("data-custom-code");m&&g(m)}else{const E=c.value.trim();E&&g(E)}else _.key==="Escape"?(d.style.display="none",c.blur()):_.key==="Backspace"&&!c.value&&T.length>0&&(T.pop(),D(),F())}),F()}function Pa(t){const r=document.getElementById(t.containerId),c=document.getElementById(t.inputId),v=document.getElementById(t.hiddenId),d=document.getElementById(t.resultsId);if(!r||!c||!v||!d)return;let T=v.value.split(",").map(_=>_.trim()).filter(Boolean);const N=_=>t.thirdParties.find(w=>w.id===_||String(w.doc_number||"")===_),D=()=>{v.value=T.join(","),t.onChange&&t.onChange(T)},F=()=>{r.querySelectorAll(".third-chip").forEach(w=>w.remove()),T.forEach(w=>{var s;const E=N(w),m=E?`${E.name} (${E.doc_number}${E.dv?"-"+E.dv:""})`:w,n=document.createElement("span");n.className="third-chip flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-semibold text-xs transition duration-150 border ",t.themeColor==="rose"?n.className+="bg-rose-50 text-rose-700 border-rose-200/80 hover:bg-rose-100/50":t.themeColor==="emerald"?n.className+="bg-emerald-50 text-emerald-700 border-emerald-200/80 hover:bg-emerald-100/50":n.className+="bg-indigo-50 text-indigo-700 border-indigo-200/80 hover:bg-indigo-100/50",n.innerHTML=`
        <i class="fas fa-building-columns text-[10px] opacity-70"></i>
        <span>${a(m)}</span>
        <button type="button" class="text-[14px] hover:text-red-600 transition ml-0.5" style="border:none; background:none; padding:0; cursor:pointer; color:inherit; line-height:1;" title="Quitar">&times;</button>
      `,(s=n.querySelector("button"))==null||s.addEventListener("click",e=>{e.stopPropagation(),T=T.filter(i=>i!==w),D(),F()}),r.insertBefore(n,c)})},g=_=>{const w=_.trim();w&&(T.includes(w)||(T.push(w),D(),F()),c.value="",d.style.display="none")},l=(_="")=>{const w=_.toLowerCase().split(/\s+/).filter(Boolean),E=t.thirdParties.filter(n=>{const s=`${n.name||""} ${n.doc_number||""}`.toLowerCase();return w.every(e=>s.includes(e))}).slice(0,15);let m="";E.length?m+=E.map(n=>`
        <button type="button" data-third-id="${a(n.id)}" class="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center justify-between transition cursor-pointer border-none bg-white text-gray-800 border-b border-gray-100">
          <div>
            <div style="font-weight:600; color:#0F172A; font-size:12px;">${a(n.name||"")}</div>
            <div style="font-size:11px; color:#64748B;">NIT/Doc: ${a(n.doc_number||"")}${n.dv?"-"+a(n.dv):""} · ${a(n.city||"Sin ciudad")}</div>
          </div>
          <span class="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-bold">Omitir</span>
        </button>
      `).join(""):_.trim()?m+='<div class="px-3 py-3 text-xs text-gray-400 text-center">No se encontraron terceros con ese criterio</div>':m+='<div class="px-3 py-3 text-xs text-gray-400 text-center">Escribe el nombre o NIT del municipio/tercero a excluir...</div>',d.innerHTML=m};let f=-1;const y=()=>Array.from(d.querySelectorAll("button[data-third-id]")),o=()=>{y().forEach((w,E)=>{E===f?(w.style.backgroundColor="#F1F5F9",w.focus()):w.style.backgroundColor="#FFFFFF"})};c.addEventListener("focus",()=>{l(c.value),d.style.display="block",f=-1}),c.addEventListener("input",()=>{l(c.value),d.style.display="block",f=-1});const L=_=>{var w;(w=r.parentElement)!=null&&w.contains(_.target)||(d.style.display="none")};document.addEventListener("click",L),r.addEventListener("click",_=>{(_.target===r||!_.target.closest(".third-chip"))&&c.focus()}),d.addEventListener("click",_=>{const w=_.target.closest("button");if(!w)return;const E=w.getAttribute("data-third-id");E&&g(E)}),d.addEventListener("mousedown",_=>_.preventDefault()),c.addEventListener("keydown",_=>{const w=y();if(_.key==="ArrowDown"){if(_.preventDefault(),d.style.display==="none"){d.style.display="block",l(c.value);return}f=(f+1)%w.length,o()}else if(_.key==="ArrowUp")_.preventDefault(),f=f-1<0?w.length-1:f-1,o();else if(_.key==="Enter"){if(_.preventDefault(),d.style.display!=="none"&&f>=0&&f<w.length){const m=w[f].getAttribute("data-third-id");m&&g(m)}}else _.key==="Escape"?(d.style.display="none",c.blur()):_.key==="Backspace"&&!c.value&&T.length>0&&(T.pop(),D(),F())}),F()}async function ko(){var r,c,v,d;const t=qt();if(t){t.innerHTML='<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Reporte de IVA...</div>';try{const[{accounts:T},N,D]=await Promise.all([me(),API.getSetting("report_iva_generado").catch(()=>"233501"),API.getSetting("report_iva_descontable").catch(()=>"233502")]),F=N||"233501",g=D||"233502",l=todayStr(),f=l.substring(0,8)+"01";t.innerHTML=`
      <div class="p-5 border-b space-y-4" style="border-color:#F3F4F6">
        <h4 class="font-bold text-lg text-gray-800" style="color:#0D2137"><i class="fas fa-file-invoice-dollar mr-2 text-green-600"></i>Reporte de IVA (Impuesto a las Ventas)</h4>
        
        <!-- Configuración de cuentas (Colapsable para no saturar) -->
        <details class="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden shadow-sm transition-all duration-200">
          <summary class="p-3 font-bold text-xs text-gray-700 cursor-pointer flex items-center justify-between select-none hover:bg-gray-100">
            <span class="flex items-center gap-1.5"><i class="fas fa-gears text-gray-500"></i>Configuración de Cuentas Contables</span>
            <span class="text-[10px] text-gray-400 font-normal">Clic para expandir y configurar cuentas</span>
          </summary>
          <div class="p-4 border-t border-gray-200 text-xs space-y-4 bg-white">
            <span class="text-[10px] text-gray-400 block mb-1">Separa los códigos por comas</span>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Selector IVA Generado -->
              <div class="form-group relative">
                <label class="block font-bold text-gray-600 mb-1.5 flex items-center gap-1.5">
                  <i class="fas fa-arrow-up text-rose-500"></i> Cuentas IVA Generado (Ventas/Pasivo)
                </label>
                <div id="iva-acc-gen-chips-container" class="flex flex-wrap items-center gap-1.5 p-2 min-h-[38px] bg-white border border-gray-200 rounded-lg focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition">
                  <input id="iva-acc-gen-search" type="text" class="flex-grow outline-none border-none p-0 text-xs text-gray-800 bg-transparent focus:ring-0" placeholder="Buscar o ingresar cuenta..." style="border: none; background: transparent; box-shadow: none;">
                </div>
                <input type="hidden" id="iva-acc-gen" value="${a(F)}">
                <div id="iva-acc-gen-results" class="absolute left-0 right-0 z-50 mt-1 max-h-48 overflow-y-auto bg-white rounded-lg border border-gray-200 shadow-lg text-xs" style="display: none; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);"></div>
              </div>

              <!-- Selector IVA Descontable -->
              <div class="form-group relative">
                <label class="block font-bold text-gray-600 mb-1.5 flex items-center gap-1.5">
                  <i class="fas fa-arrow-down text-emerald-500"></i> Cuentas IVA Descontable (Compras/Activo)
                </label>
                <div id="iva-acc-desc-chips-container" class="flex flex-wrap items-center gap-1.5 p-2 min-h-[38px] bg-white border border-gray-200 rounded-lg focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition">
                  <input id="iva-acc-desc-search" type="text" class="flex-grow outline-none border-none p-0 text-xs text-gray-800 bg-transparent focus:ring-0" placeholder="Buscar o ingresar cuenta..." style="border: none; background: transparent; box-shadow: none;">
                </div>
                <input type="hidden" id="iva-acc-desc" value="${a(g)}">
                <div id="iva-acc-desc-results" class="absolute left-0 right-0 z-50 mt-1 max-h-48 overflow-y-auto bg-white rounded-lg border border-gray-200 shadow-lg text-xs" style="display: none; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);"></div>
              </div>
            </div>
            <div class="flex justify-end pt-1">
              <button class="btn btn-secondary btn-xs py-1.5 px-3 flex items-center gap-1.5" id="btn-save-iva-config">
                <i class="fas fa-floppy-disk"></i> Guardar Cuentas
              </button>
            </div>
          </div>
        </details>

        <!-- Filtros del Reporte en un Grid horizontal moderno -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 items-end">
          <div>
            <label class="text-xs font-semibold text-gray-500 block mb-1">Fecha Desde</label>
            <input type="date" id="iva-date-from" class="form-input w-full text-xs" style="height: 38px;" value="${f}" />
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500 block mb-1">Fecha Hasta</label>
            <input type="date" id="iva-date-to" class="form-input w-full text-xs" style="height: 38px;" value="${l}" />
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500 block mb-1">Tipo de Reporte</label>
            <select id="iva-report-type" class="form-input w-full text-xs" style="height: 38px; background-color: #fff; color: #0D2137;">
              <option value="resumido">Consolidado (Resumido)</option>
              <option value="detallado" selected>Detallado</option>
            </select>
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500 block mb-1">Tipo de Persona</label>
            <select id="iva-person-filter" class="form-input w-full text-xs" style="height: 38px; background-color: #fff; color: #0D2137;">
              <option value="ambos" selected>Ambos</option>
              <option value="natural">Persona Natural</option>
              <option value="juridica">Persona Jurídica</option>
            </select>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-primary flex-1 text-xs font-bold py-2 justify-center flex items-center" style="height: 38px;" id="btn-gen-iva"><i class="fas fa-play mr-1"></i>Generar</button>
            <button class="btn btn-outline text-xs py-2 justify-center flex items-center text-green-700 border-green-600 hover:bg-green-50" style="height: 38px;" id="btn-exp-iva" disabled title="Exportar a Excel"><i class="fas fa-file-excel"></i></button>
            <button class="btn btn-outline text-xs py-2 justify-center flex items-center text-red-700 border-red-600 hover:bg-red-50" style="height: 38px;" id="btn-pdf-iva" disabled title="Exportar a PDF"><i class="fas fa-file-pdf"></i></button>
          </div>
        </div>

        <!-- Opciones adicionales -->
        <div class="flex items-center gap-4 mt-2">
          <label class="inline-flex items-center gap-2 cursor-pointer select-none text-xs text-gray-600 font-semibold">
            <input type="checkbox" id="iva-omit-dian" class="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" style="width:14px;height:14px" checked />
            Omitir registros DIAN (NIT 800197268)
          </label>
        </div>
      </div>
      <div id="iva-results" class="p-5 text-sm text-center text-gray-400">Configura los filtros y haz clic en Generar.</div>`,ho({containerId:"iva-acc-gen-chips-container",inputId:"iva-acc-gen-search",hiddenId:"iva-acc-gen",resultsId:"iva-acc-gen-results",accounts:T,themeColor:"rose"}),ho({containerId:"iva-acc-desc-chips-container",inputId:"iva-acc-desc-search",hiddenId:"iva-acc-desc",resultsId:"iva-acc-desc-results",accounts:T,themeColor:"emerald"}),(r=$("#btn-save-iva-config"))==null||r.addEventListener("click",async()=>{const y=getInputVal("iva-acc-gen").trim(),o=getInputVal("iva-acc-desc").trim();try{await Promise.all([API.setSetting("report_iva_generado",y),API.setSetting("report_iva_descontable",o)]),showToast("Configuración de cuentas de IVA guardada.","success")}catch(L){showToast(`Error al guardar configuración: ${L.message}`,"error")}}),(c=$("#btn-gen-iva"))==null||c.addEventListener("click",no),(v=$("#btn-exp-iva"))==null||v.addEventListener("click",Lo),(d=$("#btn-pdf-iva"))==null||d.addEventListener("click",Po)}catch(T){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(T.message)}</div>`}}}async function no(){var N,D,F,g,l;const t=getInputVal("iva-date-from"),r=getInputVal("iva-date-to"),c=getInputVal("iva-report-type")||"detallado",v=getInputVal("iva-person-filter")||"ambos",d=((N=document.getElementById("iva-omit-dian"))==null?void 0:N.checked)??!1;if(!t||!r)return showToast("Por favor selecciona las fechas Desde y Hasta.","warning");const T=$("#iva-results");if(T){T.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Reporte de IVA...</div>';try{const f=getInputVal("iva-acc-gen").split(",").map(X=>X.trim()).filter(Boolean),y=getInputVal("iva-acc-desc").split(",").map(X=>X.trim()).filter(Boolean),o=[...f,...y];let L="";o.length>0&&(L=" && ("+o.map(X=>`account_id.code ~ "${X}"`).join(" || ")+")");const _=localStorage.getItem("active_branch_id")||"TODAS",w=localStorage.getItem("active_cost_center_id")||"TODOS";let E="";_&&_!=="TODAS"&&_!=="ALL"&&(E+=` && (branch_id = "${_}" || tx_id.branch_id = "${_}")`),w&&w!=="TODOS"&&w!=="ALL"&&(E+=` && cost_center_id = "${w}"`);const m=`tx_id.status="active" && tx_id.date >= "${t}" && tx_id.date <= "${r} 23:59:59"${L}${E}`,[n,s]=await Promise.all([pb.listAll("tx_lines",{filter:m,expand:"account_id,tx_id"}),pb.listAll("third_parties")]),e=Object.fromEntries(s.map(X=>[X.id,X])),i=[...new Set(n.map(X=>X.tx_id))],p=new Map;if(i.length>0){const X=[];for(let C=0;C<i.length;C+=50)X.push(i.slice(C,C+50));const z=X.map(C=>{const Y=C.map(Q=>`tx_id="${Q}"`).join(" || ")+' && cross_doc_ref != ""';return pb.listAll("tx_lines",{filter:Y,fields:"tx_id,cross_doc_ref"})}),q=(await Promise.all(z)).flat();for(const C of q)C.cross_doc_ref&&p.set(C.tx_id,C.cross_doc_ref)}const u=X=>{if(X!=null&&X.person_type)return X.person_type;const nt=((X==null?void 0:X.doc_number)||"").replace(/[^0-9]/g,"");return nt.length>=9&&(nt.startsWith("8")||nt.startsWith("9"))?"JURIDICA":"NATURAL"},R=[],I=[],b=(X,nt)=>{var C;let z=Number(X.ret_rate||0);if(z<=0){const Y=(C=X.expand)==null?void 0:C.account_id;Y&&Number(Y.ret_rate_reteiva||0)>0?z=Number(Y.ret_rate_reteiva):z=19}let W=Number(X.ret_base||0);const q=Math.abs(nt);return(W<=.01||Math.abs(W-q)<.05)&&(W=z>0?q/(z/100):q),W=Math.round(W*100)/100,nt<0?W=-Math.abs(W):nt>0&&(W=Math.abs(W)),{rate:z,base:W}};for(const X of n){const nt=(D=X.expand)==null?void 0:D.tx_id;if(!nt||nt.status!=="active"||!nt.date||nt.date<t||nt.date>r)continue;const z=X.third_party_id||nt.third_party_id,W=z?e[z]:null;if(d&&(W!=null&&W.doc_number)&&String(W.doc_number).replace(/[^0-9]/g,"")==="800197268")continue;const q=u(W);if(v==="natural"&&q!=="NATURAL"||v==="juridica"&&q!=="JURIDICA")continue;const C=((g=(F=X.expand)==null?void 0:F.account_id)==null?void 0:g.code)||"",Y=X.cross_doc_ref||p.get(X.tx_id)||"";if(qe(C,f)){const Q=Number(X.credit||0)-Number(X.debit||0),{rate:K,base:st}=b(X,Q);R.push({line:X,tx:nt,third:W,rate:K,base:st,net:Q,type:"Generado",crossDocRef:Y})}else if(qe(C,y)){const Q=Number(X.debit||0)-Number(X.credit||0),{rate:K,base:st}=b(X,Q);I.push({line:X,tx:nt,third:W,rate:K,base:st,net:Q,type:"Descontable",crossDocRef:Y})}}const G=R.reduce((X,nt)=>X+Number(nt.line.debit||0),0),B=R.reduce((X,nt)=>X+Number(nt.line.credit||0),0),x=R.reduce((X,nt)=>X+nt.base,0),k=B-G,H=I.reduce((X,nt)=>X+Number(nt.line.debit||0),0),A=I.reduce((X,nt)=>X+Number(nt.line.credit||0),0),S=I.reduce((X,nt)=>X+nt.base,0),U=H-A,P=k-U,h=new Map,j=X=>{var W,q,C,Y;const nt=((q=(W=X.line.expand)==null?void 0:W.account_id)==null?void 0:q.code)||"",z=((Y=(C=X.line.expand)==null?void 0:C.account_id)==null?void 0:Y.name)||"";h.has(nt)||h.set(nt,{code:nt,name:z,type:X.type,lines:[],totalBase:0,totalValor:0}),h.get(nt).lines.push(X)};R.forEach(j),I.forEach(j);const O=[...h.keys()].sort();O.forEach(X=>{const nt=h.get(X);if(c==="resumido"){const z=new Map;nt.lines.forEach(W=>{var Q;const C=`${((Q=W.third)==null?void 0:Q.id)||"SIN_TERCERO"}_${W.rate}`;z.has(C)||z.set(C,{third:W.third,rate:W.rate,base:0,value:0});const Y=z.get(C);Y.base+=W.base,Y.value+=W.net}),nt.aggregatedRows=[...z.values()].sort((W,q)=>{var C,Y;return(((C=W.third)==null?void 0:C.name)||"").localeCompare(((Y=q.third)==null?void 0:Y.name)||"")}),nt.totalBase=nt.aggregatedRows.reduce((W,q)=>W+q.base,0),nt.totalValor=nt.aggregatedRows.reduce((W,q)=>W+q.value,0)}else nt.lines.sort((z,W)=>z.tx.date.localeCompare(W.tx.date)),nt.totalBase=nt.lines.reduce((z,W)=>z+W.base,0),nt.totalValor=nt.lines.reduce((z,W)=>z+W.net,0)});let M="",V="",J="";P>0?(M="bg-red-50 border-red-200 text-red-700",V="fa-circle-exclamation",J=`Sugerencia de Pago (A Pagar): ${fmt(P)}`):P<0?(M="bg-green-50 border-green-200 text-green-700",V="fa-circle-check",J=`Saldo a Favor: ${fmt(Math.abs(P))}`):(M="bg-gray-50 border-gray-200 text-gray-700",V="fa-circle-info",J="Impuesto Neto Balanceado: $0");let ot="";if(!O.length)ot=`
        <div class="p-8 text-center text-gray-400 bg-white rounded-2xl border" style="border-color:#E5E7EB">
          <i class="fas fa-folder-open text-3xl mb-2 text-gray-300 block"></i>
          No hay movimientos de IVA que coincidan con los filtros seleccionados en este período.
        </div>`;else{const X=c==="resumido",nt=O.reduce((W,q)=>{var C;return W+(((C=h.get(q))==null?void 0:C.totalBase)||0)},0),z=O.reduce((W,q)=>{var C;return W+(((C=h.get(q))==null?void 0:C.totalValor)||0)},0);ot=`
        <div class="bg-white rounded-2xl border overflow-hidden shadow-sm animate-fade-in" style="border-color:#E5E7EB">
          <div class="bg-gray-50 px-4 py-3 border-b flex items-center justify-between" style="border-color:#E5E7EB">
            <h5 class="font-bold text-gray-700 flex items-center gap-2">
              <i class="fas fa-list text-green-600"></i>
              <span>Listado de IVA - ${X?"Consolidado (Resumido)":"Detallado"}</span>
            </h5>
            <span class="text-xs bg-green-100 text-green-700 px-2.5 py-0.5 rounded-full font-medium">
              ${X?`${O.length} cuentas agrupadas`:`${R.length+I.length} registros`}
            </span>
          </div>
          <div class="overflow-x-auto">
            <table class="data-table w-full text-xs text-left border-collapse">
              <thead>
                <tr class="bg-gray-100 text-gray-700 uppercase text-[10px] tracking-wider border-b border-gray-200 select-none">
                  <th class="p-3">Nombre/Razón Social</th>
                  <th class="p-3">Ident./Nit</th>
                  <th class="p-3 text-center">DV</th>
                  <th class="p-3 text-center">P.J./P.N.</th>
                  <th class="p-3">Dirección</th>
                  <th class="p-3 text-center">Tipo IVA</th>
                  ${X?"":'<th class="p-3">Documento</th><th class="p-3 text-center">Fecha</th><th class="p-3">NumExterno</th>'}
                  <th class="p-3">Ciudad</th>
                  <th class="p-3 text-right">Base Gravable</th>
                  <th class="p-3 text-right">%</th>
                  <th class="p-3 text-right">Valor</th>
                </tr>
              </thead>
              <tbody>
                ${O.map(W=>{const q=h.get(W),C=`
                    <tr class="bg-green-50/50">
                      <td colspan="${X?10:13}" class="p-2.5 font-bold text-green-900 border-b border-green-100/80 text-xs">
                        <i class="fas fa-folder-tree text-green-500 mr-1.5"></i>
                        ${a(W)} — ${a(q.name)} 
                        <span class="badge ${q.type==="Generado"?"badge-orange":"badge-green"} ml-2" style="font-size: 9px; padding: 1px 6px;">${a(q.type)}</span>
                      </td>
                    </tr>`;let Y="";X?Y=q.aggregatedRows.map(tt=>{var Pt,At,wt,ht,Wt;const at=Number(tt.value||0)<0,it=Number(tt.base||0)<0,xt=at?"bg-rose-50/15 hover:bg-rose-50/30":"hover:bg-gray-50/50",dt=at?"text-rose-600 font-bold bg-rose-50/70 border border-rose-200/60 rounded px-1.5 py-0.5 inline-block":"text-green-950 font-bold",St=it?"text-rose-600 font-semibold":"text-gray-700 font-semibold";return`
                      <tr class="${xt} transition-colors border-b border-gray-100">
                        <td class="p-3 font-medium text-gray-800">${a(((Pt=tt.third)==null?void 0:Pt.name)||"Sin tercero")}</td>
                        <td class="p-3 font-mono text-gray-600">${a(((At=tt.third)==null?void 0:At.doc_number)||"SIN DOC")}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${a(((wt=tt.third)==null?void 0:wt.dv)||"—")}</td>
                        <td class="p-3 text-center font-semibold text-gray-700">${u(tt.third)==="JURIDICA"?"J":"N"}</td>
                        <td class="p-3 text-gray-600">${a(((ht=tt.third)==null?void 0:ht.address)||"—")}</td>
                        <td class="p-3 text-center"><span class="badge ${q.type==="Generado"?"badge-orange":"badge-green"} text-[10px]">${a(q.type)}</span></td>
                        <td class="p-3 text-gray-600">${a(((Wt=tt.third)==null?void 0:Wt.city)||"—")}</td>
                        <td class="p-3 text-right font-mono ${St}">${fmt(tt.base)}</td>
                        <td class="p-3 text-right font-mono text-gray-600">${tt.rate>0?`${tt.rate}%`:"—"}</td>
                        <td class="p-3 text-right font-mono"><span class="${dt}">${fmt(tt.value)}</span></td>
                      </tr>`}).join(""):Y=q.lines.map(tt=>{var wt,ht,Wt,Ht,Xt,Ct;const at=Number(tt.net||0)<0,it=Number(tt.base||0)<0,xt=at?"bg-rose-50/20 hover:bg-rose-50/40":"hover:bg-gray-50/50",dt=at?"text-rose-600 font-bold bg-rose-50/80 border border-rose-200/80 rounded px-1.5 py-0.5 inline-block":"text-green-950 font-bold",St=it?"text-rose-600 font-semibold":"text-gray-700 font-semibold",At=(((wt=tt.tx)==null?void 0:wt.number)||"").toUpperCase().startsWith("NC")||at?'<span class="badge bg-rose-100 text-rose-700 border border-rose-200 font-bold text-[9px] ml-1.5" title="Devolución o Nota que resta valor">NC</span>':"";return`
                      <tr class="${xt} transition-colors border-b border-gray-100">
                        <td class="p-3 font-medium text-gray-800">${a(((ht=tt.third)==null?void 0:ht.name)||"Sin tercero")}</td>
                        <td class="p-3 font-mono text-gray-600">${a(((Wt=tt.third)==null?void 0:Wt.doc_number)||"SIN DOC")}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${a(((Ht=tt.third)==null?void 0:Ht.dv)||"—")}</td>
                        <td class="p-3 text-center font-semibold text-gray-700">${u(tt.third)==="JURIDICA"?"J":"N"}</td>
                        <td class="p-3 text-gray-600">${a(((Xt=tt.third)==null?void 0:Xt.address)||"—")}</td>
                        <td class="p-3 text-center"><span class="badge ${q.type==="Generado"?"badge-orange":"badge-green"} text-[10px]">${a(q.type)}</span></td>
                        <td class="p-3 font-mono text-blue-900 font-semibold flex items-center">${a(tt.tx.number)}${At}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${a(tt.tx.date)}</td>
                        <td class="p-3 font-mono text-gray-600">${a(tt.crossDocRef||"—")}</td>
                        <td class="p-3 text-gray-600">${a(((Ct=tt.third)==null?void 0:Ct.city)||"—")}</td>
                        <td class="p-3 text-right font-mono ${St}">${fmt(tt.base)}</td>
                        <td class="p-3 text-right font-mono text-gray-600">${tt.rate>0?`${tt.rate}%`:"—"}</td>
                        <td class="p-3 text-right font-mono"><span class="${dt}">${fmt(tt.net)}</span></td>
                      </tr>`}).join("");const Q=q.totalValor<0?"text-rose-600 font-bold":"text-green-900",K=q.totalBase<0?"text-rose-600 font-bold":"text-gray-800",st=`
                    <tr class="bg-gray-50/80 border-b border-gray-200 font-bold text-gray-700">
                      <td colspan="${X?7:10}" class="p-3 text-right">Subtotal Cuenta ${W}:</td>
                      <td class="p-3 text-right font-mono ${K}">${fmt(q.totalBase)}</td>
                      <td></td>
                      <td class="p-3 text-right font-mono ${Q}">${fmt(q.totalValor)}</td>
                    </tr>`;return C+Y+st}).join("")}
              </tbody>
              <tfoot>
                <!-- Totalizador general en la tabla -->
                <tr class="bg-green-100/20 border-t-2 border-green-200 font-extrabold text-gray-800">
                  <td colspan="${X?7:10}" class="p-3 text-right text-xs uppercase">Base Total / Neto Reportado:</td>
                  <td class="p-3 text-right font-mono text-gray-900 text-xs">${fmt(nt)}</td>
                  <td></td>
                  <td class="p-3 text-right font-mono text-xs ${z<0?"text-rose-600":"text-green-950"}">${fmt(z)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>`}T.innerHTML=`
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-left">
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase">Total IVA Generado</p>
          <p class="text-2xl font-bold mt-1 text-gray-800">${fmt(k)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Créditos: ${fmt(B)} · Débitos: ${fmt(G)}</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase">Total IVA Descontable</p>
          <p class="text-2xl font-bold mt-1 text-gray-800">${fmt(U)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Débitos: ${fmt(H)} · Créditos: ${fmt(A)}</p>
        </div>
        <div class="rounded-2xl border p-4 shadow-sm flex flex-col justify-between ${M}" style="border-width:1px">
          <div>
            <p class="text-xs font-bold uppercase opacity-80">Sugerencia de Liquidación</p>
            <p class="text-2xl font-bold mt-1">${P>=0?fmt(P):fmt(Math.abs(P))}</p>
          </div>
          <div class="flex items-center justify-between gap-2 mt-2">
            <p class="text-xs font-semibold flex items-center gap-1"><i class="fas ${V}"></i> ${J}</p>
            ${P>0&&can("canWrite")?'<button class="btn btn-secondary btn-xs py-1" id="btn-pay-iva"><i class="fas fa-money-bill-wave mr-1"></i>Pagar</button>':""}
          </div>
        </div>
      </div>
      ${ot}
    `,window._ivaReportData={fromDate:t,toDate:r,reportType:c,personFilter:v,genPrefixes:f,descPrefixes:y,genLines:R,descLines:I,accountGroups:O.map(X=>h.get(X)),netGen:k,netDesc:U,netSuggested:P,sumGenBase:x,sumDescBase:S};const et=$("#btn-exp-iva"),ut=$("#btn-pdf-iva");et&&(et.disabled=!1),ut&&(ut.disabled=!1),(l=$("#btn-pay-iva"))==null||l.addEventListener("click",()=>window._openPayIvaModal())}catch(f){T.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${a(f.message)}</div>`}}}async function Lo(){const t=window._ivaReportData;if(!t)return;const r=await Kt(),c=r.companyName||"EMPRESA",v=r.companyNit||"N/A",d=t.fromDate,T=t.toDate,D=t.reportType==="resumido",F=d.substring(0,4),g=u=>{if(!u)return"";const R=u.split("-");if(R.length<3)return u;const I=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],b=parseInt(R[1],10)-1;return`${I[b]||R[1]}-${R[2]}-${R[0]}`},l=g(d),f=g(T),y=u=>{if(u==null||isNaN(u))return"0";const R=Math.round(u*100)/100;return String(R).replace(".",",")};let o='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';o+=`<head><meta charset="utf-8"/><style>
    table { border-collapse: collapse; font-family: Arial, sans-serif; font-size: 10pt; }
    td { padding: 4px; vertical-align: middle; }
    .header-company { font-size: 11pt; font-weight: bold; }
    .header-nit { font-size: 10pt; font-weight: bold; }
    .header-title { font-size: 12pt; font-weight: bold; color: #0D2137; text-align: left; }
    .header-subtitle { font-size: 10pt; font-weight: bold; color: #4B5563; }
    .th-col { background-color: #E6E6E6; font-weight: bold; border: 0.5pt solid #CCCCCC; padding: 5px; text-align: left; }
    .account-row td { font-weight: bold; background-color: #F0FDF4; border: 0.5pt solid #D1D5DB; }
    .data-row td { border: 0.5pt solid #E5E7EB; }
    .subtotal-row td { font-weight: bold; border-top: 0.5pt solid #000; border-bottom: 0.5pt double #000; }
    .total-row td { font-weight: bold; background-color: #DCFCE7; border-top: 1.5pt solid #16A34A; border-bottom: 2pt double #16A34A; }
    .text-right { text-align: right; }
    .text-center { text-align: center; }
  </style></head><body>`,o+="<table>",o+=`<tr><td class="header-company" colspan="9">${a(c.toUpperCase())}</td></tr>`,o+=`<tr><td class="header-nit" colspan="9">NIT. ${a(v)}</td></tr>`,o+='<tr><td colspan="9"></td></tr>',o+=`<tr><td class="header-title" colspan="9">${D?"INFORME CONSOLIDADO DE IVA":"INFORME DETALLADO DE IVA"}</td></tr>`,o+=`<tr><td class="header-subtitle" colspan="9">POR EL AÑO GRAVABLE DE ${F}</td></tr>`,o+=`<tr><td class="header-subtitle" colspan="9">Desde ${l} Hasta ${f}</td></tr>`,o+='<tr><td colspan="9"></td></tr>';const _=D?["Nombre/Razón Social","Ident./Nit","DigVer","P. Jurídica/P. Natural","Dirección","Tipo IVA","Ciudad","Base","%","Valor"]:["Nombre/Razón Social","Ident./Nit","DigVer","P. Jurídica/P. Natural","Dirección","Tipo IVA","Documento","Fecha","NumExterno","Ciudad","Base","%","Valor"];o+="<tr>",_.forEach(u=>{o+=`<td class="th-col">${a(u)}</td>`}),o+="</tr>",t.accountGroups.forEach(u=>{var B;const R=((B=u.lines[0])==null?void 0:B.rate)>0?u.lines[0].rate:0,I=R>0?`${R.toFixed(2)} %`.replace(".",","):"";o+='<tr class="account-row">',o+=`<td>${a(u.code)} - ${a(u.name)} (${u.type==="Generado"?"IVA Generado":"IVA Descontable"})</td>`,o+=`<td>${a(I)}</td>`;for(let x=2;x<_.length;x++)o+="<td></td>";o+="</tr>",D?u.aggregatedRows.forEach(x=>{var P,h,j,O,M;const k=V=>{if(V!=null&&V.person_type)return V.person_type;const J=((V==null?void 0:V.doc_number)||"").replace(/[^0-9]/g,"");return J.length>=9&&(J.startsWith("8")||J.startsWith("9"))?"JURIDICA":"NATURAL"},H=Number(x.value||0)<0,A=Number(x.base||0)<0,S=H?"color: #dc2626; font-weight: bold;":"",U=A?"color: #dc2626;":"";o+='<tr class="data-row">',o+=`<td>${a(((P=x.third)==null?void 0:P.name)||"Sin tercero")}</td>`,o+=`<td style="mso-number-format:\\@">${a(((h=x.third)==null?void 0:h.doc_number)||"SIN DOC")}</td>`,o+=`<td class="text-center">${a(((j=x.third)==null?void 0:j.dv)||"—")}</td>`,o+=`<td class="text-center">${k(x.third)==="JURIDICA"?"J":"N"}</td>`,o+=`<td>${a(((O=x.third)==null?void 0:O.address)||"—")}</td>`,o+=`<td>${a(u.type)}</td>`,o+=`<td>${a(((M=x.third)==null?void 0:M.city)||"—")}</td>`,o+=`<td class="text-right" style="${U}">${y(x.base)}</td>`,o+=`<td class="text-right">${y(x.rate)}%</td>`,o+=`<td class="text-right" style="${S}">${y(x.value)}</td>`,o+="</tr>"}):u.lines.forEach(x=>{var P,h,j,O,M;const k=V=>{if(V!=null&&V.person_type)return V.person_type;const J=((V==null?void 0:V.doc_number)||"").replace(/[^0-9]/g,"");return J.length>=9&&(J.startsWith("8")||J.startsWith("9"))?"JURIDICA":"NATURAL"},H=Number(x.net||0)<0,A=Number(x.base||0)<0,S=H?"color: #dc2626; font-weight: bold;":"",U=A?"color: #dc2626;":"";o+='<tr class="data-row">',o+=`<td>${a(((P=x.third)==null?void 0:P.name)||"Sin tercero")}</td>`,o+=`<td style="mso-number-format:\\@">${a(((h=x.third)==null?void 0:h.doc_number)||"SIN DOC")}</td>`,o+=`<td class="text-center">${a(((j=x.third)==null?void 0:j.dv)||"—")}</td>`,o+=`<td class="text-center">${k(x.third)==="JURIDICA"?"J":"N"}</td>`,o+=`<td>${a(((O=x.third)==null?void 0:O.address)||"—")}</td>`,o+=`<td>${a(u.type)}</td>`,o+=`<td>${a(x.tx.number)}</td>`,o+=`<td class="text-center">${g(x.tx.date)}</td>`,o+=`<td style="mso-number-format:\\@">${a(x.crossDocRef||"—")}</td>`,o+=`<td>${a(((M=x.third)==null?void 0:M.city)||"—")}</td>`,o+=`<td class="text-right" style="${U}">${y(x.base)}</td>`,o+=`<td class="text-right">${y(x.rate)}%</td>`,o+=`<td class="text-right" style="${S}">${y(x.net)}</td>`,o+="</tr>"});const b=Number(u.totalValor||0)<0?"color: #dc2626;":"",G=Number(u.totalBase||0)<0?"color: #dc2626;":"";o+='<tr class="subtotal-row">',D?(o+="<td></td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${G}">${y(u.totalBase)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${b}">${y(u.totalValor)}</td>`):(o+="<td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${G}">${y(u.totalBase)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${b}">${y(u.totalValor)}</td>`),o+="</tr>"});const w=t.accountGroups.reduce((u,R)=>u+R.totalBase,0),E=t.accountGroups.reduce((u,R)=>u+R.totalValor,0),m=Number(E||0)<0?"color: #dc2626;":"",n=Number(w||0)<0?"color: #dc2626;":"";o+='<tr class="total-row">',D?(o+="<td>TOTAL GENERAL</td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${n}">${y(w)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${m}">${y(E)}</td>`):(o+="<td>TOTAL GENERAL</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${n}">${y(w)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${m}">${y(E)}</td>`),o+="</tr>",o+="</table></body></html>";const s=new Blob([o],{type:"application/vnd.ms-excel;charset=utf-8"}),e=URL.createObjectURL(s),i=document.createElement("a");i.href=e;const p=D?"reporte_iva_consolidado":"reporte_iva_detallado";i.download=`${p}_${d}_a_${T}.xls`,document.body.appendChild(i),i.click(),document.body.removeChild(i),URL.revokeObjectURL(e)}async function Po(){const t=window._ivaReportData;if(t)try{const r=ne();if(!r)return;const v=(t.reportType||"detallado")==="resumido",d=v?"portrait":"landscape",T=new r({orientation:d,unit:"pt",format:"letter"}),N=await Kt(),F=re(T,N,{title:v?"Informe Consolidado de IVA":"Informe Detallado de IVA",subtitles:[`Periodo: ${t.fromDate} a ${t.toDate}`,`IVA Generado: ${Z(t.netGen)} · IVA Descontable: ${Z(t.netDesc)}`,`Sugerencia de Liquidación: ${t.netSuggested>=0?"A Pagar":"Saldo a Favor"} ${Z(Math.abs(t.netSuggested))}`]}),g=[],l=s=>{if(s!=null&&s.person_type)return s.person_type;const e=((s==null?void 0:s.doc_number)||"").replace(/[^0-9]/g,"");return e.length>=9&&(e.startsWith("8")||e.startsWith("9"))?"JURIDICA":"NATURAL"};t.accountGroups.forEach(s=>{const e=v?10:13;g.push([{content:`${s.code} — ${s.name} (${s.type==="Generado"?"Pasivo / Generado":"Activo / Descontable"})`,colSpan:e,styles:{fontStyle:"bold",fillColor:[240,253,244],textColor:[15,23,42]}}]),v?s.aggregatedRows.forEach(I=>{var x,k,H,A,S;const b=l(I.third)==="JURIDICA"?"J":"N",G=Number(I.value||0)<0,B=Number(I.base||0)<0;g.push([((x=I.third)==null?void 0:x.name)||"Sin tercero",((k=I.third)==null?void 0:k.doc_number)||"SIN DOC",((H=I.third)==null?void 0:H.dv)||"—",b,((A=I.third)==null?void 0:A.address)||"—",s.type,((S=I.third)==null?void 0:S.city)||"—",B?{content:pt(I.base),styles:{textColor:[220,38,38]}}:Z(I.base),I.rate>0?`${I.rate}%`:"—",G?{content:pt(I.value),styles:{textColor:[220,38,38],fontStyle:"bold"}}:Z(I.value)])}):s.lines.forEach(I=>{var x,k,H,A,S;const b=l(I.third)==="JURIDICA"?"J":"N",G=Number(I.net||0)<0,B=Number(I.base||0)<0;g.push([((x=I.third)==null?void 0:x.name)||"Sin tercero",((k=I.third)==null?void 0:k.doc_number)||"SIN DOC",((H=I.third)==null?void 0:H.dv)||"—",b,((A=I.third)==null?void 0:A.address)||"—",s.type,I.tx.number,I.tx.date,I.crossDocRef||"—",((S=I.third)==null?void 0:S.city)||"—",B?{content:pt(I.base),styles:{textColor:[220,38,38]}}:Z(I.base),I.rate>0?`${I.rate}%`:"—",G?{content:pt(I.net),styles:{textColor:[220,38,38],fontStyle:"bold"}}:Z(I.net)])});const i=Number(s.totalValor||0)<0,p=Number(s.totalBase||0)<0,u=i?[220,38,38]:[17,24,39],R=p?[220,38,38]:[17,24,39];v?g.push([{content:`Total Cuenta ${s.code}:`,colSpan:7,styles:{halign:"right",fontStyle:"bold",fillColor:[250,250,250]}},{content:pt(s.totalBase),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:R}},{content:"",styles:{fillColor:[250,250,250]}},{content:pt(s.totalValor),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:u}}]):g.push([{content:`Total Cuenta ${s.code}:`,colSpan:10,styles:{halign:"right",fontStyle:"bold",fillColor:[250,250,250]}},{content:pt(s.totalBase),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:R}},{content:"",styles:{fillColor:[250,250,250]}},{content:pt(s.totalValor),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:u}}])});const f=t.accountGroups.reduce((s,e)=>s+e.totalBase,0),y=t.accountGroups.reduce((s,e)=>s+e.totalValor,0),o=Number(y||0)<0,L=Number(f||0)<0,_=o?[220,38,38]:[21,128,61],w=L?[220,38,38]:[15,23,42];v?g.push([{content:"TOTAL GENERAL:",colSpan:7,styles:{halign:"right",fontStyle:"bold",fillColor:[220,252,231]}},{content:pt(f),styles:{fontStyle:"bold",halign:"right",fillColor:[220,252,231],textColor:w}},{content:"",styles:{fillColor:[220,252,231]}},{content:pt(y),styles:{fontStyle:"bold",halign:"right",fillColor:[220,252,231],textColor:_}}]):g.push([{content:"TOTAL GENERAL:",colSpan:10,styles:{halign:"right",fontStyle:"bold",fillColor:[220,252,231]}},{content:pt(f),styles:{fontStyle:"bold",halign:"right",fillColor:[220,252,231],textColor:w}},{content:"",styles:{fillColor:[220,252,231]}},{content:pt(y),styles:{fontStyle:"bold",halign:"right",fillColor:[220,252,231],textColor:_}}]);const E=v?[["Nombre/Razón Social","Ident./Nit","DV","P.J./P.N.","Dirección","Tipo","Ciudad","Base Gravable","%","Valor"]]:[["Nombre/Razón Social","Ident./Nit","DV","P.J./P.N.","Dirección","Tipo","Documento","Fecha","NumExt","Ciudad","Base","%","Valor"]],m={};v?(m[0]={cellWidth:120},m[1]={cellWidth:65},m[2]={cellWidth:20,halign:"center"},m[3]={cellWidth:35,halign:"center"},m[4]={cellWidth:110},m[5]={cellWidth:50},m[6]={cellWidth:60},m[7]={cellWidth:60,halign:"right"},m[8]={cellWidth:30,halign:"right"},m[9]={cellWidth:60,halign:"right"}):(m[0]={cellWidth:100},m[1]={cellWidth:55},m[2]={cellWidth:18,halign:"center"},m[3]={cellWidth:25,halign:"center"},m[4]={cellWidth:80},m[5]={cellWidth:45},m[6]={cellWidth:60},m[7]={cellWidth:45,halign:"center"},m[8]={cellWidth:50},m[9]={cellWidth:55},m[10]={cellWidth:50,halign:"right"},m[11]={cellWidth:25,halign:"right"},m[12]={cellWidth:50,halign:"right"}),T.autoTable({startY:F.startY,head:E,body:g,theme:"plain",margin:{top:F.startY,left:F.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.2,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.4,lineWidth:{bottom:.25}},columnStyles:m,didDrawPage:s=>Zt(T,s.pageNumber)});const n=v?"reporte_iva_consolidado":"reporte_iva_detallado";T.save(`${n}_${t.fromDate}_a_${t.toDate}.pdf`)}catch(r){showToast(`Error al generar PDF: ${r.message}`,"error")}}async function Bo(){var r,c,v,d;const t=qt();if(t){t.innerHTML='<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Reporte de Retenciones...</div>';try{const[T,N,D,F]=await Promise.all([API.getSetting("report_ret_practicadas").catch(()=>"2330"),API.getSetting("report_ret_favor").catch(()=>"1355"),API.getSetting("report_ret_omit_thirds").catch(()=>""),pb.listAll("third_parties",{sort:"name"}).catch(()=>[])]),g=T||"2330",l=N||"1355",f=todayStr(),y=f.substring(0,8)+"01";t.innerHTML=`
      <div class="p-5 border-b space-y-4" style="border-color:#F3F4F6">
        <h4 class="font-bold text-lg text-gray-800" style="color:#0D2137"><i class="fas fa-percent mr-2 text-indigo-600"></i>Reporte de Retenciones en la Fuente</h4>
        
        <!-- Configuración de cuentas (Colapsable para no saturar) -->
        <details class="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden shadow-sm transition-all duration-200">
          <summary class="p-3 font-bold text-xs text-gray-700 cursor-pointer flex items-center justify-between select-none hover:bg-gray-100">
            <span class="flex items-center gap-1.5"><i class="fas fa-gears text-gray-500"></i>Configuración de Cuentas Contables y Omisiones Predeterminadas</span>
            <span class="text-[10px] text-gray-400 font-normal">Clic para expandir y configurar cuentas</span>
          </summary>
          <div class="p-4 border-t border-gray-200 text-xs space-y-3 bg-white">
            <span class="text-[10px] text-gray-400 block mb-1">Separa los códigos por comas</span>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="form-group">
                <label class="block font-bold text-gray-500 mb-1">Retenciones Practicadas (A Terceros / Pasivo)</label>
                <input id="ret-acc-prac" class="form-input text-xs w-full" value="${a(g)}" placeholder="Ej: 2330, 2365">
              </div>
              <div class="form-group">
                <label class="block font-bold text-gray-500 mb-1">Retenciones a Favor (Anticipos / Activo)</label>
                <input id="ret-acc-favor" class="form-input text-xs w-full" value="${a(l)}" placeholder="Ej: 135515, 1355">
              </div>
            </div>
            <div class="flex justify-end">
              <button class="btn btn-secondary btn-xs py-1" id="btn-save-ret-config"><i class="fas fa-floppy-disk mr-1"></i>Guardar Cuentas y Omisiones</button>
            </div>
          </div>
        </details>

        <!-- Filtros del Reporte en un Grid horizontal moderno -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 items-end">
          <div>
            <label class="text-xs font-semibold text-gray-500 block mb-1">Fecha Desde</label>
            <input type="date" id="ret-date-from" class="form-input w-full text-xs" style="height: 38px;" value="${y}" />
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500 block mb-1">Fecha Hasta</label>
            <input type="date" id="ret-date-to" class="form-input w-full text-xs" style="height: 38px;" value="${f}" />
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500 block mb-1">Tipo de Reporte</label>
            <select id="ret-report-type" class="form-input w-full text-xs" style="height: 38px; background-color: #fff; color: #0D2137;">
              <option value="resumido">Consolidado (Resumido)</option>
              <option value="detallado" selected>Detallado</option>
            </select>
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500 block mb-1">Tipo de Persona</label>
            <select id="ret-person-filter" class="form-input w-full text-xs" style="height: 38px; background-color: #fff; color: #0D2137;">
              <option value="ambos" selected>Ambos</option>
              <option value="natural">Persona Natural</option>
              <option value="juridica">Persona Jurídica</option>
            </select>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-primary flex-1 text-xs font-bold py-2 justify-center flex items-center" style="height: 38px;" id="btn-gen-ret"><i class="fas fa-play mr-1"></i>Generar</button>
            <button class="btn btn-outline text-xs py-2 justify-center flex items-center text-green-700 border-green-600 hover:bg-green-50" style="height: 38px;" id="btn-exp-ret" disabled title="Exportar a Excel"><i class="fas fa-file-excel"></i></button>
            <button class="btn btn-outline text-xs py-2 justify-center flex items-center text-red-700 border-red-600 hover:bg-red-50" style="height: 38px;" id="btn-pdf-ret" disabled title="Exportar a PDF"><i class="fas fa-file-pdf"></i></button>
          </div>
        </div>

        <!-- Omisión de Terceros y Entidades Territoriales (DIAN, Municipios para ReteICA, etc.) -->
        <div class="bg-gray-50/70 p-3 rounded-xl border border-gray-200/80 space-y-2.5">
          <div class="flex items-center justify-between">
            <label class="inline-flex items-center gap-2 cursor-pointer select-none text-xs text-gray-700 font-semibold">
              <input type="checkbox" id="ret-omit-dian" class="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" style="width:14px;height:14px" checked />
              <span>Omitir registros DIAN (NIT 800197268)</span>
            </label>
            <span class="text-[10px] text-gray-400 hidden sm:inline"><i class="fas fa-info-circle mr-1"></i>Excluye pagos de liquidación a entes recaudadores</span>
          </div>

          <div>
            <label class="block text-xs font-semibold text-gray-700 mb-1">
              <i class="fas fa-building-columns text-indigo-600 mr-1"></i>Omitir Terceros / Municipios (ej: Pagos de ReteICA al Municipio, Alcaldías o Entidades Territoriales)
            </label>
            <div class="relative">
              <div id="ret-omit-thirds-container" class="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-gray-300 rounded-lg min-h-[38px] cursor-text focus-within:ring-2 focus-within:ring-indigo-400 focus-within:border-indigo-400 transition">
                <input type="text" id="ret-omit-thirds-search" class="border-none outline-none text-xs flex-1 min-w-[180px] bg-transparent p-1 text-gray-700 placeholder-gray-400" placeholder="Buscar por nombre o NIT/cédula para omitir..." />
              </div>
              <input type="hidden" id="ret-omit-thirds" value="${a(D||"")}" />
              <div id="ret-omit-thirds-results" class="absolute z-50 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-56 overflow-y-auto hidden"></div>
            </div>
            <p class="text-[10px] text-gray-400 mt-1">Los movimientos asociados a estos terceros serán excluidos del reporte. Haz clic en "Guardar Cuentas y Omisiones" si deseas conservarlos como omisión predeterminada.</p>
          </div>
        </div>
      </div>
      <div id="ret-results" class="p-5 text-sm text-center text-gray-400">Configura los filtros y haz clic en Generar.</div>`,Pa({containerId:"ret-omit-thirds-container",inputId:"ret-omit-thirds-search",hiddenId:"ret-omit-thirds",resultsId:"ret-omit-thirds-results",thirdParties:F,themeColor:"indigo"}),(r=$("#btn-save-ret-config"))==null||r.addEventListener("click",async()=>{const o=getInputVal("ret-acc-prac").trim(),L=getInputVal("ret-acc-favor").trim(),_=getInputVal("ret-omit-thirds").trim();try{await Promise.all([API.setSetting("report_ret_practicadas",o),API.setSetting("report_ret_favor",L),API.setSetting("report_ret_omit_thirds",_)]),showToast("Configuración guardada (cuentas y omisiones predeterminadas).","success")}catch(w){showToast(`Error al guardar configuración: ${w.message}`,"error")}}),(c=$("#btn-gen-ret"))==null||c.addEventListener("click",ro),(v=$("#btn-exp-ret"))==null||v.addEventListener("click",Mo),(d=$("#btn-pdf-ret"))==null||d.addEventListener("click",Ro)}catch(T){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(T.message)}</div>`}}}async function ro(){var D,F,g,l,f;const t=getInputVal("ret-date-from"),r=getInputVal("ret-date-to"),c=getInputVal("ret-report-type")||"detallado",v=getInputVal("ret-person-filter")||"ambos",d=((D=document.getElementById("ret-omit-dian"))==null?void 0:D.checked)??!1,T=(getInputVal("ret-omit-thirds")||"").split(",").map(y=>y.trim()).filter(Boolean);if(!t||!r)return showToast("Por favor selecciona las fechas Desde y Hasta.","warning");const N=$("#ret-results");if(N){N.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Reporte de Retenciones...</div>';try{const y=getInputVal("ret-acc-prac").split(",").map(q=>q.trim()).filter(Boolean),o=getInputVal("ret-acc-favor").split(",").map(q=>q.trim()).filter(Boolean),L=[...y,...o];let _="";L.length>0&&(_=" && ("+L.map(q=>`account_id.code ~ "${q}"`).join(" || ")+")");const w=localStorage.getItem("active_branch_id")||"TODAS",E=localStorage.getItem("active_cost_center_id")||"TODOS";let m="";w&&w!=="TODAS"&&w!=="ALL"&&(m+=` && (branch_id = "${w}" || tx_id.branch_id = "${w}")`),E&&E!=="TODOS"&&E!=="ALL"&&(m+=` && cost_center_id = "${E}"`);const n=`tx_id.status="active" && tx_id.date >= "${t}" && tx_id.date <= "${r} 23:59:59"${_}${m}`,[s,e]=await Promise.all([pb.listAll("tx_lines",{filter:n,expand:"account_id,tx_id"}),pb.listAll("third_parties")]),i=Object.fromEntries(e.map(q=>[q.id,q])),p=new Set(T),u=new Set,R=[];d&&R.push("DIAN (800197268)");for(const q of T){const C=e.find(Y=>Y.id===q||String(Y.doc_number||"")===q);C?(R.push(`${C.name} (${C.doc_number}${C.dv?"-"+C.dv:""})`),C.doc_number&&u.add(String(C.doc_number).replace(/[^0-9]/g,""))):(R.push(q),u.add(q.replace(/[^0-9]/g,"")))}const I=[...new Set(s.map(q=>q.tx_id))],b=new Map;if(I.length>0){const q=[];for(let st=0;st<I.length;st+=50)q.push(I.slice(st,st+50));const Y=q.map(st=>{const tt=st.map(at=>`tx_id="${at}"`).join(" || ")+' && cross_doc_ref != ""';return pb.listAll("tx_lines",{filter:tt,fields:"tx_id,cross_doc_ref"})}),K=(await Promise.all(Y)).flat();for(const st of K)st.cross_doc_ref&&b.set(st.tx_id,st.cross_doc_ref)}const G=q=>{if(q!=null&&q.person_type)return q.person_type;const C=((q==null?void 0:q.doc_number)||"").replace(/[^0-9]/g,"");return C.length>=9&&(C.startsWith("8")||C.startsWith("9"))?"JURIDICA":"NATURAL"},B=[],x=[],k=(q,C)=>{var at;let Y=Number(q.ret_rate||0);const Q=(at=q.expand)==null?void 0:at.account_id,K=(Q==null?void 0:Q.code)||"";Y<=0&&(Q&&(K.startsWith("2365")&&Number(Q.ret_rate_reterenta||0)>0?Y=Number(Q.ret_rate_reterenta):K.startsWith("2367")&&Number(Q.ret_rate_reteiva||0)>0?Y=Number(Q.ret_rate_reteiva):K.startsWith("2368")&&Number(Q.ret_rate_reteica||0)>0?Y=Number(Q.ret_rate_reteica):K.startsWith("1355")&&Number(Q.ret_rate_reterenta||0)>0&&(Y=Number(Q.ret_rate_reterenta))),Y<=0&&(K.startsWith("2365")||K.startsWith("1355")?Y=3.5:K.startsWith("2367")?Y=15:K.startsWith("2368")?Y=.414:Y=0));let st=Number(q.ret_base||0);const tt=Math.abs(C);return(st<=.01||Math.abs(st-tt)<.05)&&(st=Y>0?tt/(Y/100):tt),st=Math.round(st*100)/100,C<0?st=-Math.abs(st):C>0&&(st=Math.abs(st)),{rate:Y,base:st}};for(const q of s){const C=(F=q.expand)==null?void 0:F.tx_id;if(!C||C.status!=="active"||!C.date||C.date<t||C.date>r)continue;const Y=q.third_party_id||C.third_party_id,Q=Y?i[Y]:null;if(d&&(Q!=null&&Q.doc_number)&&String(Q.doc_number).replace(/[^0-9]/g,"")==="800197268")continue;if(p.size>0){if(Y&&p.has(Y))continue;if(Q!=null&&Q.doc_number){const at=String(Q.doc_number).replace(/[^0-9]/g,"");if(u.has(at)||p.has(String(Q.doc_number).trim()))continue}}const K=G(Q);if(v==="natural"&&K!=="NATURAL"||v==="juridica"&&K!=="JURIDICA")continue;const st=((l=(g=q.expand)==null?void 0:g.account_id)==null?void 0:l.code)||"",tt=q.cross_doc_ref||b.get(q.tx_id)||"";if(qe(st,y)){const at=Number(q.credit||0)-Number(q.debit||0),{rate:it,base:xt}=k(q,at);B.push({line:q,tx:C,third:Q,rate:it,base:xt,net:at,type:"Practicada",crossDocRef:tt})}else if(qe(st,o)){const at=Number(q.debit||0)-Number(q.credit||0),{rate:it,base:xt}=k(q,at);x.push({line:q,tx:C,third:Q,rate:it,base:xt,net:at,type:"A Favor",crossDocRef:tt})}}const H=B.reduce((q,C)=>q+Number(C.line.debit||0),0),A=B.reduce((q,C)=>q+Number(C.line.credit||0),0),S=B.reduce((q,C)=>q+C.base,0),U=A-H,P=x.reduce((q,C)=>q+Number(C.line.debit||0),0),h=x.reduce((q,C)=>q+Number(C.line.credit||0),0),j=x.reduce((q,C)=>q+C.base,0),O=P-h,M=U-O,V=new Map,J=q=>{var Q,K,st,tt;const C=((K=(Q=q.line.expand)==null?void 0:Q.account_id)==null?void 0:K.code)||"",Y=((tt=(st=q.line.expand)==null?void 0:st.account_id)==null?void 0:tt.name)||"";V.has(C)||V.set(C,{code:C,name:Y,type:q.type,lines:[],totalBase:0,totalValor:0}),V.get(C).lines.push(q)};B.forEach(J),x.forEach(J);const ot=[...V.keys()].sort();ot.forEach(q=>{const C=V.get(q);if(c==="resumido"){const Y=new Map;C.lines.forEach(Q=>{var at;const st=`${((at=Q.third)==null?void 0:at.id)||"SIN_TERCERO"}_${Q.rate}`;Y.has(st)||Y.set(st,{third:Q.third,rate:Q.rate,base:0,value:0});const tt=Y.get(st);tt.base+=Q.base,tt.value+=Q.net}),C.aggregatedRows=[...Y.values()].sort((Q,K)=>{var st,tt;return(((st=Q.third)==null?void 0:st.name)||"").localeCompare(((tt=K.third)==null?void 0:tt.name)||"")}),C.totalBase=C.aggregatedRows.reduce((Q,K)=>Q+K.base,0),C.totalValor=C.aggregatedRows.reduce((Q,K)=>Q+K.value,0)}else C.lines.sort((Y,Q)=>Y.tx.date.localeCompare(Q.tx.date)),C.totalBase=C.lines.reduce((Y,Q)=>Y+Q.base,0),C.totalValor=C.lines.reduce((Y,Q)=>Y+Q.net,0)});let et="",ut="",X="";M>0?(et="bg-red-50 border-red-200 text-red-700",ut="fa-circle-exclamation",X=`Sugerencia de Pago (A Pagar): ${fmt(M)}`):M<0?(et="bg-green-50 border-green-200 text-green-700",ut="fa-circle-check",X=`Saldo a Favor (Anticipo): ${fmt(Math.abs(M))}`):(et="bg-gray-50 border-gray-200 text-gray-700",ut="fa-circle-info",X="Retenciones Netas Balanceadas: $0");let nt="";if(!ot.length)nt=`
        <div class="p-8 text-center text-gray-400 bg-white rounded-2xl border" style="border-color:#E5E7EB">
          <i class="fas fa-folder-open text-3xl mb-2 text-gray-300 block"></i>
          No hay movimientos de Retenciones que coincidan con los filtros seleccionados en este período.
        </div>`;else{const q=c==="resumido",C=ot.reduce((Q,K)=>{var st;return Q+(((st=V.get(K))==null?void 0:st.totalBase)||0)},0),Y=ot.reduce((Q,K)=>{var st;return Q+(((st=V.get(K))==null?void 0:st.totalValor)||0)},0);nt=`
        <div class="bg-white rounded-2xl border overflow-hidden shadow-sm animate-fade-in" style="border-color:#E5E7EB">
          <div class="bg-gray-50 px-4 py-3 border-b flex items-center justify-between" style="border-color:#E5E7EB">
            <h5 class="font-bold text-gray-700 flex items-center gap-2">
              <i class="fas fa-list text-indigo-600"></i>
              <span>Listado de Retenciones en la Fuente - ${q?"Consolidado (Resumido)":"Detallado"}</span>
            </h5>
            <span class="text-xs bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full font-medium">
              ${q?`${ot.length} cuentas agrupadas`:`${B.length+x.length} registros`}
            </span>
          </div>
          <div class="overflow-x-auto">
            <table class="data-table w-full text-xs text-left border-collapse">
              <thead>
                <tr class="bg-gray-100 text-gray-700 uppercase text-[10px] tracking-wider border-b border-gray-200 select-none">
                  <th class="p-3">Nombre/Razón Social</th>
                  <th class="p-3">Ident./Nit</th>
                  <th class="p-3 text-center">DV</th>
                  <th class="p-3 text-center">P.J./P.N.</th>
                  <th class="p-3">Dirección</th>
                  ${q?"":'<th class="p-3">Documento</th><th class="p-3 text-center">Fecha</th><th class="p-3">NumExterno</th>'}
                  <th class="p-3">Ciudad</th>
                  <th class="p-3 text-right">Base Gravable</th>
                  <th class="p-3 text-right">%</th>
                  <th class="p-3 text-right">Valor</th>
                </tr>
              </thead>
              <tbody>
                ${ot.map(Q=>{const K=V.get(Q),st=`
                    <tr class="bg-indigo-50/50">
                      <td colspan="${q?9:12}" class="p-2.5 font-bold text-indigo-900 border-b border-indigo-100/80 text-xs">
                        <i class="fas fa-folder-tree text-indigo-500 mr-1.5"></i>
                        ${a(Q)} — ${a(K.name)} 
                        <span class="badge ${K.type==="Practicada"?"badge-orange":"badge-green"} ml-2" style="font-size: 9px; padding: 1px 6px;">${a(K.type)}</span>
                      </td>
                    </tr>`;let tt="";q?tt=K.aggregatedRows.map(dt=>{var Wt,Ht,Xt,Ct,he;const St=Number(dt.value||0)<0,Pt=Number(dt.base||0)<0,At=St?"bg-rose-50/15 hover:bg-rose-50/30":"hover:bg-gray-50/50",wt=St?"text-rose-600 font-bold bg-rose-50/70 border border-rose-200/60 rounded px-1.5 py-0.5 inline-block":"text-indigo-950 font-bold",ht=Pt?"text-rose-600 font-semibold":"text-gray-700 font-semibold";return`
                      <tr class="${At} transition-colors border-b border-gray-100">
                        <td class="p-3 font-medium text-gray-800">${a(((Wt=dt.third)==null?void 0:Wt.name)||"Sin tercero")}</td>
                        <td class="p-3 font-mono text-gray-600">${a(((Ht=dt.third)==null?void 0:Ht.doc_number)||"SIN DOC")}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${a(((Xt=dt.third)==null?void 0:Xt.dv)||"—")}</td>
                        <td class="p-3 text-center font-semibold text-gray-700">${G(dt.third)==="JURIDICA"?"J":"N"}</td>
                        <td class="p-3 text-gray-600">${a(((Ct=dt.third)==null?void 0:Ct.address)||"—")}</td>
                        <td class="p-3 text-gray-600">${a(((he=dt.third)==null?void 0:he.city)||"—")}</td>
                        <td class="p-3 text-right font-mono ${ht}">${fmt(dt.base)}</td>
                        <td class="p-3 text-right font-mono text-gray-600">${dt.rate>0?`${dt.rate}%`:"—"}</td>
                        <td class="p-3 text-right font-mono"><span class="${wt}">${fmt(dt.value)}</span></td>
                      </tr>`}).join(""):tt=K.lines.map(dt=>{var Xt,Ct,he,be,ye,ve;const St=Number(dt.net||0)<0,Pt=Number(dt.base||0)<0,At=St?"bg-rose-50/20 hover:bg-rose-50/40":"hover:bg-gray-50/50",wt=St?"text-rose-600 font-bold bg-rose-50/80 border border-rose-200/80 rounded px-1.5 py-0.5 inline-block":"text-indigo-950 font-bold",ht=Pt?"text-rose-600 font-semibold":"text-gray-700 font-semibold",Ht=(((Xt=dt.tx)==null?void 0:Xt.number)||"").toUpperCase().startsWith("NC")||St?'<span class="badge bg-rose-100 text-rose-700 border border-rose-200 font-bold text-[9px] ml-1.5" title="Devolución o Nota que resta valor">NC</span>':"";return`
                      <tr class="${At} transition-colors border-b border-gray-100">
                        <td class="p-3 font-medium text-gray-800">${a(((Ct=dt.third)==null?void 0:Ct.name)||"Sin tercero")}</td>
                        <td class="p-3 font-mono text-gray-600">${a(((he=dt.third)==null?void 0:he.doc_number)||"SIN DOC")}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${a(((be=dt.third)==null?void 0:be.dv)||"—")}</td>
                        <td class="p-3 text-center font-semibold text-gray-700">${G(dt.third)==="JURIDICA"?"J":"N"}</td>
                        <td class="p-3 text-gray-600">${a(((ye=dt.third)==null?void 0:ye.address)||"—")}</td>
                        <td class="p-3 font-mono text-blue-900 font-semibold flex items-center">${a(dt.tx.number)}${Ht}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${a(dt.tx.date)}</td>
                        <td class="p-3 font-mono text-gray-600">${a(dt.crossDocRef||"—")}</td>
                        <td class="p-3 text-gray-600">${a(((ve=dt.third)==null?void 0:ve.city)||"—")}</td>
                        <td class="p-3 text-right font-mono ${ht}">${fmt(dt.base)}</td>
                        <td class="p-3 text-right font-mono text-gray-600">${dt.rate>0?`${dt.rate}%`:"—"}</td>
                        <td class="p-3 text-right font-mono"><span class="${wt}">${fmt(dt.net)}</span></td>
                      </tr>`}).join("");const at=K.totalValor<0?"text-rose-600 font-bold":"text-indigo-900",it=K.totalBase<0?"text-rose-600 font-bold":"text-gray-800",xt=`
                    <tr class="bg-gray-50/80 border-b border-gray-200 font-bold text-gray-700">
                      <td colspan="${q?6:9}" class="p-3 text-right">Subtotal Cuenta ${Q}:</td>
                      <td class="p-3 text-right font-mono ${it}">${fmt(K.totalBase)}</td>
                      <td></td>
                      <td class="p-3 text-right font-mono ${at}">${fmt(K.totalValor)}</td>
                    </tr>`;return st+tt+xt}).join("")}
              </tbody>
              <tfoot>
                <!-- Totalizador general en la tabla -->
                <tr class="bg-indigo-100/20 border-t-2 border-indigo-200 font-extrabold text-gray-800">
                  <td colspan="${q?6:9}" class="p-3 text-right text-xs uppercase">Base Total / Neto Reportado:</td>
                  <td class="p-3 text-right font-mono text-gray-900 text-xs">${fmt(C)}</td>
                  <td></td>
                  <td class="p-3 text-right font-mono text-xs ${Y<0?"text-rose-600":"text-indigo-950"}">${fmt(Y)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>`}N.innerHTML=`
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-left">
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase">Retenciones Practicadas (A Terceros)</p>
          <p class="text-2xl font-bold mt-1 text-gray-800">${fmt(U)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Créditos: ${fmt(A)} · Débitos: ${fmt(H)}</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase">Retenciones a Favor (Anticipos)</p>
          <p class="text-2xl font-bold mt-1 text-gray-800">${fmt(O)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Débitos: ${fmt(P)} · Créditos: ${fmt(h)}</p>
        </div>
        <div class="rounded-2xl border p-4 shadow-sm flex flex-col justify-between ${et}" style="border-width:1px">
          <div>
            <p class="text-xs font-bold uppercase opacity-80">Sugerencia de Liquidación</p>
            <p class="text-2xl font-bold mt-1">${M>=0?fmt(M):fmt(Math.abs(M))}</p>
          </div>
          <div class="flex items-center justify-between gap-2 mt-2">
            <p class="text-xs font-semibold flex items-center gap-1"><i class="fas ${ut}"></i> ${X}</p>
            ${M>0&&can("canWrite")?'<button class="btn btn-secondary btn-xs py-1" id="btn-pay-retenciones"><i class="fas fa-money-bill-wave mr-1"></i>Pagar</button>':""}
          </div>
        </div>
      </div>
      ${R.length>0?`
        <div class="mb-4 px-4 py-2.5 bg-indigo-50/80 border border-indigo-200/90 rounded-xl text-xs text-indigo-900 flex items-center justify-between shadow-sm">
          <div class="flex items-center gap-2">
            <i class="fas fa-filter-circle-xmark text-indigo-600 text-sm"></i>
            <div>
              <span class="font-bold">Terceros / Entidades Omitidas:</span>
              <span class="text-indigo-800 ml-1 font-medium">${a(R.join(" · "))}</span>
            </div>
          </div>
          <span class="text-[10px] bg-indigo-200/70 text-indigo-900 px-2.5 py-0.5 rounded-full font-semibold">${R.length} omitido${R.length>1?"s":""}</span>
        </div>
      `:""}
      ${nt}
    `,window._retReportData={fromDate:t,toDate:r,reportType:c,personFilter:v,pracPrefixes:y,favorPrefixes:o,pracLines:B,favorLines:x,accountGroups:ot.map(q=>V.get(q)),netPrac:U,netFavor:O,netSuggested:M,sumPracBase:S,sumFavorBase:j,omittedNames:R};const z=$("#btn-exp-ret"),W=$("#btn-pdf-ret");z&&(z.disabled=!1),W&&(W.disabled=!1),(f=$("#btn-pay-retenciones"))==null||f.addEventListener("click",()=>window._openPayRetencionesModal())}catch(y){N.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${a(y.message)}</div>`}}}async function Mo(){const t=window._retReportData;if(!t)return;const r=await Kt(),c=r.companyName||"EMPRESA",v=r.companyNit||"N/A",d=t.fromDate,T=t.toDate,D=t.reportType==="resumido",F=d.substring(0,4),g=u=>{if(!u)return"";const R=u.split("-");if(R.length<3)return u;const I=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],b=parseInt(R[1],10)-1;return`${I[b]||R[1]}-${R[2]}-${R[0]}`},l=g(d),f=g(T),y=u=>{if(u==null||isNaN(u))return"0";const R=Math.round(u*100)/100;return String(R).replace(".",",")};let o='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';o+=`<head><meta charset="utf-8"/><style>
    table { border-collapse: collapse; font-family: Arial, sans-serif; font-size: 10pt; }
    td { padding: 4px; vertical-align: middle; }
    .header-company { font-size: 11pt; font-weight: bold; }
    .header-nit { font-size: 10pt; font-weight: bold; }
    .header-title { font-size: 12pt; font-weight: bold; color: #0D2137; text-align: left; }
    .header-subtitle { font-size: 10pt; font-weight: bold; color: #4B5563; }
    .th-col { background-color: #E6E6E6; font-weight: bold; border: 0.5pt solid #CCCCCC; padding: 5px; text-align: left; }
    .account-row td { font-weight: bold; background-color: #F3F4F6; border: 0.5pt solid #D1D5DB; }
    .data-row td { border: 0.5pt solid #E5E7EB; }
    .subtotal-row td { font-weight: bold; border-top: 0.5pt solid #000; border-bottom: 0.5pt double #000; }
    .total-row td { font-weight: bold; background-color: #EEF2FF; border-top: 1.5pt solid #4F46E5; border-bottom: 2pt double #4F46E5; }
    .text-right { text-align: right; }
    .text-center { text-align: center; }
  </style></head><body>`,o+="<table>",o+=`<tr><td class="header-company" colspan="9">${a(c.toUpperCase())}</td></tr>`,o+=`<tr><td class="header-nit" colspan="9">NIT. ${a(v)}</td></tr>`,o+='<tr><td colspan="9"></td></tr>',o+=`<tr><td class="header-title" colspan="9">${D?"INFORME CONSOLIDADO DE RETENCION EN LA FUENTE":"INFORME DETALLADO DE RETENCION EN LA FUENTE"}</td></tr>`,o+=`<tr><td class="header-subtitle" colspan="9">POR EL AÑO GRAVABLE DE ${F}</td></tr>`,o+=`<tr><td class="header-subtitle" colspan="9">Desde ${l} Hasta ${f}</td></tr>`,t.omittedNames&&t.omittedNames.length>0&&(o+=`<tr><td class="header-subtitle" colspan="9" style="color: #4F46E5;">Terceros Omitidos: ${a(t.omittedNames.join(" · "))}</td></tr>`),o+='<tr><td colspan="9"></td></tr>';const _=D?["Nombre/Razón Social","Ident./Nit","DigVer","P. Jurídica/P. Natural","Dirección","Ciudad","Base","%","Valor"]:["Nombre/Razón Social","Ident./Nit","DigVer","P. Jurídica/P. Natural","Dirección","Documento","Fecha","NumExterno","Ciudad","Base","%","Valor"];o+="<tr>",_.forEach(u=>{o+=`<td class="th-col">${a(u)}</td>`}),o+="</tr>",t.accountGroups.forEach(u=>{var B;const R=((B=u.lines[0])==null?void 0:B.rate)>0?u.lines[0].rate:0,I=R>0?`${R.toFixed(2)} %`.replace(".",","):"";o+='<tr class="account-row">',o+=`<td>${a(u.code)} - ${a(u.name)}</td>`,o+=`<td>${a(I)}</td>`;for(let x=2;x<_.length;x++)o+="<td></td>";o+="</tr>",D?u.aggregatedRows.forEach(x=>{var P,h,j,O,M;const k=V=>{if(V!=null&&V.person_type)return V.person_type;const J=((V==null?void 0:V.doc_number)||"").replace(/[^0-9]/g,"");return J.length>=9&&(J.startsWith("8")||J.startsWith("9"))?"JURIDICA":"NATURAL"},H=Number(x.value||0)<0,A=Number(x.base||0)<0,S=H?"color: #dc2626; font-weight: bold;":"",U=A?"color: #dc2626;":"";o+='<tr class="data-row">',o+=`<td>${a(((P=x.third)==null?void 0:P.name)||"Sin tercero")}</td>`,o+=`<td style="mso-number-format:\\@">${a(((h=x.third)==null?void 0:h.doc_number)||"SIN DOC")}</td>`,o+=`<td class="text-center">${a(((j=x.third)==null?void 0:j.dv)||"—")}</td>`,o+=`<td class="text-center">${k(x.third)==="JURIDICA"?"J":"N"}</td>`,o+=`<td>${a(((O=x.third)==null?void 0:O.address)||"—")}</td>`,o+=`<td>${a(((M=x.third)==null?void 0:M.city)||"—")}</td>`,o+=`<td class="text-right" style="${U}">${y(x.base)}</td>`,o+=`<td class="text-right">${y(x.rate)}%</td>`,o+=`<td class="text-right" style="${S}">${y(x.value)}</td>`,o+="</tr>"}):u.lines.forEach(x=>{var P,h,j,O,M;const k=V=>{if(V!=null&&V.person_type)return V.person_type;const J=((V==null?void 0:V.doc_number)||"").replace(/[^0-9]/g,"");return J.length>=9&&(J.startsWith("8")||J.startsWith("9"))?"JURIDICA":"NATURAL"},H=Number(x.net||0)<0,A=Number(x.base||0)<0,S=H?"color: #dc2626; font-weight: bold;":"",U=A?"color: #dc2626;":"";o+='<tr class="data-row">',o+=`<td>${a(((P=x.third)==null?void 0:P.name)||"Sin tercero")}</td>`,o+=`<td style="mso-number-format:\\@">${a(((h=x.third)==null?void 0:h.doc_number)||"SIN DOC")}</td>`,o+=`<td class="text-center">${a(((j=x.third)==null?void 0:j.dv)||"—")}</td>`,o+=`<td class="text-center">${k(x.third)==="JURIDICA"?"J":"N"}</td>`,o+=`<td>${a(((O=x.third)==null?void 0:O.address)||"—")}</td>`,o+=`<td>${a(x.tx.number)}</td>`,o+=`<td class="text-center">${g(x.tx.date)}</td>`,o+=`<td style="mso-number-format:\\@">${a(x.crossDocRef||"—")}</td>`,o+=`<td>${a(((M=x.third)==null?void 0:M.city)||"—")}</td>`,o+=`<td class="text-right" style="${U}">${y(x.base)}</td>`,o+=`<td class="text-right">${y(x.rate)}%</td>`,o+=`<td class="text-right" style="${S}">${y(x.net)}</td>`,o+="</tr>"});const b=Number(u.totalValor||0)<0?"color: #dc2626;":"",G=Number(u.totalBase||0)<0?"color: #dc2626;":"";o+='<tr class="subtotal-row">',D?(o+="<td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${G}">${y(u.totalBase)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${b}">${y(u.totalValor)}</td>`):(o+="<td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${G}">${y(u.totalBase)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${b}">${y(u.totalValor)}</td>`),o+="</tr>"});const w=t.accountGroups.reduce((u,R)=>u+R.totalBase,0),E=t.accountGroups.reduce((u,R)=>u+R.totalValor,0),m=Number(E||0)<0?"color: #dc2626;":"",n=Number(w||0)<0?"color: #dc2626;":"";o+='<tr class="total-row">',D?(o+="<td>TOTAL GENERAL</td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${n}">${y(w)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${m}">${y(E)}</td>`):(o+="<td>TOTAL GENERAL</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${n}">${y(w)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${m}">${y(E)}</td>`),o+="</tr>",o+="</table></body></html>";const s=new Blob([o],{type:"application/vnd.ms-excel;charset=utf-8"}),e=URL.createObjectURL(s),i=document.createElement("a");i.href=e;const p=D?"reporte_retenciones_consolidado":"reporte_retenciones_detallado";i.download=`${p}_${d}_a_${T}.xls`,document.body.appendChild(i),i.click(),document.body.removeChild(i),URL.revokeObjectURL(e)}async function Ro(){const t=window._retReportData;if(t)try{const r=ne();if(!r)return;const v=(t.reportType||"detallado")==="resumido",d=v?"portrait":"landscape",T=new r({orientation:d,unit:"pt",format:"letter"}),N=await Kt(),D=v?"Informe Consolidado de Retención en la Fuente":"Informe Detallado de Retención en la Fuente",F=[`Periodo: ${t.fromDate} a ${t.toDate}`,`Retenciones Practicadas: ${Z(t.netPrac)} · Retenciones a Favor: ${Z(t.netFavor)}`,`Sugerencia de Liquidación: ${t.netSuggested>=0?"A Pagar":"Saldo a Favor"} ${Z(Math.abs(t.netSuggested))}`];t.omittedNames&&t.omittedNames.length>0&&F.push(`Terceros Omitidos: ${t.omittedNames.join(" · ")}`);const g=re(T,N,{title:D,subtitles:F}),l=[],f=e=>{if(e!=null&&e.person_type)return e.person_type;const i=((e==null?void 0:e.doc_number)||"").replace(/[^0-9]/g,"");return i.length>=9&&(i.startsWith("8")||i.startsWith("9"))?"JURIDICA":"NATURAL"};t.accountGroups.forEach(e=>{const i=v?9:12;l.push([{content:`${e.code} — ${e.name} (${e.type==="Practicada"?"Pasivo / Practicada":"Activo / A Favor"})`,colSpan:i,styles:{fontStyle:"bold",fillColor:[240,244,255],textColor:[15,23,42]}}]),v?e.aggregatedRows.forEach(b=>{var k,H,A,S,U;const G=f(b.third)==="JURIDICA"?"J":"N",B=Number(b.value||0)<0,x=Number(b.base||0)<0;l.push([((k=b.third)==null?void 0:k.name)||"Sin tercero",((H=b.third)==null?void 0:H.doc_number)||"SIN DOC",((A=b.third)==null?void 0:A.dv)||"—",G,((S=b.third)==null?void 0:S.address)||"—",((U=b.third)==null?void 0:U.city)||"—",x?{content:pt(b.base),styles:{textColor:[220,38,38]}}:Z(b.base),b.rate>0?`${b.rate}%`:"—",B?{content:pt(b.value),styles:{textColor:[220,38,38],fontStyle:"bold"}}:Z(b.value)])}):e.lines.forEach(b=>{var k,H,A,S,U;const G=f(b.third)==="JURIDICA"?"J":"N",B=Number(b.net||0)<0,x=Number(b.base||0)<0;l.push([((k=b.third)==null?void 0:k.name)||"Sin tercero",((H=b.third)==null?void 0:H.doc_number)||"SIN DOC",((A=b.third)==null?void 0:A.dv)||"—",G,((S=b.third)==null?void 0:S.address)||"—",b.tx.number,b.tx.date,b.crossDocRef||"—",((U=b.third)==null?void 0:U.city)||"—",x?{content:pt(b.base),styles:{textColor:[220,38,38]}}:Z(b.base),b.rate>0?`${b.rate}%`:"—",B?{content:pt(b.net),styles:{textColor:[220,38,38],fontStyle:"bold"}}:Z(b.net)])});const p=Number(e.totalValor||0)<0,u=Number(e.totalBase||0)<0,R=p?[220,38,38]:[17,24,39],I=u?[220,38,38]:[17,24,39];v?l.push([{content:`Total Cuenta ${e.code}:`,colSpan:6,styles:{halign:"right",fontStyle:"bold",fillColor:[250,250,250]}},{content:pt(e.totalBase),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:I}},{content:"",styles:{fillColor:[250,250,250]}},{content:pt(e.totalValor),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:R}}]):l.push([{content:`Total Cuenta ${e.code}:`,colSpan:9,styles:{halign:"right",fontStyle:"bold",fillColor:[250,250,250]}},{content:pt(e.totalBase),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:I}},{content:"",styles:{fillColor:[250,250,250]}},{content:pt(e.totalValor),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:R}}])});const y=t.accountGroups.reduce((e,i)=>e+i.totalBase,0),o=t.accountGroups.reduce((e,i)=>e+i.totalValor,0),L=Number(o||0)<0,_=Number(y||0)<0,w=L?[220,38,38]:[49,46,129],E=_?[220,38,38]:[15,23,42];v?l.push([{content:"TOTAL GENERAL:",colSpan:6,styles:{halign:"right",fontStyle:"bold",fillColor:[238,242,255]}},{content:pt(y),styles:{fontStyle:"bold",halign:"right",fillColor:[238,242,255],textColor:E}},{content:"",styles:{fillColor:[238,242,255]}},{content:pt(o),styles:{fontStyle:"bold",halign:"right",fillColor:[238,242,255],textColor:w}}]):l.push([{content:"TOTAL GENERAL:",colSpan:9,styles:{halign:"right",fontStyle:"bold",fillColor:[238,242,255]}},{content:pt(y),styles:{fontStyle:"bold",halign:"right",fillColor:[238,242,255],textColor:E}},{content:"",styles:{fillColor:[238,242,255]}},{content:pt(o),styles:{fontStyle:"bold",halign:"right",fillColor:[238,242,255],textColor:w}}]);const m=v?[["Nombre/Razón Social","Ident./Nit","DV","P.J./P.N.","Dirección","Ciudad","Base Gravable","%","Valor"]]:[["Nombre/Razón Social","Ident./Nit","DV","P.J./P.N.","Dirección","Documento","Fecha","NumExt","Ciudad","Base","%","Valor"]],n={};v?(n[0]={cellWidth:150},n[1]={cellWidth:70},n[2]={cellWidth:25,halign:"center"},n[3]={cellWidth:35,halign:"center"},n[4]={cellWidth:130},n[5]={cellWidth:70},n[6]={cellWidth:65,halign:"right"},n[7]={cellWidth:35,halign:"right"},n[8]={cellWidth:65,halign:"right"}):(n[0]={cellWidth:110},n[1]={cellWidth:55},n[2]={cellWidth:20,halign:"center"},n[3]={cellWidth:25,halign:"center"},n[4]={cellWidth:90},n[5]={cellWidth:65},n[6]={cellWidth:50,halign:"center"},n[7]={cellWidth:55},n[8]={cellWidth:60},n[9]={cellWidth:55,halign:"right"},n[10]={cellWidth:25,halign:"right"},n[11]={cellWidth:55,halign:"right"}),T.autoTable({startY:g.startY,head:m,body:l,theme:"plain",margin:{top:g.startY,left:g.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.2,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.4,lineWidth:{bottom:.25}},columnStyles:n,didDrawPage:e=>Zt(T,e.pageNumber)});const s=v?"reporte_retenciones_consolidado":"reporte_retenciones_detallado";T.save(`${s}_${t.fromDate}_a_${t.toDate}.pdf`)}catch(r){showToast(`Error al generar PDF: ${r.message}`,"error")}}async function Oo(){var N,D,F;const t=qt();if(!t)return;const r=await pb.listAll("pos_registers").catch(()=>[]),c=todayStr(),v=c.slice(0,8)+"01";t.innerHTML=`
    <div class="space-y-4 text-xs">
      <!-- Filtros -->
      <div class="bg-gray-50 rounded-2xl border p-4 flex flex-wrap gap-4 items-end" style="border-color:#E2E8F0">
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Desde</label>
          <input type="date" id="rse-from" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${v}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Hasta</label>
          <input type="date" id="rse-to" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${c}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Tipo de Emisión</label>
          <select id="rse-type" class="form-input text-xs" style="min-width:180px;background:#fff;color:#0D2137;height:34px">
            <option value="ALL">Todos los Tipos</option>
            <option value="POS">Tiquetes POS</option>
            <option value="STAND">Facturas Estándar / Electrónicas</option>
            <option value="PED">Pedidos de Venta (Órdenes)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Caja POS</label>
          <select id="rse-register" class="form-input text-xs" style="min-width:180px;background:#fff;color:#0D2137;height:34px">
            <option value="ALL">Todas las Cajas</option>
            ${r.map(g=>`<option value="${g.id}">${window.esc(g.name)}</option>`).join("")}
          </select>
        </div>
        <button class="btn btn-primary text-xs" id="btn-rse-load" style="height:34px">
          <i class="fas fa-arrows-rotate mr-1"></i> Consultar
        </button>
        <button class="btn btn-outline text-xs text-green-700 font-bold" id="btn-rse-excel" style="height:34px;border-color:#166534;background:#fff" disabled>
          <i class="far fa-file-excel mr-1"></i> Excel
        </button>
        <button class="btn btn-outline text-xs text-red-700 font-bold" id="btn-rse-pdf" style="height:34px;border-color:#991B1B;background:#fff" disabled>
          <i class="far fa-file-pdf mr-1"></i> PDF
        </button>
      </div>

      <!-- Resumen / Kpis -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-4" id="rse-kpis" style="display:none">
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0">
          <span class="text-[10px] text-gray-500 uppercase font-bold block">Tiquetes POS</span>
          <span class="text-base font-extrabold text-gray-800" id="rse-kpi-pos">$ 0</span>
        </div>
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0">
          <span class="text-[10px] text-gray-500 uppercase font-bold block">Facturas Estándar</span>
          <span class="text-base font-extrabold text-gray-800" id="rse-kpi-stand">$ 0</span>
        </div>
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0">
          <span class="text-[10px] text-gray-500 uppercase font-bold block">Pedidos de Venta</span>
          <span class="text-base font-extrabold text-gray-800" id="rse-kpi-ped">$ 0</span>
        </div>
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0; background:#F0F7FF">
          <span class="text-[10px] text-blue-700 uppercase font-bold block">Total General</span>
          <span class="text-base font-extrabold text-blue-900" id="rse-kpi-total">$ 0</span>
        </div>
      </div>

      <!-- Resultados -->
      <div class="border rounded-2xl overflow-hidden bg-white shadow-sm" style="border-color:#F0F0F0">
        <div id="rse-results-table" class="overflow-x-auto min-h-[150px]">
          <div class="py-10 text-center text-gray-400">Introduce los filtros y haz clic en Consultar.</div>
        </div>
      </div>
    </div>
  `;let d=[];const T=async()=>{const g=document.getElementById("rse-from").value,l=document.getElementById("rse-to").value,f=document.getElementById("rse-type").value,y=document.getElementById("rse-register").value;if(!g||!l){showToast("Selecciona un rango de fechas válido.","warning");return}const o=document.getElementById("rse-results-table");o.innerHTML='<div class="py-12 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando datos...</div>';try{const[L,_]=await Promise.all([pb.listAll("invoices",{filter:`date >= "${g}" && date <= "${l} 23:59:59"`,expand:"customer_id,warehouse_id,pos_shift_id,pos_shift_id.pos_register_id",sort:"-date"}),pb.listAll("sales_orders",{filter:`date >= "${g}" && date <= "${l} 23:59:59"`,expand:"customer_id,warehouse_id",sort:"-date"})]),w=[];let E=0,m=0,n=0;L.forEach(e=>{var b,G,B,x,k,H,A,S,U,P,h,j,O,M;const i=e.payable_total??e.total??0,p=!!e.pos_shift_id,u=((G=(b=e.expand)==null?void 0:b.pos_shift_id)==null?void 0:G.pos_register_id)||"",R=((H=(k=(x=(B=e.expand)==null?void 0:B.pos_shift_id)==null?void 0:x.expand)==null?void 0:k.pos_register_id)==null?void 0:H.name)||"—",I=V=>{if(!V)return"—";const J=String(V).toUpperCase();return J==="EFECTIVO"?"Efectivo":J==="TRANSFERENCIA"?"Transferencia":J==="CREDITO"?"Crédito":J==="MIXTO"?"Mixto":V};p?E+=i:m+=i,w.push({id:e.id,date:e.date.slice(0,10),time:e.created?new Date(e.created).toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit",hour12:!1}):"—",typeCode:p?"POS":"STAND",typeName:p?"Tiquete POS":"Factura Estándar",number:e.number,paymentMethod:I(e.payment_method||""),customerName:((S=(A=e.expand)==null?void 0:A.customer_id)==null?void 0:S.name)||"Consumidor Final",customerDoc:((P=(U=e.expand)==null?void 0:U.customer_id)==null?void 0:P.doc_number)||((j=(h=e.expand)==null?void 0:h.customer_id)==null?void 0:j.nit)||"—",warehouseName:((M=(O=e.expand)==null?void 0:O.warehouse_id)==null?void 0:M.name)||"—",registerId:u,registerName:R,subtotal:e.subtotal||0,iva:e.iva_total||0,total:i,status:e.status==="posted"?"Contabilizado":e.status==="draft"?"Borrador":"Anulado"})}),_.forEach(e=>{var p,u,R,I,b,G,B,x;const i=e.total??0;n+=i,w.push({id:e.id,date:e.date.slice(0,10),time:e.created?new Date(e.created).toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit",hour12:!1}):"—",typeCode:"PED",typeName:"Pedido de Venta",number:e.number,paymentMethod:"—",customerName:((u=(p=e.expand)==null?void 0:p.customer_id)==null?void 0:u.name)||"Cliente",customerDoc:((I=(R=e.expand)==null?void 0:R.customer_id)==null?void 0:I.doc_number)||((G=(b=e.expand)==null?void 0:b.customer_id)==null?void 0:G.nit)||"—",warehouseName:((x=(B=e.expand)==null?void 0:B.warehouse_id)==null?void 0:x.name)||"—",registerId:"",registerName:"—",subtotal:e.subtotal||i,iva:e.iva_total||0,total:i,status:e.status==="paid"?"Facturado":e.status==="pending"?"Pendiente":e.status==="cancelled"?"Cancelado":e.status})});let s=w;if(f!=="ALL"&&(s=w.filter(e=>e.typeCode===f)),y!=="ALL"&&(s=s.filter(e=>e.registerId===y)),d=s,document.getElementById("rse-kpis").style.display="grid",document.getElementById("rse-kpi-pos").textContent=fmt(E),document.getElementById("rse-kpi-stand").textContent=fmt(m),document.getElementById("rse-kpi-ped").textContent=fmt(n),document.getElementById("rse-kpi-total").textContent=fmt(E+m+n),document.getElementById("btn-rse-excel").disabled=s.length===0,document.getElementById("btn-rse-pdf").disabled=s.length===0,s.length===0){o.innerHTML='<div class="py-12 text-center text-gray-500 font-bold">No se encontraron ventas para este rango de fechas.</div>';return}o.innerHTML=`
        <table class="data-table w-full text-xs">
          <thead>
            <tr style="background:#F4F8FF; font-weight:bold">
              <th class="text-left py-2 px-3">Fecha</th>
              <th class="text-left py-2 px-3">Hora</th>
              <th class="text-left py-2 px-3">Caja</th>
              <th class="text-left py-2 px-3">Tipo de Emisión</th>
              <th class="text-left py-2 px-3">Forma de Pago</th>
              <th class="text-left py-2 px-3">Número</th>
              <th class="text-left py-2 px-3">Cliente</th>
              <th class="text-left py-2 px-3">Bodega</th>
              <th class="text-right py-2 px-3">Subtotal</th>
              <th class="text-right py-2 px-3">IVA</th>
              <th class="text-right py-2 px-3">Total</th>
              <th class="text-center py-2 px-3">Estado</th>
            </tr>
          </thead>
          <tbody>
            ${s.map(e=>`
              <tr class="border-b hover:bg-gray-50" style="border-color:#F0F0F0">
                <td class="py-2.5 px-3 font-semibold text-gray-700">${e.date}</td>
                <td class="py-2.5 px-3 text-gray-500">${e.time}</td>
                <td class="py-2.5 px-3 text-gray-600 font-medium">${a(e.registerName)}</td>
                <td class="py-2.5 px-3">
                  <span class="badge ${e.typeCode==="POS"?"badge-blue":e.typeCode==="STAND"?"badge-orange":"badge-green"}">
                    ${e.typeName}
                  </span>
                </td>
                <td class="py-2.5 px-3 text-gray-600 font-medium">${a(e.paymentMethod)}</td>
                <td class="py-2.5 px-3 font-bold">${a(e.number)}</td>
                <td class="py-2.5 px-3">${a(e.customerName)} <span class="text-[10px] text-gray-400">(${a(e.customerDoc)})</span></td>
                <td class="py-2.5 px-3 text-gray-600">${a(e.warehouseName)}</td>
                <td class="py-2.5 px-3 text-right font-semibold">${fmt(e.subtotal)}</td>
                <td class="py-2.5 px-3 text-right text-gray-500">${fmt(e.iva)}</td>
                <td class="py-2.5 px-3 text-right font-bold text-blue-800">${fmt(e.total)}</td>
                <td class="py-2.5 px-3 text-center">
                  <span class="badge py-0.5" style="font-size:9px; background:${e.status==="Contabilizado"||e.status==="Facturado"?"#EEFBF7":"#FFF5F5"}; color:${e.status==="Contabilizado"||e.status==="Facturado"?"#065F46":"#9B1C1C"}">
                    ${e.status}
                  </span>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `}catch(L){showToast("Error cargando reporte: "+L.message,"error"),o.innerHTML=`<div class="py-12 text-center text-red-500 font-bold">Error: ${a(L.message)}</div>`}};(N=document.getElementById("btn-rse-load"))==null||N.addEventListener("click",T),(D=document.getElementById("btn-rse-excel"))==null||D.addEventListener("click",()=>{if(!d.length)return;const g=[{label:"Fecha",key:"date"},{label:"Hora",key:"time"},{label:"Caja",key:"registerName"},{label:"Tipo de Emisión",key:"typeName"},{label:"Forma de Pago",key:"paymentMethod"},{label:"Número",key:"number"},{label:"Cliente",key:"customerName"},{label:"Documento Cliente",key:"customerDoc"},{label:"Bodega",key:"warehouseName"},{label:"Subtotal",key:"subtotal"},{label:"IVA",key:"iva"},{label:"Total",key:"total"},{label:"Estado",key:"status"}];exportToExcel(d,g,"Reporte_Ventas_Emisiones")}),(F=document.getElementById("btn-rse-pdf"))==null||F.addEventListener("click",async()=>{if(!d.length)return;const g=ne();if(g)try{const l=new g({orientation:"portrait",unit:"pt",format:"letter"}),f=await Kt(),y=document.getElementById("rse-from").value,o=document.getElementById("rse-to").value,L=re(l,f,{title:"Reporte de Ventas por Tipo de Emisión",subtitles:[`Desde: ${y} — Hasta: ${o}`]}),_=d.map(w=>[w.date,w.time,w.registerName,w.typeName,w.paymentMethod,w.number,`${w.customerName} (${w.customerDoc})`,w.warehouseName,Z(w.subtotal),Z(w.iva),Z(w.total),w.status]);l.autoTable({startY:L.startY,head:[["Fecha","Hora","Caja","Tipo","Forma Pago","Número","Cliente","Bodega","Subtotal","IVA","Total","Estado"]],body:_,theme:"plain",margin:{top:L.startY,left:L.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.5,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:45},1:{cellWidth:35},2:{cellWidth:45},3:{cellWidth:45},4:{cellWidth:45},5:{cellWidth:45},6:{cellWidth:90},7:{cellWidth:45},8:{cellWidth:45,halign:"right"},9:{cellWidth:35,halign:"right"},10:{cellWidth:50,halign:"right"},11:{cellWidth:40,halign:"center"}},didDrawPage:w=>Zt(l,w.pageNumber)}),l.save(`reporte_ventas_emisiones_${y}_a_${o}.pdf`)}catch(l){showToast("Error generando PDF: "+l.message,"error")}})}async function Vo(){var N,D,F;const t=qt();if(!t)return;const r=await pb.listAll("pos_registers").catch(()=>[]),c=todayStr(),v=c.slice(0,8)+"01";t.innerHTML=`
    <div class="space-y-4 text-xs">
      <!-- Filtros -->
      <div class="bg-gray-50 rounded-2xl border p-4 flex flex-wrap gap-4 items-end" style="border-color:#E2E8F0">
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Desde</label>
          <input type="date" id="rsp-from" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${v}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Hasta</label>
          <input type="date" id="rsp-to" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${c}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Tipo de Emisión</label>
          <select id="rsp-type" class="form-input text-xs" style="min-width:180px;background:#fff;color:#0D2137;height:34px">
            <option value="ALL">Todos los Tipos</option>
            <option value="POS">Tiquetes POS</option>
            <option value="STAND">Facturas Estándar / Electrónicas</option>
            <option value="PED">Pedidos de Venta (Órdenes)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Caja POS</label>
          <select id="rsp-register" class="form-input text-xs" style="min-width:180px;background:#fff;color:#0D2137;height:34px">
            <option value="ALL">Todas las Cajas</option>
            ${r.map(g=>`<option value="${g.id}">${window.esc(g.name)}</option>`).join("")}
          </select>
        </div>
        <button class="btn btn-primary text-xs" id="btn-rsp-load" style="height:34px">
          <i class="fas fa-arrows-rotate mr-1"></i> Consultar
        </button>
        <button class="btn btn-outline text-xs text-green-700 font-bold" id="btn-rsp-excel" style="height:34px;border-color:#166534;background:#fff" disabled>
          <i class="far fa-file-excel mr-1"></i> Excel
        </button>
        <button class="btn btn-outline text-xs text-red-700 font-bold" id="btn-rsp-pdf" style="height:34px;border-color:#991B1B;background:#fff" disabled>
          <i class="far fa-file-pdf mr-1"></i> PDF
        </button>
      </div>

      <!-- Resumen / Kpis -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-4" id="rsp-kpis" style="display:none">
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0">
          <span class="text-[10px] text-gray-500 uppercase font-bold block">Unidades Vendidas</span>
          <span class="text-base font-extrabold text-gray-800" id="rsp-kpi-units">0</span>
        </div>
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0">
          <span class="text-[10px] text-gray-500 uppercase font-bold block">Subtotal</span>
          <span class="text-base font-extrabold text-gray-800" id="rsp-kpi-subtotal">$ 0</span>
        </div>
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0">
          <span class="text-[10px] text-gray-500 uppercase font-bold block">IVA</span>
          <span class="text-base font-extrabold text-gray-800" id="rsp-kpi-iva">$ 0</span>
        </div>
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0; background:#F0F7FF">
          <span class="text-[10px] text-blue-700 uppercase font-bold block">Total General</span>
          <span class="text-base font-extrabold text-blue-900" id="rsp-kpi-total">$ 0</span>
        </div>
      </div>

      <!-- Resultados -->
      <div class="border rounded-2xl overflow-hidden bg-white shadow-sm" style="border-color:#F0F0F0">
        <div id="rsp-results-table" class="overflow-x-auto min-h-[150px]">
          <div class="py-10 text-center text-gray-400">Introduce los filtros y haz clic en Consultar.</div>
        </div>
      </div>
    </div>
  `;let d=[];const T=async()=>{const g=document.getElementById("rsp-from").value,l=document.getElementById("rsp-to").value,f=document.getElementById("rsp-type").value,y=document.getElementById("rsp-register").value;if(!g||!l){showToast("Selecciona un rango de fechas válido.","warning");return}const o=document.getElementById("rsp-results-table");o.innerHTML='<div class="py-12 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando datos...</div>';try{const L=f==="ALL"||f==="POS"||f==="STAND",_=(f==="ALL"||f==="PED")&&y==="ALL",[w,E]=await Promise.all([L?pb.listAll("invoices",{filter:`date >= "${g}" && date <= "${l} 23:59:59"`,expand:"customer_id,warehouse_id,pos_shift_id,pos_shift_id.pos_register_id",sort:"-date"}):Promise.resolve([]),_?pb.listAll("sales_orders",{filter:`date >= "${g}" && date <= "${l} 23:59:59"`,expand:"customer_id,warehouse_id",sort:"-date"}):Promise.resolve([])]),m=[];w.forEach(k=>{var S,U;const H=!!k.pos_shift_id,A=((U=(S=k.expand)==null?void 0:S.pos_shift_id)==null?void 0:U.pos_register_id)||"";m.push({id:k.id,typeCode:H?"POS":"STAND",registerId:A})}),E.forEach(k=>{m.push({id:k.id,typeCode:"PED",registerId:""})});let n=m;f!=="ALL"&&(n=m.filter(k=>k.typeCode===f)),y!=="ALL"&&(n=n.filter(k=>k.registerId===y));const s=n.filter(k=>k.typeCode==="POS"||k.typeCode==="STAND").map(k=>k.id),e=n.filter(k=>k.typeCode==="PED").map(k=>k.id);if(s.length===0&&e.length===0){document.getElementById("rsp-kpis").style.display="none",document.getElementById("btn-rsp-excel").disabled=!0,document.getElementById("btn-rsp-pdf").disabled=!0,o.innerHTML='<div class="py-12 text-center text-gray-500 font-bold">No se encontraron ventas para este rango de fechas.</div>',d=[];return}const i=[];if(s.length>0)for(let k=0;k<s.length;k+=30){const A=s.slice(k,k+30).map(U=>`invoice_id="${U}"`).join(" || "),S=await pb.listAll("invoice_lines",{filter:`(${A})`,expand:"product_id"});i.push(...S)}const p=[];if(e.length>0)for(let k=0;k<e.length;k+=30){const A=e.slice(k,k+30).map(U=>`sales_order_id="${U}"`).join(" || "),S=await pb.listAll("sales_order_lines",{filter:`(${A})`,expand:"product_id"});p.push(...S)}const u=new Map;let R=0,I=0,b=0,G=0;const B=k=>{var et;const H=(et=k.expand)==null?void 0:et.product_id,A=k.product_id||"SIN_PRODUCTO",S=(H==null?void 0:H.code)||"—",U=(H==null?void 0:H.name)||k.description||"Línea de Venta",P=(H==null?void 0:H.unit)||"UND",h=(H==null?void 0:H.categoria)||"General",j=Number(k.qty||0),O=Number(k.subtotal||0),M=Number(k.iva_amount||0),V=Number(k.total||0),J=A!=="SIN_PRODUCTO"?A:`SP_${U}`;u.has(J)||u.set(J,{productId:A,productCode:S,productName:U,productUnit:P,productCategory:h,qty:0,subtotal:0,iva:0,total:0});const ot=u.get(J);ot.qty+=j,ot.subtotal+=O,ot.iva+=M,ot.total+=V,R+=j,I+=O,b+=M,G+=V};i.forEach(B),p.forEach(B);const x=Array.from(u.values());if(x.sort((k,H)=>H.total-k.total),d=x,document.getElementById("rsp-kpis").style.display="grid",document.getElementById("rsp-kpi-units").textContent=fmtN(R),document.getElementById("rsp-kpi-subtotal").textContent=fmt(I),document.getElementById("rsp-kpi-iva").textContent=fmt(b),document.getElementById("rsp-kpi-total").textContent=fmt(G),document.getElementById("btn-rsp-excel").disabled=x.length===0,document.getElementById("btn-rsp-pdf").disabled=x.length===0,x.length===0){o.innerHTML='<div class="py-12 text-center text-gray-500 font-bold">No se encontraron productos vendidos para este rango de fechas.</div>';return}o.innerHTML=`
        <table class="data-table w-full text-xs">
          <thead>
            <tr style="background:#F4F8FF; font-weight:bold">
              <th class="text-left py-2 px-3">Código/SKU</th>
              <th class="text-left py-2 px-3">Producto</th>
              <th class="text-left py-2 px-3">Categoría</th>
              <th class="text-center py-2 px-3">Unidad</th>
              <th class="text-right py-2 px-3">Cant. Vendida</th>
              <th class="text-right py-2 px-3">Precio Prom.</th>
              <th class="text-right py-2 px-3">Subtotal</th>
              <th class="text-right py-2 px-3">IVA</th>
              <th class="text-right py-2 px-3">Total</th>
            </tr>
          </thead>
          <tbody>
            ${x.map(k=>{const H=k.qty>0?k.subtotal/k.qty:0;return`
                <tr class="border-b hover:bg-gray-50" style="border-color:#F0F0F0">
                  <td class="py-2.5 px-3 font-mono text-gray-700">${a(k.productCode)}</td>
                  <td class="py-2.5 px-3 font-semibold text-gray-800">${a(k.productName)}</td>
                  <td class="py-2.5 px-3 text-gray-600">${a(k.productCategory)}</td>
                  <td class="py-2.5 px-3 text-center text-gray-500">${a(k.productUnit)}</td>
                  <td class="py-2.5 px-3 text-right font-semibold text-gray-900 font-mono">${fmtN(k.qty)}</td>
                  <td class="py-2.5 px-3 text-right text-gray-600 font-mono">${fmt(H)}</td>
                  <td class="py-2.5 px-3 text-right font-medium font-mono text-gray-700">${fmt(k.subtotal)}</td>
                  <td class="py-2.5 px-3 text-right text-gray-500 font-mono">${fmt(k.iva)}</td>
                  <td class="py-2.5 px-3 text-right font-bold text-blue-800 font-mono">${fmt(k.total)}</td>
                </tr>
              `}).join("")}
          </tbody>
          <tfoot>
            <tr style="background:#F9FAFB" class="font-bold">
              <td colspan="4" class="py-2.5 px-3 text-left">Total General</td>
              <td class="py-2.5 px-3 text-right font-mono">${fmtN(R)}</td>
              <td class="py-2.5 px-3 text-right">—</td>
              <td class="py-2.5 px-3 text-right font-mono">${fmt(I)}</td>
              <td class="py-2.5 px-3 text-right font-mono">${fmt(b)}</td>
              <td class="py-2.5 px-3 text-right font-mono text-blue-900">${fmt(G)}</td>
            </tr>
          </tfoot>
        </table>
      `}catch(L){showToast("Error cargando reporte: "+L.message,"error"),o.innerHTML=`<div class="py-12 text-center text-red-500 font-bold">Error: ${a(L.message)}</div>`}};(N=document.getElementById("btn-rsp-load"))==null||N.addEventListener("click",T),(D=document.getElementById("btn-rsp-excel"))==null||D.addEventListener("click",()=>{if(!d.length)return;const g=[{label:"Código/SKU",key:"productCode"},{label:"Producto",key:"productName"},{label:"Unidad",key:"productUnit"},{label:"Categoría",key:"productCategory"},{label:"Cantidad Vendida",key:"qty"},{label:"Precio Promedio",key:"avgPrice"},{label:"Subtotal",key:"subtotal"},{label:"IVA",key:"iva"},{label:"Total",key:"total"}],l=d.map(f=>({...f,avgPrice:f.qty>0?f.subtotal/f.qty:0}));exportToExcel(l,g,"Reporte_Ventas_Productos_Acumulado")}),(F=document.getElementById("btn-rsp-pdf"))==null||F.addEventListener("click",async()=>{if(!d.length)return;const g=ne();if(g)try{const l=new g({orientation:"portrait",unit:"pt",format:"letter"}),f=await Kt(),y=document.getElementById("rsp-from").value,o=document.getElementById("rsp-to").value,L=re(l,f,{title:"Reporte de Ventas por Producto (Acumulado)",subtitles:[`Desde: ${y} — Hasta: ${o}`]}),_=d.map(s=>{const e=s.qty>0?s.subtotal/s.qty:0;return[s.productCode,s.productName,s.productCategory,s.productUnit,fmtN(s.qty),Z(e),Z(s.subtotal),Z(s.iva),Z(s.total)]}),w=d.reduce((s,e)=>s+e.qty,0),E=d.reduce((s,e)=>s+e.subtotal,0),m=d.reduce((s,e)=>s+e.iva,0),n=d.reduce((s,e)=>s+e.total,0);_.push(["TOTAL GENERAL","","","",fmtN(w),"",Z(E),Z(m),Z(n)]),l.autoTable({startY:L.startY,head:[["Código/SKU","Producto","Categoría","Unidad","Cant.","Precio Prom.","Subtotal","IVA","Total"]],body:_,theme:"plain",margin:{top:L.startY,left:L.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.5,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:55},1:{cellWidth:155},2:{cellWidth:70},3:{cellWidth:35,halign:"center"},4:{cellWidth:40,halign:"right"},5:{cellWidth:50,halign:"right"},6:{cellWidth:55,halign:"right"},7:{cellWidth:45,halign:"right"},8:{cellWidth:60,halign:"right"}},didParseCell:s=>{if(s.section!=="body")return;s.row.index===_.length-1&&(s.cell.styles.fontStyle="bold",s.cell.styles.fillColor=[236,236,236],s.cell.styles.textColor=[13,33,55],s.cell.styles.lineWidth={top:.2},s.cell.styles.lineColor=[13,33,55])},didDrawPage:s=>Zt(l,s.pageNumber)}),l.save(`reporte_ventas_productos_${y}_a_${o}.pdf`)}catch(l){showToast("Error generando PDF: "+l.message,"error")}})}async function jo(){var D,F,g;const t=qt();if(!t)return;const r=await pb.listAll("pos_registers").catch(()=>[]),c=todayStr(),v=c.slice(0,8)+"01";t.innerHTML=`
    <div class="space-y-4 text-xs">
      <!-- Filtros -->
      <div class="bg-gray-50 rounded-2xl border p-4 flex flex-wrap gap-4 items-end" style="border-color:#E2E8F0">
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Desde</label>
          <input type="date" id="rsh-from" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${v}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Hasta</label>
          <input type="date" id="rsh-to" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${c}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Tipo de Emisión</label>
          <select id="rsh-type" class="form-input text-xs" style="min-width:160px;background:#fff;color:#0D2137;height:34px">
            <option value="ALL">Todos los Tipos</option>
            <option value="POS">Tiquetes POS</option>
            <option value="STAND">Facturas Estándar / Electrónicas</option>
            <option value="PED">Pedidos de Venta (Órdenes)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Caja POS</label>
          <select id="rsh-register" class="form-input text-xs" style="min-width:160px;background:#fff;color:#0D2137;height:34px">
            <option value="ALL">Todas las Cajas</option>
            ${r.map(l=>`<option value="${l.id}">${window.esc(l.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Métrica</label>
          <select id="rsh-metric" class="form-input text-xs" style="min-width:160px;background:#fff;color:#0D2137;height:34px">
            <option value="count">Cantidad de Ventas (Transacciones)</option>
            <option value="amount">Valor Total Facturado ($)</option>
          </select>
        </div>
        <button class="btn btn-primary text-xs" id="btn-rsh-load" style="height:34px">
          <i class="fas fa-arrows-rotate mr-1"></i> Consultar
        </button>
        <button class="btn btn-outline text-xs text-green-700 font-bold" id="btn-rsh-excel" style="height:34px;border-color:#166534;background:#fff" disabled>
          <i class="far fa-file-excel mr-1"></i> Excel
        </button>
        <button class="btn btn-outline text-xs text-red-700 font-bold" id="btn-rsh-pdf" style="height:34px;border-color:#991B1B;background:#fff" disabled>
          <i class="far fa-file-pdf mr-1"></i> PDF
        </button>
      </div>

      <!-- Resumen / Kpis -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-4" id="rsh-kpis" style="display:none">
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0">
          <span class="text-[10px] text-gray-500 uppercase font-bold block">Transacciones Totales</span>
          <span class="text-base font-extrabold text-gray-800" id="rsh-kpi-total-count">0</span>
        </div>
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0">
          <span class="text-[10px] text-gray-500 uppercase font-bold block">Valor Total Facturado</span>
          <span class="text-base font-extrabold text-gray-800" id="rsh-kpi-total-amount">$ 0</span>
        </div>
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0; background:#FFFBEB">
          <span class="text-[10px] text-amber-700 uppercase font-bold block">Día Pico</span>
          <span class="text-base font-extrabold text-amber-900" id="rsh-kpi-peak-day">—</span>
        </div>
        <div class="bg-white rounded-xl border p-3 text-center" style="border-color:#E2E8F0; background:#F0F7FF">
          <span class="text-[10px] text-blue-700 uppercase font-bold block">Hora Pico</span>
          <span class="text-base font-extrabold text-blue-900" id="rsh-kpi-peak-hour">—</span>
        </div>
      </div>

      <!-- Resultados Heatmap -->
      <div class="border rounded-2xl overflow-hidden bg-white shadow-sm" style="border-color:#F0F0F0">
        <div id="rsh-results-table" class="overflow-x-auto min-h-[150px] p-4 bg-white">
          <div class="py-10 text-center text-gray-400">Introduce los filtros y haz clic en Consultar.</div>
        </div>
      </div>
    </div>
  `;let d=null;const T=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"],N=async()=>{const l=document.getElementById("rsh-from").value,f=document.getElementById("rsh-to").value,y=document.getElementById("rsh-type").value,o=document.getElementById("rsh-register").value,L=document.getElementById("rsh-metric").value;if(!l||!f){showToast("Selecciona un rango de fechas válido.","warning");return}const _=document.getElementById("rsh-results-table");_.innerHTML='<div class="py-12 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Analizando horarios de calor...</div>';try{const w=y==="ALL"||y==="POS"||y==="STAND",E=(y==="ALL"||y==="PED")&&o==="ALL",[m,n]=await Promise.all([w?pb.listAll("invoices",{filter:`date >= "${l}" && date <= "${f} 23:59:59"`,expand:"pos_shift_id"}):Promise.resolve([]),E?pb.listAll("sales_orders",{filter:`date >= "${l}" && date <= "${f} 23:59:59"`}):Promise.resolve([])]),s=[];m.forEach(A=>{var P,h;const S=!!A.pos_shift_id,U=((h=(P=A.expand)==null?void 0:P.pos_shift_id)==null?void 0:h.pos_register_id)||"";s.push({typeCode:S?"POS":"STAND",registerId:U,created:A.created,total:A.payable_total??A.total??0})}),n.forEach(A=>{s.push({typeCode:"PED",registerId:"",created:A.created,total:A.total??0})});let e=s;if(y!=="ALL"&&(e=s.filter(A=>A.typeCode===y)),o!=="ALL"&&(e=e.filter(A=>A.registerId===o)),e.length===0){document.getElementById("rsh-kpis").style.display="none",document.getElementById("btn-rsh-excel").disabled=!0,document.getElementById("btn-rsh-pdf").disabled=!0,_.innerHTML='<div class="py-12 text-center text-gray-500 font-bold">No se encontraron ventas para este rango de fechas.</div>',d=null;return}const i=Array.from({length:24},()=>Array.from({length:7},()=>({count:0,amount:0})));let p=0,u=0;e.forEach(A=>{if(!A.created)return;const S=new Date(A.created),U=(S.getDay()+6)%7,P=S.getHours();i[P][U].count+=1,i[P][U].amount+=A.total,p+=1,u+=A.total});let R=0;for(let A=0;A<24;A++)for(let S=0;S<7;S++){const U=L==="count"?i[A][S].count:i[A][S].amount;U>R&&(R=U)}const I=Array(7).fill(0);for(let A=0;A<7;A++)for(let S=0;S<24;S++)I[A]+=L==="count"?i[S][A].count:i[S][A].amount;let b=0,G=-1;I.forEach((A,S)=>{A>G&&(G=A,b=S)});const B=Array(24).fill(0);for(let A=0;A<24;A++)for(let S=0;S<7;S++)B[A]+=L==="count"?i[A][S].count:i[A][S].amount;let x=0,k=-1;B.forEach((A,S)=>{A>k&&(k=A,x=S)}),document.getElementById("rsh-kpis").style.display="grid",document.getElementById("rsh-kpi-total-count").textContent=fmtN(p),document.getElementById("rsh-kpi-total-amount").textContent=fmt(u),document.getElementById("rsh-kpi-peak-day").textContent=T[b],document.getElementById("rsh-kpi-peak-hour").textContent=`${String(x).padStart(2,"0")}:00`,d={matrix:i,maxVal:R,metricVal:L},document.getElementById("btn-rsh-excel").disabled=!1,document.getElementById("btn-rsh-pdf").disabled=!1;let H=`
        <table class="data-table border-collapse w-full text-center text-xs font-mono" style="table-layout:fixed">
          <thead>
            <tr style="background:#F8FAFC">
              <th class="py-2 px-1 border font-bold" style="width:70px;color:#0D2137">Hora</th>
              ${T.map(A=>`<th class="py-2 px-1 border font-bold text-gray-700">${A}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
      `;for(let A=0;A<24;A++){H+=`
          <tr class="border-b" style="border-color:#F0F0F0">
            <td class="py-1.5 px-1 border font-bold bg-slate-50 text-slate-600 text-center" style="width:70px">${String(A).padStart(2,"0")}:00</td>
        `;for(let S=0;S<7;S++){const U=i[A][S].count,P=i[A][S].amount,h=L==="count"?U:P;let j="",O="—";if(h>0){const M=R>0?h/R:0,J=`hsla(215, 80%, 40%, ${(.05+.95*M).toFixed(2)})`,ot=M>.45?"#ffffff":"#0D2137";j=`style="background:${J};color:${ot};font-weight:${M>.45?"bold":"normal"}"`,O=L==="count"?fmtN(U):fmt(P)}H+=`<td class="py-1.5 px-1 border text-center transition-colors duration-150" ${j}>${O}</td>`}H+="</tr>"}H+=`
          </tbody>
        </table>
      `,_.innerHTML=H}catch(w){showToast("Error cargando heatmap: "+w.message,"error"),_.innerHTML=`<div class="py-12 text-center text-red-500 font-bold">Error: ${a(w.message)}</div>`}};(D=document.getElementById("btn-rsh-load"))==null||D.addEventListener("click",N),(F=document.getElementById("btn-rsh-excel"))==null||F.addEventListener("click",()=>{if(!d)return;const{matrix:l,metricVal:f}=d,y=[];for(let L=0;L<24;L++){const _={hora:`${String(L).padStart(2,"0")}:00`};for(let w=0;w<7;w++){const E=f==="count"?l[L][w].count:l[L][w].amount;_[T[w].toLowerCase()]=E}y.push(_)}const o=[{label:"Hora",key:"hora"},{label:"Lunes",key:"lunes"},{label:"Martes",key:"martes"},{label:"Miércoles",key:"miércoles"},{label:"Jueves",key:"jueves"},{label:"Viernes",key:"viernes"},{label:"Sábado",key:"sábado"},{label:"Domingo",key:"domingo"}];exportToExcel(y,o,`Reporte_Horarios_Calor_Ventas_${f}`)}),(g=document.getElementById("btn-rsh-pdf"))==null||g.addEventListener("click",async()=>{if(!d)return;const l=ne();if(l)try{const f=new l({orientation:"portrait",unit:"pt",format:"letter"}),y=await Kt(),o=document.getElementById("rsh-from").value,L=document.getElementById("rsh-to").value,{matrix:_,maxVal:w,metricVal:E}=d,m=re(f,y,{title:"Reporte de Horarios de Calor de Ventas",subtitles:[`Desde: ${o} — Hasta: ${L}`,`Métrica: ${E==="count"?"Cantidad de Ventas":"Valor Total de Ventas"}`]}),n=[],s=[];for(let e=0;e<24;e++){const i=[`${String(e).padStart(2,"0")}:00`],p=[];for(let u=0;u<7;u++){const R=E==="count"?_[e][u].count:_[e][u].amount;p.push(R),i.push(R>0?E==="count"?fmtN(R):Z(R):"—")}n.push(i),s.push(p)}f.autoTable({startY:m.startY,head:[["Hora","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"]],body:n,theme:"grid",margin:{top:m.startY,left:m.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.8,textColor:[55,55,55],cellPadding:2.2,lineWidth:.25,lineColor:[220,220,220],overflow:"linebreak",halign:"center"},headStyles:{fillColor:[240,240,240],textColor:[13,33,55],fontStyle:"bold",fontSize:7,lineWidth:.25,lineColor:[200,200,200]},columnStyles:{0:{cellWidth:50,fontStyle:"bold",fillColor:[250,250,250]}},didParseCell:e=>{if(e.section!=="body"||e.column.index===0)return;const i=s[e.row.index][e.column.index-1];if(i>0){const p=w>0?i/w:0,u=.05+.95*p,R=Math.round(255-225*u),I=Math.round(255-197*u),b=Math.round(255-117*u);e.cell.styles.fillColor=[R,I,b],p>.45?(e.cell.styles.textColor=[255,255,255],e.cell.styles.fontStyle="bold"):e.cell.styles.textColor=[13,33,55]}},didDrawPage:e=>Zt(f,e.pageNumber)}),f.save(`reporte_calor_ventas_${o}_a_${L}.pdf`)}catch(f){showToast("Error generando PDF: "+f.message,"error")}})}async function Wo(){var r,c,v;const t=qt();if(t){t.innerHTML='<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Reporte de Flujo de Caja...</div>';try{const d=todayStr(),T=d.substring(0,8)+"01",N=await ft(["trial_show_signatures_default","show_signatures_default"],"0"),D=String(N).trim()==="1"||String(N).toLowerCase()==="true";t.innerHTML=`
      <div class="p-5 border-b space-y-4" style="border-color:#F3F4F6">
        <h4 class="font-bold text-lg text-gray-800" style="color:#0D2137"><i class="fas fa-money-bill-transfer mr-2 text-emerald-600"></i>Reporte de Flujo de Caja (Método Directo)</h4>
        <p class="text-xs text-gray-500">Analiza las entradas y salidas reales de dinero mediante las cuentas del Disponible (Grupo 11).</p>
        
        <!-- Filtros de lapso de fechas -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label class="text-xs font-semibold text-gray-500">Fecha Desde</label>
            <input type="date" id="cf-date-from" class="form-input mt-1 w-full text-xs" value="${T}" />
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500">Fecha Hasta</label>
            <input type="date" id="cf-date-to" class="form-input mt-1 w-full text-xs" value="${d}" />
          </div>
          <div class="flex items-end">
            <label class="inline-flex items-center gap-2 text-xs" style="color:#374151; padding-bottom: 8px;">
              <input id="cf-show-signatures" type="checkbox" ${D?"checked":""}>
              Mostrar firmas
            </label>
          </div>
          <div class="flex items-end gap-2">
            <button class="btn btn-primary flex-1 text-xs py-2" id="btn-gen-cf"><i class="fas fa-play mr-1"></i>Generar</button>
            <button class="btn btn-outline text-xs py-2" id="btn-exp-cf" disabled><i class="fas fa-file-excel mr-1"></i>Excel</button>
            <button class="btn btn-outline text-xs py-2" id="btn-pdf-cf" disabled><i class="fas fa-file-pdf mr-1"></i>PDF</button>
          </div>
        </div>
      </div>
      <div id="cf-results" class="p-5 text-sm text-center text-gray-400">Configura las fechas y haz clic en Generar.</div>`,(r=$("#btn-gen-cf"))==null||r.addEventListener("click",Ho),(c=$("#btn-exp-cf"))==null||c.addEventListener("click",zo),(v=$("#btn-pdf-cf"))==null||v.addEventListener("click",Go)}catch(d){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(d.message)}</div>`}}}async function Ho(){const t=getInputVal("cf-date-from"),r=getInputVal("cf-date-to");if(!t||!r)return showToast("Por favor selecciona las fechas Desde y Hasta.","warning");const c=$("#cf-results");if(c){c.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando Flujo de Caja...</div>';try{const v=await pb.send(`/api/gravy/report-cash-flow?fromDate=${t}&toDate=${r}${ge()}`,{method:"GET"}),{initialBalance:d,flowItems:T}=v,N=T.filter(e=>e.type==="Ingreso").reduce((e,i)=>e+i.amount,0),D=T.filter(e=>e.type==="Egreso").reduce((e,i)=>e+i.amount,0),F=N-D,g=d+F,l={Ingresos:new Map,Egresos:new Map};T.forEach(e=>{const i=e.type==="Ingreso"?l.Ingresos:l.Egresos;i.has(e.category)||i.set(e.category,new Map);const p=i.get(e.category);p.set(e.subcategory,(p.get(e.subcategory)||0)+e.amount)});const f=(e,i,p)=>{let u="";const R=i||1;return e.forEach((I,b)=>{const G=[...I.values()].reduce((x,k)=>x+k,0),B=Bt(G,R);u+=`
          <tr class="bg-gray-50 font-bold" style="color:#0D2137">
            <td><i class="fas fa-folder-open text-blue-600 mr-2"></i></td>
            <td>Actividades de ${a(b)}</td>
            <td class="text-right">
              <span class="text-xs font-bold text-gray-700 bg-gray-200/80 px-2 py-0.5 rounded">${B.text}</span>
            </td>
            <td class="text-right font-extrabold">${fmt(G)}</td>
          </tr>
        `,I.forEach((x,k)=>{const H=Bt(x,R);u+=`
            <tr class="hover:bg-gray-50">
              <td class="pl-6 text-gray-400 text-center text-xs">•</td>
              <td class="text-gray-800 font-medium">${a(k)}</td>
              <td class="text-right">
                <div class="inline-flex items-center justify-end gap-1.5 w-full">
                  <span class="font-mono text-xs text-gray-600">${H.text}</span>
                  <div class="w-10 bg-gray-100 rounded-full h-1.5 overflow-hidden flex-shrink-0">
                    <div class="${p} h-1.5 rounded-full" style="width:${H.barWidth}%"></div>
                  </div>
                </div>
              </td>
              <td class="text-right font-semibold text-gray-900">${fmt(x)}</td>
            </tr>
          `})}),u},y=f(l.Ingresos,N,"bg-emerald-500"),o=f(l.Egresos,D,"bg-rose-500"),L=D>0?N/D:N>0?99:1,_=L>=1.2?'<span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Superavitario (≥1.2x)</span>':L>=1?'<span class="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Equilibrado (≥1.0x)</span>':'<span class="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">Déficit (&lt;1.0x)</span>';c.innerHTML=`
      <div class="grid grid-cols-1 sm:grid-cols-5 gap-4 mb-6 text-left">
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase">Saldo Inicial</p>
          <p class="text-xl font-bold mt-1 text-gray-800">${fmt(d)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Cuentas Disponible (11)</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase text-emerald-600">Total Ingresos</p>
          <p class="text-xl font-bold mt-1 text-emerald-700">+ ${fmt(N)}</p>
          <p class="text-[10px] text-gray-500 mt-1">100% Entradas de efectivo</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase text-rose-600">Total Egresos</p>
          <p class="text-xl font-bold mt-1 text-rose-700">- ${fmt(D)}</p>
          <p class="text-[10px] text-gray-500 mt-1">100% Salidas de efectivo</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <div class="flex items-center justify-between">
            <p class="text-xs font-bold text-gray-400 uppercase">Flujo Neto</p>
            ${_}
          </div>
          <p class="text-xl font-bold mt-1 ${F>=0?"text-emerald-600":"text-rose-600"}">${F>=0?"+":""}${fmt(F)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Cobertura: ${L.toFixed(2)}x ingresos/egresos</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm bg-blue-50/50" style="border-color:#BFDBFE">
          <p class="text-xs font-bold text-gray-500 uppercase">Saldo Final</p>
          <p class="text-xl font-bold mt-1 text-blue-900">${fmt(g)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Corte a la fecha fin</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <!-- Ingresos table -->
        <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#E5E7EB">
          <div class="bg-emerald-50 px-4 py-3 border-b flex items-center justify-between" style="border-color:#A7F3D0">
            <h5 class="font-bold text-emerald-800"><i class="fas fa-circle-arrow-down mr-2 text-emerald-600"></i>Ingresos / Entradas de Efectivo</h5>
            <span class="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">${fmt(N)}</span>
          </div>
          <div class="overflow-x-auto">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width: 5%"></th>
                  <th>Concepto / Subcategoría</th>
                  <th class="text-right" style="min-width:110px">% Participación</th>
                  <th class="text-right">Monto</th>
                </tr>
              </thead>
              <tbody>
                ${y||'<tr><td colspan="4" class="text-center py-6 text-gray-400">No se registraron ingresos de efectivo.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Egresos table -->
        <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#E5E7EB">
          <div class="bg-rose-50 px-4 py-3 border-b flex items-center justify-between" style="border-color:#FECDD3">
            <h5 class="font-bold text-rose-800"><i class="fas fa-circle-arrow-up mr-2 text-rose-600"></i>Egresos / Salidas de Efectivo</h5>
            <span class="text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full font-medium">${fmt(D)}</span>
          </div>
          <div class="overflow-x-auto">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width: 5%"></th>
                  <th>Concepto / Subcategoría</th>
                  <th class="text-right" style="min-width:110px">% Absorción</th>
                  <th class="text-right">Monto</th>
                </tr>
              </thead>
              <tbody>
                ${o||'<tr><td colspan="4" class="text-center py-6 text-gray-400">No se registraron egresos de efectivo.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      </div>
        </div>
      </div>
    `;let w="",E=null;const m=getCheckVal("cf-show-signatures");if(m){const[e,i,p,u,R,I,b,G]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);w=`
        <div class="p-4 pt-2 border-t mt-6" style="border-color:#E5E7EB">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
            ${$e(e,i,"")}
            ${$e(p,u,R)}
            ${$e(I,b,G)}
          </div>
        </div>`,E={repName:e,repTitle:i,contName:p,contTitle:u,contLicense:R,revName:I,revTitle:b,revLicense:G}}c.innerHTML+=w,window._cfReportData={fromDate:t,toDate:r,initialBalance:d,totalInflows:N,totalOutflows:D,netFlow:F,finalBalance:g,flowItems:T,includeSignatures:m,signatures:E};const n=$("#btn-exp-cf"),s=$("#btn-pdf-cf");n&&(n.disabled=!1),s&&(s.disabled=!1)}catch(v){c.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${a(v.message)}</div>`}}}function zo(){const t=window._cfReportData;if(!t)return;const r=[];if(r.push({seccion:"VARIACIÓN DE EFECTIVO",categoria:"",subcategoria:"",concepto:"",monto:""}),r.push({seccion:"Saldo Inicial",categoria:"",subcategoria:"",concepto:"",monto:t.initialBalance}),r.push({seccion:"Total Ingresos",categoria:"",subcategoria:"",concepto:"",monto:t.totalInflows}),r.push({seccion:"Total Egresos",categoria:"",subcategoria:"",concepto:"",monto:t.totalOutflows}),r.push({seccion:"Flujo Neto",categoria:"",subcategoria:"",concepto:"",monto:t.netFlow}),r.push({seccion:"Saldo Final",categoria:"",subcategoria:"",concepto:"",monto:t.finalBalance}),r.push({seccion:"",categoria:"",subcategoria:"",concepto:"",monto:""}),r.push({seccion:"DETALLE DE FLUJOS",categoria:"Categoría",subcategoria:"Subcategoría",concepto:"Tercero / Cuenta Contable / Info",pct:"% Peso Relativo",monto:"Monto"}),t.flowItems.forEach(c=>{const v=c.type==="Ingreso"?t.totalInflows:t.totalOutflows,d=Bt(c.amount,v);r.push({seccion:c.type,categoria:c.category,subcategoria:c.subcategory,concepto:`${c.txDate} [${c.txNumber}] ${c.accountCode} ${c.accountName} - ${c.description}`,pct:d.text,monto:c.amount})}),t.includeSignatures&&t.signatures){const c=t.signatures;r.push({seccion:"",categoria:"",subcategoria:"",concepto:"",pct:"",monto:""}),r.push({seccion:"",categoria:"",subcategoria:"",concepto:"",pct:"",monto:""}),r.push({seccion:c.repName||"________________________",categoria:c.contName||"________________________",subcategoria:c.revName||"________________________",concepto:"",pct:"",monto:""}),r.push({seccion:c.repTitle||"Representante Legal",categoria:`${c.contTitle||"Contador"}${c.contLicense?" ("+c.contLicense+")":""}`,subcategoria:`${c.revTitle||"Revisor Fiscal"}${c.revLicense?" ("+c.revLicense+")":""}`,concepto:"",pct:"",monto:""})}exportToExcel(r,[{key:"seccion",label:"Flujo / Sección"},{key:"categoria",label:"Categoría"},{key:"subcategoria",label:"Subcategoría"},{key:"concepto",label:"Detalle de Comprobante Contable"},{key:"pct",label:"% Participación / Absorción"},{key:"monto",label:"Monto ($)"}],`flujo_caja_${t.fromDate}_a_${t.toDate}`)}async function Go(){const t=window._cfReportData;if(t)try{const r=ne();if(!r)return;const c=new r({orientation:"portrait",unit:"pt",format:"letter"}),v=await Kt(),d=re(c,v,{title:"Reporte de Flujo de Caja (Método Directo)",subtitles:[`Periodo: ${t.fromDate} a ${t.toDate}`,`Saldo Inicial: ${Z(t.initialBalance)}  |  Saldo Final: ${Z(t.finalBalance)}`,`Ingresos: +${Z(t.totalInflows)}  |  Egresos: -${Z(t.totalOutflows)}`,`Flujo Neto del Periodo: ${t.netFlow>=0?"+":""}${Z(t.netFlow)}`]}),T=[];T.push([{content:"RESUMEN DEL PERÍODO",colSpan:5,styles:{fontStyle:"bold",fillColor:[230,235,245],textColor:[13,33,55]}}]),T.push(["(+) Ingresos de Efectivo","","","",Z(t.totalInflows)]),T.push(["(-) Egresos de Efectivo","","","",`-${Z(t.totalOutflows)}`]),T.push(["(=) Flujo Neto del Período","","","",Z(t.netFlow)]);const N=t.flowItems.filter(g=>g.type==="Ingreso"),D=t.flowItems.filter(g=>g.type==="Egreso");T.push([{content:"INGRESOS DE EFECTIVO",colSpan:5,styles:{fontStyle:"bold",fillColor:[240,240,240],textColor:[13,33,55]}}]),N.length?N.forEach(g=>{T.push([g.txDate,g.txNumber,g.subcategory,`${g.accountCode} - ${g.accountName}`,Z(g.amount)])}):T.push([{content:"No se registraron ingresos.",colSpan:5,styles:{textColor:[120,120,120]}}]),T.push([{content:"EGRESOS DE EFECTIVO",colSpan:5,styles:{fontStyle:"bold",fillColor:[240,240,240],textColor:[13,33,55]}}]),D.length?D.forEach(g=>{T.push([g.txDate,g.txNumber,g.subcategory,`${g.accountCode} - ${g.accountName}`,Z(g.amount)])}):T.push([{content:"No se registraron egresos.",colSpan:5,styles:{textColor:[120,120,120]}}]),c.autoTable({startY:d.startY,head:[["Fecha","Documento","Subcategoría","Contrapartida / Cuenta","Monto"]],body:T,theme:"plain",margin:{top:d.startY,left:d.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.5,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:50},1:{cellWidth:60},2:{cellWidth:130},3:{cellWidth:244},4:{cellWidth:80,halign:"right"}}}),t.includeSignatures&&await ke(c,c.lastAutoTable.finalY);const F=c.internal.getNumberOfPages();for(let g=1;g<=F;g++)c.setPage(g),Zt(c,g);c.save(`flujo_caja_directo_${t.fromDate}_a_${t.toDate}.pdf`)}catch(r){showToast(`Error al generar PDF: ${r.message}`,"error")}}async function Uo(){var r;const t=qt();if(t){t.innerHTML='<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Análisis Financiero...</div>';try{const c=await API.getPhBudgets().catch(()=>[]),v=new Date().getFullYear();t.innerHTML=`
      <div class="p-5 border-b space-y-4" style="border-color:#F3F4F6">
        <h4 class="font-bold text-lg text-gray-800" style="color:#0D2137"><i class="fas fa-chart-line mr-2 text-indigo-600"></i>Análisis Financiero Integrado</h4>
        <p class="text-xs text-gray-500 font-medium">Relaciona la Cartera por cobrar, el Flujo de Caja real y la Ejecución Presupuestal anual con representaciones estadísticas.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label class="form-label font-bold text-xs text-gray-500">Presupuesto Referencia (PH)</label>
            <select id="fa-budget-id" class="form-input text-xs mt-1 w-full" style="height:34px">
              ${c.map(d=>`<option value="${d.id}" data-year="${d.year}">${d.year} - ${a(d.name)}</option>`).join("")}
              ${c.length===0?'<option value="">— No hay presupuestos configurados —</option>':""}
            </select>
          </div>
          <div>
            <label class="form-label font-bold text-xs text-gray-500">Año del Análisis</label>
            <input type="number" id="fa-year" class="form-input text-xs mt-1 w-full" style="height:34px" value="${v}">
          </div>
          <button class="btn btn-primary text-xs w-full py-2" id="btn-gen-fa" style="height:34px"><i class="fas fa-arrows-rotate mr-1"></i>Calcular Análisis</button>
        </div>
      </div>
      <div id="fa-results" class="p-5 text-sm text-center text-gray-400">Selecciona los parámetros y haz clic en Calcular Análisis.</div>
    `,(r=$("#btn-gen-fa"))==null||r.addEventListener("click",qo)}catch(c){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(c.message)}</div>`}}}async function qo(){const t=getSelectVal("fa-budget-id"),r=getInputVal("fa-year");if(!t||!r)return showToast("Por favor selecciona un presupuesto y año válido.","warning");const c=$("#fa-results");if(c){c.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Análisis Financiero...</div>';try{const[v,{transactions:d,txLines:T},N]=await Promise.all([API.getBudgetExecution(t,r).catch(()=>[]),Ue(),We({mode:"cxc",asOfDate:`${r}-12-31`}).catch(()=>[])]),{accounts:D}=await me(),F=new Map(D.map(V=>[V.id,V])),g=Object.fromEntries(d.map(V=>[V.id,V]));let l=0,f=0;const y=Array.from({length:12},(V,J)=>({month:J+1,inflow:0,outflow:0})),o=new Set(d.filter(V=>V.date.startsWith(r)&&V.status==="active").map(V=>V.id)),L=new Map;for(const V of T)o.has(V.tx_id)&&(L.has(V.tx_id)||L.set(V.tx_id,[]),L.get(V.tx_id).push(V));L.forEach((V,J)=>{var W,q;const ot=g[J],et=Number(ot.date.substring(5,7))-1,ut=[];for(const C of V){const Y=((W=C.expand)==null?void 0:W.account_id)||F.get(C.account_id);(q=Y==null?void 0:Y.code)!=null&&q.startsWith("11")&&ut.push(C)}if(ut.length===0)return;const X=ut.reduce((C,Y)=>C+Number(Y.debit||0),0),nt=ut.reduce((C,Y)=>C+Number(Y.credit||0),0),z=X-nt;if(!(Math.abs(z)<.01))if(z>0)l+=z,et>=0&&et<12&&(y[et].inflow+=z);else{const C=Math.abs(z);f+=C,et>=0&&et<12&&(y[et].outflow+=C)}});const _=l-f;let w=0;const E={por_vencer:0,b0_30:0,b31_60:0,b61_90:0,b90p:0};N.forEach(V=>{w+=V.open,E.hasOwnProperty(V.bucket)&&(E[V.bucket]+=V.open)});const m=v.reduce((V,J)=>V+J.annual_amount,0),n=v.reduce((V,J)=>V+Math.abs(J.executed||0),0),s=m>0?n/m*100:0,e=[...v].sort((V,J)=>Math.abs(J.executed||0)-Math.abs(V.executed||0)).slice(0,4),i=600,p=220,u=60,R=20,I=20,b=40,G=i-u-R,B=p-I-b,x=Math.max(...y.map(V=>Math.max(V.inflow,V.outflow)),1e4);let k="";for(let V=0;V<=4;V++){const J=I+B*V/4,ot=x*(4-V)/4;k+=`
        <line x1="${u}" y1="${J}" x2="${i-R}" y2="${J}" stroke="#E5E7EB" stroke-width="1" stroke-dasharray="3,3" />
        <text x="${u-8}" y="${J+3}" fill="#9CA3AF" font-size="9" text-anchor="end">${fmt(ot)}</text>
      `}const H=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],A=G/12,S=A*.35;let U="";y.forEach((V,J)=>{const ot=u+J*A+A/2,et=ot-S-1,ut=V.inflow/x*B,X=I+B-ut,nt=ot+1,z=V.outflow/x*B,W=I+B-z;U+=`
        <rect x="${et}" y="${X}" width="${S}" height="${Math.max(ut,2)}" fill="#10B981" rx="2" class="transition-all hover:opacity-85" title="Ingresos: ${fmt(V.inflow)}" />
      `,U+=`
        <rect x="${nt}" y="${W}" width="${S}" height="${Math.max(z,2)}" fill="#EF4444" rx="2" class="transition-all hover:opacity-85" title="Egresos: ${fmt(V.outflow)}" />
      `,U+=`
        <text x="${ot}" y="${p-b+16}" fill="#4B5563" font-size="10" font-weight="600" text-anchor="middle">${H[J]}</text>
      `});const P=`
      <svg viewBox="0 0 ${i} ${p}" width="100%" height="100%">
        ${k}
        ${U}
        <!-- Base Line -->
        <line x1="${u}" y1="${I+B}" x2="${i-R}" y2="${I+B}" stroke="#9CA3AF" stroke-width="1" />
      </svg>
    `,h={por_vencer:w>0?E.por_vencer/w*100:0,b0_30:w>0?E.b0_30/w*100:0,b31_60:w>0?E.b31_60/w*100:0,b61_90:w>0?E.b61_90/w*100:0,b90p:w>0?E.b90p/w*100:0};let j=[];_<0?j.push({type:"danger",title:"Flujo de Caja Anual Negativo",desc:`Las salidas de dinero superan las entradas en **${fmt(Math.abs(_))}**. Esto representa una descapitalización o dependencia de reservas acumuladas.`}):j.push({type:"success",title:"Superávit de Caja del Período",desc:`El flujo neto del año es positivo en **${fmt(_)}**, indicando una buena salud de caja.`});const O=l>0?w/l*100:0;O>25&&j.push({type:"warning",title:"Cartera Acumulada Alta",desc:`La cartera pendiente representa el **${O.toFixed(1)}%** del total de ingresos del disponible del año. Se sugiere intensificar gestión de recaudo.`});const M=w>0?E.b90p/w*100:0;M>15&&j.push({type:"danger",title:"Cartera Vencida Crítica (>90 Días)",desc:`El **${M.toFixed(1)}%** de la cartera pendiente (**${fmt(E.b90p)}**) tiene más de 90 días de mora. Requiere provisión o cobro coactivo immediato.`}),n>m&&j.push({type:"warning",title:"Sobreejecución Presupuestal General",desc:`Los gastos reales acumulados superan el presupuesto anual configurado en un **${(n/m*100-100).toFixed(1)}%**.`}),v.forEach(V=>{var ot,et,ut,X;const J=Math.abs(V.executed||0)-V.annual_amount;J>0&&V.annual_amount>0&&j.push({type:"warning",title:`Rubro Sobreejecutado: ${(et=(ot=V.expand)==null?void 0:ot.account_id)==null?void 0:et.code}`,desc:`La cuenta **${(X=(ut=V.expand)==null?void 0:ut.account_id)==null?void 0:X.name}** presenta una desviación presupuestal de **+${fmt(J)}** (${(Math.abs(V.executed)/V.annual_amount*100).toFixed(0)}% de ejecución).`})}),c.innerHTML=`
      <!-- KPI Widgets Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6 text-left">
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <span class="text-xs font-bold text-gray-400 uppercase">Flujo Neto Anual</span>
          <p class="text-2xl font-black mt-1 ${_>=0?"text-emerald-600":"text-rose-600"}">${_>=0?"+":""}${fmt(_)}</p>
          <span class="text-[10px] text-gray-500">Ingresos: ${fmt(l)} · Egresos: ${fmt(f)}</span>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <span class="text-xs font-bold text-gray-400 uppercase">Cartera Total</span>
          <p class="text-2xl font-black mt-1 text-blue-900">${fmt(w)}</p>
          <span class="text-[10px] text-gray-500">Saldo por cobrar copropietarios</span>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <span class="text-xs font-bold text-gray-400 uppercase">Ejecución Presupuestal</span>
          <p class="text-2xl font-black mt-1 text-gray-800">${s.toFixed(1)}%</p>
          <span class="text-[10px] text-gray-500">Gastado: ${fmt(n)} de ${fmt(m)}</span>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm bg-gradient-to-br from-indigo-50 to-indigo-100/50" style="border-color:#C7D2FE">
          <span class="text-xs font-bold text-indigo-700 uppercase">Rendimiento Liquidez</span>
          <p class="text-2xl font-black mt-1 text-indigo-950">${_>0&&w>0?(_/w).toFixed(2):"0.00"}</p>
          <span class="text-[10px] text-indigo-600">Índice Flujo vs Deuda por Cobrar</span>
        </div>
      </div>

      <!-- Main Visualizations Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6 text-left">
        <!-- Monthly cash flow chart -->
        <div class="bg-white rounded-2xl border p-5 lg:col-span-2 shadow-sm" style="border-color:#E5E7EB">
          <div class="flex items-center justify-between mb-4">
            <h5 class="font-bold text-gray-800"><i class="fas fa-chart-bar mr-2 text-emerald-600"></i>Ingresos (verde) vs Egresos (rojo) Mensuales</h5>
            <span class="text-[10px] text-gray-400 font-bold uppercase">Variación del Disponible</span>
          </div>
          <div class="w-full flex items-center justify-center p-2">
            ${P}
          </div>
        </div>

        <!-- Aging Cartera bar -->
        <div class="bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between" style="border-color:#E5E7EB">
          <div>
            <h5 class="font-bold text-gray-800 mb-2"><i class="fas fa-hourglass-half mr-2 text-blue-700"></i>Maduración de Cartera PH</h5>
            <p class="text-[10px] text-gray-400 font-bold uppercase mb-4">Estructura por Edades</p>
            
            <div class="flex rounded-full overflow-hidden h-6 w-full mb-5 bg-gray-100">
              ${h.por_vencer>0?`<div class="bg-emerald-500 h-full transition-all" style="width: ${h.por_vencer}%" title="Por Vencer"></div>`:""}
              ${h.b0_30>0?`<div class="bg-amber-400 h-full transition-all" style="width: ${h.b0_30}%" title="0-30 días"></div>`:""}
              ${h.b31_60>0?`<div class="bg-orange-500 h-full transition-all" style="width: ${h.b31_60}%" title="31-60 días"></div>`:""}
              ${h.b61_90>0?`<div class="bg-red-500 h-full transition-all" style="width: ${h.b61_90}%" title="61-90 días"></div>`:""}
              ${h.b90p>0?`<div class="bg-rose-700 h-full transition-all" style="width: ${h.b90p}%" title=">90 días"></div>`:""}
            </div>
            
            <div class="space-y-2 text-xs">
              <div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-full bg-emerald-500"></div><span>Por Vencer:</span></div><span class="font-bold">${fmt(E.por_vencer)} (${h.por_vencer.toFixed(1)}%)</span></div>
              <div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-full bg-amber-400"></div><span>0 - 30 días:</span></div><span class="font-bold">${fmt(E.b0_30)} (${h.b0_30.toFixed(1)}%)</span></div>
              <div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-full bg-orange-500"></div><span>31 - 60 días:</span></div><span class="font-bold">${fmt(E.b31_60)} (${h.b31_60.toFixed(1)}%)</span></div>
              <div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-full bg-red-50"></div><span>61 - 90 días:</span></div><span class="font-bold">${fmt(E.b61_90)} (${h.b61_90.toFixed(1)}%)</span></div>
              <div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-full bg-rose-700"></div><span class="font-bold text-rose-800">Más de 90 días:</span></div><span class="font-bold text-rose-800">${fmt(E.b90p)} (${h.b90p.toFixed(1)}%)</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Execution progress and Auditor Panel -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <!-- Budget Execution indicators -->
        <div class="bg-white rounded-2xl border p-5 shadow-sm" style="border-color:#E5E7EB">
          <h5 class="font-bold text-gray-800 mb-3"><i class="fas fa-sack-dollar mr-2 text-indigo-700"></i>Ejecución Presupuestal de Rubros Principales</h5>
          <div class="space-y-4 mt-2">
            ${e.map(V=>{var X,nt,z,W;const J=Math.abs(V.executed||0),ot=V.annual_amount,et=ot>0?J/ot*100:0,ut=et>100?"bg-red-500":et>90?"bg-amber-500":"bg-emerald-500";return`
                <div>
                  <div class="flex items-center justify-between text-xs mb-1">
                    <span class="font-bold text-gray-700">${(nt=(X=V.expand)==null?void 0:X.account_id)==null?void 0:nt.code} - ${a((W=(z=V.expand)==null?void 0:z.account_id)==null?void 0:W.name)}</span>
                    <span class="font-bold text-gray-500">${fmt(J)} de ${fmt(ot)} (${et.toFixed(0)}%)</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div class="${ut} h-full" style="width: ${Math.min(et,100)}%"></div>
                  </div>
                </div>
              `}).join("")}
            ${e.length===0?'<p class="text-xs text-gray-400 py-4 text-center">No hay datos de presupuesto ejecutados.</p>':""}
          </div>
        </div>

        <!-- Auditor panel details -->
        <div class="bg-white rounded-2xl border p-5 shadow-sm" style="border-color:#E5E7EB">
          <h5 class="font-bold text-gray-800 mb-3"><i class="fas fa-clipboard-check mr-2 text-indigo-700"></i>Panel de Conclusiones de Auditoría</h5>
          <div class="space-y-3 max-h-[260px] overflow-y-auto">
            ${j.map(V=>`
              <div class="p-3 rounded-xl border flex gap-3 text-xs ${V.type==="danger"?"bg-rose-50 border-rose-200 text-rose-800":V.type==="warning"?"bg-amber-50 border-amber-200 text-amber-800":"bg-emerald-50 border-emerald-200 text-emerald-800"}">
                <div class="mt-0.5">
                  <i class="fas ${V.type==="danger"?"fa-circle-xmark text-rose-600":V.type==="warning"?"fa-circle-exclamation text-amber-600":"fa-circle-check text-emerald-600"} text-base"></i>
                </div>
                <div>
                  <h6 class="font-bold uppercase tracking-wide">${V.title}</h6>
                  <p class="mt-1 leading-relaxed">${V.desc}</p>
                </div>
              </div>
            `).join("")}
            ${j.length===0?'<p class="text-xs text-gray-400 py-6 text-center">No se encontraron alarmas contables en este análisis.</p>':""}
          </div>
        </div>
      </div>
    `}catch(v){c.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${a(v.message)}</div>`}}}async function Yo(t="",r=""){var v,d,T,N;const c=qt();if(c){c.innerHTML='<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Reporte de Ejecución...</div>';try{const D=await API.getPhBudgets().catch(()=>[]),F=new Date().getFullYear();c.innerHTML=`
      <div class="p-5 border-b space-y-4" style="border-color:#F3F4F6">
        <h4 class="font-bold text-lg text-gray-800" style="color:#0D2137"><i class="fas fa-table-list mr-2 text-emerald-600"></i>Reporte Detallado de Ejecución Presupuestal</h4>
        <p class="text-xs text-gray-500">Realice un seguimiento mes a mes y consulte el desglose detallado de las transacciones de ejecución.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div>
            <label class="text-xs font-semibold text-gray-500">Presupuesto</label>
            <select id="pbd-budget-id" class="form-input mt-1 w-full text-xs" style="height:34px">
              ${D.map(g=>`<option value="${g.id}" data-year="${g.year}" ${g.id===t?"selected":""}>${g.year} - ${a(g.name)}</option>`).join("")}
              ${D.length===0?'<option value="">— No hay presupuestos —</option>':""}
            </select>
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500">Año del Reporte</label>
            <input type="number" id="pbd-year" class="form-input mt-1 w-full text-xs" style="height:34px" value="${r||F}" />
          </div>
          <div class="md:col-span-2 flex items-end gap-2">
            <button class="btn btn-primary flex-1 text-xs py-2" id="btn-gen-pbd" style="height:34px"><i class="fas fa-play mr-1"></i>Generar</button>
            <button class="btn btn-outline text-xs py-2" id="btn-exp-pbd" style="height:34px" disabled><i class="fas fa-file-excel mr-1"></i>Excel</button>
            <button class="btn btn-outline text-xs py-2" id="btn-pdf-pbd" style="height:34px" disabled><i class="fas fa-file-pdf mr-1"></i>PDF</button>
          </div>
        </div>
      </div>
      <div id="pbd-results" class="p-5 text-sm text-center text-gray-400">Configura los parámetros y haz clic en Generar.</div>
      <div id="pbd-drilldown-container" class="p-5 border-t hidden" style="border-color:#F3F4F6">
        <h5 class="font-bold text-gray-800 mb-3" id="pbd-drilldown-title"><i class="fas fa-magnifying-glass-chart mr-2 text-indigo-600"></i>Detalle de Transacciones</h5>
        <div class="overflow-x-auto bg-white rounded-2xl border" style="border-color:#E5E7EB">
          <table class="data-table text-xs" id="pbd-drilldown-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Comprobante</th>
                <th>Tercero</th>
                <th>Cuenta Auxiliar</th>
                <th>Descripción</th>
                <th class="text-right">Débito</th>
                <th class="text-right">Crédito</th>
                <th class="text-right">Neto</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody id="pbd-drilldown-body">
              <tr>
                <td colspan="9" class="text-center py-6 text-gray-400">Haz clic en alguna celda mensual o total en la tabla de arriba para ver las transacciones.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>`,(v=$("#btn-gen-pbd"))==null||v.addEventListener("click",()=>oo()),(d=$("#btn-exp-pbd"))==null||d.addEventListener("click",()=>Jo()),(T=$("#btn-pdf-pbd"))==null||T.addEventListener("click",()=>Ko()),(N=$("#pbd-budget-id"))==null||N.addEventListener("change",g=>{const l=g.target,y=l.options[l.selectedIndex].dataset.year;if(y){const o=$("#pbd-year");o&&(o.value=y)}}),t&&r&&setTimeout(()=>oo(t,r),100)}catch(D){c.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(D.message)}</div>`}}}async function oo(t="",r=""){var N;const c=t||getSelectVal("pbd-budget-id"),v=r||getInputVal("pbd-year");if(!c||!v)return showToast("Por favor selecciona un presupuesto y año válido.","warning");const d=$("#pbd-results");if(!d)return;d.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando ejecución presupuestal...</div>';const T=$("#pbd-drilldown-container");T&&T.classList.add("hidden");try{const D=$("#pbd-budget-id"),F=((N=D==null?void 0:D.options[D.selectedIndex])==null?void 0:N.text)||`Presupuesto ${v}`,{budgetLines:g,txLines:l}=await API.getBudgetExecutionDetail(c,v);window._detailedBudgetReportData={budgetLines:g,txLines:l,budgetName:F,budgetYear:v},Ba(g,l);const f=$("#btn-exp-pbd"),y=$("#btn-pdf-pbd");f&&(f.disabled=!1),y&&(y.disabled=!1)}catch(D){d.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${a(D.message)}</div>`}}function Ba(t,r){const c=$("#pbd-results");if(!c)return;if(t.length===0){c.innerHTML='<div class="p-8 text-center text-gray-500">Este presupuesto no tiene rubros configurados.</div>';return}let d=`
    <div class="overflow-x-auto bg-white rounded-2xl border" style="border-color:#E5E7EB">
      <table class="data-table text-[11px]">
        <thead>
          <tr>
            <th class="sticky-left" style="background:#F9FAFB">Rubro / Cuenta</th>
            <th class="text-right">Presupuesto</th>
            ${["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"].map(l=>`<th class="text-right">${l}</th>`).join("")}
            <th class="text-right">Total Ejec.</th>
            <th class="text-right">Diferencia</th>
            <th class="text-right">% Ejec.</th>
          </tr>
        </thead>
        <tbody>`,T=0,N=0;const D=new Array(12).fill(0);t.forEach((l,f)=>{var E,m,n,s;const y=l.annual_amount-Math.abs(l.executed),o=l.annual_amount>0?Math.abs(l.executed)/l.annual_amount*100:0,L=o>100?"text-red-600":o>90?"text-amber-600":"text-green-600";T+=l.annual_amount,N+=Math.abs(l.executed);const _=((m=(E=l.expand)==null?void 0:E.account_id)==null?void 0:m.code)||"",w=((s=(n=l.expand)==null?void 0:n.account_id)==null?void 0:s.name)||"";d+=`
      <tr class="hover:bg-gray-50 transition-colors">
        <td class="sticky-left font-semibold" style="background:#FFF">${_} - ${a(w)}</td>
        <td class="text-right font-semibold text-gray-700">${fmt(l.annual_amount)}</td>
        ${l.monthly_executed.map((e,i)=>{D[i]+=Math.abs(e);const p=Math.abs(e),u=p>.01;return`
            <td class="text-right ${u?"font-medium text-blue-600 cursor-pointer hover:underline":"text-gray-300"}" 
                onclick="${u?`window.showDetailedBudgetDrilldown('${l.id}', ${i})`:""}">
              ${u?fmt(p):"$0"}
            </td>`}).join("")}
        <td class="text-right font-bold text-gray-800 cursor-pointer hover:underline" onclick="window.showDetailedBudgetDrilldown('${l.id}', -1)">
          ${fmt(Math.abs(l.executed))}
        </td>
        <td class="text-right font-semibold ${y<0?"text-red-600":"text-gray-500"}">${fmt(y)}</td>
        <td class="text-right font-bold ${L}">${o.toFixed(0)}%</td>
      </tr>`});const F=T-N,g=T>0?N/T*100:0;d+=`
    <tr class="bg-gray-50 font-bold border-t text-[11px]" style="border-color:#D1D5DB">
      <td class="sticky-left" style="background:#F9FAFB">TOTALES</td>
      <td class="text-right">${fmt(T)}</td>
      ${D.map(l=>`<td class="text-right">${fmt(l)}</td>`).join("")}
      <td class="text-right">${fmt(N)}</td>
      <td class="text-right ${F<0?"text-red-600":""}">${fmt(F)}</td>
      <td class="text-right ${g>100?"text-red-600":"text-green-600"}">${g.toFixed(0)}%</td>
    </tr>`,d+=`
        </tbody>
      </table>
    </div>`,c.innerHTML=d}function Ma(t,r){var y,o,L,_,w,E;const c=window._detailedBudgetReportData;if(!c)return;const v=$("#pbd-drilldown-container"),d=$("#pbd-drilldown-title"),T=$("#pbd-drilldown-body");if(!v||!d||!T)return;const N=c.budgetLines.find(m=>m.id===t);if(!N)return;const D=((o=(y=N.expand)==null?void 0:y.account_id)==null?void 0:o.code)||"";(_=(L=N.expand)==null?void 0:L.account_id)!=null&&_.name;const F=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],g=r>=0?F[r]:"Todo el año";d.innerHTML=`<i class="fas fa-magnifying-glass-chart mr-2 text-indigo-600"></i>Detalle de Transacciones: <span class="text-blue-900 font-bold">${D}</span> (${g})`;const l=(E=(w=N.expand)==null?void 0:w.account_id)==null?void 0:E.code;if(!l)return;let f=c.txLines.filter(m=>{var s,e;return(((e=(s=m.expand)==null?void 0:s.account_id)==null?void 0:e.code)||"").startsWith(l)});if(r>=0&&(f=f.filter(m=>{var e,i;const n=(i=(e=m.expand)==null?void 0:e.tx_id)==null?void 0:i.date;return n?new Date(n+"T00:00:00Z").getUTCMonth()===r:!1})),f.sort((m,n)=>{var s,e,i,p;return String(((e=(s=n.expand)==null?void 0:s.tx_id)==null?void 0:e.date)||"").localeCompare(String(((p=(i=m.expand)==null?void 0:i.tx_id)==null?void 0:p.date)||""))}),f.length===0)T.innerHTML=`
      <tr>
        <td colspan="9" class="text-center py-6 text-gray-400">No se encontraron transacciones para este rubro en ${g}.</td>
      </tr>`;else{let m="";f.forEach(n=>{var G,B,x,k,H,A,S,U,P,h,j,O,M,V,J,ot;const s=((B=(G=n.expand)==null?void 0:G.tx_id)==null?void 0:B.date)||"",e=((k=(x=n.expand)==null?void 0:x.tx_id)==null?void 0:k.number)||"",i=((A=(H=n.expand)==null?void 0:H.tx_id)==null?void 0:A.id)||"",p=((U=(S=n.expand)==null?void 0:S.third_party_id)==null?void 0:U.name)||"Sin tercero";`${((h=(P=n.expand)==null?void 0:P.account_id)==null?void 0:h.code)||""}${((O=(j=n.expand)==null?void 0:j.account_id)==null?void 0:O.name)||""}`;const u=String(n.description||"").trim()||String(((V=(M=n.expand)==null?void 0:M.tx_id)==null?void 0:V.description)||"").trim(),R=n.debit||0,I=n.credit||0,b=R-I;m+=`
        <tr class="hover:bg-gray-50 transition-colors">
          <td>${s}</td>
          <td class="font-semibold text-gray-700">${e}</td>
          <td>${a(p)}</td>
          <td><span class="font-semibold">${((ot=(J=n.expand)==null?void 0:J.account_id)==null?void 0:ot.code)||""}</span></td>
          <td title="${a(u)}" style="max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a(u)}</td>
          <td class="text-right text-gray-600">${fmt(R)}</td>
          <td class="text-right text-gray-600">${fmt(I)}</td>
          <td class="text-right font-semibold ${b<0?"text-red-600":"text-gray-700"}">${fmt(b)}</td>
          <td>
            <button class="btn btn-outline btn-xs" onclick="window.seeTxDetail('${i}')" title="Ver asiento contable">
              <i class="fas fa-eye text-indigo-600"></i>
            </button>
          </td>
        </tr>`}),T.innerHTML=m}v.classList.remove("hidden"),v.scrollIntoView({behavior:"smooth"})}function Jo(){const t=window._detailedBudgetReportData;if(!t)return;const r=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:""},c=r.companyNit?`${r.companyName.toUpperCase()} — NIT: ${r.companyNit}`:r.companyName.toUpperCase(),v=[[c],["Ejecución Presupuestal Detallada - "+t.budgetName+" ("+t.budgetYear+")"],[],["Cuenta","Presupuesto Anual","Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic","Total Ejecutado","Diferencia","% Ejecución"]];(t.budgetLines||[]).forEach(F=>{var E,m,n,s;const g=Number(F.annual_amount||0),l=Math.abs(Number(F.executed||0)),f=g-l,y=g>0?l/g*100:0,o=((m=(E=F.expand)==null?void 0:E.account_id)==null?void 0:m.code)||"",L=((s=(n=F.expand)==null?void 0:n.account_id)==null?void 0:s.name)||"",_=Array.isArray(F.monthly_executed)?F.monthly_executed.slice(0,12):Array(12).fill(0);for(;_.length<12;)_.push(0);const w=[`${o} - ${L}`,g,..._.map(e=>Math.abs(Number(e||0))),l,f,y/100];v.push(w)});const d=window.XLSX.utils.aoa_to_sheet(v),T=[[c],["Detalle de Transacciones de Ejecución Presupuestal - "+t.budgetName],[],["Fecha","Comprobante","Tercero","Cuenta Contable","Descripción","Débito","Crédito","Neto"]];(Array.isArray(t.txLines)?t.txLines:[]).forEach(F=>{var _,w,E,m,n,s,e,i,p,u,R,I;const g=((w=(_=F.expand)==null?void 0:_.tx_id)==null?void 0:w.date)||"",l=((m=(E=F.expand)==null?void 0:E.tx_id)==null?void 0:m.number)||"",f=((s=(n=F.expand)==null?void 0:n.third_party_id)==null?void 0:s.name)||"Sin tercero",y=`${((i=(e=F.expand)==null?void 0:e.account_id)==null?void 0:i.code)||""} - ${((u=(p=F.expand)==null?void 0:p.account_id)==null?void 0:u.name)||""}`,o=String(F.description||"").trim()||String(((I=(R=F.expand)==null?void 0:R.tx_id)==null?void 0:I.description)||"").trim(),L=(F.debit||0)-(F.credit||0);T.push([g,l,f,y,o,F.debit||0,F.credit||0,L])});const N=window.XLSX.utils.aoa_to_sheet(T),D=window.XLSX.utils.book_new();window.XLSX.utils.book_append_sheet(D,d,"Resumen Mensual"),window.XLSX.utils.book_append_sheet(D,N,"Detalle de Transacciones"),window.XLSX.writeFile(D,`Ejecucion_Presupuestal_Detallada_${t.budgetYear}_${todayStr()}.xlsx`)}async function Ko(){var r,c;const t=window._detailedBudgetReportData;if(t)try{const v=ne();if(!v)return;const d=new v({orientation:"landscape",unit:"pt",format:"letter"}),T=await Kt(),N=re(d,T,{title:"Reporte de Ejecución Presupuestal Detallada",subtitles:[`Presupuesto: ${t.budgetName} (${t.budgetYear})`,`Ejecutado Total: ${Z(t.budgetLines.reduce((L,_)=>L+Math.abs(_.executed||0),0))}`]}),D=[{header:"Cuenta",dataKey:"account"},{header:"Pres. Anual",dataKey:"budget"},{header:"Ene",dataKey:"m1"},{header:"Feb",dataKey:"m2"},{header:"Mar",dataKey:"m3"},{header:"Abr",dataKey:"m4"},{header:"May",dataKey:"m5"},{header:"Jun",dataKey:"m6"},{header:"Jul",dataKey:"m7"},{header:"Ago",dataKey:"m8"},{header:"Sep",dataKey:"m9"},{header:"Oct",dataKey:"m10"},{header:"Nov",dataKey:"m11"},{header:"Dic",dataKey:"m12"},{header:"Total Ejec.",dataKey:"total"},{header:"Diferencia",dataKey:"diff"},{header:"% Ejec.",dataKey:"perc"}],F=t.budgetLines.map(L=>{var n,s,e,i;const _=L.annual_amount-Math.abs(L.executed),w=L.annual_amount>0?Math.abs(L.executed)/L.annual_amount*100:0,E=((s=(n=L.expand)==null?void 0:n.account_id)==null?void 0:s.code)||"",m=((i=(e=L.expand)==null?void 0:e.account_id)==null?void 0:i.name)||"";return{account:`${E} - ${m}`,budget:Z(L.annual_amount),m1:Z(Math.abs(L.monthly_executed[0])),m2:Z(Math.abs(L.monthly_executed[1])),m3:Z(Math.abs(L.monthly_executed[2])),m4:Z(Math.abs(L.monthly_executed[3])),m5:Z(Math.abs(L.monthly_executed[4])),m6:Z(Math.abs(L.monthly_executed[5])),m7:Z(Math.abs(L.monthly_executed[6])),m8:Z(Math.abs(L.monthly_executed[7])),m9:Z(Math.abs(L.monthly_executed[8])),m10:Z(Math.abs(L.monthly_executed[9])),m11:Z(Math.abs(L.monthly_executed[10])),m12:Z(Math.abs(L.monthly_executed[11])),total:Z(Math.abs(L.executed)),diff:Z(_),perc:`${w.toFixed(0)}%`}}),g=t.budgetLines.reduce((L,_)=>L+_.annual_amount,0),l=t.budgetLines.reduce((L,_)=>L+Math.abs(_.executed),0),f=g-l,y=g>0?l/g*100:0,o=new Array(12).fill(0);if(t.budgetLines.forEach(L=>{for(let _=0;_<12;_++)o[_]+=Math.abs(L.monthly_executed[_])}),F.push({account:"TOTALES",budget:Z(g),m1:Z(o[0]),m2:Z(o[1]),m3:Z(o[2]),m4:Z(o[3]),m5:Z(o[4]),m6:Z(o[5]),m7:Z(o[6]),m8:Z(o[7]),m9:Z(o[8]),m10:Z(o[9]),m11:Z(o[10]),m12:Z(o[11]),total:Z(l),diff:Z(f),perc:`${y.toFixed(0)}%`}),d.autoTable({startY:N.startY,margin:{left:N.marginLeft,right:d.internal.pageSize.getWidth()-N.marginRight},columns:D,body:F,theme:"grid",styles:{fontSize:6.5,cellPadding:2},headStyles:{fillColor:[13,33,55],textColor:255,fontStyle:"bold"},didDrawPage:L=>{Zt(d,L.pageNumber)}}),Array.isArray(t.txLines)&&t.txLines.length>0){let L=(((r=d.lastAutoTable)==null?void 0:r.finalY)||((c=d.previousAutoTable)==null?void 0:c.finalY)||N.startY)+18;L>d.internal.pageSize.getHeight()-90&&(d.addPage(),L=36),d.setFont("helvetica","bold"),d.setFontSize(9),d.setTextColor(13,33,55),d.text(`Detalle de Transacciones de Ejecución Presupuestal - ${t.budgetName}`,N.marginLeft,L);const _=t.txLines.map(w=>{var R,I,b,G,B,x,k,H,A,S,U,P;const E=((I=(R=w.expand)==null?void 0:R.tx_id)==null?void 0:I.date)||"",m=((G=(b=w.expand)==null?void 0:b.tx_id)==null?void 0:G.number)||"",n=((x=(B=w.expand)==null?void 0:B.third_party_id)==null?void 0:x.name)||"Sin tercero",s=`${((H=(k=w.expand)==null?void 0:k.account_id)==null?void 0:H.code)||""} - ${((S=(A=w.expand)==null?void 0:A.account_id)==null?void 0:S.name)||""}`,e=String(w.description||"").trim()||String(((P=(U=w.expand)==null?void 0:U.tx_id)==null?void 0:P.description)||"").trim(),i=Number(w.debit||0),p=Number(w.credit||0),u=i-p;return[E,m,n,s,e,Z(i),Z(p),Z(u)]});d.autoTable({startY:L+6,margin:{left:N.marginLeft,right:d.internal.pageSize.getWidth()-N.marginRight},head:[["Fecha","Comprobante","Tercero","Cuenta Contable","Descripción","Débito","Crédito","Neto"]],body:_,theme:"grid",styles:{fontSize:6.5,cellPadding:2,overflow:"linebreak"},headStyles:{fillColor:[13,33,55],textColor:255,fontStyle:"bold"},columnStyles:{5:{halign:"right"},6:{halign:"right"},7:{halign:"right"}},didDrawPage:w=>{Zt(d,w.pageNumber)}})}d.save(`Ejecucion_Presupuestal_Detallada_${t.budgetYear}_${todayStr()}.pdf`)}catch(v){showToast("Error al exportar PDF: "+v.message,"error")}}window.renderWithholdingCertificates=ao;window.renderPazYSalvoCertificate=so;window.renderIvaReport=ko;window.renderRetencionesReport=Bo;window.generateIvaReportRows=no;window.generateRetReportRows=ro;window.exportIvaToExcel=Lo;window.exportIvaToPdf=Po;window.exportRetToExcel=Mo;window.exportRetToPdf=Ro;window.renderSalesEmissionReport=Oo;window.renderSalesProductsReport=Vo;window.renderSalesHeatmapReport=jo;window.renderCashFlowReport=Wo;window.generateCashFlowReportRows=Ho;window.exportCashFlowToExcel=zo;window.exportCashFlowToPdf=Go;window.renderFinancialAnalysisReport=Uo;window.generateFinancialAnalysisData=qo;window.renderDetailedBudgetExecutionReport=Yo;window.generateDetailedBudgetExecutionData=oo;window.showDetailedBudgetDrilldown=Ma;window.exportDetailedBudgetToExcel=Jo;window.exportDetailedBudgetToPdf=Ko;window.launchReportModal=Mt;async function Ra(){try{const t=await pb.listAll("bank_accounts",{expand:"account_id",filter:"active=true",sort:"name"});if(!t.length)return showToast("No hay métodos de pago o cuentas bancarias activas registradas.","warning");const r=window._retReportData;if(!r)return;const c=`
      <div class="space-y-4 text-sm text-left">
        <div class="p-3 bg-indigo-50 text-indigo-800 rounded-xl border border-indigo-100">
          <strong>Período:</strong> ${r.fromDate} a ${r.toDate}<br>
          <strong>Total Retenciones Practicadas a Pagar:</strong> ${fmt(r.netSuggested)}
        </div>
        <div class="form-group">
          <label class="form-label">Método / Banco / Caja</label>
          <select id="modal-pay-ret-cuenta" class="form-input">
            <option value="">— Seleccionar —</option>
            ${t.map(v=>`<option value="${v.id}" data-account="${v.account_id}">${a(v.name)} (${a(v.bank)})</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Fecha de Pago</label>
          <input type="date" id="modal-pay-ret-date" class="form-input" value="${todayStr()}">
        </div>
        <div class="form-group">
          <label class="form-label">Observaciones</label>
          <input type="text" id="modal-pay-ret-obs" class="form-input" value="Pago Retenciones Practicadas período ${r.fromDate} a ${r.toDate}">
        </div>
      </div>
    `;openModal("Registrar Pago de Retenciones",c,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="btn-confirm-pay-ret" onclick="window._savePayRetenciones()"><i class="fas fa-check mr-2"></i>Registrar Pago</button>`,!1)}catch(t){showToast(t.message,"error")}}async function Oa(){var g,l,f;const t=$("#modal-pay-ret-cuenta"),r=$("#modal-pay-ret-date"),c=$("#modal-pay-ret-obs"),v=(t==null?void 0:t.value)||"",d=((l=(g=t==null?void 0:t.options[t.selectedIndex])==null?void 0:g.dataset)==null?void 0:l.account)||"",T=(r==null?void 0:r.value)||todayStr(),N=((f=c==null?void 0:c.value)==null?void 0:f.trim())||"";if(!v||!d)return showToast("Selecciona un método de pago válido.","warning");const D=window._retReportData;if(!D||!D.pracLines||!D.pracLines.length)return showToast("No hay datos de retenciones para pagar.","warning");const F=$("#btn-confirm-pay-ret");F&&(F.disabled=!0,F.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Registrando...');try{const y=await pb.listAll("transaction_types",{filter:'code="CE"'});if(!y.length)throw new Error("No se encontró el tipo de transacción CE.");const o=y[0].id,L=new Map;for(const n of D.pracLines){const s=n.line.third_party_id||n.tx.third_party_id;if(!s)continue;const e=n.line.account_id;if(!e)continue;const i=`${e}|${s}`,p=Number(n.net||0);L.set(i,(L.get(i)||0)+p)}const _=[];let w=0,E=1;for(const[n,s]of L.entries()){if(Math.abs(s)<=.01)continue;const[e,i]=n.split("|");_.push({account_id:e,third_party_id:i,debit:s>0?s:0,credit:s<0?Math.abs(s):0,description:`Cierre Retención en la Fuente período ${D.fromDate} a ${D.toDate}`,line_order:E++}),w+=s}if(_.length===0)throw new Error("El saldo neto a pagar para el período seleccionado es cero.");_.push({account_id:d,debit:0,credit:w,description:"Salida de Caja/Bancos por Pago de Retenciones",line_order:E++});const m=await window.API.createTransaction({tx_type_id:o,date:T,description:N||`Pago Retenciones Practicadas Periodo ${D.fromDate} a ${D.toDate}`,status:"active"},_);closeModal(),showToast(`Comprobante de Egreso ${m.number} creado exitosamente.`,"success"),ro()}catch(y){showToast(`Error al registrar pago: ${y.message}`,"error"),F&&(F.disabled=!1,F.innerHTML='<i class="fas fa-check mr-2"></i>Registrar Pago')}}async function Va(){try{const t=await pb.listAll("bank_accounts",{expand:"account_id",filter:"active=true",sort:"name"});if(!t.length)return showToast("No hay métodos de pago o cuentas bancarias activas registradas.","warning");const r=window._ivaReportData;if(!r)return;const c=`
      <div class="space-y-4 text-sm text-left">
        <div class="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100">
          <strong>Período:</strong> ${r.fromDate} a ${r.toDate}<br>
          <strong>Impuesto Neto a Pagar:</strong> ${fmt(r.netSuggested)}
        </div>
        <div class="form-group">
          <label class="form-label">Método / Banco / Caja</label>
          <select id="modal-pay-iva-cuenta" class="form-input">
            <option value="">— Seleccionar —</option>
            ${t.map(v=>`<option value="${v.id}" data-account="${v.account_id}">${a(v.name)} (${a(v.bank)})</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Fecha de Pago</label>
          <input type="date" id="modal-pay-iva-date" class="form-input" value="${todayStr()}">
        </div>
        <div class="form-group">
          <label class="form-label">Observaciones</label>
          <input type="text" id="modal-pay-iva-obs" class="form-input" value="Pago IVA período ${r.fromDate} a ${r.toDate}">
        </div>
      </div>
    `;openModal("Registrar Pago de IVA",c,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="btn-confirm-pay-iva" onclick="window._savePayIva()"><i class="fas fa-check mr-2"></i>Registrar Pago</button>`,!1)}catch(t){showToast(t.message,"error")}}async function ja(){var g,l,f;const t=$("#modal-pay-iva-cuenta"),r=$("#modal-pay-iva-date"),c=$("#modal-pay-iva-obs"),v=(t==null?void 0:t.value)||"",d=((l=(g=t==null?void 0:t.options[t.selectedIndex])==null?void 0:g.dataset)==null?void 0:l.account)||"",T=(r==null?void 0:r.value)||todayStr(),N=((f=c==null?void 0:c.value)==null?void 0:f.trim())||"";if(!v||!d)return showToast("Selecciona un método de pago válido.","warning");const D=window._ivaReportData;if(!D)return;const F=$("#btn-confirm-pay-iva");F&&(F.disabled=!0,F.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Registrando...');try{const y=await pb.listAll("transaction_types",{filter:'code="CE"'});if(!y.length)throw new Error("No se encontró el tipo de transacción CE.");const o=y[0].id,L=new Map;for(const i of D.genLines){const p=i.line.third_party_id||i.tx.third_party_id;if(!p)continue;const u=i.line.account_id;if(!u)continue;const R=`${u}|${p}`,I=Number(i.net||0);L.set(R,(L.get(R)||0)+I)}const _=new Map;for(const i of D.descLines){const p=i.line.third_party_id||i.tx.third_party_id;if(!p)continue;const u=i.line.account_id;if(!u)continue;const R=`${u}|${p}`,I=Number(i.net||0);_.set(R,(_.get(R)||0)+I)}const w=[];let E=1,m=0,n=0;for(const[i,p]of L.entries()){if(Math.abs(p)<=.01)continue;const[u,R]=i.split("|");w.push({account_id:u,third_party_id:R,debit:p>0?p:0,credit:p<0?Math.abs(p):0,description:`Cierre IVA Generado período ${D.fromDate} a ${D.toDate}`,line_order:E++}),m+=p}for(const[i,p]of _.entries()){if(Math.abs(p)<=.01)continue;const[u,R]=i.split("|");w.push({account_id:u,third_party_id:R,debit:p<0?Math.abs(p):0,credit:p>0?p:0,description:`Cierre IVA Descontable período ${D.fromDate} a ${D.toDate}`,line_order:E++}),n+=p}const s=m-n;if(Math.abs(s)<=.01&&w.length===0)throw new Error("El saldo neto de IVA a pagar en el período es cero.");s>.01?w.push({account_id:d,debit:0,credit:s,description:"Salida de Caja/Bancos por Pago de IVA",line_order:E++}):s<-.01&&w.push({account_id:d,debit:Math.abs(s),credit:0,description:"Ingreso a Caja/Bancos por Excedente de IVA / Saldo a Favor",line_order:E++});const e=await window.API.createTransaction({tx_type_id:o,date:T,description:N||`Pago IVA Periodo ${D.fromDate} a ${D.toDate}`,status:"active"},w);closeModal(),showToast(`Comprobante de Egreso ${e.number} creado exitosamente.`,"success"),no()}catch(y){showToast(`Error al registrar pago: ${y.message}`,"error"),F&&(F.disabled=!1,F.innerHTML='<i class="fas fa-check mr-2"></i>Registrar Pago')}}window._openPayRetencionesModal=Ra;window._savePayRetenciones=Oa;window._openPayIvaModal=Va;window._savePayIva=ja;function Qe(t,r,c,v,d){const T=String(t||"").trim(),N=Number(c||0),D=Number(v||0),F=D!==0?Math.round((N-D)/Math.abs(D)*100):0,g=y=>Math.abs(y).toLocaleString("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}),l=F===0?"sin variación significativa respecto al periodo anterior":F>0?`con un incremento del ${F}% respecto al periodo anterior`:`con una disminución del ${Math.abs(F)}% respecto al periodo anterior`,f=d||"el periodo actual";if(T.startsWith("11"))return`Al cierre de ${f}, el rubro "${r}" presenta un saldo de ${g(N)}, ${l}. Corresponde a recursos disponibles en caja y cuentas bancarias de la empresa, valorados al costo histórico. Los recursos en moneda extranjera, de existir, han sido reexpresados a la tasa de cambio representativa del mercado vigente al cierre del periodo.`;if(T.startsWith("12"))return`El rubro "${r}" asciende a ${g(N)} al cierre de ${f}, ${l}. Comprende inversiones en títulos valores y participaciones en otras entidades, registradas al costo de adquisición ajustado por el método de participación o al valor razonable según la política contable vigente.`;if(T.startsWith("13")){const y=N>0&&D>0&&F>20?" Se recomienda revisar la política de provisiones de cartera dado el incremento observado.":"";return`La cartera de "${r}" al cierre de ${f} asciende a ${g(N)}, ${l}. Comprende las obligaciones de clientes y deudores por operaciones comerciales normales. La empresa aplica una política de provisión individual y/o general conforme a las normas contables vigentes.${y}`}return T.startsWith("14")?`Los inventarios de "${r}" presentan un saldo de ${g(N)} al cierre de ${f}, ${l}. El costo se determina por el método de promedio ponderado. El inventario se ha valorado al costo o al valor neto de realización, el que resulte menor, conforme a las políticas contables de la empresa.`:T.startsWith("15")||T.startsWith("16")||T.startsWith("17")?`El rubro "${r}" presenta un saldo de ${g(N)} al cierre de ${f}, ${l}. Los activos se contabilizan al costo histórico menos la depreciación acumulada y las pérdidas por deterioro. La depreciación se calcula por el método de línea recta sobre la vida útil estimada de cada activo.`:T.startsWith("19")?`El saldo de "${r}" al cierre de ${f} asciende a ${g(N)}, ${l}. Comprende activos diferidos, cargos diferidos u otros activos no clasificados en las partidas anteriores. Se amortizan con cargo a resultados durante su vida útil estimada.`:T.startsWith("1")?`El rubro de activos "${r}" presenta un saldo de ${g(N)} al cierre de ${f}, ${l}.`:T.startsWith("21")?`Las obligaciones financieras de "${r}" ascienden a ${g(N)} al cierre de ${f}, ${l}. Corresponden a créditos contratados con entidades financieras para capital de trabajo y/o adquisición de activos. Las tasas de interés y vencimientos están detallados en los documentos soporte de cada obligación.`:T.startsWith("22")||T.startsWith("23")?`Las obligaciones con proveedores y cuentas por pagar de "${r}" ascienden a ${g(N)} al cierre de ${f}, ${l}. Corresponden a compromisos con proveedores de bienes y servicios por operaciones normales de la empresa, contabilizados al valor histórico de la obligación.`:T.startsWith("24")||T.startsWith("25")?`El rubro "${r}" presenta un pasivo de ${g(N)} al cierre de ${f}, ${l}. Comprende impuestos, contribuciones y obligaciones laborales causadas y pendientes de pago conforme a la normativa vigente.`:T.startsWith("27")?`Las diferidas e ingresos anticipados de "${r}" ascienden a ${g(N)} al cierre de ${f}, ${l}. Corresponden a ingresos recibidos por anticipado que se reconocerán en resultados en los periodos futuros conforme se presten los servicios o se entreguen los bienes contratados.`:T.startsWith("2")?`El pasivo "${r}" presenta un saldo de ${g(N)} al cierre de ${f}, ${l}.`:T.startsWith("31")?`El capital social suscrito y pagado de la empresa asciende a ${g(N)} al cierre de ${f}, ${l}. Representa los aportes efectuados por los socios conforme a los estatutos sociales vigentes.`:T.startsWith("33")?`Las reservas de "${r}" ascienden a ${g(N)} al cierre de ${f}, ${l}. Se constituyen conforme a disposiciones legales y estatutarias, y representan recursos apropiados de las utilidades para fines específicos.`:T.startsWith("36")||T.startsWith("37")?`Los resultados acumulados de "${r}" presentan un saldo de ${g(N)} al cierre de ${f}, ${l}. Corresponden a utilidades o pérdidas de ejercicios anteriores pendientes de distribución o aplicación.`:T.startsWith("3")?`El patrimonio "${r}" presenta un saldo de ${g(N)} al cierre de ${f}, ${l}.`:T.startsWith("41")?`Los ingresos operacionales de "${r}" en ${f} ascendieron a ${g(Math.abs(N))}, ${l}. Provienen de la actividad principal del objeto social de la empresa y se reconocen cuando es probable que los beneficios económicos fluyan hacia la entidad y el importe puede medirse con fiabilidad.`:T.startsWith("42")?`Los ingresos no operacionales de "${r}" en ${f} ascendieron a ${g(Math.abs(N))}, ${l}. Corresponden a ingresos obtenidos fuera de la actividad principal, tales como rendimientos financieros, arrendamientos u otros conceptos.`:T.startsWith("4")?`El ingreso "${r}" en ${f} ascendió a ${g(Math.abs(N))}, ${l}.`:T.startsWith("51")?`Los gastos de administración de "${r}" en ${f} ascendieron a ${g(N)}, ${l}. Comprenden todos los desembolsos necesarios para la administración y operación general de la empresa, incluyendo personal, arrendamientos y servicios.`:T.startsWith("52")?`Los gastos de ventas de "${r}" en ${f} ascendieron a ${g(N)}, ${l}. Corresponden a los costos directamente relacionados con la comercialización de los productos o servicios de la empresa.`:T.startsWith("5")?`El gasto "${r}" en ${f} ascendió a ${g(N)}, ${l}.`:T.startsWith("6")?`El costo de ventas de "${r}" en ${f} ascendió a ${g(N)}, ${l}. Comprende el valor de los inventarios vendidos y los costos directos de producción o prestación del servicio durante el periodo.`:T.startsWith("7")?`Los otros gastos de "${r}" en ${f} ascendieron a ${g(N)}, ${l}. Corresponden a gastos no operacionales o de naturaleza especial no clasificados en las categorías anteriores.`:`El rubro "${r}" presenta un saldo de ${g(N)} al cierre de ${f}, ${l}. Ver detalle en los soportes contables del periodo.`}function lo(t,r,c,v,d,T,N){if(!r||r.length===0)return 0;const D=v-24;t.addPage();let F=40;t.setFont("helvetica","bold"),t.setFontSize(10),t.setTextColor(13,33,55),t.text("NOTAS A LOS ESTADOS FINANCIEROS",v/2,F,{align:"center"}),F+=8,t.setFont("helvetica","normal"),t.setFontSize(7.5),t.setTextColor(100,100,100),t.text("(Cifras expresadas en pesos colombianos)",v/2,F,{align:"center"}),F+=14,t.setDrawColor(180,180,180),t.setLineWidth(.4),t.line(c,F,D,F),F+=12;const g=D-c,l=t.internal.pageSize.getHeight();for(const f of r){const y=(f.contenido||f.sugerido||"").trim();if(!y)continue;t.setFont("helvetica","bold"),t.setFontSize(8.5),t.setTextColor(13,33,55);const o=`Nota ${f.nota_num}. ${f.titulo||""}`;F+18>l-30&&(t.addPage(),F=40),t.text(o,c,F),F+=10,t.setFont("helvetica","normal"),t.setFontSize(7.5),t.setTextColor(55,55,55);const L=t.splitTextToSize(y,g);for(const _ of L)F+9>l-30&&(t.addPage(),F=40),t.text(_,c,F),F+=9;if(F+=8,f.cuenta_codigo&&d&&T&&N){const _=String(f.cuenta_codigo).split(","),w=Ze(d,T,N,_);w.length>0&&(F+40>l-30&&(t.addPage(),F=40),t.autoTable({startY:F,head:[["Código","Concepto / Cuenta","Saldo Actual","Saldo Anterior","Variación"]],body:w.map(E=>[E.code,E.name,pt(E.now),pt(E.cmp),pt(E.variation)]),theme:"plain",margin:{left:c,right:24},styles:{font:"helvetica",fontSize:6.5,textColor:[70,70,70],cellPadding:2},headStyles:{fillColor:[245,245,245],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:50},1:{cellWidth:260},2:{cellWidth:80,halign:"right"},3:{cellWidth:80,halign:"right"},4:{cellWidth:70,halign:"right"}}}),F=t.lastAutoTable.finalY+12)}}return F}async function Ve(t,r){try{let c=`periodo="${t}"`;return r&&(c+=` && tipo_informe="${r}"`),await pb.listAll("financial_notes",{filter:c,sort:"nota_num"})||[]}catch{return[]}}async function Wa(){var e,i,p,u;const t=qt();if(!t)return;const r=todayStr(),c=r.slice(0,7),d=`${r.slice(0,4)}-01`,T=await ft(["trial_show_signatures_default","show_signatures_default"],"0"),N=String(T).trim()==="1"||String(T).toLowerCase()==="true";t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-1" style="color:#0D2137">
        <i class="fas fa-file-lines mr-2" style="color:#7C3AED"></i>Notas a los Estados Financieros
      </h4>
      <p class="text-xs mb-3" style="color:#6B7280">
        Redacte las revelaciones de cada nota, sincronícelas desde el informe y obtenga sugerencias automáticas basadas en los movimientos contables.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
        <div class="form-group">
          <label class="form-label">Mes Desde</label>
          <input id="fn-periodo-desde" type="month" class="form-input" value="${d}">
        </div>
        <div class="form-group">
          <label class="form-label">Mes Hasta</label>
          <input id="fn-periodo-hasta" type="month" class="form-input" value="${c}">
        </div>
        <div class="form-group flex items-end gap-2">
          <button class="btn btn-primary w-full" id="btn-fn-sync" title="Genera los registros de nota desde el informe del periodo seleccionado">
            <i class="fas fa-rotate mr-1"></i>Sincronizar desde informe
          </button>
        </div>
        <div class="form-group flex items-end gap-2">
          <button class="btn btn-outline w-full" id="btn-fn-pdf" disabled>
            <i class="fas fa-file-pdf mr-1"></i>Imprimir Notas PDF
          </button>
        </div>
      </div>

      <!-- Barra de acciones rápidas -->
      <div class="flex flex-wrap gap-4 mb-2 items-center">
        <button class="btn btn-sm" style="background:#F0FDF4;color:#166534;border:1px solid #BBF7D0" id="btn-fn-suggest-all" disabled>
          <i class="fas fa-wand-magic-sparkles mr-1"></i>Sugerir todas
        </button>
        <button class="btn btn-sm" style="background:#EFF6FF;color:#1E40AF;border:1px solid #BFDBFE" id="btn-fn-save-all" disabled>
          <i class="fas fa-floppy-disk mr-1"></i>Guardar todas
        </button>
        <label class="inline-flex items-center gap-2 text-xs" style="color:#374151">
          <input id="fn-show-signatures" type="checkbox" ${N?"checked":""}>
          Incluir firmas en PDF
        </label>
        <span id="fn-status-msg" class="text-xs self-center" style="color:#6B7280"></span>
      </div>
    </div>

    <div id="fn-notes-area" class="p-4">
      <div class="p-8 text-center" style="color:#9CA3AF">
        <i class="fas fa-arrow-up-from-bracket mr-2"></i>
        Selecciona el tipo de informe y el periodo, luego pulsa <strong>Sincronizar desde informe</strong>.
      </div>
    </div>`;let D=[],F={},g={},l=[];const f=()=>{var b,G;const R=((b=document.getElementById("fn-periodo-desde"))==null?void 0:b.value)||"",I=((G=document.getElementById("fn-periodo-hasta"))==null?void 0:G.value)||"";return R===I?R:`${R}_a_${I}`},y=()=>$("#fn-status-msg"),o=(R,I="#6B7280")=>{const b=y();b&&(b.textContent=R,b.style.color=I)},L=R=>{const I=$("#fn-notes-area");if(!I)return;if(!R.length){I.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-file-circle-question mr-2"></i>No hay notas para este periodo. Pulsa <strong>Sincronizar desde informe</strong>.</div>';return}I.innerHTML=R.map((x,k)=>{const H=(x.sugerido||"").trim().length>0,S=x.revisado?'<span class="ml-2 px-2 py-0.5 rounded text-xs font-semibold" style="background:#D1FAE5;color:#065F46">Revisada</span>':'<span class="ml-2 px-2 py-0.5 rounded text-xs font-semibold" style="background:#FEF3C7;color:#92400E">Pendiente</span>';let U="";if(x.cuenta_codigo){const P=String(x.cuenta_codigo).split(","),h=Ze(l,F,g,P);h.length>0&&(U=`
            <div class="mt-4 mb-3 border rounded-xl overflow-hidden" style="border-color:#E5E7EB">
              <div class="px-3 py-1.5 text-xs font-semibold flex items-center justify-between" style="background:#F9FAFB;color:#374151;border-bottom:1px solid #E5E7EB">
                <span><i class="fas fa-table mr-1.5 text-gray-500"></i>Detalle de Soporte y Evidencia (Cifras Consolidadas)</span>
                <span class="text-xxs px-2 py-0.5 rounded-full font-medium" style="background:#EEF2F6;color:#475569">NIIF</span>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr style="background:#FBFBFB;color:#4B5563;border-bottom:1px solid #E5E7EB">
                      <th class="p-2 text-xs font-bold" style="width:12%">Código</th>
                      <th class="p-2 text-xs font-bold" style="width:48%">Cuenta / Concepto</th>
                      <th class="p-2 text-xs font-bold text-right" style="width:14%">Saldo Actual</th>
                      <th class="p-2 text-xs font-bold text-right" style="width:14%">Saldo Anterior</th>
                      <th class="p-2 text-xs font-bold text-right" style="width:12%">Variación</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${h.map(O=>`
            <tr class="border-b" style="border-color:#F3F4F6">
              <td class="p-2 text-xs font-mono text-gray-500">${a(O.code)}</td>
              <td class="p-2 text-xs text-gray-700">${a(O.name)}</td>
              <td class="p-2 text-xs text-right font-medium" style="color:#0D2137">${a(fmt(O.now))}</td>
              <td class="p-2 text-xs text-right text-gray-500">${a(fmt(O.cmp))}</td>
              <td class="p-2 text-xs text-right font-semibold ${O.variation>=0?"text-emerald-600":"text-rose-600"}">
                ${O.variation>=0?"+":""}${a(fmt(O.variation))}
              </td>
            </tr>
          `).join("")}
                  </tbody>
                </table>
              </div>
            </div>`)}return`<div class="border rounded-xl mb-3 overflow-hidden" style="border-color:#E5E7EB" id="fn-card-${k}">
        <div class="flex items-center gap-3 px-4 py-2 cursor-pointer" style="background:#F9FAFB" onclick="document.getElementById('fn-body-${k}').classList.toggle('hidden')">
          <span class="flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm" style="background:#7C3AED;color:#fff;min-width:2rem">${x.nota_num}</span>
          <span class="font-semibold text-sm flex-1" style="color:#0D2137">${a(x.titulo||"Sin título")}</span>
          ${S}
          <i class="fas fa-chevron-down text-xs" style="color:#9CA3AF"></i>
        </div>
        <div id="fn-body-${k}" class="p-4">
          ${H?`
          <div class="mb-3 p-3 rounded-lg text-xs" style="background:#EFF6FF;border:1px solid #BFDBFE;color:#1E40AF">
            <div class="font-semibold mb-1"><i class="fas fa-wand-magic-sparkles mr-1"></i>Sugerencia automática</div>
            <p style="white-space:pre-line">${a(x.sugerido)}</p>
            <button class="btn btn-xs mt-2" style="background:#DBEAFE;color:#1E40AF;border:none;padding:3px 10px;font-size:11px" onclick="_fnAcceptSuggestion(${k})">
              <i class="fas fa-check mr-1"></i>Usar esta sugerencia
            </button>
          </div>`:""}
          <label class="form-label mb-1">Texto de la revelación (editable)</label>
          <textarea
            id="fn-txt-${k}"
            class="form-input w-full"
            rows="5"
            placeholder="Redacte aquí el texto completo de la nota ${x.nota_num}..."
            oninput="_fnMarkDirty(${k})"
            style="font-size:13px;line-height:1.6;resize:vertical"
          >${a(x.contenido||"")}</textarea>
          ${U}
          <div class="flex gap-2 mt-2 justify-end">
            ${H?"":`<button class="btn btn-xs" style="background:#F0FDF4;color:#166534;border:1px solid #BBF7D0" onclick="_fnSuggestOne(${k})">
              <i class="fas fa-wand-magic-sparkles mr-1"></i>Sugerir
            </button>`}
            <button class="btn btn-xs" style="background:#EFF6FF;color:#1E40AF;border:1px solid #BFDBFE" onclick="_fnSaveOne(${k})">
              <i class="fas fa-floppy-disk mr-1"></i>Guardar nota
            </button>
          </div>
        </div>
      </div>`}).join("");const b=$("#btn-fn-suggest-all"),G=$("#btn-fn-save-all"),B=$("#btn-fn-pdf");b&&(b.disabled=!1),G&&(G.disabled=!1),B&&(B.disabled=!1)},_=async()=>{var B,x;const R=(B=document.getElementById("fn-periodo-desde"))==null?void 0:B.value,I=(x=document.getElementById("fn-periodo-hasta"))==null?void 0:x.value;if(!R||!I)return showToast("Selecciona el lapso de tiempo.","warning");if(R>I)return showToast("La fecha Desde no puede ser posterior a Hasta.","warning");const b=f();o("Generando informe y extrayendo notas…","#D97706");const G=$("#fn-notes-area");G&&(G.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Procesando informe...</div>');try{const{accounts:k}=await me(),{transactions:H,txLines:A}=await Ue(),S=Number(I.slice(0,4)),U=Number(I.slice(5,7)),P=new Date(S,U,0),h=`${P.getFullYear()}-${String(P.getMonth()+1).padStart(2,"0")}-${String(P.getDate()).padStart(2,"0")}`,j=Number(R.slice(0,4)),O=Number(R.slice(5,7)),M=O===1?`${j-1}-12`:`${j}-${String(O-1).padStart(2,"0")}`,V=new Date(Number(M.slice(0,4)),Number(M.slice(5,7)),0),J=`${V.getFullYear()}-${String(V.getMonth()+1).padStart(2,"0")}-${String(V.getDate()).padStart(2,"0")}`,ot=at=>{const it=Object.fromEntries(H.map(dt=>[dt.id,dt])),xt=Object.fromEntries(k.map(dt=>[dt.id,0]));for(const dt of A){const St=it[dt.tx_id];!St||St.status!=="active"||!St.date||String(St.date)>at||(xt[dt.account_id]=Number(xt[dt.account_id]||0)+Number(dt.debit||0)-Number(dt.credit||0))}return xt},et=ot(h),ut=ot(J);l=k,F=et,g=ut;const X=[{notaNum:3.1,titulo:"Efectivo o Equivalente al Efectivo",prefixes:["11"]},{notaNum:3.2,titulo:"Cuentas Comerciales y Otras Cuentas por Cobrar",prefixes:["12","13"]},{notaNum:3.3,titulo:"Inventarios",prefixes:["14"]},{notaNum:3.4,titulo:"Propiedades, Planta y Equipo / Otros Activos",prefixes:["15","16","17","18","19"]},{notaNum:3.5,titulo:"Cuentas por Pagar y Obligaciones Financieras",prefixes:["21","22","23"]},{notaNum:3.6,titulo:"Otros Pasivos no Financieros",prefixes:["24","25","26","27","28","29"]},{notaNum:3.7,titulo:"Patrimonio",prefixes:["3"]},{notaNum:4,titulo:"Ingresos por Actividades Ordinarias",prefixes:["4"]},{notaNum:5,titulo:"Costos y Gastos Operacionales",prefixes:["5","6","7"]}],nt=.01,z=await Ve(b),W=new Map(z.map(at=>[Number(at.nota_num),at])),q=[],C=W.get(1),Y=C?C.contenido:await fo(Ca,b),Q=C?C.sugerido:Y;q.push({nota_num:1,titulo:"Información General",cuenta_codigo:"",saldoNow:0,saldoCmp:0,contenido:Y,sugerido:Q,revisado:C?C.revisado:!1,_id:C?C.id:null,_dirty:!1});const K=W.get(2),st=K?K.contenido:await fo(Ea,b),tt=K?K.sugerido:st;q.push({nota_num:2,titulo:"Políticas Contables Significativas",cuenta_codigo:"",saldoNow:0,saldoCmp:0,contenido:st,sugerido:tt,revisado:K?K.revisado:!1,_id:K?K.id:null,_dirty:!1});for(const at of X){let it=0,xt=0;for(const ht of k){const Wt=String(ht.code||"");at.prefixes.some(Ht=>Wt.startsWith(Ht))&&(it+=Number(et[ht.id]||0),xt+=Number(ut[ht.id]||0))}if(Math.abs(it)<nt&&Math.abs(xt)<nt)continue;const dt=at.prefixes[0].charAt(0);let St=it,Pt=xt;(dt==="2"||dt==="3"||dt==="4")&&(St=-it,Pt=-xt);const At=W.get(at.notaNum),wt=At?At.sugerido:Qe(at.prefixes[0],at.titulo,St,Pt,b);q.push({nota_num:at.notaNum,titulo:at.titulo,cuenta_codigo:at.prefixes.join(","),saldoNow:St,saldoCmp:Pt,contenido:At?At.contenido:"",sugerido:wt,revisado:At?At.revisado:!1,_id:At?At.id:null,_dirty:!1})}D=q.sort((at,it)=>at.nota_num-it.nota_num),L(D),o(`${D.length} notas cargadas. Periodo: ${b}`,"#059669")}catch(k){o(`Error: ${k.message}`,"#EF4444"),G&&(G.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(k.message)}</div>`)}},w=async R=>{const I=D[R];if(!I)return;const b=Number(I.nota_num)>=4?"ER":"ESF",G=f(),B=$(`#fn-txt-${R}`),x=B?B.value:I.contenido;try{const k={periodo:G,nota_num:I.nota_num,tipo_informe:b,titulo:I.titulo,cuenta_codigo:I.cuenta_codigo||"",contenido:x,sugerido:I.sugerido||"",revisado:!0},H=sessionStorage.getItem("user_id")||"";H&&(k.updated_by=H);let A;I._id?A=await pb.update("financial_notes",I._id,k):(A=await pb.create("financial_notes",k),D[R]._id=A.id),D[R].contenido=x,D[R].revisado=!0,D[R]._dirty=!1;const S=$(`#fn-card-${R}`);if(S){const U=S.querySelector("span.ml-2");U&&(U.textContent="Revisada",U.style.background="#D1FAE5",U.style.color="#065F46")}showToast(`Nota ${I.nota_num} guardada correctamente.`,"success"),o(`Nota ${I.nota_num} guardada. ${new Date().toLocaleTimeString("es-CO")}`,"#059669")}catch(k){showToast(`Error al guardar nota ${I.nota_num}: ${k.message}`,"error")}},E=R=>{const I=D[R];if(!I)return;const b=f(),G=Qe(I.cuenta_codigo||"",I.titulo,I.saldoNow||0,I.saldoCmp||0,b);D[R].sugerido=G,L(D)},m=()=>{const R=f();for(let I=0;I<D.length;I++){const b=D[I];D[I].sugerido=Qe(b.cuenta_codigo||"",b.titulo,b.saldoNow||0,b.saldoCmp||0,R),D[I].contenido||(D[I].contenido=D[I].sugerido)}L(D),o("Sugerencias generadas. Revise y ajuste cada nota antes de guardar.","#D97706")},n=async()=>{if(!D.length)return showToast("No hay notas para guardar.","warning");for(let b=0;b<D.length;b++){const G=$(`#fn-txt-${b}`);G&&(D[b].contenido=G.value)}o("Guardando todas las notas…","#D97706");let R=0,I=0;for(let b=0;b<D.length;b++)try{await w(b),R++}catch{I++}I===0?(o(`${R} notas guardadas correctamente.`,"#059669"),showToast(`${R} notas guardadas.`,"success")):(o(`${R} guardadas, ${I} errores.`,"#EF4444"),showToast(`${I} errores al guardar.`,"error"))},s=async()=>{var M,V;const R=ne();if(!R)return;const I=(M=document.getElementById("fn-periodo-desde"))==null?void 0:M.value,b=(V=document.getElementById("fn-periodo-hasta"))==null?void 0:V.value;if(!I||!b)return showToast("Selecciona el lapso de tiempo.","warning");const G=f(),B=await Ve(G);if(!B.length)return showToast("No hay notas guardadas para este periodo.","warning");const x=await Kt(),k=new R({orientation:"portrait",unit:"pt",format:"letter"}),H=k.internal.pageSize.getWidth(),A=24;if(re(k,x,{title:"Notas a los Estados Financieros",subtitles:[`Periodo: ${G}`]}),!l.length||!Object.keys(F).length){const{accounts:J}=await me(),{transactions:ot,txLines:et}=await Ue(),ut=Number(b.slice(0,4)),X=Number(b.slice(5,7)),nt=new Date(ut,X,0),z=`${nt.getFullYear()}-${String(nt.getMonth()+1).padStart(2,"0")}-${String(nt.getDate()).padStart(2,"0")}`,W=Number(I.slice(0,4)),q=Number(I.slice(5,7)),C=q===1?`${W-1}-12`:`${W}-${String(q-1).padStart(2,"0")}`,Y=new Date(Number(C.slice(0,4)),Number(C.slice(5,7)),0),Q=`${Y.getFullYear()}-${String(Y.getMonth()+1).padStart(2,"0")}-${String(Y.getDate()).padStart(2,"0")}`,K=st=>{const tt=Object.fromEntries(ot.map(it=>[it.id,it])),at=Object.fromEntries(J.map(it=>[it.id,0]));for(const it of et){const xt=tt[it.tx_id];!xt||xt.status!=="active"||!xt.date||String(xt.date)>st||(at[it.account_id]=Number(at[it.account_id]||0)+Number(it.debit||0)-Number(it.credit||0))}return at};l=J,F=K(z),g=K(Q)}let S=72;const U=H-24,P=k.internal.pageSize.getHeight(),h=U-A;k.setFont("helvetica","bold"),k.setFontSize(9),k.setTextColor(13,33,55),k.text("(Cifras expresadas en pesos colombianos)",H/2,S,{align:"center"}),S+=12,k.setDrawColor(180,180,180),k.setLineWidth(.4),k.line(A,S,U,S),S+=14;for(const J of B){const ot=(J.contenido||J.sugerido||"").trim();if(!ot)continue;S+20>P-30&&(k.addPage(),S=40),k.setFont("helvetica","bold"),k.setFontSize(8.5),k.setTextColor(13,33,55),k.text(`Nota ${J.nota_num}. ${J.titulo||""}`,A,S),S+=11,k.setFont("helvetica","normal"),k.setFontSize(7.5),k.setTextColor(55,55,55);const et=k.splitTextToSize(ot,h);for(const ut of et)S+9>P-30&&(k.addPage(),S=40),k.text(ut,A,S),S+=9;if(S+=8,J.cuenta_codigo&&l&&F&&g){const ut=String(J.cuenta_codigo).split(","),X=Ze(l,F,g,ut);X.length>0&&(S+40>P-30&&(k.addPage(),S=40),k.autoTable({startY:S,head:[["Código","Concepto / Cuenta","Saldo Actual","Saldo Anterior","Variación"]],body:X.map(nt=>[nt.code,nt.name,pt(nt.now),pt(nt.cmp),pt(nt.variation)]),theme:"plain",margin:{left:A,right:24},styles:{font:"helvetica",fontSize:6.5,textColor:[70,70,70],cellPadding:2},headStyles:{fillColor:[245,245,245],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:50},1:{cellWidth:260},2:{cellWidth:80,halign:"right"},3:{cellWidth:80,halign:"right"},4:{cellWidth:70,halign:"right"}}}),S=k.lastAutoTable.finalY+12)}}getCheckVal("fn-show-signatures")&&(S=await ke(k,S));const O=k.internal.getNumberOfPages();for(let J=1;J<=O;J++)k.setPage(J),Zt(k,J);k.save(`notas_estados_financieros_${G}.pdf`),showToast("PDF de notas generado correctamente.","success")};window._fnMarkDirty=R=>{D[R]&&(D[R]._dirty=!0)},window._fnAcceptSuggestion=R=>{const I=D[R];if(!I)return;const b=$(`#fn-txt-${R}`);b&&(b.value=I.sugerido||""),D[R].contenido=I.sugerido||"",D[R]._dirty=!0,showToast("Sugerencia aceptada. Recuerda guardar.","info")},window._fnSuggestOne=R=>E(R),window._fnSaveOne=R=>w(R),(e=$("#btn-fn-sync"))==null||e.addEventListener("click",_),(i=$("#btn-fn-suggest-all"))==null||i.addEventListener("click",m),(p=$("#btn-fn-save-all"))==null||p.addEventListener("click",n),(u=$("#btn-fn-pdf"))==null||u.addEventListener("click",s)}window._drawNotesInPdf=lo;window._loadFinancialNotes=Ve;async function Ha(){var _,w,E,m,n,s,e;const t=qt();if(!t)return;const r=todayStr(),c=r.slice(0,7)+"-01";let v=[],d=null,T=[],N="accounting";t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-1" style="color:#0D2137">
        <i class="fas fa-list-ol mr-2" style="color:#7C3AED"></i>
        Auditoría de Consecutivos por Comprobante
      </h4>
      <p class="text-sm mb-3" style="color:#6B7280">
        Analiza los comprobantes contables en un período.
        Detecta faltantes en la numeración y transacciones con descuadre.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-12 gap-3 mb-3 items-end">
        <div class="md:col-span-2 form-group">
          <label class="form-label">Desde</label>
          <input id="ca-date-from" type="date" class="form-input w-full" value="${c}">
        </div>
        <div class="md:col-span-2 form-group">
          <label class="form-label">Hasta</label>
          <input id="ca-date-to" type="date" class="form-input w-full" value="${r}">
        </div>
        <div class="md:col-span-4 form-group relative">
          <label class="form-label flex justify-between">
            <span>Comprobantes</span>
            <span class="text-xs text-gray-400 font-normal" id="ca-selected-count">Cargando...</span>
          </label>
          <div id="ca-voucher-select-btn" class="form-input flex items-center justify-between cursor-pointer bg-white border rounded px-3 py-2 text-sm" style="min-height:38px; border-color:#D1D5DB;">
            <span class="text-gray-600 truncate" id="ca-voucher-select-label">Todos los comprobantes</span>
            <i class="fas fa-chevron-down text-gray-400 text-xs"></i>
          </div>
          <!-- Dropdown container -->
          <div id="ca-voucher-dropdown" class="absolute left-0 z-50 mt-1 w-full bg-white border rounded-xl shadow-lg hidden p-3" style="max-height: 280px; overflow-y: auto; border-color: #E5E7EB;">
            <div class="flex gap-2 mb-2 pb-2 border-b" style="border-color:#F3F4F6">
              <button class="btn btn-xs btn-outline flex-1" id="ca-btn-select-all" style="font-size:10px; padding:2px 4px;">Todos</button>
              <button class="btn btn-xs btn-outline flex-1" id="ca-btn-deselect-all" style="font-size:10px; padding:2px 4px;">Ninguno</button>
            </div>
            <input type="text" id="ca-voucher-search" placeholder="Buscar comprobante..." class="form-input w-full mb-2 text-xs" style="padding:4px 8px; min-height:28px;">
            <div id="ca-voucher-list" class="space-y-1.5 max-h-40 overflow-y-auto">
              <div class="text-center py-2 text-xs text-gray-400"><i class="fas fa-spinner fa-spin mr-1"></i>Cargando...</div>
            </div>
          </div>
        </div>
        <div class="md:col-span-2 form-group flex items-center shadow-none border-none" style="height: 38px;">
          <label class="flex items-center gap-2 cursor-pointer text-xs font-semibold text-gray-700 select-none">
            <input type="checkbox" id="ca-show-all-tx" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" style="width:16px; height:16px;">
            <span>Listar todas las transacciones</span>
          </label>
        </div>
        <div class="md:col-span-2 form-group flex gap-2">
          <button class="btn btn-primary flex-1" id="btn-ca-generate" style="min-height:38px;">
            <i class="fas fa-search-plus"></i> Auditar
          </button>
          <button class="btn btn-outline" id="btn-ca-pdf" disabled style="min-height:38px; width:42px; padding:0; display:flex; align-items:center; justify-content:center;" title="Exportar PDF">
            <i class="fas fa-file-pdf"></i>
          </button>
          <button class="btn btn-outline" id="btn-ca-excel" disabled style="min-height:38px; width:42px; padding:0; display:flex; align-items:center; justify-content:center;" title="Exportar Excel">
            <i class="fas fa-file-excel"></i>
          </button>
        </div>
      </div>
    </div>
    <div id="ca-results" class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-receipt" style="font-size:2rem"></i>
      <p class="mt-2">Selecciona comprobantes y un rango de fechas, luego pulsa <strong>Auditar</strong>.</p>
    </div>`;const D=$("#ca-voucher-select-btn"),F=$("#ca-voucher-dropdown");D&&F&&(D.addEventListener("click",i=>{i.stopPropagation(),F.classList.toggle("hidden")}),document.addEventListener("click",i=>{!F.contains(i.target)&&!D.contains(i.target)&&F.classList.add("hidden")})),(_=$("#ca-show-all-tx"))==null||_.addEventListener("change",i=>{const p=i.target.checked;d&&(d.showAll=p);const u=$("#ca-results");v.length&&d&&u&&y(u,d.dateFrom,d.dateTo)});try{T=await pb.listAll("transaction_types",{sort:"prefix",ignoreBranch:!0}),g(T)}catch(i){const p=$("#ca-selected-count");p&&(p.textContent="Error"),showToast("Error cargando tipos de comprobante: "+i.message,"error")}function g(i){const p=$("#ca-voucher-list");if(p){if(!i.length){p.innerHTML='<div class="text-center py-2 text-xs text-gray-400">No se encontraron comprobantes</div>';return}p.innerHTML=i.map(u=>`
      <label class="flex items-center gap-2 px-1 py-1 hover:bg-gray-50 rounded cursor-pointer text-xs select-none ca-voucher-item-label">
        <input type="checkbox" class="ca-voucher-item rounded border-gray-300 text-blue-600 focus:ring-blue-500" value="${a(u.id)}" data-prefix="${a(u.prefix)}" data-name="${a(u.name)}" checked style="width:14px; height:14px;">
        <span class="font-mono font-semibold text-blue-800">${a(u.prefix)}</span>
        <span class="text-gray-600 truncate">— ${a(u.name)}</span>
      </label>
    `).join(""),p.querySelectorAll(".ca-voucher-item").forEach(u=>{u.addEventListener("change",l)}),l()}}function l(){const i=document.querySelectorAll(".ca-voucher-item"),p=Array.from(i).filter(I=>I.checked),u=$("#ca-voucher-select-label"),R=$("#ca-selected-count");if(!(!u||!R))if(R.textContent=`${p.length}/${i.length}`,p.length===0)u.textContent="Ninguno seleccionado",u.style.color="#EF4444";else if(p.length===i.length)u.textContent="Todos los comprobantes",u.style.color="#374151";else if(p.length<=3){const I=p.map(b=>b.getAttribute("data-prefix")).join(", ");u.textContent=I,u.style.color="#7C3AED"}else u.textContent=`${p.length} seleccionados`,u.style.color="#7C3AED"}(w=$("#ca-btn-select-all"))==null||w.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),document.querySelectorAll(".ca-voucher-item").forEach(p=>p.checked=!0),l()}),(E=$("#ca-btn-deselect-all"))==null||E.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),document.querySelectorAll(".ca-voucher-item").forEach(p=>p.checked=!1),l()}),(m=$("#ca-voucher-search"))==null||m.addEventListener("input",i=>{const p=i.target.value.toLowerCase();document.querySelectorAll(".ca-voucher-item-label").forEach(u=>{u.textContent.toLowerCase().includes(p)?u.style.display="flex":u.style.display="none"})});const f=async()=>{var G,B,x,k,H,A;const i=((G=$("#ca-date-from"))==null?void 0:G.value)||"",p=((B=$("#ca-date-to"))==null?void 0:B.value)||"",u=$("#ca-results");if(!u)return;if(!i)return showToast("Selecciona la fecha de inicio.","warning");if(!p)return showToast("Selecciona la fecha de corte.","warning");if(i>p)return showToast("La fecha inicio no puede ser mayor a la de corte.","warning");const R=document.querySelectorAll(".ca-voucher-item:checked"),I=Array.from(R).map(S=>S.value);if(I.length===0)return showToast("Selecciona al menos un comprobante para auditar.","warning");const b=((x=$("#ca-show-all-tx"))==null?void 0:x.checked)||!1;d={dateFrom:i,dateTo:p,showAll:b},u.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando comprobantes y detalles comerciales...</div>';try{const S=new Map(T.filter(rt=>I.includes(rt.id)).map(rt=>[rt.id,rt]));let U=`date>="${i}" && date<="${p}"`;if(I.length<T.length){const rt=I.map(bt=>`tx_type_id="${pb.escapeFilterValue(bt)}"`).join(" || ");U+=` && (${rt})`}const P=await pb.listAll("transactions",{filter:U,sort:"number",ignoreBranch:!0,expand:"third_party_id"});if(!P.length){u.innerHTML='<div class="p-10 text-center" style="color:#9CA3AF"><i class="fas fa-inbox" style="font-size:2rem"></i><p class="mt-2">No se encontraron comprobantes en el período seleccionado con los filtros aplicados.</p></div>',$("#btn-ca-pdf").disabled=!0,$("#btn-ca-excel").disabled=!0;return}const[h,j,O,M,V]=await Promise.all([pb.listAll("warehouses",{ignoreBranch:!0}),pb.listAll("purchase_invoices",{filter:`date>="${i}" && date<="${p}" && status!="voided" && status!="cancelled"`,ignoreBranch:!0}),pb.listAll("invoices",{filter:`date>="${i}" && date<="${p}" && status!="voided" && status!="cancelled"`,ignoreBranch:!0}),pb.listAll("support_documents",{filter:`date>="${i}" && date<="${p}" && status!="voided" && status!="cancelled"`,ignoreBranch:!0}).catch(()=>[]),pb.listAll("third_parties",{ignoreBranch:!0}).catch(()=>[])]),J=new Map;for(const rt of V)rt!=null&&rt.id&&J.set(rt.id,rt);for(const rt of P){const bt=(k=rt.expand)==null?void 0:k.third_party_id;bt!=null&&bt.id&&!J.has(bt.id)&&J.set(bt.id,bt)}const ot=rt=>{const bt=String(rt||"").trim();if(!bt||/^[a-z0-9]{15}$/.test(bt))return{name:"",doc:""};const It=bt.match(/^([0-9.\-]+)\s*-\s*(.+)$/);return It?{doc:It[1].trim(),name:It[2].trim()}:{name:bt,doc:""}},et=(rt,bt)=>{const It=String(rt||"").trim();if(It&&J.has(It)){const gt=J.get(It);return{name:String(gt.name||"").trim(),doc:String(gt.doc_number||"").trim()}}if(bt){const gt=ot(bt);if(gt.name)return gt}return It?ot(It):{name:"",doc:""}},ut=new Set,X=new Set;for(const rt of M)rt.status==="voided"||rt.status==="cancelled"||(rt.tx_id&&ut.add(rt.tx_id),rt.number&&X.add(`${rt.tx_type_id||""}_${rt.number}`));const nt=new Map;for(const rt of h)nt.set(rt.id,rt.name);const z=new Map,W=new Map;for(const rt of j)if(!(rt.status==="voided"||rt.status==="cancelled")){if(rt.tx_id){const bt=z.get(rt.tx_id);bt?bt.number!==bt.tx_number&&rt.number===rt.tx_number&&z.set(rt.tx_id,rt):z.set(rt.tx_id,rt)}if(rt.number){const bt=`${rt.tx_type_id||""}_${rt.number}`;W.set(bt,rt)}}const q=new Map,C=new Map,Y=new Map,Q=new Map,K=rt=>{if(!(!rt||rt.status==="voided"||rt.status==="cancelled")){if(rt.id&&Q.set(rt.id,rt),rt.tx_id){const bt=q.get(rt.tx_id);bt?bt.number!==bt.tx_number&&rt.number===rt.tx_number&&q.set(rt.tx_id,rt):q.set(rt.tx_id,rt)}if(rt.number){const bt=`${rt.tx_type_id||""}_${rt.number}`;C.set(bt,rt),Y.set(String(rt.number).trim().toUpperCase(),rt)}}};for(const rt of O)K(rt);const st=new Map;for(const rt of P){const bt=rt.tx_type_id||"__SIN_TIPO__";(S.has(bt)||bt==="__SIN_TIPO__")&&(st.has(bt)||st.set(bt,[]),st.get(bt).push(rt))}const tt=P.map(rt=>rt.id),at=new Map,it=new Map,xt=new Map,dt=new Map,St=new Map,Pt=new Map,At=new Map,wt=new Map,ht=new Map,Wt=new Map,Ht=new Set,Xt=new Set,Ct=50;for(let rt=0;rt<tt.length;rt+=Ct){const It=tt.slice(rt,rt+Ct).map(gt=>`tx_id="${pb.escapeFilterValue(gt)}"`).join(" || ");try{const gt=await pb.listAll("tx_lines",{filter:It,ignoreBranch:!0,expand:"account_id"});for(const ct of gt){at.has(ct.tx_id)||at.set(ct.tx_id,{debit:0,credit:0});const yt=at.get(ct.tx_id);yt.debit+=Number(ct.debit||0),yt.credit+=Number(ct.credit||0);const Tt=String(ct.third_party_id||"").trim();Tt&&!Wt.has(ct.tx_id)&&Wt.set(ct.tx_id,Tt);const $t=((A=(H=ct.expand)==null?void 0:H.account_id)==null?void 0:A.code)||"",zt=Math.abs((ct.debit||0)-(ct.credit||0));if(($t.startsWith("1305")||$t.startsWith("2805")||$t.startsWith("41")||$t.startsWith("42"))&&Ht.add(ct.tx_id),($t.startsWith("22")||$t.startsWith("2335")||$t.startsWith("25")||$t.startsWith("5"))&&Xt.add(ct.tx_id),$t.startsWith("24")&&it.set(ct.tx_id,(it.get(ct.tx_id)||0)+zt),($t.startsWith("61")||$t.startsWith("6"))&&Pt.set(ct.tx_id,(Pt.get(ct.tx_id)||0)+Number(ct.debit||0)),$t.startsWith("4")){const mt=Number(ct.credit||0)-Number(ct.debit||0);At.set(ct.tx_id,(At.get(ct.tx_id)||0)+mt)}($t.startsWith("2365")||$t.startsWith("135515")||$t.startsWith("1355")&&!$t.startsWith("135517")&&!$t.startsWith("135518"))&&xt.set(ct.tx_id,(xt.get(ct.tx_id)||0)+zt),($t.startsWith("2368")||$t.startsWith("135518"))&&dt.set(ct.tx_id,(dt.get(ct.tx_id)||0)+zt),($t.startsWith("2367")||$t.startsWith("135517"))&&St.set(ct.tx_id,(St.get(ct.tx_id)||0)+zt);const Gt=(ct.cross_doc_ref||"").trim();if(Gt){wt.has(ct.tx_id)||wt.set(ct.tx_id,Gt);const mt=ht.get(ct.tx_id)||[];mt.includes(Gt)||(mt.push(Gt),ht.set(ct.tx_id,mt))}}}catch{}}const he=new Set,be=new Set;for(const rt of P){const bt=[...ht.get(rt.id)||[]],It=String(rt.cross_number||"").trim();It&&!bt.includes(It)&&bt.push(It);for(const gt of bt){const ct=gt.toUpperCase();ct&&!Y.has(ct)&&he.add(gt)}}for(const rt of O){const bt=String(rt.parent_invoice_id||"").trim();bt&&!Q.has(bt)&&be.add(bt)}if(he.size>0){const rt=Array.from(he);for(let bt=0;bt<rt.length;bt+=40){const gt=rt.slice(bt,bt+40).map(ct=>`number="${pb.escapeFilterValue(ct)}"`).join(" || ");try{const ct=await pb.listAll("invoices",{filter:`(${gt}) && status!="voided" && status!="cancelled"`,ignoreBranch:!0});for(const yt of ct)K(yt)}catch{}}}if(be.size>0){const rt=Array.from(be);for(let bt=0;bt<rt.length;bt+=40){const gt=rt.slice(bt,bt+40).map(ct=>`id="${pb.escapeFilterValue(ct)}"`).join(" || ");try{const ct=await pb.listAll("invoices",{filter:`(${gt}) && status!="voided" && status!="cancelled"`,ignoreBranch:!0});for(const yt of ct)K(yt)}catch{}}}const ye=rt=>{if(!rt)return{name:"",doc:""};if(rt.seller_id){const bt=et(rt.seller_id);if(bt.name)return bt}if(rt.parent_invoice_id&&Q.has(rt.parent_invoice_id)){const bt=Q.get(rt.parent_invoice_id);if(bt!=null&&bt.seller_id){const It=et(bt.seller_id);if(It.name)return It}}if(rt.customer_id&&J.has(rt.customer_id)){const bt=J.get(rt.customer_id);if(bt!=null&&bt.advisor||bt!=null&&bt.advisor_name){const It=et(bt.advisor,bt.advisor_name);if(It.name)return It}}return{name:"",doc:""}},ve=rt=>{if(!rt)return null;const bt=rt.split("-"),It=parseInt(bt[bt.length-1],10);return Number.isNaN(It)?null:It};v=[];for(const[rt,bt]of st){const It=S.get(rt),gt=(It==null?void 0:It.prefix)||rt,ct=(It==null?void 0:It.name)||"(Sin nombre)",yt=bt.map(mt=>{var po;const vt=ve(mt.number||""),Ot=at.get(mt.id)||{debit:0,credit:0},ie=Math.abs(Ot.debit-Ot.credit),oe=Ot.debit>0||Ot.credit>0,Ft=Wt.get(mt.id)||"",lt=((po=mt.expand)==null?void 0:po.third_party_id)||(mt.third_party_id?J.get(mt.third_party_id):null)||(Ft?J.get(Ft):null),Et=lt?lt.name:"",Yt=lt?lt.doc_number:"",Vt=lt?lt.city:"",Dt=lt?lt.resp?Array.isArray(lt.resp)?lt.resp.join(","):String(lt.resp):lt.rf||"":"";let Nt=null;if(mt.id&&z.has(mt.id)){const Jt=z.get(mt.id);Jt&&(!Jt.number||!mt.number||Jt.number===mt.number||Jt.tx_number===mt.number)&&(Nt=Jt)}if(!Nt){const Jt=W.get(`${mt.tx_type_id||""}_${mt.number}`);Jt&&Jt.status!=="voided"&&Jt.status!=="cancelled"&&(Nt=Jt)}const jt=mt.id&&ut.has(mt.id)||X.has(`${mt.tx_type_id||""}_${mt.number}`)||mt.cross_type==="support_documents";let kt=null;if(mt.id&&q.has(mt.id)){const Jt=q.get(mt.id);Jt&&(!Jt.number||!mt.number||Jt.number===mt.number||Jt.tx_number===mt.number)&&(kt=Jt)}if(!kt){const Jt=C.get(`${mt.tx_type_id||""}_${mt.number}`);Jt&&Jt.status!=="voided"&&Jt.status!=="cancelled"&&(kt=Jt)}let Lt="",te="";if(!Nt&&!jt){if(kt){const we=ye(kt);Lt=we.name,te=we.doc}if(!Lt){const we=[...ht.get(mt.id)||[]],Be=String(mt.cross_number||"").trim();Be&&!we.includes(Be)&&we.push(Be);for(const ia of we){const uo=Y.get(ia.toUpperCase());if(uo){const Xe=ye(uo);if(Xe.name){Lt=Xe.name,te=Xe.doc;break}}}}const Jt=Xt.has(mt.id)&&!Ht.has(mt.id)&&!kt;if(!Lt&&lt&&!Jt&&(lt.advisor||lt.advisor_name)){const we=et(lt.advisor,lt.advisor_name);Lt=we.name,te=we.doc}}const pe=Lt?te?`${te} - ${Lt}`:Lt:"",de=it.get(mt.id)||0,Ce=xt.get(mt.id)||0,Ut=dt.get(mt.id)||0,_e=St.get(mt.id)||0,Ee=Ce+Ut+_e,Se=wt.get(mt.id)||"";let Te="",Qt=0,ae=0,le=0,Fe=0,fe=0,ce=0,He=0,Je="",Pe=mt.date||"",ze="",sa="",Ke=0,na=0,ra=0,la=0,Ie=0,io=0;if(Nt)Te=Nt.supplier_ref||Se||"",Qt=Number(Nt.subtotal||0),ae=Nt.iva_total!==void 0&&Nt.iva_total!==null&&Number(Nt.iva_total)>0?Number(Nt.iva_total):de,le=Ce,Fe=Ut,fe=Ee||Number(Nt.ret_total||0),ce=Nt.total!==void 0&&Nt.total!==null&&Number(Nt.total)>0?Number(Nt.total):Qt+ae,Qt===0&&ce>0&&(Qt=Math.max(0,ce-ae)),He=ce-fe,Je=nt.get(Nt.warehouse_id)||"",Pe=Nt.due_date||mt.date||"",ze=Se||Te,Ke=Nt.payment_days||0,Ie=Nt.discount_amount||0;else if(kt)Qt=Number(kt.subtotal||0),ae=kt.iva_total!==void 0&&kt.iva_total!==null&&Number(kt.iva_total)>0?Number(kt.iva_total):kt.tax_amount!==void 0&&kt.tax_amount!==null&&Number(kt.tax_amount)>0?Number(kt.tax_amount):de,le=Ce,Fe=Ut,fe=Ee||Number(kt.ret_total||0),ce=kt.total!==void 0&&kt.total!==null&&Number(kt.total)>0?Number(kt.total):Qt+ae,Qt===0&&ce>0&&(Qt=Math.max(0,ce-ae)),He=ce-fe,Je=nt.get(kt.warehouse_id)||"",Pe=kt.due_date||mt.date||"",ze=Se,Ke=kt.payment_days||0,Ie=kt.discount_amount||0;else{ae=de,le=Ce,Fe=Ut,fe=Ee;const Jt=At.get(mt.id)||0,we=Pt.get(mt.id)||0;Jt>0?(Qt=Jt,ce=Qt+ae):(ce=Ot.debit>0?Math.max(0,Ot.debit-we):Ot.credit,Qt=Math.max(0,ce-ae)),He=ce-fe,Te=Se||"",ze=Se||""}Ie>0&&(io=Qt+Ie>0?Math.round(Ie/(Qt+Ie)*100):0);let co=0;if(mt.date&&Pe)try{const Jt=new Date(mt.date.slice(0,10)),Be=new Date(Pe.slice(0,10)).getTime()-Jt.getTime();co=Math.max(0,Math.floor(Be/(1e3*60*60*24)))}catch{}return{id:mt.id,number:mt.number||"—",consec:vt,date:mt.date||"",status:mt.status||"",description:mt.description||"",debit:Ot.debit,credit:Ot.credit,diff:ie,balanced:ie<.01,hasLines:oe,thirdPartyName:Et,thirdPartyDoc:Yt,thirdPartyCity:Vt,thirdPartyResp:Dt,advisorName:Lt,advisorDoc:te,advisorTooltip:pe,extRef:Te,subtotal:Qt,iva:ae,retefuente:le,reteica:Fe,retenciones:fe,total:ce,neto:He,warehouseName:Je,dueDate:Pe,affects:ze,affectedBy:sa,paymentDays:Ke,vrIco:na,vrIbua:ra,vrIcui:la,desctoFinanciero:Ie,desctoPct:io,dias:co}}).sort((mt,vt)=>mt.consec!==null&&vt.consec!==null?mt.consec-vt.consec:(mt.number||"").localeCompare(vt.number||"")),Tt=yt.map(mt=>mt.consec).filter(mt=>mt!==null),$t=[];if(Tt.length>=2){const mt=Tt[0],vt=Tt[Tt.length-1],Ot=new Set(Tt);for(let ie=mt;ie<=vt;ie++)Ot.has(ie)||$t.push(ie)}const zt=yt.filter(mt=>!mt.balanced||!mt.hasLines),Gt=yt.filter(mt=>mt.status==="draft");v.push({typeId:rt,prefix:gt,name:ct,rows:yt,gaps:$t,imbalanced:zt,drafts:Gt,totalDocs:yt.length,balanced:yt.filter(mt=>mt.balanced&&mt.hasLines&&mt.status==="active").length,minNum:Tt.length?Tt[0]:null,maxNum:Tt.length?Tt[Tt.length-1]:null})}v.sort((rt,bt)=>rt.prefix.localeCompare(bt.prefix)),y(u,i,p),$("#btn-ca-pdf").disabled=!1,$("#btn-ca-excel").disabled=!1}catch(S){u.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(S.message)}</div>`,$("#btn-ca-pdf").disabled=!0,$("#btn-ca-excel").disabled=!0}};window._caApproveTx=async(i,p)=>{if(!requireRole("superadmin","administrador","admin","contador"))return showToast("No tienes permisos adecuados para aprobar transacciones (requiere Superadmin, Administrador o Contador).","error");confirmDialog("Aprobar transacción",`¿Confirmas aprobar la transacción <strong>${a(p)}</strong>? Quedará <strong>Activa</strong> y se reflejará en los reportes contables.`,async()=>{try{await API.approveTx(i),showToast(`Transacción ${p} aprobada exitosamente.`,"success"),await f()}catch(u){showToast(u.message,"error")}})};function y(i,p,u){var U,P,h;const R=v.length,I=v.reduce((j,O)=>j+O.totalDocs,0),b=v.reduce((j,O)=>j+O.gaps.length,0),G=v.reduce((j,O)=>j+O.imbalanced.length,0),B=v.reduce((j,O)=>j+O.drafts.length,0),x=v.some(j=>j.gaps.length||j.imbalanced.length||j.drafts.length),k=(d==null?void 0:d.showAll)??(((U=$("#ca-show-all-tx"))==null?void 0:U.checked)||!1),H=`
      <div class="flex mb-4 p-1 bg-gray-100 rounded-xl" style="max-width: 420px; border: 1px solid #E5E7EB;">
        <button id="ca-tab-accounting" class="flex-1 py-1.5 px-3 rounded-lg font-semibold text-xs transition-all focus:outline-none ${N==="accounting"?"bg-white text-blue-900 shadow-sm border border-gray-200":"text-gray-500 hover:text-gray-900 border border-transparent"}">
          <i class="fas fa-calculator mr-1"></i>Auditoría Contable
        </button>
        <button id="ca-tab-commercial" class="flex-1 py-1.5 px-3 rounded-lg font-semibold text-xs transition-all focus:outline-none ${N==="commercial"?"bg-white text-blue-900 shadow-sm border border-gray-200":"text-gray-500 hover:text-gray-900 border border-transparent"}">
          <i class="fas fa-shopping-cart mr-1"></i>Detalle Comercial
        </button>
      </div>
    `,A=`
      <div class="grid grid-cols-2 md:grid-cols-5 gap-3 p-4 border-b" style="border-color:#F3F4F6">
        <div class="rounded-xl border p-3 text-center" style="border-color:#E5E7EB;background:#F8FAFC">
          <p class="text-xs" style="color:#6B7280">Tipos de comprobante</p>
          <p class="text-2xl font-bold mt-1" style="color:#0D2137">${R}</p>
        </div>
        <div class="rounded-xl border p-3 text-center" style="border-color:#DDD6FE;background:#F5F3FF">
          <p class="text-xs" style="color:#5B21B6">Total documentos</p>
          <p class="text-2xl font-bold mt-1" style="color:#7C3AED">${I}</p>
        </div>
        <div class="rounded-xl border p-3 text-center" style="border-color:${b?"#FED7AA":"#BBF7D0"};background:${b?"#FFF7ED":"#F0FDF4"}">
          <p class="text-xs" style="color:#6B7280">Faltantes en secuencia</p>
          <p class="text-2xl font-bold mt-1" style="color:${b?"#D97706":"#16A34A"}">${b}</p>
        </div>
        <div class="rounded-xl border p-3 text-center" style="border-color:${B?"#FEF3C7":"#BBF7D0"};background:${B?"#FFFBEB":"#F0FDF4"}">
          <p class="text-xs" style="color:#6B7280">Pendientes de aprobación</p>
          <p class="text-2xl font-bold mt-1" style="color:${B?"#D97706":"#16A34A"}">${B}</p>
        </div>
        <div class="rounded-xl border p-3 text-center" style="border-color:${G?"#FECDD3":"#BBF7D0"};background:${G?"#FFF1F2":"#F0FDF4"}">
          <p class="text-xs" style="color:#6B7280">Con descuadre</p>
          <p class="text-2xl font-bold mt-1" style="color:${G?"#DC2626":"#16A34A"}">${G}</p>
        </div>
      </div>`,S=v.map(j=>{const O=j.gaps.length>0||j.imbalanced.length>0||j.drafts.length>0,M=O?j.imbalanced.length?"#DC2626":"#D97706":"#16A34A",V=O?j.imbalanced.length?"fa-triangle-exclamation":"fa-circle-exclamation":"fa-check-circle",J=[];let ot=[];if(k)ot=j.rows;else{const z=new Set;for(const W of j.imbalanced)ot.push(W),z.add(W.id);for(const W of j.drafts)z.has(W.id)||(ot.push(W),z.add(W.id))}for(const z of ot)J.push({type:"tx",data:z,consec:z.consec});for(const z of j.gaps)J.push({type:"gap",data:z,consec:z});J.sort((z,W)=>{if(z.consec!==null&&W.consec!==null)return z.consec-W.consec;const q=z.type==="tx"?z.data.number:"",C=W.type==="tx"?W.data.number:"";return q.localeCompare(C)});const et=[];if(N==="accounting")for(const z of J)if(z.type==="tx"){const W=z.data,q=!W.balanced||!W.hasLines,C=W.status==="draft";let Y="badge-green",Q="Cuadrado";q?(Y="badge-red",Q="Descuadre"):C&&(Y="badge-orange",Q="Pendiente Aprob.");const K=q?"background-color:#FFF1F2":C?"background-color:#FFFBEB":"",st=q?"#DC2626":"#16A34A",tt=q?"font-bold":"normal",at=requireRole("superadmin","administrador","admin","contador"),it=C&&at?`<button class="btn btn-primary btn-xs ml-2 py-0.5 px-2 text-[10px]" style="height:auto; min-height:0; line-height:1; display:inline-flex; align-items:center; justify-content:center; background:#1E40AF; color:#fff; border-radius:4px;" onclick="window._caApproveTx('${W.id}', '${a(W.number)}')"><i class="fas fa-check mr-1"></i>Aprobar</button>`:"";et.push(`<tr style="${K}">
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;">
                <div class="flex items-center">
                  <span class="badge ${Y}" style="font-size:10px">${Q}</span>
                  ${it}
                </div>
              </td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono font-semibold text-sm" style="color:#7C3AED">${a(W.number)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-sm whitespace-nowrap">${a(W.date)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-sm" style="color:#6B7280;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${a(W.description)}">${a(W.description||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-sm">${fmt(W.debit)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-sm">${fmt(W.credit)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-sm ${tt}" style="color:${st}">${fmt(W.diff)}</td>
            </tr>`)}else{const W=z.data;et.push(`<tr style="background-color:#FFFBEB">
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;"><span class="badge badge-orange" style="font-size:10px">Faltante</span></td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono font-semibold text-sm" style="color:#D97706">${a(j.prefix)}-${String(W).padStart(8,"0")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-sm" style="color:#9CA3AF">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-sm" style="color:#9CA3AF">Registro no encontrado en el sistema</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right" style="color:#9CA3AF">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right" style="color:#9CA3AF">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right" style="color:#9CA3AF">—</td>
            </tr>`)}else for(const z of J)if(z.type==="tx"){const W=z.data,q=!W.balanced||!W.hasLines,C=W.status==="draft";let Y="badge-green",Q="Cuadrado";q?(Y="badge-red",Q="Descuadre"):C&&(Y="badge-orange",Q="Pendiente");const K=q?"background-color:#FFF1F2":C?"background-color:#FFFBEB":"";et.push(`<tr style="${K}">
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;"><span class="badge ${Y}" style="font-size:10px">${Q}</span></td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono font-bold text-xs" style="color:#7C3AED">${a(j.prefix)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono text-xs">${a(W.number.replace(j.prefix+"-",""))}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono text-xs text-blue-900 font-semibold" style="max-width:95px; overflow:hidden; text-overflow:ellipsis;" title="${a(W.affects)}">${a(W.affects||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs font-semibold text-gray-500 truncate" style="max-width:80px" title="${a(W.extRef)}">${a(W.extRef||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs whitespace-nowrap">${a(W.date)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs font-semibold" style="max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap" title="${a(W.thirdPartyName)}">${a(W.thirdPartyName||"—")} <span class="text-gray-400 font-normal text-2xs">${a(W.thirdPartyDoc)}</span></td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB; max-width:150px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" class="text-xs font-medium text-slate-700" title="${a(W.advisorTooltip||W.advisorName||"")}">${a(W.advisorName||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-500 truncate" style="max-width:140px" title="${a(W.description)}">${a(W.description||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs">${fmt(W.subtotal)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-gray-600">${fmt(W.iva)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-blue-900 font-semibold">${fmt(W.total)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-red-700">${fmt(W.retefuente)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-orange-700">${fmt(W.reteica)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-green-700 font-bold">${fmt(W.neto)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-red-600">${fmt(W.desctoFinanciero)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-gray-500">${W.desctoPct||0}%</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs whitespace-nowrap text-gray-500">${a(W.dueDate||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-600 truncate" style="max-width:100px" title="${a(W.warehouseName)}">${a(W.warehouseName||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-500 truncate" style="max-width:90px" title="${a(W.thirdPartyCity)}">${a(W.thirdPartyCity||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right text-xs text-gray-500">${W.paymentDays||0}</td>
            </tr>`)}else{const W=z.data;et.push(`<tr style="background-color:#FFFBEB">
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;"><span class="badge badge-orange" style="font-size:10px">Faltante</span></td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono font-bold text-xs" style="color:#D97706">${a(j.prefix)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono text-xs text-orange-800">${String(W).padStart(8,"0")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-400">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-400">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-400">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-400">Registro no encontrado en el sistema</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-400">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-400">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right text-gray-400 font-mono text-xs">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right text-gray-400 font-mono text-xs">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right text-gray-400 font-mono text-xs">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right text-gray-400 font-mono text-xs">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right text-gray-400 font-mono text-xs">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right text-gray-400 font-mono text-xs">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right text-gray-400 font-mono text-xs">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right text-gray-400 font-mono text-xs">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-400">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-400">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-400">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right text-xs text-gray-400">—</td>
            </tr>`)}const nt=(k?j.rows.length>0||j.gaps.length>0:O)?`<div class="mt-2">
            <p class="text-xs font-semibold mb-1" style="color:#374151">
              <i class="fas fa-list-check mr-1" style="color:#7C3AED"></i>${k?"Detalle de comprobantes contables":"Detalle de novedades"}
            </p>
            <div class="overflow-x-auto rounded-lg border" style="border-color:#E5E7EB">
              <table style="width:100%;border-collapse:collapse;font-size:11px">
                ${N==="accounting"?`<thead>
            <tr style="background:#F9FAFB">
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Estado</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB">Comprobante</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB">Fecha</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB">Descripción</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB">Débito</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB">Crédito</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB">Diferencia</th>
            </tr>
          </thead>`:`<thead>
            <tr style="background:#F9FAFB">
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Estado</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Tipo</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Número</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Afecta</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">No Ext.</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Fecha</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Proveedor / Tercero</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Asesor Comercial</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Detalle</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Subtotal</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Vr/iva</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Vr/total</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">ReteFuente</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">ReteICA</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Vr/neto</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Descto Financiero</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">%</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Vence</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Nom. Bodega</th>
              <th style="padding:5px 8px;text-align:left;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Ciudad</th>
              <th style="padding:5px 8px;text-align:right;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;white-space:nowrap">Plazo</th>
            </tr>
          </thead>`}
                <tbody>${et.join("")}</tbody>
              </table>
            </div>
           </div>`:'<p class="text-xs mt-1" style="color:#16A34A"><i class="fas fa-shield-check mr-1"></i>Sin novedades — secuencia completa y todos los comprobantes cuadrados.</p>';return`
        <div class="rounded-xl border p-4 mb-3"
             style="border-color:${O?j.imbalanced.length?"#FECDD3":"#FED7AA":"#D1FAE5"};background:#fff">
          <div class="flex flex-wrap items-start justify-between gap-2 mb-2">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-mono font-bold text-base" style="color:#7C3AED">${a(j.prefix)}</span>
              <span class="text-sm font-medium" style="color:#374151">— ${a(j.name)}</span>
              <i class="fas ${V}" style="color:${M}"></i>
            </div>
            <span class="text-xs text-gray-400">${a(p)} al ${a(u)}</span>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-7 gap-2 mb-3 text-center">
            <div class="rounded-lg p-2" style="background:#F1F5F9">
              <p class="text-xs" style="color:#6B7280">N° Inicial</p>
              <p class="font-bold text-sm" style="color:#0D2137">${j.minNum!==null?j.minNum:"—"}</p>
            </div>
            <div class="rounded-lg p-2" style="background:#F1F5F9">
              <p class="text-xs" style="color:#6B7280">N° Final</p>
              <p class="font-bold text-sm" style="color:#0D2137">${j.maxNum!==null?j.maxNum:"—"}</p>
            </div>
            <div class="rounded-lg p-2" style="background:#F1F5F9">
              <p class="text-xs" style="color:#6B7280">Total Docs</p>
              <p class="font-bold text-sm" style="color:#7C3AED">${j.totalDocs}</p>
            </div>
            <div class="rounded-lg p-2" style="background:#F0FDF4">
              <p class="text-xs" style="color:#6B7280">Cuadrados</p>
              <p class="font-bold text-sm" style="color:#16A34A">${j.balanced}</p>
            </div>
            <div class="rounded-lg p-2" style="${j.imbalanced.length?"background:#FFF1F2":"background:#F0FDF4"}">
              <p class="text-xs" style="color:#6B7280">Descuadrados</p>
              <p class="font-bold text-sm" style="color:${j.imbalanced.length?"#DC2626":"#16A34A"}">${j.imbalanced.length}</p>
            </div>
            <div class="rounded-lg p-2" style="${j.drafts.length?"background:#FFFBEB":"background:#F0FDF4"}">
              <p class="text-xs" style="color:#6B7280">Pendientes</p>
              <p class="font-bold text-sm" style="color:${j.drafts.length?"#D97706":"#16A34A"}">${j.drafts.length}</p>
            </div>
            <div class="rounded-lg p-2" style="${j.gaps.length?"background:#FFF7ED":"background:#F0FDF4"}">
              <p class="text-xs" style="color:#6B7280">Faltantes</p>
              <p class="font-bold text-sm" style="color:${j.gaps.length?"#D97706":"#16A34A"}">${j.gaps.length}</p>
            </div>
          </div>
          ${nt}
        </div>`}).join("");i.innerHTML=H+A+`
      <div class="p-4">
        <div class="flex items-center justify-between mb-3">
          <p class="text-sm font-semibold" style="color:#374151">
            ${v.length} tipo${v.length!==1?"s":""} de comprobante · ${a(p)} — ${a(u)}
          </p>
          ${x?'<span class="badge badge-red"><i class="fas fa-triangle-exclamation mr-1"></i>Hay novedades</span>':'<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Sin novedades</span>'}
        </div>
        ${S}
      </div>`,(P=i.querySelector("#ca-tab-accounting"))==null||P.addEventListener("click",j=>{j.preventDefault(),N="accounting",y(i,p,u)}),(h=i.querySelector("#ca-tab-commercial"))==null||h.addEventListener("click",j=>{j.preventDefault(),N="commercial",y(i,p,u)})}const o=async()=>{if(!(!v.length||!d))try{const i=ne();if(!i)return;const{dateFrom:p,dateTo:u,showAll:R}=d,I=await Kt(),b=new i({orientation:"landscape",unit:"pt",format:"letter"});let G=!0;for(const x of v){G||b.addPage(),G=!1;const k=re(b,I,{title:"Auditoría de Consecutivos de Comprobantes",subtitles:[`Tipo: ${x.prefix} — ${x.name}`,`Período: ${p} al ${u}`,`Vista: ${N==="accounting"?"Contable":"Detalle Comercial"}`]});let H=k.startY;const A=k.marginLeft;b.setFont("helvetica","bold"),b.setFontSize(8.5),b.setTextColor(13,33,55),b.text(`${x.prefix}  —  ${x.name}`,A,H),H+=13,b.setFont("helvetica","normal"),b.setFontSize(8),b.setTextColor(80,80,80),b.text(`N° Inicial: ${x.minNum??"—"}   N° Final: ${x.maxNum??"—"}   Total: ${x.totalDocs}   Cuadrados: ${x.balanced}   Descuadrados: ${x.imbalanced.length}   Pendientes: ${x.drafts.length}   Faltantes: ${x.gaps.length}`,A,H),H+=10;const S=x.gaps.length>0||x.imbalanced.length>0||x.drafts.length>0;if(R?x.rows.length>0||x.gaps.length>0:S){b.setFont("helvetica","bold"),b.setFontSize(8),R?(b.setTextColor(26,75,140),b.text("Listado completo de transacciones y novedades:",A,H+8)):(b.setTextColor(185,28,28),b.text("Detalle de novedades:",A,H+8)),H+=16;const P=[],h=[];let j=[];if(R)j=x.rows;else{const O=new Set;for(const M of x.imbalanced)j.push(M),O.add(M.id);for(const M of x.drafts)O.has(M.id)||(j.push(M),O.add(M.id))}for(const O of j)h.push({type:"tx",data:O,consec:O.consec});for(const O of x.gaps)h.push({type:"gap",data:O,consec:O});if(h.sort((O,M)=>{if(O.consec!==null&&M.consec!==null)return O.consec-M.consec;const V=O.type==="tx"?O.data.number:"",J=M.type==="tx"?M.data.number:"";return V.localeCompare(J)}),N==="accounting"){for(const O of h)if(O.type==="tx"){const M=O.data,V=!M.balanced||!M.hasLines,J=M.status==="draft";P.push([V?"Descuadre":J?"Pendiente":"Cuadrado",M.number,M.date,(M.description||"—").slice(0,50),Z(M.debit),Z(M.credit),Z(M.diff)])}else{const M=O.data;P.push(["Faltante",`${x.prefix}-${String(M).padStart(8,"0")}`,"—","Registro no encontrado","—","—","—"])}b.autoTable({startY:H,head:[["Estado","Comprobante","Fecha","Descripción","Débito","Crédito","Diferencia"]],body:P,theme:"plain",margin:{left:A,right:24,bottom:26},styles:{font:"helvetica",fontSize:7,textColor:[55,55,55],cellPadding:2},headStyles:{fillColor:[26,75,140],textColor:[255,255,255],fontStyle:"bold",fontSize:7.2},columnStyles:{0:{cellWidth:55},1:{cellWidth:90,fontStyle:"bold"},2:{cellWidth:55},3:{cellWidth:230},4:{cellWidth:75,halign:"right"},5:{cellWidth:75,halign:"right"},6:{cellWidth:55,halign:"right"}},didParseCell:O=>{if(O.section!=="body")return;const M=O.row.raw[0];M==="Descuadre"?(O.cell.styles.fillColor=[255,241,242],O.cell.styles.textColor=[159,18,57]):M==="Faltante"?(O.cell.styles.fillColor=[255,251,235],O.cell.styles.textColor=[146,64,14]):M==="Pendiente"?(O.cell.styles.fillColor=[255,251,235],O.cell.styles.textColor=[217,119,6]):M==="Cuadrado"&&(O.cell.styles.fillColor=[240,253,244],O.cell.styles.textColor=[22,163,74])},didDrawPage:O=>Zt(b,O.pageNumber)})}else{for(const O of h)if(O.type==="tx"){const M=O.data,V=!M.balanced||!M.hasLines,J=M.status==="draft";P.push([V?"Descuadre":J?"Pendiente":"Cuadrado",x.prefix,M.number.replace(x.prefix+"-",""),M.affects||"—",M.extRef||"—",M.date,(M.thirdPartyName||"—").slice(0,24),(M.advisorName||"—").slice(0,24),(M.description||"—").slice(0,24),Z(M.subtotal),Z(M.iva),Z(M.total),Z(M.retefuente),Z(M.reteica),Z(M.neto),M.dueDate||"—",(M.warehouseName||"—").slice(0,14)])}else{const M=O.data;P.push(["Faltante",x.prefix,String(M).padStart(8,"0"),"—","—","—","Registro no encontrado","—","—","—","—","—","—","—","—","—","—"])}b.autoTable({startY:H,head:[["Estado","Tipo","Número","Afecta","No Ext.","Fecha","Proveedor","Asesor Comercial","Detalle","Subtotal","IVA","Total","ReteFuente","ReteICA","Neto","Vence","Bodega"]],body:P,theme:"plain",margin:{left:A,right:24,bottom:26},styles:{font:"helvetica",fontSize:6,textColor:[55,55,55],cellPadding:2},headStyles:{fillColor:[26,75,140],textColor:[255,255,255],fontStyle:"bold",fontSize:6.1},columnStyles:{0:{cellWidth:36},1:{cellWidth:20},2:{cellWidth:42},3:{cellWidth:42},4:{cellWidth:40},5:{cellWidth:42},6:{cellWidth:66},7:{cellWidth:58},8:{cellWidth:58},9:{cellWidth:45,halign:"right"},10:{cellWidth:36,halign:"right"},11:{cellWidth:45,halign:"right"},12:{cellWidth:36,halign:"right"},13:{cellWidth:35,halign:"right"},14:{cellWidth:45,halign:"right"},15:{cellWidth:42},16:{cellWidth:44}},didParseCell:O=>{if(O.section!=="body")return;const M=O.row.raw[0];M==="Descuadre"?(O.cell.styles.fillColor=[255,241,242],O.cell.styles.textColor=[159,18,57]):M==="Faltante"?(O.cell.styles.fillColor=[255,251,235],O.cell.styles.textColor=[146,64,14]):M==="Pendiente"?(O.cell.styles.fillColor=[255,251,235],O.cell.styles.textColor=[217,119,6]):M==="Cuadrado"&&(O.cell.styles.fillColor=[240,253,244],O.cell.styles.textColor=[22,163,74])},didDrawPage:O=>Zt(b,O.pageNumber)})}}else b.setFont("helvetica","italic"),b.setFontSize(8),b.setTextColor(22,163,74),b.text("Sin novedades — secuencia completa y todos cuadrados.",A,H+8),Zt(b,1)}const B=b.internal.getNumberOfPages();for(let x=1;x<=B;x++)b.setPage(x),Zt(b,x);b.save(`auditoria_consecutivos_${d.dateFrom}_${d.dateTo}.pdf`),showToast("PDF generado correctamente.","success")}catch(i){showToast(`Error al generar PDF: ${i.message}`,"error")}},L=()=>{if(!v.length||!d)return;const{dateFrom:i,dateTo:p,showAll:u}=d,R=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:""},I=R.companyNit?`${R.companyName.toUpperCase()} — NIT: ${R.companyNit}`:R.companyName.toUpperCase();let b='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';if(b+=`<head><meta charset="utf-8"/><style>
      table { border-collapse: collapse; font-family: Arial, sans-serif; font-size: 10pt; margin-bottom: 20px; }
      th { background-color: #7C3AED; color: #FFFFFF; font-weight: bold; border: 0.5pt solid #CCCCCC; padding: 6px; text-align: left; }
      td { border: 0.5pt solid #E5E7EB; padding: 5px; vertical-align: middle; }
      .text-right { text-align: right; }
      .text-center { text-align: center; }
      .bold { font-weight: bold; }
      .header-section { font-size: 12pt; font-weight: bold; background-color: #0D2137; color: #FFFFFF; text-align: center; border: 0.5pt solid #0D2137; }
    </style></head><body>`,N==="accounting"){const G=u?`auditoria_detalle_${i}_${p}`:`auditoria_novedades_${i}_${p}`;b+="<table>",b+=`<tr><th colspan="9" class="header-section" style="background-color:#0D2137; color:#FFFFFF; font-size:11pt; font-weight:bold; padding:8px; text-align:center;">${a(I)} — RESUMEN DE AUDITORÍA DE CONSECUTIVOS (${i} al ${p})</th></tr>`,b+=`<tr>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Prefijo</th>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Nombre</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">N° Inicial</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">N° Final</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Total Documentos</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Cuadrados</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Descuadrados</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Pendientes</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Faltantes</th>
      </tr>`;for(const A of v)b+=`<tr>
          <td class="bold" style="color:#7C3AED;">${a(A.prefix)}</td>
          <td>${a(A.name)}</td>
          <td class="text-right">${A.minNum??"—"}</td>
          <td class="text-right">${A.maxNum??"—"}</td>
          <td class="text-right bold">${A.totalDocs}</td>
          <td class="text-right" style="color:#16A34A;">${A.balanced}</td>
          <td class="text-right" style="color:${A.imbalanced.length?"#DC2626":"#16A34A"}; font-weight:${A.imbalanced.length?"bold":"normal"};">${A.imbalanced.length}</td>
          <td class="text-right" style="color:${A.drafts.length?"#D97706":"#16A34A"}; font-weight:${A.drafts.length?"bold":"normal"};">${A.drafts.length}</td>
          <td class="text-right" style="color:${A.gaps.length?"#D97706":"#16A34A"}; font-weight:${A.gaps.length?"bold":"normal"};">${A.gaps.length}</td>
        </tr>`;b+="</table>",b+='<div style="height:20px; line-height:20px;">&nbsp;</div>',b+="<table>",b+=`<tr><th colspan="8" class="header-section" style="background-color:#0D2137; color:#FFFFFF; font-size:11pt; font-weight:bold; padding:8px; text-align:center;">${u?"DETALLE COMPLETO DE TRANSACCIONES Y NOVEDADES EN SECUENCIA":"DETALLE DE NOVEDADES DETECTADAS (DESCUADRES Y FALTANTES)"}</th></tr>`,b+=`<tr>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Prefijo</th>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Estado</th>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Comprobante</th>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Fecha</th>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Descripción</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Débito</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Crédito</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Diferencia</th>
      </tr>`;let x=!1;for(const A of v){const S=[];let U=[];if(u)U=A.rows;else{const P=new Set;for(const h of A.imbalanced)U.push(h),P.add(h.id);for(const h of A.drafts)P.has(h.id)||(U.push(h),P.add(h.id))}for(const P of U)S.push({type:"tx",data:P,consec:P.consec});for(const P of A.gaps)S.push({type:"gap",data:P,consec:P});S.sort((P,h)=>{if(P.consec!==null&&h.consec!==null)return P.consec-h.consec;const j=P.type==="tx"?P.data.number:"",O=h.type==="tx"?h.data.number:"";return j.localeCompare(O)});for(const P of S)if(x=!0,P.type==="tx"){const h=P.data,j=!h.balanced||!h.hasLines,O=h.status==="draft",M=j?"Descuadre":O?"Pendiente":"Cuadrado",V=j?"color:#DC2626; font-weight:bold;":O?"color:#D97706;":"color:#16A34A;";b+=`<tr style="${j?"background-color:#FFF1F2;":O?"background-color:#FFFBEB;":"background-color:#F0FDF4;"}">
              <td class="bold" style="color:#7C3AED">${a(A.prefix)}</td>
              <td style="font-weight:bold; color:${j?"#DC2626":"#16A34A"}">${M}</td>
              <td class="bold" style="color:#7C3AED">${a(h.number)}</td>
              <td>${a(h.date)}</td>
              <td style="color:#555555">${a(h.description||"—")}</td>
              <td class="text-right">${h.debit?h.debit.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2}):"0,00"}</td>
              <td class="text-right">${h.credit?h.credit.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2}):"0,00"}</td>
              <td class="text-right" style="${V}">${h.diff?h.diff.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2}):"0,00"}</td>
            </tr>`}else{const h=P.data;b+=`<tr style="background-color:#FFFBEB;">
              <td class="bold" style="color:#D97706">${a(A.prefix)}</td>
              <td style="font-weight:bold; color:#D97706">Faltante</td>
              <td class="bold" style="color:#D97706">${a(A.prefix)}-${String(h).padStart(8,"0")}</td>
              <td style="color:#9CA3AF">—</td>
              <td style="color:#9CA3AF">Registro no encontrado en el sistema</td>
              <td class="text-right" style="color:#9CA3AF">—</td>
              <td class="text-right" style="color:#9CA3AF">—</td>
              <td class="text-right" style="color:#9CA3AF">—</td>
            </tr>`}}x||(b+='<tr><td colspan="8" style="text-align:center; color:#6B7280; font-style:italic; padding:10px; background-color:#F9FAFB;">Sin novedades (secuencia completa y comprobantes cuadrados)</td></tr>'),b+="</table>",b+="</body></html>";const k=new Blob([b],{type:"application/vnd.ms-excel;charset=utf-8;"}),H=document.createElement("a");H.href=URL.createObjectURL(k),H.setAttribute("download",`${G}.xls`),document.body.appendChild(H),H.click(),document.body.removeChild(H),showToast("Excel generado correctamente.","success")}else{const G=`reporte_comercial_auditoria_${i}_${p}`;b+="<table>",b+=`<tr><th colspan="33" class="header-section" style="background-color:#0D2137; color:#FFFFFF; font-size:12pt; font-weight:bold; padding:10px; text-align:center;">${a(I)} — LISTADO COMERCIAL DE TRANSACCIONES Y DOCUMENTOS EN AUDITORÍA DE CONSECUTIVOS</th></tr>`,b+=`<tr><th colspan="33" class="text-center" style="background-color:#1F2937; color:#FFFFFF; font-size:9pt; padding:4px;">Periodo Desde: ${i} Hasta ${p}</th></tr>`;const B=["","Tipo","Numero","Afecta","Afectado Por","No Ext.","Fecha","Resp. Fiscal","Proveedor","Asesor Comercial","Detalle","Subtotal","Vr/iva","Vr/ico","Vr/Ibua","Vr/Icui","Vr/total","ReteFuente","ReteICA","Vr/neto","Descto Financiero","%","Plazo","Vence","Ultimo Abono/pago","Fecha Pago","Fecha Entrega","Dias","Anul","Nom. Bodega","Ciudad","Anexo 1","Anexo 2"];b+="<tr>";for(const A of B)b+=`<th style="background-color:#7C3AED; color:#FFFFFF; border:0.5pt solid #CCCCCC;">${a(A)}</th>`;b+="</tr>";let x=!1;for(const A of v){const S=[];let U=[];if(u)U=A.rows;else{const P=new Set;for(const h of A.imbalanced)U.push(h),P.add(h.id);for(const h of A.drafts)P.has(h.id)||(U.push(h),P.add(h.id))}for(const P of U)S.push({type:"tx",data:P,consec:P.consec});for(const P of A.gaps)S.push({type:"gap",data:P,consec:P});S.sort((P,h)=>{if(P.consec!==null&&h.consec!==null)return P.consec-h.consec;const j=P.type==="tx"?P.data.number:"",O=h.type==="tx"?h.data.number:"";return j.localeCompare(O)});for(const P of S)if(x=!0,P.type==="tx"){const h=P.data,j=!h.balanced||!h.hasLines,O=h.status==="void"||h.status==="voided"||h.status==="cancelled",M=O?"A":"N",V=ot=>ot?ot.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2}):"0,00",J=h.number.replace(A.prefix+"-","");b+=`<tr style="${j?"background-color:#FFF1F2;":""}">
              <td class="text-center font-bold">${M}</td>
              <td class="bold" style="color:#7C3AED;">${a(A.prefix)}</td>
              <td class="bold">${a(J)}</td>
              <td>${a(h.affects||"")}</td>
              <td>${a(h.affectedBy||"")}</td>
              <td>${a(h.extRef||"")}</td>
              <td class="text-center">${a(h.date)}</td>
              <td>${a(h.thirdPartyResp||"")}</td>
              <td>${a(h.thirdPartyName||"")} ${h.thirdPartyDoc?"("+a(h.thirdPartyDoc)+")":""}</td>
              <td>${a(h.advisorName||"")}</td>
              <td>${a(h.description||"")}</td>
              <td class="text-right">${V(h.subtotal)}</td>
              <td class="text-right">${V(h.iva)}</td>
              <td class="text-right">${V(h.vrIco)}</td>
              <td class="text-right">${V(h.vrIbua)}</td>
              <td class="text-right">${V(h.vrIcui)}</td>
              <td class="text-right bold" style="color:#7C3AED;">${V(h.total)}</td>
              <td class="text-right" style="color:#DC2626;">${V(h.retefuente)}</td>
              <td class="text-right" style="color:#DC2626;">${V(h.reteica)}</td>
              <td class="text-right bold" style="color:#16A34A;">${V(h.neto)}</td>
              <td class="text-right">${V(h.desctoFinanciero)}</td>
              <td class="text-right">${h.desctoPct||0}</td>
              <td class="text-right">${h.paymentDays||0}</td>
              <td class="text-center">${a(h.dueDate||"")}</td>
              <td class="text-right">0,00</td>
              <td></td>
              <td></td>
              <td class="text-right">${h.dias||0}</td>
              <td class="text-center">${O?"A":""}</td>
              <td>${a(h.warehouseName||"")}</td>
              <td>${a(h.thirdPartyCity||"")}</td>
              <td></td>
              <td></td>
            </tr>`}else{const h=P.data;b+=`<tr style="background-color:#FFFBEB;">
              <td class="text-center font-bold">A</td>
              <td class="bold" style="color:#D97706;">${a(A.prefix)}</td>
              <td class="bold" style="color:#D97706;">${String(h).padStart(8,"0")}</td>
              <td colspan="30" style="color:#9CA3AF; font-style:italic;">Registro faltante (secuencia de consecutivo no encontrada en base de datos)</td>
            </tr>`}}x||(b+='<tr><td colspan="33" style="text-align:center; color:#6B7280; font-style:italic; padding:10px; background-color:#F9FAFB;">Sin comprobantes registrados para los criterios seleccionados.</td></tr>'),b+="</table>",b+="</body></html>";const k=new Blob([b],{type:"application/vnd.ms-excel;charset=utf-8;"}),H=document.createElement("a");H.href=URL.createObjectURL(k),H.setAttribute("download",`${G}.xls`),document.body.appendChild(H),H.click(),document.body.removeChild(H),showToast("Excel comercial generado correctamente.","success")}};(n=$("#btn-ca-generate"))==null||n.addEventListener("click",f),(s=$("#btn-ca-pdf"))==null||s.addEventListener("click",o),(e=$("#btn-ca-excel"))==null||e.addEventListener("click",L)}async function Xo(){var d;const t=qt();if(!t)return;const r=await pb.listAll("branches",{filter:"active=true",ignoreBranch:!0}),c=localStorage.getItem("active_branch_id")||"TODAS";t.innerHTML=`
    <div class="bg-white rounded-2xl border p-4 mb-4" style="border-color:#F0F0F0">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
        <div class="form-group">
          <label class="form-label">Desde</label>
          <input id="cc-rep-from" type="date" class="form-input" value="${todayStr().slice(0,8)}01">
        </div>
        <div class="form-group">
          <label class="form-label">Hasta</label>
          <input id="cc-rep-to" type="date" class="form-input" value="${todayStr()}">
        </div>
        <div class="form-group">
          <label class="form-label">Sucursal</label>
          <select id="cc-rep-branch" class="form-input">
            <option value="TODAS">TODAS LAS SUCURSALES</option>
            ${r.map(T=>`<option value="${a(T.id)}" ${T.id===c?"selected":""}>${a(T.code)} — ${a(T.name)}</option>`).join("")}
          </select>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-primary w-full justify-center" id="btn-cc-rep-generate"><i class="fas fa-rotate mr-1.5"></i>Generar</button>
        </div>
      </div>
    </div>

    <div id="cc-rep-results" class="bg-white rounded-2xl border overflow-hidden p-6 text-center" style="border-color:#F0F0F0; color:#9CA3AF">
      Establece los filtros y haz clic en "Generar" para consultar los saldos por Centro de Costo.
    </div>
  `;const v=async()=>{var g,l;const T=getInputVal("cc-rep-from"),N=getInputVal("cc-rep-to"),D=getSelectVal("cc-rep-branch"),F=document.getElementById("cc-rep-results");if(F){F.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando movimientos...</div>';try{const[f,y]=await Promise.all([pb.listAll("cost_centers",{sort:"code"}),pb.send(`/api/gravy/report-cost-centers?fromDate=${encodeURIComponent(T)}&toDate=${encodeURIComponent(N)}&branch_id=${encodeURIComponent(D==="TODAS"?"":D)}`,{method:"GET"}).catch(()=>[])]),o=new Map;for(const i of y){const p=i.cost_center_id||"";o.set(p,{debit:Number(i.debit||0),credit:Number(i.credit||0)})}const L=new Map;f.forEach(i=>L.set(i.id,i));const _=i=>{let p=0,u=i;for(;u&&u.parent_id;)p++,u=L.get(u.parent_id);return p},w=f.map(i=>{const p=o.get(i.id)||{debit:0,credit:0};return{id:i.id,code:i.code,name:i.name,parent_id:i.parent_id,depth:_(i),ownDebit:p.debit,ownCredit:p.credit,debit:0,credit:0}}),E=new Map(w.map(i=>[i.id,i])),m=(i,p,u)=>{let R=i;for(;R;){const I=E.get(R);if(!I)break;I.debit+=p,I.credit+=u,R=I.parent_id}};for(const i of w)i.debit+=i.ownDebit,i.credit+=i.ownCredit,i.parent_id&&m(i.parent_id,i.ownDebit,i.ownCredit);const n=w.filter(i=>i.debit!==0||i.credit!==0);if(!n.length){F.innerHTML='<div class="p-6 text-center" style="color:#6B7280"><i class="fas fa-folder-open mr-2 text-lg"></i>No se encontraron movimientos registrados en centros de costo para el período seleccionado.</div>';return}const s=n.reduce((i,p)=>i+(p.parent_id?0:p.debit),0),e=n.reduce((i,p)=>i+(p.parent_id?0:p.credit),0);F.innerHTML=`
        <div class="flex items-center justify-between mb-4">
          <h4 class="font-bold text-left" style="color:#0D2137">Resultados de Consolidación</h4>
          <div class="flex gap-2">
            <button class="btn btn-outline btn-sm" id="btn-cc-rep-excel"><i class="fas fa-file-excel mr-1"></i>Excel</button>
            <button class="btn btn-outline btn-sm" id="btn-cc-rep-pdf"><i class="fas fa-file-pdf mr-1"></i>PDF</button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table text-left" id="cc-rep-table">
            <thead>
              <tr>
                <th>Código CC</th>
                <th>Centro de Costo / Área</th>
                <th class="text-right">Débitos</th>
                <th class="text-right">Créditos</th>
                <th class="text-right">Saldo Neto</th>
              </tr>
            </thead>
            <tbody>
              ${n.map(i=>{const p=i.depth*20,u=i.debit-i.credit;return`
                <tr class="${!i.parent_id?"font-bold bg-gray-50":""}">
                  <td>
                    <div style="padding-left: ${p}px; display: flex; align-items: center; gap: 6px;">
                      ${i.depth>0?'<i class="fas fa-turn-up fa-rotate-90 text-gray-400 text-xs"></i>':'<i class="fas fa-folder text-indigo-500 text-xs"></i>'}
                      <span>${a(i.code)}</span>
                    </div>
                  </td>
                  <td>${a(i.name)}</td>
                  <td class="text-right">${fmt(i.debit)}</td>
                  <td class="text-right">${fmt(i.credit)}</td>
                  <td class="text-right ${u>=0?"text-emerald-700":"text-rose-700"}">${fmt(u)}</td>
                </tr>`}).join("")}
            </tbody>
            <tfoot>
              <tr class="font-bold text-indigo-900" style="background:#EEF2F6">
                <td colspan="2">TOTAL CONSOLIDADO (RAÍZ)</td>
                <td class="text-right">${fmt(s)}</td>
                <td class="text-right">${fmt(e)}</td>
                <td class="text-right ${s-e>=0?"text-emerald-700":"text-rose-700"}">${fmt(s-e)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      `,(g=$("#btn-cc-rep-excel"))==null||g.addEventListener("click",()=>za(n,T,N)),(l=$("#btn-cc-rep-pdf"))==null||l.addEventListener("click",()=>Ga(n,T,N))}catch(f){F.innerHTML=`<div class="p-6 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(f.message)}</div>`}}};(d=$("#btn-cc-rep-generate"))==null||d.addEventListener("click",v)}function za(t,r,c){try{const v=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:""},T=[[v.companyNit?`${v.companyName.toUpperCase()} — NIT: ${v.companyNit}`:v.companyName.toUpperCase()],["REPORTE: BALANCE POR CENTRO DE COSTO"],[`Período: ${r} a ${c}`],["Fecha de Generación:",todayStr()],[],["CÓDIGO CC","CENTRO DE COSTO","DEBITOS","CREDITOS","SALDO NETO"]];for(const F of t){const g=F.debit-F.credit;T.push([F.code,F.name,F.debit,F.credit,g])}const N=window.XLSX.utils.aoa_to_sheet(T),D=window.XLSX.utils.book_new();window.XLSX.utils.book_append_sheet(D,N,"Balance CC"),window.XLSX.writeFile(D,`Balance_Centros_Costo_${r}_${c}.xlsx`)}catch(v){showToast(`Error al exportar Excel: ${v.message}`,"error")}}async function Ga(t,r,c){try{const v=new window.jspdf.jsPDF("p","pt","letter"),d=await Kt({branchId:getSelectVal("cc-rep-branch")||"TODAS"}),T=re(v,d,{title:"Balance por Centro de Costo",subtitles:[`Período: ${r} a ${c}`]}),N=[];for(const D of t){const F=D.debit-D.credit;N.push([{content:D.code,styles:{fontStyle:D.parent_id?"normal":"bold"}},{content:D.name,styles:{fontStyle:D.parent_id?"normal":"bold"}},{content:Z(D.debit),styles:{fontStyle:D.parent_id?"normal":"bold",halign:"right"}},{content:Z(D.credit),styles:{fontStyle:D.parent_id?"normal":"bold",halign:"right"}},{content:Z(F),styles:{fontStyle:"bold",halign:"right",textColor:F>=0?[16,124,65]:[220,38,38]}}])}v.autoTable({startY:T.startY,head:[["Código CC","Centro de Costo / Área","Débitos","Créditos","Saldo Neto"]],body:N,theme:"plain",margin:{top:T.startY,left:T.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[55,55,55],cellPadding:3.5,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:8,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:70},1:{cellWidth:230},2:{cellWidth:80,halign:"right"},3:{cellWidth:80,halign:"right"},4:{cellWidth:80,halign:"right"}},didDrawPage:D=>Zt(v,D.pageNumber)}),v.save(`balance_centros_costo_${r}_a_${c}.pdf`)}catch(v){showToast(`Error al generar PDF: ${v.message}`,"error")}}async function Qo(){var r,c,v,d,T,N,D,F;const t=qt();if(t){t.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Estado de Cuenta...</div>';try{const g=!!((r=window.ENABLED_MODULES)!=null&&r.has("copropiedades")||(c=window.ENABLED_MODULES)!=null&&c.has("full")),[{accounts:l},f]=await Promise.all([me(),Le()]);let y=[];if(g)try{y=await pb.send("/api/collections/ph_properties/records?sort=code&perPage=500",{method:"GET"}).then(E=>E.items||[])}catch{y=[]}const o=todayStr().slice(0,8)+"01",L=todayStr(),_=y.map(E=>`<option value="${a(E.id)}">[${a(E.code)}] ${a(E.name)}</option>`).join("");t.innerHTML=`
      <div class="p-4 border-b" style="border-color:#F3F4F6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h4 class="font-bold text-base flex items-center" style="color:#0D2137"><i class="fas fa-file-invoice mr-2" style="color:#7C3AED"></i>Estado de Cuenta</h4>
            <p class="text-xs" style="color:#6B7280">Consulta saldos iniciales, débitos, créditos y saldo acumulado de un tercero o unidad habitacional.</p>
          </div>
        </div>

        ${g?`
        <!-- Selector de modo -->
        <div class="flex gap-2 mb-4 p-1 rounded-xl" style="background:#F1F5F9;width:fit-content">
          <button id="stmt-mode-tercero" class="px-4 py-1.5 rounded-lg text-xs font-bold transition-all" style="background:#fff;color:#7C3AED;box-shadow:0 1px 4px rgba(0,0,0,.08)">
            <i class="fas fa-user mr-1"></i>Por Tercero
          </button>
          <button id="stmt-mode-unidad" class="px-4 py-1.5 rounded-lg text-xs font-bold transition-all" style="background:transparent;color:#6B7280">
            <i class="fas fa-building mr-1"></i>Por Unidad PH
          </button>
        </div>`:""}

        <!-- Panel: Por Tercero -->
        <div id="stmt-panel-tercero">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
            <div class="relative md:col-span-2">
              <label class="text-xs font-semibold" style="color:#6B7280">Tercero <span class="text-red-500">*</span></label>
              <input type="text" id="stmt-third-search" class="form-input w-full mt-1" placeholder="Buscar por Nit, Cédula o Nombre..." autocomplete="off" />
              <input type="hidden" id="stmt-third" value="" />
              <div id="stmt-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:250px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:90"></div>
            </div>
            <div>
              <label class="text-xs font-semibold" style="color:#6B7280">Filtrar por Cuentas</label>
              <select id="stmt-acct-type" class="form-input mt-1 w-full">
                <option value="all" selected>Todas las Cuentas</option>
                <option value="cxc">Cuentas por Cobrar (Clase 13)</option>
                <option value="cxp">Cuentas por Pagar (Clase 22/23)</option>
              </select>
            </div>
          </div>
        </div>

        ${g?`
        <!-- Panel: Por Unidad PH -->
        <div id="stmt-panel-unidad" style="display:none">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div>
              <label class="text-xs font-semibold" style="color:#6B7280">Unidad Habitacional <span class="text-red-500">*</span></label>
              <select id="stmt-property-id" class="form-input mt-1 w-full">
                <option value="">— Seleccionar Unidad —</option>
                ${_}
              </select>
            </div>
            <div>
              <label class="text-xs font-semibold" style="color:#6B7280">Filtrar por Cuentas</label>
              <select id="stmt-acct-type-ph" class="form-input mt-1 w-full">
                <option value="all" selected>Todas las Cuentas</option>
                <option value="cxc">Cuentas por Cobrar (Clase 13)</option>
              </select>
            </div>
          </div>
          <div id="stmt-property-info" class="hidden mb-3 p-3 rounded-xl text-xs" style="background:#F5F3FF;border:1px solid #DDD6FE;color:#7C3AED"></div>
        </div>`:""}

        <div class="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div>
            <label class="text-xs font-semibold" style="color:#6B7280">Fecha desde</label>
            <input type="date" id="stmt-date-from" class="form-input mt-1" value="${o}" />
          </div>
          <div>
            <label class="text-xs font-semibold" style="color:#6B7280">Fecha hasta</label>
            <input type="date" id="stmt-date-to" class="form-input mt-1" value="${L}" />
          </div>
          <div class="flex gap-1">
            <button type="button" class="btn btn-xs btn-outline" id="stmt-quick-month" style="font-size:11px">Mes actual</button>
            <button type="button" class="btn btn-xs btn-outline" id="stmt-quick-prev" style="font-size:11px">Mes anterior</button>
            <button type="button" class="btn btn-xs btn-outline" id="stmt-quick-year" style="font-size:11px">Año actual</button>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-primary flex-1" id="btn-gen-account-statement"><i class="fas fa-filter"></i> Generar</button>
            <button class="btn btn-outline" id="btn-pdf-account-statement" disabled><i class="fas fa-file-pdf"></i> PDF</button>
            <button class="btn btn-outline" id="btn-exp-account-statement" disabled><i class="fas fa-file-excel"></i> Excel</button>
          </div>
        </div>
      </div>
      <div id="account-statement-results" class="p-6 text-sm text-center" style="color:#6B7280">
        <i class="fas fa-user-tag text-2xl mb-2" style="color:#9CA3AF"></i><br>
        Selecciona ${g?"un tercero o una unidad habitacional":"un tercero"} y un rango de fechas para generar el Estado de Cuenta.
      </div>`;let w="tercero";if(g){const E=$("#stmt-mode-tercero"),m=$("#stmt-mode-unidad"),n=document.getElementById("stmt-panel-tercero"),s=document.getElementById("stmt-panel-unidad"),e=p=>{w=p;const u=p==="tercero";E.style.background=u?"#fff":"transparent",E.style.color=u?"#7C3AED":"#6B7280",E.style.boxShadow=u?"0 1px 4px rgba(0,0,0,.08)":"none",m.style.background=u?"transparent":"#fff",m.style.color=u?"#6B7280":"#7C3AED",m.style.boxShadow=u?"none":"0 1px 4px rgba(0,0,0,.08)",n&&(n.style.display=u?"":"none"),s&&(s.style.display=u?"none":"")};E==null||E.addEventListener("click",()=>e("tercero")),m==null||m.addEventListener("click",()=>e("unidad"));const i=document.getElementById("stmt-property-id");i==null||i.addEventListener("change",()=>{var b;const p=i.value,u=document.getElementById("stmt-property-info");if(!u)return;if(!p){u.classList.add("hidden");return}const R=y.find(G=>G.id===p);if(!R){u.classList.add("hidden");return}const I=(b=R.expand)==null?void 0:b.owner_id;u.classList.remove("hidden"),u.innerHTML=`
          <div class="flex flex-wrap gap-4">
            <span><i class="fas fa-building mr-1"></i><strong>Unidad:</strong> ${a(R.code)} — ${a(R.name)}</span>
            ${R.tower?`<span><i class="fas fa-layer-group mr-1"></i><strong>Torre:</strong> ${a(R.tower)}</span>`:""}
            ${R.apartment?`<span><i class="fas fa-door-open mr-1"></i><strong>Apto:</strong> ${a(R.apartment)}</span>`:""}
            ${R.coef_participacion?`<span><i class="fas fa-percent mr-1"></i><strong>Coef.:</strong> ${Number(R.coef_participacion).toFixed(4)}%</span>`:""}
            ${R.admin_fee?`<span><i class="fas fa-coins mr-1"></i><strong>Cuota Adm.:</strong> ${fmt(R.admin_fee)}</span>`:""}
          </div>`})}je(document.getElementById("stmt-third-search"),document.getElementById("stmt-third"),document.getElementById("stmt-third-results"),f),(v=$("#stmt-quick-month"))==null||v.addEventListener("click",()=>{const E=todayStr();document.getElementById("stmt-date-from").value=E.slice(0,8)+"01",document.getElementById("stmt-date-to").value=E}),(d=$("#stmt-quick-prev"))==null||d.addEventListener("click",()=>{const E=new Date,m=new Date(E.getFullYear(),E.getMonth()-1,1),n=new Date(E.getFullYear(),E.getMonth(),0),s=m.getFullYear(),e=String(m.getMonth()+1).padStart(2,"0"),i=String(n.getDate()).padStart(2,"0");document.getElementById("stmt-date-from").value=`${s}-${e}-01`,document.getElementById("stmt-date-to").value=`${s}-${e}-${i}`}),(T=$("#stmt-quick-year"))==null||T.addEventListener("click",()=>{const E=todayStr().slice(0,4);document.getElementById("stmt-date-from").value=`${E}-01-01`,document.getElementById("stmt-date-to").value=todayStr()}),(N=$("#btn-gen-account-statement"))==null||N.addEventListener("click",()=>{w==="unidad"?Ua(y):qa()}),(D=$("#btn-pdf-account-statement"))==null||D.addEventListener("click",Ya),(F=$("#btn-exp-account-statement"))==null||F.addEventListener("click",Ja)}catch(g){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(g.message)}</div>`}}}async function Ua(t){var D,F,g,l,f,y;const r=$("#account-statement-results");if(!r)return;const c=((D=document.getElementById("stmt-property-id"))==null?void 0:D.value)||"",v=((F=document.getElementById("stmt-acct-type-ph"))==null?void 0:F.value)||"all",d=((l=(g=$("#stmt-date-from"))==null?void 0:g.value)==null?void 0:l.trim())||"",T=((y=(f=$("#stmt-date-to"))==null?void 0:f.value)==null?void 0:y.trim())||"";if(!c){showToast("Selecciona una Unidad Habitacional.","warning");return}if(!d||!T){showToast("Selecciona ambas fechas.","warning");return}const N=t.find(o=>o.id===c);r.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando movimientos de la unidad...</div>';try{const{accounts:o}=await me();let L="";v==="cxc"&&(L=o.filter(P=>String(P.code||"").startsWith("13")).map(P=>P.id).join(","));const _=`/api/gravy/report-auxiliary?fromDate=${d}&toDate=${T}&propertyId=${encodeURIComponent(c)}&accountIds=${L}${ge()}`,w=await pb.send(_,{method:"GET"}),{openingBalances:E,periodLines:m}=w;let n=0;for(const P of E||[])n+=Number(P.balance||0);const s=(m||[]).map(P=>({fecha:P.fecha||"",comprobante:P.comprobante||"",txId:P.txId||"",accountCode:P.accountCode||"",accountName:P.accountName||"",cuenta:`${P.accountCode} - ${P.accountName}`.trim(),doc_cruce:P.doc_cruce||"—",descripcion:P.descripcion||"",debito:Number(P.debito||0),credito:Number(P.credito||0)})).sort((P,h)=>`${P.fecha}|${P.comprobante}`.localeCompare(`${h.fecha}|${h.comprobante}`));let e=n;const i=s.map(P=>(e+=P.debito-P.credito,{...P,saldo:e})),p=s.reduce((P,h)=>P+h.debito,0),u=s.reduce((P,h)=>P+h.credito,0),R=$("#btn-pdf-account-statement"),I=$("#btn-exp-account-statement");if(R&&(R.disabled=i.length===0),I&&(I.disabled=i.length===0),window.lastAccountStatementData={isPropertyMode:!0,prop:N,dateFrom:d,dateTo:T,acctType:v,initialBalance:n,processedLines:i,totalDebits:p,totalCredits:u,finalBalance:e},i.length===0){r.innerHTML=`
        <div class="p-6 text-center" style="color:#6B7280">
          <i class="fas fa-building text-2xl mb-2" style="color:#9CA3AF"></i><br>
          No hay movimientos contables para <strong>${a((N==null?void 0:N.name)||c)}</strong> en el período seleccionado.
        </div>`;return}const b=a((N==null?void 0:N.code)||c),G=a((N==null?void 0:N.name)||""),B=N!=null&&N.tower?`Torre: <strong>${a(N.tower)}</strong> &nbsp;`:"",x=N!=null&&N.apartment?`Apto: <strong>${a(N.apartment)}</strong> &nbsp;`:"",k=N!=null&&N.coef_participacion?`Coef.: <strong>${Number(N.coef_participacion).toFixed(4)}%</strong>`:"",H=i.map(P=>{const h=P.saldo>0?"color:#DC2626":P.saldo<0?"color:#059669":"color:#374151";return`<tr>
        <td class="font-mono text-xs">${a(P.fecha)}</td>
        <td class="font-mono text-xs">${a(P.comprobante)}</td>
        <td class="text-xs">${a(P.cuenta)}</td>
        <td class="font-mono text-xs">${a(P.doc_cruce)}</td>
        <td class="text-xs max-w-xs truncate" title="${a(P.descripcion)}">${a(P.descripcion)}</td>
        <td class="text-right font-mono">${P.debito?fmt(P.debito):""}</td>
        <td class="text-right font-mono">${P.credito?fmt(P.credito):""}</td>
        <td class="text-right font-mono font-semibold" style="${h}">${fmt(P.saldo)}</td>
      </tr>`}).join(""),A=n>0?"color:#DC2626":n<0?"color:#059669":"color:#6B7280",S=e>0?"color:#DC2626":(e<0,"color:#059669");r.innerHTML=`
      <!-- Encabezado de la Unidad -->
      <div class="bg-white border rounded-2xl p-4 mb-4 text-left" style="border-color:#E5E7EB;background:#F8FAFC">
        <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b mb-3" style="border-color:#E2E8F0">
          <div>
            <span class="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded" style="background:#E0E7FF;color:#3730A3">UNIDAD HABITACIONAL</span>
            <h3 class="text-lg font-bold mt-1" style="color:#0D2137">[${b}] ${G}</h3>
            <p class="text-xs mt-1" style="color:#6B7280">${B}${x}${k}</p>
          </div>
          <div class="text-right text-xs" style="color:#4B5563">
            <div><i class="fas fa-calendar-range mr-1"></i> Período: <strong>${a(d)}</strong> al <strong>${a(T)}</strong></div>
          </div>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          <div class="rounded-xl p-3" style="background:#F1F5F9">
            <div class="text-xs font-semibold" style="color:#6B7280">Saldo Inicial</div>
            <div class="text-base font-bold mt-1" style="${A}">${fmt(n)}</div>
          </div>
          <div class="rounded-xl p-3" style="background:#FFF7ED">
            <div class="text-xs font-semibold" style="color:#6B7280">Débitos (Cargos)</div>
            <div class="text-base font-bold mt-1" style="color:#C46516">${fmt(p)}</div>
          </div>
          <div class="rounded-xl p-3" style="background:#ECFDF5">
            <div class="text-xs font-semibold" style="color:#6B7280">Créditos (Abonos)</div>
            <div class="text-base font-bold mt-1" style="color:#059669">${fmt(u)}</div>
          </div>
          <div class="rounded-xl p-3 border" style="background:#F5F3FF;border-color:#DDD6FE">
            <div class="text-xs font-semibold" style="color:#6B7280">Saldo Final</div>
            <div class="text-base font-bold mt-1" style="${S}">${fmt(e)}</div>
          </div>
        </div>
      </div>

      <!-- Tabla de movimientos -->
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="px-5 py-3 border-b flex items-center justify-between" style="border-color:#F0F0F0">
          <span class="font-bold text-sm" style="color:#0D2137">Detalle de Movimientos — ${b} ${G}</span>
          <span class="text-xs" style="color:#9CA3AF">${i.length} registro(s)</span>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table" id="stmt-ph-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Comprobante</th>
                <th>Cuenta</th>
                <th>Doc. Cruce</th>
                <th>Descripción</th>
                <th class="text-right">Débito</th>
                <th class="text-right">Crédito</th>
                <th class="text-right">Saldo</th>
              </tr>
            </thead>
            <tbody>
              <tr class="font-semibold text-xs" style="background:#F8FAFC">
                <td colspan="7" style="color:#6B7280"><i class="fas fa-arrow-right mr-1"></i>Saldo anterior al período</td>
                <td class="text-right font-mono font-bold" style="${A}">${fmt(n)}</td>
              </tr>
              ${H}
            </tbody>
            <tfoot>
              <tr class="font-bold text-sm" style="background:#F5F3FF">
                <td colspan="5" style="color:#0D2137">SALDO FINAL</td>
                <td class="text-right font-mono" style="color:#C46516">${fmt(p)}</td>
                <td class="text-right font-mono" style="color:#059669">${fmt(u)}</td>
                <td class="text-right font-mono" style="${S}">${fmt(e)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>`;const U=document.getElementById("stmt-ph-table");U&&typeof window.makeTableSortable=="function"&&window.makeTableSortable(U)}catch(o){r.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(o.message)}</div>`}}async function qa(){var g,l,f;const t=$("#account-statement-results");if(!t)return;let r=getSelectVal("stmt-third");const c=getSelectVal("stmt-acct-type")||"all",v=(((g=$("#stmt-date-from"))==null?void 0:g.value)||"").trim(),d=(((l=$("#stmt-date-to"))==null?void 0:l.value)||"").trim();if(!v||!d){showToast("Selecciona ambas fechas (desde y hasta).","warning");return}const[{accounts:T},N]=await Promise.all([me(),Le()]),D=(f=$("#stmt-third-search"))==null?void 0:f.value.trim();if(D&&!r){const y=N.find(o=>String(o.doc_number||"").trim()===D||`${o.doc_number||""} - ${o.name}`===D||String(o.name||"").trim().toLowerCase()===D.toLowerCase());if(y){r=y.id;const o=document.getElementById("stmt-third");o&&(o.value=y.id)}}if(!r){t.innerHTML='<div class="p-4 text-center text-orange-500 font-semibold"><i class="fas fa-exclamation-triangle mr-2"></i>Por favor selecciona un tercero válido de la lista sugerida.</div>',showToast("Selecciona un tercero de la lista.","warning");return}const F=N.find(y=>y.id===r);if(!F){showToast("Tercero no encontrado.","error");return}t.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando movimientos contables...</div>';try{let y="";c==="cxc"?y=T.filter(G=>String(G.code||"").startsWith("13")).map(G=>G.id).join(","):c==="cxp"&&(y=T.filter(G=>String(G.code||"").startsWith("22")||String(G.code||"").startsWith("23")).map(G=>G.id).join(","));const o=await pb.send(`/api/gravy/report-auxiliary?fromDate=${v}&toDate=${d}&thirdId=${r}&accountIds=${y}${ge()}`,{method:"GET"}),{openingBalances:L,periodLines:_}=o;let w=0;if(L&&L.length)for(const b of L)w+=Number(b.balance||0);const E=(_||[]).map(b=>({fecha:b.fecha||"",comprobante:b.comprobante||"",txId:b.txId||"",accountCode:b.accountCode||"",accountName:b.accountName||"",cuenta:`${b.accountCode} - ${b.accountName}`.trim(),doc_cruce:b.doc_cruce||"—",descripcion:b.descripcion||"",debito:Number(b.debito||0),credito:Number(b.credito||0)})).sort((b,G)=>`${b.fecha}|${b.comprobante}`.localeCompare(`${G.fecha}|${G.comprobante}`));let m=w;const n=E.map(b=>(m+=b.debito-b.credito,{...b,saldo:m})),s=E.reduce((b,G)=>b+G.debito,0),e=E.reduce((b,G)=>b+G.credito,0),i=m,p=$("#btn-pdf-account-statement"),u=$("#btn-exp-account-statement");p&&(p.disabled=!1),u&&(u.disabled=!1),window.lastAccountStatementData={third:F,dateFrom:v,dateTo:d,acctType:c,initialBalance:w,processedLines:n,totalDebits:s,totalCredits:e,finalBalance:i};const R=ue(w),I=ue(i);t.innerHTML=`
      <div class="bg-white border rounded-2xl p-4 mb-4 text-left" style="border-color:#E5E7EB; background:#F8FAFC">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b" style="border-color:#E2E8F0">
          <div>
            <span class="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded" style="background:#E0E7FF;color:#3730A3">${a(F.type||"TERCERO")}</span>
            <h3 class="text-lg font-bold mt-1" style="color:#0D2137">${a(F.name||"Sin Nombre")}</h3>
            <p class="text-xs" style="color:#6B7280">NIT / Cédula: <strong style="color:#0D2137">${a(F.doc_number||"S.N.")}</strong></p>
          </div>
          <div class="text-right text-xs" style="color:#4B5563">
            <div><i class="fas fa-map-marker-alt mr-1"></i> ${a(F.address||"Sin dirección")} ${F.city?` - ${a(F.city)}`:""}</div>
            <div><i class="fas fa-phone mr-1"></i> ${a(F.phone||"Sin teléfono")}</div>
            <div><i class="fas fa-envelope mr-1"></i> ${a(F.email||"Sin correo")}</div>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3 text-center">
          <div class="p-2.5 rounded-xl border bg-white" style="border-color:#E5E7EB">
            <span class="text-xs font-semibold block" style="color:#6B7280">Saldo Anterior</span>
            <span class="text-sm font-bold block" style="color:${R.color}">${R.text}</span>
          </div>
          <div class="p-2.5 rounded-xl border bg-white" style="border-color:#E5E7EB">
            <span class="text-xs font-semibold block" style="color:#6B7280">Movimientos Débito</span>
            <span class="text-sm font-bold block text-emerald-700">$ ${fmt(s)}</span>
          </div>
          <div class="p-2.5 rounded-xl border bg-white" style="border-color:#E5E7EB">
            <span class="text-xs font-semibold block" style="color:#6B7280">Movimientos Crédito</span>
            <span class="text-sm font-bold block text-rose-700">$ ${fmt(e)}</span>
          </div>
          <div class="p-2.5 rounded-xl border bg-white" style="border-color:#DDD6FE; background:#F5F3FF">
            <span class="text-xs font-semibold block" style="color:#5B21B6">Saldo Final (Corte)</span>
            <span class="text-sm font-bold block" style="color:${I.color}">${I.text}</span>
          </div>
        </div>
      </div>

      <div class="overflow-x-auto" style="max-height:480px">
        <table class="data-table text-left w-full">
          <thead>
            <tr>
              <th style="width:90px">Fecha</th>
              <th style="width:120px">Comprobante</th>
              <th style="width:110px">Doc. Cruce</th>
              <th>Cuenta Contable</th>
              <th>Descripción</th>
              <th class="text-right" style="width:110px">Débito ($)</th>
              <th class="text-right" style="width:110px">Crédito ($)</th>
              <th class="text-right" style="width:120px">Saldo Acum. ($)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background:#F9FAFB; font-weight:600">
              <td colspan="5" class="text-right italic" style="color:#4B5563">SALDO ANTERIOR (A ${a(v)})</td>
              <td class="text-right">—</td>
              <td class="text-right">—</td>
              <td class="text-right" style="color:${R.color}">${R.text}</td>
            </tr>

            ${n.length?n.map(b=>{const G=ue(b.saldo);return`
              <tr>
                <td class="font-mono text-xs">${a(b.fecha)}</td>
                <td>
                  <button type="button" class="hover:underline font-semibold" style="color:#7C3AED;background:none;border:none;padding:0;cursor:pointer" onclick="openAuxTxDetailInReport('${a(b.txId)}')">
                    ${a(b.comprobante)}
                  </button>
                </td>
                <td class="font-mono text-xs">${a(b.doc_cruce)}</td>
                <td class="text-xs">${a(b.cuenta)}</td>
                <td class="text-xs" style="max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${a(b.descripcion||"")}">${a(b.descripcion||"")}</td>
                <td class="text-right font-mono ${b.debito>0?"text-emerald-700 font-semibold":"text-gray-400"}">${b.debito>0?fmt(b.debito):"0.00"}</td>
                <td class="text-right font-mono ${b.credito>0?"text-rose-700 font-semibold":"text-gray-400"}">${b.credito>0?fmt(b.credito):"0.00"}</td>
                <td class="text-right font-mono font-bold" style="color:${G.color}">${G.text}</td>
              </tr>`}).join(""):`
              <tr>
                <td colspan="8" class="text-center py-6 text-gray-400">No se registraron movimientos contables en este período.</td>
              </tr>
            `}
          </tbody>
          <tfoot>
            <tr class="font-bold" style="background:#F1F5F9; color:#0D2137; border-top:2px solid #CBD5E1">
              <td colspan="5" class="text-right">TOTALES DEL PERÍODO:</td>
              <td class="text-right text-emerald-700">${fmt(s)}</td>
              <td class="text-right text-rose-700">${fmt(e)}</td>
              <td class="text-right" style="color:${I.color}">${I.text}</td>
            </tr>
          </tfoot>
        </table>
      </div>`}catch(y){t.innerHTML=`<div class="p-6 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>Error al consultar estado de cuenta: ${a(y.message)}</div>`}}async function Ya(){const t=window.lastAccountStatementData;if(!t)return showToast("Genera primero el estado de cuenta.","warning");try{const r=ne();if(!r)return;const c=!!(t.isPropertyMode&&t.prop),v=t.prop||{},d=t.third||{},T=new r("p","pt","letter"),N=await Kt(),D=re(T,N,{title:c?"ESTADO DE CUENTA POR UNIDAD HABITACIONAL":"ESTADO DE CUENTA POR TERCERO",subtitles:[c?`UNIDAD: [${v.code||""}] ${v.name||""}`:`TERCERO: ${d.name||""} (${d.doc_number||""})`,`PERÍODO: DEL ${t.dateFrom} AL ${t.dateTo}`]});let F=D.startY;const g=D.marginLeft,l=D.marginRight;T.setFillColor(248,250,252),T.setDrawColor(226,232,240),T.roundedRect(g,F,l-g,45,4,4,"FD"),T.setFont("helvetica","bold"),T.setFontSize(9),T.setTextColor(13,33,55),c?(T.text(`Unidad Habitacional: [${v.code||"S/C"}] ${v.name||"S.N."}`,g+10,F+15),T.setFont("helvetica","normal"),T.setFontSize(8),T.setTextColor(80,80,80),T.text(`Torre: ${v.tower||"N/A"}  |  Apto/Local: ${v.apartment||"N/A"}  |  Coeficiente: ${v.coef_participacion?Number(v.coef_participacion).toFixed(4)+"%":"N/A"}`,g+10,F+28),T.text(`Período Consultado: ${t.dateFrom} al ${t.dateTo}`,g+10,F+39)):(T.text(`Tercero: ${d.name||"S.N."}`,g+10,F+15),T.setFont("helvetica","normal"),T.setFontSize(8),T.setTextColor(80,80,80),T.text(`NIT / Doc: ${d.doc_number||"N/A"}  |  Teléfono: ${d.phone||"N/A"}`,g+10,F+28),T.text(`Dirección: ${d.address||"N/A"} ${d.city?`- ${d.city}`:""}  |  Correo: ${d.email||"N/A"}`,g+10,F+39)),F+=55,T.setFont("helvetica","bold"),T.setFontSize(8),T.setTextColor(13,33,55),T.text(`Saldo Anterior: ${pt(t.initialBalance)} COP`,g,F),T.text(`Total Débitos: $ ${Z(t.totalDebits)}`,g+160,F),T.text(`Total Créditos: $ ${Z(t.totalCredits)}`,g+310,F),T.text(`Saldo Final: ${pt(t.finalBalance)} COP`,g+440,F),F+=15;const f=[];f.push([t.dateFrom,"—","—","—","SALDO ANTERIOR","—","—",pt(t.initialBalance)]);for(const o of t.processedLines)f.push([o.fecha,o.comprobante,o.doc_cruce,o.cuenta,o.descripcion,o.debito>0?Z(o.debito):"0.00",o.credito>0?Z(o.credito):"0.00",pt(o.saldo)]);f.push([{content:"TOTALES PERÍODO",colSpan:5,styles:{fontStyle:"bold",halign:"right",fillColor:[241,245,249]}},{content:Z(t.totalDebits),styles:{fontStyle:"bold",halign:"right",fillColor:[241,245,249]}},{content:Z(t.totalCredits),styles:{fontStyle:"bold",halign:"right",fillColor:[241,245,249]}},{content:pt(t.finalBalance),styles:{fontStyle:"bold",halign:"right",fillColor:[241,245,249]}}]),T.autoTable({startY:F,head:[["Fecha","Comprobante","Doc. Cruce","Cuenta","Descripción","Débito","Crédito","Saldo Acum."]],body:f,theme:"plain",margin:{top:F,left:D.marginLeft,right:24,bottom:35},styles:{font:"helvetica",fontSize:6.5,textColor:[55,55,55],cellPadding:2.5,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:48},1:{cellWidth:65},2:{cellWidth:55},3:{cellWidth:100},4:{cellWidth:140},5:{cellWidth:52,halign:"right"},6:{cellWidth:52,halign:"right"},7:{cellWidth:52,halign:"right"}},didDrawPage:o=>Zt(T,o.pageNumber)});const y=c?Ae("uni",v.code||"",v.name||"")||"unidad":Ae("ter",d.doc_number||"",d.name||"")||"tercero";T.save(`estado_cuenta_${y}_${t.dateFrom}_${t.dateTo}.pdf`)}catch(r){showToast(`Error al generar PDF: ${r.message}`,"error")}}function Ja(){const t=window.lastAccountStatementData;if(!t)return showToast("Genera primero el estado de cuenta.","warning");try{const r=!!(t.isPropertyMode&&t.prop),c=t.prop||{},v=t.third||{},d=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:""},N=[[d.companyNit?`${d.companyName.toUpperCase()} — NIT: ${d.companyNit}`:d.companyName.toUpperCase()],[r?"REPORTE: ESTADO DE CUENTA POR UNIDAD HABITACIONAL":"REPORTE: ESTADO DE CUENTA POR TERCERO"],[r?`Unidad: [${c.code||""}] ${c.name||""}`:`Tercero: ${v.name||""} (NIT/Doc: ${v.doc_number||""})`],[`Período: Del ${t.dateFrom} al ${t.dateTo}`],[`Fecha de Generación: ${todayStr()}`],[],["FECHA","COMPROBANTE","DOC. CRUCE","CUENTA","DESCRIPCIÓN","DÉBITO ($)","CRÉDITO ($)","SALDO ACUMULADO ($)"],[t.dateFrom,"—","—","—","SALDO ANTERIOR",0,0,t.initialBalance]];for(const l of t.processedLines)N.push([l.fecha,l.comprobante,l.doc_cruce,l.cuenta,l.descripcion,l.debito,l.credito,l.saldo]);N.push(["TOTALES PERÍODO","","","","",t.totalDebits,t.totalCredits,t.finalBalance]);const D=window.XLSX.utils.aoa_to_sheet(N),F=window.XLSX.utils.book_new();window.XLSX.utils.book_append_sheet(F,D,"Estado de Cuenta");const g=r?Ae("uni",c.code||"",c.name||"")||"unidad":Ae("ter",v.doc_number||"",v.name||"")||"tercero";window.XLSX.writeFile(F,`Estado_Cuenta_${g}_${t.dateFrom}_${t.dateTo}.xlsx`)}catch(r){showToast(`Error al exportar Excel: ${r.message}`,"error")}}window.renderCostCentersReport=Xo;window.renderAccountStatementReport=Qo;async function Zo(){var l,f,y,o,L,_,w;const t=qt();if(!t)return;let r=[];try{r=await pb.listAll("third_parties",{filter:'type="EMPLEADO" || type="VENDEDOR"',sort:"name",fields:"id,name,doc_number"})}catch{}const c=new Date,v=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-01`,d=todayStr();t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137"><i class="fas fa-user-tag text-teal-600 mr-2"></i>Reporte de Ventas por Vendedor / Asesor Comercial</h4>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
        <div class="form-group">
          <label class="form-label">Desde</label>
          <input id="sv-start" type="date" class="form-input" value="${v}">
        </div>
        <div class="form-group">
          <label class="form-label">Hasta</label>
          <input id="sv-end" type="date" class="form-input" value="${d}">
        </div>
        <div class="form-group">
          <label class="form-label">Vendedor / Asesor</label>
          <select id="sv-seller" class="form-input">
            <option value="">Todos los Vendedores</option>
            <option value="sin_vendedor">Sin vendedor asignado</option>
            ${r.map(E=>`<option value="${a(E.id)}">${a(E.name)}${E.doc_number?` (${a(E.doc_number)})`:""}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Método de Pago</label>
          <select id="sv-pay-method" class="form-input">
            <option value="">Todos los Métodos</option>
            <option value="EFECTIVO">Efectivo</option>
            <option value="TRANSFERENCIA">Transferencia</option>
            <option value="CREDITO">Crédito</option>
            <option value="MIXTO">Mixto</option>
          </select>
        </div>
      </div>

      <div class="flex flex-wrap gap-2 justify-between items-center pt-2 border-t" style="border-color:#F3F4F6">
        <div class="flex gap-1.5">
          <button class="btn btn-xs btn-outline" id="sv-preset-today">Hoy</button>
          <button class="btn btn-xs btn-outline" id="sv-preset-month">Este Mes</button>
          <button class="btn btn-xs btn-outline" id="sv-preset-prev-month">Mes Anterior</button>
          <button class="btn btn-xs btn-outline" id="sv-preset-year">Este Año</button>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-primary" id="btn-gen-sv"><i class="fas fa-filter mr-1"></i> Generar</button>
          <button class="btn btn-outline" id="btn-pdf-sv" disabled><i class="fas fa-file-pdf mr-1"></i> PDF</button>
          <button class="btn btn-outline" id="btn-exp-sv" disabled><i class="fas fa-file-excel mr-1"></i> Excel</button>
        </div>
      </div>
    </div>

    <div id="sv-results" class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-chart-bar mr-2"></i>Selecciona filtros y pulsa Generar.
    </div>
  `;let T=[],N=[],D={};const F=(E,m)=>{const n=document.getElementById("sv-start"),s=document.getElementById("sv-end");n&&(n.value=E),s&&(s.value=m),g()};(l=$("#sv-preset-today"))==null||l.addEventListener("click",()=>F(todayStr(),todayStr())),(f=$("#sv-preset-month"))==null||f.addEventListener("click",()=>{const E=new Date,m=`${E.getFullYear()}-${String(E.getMonth()+1).padStart(2,"0")}-01`;F(m,todayStr())}),(y=$("#sv-preset-prev-month"))==null||y.addEventListener("click",()=>{const E=new Date;E.setMonth(E.getMonth()-1);const m=E.getFullYear(),n=String(E.getMonth()+1).padStart(2,"0"),s=new Date(m,E.getMonth()+1,0).getDate();F(`${m}-${n}-01`,`${m}-${n}-${String(s).padStart(2,"0")}`)}),(o=$("#sv-preset-year"))==null||o.addEventListener("click",()=>{const E=new Date().getFullYear();F(`${E}-01-01`,todayStr())});const g=async()=>{const E=$("#sv-results");if(!E)return;const m=getInputVal("sv-start"),n=getInputVal("sv-end"),s=getSelectVal("sv-seller")||"",e=getSelectVal("sv-pay-method")||"";if(!m||!n)return showToast("Selecciona el rango de fechas.","warning");E.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando ventas por vendedor...</div>';try{let p=await pb.send(`/api/gravy/report-sales-by-seller?startDate=${encodeURIComponent(m)}&endDate=${encodeURIComponent(n)}&sellerId=${encodeURIComponent(s)}${ge()}`,{method:"GET"}).catch(()=>[]);e&&(p=p.filter(O=>String(O.payment_method||"").toUpperCase()===e.toUpperCase()));let u=p;if(s&&(s==="sin_vendedor"?u=u.filter(O=>!O.seller_id||O.seller_name==="Sin Vendedor"):u=u.filter(O=>O.seller_id===s)),e&&(u=u.filter(O=>String(O.payment_method||"").toUpperCase()===e)),!u.length){E.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-inbox mr-2"></i>No se encontraron ventas para los filtros seleccionados.</div>',T=[],N=[],$("#btn-exp-sv")&&($("#btn-exp-sv").disabled=!0),$("#btn-pdf-sv")&&($("#btn-pdf-sv").disabled=!0);return}const R=new Map;let I=0,b=0,G=0,B=0;for(const O of u){const M=O.seller_name||"Sin Vendedor";R.has(M)||R.set(M,[]),R.get(M).push(O),I+=Number(O.subtotal||0),b+=Number(O.iva_total||0),G+=Number(O.ret_total||0),B+=Number(O.total||0)}const x=u.length,k=x?B/x:0;let H="N/A",A=0;for(const[O,M]of R.entries()){const V=M.reduce((J,ot)=>J+Number(ot.total||0),0);V>A&&(A=V,H=O)}const S=r.find(O=>O.id===s),U=s==="sin_vendedor"?"Sin Vendedor Asignado":S?S.name:"Todos los Vendedores",P=`
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3 p-4 bg-slate-50 border-b" style="border-color:#F1F5F9">
          <div class="bg-white p-3.5 rounded-xl border border-slate-200">
            <p class="text-xs font-medium text-slate-500 uppercase">Total Ventas ($)</p>
            <p class="text-lg font-bold text-slate-900 mt-1">${fmt(B)}</p>
          </div>
          <div class="bg-white p-3.5 rounded-xl border border-slate-200">
            <p class="text-xs font-medium text-slate-500 uppercase">Facturas Emitidas</p>
            <p class="text-lg font-bold text-slate-900 mt-1">${fmtN(x)}</p>
          </div>
          <div class="bg-white p-3.5 rounded-xl border border-slate-200">
            <p class="text-xs font-medium text-slate-500 uppercase">Ticket Promedio</p>
            <p class="text-lg font-bold text-teal-700 mt-1">${fmt(k)}</p>
          </div>
          <div class="bg-white p-3.5 rounded-xl border border-slate-200">
            <p class="text-xs font-medium text-slate-500 uppercase">Vendedor Destacado</p>
            <p class="text-sm font-bold text-indigo-900 mt-1 truncate" title="${a(H)}">${a(H)} (${fmt(A)})</p>
          </div>
        </div>
      `,h=[],j=[];for(const[O,M]of R.entries()){const V=M.reduce((X,nt)=>X+Number(nt.subtotal||0),0),J=M.reduce((X,nt)=>X+Number(nt.iva_total||0),0),ot=M.reduce((X,nt)=>X+Number(nt.ret_total||0),0),et=M.reduce((X,nt)=>X+Number(nt.total||0),0),ut=M.length?et/M.length:0;h.push(`
          <tr style="background:#F1F5F9">
            <td colspan="8" style="font-weight:700;padding:8px 12px;font-size:13px;color:#0F172A;border-top:1px solid #CBD5E1">
              <i class="fas fa-user-tag mr-2" style="color:#0D9488"></i>${a(O)}
              <span class="text-xs font-normal text-slate-500 ml-2">(${M.length} facturas · Ticket Promedio: ${fmt(ut)})</span>
            </td>
          </tr>
        `);for(const X of M)h.push(`
            <tr>
              <td class="font-mono text-xs font-semibold">${a(X.invoice_number)}</td>
              <td class="text-xs">${a(X.invoice_date)}</td>
              <td class="text-xs font-medium">${a(X.customer_doc?`${X.customer_doc} - ${X.customer_name}`:X.customer_name)}</td>
              <td class="text-xs"><span class="badge badge-gray">${a(X.payment_method||"EFECTIVO")}</span></td>
              <td class="text-xs text-right">${fmt(X.subtotal)}</td>
              <td class="text-xs text-right">${fmt(X.iva_total)}</td>
              <td class="text-xs text-right">${fmt(X.ret_total)}</td>
              <td class="text-xs text-right font-bold" style="color:#0F172A">${fmt(X.total)}</td>
            </tr>
          `),j.push({vendedor:O,vendedor_doc:X.seller_doc||"",factura:X.invoice_number,fecha:X.invoice_date,cliente:X.customer_name,cliente_doc:X.customer_doc,metodo_pago:X.payment_method,subtotal:X.subtotal,iva:X.iva_total,retencion:X.ret_total,total:X.total});h.push(`
          <tr style="background:#F8FAFC;border-bottom:2px solid #E2E8F0">
            <td colspan="4" class="font-bold text-xs" style="padding-left:24px;color:#334155">Subtotal ${a(O)}</td>
            <td class="font-bold text-xs text-right">${fmt(V)}</td>
            <td class="font-bold text-xs text-right">${fmt(J)}</td>
            <td class="font-bold text-xs text-right">${fmt(ot)}</td>
            <td class="font-bold text-xs text-right" style="color:#0D9488">${fmt(et)}</td>
          </tr>
        `)}E.innerHTML=`
        ${P}
        <div class="p-4 border-b flex flex-wrap justify-between items-center" style="border-color:#F3F4F6">
          <p class="text-sm" style="color:#6B7280">Período: <strong>${a(m)} a ${a(n)}</strong> · Vendedor: <strong>${a(U)}</strong> · Facturas: <strong>${fmtN(u.length)}</strong></p>
        </div>
        <div class="overflow-x-auto" style="max-height:460px">
          <table class="data-table">
            <thead>
              <tr>
                <th>No. Factura</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Método Pago</th>
                <th style="text-align:right">Subtotal</th>
                <th style="text-align:right">IVA</th>
                <th style="text-align:right">Retención</th>
                <th style="text-align:right">Total</th>
              </tr>
            </thead>
            <tbody>${h.join("")}</tbody>
            <tfoot>
              <tr style="background:#E2E8F0">
                <td colspan="4" class="font-bold text-slate-900">Total General</td>
                <td class="font-bold text-right text-slate-900">${fmt(I)}</td>
                <td class="font-bold text-right text-slate-900">${fmt(b)}</td>
                <td class="font-bold text-right text-slate-900">${fmt(G)}</td>
                <td class="font-bold text-right text-teal-800" style="font-size:13px">${fmt(B)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      `,T=j,N=u,D={startDate:m,endDate:n,sellerLabel:U,payMethod:e,globalSubtotal:I,globalIva:b,globalRet:G,globalTotal:B},$("#btn-exp-sv")&&($("#btn-exp-sv").disabled=!T.length),$("#btn-pdf-sv")&&($("#btn-pdf-sv").disabled=!N.length)}catch(i){E.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${a(i.message)}</div>`,T=[],N=[],$("#btn-exp-sv")&&($("#btn-exp-sv").disabled=!0),$("#btn-pdf-sv")&&($("#btn-pdf-sv").disabled=!0)}};(L=$("#btn-gen-sv"))==null||L.addEventListener("click",g),(_=$("#btn-exp-sv"))==null||_.addEventListener("click",()=>{T.length&&exportToExcel(T,[{key:"vendedor",label:"Vendedor / Asesor"},{key:"vendedor_doc",label:"Doc Vendedor"},{key:"factura",label:"No. Factura"},{key:"fecha",label:"Fecha"},{key:"cliente",label:"Cliente"},{key:"cliente_doc",label:"Doc Cliente"},{key:"metodo_pago",label:"Método Pago"},{key:"subtotal",label:"Subtotal"},{key:"iva",label:"IVA"},{key:"retencion",label:"Retención"},{key:"total",label:"Total"}],`ventas_por_vendedor_${D.startDate}_${D.endDate}`)}),(w=$("#btn-pdf-sv"))==null||w.addEventListener("click",async()=>{if(N.length)try{const E=ne();if(!E)return;const{startDate:m,endDate:n,sellerLabel:s,globalSubtotal:e,globalIva:i,globalRet:p,globalTotal:u}=D,R=await Kt(),I=new E({orientation:"landscape",unit:"pt",format:"letter"}),b=re(I,R,{title:"Reporte de Ventas por Vendedor",subtitles:[`Período: ${m} a ${n}`,`Vendedor: ${s||"Todos los Vendedores"}`]}),G=new Map;for(const H of N){const A=H.seller_name||"Sin Vendedor";G.has(A)||G.set(A,[]),G.get(A).push(H)}const B=[],x=new Set;let k=0;for(const[H,A]of G.entries()){B.push([{content:H,colSpan:8,styles:{fontStyle:"bold",fillColor:[240,244,248],textColor:[13,33,55]}}]),k++;let S=0,U=0,P=0,h=0;for(const j of A)B.push([j.invoice_number,j.invoice_date,j.customer_doc?`${j.customer_doc} - ${j.customer_name}`:j.customer_name,j.payment_method||"EFECTIVO",Z(j.subtotal),Z(j.iva_total),Z(j.ret_total),Z(j.total)]),S+=Number(j.subtotal||0),U+=Number(j.iva_total||0),P+=Number(j.ret_total||0),h+=Number(j.total||0),k++;B.push([`Subtotal ${H}`,"","","",Z(S),Z(U),Z(P),Z(h)]),x.add(k++)}B.push(["TOTAL GENERAL","","","",Z(e),Z(i),Z(p),Z(u)]),I.autoTable({startY:b.startY,head:[["No. Factura","Fecha","Cliente","Método Pago","Subtotal","IVA","Retención","Total"]],body:B,theme:"plain",margin:{top:b.startY,left:b.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[55,55,55],cellPadding:2.5,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:7.8,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:70},1:{cellWidth:55},2:{cellWidth:230},3:{cellWidth:75},4:{cellWidth:65,halign:"right"},5:{cellWidth:55,halign:"right"},6:{cellWidth:55,halign:"right"},7:{cellWidth:70,halign:"right"}},didParseCell:H=>{if(H.section!=="body")return;const A=H.row.index===B.length-1,S=x.has(H.row.index);A?(H.cell.styles.fontStyle="bold",H.cell.styles.fillColor=[236,236,236],H.cell.styles.textColor=[13,33,55],H.cell.styles.lineWidth={top:.2},H.cell.styles.lineColor=[13,33,55]):S&&(H.cell.styles.fontStyle="bold",H.cell.styles.fillColor=[248,250,252],H.cell.styles.textColor=[13,148,136],H.cell.styles.lineWidth={top:.1},H.cell.styles.lineColor=[200,200,200])},didDrawPage:H=>Zt(I,H.pageNumber)}),I.save(`ventas_por_vendedor_${m}_${n}.pdf`)}catch(E){showToast(`Error al generar PDF: ${E.message}`,"error")}})}window.renderSalesBySellerReport=Zo;function Ye(t,r){const c=`
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <style>
          body { font-family: Calibri, sans-serif; font-size: 11pt; color: #1E293B; }
          table { border-collapse: collapse; width: 100%; margin-top: 10px; }
          th { background-color: #1E293B; color: #FFFFFF; font-weight: bold; padding: 6px 10px; border: 1px solid #CBD5E1; text-align: center; }
          td { padding: 5px 8px; border: 1px solid #E2E8F0; }
          .num { text-align: right; mso-number-format: "\\#\\,\\#\\#0"; }
          .bold { font-weight: bold; }
          .total { background-color: #F1F5F9; font-weight: bold; border-top: 2px solid #0F172A; }
          .title { font-size: 14pt; font-weight: bold; color: #0F172A; margin-bottom: 4px; }
          .subtitle { font-size: 10pt; color: #64748B; margin-bottom: 12px; }
        </style>
      </head>
      <body>
        ${t}
      </body>
    </html>
  `,v=new Blob([c],{type:"application/vnd.ms-excel;charset=utf-8;"}),d=document.createElement("a");d.href=URL.createObjectURL(v),d.setAttribute("download",`${r}.xls`),document.body.appendChild(d),d.click(),document.body.removeChild(d)}async function ta(){var y,o;const t=qt();if(!t)return;t.innerHTML='<div class="p-8 text-center text-slate-500 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Preparando filtros de nómina...</div>';const[r,c]=await Promise.all([pb.listAll("payroll_periods",{sort:"-date_from"}).catch(()=>[]),pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}).catch(()=>[])]),v=new Map;c.forEach(L=>v.set(L.id,L)),t.innerHTML=`
    <div class="space-y-4 text-xs font-sans">
      <!-- Filtros Superiores con Botón de Consulta -->
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-end gap-3 shadow-xs">
        <div class="form-group mb-0 flex-1 min-w-[200px]">
          <label class="form-label font-bold text-slate-700 text-xs">Período de Liquidación</label>
          <select id="rps-period-sel" class="form-input text-xs bg-white text-slate-900 border-slate-300">
            <option value="ALL">Todos los Períodos Registrados</option>
            ${r.map(L=>`<option value="${L.id}">${window.esc(L.name)} (${L.date_from} al ${L.date_to})</option>`).join("")}
          </select>
        </div>
        <div class="form-group mb-0 flex-1 min-w-[200px]">
          <label class="form-label font-bold text-slate-700 text-xs">Colaborador / Empleado</label>
          <select id="rps-emp-sel" class="form-input text-xs bg-white text-slate-900 border-slate-300">
            <option value="ALL">Todos los Colaboradores</option>
            ${c.map(L=>`<option value="${L.id}">${window.esc(L.doc_number||"")} - ${window.esc(L.first_name&&L.last_name?`${L.first_name} ${L.last_name}`:L.name||"Colaborador")}</option>`).join("")}
          </select>
        </div>
        <button type="button" id="rps-btn-query" class="btn btn-primary px-4 py-2 text-xs font-bold shadow-xs hover:shadow flex items-center gap-1.5">
          <i class="fas fa-search"></i> Consultar Reporte
        </button>
        <div class="flex items-center gap-2">
          <button type="button" id="rps-btn-excel" class="btn btn-outline text-emerald-700 border-emerald-300 hover:bg-emerald-50 px-3 py-2 text-xs font-bold" title="Descargar en Excel">
            <i class="fas fa-file-excel mr-1 text-emerald-600"></i> Excel
          </button>
          <button type="button" id="rps-btn-print" class="btn btn-outline text-slate-700 border-slate-300 hover:bg-slate-100 px-3 py-2 text-xs font-bold" title="Imprimir Sábana">
            <i class="fas fa-print mr-1 text-slate-600"></i> Imprimir
          </button>
        </div>
      </div>

      <!-- Estado Inicial (Sin ejecutar consulta) -->
      <div id="rps-empty-state" class="p-12 text-center bg-white border border-dashed border-slate-200 rounded-2xl">
        <div class="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-3 text-lg">
          <i class="fas fa-table-list"></i>
        </div>
        <h4 class="font-bold text-slate-800 text-sm">Parámetros de Consulta Listos</h4>
        <p class="text-xs text-slate-500 mt-1 max-w-md mx-auto">Seleccione el período deseado y presione <strong>"Consultar Reporte"</strong> para procesar la información en tiempo real.</p>
      </div>

      <!-- Contenedor de Resultados (Oculto inicialmente) -->
      <div id="rps-results-wrap" class="hidden space-y-4">
        <!-- Tarjetas KPI Resumen -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div class="bg-white border border-slate-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Colaboradores</div>
            <div class="text-xl font-extrabold text-slate-900 mt-0.5" id="kpi-rps-count">0</div>
          </div>
          <div class="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">Total Devengado</div>
            <div class="text-xl font-extrabold text-emerald-950 mt-0.5" id="kpi-rps-dev">$0</div>
          </div>
          <div class="bg-rose-50/70 border border-rose-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-rose-700 uppercase tracking-wider">Total Deducciones</div>
            <div class="text-xl font-extrabold text-rose-950 mt-0.5" id="kpi-rps-ded">$0</div>
          </div>
          <div class="bg-indigo-50/70 border border-indigo-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-indigo-700 uppercase tracking-wider">Neto a Pagar</div>
            <div class="text-xl font-extrabold text-indigo-950 mt-0.5" id="kpi-rps-net">$0</div>
          </div>
        </div>

        <!-- Contenedor de la Tabla -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div class="overflow-x-auto max-h-[560px]">
            <table class="w-full text-left text-xs data-table border-collapse" id="tbl-payroll-sabana">
              <thead class="bg-slate-800 text-white sticky top-0 z-10 text-[11px]">
                <tr>
                  <th class="p-2.5 font-bold">Colaborador / Identificación</th>
                  <th class="p-2.5 font-bold">Período</th>
                  <th class="p-2.5 text-center font-bold">Días</th>
                  <th class="p-2.5 text-right font-bold">Sueldo Básico</th>
                  <th class="p-2.5 text-right font-bold">Aux. Transp.</th>
                  <th class="p-2.5 text-right font-bold">H. Extras / Rec.</th>
                  <th class="p-2.5 text-right font-bold">Otros Dev.</th>
                  <th class="p-2.5 text-right font-extrabold bg-slate-900 text-emerald-300">Total Devengado</th>
                  <th class="p-2.5 text-right font-bold">Salud (4%)</th>
                  <th class="p-2.5 text-right font-bold">Pensión (4%)</th>
                  <th class="p-2.5 text-right font-bold">FSP</th>
                  <th class="p-2.5 text-right font-bold">Otras Deds.</th>
                  <th class="p-2.5 text-right font-extrabold bg-slate-900 text-rose-300">Total Deducido</th>
                  <th class="p-2.5 text-right font-black bg-indigo-950 text-indigo-200">Neto Pagado</th>
                </tr>
              </thead>
              <tbody id="rps-tbody" class="divide-y divide-slate-100"></tbody>
              <tfoot id="rps-tfoot" class="bg-slate-100 font-bold border-t-2 border-slate-300 text-slate-900"></tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;const d=document.getElementById("rps-period-sel"),T=document.getElementById("rps-emp-sel"),N=document.getElementById("rps-btn-query"),D=document.getElementById("rps-empty-state"),F=document.getElementById("rps-results-wrap"),g=document.getElementById("rps-tbody"),l=document.getElementById("rps-tfoot"),f=async()=>{N.disabled=!0,N.innerHTML='<i class="fas fa-spinner fa-spin"></i> Consultando...',D.classList.add("hidden"),F.classList.remove("hidden"),g.innerHTML='<tr><td colspan="14" class="p-8 text-center text-slate-400 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando liquidaciones en base de datos...</td></tr>',l.innerHTML="";try{const L=(d==null?void 0:d.value)||"ALL",_=(T==null?void 0:T.value)||"ALL",w=[];L!=="ALL"&&w.push(`period_id="${pb.escapeFilterValue(L)}"`),_!=="ALL"&&w.push(`employee_id="${pb.escapeFilterValue(_)}"`);const E=w.join(" && "),m=await pb.listAll("payroll_lines",{filter:E,expand:"period_id,employee_id"}).catch(()=>[]);if(!m.length){g.innerHTML='<tr><td colspan="14" class="p-8 text-center text-slate-400 font-sans">No se encontraron liquidaciones de nómina con los criterios seleccionados.</td></tr>',l.innerHTML="",document.getElementById("kpi-rps-count").innerText="0",document.getElementById("kpi-rps-dev").innerText="$0",document.getElementById("kpi-rps-ded").innerText="$0",document.getElementById("kpi-rps-net").innerText="$0";return}let n=0,s=0,e=0,i=0,p=0,u=0,R=0,I=0,b=0,G=0,B=0;g.innerHTML=m.map(x=>{var C,Y,Q,K;const k=((C=x.expand)==null?void 0:C.employee_id)||v.get(x.employee_id)||{},H=(k.first_name||"").trim(),A=(k.last_name||"").trim(),S=H&&A?`${H} ${A}`:k.name||k.commercial_name||"Colaborador",U=k.doc_number||"—",P=((Q=(Y=x.expand)==null?void 0:Y.period_id)==null?void 0:Q.name)||"Período",h=Number(x.days_worked||30),j=Number(x.salary_base||0),O=Number(x.transport_allowance||0),M=Number(x.overtime||0);let V=0,J=0;try{if(x.notes){const st=JSON.parse(x.notes),tt=(K=st==null?void 0:st.payroll_meta)==null?void 0:K.concept_amounts;tt&&(V=Number(tt.bonificacion||0)+Number(tt.comisiones||0)+Number(tt.aux_no_salariales||0)+Number(tt.otros_ingresos||0)+Number(tt.rodamiento||0),J=Number(tt.embargo||0)+Number(tt.cxc||0)+Number(tt.libranza||0)+Number(tt.prestamos||0))}}catch{}const ot=Number(x.deduction_health||0),et=Number(x.deduction_pension||0),ut=Number(x.solidarity_fund||0),X=Number(x.withholding_tax||0),nt=Number(x.deduction_other||0)+J+X,z=ot+et+ut+nt,W=Number(x.net_pay||0),q=W>0?W+z:j+O+M+V;return n+=j,s+=O,e+=M,i+=V,p+=q,u+=ot,R+=et,I+=ut,b+=nt,G+=z,B+=W,`
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="p-2.5">
              <div class="font-bold text-slate-900">${window.esc(S)}</div>
              <div class="text-[10px] text-slate-500 font-mono">${window.esc(U)}</div>
            </td>
            <td class="p-2.5 text-slate-600 font-medium">${window.esc(P)}</td>
            <td class="p-2.5 text-center font-bold text-slate-700">${h}</td>
            <td class="p-2.5 text-right font-mono">${fmt(j)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(O)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(M)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(V)}</td>
            <td class="p-2.5 text-right font-mono font-bold text-emerald-700 bg-emerald-50/30">${fmt(q)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(ot)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(et)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(ut)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(nt)}</td>
            <td class="p-2.5 text-right font-mono font-bold text-rose-700 bg-rose-50/30">${fmt(z)}</td>
            <td class="p-2.5 text-right font-mono font-black text-indigo-950 bg-indigo-50/40">${fmt(W)}</td>
          </tr>
        `}).join(""),l.innerHTML=`
        <tr>
          <td class="p-2.5" colspan="2">TOTALES CONSOLIDADOS (${m.length} Registros)</td>
          <td class="p-2.5 text-center">—</td>
          <td class="p-2.5 text-right font-mono">${fmt(n)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(s)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(e)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(i)}</td>
          <td class="p-2.5 text-right font-mono font-black text-emerald-800 bg-emerald-100/40">${fmt(p)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(u)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(R)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(I)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(b)}</td>
          <td class="p-2.5 text-right font-mono font-black text-rose-800 bg-rose-100/40">${fmt(G)}</td>
          <td class="p-2.5 text-right font-mono font-black text-indigo-950 bg-indigo-100/50 text-sm">${fmt(B)}</td>
        </tr>
      `,document.getElementById("kpi-rps-count").innerText=String(m.length),document.getElementById("kpi-rps-dev").innerText=fmt(p),document.getElementById("kpi-rps-ded").innerText=fmt(G),document.getElementById("kpi-rps-net").innerText=fmt(B)}finally{N.disabled=!1,N.innerHTML='<i class="fas fa-search"></i> Consultar Reporte'}};N==null||N.addEventListener("click",f),(y=document.getElementById("rps-btn-excel"))==null||y.addEventListener("click",()=>{var E;const L=document.getElementById("tbl-payroll-sabana");if(!L)return;const w=(((E=d.selectedOptions[0])==null?void 0:E.text)||"Periodo").replace(/[^a-zA-Z0-9]/g,"_").slice(0,30);Ye(L.outerHTML,`Sabana_Nomina_${w}_${todayStr()}`)}),(o=document.getElementById("rps-btn-print"))==null||o.addEventListener("click",()=>{window.print()})}async function ea(){var f,y;const t=qt();if(!t)return;t.innerHTML='<div class="p-8 text-center text-slate-500 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Preparando filtros de provisiones...</div>';const[r,c]=await Promise.all([pb.listAll("payroll_periods",{sort:"-date_from"}).catch(()=>[]),pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}).catch(()=>[])]),v=new Map;c.forEach(o=>v.set(o.id,o)),t.innerHTML=`
    <div class="space-y-4 text-xs font-sans">
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-end gap-3 shadow-xs">
        <div class="form-group mb-0 flex-1 min-w-[220px]">
          <label class="form-label font-bold text-slate-700 text-xs">Período de Nómina</label>
          <select id="rpp-period-sel" class="form-input text-xs bg-white text-slate-900 border-slate-300">
            <option value="ALL">Consolidado Todos los Períodos</option>
            ${r.map(o=>`<option value="${o.id}">${window.esc(o.name)} (${o.date_from} al ${o.date_to})</option>`).join("")}
          </select>
        </div>
        <button type="button" id="rpp-btn-query" class="btn btn-primary px-4 py-2 text-xs font-bold shadow-xs hover:shadow flex items-center gap-1.5">
          <i class="fas fa-calculator"></i> Consultar Provisiones
        </button>
        <div class="flex items-center gap-2">
          <button type="button" id="rpp-btn-excel" class="btn btn-outline text-emerald-700 border-emerald-300 hover:bg-emerald-50 px-3 py-2 text-xs font-bold">
            <i class="fas fa-file-excel mr-1 text-emerald-600"></i> Excel
          </button>
          <button type="button" id="rpp-btn-print" class="btn btn-outline text-slate-700 border-slate-300 hover:bg-slate-100 px-3 py-2 text-xs font-bold">
            <i class="fas fa-print mr-1 text-slate-600"></i> Imprimir
          </button>
        </div>
      </div>

      <!-- Estado Inicial (Sin ejecutar consulta) -->
      <div id="rpp-empty-state" class="p-12 text-center bg-white border border-dashed border-slate-200 rounded-2xl">
        <div class="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-3 text-lg">
          <i class="fas fa-coins"></i>
        </div>
        <h4 class="font-bold text-slate-800 text-sm">Cálculo de Carga Prestacional y Parafiscal</h4>
        <p class="text-xs text-slate-500 mt-1 max-w-md mx-auto">Seleccione el período deseado y presione <strong>"Consultar Provisiones"</strong> para consolidar aportes patronales y prestaciones causadas.</p>
      </div>

      <!-- Contenedor de Resultados (Oculto inicialmente) -->
      <div id="rpp-results-wrap" class="hidden space-y-4">
        <!-- KPIs de Carga Prestacional -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div class="bg-white border border-slate-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Base Salarial IBC</div>
            <div class="text-xl font-extrabold text-slate-900 mt-0.5" id="kpi-rpp-ibc">$0</div>
          </div>
          <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-amber-800 uppercase tracking-wider">Total Provisiones (21.83%)</div>
            <div class="text-xl font-extrabold text-amber-950 mt-0.5" id="kpi-rpp-prov">$0</div>
          </div>
          <div class="bg-blue-50/70 border border-blue-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-blue-800 uppercase tracking-wider">Aportes SS y Parafiscales</div>
            <div class="text-xl font-extrabold text-blue-950 mt-0.5" id="kpi-rpp-ss">$0</div>
          </div>
          <div class="bg-purple-50/70 border border-purple-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-purple-800 uppercase tracking-wider">Costo Total Empresa</div>
            <div class="text-xl font-extrabold text-purple-950 mt-0.5" id="kpi-rpp-total">$0</div>
          </div>
        </div>

        <!-- Tabla de Provisiones -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div class="overflow-x-auto max-h-[560px]">
            <table class="w-full text-left text-xs data-table border-collapse" id="tbl-payroll-provisions">
              <thead class="bg-slate-800 text-white sticky top-0 z-10 text-[11px]">
                <tr>
                  <th class="p-2.5 font-bold" rowspan="2">Colaborador / Identificación</th>
                  <th class="p-2.5 text-right font-bold" rowspan="2">Base IBC</th>
                  <th class="p-2 text-center font-bold bg-amber-900/60 border-b border-amber-700/50" colspan="5">Provisiones Prestaciones Sociales</th>
                  <th class="p-2 text-center font-bold bg-blue-900/60 border-b border-blue-700/50" colspan="4">Aportes Patronales SS & Parafiscales</th>
                  <th class="p-2.5 text-right font-black bg-purple-950 text-purple-200" rowspan="2">Costo Total</th>
                </tr>
                <tr class="bg-slate-900 text-[10px]">
                  <th class="p-1.5 text-right">Cesantías (8.33%)</th>
                  <th class="p-1.5 text-right">Int. Ces. (1%)</th>
                  <th class="p-1.5 text-right">Prima (8.33%)</th>
                  <th class="p-1.5 text-right">Vacaciones (4.17%)</th>
                  <th class="p-1.5 text-right font-bold text-amber-300">Subt. Prov.</th>
                  <th class="p-1.5 text-right">Pensión (12%)</th>
                  <th class="p-1.5 text-right">ARL (Riesgo)</th>
                  <th class="p-1.5 text-right">Caja (4%)</th>
                  <th class="p-1.5 text-right font-bold text-blue-300">Subt. SS/Paraf.</th>
                </tr>
              </thead>
              <tbody id="rpp-tbody" class="divide-y divide-slate-100"></tbody>
              <tfoot id="rpp-tfoot" class="bg-slate-100 font-bold border-t-2 border-slate-300 text-slate-900"></tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;const d=document.getElementById("rpp-period-sel"),T=document.getElementById("rpp-btn-query"),N=document.getElementById("rpp-empty-state"),D=document.getElementById("rpp-results-wrap"),F=document.getElementById("rpp-tbody"),g=document.getElementById("rpp-tfoot"),l=async()=>{T.disabled=!0,T.innerHTML='<i class="fas fa-spinner fa-spin"></i> Calculando...',N.classList.add("hidden"),D.classList.remove("hidden"),F.innerHTML='<tr><td colspan="12" class="p-8 text-center text-slate-400 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando liquidaciones en base de datos...</td></tr>',g.innerHTML="";try{const o=(d==null?void 0:d.value)||"ALL",L=o!=="ALL"?`period_id="${pb.escapeFilterValue(o)}"`:"",_=await pb.listAll("payroll_lines",{filter:L,expand:"period_id,employee_id"}).catch(()=>[]);if(!_.length){F.innerHTML='<tr><td colspan="12" class="p-8 text-center text-slate-400">No hay liquidaciones registradas para calcular provisiones con los filtros seleccionados.</td></tr>',g.innerHTML="",document.getElementById("kpi-rpp-ibc").innerText="$0",document.getElementById("kpi-rpp-prov").innerText="$0",document.getElementById("kpi-rpp-ss").innerText="$0",document.getElementById("kpi-rpp-total").innerText="$0";return}let w=0,E=0,m=0,n=0,s=0,e=0,i=0,p=0,u=0,R=0,I=0;F.innerHTML=_.map(b=>{var W,q,C;const G=((W=b.expand)==null?void 0:W.employee_id)||v.get(b.employee_id)||{},B=(G.first_name||"").trim(),x=(G.last_name||"").trim(),k=B&&x?`${B} ${x}`:G.name||G.commercial_name||"Colaborador",H=G.doc_number||"—";let A=0;try{if(b.notes){const Y=JSON.parse(b.notes);A=Number(((q=Y==null?void 0:Y.payroll_meta)==null?void 0:q.ibc_ss)||((C=Y==null?void 0:Y.payroll_meta)==null?void 0:C.ibc)||0)}}catch{}const S=A>0?A:Number(b.salary_base||0),U=Number(b.cesantias||0),P=Number(b.intereses_ces||0),h=Number(b.prima||0),j=Number(b.vacaciones||0),O=U+P+h+j,M=Number(b.employer_pension||0),V=Number(b.employer_arl||0),J=Number(b.caja_comp||0),ot=Number(b.employer_health||0),et=Number(b.sena||0),ut=Number(b.icbf||0),X=M+V+J+ot+et+ut,nt=Number(b.net_pay||0)+Number(b.deduction_health||0)+Number(b.deduction_pension||0)+Number(b.solidarity_fund||0)+Number(b.withholding_tax||0),z=(nt>0?nt:S)+O+X;return w+=S,E+=U,m+=P,n+=h,s+=j,e+=O,i+=M,p+=V,u+=J,R+=X,I+=z,`
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="p-2.5">
              <div class="font-bold text-slate-900">${window.esc(k)}</div>
              <div class="text-[10px] text-slate-500 font-mono">${window.esc(H)}</div>
            </td>
            <td class="p-2.5 text-right font-mono font-semibold">${fmt(S)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(U)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(P)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(h)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(j)}</td>
            <td class="p-2.5 text-right font-mono font-bold text-amber-700 bg-amber-50/30">${fmt(O)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(M)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(V)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(J)}</td>
            <td class="p-2.5 text-right font-mono font-bold text-blue-700 bg-blue-50/30">${fmt(X)}</td>
            <td class="p-2.5 text-right font-mono font-black text-purple-950 bg-purple-50/40">${fmt(z)}</td>
          </tr>
        `}).join(""),g.innerHTML=`
        <tr>
          <td class="p-2.5">TOTALES CONSOLIDADOS (${_.length} Liquidaciones)</td>
          <td class="p-2.5 text-right font-mono font-black">${fmt(w)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(E)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(m)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(n)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(s)}</td>
          <td class="p-2.5 text-right font-mono font-black text-amber-900 bg-amber-100/50">${fmt(e)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(i)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(p)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(u)}</td>
          <td class="p-2.5 text-right font-mono font-black text-blue-900 bg-blue-100/50">${fmt(R)}</td>
          <td class="p-2.5 text-right font-mono font-black text-purple-950 bg-purple-100/60 text-sm">${fmt(I)}</td>
        </tr>
      `,document.getElementById("kpi-rpp-ibc").innerText=fmt(w),document.getElementById("kpi-rpp-prov").innerText=fmt(e),document.getElementById("kpi-rpp-ss").innerText=fmt(R),document.getElementById("kpi-rpp-total").innerText=fmt(I)}finally{T.disabled=!1,T.innerHTML='<i class="fas fa-calculator"></i> Consultar Provisiones'}};T==null||T.addEventListener("click",l),(f=document.getElementById("rpp-btn-excel"))==null||f.addEventListener("click",()=>{var w;const o=document.getElementById("tbl-payroll-provisions");if(!o)return;const _=(((w=d.selectedOptions[0])==null?void 0:w.text)||"Periodo").replace(/[^a-zA-Z0-9]/g,"_").slice(0,30);Ye(o.outerHTML,`Provisiones_Nomina_${_}_${todayStr()}`)}),(y=document.getElementById("rpp-btn-print"))==null||y.addEventListener("click",()=>window.print())}async function oa(){var o,L;const t=qt();if(!t)return;t.innerHTML='<div class="p-8 text-center text-slate-500 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Preparando filtros de novedades...</div>';const[r,c]=await Promise.all([pb.listAll("payroll_periods",{sort:"-date_from"}).catch(()=>[]),pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}).catch(()=>[])]),v=new Map;c.forEach(_=>v.set(_.id,_));const d=[{code:"ALL",label:"Todas las Novedades"},{code:"HED",label:"Hora Extra Diurna (25%)"},{code:"HEN",label:"Hora Extra Nocturna (75%)"},{code:"HRN",label:"Recargo Nocturno Ordinario (35%)"},{code:"HEDDF",label:"Extra Diurna Dominical/Festiva (100%)"},{code:"HENDF",label:"Extra Nocturna Dominical/Festiva (150%)"},{code:"HRDDF",label:"Recargo Dominical/Festivo Ordinario (75%)"},{code:"INCAPACIDAD_GENERAL",label:"Incapacidad Médica General"},{code:"INCAPACIDAD_LABORAL",label:"Incapacidad Accidente Laboral (ARL)"},{code:"LICENCIA_REMUNERADA",label:"Licencia Remunerada"},{code:"LICENCIA_NO_REMUNERADA",label:"Licencia No Remunerada / Suspensión"},{code:"VACACIONES",label:"Vacaciones Disfrutadas"},{code:"BONIFICACION",label:"Bonificación Salarial / No Salarial"},{code:"COMISION",label:"Comisiones de Ventas"},{code:"OTRO",label:"Otras Novedades y Ajustes"}];t.innerHTML=`
    <div class="space-y-4 text-xs font-sans">
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-end gap-3 shadow-xs">
        <div class="form-group mb-0 flex-1 min-w-[180px]">
          <label class="form-label font-bold text-slate-700 text-xs">Tipo de Novedad</label>
          <select id="rpn-type-sel" class="form-input text-xs bg-white text-slate-900 border-slate-300">
            ${d.map(_=>`<option value="${_.code}">${_.label}</option>`).join("")}
          </select>
        </div>
        <div class="form-group mb-0 flex-1 min-w-[180px]">
          <label class="form-label font-bold text-slate-700 text-xs">Período</label>
          <select id="rpn-period-sel" class="form-input text-xs bg-white text-slate-900 border-slate-300">
            <option value="ALL">Todos los Períodos</option>
            ${r.map(_=>`<option value="${_.id}">${window.esc(_.name)}</option>`).join("")}
          </select>
        </div>
        <button type="button" id="rpn-btn-query" class="btn btn-primary px-4 py-2 text-xs font-bold shadow-xs hover:shadow flex items-center gap-1.5">
          <i class="fas fa-search"></i> Consultar Novedades
        </button>
        <div class="flex items-center gap-2">
          <button type="button" id="rpn-btn-excel" class="btn btn-outline text-emerald-700 border-emerald-300 hover:bg-emerald-50 px-3 py-2 text-xs font-bold">
            <i class="fas fa-file-excel mr-1 text-emerald-600"></i> Excel
          </button>
          <button type="button" id="rpn-btn-print" class="btn btn-outline text-slate-700 border-slate-300 hover:bg-slate-100 px-3 py-2 text-xs font-bold">
            <i class="fas fa-print mr-1 text-slate-600"></i> Imprimir
          </button>
        </div>
      </div>

      <!-- Estado Inicial -->
      <div id="rpn-empty-state" class="p-12 text-center bg-white border border-dashed border-slate-200 rounded-2xl">
        <div class="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-3 text-lg">
          <i class="fas fa-business-time"></i>
        </div>
        <h4 class="font-bold text-slate-800 text-sm">Filtros de Novedades y Horas Extras</h4>
        <p class="text-xs text-slate-500 mt-1 max-w-md mx-auto">Seleccione el tipo de novedad o período y haga clic en <strong>"Consultar Novedades"</strong> para ver el desglose.</p>
      </div>

      <!-- Contenedor de Resultados -->
      <div id="rpn-results-wrap" class="hidden space-y-4">
        <!-- Resumen Novedades -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div class="bg-white border border-slate-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Novedades Registradas</div>
            <div class="text-xl font-extrabold text-slate-900 mt-0.5" id="kpi-rpn-count">0</div>
          </div>
          <div class="bg-indigo-50 border border-indigo-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-indigo-700 uppercase tracking-wider">Total Horas Extras / Rec.</div>
            <div class="text-xl font-extrabold text-indigo-950 mt-0.5" id="kpi-rpn-hours">0 h</div>
          </div>
          <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-amber-800 uppercase tracking-wider">Días Incapacidades / Lic.</div>
            <div class="text-xl font-extrabold text-amber-950 mt-0.5" id="kpi-rpn-days">0 d</div>
          </div>
          <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">Valor Total Liquidado</div>
            <div class="text-xl font-extrabold text-emerald-950 mt-0.5" id="kpi-rpn-val">$0</div>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div class="overflow-x-auto max-h-[560px]">
            <table class="w-full text-left text-xs data-table border-collapse" id="tbl-payroll-novelties">
              <thead class="bg-slate-800 text-white sticky top-0 z-10 text-[11px]">
                <tr>
                  <th class="p-2.5 font-bold">Fecha / Registro</th>
                  <th class="p-2.5 font-bold">Colaborador</th>
                  <th class="p-2.5 font-bold">Período</th>
                  <th class="p-2.5 font-bold">Tipo de Novedad</th>
                  <th class="p-2.5 text-center font-bold">Cant. (Hrs/Días)</th>
                  <th class="p-2.5 text-right font-black bg-emerald-950 text-emerald-200">Monto Total</th>
                  <th class="p-2.5 font-bold">Observaciones / Soporte</th>
                </tr>
              </thead>
              <tbody id="rpn-tbody" class="divide-y divide-slate-100"></tbody>
              <tfoot id="rpn-tfoot" class="bg-slate-100 font-bold border-t-2 border-slate-300 text-slate-900"></tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;const T=document.getElementById("rpn-type-sel"),N=document.getElementById("rpn-period-sel"),D=document.getElementById("rpn-btn-query"),F=document.getElementById("rpn-empty-state"),g=document.getElementById("rpn-results-wrap"),l=document.getElementById("rpn-tbody"),f=document.getElementById("rpn-tfoot"),y=async()=>{D.disabled=!0,D.innerHTML='<i class="fas fa-spinner fa-spin"></i> Consultando...',F.classList.add("hidden"),g.classList.remove("hidden"),l.innerHTML='<tr><td colspan="7" class="p-8 text-center text-slate-400 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando novedades en base de datos...</td></tr>',f.innerHTML="";try{const _=(T==null?void 0:T.value)||"ALL",w=(N==null?void 0:N.value)||"ALL",E=[];w!=="ALL"&&E.push(`period_id="${pb.escapeFilterValue(w)}"`),_!=="ALL"&&E.push(`type="${pb.escapeFilterValue(_)}"`);const m=E.join(" && "),n=await pb.listAll("payroll_novelties",{filter:m,expand:"period_id,employee_id",sort:"-created"}).catch(()=>[]);if(!n.length){l.innerHTML='<tr><td colspan="7" class="p-8 text-center text-slate-400">No se encontraron novedades registradas con estos filtros.</td></tr>',f.innerHTML="",document.getElementById("kpi-rpn-count").innerText="0",document.getElementById("kpi-rpn-hours").innerText="0 h",document.getElementById("kpi-rpn-days").innerText="0 d",document.getElementById("kpi-rpn-val").innerText="$0";return}let s=0,e=0,i=0;l.innerHTML=n.map(p=>{var A,S,U,P;const u=((A=p.expand)==null?void 0:A.employee_id)||v.get(p.employee_id)||{},R=(u.first_name||"").trim(),I=(u.last_name||"").trim(),b=R&&I?`${R} ${I}`:u.name||u.commercial_name||"Colaborador",G=((U=(S=p.expand)==null?void 0:S.period_id)==null?void 0:U.name)||"Período",B=Number(p.qty!==void 0?p.qty:p.quantity||0),x=Number(p.amount||0),k=p.type||p.novelty_type||"",H=((P=d.find(h=>h.code===k))==null?void 0:P.label)||k||"Novedad";return k.startsWith("H")||k.includes("EXTRA")||k.includes("RECARGO")?s+=B:(k.includes("INCAPACIDAD")||k.includes("LICENCIA")||k.includes("VACACIONES"))&&(e+=B),i+=x,`
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="p-2.5 font-mono text-slate-600">${(p.date_from||p.created||"—").slice(0,10)}</td>
            <td class="p-2.5 font-bold text-slate-900">${window.esc(b)}</td>
            <td class="p-2.5 text-slate-600 font-medium">${window.esc(G)}</td>
            <td class="p-2.5">
              <span class="inline-block px-2 py-0.5 rounded-md font-semibold text-[11px] bg-slate-100 text-slate-800 border border-slate-200">
                ${window.esc(H)}
              </span>
            </td>
            <td class="p-2.5 text-center font-bold font-mono text-slate-800">${B}</td>
            <td class="p-2.5 text-right font-mono font-bold text-emerald-800 bg-emerald-50/30">${fmt(x)}</td>
            <td class="p-2.5 text-slate-500 text-[11px] max-w-[200px] truncate" title="${window.esc(p.description||p.support_number||"")}">
              ${window.esc(p.description||p.support_number||"—")}
            </td>
          </tr>
        `}).join(""),f.innerHTML=`
        <tr>
          <td class="p-2.5" colspan="4">TOTALES (${n.length} Novedades Registradas)</td>
          <td class="p-2.5 text-center font-mono font-black">${s>0?`${s} h`:""} ${e>0?`${e} d`:""}</td>
          <td class="p-2.5 text-right font-mono font-black text-emerald-950 bg-emerald-100/40 text-sm">${fmt(i)}</td>
          <td class="p-2.5">—</td>
        </tr>
      `,document.getElementById("kpi-rpn-count").innerText=String(n.length),document.getElementById("kpi-rpn-hours").innerText=`${s} h`,document.getElementById("kpi-rpn-days").innerText=`${e} d`,document.getElementById("kpi-rpn-val").innerText=fmt(i)}finally{D.disabled=!1,D.innerHTML='<i class="fas fa-search"></i> Consultar Novedades'}};D==null||D.addEventListener("click",y),(o=document.getElementById("rpn-btn-excel"))==null||o.addEventListener("click",()=>{const _=document.getElementById("tbl-payroll-novelties");_&&Ye(_.outerHTML,`Historial_Novedades_Nomina_${todayStr()}`)}),(L=document.getElementById("rpn-btn-print"))==null||L.addEventListener("click",()=>window.print())}async function aa(){var l,f;const t=qt();if(!t)return;t.innerHTML='<div class="p-8 text-center text-slate-500 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Preparando filtros de nómina electrónica DIAN...</div>';const r=await pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}).catch(()=>[]),c=new Map;r.forEach(y=>c.set(y.id,y)),t.innerHTML=`
    <div class="space-y-4 text-xs font-sans">
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-end gap-3 shadow-xs">
        <div class="form-group mb-0 flex-1 min-w-[180px]">
          <label class="form-label font-bold text-slate-700 text-xs">Estado DIAN</label>
          <select id="rpd-status-sel" class="form-input text-xs bg-white text-slate-900 border-slate-300">
            <option value="ALL">Todos los Estados</option>
            <option value="APROBADO">Aprobados por DIAN</option>
            <option value="PENDIENTE">Pendientes de Firma / Envío</option>
            <option value="RECHAZADO">Rechazados por DIAN</option>
          </select>
        </div>
        <button type="button" id="rpd-btn-query" class="btn btn-primary px-4 py-2 text-xs font-bold shadow-xs hover:shadow flex items-center gap-1.5">
          <i class="fas fa-search"></i> Consultar Auditoría DIAN
        </button>
        <div class="flex items-center gap-2">
          <button type="button" id="rpd-btn-excel" class="btn btn-outline text-emerald-700 border-emerald-300 hover:bg-emerald-50 px-3 py-2 text-xs font-bold">
            <i class="fas fa-file-excel mr-1 text-emerald-600"></i> Excel
          </button>
          <button type="button" id="rpd-btn-print" class="btn btn-outline text-slate-700 border-slate-300 hover:bg-slate-100 px-3 py-2 text-xs font-bold">
            <i class="fas fa-print mr-1 text-slate-600"></i> Imprimir
          </button>
        </div>
      </div>

      <!-- Estado Inicial -->
      <div id="rpd-empty-state" class="p-12 text-center bg-white border border-dashed border-slate-200 rounded-2xl">
        <div class="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-3 text-lg">
          <i class="fas fa-stamp"></i>
        </div>
        <h4 class="font-bold text-slate-800 text-sm">Auditoría DIAN Nómina Electrónica</h4>
        <p class="text-xs text-slate-500 mt-1 max-w-md mx-auto">Haga clic en <strong>"Consultar Auditoría DIAN"</strong> para verificar CUNEs, fechas de respuesta y estados de validación ante la DIAN.</p>
      </div>

      <!-- Contenedor de Resultados -->
      <div id="rpd-results-wrap" class="hidden space-y-4">
        <!-- Resumen DIAN -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div class="bg-white border border-slate-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Volantes Tramitados</div>
            <div class="text-xl font-extrabold text-slate-900 mt-0.5" id="kpi-rpd-total">0</div>
          </div>
          <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">Aprobados DIAN</div>
            <div class="text-xl font-extrabold text-emerald-950 mt-0.5" id="kpi-rpd-ok">0</div>
          </div>
          <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-amber-800 uppercase tracking-wider">Pendientes / Rechazos</div>
            <div class="text-xl font-extrabold text-amber-950 mt-0.5" id="kpi-rpd-pend">0</div>
          </div>
          <div class="bg-indigo-50 border border-indigo-200 rounded-xl p-3 shadow-xs">
            <div class="text-[11px] font-bold text-indigo-700 uppercase tracking-wider">Monto Total Aprobado</div>
            <div class="text-xl font-extrabold text-indigo-950 mt-0.5" id="kpi-rpd-val">$0</div>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div class="overflow-x-auto max-h-[560px]">
            <table class="w-full text-left text-xs data-table border-collapse" id="tbl-payroll-dian-audit">
              <thead class="bg-slate-800 text-white sticky top-0 z-10 text-[11px]">
                <tr>
                  <th class="p-2.5 font-bold">Documento / Consecutivo</th>
                  <th class="p-2.5 font-bold">Colaborador / Identificación</th>
                  <th class="p-2.5 text-center font-bold">Año/Mes</th>
                  <th class="p-2.5 text-right font-bold">Devengos</th>
                  <th class="p-2.5 text-right font-bold">Deducciones</th>
                  <th class="p-2.5 text-right font-black bg-indigo-950 text-indigo-200">Neto Volante</th>
                  <th class="p-2.5 text-center font-bold">Estado DIAN</th>
                  <th class="p-2.5 font-bold">CUNE / Identificador Único</th>
                  <th class="p-2.5 font-bold">Fecha / Respuesta DIAN</th>
                </tr>
              </thead>
              <tbody id="rpd-tbody" class="divide-y divide-slate-100"></tbody>
              <tfoot id="rpd-tfoot" class="bg-slate-100 font-bold border-t-2 border-slate-300 text-slate-900"></tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;const v=document.getElementById("rpd-status-sel"),d=document.getElementById("rpd-btn-query"),T=document.getElementById("rpd-empty-state"),N=document.getElementById("rpd-results-wrap"),D=document.getElementById("rpd-tbody"),F=document.getElementById("rpd-tfoot"),g=async()=>{d.disabled=!0,d.innerHTML='<i class="fas fa-spinner fa-spin"></i> Consultando DIAN...',T.classList.add("hidden"),N.classList.remove("hidden"),D.innerHTML='<tr><td colspan="9" class="p-8 text-center text-slate-400 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando documentos DIAN en base de datos...</td></tr>',F.innerHTML="";try{const y=(v==null?void 0:v.value)||"ALL",o=y!=="ALL"?`estado_dian="${pb.escapeFilterValue(y)}"`:"",L=await pb.listAll("electronic_payrolls",{filter:o,expand:"employee_id,periodo_id",sort:"-created"}).catch(()=>[]);if(!L.length){D.innerHTML='<tr><td colspan="9" class="p-8 text-center text-slate-400">No hay registros de nómina electrónica DIAN con este estado.</td></tr>',F.innerHTML="",document.getElementById("kpi-rpd-total").innerText="0",document.getElementById("kpi-rpd-ok").innerText="0",document.getElementById("kpi-rpd-pend").innerText="0",document.getElementById("kpi-rpd-val").innerText="$0";return}let _=0,w=0,E=0,m=0,n=0,s=0;D.innerHTML=L.map(e=>{var k;const i=((k=e.expand)==null?void 0:k.employee_id)||c.get(e.employee_id)||{},p=(i.first_name||"").trim(),u=(i.last_name||"").trim(),R=p&&u?`${p} ${u}`:i.name||i.commercial_name||"Colaborador",I=i.doc_number||"—",b=`${e.prefijo||"NOM"}-${String(e.consecutivo||1).padStart(4,"0")}`,G=e.estado_dian==="APROBADO",B=e.estado_dian==="RECHAZADO";G?(w++,_+=Number(e.total_neto||0)):E++,m+=Number(e.total_devengos||0),n+=Number(e.total_deducciones||0),s+=Number(e.total_neto||0);const x=G?'<span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300"><i class="fas fa-check-circle mr-1"></i>APROBADO</span>':B?'<span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300"><i class="fas fa-times-circle mr-1"></i>RECHAZADO</span>':'<span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300"><i class="fas fa-clock mr-1"></i>PENDIENTE</span>';return`
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="p-2.5 font-mono font-bold text-slate-900">${window.esc(b)}</td>
            <td class="p-2.5">
              <div class="font-bold text-slate-900">${window.esc(R)}</div>
              <div class="text-[10px] text-slate-500 font-mono">${window.esc(I)}</div>
            </td>
            <td class="p-2.5 text-center font-mono font-semibold text-slate-700">${e.ano}-${String(e.mes).padStart(2,"0")}</td>
            <td class="p-2.5 text-right font-mono text-emerald-700">${fmt(e.total_devengos)}</td>
            <td class="p-2.5 text-right font-mono text-rose-700">${fmt(e.total_deducciones)}</td>
            <td class="p-2.5 text-right font-mono font-bold text-indigo-950 bg-indigo-50/40">${fmt(e.total_neto)}</td>
            <td class="p-2.5 text-center">${x}</td>
            <td class="p-2.5 font-mono text-[10px] text-slate-600 max-w-[180px] truncate" title="${window.esc(e.cufe||"")}">
              ${e.cufe?window.esc(e.cufe.slice(0,16)+"..."):'<span class="text-slate-400">Sin emitir</span>'}
            </td>
            <td class="p-2.5 text-slate-500 text-[10px]">
              <div>${(e.fecha_envio||e.created||"").slice(0,16)}</div>
              <div class="truncate max-w-[200px] text-slate-400" title="${window.esc(e.dian_response||"")}">${window.esc(e.dian_response||"En proceso")}</div>
            </td>
          </tr>
        `}).join(""),F.innerHTML=`
        <tr>
          <td class="p-2.5" colspan="3">TOTALES (${L.length} Volantes)</td>
          <td class="p-2.5 text-right font-mono text-emerald-800">${fmt(m)}</td>
          <td class="p-2.5 text-right font-mono text-rose-800">${fmt(n)}</td>
          <td class="p-2.5 text-right font-mono font-black text-indigo-950 bg-indigo-100/50 text-sm">${fmt(s)}</td>
          <td class="p-2.5 text-center" colspan="3">Aprobados: ${w} | Pendientes/Rechazados: ${E}</td>
        </tr>
      `,document.getElementById("kpi-rpd-total").innerText=String(L.length),document.getElementById("kpi-rpd-ok").innerText=String(w),document.getElementById("kpi-rpd-pend").innerText=String(E),document.getElementById("kpi-rpd-val").innerText=fmt(_)}finally{d.disabled=!1,d.innerHTML='<i class="fas fa-search"></i> Consultar Auditoría DIAN'}};d==null||d.addEventListener("click",g),(l=document.getElementById("rpd-btn-excel"))==null||l.addEventListener("click",()=>{const y=document.getElementById("tbl-payroll-dian-audit");y&&Ye(y.outerHTML,`Auditoria_Nomina_DIAN_${todayStr()}`)}),(f=document.getElementById("rpd-btn-print"))==null||f.addEventListener("click",()=>window.print())}window.renderPayrollSabanaReport=ta;window.renderPayrollProvisionsReport=ea;window.renderPayrollNoveltiesReport=oa;window.renderPayrollDianAuditReport=aa;
