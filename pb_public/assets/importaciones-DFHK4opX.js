import{S as Oe}from"./main-CbS6wio7.js";import"./style-BGEaCBSK.js";const Ba={planeacion:{label:"Planeación",badge:"badge-gray"},transito:{label:"En Tránsito",badge:"badge-blue"},nacionalizacion:{label:"Nacionalización",badge:"badge-orange"},recibido:{label:"Recibido (Finalizado)",badge:"badge-green"},anulado:{label:"Anulado",badge:"badge-red"}},Ua=["FOB","CIF","EXW","CFR","CIP","CPT","DAP","DPU","DDP","FAS","FCA"],za=["USD","COP","EUR","CNY"],Ee=[{value:"maritimo",label:"⚓ Marítimo"},{value:"aereo",label:"✈️ Aéreo"},{value:"terrestre",label:"🚛 Terrestre"},{value:"courier",label:"📦 Courier"}],ea=[{code:"20GP",label:"20' Estándar (20GP)",cbmCapacity:33,teu:1},{code:"40GP",label:"40' Estándar (40GP)",cbmCapacity:67,teu:2},{code:"40HC",label:"40' High Cube (40HC)",cbmCapacity:76,teu:2},{code:"40REEF",label:"40' Refrigerado (40RF)",cbmCapacity:58,teu:2},{code:"LCL",label:"Carga Suelta (LCL)",cbmCapacity:0,teu:0},{code:"AIR",label:"Carga Aérea / ULD",cbmCapacity:0,teu:0}],Va={94:"Und",NIU:"Und",UND:"Und",UN:"Und",PCS:"Pza",PZ:"Pza",KGM:"Kg",GRM:"g",MTR:"m",MTK:"Mt2",M2:"Mt2",MTQ:"Mt3",M3:"Mt3",CMT:"cm",CMK:"cm2",CMQ:"cm3",MMT:"mm",LTR:"Lt",MLT:"ml",LBR:"Lb",ONZ:"Oz",TNE:"Ton",WSD:"Serv",BX:"Cj",CJ:"Cj",PK:"Paq",PAQ:"Paq",SET:"Set",DZN:"Doc",FOT:"Pie",FTK:"Pie2",FTQ:"Pie3",INH:"Pulg",BO:"Bot",JR:"Tarro",Z3:"Brl",GL:"Gal",GN:"Gal"};function oe(r){if(!r)return"Und";const g=String(r).trim().toUpperCase();return Va[g]||(g==="UND"?"Und":r)}function aa(r){if(!r)return 0;const g=r.replace(/[^0-9,\.-]/g,"").trim();return g.includes(",")&&g.includes(".")?parseFloat(g.replace(/\./g,"").replace(",","."))||0:g.includes(",")?parseFloat(g.replace(",","."))||0:parseFloat(g)||0}const oa={fob:{label:"1. FOB Mercancía",puc:"220505",name:"Proveedores del Exterior",icon:"fas fa-ship",iconColor:"text-indigo-600",iconBg:"bg-indigo-50"},freight:{label:"2. Flete Internacional",puc:"233545",name:"Costos y Gastos Fletes",icon:"fas fa-plane-departure",iconColor:"text-sky-600",iconBg:"bg-sky-50"},insurance:{label:"3. Seguro Internacional",puc:"233555",name:"Seguros y Pólizas Int.",icon:"fas fa-shield-alt",iconColor:"text-amber-600",iconBg:"bg-amber-50"},customs:{label:"4. Aduana / DIAN / SIA",puc:"233595",name:"Agenciamiento Aduanero y Aranceles",icon:"fas fa-building-columns",iconColor:"text-purple-600",iconBg:"bg-purple-50"},local_carrier:{label:"5. Transporte Local",puc:"233545",name:"Acarreos y Fletes Terrestres Locales",icon:"fas fa-truck",iconColor:"text-emerald-600",iconBg:"bg-emerald-50"},local_other:{label:"6. Otros Gastos Portuarios",puc:"233595",name:"Gastos Portuarios y Bodegaje",icon:"fas fa-box",iconColor:"text-orange-600",iconBg:"bg-orange-50"},bank_fees:{label:"7. Gastos Bancarios / Comisiones",puc:"530515",name:"Comisiones y Gastos Bancarios Int.",icon:"fas fa-landmark",iconColor:"text-rose-600",iconBg:"bg-rose-50"},capitalization:{label:"8. Cierre y Capitalización a Bodega",puc:"143501",name:"Mercancías no Fabricadas por la Empresa",icon:"fas fa-warehouse",iconColor:"text-emerald-700",iconBg:"bg-emerald-100"}};function ka(r){return new Promise(g=>{var B,D;const t=document.getElementById("imp-dialog-overlay");t&&t.remove();const m=document.createElement("div");m.id="imp-dialog-overlay",m.className="imp-drawer-backdrop",m.style.cssText="display:flex;align-items:center;justify-content:center;padding:16px;z-index:10050;";const v=window.esc||(C=>String(C));m.innerHTML=`
      <div class="imp-surface rounded-2xl shadow-2xl max-w-md w-full p-5 space-y-4 anim-slide-up" role="dialog" aria-modal="true">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${r.danger?"bg-rose-50 text-rose-600":"bg-blue-50 text-blue-600"}">
            <i class="fas ${r.danger?"fa-triangle-exclamation":"fa-circle-question"} text-lg"></i>
          </div>
          <div class="flex-1">
            <h4 class="font-bold text-sm" style="color:var(--imp-text-main)">${v(r.title)}</h4>
            <p class="text-xs mt-1 leading-relaxed" style="color:var(--imp-text-muted)">${v(r.message)}</p>
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t" style="border-color:var(--imp-border-subtle)">
          <button type="button" class="btn btn-outline btn-sm imp-touch-target" id="imp-dlg-cancel">Cancelar</button>
          <button type="button" class="btn ${r.danger?"btn-danger":"btn-primary"} btn-sm imp-touch-target" id="imp-dlg-ok">${v(r.confirmLabel||"Confirmar")}</button>
        </div>
      </div>
    `,document.body.appendChild(m);const S=C=>{m.remove(),g(C)};(B=m.querySelector("#imp-dlg-cancel"))==null||B.addEventListener("click",()=>S(!1)),(D=m.querySelector("#imp-dlg-ok"))==null||D.addEventListener("click",()=>S(!0)),m.addEventListener("click",C=>{C.target===m&&S(!1)})})}function Ga(r){return new Promise(g=>{var D,C;const t=document.getElementById("imp-dialog-overlay");t&&t.remove();const m=document.createElement("div");m.id="imp-dialog-overlay",m.className="imp-drawer-backdrop",m.style.cssText="display:flex;align-items:center;justify-content:center;padding:16px;z-index:10050;";const v=window.esc||(N=>String(N));m.innerHTML=`
      <div class="imp-surface rounded-2xl shadow-2xl max-w-md w-full p-5 space-y-4 anim-slide-up" role="dialog" aria-modal="true">
        <div>
          <h4 class="font-bold text-sm" style="color:var(--imp-text-main)">${v(r.title)}</h4>
          <p class="text-xs mt-1 leading-relaxed" style="color:var(--imp-text-muted)">${v(r.message)}</p>
        </div>
        <textarea id="imp-dlg-input" class="form-input w-full text-xs" rows="3" placeholder="${v(r.placeholder||"Escribe aquí...")}"></textarea>
        <div class="flex justify-end gap-2 pt-2 border-t" style="border-color:var(--imp-border-subtle)">
          <button type="button" class="btn btn-outline btn-sm imp-touch-target" id="imp-dlg-cancel">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm imp-touch-target" id="imp-dlg-ok">${v(r.confirmLabel||"Aceptar")}</button>
        </div>
      </div>
    `,document.body.appendChild(m);const S=m.querySelector("#imp-dlg-input");S==null||S.focus();const B=N=>{m.remove(),g(N)};(D=m.querySelector("#imp-dlg-cancel"))==null||D.addEventListener("click",()=>B(null)),(C=m.querySelector("#imp-dlg-ok"))==null||C.addEventListener("click",()=>B((S==null?void 0:S.value)??"")),m.addEventListener("click",N=>{N.target===m&&B(null)})})}function Aa(r,g="pesos"){var G,h,ot,z,ct,mt,pt,bt;const t=document.getElementById(`imp-row-${r}`);if(!t)return;const m=window.esc||(it=>String(it)),v=((G=t.querySelector(".imp-line-prod-name"))==null?void 0:G.textContent)||"Producto",S=parseFloat(((h=document.getElementById(`impl-qty-${r}`))==null?void 0:h.value)||"0"),B=oe(t.getAttribute("data-prod-unit")||"UND"),D=it=>{var O;return((O=document.getElementById(it))==null?void 0:O.value)||""},C=(it,O,st=!1)=>{const nt=document.getElementById(it);nt&&(nt.value=O,st&&(nt.dataset.overridden="true"))},N=document.getElementById("imp-line-drawer-overlay");N&&N.remove();const $=document.createElement("div");$.id="imp-line-drawer-overlay",$.className="imp-drawer-backdrop",$.style.cssText="display:flex;justify-content:flex-end;z-index:10040;",$.innerHTML=`
    <div class="imp-drawer-panel imp-surface w-full max-w-md h-full flex flex-col shadow-2xl" role="dialog" aria-modal="true">
      <div class="p-4 border-b flex items-center justify-between" style="border-color:var(--imp-border-subtle)">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider" style="color:var(--imp-primary)">Especificaciones de Línea</span>
          <h4 class="font-bold text-sm truncate max-w-xs" style="color:var(--imp-text-main)">${m(v)}</h4>
          <span class="text-[11px]" style="color:var(--imp-text-muted)">Cantidad actual: <strong class="font-mono">${S} ${m(B)}</strong></span>
        </div>
        <button type="button" id="imp-drawer-close" class="btn btn-outline btn-xs imp-touch-target" title="Cerrar panel">
          <i class="fas fa-xmark"></i>
        </button>
      </div>

      <div class="flex border-b px-4 pt-2 gap-2" style="border-color:var(--imp-border-subtle)">
        <button type="button" class="imp-drawer-tab px-3 py-2 text-xs font-bold border-b-2 ${g==="pesos"?"border-blue-600 text-blue-700":"border-transparent text-slate-500"}" data-dtab="pesos">
          <i class="fas fa-weight-hanging mr-1"></i> Pesos & Cubicaje
        </button>
        <button type="button" class="imp-drawer-tab px-3 py-2 text-xs font-bold border-b-2 ${g==="aduana"?"border-blue-600 text-blue-700":"border-transparent text-slate-500"}" data-dtab="aduana">
          <i class="fas fa-file-invoice mr-1"></i> Manifiesto & Origen
        </button>
      </div>

      <div class="p-4 overflow-y-auto flex-1 space-y-4">
        <div id="imp-dpanel-pesos" class="${g==="pesos"?"":"hidden"} space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="form-label text-xs font-bold">Peso Neto Total (Kg)</label>
              <input type="number" step="0.01" min="0" id="drw-peso-neto" class="form-input font-mono text-right" value="${m(D(`impl-peso-neto-${r}`))}">
            </div>
            <div>
              <label class="form-label text-xs font-bold">Peso Bruto Total (Kg)</label>
              <input type="number" step="0.01" min="0" id="drw-peso-bruto" class="form-input font-mono text-right" value="${m(D(`impl-peso-bruto-${r}`))}">
            </div>
          </div>
          <div id="drw-weight-warning" class="hidden p-2.5 rounded-lg bg-rose-50 border border-rose-300 text-rose-800 text-xs font-semibold">
            <i class="fas fa-triangle-exclamation mr-1"></i>
            El Peso Neto Total no puede ser mayor que el Peso Bruto Total (por definición aduanera, Peso Bruto ≥ Peso Neto).
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div>
              <label class="form-label text-[11px] font-bold">Largo (cm)</label>
              <input type="number" step="0.1" min="0" id="drw-largo" class="form-input font-mono text-right" value="${m(D(`impl-largo-cm-${r}`))}">
            </div>
            <div>
              <label class="form-label text-[11px] font-bold">Ancho (cm)</label>
              <input type="number" step="0.1" min="0" id="drw-ancho" class="form-input font-mono text-right" value="${m(D(`impl-ancho-cm-${r}`))}">
            </div>
            <div>
              <label class="form-label text-[11px] font-bold">Alto (cm)</label>
              <input type="number" step="0.1" min="0" id="drw-alto" class="form-input font-mono text-right" value="${m(D(`impl-alto-cm-${r}`))}">
            </div>
          </div>
          <div>
            <label class="form-label text-xs font-bold">Volumen Total CBM (m³)</label>
            <input type="number" step="0.0001" min="0" id="drw-cbm" class="form-input font-mono text-right" value="${m(D(`impl-cbm-${r}`))}">
            <p class="text-[10px] mt-1" style="color:var(--imp-text-muted)">Se recalcula automáticamente si editas Largo × Ancho × Alto.</p>
          </div>
        </div>

        <div id="imp-dpanel-aduana" class="${g==="aduana"?"":"hidden"} space-y-3">
          <div>
            <label class="form-label text-xs font-bold">Nro. Manifiesto / Declaración</label>
            <input type="text" id="drw-manifest-num" class="form-input font-mono" placeholder="Ej: 260500..." value="${m(D(`impl-manifest-num-${r}`))}">
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="form-label text-xs font-bold">País de Origen</label>
              <input type="text" id="drw-pais-origen" class="form-input uppercase" placeholder="Ej: CN, US" value="${m(D(`impl-pais-origen-${r}`))}">
            </div>
            <div>
              <label class="form-label text-xs font-bold">Certificado de Origen</label>
              <input type="text" id="drw-cert-origen" class="form-input font-mono" placeholder="Nro. Certificado" value="${m(D(`impl-cert-origen-${r}`))}">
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
  `,document.body.appendChild($);const P=it=>{var O,st;$.querySelectorAll(".imp-drawer-tab").forEach(nt=>{const at=nt.getAttribute("data-dtab")===it;nt.className=`imp-drawer-tab px-3 py-2 text-xs font-bold border-b-2 ${at?"border-blue-600 text-blue-700":"border-transparent text-slate-500"}`}),(O=$.querySelector("#imp-dpanel-pesos"))==null||O.classList.toggle("hidden",it!=="pesos"),(st=$.querySelector("#imp-dpanel-aduana"))==null||st.classList.toggle("hidden",it!=="aduana")};$.querySelectorAll(".imp-drawer-tab").forEach(it=>{it.addEventListener("click",()=>P(it.getAttribute("data-dtab")))});const n=()=>{var at,ft;const it=parseFloat(((at=$.querySelector("#drw-peso-neto"))==null?void 0:at.value)||"0"),O=parseFloat(((ft=$.querySelector("#drw-peso-bruto"))==null?void 0:ft.value)||"0"),st=$.querySelector("#drw-weight-warning"),nt=O>0&&it>O;return st&&st.classList.toggle("hidden",!nt),!nt};(ot=$.querySelector("#drw-peso-neto"))==null||ot.addEventListener("input",n),(z=$.querySelector("#drw-peso-bruto"))==null||z.addEventListener("input",n),n(),["drw-largo","drw-ancho","drw-alto"].forEach(it=>{var O;(O=$.querySelector(`#${it}`))==null||O.addEventListener("input",()=>{var ft,ut,yt;const st=parseFloat(((ft=$.querySelector("#drw-largo"))==null?void 0:ft.value)||"0"),nt=parseFloat(((ut=$.querySelector("#drw-ancho"))==null?void 0:ut.value)||"0"),at=parseFloat(((yt=$.querySelector("#drw-alto"))==null?void 0:yt.value)||"0");if(st>0&&nt>0&&at>0&&S>0){const a=$.querySelector("#drw-cbm");a&&(a.value=(st*nt*at*S/1e6).toFixed(4))}})}),(ct=$.querySelector("#drw-upload-manif"))==null||ct.addEventListener("click",()=>{var it;(it=document.getElementById(`file-manifest-${r}`))==null||it.click()});const F=()=>$.remove();(mt=$.querySelector("#imp-drawer-close"))==null||mt.addEventListener("click",F),(pt=$.querySelector("#imp-drawer-cancel"))==null||pt.addEventListener("click",F),$.addEventListener("click",it=>{it.target===$&&F()}),(bt=$.querySelector("#imp-drawer-apply"))==null||bt.addEventListener("click",()=>{var st,nt,at,ft,ut,yt,a,e,o,p,c;if(!n()){typeof window.showToast=="function"&&window.showToast("El Peso Neto Total no puede superar el Peso Bruto Total.","error");return}C(`impl-peso-neto-${r}`,((st=$.querySelector("#drw-peso-neto"))==null?void 0:st.value)||"0",!0),C(`impl-peso-bruto-${r}`,((nt=$.querySelector("#drw-peso-bruto"))==null?void 0:nt.value)||"0",!0),C(`impl-largo-cm-${r}`,((at=$.querySelector("#drw-largo"))==null?void 0:at.value)||"0",!0),C(`impl-ancho-cm-${r}`,((ft=$.querySelector("#drw-ancho"))==null?void 0:ft.value)||"0",!0),C(`impl-alto-cm-${r}`,((ut=$.querySelector("#drw-alto"))==null?void 0:ut.value)||"0",!0),C(`impl-cbm-${r}`,((yt=$.querySelector("#drw-cbm"))==null?void 0:yt.value)||"0",!0),C(`impl-manifest-num-${r}`,((a=$.querySelector("#drw-manifest-num"))==null?void 0:a.value)||""),C(`impl-pais-origen-${r}`,((e=$.querySelector("#drw-pais-origen"))==null?void 0:e.value)||""),C(`impl-cert-origen-${r}`,((o=$.querySelector("#drw-cert-origen"))==null?void 0:o.value)||""),typeof window.impUpdateLinePesosStatus=="function"&&window.impUpdateLinePesosStatus(r);const it=(c=(p=$.querySelector("#drw-manifest-num"))==null?void 0:p.value)==null?void 0:c.trim(),O=document.getElementById(`lbl-manif-btn-${r}`);O&&(O.textContent=it?`Manif: ${it}`:"+ Manif/PDF"),typeof window.impRecalcTotals=="function"&&window.impRecalcTotals(),F()})}let xe=0;function fe({stageKey:r,stageTitle:g,pucCode:t,pucName:m,icon:v,iconColor:S,iconBg:B,lines:D,importId:C}){const N=(D||[]).reduce((F,G)=>F+Number(G.debit||0),0),$=(D||[]).reduce((F,G)=>F+Number(G.credit||0),0),P=N-$,n=(D||[]).length>0;return`
    <div class="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-4">
      <div class="flex items-center justify-between border-b pb-3 border-slate-100 flex-wrap gap-2">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl ${B} ${S} flex items-center justify-center font-bold text-base">
            <i class="${v}"></i>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h5 class="font-bold text-sm text-slate-800">${g}</h5>
              <span class="badge badge-purple text-[10px] font-bold"><i class="fas fa-arrow-right-arrow-left mr-1"></i>Modo Inverso</span>
            </div>
            <p class="text-xs text-slate-500">Contrapartida esperada: <strong>PUC ${t} (${m})</strong> · Asientos registrados en contabilidad</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          ${C?`
            <button type="button" class="btn btn-outline btn-xs" onclick="window.openLinkTxLineModal('${C}', '${r}')">
              <i class="fas fa-link mr-1"></i> Vincular Movimiento
            </button>
            <button type="button" class="btn btn-primary btn-xs" onclick="window.openRegisterTxForImport('${C}', '${r}')">
              <i class="fas fa-plus mr-1"></i> Registrar en Contabilidad
            </button>
          `:`
            <span class="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-200 font-medium">
              <i class="fas fa-circle-info mr-1"></i> Guarda el borrador primero para vincular movimientos
            </span>
          `}
          <button type="button" class="btn btn-outline btn-xs" onclick="window.switchImpStageTab('resumen')">
            <i class="fas fa-arrow-left mr-1"></i> Volver a la Hoja de Costos
          </button>
        </div>
      </div>

      <!-- Tabla de Asientos Contables Vinculados -->
      <div class="border rounded-xl overflow-hidden bg-white shadow-sm">
        <table class="w-full text-xs text-left border-collapse">
          <thead class="bg-slate-50 text-slate-600 border-b font-semibold">
            <tr>
              <th class="py-2.5 px-3" style="width:90px">Fecha</th>
              <th class="py-2.5 px-3" style="width:120px">Comprobante</th>
              <th class="py-2.5 px-3" style="min-width:160px">Tercero</th>
              <th class="py-2.5 px-3" style="width:130px">Factura Ref.</th>
              <th class="py-2.5 px-3 text-right" style="width:100px">TRM ($)</th>
              <th class="py-2.5 px-3" style="min-width:180px">Cuenta PUC</th>
              <th class="py-2.5 px-3 text-right" style="width:120px">Débito (COP)</th>
              <th class="py-2.5 px-3 text-right" style="width:120px">Crédito (COP)</th>
              <th class="py-2.5 px-3 text-center" style="width:90px">Acciones</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${n?D.map(F=>{var O,st,nt,at;const G=((O=F.expand)==null?void 0:O.tx_id)||{},h=((st=F.expand)==null?void 0:st.third_party_id)||((nt=G.expand)==null?void 0:nt.third_party_id)||{},ot=((at=F.expand)==null?void 0:at.account_id)||{},z=G.date||(F.created?F.created.slice(0,10):"—"),ct=G.number||"Asiento",mt=F.import_invoice_ref||G.import_invoice_ref||"—",pt=F.import_trm||G.import_trm||0,bt=Number(F.debit||0),it=Number(F.credit||0);return`
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="py-2.5 px-3 font-mono text-slate-600">${window.esc(z)}</td>
                  <td class="py-2.5 px-3 font-mono font-bold">
                    <button type="button" class="text-blue-600 hover:underline cursor-pointer bg-transparent border-0 p-0 font-mono font-bold" onclick="window.viewStageTx('${F.tx_id||G.id}')" title="Ver comprobante completo">
                      ${window.esc(ct)}
                    </button>
                  </td>
                  <td class="py-2.5 px-3">
                    <div class="font-bold text-slate-800">${window.esc(h.name||"Sin Tercero")}</div>
                    ${h.doc_number?`<div class="text-[10px] text-slate-400 font-mono">Doc: ${window.esc(h.doc_number)}</div>`:""}
                  </td>
                  <td class="py-2.5 px-3 font-mono font-semibold text-slate-700">${window.esc(mt)}</td>
                  <td class="py-2.5 px-3 text-right font-mono text-slate-600">${pt>0?"$ "+window.fmtN(pt):"—"}</td>
                  <td class="py-2.5 px-3">
                    <span class="font-mono font-semibold text-slate-700">${window.esc(ot.code||"")}</span>
                    <span class="text-slate-500 ml-1 text-[11px]">${window.esc(ot.name||"")}</span>
                  </td>
                  <td class="py-2.5 px-3 text-right font-mono font-bold text-slate-900">${bt>0?window.fmt(bt):"—"}</td>
                  <td class="py-2.5 px-3 text-right font-mono text-rose-600 font-medium">${it>0?window.fmt(it):"—"}</td>
                  <td class="py-2.5 px-3 text-center">
                    <div class="flex items-center justify-center gap-1">
                      <button type="button" class="btn btn-outline btn-xs text-blue-600 p-1" title="Ver Asiento" onclick="window.viewStageTx('${F.tx_id||G.id}')">
                        <i class="fas fa-eye"></i>
                      </button>
                      <button type="button" class="btn btn-danger btn-xs p-1" title="Desvincular de esta etapa" onclick="window.unlinkStageTxLine('${F.id}', '${C}')">
                        <i class="fas fa-unlink"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `}).join(""):`
              <tr>
                <td colspan="9" class="p-8 text-center bg-slate-50/50">
                  <div class="flex flex-col items-center justify-center text-slate-400">
                    <div class="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl mb-2">
                      <i class="fas fa-receipt"></i>
                    </div>
                    <div class="font-bold text-slate-700 text-sm">Sin movimientos contables asociados</div>
                    <p class="text-xs text-slate-400 max-w-md mt-1 mb-3">Esta etapa aún no tiene asientos registrados o vinculados. Puedes registrar un nuevo comprobante desde Contabilidad marcando la casilla de importación, o vincular un asiento ya existente.</p>
                    ${C?`
                      <div class="flex gap-2">
                        <button type="button" class="btn btn-primary btn-xs" onclick="window.openLinkTxLineModal('${C}', '${r}')">
                          <i class="fas fa-link mr-1"></i> Vincular Movimiento
                        </button>
                        <button type="button" class="btn btn-outline btn-xs text-purple-700" onclick="window.openRegisterTxForImport('${C}', '${r}')">
                          <i class="fas fa-plus mr-1"></i> Registrar en Contabilidad
                        </button>
                      </div>
                    `:""}
                  </div>
                </td>
              </tr>
            `}
          </tbody>
          ${n?`
            <tfoot class="bg-slate-50 border-t font-semibold text-slate-700">
              <tr>
                <td colspan="6" class="py-2.5 px-3 text-right uppercase text-[11px] tracking-wider text-slate-500">Total Acumulado Etapa:</td>
                <td class="py-2.5 px-3 text-right font-mono font-bold text-slate-900">${window.fmt(N)}</td>
                <td class="py-2.5 px-3 text-right font-mono font-bold text-rose-600">${$>0?window.fmt($):"—"}</td>
                <td class="py-2.5 px-3 text-center">
                  <span class="badge badge-emerald font-mono font-bold text-xs">${window.fmt(P)}</span>
                </td>
              </tr>
            </tfoot>
          `:""}
        </table>
      </div>

      <div class="flex justify-between items-center p-3.5 bg-purple-50/70 rounded-xl border border-purple-100 text-xs">
        <div class="text-purple-950 font-medium">
          <i class="fas fa-circle-check text-purple-600 mr-1.5"></i>
          Total Asientos Vinculados: <strong>${(D||[]).length}</strong> · Saldo Neto Acumulado: <strong class="font-mono text-purple-900">${window.fmt(P)}</strong>
        </div>
        <div class="text-right font-mono text-xs text-purple-800">
          Contrapartida activa hacia cuenta de tránsito <strong>143505</strong>
        </div>
      </div>
    </div>
  `}async function Le(r){const g=window.getPageContainer?window.getPageContainer(r,"importaciones"):r;g.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando importaciones...</div>';try{await Me(g)}catch(t){g.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${window.esc?window.esc(t.message):t.message}</div>`}}async function Me(r){var N,$,P,n,F;const t=(await window.API.getImports({page:1,perPage:100})).items||[],m=t.length,v=t.filter(G=>G.status==="transito").length,S=t.filter(G=>G.status==="nacionalizacion").length,B=t.filter(G=>G.status!=="anulado"&&G.currency==="USD").reduce((G,h)=>G+(h.fob_total||0),0);r.innerHTML=`
    <!-- KPIs -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">Gestión de Importaciones</h3>
        <span class="badge badge-blue text-[11px] font-semibold">DIAN · VUCE</span>
        ${(window.gravyInfoTip||(()=>""))({title:"Gestión de Importaciones",normative:"NIC 2 · Costeo de Importaciones",whatIs:"Control integral de compras internacionales: pedido, tránsito marítimo/aéreo, aduana y liquidación de costos.",purpose:"Prorratear fletes, seguros, aranceles y gastos portuarios al costo unitario real del inventario.",howItWorks:"Crea el expediente, registra facturas comerciales, vincula asientos en tránsito y cierra la liquidación."})}
      </div>
      <div class="flex flex-wrap gap-2">
        <button type="button" class="btn btn-outline text-xs" onclick="(window as any).navigate('preliquidaciones')" title="Abrir simulador de viabilidad y preliquidación"><i class="fas fa-calculator text-indigo-600"></i> Preliquidación & Viabilidad</button>
        ${window.can("canWrite")?'<button class="btn btn-outline" id="btn-import-pending-sale" title="Crear factura pendiente por entrega"><i class="fas fa-truck-ramp-box"></i> Facturar con Reserva</button>':""}
        ${window.can("canWrite")?'<button class="btn btn-outline" id="btn-import-config" title="Configuración de importaciones"><i class="fas fa-gear"></i></button><button class="btn btn-primary" id="btn-new-import"><i class="fas fa-plus"></i> Nueva Importación</button>':""}
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
      ${Ne("Total importaciones",m,"fas fa-ship","#7C3AED","#EDE9FE")}
      ${Ne("En Tránsito (Logística)",v,"fas fa-truck-ramp-box","#0284C7","#E0F2FE")}
      ${Ne("Nacionalización (DIAN)",S,"fas fa-scale-balanced","#D97706","#FEF3C7")}
      ${Ne("Valor FOB Activo (USD)",window.fmt(B).replace("COP","USD"),"fas fa-circle-dollar-to-slot","#7C3AED","#EDE9FE")}
    </div>

    <!-- Filtros -->
    <div class="imp-surface rounded-2xl p-3 mb-4 flex flex-wrap gap-3 items-center">
      <input id="imp-q" class="form-input flex-1 min-w-48" placeholder="Buscar por número, proveedor o B/L...">
      <select id="imp-status-f" class="form-input" style="max-width:180px">
        <option value="">Todos los estados</option>
        <option value="planeacion">Planeación</option>
        <option value="transito">En Tránsito</option>
        <option value="nacionalizacion">Nacionalización</option>
        <option value="recibido">Recibido (Finalizado)</option>
        <option value="anulado">Anulado</option>
      </select>
    </div>

    <!-- Tabla -->
    <div class="imp-surface rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="data-table" id="imp-table">
          <thead>
            <tr>
              <th>Número</th>
              <th>Fecha Creada</th>
              <th>Proveedor Internacional</th>
              <th>B/L o AWB</th>
              <th>Medio</th>
              <th>ETA</th>
              <th class="text-right">Total (COP)</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="imp-tbody">
            ${t.length?t.map(Ha).join(""):'<tr><td colspan="9" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-ship mr-2"></i>No hay importaciones registradas.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  `,(N=document.getElementById("btn-new-import"))==null||N.addEventListener("click",()=>Kt(null,()=>Me(r))),($=document.getElementById("btn-import-pending-sale"))==null||$.addEventListener("click",()=>{typeof window.openPendingDeliverySaleForm=="function"?window.openPendingDeliverySaleForm(()=>Me(r)):window.showToast("La acción de facturar con reserva aún no está disponible.","warning")}),(P=document.getElementById("btn-import-config"))==null||P.addEventListener("click",()=>Na(()=>Me(r)));const D=()=>Wa();(n=document.getElementById("imp-q"))==null||n.addEventListener("input",D),(F=document.getElementById("imp-status-f"))==null||F.addEventListener("change",D);const C=document.getElementById("imp-table");C&&window.makeTableSortable(C)}function Ne(r,g,t,m,v){return`
    <div class="imp-kpi-card">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${r}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${m};background:${v}">
          <i class="${t}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950">${g}</p>
    </div>
  `}function Ha(r){var B,D,C;const g=Ba[r.status]||{label:r.status,badge:"badge-gray"},t=(B=r.expand)==null?void 0:B.supplier_id,m=(D=r.expand)==null?void 0:D.forwarder_supplier_id,v=((C=Ee.find(N=>N.value===r.transport_type))==null?void 0:C.label)||r.transport_type||"—";let S="";return r.is_consolidated?S=`
      <div>
        <span class="badge badge-blue text-[10px] font-bold"><i class="fas fa-boxes-packing mr-1"></i>Consolidada</span>
        ${t?`<div class="text-xs font-semibold text-slate-700 mt-0.5">${window.esc(t.name)}</div>`:m?`<div class="text-xs text-slate-500 mt-0.5">Agente: ${window.esc(m.name)}</div>`:'<div class="text-[10px] text-gray-400 mt-0.5">Multi-Proveedor</div>'}
      </div>
    `:S=t?window.esc(t.name):"—",`
    <tr data-impid="${window.esc(r.id)}" data-impstatus="${window.esc(r.status)}">
      <td><span class="font-mono font-semibold text-sm" style="color:#7C3AED">${window.esc(r.number)}</span></td>
      <td>${window.esc(r.date_created)}</td>
      <td class="font-medium">${S}</td>
      <td class="font-mono text-sm">${window.esc(r.bl_awb||"—")}</td>
      <td>${v}</td>
      <td class="font-semibold" style="color:#4B5563">${window.esc(r.estimated_arrival||"—")}</td>
      <td class="text-right font-semibold">${window.fmt(r.total||0)}</td>
      <td>
        <span class="badge ${g.badge}">${g.label}</span>
        ${r.reopened_count>0?`
          <div class="mt-0.5">
            <span class="badge badge-amber text-[9px] py-0 px-1 font-bold" title="${window.esc(r.reopened_reason||"")}">
              <i class="fas fa-rotate-left mr-0.5"></i>Reabierta (${r.reopened_count}x)
            </span>
          </div>
        `:""}
      </td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm" title="Ver detalle" onclick="window.viewImportDetail('${window.esc(r.id)}')"><i class="fas fa-eye"></i></button>
          <button class="btn btn-outline btn-sm text-indigo-700 hover:bg-indigo-50" style="border-color:#6366f1" title="Informe Oficial DIAN / Gerencia" onclick="window.openImportExecutiveReport('${window.esc(r.id)}')"><i class="fas fa-file-contract"></i></button>
          
          ${r.status!=="recibido"&&r.status!=="anulado"&&window.can("canWrite")?`
            <button class="btn btn-outline btn-sm text-blue-600" style="border-color:#3b82f6" title="Editar" onclick="window.editImport('${window.esc(r.id)}')"><i class="fas fa-pen"></i></button>
            <button class="btn btn-primary btn-sm" title="Nacionalizar / Finalizar" onclick="window.confirmFinalizarImportacion('${window.esc(r.id)}')"><i class="fas fa-check-double"></i> Recibir</button>
            <button class="btn btn-danger btn-sm" title="Anular" onclick="window.cancelImportDirect('${window.esc(r.id)}', '${window.esc(r.number)}')"><i class="fas fa-ban"></i></button>
          `:""}
          
          ${r.status==="recibido"?`
            <span class="badge badge-green" title="Importación finalizada y capitalizada"><i class="fas fa-boxes-packing mr-1"></i>Capitalizado</span>
            ${window.can("canWrite")?`
              <button class="btn btn-outline btn-sm text-amber-700 hover:bg-amber-50" style="border-color:#f59e0b" title="Reabrir importación para ajustes" onclick="window.openReopenImportModal('${window.esc(r.id)}')"><i class="fas fa-lock-open"></i></button>
            `:""}
          `:""}
        </div>
      </td>
    </tr>
  `}function Wa(){var m,v;const r=(((m=document.getElementById("imp-q"))==null?void 0:m.value)||"").toLowerCase().trim(),g=((v=document.getElementById("imp-status-f"))==null?void 0:v.value)||"";document.querySelectorAll("#imp-table tbody tr[data-impid]").forEach(S=>{const B=S.textContent.toLowerCase(),D=S.getAttribute("data-impstatus"),C=!r||B.includes(r),N=!g||D===g;S.style.display=C&&N?"":"none"})}let ie={};async function Kt(r=null,g=null){var ut,yt;ie={};let t=null,m=[],v=[],S={},B={};const[D,C,N,$]=await Promise.all([window.pb.listAll("third_parties",{filter:"active=true",sort:"name"}),window.API.getProducts({activeOnly:!0}),window.API.getImportConfig().catch(()=>({costing:{mode:"direct"}})),r?window.API.getImportTxLines(r).catch(()=>[]):Promise.resolve([])]);let P=$||[];const n=((ut=N==null?void 0:N.costing)==null?void 0:ut.mode)==="inverse",F=({id:a,value:e="",placeholder:o="Buscar por NIT o nombre...",disabled:p=!1,compact:c=!1,showQuickAdd:s=!0})=>{const d=D.find(R=>R.id===e),l=d?`${d.doc_number||d.nit||"S/N"} - ${d.name}`:"";return`
      <div id="wrap-${a}" class="relative flex items-center gap-1 w-full" style="min-width:${c?"160px":"220px"}">
        <div class="relative flex-1">
          <input id="${a}-search" type="text" class="form-input ${c?"text-xs py-1 h-7":"text-xs py-1.5"} w-full pr-6" autocomplete="off" placeholder="${o}" value="${window.esc(l)}" ${p?'disabled style="background:#F3F4F6;color:#374151"':""}>
          <button type="button" id="btn-clear-${a}" class="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500 text-xs border-0 bg-transparent cursor-pointer p-0 ${l&&!p?"":"hidden"}" title="Limpiar selección">
            <i class="fas fa-circle-xmark"></i>
          </button>
        </div>
        <input id="${a}" type="hidden" value="${window.esc(e||"")}">
        ${s&&!p?`
          <button type="button" id="btn-add-${a}" class="btn btn-outline ${c?"px-2 py-0.5 text-xs":"px-2.5 py-1 text-xs"} text-slate-600 hover:text-blue-600 hover:border-blue-300 flex-shrink-0" title="Crear nuevo tercero">
            <i class="fas fa-user-plus"></i>
          </button>
        `:""}
        <div id="${a}-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.15);z-index:9999"></div>
      </div>
    `},G=({id:a,onChange:e,disabled:o=!1})=>{const p=document.getElementById(`${a}-search`),c=document.getElementById(a),s=document.getElementById(`${a}-results`),d=document.getElementById(`btn-clear-${a}`),l=document.getElementById(`btn-add-${a}`);if(!p||!c||!s)return;if(o){p.disabled=!0;return}const f=R=>{const E=R.toLowerCase().trim(),u=E?D.filter(i=>`${i.name||""} ${i.doc_number||""} ${i.nit||""}`.toLowerCase().includes(E)).slice(0,30):D.slice(0,30);if(!u.length){s.innerHTML='<div class="px-3 py-2 text-xs text-slate-400">Sin coincidencias</div>';return}s.innerHTML=u.map(i=>`
        <button type="button" class="w-full text-left px-3 py-2 text-xs border-0 bg-white hover:bg-blue-50 cursor-pointer block border-b border-slate-100 last:border-0"
                data-supplier-id="${window.esc(i.id)}"
                data-supplier-text="${window.esc(i.doc_number||i.nit||"S/N")} - ${window.esc(i.name)}">
          <div class="font-bold text-slate-800">${window.esc(i.name)}</div>
          <div class="text-[10px] text-slate-500">Doc: ${window.esc(i.doc_number||i.nit||"S/N")} ${i.tax_regime?`· ${i.tax_regime}`:""}</div>
        </button>
      `).join(""),s.querySelectorAll("button[data-supplier-id]").forEach(i=>{i.addEventListener("click",x=>{x.stopPropagation();const b=i.getAttribute("data-supplier-id"),T=i.getAttribute("data-supplier-text");c.value=b,p.value=T,s.style.display="none",d&&d.classList.remove("hidden");const I=D.find(k=>k.id===b);e&&e(b,I)})})};p.addEventListener("focus",()=>{f(p.value),s.style.display="block"}),p.addEventListener("input",()=>{c.value="",d&&(p.value?d.classList.remove("hidden"):d.classList.add("hidden")),f(p.value),s.style.display="block",e&&e("",null)}),p.addEventListener("blur",()=>{setTimeout(()=>{s.style.display="none"},250)}),d&&d.addEventListener("click",R=>{R.stopPropagation(),c.value="",p.value="",d.classList.add("hidden"),s.style.display="none",e&&e("",null)}),l&&l.addEventListener("click",R=>{R.stopPropagation(),typeof window.openTerceroForm=="function"?window.openTerceroForm(null,async E=>{E&&E.id&&(D.push(E),c.value=E.id,p.value=`${E.doc_number||E.nit||"S/N"} - ${E.name}`,d&&d.classList.remove("hidden"),e&&e(E.id,E),window.showToast("Tercero creado y seleccionado exitosamente.","success"))}):window.showToast("Módulo de terceros no disponible.","warning")}),typeof window.initKeyboardAutocomplete=="function"&&window.initKeyboardAutocomplete({input:p,results:s,itemSelector:"button[data-supplier-id]"})};let h={},ot=[];if(r){const[a,e,o,p,c]=await Promise.all([window.pb.get("imports",r,{expand:"supplier_id"}),window.API.getImportLines(r),window.API.getImportInvoices(r).catch(()=>[]),window.API.getImportPalletConfigs(r).catch(()=>[]),window.API.getImportLotConfigs(r).catch(()=>[])]);t=a,m=e||[],v=o||[],p&&p.length&&p.forEach(s=>{const d=s.import_line_id||s.product_id;S[d]||(S[d]=[]),S[d].push(s)}),c&&c.length&&c.forEach(s=>{const d=s.import_line_id||s.product_id;B[d]||(B[d]=[]),B[d].push(s)})}const z=!!(t!=null&&t.is_consolidated||v&&v.length>0||m&&m.some(a=>a.import_invoice_id||a.supplier_id&&(t==null?void 0:t.supplier_id)&&a.supplier_id!==(t==null?void 0:t.supplier_id)));if(t&&(t.is_consolidated=z),t!=null&&t.containers_detail)try{const a=typeof t.containers_detail=="string"?JSON.parse(t.containers_detail):t.containers_detail;Array.isArray(a)&&(ot=a.map(e=>({type:String(e.type||"40HC"),qty:Math.max(0,Number(e.qty)||0)})).filter(e=>e.qty>0))}catch{ot=[]}if(t!=null&&t.stage_expenses)try{h=typeof t.stage_expenses=="string"?JSON.parse(t.stage_expenses):t.stage_expenses}catch{h={}}["freight","insurance","customs","local_carrier","local_other","bank_fees"].forEach(a=>{if(!h[a]||!h[a].length){let e="",o="",p=0,c=1,s=null;a==="freight"?(e=(t==null?void 0:t.freight_supplier_id)||"",o=(t==null?void 0:t.freight_invoice_num)||"",p=(t==null?void 0:t.freight_cost)||0,c=(t==null?void 0:t.freight_trm)||(t==null?void 0:t.exchange_rate)||4e3,s=(t==null?void 0:t.tx_freight_id)||null):a==="insurance"?(e=(t==null?void 0:t.insurance_supplier_id)||"",o=(t==null?void 0:t.insurance_invoice_num)||"",p=(t==null?void 0:t.insurance_cost)||0,c=(t==null?void 0:t.insurance_trm)||(t==null?void 0:t.exchange_rate)||4e3,s=(t==null?void 0:t.tx_insurance_id)||null):a==="customs"?(e=(t==null?void 0:t.customs_supplier_id)||"",o=(t==null?void 0:t.customs_invoice_num)||"",p=(t==null?void 0:t.gastos_nacionalizacion)||0,c=(t==null?void 0:t.customs_trm)||(t==null?void 0:t.dian_trm)||(t==null?void 0:t.exchange_rate)||4e3,s=(t==null?void 0:t.tx_customs_id)||null):a==="local_carrier"?(e=(t==null?void 0:t.local_carrier_id)||"",o=(t==null?void 0:t.local_carrier_invoice_num)||"",p=(t==null?void 0:t.transporte_nacional)||0,c=(t==null?void 0:t.local_carrier_trm)||1,s=(t==null?void 0:t.tx_local_carrier_id)||null):a==="local_other"?(e=(t==null?void 0:t.local_other_supplier_id)||"",o=(t==null?void 0:t.local_other_invoice_num)||"",p=(t==null?void 0:t.otros_gastos)||0,c=(t==null?void 0:t.local_other_trm)||1,s=(t==null?void 0:t.tx_local_other_id)||null):a==="bank_fees"&&(e=(t==null?void 0:t.bank_fees_supplier_id)||"",o=(t==null?void 0:t.bank_fees_invoice_num)||"",p=(t==null?void 0:t.bank_fees_cost)||0,c=(t==null?void 0:t.bank_fees_trm)||1,s=(t==null?void 0:t.tx_bank_fees_id)||null),h[a]=[{id:`stage-${a}-0`,supplier_id:e,invoice_num:o,comment:"",amount:p,trm:c,tx_id:s}]}});let mt=0;const pt=t?"":await window.API.nextImportConsecutive().catch(()=>""),bt=(t==null?void 0:t.number)||pt,it=(t==null?void 0:t.currency)||"USD",O=`
    <div class="space-y-6 text-sm" style="color:#374151">
      
      ${(t==null?void 0:t.reopened_count)>0?`
        <div class="p-3.5 bg-amber-50 border border-amber-300 rounded-xl flex items-start gap-3 shadow-xs">
          <div class="w-8 h-8 rounded-lg bg-amber-200 text-amber-900 flex items-center justify-center shrink-0 mt-0.5 font-bold">
            <i class="fas fa-rotate-left text-sm"></i>
          </div>
          <div class="flex-1 text-xs text-amber-950">
            <div class="flex items-center justify-between">
              <span class="font-bold text-sm">Importación Reabierta (Revisión #${t.reopened_count})</span>
              <span class="text-[11px] text-amber-800 font-mono">${window.esc(t.reopened_at||"")}</span>
            </div>
            <p class="mt-0.5 text-amber-900">
              <strong>Motivo de reapertura:</strong> ${window.esc(t.reopened_reason||"Reabierta para modificaciones.")}
            </p>
            <p class="mt-1 text-[11px] text-amber-800">
              <i class="fas fa-circle-info mr-1"></i> El asiento contable anterior y el ingreso a bodega fueron revertidos de forma segura. Realiza las correcciones de costos, fletes o aranceles y luego utiliza <strong>"Recibir e Ingresar a Bodega"</strong> para recapitalizar el inventario.
            </p>
          </div>
        </div>
      `:""}

      <!-- 1. Datos Generales -->
      <div class="p-4 rounded-xl border" style="background:#F9FAFB;border-color:#E5E7EB">
        <div class="flex items-center justify-between mb-3 flex-wrap gap-2">
          <h4 class="font-bold" style="color:#0D2137"><i class="fas fa-circle-info mr-1 text-blue-700"></i> Información General</h4>
          
          <!-- Switch Modo Consolidado -->
          <label class="flex items-center gap-2 cursor-pointer bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm hover:border-blue-300 transition-colors">
            <input type="checkbox" id="imp-is-consolidated" class="rounded w-4 h-4 text-blue-600 focus:ring-blue-500" ${t!=null&&t.is_consolidated?"checked":""} onchange="window.impToggleConsolidatedMode(this.checked)">
            <span class="font-bold text-xs text-slate-800 flex items-center gap-1.5">
              <i class="fas fa-boxes-packing text-blue-600"></i> Importación Consolidada (Multi-Proveedor)
            </span>
          </label>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="form-group col-span-1 md:col-span-2">
            <label class="form-label font-bold" id="lbl-imp-supplier-title">Proveedor Internacional Principal <span id="imp-supplier-req-star" style="color:#EF4444">${t!=null&&t.is_consolidated?"":"*"}</span></label>
            ${F({id:"imp-supplier-id",value:(t==null?void 0:t.supplier_id)||"",placeholder:"Buscar proveedor por NIT o nombre..."})}
            <p class="text-[11px] text-gray-500 mt-1" id="lbl-imp-supplier-hint">
              ${t!=null&&t.is_consolidated?"Proveedor general, consolidador o agente de carga principal.":"Proveedor internacional emisor de la mercancía."}
            </p>
          </div>
          
          <div class="form-group">
            <label class="form-label font-bold">Estado</label>
            <select id="imp-status" class="form-input">
              <option value="planeacion" ${(t==null?void 0:t.status)==="planeacion"?"selected":""}>Planeación</option>
              <option value="transito" ${(t==null?void 0:t.status)==="transito"?"selected":""}>En Tránsito</option>
              <option value="nacionalizacion" ${(t==null?void 0:t.status)==="nacionalizacion"?"selected":""}>Nacionalización</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Incoterm</label>
            <select id="imp-incoterm" class="form-input">
              <option value="">— Seleccionar —</option>
              ${Ua.map(a=>`<option value="${a}" ${(t==null?void 0:t.incoterm)===a?"selected":""}>${a}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mt-3">
          <div class="form-group">
            <label class="form-label font-bold">Divisa</label>
            <select id="imp-currency" class="form-input" onchange="window.impUpdateCurrencyLabel()">
              ${za.map(a=>`<option value="${a}" ${(t==null?void 0:t.currency)===a||a==="USD"&&!t?"selected":""}>${a}</option>`).join("")}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Tasa Cambio Base (COP) <span style="color:#EF4444">*</span></label>
            <input type="number" id="imp-exchange-rate" class="form-input font-mono font-bold" min="1" step="0.01" value="${(t==null?void 0:t.exchange_rate)||"4000.00"}" oninput="window.impRecalcTotals()">
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Nro. Importación / Consecutivo <span style="color:#EF4444">*</span></label>
            <div class="flex gap-1">
              <input id="imp-number" class="form-input font-mono font-bold" placeholder="Ej: 099 o IMP-000099" value="${window.esc(bt)}" oninput="window.impUpdateTransitAccountInfo()" ${t!=null&&t.tx_fob_id?'readonly style="background:#F3F4F6"':""}>
              ${t?"":`
                <button type="button" class="btn btn-outline btn-xs px-2 flex items-center justify-center gap-1" title="Sugerir consecutivo automático" onclick="window.impAutoSuggestNumber()">
                  <i class="fas fa-wand-magic-sparkles text-amber-500"></i> Auto
                </button>
              `}
            </div>
            <div id="imp-puc-transit-status" class="mt-1 text-[11px] font-semibold"></div>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Notas / Comentarios</label>
            <input id="imp-notes" class="form-input" placeholder="Observaciones generales..." value="${window.esc((t==null?void 0:t.notes)||"")}">
          </div>
        </div>
      </div>

      <!-- Sección de Facturas Comerciales Consolidadas (Visible en modo consolidado) -->
      <div id="imp-consolidated-invoices-wrap" class="p-4 rounded-xl border ${t!=null&&t.is_consolidated?"":"hidden"}" style="background:#F0F7FF;border-color:#BFDBFE">
        <div class="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div>
            <h4 class="font-bold text-sm text-blue-950 flex items-center gap-2">
              <i class="fas fa-file-invoice-dollar text-blue-600"></i> Facturas Comerciales de Proveedores Internacionales
            </h4>
            <p class="text-xs text-blue-700">Gestiona cada factura comercial con su respectivo proveedor extranjero, vencimiento de pago y porcentaje manual de distribución de costos al cierre.</p>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold" id="badge-inv-dist-wrap" style="background:#F8FAFC;border-color:#E2E8F0" title="Suma total de los porcentajes de distribución asignados">
              <span class="text-slate-500">Distribución Total:</span>
              <span class="font-mono text-blue-800" id="lbl-inv-total-dist-pct">0%</span>
            </div>
            <button type="button" class="btn btn-outline btn-xs flex items-center gap-1 bg-white hover:bg-amber-50 hover:border-amber-300 text-amber-800" id="btn-inv-suggest-fob" onclick="window.impSuggestInvoiceDistFob()" title="Sugerir porcentajes proporcionalmente según el valor FOB de cada factura">
              <i class="fas fa-wand-magic-sparkles text-amber-500"></i> Sugerir % FOB
            </button>
            <button type="button" class="btn btn-primary btn-xs flex items-center gap-1" onclick="window.impOpenInvoiceModal()">
              <i class="fas fa-plus"></i> Agregar Factura Comercial
            </button>
          </div>
        </div>

        <div class="overflow-x-auto bg-white rounded-lg border border-blue-200">
          <table class="w-full text-xs text-left border-collapse" id="imp-invoices-table">
            <thead>
              <tr class="bg-blue-50/80 text-blue-900 font-semibold border-b border-blue-200">
                <th class="py-2 px-3">Proveedor Exterior</th>
                <th class="py-2 px-3">Factura Nro.</th>
                <th class="py-2 px-3">Fecha Emisión</th>
                <th class="py-2 px-3">Vencimiento (Agenda)</th>
                <th class="py-2 px-3 text-right">Monto FOB USD</th>
                <th class="py-2 px-3 text-right">Monto FOB COP</th>
                <th class="py-2 px-3 text-right bg-amber-50/80 border-x border-amber-200" style="width:130px" title="Porcentaje manual al tanteo para asignar los costos al cierre de la importación">
                  % Dist. Costo <i class="fas fa-sliders text-amber-600 text-[10px]"></i>
                </th>
                <th class="py-2 px-3 text-center">Soporte PDF</th>
                <th class="py-2 px-3 text-center">Estado Contable</th>
                <th class="py-2 px-3 text-center" style="width:100px">Acciones</th>
              </tr>
            </thead>
            <tbody id="imp-invoices-tbody" class="divide-y divide-gray-100">
              <!-- Rendered by impRenderInvoicesTable -->
            </tbody>
          </table>
        </div>
      </div>

      <!-- 2. Logística e Información de Tránsito -->
      <div class="p-4 rounded-xl border" style="background:#F9FAFB;border-color:#E5E7EB">
        <h4 class="font-bold mb-3" style="color:#0D2137"><i class="fas fa-truck mr-1 text-blue-700"></i> Logística de Embarque (Tránsito)</h4>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="form-group">
            <label class="form-label font-bold">B/L o AWB (Nro. Guía)</label>
            <input id="imp-bl-awb" class="form-input" placeholder="Ej: BL-MAEU982348" value="${window.esc((t==null?void 0:t.bl_awb)||"")}">
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Medio de Transporte</label>
            <select id="imp-transport-type" class="form-input">
              <option value="">— Seleccionar —</option>
              ${Ee.map(a=>`<option value="${a.value}" ${(t==null?void 0:t.transport_type)===a.value?"selected":""}>${a.label}</option>`).join("")}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Fecha Est. Llegada (ETA)</label>
            <input type="date" id="imp-estimated-arrival" class="form-input" value="${window.esc((t==null?void 0:t.estimated_arrival)||"")}">
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Documento B/L (Conocimiento Embarque)</label>
            <div class="flex items-center gap-2">
              <input type="file" id="file-bl-document" accept="application/pdf,image/*" style="display:none" onchange="window.impHandleFileSelect('bl_document', this.files)">
              <button type="button" class="btn btn-outline w-full flex items-center justify-center gap-1" onclick="document.getElementById('file-bl-document').click()">
                <i class="fas fa-upload"></i> <span id="lbl-bl-document">${t!=null&&t.bl_document?"Cambiar archivo":"Subir B/L"}</span>
              </button>
              ${t!=null&&t.bl_document?`
                <a href="${window.PB_URL}/api/files/imports/${t.id}/${t.bl_document}${window.pb.authToken?"?token="+window.pb.authToken:""}" target="_blank" class="btn btn-outline p-2 text-blue-600" title="Ver archivo actual">
                  <i class="fas fa-file-pdf"></i>
                </a>
              `:""}
            </div>
            <p class="text-[10px] mt-1 text-gray-500" id="file-bl-status"></p>
          </div>
        </div>

        <!-- Contenedores Esperados (Multi-Contenedor) -->
        <div class="mt-4 pt-3 border-t border-slate-200">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
            <div>
              <span class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <i class="fas fa-container-storage text-indigo-600"></i> Contenedores Esperados en el Embarque
              </span>
              <p class="text-[11px] text-slate-500">Registra uno o varios tipos de contenedor para planificar cubicaje y recepción en bodega.</p>
            </div>
            <button type="button" class="btn btn-outline btn-xs imp-touch-target text-indigo-700 border-indigo-200 hover:bg-indigo-50" onclick="window.impAddContainerRow()">
              <i class="fas fa-plus mr-1"></i> Agregar Contenedor
            </button>
          </div>
          <div id="imp-containers-body" class="space-y-2"></div>
          <div id="imp-containers-summary" class="mt-2"></div>
        </div>
      </div>

      <!-- 3. Cumplimiento Aduanero (DIAN / VUCE) -->
      <div class="p-4 rounded-xl border" style="background:#F9FAFB;border-color:#E5E7EB">
        <h4 class="font-bold mb-3" style="color:#0D2137"><i class="fas fa-scale-balanced mr-1 text-blue-700"></i> Cumplimiento Aduanero (DIAN / VUCE)</h4>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="form-group">
            <label class="form-label font-bold">Nro. Registro/Licencia VUCE</label>
            <input id="imp-vuce-registro" class="form-input" placeholder="Ej: 2026-VUCE-..." value="${window.esc((t==null?void 0:t.vuce_registro_num)||"")}">
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Modalidad de Importación</label>
            <select id="imp-modalidad-importacion" class="form-input">
              <option value="">— Seleccionar —</option>
              <option value="ORDINARIA" ${(t==null?void 0:t.modalidad_importacion)==="ORDINARIA"?"selected":""}>Ordinaria</option>
              <option value="FRANQUICIA" ${(t==null?void 0:t.modalidad_importacion)==="FRANQUICIA"?"selected":""}>Franquicia</option>
              <option value="TEMPORAL_REEXP" ${(t==null?void 0:t.modalidad_importacion)==="TEMPORAL_REEXP"?"selected":""}>Temporal Reexportación</option>
              <option value="TEMPORAL_PERF" ${(t==null?void 0:t.modalidad_importacion)==="TEMPORAL_PERF"?"selected":""}>Temporal Perfeccionamiento</option>
              <option value="ENSAMBLE" ${(t==null?void 0:t.modalidad_importacion)==="ENSAMBLE"?"selected":""}>Ensamble</option>
              <option value="URGENTES" ${(t==null?void 0:t.modalidad_importacion)==="URGENTES"?"selected":""}>Envíos Urgentes</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Canal de Inspección</label>
            <select id="imp-canal-inspeccion" class="form-input">
              <option value="">— Seleccionar —</option>
              <option value="AUTOMATICO" ${(t==null?void 0:t.canal_inspeccion)==="AUTOMATICO"?"selected":""}>🟢 Automático</option>
              <option value="DOCUMENTAL" ${(t==null?void 0:t.canal_inspeccion)==="DOCUMENTAL"?"selected":""}>🟡 Documental</option>
              <option value="FISICO" ${(t==null?void 0:t.canal_inspeccion)==="FISICO"?"selected":""}>🔴 Físico</option>
              <option value="NO_INTRUSIVO" ${(t==null?void 0:t.canal_inspeccion)==="NO_INTRUSIVO"?"selected":""}>🔵 No Intrusivo</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Método de Prorrateo</label>
            <select id="imp-proration-method" class="form-input font-semibold" style="color:#1E40AF" onchange="window.impRecalcTotals()">
              <option value="FOB_VALUE" ${(t==null?void 0:t.proration_method)==="FOB_VALUE"?"selected":t!=null&&t.proration_method?"":"selected"}>Prorrateo por Valor FOB</option>
              <option value="GROSS_WEIGHT" ${(t==null?void 0:t.proration_method)==="GROSS_WEIGHT"?"selected":""}>Prorrateo por Peso Bruto (Kg)</option>
              <option value="CUBIC_VOLUME" ${(t==null?void 0:t.proration_method)==="CUBIC_VOLUME"?"selected":""}>Prorrateo por Cubicaje (m3)</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mt-3">
          <div class="form-group">
            <label class="form-label font-bold">Nro. Formulario 500 (DIAN)</label>
            <input id="imp-dian-declaracion" class="form-input font-mono" placeholder="Ej: 500260..." value="${window.esc((t==null?void 0:t.dian_declaracion_num)||"")}">
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Fecha de Aceptación</label>
            <input type="date" id="imp-dian-declaracion-date" class="form-input" value="${window.esc((t==null?void 0:t.dian_declaracion_date)||"")}">
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Fecha de Levante</label>
            <input type="date" id="imp-dian-levante-date" class="form-input" value="${window.esc((t==null?void 0:t.dian_levante_date)||"")}">
          </div>

          <div class="form-group">
            <label class="form-label font-bold">TRM Oficial DIAN ($)</label>
            <input type="number" id="imp-dian-trm" class="form-input" min="1" step="0.01" placeholder="Ej: 4015.20" value="${(t==null?void 0:t.dian_trm)||""}">
          </div>
        </div>
      </div>

      <!-- 4. Detalle de Artículos y Manifiestos -->
      <div class="border rounded-xl overflow-hidden mb-3" style="border-color:#E5E7EB">
        <!-- Alertas de Vistos Buenos -->
        <div id="imp-vb-alerts-wrap" class="px-4 py-2 border-b hidden" style="background:#FFF5F5;border-color:#FEE2E2">
          <div class="flex items-start gap-2 text-red-800 text-xs">
            <i class="fas fa-triangle-exclamation mt-0.5"></i>
            <div>
              <p class="font-bold">⚠️ Vistos Buenos Requeridos (VUCE / DIAN):</p>
              <ul class="list-disc pl-4 mt-0.5 space-y-0.5 font-medium" id="imp-vb-alerts-list">
              </ul>
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between px-4 py-2 flex-wrap gap-2" style="background:#F9FAFB;border-bottom:1px solid #E5E7EB">
          <span class="text-sm font-semibold" style="color:#0D2137"><i class="fas fa-boxes-packing mr-1 text-blue-700"></i> Mercancía de Importación</span>
          <div class="flex gap-2 items-center flex-wrap">
            <button type="button" id="btn-imp-manifest-manager" class="btn btn-outline btn-xs text-amber-800 border-amber-300 bg-amber-50/70 hover:bg-amber-100 flex items-center gap-1.5 font-semibold" onclick="window.impOpenManifestManager()" title="Cargar un manifiesto/declaración DIAN y distribuirlo a múltiples líneas en 1 clic">
              <i class="fas fa-file-shield text-amber-600"></i>
              <span>Gestor de Manifiestos</span>
              <span id="badge-imp-manifest-coverage" class="px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-amber-200/70 text-amber-950 font-bold">0/0</span>
            </button>
            <input type="file" id="file-import-excel" accept=".xlsx, .xls, .csv" style="display:none" onchange="window.impHandleExcelImport(this.files)">
            <button type="button" class="btn btn-outline btn-xs text-blue-700 border-blue-300 hover:bg-blue-50 flex items-center gap-1" onclick="document.getElementById('file-import-excel').click()" title="Cargar lista de productos desde Excel / CSV">
              <i class="fas fa-file-excel text-green-600"></i> Cargar desde Excel
            </button>
            <button type="button" class="btn btn-outline btn-xs text-gray-600 flex items-center gap-1" onclick="window.impDownloadExcelTemplate()" title="Descargar plantilla Excel de ejemplo">
              <i class="fas fa-download"></i> Plantilla Excel
            </button>
          </div>
        </div>
        <!-- Buscador Global de Productos -->
        <div class="relative p-2 bg-white border-b" style="border-color:#E5E7EB">
          <i class="fas fa-search" style="position:absolute;left:21px;top:50%;transform:translateY(-50%);color:#9CA3AF;font-size:13px;pointer-events:none"></i>
          <input id="imp-prod-search-global" class="form-input"
                 style="padding-left:38px;font-size:14px;border-color:#DCE6F8"
                 autocomplete="off"
                 placeholder="Buscar producto o servicio por nombre o código... (↑↓ para navegar · Enter o clic para agregar)">
          <div id="imp-prod-results-global"
               style="display:none;position:absolute;left:8px;right:8px;top:calc(100% + 3px);max-height:240px;overflow:auto;background:#fff;border:1.5px solid #DCE6F8;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.14);z-index:50">
          </div>
        </div>

          <div class="border rounded-xl bg-white shadow-2xs overflow-hidden" style="border-color:#DCE6F8">
            <div style="overflow-x:auto;max-height:480px;overflow-y:auto">
              <table class="data-table" id="imp-lines-table" style="min-width:1300px">
                <thead style="position:sticky;top:0;z-index:10">
                  <tr>
                    <th style="min-width:300px;background:#F4F8FF">Producto & Control Lote/Estibas</th>
                    <th class="col-consolidated-th ${t!=null&&t.is_consolidated?"":"hidden"}" style="min-width:160px;background:#F4F8FF">Proveedor / Factura</th>
                    <th class="text-right" style="width:130px;background:#F4F8FF">Cant. Total & Unidad</th>
                    <th class="text-right" style="width:115px;background:#F4F8FF" id="lbl-th-fob-price">P. FOB (${it})</th>
                    <th class="text-right" style="width:125px;background:#F4F8FF" id="lbl-th-fob-total">Total FOB (${it})</th>
                    <th style="width:140px;background:#F4F8FF">Partida arancelaria</th>
                    <th class="text-right" style="width:90px;background:#F4F8FF">Arancel %</th>
                    <th class="text-right" style="width:160px;background:#F4F8FF">P. FOB + Costo IMP (COP)</th>
                    <th class="text-right" style="width:140px;background:#F4F8FF">Total (COP)</th>
                    <th style="width:45px;background:#F4F8FF">Acción</th>
                  </tr>
                </thead>
                <tbody id="imp-lines-body"></tbody>
              </table>
            </div>
            <!-- Widget de Conciliación en Tiempo Real con Sección 1 FOB Mercancía -->
            <div id="imp-fob-reconciliation-widget" class="p-3 bg-slate-50 border-t border-slate-200"></div>
          </div>
      </div>

      <!-- 4. Causaciones por Etapas y Gastos de Nacionalización (Sistema de Pestañas con Pipeline) -->
      ${(()=>{var s;const a=[t==null?void 0:t.tx_fob_id,t==null?void 0:t.tx_freight_id,t==null?void 0:t.tx_insurance_id,t==null?void 0:t.tx_customs_id,t==null?void 0:t.tx_local_carrier_id,t==null?void 0:t.tx_local_other_id,t==null?void 0:t.tx_bank_fees_id],e=["fob","freight","insurance","customs","local_carrier","local_other","bank_fees"].filter(d=>(P||[]).some(l=>l.import_concept===d)),o=n?e.length:a.filter(Boolean).length,p=Math.round(o/7*100),c=d=>{if(n){const f=(P||[]).filter(R=>R.import_concept===d).length;return f>0?`<span class="w-2 h-2 rounded-full bg-emerald-500" title="${f} movimiento(s) vinculados"></span>`:'<span class="w-2 h-2 rounded-full bg-slate-300" title="Sin movimientos vinculados"></span>'}return(d==="fob"?t==null?void 0:t.tx_fob_id:t==null?void 0:t[`tx_${d}_id`])?'<span class="w-2 h-2 rounded-full bg-emerald-500" title="Causado"></span>':'<span class="w-2 h-2 rounded-full bg-slate-300" title="Pendiente"></span>'};return`
        <div class="rounded-xl border shadow-sm overflow-hidden bg-white mb-6" style="border-color:#E2E8F0">
          
          <!-- Stepper & Progress Header -->
          <div class="p-4 border-b bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 text-white flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg ${n?"bg-purple-500/20 text-purple-300 border border-purple-400/30":"bg-blue-500/20 text-blue-300 border border-blue-400/30"} flex items-center justify-center">
                <i class="fas ${n?"fa-arrow-right-arrow-left":"fa-calculator"} text-lg"></i>
              </div>
              <div>
                <h4 class="font-bold text-sm md:text-base text-white flex items-center gap-2">
                  ${n?"Rastreo y Visor de Costos por Etapas":"Causación Contable por Etapas"}
                  <span class="text-[10px] px-2 py-0.5 rounded-full font-extrabold ${n?"bg-purple-500/30 text-purple-200 border border-purple-400/30":"bg-blue-500/30 text-blue-200 border border-blue-400/30"}">
                    ${n?'<i class="fas fa-arrow-right-arrow-left mr-1"></i>Modo Inverso (Contabilidad)':"Hoja de Costos"}
                  </span>
                </h4>
                <p class="text-xs text-slate-300">
                  ${n?"Modo Inverso Activo: Los costos de cada etapa se leen directamente de los asientos contables vinculados por código de importación.":"Gestión contable secuencial para registro de compras FOB, fletes, seguros, impuestos DIAN y acarreos."}
                </p>
              </div>
            </div>

            <!-- Progress Bar -->
            <div class="flex items-center gap-3 bg-slate-800/90 px-3.5 py-2 rounded-lg border border-slate-700">
              <div class="text-right">
                <div class="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">${n?"Etapas con Asientos":"Avance Contable"}</div>
                <div class="text-xs font-bold text-white" id="imp-stage-progress-text">${o} de 7 Etapas ${n?"Vinculadas":"Causadas"}</div>
              </div>
              <div class="w-16 bg-slate-700 h-2.5 rounded-full overflow-hidden">
                <div class="bg-emerald-400 h-full transition-all duration-300" id="imp-stage-progress-bar" style="width: ${p}%"></div>
              </div>
              <span class="text-xs font-extrabold text-emerald-400 font-mono">${p}%</span>
            </div>
          </div>

          <!-- Tabs Navigation Bar -->
          <div class="flex overflow-x-auto border-b bg-slate-50 p-1.5 gap-1.5 scrollbar-thin" id="imp-stage-tabs-header" style="border-color:#E2E8F0">
            <button type="button" class="imp-stage-tab-btn active px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer border-0 bg-blue-600 text-white shadow-sm" data-tab="resumen" onclick="window.switchImpStageTab('resumen')">
              <i class="fas fa-layer-group"></i>
              <span>Vista General</span>
            </button>
            
            <button type="button" class="imp-stage-tab-btn px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer border-0 text-slate-600 hover:bg-slate-200/60" data-tab="fob" onclick="window.switchImpStageTab('fob')">
              <i class="fas fa-ship text-indigo-500"></i>
              <span>1. FOB Mercancía</span>
              ${c("fob")}
            </button>

            <button type="button" class="imp-stage-tab-btn px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer border-0 text-slate-600 hover:bg-slate-200/60" data-tab="freight" onclick="window.switchImpStageTab('freight')">
              <i class="fas fa-plane-departure text-sky-500"></i>
              <span>2. Flete Int.</span>
              ${c("freight")}
            </button>

            <button type="button" class="imp-stage-tab-btn px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer border-0 text-slate-600 hover:bg-slate-200/60" data-tab="insurance" onclick="window.switchImpStageTab('insurance')">
              <i class="fas fa-shield-alt text-amber-500"></i>
              <span>3. Seguro Int.</span>
              ${c("insurance")}
            </button>

            <button type="button" class="imp-stage-tab-btn px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer border-0 text-slate-600 hover:bg-slate-200/60" data-tab="customs" onclick="window.switchImpStageTab('customs')">
              <i class="fas fa-building-columns text-purple-500"></i>
              <span>4. Aduana / DIAN</span>
              ${c("customs")}
            </button>

            <button type="button" class="imp-stage-tab-btn px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer border-0 text-slate-600 hover:bg-slate-200/60" data-tab="local_carrier" onclick="window.switchImpStageTab('local_carrier')">
              <i class="fas fa-truck text-emerald-600"></i>
              <span>5. Transporte Local</span>
              ${c("local_carrier")}
            </button>

            <button type="button" class="imp-stage-tab-btn px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer border-0 text-slate-600 hover:bg-slate-200/60" data-tab="local_other" onclick="window.switchImpStageTab('local_other')">
              <i class="fas fa-box text-orange-500"></i>
              <span>6. Otros Gastos</span>
              ${c("local_other")}
            </button>

            <button type="button" class="imp-stage-tab-btn px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer border-0 text-slate-600 hover:bg-slate-200/60" data-tab="bank_fees" onclick="window.switchImpStageTab('bank_fees')">
              <i class="fas fa-landmark text-rose-500"></i>
              <span>7. Gastos Bancarios</span>
              ${c("bank_fees")}
            </button>

            <button type="button" class="imp-stage-tab-btn px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer border-0 text-slate-600 hover:bg-slate-200/60" data-tab="payments" onclick="window.switchImpStageTab('payments')">
              <i class="fas fa-money-bill-transfer text-emerald-600"></i>
              <span>Control de Pagos</span>
              <span class="badge badge-green text-[10px] font-bold" id="badge-tab-payments-count">0</span>
            </button>
          </div>

          <!-- Tab Content Panels Container -->
          <div class="p-5 bg-slate-50/50">

            <!-- Panel 0: Vista General - Dashboard Ejecutivo de Hoja de Costos -->
            <div class="imp-stage-panel space-y-5" id="imp-stage-panel-resumen">
              
              <!-- Tarjetas KPI Superiores en Formato Amplio -->
              <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
                
                <!-- 1. FOB Mercancía -->
                <div class="p-3.5 rounded-xl border bg-white shadow-sm flex flex-col justify-between" style="border-color:#E2E8F0">
                  <div class="flex items-center justify-between text-slate-500 mb-1">
                    <span class="text-[11px] font-bold uppercase tracking-wider">1. FOB Mercancía</span>
                    <div class="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs"><i class="fas fa-ship"></i></div>
                  </div>
                  <div>
                    <div class="text-xs text-slate-400 font-mono" id="kpi-fob-usd">$ 0 USD</div>
                    <div class="text-base font-extrabold text-slate-900 font-mono mt-0.5" id="lbl-res-fob-cop">$ 0</div>
                  </div>
                  <button type="button" class="mt-2 text-[11px] text-indigo-600 hover:text-indigo-800 font-bold text-left flex items-center gap-1 border-0 bg-transparent p-0 cursor-pointer" onclick="window.switchImpStageTab('fob')">
                    <span>Ver detalle</span> <i class="fas fa-arrow-right text-[9px]"></i>
                  </button>
                </div>

                <!-- 2. Gastos CIF (Flete + Seguro) -->
                <div class="p-3.5 rounded-xl border bg-white shadow-sm flex flex-col justify-between" style="border-color:#E2E8F0">
                  <div class="flex items-center justify-between text-slate-500 mb-1">
                    <span class="text-[11px] font-bold uppercase tracking-wider">2. Logística CIF</span>
                    <div class="w-6 h-6 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center text-xs"><i class="fas fa-plane-departure"></i></div>
                  </div>
                  <div>
                    <div class="text-[11px] text-slate-400">Flete + Seguro Int.</div>
                    <div class="text-base font-extrabold text-sky-950 font-mono mt-0.5" id="lbl-res-cif-cop">$ 0</div>
                  </div>
                  <div class="flex items-center gap-2 mt-2">
                    <button type="button" class="text-[11px] text-sky-600 hover:text-sky-800 font-bold border-0 bg-transparent p-0 cursor-pointer" onclick="window.switchImpStageTab('freight')">Flete</button>
                    <span class="text-slate-300">·</span>
                    <button type="button" class="text-[11px] text-amber-600 hover:text-amber-800 font-bold border-0 bg-transparent p-0 cursor-pointer" onclick="window.switchImpStageTab('insurance')">Seguro</button>
                  </div>
                </div>

                <!-- 3. Aduanas & Arancel DIAN -->
                <div class="p-3.5 rounded-xl border bg-white shadow-sm flex flex-col justify-between" style="border-color:#E2E8F0">
                  <div class="flex items-center justify-between text-slate-500 mb-1">
                    <span class="text-[11px] font-bold uppercase tracking-wider">3. Aduana / DIAN</span>
                    <div class="w-6 h-6 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center text-xs"><i class="fas fa-building-columns"></i></div>
                  </div>
                  <div>
                    <div class="text-[11px] text-slate-400">Aranceles + Agenciamiento</div>
                    <div class="text-base font-extrabold text-purple-950 font-mono mt-0.5" id="lbl-res-arancel-cop">$ 0</div>
                  </div>
                  <button type="button" class="mt-2 text-[11px] text-purple-600 hover:text-purple-800 font-bold text-left flex items-center gap-1 border-0 bg-transparent p-0 cursor-pointer" onclick="window.switchImpStageTab('customs')">
                    <span>Nacionalización</span> <i class="fas fa-arrow-right text-[9px]"></i>
                  </button>
                </div>

                <!-- 4. Transporte & Gastos Locales -->
                <div class="p-3.5 rounded-xl border bg-white shadow-sm flex flex-col justify-between" style="border-color:#E2E8F0">
                  <div class="flex items-center justify-between text-slate-500 mb-1">
                    <span class="text-[11px] font-bold uppercase tracking-wider">4. Gastos Locales</span>
                    <div class="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs"><i class="fas fa-truck"></i></div>
                  </div>
                  <div>
                    <div class="text-[11px] text-slate-400">Acarreos + Bodegaje</div>
                    <div class="text-base font-extrabold text-emerald-950 font-mono mt-0.5" id="lbl-res-locales-cop">$ 0</div>
                  </div>
                  <div class="flex items-center gap-2 mt-2">
                    <button type="button" class="text-[11px] text-emerald-600 hover:text-emerald-800 font-bold border-0 bg-transparent p-0 cursor-pointer" onclick="window.switchImpStageTab('local_carrier')">Transporte</button>
                    <span class="text-slate-300">·</span>
                    <button type="button" class="text-[11px] text-orange-600 hover:text-orange-800 font-bold border-0 bg-transparent p-0 cursor-pointer" onclick="window.switchImpStageTab('local_other')">Otros</button>
                  </div>
                </div>

                <!-- 5. COSTO TOTAL CONSOLIDADO -->
                <div class="col-span-2 md:col-span-1 p-3.5 rounded-xl border bg-gradient-to-br from-blue-900 to-indigo-950 text-white shadow-md flex flex-col justify-between">
                  <div class="flex items-center justify-between text-blue-200 mb-1">
                    <span class="text-[10px] font-extrabold uppercase tracking-wider">Costo Capitalizable</span>
                    <i class="fas fa-sack-dollar text-amber-400 text-sm"></i>
                  </div>
                  <div>
                    <div class="text-[11px] text-blue-200" id="lbl-res-total-usd">Equiv. $ 0 USD</div>
                    <div class="text-lg font-black text-amber-300 font-mono mt-0.5" id="lbl-res-total-cop">$ 0</div>
                  </div>
                  <div class="text-[10px] text-blue-300 font-semibold mt-1">
                    <i class="fas fa-boxes-packing mr-1"></i> Costo final a bodega
                  </div>
                </div>

              </div>

              <!-- Matriz de Liquidación y Hoja de Costos Analítica a Ancho Completo -->
              <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="p-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h5 class="font-bold text-sm text-slate-800 flex items-center gap-2">
                      <i class="fas fa-file-invoice-dollar text-blue-600"></i>
                      Hoja de Costos Consolidada y Estado Contable
                    </h5>
                    <p class="text-xs text-slate-500 mt-0.5">Desglose de cada rubro de importación, contrapartida contable y estado de causación.</p>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="badge badge-blue text-xs font-semibold" id="badge-summary-lines-count">6 Rubros Contables</span>
                  </div>
                </div>

                <div class="overflow-x-auto">
                  <table class="w-full text-xs text-left border-collapse" id="imp-summary-table">
                    <thead>
                      <tr class="border-b text-slate-500 font-semibold bg-slate-100/50">
                        <th class="py-2.5 px-3">Rubro / Etapa</th>
                        <th class="py-2.5 px-3">Contrapartida PUC</th>
                        <th class="py-2.5 px-3">Tercero(s) / Facturas</th>
                        <th class="py-2.5 px-3 text-right">Subtotal Divisa</th>
                        <th class="py-2.5 px-3 text-right">Total (COP)</th>
                        <th class="py-2.5 px-3 text-right" style="width:90px">% Costo</th>
                        <th class="py-2.5 px-3 text-center" style="width:120px">Estado Contable</th>
                        <th class="py-2.5 px-3 text-center" style="width:110px">Acción</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100" id="imp-summary-tbody">
                      <!-- Inyectado por impRecalcTotals -->
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            <!-- Panel 1: FOB Mercancía -->
            <div class="imp-stage-panel hidden space-y-4" id="imp-stage-panel-fob">
              ${n?fe({stageKey:"fob",stageTitle:"Etapa 1: FOB Mercancía (Proveedor del Exterior)",pucCode:"220505",pucName:"Proveedores del Exterior",icon:"fas fa-ship",iconColor:"text-indigo-600",iconBg:"bg-indigo-50",lines:(P||[]).filter(d=>d.import_concept==="fob"),importId:r}):`
              <div class="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div class="flex items-center justify-between border-b pb-3 border-slate-100 flex-wrap gap-2">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-base">
                      <i class="fas fa-ship"></i>
                    </div>
                    <div>
                      <h5 class="font-bold text-sm text-slate-800">Etapa 1: FOB Mercancía (Proveedor del Exterior)</h5>
                      <p class="text-xs text-slate-400">Contrapartida: <strong>PUC 220505 (Proveedores del Exterior)</strong> · Base de compra internacional</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button type="button" class="btn btn-primary btn-xs" onclick="window.switchImpStageTab('resumen')">
                      <i class="fas fa-arrow-left mr-1"></i> Volver a la Hoja de Costos
                    </button>
                  </div>
                </div>

                <!-- Vista Estándar: Proveedor Único -->
                <div id="imp-fob-single-view" class="${t!=null&&t.is_consolidated?"hidden":""}">
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                    <div>
                      <label class="block font-semibold text-slate-700 mb-1">Proveedor Internacional:</label>
                      <div class="p-2 bg-white rounded-lg border border-slate-200 font-bold text-slate-800" id="stage-fob-supplier-detail-name">
                        ${(s=t==null?void 0:t.expand)!=null&&s.supplier_id?window.esc(t.expand.supplier_id.name):"Definido arriba"}
                      </div>
                    </div>
                    <div>
                      <label class="block font-semibold text-slate-700 mb-1">Nro. Factura Comercial:</label>
                      <input type="text" id="imp-supplier-invoice-num" class="form-input text-xs py-1 font-mono w-full" placeholder="Factura Nro" value="${window.esc((t==null?void 0:t.supplier_invoice_num)||"")}" ${t!=null&&t.tx_fob_id?"disabled":""}>
                    </div>
                    <div>
                      <label class="block font-semibold text-slate-700 mb-1">Total FOB (Divisa):</label>
                      <input type="number" id="imp-fob-total" class="form-input text-xs py-1 text-right font-semibold font-mono w-full" value="${(t==null?void 0:t.fob_total)||"0"}" readonly style="background:#F3F4F6">
                    </div>
                    <div>
                      <label class="block font-semibold text-slate-700 mb-1">Acción Contable:</label>
                      <div id="wrap-fob-single-action">
                        ${t!=null&&t.tx_fob_id?`
                          <button type="button" class="btn btn-outline btn-xs text-blue-700 w-full py-1.5" onclick="window.viewStageTx('${t.tx_fob_id}')">
                            <i class="fas fa-receipt mr-1"></i> Ver Asiento
                          </button>
                        `:`
                          <button type="button" class="btn btn-primary btn-xs w-full py-1.5" id="btn-causar-fob" onclick="window.triggerStageCausacion('fob')">
                            <i class="fas fa-calculator mr-1"></i> Causar FOB
                          </button>
                        `}
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Vista Consolidada: Tabla de Facturas Comerciales por Proveedor -->
                <div id="imp-fob-consolidated-view" class="${t!=null&&t.is_consolidated?"":"hidden"} space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-slate-800">Causación Individual por Factura Comercial:</span>
                    <button type="button" class="btn btn-outline btn-xs" onclick="window.impOpenInvoiceModal()">
                      <i class="fas fa-plus mr-1"></i> Nueva Factura Comercial
                    </button>
                  </div>
                  <div class="border rounded-xl overflow-hidden bg-white">
                    <table class="w-full text-xs text-left">
                      <thead class="bg-slate-50 text-slate-600 border-b">
                        <tr>
                          <th class="py-2.5 px-3">Proveedor Internacional</th>
                          <th class="py-2.5 px-3">Factura Nro.</th>
                          <th class="py-2.5 px-3">Vencimiento</th>
                          <th class="py-2.5 px-3 text-right">FOB (USD)</th>
                          <th class="py-2.5 px-3 text-right">FOB (COP)</th>
                          <th class="py-2.5 px-3 text-center">Acción Contable</th>
                        </tr>
                      </thead>
                      <tbody id="imp-fob-stage-invoices-body" class="divide-y divide-slate-100"></tbody>
                    </table>
                  </div>
                </div>
              </div>
              `}
            </div>

            <!-- Panel 2: Flete Internacional -->
            <div class="imp-stage-panel hidden space-y-4" id="imp-stage-panel-freight">
              ${n?fe({stageKey:"freight",stageTitle:"Etapa 2: Flete Internacional (Naviera / Aerolínea / Forwarder)",pucCode:"233545",pucName:"Costos y Gastos Fletes",icon:"fas fa-plane-departure",iconColor:"text-sky-600",iconBg:"bg-sky-50",lines:(P||[]).filter(d=>d.import_concept==="freight"),importId:r}):`
              <div class="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div class="flex items-center justify-between border-b pb-3 border-slate-100 flex-wrap gap-2">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-base">
                      <i class="fas fa-plane-departure"></i>
                    </div>
                    <div>
                      <h5 class="font-bold text-sm text-slate-800">Etapa 2: Flete Internacional (Naviera / Aerolínea / Forwarder)</h5>
                      <p class="text-xs text-slate-400">Contrapartida: <strong>PUC 233545 (Costos y Gastos por Pagar - Fletes)</strong> · Afecta base CIF</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button type="button" class="btn btn-outline btn-xs" onclick="window.impAddStageExpenseLine('freight')">
                      <i class="fas fa-plus mr-1"></i> Agregar Factura / Proveedor Adicional
                    </button>
                    <button type="button" class="btn btn-primary btn-xs" onclick="window.switchImpStageTab('resumen')">
                      <i class="fas fa-arrow-left mr-1"></i> Volver a la Hoja de Costos
                    </button>
                  </div>
                </div>

                <div class="border rounded-xl overflow-hidden bg-white">
                  <table class="w-full text-xs text-left border-collapse" id="imp-stage-freight-table">
                    <thead>
                      <tr class="border-b text-slate-600 font-semibold bg-slate-50">
                        <th class="py-2.5 px-3" style="min-width:210px">Proveedor / Tercero</th>
                        <th class="py-2.5 px-3" style="width:130px">Factura Nro</th>
                        <th class="py-2.5 px-3" style="min-width:160px">Comentario / Detalle</th>
                        <th class="py-2.5 px-3 text-right" style="width:110px">Monto Divisa</th>
                        <th class="py-2.5 px-3 text-right bg-amber-50/50" style="width:105px">TRM ($)</th>
                        <th class="py-2.5 px-3 text-right" style="width:125px">Total (COP)</th>
                        <th class="py-2.5 px-3 text-center" style="width:115px">Acción Contable</th>
                        <th class="py-2.5 px-2 text-center" style="width:36px"></th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100" id="imp-stage-freight-lines-body"></tbody>
                  </table>
                </div>

                <div class="flex justify-between items-center p-3 bg-sky-50/60 rounded-xl border border-sky-100 text-xs">
                  <div class="text-sky-900 font-medium">
                    <i class="fas fa-circle-info mr-1 text-sky-600"></i> El flete se prorratea entre los ítems según el método seleccionado (FOB, peso o volumen).
                  </div>
                  <div class="text-right">
                    <span class="text-slate-500 mr-2">Total Flete COP:</span>
                    <span class="font-mono font-bold text-sky-950 text-sm" id="summary-subtotal-freight">$ 0</span>
                  </div>
                </div>
              </div>
              `}
            </div>

            <!-- Panel 3: Seguro Internacional -->
            <div class="imp-stage-panel hidden space-y-4" id="imp-stage-panel-insurance">
              ${n?fe({stageKey:"insurance",stageTitle:"Etapa 3: Seguro Internacional (Aseguradora / Póliza de Carga)",pucCode:"233555",pucName:"Seguros y Pólizas Int.",icon:"fas fa-shield-alt",iconColor:"text-amber-600",iconBg:"bg-amber-50",lines:(P||[]).filter(d=>d.import_concept==="insurance"),importId:r}):`
              <div class="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div class="flex items-center justify-between border-b pb-3 border-slate-100 flex-wrap gap-2">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-base">
                      <i class="fas fa-shield-alt"></i>
                    </div>
                    <div>
                      <h5 class="font-bold text-sm text-slate-800">Etapa 3: Seguro Internacional (Aseguradora / Póliza de Carga)</h5>
                      <p class="text-xs text-slate-400">Contrapartida: <strong>PUC 233555 (Seguros y Pólizas Internacionales)</strong> · Afecta base CIF</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button type="button" class="btn btn-outline btn-xs" onclick="window.impAddStageExpenseLine('insurance')">
                      <i class="fas fa-plus mr-1"></i> Agregar Factura / Aseguradora Adicional
                    </button>
                    <button type="button" class="btn btn-primary btn-xs" onclick="window.switchImpStageTab('resumen')">
                      <i class="fas fa-arrow-left mr-1"></i> Volver a la Hoja de Costos
                    </button>
                  </div>
                </div>

                <div class="border rounded-xl overflow-hidden bg-white">
                  <table class="w-full text-xs text-left border-collapse" id="imp-stage-insurance-table">
                    <thead>
                      <tr class="border-b text-slate-600 font-semibold bg-slate-50">
                        <th class="py-2.5 px-3" style="min-width:210px">Aseguradora / Tercero</th>
                        <th class="py-2.5 px-3" style="width:130px">Póliza / Factura</th>
                        <th class="py-2.5 px-3" style="min-width:160px">Comentario / Cobertura</th>
                        <th class="py-2.5 px-3 text-right" style="width:110px">Monto Divisa</th>
                        <th class="py-2.5 px-3 text-right bg-amber-50/50" style="width:105px">TRM ($)</th>
                        <th class="py-2.5 px-3 text-right" style="width:125px">Total (COP)</th>
                        <th class="py-2.5 px-3 text-center" style="width:115px">Acción Contable</th>
                        <th class="py-2.5 px-2 text-center" style="width:36px"></th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100" id="imp-stage-insurance-lines-body"></tbody>
                  </table>
                </div>

                <div class="flex justify-between items-center p-3 bg-amber-50/60 rounded-xl border border-amber-100 text-xs">
                  <div class="text-amber-900 font-medium">
                    <i class="fas fa-circle-info mr-1 text-amber-600"></i> La prima del seguro se integra a la base CIF incrementando la base de aranceles.
                  </div>
                  <div class="text-right">
                    <span class="text-slate-500 mr-2">Total Seguro COP:</span>
                    <span class="font-mono font-bold text-amber-950 text-sm" id="summary-subtotal-insurance">$ 0</span>
                  </div>
                </div>
              </div>
              `}
            </div>

            <!-- Panel 4: Aduana / DIAN -->
            <div class="imp-stage-panel hidden space-y-4" id="imp-stage-panel-customs">
              ${n?fe({stageKey:"customs",stageTitle:"Etapa 4: Nacionalización (Aduana / DIAN / SIA)",pucCode:"233595",pucName:"Agenciamiento Aduanero y Aranceles",icon:"fas fa-building-columns",iconColor:"text-purple-600",iconBg:"bg-purple-50",lines:(P||[]).filter(d=>d.import_concept==="customs"),importId:r}):`
              <div class="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div class="flex items-center justify-between border-b pb-3 border-slate-100 flex-wrap gap-2">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-base">
                      <i class="fas fa-building-columns"></i>
                    </div>
                    <div>
                      <h5 class="font-bold text-sm text-slate-800">Etapa 4: Nacionalización (Aduana / DIAN / SIA)</h5>
                      <p class="text-xs text-slate-400">Contrapartida: <strong>PUC 233595 (Agenciamiento Aduanero y Nacionalización)</strong></p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button type="button" class="btn btn-outline btn-xs" onclick="window.impAddStageExpenseLine('customs')">
                      <i class="fas fa-plus mr-1"></i> Agregar Factura / Agente Adicional
                    </button>
                    <button type="button" class="btn btn-primary btn-xs" onclick="window.switchImpStageTab('resumen')">
                      <i class="fas fa-arrow-left mr-1"></i> Volver a la Hoja de Costos
                    </button>
                  </div>
                </div>

                <div class="p-3.5 bg-purple-50/70 rounded-xl border border-purple-200 text-xs text-purple-950 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span class="font-bold"><i class="fas fa-scale-balanced mr-1.5"></i> Aranceles Liquidados de Mercancías:</span>
                    <span class="font-mono font-bold text-purple-900 ml-1" id="stage-customs-arancel">$ 0</span>
                    <p class="text-[11px] text-purple-700 mt-0.5">Calculados automáticamente a partir de la tasa arancelaria de cada producto sobre la base CIF.</p>
                  </div>
                  <div class="text-right">
                    <span class="text-slate-500 mr-2">Total Aduana COP:</span>
                    <span class="font-mono font-bold text-purple-950 text-sm" id="summary-subtotal-customs">$ 0</span>
                  </div>
                </div>

                <div class="border rounded-xl overflow-hidden bg-white">
                  <table class="w-full text-xs text-left border-collapse" id="imp-stage-customs-table">
                    <thead>
                      <tr class="border-b text-slate-600 font-semibold bg-slate-50">
                        <th class="py-2.5 px-3" style="min-width:210px">Agencia Aduanera / DIAN</th>
                        <th class="py-2.5 px-3" style="width:130px">Factura Nro</th>
                        <th class="py-2.5 px-3" style="min-width:160px">Concepto / Trámite</th>
                        <th class="py-2.5 px-3 text-right" style="width:110px">Monto (COP)</th>
                        <th class="py-2.5 px-3 text-right bg-amber-50/50" style="width:105px">TRM ($)</th>
                        <th class="py-2.5 px-3 text-right" style="width:125px">Total (COP)</th>
                        <th class="py-2.5 px-3 text-center" style="width:115px">Acción Contable</th>
                        <th class="py-2.5 px-2 text-center" style="width:36px"></th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100" id="imp-stage-customs-lines-body"></tbody>
                  </table>
                </div>
              </div>
              `}
            </div>

            <!-- Panel 5: Transporte Local -->
            <div class="imp-stage-panel hidden space-y-4" id="imp-stage-panel-local_carrier">
              ${n?fe({stageKey:"local_carrier",stageTitle:"Etapa 5: Transporte Local / Acarreos Terrestres",pucCode:"233545",pucName:"Acarreos y Fletes Terrestres Locales",icon:"fas fa-truck",iconColor:"text-emerald-600",iconBg:"bg-emerald-50",lines:(P||[]).filter(d=>d.import_concept==="local_carrier"),importId:r}):`
              <div class="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div class="flex items-center justify-between border-b pb-3 border-slate-100 flex-wrap gap-2">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-base">
                      <i class="fas fa-truck"></i>
                    </div>
                    <div>
                      <h5 class="font-bold text-sm text-slate-800">Etapa 5: Transporte Local / Acarreos Terrestres</h5>
                      <p class="text-xs text-slate-400">Contrapartida: <strong>PUC 233545 (Acarreos y Fletes Terrestres Locales)</strong></p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button type="button" class="btn btn-outline btn-xs" onclick="window.impAddStageExpenseLine('local_carrier')">
                      <i class="fas fa-plus mr-1"></i> Agregar Factura / Transportador Adicional
                    </button>
                    <button type="button" class="btn btn-primary btn-xs" onclick="window.switchImpStageTab('resumen')">
                      <i class="fas fa-arrow-left mr-1"></i> Volver a la Hoja de Costos
                    </button>
                  </div>
                </div>

                <div class="border rounded-xl overflow-hidden bg-white">
                  <table class="w-full text-xs text-left border-collapse" id="imp-stage-local_carrier-table">
                    <thead>
                      <tr class="border-b text-slate-600 font-semibold bg-slate-50">
                        <th class="py-2.5 px-3" style="min-width:210px">Transportadora / Tercero</th>
                        <th class="py-2.5 px-3" style="width:130px">Remesa / Factura</th>
                        <th class="py-2.5 px-3" style="min-width:160px">Ruta / Detalle</th>
                        <th class="py-2.5 px-3 text-right" style="width:110px">Monto (COP)</th>
                        <th class="py-2.5 px-3 text-right bg-amber-50/50" style="width:105px">TRM ($)</th>
                        <th class="py-2.5 px-3 text-right" style="width:125px">Total (COP)</th>
                        <th class="py-2.5 px-3 text-center" style="width:115px">Acción Contable</th>
                        <th class="py-2.5 px-2 text-center" style="width:36px"></th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100" id="imp-stage-local_carrier-lines-body"></tbody>
                  </table>
                </div>

                <div class="flex justify-between items-center p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 text-xs">
                  <div class="text-emerald-900 font-medium">
                    <i class="fas fa-circle-info mr-1 text-emerald-600"></i> Flete terrestre desde el puerto o zona franca de ingreso hasta depósito final.
                  </div>
                  <div class="text-right">
                    <span class="text-slate-500 mr-2">Total Transporte COP:</span>
                    <span class="font-mono font-bold text-emerald-950 text-sm" id="summary-subtotal-local_carrier">$ 0</span>
                  </div>
                </div>
              </div>
              `}
            </div>

            <!-- Panel 6: Otros Gastos -->
            <div class="imp-stage-panel hidden space-y-4" id="imp-stage-panel-local_other">
              ${n?fe({stageKey:"local_other",stageTitle:"Etapa 6: Otros Gastos Operativos y Portuarios",pucCode:"233595",pucName:"Gastos Portuarios y Bodegaje",icon:"fas fa-box",iconColor:"text-orange-600",iconBg:"bg-orange-50",lines:(P||[]).filter(d=>d.import_concept==="local_other"),importId:r}):`
              <div class="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div class="flex items-center justify-between border-b pb-3 border-slate-100 flex-wrap gap-2">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-base">
                      <i class="fas fa-box"></i>
                    </div>
                    <div>
                      <h5 class="font-bold text-sm text-slate-800">Etapa 6: Otros Gastos Operativos y Portuarios</h5>
                      <p class="text-xs text-slate-400">Contrapartida: <strong>PUC 233595 (Gastos Portuarios y Bodegaje)</strong></p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button type="button" class="btn btn-outline btn-xs" onclick="window.impAddStageExpenseLine('local_other')">
                      <i class="fas fa-plus mr-1"></i> Agregar Factura / Operador Adicional
                    </button>
                    <button type="button" class="btn btn-primary btn-xs" onclick="window.switchImpStageTab('resumen')">
                      <i class="fas fa-arrow-left mr-1"></i> Volver a la Hoja de Costos
                    </button>
                  </div>
                </div>

                <div class="border rounded-xl overflow-hidden bg-white">
                  <table class="w-full text-xs text-left border-collapse" id="imp-stage-local_other-table">
                    <thead>
                      <tr class="border-b text-slate-600 font-semibold bg-slate-50">
                        <th class="py-2.5 px-3" style="min-width:210px">Operador / Bodega / Tercero</th>
                        <th class="py-2.5 px-3" style="width:130px">Factura Nro</th>
                        <th class="py-2.5 px-3" style="min-width:160px">Concepto / Almacenaje</th>
                        <th class="py-2.5 px-3 text-right" style="width:110px">Monto (COP)</th>
                        <th class="py-2.5 px-3 text-right bg-amber-50/50" style="width:105px">TRM ($)</th>
                        <th class="py-2.5 px-3 text-right" style="width:125px">Total (COP)</th>
                        <th class="py-2.5 px-3 text-center" style="width:115px">Acción Contable</th>
                        <th class="py-2.5 px-2 text-center" style="width:36px"></th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100" id="imp-stage-local_other-lines-body"></tbody>
                  </table>
                </div>

                <div class="flex justify-between items-center p-3 bg-orange-50/60 rounded-xl border border-orange-100 text-xs">
                  <div class="text-orange-900 font-medium">
                    <i class="fas fa-circle-info mr-1 text-orange-600"></i> Bodegaje, inspección de contenedor, manipuleos y trámites complementarios.
                  </div>
                  <div class="text-right">
                    <span class="text-slate-500 mr-2">Total Otros Gastos COP:</span>
                    <span class="font-mono font-bold text-orange-950 text-sm" id="summary-subtotal-local_other">$ 0</span>
                  </div>
                </div>
              </div>
              `}
            </div>

            <!-- Panel 7: Gastos Bancarios y Comisiones -->
            <div class="imp-stage-panel hidden space-y-4" id="imp-stage-panel-bank_fees">
              ${n?fe({stageKey:"bank_fees",stageTitle:"Etapa 7: Gastos Bancarios y Comisiones",pucCode:"530515",pucName:"Comisiones y Gastos Bancarios de Importación",icon:"fas fa-landmark",iconColor:"text-rose-600",iconBg:"bg-rose-50",lines:(P||[]).filter(d=>d.import_concept==="bank_fees"),importId:r}):`
              <div class="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div class="flex items-center justify-between border-b pb-3 border-slate-100 flex-wrap gap-2">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-base">
                      <i class="fas fa-landmark"></i>
                    </div>
                    <div>
                      <h5 class="font-bold text-sm text-slate-800">Etapa 7: Gastos Bancarios y Comisiones</h5>
                      <p class="text-xs text-slate-400">Contrapartida: <strong>PUC 530515 / 233595 (Comisiones y Giros al Exterior)</strong></p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button type="button" class="btn btn-outline btn-xs" onclick="window.impAddStageExpenseLine('bank_fees')">
                      <i class="fas fa-plus mr-1"></i> Agregar Comisión / Gasto Bancario
                    </button>
                    <button type="button" class="btn btn-primary btn-xs" onclick="window.switchImpStageTab('resumen')">
                      <i class="fas fa-arrow-left mr-1"></i> Volver a la Hoja de Costos
                    </button>
                  </div>
                </div>

                <div class="border rounded-xl overflow-hidden bg-white">
                  <table class="w-full text-xs text-left border-collapse" id="imp-stage-bank_fees-table">
                    <thead>
                      <tr class="border-b text-slate-600 font-semibold bg-slate-50">
                        <th class="py-2.5 px-3" style="min-width:210px">Entidad Bancaria / Tercero</th>
                        <th class="py-2.5 px-3" style="width:130px">Ref. Transferencia / Swift</th>
                        <th class="py-2.5 px-3" style="min-width:160px">Concepto / Comisión</th>
                        <th class="py-2.5 px-3 text-right" style="width:110px">Monto (COP)</th>
                        <th class="py-2.5 px-3 text-right bg-amber-50/50" style="width:105px">TRM ($)</th>
                        <th class="py-2.5 px-3 text-right" style="width:125px">Total (COP)</th>
                        <th class="py-2.5 px-3 text-center" style="width:115px">Acción Contable</th>
                        <th class="py-2.5 px-2 text-center" style="width:36px"></th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100" id="imp-stage-bank_fees-lines-body"></tbody>
                  </table>
                </div>

                <div class="flex justify-between items-center p-3 bg-rose-50/60 rounded-xl border border-rose-100 text-xs">
                  <div class="text-rose-900 font-medium">
                    <i class="fas fa-circle-info mr-1 text-rose-600"></i> Comisiones de giro internacional, mensajes Swift y gastos de intermediación cambiaria.
                  </div>
                  <div class="text-right">
                    <span class="text-slate-500 mr-2">Total Gastos Bancarios COP:</span>
                    <span class="font-mono font-bold text-rose-950 text-sm" id="summary-subtotal-bank_fees">$ 0</span>
                  </div>
                </div>
              </div>
              `}
            </div>

            <!-- Panel 8: Control de Pagos y Abonos de la Importación -->
            <div class="imp-stage-panel hidden space-y-4" id="imp-stage-panel-payments">
              <div id="imp-payments-container">
                <div class="p-8 text-center text-slate-400">
                  <i class="fas fa-spinner fa-spin mr-2"></i> Cargando control de pagos de la importación...
                </div>
              </div>
            </div>

          </div>
        </div>
        `})()}
      
    </div>
  `;window.openModal(r?"Editar Importación":"Nueva Importación",O,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-import"><i class="fas fa-floppy-disk"></i> Guardar Borrador</button>
  `,!0),G({id:"imp-supplier-id",onChange:(a,e)=>{const o=document.getElementById("stage-fob-supplier-name"),p=document.getElementById("stage-fob-supplier-detail-name"),c=e?e.name:"Definido arriba";o&&(o.textContent=c),p&&(p.textContent=c),window.impRecalcTotals()}}),window.impRenderStageTable=function(a){var p;const e=document.getElementById(`imp-stage-${a}-lines-body`);if(!e)return;if(!(h[a]||[]).length){const c=parseFloat(((p=document.getElementById("imp-exchange-rate"))==null?void 0:p.value)||"4000"),s=a==="local_carrier"||a==="local_other"||a==="bank_fees"?1:c;h[a]=[{id:`stage-${a}-${Date.now()}`,supplier_id:"",invoice_num:"",comment:"",amount:0,trm:s,tx_id:null}]}e.innerHTML=(h[a]||[]).map((c,s)=>{const d=!!c.tx_id,l=c.amount??0,f=c.trm??1,R=l*f,E=`stage-${a}-line-${s}-supp`;return`
        <tr class="hover:bg-slate-50 transition-colors ${d?"bg-slate-50/70":""}" id="row-stage-${a}-${s}">
          <td class="py-2 px-2.5">
            ${F({id:E,value:c.supplier_id||"",placeholder:"Seleccionar tercero...",compact:!0,disabled:d})}
          </td>
          <td class="py-2 px-2.5">
            <input type="text" class="form-input text-xs py-1 font-mono font-bold w-full"
                   value="${window.esc(c.invoice_num||"")}"
                   placeholder="Factura Nro"
                   ${d?'disabled style="background:#F3F4F6"':""}
                   onchange="window.impUpdateStageLineField('${a}', ${s}, 'invoice_num', this.value)">
          </td>
          <td class="py-2 px-2.5">
            <input type="text" class="form-input text-xs py-1 w-full text-slate-700"
                   value="${window.esc(c.comment||"")}"
                   placeholder="Detalle o concepto"
                   ${d?'disabled style="background:#F3F4F6"':""}
                   onchange="window.impUpdateStageLineField('${a}', ${s}, 'comment', this.value)">
          </td>
          <td class="py-2 px-2.5 text-right">
            <input type="number" class="form-input text-xs py-1 text-right font-mono font-semibold w-full"
                   min="0" step="0.01" value="${l}"
                   ${d?'disabled style="background:#F3F4F6"':""}
                   oninput="window.impUpdateStageLineField('${a}', ${s}, 'amount', parseFloat(this.value) || 0)">
          </td>
          <td class="py-2 px-2.5 text-right bg-amber-50/30">
            <input type="number" class="form-input text-xs py-1 text-right font-mono w-full"
                   min="1" step="0.01" value="${f}"
                   ${d?'disabled style="background:#F3F4F6"':""}
                   oninput="window.impUpdateStageLineField('${a}', ${s}, 'trm', parseFloat(this.value) || 1)">
          </td>
          <td class="py-2 px-2.5 text-right font-mono font-bold text-slate-800" id="stage-${a}-line-${s}-cop">
            ${window.fmt(R)}
          </td>
          <td class="py-2 px-2.5 text-center">
            ${d?`
              <button type="button" class="btn btn-outline btn-xs text-blue-700 w-full py-1" onclick="window.viewStageTx('${c.tx_id}')">
                <i class="fas fa-receipt mr-1"></i> Asiento
              </button>
            `:`
              <button type="button" class="btn btn-primary btn-xs w-full py-1" id="btn-causar-line-${a}-${s}" onclick="window.impTriggerStageLineCausacion('${a}', ${s})">
                <i class="fas fa-calculator mr-1"></i> Causar
              </button>
            `}
          </td>
          <td class="py-2 px-1 text-center">
            ${d?`
              <span class="text-slate-300" title="Línea con asiento contable"><i class="fas fa-lock text-xs"></i></span>
            `:`
              <button type="button" class="text-slate-400 hover:text-red-600 transition-colors p-1 border-0 bg-transparent cursor-pointer" onclick="window.impRemoveStageExpenseLine('${a}', ${s})" title="Eliminar línea">
                <i class="fas fa-trash-can text-xs"></i>
              </button>
            `}
          </td>
        </tr>
      `}).join(""),(h[a]||[]).forEach((c,s)=>{const d=!!c.tx_id;G({id:`stage-${a}-line-${s}-supp`,disabled:d,onChange:l=>{c.supplier_id=l,window.impRecalcTotals()}})})},window.impAddStageExpenseLine=function(a){var p;h[a]||(h[a]=[]);const e=parseFloat(((p=document.getElementById("imp-exchange-rate"))==null?void 0:p.value)||"4000"),o=a==="local_carrier"||a==="local_other"||a==="bank_fees"?1:e;h[a].push({id:`stage-${a}-${Date.now()}`,supplier_id:"",invoice_num:"",comment:"",amount:0,trm:o,tx_id:null}),window.impRenderStageTable(a),window.impRecalcTotals()},window.impRemoveStageExpenseLine=function(a,e){var p;const o=(p=h[a])==null?void 0:p[e];if(o){if(o.tx_id){window.showToast("No puedes eliminar una línea que ya cuenta con causación contable.","warning");return}h[a].splice(e,1),h[a].length?(window.impRenderStageTable(a),window.impRecalcTotals()):window.impAddStageExpenseLine(a)}},window.impUpdateStageLineField=function(a,e,o,p){var d;const c=(d=h[a])==null?void 0:d[e];if(!c)return;c[o]=p;const s=document.getElementById(`stage-${a}-line-${e}-cop`);if(s){const l=(c.amount||0)*(c.trm||1);s.textContent=window.fmt(l)}window.impRecalcTotals()},window.impTriggerStageLineCausacion=async function(a,e){var s;if(!r){window.showToast("Por favor guarda la importación primero como Borrador antes de realizar causaciones contables.","warning");return}const o=(s=h[a])==null?void 0:s[e];if(!o)return;if(!o.supplier_id){window.showToast("Debes seleccionar un proveedor / tercero para esta línea.","warning");return}if(!o.invoice_num||!o.invoice_num.trim()){window.showToast("Debes ingresar el número de factura o soporte para esta línea.","warning");return}const p=(o.amount||0)*(o.trm||1);if(p<=0){window.showToast("El monto a causar debe ser mayor a cero.","warning");return}const c=document.getElementById(`btn-causar-line-${a}-${e}`);c&&(c.disabled=!0,c.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Causando...');try{await Oe.postImportStageWithPaymentSchedule({importId:r,stageName:a,supplierId:o.supplier_id,invoiceNum:o.invoice_num.trim(),amount:p,comment:o.comment||"",lineId:o.id,allowMultiple:!0,stageExpenses:h}),window.showToast(`Causación y agenda de pagos creadas exitosamente para Factura ${o.invoice_num}.`,"success"),window.closeModal(),setTimeout(()=>{Kt(r,g)},300)}catch(d){window.showToast(d.message,"error"),c&&(c.disabled=!1,c.innerHTML='<i class="fas fa-calculator mr-1"></i> Causar')}},["freight","insurance","customs","local_carrier","local_other","bank_fees"].forEach(a=>{window.impRenderStageTable(a)});let nt=0;window.impUpdateContainersOccupancy=function(a){typeof a=="number"&&(nt=a);const e=document.getElementById("imp-containers-summary");if(!e)return;const o=ot.filter(f=>f.qty>0);if(!o.length){e.innerHTML='<span class="text-[11px] text-slate-400 italic">Sin contenedores asignados (opcional).</span>';return}let p=0,c=0,s=0;o.forEach(f=>{const R=ea.find(E=>E.code===f.type);p+=f.qty,R&&(c+=f.qty*R.teu,s+=f.qty*R.cbmCapacity)});const d=s>0?Math.min(999,Math.round(nt/s*100)):0,l=s<=0?"text-slate-600":d>100?"text-rose-700 font-extrabold":d>=75?"text-emerald-700 font-bold":"text-amber-700 font-bold";e.innerHTML=`
      <div class="imp-surface rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="flex flex-wrap items-center gap-3">
          <span><strong>Total Contenedores:</strong> <span class="font-mono text-indigo-700 font-bold">${p}</span></span>
          ${c>0?`<span class="text-slate-500">|</span><span><strong>TEUs:</strong> <span class="font-mono font-semibold">${c}</span></span>`:""}
          ${s>0?`<span class="text-slate-500">|</span><span><strong>Capacidad Ref.:</strong> <span class="font-mono font-semibold">${s} m³</span></span>`:""}
        </div>
        ${s>0?`
          <div class="${l}">
            Ocupación Cubicaje: <span class="font-mono">${nt.toFixed(2)} / ${s} m³ (${d}%)</span>
            ${d>100?" ⚠️ Excede capacidad":""}
          </div>
        `:""}
      </div>
    `},window.impRenderContainers=function(){const a=document.getElementById("imp-containers-body");if(a){if(!ot.length){a.innerHTML="",window.impUpdateContainersOccupancy();return}a.innerHTML=ot.map((e,o)=>`
      <div class="flex flex-wrap items-center gap-2 imp-surface rounded-lg p-2">
        <div class="flex-1 min-w-[200px]">
          <select class="form-input text-xs py-1 h-8 w-full" onchange="window.impUpdateContainerRow(${o}, 'type', this.value)">
            ${ea.map(p=>`<option value="${p.code}" ${e.type===p.code?"selected":""}>${p.label}${p.cbmCapacity>0?` · ~${p.cbmCapacity} m³`:""}</option>`).join("")}
          </select>
        </div>
        <div class="w-28">
          <input type="number" min="1" step="1" class="form-input text-xs py-1 h-8 text-right font-mono font-bold w-full" value="${e.qty}" placeholder="Cant." oninput="window.impUpdateContainerRow(${o}, 'qty', parseFloat(this.value) || 0)">
        </div>
        <button type="button" class="btn btn-outline btn-xs text-rose-600 border-rose-200 hover:bg-rose-50 imp-touch-target" title="Quitar contenedor" onclick="window.impRemoveContainerRow(${o})">
          <i class="fas fa-trash-can"></i>
        </button>
      </div>
    `).join(""),window.impUpdateContainersOccupancy()}},window.impAddContainerRow=function(){ot.push({type:"40HC",qty:1}),window.impRenderContainers()},window.impRemoveContainerRow=function(a){ot.splice(a,1),window.impRenderContainers()},window.impUpdateContainerRow=function(a,e,o){ot[a]&&(e==="type"?ot[a].type=String(o||"40HC"):ot[a].qty=Math.max(0,Number(o)||0),window.impUpdateContainersOccupancy())},window.impRenderContainers(),window.impHandleFileSelect=function(a,e){if(!e||!e.length)return;const o=e[0];if(ie[a]=o,a==="bl_document"){const p=document.getElementById("lbl-bl-document"),c=document.getElementById("file-bl-status");p&&(p.textContent="Archivo seleccionado"),c&&(c.textContent=`📄 ${o.name} (${Math.round(o.size/1024)} KB)`)}else if(a.startsWith("manifest_file_")){const p=a.split("_").pop(),c=document.getElementById(`lbl-manifest-${p}`);c&&(c.textContent=`✓ ${o.name.slice(0,12)}...`)}},window.impUpdateTransitAccountInfo=async function(){var p,c;const a=document.getElementById("imp-number"),e=document.getElementById("imp-puc-transit-status");if(!a||!e)return;const o=a.value.trim();if(!o){e.innerHTML='<span class="text-gray-400">Ingresa un número de importación para verificar la cuenta PUC</span>';return}try{const d=((c=(p=(await window.API.getImportConfig()).accounting)==null?void 0:p.accounts)==null?void 0:c.transito_account_code)||"146505",l=window.API.getImportTransitAccountCode(d,o),f=window.pb.escapeFilterValue(l),R=await window.pb.list("accounts",{filter:`code="${f}"`,perPage:1});R.items&&R.items.length?e.innerHTML=`<span class="text-green-700 font-bold"><i class="fas fa-circle-check mr-1"></i>Cuenta PUC Tránsito: <span class="font-mono">${l}</span> — ${R.items[0].name||"Mercancías en Tránsito"} (Existe ✓)</span>`:e.innerHTML=`<span class="text-amber-700 font-bold"><i class="fas fa-triangle-exclamation mr-1"></i>Cuenta PUC Tránsito: <span class="font-mono">${l}</span> (⚠️ No creada en el PUC. Debes crearla en Cuentas)</span>`}catch{e.innerHTML=""}},window.impAutoSuggestNumber=async function(){try{const a=document.getElementById("imp-number");if(a){const e=await window.API.nextImportConsecutive();a.value=e,window.impUpdateTransitAccountInfo()}}catch(a){window.showToast("Error generando consecutivo: "+a.message,"error")}},window.impDownloadExcelTemplate=function(){if(typeof window.XLSX>"u"){window.showToast("La librería de Excel (XLSX) no está cargada.","error");return}const a=[{Codigo:"PROD-001",Producto:"Televisor Smart LED 55",Cantidad:160,Precio_FOB:350,Arancel_Pct:10,IVA_Pct:19,Nro_Manifiesto:"2026-MAN-001",Factura_Comercial:"INV-US-8921",Lote:"LOT-2026A",Fecha_Fabricacion:"2026-01-15",Fecha_Vencimiento:"2028-01-15",Pallets_Cant:10,Cajas_Por_Pallet:16,Unidades_Por_Caja:1},{Codigo:"PROD-002",Producto:"Monitor Gamer 27 144Hz",Cantidad:48,Precio_FOB:185.5,Arancel_Pct:5,IVA_Pct:19,Nro_Manifiesto:"2026-MAN-002",Factura_Comercial:"INV-HK-5510",Lote:"LOT-2026B",Fecha_Fabricacion:"2026-02-01",Fecha_Vencimiento:"2028-02-01",Pallets_Cant:2,Cajas_Por_Pallet:24,Unidades_Por_Caja:1}],e=window.XLSX.utils.json_to_sheet(a),o=window.XLSX.utils.book_new();window.XLSX.utils.book_append_sheet(o,e,"Productos Importacion"),window.XLSX.writeFile(o,"Plantilla_Importacion_Productos.xlsx"),window.showToast("Plantilla Excel descargada con soporte de lotes y pallets.","success")},window.impHandleExcelImport=function(a){if(!a||!a.length)return;if(typeof window.XLSX>"u"){window.showToast("La librería de Excel (XLSX) no está cargada.","error");return}const e=a[0],o=new FileReader;o.onload=function(p){try{const c=new Uint8Array(p.target.result),s=window.XLSX.read(c,{type:"array"}),d=s.SheetNames[0],l=s.Sheets[d],f=window.XLSX.utils.sheet_to_json(l,{defval:""});if(!f.length)throw new Error("El archivo Excel no contiene filas de datos.");let R=0,E=0;const u=[];f.forEach(x=>{const b=et=>{const H=Object.keys(x);for(const q of H){const V=q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();for(const lt of et)if(V===lt||V.includes(lt))return x[q]}return""},T=String(b(["codigo","code","ref","referencia","ean"])).trim(),I=String(b(["producto","nombre","item","descripcion"])).trim(),k=parseFloat(String(b(["cantidad","cant","qty","unidades"])).replace(/,/g,"."))||0,rt=parseFloat(String(b(["precio_fob","precio fob","precio","fob","costo","price"])).replace(/,/g,"."))||0,w=parseFloat(String(b(["arancel_pct","arancel %","arancel","arancel_rate"])).replace(/,/g,"."))||0,Q=parseFloat(String(b(["iva_pct","iva %","iva","iva_rate"])).replace(/,/g,"."))||19,_=String(b(["nro_manifiesto","manifiesto","manifest"])).trim(),M=String(b(["lote","lot","batch","nro_lote"])).trim(),tt=String(b(["fecha_fabricacion","fabricacion","mfg","mfg_date"])).trim(),U=String(b(["fecha_vencimiento","vencimiento","exp","expiry_date"])).trim(),X=String(b(["factura_comercial","factura","invoice","invoice_num"])).trim(),Y=parseFloat(String(b(["pallets_cant","pallets","estibas","cant_pallets"])).replace(/,/g,"."))||0,L=parseFloat(String(b(["cajas_por_pallet","cajas_pallet","cajas_estiba"])).replace(/,/g,"."))||0,A=parseFloat(String(b(["unidades_por_caja","unidades_caja","units_box"])).replace(/,/g,"."))||1;let j=k;Y>0&&L>0&&(j=Y*L*A);let K=null;if(T){const et=T.toLowerCase();K=C.find(H=>H.code&&H.code.toLowerCase()===et||H.ean_code&&H.ean_code.toLowerCase()===et)}if(!K&&I){const et=I.toLowerCase();K=C.find(H=>H.name&&H.name.toLowerCase()===et)}if(K){let et="";if(X&&v.length){const V=v.find(lt=>{var vt;return((vt=lt.invoice_number)==null?void 0:vt.toLowerCase())===X.toLowerCase()});V&&(et=V.id)}const H={product_id:K.id,qty:j>0?j:1,fob_price:rt>=0?rt:0,arancel_rate:w>=0?w:K.arancel_rate_default??K.arancel_rate??10,iva_rate:Q>=0?Q:K.iva_rate??19,manifest_number:_,lot_number:M||null,manufacturing_date:tt||null,expiry_date:U||null,import_invoice_id:et||null};window.addImpLine(K,H);const q=mt;if(M&&(B[q]=[{lot_number:M,qty:j>0?j:1,manufacturing_date:tt||"",expiry_date:U||"",notes:""}],typeof window.impUpdateLineLotStatus=="function"&&window.impUpdateLineLotStatus(q)),Y>0&&L>0){S[q]=[{pallet_qty:Y,boxes_per_pallet:L,units_per_box:A,pallet_type:"ESTANDAR_120x100",height_cm:150,gross_weight_kg:200,lot_number:M||null}];const V=document.getElementById(`lbl-pallet-${q}`);V&&(V.textContent=`${Y} plts (${Y*L} cjs)`)}R++}else(T||I)&&(E++,u.push(T||I))});const i=document.getElementById("file-import-excel");i&&(i.value=""),R>0&&window.showToast(`Se cargaron ${R} productos correctamente desde el archivo Excel.`,"success"),E>0&&setTimeout(()=>{window.showToast(`⚠️ ${E} ítems no se encontraron en el catálogo de productos: ${u.slice(0,3).join(", ")}${u.length>3?"...":""}`,"warning")},1e3)}catch(c){window.showToast("Error leyendo archivo Excel: "+c.message,"error")}},o.readAsArrayBuffer(e)},window.impUpdateCurrencyLabel=function(){var d;const a=((d=document.getElementById("imp-currency"))==null?void 0:d.value)||"USD",e=document.getElementById("lbl-th-fob-price"),o=document.getElementById("lbl-fob-currency"),p=document.getElementById("lbl-freight-currency"),c=document.getElementById("lbl-insurance-currency"),s=document.getElementById("lbl-th-fob-total");e&&(e.textContent=`P. FOB (${a})`),s&&(s.textContent=`Total FOB (${a})`),o&&(o.textContent=`(${a})`),p&&(p.textContent=`(${a})`),c&&(c.textContent=`(${a})`),window.impRecalcTotals()},window.impUpdateLineLotStatus=function(a){var R;const e=document.getElementById(`imp-row-${a}`);if(!e)return;const o=document.getElementById(`impl-qty-${a}`),p=parseFloat((o==null?void 0:o.value)||"0"),c=oe(e.getAttribute("data-prod-unit")||"UND"),s=document.getElementById(`btn-toggle-lot-${a}`),d=document.getElementById(`lbl-lot-btn-${a}`),l=document.getElementById(`impl-lot-${a}`);if(!s||!d)return;const f=B[a];if(f&&f.length>0){const E=Math.round(f.reduce((i,x)=>i+(Number(x.qty)||0),0)*1e3)/1e3,u=f.length===1;l&&(l.value=u?f[0].lot_number||"":f.map(i=>i.lot_number).filter(Boolean).join(", ")),Math.abs(E-p)<.001?u?(d.textContent=`Lote: ${f[0].lot_number||"S/L"} (${E} ${c}) ✓`,s.className="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md bg-indigo-50 text-indigo-800 border-indigo-300 font-bold",s.title=`Lote asignado: ${f[0].lot_number} (${E} ${c})`):(d.textContent=`${f.length} Lotes (${E} ${c}) ✓`,s.className="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md bg-purple-50 text-purple-800 border-purple-300 font-bold",s.title=`${f.length} lotes asignados y cuadrados con las ${p} ${c}`):(d.textContent=`${f.length} Lotes (${E}/${p} ${c}) ⚠️`,s.className="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md bg-amber-50 text-amber-900 border-amber-300 font-bold animate-pulse",s.title=`Descuadre en lotes: ${E} ${c} en lotes vs ${p} ${c} en el ítem`)}else{const E=(R=l==null?void 0:l.value)==null?void 0:R.trim();E?(d.textContent=`Lote: ${E}`,s.className="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md bg-indigo-50 text-indigo-700 border-indigo-300 font-bold",s.title=`Lote: ${E}`):(d.textContent="+ Lotes",s.className="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md text-gray-600 hover:text-indigo-700",s.title=`Configurar lotes de fabricación y fechas para las ${p} ${c}`)}},window.impToggleLotFields=function(a){typeof window.impOpenLotModal=="function"&&window.impOpenLotModal(a)},window.impUpdateLotLabel=function(a){window.impUpdateLineLotStatus(a)},window.impTogglePesosFields=function(a){Aa(a,"pesos")},window.impToggleManifFields=function(a){Aa(a,"aduana")},window.impUpdateLinePesosStatus=function(a){const e=document.getElementById(`impl-peso-neto-${a}`),o=document.getElementById(`impl-peso-bruto-${a}`),p=document.getElementById(`btn-toggle-pesos-${a}`),c=document.getElementById(`lbl-pesos-btn-${a}`);if(e&&o&&p&&c){const s=parseFloat(e.value||"0"),d=parseFloat(o.value||"0");s>0||d>0?(c.textContent=`P: ${d>0?d:s} Kg`,p.classList.add("bg-emerald-50","text-emerald-700","border-emerald-300","font-bold"),p.classList.remove("text-gray-600")):(c.textContent="Pesos/Medidas",p.classList.remove("bg-emerald-50","text-emerald-700","border-emerald-300","font-bold"),p.classList.add("text-gray-600"))}},window.impUpdateLinePalletStatus=function(a){const e=document.getElementById(`imp-row-${a}`);if(!e)return;const o=document.getElementById(`impl-qty-${a}`),p=parseFloat((o==null?void 0:o.value)||"0"),c=oe(e.getAttribute("data-prod-unit")||"UND"),s=document.getElementById(`btn-pallet-${a}`),d=document.getElementById(`lbl-pallet-${a}`);if(!s||!d)return;const l=S[a];if(l&&l.length){const f=Math.round(l.reduce((E,u)=>E+(Number(u.pallet_qty)||0),0)*1e3)/1e3,R=Math.round(l.reduce((E,u)=>E+(Number(u.pallet_qty)||0)*(Number(u.boxes_per_pallet)||0)*(Number(u.units_per_box)||1),0)*1e3)/1e3;Math.abs(R-p)<.001?(d.textContent=`${f} plts (${R} ${c}) ✓`,s.className="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md bg-emerald-50 text-emerald-800 border-emerald-300 font-bold",s.title=`Estibas cuadradas: ${f} pallets con ${R} ${c}`):(d.textContent=`${f} plts (${R}/${p} ${c}) ⚠️`,s.className="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md bg-amber-50 text-amber-800 border-amber-300 font-bold",s.title=`Descuadre en estibas: ${R} ${c} estibadas vs ${p} ${c} en ítem`)}else d.textContent=`Estibas (${c})`,s.className="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md text-gray-600 hover:text-blue-700",s.title=`Configurar estibas para las ${p} ${c}`},window.addImpLine=function(a=null,e=null){var L,A,j,K;mt++;const o=mt,p=document.getElementById("imp-lines-body");if(!p)return;const c=(a==null?void 0:a.id)||(e==null?void 0:e.product_id)||"",s=a||C.find(et=>et.id===c)||((L=e==null?void 0:e.expand)==null?void 0:L.product_id),d=(s==null?void 0:s.code)||(a==null?void 0:a.code)||(e==null?void 0:e._code)||"",l=(s==null?void 0:s.name)||(a==null?void 0:a.name)||(e==null?void 0:e._name)||"(producto)",f=(s==null?void 0:s.unit)||(e==null?void 0:e.unit)||"UND",R=Number(s==null?void 0:s.cajas_en_pallet)||0,E=Number(s==null?void 0:s.und_empaque)||1,u=(e==null?void 0:e.qty)??1;let i=0;if(e)i=e.fob_price??0;else if(s){const et=s.cost_price||0,H=((A=document.getElementById("imp-currency"))==null?void 0:A.value)||"USD",q=parseFloat(((j=document.getElementById("imp-exchange-rate"))==null?void 0:j.value)||"4000");H!=="COP"&&et>0?i=parseFloat((et/q).toFixed(2)):i=et}const x=(e==null?void 0:e.arancel_rate)??(s==null?void 0:s.arancel_rate_default)??(s==null?void 0:s.arancel_rate)??10,b=(e==null?void 0:e.iva_rate)??(s==null?void 0:s.iva_rate)??19,T=(e==null?void 0:e.manifest_number)||"",I=(e==null?void 0:e.manifest_file)||"",k=(e==null?void 0:e.id)||"",rt=(s==null?void 0:s.peso_neto)??0,w=(s==null?void 0:s.peso_bruto)??0,Q=(Number(e==null?void 0:e.largo_cm)>0?Number(e.largo_cm):Number(s==null?void 0:s.largo_cm))||0,_=(Number(e==null?void 0:e.ancho_cm)>0?Number(e.ancho_cm):Number(s==null?void 0:s.ancho_cm))||0,M=(Number(e==null?void 0:e.alto_cm)>0?Number(e.alto_cm):Number(s==null?void 0:s.alto_cm))||0,tt=((K=document.getElementById("imp-is-consolidated"))==null?void 0:K.checked)??z,U=k&&S[k]||c&&S[c]||[];U.length&&!S[o]&&(S[o]=JSON.parse(JSON.stringify(U)));const X=k&&B[k]||c&&B[c]||[];X.length&&!B[o]?B[o]=JSON.parse(JSON.stringify(X)):!B[o]&&(e!=null&&e.lot_number)&&(B[o]=[{lot_number:e.lot_number,qty:Number(e.qty||u||1),manufacturing_date:e.manufacturing_date?e.manufacturing_date.split(" ")[0]:"",expiry_date:e.expiry_date?e.expiry_date.split(" ")[0]:"",notes:""}]);const Y=document.createElement("tr");Y.id=`imp-row-${o}`,Y.setAttribute("data-lineid",k),Y.setAttribute("data-prod-unit",f),Y.setAttribute("data-prod-cajas-pallet",String(R)),Y.setAttribute("data-prod-und-empaque",String(E)),Y.setAttribute("data-base-peso-neto",String(rt)),Y.setAttribute("data-base-peso-bruto",String(w)),Y.setAttribute("data-base-largo-cm",String(Q)),Y.setAttribute("data-base-ancho-cm",String(_)),Y.setAttribute("data-base-alto-cm",String(M)),Y.setAttribute("data-manifest-file",I),Y.innerHTML=`
      <td>
        <div class="flex flex-col">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2 py-0.5 rounded-md bg-indigo-950 text-white font-mono text-[11px] font-bold tracking-wide flex-shrink-0 shadow-2xs">${window.esc(d||"S/C")}</span>
            <span class="imp-line-prod-name text-xs font-bold text-gray-900 leading-tight block" title="${window.esc(l)}">${window.esc(l)}</span>
            ${s!=null&&s.visto_bueno_required?`
              <span class="badge badge-red text-[9px] py-0.5 px-1.5 ml-1 animate-pulse" style="font-size:9px" title="Requiere Visto Bueno ante ${s.visto_bueno_entidad} - Registro: ${s.registro_sanitario||"Sin Registro"}">⚠️ V.B. ${s.visto_bueno_entidad}</span>
            `:""}
          </div>

          <!-- Metadatos técnicos (Posición arancelaria, certificado, país) -->
          <div class="text-[10px] text-gray-500 mt-0.5 flex flex-wrap gap-x-2">
            ${e!=null&&e.posicion_arancelaria||s!=null&&s.posicion_arancelaria?`<span>Pos: <span class="font-mono text-slate-700 font-bold">${window.esc((e==null?void 0:e.posicion_arancelaria)||(s==null?void 0:s.posicion_arancelaria))}</span></span>`:""}
            ${e!=null&&e.pais_origen?`<span>Origen: ${window.esc(e.pais_origen)}</span>`:""}
          </div>

          <!-- Barra de controles compactos para Lotes, Pesos y Estibas -->
          <div class="flex items-center gap-1.5 mt-1.5 flex-wrap">
            <button type="button" class="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md ${e!=null&&e.lot_number||B[o]&&B[o].length?"bg-indigo-50 text-indigo-700 border-indigo-300 font-bold":"text-gray-600 hover:text-indigo-700"}" id="btn-toggle-lot-${o}" onclick="window.impOpenLotModal(${o})" title="Gestionar desglose por lotes de fabricación y fechas de vencimiento">
              <i class="fas fa-barcode mr-1 text-indigo-500"></i><span id="lbl-lot-btn-${o}">${e!=null&&e.lot_number?`Lote: ${window.esc(e.lot_number)}`:"+ Lotes"}</span>
            </button>

            <button type="button" class="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md text-gray-600 hover:text-blue-700" id="btn-toggle-pesos-${o}" onclick="window.impTogglePesosFields(${o})" title="Modificar pesos (neto/bruto) y dimensiones de la mercancía">
              <i class="fas fa-weight-hanging mr-1 text-emerald-600"></i><span id="lbl-pesos-btn-${o}">Pesos/Medidas</span>
            </button>

            <button type="button" class="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md text-gray-600 hover:text-blue-700" id="btn-pallet-${o}" onclick="window.impOpenPalletModal(${o})" title="Configurar desglose por pallets/estibas para las ${u} ${oe(f)}">
              <i class="fas fa-boxes-stacked text-blue-600 mr-1"></i><span id="lbl-pallet-${o}">Estibas (${window.esc(oe(f))})</span>
            </button>
            <button type="button" class="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md ${T||I?"bg-amber-50 text-amber-800 border-amber-300 font-bold":"text-gray-600 hover:text-amber-700"}" id="btn-toggle-manif-${o}" onclick="window.impToggleManifFields(${o})" title="Adjuntar manifiesto aduanero o soporte PDF de esta línea">
              <i class="fas fa-file-invoice mr-1 text-amber-600"></i><span id="lbl-manif-btn-${o}">${T?`Manif: ${window.esc(T)}`:"+ Manif/PDF"}</span>
            </button>
          </div>

          <!-- Inputs ocultos para sincronización y persistencia de lote -->
          <input type="hidden" id="impl-lot-${o}" value="${window.esc((e==null?void 0:e.lot_number)||"")}">
          <input type="hidden" id="impl-mfg-${o}" value="${e!=null&&e.manufacturing_date?e.manufacturing_date.split(" ")[0]:""}">
          <input type="hidden" id="impl-exp-${o}" value="${e!=null&&e.expiry_date?e.expiry_date.split(" ")[0]:""}">

          <!-- Micro-formulario expandible de pesos y dimensiones -->
          <div id="wrap-pesos-fields-${o}" class="hidden mt-1.5 p-2 bg-emerald-50/70 border border-emerald-200 rounded-lg space-y-1.5">
            <div class="grid grid-cols-2 gap-2 text-[10px]">
              <div>
                <span class="text-[9px] text-emerald-900 font-bold uppercase block">Peso Neto Tot (Kg):</span>
                <input type="number" step="0.01" min="0" id="impl-peso-neto-${o}" class="form-input text-[10px] font-mono py-0.5 px-1.5 h-6 bg-white text-right font-semibold" ${(e==null?void 0:e.peso_neto_total)!=null&&Number(e.peso_neto_total)>0?'data-overridden="true"':""} value="${(e==null?void 0:e.peso_neto_total)??(s!=null&&s.peso_neto?(s.peso_neto*u).toFixed(2):"0.00")}" oninput="this.dataset.overridden='true'; window.impUpdateLinePesosStatus(${o}); window.impRecalcTotals();">
              </div>
              <div>
                <span class="text-[9px] text-emerald-900 font-bold uppercase block">Peso Bruto Tot (Kg):</span>
                <input type="number" step="0.01" min="0" id="impl-peso-bruto-${o}" class="form-input text-[10px] font-mono py-0.5 px-1.5 h-6 bg-white text-right font-semibold" ${(e==null?void 0:e.peso_bruto_total)!=null&&Number(e.peso_bruto_total)>0?'data-overridden="true"':""} value="${(e==null?void 0:e.peso_bruto_total)??(s!=null&&s.peso_bruto?(s.peso_bruto*u).toFixed(2):"0.00")}" oninput="this.dataset.overridden='true'; window.impUpdateLinePesosStatus(${o}); window.impRecalcTotals();">
              </div>
            </div>
            <div class="grid grid-cols-4 gap-1 text-[9px]">
              <div>
                <span class="text-[8px] text-gray-600 uppercase block">Largo(cm)</span>
                <input type="number" step="0.1" min="0" id="impl-largo-cm-${o}" class="form-input text-[9px] font-mono p-0.5 h-5 bg-white text-right" value="${Q}" oninput="this.dataset.overridden='true'; window.impRecalcTotals();">
              </div>
              <div>
                <span class="text-[8px] text-gray-600 uppercase block">Ancho(cm)</span>
                <input type="number" step="0.1" min="0" id="impl-ancho-cm-${o}" class="form-input text-[9px] font-mono p-0.5 h-5 bg-white text-right" value="${_}" oninput="this.dataset.overridden='true'; window.impRecalcTotals();">
              </div>
              <div>
                <span class="text-[8px] text-gray-600 uppercase block">Alto(cm)</span>
                <input type="number" step="0.1" min="0" id="impl-alto-cm-${o}" class="form-input text-[9px] font-mono p-0.5 h-5 bg-white text-right" value="${M}" oninput="this.dataset.overridden='true'; window.impRecalcTotals();">
              </div>
              <div>
                <span class="text-[8px] text-gray-600 uppercase block">CBM Tot</span>
                <input type="number" step="0.0001" min="0" id="impl-cbm-${o}" class="form-input text-[9px] font-mono p-0.5 h-5 bg-white text-right" ${(e==null?void 0:e.cubic_meters_total)!=null&&Number(e.cubic_meters_total)>0?'data-overridden="true"':""} value="${(e==null?void 0:e.cubic_meters_total)!=null&&Number(e.cubic_meters_total)>0?Number(e.cubic_meters_total).toFixed(4):"0.0000"}" oninput="this.dataset.overridden='true'; window.impRecalcTotals();">
              </div>
            </div>
          </div>

          <!-- Micro-formulario expandible de Manifiesto / Soporte PDF -->
          <div id="wrap-manif-fields-${o}" class="hidden mt-1.5 p-2 bg-amber-50/70 border border-amber-200 rounded-lg space-y-1.5">
            <div class="grid grid-cols-2 gap-2 text-[10px]">
              <div>
                <span class="text-[9px] text-amber-900 font-bold uppercase block">Nro. Manifiesto / Declaración:</span>
                <input type="text" id="impl-manifest-num-${o}" class="form-input text-[10px] font-mono py-0.5 px-1.5 h-6 bg-white" placeholder="Ej: 260500..." value="${window.esc(T)}">
              </div>
              <div>
                <span class="text-[9px] text-amber-900 font-bold uppercase block">Archivo PDF / Soporte:</span>
                <div class="flex items-center gap-1">
                  <input type="file" id="file-manifest-${o}" accept="application/pdf,image/*" style="display:none" onchange="window.impHandleFileSelect('manifest_file_${o-1}', this.files)">
                  <button type="button" class="btn btn-outline btn-xs flex-1 h-6 text-[10px]" onclick="document.getElementById('file-manifest-${o}').click()">
                    <i class="fas fa-upload mr-1"></i><span id="lbl-manifest-${o-1}">${I?"Reemplazar":"Adjuntar PDF"}</span>
                  </button>
                  ${I?`
                    <a href="${window.PB_URL}/api/files/import_lines/${k}/${I}${window.pb.authToken?"?token="+window.pb.authToken:""}" target="_blank" class="btn btn-outline btn-xs p-1 text-blue-600 h-6" title="Ver manifiesto">
                      <i class="fas fa-file-pdf"></i>
                    </a>
                  `:""}
                </div>
              </div>
            </div>
          </div>

          <input type="hidden" id="impl-prod-id-${o}" value="${window.esc(c)}">

          <!-- Campos técnicos ocultos (prorrateo/cumplimiento) -->
          <input type="hidden" id="impl-pais-origen-${o}" value="${window.esc((e==null?void 0:e.pais_origen)||(s==null?void 0:s.pais_origen)||"")}">
          <input type="hidden" id="impl-cert-origen-${o}" value="${window.esc((e==null?void 0:e.certificado_origen_num)||"")}">
        </div>
      </td>

      <!-- Columna Proveedor / Factura Consolidada -->
      <td class="col-consolidated-td ${tt?"":"hidden"}">
        <select id="impl-invoice-${o}" class="form-input text-xs py-1" onchange="window.impOnLineInvoiceChange(${o})">
          <option value="">— Seleccionar Factura —</option>
          ${v.map(et=>{var H,q,V,lt;return`
            <option value="${et.id}" ${et.id===((e==null?void 0:e.import_invoice_id)||"")?"selected":""}>
              ${window.esc(et.invoice_number)} (${window.esc(((q=(H=et.expand)==null?void 0:H.supplier_id)==null?void 0:q.name)||((lt=(V=et.expand)==null?void 0:V.third_party_id)==null?void 0:lt.name)||"Prov.")})
            </option>
          `}).join("")}
        </select>
        <input type="hidden" id="impl-supplier-${o}" value="${(e==null?void 0:e.supplier_id)||""}">
      </td>

      <!-- Cantidad Total con Unidad de Medida Humanizada -->
      <td>
        <div class="flex flex-col gap-1">
          <input type="number" id="impl-qty-${o}" class="form-input text-right w-full font-bold font-mono" style="font-size:13px;height:32px;padding:0 8px" min="0.001" step="0.001" value="${u}" oninput="window.impRecalcTotals(); window.impUpdateLinePalletStatus(${o}); window.impUpdateLineLotStatus(${o});">
          <div class="text-right">
            <span class="badge badge-blue text-[10px] py-0.5 px-1.5 font-bold inline-block" title="Código DIAN: ${window.esc(f)}">
              ${window.esc(oe(f))}
            </span>
          </div>
        </div>
      </td>

      <!-- P. FOB (USD) -->
      <td>
        <input type="number" id="impl-price-${o}" class="form-input text-right w-full font-semibold font-mono" style="font-size:13px;height:34px;padding:0 8px" min="0" step="0.01" value="${i||""}" oninput="window.impRecalcTotals()">
      </td>

      <!-- Total FOB (USD) [NUEVO CAMPO SOLICITADO] -->
      <td class="text-right font-bold text-slate-800 font-mono" style="font-size:13px;vertical-align:middle" id="impl-total-fob-${o}">
        $ 0.00
      </td>

      <!-- Partida arancelaria [NUEVO CAMPO SOLICITADO] -->
      <td>
        <input type="text" id="impl-pos-arancel-${o}" class="form-input w-full font-mono text-xs font-semibold text-slate-700 uppercase" style="height:34px" placeholder="Ej: 6907.21.00" value="${window.esc((e==null?void 0:e.posicion_arancelaria)||(s==null?void 0:s.posicion_arancelaria)||"")}" oninput="window.impRecalcTotals()">
      </td>

      <!-- Arancel % -->
      <td>
        <input type="number" id="impl-arancel-${o}" class="form-input text-right w-full font-semibold font-mono" style="font-size:13px;height:34px;padding:0 8px" min="0" max="100" step="0.1" value="${x}" oninput="window.impRecalcTotals()">
        <input type="hidden" id="impl-iva-${o}" value="${b}">
      </td>

      <!-- P. FOB + Costo IMP (COP) [SOLICITADO POR EL USUARIO] -->
      <td class="text-right font-semibold text-slate-700 font-mono" style="font-size:13px;vertical-align:middle" id="impl-unit-cop-${o}">
        $ 0
      </td>

      <!-- Total (COP) -->
      <td class="text-right font-bold text-blue-700 font-mono" style="font-size:13px;vertical-align:middle" id="impl-total-cop-${o}">
        $ 0
      </td>

      <!-- Acción -->
      <td class="text-center" style="vertical-align:middle">
        <button type="button" class="btn btn-danger btn-sm" onclick="document.getElementById('imp-row-${o}').remove(); window.impRecalcTotals();" title="Quitar línea"><i class="fas fa-trash-can"></i></button>
      </td>
    `,p.appendChild(Y),window.impUpdateLinePalletStatus(o),window.impUpdateLinePesosStatus(o),window.impUpdateLineLotStatus(o),window.impRecalcTotals()},window.impRecalcTotals=function(){var Ge,He,We,Qe;const a=parseFloat(((Ge=document.getElementById("imp-exchange-rate"))==null?void 0:Ge.value)||"1"),e=((He=document.getElementById("imp-currency"))==null?void 0:He.value)||"USD",o=((We=document.getElementById("imp-proration-method"))==null?void 0:We.value)||"FOB_VALUE",p=(Qe=document.getElementById("imp-is-consolidated"))==null?void 0:Qe.checked,c=W=>(P||[]).filter(Ct=>Ct.import_concept===W&&Ct.import_concept!=="capitalization"&&Ct.import_concept!=="payment").reduce((Ct,Pt)=>Ct+(Number(Pt.debit||0)-Number(Pt.credit||0)),0),s=h.freight||[],d=h.insurance||[],l=h.customs||[],f=h.local_carrier||[],R=h.local_other||[],E=h.bank_fees||[],u=c("freight"),i=c("insurance"),x=c("customs"),b=c("local_carrier"),T=c("local_other"),I=c("bank_fees"),k=n||u>0?a>0?u/a:0:s.reduce((W,J)=>W+(J.amount||0),0),rt=n||i>0?a>0?i/a:0:d.reduce((W,J)=>W+(J.amount||0),0);n||x>0||l.reduce((W,J)=>W+(J.amount||0),0),n||b>0||f.reduce((W,J)=>W+(J.amount||0),0),n||T>0||R.reduce((W,J)=>W+(J.amount||0),0),n||I>0||E.reduce((W,J)=>W+(J.amount||0),0);const w=n||u>0?u:s.reduce((W,J)=>W+(J.amount||0)*(J.trm||1),0),Q=n||i>0?i:d.reduce((W,J)=>W+(J.amount||0)*(J.trm||1),0),_=w+Q,M=n||x>0?x:l.reduce((W,J)=>W+(J.amount||0)*(J.trm||1),0),tt=n||b>0?b:f.reduce((W,J)=>W+(J.amount||0)*(J.trm||1),0),U=n||T>0?T:R.reduce((W,J)=>W+(J.amount||0)*(J.trm||1),0),X=n||I>0?I:E.reduce((W,J)=>W+(J.amount||0)*(J.trm||1),0),Y=M+tt+U+X,L=_+Y;let A=0,j=0,K=0,et=0;p&&v.forEach(W=>{W._computed_fob=0});const H=document.querySelectorAll("#imp-lines-body tr");H.forEach(W=>{var Wt,ae,se,Mt,pe;const J=W.id.split("-").pop(),Ct=parseFloat(((Wt=document.getElementById(`impl-qty-${J}`))==null?void 0:Wt.value)||"0"),Pt=parseFloat(((ae=document.getElementById(`impl-price-${J}`))==null?void 0:ae.value)||"0"),St=parseFloat(((se=document.getElementById(`impl-largo-cm-${J}`))==null?void 0:se.value)||"0"),Et=parseFloat(((Mt=document.getElementById(`impl-ancho-cm-${J}`))==null?void 0:Mt.value)||"0"),Ft=parseFloat(((pe=document.getElementById(`impl-alto-cm-${J}`))==null?void 0:pe.value)||"0"),Nt=parseFloat(W.getAttribute("data-base-peso-neto")||"0"),Xt=parseFloat(W.getAttribute("data-base-peso-bruto")||"0"),dt=document.getElementById(`impl-peso-neto-${J}`),ht=document.getElementById(`impl-peso-bruto-${J}`);dt&&Nt>0&&dt.dataset.overridden!=="true"&&(dt.value=(Nt*Ct).toFixed(2)),ht&&Xt>0&&ht.dataset.overridden!=="true"&&(ht.value=(Xt*Ct).toFixed(2));const jt=parseFloat((ht==null?void 0:ht.value)||"0"),Ot=St>0&&Et>0&&Ft>0&&Ct>0?St*Et*Ft*Ct/1e6:0,At=document.getElementById(`impl-cbm-${J}`);At&&Ot>0&&At.dataset.overridden!=="true"&&(At.value=Ot.toFixed(4));const Ht=parseFloat((At==null?void 0:At.value)||"0")||Ot;if(A+=Ct*Pt,j+=jt,K+=Ht,p){const te=document.getElementById(`impl-invoice-${J}`),ge=te==null?void 0:te.value;if(ge){const me=v.find(Te=>Te.id===ge);me&&(me._computed_fob=(me._computed_fob||0)+Ct*Pt)}}});const q=n?c("fob"):0,V=n&&q>0?q:A*a;let lt=0;const vt=[];H.forEach(W=>{var Xt,dt,ht,jt;const J=W.id.split("-").pop(),Ct=parseFloat(((Xt=document.getElementById(`impl-qty-${J}`))==null?void 0:Xt.value)||"0"),Pt=parseFloat(((dt=document.getElementById(`impl-price-${J}`))==null?void 0:dt.value)||"0"),St=parseFloat(((ht=document.getElementById(`impl-arancel-${J}`))==null?void 0:ht.value)||"0"),Et=document.getElementById(`impl-peso-bruto-${J}`),Ft=parseFloat((Et==null?void 0:Et.value)||"0"),Nt=parseFloat(((jt=document.getElementById(`impl-cbm-${J}`))==null?void 0:jt.value)||"0");vt.push({idx:J,tr:W,qty:Ct,price:Pt,arancelRate:St,pesoBrutoLine:Ft,lineCbm:Nt,rawFob:Ct*Pt,lineFOBCop:0})});const _t=n?(P||[]).find(W=>W.import_concept==="fob"):null,It=Number(_t==null?void 0:_t.import_trm)||a||1;vt.forEach(W=>{if(n&&V>0){const J=A>0?W.rawFob/A:1/(vt.length||1);W.lineFOBCop=V*J}else W.lineFOBCop=W.qty*W.price*a}),vt.forEach(W=>{let J=0;o==="GROSS_WEIGHT"&&j>0?J=W.pesoBrutoLine/j:o==="CUBIC_VOLUME"&&K>0?J=W.lineCbm/K:A>0&&(J=W.rawFob/A);const Ct=J*L,Pt=n?0:W.lineFOBCop*(W.arancelRate/100),St=W.lineFOBCop+Ct+Pt,Et=W.qty>0?St/W.qty:0;lt+=Pt;const Ft=document.getElementById(`impl-total-fob-${W.idx}`),Nt=document.getElementById(`impl-unit-cop-${W.idx}`),Xt=document.getElementById(`impl-total-cop-${W.idx}`);Ft&&(Ft.textContent=`$ ${window.fmtN(W.rawFob,2)}`),Nt&&(Nt.textContent=window.fmt(Et)),Xt&&(Xt.textContent=window.fmt(St))}),et=n&&q>0&&It>0?q/It:A;const wt=V+L+lt;xe=wt,typeof window.impUpdateContainersOccupancy=="function"&&window.impUpdateContainersOccupancy(K);const Tt=document.getElementById("imp-fob-total");Tt&&(Tt.value=et.toFixed(2));const kt=document.getElementById("kpi-fob-usd"),$t=document.getElementById("lbl-res-fob-cop"),Ut=document.getElementById("lbl-res-cif-cop"),ee=document.getElementById("lbl-res-arancel-cop"),Vt=document.getElementById("lbl-res-locales-cop"),Gt=document.getElementById("lbl-res-total-usd"),Jt=document.getElementById("lbl-res-total-cop"),Yt=document.getElementById("stage-customs-arancel");kt&&(kt.textContent=`$ ${window.fmtN(et)} ${e}`),$t&&($t.textContent=window.fmt(V)),Ut&&(Ut.textContent=window.fmt(_)),ee&&(ee.textContent=window.fmt(lt+M)),Vt&&(Vt.textContent=window.fmt(tt+U+X)),Gt&&(Gt.textContent=`Equiv. $ ${window.fmtN(wt/It)} USD`),Jt&&(Jt.textContent=window.fmt(wt));const Zt=(P||[]).filter(W=>W.import_concept==="fob"),Rt=n?Zt.reduce((W,J)=>W+(Number(J.debit||0)-Number(J.credit||0)),0):t!=null&&t.fob_total?t.fob_total*a:A*a,zt=Number(_t==null?void 0:_t.import_trm)||a||1,re=A*zt,le=re-Rt,he=zt>0?le/zt:0,sa=Rt>0?Math.abs(le)<=100:!0,ye=document.getElementById("imp-fob-reconciliation-widget");ye&&(Rt>0?sa?ye.innerHTML=`
            <div class="flex items-center justify-between flex-wrap gap-2 text-xs">
              <div class="flex items-center gap-2.5">
                <span class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs flex-shrink-0">
                  <i class="fas fa-check"></i>
                </span>
                <div>
                  <span class="font-bold text-emerald-950">Conciliación FOB Cuadrada con Sección 1 (FOB Mercancía)</span>
                  <div class="text-[11px] text-emerald-800 mt-0.5 font-mono">
                    Σ Total FOB: <strong>$ ${window.fmtN(A,2)} ${e}</strong> × TRM Proveedor: <strong>${window.fmtN(zt,2)}</strong> = <strong>${window.fmt(re)}</strong> · Contabilizado en Sección 1: <strong>${window.fmt(Rt)}</strong>
                  </div>
                </div>
              </div>
              <span class="badge badge-emerald text-xs font-bold py-1 px-3 shadow-xs">
                <i class="fas fa-circle-check mr-1.5"></i>100% Conciliado (Dif: ${window.fmt(le)})
              </span>
            </div>
          `:ye.innerHTML=`
            <div class="flex items-center justify-between flex-wrap gap-2 text-xs">
              <div class="flex items-center gap-2.5">
                <span class="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs flex-shrink-0 animate-pulse">
                  <i class="fas fa-triangle-exclamation"></i>
                </span>
                <div>
                  <span class="font-bold text-amber-950">Descuadre Detectado con Sección 1 (FOB Mercancía)</span>
                  <div class="text-[11px] text-amber-900 mt-0.5 font-mono">
                    Σ Total FOB: <strong>$ ${window.fmtN(A,2)} ${e}</strong> × TRM Proveedor: <strong>${window.fmtN(zt,2)}</strong> = <strong>${window.fmt(re)}</strong> vs. Contabilizado en Sección 1: <strong>${window.fmt(Rt)}</strong>
                  </div>
                </div>
              </div>
              <div class="text-right">
                <span class="badge badge-red text-xs font-bold py-1 px-3 shadow-xs">
                  <i class="fas fa-arrows-split-up-and-left mr-1.5"></i>Diferencia: ${window.fmt(le)} (≈ $ ${window.fmtN(he,2)} ${e})
                </span>
                <span class="text-[10px] text-slate-500 block mt-0.5">Ajusta cantidades o precios FOB de los productos para concordar con la factura del proveedor</span>
              </div>
            </div>
          `:ye.innerHTML=`
          <div class="flex items-center justify-between flex-wrap gap-2 text-xs text-slate-600">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs flex-shrink-0">
                <i class="fas fa-calculator"></i>
              </span>
              <div>
                <span class="font-bold text-slate-800">Liquidación FOB de Productos</span>
                <span class="text-[11px] text-slate-500 block font-mono">
                  Σ Total FOB: <strong>$ ${window.fmtN(A,2)} ${e}</strong> × TRM Proveedor: <strong>${window.fmtN(zt,2)}</strong> = <strong class="text-blue-700">${window.fmt(re)}</strong>
                </span>
              </div>
            </div>
            <span class="text-[11px] text-slate-500 italic">
              <i class="fas fa-circle-info mr-1 text-blue-500"></i>Sección 1 FOB Mercancía pendiente de registro o causación contable
            </span>
          </div>
        `),Yt&&(Yt.textContent=window.fmt(lt));const De=document.getElementById("summary-subtotal-freight"),Re=document.getElementById("summary-subtotal-insurance"),je=document.getElementById("summary-subtotal-customs"),qe=document.getElementById("summary-subtotal-local_carrier"),Ue=document.getElementById("summary-subtotal-local_other"),ze=document.getElementById("summary-subtotal-bank_fees");De&&(De.textContent=window.fmt(w)),Re&&(Re.textContent=window.fmt(Q)),je&&(je.textContent=window.fmt(lt+M)),qe&&(qe.textContent=window.fmt(tt)),Ue&&(Ue.textContent=window.fmt(U)),ze&&(ze.textContent=window.fmt(X));const Ie=document.getElementById("imp-summary-tbody");if(Ie){const W=dt=>{if(!dt||!dt.length)return'<span class="text-slate-400">Sin asignar</span>';const ht=dt.filter(Ot=>Ot.supplier_id);if(!ht.length)return'<span class="text-slate-400">Sin asignar</span>';if(dt.length===1){const Ot=D.find(Ht=>Ht.id===dt[0].supplier_id),At=Ot?Ot.name:"Tercero Seleccionado";return`<span class="font-semibold text-slate-800">${window.esc(At)}</span> ${dt[0].invoice_num?`<span class="text-[10px] text-slate-500 font-mono">(${dt[0].invoice_num})</span>`:""}`}return`<span class="font-semibold text-slate-800">${Array.from(new Set(ht.map(Ot=>Ot.supplier_id))).length} Proveedor(es)</span> · <span class="text-slate-500">${dt.length} Factura(s)</span>`},J=dt=>{if(!dt||!dt.length)return'<span class="badge badge-slate text-[11px]">⏳ Pendiente</span>';const ht=dt.filter(jt=>jt.tx_id).length;return ht===dt.length&&dt.length>0?'<span class="badge badge-emerald text-[11px]"><i class="fas fa-check-circle mr-1"></i>Causado</span>':ht>0?`<span class="badge badge-amber text-[11px]"><i class="fas fa-clock mr-1"></i>Parcial (${ht}/${dt.length})</span>`:'<span class="badge badge-slate text-[11px]">⏳ Pendiente</span>'},Pt=(p?v.length>0&&v.every(dt=>dt.tx_fob_id):!!(t!=null&&t.tx_fob_id))?'<span class="badge badge-emerald text-[11px]"><i class="fas fa-check-circle mr-1"></i>Causado</span>':p&&v.some(dt=>dt.tx_fob_id)?'<span class="badge badge-amber text-[11px]"><i class="fas fa-clock mr-1"></i>Parcial</span>':'<span class="badge badge-slate text-[11px]">⏳ Pendiente</span>',St=p?`<span class="font-semibold text-slate-800">${v.length} Factura(s) Consolidada(s)</span>`:(()=>{var Ot,At;const dt=(Ot=document.getElementById("imp-supplier-id"))==null?void 0:Ot.value,ht=D.find(Ht=>Ht.id===dt),jt=(At=document.getElementById("imp-supplier-invoice-num"))==null?void 0:At.value;return ht?`<span class="font-semibold text-slate-800">${window.esc(ht.name)}</span> ${jt?`<span class="text-[10px] text-slate-500 font-mono">(${jt})</span>`:""}`:'<span class="text-slate-400">Sin asignar</span>'})(),Et=dt=>(P||[]).filter(ht=>ht.import_concept===dt),Ft=dt=>{const ht=Et(dt);if(!ht.length)return'<span class="text-slate-400">Sin asientos</span>';const jt=Array.from(new Set(ht.map(At=>{var Ht,Wt,ae,se,Mt,pe;return((Wt=(Ht=At.expand)==null?void 0:Ht.third_party_id)==null?void 0:Wt.name)||((pe=(Mt=(se=(ae=At.expand)==null?void 0:ae.tx_id)==null?void 0:se.expand)==null?void 0:Mt.third_party_id)==null?void 0:pe.name)}).filter(Boolean))),Ot=Array.from(new Set(ht.map(At=>{var Ht,Wt;return At.import_invoice_ref||((Wt=(Ht=At.expand)==null?void 0:Ht.tx_id)==null?void 0:Wt.import_invoice_ref)}).filter(Boolean)));return jt.length===1?`<span class="font-semibold text-slate-800">${window.esc(jt[0])}</span> ${Ot.length?`<span class="text-[10px] text-slate-500 font-mono">(${Ot.join(", ")})</span>`:""}`:`<span class="font-semibold text-slate-800">${jt.length} Tercero(s)</span> · <span class="text-slate-500">${ht.length} Movimiento(s)</span>`},Nt=dt=>{const ht=Et(dt);return ht.length>0?`<span class="badge badge-emerald text-[11px]"><i class="fas fa-check-circle mr-1"></i>${ht.length} Asiento(s)</span>`:'<span class="badge badge-slate text-[11px]">⏳ Sin Asientos</span>'},Xt=[{rubro:"1. FOB Mercancía",tab:"fob",puc:"220505 - Proveedores del Exterior",terceros:n?Ft("fob"):St,divisa:n?`${window.fmtN(et)} ${e}`:`${window.fmtN(A)} ${e}`,cop:V,badge:n?Nt("fob"):Pt,btnLabel:n?`Gestionar (${Et("fob").length})`:"Gestionar FOB"},{rubro:"2. Flete Internacional",tab:"freight",puc:"233545 - Costos y Gastos Fletes",terceros:n?Ft("freight"):W(s),divisa:n?"—":`${window.fmtN(k)} USD`,cop:w,badge:n?Nt("freight"):J(s),btnLabel:n?`Gestionar (${Et("freight").length})`:`Gestionar (${s.length})`},{rubro:"3. Seguro Internacional",tab:"insurance",puc:"233555 - Seguros y Pólizas Int.",terceros:n?Ft("insurance"):W(d),divisa:n?"—":`${window.fmtN(rt)} USD`,cop:Q,badge:n?Nt("insurance"):J(d),btnLabel:n?`Gestionar (${Et("insurance").length})`:`Gestionar (${d.length})`},{rubro:"4. Aduana / DIAN (Arancel + SIA)",tab:"customs",puc:"233595 - Agenciamiento Aduanero",terceros:n?Ft("customs"):`Arancel Mercancías + ${W(l)}`,divisa:"—",cop:n?M:lt+M,badge:n?Nt("customs"):J(l),btnLabel:n?`Gestionar (${Et("customs").length})`:`Gestionar (${l.length})`},{rubro:"5. Transporte Local Terrestre",tab:"local_carrier",puc:"233545 - Acarreos y Fletes Locales",terceros:n?Ft("local_carrier"):W(f),divisa:"—",cop:tt,badge:n?Nt("local_carrier"):J(f),btnLabel:n?`Gestionar (${Et("local_carrier").length})`:`Gestionar (${f.length})`},{rubro:"6. Otros Gastos Portuarios",tab:"local_other",puc:"233595 - Gastos Portuarios y Bodega",terceros:n?Ft("local_other"):W(R),divisa:"—",cop:U,badge:n?Nt("local_other"):J(R),btnLabel:n?`Gestionar (${Et("local_other").length})`:`Gestionar (${R.length})`},{rubro:"7. Gastos Bancarios / Comisiones",tab:"bank_fees",puc:"530515 - Comisiones Bancarias",terceros:n?Ft("bank_fees"):W(E),divisa:"—",cop:X,badge:n?Nt("bank_fees"):J(E),btnLabel:n?`Gestionar (${Et("bank_fees").length})`:`Gestionar (${E.length})`}];Ie.innerHTML=Xt.map(dt=>{const ht=wt>0?(dt.cop/wt*100).toFixed(1):"0.0";return`
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="py-2.5 px-3 font-bold text-slate-800">${dt.rubro}</td>
            <td class="py-2.5 px-3 font-mono text-[11px] text-slate-500">${dt.puc}</td>
            <td class="py-2.5 px-3 text-xs">${dt.terceros}</td>
            <td class="py-2.5 px-3 text-right font-mono font-semibold text-slate-600">${dt.divisa}</td>
            <td class="py-2.5 px-3 text-right font-mono font-bold text-slate-900">${window.fmt(dt.cop)}</td>
            <td class="py-2.5 px-3 text-right font-mono text-xs font-semibold text-blue-700">${ht}%</td>
            <td class="py-2.5 px-3 text-center">${dt.badge}</td>
            <td class="py-2.5 px-3 text-center">
              <button type="button" class="btn btn-outline btn-xs text-blue-600 hover:bg-blue-50 py-1 px-2.5" onclick="window.switchImpStageTab('${dt.tab}')">
                ${dt.btnLabel} <i class="fas fa-arrow-right ml-1 text-[9px]"></i>
              </button>
            </td>
          </tr>
        `}).join("")+`
        <tr class="bg-slate-100/70 font-extrabold border-t-2 border-slate-300">
          <td class="py-3 px-3 text-slate-900" colspan="3">
            <div class="flex items-center gap-2">
              <i class="fas fa-calculator text-blue-600"></i>
              <span>TOTAL COSTO CAPITALIZABLE (INVENTARIO EN BODEGA)</span>
            </div>
          </td>
          <td class="py-3 px-3 text-right font-mono text-slate-600">Equiv. ${window.fmtN(wt/a)} USD</td>
          <td class="py-3 px-3 text-right font-mono text-blue-950 text-sm">${window.fmt(wt)}</td>
          <td class="py-3 px-3 text-right font-mono text-blue-700">100.0%</td>
          <td class="py-3 px-3 text-center" colspan="2">
            <span class="text-xs text-slate-500 font-semibold">${Xt.filter(dt=>dt.badge.includes("Causado")).length} de 7 causados</span>
          </td>
        </tr>
      `}typeof window.renderImportPaymentsView=="function"&&window.renderImportPaymentsView(r,wt),p&&v.forEach(W=>{const J=W._computed_fob??W.fob_amount??0,Ct=document.getElementById(`inv-fob-usd-${W.id}`),Pt=document.getElementById(`inv-fob-cop-${W.id}`),St=document.getElementById(`stage-inv-fob-usd-${W.id}`),Et=document.getElementById(`stage-inv-fob-cop-${W.id}`);Ct&&(Ct.textContent=window.fmtN(J)+" "+(W.currency||e)),Pt&&(Pt.textContent=window.fmt(J*(W.exchange_rate||a))),St&&(St.textContent=window.fmtN(J)+" "+(W.currency||e)),Et&&(Et.textContent=window.fmt(J*(W.exchange_rate||a)))});const Ve=document.getElementById("imp-vb-alerts-list"),Pe=document.getElementById("imp-vb-alerts-wrap");if(Ve&&Pe){const W=[];H.forEach(J=>{var Pt,St;const Ct=J.querySelector(".badge-red");if(Ct){const Et=((Pt=J.querySelector(".imp-line-prod-name"))==null?void 0:Pt.textContent)||((St=J.querySelector(".truncate"))==null?void 0:St.textContent)||"Producto",Ft=Ct.getAttribute("title")||"Requiere visto bueno";W.push(`<strong>${Et}</strong>: ${Ft}`)}}),W.length>0?(Ve.innerHTML=W.map(J=>`<li>${J}</li>`).join(""),Pe.classList.remove("hidden")):Pe.classList.add("hidden")}typeof window.impUpdateManifestCoverage=="function"&&window.impUpdateManifestCoverage()},window.impToggleConsolidatedMode=function(a){const e=document.getElementById("imp-is-consolidated");e&&e.checked!==a&&(e.checked=a);const o=document.getElementById("imp-consolidated-invoices-wrap"),p=document.querySelectorAll(".col-consolidated-th"),c=document.querySelectorAll(".col-consolidated-td"),s=document.getElementById("imp-supplier-req-star"),d=document.getElementById("lbl-imp-supplier-hint"),l=document.getElementById("lbl-fob-consolidated-indicator"),f=document.getElementById("imp-supplier-invoice-num"),R=document.getElementById("imp-consolidated-inv-count-badge"),E=document.getElementById("wrap-fob-single-action"),u=document.getElementById("btn-fob-goto-tab"),i=document.getElementById("imp-fob-single-view"),x=document.getElementById("imp-fob-consolidated-view"),b=document.getElementById("stage-fob-supplier-name");if(a)o==null||o.classList.remove("hidden"),p.forEach(T=>T.classList.remove("hidden")),c.forEach(T=>T.classList.remove("hidden")),s&&(s.textContent=""),d&&(d.textContent="Proveedor general, consolidador o agente de carga principal."),l==null||l.classList.remove("hidden"),f==null||f.classList.add("hidden"),R==null||R.classList.remove("hidden"),E==null||E.classList.add("hidden"),u==null||u.classList.remove("hidden"),i==null||i.classList.add("hidden"),x==null||x.classList.remove("hidden"),b&&(b.textContent="Múltiples Proveedores (Ver tab)");else{o==null||o.classList.add("hidden"),p.forEach(I=>I.classList.add("hidden")),c.forEach(I=>I.classList.add("hidden")),s&&(s.textContent="*"),d&&(d.textContent="Proveedor internacional emisor de la mercancía."),l==null||l.classList.add("hidden"),f==null||f.classList.remove("hidden"),R==null||R.classList.add("hidden"),E==null||E.classList.remove("hidden"),u==null||u.classList.add("hidden"),i==null||i.classList.remove("hidden"),x==null||x.classList.add("hidden");const T=document.getElementById("imp-supplier-search");b&&T&&(b.textContent=T.value&&T.value.split(" - ").pop()||"Definido arriba")}window.impRenderInvoicesTable(),window.impRecalcTotals()},window.impUpdateInvoiceDistPct=function(a,e){const o=v.find(p=>p.id===a);o&&(o.cost_distribution_pct=parseFloat(e)||0),window.impUpdateInvoiceDistBadge()},window.impUpdateInvoiceDistBadge=function(){const a=v.reduce((c,s)=>c+(Number(s.cost_distribution_pct)||0),0),e=Math.round(a*100)/100,o=document.getElementById("lbl-inv-total-dist-pct"),p=document.getElementById("badge-inv-dist-wrap");o&&(o.textContent=`${e}%`),p&&(Math.abs(e-100)<.01?(p.style.background="#ECFDF5",p.style.borderColor="#A7F3D0",p.style.color="#065F46"):e>0?(p.style.background="#FFFBEB",p.style.borderColor="#FDE68A",p.style.color="#92400E"):(p.style.background="#F8FAFC",p.style.borderColor="#E2E8F0",p.style.color="#64748B"))},window.impSuggestInvoiceDistFob=function(){const a=v.reduce((e,o)=>e+(Number(o._computed_fob??o.fob_amount)||0),0);if(a<=0){window.showToast("No hay montos FOB en las facturas para sugerir distribución.","warning");return}v.forEach(e=>{const o=Number(e._computed_fob??e.fob_amount)||0;e.cost_distribution_pct=Math.round(o/a*1e4)/100}),window.impRenderInvoicesTable(),window.showToast("Distribución porcentual FOB sugerida. Puede ajustarla manualmente.","info")},window.impRenderInvoicesTable=function(){var s,d;const a=document.getElementById("imp-invoices-tbody"),e=document.getElementById("imp-fob-stage-invoices-body"),o=((s=document.getElementById("imp-currency"))==null?void 0:s.value)||"USD",p=parseFloat(((d=document.getElementById("imp-exchange-rate"))==null?void 0:d.value)||"4000");a&&(v.length?a.innerHTML=v.map((l,f)=>{var b,T,I,k;const R=((T=(b=l.expand)==null?void 0:b.supplier_id)==null?void 0:T.name)||((k=(I=l.expand)==null?void 0:I.third_party_id)==null?void 0:k.name)||"Proveedor Extranjero",E=l.payment_due_date||l.due_date||"—",u=l._computed_fob??l.fob_amount??0,i=u*(l.exchange_rate||p),x=!!l.tx_fob_id;return`
            <tr class="hover:bg-blue-50/50">
              <td class="py-2.5 px-3 font-semibold text-slate-800">${window.esc(R)}</td>
              <td class="py-2.5 px-3 font-mono font-bold text-blue-900">${window.esc(l.invoice_number)}</td>
              <td class="py-2.5 px-3 text-slate-600">${window.esc(l.invoice_date||"—")}</td>
              <td class="py-2.5 px-3 font-bold text-amber-700">${window.esc(E)}</td>
              <td class="py-2.5 px-3 text-right font-mono font-bold text-slate-800" id="inv-fob-usd-${l.id}">${window.fmtN(u)} ${l.currency||o}</td>
              <td class="py-2.5 px-3 text-right font-mono font-semibold text-slate-600" id="inv-fob-cop-${l.id}">${window.fmt(i)}</td>
              <td class="py-2.5 px-2 text-right bg-amber-50/40 border-x border-amber-200" style="width:130px">
                <div class="flex items-center justify-end gap-1">
                  <input type="number" class="form-input text-xs text-right font-mono font-bold text-amber-950 py-1 px-1.5 w-16 line-inv-dist-field rounded border-amber-300 bg-white focus:ring-1 focus:ring-amber-500 shadow-sm"
                         min="0" max="100" step="0.01" data-invid="${l.id}"
                         value="${l.cost_distribution_pct!==void 0&&l.cost_distribution_pct!==null?l.cost_distribution_pct:""}"
                         placeholder="0"
                         oninput="window.impUpdateInvoiceDistPct('${l.id}', this.value)">
                  <span class="font-bold text-slate-500 text-[11px]">%</span>
                </div>
              </td>
              <td class="py-2.5 px-3 text-center">
                ${l.invoice_file?`
                  <a href="${window.PB_URL}/api/files/import_invoices/${l.id}/${l.invoice_file}${window.pb.authToken?"?token="+window.pb.authToken:""}" target="_blank" class="text-blue-600 hover:underline font-bold" title="Ver documento adjunto">
                    <i class="fas fa-file-pdf"></i> PDF
                  </a>
                `:l._newFile?`<span class="text-emerald-600 font-bold" title="${window.esc(l._newFile.name)}">📄 Por subir</span>`:'<span class="text-gray-400">—</span>'}
              </td>
              <td class="py-2.5 px-3 text-center">
                ${x?'<span class="badge badge-emerald text-[11px]"><i class="fas fa-check-circle mr-1"></i>Causado</span>':'<span class="badge badge-slate text-[11px]">⏳ Pendiente</span>'}
              </td>
              <td class="py-2.5 px-3 text-center">
                <div class="flex items-center justify-center gap-1">
                  <button type="button" class="btn btn-outline btn-xs p-1 text-blue-600" onclick="window.impOpenInvoiceModal('${l.id}')" title="Editar Factura"><i class="fas fa-pen"></i></button>
                  ${x?"":`
                    <button type="button" class="btn btn-outline btn-xs p-1 text-red-600 border-red-200 hover:bg-red-50" onclick="window.impDeleteInvoice('${l.id}')" title="Eliminar"><i class="fas fa-trash-can"></i></button>
                  `}
                </div>
              </td>
            </tr>
          `}).join(""):a.innerHTML='<tr><td colspan="10" class="p-4 text-center text-gray-400">No hay facturas comerciales agregadas aún. Haz clic en <strong>Agregar Factura Comercial</strong> arriba.</td></tr>',window.impUpdateInvoiceDistBadge()),e&&(v.length?e.innerHTML=v.map(l=>{var x,b,T,I;const f=((b=(x=l.expand)==null?void 0:x.supplier_id)==null?void 0:b.name)||((I=(T=l.expand)==null?void 0:T.third_party_id)==null?void 0:I.name)||"Proveedor Extranjero",R=l.payment_due_date||l.due_date||"—",E=l._computed_fob??l.fob_amount??0,u=E*(l.exchange_rate||p),i=!!l.tx_fob_id;return`
            <tr class="hover:bg-slate-50">
              <td class="py-2 px-2.5 font-semibold">${window.esc(f)}</td>
              <td class="py-2 px-2.5 font-mono text-blue-900">${window.esc(l.invoice_number)}</td>
              <td class="py-2 px-2.5 font-semibold text-amber-700">${window.esc(R)}</td>
              <td class="py-2 px-2.5 text-right font-mono font-bold" id="stage-inv-fob-usd-${l.id}">${window.fmtN(E)} ${l.currency||o}</td>
              <td class="py-2 px-2.5 text-right font-mono" id="stage-inv-fob-cop-${l.id}">${window.fmt(u)}</td>
              <td class="py-2 px-2.5 text-center">
                ${i?`
                  <button type="button" class="btn btn-outline btn-xs text-blue-700 w-full" onclick="window.viewStageTx('${l.tx_fob_id}')">
                    <i class="fas fa-receipt mr-1"></i> Asiento
                  </button>
                `:`
                  <button type="button" class="btn btn-primary btn-xs w-full" onclick="window.triggerConsolidatedInvoiceCausacion('${l.id}')">
                    <i class="fas fa-calculator mr-1"></i> Causar FOB
                  </button>
                `}
              </td>
            </tr>
          `}).join(""):e.innerHTML='<tr><td colspan="6" class="p-3 text-center text-gray-400">No hay facturas comerciales configuradas.</td></tr>'),document.querySelectorAll("#imp-lines-body tr").forEach(l=>{const f=l.id.split("-").pop(),R=document.getElementById(`impl-invoice-${f}`);if(R){const E=R.value;R.innerHTML='<option value="">— Seleccionar Factura —</option>'+v.map(u=>{var i,x,b,T;return`
          <option value="${u.id}" ${u.id===E?"selected":""}>
            ${window.esc(u.invoice_number)} (${window.esc(((x=(i=u.expand)==null?void 0:i.supplier_id)==null?void 0:x.name)||((T=(b=u.expand)==null?void 0:b.third_party_id)==null?void 0:T.name)||"Prov.")})
          </option>
        `}).join("")}})},window.impOnLineInvoiceChange=function(a){const e=document.getElementById(`impl-invoice-${a}`),o=document.getElementById(`impl-supplier-${a}`);if(e&&o){const p=e.value,c=v.find(s=>s.id===p);c&&(o.value=c.supplier_id||c.third_party_id||"")}window.impRecalcTotals()},window.impOpenInvoiceModal=function(a=null){var l,f,R,E,u;const e=!!a,o=e?v.find(i=>i.id===a):null,p=((l=document.getElementById("imp-currency"))==null?void 0:l.value)||"USD",c=((f=document.getElementById("imp-exchange-rate"))==null?void 0:f.value)||"4000.00",s=document.getElementById("imp-invoice-modal-overlay");s&&s.remove();const d=document.createElement("div");d.id="imp-invoice-modal-overlay",d.style.cssText="position:fixed;inset:0;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;",d.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden max-w-lg w-full animate-in fade-in zoom-in-95 duration-150">
        <div class="p-4 bg-gradient-to-r from-blue-900 to-indigo-950 text-white flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <i class="fas fa-file-invoice-dollar text-blue-300 text-lg"></i>
            <h3 class="font-bold text-sm text-white">${e?"Editar Factura Comercial":"Nueva Factura Comercial de Proveedor"}</h3>
          </div>
          <button type="button" class="text-slate-300 hover:text-white text-lg p-1" id="inv-modal-close"><i class="fas fa-xmark"></i></button>
        </div>

        <div class="p-5 space-y-4 text-xs">
          <div class="form-group">
            <label class="form-label font-bold">Proveedor Internacional <span class="text-red-500">*</span></label>
            ${F({id:"inv-modal-supplier",value:(o==null?void 0:o.supplier_id)||(o==null?void 0:o.third_party_id)||"",placeholder:"Buscar proveedor por NIT o nombre..."})}
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="form-group">
              <label class="form-label font-bold">Nro. Factura Comercial <span class="text-red-500">*</span></label>
              <input type="text" id="inv-modal-number" class="form-input font-mono font-bold text-xs" placeholder="Ej: INV-2026-001" value="${window.esc((o==null?void 0:o.invoice_number)||"")}">
            </div>
            <div class="form-group">
              <label class="form-label font-bold">Fecha Emisión</label>
              <input type="date" id="inv-modal-date" class="form-input text-xs" value="${o!=null&&o.invoice_date?o.invoice_date.split(" ")[0]:new Date().toISOString().split("T")[0]}">
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="form-group">
              <label class="form-label font-bold text-blue-900">Fecha Vencimiento (Agenda CXP) <span class="text-red-500">*</span></label>
              <input type="date" id="inv-modal-due-date" class="form-input text-xs font-semibold" value="${o!=null&&o.payment_due_date?o.payment_due_date.split(" ")[0]:o!=null&&o.due_date?o.due_date.split(" ")[0]:""}">
            </div>
            <div class="form-group">
              <label class="form-label font-bold">Tasa Cambio (TRM)</label>
              <input type="number" id="inv-modal-exchange-rate" class="form-input text-xs text-right" min="1" step="0.01" value="${(o==null?void 0:o.exchange_rate)||c}">
            </div>
          </div>

          <div class="p-3 bg-amber-50/60 rounded-xl border border-amber-200">
            <div class="flex items-center justify-between">
              <label class="form-label font-bold text-amber-950 mb-0 flex items-center gap-1.5">
                <i class="fas fa-sliders text-amber-600"></i> % Dist. Costo al Cierre
              </label>
              <div class="flex items-center gap-1">
                <input type="number" id="inv-modal-cost-dist-pct" class="form-input text-xs text-right font-mono font-bold text-amber-950 w-20 py-1 px-2 border-amber-300 bg-white" min="0" max="100" step="0.01" value="${(o==null?void 0:o.cost_distribution_pct)!==void 0&&(o==null?void 0:o.cost_distribution_pct)!==null?o.cost_distribution_pct:""}" placeholder="0.00">
                <span class="font-bold text-amber-900 text-xs">%</span>
              </div>
            </div>
            <p class="text-[10px] text-amber-800 mt-1">Porcentaje manual al tanteo para calcular el costo individual por producto exclusivamente en el momento del cierre de la importación.</p>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Adjuntar Factura PDF / Imagen</label>
            <input type="file" id="inv-modal-file" class="form-input text-xs" accept="application/pdf,image/*">
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Notas / Observaciones</label>
            <input type="text" id="inv-modal-notes" class="form-input text-xs" placeholder="Detalles de pago o puerto de embarque..." value="${window.esc((o==null?void 0:o.notes)||"")}">
          </div>
        </div>

        <div class="p-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
          <button type="button" class="btn btn-outline" id="inv-modal-cancel">Cancelar</button>
          <button type="button" class="btn btn-primary" id="inv-modal-save">
            <i class="fas fa-check mr-1"></i> Guardar Factura
          </button>
        </div>
      </div>
    `,document.body.appendChild(d),G({id:"inv-modal-supplier"}),(R=d.querySelector("#inv-modal-close"))==null||R.addEventListener("click",()=>d.remove()),(E=d.querySelector("#inv-modal-cancel"))==null||E.addEventListener("click",()=>d.remove()),(u=d.querySelector("#inv-modal-save"))==null||u.addEventListener("click",()=>{var _,M,tt,U,X,Y,L,A,j;const i=(_=document.getElementById("inv-modal-supplier"))==null?void 0:_.value,x=(M=document.getElementById("inv-modal-number"))==null?void 0:M.value.trim(),b=(tt=document.getElementById("inv-modal-date"))==null?void 0:tt.value,T=(U=document.getElementById("inv-modal-due-date"))==null?void 0:U.value,I=parseFloat((X=document.getElementById("inv-modal-exchange-rate"))==null?void 0:X.value)||1,k=parseFloat((Y=document.getElementById("inv-modal-cost-dist-pct"))==null?void 0:Y.value)||0,rt=(L=document.getElementById("inv-modal-notes"))==null?void 0:L.value.trim(),w=document.getElementById("inv-modal-file");if(!i){window.showToast("Selecciona el proveedor internacional de la factura.","warning");return}if(!x){window.showToast("Ingresa el número de factura comercial.","warning");return}if(!T){window.showToast("Ingresa la fecha de vencimiento para la Agenda de Pagos.","warning");return}const Q=D.find(K=>K.id===i);if(e&&o)o.supplier_id=i,o.third_party_id=i,o.invoice_number=x,o.invoice_date=b,o.payment_due_date=T,o.due_date=T,o.exchange_rate=I,o.cost_distribution_pct=k,o.notes=rt,o.expand={supplier_id:Q,third_party_id:Q},(A=w==null?void 0:w.files)!=null&&A[0]&&(o._newFile=w.files[0]);else{const K={id:`temp-${Date.now()}`,supplier_id:i,third_party_id:i,invoice_number:x,invoice_date:b,payment_due_date:T,due_date:T,currency:p,exchange_rate:I,cost_distribution_pct:k,fob_amount:0,notes:rt,expand:{supplier_id:Q,third_party_id:Q}};(j=w==null?void 0:w.files)!=null&&j[0]&&(K._newFile=w.files[0]),v.push(K)}window.impRenderInvoicesTable(),window.impRecalcTotals(),window.showToast(`Factura ${x} guardada.`,"success"),d.remove()})},window.impDeleteInvoice=function(a){const e=v.findIndex(p=>p.id===a);if(e<0)return;const o=v[e];if(o.tx_fob_id){window.showToast("No puedes eliminar una factura que ya ha sido causada contablemente.","warning");return}window.confirmDialog("Eliminar Factura Comercial",`¿Deseas eliminar la factura <strong>${o.invoice_number}</strong>? Se desvinculará de las líneas que la utilicen.`,()=>{v.splice(e,1),document.querySelectorAll("#imp-lines-body tr").forEach(c=>{const s=c.id.split("-").pop(),d=document.getElementById(`impl-invoice-${s}`);d&&d.value===a&&(d.value="")}),window.impRenderInvoicesTable(),window.impRecalcTotals(),window.showToast("Factura eliminada.","success")})},window.impOpenLotModal=function(a){var rt,w,Q,_,M,tt;const e=document.getElementById(`imp-row-${a}`);if(!e)return;const o=((rt=e.querySelector(".truncate"))==null?void 0:rt.textContent)||((w=e.querySelector(".leading-tight"))==null?void 0:w.textContent)||"Producto",p=((Q=e.querySelector(".font-mono"))==null?void 0:Q.textContent)||"",c=document.getElementById(`impl-qty-${a}`);let s=parseFloat((c==null?void 0:c.value)||"0");const d=oe(e.getAttribute("data-prod-unit")||"UND"),l=document.getElementById(`impl-lot-${a}`),f=document.getElementById(`impl-mfg-${a}`),R=document.getElementById(`impl-exp-${a}`);let E=B[a]?JSON.parse(JSON.stringify(B[a])):[];if(!E.length){const U=((_=l==null?void 0:l.value)==null?void 0:_.trim())||"",X=((M=f==null?void 0:f.value)==null?void 0:M.trim())||"",Y=((tt=R==null?void 0:R.value)==null?void 0:tt.trim())||"";(U||s>0)&&E.push({lot_number:U||"LOT-01",qty:s>0?s:1,manufacturing_date:X,expiry_date:Y,notes:""})}const u=document.getElementById("imp-lot-modal-overlay");u&&u.remove();const i=document.createElement("div");i.id="imp-lot-modal-overlay",i.style.cssText="position:fixed;inset:0;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;";const x=U=>{if(U==null)return 0;const X=String(U).replace(",",".").trim(),Y=parseFloat(X);return isNaN(Y)?0:Y},b=U=>{const X=Math.round(U*1e3)/1e3;return Math.abs(X-Math.round(X))<1e-4?Math.round(X).toLocaleString("es-CO"):X.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:3})},T=(U,X)=>{const Y=U.lot_number!==void 0?U.lot_number:"",L=U.qty!==void 0?U.qty:0,A=U.manufacturing_date?U.manufacturing_date.split(" ")[0]:"",j=U.expiry_date?U.expiry_date.split(" ")[0]:"",K=U.notes||"",et=x(L),H=s>0?(et/s*100).toFixed(1):"0.0";return`
        <tr class="border-b border-gray-100 hover:bg-slate-50 transition-colors" data-cidx="${X}">
          <td class="p-2">
            <input type="text" class="form-input font-mono font-bold w-full p-1.5 text-xs lot-field bg-white" data-field="lot_number" placeholder="Ej: LOT-2026A" value="${window.esc(Y)}">
          </td>
          <td class="p-2">
            <div class="relative flex items-center">
              <input type="number" class="form-input text-right font-bold w-28 p-1.5 pr-8 text-xs lot-field bg-white" data-field="qty" min="0.001" step="any" value="${L}">
              <span class="absolute right-1.5 text-[9px] font-bold text-slate-400 pointer-events-none">${window.esc(d)}</span>
            </div>
          </td>
          <td class="p-2 text-right font-mono text-xs font-semibold text-slate-600 lot-sub-pct">${H}%</td>
          <td class="p-2">
            <input type="date" class="form-input text-xs p-1 lot-field bg-white" data-field="manufacturing_date" value="${A}">
          </td>
          <td class="p-2">
            <input type="date" class="form-input text-xs p-1 lot-field bg-white font-semibold text-rose-900" data-field="expiry_date" value="${j}">
          </td>
          <td class="p-2">
            <input type="text" class="form-input text-xs p-1.5 w-full lot-field bg-white" data-field="notes" placeholder="Registro sanitario, análisis..." value="${window.esc(K)}">
          </td>
          <td class="p-2 text-center">
            <button type="button" class="btn btn-outline btn-xs text-red-600 hover:bg-red-50 border-red-200 lot-btn-del" data-delidx="${X}" title="Eliminar fila">
              <i class="fas fa-trash-can"></i>
            </button>
          </td>
        </tr>
      `},I=()=>{let U=0;E.forEach((j,K)=>{const et=x(j.qty);U+=et;const H=i.querySelector(`tr[data-cidx="${K}"]`);if(H){const q=s>0?(et/s*100).toFixed(1):"0.0",V=H.querySelector(".lot-sub-pct");V&&(V.textContent=`${q}%`)}}),U=Math.round(U*1e3)/1e3;const X=Math.round((U-s)*1e3)/1e3,Y=i.querySelector("#lot-reconciliation-container");if(Y)if(Math.abs(X)<.001)Y.innerHTML=`
            <div class="p-3 bg-emerald-50 border border-emerald-300 rounded-xl flex items-center justify-between text-xs text-emerald-900 font-semibold">
              <div class="flex items-center gap-2">
                <i class="fas fa-circle-check text-emerald-600 text-base"></i>
                <span>Total asignado a lotes: <strong>${b(U)} ${window.esc(d)}</strong> — Coincide 100% con la cantidad del ítem (${b(s)} ${window.esc(d)})</span>
              </div>
              <span class="badge badge-emerald font-mono font-bold">✓ Cuadrado</span>
            </div>
          `;else if(X<0){const j=Math.round(Math.abs(X)*1e3)/1e3;Y.innerHTML=`
            <div class="p-3 bg-amber-50 border border-amber-300 rounded-xl flex items-center justify-between text-xs text-amber-900 font-semibold flex-wrap gap-2">
              <div class="flex items-center gap-2">
                <i class="fas fa-triangle-exclamation text-amber-600 text-base"></i>
                <span>Faltan <strong>${b(j)} ${window.esc(d)}</strong> por asignar a lotes (${b(U)} de ${b(s)} ${window.esc(d)})</span>
              </div>
              <button type="button" class="btn btn-warning btn-xs" id="lot-modal-add-missing">
                <i class="fas fa-plus mr-1"></i> Completar ${b(j)} ${window.esc(d)} en nuevo lote
              </button>
            </div>
          `}else{const j=X;Y.innerHTML=`
            <div class="p-3 bg-rose-50 border border-rose-300 rounded-xl flex items-center justify-between text-xs text-rose-900 font-semibold flex-wrap gap-2">
              <div class="flex items-center gap-2">
                <i class="fas fa-circle-exclamation text-rose-600 text-base"></i>
                <span>El total en lotes (${b(U)} ${window.esc(d)}) supera en <strong>${b(j)} ${window.esc(d)}</strong> la cantidad cargada (${b(s)} ${window.esc(d)})</span>
              </div>
              <button type="button" class="btn btn-outline btn-xs bg-white text-rose-700 border-rose-300 hover:bg-rose-100" id="lot-modal-sync-qty">
                <i class="fas fa-arrows-rotate mr-1"></i> Ajustar Cantidad del Ítem a ${b(U)} ${window.esc(d)}
              </button>
            </div>
          `}const L=i.querySelector("#lot-metric-count");L&&(L.textContent=String(E.length));const A=i.querySelector("#lot-metric-units");A&&(A.className=`text-base font-extrabold ${Math.abs(X)<.001?"text-emerald-700":"text-blue-700"} font-mono`,A.textContent=`${b(U)} / ${b(s)} ${window.esc(d)}`)},k=()=>{const U=i.querySelector("#lot-modal-tbody");U&&(U.innerHTML=E.map((X,Y)=>T(X,Y)).join(""),I())};i.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden max-w-6xl w-full max-h-[90vh] animate-in fade-in zoom-in-95 duration-150">
        <div class="p-4 bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-200">
              <i class="fas fa-barcode text-base"></i>
            </div>
            <div>
              <h3 class="font-bold text-sm text-white">Gestión de Multi-Lotes y Vencimientos (FEFO)</h3>
              <p class="text-xs text-indigo-200/80">${window.esc(p)} — ${window.esc(o)}</p>
              <div class="mt-1.5 flex items-center gap-2 flex-wrap text-xs">
                <span class="bg-indigo-800/80 px-2 py-0.5 rounded border border-indigo-400/30 text-indigo-100">
                  Unidad: <strong class="font-mono uppercase text-white">${window.esc(d)}</strong>
                </span>
                <span class="bg-indigo-800/80 px-2 py-0.5 rounded border border-indigo-400/30 text-indigo-100">
                  Cantidad del Ítem: <strong class="font-mono text-white" id="lot-modal-line-qty-text">${b(s)} ${window.esc(d)}</strong>
                </span>
              </div>
            </div>
          </div>
          <button type="button" class="text-slate-300 hover:text-white text-lg p-1" id="lot-modal-close"><i class="fas fa-xmark"></i></button>
        </div>

        <div class="p-4 overflow-y-auto flex-1 space-y-4">
          <div class="p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-xs text-indigo-900 flex items-start gap-2">
            <i class="fas fa-circle-info text-indigo-600 mt-0.5 flex-shrink-0"></i>
            <span>
              Un solo producto en la importación puede provenir de múltiples lotes de fabricación con fechas de vencimiento diferentes. Define cada sub-lote con su cantidad física. La suma total de los lotes debe coincidir con la cantidad comprada.
            </span>
          </div>

          <!-- Banner de Reconciliación -->
          <div id="lot-reconciliation-container"></div>

          <div class="border rounded-xl overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead class="bg-slate-100 text-slate-700 font-semibold border-b">
                <tr>
                  <th class="p-2" style="min-width:140px">N° de Lote</th>
                  <th class="p-2 text-right" style="min-width:120px">Cantidad</th>
                  <th class="p-2 text-right" style="width:70px">% Total</th>
                  <th class="p-2" style="width:130px">Fecha Fabricación</th>
                  <th class="p-2" style="width:130px">Fecha Vencimiento</th>
                  <th class="p-2">Notas / Registro</th>
                  <th class="p-2 text-center" style="width:40px"></th>
                </tr>
              </thead>
              <tbody id="lot-modal-tbody"></tbody>
            </table>
          </div>

          <button type="button" class="btn btn-outline btn-xs flex items-center gap-1.5 text-indigo-700 border-indigo-300 hover:bg-indigo-50" id="lot-modal-add-row">
            <i class="fas fa-plus"></i> Agregar Otro Lote
          </button>

          <!-- Resumen de Métricas -->
          <div class="grid grid-cols-2 gap-3 pt-2 border-t">
            <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-center">
              <span class="text-[10px] text-slate-500 font-semibold block uppercase">Total Lotes Registrados</span>
              <span class="text-base font-extrabold text-slate-800 font-mono" id="lot-metric-count">0</span>
            </div>
            <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-center">
              <span class="text-[10px] text-slate-500 font-semibold block uppercase">Total Unidades Asignadas</span>
              <span class="text-base font-extrabold text-blue-700 font-mono" id="lot-metric-units">0 / 0</span>
            </div>
          </div>
        </div>

        <div class="p-3 bg-slate-100 border-t flex items-center justify-between">
          <button type="button" class="btn btn-outline text-xs" id="lot-modal-cancel">Cancelar</button>
          <button type="button" class="btn btn-primary text-xs" id="lot-modal-save">
            <i class="fas fa-check mr-1.5"></i> Guardar Lotes
          </button>
        </div>
      </div>
    `,document.body.appendChild(i),k(),i.addEventListener("input",U=>{const X=U.target.closest(".lot-field");if(!X)return;const Y=X.closest("tr"),L=parseInt((Y==null?void 0:Y.getAttribute("data-cidx"))||"-1",10);if(L<0||!E[L])return;const A=X.getAttribute("data-field");E[L][A]=X.value,I()}),i.addEventListener("click",U=>{var L,A,j,K,et,H;const X=U.target,Y=X.closest(".lot-btn-del");if(Y){const q=parseInt(Y.getAttribute("data-delidx")||"-1",10);q>=0&&(E.splice(q,1),k());return}if(X.closest("#lot-modal-add-row")){let q=E.reduce((lt,vt)=>lt+x(vt.qty),0);const V=Math.max(0,Math.round((s-q)*1e3)/1e3);E.push({lot_number:`LOT-0${E.length+1}`,qty:V>0?V:1,manufacturing_date:((L=E[0])==null?void 0:L.manufacturing_date)||"",expiry_date:((A=E[0])==null?void 0:A.expiry_date)||"",notes:""}),k();return}if(X.closest("#lot-modal-add-missing")){let q=E.reduce((lt,vt)=>lt+x(vt.qty),0);const V=Math.round(Math.abs(s-q)*1e3)/1e3;V>0&&(E.push({lot_number:`LOT-0${E.length+1}`,qty:V,manufacturing_date:((j=E[0])==null?void 0:j.manufacturing_date)||"",expiry_date:((K=E[0])==null?void 0:K.expiry_date)||"",notes:""}),k());return}if(X.closest("#lot-modal-sync-qty")){let q=E.reduce((lt,vt)=>lt+x(vt.qty),0);q=Math.round(q*1e3)/1e3,s=q,c&&(c.value=String(q));const V=i.querySelector("#lot-modal-line-qty-text");V&&(V.textContent=`${b(s)} ${window.esc(d)}`),I(),window.showToast(`Cantidad del ítem actualizada a ${b(q)} ${d}.`,"info");return}if(X.closest("#lot-modal-close")||X.closest("#lot-modal-cancel")){i.remove();return}if(X.closest("#lot-modal-save")){const q=E.map(V=>({...V,lot_number:String(V.lot_number||"").trim(),qty:x(V.qty)})).filter(V=>V.lot_number&&V.qty>0);B[a]=q,l&&(l.value=q.length===1?q[0].lot_number:q.map(V=>V.lot_number).join(", ")),f&&((et=q[0])!=null&&et.manufacturing_date)&&(f.value=q[0].manufacturing_date),R&&((H=q[0])!=null&&H.expiry_date)&&(R.value=q[0].expiry_date),window.impUpdateLineLotStatus(a),window.impRecalcTotals(),i.remove(),window.showToast(`Desglose de ${q.length} lote(s) guardado para el producto.`,"success")}})},window.impOpenPalletModal=function(a){var _,M,tt,U,X,Y;const e=document.getElementById(`imp-row-${a}`);if(!e)return;const o=((_=e.querySelector(".truncate"))==null?void 0:_.textContent)||"Producto",p=((M=e.querySelector(".font-mono"))==null?void 0:M.textContent)||"",c=document.getElementById(`impl-lot-${a}`),s=(c==null?void 0:c.value)||"",d=document.getElementById(`impl-qty-${a}`);let l=parseFloat((d==null?void 0:d.value)||"0");const f=oe(e.getAttribute("data-prod-unit")||"UND"),R=parseFloat(e.getAttribute("data-prod-cajas-pallet")||"0")||0,E=parseFloat(e.getAttribute("data-prod-und-empaque")||"1")||1,u=[];B[a]&&B[a].length&&B[a].forEach(L=>{const A=String(L.lot_number||"").trim();A&&!u.includes(A)&&u.push(A)}),!u.length&&s&&s.split(",").forEach(L=>{const A=L.trim();A&&!u.includes(A)&&u.push(A)});const i=u[0]||s||"";let x=S[a]?JSON.parse(JSON.stringify(S[a])):[];if(!x.length){const L=parseFloat(e.getAttribute("data-base-peso-bruto")||"0")||0,A=parseFloat(((tt=document.getElementById(`impl-peso-bruto-${a}`))==null?void 0:tt.value)||"0")||0,j=parseFloat(((U=document.getElementById(`impl-largo-cm-${a}`))==null?void 0:U.value)||"0")||parseFloat(e.getAttribute("data-base-largo-cm")||"0")||0,K=parseFloat(((X=document.getElementById(`impl-ancho-cm-${a}`))==null?void 0:X.value)||"0")||parseFloat(e.getAttribute("data-base-ancho-cm")||"0")||0,et=parseFloat(((Y=document.getElementById(`impl-alto-cm-${a}`))==null?void 0:Y.value)||"0")||parseFloat(e.getAttribute("data-base-alto-cm")||"0")||0;if(l>0){const H=E>0?E:1,q=Math.ceil(l/H),V=R>0?R:q,lt=(_t,It)=>A>0&&q>0?Math.round(A/q*_t*100)/100:L>0?Math.round(L*_t*H*100)/100:It,vt=(_t,It,wt="ESTANDAR_120x100")=>{if(j>0&&K>0&&et>0&&_t>0){const kt=120*(wt==="EURO_120x80"||wt==="EUROPALLET_120x80"?80:100),$t=j*K*et*(_t*H),Ut=Math.round($t/kt*10)/10;if(Ut>0)return Math.max(10,Ut)}return It};if(q<=V)x.push({pallet_qty:1,boxes_per_pallet:q,units_per_box:H,pallet_type:"ESTANDAR_120x100",height_cm:vt(q,150),gross_weight_kg:lt(q,250),lot_number:i});else{const _t=Math.floor(q/V),It=q%V;_t>0&&x.push({pallet_qty:_t,boxes_per_pallet:V,units_per_box:H,pallet_type:"ESTANDAR_120x100",height_cm:vt(V,150),gross_weight_kg:lt(V,250),lot_number:i}),It>0&&x.push({pallet_qty:1,boxes_per_pallet:It,units_per_box:H,pallet_type:"ESTANDAR_120x100",height_cm:vt(It,120),gross_weight_kg:lt(It,150),lot_number:i})}}else x.push({pallet_qty:1,boxes_per_pallet:1,units_per_box:1,pallet_type:"ESTANDAR_120x100",height_cm:120,gross_weight_kg:50,lot_number:i})}const b=document.getElementById("imp-pallet-modal-overlay");b&&b.remove();const T=document.createElement("div");T.id="imp-pallet-modal-overlay",T.style.cssText="position:fixed;inset:0;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;";const I=L=>{if(L==null)return 0;const A=String(L).replace(",",".").trim(),j=parseFloat(A);return isNaN(j)?0:j},k=L=>{const A=Math.round(L*1e3)/1e3;return Math.abs(A-Math.round(A))<1e-4?Math.round(A).toLocaleString("es-CO"):A.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:3})},rt=(L,A)=>{const j=L.pallet_qty!==void 0?L.pallet_qty:1,K=L.boxes_per_pallet!==void 0?L.boxes_per_pallet:1,et=L.units_per_box!==void 0?L.units_per_box:1,H=L.height_cm!==void 0?L.height_cm:120,q=L.gross_weight_kg!==void 0?L.gross_weight_kg:0,V=L.pallet_type==="EURO_120x80"||L.pallet_type==="EUROPALLET_120x80",lt=I(j),vt=I(K),_t=I(et),It=Math.round(lt*vt*1e3)/1e3,wt=Math.round(It*_t*1e3)/1e3,kt=1.2*(V?.8:1)*(I(H)/100)*lt;return`
        <tr class="border-b border-gray-100 hover:bg-slate-50 transition-colors" data-cidx="${A}">
          <td class="p-2">
            <input type="number" class="form-input text-right font-bold w-20 p-1 text-xs plt-field" data-field="pallet_qty" min="1" step="any" value="${j}">
          </td>
          <td class="p-2">
            <input type="number" class="form-input text-right font-semibold w-20 p-1 text-xs plt-field" data-field="boxes_per_pallet" min="0.001" step="any" value="${K}">
          </td>
          <td class="p-2">
            <div class="relative flex items-center">
              <input type="number" class="form-input text-right font-semibold w-24 p-1 pr-6 text-xs plt-field" data-field="units_per_box" min="0.0001" step="any" value="${et}">
              <span class="absolute right-1.5 text-[9px] font-bold text-slate-400 pointer-events-none">${window.esc(f)}</span>
            </div>
          </td>
          <td class="p-2 text-right font-mono font-bold text-slate-700 plt-sub-boxes">${k(It)}</td>
          <td class="p-2 text-right font-mono font-bold text-blue-700 plt-sub-units">${k(wt)} ${window.esc(f)}</td>
          <td class="p-2">
            ${u.length>0?`
              <select class="form-input text-xs p-1 plt-field font-mono font-semibold" data-field="lot_number" style="min-width:110px">
                <option value="">— Sin Lote —</option>
                ${u.map($t=>`<option value="${window.esc($t)}" ${L.lot_number===$t?"selected":""}>${window.esc($t)}</option>`).join("")}
                ${L.lot_number&&!u.includes(L.lot_number)?`<option value="${window.esc(L.lot_number)}" selected>${window.esc(L.lot_number)}</option>`:""}
              </select>
            `:`
              <input type="text" class="form-input text-xs p-1 plt-field font-mono font-semibold uppercase" data-field="lot_number" placeholder="Lote..." value="${window.esc(L.lot_number||i||"")}" style="min-width:90px">
            `}
          </td>
          <td class="p-2">
            <select class="form-input text-xs p-1 plt-field" data-field="pallet_type" style="min-width:148px">
              <option value="ESTANDAR_120x100" ${L.pallet_type==="ESTANDAR_120x100"?"selected":""}>Estándar (120x100)</option>
              <option value="EURO_120x80" ${L.pallet_type==="EURO_120x80"||L.pallet_type==="EUROPALLET_120x80"?"selected":""}>Europallet (120x80)</option>
              <option value="ESPECIAL" ${L.pallet_type==="ESPECIAL"?"selected":""}>Especial</option>
              <option value="PISO_SUELTO" ${L.pallet_type==="PISO_SUELTO"?"selected":""}>Piso Suelto</option>
            </select>
          </td>
          <td class="p-2">
            <input type="number" class="form-input text-right w-16 p-1 text-xs plt-field" data-field="height_cm" min="10" step="any" value="${H}">
          </td>
          <td class="p-2 text-right font-mono text-xs text-slate-600 plt-sub-cbm">${kt.toFixed(3)} m³</td>
          <td class="p-2">
            <input type="number" class="form-input text-right w-20 p-1 text-xs plt-field" data-field="gross_weight_kg" min="0" step="any" value="${q}">
          </td>
          <td class="p-2 text-center">
            <button type="button" class="btn btn-outline btn-xs text-red-600 hover:bg-red-50 border-red-200 plt-btn-del" data-delidx="${A}" title="Eliminar fila">
              <i class="fas fa-trash-can"></i>
            </button>
          </td>
        </tr>
      `},w=()=>{let L=0,A=0,j=0,K=0,et=0;x.forEach((wt,Tt)=>{const kt=I(wt.pallet_qty),$t=I(wt.boxes_per_pallet),Ut=I(wt.units_per_box),ee=Math.round(kt*$t*1e3)/1e3,Vt=Math.round(ee*Ut*1e3)/1e3,Gt=I(wt.height_cm),Zt=1.2*(wt.pallet_type==="EURO_120x80"||wt.pallet_type==="EUROPALLET_120x80"?.8:1)*(Gt/100)*kt,Rt=I(wt.gross_weight_kg)*kt;L+=kt,A+=ee,j+=Vt,K+=Zt,et+=Rt;const zt=T.querySelector(`tr[data-cidx="${Tt}"]`);if(zt){const re=zt.querySelector(".plt-sub-boxes");re&&(re.textContent=k(ee));const le=zt.querySelector(".plt-sub-units");le&&(le.textContent=`${k(Vt)} ${window.esc(f)}`);const he=zt.querySelector(".plt-sub-cbm");he&&(he.textContent=`${Zt.toFixed(3)} m³`)}}),j=Math.round(j*1e3)/1e3;const H=Math.round((j-l)*1e3)/1e3,q=T.querySelector("#plt-reconciliation-container");if(q)if(Math.abs(H)<.001)q.innerHTML=`
            <div class="p-3 bg-emerald-50 border border-emerald-300 rounded-xl flex items-center justify-between text-xs text-emerald-900 font-semibold">
              <div class="flex items-center gap-2">
                <i class="fas fa-circle-check text-emerald-600 text-base"></i>
                <span>Total estibado: <strong>${k(j)} ${window.esc(f)}</strong> — Coincide 100% con la cantidad del ítem (${k(l)} ${window.esc(f)})</span>
              </div>
              <span class="badge badge-emerald font-mono font-bold">✓ Cuadrado</span>
            </div>
          `;else if(H<0){const wt=Math.round(Math.abs(H)*1e3)/1e3;q.innerHTML=`
            <div class="p-3 bg-amber-50 border border-amber-300 rounded-xl flex items-center justify-between text-xs text-amber-900 font-semibold flex-wrap gap-2">
              <div class="flex items-center gap-2">
                <i class="fas fa-triangle-exclamation text-amber-600 text-base"></i>
                <span>Faltan <strong>${k(wt)} ${window.esc(f)}</strong> por asignar a estibas (${k(j)} de ${k(l)} ${window.esc(f)})</span>
              </div>
              <button type="button" class="btn btn-warning btn-xs" id="plt-modal-add-missing">
                <i class="fas fa-plus mr-1"></i> Completar ${k(wt)} ${window.esc(f)} en nueva estiba
              </button>
            </div>
          `}else{const wt=H;q.innerHTML=`
            <div class="p-3 bg-rose-50 border border-rose-300 rounded-xl flex items-center justify-between text-xs text-rose-900 font-semibold flex-wrap gap-2">
              <div class="flex items-center gap-2">
                <i class="fas fa-circle-exclamation text-rose-600 text-base"></i>
                <span>El total estibado (${k(j)} ${window.esc(f)}) supera en <strong>${k(wt)} ${window.esc(f)}</strong> la cantidad cargada (${k(l)} ${window.esc(f)})</span>
              </div>
              <button type="button" class="btn btn-outline btn-xs bg-white text-rose-700 border-rose-300 hover:bg-rose-100" id="plt-modal-sync-qty">
                <i class="fas fa-arrows-rotate mr-1"></i> Ajustar Cantidad del Ítem a ${k(j)} ${window.esc(f)}
              </button>
            </div>
          `}const V=T.querySelector("#plt-metric-pallets");V&&(V.textContent=k(L));const lt=T.querySelector("#plt-metric-boxes");lt&&(lt.textContent=k(A));const vt=T.querySelector("#plt-metric-units");vt&&(vt.className=`text-base font-extrabold ${Math.abs(H)<.001?"text-emerald-700":"text-blue-700"} font-mono`,vt.textContent=`${k(j)} / ${k(l)} ${window.esc(f)}`);const _t=T.querySelector("#plt-metric-cbm");_t&&(_t.textContent=`${K.toFixed(3)} m³`);const It=T.querySelector("#plt-metric-weight");It&&(It.textContent=`${et.toFixed(1)} Kg`)},Q=()=>{const L=T.querySelector("#plt-modal-tbody");L&&(L.innerHTML=x.map((A,j)=>rt(A,j)).join(""),w())};T.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden max-w-6xl w-full max-h-[90vh] animate-in fade-in zoom-in-95 duration-150">
        <div class="p-4 bg-gradient-to-r from-blue-900 to-indigo-950 text-white flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-200">
              <i class="fas fa-boxes-stacked text-base"></i>
            </div>
            <div>
              <h3 class="font-bold text-sm text-white">Desglose Heterogéneo de Pallets / Estibas (WMS)</h3>
              <p class="text-xs text-blue-200/80">${window.esc(p)} — ${window.esc(o)}</p>
              <div class="mt-1.5 flex items-center gap-2 flex-wrap text-xs">
                <span class="bg-blue-800/80 px-2 py-0.5 rounded border border-blue-400/30 text-blue-100">
                  Unidad de Medida: <strong class="font-mono text-white">${window.esc(f)}</strong>
                </span>
                <span class="bg-blue-800/80 px-2 py-0.5 rounded border border-blue-400/30 text-blue-100">
                  Cantidad Cargada en Ítem: <strong class="font-mono text-white" id="plt-modal-line-qty-text">${k(l)} ${window.esc(f)}</strong>
                </span>
              </div>
            </div>
          </div>
          <button type="button" class="text-slate-300 hover:text-white text-lg p-1" id="plt-modal-close"><i class="fas fa-xmark"></i></button>
        </div>

        <div class="p-4 overflow-y-auto flex-1 space-y-4">
          <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-start gap-2">
            <i class="fas fa-circle-info text-blue-600 mt-0.5 flex-shrink-0"></i>
            <span>
              Configura cómo viene embalado el producto en el contenedor. Si el proveedor envió pallets no uniformes (ej: <strong>10 pallets de 16 cajas</strong> y <strong>2 pallets de 24 cajas</strong>), agrégalos como filas independientes. El cálculo de cajas y unidades está vinculado directamente a la unidad de medida <strong>${window.esc(f)}</strong>.
            </span>
          </div>

          <!-- Banner de Reconciliación Dinámico -->
          <div id="plt-reconciliation-container"></div>

          <div class="border rounded-xl overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead class="bg-slate-100 text-slate-700 font-semibold border-b">
                <tr>
                  <th class="p-2">Estibas (Cant.)</th>
                  <th class="p-2">Cajas / Estiba</th>
                  <th class="p-2">Unid. / Caja (${window.esc(f)})</th>
                  <th class="p-2 text-right">Total Cajas</th>
                  <th class="p-2 text-right">Total ${window.esc(f)}</th>
                  <th class="p-2">Lote Asignado</th>
                  <th class="p-2">Tipo Estiba</th>
                  <th class="p-2 text-right" title="Altura estimada por defecto (150 cm estiba completa / 120 cm parcial). Ajusta según ficha técnica.">Alto (cm) <i class="fas fa-circle-info text-slate-400 text-[10px]"></i></th>
                  <th class="p-2 text-right">CBM (m³)</th>
                  <th class="p-2 text-right">Peso/Estiba (Kg)</th>
                  <th class="p-2 text-center" style="width:40px"></th>
                </tr>
              </thead>
              <tbody id="plt-modal-tbody">
              </tbody>
            </table>
          </div>

          <button type="button" class="btn btn-outline btn-xs flex items-center gap-1.5 text-blue-700 border-blue-300 hover:bg-blue-50" id="plt-modal-add-row">
            <i class="fas fa-plus"></i> Agregar Otra Configuración de Pallet
          </button>

          <!-- Métricas Resumen -->
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs">
            <div>
              <span class="text-slate-500 font-bold uppercase text-[10px]">Total Estibas</span>
              <p class="text-base font-extrabold text-slate-800 font-mono" id="plt-metric-pallets">0</p>
            </div>
            <div>
              <span class="text-slate-500 font-bold uppercase text-[10px]">Total Cajas</span>
              <p class="text-base font-extrabold text-slate-800 font-mono" id="plt-metric-boxes">0</p>
            </div>
            <div>
              <span class="text-slate-500 font-bold uppercase text-[10px]">Total ${window.esc(f)}</span>
              <p class="text-base font-extrabold text-blue-700 font-mono" id="plt-metric-units">0</p>
            </div>
            <div>
              <span class="text-slate-500 font-bold uppercase text-[10px]">Cubicaje Total</span>
              <p class="text-base font-extrabold text-emerald-700 font-mono" id="plt-metric-cbm">0.000 m³</p>
            </div>
            <div>
              <span class="text-slate-500 font-bold uppercase text-[10px]">Peso Bruto</span>
              <p class="text-base font-extrabold text-indigo-700 font-mono" id="plt-metric-weight">0.0 Kg</p>
            </div>
          </div>
        </div>

        <div class="p-4 bg-slate-100 border-t border-slate-200 flex justify-end gap-2">
          <button type="button" class="btn btn-outline" id="plt-modal-cancel">Cancelar</button>
          <button type="button" class="btn btn-primary" id="plt-modal-save">
            <i class="fas fa-check mr-1"></i> Aplicar a Línea de Importación
          </button>
        </div>
      </div>
    `,T.addEventListener("input",L=>{const A=L.target;if(!A||!A.classList.contains("plt-field"))return;const j=A.closest("tr");if(!j)return;const K=parseInt(j.getAttribute("data-cidx")||"0",10),et=A.getAttribute("data-field");et&&x[K]&&(x[K][et]=A.value,w())}),T.addEventListener("change",L=>{const A=L.target;if(!A||!A.classList.contains("plt-field"))return;const j=A.closest("tr");if(!j)return;const K=parseInt(j.getAttribute("data-cidx")||"0",10),et=A.getAttribute("data-field");et&&x[K]&&(x[K][et]=A.value,w())}),T.addEventListener("click",L=>{var K,et;const A=L.target;if(!A)return;const j=A.closest(".plt-btn-del");if(j){const H=parseInt(j.getAttribute("data-delidx")||"0",10);x.splice(H,1),x.length||x.push({pallet_qty:1,boxes_per_pallet:1,units_per_box:1,pallet_type:"ESTANDAR_120x100",height_cm:120,gross_weight_kg:50,lot_number:i}),Q();return}if(A.closest("#plt-modal-add-row")){x.push({pallet_qty:1,boxes_per_pallet:20,units_per_box:((K=x[0])==null?void 0:K.units_per_box)||E,pallet_type:"ESTANDAR_120x100",height_cm:150,gross_weight_kg:200,lot_number:i}),Q();return}if(A.closest("#plt-modal-add-missing")){let H=0;x.forEach(V=>{const lt=I(V.pallet_qty)*I(V.boxes_per_pallet);H+=lt*I(V.units_per_box)});const q=Math.round(Math.abs(l-H)*1e3)/1e3;if(q>0){const V=I((et=x[0])==null?void 0:et.units_per_box)||E,lt=Math.ceil(q/V);x.push({pallet_qty:1,boxes_per_pallet:lt,units_per_box:V,pallet_type:"ESTANDAR_120x100",height_cm:120,gross_weight_kg:100,lot_number:i}),Q()}return}if(A.closest("#plt-modal-sync-qty")){let H=0;x.forEach(V=>{const lt=I(V.pallet_qty)*I(V.boxes_per_pallet);H+=lt*I(V.units_per_box)}),H=Math.round(H*1e3)/1e3,l=H,d&&(d.value=String(H));const q=T.querySelector("#plt-modal-line-qty-text");q&&(q.textContent=`${k(l)} ${window.esc(f)}`),w(),window.showToast(`Cantidad del ítem actualizada a ${k(H)} ${f}.`,"info");return}if(A.closest("#plt-modal-close")||A.closest("#plt-modal-cancel")){T.remove();return}if(A.closest("#plt-modal-save")){const H=x.map($t=>({...$t,lot_number:String($t.lot_number||"").trim(),pallet_qty:I($t.pallet_qty),boxes_per_pallet:I($t.boxes_per_pallet),units_per_box:I($t.units_per_box),height_cm:I($t.height_cm),gross_weight_kg:I($t.gross_weight_kg)}));S[a]=H;let q=0,V=0,lt=0,vt=0,_t=0;H.forEach($t=>{const Ut=$t.pallet_qty,ee=$t.boxes_per_pallet,Vt=$t.units_per_box,Gt=Ut*ee,Jt=Gt*Vt,Yt=$t.height_cm,Rt=1.2*($t.pallet_type==="EURO_120x80"||$t.pallet_type==="EUROPALLET_120x80"?.8:1)*(Yt/100)*Ut,zt=$t.gross_weight_kg*Ut;lt+=Ut,V+=Gt,q+=Jt,vt+=Rt,_t+=zt});const It=document.getElementById(`impl-cbm-${a}`),wt=document.getElementById(`impl-peso-bruto-${a}`),Tt=document.getElementById(`impl-peso-neto-${a}`),kt=parseFloat((Tt==null?void 0:Tt.value)||"0");It&&(It.value=vt.toFixed(4),It.dataset.overridden="true"),wt&&(wt.value=_t.toFixed(2),wt.dataset.overridden="true"),window.impUpdateLinePalletStatus(a),window.impUpdateLinePesosStatus(a),window.impRecalcTotals(),kt>0&&_t<kt?window.showToast(`Atención: el Peso Bruto de estibas (${_t.toFixed(2)} Kg) es menor que el Peso Neto actual (${kt.toFixed(2)} Kg). Ajusta ambos pesos en "Pesos/Medidas".`,"warning"):window.showToast(`Palletizado aplicado: ${k(lt)} estibas, ${k(V)} cajas, ${k(q)} ${f}.`,"success"),T.remove();return}}),document.body.appendChild(T),Q()},window.impUpdateManifestCoverage=function(){const a=document.getElementById("badge-imp-manifest-coverage");if(!a)return;const e=Array.from(document.querySelectorAll("#imp-lines-body tr")),o=e.length;let p=0;e.forEach((c,s)=>{var R,E;const d=c.id.split("-").pop(),l=(E=(R=document.getElementById(`impl-manifest-num-${d}`))==null?void 0:R.value)==null?void 0:E.trim(),f=!!(c.getAttribute("data-manifest-file")||ie[`manifest_file_${s}`]||ie[`manifest_file_${Number(d)-1}`]);(l||f)&&p++}),a.textContent=`${p}/${o}`,o>0&&p===o?a.className="px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-200 text-emerald-950 font-bold":a.className="px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-amber-200/70 text-amber-950 font-bold"},window.impOpenManifestManager=function(){var u,i,x,b,T,I,k,rt,w,Q;const a=Array.from(document.querySelectorAll("#imp-lines-body tr"));if(!a.length){window.showToast("Agrega al menos un producto antes de gestionar manifiestos.","warning");return}const e=a.map((_,M)=>{var j,K,et,H,q,V;const tt=_.id.split("-").pop()||"",U=((j=_.querySelector(".font-mono"))==null?void 0:j.textContent)||"",X=((K=_.querySelector(".imp-line-prod-name"))==null?void 0:K.textContent)||"Producto",Y=((H=(et=document.getElementById(`impl-pos-arancel-${tt}`))==null?void 0:et.value)==null?void 0:H.trim())||"",L=((V=(q=document.getElementById(`impl-manifest-num-${tt}`))==null?void 0:q.value)==null?void 0:V.trim())||"",A=!!(_.getAttribute("data-manifest-file")||ie[`manifest_file_${M}`]||ie[`manifest_file_${Number(tt)-1}`]);return{rowOrderIdx:M,idx:tt,code:U,name:X,posArancel:Y,manifNum:L,hasPdf:A}}),o=new Map;e.forEach(_=>{const M=_.posArancel||"SIN_PARTIDA";o.set(M,(o.get(M)||0)+1)});const p=new Map;e.forEach(_=>{if(_.manifNum){const M=p.get(_.manifNum)||{count:0,withPdf:0};M.count++,_.hasPdf&&M.withPdf++,p.set(_.manifNum,M)}});const c=((i=(u=document.getElementById("imp-dian-declaracion-num"))==null?void 0:u.value)==null?void 0:i.trim())||"",s=window.esc||(_=>String(_)),d=document.getElementById("imp-manifest-manager-overlay");d&&d.remove();const l=document.createElement("div");l.id="imp-manifest-manager-overlay",l.style.cssText="position:fixed;inset:0;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);z-index:10050;display:flex;align-items:center;justify-content:center;padding:16px;";let f=null;l.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden max-w-4xl w-full max-h-[90vh]">
        <div class="p-4 bg-gradient-to-r from-amber-800 to-amber-950 text-white flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-200">
              <i class="fas fa-file-shield text-base"></i>
            </div>
            <div>
              <h3 class="font-bold text-sm text-white">Gestor Centralizado de Manifiestos (DIAN)</h3>
              <p class="text-xs text-amber-200/80">Sube el manifiesto una sola vez y distribúyelo a todas las líneas, por subpartida arancelaria o selección manual.</p>
            </div>
          </div>
          <button type="button" class="text-amber-200 hover:text-white text-lg p-1" id="mm-close"><i class="fas fa-xmark"></i></button>
        </div>

        <div class="p-4 overflow-y-auto flex-1 space-y-4 text-xs">
          ${p.size>0?`
            <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <span class="text-[11px] font-bold text-slate-700 uppercase block mb-1.5">Manifiestos actualmente asignados en líneas</span>
              <div class="flex flex-wrap gap-2">
                ${Array.from(p.entries()).map(([_,M])=>`
                  <span class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 font-mono text-[11px] flex items-center gap-1.5">
                    <i class="fas fa-file-invoice text-amber-600"></i>
                    <strong>${s(_)}</strong>
                    <span class="text-slate-500">(${M.count} lín.${M.withPdf?` · ${M.withPdf} PDF`:""})</span>
                  </span>
                `).join("")}
              </div>
            </div>
          `:""}

          <!-- Paso 1: Datos del Manifiesto -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3.5 bg-amber-50/50 border border-amber-200 rounded-xl">
            <div>
              <label class="form-label text-xs font-bold text-amber-950">Nro. Manifiesto / Declaración DIAN <span class="text-red-500">*</span></label>
              <input type="text" id="mm-manif-num" class="form-input font-mono font-bold bg-white" placeholder="Ej: 260500123456" value="${s(c)}">
            </div>
            <div>
              <label class="form-label text-xs font-bold text-amber-950">Archivo PDF / Soporte Único</label>
              <div class="flex items-center gap-2">
                <input type="file" id="mm-manif-file" accept="application/pdf,image/*" class="hidden">
                <button type="button" id="mm-btn-file" class="btn btn-outline btn-sm bg-white flex-1 justify-start truncate">
                  <i class="fas fa-upload mr-1.5 text-amber-600"></i>
                  <span id="mm-file-label">Seleccionar PDF / Imagen...</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Paso 2: Modo de Distribución -->
          <div class="space-y-3">
            <label class="form-label text-xs font-bold text-slate-800 block">¿A qué productos deseas asignar este manifiesto?</label>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <label class="flex items-center gap-2 p-2.5 rounded-xl border border-amber-400 bg-amber-50/60 cursor-pointer mm-mode-card" data-mode="all">
                <input type="radio" name="mm-mode" value="all" checked class="accent-amber-600">
                <div>
                  <div class="font-bold text-slate-900">Todas las líneas</div>
                  <div class="text-[10px] text-slate-500">1 manifiesto para toda la importación (${e.length})</div>
                </div>
              </label>
              <label class="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-white cursor-pointer mm-mode-card" data-mode="nandina">
                <input type="radio" name="mm-mode" value="nandina" class="accent-amber-600">
                <div>
                  <div class="font-bold text-slate-900">Por Partida Arancelaria</div>
                  <div class="text-[10px] text-slate-500">Agrupar por subpartida NANDINA</div>
                </div>
              </label>
              <label class="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-white cursor-pointer mm-mode-card" data-mode="manual">
                <input type="radio" name="mm-mode" value="manual" class="accent-amber-600">
                <div>
                  <div class="font-bold text-slate-900">Selección Manual</div>
                  <div class="text-[10px] text-slate-500">Elegir ítems con checkboxes</div>
                </div>
              </label>
            </div>

            <!-- Panel Modo Todas -->
            <div id="mm-panel-all" class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <label class="flex items-center gap-2 cursor-pointer text-xs text-slate-700 font-medium">
                <input type="checkbox" id="mm-only-empty" class="accent-amber-600">
                <span>Aplicar únicamente a líneas que aún no tengan número de manifiesto asignado</span>
              </label>
            </div>

            <!-- Panel Modo Nandina -->
            <div id="mm-panel-nandina" class="hidden p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <label class="form-label text-xs font-bold mb-1">Selecciona la Posición Arancelaria:</label>
              <select id="mm-nandina-select" class="form-input font-mono text-xs bg-white">
                ${Array.from(o.entries()).map(([_,M])=>`
                  <option value="${s(_)}">${_==="SIN_PARTIDA"?"— Líneas sin partida arancelaria —":s(_)} (${M} línea${M>1?"s":""})</option>
                `).join("")}
              </select>
            </div>

            <!-- Panel Modo Manual -->
            <div id="mm-panel-manual" class="hidden border border-slate-200 rounded-xl overflow-hidden">
              <div class="px-3 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
                <span class="font-bold text-slate-700">Selecciona las líneas destino:</span>
                <div class="flex gap-2">
                  <button type="button" id="mm-chk-all" class="text-blue-700 hover:underline font-semibold">Marcar todas</button>
                  <span class="text-slate-300">|</span>
                  <button type="button" id="mm-chk-empty" class="text-amber-700 hover:underline font-semibold">Solo sin manifiesto</button>
                  <span class="text-slate-300">|</span>
                  <button type="button" id="mm-chk-none" class="text-slate-600 hover:underline">Limpiar</button>
                </div>
              </div>
              <div class="max-h-52 overflow-y-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead class="bg-slate-50 text-slate-600 border-b sticky top-0">
                    <tr>
                      <th class="p-2 w-8"></th>
                      <th class="p-2">Producto</th>
                      <th class="p-2">Partida</th>
                      <th class="p-2">Manifiesto Actual</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${e.map(_=>`
                      <tr class="border-b border-slate-100 hover:bg-amber-50/40">
                        <td class="p-2 text-center">
                          <input type="checkbox" class="mm-line-chk accent-amber-600" data-idx="${s(_.idx)}" data-roworder="${_.rowOrderIdx}" ${_.manifNum?"":"checked"}>
                        </td>
                        <td class="p-2"><span class="font-mono text-slate-400 mr-1">${s(_.code)}</span> <span class="font-semibold text-slate-800">${s(_.name)}</span></td>
                        <td class="p-2 font-mono text-slate-600">${s(_.posArancel||"—")}</td>
                        <td class="p-2 font-mono">${_.manifNum?`<span class="text-emerald-700 font-bold">${s(_.manifNum)}${_.hasPdf?" 📄":""}</span>`:'<span class="text-amber-600">Pendiente</span>'}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div class="p-4 bg-slate-100 border-t border-slate-200 flex justify-end gap-2">
          <button type="button" class="btn btn-outline" id="mm-cancel">Cancelar</button>
          <button type="button" class="btn btn-primary" id="mm-apply">
            <i class="fas fa-check-double mr-1"></i> Distribuir Manifiesto a Líneas
          </button>
        </div>
      </div>
    `,document.body.appendChild(l);const R=()=>l.remove();(x=l.querySelector("#mm-close"))==null||x.addEventListener("click",R),(b=l.querySelector("#mm-cancel"))==null||b.addEventListener("click",R),(T=l.querySelector("#mm-btn-file"))==null||T.addEventListener("click",()=>{var _;(_=l.querySelector("#mm-manif-file"))==null||_.click()}),(I=l.querySelector("#mm-manif-file"))==null||I.addEventListener("change",_=>{var U,X;const M=((X=(U=_.target)==null?void 0:U.files)==null?void 0:X[0])||null;f=M;const tt=l.querySelector("#mm-file-label");tt&&(tt.textContent=M?`📄 ${M.name} (${Math.round(M.size/1024)} KB)`:"Seleccionar PDF / Imagen...")});const E=_=>{var M,tt,U;l.querySelectorAll(".mm-mode-card").forEach(X=>{const Y=X.getAttribute("data-mode")===_;X.className=`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer mm-mode-card ${Y?"border-amber-400 bg-amber-50/60":"border-slate-200 bg-white"}`}),(M=l.querySelector("#mm-panel-all"))==null||M.classList.toggle("hidden",_!=="all"),(tt=l.querySelector("#mm-panel-nandina"))==null||tt.classList.toggle("hidden",_!=="nandina"),(U=l.querySelector("#mm-panel-manual"))==null||U.classList.toggle("hidden",_!=="manual")};l.querySelectorAll('input[name="mm-mode"]').forEach(_=>{_.addEventListener("change",M=>E(M.target.value))}),(k=l.querySelector("#mm-chk-all"))==null||k.addEventListener("click",()=>{l.querySelectorAll(".mm-line-chk").forEach(_=>{_.checked=!0})}),(rt=l.querySelector("#mm-chk-none"))==null||rt.addEventListener("click",()=>{l.querySelectorAll(".mm-line-chk").forEach(_=>{_.checked=!1})}),(w=l.querySelector("#mm-chk-empty"))==null||w.addEventListener("click",()=>{l.querySelectorAll(".mm-line-chk").forEach(_=>{const M=_.getAttribute("data-idx"),tt=e.find(U=>U.idx===M);_.checked=!!(tt&&!tt.manifNum)})}),(Q=l.querySelector("#mm-apply"))==null||Q.addEventListener("click",()=>{var U,X,Y,L,A;const _=((X=(U=l.querySelector("#mm-manif-num"))==null?void 0:U.value)==null?void 0:X.trim())||"";if(!_&&!f){window.showToast("Ingresa al menos el número de manifiesto o adjunta el archivo PDF.","warning");return}const M=((Y=l.querySelector('input[name="mm-mode"]:checked'))==null?void 0:Y.value)||"all";let tt=[];if(M==="all")tt=((L=l.querySelector("#mm-only-empty"))==null?void 0:L.checked)?e.filter(K=>!K.manifNum):e;else if(M==="nandina"){const j=(A=l.querySelector("#mm-nandina-select"))==null?void 0:A.value;tt=e.filter(K=>(K.posArancel||"SIN_PARTIDA")===j)}else{const j=new Set(Array.from(l.querySelectorAll(".mm-line-chk:checked")).map(K=>K.getAttribute("data-idx")));tt=e.filter(K=>j.has(K.idx))}if(!tt.length){window.showToast("No hay líneas destino que coincidan con el criterio seleccionado.","warning");return}tt.forEach(j=>{var V;const K=document.getElementById(`impl-manifest-num-${j.idx}`);if(K&&_&&(K.value=_),f){ie[`manifest_file_${j.rowOrderIdx}`]=f;const lt=document.getElementById(`lbl-manifest-${Number(j.idx)-1}`);lt&&(lt.textContent=`✓ ${f.name.slice(0,12)}...`)}const et=document.getElementById(`btn-toggle-manif-${j.idx}`),H=document.getElementById(`lbl-manif-btn-${j.idx}`),q=((V=K==null?void 0:K.value)==null?void 0:V.trim())||_||j.manifNum;H&&(H.textContent=q?`Manif: ${q}${f||j.hasPdf?" 📄":""}`:"+ Manif/PDF"),et&&(q||f||j.hasPdf)&&(et.className="btn btn-outline btn-xs text-[10px] py-0.5 px-2 rounded-md bg-amber-50 text-amber-800 border-amber-300 font-bold")}),window.impUpdateManifestCoverage(),window.showToast(`Manifiesto ${_||"(PDF)"} asignado a ${tt.length} línea(s). Guarda la importación para persistir los cambios.`,"success"),R()})},window.triggerConsolidatedInvoiceCausacion=async function(a){var o;if(!r){window.showToast("Por favor guarda la importación primero como Borrador antes de realizar causaciones.","warning");return}const e=v.find(p=>p.id===a);if(!e){window.showToast("No se encontró la factura comercial.","error");return}if(e.tx_fob_id){window.viewStageTx(e.tx_fob_id);return}try{const p=parseFloat(((o=document.getElementById("imp-exchange-rate"))==null?void 0:o.value)||"1"),s=(e._computed_fob??e.fob_amount??0)*(e.exchange_rate||p);if(s<=0)throw new Error("El monto FOB de la factura debe ser mayor a cero para poder causarla.");await Oe.postImportStageWithPaymentSchedule({importId:r,stageName:"fob",supplierId:e.supplier_id||e.third_party_id,invoiceNum:e.invoice_number,amount:s,dueDate:e.payment_due_date||e.due_date,invoiceId:e.id,comment:`Causación FOB Factura Comercial ${e.invoice_number} — Importación ${bt}`}),window.showToast(`Causación contable y vencimiento generados para la factura ${e.invoice_number}.`,"success"),window.closeModal(),setTimeout(()=>{Kt(r,g)},300)}catch(p){window.showToast(p.message,"error")}};function at(){const a=document.getElementById("imp-prod-search-global"),e=document.getElementById("imp-prod-results-global");if(!a||!e)return;let o=-1;const p=s=>{if(!s.length){e.innerHTML='<div class="px-4 py-3 text-xs text-gray-400"><i class="fas fa-box-open mr-1"></i>Sin resultados para esta búsqueda.</div>';return}e.innerHTML=s.map((d,l)=>`
        <button type="button"
          id="imp-gsr-item-${l}"
          data-prod-idx="${l}"
          class="w-full text-left px-4 py-2.5 text-xs border-none bg-white cursor-pointer block imp-gsr-row"
          style="border-bottom:1px solid #F3F4F6;transition:background .1s"
          onmouseenter="this.style.background='#F0FBFF'"
          onmouseleave="this.style.background=''"
          onclick="window.impGlobalSelectProduct(${l})">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-2 min-w-0">
              <span class="px-2 py-0.5 rounded-md bg-slate-800 text-white font-mono text-[11px] font-bold tracking-wide flex-shrink-0 shadow-2xs">${window.esc(d.code||"S/C")}</span>
              <span class="font-semibold text-gray-800 truncate">${window.esc(d.name)}</span>
            </div>
            <div class="flex items-center gap-3 flex-shrink-0 text-right">
              <span class="text-[10px] px-1.5 py-0.5 rounded font-bold" style="background:#EDE9FE;color:#7C3AED">IVA ${d.iva_rate??19}%</span>
              <span class="font-extrabold text-blue-600 text-xs">${window.fmt(d.cost_price||0)}</span>
            </div>
          </div>
        </button>
      `).join(""),o=-1,window.__impGlobalFilteredProds=s},c=(s,d)=>{d.forEach(l=>{l.style.background="",l.style.fontWeight=""}),s>=0&&s<d.length&&(d[s].style.background="#EEF4FF",d[s].scrollIntoView({block:"nearest"}))};a.addEventListener("input",()=>{const s=a.value.trim().toLowerCase(),d=s?C.filter(l=>`${l.name} ${l.code} ${l.ean_code||""}`.toLowerCase().includes(s)).slice(0,40):C.slice(0,40);p(d),e.style.display="block"}),a.addEventListener("focus",()=>{const s=a.value.trim().toLowerCase(),d=s?C.filter(l=>`${l.name} ${l.code} ${l.ean_code||""}`.toLowerCase().includes(s)).slice(0,40):C.slice(0,40);p(d),e.style.display="block"}),a.addEventListener("keydown",s=>{const d=e.querySelectorAll(".imp-gsr-row");if(s.key==="ArrowDown")s.preventDefault(),o=Math.min(o+1,d.length-1),c(o,d);else if(s.key==="ArrowUp")s.preventDefault(),o=Math.max(o-1,0),c(o,d);else if(s.key==="Enter"){s.preventDefault();const l=o>=0?o:0;window.impGlobalSelectProduct(l)}else s.key==="Escape"&&(e.style.display="none")}),a.addEventListener("blur",()=>setTimeout(()=>{e.style.display="none"},200))}window.impGlobalSelectProduct=function(a){var d;const o=(window.__impGlobalFilteredProds||[])[a];if(!o)return;window.addImpLine(o,null);const p=document.getElementById("imp-prod-search-global"),c=document.getElementById("imp-prod-results-global");p&&(p.value="",p.focus()),c&&(c.style.display="none");const s=(d=document.querySelector("#imp-lines-table"))==null?void 0:d.closest('div[style*="overflow"]');s&&setTimeout(()=>{s.scrollTop=s.scrollHeight},50)},window.impToggleConsolidatedMode(z),m.length&&m.forEach(a=>{const e=C.find(o=>o.id===a.product_id);e&&(a._name=e.name,a._code=e.code),window.addImpLine(e||null,a)}),at(),window.impToggleConsolidatedMode(z),window.impRenderInvoicesTable(),setTimeout(()=>window.impUpdateCurrencyLabel(),100),setTimeout(()=>window.impUpdateTransitAccountInfo(),150),t!=null&&t.tx_fob_id&&setTimeout(()=>{const a=document.getElementById("imp-supplier-search");a&&(a.disabled=!0,a.style.background="#F3F4F6")},120),window.switchImpStageTab=function(a){var p;const e=document.querySelectorAll(".imp-stage-tab-btn"),o=document.querySelectorAll(".imp-stage-panel");if(e.forEach(c=>{c.getAttribute("data-tab")===a?(c.classList.add("active","bg-blue-600","text-white","shadow-sm"),c.classList.remove("text-slate-600","hover:bg-slate-200/60")):(c.classList.remove("active","bg-blue-600","text-white","shadow-sm"),c.classList.add("text-slate-600","hover:bg-slate-200/60"))}),o.forEach(c=>{c.id===`imp-stage-panel-${a}`?c.classList.remove("hidden"):c.classList.add("hidden")}),a==="payments"&&typeof window.renderImportPaymentsView=="function"){const c=((p=document.getElementById("lbl-res-total-cop"))==null?void 0:p.textContent)||"",s=aa(c),d=xe>0?xe:s>0?s:0;window.renderImportPaymentsView(r,d)}},window.viewStageTx=function(a){window.closeModal(),setTimeout(()=>{typeof window.seeTxDetail=="function"?window.seeTxDetail(a):window.showToast("No se encontró el visualizador de transacciones.","error")},300)},window.checkStageAmountChange=function(a){const e=document.getElementById(`imp-${a==="freight"?"freight-cost":a==="insurance"?"insurance-cost":a==="customs"?"gastos-nacionalizacion":a==="local_carrier"?"transporte-nacional":"otros-gastos"}`),o=document.getElementById(`btn-adjust-${a}`);if(!e||!o)return;const p=parseFloat(e.getAttribute("data-original-val")||"0"),c=parseFloat(e.value||"0");Math.abs(c-p)>.001?o.classList.remove("hidden"):o.classList.add("hidden")},window.triggerStageCausacion=async function(a){var e,o,p,c,s,d,l,f,R,E,u,i,x,b,T,I,k,rt,w,Q,_,M,tt,U,X,Y,L;if(!r){window.showToast("Por favor guarda la importación primero como Borrador antes de realizar causaciones.","warning");return}try{let A="",j="",K=0;if(a==="fob"){A=(e=document.getElementById("imp-supplier-id"))==null?void 0:e.value,j=(o=document.getElementById("imp-supplier-invoice-num"))==null?void 0:o.value.trim();const H=parseFloat(((p=document.getElementById("imp-fob-total"))==null?void 0:p.value)||"0"),q=parseFloat(((c=document.getElementById("imp-exchange-rate"))==null?void 0:c.value)||"1");K=H*q}else if(a==="freight"){A=(s=document.getElementById("imp-freight-supplier-id"))==null?void 0:s.value,j=(d=document.getElementById("imp-freight-invoice-num"))==null?void 0:d.value.trim();const H=parseFloat(((l=document.getElementById("imp-freight-cost"))==null?void 0:l.value)||"0"),q=parseFloat((f=document.getElementById("imp-freight-trm"))==null?void 0:f.value)||parseFloat(((R=document.getElementById("imp-exchange-rate"))==null?void 0:R.value)||"1");K=H*q}else if(a==="insurance"){A=(E=document.getElementById("imp-insurance-supplier-id"))==null?void 0:E.value,j=(u=document.getElementById("imp-insurance-invoice-num"))==null?void 0:u.value.trim();const H=parseFloat(((i=document.getElementById("imp-insurance-cost"))==null?void 0:i.value)||"0"),q=parseFloat((x=document.getElementById("imp-insurance-trm"))==null?void 0:x.value)||parseFloat(((b=document.getElementById("imp-exchange-rate"))==null?void 0:b.value)||"1");K=H*q}else if(a==="customs"){A=(T=document.getElementById("imp-customs-supplier-id"))==null?void 0:T.value,j=(I=document.getElementById("imp-customs-invoice-num"))==null?void 0:I.value.trim();const H=parseFloat(((rt=(k=document.getElementById("lbl-res-arancel-cop"))==null?void 0:k.textContent)==null?void 0:rt.replace(/[^0-9.-]+/g,""))||"0")||0,q=parseFloat(((w=document.getElementById("imp-gastos-nacionalizacion"))==null?void 0:w.value)||"0");K=H+q}else if(a==="local_carrier"){A=(Q=document.getElementById("imp-local-carrier-id"))==null?void 0:Q.value,j=(_=document.getElementById("imp-local-carrier-invoice-num"))==null?void 0:_.value.trim();const H=parseFloat(((M=document.getElementById("imp-transporte-nacional"))==null?void 0:M.value)||"0"),q=parseFloat((tt=document.getElementById("imp-local-carrier-trm"))==null?void 0:tt.value)||1;K=H*q}else if(a==="local_other"){A=(U=document.getElementById("imp-local-other-supplier-id"))==null?void 0:U.value,j=(X=document.getElementById("imp-local-other-invoice-num"))==null?void 0:X.value.trim();const H=parseFloat(((Y=document.getElementById("imp-otros-gastos"))==null?void 0:Y.value)||"0"),q=parseFloat((L=document.getElementById("imp-local-other-trm"))==null?void 0:L.value)||1;K=H*q}if(!A)throw new Error("Debes seleccionar un proveedor para esta etapa.");if(!j)throw new Error("Debes ingresar el número de factura/soporte.");if(K<=0)throw new Error("El monto a causar debe ser mayor a cero.");const et=document.getElementById(`btn-causar-${a}`);et&&(et.disabled=!0,et.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>...'),await Oe.postImportStageWithPaymentSchedule({importId:r,stageName:a,supplierId:A,invoiceNum:j,amount:K}),window.showToast("Causación contable y vencimiento en Agenda de Pagos generados exitosamente.","success"),window.closeModal(),setTimeout(()=>{Kt(r,g)},300)}catch(A){window.showToast(A.message,"error");const j=document.getElementById(`btn-causar-${a}`);j&&(j.disabled=!1,j.innerHTML='<i class="fas fa-calculator mr-1"></i> Causar')}},window.triggerStageAdjustment=async function(a){var e,o,p,c,s,d,l,f,R,E,u;if(r)try{const i=document.getElementById(`imp-${a==="freight"?"freight-cost":a==="insurance"?"insurance-cost":a==="customs"?"gastos-nacionalizacion":a==="local_carrier"?"transporte-nacional":"otros-gastos"}`);if(!i)return;const x=parseFloat(i.getAttribute("data-original-val")||"0"),b=parseFloat(i.value||"0"),T=parseFloat(((e=document.getElementById("imp-exchange-rate"))==null?void 0:e.value)||"1");let I=0,k="";if(a==="fob")k=(o=document.getElementById("imp-supplier-invoice-num"))==null?void 0:o.value.trim(),I=(b-x)*T;else if(a==="freight"){k=(p=document.getElementById("imp-freight-invoice-num"))==null?void 0:p.value.trim();const Q=parseFloat((c=document.getElementById("imp-freight-trm"))==null?void 0:c.value)||T;I=(b-x)*Q}else if(a==="insurance"){k=(s=document.getElementById("imp-insurance-invoice-num"))==null?void 0:s.value.trim();const Q=parseFloat((d=document.getElementById("imp-insurance-trm"))==null?void 0:d.value)||T;I=(b-x)*Q}else if(a==="customs")k=(l=document.getElementById("imp-customs-invoice-num"))==null?void 0:l.value.trim(),I=b-x;else if(a==="local_carrier"){k=(f=document.getElementById("imp-local-carrier-invoice-num"))==null?void 0:f.value.trim();const Q=parseFloat((R=document.getElementById("imp-local-carrier-trm"))==null?void 0:R.value)||1;I=(b-x)*Q}else if(a==="local_other"){k=(E=document.getElementById("imp-local-other-invoice-num"))==null?void 0:E.value.trim();const Q=parseFloat((u=document.getElementById("imp-local-other-trm"))==null?void 0:u.value)||1;I=(b-x)*Q}if(Math.abs(I)<.01)throw new Error("No hay variación en el monto para realizar ajuste.");const rt=await Ga({title:"Nota de Ajuste Contable",message:`Estás ajustando contablemente esta etapa por una diferencia de ${window.fmt(I)}. Por favor ingresa el motivo del ajuste:`,placeholder:"Ej: Ajuste por diferencia en TRM o flete definitivo...",confirmLabel:"Registrar Ajuste"});if(rt===null)return;if(!rt.trim())throw new Error("Debes ingresar un motivo para el ajuste contable.");const w=document.getElementById(`btn-adjust-${a}`);w&&(w.disabled=!0,w.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>...'),await window.API.postImportAdjustment(r,a,I,k,rt),window.showToast("Nota de ajuste contable generada exitosamente.","success"),window.closeModal(),setTimeout(()=>{Kt(r,g)},300)}catch(i){window.showToast(i.message,"error");const x=document.getElementById(`btn-adjust-${a}`);x&&(x.disabled=!1,x.innerHTML='<i class="fas fa-pen-nib mr-1"></i> Ajustar')}};let ft=!1;(yt=document.getElementById("btn-save-import"))==null||yt.addEventListener("click",async()=>{var e,o,p,c,s,d,l,f,R,E,u,i,x,b,T,I,k,rt,w,Q,_,M,tt,U,X,Y,L,A,j,K,et,H,q,V;if(ft)return;ft=!0;const a=document.getElementById("btn-save-import");a&&(a.disabled=!0,a.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Guardando...');try{const lt=((e=document.getElementById("imp-is-consolidated"))==null?void 0:e.checked)||!1,vt=((o=document.getElementById("imp-supplier-id"))==null?void 0:o.value)||((p=v[0])==null?void 0:p.supplier_id)||((c=v[0])==null?void 0:c.third_party_id)||null,_t=((s=document.getElementById("imp-status"))==null?void 0:s.value)||"planeacion",It=((d=document.getElementById("imp-incoterm"))==null?void 0:d.value)||"",wt=((l=document.getElementById("imp-currency"))==null?void 0:l.value)||"USD",Tt=parseFloat(((f=document.getElementById("imp-exchange-rate"))==null?void 0:f.value)||"1"),kt=((R=document.getElementById("imp-bl-awb"))==null?void 0:R.value.trim())||"",$t=((E=document.getElementById("imp-transport-type"))==null?void 0:E.value)||"",Ut=((u=document.getElementById("imp-estimated-arrival"))==null?void 0:u.value)||"",ee=((i=document.getElementById("imp-notes"))==null?void 0:i.value.trim())||"",Vt=h.freight||[],Gt=h.insurance||[],Jt=h.customs||[],Yt=h.local_carrier||[],Zt=h.local_other||[],Rt=h.bank_fees||[],zt=Vt.reduce((y,Z)=>y+(Z.amount||0),0),re=Gt.reduce((y,Z)=>y+(Z.amount||0),0),le=Jt.reduce((y,Z)=>y+(Z.amount||0),0),he=Yt.reduce((y,Z)=>y+(Z.amount||0),0),sa=Zt.reduce((y,Z)=>y+(Z.amount||0),0),ye=Rt.reduce((y,Z)=>y+(Z.amount||0),0),De=((x=Vt[0])==null?void 0:x.supplier_id)||null,Re=((b=Gt[0])==null?void 0:b.supplier_id)||null,je=((T=Jt[0])==null?void 0:T.supplier_id)||null,qe=((I=Yt[0])==null?void 0:I.supplier_id)||null,Ue=((k=Zt[0])==null?void 0:k.supplier_id)||null,ze=((rt=Rt[0])==null?void 0:rt.supplier_id)||null,Ie=((w=document.getElementById("imp-supplier-invoice-num"))==null?void 0:w.value.trim())||"",Ve=Vt.map(y=>y.invoice_num).filter(Boolean).join(", ")||"",Pe=Gt.map(y=>y.invoice_num).filter(Boolean).join(", ")||"",Ge=Jt.map(y=>y.invoice_num).filter(Boolean).join(", ")||"",He=Yt.map(y=>y.invoice_num).filter(Boolean).join(", ")||"",We=Zt.map(y=>y.invoice_num).filter(Boolean).join(", ")||"",Qe=Rt.map(y=>y.invoice_num).filter(Boolean).join(", ")||"",W=((Q=document.getElementById("imp-vuce-registro"))==null?void 0:Q.value.trim())||"",J=((_=document.getElementById("imp-modalidad-importacion"))==null?void 0:_.value)||"",Ct=((M=document.getElementById("imp-canal-inspeccion"))==null?void 0:M.value)||"",Pt=((tt=document.getElementById("imp-proration-method"))==null?void 0:tt.value)||"FOB_VALUE",St=((U=document.getElementById("imp-dian-declaracion"))==null?void 0:U.value.trim())||"",Et=((X=document.getElementById("imp-dian-declaracion-date"))==null?void 0:X.value)||"",Ft=((Y=document.getElementById("imp-dian-levante-date"))==null?void 0:Y.value)||"",Nt=parseFloat((L=document.getElementById("imp-dian-trm"))==null?void 0:L.value)||0;if(!lt&&!vt)throw new Error("Por favor selecciona un proveedor internacional.");if(lt&&!v.length)throw new Error("En modo consolidado debes registrar al menos una factura comercial de proveedor.");if(Tt<=0)throw new Error("La tasa de cambio debe ser un número positivo.");const Xt=((A=Vt[0])==null?void 0:A.trm)||Tt,dt=((j=Gt[0])==null?void 0:j.trm)||Tt,ht=((K=Jt[0])==null?void 0:K.trm)||Tt,jt=((et=Yt[0])==null?void 0:et.trm)||1,Ot=((H=Zt[0])==null?void 0:H.trm)||1,At=((q=Rt[0])==null?void 0:q.trm)||1,Ht=Rt.reduce((y,Z)=>y+(Z.amount||0)*(Z.trm||1),0);let Wt=Vt.reduce((y,Z)=>y+(Z.amount||0)*(Z.trm||1),0)+Gt.reduce((y,Z)=>y+(Z.amount||0)*(Z.trm||1),0),ae=Jt.reduce((y,Z)=>y+(Z.amount||0)*(Z.trm||1),0)+Yt.reduce((y,Z)=>y+(Z.amount||0)*(Z.trm||1),0)+Zt.reduce((y,Z)=>y+(Z.amount||0)*(Z.trm||1),0)+Ht,se=Wt+ae;if(n){const y=qt=>(P||[]).filter(Qt=>Qt.import_concept===qt).reduce((Qt,be)=>Qt+(Number(be.debit||0)-Number(be.credit||0)),0),Z=y("freight"),xt=y("insurance"),Lt=y("customs"),Dt=y("local_carrier"),Bt=y("local_other"),gt=y("bank_fees");Wt=Z+xt,ae=Lt+Dt+Bt+gt,se=Wt+ae}const Mt=[],pe=document.querySelectorAll("#imp-lines-body tr");let te=0,ge=0,me=0;if(pe.forEach((y,Z)=>{var ca,pa,ma,ua,ba,fa,xa,ga,wa,va,ha,ya,_a,$a,Ca,Ea,Ia,Pa,Ta,Fa;const xt=y.id.split("-").pop(),Lt=y.getAttribute("data-lineid")||null,Dt=(ca=document.getElementById(`impl-prod-id-${xt}`))==null?void 0:ca.value,Bt=parseFloat(((pa=document.getElementById(`impl-qty-${xt}`))==null?void 0:pa.value)||"0"),gt=parseFloat(((ma=document.getElementById(`impl-price-${xt}`))==null?void 0:ma.value)||"0"),qt=parseFloat(((ua=document.getElementById(`impl-arancel-${xt}`))==null?void 0:ua.value)||"0"),Qt=parseFloat(((ba=document.getElementById(`impl-iva-${xt}`))==null?void 0:ba.value)||"0"),be=((fa=document.getElementById(`impl-manifest-num-${xt}`))==null?void 0:fa.value.trim())||null,Ae=((xa=document.getElementById(`impl-pais-origen-${xt}`))==null?void 0:xa.value.trim())||null,Ze=((ga=document.getElementById(`impl-cert-origen-${xt}`))==null?void 0:ga.value.trim())||null,ta=((wa=document.getElementById(`impl-pos-arancel-${xt}`))==null?void 0:wa.value.trim())||null,ve=parseFloat(((va=document.getElementById(`impl-peso-neto-${xt}`))==null?void 0:va.value)||"0"),$e=parseFloat(((ha=document.getElementById(`impl-peso-bruto-${xt}`))==null?void 0:ha.value)||"0"),Be=parseFloat(((ya=document.getElementById(`impl-largo-cm-${xt}`))==null?void 0:ya.value)||"0"),ke=parseFloat(((_a=document.getElementById(`impl-ancho-cm-${xt}`))==null?void 0:_a.value)||"0"),Se=parseFloat((($a=document.getElementById(`impl-alto-cm-${xt}`))==null?void 0:$a.value)||"0"),La=((Ca=document.getElementById(`impl-lot-${xt}`))==null?void 0:Ca.value.trim())||null,Da=((Ea=document.getElementById(`impl-mfg-${xt}`))==null?void 0:Ea.value)||null,Ra=((Ia=document.getElementById(`impl-exp-${xt}`))==null?void 0:Ia.value)||null,de=((Pa=document.getElementById(`impl-invoice-${xt}`))==null?void 0:Pa.value)||null;let ra=((Ta=document.getElementById(`impl-supplier-${xt}`))==null?void 0:Ta.value)||vt;if(de){const Ce=v.find(qa=>qa.id===de);Ce&&(ra=Ce.supplier_id||Ce.third_party_id)}if(!Dt)throw new Error(`Por favor selecciona un producto válido en la línea ${Z+1}.`);if(Bt<=0)throw new Error(`La cantidad debe ser mayor a cero en la línea ${Z+1}.`);if(gt<0)throw new Error(`El precio FOB no puede ser negativo en la línea ${Z+1}.`);const ce=C.find(Ce=>Ce.id===Dt);if($e>0&&ve>$e)throw new Error(`Inconsistencia física en la línea ${Z+1} ("${(ce==null?void 0:ce.name)||"Producto"}"): el Peso Neto (${ve.toFixed(2)} Kg) no puede ser mayor que el Peso Bruto (${$e.toFixed(2)} Kg). Corrige los valores en "Pesos/Medidas".`);if((ce?ce.type==="BIEN":!1)&&(ve<=0||$e<=0||Be<=0||ke<=0||Se<=0)&&(_t==="recibido"||_t==="nacionalizacion"))throw new Error(`El producto "${(ce==null?void 0:ce.name)||"Físico"}" (línea ${Z+1}) requiere peso y dimensiones mayores a cero para finalizar o nacionalizar. Puedes ajustarlos con el botón "Pesos/Medidas".`);const ja=Bt*gt*Tt,la=parseFloat(((Fa=document.getElementById(`impl-cbm-${xt}`))==null?void 0:Fa.value)||"0"),da=la>0?la:Be>0&&ke>0&&Se>0&&Bt>0?Be*ke*Se*Bt/1e6:0;te+=Bt*gt,me+=da,Mt.push({id:Lt,product_id:Dt,qty:Bt,fob_price:gt,arancel_rate:qt,iva_rate:Qt,manifest_number:be,pais_origen:Ae,certificado_origen_num:Ze,posicion_arancelaria:ta,peso_neto_total:ve,peso_bruto_total:$e,largo_cm:Be,ancho_cm:ke,alto_cm:Se,cubic_meters_total:da,lineFOBCop:ja,supplier_id:ra,import_invoice_id:de&&!de.startsWith("temp-")?de:null,_temp_invoice_id:de&&de.startsWith("temp-")?de:null,_lot_number_fallback:La,_mfg_date_fallback:Da,_exp_date_fallback:Ra,_row_idx:xt})}),!Mt.length)throw new Error("La importación debe tener al menos un producto.");const Te=n?(P||[]).filter(y=>y.import_concept==="fob").reduce((y,Z)=>y+(Number(Z.debit||0)-Number(Z.credit||0)),0):0,Xe=n&&Te>0?Te:te*Tt,na=Mt.reduce((y,Z)=>y+(Z.peso_bruto_total||0),0),Ke=n?(P||[]).find(y=>y.import_concept==="fob"):null,bo=Number(Ke==null?void 0:Ke.import_trm)||Tt||1;Mt.forEach(y=>{let Z=0;if(Pt==="GROSS_WEIGHT"&&na>0?Z=(y.peso_bruto_total||0)/na:Pt==="CUBIC_VOLUME"&&me>0?Z=(y.cubic_meters_total||0)/me:te>0&&(Z=y.qty*y.fob_price/te),n&&Xe>0){const Lt=te>0?y.qty*y.fob_price/te:1/Mt.length;y.lineFOBCop=Xe*Lt}y.prorated_cost=Z*se,y.arancel_amount=n?0:y.lineFOBCop*(y.arancel_rate/100),y.iva_amount=y.lineFOBCop*(y.iva_rate/100);const xt=y.lineFOBCop+y.prorated_cost+y.arancel_amount;y.unit_cost_cop=y.qty>0?xt/y.qty:0,y.total_cop=xt,ge+=y.arancel_amount,delete y.lineFOBCop});const Oa=Xe+se+ge,ia=ot.map(y=>({type:String(y.type||"40HC"),qty:Math.max(0,Number(y.qty)||0)})).filter(y=>y.qty>0),Ma=ia.reduce((y,Z)=>y+Z.qty,0),Je={is_consolidated:lt,supplier_id:vt,status:_t,incoterm:It,currency:wt,exchange_rate:Tt,bl_awb:kt,transport_type:$t,estimated_arrival:Ut,notes:ee,containers_detail:JSON.stringify(ia),containers_total:Ma,fob_total:te,arancel_total:ge,total_gastos_cif:Wt,total_gastos_locales:ae,total:Oa,stage_expenses:JSON.stringify(h),supplier_invoice_num:Ie,vuce_registro_num:W,modalidad_importacion:J,canal_inspeccion:Ct,proration_method:Pt,dian_declaracion_num:St,dian_declaracion_date:Et,dian_levante_date:Ft,dian_trm:Nt},we=(V=document.getElementById("imp-number"))==null?void 0:V.value.trim();if(!we)throw new Error("Por favor ingresa un número de importación.");if(!r||t&&t.number!==we){const y=await window.pb.list("imports",{filter:`number="${window.pb.escapeFilterValue(we)}"`});if(y.items&&y.items.length)throw new Error(`El número de importación "${we}" ya se encuentra registrado. Por favor utiliza un número diferente.`)}await window.API.getImportTransitAccount(we),Je.number=we;let _e=null;r?_e=await window.API.updateImport(r,Je,Mt,ie):_e=await window.API.createImport(Je,Mt,ie);const ne=r||(_e==null?void 0:_e.id);if(document.querySelectorAll(".line-inv-dist-field").forEach(y=>{const Z=y.getAttribute("data-invid"),xt=v.find(Lt=>Lt.id===Z);xt&&(xt.cost_distribution_pct=parseFloat(y.value)||0)}),v.length){const y=await window.API.getImportLines(ne);for(const Z of v){const xt={import_id:ne,supplier_id:Z.supplier_id||Z.third_party_id,invoice_number:Z.invoice_number,invoice_date:Z.invoice_date||null,payment_due_date:Z.payment_due_date||Z.due_date||null,currency:Z.currency||wt,exchange_rate:Z.exchange_rate||Tt,fob_amount:Z._computed_fob??Z.fob_amount??0,cost_distribution_pct:Number(Z.cost_distribution_pct)||0,notes:Z.notes||""};if(Z.id&&!Z.id.startsWith("temp-"))await window.API.updateImportInvoice(Z.id,xt,Z._newFile);else{const Lt=Z.id,Dt=await window.API.createImportInvoice(ne,xt,Z._newFile);Z.id=Dt.id;for(let Bt=0;Bt<Mt.length;Bt++)if(Mt[Bt]._temp_invoice_id===Lt){const qt=y.find(Qt=>Qt.line_order===Bt+1)||y[Bt];qt&&await window.pb.update("import_lines",qt.id,{import_invoice_id:Dt.id,supplier_id:xt.supplier_id})}}}}const ue=await window.API.getImportLines(ne),Fe=[];Mt.forEach((y,Z)=>{const xt=y._row_idx!==void 0?y._row_idx:Z,Lt=ue.find(gt=>gt.line_order===xt+1)||ue.find(gt=>gt.id===y.id)||ue.find(gt=>gt.product_id===y.product_id),Dt=(Lt==null?void 0:Lt.id)||y.id||null;(S[xt]||(y.id?S[y.id]:null)||(Dt?S[Dt]:null)||(y.product_id?S[y.product_id]:null)||[]).forEach(gt=>{const qt=Number(gt.pallet_qty)||1,Qt=Number(gt.boxes_per_pallet)||1,be=Number(gt.units_per_box)||1,Ae=qt*Qt,Ze=Ae*be,ta=Number(gt.height_cm)||120,ve=gt.pallet_type==="EUROPALLET_120x80"?"EURO_120x80":gt.pallet_type||"ESTANDAR_120x100";Fe.push({import_id:ne,product_id:y.product_id,import_line_id:Dt,pallet_qty:qt,boxes_per_pallet:Qt,units_per_box:be,total_boxes:Ae,total_units:Ze,pallet_type:ve,height_cm:ta,gross_weight_kg:Number(gt.gross_weight_kg)||0,lot_number:gt.lot_number||y.lot_number||null})})}),Fe.length&&(await window.API.saveImportPalletConfigs(ne,Fe),await window.API.syncImportLinesToProducts(ue,Fe,!1));const Ye=[];Mt.forEach((y,Z)=>{const xt=y._row_idx!==void 0?y._row_idx:Z,Lt=ue.find(gt=>gt.line_order===xt+1)||ue.find(gt=>gt.id===y.id)||ue.find(gt=>gt.product_id===y.product_id),Dt=(Lt==null?void 0:Lt.id)||y.id||null,Bt=B[xt]||(y.id?B[y.id]:null)||(Dt?B[Dt]:null)||(y.product_id?B[y.product_id]:null)||[];if(Bt.length)Bt.forEach(gt=>{const qt=String(gt.lot_number||"").trim(),Qt=Number(gt.qty)||0;qt&&Qt>0&&Ye.push({import_id:ne,product_id:y.product_id,import_line_id:Dt,lot_number:qt,qty:Qt,manufacturing_date:gt.manufacturing_date||"",expiry_date:gt.expiry_date||"",notes:gt.notes||""})});else if(y._lot_number_fallback){const gt=String(y._lot_number_fallback||"").trim(),qt=Number(y.qty)||0;gt&&qt>0&&Ye.push({import_id:ne,product_id:y.product_id,import_line_id:Dt,lot_number:gt,qty:qt,manufacturing_date:y._mfg_date_fallback||"",expiry_date:y._exp_date_fallback||"",notes:""})}}),await window.API.saveImportLotConfigs(ne,Ye),window.showToast(r?"Importación actualizada correctamente.":"Importación guardada correctamente.","success"),closeModal(),g&&g()}catch(lt){const vt=lt.message.includes("requiere peso y dimensiones")||lt.message.includes("debe tener registrados");window.showToast(lt.message,vt?"warning":"error"),a&&(a.disabled=!1,a.innerHTML='<i class="fas fa-floppy-disk"></i> Guardar Borrador')}finally{ft=!1}})}async function Qa(r){var g,t,m,v,S,B,D,C,N,$,P;try{const[n,F,G,h,ot,z,ct,mt,pt]=await Promise.all([window.pb.get("imports",r,{expand:"supplier_id,user_id,tx_fob_id,tx_freight_id,tx_insurance_id,tx_customs_id,tx_local_carrier_id,tx_local_other_id,tx_bank_fees_id,bank_fees_supplier_id"}),window.API.getImportLines(r),window.API.getImportInvoices(r).catch(()=>[]),window.API.getImportPalletConfigs(r).catch(()=>[]),window.API.getInventoryPallets(r).catch(()=>[]),window.API.getImportLotConfigs(r).catch(()=>[]),window.API.getImportTxLines(r).catch(()=>[]),window.API.getImportPayments(r).catch(()=>[]),window.API.getImportConfig().catch(()=>({costing:{mode:"direct"}}))]),bt=((g=pt==null?void 0:pt.costing)==null?void 0:g.mode)==="inverse",it=Ba[n.status]||{label:n.status,badge:"badge-gray"},O=(t=n.expand)==null?void 0:t.supplier_id,st=(m=n.expand)==null?void 0:m.user_id,nt=((v=Ee.find(u=>u.value===n.transport_type))==null?void 0:v.label)||n.transport_type||"—",at=(u,i)=>{const x=(ct||[]).filter(b=>b.import_concept===u&&b.import_concept!=="capitalization"&&b.import_concept!=="payment");if(x.length>0){const b=x.reduce((T,I)=>T+(Number(I.debit||0)-Number(I.credit||0)),0);if(b>0)return b}if(n.stage_expenses){const T=(Array.isArray(n.stage_expenses[u])?n.stage_expenses[u]:n.stage_expenses[u]?[n.stage_expenses[u]]:[]).reduce((I,k)=>I+Number(k.amount||k.cost||0)*Number(k.trm||1),0);if(T>0)return T}return i},ft=(F||[]).reduce((u,i)=>u+Number(i.qty||0)*Number(i.fob_price||0)*Number(n.exchange_rate||1),0),ut=at("fob",ft||(n.fob_total||0)*(n.exchange_rate||1)),yt=at("freight",(n.freight_cost||0)*(n.freight_trm||n.freight_exchange_rate||n.exchange_rate||1)),a=at("insurance",(n.insurance_cost||0)*(n.insurance_trm||n.insurance_exchange_rate||n.exchange_rate||1)),e=(F||[]).reduce((u,i)=>{const x=Number(i.qty||0)*Number(i.fob_price||0)*Number(n.exchange_rate||1);return u+x*(Number(i.arancel_rate||0)/100)},0),o=bt?0:at("arancel",n.arancel_total||0),p=at("customs",n.gastos_nacionalizacion||0),c=at("local_carrier",(n.transporte_nacional||0)*(n.local_carrier_trm||1)),s=at("local_other",(n.otros_gastos||0)*(n.local_other_trm||1)),d=at("bank_fees",(n.bank_fees_cost||0)*(n.bank_fees_trm||1)),l=n.total&&n.total>0?n.total:ut+yt+a+o+p+c+s+d,f=(u,i,x="",b="")=>{const T=new Map;i&&i.id&&T.set(i.id,i),b&&(ct||[]).filter(k=>{var rt;return k.import_concept===b&&((rt=k.expand)==null?void 0:rt.tx_id)}).forEach(k=>{T.set(k.expand.tx_id.id,k.expand.tx_id)});const I=Array.from(T.values());return I.length===0?`<div class="flex justify-between items-center text-[10px]"><span>${u}${x?` <span class="text-amber-700 font-mono">(${x})</span>`:""}:</span> <span class="text-gray-400 italic">No causado</span></div>`:`
        <div class="flex justify-between items-center text-[10px]">
          <span>${u}${x?` <span class="text-amber-700 font-mono">(${x})</span>`:""}:</span>
          <div class="flex flex-wrap gap-1 items-center justify-end">
            ${I.map(k=>`
              <button onclick="closeModal(); window.viewStageTx('${k.id}')" class="text-blue-600 font-bold hover:underline font-mono" title="${window.esc(k.description||"")}">
                ${k.number||"Ver Asiento"}
              </button>
            `).join(", ")}
          </div>
        </div>
      `},R=`
      <div class="space-y-6 text-sm" style="color:#374151">
        
        <!-- Header de la Importación -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl" style="background:#F4F8FF;border:1px solid #DBEAFE">
          <div>
            <div class="text-xs text-gray-500 uppercase font-bold">Consecutivo</div>
            <div class="text-base font-extrabold text-blue-900 flex items-center gap-2">
              <span>${window.esc(n.number)}</span>
              ${n.is_consolidated?'<span class="badge badge-blue text-[10px] py-0 px-1.5">Consolidada</span>':""}
            </div>
          </div>
          <div>
            <div class="text-xs text-gray-500 uppercase font-bold">Estado</div>
            <div class="mt-1"><span class="badge ${it.badge}">${it.label}</span></div>
          </div>
          <div>
            <div class="text-xs text-gray-500 uppercase font-bold">${n.is_consolidated?"Agente / Forwarder":"Proveedor"}</div>
            <div class="text-sm font-semibold">${O?window.esc(O.name):n.is_consolidated?"Múltiples Proveedores":"—"}</div>
          </div>
          <div>
            <div class="text-xs text-gray-500 uppercase font-bold">Fecha Registro</div>
            <div class="text-sm font-semibold">${window.esc(n.date_created)}</div>
          </div>
        </div>

        <!-- Facturas Comerciales de Proveedores Consolidados (si aplica) -->
        ${n.is_consolidated&&G.length?`
          <div class="p-4 rounded-xl border" style="background:#F0F7FF;border-color:#BFDBFE">
            <h4 class="font-bold mb-2 text-xs uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
              <i class="fas fa-file-invoice-dollar text-blue-600"></i> Facturas Comerciales de Proveedores Internacionales (${G.length})
            </h4>
            <div class="overflow-x-auto bg-white rounded-lg border border-blue-100">
              <table class="w-full text-xs text-left">
                <thead class="bg-blue-50/70 text-blue-900 font-semibold border-b border-blue-200">
                  <tr>
                    <th class="py-2 px-3">Proveedor Exterior</th>
                    <th class="py-2 px-3">Factura Nro.</th>
                    <th class="py-2 px-3">Fecha Emisión</th>
                    <th class="py-2 px-3">Vencimiento (Agenda)</th>
                    <th class="py-2 px-3 text-right">Monto FOB USD</th>
                    <th class="py-2 px-3 text-right">Monto FOB COP</th>
                    <th class="py-2 px-3 text-right bg-amber-50/70 border-x border-amber-200" style="width:110px">% Dist. Costo</th>
                    <th class="py-2 px-3 text-center">Estado Contable</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  ${G.map(u=>{var k,rt,w,Q;const i=((rt=(k=u.expand)==null?void 0:k.supplier_id)==null?void 0:rt.name)||((Q=(w=u.expand)==null?void 0:w.third_party_id)==null?void 0:Q.name)||"Proveedor Extranjero",x=u.payment_due_date||u.due_date||"—",b=u.fob_amount||0,T=b*(u.exchange_rate||n.exchange_rate),I=!!u.tx_fob_id;return`
                      <tr>
                        <td class="py-2 px-3 font-semibold text-slate-800">${window.esc(i)}</td>
                        <td class="py-2 px-3 font-mono font-bold text-blue-900">${window.esc(u.invoice_number)}</td>
                        <td class="py-2 px-3 text-slate-600">${window.esc(u.invoice_date||"—")}</td>
                        <td class="py-2 px-3 font-bold text-amber-700">${window.esc(x)}</td>
                        <td class="py-2 px-3 text-right font-mono font-bold text-slate-800">${window.fmtN(b)} ${u.currency||n.currency}</td>
                        <td class="py-2 px-3 text-right font-mono text-slate-600">${window.fmt(T)}</td>
                        <td class="py-2 px-3 text-right font-mono font-bold text-amber-900 bg-amber-50/30 border-x border-amber-200">
                          ${u.cost_distribution_pct?`${u.cost_distribution_pct}%`:"—"}
                        </td>
                        <td class="py-2 px-3 text-center">
                          ${I?`
                            <button onclick="closeModal(); window.viewStageTx('${u.tx_fob_id}')" class="badge badge-emerald text-[11px] font-bold hover:underline cursor-pointer border-0">
                              <i class="fas fa-receipt mr-1"></i> Asiento
                            </button>
                          `:'<span class="badge badge-slate text-[11px]">⏳ Pendiente</span>'}
                        </td>
                      </tr>
                    `}).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `:""}

        <!-- Bloque Logístico, Aduanero y Contabilidad -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="p-4 rounded-xl border col-span-1" style="background:#fff;border-color:#E5E7EB">
            <h4 class="font-bold mb-3" style="color:#0D2137"><i class="fas fa-truck mr-1 text-blue-700"></i> Datos Logísticos</h4>
            <div class="space-y-1.5 text-xs">
              <div class="flex justify-between"><span>Incoterm:</span> <span class="font-semibold">${window.esc(n.incoterm||"—")}</span></div>
              <div class="flex justify-between"><span>Guía B/L o AWB:</span> <span class="font-mono font-semibold">${window.esc(n.bl_awb||"—")}</span></div>
              <div class="flex justify-between"><span>Medio Transporte:</span> <span class="font-semibold">${nt}</span></div>
              <div class="flex justify-between"><span>Fecha Arribo (ETA):</span> <span class="font-semibold text-blue-700">${window.esc(n.estimated_arrival||"—")}</span></div>
              ${(()=>{let u=[];try{u=typeof n.containers_detail=="string"?JSON.parse(n.containers_detail):n.containers_detail||[]}catch{u=[]}if(!Array.isArray(u)||!u.length)return"";const i=u.filter(x=>Number(x.qty)>0).map(x=>{const b=ea.find(T=>T.code===x.type);return`<span class="badge badge-blue text-[10px] font-mono">${x.qty} × ${window.esc(b?b.code:x.type)}</span>`}).join(" ");return`<div class="flex justify-between items-start gap-2 pt-1"><span>Contenedores (${n.containers_total||u.reduce((x,b)=>x+(Number(b.qty)||0),0)}):</span> <span class="flex flex-wrap gap-1 justify-end">${i}</span></div>`})()}
              <div class="flex justify-between items-center mt-2 pt-2 border-t border-gray-100 font-semibold">
                <span>Documento B/L:</span>
                ${n.bl_document?`
                  <a href="${window.PB_URL}/api/files/imports/${n.id}/${n.bl_document}${window.pb.authToken?"?token="+window.pb.authToken:""}" target="_blank" class="btn btn-outline btn-xs text-blue-700 font-bold flex items-center gap-1">
                    <i class="fas fa-file-pdf"></i> Descargar B/L
                  </a>
                `:'<span class="text-gray-400">Sin archivo adjunto</span>'}
              </div>
            </div>
          </div>

          <div class="p-4 rounded-xl border col-span-1" style="background:#fff;border-color:#E5E7EB">
            <h4 class="font-bold mb-3" style="color:#0D2137"><i class="fas fa-scale-balanced mr-1 text-blue-700"></i> Aduanas y VUCE</h4>
            <div class="space-y-1.5 text-xs">
              <div class="flex justify-between"><span>VUCE Licencia:</span> <span class="font-mono font-semibold">${window.esc(n.vuce_registro_num||"—")}</span></div>
              <div class="flex justify-between"><span>Modalidad:</span> <span class="font-semibold">${window.esc(n.modalidad_importacion||"—")}</span></div>
              <div class="flex justify-between"><span>Canal:</span> <span class="font-semibold">${n.canal_inspeccion?n.canal_inspeccion==="AUTOMATICO"?"🟢 Automático":n.canal_inspeccion==="DOCUMENTAL"?"🟡 Documental":n.canal_inspeccion==="FISICO"?"🔴 Físico":"🔵 No Intrusivo":"—"}</span></div>
              <div class="flex justify-between"><span>Declaración Nro:</span> <span class="font-mono font-semibold">${window.esc(n.dian_declaracion_num||"—")}</span></div>
              <div class="flex justify-between"><span>Levante Fecha:</span> <span class="font-semibold text-green-700">${window.esc(n.dian_levante_date||"—")}</span></div>
              <div class="flex justify-between"><span>TRM DIAN:</span> <span class="font-semibold">${n.dian_trm?window.fmt(n.dian_trm).replace("COP","")+" COP":"—"}</span></div>
              <div class="flex justify-between"><span>Prorrateo:</span> <span class="font-semibold text-blue-700">${n.proration_method==="GROSS_WEIGHT"?"Peso Bruto":n.proration_method==="CUBIC_VOLUME"?"Cubicaje":"Valor FOB"}</span></div>
            </div>
          </div>

          <div class="p-4 rounded-xl border col-span-1 md:col-span-2 flex flex-col justify-between" style="background:#fff;border-color:#E5E7EB">
            <h4 class="font-bold mb-3" style="color:#0D2137"><i class="fas fa-receipt mr-1 text-blue-700"></i> Integración y Causaciones Contables</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
              <div class="space-y-1.5 text-xs">
                <div class="flex justify-between"><span>Moneda de Compra:</span> <span class="font-semibold">${window.esc(n.currency)}</span></div>
                <div class="flex justify-between"><span>Tasa de Cambio (TRM):</span> <span class="font-semibold">${window.fmt(n.exchange_rate).replace("COP","")} COP</span></div>
                <div class="flex justify-between"><span>Registrado Por:</span> <span class="font-semibold">${st?window.esc(st.full_name):"—"}</span></div>
                <div class="flex justify-between items-center mt-2 pt-2 border-t border-gray-100 font-semibold text-gray-700">
                  <span>Estado Contable:</span>
                  ${n.status==="recibido"?`
                    <span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i> Capitalizado en Bodega</span>
                  `:`
                    <span class="badge badge-orange"><i class="fas fa-clock mr-1"></i> Tránsito / Pendiente</span>
                  `}
                </div>
                ${n.reopened_count>0?`
                  <div class="flex justify-between items-center text-[11px] text-amber-800 pt-1">
                    <span>Reaperturas:</span>
                    <span class="badge badge-amber text-[10px] font-bold" title="${window.esc(n.reopened_reason||"")}">
                      <i class="fas fa-rotate-left mr-1"></i> ${n.reopened_count} vez(ces)
                    </span>
                  </div>
                `:""}
              </div>
              <div class="space-y-1 text-xs border-l pl-4 border-gray-100">
                <div class="font-bold text-gray-500 uppercase text-[10px] tracking-wider mb-1">Causaciones por Etapa</div>
                ${f("FOB Mercancía",(S=n.expand)==null?void 0:S.tx_fob_id,`TRM ${window.fmt(n.exchange_rate).replace("COP","")}`,"fob")}
                ${f("Flete Internacional",(B=n.expand)==null?void 0:B.tx_freight_id,`TRM ${window.fmt(n.freight_trm||n.freight_exchange_rate||n.exchange_rate).replace("COP","")}`,"freight")}
                ${f("Seguro Internacional",(D=n.expand)==null?void 0:D.tx_insurance_id,`TRM ${window.fmt(n.insurance_trm||n.insurance_exchange_rate||n.exchange_rate).replace("COP","")}`,"insurance")}
                ${f("Aduanas / DIAN",(C=n.expand)==null?void 0:C.tx_customs_id,n.customs_trm||n.dian_trm?`TRM ${window.fmt(n.customs_trm||n.dian_trm).replace("COP","")}`:"","customs")}
                ${f("Transporte Local",(N=n.expand)==null?void 0:N.tx_local_carrier_id,n.local_carrier_trm&&n.local_carrier_trm!==1?`TRM ${window.fmt(n.local_carrier_trm).replace("COP","")}`:"COP","local_carrier")}
                ${f("Otros Gastos",($=n.expand)==null?void 0:$.tx_local_other_id,n.local_other_trm&&n.local_other_trm!==1?`TRM ${window.fmt(n.local_other_trm).replace("COP","")}`:"COP","local_other")}
                ${f("Gastos Bancarios",(P=n.expand)==null?void 0:P.tx_bank_fees_id,n.bank_fees_trm&&n.bank_fees_trm!==1?`TRM ${window.fmt(n.bank_fees_trm).replace("COP","")}`:"COP","bank_fees")}
              </div>
            </div>
          </div>
        </div>

        <!-- Tabla de Artículos con Lotes y Palletizado -->
        <div class="border rounded-xl overflow-hidden" style="border-color:#E5E7EB">
          <div class="px-4 py-2 flex items-center justify-between" style="background:#F9FAFB;border-bottom:1px solid #E5E7EB">
            <span class="text-sm font-semibold" style="color:#0D2137"><i class="fas fa-boxes-packing mr-1 text-blue-700"></i> Detalle de Mercancía y Hoja de Costos</span>
            <span class="text-xs text-gray-500">${F.length} líneas registradas</span>
          </div>
          <div style="overflow-x:auto">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="min-width:240px">Producto & Especificaciones</th>
                  ${n.is_consolidated?'<th style="min-width:160px">Proveedor Exterior</th>':""}
                  <th class="text-right">Cant.</th>
                  <th class="text-right">FOB (${n.currency})</th>
                  <th class="text-right">Arancel %</th>
                  <th>Nro. Manifiesto</th>
                  <th class="text-center">Soporte PDF</th>
                  <th class="text-right">Gasto Prorr. (COP)</th>
                  <th class="text-right">Costo Unit COP</th>
                  <th class="text-right">Total COP</th>
                </tr>
              </thead>
              <tbody>
                ${F.map(u=>{var w,Q;const i=(w=u.expand)==null?void 0:w.product_id,x=(Q=u.expand)==null?void 0:Q.supplier_id,b=u.manifest_file?`
                    <a href="${window.PB_URL}/api/files/import_lines/${u.id}/${u.manifest_file}${window.pb.authToken?"?token="+window.pb.authToken:""}" target="_blank" class="text-blue-600 font-bold hover:underline" title="Ver manifiesto">
                      <i class="fas fa-file-pdf"></i> PDF
                    </a>
                  `:"—",T=h.filter(_=>_.import_line_id===u.id||_.product_id===u.product_id),I=T.reduce((_,M)=>_+(M.pallet_qty||0),0),k=T.reduce((_,M)=>_+(M.total_boxes||M.pallet_qty*M.boxes_per_pallet||0),0),rt=(z||[]).filter(_=>_.import_line_id===u.id||!_.import_line_id&&_.product_id===u.product_id);return`
                    <tr>
                      <td class="font-medium">
                        <div class="font-bold text-slate-900">${i?`${window.esc(i.code)} - ${window.esc(i.name)}`:window.esc(u.description||"—")}</div>
                        <div class="text-[10px] text-gray-500 mt-0.5 flex flex-wrap gap-x-2">
                          <span>Origen: ${window.esc(u.pais_origen||"—")}</span>
                          <span>Cert: ${window.esc(u.certificado_origen_num||"—")}</span>
                          <span>Pos: ${window.esc(u.posicion_arancelaria||"—")}</span>
                          <span>P.Bruto: ${(u.peso_bruto_total||0).toFixed(2)} Kg</span>
                          ${u.cubic_meters_total?`<span>CBM: ${u.cubic_meters_total.toFixed(3)} m³</span>`:""}
                        </div>
                        ${rt.length>0||u.lot_number||I>0?`
                          <div class="mt-1.5 flex items-center gap-1.5 flex-wrap">
                            ${rt.length>0?rt.map(_=>`
                              <span class="badge badge-blue text-[10px] font-mono py-0.5 px-1.5 font-bold" title="${_.manufacturing_date?`Fab: ${_.manufacturing_date.split(" ")[0]}`:""}">
                                <i class="fas fa-barcode mr-1"></i>${window.esc(_.lot_number)}: <strong>${window.fmtN(_.qty)}</strong>
                                ${_.expiry_date?`<span class="text-rose-700 font-semibold ml-1">(Vence: ${window.esc(_.expiry_date.split(" ")[0])})</span>`:""}
                              </span>
                            `).join(""):u.lot_number?`
                              <span class="badge badge-blue text-[10px] font-mono py-0.5 px-1.5 font-bold">
                                <i class="fas fa-barcode mr-1"></i>Lote: ${window.esc(u.lot_number)}
                              </span>
                              ${u.expiry_date?`<span class="text-[10px] text-rose-700 font-semibold ml-1">Vence: ${window.esc(u.expiry_date.split(" ")[0])}</span>`:""}
                            `:""}
                            ${I>0?`
                              <span class="badge badge-purple text-[10px] font-mono py-0.5 px-1.5 font-bold" style="background:#F5F3FF;color:#6D28D9;border:1px solid #DDD6FE">
                                <i class="fas fa-boxes-stacked mr-1"></i>${I} plts (${k} cjs)
                              </span>
                            `:""}
                          </div>
                        `:""}
                      </td>
                      ${n.is_consolidated?`
                        <td class="text-xs font-semibold text-slate-700">${x?window.esc(x.name):"—"}</td>
                      `:""}
                      <td class="text-right font-semibold">
                        <div>${window.fmtN(u.qty)}</div>
                        <div class="text-[10px] text-slate-500 font-normal">${window.esc(oe((i==null?void 0:i.unit)||u.unit))}</div>
                      </td>
                      <td class="text-right">${window.fmt(u.fob_price).replace("COP","")}</td>
                      <td class="text-right text-gray-500">${u.arancel_rate}%</td>
                      <td class="font-mono text-xs">${window.esc(u.manifest_number||"—")}</td>
                      <td class="text-center">${b}</td>
                      <td class="text-right text-gray-600">${window.fmt(u.prorated_cost||0)}</td>
                      <td class="text-right font-semibold text-blue-800">${window.fmt(u.unit_cost_cop||0)}</td>
                      <td class="text-right font-bold">${window.fmt(u.total_cop||0)}</td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Sección de Costos Generales -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-4 rounded-xl border" style="background:#fff;border-color:#E5E7EB">
            <h4 class="font-bold mb-2 text-xs uppercase tracking-wider text-gray-500">Hoja de Costos (COP)</h4>
            <div class="space-y-1.5 text-xs font-semibold text-gray-600">
              <div class="flex justify-between"><span>FOB Mercancía COP:</span> <span class="font-bold text-gray-800">${window.fmt(ut)}</span></div>
              <div class="flex justify-between">
                <span>Flete Internacional:</span>
                <span class="font-bold text-gray-800">${window.fmt(yt)}</span>
              </div>
              <div class="flex justify-between">
                <span>Seguro Internacional:</span>
                <span class="font-bold text-gray-800">${window.fmt(a)}</span>
              </div>
              <div class="flex justify-between items-center"><span>Aranceles Liquidados COP:</span> ${bt?`<span class="font-bold text-gray-800">${window.fmt(0)} <span class="text-[10px] font-normal text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200 ml-1" title="En Modo Inverso el arancel real se contabiliza en Gastos Aduana / DIAN. Ref. teórica: ${window.fmt(e)}">Incluido en Aduana / DIAN</span></span>`:`<span class="font-bold text-gray-800">${window.fmt(o)}</span>`}</div>
              <div class="flex justify-between"><span>Gastos Aduana / DIAN COP:</span> <span class="font-bold text-gray-800">${window.fmt(p)}</span></div>
              <div class="flex justify-between">
                <span>Transporte Local:</span> 
                <span class="font-bold text-gray-800">${window.fmt(c)}</span>
              </div>
              <div class="flex justify-between">
                <span>Otros Gastos Portuarios:</span> 
                <span class="font-bold text-gray-800">${window.fmt(s)}</span>
              </div>
              <div class="flex justify-between">
                <span>Gastos Bancarios / Comisiones:</span> 
                <span class="font-bold text-gray-800">${window.fmt(d)}</span>
              </div>
            </div>
          </div>

          <div class="p-4 rounded-xl border flex flex-col justify-center items-center" style="background:#F4F8FF;border-color:#DBEAFE">
            <div class="text-xs text-blue-600 uppercase font-bold tracking-widest">Landed Cost COP (Total)</div>
            <div class="text-3xl font-extrabold text-blue-900 mt-1">${window.fmt(l)}</div>
            <div class="text-[11px] text-blue-700 font-semibold mt-1">
              <i class="fas fa-boxes-packing mr-1"></i> Costo Total Capitalizable a Inventario
            </div>
          </div>
        </div>

        <!-- Sección de Control de Tesorería: Seguimiento Integral de Desembolsos a Todos los Terceros -->
        <div class="border rounded-xl overflow-hidden bg-white shadow-sm" style="border-color:#E5E7EB">
          <div class="px-4 py-3 bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 text-white flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold text-sm border border-emerald-400/30">
                <i class="fas fa-money-bill-transfer"></i>
              </div>
              <div>
                <h4 class="font-bold text-sm text-white flex items-center gap-2">
                  Control de Tesorería y Pagos a Terceros de la Importación
                  <span class="badge badge-emerald text-[10px] py-0.5 px-2">${(mt||[]).length} Pago(s) Registrado(s)</span>
                  <span class="badge badge-blue text-[10px] py-0.5 px-2">Landed Cost: ${window.fmt(l)}</span>
                </h4>
                <p class="text-xs text-emerald-200/80">Seguimiento global de egresos aplicados a la importación: proveedores del exterior, navieras, DIAN, agenciamiento aduanero, fletes locales y puertos.</p>
              </div>
            </div>
          </div>

          <!-- Tarjetas KPI de Tesorería y Secciones Colapsables -->
          ${(()=>{const u=(ct||[]).filter(w=>w.import_concept!=="capitalization"&&w.import_concept!=="payment"),i=(mt||[]).reduce((w,Q)=>w+Number(Q.paidAmount||0),0),x=Math.max(0,l-i),b=l>0?Math.min(100,Math.round(i/l*100)):i>0?100:0,T={fob:"Proveedor Mercancía Exterior",freight:"Naviera / Flete Internacional",insurance:"Seguro Internacional",customs:"Aduana / DIAN / Agenciamiento",arancel:"Aduana / DIAN / Tributos",local_carrier:"Transporte Terrestre Local",local_other:"Operador Portuario / Otros",bank_fees:"Comisión Bancaria / SWIFT"},I=(w,Q="",_="")=>{var A,j;const M=(w==null?void 0:w.id)||"",tt=String((w==null?void 0:w.doc_number)||(w==null?void 0:w.nit)||"").trim(),U=tt?tt.split("-")[0].replace(/[^0-9A-Za-z]/g,""):"",X=((w==null?void 0:w.name)||Q||"").trim(),Y=X.toUpperCase();return{key:M||(U?`nit_${U}`:"")||(Y?`name_${Y}`:"unknown"),name:X||(M===n.supplier_id?((j=(A=n.expand)==null?void 0:A.supplier_id)==null?void 0:j.name)||"Proveedor Exterior":"Tercero"),role:T[_]||"Gasto Importación"}},k=new Map;(ct||[]).forEach(w=>{var X,Y,L,A;if(w.import_concept==="capitalization"||w.import_concept==="payment")return;const Q=((X=w.expand)==null?void 0:X.third_party_id)||((A=(L=(Y=w.expand)==null?void 0:Y.tx_id)==null?void 0:L.expand)==null?void 0:A.third_party_id),_=Number(w.debit||0)-Number(w.credit||0),M=I(Q,Q==null?void 0:Q.name,w.import_concept);let tt=M.role;tt||(w.import_concept==="fob"?tt="Proveedor Mercancía Exterior":w.import_concept==="freight"?tt="Naviera / Flete Internacional":w.import_concept==="insurance"?tt="Seguro Internacional":w.import_concept==="customs"||w.import_concept==="arancel"?tt="Aduana / DIAN / Agenciamiento":w.import_concept==="local_carrier"?tt="Transporte Terrestre Local":w.import_concept==="local_other"?tt="Operador Portuario / Otros":w.import_concept==="bank_fees"&&(tt="Comisión Bancaria / SWIFT")),k.has(M.key)||k.set(M.key,{id:M.key,name:M.name,role:tt,caused:0,paid:0});const U=k.get(M.key);U.caused+=_,tt&&(!U.role||U.role==="Gasto Importación")&&(U.role=tt)}),(mt||[]).forEach(w=>{var U;const Q=((U=w.expand)==null?void 0:U.third_party_id)||w.thirdParty,_=Number(w.paidAmount||0),M=I(Q,w.thirdPartyName,w.conceptKey);k.has(M.key)||k.set(M.key,{id:M.key,name:M.name,role:M.role||w.thirdPartyRole||"Beneficiario Pago",caused:0,paid:0});const tt=k.get(M.key);tt.paid+=_,M.role&&(!tt.role||tt.role==="Gasto Importación")&&(tt.role=M.role)});const rt=Array.from(k.values()).filter(w=>w.caused!==0||w.paid!==0).sort((w,Q)=>Q.caused-w.caused);return`
            <div class="grid grid-cols-1 md:grid-cols-4 gap-3 p-4 bg-slate-50 text-xs">
              <div class="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                <span class="text-slate-500 font-semibold uppercase text-[10px] tracking-wider block">Total Costo Importación</span>
                <span class="text-base font-extrabold text-blue-950 font-mono mt-0.5 block">${window.fmt(l)}</span>
                <span class="text-[10px] text-slate-400">Compromisos Landed Cost totales</span>
              </div>

              <div class="p-3 bg-white rounded-xl border border-emerald-200 shadow-xs bg-emerald-50/20">
                <span class="text-emerald-700 font-semibold uppercase text-[10px] tracking-wider block">Total Pagado a Terceros</span>
                <span class="text-base font-extrabold text-emerald-800 font-mono mt-0.5 block">${window.fmt(i)}</span>
                <span class="text-[10px] text-emerald-600 font-semibold">${b}% del costo total desembolsado</span>
              </div>

              <div class="p-3 bg-white rounded-xl border ${x>0?"border-amber-200 bg-amber-50/30":"border-emerald-200 bg-emerald-50/30"} shadow-xs">
                <span class="${x>0?"text-amber-800":"text-emerald-800"} font-semibold uppercase text-[10px] tracking-wider block">Saldo Pendiente por Pagar</span>
                <span class="text-base font-extrabold ${x>0?"text-amber-900":"text-emerald-700"} font-mono mt-0.5 block">${window.fmt(x)}</span>
                <span class="text-[10px] ${x>0?"text-amber-700":"text-emerald-600 font-semibold"}">${x>0?"Pendiente global con terceros":"✓ 100% Cancelado a terceros"}</span>
              </div>

              <div class="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                <span class="text-slate-500 font-semibold uppercase text-[10px] tracking-wider block">Gastos Bancarios / SWIFT</span>
                <span class="text-base font-extrabold text-slate-800 font-mono mt-0.5 block">${window.fmt(d)}</span>
                <span class="text-[10px] text-slate-400">Comisiones de giro (NIC 2 / Gasto)</span>
              </div>
            </div>

            <!-- CONTENEDOR DE SECCIONES COLAPSABLES -->
            <div class="border-t border-slate-200 divide-y divide-slate-200 bg-white">

              <!-- 1. Colapsable: Comprobantes y Facturas de Soporte Contabilizadas -->
              ${u.length>0?`
                <details class="group">
                  <summary class="px-4 py-3 bg-slate-50/70 hover:bg-slate-100 cursor-pointer flex items-center justify-between transition-colors select-none list-none [&::-webkit-details-marker]:hidden">
                    <div class="flex items-center gap-2.5">
                      <div class="w-6 h-6 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center text-xs">
                        <i class="fas fa-file-invoice"></i>
                      </div>
                      <span class="font-bold text-xs uppercase tracking-wider text-slate-700">Comprobantes y Facturas de Soporte Contabilizadas</span>
                      <span class="badge badge-blue text-[10px] py-0.5 px-2 font-bold">${u.length}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-[11px] text-slate-500 font-mono hidden sm:inline">Desglose Landed Cost</span>
                      <i class="fas fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform duration-200 text-xs"></i>
                    </div>
                  </summary>
                  <div class="overflow-x-auto border-t border-slate-200 bg-white">
                    <table class="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[9.5px]">
                          <th class="p-2.5">Concepto</th>
                          <th class="p-2.5">Comprobante Contable</th>
                          <th class="p-2.5">Tercero / Proveedor</th>
                          <th class="p-2.5">Cuenta</th>
                          <th class="p-2.5">Soporte / Factura</th>
                          <th class="p-2.5 text-right">Valor Neto (COP)</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 font-mono text-[11px]">
                        ${u.map(w=>{var X,Y,L;const Q=(X=w.expand)==null?void 0:X.tx_id,_=(Y=w.expand)==null?void 0:Y.third_party_id,M=(L=w.expand)==null?void 0:L.account_id,tt=Number(w.debit||0)-Number(w.credit||0),U=oa[w.import_concept]||{label:w.import_concept||"Otro",iconColor:"text-slate-600",iconBg:"bg-slate-100"};return`
                            <tr class="hover:bg-slate-50">
                              <td class="p-2.5">
                                <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${U.iconBg} ${U.iconColor}">
                                  ${U.label}
                                </span>
                              </td>
                              <td class="p-2.5 font-bold">
                                ${Q?`
                                  <button onclick="closeModal(); window.viewStageTx('${Q.id}')" class="text-blue-600 hover:underline cursor-pointer border-0 bg-transparent p-0 font-bold font-mono">
                                    ${window.esc(Q.number)}
                                  </button>
                                `:"—"}
                              </td>
                              <td class="p-2.5 font-sans font-medium text-slate-800">${_?window.esc(_.name):"—"}</td>
                              <td class="p-2.5 text-slate-600">${M?`<strong>${M.code}</strong>`:"—"}</td>
                              <td class="p-2.5 text-slate-700 font-sans">${window.esc(w.import_invoice_ref||w.cross_doc_ref||(Q==null?void 0:Q.description)||"—")}</td>
                              <td class="p-2.5 text-right font-bold ${tt<0?"text-rose-600":"text-slate-900"}">${window.fmt(tt)}</td>
                            </tr>
                          `}).join("")}
                      </tbody>
                    </table>
                  </div>
                </details>
              `:""}

              <!-- 2. Colapsable: Desglose de Compromisos y Pagos por Tercero -->
              ${rt.length>0?`
                <details class="group">
                  <summary class="px-4 py-3 bg-slate-50/70 hover:bg-slate-100 cursor-pointer flex items-center justify-between transition-colors select-none list-none [&::-webkit-details-marker]:hidden">
                    <div class="flex items-center gap-2.5">
                      <div class="w-6 h-6 rounded-md bg-teal-100 text-teal-700 flex items-center justify-center text-xs">
                        <i class="fas fa-users-gear"></i>
                      </div>
                      <span class="font-bold text-xs uppercase tracking-wider text-slate-700">Desglose de Compromisos y Pagos por Tercero / Etapa</span>
                      <span class="badge badge-emerald text-[10px] py-0.5 px-2 font-bold">${rt.length}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-[11px] text-slate-500 font-mono hidden sm:inline">Consolidado Cuentas por Pagar vs Egresos</span>
                      <i class="fas fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform duration-200 text-xs"></i>
                    </div>
                  </summary>
                  <div class="overflow-x-auto border-t border-slate-200 bg-white">
                    <table class="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[9.5px]">
                          <th class="p-2.5">Tercero / Proveedor</th>
                          <th class="p-2.5">Rol / Etapa Logística</th>
                          <th class="p-2.5 text-right">Causado / Facturado (COP)</th>
                          <th class="p-2.5 text-right">Pagado / Abonado (COP)</th>
                          <th class="p-2.5 text-right">Saldo Pendiente (COP)</th>
                          <th class="p-2.5 text-center">Estado</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 font-mono text-[11px]">
                        ${rt.map(w=>{const Q=w.caused-w.paid;let _="badge badge-green",M='<i class="fas fa-check mr-1"></i> Pagado';return Q>100?w.paid>0?(_="badge badge-amber",M='<i class="fas fa-clock mr-1"></i> Abono Parcial'):(_="badge badge-rose",M='<i class="fas fa-hourglass-start mr-1"></i> Pendiente'):Q<-100&&(_="badge badge-blue",M="Mayor Valor Pagado"),`
                            <tr class="hover:bg-slate-50">
                              <td class="p-2.5 font-sans font-semibold text-slate-800">${window.esc(w.name)}</td>
                              <td class="p-2.5 font-sans text-slate-600">
                                <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700">
                                  ${window.esc(w.role)}
                                </span>
                              </td>
                              <td class="p-2.5 text-right font-bold text-slate-900">${window.fmt(w.caused)}</td>
                              <td class="p-2.5 text-right font-bold text-emerald-800">${window.fmt(w.paid)}</td>
                              <td class="p-2.5 text-right font-bold ${Q>100?"text-amber-800":"text-emerald-700"}">${window.fmt(Math.max(0,Q))}</td>
                              <td class="p-2.5 text-center font-sans">
                                <span class="${_} text-[10px] py-0.5 px-2 font-bold">${M}</span>
                              </td>
                            </tr>
                          `}).join("")}
                      </tbody>
                    </table>
                  </div>
                </details>
              `:""}

              <!-- 3. Colapsable: Historial de Comprobantes de Egreso y Pagos Realizados -->
              ${mt&&mt.length>0?`
                <details class="group">
                  <summary class="px-4 py-3 bg-slate-50/70 hover:bg-slate-100 cursor-pointer flex items-center justify-between transition-colors select-none list-none [&::-webkit-details-marker]:hidden">
                    <div class="flex items-center gap-2.5">
                      <div class="w-6 h-6 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs">
                        <i class="fas fa-receipt"></i>
                      </div>
                      <span class="font-bold text-xs uppercase tracking-wider text-slate-700">Historial de Comprobantes de Egreso y Pagos Realizados</span>
                      <span class="badge badge-emerald text-[10px] py-0.5 px-2 font-bold">${mt.length}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-[11px] text-slate-500 font-mono hidden sm:inline">Movimientos de Tesorería</span>
                      <i class="fas fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform duration-200 text-xs"></i>
                    </div>
                  </summary>
                  <div class="overflow-x-auto border-t border-slate-200 bg-white">
                    <table class="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[9.5px]">
                          <th class="p-2.5">Fecha</th>
                          <th class="p-2.5">Comprobante Egreso / Pago</th>
                          <th class="p-2.5">Beneficiario / Proveedor</th>
                          <th class="p-2.5">Rol / Etapa</th>
                          <th class="p-2.5">Concepto / Referencia</th>
                          <th class="p-2.5">Cuenta Bancaria / Origen</th>
                          <th class="p-2.5 text-right">Monto Pagado (COP)</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 font-mono text-[11px]">
                        ${mt.map(w=>{var Q,_;return`
                          <tr class="hover:bg-slate-50">
                            <td class="p-2.5 text-slate-600 font-sans">${w.date||"—"}</td>
                            <td class="p-2.5 font-bold">
                              <button onclick="closeModal(); window.viewStageTx('${w.id}')" class="text-emerald-700 hover:underline cursor-pointer border-0 bg-transparent p-0 font-bold font-mono">
                                <i class="fas fa-receipt mr-1 text-emerald-600"></i>${window.esc(w.number)}
                              </button>
                            </td>
                            <td class="p-2.5 font-sans font-medium text-slate-800">${(_=(Q=w.expand)==null?void 0:Q.third_party_id)!=null&&_.name?window.esc(w.expand.third_party_id.name):window.esc(w.thirdPartyName||"—")}</td>
                            <td class="p-2.5 font-sans text-slate-600">
                              <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                                ${window.esc(w.thirdPartyRole||"Pago Importación")}
                              </span>
                            </td>
                            <td class="p-2.5 font-sans text-slate-600">${window.esc(w.import_invoice_ref||w.description||"Abono / Pago importación")}</td>
                            <td class="p-2.5 text-slate-600 font-sans">${window.esc(w.bankAccountsText||"Caja / Banco")}</td>
                            <td class="p-2.5 text-right font-bold text-emerald-800">${window.fmt(w.paidAmount||0)}</td>
                          </tr>
                        `}).join("")}
                      </tbody>
                    </table>
                  </div>
                </details>
              `:`
                <div class="p-4 text-center text-xs text-slate-400 bg-white">
                  <i class="fas fa-info-circle mr-1 text-slate-400"></i> No se han registrado comprobantes de egreso o pagos directos asociados a esta importación.
                </div>
              `}

            </div>
            `})()}
        </div>

      </div>
    `,E=`
      <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
      <button class="btn btn-secondary text-indigo-700" style="border-color:#6366f1" onclick="window.viewImportPalletsLabels('${n.id}')">
        <i class="fas fa-qrcode mr-1"></i> Rótulos de Estibas (LPN)
      </button>
      <button class="btn btn-secondary text-blue-700" style="border-color:#3b82f6" onclick="window.viewImportTraceability('${n.id}')">
        <i class="fas fa-chart-line mr-1"></i> Trazabilidad
      </button>
      <button class="btn btn-secondary border-blue-600 text-blue-800 hover:bg-blue-50 font-bold" onclick="window.openImportExecutiveReport('${n.id}')">
        <i class="fas fa-file-contract mr-1.5 text-blue-600"></i> Informe Oficial DIAN / Gerencia
      </button>
      ${n.status!=="recibido"&&n.status!=="anulado"&&window.can("canWrite")?`
        <button class="btn btn-secondary" onclick="closeModal(); window.editImport('${n.id}')"><i class="fas fa-pen"></i> Editar</button>
        <button class="btn btn-primary" onclick="closeModal(); window.confirmFinalizarImportacion('${n.id}')"><i class="fas fa-check-double"></i> Recibir e Ingresar a Bodega</button>
      `:""}
      ${n.status==="recibido"&&window.can("canWrite")?`
        <button class="btn btn-outline border-amber-400 text-amber-800 hover:bg-amber-50" onclick="closeModal(); window.openReopenImportModal('${n.id}')">
          <i class="fas fa-lock-open text-amber-600 mr-1.5"></i> Reabrir Importación
        </button>
      `:""}
    `;window.openModal(`Detalle de Importación — ${n.number}`,R,E,!0)}catch(n){window.showToast("Error al abrir detalle: "+n.message,"error")}}async function Xa(r){try{const[g,t,m,v]=await Promise.all([window.pb.get("imports",r,{expand:"supplier_id"}),window.API.getImportLines(r),window.API.getImportPalletConfigs(r).catch(()=>[]),window.API.getInventoryPallets(r).catch(()=>[])]);let S=[];if(v&&v.length)S=v.map(C=>{var P,n;const N=(P=C.expand)==null?void 0:P.product_id,$=(n=C.expand)==null?void 0:n.inventory_lot_id;return{lpn:C.pallet_code,productCode:(N==null?void 0:N.code)||"",productName:(N==null?void 0:N.name)||"Producto",lotNumber:($==null?void 0:$.lot_number)||"S/L",expiryDate:$!=null&&$.expiry_date?$.expiry_date.split(" ")[0]:"—",boxes:C.boxes_current??C.boxes_initial??1,unitsPerBox:C.units_per_box||1,totalUnits:C.units_available||(C.boxes_current||1)*(C.units_per_box||1),palletType:C.pallet_type||"ESTANDAR_120x100",status:C.status||"disponible"}});else if(m&&m.length){let C=1;m.forEach(N=>{var F;const $=t.find(G=>G.id===N.import_line_id||G.product_id===N.product_id),P=(F=$==null?void 0:$.expand)==null?void 0:F.product_id,n=Number(N.pallet_qty)||1;for(let G=0;G<n;G++){const h=`PLT-${g.number||"IMP"}-${String(C).padStart(3,"0")}`;S.push({lpn:h,productCode:(P==null?void 0:P.code)||"",productName:(P==null?void 0:P.name)||"Producto",lotNumber:N.lot_number||($==null?void 0:$.lot_number)||"S/L",expiryDate:$!=null&&$.expiry_date?$.expiry_date.split(" ")[0]:"—",boxes:N.boxes_per_pallet||1,unitsPerBox:N.units_per_box||1,totalUnits:(N.boxes_per_pallet||1)*(N.units_per_box||1),palletType:N.pallet_type||"ESTANDAR_120x100",status:"proyectado"}),C++}})}if(!S.length){window.showToast("Esta importación no tiene configuraciones de pallets registradas.","warning");return}const B=S.map((C,N)=>`
      <div class="border-2 border-slate-900 rounded-xl p-4 bg-white shadow-sm flex flex-col justify-between print:break-inside-avoid print:border-black" style="min-height:260px">
        <div>
          <!-- Header de etiqueta -->
          <div class="flex items-center justify-between border-b-2 border-slate-900 pb-2 mb-2">
            <div>
              <span class="text-[10px] uppercase font-extrabold tracking-widest text-slate-500">GRAVY WMS · UNIDAD LOGÍSTICA</span>
              <h3 class="text-sm font-black text-slate-900 leading-tight">IMPORTACIÓN #${window.esc(g.number)}</h3>
            </div>
            <div class="text-right">
              <span class="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-100 border border-slate-300">ESTIBA #${N+1}/${S.length}</span>
            </div>
          </div>

          <!-- LPN Grande y Código de Barras -->
          <div class="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-center my-2">
            <div class="text-[10px] uppercase font-bold text-slate-500 tracking-wider">License Plate Number (LPN / SSCC)</div>
            <div class="text-xl font-black font-mono tracking-wider text-blue-950">${C.lpn}</div>
            
            <!-- Simulación visual de código de barras Code128 -->
            <div class="flex items-center justify-center gap-[2px] h-9 my-1">
              ${[...Array(38)].map(($,P)=>`
                <div style="width:${P%3===0||P%7===0?"3px":"1.5px"}; height:100%; background:#000;"></div>
              `).join("")}
            </div>
            <div class="text-[10px] font-mono text-slate-700 tracking-widest">${C.lpn}</div>
          </div>

          <!-- Información del Producto y Lote -->
          <div class="space-y-1.5 text-xs mt-3">
            <div class="flex items-baseline justify-between">
              <span class="font-bold text-slate-500 text-[10px] uppercase">PRODUCTO:</span>
              <span class="font-mono font-extrabold text-blue-900">[${C.productCode||"S/C"}]</span>
            </div>
            <div class="font-black text-sm text-slate-900 truncate">${window.esc(C.productName)}</div>

            <div class="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200 mt-2">
              <div>
                <span class="text-[10px] text-slate-500 font-bold uppercase block">Lote Fabr.</span>
                <span class="font-mono font-extrabold text-xs text-indigo-900">${window.esc(C.lotNumber)}</span>
              </div>
              <div>
                <span class="text-[10px] text-slate-500 font-bold uppercase block">Fecha Venc.</span>
                <span class="font-mono font-extrabold text-xs text-rose-700">${window.esc(C.expiryDate)}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer del rótulo con empaque -->
        <div class="pt-2 border-t-2 border-slate-900 mt-3 flex items-center justify-between text-xs">
          <div>
            <span class="text-[10px] text-slate-500 font-bold uppercase block">Empaque</span>
            <span class="font-black text-slate-900">${C.boxes} Cajas × ${C.unitsPerBox} Und</span>
          </div>
          <div class="text-right">
            <span class="text-[10px] text-slate-500 font-bold uppercase block">Total Estiba</span>
            <span class="text-base font-black text-emerald-800 font-mono">${C.totalUnits.toLocaleString()} Und</span>
          </div>
        </div>
      </div>
    `).join(""),D=`
      <div class="space-y-4">
        <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <i class="fas fa-print text-blue-600 text-base"></i>
            <div>
              <p class="font-bold">Rótulos Estándar de Almacenamiento (WMS / LPN) — ${S.length} Estibas</p>
              <p class="text-[11px] text-blue-700">Imprime estas etiquetas adhesivas para colocarlas en los cuatro costados de cada pallet al desembarcar del contenedor.</p>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-sm flex items-center gap-1.5" onclick="window.print()">
            <i class="fas fa-print"></i> Imprimir Rótulos
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4" id="print-labels-container">
          ${B}
        </div>
      </div>
    `;window.openModal(`Rótulos de Estibas — Importación ${g.number}`,D,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button><button class="btn btn-primary" onclick="window.print()"><i class="fas fa-print mr-1"></i> Imprimir</button>',!0)}catch(g){window.showToast("Error cargando rótulos de estibas: "+g.message,"error")}}window.viewImportPalletsLabels=Xa;async function Ka(r){var g;try{const[t,m,v,S,B]=await Promise.all([window.pb.get("imports",r,{expand:"supplier_id"}),window.API.getImportLines(r),window.API.getImportInvoices(r).catch(()=>[]),window.API.getImportLotConfigs(r).catch(()=>[]),window.API.getImportPalletConfigs(r).catch(()=>[])]);if(t.status==="recibido")throw new Error("Esta importación ya ha sido finalizada y capitalizada.");const D=[];(m||[]).forEach(O=>{var ut,yt;const st=((yt=(ut=O.expand)==null?void 0:ut.product_id)==null?void 0:yt.name)||O.product_id,nt=Number(O.qty)||0,at=(S||[]).filter(a=>a.import_line_id===O.id||!a.import_line_id&&a.product_id===O.product_id);if(at.length>0){const a=Math.round(at.reduce((e,o)=>e+(Number(o.qty)||0),0)*1e3)/1e3;Math.abs(a-nt)>=.001&&D.push(`Lotes en "${st}": ${a} asignadas vs ${nt} en línea.`)}const ft=(B||[]).filter(a=>a.import_line_id===O.id||!a.import_line_id&&a.product_id===O.product_id);if(ft.length>0){const a=Math.round(ft.reduce((e,o)=>e+(Number(o.pallet_qty)||0)*(Number(o.boxes_per_pallet)||0)*(Number(o.units_per_box)||1),0)*1e3)/1e3;Math.abs(a-nt)>=.001&&D.push(`Estibas en "${st}": ${a} estibadas vs ${nt} en línea.`)}});const[C,N,$]=await Promise.all([window.API.getWarehouses(!0),window.API.getTxTypes(),window.API.resolveCompanyThirdParty().catch(()=>null)]),P=(N||[]).find(O=>O.prefix==="IMP"||O.code==="BL"||(O.name||"").toLowerCase().includes("importac"))||(N||[]).find(O=>O.prefix==="FC")||(N||[])[0],n=(P==null?void 0:P.id)||"";let F="";if(n)try{const O=await window.API.previewNextTxConsecutive(n);F=typeof O=="object"&&(O!=null&&O.formattedNumber)?O.formattedNumber:typeof O=="string"?O:""}catch(O){console.warn("Error previewing consecutive:",O)}!F&&P&&(F=`${P.prefix?P.prefix+"-":""}${String((P.consecutive||0)+1).padStart(6,"0")}`);const G=!!t.is_consolidated||(v||[]).length>0,h=(v||[]).filter(O=>Number(O.cost_distribution_pct)>0),ot=G&&(v||[]).length>0,z=(v||[]).reduce((O,st)=>O+(Number(st.cost_distribution_pct)||0),0),ct=`
      <div class="space-y-4 text-sm" style="color:#374151">
        <div class="p-4 rounded-xl" style="background:#FFFBEB;border:1px solid #FDE68A;color:#92400E">
          <p class="font-bold"><i class="fas fa-triangle-exclamation mr-1"></i>¡Atención!</p>
          <p class="text-xs">Estás por finalizar y capitalizar la importación <strong>${t.number}</strong>. Esta acción creará automáticamente el comprobante contable de compra con los costos finales en pesos (COP), trasladará el inventario a la bodega seleccionada y actualizará el costo promedio en el catálogo de productos.</p>
        </div>

        ${$!=null&&$.id?`
          <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2">
              <i class="fas fa-building-circle-check text-emerald-600 text-sm"></i>
              <span>Tercero de Capitalización (Asiento y Entrada): <strong>${window.esc($.name||$.commercial_name)}</strong>${$.doc_number?` <span class="font-mono text-[11px] text-emerald-700">(NIT ${window.esc($.doc_number)})</span>`:""}</span>
            </div>
            <span class="badge badge-emerald text-[10px] font-bold">Empresa Propia ✓</span>
          </div>
        `:`
          <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 space-y-1 text-xs">
            <p class="font-bold flex items-center gap-1.5"><i class="fas fa-circle-xmark text-rose-600"></i> Tercero propio de la empresa no encontrado (Bloqueo de Capitalización)</p>
            <p class="text-[11px]">No se encontró en <strong>Terceros</strong> un registro que coincida con el NIT o nombre configurado en <strong>Empresa</strong>. Regístralo antes de cerrar para no contabilizar la capitalización a nombre del proveedor internacional.</p>
          </div>
        `}

        ${D.length>0?`
          <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 space-y-1">
            <p class="font-bold text-xs flex items-center gap-1.5"><i class="fas fa-circle-xmark text-rose-600"></i> Descuadre de Lotes o Estibas detectado (Bloqueo de Capitalización)</p>
            <ul class="list-disc pl-4 text-[11px] space-y-0.5">
              ${D.map(O=>`<li>${window.esc(O)}</li>`).join("")}
            </ul>
            <p class="text-[11px] font-semibold mt-1">Edita la importación y cuadra los lotes/estibas antes de capitalizar.</p>
          </div>
        `:""}

        ${ot?`
          <div class="p-3 bg-amber-50/90 border border-amber-300 rounded-xl space-y-2.5">
            <div class="flex items-center justify-between">
              <span class="font-bold text-xs text-amber-950 flex items-center gap-1.5">
                <i class="fas fa-sliders text-amber-600"></i> Distribución Estricta de Costos por Proveedor:
              </span>
              <span id="cap-pct-badge" class="badge ${Math.abs(z-100)<.01?"badge-emerald":"badge-amber"} text-[10px] font-bold">
                ${Math.abs(z-100)<.01?"Balance 100% ✓":`Suma: ${z}%`}
              </span>
            </div>
            <p class="text-[11px] text-amber-900 leading-snug">
              El porcentaje asignado a cada proveedor determina de manera <strong>estricta</strong> el costo individual de entrada a bodega para sus productos, prevaleciendo sobre el prorrateo general preliminar:
            </p>
            <div class="overflow-x-auto bg-white rounded-lg border border-amber-200 shadow-sm">
              <table class="w-full text-[11px] text-left border-collapse">
                <thead>
                  <tr class="bg-amber-100/70 text-amber-950 font-bold border-b border-amber-200">
                    <th class="p-2">Proveedor</th>
                    <th class="p-2">Factura Nro.</th>
                    <th class="p-2 text-right w-28">% Dist. Costo</th>
                    <th class="p-2 text-right">Costo Asignado (COP)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-amber-100 font-mono">
                  ${(v||[]).map(O=>{var yt,a;const st=((yt=O.expand)==null?void 0:yt.supplier_id)||((a=O.expand)==null?void 0:a.third_party_id),nt=st?st.name:"Proveedor Exterior",at=Number(O.cost_distribution_pct)||0,ft=z>0?at/(z===100?100:z):0,ut=t.total*ft;return`
                      <tr>
                        <td class="p-2 font-sans font-medium text-slate-800">${window.esc(nt)}</td>
                        <td class="p-2 font-bold text-blue-900">${window.esc(O.invoice_number)}</td>
                        <td class="p-2 text-right">
                          <div class="flex items-center justify-end gap-1">
                            <input type="number" step="0.01" min="0" max="100" class="cap-inv-dist-input form-input text-right font-mono font-bold text-amber-950 w-20 py-0.5 px-1.5 h-7 border-amber-300 bg-white" data-invid="${O.id}" value="${at}">
                            <span class="text-xs font-bold text-slate-500">%</span>
                          </div>
                        </td>
                        <td class="p-2 text-right font-bold text-slate-900" id="cap-inv-cost-${O.id}">${window.fmt(ut)}</td>
                      </tr>
                    `}).join("")}
                </tbody>
              </table>
            </div>

            <!-- Desplegable interactivo: Comparativa de costo real por producto vs. prorrateo original -->
            <details class="bg-white/80 rounded-lg border border-amber-200/90 p-2 text-xs">
              <summary class="cursor-pointer font-bold text-amber-950 select-none flex items-center justify-between">
                <span><i class="fas fa-boxes-packing text-amber-600 mr-1.5"></i> Desglose de Costo Real por Producto (Costo Original vs. Costo Final con % Proveedor)</span>
                <span class="text-[10px] text-amber-700 underline font-normal">Ver / Reasignar líneas</span>
              </summary>
              <div class="overflow-x-auto mt-2.5">
                <table class="w-full text-[11px] text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[9px]">
                      <th class="p-1.5">Producto</th>
                      <th class="p-1.5">Factura / Proveedor</th>
                      <th class="p-1.5 text-right">Cantidad</th>
                      <th class="p-1.5 text-right">Costo Orig. COP</th>
                      <th class="p-1.5 text-right text-blue-900 font-extrabold">Costo Real % COP</th>
                      <th class="p-1.5 text-center">Variación</th>
                    </tr>
                  </thead>
                  <tbody id="cap-lines-preview-tbody" class="divide-y divide-slate-100">
                    <!-- Filas inyectadas dinámicamente por capRecalcPreview -->
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        `:""}

        <div class="form-group">
          <label class="form-label font-bold">Bodega de Destino <span style="color:#EF4444">*</span></label>
          <select id="cap-warehouse-id" class="form-input">
            <option value="">— Seleccionar —</option>
            ${C.map(O=>`<option value="${O.id}">${window.esc(O.name)}</option>`).join("")}
          </select>
        </div>

        <div class="form-group">
          <label class="form-label font-bold">Tipo Comprobante Contable <span style="color:#EF4444">*</span></label>
          <select id="cap-tx-type-id" class="form-input">
            <option value="">— Seleccionar —</option>
            ${N.map(O=>`<option value="${O.id}" ${O.id===n?"selected":""}>${window.esc(O.prefix||O.code)} — ${window.esc(O.name)}</option>`).join("")}
          </select>
        </div>

        <div class="form-group">
          <label class="form-label font-bold">Número de Comprobante Factura <span style="color:#EF4444">*</span></label>
          <input type="text" id="cap-tx-number" class="form-input font-mono font-bold text-blue-950" placeholder="Ej: IMP-00000142" value="${F||`FC-IMP-${t.number.split("-").pop()}`}">
          <p class="text-[11px] text-gray-500 mt-1">Generado automáticamente según el consecutivo configurado en la base de datos.</p>
        </div>
      </div>
    `,mt=`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-confirm-cap" ${D.length>0||!($!=null&&$.id)?'disabled style="opacity:0.5;cursor:not-allowed"':""}><i class="fas fa-check"></i> Finalizar y Capitalizar</button>
    `;window.openModal("Capitalización de Importación",ct,mt,!1);const pt=()=>{const O=document.querySelectorAll(".cap-inv-dist-input"),st={};let nt=0;O.forEach(e=>{const o=e.getAttribute("data-invid"),p=parseFloat(e.value)||0;o&&(st[o]=p),nt+=p});const at=document.getElementById("cap-pct-badge");at&&(Math.abs(nt-100)<.01?(at.className="badge badge-emerald text-[10px] font-bold",at.textContent="Balance 100% ✓"):(at.className="badge badge-amber text-[10px] font-bold",at.textContent=`Suma: ${Math.round(nt*100)/100}% (Recomendado 100%)`)),(v||[]).forEach(e=>{const o=st[e.id]||0,p=nt>0?o/nt:0,c=t.total*p,s=document.getElementById(`cap-inv-cost-${e.id}`);s&&(s.textContent=window.fmt(c))});const ft=document.getElementById("cap-lines-preview-tbody");if(!ft)return;const ut=t.total||0,yt={};document.querySelectorAll(".cap-line-inv-select").forEach(e=>{const o=e.getAttribute("data-lineid");o&&(yt[o]=e.value)});const a={};(v||[]).forEach(e=>{const o=st[e.id]||0,p=nt>0?o/nt:0,c=ut*p,s=m.filter(d=>{const l=yt[d.id]||d.import_invoice_id;return l===e.id||!l&&d.supplier_id&&(d.supplier_id===e.supplier_id||d.supplier_id===e.third_party_id)});if(s.length>0){let d=0;t.proration_method==="GROSS_WEIGHT"?d=s.reduce((l,f)=>l+(Number(f.peso_bruto_total)||0),0):t.proration_method==="CUBIC_VOLUME"&&(d=s.reduce((l,f)=>l+(Number(f.cubic_meters_total)||0),0)),d<=0&&(d=s.reduce((l,f)=>l+(Number(f.qty)||0)*(Number(f.fob_price)||0),0)),s.forEach(l=>{let f=0;t.proration_method==="GROSS_WEIGHT"?f=Number(l.peso_bruto_total)||0:t.proration_method==="CUBIC_VOLUME"&&(f=Number(l.cubic_meters_total)||0),f<=0&&(f=(Number(l.qty)||0)*(Number(l.fob_price)||0));const R=d>0?f/d:1/s.length,E=Math.round(c*R),u=Number(l.qty)>0?Math.round(E/Number(l.qty)*100)/100:0;a[l.id]={unitCost:u,totalCost:E,origCost:Number(l.unit_cost_cop)||0}})}}),ft.innerHTML=m.map(e=>{var R;const o=(R=e.expand)==null?void 0:R.product_id,p=yt[e.id]||e.import_invoice_id||"",c=a[e.id]||{unitCost:Number(e.unit_cost_cop)||0,totalCost:Number(e.total_cop)||0,origCost:Number(e.unit_cost_cop)||0},s=c.origCost,d=c.unitCost,l=s>0?(d-s)/s*100:0,f=Math.abs(l)<.01?'<span class="badge text-[9px] py-0 px-1 bg-slate-100 text-slate-600">0%</span>':l>0?`<span class="badge text-[9px] py-0 px-1 font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200">+${l.toFixed(1)}%</span>`:`<span class="badge text-[9px] py-0 px-1 font-mono font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">${l.toFixed(1)}%</span>`;return`
          <tr class="hover:bg-slate-50">
            <td class="p-1.5 font-medium text-slate-900">
              ${o?`<strong>${window.esc(o.code)}</strong> - ${window.esc(o.name)}`:"Producto"}
            </td>
            <td class="p-1.5">
              <select class="cap-line-inv-select form-input text-[10px] py-0.5 px-1 h-6 bg-white border-slate-300" data-lineid="${e.id}">
                ${(v||[]).map(E=>{var u,i;return`
                  <option value="${E.id}" ${E.id===p?"selected":""}>
                    ${window.esc(E.invoice_number)} (${window.esc(((i=(u=E.expand)==null?void 0:u.supplier_id)==null?void 0:i.name)||"Prov")})
                  </option>
                `}).join("")}
              </select>
            </td>
            <td class="p-1.5 text-right font-mono font-bold text-slate-800">${window.fmtN(e.qty)}</td>
            <td class="p-1.5 text-right font-mono text-slate-500">${window.fmt(s)}</td>
            <td class="p-1.5 text-right font-mono font-extrabold text-blue-900">${window.fmt(d)}</td>
            <td class="p-1.5 text-center">${f}</td>
          </tr>
        `}).join(""),ft.querySelectorAll(".cap-line-inv-select").forEach(e=>{e.addEventListener("change",()=>pt())})};document.querySelectorAll(".cap-inv-dist-input").forEach(O=>{O.addEventListener("input",()=>pt())}),ot&&setTimeout(()=>pt(),50);const bt=document.getElementById("cap-tx-type-id"),it=document.getElementById("cap-tx-number");bt&&it&&bt.addEventListener("change",async()=>{const O=bt.value;if(O)try{const st=await window.API.previewNextTxConsecutive(O);st&&(it.value=typeof st=="object"&&(st!=null&&st.formattedNumber)?st.formattedNumber:typeof st=="string"?st:"")}catch(st){console.warn("Error al obtener siguiente consecutivo contable:",st)}}),(g=document.getElementById("btn-confirm-cap"))==null||g.addEventListener("click",async()=>{var st,nt,at;const O=document.getElementById("btn-confirm-cap");O&&(O.disabled=!0,O.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Capitalizando con % Proveedor...');try{const ft=(st=document.getElementById("cap-warehouse-id"))==null?void 0:st.value,ut=(nt=document.getElementById("cap-tx-type-id"))==null?void 0:nt.value,yt=(at=document.getElementById("cap-tx-number"))==null?void 0:at.value.trim();if(!ft)throw new Error("Por favor selecciona la bodega de destino de los productos.");if(!ut)throw new Error("Por favor selecciona el tipo de comprobante contable.");if(!yt)throw new Error("Por favor ingresa la numeración del comprobante de compra.");const a={};document.querySelectorAll(".cap-inv-dist-input").forEach(c=>{const s=c.getAttribute("data-invid"),d=parseFloat(c.value)||0;s&&(a[s]=d)});const e={};document.querySelectorAll(".cap-line-inv-select").forEach(c=>{const s=c.getAttribute("data-lineid");s&&c.value&&(e[s]=c.value)});const o=await Oe.finalizeImportAndReleaseReservations(r,ft,ut,yt,a,e),p=o.releasedReservationsCount>0?` Se liberaron ${o.releasedReservationsCount} reservas para despacho inmediato.`:"";if(window.showToast(`Importación finalizada con éxito. Costos calculados y cargados a inventario según % del proveedor.${p}`,"success"),closeModal(),typeof window.reloadTab=="function")window.reloadTab("importaciones");else{const c=window.getPageContainer?window.getPageContainer(null,"importaciones"):document.getElementById("tab-pane-importaciones");c&&Le(c)}}catch(ft){window.showToast(ft.message,"error"),O&&(O.disabled=!1,O.innerHTML='<i class="fas fa-check"></i> Finalizar y Capitalizar')}})}catch(t){window.showToast("Error en proceso: "+t.message,"error")}}async function Ja(r,g){window.confirmDialog("Anular Importación",`¿Deseas anular la importación <strong>${g}</strong>? Esta acción no se puede deshacer.`,async()=>{try{if(await window.API.cancelImport(r,"Anulado manualmente desde la interfaz de usuario"),window.showToast("Importación anulada.","success"),typeof window.reloadTab=="function")window.reloadTab("importaciones");else{const t=window.getPageContainer?window.getPageContainer(null,"importaciones"):document.getElementById("tab-pane-importaciones");t&&Le(t)}}catch(t){window.showToast(t.message,"error")}})}async function Ya(r){var g;try{window.openModal("Reapertura y Descapitalización de Importación",`
      <div class="p-8 text-center space-y-3">
        <div class="inline-flex p-3 rounded-full bg-amber-50 text-amber-600 mb-1">
          <i class="fas fa-spinner fa-spin text-2xl"></i>
        </div>
        <h5 class="font-bold text-sm text-slate-800">Analizando Diagnóstico Pre-Flight...</h5>
        <p class="text-xs text-slate-500 max-w-sm mx-auto">
          Verificando existencias físicas en bodega, comprobantes contables y reservas vinculadas antes de permitir la reapertura.
        </p>
      </div>
      `,"",!1);const t=await window.API.checkImportReopenPreflight(r),m=t.importData,v=t.movement,S=t.transaction,B=t.canReopen,D=`
      <div class="space-y-4 text-xs text-slate-700">
        <!-- Encabezado de la Importación -->
        <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between flex-wrap gap-2">
          <div>
            <div class="text-[10px] uppercase font-bold text-slate-500">Expediente</div>
            <div class="font-extrabold text-sm text-blue-900 font-mono">${window.esc(m.number)}</div>
          </div>
          <div>
            <div class="text-[10px] uppercase font-bold text-slate-500">Valor Landed Capitalizado</div>
            <div class="font-bold text-slate-800">${window.fmt(m.total||0)}</div>
          </div>
          <div>
            <div class="text-[10px] uppercase font-bold text-slate-500">Estado Actual</div>
            <div><span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Capitalizado</span></div>
          </div>
        </div>

        <!-- 1. Diagnóstico de Stock Físico (Pre-Flight) -->
        <div class="p-3.5 rounded-xl border ${B?"bg-emerald-50/70 border-emerald-200":"bg-rose-50/80 border-rose-300"} space-y-2">
          <div class="flex items-center justify-between">
            <span class="font-bold text-xs ${B?"text-emerald-900":"text-rose-950"} flex items-center gap-1.5">
              <i class="fas ${B?"fa-circle-check text-emerald-600":"fa-circle-xmark text-rose-600"}"></i>
              Diagnóstico de Inventario Físico en Bodega:
            </span>
            <span class="badge ${B?"badge-emerald":"badge-red"} font-bold">
              ${B?"Stock Disponible ✓":"Faltante de Stock ✗"}
            </span>
          </div>

          ${B?`
            <p class="text-[11px] text-emerald-800">
              Todas las unidades ingresadas (${t.stockChecks.reduce((N,$)=>N+$.requiredQty,0)} uds) están íntegras en bodega. Se pueden revertir físicamente sin generar saldos negativos.
            </p>
          `:`
            <div class="text-[11px] text-rose-800 space-y-1">
              <p class="font-semibold">No es posible reabrir automáticamente porque parte de la mercancía ya fue vendida, despachada o trasladada:</p>
              <ul class="list-disc pl-4 space-y-0.5">
                ${t.issues.map(N=>`<li>${window.esc(N)}</li>`).join("")}
              </ul>
            </div>
          `}

          <!-- Tabla Resumen de Productos a Revertir -->
          <div class="overflow-x-auto max-h-40 bg-white rounded border border-slate-200 mt-2">
            <table class="w-full text-[11px] text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 text-slate-700 border-b border-slate-200">
                  <th class="p-1.5">Producto</th>
                  <th class="p-1.5 text-right">Cant. Importada</th>
                  <th class="p-1.5 text-right">Stock Actual Bodega</th>
                  <th class="p-1.5 text-center">Estado</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${t.stockChecks.map(N=>`
                  <tr>
                    <td class="p-1.5 font-medium text-slate-800">${window.esc(N.name)}</td>
                    <td class="p-1.5 text-right font-mono font-bold text-blue-900">${window.fmtN(N.requiredQty)}</td>
                    <td class="p-1.5 text-right font-mono font-bold ${N.sufficient?"text-slate-700":"text-rose-700"}">${window.fmtN(N.currentStock)}</td>
                    <td class="p-1.5 text-center">
                      <span class="badge ${N.sufficient?"badge-emerald":"badge-red"} text-[9px] py-0 px-1">
                        ${N.sufficient?"OK":"Faltante"}
                      </span>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 2. Impacto Contable y en Cadena de Suministro -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
          <div class="p-2.5 bg-blue-50/60 border border-blue-200 rounded-xl space-y-1">
            <div class="font-bold text-blue-950 flex items-center gap-1">
              <i class="fas fa-book-bookmark text-blue-600"></i> Impacto Contable
            </div>
            <p class="text-blue-900">
              Se anulará el asiento de capitalización <strong>${S?window.esc(S.number):"FC-IMP"}</strong>.
              El débito a la cuenta <strong>143501 (Bodega)</strong> será retirado y la cuenta puente <strong>146505 (Tránsito)</strong> recuperará su saldo original.
            </p>
          </div>

          <div class="p-2.5 bg-amber-50/60 border border-amber-200 rounded-xl space-y-1">
            <div class="font-bold text-amber-950 flex items-center gap-1">
              <i class="fas fa-handshake text-amber-600"></i> Reservas Comerciales
            </div>
            <p class="text-amber-900">
              ${t.affectedReservationsCount>0?`<strong>${t.affectedReservationsCount}</strong> línea(s) de reserva volverán a estado en espera para evitar despachos mientras se corrigen los datos.`:"No hay reservas comerciales de clientes afectadas por esta importación."}
            </p>
          </div>
        </div>

        <!-- 3. Formulario de Autorización y Motivo -->
        <div class="space-y-2 pt-1 border-t border-slate-200">
          <label class="form-label font-bold text-xs">
            Motivo de la Reapertura <span class="text-rose-500">*</span>
            <span class="text-[10px] text-slate-400 font-normal ml-1">(Requerido para el libro de auditoría)</span>
          </label>
          <textarea id="reopen-reason-txt" class="form-input text-xs w-full" rows="2" 
                    placeholder="Describe detalladamente por qué se reabre esta importación (ej. Ajuste de flete internacional, corrección de TRM, redistribución de costos en facturas consolidadas...)" 
                    ${B?"":"disabled"}></textarea>

          <label class="flex items-start gap-2 cursor-pointer mt-2 text-[11px] text-slate-700 select-none">
            <input type="checkbox" id="reopen-confirm-chk" class="rounded w-4 h-4 text-amber-600 focus:ring-amber-500 mt-0.5" ${B?"":"disabled"}>
            <span>Confirmo que comprendo los efectos contables y de inventario de esta reapertura y deseo proceder.</span>
          </label>
        </div>
      </div>
    `,C=`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-submit-reopen" ${B?"":'disabled style="opacity:0.5;cursor:not-allowed"'}>
        <i class="fas fa-lock-open mr-1.5"></i> Proceder con la Reapertura
      </button>
    `;window.openModal(`Reapertura y Descapitalización — ${m.number}`,D,C,!0),B&&((g=document.getElementById("btn-submit-reopen"))==null||g.addEventListener("click",async()=>{var n,F,G;const N=(n=document.getElementById("reopen-reason-txt"))==null?void 0:n.value.trim(),$=(F=document.getElementById("reopen-confirm-chk"))==null?void 0:F.checked;if(!N||N.length<5){window.showToast("Por favor escribe un motivo válido para la reapertura (mínimo 5 caracteres).","warning"),(G=document.getElementById("reopen-reason-txt"))==null||G.focus();return}if(!$){window.showToast("Debes marcar la casilla de confirmación para continuar.","warning");return}const P=document.getElementById("btn-submit-reopen");P&&(P.disabled=!0,P.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Revirtiendo inventario y contabilidad...');try{const h=await window.API.reopenCapitalizedImport(r,N);window.showToast(`Importación ${h.importNumber} reabierta con éxito. Movimientos revertidos.`,"success"),window.closeModal(),typeof window.editImport=="function"?window.editImport(r):typeof window.reloadTab=="function"&&window.reloadTab("importaciones")}catch(h){window.showToast(h.message,"error"),P&&(P.disabled=!1,P.innerHTML='<i class="fas fa-lock-open mr-1.5"></i> Proceder con la Reapertura')}}))}catch(t){window.showToast("Error en diagnóstico de reapertura: "+t.message,"error")}}window.renderImportaciones=Le;window.editImport=r=>Kt(r,()=>{if(typeof window.reloadTab=="function")window.reloadTab("importaciones");else{const g=window.getPageContainer?window.getPageContainer(null,"importaciones"):document.getElementById("tab-pane-importaciones");g&&Le(g)}});window.viewImportDetail=Qa;window.confirmFinalizarImportacion=Ka;window.cancelImportDirect=Ja;window.openReopenImportModal=Ya;window.viewStageTx=r=>{window.closeModal(),setTimeout(()=>{typeof window.seeTxDetail=="function"?window.seeTxDetail(r):window.showToast("No se encontró el visualizador de transacciones.","error")},300)};async function Za(r,g){if(!r){window.showToast("Debes guardar la importación como borrador antes de vincular movimientos contables.","warning");return}const t=oa[g]||{label:g,name:g,puc:""};window.openModal(`Vincular Movimiento Contable · ${t.label}`,'<div class="p-8 text-center text-slate-400"><i class="fas fa-spinner fa-spin mr-2"></i>Buscando movimientos contables disponibles...</div>',"",!0);try{const m=await window.API.searchCandidateTxLinesForImport({limit:100,importId:r}),v=C=>C.length?C.map(N=>{var pt,bt,it,O;const $=((pt=N.expand)==null?void 0:pt.tx_id)||{},P=((bt=N.expand)==null?void 0:bt.third_party_id)||((it=$.expand)==null?void 0:it.third_party_id)||{},n=((O=N.expand)==null?void 0:O.account_id)||{},F=$.date||(N.created?N.created.slice(0,10):"—"),G=$.number||"Asiento",h=Number(N.debit||0),ot=Number(N.credit||0),z=N.import_invoice_ref||$.import_invoice_ref||"",ct=N.import_trm||$.import_trm||"",mt=!!(n.code&&n.code.startsWith("146505"));return`
          <tr class="hover:bg-slate-50 transition-colors border-b ${mt?"bg-blue-50/30":""}" data-cand-id="${N.id}">
            <td class="py-2.5 px-3 font-mono text-slate-600">${window.esc(F)}</td>
            <td class="py-2.5 px-3 font-mono font-bold text-blue-700">${window.esc(G)}</td>
            <td class="py-2.5 px-3">
              <div class="font-bold text-slate-800">${window.esc(P.name||"Sin Tercero")}</div>
              ${P.doc_number?`<div class="text-[10px] text-slate-400 font-mono">Doc: ${window.esc(P.doc_number)}</div>`:""}
            </td>
            <td class="py-2.5 px-3">
              <div class="flex items-center gap-1.5">
                <span class="font-mono font-semibold text-slate-700">${window.esc(n.code||"")}</span>
                ${mt?'<span class="badge badge-blue text-[9px] font-bold py-0.5 px-1.5"><i class="fas fa-bullseye mr-1"></i>Tránsito</span>':""}
              </div>
              <div class="text-[11px] text-slate-500">${window.esc(n.name||"")}</div>
            </td>
            <td class="py-2.5 px-3 text-right font-mono font-bold text-slate-900">${h>0?window.fmt(h):"—"}</td>
            <td class="py-2.5 px-3 text-right font-mono text-rose-600 font-medium">${ot>0?window.fmt(ot):"—"}</td>
            <td class="py-2.5 px-2" style="width:130px">
              <input type="text" id="cand-ref-${N.id}" class="form-input text-xs py-1 font-mono w-full" placeholder="Factura Ref" value="${window.esc(z)}">
            </td>
            <td class="py-2.5 px-2" style="width:85px">
              <input type="number" id="cand-trm-${N.id}" class="form-input text-xs py-1 font-mono text-right w-full" placeholder="TRM" value="${ct||""}">
            </td>
            <td class="py-2.5 px-3 text-center" style="width:95px">
              <button type="button" class="btn btn-primary btn-xs w-full py-1" onclick="window.doLinkCandidateTxLine('${N.id}', '${r}', '${g}')">
                <i class="fas fa-link mr-1"></i> Vincular
              </button>
            </td>
          </tr>
        `}).join(""):'<tr><td colspan="9" class="text-center py-8 text-slate-400"><i class="fas fa-circle-info mr-1"></i>No hay movimientos contables disponibles para vincular.</td></tr>',S=`
      <div class="space-y-4">
        <div class="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-start gap-2.5">
          <i class="fas fa-info-circle text-blue-600 mt-0.5 text-sm"></i>
          <div>
            <span class="font-bold">Asignación Inversa a la Etapa "${t.label}":</span>
            <p class="mt-0.5 text-blue-800">Selecciona el movimiento contable que respalda este costo. Al vincularlo, quedará asignado a la importación y alimentará la Hoja de Costos y la liquidación final.</p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <div class="relative flex-1">
            <input type="text" id="cand-filter-input" class="form-input text-xs w-full pl-8" placeholder="Filtrar por tercero, cuenta PUC, comprobante o factura...">
            <i class="fas fa-search absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
          </div>
        </div>

        <div class="border rounded-xl overflow-hidden bg-white max-h-[380px] overflow-y-auto">
          <table class="w-full text-xs text-left border-collapse" id="cand-table">
            <thead class="bg-slate-50 text-slate-600 font-semibold sticky top-0 border-b z-10">
              <tr>
                <th class="py-2.5 px-3">Fecha</th>
                <th class="py-2.5 px-3">Comprobante</th>
                <th class="py-2.5 px-3">Tercero</th>
                <th class="py-2.5 px-3">Cuenta PUC</th>
                <th class="py-2.5 px-3 text-right">Débito</th>
                <th class="py-2.5 px-3 text-right">Crédito</th>
                <th class="py-2.5 px-2">Factura Ref</th>
                <th class="py-2.5 px-2 text-right">TRM</th>
                <th class="py-2.5 px-3 text-center">Acción</th>
              </tr>
            </thead>
            <tbody id="cand-tbody" class="divide-y divide-slate-100">
              ${v(m)}
            </tbody>
          </table>
        </div>
      </div>
    `,B=`
      <button type="button" class="btn btn-outline" onclick="window.closeLinkTxModalAndReopen('${r}')">Cancelar</button>
    `;window.openModal(`Vincular Movimiento Contable · ${t.label}`,S,B,!0);const D=document.getElementById("cand-filter-input");D==null||D.addEventListener("input",()=>{const C=D.value.toLowerCase().trim(),N=C?m.filter(P=>{var ct,mt,pt,bt,it,O,st,nt,at,ft;const n=(((mt=(ct=P.expand)==null?void 0:ct.tx_id)==null?void 0:mt.number)||"").toLowerCase(),F=(((bt=(pt=P.expand)==null?void 0:pt.third_party_id)==null?void 0:bt.name)||"").toLowerCase(),G=(((O=(it=P.expand)==null?void 0:it.third_party_id)==null?void 0:O.doc_number)||"").toLowerCase(),h=((((nt=(st=P.expand)==null?void 0:st.account_id)==null?void 0:nt.code)||"")+" "+(((ft=(at=P.expand)==null?void 0:at.account_id)==null?void 0:ft.name)||"")).toLowerCase(),ot=(P.description||"").toLowerCase(),z=(P.import_invoice_ref||"").toLowerCase();return n.includes(C)||F.includes(C)||G.includes(C)||h.includes(C)||ot.includes(C)||z.includes(C)}):m,$=document.getElementById("cand-tbody");$&&($.innerHTML=v(N))})}catch(m){window.showToast(m.message,"error")}}async function to(r,g,t){var m,v;try{const S=((m=document.getElementById(`cand-ref-${r}`))==null?void 0:m.value.trim())||"",B=parseFloat(((v=document.getElementById(`cand-trm-${r}`))==null?void 0:v.value)||"0")||0;await window.API.linkTxLineToImport(r,g,t,S,B),window.showToast("Movimiento contable vinculado a la etapa con éxito","success"),window.closeModal(),setTimeout(()=>{Kt(g)},200)}catch(S){window.showToast(S.message,"error")}}async function eo(r,g){if(await ka({title:"Desvincular Movimiento Contable",message:"¿Estás seguro de desvincular este movimiento contable de la importación? El comprobante contable permanecerá intacto en contabilidad.",confirmLabel:"Desvincular",danger:!0}))try{await window.API.unlinkTxLineFromImport(r),window.showToast("Movimiento contable desvinculado con éxito","success"),window.closeModal(),setTimeout(()=>{Kt(g)},200)}catch(m){window.showToast(m.message,"error")}}function ao(r,g){window.closeModal(),setTimeout(()=>{typeof window.openNuevaTxModal=="function"?window.openNuevaTxModal({is_import:!0,import_id:r,import_concept:g,onSaved:()=>{Kt(r)}}):window.showToast("Módulo de transacciones no disponible.","error")},200)}function Sa(r){window.closeModal(),setTimeout(()=>{Kt(r)},200)}window.openLinkTxLineModal=Za;window.doLinkCandidateTxLine=to;window.unlinkStageTxLine=eo;window.openRegisterTxForImport=ao;window.closeLinkTxModalAndReopen=Sa;async function oo(r,g=0){var m;const t=document.getElementById("imp-payments-container");if(t){if(!r){t.innerHTML=`
      <div class="p-8 text-center bg-white rounded-xl border border-slate-200">
        <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3 text-xl">
          <i class="fas fa-circle-info"></i>
        </div>
        <h5 class="font-bold text-slate-800 text-sm">Importación en Borrador</h5>
        <p class="text-xs text-slate-400 mt-1 max-w-md mx-auto">
          Guarda la importación como borrador primero para comenzar a registrar, vincular y controlar los pagos y abonos realizados en tesorería.
        </p>
      </div>
    `;const v=document.getElementById("badge-tab-payments-count");v&&(v.textContent="0");return}t.innerHTML=`
    <div class="p-8 text-center text-slate-400">
      <i class="fas fa-spinner fa-spin mr-2"></i> Consultando pagos y desembolsos de la importación...
    </div>
  `;try{const v=await window.API.getImportPayments(r);let S=g>0?g:xe>0?xe:0;if(S<=0){const P=((m=document.getElementById("lbl-res-total-cop"))==null?void 0:m.textContent)||"";S=aa(P)}const B=v.reduce((P,n)=>P+(Number(n.paidAmount||n._amount)||0),0),D=Math.max(0,S-B),C=S>0?Math.min(100,Math.round(B/S*100)):B>0?100:0,N=document.getElementById("badge-tab-payments-count");N&&(N.textContent=String(v.length));const $=()=>v.length?v.map(P=>{var z,ct;const n=((z=P.expand)==null?void 0:z.third_party_id)||{},F=((ct=P.expand)==null?void 0:ct.tx_type_id)||{},G=P.date?P.date.slice(0,10):P.created?P.created.slice(0,10):"—",h=P.number||"Egreso",ot=F.code?`<span class="badge badge-gray text-[9px] font-mono mr-1">${window.esc(F.code)}</span>`:"";return`
          <tr class="hover:bg-slate-50 transition-colors border-b">
            <td class="py-2.5 px-3 font-mono text-slate-600">${window.esc(G)}</td>
            <td class="py-2.5 px-3">
              <div class="flex items-center gap-1">
                ${ot}
                <span class="font-mono font-bold text-blue-700">${window.esc(h)}</span>
              </div>
            </td>
            <td class="py-2.5 px-3">
              <div class="font-bold text-slate-800">${window.esc(n.name||"Sin Tercero")}</div>
              ${n.doc_number?`<div class="text-[10px] text-slate-400 font-mono">Doc: ${window.esc(n.doc_number)}</div>`:""}
            </td>
            <td class="py-2.5 px-3 text-slate-600 text-xs">
              <div>${window.esc(P.description||"Pago de Importación")}</div>
              ${P.notes?`<div class="text-[10px] text-slate-400 italic">${window.esc(P.notes)}</div>`:""}
            </td>
            <td class="py-2.5 px-3 font-mono text-[11px] text-slate-600">
              <i class="fas fa-building-columns mr-1 text-slate-400"></i>
              ${window.esc(P.bankAccountsText||"Caja / Bancos")}
            </td>
            <td class="py-2.5 px-3 text-right font-mono font-extrabold text-emerald-700 text-sm">
              ${window.fmt(P.paidAmount||P._amount||0)}
            </td>
            <td class="py-2.5 px-3 text-center">
              <div class="flex items-center justify-center gap-1.5">
                <button type="button" class="btn btn-outline btn-xs py-0.5 px-1.5 text-blue-600 hover:bg-blue-50" title="Ver detalle del comprobante" onclick="window.viewStageTx('${P.id}')">
                  <i class="fas fa-eye"></i>
                </button>
                <button type="button" class="btn btn-outline btn-xs py-0.5 px-1.5 text-rose-500 hover:bg-rose-50 border-rose-200" title="Desvincular pago de la importación" onclick="window.doUnlinkPaymentFromImport('${P.id}', '${r}')">
                  <i class="fas fa-link-slash"></i>
                </button>
              </div>
            </td>
          </tr>
        `}).join(""):`
          <tr>
            <td colspan="7" class="py-10 text-center text-slate-400">
              <div class="flex flex-col items-center justify-center gap-1.5">
                <i class="fas fa-money-bill-transfer text-2xl text-slate-300"></i>
                <span class="font-medium text-xs">No se han registrado pagos o abonos para esta importación.</span>
                <span class="text-[11px] text-slate-400">Usa los botones superiores para registrar un Comprobante de Egreso o vincular un movimiento existente.</span>
              </div>
            </td>
          </tr>
        `;t.innerHTML=`
      <div class="space-y-4">
        <!-- 4 KPIs Superiores de Control de Pagos -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div class="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Obligaciones</span>
              <div class="text-base font-extrabold text-slate-900 font-mono mt-0.5">${window.fmt(S)}</div>
              <div class="text-[10px] text-slate-400 mt-0.5">Costo total de la importación</div>
            </div>
            <div class="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-sm">
              <i class="fas fa-file-invoice-dollar"></i>
            </div>
          </div>

          <div class="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Pagado / Abonado</span>
              <div class="text-base font-extrabold text-emerald-700 font-mono mt-0.5">${window.fmt(B)}</div>
              <div class="text-[10px] text-emerald-600 font-semibold mt-0.5">${C}% del costo cubierto</div>
            </div>
            <div class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm">
              <i class="fas fa-circle-check"></i>
            </div>
          </div>

          <div class="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Saldo Pendiente</span>
              <div class="text-base font-black font-mono mt-0.5 ${D>0?"text-amber-600":"text-emerald-700"}">${window.fmt(D)}</div>
              <div class="text-[10px] text-slate-400 mt-0.5">${D>0?"Pendiente por desembolsar":"¡Importación 100% Pagada!"}</div>
            </div>
            <div class="w-9 h-9 rounded-xl ${D>0?"bg-amber-50 text-amber-600":"bg-emerald-50 text-emerald-600"} flex items-center justify-center text-sm">
              <i class="${D>0?"fas fa-hourglass-half":"fas fa-shield-check"}"></i>
            </div>
          </div>

          <div class="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Avance de Pago</span>
              <span class="font-mono text-xs font-bold text-indigo-700">${C}%</span>
            </div>
            <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden my-1">
              <div class="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full transition-all duration-300" style="width:${C}%"></div>
            </div>
            <div class="text-[10px] text-slate-400 text-right">${v.length} comprobante(s) de pago</div>
          </div>
        </div>

        <!-- Barra de Acciones de Pagos -->
        <div class="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <i class="fas fa-money-bill-transfer"></i>
            </div>
            <div>
              <h5 class="font-bold text-xs text-slate-800">Comprobantes de Pago y Desembolsos de Tesorería</h5>
              <p class="text-[11px] text-slate-500">Egresos, giros al exterior y anticipos cruzados vinculados a esta importación.</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="btn btn-outline btn-xs" onclick="window.openLinkPaymentModal('${r}')">
              <i class="fas fa-link mr-1 text-blue-600"></i> Vincular Pago Existente
            </button>
            <button type="button" class="btn btn-primary btn-xs" onclick="window.openRegisterPaymentForImport('${r}')">
              <i class="fas fa-plus mr-1"></i> Registrar Pago en Tesorería
            </button>
          </div>
        </div>

        <!-- Tabla de Pagos Registrados -->
        <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse" id="imp-payments-table">
              <thead class="bg-slate-50 text-slate-600 font-semibold border-b">
                <tr>
                  <th class="py-2.5 px-3">Fecha</th>
                  <th class="py-2.5 px-3">Comprobante Nro</th>
                  <th class="py-2.5 px-3">Tercero / Beneficiario</th>
                  <th class="py-2.5 px-3">Concepto / Notas</th>
                  <th class="py-2.5 px-3">Medio de Pago / Banco</th>
                  <th class="py-2.5 px-3 text-right">Monto Pagado (COP)</th>
                  <th class="py-2.5 px-3 text-center" style="width:90px">Acciones</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${$()}
              </tbody>
              ${v.length>0?`
                <tfoot class="bg-slate-50 font-bold border-t border-slate-200">
                  <tr>
                    <td colspan="5" class="py-2.5 px-3 text-slate-700">TOTAL PAGADO / ABONADO</td>
                    <td class="py-2.5 px-3 text-right font-mono font-extrabold text-emerald-800 text-sm">${window.fmt(B)}</td>
                    <td></td>
                  </tr>
                </tfoot>
              `:""}
            </table>
          </div>
        </div>
      </div>
    `}catch(v){t.innerHTML=`
      <div class="p-6 text-center text-rose-500 bg-white rounded-xl border border-rose-200">
        <i class="fas fa-triangle-exclamation mr-1"></i> Error al cargar pagos: ${v.message}
      </div>
    `}}}async function so(r){if(!r){window.showToast("Guarda la importación primero.","warning");return}window.openModal("Vincular Comprobante de Pago a la Importación",'<div class="p-8 text-center text-slate-400"><i class="fas fa-spinner fa-spin mr-2"></i>Buscando comprobantes de egreso disponibles...</div>',"",!0);try{const g=await window.API.searchCandidatePaymentsForImport({limit:80,importId:r}),t=B=>B.length?B.map(D=>{var n,F;const C=((n=D.expand)==null?void 0:n.third_party_id)||{},N=((F=D.expand)==null?void 0:F.tx_type_id)||{},$=D.date?D.date.slice(0,10):D.created?D.created.slice(0,10):"—",P=D._amount||D.total||0;return`
          <tr class="hover:bg-slate-50 transition-colors border-b">
            <td class="py-2.5 px-3 font-mono text-slate-600">${window.esc($)}</td>
            <td class="py-2.5 px-3">
              <span class="badge badge-gray text-[9px] font-mono mr-1">${window.esc(N.code||"TX")}</span>
              <strong class="font-mono text-blue-700">${window.esc(D.number||"S/N")}</strong>
            </td>
            <td class="py-2.5 px-3">
              <div class="font-bold text-slate-800">${window.esc(C.name||"Sin Tercero")}</div>
              ${C.doc_number?`<div class="text-[10px] text-slate-400 font-mono">Doc: ${window.esc(C.doc_number)}</div>`:""}
            </td>
            <td class="py-2.5 px-3 text-slate-600 text-xs">${window.esc(D.description||"")}</td>
            <td class="py-2.5 px-3 text-right font-mono font-bold text-emerald-700">${window.fmt(P)}</td>
            <td class="py-2.5 px-3 text-center">
              <button type="button" class="btn btn-primary btn-xs py-1" onclick="window.doLinkCandidatePayment('${D.id}', '${r}')">
                <i class="fas fa-link mr-1"></i> Vincular
              </button>
            </td>
          </tr>
        `}).join(""):'<tr><td colspan="6" class="text-center py-8 text-slate-400"><i class="fas fa-circle-info mr-1"></i>No hay comprobantes de pago pendientes de vincular.</td></tr>',m=`
      <div class="space-y-4">
        <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-start gap-2">
          <i class="fas fa-info-circle text-blue-600 mt-0.5"></i>
          <div>
            <span class="font-bold">Vincular Comprobante de Pago Existente:</span>
            <p class="text-blue-800 mt-0.5">Selecciona el comprobante de egreso o movimiento bancario que corresponda a esta importación para asociarlo al control de pagos y amortización.</p>
          </div>
        </div>

        <div class="relative">
          <input type="text" id="cand-payment-filter" class="form-input text-xs w-full pl-8" placeholder="Filtrar por comprobante, tercero, descripción o monto...">
          <i class="fas fa-search absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
        </div>

        <div class="border rounded-xl overflow-hidden bg-white max-h-[360px] overflow-y-auto">
          <table class="w-full text-xs text-left border-collapse">
            <thead class="bg-slate-50 text-slate-600 font-semibold sticky top-0 border-b z-10">
              <tr>
                <th class="py-2.5 px-3">Fecha</th>
                <th class="py-2.5 px-3">Comprobante</th>
                <th class="py-2.5 px-3">Tercero</th>
                <th class="py-2.5 px-3">Descripción</th>
                <th class="py-2.5 px-3 text-right">Monto</th>
                <th class="py-2.5 px-3 text-center" style="width:90px">Acción</th>
              </tr>
            </thead>
            <tbody id="cand-payment-tbody" class="divide-y divide-slate-100">
              ${t(g)}
            </tbody>
          </table>
        </div>
      </div>
    `,v=`
      <button type="button" class="btn btn-outline" onclick="window.closeLinkTxModalAndReopen('${r}')">Cancelar</button>
    `;window.openModal("Vincular Comprobante de Pago a la Importación",m,v,!0);const S=document.getElementById("cand-payment-filter");S==null||S.addEventListener("input",()=>{const B=S.value.toLowerCase().trim(),D=B?g.filter(N=>{var G,h;const $=(N.number||"").toLowerCase(),P=(((h=(G=N.expand)==null?void 0:G.third_party_id)==null?void 0:h.name)||"").toLowerCase(),n=(N.description||"").toLowerCase(),F=String(N._amount||N.total||"");return $.includes(B)||P.includes(B)||n.includes(B)||F.includes(B)}):g,C=document.getElementById("cand-payment-tbody");C&&(C.innerHTML=t(D))})}catch(g){window.showToast("Error al buscar comprobantes: "+g.message,"error")}}async function no(r,g){try{await window.API.linkPaymentToImport(r,g),window.showToast("Comprobante de pago vinculado exitosamente a la importación.","success"),Sa(g),setTimeout(()=>{typeof window.switchImpStageTab=="function"&&window.switchImpStageTab("payments")},400)}catch(t){window.showToast("Error al vincular pago: "+t.message,"error")}}async function io(r,g){var m;if(await ka({title:"Desvincular Comprobante de Pago",message:"¿Deseas desvincular este comprobante de pago de la importación?",confirmLabel:"Desvincular",danger:!0}))try{if(await window.API.unlinkPaymentFromImport(r),window.showToast("Comprobante desvinculado de la importación.","info"),typeof window.renderImportPaymentsView=="function"){const v=((m=document.getElementById("lbl-res-total-cop"))==null?void 0:m.textContent)||"",S=aa(v),B=xe>0?xe:S>0?S:0;window.renderImportPaymentsView(g,B)}}catch(v){window.showToast("Error al desvincular pago: "+v.message,"error")}}function ro(r){window.closeModal(),setTimeout(()=>{typeof window.openNuevaTxModal=="function"?window.openNuevaTxModal({is_import:!0,import_id:r,onSaved:()=>{Kt(r),setTimeout(()=>{typeof window.switchImpStageTab=="function"&&window.switchImpStageTab("payments")},300)}}):window.showToast("Módulo de transacciones no disponible.","error")},200)}window.renderImportPaymentsView=oo;window.openLinkPaymentModal=so;window.doLinkCandidatePayment=no;window.doUnlinkPaymentFromImport=io;window.openRegisterPaymentForImport=ro;async function Na(r=null){var g,t,m,v,S,B,D,C,N,$,P,n,F,G,h,ot,z,ct,mt,pt,bt,it,O,st,nt;try{const[at,ft]=await Promise.all([window.API.getImportConfig(),window.API.getAccounts(!0)]),ut=(e="")=>`<option value="">— Sin definir —</option>${ft.filter(p=>p.active&&Number(p.level)>=3).sort((p,c)=>p.code.localeCompare(c.code)).map(p=>`<option value="${window.esc(p.code)}"${p.code===e?" selected":""}>${window.esc(p.code)} — ${window.esc(p.name)}</option>`).join("")}`,yt=`
      <div class="space-y-5 text-sm" style="color:#374151; max-height: 70vh; overflow-y: auto;">
        <div class="rounded-xl border p-4" style="border-color:#E5E7EB;background:#FCFCFD">
          <h4 class="font-bold mb-1" style="color:#0D2137"><i class="fas fa-book mr-2"></i>Parámetros contables de importaciones</h4>
          <p class="text-xs mb-4" style="color:#6B7280">Estas cuentas se usan para debitar activos en tránsito, registrar IVA e individualizar los pasivos por cada tipo de gasto.</p>
          
          <h5 class="font-bold text-xs uppercase tracking-wider text-blue-700 mb-3 border-b pb-1">1. Cuentas de Activo y Tránsito (Débitos)</h5>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
            <div class="form-group">
              <label class="form-label font-bold text-xs">Mercancías en Tránsito</label>
              <select id="imp-cfg-transito" class="form-input py-1 text-xs">
                ${ut(((t=(g=at.accounting)==null?void 0:g.accounts)==null?void 0:t.transito_account_code)||"143505")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label font-bold text-xs">Inventario en Bodega</label>
              <select id="imp-cfg-inventario" class="form-input py-1 text-xs">
                ${ut(((v=(m=at.accounting)==null?void 0:m.accounts)==null?void 0:v.inventario_account_code)||"143501")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label font-bold text-xs">Anticipos a Proveedores</label>
              <select id="imp-cfg-anticipo" class="form-input py-1 text-xs">
                ${ut(((B=(S=at.accounting)==null?void 0:S.accounts)==null?void 0:B.anticipo_account_code)||"133025")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label font-bold text-xs">IVA Descontable por Importaciones</label>
              <select id="imp-cfg-iva" class="form-input py-1 text-xs">
                ${ut(((C=(D=at.accounting)==null?void 0:D.accounts)==null?void 0:C.iva_account_code)||"240810")}
              </select>
            </div>
          </div>

          <h5 class="font-bold text-xs uppercase tracking-wider text-blue-700 mb-3 border-b pb-1">2. Cuentas de Proveedores y Acreedores (Créditos)</h5>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label class="form-label font-bold text-xs">Proveedores de Mercancía</label>
              <select id="imp-cfg-fob" class="form-input py-1 text-xs">
                ${ut((($=(N=at.accounting)==null?void 0:N.accounts)==null?void 0:$.fob_payable_account_code)||"220505")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label font-bold text-xs">Flete Internacional</label>
              <select id="imp-cfg-freight" class="form-input py-1 text-xs">
                ${ut(((n=(P=at.accounting)==null?void 0:P.accounts)==null?void 0:n.freight_payable_account_code)||"233545")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label font-bold text-xs">Seguro Internacional</label>
              <select id="imp-cfg-insurance" class="form-input py-1 text-xs">
                ${ut(((G=(F=at.accounting)==null?void 0:F.accounts)==null?void 0:G.insurance_payable_account_code)||"233555")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label font-bold text-xs">Aduana / DIAN (Tasas y Brokerage)</label>
              <select id="imp-cfg-customs" class="form-input py-1 text-xs">
                ${ut(((ot=(h=at.accounting)==null?void 0:h.accounts)==null?void 0:ot.customs_payable_account_code)||"233595")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label font-bold text-xs">Arancel</label>
              <select id="imp-cfg-arancel" class="form-input py-1 text-xs">
                ${ut(((ct=(z=at.accounting)==null?void 0:z.accounts)==null?void 0:ct.arancel_payable_account_code)||"233595")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label font-bold text-xs">Transporte Local</label>
              <select id="imp-cfg-local-carrier" class="form-input py-1 text-xs">
                ${ut(((pt=(mt=at.accounting)==null?void 0:mt.accounts)==null?void 0:pt.local_carrier_payable_account_code)||"233545")}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label font-bold text-xs">Otros Gastos</label>
              <select id="imp-cfg-local-other" class="form-input py-1 text-xs">
                ${ut(((it=(bt=at.accounting)==null?void 0:bt.accounts)==null?void 0:it.local_other_payable_account_code)||"233595")}
              </select>
            </div>
          </div>
        </div>

        <div class="rounded-xl border p-4 bg-white" style="border-color:#E5E7EB">
          <h4 class="font-bold mb-1" style="color:#0D2137"><i class="fas fa-arrows-turn-to-dots text-purple-600 mr-2"></i>Metodología y Modo de Control de Costos</h4>
          <p class="text-xs mb-3" style="color:#6B7280">Define la metodología global con la que la empresa liquida y causa los costos de importación.</p>
          
          <div class="form-group">
            <label class="form-label font-bold text-xs">Modo de Causación Contable</label>
            <select id="imp-cfg-costing-mode" class="form-input py-1.5 text-xs font-semibold">
              <option value="direct" ${((O=at.costing)==null?void 0:O.mode)!=="inverse"?"selected":""}>Directo (Causación secuencial por etapas desde el formulario de importación)</option>
              <option value="inverse" ${((st=at.costing)==null?void 0:st.mode)==="inverse"?"selected":""}>Inverso (Lectura, visor y selector de transacciones acumuladas desde Contabilidad)</option>
            </select>
            <p class="text-[11px] text-gray-500 mt-1.5 leading-relaxed">
              <strong>Modo Inverso:</strong> En la captura de transacciones contables se marca cada comprobante/movimiento con el código de importación y su concepto (FOB, Flete, Seguro, Aduana, etc.). El módulo de importaciones transforma cada etapa en un visor de transacciones acumuladas, calculando automáticamente la Hoja de Costos con las cifras contables reales.
            </p>
          </div>
        </div>
      </div>
    `;window.openModal("Configuración de Importaciones",yt,`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-save-imp-config"><i class="fas fa-floppy-disk"></i> Guardar configuración</button>
    `,!1),(nt=document.getElementById("btn-save-imp-config"))==null||nt.addEventListener("click",async()=>{var o,p,c,s,d,l,f,R,E,u,i,x;const e=document.getElementById("btn-save-imp-config");e&&(e.disabled=!0,e.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Guardando...');try{const b=((o=document.getElementById("imp-cfg-transito"))==null?void 0:o.value)||"143505",T=((p=document.getElementById("imp-cfg-inventario"))==null?void 0:p.value)||"143501",I=((c=document.getElementById("imp-cfg-anticipo"))==null?void 0:c.value)||"133025",k=((s=document.getElementById("imp-cfg-iva"))==null?void 0:s.value)||"240810",rt=((d=document.getElementById("imp-cfg-fob"))==null?void 0:d.value)||"220505",w=((l=document.getElementById("imp-cfg-freight"))==null?void 0:l.value)||"233545",Q=((f=document.getElementById("imp-cfg-insurance"))==null?void 0:f.value)||"233555",_=((R=document.getElementById("imp-cfg-customs"))==null?void 0:R.value)||"233595",M=((E=document.getElementById("imp-cfg-arancel"))==null?void 0:E.value)||"233595",tt=((u=document.getElementById("imp-cfg-local-carrier"))==null?void 0:u.value)||"233545",U=((i=document.getElementById("imp-cfg-local-other"))==null?void 0:i.value)||"233595",Y={costing:{mode:((x=document.getElementById("imp-cfg-costing-mode"))==null?void 0:x.value)||"direct"},accounting:{accounts:{transito_account_code:b,inventario_account_code:T,anticipo_account_code:I,iva_account_code:k,fob_payable_account_code:rt,freight_payable_account_code:w,insurance_payable_account_code:Q,customs_payable_account_code:_,arancel_payable_account_code:M,local_carrier_payable_account_code:tt,local_other_payable_account_code:U}}};await window.API.saveImportConfig(Y),window.showToast("Configuración de importaciones guardada con éxito","success"),closeModal(),r&&r()}catch(b){window.showToast(b.message||"Error al guardar la configuración","error"),e&&(e.disabled=!1,e.innerHTML='<i class="fas fa-floppy-disk"></i> Guardar configuración')}})}catch(at){window.showToast("Error al cargar configuración: "+at.message,"error")}}window.openImportSettingsModal=Na;async function lo(r){var g,t;try{const m=await window.API.getImportTraceabilityData(r),v=m.import,S=m.lines,B=m.transactions,D=m.purchaseInvoices,C=(g=v.expand)==null?void 0:g.supplier_id,N=((t=Ee.find(h=>h.value===v.transport_type))==null?void 0:t.label)||v.transport_type||"—",$=S.map(h=>{var ct;const ot=(ct=h.expand)==null?void 0:ct.product_id,z=h.qty*h.fob_price*v.exchange_rate;return`
        <tr style="border-bottom:1px solid #E5E7EB">
          <td class="p-2 font-medium">
            ${ot?`${window.esc(ot.code)} - ${window.esc(ot.name)}`:window.esc(h.description||"—")}
            <div class="text-[10px] text-gray-400 mt-0.5">
              <span>Orig: ${window.esc(h.pais_origen||"—")}</span> | 
              <span>Cert: ${window.esc(h.certificado_origen_num||"—")}</span> | 
              <span>Pos: ${window.esc(h.posicion_arancelaria||"—")}</span> | 
              <span>P.Bruto: ${(h.peso_bruto_total||0).toFixed(2)} Kg</span>
            </div>
          </td>
          <td class="p-2 text-right">${window.fmtN(h.qty)}</td>
          <td class="p-2 text-right">${window.fmt(h.fob_price).replace("COP","")}</td>
          <td class="p-2 text-right">${window.fmt(z)}</td>
          <td class="p-2 text-right">${window.fmt(h.prorated_cost||0)}</td>
          <td class="p-2 text-right">${window.fmt(h.arancel_amount||0)}</td>
          <td class="p-2 text-right font-semibold text-blue-800">${window.fmt(h.unit_cost_cop||0)}</td>
          <td class="p-2 text-right font-bold text-gray-800">${window.fmt(h.total_cop||0)}</td>
        </tr>
      `}).join("");let P="";B.length?P=B.map(h=>{const ot=h.lines.reduce((z,ct)=>z+Math.max(ct.debit,ct.credit),0)/2;return`
          <tr style="border-bottom:1px solid #F3F4F6">
            <td class="p-2 font-mono font-bold text-blue-800">${window.esc(h.number)}</td>
            <td class="p-2">${h.date.slice(0,10)}</td>
            <td class="p-2 text-xs">${window.esc(h.description)}</td>
            <td class="p-2 text-xs font-semibold text-gray-700">${h.lines.map(z=>z.third_party_name).filter((z,ct,mt)=>z&&mt.indexOf(z)===ct).join(", ")||"—"}</td>
            <td class="p-2 text-right font-bold text-green-700">${window.fmt(ot)}</td>
          </tr>
        `}).join(""):P=`
        <tr>
          <td colspan="5" class="p-4 text-center text-gray-400 font-medium">
            <i class="fas fa-money-bill-transfer mr-2"></i>No se han registrado pagos o anticipos en tesorería para esta importación.
          </td>
        </tr>
      `;let n="";D.length?n=D.map(h=>{var ot,z;return`
        <tr style="border-bottom:1px solid #F3F4F6">
          <td class="p-2 font-mono font-bold text-blue-800">${window.esc(h.number)}</td>
          <td class="p-2">${h.date}</td>
          <td class="p-2 font-medium">${(ot=h.expand)!=null&&ot.supplier_id?window.esc(h.expand.supplier_id.name):"—"}</td>
          <td class="p-2">${(z=h.expand)!=null&&z.warehouse_id?window.esc(h.expand.warehouse_id.name):"—"}</td>
          <td class="p-2 text-right font-bold">${window.fmt(h.total)}</td>
        </tr>
      `}).join(""):n=`
        <tr>
          <td colspan="5" class="p-4 text-center text-gray-400 font-medium">
            <i class="fas fa-file-invoice mr-2"></i>No hay facturas de compra capitalizadas aún.
          </td>
        </tr>
      `;const F=`
      <div class="space-y-6 text-sm" style="color:#374151">
        <!-- Resumen General -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl" style="background:#F0FDF4;border:1px solid #BBF7D0">
          <div>
            <div class="text-[10px] text-green-700 uppercase font-bold tracking-wider">Nro Importación</div>
            <div class="text-base font-extrabold text-green-950">${window.esc(v.number)}</div>
          </div>
          <div>
            <div class="text-[10px] text-green-700 uppercase font-bold tracking-wider">Estado Logístico</div>
            <div class="mt-0.5"><span class="badge badge-green">${window.esc(window.translateStatus?window.translateStatus(v.status):v.status).toUpperCase()}</span></div>
          </div>
          <div>
            <div class="text-[10px] text-green-700 uppercase font-bold tracking-wider">Proveedor FOB</div>
            <div class="text-sm font-semibold text-green-900">${C?window.esc(C.name):"—"}</div>
          </div>
          <div>
            <div class="text-[10px] text-green-700 uppercase font-bold tracking-wider">Valor Total Landed</div>
            <div class="text-base font-extrabold text-green-950">${window.fmt(v.total)}</div>
          </div>
        </div>

        <!-- 1. Desglose de Costos de Productos -->
        <div class="border rounded-xl overflow-hidden" style="border-color:#E5E7EB">
          <div class="px-4 py-2" style="background:#F9FAFB;border-bottom:1px solid #E5E7EB">
            <span class="text-sm font-bold text-gray-800"><i class="fas fa-boxes-packing mr-2 text-blue-700"></i>Costeo Unitario Prorrateado (Landed Cost)</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs" style="border-collapse:collapse">
              <thead class="bg-gray-50 text-gray-500 font-semibold" style="border-bottom:1px solid #E5E7EB">
                <tr>
                  <th class="p-2 text-left">Producto</th>
                  <th class="p-2 text-right">Cant.</th>
                  <th class="p-2 text-right">FOB (${v.currency})</th>
                  <th class="p-2 text-right">FOB (COP)</th>
                  <th class="p-2 text-right">Fletes/Seg (COP)</th>
                  <th class="p-2 text-right">Aranceles (COP)</th>
                  <th class="p-2 text-right">Costo Unit Landed</th>
                  <th class="p-2 text-right">Total Landed</th>
                </tr>
              </thead>
              <tbody>
                ${$}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 2. Pagos y Anticipos (Tesorería) -->
        <div class="border rounded-xl overflow-hidden" style="border-color:#E5E7EB">
          <div class="px-4 py-2" style="background:#F9FAFB;border-bottom:1px solid #E5E7EB">
            <span class="text-sm font-bold text-gray-800"><i class="fas fa-money-bill-transfer mr-2 text-blue-700"></i>Pagos y Anticipos Contabilizados en Tesorería</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs" style="border-collapse:collapse">
              <thead class="bg-gray-50 text-gray-500 font-semibold" style="border-bottom:1px solid #E5E7EB">
                <tr>
                  <th class="p-2 text-left">Nro Transacción</th>
                  <th class="p-2 text-left">Fecha</th>
                  <th class="p-2 text-left">Concepto</th>
                  <th class="p-2 text-left">Tercero / Beneficiario</th>
                  <th class="p-2 text-right">Monto Pagado</th>
                </tr>
              </thead>
              <tbody>
                ${P}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 3. Facturas de Compra Generadas -->
        <div class="border rounded-xl overflow-hidden" style="border-color:#E5E7EB">
          <div class="px-4 py-2" style="background:#F9FAFB;border-bottom:1px solid #E5E7EB">
            <span class="text-sm font-bold text-gray-800"><i class="fas fa-file-invoice mr-2 text-blue-700"></i>Facturas de Compra (FC) de Capitalización</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs" style="border-collapse:collapse">
              <thead class="bg-gray-50 text-gray-500 font-semibold" style="border-bottom:1px solid #E5E7EB">
                <tr>
                  <th class="p-2 text-left">Nro Factura</th>
                  <th class="p-2 text-left">Fecha</th>
                  <th class="p-2 text-left">Proveedor</th>
                  <th class="p-2 text-left">Bodega</th>
                  <th class="p-2 text-right">Monto Total</th>
                </tr>
              </thead>
              <tbody>
                ${n}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;window.openModal(`Reporte de Trazabilidad Completa — ${v.number}`,F,`
      <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
      <button class="btn btn-primary" id="btn-print-traceability"><i class="fas fa-print mr-2"></i>Imprimir Reporte</button>
    `,!0),setTimeout(()=>{var h;(h=document.getElementById("btn-print-traceability"))==null||h.addEventListener("click",async()=>{const ot=await co(m),z=window.open("","_blank","width=950,height=800");z&&(z.document.write(ot),z.document.close())})},150)}catch(m){window.showToast("Error al cargar trazabilidad: "+m.message,"error")}}async function co(r){var P,n;const g=r.import,t=r.lines,m=r.transactions,v=r.purchaseInvoices,S=(P=g.expand)==null?void 0:P.supplier_id,B=((n=Ee.find(F=>F.value===g.transport_type))==null?void 0:n.label)||g.transport_type||"—";let D={name:"",nit:"",address:"",phone:"",email:""};try{const F=await window.pb.listAll("settings",{}),G=Object.fromEntries(F.map(h=>[h.key,h.value||""]));D={name:G.company_name||"",nit:G.company_nit||"",address:G.company_address||"",phone:G.company_phone||"",email:G.company_email||""}}catch{}const C=t.map(F=>{var ot;const G=(ot=F.expand)==null?void 0:ot.product_id,h=F.qty*F.fob_price*g.exchange_rate;return`
      <tr style="border-bottom:1px solid #E5E7EB">
        <td style="padding:6px;font-size:11px">
          ${G?`${window.esc(G.code)} - ${window.esc(G.name)}`:window.esc(F.description||"—")}
          <div style="font-size:9px;color:#6B7280;margin-top:2px">
            <span>Orig: ${window.esc(F.pais_origen||"—")}</span> | 
            <span>Cert: ${window.esc(F.certificado_origen_num||"—")}</span> | 
            <span>Pos: ${window.esc(F.posicion_arancelaria||"—")}</span> | 
            <span>P.Bruto: ${(F.peso_bruto_total||0).toFixed(2)} Kg</span>
          </div>
        </td>
        <td style="padding:6px;text-align:right;font-size:11px">${window.fmtN(F.qty)}</td>
        <td style="padding:6px;text-align:right;font-size:11px">${window.fmt(F.fob_price).replace("COP","")}</td>
        <td style="padding:6px;text-align:right;font-size:11px">${window.fmt(h)}</td>
        <td style="padding:6px;text-align:right;font-size:11px">${window.fmt(F.prorated_cost||0)}</td>
        <td style="padding:6px;text-align:right;font-size:11px">${window.fmt(F.arancel_amount||0)}</td>
        <td style="padding:6px;text-align:right;font-size:11px;font-weight:bold">${window.fmt(F.unit_cost_cop||0)}</td>
        <td style="padding:6px;text-align:right;font-size:11px;font-weight:bold">${window.fmt(F.total_cop||0)}</td>
      </tr>
    `}).join(""),N=m.length?m.map(F=>{const G=F.lines.reduce((h,ot)=>h+Math.max(ot.debit,ot.credit),0)/2;return`
          <tr style="border-bottom:1px solid #E5E7EB">
            <td style="padding:6px;font-size:11px;font-family:monospace">${window.esc(F.number)}</td>
            <td style="padding:6px;font-size:11px">${F.date.slice(0,10)}</td>
            <td style="padding:6px;font-size:11px">${window.esc(F.description)}</td>
            <td style="padding:6px;font-size:11px">${F.lines.map(h=>h.third_party_name).filter((h,ot,z)=>h&&z.indexOf(h)===ot).join(", ")}</td>
            <td style="padding:6px;text-align:right;font-size:11px;font-weight:bold;color:#1D6F42">${window.fmt(G)}</td>
          </tr>
        `}).join(""):'<tr><td colspan="5" style="padding:10px;text-align:center;color:#9CA3AF;font-style:italic">No hay transacciones registradas en tesorería.</td></tr>',$=v.length?v.map(F=>{var G,h;return`
        <tr style="border-bottom:1px solid #E5E7EB">
          <td style="padding:6px;font-size:11px;font-family:monospace">${window.esc(F.number)}</td>
          <td style="padding:6px;font-size:11px">${F.date}</td>
          <td style="padding:6px;font-size:11px">${(G=F.expand)!=null&&G.supplier_id?window.esc(F.expand.supplier_id.name):"—"}</td>
          <td style="padding:6px;font-size:11px">${(h=F.expand)!=null&&h.warehouse_id?window.esc(F.expand.warehouse_id.name):"—"}</td>
          <td style="padding:6px;text-align:right;font-size:11px;font-weight:bold">${window.fmt(F.total)}</td>
        </tr>
      `}).join(""):'<tr><td colspan="5" style="padding:10px;text-align:center;color:#9CA3AF;font-style:italic">No hay facturas de compra capitalizadas.</td></tr>';return`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Trazabilidad Importación ${g.number}</title>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #1F2937; padding: 20px; line-height: 1.4; }
        .header { display: flex; justify-content: space-between; margin-bottom: 20px; border-bottom: 2px solid #7C3AED; padding-bottom: 10px; }
        .company-info h1 { font-size: 18px; margin: 0; color: #0D2137; }
        .company-info p { font-size: 11px; color: #6B7280; margin: 2px 0; }
        .doc-title { text-align: right; }
        .doc-title h2 { font-size: 20px; color: #7C3AED; margin: 0; }
        .doc-title p { font-size: 12px; margin: 2px 0; font-weight: bold; }
        .summary-box { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; background: #F3F4F6; border-radius: 8px; padding: 12px; margin-bottom: 20px; }
        .summary-card { font-size: 11px; }
        .summary-card span { display: block; color: #6B7280; font-weight: bold; text-transform: uppercase; margin-bottom: 2px; }
        .summary-card strong { font-size: 13px; color: #111827; }
        .section-title { font-size: 13px; font-weight: bold; color: #0D2137; margin: 15px 0 6px; text-transform: uppercase; border-left: 3px solid #7C3AED; padding-left: 8px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
        th { background: #F9FAFB; padding: 6px; text-align: left; font-size: 11px; color: #4B5563; border-bottom: 1px solid #E5E7EB; }
        td { padding: 6px; font-size: 11px; border-bottom: 1px solid #F3F4F6; }
        .text-right { text-align: right; }
        .no-print { text-align: center; margin-top: 30px; }
        .btn-print { padding: 8px 20px; background: #7C3AED; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; }
        @media print { .no-print { display: none; } }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="company-info">
          <h1>${window.esc(D.name)}</h1>
          <p>NIT: ${window.esc(D.nit)}</p>
          <p>${window.esc(D.address)}</p>
          <p>${window.esc(D.phone)} | ${window.esc(D.email)}</p>
        </div>
        <div class="doc-title">
          <h2>Trazabilidad de Importación</h2>
          <p>Referencia: ${window.esc(g.number)}</p>
        </div>
      </div>

      <div class="summary-box">
        <div class="summary-card"><span>Proveedor FOB</span><strong>${S?window.esc(S.name):"—"}</strong></div>
        <div class="summary-card"><span>Medio Transporte</span><strong>${B}</strong></div>
        <div class="summary-card"><span>B/L o AWB</span><strong>${window.esc(g.bl_awb||"—")}</strong></div>
        <div class="summary-card"><span>TRM (COP)</span><strong>${window.fmt(g.exchange_rate).replace("COP","")}</strong></div>
      </div>

      <div class="summary-box" style="background:#ECFDF5; border:1px solid #A7F3D0">
        <div class="summary-card"><span>FOB Mercancía (COP)</span><strong>${window.fmt(g.fob_total*g.exchange_rate)}</strong></div>
        <div class="summary-card"><span>Fletes + Seguros (COP)</span><strong>${window.fmt(g.total_gastos_cif||0)}</strong></div>
        <div class="summary-card"><span>Aranceles DIAN (COP)</span><strong>${window.fmt(g.arancel_total||0)}</strong></div>
        <div class="summary-card"><span>Landed Cost Total (COP)</span><strong>${window.fmt(g.total)}</strong></div>
      </div>

      <div class="section-title">1. Liquidación de Costeo por Producto</div>
      <table>
        <thead>
          <tr>
            <th>Producto</th>
            <th class="text-right">Cant.</th>
            <th class="text-right">FOB (${g.currency})</th>
            <th class="text-right">FOB (COP)</th>
            <th class="text-right">Fletes/Seg (COP)</th>
            <th class="text-right">Aranceles (COP)</th>
            <th class="text-right">Costo Unit Landed</th>
            <th class="text-right">Total Landed</th>
          </tr>
        </thead>
        <tbody>
          ${C}
        </tbody>
      </table>

      <div class="section-title">2. Relación de Egresos y Pagos (Tesorería)</div>
      <table>
        <thead>
          <tr>
            <th>Transacción</th>
            <th>Fecha</th>
            <th>Concepto / Notas</th>
            <th>Tercero Beneficiario</th>
            <th class="text-right">Valor Pagado</th>
          </tr>
        </thead>
        <tbody>
          ${N}
        </tbody>
      </table>

      <div class="section-title">3. Facturación de Compra Asociada (Capitalización)</div>
      <table>
        <thead>
          <tr>
            <th>Nro Factura</th>
            <th>Fecha</th>
            <th>Proveedor</th>
            <th>Bodega Destino</th>
            <th class="text-right">Total Facturado</th>
          </tr>
        </thead>
        <tbody>
          ${$}
        </tbody>
      </table>

      <div class="no-print">
        <button class="btn-print" onclick="window.print()">Imprimir Reporte</button>
      </div>
    </body>
    </html>
  `}window.viewImportTraceability=lo;window.openImportForm=Kt;async function po(r){var g,t;try{window.showToast("Generando Informe Oficial...","info");const[m,v,S,B,D,C,N,$,P,n]=await Promise.all([window.pb.get("imports",r,{expand:"supplier_id"}),window.API.getImportLines(r),window.API.getImportInvoices(r).catch(()=>[]),window.API.getImportPalletConfigs(r).catch(()=>[]),window.pb.listAll("transactions",{filter:`import_id = "${r}" || description ~ "${r}" || number ~ "${r}"`,expand:"third_party_id"}).catch(()=>[]),window.pb.listAll("settings",{}).catch(()=>[]),window.API.getWarehouses(!0).catch(()=>[]),window.API.getImportLotConfigs(r).catch(()=>[]),window.API.getImportTxLines(r).catch(()=>[]),window.API.getImportConfig().catch(()=>({costing:{mode:"direct"}}))]),F=((g=n==null?void 0:n.costing)==null?void 0:g.mode)==="inverse",G=Object.fromEntries(C.map(i=>[i.key,i.value||""])),h={name:G.company_name||"EMPRESA IMPORTADORA",nit:G.company_nit||"NIT NO REGISTRADO",address:G.company_address||"",phone:G.company_phone||"",email:G.company_email||"",city:G.company_city||"Colombia"},ot=new Map;(D||[]).forEach(i=>ot.set(i.id,i)),(P||[]).forEach(i=>{var x,b;(x=i.expand)!=null&&x.tx_id&&ot.set(i.expand.tx_id.id,{...i.expand.tx_id,expand:{third_party_id:i.expand.third_party_id||((b=i.expand.tx_id.expand)==null?void 0:b.third_party_id)}})});const z=Array.from(ot.values()),ct=(i,x)=>{const b=(P||[]).filter(T=>T.import_concept===i);if(b.length>0){const T=b.reduce((I,k)=>I+(Number(k.debit||0)-Number(k.credit||0)),0);if(T>0)return T}if(m.stage_expenses){const I=(Array.isArray(m.stage_expenses[i])?m.stage_expenses[i]:m.stage_expenses[i]?[m.stage_expenses[i]]:[]).reduce((k,rt)=>k+Number(rt.amount||rt.cost||0)*Number(rt.trm||1),0);if(I>0)return I}return x},mt=m.exchange_rate||1,pt=ct("fob",(m.fob_total||0)*mt),bt=ct("freight",(m.freight_cost||0)*(m.freight_trm||m.freight_exchange_rate||mt)),it=ct("insurance",(m.insurance_cost||0)*(m.insurance_trm||m.insurance_exchange_rate||mt)),O=pt+bt+it,st=ct("customs",Number(m.gastos_nacionalizacion)||0),nt=ct("local_carrier",(Number(m.transporte_nacional)||0)*(Number(m.local_carrier_trm)||1)),at=ct("local_other",(Number(m.otros_gastos)||0)*(Number(m.local_other_trm)||1)),ft=ct("bank_fees",(Number(m.bank_fees_cost)||0)*(Number(m.bank_fees_trm)||1));let ut=0,yt=0,a=0,e=0,o=0,p=0;const c=v.map((i,x)=>{var et,H;const b=(et=i.expand)==null?void 0:et.product_id,T=(H=i.expand)==null?void 0:H.supplier_id,I=Number(i.qty)||0,k=Number(i.fob_price)||0,rt=I*k,w=rt*mt,Q=Number(i.arancel_rate)||0,_=Number(i.iva_rate)||0,M=F?0:Number(i.arancel_amount)||w*(Q/100),tt=(w+M)*(_/100),U=Number(i.prorated_cost)||0,X=Number(i.unit_cost_cop)||(I>0?(w+U)/I:0),Y=Number(i.total_cop)||I*X,L=Number(i.peso_neto_total)||(b!=null&&b.peso_neto?b.peso_neto*I:0),A=Number(i.peso_bruto_total)||(b!=null&&b.peso_bruto?b.peso_bruto*I:0),j=Number(i.cubic_meters_total)||0;ut+=M,yt+=tt,a+=A,e+=L,o+=j,p+=I;const K=oe((b==null?void 0:b.unit)||i.unit);return{itemNo:x+1,code:(b==null?void 0:b.code)||"S/C",name:(b==null?void 0:b.name)||i.description||"Producto",nandina:i.posicion_arancelaria||(b==null?void 0:b.posicion_arancelaria)||"—",originCountry:i.pais_origen||(b==null?void 0:b.pais_origen)||"—",certOrigin:i.certificado_origen_num||"—",unit:K,rawUnit:(b==null?void 0:b.unit)||i.unit||"",qty:I,fobUnit:k,fobLineDivisa:rt,fobLineCop:w,arRate:Q,arVal:M,ivaRate:_,ivaVal:tt,prorated:U,unitCost:X,totalCost:Y,lotNumber:(()=>{const q=($||[]).filter(V=>V.import_line_id===i.id||!V.import_line_id&&V.product_id===i.product_id);return q.length>0?q.map(V=>`${V.lot_number} (${Number(V.qty||0).toLocaleString("es-CO",{maximumFractionDigits:3})})`).join(", "):i.lot_number||"—"})(),expiryDate:(()=>{const q=($||[]).filter(V=>V.import_line_id===i.id||!V.import_line_id&&V.product_id===i.product_id);return q.length>0?q.map(V=>V.expiry_date?V.expiry_date.split(" ")[0]:"S/F").join(", "):i.expiry_date?i.expiry_date.split(" ")[0]:"—"})(),manifest:i.manifest_number||"—",grossKg:A,netKg:L,cbm:j,supplierName:(T==null?void 0:T.name)||"—"}});!F&&ut===0&&Number(m.arancel_total)>0&&(ut=Number(m.arancel_total));const s=st+nt+at+ft,d=Number(m.total)||O+ut+s,l=z.find(i=>i.id===m.capitalization_tx_id)||z.find(i=>{var x,b,T;return((x=i.number)==null?void 0:x.startsWith("IMP-"))||((b=i.number)==null?void 0:b.startsWith("FC-"))||((T=i.description)==null?void 0:T.includes("Capitalización"))})||null,f=((t=N.find(i=>i.id===m.warehouse_id))==null?void 0:t.name)||"Bodega Principal",R={company:h,imp:m,lines:c,importInvoices:S,palletConfigs:B,txs:z,linkedTxLines:P,warehouses:N,destinationWarehouse:f,capTx:l,summary:{totalUnits:p,totalGrossKg:a,totalNetKg:e,totalCbm:o,fobCop:pt,freightCop:bt,insuranceCop:it,cifCop:O,arancelCop:ut,customsCop:st,carrierCop:nt,portOtherCop:at,bankFeesCop:ft,otherCostsCop:s,ivaCop:yt,grandTotalCop:d}},E=`
      <div class="space-y-6 text-slate-800">
        <!-- Encabezado Corporativo y Legal -->
        <div class="p-5 rounded-2xl bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 text-white shadow-md">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-widest bg-blue-500/30 text-blue-200 border border-blue-400/40">
                  DOCUMENTO OFICIAL AUDITORÍA
                </span>
                <span class="badge ${m.status==="recibido"?"badge-emerald":"badge-amber"} text-xs uppercase font-bold">
                  ${m.status==="recibido"?"✓ CAPITALIZADA / NACIONALIZADA":m.status.toUpperCase()}
                </span>
              </div>
              <h2 class="text-2xl font-black tracking-tight mt-1">INFORME TÉCNICO DE IMPORTACIÓN Y COSTOS</h2>
              <p class="text-xs text-blue-200 mt-0.5">Liquidación Aduanera, Estructura Landed Cost CIF y Certificación Contable Oficial</p>
            </div>
            <div class="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20 text-right min-w-[200px]">
              <div class="text-[10px] text-blue-200 uppercase font-bold tracking-wider">Operación Aduanera</div>
              <div class="text-xl font-black font-mono tracking-wide text-white">${window.esc(m.number)}</div>
              <div class="text-xs text-blue-200 font-semibold mt-0.5">TRM Oficial: <span class="font-bold text-white font-mono">$ ${window.fmtN(m.exchange_rate)}</span></div>
            </div>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/15 text-xs">
            <div>
              <span class="text-[10px] text-blue-300 block uppercase font-bold">Empresa Importadora:</span>
              <span class="font-bold">${window.esc(h.name)}</span>
              <span class="block text-[11px] text-blue-200 font-mono">NIT: ${window.esc(h.nit)}</span>
            </div>
            <div>
              <span class="text-[10px] text-blue-300 block uppercase font-bold">Incoterm & Modalidad:</span>
              <span class="font-bold">${window.esc(m.incoterm||"FOB")} — ${m.is_consolidated?"Consolidada (Multi-Prov)":"Directa"}</span>
              <span class="block text-[11px] text-blue-200">Moneda: ${window.esc(m.currency)}</span>
            </div>
            <div>
              <span class="text-[10px] text-blue-300 block uppercase font-bold">Bodega de Destino:</span>
              <span class="font-bold">${window.esc(f)}</span>
              <span class="block text-[11px] text-blue-200">Fecha Reg: ${m.date?m.date.split(" ")[0]:"—"}</span>
            </div>
            <div>
              <span class="text-[10px] text-blue-300 block uppercase font-bold">Comprobante Contable:</span>
              <span class="font-mono font-extrabold ${l?"text-emerald-300":"text-amber-300"}">${l?window.esc(l.number):"Pendiente de Cierre"}</span>
              <span class="block text-[11px] text-blue-200">Estado: ${l?"Contabilizado":"Borrador/En Proceso"}</span>
            </div>
          </div>
        </div>

        <!-- 7 Etapas del Landed Cost (Caja Resumen Ejecutiva) -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
          <div class="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 class="text-xs uppercase font-extrabold tracking-wider text-slate-600 flex items-center gap-2">
              <i class="fas fa-layer-group text-blue-600"></i> Estructura de Liquidación y Formación de Costos (Landed Cost 7 Etapas)
            </h3>
            <span class="text-xs font-mono font-bold text-slate-500">Valores en COP</span>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2.5 mt-3">
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] text-slate-500 font-bold uppercase block">1. FOB Mercancía</span>
              <div class="text-xs font-black font-mono text-slate-800 mt-1">${window.fmt(pt)}</div>
              <span class="text-[10px] text-slate-400 font-mono">${window.fmtN(m.fob_total)} ${m.currency}</span>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] text-slate-500 font-bold uppercase block">2. Fletes Int.</span>
              <div class="text-xs font-black font-mono text-slate-800 mt-1">${window.fmt(bt)}</div>
              <span class="text-[10px] text-slate-400 font-mono">${bt>0?window.fmtN(bt/mt)+" "+m.currency:"—"}</span>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] text-slate-500 font-bold uppercase block">3. Seguros Int.</span>
              <div class="text-xs font-black font-mono text-slate-800 mt-1">${window.fmt(it)}</div>
              <span class="text-[10px] text-slate-400 font-mono">${it>0?window.fmtN(it/mt)+" "+m.currency:"—"}</span>
            </div>
            <div class="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200">
              <span class="text-[10px] text-amber-800 font-bold uppercase block">4. Aranceles / DIAN</span>
              <div class="text-xs font-black font-mono text-amber-900 mt-1">${window.fmt(ut+st)}</div>
              <span class="text-[10px] text-amber-700 font-semibold">${ut>0?"Aranceles + Aduana":"Gastos Aduaneros"}</span>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-[10px] text-slate-500 font-bold uppercase block">5. Transporte Nac.</span>
              <div class="text-xs font-black font-mono text-slate-800 mt-1">${window.fmt(nt)}</div>
              <span class="text-[10px] text-slate-400 font-semibold">Flete Terrestre</span>
            </div>
            <div class="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200">
              <span class="text-[10px] text-indigo-800 font-bold uppercase block">6. Portuarios / Otros</span>
              <div class="text-xs font-black font-mono text-indigo-900 mt-1">${window.fmt(at)}</div>
              <span class="text-[10px] text-indigo-700 font-semibold">Nacionalización</span>
            </div>
            <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
              <span class="text-[10px] text-emerald-800 font-bold uppercase block">7. Gastos Bancarios</span>
              <div class="text-xs font-black font-mono text-emerald-900 mt-1">${window.fmt(ft)}</div>
              <span class="text-[10px] text-emerald-700 font-semibold">Comisiones Giros</span>
            </div>
          </div>

          <div class="mt-3 pt-3 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between bg-gradient-to-r from-slate-50 to-blue-50/50 p-3 rounded-xl">
            <div class="flex items-center gap-4 text-xs">
              <div><span class="text-slate-500 font-semibold">Total Ítems:</span> <span class="font-bold text-slate-900 font-mono">${c.length}</span></div>
              <div><span class="text-slate-500 font-semibold">Total Unidades:</span> <span class="font-bold text-slate-900 font-mono">${window.fmtN(p)}</span></div>
              <div><span class="text-slate-500 font-semibold">Peso Bruto:</span> <span class="font-bold text-slate-900 font-mono">${a.toFixed(2)} Kg</span></div>
              <div><span class="text-slate-500 font-semibold">Volumen Total:</span> <span class="font-bold text-slate-900 font-mono">${o.toFixed(3)} m³</span></div>
            </div>
            <div class="text-right mt-2 md:mt-0">
              <span class="text-xs uppercase font-extrabold text-blue-900 mr-2">Total Capitalizado en Bodega:</span>
              <span class="text-xl font-black font-mono text-blue-950">${window.fmt(d)}</span>
            </div>
          </div>
        </div>

        <!-- Matriz Completa de Mercancías -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 class="text-sm font-bold text-slate-800 flex items-center gap-2">
                <i class="fas fa-boxes-stacked text-blue-600"></i> Matriz de Mercancías Importadas y Desglose Aduanero
              </h3>
              <p class="text-[11px] text-slate-500 mt-0.5">Clasificación arancelaria, unidades humanizadas, soporte aduanero y prorrateo individual</p>
            </div>
            <span class="badge badge-blue font-mono font-bold text-xs">${c.length} líneas</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse" style="min-width: 1100px">
              <thead>
                <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px]">
                  <th class="p-2.5">#</th>
                  <th class="p-2.5">Producto & Posición NANDINA</th>
                  <th class="p-2.5">Origen & Manifiesto</th>
                  <th class="p-2.5 text-right">Cantidad & Unidad</th>
                  <th class="p-2.5 text-right">FOB Unit (${m.currency})</th>
                  <th class="p-2.5 text-right">Total FOB (${m.currency})</th>
                  <th class="p-2.5 text-right">Arancel %</th>
                  <th class="p-2.5 text-right">Gastos Prorrateados</th>
                  <th class="p-2.5 text-right">Costo Unit COP</th>
                  <th class="p-2.5 text-right">Costo Total COP</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 font-mono">
                ${c.map(i=>`
                  <tr class="hover:bg-blue-50/30 transition-colors">
                    <td class="p-2.5 font-bold text-slate-400">${i.itemNo}</td>
                    <td class="p-2.5 font-sans">
                      <div class="font-bold text-slate-900 text-xs">[${window.esc(i.code)}] ${window.esc(i.name)}</div>
                      <div class="text-[10px] text-blue-700 font-mono mt-0.5 font-semibold">NANDINA: ${window.esc(i.nandina)}</div>
                    </td>
                    <td class="p-2.5 font-sans">
                      <div class="text-slate-800 text-xs font-semibold">${window.esc(i.originCountry)}</div>
                      <div class="text-[10px] text-slate-500 font-mono">Manif: ${window.esc(i.manifest)}</div>
                    </td>
                    <td class="p-2.5 text-right">
                      <div class="font-black text-slate-900">${window.fmtN(i.qty)}</div>
                      <div class="text-[10px] text-blue-800 font-sans font-bold">${window.esc(i.unit)}</div>
                    </td>
                    <td class="p-2.5 text-right font-semibold">${window.fmt(i.fobUnit).replace("COP","")}</td>
                    <td class="p-2.5 text-right font-bold text-slate-800">${window.fmt(i.fobLineDivisa).replace("COP","")}</td>
                    <td class="p-2.5 text-right text-amber-900 font-bold">${i.arRate}%</td>
                    <td class="p-2.5 text-right text-slate-600">${window.fmt(i.prorated)}</td>
                    <td class="p-2.5 text-right font-extrabold text-blue-900">${window.fmt(i.unitCost)}</td>
                    <td class="p-2.5 text-right font-black text-slate-900">${window.fmt(i.totalCost)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        ${m.is_consolidated&&S.length>0?`
          <!-- Relación de Proveedores y Facturas Consolidadas -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
            <h3 class="text-xs uppercase font-extrabold tracking-wider text-slate-600 mb-3 flex items-center gap-2">
              <i class="fas fa-file-invoice-dollar text-emerald-600"></i> Relación de Proveedores y Facturas Consolidadas
            </h3>
            <div class="overflow-x-auto rounded-xl border border-slate-200">
              <table class="w-full text-xs text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 text-[10px] uppercase">
                    <th class="p-2">Factura Nro.</th>
                    <th class="p-2">Proveedor / Tercero</th>
                    <th class="p-2 text-right">Monto Divisa</th>
                    <th class="p-2 text-right">% Asignación Costos</th>
                    <th class="p-2 text-right">Costo Liquidado (COP)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 font-mono">
                  ${S.map(i=>{var I,k;const x=((I=i.expand)==null?void 0:I.supplier_id)||((k=i.expand)==null?void 0:k.third_party_id),b=Number(i.cost_distribution_pct)||0,T=d*(b/100);return`
                      <tr>
                        <td class="p-2 font-bold text-blue-900">${window.esc(i.invoice_number)}</td>
                        <td class="p-2 font-sans font-medium text-slate-800">${window.esc((x==null?void 0:x.name)||"Proveedor")}</td>
                        <td class="p-2 text-right">${window.fmtN(i.invoice_amount||0)} ${window.esc(i.currency||m.currency)}</td>
                        <td class="p-2 text-right font-bold text-amber-900">${b}%</td>
                        <td class="p-2 text-right font-bold text-slate-900">${window.fmt(T)}</td>
                      </tr>
                    `}).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `:""}

        <!-- Comprobantes Contables y Facturas de Soporte (Auditoría DIAN) -->
        ${P&&P.length>0?`
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 class="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wider">
                  <i class="fas fa-file-invoice text-blue-600"></i> Comprobantes Contables y Facturas de Soporte (${P.length} registros)
                </h3>
                <p class="text-[10px] text-slate-500 mt-0.5">Causaciones y soportes de costos imputados a la cuenta de tránsito e inventario</p>
              </div>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left border-collapse">
                <thead>
                  <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-[10px] uppercase">
                    <th class="p-2">Concepto</th>
                    <th class="p-2">Comprobante</th>
                    <th class="p-2">Tercero / Proveedor</th>
                    <th class="p-2">Cuenta</th>
                    <th class="p-2">Soporte / Factura</th>
                    <th class="p-2 text-right">Valor Débito (COP)</th>
                    <th class="p-2 text-right">Valor Crédito (COP)</th>
                    <th class="p-2 text-right">Valor Neto (COP)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 font-mono text-[11px]">
                  ${P.map(i=>{var rt,w,Q;const x=(rt=i.expand)==null?void 0:rt.tx_id,b=(w=i.expand)==null?void 0:w.third_party_id,T=(Q=i.expand)==null?void 0:Q.account_id,I=Number(i.debit||0)-Number(i.credit||0),k=oa[i.import_concept]||{label:i.import_concept||"Otro",iconColor:"text-slate-600",iconBg:"bg-slate-100"};return`
                      <tr class="hover:bg-slate-50">
                        <td class="p-2">
                          <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${k.iconBg} ${k.iconColor}">
                            ${k.label}
                          </span>
                        </td>
                        <td class="p-2 font-bold font-mono">
                          ${x?window.esc(x.number):"—"}
                        </td>
                        <td class="p-2 font-sans font-medium text-slate-800">${b?window.esc(b.name):"—"}</td>
                        <td class="p-2 text-slate-600">${T?`<strong>${T.code}</strong>`:"—"}</td>
                        <td class="p-2 text-slate-700 font-sans">${window.esc(i.import_invoice_ref||i.cross_doc_ref||(x==null?void 0:x.description)||"—")}</td>
                        <td class="p-2 text-right">${window.fmt(i.debit||0)}</td>
                        <td class="p-2 text-right">${window.fmt(i.credit||0)}</td>
                        <td class="p-2 text-right font-bold ${I<0?"text-rose-600":"text-slate-900"}">${window.fmt(I)}</td>
                      </tr>
                    `}).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `:""}

        <!-- Bloque de Trazabilidad y Certificación de Firmas -->
        <div class="bg-slate-50 rounded-2xl border border-slate-200 p-4">
          <h3 class="text-xs uppercase font-extrabold tracking-wider text-slate-600 mb-2">
            <i class="fas fa-signature text-blue-600 mr-1.5"></i> Control Interno y Firmas de Legalización
          </h3>
          <p class="text-[11px] text-slate-500 mb-6">
            Certificamos que los datos y valores consignados en este informe han sido validados contra las Declaraciones de Importación, Facturas Comerciales del exterior y Comprobantes Contables oficiales.
          </p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <div class="border-t border-slate-400 text-center pt-2">
              <div class="text-xs font-black text-slate-800 uppercase">Responsable Comercio Exterior</div>
              <div class="text-[10px] text-slate-500">Elaboración y Prorrateo Logístico</div>
            </div>
            <div class="border-t border-slate-400 text-center pt-2">
              <div class="text-xs font-black text-slate-800 uppercase">Contador Público / Revisor Fiscal</div>
              <div class="text-[10px] text-slate-500">T.P. Nro: ___________________</div>
            </div>
            <div class="border-t border-slate-400 text-center pt-2">
              <div class="text-xs font-black text-slate-800 uppercase">Representante Legal / Gerencia</div>
              <div class="text-[10px] text-slate-500">Aprobación Final y Capitalización</div>
            </div>
          </div>
        </div>
      </div>
    `;window.openModal(`Informe Oficial de Importación — ${m.number}`,E,`
      <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
      <button class="btn btn-secondary border-emerald-600 text-emerald-800 hover:bg-emerald-50 font-bold" id="btn-export-dossier-excel">
        <i class="fas fa-file-excel mr-1.5 text-emerald-600"></i> Exportar a Excel (.xlsx)
      </button>
      <button class="btn btn-primary" id="btn-print-dossier-pdf">
        <i class="fas fa-print mr-1.5"></i> Imprimir / Exportar PDF
      </button>
    `,!0),setTimeout(()=>{var i,x;(i=document.getElementById("btn-export-dossier-excel"))==null||i.addEventListener("click",()=>{mo(R)}),(x=document.getElementById("btn-print-dossier-pdf"))==null||x.addEventListener("click",()=>{const b=window.open("","_blank","width=1000,height=850");b&&(b.document.write(uo(R)),b.document.close())})},150)}catch(m){window.showToast("Error al generar informe oficial: "+m.message,"error")}}function mo(r){const g=window.XLSX;if(!g){window.showToast("La librería XLSX no está disponible para exportación.","error");return}const{imp:t,company:m,lines:v,importInvoices:S,summary:B,destinationWarehouse:D,capTx:C,linkedTxLines:N}=r,$=g.utils.book_new(),P=[["INFORME OFICIAL DE IMPORTACIÓN Y LIQUIDACIÓN ADUANERA"],["EMPRESA:",m.name],["NIT:",m.nit],["DIRECCIÓN:",m.address],["TELÉFONO / EMAIL:",`${m.phone} / ${m.email}`],[],["DATOS DE LA OPERACIÓN"],["Nro. Importación:",t.number],["Estado:",t.status],["Fecha Liquidación:",t.date?t.date.split(" ")[0]:""],["Incoterm:",t.incoterm||"FOB"],["Moneda Original:",t.currency],["Tasa de Cambio (TRM Oficial):",t.exchange_rate],["Modalidad:",t.is_consolidated?"Consolidada (Multi-proveedor)":"Directa (Proveedor Único)"],["Bodega Destino:",D],["Comprobante Contable Generado:",C?C.number:"Pendiente"],[],["ESTRUCTURA DE COSTOS LANDED COST (COP)"],["1. FOB Mercancía (COP):",B.fobCop],["2. Fletes Internacionales (COP):",B.freightCop],["3. Seguros Internacionales (COP):",B.insuranceCop],["SUBTOTAL CIF (Base Gravable COP):",B.cifCop],["4. Aranceles DIAN (COP):",B.arancelCop],["5. IVA Aduanero DIAN (COP):",B.ivaCop],["6. Gastos de Aduana / SIA (COP):",B.customsCop],["7. Transporte Local / Terrestre (COP):",B.carrierCop],["8. Gastos Portuarios y Otros (COP):",B.portOtherCop],["9. Gastos Bancarios / Comisiones (COP):",B.bankFeesCop],["TOTAL COSTO NACIONALIZADO CAPITALIZADO (COP):",B.grandTotalCop],[],["TOTALES FÍSICOS Y LOGÍSTICOS"],["Total Ítems:",v.length],["Total Unidades Físicas:",B.totalUnits],["Total Peso Neto (Kg):",B.totalNetKg],["Total Peso Bruto (Kg):",B.totalGrossKg],["Total Volumen CBM (m³):",B.totalCbm]],n=g.utils.aoa_to_sheet(P);g.utils.book_append_sheet($,n,"Resumen_Aduanero");const F=["Ítem","Código","Descripción Producto","Posición NANDINA (DIAN)","País Origen","Certificado Origen","Unidad de Medida (Humanizada)","Código DIAN Unidad","Cantidad",`FOB Unitario (${t.currency})`,`Total FOB (${t.currency})`,"FOB Total (COP)","Arancel %","Valor Arancel (COP)","IVA %","Valor IVA (COP)","Gastos Prorrateados (COP)","Costo Unitario (COP)","Total Costo Nacionalizado (COP)","Lote","Vencimiento","Nro Manifiesto Aduanero","Peso Neto (Kg)","Peso Bruto (Kg)","CBM (m³)","Proveedor"],G=v.map(z=>[z.itemNo,z.code,z.name,z.nandina,z.originCountry,z.certOrigin,z.unit,z.rawUnit,z.qty,z.fobUnit,z.fobLineDivisa,z.fobLineCop,z.arRate,z.arVal,z.ivaRate,z.ivaVal,z.prorated,z.unitCost,z.totalCost,z.lotNumber,z.expiryDate,z.manifest,z.netKg,z.grossKg,z.cbm,z.supplierName]),h=g.utils.aoa_to_sheet([F,...G]);if(g.utils.book_append_sheet($,h,"Detalle_Mercancias"),N&&N.length>0){const z=["Concepto","Comprobante Contable","Tercero / Proveedor","Cuenta Contable","Soporte / Factura","Débito (COP)","Crédito (COP)","Neto (COP)"],ct=N.map(pt=>{var nt,at,ft;const bt=(nt=pt.expand)==null?void 0:nt.tx_id,it=(at=pt.expand)==null?void 0:at.third_party_id,O=(ft=pt.expand)==null?void 0:ft.account_id,st=Number(pt.debit||0)-Number(pt.credit||0);return[pt.import_concept||"otro",bt?bt.number:"—",it?it.name:"—",O?`${O.code} - ${O.name}`:"—",pt.import_invoice_ref||pt.cross_doc_ref||(bt==null?void 0:bt.description)||"—",Number(pt.debit||0),Number(pt.credit||0),st]}),mt=g.utils.aoa_to_sheet([z,...ct]);g.utils.book_append_sheet($,mt,"Comprobantes_Contables")}if(t.is_consolidated&&S.length>0){const z=["Factura Nro.","Proveedor / Tercero Exterior","Moneda Factura","Monto Factura Extranjera","% Distribución Costo","Costo Asignado (COP)"],ct=S.map(pt=>{var st,nt;const bt=((st=pt.expand)==null?void 0:st.supplier_id)||((nt=pt.expand)==null?void 0:nt.third_party_id),it=Number(pt.cost_distribution_pct)||0,O=B.grandTotalCop*(it/100);return[pt.invoice_number,(bt==null?void 0:bt.name)||"Proveedor",pt.currency||t.currency,Number(pt.invoice_amount)||0,it,O]}),mt=g.utils.aoa_to_sheet([z,...ct]);g.utils.book_append_sheet($,mt,"Facturas_Consolidadas")}const ot=`Informe_Oficial_Importacion_${t.number}.xlsx`;g.writeFile($,ot),window.showToast(`Archivo Excel exportado exitosamente: ${ot}`,"success")}function uo(r){const{imp:g,company:t,lines:m,importInvoices:v,summary:S,destinationWarehouse:B,capTx:D,linkedTxLines:C}=r,N=m.map(n=>`
    <tr>
      <td style="text-align:center;font-weight:bold">${n.itemNo}</td>
      <td>
        <div style="font-weight:bold;color:#0F172A">${window.esc(n.code)} - ${window.esc(n.name)}</div>
        <div style="font-size:8.5px;color:#475569">NANDINA: <strong>${window.esc(n.nandina)}</strong> | Origen: ${window.esc(n.originCountry)}</div>
      </td>
      <td style="text-align:right">
        <div style="font-weight:bold">${window.fmtN(n.qty)}</div>
        <div style="font-size:8.5px;color:#2563EB;font-weight:bold">${window.esc(n.unit)}</div>
      </td>
      <td style="text-align:right;font-family:monospace">${window.fmt(n.fobUnit).replace("COP","")}</td>
      <td style="text-align:right;font-family:monospace;font-weight:bold">${window.fmt(n.fobLineDivisa).replace("COP","")}</td>
      <td style="text-align:right;font-family:monospace">${n.arRate}%</td>
      <td style="text-align:right;font-family:monospace">${window.fmt(n.prorated)}</td>
      <td style="text-align:right;font-family:monospace;font-weight:bold;color:#1E3A8A">${window.fmt(n.unitCost)}</td>
      <td style="text-align:right;font-family:monospace;font-weight:bold">${window.fmt(n.totalCost)}</td>
    </tr>
  `).join(""),$=g.is_consolidated&&v.length>0?`
    <div class="section-title">3. Relación de Proveedores y Facturas Consolidadas del Exterior</div>
    <table>
      <thead>
        <tr>
          <th>Factura Nro.</th>
          <th>Proveedor Internacional</th>
          <th style="text-align:right">Monto Divisa</th>
          <th style="text-align:right">% Distribución Costo</th>
          <th style="text-align:right">Costo Asignado (COP)</th>
        </tr>
      </thead>
      <tbody>
        ${v.map(n=>{var ot,z;const F=((ot=n.expand)==null?void 0:ot.supplier_id)||((z=n.expand)==null?void 0:z.third_party_id),G=Number(n.cost_distribution_pct)||0,h=S.grandTotalCop*(G/100);return`
            <tr>
              <td style="font-family:monospace;font-weight:bold">${window.esc(n.invoice_number)}</td>
              <td>${window.esc((F==null?void 0:F.name)||"Proveedor")}</td>
              <td style="text-align:right;font-family:monospace">${window.fmtN(n.invoice_amount||0)} ${window.esc(n.currency||g.currency)}</td>
              <td style="text-align:right;font-family:monospace;font-weight:bold">${G}%</td>
              <td style="text-align:right;font-family:monospace;font-weight:bold">${window.fmt(h)}</td>
            </tr>
          `}).join("")}
      </tbody>
    </table>
  `:"",P=C&&C.length>0?`
    <div class="section-title">4. Soportes Contables y Facturas de Liquidación Landed Cost</div>
    <table>
      <thead>
        <tr>
          <th>Concepto</th>
          <th>Comprobante</th>
          <th>Tercero / Proveedor</th>
          <th>Cuenta</th>
          <th>Soporte / Factura</th>
          <th style="text-align:right">Valor Neto (COP)</th>
        </tr>
      </thead>
      <tbody>
        ${C.map(n=>{var z,ct,mt;const F=(z=n.expand)==null?void 0:z.tx_id,G=(ct=n.expand)==null?void 0:ct.third_party_id,h=(mt=n.expand)==null?void 0:mt.account_id,ot=Number(n.debit||0)-Number(n.credit||0);return`
            <tr>
              <td style="font-weight:bold;text-transform:uppercase;font-size:8px">${window.esc(n.import_concept||"—")}</td>
              <td style="font-family:monospace;font-weight:bold">${F?window.esc(F.number):"—"}</td>
              <td>${G?window.esc(G.name):"—"}</td>
              <td>${h?window.esc(h.code):"—"}</td>
              <td>${window.esc(n.import_invoice_ref||n.cross_doc_ref||(F==null?void 0:F.description)||"—")}</td>
              <td style="text-align:right;font-family:monospace;font-weight:bold;color:${ot<0?"#DC2626":"#0F172A"}">${window.fmt(ot)}</td>
            </tr>
          `}).join("")}
      </tbody>
    </table>
  `:"";return`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Informe Oficial de Importación - ${g.number}</title>
      <style>
        @page { size: letter portrait; margin: 10mm 8mm; }
        * { box-sizing: border-box; }
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          font-size: 9.5px;
          line-height: 1.3;
          color: #1E293B;
          margin: 0;
          padding: 8px;
          background: #fff;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 2px solid #0F172A;
          padding-bottom: 6px;
          margin-bottom: 8px;
        }
        .company-name { font-size: 13px; font-weight: 900; color: #0F172A; text-transform: uppercase; }
        .doc-title { font-size: 12px; font-weight: 800; color: #1E3A8A; margin-top: 1px; }
        .meta-box {
          border: 1px solid #CBD5E1;
          border-radius: 6px;
          padding: 6px 8px;
          background: #F8FAFC;
          font-size: 8.5px;
          margin-bottom: 8px;
        }
        .meta-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }
        .meta-label { font-weight: bold; color: #64748B; text-transform: uppercase; font-size: 7.5px; }
        .meta-val { font-weight: bold; color: #0F172A; font-size: 9px; }
        .section-title {
          font-size: 10px;
          font-weight: 800;
          color: #0F172A;
          text-transform: uppercase;
          margin-top: 8px;
          margin-bottom: 4px;
          border-left: 3px solid #2563EB;
          padding-left: 5px;
        }
        table { width: 100%; border-collapse: collapse; margin-bottom: 6px; font-size: 8.5px; }
        th {
          background: #F1F5F9;
          color: #334155;
          font-weight: bold;
          text-align: left;
          padding: 4px 5px;
          border-top: 1px solid #CBD5E1;
          border-bottom: 1px solid #CBD5E1;
          text-transform: uppercase;
          font-size: 7.5px;
        }
        td {
          padding: 3.5px 5px;
          border-bottom: 1px solid #E2E8F0;
        }
        .summary-box {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 4px;
          background: #F8FAFC;
          border: 1px solid #CBD5E1;
          border-radius: 6px;
          padding: 5px;
          margin-bottom: 8px;
        }
        .summary-card { padding: 4px; background: #fff; border: 1px solid #E2E8F0; border-radius: 4px; }
        .summary-card .label { font-size: 7px; font-weight: bold; color: #64748B; text-transform: uppercase; }
        .summary-card .val { font-size: 9px; font-weight: 900; font-family: monospace; color: #0F172A; margin-top: 2px; }
        .signatures {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 20px;
          page-break-inside: avoid;
        }
        .sig-block {
          border-top: 1px solid #475569;
          text-align: center;
          padding-top: 4px;
          font-size: 8px;
        }
        .no-print { text-align: center; margin-top: 15px; margin-bottom: 10px; }
        .btn-print {
          background: #1E3A8A;
          color: #fff;
          border: none;
          padding: 8px 18px;
          font-size: 12px;
          font-weight: bold;
          border-radius: 6px;
          cursor: pointer;
        }
        @media print {
          .no-print { display: none !important; }
          body { padding: 0; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div>
          <div class="company-name">${window.esc(t.name)}</div>
          <div style="font-size:8.5px;color:#475569">NIT: ${window.esc(t.nit)} | ${window.esc(t.address)} ${t.phone?"| Tel: "+window.esc(t.phone):""}</div>
          <div class="doc-title">INFORME OFICIAL DE LIQUIDACIÓN DE IMPORTACIÓN Y COSTOS ADUANEROS</div>
        </div>
        <div style="text-align:right">
          <div style="font-size:7.5px;color:#64748B;font-weight:bold;text-transform:uppercase">Importación Nro.</div>
          <div style="font-size:15px;font-weight:900;font-family:monospace;color:#1E3A8A">${window.esc(g.number)}</div>
          <div style="font-size:8px;color:#334155;font-weight:bold;margin-top:2px">Estado: ${g.status.toUpperCase()}</div>
        </div>
      </div>

      <div class="meta-box">
        <div class="meta-grid">
          <div><div class="meta-label">Fecha Liquidación:</div><div class="meta-val">${g.date?g.date.split(" ")[0]:"—"}</div></div>
          <div><div class="meta-label">Tasa TRM Oficial:</div><div class="meta-val font-mono">$ ${window.fmtN(g.exchange_rate)}</div></div>
          <div><div class="meta-label">Incoterm / Moneda:</div><div class="meta-val">${window.esc(g.incoterm||"FOB")} (${window.esc(g.currency)})</div></div>
          <div><div class="meta-label">Modalidad:</div><div class="meta-val">${g.is_consolidated?"Consolidada (Multi-Prov)":"Directa"}</div></div>
          <div><div class="meta-label">Bodega Destino:</div><div class="meta-val">${window.esc(B)}</div></div>
          <div><div class="meta-label">Comprobante Contable:</div><div class="meta-val font-mono">${D?window.esc(D.number):"Pendiente Cierre"}</div></div>
          <div><div class="meta-label">Peso Bruto / Volumen:</div><div class="meta-val font-mono">${S.totalGrossKg.toFixed(2)} Kg / ${S.totalCbm.toFixed(3)} m³</div></div>
          <div><div class="meta-label">Total Unidades:</div><div class="meta-val font-mono">${window.fmtN(S.totalUnits)}</div></div>
        </div>
      </div>

      <div class="section-title">1. Estructura Landed Cost (7 Etapas de Liquidación en COP)</div>
      <div class="summary-box">
        <div class="summary-card"><div class="label">1. FOB (COP)</div><div class="val">${window.fmt(S.fobCop)}</div></div>
        <div class="summary-card"><div class="label">2. Fletes Int.</div><div class="val">${window.fmt(S.freightCop)}</div></div>
        <div class="summary-card"><div class="label">3. Seguros Int.</div><div class="val">${window.fmt(S.insuranceCop)}</div></div>
        <div class="summary-card"><div class="label">4. Aranceles / DIAN</div><div class="val" style="color:#B45309">${window.fmt(S.arancelCop+S.customsCop)}</div></div>
        <div class="summary-card"><div class="label">5. Transporte Nac.</div><div class="val">${window.fmt(S.carrierCop)}</div></div>
        <div class="summary-card"><div class="label">6. Portuarios / Otros</div><div class="val">${window.fmt(S.portOtherCop)}</div></div>
        <div class="summary-card"><div class="label">7. Bancarios</div><div class="val" style="color:#059669">${window.fmt(S.bankFeesCop)}</div></div>
      </div>
      <div style="background:#F1F5F9;padding:5px 8px;border-radius:4px;display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <span style="font-weight:bold;text-transform:uppercase;font-size:9px;color:#1E293B">Total Costo Nacionalizado Capitalizado en Bodega:</span>
        <span style="font-size:12px;font-weight:900;font-family:monospace;color:#1E3A8A">${window.fmt(S.grandTotalCop)}</span>
      </div>

      <div class="section-title">2. Matriz Detallada de Mercancías Importadas y Prorrateo Landed Cost</div>
      <table>
        <thead>
          <tr>
            <th style="width:20px;text-align:center">#</th>
            <th>Producto & Clasificación NANDINA</th>
            <th style="text-align:right">Cant & Unidad</th>
            <th style="text-align:right">FOB Unit (${g.currency})</th>
            <th style="text-align:right">Total FOB (${g.currency})</th>
            <th style="text-align:right">Arancel %</th>
            <th style="text-align:right">Prorrateo COP</th>
            <th style="text-align:right">Costo Unit COP</th>
            <th style="text-align:right">Total Costo COP</th>
          </tr>
        </thead>
        <tbody>
          ${N}
        </tbody>
      </table>

      ${$}

      ${P}

      <div class="section-title">5. Certificación Legal y Aprobaciones de Auditoría</div>
      <div style="font-size:8px;color:#64748B;margin-bottom:10px">
        El presente informe consolida los soportes aduaneros, prorrateos logísticos y registros contables bajo el marco regulatorio tributario y aduanero aplicable.
      </div>

      <div class="signatures">
        <div class="sig-block">
          <div style="font-weight:bold;color:#0F172A">RESPONSABLE COMEX / COMPRAS</div>
          <div style="color:#64748B">Elaboración Técnica y Logística</div>
        </div>
        <div class="sig-block">
          <div style="font-weight:bold;color:#0F172A">CONTADOR PÚBLICO / REVISOR FISCAL</div>
          <div style="color:#64748B">T.P. Nro: _________________________</div>
        </div>
        <div class="sig-block">
          <div style="font-weight:bold;color:#0F172A">REPRESENTANTE LEGAL / GERENCIA</div>
          <div style="color:#64748B">Aprobación Final de Capitalización</div>
        </div>
      </div>

      <div class="no-print">
        <button class="btn-print" onclick="window.print()">Imprimir / Guardar como PDF</button>
      </div>
    </body>
    </html>
  `}window.openImportExecutiveReport=po;export{Le as renderImportaciones};
