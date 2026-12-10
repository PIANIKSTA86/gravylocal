let Be=null;const la=6e4,uo={fob:"Proveedor Exterior",freight:"Naviera / Flete Int.",insurance:"Seguro Internacional",customs:"Aduana / DIAN / SIA",arancel:"Aduana / Tributos",local_carrier:"Transporte Local",local_other:"Operador Portuario / Otros",bank_fees:"Comisión Bancaria / SWIFT"};function he(t){return typeof window.esc=="function"?window.esc(t??""):String(t??"").replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[r]||r)}function ne(t){return typeof window.fmt=="function"?window.fmt(t||0):"$ "+Math.round(t||0).toLocaleString("es-CO")}function mo(t,r=2){return typeof window.fmtN=="function"?window.fmtN(t||0,r):Number(t||0).toLocaleString("es-CO",{minimumFractionDigits:r,maximumFractionDigits:r})}async function ze(t=!1){if(!t&&Be&&Date.now()-Be.fetchedAt<la)return Be;const r=window.pb,[d,C,m,D]=await Promise.all([r.listAll("imports",{expand:"supplier_id",sort:"-date_created"}),r.listAll("tx_lines",{filter:'import_id != ""',expand:"tx_id,tx_id.tx_type_id,third_party_id,tx_id.third_party_id,account_id",ignoreBranch:!0,ignoreCostCenter:!0}).catch(()=>[]),r.listAll("transactions",{filter:'import_id != "" && status != "cancelled" && status != "voided"',expand:"tx_type_id,third_party_id",ignoreBranch:!0}).catch(()=>[]),r.listAll("import_invoices",{expand:"supplier_id"}).catch(()=>[])]);return Be={fetchedAt:Date.now(),imports:d||[],txLines:C||[],transactions:m||[],invoices:D||[]},Be}function ia(t,r){const d=(c,p)=>{const n=r.filter(a=>a.import_concept===c&&a.import_concept!=="capitalization"&&a.import_concept!=="payment");if(n.length>0){const a=n.reduce((e,l)=>e+(Number(l.debit||0)-Number(l.credit||0)),0);if(a>0)return a}if(t.stage_expenses){let a=t.stage_expenses;if(typeof a=="string")try{a=JSON.parse(a)}catch{a={}}const l=(Array.isArray(a==null?void 0:a[c])?a[c]:a!=null&&a[c]?[a[c]]:[]).reduce((b,f)=>b+Number(f.amount||f.cost||0)*Number(f.trm||1),0);if(l>0)return l}return p},C=Number(t.exchange_rate)||1,m=d("fob",(Number(t.fob_total)||0)*C),D=d("freight",(Number(t.freight_cost)||0)*(Number(t.freight_exchange_rate)||C)),S=d("insurance",(Number(t.insurance_cost)||0)*(Number(t.insurance_exchange_rate)||C)),E=d("customs",Number(t.gastos_nacionalizacion)||0),I=d("arancel",Number(t.arancel_total)||0),v=d("local_carrier",(Number(t.transporte_nacional)||0)*(Number(t.local_carrier_trm)||1)),i=d("local_other",(Number(t.otros_gastos)||0)*(Number(t.local_other_trm)||1)),g=d("bank_fees",(Number(t.bank_fees_cost)||0)*(Number(t.bank_fees_trm)||1)),_=D+S,o=E+I,k=v+i+g,u=m+_+o+k,h=Number(t.total)>0?Number(t.total):u;return{fobCop:m,cifExpensesCop:_,aduanaCop:o,localCop:k,bankFeesCop:g,landedCop:h}}function go(){return document.getElementById("report-view-modal")||document.getElementById("report-view")}function ho(){const t=new Date,r=t.getFullYear(),d=t.toISOString().slice(0,10);return{from:`${r}-01-01`,to:d}}function yo(t,r,d,C){var D;const m=window.open("","_blank","width=1100,height=800");if(!m){(D=window.showToast)==null||D.call(window,"Habilita las ventanas emergentes para exportar a PDF.","warning");return}m.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>${he(t)}</title>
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
          <h1>${he(t)}</h1>
          <p>${he(r)}</p>
        </div>
        <div style="text-align:right;color:#64748B;font-size:10px;">Generado: ${new Date().toLocaleString("es-CO")}</div>
      </div>
      <div class="kpis">${d}</div>
      ${C}
      <div class="no-print"><button class="btn-print" onclick="window.print()">Imprimir / Guardar PDF</button></div>
    </body>
    </html>
  `),m.document.close()}async function vo(){var I,v,i;const t=go();if(!t)return;const{from:r,to:d}=ho();t.innerHTML='<div class="p-8 text-center text-slate-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando consolidado de importaciones...</div>';let C;try{C=await ze(!1)}catch(g){t.innerHTML=`<div class="p-6 text-center text-rose-600">Error cargando datos: ${he(g.message)}</div>`;return}const m=new Map;C.txLines.forEach(g=>{g.import_id&&(m.has(g.import_id)||m.set(g.import_id,[]),m.get(g.import_id).push(g))});const D=C.imports.map(g=>{var c,p;const _=ia(g,m.get(g.id)||[]),o=Number(g.exchange_rate)||0,k=Number(g.dian_trm)||0,u=o>0&&k>0?(k-o)/o*100:0,h=_.fobCop>0?_.landedCop/_.fobCop:0;return{...g,..._,dianTrm:k,trmDevPct:u,factorNac:h,supplierName:((p=(c=g.expand)==null?void 0:c.supplier_id)==null?void 0:p.name)||(g.is_consolidated?"Consolidada (Multi-Prov.)":"—")}});t.innerHTML=`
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
          <input type="date" id="imp-r11-to" class="form-input text-xs py-1 h-8" value="${d}">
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
  `;let S=[];const E=()=>{var N,y,U,H,T;const g=((N=document.getElementById("imp-r11-date-field"))==null?void 0:N.value)||"date_created",_=((y=document.getElementById("imp-r11-from"))==null?void 0:y.value)||"",o=((U=document.getElementById("imp-r11-to"))==null?void 0:U.value)||"",k=((H=document.getElementById("imp-r11-status"))==null?void 0:H.value)||"ACTIVOS",u=(((T=document.getElementById("imp-r11-q"))==null?void 0:T.value)||"").toLowerCase().trim();S=D.filter(P=>{if(k==="ACTIVOS"&&P.status==="anulado"||k!=="ACTIVOS"&&k!=="ALL"&&P.status!==k)return!1;const z=String(P[g]||"").slice(0,10);return!(_&&(!z||z<_)||o&&(!z||z>o)||u&&!`${P.number||""} ${P.supplierName||""} ${P.bl_awb||""}`.toLowerCase().includes(u))});const h=S.reduce((P,z)=>P+z.fobCop,0),c=S.reduce((P,z)=>P+z.cifExpensesCop,0),p=S.reduce((P,z)=>P+z.aduanaCop,0),n=S.reduce((P,z)=>P+z.localCop,0),a=S.reduce((P,z)=>P+z.landedCop,0),e=S.reduce((P,z)=>P+(Number(z.containers_total)||0),0),l=h>0?a/h:0,b=document.getElementById("imp-r11-kpis");b&&(b.innerHTML=`
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Expedientes / Contenedores</div>
          <div class="text-xl font-extrabold text-purple-950 font-mono mt-1">${S.length} <span class="text-xs font-semibold text-slate-500">(${e} cont.)</span></div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total FOB (COP)</div>
          <div class="text-xl font-extrabold text-slate-900 font-mono mt-1">${ne(h)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total Landed Cost (COP)</div>
          <div class="text-xl font-extrabold text-blue-900 font-mono mt-1">${ne(a)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Factor Nacionalización Prom.</div>
          <div class="text-xl font-extrabold text-emerald-700 font-mono mt-1">${l.toFixed(2)}× <span class="text-[11px] font-semibold text-slate-500">(+${h>0?((a-h)/h*100).toFixed(1):"0.0"}%)</span></div>
        </div>
      `);const f=document.getElementById("imp-r11-tbody");f&&(f.innerHTML=S.length?S.map(P=>`
        <tr>
          <td class="font-mono font-bold text-indigo-700">${he(P.number)}</td>
          <td class="font-mono">${he((P.date_created||"").slice(0,10)||"—")}</td>
          <td class="font-mono">${he((P.dian_levante_date||"").slice(0,10)||"—")}</td>
          <td class="font-medium">${he(P.supplierName)}</td>
          <td><span class="badge badge-gray text-[10px]">${he(P.status)}</span></td>
          <td class="text-right font-mono">${mo(P.exchange_rate||0,2)}</td>
          <td class="text-right font-mono">${P.dianTrm>0?mo(P.dianTrm,2):"—"}</td>
          <td class="text-right font-mono ${P.trmDevPct>1?"text-rose-600 font-bold":P.trmDevPct<-1?"text-emerald-700 font-bold":"text-slate-500"}">
            ${P.dianTrm>0?`${P.trmDevPct>=0?"+":""}${P.trmDevPct.toFixed(2)}%`:"—"}
          </td>
          <td class="text-right font-mono">${ne(P.fobCop)}</td>
          <td class="text-right font-mono">${ne(P.cifExpensesCop)}</td>
          <td class="text-right font-mono">${ne(P.aduanaCop)}</td>
          <td class="text-right font-mono">${ne(P.localCop)}</td>
          <td class="text-right font-mono font-bold text-blue-900">${ne(P.landedCop)}</td>
          <td class="text-right font-mono font-bold">${P.factorNac>0?P.factorNac.toFixed(2)+"×":"—"}</td>
        </tr>
      `).join(""):'<tr><td colspan="14" class="text-center py-8 text-slate-400">No hay importaciones en el rango seleccionado.</td></tr>');const R=document.getElementById("imp-r11-tfoot");R&&(R.innerHTML=S.length?`
        <tr>
          <td colspan="8" class="text-right uppercase text-[11px]">Totales Consolidados (${S.length}):</td>
          <td class="text-right font-mono">${ne(h)}</td>
          <td class="text-right font-mono">${ne(c)}</td>
          <td class="text-right font-mono">${ne(p)}</td>
          <td class="text-right font-mono">${ne(n)}</td>
          <td class="text-right font-mono text-blue-950">${ne(a)}</td>
          <td class="text-right font-mono">${l.toFixed(2)}×</td>
        </tr>
      `:"")};["imp-r11-date-field","imp-r11-from","imp-r11-to","imp-r11-status","imp-r11-q"].forEach(g=>{const _=document.getElementById(g);_==null||_.addEventListener(g==="imp-r11-q"?"input":"change",E)}),(I=document.getElementById("imp-r11-refresh"))==null||I.addEventListener("click",async()=>{await ze(!0),vo()}),(v=document.getElementById("imp-r11-excel"))==null||v.addEventListener("click",()=>{var k;const g=window.XLSX;if(!g){(k=window.showToast)==null||k.call(window,"Librería XLSX no disponible.","error");return}const _=S.map(u=>({Numero:u.number,Fecha_Creacion:(u.date_created||"").slice(0,10),Fecha_Levante:(u.dian_levante_date||"").slice(0,10),Proveedor:u.supplierName,Estado:u.status,Divisa:u.currency,TRM_Base:u.exchange_rate||0,TRM_DIAN:u.dianTrm||0,Desviacion_TRM_Pct:Number(u.trmDevPct.toFixed(2)),FOB_COP:Math.round(u.fobCop),Flete_Seguro_COP:Math.round(u.cifExpensesCop),Aduana_Arancel_COP:Math.round(u.aduanaCop),Gastos_Locales_COP:Math.round(u.localCop),Landed_Total_COP:Math.round(u.landedCop),Factor_Nacionalizacion:Number(u.factorNac.toFixed(3)),Contenedores:u.containers_total||0})),o=g.utils.book_new();g.utils.book_append_sheet(o,g.utils.json_to_sheet(_),"Consolidado_Landed"),g.writeFile(o,`Consolidado_Importaciones_${new Date().toISOString().slice(0,10)}.xlsx`)}),(i=document.getElementById("imp-r11-pdf"))==null||i.addEventListener("click",()=>{var u,h,c,p;const g=((u=document.getElementById("imp-r11-kpis"))==null?void 0:u.innerHTML.replace(/imp-kpi-card/g,"kpi"))||"",_=((h=document.getElementById("imp-r11-table"))==null?void 0:h.outerHTML)||"",o=((c=document.getElementById("imp-r11-from"))==null?void 0:c.value)||"",k=((p=document.getElementById("imp-r11-to"))==null?void 0:p.value)||"";yo("Consolidado de Costo Landed y Desviación TRM",`Periodo: ${o||"Inicio"} a ${k||"Hoy"}`,g,_)}),E()}async function $o(){var S,E,I;const t=go();if(!t)return;const{from:r,to:d}=ho();t.innerHTML='<div class="p-8 text-center text-slate-400"><i class="fas fa-spinner fa-spin mr-2"></i>Consolidando cartera y pagos por tercero...</div>';let C;try{C=await ze(!1)}catch(v){t.innerHTML=`<div class="p-6 text-center text-rose-600">Error cargando datos: ${he(v.message)}</div>`;return}t.innerHTML=`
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
          <input type="date" id="imp-r12-to" class="form-input text-xs py-1 h-8" value="${d}">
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
  `;let m=[];const D=()=>{var y,U,H,T,P,z;const v=((y=document.getElementById("imp-r12-date-field"))==null?void 0:y.value)||"date_created",i=((U=document.getElementById("imp-r12-from"))==null?void 0:U.value)||"",g=((H=document.getElementById("imp-r12-to"))==null?void 0:H.value)||"",_=((T=document.getElementById("imp-r12-status"))==null?void 0:T.value)||"ACTIVOS",o=(((P=document.getElementById("imp-r12-q"))==null?void 0:P.value)||"").toLowerCase().trim(),k=!!((z=document.getElementById("imp-r12-only-due"))!=null&&z.checked),u=new Set,h=new Map;C.imports.forEach(A=>{if(_==="ACTIVOS"&&A.status==="anulado"||_!=="ACTIVOS"&&_!=="ALL"&&A.status!==_)return;const F=String(A[v]||"").slice(0,10);i&&(!F||F<i)||g&&(!F||F>g)||(u.add(A.id),h.set(A.id,A.number||A.id))});const c=new Map,p=(A,F)=>{const G=(A==null?void 0:A.id)||"",L=String((A==null?void 0:A.doc_number)||(A==null?void 0:A.nit)||"").trim(),w=L?L.split("-")[0].replace(/[^0-9A-Za-z]/g,""):"",V=String((A==null?void 0:A.name)||F||"Tercero").trim(),M=G||(w?`nit_${w}`:`name_${V.toUpperCase()}`);return c.has(M)||c.set(M,{key:M,name:V,doc:L||"—",roles:new Set,imports:new Set,nextDue:"",caused:0,paid:0}),c.get(M)};C.invoices.forEach(A=>{var w;if(!u.has(A.import_id))return;const F=(w=A.expand)==null?void 0:w.supplier_id,G=p(F,"Proveedor Exterior");G.roles.add("Proveedor Exterior"),G.imports.add(h.get(A.import_id)||A.import_id);const L=String(A.payment_due_date||"").slice(0,10);L&&(!G.nextDue||L<G.nextDue)&&(G.nextDue=L)});const n=new Set;C.txLines.forEach(A=>{var L,w,V,M;if(!u.has(A.import_id)||A.import_concept==="capitalization")return;const F=((L=A.expand)==null?void 0:L.third_party_id)||((M=(V=(w=A.expand)==null?void 0:w.tx_id)==null?void 0:V.expand)==null?void 0:M.third_party_id),G=p(F,"Tercero");if(G.imports.add(h.get(A.import_id)||A.import_id),A.import_concept==="payment")A.tx_id&&n.add(A.tx_id),G.paid+=Math.max(Number(A.debit||0),Number(A.credit||0));else{const B=Number(A.debit||0)-Number(A.credit||0);G.caused+=B,uo[A.import_concept]&&G.roles.add(uo[A.import_concept])}}),C.transactions.forEach(A=>{var w,V,M;if(!u.has(A.import_id)||n.has(A.id))return;const F=((V=(w=A.expand)==null?void 0:w.tx_type_id)==null?void 0:V.code)||"";if(F!=="CE"&&F!=="NA")return;const G=Number(A.total||0);if(G<=0)return;const L=p((M=A.expand)==null?void 0:M.third_party_id,"Beneficiario Pago");L.imports.add(h.get(A.import_id)||A.import_id),L.paid+=G}),m=Array.from(c.values()).map(A=>{const F=Math.max(0,A.caused-A.paid),G=A.caused>0?Math.min(100,Math.round(A.paid/A.caused*100)):A.paid>0?100:0;return{...A,rolesText:Array.from(A.roles).join(", ")||"Gasto / Pago",importsCount:A.imports.size,balance:F,pct:G}}).filter(A=>A.caused!==0||A.paid!==0).filter(A=>!k||A.balance>0).filter(A=>!o||`${A.name} ${A.doc} ${A.rolesText}`.toLowerCase().includes(o)).sort((A,F)=>F.balance-A.balance||F.caused-A.caused);const a=m.reduce((A,F)=>A+F.caused,0),e=m.reduce((A,F)=>A+F.paid,0),l=m.reduce((A,F)=>A+F.balance,0),b=a>0?Math.min(100,Math.round(e/a*100)):0,f=document.getElementById("imp-r12-kpis");f&&(f.innerHTML=`
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total Causado (COP)</div>
          <div class="text-xl font-extrabold text-slate-900 font-mono mt-1">${ne(a)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Total Pagado (COP)</div>
          <div class="text-xl font-extrabold text-emerald-700 font-mono mt-1">${ne(e)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Saldo Pendiente (COP)</div>
          <div class="text-xl font-extrabold ${l>0?"text-amber-700":"text-emerald-700"} font-mono mt-1">${ne(l)}</div>
        </div>
        <div class="imp-kpi-card">
          <div class="text-[10px] font-bold uppercase text-purple-900/75">Ejecución de Pagos</div>
          <div class="text-xl font-extrabold text-indigo-700 font-mono mt-1">${b}% <span class="text-xs font-semibold text-slate-500">(${m.length} terceros)</span></div>
        </div>
      `);const R=document.getElementById("imp-r12-tbody");R&&(R.innerHTML=m.length?m.map(A=>`
        <tr>
          <td class="font-bold text-slate-800">${he(A.name)}</td>
          <td class="font-mono text-slate-500">${he(A.doc)}</td>
          <td class="text-[11px] text-slate-600">${he(A.rolesText)}</td>
          <td class="text-center font-mono font-bold">${A.importsCount}</td>
          <td class="font-mono ${A.nextDue?"text-amber-700 font-bold":"text-slate-400"}">${he(A.nextDue||"—")}</td>
          <td class="text-right font-mono">${ne(A.caused)}</td>
          <td class="text-right font-mono text-emerald-700 font-semibold">${ne(A.paid)}</td>
          <td class="text-right font-mono font-bold ${A.balance>0?"text-amber-700":"text-slate-400"}">${ne(A.balance)}</td>
          <td class="text-right font-mono font-bold">${A.pct}%</td>
        </tr>
      `).join(""):'<tr><td colspan="9" class="text-center py-8 text-slate-400">Sin movimientos de terceros en el rango seleccionado.</td></tr>');const N=document.getElementById("imp-r12-tfoot");N&&(N.innerHTML=m.length?`
        <tr>
          <td colspan="5" class="text-right uppercase text-[11px]">Totales Consolidados (${m.length} terceros):</td>
          <td class="text-right font-mono">${ne(a)}</td>
          <td class="text-right font-mono text-emerald-700">${ne(e)}</td>
          <td class="text-right font-mono text-amber-800">${ne(l)}</td>
          <td class="text-right font-mono">${b}%</td>
        </tr>
      `:"")};["imp-r12-date-field","imp-r12-from","imp-r12-to","imp-r12-status","imp-r12-q","imp-r12-only-due"].forEach(v=>{const i=document.getElementById(v);i==null||i.addEventListener(v==="imp-r12-q"?"input":"change",D)}),(S=document.getElementById("imp-r12-refresh"))==null||S.addEventListener("click",async()=>{await ze(!0),$o()}),(E=document.getElementById("imp-r12-excel"))==null||E.addEventListener("click",()=>{var _;const v=window.XLSX;if(!v){(_=window.showToast)==null||_.call(window,"Librería XLSX no disponible.","error");return}const i=m.map(o=>({Tercero:o.name,NIT_Doc:o.doc,Roles:o.rolesText,Expedientes:o.importsCount,Proximo_Vencimiento:o.nextDue||"",Total_Causado_COP:Math.round(o.caused),Total_Pagado_COP:Math.round(o.paid),Saldo_Pendiente_COP:Math.round(o.balance),Porcentaje_Pago:o.pct})),g=v.utils.book_new();v.utils.book_append_sheet(g,v.utils.json_to_sheet(i),"Cartera_Terceros_Imp"),v.writeFile(g,`Cartera_Importaciones_Terceros_${new Date().toISOString().slice(0,10)}.xlsx`)}),(I=document.getElementById("imp-r12-pdf"))==null||I.addEventListener("click",()=>{var o,k,u,h;const v=((o=document.getElementById("imp-r12-kpis"))==null?void 0:o.innerHTML.replace(/imp-kpi-card/g,"kpi"))||"",i=((k=document.getElementById("imp-r12-table"))==null?void 0:k.outerHTML)||"",g=((u=document.getElementById("imp-r12-from"))==null?void 0:u.value)||"",_=((h=document.getElementById("imp-r12-to"))==null?void 0:h.value)||"";yo("Estado de Cartera y Pagos por Tercero (Importaciones)",`Periodo: ${g||"Inicio"} a ${_||"Hoy"}`,v,i)}),D()}let $t={accounts:null,saldos:null,transactions:null,txLines:null,thirdParties:null,bookType:localStorage.getItem("report_book_type")||"niif",portfolioCache:{}};function $e(){const t=localStorage.getItem("active_branch_id")||"TODAS",r=localStorage.getItem("active_cost_center_id")||"TODOS",d=$t.bookType||localStorage.getItem("report_book_type")||"niif";let C="";return t!=="TODAS"&&t!=="ALL"&&(C+=`&branch_id=${encodeURIComponent(t)}`),r!=="TODOS"&&r!=="ALL"&&(C+=`&cost_center_id=${encodeURIComponent(r)}`),C+=`&book_type=${encodeURIComponent(d)}`,C}function ca(t,r,d,C){if(!t||!r||!d)return;const m=S=>{var E;(E=t.parentElement)!=null&&E.contains(S.target)||(d.style.display="none")};document.addEventListener("click",m);const D=(S="")=>{const E=S.toLowerCase().split(/\s+/).filter(Boolean),I=C.filter(v=>{const i=`${v.code||""} ${v.name||""}`.toLowerCase();return E.every(g=>i.includes(g))}).slice(0,30);if(!I.length){d.innerHTML='<div class="px-3 py-2 text-xs text-gray-400">Sin resultados</div>';return}d.innerHTML=I.map(v=>`
      <button type="button" data-account-id="${window.esc(v.id)}" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer;border-bottom:1px solid #F1F5F9">
        <div style="font-weight:600">${window.esc(v.code||"")}</div>
        <div style="font-size:12px;color:#6B7280">${window.esc(v.name||"")}</div>
      </button>
    `).join("")};t.onfocus=()=>{D(t.value),d.style.display="block",t.select()},t.oninput=()=>{r.value="",D(t.value),d.style.display="block"},t.onblur=()=>setTimeout(()=>{d.style.display="none"},150),d.onmousedown=S=>S.preventDefault(),d.onclick=S=>{const E=S.target.closest("[data-account-id]");if(!E)return;const I=E.getAttribute("data-account-id")||"";r.value=I;const v=C.find(i=>i.id===I);t.value=v?`${v.code} - ${v.name}`:"",d.style.display="none"},window.initKeyboardAutocomplete({input:t,results:d,itemSelector:"[data-account-id]"})}function Ve(t,r,d,C){if(!t||!r||!d)return;const m=S=>{var E;(E=t.parentElement)!=null&&E.contains(S.target)||(d.style.display="none")};document.addEventListener("click",m);const D=(S="")=>{const E=S.toLowerCase().split(/\s+/).filter(Boolean),I=C.filter(v=>{const i=`${v.doc_number||""} ${v.name||""}`.toLowerCase();return E.every(g=>i.includes(g))}).slice(0,30);if(!I.length){d.innerHTML='<div class="px-3 py-2 text-xs text-gray-400">Sin resultados</div>';return}d.innerHTML=I.map(v=>`
      <button type="button" data-third-id="${window.esc(v.id)}" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer;border-bottom:1px solid #F1F5F9">
        <div style="font-weight:600">${window.esc(v.doc_number||"SIN DOC")}</div>
        <div style="font-size:12px;color:#6B7280">${window.esc(v.name||"")}</div>
      </button>
    `).join("")};t.onfocus=()=>{D(t.value),d.style.display="block",t.select()},t.oninput=()=>{r.value="",D(t.value),d.style.display="block"},t.onblur=()=>setTimeout(()=>{d.style.display="none"},150),d.onmousedown=S=>S.preventDefault(),d.onclick=S=>{const E=S.target.closest("[data-third-id]");if(!E)return;const I=E.getAttribute("data-third-id")||"";r.value=I;const v=C.find(i=>i.id===I);t.value=v?`${v.doc_number||""} - ${v.name}`:"",d.style.display="none"},window.initKeyboardAutocomplete({input:t,results:d,itemSelector:"[data-third-id]"})}async function da(t){const r=pb.baseUrl||"",d=Date.now(),C=d-($t.cachedAt||0)>6e4;($t.cachedBaseUrl!==r||C)&&($t.accounts=null,$t.saldos=null,$t.transactions=null,$t.txLines=null,$t.thirdParties=null,$t.portfolioCache={},$t.cachedBaseUrl=r,$t.cachedAt=d),t.innerHTML=`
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
          <option value="niif" ${$t.bookType==="niif"?"selected":""}>📘 Libro NIIF (Financiero)</option>
          <option value="local" ${$t.bookType==="local"?"selected":""}>📙 Libro Local (Fiscal)</option>
          <option value="all" ${$t.bookType==="all"?"selected":""}>📚 Multilibro (Todos)</option>
        </select>
      </div>
    </div>

    <!-- Categoría 1: Financieros & Contables -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-calculator"></i> Financieros y Contables
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-financial">
        ${Mt("trial","Balance de Prueba","Saldos débitos y créditos por cuenta.")}
        ${Mt("income","Estado de Resultados","Ingresos, gastos y utilidad neta.")}
        ${Mt("position","Estado de Situación Financiera","Activos, pasivos y patrimonio (Balance General).")}
        ${Mt("journal","Libro Diario","Detalle cronológico de movimientos contables.")}
        ${Mt("aux","Libro Auxiliar","Movimientos por Cuenta y Tercero o Tercero y Cuenta.")}
        ${Mt("cash-flow","Flujo de Caja","Detalle de ingresos y egresos de efectivo (Método Directo).")}
        ${Mt("financial-analysis","Análisis Financiero","Análisis integrado de cartera, flujo de caja y ejecución presupuestal con gráficos SVG.")}
        ${Mt("financial-notes","Notas a los Estados Financieros","Redacte y gestione las revelaciones vinculadas a cada número de nota del ESF y ER.")}
        ${Mt("cost-centers","Balance por Centro de Costo","Saldos débitos, créditos y saldo neto agrupados por centro de costo.")}
      </div>
    </div>

    <!-- Categoría 2: Ventas y Cartera -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-chart-line"></i> Ventas y Cartera
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-sales">
        ${Mt("ventas-emision","Reporte de Ventas por Emisión","Consulta ventas detalladas agrupadas por POS, Factura Estándar o Pedidos.")}
        ${Mt("ventas-vendedor","Reporte de Ventas por Vendedor","Detalle y acumulados de ventas agrupados por vendedor o asesor comercial.")}
        ${Mt("ventas-productos","Reporte de Ventas por Producto (Acumulado)","Consulta los productos vendidos acumulados en un rango de fechas por caja y tipo de emisión.")}
        ${Mt("ventas-calor","Horarios de Calor de Ventas","Visualiza el volumen y valor de ventas agrupado por hora del día y día de la semana para identificar horas pico.")}
        ${Mt("ar-bal","Saldos Cuentas por Cobrar","Pendientes por tercero y cuenta de cartera.")}
        ${Mt("ap-bal","Saldos Cuentas por Pagar","Pendientes por tercero y cuenta por pagar.")}
        ${Mt("aging","Cartera por Edades","Tramos 0-30-60-90+ para clientes o proveedores.")}
        ${Mt("historial-pagos","Historial de Pagos de Cartera","Detalle cronológico de abonos y pagos recibidos de un cliente en un rango de fechas.")}
        ${Mt("estado-cuenta-tercero","Estado de Cuenta por Tercero","Consulta detallada de saldos iniciales, movimientos del período y saldo acumulado por tercero y lapso de tiempo.")}
      </div>
    </div>

    <!-- Categoría 3: Impuestos y Certificaciones -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-file-invoice-dollar"></i> Impuestos y Certificaciones
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-taxes">
        ${Mt("iva","Reporte de IVA","Consulta IVA generado vs descontable con cuentas configurables.")}
        ${Mt("retenciones","Reporte de Retenciones","Consulta retenciones practicadas y a favor por cuenta.")}
        ${Mt("ret-cert","Certificados de Retención","Generar certificados de retención (ReteFuente, ReteIVA, ReteICA) para proveedores.")}
        ${Mt("paz-salvo","Certificado de Paz y Salvo","Generar certificado de paz y salvo de cartera para clientes.")}
      </div>
    </div>

    <!-- Categoría 4: Auditoría y Gestión -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-shield-alt"></i> Auditoría y Gestión
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-audit">
        ${Mt("consecutive-audit","Auditoría de Consecutivos","Verifica la secuencia de numeración de comprobantes en un período: detecta faltantes y descuadres.")}
        ${Mt("budget-execution","Ejecución Presupuestal Detallada","Seguimiento mensual detallado y transacciones de la ejecución presupuestal.")}
      </div>
    </div>

    <!-- Categoría 5: Inventarios y Almacén -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-boxes-stacked"></i> Inventarios y Almacén
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-inventory">
        ${Mt("inv-general","Reporte General de Inventarios y Ficha Maestra","Consolidado valorizado con costos CPP/último, desglose por bodega, condiciones especiales y exportación integral.")}
        ${Mt("inv-comparativo","Comparativo de Existencias","Matriz de existencias cruzadas por producto entre todas las bodegas creadas.")}
        ${Mt("inv-conteo","Listado para Conteo Físico","Planilla de auditoría para toma física de inventario en campo (modalidad ciega o con saldo).")}
        ${Mt("inv-precios","Lista de Precios Vigentes","Consulta y exportación de precios de venta (Precio base, Lista 2 y Lista 3).")}
        ${Mt("inv-alertas","Alertas de Stock Mínimo y Máximo","Control de puntos de reorden, reposición requerida y sobreabastecimiento.")}
        ${Mt("inv-rotacion","Análisis de Rotación de Inventarios","Indicadores de rotación y días promedio de permanencia por referencia.")}
      </div>
    </div>

    <!-- Categoría 6: Nómina y Talento Humano -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-users-line"></i> Nómina y Talento Humano
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4" id="report-cards-payroll">
        ${Mt("nom-sabana","Sábana de Nómina","Detalle periódico y acumulado de devengados, deducciones y neto a pagar por colaborador.")}
        ${Mt("nom-provisiones","Provisiones y Aportes Patronales","Cálculo de prestaciones sociales (Cesantías, Primas, Vacaciones) y aportes de seguridad social/parafiscales.")}
        ${Mt("nom-novedades","Historial de Novedades y Horas Extras","Registro detallado de horas extras, recargos nocturnos, incapacidades y licencias tramitadas.")}
        ${Mt("nom-dian","Auditoría Nómina Electrónica DIAN","Consolidado de volantes emitidos, consecutivos, estados DIAN, CUNEs y respuestas de validación.")}
      </div>
    </div>

    <!-- Categoría 7: Importaciones y Comercio Exterior -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold mb-3 flex items-center gap-2" style="color:#7C3AED; border-bottom: 2px solid #E5E7EB; padding-bottom: 6px;">
        <i class="fas fa-ship"></i> Importaciones y Comercio Exterior
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="report-cards-imports">
        ${Mt("imp-landed-consolidado","Consolidado Anual / Rango de Costo Landed y TRM","Evaluación de costos FOB, fletes, aduana, gastos locales, factor de nacionalización y desviación TRM.")}
        ${Mt("imp-cartera-terceros","Cartera y Ejecución de Pagos por Tercero (Imp.)","Seguimiento de obligaciones causadas, pagos realizados, vencimientos y saldos por proveedor y agente.")}
      </div>
    </div>`;const m={"nom-sabana":()=>Bt("Sábana de Nómina (Devengados y Deducciones)",()=>Qo()),"nom-provisiones":()=>Bt("Consolidado de Provisiones y Aportes Patronales",()=>Zo()),"nom-novedades":()=>Bt("Historial de Novedades y Horas Extras",()=>ta()),"nom-dian":()=>Bt("Auditoría de Nómina Electrónica ante la DIAN",()=>ea()),trial:()=>Bt("Balance de Prueba",()=>wo()),income:()=>Bt("Estado de Resultados",()=>Eo()),position:()=>Bt("Estado de Situación Financiera",()=>So()),"cost-centers":()=>Bt("Balance por Centro de Costo",()=>Jo()),journal:()=>Bt("Libro Diario",()=>To()),aux:()=>Bt("Libro Auxiliar",()=>No()),"ar-bal":()=>Bt("Saldos Cuentas por Cobrar",()=>Ze("cxc")),"ap-bal":()=>Bt("Saldos Cuentas por Pagar",()=>Ze("cxp")),aging:()=>Bt("Cartera por Edades",()=>_o()),"ret-cert":()=>Bt("Certificados de Retención",()=>oo()),"paz-salvo":()=>Bt("Certificado de Paz y Salvo de Cartera",()=>ao()),"historial-pagos":()=>Bt("Historial de Pagos de Cartera de un Cliente",()=>Do()),iva:()=>Bt("Reporte de IVA",()=>Fo()),retenciones:()=>Bt("Reporte de Retenciones",()=>Lo()),"cash-flow":()=>Bt("Reporte de Flujo de Caja",()=>Vo()),"financial-analysis":()=>Bt("Análisis Financiero Integrado",()=>zo()),"ventas-emision":()=>Bt("Reporte de Ventas por Tipo de Emisión",()=>Mo()),"ventas-vendedor":()=>Bt("Reporte de Ventas por Vendedor",()=>Xo()),"ventas-productos":()=>Bt("Reporte de Ventas por Producto (Acumulado)",()=>Ro()),"ventas-calor":()=>Bt("Horarios de Calor de Ventas",()=>Oo()),"budget-execution":()=>Bt("Ejecución Presupuestal Detallada",()=>Uo()),"financial-notes":()=>Bt("Notas a los Estados Financieros",()=>Ra()),"consecutive-audit":()=>Bt("Auditoría de Consecutivos de Comprobantes",()=>Oa()),"estado-cuenta-tercero":()=>Bt("Estado de Cuenta por Tercero",()=>Ko()),"inv-general":()=>Bt("Reporte General de Inventarios",()=>pa()),"inv-comparativo":()=>Bt("Comparativo de Existencias entre Bodegas",()=>ua()),"inv-conteo":()=>Bt("Listado para Conteo Físico",()=>ma()),"inv-precios":()=>Bt("Lista de Precios Vigentes",()=>ba()),"inv-alertas":()=>Bt("Alertas de Stock Mínimo y Máximo",()=>fa()),"inv-rotacion":()=>Bt("Análisis de Rotación de Inventarios",()=>xa()),"imp-landed-consolidado":()=>Bt("Consolidado de Costo Landed y Desviación TRM",()=>vo()),"imp-cartera-terceros":()=>Bt("Estado de Cartera y Pagos por Tercero (Importaciones)",()=>$o())};t.addEventListener("click",E=>{const I=E.target.closest("[data-report-id]");if(!I)return;const v=I.getAttribute("data-report-id");v&&typeof m[v]=="function"&&(E.preventDefault(),m[v]())});const D=sessionStorage.getItem("gravy_open_report");D&&typeof m[D]=="function"&&(sessionStorage.removeItem("gravy_open_report"),setTimeout(()=>{m[D]()},120));const S=document.getElementById("global-report-book-type");S&&S.addEventListener("change",()=>{const E=S.value;$t.bookType=E,localStorage.setItem("report_book_type",E),$t.accounts=null,$t.saldos=null,$t.transactions=null,$t.txLines=null;const I=S.options[S.selectedIndex].text;typeof window.showToast=="function"&&window.showToast(`Libro activo actualizado a: ${I}`,"info")})}async function pa(){var S,E,I,v,i,g;const t=Gt();if(!t)return;t.innerHTML=`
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
  `;let r=[],d=[],C=[];try{const[_,o]=await Promise.all([API.getProducts({activeOnly:!1}),API.getWarehouses(!1)]);r=(o||[]).filter(n=>n.active!==!1);const k=$("#rep-gen-wh");k&&r.forEach(n=>{const a=document.createElement("option");a.value=n.id,a.textContent=`${n.name} (${n.code||"BOD"})`,k.appendChild(a)});const u=[...new Set(_.map(n=>n.categoria).filter(Boolean))].sort(),h=$("#rep-gen-cat");h&&u.forEach(n=>{const a=document.createElement("option");a.value=n,a.textContent=n,h.appendChild(a)});const c=[...new Set(_.map(n=>n.linea).filter(Boolean))].sort(),p=$("#rep-gen-line");p&&c.forEach(n=>{const a=document.createElement("option");a.value=n,a.textContent=n,p.appendChild(a)})}catch(_){console.warn("Error cargando filtros de inventario:",_)}const m=async()=>{var h;const _=$("#rep-gen-results"),o=$("#btn-exp-inv"),k=$("#btn-print-inv"),u=$("#btn-gen-inv");if(_){u&&(u.disabled=!0,u.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Generando...'),_.innerHTML=`
      <div class="p-12 text-center text-gray-500">
        <i class="fas fa-spinner fa-spin text-3xl text-blue-600 mb-3"></i>
        <p class="text-xs font-semibold text-gray-700">Calculando existencias por bodega y resolviendo condiciones especiales...</p>
        <p class="text-[11px] text-gray-400 mt-1">Auditando cuentas PUC, terceros de consignación y valorización NIIF</p>
      </div>
    `;try{const c=(getInputVal("rep-gen-date")||todayStr()).slice(0,10),p=c===todayStr(),n=getSelectVal("rep-gen-wh"),a=getSelectVal("rep-gen-cost"),e=getSelectVal("rep-gen-cat"),l=getSelectVal("rep-gen-line"),b=((h=$("#rep-gen-include-zero"))==null?void 0:h.checked)??!0,[f,R,N,y,U]=await Promise.all([pb.listAll("products",{filter:'type="BIEN"',sort:"code"}),API.getWarehouses(!1),p?API.getInventoryStock():API.getInventoryStockAsOf({asOfDate:c}),pb.listAll("accounts",{fields:"id,code,name"}).catch(()=>[]),pb.listAll("third_parties",{fields:"id,doc_number,name,commercial_name"}).catch(()=>[])]);r=(R||[]).filter(w=>w.active!==!1);const H=new Map;(y||[]).forEach(w=>H.set(w.id,`${w.code||""} - ${w.name||""}`.trim()));const T=new Map;(U||[]).forEach(w=>{const V=w.doc_number?`[${w.doc_number}] `:"";T.set(w.id,`${V}${w.name||w.commercial_name||""}`.trim())});const P=w=>{if(!w)return"—";const V=Array.isArray(w)?w[0]:w;return H.get(V)||"—"},z=w=>{if(!w)return"—";const V=Array.isArray(w)?w[0]:w;return T.get(V)||"—"},A=new Map,F=new Map;for(const w of N||[]){const V=w.product_id,M=w.warehouse_id,B=Number(w.qty_on_hand||0),O=Number(w.avg_cost||0);if(V&&M&&A.set(`${V}_${M}`,B),V){F.has(V)||F.set(V,{costSum:0,costCount:0,avgCost:0});const K=F.get(V);O>0&&(K.costSum+=B>0?O*B:O,K.costCount+=B>0?B:1,K.avgCost=O)}}let G=f;e&&(G=G.filter(w=>w.categoria===e)),l&&(G=G.filter(w=>w.linea===l));const L=G.map(w=>{const V=F.get(w.id)||{costSum:0,costCount:0,avgCost:0};let M=0;a==="promedio"?M=V.costCount>0?V.costSum/V.costCount:V.avgCost>0?V.avgCost:Number(w.cost_price||0):M=Number(w.cost_price||0),M=Math.round(M*100)/100;const B={};let O=0;r.forEach(X=>{const ot=A.get(`${w.id}_${X.id}`)||0;B[X.id]=ot,O+=ot});const K=n?B[n]||0:O,rt=Math.round(K*M*100)/100,st=Array.isArray(w.visto_bueno_entidad)?w.visto_bueno_entidad.join(", "):w.visto_bueno_entidad||"",ut=w.largo_cm||w.ancho_cm||w.alto_cm?`${w.largo_cm||0} x ${w.ancho_cm||0} x ${w.alto_cm||0} cm`:"—";return{id:w.id,code:w.code||"",name:w.name||"",description:w.description||"",ean_code:w.ean_code||"",unspsc_code:w.unspsc_code||"",unit:w.unit||"UND",categoria:w.categoria||"—",linea:w.linea||"—",marca:w.marca||"—",modelo:w.modelo||"—",whQty:B,totalQty:K,unitCost:M,totalVal:rt,base_price:Number(w.base_price||0),precio_venta_2:Number(w.precio_venta_2||0),precio_venta_3:Number(w.precio_venta_3||0),is_consigned:!!w.is_consigned,consignment_cost:Number(w.consignment_cost||0),consignment_supplier:z(w.consignment_supplier_id),track_lots:!!w.track_lots,track_pallets:!!w.track_pallets,is_combo:!!w.is_combo,posicion_arancelaria:w.posicion_arancelaria||"",arancel_rate:Number(w.arancel_rate_default||0),pais_origen:w.pais_origen||"",visto_bueno_required:!!w.visto_bueno_required,visto_bueno_entidad:st,registro_sanitario:w.registro_sanitario||"",iva_rate:w.iva_rate!==null&&w.iva_rate!==void 0?Number(w.iva_rate):0,inventory_account:P(w.inventory_account_id),cost_account:P(w.cost_account_id),income_account:P(w.income_account_id),presentacion:w.presentacion||"",und_empaque:Number(w.und_empaque||0),peso:Number(w.peso||0),peso_neto:Number(w.peso_neto||0),peso_bruto:Number(w.peso_bruto||0),cajas_en_pallet:Number(w.cajas_en_pallet||0),dimensiones:ut,stock_min:w.stock_min!==null&&w.stock_min!==void 0?Number(w.stock_min):null,stock_max:w.stock_max!==null&&w.stock_max!==void 0?Number(w.stock_max):null,active:w.active!==!1}});d=b?L:L.filter(w=>w.totalQty!==0),D(),o&&(o.disabled=!d.length),k&&(k.disabled=!d.length)}catch(c){_.innerHTML=`
        <div class="p-8 text-center text-red-500">
          <i class="fas fa-circle-exclamation mr-2 text-xl"></i>
          <p class="font-semibold mt-1">Error al compilar el reporte maestro:</p>
          <p class="text-xs text-gray-600 mt-1">${s(c.message)}</p>
        </div>
      `}finally{u&&(u.disabled=!1,u.innerHTML='<i class="fas fa-arrows-rotate"></i> Generar Reporte')}}},D=()=>{var l;const _=$("#rep-gen-results");if(!_)return;const o=(getInputVal("rep-gen-filter")||"").toLowerCase().trim(),k=((l=$("#rep-gen-detailed-view"))==null?void 0:l.checked)??!1,u=getSelectVal("rep-gen-wh"),h=u?r.filter(b=>b.id===u):r;C=o?d.filter(b=>b.code.toLowerCase().includes(o)||b.name.toLowerCase().includes(o)||b.ean_code.toLowerCase().includes(o)||b.marca.toLowerCase().includes(o)||b.consignment_supplier.toLowerCase().includes(o)):d;const c=C.reduce((b,f)=>b+f.totalQty,0),p=C.filter(b=>!b.is_consigned).reduce((b,f)=>b+f.totalVal,0),n=C.filter(b=>b.is_consigned),a=n.reduce((b,f)=>b+f.totalVal,0),e=C.filter(b=>b.track_lots).length;_.innerHTML=`
      <!-- Tarjetas KPI Resumen Ejecutivo / Contable -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <div class="bg-blue-50/70 border border-blue-200 rounded-xl p-3 text-left shadow-sm">
          <div class="text-[11px] font-bold text-blue-700 uppercase tracking-wider flex items-center justify-between">
            <span>Total Referencias</span>
            <i class="fas fa-barcode text-blue-400"></i>
          </div>
          <div class="text-xl font-extrabold text-blue-950 mt-1">${fmtN(C.length)}</div>
          <div class="text-[10px] text-blue-600 mt-0.5">${e} manejan lotes / vencimiento</div>
        </div>

        <div class="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 text-left shadow-sm">
          <div class="text-[11px] font-bold text-emerald-700 uppercase tracking-wider flex items-center justify-between">
            <span>Unidades en Existencia</span>
            <i class="fas fa-boxes-stacked text-emerald-400"></i>
          </div>
          <div class="text-xl font-extrabold text-emerald-950 mt-1">${fmtN(c)}</div>
          <div class="text-[10px] text-emerald-600 mt-0.5">En ${h.length} bodega(s) auditada(s)</div>
        </div>

        <div class="bg-indigo-50/70 border border-indigo-200 rounded-xl p-3 text-left shadow-sm">
          <div class="text-[11px] font-bold text-indigo-700 uppercase tracking-wider flex items-center justify-between">
            <span>Valor Stock Propio (NIC 2)</span>
            <i class="fas fa-sack-dollar text-indigo-400"></i>
          </div>
          <div class="text-xl font-extrabold text-indigo-950 mt-1">${fmt(p)}</div>
          <div class="text-[10px] text-indigo-600 mt-0.5">Base balance de prueba NIIF</div>
        </div>

        <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-3 text-left shadow-sm">
          <div class="text-[11px] font-bold text-amber-700 uppercase tracking-wider flex items-center justify-between">
            <span>En Consignación (Terceros)</span>
            <i class="fas fa-handshake text-amber-500"></i>
          </div>
          <div class="text-xl font-extrabold text-amber-950 mt-1">${fmtN(n.length)} ref.</div>
          <div class="text-[10px] text-amber-700 mt-0.5 font-medium">Valor: ${fmt(a)} (Fuera de Balance)</div>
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
              ${h.map(b=>`
                <th class="p-2.5 text-right whitespace-nowrap bg-blue-50/60 text-blue-900 border-l border-r border-blue-100 font-bold" title="${s(b.name)}">
                  ${s(b.code||b.name)}
                </th>
              `).join("")}

              <th class="p-2.5 text-right whitespace-nowrap bg-emerald-50 text-emerald-900 font-extrabold border-r border-emerald-200">
                ${u?"Existencia Bodega":"Total Consolidado"}
              </th>
              <th class="p-2.5 text-right whitespace-nowrap">Costo Unit.</th>
              <th class="p-2.5 text-right whitespace-nowrap">Valor Total</th>

              ${k?`
                <th class="p-2.5 text-left whitespace-nowrap bg-amber-50 text-amber-900">Condiciones Especiales</th>
                <th class="p-2.5 text-right whitespace-nowrap">IVA</th>
                <th class="p-2.5 text-right whitespace-nowrap">Precio Base</th>
                <th class="p-2.5 text-left whitespace-nowrap">Cuenta PUC Inventario</th>
              `:""}
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 text-gray-800">
            ${C.length?C.map(b=>{const f=[];if(b.is_consigned&&f.push(`<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800" title="Consignación - Proveedor: ${s(b.consignment_supplier)}"><i class="fas fa-handshake"></i> Consig.</span>`),b.track_lots&&f.push('<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-100 text-blue-800" title="Control de Lotes / Vencimiento"><i class="fas fa-barcode"></i> Lotes</span>'),b.track_pallets&&f.push('<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-purple-100 text-purple-800" title="Control de Pallets"><i class="fas fa-pallet"></i> Pallets</span>'),b.is_combo&&f.push('<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800" title="Kit / Combo"><i class="fas fa-layer-group"></i> Combo</span>'),b.visto_bueno_required||b.registro_sanitario){const N=[b.visto_bueno_entidad,b.registro_sanitario].filter(Boolean).join(" - ");f.push(`<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-teal-100 text-teal-800" title="Regulador: ${s(N)}"><i class="fas fa-shield-halved"></i> ${s(b.visto_bueno_entidad||"INVIMA")}</span>`)}return`
                <tr class="${b.is_consigned?"hover:bg-amber-50/50 bg-amber-50/20":b.totalQty<0?"bg-red-50/30 hover:bg-red-50":"hover:bg-gray-50"} transition-colors">
                  <td class="p-2.5 font-mono text-blue-800 font-semibold whitespace-nowrap">${s(b.code)}</td>
                  <td class="p-2.5 font-medium text-gray-900">
                    <div>${s(b.name)}</div>
                    ${b.ean_code?`<span class="text-[10px] text-gray-400 font-mono"><i class="fas fa-barcode mr-1"></i>${s(b.ean_code)}</span>`:""}
                    ${b.is_consigned?`<div class="text-[10px] text-amber-700 font-medium"><i class="fas fa-handshake mr-1"></i>${s(b.consignment_supplier)}</div>`:""}
                  </td>
                  <td class="p-2.5 text-gray-600 whitespace-nowrap">${s(b.categoria)}</td>
                  <td class="p-2.5 text-gray-600 whitespace-nowrap">${s(b.linea)}</td>
                  <td class="p-2.5 text-center text-gray-500 whitespace-nowrap">${s(b.unit)}</td>

                  <!-- Celdas dinámicas de cantidad por bodega -->
                  ${h.map(N=>{const y=b.whQty[N.id]||0;return`
                      <td class="p-2.5 text-right font-mono border-l border-r border-blue-50 ${y<0?"text-red-600 font-bold":y===0?"text-gray-300":"text-gray-800 font-medium"}">
                        ${y===0?"—":fmtN(y)}
                      </td>
                    `}).join("")}

                  <td class="p-2.5 text-right font-semibold font-mono bg-emerald-50/40 border-r border-emerald-100 ${b.totalQty<0?"text-red-600":b.totalQty===0?"text-gray-400":"text-emerald-900"}">
                    ${fmtN(b.totalQty)}
                  </td>
                  <td class="p-2.5 text-right text-gray-700 whitespace-nowrap">${fmt(b.unitCost)}</td>
                  <td class="p-2.5 text-right font-bold whitespace-nowrap ${b.is_consigned?"text-amber-800":"text-gray-900"}">
                    ${fmt(b.totalVal)}
                    ${b.is_consigned?'<span class="block text-[9px] text-amber-600 font-normal">NIC 2 Consig.</span>':""}
                  </td>

                  ${k?`
                    <td class="p-2.5 whitespace-nowrap">
                      <div class="flex flex-wrap gap-1 items-center">
                        ${f.length?f.join(""):'<span class="text-gray-400 text-[11px]">—</span>'}
                      </div>
                    </td>
                    <td class="p-2.5 text-right text-gray-700 font-mono whitespace-nowrap">${b.iva_rate}%</td>
                    <td class="p-2.5 text-right text-gray-800 font-medium whitespace-nowrap">${fmt(b.base_price)}</td>
                    <td class="p-2.5 text-gray-600 text-[11px] max-w-[200px] truncate" title="${s(b.inventory_account)}">
                      ${s(b.inventory_account)}
                    </td>
                  `:""}
                </tr>
              `}).join(""):`
              <tr>
                <td colspan="${5+h.length+3+(k?4:0)}" class="p-10 text-center text-gray-400">
                  <i class="fas fa-boxes-stacked text-2xl mb-1 text-gray-300 block"></i>
                  No se encontraron referencias bajo los filtros seleccionados.
                </td>
              </tr>
            `}
          </tbody>
          <tfoot class="bg-gray-100 font-bold sticky bottom-0 border-t-2 border-gray-300 text-gray-900">
            <tr>
              <td colspan="5" class="p-2.5 text-gray-900">
                TOTALES AUDITADOS (${C.length} ítems)
              </td>

              <!-- Totales por bodega -->
              ${h.map(b=>{const f=C.reduce((R,N)=>R+(N.whQty[b.id]||0),0);return`
                  <td class="p-2.5 text-right text-blue-950 font-mono border-l border-r border-blue-200 bg-blue-100/60">
                    ${fmtN(f)}
                  </td>
                `}).join("")}

              <td class="p-2.5 text-right text-emerald-950 font-extrabold font-mono bg-emerald-100 border-r border-emerald-300">
                ${fmtN(c)}
              </td>
              <td class="p-2.5 text-right"></td>
              <td class="p-2.5 text-right text-indigo-950 font-extrabold text-sm whitespace-nowrap">
                ${fmt(p)}
                ${n.length?`<span class="block text-[10px] text-amber-700 font-normal">+ ${fmt(a)} consig.</span>`:""}
              </td>

              ${k?`
                <td colspan="4" class="p-2.5 text-[11px] text-gray-500 font-normal">
                  Cifras de stock sujetas a normativa contable colombiana (NIC 2 / DIAN)
                </td>
              `:""}
            </tr>
          </tfoot>
        </table>
      </div>
    `};(S=$("#btn-gen-inv"))==null||S.addEventListener("click",m),(E=$("#rep-gen-filter"))==null||E.addEventListener("input",()=>D()),(I=$("#rep-gen-detailed-view"))==null||I.addEventListener("change",()=>D()),(v=$("#rep-gen-include-zero"))==null||v.addEventListener("change",()=>m()),(i=$("#btn-exp-inv"))==null||i.addEventListener("click",()=>{if(!d.length)return;const _=(getInputVal("rep-gen-date")||todayStr()).slice(0,10),o=getSelectVal("rep-gen-wh"),k=getSelectVal("rep-gen-cost"),u=C.length?C:d,h=o?r.filter(a=>a.id===o):r,c=u.map(a=>{const e={codigo:a.code,producto:a.name,descripcion:a.description||"—",ean:a.ean_code||"—",unspsc:a.unspsc_code||"—",unidad:a.unit,categoria:a.categoria,linea:a.linea,marca:a.marca,modelo:a.modelo};return h.forEach(l=>{e[`cant_bodega_${l.id}`]=a.whQty[l.id]||0}),e.total_existencia=a.totalQty,e.costo_unitario=a.unitCost,e.valor_total=a.totalVal,e.precio_base=a.base_price,e.precio_venta_2=a.precio_venta_2,e.precio_venta_3=a.precio_venta_3,e.es_consignacion=a.is_consigned?"SÍ (Propiedad Tercero)":"NO (Propio)",e.costo_consignacion=a.consignment_cost,e.proveedor_consignacion=a.consignment_supplier,e.maneja_lotes=a.track_lots?"SÍ":"NO",e.maneja_pallets=a.track_pallets?"SÍ":"NO",e.es_combo=a.is_combo?"SÍ":"NO",e.posicion_arancelaria=a.posicion_arancelaria||"—",e.arancel_rate=a.arancel_rate?`${a.arancel_rate}%`:"0%",e.pais_origen=a.pais_origen||"—",e.visto_bueno=a.visto_bueno_required?"SÍ":"NO",e.entidad_visto_bueno=a.visto_bueno_entidad||"—",e.registro_sanitario=a.registro_sanitario||"—",e.tarifa_iva=`${a.iva_rate}%`,e.cuenta_inventario=a.inventory_account,e.cuenta_costo=a.cost_account,e.cuenta_ingreso=a.income_account,e.presentacion=a.presentacion||"—",e.und_empaque=a.und_empaque,e.peso_neto=a.peso_neto,e.peso_bruto=a.peso_bruto,e.cajas_pallet=a.cajas_en_pallet,e.dimensiones=a.dimensiones,e.stock_min=a.stock_min!==null?a.stock_min:"—",e.stock_max=a.stock_max!==null?a.stock_max:"—",e.estado=a.active?"ACTIVO":"INACTIVO",e}),p=[{key:"codigo",label:"Código"},{key:"producto",label:"Referencia / Producto"},{key:"descripcion",label:"Descripción Detallada"},{key:"ean",label:"Código EAN / Barras"},{key:"unspsc",label:"Código UNSPSC"},{key:"unidad",label:"Unidad de Medida"},{key:"categoria",label:"Categoría"},{key:"linea",label:"Línea"},{key:"marca",label:"Marca"},{key:"modelo",label:"Modelo"}];h.forEach(a=>{p.push({key:`cant_bodega_${a.id}`,label:`Cant. Bodega: ${a.name} (${a.code||"BOD"})`})}),p.push({key:"total_existencia",label:o?"Existencia Bodega":"Total Existencia Consolidada"},{key:"costo_unitario",label:`Costo Unitario (${k==="promedio"?"CPP NIIF":"Último"})`},{key:"valor_total",label:"Valor Total Stock"},{key:"precio_base",label:"Precio Venta Base"},{key:"precio_venta_2",label:"Precio Venta Lista 2"},{key:"precio_venta_3",label:"Precio Venta Lista 3"},{key:"es_consignacion",label:"¿En Consignación? (NIC 2)"},{key:"costo_consignacion",label:"Costo Consignación"},{key:"proveedor_consignacion",label:"Proveedor Consignación (NIT/Nombre)"},{key:"maneja_lotes",label:"¿Maneja Lotes/Vencimientos?"},{key:"maneja_pallets",label:"¿Maneja Pallets?"},{key:"es_combo",label:"¿Es Combo / Kit?"},{key:"posicion_arancelaria",label:"Posición Arancelaria"},{key:"arancel_rate",label:"% Arancel"},{key:"pais_origen",label:"País de Origen"},{key:"visto_bueno",label:"¿Requiere Visto Bueno?"},{key:"entidad_visto_bueno",label:"Entidad Visto Bueno (ICA/INVIMA/etc.)"},{key:"registro_sanitario",label:"Registro Sanitario"},{key:"tarifa_iva",label:"Tarifa IVA (%)"},{key:"cuenta_inventario",label:"Cuenta PUC Inventarios (14)"},{key:"cuenta_costo",label:"Cuenta PUC Costos (61)"},{key:"cuenta_ingreso",label:"Cuenta PUC Ingresos (41)"},{key:"presentacion",label:"Presentación Comercial"},{key:"und_empaque",label:"Unidades por Empaque"},{key:"peso_neto",label:"Peso Neto (kg)"},{key:"peso_bruto",label:"Peso Bruto (kg)"},{key:"cajas_pallet",label:"Cajas por Pallet"},{key:"dimensiones",label:"Dimensiones (cm)"},{key:"stock_min",label:"Stock Mínimo"},{key:"stock_max",label:"Stock Máximo"},{key:"estado",label:"Estado Catálogo"});const n=`Reporte_Maestro_Inventarios_${_}_${o?"Bodega":"Consolidado"}`;exportToExcel(c,p,n,{title:`Reporte Maestro de Referencias y Saldos de Inventario al ${_}`})}),(g=$("#btn-print-inv"))==null||g.addEventListener("click",()=>{typeof window._printReport=="function"&&window._printReport("general")}),setTimeout(()=>m(),50)}async function ua(){var i,g,_,o,k,u;const t=Gt();if(!t)return;const r=window.getColombiaFirstDayOfMonth?window.getColombiaFirstDayOfMonth():todayStr().slice(0,8)+"01",d=todayStr();t.innerHTML=`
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
            <input type="date" id="rep-comp-end" class="form-input text-xs w-full font-medium" value="${d}">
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
  `;let C=[],m=[],D=`${r} al ${d}`;const S=h=>{const[c,p,n]=h.split("-").map(Number);return new Date(Date.UTC(c,(p||1)-1,(n||1)-1)).toISOString().slice(0,10)},E=async()=>{const h=$("#rep-comp-results"),c=$("#btn-exp-comp"),p=$("#btn-print-comp"),n=$("#btn-gen-comp");if(!h)return;const a=(getInputVal("rep-comp-start")||r).slice(0,10),e=(getInputVal("rep-comp-end")||d).slice(0,10);if(a>e){typeof showToast=="function"&&showToast('La fecha "Desde" no puede ser mayor que la fecha "Hasta".',"warning");return}D=`${a} al ${e}`,n&&(n.disabled=!0,n.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Consultando...'),h.innerHTML=`
      <div class="p-12 text-center text-gray-500">
        <i class="fas fa-spinner fa-spin text-3xl text-blue-600 mb-3"></i>
        <p class="text-xs">Calculando existencias por bodega del ${s(a)} al ${s(e)}...</p>
      </div>
    `;try{const l=e>=todayStr(),b=S(a),[f,R,N,y]=await Promise.all([pb.listAll("products",{filter:'active=true && type="BIEN"',sort:"code"}),API.getWarehouses(!1),l?API.getInventoryStock():API.getInventoryStockAsOf({asOfDate:e}),API.getInventoryStockAsOf({asOfDate:b})]);m=(R||[]).filter(T=>T.active);const U=new Map;for(const T of N||[])U.set(`${T.product_id}_${T.warehouse_id}`,Number(T.qty_on_hand||0));const H=new Map;for(const T of y||[])H.set(`${T.product_id}_${T.warehouse_id}`,Number(T.qty_on_hand||0));C=f.map(T=>{let P=0,z=0;const A={},F={};return m.forEach(G=>{const L=U.get(`${T.id}_${G.id}`)||0,w=H.get(`${T.id}_${G.id}`)||0;A[G.id]=L,F[G.id]=w,P+=L,z+=w}),{id:T.id,code:T.code||"",name:T.name||"",unit:T.unit||"—",whQuantities:A,whStartQuantities:F,startTotal:z,total:P,variation:P-z}}),v(),c&&(c.disabled=!C.length),p&&(p.disabled=!C.length)}catch(l){h.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>Error: ${s(l.message)}</div>`}finally{n&&(n.disabled=!1,n.innerHTML='<i class="fas fa-arrows-rotate"></i> Consultar')}},I=()=>{var a,e;const h=(getInputVal("rep-comp-search")||"").toLowerCase().trim(),c=((a=$("#rep-comp-hide-zero"))==null?void 0:a.checked)??!0,p=((e=$("#rep-comp-show-variation"))==null?void 0:e.checked)??!0;let n=C;return c&&(n=n.filter(l=>p?l.total!==0||l.startTotal!==0:l.total>0)),h&&(n=n.filter(l=>l.code.toLowerCase().includes(h)||l.name.toLowerCase().includes(h))),n},v=()=>{var b;const h=$("#rep-comp-results");if(!h)return;const c=((b=$("#rep-comp-show-variation"))==null?void 0:b.checked)??!0,p=I(),n={};m.forEach(f=>{n[f.id]=0});let a=0,e=0;p.forEach(f=>{m.forEach(R=>{n[R.id]+=f.whQuantities[R.id]||0}),a+=f.startTotal,e+=f.total});const l=e-a;h.innerHTML=`
      <div class="flex items-center justify-between text-xs text-gray-500 mb-2 px-1">
        <span><i class="fas fa-calendar-range mr-1 text-blue-600"></i>Período consultado: <strong class="text-gray-800">${s(D)}</strong></span>
        <span>${p.length} referencia(s) listadas</span>
      </div>
      <div class="border border-gray-200 rounded-xl overflow-x-auto shadow-sm max-h-[520px] overflow-y-auto">
        <table class="w-full text-xs data-table">
          <thead class="bg-gray-100 sticky top-0 z-10 border-b border-gray-200 text-gray-700">
            <tr>
              <th class="p-2.5 text-left">Código</th>
              <th class="p-2.5 text-left min-w-[200px]">Producto</th>
              <th class="p-2.5 text-left">Unidad</th>
              ${c?'<th class="p-2.5 text-right font-semibold text-gray-600 bg-gray-50">Saldo Inicial</th>':""}
              ${m.map(f=>`<th class="p-2.5 text-right font-bold text-gray-800">${s(f.name)}</th>`).join("")}
              <th class="p-2.5 text-right font-extrabold text-blue-900 bg-blue-50/50">Total Corte</th>
              ${c?'<th class="p-2.5 text-right font-bold text-gray-700 bg-amber-50/50">Variación</th>':""}
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            ${p.length?p.map(f=>`
              <tr class="hover:bg-gray-50">
                <td class="p-2.5 font-mono text-blue-800 font-semibold">${s(f.code)}</td>
                <td class="p-2.5 font-medium text-gray-800">${s(f.name)}</td>
                <td class="p-2.5 text-gray-500">${s(f.unit)}</td>
                ${c?`<td class="p-2.5 text-right text-gray-600 bg-gray-50/40">${fmtN(f.startTotal)}</td>`:""}
                ${m.map(R=>{const N=f.whQuantities[R.id]||0,y=N-(f.whStartQuantities[R.id]||0),U=c&&y!==0?`<div class="text-[10px] ${y>0?"text-emerald-600":"text-red-500"}">${y>0?"+":""}${fmtN(y)}</div>`:"";return`<td class="p-2.5 text-right ${N>0?"font-semibold text-gray-800":"text-gray-300"}">${N!==0?fmtN(N):"—"}${U}</td>`}).join("")}
                <td class="p-2.5 text-right font-bold text-blue-900 bg-blue-50/30">${fmtN(f.total)}</td>
                ${c?`<td class="p-2.5 text-right font-bold bg-amber-50/30 ${f.variation>0?"text-emerald-700":f.variation<0?"text-red-600":"text-gray-400"}">${f.variation>0?"+":""}${fmtN(f.variation)}</td>`:""}
              </tr>
            `).join(""):`
              <tr><td colspan="${3+m.length+1+(c?2:0)}" class="p-8 text-center text-gray-400">No hay referencias que coincidan con la búsqueda.</td></tr>
            `}
          </tbody>
          <tfoot class="bg-gray-100 font-bold sticky bottom-0 border-t border-gray-300">
            <tr>
              <td colspan="3" class="p-2.5 text-gray-900">TOTALES POR BODEGA (${p.length} referencias)</td>
              ${c?`<td class="p-2.5 text-right font-bold text-gray-700">${fmtN(a)}</td>`:""}
              ${m.map(f=>`<td class="p-2.5 text-right font-extrabold text-emerald-800">${fmtN(n[f.id]||0)}</td>`).join("")}
              <td class="p-2.5 text-right font-black text-blue-950 text-sm bg-blue-100/50">${fmtN(e)}</td>
              ${c?`<td class="p-2.5 text-right font-black ${l>0?"text-emerald-700":l<0?"text-red-600":"text-gray-600"} bg-amber-100/50">${l>0?"+":""}${fmtN(l)}</td>`:""}
            </tr>
          </tfoot>
        </table>
      </div>
    `};(i=$("#btn-gen-comp"))==null||i.addEventListener("click",E),(g=$("#rep-comp-search"))==null||g.addEventListener("input",()=>v()),(_=$("#rep-comp-hide-zero"))==null||_.addEventListener("change",()=>v()),(o=$("#rep-comp-show-variation"))==null||o.addEventListener("change",()=>v()),(k=$("#btn-exp-comp"))==null||k.addEventListener("click",()=>{var a;if(!C.length)return;const h=((a=$("#rep-comp-show-variation"))==null?void 0:a.checked)??!0,p=I().map(e=>{const l={codigo:e.code,producto:e.name,unidad:e.unit};return h&&(l.saldo_inicial=e.startTotal),m.forEach(b=>{l[b.id]=e.whQuantities[b.id]||0}),l.total=e.total,h&&(l.variacion=e.variation),l}),n=[{key:"codigo",label:"Código"},{key:"producto",label:"Producto"},{key:"unidad",label:"Unidad"}];h&&n.push({key:"saldo_inicial",label:"Saldo Inicial"}),m.forEach(e=>n.push({key:e.id,label:e.name})),n.push({key:"total",label:"Total Corte"}),h&&n.push({key:"variacion",label:"Variación Período"}),exportToExcel(p,n,`Comparativo_Existencias_${D.replace(/\s+/g,"_")}`)}),(u=$("#btn-print-comp"))==null||u.addEventListener("click",()=>{var n;const h=I();if(!h.length)return;const c=((n=$("#rep-comp-show-variation"))==null?void 0:n.checked)??!0;let p=`
      <p style="margin-bottom:10px;font-size:12px;color:#374151;"><strong>Período:</strong> ${s(D)}</p>
      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Producto</th>
            <th>Unidad</th>
            ${c?'<th class="text-right">Saldo Inicial</th>':""}
            ${m.map(a=>`<th class="text-right">${s(a.name)}</th>`).join("")}
            <th class="text-right">Total Corte</th>
            ${c?'<th class="text-right">Variación</th>':""}
          </tr>
        </thead>
        <tbody>
          ${h.map(a=>`
            <tr>
              <td style="font-family:monospace">${s(a.code)}</td>
              <td>${s(a.name)}</td>
              <td>${s(a.unit)}</td>
              ${c?`<td class="text-right">${fmtN(a.startTotal)}</td>`:""}
              ${m.map(e=>`<td class="text-right">${(a.whQuantities[e.id]||0)!==0?fmtN(a.whQuantities[e.id]):"—"}</td>`).join("")}
              <td class="text-right" style="font-weight:bold">${fmtN(a.total)}</td>
              ${c?`<td class="text-right">${a.variation>0?"+":""}${fmtN(a.variation)}</td>`:""}
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;typeof window._printHTMLReport=="function"?window._printHTMLReport("Reporte Comparativo de Existencias por Bodega",p):typeof window._printReport=="function"&&window._printReport("comparativo")}),setTimeout(()=>E(),50)}async function ma(){var D,S,E,I,v;const t=Gt();if(!t)return;t.innerHTML=`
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
  `;let r=[];try{r=await API.getWarehouses(!1);const i=$("#rep-conteo-wh");i&&r.forEach(g=>{const _=document.createElement("option");_.value=g.id,_.textContent=g.name,i.appendChild(_)})}catch{}let d=[];const C=async()=>{var u;const i=$("#rep-conteo-results"),g=$("#btn-exp-conteo"),_=$("#btn-print-conteo"),o=$("#btn-gen-conteo");if(!i)return;const k=getSelectVal("rep-conteo-wh");if(!k)return showToast("Selecciona una bodega para generar la planilla de conteo.","warning");o&&(o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Generando...');try{const[h,c]=await Promise.all([pb.listAll("products",{filter:'active=true && type="BIEN"',sort:"code"}),API.getInventoryStock()]),p=c.filter(l=>l.warehouse_id===k),n=new Map(p.map(l=>[l.product_id,Number(l.qty_on_hand||0)])),a=((u=$("#rep-conteo-only-mov"))==null?void 0:u.checked)??!0;let e=h;a&&(e=e.filter(l=>n.has(l.id))),d=e.map(l=>({id:l.id,code:l.code||"",name:l.name||"",unit:l.unit||"—",sysQty:n.get(l.id)||0})),m(),g&&(g.disabled=!d.length),_&&(_.disabled=!d.length)}catch(h){i.innerHTML=`<div class="p-8 text-center text-red-500">Error: ${s(h.message)}</div>`}finally{o&&(o.disabled=!1,o.innerHTML='<i class="fas fa-clipboard-check"></i> Generar Planilla')}},m=()=>{var c;const i=$("#rep-conteo-results");if(!i)return;const g=((c=$("#rep-conteo-show-stock"))==null?void 0:c.checked)??!1,_=(getInputVal("rep-conteo-search")||"").toLowerCase().trim(),o=_?d.filter(p=>p.code.toLowerCase().includes(_)||p.name.toLowerCase().includes(_)):d,k=getSelectVal("rep-conteo-wh"),u=r.find(p=>p.id===k),h=u?u.name:"Bodega";i.innerHTML=`
      <div class="bg-white border border-gray-200 rounded-xl p-4 shadow-sm text-left">
        <div class="flex items-center justify-between pb-3 mb-3 border-b border-gray-200">
          <div>
            <h4 class="font-bold text-gray-800 text-sm">Planilla para Toma Física — ${s(h)}</h4>
            <p class="text-xs text-gray-500">Modalidad: ${g?"Inventario Verificado (Con saldo en sistema)":"Inventario Ciego (Auditoría rigurosa)"} | Fecha: ${todayStr()}</p>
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
                ${g?'<th class="p-2.5 text-right w-28">Stock Sistema</th>':""}
                <th class="p-2.5 text-center w-36 bg-amber-50/50">Conteo Físico</th>
                <th class="p-2.5 text-left w-48">Observaciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              ${o.length?o.map(p=>`
                <tr class="hover:bg-gray-50">
                  <td class="p-2.5 font-mono text-blue-800 font-semibold">${s(p.code)}</td>
                  <td class="p-2.5 font-medium text-gray-800">${s(p.name)}</td>
                  <td class="p-2.5 text-gray-500">${s(p.unit)}</td>
                  ${g?`<td class="p-2.5 text-right font-bold text-gray-700">${fmtN(p.sysQty)}</td>`:""}
                  <td class="p-2.5 text-center border-b border-gray-300" style="min-height:30px">
                    <span class="inline-block w-24 border-b border-dashed border-gray-400"></span>
                  </td>
                  <td class="p-2.5 border-b border-gray-300">
                    <span class="inline-block w-full border-b border-dashed border-gray-300"></span>
                  </td>
                </tr>
              `).join(""):`
                <tr><td colspan="${g?6:5}" class="p-8 text-center text-gray-400">No hay referencias en la bodega elegida.</td></tr>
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
    `};(D=$("#btn-gen-conteo"))==null||D.addEventListener("click",C),(S=$("#rep-conteo-search"))==null||S.addEventListener("input",()=>m()),(E=$("#rep-conteo-show-stock"))==null||E.addEventListener("change",()=>m()),(I=$("#btn-exp-conteo"))==null||I.addEventListener("click",()=>{var h;if(!d.length)return;const i=((h=$("#rep-conteo-show-stock"))==null?void 0:h.checked)??!1,g=getSelectVal("rep-conteo-wh"),_=r.find(c=>c.id===g),o=_?_.name:"Bodega",k=d.map(c=>{const p={codigo:c.code,producto:c.name,unidad:c.unit};return i&&(p.stock_sistema=c.sysQty),p.conteo_fisico="",p.observacion="",p}),u=[{key:"codigo",label:"Código"},{key:"producto",label:"Producto"},{key:"unidad",label:"Unidad"}];i&&u.push({key:"stock_sistema",label:"Stock Sistema"}),u.push({key:"conteo_fisico",label:"Conteo Físico"}),u.push({key:"observacion",label:"Observación"}),exportToExcel(k,u,`Planilla_Conteo_${o}_${todayStr()}`)}),(v=$("#btn-print-conteo"))==null||v.addEventListener("click",()=>{typeof window._printReport=="function"&&window._printReport("conteo")}),setTimeout(()=>C(),50)}async function ba(){var m,D,S,E,I;const t=Gt();if(!t)return;t.innerHTML=`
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
  `;let r=[];const d=async()=>{const v=$("#rep-prec-results"),i=$("#btn-exp-prec"),g=$("#btn-print-prec"),_=$("#btn-gen-prec");if(v){_&&(_.disabled=!0,_.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Cargando...');try{r=await pb.listAll("products",{filter:"active=true",sort:"code"});const o=[...new Set(r.map(u=>u.categoria).filter(Boolean))].sort(),k=$("#rep-prec-cat");k&&k.options.length<=1&&o.forEach(u=>{const h=document.createElement("option");h.value=u,h.textContent=u,k.appendChild(h)}),C(),i&&(i.disabled=!r.length),g&&(g.disabled=!r.length)}catch(o){v.innerHTML=`<div class="p-8 text-center text-red-500">Error: ${s(o.message)}</div>`}finally{_&&(_.disabled=!1,_.innerHTML='<i class="fas fa-arrows-rotate"></i> Actualizar')}}},C=()=>{const v=$("#rep-prec-results");if(!v)return;const i=(getInputVal("rep-prec-search")||"").toLowerCase().trim(),g=getSelectVal("rep-prec-cat");let _=r;g&&(_=_.filter(o=>o.categoria===g)),i&&(_=_.filter(o=>(o.code||"").toLowerCase().includes(i)||(o.name||"").toLowerCase().includes(i))),v.innerHTML=`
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
            ${_.length?_.map(o=>`
              <tr class="hover:bg-gray-50">
                <td class="p-2.5 font-mono text-purple-800 font-semibold">${s(o.code)}</td>
                <td class="p-2.5 font-medium text-gray-800">${s(o.name)}</td>
                <td class="p-2.5 text-gray-500">${s(o.categoria||"—")}</td>
                <td class="p-2.5 text-gray-500">${s(o.unit||"—")}</td>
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
    `};(m=$("#btn-gen-prec"))==null||m.addEventListener("click",d),(D=$("#rep-prec-search"))==null||D.addEventListener("input",()=>C()),(S=$("#rep-prec-cat"))==null||S.addEventListener("change",()=>C()),(E=$("#btn-exp-prec"))==null||E.addEventListener("click",()=>{if(!r.length)return;const v=getSelectVal("rep-prec-cat"),i=(getInputVal("rep-prec-search")||"").toLowerCase().trim();let g=r;v&&(g=g.filter(o=>o.categoria===v)),i&&(g=g.filter(o=>(o.code||"").toLowerCase().includes(i)||(o.name||"").toLowerCase().includes(i)));const _=g.map(o=>({codigo:o.code,producto:o.name,categoria:o.categoria||"—",unidad:o.unit||"—",precio_base:o.base_price||0,precio_2:o.precio_venta_2||0,precio_3:o.precio_venta_3||0,tarifa_iva:o.iva_rate?o.iva_rate+"%":"Exento"}));exportToExcel(_,[{key:"codigo",label:"Código"},{key:"producto",label:"Producto"},{key:"categoria",label:"Categoría"},{key:"unidad",label:"Unidad"},{key:"precio_base",label:"Precio Base (1)"},{key:"precio_2",label:"Precio 2"},{key:"precio_3",label:"Precio 3"},{key:"tarifa_iva",label:"IVA"}],`Lista_Precios_${todayStr()}`)}),(I=$("#btn-print-prec"))==null||I.addEventListener("click",()=>{typeof window._printReport=="function"&&window._printReport("precios")}),setTimeout(()=>d(),50)}async function fa(){var m,D,S,E,I;const t=Gt();if(!t)return;t.innerHTML=`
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
  `;try{const v=await API.getWarehouses(!1),i=$("#rep-alert-wh");i&&v.forEach(g=>{const _=document.createElement("option");_.value=g.id,_.textContent=g.name,i.appendChild(_)})}catch{}let r=[];const d=async()=>{const v=$("#rep-alert-results"),i=$("#btn-exp-alert"),g=$("#btn-print-alert"),_=$("#btn-gen-alert");if(v){_&&(_.disabled=!0,_.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Consultando...');try{const o=getSelectVal("rep-alert-wh"),[k,u]=await Promise.all([pb.listAll("products",{filter:'active=true && type="BIEN"',sort:"code"}),API.getInventoryStock()]),h=o?u.filter(p=>p.warehouse_id===o):u,c=new Map;for(const p of h){const n=p.product_id;c.has(n)||c.set(n,0),c.set(n,c.get(n)+Number(p.qty_on_hand||0))}r=[];for(const p of k){const n=c.get(p.id)||0,a=p.stock_min!==null&&p.stock_min!==void 0?Number(p.stock_min):null,e=p.stock_max!==null&&p.stock_max!==void 0?Number(p.stock_max):null;let l=!1,b="",f="",R=0,N="";if(n<=0){l=!0,b="Agotado",f="bg-red-100 text-red-800 border-red-200";const y=a!==null?a:0;R=-y,N=y>0?`Déficit: -${fmtN(y)}`:"Sin existencias"}else a!==null&&n<a?(l=!0,b="Bajo Mínimo",f="bg-orange-100 text-orange-800 border-orange-200",R=n-a,N=`Déficit: ${fmtN(R)}`):e!==null&&n>e&&(l=!0,b="Sobre Máximo",f="bg-blue-100 text-blue-800 border-blue-200",R=n-e,N=`Exceso: +${fmtN(R)}`);l&&r.push({id:p.id,code:p.code||"",name:p.name||"",unit:p.unit||"—",stockMin:a!==null?a:"—",stockMax:e!==null?e:"—",qty:n,diff:R,diffText:N,alertLabel:b,badgeColor:f})}C(),i&&(i.disabled=!r.length),g&&(g.disabled=!r.length)}catch(o){v.innerHTML=`<div class="p-8 text-center text-red-500">Error: ${s(o.message)}</div>`}finally{_&&(_.disabled=!1,_.innerHTML='<i class="fas fa-arrows-rotate"></i> Consultar')}}},C=()=>{const v=$("#rep-alert-results");if(!v)return;const i=getSelectVal("rep-alert-type"),g=(getInputVal("rep-alert-search")||"").toLowerCase().trim();let _=r;i==="bajo_min"?_=_.filter(u=>u.alertLabel==="Bajo Mínimo"||u.alertLabel==="Agotado"):i==="sobre_max"&&(_=_.filter(u=>u.alertLabel==="Sobre Máximo")),g&&(_=_.filter(u=>u.code.toLowerCase().includes(g)||u.name.toLowerCase().includes(g)));const o=r.filter(u=>u.alertLabel==="Bajo Mínimo"||u.alertLabel==="Agotado").length,k=r.filter(u=>u.alertLabel==="Sobre Máximo").length;v.innerHTML=`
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
          <div class="text-xl font-extrabold text-blue-950 mt-0.5">${fmtN(k)}</div>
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
            ${_.length?_.map(u=>`
              <tr class="hover:bg-gray-50">
                <td class="p-2.5 font-mono text-blue-800 font-semibold">${s(u.code)}</td>
                <td class="p-2.5 font-medium text-gray-800">${s(u.name)}</td>
                <td class="p-2.5 text-gray-500">${s(u.unit)}</td>
                <td class="p-2.5 text-right text-gray-600">${typeof u.stockMin=="number"?fmtN(u.stockMin):u.stockMin}</td>
                <td class="p-2.5 text-right text-gray-600">${typeof u.stockMax=="number"?fmtN(u.stockMax):u.stockMax}</td>
                <td class="p-2.5 text-right font-bold ${u.qty<=0?"text-red-600":"text-gray-900"}">${fmtN(u.qty)}</td>
                <td class="p-2.5 text-right font-bold ${u.diff<0?"text-red-600":"text-blue-700"}">${s(u.diffText)}</td>
                <td class="p-2.5 text-center">
                  <span class="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${u.badgeColor}">${s(u.alertLabel)}</span>
                </td>
              </tr>
            `).join(""):`
              <tr><td colspan="8" class="p-8 text-center text-gray-400">No se detectaron desvíos bajo los filtros seleccionados.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    `};(m=$("#btn-gen-alert"))==null||m.addEventListener("click",d),(D=$("#rep-alert-search"))==null||D.addEventListener("input",()=>C()),(S=$("#rep-alert-type"))==null||S.addEventListener("change",()=>C()),(E=$("#btn-exp-alert"))==null||E.addEventListener("click",()=>{if(!r.length)return;const v=getSelectVal("rep-alert-type"),i=(getInputVal("rep-alert-search")||"").toLowerCase().trim();let g=r;v==="bajo_min"?g=g.filter(o=>o.alertLabel==="Bajo Mínimo"||o.alertLabel==="Agotado"):v==="sobre_max"&&(g=g.filter(o=>o.alertLabel==="Sobre Máximo")),i&&(g=g.filter(o=>o.code.toLowerCase().includes(i)||o.name.toLowerCase().includes(i)));const _=g.map(o=>({codigo:o.code,producto:o.name,unidad:o.unit,stock_minimo:o.stockMin,stock_maximo:o.stockMax,stock_actual:o.qty,desviacion:o.diffText,estado_alerta:o.alertLabel}));exportToExcel(_,[{key:"codigo",label:"Código"},{key:"producto",label:"Producto"},{key:"unidad",label:"Unidad"},{key:"stock_minimo",label:"Stock Mínimo"},{key:"stock_maximo",label:"Stock Máximo"},{key:"stock_actual",label:"Stock Actual"},{key:"desviacion",label:"Desviación"},{key:"estado_alerta",label:"Estado Alerta"}],`Alertas_Stock_${todayStr()}`)}),(I=$("#btn-print-alert"))==null||I.addEventListener("click",()=>{typeof window._printReport=="function"&&window._printReport("alertas")}),setTimeout(()=>d(),50)}async function xa(){var S,E,I,v;const t=Gt();if(!t)return;const r=window.getColombiaFirstDayOfMonth?window.getColombiaFirstDayOfMonth():todayStr().slice(0,8)+"01",d=todayStr();t.innerHTML=`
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
            <input type="date" id="rot-end-date" class="form-input text-xs w-full" value="${d}">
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
  `;try{const i=await API.getWarehouses(!1),g=$("#rot-wh");g&&i.forEach(_=>{const o=document.createElement("option");o.value=_.id,o.textContent=_.name,g.appendChild(o)})}catch{}let C=[];const m=async()=>{var c;const i=$("#rot-report-results"),g=$("#btn-exp-rot"),_=$("#btn-print-rot"),o=$("#btn-gen-rot");if(!i)return;const k=getInputVal("rot-start-date"),u=getInputVal("rot-end-date"),h=getSelectVal("rot-wh");if(!k||!u)return showToast("Por favor selecciona las fechas de inicio y fin.","warning");o&&(o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Analizando...'),i.innerHTML=`
      <div class="p-12 text-center text-gray-500">
        <i class="fas fa-spinner fa-spin text-3xl text-blue-600 mb-3"></i>
        <p class="text-xs">Calculando flujos de inventario, costo de ventas e índices de permanencia...</p>
      </div>
    `;try{const[p,n,a]=await Promise.all([pb.listAll("products",{filter:'active=true && type="BIEN"',sort:"code"}),API.getInventoryStock(),API.getWarehouses(!1)]),e=h?n.filter(y=>y.warehouse_id===h):n,l=new Map;for(const y of e){const U=y.product_id;l.has(U)||l.set(U,{qty:0,costSum:0,costCount:0});const H=l.get(U);H.qty+=Number(y.qty_on_hand||0),Number(y.avg_cost||0)>0&&(H.costSum+=Number(y.avg_cost),H.costCount++)}let b=[];try{b=await pb.listAll("inventory_movement_lines",{filter:`movement_id.status = "applied" && movement_id.date >= "${k}"`,expand:"movement_id"})}catch(y){console.warn("Fallo filtro relacional en movement_lines, intentando fallback:",y),b=await pb.listAll("inventory_movement_lines",{expand:"movement_id"}).catch(()=>[])}const f=new Map;for(const y of b){const U=(c=y.expand)==null?void 0:c.movement_id;if(!U||U.status!=="applied")continue;const H=y.product_id;f.has(H)||f.set(H,{periodIn:0,periodOut:0,postIn:0,postOut:0,outCostSum:0});const T=f.get(H),P=Number(y.qty||0),z=Number(y.unit_cost||0),F=(U.date||"")>u;let G=!1,L=!1;h?U.mov_type==="TRASLADO"?U.dest_warehouse_id===h?G=!0:U.warehouse_id===h&&(L=!0):U.warehouse_id===h&&(G=U.mov_type==="ENTRADA"||U.mov_type==="AJUSTE_POSITIVO",L=U.mov_type==="SALIDA"||U.mov_type==="AJUSTE_NEGATIVO"):U.mov_type!=="TRASLADO"&&(G=U.mov_type==="ENTRADA"||U.mov_type==="AJUSTE_POSITIVO",L=U.mov_type==="SALIDA"||U.mov_type==="AJUSTE_NEGATIVO"),G?F?T.postIn+=P:T.periodIn+=P:L&&(F?T.postOut+=P:(T.periodOut+=P,T.outCostSum+=P*z))}const R=Math.max(1,Math.round((new Date(u).getTime()-new Date(k).getTime())/(1e3*60*60*24))+1);C=[];for(const y of p){const U=f.get(y.id)||{periodIn:0,periodOut:0,postIn:0,postOut:0,outCostSum:0},H=l.get(y.id)||{qty:0,costSum:0,costCount:0};let T=0;H.costCount>0?T=H.costSum/H.costCount:T=Number(y.cost_price||0),T=Math.round(T*100)/100;const P=H.qty-U.postIn+U.postOut,z=P-U.periodIn+U.periodOut,A=Math.max(0,(z+P)/2),F=Math.round(A*T*100)/100,G=U.periodOut,L=U.outCostSum>0?Math.round(U.outCostSum*100)/100:Math.round(G*T*100)/100;let w=0,V="0.00",M=0,B="—",O="";F>0?(w=L/F,V=fmtN(w),w>0&&(M=Math.round(R/w),B=`${M} días`)):L>0&&(w=99.9,V="Alta",M=0,B="0 días"),G===0?O="Sin movimiento (Estancado)":M<=30?O="Alta rotación: Monitorear reposición":M>30&&M<=90?O="Rotación saludable":M>90&&M<=180?O="Rotación lenta: Reducir compras":O="Exceso de stock: Liquidar excedente",C.push({id:y.id,sku:y.code||"",name:y.name||"",qtyInitial:z,qtyIn:U.periodIn,qtyOut:G,qtyFinal:P,cost:T,valOut:L,qtyAvg:A,valAvg:F,turnoverRate:w,turnoverStr:V,dsi:M,dsiStr:B,suggestion:O})}C.sort((y,U)=>U.turnoverRate-y.turnoverRate),window._lastTurnoverAnalysisData=C;const N=new Map(a.map(y=>[y.id,y.name]));window._lastTurnoverWhName=h?N.get(h):"Todas las Bodegas",window._lastTurnoverPeriod=`Desde ${k} hasta ${u} (${R} días)`,D(),g&&(g.disabled=!C.length),_&&(_.disabled=!C.length)}catch(p){i.innerHTML=`<div class="p-8 text-center text-red-500">Error: ${s(p.message)}</div>`}finally{o&&(o.disabled=!1,o.innerHTML='<i class="fas fa-arrows-spin"></i> Ejecutar Análisis')}},D=()=>{const i=$("#rot-report-results");if(!i)return;const g=(getInputVal("rot-search")||"").toLowerCase().trim(),_=g?C.filter(o=>o.sku.toLowerCase().includes(g)||o.name.toLowerCase().includes(g)):C;i.innerHTML=`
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
            ${_.length?_.map(o=>`
              <tr class="hover:bg-gray-50">
                <td class="p-2.5 font-mono text-blue-800 font-semibold">${s(o.sku)}</td>
                <td class="p-2.5 font-medium text-gray-800">${s(o.name)}</td>
                <td class="p-2.5 text-right text-gray-500">${fmtN(o.qtyInitial)}</td>
                <td class="p-2.5 text-right font-semibold text-gray-700">${fmtN(o.qtyOut)}</td>
                <td class="p-2.5 text-right font-bold text-gray-900">${fmt(o.valOut)}</td>
                <td class="p-2.5 text-right text-gray-500">${fmtN(o.qtyAvg)}</td>
                <td class="p-2.5 text-right font-bold text-blue-700">${o.turnoverStr}</td>
                <td class="p-2.5 text-right font-bold text-purple-700">${o.dsiStr}</td>
                <td class="p-2.5 text-xs text-gray-600">${s(o.suggestion)}</td>
              </tr>
            `).join(""):`
              <tr><td colspan="9" class="p-8 text-center text-gray-400">No hay datos de análisis para mostrar.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    `};(S=$("#btn-gen-rot"))==null||S.addEventListener("click",m),(E=$("#rot-search"))==null||E.addEventListener("input",()=>D()),(I=$("#btn-exp-rot"))==null||I.addEventListener("click",()=>{typeof window._exportReport=="function"&&window._exportReport("rotacion")}),(v=$("#btn-print-rot"))==null||v.addEventListener("click",()=>{typeof window._printReport=="function"&&window._printReport("rotacion")}),setTimeout(()=>m(),50)}function Gt(){return $("#report-view-modal")||$("#report-view")}function Bt(t,r){openModal(`<i class="fas fa-chart-column mr-2" style="color:#7C3AED"></i>${s(t)}`,'<div id="report-view-modal" class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando reporte...</div>','<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0),setTimeout(()=>{r()},0)}function Mt(t,r,d){return`
    <div class="bg-white rounded-2xl border p-4 hover:shadow-md hover:border-[#DDD6FE] transition-all cursor-pointer report-card-item flex flex-col justify-between" data-report-id="${s(t)}" style="border-color:#E2E8F0">
      <div>
        <h4 class="font-bold mb-1" style="color:#0D2137">${s(r)}</h4>
        <p class="text-sm mb-3" style="color:#6B7280">${s(d)}</p>
      </div>
      <div>
        <button type="button" class="btn btn-primary btn-sm pointer-events-auto" id="btn-report-${s(t)}" data-report-id="${s(t)}"><i class="fas fa-play mr-1"></i> Generar</button>
      </div>
    </div>`}async function ye(){const t=$t.bookType||localStorage.getItem("report_book_type")||"niif";if(!$t.accounts||!$t.saldos||$t.cachedSaldosBook!==t){const[r,d]=await Promise.all([API.getAccounts(!1),API.getAccountSaldos("",t)]);$t.accounts=r,$t.saldos=d,$t.cachedSaldosBook=t}return{accounts:$t.accounts,saldos:$t.saldos}}async function ke(){return $t.thirdParties||($t.thirdParties=await pb.listAll("third_parties",{sort:"name"})),$t.thirdParties}async function Ge(t=""){let r=t;if(!r){const C=["trial-to","ledger-to","diary-to","income-to","balance-to","exogena-to","audit-to","cartera-to","aux-date-to"];for(const m of C){const D=document.getElementById(m);if(D&&D.value){r=D.value;break}}}const d=$t.bookType||localStorage.getItem("report_book_type")||"niif";if(($t.cachedToDate!==r||$t.cachedLedgerBook!==d)&&($t.transactions=null,$t.txLines=null,$t.cachedToDate=r,$t.cachedLedgerBook=d),await ke(),!$t.transactions||!$t.txLines){let C='status="active"',m='tx_id.status="active"';r&&(C+=` && date <= "${r} 23:59:59"`,m+=` && tx_id.date <= "${r} 23:59:59"`),d==="niif"?(C+=' && book_type != "local"',m+=' && tx_id.book_type != "local"'):d==="local"&&(C+=' && book_type != "niif"',m+=' && tx_id.book_type != "niif"');const[D,S]=await Promise.all([pb.listAll("transactions",{sort:"-id",expand:"tx_type_id,third_party_id",filter:C}),pb.listAll("tx_lines",{sort:"id",expand:"account_id,tx_id",filter:m})]);$t.transactions=D,$t.txLines=S}return{transactions:$t.transactions,txLines:$t.txLines,thirdParties:$t.thirdParties}}function ga(t,r){const d={1:0,2:0,3:0,4:0,5:0,6:0,7:0};for(const C of t){const m=(C.code||"").charAt(0);d[m]=(d[m]||0)+Number(r[C.id]||0)}return d}async function ft(t,r=""){for(const d of t)try{const C=await API.getSetting(d);if(C)return C}catch{}return r}function Ae(t){const r=Number(t||0);return r<0?{text:`(${fmt(Math.abs(r))})`,isNegative:!0}:{text:fmt(r),isNegative:!1}}function Ne(t){const r=Number(t||0);return r<0?`-${fmt(Math.abs(r))}`:fmt(r)}function fe(t){const r=Number(t||0),d=Ae(r);return r<0?{text:d.text,color:"#B91C1C"}:r>0?{text:d.text,color:"#166534"}:{text:d.text,color:"#6B7280"}}function Pt(t,r){const d=Number(t||0),C=Number(r||0);if(!C||C===0)return{pct:0,text:"—",barWidth:0};const m=d/Math.abs(C)*100,D=Math.min(100,Math.max(0,Math.abs(m)));return{pct:m,text:`${m<0?"-":""}${Math.abs(m).toLocaleString("es-CO",{minimumFractionDigits:1,maximumFractionDigits:1})}%`,barWidth:D}}function oe(t,r){const d=Number(t||0),C=Number(r||0),m=d-C,D=fe(m);let S=0,E="0.0%",I='<span class="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-500 border border-gray-200"><i class="fas fa-minus text-xxs mr-1"></i>0.0%</span>';return C===0?d===0?(S=0,E="0.0%"):(S=d>0?100:-100,E=d>0?"+100.0%":"-100.0%",I=`<span class="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded ${d>0?"bg-emerald-100 text-emerald-800":"bg-rose-100 text-rose-800"}">${d>0?"▲ Nuevo (+100%)":"▼ Saldo 0 (-100%)"}</span>`):(S=(d-C)/Math.abs(C)*100,E=`${S>0?"+":""}${S.toLocaleString("es-CO",{minimumFractionDigits:1,maximumFractionDigits:1})}%`,S>.05?I=`<span class="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200"><i class="fas fa-arrow-trend-up text-xxs mr-1"></i>${E}</span>`:S<-.05?I=`<span class="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200"><i class="fas fa-arrow-trend-down text-xxs mr-1"></i>${E}</span>`:I='<span class="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-500 border border-gray-200"><i class="fas fa-minus text-xxs mr-1"></i>0.0%</span>'),{diff:m,pct:S,diffFmt:D,pctFmt:E,badgeHtml:I}}function re(){var r;const t=(r=window.jspdf)==null?void 0:r.jsPDF;return typeof t!="function"?(showToast("No se pudo inicializar el generador PDF.","error"),null):t}function Q(t){return Number(t||0).toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2})}function ct(t){const r=Number(t||0),d=Q(Math.abs(r));return r<0?`-${d}`:d}let Me=null,Re=null;async function ha(t){const r=t!==void 0?t:localStorage.getItem("active_branch_id")||"TODAS";if(!r||r==="TODAS"||r==="ALL")return"Todas las sucursales";try{Me||(Me=await pb.listAll("branches",{ignoreBranch:!0}).catch(()=>[]));const d=Me.find(C=>C.id===r);if(d)return d.code?`${d.code} - ${d.name}`:d.name}catch{}return r}async function ya(t){const r=t!==void 0?t:localStorage.getItem("active_cost_center_id")||"TODOS";if(!r||r==="TODOS"||r==="ALL")return"Todos los centros de costo";try{Re||(Re=await pb.listAll("cost_centers").catch(()=>[]));const d=Re.find(C=>C.id===r);if(d)return d.code?`${d.code} - ${d.name}`:d.name}catch{}return r}function va(t){const r=t!==void 0?t:localStorage.getItem("active_branch_id")||"TODAS";if(!r||r==="TODAS"||r==="ALL")return"Todas las sucursales";if(Me){const d=Me.find(C=>C.id===r);if(d)return d.code?`${d.code} - ${d.name}`:d.name}return r}function $a(t){const r=t!==void 0?t:localStorage.getItem("active_cost_center_id")||"TODOS";if(!r||r==="TODOS"||r==="ALL")return"Todos los centros de costo";if(Re){const d=Re.find(C=>C.id===r);if(d)return d.code?`${d.code} - ${d.name}`:d.name}return r}window.getScopeBranchNameSync=va;window.getScopeCostCenterNameSync=$a;async function Kt(t){var c,p;const[r,d,C,m,D,S,E,I,v]=await Promise.all([API.getSetting("company_name").catch(()=>""),API.getSetting("company_nit").catch(()=>""),API.getSetting("company_dv").catch(()=>""),API.getSetting("company_address").catch(()=>""),API.getSetting("company_city").catch(()=>""),API.getSetting("company_country").catch(()=>""),API.getSetting("software_name").catch(()=>""),ha(t==null?void 0:t.branchId),ya(t==null?void 0:t.costCenterId)]);let i=String(r||"").trim();if(!i||i.toUpperCase()==="EMPRESA")try{const n=JSON.parse(localStorage.getItem("gravy_active_company")||"{}");n.company_name&&(i=String(n.company_name).trim())}catch{}(!i||i.toUpperCase()==="EMPRESA")&&(i=String(localStorage.getItem("active_company_name")||localStorage.getItem("company_name")||window.COMPANY_NAME_CACHE||"EMPRESA").trim());let g=String(d||"").trim();const _=String(C||"").trim();if(g&&_&&!g.includes("-")&&(g=`${g}-${_}`),!g||g==="N/A")try{const n=JSON.parse(localStorage.getItem("gravy_active_company")||"{}");(n.company_nit||n.nit)&&(g=String(n.company_nit||n.nit).trim())}catch{}(!g||g==="N/A")&&(g=String(localStorage.getItem("active_company_nit")||localStorage.getItem("company_nit")||window.COMPANY_NIT_CACHE||"").trim());let o=[m,D,S].map(n=>String(n||"").trim()).filter(Boolean).join(" / ");if(!o)try{const n=JSON.parse(localStorage.getItem("gravy_active_company")||"{}");n.company_address&&(o=String(n.company_address).trim())}catch{}o||(o=String(localStorage.getItem("active_company_address")||localStorage.getItem("company_address")||window.COMPANY_ADDRESS_CACHE||"").trim()),typeof window.syncActiveCompanyCache=="function"&&window.syncActiveCompanyCache({companyName:i,companyNit:g,companyAddress:o}),o||(o="Dirección no configurada");const k=window.pb||(typeof pb<"u"?pb:null),u=(k==null?void 0:k.currentUser)||((c=window.API)==null?void 0:c.currentUser)||((p=k==null?void 0:k.authStore)==null?void 0:p.model);let h="";if(u&&(h=String(u.full_name||u.name||u.username||u.email||"").trim()),!h||h.toLowerCase()==="usuario")try{const n=JSON.parse(localStorage.getItem("pb_user")||"null");n&&(h=String(n.full_name||n.name||n.username||n.email||"").trim())}catch{}return(!h||h.toLowerCase()==="usuario")&&(h=String(sessionStorage.getItem("user_name")||localStorage.getItem("user_name")||localStorage.getItem("hub_user_name")||"").trim()),h||(h="Usuario"),{companyName:i,companyNit:g||"N/A",companyAddress:o,softwareName:String(E||"GRAVY v2.0").trim(),userName:h,branchName:I,costCenterName:v,generatedAt:new Date().toLocaleString("es-CO")}}const _a=`La copropiedad {empresa} con NIT {nit}, es una entidad sin ánimo de lucro constituida conforme a las leyes colombianas. Su objeto social principal consiste en la administración correcta y eficaz de los bienes y servicios comunes del conjunto, velando por el interés común de los propietarios.

Bases de preparación: Los estados financieros han sido preparados de acuerdo con el marco técnico normativo para los preparadores de información financiera que conforman el Grupo 3 (o Grupo 2 de NIIF para PYMES según corresponda), bajo el Decreto 2420 de 2015 y sus modificaciones reglamentarias.

Periodo contable: Las cifras presentadas corresponden al mes de corte {periodo} y se presentan de forma comparativa.`,wa=`Las principales políticas y prácticas contables aplicadas en la preparación de estos estados financieros son:

1. Base de medición: Costo histórico.
2. Moneda funcional y de presentación: Pesos colombianos (COP).
3. Efectivo y equivalentes: Incluye fondos en caja general, cajas menores y depósitos a la vista en entidades bancarias de disponibilidad inmediata.
4. Propiedades, planta y equipo: Se miden al costo histórico menos depreciación acumulada. Las vidas útiles estimadas son acordes al reglamento de propiedad horizontal y políticas vigentes.
5. Reconocimiento de ingresos y gastos: Se reconocen por el método de causación o devengo.
6. Juicios y estimaciones de la gerencia: Evaluaciones continuas basadas en la experiencia histórica para estimación de cartera de difícil cobro o provisiones de imprevistos.`;async function bo(t,r){const d=await Kt(),C=d.companyName||"________________________",m=d.companyNit||"________________________";let D=r;try{const S=Number(r.slice(0,4)),E=Number(r.slice(5,7)),I=new Date(S,E-1,1);Number.isNaN(I.getTime())||(D=`${["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][E-1]} de ${S}`)}catch{}return t.replace(/{empresa}/g,C).replace(/{nit}/g,m).replace(/{periodo}/g,D)}function Qe(t,r,d,C){const m=[];for(const S of t){const E=String(S.code||"");if(!C.some(_=>E.startsWith(_)))continue;const I=Number(S.level||1);if(I!==3&&I!==4)continue;let v=Number(r[S.id]||0),i=Number(d[S.id]||0);for(const _ of t)String(_.code||"").startsWith(E)&&_.id!==S.id&&(v+=Number(r[_.id]||0),i+=Number(d[_.id]||0));if(Math.abs(v)<.01&&Math.abs(i)<.01)continue;const g=E.charAt(0);(g==="2"||g==="3"||g==="4")&&(v=-v,i=-i),m.push({code:E,name:S.name||E,now:v,cmp:i,variation:v-i})}return m.sort((S,E)=>S.code.localeCompare(E.code))}function le(t,r,d){const C=t.internal.pageSize.getWidth(),m=24,D=C-24,S=String((d==null?void 0:d.title)||"").trim(),E=Array.isArray(d==null?void 0:d.subtitles)?d.subtitles:[];t.setFont("helvetica","bold"),t.setFontSize(10),t.setTextColor(13,33,55),t.text(r.companyName,m,20),t.setFont("helvetica","normal"),t.setFontSize(8),t.setTextColor(100,100,100);const I=r.companyNit?String(r.companyNit).toUpperCase().startsWith("NIT")?r.companyNit:`NIT: ${r.companyNit}`:"NIT: N/A";return t.text(I,m,30),t.text(r.companyAddress,m,40),t.setFont("helvetica","bold"),t.setFontSize(11),t.setTextColor(13,33,55),t.text(S,C/2,20,{align:"center"}),t.setFont("helvetica","normal"),t.setFontSize(8),t.setTextColor(80,80,80),E.slice(0,3).forEach((v,i)=>{t.text(String(v||""),C/2,30+i*10,{align:"center"})}),t.setFont("helvetica","normal"),t.setFontSize(8),t.setTextColor(100,100,100),t.text(r.softwareName,D,20,{align:"right"}),t.text(`Usuario: ${r.userName}`,D,30,{align:"right"}),t.text(`Sucursal: ${r.branchName}`,D,40,{align:"right"}),t.text(`C. Costo: ${r.costCenterName}`,D,50,{align:"right"}),t.text(`Impreso: ${r.generatedAt}`,D,60,{align:"right"}),t.setDrawColor(180,180,180),t.setLineWidth(.5),t.line(m,68,D,68),{marginLeft:m,marginRight:D,startY:76}}function te(t,r){const d=t.internal.pageSize.getWidth(),C=t.internal.pageSize.getHeight();t.setFont("helvetica","normal"),t.setFontSize(7),t.setTextColor(120,120,120),t.text("Reporte generado por GRAVY",24,C-10),t.text(`Pagina ${r}`,d-24,C-10,{align:"right"})}function Ca(t,r){const d=new Date(`${t}T00:00:00`),C=new Date(`${r}T00:00:00`);if(Number.isNaN(d.getTime())||Number.isNaN(C.getTime()))return 0;const m=C.getTime()-d.getTime();return Math.max(0,Math.floor(m/864e5))}function Ea(t,r){const d=new Date(`${t}T00:00:00`),C=new Date(`${r}T00:00:00`);return Number.isNaN(d.getTime())||Number.isNaN(C.getTime())?0:Math.floor((C.getTime()-d.getTime())/864e5)}function Sa(t,r){const d=new Date(`${t}T00:00:00`);return d.setDate(d.getDate()+Number(r||0)),window.getColombiaDateStr(d)}function Ta(t){return t<0?"por_vencer":t<=30?"b0_30":t<=60?"b31_60":t<=90?"b61_90":"b90p"}async function je({mode:t="cxc",asOfDate:r=todayStr(),thirdType:d="",sellerId:C="",accountCodes:m=""}={}){const D=$e(),S=`${t}|${r}|${d}|${C}|${m}|${D}`;if($t.portfolioCache[S])return $t.portfolioCache[S];const E=await pb.send(`/api/gravy/report-portfolio-aging?mode=${t}&asOfDate=${r}&thirdType=${encodeURIComponent(d)}&sellerId=${encodeURIComponent(C)}&accountCodes=${encodeURIComponent(m)}${D}`,{method:"GET"});return $t.portfolioCache[S]=E||[],E||[]}async function Na({mode:t="cxc",asOfDate:r=todayStr(),sellerId:d="",accountCodes:C=""}={}){return je({mode:t,asOfDate:r,thirdType:"",sellerId:d,accountCodes:C})}async function Ze(t){var v,i,g;const r=Gt();if(!r)return;const d=t==="cxc",C=d?"Saldos de Cuentas por Cobrar":"Saldos de Cuentas por Pagar",m=d?"CLIENTE":"PROVEEDOR",D=d?"clientes":"proveedores";r.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">${s(C)}</h4>
      <div class="grid grid-cols-1 md:grid-cols-5 gap-3">
        <div class="form-group">
          <label class="form-label">Corte</label>
          <input id="bal-cutoff" type="date" class="form-input" value="${todayStr()}">
        </div>
        <div class="form-group">
          <label class="form-label">Tipo de tercero</label>
          <select id="bal-third-type" class="form-input">
            <option value="">Todos</option>
            <option value="CLIENTE" ${m==="CLIENTE"?"selected":""}>Cliente</option>
            <option value="PROVEEDOR" ${m==="PROVEEDOR"?"selected":""}>Proveedor</option>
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
      <p class="text-xs mt-3" style="color:#6B7280">Reporte de saldo abierto por documento de cruce, agrupado por tercero y cuenta (${s(D)}).</p>
    </div>
    <div id="bal-results" class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-calendar-days mr-2"></i>Selecciona filtros y pulsa Generar.
    </div>`;let S=[],E=[];const I=async()=>{const _=$("#bal-results");if(!_)return;const o=getInputVal("bal-cutoff"),k=getSelectVal("bal-third-type");if(!o)return showToast("Selecciona la fecha de corte.","warning");_.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando reporte...</div>';try{const u=await je({mode:t,asOfDate:o,thirdType:k});if(!u.length){_.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF">No hay saldos abiertos para los filtros seleccionados.</div>',S=[],E=[],$("#btn-exp-bal")&&($("#btn-exp-bal").disabled=!0),$("#btn-pdf-bal")&&($("#btn-pdf-bal").disabled=!0);return}const h=new Map;for(const a of u){const e=`${a.third_id}|${a.account_id}`;h.has(e)||h.set(e,{third_name:a.third_name,third_doc:a.third_doc,third_type:a.third_type,account_code:a.account_code,account_name:a.account_name,docs_count:0,open_total:0,max_days:0});const l=h.get(e);l.docs_count+=1,l.open_total+=Number(a.open||0),l.max_days=Math.max(l.max_days,Number(a.days||0))}const c=[...h.values()].sort((a,e)=>{const l=`${a.third_name}|${a.account_code}`,b=`${e.third_name}|${e.account_code}`;return l.localeCompare(b)}),p=c.reduce((a,e)=>a+Number(e.open_total||0),0),n=c.reduce((a,e)=>a+Number(e.docs_count||0),0);_.innerHTML=`
        <div class="p-4 border-b flex flex-wrap items-center justify-between gap-3" style="border-color:#F3F4F6">
          <p class="text-sm" style="color:#6B7280">Terceros/cuentas: <strong>${fmtN(c.length)}</strong> · Documentos: <strong>${fmtN(n)}</strong> · Saldo abierto: <strong>${fmt(p)}</strong></p>
        </div>
        <div class="overflow-x-auto" style="max-height:460px">
          <table class="data-table">
            <thead><tr><th>Tercero</th><th>Cuenta</th><th># Docs</th><th>Antigüedad máx. (días)</th><th>Saldo abierto</th></tr></thead>
            <tbody>
              ${c.map(a=>`<tr>
                <td>${s(a.third_doc?`${a.third_doc} - ${a.third_name}`:a.third_name)}</td>
                <td>${s(a.account_code)} - ${s(a.account_name)}</td>
                <td>${fmtN(a.docs_count)}</td>
                <td>${fmtN(a.max_days)}</td>
                <td class="font-semibold" style="color:${d?"#065F46":"#1E3A8A"}">${fmt(a.open_total)}</td>
              </tr>`).join("")}
            </tbody>
            <tfoot><tr><td colspan="4" class="font-bold">Total saldo abierto</td><td class="font-bold">${fmt(p)}</td></tr></tfoot>
          </table>
        </div>`,S=c.map(a=>({tercero:a.third_name,documento:a.third_doc,tipo_tercero:a.third_type,cuenta_codigo:a.account_code,cuenta_nombre:a.account_name,documentos:a.docs_count,antiguedad_max_dias:a.max_days,saldo_abierto:a.open_total})),E=c.map(a=>({...a})),$("#btn-exp-bal")&&($("#btn-exp-bal").disabled=!S.length),$("#btn-pdf-bal")&&($("#btn-pdf-bal").disabled=!E.length)}catch(u){_.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(u.message)}</div>`,S=[],E=[],$("#btn-exp-bal")&&($("#btn-exp-bal").disabled=!0),$("#btn-pdf-bal")&&($("#btn-pdf-bal").disabled=!0)}};(v=$("#btn-gen-bal"))==null||v.addEventListener("click",I),(i=$("#btn-exp-bal"))==null||i.addEventListener("click",()=>{S.length&&exportToExcel(S,[{key:"tercero",label:"Tercero"},{key:"documento",label:"Documento"},{key:"cuenta_codigo",label:"Código cuenta"},{key:"cuenta_nombre",label:"Nombre cuenta"},{key:"documentos",label:"# Documentos"},{key:"antiguedad_max_dias",label:"Antigüedad máx. (días)"},{key:"saldo_abierto",label:"Saldo abierto"}],t==="cxc"?"saldos_cuentas_por_cobrar":"saldos_cuentas_por_pagar")}),(g=$("#btn-pdf-bal"))==null||g.addEventListener("click",async()=>{if(E.length)try{const _=re();if(!_)return;const o=getInputVal("bal-cutoff")||todayStr(),k=getSelectVal("bal-third-type")||"TODOS",u=await Kt(),h=new _({orientation:"portrait",unit:"pt",format:"letter"}),c=le(h,u,{title:C,subtitles:[`Corte: ${o}`,`Tipo de tercero: ${k}`]}),p=E.reduce((e,l)=>e+Number(l.open_total||0),0),n=E.reduce((e,l)=>e+Number(l.docs_count||0),0),a=E.map(e=>[e.third_doc?`${e.third_doc} - ${e.third_name}`:e.third_name,`${e.account_code} - ${e.account_name}`.trim(),fmtN(e.docs_count),fmtN(e.max_days),Q(e.open_total||0)]);a.push(["TOTAL","",fmtN(n),"",Q(p)]),h.autoTable({startY:c.startY,head:[["Tercero","Cuenta","# Docs","Antiguedad max. (dias)","Saldo abierto"]],body:a,theme:"plain",margin:{top:c.startY,left:c.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.2,textColor:[55,55,55],cellPadding:2.4,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:7.3,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:170},1:{cellWidth:195},2:{cellWidth:56,halign:"right"},3:{cellWidth:63,halign:"right"},4:{cellWidth:80,halign:"right"}},didParseCell:e=>{if(e.section!=="body")return;e.row.index===a.length-1&&(e.cell.styles.fontStyle="bold",e.cell.styles.fillColor=[236,236,236],e.cell.styles.textColor=[13,33,55],e.cell.styles.lineWidth={top:.2},e.cell.styles.lineColor=[13,33,55])},didDrawPage:e=>te(h,e.pageNumber)}),h.save(`${t==="cxc"?"saldos_cuentas_por_cobrar":"saldos_cuentas_por_pagar"}_${o}.pdf`)}catch(_){showToast(`Error al generar PDF: ${_.message}`,"error")}})}async function _o(){var h,c,p;const t=Gt();if(!t)return;let r=[],d=[];try{const[n,a]=await Promise.all([pb.listAll("third_parties",{filter:'type="EMPLEADO" || type="VENDEDOR"',sort:"name",fields:"id,name,doc_number"}).catch(()=>[]),API.getAccounts(!0).catch(()=>[])]);r=n||[],d=(a||[]).filter(e=>e.maneja_cruce===1||e.maneja_cruce===!0||e.maneja_cruce==="1"),d.sort((e,l)=>String(e.code||"").localeCompare(String(l.code||"")))}catch{}t.innerHTML=`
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
                ${d.map(n=>`
                  <label class="flex items-center gap-2 p-1.5 rounded hover:bg-gray-100 cursor-pointer age-acc-item" data-code="${s(n.code)}" data-name="${s(n.name)}">
                    <input type="checkbox" class="age-acc-cb rounded" value="${s(n.code)}" />
                    <span class="font-mono text-gray-700 font-semibold">${s(n.code)}</span>
                    <span class="truncate text-gray-600">${s(n.name)}</span>
                  </label>
                `).join("")}
                ${d.length?"":'<div class="text-gray-400 p-2 text-center">No hay cuentas con cruce configuradas</div>'}
              </div>
            </div>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Vendedor / Asesor</label>
          <select id="age-seller" class="form-input">
            <option value="">Todos los vendedores</option>
            <option value="sin_vendedor">Sin vendedor asignado</option>
            ${r.map(n=>`<option value="${s(n.id)}">${s(n.name)}${n.doc_number?` (${s(n.doc_number)})`:""}</option>`).join("")}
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
    </div>`;const C=$("#age-accounts-wrap"),m=$("#age-acc-btn"),D=$("#age-acc-panel"),S=$("#age-acc-label"),E=$("#age-acc-badge"),I=$("#age-acc-search"),v=$("#age-acc-select-all"),i=$("#age-acc-clear"),g=()=>{const n=Array.from(t.querySelectorAll(".age-acc-cb:checked"));if(n.length===0)S&&(S.textContent="Todas según tipo de cartera"),E&&(E.classList.add("hidden"),E.textContent="");else if(n.length===1){const a=n[0].value,e=d.find(l=>l.code===a);S&&(S.textContent=e?`${a} - ${e.name}`:a),E&&(E.classList.remove("hidden"),E.textContent="1 sel.")}else S&&(S.textContent=`${n.length} cuentas seleccionadas`),E&&(E.classList.remove("hidden"),E.textContent=`${n.length} sel.`)};m&&D&&(m.addEventListener("click",n=>{n.stopPropagation(),D.classList.toggle("hidden"),!D.classList.contains("hidden")&&I&&I.focus()}),document.addEventListener("click",n=>{C&&!C.contains(n.target)&&D.classList.add("hidden")})),I&&I.addEventListener("input",()=>{const n=I.value.toLowerCase().trim();t.querySelectorAll(".age-acc-item").forEach(e=>{const l=(e.getAttribute("data-code")||"").toLowerCase(),b=(e.getAttribute("data-name")||"").toLowerCase();!n||l.includes(n)||b.includes(n)?e.classList.remove("hidden"):e.classList.add("hidden")})}),t.querySelectorAll(".age-acc-cb").forEach(n=>{n.addEventListener("change",g)}),v&&v.addEventListener("click",n=>{n.preventDefault(),Array.from(t.querySelectorAll(".age-acc-item:not(.hidden) .age-acc-cb")).forEach(e=>e.checked=!0),g()}),i&&i.addEventListener("click",n=>{n.preventDefault(),Array.from(t.querySelectorAll(".age-acc-cb")).forEach(e=>e.checked=!1),g()});let _=[],o=[],k={};const u=async()=>{const n=$("#aging-results");if(!n)return;const a=getInputVal("age-cutoff"),e=getSelectVal("age-mode")||"cxc",l=getSelectVal("age-seller")||"";if(!a)return showToast("Selecciona la fecha de corte.","warning");n.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando cartera por edades...</div>';try{const b=Array.from(t.querySelectorAll(".age-acc-cb:checked")),f=b.map(F=>F.value.trim()).join(","),R=await Na({mode:e,asOfDate:a,sellerId:l,accountCodes:f});if(!R.length){n.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF">No hay cartera abierta para los filtros seleccionados.</div>',_=[],o=[],$("#btn-exp-aging")&&($("#btn-exp-aging").disabled=!0),$("#btn-pdf-aging")&&($("#btn-pdf-aging").disabled=!0);return}const N=R.map(F=>{const L=F.bucket==="saldo_a_favor"?Math.abs(Number(F.open||0)):0;return{tercero:F.third_name,documento_tercero:F.third_doc,vendedor:F.seller_name||"Sin Vendedor",vendedor_doc:F.seller_doc||"",vendedor_id:F.seller_id||"",cuenta_id:F.account_id,cuenta:`${F.account_code} - ${F.account_name}`.trim(),cuenta_code:F.account_code,documento_cruce:F.doc_ref,fecha_documento:F.doc_date,plazo_dias:Number(F.payment_days||0),vencimiento:F.due_date,expired_days:Number(F.expired_days||0),saldo_a_favor:L,por_vencer:F.bucket==="por_vencer"?Number(F.open||0):0,de_0_a_30:F.bucket==="b0_30"?Number(F.open||0):0,de_31_a_60:F.bucket==="b31_60"?Number(F.open||0):0,de_61_a_90:F.bucket==="b61_90"?Number(F.open||0):0,mayor_a_90:F.bucket==="b90p"?Number(F.open||0):0,total:Number(F.open||0)}}).sort((F,G)=>{const L=`${F.cuenta_code}|${F.tercero}|${F.fecha_documento}|${F.documento_cruce}`,w=`${G.cuenta_code}|${G.tercero}|${G.fecha_documento}|${G.documento_cruce}`;return L.localeCompare(w)}),y=N.reduce((F,G)=>(F.saldo_a_favor+=G.saldo_a_favor,F.por_vencer+=G.por_vencer,F.de_0_a_30+=G.de_0_a_30,F.de_31_a_60+=G.de_31_a_60,F.de_61_a_90+=G.de_61_a_90,F.mayor_a_90+=G.mayor_a_90,F.total+=G.total,F),{saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0}),U=e==="cxc"?"Clientes (CxC)":"Proveedores (CxP)",H=r.find(F=>F.id===l),T=l==="sin_vendedor"?"Sin Vendedor Asignado":H?H.name:"Todos los Vendedores",P=new Map;for(const F of N)P.has(F.cuenta)||P.set(F.cuenta,[]),P.get(F.cuenta).push(F);const z=[];for(const[F,G]of P){z.push(`<tr style="background:#F0F4F8">
            <td colspan="13" style="font-weight:600;padding:5px 10px;font-size:12px;color:#0D2137;border-top:1px solid #D1D5DB">
              <i class="fas fa-bookmark mr-1" style="color:#E87D1E"></i>${s(F)}
            </td>
          </tr>`);let L={saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};const w=new Map;for(const V of G){const M=V.tercero;w.has(M)||w.set(M,[]),w.get(M).push(V)}for(const[V,M]of w){let B={saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};for(const O of M){const K=O.saldo_a_favor>0?"#2563EB":O.expired_days<0?"#059669":O.expired_days<=30?"#D97706":"#EF4444";z.push(`<tr>
              <td>${s(O.documento_tercero?`${O.documento_tercero} - ${O.tercero}`:O.tercero)}</td>
              <td><span class="badge badge-gray text-xs" style="white-space:nowrap"><i class="fas fa-user-tag mr-1" style="color:#0D9488"></i>${s(O.vendedor)}</span></td>
              <td><span class="font-mono">${s(O.documento_cruce)}</span></td>
              <td>${s(O.fecha_documento)}</td>
              <td style="text-align:right">${fmtN(O.plazo_dias)}</td>
              <td>${s(O.vencimiento)}</td>
              <td style="color:#2563EB;font-weight:${O.saldo_a_favor>0?"600":"400"}">${O.saldo_a_favor>0?`-${fmt(O.saldo_a_favor)}`:fmt(0)}</td>
              <td style="color:${K};font-weight:${O.por_vencer>0?"600":"400"}">${fmt(O.por_vencer)}</td>
              <td>${fmt(O.de_0_a_30)}</td>
              <td>${fmt(O.de_31_a_60)}</td>
              <td>${fmt(O.de_61_a_90)}</td>
              <td>${fmt(O.mayor_a_90)}</td>
              <td class="font-semibold" style="color:#0D2137">${fmt(O.total)}</td>
            </tr>`),B.saldo_a_favor+=O.saldo_a_favor,B.por_vencer+=O.por_vencer,B.de_0_a_30+=O.de_0_a_30,B.de_31_a_60+=O.de_31_a_60,B.de_61_a_90+=O.de_61_a_90,B.mayor_a_90+=O.mayor_a_90,B.total+=O.total}z.push(`<tr style="background:#F9FAFB">
            <td colspan="6" class="font-semibold text-xs" style="padding-left: 20px; color:#4B5563">Subtotal ${s(V)}</td>
            <td class="font-semibold text-xs text-right" style="color:#2563EB">${B.saldo_a_favor>0?`-${fmt(B.saldo_a_favor)}`:fmt(0)}</td>
            <td class="font-semibold text-xs text-right" style="color:#059669">${fmt(B.por_vencer)}</td>
            <td class="font-semibold text-xs text-right" style="color:#4B5563">${fmt(B.de_0_a_30)}</td>
            <td class="font-semibold text-xs text-right" style="color:#4B5563">${fmt(B.de_31_a_60)}</td>
            <td class="font-semibold text-xs text-right" style="color:#4B5563">${fmt(B.de_61_a_90)}</td>
            <td class="font-semibold text-xs text-right" style="color:#4B5563">${fmt(B.mayor_a_90)}</td>
            <td class="font-semibold text-xs text-right" style="color:#1F2937">${fmt(B.total)}</td>
          </tr>`),L.saldo_a_favor+=B.saldo_a_favor,L.por_vencer+=B.por_vencer,L.de_0_a_30+=B.de_0_a_30,L.de_31_a_60+=B.de_31_a_60,L.de_61_a_90+=B.de_61_a_90,L.mayor_a_90+=B.mayor_a_90,L.total+=B.total}z.push(`<tr style="background:#FDF6E3">
            <td colspan="6" class="font-bold">Subtotal Cuenta ${s(F)}</td>
            <td class="font-bold" style="color:#2563EB">${L.saldo_a_favor>0?`-${fmt(L.saldo_a_favor)}`:fmt(0)}</td>
            <td class="font-bold" style="color:#059669">${fmt(L.por_vencer)}</td>
            <td class="font-bold">${fmt(L.de_0_a_30)}</td>
            <td class="font-bold">${fmt(L.de_31_a_60)}</td>
            <td class="font-bold">${fmt(L.de_61_a_90)}</td>
            <td class="font-bold">${fmt(L.mayor_a_90)}</td>
            <td class="font-bold" style="color:#0D2137">${fmt(L.total)}</td>
          </tr>`)}n.innerHTML=`
        <div class="p-4 border-b" style="border-color:#F3F4F6">
          <p class="text-sm" style="color:#6B7280">Cartera: <strong>${s(U)}</strong> · Vendedor: <strong>${s(T)}</strong> · Corte: <strong>${s(a)}</strong> · Documentos: <strong>${fmtN(N.length)}</strong> · Total Neto: <strong>${fmt(y.total)}</strong></p>
        </div>
        <div class="overflow-x-auto" style="max-height:480px">
          <table class="data-table">
            <thead><tr>
              <th>Tercero</th><th>Vendedor</th><th>Doc. Cruce</th><th>Fecha Doc.</th>
              <th style="text-align:right">Plazo</th><th>Vencimiento</th>
              <th style="color:#2563EB">Saldo a Favor</th><th>Por Vencer</th><th>0-30 días</th><th>31-60 días</th><th>61-90 días</th><th>Más de 90</th><th>Total</th>
            </tr></thead>
            <tbody>${z.join("")}</tbody>
            <tfoot>
              <tr>
                <td colspan="6" class="font-bold">Total general</td>
                <td class="font-bold" style="color:#2563EB">${y.saldo_a_favor>0?`-${fmt(y.saldo_a_favor)}`:fmt(0)}</td>
                <td class="font-bold" style="color:#059669">${fmt(y.por_vencer)}</td>
                <td class="font-bold">${fmt(y.de_0_a_30)}</td>
                <td class="font-bold">${fmt(y.de_31_a_60)}</td>
                <td class="font-bold">${fmt(y.de_61_a_90)}</td>
                <td class="font-bold">${fmt(y.mayor_a_90)}</td>
                <td class="font-bold">${fmt(y.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>`,_=N.map(F=>({...F})),o=N.map(F=>({...F}));const A=b.length?`${b.length} cuenta(s) filtrada(s)`:"";k={asOfDate:a,mode:e,carteraLabel:U,sellerLabel:T,accountLabel:A},$("#btn-exp-aging")&&($("#btn-exp-aging").disabled=!_.length),$("#btn-pdf-aging")&&($("#btn-pdf-aging").disabled=!o.length)}catch(b){n.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(b.message)}</div>`,_=[],o=[],$("#btn-exp-aging")&&($("#btn-exp-aging").disabled=!0),$("#btn-pdf-aging")&&($("#btn-pdf-aging").disabled=!0)}};(h=$("#btn-gen-aging"))==null||h.addEventListener("click",u),(c=$("#btn-exp-aging"))==null||c.addEventListener("click",()=>{_.length&&exportToExcel(_,[{key:"tercero",label:"Tercero"},{key:"documento_tercero",label:"Documento tercero"},{key:"vendedor",label:"Vendedor / Asesor"},{key:"cuenta",label:"Cuenta"},{key:"documento_cruce",label:"Doc. Cruce"},{key:"fecha_documento",label:"Fecha documento"},{key:"plazo_dias",label:"Plazo (días)"},{key:"vencimiento",label:"Vencimiento"},{key:"saldo_a_favor",label:"Saldo a Favor"},{key:"por_vencer",label:"Por Vencer"},{key:"de_0_a_30",label:"0-30 días"},{key:"de_31_a_60",label:"31-60 días"},{key:"de_61_a_90",label:"61-90 días"},{key:"mayor_a_90",label:"Más de 90 días"},{key:"total",label:"Total"}],`cartera_por_edades_${k.mode||"cxc"}`)}),(p=$("#btn-pdf-aging"))==null||p.addEventListener("click",async()=>{if(o.length)try{const n=re();if(!n)return;const{asOfDate:a,carteraLabel:e,sellerLabel:l}=k,b=o.reduce((F,G)=>(F.saldo_a_favor+=Number(G.saldo_a_favor||0),F.por_vencer+=Number(G.por_vencer||0),F.de_0_a_30+=Number(G.de_0_a_30||0),F.de_31_a_60+=Number(G.de_31_a_60||0),F.de_61_a_90+=Number(G.de_61_a_90||0),F.mayor_a_90+=Number(G.mayor_a_90||0),F.total+=Number(G.total||0),F),{saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0}),f=await Kt(),R=new n({orientation:"landscape",unit:"pt",format:"letter"}),N=le(R,f,{title:"Cartera por Edades",subtitles:[`Corte: ${a}`,`Cartera: ${e}`,`Vendedor: ${l||"Todos los Vendedores"}`,k.accountLabel?`Cuentas: ${k.accountLabel}`:""].filter(Boolean)}),y=[],U=new Map;for(const F of o)U.has(F.cuenta)||U.set(F.cuenta,[]),U.get(F.cuenta).push(F);const H=new Set,T=new Set,P=new Set;let z=0;const A=U.size>1;for(const[F,G]of U){A&&(y.push([{content:F,colSpan:13,styles:{fontStyle:"bold",fillColor:[235,240,248],textColor:[13,33,55]}}]),H.add(z++));const L=new Map;for(const V of G){const M=V.tercero;L.has(M)||L.set(M,[]),L.get(M).push(V)}let w={saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};for(const[V,M]of L){let B={saldo_a_favor:0,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};for(const O of M)y.push([O.documento_tercero?`${O.documento_tercero} - ${O.tercero}`:O.tercero,O.vendedor||"Sin Vendedor",O.documento_cruce,O.fecha_documento,String(O.plazo_dias||0),O.vencimiento,O.saldo_a_favor>0?`-${Q(O.saldo_a_favor)}`:Q(0),Q(O.por_vencer),Q(O.de_0_a_30),Q(O.de_31_a_60),Q(O.de_61_a_90),Q(O.mayor_a_90),Q(O.total)]),B.saldo_a_favor+=Number(O.saldo_a_favor||0),B.por_vencer+=Number(O.por_vencer||0),B.de_0_a_30+=Number(O.de_0_a_30||0),B.de_31_a_60+=Number(O.de_31_a_60||0),B.de_61_a_90+=Number(O.de_61_a_90||0),B.mayor_a_90+=Number(O.mayor_a_90||0),B.total+=Number(O.total||0),z++;y.push([`Subtotal ${V}`,"","","","","",B.saldo_a_favor>0?`-${Q(B.saldo_a_favor)}`:Q(0),Q(B.por_vencer),Q(B.de_0_a_30),Q(B.de_31_a_60),Q(B.de_61_a_90),Q(B.mayor_a_90),Q(B.total)]),P.add(z++),w.saldo_a_favor+=B.saldo_a_favor,w.por_vencer+=B.por_vencer,w.de_0_a_30+=B.de_0_a_30,w.de_31_a_60+=B.de_31_a_60,w.de_61_a_90+=B.de_61_a_90,w.mayor_a_90+=B.mayor_a_90,w.total+=B.total}A&&(y.push([`Subtotal Cuenta ${F}`,"","","","","",w.saldo_a_favor>0?`-${Q(w.saldo_a_favor)}`:Q(0),Q(w.por_vencer),Q(w.de_0_a_30),Q(w.de_31_a_60),Q(w.de_61_a_90),Q(w.mayor_a_90),Q(w.total)]),T.add(z++))}y.push(["TOTAL","","","","","",b.saldo_a_favor>0?`-${Q(b.saldo_a_favor)}`:Q(0),Q(b.por_vencer),Q(b.de_0_a_30),Q(b.de_31_a_60),Q(b.de_61_a_90),Q(b.mayor_a_90),Q(b.total)]),R.autoTable({startY:N.startY,head:[["Tercero","Vendedor","Cruce","Fecha","Plazo","Vencimiento","Saldo a Favor","Por Vencer","0-30","31-60","61-90",">90","Total"]],body:y,theme:"plain",margin:{top:N.startY,left:N.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7,textColor:[55,55,55],cellPadding:2.2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:7.3,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:120},1:{cellWidth:80},2:{cellWidth:55},3:{cellWidth:44},4:{cellWidth:26,halign:"right"},5:{cellWidth:44},6:{cellWidth:50,halign:"right"},7:{cellWidth:50,halign:"right"},8:{cellWidth:40,halign:"right"},9:{cellWidth:40,halign:"right"},10:{cellWidth:40,halign:"right"},11:{cellWidth:40,halign:"right"},12:{cellWidth:55,halign:"right"}},didParseCell:F=>{if(F.section!=="body")return;const G=F.row.index===y.length-1,L=T.has(F.row.index),w=P.has(F.row.index);G?(F.cell.styles.fontStyle="bold",F.cell.styles.fillColor=[236,236,236],F.cell.styles.textColor=[13,33,55],F.cell.styles.lineWidth={top:.2},F.cell.styles.lineColor=[13,33,55]):L?(F.cell.styles.fontStyle="bold",F.cell.styles.fillColor=[253,246,227],F.cell.styles.textColor=[13,33,55],F.cell.styles.lineWidth={top:.1},F.cell.styles.lineColor=[13,33,55]):w&&(F.cell.styles.fontStyle="bold",F.cell.styles.fillColor=[249,250,251],F.cell.styles.textColor=[55,65,81],F.cell.styles.lineWidth={top:.05},F.cell.styles.lineColor=[200,200,200])},didDrawPage:F=>te(R,F.pageNumber)}),R.save(`cartera_por_edades_${k.mode||"cxc"}_${a}.pdf`)}catch(n){showToast(`Error al generar PDF: ${n.message}`,"error")}})}async function wo(){var I,v,i;const t=Gt();if(!t)return;const r=todayStr(),d=`${r.slice(0,7)}-01`,C=await ft(["trial_show_signatures_default","show_signatures_default"],"0"),m=String(C).trim()==="1"||String(C).toLowerCase()==="true";t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">Balance de Prueba (Detallado)</h4>
      <div class="grid grid-cols-1 md:grid-cols-10 gap-3">
        <div class="form-group">
          <label class="form-label">Libro Contable</label>
          <select id="trial-book-type" class="form-input">
            <option value="niif" ${$t.bookType==="niif"?"selected":""}>📘 NIIF (Financiero)</option>
            <option value="local" ${$t.bookType==="local"?"selected":""}>📙 Local (Fiscal)</option>
            <option value="all" ${$t.bookType==="all"?"selected":""}>📚 Multilibro (Todos)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Desde</label>
          <input id="trial-from" type="date" class="form-input" value="${d}">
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
            <input id="trial-show-signatures" type="checkbox" ${m?"checked":""}>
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
    </div>`,ye().then(({accounts:g})=>{const _=$("#trial-accounts-list");if(_&&g&&g.length){const o=[...g].sort((k,u)=>String(k.code||"").localeCompare(String(u.code||"")));_.innerHTML=o.map(k=>`<option value="${s(k.code)}">${s(k.code)} - ${s(k.name)}</option>`).join("")}}).catch(()=>{});let D=[],S=null;const E=async()=>{var e,l,b,f,R;const g=$("#trial-results");if(!g)return;const _=getSelectVal("trial-book-type");_&&($t.bookType=_,localStorage.setItem("report_book_type",_));const o=getInputVal("trial-from"),k=getInputVal("trial-to"),h=getInputVal("trial-account-prefix").trim().split(" ")[0].replace(/[^a-zA-Z0-9]/g,""),c=getSelectVal("trial-level"),p=c==="all"?Number.POSITIVE_INFINITY:Number(c||3),n=getCheckVal("trial-show-third"),a=getCheckVal("trial-show-signatures");if(!o||!k)return showToast("Selecciona el lapso (desde y hasta).","warning");if(o>k)return showToast("La fecha Desde no puede ser mayor que Hasta.","warning");g.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Balance de Prueba...</div>';try{const{accounts:N}=await ye(),y=!!((e=window.ENABLED_MODULES)!=null&&e.has("copropiedades")||(l=window.ENABLED_MODULES)!=null&&l.has("full")),U=new Set,H=new Map,T=new Map;if(y){try{const x=await api.getPhProperties(!1).catch(()=>[]),Y=Array.isArray(x)?x:(x==null?void 0:x.items)||[];for(const J of Y)J.id&&H.set(String(J.id).toLowerCase(),J),J.code&&T.set(String(J.code).toUpperCase().trim(),J)}catch{}try{const x=await api.getPhBillingConcepts(!1).catch(()=>[]);for(const Y of x)Y.account_id&&U.add(Y.account_id),Y.cxc_account_id&&U.add(Y.cxc_account_id)}catch{}try{const x=await ft(["ph_config_v1"],"{}"),Y=JSON.parse(x||"{}");if(Y.cxc_code){const J=N.find(Z=>Z.code===Y.cxc_code);J&&U.add(J.id)}if(Y.income_code){const J=N.find(Z=>Z.code===Y.income_code);J&&U.add(J.id)}if(Y.late_fee_income_code){const J=N.find(Z=>Z.code===Y.late_fee_income_code);J&&U.add(J.id)}}catch{}N.filter(x=>{const Y=String(x.code||"");return Y.startsWith("1345")||Y.startsWith("4170")||Y.startsWith("4210")}).forEach(x=>U.add(x.id))}const P=`/api/gravy/report-trial-balance?fromDate=${o}&toDate=${k}&includeThird=${n}${y?"&includeProperty=true":""}${h?`&accountPrefix=${encodeURIComponent(h)}`:""}${$e()}`,z=await pb.send(P,{method:"GET"}),A=new Map(N.map(x=>[x.id,{id:x.id,code:String(x.code||""),name:String(x.name||""),level:Number(x.level||1),parent_code:String(x.parent_code||""),ownPrev:0,ownDebit:0,ownCredit:0,prev:0,debit:0,credit:0,current:0,third:new Map,towers:new Map,children:[]}])),F=new Map;A.forEach(x=>{x.code&&F.set(x.code,x)});for(const x of z){const Y=A.get(x.accountId);if(!Y)continue;const J=Number(x.prevBalance||0),Z=Number(x.debitSum||0),et=Number(x.creditSum||0);if(Y.ownPrev+=J,Y.ownDebit+=Z,Y.ownCredit+=et,y&&U.has(Y.id)){let tt=String(x.propertyTower||"").trim(),at=null;if(x.propertyId&&(at=H.get(String(x.propertyId).toLowerCase())),!at&&x.propertyCode&&(at=T.get(String(x.propertyCode).toUpperCase().trim())),!tt&&at&&at.tower&&(tt=String(at.tower).trim()),!tt&&(x.propertyName||x.propertyCode)){const xt=String(x.propertyName||"").match(/Torre\s+([A-Za-z0-9]+)/i);xt&&(tt=`Torre ${xt[1].toUpperCase()}`)}tt||(tt="Sin Torre / General"),Y.towers.has(tt)||Y.towers.set(tt,{name:tt,prev:0,debit:0,credit:0,current:0,third:new Map});const it=Y.towers.get(tt);if(it.prev+=J,it.debit+=Z,it.credit+=et,it.current=it.prev+it.debit-it.credit,n){const xt=x.thirdPartyId||"NO_TERCERO",pt=x.thirdPartyName||"Sin tercero",mt=x.thirdPartyDoc||"",Rt=(x.propertyId||"").trim(),At=(x.propertyCode||"").trim(),St=(x.propertyName||"").trim(),gt=Rt?`__PROP_${Rt}`:"",Wt=`${xt}${gt}`;let Jt=mt?`${pt} (NIT: ${mt})`:pt;(At||St)&&(Jt=`[${At&&St?St.toLowerCase().includes(At.toLowerCase())?St:`${At} - ${St}`:At||St}] ${Jt}`),it.third.has(Wt)||it.third.set(Wt,{id:Wt,name:Jt,propertyId:Rt,propertyCode:At,propertyName:St,prev:0,debit:0,credit:0,current:0});const Qt=it.third.get(Wt);Qt.prev+=J,Qt.debit+=Z,Qt.credit+=et,Qt.current=Qt.prev+Qt.debit-Qt.credit}}else if(n){const tt=x.thirdPartyId||"NO_TERCERO",at=x.thirdPartyName||"Sin tercero",it=x.thirdPartyDoc||"",xt=(x.propertyId||"").trim(),pt=(x.propertyCode||"").trim(),mt=(x.propertyName||"").trim(),Rt=y&&xt?`__PROP_${xt}`:"",At=`${tt}${Rt}`;let St=it?`${at} (NIT: ${it})`:at;y&&(pt||mt)&&(St=`[${pt&&mt?mt.toLowerCase().includes(pt.toLowerCase())?mt:`${pt} - ${mt}`:pt||mt}] ${St}`),Y.third.has(At)||Y.third.set(At,{id:At,name:St,propertyId:xt,propertyCode:pt,propertyName:mt,prev:0,debit:0,credit:0,current:0});const gt=Y.third.get(At);gt.prev+=J,gt.debit+=Z,gt.credit+=et,gt.current=gt.prev+gt.debit-gt.credit}}const G=[];A.forEach(x=>{const Y=x.parent_code?F.get(x.parent_code):null;Y?Y.children.push(x):G.push(x)});const L=(x,Y)=>x.code.localeCompare(Y.code);G.sort(L),A.forEach(x=>x.children.sort(L));const w=[],V=1e-4,M=x=>{let Y=x.ownPrev,J=x.ownDebit,Z=x.ownCredit;for(const tt of x.children){const at=M(tt);Y+=at.prev,J+=at.debit,Z+=at.credit}const et=Y+J-Z;return x.prev=Y,x.debit=J,x.credit=Z,x.current=et,{prev:Y,debit:J,credit:Z,current:et}};G.forEach(x=>M(x));const B=(x,Y)=>{const J=[];for(const it of x.children)J.push(...B(it,Y+1));if(!(Math.abs(x.prev)>V||Math.abs(x.debit)>V||Math.abs(x.credit)>V||Math.abs(x.current)>V||J.length>0))return[];const tt=Number(x.level||Y+1),at={code:x.code,account:x.name,level:tt,depth:Y,isGroup:x.children.length>0,prev:x.prev,debit:x.debit,credit:x.credit,current:x.current,node:x};return tt<=p?[at,...J]:J};w.length=0,G.forEach(x=>w.push(...B(x,0)));const O=G.reduce((x,Y)=>(x.prev+=Y.prev,x.debit+=Y.debit,x.credit+=Y.credit,x.current+=Y.current,x),{prev:0,debit:0,credit:0,current:0});let K=0,rt=0;for(const x of G){const Y=String(x.code||"").charAt(0);Y==="4"?K+=x.credit-x.debit:["5","6","7"].includes(Y)&&(rt+=x.debit-x.credit)}const st=K-rt,ut=Ae(O.prev),X=Ae(O.debit),ot=Ae(O.credit),W=Ae(O.current),j=[];for(const x of w)if(j.push({...x,thirdName:""}),y&&U.has((b=x.node)==null?void 0:b.id)&&(x.level>=5||p>=5||((R=(f=x.node)==null?void 0:f.children)==null?void 0:R.length)===0)&&x.node&&x.node.towers&&x.node.towers.size>0){const J=[...x.node.towers.values()].sort((Z,et)=>Z.name==="Sin Torre / General"?1:et.name==="Sin Torre / General"?-1:Z.name.localeCompare(et.name,void 0,{numeric:!0}));for(const Z of J)if(Math.abs(Z.prev)>V||Math.abs(Z.debit)>V||Math.abs(Z.credit)>V||Math.abs(Z.current)>V)if(!n)j.push({code:"",account:Z.name,level:x.level,depth:x.depth+1,isGroup:!1,prev:Z.prev,debit:Z.debit,credit:Z.credit,current:Z.current,thirdName:"",isTowerSubtotal:!0});else{j.push({code:"",account:`Subtotal ${Z.name}`,level:x.level,depth:x.depth+1,isGroup:!0,prev:Z.prev,debit:Z.debit,credit:Z.credit,current:Z.current,thirdName:"",isTowerSubtotal:!0});const tt=[...Z.third.values()].filter(at=>Math.abs(at.prev)>V||Math.abs(at.debit)>V||Math.abs(at.credit)>V||Math.abs(at.current)>V).sort((at,it)=>at.name.localeCompare(it.name,void 0,{numeric:!0}));for(const at of tt)j.push({code:"",account:"Detalle por tercero",level:x.level,depth:x.depth+2,isGroup:!1,prev:at.prev,debit:at.debit,credit:at.credit,current:at.current,thirdName:at.name,isThirdDetail:!0})}}else if(n&&x.node&&x.node.third&&x.node.third.size){const J=[...x.node.third.values()].filter(Z=>Math.abs(Z.prev)>V||Math.abs(Z.debit)>V||Math.abs(Z.credit)>V||Math.abs(Z.current)>V).sort((Z,et)=>Z.name.localeCompare(et.name));for(const Z of J)j.push({code:"",account:"Detalle por tercero",level:x.level,depth:x.depth+1,isGroup:!1,prev:Z.prev,debit:Z.debit,credit:Z.credit,current:Z.current,thirdName:Z.name,isThirdDetail:!0})}D=j.map(x=>({codigo:x.code,descripcion:`${"  ".repeat(x.depth)}${x.account}`,tercero:x.thirdName||"",nivel:x.level,saldo_anterior:x.prev,mov_debito:x.debit,mov_credito:x.credit,saldo_actual:x.current})),$("#btn-exp-trial")&&($("#btn-exp-trial").disabled=!j.length),$("#btn-pdf-trial")&&($("#btn-pdf-trial").disabled=!j.length),S={fromDate:o,toDate:k,accountPrefix:h,includeThird:n,isPhActive:y,includeSignatures:a,displayRows:j.map(x=>({...x})),totals:{...O}};let q="";if(a){const[x,Y,J,Z,et,tt,at,it]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);q=`
          <div class="p-4 pt-2">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
              ${ve(x,Y,"")}
              ${ve(J,Z,et)}
              ${ve(tt,at,it)}
            </div>
          </div>`}g.innerHTML=`
        <div class="px-4 pt-4 text-center">
          <p class="text-xl font-bold" style="color:#0D2137">Balance de Comprobación Detallado</p>
          <p class="text-sm mt-1" style="color:#6B7280">
            DEL ${s(o)} AL ${s(k)}
            ${h?` &bull; <span class="font-semibold" style="color:#0D2137">FILTRADO POR CUENTA: ${s(h)}</span>`:""}
          </p>
        </div>
        <!-- Conciliación Paritaria con Estado de Resultados -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 px-4 pt-3 pb-1">
          <div class="stat-card p-3 rounded-xl border bg-emerald-50/50 border-emerald-200 text-xs">
            <div class="text-[10px] font-bold uppercase text-emerald-800">Total Ingresos Período (Cl. 4 Créd.)</div>
            <div class="text-base font-extrabold text-emerald-700">${fmt(K)}</div>
          </div>
          <div class="stat-card p-3 rounded-xl border bg-red-50/50 border-red-200 text-xs">
            <div class="text-[10px] font-bold uppercase text-red-800">Total Egresos Período (Cl. 5/6/7 Déb.)</div>
            <div class="text-base font-extrabold text-red-700">${fmt(rt)}</div>
          </div>
          <div class="stat-card p-3 rounded-xl border ${st>=0?"bg-purple-50/50 border-purple-200":"bg-rose-50/50 border-rose-200"} text-xs">
            <div class="text-[10px] font-bold uppercase ${st>=0?"text-purple-800":"text-rose-800"}">Resultado del Período (ER Conforme)</div>
            <div class="text-base font-extrabold ${st>=0?"text-purple-900":"text-rose-700"}">${fmt(st)}</div>
          </div>
        </div>
        <div class="overflow-x-auto p-4" style="max-height:520px">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 85px; min-width: 80px;">Cuenta</th>
                <th style="width: ${n?"20%":"38%"}; min-width: 140px; max-width: 200px;">Descripción</th>
                ${n?`<th style="width: 32%; min-width: 270px;">${y?"Inmueble / Tercero":"Tercero"}</th>`:""}
                <th style="text-align: right; min-width: 110px;">Saldo Anterior</th>
                <th style="text-align: right; min-width: 100px;">Mov. Débito</th>
                <th style="text-align: right; min-width: 100px;">Mov. Crédito</th>
                <th style="text-align: right; min-width: 110px;">Saldo Actual</th>
              </tr>
            </thead>
            <tbody>
              ${j.length?j.map(x=>{const Y=["2","3","4"].includes(String(x.code||"").charAt(0)),J=Y?{text:Ae(-x.prev).text,color:x.prev<=0?"#166534":"#B91C1C"}:fe(x.prev),Z=fe(x.debit),et=fe(x.credit),tt=Y?{text:Ae(-x.current).text,color:x.current<=0?"#166534":"#B91C1C"}:fe(x.current);return`
                <tr class="${x.isTowerSubtotal?"bg-purple-50/40":""}">
                  <td class="font-mono text-xs ${x.isGroup||x.isTowerSubtotal?"font-bold":""}">${s(x.code)}</td>
                  <td class="${x.isGroup||x.isTowerSubtotal?"font-bold":""}" style="padding-left:${8+x.depth*18}px">
                    ${x.isTowerSubtotal?`<i class="fas fa-layer-group text-purple-600 mr-1.5 text-xs"></i><span class="text-purple-900">${s(x.account)}</span>`:s(x.account)}
                  </td>
                  ${n?`<td class="${x.isThirdDetail?"font-medium":""}">${s(x.thirdName||"—")}</td>`:""}
                  <td class="${x.isGroup||x.isTowerSubtotal?"font-bold":""}" style="color:${J.color}">${J.text}</td>
                  <td class="${x.isGroup||x.isTowerSubtotal?"font-bold":""}" style="color:${Z.color}">${Z.text}</td>
                  <td class="${x.isGroup||x.isTowerSubtotal?"font-bold":""}" style="color:${et.color}">${et.text}</td>
                  <td class="${x.isGroup||x.isTowerSubtotal?"font-bold":""}" style="color:${tt.color}">${tt.text}</td>
                </tr>`}).join(""):`<tr><td colspan="${n?"7":"6"}" class="text-center py-10" style="color:#9CA3AF">No hay datos para el lapso o cuenta seleccionada.</td></tr>`}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="${n?"3":"2"}" class="font-bold">Total</td>
                <td class="font-bold" style="color:${fe(O.prev).color}">${ut.text}</td>
                <td class="font-bold" style="color:${fe(O.debit).color}">${X.text}</td>
                <td class="font-bold" style="color:${fe(O.credit).color}">${ot.text}</td>
                <td class="font-bold" style="color:${fe(O.current).color}">${W.text}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        ${q}`}catch(N){g.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(N.message)}</div>`,S=null,$("#btn-pdf-trial")&&($("#btn-pdf-trial").disabled=!0)}};(I=$("#btn-gen-trial"))==null||I.addEventListener("click",E),(v=$("#btn-exp-trial"))==null||v.addEventListener("click",()=>{if(!D.length)return;const g=S!=null&&S.accountPrefix?`_cuenta_${S.accountPrefix}`:"",_=getInputVal("trial-from")||todayStr(),o=getInputVal("trial-to")||todayStr(),k=!!(S!=null&&S.isPhActive);exportToExcel(D,[{key:"codigo",label:"CUENTA"},{key:"descripcion",label:"DESCRIPCIÓN"},{key:"nivel",label:"NIVEL"},{key:"tercero",label:k?"INMUEBLE / TERCERO":"TERCERO"},{key:"saldo_anterior",label:"BALANCE ANTERIOR"},{key:"mov_debito",label:"DÉBITOS"},{key:"mov_credito",label:"CRÉDITOS"},{key:"saldo_actual",label:"BALANCE ACTUAL"}],`balance_prueba${g}_n${getSelectVal("trial-level")}_${_}_${o}`,{title:"Balance de Prueba (Detallado)",subtitles:[`Desde: ${_}`,`Hasta: ${o}`,S!=null&&S.accountPrefix?`Cuenta/Grupo: ${S.accountPrefix}`:"Cuentas: Todas"]})}),(i=$("#btn-pdf-trial"))==null||i.addEventListener("click",async()=>{var g;if(!(!S||!S.displayRows.length))try{const _=re();if(!_)return;const o=await Kt(),k=new _({orientation:"landscape",unit:"pt",format:"letter"}),u=le(k,o,{title:"Balance de Prueba (Detallado)",subtitles:[`Desde: ${S.fromDate}`,`Hasta: ${S.toDate}`,S.accountPrefix?`Cuenta/Grupo: ${S.accountPrefix}`:"Cuentas: Todas",`Detalle por tercero: ${S.includeThird?"Si":"No"}`]}),h=S.includeThird?["Cuenta","Descripcion",S.isPhActive?"Inmueble / Tercero":"Tercero","Saldo Anterior","Mov. Debito","Mov. Credito","Saldo Actual"]:["Cuenta","Descripcion","Saldo Anterior","Mov. Debito","Mov. Credito","Saldo Actual"],c=S.displayRows.map(p=>{const n=`${"  ".repeat(Number(p.depth||0))}${p.account||""}`;return S.includeThird?[p.code||"",n,p.thirdName||"",ct(p.prev||0),Q(p.debit||0),Q(p.credit||0),ct(p.current||0),p.isGroup?"group":p.isThirdDetail?"third":"detail"]:[p.code||"",n,ct(p.prev||0),Q(p.debit||0),Q(p.credit||0),ct(p.current||0),p.isGroup?"group":"detail"]});if(S.includeThird?c.push(["TOTAL","","",ct(S.totals.prev||0),Q(S.totals.debit||0),Q(S.totals.credit||0),ct(S.totals.current||0),"total"]):c.push(["TOTAL","",ct(S.totals.prev||0),Q(S.totals.debit||0),Q(S.totals.credit||0),ct(S.totals.current||0),"total"]),k.autoTable({startY:u.startY,head:[h],body:c.map(p=>p.slice(0,h.length)),theme:"plain",margin:{top:u.startY,left:u.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[55,55,55],cellPadding:2.7,lineWidth:0},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",lineWidth:{bottom:.25}},columnStyles:S.includeThird?{0:{cellWidth:55},1:{cellWidth:155},2:{cellWidth:234},3:{cellWidth:79,halign:"right"},4:{cellWidth:79,halign:"right"},5:{cellWidth:79,halign:"right"},6:{cellWidth:79,halign:"right"}}:{0:{cellWidth:70},1:{cellWidth:346},2:{cellWidth:88,halign:"right"},3:{cellWidth:88,halign:"right"},4:{cellWidth:88,halign:"right"},5:{cellWidth:88,halign:"right"}},didParseCell:p=>{var a;if(p.section!=="body")return;const n=(a=c[p.row.index])==null?void 0:a[h.length];n==="group"?(p.cell.styles.fontStyle="bold",p.cell.styles.textColor=[13,33,55]):n==="third"?p.cell.styles.fillColor=[248,250,252]:n==="total"&&(p.cell.styles.fontStyle="bold",p.cell.styles.fillColor=[236,236,236],p.cell.styles.textColor=[13,33,55],p.cell.styles.lineWidth={top:.2},p.cell.styles.lineColor=[13,33,55])},didDrawPage:p=>te(k,p.pageNumber)}),S.includeSignatures){const[p,n,a,e,l,b,f,R]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]),N=(((g=k.lastAutoTable)==null?void 0:g.finalY)||u.startY)+34,y=k.internal.pageSize.getWidth(),U=k.internal.pageSize.getHeight();let H=N;H>U-90&&(k.addPage(),H=80);const T=[y*.18,y*.5,y*.82],P=[{name:p||"",title:n||"",extra:""},{name:a||"",title:e||"",extra:l||""},{name:b||"",title:f||"",extra:R||""}];k.setDrawColor(70,70,70),k.setTextColor(60,60,60),P.forEach((z,A)=>{const F=T[A];k.line(F-75,H,F+75,H),k.setFont("helvetica","bold"),k.setFontSize(8),k.text(String(z.name||"________________________"),F,H+12,{align:"center"}),k.setFont("helvetica","normal"),k.setFontSize(7),k.text(String(z.title||""),F,H+22,{align:"center"}),z.extra&&k.text(String(z.extra),F,H+31,{align:"center"})})}k.save(`balance_prueba_${S.fromDate}_${S.toDate}.pdf`)}catch(_){showToast(`Error al generar PDF: ${_.message}`,"error")}})}function ve(t,r,d=""){return`
    <div class="pt-6">
      <div style="border-top:1px solid #111827; margin-bottom:6px"></div>
      <p class="text-sm font-semibold" style="color:#0D2137">${s(t||"________________________")}</p>
      <p class="text-xs" style="color:#6B7280">${s(r||"")}</p>
      ${d?`<p class="text-xs" style="color:#6B7280">${s(d)}</p>`:""}
    </div>`}async function Ie(t,r){const[d,C,m,D,S,E,I,v]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]),i=t.internal.pageSize.getWidth(),g=t.internal.pageSize.getHeight();let _=r+45;_>g-95&&(t.addPage(),_=80);const o=[i*.18,i*.5,i*.82],k=[{name:d||"",title:C||"",extra:""},{name:m||"",title:D||"",extra:S||""},{name:E||"",title:I||"",extra:v||""}];return t.setDrawColor(70,70,70),t.setTextColor(60,60,60),k.forEach((u,h)=>{const c=o[h];t.line(c-75,_,c+75,_),t.setFont("helvetica","bold"),t.setFontSize(8),t.text(String(u.name||"________________________"),c,_+12,{align:"center"}),t.setFont("helvetica","normal"),t.setFontSize(7),t.text(String(u.title||""),c,_+22,{align:"center"}),u.extra&&t.text(String(u.extra),c,_+31,{align:"center"})}),_+45}function Co(t,r){const d=(D,S=!1)=>{const E=Number(String(D||"").slice(0,4)),I=Number(String(D||"").slice(5,7));if(!Number.isFinite(E)||!Number.isFinite(I)||I<1||I>12)return"";if(!S)return`${String(E)}-${String(I).padStart(2,"0")}-01`;const v=new Date(E,I,0);return`${v.getFullYear()}-${String(v.getMonth()+1).padStart(2,"0")}-${String(v.getDate()).padStart(2,"0")}`},C=d(t,!1),m=d(r,!0);return!C||!m||String(C)>String(m)?null:{fromDate:C,toDate:m}}async function Eo(){var u,h,c;const t=Gt();if(!t)return;const r=todayStr().slice(0,7),d=Number(r.slice(0,4)),C=Number(r.slice(5,7)),m=`${String(d-1)}-${String(C).padStart(2,"0")}`,D=await ft(["trial_show_signatures_default","show_signatures_default"],"0"),S=String(D).trim()==="1"||String(D).toLowerCase()==="true";t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">Estado de Resultados</h4>
      <div class="grid grid-cols-1 md:grid-cols-9 gap-3">
        <div class="form-group">
          <label class="form-label">Mes del reporte</label>
          <input id="inc-month" type="month" class="form-input" value="${r}">
        </div>
        <div class="form-group">
          <label class="form-label">Comparar con</label>
          <input id="inc-compare-month" type="month" class="form-input" value="${m}">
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
            <input id="inc-show-signatures" type="checkbox" ${S?"checked":""}>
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
    </div>`;let E=[],I=null;const v=p=>{const n=Number(String(p||"").slice(0,4)),a=Number(String(p||"").slice(5,7));if(!Number.isFinite(n)||!Number.isFinite(a)||a<1||a>12)return"";const e=new Date(n,a,0);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},i=p=>{if(!p)return"—";const n=new Date(`${p}T00:00:00`);return Number.isNaN(n.getTime())?p:n.toLocaleDateString("es-CO",{day:"2-digit",month:"long",year:"numeric"})},g=(p,n,a,e,l={},b={})=>{const f=p.filter(T=>String(T.code||"").startsWith(e)),R=new Map(f.map(T=>{const P=Number(n[T.id]||0),z=Number(a[T.id]||0),A=e==="4"?-P:P,F=e==="4"?-z:z;return[T.id,{id:T.id,code:String(T.code||""),name:String(T.name||""),level:Number(T.level||1),parentCode:String(T.parent_code||""),ownNow:A,ownCmp:F,now:0,cmp:0,twNow:{...l[T.id]||{}},twCmp:{...b[T.id]||{}},children:[]}]})),N=new Map;R.forEach(T=>{T.code&&N.set(T.code,T)});const y=[];R.forEach(T=>{const P=T.parentCode?N.get(T.parentCode):null;P?P.children.push(T):y.push(T)});const U=(T,P)=>T.code.localeCompare(P.code);y.sort(U),R.forEach(T=>T.children.sort(U));const H=T=>{let P=T.ownNow,z=T.ownCmp;const A={...T.twNow},F={...T.twCmp};for(const G of T.children){const L=H(G);P+=L.now,z+=L.cmp;for(const[w,V]of Object.entries(L.twNow||{}))A[w]=(A[w]||0)+(Number(V)||0);for(const[w,V]of Object.entries(L.twCmp||{}))F[w]=(F[w]||0)+(Number(V)||0)}return T.now=P,T.cmp=z,T.twNow=A,T.twCmp=F,{now:P,cmp:z,twNow:A,twCmp:F}};return y.forEach(T=>H(T)),y},_=async()=>{var U,H,T,P;const p=$("#income-results");if(!p)return;const n=getInputVal("inc-month"),a=getInputVal("inc-compare-month"),e=getSelectVal("inc-period-type")||"year",l=getCheckVal("inc-show-notes"),b=getCheckVal("inc-show-signatures"),f=getSelectVal("inc-level"),R=f==="all"?Number.POSITIVE_INFINITY:Number(f||3);if(!n||!a)return showToast("Selecciona ambos meses para el reporte comparativo.","warning");const N=v(n)+" 23:59:59",y=v(a)+" 23:59:59";if(!N||!y)return showToast("Mes inválido. Revisa los filtros.","warning");p.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Estado de Resultados...</div>';try{const{accounts:z}=await ye(),A=!!((U=window.ENABLED_MODULES)!=null&&U.has("copropiedades")||(H=window.ENABLED_MODULES)!=null&&H.has("full")),F=new Set;if(A){try{const wt=await api.getPhBillingConcepts(!1).catch(()=>[]);for(const Nt of wt)Nt.account_id&&F.add(Nt.account_id),Nt.cxc_account_id&&F.add(Nt.cxc_account_id)}catch{}try{const wt=await ft(["ph_config_v1"],"{}"),Nt=JSON.parse(wt||"{}");if(Nt.income_code){const Tt=z.find(qt=>qt.code===Nt.income_code);Tt&&F.add(Tt.id)}if(Nt.late_fee_income_code){const Tt=z.find(qt=>qt.code===Nt.late_fee_income_code);Tt&&F.add(Tt.id)}}catch{}z.filter(wt=>{const Nt=String(wt.code||"");return Nt.startsWith("4170")||Nt.startsWith("4210")}).forEach(wt=>F.add(wt.id))}let G="",L="";e==="month"?(G=`${n}-01 00:00:00`,L=`${a}-01 00:00:00`):e==="year"&&(G=`${n.slice(0,4)}-01-01 00:00:00`,L=`${a.slice(0,4)}-01-01 00:00:00`);const[w,V]=await Promise.all([pb.send(`/api/gravy/report-balances?startDate=${G}&endDate=${N}${A?"&includeProperty=true":""}${$e()}`,{method:"GET"}),pb.send(`/api/gravy/report-balances?startDate=${L}&endDate=${y}${A?"&includeProperty=true":""}${$e()}`,{method:"GET"})]),M=(w==null?void 0:w.saldos)||w||{},B=(w==null?void 0:w.towers)||{},O=(V==null?void 0:V.saldos)||V||{},K=(V==null?void 0:V.towers)||{},rt=g(z,M,O,"4",B,K),st=g(z,M,O,"5"),ut=g(z,M,O,"6"),X=g(z,M,O,"7"),ot=wt=>wt.startsWith("4")?"4":wt.startsWith("5")||wt.startsWith("6")||wt.startsWith("7")?"5":"",W=wt=>{const Tt=[],qt=yt=>{const Ot=[];for(const lt of yt.children)Ot.push(...qt(lt));if(!(Math.abs(yt.now)>1e-4||Math.abs(yt.cmp)>1e-4)&&!Ot.length)return[];const ae=[];if(Number(yt.level||1)<=R&&(ae.push({note:l?ot(yt.code):"",label:yt.name,level:Number(yt.level||2),code:String(yt.code||""),now:yt.now,cmp:yt.cmp}),A&&(String(yt.code||"").startsWith("4")||F.has(yt.id))&&(Ot.length===0||yt.children.length===0))){const _t=yt.twNow||{},Ut=yt.twCmp||{},Vt=Array.from(new Set([...Object.keys(_t),...Object.keys(Ut)]));if(Vt.length>0){Vt.sort((Dt,Et)=>Dt.includes("Sin Torre")?1:Et.includes("Sin Torre")?-1:Dt.localeCompare(Et,void 0,{numeric:!0}));for(const Dt of Vt){const Et=_t[Dt]||0,jt=Ut[Dt]||0,It=-Et,kt=-jt;(Math.abs(It)>1e-4||Math.abs(kt)>1e-4)&&ae.push({note:"",label:Dt,level:Number(yt.level||2)+1,code:"",now:It,cmp:kt,isTowerSubtotal:!0})}}}return ae.push(...Ot),ae};wt.forEach(yt=>Tt.push(...qt(yt)));const Ht=wt.reduce((yt,Ot)=>yt+Number(Ot.now||0),0),dt=wt.reduce((yt,Ot)=>yt+Number(Ot.cmp||0),0);return{detail:Tt,totalNow:Ht,totalCmp:dt}},j=W(rt),q=W(st),x=W(ut),Y=W(X),J=x.totalNow+q.totalNow+Y.totalNow,Z=x.totalCmp+q.totalCmp+Y.totalCmp,et=j.totalNow-J,tt=j.totalCmp-Z;let at="all",it=R;const xt=j.totalNow||1,pt=j.totalCmp||1,mt=j.totalNow-x.totalNow,Rt=j.totalCmp-x.totalCmp,At=Pt(mt,xt),St=mt-q.totalNow,gt=Rt-q.totalCmp,Wt=Pt(St,xt),Jt=Pt(et,xt),Qt=oe(j.totalNow,j.totalCmp),ht=oe(et,tt),Ct=oe(x.totalNow,x.totalCmp),pe=oe(q.totalNow,q.totalCmp);let xe="";if(b){const[wt,Nt,Tt,qt,Ht,dt,yt,Ot]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);xe=`
          <div class="p-4 pt-2">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
              ${ve(wt,Nt,"")}
              ${ve(Tt,qt,Ht)}
              ${ve(dt,yt,Ot)}
            </div>
          </div>`}E=[];const ce=(wt,Nt,Tt)=>{const qt=Pt(Nt.totalNow,xt),Ht=Pt(Nt.totalCmp,pt),dt=oe(Nt.totalNow,Nt.totalCmp);E.push({codigo:"",rubro:wt,nota:"",actual:"",pctActual:"",comparativo:"",pctComparativo:"",varAbsoluta:"",varPorcentual:"",isBold:!0,level:1}),Nt.detail.forEach(yt=>{const Ot=Number(yt.level||2),de=Ot<=2&&!yt.isTowerSubtotal,ae="  ".repeat(Math.max(0,Ot-2)),Ft=Pt(yt.now,xt),lt=Pt(yt.cmp,pt),_t=oe(yt.now,yt.cmp);E.push({codigo:yt.code||"",rubro:`${ae}${yt.isTowerSubtotal?"↳ ":""}${yt.label}`,nota:yt.note||"",actual:yt.now,pctActual:Ft.text,comparativo:yt.cmp,pctComparativo:lt.text,varAbsoluta:_t.diff,varPorcentual:_t.pctFmt,level:yt.level,code:yt.code,isBold:de})}),E.push({codigo:"",rubro:Tt,nota:"",actual:Nt.totalNow,pctActual:qt.text,comparativo:Nt.totalCmp,pctComparativo:Ht.text,varAbsoluta:dt.diff,varPorcentual:dt.pctFmt,isBold:!0,level:2})};ce("Ingresos (Clase 4)",j,"Total ingresos"),ce("Costos de venta (Clase 6)",x,"Total costos de venta"),ce("Gastos operacionales (Clase 5)",q,"Total gastos operacionales"),ce("Costos de producción/operación (Clase 7)",Y,"Total costos de producción/operación");const nt=Pt(J,xt),bt=Pt(Z,pt),Lt=oe(J,Z);E.push({codigo:"",rubro:"Total gastos y costos",nota:"",actual:J,pctActual:nt.text,comparativo:Z,pctComparativo:bt.text,varAbsoluta:Lt.diff,varPorcentual:Lt.pctFmt,isBold:!0,level:1}),E.push({codigo:"",rubro:"Resultado neto del periodo",nota:"",actual:et,pctActual:Jt.text,comparativo:tt,pctComparativo:Pt(tt,pt).text,varAbsoluta:ht.diff,varPorcentual:ht.pctFmt,isBold:!0,level:1});const Zt=(wt,Nt)=>{const Tt=l?'<th style="width:75px" class="text-center">Nota</th>':"",qt=(ae,Ft="bg-indigo-500")=>`
          <td class="text-right">
            <div class="inline-flex items-center justify-end gap-1.5 w-full">
              <span class="font-mono text-xs text-gray-700 font-medium">${ae.text}</span>
              <div class="w-10 bg-gray-100 rounded-full h-1.5 overflow-hidden flex-shrink-0">
                <div class="${Ft} h-1.5 rounded-full" style="width:${ae.barWidth}%"></div>
              </div>
            </div>
          </td>
        `,Ht=(ae,Ft="")=>{const lt=fe(ae);return`<td class="text-right ${Ft}" style="color:${lt.color}">${lt.text}</td>`},dt=ae=>ae.detail.filter(Ft=>Ft.isTowerSubtotal||Number(Ft.level||2)<=Nt).map(Ft=>{const lt=Number(Ft.level||2),_t=12+Math.max(0,lt-2)*16,Ut=lt<=2&&!Ft.isTowerSubtotal,Vt=Ft.isTowerSubtotal?"font-medium text-purple-900":Ut?"font-bold text-gray-900":"font-normal text-gray-700",Dt=Ft.isTowerSubtotal?"font-medium text-purple-900":Ut?"font-bold":"font-normal",Et=Ft.isTowerSubtotal?"bg-purple-50/40":"",jt=Pt(Ft.now,xt),It=Pt(Ft.cmp,pt),kt=oe(Ft.now,Ft.cmp),ee=Ft.isTowerSubtotal?`<i class="fas fa-layer-group text-purple-600 mr-1.5 text-xs"></i><span class="text-purple-900">${s(Ft.label)}</span>`:`<span class="font-mono text-xxs text-gray-400 mr-1.5">${s(Ft.code||"")}</span>${s(Ft.label)}`;return wt==="vertical"?`
                <tr data-er-lvl="${lt}" class="${Et}">
                  <td style="padding-left:${_t}px" class="${Vt}">
                    ${ee}
                  </td>
                  ${l?`<td class="text-center font-normal text-gray-500">${s(Ft.note)}</td>`:""}
                  ${Ht(Ft.now,Dt)}
                  ${qt(jt,"bg-indigo-500")}
                  ${Ht(Ft.cmp,Dt)}
                  ${qt(It,"bg-gray-400")}
                </tr>`:wt==="comparative"?`
                <tr data-er-lvl="${lt}" class="${Et}">
                  <td style="padding-left:${_t}px" class="${Vt}">
                    ${ee}
                  </td>
                  ${l?`<td class="text-center font-normal text-gray-500">${s(Ft.note)}</td>`:""}
                  ${Ht(Ft.now,Dt)}
                  ${Ht(Ft.cmp,Dt)}
                  <td class="text-right ${Dt}" style="color:${kt.diffFmt.color}">${kt.diffFmt.text}</td>
                  <td class="text-center">${kt.badgeHtml}</td>
                </tr>`:`
                <tr data-er-lvl="${lt}" class="${Et}">
                  <td style="padding-left:${_t}px" class="${Vt}">
                    ${ee}
                  </td>
                  ${l?`<td class="text-center font-normal text-gray-500">${s(Ft.note)}</td>`:""}
                  ${Ht(Ft.now,Dt)}
                  ${qt(jt,"bg-indigo-500")}
                  ${Ht(Ft.cmp,Dt)}
                  ${qt(It,"bg-gray-400")}
                  <td class="text-right ${Dt}" style="color:${kt.diffFmt.color}">${kt.diffFmt.text}</td>
                  <td class="text-center">${kt.badgeHtml}</td>
                </tr>`}).join(""),yt=(ae,Ft,lt,_t=!1,Ut="bg-gray-50/70")=>{const Vt=Pt(Ft,xt),Dt=Pt(lt,pt),Et=oe(Ft,lt),jt=_t?"font-black text-gray-950 text-sm":"font-bold text-gray-900";return wt==="vertical"?`
            <tr class="${Ut}">
              <td class="${jt}">${s(ae)}</td>
              ${l?"<td></td>":""}
              ${Ht(Ft,jt)}
              ${qt(Vt,"bg-indigo-600")}
              ${Ht(lt,jt)}
              ${qt(Dt,"bg-gray-500")}
            </tr>`:wt==="comparative"?`
            <tr class="${Ut}">
              <td class="${jt}">${s(ae)}</td>
              ${l?"<td></td>":""}
              ${Ht(Ft,jt)}
              ${Ht(lt,jt)}
              <td class="text-right ${jt}" style="color:${Et.diffFmt.color}">${Et.diffFmt.text}</td>
              <td class="text-center">${Et.badgeHtml}</td>
            </tr>`:`
            <tr class="${Ut}">
              <td class="${jt}">${s(ae)}</td>
              ${l?"<td></td>":""}
              ${Ht(Ft,jt)}
              ${qt(Vt,"bg-indigo-600")}
              ${Ht(lt,jt)}
              ${qt(Dt,"bg-gray-500")}
              <td class="text-right ${jt}" style="color:${Et.diffFmt.color}">${Et.diffFmt.text}</td>
              <td class="text-center">${Et.badgeHtml}</td>
            </tr>`};let Ot="";wt==="vertical"?Ot=`
            <tr>
              <th>Rubro / Concepto</th>
              ${Tt}
              <th class="text-right">${s(i(N))}</th>
              <th class="text-right" style="min-width:115px">% Vert. (Actual)</th>
              <th class="text-right">${s(i(y))}</th>
              <th class="text-right" style="min-width:115px">% Vert. (Comp.)</th>
            </tr>`:wt==="comparative"?Ot=`
            <tr>
              <th>Rubro / Concepto</th>
              ${Tt}
              <th class="text-right">${s(i(N))}</th>
              <th class="text-right">${s(i(y))}</th>
              <th class="text-right">Var. Nominal ($)</th>
              <th class="text-center" style="min-width:110px">Var. Relativa (%)</th>
            </tr>`:Ot=`
            <tr>
              <th>Rubro / Concepto</th>
              ${Tt}
              <th class="text-right">${s(i(N))}</th>
              <th class="text-right" style="min-width:110px">% Vert.</th>
              <th class="text-right">${s(i(y))}</th>
              <th class="text-right" style="min-width:110px">% Vert. Cmp</th>
              <th class="text-right">Var. ($)</th>
              <th class="text-center" style="min-width:105px">Var. (%)</th>
            </tr>`;const de=wt==="vertical"||wt==="comparative"?l?6:5:l?8:7;return`
          <table class="data-table">
            <thead>${Ot}</thead>
            <tbody>
              <tr class="bg-indigo-50/40"><td class="font-bold text-indigo-900" colspan="${de}"><i class="fas fa-arrow-down-long mr-1.5 text-indigo-600"></i>Ingresos de Actividades Ordinarias (Clase 4)</td></tr>
              ${dt(j)}
              ${yt("Total ingresos operacionales",j.totalNow,j.totalCmp,!0,"bg-indigo-50/60")}

              <tr class="bg-amber-50/40"><td class="font-bold text-amber-900" colspan="${de}"><i class="fas fa-boxes-packing mr-1.5 text-amber-600"></i>Costos de Ventas (Clase 6)</td></tr>
              ${dt(x)}
              ${yt("Total costos de ventas",x.totalNow,x.totalCmp,!1,"bg-amber-50/60")}

              ${yt("(=) MARGEN BRUTO OPERACIONAL",mt,Rt,!0,"bg-emerald-50/80")}

              <tr class="bg-rose-50/40"><td class="font-bold text-rose-900" colspan="${de}"><i class="fas fa-briefcase mr-1.5 text-rose-600"></i>Gastos Operacionales de Administración y Ventas (Clase 5)</td></tr>
              ${dt(q)}
              ${yt("Total gastos operacionales",q.totalNow,q.totalCmp,!1,"bg-rose-50/60")}

              ${yt("(=) RESULTADO OPERACIONAL (EBITDA)",St,gt,!0,"bg-blue-50/80")}

              ${Y.detail.length?`
                <tr class="bg-gray-100/50"><td class="font-bold text-gray-800" colspan="${de}"><i class="fas fa-industry mr-1.5 text-gray-600"></i>Costos de Producción / Operación (Clase 7)</td></tr>
                ${dt(Y)}
                ${yt("Total costos de producción",Y.totalNow,Y.totalCmp,!1,"bg-gray-100/60")}
              `:""}

              ${yt("Total costos y gastos del periodo",J,Z,!0,"bg-gray-200/50")}
              ${yt("(=) RESULTADO NETO DEL PERIODO (UTILIDAD / PÉRDIDA)",et,tt,!0,et>=0?"bg-emerald-100/80":"bg-rose-100/80")}
            </tbody>
          </table>
        `},vt=()=>{const wt=document.getElementById("er-table-container");wt&&(wt.innerHTML=Zt(at,it)),document.querySelectorAll(".er-view-mode").forEach(Nt=>{Nt.getAttribute("data-mode")===at?Nt.className="er-view-mode px-3 py-1.5 rounded-lg font-semibold transition bg-indigo-600 text-white shadow-xs":Nt.className="er-view-mode px-3 py-1.5 rounded-lg font-semibold transition text-gray-600 hover:bg-gray-100"})};if(p.innerHTML=`
        <div class="px-4 pt-4 text-center">
          <p class="text-xl font-bold" style="color:#0D2137">Estado de Resultados</p>
          <p class="text-xs text-indigo-700 font-bold uppercase tracking-wider mt-0.5">
            ${e==="month"?`[Período Mensual: ${s(n)}]`:e==="year"?`[Acumulado del Año a ${s(n)}]`:`[Histórico Total a ${s(n)}]`}
          </p>
          <p class="text-xs text-gray-500 font-medium">(Expresado en pesos colombianos — Estándares NIIF / Decreto 2420 de 2015)</p>
        </div>

        <!-- Tarjetas de KPIs Ejecutivos -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-coins text-indigo-500 mr-1.5"></i>Ingresos Netos</span>
              ${Qt.badgeHtml}
            </div>
            <div class="text-xl font-bold text-gray-900">${fmt(j.totalNow)}</div>
            <div class="text-xxs text-gray-400 mt-1 flex justify-between">
              <span>Comp: ${fmt(j.totalCmp)}</span>
              <span>${Pt(j.totalNow,j.totalNow).text}</span>
            </div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-chart-line text-emerald-500 mr-1.5"></i>Margen Bruto</span>
              <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">${At.text}</span>
            </div>
            <div class="text-xl font-bold text-gray-900">${fmt(mt)}</div>
            <div class="text-xxs text-gray-400 mt-1">Costos de venta: ${fmt(x.totalNow)} (${Pt(x.totalNow,xt).text})</div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-briefcase text-blue-500 mr-1.5"></i>Margen EBITDA</span>
              <span class="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">${Wt.text}</span>
            </div>
            <div class="text-xl font-bold text-gray-900">${fmt(St)}</div>
            <div class="text-xxs text-gray-400 mt-1">Gastos Op: ${fmt(q.totalNow)} (${Pt(q.totalNow,xt).text})</div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs ${et>=0?"bg-emerald-50/20":"bg-rose-50/20"}" style="border-color:${et>=0?"#A7F3D0":"#FECDD3"}">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-trophy ${et>=0?"text-emerald-600":"text-rose-600"} mr-1.5"></i>${et>=0?"Utilidad Neta":"Pérdida Neta"}</span>
              <span class="text-xs font-bold ${et>=0?"text-emerald-700 bg-emerald-100":"text-rose-700 bg-rose-100"} px-2 py-0.5 rounded">${Jt.text}</span>
            </div>
            <div class="text-xl font-bold ${et>=0?"text-emerald-800":"text-rose-800"}">${fmt(et)}</div>
            <div class="text-xxs text-gray-500 mt-1 flex items-center justify-between">
              <span>Margen Neto: <strong>${Jt.text}</strong></span>
              <span>${ht.pctFmt}</span>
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
          ${Zt(at,it)}
        </div>

        <div class="px-4 py-2 text-center text-xs italic text-gray-500" style="border-top: 1px solid #F3F4F6">
          Las notas o revelaciones adjuntas son parte integral de los estados financieros.
        </div>
        ${xe}`,p.querySelectorAll(".er-view-mode").forEach(wt=>{wt.addEventListener("click",Nt=>{const Tt=Nt.currentTarget.getAttribute("data-mode");Tt&&Tt!==at&&(at=Tt,at==="kpi"&&(it=2),vt())})}),(T=document.getElementById("btn-er-collapse-grp"))==null||T.addEventListener("click",()=>{it=2,vt()}),(P=document.getElementById("btn-er-expand-all"))==null||P.addEventListener("click",()=>{it=Number.POSITIVE_INFINITY,vt()}),b){const[wt,Nt,Tt,qt,Ht,dt,yt,Ot]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);E.push({rubro:"",nota:"",actual:"",comparativo:""}),E.push({rubro:"Las notas o revelaciones adjuntas son parte integral de los estados financieros.",nota:"",actual:"",comparativo:""}),E.push({rubro:"",nota:"",actual:"",comparativo:""}),E.push({rubro:wt||"________________________",nota:Tt||"________________________",actual:dt||"________________________",comparativo:""}),E.push({rubro:Nt||"Representante Legal",nota:`${qt||"Contador"}${Ht?" ("+Ht+")":""}`,actual:`${yt||"Revisor Fiscal"}${Ot?" ("+Ot+")":""}`,comparativo:""})}else E.push({rubro:"",nota:"",actual:"",comparativo:""}),E.push({rubro:"Las notas o revelaciones adjuntas son parte integral de los estados financieros.",nota:"",actual:"",comparativo:""});I={reportMonth:n,compareMonth:a,reportDate:N,compareDate:y,showNotes:l,includeSignatures:b,sections:{ingresos:j,costos:x,gastos:q,otrosGastos:Y},totals:{totalGastosNow:J,totalGastosCmp:Z,utilidadNow:et,utilidadCmp:tt},accounts:z,balNow:M,balCmp:O},$("#btn-exp-er")&&($("#btn-exp-er").disabled=!E.length),$("#btn-pdf-er")&&($("#btn-pdf-er").disabled=!E.length)}catch(z){p.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(z.message)}</div>`,E=[],I=null,$("#btn-exp-er")&&($("#btn-exp-er").disabled=!0),$("#btn-pdf-er")&&($("#btn-pdf-er").disabled=!0)}};(u=$("#btn-gen-er"))==null||u.addEventListener("click",_);const o=sessionStorage.getItem("gravy_income_month"),k=sessionStorage.getItem("gravy_income_period_type");if(o){sessionStorage.removeItem("gravy_income_month"),sessionStorage.removeItem("gravy_income_period_type");const p=document.getElementById("inc-month");p&&(p.value=o);const n=document.getElementById("inc-period-type");n&&k&&(n.value=k),setTimeout(_,150)}(h=$("#btn-exp-er"))==null||h.addEventListener("click",()=>{E.length&&exportToExcel(E,[{key:"codigo",label:"Código"},{key:"rubro",label:"Rubro / Concepto"},{key:"nota",label:"Nota NIIF"},{key:"actual",label:`${getInputVal("inc-month")} ($)`},{key:"pctActual",label:"% Vert. (Actual)"},{key:"comparativo",label:`${getInputVal("inc-compare-month")} ($)`},{key:"pctComparativo",label:"% Vert. (Comp.)"},{key:"varAbsoluta",label:"Variación Nominal ($)"},{key:"varPorcentual",label:"Variación Relativa (%)"}],`estado_resultados_${getInputVal("inc-month")}_vs_${getInputVal("inc-compare-month")}`)}),(c=$("#btn-pdf-er"))==null||c.addEventListener("click",async()=>{if(I)try{const p=re();if(!p)return;const{showNotes:n,sections:a,totals:e,reportDate:l,compareDate:b,reportMonth:f,compareMonth:R}=I,N=new p({orientation:"portrait",unit:"pt",format:"letter"}),y=await Kt(),U=le(N,y,{title:"Estado de Resultados",subtitles:[`Periodo mensual comparativo: ${f} vs ${R}`,`Cortes: ${l} / ${b}`]}),H=[],T=(G,L,w)=>{H.push([{content:G,colSpan:n?4:3,styles:{fontStyle:"bold",textColor:[13,33,55],fillColor:[245,245,245]}}]),L.detail.forEach(V=>{const M=Number(V.level||2),B=M<=2&&!V.isTowerSubtotal,K=`${"   ".repeat(Math.max(0,M-2))}${V.isTowerSubtotal?"↳ ":""}${V.label}`,rt=V.isTowerSubtotal?{fontStyle:"italic",textColor:[100,40,140]}:B?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]},st=V.isTowerSubtotal?{fontStyle:"normal",textColor:[100,40,140]}:B?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]};n?H.push([{content:K,styles:rt},{content:V.note||"",styles:{halign:"center",...B?{fontStyle:"bold"}:{}}},{content:ct(V.now),styles:st},{content:ct(V.cmp),styles:st}]):H.push([{content:K,styles:rt},{content:ct(V.now),styles:st},{content:ct(V.cmp),styles:st}])}),n?H.push([w,"",ct(L.totalNow),ct(L.totalCmp)]):H.push([w,ct(L.totalNow),ct(L.totalCmp)])};T("Ingresos (Clase 4)",a.ingresos,"Total ingresos"),T("Costos de venta (Clase 6)",a.costos,"Total costos de venta"),T("Gastos operacionales (Clase 5)",a.gastos,"Total gastos operacionales"),T("Costos de producción/operación (Clase 7)",a.otrosGastos,"Total costos de producción/operación"),n?H.push(["Total gastos y costos","",ct(e.totalGastosNow),ct(e.totalGastosCmp)]):H.push(["Total gastos y costos",ct(e.totalGastosNow),ct(e.totalGastosCmp)]),n?H.push(["Resultado neto del periodo","",ct(e.utilidadNow),ct(e.utilidadCmp)]):H.push(["Resultado neto del periodo",ct(e.utilidadNow),ct(e.utilidadCmp)]);const P=n?[[{content:"Rubro",styles:{halign:"left"}},{content:"Nota",styles:{halign:"center"}},{content:String(l),styles:{halign:"right"}},{content:String(b),styles:{halign:"right"}}]]:[[{content:"Rubro",styles:{halign:"left"}},{content:String(l),styles:{halign:"right"}},{content:String(b),styles:{halign:"right"}}]];N.autoTable({startY:U.startY,head:P,body:H,theme:"plain",margin:{top:U.startY,left:U.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.3,textColor:[55,55,55],cellPadding:2.5,lineWidth:0},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",lineWidth:{bottom:.25}},columnStyles:n?{0:{cellWidth:280,halign:"left"},1:{cellWidth:54,halign:"center"},2:{cellWidth:110,halign:"right"},3:{cellWidth:110,halign:"right"}}:{0:{cellWidth:334,halign:"left"},1:{cellWidth:110,halign:"right"},2:{cellWidth:110,halign:"right"}},didParseCell:G=>{var V;if(G.section==="head"){n?G.column.index===0?G.cell.styles.halign="left":G.column.index===1?G.cell.styles.halign="center":(G.column.index===2||G.column.index===3)&&(G.cell.styles.halign="right"):G.column.index===0?G.cell.styles.halign="left":(G.column.index===1||G.column.index===2)&&(G.cell.styles.halign="right");return}if(G.section!=="body")return;const L=(V=H[G.row.index])==null?void 0:V[0];if(typeof L=="object"&&(L!=null&&L.colSpan))return;const w=String(L||"").toLowerCase();(w.startsWith("total ")||w.startsWith("resultado "))&&(G.cell.styles.fontStyle="bold",G.cell.styles.fillColor=[236,236,236],G.cell.styles.textColor=[13,33,55])}});let z=N.lastAutoTable.finalY+25;N.setFont("helvetica","italic"),N.setFontSize(7.5),N.setTextColor(100,100,100),N.text("Las notas o revelaciones adjuntas son parte integral de los estados financieros.",N.internal.pageSize.getWidth()/2,z,{align:"center"}),z+=15;let A=[];try{const G=getInputVal("inc-month");G&&(A=await Oe(G,"ER"))}catch{}if(A.length>0){const G=ro(N,A,U.marginLeft,N.internal.pageSize.getWidth(),I.accounts,I.balNow,I.balCmp);I.includeSignatures&&await Ie(N,G)}else I.includeSignatures&&await Ie(N,z);const F=N.internal.getNumberOfPages();for(let G=1;G<=F;G++)N.setPage(G),te(N,G);N.save(`estado_resultados_${f}_vs_${R}.pdf`)}catch(p){showToast(`Error al generar PDF: ${p.message}`,"error")}})}async function So(){var u,h,c;const t=Gt();if(!t)return;const r=todayStr().slice(0,7),d=Number(r.slice(0,4)),C=Number(r.slice(5,7)),m=`${String(d-1)}-${String(C).padStart(2,"0")}`,D=await ft(["trial_show_signatures_default","show_signatures_default"],"0"),S=String(D).trim()==="1"||String(D).toLowerCase()==="true";t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">Estado de Situación Financiera (Balance General)</h4>
      <div class="grid grid-cols-1 md:grid-cols-9 gap-3">
        <div class="form-group">
          <label class="form-label">Mes del reporte</label>
          <input id="pos-month" type="month" class="form-input" value="${r}">
        </div>
        <div class="form-group">
          <label class="form-label">Comparar con</label>
          <input id="pos-compare-month" type="month" class="form-input" value="${m}">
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
            <input id="pos-show-signatures" type="checkbox" ${S?"checked":""}>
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
    </div>`;let E=[],I=null;const v=p=>{const n=Number(String(p||"").slice(0,4)),a=Number(String(p||"").slice(5,7));if(!Number.isFinite(n)||!Number.isFinite(a)||a<1||a>12)return"";const e=new Date(n,a,0),l=e.getFullYear(),b=String(e.getMonth()+1).padStart(2,"0"),f=String(e.getDate()).padStart(2,"0");return`${l}-${b}-${f}`},i=p=>{if(!p)return"—";const n=new Date(`${p}T00:00:00`);return Number.isNaN(n.getTime())?p:n.toLocaleDateString("es-CO",{day:"2-digit",month:"long",year:"numeric"})},g=(p,n)=>{const a=Number(p||0);return n==="asset"?a:-a},_=p=>p.startsWith("11")?"3.1":p.startsWith("12")||p.startsWith("13")?"3.2":p.startsWith("14")?"3.3":p.startsWith("15")||p.startsWith("16")||p.startsWith("17")||p.startsWith("18")||p.startsWith("19")?"3.4":p.startsWith("21")||p.startsWith("22")||p.startsWith("23")?"3.5":p.startsWith("24")||p.startsWith("25")||p.startsWith("26")||p.startsWith("27")||p.startsWith("28")||p.startsWith("29")?"3.6":p.startsWith("3")?"3.7":"",o=(p,n,a,e,l,b,f,R={},N={},y=!1,U=new Set)=>{const T=p.filter(e),P=new Map(T.map(B=>[B.id,{id:B.id,code:String(B.code||""),name:String(B.name||""),level:Number(B.level||1),parentCode:String(B.parent_code||""),ownNow:g(n[B.id],l),ownCmp:g(a[B.id],l),now:0,cmp:0,twNow:{...R[B.id]||{}},twCmp:{...N[B.id]||{}},children:[]}])),z=new Map;P.forEach(B=>{B.code&&z.set(B.code,B)});const A=[];P.forEach(B=>{const O=B.parentCode?z.get(B.parentCode):null;O?O.children.push(B):A.push(B)});const F=(B,O)=>B.code.localeCompare(O.code);A.sort(F),P.forEach(B=>B.children.sort(F));const G=B=>{let O=B.ownNow,K=B.ownCmp;const rt={...B.twNow},st={...B.twCmp};for(const ut of B.children){const X=G(ut);O+=X.now,K+=X.cmp;for(const[ot,W]of Object.entries(X.twNow||{}))rt[ot]=(rt[ot]||0)+(Number(W)||0);for(const[ot,W]of Object.entries(X.twCmp||{}))st[ot]=(st[ot]||0)+(Number(W)||0)}return B.now=O,B.cmp=K,B.twNow=rt,B.twCmp=st,{now:O,cmp:K,twNow:rt,twCmp:st}};A.forEach(B=>G(B));const L=B=>{const O=[];for(const ut of B.children)O.push(...L(ut));if(!(Math.abs(B.now)>1e-4||Math.abs(B.cmp)>1e-4||O.length>0))return[];const st=[];if(Number(B.level||1)<=f&&(st.push({note:b?_(B.code):"",label:B.name,level:Number(B.level||1),code:String(B.code||""),now:B.now,cmp:B.cmp}),y&&(String(B.code||"").startsWith("1345")||U.has(B.id))&&(O.length===0||B.children.length===0))){const X=B.twNow||{},ot=B.twCmp||{},W=Array.from(new Set([...Object.keys(X),...Object.keys(ot)]));if(W.length>0){W.sort((j,q)=>j.includes("Sin Torre")?1:q.includes("Sin Torre")?-1:j.localeCompare(q,void 0,{numeric:!0}));for(const j of W){const q=X[j]||0,x=ot[j]||0,Y=g(q,l),J=g(x,l);(Math.abs(Y)>1e-4||Math.abs(J)>1e-4)&&st.push({note:"",label:j,level:Number(B.level||1)+1,code:"",now:Y,cmp:J,isTowerSubtotal:!0})}}}return st.push(...O),st},w=A.flatMap(B=>L(B)),V=A.reduce((B,O)=>B+O.now,0),M=A.reduce((B,O)=>B+O.cmp,0);return{detail:w,totalNow:V,totalCmp:M}},k=async()=>{var y,U,H,T;const p=$("#position-results");if(!p)return;const n=getInputVal("pos-month"),a=getInputVal("pos-compare-month");getSelectVal("pos-period-type");const e=getCheckVal("pos-show-notes"),l=getCheckVal("pos-show-signatures"),b=getSelectVal("pos-level"),f=b==="all"?Number.POSITIVE_INFINITY:Number(b||3);if(!n||!a)return showToast("Selecciona ambos meses para el reporte comparativo.","warning");const R=v(n),N=v(a);if(!R||!N)return showToast("Mes inválido. Revisa los filtros.","warning");p.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Estado de Situación Financiera...</div>';try{const{accounts:P}=await ye(),z=!!((y=window.ENABLED_MODULES)!=null&&y.has("copropiedades")||(U=window.ENABLED_MODULES)!=null&&U.has("full")),A=new Set;if(z){try{const lt=await api.getPhBillingConcepts(!1).catch(()=>[]);for(const _t of lt)_t.account_id&&A.add(_t.account_id),_t.cxc_account_id&&A.add(_t.cxc_account_id)}catch{}try{const lt=await ft(["ph_config_v1"],"{}"),_t=JSON.parse(lt||"{}");if(_t.cxc_code){const Ut=P.find(Vt=>Vt.code===_t.cxc_code);Ut&&A.add(Ut.id)}}catch{}P.filter(lt=>String(lt.code||"").startsWith("1345")).forEach(lt=>A.add(lt.id))}const F="",G="",[L,w]=await Promise.all([pb.send(`/api/gravy/report-balances?startDate=${F}&endDate=${R}${z?"&includeProperty=true":""}${$e()}`,{method:"GET"}),pb.send(`/api/gravy/report-balances?startDate=${G}&endDate=${N}${z?"&includeProperty=true":""}${$e()}`,{method:"GET"})]),V=(L==null?void 0:L.saldos)||L||{},M=(L==null?void 0:L.towers)||{},B=(w==null?void 0:w.saldos)||w||{},O=(w==null?void 0:w.towers)||{},K=o(P,V,B,lt=>["11","12","13","14"].some(_t=>String(lt.code||"").startsWith(_t)),"asset",e,f,M,O,z,A),rt=o(P,V,B,lt=>String(lt.code||"").startsWith("1")&&!["11","12","13","14"].some(_t=>String(lt.code||"").startsWith(_t)),"asset",e,f,M,O,z,A),st=o(P,V,B,lt=>["21","22","23","24","25","26","28"].some(_t=>String(lt.code||"").startsWith(_t)),"liability",e,f),ut=o(P,V,B,lt=>String(lt.code||"").startsWith("2")&&!["21","22","23","24","25","26","28"].some(_t=>String(lt.code||"").startsWith(_t)),"liability",e,f),X=o(P,V,B,lt=>String(lt.code||"").startsWith("3"),"equity",e,f),ot=new Map;P.forEach(lt=>ot.set(lt.id,String(lt.code||"")));const W=lt=>{let _t=0;for(const[Ut,Vt]of Object.entries(lt||{})){const Dt=ot.get(Ut);Dt&&["4","5","6","7"].some(Et=>Dt.startsWith(Et))&&(_t-=Number(Vt||0))}return _t},j=W(V),q=W(B),x=K.totalNow+rt.totalNow,Y=K.totalCmp+rt.totalCmp,J=st.totalNow+ut.totalNow,Z=st.totalCmp+ut.totalCmp,et=X.totalNow+j,tt=X.totalCmp+q,at=J+et,it=Z+tt,xt=j>=0?"Resultado del ejercicio (Utilidad neta)":"Resultado del ejercicio (Pérdida neta)";let pt="all",mt=f;const Rt=x||1,At=Y||1,St=at||1,gt=it||1,Wt=oe(x,Y),Jt=oe(J,Z),Qt=oe(et,tt),ht=st.totalNow!==0?K.totalNow/st.totalNow:K.totalNow>0?99:1,Ct=st.totalCmp!==0?K.totalCmp/st.totalCmp:K.totalCmp>0?99:1;let pe="";ht>=1.5?pe='<span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Óptima (≥1.5)</span>':ht>=1?pe='<span class="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Aceptable (≥1.0)</span>':pe='<span class="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">Alerta (&lt;1.0)</span>';const xe=K.totalNow-st.totalNow,ce=K.totalCmp-st.totalCmp,nt=oe(xe,ce),bt=Pt(J,Rt);let Lt="";bt.pct<50?Lt='<span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Bajo (&lt;50%)</span>':bt.pct<=70?Lt='<span class="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Moderado (50-70%)</span>':Lt='<span class="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">Alto (&gt;70%)</span>';let Zt="";if(l){const[lt,_t,Ut,Vt,Dt,Et,jt,It]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);Zt=`
          <div class="p-4 pt-2">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
              ${ve(lt,_t,"")}
              ${ve(Ut,Vt,Dt)}
              ${ve(Et,jt,It)}
            </div>
          </div>`}E=[];const vt=(lt,_t,Ut,Vt,Dt)=>{const Et=Pt(_t.totalNow,Vt),jt=Pt(_t.totalCmp,Dt),It=oe(_t.totalNow,_t.totalCmp);E.push({codigo:"",rubro:lt,nota:"",actual:"",pctActual:"",comparativo:"",pctComparativo:"",varAbsoluta:"",varPorcentual:"",isBold:!0,level:1}),_t.detail.forEach(kt=>{const ee=Number(kt.level||2),be=ee<=2&&!kt.isTowerSubtotal,me="  ".repeat(Math.max(0,ee-2)),Ce=Pt(kt.now,Vt),zt=Pt(kt.cmp,Dt),_e=oe(kt.now,kt.cmp);E.push({codigo:kt.code||"",rubro:`${me}${kt.isTowerSubtotal?"↳ ":""}${kt.label}`,nota:kt.note||"",actual:kt.now,pctActual:Ce.text,comparativo:kt.cmp,pctComparativo:zt.text,varAbsoluta:_e.diff,varPorcentual:_e.pctFmt,level:kt.level,code:kt.code,isBold:be})}),E.push({codigo:"",rubro:Ut,nota:"",actual:_t.totalNow,pctActual:Et.text,comparativo:_t.totalCmp,pctComparativo:jt.text,varAbsoluta:It.diff,varPorcentual:It.pctFmt,isBold:!0,level:2})};vt("Activos corrientes",K,"Total activos corrientes",Rt,At),vt("Activos no corrientes",rt,"Total activos no corrientes",Rt,At);const wt=oe(x,Y);E.push({codigo:"1",rubro:"Total activos",nota:"",actual:x,pctActual:"100.0%",comparativo:Y,pctComparativo:"100.0%",varAbsoluta:wt.diff,varPorcentual:wt.pctFmt,isBold:!0,level:1}),vt("Pasivos corrientes",st,"Total pasivos corrientes",St,gt),vt("Pasivos no corrientes",ut,"Total pasivos no corrientes",St,gt);const Nt=Pt(J,St),Tt=Pt(Z,gt),qt=oe(J,Z);E.push({codigo:"2",rubro:"Total pasivos",nota:"",actual:J,pctActual:Nt.text,comparativo:Z,pctComparativo:Tt.text,varAbsoluta:qt.diff,varPorcentual:qt.pctFmt,isBold:!0,level:1}),E.push({codigo:"3",rubro:"Patrimonio",nota:"",actual:"",pctActual:"",comparativo:"",pctComparativo:"",varAbsoluta:"",varPorcentual:"",isBold:!0,level:1}),X.detail.forEach(lt=>{const _t=Number(lt.level||2),Ut=_t<=2&&!lt.isTowerSubtotal,Vt="  ".repeat(Math.max(0,_t-2)),Dt=Pt(lt.now,St),Et=Pt(lt.cmp,gt),jt=oe(lt.now,lt.cmp);E.push({codigo:lt.code||"",rubro:`${Vt}${lt.isTowerSubtotal?"↳ ":""}${lt.label}`,nota:lt.note||"",actual:lt.now,pctActual:Dt.text,comparativo:lt.cmp,pctComparativo:Et.text,varAbsoluta:jt.diff,varPorcentual:jt.pctFmt,level:lt.level,code:lt.code,isBold:Ut})});const Ht=oe(j,q);E.push({codigo:"3.7",rubro:xt,nota:e?"3.7":"",actual:j,pctActual:Pt(j,St).text,comparativo:q,pctComparativo:Pt(q,gt).text,varAbsoluta:Ht.diff,varPorcentual:Ht.pctFmt,level:2,code:"",isBold:!0});const dt=Pt(et,St),yt=Pt(tt,gt),Ot=oe(et,tt);E.push({codigo:"",rubro:"Total patrimonio",nota:"",actual:et,pctActual:dt.text,comparativo:tt,pctComparativo:yt.text,varAbsoluta:Ot.diff,varPorcentual:Ot.pctFmt,isBold:!0,level:2});const de=oe(at,it);E.push({codigo:"",rubro:"Total pasivos más patrimonio",nota:"",actual:at,pctActual:"100.0%",comparativo:it,pctComparativo:"100.0%",varAbsoluta:de.diff,varPorcentual:de.pctFmt,isBold:!0,level:1});const ae=(lt,_t)=>{const Ut=e?'<th style="width:75px" class="text-center">Nota</th>':"",Vt=(ee,be="bg-blue-500")=>`
          <td class="text-right">
            <div class="inline-flex items-center justify-end gap-1.5 w-full">
              <span class="font-mono text-xs text-gray-700 font-medium">${ee.text}</span>
              <div class="w-10 bg-gray-100 rounded-full h-1.5 overflow-hidden flex-shrink-0">
                <div class="${be} h-1.5 rounded-full" style="width:${ee.barWidth}%"></div>
              </div>
            </div>
          </td>
        `,Dt=(ee,be="")=>{const me=fe(ee);return`<td class="text-right ${be}" style="color:${me.color}">${me.text}</td>`},Et=(ee,be,me,Ce="bg-blue-500")=>ee.detail.filter(zt=>zt.isTowerSubtotal||Number(zt.level||2)<=_t).map(zt=>{const _e=Number(zt.level||2),Ee=12+Math.max(0,_e-2)*16,Se=_e<=2&&!zt.isTowerSubtotal,Te=zt.isTowerSubtotal?"font-medium text-purple-900":Se?"font-bold text-gray-900":"font-normal text-gray-700",Xt=zt.isTowerSubtotal?"font-medium text-purple-900":Se?"font-bold":"font-normal",se=zt.isTowerSubtotal?"bg-purple-50/40":"",ie=Pt(zt.now,be),De=Pt(zt.cmp,me),ge=oe(zt.now,zt.cmp),ue=zt.isTowerSubtotal?`<i class="fas fa-layer-group text-purple-600 mr-1.5 text-xs"></i><span class="text-purple-900">${s(zt.label)}</span>`:`<span class="font-mono text-xxs text-gray-400 mr-1.5">${s(zt.code||"")}</span>${s(zt.label)}`;return lt==="vertical"?`
                <tr data-pos-lvl="${_e}" class="${se}">
                  <td style="padding-left:${Ee}px" class="${Te}">
                    ${ue}
                  </td>
                  ${e?`<td class="text-center font-normal text-gray-500">${s(zt.note)}</td>`:""}
                  ${Dt(zt.now,Xt)}
                  ${Vt(ie,Ce)}
                  ${Dt(zt.cmp,Xt)}
                  ${Vt(De,"bg-gray-400")}
                </tr>`:lt==="comparative"?`
                <tr data-pos-lvl="${_e}" class="${se}">
                  <td style="padding-left:${Ee}px" class="${Te}">
                    ${ue}
                  </td>
                  ${e?`<td class="text-center font-normal text-gray-500">${s(zt.note)}</td>`:""}
                  ${Dt(zt.now,Xt)}
                  ${Dt(zt.cmp,Xt)}
                  <td class="text-right ${Xt}" style="color:${ge.diffFmt.color}">${ge.diffFmt.text}</td>
                  <td class="text-center">${ge.badgeHtml}</td>
                </tr>`:`
                <tr data-pos-lvl="${_e}" class="${se}">
                  <td style="padding-left:${Ee}px" class="${Te}">
                    ${ue}
                  </td>
                  ${e?`<td class="text-center font-normal text-gray-500">${s(zt.note)}</td>`:""}
                  ${Dt(zt.now,Xt)}
                  ${Vt(ie,Ce)}
                  ${Dt(zt.cmp,Xt)}
                  ${Vt(De,"bg-gray-400")}
                  <td class="text-right ${Xt}" style="color:${ge.diffFmt.color}">${ge.diffFmt.text}</td>
                  <td class="text-center">${ge.badgeHtml}</td>
                </tr>`}).join(""),jt=(ee,be,me,Ce,zt,_e=!1,Ee="bg-gray-50/70",Se="bg-blue-600")=>{const Te=Pt(be,Ce),Xt=Pt(me,zt),se=oe(be,me),ie=_e?"font-black text-gray-950 text-sm":"font-bold text-gray-900";return lt==="vertical"?`
            <tr class="${Ee}">
              <td class="${ie}">${s(ee)}</td>
              ${e?"<td></td>":""}
              ${Dt(be,ie)}
              ${Vt(Te,Se)}
              ${Dt(me,ie)}
              ${Vt(Xt,"bg-gray-500")}
            </tr>`:lt==="comparative"?`
            <tr class="${Ee}">
              <td class="${ie}">${s(ee)}</td>
              ${e?"<td></td>":""}
              ${Dt(be,ie)}
              ${Dt(me,ie)}
              <td class="text-right ${ie}" style="color:${se.diffFmt.color}">${se.diffFmt.text}</td>
              <td class="text-center">${se.badgeHtml}</td>
            </tr>`:`
            <tr class="${Ee}">
              <td class="${ie}">${s(ee)}</td>
              ${e?"<td></td>":""}
              ${Dt(be,ie)}
              ${Vt(Te,Se)}
              ${Dt(me,ie)}
              ${Vt(Xt,"bg-gray-500")}
              <td class="text-right ${ie}" style="color:${se.diffFmt.color}">${se.diffFmt.text}</td>
              <td class="text-center">${se.badgeHtml}</td>
            </tr>`};let It="";lt==="vertical"?It=`
            <tr>
              <th>Rubro / Clasificación NIIF</th>
              ${Ut}
              <th class="text-right">${s(i(R))}</th>
              <th class="text-right" style="min-width:115px">% Vert. (Actual)</th>
              <th class="text-right">${s(i(N))}</th>
              <th class="text-right" style="min-width:115px">% Vert. (Comp.)</th>
            </tr>`:lt==="comparative"?It=`
            <tr>
              <th>Rubro / Clasificación NIIF</th>
              ${Ut}
              <th class="text-right">${s(i(R))}</th>
              <th class="text-right">${s(i(N))}</th>
              <th class="text-right">Var. Nominal ($)</th>
              <th class="text-center" style="min-width:110px">Var. Relativa (%)</th>
            </tr>`:It=`
            <tr>
              <th>Rubro / Clasificación NIIF</th>
              ${Ut}
              <th class="text-right">${s(i(R))}</th>
              <th class="text-right" style="min-width:110px">% Vert.</th>
              <th class="text-right">${s(i(N))}</th>
              <th class="text-right" style="min-width:110px">% Vert. Cmp</th>
              <th class="text-right">Var. ($)</th>
              <th class="text-center" style="min-width:105px">Var. (%)</th>
            </tr>`;const kt=lt==="vertical"||lt==="comparative"?e?6:5:e?8:7;return`
          <table class="data-table">
            <thead>${It}</thead>
            <tbody>
              <!-- ACTIVOS -->
              <tr class="bg-blue-50/50"><td class="font-bold text-blue-950" colspan="${kt}"><i class="fas fa-building-columns mr-1.5 text-blue-600"></i>ACTIVOS</td></tr>
              <tr class="bg-blue-50/20"><td class="font-semibold text-blue-900" colspan="${kt}" style="padding-left:12px"><i class="fas fa-angles-right text-xxs mr-1 text-blue-500"></i>Activos Corrientes</td></tr>
              ${Et(K,Rt,At,"bg-blue-500")}
              ${jt("Total activos corrientes",K.totalNow,K.totalCmp,Rt,At,!1,"bg-blue-50/60","bg-blue-600")}

              <tr class="bg-blue-50/20"><td class="font-semibold text-blue-900" colspan="${kt}" style="padding-left:12px"><i class="fas fa-angles-right text-xxs mr-1 text-blue-500"></i>Activos No Corrientes</td></tr>
              ${Et(rt,Rt,At,"bg-blue-500")}
              ${jt("Total activos no corrientes",rt.totalNow,rt.totalCmp,Rt,At,!1,"bg-blue-50/60","bg-blue-600")}

              ${jt("TOTAL ACTIVOS",x,Y,Rt,At,!0,"bg-blue-100/70","bg-blue-700")}

              <!-- PASIVOS -->
              <tr class="bg-amber-50/50"><td class="font-bold text-amber-950" colspan="${kt}"><i class="fas fa-hand-holding-dollar mr-1.5 text-amber-600"></i>PASIVOS</td></tr>
              <tr class="bg-amber-50/20"><td class="font-semibold text-amber-900" colspan="${kt}" style="padding-left:12px"><i class="fas fa-angles-right text-xxs mr-1 text-amber-500"></i>Pasivos Corrientes</td></tr>
              ${Et(st,St,gt,"bg-amber-500")}
              ${jt("Total pasivos corrientes",st.totalNow,st.totalCmp,St,gt,!1,"bg-amber-50/60","bg-amber-600")}

              <tr class="bg-amber-50/20"><td class="font-semibold text-amber-900" colspan="${kt}" style="padding-left:12px"><i class="fas fa-angles-right text-xxs mr-1 text-amber-500"></i>Pasivos No Corrientes</td></tr>
              ${Et(ut,St,gt,"bg-amber-500")}
              ${jt("Total pasivos no corrientes",ut.totalNow,ut.totalCmp,St,gt,!1,"bg-amber-50/60","bg-amber-600")}

              ${jt("TOTAL PASIVOS",J,Z,St,gt,!0,"bg-amber-100/70","bg-amber-700")}

              <!-- PATRIMONIO -->
              <tr class="bg-emerald-50/50"><td class="font-bold text-emerald-950" colspan="${kt}"><i class="fas fa-chart-pie mr-1.5 text-emerald-600"></i>PATRIMONIO</td></tr>
              ${Et(X,St,gt,"bg-emerald-500")}

              <tr class="hover:bg-gray-50 font-semibold" data-pos-lvl="2">
                <td style="padding-left:12px" class="font-bold text-emerald-900">
                  <span class="font-mono text-xxs text-gray-400 mr-1.5">3.7</span>${s(xt)}
                </td>
                ${e?'<td class="text-center font-normal text-gray-500">3.7</td>':""}
                ${Dt(j,"font-bold")}
                ${lt==="vertical"||lt==="all"?Vt(Pt(j,St),"bg-emerald-500"):""}
                ${Dt(q,"font-bold")}
                ${lt==="vertical"||lt==="all"?Vt(Pt(q,gt),"bg-gray-400"):""}
                ${lt==="comparative"||lt==="all"?`
                  <td class="text-right font-bold" style="color:${Ht.diffFmt.color}">${Ht.diffFmt.text}</td>
                  <td class="text-center">${Ht.badgeHtml}</td>
                `:""}
              </tr>

              ${jt("TOTAL PATRIMONIO",et,tt,St,gt,!0,"bg-emerald-100/70","bg-emerald-700")}

              <!-- TOTAL PASIVO + PATRIMONIO -->
              ${jt("TOTAL PASIVOS MÁS PATRIMONIO",at,it,St,gt,!0,"bg-indigo-100/80","bg-indigo-700")}
            </tbody>
          </table>
        `},Ft=()=>{const lt=document.getElementById("pos-table-container");lt&&(lt.innerHTML=ae(pt,mt)),document.querySelectorAll(".pos-view-mode").forEach(_t=>{_t.getAttribute("data-mode")===pt?_t.className="pos-view-mode px-3 py-1.5 rounded-lg font-semibold transition bg-blue-600 text-white shadow-xs":_t.className="pos-view-mode px-3 py-1.5 rounded-lg font-semibold transition text-gray-600 hover:bg-gray-100"})};if(p.innerHTML=`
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
            <div class="text-xl font-bold text-gray-900">${fmt(x)}</div>
            <div class="text-xxs text-gray-400 mt-1 flex justify-between">
              <span>Comp: ${fmt(Y)}</span>
              <span>100.0%</span>
            </div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-scale-balanced text-indigo-500 mr-1.5"></i>Razón Corriente</span>
              ${pe}
            </div>
            <div class="text-xl font-bold text-gray-900">${ht.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2})}x</div>
            <div class="text-xxs text-gray-400 mt-1">Act. Cte / Pas. Cte (Comp: ${Ct.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2})}x)</div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-coins text-emerald-500 mr-1.5"></i>Capital de Trabajo (KTNO)</span>
              ${nt.badgeHtml}
            </div>
            <div class="text-xl font-bold text-gray-900">${fmt(xe)}</div>
            <div class="text-xxs text-gray-400 mt-1">Activo Cte - Pasivo Cte</div>
          </div>

          <div class="bg-white border rounded-2xl p-4 shadow-xs" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
              <span><i class="fas fa-percent text-amber-500 mr-1.5"></i>Endeudamiento</span>
              ${Lt}
            </div>
            <div class="text-xl font-bold text-gray-900">${bt.text}</div>
            <div class="text-xxs text-gray-400 mt-1 flex justify-between">
              <span>Pasivo Total: ${fmt(J)}</span>
              <span>${Jt.pctFmt}</span>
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
          ${ae(pt,mt)}
        </div>

        <div class="px-4 py-2 text-center text-xs italic text-gray-500" style="border-top: 1px solid #F3F4F6">
          Las notas o revelaciones adjuntas son parte integral de los estados financieros.
        </div>
        ${Zt}`,p.querySelectorAll(".pos-view-mode").forEach(lt=>{lt.addEventListener("click",_t=>{const Ut=_t.currentTarget.getAttribute("data-mode");Ut&&Ut!==pt&&(pt=Ut,pt==="kpi"&&(mt=2),Ft())})}),(H=document.getElementById("btn-pos-collapse-grp"))==null||H.addEventListener("click",()=>{mt=2,Ft()}),(T=document.getElementById("btn-pos-expand-all"))==null||T.addEventListener("click",()=>{mt=Number.POSITIVE_INFINITY,Ft()}),l){const[lt,_t,Ut,Vt,Dt,Et,jt,It]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);E.push({rubro:"",nota:"",actual:"",comparativo:""}),E.push({rubro:"Las notas o revelaciones adjuntas son parte integral de los estados financieros.",nota:"",actual:"",comparativo:""}),E.push({rubro:"",nota:"",actual:"",comparativo:""}),E.push({rubro:lt||"________________________",nota:Ut||"________________________",actual:Et||"________________________",comparativo:""}),E.push({rubro:_t||"Representante Legal",nota:`${Vt||"Contador"}${Dt?" ("+Dt+")":""}`,actual:`${jt||"Revisor Fiscal"}${It?" ("+It+")":""}`,comparativo:""})}else E.push({rubro:"",nota:"",actual:"",comparativo:""}),E.push({rubro:"Las notas o revelaciones adjuntas son parte integral de los estados financieros.",nota:"",actual:"",comparativo:""});I={reportMonth:n,compareMonth:a,reportDate:R,compareDate:N,showNotes:e,includeSignatures:l,sections:{actCorr:K,actNoCorr:rt,pasCorr:st,pasNoCorr:ut,patrimonio:X},totals:{totalActivosNow:x,totalActivosCmp:Y,totalPasivosNow:J,totalPasivosCmp:Z,totalPatrimonioNow:et,totalPatrimonioCmp:tt,totalPyPNow:at,totalPyPCmp:it,resultadoNow:j,resultadoCmp:q,resultadoLabel:xt},accounts:P,balNow:V,balCmp:B},$("#btn-exp-position")&&($("#btn-exp-position").disabled=!E.length),$("#btn-pdf-position")&&($("#btn-pdf-position").disabled=!E.length)}catch(P){p.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(P.message)}</div>`,E=[],I=null,$("#btn-exp-position")&&($("#btn-exp-position").disabled=!0),$("#btn-pdf-position")&&($("#btn-pdf-position").disabled=!0)}};(u=$("#btn-gen-position"))==null||u.addEventListener("click",k),(h=$("#btn-exp-position"))==null||h.addEventListener("click",()=>{E.length&&exportToExcel(E,[{key:"codigo",label:"Código"},{key:"rubro",label:"Rubro / Clasificación NIIF"},{key:"nota",label:"Nota NIIF"},{key:"actual",label:`${getInputVal("pos-month")} ($)`},{key:"pctActual",label:"% Vert. (Actual)"},{key:"comparativo",label:`${getInputVal("pos-compare-month")} ($)`},{key:"pctComparativo",label:"% Vert. (Comp.)"},{key:"varAbsoluta",label:"Variación Nominal ($)"},{key:"varPorcentual",label:"Variación Relativa (%)"}],`estado_situacion_financiera_${getInputVal("pos-month")}_vs_${getInputVal("pos-compare-month")}`)}),(c=$("#btn-pdf-position"))==null||c.addEventListener("click",async()=>{if(I)try{const p=re();if(!p)return;const{showNotes:n,sections:a,totals:e,reportDate:l,compareDate:b,reportMonth:f,compareMonth:R}=I,N=new p({orientation:"portrait",unit:"pt",format:"letter"}),y=await Kt(),U=le(N,y,{title:"Estado de Situacion Financiera",subtitles:[`Periodo mensual comparativo: ${f} vs ${R}`,`Cortes: ${l} / ${b}`]}),H=[],T=(L,w,V)=>{H.push([{content:L,colSpan:n?4:3,styles:{fontStyle:"bold",textColor:[13,33,55],fillColor:[245,245,245]}}]),w.detail.forEach(M=>{const B=Number(M.level||2),O=B<=2&&!M.isTowerSubtotal,rt=`${"   ".repeat(Math.max(0,B-2))}${M.isTowerSubtotal?"↳ ":""}${M.label}`,st=M.isTowerSubtotal?{fontStyle:"italic",textColor:[100,40,140]}:O?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]},ut=M.isTowerSubtotal?{fontStyle:"normal",textColor:[100,40,140]}:O?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]};n?H.push([{content:rt,styles:st},{content:M.note||"",styles:{halign:"center",...O?{fontStyle:"bold"}:{}}},{content:ct(M.now),styles:ut},{content:ct(M.cmp),styles:ut}]):H.push([{content:rt,styles:st},{content:ct(M.now),styles:ut},{content:ct(M.cmp),styles:ut}])}),n?H.push([V,"",ct(w.totalNow),ct(w.totalCmp)]):H.push([V,ct(w.totalNow),ct(w.totalCmp)])};T("Activos corrientes",a.actCorr,"Total activos corrientes"),T("Activos no corrientes",a.actNoCorr,"Total activos no corrientes"),n?H.push(["Total activos","",ct(e.totalActivosNow),ct(e.totalActivosCmp)]):H.push(["Total activos",ct(e.totalActivosNow),ct(e.totalActivosCmp)]),T("Pasivos corrientes",a.pasCorr,"Total pasivos corrientes"),T("Pasivos no corrientes",a.pasNoCorr,"Total pasivos no corrientes"),n?H.push(["Total pasivos","",ct(e.totalPasivosNow),ct(e.totalPasivosCmp)]):H.push(["Total pasivos",ct(e.totalPasivosNow),ct(e.totalPasivosCmp)]),H.push([{content:"Patrimonio",colSpan:n?4:3,styles:{fontStyle:"bold",textColor:[13,33,55],fillColor:[245,245,245]}}]),a.patrimonio.detail.forEach(L=>{const w=Number(L.level||2),V=w<=2&&!L.isTowerSubtotal,B=`${"   ".repeat(Math.max(0,w-2))}${L.isTowerSubtotal?"↳ ":""}${L.label}`,O=L.isTowerSubtotal?{fontStyle:"italic",textColor:[100,40,140]}:V?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]},K=L.isTowerSubtotal?{fontStyle:"normal",textColor:[100,40,140]}:V?{fontStyle:"bold",textColor:[13,33,55]}:{fontStyle:"normal",textColor:[70,70,70]};n?H.push([{content:B,styles:O},{content:L.note||"",styles:{halign:"center",...V?{fontStyle:"bold"}:{}}},{content:ct(L.now),styles:K},{content:ct(L.cmp),styles:K}]):H.push([{content:B,styles:O},{content:ct(L.now),styles:K},{content:ct(L.cmp),styles:K}])});const P=e.resultadoLabel||"Resultado del ejercicio";n?H.push([{content:P,styles:{fontStyle:"bold",textColor:[13,33,55]}},"3.7",ct(e.resultadoNow),ct(e.resultadoCmp)]):H.push([{content:P,styles:{fontStyle:"bold",textColor:[13,33,55]}},ct(e.resultadoNow),ct(e.resultadoCmp)]),n?H.push(["Total patrimonio","",ct(e.totalPatrimonioNow),ct(e.totalPatrimonioCmp)]):H.push(["Total patrimonio",ct(e.totalPatrimonioNow),ct(e.totalPatrimonioCmp)]),n?H.push(["Total pasivos mas patrimonio","",ct(e.totalPyPNow),ct(e.totalPyPCmp)]):H.push(["Total pasivos mas patrimonio",ct(e.totalPyPNow),ct(e.totalPyPCmp)]);const z=n?[[{content:"Rubro",styles:{halign:"left"}},{content:"Nota",styles:{halign:"center"}},{content:String(l),styles:{halign:"right"}},{content:String(b),styles:{halign:"right"}}]]:[[{content:"Rubro",styles:{halign:"left"}},{content:String(l),styles:{halign:"right"}},{content:String(b),styles:{halign:"right"}}]];N.autoTable({startY:U.startY,head:z,body:H,theme:"plain",margin:{top:U.startY,left:U.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.3,textColor:[55,55,55],cellPadding:2.5,lineWidth:0},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",lineWidth:{bottom:.25}},columnStyles:n?{0:{cellWidth:280,halign:"left"},1:{cellWidth:54,halign:"center"},2:{cellWidth:110,halign:"right"},3:{cellWidth:110,halign:"right"}}:{0:{cellWidth:334,halign:"left"},1:{cellWidth:110,halign:"right"},2:{cellWidth:110,halign:"right"}},didParseCell:L=>{var M;if(L.section==="head"){n?L.column.index===0?L.cell.styles.halign="left":L.column.index===1?L.cell.styles.halign="center":(L.column.index===2||L.column.index===3)&&(L.cell.styles.halign="right"):L.column.index===0?L.cell.styles.halign="left":(L.column.index===1||L.column.index===2)&&(L.cell.styles.halign="right");return}if(L.section!=="body")return;const w=(M=H[L.row.index])==null?void 0:M[0];if(typeof w=="object"&&(w!=null&&w.colSpan))return;String(w||"").toLowerCase().startsWith("total ")&&(L.cell.styles.fontStyle="bold",L.cell.styles.fillColor=[236,236,236],L.cell.styles.textColor=[13,33,55])}});let A=N.lastAutoTable.finalY+25;N.setFont("helvetica","italic"),N.setFontSize(7.5),N.setTextColor(100,100,100),N.text("Las notas o revelaciones adjuntas son parte integral de los estados financieros.",N.internal.pageSize.getWidth()/2,A,{align:"center"}),A+=15;let F=[];try{const L=getInputVal("pos-month");L&&(F=await Oe(L,"ESF"))}catch{}if(F.length>0){const L=ro(N,F,U.marginLeft,N.internal.pageSize.getWidth(),I.accounts,I.balNow,I.balCmp);I.includeSignatures&&await Ie(N,L)}else I.includeSignatures&&await Ie(N,A);const G=N.internal.getNumberOfPages();for(let L=1;L<=G;L++)N.setPage(L),te(N,L);N.save(`estado_situacion_financiera_${f}_vs_${R}.pdf`)}catch(p){showToast(`Error al generar PDF: ${p.message}`,"error")}})}async function Aa(t,r,d){return pb.send(`/api/gravy/report-journal?fromDate=${t}&toDate=${r}&txTypeId=${d||""}${$e()}`,{method:"GET"})}async function To(){var S,E,I;const t=Gt();if(!t)return;const r=todayStr().slice(0,7);let d=[];try{d=await API.getTxTypes()}catch{d=[]}t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137">Libro Diario</h4>
      <div class="grid grid-cols-1 md:grid-cols-8 gap-3">
        <div class="form-group">
          <label class="form-label">Libro Contable</label>
          <select id="journal-book-type" class="form-input">
            <option value="niif" ${$t.bookType==="niif"?"selected":""}>📘 NIIF (Financiero)</option>
            <option value="local" ${$t.bookType==="local"?"selected":""}>📙 Local (Fiscal)</option>
            <option value="all" ${$t.bookType==="all"?"selected":""}>📚 Multilibro (Todos)</option>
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
            ${d.map(v=>`<option value="${s(v.id)}">${s(v.code||"")} - ${s(v.name||"")}</option>`).join("")}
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
    </div>`;let C=[],m=null;const D=async()=>{const v=$("#journal-results");if(!v)return;const i=getSelectVal("journal-book-type");i&&($t.bookType=i,localStorage.setItem("report_book_type",i));const g=getInputVal("journal-month-from"),_=getInputVal("journal-month-to"),o=getSelectVal("journal-tx-type"),k=getSelectVal("journal-format")||"detailed",u=Co(g,_);if(!u)return showToast("Rango mensual inválido. Verifica Desde/Hasta.","warning");v.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Libro Diario...</div>';try{const h=localStorage.getItem("active_branch_id")||"TODAS",c=h==="TODAS"||h==="ALL"||!h,n=(await Aa(u.fromDate,u.toDate,o)).map(H=>({fecha:H.fecha||"",comprobante:H.comprobante||"",descripcion:H.descripcion||"",tercero:H.tercero||"—",terceroDoc:H.terceroDoc||"",cuenta:`${H.accountCode||""} - ${H.accountName||""}`.trim(),accountCode:H.accountCode||"",accountName:H.accountName||"",doc_cruce:H.doc_cruce||"",debito:Number(H.debito||0),credito:Number(H.credito||0),typeId:H.typeId,typeCode:H.typeCode,typeName:H.typeName,sucursal:H.sucursal||"Principal"})).sort((H,T)=>`${H.fecha}|${H.comprobante}|${H.cuenta}`.localeCompare(`${T.fecha}|${T.comprobante}|${T.cuenta}`)),a=n.reduce((H,T)=>H+Number(T.debito||0),0),e=n.reduce((H,T)=>H+Number(T.credito||0),0),l=[];let b=null;for(const H of n)(!b||b.comprobante!==H.comprobante)&&(b={comprobante:H.comprobante,fecha:H.fecha,descripcion:H.descripcion,tercero:H.tercero,terceroDoc:H.terceroDoc,lines:[],totalDeb:0,totalCre:0},l.push(b)),b.lines.push(H),b.totalDeb+=H.debito,b.totalCre+=H.credito;const f=new Map;for(const H of n){const T=H.typeId;f.has(T)||f.set(T,{typeId:T,typeCode:H.typeCode,typeName:H.typeName,accountsMap:new Map});const P=f.get(T),z=H.accountCode;P.accountsMap.has(z)||P.accountsMap.set(z,{accountCode:z,accountName:H.accountName,debit:0,credit:0});const A=P.accountsMap.get(z);A.debit+=H.debito,A.credit+=H.credito}const R=Array.from(f.values()).sort((H,T)=>H.typeCode.localeCompare(T.typeCode));let N="";k==="summarized"?N=R.length?R.map(H=>{const T=Array.from(H.accountsMap.values()).sort((A,F)=>A.accountCode.localeCompare(F.accountCode)),P=T.reduce((A,F)=>A+F.debit,0),z=T.reduce((A,F)=>A+F.credit,0);return`
            <tr style="background-color: #F9FAFB; font-weight: bold; border-top: 1.5px solid #E5E7EB;">
              <td colspan="4" class="text-left" style="color: #0D2137; padding-top: 6px; padding-bottom: 6px;">
                Tipo de Transacción: <strong>${s(H.typeCode)} - ${s(H.typeName)}</strong>
              </td>
            </tr>
            ${T.map(A=>`
              <tr>
                <td>${s(A.accountCode)}</td>
                <td>${s(A.accountName)}</td>
                <td class="text-right">${A.debit>0?fmt(A.debit):"—"}</td>
                <td class="text-right">${A.credit>0?fmt(A.credit):"—"}</td>
              </tr>
            `).join("")}
            <tr class="font-semibold text-xs" style="background-color: #F3F4F6; border-bottom: 1.5px solid #D1D5DB;">
              <td colspan="2" class="text-right font-bold" style="color: #4B5563">Subtotal ${s(H.typeCode)}</td>
              <td class="text-right font-bold" style="color: #111827">${fmt(P)}</td>
              <td class="text-right font-bold" style="color: #111827">${fmt(z)}</td>
            </tr>
          `}).join(""):'<tr><td colspan="4" class="text-center py-10" style="color:#9CA3AF">No hay movimientos para reportar.</td></tr>':N=l.length?l.map(H=>H.lines.map((T,P)=>{const z=P===0;return`
              <tr>
                <td>${z?s(T.fecha):""}</td>
                <td>${z?`<strong>${s(T.comprobante)}</strong>`:""}</td>
                ${c?`<td><span class="px-1.5 py-0.5 rounded bg-gray-100 text-gray-700 font-semibold text-[10.5px]">${s(T.sucursal)}</span></td>`:""}
                <td>${z?T.terceroDoc?`<div class="font-medium text-slate-800 leading-tight">${s(T.tercero)}</div><div class="text-[11px] text-slate-500 font-mono mt-0.5"><i class="fas fa-id-card text-slate-400 mr-1 text-[10px]"></i>${s(T.terceroDoc)}</div>`:s(T.tercero):""}</td>
                <td>${s(T.cuenta)}</td>
                <td>${T.doc_cruce?`<span class="badge" style="background:#F3F4F6;color:#374151;font-family:monospace;font-size:11px">${s(T.doc_cruce)}</span>`:'<span class="text-gray-400">—</span>'}</td>
                <td class="text-xs text-gray-500" style="max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${s(T.descripcion||"")}">${s(T.descripcion||"")}</td>
                <td class="text-right">${fmt(T.debito)}</td>
                <td class="text-right">${fmt(T.credito)}</td>
              </tr>
            `}).join("")+`
            <tr class="font-semibold" style="background-color: #F9FAFB; border-bottom: 1.5px solid #E5E7EB;">
              <td colspan="${c?7:6}" class="text-right text-xs" style="color: #4B5563">Subtotal ${s(H.comprobante)}</td>
              <td class="text-right" style="color: #111827">${fmt(H.totalDeb)}</td>
              <td class="text-right" style="color: #111827">${fmt(H.totalCre)}</td>
            </tr>
          `).join(""):`<tr><td colspan="${c?9:8}" class="text-center py-10" style="color:#9CA3AF">No hay movimientos para reportar.</td></tr>`;const y=k==="summarized"?'<thead><tr><th>Código Cuenta</th><th>Cuenta</th><th class="text-right">Débito</th><th class="text-right">Crédito</th></tr></thead>':`<thead><tr><th>Fecha</th><th>Comp.</th>${c?"<th>Sucursal</th>":""}<th>Tercero</th><th>Cuenta</th><th>Doc. Cruce</th><th>Descripción</th><th class="text-right">Débito</th><th class="text-right">Crédito</th></tr></thead>`,U=k==="summarized"?2:c?7:6;v.innerHTML=`
        <div class="p-4 border-b" style="border-color:#F3F4F6">
          <p class="text-sm" style="color:#6B7280">Período: <strong>${s(g)}</strong> a <strong>${s(_)}</strong> · Comprobantes: <strong>${fmtN(l.length)}</strong> · Débito: <strong>${fmt(a)}</strong> · Crédito: <strong>${fmt(e)}</strong></p>
        </div>
        <div class="overflow-x-auto" style="max-height:420px">
          <table class="data-table">
            ${y}
            <tbody>
              ${N}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="${U}" class="font-bold">TOTAL GENERAL</td>
                <td class="text-right font-bold">${fmt(a)}</td>
                <td class="text-right font-bold">${fmt(e)}</td>
              </tr>
            </tfoot>
          </table>
        </div>`,C=n,m={fromMonth:g,toMonth:_,txTypeId:o,format:k,totalDeb:a,totalCre:e,showSucursalColumn:c},$("#btn-exp-journal")&&($("#btn-exp-journal").disabled=!n.length),$("#btn-pdf-journal")&&($("#btn-pdf-journal").disabled=!n.length)}catch(h){v.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(h.message)}</div>`,C=[],m=null,$("#btn-exp-journal")&&($("#btn-exp-journal").disabled=!0),$("#btn-pdf-journal")&&($("#btn-pdf-journal").disabled=!0)}};(S=$("#btn-gen-journal"))==null||S.addEventListener("click",D),(E=$("#btn-exp-journal"))==null||E.addEventListener("click",()=>{if(!C.length||!m)return;const v=[];if(m.format==="summarized"){const i=new Map;for(const _ of C){const o=_.typeId;i.has(o)||i.set(o,{typeCode:_.typeCode,typeName:_.typeName,accountsMap:new Map});const k=i.get(o),u=_.accountCode;k.accountsMap.has(u)||k.accountsMap.set(u,{accountCode:u,accountName:_.accountName,debit:0,credit:0});const h=k.accountsMap.get(u);h.debit+=_.debito,h.credit+=_.credito}Array.from(i.values()).sort((_,o)=>_.typeCode.localeCompare(o.typeCode)).forEach(_=>{Array.from(_.accountsMap.values()).sort((k,u)=>k.accountCode.localeCompare(u.accountCode)).forEach(k=>{v.push({tipo_transaccion:`${_.typeCode} - ${_.typeName}`,codigo_cuenta:k.accountCode,cuenta:k.accountName,debito:k.debit,credito:k.credit})})}),v.push({tipo_transaccion:"TOTAL GENERAL",codigo_cuenta:"",cuenta:"",debito:m.totalDeb,credito:m.totalCre,isBold:!0}),exportToExcel(v,[{key:"tipo_transaccion",label:"Tipo Transacción"},{key:"codigo_cuenta",label:"Cod. Cuenta"},{key:"cuenta",label:"Cuenta"},{key:"debito",label:"Debe"},{key:"credito",label:"Haber"}],`libro_diario_resumido_${m.fromMonth}_a_${m.toMonth}`)}else{const i=!!m.showSucursalColumn;C.forEach(o=>{const k={fecha:o.fecha,comprobante:o.comprobante};i&&(k.sucursal=o.sucursal),k.tercero_doc=o.terceroDoc||"",k.tercero=o.tercero,k.cuenta=o.cuenta,k.doc_cruce=o.doc_cruce||"—",k.descripcion=o.descripcion,k.debito=o.debito,k.credito=o.credito,k.isBold=!1,v.push(k)});const g={fecha:"TOTAL GENERAL",comprobante:""};i&&(g.sucursal=""),g.tercero_doc="",g.tercero="",g.cuenta="",g.doc_cruce="",g.descripcion="",g.debito=m.totalDeb,g.credito=m.totalCre,g.isBold=!0,v.push(g);const _=[{key:"fecha",label:"Fecha"},{key:"comprobante",label:"Comp."}];i&&_.push({key:"sucursal",label:"Sucursal"}),_.push({key:"tercero_doc",label:"NIT / Doc."},{key:"tercero",label:"Tercero"},{key:"cuenta",label:"Cuenta"},{key:"doc_cruce",label:"Doc. Cruce"},{key:"descripcion",label:"Descripcion"},{key:"debito",label:"Debito"},{key:"credito",label:"Credito"}),exportToExcel(v,_,`libro_diario_detallado_${m.fromMonth}_a_${m.toMonth}`)}}),(I=$("#btn-pdf-journal"))==null||I.addEventListener("click",async()=>{if(!(!C.length||!m))try{const v=re();if(!v)return;const i=!!m.showSucursalColumn,g=new v({orientation:i?"landscape":"portrait",unit:"pt",format:"letter"}),_=await Kt(),o=d.find(c=>String(c.id)===String(m.txTypeId)),k=le(g,_,{title:"Libro Diario",subtitles:[`Periodo mensual: ${m.fromMonth} a ${m.toMonth}`,`Tipo de transaccion: ${o?`${o.code||""} - ${o.name||""}`:"Todos"}`,`Formato: ${m.format==="summarized"?"Resumido":"Detallado"}`]}),u=[];if(m.format==="summarized"){const c=new Map;for(const n of C){const a=n.typeId;c.has(a)||c.set(a,{typeCode:n.typeCode,typeName:n.typeName,accountsMap:new Map});const e=c.get(a),l=n.accountCode;e.accountsMap.has(l)||e.accountsMap.set(l,{accountCode:l,accountName:n.accountName,debit:0,credit:0});const b=e.accountsMap.get(l);b.debit+=n.debito,b.credit+=n.credito}Array.from(c.values()).sort((n,a)=>n.typeCode.localeCompare(a.typeCode)).forEach(n=>{const a=Array.from(n.accountsMap.values()).sort((b,f)=>b.accountCode.localeCompare(f.accountCode)),e=a.reduce((b,f)=>b+f.debit,0),l=a.reduce((b,f)=>b+f.credit,0);u.push([{content:`Tipo de Transacción: ${n.typeCode} - ${n.typeName}`,colSpan:4,styles:{fontStyle:"bold",fillColor:[249,250,251]}}]),a.forEach(b=>{u.push([b.accountCode,b.accountName,b.debit>0?Q(b.debit):"—",b.credit>0?Q(b.credit):"—"])}),u.push([{content:`Subtotal ${n.typeCode}`,colSpan:2,styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}},{content:Q(e),styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}},{content:Q(l),styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}}])}),u.push([{content:"TOTAL GENERAL",colSpan:2,styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}},{content:Q(m.totalDeb),styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}},{content:Q(m.totalCre),styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}}]),g.autoTable({startY:k.startY,head:[["Código Cuenta","Cuenta","Débito","Crédito"]],body:u,theme:"plain",margin:{top:k.startY,left:k.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[55,55,55],cellPadding:3,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:8,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:80},1:{cellWidth:244},2:{cellWidth:120,halign:"right"},3:{cellWidth:120,halign:"right"}},didParseCell:n=>{n.section==="body"&&n.row.index===u.length-1&&(n.cell.styles.fontStyle="bold",n.cell.styles.fillColor=[236,236,236],n.cell.styles.textColor=[13,33,55],n.cell.styles.lineWidth={top:.2},n.cell.styles.lineColor=[13,33,55])},didDrawPage:n=>te(g,n.pageNumber)})}else{const c=[];let p=null;for(const e of C)(!p||p.comprobante!==e.comprobante)&&(p={comprobante:e.comprobante,fecha:e.fecha,descripcion:e.descripcion,tercero:e.tercero,lines:[],totalDeb:0,totalCre:0},c.push(p)),p.lines.push(e),p.totalDeb+=e.debito,p.totalCre+=e.credito;const n=i?[["Fecha","Comp.","Sucursal","Tercero","Cuenta","Doc. Cruce","Descripción","Débito","Crédito"]]:[["Fecha","Comp.","Tercero","Cuenta","Doc. Cruce","Descripción","Débito","Crédito"]],a=i?7:6;c.forEach(e=>{e.lines.forEach((l,b)=>{const f=[b===0?l.fecha:"",b===0?l.comprobante:""];i&&f.push(l.sucursal);const R=b===0?l.terceroDoc?`${l.terceroDoc}
${l.tercero}`:l.tercero:"";f.push(R,l.cuenta,l.doc_cruce||"—",l.descripcion,Q(l.debito),Q(l.credito)),u.push(f)}),u.push([{content:`Subtotal ${e.comprobante}`,colSpan:a,styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}},{content:Q(e.totalDeb),styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}},{content:Q(e.totalCre),styles:{fontStyle:"bold",halign:"right",fillColor:[243,244,246]}}])}),u.push([{content:"TOTAL GENERAL",colSpan:a,styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}},{content:Q(m.totalDeb),styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}},{content:Q(m.totalCre),styles:{fontStyle:"bold",halign:"right",fillColor:[230,230,230]}}]),g.autoTable({startY:k.startY,head:n,body:u,theme:"plain",margin:{top:k.startY,left:k.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.5,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:i?{0:{cellWidth:48},1:{cellWidth:50},2:{cellWidth:55},3:{cellWidth:95},4:{cellWidth:105},5:{cellWidth:60},6:{cellWidth:191},7:{cellWidth:70,halign:"right"},8:{cellWidth:70,halign:"right"}}:{0:{cellWidth:48},1:{cellWidth:50},2:{cellWidth:85},3:{cellWidth:95},4:{cellWidth:56},5:{cellWidth:100},6:{cellWidth:65,halign:"right"},7:{cellWidth:65,halign:"right"}},didParseCell:e=>{e.section==="body"&&e.row.index===u.length-1&&(e.cell.styles.fontStyle="bold",e.cell.styles.fillColor=[236,236,236],e.cell.styles.textColor=[13,33,55],e.cell.styles.lineWidth={top:.2},e.cell.styles.lineColor=[13,33,55])},didDrawPage:e=>te(g,e.pageNumber)})}const h=i?`libro_diario_multisucursal_${m.fromMonth}_a_${m.toMonth}.pdf`:`libro_diario_${m.fromMonth}_a_${m.toMonth}.pdf`;g.save(h)}catch(v){showToast(`Error al generar PDF: ${v.message}`,"error")}})}async function No(){var r,d,C;const t=Gt();if(t){t.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Libro Auxiliar...</div>';try{const m=!!((r=window.ENABLED_MODULES)!=null&&r.has("copropiedades")||(d=window.ENABLED_MODULES)!=null&&d.has("full")),[{accounts:D},S]=await Promise.all([ye(),ke()]);let E=[];if(m)try{E=await pb.send("/api/collections/ph_properties/records?sort=code&perPage=500",{method:"GET"}).then(v=>v.items||[])}catch{E=[]}const I=E.map(v=>`<option value="${s(v.id)}">[${s(v.code)}] ${s(v.name)}${v.tower?" — Torre "+s(v.tower):""}${v.apartment?" Apto "+s(v.apartment):""}</option>`).join("");t.innerHTML=`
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
        ${m&&E.length>0?`
        <!-- Filtro por Unidad Habitacional PH -->
        <div class="mb-3">
          <label class="text-xs font-semibold block mb-1" style="color:#6B7280">
            <i class="fas fa-building mr-1" style="color:#7C3AED"></i>
            Filtrar por Unidad Habitacional <span class="ml-1 text-xs font-normal" style="color:#9CA3AF">(opcional — solo movimientos vinculados al inmueble)</span>
          </label>
          <select id="aux-property-id" class="form-input" style="max-width:480px">
            <option value="">— Todas las unidades —</option>
            ${I}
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
      <div id="aux-results" class="p-4 text-sm" style="color:#6B7280">Configura filtros y pulsa Generar.</div>`,ca(document.getElementById("aux-account-search"),document.getElementById("aux-account"),document.getElementById("aux-account-results"),D),Ve(document.getElementById("aux-third-search"),document.getElementById("aux-third"),document.getElementById("aux-third-results"),S),(C=$("#btn-gen-aux"))==null||C.addEventListener("click",Ao)}catch(m){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(m.message)}</div>`}}}function to(){const t=$("#aux-tx-detail-overlay");t&&t.remove()}async function Da(t){var r,d;if(to(),typeof window.seeTxDetail=="function")return window.seeTxDetail(t);try{const C=document.createElement("div");C.id="aux-tx-detail-overlay",C.style.cssText="position:fixed;inset:0;z-index:1200;background:rgba(13,33,55,.45);display:flex;align-items:center;justify-content:center;padding:20px",C.innerHTML='<div class="rounded-2xl border bg-white p-6 text-center" style="width:min(1080px,96vw);max-height:92vh;overflow:auto;border-color:#D1D5DB;box-shadow:0 24px 60px rgba(0,0,0,.25);color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando comprobante...</div>',document.body.appendChild(C);const m=await pb.get("transactions",t,{expand:"tx_type_id,third_party_id,user_id"}),D=await API.getTxLines(t);C.innerHTML=`
      <div class="rounded-2xl border bg-white" style="width:min(1080px,96vw);max-height:92vh;overflow:auto;border-color:#D1D5DB;box-shadow:0 24px 60px rgba(0,0,0,.25)">
        <div class="flex items-center justify-between px-4 py-3 border-b" style="border-color:#E5E7EB">
          <h4 class="font-bold" style="color:#0D2137">Comprobante ${s(m.number||"")}</h4>
          <button class="btn btn-outline btn-sm" onclick="closeAuxTxDetailPanel()"><i class="fas fa-xmark"></i> Cerrar</button>
        </div>
        <div class="p-4">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4 text-sm">
            <div><strong>Fecha:</strong> ${s(m.date||"—")}</div>
            <div><strong>Tercero:</strong> ${s(((d=(r=m.expand)==null?void 0:r.third_party_id)==null?void 0:d.name)||"—")}</div>
            <div><strong>Estado:</strong> ${s(m.status||"—")}</div>
          </div>
          <p class="mb-3" style="color:#6B7280">${s(m.description||"")}</p>
          <div class="overflow-x-auto" style="max-height:260px">
            <table class="data-table">
              <thead><tr><th>Cuenta</th><th>Tercero línea</th><th>Doc. Cruce</th><th>Descripción</th><th>Débito</th><th>Crédito</th></tr></thead>
              <tbody>
                ${D.map(S=>{var I,v,i,g,_,o;const E=String(S.description||"").trim()||String(m.description||"").trim();return`<tr>
                  <td>${s(((v=(I=S.expand)==null?void 0:I.account_id)==null?void 0:v.code)||"")} - ${s(((g=(i=S.expand)==null?void 0:i.account_id)==null?void 0:g.name)||"")}</td>
                  <td>${s(((o=(_=S.expand)==null?void 0:_.third_party_id)==null?void 0:o.name)||"—")}</td>
                  <td>${S.cross_doc_ref?`<span class="badge" style="background:#F3F4F6;color:#374151">${s(S.cross_doc_ref)}</span>`:"—"}</td>
                  <td title="${s(E)}" style="max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${s(E||"—")}</td>
                  <td>${fmt(S.debit||0)}</td>
                  <td>${fmt(S.credit||0)}</td>
                </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="flex justify-end mt-3">
            <button class="btn btn-outline btn-sm" style="border-color:#374151;color:#374151" onclick="printTxNotaContable('${s(t)}')"><i class="fas fa-print"></i> Imprimir nota contable</button>
          </div>
        </div>
      </div>`,C.addEventListener("click",S=>{S.target===C&&to()})}catch(C){const m=$("#aux-tx-detail-overlay");m&&(m.innerHTML=`<div class="rounded-xl border p-4 bg-white" style="width:min(780px,92vw);border-color:#FCA5A5;background:#FEF2F2;color:#991B1B"><div class="flex items-center justify-between gap-2"><div><i class="fas fa-circle-exclamation mr-2"></i>${s(C.message)}</div><button class="btn btn-outline btn-sm" onclick="closeAuxTxDetailPanel()">Cerrar</button></div></div>`)}}async function Ao(){var S,E,I,v,i,g,_,o,k;const t=$("#aux-results");if(!t)return;const r=getSelectVal("aux-mode");let d=getSelectVal("aux-account"),C=getSelectVal("aux-third");const m=(((S=$("#aux-date-from"))==null?void 0:S.value)||"").trim(),D=(((E=$("#aux-date-to"))==null?void 0:E.value)||"").trim();if(!m||!D){t.innerHTML='<div class="p-4 text-center text-orange-500 font-semibold"><i class="fas fa-exclamation-triangle mr-2"></i>Por favor selecciona ambas fechas (desde y hasta) para generar el Libro Auxiliar.</div>',showToast("Selecciona ambas fechas (desde/hasta).","warning");return}t.innerHTML='<div class="p-4 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando...</div>';try{const[{accounts:u},h]=await Promise.all([ye(),ke()]),c=(I=$("#aux-account-search"))==null?void 0:I.value.trim();if(c&&!d){const W=u.find(j=>String(j.code||"").trim()===c||`${j.code} - ${j.name}`===c);if(W){d=W.id;const j=document.getElementById("aux-account");j&&(j.value=W.id)}else{t.innerHTML='<div class="p-4 text-center text-orange-500 font-semibold"><i class="fas fa-exclamation-triangle mr-2"></i>Por favor selecciona una cuenta válida de la lista sugerida.</div>',showToast("Selecciona una cuenta sugerida válida.","warning");return}}const p=(v=$("#aux-third-search"))==null?void 0:v.value.trim();if(p&&!C){const W=h.find(j=>String(j.doc_number||"").trim()===p||`${j.doc_number||""} - ${j.name}`===p);if(W){C=W.id;const j=document.getElementById("aux-third");j&&(j.value=W.id)}else{t.innerHTML='<div class="p-4 text-center text-orange-500 font-semibold"><i class="fas fa-exclamation-triangle mr-2"></i>Por favor selecciona un tercero válido de la lista sugerida.</div>',showToast("Selecciona un tercero sugerido válido.","warning");return}}let n=null;if(d){const W=u.find(j=>j.id===d);if(W){const j=String(W.code||"");n=new Set(u.filter(q=>{const x=String(q.code||"");return x===j||x.startsWith(j)}).map(q=>q.id))}else n=new Set([d])}const a=n?Array.from(n).join(","):"",e=(((i=document.getElementById("aux-property-id"))==null?void 0:i.value)||"").trim(),l=e?`&propertyId=${encodeURIComponent(e)}`:"",b=await pb.send(`/api/gravy/report-auxiliary?fromDate=${m}&toDate=${D}&accountIds=${a}&thirdId=${C||""}${l}${$e()}`,{method:"GET"}),{openingBalances:f,periodLines:R}=b,N=!!((g=window.ENABLED_MODULES)!=null&&g.has("copropiedades")||(_=window.ENABLED_MODULES)!=null&&_.has("full")),y=new Map(u.map(W=>[W.id,W])),U=new Map(h.map(W=>[W.id,W])),H=new Map,T=new Map,P=new Map;for(const W of f||[]){const j=Number(W.balance||0),q=String(W.accountId||""),x=String(W.thirdId||"NO_TERCERO"),Y=String(W.docCruce||"NO_CRUCE");H.set(q,(H.get(q)||0)+j);const J=`${q}|${x}`;T.set(J,(T.get(J)||0)+j);const Z=`${q}|${x}|${Y}`;P.set(Z,(P.get(Z)||0)+j)}const z=(R||[]).map(W=>{const j=W.accountManejaCruce===1||W.accountManejaCruce===!0||W.accountManejaCruce==="1",q=W.thirdName||"Sin tercero",x=W.thirdDoc||"",J=`${N&&(W.propertyCode||W.propertyName)?`[${W.propertyCode||""}${W.propertyCode&&W.propertyName?" - ":""}${W.propertyName||""}] `:""}${x?`${x} - ${q}`:q}`;return{fecha:W.fecha||"",comprobante:W.comprobante||"",txId:W.txId||"",cuenta:`${W.accountCode} - ${W.accountName}`.trim(),accountCode:W.accountCode,accountName:W.accountName,tercero:J,thirdName:q,thirdDoc:x,doc_cruce:W.doc_cruce||"",descripcion:W.descripcion||"",debito:Number(W.debito||0),credito:Number(W.credito||0),keyCuenta:`${W.accountCode} - ${W.accountName}`.trim(),keyTercero:J,accountId:W.accountId,accountNature:W.accountNature||"debit",accountManejaCruce:j,thirdId:W.thirdId||"NO_TERCERO",isOpeningRow:!1}}),A=new Set,F=new Set,G=new Set;for(const W of z){const j=W.doc_cruce?W.doc_cruce:W.accountManejaCruce?"SIN_DOC":"NO_CRUCE";A.add(`${W.accountId}|${W.thirdId}|${j}`),F.add(`${W.accountId}|${W.thirdId}`),G.add(W.accountId)}for(const W of f||[]){const j=Number(W.balance||0);if(Math.abs(j)<1e-4)continue;const q=String(W.accountId||""),x=String(W.thirdId||"NO_TERCERO"),Y=String(W.docCruce||"NO_CRUCE"),J=y.get(q)||{code:"",name:"Cuenta desconocida",nature:"debit",maneja_cruce:!1},Z=J.maneja_cruce===1||J.maneja_cruce===!0||J.maneja_cruce==="1";let et=!1;if(r==="cuenta-sin-tercero")G.has(q)||(et=!0,G.add(q));else{const tt=`${q}|${x}`;F.has(tt)||(et=!0,F.add(tt))}if(et){const tt=U.get(x),at=(tt==null?void 0:tt.name)||(x==="NO_TERCERO"?"Sin tercero":"Tercero"),it=(tt==null?void 0:tt.doc_number)||"",xt=`${it?`${it} - ${at}`:at}`,pt=Y==="NO_CRUCE"||Y==="SIN_DOC"?"":Y;z.push({fecha:m,comprobante:"SALDO INICIAL",txId:"",cuenta:`${J.code} - ${J.name}`.trim(),accountCode:J.code,accountName:J.name,tercero:xt,thirdName:at,thirdDoc:it,doc_cruce:pt,descripcion:"SALDO ANTERIOR PENDIENTE",debito:0,credito:0,keyCuenta:`${J.code} - ${J.name}`.trim(),keyTercero:xt,accountId:q,accountNature:J.nature||"debit",accountManejaCruce:Z,thirdId:x,isOpeningRow:!0})}}if(!z.length&&!(f||[]).some(W=>Math.abs(Number(W.balance||0))>1e-4)){t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF">No hay movimientos ni saldos para los filtros seleccionados.</div>';return}const L=r==="tercero-cuenta"?"keyTercero":"keyCuenta",w=r==="tercero-cuenta"?"keyCuenta":"keyTercero",V=r==="cuenta-sin-tercero"?"Cuenta":r==="tercero-cuenta"?N?"Inmueble / Tercero":"Tercero":"Cuenta",M=r==="cuenta-sin-tercero"?"Sin Terceros":r==="tercero-cuenta"?"Cuenta":N?"Inmueble / Tercero":"Tercero";if(r==="cuenta-sin-tercero"?z.sort((W,j)=>{const q=W.accountCode||"",x=j.accountCode||"";if(q!==x)return q.localeCompare(x,void 0,{numeric:!0});if(W.isOpeningRow!==j.isOpeningRow)return W.isOpeningRow?-1:1;const Y=W.fecha||"",J=j.fecha||"";if(Y!==J)return Y.localeCompare(J);const Z=W.comprobante||"",et=j.comprobante||"",tt=Z.localeCompare(et,void 0,{numeric:!0});if(tt!==0)return tt;const at=W.doc_cruce||"",it=j.doc_cruce||"";return at!==it?at.localeCompare(it,void 0,{numeric:!0}):(W.txId||"").localeCompare(j.txId||"")}):z.sort((W,j)=>{const q=W[L]||"",x=j[L]||"";if(q!==x)return q.localeCompare(x,void 0,{numeric:!0});const Y=W[w]||"",J=j[w]||"";if(Y!==J)return Y.localeCompare(J,void 0,{numeric:!0});if(W.isOpeningRow!==j.isOpeningRow)return W.isOpeningRow?-1:1;const Z=W.fecha||"",et=j.fecha||"";if(Z!==et)return Z.localeCompare(et);const tt=W.comprobante||"",at=j.comprobante||"",it=tt.localeCompare(at,void 0,{numeric:!0});if(it!==0)return it;const xt=W.doc_cruce||"",pt=j.doc_cruce||"";return xt!==pt?xt.localeCompare(pt,void 0,{numeric:!0}):(W.txId||"").localeCompare(j.txId||"")}),r==="cuenta-sin-tercero"){const W=new Map;for(const j of z){j.balanceKey=`acc|${j.accountId}`;const q=W.has(j.accountId)?W.get(j.accountId):H.get(j.accountId)||0,x=j.debito-j.credito;j.saldo_anterior=q,j.saldo_actual=q+x,W.set(j.accountId,j.saldo_actual)}}else{const W=new Map;for(const j of z){const q=`${j.accountId}|${j.thirdId}`;j.balanceKey=q;const x=W.has(q)?W.get(q):T.get(q)||0,Y=j.debito-j.credito;j.saldo_anterior=x,j.saldo_actual=x+Y,W.set(q,j.saldo_actual)}}const B=(f||[]).reduce((W,j)=>W+Number(j.balance||0),0),O=z.reduce((W,j)=>W+j.debito,0),K=z.reduce((W,j)=>W+j.credito,0),rt=B+O-K,st=[];if(r==="cuenta-sin-tercero"){const W=new Map;for(const j of z){const q=j.keyCuenta||"—";W.has(q)||W.set(q,[]),W.get(q).push(j)}W.forEach((j,q)=>{const x=j[0]||{},Y=j.reduce((tt,at)=>tt+at.debito,0),J=j.reduce((tt,at)=>tt+at.credito,0),Z=H.get(x.accountId)||0,et=Z+Y-J;st.push({kind:"primary",cuenta:x.accountCode||q,detalle:(x.accountName||"").toUpperCase()}),j.forEach(tt=>{st.push({kind:"detail",cuenta:tt.accountCode,tercero:tt.tercero,fecha:tt.fecha,cruce:tt.doc_cruce,detalle:tt.descripcion,comprobante:tt.comprobante,txId:tt.txId,saldo_anterior:tt.saldo_anterior,debito:tt.debito,credito:tt.credito,saldo_actual:tt.saldo_actual})}),st.push({kind:"subtotal-primary",detalle:`SubTotal ${x.accountName||q}`,saldo_anterior:Z,debito:Y,credito:J,saldo_actual:et})})}else{const W=new Map;for(const j of z){const q=j[L]||"—",x=j[w]||"—";W.has(q)||W.set(q,new Map);const Y=W.get(q);Y.has(x)||Y.set(x,[]),Y.get(x).push(j)}W.forEach((j,q)=>{const x=[...j.values()].flat(),Y=x[0]||{},J=x.reduce((at,it)=>at+it.debito,0),Z=x.reduce((at,it)=>at+it.credito,0);let et=0;if(r==="cuenta-tercero")et=H.get(Y.accountId)||0;else{const at=Y.thirdId;for(const it of f||[])it.thirdId===at&&(et+=Number(it.balance||0))}const tt=et+J-Z;r==="cuenta-tercero"?st.push({kind:"primary",cuenta:Y.accountCode||q,detalle:(Y.accountName||"").toUpperCase()}):st.push({kind:"primary",nit:Y.thirdDoc||"",detalle:(Y.thirdName||q).toUpperCase()}),j.forEach((at,it)=>{const xt=at[0]||{},pt=at.reduce((gt,Wt)=>gt+Wt.debito,0),mt=at.reduce((gt,Wt)=>gt+Wt.credito,0),Rt=`${xt.accountId}|${xt.thirdId}`,At=T.get(Rt)||0,St=At+pt-mt;r==="cuenta-tercero"?st.push({kind:"secondary",nit:xt.thirdDoc||"",detalle:(xt.thirdName||it).toUpperCase()}):st.push({kind:"secondary",cuenta:xt.accountCode||it,detalle:(xt.accountName||"").toUpperCase()}),at.forEach(gt=>{st.push({kind:"detail",cuenta:gt.accountCode,tercero:gt.tercero,fecha:gt.fecha,cruce:gt.doc_cruce,detalle:gt.descripcion,comprobante:gt.comprobante,txId:gt.txId,saldo_anterior:gt.saldo_anterior,debito:gt.debito,credito:gt.credito,saldo_actual:gt.saldo_actual})}),st.push({kind:"subtotal-secondary",detalle:`SubTotal ${r==="cuenta-tercero"?xt.thirdName||it:xt.accountName||it}`,saldo_anterior:At,debito:pt,credito:mt,saldo_actual:St})}),st.push({kind:"subtotal-primary",detalle:`SubTotal ${r==="cuenta-tercero"?Y.accountName||q:Y.thirdName||q}`,saldo_anterior:et,debito:J,credito:Z,saldo_actual:tt})})}st.push({kind:"grand-total",detalle:"GRAN TOTAL LIBRO AUXILIAR",saldo_anterior:B,debito:O,credito:K,saldo_actual:rt});const ut="cuenta",X="tercero",ot=st.map(W=>W.kind==="primary"?r==="tercero-cuenta"?`<tr style="background:#F9FAFB;border-top:1px solid #E5E7EB;border-bottom:1px solid #E5E7EB"><td></td><td style="font-weight:700;color:#0D2137">${s(W.nit||"")} - ${s(W.detalle||"")}</td><td colspan="4"></td><td></td><td></td><td></td><td></td></tr>`:`<tr style="background:#F9FAFB;border-top:1px solid #E5E7EB;border-bottom:1px solid #E5E7EB"><td style="font-weight:700;color:#0D2137">${s(W.cuenta||"")}</td><td colspan="4" style="font-weight:700;color:#0D2137">${s(W.detalle||"")}</td><td></td><td></td><td></td><td></td><td></td></tr>`:W.kind==="secondary"?r==="tercero-cuenta"?`<tr><td style="font-weight:700;color:#374151">${s(W.cuenta||"")}</td><td style="font-weight:700;color:#374151" colspan="4">${s(W.detalle||"")}</td><td></td><td></td><td></td><td></td><td></td></tr>`:`<tr><td></td><td style="font-weight:700;color:#374151" colspan="4">${s(W.nit||"")} - ${s(W.detalle||"")}</td><td></td><td></td><td></td><td></td><td></td></tr>`:W.kind==="subtotal-secondary"?`<tr style="background:#F5F5F5;border-top:1px solid #D0D0D0"><td colspan="6" style="font-weight:700;color:#0D2137">${s(W.detalle||"")}</td><td style="text-align:right;font-weight:700">${Ne(W.saldo_anterior||0)}</td><td style="text-align:right;font-weight:700">${fmt(W.debito||0)}</td><td style="text-align:right;font-weight:700">${fmt(W.credito||0)}</td><td style="text-align:right;font-weight:700">${Ne(W.saldo_actual||0)}</td></tr>`:W.kind==="subtotal-primary"?`<tr style="background:#ECECEC;border-top:1px solid #B0B0B0;border-bottom:1px solid #B0B0B0"><td colspan="6" style="font-weight:800;color:#0D2137">${s(W.detalle||"")}</td><td style="text-align:right;font-weight:800">${Ne(W.saldo_anterior||0)}</td><td style="text-align:right;font-weight:800">${fmt(W.debito||0)}</td><td style="text-align:right;font-weight:800">${fmt(W.credito||0)}</td><td style="text-align:right;font-weight:800">${Ne(W.saldo_actual||0)}</td></tr>`:W.kind==="grand-total"?`<tr style="background:#E2E2E2;border-top:2px solid #0D2137;border-bottom:2px solid #0D2137"><td colspan="6" style="font-weight:800;color:#0D2137">${s(W.detalle||"")}</td><td style="text-align:right;font-weight:800">${Ne(W.saldo_anterior||0)}</td><td style="text-align:right;font-weight:800">${fmt(W.debito||0)}</td><td style="text-align:right;font-weight:800">${fmt(W.credito||0)}</td><td style="text-align:right;font-weight:800">${Ne(W.saldo_actual||0)}</td></tr>`:`<tr>
        <td style="font-size:0.8rem;color:#4B5563">${s(W.cuenta||"")}</td>
        <td style="font-weight:600;color:#1F2937">${s(W.tercero||"")}</td>
        <td>${s(W.fecha||"")}</td>
        <td style="font-family:monospace;font-size:0.8rem">${s(W.cruce||"")}</td>
        <td title="${s(W.detalle||"")}" style="max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${s(W.detalle||"")}</td>
        <td>${W.txId?`<a href="#" onclick="event.preventDefault(); openAuxTxDetailInReport('${s(W.txId)}');" style="color:#2563EB;font-weight:700;text-decoration:underline">${s(W.comprobante||"")}</a>`:s(W.comprobante||"")}</td>
        <td style="text-align:right">${Ne(W.saldo_anterior||0)}</td>
        <td style="text-align:right">${fmt(W.debito||0)}</td>
        <td style="text-align:right">${fmt(W.credito||0)}</td>
        <td style="text-align:right;font-weight:600">${Ne(W.saldo_actual||0)}</td>
      </tr>`).join("");t.innerHTML=`
      <div class="flex items-center justify-between mb-3">
        <p class="text-sm" style="color:#6B7280">Orden actual: <strong>${s(V)}${r==="cuenta-sin-tercero"?"":" → "+s(M)} → Fecha → Comprobante</strong> · Registros: <strong>${fmtN(z.length)}</strong></p>
        <div class="flex items-center gap-2">
          <button class="btn btn-outline btn-sm" id="btn-pdf-aux" style="border-color:#6B7280;color:#374151"><i class="fas fa-file-pdf"></i> PDF</button>
          <button class="btn btn-outline btn-sm" id="btn-exp-aux"><i class="fas fa-file-excel"></i> Exportar</button>
        </div>
      </div>
      <div class="overflow-x-auto" style="max-height:420px">
        <table class="data-table">
          <thead><tr>
            <th style="width: 70px; min-width: 65px;">CUENTA</th>
            <th style="width: 25%; min-width: 240px;">${N?"INMUEBLE / TERCERO":"TERCERO"}</th>
            <th style="width: 78px; min-width: 72px;">FECHA</th>
            <th style="width: 82px; min-width: 78px;">CRUCE</th>
            <th style="width: 17%; min-width: 130px; max-width: 190px;">DETALLE DOCTO.</th>
            <th style="width: 85px; min-width: 80px;">COMPROBANTE</th>
            <th style="text-align: right; min-width: 95px;">SALDO ANTERIOR</th>
            <th style="text-align: right; min-width: 85px;">DEBITO</th>
            <th style="text-align: right; min-width: 85px;">CREDITO</th>
            <th style="text-align: right; min-width: 95px;">NUEVO SALDO</th>
          </tr></thead>
          <tbody>${ot}</tbody>
        </table>
      </div>`,(o=$("#btn-exp-aux"))==null||o.addEventListener("click",async()=>{try{const W=await Kt(),j=W.companyName,q=W.companyNit&&W.companyNit!=="N/A"?`NIT: ${W.companyNit}`:"",x=W.companyAddress,Y=r==="cuenta-sin-tercero"?"Por Cuenta (Sin Terceros)":`${V} -> ${M}`,J=`Desde: ${m||"Inicio"}  Hasta: ${D||"Hoy"}`,Z=d?u.find(mt=>mt.id===d):null,tt=`Cuentas consultadas: ${Z?[Z.code,Z.name].map(mt=>String(mt||"").trim()).filter(Boolean).join(" - ")||"Cuenta seleccionada":"Todas"}`,at=W.softwareName,it=W.userName,xt=W.generatedAt,pt=st.map(mt=>({cuenta:mt.cuenta||"",tercero:mt.tercero||"",fecha:mt.fecha||"",cruce:mt.cruce||"",detalle_docto:mt.detalle||"",comprobante:mt.comprobante||"",saldo_anterior:mt.kind==="detail"||mt.kind==="subtotal-secondary"||mt.kind==="subtotal-primary"||mt.kind==="grand-total"?Number(mt.saldo_anterior||0):"",debito:mt.kind==="detail"||mt.kind==="subtotal-secondary"||mt.kind==="subtotal-primary"||mt.kind==="grand-total"?Number(mt.debito||0):"",credito:mt.kind==="detail"||mt.kind==="subtotal-secondary"||mt.kind==="subtotal-primary"||mt.kind==="grand-total"?Number(mt.credito||0):"",nuevo_saldo:mt.kind==="detail"||mt.kind==="subtotal-secondary"||mt.kind==="subtotal-primary"||mt.kind==="grand-total"?Number(mt.saldo_actual||0):"",isBold:mt.kind!=="detail"}));exportToExcel(pt,[{key:"cuenta",label:"CUENTA"},{key:"tercero",label:"TERCERO"},{key:"fecha",label:"FECHA"},{key:"cruce",label:"CRUCE"},{key:"detalle_docto",label:"DETALLE DOCTO."},{key:"comprobante",label:"COMPROBANTE"},{key:"saldo_anterior",label:"SALDO ANTERIOR"},{key:"debito",label:"DEBITO"},{key:"credito",label:"CREDITO"},{key:"nuevo_saldo",label:"NUEVO SALDO"}],"libro_auxiliar",{title:"LIBRO AUXILIAR",companyName:j,companyNit:q,companyAddress:x,subtitles:[`Tipo: ${Y}`,J,tt,`Software: ${at} | Usuario: ${it} | Fecha de generación: ${xt}`]})}catch(W){showToast(`Error al exportar a Excel: ${W.message}`,"error")}}),(k=$("#btn-pdf-aux"))==null||k.addEventListener("click",async()=>{var W;try{const j=(W=window.jspdf)==null?void 0:W.jsPDF;if(typeof j!="function"){showToast("No se pudo inicializar el generador PDF.","error");return}const q=await Kt(),x=new j({orientation:"portrait",unit:"pt",format:"letter"}),Y=x.internal.pageSize.getWidth(),J=q.generatedAt,Z=24,et=Y-24,tt=q.companyName,at=`NIT: ${q.companyNit}`,it=q.companyAddress,xt=r==="cuenta-sin-tercero"?"Por Cuenta (Sin Terceros)":`${V} -> ${M}`,pt=`Desde: ${m||"Inicio"}  Hasta: ${D||"Hoy"}`,mt=d?u.find(ht=>ht.id===d):null,At=`Cuentas consultadas: ${mt?[mt.code,mt.name].map(ht=>String(ht||"").trim()).filter(Boolean).join(" - ")||"Cuenta seleccionada":"Todas"}`,St=q.softwareName,gt=q.userName;x.setFont("helvetica","bold"),x.setFontSize(10),x.setTextColor(13,33,55),x.text(tt,Z,20),x.setFont("helvetica","normal"),x.setFontSize(8),x.setTextColor(100,100,100),x.text(at,Z,30),x.text(it,Z,40),x.setFont("helvetica","bold"),x.setFontSize(11),x.setTextColor(13,33,55),x.text("LIBRO AUXILIAR",Y/2,20,{align:"center"}),x.setFont("helvetica","normal"),x.setFontSize(8),x.setTextColor(80,80,80),x.text(`Tipo: ${xt}`,Y/2,30,{align:"center"}),x.text(pt,Y/2,40,{align:"center"}),x.text(At,Y/2,50,{align:"center"}),x.setFont("helvetica","normal"),x.setFontSize(8),x.setTextColor(100,100,100),x.text(St,et,20,{align:"right"}),x.text(`Usuario: ${gt}`,et,30,{align:"right"}),x.text(`Impreso: ${J}`,et,40,{align:"right"}),x.setDrawColor(180,180,180),x.setLineWidth(.5),x.line(Z,58,et,58);const Wt=ht=>Number(ht||0).toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2}),Jt=ht=>{const Ct=Number(ht||0),pe=Wt(Math.abs(Ct));return Ct<0?`-${pe}`:pe},Qt=st.map(ht=>{const Ct=[];return ht.kind==="primary"?r==="tercero-cuenta"?Ct.push("",`${ht.nit||""} ${ht.detalle||""}`,"","","","","","","",""):Ct.push(ht.cuenta||"",ht.detalle||"","","","","","","","",""):ht.kind==="secondary"?r==="tercero-cuenta"?Ct.push(ht.cuenta||"",ht.detalle||"","","","","","","","",""):Ct.push("",`${ht.nit||""} ${ht.detalle||""}`,"","","","","","","",""):ht.kind==="subtotal-secondary"||ht.kind==="subtotal-primary"||ht.kind==="grand-total"?Ct.push("","","","","",ht.detalle||"",Jt(ht.saldo_anterior||0),Wt(ht.debito||0),Wt(ht.credito||0),Jt(ht.saldo_actual||0)):Ct.push(ht.cuenta||"",ht.tercero||"",ht.fecha||"",ht.cruce||"",ht.detalle||"",ht.comprobante||"",Jt(ht.saldo_anterior||0),Wt(ht.debito||0),Wt(ht.credito||0),Jt(ht.saldo_actual||0)),Ct._rowKind=ht.kind,Ct});x.autoTable({startY:66,head:[["CUENTA",N?"INMUEBLE / TERCERO":"TERCERO","FECHA","CRUCE","DETALLE DOCTO.","COMPROBANTE","SALDO ANTERIOR","DEBITO","CREDITO","NUEVO SALDO"]],body:Qt,theme:"plain",margin:{top:66,left:Z,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[55,55,55],lineColor:[225,225,225],lineWidth:0,cellPadding:2.8},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",lineColor:[180,180,180],lineWidth:{top:0,right:0,bottom:.25,left:0}},columnStyles:{0:{cellWidth:38},1:{cellWidth:110},2:{cellWidth:42},3:{cellWidth:32},4:{cellWidth:54},5:{cellWidth:46},6:{cellWidth:58,halign:"right"},7:{cellWidth:56,halign:"right"},8:{cellWidth:56,halign:"right"},9:{cellWidth:58,halign:"right"}},didParseCell:ht=>{var nt;if(ht.section!=="body")return;const{cell:Ct,row:pe,column:xe}=ht,ce=(nt=Qt[pe.index])==null?void 0:nt._rowKind;ce==="primary"?(Ct.styles.fontStyle="bold",Ct.styles.textColor=[13,33,55],Ct.styles.fillColor=[255,255,255],Ct.styles.lineWidth=0):ce==="secondary"?(Ct.styles.fontStyle="bold",Ct.styles.textColor=[20,20,20],Ct.styles.fillColor=[255,255,255],Ct.styles.lineWidth=0):ce==="subtotal-secondary"?(Ct.styles.fillColor=[245,245,245],Ct.styles.fontStyle="bold",Ct.styles.lineWidth={top:.15,right:0,bottom:0,left:0},Ct.styles.lineColor=[208,208,208]):ce==="subtotal-primary"?(Ct.styles.fillColor=[236,236,236],Ct.styles.fontStyle="bold",Ct.styles.lineWidth={top:.15,right:0,bottom:.15,left:0},Ct.styles.lineColor=[176,176,176]):ce==="grand-total"?(Ct.styles.fillColor=[226,226,226],Ct.styles.fontStyle="bold",Ct.styles.lineWidth={top:.2,right:0,bottom:.2,left:0},Ct.styles.lineColor=[13,33,55],Ct.styles.textColor=[13,33,55]):ce==="detail"&&(Ct.styles.fontSize=xe.index>=6?6.1:6.4,Ct.styles.cellPadding=xe.index>=6?2.1:2.6,Ct.styles.lineWidth=0)},didDrawPage:ht=>{const Ct=x.internal.pageSize.getHeight();x.setFont("helvetica","normal"),x.setFontSize(7),x.setTextColor(120,120,120),x.text("Reporte generado por GRAVY - Escala de grises",Z,Ct-10),x.text(`Página ${ht.pageNumber}`,et,Ct-10,{align:"right"})}}),x.save(`libro_auxiliar_${todayStr()}.pdf`)}catch(j){showToast(`Error al generar PDF: ${j.message}`,"error")}})}catch(u){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(u.message)}</div>`}}window.launchReportModal=Bt;window.agingBucket=Ta;window.renderAgingPortfolio=_o;window.renderPortfolioBalances=Ze;window.buildOpenPortfolioDocs=je;window.ensureLedgerData=Ge;window.ensureThirdParties=ke;window.generateAuxiliaryRows=Ao;window.drawPdfHeader=le;window.renderTrialBalance=wo;window.getSettingFirst=ft;window.monthRangeToDates=Co;window.diffDays=Ca;window.getReportViewHost=Gt;window.reportCard=Mt;window.openAuxTxDetailInReport=Da;window.fmtSignedAmount=Ae;window.renderFinancialPosition=So;window.fmtPolarityAmount=fe;window.fmtSignedPlain=Ne;window.diffDaysSigned=Ea;window.renderJournalBook=To;window.closeAuxTxDetailPanel=to;window.renderIncomeStatement=Eo;window.ensureAccountsSaldos=ye;window.getByClass=ga;window.fmtPdfSignedNum=ct;window.renderAuxiliaryBook=No;window.getPdfHeaderContext=Kt;window.addDays=Sa;window.fmtPdfNum=Q;window.getPdfCtorOrWarn=re;window.REPORT_STATE=$t;window.renderReportes=da;window.drawPdfFooter=te;window.signatureBlock=ve;function fo(t,r=[]){return{type:t,tag:"retenciones",title:"CERTIFICADO DE RETENCIONES",subtitle:"Retenciones en la fuente a título de Renta, IVA e ICA practicadas a proveedores",statutoryNote:"Certificado expedido en cumplimiento del Art. 381 del Estatuto Tributario, normatividad tributaria aplicable y el D.R. 836/91 (Art. 1.6.1.12.12 del DUR 1625 de 2016).",badgeColor:"#4F46E5",categoryLabel:"Certificado de Retenciones"}}async function oo(){var S,E;const t=Gt();if(!t)return;const[r,d]=await Promise.all([API.getTerceros({}),API.getSetting("company_city").catch(()=>"Bogotá")]),C=String(d||"Bogotá").trim();r.sort((I,v)=>I.name.localeCompare(v.name)),t.innerHTML=`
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
          <input id="ret-city" class="form-input" value="${s(C)}">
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
  `,Ve(document.getElementById("ret-third-search"),document.getElementById("ret-third"),document.getElementById("ret-third-results"),r);let m=null;const D=async()=>{var k,u,h,c,p,n,a;const I=$("#ret-cert-results");if(!I)return;const v=getSelectVal("ret-third"),i=getInputVal("ret-year"),g=getSelectVal("ret-type"),_=getInputVal("ret-city")||"Bogotá",o=getInputVal("ret-date")||todayStr();if(!v)return showToast("Seleccione un tercero.","warning");if(!i)return showToast("Ingrese el año gravable.","warning");I.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando movimientos contables...</div>';try{const e=pb.escapeFilterValue(v),[l,b,f,R]=await Promise.all([pb.listAll("tx_lines",{filter:`third_party_id="${e}" && tx_id.status="active"`,expand:"account_id,tx_id"}),API.getSetting("purchase_config_v1").catch(()=>null),API.getSetting("sales_settings_v2").catch(()=>null),API.getAccounts(!0).catch(()=>[])]),N=b?JSON.parse(b):null,y=f?JSON.parse(f):null,U=new Map;for(const M of R)M.code&&U.set(M.code,M);const H=((k=N==null?void 0:N.accounting)==null?void 0:k.withholding_rules)||[],T=((u=y==null?void 0:y.accounting)==null?void 0:u.withholding_rules)||[],P=(M,B,O,K)=>{const rt=Number(O||0);if(rt>0)return rt;const st=H.find(X=>X.account_code===M);if(st&&Number(st.rate||0)>0)return Number(st.rate);const ut=T.find(X=>X.account_code===M);if(ut&&Number(ut.rate||0)>0)return Number(ut.rate);if(B){if(M.startsWith("2365")&&Number(B.ret_rate_reterenta||0)>0)return Number(B.ret_rate_reterenta);if(M.startsWith("2367")&&Number(B.ret_rate_reteiva||0)>0)return Number(B.ret_rate_reteiva);if(M.startsWith("2368")&&Number(B.ret_rate_reteica||0)>0){const X=Number(B.ret_rate_reteica);return X>2?X/10:X}}if(K){const X=K.match(/(\d+(?:[.,]\d+)?)\s*%/);if(X){const W=parseFloat(X[1].replace(",","."));if(!isNaN(W)&&W>0)return W}const ot=K.match(/(\d+(?:[.,]\d+)?)\s*(?:\/|por\s+|x\s*)1000/i);if(ot){const W=parseFloat(ot[1].replace(",","."));if(!isNaN(W)&&W>0)return W/10}if(M.startsWith("2368")){const W=K.match(/tarifa\s+(\d+(?:[.,]\d+)?)/i);if(W){const j=parseFloat(W[1].replace(",","."));if(!isNaN(j)&&j>0)return j>2?j/10:j}}}return M.startsWith("2365")?3.5:M.startsWith("2367")?15:M.startsWith("2368")?.414:0},z=l.filter(M=>{var B,O;return((O=(B=M.expand)==null?void 0:B.tx_id)==null?void 0:O.date)&&M.expand.tx_id.date.startsWith(i)}),A=new Map;for(const M of z){const B=((c=(h=M.expand)==null?void 0:h.account_id)==null?void 0:c.code)||"",O=((n=(p=M.expand)==null?void 0:p.account_id)==null?void 0:n.name)||"";let K="";if(B.startsWith("2365"))K="rente";else if(B.startsWith("2367"))K="iva";else if(B.startsWith("2368"))K="ica";else continue;if(g!=="todos"&&g!==K)continue;const rt=Number(M.credit||0)-Number(M.debit||0);if(Math.abs(rt)<.001)continue;const st=((a=M.expand)==null?void 0:a.account_id)||U.get(B),ut=P(B,st,M.ret_rate,O),X=Math.round(ut*1e3)/1e3;let ot=Number(M.ret_base||0);(ot<=.01||X>0&&Math.abs(ot-Math.abs(rt))<.05&&Math.abs(X-100)>.01)&&(ot=X>0?Math.abs(rt)/(X/100):Math.abs(rt)),rt<0&&(ot=-Math.abs(ot));const W=B.length>=6?B.slice(0,6):B,j=`${W}|${X}`;if(!A.has(j)){const x=O.replace(/por DEVOLUCION /i,"").trim();A.set(j,{conceptCode:W,accountCode:B,accountName:x,type:K,rate:X,base:0,amount:0})}const q=A.get(j);q.base+=ot,q.amount+=rt,q.accountName.toLowerCase().includes("devolucion")&&!O.toLowerCase().includes("devolucion")&&(q.accountName=O,q.accountCode=B)}const F=[...A.values()].filter(M=>M.amount>.01).map(M=>({...M,base:Math.round(M.base*100)/100,amount:Math.round(M.amount*100)/100})).sort((M,B)=>M.accountCode.localeCompare(B.accountCode));if(F.length===0){I.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-info-circle mr-2"></i>No se encontraron retenciones aplicadas a este tercero en el año seleccionado (o fueron anuladas/devueltas en su totalidad).</div>',m=null;const M=document.getElementById("btn-pdf-ret-cert");M&&(M.disabled=!0);return}const G=Math.round(F.reduce((M,B)=>M+B.base,0)*100)/100,L=Math.round(F.reduce((M,B)=>M+B.amount,0)*100)/100,w=fo(g,F);I.innerHTML=`
        <div class="p-4 border-b flex flex-wrap items-center justify-between gap-3 bg-gray-50 rounded-xl mb-4">
          <div>
            <div class="flex items-center gap-2">
              <span class="inline-block w-2.5 h-2.5 rounded-full" style="background:${w.badgeColor}"></span>
              <h5 class="text-sm font-bold text-gray-800">${s(w.title)}</h5>
            </div>
            <p class="text-xs text-gray-500 mt-0.5">${s(w.subtitle)}</p>
          </div>
          <div class="text-right">
            <p class="text-xs text-gray-500">Año Gravable: <strong class="text-gray-800 text-sm">${s(i)}</strong></p>
            <p class="text-xs text-gray-600">Base: <strong class="text-gray-800">${fmt(G)}</strong> · Retenido: <strong class="text-orange-600">${fmt(L)}</strong></p>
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
              ${F.map(M=>`
                <tr>
                  <td><span class="font-bold text-gray-700">${s(M.accountCode)}</span> - ${s(M.accountName)}</td>
                  <td class="text-center font-medium">${M.rate>0?`${M.rate}%`:"—"}</td>
                  <td class="text-right font-semibold">${fmt(M.base)}</td>
                  <td class="text-right font-semibold text-orange-600">${fmt(M.amount)}</td>
                </tr>
              `).join("")}
            </tbody>
            <tfoot>
              <tr class="font-bold bg-gray-50">
                <td colspan="2">TOTAL RETENCIONES</td>
                <td class="text-right text-gray-800">${fmt(G)}</td>
                <td class="text-right text-orange-600">${fmt(L)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      `,m={third:r.find(M=>M.id===v),year:i,type:g,meta:w,city:_,expDate:o,items:F,totalBase:G,totalAmount:L};const V=document.getElementById("btn-pdf-ret-cert");V&&(V.disabled=!1)}catch(e){I.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(e.message)}</div>`,m=null;const l=document.getElementById("btn-pdf-ret-cert");l&&(l.disabled=!0)}};(S=$("#btn-gen-ret-cert"))==null||S.addEventListener("click",D),(E=$("#btn-pdf-ret-cert"))==null||E.addEventListener("click",async()=>{if(m)try{const I=re();if(!I)return;const v=await Kt(),i=new I({orientation:"portrait",unit:"pt",format:"letter"}),g=36,_=i.internal.pageSize.getWidth()-36,o=_-g,k=i.internal.pageSize.getWidth()/2,u=m.meta||fo(m.type,m.items);i.setFont("helvetica","bold"),i.setFontSize(13),i.setTextColor(13,33,55),i.text(v.companyName.toUpperCase(),k,46,{align:"center"}),i.setFont("helvetica","normal"),i.setFontSize(9),i.setTextColor(70,70,70);const h=v.companyDv?`${v.companyNit}-${v.companyDv}`:v.companyNit;i.text(`NIT: ${h}`,k,59,{align:"center"}),v.companyAddress&&i.text(v.companyAddress,k,71,{align:"center"}),i.setFont("helvetica","bold"),i.setFontSize(12),i.setTextColor(24,43,73),i.text("CERTIFICADO DE RETENCIONES",k,96,{align:"center"}),i.setFont("helvetica","normal"),i.setFontSize(8.5),i.setTextColor(100,116,139),i.text(u.subtitle,k,108,{align:"center"}),i.setFont("helvetica","bold"),i.setFontSize(9.5),i.setTextColor(13,33,55),i.text(`AÑO GRAVABLE: ${m.year}`,k,123,{align:"center"}),i.setDrawColor(200,200,200),i.setLineWidth(.75),i.line(g,133,_,133);const c=m.third,p=c.dv?`${c.doc_number}-${c.dv}`:c.doc_number,n=140,a=12,e=o-a*2,l=n+26;i.setFont("helvetica","normal"),i.setFontSize(8);const f=i.splitTextToSize(String(c.name||""),310),R=Math.max(12,f.length*10),N=l+R+2,y=`Dirección: ${c.address||"No registrada"}   —   Ciudad: ${c.city||"No registrada"}`,U=i.splitTextToSize(y,e),H=(U.length-1)*10,T=Math.max(54,N-n+H+10);i.setFillColor(248,250,252),i.roundedRect(g,n,o,T,4,4,"F"),i.setDrawColor(226,232,240),i.setLineWidth(.75),i.roundedRect(g,n,o,T,4,4,"S"),i.setFont("helvetica","bold"),i.setFontSize(8.5),i.setTextColor(13,33,55),i.text("DATOS DEL RETENIDO (BENEFICIARIO DEL PAGO):",g+a,n+14),i.setFont("helvetica","bold"),i.setFontSize(8),i.setTextColor(75,85,99),i.text("Nombre / Razón Social: ",g+a,l);const P=i.getTextWidth("Nombre / Razón Social: ");i.setFont("helvetica","normal"),i.setTextColor(17,24,39),i.text(f,g+a+P,l);const z=g+a+340;i.setFont("helvetica","bold"),i.setTextColor(75,85,99),i.text("NIT / Cédula: ",z,l);const A=i.getTextWidth("NIT / Cédula: ");i.setFont("helvetica","normal"),i.setTextColor(17,24,39),i.text(String(p||""),z+A,l),i.setFont("helvetica","normal"),i.setFontSize(8),i.setTextColor(55,65,81),i.text(U,g+a,N);const F=n+T+12,G=m.items.map(M=>[`${M.accountCode} - ${M.accountName}`,M.rate>0?`${M.rate}%`:"—",Q(M.base),Q(M.amount)]);G.push(["TOTALES","",Q(m.totalBase),Q(m.totalAmount)]),i.autoTable({startY:F,head:[["Concepto de Retención","Tarifa","Base Gravable","Valor Retenido"]],body:G,theme:"plain",margin:{top:40,left:g,right:36,bottom:40},styles:{font:"helvetica",fontSize:8,textColor:[55,55,55],cellPadding:4,lineWidth:.1,lineColor:[220,220,220]},headStyles:{fillColor:[241,245,249],textColor:[13,33,55],fontStyle:"bold",fontSize:8},columnStyles:{0:{cellWidth:260},1:{cellWidth:50,halign:"center"},2:{cellWidth:115,halign:"right"},3:{cellWidth:115,halign:"right"}},didParseCell:M=>{if(M.section!=="body")return;M.row.index===G.length-1&&(M.cell.styles.fontStyle="bold",M.cell.styles.fillColor=[245,247,250],M.cell.styles.textColor=[13,33,55])}});const L=i.previousAutoTable.finalY+22;i.setFontSize(8),i.setFont("helvetica","normal"),i.setTextColor(55,55,55),i.text(`Ciudad donde se practicó la retención: ${m.city}`,g,L),i.text(`Fecha de Expedición: ${m.expDate}`,g,L+11),i.setFontSize(7.5),i.setTextColor(100,116,139),i.text(`${u.statutoryNote} Este documento no requiere firma autógrafa para su validez conforme al Art. 10 del D.R. 836/91 (Art. 1.6.1.12.12 del DUR 1625/2016).`,g,L+26,{maxWidth:o}),i.setDrawColor(180,180,180),i.setLineWidth(.5),i.line(g,L+70,g+190,L+70),i.setFontSize(8),i.setFont("helvetica","bold"),i.setTextColor(13,33,55),i.text("Firma Agente Retenedor / Pagador",g,L+81),i.setFont("helvetica","normal"),i.setFontSize(7.5),i.setTextColor(70,70,70),i.text(`${v.companyName}`,g,L+92),i.text(`NIT: ${h}`,g,L+102);const w=u.tag||"retencion",V=String(c.doc_number||"tercero").replace(/[^a-zA-Z0-9]/g,"");i.save(`certificado_${w}_${V}_${m.year}.pdf`),showToast("Certificado generado en PDF exitosamente.","success")}catch(I){showToast(`Error al generar PDF: ${I.message}`,"error")}})}async function ao(){var g,_,o,k;const t=Gt();if(!t)return;const r=!!((g=window.ENABLED_MODULES)!=null&&g.has("copropiedades")||(_=window.ENABLED_MODULES)!=null&&_.has("full")),[d,C]=await Promise.all([API.getTerceros({}),API.getSetting("company_city").catch(()=>"Bogotá")]),m=String(C||"Bogotá").trim();d.sort((u,h)=>u.name.localeCompare(h.name));let D=[];if(r)try{D=await pb.send("/api/collections/ph_properties/records?sort=code&perPage=500",{method:"GET"}).then(u=>u.items||[])}catch{D=[]}const S=D.map(u=>`<option value="${s(u.id)}">[${s(u.code)}] ${s(u.name)}${u.tower?" — Torre "+s(u.tower):""}${u.apartment?" Apto "+s(u.apartment):""}</option>`).join("");t.innerHTML=`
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
            <input id="paz-city" class="form-input" value="${s(m)}">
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
              ${S}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Fecha de Corte</label>
            <input id="paz-cutoff-ph" type="date" class="form-input" value="${todayStr()}">
          </div>
          <div class="form-group">
            <label class="form-label">Ciudad Exp.</label>
            <input id="paz-city-ph" class="form-input" value="${s(m)}">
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
  `;let E="tercero";if(r){const u=$("#paz-mode-tercero"),h=$("#paz-mode-unidad"),c=document.getElementById("paz-panel-tercero"),p=document.getElementById("paz-panel-unidad"),n=e=>{E=e;const l=e==="tercero";u.style.background=l?"#fff":"transparent",u.style.color=l?"#7C3AED":"#6B7280",u.style.boxShadow=l?"0 1px 4px rgba(0,0,0,.08)":"none",h.style.background=l?"transparent":"#fff",h.style.color=l?"#6B7280":"#7C3AED",h.style.boxShadow=l?"none":"0 1px 4px rgba(0,0,0,.08)",c&&(c.style.display=l?"":"none"),p&&(p.style.display=l?"none":"")};u==null||u.addEventListener("click",()=>n("tercero")),h==null||h.addEventListener("click",()=>n("unidad"));const a=document.getElementById("paz-property-id");a==null||a.addEventListener("change",()=>{const e=a.value,l=document.getElementById("paz-property-info");if(!l)return;if(!e){l.classList.add("hidden");return}const b=D.find(f=>f.id===e);if(!b){l.classList.add("hidden");return}l.classList.remove("hidden"),l.innerHTML=`
        <div class="flex flex-wrap gap-4">
          <span><i class="fas fa-building mr-1"></i><strong>Unidad:</strong> ${s(b.code)} — ${s(b.name)}</span>
          ${b.tower?`<span><i class="fas fa-layer-group mr-1"></i><strong>Torre:</strong> ${s(b.tower)}</span>`:""}
          ${b.apartment?`<span><i class="fas fa-door-open mr-1"></i><strong>Apto:</strong> ${s(b.apartment)}</span>`:""}
          ${b.coef_participacion?`<span><i class="fas fa-percent mr-1"></i><strong>Coef.:</strong> ${Number(b.coef_participacion).toFixed(4)}%</span>`:""}
          ${b.admin_fee?`<span><i class="fas fa-coins mr-1"></i><strong>Cuota Admin.:</strong> ${fmt(b.admin_fee)}</span>`:""}
        </div>`})}Ve(document.getElementById("paz-third-search"),document.getElementById("paz-third"),document.getElementById("paz-third-results"),d);let I=null;const v=async()=>{const u=$("#paz-salvo-results");if(!u)return;const h=getSelectVal("paz-third"),c=getInputVal("paz-cutoff"),p=getInputVal("paz-city")||"Bogotá",n=getInputVal("paz-concept")||"Trámites administrativos";if(!h)return showToast("Seleccione un tercero.","warning");if(!c)return showToast("Ingrese la fecha de corte.","warning");u.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Verificando saldos en cartera...</div>';try{const e=(await je({mode:"cxc",asOfDate:c,thirdType:""})).filter(U=>U.third_id===h),l=e.reduce((U,H)=>U+Number(H.open||0),0),b=d.find(U=>U.id===h);if(l>.01){u.innerHTML=`
          <div class="p-6 border rounded-2xl text-center max-w-xl mx-auto" style="border-color:#FCA5A5;background:#FEF2F2;color:#DC2626">
            <i class="fas fa-triangle-exclamation text-3xl mb-3"></i>
            <h4 class="font-bold text-base mb-2">No se puede generar el Paz y Salvo</h4>
            <p class="text-sm mb-4" style="color:#374151">El tercero <strong>${s(b.name)}</strong> presenta saldos vencidos en cartera a la fecha de corte.</p>
            <div class="text-left bg-white p-4 rounded-xl border mb-3 overflow-x-auto" style="border-color:#F87171;color:#374151">
              <p class="font-bold text-xs uppercase mb-2" style="color:#991B1B">Detalle de Cartera Pendiente:</p>
              <table class="w-full text-xs">
                <thead><tr class="border-b" style="border-color:#E5E7EB"><th class="text-left pb-1">Doc. Ref</th><th class="text-left pb-1">Fecha</th><th class="text-right pb-1">Días Venc.</th><th class="text-right pb-1">Saldo Abierto</th></tr></thead>
                <tbody>${e.map(H=>`<tr class="border-b" style="border-color:#F3F4F6"><td class="py-1 font-mono">${s(H.doc_ref)}</td><td class="py-1">${s(H.doc_date)}</td><td class="py-1 text-right">${fmtN(H.expired_days)}</td><td class="py-1 text-right font-semibold">${fmt(H.open)}</td></tr>`).join("")}</tbody>
                <tfoot><tr class="font-bold"><td colspan="3" class="pt-2 text-left">TOTAL DEUDA:</td><td class="pt-2 text-right" style="color:#DC2626">${fmt(l)}</td></tr></tfoot>
              </table>
            </div>
            <p class="text-xs" style="color:#9CA3AF">El tercero debe regularizar todos sus saldos para poder expedir el paz y salvo.</p>
          </div>`,I=null;const U=document.getElementById("btn-pdf-paz-salvo");U&&(U.disabled=!0);return}const f=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],R=new Date,N=`${R.getDate()} de ${f[R.getMonth()]} de ${R.getFullYear()}`;u.innerHTML=`
        <div class="p-8 border rounded-2xl max-w-2xl mx-auto bg-white shadow-sm" style="border-color:#E5E7EB;color:#374151;font-family:serif;line-height:1.8">
          <div class="text-center mb-8 font-sans">
            <h3 class="font-bold text-lg" style="color:#0D2137">PAZ Y SALVO VERIFICADO</h3>
            <span class="badge badge-green mt-2 px-3 py-1 font-semibold"><i class="fas fa-check-circle mr-1"></i>Apto para Expedición</span>
          </div>
          <p class="text-right mb-6 text-sm font-sans" style="color:#6B7280">${s(p)}, ${N}</p>
          <div class="text-center font-bold text-base mb-8">CERTIFICADO DE PAZ Y SALVO</div>
          <p class="mb-4 text-justify">La administración y representación legal de la organización/copropiedad, hace constar que el Sr(a). <strong>${s(b.name)}</strong>, identificado(a) con Nit / Cédula No. <strong>${s(b.doc_number)}</strong>, a la fecha de corte de <strong>${s(c)}</strong>, se encuentra a <strong>PAZ Y SALVO</strong> por todo concepto de obligaciones financieras y cartera con nuestra entidad.</p>
          <p class="mb-6 text-justify">Se expide el presente certificado con destino a: <strong>${s(n)}</strong>.</p>
          <div class="mt-12 pt-8 border-t flex justify-around font-sans text-xs" style="border-color:#E5E7EB">
            <div class="text-center"><div class="w-36 h-px bg-gray-400 mx-auto mb-2"></div><p class="font-bold">ADMINISTRACIÓN</p><p style="color:#6B7280">Representante Legal</p></div>
            <div class="text-center"><div class="w-36 h-px bg-gray-400 mx-auto mb-2"></div><p class="font-bold">DEPARTAMENTO CONTABLE</p><p style="color:#6B7280">Contador Público</p></div>
          </div>
        </div>`,I={third:b,cutoffDate:c,city:p,concept:n,dateText:N};const y=document.getElementById("btn-pdf-paz-salvo");y&&(y.disabled=!1)}catch(a){u.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(a.message)}</div>`,I=null;const e=document.getElementById("btn-pdf-paz-salvo");e&&(e.disabled=!0)}},i=async()=>{var e,l;const u=$("#paz-salvo-results");if(!u)return;const h=((e=document.getElementById("paz-property-id"))==null?void 0:e.value)||"",c=getInputVal("paz-cutoff-ph")||getInputVal("paz-cutoff"),p=getInputVal("paz-city-ph")||getInputVal("paz-city")||"Bogotá",n=getInputVal("paz-concept")||"Trámites notariales de compraventa del inmueble";if(!h)return showToast("Selecciona una Unidad Habitacional.","warning");if(!c)return showToast("Ingresa la fecha de corte.","warning");const a=D.find(b=>b.id===h);if(!a)return showToast("Unidad no encontrada.","error");u.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Verificando cartera de la unidad...</div>';try{const b=await pb.send(`/api/gravy/report-ph-cartera?cutoffDate=${c}&propertyId=${encodeURIComponent(h)}`,{method:"GET"}),f=Number(((l=b==null?void 0:b.totals)==null?void 0:l.grandTotal)||0),R=(b==null?void 0:b.rows)||[],N=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],y=new Date,U=`${y.getDate()} de ${N[y.getMonth()]} de ${y.getFullYear()}`,H=a.code||h,T=a.name||"",P=a.tower?`Torre <strong>${s(a.tower)}</strong>, `:"",z=a.apartment?`Apartamento/Local <strong>${s(a.apartment)}</strong>, `:"",A=a.coef_participacion?Number(a.coef_participacion).toFixed(4)+"%":"N/A";let F=a.owner_name||"",G=a.owner_doc||"";if(!F&&a.owner_id){const w=d.find(V=>V.id===a.owner_id);w&&(F=w.name,G=w.doc_number)}if(f>.01){const w=R.map(M=>`
          <tr class="border-b" style="border-color:#F3F4F6">
            <td class="py-1 font-mono text-xs">${s(M.invoice_number)}</td>
            <td class="py-1 text-xs">${s(M.period)}</td>
            <td class="py-1 text-xs">${s(M.due_date)}</td>
            <td class="py-1 text-right text-xs">${fmtN(Math.max(0,M.days_overdue))}</td>
            <td class="py-1 text-right font-semibold text-xs">${fmt(M.saldo)}</td>
          </tr>`).join("");u.innerHTML=`
          <div class="p-6 border rounded-2xl max-w-2xl mx-auto" style="border-color:#FCA5A5;background:#FEF2F2;color:#DC2626">
            <div class="text-center mb-4">
              <i class="fas fa-triangle-exclamation text-3xl mb-3"></i>
              <h4 class="font-bold text-base mb-1">No se puede expedir el Paz y Salvo Notarial</h4>
              <p class="text-xs font-sans" style="color:#6B7280">Unidad: <strong style="color:#0D2137">[${s(H)}] ${s(T)}</strong></p>
            </div>
            <div class="text-left bg-white p-4 rounded-xl border mb-3 overflow-x-auto" style="border-color:#F87171;color:#374151">
              <p class="font-bold text-xs uppercase mb-2" style="color:#991B1B">Cuotas Pendientes de Administración:</p>
              <table class="w-full">
                <thead><tr class="border-b" style="border-color:#E5E7EB"><th class="text-left text-xs pb-1">N° Factura</th><th class="text-left text-xs pb-1">Período</th><th class="text-left text-xs pb-1">Vcto.</th><th class="text-right text-xs pb-1">Días</th><th class="text-right text-xs pb-1">Saldo</th></tr></thead>
                <tbody>${w}</tbody>
                <tfoot><tr class="font-bold"><td colspan="4" class="pt-2 text-sm">TOTAL PENDIENTE:</td><td class="pt-2 text-right text-sm" style="color:#DC2626">${fmt(f)}</td></tr></tfoot>
              </table>
            </div>
            <p class="text-xs text-center" style="color:#9CA3AF">La unidad debe estar a paz y salvo en cuotas ordinarias y extraordinarias para expedir este certificado (Ley 675 de 2001).</p>
          </div>`,I=null;const V=document.getElementById("btn-pdf-paz-salvo");V&&(V.disabled=!0);return}u.innerHTML=`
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
              <div><span style="color:#6B7280">Código / Nomenclatura:</span> <strong>${s(H)}</strong></div>
              <div><span style="color:#6B7280">Nombre Unidad:</span> <strong>${s(T)}</strong></div>
              ${a.tower?`<div><span style="color:#6B7280">Torre / Bloque:</span> <strong>${s(a.tower)}</strong></div>`:""}
              ${a.apartment?`<div><span style="color:#6B7280">Apto / Local:</span> <strong>${s(a.apartment)}</strong></div>`:""}
              <div><span style="color:#6B7280">Coef. Participación:</span> <strong>${A}</strong></div>
              <div><span style="color:#6B7280">Fecha de corte:</span> <strong>${s(c)}</strong></div>
              ${F?`<div><span style="color:#6B7280">Propietario:</span> <strong>${s(F)}</strong></div>`:""}
              ${G?`<div><span style="color:#6B7280">Identificación:</span> <strong>${s(G)}</strong></div>`:""}
            </div>
          </div>

          <p class="text-right mb-6 text-sm font-sans" style="color:#6B7280">${s(p)}, ${U}</p>

          <div class="text-center font-bold text-base mb-8 uppercase tracking-wide">Certificado de Paz y Salvo</div>

          <p class="mb-4 text-justify">
            La administración del conjunto residencial/comercial, en uso de sus facultades legales y reglamentarias, hace constar que la unidad privada identificada como ${P}${z}con nomenclatura
            <strong>${s(H)} — ${s(T)}</strong>, con coeficiente de copropiedad del <strong>${A}</strong>,
            se encuentra a <strong>PAZ Y SALVO</strong> por concepto de cuotas de administración ordinarias y extraordinarias,
            intereses de mora, sanciones y demás obligaciones con la copropiedad, a la fecha de corte del <strong>${s(c)}</strong>.
          </p>

          <p class="mb-4 text-justify">
            ${F?`El propietario registrado, <strong>${s(F)}</strong>${G?", identificado con documento No. <strong>"+s(G)+"</strong>":""}, no registra deudas pendientes ante la administración de la copropiedad a la fecha indicada.`:"La unidad no registra deudas pendientes ante la administración de la copropiedad a la fecha indicada."}
          </p>

          <p class="mb-6 text-justify">
            El presente certificado se expide para: <strong>${s(n)}</strong>.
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
        </div>`,I={isPh:!0,prop:a,ownerName:F,ownerDoc:G,propCode:H,propName:T,propCoef:A,propTower:P,propApto:z,cutoffDate:c,city:p,concept:n,dateText:U};const L=document.getElementById("btn-pdf-paz-salvo");L&&(L.disabled=!1)}catch(b){u.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(b.message)}</div>`,I=null;const f=document.getElementById("btn-pdf-paz-salvo");f&&(f.disabled=!0)}};(o=$("#btn-gen-paz-salvo"))==null||o.addEventListener("click",()=>{E==="unidad"?i():v()}),(k=$("#btn-pdf-paz-salvo"))==null||k.addEventListener("click",async()=>{if(I)try{const u=re();if(!u)return;const h=await Kt(),c=new u({orientation:"portrait",unit:"pt",format:"letter"}),p=54,n=c.internal.pageSize.getWidth()-54,a=n-p;c.setFont("helvetica","bold"),c.setFontSize(14),c.setTextColor(13,33,55),c.text(h.companyName.toUpperCase(),c.internal.pageSize.getWidth()/2,70,{align:"center"}),c.setFontSize(10),c.text(`NIT: ${h.companyNit}`,c.internal.pageSize.getWidth()/2,85,{align:"center"}),c.setFont("helvetica","normal"),c.setTextColor(100,100,100),c.text(h.companyAddress,c.internal.pageSize.getWidth()/2,98,{align:"center"}),c.setDrawColor(200,200,200),c.line(p,115,n,115),c.setTextColor(55,55,55),c.setFontSize(10),c.text(`${I.city}, ${I.dateText}`,n,140,{align:"right"}),c.setFont("helvetica","bold"),c.setFontSize(13),c.setTextColor(13,33,55),c.text("CERTIFICADO DE PAZ Y SALVO",c.internal.pageSize.getWidth()/2,190,{align:"center"}),c.setFont("helvetica","normal"),c.setFontSize(10.5),c.setTextColor(55,55,55);const e=`La administración y representación legal de la entidad, de conformidad con los registros contables vigentes en el sistema, certifica que el Sr(a). ${I.third.name}, identificado(a) con Nit / Cédula No. ${I.third.doc_number}, a la fecha de corte de ${I.cutoffDate}, se encuentra a PAZ Y SALVO por todo concepto de obligaciones financieras y cartera.`,l=c.splitTextToSize(e,a);c.text(l,p,230);const b=`El presente certificado se expide a solicitud del interesado con destino a: ${I.concept}.`,f=c.splitTextToSize(b,a);c.text(f,p,310);const R=`Para constancia de lo anterior, se firma el presente documento en la ciudad de ${I.city}.`;c.text(R,p,350);const N=480;c.line(p,N,p+160,N),c.setFont("helvetica","bold"),c.setFontSize(9.5),c.text("ADMINISTRACIÓN",p,N+15),c.setFont("helvetica","normal"),c.setFontSize(8.5),c.text("Representante Legal / Gerente",p,N+27),c.line(n-160,N,n,N),c.setFont("helvetica","bold"),c.setFontSize(9.5),c.text("DEPARTAMENTO CONTABLE",n,N+15,{align:"right"}),c.setFont("helvetica","normal"),c.setFontSize(8.5),c.text("Contador Público",n,N+27,{align:"right"}),c.setFontSize(7.5),c.setTextColor(120,120,120),c.text(`Documento emitido electrónicamente por ${h.softwareName}`,p,c.internal.pageSize.getHeight()-30),c.save(`certificado_paz_y_salvo_${I.third.doc_number}.pdf`),showToast("Paz y salvo descargado.","success")}catch(u){showToast(`Error al generar PDF: ${u.message}`,"error")}})}window.renderWithholdingCertificates=oo;window.renderPazYSalvoCertificate=ao;async function Do(){var i,g,_,o,k,u,h;const t=Gt();if(!t)return;const r=await API.getTerceros({});r.sort((c,p)=>(c.name||"").localeCompare(p.name||""));const C=`${new Date().getFullYear()}-01-01`,m=todayStr();t.innerHTML=`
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
          <input id="hist-start" type="date" class="form-input text-xs" value="${C}">
        </div>
        <div class="form-group md:col-span-2">
          <label class="form-label text-xs font-semibold text-gray-700">Hasta</label>
          <input id="hist-end" type="date" class="form-input text-xs" value="${m}">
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
  `,Ve(document.getElementById("hist-third-search"),document.getElementById("hist-third"),document.getElementById("hist-third-results"),r);let D=null,S="",E="";const I=(c,p)=>{const n=document.getElementById("hist-start"),a=document.getElementById("hist-end");n&&(n.value=c),a&&(a.value=p),v()};(i=$("#btn-preset-30"))==null||i.addEventListener("click",()=>{const c=todayStr(),p=new Date;p.setDate(p.getDate()-30);const n=`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,"0")}-${String(p.getDate()).padStart(2,"0")}`;I(n,c)}),(g=$("#btn-preset-month"))==null||g.addEventListener("click",()=>{const c=todayStr(),p=new Date,n=`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,"0")}-01`;I(n,c)}),(_=$("#btn-preset-year"))==null||_.addEventListener("click",()=>{const c=todayStr(),n=`${new Date().getFullYear()}-01-01`;I(n,c)}),(o=$("#btn-preset-all"))==null||o.addEventListener("click",()=>{I("2020-01-01",todayStr())});const v=async()=>{const c=$("#hist-results");if(!c)return;const p=getInputVal("hist-third"),n=getInputVal("hist-start"),a=getInputVal("hist-end"),e=getInputVal("hist-status-filter")||"ALL";if(!p)return showToast("Selecciona un cliente para consultar su historial de pagos.","warning");c.innerHTML=`
      <div class="p-12 text-center text-gray-500">
        <i class="fas fa-spinner fa-spin text-2xl text-blue-600 mb-3"></i>
        <p class="text-xs font-semibold text-gray-600">Auditando facturas, retenciones y pagos de cartera en SQLite...</p>
      </div>
    `;try{S=n,E=a;const l=`/api/gravy/report-client-cartera-history?thirdId=${p}&fromDate=${n}&toDate=${a}&statusFilter=${e}${$e()}`,b=await pb.send(l,{method:"GET"});D=b;const f=(b==null?void 0:b.invoices)||[],R=(b==null?void 0:b.uncrossed_payments)||[],N=(b==null?void 0:b.summary)||{},y=(b==null?void 0:b.third)||{};if(!f.length&&!R.length){c.innerHTML=`
          <div class="p-12 text-center text-gray-500">
            <div class="w-12 h-12 mx-auto mb-3 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
              <i class="fas fa-circle-info text-xl"></i>
            </div>
            <h5 class="text-sm font-bold text-gray-700 mb-1">Sin movimientos de cartera</h5>
            <p class="text-xs text-gray-400">No se encontraron facturas ni abonos registrados para ${s(y.name||"este cliente")} con los filtros seleccionados.</p>
          </div>
        `,$("#btn-pdf-hist").disabled=!0,$("#btn-exp-hist").disabled=!0;return}const U=`
        <div class="grid grid-cols-2 md:grid-cols-5 gap-3 mb-5 text-left">
          <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p class="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Facturación Bruta</p>
            <h4 class="text-base font-bold text-slate-800 mt-1 font-mono">${fmt(N.total_gross||0)}</h4>
            <span class="text-[10px] text-slate-400 font-medium">${N.count_invoices||0} facturas emitidas</span>
          </div>

          <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p class="text-[11px] font-semibold text-amber-700 uppercase tracking-wider flex items-center gap-1">
              <i class="fas fa-shield-halved text-amber-500"></i> Retenciones
            </p>
            <h4 class="text-base font-bold text-amber-700 mt-1 font-mono">- ${fmt(N.total_retentions||0)}</h4>
            <span class="text-[10px] text-amber-600/80 font-medium">ReteFuente / ICA / IVA</span>
          </div>

          <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p class="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
              <i class="fas fa-circle-check text-emerald-500"></i> Pagos Aplicados
            </p>
            <h4 class="text-base font-bold text-emerald-700 mt-1 font-mono">- ${fmt(N.total_payments||0)}</h4>
            <span class="text-[10px] text-emerald-600/80 font-medium">${N.count_paid||0} facturas saldadas</span>
          </div>

          <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            <p class="text-[11px] font-semibold text-purple-700 uppercase tracking-wider flex items-center gap-1">
              <i class="fas fa-file-invoice text-purple-500"></i> Notas Crédito
            </p>
            <h4 class="text-base font-bold text-purple-700 mt-1 font-mono">- ${fmt(N.total_notes||0)}</h4>
            <span class="text-[10px] text-purple-600/80 font-medium">Devoluciones / Ajustes</span>
          </div>

          <div class="bg-white p-3.5 rounded-xl border ${Math.abs(N.total_pending||0)>.5?"border-rose-200 bg-rose-50/20":"border-emerald-200 bg-emerald-50/20"} shadow-sm col-span-2 md:col-span-1">
            <p class="text-[11px] font-semibold ${Math.abs(N.total_pending||0)>.5?"text-rose-700":"text-emerald-700"} uppercase tracking-wider">Saldo Pendiente</p>
            <h4 class="text-base font-bold ${Math.abs(N.total_pending||0)>.5?"text-rose-700":"text-emerald-700"} mt-1 font-mono">${fmt(N.total_pending||0)}</h4>
            <span class="text-[10px] font-medium ${Math.abs(N.total_pending||0)>.5?"text-rose-600":"text-emerald-600"}">
              ${(()=>{const V=[];return(N.count_pending||0)>0&&V.push(`${N.count_pending} pendientes`),(N.count_in_favor||0)>0&&V.push(`${N.count_in_favor} a favor (-${fmt(N.total_in_favor||0)})`),V.length?V.join(" · "):"Al día"})()}
            </span>
          </div>
        </div>
      `,H=`
        <div class="flex items-center justify-between border-b border-slate-200 mb-4 pb-1">
          <div class="flex gap-2">
            <button type="button" class="px-4 py-2 text-xs font-bold border-b-2 border-blue-600 text-blue-600 transition-colors flex items-center gap-2" id="hist-tab-btn-invoices">
              <i class="fas fa-file-lines"></i> Facturas Compactas
              <span class="px-2 py-0.5 rounded-full text-[10px] bg-blue-100 text-blue-700 font-bold">${f.length}</span>
            </button>
            <button type="button" class="px-4 py-2 text-xs font-bold border-b-2 border-transparent text-gray-500 hover:text-gray-700 transition-colors flex items-center gap-2" id="hist-tab-btn-uncrossed">
              <i class="fas fa-hand-holding-dollar"></i> Recaudos No Cruzados / Anticipos
              <span class="px-2 py-0.5 rounded-full text-[10px] ${R.length?"bg-amber-100 text-amber-800":"bg-gray-100 text-gray-500"} font-bold">${R.length}</span>
            </button>
          </div>
          <div class="text-[11px] text-gray-500 hidden sm:block">
            Cliente: <strong class="text-gray-800">${s(y.name||"")}</strong> (NIT: ${s(y.doc_number||"S/N")})
          </div>
        </div>
      `;let T="";f.length===0?T='<tr><td colspan="10" class="p-8 text-center text-gray-400 text-xs">No hay facturas que coincidan con los filtros seleccionados.</td></tr>':T=f.map((V,M)=>{let B="";V.status_cartera==="A_FAVOR"?B='<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-100 text-violet-800"><i class="fas fa-arrow-trend-down mr-1"></i>Saldo a Favor</span>':V.status_cartera==="PAGADA"?B='<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800"><i class="fas fa-check mr-1"></i>Pagada</span>':V.status_cartera==="MORA"?B=`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800"><i class="fas fa-clock mr-1"></i>Mora ${V.days_overdue}d</span>`:V.status_cartera==="PARCIAL"?B='<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800"><i class="fas fa-pie-chart mr-1"></i>Parcial</span>':B='<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">Sin Abonos</span>';const O=V.payments&&V.payments.length||0;return`
            <tr class="hover:bg-blue-50/40 transition-colors border-b border-slate-200 text-xs">
              <td class="py-2.5 px-3 font-semibold text-slate-900 whitespace-nowrap text-left">
                <span class="text-blue-700 font-bold">${s(V.invoice_number)}</span>
              </td>
              <td class="py-2.5 px-3 text-gray-600 whitespace-nowrap text-left">${s(V.invoice_date)}</td>
              <td class="py-2.5 px-3 text-gray-600 whitespace-nowrap text-left">${s(V.due_date||V.invoice_date)}</td>
              <td class="py-2.5 px-3 whitespace-nowrap text-left">${B}</td>
              <td class="py-2.5 px-3 text-right font-mono font-medium text-slate-800">${fmt(V.gross_amount)}</td>
              <td class="py-2.5 px-3 text-right font-mono ${V.total_retentions>0?"text-amber-700 font-semibold":"text-gray-400"}">
                ${V.total_retentions>0?fmt(V.total_retentions):"$0"}
              </td>
              <td class="py-2.5 px-3 text-right font-mono ${V.total_notes>0?"text-purple-700 font-semibold":"text-gray-400"}">
                ${V.total_notes>0?fmt(V.total_notes):"$0"}
              </td>
              <td class="py-2.5 px-3 text-right font-mono ${V.total_payments>0?"text-emerald-700 font-bold":"text-gray-400"}">
                ${V.total_payments>0?fmt(V.total_payments):"$0"}
              </td>
              <td class="py-2.5 px-3 text-right font-mono font-bold ${Math.abs(V.pending_balance||0)>.5?"text-rose-700":"text-emerald-700"}">
                ${(V.pending_balance||0)<-.5?`-${fmt(Math.abs(V.pending_balance))}`:fmt(V.pending_balance)}
              </td>
              <td class="py-2 px-3 text-center whitespace-nowrap">
                ${O>0?`
                  <button type="button" class="btn btn-xs btn-outline py-0.5 px-2 text-[10px] btn-view-rc-modal hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300" data-idx="${M}" title="Ver recibos aplicados">
                    <i class="fas fa-receipt mr-1 text-blue-600"></i> ${O}
                  </button>
                `:`
                  <span class="text-[10px] text-gray-300">—</span>
                `}
              </td>
            </tr>
          `}).join("");const P=`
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
                  ${T}
                </tbody>
                <tfoot>
                  <tr class="bg-slate-100 font-bold text-xs text-slate-800 border-t-2 border-slate-300">
                    <td colspan="4" class="py-3 px-3 text-left">TOTALES GENERALES</td>
                    <td class="py-3 px-3 text-right font-mono">${fmt(N.total_gross||0)}</td>
                    <td class="py-3 px-3 text-right font-mono text-amber-700">${fmt(N.total_retentions||0)}</td>
                    <td class="py-3 px-3 text-right font-mono text-purple-700">${fmt(N.total_notes||0)}</td>
                    <td class="py-3 px-3 text-right font-mono text-emerald-700">${fmt(N.total_payments||0)}</td>
                    <td class="py-3 px-3 text-right font-mono ${Math.abs(N.total_pending||0)>.5?"text-rose-700":"text-emerald-700"}">${(N.total_pending||0)<-.5?`-${fmt(Math.abs(N.total_pending))}`:fmt(N.total_pending||0)}</td>
                    <td class="py-3 px-3 text-center text-[10px] text-gray-500">—</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      `;let z="";R.length===0?z='<tr><td colspan="5" class="p-8 text-center text-gray-400 text-xs">No hay anticipos ni abonos sin cruce pendientes para este cliente.</td></tr>':z=R.map(V=>`
          <tr class="hover:bg-slate-50 border-b border-slate-100 text-xs">
            <td class="py-2 px-3 text-gray-600">${s(V.date)}</td>
            <td class="py-2 px-3 font-semibold text-slate-800 whitespace-nowrap">
              <span class="px-1.5 py-0.5 rounded text-[9px] bg-amber-100 text-amber-800 font-bold mr-1">RC</span>
              ${s(V.number)}
            </td>
            <td class="py-2 px-3 text-gray-500">${s(V.tx_type||"Recibo de Caja")}</td>
            <td class="py-2 px-3 text-gray-700">${s(V.description)}</td>
            <td class="py-2 px-3 text-right font-mono font-bold text-emerald-700">${fmt(V.amount)}</td>
          </tr>
        `).join("");const A=`
        <div id="hist-uncrossed-pane" style="display:none">
          <div class="bg-amber-50/50 p-3 rounded-lg border border-amber-200 mb-3 text-xs text-amber-800 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i class="fas fa-triangle-exclamation text-amber-600 text-sm"></i>
              <span>Abonos recibidos en tesorería sin documento de cruce formal (anticipos o pagos a cuenta general).</span>
            </div>
            <strong class="font-mono text-sm">${fmt(N.total_uncrossed||0)}</strong>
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
                ${z}
              </tbody>
            </table>
          </div>
        </div>
      `;c.innerHTML=`
        ${U}
        ${H}
        ${P}
        ${A}
      `;const F=document.getElementById("hist-tab-btn-invoices"),G=document.getElementById("hist-tab-btn-uncrossed"),L=document.getElementById("hist-invoices-pane"),w=document.getElementById("hist-uncrossed-pane");F==null||F.addEventListener("click",()=>{F.classList.add("border-blue-600","text-blue-600"),F.classList.remove("border-transparent","text-gray-500"),G==null||G.classList.remove("border-blue-600","text-blue-600"),G==null||G.classList.add("border-transparent","text-gray-500"),L&&(L.style.display="block"),w&&(w.style.display="none")}),G==null||G.addEventListener("click",()=>{G.classList.add("border-blue-600","text-blue-600"),G.classList.remove("border-transparent","text-gray-500"),F==null||F.classList.remove("border-blue-600","text-blue-600"),F==null||F.classList.add("border-transparent","text-gray-500"),L&&(L.style.display="none"),w&&(w.style.display="block")}),c.querySelectorAll(".btn-view-rc-modal").forEach(V=>{V.addEventListener("click",M=>{M.stopPropagation();const B=parseInt(V.getAttribute("data-idx")||"0",10),O=f[B];if(!O)return;const K=document.createElement("div");K.className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4",K.style.backdropFilter="blur(2px)";const rt=(O.payments||[]).map(ut=>`
            <tr class="border-b border-slate-100 hover:bg-slate-50 text-xs">
              <td class="py-2 px-3 text-gray-600 whitespace-nowrap">${s(ut.date)}</td>
              <td class="py-2 px-3 font-semibold text-slate-800 whitespace-nowrap">
                <span class="px-1.5 py-0.5 rounded text-[9px] ${ut.is_nc?"bg-purple-100 text-purple-800":"bg-blue-100 text-blue-800"} font-bold mr-1">
                  ${ut.is_nc?"NC":"RC"}
                </span>
                ${s(ut.number)}
              </td>
              <td class="py-2 px-3 text-gray-500">${s(ut.tx_type||"Abono")}</td>
              <td class="py-2 px-3 text-gray-700">${s(ut.description)}</td>
              <td class="py-2 px-3 text-right font-mono font-bold ${ut.is_nc?"text-purple-700":"text-emerald-700"}">
                ${fmt(ut.amount)}
              </td>
            </tr>
          `).join("");K.innerHTML=`
            <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full p-5 overflow-hidden animate-scale-in">
              <div class="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
                <div>
                  <h4 class="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <i class="fas fa-receipt text-blue-600"></i> Recibos de Caja aplicados a ${s(O.invoice_number)}
                  </h4>
                  <p class="text-xs text-gray-500 mt-0.5">Total recaudado: <strong class="text-emerald-700 font-mono">${fmt(O.total_payments)}</strong></p>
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
                    ${rt}
                  </tbody>
                </table>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-100 text-right">
                <button type="button" class="btn btn-sm btn-primary px-4 btn-close-modal text-xs">Cerrar</button>
              </div>
            </div>
          `;const st=()=>K.remove();K.querySelectorAll(".btn-close-modal").forEach(ut=>ut.addEventListener("click",st)),K.addEventListener("click",ut=>{ut.target===K&&st()}),document.body.appendChild(K)})}),$("#btn-pdf-hist").disabled=!1,$("#btn-exp-hist").disabled=!1}catch(l){c.innerHTML=`
        <div class="p-8 text-center text-red-500">
          <i class="fas fa-circle-exclamation text-2xl mb-2"></i>
          <p class="text-xs font-semibold">Error al consultar el historial de cartera:</p>
          <p class="text-xs text-gray-500 mt-1">${s(l.message)}</p>
        </div>
      `,D=null,$("#btn-pdf-hist").disabled=!0,$("#btn-exp-hist").disabled=!0}};(k=$("#btn-gen-hist"))==null||k.addEventListener("click",v),(u=$("#btn-exp-hist"))==null||u.addEventListener("click",()=>{if(!D||!D.invoices)return;const c=D.invoices,p=D.third||{},n=c.map(a=>({factura:a.invoice_number,fecha_emision:a.invoice_date,fecha_vencimiento:a.due_date||a.invoice_date,estado_cartera:a.status_cartera,dias_mora:a.days_overdue||0,vr_original_bruto:a.gross_amount,retenciones_totales:a.total_retentions,notas_credito:a.total_notes,abonos_recaudados:a.total_payments,saldo_pendiente:a.pending_balance}));exportToExcel(n,[{key:"factura",label:"Factura / Doc"},{key:"fecha_emision",label:"Emisión"},{key:"fecha_vencimiento",label:"Vencimiento"},{key:"estado_cartera",label:"Estado"},{key:"dias_mora",label:"Días Mora"},{key:"vr_original_bruto",label:"Vr. Original (Bruto)"},{key:"retenciones_totales",label:"Retenciones"},{key:"notas_credito",label:"Notas Crédito"},{key:"abonos_recaudados",label:"Abonos Recaudados"},{key:"saldo_pendiente",label:"Saldo Pendiente"}],`Historial_Cartera_Compacto_${p.doc_number||"Cliente"}_${S}_a_${E}`)}),(h=$("#btn-pdf-hist"))==null||h.addEventListener("click",async()=>{if(!(!D||!D.invoices))try{const c=re();if(!c)return;const p=D.third||{},n=D.summary||{},a=await Kt(),e=new c({orientation:"landscape",unit:"pt",format:"letter"}),l=le(e,a,{title:"ESTADO DE CUENTA E HISTORIAL DE PAGOS DE CARTERA",subtitles:[`Cliente: ${p.doc_number||""} - ${p.name||""}`,`Periodo Auditado: ${S} a ${E}`]}),b=D.invoices.map(f=>[f.invoice_number,f.invoice_date,f.due_date||f.invoice_date,f.status_cartera==="MORA"?`Mora (${f.days_overdue}d)`:f.status_cartera==="A_FAVOR"?"A FAVOR":f.status_cartera,Q(f.gross_amount),Q(f.total_retentions),Q(f.total_notes),Q(f.total_payments),Q(f.pending_balance)]);b.push(["TOTALES GENERALES","","","",Q(n.total_gross||0),Q(n.total_retentions||0),Q(n.total_notes||0),Q(n.total_payments||0),Q(n.total_pending||0)]),e.autoTable({startY:l.startY,head:[["Factura / Doc","Emisión","Vencimiento","Estado","Vr. Original","Retenciones","Notas Crédito","Recaudado","Saldo Pendiente"]],body:b,theme:"plain",margin:{top:l.startY,left:24,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[45,45,45],cellPadding:3,lineWidth:0},headStyles:{fillColor:[232,238,248],textColor:[13,33,55],fontStyle:"bold",fontSize:7.8,lineWidth:{bottom:.5}},columnStyles:{0:{cellWidth:85},1:{cellWidth:65},2:{cellWidth:65},3:{cellWidth:70},4:{cellWidth:90,halign:"right"},5:{cellWidth:80,halign:"right"},6:{cellWidth:75,halign:"right"},7:{cellWidth:95,halign:"right"},8:{cellWidth:95,halign:"right"}},didParseCell:f=>{if(f.section!=="body")return;if(f.row.index===b.length-1)f.cell.styles.fontStyle="bold",f.cell.styles.fillColor=[235,240,248],f.cell.styles.textColor=[13,33,55],f.cell.styles.lineWidth={top:.5},f.cell.styles.lineColor=[13,33,55],f.column.index===8&&(n.total_pending||0)<-.5&&(f.cell.styles.textColor=[190,18,60]);else if(f.column.index===8){const N=D.invoices[f.row.index];N&&Number(N.pending_balance||0)<-.5&&(f.cell.styles.textColor=[190,18,60],f.cell.styles.fontStyle="bold")}},didDrawPage:f=>te(e,f.pageNumber)}),e.save(`estado_cuenta_${p.doc_number||"Cliente"}_${S}_a_${E}.pdf`),showToast("Historial y Estado de Cartera PDF descargado.","success")}catch(c){showToast(`Error al generar PDF: ${c.message}`,"error")}})}window.renderClientPaymentsHistory=Do;function Ue(t,r){return t?r.some(d=>t.startsWith(d)):!1}const s=window.esc||(t=>String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"));function xo(t){const r=document.getElementById(t.containerId),d=document.getElementById(t.inputId),C=document.getElementById(t.hiddenId),m=document.getElementById(t.resultsId);if(!r||!d||!C||!m)return;let D=C.value.split(",").map(u=>u.trim()).filter(Boolean);const S=u=>t.accounts.find(h=>String(h.code)===u),E=()=>{C.value=D.join(", ")},I=()=>{r.querySelectorAll(".iva-chip").forEach(h=>h.remove()),D.forEach(h=>{var a;const c=S(h),p=c?`${c.code} - ${c.name}`:`${h} (Prefijo)`,n=document.createElement("span");n.className="iva-chip flex items-center gap-1 px-2.5 py-0.5 rounded-md font-semibold text-xs transition duration-150 border ",t.themeColor==="rose"?n.className+="bg-rose-50 text-rose-700 border-rose-200/80 hover:bg-rose-100/50":n.className+="bg-emerald-50 text-emerald-700 border-emerald-200/80 hover:bg-emerald-100/50",n.innerHTML=`
        <span>${s(p)}</span>
        <button type="button" class="text-[14px] hover:text-red-600 transition ml-0.5" style="border:none; background:none; padding:0; cursor:pointer; color:inherit; line-height:1;">&times;</button>
      `,(a=n.querySelector("button"))==null||a.addEventListener("click",e=>{e.stopPropagation(),D=D.filter(l=>l!==h),E(),I()}),r.insertBefore(n,d)})},v=u=>{const h=u.trim();h&&(D.includes(h)||(D.push(h),E(),I()),d.value="",m.style.display="none")},i=(u="")=>{const h=u.toLowerCase().split(/\s+/).filter(Boolean),c=t.accounts.filter(a=>{const e=`${a.code||""} ${a.name||""}`.toLowerCase();return h.every(l=>e.includes(l))}).slice(0,15);let p="";const n=u.trim();n&&!D.includes(n)&&(p+=`
        <button type="button" data-custom-code="${s(n)}" class="w-full text-left px-3 py-2 bg-indigo-50 hover:bg-indigo-100/80 text-indigo-700 flex items-center gap-1.5 font-medium transition cursor-pointer border-none border-b border-gray-100">
          <i class="fas fa-plus-circle text-indigo-500"></i>
          <span>Agregar "${s(n)}" como prefijo personalizado</span>
        </button>
      `),c.length?p+=c.map(a=>`
        <button type="button" data-account-code="${s(a.code)}" class="w-full text-left px-3 py-2 hover:bg-gray-50 flex flex-col transition cursor-pointer border-none bg-white text-gray-800 border-b border-gray-100">
          <div style="font-weight:600; color:#0F172A;">${s(a.code||"")}</div>
          <div style="font-size:11px; color:#64748B;">${s(a.name||"")}</div>
        </button>
      `).join(""):n?p||(p+='<div class="px-3 py-3 text-xs text-gray-400 text-center">Sin resultados coincidentes</div>'):p+='<div class="px-3 py-3 text-xs text-gray-400 text-center">Escribe para buscar cuentas...</div>',m.innerHTML=p};let g=-1;const _=()=>Array.from(m.querySelectorAll("button[data-account-code], button[data-custom-code]")),o=()=>{_().forEach((h,c)=>{c===g?(h.style.backgroundColor="#F1F5F9",h.focus()):h.style.backgroundColor=h.hasAttribute("data-custom-code")?"#EEF2FF":"#FFFFFF"})};d.addEventListener("focus",()=>{i(d.value),m.style.display="block",g=-1}),d.addEventListener("input",()=>{i(d.value),m.style.display="block",g=-1});const k=u=>{var h;(h=r.parentElement)!=null&&h.contains(u.target)||(m.style.display="none")};document.addEventListener("click",k),r.addEventListener("click",u=>{(u.target===r||u.target.classList.contains("iva-chip")===!1)&&d.focus()}),m.addEventListener("click",u=>{const h=u.target.closest("button");if(!h)return;const c=h.getAttribute("data-account-code")||h.getAttribute("data-custom-code");c&&v(c)}),m.addEventListener("mousedown",u=>{u.preventDefault()}),d.addEventListener("keydown",u=>{const h=_();if(u.key==="ArrowDown"){if(u.preventDefault(),m.style.display==="none"){m.style.display="block",i(d.value);return}g=(g+1)%h.length,o()}else if(u.key==="ArrowUp")u.preventDefault(),g=g-1<0?h.length-1:g-1,o();else if(u.key==="Enter")if(u.preventDefault(),m.style.display!=="none"&&g>=0&&g<h.length){const c=h[g],p=c.getAttribute("data-account-code")||c.getAttribute("data-custom-code");p&&v(p)}else{const c=d.value.trim();c&&v(c)}else u.key==="Escape"?(m.style.display="none",d.blur()):u.key==="Backspace"&&!d.value&&D.length>0&&(D.pop(),E(),I())}),I()}function Fa(t){const r=document.getElementById(t.containerId),d=document.getElementById(t.inputId),C=document.getElementById(t.hiddenId),m=document.getElementById(t.resultsId);if(!r||!d||!C||!m)return;let D=C.value.split(",").map(u=>u.trim()).filter(Boolean);const S=u=>t.thirdParties.find(h=>h.id===u||String(h.doc_number||"")===u),E=()=>{C.value=D.join(","),t.onChange&&t.onChange(D)},I=()=>{r.querySelectorAll(".third-chip").forEach(h=>h.remove()),D.forEach(h=>{var a;const c=S(h),p=c?`${c.name} (${c.doc_number}${c.dv?"-"+c.dv:""})`:h,n=document.createElement("span");n.className="third-chip flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-semibold text-xs transition duration-150 border ",t.themeColor==="rose"?n.className+="bg-rose-50 text-rose-700 border-rose-200/80 hover:bg-rose-100/50":t.themeColor==="emerald"?n.className+="bg-emerald-50 text-emerald-700 border-emerald-200/80 hover:bg-emerald-100/50":n.className+="bg-indigo-50 text-indigo-700 border-indigo-200/80 hover:bg-indigo-100/50",n.innerHTML=`
        <i class="fas fa-building-columns text-[10px] opacity-70"></i>
        <span>${s(p)}</span>
        <button type="button" class="text-[14px] hover:text-red-600 transition ml-0.5" style="border:none; background:none; padding:0; cursor:pointer; color:inherit; line-height:1;" title="Quitar">&times;</button>
      `,(a=n.querySelector("button"))==null||a.addEventListener("click",e=>{e.stopPropagation(),D=D.filter(l=>l!==h),E(),I()}),r.insertBefore(n,d)})},v=u=>{const h=u.trim();h&&(D.includes(h)||(D.push(h),E(),I()),d.value="",m.style.display="none")},i=(u="")=>{const h=u.toLowerCase().split(/\s+/).filter(Boolean),c=t.thirdParties.filter(n=>{const a=`${n.name||""} ${n.doc_number||""}`.toLowerCase();return h.every(e=>a.includes(e))}).slice(0,15);let p="";c.length?p+=c.map(n=>`
        <button type="button" data-third-id="${s(n.id)}" class="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center justify-between transition cursor-pointer border-none bg-white text-gray-800 border-b border-gray-100">
          <div>
            <div style="font-weight:600; color:#0F172A; font-size:12px;">${s(n.name||"")}</div>
            <div style="font-size:11px; color:#64748B;">NIT/Doc: ${s(n.doc_number||"")}${n.dv?"-"+s(n.dv):""} · ${s(n.city||"Sin ciudad")}</div>
          </div>
          <span class="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-bold">Omitir</span>
        </button>
      `).join(""):u.trim()?p+='<div class="px-3 py-3 text-xs text-gray-400 text-center">No se encontraron terceros con ese criterio</div>':p+='<div class="px-3 py-3 text-xs text-gray-400 text-center">Escribe el nombre o NIT del municipio/tercero a excluir...</div>',m.innerHTML=p};let g=-1;const _=()=>Array.from(m.querySelectorAll("button[data-third-id]")),o=()=>{_().forEach((h,c)=>{c===g?(h.style.backgroundColor="#F1F5F9",h.focus()):h.style.backgroundColor="#FFFFFF"})};d.addEventListener("focus",()=>{i(d.value),m.style.display="block",g=-1}),d.addEventListener("input",()=>{i(d.value),m.style.display="block",g=-1});const k=u=>{var h;(h=r.parentElement)!=null&&h.contains(u.target)||(m.style.display="none")};document.addEventListener("click",k),r.addEventListener("click",u=>{(u.target===r||!u.target.closest(".third-chip"))&&d.focus()}),m.addEventListener("click",u=>{const h=u.target.closest("button");if(!h)return;const c=h.getAttribute("data-third-id");c&&v(c)}),m.addEventListener("mousedown",u=>u.preventDefault()),d.addEventListener("keydown",u=>{const h=_();if(u.key==="ArrowDown"){if(u.preventDefault(),m.style.display==="none"){m.style.display="block",i(d.value);return}g=(g+1)%h.length,o()}else if(u.key==="ArrowUp")u.preventDefault(),g=g-1<0?h.length-1:g-1,o();else if(u.key==="Enter"){if(u.preventDefault(),m.style.display!=="none"&&g>=0&&g<h.length){const p=h[g].getAttribute("data-third-id");p&&v(p)}}else u.key==="Escape"?(m.style.display="none",d.blur()):u.key==="Backspace"&&!d.value&&D.length>0&&(D.pop(),E(),I())}),I()}async function Fo(){var r,d,C,m;const t=Gt();if(t){t.innerHTML='<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Reporte de IVA...</div>';try{const[{accounts:D},S,E]=await Promise.all([ye(),API.getSetting("report_iva_generado").catch(()=>"233501"),API.getSetting("report_iva_descontable").catch(()=>"233502")]),I=S||"233501",v=E||"233502",i=todayStr(),g=i.substring(0,8)+"01";t.innerHTML=`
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
                <input type="hidden" id="iva-acc-gen" value="${s(I)}">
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
                <input type="hidden" id="iva-acc-desc" value="${s(v)}">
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
            <input type="date" id="iva-date-from" class="form-input w-full text-xs" style="height: 38px;" value="${g}" />
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500 block mb-1">Fecha Hasta</label>
            <input type="date" id="iva-date-to" class="form-input w-full text-xs" style="height: 38px;" value="${i}" />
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
      <div id="iva-results" class="p-5 text-sm text-center text-gray-400">Configura los filtros y haz clic en Generar.</div>`,xo({containerId:"iva-acc-gen-chips-container",inputId:"iva-acc-gen-search",hiddenId:"iva-acc-gen",resultsId:"iva-acc-gen-results",accounts:D,themeColor:"rose"}),xo({containerId:"iva-acc-desc-chips-container",inputId:"iva-acc-desc-search",hiddenId:"iva-acc-desc",resultsId:"iva-acc-desc-results",accounts:D,themeColor:"emerald"}),(r=$("#btn-save-iva-config"))==null||r.addEventListener("click",async()=>{const _=getInputVal("iva-acc-gen").trim(),o=getInputVal("iva-acc-desc").trim();try{await Promise.all([API.setSetting("report_iva_generado",_),API.setSetting("report_iva_descontable",o)]),showToast("Configuración de cuentas de IVA guardada.","success")}catch(k){showToast(`Error al guardar configuración: ${k.message}`,"error")}}),(d=$("#btn-gen-iva"))==null||d.addEventListener("click",so),(C=$("#btn-exp-iva"))==null||C.addEventListener("click",Io),(m=$("#btn-pdf-iva"))==null||m.addEventListener("click",ko)}catch(D){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(D.message)}</div>`}}}async function so(){var S,E,I,v,i;const t=getInputVal("iva-date-from"),r=getInputVal("iva-date-to"),d=getInputVal("iva-report-type")||"detallado",C=getInputVal("iva-person-filter")||"ambos",m=((S=document.getElementById("iva-omit-dian"))==null?void 0:S.checked)??!1;if(!t||!r)return showToast("Por favor selecciona las fechas Desde y Hasta.","warning");const D=$("#iva-results");if(D){D.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Reporte de IVA...</div>';try{const g=getInputVal("iva-acc-gen").split(",").map(X=>X.trim()).filter(Boolean),_=getInputVal("iva-acc-desc").split(",").map(X=>X.trim()).filter(Boolean),o=[...g,..._];let k="";o.length>0&&(k=" && ("+o.map(X=>`account_id.code ~ "${X}"`).join(" || ")+")");const u=localStorage.getItem("active_branch_id")||"TODAS",h=localStorage.getItem("active_cost_center_id")||"TODOS";let c="";u&&u!=="TODAS"&&u!=="ALL"&&(c+=` && (branch_id = "${u}" || tx_id.branch_id = "${u}")`),h&&h!=="TODOS"&&h!=="ALL"&&(c+=` && cost_center_id = "${h}"`);const p=`tx_id.status="active" && tx_id.date >= "${t}" && tx_id.date <= "${r} 23:59:59"${k}${c}`,[n,a]=await Promise.all([pb.listAll("tx_lines",{filter:p,expand:"account_id,tx_id"}),pb.listAll("third_parties")]),e=Object.fromEntries(a.map(X=>[X.id,X])),l=[...new Set(n.map(X=>X.tx_id))],b=new Map;if(l.length>0){const X=[];for(let x=0;x<l.length;x+=50)X.push(l.slice(x,x+50));const W=X.map(x=>{const Y=x.map(J=>`tx_id="${J}"`).join(" || ")+' && cross_doc_ref != ""';return pb.listAll("tx_lines",{filter:Y,fields:"tx_id,cross_doc_ref"})}),q=(await Promise.all(W)).flat();for(const x of q)x.cross_doc_ref&&b.set(x.tx_id,x.cross_doc_ref)}const f=X=>{if(X!=null&&X.person_type)return X.person_type;const ot=((X==null?void 0:X.doc_number)||"").replace(/[^0-9]/g,"");return ot.length>=9&&(ot.startsWith("8")||ot.startsWith("9"))?"JURIDICA":"NATURAL"},R=[],N=[],y=(X,ot)=>{var x;let W=Number(X.ret_rate||0);if(W<=0){const Y=(x=X.expand)==null?void 0:x.account_id;Y&&Number(Y.ret_rate_reteiva||0)>0?W=Number(Y.ret_rate_reteiva):W=19}let j=Number(X.ret_base||0);const q=Math.abs(ot);return(j<=.01||Math.abs(j-q)<.05)&&(j=W>0?q/(W/100):q),j=Math.round(j*100)/100,ot<0?j=-Math.abs(j):ot>0&&(j=Math.abs(j)),{rate:W,base:j}};for(const X of n){const ot=(E=X.expand)==null?void 0:E.tx_id;if(!ot||ot.status!=="active"||!ot.date||ot.date<t||ot.date>r)continue;const W=X.third_party_id||ot.third_party_id,j=W?e[W]:null;if(m&&(j!=null&&j.doc_number)&&String(j.doc_number).replace(/[^0-9]/g,"")==="800197268")continue;const q=f(j);if(C==="natural"&&q!=="NATURAL"||C==="juridica"&&q!=="JURIDICA")continue;const x=((v=(I=X.expand)==null?void 0:I.account_id)==null?void 0:v.code)||"",Y=X.cross_doc_ref||b.get(X.tx_id)||"";if(Ue(x,g)){const J=Number(X.credit||0)-Number(X.debit||0),{rate:Z,base:et}=y(X,J);R.push({line:X,tx:ot,third:j,rate:Z,base:et,net:J,type:"Generado",crossDocRef:Y})}else if(Ue(x,_)){const J=Number(X.debit||0)-Number(X.credit||0),{rate:Z,base:et}=y(X,J);N.push({line:X,tx:ot,third:j,rate:Z,base:et,net:J,type:"Descontable",crossDocRef:Y})}}const U=R.reduce((X,ot)=>X+Number(ot.line.debit||0),0),H=R.reduce((X,ot)=>X+Number(ot.line.credit||0),0),T=R.reduce((X,ot)=>X+ot.base,0),P=H-U,z=N.reduce((X,ot)=>X+Number(ot.line.debit||0),0),A=N.reduce((X,ot)=>X+Number(ot.line.credit||0),0),F=N.reduce((X,ot)=>X+ot.base,0),G=z-A,L=P-G,w=new Map,V=X=>{var j,q,x,Y;const ot=((q=(j=X.line.expand)==null?void 0:j.account_id)==null?void 0:q.code)||"",W=((Y=(x=X.line.expand)==null?void 0:x.account_id)==null?void 0:Y.name)||"";w.has(ot)||w.set(ot,{code:ot,name:W,type:X.type,lines:[],totalBase:0,totalValor:0}),w.get(ot).lines.push(X)};R.forEach(V),N.forEach(V);const M=[...w.keys()].sort();M.forEach(X=>{const ot=w.get(X);if(d==="resumido"){const W=new Map;ot.lines.forEach(j=>{var J;const x=`${((J=j.third)==null?void 0:J.id)||"SIN_TERCERO"}_${j.rate}`;W.has(x)||W.set(x,{third:j.third,rate:j.rate,base:0,value:0});const Y=W.get(x);Y.base+=j.base,Y.value+=j.net}),ot.aggregatedRows=[...W.values()].sort((j,q)=>{var x,Y;return(((x=j.third)==null?void 0:x.name)||"").localeCompare(((Y=q.third)==null?void 0:Y.name)||"")}),ot.totalBase=ot.aggregatedRows.reduce((j,q)=>j+q.base,0),ot.totalValor=ot.aggregatedRows.reduce((j,q)=>j+q.value,0)}else ot.lines.sort((W,j)=>W.tx.date.localeCompare(j.tx.date)),ot.totalBase=ot.lines.reduce((W,j)=>W+j.base,0),ot.totalValor=ot.lines.reduce((W,j)=>W+j.net,0)});let B="",O="",K="";L>0?(B="bg-red-50 border-red-200 text-red-700",O="fa-circle-exclamation",K=`Sugerencia de Pago (A Pagar): ${fmt(L)}`):L<0?(B="bg-green-50 border-green-200 text-green-700",O="fa-circle-check",K=`Saldo a Favor: ${fmt(Math.abs(L))}`):(B="bg-gray-50 border-gray-200 text-gray-700",O="fa-circle-info",K="Impuesto Neto Balanceado: $0");let rt="";if(!M.length)rt=`
        <div class="p-8 text-center text-gray-400 bg-white rounded-2xl border" style="border-color:#E5E7EB">
          <i class="fas fa-folder-open text-3xl mb-2 text-gray-300 block"></i>
          No hay movimientos de IVA que coincidan con los filtros seleccionados en este período.
        </div>`;else{const X=d==="resumido",ot=M.reduce((j,q)=>{var x;return j+(((x=w.get(q))==null?void 0:x.totalBase)||0)},0),W=M.reduce((j,q)=>{var x;return j+(((x=w.get(q))==null?void 0:x.totalValor)||0)},0);rt=`
        <div class="bg-white rounded-2xl border overflow-hidden shadow-sm animate-fade-in" style="border-color:#E5E7EB">
          <div class="bg-gray-50 px-4 py-3 border-b flex items-center justify-between" style="border-color:#E5E7EB">
            <h5 class="font-bold text-gray-700 flex items-center gap-2">
              <i class="fas fa-list text-green-600"></i>
              <span>Listado de IVA - ${X?"Consolidado (Resumido)":"Detallado"}</span>
            </h5>
            <span class="text-xs bg-green-100 text-green-700 px-2.5 py-0.5 rounded-full font-medium">
              ${X?`${M.length} cuentas agrupadas`:`${R.length+N.length} registros`}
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
                ${M.map(j=>{const q=w.get(j),x=`
                    <tr class="bg-green-50/50">
                      <td colspan="${X?10:13}" class="p-2.5 font-bold text-green-900 border-b border-green-100/80 text-xs">
                        <i class="fas fa-folder-tree text-green-500 mr-1.5"></i>
                        ${s(j)} — ${s(q.name)} 
                        <span class="badge ${q.type==="Generado"?"badge-orange":"badge-green"} ml-2" style="font-size: 9px; padding: 1px 6px;">${s(q.type)}</span>
                      </td>
                    </tr>`;let Y="";X?Y=q.aggregatedRows.map(tt=>{var Rt,At,St,gt,Wt;const at=Number(tt.value||0)<0,it=Number(tt.base||0)<0,xt=at?"bg-rose-50/15 hover:bg-rose-50/30":"hover:bg-gray-50/50",pt=at?"text-rose-600 font-bold bg-rose-50/70 border border-rose-200/60 rounded px-1.5 py-0.5 inline-block":"text-green-950 font-bold",mt=it?"text-rose-600 font-semibold":"text-gray-700 font-semibold";return`
                      <tr class="${xt} transition-colors border-b border-gray-100">
                        <td class="p-3 font-medium text-gray-800">${s(((Rt=tt.third)==null?void 0:Rt.name)||"Sin tercero")}</td>
                        <td class="p-3 font-mono text-gray-600">${s(((At=tt.third)==null?void 0:At.doc_number)||"SIN DOC")}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${s(((St=tt.third)==null?void 0:St.dv)||"—")}</td>
                        <td class="p-3 text-center font-semibold text-gray-700">${f(tt.third)==="JURIDICA"?"J":"N"}</td>
                        <td class="p-3 text-gray-600">${s(((gt=tt.third)==null?void 0:gt.address)||"—")}</td>
                        <td class="p-3 text-center"><span class="badge ${q.type==="Generado"?"badge-orange":"badge-green"} text-[10px]">${s(q.type)}</span></td>
                        <td class="p-3 text-gray-600">${s(((Wt=tt.third)==null?void 0:Wt.city)||"—")}</td>
                        <td class="p-3 text-right font-mono ${mt}">${fmt(tt.base)}</td>
                        <td class="p-3 text-right font-mono text-gray-600">${tt.rate>0?`${tt.rate}%`:"—"}</td>
                        <td class="p-3 text-right font-mono"><span class="${pt}">${fmt(tt.value)}</span></td>
                      </tr>`}).join(""):Y=q.lines.map(tt=>{var St,gt,Wt,Jt,Qt,ht;const at=Number(tt.net||0)<0,it=Number(tt.base||0)<0,xt=at?"bg-rose-50/20 hover:bg-rose-50/40":"hover:bg-gray-50/50",pt=at?"text-rose-600 font-bold bg-rose-50/80 border border-rose-200/80 rounded px-1.5 py-0.5 inline-block":"text-green-950 font-bold",mt=it?"text-rose-600 font-semibold":"text-gray-700 font-semibold",At=(((St=tt.tx)==null?void 0:St.number)||"").toUpperCase().startsWith("NC")||at?'<span class="badge bg-rose-100 text-rose-700 border border-rose-200 font-bold text-[9px] ml-1.5" title="Devolución o Nota que resta valor">NC</span>':"";return`
                      <tr class="${xt} transition-colors border-b border-gray-100">
                        <td class="p-3 font-medium text-gray-800">${s(((gt=tt.third)==null?void 0:gt.name)||"Sin tercero")}</td>
                        <td class="p-3 font-mono text-gray-600">${s(((Wt=tt.third)==null?void 0:Wt.doc_number)||"SIN DOC")}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${s(((Jt=tt.third)==null?void 0:Jt.dv)||"—")}</td>
                        <td class="p-3 text-center font-semibold text-gray-700">${f(tt.third)==="JURIDICA"?"J":"N"}</td>
                        <td class="p-3 text-gray-600">${s(((Qt=tt.third)==null?void 0:Qt.address)||"—")}</td>
                        <td class="p-3 text-center"><span class="badge ${q.type==="Generado"?"badge-orange":"badge-green"} text-[10px]">${s(q.type)}</span></td>
                        <td class="p-3 font-mono text-blue-900 font-semibold flex items-center">${s(tt.tx.number)}${At}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${s(tt.tx.date)}</td>
                        <td class="p-3 font-mono text-gray-600">${s(tt.crossDocRef||"—")}</td>
                        <td class="p-3 text-gray-600">${s(((ht=tt.third)==null?void 0:ht.city)||"—")}</td>
                        <td class="p-3 text-right font-mono ${mt}">${fmt(tt.base)}</td>
                        <td class="p-3 text-right font-mono text-gray-600">${tt.rate>0?`${tt.rate}%`:"—"}</td>
                        <td class="p-3 text-right font-mono"><span class="${pt}">${fmt(tt.net)}</span></td>
                      </tr>`}).join("");const J=q.totalValor<0?"text-rose-600 font-bold":"text-green-900",Z=q.totalBase<0?"text-rose-600 font-bold":"text-gray-800",et=`
                    <tr class="bg-gray-50/80 border-b border-gray-200 font-bold text-gray-700">
                      <td colspan="${X?7:10}" class="p-3 text-right">Subtotal Cuenta ${j}:</td>
                      <td class="p-3 text-right font-mono ${Z}">${fmt(q.totalBase)}</td>
                      <td></td>
                      <td class="p-3 text-right font-mono ${J}">${fmt(q.totalValor)}</td>
                    </tr>`;return x+Y+et}).join("")}
              </tbody>
              <tfoot>
                <!-- Totalizador general en la tabla -->
                <tr class="bg-green-100/20 border-t-2 border-green-200 font-extrabold text-gray-800">
                  <td colspan="${X?7:10}" class="p-3 text-right text-xs uppercase">Base Total / Neto Reportado:</td>
                  <td class="p-3 text-right font-mono text-gray-900 text-xs">${fmt(ot)}</td>
                  <td></td>
                  <td class="p-3 text-right font-mono text-xs ${W<0?"text-rose-600":"text-green-950"}">${fmt(W)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>`}D.innerHTML=`
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-left">
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase">Total IVA Generado</p>
          <p class="text-2xl font-bold mt-1 text-gray-800">${fmt(P)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Créditos: ${fmt(H)} · Débitos: ${fmt(U)}</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase">Total IVA Descontable</p>
          <p class="text-2xl font-bold mt-1 text-gray-800">${fmt(G)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Débitos: ${fmt(z)} · Créditos: ${fmt(A)}</p>
        </div>
        <div class="rounded-2xl border p-4 shadow-sm flex flex-col justify-between ${B}" style="border-width:1px">
          <div>
            <p class="text-xs font-bold uppercase opacity-80">Sugerencia de Liquidación</p>
            <p class="text-2xl font-bold mt-1">${L>=0?fmt(L):fmt(Math.abs(L))}</p>
          </div>
          <div class="flex items-center justify-between gap-2 mt-2">
            <p class="text-xs font-semibold flex items-center gap-1"><i class="fas ${O}"></i> ${K}</p>
            ${L>0&&can("canWrite")?'<button class="btn btn-secondary btn-xs py-1" id="btn-pay-iva"><i class="fas fa-money-bill-wave mr-1"></i>Pagar</button>':""}
          </div>
        </div>
      </div>
      ${rt}
    `,window._ivaReportData={fromDate:t,toDate:r,reportType:d,personFilter:C,genPrefixes:g,descPrefixes:_,genLines:R,descLines:N,accountGroups:M.map(X=>w.get(X)),netGen:P,netDesc:G,netSuggested:L,sumGenBase:T,sumDescBase:F};const st=$("#btn-exp-iva"),ut=$("#btn-pdf-iva");st&&(st.disabled=!1),ut&&(ut.disabled=!1),(i=$("#btn-pay-iva"))==null||i.addEventListener("click",()=>window._openPayIvaModal())}catch(g){D.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${s(g.message)}</div>`}}}async function Io(){const t=window._ivaReportData;if(!t)return;const r=await Kt(),d=r.companyName||"EMPRESA",C=r.companyNit||"N/A",m=t.fromDate,D=t.toDate,E=t.reportType==="resumido",I=m.substring(0,4),v=f=>{if(!f)return"";const R=f.split("-");if(R.length<3)return f;const N=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],y=parseInt(R[1],10)-1;return`${N[y]||R[1]}-${R[2]}-${R[0]}`},i=v(m),g=v(D),_=f=>{if(f==null||isNaN(f))return"0";const R=Math.round(f*100)/100;return String(R).replace(".",",")};let o='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';o+=`<head><meta charset="utf-8"/><style>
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
  </style></head><body>`,o+="<table>",o+=`<tr><td class="header-company" colspan="9">${s(d.toUpperCase())}</td></tr>`,o+=`<tr><td class="header-nit" colspan="9">NIT. ${s(C)}</td></tr>`,o+='<tr><td colspan="9"></td></tr>',o+=`<tr><td class="header-title" colspan="9">${E?"INFORME CONSOLIDADO DE IVA":"INFORME DETALLADO DE IVA"}</td></tr>`,o+=`<tr><td class="header-subtitle" colspan="9">POR EL AÑO GRAVABLE DE ${I}</td></tr>`,o+=`<tr><td class="header-subtitle" colspan="9">Desde ${i} Hasta ${g}</td></tr>`,o+='<tr><td colspan="9"></td></tr>';const u=E?["Nombre/Razón Social","Ident./Nit","DigVer","P. Jurídica/P. Natural","Dirección","Tipo IVA","Ciudad","Base","%","Valor"]:["Nombre/Razón Social","Ident./Nit","DigVer","P. Jurídica/P. Natural","Dirección","Tipo IVA","Documento","Fecha","NumExterno","Ciudad","Base","%","Valor"];o+="<tr>",u.forEach(f=>{o+=`<td class="th-col">${s(f)}</td>`}),o+="</tr>",t.accountGroups.forEach(f=>{var H;const R=((H=f.lines[0])==null?void 0:H.rate)>0?f.lines[0].rate:0,N=R>0?`${R.toFixed(2)} %`.replace(".",","):"";o+='<tr class="account-row">',o+=`<td>${s(f.code)} - ${s(f.name)} (${f.type==="Generado"?"IVA Generado":"IVA Descontable"})</td>`,o+=`<td>${s(N)}</td>`;for(let T=2;T<u.length;T++)o+="<td></td>";o+="</tr>",E?f.aggregatedRows.forEach(T=>{var L,w,V,M,B;const P=O=>{if(O!=null&&O.person_type)return O.person_type;const K=((O==null?void 0:O.doc_number)||"").replace(/[^0-9]/g,"");return K.length>=9&&(K.startsWith("8")||K.startsWith("9"))?"JURIDICA":"NATURAL"},z=Number(T.value||0)<0,A=Number(T.base||0)<0,F=z?"color: #dc2626; font-weight: bold;":"",G=A?"color: #dc2626;":"";o+='<tr class="data-row">',o+=`<td>${s(((L=T.third)==null?void 0:L.name)||"Sin tercero")}</td>`,o+=`<td style="mso-number-format:\\@">${s(((w=T.third)==null?void 0:w.doc_number)||"SIN DOC")}</td>`,o+=`<td class="text-center">${s(((V=T.third)==null?void 0:V.dv)||"—")}</td>`,o+=`<td class="text-center">${P(T.third)==="JURIDICA"?"J":"N"}</td>`,o+=`<td>${s(((M=T.third)==null?void 0:M.address)||"—")}</td>`,o+=`<td>${s(f.type)}</td>`,o+=`<td>${s(((B=T.third)==null?void 0:B.city)||"—")}</td>`,o+=`<td class="text-right" style="${G}">${_(T.base)}</td>`,o+=`<td class="text-right">${_(T.rate)}%</td>`,o+=`<td class="text-right" style="${F}">${_(T.value)}</td>`,o+="</tr>"}):f.lines.forEach(T=>{var L,w,V,M,B;const P=O=>{if(O!=null&&O.person_type)return O.person_type;const K=((O==null?void 0:O.doc_number)||"").replace(/[^0-9]/g,"");return K.length>=9&&(K.startsWith("8")||K.startsWith("9"))?"JURIDICA":"NATURAL"},z=Number(T.net||0)<0,A=Number(T.base||0)<0,F=z?"color: #dc2626; font-weight: bold;":"",G=A?"color: #dc2626;":"";o+='<tr class="data-row">',o+=`<td>${s(((L=T.third)==null?void 0:L.name)||"Sin tercero")}</td>`,o+=`<td style="mso-number-format:\\@">${s(((w=T.third)==null?void 0:w.doc_number)||"SIN DOC")}</td>`,o+=`<td class="text-center">${s(((V=T.third)==null?void 0:V.dv)||"—")}</td>`,o+=`<td class="text-center">${P(T.third)==="JURIDICA"?"J":"N"}</td>`,o+=`<td>${s(((M=T.third)==null?void 0:M.address)||"—")}</td>`,o+=`<td>${s(f.type)}</td>`,o+=`<td>${s(T.tx.number)}</td>`,o+=`<td class="text-center">${v(T.tx.date)}</td>`,o+=`<td style="mso-number-format:\\@">${s(T.crossDocRef||"—")}</td>`,o+=`<td>${s(((B=T.third)==null?void 0:B.city)||"—")}</td>`,o+=`<td class="text-right" style="${G}">${_(T.base)}</td>`,o+=`<td class="text-right">${_(T.rate)}%</td>`,o+=`<td class="text-right" style="${F}">${_(T.net)}</td>`,o+="</tr>"});const y=Number(f.totalValor||0)<0?"color: #dc2626;":"",U=Number(f.totalBase||0)<0?"color: #dc2626;":"";o+='<tr class="subtotal-row">',E?(o+="<td></td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${U}">${_(f.totalBase)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${y}">${_(f.totalValor)}</td>`):(o+="<td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${U}">${_(f.totalBase)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${y}">${_(f.totalValor)}</td>`),o+="</tr>"});const h=t.accountGroups.reduce((f,R)=>f+R.totalBase,0),c=t.accountGroups.reduce((f,R)=>f+R.totalValor,0),p=Number(c||0)<0?"color: #dc2626;":"",n=Number(h||0)<0?"color: #dc2626;":"";o+='<tr class="total-row">',E?(o+="<td>TOTAL GENERAL</td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${n}">${_(h)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${p}">${_(c)}</td>`):(o+="<td>TOTAL GENERAL</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${n}">${_(h)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${p}">${_(c)}</td>`),o+="</tr>",o+="</table></body></html>";const a=new Blob([o],{type:"application/vnd.ms-excel;charset=utf-8"}),e=URL.createObjectURL(a),l=document.createElement("a");l.href=e;const b=E?"reporte_iva_consolidado":"reporte_iva_detallado";l.download=`${b}_${m}_a_${D}.xls`,document.body.appendChild(l),l.click(),document.body.removeChild(l),URL.revokeObjectURL(e)}async function ko(){const t=window._ivaReportData;if(t)try{const r=re();if(!r)return;const C=(t.reportType||"detallado")==="resumido",m=C?"portrait":"landscape",D=new r({orientation:m,unit:"pt",format:"letter"}),S=await Kt(),I=le(D,S,{title:C?"Informe Consolidado de IVA":"Informe Detallado de IVA",subtitles:[`Periodo: ${t.fromDate} a ${t.toDate}`,`IVA Generado: ${Q(t.netGen)} · IVA Descontable: ${Q(t.netDesc)}`,`Sugerencia de Liquidación: ${t.netSuggested>=0?"A Pagar":"Saldo a Favor"} ${Q(Math.abs(t.netSuggested))}`]}),v=[],i=a=>{if(a!=null&&a.person_type)return a.person_type;const e=((a==null?void 0:a.doc_number)||"").replace(/[^0-9]/g,"");return e.length>=9&&(e.startsWith("8")||e.startsWith("9"))?"JURIDICA":"NATURAL"};t.accountGroups.forEach(a=>{const e=C?10:13;v.push([{content:`${a.code} — ${a.name} (${a.type==="Generado"?"Pasivo / Generado":"Activo / Descontable"})`,colSpan:e,styles:{fontStyle:"bold",fillColor:[240,253,244],textColor:[15,23,42]}}]),C?a.aggregatedRows.forEach(N=>{var T,P,z,A,F;const y=i(N.third)==="JURIDICA"?"J":"N",U=Number(N.value||0)<0,H=Number(N.base||0)<0;v.push([((T=N.third)==null?void 0:T.name)||"Sin tercero",((P=N.third)==null?void 0:P.doc_number)||"SIN DOC",((z=N.third)==null?void 0:z.dv)||"—",y,((A=N.third)==null?void 0:A.address)||"—",a.type,((F=N.third)==null?void 0:F.city)||"—",H?{content:ct(N.base),styles:{textColor:[220,38,38]}}:Q(N.base),N.rate>0?`${N.rate}%`:"—",U?{content:ct(N.value),styles:{textColor:[220,38,38],fontStyle:"bold"}}:Q(N.value)])}):a.lines.forEach(N=>{var T,P,z,A,F;const y=i(N.third)==="JURIDICA"?"J":"N",U=Number(N.net||0)<0,H=Number(N.base||0)<0;v.push([((T=N.third)==null?void 0:T.name)||"Sin tercero",((P=N.third)==null?void 0:P.doc_number)||"SIN DOC",((z=N.third)==null?void 0:z.dv)||"—",y,((A=N.third)==null?void 0:A.address)||"—",a.type,N.tx.number,N.tx.date,N.crossDocRef||"—",((F=N.third)==null?void 0:F.city)||"—",H?{content:ct(N.base),styles:{textColor:[220,38,38]}}:Q(N.base),N.rate>0?`${N.rate}%`:"—",U?{content:ct(N.net),styles:{textColor:[220,38,38],fontStyle:"bold"}}:Q(N.net)])});const l=Number(a.totalValor||0)<0,b=Number(a.totalBase||0)<0,f=l?[220,38,38]:[17,24,39],R=b?[220,38,38]:[17,24,39];C?v.push([{content:`Total Cuenta ${a.code}:`,colSpan:7,styles:{halign:"right",fontStyle:"bold",fillColor:[250,250,250]}},{content:ct(a.totalBase),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:R}},{content:"",styles:{fillColor:[250,250,250]}},{content:ct(a.totalValor),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:f}}]):v.push([{content:`Total Cuenta ${a.code}:`,colSpan:10,styles:{halign:"right",fontStyle:"bold",fillColor:[250,250,250]}},{content:ct(a.totalBase),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:R}},{content:"",styles:{fillColor:[250,250,250]}},{content:ct(a.totalValor),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:f}}])});const g=t.accountGroups.reduce((a,e)=>a+e.totalBase,0),_=t.accountGroups.reduce((a,e)=>a+e.totalValor,0),o=Number(_||0)<0,k=Number(g||0)<0,u=o?[220,38,38]:[21,128,61],h=k?[220,38,38]:[15,23,42];C?v.push([{content:"TOTAL GENERAL:",colSpan:7,styles:{halign:"right",fontStyle:"bold",fillColor:[220,252,231]}},{content:ct(g),styles:{fontStyle:"bold",halign:"right",fillColor:[220,252,231],textColor:h}},{content:"",styles:{fillColor:[220,252,231]}},{content:ct(_),styles:{fontStyle:"bold",halign:"right",fillColor:[220,252,231],textColor:u}}]):v.push([{content:"TOTAL GENERAL:",colSpan:10,styles:{halign:"right",fontStyle:"bold",fillColor:[220,252,231]}},{content:ct(g),styles:{fontStyle:"bold",halign:"right",fillColor:[220,252,231],textColor:h}},{content:"",styles:{fillColor:[220,252,231]}},{content:ct(_),styles:{fontStyle:"bold",halign:"right",fillColor:[220,252,231],textColor:u}}]);const c=C?[["Nombre/Razón Social","Ident./Nit","DV","P.J./P.N.","Dirección","Tipo","Ciudad","Base Gravable","%","Valor"]]:[["Nombre/Razón Social","Ident./Nit","DV","P.J./P.N.","Dirección","Tipo","Documento","Fecha","NumExt","Ciudad","Base","%","Valor"]],p={};C?(p[0]={cellWidth:120},p[1]={cellWidth:65},p[2]={cellWidth:20,halign:"center"},p[3]={cellWidth:35,halign:"center"},p[4]={cellWidth:110},p[5]={cellWidth:50},p[6]={cellWidth:60},p[7]={cellWidth:60,halign:"right"},p[8]={cellWidth:30,halign:"right"},p[9]={cellWidth:60,halign:"right"}):(p[0]={cellWidth:100},p[1]={cellWidth:55},p[2]={cellWidth:18,halign:"center"},p[3]={cellWidth:25,halign:"center"},p[4]={cellWidth:80},p[5]={cellWidth:45},p[6]={cellWidth:60},p[7]={cellWidth:45,halign:"center"},p[8]={cellWidth:50},p[9]={cellWidth:55},p[10]={cellWidth:50,halign:"right"},p[11]={cellWidth:25,halign:"right"},p[12]={cellWidth:50,halign:"right"}),D.autoTable({startY:I.startY,head:c,body:v,theme:"plain",margin:{top:I.startY,left:I.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.2,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.4,lineWidth:{bottom:.25}},columnStyles:p,didDrawPage:a=>te(D,a.pageNumber)});const n=C?"reporte_iva_consolidado":"reporte_iva_detallado";D.save(`${n}_${t.fromDate}_a_${t.toDate}.pdf`)}catch(r){showToast(`Error al generar PDF: ${r.message}`,"error")}}async function Lo(){var r,d,C,m;const t=Gt();if(t){t.innerHTML='<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Reporte de Retenciones...</div>';try{const[D,S,E,I]=await Promise.all([API.getSetting("report_ret_practicadas").catch(()=>"2330"),API.getSetting("report_ret_favor").catch(()=>"1355"),API.getSetting("report_ret_omit_thirds").catch(()=>""),pb.listAll("third_parties",{sort:"name"}).catch(()=>[])]),v=D||"2330",i=S||"1355",g=todayStr(),_=g.substring(0,8)+"01";t.innerHTML=`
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
                <input id="ret-acc-prac" class="form-input text-xs w-full" value="${s(v)}" placeholder="Ej: 2330, 2365">
              </div>
              <div class="form-group">
                <label class="block font-bold text-gray-500 mb-1">Retenciones a Favor (Anticipos / Activo)</label>
                <input id="ret-acc-favor" class="form-input text-xs w-full" value="${s(i)}" placeholder="Ej: 135515, 1355">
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
            <input type="date" id="ret-date-from" class="form-input w-full text-xs" style="height: 38px;" value="${_}" />
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500 block mb-1">Fecha Hasta</label>
            <input type="date" id="ret-date-to" class="form-input w-full text-xs" style="height: 38px;" value="${g}" />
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
              <input type="hidden" id="ret-omit-thirds" value="${s(E||"")}" />
              <div id="ret-omit-thirds-results" class="absolute z-50 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-56 overflow-y-auto hidden"></div>
            </div>
            <p class="text-[10px] text-gray-400 mt-1">Los movimientos asociados a estos terceros serán excluidos del reporte. Haz clic en "Guardar Cuentas y Omisiones" si deseas conservarlos como omisión predeterminada.</p>
          </div>
        </div>
      </div>
      <div id="ret-results" class="p-5 text-sm text-center text-gray-400">Configura los filtros y haz clic en Generar.</div>`,Fa({containerId:"ret-omit-thirds-container",inputId:"ret-omit-thirds-search",hiddenId:"ret-omit-thirds",resultsId:"ret-omit-thirds-results",thirdParties:I,themeColor:"indigo"}),(r=$("#btn-save-ret-config"))==null||r.addEventListener("click",async()=>{const o=getInputVal("ret-acc-prac").trim(),k=getInputVal("ret-acc-favor").trim(),u=getInputVal("ret-omit-thirds").trim();try{await Promise.all([API.setSetting("report_ret_practicadas",o),API.setSetting("report_ret_favor",k),API.setSetting("report_ret_omit_thirds",u)]),showToast("Configuración guardada (cuentas y omisiones predeterminadas).","success")}catch(h){showToast(`Error al guardar configuración: ${h.message}`,"error")}}),(d=$("#btn-gen-ret"))==null||d.addEventListener("click",no),(C=$("#btn-exp-ret"))==null||C.addEventListener("click",Po),(m=$("#btn-pdf-ret"))==null||m.addEventListener("click",Bo)}catch(D){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(D.message)}</div>`}}}async function no(){var E,I,v,i,g;const t=getInputVal("ret-date-from"),r=getInputVal("ret-date-to"),d=getInputVal("ret-report-type")||"detallado",C=getInputVal("ret-person-filter")||"ambos",m=((E=document.getElementById("ret-omit-dian"))==null?void 0:E.checked)??!1,D=(getInputVal("ret-omit-thirds")||"").split(",").map(_=>_.trim()).filter(Boolean);if(!t||!r)return showToast("Por favor selecciona las fechas Desde y Hasta.","warning");const S=$("#ret-results");if(S){S.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Reporte de Retenciones...</div>';try{const _=getInputVal("ret-acc-prac").split(",").map(q=>q.trim()).filter(Boolean),o=getInputVal("ret-acc-favor").split(",").map(q=>q.trim()).filter(Boolean),k=[..._,...o];let u="";k.length>0&&(u=" && ("+k.map(q=>`account_id.code ~ "${q}"`).join(" || ")+")");const h=localStorage.getItem("active_branch_id")||"TODAS",c=localStorage.getItem("active_cost_center_id")||"TODOS";let p="";h&&h!=="TODAS"&&h!=="ALL"&&(p+=` && (branch_id = "${h}" || tx_id.branch_id = "${h}")`),c&&c!=="TODOS"&&c!=="ALL"&&(p+=` && cost_center_id = "${c}"`);const n=`tx_id.status="active" && tx_id.date >= "${t}" && tx_id.date <= "${r} 23:59:59"${u}${p}`,[a,e]=await Promise.all([pb.listAll("tx_lines",{filter:n,expand:"account_id,tx_id"}),pb.listAll("third_parties")]),l=Object.fromEntries(e.map(q=>[q.id,q])),b=new Set(D),f=new Set,R=[];m&&R.push("DIAN (800197268)");for(const q of D){const x=e.find(Y=>Y.id===q||String(Y.doc_number||"")===q);x?(R.push(`${x.name} (${x.doc_number}${x.dv?"-"+x.dv:""})`),x.doc_number&&f.add(String(x.doc_number).replace(/[^0-9]/g,""))):(R.push(q),f.add(q.replace(/[^0-9]/g,"")))}const N=[...new Set(a.map(q=>q.tx_id))],y=new Map;if(N.length>0){const q=[];for(let et=0;et<N.length;et+=50)q.push(N.slice(et,et+50));const Y=q.map(et=>{const tt=et.map(at=>`tx_id="${at}"`).join(" || ")+' && cross_doc_ref != ""';return pb.listAll("tx_lines",{filter:tt,fields:"tx_id,cross_doc_ref"})}),Z=(await Promise.all(Y)).flat();for(const et of Z)et.cross_doc_ref&&y.set(et.tx_id,et.cross_doc_ref)}const U=q=>{if(q!=null&&q.person_type)return q.person_type;const x=((q==null?void 0:q.doc_number)||"").replace(/[^0-9]/g,"");return x.length>=9&&(x.startsWith("8")||x.startsWith("9"))?"JURIDICA":"NATURAL"},H=[],T=[],P=(q,x)=>{var at;let Y=Number(q.ret_rate||0);const J=(at=q.expand)==null?void 0:at.account_id,Z=(J==null?void 0:J.code)||"";Y<=0&&(J&&(Z.startsWith("2365")&&Number(J.ret_rate_reterenta||0)>0?Y=Number(J.ret_rate_reterenta):Z.startsWith("2367")&&Number(J.ret_rate_reteiva||0)>0?Y=Number(J.ret_rate_reteiva):Z.startsWith("2368")&&Number(J.ret_rate_reteica||0)>0?Y=Number(J.ret_rate_reteica):Z.startsWith("1355")&&Number(J.ret_rate_reterenta||0)>0&&(Y=Number(J.ret_rate_reterenta))),Y<=0&&(Z.startsWith("2365")||Z.startsWith("1355")?Y=3.5:Z.startsWith("2367")?Y=15:Z.startsWith("2368")?Y=.414:Y=0));let et=Number(q.ret_base||0);const tt=Math.abs(x);return(et<=.01||Math.abs(et-tt)<.05)&&(et=Y>0?tt/(Y/100):tt),et=Math.round(et*100)/100,x<0?et=-Math.abs(et):x>0&&(et=Math.abs(et)),{rate:Y,base:et}};for(const q of a){const x=(I=q.expand)==null?void 0:I.tx_id;if(!x||x.status!=="active"||!x.date||x.date<t||x.date>r)continue;const Y=q.third_party_id||x.third_party_id,J=Y?l[Y]:null;if(m&&(J!=null&&J.doc_number)&&String(J.doc_number).replace(/[^0-9]/g,"")==="800197268")continue;if(b.size>0){if(Y&&b.has(Y))continue;if(J!=null&&J.doc_number){const at=String(J.doc_number).replace(/[^0-9]/g,"");if(f.has(at)||b.has(String(J.doc_number).trim()))continue}}const Z=U(J);if(C==="natural"&&Z!=="NATURAL"||C==="juridica"&&Z!=="JURIDICA")continue;const et=((i=(v=q.expand)==null?void 0:v.account_id)==null?void 0:i.code)||"",tt=q.cross_doc_ref||y.get(q.tx_id)||"";if(Ue(et,_)){const at=Number(q.credit||0)-Number(q.debit||0),{rate:it,base:xt}=P(q,at);H.push({line:q,tx:x,third:J,rate:it,base:xt,net:at,type:"Practicada",crossDocRef:tt})}else if(Ue(et,o)){const at=Number(q.debit||0)-Number(q.credit||0),{rate:it,base:xt}=P(q,at);T.push({line:q,tx:x,third:J,rate:it,base:xt,net:at,type:"A Favor",crossDocRef:tt})}}const z=H.reduce((q,x)=>q+Number(x.line.debit||0),0),A=H.reduce((q,x)=>q+Number(x.line.credit||0),0),F=H.reduce((q,x)=>q+x.base,0),G=A-z,L=T.reduce((q,x)=>q+Number(x.line.debit||0),0),w=T.reduce((q,x)=>q+Number(x.line.credit||0),0),V=T.reduce((q,x)=>q+x.base,0),M=L-w,B=G-M,O=new Map,K=q=>{var J,Z,et,tt;const x=((Z=(J=q.line.expand)==null?void 0:J.account_id)==null?void 0:Z.code)||"",Y=((tt=(et=q.line.expand)==null?void 0:et.account_id)==null?void 0:tt.name)||"";O.has(x)||O.set(x,{code:x,name:Y,type:q.type,lines:[],totalBase:0,totalValor:0}),O.get(x).lines.push(q)};H.forEach(K),T.forEach(K);const rt=[...O.keys()].sort();rt.forEach(q=>{const x=O.get(q);if(d==="resumido"){const Y=new Map;x.lines.forEach(J=>{var at;const et=`${((at=J.third)==null?void 0:at.id)||"SIN_TERCERO"}_${J.rate}`;Y.has(et)||Y.set(et,{third:J.third,rate:J.rate,base:0,value:0});const tt=Y.get(et);tt.base+=J.base,tt.value+=J.net}),x.aggregatedRows=[...Y.values()].sort((J,Z)=>{var et,tt;return(((et=J.third)==null?void 0:et.name)||"").localeCompare(((tt=Z.third)==null?void 0:tt.name)||"")}),x.totalBase=x.aggregatedRows.reduce((J,Z)=>J+Z.base,0),x.totalValor=x.aggregatedRows.reduce((J,Z)=>J+Z.value,0)}else x.lines.sort((Y,J)=>Y.tx.date.localeCompare(J.tx.date)),x.totalBase=x.lines.reduce((Y,J)=>Y+J.base,0),x.totalValor=x.lines.reduce((Y,J)=>Y+J.net,0)});let st="",ut="",X="";B>0?(st="bg-red-50 border-red-200 text-red-700",ut="fa-circle-exclamation",X=`Sugerencia de Pago (A Pagar): ${fmt(B)}`):B<0?(st="bg-green-50 border-green-200 text-green-700",ut="fa-circle-check",X=`Saldo a Favor (Anticipo): ${fmt(Math.abs(B))}`):(st="bg-gray-50 border-gray-200 text-gray-700",ut="fa-circle-info",X="Retenciones Netas Balanceadas: $0");let ot="";if(!rt.length)ot=`
        <div class="p-8 text-center text-gray-400 bg-white rounded-2xl border" style="border-color:#E5E7EB">
          <i class="fas fa-folder-open text-3xl mb-2 text-gray-300 block"></i>
          No hay movimientos de Retenciones que coincidan con los filtros seleccionados en este período.
        </div>`;else{const q=d==="resumido",x=rt.reduce((J,Z)=>{var et;return J+(((et=O.get(Z))==null?void 0:et.totalBase)||0)},0),Y=rt.reduce((J,Z)=>{var et;return J+(((et=O.get(Z))==null?void 0:et.totalValor)||0)},0);ot=`
        <div class="bg-white rounded-2xl border overflow-hidden shadow-sm animate-fade-in" style="border-color:#E5E7EB">
          <div class="bg-gray-50 px-4 py-3 border-b flex items-center justify-between" style="border-color:#E5E7EB">
            <h5 class="font-bold text-gray-700 flex items-center gap-2">
              <i class="fas fa-list text-indigo-600"></i>
              <span>Listado de Retenciones en la Fuente - ${q?"Consolidado (Resumido)":"Detallado"}</span>
            </h5>
            <span class="text-xs bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full font-medium">
              ${q?`${rt.length} cuentas agrupadas`:`${H.length+T.length} registros`}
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
                ${rt.map(J=>{const Z=O.get(J),et=`
                    <tr class="bg-indigo-50/50">
                      <td colspan="${q?9:12}" class="p-2.5 font-bold text-indigo-900 border-b border-indigo-100/80 text-xs">
                        <i class="fas fa-folder-tree text-indigo-500 mr-1.5"></i>
                        ${s(J)} — ${s(Z.name)} 
                        <span class="badge ${Z.type==="Practicada"?"badge-orange":"badge-green"} ml-2" style="font-size: 9px; padding: 1px 6px;">${s(Z.type)}</span>
                      </td>
                    </tr>`;let tt="";q?tt=Z.aggregatedRows.map(pt=>{var Wt,Jt,Qt,ht,Ct;const mt=Number(pt.value||0)<0,Rt=Number(pt.base||0)<0,At=mt?"bg-rose-50/15 hover:bg-rose-50/30":"hover:bg-gray-50/50",St=mt?"text-rose-600 font-bold bg-rose-50/70 border border-rose-200/60 rounded px-1.5 py-0.5 inline-block":"text-indigo-950 font-bold",gt=Rt?"text-rose-600 font-semibold":"text-gray-700 font-semibold";return`
                      <tr class="${At} transition-colors border-b border-gray-100">
                        <td class="p-3 font-medium text-gray-800">${s(((Wt=pt.third)==null?void 0:Wt.name)||"Sin tercero")}</td>
                        <td class="p-3 font-mono text-gray-600">${s(((Jt=pt.third)==null?void 0:Jt.doc_number)||"SIN DOC")}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${s(((Qt=pt.third)==null?void 0:Qt.dv)||"—")}</td>
                        <td class="p-3 text-center font-semibold text-gray-700">${U(pt.third)==="JURIDICA"?"J":"N"}</td>
                        <td class="p-3 text-gray-600">${s(((ht=pt.third)==null?void 0:ht.address)||"—")}</td>
                        <td class="p-3 text-gray-600">${s(((Ct=pt.third)==null?void 0:Ct.city)||"—")}</td>
                        <td class="p-3 text-right font-mono ${gt}">${fmt(pt.base)}</td>
                        <td class="p-3 text-right font-mono text-gray-600">${pt.rate>0?`${pt.rate}%`:"—"}</td>
                        <td class="p-3 text-right font-mono"><span class="${St}">${fmt(pt.value)}</span></td>
                      </tr>`}).join(""):tt=Z.lines.map(pt=>{var Qt,ht,Ct,pe,xe,ce;const mt=Number(pt.net||0)<0,Rt=Number(pt.base||0)<0,At=mt?"bg-rose-50/20 hover:bg-rose-50/40":"hover:bg-gray-50/50",St=mt?"text-rose-600 font-bold bg-rose-50/80 border border-rose-200/80 rounded px-1.5 py-0.5 inline-block":"text-indigo-950 font-bold",gt=Rt?"text-rose-600 font-semibold":"text-gray-700 font-semibold",Jt=(((Qt=pt.tx)==null?void 0:Qt.number)||"").toUpperCase().startsWith("NC")||mt?'<span class="badge bg-rose-100 text-rose-700 border border-rose-200 font-bold text-[9px] ml-1.5" title="Devolución o Nota que resta valor">NC</span>':"";return`
                      <tr class="${At} transition-colors border-b border-gray-100">
                        <td class="p-3 font-medium text-gray-800">${s(((ht=pt.third)==null?void 0:ht.name)||"Sin tercero")}</td>
                        <td class="p-3 font-mono text-gray-600">${s(((Ct=pt.third)==null?void 0:Ct.doc_number)||"SIN DOC")}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${s(((pe=pt.third)==null?void 0:pe.dv)||"—")}</td>
                        <td class="p-3 text-center font-semibold text-gray-700">${U(pt.third)==="JURIDICA"?"J":"N"}</td>
                        <td class="p-3 text-gray-600">${s(((xe=pt.third)==null?void 0:xe.address)||"—")}</td>
                        <td class="p-3 font-mono text-blue-900 font-semibold flex items-center">${s(pt.tx.number)}${Jt}</td>
                        <td class="p-3 text-center font-mono text-gray-600">${s(pt.tx.date)}</td>
                        <td class="p-3 font-mono text-gray-600">${s(pt.crossDocRef||"—")}</td>
                        <td class="p-3 text-gray-600">${s(((ce=pt.third)==null?void 0:ce.city)||"—")}</td>
                        <td class="p-3 text-right font-mono ${gt}">${fmt(pt.base)}</td>
                        <td class="p-3 text-right font-mono text-gray-600">${pt.rate>0?`${pt.rate}%`:"—"}</td>
                        <td class="p-3 text-right font-mono"><span class="${St}">${fmt(pt.net)}</span></td>
                      </tr>`}).join("");const at=Z.totalValor<0?"text-rose-600 font-bold":"text-indigo-900",it=Z.totalBase<0?"text-rose-600 font-bold":"text-gray-800",xt=`
                    <tr class="bg-gray-50/80 border-b border-gray-200 font-bold text-gray-700">
                      <td colspan="${q?6:9}" class="p-3 text-right">Subtotal Cuenta ${J}:</td>
                      <td class="p-3 text-right font-mono ${it}">${fmt(Z.totalBase)}</td>
                      <td></td>
                      <td class="p-3 text-right font-mono ${at}">${fmt(Z.totalValor)}</td>
                    </tr>`;return et+tt+xt}).join("")}
              </tbody>
              <tfoot>
                <!-- Totalizador general en la tabla -->
                <tr class="bg-indigo-100/20 border-t-2 border-indigo-200 font-extrabold text-gray-800">
                  <td colspan="${q?6:9}" class="p-3 text-right text-xs uppercase">Base Total / Neto Reportado:</td>
                  <td class="p-3 text-right font-mono text-gray-900 text-xs">${fmt(x)}</td>
                  <td></td>
                  <td class="p-3 text-right font-mono text-xs ${Y<0?"text-rose-600":"text-indigo-950"}">${fmt(Y)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>`}S.innerHTML=`
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-left">
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase">Retenciones Practicadas (A Terceros)</p>
          <p class="text-2xl font-bold mt-1 text-gray-800">${fmt(G)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Créditos: ${fmt(A)} · Débitos: ${fmt(z)}</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase">Retenciones a Favor (Anticipos)</p>
          <p class="text-2xl font-bold mt-1 text-gray-800">${fmt(M)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Débitos: ${fmt(L)} · Créditos: ${fmt(w)}</p>
        </div>
        <div class="rounded-2xl border p-4 shadow-sm flex flex-col justify-between ${st}" style="border-width:1px">
          <div>
            <p class="text-xs font-bold uppercase opacity-80">Sugerencia de Liquidación</p>
            <p class="text-2xl font-bold mt-1">${B>=0?fmt(B):fmt(Math.abs(B))}</p>
          </div>
          <div class="flex items-center justify-between gap-2 mt-2">
            <p class="text-xs font-semibold flex items-center gap-1"><i class="fas ${ut}"></i> ${X}</p>
            ${B>0&&can("canWrite")?'<button class="btn btn-secondary btn-xs py-1" id="btn-pay-retenciones"><i class="fas fa-money-bill-wave mr-1"></i>Pagar</button>':""}
          </div>
        </div>
      </div>
      ${R.length>0?`
        <div class="mb-4 px-4 py-2.5 bg-indigo-50/80 border border-indigo-200/90 rounded-xl text-xs text-indigo-900 flex items-center justify-between shadow-sm">
          <div class="flex items-center gap-2">
            <i class="fas fa-filter-circle-xmark text-indigo-600 text-sm"></i>
            <div>
              <span class="font-bold">Terceros / Entidades Omitidas:</span>
              <span class="text-indigo-800 ml-1 font-medium">${s(R.join(" · "))}</span>
            </div>
          </div>
          <span class="text-[10px] bg-indigo-200/70 text-indigo-900 px-2.5 py-0.5 rounded-full font-semibold">${R.length} omitido${R.length>1?"s":""}</span>
        </div>
      `:""}
      ${ot}
    `,window._retReportData={fromDate:t,toDate:r,reportType:d,personFilter:C,pracPrefixes:_,favorPrefixes:o,pracLines:H,favorLines:T,accountGroups:rt.map(q=>O.get(q)),netPrac:G,netFavor:M,netSuggested:B,sumPracBase:F,sumFavorBase:V,omittedNames:R};const W=$("#btn-exp-ret"),j=$("#btn-pdf-ret");W&&(W.disabled=!1),j&&(j.disabled=!1),(g=$("#btn-pay-retenciones"))==null||g.addEventListener("click",()=>window._openPayRetencionesModal())}catch(_){S.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${s(_.message)}</div>`}}}async function Po(){const t=window._retReportData;if(!t)return;const r=await Kt(),d=r.companyName||"EMPRESA",C=r.companyNit||"N/A",m=t.fromDate,D=t.toDate,E=t.reportType==="resumido",I=m.substring(0,4),v=f=>{if(!f)return"";const R=f.split("-");if(R.length<3)return f;const N=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],y=parseInt(R[1],10)-1;return`${N[y]||R[1]}-${R[2]}-${R[0]}`},i=v(m),g=v(D),_=f=>{if(f==null||isNaN(f))return"0";const R=Math.round(f*100)/100;return String(R).replace(".",",")};let o='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';o+=`<head><meta charset="utf-8"/><style>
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
  </style></head><body>`,o+="<table>",o+=`<tr><td class="header-company" colspan="9">${s(d.toUpperCase())}</td></tr>`,o+=`<tr><td class="header-nit" colspan="9">NIT. ${s(C)}</td></tr>`,o+='<tr><td colspan="9"></td></tr>',o+=`<tr><td class="header-title" colspan="9">${E?"INFORME CONSOLIDADO DE RETENCION EN LA FUENTE":"INFORME DETALLADO DE RETENCION EN LA FUENTE"}</td></tr>`,o+=`<tr><td class="header-subtitle" colspan="9">POR EL AÑO GRAVABLE DE ${I}</td></tr>`,o+=`<tr><td class="header-subtitle" colspan="9">Desde ${i} Hasta ${g}</td></tr>`,t.omittedNames&&t.omittedNames.length>0&&(o+=`<tr><td class="header-subtitle" colspan="9" style="color: #4F46E5;">Terceros Omitidos: ${s(t.omittedNames.join(" · "))}</td></tr>`),o+='<tr><td colspan="9"></td></tr>';const u=E?["Nombre/Razón Social","Ident./Nit","DigVer","P. Jurídica/P. Natural","Dirección","Ciudad","Base","%","Valor"]:["Nombre/Razón Social","Ident./Nit","DigVer","P. Jurídica/P. Natural","Dirección","Documento","Fecha","NumExterno","Ciudad","Base","%","Valor"];o+="<tr>",u.forEach(f=>{o+=`<td class="th-col">${s(f)}</td>`}),o+="</tr>",t.accountGroups.forEach(f=>{var H;const R=((H=f.lines[0])==null?void 0:H.rate)>0?f.lines[0].rate:0,N=R>0?`${R.toFixed(2)} %`.replace(".",","):"";o+='<tr class="account-row">',o+=`<td>${s(f.code)} - ${s(f.name)}</td>`,o+=`<td>${s(N)}</td>`;for(let T=2;T<u.length;T++)o+="<td></td>";o+="</tr>",E?f.aggregatedRows.forEach(T=>{var L,w,V,M,B;const P=O=>{if(O!=null&&O.person_type)return O.person_type;const K=((O==null?void 0:O.doc_number)||"").replace(/[^0-9]/g,"");return K.length>=9&&(K.startsWith("8")||K.startsWith("9"))?"JURIDICA":"NATURAL"},z=Number(T.value||0)<0,A=Number(T.base||0)<0,F=z?"color: #dc2626; font-weight: bold;":"",G=A?"color: #dc2626;":"";o+='<tr class="data-row">',o+=`<td>${s(((L=T.third)==null?void 0:L.name)||"Sin tercero")}</td>`,o+=`<td style="mso-number-format:\\@">${s(((w=T.third)==null?void 0:w.doc_number)||"SIN DOC")}</td>`,o+=`<td class="text-center">${s(((V=T.third)==null?void 0:V.dv)||"—")}</td>`,o+=`<td class="text-center">${P(T.third)==="JURIDICA"?"J":"N"}</td>`,o+=`<td>${s(((M=T.third)==null?void 0:M.address)||"—")}</td>`,o+=`<td>${s(((B=T.third)==null?void 0:B.city)||"—")}</td>`,o+=`<td class="text-right" style="${G}">${_(T.base)}</td>`,o+=`<td class="text-right">${_(T.rate)}%</td>`,o+=`<td class="text-right" style="${F}">${_(T.value)}</td>`,o+="</tr>"}):f.lines.forEach(T=>{var L,w,V,M,B;const P=O=>{if(O!=null&&O.person_type)return O.person_type;const K=((O==null?void 0:O.doc_number)||"").replace(/[^0-9]/g,"");return K.length>=9&&(K.startsWith("8")||K.startsWith("9"))?"JURIDICA":"NATURAL"},z=Number(T.net||0)<0,A=Number(T.base||0)<0,F=z?"color: #dc2626; font-weight: bold;":"",G=A?"color: #dc2626;":"";o+='<tr class="data-row">',o+=`<td>${s(((L=T.third)==null?void 0:L.name)||"Sin tercero")}</td>`,o+=`<td style="mso-number-format:\\@">${s(((w=T.third)==null?void 0:w.doc_number)||"SIN DOC")}</td>`,o+=`<td class="text-center">${s(((V=T.third)==null?void 0:V.dv)||"—")}</td>`,o+=`<td class="text-center">${P(T.third)==="JURIDICA"?"J":"N"}</td>`,o+=`<td>${s(((M=T.third)==null?void 0:M.address)||"—")}</td>`,o+=`<td>${s(T.tx.number)}</td>`,o+=`<td class="text-center">${v(T.tx.date)}</td>`,o+=`<td style="mso-number-format:\\@">${s(T.crossDocRef||"—")}</td>`,o+=`<td>${s(((B=T.third)==null?void 0:B.city)||"—")}</td>`,o+=`<td class="text-right" style="${G}">${_(T.base)}</td>`,o+=`<td class="text-right">${_(T.rate)}%</td>`,o+=`<td class="text-right" style="${F}">${_(T.net)}</td>`,o+="</tr>"});const y=Number(f.totalValor||0)<0?"color: #dc2626;":"",U=Number(f.totalBase||0)<0?"color: #dc2626;":"";o+='<tr class="subtotal-row">',E?(o+="<td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${U}">${_(f.totalBase)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${y}">${_(f.totalValor)}</td>`):(o+="<td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${U}">${_(f.totalBase)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${y}">${_(f.totalValor)}</td>`),o+="</tr>"});const h=t.accountGroups.reduce((f,R)=>f+R.totalBase,0),c=t.accountGroups.reduce((f,R)=>f+R.totalValor,0),p=Number(c||0)<0?"color: #dc2626;":"",n=Number(h||0)<0?"color: #dc2626;":"";o+='<tr class="total-row">',E?(o+="<td>TOTAL GENERAL</td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${n}">${_(h)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${p}">${_(c)}</td>`):(o+="<td>TOTAL GENERAL</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>",o+=`<td class="text-right" style="${n}">${_(h)}</td>`,o+="<td></td>",o+=`<td class="text-right" style="${p}">${_(c)}</td>`),o+="</tr>",o+="</table></body></html>";const a=new Blob([o],{type:"application/vnd.ms-excel;charset=utf-8"}),e=URL.createObjectURL(a),l=document.createElement("a");l.href=e;const b=E?"reporte_retenciones_consolidado":"reporte_retenciones_detallado";l.download=`${b}_${m}_a_${D}.xls`,document.body.appendChild(l),l.click(),document.body.removeChild(l),URL.revokeObjectURL(e)}async function Bo(){const t=window._retReportData;if(t)try{const r=re();if(!r)return;const C=(t.reportType||"detallado")==="resumido",m=C?"portrait":"landscape",D=new r({orientation:m,unit:"pt",format:"letter"}),S=await Kt(),E=C?"Informe Consolidado de Retención en la Fuente":"Informe Detallado de Retención en la Fuente",I=[`Periodo: ${t.fromDate} a ${t.toDate}`,`Retenciones Practicadas: ${Q(t.netPrac)} · Retenciones a Favor: ${Q(t.netFavor)}`,`Sugerencia de Liquidación: ${t.netSuggested>=0?"A Pagar":"Saldo a Favor"} ${Q(Math.abs(t.netSuggested))}`];t.omittedNames&&t.omittedNames.length>0&&I.push(`Terceros Omitidos: ${t.omittedNames.join(" · ")}`);const v=le(D,S,{title:E,subtitles:I}),i=[],g=e=>{if(e!=null&&e.person_type)return e.person_type;const l=((e==null?void 0:e.doc_number)||"").replace(/[^0-9]/g,"");return l.length>=9&&(l.startsWith("8")||l.startsWith("9"))?"JURIDICA":"NATURAL"};t.accountGroups.forEach(e=>{const l=C?9:12;i.push([{content:`${e.code} — ${e.name} (${e.type==="Practicada"?"Pasivo / Practicada":"Activo / A Favor"})`,colSpan:l,styles:{fontStyle:"bold",fillColor:[240,244,255],textColor:[15,23,42]}}]),C?e.aggregatedRows.forEach(y=>{var P,z,A,F,G;const U=g(y.third)==="JURIDICA"?"J":"N",H=Number(y.value||0)<0,T=Number(y.base||0)<0;i.push([((P=y.third)==null?void 0:P.name)||"Sin tercero",((z=y.third)==null?void 0:z.doc_number)||"SIN DOC",((A=y.third)==null?void 0:A.dv)||"—",U,((F=y.third)==null?void 0:F.address)||"—",((G=y.third)==null?void 0:G.city)||"—",T?{content:ct(y.base),styles:{textColor:[220,38,38]}}:Q(y.base),y.rate>0?`${y.rate}%`:"—",H?{content:ct(y.value),styles:{textColor:[220,38,38],fontStyle:"bold"}}:Q(y.value)])}):e.lines.forEach(y=>{var P,z,A,F,G;const U=g(y.third)==="JURIDICA"?"J":"N",H=Number(y.net||0)<0,T=Number(y.base||0)<0;i.push([((P=y.third)==null?void 0:P.name)||"Sin tercero",((z=y.third)==null?void 0:z.doc_number)||"SIN DOC",((A=y.third)==null?void 0:A.dv)||"—",U,((F=y.third)==null?void 0:F.address)||"—",y.tx.number,y.tx.date,y.crossDocRef||"—",((G=y.third)==null?void 0:G.city)||"—",T?{content:ct(y.base),styles:{textColor:[220,38,38]}}:Q(y.base),y.rate>0?`${y.rate}%`:"—",H?{content:ct(y.net),styles:{textColor:[220,38,38],fontStyle:"bold"}}:Q(y.net)])});const b=Number(e.totalValor||0)<0,f=Number(e.totalBase||0)<0,R=b?[220,38,38]:[17,24,39],N=f?[220,38,38]:[17,24,39];C?i.push([{content:`Total Cuenta ${e.code}:`,colSpan:6,styles:{halign:"right",fontStyle:"bold",fillColor:[250,250,250]}},{content:ct(e.totalBase),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:N}},{content:"",styles:{fillColor:[250,250,250]}},{content:ct(e.totalValor),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:R}}]):i.push([{content:`Total Cuenta ${e.code}:`,colSpan:9,styles:{halign:"right",fontStyle:"bold",fillColor:[250,250,250]}},{content:ct(e.totalBase),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:N}},{content:"",styles:{fillColor:[250,250,250]}},{content:ct(e.totalValor),styles:{fontStyle:"bold",halign:"right",fillColor:[250,250,250],textColor:R}}])});const _=t.accountGroups.reduce((e,l)=>e+l.totalBase,0),o=t.accountGroups.reduce((e,l)=>e+l.totalValor,0),k=Number(o||0)<0,u=Number(_||0)<0,h=k?[220,38,38]:[49,46,129],c=u?[220,38,38]:[15,23,42];C?i.push([{content:"TOTAL GENERAL:",colSpan:6,styles:{halign:"right",fontStyle:"bold",fillColor:[238,242,255]}},{content:ct(_),styles:{fontStyle:"bold",halign:"right",fillColor:[238,242,255],textColor:c}},{content:"",styles:{fillColor:[238,242,255]}},{content:ct(o),styles:{fontStyle:"bold",halign:"right",fillColor:[238,242,255],textColor:h}}]):i.push([{content:"TOTAL GENERAL:",colSpan:9,styles:{halign:"right",fontStyle:"bold",fillColor:[238,242,255]}},{content:ct(_),styles:{fontStyle:"bold",halign:"right",fillColor:[238,242,255],textColor:c}},{content:"",styles:{fillColor:[238,242,255]}},{content:ct(o),styles:{fontStyle:"bold",halign:"right",fillColor:[238,242,255],textColor:h}}]);const p=C?[["Nombre/Razón Social","Ident./Nit","DV","P.J./P.N.","Dirección","Ciudad","Base Gravable","%","Valor"]]:[["Nombre/Razón Social","Ident./Nit","DV","P.J./P.N.","Dirección","Documento","Fecha","NumExt","Ciudad","Base","%","Valor"]],n={};C?(n[0]={cellWidth:150},n[1]={cellWidth:70},n[2]={cellWidth:25,halign:"center"},n[3]={cellWidth:35,halign:"center"},n[4]={cellWidth:130},n[5]={cellWidth:70},n[6]={cellWidth:65,halign:"right"},n[7]={cellWidth:35,halign:"right"},n[8]={cellWidth:65,halign:"right"}):(n[0]={cellWidth:110},n[1]={cellWidth:55},n[2]={cellWidth:20,halign:"center"},n[3]={cellWidth:25,halign:"center"},n[4]={cellWidth:90},n[5]={cellWidth:65},n[6]={cellWidth:50,halign:"center"},n[7]={cellWidth:55},n[8]={cellWidth:60},n[9]={cellWidth:55,halign:"right"},n[10]={cellWidth:25,halign:"right"},n[11]={cellWidth:55,halign:"right"}),D.autoTable({startY:v.startY,head:p,body:i,theme:"plain",margin:{top:v.startY,left:v.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.2,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.4,lineWidth:{bottom:.25}},columnStyles:n,didDrawPage:e=>te(D,e.pageNumber)});const a=C?"reporte_retenciones_consolidado":"reporte_retenciones_detallado";D.save(`${a}_${t.fromDate}_a_${t.toDate}.pdf`)}catch(r){showToast(`Error al generar PDF: ${r.message}`,"error")}}async function Mo(){var S,E,I;const t=Gt();if(!t)return;const r=await pb.listAll("pos_registers").catch(()=>[]),d=todayStr(),C=d.slice(0,8)+"01";t.innerHTML=`
    <div class="space-y-4 text-xs">
      <!-- Filtros -->
      <div class="bg-gray-50 rounded-2xl border p-4 flex flex-wrap gap-4 items-end" style="border-color:#E2E8F0">
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Desde</label>
          <input type="date" id="rse-from" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${C}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Hasta</label>
          <input type="date" id="rse-to" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${d}">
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
            ${r.map(v=>`<option value="${v.id}">${window.esc(v.name)}</option>`).join("")}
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
  `;let m=[];const D=async()=>{const v=document.getElementById("rse-from").value,i=document.getElementById("rse-to").value,g=document.getElementById("rse-type").value,_=document.getElementById("rse-register").value;if(!v||!i){showToast("Selecciona un rango de fechas válido.","warning");return}const o=document.getElementById("rse-results-table");o.innerHTML='<div class="py-12 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando datos...</div>';try{const[k,u]=await Promise.all([pb.listAll("invoices",{filter:`date >= "${v}" && date <= "${i} 23:59:59"`,expand:"customer_id,warehouse_id,pos_shift_id,pos_shift_id.pos_register_id",sort:"-date"}),pb.listAll("sales_orders",{filter:`date >= "${v}" && date <= "${i} 23:59:59"`,expand:"customer_id,warehouse_id",sort:"-date"})]),h=[];let c=0,p=0,n=0;k.forEach(e=>{var y,U,H,T,P,z,A,F,G,L,w,V,M,B;const l=e.payable_total??e.total??0,b=!!e.pos_shift_id,f=((U=(y=e.expand)==null?void 0:y.pos_shift_id)==null?void 0:U.pos_register_id)||"",R=((z=(P=(T=(H=e.expand)==null?void 0:H.pos_shift_id)==null?void 0:T.expand)==null?void 0:P.pos_register_id)==null?void 0:z.name)||"—",N=O=>{if(!O)return"—";const K=String(O).toUpperCase();return K==="EFECTIVO"?"Efectivo":K==="TRANSFERENCIA"?"Transferencia":K==="CREDITO"?"Crédito":K==="MIXTO"?"Mixto":O};b?c+=l:p+=l,h.push({id:e.id,date:e.date.slice(0,10),time:e.created?new Date(e.created).toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit",hour12:!1}):"—",typeCode:b?"POS":"STAND",typeName:b?"Tiquete POS":"Factura Estándar",number:e.number,paymentMethod:N(e.payment_method||""),customerName:((F=(A=e.expand)==null?void 0:A.customer_id)==null?void 0:F.name)||"Consumidor Final",customerDoc:((L=(G=e.expand)==null?void 0:G.customer_id)==null?void 0:L.doc_number)||((V=(w=e.expand)==null?void 0:w.customer_id)==null?void 0:V.nit)||"—",warehouseName:((B=(M=e.expand)==null?void 0:M.warehouse_id)==null?void 0:B.name)||"—",registerId:f,registerName:R,subtotal:e.subtotal||0,iva:e.iva_total||0,total:l,status:e.status==="posted"?"Contabilizado":e.status==="draft"?"Borrador":"Anulado"})}),u.forEach(e=>{var b,f,R,N,y,U,H,T;const l=e.total??0;n+=l,h.push({id:e.id,date:e.date.slice(0,10),time:e.created?new Date(e.created).toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit",hour12:!1}):"—",typeCode:"PED",typeName:"Pedido de Venta",number:e.number,paymentMethod:"—",customerName:((f=(b=e.expand)==null?void 0:b.customer_id)==null?void 0:f.name)||"Cliente",customerDoc:((N=(R=e.expand)==null?void 0:R.customer_id)==null?void 0:N.doc_number)||((U=(y=e.expand)==null?void 0:y.customer_id)==null?void 0:U.nit)||"—",warehouseName:((T=(H=e.expand)==null?void 0:H.warehouse_id)==null?void 0:T.name)||"—",registerId:"",registerName:"—",subtotal:e.subtotal||l,iva:e.iva_total||0,total:l,status:e.status==="paid"?"Facturado":e.status==="pending"?"Pendiente":e.status==="cancelled"?"Cancelado":e.status})});let a=h;if(g!=="ALL"&&(a=h.filter(e=>e.typeCode===g)),_!=="ALL"&&(a=a.filter(e=>e.registerId===_)),m=a,document.getElementById("rse-kpis").style.display="grid",document.getElementById("rse-kpi-pos").textContent=fmt(c),document.getElementById("rse-kpi-stand").textContent=fmt(p),document.getElementById("rse-kpi-ped").textContent=fmt(n),document.getElementById("rse-kpi-total").textContent=fmt(c+p+n),document.getElementById("btn-rse-excel").disabled=a.length===0,document.getElementById("btn-rse-pdf").disabled=a.length===0,a.length===0){o.innerHTML='<div class="py-12 text-center text-gray-500 font-bold">No se encontraron ventas para este rango de fechas.</div>';return}o.innerHTML=`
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
            ${a.map(e=>`
              <tr class="border-b hover:bg-gray-50" style="border-color:#F0F0F0">
                <td class="py-2.5 px-3 font-semibold text-gray-700">${e.date}</td>
                <td class="py-2.5 px-3 text-gray-500">${e.time}</td>
                <td class="py-2.5 px-3 text-gray-600 font-medium">${s(e.registerName)}</td>
                <td class="py-2.5 px-3">
                  <span class="badge ${e.typeCode==="POS"?"badge-blue":e.typeCode==="STAND"?"badge-orange":"badge-green"}">
                    ${e.typeName}
                  </span>
                </td>
                <td class="py-2.5 px-3 text-gray-600 font-medium">${s(e.paymentMethod)}</td>
                <td class="py-2.5 px-3 font-bold">${s(e.number)}</td>
                <td class="py-2.5 px-3">${s(e.customerName)} <span class="text-[10px] text-gray-400">(${s(e.customerDoc)})</span></td>
                <td class="py-2.5 px-3 text-gray-600">${s(e.warehouseName)}</td>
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
      `}catch(k){showToast("Error cargando reporte: "+k.message,"error"),o.innerHTML=`<div class="py-12 text-center text-red-500 font-bold">Error: ${s(k.message)}</div>`}};(S=document.getElementById("btn-rse-load"))==null||S.addEventListener("click",D),(E=document.getElementById("btn-rse-excel"))==null||E.addEventListener("click",()=>{if(!m.length)return;const v=[{label:"Fecha",key:"date"},{label:"Hora",key:"time"},{label:"Caja",key:"registerName"},{label:"Tipo de Emisión",key:"typeName"},{label:"Forma de Pago",key:"paymentMethod"},{label:"Número",key:"number"},{label:"Cliente",key:"customerName"},{label:"Documento Cliente",key:"customerDoc"},{label:"Bodega",key:"warehouseName"},{label:"Subtotal",key:"subtotal"},{label:"IVA",key:"iva"},{label:"Total",key:"total"},{label:"Estado",key:"status"}];exportToExcel(m,v,"Reporte_Ventas_Emisiones")}),(I=document.getElementById("btn-rse-pdf"))==null||I.addEventListener("click",async()=>{if(!m.length)return;const v=re();if(v)try{const i=new v({orientation:"portrait",unit:"pt",format:"letter"}),g=await Kt(),_=document.getElementById("rse-from").value,o=document.getElementById("rse-to").value,k=le(i,g,{title:"Reporte de Ventas por Tipo de Emisión",subtitles:[`Desde: ${_} — Hasta: ${o}`]}),u=m.map(h=>[h.date,h.time,h.registerName,h.typeName,h.paymentMethod,h.number,`${h.customerName} (${h.customerDoc})`,h.warehouseName,Q(h.subtotal),Q(h.iva),Q(h.total),h.status]);i.autoTable({startY:k.startY,head:[["Fecha","Hora","Caja","Tipo","Forma Pago","Número","Cliente","Bodega","Subtotal","IVA","Total","Estado"]],body:u,theme:"plain",margin:{top:k.startY,left:k.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.5,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:45},1:{cellWidth:35},2:{cellWidth:45},3:{cellWidth:45},4:{cellWidth:45},5:{cellWidth:45},6:{cellWidth:90},7:{cellWidth:45},8:{cellWidth:45,halign:"right"},9:{cellWidth:35,halign:"right"},10:{cellWidth:50,halign:"right"},11:{cellWidth:40,halign:"center"}},didDrawPage:h=>te(i,h.pageNumber)}),i.save(`reporte_ventas_emisiones_${_}_a_${o}.pdf`)}catch(i){showToast("Error generando PDF: "+i.message,"error")}})}async function Ro(){var S,E,I;const t=Gt();if(!t)return;const r=await pb.listAll("pos_registers").catch(()=>[]),d=todayStr(),C=d.slice(0,8)+"01";t.innerHTML=`
    <div class="space-y-4 text-xs">
      <!-- Filtros -->
      <div class="bg-gray-50 rounded-2xl border p-4 flex flex-wrap gap-4 items-end" style="border-color:#E2E8F0">
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Desde</label>
          <input type="date" id="rsp-from" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${C}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Hasta</label>
          <input type="date" id="rsp-to" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${d}">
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
            ${r.map(v=>`<option value="${v.id}">${window.esc(v.name)}</option>`).join("")}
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
  `;let m=[];const D=async()=>{const v=document.getElementById("rsp-from").value,i=document.getElementById("rsp-to").value,g=document.getElementById("rsp-type").value,_=document.getElementById("rsp-register").value;if(!v||!i){showToast("Selecciona un rango de fechas válido.","warning");return}const o=document.getElementById("rsp-results-table");o.innerHTML='<div class="py-12 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando datos...</div>';try{const k=g==="ALL"||g==="POS"||g==="STAND",u=(g==="ALL"||g==="PED")&&_==="ALL",[h,c]=await Promise.all([k?pb.listAll("invoices",{filter:`date >= "${v}" && date <= "${i} 23:59:59"`,expand:"customer_id,warehouse_id,pos_shift_id,pos_shift_id.pos_register_id",sort:"-date"}):Promise.resolve([]),u?pb.listAll("sales_orders",{filter:`date >= "${v}" && date <= "${i} 23:59:59"`,expand:"customer_id,warehouse_id",sort:"-date"}):Promise.resolve([])]),p=[];h.forEach(P=>{var F,G;const z=!!P.pos_shift_id,A=((G=(F=P.expand)==null?void 0:F.pos_shift_id)==null?void 0:G.pos_register_id)||"";p.push({id:P.id,typeCode:z?"POS":"STAND",registerId:A})}),c.forEach(P=>{p.push({id:P.id,typeCode:"PED",registerId:""})});let n=p;g!=="ALL"&&(n=p.filter(P=>P.typeCode===g)),_!=="ALL"&&(n=n.filter(P=>P.registerId===_));const a=n.filter(P=>P.typeCode==="POS"||P.typeCode==="STAND").map(P=>P.id),e=n.filter(P=>P.typeCode==="PED").map(P=>P.id);if(a.length===0&&e.length===0){document.getElementById("rsp-kpis").style.display="none",document.getElementById("btn-rsp-excel").disabled=!0,document.getElementById("btn-rsp-pdf").disabled=!0,o.innerHTML='<div class="py-12 text-center text-gray-500 font-bold">No se encontraron ventas para este rango de fechas.</div>',m=[];return}const l=[];if(a.length>0)for(let P=0;P<a.length;P+=30){const A=a.slice(P,P+30).map(G=>`invoice_id="${G}"`).join(" || "),F=await pb.listAll("invoice_lines",{filter:`(${A})`,expand:"product_id"});l.push(...F)}const b=[];if(e.length>0)for(let P=0;P<e.length;P+=30){const A=e.slice(P,P+30).map(G=>`sales_order_id="${G}"`).join(" || "),F=await pb.listAll("sales_order_lines",{filter:`(${A})`,expand:"product_id"});b.push(...F)}const f=new Map;let R=0,N=0,y=0,U=0;const H=P=>{var st;const z=(st=P.expand)==null?void 0:st.product_id,A=P.product_id||"SIN_PRODUCTO",F=(z==null?void 0:z.code)||"—",G=(z==null?void 0:z.name)||P.description||"Línea de Venta",L=(z==null?void 0:z.unit)||"UND",w=(z==null?void 0:z.categoria)||"General",V=Number(P.qty||0),M=Number(P.subtotal||0),B=Number(P.iva_amount||0),O=Number(P.total||0),K=A!=="SIN_PRODUCTO"?A:`SP_${G}`;f.has(K)||f.set(K,{productId:A,productCode:F,productName:G,productUnit:L,productCategory:w,qty:0,subtotal:0,iva:0,total:0});const rt=f.get(K);rt.qty+=V,rt.subtotal+=M,rt.iva+=B,rt.total+=O,R+=V,N+=M,y+=B,U+=O};l.forEach(H),b.forEach(H);const T=Array.from(f.values());if(T.sort((P,z)=>z.total-P.total),m=T,document.getElementById("rsp-kpis").style.display="grid",document.getElementById("rsp-kpi-units").textContent=fmtN(R),document.getElementById("rsp-kpi-subtotal").textContent=fmt(N),document.getElementById("rsp-kpi-iva").textContent=fmt(y),document.getElementById("rsp-kpi-total").textContent=fmt(U),document.getElementById("btn-rsp-excel").disabled=T.length===0,document.getElementById("btn-rsp-pdf").disabled=T.length===0,T.length===0){o.innerHTML='<div class="py-12 text-center text-gray-500 font-bold">No se encontraron productos vendidos para este rango de fechas.</div>';return}o.innerHTML=`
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
            ${T.map(P=>{const z=P.qty>0?P.subtotal/P.qty:0;return`
                <tr class="border-b hover:bg-gray-50" style="border-color:#F0F0F0">
                  <td class="py-2.5 px-3 font-mono text-gray-700">${s(P.productCode)}</td>
                  <td class="py-2.5 px-3 font-semibold text-gray-800">${s(P.productName)}</td>
                  <td class="py-2.5 px-3 text-gray-600">${s(P.productCategory)}</td>
                  <td class="py-2.5 px-3 text-center text-gray-500">${s(P.productUnit)}</td>
                  <td class="py-2.5 px-3 text-right font-semibold text-gray-900 font-mono">${fmtN(P.qty)}</td>
                  <td class="py-2.5 px-3 text-right text-gray-600 font-mono">${fmt(z)}</td>
                  <td class="py-2.5 px-3 text-right font-medium font-mono text-gray-700">${fmt(P.subtotal)}</td>
                  <td class="py-2.5 px-3 text-right text-gray-500 font-mono">${fmt(P.iva)}</td>
                  <td class="py-2.5 px-3 text-right font-bold text-blue-800 font-mono">${fmt(P.total)}</td>
                </tr>
              `}).join("")}
          </tbody>
          <tfoot>
            <tr style="background:#F9FAFB" class="font-bold">
              <td colspan="4" class="py-2.5 px-3 text-left">Total General</td>
              <td class="py-2.5 px-3 text-right font-mono">${fmtN(R)}</td>
              <td class="py-2.5 px-3 text-right">—</td>
              <td class="py-2.5 px-3 text-right font-mono">${fmt(N)}</td>
              <td class="py-2.5 px-3 text-right font-mono">${fmt(y)}</td>
              <td class="py-2.5 px-3 text-right font-mono text-blue-900">${fmt(U)}</td>
            </tr>
          </tfoot>
        </table>
      `}catch(k){showToast("Error cargando reporte: "+k.message,"error"),o.innerHTML=`<div class="py-12 text-center text-red-500 font-bold">Error: ${s(k.message)}</div>`}};(S=document.getElementById("btn-rsp-load"))==null||S.addEventListener("click",D),(E=document.getElementById("btn-rsp-excel"))==null||E.addEventListener("click",()=>{if(!m.length)return;const v=[{label:"Código/SKU",key:"productCode"},{label:"Producto",key:"productName"},{label:"Unidad",key:"productUnit"},{label:"Categoría",key:"productCategory"},{label:"Cantidad Vendida",key:"qty"},{label:"Precio Promedio",key:"avgPrice"},{label:"Subtotal",key:"subtotal"},{label:"IVA",key:"iva"},{label:"Total",key:"total"}],i=m.map(g=>({...g,avgPrice:g.qty>0?g.subtotal/g.qty:0}));exportToExcel(i,v,"Reporte_Ventas_Productos_Acumulado")}),(I=document.getElementById("btn-rsp-pdf"))==null||I.addEventListener("click",async()=>{if(!m.length)return;const v=re();if(v)try{const i=new v({orientation:"portrait",unit:"pt",format:"letter"}),g=await Kt(),_=document.getElementById("rsp-from").value,o=document.getElementById("rsp-to").value,k=le(i,g,{title:"Reporte de Ventas por Producto (Acumulado)",subtitles:[`Desde: ${_} — Hasta: ${o}`]}),u=m.map(a=>{const e=a.qty>0?a.subtotal/a.qty:0;return[a.productCode,a.productName,a.productCategory,a.productUnit,fmtN(a.qty),Q(e),Q(a.subtotal),Q(a.iva),Q(a.total)]}),h=m.reduce((a,e)=>a+e.qty,0),c=m.reduce((a,e)=>a+e.subtotal,0),p=m.reduce((a,e)=>a+e.iva,0),n=m.reduce((a,e)=>a+e.total,0);u.push(["TOTAL GENERAL","","","",fmtN(h),"",Q(c),Q(p),Q(n)]),i.autoTable({startY:k.startY,head:[["Código/SKU","Producto","Categoría","Unidad","Cant.","Precio Prom.","Subtotal","IVA","Total"]],body:u,theme:"plain",margin:{top:k.startY,left:k.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.5,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:55},1:{cellWidth:155},2:{cellWidth:70},3:{cellWidth:35,halign:"center"},4:{cellWidth:40,halign:"right"},5:{cellWidth:50,halign:"right"},6:{cellWidth:55,halign:"right"},7:{cellWidth:45,halign:"right"},8:{cellWidth:60,halign:"right"}},didParseCell:a=>{if(a.section!=="body")return;a.row.index===u.length-1&&(a.cell.styles.fontStyle="bold",a.cell.styles.fillColor=[236,236,236],a.cell.styles.textColor=[13,33,55],a.cell.styles.lineWidth={top:.2},a.cell.styles.lineColor=[13,33,55])},didDrawPage:a=>te(i,a.pageNumber)}),i.save(`reporte_ventas_productos_${_}_a_${o}.pdf`)}catch(i){showToast("Error generando PDF: "+i.message,"error")}})}async function Oo(){var E,I,v;const t=Gt();if(!t)return;const r=await pb.listAll("pos_registers").catch(()=>[]),d=todayStr(),C=d.slice(0,8)+"01";t.innerHTML=`
    <div class="space-y-4 text-xs">
      <!-- Filtros -->
      <div class="bg-gray-50 rounded-2xl border p-4 flex flex-wrap gap-4 items-end" style="border-color:#E2E8F0">
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Desde</label>
          <input type="date" id="rsh-from" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${C}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-xs">Fecha Hasta</label>
          <input type="date" id="rsh-to" class="form-input text-xs" style="max-width:140px;background:#fff;color:#0D2137" value="${d}">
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
            ${r.map(i=>`<option value="${i.id}">${window.esc(i.name)}</option>`).join("")}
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
  `;let m=null;const D=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"],S=async()=>{const i=document.getElementById("rsh-from").value,g=document.getElementById("rsh-to").value,_=document.getElementById("rsh-type").value,o=document.getElementById("rsh-register").value,k=document.getElementById("rsh-metric").value;if(!i||!g){showToast("Selecciona un rango de fechas válido.","warning");return}const u=document.getElementById("rsh-results-table");u.innerHTML='<div class="py-12 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Analizando horarios de calor...</div>';try{const h=_==="ALL"||_==="POS"||_==="STAND",c=(_==="ALL"||_==="PED")&&o==="ALL",[p,n]=await Promise.all([h?pb.listAll("invoices",{filter:`date >= "${i}" && date <= "${g} 23:59:59"`,expand:"pos_shift_id"}):Promise.resolve([]),c?pb.listAll("sales_orders",{filter:`date >= "${i}" && date <= "${g} 23:59:59"`}):Promise.resolve([])]),a=[];p.forEach(A=>{var L,w;const F=!!A.pos_shift_id,G=((w=(L=A.expand)==null?void 0:L.pos_shift_id)==null?void 0:w.pos_register_id)||"";a.push({typeCode:F?"POS":"STAND",registerId:G,created:A.created,total:A.payable_total??A.total??0})}),n.forEach(A=>{a.push({typeCode:"PED",registerId:"",created:A.created,total:A.total??0})});let e=a;if(_!=="ALL"&&(e=a.filter(A=>A.typeCode===_)),o!=="ALL"&&(e=e.filter(A=>A.registerId===o)),e.length===0){document.getElementById("rsh-kpis").style.display="none",document.getElementById("btn-rsh-excel").disabled=!0,document.getElementById("btn-rsh-pdf").disabled=!0,u.innerHTML='<div class="py-12 text-center text-gray-500 font-bold">No se encontraron ventas para este rango de fechas.</div>',m=null;return}const l=Array.from({length:24},()=>Array.from({length:7},()=>({count:0,amount:0})));let b=0,f=0;e.forEach(A=>{if(!A.created)return;const F=new Date(A.created),G=(F.getDay()+6)%7,L=F.getHours();l[L][G].count+=1,l[L][G].amount+=A.total,b+=1,f+=A.total});let R=0;for(let A=0;A<24;A++)for(let F=0;F<7;F++){const G=k==="count"?l[A][F].count:l[A][F].amount;G>R&&(R=G)}const N=Array(7).fill(0);for(let A=0;A<7;A++)for(let F=0;F<24;F++)N[A]+=k==="count"?l[F][A].count:l[F][A].amount;let y=0,U=-1;N.forEach((A,F)=>{A>U&&(U=A,y=F)});const H=Array(24).fill(0);for(let A=0;A<24;A++)for(let F=0;F<7;F++)H[A]+=k==="count"?l[A][F].count:l[A][F].amount;let T=0,P=-1;H.forEach((A,F)=>{A>P&&(P=A,T=F)}),document.getElementById("rsh-kpis").style.display="grid",document.getElementById("rsh-kpi-total-count").textContent=fmtN(b),document.getElementById("rsh-kpi-total-amount").textContent=fmt(f),document.getElementById("rsh-kpi-peak-day").textContent=D[y],document.getElementById("rsh-kpi-peak-hour").textContent=`${String(T).padStart(2,"0")}:00`,m={matrix:l,maxVal:R,metricVal:k},document.getElementById("btn-rsh-excel").disabled=!1,document.getElementById("btn-rsh-pdf").disabled=!1;let z=`
        <table class="data-table border-collapse w-full text-center text-xs font-mono" style="table-layout:fixed">
          <thead>
            <tr style="background:#F8FAFC">
              <th class="py-2 px-1 border font-bold" style="width:70px;color:#0D2137">Hora</th>
              ${D.map(A=>`<th class="py-2 px-1 border font-bold text-gray-700">${A}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
      `;for(let A=0;A<24;A++){z+=`
          <tr class="border-b" style="border-color:#F0F0F0">
            <td class="py-1.5 px-1 border font-bold bg-slate-50 text-slate-600 text-center" style="width:70px">${String(A).padStart(2,"0")}:00</td>
        `;for(let F=0;F<7;F++){const G=l[A][F].count,L=l[A][F].amount,w=k==="count"?G:L;let V="",M="—";if(w>0){const B=R>0?w/R:0,K=`hsla(215, 80%, 40%, ${(.05+.95*B).toFixed(2)})`,rt=B>.45?"#ffffff":"#0D2137";V=`style="background:${K};color:${rt};font-weight:${B>.45?"bold":"normal"}"`,M=k==="count"?fmtN(G):fmt(L)}z+=`<td class="py-1.5 px-1 border text-center transition-colors duration-150" ${V}>${M}</td>`}z+="</tr>"}z+=`
          </tbody>
        </table>
      `,u.innerHTML=z}catch(h){showToast("Error cargando heatmap: "+h.message,"error"),u.innerHTML=`<div class="py-12 text-center text-red-500 font-bold">Error: ${s(h.message)}</div>`}};(E=document.getElementById("btn-rsh-load"))==null||E.addEventListener("click",S),(I=document.getElementById("btn-rsh-excel"))==null||I.addEventListener("click",()=>{if(!m)return;const{matrix:i,metricVal:g}=m,_=[];for(let k=0;k<24;k++){const u={hora:`${String(k).padStart(2,"0")}:00`};for(let h=0;h<7;h++){const c=g==="count"?i[k][h].count:i[k][h].amount;u[D[h].toLowerCase()]=c}_.push(u)}const o=[{label:"Hora",key:"hora"},{label:"Lunes",key:"lunes"},{label:"Martes",key:"martes"},{label:"Miércoles",key:"miércoles"},{label:"Jueves",key:"jueves"},{label:"Viernes",key:"viernes"},{label:"Sábado",key:"sábado"},{label:"Domingo",key:"domingo"}];exportToExcel(_,o,`Reporte_Horarios_Calor_Ventas_${g}`)}),(v=document.getElementById("btn-rsh-pdf"))==null||v.addEventListener("click",async()=>{if(!m)return;const i=re();if(i)try{const g=new i({orientation:"portrait",unit:"pt",format:"letter"}),_=await Kt(),o=document.getElementById("rsh-from").value,k=document.getElementById("rsh-to").value,{matrix:u,maxVal:h,metricVal:c}=m,p=le(g,_,{title:"Reporte de Horarios de Calor de Ventas",subtitles:[`Desde: ${o} — Hasta: ${k}`,`Métrica: ${c==="count"?"Cantidad de Ventas":"Valor Total de Ventas"}`]}),n=[],a=[];for(let e=0;e<24;e++){const l=[`${String(e).padStart(2,"0")}:00`],b=[];for(let f=0;f<7;f++){const R=c==="count"?u[e][f].count:u[e][f].amount;b.push(R),l.push(R>0?c==="count"?fmtN(R):Q(R):"—")}n.push(l),a.push(b)}g.autoTable({startY:p.startY,head:[["Hora","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"]],body:n,theme:"grid",margin:{top:p.startY,left:p.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.8,textColor:[55,55,55],cellPadding:2.2,lineWidth:.25,lineColor:[220,220,220],overflow:"linebreak",halign:"center"},headStyles:{fillColor:[240,240,240],textColor:[13,33,55],fontStyle:"bold",fontSize:7,lineWidth:.25,lineColor:[200,200,200]},columnStyles:{0:{cellWidth:50,fontStyle:"bold",fillColor:[250,250,250]}},didParseCell:e=>{if(e.section!=="body"||e.column.index===0)return;const l=a[e.row.index][e.column.index-1];if(l>0){const b=h>0?l/h:0,f=.05+.95*b,R=Math.round(255-225*f),N=Math.round(255-197*f),y=Math.round(255-117*f);e.cell.styles.fillColor=[R,N,y],b>.45?(e.cell.styles.textColor=[255,255,255],e.cell.styles.fontStyle="bold"):e.cell.styles.textColor=[13,33,55]}},didDrawPage:e=>te(g,e.pageNumber)}),g.save(`reporte_calor_ventas_${o}_a_${k}.pdf`)}catch(g){showToast("Error generando PDF: "+g.message,"error")}})}async function Vo(){var r,d,C;const t=Gt();if(t){t.innerHTML='<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Reporte de Flujo de Caja...</div>';try{const m=todayStr(),D=m.substring(0,8)+"01",S=await ft(["trial_show_signatures_default","show_signatures_default"],"0"),E=String(S).trim()==="1"||String(S).toLowerCase()==="true";t.innerHTML=`
      <div class="p-5 border-b space-y-4" style="border-color:#F3F4F6">
        <h4 class="font-bold text-lg text-gray-800" style="color:#0D2137"><i class="fas fa-money-bill-transfer mr-2 text-emerald-600"></i>Reporte de Flujo de Caja (Método Directo)</h4>
        <p class="text-xs text-gray-500">Analiza las entradas y salidas reales de dinero mediante las cuentas del Disponible (Grupo 11).</p>
        
        <!-- Filtros de lapso de fechas -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label class="text-xs font-semibold text-gray-500">Fecha Desde</label>
            <input type="date" id="cf-date-from" class="form-input mt-1 w-full text-xs" value="${D}" />
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500">Fecha Hasta</label>
            <input type="date" id="cf-date-to" class="form-input mt-1 w-full text-xs" value="${m}" />
          </div>
          <div class="flex items-end">
            <label class="inline-flex items-center gap-2 text-xs" style="color:#374151; padding-bottom: 8px;">
              <input id="cf-show-signatures" type="checkbox" ${E?"checked":""}>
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
      <div id="cf-results" class="p-5 text-sm text-center text-gray-400">Configura las fechas y haz clic en Generar.</div>`,(r=$("#btn-gen-cf"))==null||r.addEventListener("click",jo),(d=$("#btn-exp-cf"))==null||d.addEventListener("click",Wo),(C=$("#btn-pdf-cf"))==null||C.addEventListener("click",Ho)}catch(m){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(m.message)}</div>`}}}async function jo(){const t=getInputVal("cf-date-from"),r=getInputVal("cf-date-to");if(!t||!r)return showToast("Por favor selecciona las fechas Desde y Hasta.","warning");const d=$("#cf-results");if(d){d.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando Flujo de Caja...</div>';try{const C=await pb.send(`/api/gravy/report-cash-flow?fromDate=${t}&toDate=${r}${$e()}`,{method:"GET"}),{initialBalance:m,flowItems:D}=C,S=D.filter(e=>e.type==="Ingreso").reduce((e,l)=>e+l.amount,0),E=D.filter(e=>e.type==="Egreso").reduce((e,l)=>e+l.amount,0),I=S-E,v=m+I,i={Ingresos:new Map,Egresos:new Map};D.forEach(e=>{const l=e.type==="Ingreso"?i.Ingresos:i.Egresos;l.has(e.category)||l.set(e.category,new Map);const b=l.get(e.category);b.set(e.subcategory,(b.get(e.subcategory)||0)+e.amount)});const g=(e,l,b)=>{let f="";const R=l||1;return e.forEach((N,y)=>{const U=[...N.values()].reduce((T,P)=>T+P,0),H=Pt(U,R);f+=`
          <tr class="bg-gray-50 font-bold" style="color:#0D2137">
            <td><i class="fas fa-folder-open text-blue-600 mr-2"></i></td>
            <td>Actividades de ${s(y)}</td>
            <td class="text-right">
              <span class="text-xs font-bold text-gray-700 bg-gray-200/80 px-2 py-0.5 rounded">${H.text}</span>
            </td>
            <td class="text-right font-extrabold">${fmt(U)}</td>
          </tr>
        `,N.forEach((T,P)=>{const z=Pt(T,R);f+=`
            <tr class="hover:bg-gray-50">
              <td class="pl-6 text-gray-400 text-center text-xs">•</td>
              <td class="text-gray-800 font-medium">${s(P)}</td>
              <td class="text-right">
                <div class="inline-flex items-center justify-end gap-1.5 w-full">
                  <span class="font-mono text-xs text-gray-600">${z.text}</span>
                  <div class="w-10 bg-gray-100 rounded-full h-1.5 overflow-hidden flex-shrink-0">
                    <div class="${b} h-1.5 rounded-full" style="width:${z.barWidth}%"></div>
                  </div>
                </div>
              </td>
              <td class="text-right font-semibold text-gray-900">${fmt(T)}</td>
            </tr>
          `})}),f},_=g(i.Ingresos,S,"bg-emerald-500"),o=g(i.Egresos,E,"bg-rose-500"),k=E>0?S/E:S>0?99:1,u=k>=1.2?'<span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Superavitario (≥1.2x)</span>':k>=1?'<span class="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Equilibrado (≥1.0x)</span>':'<span class="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">Déficit (&lt;1.0x)</span>';d.innerHTML=`
      <div class="grid grid-cols-1 sm:grid-cols-5 gap-4 mb-6 text-left">
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase">Saldo Inicial</p>
          <p class="text-xl font-bold mt-1 text-gray-800">${fmt(m)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Cuentas Disponible (11)</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase text-emerald-600">Total Ingresos</p>
          <p class="text-xl font-bold mt-1 text-emerald-700">+ ${fmt(S)}</p>
          <p class="text-[10px] text-gray-500 mt-1">100% Entradas de efectivo</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <p class="text-xs font-bold text-gray-400 uppercase text-rose-600">Total Egresos</p>
          <p class="text-xl font-bold mt-1 text-rose-700">- ${fmt(E)}</p>
          <p class="text-[10px] text-gray-500 mt-1">100% Salidas de efectivo</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <div class="flex items-center justify-between">
            <p class="text-xs font-bold text-gray-400 uppercase">Flujo Neto</p>
            ${u}
          </div>
          <p class="text-xl font-bold mt-1 ${I>=0?"text-emerald-600":"text-rose-600"}">${I>=0?"+":""}${fmt(I)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Cobertura: ${k.toFixed(2)}x ingresos/egresos</p>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm bg-blue-50/50" style="border-color:#BFDBFE">
          <p class="text-xs font-bold text-gray-500 uppercase">Saldo Final</p>
          <p class="text-xl font-bold mt-1 text-blue-900">${fmt(v)}</p>
          <p class="text-[10px] text-gray-500 mt-1">Corte a la fecha fin</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <!-- Ingresos table -->
        <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#E5E7EB">
          <div class="bg-emerald-50 px-4 py-3 border-b flex items-center justify-between" style="border-color:#A7F3D0">
            <h5 class="font-bold text-emerald-800"><i class="fas fa-circle-arrow-down mr-2 text-emerald-600"></i>Ingresos / Entradas de Efectivo</h5>
            <span class="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">${fmt(S)}</span>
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
                ${_||'<tr><td colspan="4" class="text-center py-6 text-gray-400">No se registraron ingresos de efectivo.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Egresos table -->
        <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#E5E7EB">
          <div class="bg-rose-50 px-4 py-3 border-b flex items-center justify-between" style="border-color:#FECDD3">
            <h5 class="font-bold text-rose-800"><i class="fas fa-circle-arrow-up mr-2 text-rose-600"></i>Egresos / Salidas de Efectivo</h5>
            <span class="text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full font-medium">${fmt(E)}</span>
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
    `;let h="",c=null;const p=getCheckVal("cf-show-signatures");if(p){const[e,l,b,f,R,N,y,U]=await Promise.all([ft(["representante_legal_name","legal_representative_name","rep_legal_name"]),ft(["representante_legal_title","legal_representative_title","rep_legal_title"],"Representante Legal"),ft(["contador_name","accountant_name"]),ft(["contador_title","accountant_title"],"Contador"),ft(["contador_license","accountant_license"]),ft(["revisor_fiscal_name","fiscal_reviewer_name"]),ft(["revisor_fiscal_title","fiscal_reviewer_title"],"Revisor Fiscal"),ft(["revisor_fiscal_license","fiscal_reviewer_license"])]);h=`
        <div class="p-4 pt-2 border-t mt-6" style="border-color:#E5E7EB">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
            ${ve(e,l,"")}
            ${ve(b,f,R)}
            ${ve(N,y,U)}
          </div>
        </div>`,c={repName:e,repTitle:l,contName:b,contTitle:f,contLicense:R,revName:N,revTitle:y,revLicense:U}}d.innerHTML+=h,window._cfReportData={fromDate:t,toDate:r,initialBalance:m,totalInflows:S,totalOutflows:E,netFlow:I,finalBalance:v,flowItems:D,includeSignatures:p,signatures:c};const n=$("#btn-exp-cf"),a=$("#btn-pdf-cf");n&&(n.disabled=!1),a&&(a.disabled=!1)}catch(C){d.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${s(C.message)}</div>`}}}function Wo(){const t=window._cfReportData;if(!t)return;const r=[];if(r.push({seccion:"VARIACIÓN DE EFECTIVO",categoria:"",subcategoria:"",concepto:"",monto:""}),r.push({seccion:"Saldo Inicial",categoria:"",subcategoria:"",concepto:"",monto:t.initialBalance}),r.push({seccion:"Total Ingresos",categoria:"",subcategoria:"",concepto:"",monto:t.totalInflows}),r.push({seccion:"Total Egresos",categoria:"",subcategoria:"",concepto:"",monto:t.totalOutflows}),r.push({seccion:"Flujo Neto",categoria:"",subcategoria:"",concepto:"",monto:t.netFlow}),r.push({seccion:"Saldo Final",categoria:"",subcategoria:"",concepto:"",monto:t.finalBalance}),r.push({seccion:"",categoria:"",subcategoria:"",concepto:"",monto:""}),r.push({seccion:"DETALLE DE FLUJOS",categoria:"Categoría",subcategoria:"Subcategoría",concepto:"Tercero / Cuenta Contable / Info",pct:"% Peso Relativo",monto:"Monto"}),t.flowItems.forEach(d=>{const C=d.type==="Ingreso"?t.totalInflows:t.totalOutflows,m=Pt(d.amount,C);r.push({seccion:d.type,categoria:d.category,subcategoria:d.subcategory,concepto:`${d.txDate} [${d.txNumber}] ${d.accountCode} ${d.accountName} - ${d.description}`,pct:m.text,monto:d.amount})}),t.includeSignatures&&t.signatures){const d=t.signatures;r.push({seccion:"",categoria:"",subcategoria:"",concepto:"",pct:"",monto:""}),r.push({seccion:"",categoria:"",subcategoria:"",concepto:"",pct:"",monto:""}),r.push({seccion:d.repName||"________________________",categoria:d.contName||"________________________",subcategoria:d.revName||"________________________",concepto:"",pct:"",monto:""}),r.push({seccion:d.repTitle||"Representante Legal",categoria:`${d.contTitle||"Contador"}${d.contLicense?" ("+d.contLicense+")":""}`,subcategoria:`${d.revTitle||"Revisor Fiscal"}${d.revLicense?" ("+d.revLicense+")":""}`,concepto:"",pct:"",monto:""})}exportToExcel(r,[{key:"seccion",label:"Flujo / Sección"},{key:"categoria",label:"Categoría"},{key:"subcategoria",label:"Subcategoría"},{key:"concepto",label:"Detalle de Comprobante Contable"},{key:"pct",label:"% Participación / Absorción"},{key:"monto",label:"Monto ($)"}],`flujo_caja_${t.fromDate}_a_${t.toDate}`)}async function Ho(){const t=window._cfReportData;if(t)try{const r=re();if(!r)return;const d=new r({orientation:"portrait",unit:"pt",format:"letter"}),C=await Kt(),m=le(d,C,{title:"Reporte de Flujo de Caja (Método Directo)",subtitles:[`Periodo: ${t.fromDate} a ${t.toDate}`,`Saldo Inicial: ${Q(t.initialBalance)}  |  Saldo Final: ${Q(t.finalBalance)}`,`Ingresos: +${Q(t.totalInflows)}  |  Egresos: -${Q(t.totalOutflows)}`,`Flujo Neto del Periodo: ${t.netFlow>=0?"+":""}${Q(t.netFlow)}`]}),D=[];D.push([{content:"RESUMEN DEL PERÍODO",colSpan:5,styles:{fontStyle:"bold",fillColor:[230,235,245],textColor:[13,33,55]}}]),D.push(["(+) Ingresos de Efectivo","","","",Q(t.totalInflows)]),D.push(["(-) Egresos de Efectivo","","","",`-${Q(t.totalOutflows)}`]),D.push(["(=) Flujo Neto del Período","","","",Q(t.netFlow)]);const S=t.flowItems.filter(v=>v.type==="Ingreso"),E=t.flowItems.filter(v=>v.type==="Egreso");D.push([{content:"INGRESOS DE EFECTIVO",colSpan:5,styles:{fontStyle:"bold",fillColor:[240,240,240],textColor:[13,33,55]}}]),S.length?S.forEach(v=>{D.push([v.txDate,v.txNumber,v.subcategory,`${v.accountCode} - ${v.accountName}`,Q(v.amount)])}):D.push([{content:"No se registraron ingresos.",colSpan:5,styles:{textColor:[120,120,120]}}]),D.push([{content:"EGRESOS DE EFECTIVO",colSpan:5,styles:{fontStyle:"bold",fillColor:[240,240,240],textColor:[13,33,55]}}]),E.length?E.forEach(v=>{D.push([v.txDate,v.txNumber,v.subcategory,`${v.accountCode} - ${v.accountName}`,Q(v.amount)])}):D.push([{content:"No se registraron egresos.",colSpan:5,styles:{textColor:[120,120,120]}}]),d.autoTable({startY:m.startY,head:[["Fecha","Documento","Subcategoría","Contrapartida / Cuenta","Monto"]],body:D,theme:"plain",margin:{top:m.startY,left:m.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.5,textColor:[55,55,55],cellPadding:2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:50},1:{cellWidth:60},2:{cellWidth:130},3:{cellWidth:244},4:{cellWidth:80,halign:"right"}}}),t.includeSignatures&&await Ie(d,d.lastAutoTable.finalY);const I=d.internal.getNumberOfPages();for(let v=1;v<=I;v++)d.setPage(v),te(d,v);d.save(`flujo_caja_directo_${t.fromDate}_a_${t.toDate}.pdf`)}catch(r){showToast(`Error al generar PDF: ${r.message}`,"error")}}async function zo(){var r;const t=Gt();if(t){t.innerHTML='<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Análisis Financiero...</div>';try{const d=await API.getPhBudgets().catch(()=>[]),C=new Date().getFullYear();t.innerHTML=`
      <div class="p-5 border-b space-y-4" style="border-color:#F3F4F6">
        <h4 class="font-bold text-lg text-gray-800" style="color:#0D2137"><i class="fas fa-chart-line mr-2 text-indigo-600"></i>Análisis Financiero Integrado</h4>
        <p class="text-xs text-gray-500 font-medium">Relaciona la Cartera por cobrar, el Flujo de Caja real y la Ejecución Presupuestal anual con representaciones estadísticas.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label class="form-label font-bold text-xs text-gray-500">Presupuesto Referencia (PH)</label>
            <select id="fa-budget-id" class="form-input text-xs mt-1 w-full" style="height:34px">
              ${d.map(m=>`<option value="${m.id}" data-year="${m.year}">${m.year} - ${s(m.name)}</option>`).join("")}
              ${d.length===0?'<option value="">— No hay presupuestos configurados —</option>':""}
            </select>
          </div>
          <div>
            <label class="form-label font-bold text-xs text-gray-500">Año del Análisis</label>
            <input type="number" id="fa-year" class="form-input text-xs mt-1 w-full" style="height:34px" value="${C}">
          </div>
          <button class="btn btn-primary text-xs w-full py-2" id="btn-gen-fa" style="height:34px"><i class="fas fa-arrows-rotate mr-1"></i>Calcular Análisis</button>
        </div>
      </div>
      <div id="fa-results" class="p-5 text-sm text-center text-gray-400">Selecciona los parámetros y haz clic en Calcular Análisis.</div>
    `,(r=$("#btn-gen-fa"))==null||r.addEventListener("click",Go)}catch(d){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(d.message)}</div>`}}}async function Go(){const t=getSelectVal("fa-budget-id"),r=getInputVal("fa-year");if(!t||!r)return showToast("Por favor selecciona un presupuesto y año válido.","warning");const d=$("#fa-results");if(d){d.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Generando Análisis Financiero...</div>';try{const[C,{transactions:m,txLines:D},S]=await Promise.all([API.getBudgetExecution(t,r).catch(()=>[]),Ge(),je({mode:"cxc",asOfDate:`${r}-12-31`}).catch(()=>[])]),{accounts:E}=await ye(),I=new Map(E.map(O=>[O.id,O])),v=Object.fromEntries(m.map(O=>[O.id,O]));let i=0,g=0;const _=Array.from({length:12},(O,K)=>({month:K+1,inflow:0,outflow:0})),o=new Set(m.filter(O=>O.date.startsWith(r)&&O.status==="active").map(O=>O.id)),k=new Map;for(const O of D)o.has(O.tx_id)&&(k.has(O.tx_id)||k.set(O.tx_id,[]),k.get(O.tx_id).push(O));k.forEach((O,K)=>{var j,q;const rt=v[K],st=Number(rt.date.substring(5,7))-1,ut=[];for(const x of O){const Y=((j=x.expand)==null?void 0:j.account_id)||I.get(x.account_id);(q=Y==null?void 0:Y.code)!=null&&q.startsWith("11")&&ut.push(x)}if(ut.length===0)return;const X=ut.reduce((x,Y)=>x+Number(Y.debit||0),0),ot=ut.reduce((x,Y)=>x+Number(Y.credit||0),0),W=X-ot;if(!(Math.abs(W)<.01))if(W>0)i+=W,st>=0&&st<12&&(_[st].inflow+=W);else{const x=Math.abs(W);g+=x,st>=0&&st<12&&(_[st].outflow+=x)}});const u=i-g;let h=0;const c={por_vencer:0,b0_30:0,b31_60:0,b61_90:0,b90p:0};S.forEach(O=>{h+=O.open,c.hasOwnProperty(O.bucket)&&(c[O.bucket]+=O.open)});const p=C.reduce((O,K)=>O+K.annual_amount,0),n=C.reduce((O,K)=>O+Math.abs(K.executed||0),0),a=p>0?n/p*100:0,e=[...C].sort((O,K)=>Math.abs(K.executed||0)-Math.abs(O.executed||0)).slice(0,4),l=600,b=220,f=60,R=20,N=20,y=40,U=l-f-R,H=b-N-y,T=Math.max(..._.map(O=>Math.max(O.inflow,O.outflow)),1e4);let P="";for(let O=0;O<=4;O++){const K=N+H*O/4,rt=T*(4-O)/4;P+=`
        <line x1="${f}" y1="${K}" x2="${l-R}" y2="${K}" stroke="#E5E7EB" stroke-width="1" stroke-dasharray="3,3" />
        <text x="${f-8}" y="${K+3}" fill="#9CA3AF" font-size="9" text-anchor="end">${fmt(rt)}</text>
      `}const z=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],A=U/12,F=A*.35;let G="";_.forEach((O,K)=>{const rt=f+K*A+A/2,st=rt-F-1,ut=O.inflow/T*H,X=N+H-ut,ot=rt+1,W=O.outflow/T*H,j=N+H-W;G+=`
        <rect x="${st}" y="${X}" width="${F}" height="${Math.max(ut,2)}" fill="#10B981" rx="2" class="transition-all hover:opacity-85" title="Ingresos: ${fmt(O.inflow)}" />
      `,G+=`
        <rect x="${ot}" y="${j}" width="${F}" height="${Math.max(W,2)}" fill="#EF4444" rx="2" class="transition-all hover:opacity-85" title="Egresos: ${fmt(O.outflow)}" />
      `,G+=`
        <text x="${rt}" y="${b-y+16}" fill="#4B5563" font-size="10" font-weight="600" text-anchor="middle">${z[K]}</text>
      `});const L=`
      <svg viewBox="0 0 ${l} ${b}" width="100%" height="100%">
        ${P}
        ${G}
        <!-- Base Line -->
        <line x1="${f}" y1="${N+H}" x2="${l-R}" y2="${N+H}" stroke="#9CA3AF" stroke-width="1" />
      </svg>
    `,w={por_vencer:h>0?c.por_vencer/h*100:0,b0_30:h>0?c.b0_30/h*100:0,b31_60:h>0?c.b31_60/h*100:0,b61_90:h>0?c.b61_90/h*100:0,b90p:h>0?c.b90p/h*100:0};let V=[];u<0?V.push({type:"danger",title:"Flujo de Caja Anual Negativo",desc:`Las salidas de dinero superan las entradas en **${fmt(Math.abs(u))}**. Esto representa una descapitalización o dependencia de reservas acumuladas.`}):V.push({type:"success",title:"Superávit de Caja del Período",desc:`El flujo neto del año es positivo en **${fmt(u)}**, indicando una buena salud de caja.`});const M=i>0?h/i*100:0;M>25&&V.push({type:"warning",title:"Cartera Acumulada Alta",desc:`La cartera pendiente representa el **${M.toFixed(1)}%** del total de ingresos del disponible del año. Se sugiere intensificar gestión de recaudo.`});const B=h>0?c.b90p/h*100:0;B>15&&V.push({type:"danger",title:"Cartera Vencida Crítica (>90 Días)",desc:`El **${B.toFixed(1)}%** de la cartera pendiente (**${fmt(c.b90p)}**) tiene más de 90 días de mora. Requiere provisión o cobro coactivo immediato.`}),n>p&&V.push({type:"warning",title:"Sobreejecución Presupuestal General",desc:`Los gastos reales acumulados superan el presupuesto anual configurado en un **${(n/p*100-100).toFixed(1)}%**.`}),C.forEach(O=>{var rt,st,ut,X;const K=Math.abs(O.executed||0)-O.annual_amount;K>0&&O.annual_amount>0&&V.push({type:"warning",title:`Rubro Sobreejecutado: ${(st=(rt=O.expand)==null?void 0:rt.account_id)==null?void 0:st.code}`,desc:`La cuenta **${(X=(ut=O.expand)==null?void 0:ut.account_id)==null?void 0:X.name}** presenta una desviación presupuestal de **+${fmt(K)}** (${(Math.abs(O.executed)/O.annual_amount*100).toFixed(0)}% de ejecución).`})}),d.innerHTML=`
      <!-- KPI Widgets Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6 text-left">
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <span class="text-xs font-bold text-gray-400 uppercase">Flujo Neto Anual</span>
          <p class="text-2xl font-black mt-1 ${u>=0?"text-emerald-600":"text-rose-600"}">${u>=0?"+":""}${fmt(u)}</p>
          <span class="text-[10px] text-gray-500">Ingresos: ${fmt(i)} · Egresos: ${fmt(g)}</span>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <span class="text-xs font-bold text-gray-400 uppercase">Cartera Total</span>
          <p class="text-2xl font-black mt-1 text-blue-900">${fmt(h)}</p>
          <span class="text-[10px] text-gray-500">Saldo por cobrar copropietarios</span>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm" style="border-color:#E5E7EB">
          <span class="text-xs font-bold text-gray-400 uppercase">Ejecución Presupuestal</span>
          <p class="text-2xl font-black mt-1 text-gray-800">${a.toFixed(1)}%</p>
          <span class="text-[10px] text-gray-500">Gastado: ${fmt(n)} de ${fmt(p)}</span>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm bg-gradient-to-br from-indigo-50 to-indigo-100/50" style="border-color:#C7D2FE">
          <span class="text-xs font-bold text-indigo-700 uppercase">Rendimiento Liquidez</span>
          <p class="text-2xl font-black mt-1 text-indigo-950">${u>0&&h>0?(u/h).toFixed(2):"0.00"}</p>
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
            ${L}
          </div>
        </div>

        <!-- Aging Cartera bar -->
        <div class="bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between" style="border-color:#E5E7EB">
          <div>
            <h5 class="font-bold text-gray-800 mb-2"><i class="fas fa-hourglass-half mr-2 text-blue-700"></i>Maduración de Cartera PH</h5>
            <p class="text-[10px] text-gray-400 font-bold uppercase mb-4">Estructura por Edades</p>
            
            <div class="flex rounded-full overflow-hidden h-6 w-full mb-5 bg-gray-100">
              ${w.por_vencer>0?`<div class="bg-emerald-500 h-full transition-all" style="width: ${w.por_vencer}%" title="Por Vencer"></div>`:""}
              ${w.b0_30>0?`<div class="bg-amber-400 h-full transition-all" style="width: ${w.b0_30}%" title="0-30 días"></div>`:""}
              ${w.b31_60>0?`<div class="bg-orange-500 h-full transition-all" style="width: ${w.b31_60}%" title="31-60 días"></div>`:""}
              ${w.b61_90>0?`<div class="bg-red-500 h-full transition-all" style="width: ${w.b61_90}%" title="61-90 días"></div>`:""}
              ${w.b90p>0?`<div class="bg-rose-700 h-full transition-all" style="width: ${w.b90p}%" title=">90 días"></div>`:""}
            </div>
            
            <div class="space-y-2 text-xs">
              <div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-full bg-emerald-500"></div><span>Por Vencer:</span></div><span class="font-bold">${fmt(c.por_vencer)} (${w.por_vencer.toFixed(1)}%)</span></div>
              <div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-full bg-amber-400"></div><span>0 - 30 días:</span></div><span class="font-bold">${fmt(c.b0_30)} (${w.b0_30.toFixed(1)}%)</span></div>
              <div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-full bg-orange-500"></div><span>31 - 60 días:</span></div><span class="font-bold">${fmt(c.b31_60)} (${w.b31_60.toFixed(1)}%)</span></div>
              <div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-full bg-red-50"></div><span>61 - 90 días:</span></div><span class="font-bold">${fmt(c.b61_90)} (${w.b61_90.toFixed(1)}%)</span></div>
              <div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-full bg-rose-700"></div><span class="font-bold text-rose-800">Más de 90 días:</span></div><span class="font-bold text-rose-800">${fmt(c.b90p)} (${w.b90p.toFixed(1)}%)</span></div>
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
            ${e.map(O=>{var X,ot,W,j;const K=Math.abs(O.executed||0),rt=O.annual_amount,st=rt>0?K/rt*100:0,ut=st>100?"bg-red-500":st>90?"bg-amber-500":"bg-emerald-500";return`
                <div>
                  <div class="flex items-center justify-between text-xs mb-1">
                    <span class="font-bold text-gray-700">${(ot=(X=O.expand)==null?void 0:X.account_id)==null?void 0:ot.code} - ${s((j=(W=O.expand)==null?void 0:W.account_id)==null?void 0:j.name)}</span>
                    <span class="font-bold text-gray-500">${fmt(K)} de ${fmt(rt)} (${st.toFixed(0)}%)</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div class="${ut} h-full" style="width: ${Math.min(st,100)}%"></div>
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
            ${V.map(O=>`
              <div class="p-3 rounded-xl border flex gap-3 text-xs ${O.type==="danger"?"bg-rose-50 border-rose-200 text-rose-800":O.type==="warning"?"bg-amber-50 border-amber-200 text-amber-800":"bg-emerald-50 border-emerald-200 text-emerald-800"}">
                <div class="mt-0.5">
                  <i class="fas ${O.type==="danger"?"fa-circle-xmark text-rose-600":O.type==="warning"?"fa-circle-exclamation text-amber-600":"fa-circle-check text-emerald-600"} text-base"></i>
                </div>
                <div>
                  <h6 class="font-bold uppercase tracking-wide">${O.title}</h6>
                  <p class="mt-1 leading-relaxed">${O.desc}</p>
                </div>
              </div>
            `).join("")}
            ${V.length===0?'<p class="text-xs text-gray-400 py-6 text-center">No se encontraron alarmas contables en este análisis.</p>':""}
          </div>
        </div>
      </div>
    `}catch(C){d.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${s(C.message)}</div>`}}}async function Uo(t="",r=""){var C,m,D,S;const d=Gt();if(d){d.innerHTML='<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Reporte de Ejecución...</div>';try{const E=await API.getPhBudgets().catch(()=>[]),I=new Date().getFullYear();d.innerHTML=`
      <div class="p-5 border-b space-y-4" style="border-color:#F3F4F6">
        <h4 class="font-bold text-lg text-gray-800" style="color:#0D2137"><i class="fas fa-table-list mr-2 text-emerald-600"></i>Reporte Detallado de Ejecución Presupuestal</h4>
        <p class="text-xs text-gray-500">Realice un seguimiento mes a mes y consulte el desglose detallado de las transacciones de ejecución.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div>
            <label class="text-xs font-semibold text-gray-500">Presupuesto</label>
            <select id="pbd-budget-id" class="form-input mt-1 w-full text-xs" style="height:34px">
              ${E.map(v=>`<option value="${v.id}" data-year="${v.year}" ${v.id===t?"selected":""}>${v.year} - ${s(v.name)}</option>`).join("")}
              ${E.length===0?'<option value="">— No hay presupuestos —</option>':""}
            </select>
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500">Año del Reporte</label>
            <input type="number" id="pbd-year" class="form-input mt-1 w-full text-xs" style="height:34px" value="${r||I}" />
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
      </div>`,(C=$("#btn-gen-pbd"))==null||C.addEventListener("click",()=>eo()),(m=$("#btn-exp-pbd"))==null||m.addEventListener("click",()=>qo()),(D=$("#btn-pdf-pbd"))==null||D.addEventListener("click",()=>Yo()),(S=$("#pbd-budget-id"))==null||S.addEventListener("change",v=>{const i=v.target,_=i.options[i.selectedIndex].dataset.year;if(_){const o=$("#pbd-year");o&&(o.value=_)}}),t&&r&&setTimeout(()=>eo(t,r),100)}catch(E){d.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(E.message)}</div>`}}}async function eo(t="",r=""){var S;const d=t||getSelectVal("pbd-budget-id"),C=r||getInputVal("pbd-year");if(!d||!C)return showToast("Por favor selecciona un presupuesto y año válido.","warning");const m=$("#pbd-results");if(!m)return;m.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando ejecución presupuestal...</div>';const D=$("#pbd-drilldown-container");D&&D.classList.add("hidden");try{const E=$("#pbd-budget-id"),I=((S=E==null?void 0:E.options[E.selectedIndex])==null?void 0:S.text)||`Presupuesto ${C}`,{budgetLines:v,txLines:i}=await API.getBudgetExecutionDetail(d,C);window._detailedBudgetReportData={budgetLines:v,txLines:i,budgetName:I,budgetYear:C},Ia(v,i);const g=$("#btn-exp-pbd"),_=$("#btn-pdf-pbd");g&&(g.disabled=!1),_&&(_.disabled=!1)}catch(E){m.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${s(E.message)}</div>`}}function Ia(t,r){const d=$("#pbd-results");if(!d)return;if(t.length===0){d.innerHTML='<div class="p-8 text-center text-gray-500">Este presupuesto no tiene rubros configurados.</div>';return}let m=`
    <div class="overflow-x-auto bg-white rounded-2xl border" style="border-color:#E5E7EB">
      <table class="data-table text-[11px]">
        <thead>
          <tr>
            <th class="sticky-left" style="background:#F9FAFB">Rubro / Cuenta</th>
            <th class="text-right">Presupuesto</th>
            ${["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"].map(i=>`<th class="text-right">${i}</th>`).join("")}
            <th class="text-right">Total Ejec.</th>
            <th class="text-right">Diferencia</th>
            <th class="text-right">% Ejec.</th>
          </tr>
        </thead>
        <tbody>`,D=0,S=0;const E=new Array(12).fill(0);t.forEach((i,g)=>{var c,p,n,a;const _=i.annual_amount-Math.abs(i.executed),o=i.annual_amount>0?Math.abs(i.executed)/i.annual_amount*100:0,k=o>100?"text-red-600":o>90?"text-amber-600":"text-green-600";D+=i.annual_amount,S+=Math.abs(i.executed);const u=((p=(c=i.expand)==null?void 0:c.account_id)==null?void 0:p.code)||"",h=((a=(n=i.expand)==null?void 0:n.account_id)==null?void 0:a.name)||"";m+=`
      <tr class="hover:bg-gray-50 transition-colors">
        <td class="sticky-left font-semibold" style="background:#FFF">${u} - ${s(h)}</td>
        <td class="text-right font-semibold text-gray-700">${fmt(i.annual_amount)}</td>
        ${i.monthly_executed.map((e,l)=>{E[l]+=Math.abs(e);const b=Math.abs(e),f=b>.01;return`
            <td class="text-right ${f?"font-medium text-blue-600 cursor-pointer hover:underline":"text-gray-300"}" 
                onclick="${f?`window.showDetailedBudgetDrilldown('${i.id}', ${l})`:""}">
              ${f?fmt(b):"$0"}
            </td>`}).join("")}
        <td class="text-right font-bold text-gray-800 cursor-pointer hover:underline" onclick="window.showDetailedBudgetDrilldown('${i.id}', -1)">
          ${fmt(Math.abs(i.executed))}
        </td>
        <td class="text-right font-semibold ${_<0?"text-red-600":"text-gray-500"}">${fmt(_)}</td>
        <td class="text-right font-bold ${k}">${o.toFixed(0)}%</td>
      </tr>`});const I=D-S,v=D>0?S/D*100:0;m+=`
    <tr class="bg-gray-50 font-bold border-t text-[11px]" style="border-color:#D1D5DB">
      <td class="sticky-left" style="background:#F9FAFB">TOTALES</td>
      <td class="text-right">${fmt(D)}</td>
      ${E.map(i=>`<td class="text-right">${fmt(i)}</td>`).join("")}
      <td class="text-right">${fmt(S)}</td>
      <td class="text-right ${I<0?"text-red-600":""}">${fmt(I)}</td>
      <td class="text-right ${v>100?"text-red-600":"text-green-600"}">${v.toFixed(0)}%</td>
    </tr>`,m+=`
        </tbody>
      </table>
    </div>`,d.innerHTML=m}function ka(t,r){var _,o,k,u,h,c;const d=window._detailedBudgetReportData;if(!d)return;const C=$("#pbd-drilldown-container"),m=$("#pbd-drilldown-title"),D=$("#pbd-drilldown-body");if(!C||!m||!D)return;const S=d.budgetLines.find(p=>p.id===t);if(!S)return;const E=((o=(_=S.expand)==null?void 0:_.account_id)==null?void 0:o.code)||"";(u=(k=S.expand)==null?void 0:k.account_id)!=null&&u.name;const I=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],v=r>=0?I[r]:"Todo el año";m.innerHTML=`<i class="fas fa-magnifying-glass-chart mr-2 text-indigo-600"></i>Detalle de Transacciones: <span class="text-blue-900 font-bold">${E}</span> (${v})`;const i=(c=(h=S.expand)==null?void 0:h.account_id)==null?void 0:c.code;if(!i)return;let g=d.txLines.filter(p=>{var a,e;return(((e=(a=p.expand)==null?void 0:a.account_id)==null?void 0:e.code)||"").startsWith(i)});if(r>=0&&(g=g.filter(p=>{var e,l;const n=(l=(e=p.expand)==null?void 0:e.tx_id)==null?void 0:l.date;return n?new Date(n+"T00:00:00Z").getUTCMonth()===r:!1})),g.sort((p,n)=>{var a,e,l,b;return String(((e=(a=n.expand)==null?void 0:a.tx_id)==null?void 0:e.date)||"").localeCompare(String(((b=(l=p.expand)==null?void 0:l.tx_id)==null?void 0:b.date)||""))}),g.length===0)D.innerHTML=`
      <tr>
        <td colspan="9" class="text-center py-6 text-gray-400">No se encontraron transacciones para este rubro en ${v}.</td>
      </tr>`;else{let p="";g.forEach(n=>{var U,H,T,P,z,A,F,G,L,w,V,M,B,O,K,rt;const a=((H=(U=n.expand)==null?void 0:U.tx_id)==null?void 0:H.date)||"",e=((P=(T=n.expand)==null?void 0:T.tx_id)==null?void 0:P.number)||"",l=((A=(z=n.expand)==null?void 0:z.tx_id)==null?void 0:A.id)||"",b=((G=(F=n.expand)==null?void 0:F.third_party_id)==null?void 0:G.name)||"Sin tercero";`${((w=(L=n.expand)==null?void 0:L.account_id)==null?void 0:w.code)||""}${((M=(V=n.expand)==null?void 0:V.account_id)==null?void 0:M.name)||""}`;const f=String(n.description||"").trim()||String(((O=(B=n.expand)==null?void 0:B.tx_id)==null?void 0:O.description)||"").trim(),R=n.debit||0,N=n.credit||0,y=R-N;p+=`
        <tr class="hover:bg-gray-50 transition-colors">
          <td>${a}</td>
          <td class="font-semibold text-gray-700">${e}</td>
          <td>${s(b)}</td>
          <td><span class="font-semibold">${((rt=(K=n.expand)==null?void 0:K.account_id)==null?void 0:rt.code)||""}</span></td>
          <td title="${s(f)}" style="max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${s(f)}</td>
          <td class="text-right text-gray-600">${fmt(R)}</td>
          <td class="text-right text-gray-600">${fmt(N)}</td>
          <td class="text-right font-semibold ${y<0?"text-red-600":"text-gray-700"}">${fmt(y)}</td>
          <td>
            <button class="btn btn-outline btn-xs" onclick="window.seeTxDetail('${l}')" title="Ver asiento contable">
              <i class="fas fa-eye text-indigo-600"></i>
            </button>
          </td>
        </tr>`}),D.innerHTML=p}C.classList.remove("hidden"),C.scrollIntoView({behavior:"smooth"})}function qo(){const t=window._detailedBudgetReportData;if(!t)return;const r=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:""},d=r.companyNit?`${r.companyName.toUpperCase()} — NIT: ${r.companyNit}`:r.companyName.toUpperCase(),C=[[d],["Ejecución Presupuestal Detallada - "+t.budgetName+" ("+t.budgetYear+")"],[],["Cuenta","Presupuesto Anual","Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic","Total Ejecutado","Diferencia","% Ejecución"]];(t.budgetLines||[]).forEach(I=>{var c,p,n,a;const v=Number(I.annual_amount||0),i=Math.abs(Number(I.executed||0)),g=v-i,_=v>0?i/v*100:0,o=((p=(c=I.expand)==null?void 0:c.account_id)==null?void 0:p.code)||"",k=((a=(n=I.expand)==null?void 0:n.account_id)==null?void 0:a.name)||"",u=Array.isArray(I.monthly_executed)?I.monthly_executed.slice(0,12):Array(12).fill(0);for(;u.length<12;)u.push(0);const h=[`${o} - ${k}`,v,...u.map(e=>Math.abs(Number(e||0))),i,g,_/100];C.push(h)});const m=window.XLSX.utils.aoa_to_sheet(C),D=[[d],["Detalle de Transacciones de Ejecución Presupuestal - "+t.budgetName],[],["Fecha","Comprobante","Tercero","Cuenta Contable","Descripción","Débito","Crédito","Neto"]];(Array.isArray(t.txLines)?t.txLines:[]).forEach(I=>{var u,h,c,p,n,a,e,l,b,f,R,N;const v=((h=(u=I.expand)==null?void 0:u.tx_id)==null?void 0:h.date)||"",i=((p=(c=I.expand)==null?void 0:c.tx_id)==null?void 0:p.number)||"",g=((a=(n=I.expand)==null?void 0:n.third_party_id)==null?void 0:a.name)||"Sin tercero",_=`${((l=(e=I.expand)==null?void 0:e.account_id)==null?void 0:l.code)||""} - ${((f=(b=I.expand)==null?void 0:b.account_id)==null?void 0:f.name)||""}`,o=String(I.description||"").trim()||String(((N=(R=I.expand)==null?void 0:R.tx_id)==null?void 0:N.description)||"").trim(),k=(I.debit||0)-(I.credit||0);D.push([v,i,g,_,o,I.debit||0,I.credit||0,k])});const S=window.XLSX.utils.aoa_to_sheet(D),E=window.XLSX.utils.book_new();window.XLSX.utils.book_append_sheet(E,m,"Resumen Mensual"),window.XLSX.utils.book_append_sheet(E,S,"Detalle de Transacciones"),window.XLSX.writeFile(E,`Ejecucion_Presupuestal_Detallada_${t.budgetYear}_${todayStr()}.xlsx`)}async function Yo(){var r,d;const t=window._detailedBudgetReportData;if(t)try{const C=re();if(!C)return;const m=new C({orientation:"landscape",unit:"pt",format:"letter"}),D=await Kt(),S=le(m,D,{title:"Reporte de Ejecución Presupuestal Detallada",subtitles:[`Presupuesto: ${t.budgetName} (${t.budgetYear})`,`Ejecutado Total: ${Q(t.budgetLines.reduce((k,u)=>k+Math.abs(u.executed||0),0))}`]}),E=[{header:"Cuenta",dataKey:"account"},{header:"Pres. Anual",dataKey:"budget"},{header:"Ene",dataKey:"m1"},{header:"Feb",dataKey:"m2"},{header:"Mar",dataKey:"m3"},{header:"Abr",dataKey:"m4"},{header:"May",dataKey:"m5"},{header:"Jun",dataKey:"m6"},{header:"Jul",dataKey:"m7"},{header:"Ago",dataKey:"m8"},{header:"Sep",dataKey:"m9"},{header:"Oct",dataKey:"m10"},{header:"Nov",dataKey:"m11"},{header:"Dic",dataKey:"m12"},{header:"Total Ejec.",dataKey:"total"},{header:"Diferencia",dataKey:"diff"},{header:"% Ejec.",dataKey:"perc"}],I=t.budgetLines.map(k=>{var n,a,e,l;const u=k.annual_amount-Math.abs(k.executed),h=k.annual_amount>0?Math.abs(k.executed)/k.annual_amount*100:0,c=((a=(n=k.expand)==null?void 0:n.account_id)==null?void 0:a.code)||"",p=((l=(e=k.expand)==null?void 0:e.account_id)==null?void 0:l.name)||"";return{account:`${c} - ${p}`,budget:Q(k.annual_amount),m1:Q(Math.abs(k.monthly_executed[0])),m2:Q(Math.abs(k.monthly_executed[1])),m3:Q(Math.abs(k.monthly_executed[2])),m4:Q(Math.abs(k.monthly_executed[3])),m5:Q(Math.abs(k.monthly_executed[4])),m6:Q(Math.abs(k.monthly_executed[5])),m7:Q(Math.abs(k.monthly_executed[6])),m8:Q(Math.abs(k.monthly_executed[7])),m9:Q(Math.abs(k.monthly_executed[8])),m10:Q(Math.abs(k.monthly_executed[9])),m11:Q(Math.abs(k.monthly_executed[10])),m12:Q(Math.abs(k.monthly_executed[11])),total:Q(Math.abs(k.executed)),diff:Q(u),perc:`${h.toFixed(0)}%`}}),v=t.budgetLines.reduce((k,u)=>k+u.annual_amount,0),i=t.budgetLines.reduce((k,u)=>k+Math.abs(u.executed),0),g=v-i,_=v>0?i/v*100:0,o=new Array(12).fill(0);if(t.budgetLines.forEach(k=>{for(let u=0;u<12;u++)o[u]+=Math.abs(k.monthly_executed[u])}),I.push({account:"TOTALES",budget:Q(v),m1:Q(o[0]),m2:Q(o[1]),m3:Q(o[2]),m4:Q(o[3]),m5:Q(o[4]),m6:Q(o[5]),m7:Q(o[6]),m8:Q(o[7]),m9:Q(o[8]),m10:Q(o[9]),m11:Q(o[10]),m12:Q(o[11]),total:Q(i),diff:Q(g),perc:`${_.toFixed(0)}%`}),m.autoTable({startY:S.startY,margin:{left:S.marginLeft,right:m.internal.pageSize.getWidth()-S.marginRight},columns:E,body:I,theme:"grid",styles:{fontSize:6.5,cellPadding:2},headStyles:{fillColor:[13,33,55],textColor:255,fontStyle:"bold"},didDrawPage:k=>{te(m,k.pageNumber)}}),Array.isArray(t.txLines)&&t.txLines.length>0){let k=(((r=m.lastAutoTable)==null?void 0:r.finalY)||((d=m.previousAutoTable)==null?void 0:d.finalY)||S.startY)+18;k>m.internal.pageSize.getHeight()-90&&(m.addPage(),k=36),m.setFont("helvetica","bold"),m.setFontSize(9),m.setTextColor(13,33,55),m.text(`Detalle de Transacciones de Ejecución Presupuestal - ${t.budgetName}`,S.marginLeft,k);const u=t.txLines.map(h=>{var R,N,y,U,H,T,P,z,A,F,G,L;const c=((N=(R=h.expand)==null?void 0:R.tx_id)==null?void 0:N.date)||"",p=((U=(y=h.expand)==null?void 0:y.tx_id)==null?void 0:U.number)||"",n=((T=(H=h.expand)==null?void 0:H.third_party_id)==null?void 0:T.name)||"Sin tercero",a=`${((z=(P=h.expand)==null?void 0:P.account_id)==null?void 0:z.code)||""} - ${((F=(A=h.expand)==null?void 0:A.account_id)==null?void 0:F.name)||""}`,e=String(h.description||"").trim()||String(((L=(G=h.expand)==null?void 0:G.tx_id)==null?void 0:L.description)||"").trim(),l=Number(h.debit||0),b=Number(h.credit||0),f=l-b;return[c,p,n,a,e,Q(l),Q(b),Q(f)]});m.autoTable({startY:k+6,margin:{left:S.marginLeft,right:m.internal.pageSize.getWidth()-S.marginRight},head:[["Fecha","Comprobante","Tercero","Cuenta Contable","Descripción","Débito","Crédito","Neto"]],body:u,theme:"grid",styles:{fontSize:6.5,cellPadding:2,overflow:"linebreak"},headStyles:{fillColor:[13,33,55],textColor:255,fontStyle:"bold"},columnStyles:{5:{halign:"right"},6:{halign:"right"},7:{halign:"right"}},didDrawPage:h=>{te(m,h.pageNumber)}})}m.save(`Ejecucion_Presupuestal_Detallada_${t.budgetYear}_${todayStr()}.pdf`)}catch(C){showToast("Error al exportar PDF: "+C.message,"error")}}window.renderWithholdingCertificates=oo;window.renderPazYSalvoCertificate=ao;window.renderIvaReport=Fo;window.renderRetencionesReport=Lo;window.generateIvaReportRows=so;window.generateRetReportRows=no;window.exportIvaToExcel=Io;window.exportIvaToPdf=ko;window.exportRetToExcel=Po;window.exportRetToPdf=Bo;window.renderSalesEmissionReport=Mo;window.renderSalesProductsReport=Ro;window.renderSalesHeatmapReport=Oo;window.renderCashFlowReport=Vo;window.generateCashFlowReportRows=jo;window.exportCashFlowToExcel=Wo;window.exportCashFlowToPdf=Ho;window.renderFinancialAnalysisReport=zo;window.generateFinancialAnalysisData=Go;window.renderDetailedBudgetExecutionReport=Uo;window.generateDetailedBudgetExecutionData=eo;window.showDetailedBudgetDrilldown=ka;window.exportDetailedBudgetToExcel=qo;window.exportDetailedBudgetToPdf=Yo;window.launchReportModal=Bt;async function La(){try{const t=await pb.listAll("bank_accounts",{expand:"account_id",filter:"active=true",sort:"name"});if(!t.length)return showToast("No hay métodos de pago o cuentas bancarias activas registradas.","warning");const r=window._retReportData;if(!r)return;const d=`
      <div class="space-y-4 text-sm text-left">
        <div class="p-3 bg-indigo-50 text-indigo-800 rounded-xl border border-indigo-100">
          <strong>Período:</strong> ${r.fromDate} a ${r.toDate}<br>
          <strong>Total Retenciones Practicadas a Pagar:</strong> ${fmt(r.netSuggested)}
        </div>
        <div class="form-group">
          <label class="form-label">Método / Banco / Caja</label>
          <select id="modal-pay-ret-cuenta" class="form-input">
            <option value="">— Seleccionar —</option>
            ${t.map(C=>`<option value="${C.id}" data-account="${C.account_id}">${s(C.name)} (${s(C.bank)})</option>`).join("")}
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
    `;openModal("Registrar Pago de Retenciones",d,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="btn-confirm-pay-ret" onclick="window._savePayRetenciones()"><i class="fas fa-check mr-2"></i>Registrar Pago</button>`,!1)}catch(t){showToast(t.message,"error")}}async function Pa(){var v,i,g;const t=$("#modal-pay-ret-cuenta"),r=$("#modal-pay-ret-date"),d=$("#modal-pay-ret-obs"),C=(t==null?void 0:t.value)||"",m=((i=(v=t==null?void 0:t.options[t.selectedIndex])==null?void 0:v.dataset)==null?void 0:i.account)||"",D=(r==null?void 0:r.value)||todayStr(),S=((g=d==null?void 0:d.value)==null?void 0:g.trim())||"";if(!C||!m)return showToast("Selecciona un método de pago válido.","warning");const E=window._retReportData;if(!E||!E.pracLines||!E.pracLines.length)return showToast("No hay datos de retenciones para pagar.","warning");const I=$("#btn-confirm-pay-ret");I&&(I.disabled=!0,I.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Registrando...');try{const _=await pb.listAll("transaction_types",{filter:'code="CE"'});if(!_.length)throw new Error("No se encontró el tipo de transacción CE.");const o=_[0].id,k=new Map;for(const n of E.pracLines){const a=n.line.third_party_id||n.tx.third_party_id;if(!a)continue;const e=n.line.account_id;if(!e)continue;const l=`${e}|${a}`,b=Number(n.net||0);k.set(l,(k.get(l)||0)+b)}const u=[];let h=0,c=1;for(const[n,a]of k.entries()){if(Math.abs(a)<=.01)continue;const[e,l]=n.split("|");u.push({account_id:e,third_party_id:l,debit:a>0?a:0,credit:a<0?Math.abs(a):0,description:`Cierre Retención en la Fuente período ${E.fromDate} a ${E.toDate}`,line_order:c++}),h+=a}if(u.length===0)throw new Error("El saldo neto a pagar para el período seleccionado es cero.");u.push({account_id:m,debit:0,credit:h,description:"Salida de Caja/Bancos por Pago de Retenciones",line_order:c++});const p=await window.API.createTransaction({tx_type_id:o,date:D,description:S||`Pago Retenciones Practicadas Periodo ${E.fromDate} a ${E.toDate}`,status:"active"},u);closeModal(),showToast(`Comprobante de Egreso ${p.number} creado exitosamente.`,"success"),no()}catch(_){showToast(`Error al registrar pago: ${_.message}`,"error"),I&&(I.disabled=!1,I.innerHTML='<i class="fas fa-check mr-2"></i>Registrar Pago')}}async function Ba(){try{const t=await pb.listAll("bank_accounts",{expand:"account_id",filter:"active=true",sort:"name"});if(!t.length)return showToast("No hay métodos de pago o cuentas bancarias activas registradas.","warning");const r=window._ivaReportData;if(!r)return;const d=`
      <div class="space-y-4 text-sm text-left">
        <div class="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100">
          <strong>Período:</strong> ${r.fromDate} a ${r.toDate}<br>
          <strong>Impuesto Neto a Pagar:</strong> ${fmt(r.netSuggested)}
        </div>
        <div class="form-group">
          <label class="form-label">Método / Banco / Caja</label>
          <select id="modal-pay-iva-cuenta" class="form-input">
            <option value="">— Seleccionar —</option>
            ${t.map(C=>`<option value="${C.id}" data-account="${C.account_id}">${s(C.name)} (${s(C.bank)})</option>`).join("")}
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
    `;openModal("Registrar Pago de IVA",d,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="btn-confirm-pay-iva" onclick="window._savePayIva()"><i class="fas fa-check mr-2"></i>Registrar Pago</button>`,!1)}catch(t){showToast(t.message,"error")}}async function Ma(){var v,i,g;const t=$("#modal-pay-iva-cuenta"),r=$("#modal-pay-iva-date"),d=$("#modal-pay-iva-obs"),C=(t==null?void 0:t.value)||"",m=((i=(v=t==null?void 0:t.options[t.selectedIndex])==null?void 0:v.dataset)==null?void 0:i.account)||"",D=(r==null?void 0:r.value)||todayStr(),S=((g=d==null?void 0:d.value)==null?void 0:g.trim())||"";if(!C||!m)return showToast("Selecciona un método de pago válido.","warning");const E=window._ivaReportData;if(!E)return;const I=$("#btn-confirm-pay-iva");I&&(I.disabled=!0,I.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Registrando...');try{const _=await pb.listAll("transaction_types",{filter:'code="CE"'});if(!_.length)throw new Error("No se encontró el tipo de transacción CE.");const o=_[0].id,k=new Map;for(const l of E.genLines){const b=l.line.third_party_id||l.tx.third_party_id;if(!b)continue;const f=l.line.account_id;if(!f)continue;const R=`${f}|${b}`,N=Number(l.net||0);k.set(R,(k.get(R)||0)+N)}const u=new Map;for(const l of E.descLines){const b=l.line.third_party_id||l.tx.third_party_id;if(!b)continue;const f=l.line.account_id;if(!f)continue;const R=`${f}|${b}`,N=Number(l.net||0);u.set(R,(u.get(R)||0)+N)}const h=[];let c=1,p=0,n=0;for(const[l,b]of k.entries()){if(Math.abs(b)<=.01)continue;const[f,R]=l.split("|");h.push({account_id:f,third_party_id:R,debit:b>0?b:0,credit:b<0?Math.abs(b):0,description:`Cierre IVA Generado período ${E.fromDate} a ${E.toDate}`,line_order:c++}),p+=b}for(const[l,b]of u.entries()){if(Math.abs(b)<=.01)continue;const[f,R]=l.split("|");h.push({account_id:f,third_party_id:R,debit:b<0?Math.abs(b):0,credit:b>0?b:0,description:`Cierre IVA Descontable período ${E.fromDate} a ${E.toDate}`,line_order:c++}),n+=b}const a=p-n;if(Math.abs(a)<=.01&&h.length===0)throw new Error("El saldo neto de IVA a pagar en el período es cero.");a>.01?h.push({account_id:m,debit:0,credit:a,description:"Salida de Caja/Bancos por Pago de IVA",line_order:c++}):a<-.01&&h.push({account_id:m,debit:Math.abs(a),credit:0,description:"Ingreso a Caja/Bancos por Excedente de IVA / Saldo a Favor",line_order:c++});const e=await window.API.createTransaction({tx_type_id:o,date:D,description:S||`Pago IVA Periodo ${E.fromDate} a ${E.toDate}`,status:"active"},h);closeModal(),showToast(`Comprobante de Egreso ${e.number} creado exitosamente.`,"success"),so()}catch(_){showToast(`Error al registrar pago: ${_.message}`,"error"),I&&(I.disabled=!1,I.innerHTML='<i class="fas fa-check mr-2"></i>Registrar Pago')}}window._openPayRetencionesModal=La;window._savePayRetenciones=Pa;window._openPayIvaModal=Ba;window._savePayIva=Ma;function Xe(t,r,d,C,m){const D=String(t||"").trim(),S=Number(d||0),E=Number(C||0),I=E!==0?Math.round((S-E)/Math.abs(E)*100):0,v=_=>Math.abs(_).toLocaleString("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}),i=I===0?"sin variación significativa respecto al periodo anterior":I>0?`con un incremento del ${I}% respecto al periodo anterior`:`con una disminución del ${Math.abs(I)}% respecto al periodo anterior`,g=m||"el periodo actual";if(D.startsWith("11"))return`Al cierre de ${g}, el rubro "${r}" presenta un saldo de ${v(S)}, ${i}. Corresponde a recursos disponibles en caja y cuentas bancarias de la empresa, valorados al costo histórico. Los recursos en moneda extranjera, de existir, han sido reexpresados a la tasa de cambio representativa del mercado vigente al cierre del periodo.`;if(D.startsWith("12"))return`El rubro "${r}" asciende a ${v(S)} al cierre de ${g}, ${i}. Comprende inversiones en títulos valores y participaciones en otras entidades, registradas al costo de adquisición ajustado por el método de participación o al valor razonable según la política contable vigente.`;if(D.startsWith("13")){const _=S>0&&E>0&&I>20?" Se recomienda revisar la política de provisiones de cartera dado el incremento observado.":"";return`La cartera de "${r}" al cierre de ${g} asciende a ${v(S)}, ${i}. Comprende las obligaciones de clientes y deudores por operaciones comerciales normales. La empresa aplica una política de provisión individual y/o general conforme a las normas contables vigentes.${_}`}return D.startsWith("14")?`Los inventarios de "${r}" presentan un saldo de ${v(S)} al cierre de ${g}, ${i}. El costo se determina por el método de promedio ponderado. El inventario se ha valorado al costo o al valor neto de realización, el que resulte menor, conforme a las políticas contables de la empresa.`:D.startsWith("15")||D.startsWith("16")||D.startsWith("17")?`El rubro "${r}" presenta un saldo de ${v(S)} al cierre de ${g}, ${i}. Los activos se contabilizan al costo histórico menos la depreciación acumulada y las pérdidas por deterioro. La depreciación se calcula por el método de línea recta sobre la vida útil estimada de cada activo.`:D.startsWith("19")?`El saldo de "${r}" al cierre de ${g} asciende a ${v(S)}, ${i}. Comprende activos diferidos, cargos diferidos u otros activos no clasificados en las partidas anteriores. Se amortizan con cargo a resultados durante su vida útil estimada.`:D.startsWith("1")?`El rubro de activos "${r}" presenta un saldo de ${v(S)} al cierre de ${g}, ${i}.`:D.startsWith("21")?`Las obligaciones financieras de "${r}" ascienden a ${v(S)} al cierre de ${g}, ${i}. Corresponden a créditos contratados con entidades financieras para capital de trabajo y/o adquisición de activos. Las tasas de interés y vencimientos están detallados en los documentos soporte de cada obligación.`:D.startsWith("22")||D.startsWith("23")?`Las obligaciones con proveedores y cuentas por pagar de "${r}" ascienden a ${v(S)} al cierre de ${g}, ${i}. Corresponden a compromisos con proveedores de bienes y servicios por operaciones normales de la empresa, contabilizados al valor histórico de la obligación.`:D.startsWith("24")||D.startsWith("25")?`El rubro "${r}" presenta un pasivo de ${v(S)} al cierre de ${g}, ${i}. Comprende impuestos, contribuciones y obligaciones laborales causadas y pendientes de pago conforme a la normativa vigente.`:D.startsWith("27")?`Las diferidas e ingresos anticipados de "${r}" ascienden a ${v(S)} al cierre de ${g}, ${i}. Corresponden a ingresos recibidos por anticipado que se reconocerán en resultados en los periodos futuros conforme se presten los servicios o se entreguen los bienes contratados.`:D.startsWith("2")?`El pasivo "${r}" presenta un saldo de ${v(S)} al cierre de ${g}, ${i}.`:D.startsWith("31")?`El capital social suscrito y pagado de la empresa asciende a ${v(S)} al cierre de ${g}, ${i}. Representa los aportes efectuados por los socios conforme a los estatutos sociales vigentes.`:D.startsWith("33")?`Las reservas de "${r}" ascienden a ${v(S)} al cierre de ${g}, ${i}. Se constituyen conforme a disposiciones legales y estatutarias, y representan recursos apropiados de las utilidades para fines específicos.`:D.startsWith("36")||D.startsWith("37")?`Los resultados acumulados de "${r}" presentan un saldo de ${v(S)} al cierre de ${g}, ${i}. Corresponden a utilidades o pérdidas de ejercicios anteriores pendientes de distribución o aplicación.`:D.startsWith("3")?`El patrimonio "${r}" presenta un saldo de ${v(S)} al cierre de ${g}, ${i}.`:D.startsWith("41")?`Los ingresos operacionales de "${r}" en ${g} ascendieron a ${v(Math.abs(S))}, ${i}. Provienen de la actividad principal del objeto social de la empresa y se reconocen cuando es probable que los beneficios económicos fluyan hacia la entidad y el importe puede medirse con fiabilidad.`:D.startsWith("42")?`Los ingresos no operacionales de "${r}" en ${g} ascendieron a ${v(Math.abs(S))}, ${i}. Corresponden a ingresos obtenidos fuera de la actividad principal, tales como rendimientos financieros, arrendamientos u otros conceptos.`:D.startsWith("4")?`El ingreso "${r}" en ${g} ascendió a ${v(Math.abs(S))}, ${i}.`:D.startsWith("51")?`Los gastos de administración de "${r}" en ${g} ascendieron a ${v(S)}, ${i}. Comprenden todos los desembolsos necesarios para la administración y operación general de la empresa, incluyendo personal, arrendamientos y servicios.`:D.startsWith("52")?`Los gastos de ventas de "${r}" en ${g} ascendieron a ${v(S)}, ${i}. Corresponden a los costos directamente relacionados con la comercialización de los productos o servicios de la empresa.`:D.startsWith("5")?`El gasto "${r}" en ${g} ascendió a ${v(S)}, ${i}.`:D.startsWith("6")?`El costo de ventas de "${r}" en ${g} ascendió a ${v(S)}, ${i}. Comprende el valor de los inventarios vendidos y los costos directos de producción o prestación del servicio durante el periodo.`:D.startsWith("7")?`Los otros gastos de "${r}" en ${g} ascendieron a ${v(S)}, ${i}. Corresponden a gastos no operacionales o de naturaleza especial no clasificados en las categorías anteriores.`:`El rubro "${r}" presenta un saldo de ${v(S)} al cierre de ${g}, ${i}. Ver detalle en los soportes contables del periodo.`}function ro(t,r,d,C,m,D,S){if(!r||r.length===0)return 0;const E=C-24;t.addPage();let I=40;t.setFont("helvetica","bold"),t.setFontSize(10),t.setTextColor(13,33,55),t.text("NOTAS A LOS ESTADOS FINANCIEROS",C/2,I,{align:"center"}),I+=8,t.setFont("helvetica","normal"),t.setFontSize(7.5),t.setTextColor(100,100,100),t.text("(Cifras expresadas en pesos colombianos)",C/2,I,{align:"center"}),I+=14,t.setDrawColor(180,180,180),t.setLineWidth(.4),t.line(d,I,E,I),I+=12;const v=E-d,i=t.internal.pageSize.getHeight();for(const g of r){const _=(g.contenido||g.sugerido||"").trim();if(!_)continue;t.setFont("helvetica","bold"),t.setFontSize(8.5),t.setTextColor(13,33,55);const o=`Nota ${g.nota_num}. ${g.titulo||""}`;I+18>i-30&&(t.addPage(),I=40),t.text(o,d,I),I+=10,t.setFont("helvetica","normal"),t.setFontSize(7.5),t.setTextColor(55,55,55);const k=t.splitTextToSize(_,v);for(const u of k)I+9>i-30&&(t.addPage(),I=40),t.text(u,d,I),I+=9;if(I+=8,g.cuenta_codigo&&m&&D&&S){const u=String(g.cuenta_codigo).split(","),h=Qe(m,D,S,u);h.length>0&&(I+40>i-30&&(t.addPage(),I=40),t.autoTable({startY:I,head:[["Código","Concepto / Cuenta","Saldo Actual","Saldo Anterior","Variación"]],body:h.map(c=>[c.code,c.name,ct(c.now),ct(c.cmp),ct(c.variation)]),theme:"plain",margin:{left:d,right:24},styles:{font:"helvetica",fontSize:6.5,textColor:[70,70,70],cellPadding:2},headStyles:{fillColor:[245,245,245],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:50},1:{cellWidth:260},2:{cellWidth:80,halign:"right"},3:{cellWidth:80,halign:"right"},4:{cellWidth:70,halign:"right"}}}),I=t.lastAutoTable.finalY+12)}}return I}async function Oe(t,r){try{let d=`periodo="${t}"`;return r&&(d+=` && tipo_informe="${r}"`),await pb.listAll("financial_notes",{filter:d,sort:"nota_num"})||[]}catch{return[]}}async function Ra(){var e,l,b,f;const t=Gt();if(!t)return;const r=todayStr(),d=r.slice(0,7),m=`${r.slice(0,4)}-01`,D=await ft(["trial_show_signatures_default","show_signatures_default"],"0"),S=String(D).trim()==="1"||String(D).toLowerCase()==="true";t.innerHTML=`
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
          <input id="fn-periodo-desde" type="month" class="form-input" value="${m}">
        </div>
        <div class="form-group">
          <label class="form-label">Mes Hasta</label>
          <input id="fn-periodo-hasta" type="month" class="form-input" value="${d}">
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
          <input id="fn-show-signatures" type="checkbox" ${S?"checked":""}>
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
    </div>`;let E=[],I={},v={},i=[];const g=()=>{var y,U;const R=((y=document.getElementById("fn-periodo-desde"))==null?void 0:y.value)||"",N=((U=document.getElementById("fn-periodo-hasta"))==null?void 0:U.value)||"";return R===N?R:`${R}_a_${N}`},_=()=>$("#fn-status-msg"),o=(R,N="#6B7280")=>{const y=_();y&&(y.textContent=R,y.style.color=N)},k=R=>{const N=$("#fn-notes-area");if(!N)return;if(!R.length){N.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-file-circle-question mr-2"></i>No hay notas para este periodo. Pulsa <strong>Sincronizar desde informe</strong>.</div>';return}N.innerHTML=R.map((T,P)=>{const z=(T.sugerido||"").trim().length>0,F=T.revisado?'<span class="ml-2 px-2 py-0.5 rounded text-xs font-semibold" style="background:#D1FAE5;color:#065F46">Revisada</span>':'<span class="ml-2 px-2 py-0.5 rounded text-xs font-semibold" style="background:#FEF3C7;color:#92400E">Pendiente</span>';let G="";if(T.cuenta_codigo){const L=String(T.cuenta_codigo).split(","),w=Qe(i,I,v,L);w.length>0&&(G=`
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
                    ${w.map(M=>`
            <tr class="border-b" style="border-color:#F3F4F6">
              <td class="p-2 text-xs font-mono text-gray-500">${s(M.code)}</td>
              <td class="p-2 text-xs text-gray-700">${s(M.name)}</td>
              <td class="p-2 text-xs text-right font-medium" style="color:#0D2137">${s(fmt(M.now))}</td>
              <td class="p-2 text-xs text-right text-gray-500">${s(fmt(M.cmp))}</td>
              <td class="p-2 text-xs text-right font-semibold ${M.variation>=0?"text-emerald-600":"text-rose-600"}">
                ${M.variation>=0?"+":""}${s(fmt(M.variation))}
              </td>
            </tr>
          `).join("")}
                  </tbody>
                </table>
              </div>
            </div>`)}return`<div class="border rounded-xl mb-3 overflow-hidden" style="border-color:#E5E7EB" id="fn-card-${P}">
        <div class="flex items-center gap-3 px-4 py-2 cursor-pointer" style="background:#F9FAFB" onclick="document.getElementById('fn-body-${P}').classList.toggle('hidden')">
          <span class="flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm" style="background:#7C3AED;color:#fff;min-width:2rem">${T.nota_num}</span>
          <span class="font-semibold text-sm flex-1" style="color:#0D2137">${s(T.titulo||"Sin título")}</span>
          ${F}
          <i class="fas fa-chevron-down text-xs" style="color:#9CA3AF"></i>
        </div>
        <div id="fn-body-${P}" class="p-4">
          ${z?`
          <div class="mb-3 p-3 rounded-lg text-xs" style="background:#EFF6FF;border:1px solid #BFDBFE;color:#1E40AF">
            <div class="font-semibold mb-1"><i class="fas fa-wand-magic-sparkles mr-1"></i>Sugerencia automática</div>
            <p style="white-space:pre-line">${s(T.sugerido)}</p>
            <button class="btn btn-xs mt-2" style="background:#DBEAFE;color:#1E40AF;border:none;padding:3px 10px;font-size:11px" onclick="_fnAcceptSuggestion(${P})">
              <i class="fas fa-check mr-1"></i>Usar esta sugerencia
            </button>
          </div>`:""}
          <label class="form-label mb-1">Texto de la revelación (editable)</label>
          <textarea
            id="fn-txt-${P}"
            class="form-input w-full"
            rows="5"
            placeholder="Redacte aquí el texto completo de la nota ${T.nota_num}..."
            oninput="_fnMarkDirty(${P})"
            style="font-size:13px;line-height:1.6;resize:vertical"
          >${s(T.contenido||"")}</textarea>
          ${G}
          <div class="flex gap-2 mt-2 justify-end">
            ${z?"":`<button class="btn btn-xs" style="background:#F0FDF4;color:#166534;border:1px solid #BBF7D0" onclick="_fnSuggestOne(${P})">
              <i class="fas fa-wand-magic-sparkles mr-1"></i>Sugerir
            </button>`}
            <button class="btn btn-xs" style="background:#EFF6FF;color:#1E40AF;border:1px solid #BFDBFE" onclick="_fnSaveOne(${P})">
              <i class="fas fa-floppy-disk mr-1"></i>Guardar nota
            </button>
          </div>
        </div>
      </div>`}).join("");const y=$("#btn-fn-suggest-all"),U=$("#btn-fn-save-all"),H=$("#btn-fn-pdf");y&&(y.disabled=!1),U&&(U.disabled=!1),H&&(H.disabled=!1)},u=async()=>{var H,T;const R=(H=document.getElementById("fn-periodo-desde"))==null?void 0:H.value,N=(T=document.getElementById("fn-periodo-hasta"))==null?void 0:T.value;if(!R||!N)return showToast("Selecciona el lapso de tiempo.","warning");if(R>N)return showToast("La fecha Desde no puede ser posterior a Hasta.","warning");const y=g();o("Generando informe y extrayendo notas…","#D97706");const U=$("#fn-notes-area");U&&(U.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Procesando informe...</div>');try{const{accounts:P}=await ye(),{transactions:z,txLines:A}=await Ge(),F=Number(N.slice(0,4)),G=Number(N.slice(5,7)),L=new Date(F,G,0),w=`${L.getFullYear()}-${String(L.getMonth()+1).padStart(2,"0")}-${String(L.getDate()).padStart(2,"0")}`,V=Number(R.slice(0,4)),M=Number(R.slice(5,7)),B=M===1?`${V-1}-12`:`${V}-${String(M-1).padStart(2,"0")}`,O=new Date(Number(B.slice(0,4)),Number(B.slice(5,7)),0),K=`${O.getFullYear()}-${String(O.getMonth()+1).padStart(2,"0")}-${String(O.getDate()).padStart(2,"0")}`,rt=at=>{const it=Object.fromEntries(z.map(pt=>[pt.id,pt])),xt=Object.fromEntries(P.map(pt=>[pt.id,0]));for(const pt of A){const mt=it[pt.tx_id];!mt||mt.status!=="active"||!mt.date||String(mt.date)>at||(xt[pt.account_id]=Number(xt[pt.account_id]||0)+Number(pt.debit||0)-Number(pt.credit||0))}return xt},st=rt(w),ut=rt(K);i=P,I=st,v=ut;const X=[{notaNum:3.1,titulo:"Efectivo o Equivalente al Efectivo",prefixes:["11"]},{notaNum:3.2,titulo:"Cuentas Comerciales y Otras Cuentas por Cobrar",prefixes:["12","13"]},{notaNum:3.3,titulo:"Inventarios",prefixes:["14"]},{notaNum:3.4,titulo:"Propiedades, Planta y Equipo / Otros Activos",prefixes:["15","16","17","18","19"]},{notaNum:3.5,titulo:"Cuentas por Pagar y Obligaciones Financieras",prefixes:["21","22","23"]},{notaNum:3.6,titulo:"Otros Pasivos no Financieros",prefixes:["24","25","26","27","28","29"]},{notaNum:3.7,titulo:"Patrimonio",prefixes:["3"]},{notaNum:4,titulo:"Ingresos por Actividades Ordinarias",prefixes:["4"]},{notaNum:5,titulo:"Costos y Gastos Operacionales",prefixes:["5","6","7"]}],ot=.01,W=await Oe(y),j=new Map(W.map(at=>[Number(at.nota_num),at])),q=[],x=j.get(1),Y=x?x.contenido:await bo(_a,y),J=x?x.sugerido:Y;q.push({nota_num:1,titulo:"Información General",cuenta_codigo:"",saldoNow:0,saldoCmp:0,contenido:Y,sugerido:J,revisado:x?x.revisado:!1,_id:x?x.id:null,_dirty:!1});const Z=j.get(2),et=Z?Z.contenido:await bo(wa,y),tt=Z?Z.sugerido:et;q.push({nota_num:2,titulo:"Políticas Contables Significativas",cuenta_codigo:"",saldoNow:0,saldoCmp:0,contenido:et,sugerido:tt,revisado:Z?Z.revisado:!1,_id:Z?Z.id:null,_dirty:!1});for(const at of X){let it=0,xt=0;for(const gt of P){const Wt=String(gt.code||"");at.prefixes.some(Jt=>Wt.startsWith(Jt))&&(it+=Number(st[gt.id]||0),xt+=Number(ut[gt.id]||0))}if(Math.abs(it)<ot&&Math.abs(xt)<ot)continue;const pt=at.prefixes[0].charAt(0);let mt=it,Rt=xt;(pt==="2"||pt==="3"||pt==="4")&&(mt=-it,Rt=-xt);const At=j.get(at.notaNum),St=At?At.sugerido:Xe(at.prefixes[0],at.titulo,mt,Rt,y);q.push({nota_num:at.notaNum,titulo:at.titulo,cuenta_codigo:at.prefixes.join(","),saldoNow:mt,saldoCmp:Rt,contenido:At?At.contenido:"",sugerido:St,revisado:At?At.revisado:!1,_id:At?At.id:null,_dirty:!1})}E=q.sort((at,it)=>at.nota_num-it.nota_num),k(E),o(`${E.length} notas cargadas. Periodo: ${y}`,"#059669")}catch(P){o(`Error: ${P.message}`,"#EF4444"),U&&(U.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(P.message)}</div>`)}},h=async R=>{const N=E[R];if(!N)return;const y=Number(N.nota_num)>=4?"ER":"ESF",U=g(),H=$(`#fn-txt-${R}`),T=H?H.value:N.contenido;try{const P={periodo:U,nota_num:N.nota_num,tipo_informe:y,titulo:N.titulo,cuenta_codigo:N.cuenta_codigo||"",contenido:T,sugerido:N.sugerido||"",revisado:!0},z=sessionStorage.getItem("user_id")||"";z&&(P.updated_by=z);let A;N._id?A=await pb.update("financial_notes",N._id,P):(A=await pb.create("financial_notes",P),E[R]._id=A.id),E[R].contenido=T,E[R].revisado=!0,E[R]._dirty=!1;const F=$(`#fn-card-${R}`);if(F){const G=F.querySelector("span.ml-2");G&&(G.textContent="Revisada",G.style.background="#D1FAE5",G.style.color="#065F46")}showToast(`Nota ${N.nota_num} guardada correctamente.`,"success"),o(`Nota ${N.nota_num} guardada. ${new Date().toLocaleTimeString("es-CO")}`,"#059669")}catch(P){showToast(`Error al guardar nota ${N.nota_num}: ${P.message}`,"error")}},c=R=>{const N=E[R];if(!N)return;const y=g(),U=Xe(N.cuenta_codigo||"",N.titulo,N.saldoNow||0,N.saldoCmp||0,y);E[R].sugerido=U,k(E)},p=()=>{const R=g();for(let N=0;N<E.length;N++){const y=E[N];E[N].sugerido=Xe(y.cuenta_codigo||"",y.titulo,y.saldoNow||0,y.saldoCmp||0,R),E[N].contenido||(E[N].contenido=E[N].sugerido)}k(E),o("Sugerencias generadas. Revise y ajuste cada nota antes de guardar.","#D97706")},n=async()=>{if(!E.length)return showToast("No hay notas para guardar.","warning");for(let y=0;y<E.length;y++){const U=$(`#fn-txt-${y}`);U&&(E[y].contenido=U.value)}o("Guardando todas las notas…","#D97706");let R=0,N=0;for(let y=0;y<E.length;y++)try{await h(y),R++}catch{N++}N===0?(o(`${R} notas guardadas correctamente.`,"#059669"),showToast(`${R} notas guardadas.`,"success")):(o(`${R} guardadas, ${N} errores.`,"#EF4444"),showToast(`${N} errores al guardar.`,"error"))},a=async()=>{var B,O;const R=re();if(!R)return;const N=(B=document.getElementById("fn-periodo-desde"))==null?void 0:B.value,y=(O=document.getElementById("fn-periodo-hasta"))==null?void 0:O.value;if(!N||!y)return showToast("Selecciona el lapso de tiempo.","warning");const U=g(),H=await Oe(U);if(!H.length)return showToast("No hay notas guardadas para este periodo.","warning");const T=await Kt(),P=new R({orientation:"portrait",unit:"pt",format:"letter"}),z=P.internal.pageSize.getWidth(),A=24;if(le(P,T,{title:"Notas a los Estados Financieros",subtitles:[`Periodo: ${U}`]}),!i.length||!Object.keys(I).length){const{accounts:K}=await ye(),{transactions:rt,txLines:st}=await Ge(),ut=Number(y.slice(0,4)),X=Number(y.slice(5,7)),ot=new Date(ut,X,0),W=`${ot.getFullYear()}-${String(ot.getMonth()+1).padStart(2,"0")}-${String(ot.getDate()).padStart(2,"0")}`,j=Number(N.slice(0,4)),q=Number(N.slice(5,7)),x=q===1?`${j-1}-12`:`${j}-${String(q-1).padStart(2,"0")}`,Y=new Date(Number(x.slice(0,4)),Number(x.slice(5,7)),0),J=`${Y.getFullYear()}-${String(Y.getMonth()+1).padStart(2,"0")}-${String(Y.getDate()).padStart(2,"0")}`,Z=et=>{const tt=Object.fromEntries(rt.map(it=>[it.id,it])),at=Object.fromEntries(K.map(it=>[it.id,0]));for(const it of st){const xt=tt[it.tx_id];!xt||xt.status!=="active"||!xt.date||String(xt.date)>et||(at[it.account_id]=Number(at[it.account_id]||0)+Number(it.debit||0)-Number(it.credit||0))}return at};i=K,I=Z(W),v=Z(J)}let F=72;const G=z-24,L=P.internal.pageSize.getHeight(),w=G-A;P.setFont("helvetica","bold"),P.setFontSize(9),P.setTextColor(13,33,55),P.text("(Cifras expresadas en pesos colombianos)",z/2,F,{align:"center"}),F+=12,P.setDrawColor(180,180,180),P.setLineWidth(.4),P.line(A,F,G,F),F+=14;for(const K of H){const rt=(K.contenido||K.sugerido||"").trim();if(!rt)continue;F+20>L-30&&(P.addPage(),F=40),P.setFont("helvetica","bold"),P.setFontSize(8.5),P.setTextColor(13,33,55),P.text(`Nota ${K.nota_num}. ${K.titulo||""}`,A,F),F+=11,P.setFont("helvetica","normal"),P.setFontSize(7.5),P.setTextColor(55,55,55);const st=P.splitTextToSize(rt,w);for(const ut of st)F+9>L-30&&(P.addPage(),F=40),P.text(ut,A,F),F+=9;if(F+=8,K.cuenta_codigo&&i&&I&&v){const ut=String(K.cuenta_codigo).split(","),X=Qe(i,I,v,ut);X.length>0&&(F+40>L-30&&(P.addPage(),F=40),P.autoTable({startY:F,head:[["Código","Concepto / Cuenta","Saldo Actual","Saldo Anterior","Variación"]],body:X.map(ot=>[ot.code,ot.name,ct(ot.now),ct(ot.cmp),ct(ot.variation)]),theme:"plain",margin:{left:A,right:24},styles:{font:"helvetica",fontSize:6.5,textColor:[70,70,70],cellPadding:2},headStyles:{fillColor:[245,245,245],textColor:[13,33,55],fontStyle:"bold",fontSize:6.7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:50},1:{cellWidth:260},2:{cellWidth:80,halign:"right"},3:{cellWidth:80,halign:"right"},4:{cellWidth:70,halign:"right"}}}),F=P.lastAutoTable.finalY+12)}}getCheckVal("fn-show-signatures")&&(F=await Ie(P,F));const M=P.internal.getNumberOfPages();for(let K=1;K<=M;K++)P.setPage(K),te(P,K);P.save(`notas_estados_financieros_${U}.pdf`),showToast("PDF de notas generado correctamente.","success")};window._fnMarkDirty=R=>{E[R]&&(E[R]._dirty=!0)},window._fnAcceptSuggestion=R=>{const N=E[R];if(!N)return;const y=$(`#fn-txt-${R}`);y&&(y.value=N.sugerido||""),E[R].contenido=N.sugerido||"",E[R]._dirty=!0,showToast("Sugerencia aceptada. Recuerda guardar.","info")},window._fnSuggestOne=R=>c(R),window._fnSaveOne=R=>h(R),(e=$("#btn-fn-sync"))==null||e.addEventListener("click",u),(l=$("#btn-fn-suggest-all"))==null||l.addEventListener("click",p),(b=$("#btn-fn-save-all"))==null||b.addEventListener("click",n),(f=$("#btn-fn-pdf"))==null||f.addEventListener("click",a)}window._drawNotesInPdf=ro;window._loadFinancialNotes=Oe;async function Oa(){var u,h,c,p,n,a,e;const t=Gt();if(!t)return;const r=todayStr(),d=r.slice(0,7)+"-01";let C=[],m=null,D=[],S="accounting";t.innerHTML=`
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
          <input id="ca-date-from" type="date" class="form-input w-full" value="${d}">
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
    </div>`;const E=$("#ca-voucher-select-btn"),I=$("#ca-voucher-dropdown");E&&I&&(E.addEventListener("click",l=>{l.stopPropagation(),I.classList.toggle("hidden")}),document.addEventListener("click",l=>{!I.contains(l.target)&&!E.contains(l.target)&&I.classList.add("hidden")})),(u=$("#ca-show-all-tx"))==null||u.addEventListener("change",l=>{const b=l.target.checked;m&&(m.showAll=b);const f=$("#ca-results");C.length&&m&&f&&_(f,m.dateFrom,m.dateTo)});try{D=await pb.listAll("transaction_types",{sort:"prefix",ignoreBranch:!0}),v(D)}catch(l){const b=$("#ca-selected-count");b&&(b.textContent="Error"),showToast("Error cargando tipos de comprobante: "+l.message,"error")}function v(l){const b=$("#ca-voucher-list");if(b){if(!l.length){b.innerHTML='<div class="text-center py-2 text-xs text-gray-400">No se encontraron comprobantes</div>';return}b.innerHTML=l.map(f=>`
      <label class="flex items-center gap-2 px-1 py-1 hover:bg-gray-50 rounded cursor-pointer text-xs select-none ca-voucher-item-label">
        <input type="checkbox" class="ca-voucher-item rounded border-gray-300 text-blue-600 focus:ring-blue-500" value="${s(f.id)}" data-prefix="${s(f.prefix)}" data-name="${s(f.name)}" checked style="width:14px; height:14px;">
        <span class="font-mono font-semibold text-blue-800">${s(f.prefix)}</span>
        <span class="text-gray-600 truncate">— ${s(f.name)}</span>
      </label>
    `).join(""),b.querySelectorAll(".ca-voucher-item").forEach(f=>{f.addEventListener("change",i)}),i()}}function i(){const l=document.querySelectorAll(".ca-voucher-item"),b=Array.from(l).filter(N=>N.checked),f=$("#ca-voucher-select-label"),R=$("#ca-selected-count");if(!(!f||!R))if(R.textContent=`${b.length}/${l.length}`,b.length===0)f.textContent="Ninguno seleccionado",f.style.color="#EF4444";else if(b.length===l.length)f.textContent="Todos los comprobantes",f.style.color="#374151";else if(b.length<=3){const N=b.map(y=>y.getAttribute("data-prefix")).join(", ");f.textContent=N,f.style.color="#7C3AED"}else f.textContent=`${b.length} seleccionados`,f.style.color="#7C3AED"}(h=$("#ca-btn-select-all"))==null||h.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation(),document.querySelectorAll(".ca-voucher-item").forEach(b=>b.checked=!0),i()}),(c=$("#ca-btn-deselect-all"))==null||c.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation(),document.querySelectorAll(".ca-voucher-item").forEach(b=>b.checked=!1),i()}),(p=$("#ca-voucher-search"))==null||p.addEventListener("input",l=>{const b=l.target.value.toLowerCase();document.querySelectorAll(".ca-voucher-item-label").forEach(f=>{f.textContent.toLowerCase().includes(b)?f.style.display="flex":f.style.display="none"})});const g=async()=>{var U,H,T,P,z,A;const l=((U=$("#ca-date-from"))==null?void 0:U.value)||"",b=((H=$("#ca-date-to"))==null?void 0:H.value)||"",f=$("#ca-results");if(!f)return;if(!l)return showToast("Selecciona la fecha de inicio.","warning");if(!b)return showToast("Selecciona la fecha de corte.","warning");if(l>b)return showToast("La fecha inicio no puede ser mayor a la de corte.","warning");const R=document.querySelectorAll(".ca-voucher-item:checked"),N=Array.from(R).map(F=>F.value);if(N.length===0)return showToast("Selecciona al menos un comprobante para auditar.","warning");const y=((T=$("#ca-show-all-tx"))==null?void 0:T.checked)||!1;m={dateFrom:l,dateTo:b,showAll:y},f.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando comprobantes y detalles comerciales...</div>';try{const F=new Map(D.filter(nt=>N.includes(nt.id)).map(nt=>[nt.id,nt]));let G=`date>="${l}" && date<="${b}"`;if(N.length<D.length){const nt=N.map(bt=>`tx_type_id="${pb.escapeFilterValue(bt)}"`).join(" || ");G+=` && (${nt})`}const L=await pb.listAll("transactions",{filter:G,sort:"number",ignoreBranch:!0,expand:"third_party_id"});if(!L.length){f.innerHTML='<div class="p-10 text-center" style="color:#9CA3AF"><i class="fas fa-inbox" style="font-size:2rem"></i><p class="mt-2">No se encontraron comprobantes en el período seleccionado con los filtros aplicados.</p></div>',$("#btn-ca-pdf").disabled=!0,$("#btn-ca-excel").disabled=!0;return}const[w,V,M,B,O]=await Promise.all([pb.listAll("warehouses",{ignoreBranch:!0}),pb.listAll("purchase_invoices",{filter:`date>="${l}" && date<="${b}" && status!="voided" && status!="cancelled"`,ignoreBranch:!0}),pb.listAll("invoices",{filter:`date>="${l}" && date<="${b}" && status!="voided" && status!="cancelled"`,ignoreBranch:!0}),pb.listAll("support_documents",{filter:`date>="${l}" && date<="${b}" && status!="voided" && status!="cancelled"`,ignoreBranch:!0}).catch(()=>[]),pb.listAll("third_parties",{ignoreBranch:!0}).catch(()=>[])]),K=new Map;for(const nt of O)nt!=null&&nt.id&&K.set(nt.id,nt);for(const nt of L){const bt=(P=nt.expand)==null?void 0:P.third_party_id;bt!=null&&bt.id&&!K.has(bt.id)&&K.set(bt.id,bt)}const rt=nt=>{const bt=String(nt||"").trim();if(!bt||/^[a-z0-9]{15}$/.test(bt))return{name:"",doc:""};const Lt=bt.match(/^([0-9.\-]+)\s*-\s*(.+)$/);return Lt?{doc:Lt[1].trim(),name:Lt[2].trim()}:{name:bt,doc:""}},st=(nt,bt)=>{const Lt=String(nt||"").trim();if(Lt&&K.has(Lt)){const Zt=K.get(Lt);return{name:String(Zt.name||"").trim(),doc:String(Zt.doc_number||"").trim()}}if(bt){const Zt=rt(bt);if(Zt.name)return Zt}return Lt?rt(Lt):{name:"",doc:""}},ut=new Set,X=new Set;for(const nt of B)nt.status==="voided"||nt.status==="cancelled"||(nt.tx_id&&ut.add(nt.tx_id),nt.number&&X.add(`${nt.tx_type_id||""}_${nt.number}`));const ot=new Map;for(const nt of w)ot.set(nt.id,nt.name);const W=new Map,j=new Map;for(const nt of V)if(!(nt.status==="voided"||nt.status==="cancelled")){if(nt.tx_id){const bt=W.get(nt.tx_id);bt?bt.number!==bt.tx_number&&nt.number===nt.tx_number&&W.set(nt.tx_id,nt):W.set(nt.tx_id,nt)}if(nt.number){const bt=`${nt.tx_type_id||""}_${nt.number}`;j.set(bt,nt)}}const q=new Map,x=new Map,Y=new Map,J=new Map,Z=nt=>{if(!(!nt||nt.status==="voided"||nt.status==="cancelled")){if(nt.id&&J.set(nt.id,nt),nt.tx_id){const bt=q.get(nt.tx_id);bt?bt.number!==bt.tx_number&&nt.number===nt.tx_number&&q.set(nt.tx_id,nt):q.set(nt.tx_id,nt)}if(nt.number){const bt=`${nt.tx_type_id||""}_${nt.number}`;x.set(bt,nt),Y.set(String(nt.number).trim().toUpperCase(),nt)}}};for(const nt of M)Z(nt);const et=new Map;for(const nt of L){const bt=nt.tx_type_id||"__SIN_TIPO__";(F.has(bt)||bt==="__SIN_TIPO__")&&(et.has(bt)||et.set(bt,[]),et.get(bt).push(nt))}const tt=L.map(nt=>nt.id),at=new Map,it=new Map,xt=new Map,pt=new Map,mt=new Map,Rt=new Map,At=new Map,St=new Map,gt=new Map,Wt=new Map,Jt=new Set,Qt=new Set,ht=50;for(let nt=0;nt<tt.length;nt+=ht){const Lt=tt.slice(nt,nt+ht).map(Zt=>`tx_id="${pb.escapeFilterValue(Zt)}"`).join(" || ");try{const Zt=await pb.listAll("tx_lines",{filter:Lt,ignoreBranch:!0,expand:"account_id"});for(const vt of Zt){at.has(vt.tx_id)||at.set(vt.tx_id,{debit:0,credit:0});const wt=at.get(vt.tx_id);wt.debit+=Number(vt.debit||0),wt.credit+=Number(vt.credit||0);const Nt=String(vt.third_party_id||"").trim();Nt&&!Wt.has(vt.tx_id)&&Wt.set(vt.tx_id,Nt);const Tt=((A=(z=vt.expand)==null?void 0:z.account_id)==null?void 0:A.code)||"",qt=Math.abs((vt.debit||0)-(vt.credit||0));if((Tt.startsWith("1305")||Tt.startsWith("2805")||Tt.startsWith("41")||Tt.startsWith("42"))&&Jt.add(vt.tx_id),(Tt.startsWith("22")||Tt.startsWith("2335")||Tt.startsWith("25")||Tt.startsWith("5"))&&Qt.add(vt.tx_id),Tt.startsWith("24")&&it.set(vt.tx_id,(it.get(vt.tx_id)||0)+qt),(Tt.startsWith("61")||Tt.startsWith("6"))&&Rt.set(vt.tx_id,(Rt.get(vt.tx_id)||0)+Number(vt.debit||0)),Tt.startsWith("4")){const dt=Number(vt.credit||0)-Number(vt.debit||0);At.set(vt.tx_id,(At.get(vt.tx_id)||0)+dt)}(Tt.startsWith("2365")||Tt.startsWith("135515")||Tt.startsWith("1355")&&!Tt.startsWith("135517")&&!Tt.startsWith("135518"))&&xt.set(vt.tx_id,(xt.get(vt.tx_id)||0)+qt),(Tt.startsWith("2368")||Tt.startsWith("135518"))&&pt.set(vt.tx_id,(pt.get(vt.tx_id)||0)+qt),(Tt.startsWith("2367")||Tt.startsWith("135517"))&&mt.set(vt.tx_id,(mt.get(vt.tx_id)||0)+qt);const Ht=(vt.cross_doc_ref||"").trim();if(Ht){St.has(vt.tx_id)||St.set(vt.tx_id,Ht);const dt=gt.get(vt.tx_id)||[];dt.includes(Ht)||(dt.push(Ht),gt.set(vt.tx_id,dt))}}}catch{}}const Ct=new Set,pe=new Set;for(const nt of L){const bt=[...gt.get(nt.id)||[]],Lt=String(nt.cross_number||"").trim();Lt&&!bt.includes(Lt)&&bt.push(Lt);for(const Zt of bt){const vt=Zt.toUpperCase();vt&&!Y.has(vt)&&Ct.add(Zt)}}for(const nt of M){const bt=String(nt.parent_invoice_id||"").trim();bt&&!J.has(bt)&&pe.add(bt)}if(Ct.size>0){const nt=Array.from(Ct);for(let bt=0;bt<nt.length;bt+=40){const Zt=nt.slice(bt,bt+40).map(vt=>`number="${pb.escapeFilterValue(vt)}"`).join(" || ");try{const vt=await pb.listAll("invoices",{filter:`(${Zt}) && status!="voided" && status!="cancelled"`,ignoreBranch:!0});for(const wt of vt)Z(wt)}catch{}}}if(pe.size>0){const nt=Array.from(pe);for(let bt=0;bt<nt.length;bt+=40){const Zt=nt.slice(bt,bt+40).map(vt=>`id="${pb.escapeFilterValue(vt)}"`).join(" || ");try{const vt=await pb.listAll("invoices",{filter:`(${Zt}) && status!="voided" && status!="cancelled"`,ignoreBranch:!0});for(const wt of vt)Z(wt)}catch{}}}const xe=nt=>{if(!nt)return{name:"",doc:""};if(nt.seller_id){const bt=st(nt.seller_id);if(bt.name)return bt}if(nt.parent_invoice_id&&J.has(nt.parent_invoice_id)){const bt=J.get(nt.parent_invoice_id);if(bt!=null&&bt.seller_id){const Lt=st(bt.seller_id);if(Lt.name)return Lt}}if(nt.customer_id&&K.has(nt.customer_id)){const bt=K.get(nt.customer_id);if(bt!=null&&bt.advisor||bt!=null&&bt.advisor_name){const Lt=st(bt.advisor,bt.advisor_name);if(Lt.name)return Lt}}return{name:"",doc:""}},ce=nt=>{if(!nt)return null;const bt=nt.split("-"),Lt=parseInt(bt[bt.length-1],10);return Number.isNaN(Lt)?null:Lt};C=[];for(const[nt,bt]of et){const Lt=F.get(nt),Zt=(Lt==null?void 0:Lt.prefix)||nt,vt=(Lt==null?void 0:Lt.name)||"(Sin nombre)",wt=bt.map(dt=>{var co;const yt=ce(dt.number||""),Ot=at.get(dt.id)||{debit:0,credit:0},de=Math.abs(Ot.debit-Ot.credit),ae=Ot.debit>0||Ot.credit>0,Ft=Wt.get(dt.id)||"",lt=((co=dt.expand)==null?void 0:co.third_party_id)||(dt.third_party_id?K.get(dt.third_party_id):null)||(Ft?K.get(Ft):null),_t=lt?lt.name:"",Ut=lt?lt.doc_number:"",Vt=lt?lt.city:"",Dt=lt?lt.resp?Array.isArray(lt.resp)?lt.resp.join(","):String(lt.resp):lt.rf||"":"";let Et=null;if(dt.id&&W.has(dt.id)){const Yt=W.get(dt.id);Yt&&(!Yt.number||!dt.number||Yt.number===dt.number||Yt.tx_number===dt.number)&&(Et=Yt)}if(!Et){const Yt=j.get(`${dt.tx_type_id||""}_${dt.number}`);Yt&&Yt.status!=="voided"&&Yt.status!=="cancelled"&&(Et=Yt)}const jt=dt.id&&ut.has(dt.id)||X.has(`${dt.tx_type_id||""}_${dt.number}`)||dt.cross_type==="support_documents";let It=null;if(dt.id&&q.has(dt.id)){const Yt=q.get(dt.id);Yt&&(!Yt.number||!dt.number||Yt.number===dt.number||Yt.tx_number===dt.number)&&(It=Yt)}if(!It){const Yt=x.get(`${dt.tx_type_id||""}_${dt.number}`);Yt&&Yt.status!=="voided"&&Yt.status!=="cancelled"&&(It=Yt)}let kt="",ee="";if(!Et&&!jt){if(It){const we=xe(It);kt=we.name,ee=we.doc}if(!kt){const we=[...gt.get(dt.id)||[]],Pe=String(dt.cross_number||"").trim();Pe&&!we.includes(Pe)&&we.push(Pe);for(const ra of we){const po=Y.get(ra.toUpperCase());if(po){const Ke=xe(po);if(Ke.name){kt=Ke.name,ee=Ke.doc;break}}}}const Yt=Qt.has(dt.id)&&!Jt.has(dt.id)&&!It;if(!kt&&lt&&!Yt&&(lt.advisor||lt.advisor_name)){const we=st(lt.advisor,lt.advisor_name);kt=we.name,ee=we.doc}}const be=kt?ee?`${ee} - ${kt}`:kt:"",me=it.get(dt.id)||0,Ce=xt.get(dt.id)||0,zt=pt.get(dt.id)||0,_e=mt.get(dt.id)||0,Ee=Ce+zt+_e,Se=St.get(dt.id)||"";let Te="",Xt=0,se=0,ie=0,De=0,ge=0,ue=0,We=0,Ye="",Le=dt.date||"",He="",oa="",Je=0,aa=0,sa=0,na=0,Fe=0,lo=0;if(Et)Te=Et.supplier_ref||Se||"",Xt=Number(Et.subtotal||0),se=Et.iva_total!==void 0&&Et.iva_total!==null&&Number(Et.iva_total)>0?Number(Et.iva_total):me,ie=Ce,De=zt,ge=Ee||Number(Et.ret_total||0),ue=Et.total!==void 0&&Et.total!==null&&Number(Et.total)>0?Number(Et.total):Xt+se,Xt===0&&ue>0&&(Xt=Math.max(0,ue-se)),We=ue-ge,Ye=ot.get(Et.warehouse_id)||"",Le=Et.due_date||dt.date||"",He=Se||Te,Je=Et.payment_days||0,Fe=Et.discount_amount||0;else if(It)Xt=Number(It.subtotal||0),se=It.iva_total!==void 0&&It.iva_total!==null&&Number(It.iva_total)>0?Number(It.iva_total):It.tax_amount!==void 0&&It.tax_amount!==null&&Number(It.tax_amount)>0?Number(It.tax_amount):me,ie=Ce,De=zt,ge=Ee||Number(It.ret_total||0),ue=It.total!==void 0&&It.total!==null&&Number(It.total)>0?Number(It.total):Xt+se,Xt===0&&ue>0&&(Xt=Math.max(0,ue-se)),We=ue-ge,Ye=ot.get(It.warehouse_id)||"",Le=It.due_date||dt.date||"",He=Se,Je=It.payment_days||0,Fe=It.discount_amount||0;else{se=me,ie=Ce,De=zt,ge=Ee;const Yt=At.get(dt.id)||0,we=Rt.get(dt.id)||0;Yt>0?(Xt=Yt,ue=Xt+se):(ue=Ot.debit>0?Math.max(0,Ot.debit-we):Ot.credit,Xt=Math.max(0,ue-se)),We=ue-ge,Te=Se||"",He=Se||""}Fe>0&&(lo=Xt+Fe>0?Math.round(Fe/(Xt+Fe)*100):0);let io=0;if(dt.date&&Le)try{const Yt=new Date(dt.date.slice(0,10)),Pe=new Date(Le.slice(0,10)).getTime()-Yt.getTime();io=Math.max(0,Math.floor(Pe/(1e3*60*60*24)))}catch{}return{id:dt.id,number:dt.number||"—",consec:yt,date:dt.date||"",status:dt.status||"",description:dt.description||"",debit:Ot.debit,credit:Ot.credit,diff:de,balanced:de<.01,hasLines:ae,thirdPartyName:_t,thirdPartyDoc:Ut,thirdPartyCity:Vt,thirdPartyResp:Dt,advisorName:kt,advisorDoc:ee,advisorTooltip:be,extRef:Te,subtotal:Xt,iva:se,retefuente:ie,reteica:De,retenciones:ge,total:ue,neto:We,warehouseName:Ye,dueDate:Le,affects:He,affectedBy:oa,paymentDays:Je,vrIco:aa,vrIbua:sa,vrIcui:na,desctoFinanciero:Fe,desctoPct:lo,dias:io}}).sort((dt,yt)=>dt.consec!==null&&yt.consec!==null?dt.consec-yt.consec:(dt.number||"").localeCompare(yt.number||"")),Nt=wt.map(dt=>dt.consec).filter(dt=>dt!==null),Tt=[];if(Nt.length>=2){const dt=Nt[0],yt=Nt[Nt.length-1],Ot=new Set(Nt);for(let de=dt;de<=yt;de++)Ot.has(de)||Tt.push(de)}const qt=wt.filter(dt=>!dt.balanced||!dt.hasLines),Ht=wt.filter(dt=>dt.status==="draft");C.push({typeId:nt,prefix:Zt,name:vt,rows:wt,gaps:Tt,imbalanced:qt,drafts:Ht,totalDocs:wt.length,balanced:wt.filter(dt=>dt.balanced&&dt.hasLines&&dt.status==="active").length,minNum:Nt.length?Nt[0]:null,maxNum:Nt.length?Nt[Nt.length-1]:null})}C.sort((nt,bt)=>nt.prefix.localeCompare(bt.prefix)),_(f,l,b),$("#btn-ca-pdf").disabled=!1,$("#btn-ca-excel").disabled=!1}catch(F){f.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(F.message)}</div>`,$("#btn-ca-pdf").disabled=!0,$("#btn-ca-excel").disabled=!0}};window._caApproveTx=async(l,b)=>{if(!requireRole("superadmin","administrador","admin","contador"))return showToast("No tienes permisos adecuados para aprobar transacciones (requiere Superadmin, Administrador o Contador).","error");confirmDialog("Aprobar transacción",`¿Confirmas aprobar la transacción <strong>${s(b)}</strong>? Quedará <strong>Activa</strong> y se reflejará en los reportes contables.`,async()=>{try{await API.approveTx(l),showToast(`Transacción ${b} aprobada exitosamente.`,"success"),await g()}catch(f){showToast(f.message,"error")}})};function _(l,b,f){var G,L,w;const R=C.length,N=C.reduce((V,M)=>V+M.totalDocs,0),y=C.reduce((V,M)=>V+M.gaps.length,0),U=C.reduce((V,M)=>V+M.imbalanced.length,0),H=C.reduce((V,M)=>V+M.drafts.length,0),T=C.some(V=>V.gaps.length||V.imbalanced.length||V.drafts.length),P=(m==null?void 0:m.showAll)??(((G=$("#ca-show-all-tx"))==null?void 0:G.checked)||!1),z=`
      <div class="flex mb-4 p-1 bg-gray-100 rounded-xl" style="max-width: 420px; border: 1px solid #E5E7EB;">
        <button id="ca-tab-accounting" class="flex-1 py-1.5 px-3 rounded-lg font-semibold text-xs transition-all focus:outline-none ${S==="accounting"?"bg-white text-blue-900 shadow-sm border border-gray-200":"text-gray-500 hover:text-gray-900 border border-transparent"}">
          <i class="fas fa-calculator mr-1"></i>Auditoría Contable
        </button>
        <button id="ca-tab-commercial" class="flex-1 py-1.5 px-3 rounded-lg font-semibold text-xs transition-all focus:outline-none ${S==="commercial"?"bg-white text-blue-900 shadow-sm border border-gray-200":"text-gray-500 hover:text-gray-900 border border-transparent"}">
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
          <p class="text-2xl font-bold mt-1" style="color:#7C3AED">${N}</p>
        </div>
        <div class="rounded-xl border p-3 text-center" style="border-color:${y?"#FED7AA":"#BBF7D0"};background:${y?"#FFF7ED":"#F0FDF4"}">
          <p class="text-xs" style="color:#6B7280">Faltantes en secuencia</p>
          <p class="text-2xl font-bold mt-1" style="color:${y?"#D97706":"#16A34A"}">${y}</p>
        </div>
        <div class="rounded-xl border p-3 text-center" style="border-color:${H?"#FEF3C7":"#BBF7D0"};background:${H?"#FFFBEB":"#F0FDF4"}">
          <p class="text-xs" style="color:#6B7280">Pendientes de aprobación</p>
          <p class="text-2xl font-bold mt-1" style="color:${H?"#D97706":"#16A34A"}">${H}</p>
        </div>
        <div class="rounded-xl border p-3 text-center" style="border-color:${U?"#FECDD3":"#BBF7D0"};background:${U?"#FFF1F2":"#F0FDF4"}">
          <p class="text-xs" style="color:#6B7280">Con descuadre</p>
          <p class="text-2xl font-bold mt-1" style="color:${U?"#DC2626":"#16A34A"}">${U}</p>
        </div>
      </div>`,F=C.map(V=>{const M=V.gaps.length>0||V.imbalanced.length>0||V.drafts.length>0,B=M?V.imbalanced.length?"#DC2626":"#D97706":"#16A34A",O=M?V.imbalanced.length?"fa-triangle-exclamation":"fa-circle-exclamation":"fa-check-circle",K=[];let rt=[];if(P)rt=V.rows;else{const W=new Set;for(const j of V.imbalanced)rt.push(j),W.add(j.id);for(const j of V.drafts)W.has(j.id)||(rt.push(j),W.add(j.id))}for(const W of rt)K.push({type:"tx",data:W,consec:W.consec});for(const W of V.gaps)K.push({type:"gap",data:W,consec:W});K.sort((W,j)=>{if(W.consec!==null&&j.consec!==null)return W.consec-j.consec;const q=W.type==="tx"?W.data.number:"",x=j.type==="tx"?j.data.number:"";return q.localeCompare(x)});const st=[];if(S==="accounting")for(const W of K)if(W.type==="tx"){const j=W.data,q=!j.balanced||!j.hasLines,x=j.status==="draft";let Y="badge-green",J="Cuadrado";q?(Y="badge-red",J="Descuadre"):x&&(Y="badge-orange",J="Pendiente Aprob.");const Z=q?"background-color:#FFF1F2":x?"background-color:#FFFBEB":"",et=q?"#DC2626":"#16A34A",tt=q?"font-bold":"normal",at=requireRole("superadmin","administrador","admin","contador"),it=x&&at?`<button class="btn btn-primary btn-xs ml-2 py-0.5 px-2 text-[10px]" style="height:auto; min-height:0; line-height:1; display:inline-flex; align-items:center; justify-content:center; background:#1E40AF; color:#fff; border-radius:4px;" onclick="window._caApproveTx('${j.id}', '${s(j.number)}')"><i class="fas fa-check mr-1"></i>Aprobar</button>`:"";st.push(`<tr style="${Z}">
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;">
                <div class="flex items-center">
                  <span class="badge ${Y}" style="font-size:10px">${J}</span>
                  ${it}
                </div>
              </td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono font-semibold text-sm" style="color:#7C3AED">${s(j.number)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-sm whitespace-nowrap">${s(j.date)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-sm" style="color:#6B7280;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${s(j.description)}">${s(j.description||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-sm">${fmt(j.debit)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-sm">${fmt(j.credit)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-sm ${tt}" style="color:${et}">${fmt(j.diff)}</td>
            </tr>`)}else{const j=W.data;st.push(`<tr style="background-color:#FFFBEB">
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;"><span class="badge badge-orange" style="font-size:10px">Faltante</span></td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono font-semibold text-sm" style="color:#D97706">${s(V.prefix)}-${String(j).padStart(8,"0")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-sm" style="color:#9CA3AF">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-sm" style="color:#9CA3AF">Registro no encontrado en el sistema</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right" style="color:#9CA3AF">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right" style="color:#9CA3AF">—</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right" style="color:#9CA3AF">—</td>
            </tr>`)}else for(const W of K)if(W.type==="tx"){const j=W.data,q=!j.balanced||!j.hasLines,x=j.status==="draft";let Y="badge-green",J="Cuadrado";q?(Y="badge-red",J="Descuadre"):x&&(Y="badge-orange",J="Pendiente");const Z=q?"background-color:#FFF1F2":x?"background-color:#FFFBEB":"";st.push(`<tr style="${Z}">
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;"><span class="badge ${Y}" style="font-size:10px">${J}</span></td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono font-bold text-xs" style="color:#7C3AED">${s(V.prefix)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono text-xs">${s(j.number.replace(V.prefix+"-",""))}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono text-xs text-blue-900 font-semibold" style="max-width:95px; overflow:hidden; text-overflow:ellipsis;" title="${s(j.affects)}">${s(j.affects||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs font-semibold text-gray-500 truncate" style="max-width:80px" title="${s(j.extRef)}">${s(j.extRef||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs whitespace-nowrap">${s(j.date)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs font-semibold" style="max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap" title="${s(j.thirdPartyName)}">${s(j.thirdPartyName||"—")} <span class="text-gray-400 font-normal text-2xs">${s(j.thirdPartyDoc)}</span></td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB; max-width:150px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" class="text-xs font-medium text-slate-700" title="${s(j.advisorTooltip||j.advisorName||"")}">${s(j.advisorName||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-500 truncate" style="max-width:140px" title="${s(j.description)}">${s(j.description||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs">${fmt(j.subtotal)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-gray-600">${fmt(j.iva)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-blue-900 font-semibold">${fmt(j.total)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-red-700">${fmt(j.retefuente)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-orange-700">${fmt(j.reteica)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-green-700 font-bold">${fmt(j.neto)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-red-600">${fmt(j.desctoFinanciero)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right font-mono text-xs text-gray-500">${j.desctoPct||0}%</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs whitespace-nowrap text-gray-500">${s(j.dueDate||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-600 truncate" style="max-width:100px" title="${s(j.warehouseName)}">${s(j.warehouseName||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-xs text-gray-500 truncate" style="max-width:90px" title="${s(j.thirdPartyCity)}">${s(j.thirdPartyCity||"—")}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="text-right text-xs text-gray-500">${j.paymentDays||0}</td>
            </tr>`)}else{const j=W.data;st.push(`<tr style="background-color:#FFFBEB">
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;"><span class="badge badge-orange" style="font-size:10px">Faltante</span></td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono font-bold text-xs" style="color:#D97706">${s(V.prefix)}</td>
              <td style="padding:6px 8px; border-bottom:1px solid #E5E7EB;" class="font-mono text-xs text-orange-800">${String(j).padStart(8,"0")}</td>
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
            </tr>`)}const ot=(P?V.rows.length>0||V.gaps.length>0:M)?`<div class="mt-2">
            <p class="text-xs font-semibold mb-1" style="color:#374151">
              <i class="fas fa-list-check mr-1" style="color:#7C3AED"></i>${P?"Detalle de comprobantes contables":"Detalle de novedades"}
            </p>
            <div class="overflow-x-auto rounded-lg border" style="border-color:#E5E7EB">
              <table style="width:100%;border-collapse:collapse;font-size:11px">
                ${S==="accounting"?`<thead>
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
                <tbody>${st.join("")}</tbody>
              </table>
            </div>
           </div>`:'<p class="text-xs mt-1" style="color:#16A34A"><i class="fas fa-shield-check mr-1"></i>Sin novedades — secuencia completa y todos los comprobantes cuadrados.</p>';return`
        <div class="rounded-xl border p-4 mb-3"
             style="border-color:${M?V.imbalanced.length?"#FECDD3":"#FED7AA":"#D1FAE5"};background:#fff">
          <div class="flex flex-wrap items-start justify-between gap-2 mb-2">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-mono font-bold text-base" style="color:#7C3AED">${s(V.prefix)}</span>
              <span class="text-sm font-medium" style="color:#374151">— ${s(V.name)}</span>
              <i class="fas ${O}" style="color:${B}"></i>
            </div>
            <span class="text-xs text-gray-400">${s(b)} al ${s(f)}</span>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-7 gap-2 mb-3 text-center">
            <div class="rounded-lg p-2" style="background:#F1F5F9">
              <p class="text-xs" style="color:#6B7280">N° Inicial</p>
              <p class="font-bold text-sm" style="color:#0D2137">${V.minNum!==null?V.minNum:"—"}</p>
            </div>
            <div class="rounded-lg p-2" style="background:#F1F5F9">
              <p class="text-xs" style="color:#6B7280">N° Final</p>
              <p class="font-bold text-sm" style="color:#0D2137">${V.maxNum!==null?V.maxNum:"—"}</p>
            </div>
            <div class="rounded-lg p-2" style="background:#F1F5F9">
              <p class="text-xs" style="color:#6B7280">Total Docs</p>
              <p class="font-bold text-sm" style="color:#7C3AED">${V.totalDocs}</p>
            </div>
            <div class="rounded-lg p-2" style="background:#F0FDF4">
              <p class="text-xs" style="color:#6B7280">Cuadrados</p>
              <p class="font-bold text-sm" style="color:#16A34A">${V.balanced}</p>
            </div>
            <div class="rounded-lg p-2" style="${V.imbalanced.length?"background:#FFF1F2":"background:#F0FDF4"}">
              <p class="text-xs" style="color:#6B7280">Descuadrados</p>
              <p class="font-bold text-sm" style="color:${V.imbalanced.length?"#DC2626":"#16A34A"}">${V.imbalanced.length}</p>
            </div>
            <div class="rounded-lg p-2" style="${V.drafts.length?"background:#FFFBEB":"background:#F0FDF4"}">
              <p class="text-xs" style="color:#6B7280">Pendientes</p>
              <p class="font-bold text-sm" style="color:${V.drafts.length?"#D97706":"#16A34A"}">${V.drafts.length}</p>
            </div>
            <div class="rounded-lg p-2" style="${V.gaps.length?"background:#FFF7ED":"background:#F0FDF4"}">
              <p class="text-xs" style="color:#6B7280">Faltantes</p>
              <p class="font-bold text-sm" style="color:${V.gaps.length?"#D97706":"#16A34A"}">${V.gaps.length}</p>
            </div>
          </div>
          ${ot}
        </div>`}).join("");l.innerHTML=z+A+`
      <div class="p-4">
        <div class="flex items-center justify-between mb-3">
          <p class="text-sm font-semibold" style="color:#374151">
            ${C.length} tipo${C.length!==1?"s":""} de comprobante · ${s(b)} — ${s(f)}
          </p>
          ${T?'<span class="badge badge-red"><i class="fas fa-triangle-exclamation mr-1"></i>Hay novedades</span>':'<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Sin novedades</span>'}
        </div>
        ${F}
      </div>`,(L=l.querySelector("#ca-tab-accounting"))==null||L.addEventListener("click",V=>{V.preventDefault(),S="accounting",_(l,b,f)}),(w=l.querySelector("#ca-tab-commercial"))==null||w.addEventListener("click",V=>{V.preventDefault(),S="commercial",_(l,b,f)})}const o=async()=>{if(!(!C.length||!m))try{const l=re();if(!l)return;const{dateFrom:b,dateTo:f,showAll:R}=m,N=await Kt(),y=new l({orientation:"landscape",unit:"pt",format:"letter"});let U=!0;for(const T of C){U||y.addPage(),U=!1;const P=le(y,N,{title:"Auditoría de Consecutivos de Comprobantes",subtitles:[`Tipo: ${T.prefix} — ${T.name}`,`Período: ${b} al ${f}`,`Vista: ${S==="accounting"?"Contable":"Detalle Comercial"}`]});let z=P.startY;const A=P.marginLeft;y.setFont("helvetica","bold"),y.setFontSize(8.5),y.setTextColor(13,33,55),y.text(`${T.prefix}  —  ${T.name}`,A,z),z+=13,y.setFont("helvetica","normal"),y.setFontSize(8),y.setTextColor(80,80,80),y.text(`N° Inicial: ${T.minNum??"—"}   N° Final: ${T.maxNum??"—"}   Total: ${T.totalDocs}   Cuadrados: ${T.balanced}   Descuadrados: ${T.imbalanced.length}   Pendientes: ${T.drafts.length}   Faltantes: ${T.gaps.length}`,A,z),z+=10;const F=T.gaps.length>0||T.imbalanced.length>0||T.drafts.length>0;if(R?T.rows.length>0||T.gaps.length>0:F){y.setFont("helvetica","bold"),y.setFontSize(8),R?(y.setTextColor(26,75,140),y.text("Listado completo de transacciones y novedades:",A,z+8)):(y.setTextColor(185,28,28),y.text("Detalle de novedades:",A,z+8)),z+=16;const L=[],w=[];let V=[];if(R)V=T.rows;else{const M=new Set;for(const B of T.imbalanced)V.push(B),M.add(B.id);for(const B of T.drafts)M.has(B.id)||(V.push(B),M.add(B.id))}for(const M of V)w.push({type:"tx",data:M,consec:M.consec});for(const M of T.gaps)w.push({type:"gap",data:M,consec:M});if(w.sort((M,B)=>{if(M.consec!==null&&B.consec!==null)return M.consec-B.consec;const O=M.type==="tx"?M.data.number:"",K=B.type==="tx"?B.data.number:"";return O.localeCompare(K)}),S==="accounting"){for(const M of w)if(M.type==="tx"){const B=M.data,O=!B.balanced||!B.hasLines,K=B.status==="draft";L.push([O?"Descuadre":K?"Pendiente":"Cuadrado",B.number,B.date,(B.description||"—").slice(0,50),Q(B.debit),Q(B.credit),Q(B.diff)])}else{const B=M.data;L.push(["Faltante",`${T.prefix}-${String(B).padStart(8,"0")}`,"—","Registro no encontrado","—","—","—"])}y.autoTable({startY:z,head:[["Estado","Comprobante","Fecha","Descripción","Débito","Crédito","Diferencia"]],body:L,theme:"plain",margin:{left:A,right:24,bottom:26},styles:{font:"helvetica",fontSize:7,textColor:[55,55,55],cellPadding:2},headStyles:{fillColor:[26,75,140],textColor:[255,255,255],fontStyle:"bold",fontSize:7.2},columnStyles:{0:{cellWidth:55},1:{cellWidth:90,fontStyle:"bold"},2:{cellWidth:55},3:{cellWidth:230},4:{cellWidth:75,halign:"right"},5:{cellWidth:75,halign:"right"},6:{cellWidth:55,halign:"right"}},didParseCell:M=>{if(M.section!=="body")return;const B=M.row.raw[0];B==="Descuadre"?(M.cell.styles.fillColor=[255,241,242],M.cell.styles.textColor=[159,18,57]):B==="Faltante"?(M.cell.styles.fillColor=[255,251,235],M.cell.styles.textColor=[146,64,14]):B==="Pendiente"?(M.cell.styles.fillColor=[255,251,235],M.cell.styles.textColor=[217,119,6]):B==="Cuadrado"&&(M.cell.styles.fillColor=[240,253,244],M.cell.styles.textColor=[22,163,74])},didDrawPage:M=>te(y,M.pageNumber)})}else{for(const M of w)if(M.type==="tx"){const B=M.data,O=!B.balanced||!B.hasLines,K=B.status==="draft";L.push([O?"Descuadre":K?"Pendiente":"Cuadrado",T.prefix,B.number.replace(T.prefix+"-",""),B.affects||"—",B.extRef||"—",B.date,(B.thirdPartyName||"—").slice(0,24),(B.advisorName||"—").slice(0,24),(B.description||"—").slice(0,24),Q(B.subtotal),Q(B.iva),Q(B.total),Q(B.retefuente),Q(B.reteica),Q(B.neto),B.dueDate||"—",(B.warehouseName||"—").slice(0,14)])}else{const B=M.data;L.push(["Faltante",T.prefix,String(B).padStart(8,"0"),"—","—","—","Registro no encontrado","—","—","—","—","—","—","—","—","—","—"])}y.autoTable({startY:z,head:[["Estado","Tipo","Número","Afecta","No Ext.","Fecha","Proveedor","Asesor Comercial","Detalle","Subtotal","IVA","Total","ReteFuente","ReteICA","Neto","Vence","Bodega"]],body:L,theme:"plain",margin:{left:A,right:24,bottom:26},styles:{font:"helvetica",fontSize:6,textColor:[55,55,55],cellPadding:2},headStyles:{fillColor:[26,75,140],textColor:[255,255,255],fontStyle:"bold",fontSize:6.1},columnStyles:{0:{cellWidth:36},1:{cellWidth:20},2:{cellWidth:42},3:{cellWidth:42},4:{cellWidth:40},5:{cellWidth:42},6:{cellWidth:66},7:{cellWidth:58},8:{cellWidth:58},9:{cellWidth:45,halign:"right"},10:{cellWidth:36,halign:"right"},11:{cellWidth:45,halign:"right"},12:{cellWidth:36,halign:"right"},13:{cellWidth:35,halign:"right"},14:{cellWidth:45,halign:"right"},15:{cellWidth:42},16:{cellWidth:44}},didParseCell:M=>{if(M.section!=="body")return;const B=M.row.raw[0];B==="Descuadre"?(M.cell.styles.fillColor=[255,241,242],M.cell.styles.textColor=[159,18,57]):B==="Faltante"?(M.cell.styles.fillColor=[255,251,235],M.cell.styles.textColor=[146,64,14]):B==="Pendiente"?(M.cell.styles.fillColor=[255,251,235],M.cell.styles.textColor=[217,119,6]):B==="Cuadrado"&&(M.cell.styles.fillColor=[240,253,244],M.cell.styles.textColor=[22,163,74])},didDrawPage:M=>te(y,M.pageNumber)})}}else y.setFont("helvetica","italic"),y.setFontSize(8),y.setTextColor(22,163,74),y.text("Sin novedades — secuencia completa y todos cuadrados.",A,z+8),te(y,1)}const H=y.internal.getNumberOfPages();for(let T=1;T<=H;T++)y.setPage(T),te(y,T);y.save(`auditoria_consecutivos_${m.dateFrom}_${m.dateTo}.pdf`),showToast("PDF generado correctamente.","success")}catch(l){showToast(`Error al generar PDF: ${l.message}`,"error")}},k=()=>{if(!C.length||!m)return;const{dateFrom:l,dateTo:b,showAll:f}=m,R=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:""},N=R.companyNit?`${R.companyName.toUpperCase()} — NIT: ${R.companyNit}`:R.companyName.toUpperCase();let y='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';if(y+=`<head><meta charset="utf-8"/><style>
      table { border-collapse: collapse; font-family: Arial, sans-serif; font-size: 10pt; margin-bottom: 20px; }
      th { background-color: #7C3AED; color: #FFFFFF; font-weight: bold; border: 0.5pt solid #CCCCCC; padding: 6px; text-align: left; }
      td { border: 0.5pt solid #E5E7EB; padding: 5px; vertical-align: middle; }
      .text-right { text-align: right; }
      .text-center { text-align: center; }
      .bold { font-weight: bold; }
      .header-section { font-size: 12pt; font-weight: bold; background-color: #0D2137; color: #FFFFFF; text-align: center; border: 0.5pt solid #0D2137; }
    </style></head><body>`,S==="accounting"){const U=f?`auditoria_detalle_${l}_${b}`:`auditoria_novedades_${l}_${b}`;y+="<table>",y+=`<tr><th colspan="9" class="header-section" style="background-color:#0D2137; color:#FFFFFF; font-size:11pt; font-weight:bold; padding:8px; text-align:center;">${s(N)} — RESUMEN DE AUDITORÍA DE CONSECUTIVOS (${l} al ${b})</th></tr>`,y+=`<tr>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Prefijo</th>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Nombre</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">N° Inicial</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">N° Final</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Total Documentos</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Cuadrados</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Descuadrados</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Pendientes</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Faltantes</th>
      </tr>`;for(const A of C)y+=`<tr>
          <td class="bold" style="color:#7C3AED;">${s(A.prefix)}</td>
          <td>${s(A.name)}</td>
          <td class="text-right">${A.minNum??"—"}</td>
          <td class="text-right">${A.maxNum??"—"}</td>
          <td class="text-right bold">${A.totalDocs}</td>
          <td class="text-right" style="color:#16A34A;">${A.balanced}</td>
          <td class="text-right" style="color:${A.imbalanced.length?"#DC2626":"#16A34A"}; font-weight:${A.imbalanced.length?"bold":"normal"};">${A.imbalanced.length}</td>
          <td class="text-right" style="color:${A.drafts.length?"#D97706":"#16A34A"}; font-weight:${A.drafts.length?"bold":"normal"};">${A.drafts.length}</td>
          <td class="text-right" style="color:${A.gaps.length?"#D97706":"#16A34A"}; font-weight:${A.gaps.length?"bold":"normal"};">${A.gaps.length}</td>
        </tr>`;y+="</table>",y+='<div style="height:20px; line-height:20px;">&nbsp;</div>',y+="<table>",y+=`<tr><th colspan="8" class="header-section" style="background-color:#0D2137; color:#FFFFFF; font-size:11pt; font-weight:bold; padding:8px; text-align:center;">${f?"DETALLE COMPLETO DE TRANSACCIONES Y NOVEDADES EN SECUENCIA":"DETALLE DE NOVEDADES DETECTADAS (DESCUADRES Y FALTANTES)"}</th></tr>`,y+=`<tr>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Prefijo</th>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Estado</th>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Comprobante</th>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Fecha</th>
        <th style="background-color:#7C3AED; color:#FFFFFF;">Descripción</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Débito</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Crédito</th>
        <th style="background-color:#7C3AED; color:#FFFFFF; text-align:right;">Diferencia</th>
      </tr>`;let T=!1;for(const A of C){const F=[];let G=[];if(f)G=A.rows;else{const L=new Set;for(const w of A.imbalanced)G.push(w),L.add(w.id);for(const w of A.drafts)L.has(w.id)||(G.push(w),L.add(w.id))}for(const L of G)F.push({type:"tx",data:L,consec:L.consec});for(const L of A.gaps)F.push({type:"gap",data:L,consec:L});F.sort((L,w)=>{if(L.consec!==null&&w.consec!==null)return L.consec-w.consec;const V=L.type==="tx"?L.data.number:"",M=w.type==="tx"?w.data.number:"";return V.localeCompare(M)});for(const L of F)if(T=!0,L.type==="tx"){const w=L.data,V=!w.balanced||!w.hasLines,M=w.status==="draft",B=V?"Descuadre":M?"Pendiente":"Cuadrado",O=V?"color:#DC2626; font-weight:bold;":M?"color:#D97706;":"color:#16A34A;";y+=`<tr style="${V?"background-color:#FFF1F2;":M?"background-color:#FFFBEB;":"background-color:#F0FDF4;"}">
              <td class="bold" style="color:#7C3AED">${s(A.prefix)}</td>
              <td style="font-weight:bold; color:${V?"#DC2626":"#16A34A"}">${B}</td>
              <td class="bold" style="color:#7C3AED">${s(w.number)}</td>
              <td>${s(w.date)}</td>
              <td style="color:#555555">${s(w.description||"—")}</td>
              <td class="text-right">${w.debit?w.debit.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2}):"0,00"}</td>
              <td class="text-right">${w.credit?w.credit.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2}):"0,00"}</td>
              <td class="text-right" style="${O}">${w.diff?w.diff.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2}):"0,00"}</td>
            </tr>`}else{const w=L.data;y+=`<tr style="background-color:#FFFBEB;">
              <td class="bold" style="color:#D97706">${s(A.prefix)}</td>
              <td style="font-weight:bold; color:#D97706">Faltante</td>
              <td class="bold" style="color:#D97706">${s(A.prefix)}-${String(w).padStart(8,"0")}</td>
              <td style="color:#9CA3AF">—</td>
              <td style="color:#9CA3AF">Registro no encontrado en el sistema</td>
              <td class="text-right" style="color:#9CA3AF">—</td>
              <td class="text-right" style="color:#9CA3AF">—</td>
              <td class="text-right" style="color:#9CA3AF">—</td>
            </tr>`}}T||(y+='<tr><td colspan="8" style="text-align:center; color:#6B7280; font-style:italic; padding:10px; background-color:#F9FAFB;">Sin novedades (secuencia completa y comprobantes cuadrados)</td></tr>'),y+="</table>",y+="</body></html>";const P=new Blob([y],{type:"application/vnd.ms-excel;charset=utf-8;"}),z=document.createElement("a");z.href=URL.createObjectURL(P),z.setAttribute("download",`${U}.xls`),document.body.appendChild(z),z.click(),document.body.removeChild(z),showToast("Excel generado correctamente.","success")}else{const U=`reporte_comercial_auditoria_${l}_${b}`;y+="<table>",y+=`<tr><th colspan="33" class="header-section" style="background-color:#0D2137; color:#FFFFFF; font-size:12pt; font-weight:bold; padding:10px; text-align:center;">${s(N)} — LISTADO COMERCIAL DE TRANSACCIONES Y DOCUMENTOS EN AUDITORÍA DE CONSECUTIVOS</th></tr>`,y+=`<tr><th colspan="33" class="text-center" style="background-color:#1F2937; color:#FFFFFF; font-size:9pt; padding:4px;">Periodo Desde: ${l} Hasta ${b}</th></tr>`;const H=["","Tipo","Numero","Afecta","Afectado Por","No Ext.","Fecha","Resp. Fiscal","Proveedor","Asesor Comercial","Detalle","Subtotal","Vr/iva","Vr/ico","Vr/Ibua","Vr/Icui","Vr/total","ReteFuente","ReteICA","Vr/neto","Descto Financiero","%","Plazo","Vence","Ultimo Abono/pago","Fecha Pago","Fecha Entrega","Dias","Anul","Nom. Bodega","Ciudad","Anexo 1","Anexo 2"];y+="<tr>";for(const A of H)y+=`<th style="background-color:#7C3AED; color:#FFFFFF; border:0.5pt solid #CCCCCC;">${s(A)}</th>`;y+="</tr>";let T=!1;for(const A of C){const F=[];let G=[];if(f)G=A.rows;else{const L=new Set;for(const w of A.imbalanced)G.push(w),L.add(w.id);for(const w of A.drafts)L.has(w.id)||(G.push(w),L.add(w.id))}for(const L of G)F.push({type:"tx",data:L,consec:L.consec});for(const L of A.gaps)F.push({type:"gap",data:L,consec:L});F.sort((L,w)=>{if(L.consec!==null&&w.consec!==null)return L.consec-w.consec;const V=L.type==="tx"?L.data.number:"",M=w.type==="tx"?w.data.number:"";return V.localeCompare(M)});for(const L of F)if(T=!0,L.type==="tx"){const w=L.data,V=!w.balanced||!w.hasLines,M=w.status==="void"||w.status==="voided"||w.status==="cancelled",B=M?"A":"N",O=rt=>rt?rt.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2}):"0,00",K=w.number.replace(A.prefix+"-","");y+=`<tr style="${V?"background-color:#FFF1F2;":""}">
              <td class="text-center font-bold">${B}</td>
              <td class="bold" style="color:#7C3AED;">${s(A.prefix)}</td>
              <td class="bold">${s(K)}</td>
              <td>${s(w.affects||"")}</td>
              <td>${s(w.affectedBy||"")}</td>
              <td>${s(w.extRef||"")}</td>
              <td class="text-center">${s(w.date)}</td>
              <td>${s(w.thirdPartyResp||"")}</td>
              <td>${s(w.thirdPartyName||"")} ${w.thirdPartyDoc?"("+s(w.thirdPartyDoc)+")":""}</td>
              <td>${s(w.advisorName||"")}</td>
              <td>${s(w.description||"")}</td>
              <td class="text-right">${O(w.subtotal)}</td>
              <td class="text-right">${O(w.iva)}</td>
              <td class="text-right">${O(w.vrIco)}</td>
              <td class="text-right">${O(w.vrIbua)}</td>
              <td class="text-right">${O(w.vrIcui)}</td>
              <td class="text-right bold" style="color:#7C3AED;">${O(w.total)}</td>
              <td class="text-right" style="color:#DC2626;">${O(w.retefuente)}</td>
              <td class="text-right" style="color:#DC2626;">${O(w.reteica)}</td>
              <td class="text-right bold" style="color:#16A34A;">${O(w.neto)}</td>
              <td class="text-right">${O(w.desctoFinanciero)}</td>
              <td class="text-right">${w.desctoPct||0}</td>
              <td class="text-right">${w.paymentDays||0}</td>
              <td class="text-center">${s(w.dueDate||"")}</td>
              <td class="text-right">0,00</td>
              <td></td>
              <td></td>
              <td class="text-right">${w.dias||0}</td>
              <td class="text-center">${M?"A":""}</td>
              <td>${s(w.warehouseName||"")}</td>
              <td>${s(w.thirdPartyCity||"")}</td>
              <td></td>
              <td></td>
            </tr>`}else{const w=L.data;y+=`<tr style="background-color:#FFFBEB;">
              <td class="text-center font-bold">A</td>
              <td class="bold" style="color:#D97706;">${s(A.prefix)}</td>
              <td class="bold" style="color:#D97706;">${String(w).padStart(8,"0")}</td>
              <td colspan="30" style="color:#9CA3AF; font-style:italic;">Registro faltante (secuencia de consecutivo no encontrada en base de datos)</td>
            </tr>`}}T||(y+='<tr><td colspan="33" style="text-align:center; color:#6B7280; font-style:italic; padding:10px; background-color:#F9FAFB;">Sin comprobantes registrados para los criterios seleccionados.</td></tr>'),y+="</table>",y+="</body></html>";const P=new Blob([y],{type:"application/vnd.ms-excel;charset=utf-8;"}),z=document.createElement("a");z.href=URL.createObjectURL(P),z.setAttribute("download",`${U}.xls`),document.body.appendChild(z),z.click(),document.body.removeChild(z),showToast("Excel comercial generado correctamente.","success")}};(n=$("#btn-ca-generate"))==null||n.addEventListener("click",g),(a=$("#btn-ca-pdf"))==null||a.addEventListener("click",o),(e=$("#btn-ca-excel"))==null||e.addEventListener("click",k)}async function Jo(){var m;const t=Gt();if(!t)return;const r=await pb.listAll("branches",{filter:"active=true",ignoreBranch:!0}),d=localStorage.getItem("active_branch_id")||"TODAS";t.innerHTML=`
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
            ${r.map(D=>`<option value="${s(D.id)}" ${D.id===d?"selected":""}>${s(D.code)} — ${s(D.name)}</option>`).join("")}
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
  `;const C=async()=>{var v,i;const D=getInputVal("cc-rep-from"),S=getInputVal("cc-rep-to"),E=getSelectVal("cc-rep-branch"),I=document.getElementById("cc-rep-results");if(I){I.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando movimientos...</div>';try{const[g,_]=await Promise.all([pb.listAll("cost_centers",{sort:"code"}),pb.send(`/api/gravy/report-cost-centers?fromDate=${encodeURIComponent(D)}&toDate=${encodeURIComponent(S)}&branch_id=${encodeURIComponent(E==="TODAS"?"":E)}`,{method:"GET"}).catch(()=>[])]),o=new Map;for(const l of _){const b=l.cost_center_id||"";o.set(b,{debit:Number(l.debit||0),credit:Number(l.credit||0)})}const k=new Map;g.forEach(l=>k.set(l.id,l));const u=l=>{let b=0,f=l;for(;f&&f.parent_id;)b++,f=k.get(f.parent_id);return b},h=g.map(l=>{const b=o.get(l.id)||{debit:0,credit:0};return{id:l.id,code:l.code,name:l.name,parent_id:l.parent_id,depth:u(l),ownDebit:b.debit,ownCredit:b.credit,debit:0,credit:0}}),c=new Map(h.map(l=>[l.id,l])),p=(l,b,f)=>{let R=l;for(;R;){const N=c.get(R);if(!N)break;N.debit+=b,N.credit+=f,R=N.parent_id}};for(const l of h)l.debit+=l.ownDebit,l.credit+=l.ownCredit,l.parent_id&&p(l.parent_id,l.ownDebit,l.ownCredit);const n=h.filter(l=>l.debit!==0||l.credit!==0);if(!n.length){I.innerHTML='<div class="p-6 text-center" style="color:#6B7280"><i class="fas fa-folder-open mr-2 text-lg"></i>No se encontraron movimientos registrados en centros de costo para el período seleccionado.</div>';return}const a=n.reduce((l,b)=>l+(b.parent_id?0:b.debit),0),e=n.reduce((l,b)=>l+(b.parent_id?0:b.credit),0);I.innerHTML=`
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
              ${n.map(l=>{const b=l.depth*20,f=l.debit-l.credit;return`
                <tr class="${!l.parent_id?"font-bold bg-gray-50":""}">
                  <td>
                    <div style="padding-left: ${b}px; display: flex; align-items: center; gap: 6px;">
                      ${l.depth>0?'<i class="fas fa-turn-up fa-rotate-90 text-gray-400 text-xs"></i>':'<i class="fas fa-folder text-indigo-500 text-xs"></i>'}
                      <span>${s(l.code)}</span>
                    </div>
                  </td>
                  <td>${s(l.name)}</td>
                  <td class="text-right">${fmt(l.debit)}</td>
                  <td class="text-right">${fmt(l.credit)}</td>
                  <td class="text-right ${f>=0?"text-emerald-700":"text-rose-700"}">${fmt(f)}</td>
                </tr>`}).join("")}
            </tbody>
            <tfoot>
              <tr class="font-bold text-indigo-900" style="background:#EEF2F6">
                <td colspan="2">TOTAL CONSOLIDADO (RAÍZ)</td>
                <td class="text-right">${fmt(a)}</td>
                <td class="text-right">${fmt(e)}</td>
                <td class="text-right ${a-e>=0?"text-emerald-700":"text-rose-700"}">${fmt(a-e)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      `,(v=$("#btn-cc-rep-excel"))==null||v.addEventListener("click",()=>Va(n,D,S)),(i=$("#btn-cc-rep-pdf"))==null||i.addEventListener("click",()=>ja(n,D,S))}catch(g){I.innerHTML=`<div class="p-6 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(g.message)}</div>`}}};(m=$("#btn-cc-rep-generate"))==null||m.addEventListener("click",C)}function Va(t,r,d){try{const C=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:""},D=[[C.companyNit?`${C.companyName.toUpperCase()} — NIT: ${C.companyNit}`:C.companyName.toUpperCase()],["REPORTE: BALANCE POR CENTRO DE COSTO"],[`Período: ${r} a ${d}`],["Fecha de Generación:",todayStr()],[],["CÓDIGO CC","CENTRO DE COSTO","DEBITOS","CREDITOS","SALDO NETO"]];for(const I of t){const v=I.debit-I.credit;D.push([I.code,I.name,I.debit,I.credit,v])}const S=window.XLSX.utils.aoa_to_sheet(D),E=window.XLSX.utils.book_new();window.XLSX.utils.book_append_sheet(E,S,"Balance CC"),window.XLSX.writeFile(E,`Balance_Centros_Costo_${r}_${d}.xlsx`)}catch(C){showToast(`Error al exportar Excel: ${C.message}`,"error")}}async function ja(t,r,d){try{const C=new window.jspdf.jsPDF("p","pt","letter"),m=await Kt({branchId:getSelectVal("cc-rep-branch")||"TODAS"}),D=le(C,m,{title:"Balance por Centro de Costo",subtitles:[`Período: ${r} a ${d}`]}),S=[];for(const E of t){const I=E.debit-E.credit;S.push([{content:E.code,styles:{fontStyle:E.parent_id?"normal":"bold"}},{content:E.name,styles:{fontStyle:E.parent_id?"normal":"bold"}},{content:Q(E.debit),styles:{fontStyle:E.parent_id?"normal":"bold",halign:"right"}},{content:Q(E.credit),styles:{fontStyle:E.parent_id?"normal":"bold",halign:"right"}},{content:Q(I),styles:{fontStyle:"bold",halign:"right",textColor:I>=0?[16,124,65]:[220,38,38]}}])}C.autoTable({startY:D.startY,head:[["Código CC","Centro de Costo / Área","Débitos","Créditos","Saldo Neto"]],body:S,theme:"plain",margin:{top:D.startY,left:D.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[55,55,55],cellPadding:3.5,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:8,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:70},1:{cellWidth:230},2:{cellWidth:80,halign:"right"},3:{cellWidth:80,halign:"right"},4:{cellWidth:80,halign:"right"}},didDrawPage:E=>te(C,E.pageNumber)}),C.save(`balance_centros_costo_${r}_a_${d}.pdf`)}catch(C){showToast(`Error al generar PDF: ${C.message}`,"error")}}async function Ko(){var r,d,C,m,D,S,E,I;const t=Gt();if(t){t.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Estado de Cuenta...</div>';try{const v=!!((r=window.ENABLED_MODULES)!=null&&r.has("copropiedades")||(d=window.ENABLED_MODULES)!=null&&d.has("full")),[{accounts:i},g]=await Promise.all([ye(),ke()]);let _=[];if(v)try{_=await pb.send("/api/collections/ph_properties/records?sort=code&perPage=500",{method:"GET"}).then(c=>c.items||[])}catch{_=[]}const o=todayStr().slice(0,8)+"01",k=todayStr(),u=_.map(c=>`<option value="${s(c.id)}">[${s(c.code)}] ${s(c.name)}</option>`).join("");t.innerHTML=`
      <div class="p-4 border-b" style="border-color:#F3F4F6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h4 class="font-bold text-base flex items-center" style="color:#0D2137"><i class="fas fa-file-invoice mr-2" style="color:#7C3AED"></i>Estado de Cuenta</h4>
            <p class="text-xs" style="color:#6B7280">Consulta saldos iniciales, débitos, créditos y saldo acumulado de un tercero o unidad habitacional.</p>
          </div>
        </div>

        ${v?`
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

        ${v?`
        <!-- Panel: Por Unidad PH -->
        <div id="stmt-panel-unidad" style="display:none">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div>
              <label class="text-xs font-semibold" style="color:#6B7280">Unidad Habitacional <span class="text-red-500">*</span></label>
              <select id="stmt-property-id" class="form-input mt-1 w-full">
                <option value="">— Seleccionar Unidad —</option>
                ${u}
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
            <input type="date" id="stmt-date-to" class="form-input mt-1" value="${k}" />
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
        Selecciona ${v?"un tercero o una unidad habitacional":"un tercero"} y un rango de fechas para generar el Estado de Cuenta.
      </div>`;let h="tercero";if(v){const c=$("#stmt-mode-tercero"),p=$("#stmt-mode-unidad"),n=document.getElementById("stmt-panel-tercero"),a=document.getElementById("stmt-panel-unidad"),e=b=>{h=b;const f=b==="tercero";c.style.background=f?"#fff":"transparent",c.style.color=f?"#7C3AED":"#6B7280",c.style.boxShadow=f?"0 1px 4px rgba(0,0,0,.08)":"none",p.style.background=f?"transparent":"#fff",p.style.color=f?"#6B7280":"#7C3AED",p.style.boxShadow=f?"none":"0 1px 4px rgba(0,0,0,.08)",n&&(n.style.display=f?"":"none"),a&&(a.style.display=f?"none":"")};c==null||c.addEventListener("click",()=>e("tercero")),p==null||p.addEventListener("click",()=>e("unidad"));const l=document.getElementById("stmt-property-id");l==null||l.addEventListener("change",()=>{var y;const b=l.value,f=document.getElementById("stmt-property-info");if(!f)return;if(!b){f.classList.add("hidden");return}const R=_.find(U=>U.id===b);if(!R){f.classList.add("hidden");return}const N=(y=R.expand)==null?void 0:y.owner_id;f.classList.remove("hidden"),f.innerHTML=`
          <div class="flex flex-wrap gap-4">
            <span><i class="fas fa-building mr-1"></i><strong>Unidad:</strong> ${s(R.code)} — ${s(R.name)}</span>
            ${R.tower?`<span><i class="fas fa-layer-group mr-1"></i><strong>Torre:</strong> ${s(R.tower)}</span>`:""}
            ${R.apartment?`<span><i class="fas fa-door-open mr-1"></i><strong>Apto:</strong> ${s(R.apartment)}</span>`:""}
            ${R.coef_participacion?`<span><i class="fas fa-percent mr-1"></i><strong>Coef.:</strong> ${Number(R.coef_participacion).toFixed(4)}%</span>`:""}
            ${R.admin_fee?`<span><i class="fas fa-coins mr-1"></i><strong>Cuota Adm.:</strong> ${fmt(R.admin_fee)}</span>`:""}
          </div>`})}Ve(document.getElementById("stmt-third-search"),document.getElementById("stmt-third"),document.getElementById("stmt-third-results"),g),(C=$("#stmt-quick-month"))==null||C.addEventListener("click",()=>{const c=todayStr();document.getElementById("stmt-date-from").value=c.slice(0,8)+"01",document.getElementById("stmt-date-to").value=c}),(m=$("#stmt-quick-prev"))==null||m.addEventListener("click",()=>{const c=new Date,p=new Date(c.getFullYear(),c.getMonth()-1,1),n=new Date(c.getFullYear(),c.getMonth(),0),a=p.getFullYear(),e=String(p.getMonth()+1).padStart(2,"0"),l=String(n.getDate()).padStart(2,"0");document.getElementById("stmt-date-from").value=`${a}-${e}-01`,document.getElementById("stmt-date-to").value=`${a}-${e}-${l}`}),(D=$("#stmt-quick-year"))==null||D.addEventListener("click",()=>{const c=todayStr().slice(0,4);document.getElementById("stmt-date-from").value=`${c}-01-01`,document.getElementById("stmt-date-to").value=todayStr()}),(S=$("#btn-gen-account-statement"))==null||S.addEventListener("click",()=>{h==="unidad"?Wa(_):Ha()}),(E=$("#btn-pdf-account-statement"))==null||E.addEventListener("click",za),(I=$("#btn-exp-account-statement"))==null||I.addEventListener("click",Ga)}catch(v){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(v.message)}</div>`}}}async function Wa(t){var E,I,v,i,g,_;const r=$("#account-statement-results");if(!r)return;const d=((E=document.getElementById("stmt-property-id"))==null?void 0:E.value)||"",C=((I=document.getElementById("stmt-acct-type-ph"))==null?void 0:I.value)||"all",m=((i=(v=$("#stmt-date-from"))==null?void 0:v.value)==null?void 0:i.trim())||"",D=((_=(g=$("#stmt-date-to"))==null?void 0:g.value)==null?void 0:_.trim())||"";if(!d){showToast("Selecciona una Unidad Habitacional.","warning");return}if(!m||!D){showToast("Selecciona ambas fechas.","warning");return}const S=t.find(o=>o.id===d);r.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando movimientos de la unidad...</div>';try{const{accounts:o}=await ye();let k="";C==="cxc"&&(k=o.filter(L=>String(L.code||"").startsWith("13")).map(L=>L.id).join(","));const u=`/api/gravy/report-auxiliary?fromDate=${m}&toDate=${D}&propertyId=${encodeURIComponent(d)}&accountIds=${k}${$e()}`,h=await pb.send(u,{method:"GET"}),{openingBalances:c,periodLines:p}=h;let n=0;for(const L of c||[])n+=Number(L.balance||0);const a=(p||[]).map(L=>({fecha:L.fecha||"",comprobante:L.comprobante||"",txId:L.txId||"",accountCode:L.accountCode||"",accountName:L.accountName||"",cuenta:`${L.accountCode} - ${L.accountName}`.trim(),doc_cruce:L.doc_cruce||"—",descripcion:L.descripcion||"",debito:Number(L.debito||0),credito:Number(L.credito||0)})).sort((L,w)=>`${L.fecha}|${L.comprobante}`.localeCompare(`${w.fecha}|${w.comprobante}`));let e=n;const l=a.map(L=>(e+=L.debito-L.credito,{...L,saldo:e})),b=a.reduce((L,w)=>L+w.debito,0),f=a.reduce((L,w)=>L+w.credito,0),R=$("#btn-pdf-account-statement"),N=$("#btn-exp-account-statement");if(R&&(R.disabled=l.length===0),N&&(N.disabled=l.length===0),window.lastAccountStatementData={isPropertyMode:!0,prop:S,dateFrom:m,dateTo:D,acctType:C,initialBalance:n,processedLines:l,totalDebits:b,totalCredits:f,finalBalance:e},l.length===0){r.innerHTML=`
        <div class="p-6 text-center" style="color:#6B7280">
          <i class="fas fa-building text-2xl mb-2" style="color:#9CA3AF"></i><br>
          No hay movimientos contables para <strong>${s((S==null?void 0:S.name)||d)}</strong> en el período seleccionado.
        </div>`;return}const y=s((S==null?void 0:S.code)||d),U=s((S==null?void 0:S.name)||""),H=S!=null&&S.tower?`Torre: <strong>${s(S.tower)}</strong> &nbsp;`:"",T=S!=null&&S.apartment?`Apto: <strong>${s(S.apartment)}</strong> &nbsp;`:"",P=S!=null&&S.coef_participacion?`Coef.: <strong>${Number(S.coef_participacion).toFixed(4)}%</strong>`:"",z=l.map(L=>{const w=L.saldo>0?"color:#DC2626":L.saldo<0?"color:#059669":"color:#374151";return`<tr>
        <td class="font-mono text-xs">${s(L.fecha)}</td>
        <td class="font-mono text-xs">${s(L.comprobante)}</td>
        <td class="text-xs">${s(L.cuenta)}</td>
        <td class="font-mono text-xs">${s(L.doc_cruce)}</td>
        <td class="text-xs max-w-xs truncate" title="${s(L.descripcion)}">${s(L.descripcion)}</td>
        <td class="text-right font-mono">${L.debito?fmt(L.debito):""}</td>
        <td class="text-right font-mono">${L.credito?fmt(L.credito):""}</td>
        <td class="text-right font-mono font-semibold" style="${w}">${fmt(L.saldo)}</td>
      </tr>`}).join(""),A=n>0?"color:#DC2626":n<0?"color:#059669":"color:#6B7280",F=e>0?"color:#DC2626":(e<0,"color:#059669");r.innerHTML=`
      <!-- Encabezado de la Unidad -->
      <div class="bg-white border rounded-2xl p-4 mb-4 text-left" style="border-color:#E5E7EB;background:#F8FAFC">
        <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b mb-3" style="border-color:#E2E8F0">
          <div>
            <span class="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded" style="background:#E0E7FF;color:#3730A3">UNIDAD HABITACIONAL</span>
            <h3 class="text-lg font-bold mt-1" style="color:#0D2137">[${y}] ${U}</h3>
            <p class="text-xs mt-1" style="color:#6B7280">${H}${T}${P}</p>
          </div>
          <div class="text-right text-xs" style="color:#4B5563">
            <div><i class="fas fa-calendar-range mr-1"></i> Período: <strong>${s(m)}</strong> al <strong>${s(D)}</strong></div>
          </div>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          <div class="rounded-xl p-3" style="background:#F1F5F9">
            <div class="text-xs font-semibold" style="color:#6B7280">Saldo Inicial</div>
            <div class="text-base font-bold mt-1" style="${A}">${fmt(n)}</div>
          </div>
          <div class="rounded-xl p-3" style="background:#FFF7ED">
            <div class="text-xs font-semibold" style="color:#6B7280">Débitos (Cargos)</div>
            <div class="text-base font-bold mt-1" style="color:#C46516">${fmt(b)}</div>
          </div>
          <div class="rounded-xl p-3" style="background:#ECFDF5">
            <div class="text-xs font-semibold" style="color:#6B7280">Créditos (Abonos)</div>
            <div class="text-base font-bold mt-1" style="color:#059669">${fmt(f)}</div>
          </div>
          <div class="rounded-xl p-3 border" style="background:#F5F3FF;border-color:#DDD6FE">
            <div class="text-xs font-semibold" style="color:#6B7280">Saldo Final</div>
            <div class="text-base font-bold mt-1" style="${F}">${fmt(e)}</div>
          </div>
        </div>
      </div>

      <!-- Tabla de movimientos -->
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="px-5 py-3 border-b flex items-center justify-between" style="border-color:#F0F0F0">
          <span class="font-bold text-sm" style="color:#0D2137">Detalle de Movimientos — ${y} ${U}</span>
          <span class="text-xs" style="color:#9CA3AF">${l.length} registro(s)</span>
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
              ${z}
            </tbody>
            <tfoot>
              <tr class="font-bold text-sm" style="background:#F5F3FF">
                <td colspan="5" style="color:#0D2137">SALDO FINAL</td>
                <td class="text-right font-mono" style="color:#C46516">${fmt(b)}</td>
                <td class="text-right font-mono" style="color:#059669">${fmt(f)}</td>
                <td class="text-right font-mono" style="${F}">${fmt(e)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>`;const G=document.getElementById("stmt-ph-table");G&&typeof window.makeTableSortable=="function"&&window.makeTableSortable(G)}catch(o){r.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(o.message)}</div>`}}async function Ha(){var v,i,g;const t=$("#account-statement-results");if(!t)return;let r=getSelectVal("stmt-third");const d=getSelectVal("stmt-acct-type")||"all",C=(((v=$("#stmt-date-from"))==null?void 0:v.value)||"").trim(),m=(((i=$("#stmt-date-to"))==null?void 0:i.value)||"").trim();if(!C||!m){showToast("Selecciona ambas fechas (desde y hasta).","warning");return}const[{accounts:D},S]=await Promise.all([ye(),ke()]),E=(g=$("#stmt-third-search"))==null?void 0:g.value.trim();if(E&&!r){const _=S.find(o=>String(o.doc_number||"").trim()===E||`${o.doc_number||""} - ${o.name}`===E||String(o.name||"").trim().toLowerCase()===E.toLowerCase());if(_){r=_.id;const o=document.getElementById("stmt-third");o&&(o.value=_.id)}}if(!r){t.innerHTML='<div class="p-4 text-center text-orange-500 font-semibold"><i class="fas fa-exclamation-triangle mr-2"></i>Por favor selecciona un tercero válido de la lista sugerida.</div>',showToast("Selecciona un tercero de la lista.","warning");return}const I=S.find(_=>_.id===r);if(!I){showToast("Tercero no encontrado.","error");return}t.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando movimientos contables...</div>';try{let _="";d==="cxc"?_=D.filter(U=>String(U.code||"").startsWith("13")).map(U=>U.id).join(","):d==="cxp"&&(_=D.filter(U=>String(U.code||"").startsWith("22")||String(U.code||"").startsWith("23")).map(U=>U.id).join(","));const o=await pb.send(`/api/gravy/report-auxiliary?fromDate=${C}&toDate=${m}&thirdId=${r}&accountIds=${_}${$e()}`,{method:"GET"}),{openingBalances:k,periodLines:u}=o;let h=0;if(k&&k.length)for(const y of k)h+=Number(y.balance||0);const c=(u||[]).map(y=>({fecha:y.fecha||"",comprobante:y.comprobante||"",txId:y.txId||"",accountCode:y.accountCode||"",accountName:y.accountName||"",cuenta:`${y.accountCode} - ${y.accountName}`.trim(),doc_cruce:y.doc_cruce||"—",descripcion:y.descripcion||"",debito:Number(y.debito||0),credito:Number(y.credito||0)})).sort((y,U)=>`${y.fecha}|${y.comprobante}`.localeCompare(`${U.fecha}|${U.comprobante}`));let p=h;const n=c.map(y=>(p+=y.debito-y.credito,{...y,saldo:p})),a=c.reduce((y,U)=>y+U.debito,0),e=c.reduce((y,U)=>y+U.credito,0),l=p,b=$("#btn-pdf-account-statement"),f=$("#btn-exp-account-statement");b&&(b.disabled=!1),f&&(f.disabled=!1),window.lastAccountStatementData={third:I,dateFrom:C,dateTo:m,acctType:d,initialBalance:h,processedLines:n,totalDebits:a,totalCredits:e,finalBalance:l};const R=fe(h),N=fe(l);t.innerHTML=`
      <div class="bg-white border rounded-2xl p-4 mb-4 text-left" style="border-color:#E5E7EB; background:#F8FAFC">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b" style="border-color:#E2E8F0">
          <div>
            <span class="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded" style="background:#E0E7FF;color:#3730A3">${s(I.type||"TERCERO")}</span>
            <h3 class="text-lg font-bold mt-1" style="color:#0D2137">${s(I.name||"Sin Nombre")}</h3>
            <p class="text-xs" style="color:#6B7280">NIT / Cédula: <strong style="color:#0D2137">${s(I.doc_number||"S.N.")}</strong></p>
          </div>
          <div class="text-right text-xs" style="color:#4B5563">
            <div><i class="fas fa-map-marker-alt mr-1"></i> ${s(I.address||"Sin dirección")} ${I.city?` - ${s(I.city)}`:""}</div>
            <div><i class="fas fa-phone mr-1"></i> ${s(I.phone||"Sin teléfono")}</div>
            <div><i class="fas fa-envelope mr-1"></i> ${s(I.email||"Sin correo")}</div>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3 text-center">
          <div class="p-2.5 rounded-xl border bg-white" style="border-color:#E5E7EB">
            <span class="text-xs font-semibold block" style="color:#6B7280">Saldo Anterior</span>
            <span class="text-sm font-bold block" style="color:${R.color}">${R.text}</span>
          </div>
          <div class="p-2.5 rounded-xl border bg-white" style="border-color:#E5E7EB">
            <span class="text-xs font-semibold block" style="color:#6B7280">Movimientos Débito</span>
            <span class="text-sm font-bold block text-emerald-700">$ ${fmt(a)}</span>
          </div>
          <div class="p-2.5 rounded-xl border bg-white" style="border-color:#E5E7EB">
            <span class="text-xs font-semibold block" style="color:#6B7280">Movimientos Crédito</span>
            <span class="text-sm font-bold block text-rose-700">$ ${fmt(e)}</span>
          </div>
          <div class="p-2.5 rounded-xl border bg-white" style="border-color:#DDD6FE; background:#F5F3FF">
            <span class="text-xs font-semibold block" style="color:#5B21B6">Saldo Final (Corte)</span>
            <span class="text-sm font-bold block" style="color:${N.color}">${N.text}</span>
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
              <td colspan="5" class="text-right italic" style="color:#4B5563">SALDO ANTERIOR (A ${s(C)})</td>
              <td class="text-right">—</td>
              <td class="text-right">—</td>
              <td class="text-right" style="color:${R.color}">${R.text}</td>
            </tr>

            ${n.length?n.map(y=>{const U=fe(y.saldo);return`
              <tr>
                <td class="font-mono text-xs">${s(y.fecha)}</td>
                <td>
                  <button type="button" class="hover:underline font-semibold" style="color:#7C3AED;background:none;border:none;padding:0;cursor:pointer" onclick="openAuxTxDetailInReport('${s(y.txId)}')">
                    ${s(y.comprobante)}
                  </button>
                </td>
                <td class="font-mono text-xs">${s(y.doc_cruce)}</td>
                <td class="text-xs">${s(y.cuenta)}</td>
                <td class="text-xs" style="max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${s(y.descripcion||"")}">${s(y.descripcion||"")}</td>
                <td class="text-right font-mono ${y.debito>0?"text-emerald-700 font-semibold":"text-gray-400"}">${y.debito>0?fmt(y.debito):"0.00"}</td>
                <td class="text-right font-mono ${y.credito>0?"text-rose-700 font-semibold":"text-gray-400"}">${y.credito>0?fmt(y.credito):"0.00"}</td>
                <td class="text-right font-mono font-bold" style="color:${U.color}">${U.text}</td>
              </tr>`}).join(""):`
              <tr>
                <td colspan="8" class="text-center py-6 text-gray-400">No se registraron movimientos contables en este período.</td>
              </tr>
            `}
          </tbody>
          <tfoot>
            <tr class="font-bold" style="background:#F1F5F9; color:#0D2137; border-top:2px solid #CBD5E1">
              <td colspan="5" class="text-right">TOTALES DEL PERÍODO:</td>
              <td class="text-right text-emerald-700">${fmt(a)}</td>
              <td class="text-right text-rose-700">${fmt(e)}</td>
              <td class="text-right" style="color:${N.color}">${N.text}</td>
            </tr>
          </tfoot>
        </table>
      </div>`}catch(_){t.innerHTML=`<div class="p-6 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>Error al consultar estado de cuenta: ${s(_.message)}</div>`}}async function za(){const t=window.lastAccountStatementData;if(!t)return showToast("Genera primero el estado de cuenta.","warning");try{const r=re();if(!r)return;const d=!!(t.isPropertyMode&&t.prop),C=t.prop||{},m=t.third||{},D=new r("p","pt","letter"),S=await Kt(),E=le(D,S,{title:d?"ESTADO DE CUENTA POR UNIDAD HABITACIONAL":"ESTADO DE CUENTA POR TERCERO",subtitles:[d?`UNIDAD: [${C.code||""}] ${C.name||""}`:`TERCERO: ${m.name||""} (${m.doc_number||""})`,`PERÍODO: DEL ${t.dateFrom} AL ${t.dateTo}`]});let I=E.startY;const v=E.marginLeft,i=E.marginRight;D.setFillColor(248,250,252),D.setDrawColor(226,232,240),D.roundedRect(v,I,i-v,45,4,4,"FD"),D.setFont("helvetica","bold"),D.setFontSize(9),D.setTextColor(13,33,55),d?(D.text(`Unidad Habitacional: [${C.code||"S/C"}] ${C.name||"S.N."}`,v+10,I+15),D.setFont("helvetica","normal"),D.setFontSize(8),D.setTextColor(80,80,80),D.text(`Torre: ${C.tower||"N/A"}  |  Apto/Local: ${C.apartment||"N/A"}  |  Coeficiente: ${C.coef_participacion?Number(C.coef_participacion).toFixed(4)+"%":"N/A"}`,v+10,I+28),D.text(`Período Consultado: ${t.dateFrom} al ${t.dateTo}`,v+10,I+39)):(D.text(`Tercero: ${m.name||"S.N."}`,v+10,I+15),D.setFont("helvetica","normal"),D.setFontSize(8),D.setTextColor(80,80,80),D.text(`NIT / Doc: ${m.doc_number||"N/A"}  |  Teléfono: ${m.phone||"N/A"}`,v+10,I+28),D.text(`Dirección: ${m.address||"N/A"} ${m.city?`- ${m.city}`:""}  |  Correo: ${m.email||"N/A"}`,v+10,I+39)),I+=55,D.setFont("helvetica","bold"),D.setFontSize(8),D.setTextColor(13,33,55),D.text(`Saldo Anterior: ${ct(t.initialBalance)} COP`,v,I),D.text(`Total Débitos: $ ${Q(t.totalDebits)}`,v+160,I),D.text(`Total Créditos: $ ${Q(t.totalCredits)}`,v+310,I),D.text(`Saldo Final: ${ct(t.finalBalance)} COP`,v+440,I),I+=15;const g=[];g.push([t.dateFrom,"—","—","—","SALDO ANTERIOR","—","—",ct(t.initialBalance)]);for(const o of t.processedLines)g.push([o.fecha,o.comprobante,o.doc_cruce,o.cuenta,o.descripcion,o.debito>0?Q(o.debito):"0.00",o.credito>0?Q(o.credito):"0.00",ct(o.saldo)]);g.push([{content:"TOTALES PERÍODO",colSpan:5,styles:{fontStyle:"bold",halign:"right",fillColor:[241,245,249]}},{content:Q(t.totalDebits),styles:{fontStyle:"bold",halign:"right",fillColor:[241,245,249]}},{content:Q(t.totalCredits),styles:{fontStyle:"bold",halign:"right",fillColor:[241,245,249]}},{content:ct(t.finalBalance),styles:{fontStyle:"bold",halign:"right",fillColor:[241,245,249]}}]),D.autoTable({startY:I,head:[["Fecha","Comprobante","Doc. Cruce","Cuenta","Descripción","Débito","Crédito","Saldo Acum."]],body:g,theme:"plain",margin:{top:I,left:E.marginLeft,right:24,bottom:35},styles:{font:"helvetica",fontSize:6.5,textColor:[55,55,55],cellPadding:2.5,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:7,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:48},1:{cellWidth:65},2:{cellWidth:55},3:{cellWidth:100},4:{cellWidth:140},5:{cellWidth:52,halign:"right"},6:{cellWidth:52,halign:"right"},7:{cellWidth:52,halign:"right"}},didDrawPage:o=>te(D,o.pageNumber)});const _=d?C.code||"unidad":m.doc_number||"tercero";D.save(`estado_cuenta_${_}_${t.dateFrom}_${t.dateTo}.pdf`)}catch(r){showToast(`Error al generar PDF: ${r.message}`,"error")}}function Ga(){const t=window.lastAccountStatementData;if(!t)return showToast("Genera primero el estado de cuenta.","warning");try{const r=!!(t.isPropertyMode&&t.prop),d=t.prop||{},C=t.third||{},m=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:""},S=[[m.companyNit?`${m.companyName.toUpperCase()} — NIT: ${m.companyNit}`:m.companyName.toUpperCase()],[r?"REPORTE: ESTADO DE CUENTA POR UNIDAD HABITACIONAL":"REPORTE: ESTADO DE CUENTA POR TERCERO"],[r?`Unidad: [${d.code||""}] ${d.name||""}`:`Tercero: ${C.name||""} (NIT/Doc: ${C.doc_number||""})`],[`Período: Del ${t.dateFrom} al ${t.dateTo}`],[`Fecha de Generación: ${todayStr()}`],[],["FECHA","COMPROBANTE","DOC. CRUCE","CUENTA","DESCRIPCIÓN","DÉBITO ($)","CRÉDITO ($)","SALDO ACUMULADO ($)"],[t.dateFrom,"—","—","—","SALDO ANTERIOR",0,0,t.initialBalance]];for(const i of t.processedLines)S.push([i.fecha,i.comprobante,i.doc_cruce,i.cuenta,i.descripcion,i.debito,i.credito,i.saldo]);S.push(["TOTALES PERÍODO","","","","",t.totalDebits,t.totalCredits,t.finalBalance]);const E=window.XLSX.utils.aoa_to_sheet(S),I=window.XLSX.utils.book_new();window.XLSX.utils.book_append_sheet(I,E,"Estado de Cuenta");const v=r?d.code||"unidad":C.doc_number||"tercero";window.XLSX.writeFile(I,`Estado_Cuenta_${v}_${t.dateFrom}_${t.dateTo}.xlsx`)}catch(r){showToast(`Error al exportar Excel: ${r.message}`,"error")}}window.renderCostCentersReport=Jo;window.renderAccountStatementReport=Ko;async function Xo(){var i,g,_,o,k,u,h;const t=Gt();if(!t)return;let r=[];try{r=await pb.listAll("third_parties",{filter:'type="EMPLEADO" || type="VENDEDOR"',sort:"name",fields:"id,name,doc_number"})}catch{}const d=new Date,C=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-01`,m=todayStr();t.innerHTML=`
    <div class="p-4 border-b" style="border-color:#F3F4F6">
      <h4 class="font-bold mb-3" style="color:#0D2137"><i class="fas fa-user-tag text-teal-600 mr-2"></i>Reporte de Ventas por Vendedor / Asesor Comercial</h4>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
        <div class="form-group">
          <label class="form-label">Desde</label>
          <input id="sv-start" type="date" class="form-input" value="${C}">
        </div>
        <div class="form-group">
          <label class="form-label">Hasta</label>
          <input id="sv-end" type="date" class="form-input" value="${m}">
        </div>
        <div class="form-group">
          <label class="form-label">Vendedor / Asesor</label>
          <select id="sv-seller" class="form-input">
            <option value="">Todos los Vendedores</option>
            <option value="sin_vendedor">Sin vendedor asignado</option>
            ${r.map(c=>`<option value="${s(c.id)}">${s(c.name)}${c.doc_number?` (${s(c.doc_number)})`:""}</option>`).join("")}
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
  `;let D=[],S=[],E={};const I=(c,p)=>{const n=document.getElementById("sv-start"),a=document.getElementById("sv-end");n&&(n.value=c),a&&(a.value=p),v()};(i=$("#sv-preset-today"))==null||i.addEventListener("click",()=>I(todayStr(),todayStr())),(g=$("#sv-preset-month"))==null||g.addEventListener("click",()=>{const c=new Date,p=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-01`;I(p,todayStr())}),(_=$("#sv-preset-prev-month"))==null||_.addEventListener("click",()=>{const c=new Date;c.setMonth(c.getMonth()-1);const p=c.getFullYear(),n=String(c.getMonth()+1).padStart(2,"0"),a=new Date(p,c.getMonth()+1,0).getDate();I(`${p}-${n}-01`,`${p}-${n}-${String(a).padStart(2,"0")}`)}),(o=$("#sv-preset-year"))==null||o.addEventListener("click",()=>{const c=new Date().getFullYear();I(`${c}-01-01`,todayStr())});const v=async()=>{const c=$("#sv-results");if(!c)return;const p=getInputVal("sv-start"),n=getInputVal("sv-end"),a=getSelectVal("sv-seller")||"",e=getSelectVal("sv-pay-method")||"";if(!p||!n)return showToast("Selecciona el rango de fechas.","warning");c.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando ventas por vendedor...</div>';try{let b=await pb.send(`/api/gravy/report-sales-by-seller?startDate=${encodeURIComponent(p)}&endDate=${encodeURIComponent(n)}&sellerId=${encodeURIComponent(a)}${$e()}`,{method:"GET"}).catch(()=>[]);e&&(b=b.filter(M=>String(M.payment_method||"").toUpperCase()===e.toUpperCase()));let f=b;if(a&&(a==="sin_vendedor"?f=f.filter(M=>!M.seller_id||M.seller_name==="Sin Vendedor"):f=f.filter(M=>M.seller_id===a)),e&&(f=f.filter(M=>String(M.payment_method||"").toUpperCase()===e)),!f.length){c.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-inbox mr-2"></i>No se encontraron ventas para los filtros seleccionados.</div>',D=[],S=[],$("#btn-exp-sv")&&($("#btn-exp-sv").disabled=!0),$("#btn-pdf-sv")&&($("#btn-pdf-sv").disabled=!0);return}const R=new Map;let N=0,y=0,U=0,H=0;for(const M of f){const B=M.seller_name||"Sin Vendedor";R.has(B)||R.set(B,[]),R.get(B).push(M),N+=Number(M.subtotal||0),y+=Number(M.iva_total||0),U+=Number(M.ret_total||0),H+=Number(M.total||0)}const T=f.length,P=T?H/T:0;let z="N/A",A=0;for(const[M,B]of R.entries()){const O=B.reduce((K,rt)=>K+Number(rt.total||0),0);O>A&&(A=O,z=M)}const F=r.find(M=>M.id===a),G=a==="sin_vendedor"?"Sin Vendedor Asignado":F?F.name:"Todos los Vendedores",L=`
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3 p-4 bg-slate-50 border-b" style="border-color:#F1F5F9">
          <div class="bg-white p-3.5 rounded-xl border border-slate-200">
            <p class="text-xs font-medium text-slate-500 uppercase">Total Ventas ($)</p>
            <p class="text-lg font-bold text-slate-900 mt-1">${fmt(H)}</p>
          </div>
          <div class="bg-white p-3.5 rounded-xl border border-slate-200">
            <p class="text-xs font-medium text-slate-500 uppercase">Facturas Emitidas</p>
            <p class="text-lg font-bold text-slate-900 mt-1">${fmtN(T)}</p>
          </div>
          <div class="bg-white p-3.5 rounded-xl border border-slate-200">
            <p class="text-xs font-medium text-slate-500 uppercase">Ticket Promedio</p>
            <p class="text-lg font-bold text-teal-700 mt-1">${fmt(P)}</p>
          </div>
          <div class="bg-white p-3.5 rounded-xl border border-slate-200">
            <p class="text-xs font-medium text-slate-500 uppercase">Vendedor Destacado</p>
            <p class="text-sm font-bold text-indigo-900 mt-1 truncate" title="${s(z)}">${s(z)} (${fmt(A)})</p>
          </div>
        </div>
      `,w=[],V=[];for(const[M,B]of R.entries()){const O=B.reduce((X,ot)=>X+Number(ot.subtotal||0),0),K=B.reduce((X,ot)=>X+Number(ot.iva_total||0),0),rt=B.reduce((X,ot)=>X+Number(ot.ret_total||0),0),st=B.reduce((X,ot)=>X+Number(ot.total||0),0),ut=B.length?st/B.length:0;w.push(`
          <tr style="background:#F1F5F9">
            <td colspan="8" style="font-weight:700;padding:8px 12px;font-size:13px;color:#0F172A;border-top:1px solid #CBD5E1">
              <i class="fas fa-user-tag mr-2" style="color:#0D9488"></i>${s(M)}
              <span class="text-xs font-normal text-slate-500 ml-2">(${B.length} facturas · Ticket Promedio: ${fmt(ut)})</span>
            </td>
          </tr>
        `);for(const X of B)w.push(`
            <tr>
              <td class="font-mono text-xs font-semibold">${s(X.invoice_number)}</td>
              <td class="text-xs">${s(X.invoice_date)}</td>
              <td class="text-xs font-medium">${s(X.customer_doc?`${X.customer_doc} - ${X.customer_name}`:X.customer_name)}</td>
              <td class="text-xs"><span class="badge badge-gray">${s(X.payment_method||"EFECTIVO")}</span></td>
              <td class="text-xs text-right">${fmt(X.subtotal)}</td>
              <td class="text-xs text-right">${fmt(X.iva_total)}</td>
              <td class="text-xs text-right">${fmt(X.ret_total)}</td>
              <td class="text-xs text-right font-bold" style="color:#0F172A">${fmt(X.total)}</td>
            </tr>
          `),V.push({vendedor:M,vendedor_doc:X.seller_doc||"",factura:X.invoice_number,fecha:X.invoice_date,cliente:X.customer_name,cliente_doc:X.customer_doc,metodo_pago:X.payment_method,subtotal:X.subtotal,iva:X.iva_total,retencion:X.ret_total,total:X.total});w.push(`
          <tr style="background:#F8FAFC;border-bottom:2px solid #E2E8F0">
            <td colspan="4" class="font-bold text-xs" style="padding-left:24px;color:#334155">Subtotal ${s(M)}</td>
            <td class="font-bold text-xs text-right">${fmt(O)}</td>
            <td class="font-bold text-xs text-right">${fmt(K)}</td>
            <td class="font-bold text-xs text-right">${fmt(rt)}</td>
            <td class="font-bold text-xs text-right" style="color:#0D9488">${fmt(st)}</td>
          </tr>
        `)}c.innerHTML=`
        ${L}
        <div class="p-4 border-b flex flex-wrap justify-between items-center" style="border-color:#F3F4F6">
          <p class="text-sm" style="color:#6B7280">Período: <strong>${s(p)} a ${s(n)}</strong> · Vendedor: <strong>${s(G)}</strong> · Facturas: <strong>${fmtN(f.length)}</strong></p>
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
            <tbody>${w.join("")}</tbody>
            <tfoot>
              <tr style="background:#E2E8F0">
                <td colspan="4" class="font-bold text-slate-900">Total General</td>
                <td class="font-bold text-right text-slate-900">${fmt(N)}</td>
                <td class="font-bold text-right text-slate-900">${fmt(y)}</td>
                <td class="font-bold text-right text-slate-900">${fmt(U)}</td>
                <td class="font-bold text-right text-teal-800" style="font-size:13px">${fmt(H)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      `,D=V,S=f,E={startDate:p,endDate:n,sellerLabel:G,payMethod:e,globalSubtotal:N,globalIva:y,globalRet:U,globalTotal:H},$("#btn-exp-sv")&&($("#btn-exp-sv").disabled=!D.length),$("#btn-pdf-sv")&&($("#btn-pdf-sv").disabled=!S.length)}catch(l){c.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${s(l.message)}</div>`,D=[],S=[],$("#btn-exp-sv")&&($("#btn-exp-sv").disabled=!0),$("#btn-pdf-sv")&&($("#btn-pdf-sv").disabled=!0)}};(k=$("#btn-gen-sv"))==null||k.addEventListener("click",v),(u=$("#btn-exp-sv"))==null||u.addEventListener("click",()=>{D.length&&exportToExcel(D,[{key:"vendedor",label:"Vendedor / Asesor"},{key:"vendedor_doc",label:"Doc Vendedor"},{key:"factura",label:"No. Factura"},{key:"fecha",label:"Fecha"},{key:"cliente",label:"Cliente"},{key:"cliente_doc",label:"Doc Cliente"},{key:"metodo_pago",label:"Método Pago"},{key:"subtotal",label:"Subtotal"},{key:"iva",label:"IVA"},{key:"retencion",label:"Retención"},{key:"total",label:"Total"}],`ventas_por_vendedor_${E.startDate}_${E.endDate}`)}),(h=$("#btn-pdf-sv"))==null||h.addEventListener("click",async()=>{if(S.length)try{const c=re();if(!c)return;const{startDate:p,endDate:n,sellerLabel:a,globalSubtotal:e,globalIva:l,globalRet:b,globalTotal:f}=E,R=await Kt(),N=new c({orientation:"landscape",unit:"pt",format:"letter"}),y=le(N,R,{title:"Reporte de Ventas por Vendedor",subtitles:[`Período: ${p} a ${n}`,`Vendedor: ${a||"Todos los Vendedores"}`]}),U=new Map;for(const z of S){const A=z.seller_name||"Sin Vendedor";U.has(A)||U.set(A,[]),U.get(A).push(z)}const H=[],T=new Set;let P=0;for(const[z,A]of U.entries()){H.push([{content:z,colSpan:8,styles:{fontStyle:"bold",fillColor:[240,244,248],textColor:[13,33,55]}}]),P++;let F=0,G=0,L=0,w=0;for(const V of A)H.push([V.invoice_number,V.invoice_date,V.customer_doc?`${V.customer_doc} - ${V.customer_name}`:V.customer_name,V.payment_method||"EFECTIVO",Q(V.subtotal),Q(V.iva_total),Q(V.ret_total),Q(V.total)]),F+=Number(V.subtotal||0),G+=Number(V.iva_total||0),L+=Number(V.ret_total||0),w+=Number(V.total||0),P++;H.push([`Subtotal ${z}`,"","","",Q(F),Q(G),Q(L),Q(w)]),T.add(P++)}H.push(["TOTAL GENERAL","","","",Q(e),Q(l),Q(b),Q(f)]),N.autoTable({startY:y.startY,head:[["No. Factura","Fecha","Cliente","Método Pago","Subtotal","IVA","Retención","Total"]],body:H,theme:"plain",margin:{top:y.startY,left:y.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:7.5,textColor:[55,55,55],cellPadding:2.5,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:7.8,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:70},1:{cellWidth:55},2:{cellWidth:230},3:{cellWidth:75},4:{cellWidth:65,halign:"right"},5:{cellWidth:55,halign:"right"},6:{cellWidth:55,halign:"right"},7:{cellWidth:70,halign:"right"}},didParseCell:z=>{if(z.section!=="body")return;const A=z.row.index===H.length-1,F=T.has(z.row.index);A?(z.cell.styles.fontStyle="bold",z.cell.styles.fillColor=[236,236,236],z.cell.styles.textColor=[13,33,55],z.cell.styles.lineWidth={top:.2},z.cell.styles.lineColor=[13,33,55]):F&&(z.cell.styles.fontStyle="bold",z.cell.styles.fillColor=[248,250,252],z.cell.styles.textColor=[13,148,136],z.cell.styles.lineWidth={top:.1},z.cell.styles.lineColor=[200,200,200])},didDrawPage:z=>te(N,z.pageNumber)}),N.save(`ventas_por_vendedor_${p}_${n}.pdf`)}catch(c){showToast(`Error al generar PDF: ${c.message}`,"error")}})}window.renderSalesBySellerReport=Xo;function qe(t,r){const d=`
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
  `,C=new Blob([d],{type:"application/vnd.ms-excel;charset=utf-8;"}),m=document.createElement("a");m.href=URL.createObjectURL(C),m.setAttribute("download",`${r}.xls`),document.body.appendChild(m),m.click(),document.body.removeChild(m)}async function Qo(){var _,o;const t=Gt();if(!t)return;t.innerHTML='<div class="p-8 text-center text-slate-500 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Preparando filtros de nómina...</div>';const[r,d]=await Promise.all([pb.listAll("payroll_periods",{sort:"-date_from"}).catch(()=>[]),pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}).catch(()=>[])]),C=new Map;d.forEach(k=>C.set(k.id,k)),t.innerHTML=`
    <div class="space-y-4 text-xs font-sans">
      <!-- Filtros Superiores con Botón de Consulta -->
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-end gap-3 shadow-xs">
        <div class="form-group mb-0 flex-1 min-w-[200px]">
          <label class="form-label font-bold text-slate-700 text-xs">Período de Liquidación</label>
          <select id="rps-period-sel" class="form-input text-xs bg-white text-slate-900 border-slate-300">
            <option value="ALL">Todos los Períodos Registrados</option>
            ${r.map(k=>`<option value="${k.id}">${window.esc(k.name)} (${k.date_from} al ${k.date_to})</option>`).join("")}
          </select>
        </div>
        <div class="form-group mb-0 flex-1 min-w-[200px]">
          <label class="form-label font-bold text-slate-700 text-xs">Colaborador / Empleado</label>
          <select id="rps-emp-sel" class="form-input text-xs bg-white text-slate-900 border-slate-300">
            <option value="ALL">Todos los Colaboradores</option>
            ${d.map(k=>`<option value="${k.id}">${window.esc(k.doc_number||"")} - ${window.esc(k.first_name&&k.last_name?`${k.first_name} ${k.last_name}`:k.name||"Colaborador")}</option>`).join("")}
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
  `;const m=document.getElementById("rps-period-sel"),D=document.getElementById("rps-emp-sel"),S=document.getElementById("rps-btn-query"),E=document.getElementById("rps-empty-state"),I=document.getElementById("rps-results-wrap"),v=document.getElementById("rps-tbody"),i=document.getElementById("rps-tfoot"),g=async()=>{S.disabled=!0,S.innerHTML='<i class="fas fa-spinner fa-spin"></i> Consultando...',E.classList.add("hidden"),I.classList.remove("hidden"),v.innerHTML='<tr><td colspan="14" class="p-8 text-center text-slate-400 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando liquidaciones en base de datos...</td></tr>',i.innerHTML="";try{const k=(m==null?void 0:m.value)||"ALL",u=(D==null?void 0:D.value)||"ALL",h=[];k!=="ALL"&&h.push(`period_id="${pb.escapeFilterValue(k)}"`),u!=="ALL"&&h.push(`employee_id="${pb.escapeFilterValue(u)}"`);const c=h.join(" && "),p=await pb.listAll("payroll_lines",{filter:c,expand:"period_id,employee_id"}).catch(()=>[]);if(!p.length){v.innerHTML='<tr><td colspan="14" class="p-8 text-center text-slate-400 font-sans">No se encontraron liquidaciones de nómina con los criterios seleccionados.</td></tr>',i.innerHTML="",document.getElementById("kpi-rps-count").innerText="0",document.getElementById("kpi-rps-dev").innerText="$0",document.getElementById("kpi-rps-ded").innerText="$0",document.getElementById("kpi-rps-net").innerText="$0";return}let n=0,a=0,e=0,l=0,b=0,f=0,R=0,N=0,y=0,U=0,H=0;v.innerHTML=p.map(T=>{var x,Y,J,Z;const P=((x=T.expand)==null?void 0:x.employee_id)||C.get(T.employee_id)||{},z=(P.first_name||"").trim(),A=(P.last_name||"").trim(),F=z&&A?`${z} ${A}`:P.name||P.commercial_name||"Colaborador",G=P.doc_number||"—",L=((J=(Y=T.expand)==null?void 0:Y.period_id)==null?void 0:J.name)||"Período",w=Number(T.days_worked||30),V=Number(T.salary_base||0),M=Number(T.transport_allowance||0),B=Number(T.overtime||0);let O=0,K=0;try{if(T.notes){const et=JSON.parse(T.notes),tt=(Z=et==null?void 0:et.payroll_meta)==null?void 0:Z.concept_amounts;tt&&(O=Number(tt.bonificacion||0)+Number(tt.comisiones||0)+Number(tt.aux_no_salariales||0)+Number(tt.otros_ingresos||0)+Number(tt.rodamiento||0),K=Number(tt.embargo||0)+Number(tt.cxc||0)+Number(tt.libranza||0)+Number(tt.prestamos||0))}}catch{}const rt=Number(T.deduction_health||0),st=Number(T.deduction_pension||0),ut=Number(T.solidarity_fund||0),X=Number(T.withholding_tax||0),ot=Number(T.deduction_other||0)+K+X,W=rt+st+ut+ot,j=Number(T.net_pay||0),q=j>0?j+W:V+M+B+O;return n+=V,a+=M,e+=B,l+=O,b+=q,f+=rt,R+=st,N+=ut,y+=ot,U+=W,H+=j,`
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="p-2.5">
              <div class="font-bold text-slate-900">${window.esc(F)}</div>
              <div class="text-[10px] text-slate-500 font-mono">${window.esc(G)}</div>
            </td>
            <td class="p-2.5 text-slate-600 font-medium">${window.esc(L)}</td>
            <td class="p-2.5 text-center font-bold text-slate-700">${w}</td>
            <td class="p-2.5 text-right font-mono">${fmt(V)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(M)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(B)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(O)}</td>
            <td class="p-2.5 text-right font-mono font-bold text-emerald-700 bg-emerald-50/30">${fmt(q)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(rt)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(st)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(ut)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(ot)}</td>
            <td class="p-2.5 text-right font-mono font-bold text-rose-700 bg-rose-50/30">${fmt(W)}</td>
            <td class="p-2.5 text-right font-mono font-black text-indigo-950 bg-indigo-50/40">${fmt(j)}</td>
          </tr>
        `}).join(""),i.innerHTML=`
        <tr>
          <td class="p-2.5" colspan="2">TOTALES CONSOLIDADOS (${p.length} Registros)</td>
          <td class="p-2.5 text-center">—</td>
          <td class="p-2.5 text-right font-mono">${fmt(n)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(a)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(e)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(l)}</td>
          <td class="p-2.5 text-right font-mono font-black text-emerald-800 bg-emerald-100/40">${fmt(b)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(f)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(R)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(N)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(y)}</td>
          <td class="p-2.5 text-right font-mono font-black text-rose-800 bg-rose-100/40">${fmt(U)}</td>
          <td class="p-2.5 text-right font-mono font-black text-indigo-950 bg-indigo-100/50 text-sm">${fmt(H)}</td>
        </tr>
      `,document.getElementById("kpi-rps-count").innerText=String(p.length),document.getElementById("kpi-rps-dev").innerText=fmt(b),document.getElementById("kpi-rps-ded").innerText=fmt(U),document.getElementById("kpi-rps-net").innerText=fmt(H)}finally{S.disabled=!1,S.innerHTML='<i class="fas fa-search"></i> Consultar Reporte'}};S==null||S.addEventListener("click",g),(_=document.getElementById("rps-btn-excel"))==null||_.addEventListener("click",()=>{var c;const k=document.getElementById("tbl-payroll-sabana");if(!k)return;const h=(((c=m.selectedOptions[0])==null?void 0:c.text)||"Periodo").replace(/[^a-zA-Z0-9]/g,"_").slice(0,30);qe(k.outerHTML,`Sabana_Nomina_${h}_${todayStr()}`)}),(o=document.getElementById("rps-btn-print"))==null||o.addEventListener("click",()=>{window.print()})}async function Zo(){var g,_;const t=Gt();if(!t)return;t.innerHTML='<div class="p-8 text-center text-slate-500 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Preparando filtros de provisiones...</div>';const[r,d]=await Promise.all([pb.listAll("payroll_periods",{sort:"-date_from"}).catch(()=>[]),pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}).catch(()=>[])]),C=new Map;d.forEach(o=>C.set(o.id,o)),t.innerHTML=`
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
  `;const m=document.getElementById("rpp-period-sel"),D=document.getElementById("rpp-btn-query"),S=document.getElementById("rpp-empty-state"),E=document.getElementById("rpp-results-wrap"),I=document.getElementById("rpp-tbody"),v=document.getElementById("rpp-tfoot"),i=async()=>{D.disabled=!0,D.innerHTML='<i class="fas fa-spinner fa-spin"></i> Calculando...',S.classList.add("hidden"),E.classList.remove("hidden"),I.innerHTML='<tr><td colspan="12" class="p-8 text-center text-slate-400 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando liquidaciones en base de datos...</td></tr>',v.innerHTML="";try{const o=(m==null?void 0:m.value)||"ALL",k=o!=="ALL"?`period_id="${pb.escapeFilterValue(o)}"`:"",u=await pb.listAll("payroll_lines",{filter:k,expand:"period_id,employee_id"}).catch(()=>[]);if(!u.length){I.innerHTML='<tr><td colspan="12" class="p-8 text-center text-slate-400">No hay liquidaciones registradas para calcular provisiones con los filtros seleccionados.</td></tr>',v.innerHTML="",document.getElementById("kpi-rpp-ibc").innerText="$0",document.getElementById("kpi-rpp-prov").innerText="$0",document.getElementById("kpi-rpp-ss").innerText="$0",document.getElementById("kpi-rpp-total").innerText="$0";return}let h=0,c=0,p=0,n=0,a=0,e=0,l=0,b=0,f=0,R=0,N=0;I.innerHTML=u.map(y=>{var j,q,x;const U=((j=y.expand)==null?void 0:j.employee_id)||C.get(y.employee_id)||{},H=(U.first_name||"").trim(),T=(U.last_name||"").trim(),P=H&&T?`${H} ${T}`:U.name||U.commercial_name||"Colaborador",z=U.doc_number||"—";let A=0;try{if(y.notes){const Y=JSON.parse(y.notes);A=Number(((q=Y==null?void 0:Y.payroll_meta)==null?void 0:q.ibc_ss)||((x=Y==null?void 0:Y.payroll_meta)==null?void 0:x.ibc)||0)}}catch{}const F=A>0?A:Number(y.salary_base||0),G=Number(y.cesantias||0),L=Number(y.intereses_ces||0),w=Number(y.prima||0),V=Number(y.vacaciones||0),M=G+L+w+V,B=Number(y.employer_pension||0),O=Number(y.employer_arl||0),K=Number(y.caja_comp||0),rt=Number(y.employer_health||0),st=Number(y.sena||0),ut=Number(y.icbf||0),X=B+O+K+rt+st+ut,ot=Number(y.net_pay||0)+Number(y.deduction_health||0)+Number(y.deduction_pension||0)+Number(y.solidarity_fund||0)+Number(y.withholding_tax||0),W=(ot>0?ot:F)+M+X;return h+=F,c+=G,p+=L,n+=w,a+=V,e+=M,l+=B,b+=O,f+=K,R+=X,N+=W,`
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="p-2.5">
              <div class="font-bold text-slate-900">${window.esc(P)}</div>
              <div class="text-[10px] text-slate-500 font-mono">${window.esc(z)}</div>
            </td>
            <td class="p-2.5 text-right font-mono font-semibold">${fmt(F)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(G)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(L)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(w)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(V)}</td>
            <td class="p-2.5 text-right font-mono font-bold text-amber-700 bg-amber-50/30">${fmt(M)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(B)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(O)}</td>
            <td class="p-2.5 text-right font-mono text-slate-600">${fmt(K)}</td>
            <td class="p-2.5 text-right font-mono font-bold text-blue-700 bg-blue-50/30">${fmt(X)}</td>
            <td class="p-2.5 text-right font-mono font-black text-purple-950 bg-purple-50/40">${fmt(W)}</td>
          </tr>
        `}).join(""),v.innerHTML=`
        <tr>
          <td class="p-2.5">TOTALES CONSOLIDADOS (${u.length} Liquidaciones)</td>
          <td class="p-2.5 text-right font-mono font-black">${fmt(h)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(c)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(p)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(n)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(a)}</td>
          <td class="p-2.5 text-right font-mono font-black text-amber-900 bg-amber-100/50">${fmt(e)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(l)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(b)}</td>
          <td class="p-2.5 text-right font-mono">${fmt(f)}</td>
          <td class="p-2.5 text-right font-mono font-black text-blue-900 bg-blue-100/50">${fmt(R)}</td>
          <td class="p-2.5 text-right font-mono font-black text-purple-950 bg-purple-100/60 text-sm">${fmt(N)}</td>
        </tr>
      `,document.getElementById("kpi-rpp-ibc").innerText=fmt(h),document.getElementById("kpi-rpp-prov").innerText=fmt(e),document.getElementById("kpi-rpp-ss").innerText=fmt(R),document.getElementById("kpi-rpp-total").innerText=fmt(N)}finally{D.disabled=!1,D.innerHTML='<i class="fas fa-calculator"></i> Consultar Provisiones'}};D==null||D.addEventListener("click",i),(g=document.getElementById("rpp-btn-excel"))==null||g.addEventListener("click",()=>{var h;const o=document.getElementById("tbl-payroll-provisions");if(!o)return;const u=(((h=m.selectedOptions[0])==null?void 0:h.text)||"Periodo").replace(/[^a-zA-Z0-9]/g,"_").slice(0,30);qe(o.outerHTML,`Provisiones_Nomina_${u}_${todayStr()}`)}),(_=document.getElementById("rpp-btn-print"))==null||_.addEventListener("click",()=>window.print())}async function ta(){var o,k;const t=Gt();if(!t)return;t.innerHTML='<div class="p-8 text-center text-slate-500 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Preparando filtros de novedades...</div>';const[r,d]=await Promise.all([pb.listAll("payroll_periods",{sort:"-date_from"}).catch(()=>[]),pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}).catch(()=>[])]),C=new Map;d.forEach(u=>C.set(u.id,u));const m=[{code:"ALL",label:"Todas las Novedades"},{code:"HED",label:"Hora Extra Diurna (25%)"},{code:"HEN",label:"Hora Extra Nocturna (75%)"},{code:"HRN",label:"Recargo Nocturno Ordinario (35%)"},{code:"HEDDF",label:"Extra Diurna Dominical/Festiva (100%)"},{code:"HENDF",label:"Extra Nocturna Dominical/Festiva (150%)"},{code:"HRDDF",label:"Recargo Dominical/Festivo Ordinario (75%)"},{code:"INCAPACIDAD_GENERAL",label:"Incapacidad Médica General"},{code:"INCAPACIDAD_LABORAL",label:"Incapacidad Accidente Laboral (ARL)"},{code:"LICENCIA_REMUNERADA",label:"Licencia Remunerada"},{code:"LICENCIA_NO_REMUNERADA",label:"Licencia No Remunerada / Suspensión"},{code:"VACACIONES",label:"Vacaciones Disfrutadas"},{code:"BONIFICACION",label:"Bonificación Salarial / No Salarial"},{code:"COMISION",label:"Comisiones de Ventas"},{code:"OTRO",label:"Otras Novedades y Ajustes"}];t.innerHTML=`
    <div class="space-y-4 text-xs font-sans">
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-end gap-3 shadow-xs">
        <div class="form-group mb-0 flex-1 min-w-[180px]">
          <label class="form-label font-bold text-slate-700 text-xs">Tipo de Novedad</label>
          <select id="rpn-type-sel" class="form-input text-xs bg-white text-slate-900 border-slate-300">
            ${m.map(u=>`<option value="${u.code}">${u.label}</option>`).join("")}
          </select>
        </div>
        <div class="form-group mb-0 flex-1 min-w-[180px]">
          <label class="form-label font-bold text-slate-700 text-xs">Período</label>
          <select id="rpn-period-sel" class="form-input text-xs bg-white text-slate-900 border-slate-300">
            <option value="ALL">Todos los Períodos</option>
            ${r.map(u=>`<option value="${u.id}">${window.esc(u.name)}</option>`).join("")}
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
  `;const D=document.getElementById("rpn-type-sel"),S=document.getElementById("rpn-period-sel"),E=document.getElementById("rpn-btn-query"),I=document.getElementById("rpn-empty-state"),v=document.getElementById("rpn-results-wrap"),i=document.getElementById("rpn-tbody"),g=document.getElementById("rpn-tfoot"),_=async()=>{E.disabled=!0,E.innerHTML='<i class="fas fa-spinner fa-spin"></i> Consultando...',I.classList.add("hidden"),v.classList.remove("hidden"),i.innerHTML='<tr><td colspan="7" class="p-8 text-center text-slate-400 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando novedades en base de datos...</td></tr>',g.innerHTML="";try{const u=(D==null?void 0:D.value)||"ALL",h=(S==null?void 0:S.value)||"ALL",c=[];h!=="ALL"&&c.push(`period_id="${pb.escapeFilterValue(h)}"`),u!=="ALL"&&c.push(`type="${pb.escapeFilterValue(u)}"`);const p=c.join(" && "),n=await pb.listAll("payroll_novelties",{filter:p,expand:"period_id,employee_id",sort:"-created"}).catch(()=>[]);if(!n.length){i.innerHTML='<tr><td colspan="7" class="p-8 text-center text-slate-400">No se encontraron novedades registradas con estos filtros.</td></tr>',g.innerHTML="",document.getElementById("kpi-rpn-count").innerText="0",document.getElementById("kpi-rpn-hours").innerText="0 h",document.getElementById("kpi-rpn-days").innerText="0 d",document.getElementById("kpi-rpn-val").innerText="$0";return}let a=0,e=0,l=0;i.innerHTML=n.map(b=>{var A,F,G,L;const f=((A=b.expand)==null?void 0:A.employee_id)||C.get(b.employee_id)||{},R=(f.first_name||"").trim(),N=(f.last_name||"").trim(),y=R&&N?`${R} ${N}`:f.name||f.commercial_name||"Colaborador",U=((G=(F=b.expand)==null?void 0:F.period_id)==null?void 0:G.name)||"Período",H=Number(b.qty!==void 0?b.qty:b.quantity||0),T=Number(b.amount||0),P=b.type||b.novelty_type||"",z=((L=m.find(w=>w.code===P))==null?void 0:L.label)||P||"Novedad";return P.startsWith("H")||P.includes("EXTRA")||P.includes("RECARGO")?a+=H:(P.includes("INCAPACIDAD")||P.includes("LICENCIA")||P.includes("VACACIONES"))&&(e+=H),l+=T,`
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="p-2.5 font-mono text-slate-600">${(b.date_from||b.created||"—").slice(0,10)}</td>
            <td class="p-2.5 font-bold text-slate-900">${window.esc(y)}</td>
            <td class="p-2.5 text-slate-600 font-medium">${window.esc(U)}</td>
            <td class="p-2.5">
              <span class="inline-block px-2 py-0.5 rounded-md font-semibold text-[11px] bg-slate-100 text-slate-800 border border-slate-200">
                ${window.esc(z)}
              </span>
            </td>
            <td class="p-2.5 text-center font-bold font-mono text-slate-800">${H}</td>
            <td class="p-2.5 text-right font-mono font-bold text-emerald-800 bg-emerald-50/30">${fmt(T)}</td>
            <td class="p-2.5 text-slate-500 text-[11px] max-w-[200px] truncate" title="${window.esc(b.description||b.support_number||"")}">
              ${window.esc(b.description||b.support_number||"—")}
            </td>
          </tr>
        `}).join(""),g.innerHTML=`
        <tr>
          <td class="p-2.5" colspan="4">TOTALES (${n.length} Novedades Registradas)</td>
          <td class="p-2.5 text-center font-mono font-black">${a>0?`${a} h`:""} ${e>0?`${e} d`:""}</td>
          <td class="p-2.5 text-right font-mono font-black text-emerald-950 bg-emerald-100/40 text-sm">${fmt(l)}</td>
          <td class="p-2.5">—</td>
        </tr>
      `,document.getElementById("kpi-rpn-count").innerText=String(n.length),document.getElementById("kpi-rpn-hours").innerText=`${a} h`,document.getElementById("kpi-rpn-days").innerText=`${e} d`,document.getElementById("kpi-rpn-val").innerText=fmt(l)}finally{E.disabled=!1,E.innerHTML='<i class="fas fa-search"></i> Consultar Novedades'}};E==null||E.addEventListener("click",_),(o=document.getElementById("rpn-btn-excel"))==null||o.addEventListener("click",()=>{const u=document.getElementById("tbl-payroll-novelties");u&&qe(u.outerHTML,`Historial_Novedades_Nomina_${todayStr()}`)}),(k=document.getElementById("rpn-btn-print"))==null||k.addEventListener("click",()=>window.print())}async function ea(){var i,g;const t=Gt();if(!t)return;t.innerHTML='<div class="p-8 text-center text-slate-500 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Preparando filtros de nómina electrónica DIAN...</div>';const r=await pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}).catch(()=>[]),d=new Map;r.forEach(_=>d.set(_.id,_)),t.innerHTML=`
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
  `;const C=document.getElementById("rpd-status-sel"),m=document.getElementById("rpd-btn-query"),D=document.getElementById("rpd-empty-state"),S=document.getElementById("rpd-results-wrap"),E=document.getElementById("rpd-tbody"),I=document.getElementById("rpd-tfoot"),v=async()=>{m.disabled=!0,m.innerHTML='<i class="fas fa-spinner fa-spin"></i> Consultando DIAN...',D.classList.add("hidden"),S.classList.remove("hidden"),E.innerHTML='<tr><td colspan="9" class="p-8 text-center text-slate-400 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando documentos DIAN en base de datos...</td></tr>',I.innerHTML="";try{const _=(C==null?void 0:C.value)||"ALL",o=_!=="ALL"?`estado_dian="${pb.escapeFilterValue(_)}"`:"",k=await pb.listAll("electronic_payrolls",{filter:o,expand:"employee_id,periodo_id",sort:"-created"}).catch(()=>[]);if(!k.length){E.innerHTML='<tr><td colspan="9" class="p-8 text-center text-slate-400">No hay registros de nómina electrónica DIAN con este estado.</td></tr>',I.innerHTML="",document.getElementById("kpi-rpd-total").innerText="0",document.getElementById("kpi-rpd-ok").innerText="0",document.getElementById("kpi-rpd-pend").innerText="0",document.getElementById("kpi-rpd-val").innerText="$0";return}let u=0,h=0,c=0,p=0,n=0,a=0;E.innerHTML=k.map(e=>{var P;const l=((P=e.expand)==null?void 0:P.employee_id)||d.get(e.employee_id)||{},b=(l.first_name||"").trim(),f=(l.last_name||"").trim(),R=b&&f?`${b} ${f}`:l.name||l.commercial_name||"Colaborador",N=l.doc_number||"—",y=`${e.prefijo||"NOM"}-${String(e.consecutivo||1).padStart(4,"0")}`,U=e.estado_dian==="APROBADO",H=e.estado_dian==="RECHAZADO";U?(h++,u+=Number(e.total_neto||0)):c++,p+=Number(e.total_devengos||0),n+=Number(e.total_deducciones||0),a+=Number(e.total_neto||0);const T=U?'<span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300"><i class="fas fa-check-circle mr-1"></i>APROBADO</span>':H?'<span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300"><i class="fas fa-times-circle mr-1"></i>RECHAZADO</span>':'<span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300"><i class="fas fa-clock mr-1"></i>PENDIENTE</span>';return`
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="p-2.5 font-mono font-bold text-slate-900">${window.esc(y)}</td>
            <td class="p-2.5">
              <div class="font-bold text-slate-900">${window.esc(R)}</div>
              <div class="text-[10px] text-slate-500 font-mono">${window.esc(N)}</div>
            </td>
            <td class="p-2.5 text-center font-mono font-semibold text-slate-700">${e.ano}-${String(e.mes).padStart(2,"0")}</td>
            <td class="p-2.5 text-right font-mono text-emerald-700">${fmt(e.total_devengos)}</td>
            <td class="p-2.5 text-right font-mono text-rose-700">${fmt(e.total_deducciones)}</td>
            <td class="p-2.5 text-right font-mono font-bold text-indigo-950 bg-indigo-50/40">${fmt(e.total_neto)}</td>
            <td class="p-2.5 text-center">${T}</td>
            <td class="p-2.5 font-mono text-[10px] text-slate-600 max-w-[180px] truncate" title="${window.esc(e.cufe||"")}">
              ${e.cufe?window.esc(e.cufe.slice(0,16)+"..."):'<span class="text-slate-400">Sin emitir</span>'}
            </td>
            <td class="p-2.5 text-slate-500 text-[10px]">
              <div>${(e.fecha_envio||e.created||"").slice(0,16)}</div>
              <div class="truncate max-w-[200px] text-slate-400" title="${window.esc(e.dian_response||"")}">${window.esc(e.dian_response||"En proceso")}</div>
            </td>
          </tr>
        `}).join(""),I.innerHTML=`
        <tr>
          <td class="p-2.5" colspan="3">TOTALES (${k.length} Volantes)</td>
          <td class="p-2.5 text-right font-mono text-emerald-800">${fmt(p)}</td>
          <td class="p-2.5 text-right font-mono text-rose-800">${fmt(n)}</td>
          <td class="p-2.5 text-right font-mono font-black text-indigo-950 bg-indigo-100/50 text-sm">${fmt(a)}</td>
          <td class="p-2.5 text-center" colspan="3">Aprobados: ${h} | Pendientes/Rechazados: ${c}</td>
        </tr>
      `,document.getElementById("kpi-rpd-total").innerText=String(k.length),document.getElementById("kpi-rpd-ok").innerText=String(h),document.getElementById("kpi-rpd-pend").innerText=String(c),document.getElementById("kpi-rpd-val").innerText=fmt(u)}finally{m.disabled=!1,m.innerHTML='<i class="fas fa-search"></i> Consultar Auditoría DIAN'}};m==null||m.addEventListener("click",v),(i=document.getElementById("rpd-btn-excel"))==null||i.addEventListener("click",()=>{const _=document.getElementById("tbl-payroll-dian-audit");_&&qe(_.outerHTML,`Auditoria_Nomina_DIAN_${todayStr()}`)}),(g=document.getElementById("rpd-btn-print"))==null||g.addEventListener("click",()=>window.print())}window.renderPayrollSabanaReport=Qo;window.renderPayrollProvisionsReport=Zo;window.renderPayrollNoveltiesReport=ta;window.renderPayrollDianAuditReport=ea;
