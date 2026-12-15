const U=()=>window.pb,I=e=>window.fmt?window.fmt(e):`$${Number(e).toLocaleString("es-CO")}`,x=e=>window.esc?window.esc(e):String(e||"").replace(/</g,"&lt;").replace(/>/g,"&gt;"),ct=(e,o,a,t)=>window.openModal(e,o,a,t),vt=()=>window.closeModal(),k=(e,o)=>window.showToast(e,o);function Ze(e){const o=window.getDecimalPlaces?window.getDecimalPlaces():2;let a=e.selectionStart||0,t=e.value.length,n=e.value;if(!n.trim()){e.value="";return}if(o===0){let y=n.replace(/\D/g,"");if(!y){e.value="";return}let i=Number(y).toLocaleString("es-CO",{maximumFractionDigits:0});e.value=i;let d=i.length;a=Math.max(0,a+(d-t)),e.setSelectionRange(a,a);return}let s=n.includes(","),r=n.includes("."),l="",c="",p=!1,u=!1;if(s){p=!0;const y=n.split(",");l=y[0].replace(/\D/g,""),c=y.slice(1).join("").replace(/\D/g,"").slice(0,o),(y.slice(1).join("")===""||n.endsWith(","))&&(u=!0)}else if(r){const y=n.lastIndexOf("."),i=n.slice(y+1),d=n.slice(0,y);n.endsWith(".")?(p=!0,l=d.replace(/\D/g,""),c="",u=!0):i.length>0&&i.length<=o&&!/^\d{3}$/.test(i)?(p=!0,l=d.replace(/\D/g,""),c=i.replace(/\D/g,"").slice(0,o)):l=n.replace(/\D/g,"")}else l=n.replace(/\D/g,"");if(!l&&!c&&!u){e.value="";return}const f=l?Number(l).toLocaleString("es-CO",{maximumFractionDigits:0}):"0";let w=f;p&&(w=`${f},${c}`),e.value=w;let v=w.length;a=Math.max(0,a+(v-t)),e.setSelectionRange(a,a)}function z(e){if(e==null||e==="")return 0;if(typeof e=="number")return isNaN(e)?0:e;const o=String(e).trim();if(!o)return 0;const a=window.getDecimalPlaces?window.getDecimalPlaces():2;if(o.includes(",")){const t=o.replace(/\./g,"").replace(",",".");return parseFloat(t)||0}if(o.includes(".")){const t=o.split(".");if(t.length>2)return parseFloat(o.replace(/\./g,""))||0;if(t.length===2)return a>0&&t[1].length>0&&t[1].length<=a&&t[1].length!==3?parseFloat(o)||0:parseFloat(o.replace(/\./g,""))||0}return parseFloat(o.replace(/[^0-9\-]/g,""))||0}window._handleMontoInput=e=>{Ze(e),_e(),window._applyDefaultRetenciones&&window._applyDefaultRetenciones()};window._handleAbonoInput=e=>{var u,f;Ze(e);let o=z(e.value||"0"),a=Math.abs(Number(e.dataset.max)||0);const t=window.getDecimalPlaces?window.getDecimalPlaces():2;a>0&&o>a&&(o=a,e.value=o.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:t}));let n=0,s=0;document.querySelectorAll(".teso-abono-input").forEach(w=>{const v=w,y=z(v.value||"0");y>0&&(v.dataset.nature==="CREDITO"?s+=y:n+=y)});const r=Math.max(0,n-s),l=document.getElementById("teso-modal-total-abonos");l&&(s>0?l.innerHTML=`<span title="Facturas: ${I(n)} - NC/Crédito: ${I(s)}">${I(r)}</span> <span class="text-[10px] text-amber-600 font-bold">(-${I(s)} NC)</span>`:l.textContent=I(r));const c=document.getElementById("teso-modal-monto");((u=document.getElementById("teso-modal-modo"))==null?void 0:u.value)==="manual"&&c&&(c.value=r>0||n>0&&n===s?r.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:t}):""),_e(),window._applyDefaultRetenciones&&((f=document.getElementById("teso-modal-has-retenciones"))!=null&&f.checked)?window._applyDefaultRetenciones():fe()};window._saldarFilaTeso=(e,o)=>{const a=document.getElementById("teso-modal-modo");a&&a.value!=="manual"&&(a.value="manual",window._toggleModalManualMode&&window._toggleModalManualMode());const t=document.querySelector(`.teso-abono-input[data-key="${e}"]`);if(!t)return;t.disabled=!1;const n=window.getDecimalPlaces?window.getDecimalPlaces():2,s=Math.abs(o||0);t.value=s.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:n}),window._handleAbonoInput(t)};let Je=[];function xt(e){return`${e.doc_number||""} — ${e.name||""}`.trim()}function bt(e,o,a,t,n,s){const r=document.getElementById(e),l=document.getElementById(o),c=document.getElementById(a),p=document.getElementById(t);if(!r||!l||!c||!p)return;const u=Je.filter(n),f=(y="")=>{const i=y.toLowerCase().split(/\s+/).filter(Boolean),d=i.length?u.filter(h=>{const $=`${h.doc_number||""} ${h.name||""}`.toLowerCase();return i.every(T=>$.includes(T))}).slice(0,50):u.slice(0,50);if(!d.length){p.innerHTML='<div class="px-3 py-2 text-xs text-gray-500">Sin resultados</div>';return}p.innerHTML=d.map(h=>`<button type="button" data-teso-id="${h.id}" class="w-full text-left px-3 py-2 text-sm hover:bg-blue-50 bg-white border-none cursor-pointer text-gray-800">
        <div class="font-semibold">${h.doc_number||"SIN DOC"}</div>
        <div class="text-xs text-gray-500">${h.name||""}</div>
      </button>`).join("")};(()=>{const y=u.find(i=>i.id===c.value);l.value=y?xt(y):""})(),l.onfocus=()=>{f(l.value),p.style.display="block"},l.oninput=()=>{if(l.value.trim())c.value="";else{c.value="",ae=null,Y=[];const i=document.getElementById("teso-modal-items-container");if(i){const D=u.some(C=>C.type==="CLIENTE"),A=D?"fa-search-dollar":"fa-file-invoice-dollar",g=D?"Busca un tercero para visualizar su cartera":"Busca un proveedor para visualizar sus obligaciones";i.innerHTML=`
          <div class="text-center p-6">
            <div class="bg-gray-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <i class="fas ${A} text-xl text-gray-400"></i>
            </div>
            <p class="text-xs font-medium text-gray-500">${g}</p>
          </div>
        `}const d=document.getElementById("teso-rate-rf"),h=document.getElementById("teso-rate-ica");d&&(d.textContent=""),h&&(h.textContent="");const $=document.getElementById("teso-modal-ret-fuente"),T=document.getElementById("teso-modal-ret-ica"),m=document.getElementById("teso-modal-descuento"),E=document.getElementById("teso-modal-monto"),F=document.getElementById("teso-monto-indicator");$&&($.value=""),T&&(T.value=""),m&&(m.value=""),E&&(E.value=""),F&&(F.innerHTML=""),fe()}f(l.value),p.style.display="block"},p.onclick=y=>{const i=y.target.closest("[data-teso-id]");if(!i)return;const d=i.dataset.tesoId||"",h=u.find($=>$.id===d)||null;c.value=d,l.value=h?xt(h):"",p.style.display="none",h&&s(h)};const v=y=>{r.contains(y.target)||(p.style.display="none")};setTimeout(()=>document.addEventListener("click",v),0),window.initKeyboardAutocomplete({input:l,results:p,itemSelector:"[data-teso-id]"})}function Se(){if(typeof window.hasModule=="function")return window.hasModule("copropiedades");const e=window.ENABLED_MODULES;return!!(e!=null&&e.has("copropiedades")||e!=null&&e.has("full"))}let Ge=[],Xe="comercial",Ye=null;function Tt(e,o,a,t,n){const s=document.getElementById(e),r=document.getElementById(o),l=document.getElementById(a),c=document.getElementById(t);if(!s||!r||!l||!c)return;const p=(w="")=>{const v=w.toLowerCase().split(/\s+/).filter(Boolean),y=v.length?Ge.filter(i=>{var h,$;const d=`${i.code||""} ${i.name||""} ${(($=(h=i.expand)==null?void 0:h.owner_id)==null?void 0:$.name)||""}`.toLowerCase();return v.every(T=>d.includes(T))}).slice(0,50):Ge.slice(0,50);if(!y.length){c.innerHTML='<div class="px-3 py-2 text-xs text-gray-500">Sin resultados</div>';return}c.innerHTML=y.map(i=>{var d,h;return`<button type="button" data-teso-id="${i.id}" class="w-full text-left px-3 py-2 text-sm hover:bg-blue-50 bg-white border-none cursor-pointer text-gray-800">
        <div class="font-semibold">${x(i.code)} - ${x(i.name)}</div>
        <div class="text-xs text-gray-500"><i class="fas fa-user mr-1"></i>${x(((h=(d=i.expand)==null?void 0:d.owner_id)==null?void 0:h.name)||"Sin propietario asignado")}</div>
      </button>`}).join("")};(()=>{const w=Ge.find(v=>v.id===l.value);r.value=w?`${w.code} - ${w.name}`:""})(),r.onfocus=()=>{p(r.value),c.style.display="block"},r.oninput=()=>{l.value="",p(r.value),c.style.display="block"},c.onclick=w=>{const v=w.target.closest("[data-teso-id]");if(!v)return;const y=v.dataset.tesoId||"",i=Ge.find(d=>d.id===y)||null;l.value=y,r.value=i?`${i.code} - ${i.name}`:"",c.style.display="none",i&&n(i)};const f=w=>{s.contains(w.target)||(c.style.display="none")};setTimeout(()=>document.addEventListener("click",f),0),window.initKeyboardAutocomplete({input:r,results:c,itemSelector:"[data-teso-id]"})}window._changeTesoOrigen=async e=>{e==="ph"&&!Se()&&(k("La gestión de recaudos por copropiedad requiere la licencia activa del módulo.","warning"),e="comercial"),Xe=e,Ye=null,ae=null,Y=[],De=[],Qe(null);const o=document.getElementById("teso-btn-origen-comercial"),a=document.getElementById("teso-btn-origen-ph");o&&a&&(e==="ph"?(a.className="px-2 py-0.5 rounded font-bold bg-blue-600 text-white shadow-xs",o.className="px-2 py-0.5 rounded font-bold text-gray-600 hover:text-gray-900"):(o.className="px-2 py-0.5 rounded font-bold bg-blue-600 text-white shadow-xs",a.className="px-2 py-0.5 rounded font-bold text-gray-600 hover:text-gray-900"));const t=document.getElementById("teso-lbl-tercero"),n=document.getElementById("modal-rc-search"),s=document.getElementById("modal-rc-hidden"),r=document.getElementById("modal-rc-results"),l=document.getElementById("teso-modal-items-container");n&&(n.value="",n.oninput=null,n.onfocus=null),s&&(s.value=""),r&&(r.style.display="none",r.onclick=null),l&&(l.innerHTML=`
    <div class="text-center w-full">
      <div class="bg-gray-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
        <i class="fas fa-search text-lg text-gray-400"></i>
      </div>
      <p class="text-xs font-medium text-gray-500">Busca un ${e==="comercial"?"tercero":"inmueble"} para visualizar su cartera abierta</p>
    </div>
  `),e==="comercial"?(t&&(t.textContent="Contribuyente"),n&&(n.placeholder="Buscar..."),bt("modal-rc-wrap","modal-rc-search","modal-rc-hidden","modal-rc-results",()=>!0,c=>{ae=c,Qe(c),Ke(c.id,!0).then(()=>{const p=Y.reduce((u,f)=>u+f.saldo,0);if(p>0){const u=document.getElementById("teso-modal-monto");if(u&&!u.value){const f=window.getDecimalPlaces?window.getDecimalPlaces():2;u.value=p.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:f})}}window._applyDefaultRetenciones&&window._applyDefaultRetenciones()})})):(t&&(t.textContent="Unidad PH (Apartamento / Casa)"),n&&(n.placeholder="Buscar por código (Ej: A101)..."),Ge.length||(Ge=await U().listAll("ph_properties",{filter:"active=true",expand:"owner_id",sort:"code"})),Tt("modal-rc-wrap","modal-rc-search","modal-rc-hidden","modal-rc-results",c=>{var p;Ye=c.id,(p=c.expand)!=null&&p.owner_id?(ae=c.expand.owner_id,Qe(c.expand.owner_id),Ke(c.expand.owner_id.id,!0,c.id).then(()=>{const u=Y.reduce((f,w)=>f+w.saldo,0);if(u>0){const f=document.getElementById("teso-modal-monto");if(f&&!f.value){const w=window.getDecimalPlaces?window.getDecimalPlaces():2;f.value=u.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:w})}}window._applyDefaultRetenciones&&window._applyDefaultRetenciones()})):k("Esta unidad no tiene un propietario asignado","warning")}))};async function et(e,o){var a,t,n;e.innerHTML='<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando transacciones...</div>';try{const s=U(),r=new Date,l=r.getFullYear(),c=String(r.getMonth()+1).padStart(2,"0"),p=`${l}-${c}-01`,u=new Date(l,r.getMonth()+1,0).getDate(),f=`${l}-${c}-${String(u).padStart(2,"0")}`,w=o==="RC",v=w?"Recibos de Caja (Recaudos)":"Comprobantes de Egreso (Pagos)",y=w?"Nuevo Recibo":"Nuevo Egreso",i=w?"openRecaudoModal()":"openPagoModal()",d=async A=>{var b,R;const g=new Map;if(!A.length)return g;const C=A.map(q=>q.id),_=40;for(let q=0;q<C.length;q+=_){const K=C.slice(q,q+_).map(V=>`tx_id="${V}"`).join(" || ");try{const V=await s.listAll("tx_lines",{filter:K,expand:"account_id"});for(const P of V){const me=(((R=(b=P.expand)==null?void 0:b.account_id)==null?void 0:R.code)||"").startsWith("11"),B=g.get(P.tx_id)||0;me&&g.set(P.tx_id,B+Number(w?P.debit||0:P.credit||0))}for(const P of V)if(!g.has(P.tx_id)){const H=g.get(P.tx_id)||0;g.set(P.tx_id,H+Number(w?P.debit||0:P.credit||0))}}catch{}}return g},h=w?`(tx_type_id.code="RC" || tx_type_id.code ~ "RC%" || tx_type_id.prefix ~ "RC%" || number ~ "RC%") && status="active" && date >= "${p}" && date <= "${f} 23:59:59"`:`(tx_type_id.code="CE" || tx_type_id.code ~ "CE%" || tx_type_id.prefix ~ "CE%" || tx_type_id.prefix ~ "CG%" || tx_type_id.prefix ~ "EF%" || number ~ "CE%" || number ~ "CG%" || number ~ "EF%") && status="active" && date >= "${p}" && date <= "${f} 23:59:59"`,$=await s.listAll("transactions",{filter:h,sort:"-date",expand:"third_party_id,tx_type_id"}),T=await d($),m=(A,g)=>A.length===0?'<tr><td colspan="8" class="text-center p-6 text-gray-500">No hay registros en este período.</td></tr>':A.map(C=>{var q,ee,K,V,P;const _=(q=C.expand)==null?void 0:q.tx_type_id,b=_?`${_.name} (${_.prefix||_.code})`:o,R=g.get(C.id)||0;return`
          <tr class="hover:bg-blue-50/50 transition-colors duration-150 border-b border-gray-50 last:border-none" 
              data-q="${x(C.number)} ${x(b)} ${x(((K=(ee=C.expand)==null?void 0:ee.third_party_id)==null?void 0:K.name)||"")}" 
              data-date="${x(C.date)}" 
              data-id="${x(C.id)}">
            <td class="p-3 font-mono font-bold text-blue-800">${x(C.number)}</td>
            <td class="p-3 text-xs text-gray-500 font-medium">${x(b)}</td>
            <td class="p-3 text-gray-600 text-sm whitespace-nowrap">${x(C.date).slice(0,10)}</td>
            <td class="p-3 font-medium text-gray-800">${x(((P=(V=C.expand)==null?void 0:V.third_party_id)==null?void 0:P.name)||"N/A")}</td>
            <td class="p-3 font-mono font-bold text-right text-gray-900">${R>0?I(R):"—"}</td>
            <td class="p-3 text-gray-500 text-sm max-w-xs truncate" title="${x(C.description)}">${x(C.description||"—")}</td>
            <td class="p-3 text-center"><span class="badge ${C.status==="active"?"badge-green":"badge-gray"}">${C.status==="active"?"Activo":x(window.translateStatus?window.translateStatus(C.status):C.status)}</span></td>
            <td class="p-3 text-center">
              <div class="flex items-center justify-center gap-1">
                <button title="Ver detalle" data-tx-id="${x(C.id)}" data-tx-tipo="${o}"
                  class="teso-btn-ver inline-flex items-center justify-center w-7 h-7 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors">
                  <i class="fas fa-eye text-xs"></i>
                </button>
                <button title="Imprimir" data-tx-id="${x(C.id)}" data-tx-tipo="${o}"
                  class="teso-btn-print inline-flex items-center justify-center w-7 h-7 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-500 transition-colors">
                  <i class="fas fa-print text-xs"></i>
                </button>
              </div>
            </td>
          </tr>
        `}).join("");e.innerHTML=`
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="text-lg font-bold text-gray-800">${v}</h3>
          ${(window.gravyInfoTip||(()=>""))({title:v,whatIs:`Historial de ${w?"recaudos aplicados a cartera":"pagos emitidos a proveedores"}.`,purpose:"Controlar flujo de caja, medios de pago mixtos y saldos pendientes por tercero o inmueble.",howItWorks:"Filtra por período o busca por número/tercero; crea nuevos comprobantes o carga masiva desde el botón superior."})}
        </div>
        <div class="flex gap-2">
          ${w&&Se()?'<button class="btn btn-outline" onclick="window._openMassRCModal()"><i class="fas fa-file-upload mr-2"></i>Carga Masiva (PH)</button>':""}
          <button class="btn btn-primary" onclick="${i}"><i class="fas fa-plus mr-2"></i>${y}</button>
        </div>
      </div>

      <div class="bg-gray-50/50 backdrop-blur-sm rounded-xl border border-gray-200 p-2 mb-4 flex flex-col md:flex-row gap-3 items-center shadow-sm">
        <div class="relative flex-1 w-full">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <i class="fas fa-search"></i>
          </div>
          <input id="teso-filter-q" class="form-input w-full pl-10 bg-white border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-lg transition-all text-sm" placeholder="Buscar por número, tipo o tercero...">
        </div>
        <div class="flex items-center gap-2 w-full md:w-auto">
          <div class="relative flex-1 md:w-40">
            <input id="teso-filter-from" type="date" class="form-input w-full bg-white text-sm rounded-lg border-gray-200" title="Fecha Desde" value="${p}">
          </div>
          <span class="text-gray-400 text-xs"><i class="fas fa-arrow-right"></i></span>
          <div class="relative flex-1 md:w-40">
            <input id="teso-filter-to" type="date" class="form-input w-full bg-white text-sm rounded-lg border-gray-200" title="Fecha Hasta" value="${f}">
          </div>
        </div>
      </div>

      <div class="overflow-x-auto border border-gray-200 rounded-xl">
        <table class="data-table w-full" id="teso-tx-table">
          <thead class="bg-gray-50">
            <tr>
              <th class="p-3 text-left">Número</th>
              <th class="p-3 text-left">Tipo</th>
              <th class="p-3 text-left">Fecha</th>
              <th class="p-3 text-left">Tercero</th>
              <th class="p-3 text-right">Valor / Monto</th>
              <th class="p-3 text-left">Descripción</th>
              <th class="p-3 text-center">Estado</th>
              <th class="p-3 text-center" style="width:90px">Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${m($,T)}
          </tbody>
        </table>
      </div>
    `;const E=async()=>{const A=document.getElementById("teso-filter-from"),g=document.getElementById("teso-filter-to"),C=(A==null?void 0:A.value)||p,_=(g==null?void 0:g.value)||f,b=document.querySelector("#teso-tx-table tbody");b&&(b.innerHTML='<tr><td colspan="8" class="text-center p-8 text-gray-400"><i class="fas fa-spinner fa-spin mr-1 text-sm"></i> Filtrando registros...</td></tr>');try{const R=w?`(tx_type_id.code="RC" || tx_type_id.code ~ "RC%" || tx_type_id.prefix ~ "RC%" || number ~ "RC%") && status="active" && date >= "${C}" && date <= "${_} 23:59:59"`:`(tx_type_id.code="CE" || tx_type_id.code ~ "CE%" || tx_type_id.prefix ~ "CE%" || tx_type_id.prefix ~ "CG%" || tx_type_id.prefix ~ "EF%" || number ~ "CE%" || number ~ "CG%" || number ~ "EF%") && status="active" && date >= "${C}" && date <= "${_} 23:59:59"`,q=await s.listAll("transactions",{filter:R,sort:"-date",expand:"third_party_id,tx_type_id"}),ee=await d(q);b&&(b.innerHTML=m(q,ee),b.querySelectorAll(".teso-btn-ver").forEach(K=>{K.addEventListener("click",async()=>{const V=K;await it(V.dataset.txId||"",V.dataset.txTipo||"RC")})}),b.querySelectorAll(".teso-btn-print").forEach(K=>{K.addEventListener("click",async()=>{const V=K;await it(V.dataset.txId||"",V.dataset.txTipo||"RC",!0)})}))}catch(R){k(`Error al recargar listado: ${R.message}`,"error")}},F=()=>{const A=(document.getElementById("teso-filter-q").value||"").toLowerCase();document.querySelectorAll("#teso-tx-table tbody tr[data-q]").forEach(g=>{var b;const C=g,_=((b=C.dataset.q)==null?void 0:b.toLowerCase())||"";C.style.display=!A||_.includes(A)?"":"none"})};(a=document.getElementById("teso-filter-q"))==null||a.addEventListener("input",F),(t=document.getElementById("teso-filter-from"))==null||t.addEventListener("change",E),(n=document.getElementById("teso-filter-to"))==null||n.addEventListener("change",E),e.querySelectorAll(".teso-btn-ver").forEach(A=>{A.addEventListener("click",async()=>{const g=A;await it(g.dataset.txId||"",g.dataset.txTipo||"RC")})}),e.querySelectorAll(".teso-btn-print").forEach(A=>{A.addEventListener("click",async()=>{const g=A;await it(g.dataset.txId||"",g.dataset.txTipo||"RC",!0)})});const D=document.getElementById("teso-tx-table");D&&window.makeTableSortable(D)}catch(s){e.innerHTML=`<div class="p-4 text-red-600">Error: ${s.message}</div>`}}async function it(e,o,a=!1){var n,s,r,l,c,p,u,f,w;const t=U();try{const v=await t.get("transactions",e,{expand:"third_party_id,tx_type_id,user_id"}),y=await t.listAll("tx_lines",{filter:`tx_id="${e}"`,expand:"account_id"}),i=o==="RC",d=i?"RECIBO DE CAJA":"COMPROBANTE DE EGRESO",h=i?"#1D6F42":"#B91C1C",$=i?"#F0FDF4":"#FFF1F2",T=y.reduce((_,b)=>_+Number(i?b.debit||0:b.credit||0),0),m=((n=v.expand)==null?void 0:n.third_party_id)||{};let E=((s=v.expand)==null?void 0:s.user_id)||{},F=(E.name||E.full_name||E.username||"").trim();if(!F&&e)try{const _=await t.list("audit_log",{filter:`entity="transactions" && entity_id="${e}"`,sort:"event_at",perPage:5,expand:"user_id"});if((r=_==null?void 0:_.items)!=null&&r.length){const b=_.items.find(R=>String(R.action||"").toUpperCase()==="CREATE")||_.items[0];F=(((c=(l=b==null?void 0:b.expand)==null?void 0:l.user_id)==null?void 0:c.name)||((u=(p=b==null?void 0:b.expand)==null?void 0:p.user_id)==null?void 0:u.full_name)||(b==null?void 0:b.username)||"").trim()}}catch{}if(!F)try{const _=((f=t==null?void 0:t.authStore)==null?void 0:f.model)||(t==null?void 0:t.currentUser)||((w=window.API)==null?void 0:w.currentUser);F=((_==null?void 0:_.name)||(_==null?void 0:_.full_name)||(_==null?void 0:_.username)||"").trim()}catch{}F||(F=i?"Cajero / Recaudos":"Auxiliar de Tesorería");const D=y.map(_=>{var b,R,q,ee;return`
      <tr style="border-bottom:1px solid #F1F5F9">
        <td style="padding:6px 10px;font-family:monospace;font-size:11px">
          <span style="font-weight:700;color:#1E293B">${x(((R=(b=_.expand)==null?void 0:b.account_id)==null?void 0:R.code)||"")}</span>
          <span style="color:#64748B;font-size:10.5px;margin-left:6px">${x(((ee=(q=_.expand)==null?void 0:q.account_id)==null?void 0:ee.name)||"")}</span>
          ${_.cross_doc_ref?`<span style="font-size:9.5px;color:#7C3AED;background:#F5F3FF;padding:1px 5px;border-radius:4px;margin-left:6px;border:1px solid #DDD6FE">Doc: ${x(_.cross_doc_ref)}</span>`:""}
        </td>
        <td style="padding:6px 10px;text-align:right;font-weight:600;font-family:monospace;font-size:11px;color:#0F172A">${_.debit>0?I(_.debit):"—"}</td>
        <td style="padding:6px 10px;text-align:right;font-weight:600;font-family:monospace;font-size:11px;color:#0F172A">${_.credit>0?I(_.credit):"—"}</td>
      </tr>
    `}).join(""),A=`
      <div style="font-family:'Segoe UI',sans-serif;color:#1F2937">
        <!-- Grid Superior Horizontal de 3 Columnas -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:10px;margin-bottom:12px">
          <!-- Tarjeta 1: Tercero -->
          <div style="padding:9px 12px;background:#F8FAFC;border-radius:10px;border:1px solid #E2E8F0">
            <span style="font-size:9px;text-transform:uppercase;color:#64748B;font-weight:700;display:block;margin-bottom:2px;letter-spacing:0.5px">
              <i class="fas fa-user-tag mr-1 text-slate-400"></i>${i?"Tercero / Pagador":"Beneficiario / Proveedor"}
            </span>
            <div style="font-weight:700;font-size:13px;color:#0F172A;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" title="${x(m.name||"—")}">
              ${x(m.name||"—")}
            </div>
            <div style="font-size:10.5px;color:#64748B;margin-top:2px;font-family:monospace">
              NIT/CC: <strong>${x(m.doc_number||"—")}</strong>
            </div>
          </div>

          <!-- Tarjeta 2: Fecha y Consecutivo -->
          <div style="padding:9px 12px;background:#F8FAFC;border-radius:10px;border:1px solid #E2E8F0">
            <span style="font-size:9px;text-transform:uppercase;color:#64748B;font-weight:700;display:block;margin-bottom:2px;letter-spacing:0.5px">
              <i class="fas fa-file-invoice mr-1 text-slate-400"></i>Comprobante y Fecha
            </span>
            <div style="font-weight:800;font-size:13px;color:#0F172A;font-family:monospace">
              ${x(v.number||"—")}
            </div>
            <div style="font-size:10.5px;color:#64748B;margin-top:2px">
              <i class="fas fa-calendar-day mr-1 text-slate-400"></i>${String(v.date||"").slice(0,10)}
            </div>
          </div>

          <!-- Tarjeta 3: Monto Total Destacado -->
          <div style="padding:9px 12px;background:${$};border-radius:10px;border:1.5px solid ${h}33;text-align:right">
            <span style="font-size:9px;text-transform:uppercase;color:${h};font-weight:800;display:block;margin-bottom:1px;letter-spacing:0.5px">
              TOTAL ${i?"RECAUDADO":"PAGADO"}
            </span>
            <div style="font-size:19px;font-weight:900;color:${h};line-height:1.2">
              ${I(T)}
            </div>
            <div style="font-size:9.5px;color:${h};font-style:italic;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" title="${ze(T)}">
              ${ze(T)}
            </div>
          </div>
        </div>

        ${v.description?`
        <!-- Observaciones en barra delgada -->
        <div style="margin-bottom:10px;padding:6px 12px;background:#F8FAFC;border:1px solid #E2E8F0;border-left:3px solid ${h};border-radius:6px;font-size:11px;color:#334155;display:flex;align-items:flex-start;gap:8px">
          <i class="fas fa-comment-dots text-slate-400" style="margin-top:2px"></i>
          <div>
            <strong style="color:#0F172A;font-size:10px;text-transform:uppercase;letter-spacing:0.4px">Observaciones:</strong>
            <span style="margin-left:4px">${x(v.description)}</span>
          </div>
        </div>`:""}

        <!-- Tabla Asiento Contable con contenedor controlado -->
        <div style="margin-bottom:10px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
            <span style="font-size:9.5px;text-transform:uppercase;color:#475569;font-weight:700;letter-spacing:0.5px">
              <i class="fas fa-table-list mr-1 text-slate-400"></i>Asiento Contable en Partida Doble
            </span>
            <span style="font-size:9.5px;color:#64748B">${y.length} cuenta(s)</span>
          </div>
          <div style="border:1px solid #E2E8F0;border-radius:8px;overflow:hidden;background:#FFF;max-height:190px;overflow-y:auto">
            <table style="width:100%;border-collapse:collapse;font-size:11px">
              <thead style="background:#F1F5F9;position:sticky;top:0;z-index:2">
                <tr>
                  <th style="padding:5px 10px;text-align:left;color:#475569;font-weight:700">Cuenta Contable</th>
                  <th style="padding:5px 10px;text-align:right;color:#475569;font-weight:700;width:125px">Débito</th>
                  <th style="padding:5px 10px;text-align:right;color:#475569;font-weight:700;width:125px">Crédito</th>
                </tr>
              </thead>
              <tbody>${D}</tbody>
            </table>
          </div>
        </div>

        <!-- Auditoría Compacta -->
        <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 10px;background:#F8FAFC;border-radius:6px;font-size:10px;color:#64748B;border:1px solid #E2E8F0">
          <span><i class="fas fa-user-pen mr-1 text-slate-400"></i>Registrado por: <strong style="color:#1E293B">${x(F)}</strong></span>
          <span><i class="fas fa-clock mr-1 text-slate-400"></i>${new Date(v.created).toLocaleString("es-CO")}</span>
        </div>
      </div>`,g={tipo:d,numero:v.number||"",fecha:String(v.date||"").slice(0,10),tercero:m.name||"",terceroObj:m,elaboradoPor:F,monto:T,cuenta:"",referencia:"",observaciones:v.description||"",partidas:[]},C=await _t(g,y);window.openModal(`${d} — ${v.number}`,A,`<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
       <button class="btn btn-primary" id="btn-print-detalle"><i class="fas fa-print mr-2"></i>Imprimir Carta</button>`,!0,null,!0),setTimeout(()=>{var _;if((_=document.getElementById("btn-print-detalle"))==null||_.addEventListener("click",()=>{const b=window.open("","_blank","width=920,height=760");b&&(b.document.write(C),b.document.close())}),a){const b=window.open("","_blank","width=920,height=760");b&&(b.document.write(C),b.document.close())}},150)}catch(v){k("Error al cargar el detalle: "+v.message,"error")}}let Y=[],ae=null,Mt=[],De=[],rt="facturas",tt=0,qe=0,ot=0,ht=!0,Ie=!1,de=[],Re=[];window._toggleTesoPagoMixtoMode=()=>{var n,s;const e=document.getElementById("teso-modal-pago-modo"),o=(e==null?void 0:e.value)==="mixto";Ie=o;const a=document.getElementById("teso-single-cuenta-group"),t=document.getElementById("teso-mixed-cuentas-container");if(o){if(a&&a.classList.add("hidden"),t&&t.classList.remove("hidden"),de.length===0){const r=((n=Re[0])==null?void 0:n.id)||"",l=document.getElementById("teso-modal-monto"),c=document.getElementById("teso-modal-ret-fuente"),p=document.getElementById("teso-modal-ret-ica"),u=document.getElementById("teso-modal-descuento"),f=z((l==null?void 0:l.value)||"0"),w=z((c==null?void 0:c.value)||"0"),v=z((p==null?void 0:p.value)||"0"),y=z((u==null?void 0:u.value)||"0"),i=Math.max(0,f-w-v-y);de=[{id:"row_"+Date.now()+"_1",bankAccountId:r,metodo:"Transferencia",referencia:((s=document.getElementById("teso-modal-referencia"))==null?void 0:s.value)||"",monto:i}]}window._renderTesoMixedRows()}else a&&a.classList.remove("hidden"),t&&t.classList.add("hidden")};window._renderTesoMixedRows=()=>{const e=document.getElementById("teso-mixed-rows-tbody");if(e){if(de.length===0){e.innerHTML='<tr><td colspan="5" class="py-3 text-center text-xs text-gray-400 italic">No hay medios de pago agregados. Haz clic en "+ Agregar Medio".</td></tr>',lt();return}e.innerHTML=de.map(o=>{const a=Re.map(s=>`<option value="${s.id}" ${s.id===o.bankAccountId?"selected":""}>${x(s.name)} (${x(s.bank)})</option>`).join(""),n=["Transferencia","Efectivo","Consignación","Tarjeta Débito","Tarjeta Crédito","Cheque","Otro"].map(s=>`<option value="${s}" ${s===o.metodo?"selected":""}>${s}</option>`).join("");return`
      <tr class="border-b border-gray-100 bg-white hover:bg-gray-50/80">
        <td class="py-1.5 pr-2">
          <select class="form-input py-1 text-xs bg-gray-50 focus:bg-white" onchange="window._updateTesoMixedRowField('${o.id}', 'bankAccountId', this.value)">
            <option value="">— Seleccionar Cuenta/Banco —</option>
            ${a}
          </select>
        </td>
        <td class="py-1.5 pr-2">
          <select class="form-input py-1 text-xs bg-gray-50 focus:bg-white" onchange="window._updateTesoMixedRowField('${o.id}', 'metodo', this.value)">
            ${n}
          </select>
        </td>
        <td class="py-1.5 pr-2">
          <input type="text" class="form-input py-1 text-xs bg-gray-50 focus:bg-white" placeholder="Ej: Transf #1234" value="${x(o.referencia)}" oninput="window._updateTesoMixedRowField('${o.id}', 'referencia', this.value)">
        </td>
        <td class="py-1.5 pr-2">
          <input type="text" class="form-input py-1 text-xs text-right font-bold text-blue-800 bg-gray-50 focus:bg-white" placeholder="0" value="${o.monto>0?o.monto.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:window.getDecimalPlaces?window.getDecimalPlaces():2}):""}" oninput="window._handleTesoMixedMontoInput(this, '${o.id}')">
        </td>
        <td class="py-1.5 text-center">
          <button type="button" class="text-red-500 hover:text-red-700 p-1 transition-colors" title="Eliminar fila" onclick="window._removeTesoMixedRow('${o.id}')">
            <i class="fas fa-trash-alt text-xs"></i>
          </button>
        </td>
      </tr>
    `}).join(""),lt()}};window._addTesoMixedRow=()=>{var o;const e=((o=Re[0])==null?void 0:o.id)||"";de.push({id:"row_"+Date.now()+"_"+Math.random().toString(36).substring(2,6),bankAccountId:e,metodo:"Transferencia",referencia:"",monto:0}),window._renderTesoMixedRows()};window._removeTesoMixedRow=e=>{de=de.filter(o=>o.id!==e),window._renderTesoMixedRows()};window._updateTesoMixedRowField=(e,o,a)=>{const t=de.find(n=>n.id===e);t&&(t[o]=a)};window._handleTesoMixedMontoInput=(e,o)=>{Ze(e);const a=z(e.value||"0"),t=de.find(n=>n.id===o);t&&(t.monto=a),lt()};window._autoFillTesoMixedRow=()=>{var w;const e=document.getElementById("teso-modal-monto"),o=document.getElementById("teso-modal-ret-fuente"),a=document.getElementById("teso-modal-ret-ica"),t=document.getElementById("teso-modal-descuento"),n=z((e==null?void 0:e.value)||"0"),s=z((o==null?void 0:o.value)||"0"),r=z((a==null?void 0:a.value)||"0"),l=z((t==null?void 0:t.value)||"0"),c=Math.max(0,n-s-r-l),p=de.reduce((v,y)=>v+y.monto,0),u=c-p;if(u<=0){k("No hay saldo restante por desglosar.","info");return}const f=de.find(v=>v.monto===0);if(f)f.monto=u;else{const v=((w=Re[0])==null?void 0:w.id)||"";de.push({id:"row_"+Date.now()+"_"+Math.random().toString(36).substring(2,6),bankAccountId:v,metodo:"Transferencia",referencia:"",monto:u})}window._renderTesoMixedRows()};function lt(){const e=document.getElementById("teso-mixed-balance-bar");if(!e)return;const o=document.getElementById("teso-modal-monto"),a=document.getElementById("teso-modal-ret-fuente"),t=document.getElementById("teso-modal-ret-ica"),n=document.getElementById("teso-modal-descuento"),s=z((o==null?void 0:o.value)||"0"),r=z((a==null?void 0:a.value)||"0"),l=z((t==null?void 0:t.value)||"0"),c=z((n==null?void 0:n.value)||"0"),p=Math.max(0,s-r-l-c),u=de.reduce((y,i)=>y+(Number(i.monto)||0),0),f=u-p,w=Math.abs(f);let v="";p<=0?v='<span class="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full"><i class="fas fa-info-circle"></i> Ingrese un valor total neto</span>':w<1?v='<span class="inline-flex items-center gap-1 text-xs font-bold text-green-800 bg-green-100 px-2.5 py-1 rounded-full border border-green-200"><i class="fas fa-check-circle text-green-600"></i> Desglose Totalmente Cuadrado</span>':f<0?v=`<span class="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-200"><i class="fas fa-exclamation-triangle text-amber-600"></i> Falta desglosar ${I(w)}</span>`:v=`<span class="inline-flex items-center gap-1 text-xs font-bold text-red-800 bg-red-100 px-2.5 py-1 rounded-full border border-red-200"><i class="fas fa-exclamation-triangle text-red-600"></i> Exceso desglosado ${I(w)}</span>`,e.innerHTML=`
    <div class="flex items-center gap-4">
      <div><span class="text-gray-500">Total Neto:</span> <strong class="text-gray-900">${I(p)}</strong></div>
      <div><span class="text-gray-500">Total Medios:</span> <strong class="text-blue-700">${I(u)}</strong></div>
    </div>
    <div>${v}</div>
  `}async function Ke(e,o,a){var n,s,r,l,c,p,u,f,w,v,y,i,d,h,$,T,m;const t=document.getElementById("teso-modal-items-container");if(t){t.innerHTML='<div class="p-4 text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Buscando partidas abiertas...</div>';try{const E=U(),F=((n=document.getElementById("teso-modal-cruzar-anticipos"))==null?void 0:n.checked)??!1;let D=new Set,A=new Set;const g=a?`ANT-${a}`:`ANT-${e}`;let C=null;try{const B=await E.listAll("settings",{filter:'key="treasury_rules"'});if(B.length&&B[0].value){const L=JSON.parse(B[0].value||"{}");o&&L.anticipo_cliente_account_id?C=L.anticipo_cliente_account_id:!o&&L.anticipo_proveedor_account_id&&(C=L.anticipo_proveedor_account_id)}if(!C){const L=await E.listAll("settings",{filter:'key="ph_config_v1"'});if(L.length){const j=JSON.parse(L[0].value||"{}");C=(o?j.anticipo_account_id:j.anticipo_proveedor_account_id)||null}}}catch{}if(a){if((await E.listAll("ph_invoices",{filter:`property_id="${a}" && status!="voided"`})).forEach(L=>D.add(L.number)),D.add(g),D.size<=1&&!D.has(g)){t.innerHTML='<div class="p-4 bg-gray-50 text-gray-500 rounded-lg border border-gray-200">El inmueble no presenta saldos pendientes.</div>';return}}else{try{(await E.listAll("invoices",{filter:`customer_id="${e}" && status!="voided"`})).forEach(j=>D.add(j.number))}catch{}(await E.listAll("ph_invoices",{filter:`property_id.owner_id="${e}" && status!="voided"`})).forEach(L=>A.add(L.number))}const _=a?`third_party_id="${e}" || cross_doc_ref="${g}"`:`third_party_id="${e}"`,b=await E.listAll("tx_lines",{filter:_,expand:"tx_id,account_id"}),R=new Map;for(const B of b){const L=String(((r=(s=B.expand)==null?void 0:s.tx_id)==null?void 0:r.status)||"").toLowerCase();if(L==="voided"||L==="draft")continue;let j=(B.cross_doc_ref||"").trim();const J=(((c=(l=B.expand)==null?void 0:l.account_id)==null?void 0:c.code)||"").trim();let xe=!1,O=!1;if(o?(xe=J.startsWith("13")&&!J.startsWith("1330"),O=J.startsWith("28")||j===g||C&&B.account_id===C):(xe=J.startsWith("21")||J.startsWith("22")||J.startsWith("23")||J.startsWith("25"),O=J.startsWith("1330")||j===g||C&&B.account_id===C),O&&!j&&(j=g),!j||!xe&&!O&&!((u=(p=B.expand)==null?void 0:p.account_id)!=null&&u.maneja_cruce))continue;const X=j.lastIndexOf("-")>0?j.substring(0,j.lastIndexOf("-")):j;if(a){if(!(D.has(j)||D.has(X))&&!O)continue}else if((A.has(j)||A.has(X))&&!O)continue;const se=O?g:j,be=`${se}|${B.account_id}`;R.has(be)||R.set(be,{key:be,ref:se,accountId:B.account_id,accountName:((w=(f=B.expand)==null?void 0:f.account_id)==null?void 0:w.name)||"",accountCode:J,firstDate:((y=(v=B.expand)==null?void 0:v.tx_id)==null?void 0:y.date)||"",description:B.description||"",isAnticipo:O,debit:0,credit:0});const he=R.get(be);he.debit+=Number(B.debit||0),he.credit+=Number(B.credit||0)}const q=[...R.values()].map(B=>{const L=B.isAnticipo;let j=0,J=0;return L?(j=o?B.credit-B.debit:B.debit-B.credit,J=Math.max(0,j)):(j=o?B.debit-B.credit:B.credit-B.debit,J=j),{...B,saldo:J,netOpen:j,isAnticipo:L}}),K=q.filter(B=>B.isAnticipo&&B.saldo>.01).reduce((B,L)=>B+L.saldo,0),V=B=>{const L=String(B.ref||"").toUpperCase();if(L.endsWith("-MORA")||L.includes("-INT-")||L.endsWith("-INT")||L.includes("[MORA]"))return!0;const j=String(B.accountCode||"");if(j.startsWith("13459502")||j==="134510"||j.startsWith("134510"))return!0;const J=String(B.accountName||"").toUpperCase();return!!(J.includes("INTERES")||J.includes("MORA"))};Y=q.filter(B=>!B.isAnticipo&&Math.abs(B.saldo)>.01).sort((B,L)=>{const j=V(B),J=V(L);if(j&&!J)return-1;if(!j&&J)return 1;const xe=B.firstDate||"",O=L.firstDate||"";return xe&&O&&xe!==O?xe.localeCompare(O):String(B.ref||"").localeCompare(String(L.ref||""))});const P=Y.reduce((B,L)=>B+L.saldo,0),H=Math.max(0,P-K);if(tt=P,qe=K,ot=H,ht=o,De=[],Se()&&a&&Y.length>0)try{const B=Y.map(J=>J.ref),j=(await E.listAll("ph_invoices",{filter:`property_id="${a}" && status!="voided"`,sort:"period"})).filter(J=>B.includes(J.number));if(j.length>0){const J=j.map(O=>`invoice_id="${O.id}"`).join(" || "),xe=await E.listAll("ph_invoice_lines",{filter:J,expand:"concept_id,invoice_id",sort:"line_order"});for(const O of xe){const X=((i=O.expand)==null?void 0:i.invoice_id)||j.find(Ae=>Ae.id===O.invoice_id),se=Y.find(Ae=>Ae.ref===(X==null?void 0:X.number)),be=Number((X==null?void 0:X.total)||0),he=Number(O.amount||0),ke=se?se.saldo:be,Pe=be>0?ke/be:1,Be=Math.round(he*Pe*100)/100;if(Be<=.01)continue;const Te=((h=(d=O.expand)==null?void 0:d.concept_id)==null?void 0:h.name)||O.description||"Concepto",Ne=String(((T=($=O.expand)==null?void 0:$.concept_id)==null?void 0:T.code)||"").trim().toUpperCase()||"GEN";De.push({key:`concept|${O.id}|${X==null?void 0:X.number}`,lineId:O.id,invoiceNumber:(X==null?void 0:X.number)||"",period:(X==null?void 0:X.period)||"",conceptId:O.concept_id||"",conceptCode:Ne,conceptName:Te,description:O.description||Te,amount:he,saldo:Be,accountId:(se==null?void 0:se.accountId)||""})}De.sort((O,X)=>{const se=O.conceptCode.toUpperCase().includes("MORA")||O.conceptName.toUpperCase().includes("MORA")||O.conceptName.toUpperCase().includes("INTERES"),be=X.conceptCode.toUpperCase().includes("MORA")||X.conceptName.toUpperCase().includes("MORA")||X.conceptName.toUpperCase().includes("INTERES");return se&&!be?-1:!se&&be?1:O.period.localeCompare(X.period)})}}catch(B){console.warn("[TESO] Aviso cargando conceptos de facturas PH:",B),De=[]}wt(o);const me=document.getElementById("teso-modal-monto");if(me){const B=((m=document.getElementById("teso-modal-cruzar-anticipos"))==null?void 0:m.checked)??!1,L=window.getDecimalPlaces?window.getDecimalPlaces():2,j=K>.01&&H>.01&&B?H:P;j>0&&(me.value=j.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:L}))}}catch(E){t.innerHTML=`<div class="p-4 bg-red-50 text-red-600 rounded-lg border border-red-200"><i class="fas fa-exclamation-triangle mr-2"></i> Error: ${E.message}</div>`}}}function wt(e){var f,w;const o=document.getElementById("teso-modal-items-container");if(!o)return;const a=tt,t=qe,n=ot,s=((f=document.getElementById("teso-modal-cruzar-anticipos"))==null?void 0:f.checked)??!1,r=e;if(Y.length===0&&t<=.01){o.className="rounded-xl border border-gray-200 min-h-[120px] flex flex-col items-center justify-center text-gray-400 transition-all w-full",o.innerHTML=`<div class="p-5 text-center text-gray-500 bg-gray-50 rounded-xl border border-gray-200 w-full">
      <i class="fas fa-check-circle text-emerald-500 text-lg mr-2"></i>El tercero o inmueble no presenta cartera pendiente ni saldos a favor.
    </div>`;return}o.className="w-full flex flex-col transition-all";const l=`
    <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 mb-3 w-full">
      <!-- Card 1: Total Facturas Vivas -->
      <div class="stat-card p-3 rounded-xl border flex items-center justify-between" style="background:#F5F3FF;border:1px solid #DDD6FE">
        <div>
          <div class="text-[10px] font-bold text-purple-900/80 uppercase tracking-wider flex items-center gap-1.5">
            <i class="fas fa-file-invoice text-purple-600"></i> Facturas Vivas (Bruto)
          </div>
          <div class="text-base font-black text-purple-950 mt-0.5">${I(a)}</div>
          <div class="text-[10px] text-purple-700/80 font-medium">${Y.length} factura(s) pendiente(s)</div>
        </div>
        <button type="button" class="btn btn-xs bg-white text-purple-700 hover:bg-purple-50 border border-purple-200 font-bold shadow-2xs" onclick="window._setTesoMontoQuick(${a})" title="Cargar total bruto de facturas">
          Pagar Bruto
        </button>
      </div>

      <!-- Card 2: Saldo a Favor / Anticipo -->
      <div class="stat-card p-3 rounded-xl border flex items-center justify-between ${t>.01?"border-emerald-300 text-emerald-950":"border-purple-200 text-gray-400"}" style="background:#F5F3FF;border:1px solid #DDD6FE">
        <div>
          <div class="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${t>.01?"text-emerald-800":"text-purple-900/70"}">
            <i class="fas fa-piggy-bank ${t>.01?"text-emerald-600":"text-purple-500"}"></i> Saldo a Favor (Anticipos)
          </div>
          <div class="text-base font-black ${t>.01?"text-emerald-800":"text-purple-950"} mt-0.5">
            ${I(t)}
          </div>
          <div class="text-[10px] ${t>.01?"text-emerald-700 font-medium":"text-purple-700/70"}">
            ${t>.01?`${Mt.length} registro(s) disponible(s)`:"Sin anticipos"}
          </div>
        </div>
        ${t>.01?`
          <label class="flex items-center gap-1.5 cursor-pointer text-[10.5px] font-bold bg-white px-2.5 py-1 rounded-lg border border-emerald-300 text-emerald-800 shadow-2xs hover:bg-emerald-50" title="Activa o desactiva la aplicación del saldo a favor">
            <input type="checkbox" id="teso-modal-banner-cruzar-anticipos" ${s?"checked":""} class="rounded text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5" onchange="window._handleToggleBannerCruzarAnticipos(this.checked)">
            Aplicar
          </label>
        `:""}
      </div>

      <!-- Card 3: Saldo Neto Exigible -->
      <div class="stat-card p-3 rounded-xl border flex items-center justify-between" style="background:#F5F3FF;border:1.5px solid #7C3AED">
        <div>
          <div class="text-[10px] font-bold text-purple-900 uppercase tracking-wider flex items-center gap-1.5">
            <i class="fas fa-scale-balanced text-purple-600"></i> Saldo Neto Exigible
          </div>
          <div class="text-lg font-black text-purple-950 mt-0.5">${I(n)}</div>
          <div class="text-[10px] text-purple-700 font-semibold">Total a recaudar tras deducir anticipo</div>
        </div>
        <button type="button" class="btn btn-xs bg-purple-600 text-white hover:bg-purple-700 font-bold shadow-2xs" style="background:#7C3AED" onclick="window._setTesoMontoQuick(${n})" title="Cargar saldo neto exigible en el monto del recaudo">
          <i class="fas fa-bolt mr-1"></i>Aplicar Neto
        </button>
      </div>
    </div>
  `,c=`
    <div class="flex flex-wrap items-center justify-between gap-2 p-2 bg-gray-50 border border-gray-200 rounded-xl mb-2 w-full">
      <div class="flex items-center gap-2">
        <span class="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Modo de Desglose:</span>
        <div class="inline-flex rounded-lg border border-gray-300 bg-white p-0.5 shadow-2xs">
          <button type="button" class="px-3 py-1 rounded-md text-xs font-bold transition-all ${rt==="facturas"?"bg-blue-600 text-white shadow-xs":"text-gray-600 hover:text-gray-900"}" onclick="window._setTesoViewMode('facturas')">
            <i class="fas fa-file-invoice mr-1.5"></i>Por Facturas (${Y.length})
          </button>
          ${Se()&&De.length>0?`
            <button type="button" class="px-3 py-1 rounded-md text-xs font-bold transition-all ${rt==="conceptos"?"bg-blue-600 text-white shadow-xs":"text-gray-600 hover:text-gray-900"}" onclick="window._setTesoViewMode('conceptos')">
              <i class="fas fa-tags mr-1.5"></i>Por Conceptos (${De.length})
            </button>
          `:""}
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" class="btn btn-xs bg-white border border-gray-300 text-gray-600 hover:bg-gray-100 font-semibold" onclick="window._clearTesoAbonos()">
          <i class="fas fa-eraser mr-1"></i>Limpiar Abonos
        </button>
      </div>
    </div>
  `;let p="";if(rt==="facturas"){const v=t>.01?`
      <tr style="background:#ECFDF5;border-bottom:1.5px solid #A7F3D0;">
        <td style="padding:7px 10px;vertical-align:middle;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;font-weight:900;background:#D1FAE5;color:#065F46;padding:2px 8px;border-radius:5px;border:1.5px solid #6EE7B7;">
              <i class="fas fa-piggy-bank mr-1 text-emerald-600"></i>${x("ANT")}
            </span>
            <span style="font-size:11px;font-weight:800;color:#065F46;text-transform:uppercase;">Saldo a Favor / Anticipo Disponible</span>
          </div>
        </td>
        <td style="padding:7px 10px;vertical-align:middle;">
          <div style="font-size:11px;font-weight:600;color:#047857;display:flex;align-items:center;gap:4px;">
            <span style="font-family:monospace;font-weight:800;">${x("13459501")}</span>
            <span>— ${x("Anticipos Cartera PH")}</span>
          </div>
        </td>
        <td style="padding:7px 10px;text-align:right;vertical-align:middle;white-space:nowrap;">
          <span style="font-size:13px;font-weight:900;color:#059669;">-${I(t)}</span>
        </td>
        <td style="padding:5px 8px;text-align:right;vertical-align:middle;">
          <span class="inline-flex items-center gap-1 text-[10.5px] font-bold text-emerald-800 bg-emerald-100/90 border border-emerald-300 px-2 py-0.5 rounded">
            <i class="fas fa-check-circle text-emerald-600 text-xs"></i>Crédito a Favor
          </span>
        </td>
      </tr>
    `:"",y=Y.map(i=>{const d=i.saldo<0,h=Math.abs(i.saldo),$=(i.ref||"").toUpperCase().startsWith("NC")||d,T=d?"CREDITO":"DEBITO",m=$?"fa-file-invoice-dollar text-amber-600":"fa-file-invoice text-blue-600",E=$?"bg-amber-50 text-amber-900 border-amber-200":"bg-blue-50 text-blue-900 border-blue-200",F=d?"#D97706":r?"#DC2626":"#2563EB",D=d?"Cruzar totalidad de esta Nota Crédito":"Saldar 100% de esta Factura",A=d?"Cruzar":"Todo",g=d?"fa-rotate text-amber-600":"fa-bolt text-amber-500";return`
      <tr style="border-bottom:1px solid #F1F5F9;" onmouseover="this.style.background='#F0F9FF'" onmouseout="this.style.background=''">
        <td style="padding:6px 10px;vertical-align:middle;">
          <div style="display:flex;align-items:center;gap:8px;white-space:nowrap;overflow:hidden;">
            <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
              <i class="fas ${m}" style="font-size:13px;"></i>
              <span style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:12.5px;font-weight:900;padding:2px 8px;border-radius:5px;border:1.5px solid;letter-spacing:-0.02em;" class="${E}">${x(i.ref)}</span>
              ${d?'<span class="text-[9.5px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-300">Nota Crédito</span>':""}
            </div>
            <span style="font-size:11px;font-weight:600;color:#64748B;flex-shrink:0;display:inline-flex;align-items:center;gap:3px;">
              <i class="far fa-calendar-alt text-gray-400" style="font-size:10px;"></i>${x(i.firstDate.slice(0,10))}
            </span>
            ${Xe==="ph"&&i.description?`<span style="font-size:11px;font-weight:700;color:#1E3A8A;overflow:hidden;text-overflow:ellipsis;" title="${x(i.description)}">· ${x(i.description)}</span>`:""}
          </div>
        </td>
        <td style="padding:6px 10px;vertical-align:middle;">
          <div style="font-size:11px;font-weight:600;color:#334155;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:6px;" title="${x(i.accountCode)} - ${x(i.accountName)}">
            <span style="font-family:monospace;font-size:11px;color:#64748B;font-weight:800;flex-shrink:0;">${x(i.accountCode||"")}</span>
            <span style="color:#1E293B;font-weight:600;overflow:hidden;text-overflow:ellipsis;">${x(i.accountName)}</span>
          </div>
        </td>
        <td style="padding:6px 10px;text-align:right;vertical-align:middle;white-space:nowrap;cursor:pointer;" title="Doble clic para ${d?"cruzar":"saldar"} este valor" ondblclick="window._saldarFilaTeso('${x(i.key)}', ${h})">
          <span style="font-size:13px;font-weight:900;color:${F};">${d?"-":""}${I(h)}</span>
        </td>
        <td style="padding:4px 8px;text-align:right;vertical-align:middle;">
          <div style="display:flex;align-items:center;gap:5px;justify-content:flex-end;">
            <button type="button" class="btn-saldar-fila px-2 py-1 text-[10.5px] font-bold rounded bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-800 border border-slate-300 transition-all shadow-2xs inline-flex items-center gap-1 cursor-pointer"
              onclick="window._saldarFilaTeso('${x(i.key)}', ${h})"
              title="${D}">
              <i class="fas ${g}"></i>${A}
            </button>
            <input type="text" class="teso-abono-input"
              style="width:115px;text-align:right;font-size:12px;font-weight:800;border:1.5px solid #CBD5E1;border-radius:5px;padding:3px 6px;background:#FFFFFF;color:#0F172A;box-shadow:0 1px 2px rgba(0,0,0,0.03);"
              data-key="${i.key}" 
              data-ref="${i.ref}" 
              data-account="${i.accountId}" 
              data-description="${d?"Cruce de "+i.ref:"Abono a "+i.ref}" 
              data-nature="${T}"
              data-max="${h}"
              placeholder="0" disabled oninput="window._handleAbonoInput(this)">
          </div>
        </td>
      </tr>
      `}).join("");p=`
      <div class="rounded-xl border border-gray-200 overflow-hidden shadow-xs w-full" style="display:flex;flex-direction:column;background:#fff;">
        <table class="w-full text-xs" style="border-collapse:collapse;table-layout:fixed;">
          <colgroup>
            <col style="width:36%">
            <col style="width:24%">
            <col style="width:18%">
            <col style="width:22%">
          </colgroup>
          <thead style="position:sticky;top:0;z-index:2;background:#F8FAFC;">
            <tr style="border-bottom:2px solid #E2E8F0;">
              <th style="padding:7px 10px;text-align:left;font-size:10.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:.04em;">Documento / Fecha</th>
              <th style="padding:7px 10px;text-align:left;font-size:10.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:.04em;">Cuenta Contable</th>
              <th style="padding:7px 10px;text-align:right;font-size:10.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:.04em;">Saldo Pendiente</th>
              <th style="padding:7px 10px;text-align:right;font-size:10.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:.04em;">Abono ($)</th>
            </tr>
          </thead>
        </table>
        <div style="overflow-y:auto;min-height:160px;max-height:360px;flex:1;">
          <table class="w-full text-xs" style="border-collapse:collapse;table-layout:fixed;">
            <colgroup>
              <col style="width:36%">
              <col style="width:24%">
              <col style="width:18%">
              <col style="width:22%">
            </colgroup>
            <tbody>
              ${v}
              ${y}
            </tbody>
            <tfoot style="background:#F8FAFC;border-top:2px solid #E2E8F0;position:sticky;bottom:0;z-index:1;">
              <tr>
                <td colspan="2" style="padding:7px 10px;text-align:right;font-weight:800;font-size:11px;color:#334155;">
                  SUBTOTAL FACTURAS: ${I(a)} ${t>0?` · <span class="text-emerald-700">ANTICIPOS: -${I(t)}</span>`:""} · <span class="text-indigo-900 font-black">NETO: ${I(n)}</span>
                </td>
                <td style="padding:7px 10px;text-align:right;font-weight:900;font-size:13px;color:${n>0?"#DC2626":"#059669"};">
                  ${I(n)}
                </td>
                <td style="padding:7px 10px;text-align:right;font-weight:900;font-size:13px;color:#1E40AF;" id="teso-modal-total-abonos">$0</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `}else{const v=new Map;for(const i of De){const d=i.conceptCode||i.conceptName;v.has(d)||v.set(d,[]),v.get(d).push(i)}p=`
      <div class="rounded-xl border border-gray-200 overflow-hidden shadow-xs w-full" style="display:flex;flex-direction:column;background:#fff;">
        <table class="w-full text-xs" style="border-collapse:collapse;table-layout:fixed;">
          <colgroup>
            <col style="width:58%">
            <col style="width:22%">
            <col style="width:20%">
          </colgroup>
          <thead style="position:sticky;top:0;z-index:2;background:#F8FAFC;">
            <tr style="border-bottom:2px solid #E2E8F0;">
              <th style="padding:7px 10px;text-align:left;font-size:10.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:.04em;">Concepto / Factura / Período</th>
              <th style="padding:7px 10px;text-align:right;font-size:10.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:.04em;">Saldo Concepto</th>
              <th style="padding:7px 10px;text-align:right;font-size:10.5px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:.04em;">Abono ($)</th>
            </tr>
          </thead>
        </table>
        <div style="overflow-y:auto;min-height:160px;max-height:360px;flex:1;">
          <table class="w-full text-xs" style="border-collapse:collapse;table-layout:fixed;">
            <colgroup>
              <col style="width:58%">
              <col style="width:22%">
              <col style="width:20%">
            </colgroup>
            <tbody>
              ${Array.from(v.entries()).map(([i,d])=>{var g;const h=d.reduce((C,_)=>C+_.saldo,0),$=i.toUpperCase().includes("MORA"),T=$?"#FEF3C7":"#EFF6FF",m=$?"#FCD34D":"#BFDBFE",E=$?"#92400E":"#1E40AF",F=$?"fa-triangle-exclamation text-amber-600":"fa-building text-blue-600",D=((g=d[0])==null?void 0:g.conceptName)||i,A=d.map(C=>`
        <tr style="border-bottom:1px solid #F1F5F9;" onmouseover="this.style.background='#F0FDF4'" onmouseout="this.style.background=''">
          <td style="padding:5px 10px;padding-left:24px;vertical-align:middle;">
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-family:monospace;font-size:11.5px;font-weight:800;color:#1E3A8A;background:#EFF6FF;padding:1px 6px;border-radius:4px;border:1px solid #BFDBFE;">${x(C.invoiceNumber)}</span>
              <span style="font-size:11px;color:#64748B;font-weight:600;">Período ${x(C.period)}</span>
              <span style="font-size:11px;color:#475569;">· ${x(C.description)}</span>
            </div>
          </td>
          <td style="padding:5px 10px;vertical-align:middle;text-align:right;cursor:pointer;" title="Doble clic para saldar esta cuota" ondblclick="window._saldarFilaTeso('${x(C.key)}', ${C.saldo})">
            <span style="font-size:12px;font-weight:800;color:#334155;">${I(C.saldo)}</span>
          </td>
          <td style="padding:4px 8px;text-align:right;vertical-align:middle;">
            <div style="display:flex;align-items:center;gap:5px;justify-content:flex-end;">
              <button type="button" class="btn-saldar-fila px-2 py-1 text-[10.5px] font-bold rounded bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-800 border border-slate-300 transition-all shadow-2xs inline-flex items-center gap-1 cursor-pointer"
                onclick="window._saldarFilaTeso('${x(C.key)}', ${C.saldo})"
                title="Saldar cuota completa">
                <i class="fas fa-bolt text-amber-500"></i>Todo
              </button>
              <input type="text" class="teso-abono-input"
                style="width:115px;text-align:right;font-size:12px;font-weight:800;border:1.5px solid #CBD5E1;border-radius:5px;padding:3px 6px;background:#FFFFFF;color:#0F172A;box-shadow:0 1px 2px rgba(0,0,0,0.03);"
                data-key="${C.key}" data-ref="${C.invoiceNumber}" data-account="${C.accountId}" data-description="Abono a ${C.invoiceNumber} (${C.conceptName})" data-nature="DEBITO" data-max="${C.saldo}"
                placeholder="0" disabled oninput="window._handleAbonoInput(this)">
            </div>
          </td>
        </tr>
      `).join("");return`
        <!-- Grupo de Concepto: ${D} -->
        <tr style="background:${T};border-top:1.5px solid ${m};border-bottom:1.5px solid ${m};">
          <td style="padding:6px 10px;vertical-align:middle;">
            <div style="display:flex;align-items:center;justify-content:between;">
              <span style="font-size:11.5px;font-weight:900;color:${E};display:flex;align-items:center;gap:6px;">
                <i class="fas ${F}"></i>${x(D.toUpperCase())}
                <span style="font-size:10px;background:#fff;padding:1px 6px;border-radius:4px;border:1px solid ${m};font-weight:800;">${d.length} cuota(s)</span>
              </span>
            </div>
          </td>
          <td style="padding:6px 10px;text-align:right;vertical-align:middle;">
            <span style="font-size:12.5px;font-weight:900;color:${E};">${I(h)}</span>
          </td>
          <td style="padding:4px 8px;text-align:right;vertical-align:middle;">
            <button type="button" class="btn btn-xs bg-white text-gray-700 hover:bg-gray-100 border border-gray-300 font-bold shadow-2xs" onclick="window._setTesoConceptQuickAbono('${x(i)}')" title="Abonar la totalidad de este concepto">
              Pagar Concepto
            </button>
          </td>
        </tr>
        ${A}
      `}).join("")}
            </tbody>
            <tfoot style="background:#F8FAFC;border-top:2px solid #E2E8F0;position:sticky;bottom:0;z-index:1;">
              <tr>
                <td style="padding:7px 10px;text-align:right;font-weight:800;font-size:11px;color:#334155;">
                  TOTAL CARTERA POR CONCEPTOS: ${I(a)}
                </td>
                <td style="padding:7px 10px;text-align:right;font-weight:900;font-size:13px;color:#DC2626;">
                  ${I(a)}
                </td>
                <td style="padding:7px 10px;text-align:right;font-weight:900;font-size:13px;color:#1E40AF;" id="teso-modal-total-abonos">$0</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `}o.innerHTML=`
    ${l}
    ${c}
    ${p}
  `;const u=((w=document.getElementById("teso-modal-modo"))==null?void 0:w.value)==="manual";document.querySelectorAll(".teso-abono-input").forEach(v=>{v.disabled=!u}),_e()}window._setTesoViewMode=e=>{rt=e,wt(ht)};window._setTesoMontoQuick=e=>{const o=document.getElementById("teso-modal-monto");if(!o)return;const a=window.getDecimalPlaces?window.getDecimalPlaces():2,t=Math.max(0,Math.round(e*100)/100);o.value=t.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:a}),window._handleMontoInput(o)};window._setTesoConceptQuickAbono=e=>{const o=document.getElementById("teso-modal-modo");o&&(o.value="manual"),ft();const a=String(e||"").trim().toUpperCase(),t=window.getDecimalPlaces?window.getDecimalPlaces():2;let n=0;document.querySelectorAll(".teso-abono-input").forEach(l=>{const c=l,p=String(c.dataset.description||"").toUpperCase(),u=String(c.dataset.key||"").toUpperCase();if(p.includes(a)||u.includes(a)){const w=Number(c.dataset.max||0);c.value=w>0?w.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:t}):"",n+=w}else c.value=""});const s=document.getElementById("teso-modal-total-abonos");s&&(s.textContent=I(n));const r=document.getElementById("teso-modal-monto");r&&(r.value=n>0?n.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:t}):""),_e(),fe()};window._clearTesoAbonos=()=>{document.querySelectorAll(".teso-abono-input").forEach(o=>{o.value=""});const e=document.getElementById("teso-modal-total-abonos");e&&(e.textContent="$0"),_e(),fe()};function ft(){var l;const e=document.getElementById("teso-modal-modo").value==="manual",o=document.getElementById("teso-modal-monto"),a=window.getDecimalPlaces?window.getDecimalPlaces():2;document.querySelectorAll(".teso-abono-input").forEach(c=>{const p=c;p.disabled=!e,e||(p.value="")});let t=0,n=0;e&&document.querySelectorAll(".teso-abono-input").forEach(c=>{const p=c,u=z(p.value||"0");u>0&&(p.dataset.nature==="CREDITO"?n+=u:t+=u)});const s=Math.max(0,t-n),r=document.getElementById("teso-modal-total-abonos");r&&(n>0?r.innerHTML=`<span>${I(s)}</span> <span class="text-[10px] text-amber-600 font-bold">(-${I(n)} NC)</span>`:r.textContent=I(s)),e&&o&&(o.value=s>0||t>0&&t===n?s.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:a}):""),_e(),window._applyDefaultRetenciones&&((l=document.getElementById("teso-modal-has-retenciones"))!=null&&l.checked)?window._applyDefaultRetenciones():fe()}function yt(){var i;const e=document.getElementById("teso-modal-modo");if((e==null?void 0:e.value)==="manual")return;const a=document.getElementById("teso-modal-monto"),t=z((a==null?void 0:a.value)||"0"),n=((i=document.getElementById("teso-modal-cruzar-anticipos"))==null?void 0:i.checked)??!1,s=qe,r=window.getDecimalPlaces?window.getDecimalPlaces():2,l=Y.filter(d=>d.saldo<-.005),p=Y.filter(d=>d.saldo>.005).map(d=>({key:d.key,ref:d.ref,saldoRestante:d.saldo,abonoNC:0,abonoAnt:0,abonoCash:0})),u=l.map(d=>({key:d.key,ref:d.ref,remanente:Math.abs(d.saldo),cruzado:0}));for(const d of u)for(const h of p){if(d.remanente<=.005)break;if(h.saldoRestante<=.005)continue;const $=Math.min(d.remanente,h.saldoRestante);d.cruzado+=$,d.remanente-=$,h.abonoNC+=$,h.saldoRestante-=$}let f=n?s:0;if(f>.005)for(const d of p){if(f<=.005)break;if(d.saldoRestante<=.005)continue;const h=Math.min(f,d.saldoRestante);d.abonoAnt+=h,d.saldoRestante-=h,f-=h}let w=t;for(const d of p){if(w<=.005)break;if(d.saldoRestante<=.005)continue;const h=Math.min(w,d.saldoRestante);d.abonoCash+=h,d.saldoRestante-=h,w-=h}let v=0;document.querySelectorAll(".teso-abono-input").forEach(d=>{const h=d,$=h.dataset.key;if(h.dataset.nature==="CREDITO"){const m=u.find(F=>F.key===$),E=m?m.cruzado:0;h.value=E>0?"-"+E.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:r}):"",h.style.color=E>0?"#B45309":"#0F172A"}else{const m=p.find(F=>F.key===$),E=m?m.abonoNC+m.abonoAnt+m.abonoCash:0;h.value=E>0?E.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:r}):"",h.style.color=E>0?"#047857":"#0F172A",v+=E}});const y=document.getElementById("teso-modal-total-abonos");if(y){const d=u.reduce(($,T)=>$+T.cruzado,0),h=Math.max(0,v-d);d>0?y.innerHTML=`<span>${I(h)}</span> <span class="text-[10px] text-amber-600 font-bold">(-${I(d)} NC)</span>`:y.textContent=I(v)}}function _e(){var $,T,m,E,F,D;const e=document.getElementById("teso-modal-monto"),o=document.getElementById("teso-monto-indicator");if(!e||!o)return;const a=z(e.value||"0"),t=tt||Y.reduce((A,g)=>A+g.saldo,0);if(a<=0||t<=0){o.innerHTML="",yt();return}const n=(($=document.getElementById("teso-modal-has-ajuste-peso"))==null?void 0:$.checked)||!1,s=n?z(((T=document.getElementById("teso-modal-ajuste-monto"))==null?void 0:T.value)||"0"):0,r=!!document.getElementById("modal-rc-wrap")||((m=document.getElementById("teso-modal-doc-number"))==null?void 0:m.classList.contains("text-blue-700")),l=((E=document.getElementById("teso-modal-ajuste-tipo"))==null?void 0:E.value)||"faltante";let c=a;n&&s>0&&(r?c=l==="faltante"?a+s:a-s:c=l==="sobrante"?a+s:a-s);const p=((F=document.getElementById("teso-modal-modo"))==null?void 0:F.value)==="manual",u=((D=document.getElementById("teso-modal-cruzar-anticipos"))==null?void 0:D.checked)||!1,f=qe,w=ot;let v=u&&f>.01?w:t,y=0;if(p){let A=0,g=0;const C=Array.from(document.querySelectorAll(".teso-abono-input")).filter(_=>z(_.value||"0")>0);y=C.length,C.forEach(_=>{const b=z(_.value||"0");_.dataset.nature==="CREDITO"?g+=b:A+=b}),v=Math.max(0,A-g)}const i=c-v,d=Math.abs(i);if(d<.01)if(u&&f>.01&&!p)o.innerHTML=`
        <span class="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300">
          <i class="fas fa-check-circle text-emerald-600"></i> Cubre exactamente el Saldo Neto (${I(w)}) aplicando el saldo a favor (${I(f)})
        </span>`;else{const A=p&&y>0&&y<Y.length;o.innerHTML=`
        <span class="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
          <i class="fas fa-check-circle"></i> ${A?"Cubre exactamente los conceptos seleccionados":"Cubre exactamente la cartera"} ${n&&s>0?"(con ajuste al peso)":""}
        </span>
        ${A?`<span class="text-[11px] text-gray-500 ml-1">(Pendiente restante: ${I(t-v)})</span>`:""}`}else i<0?o.innerHTML=`
      <span class="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
        <i class="fas fa-exclamation-triangle"></i> ${r?"Pago parcial &mdash; queda":"Abono parcial &mdash; queda"} ${I(d)} pendiente ${u&&f>0?`(Saldo neto exigible: ${I(w)})`:""}
      </span>`:o.innerHTML=`
      <span class="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
        <i class="fas fa-plus-circle"></i> Excedente de ${I(d)} registrado como nuevo anticipo a favor
      </span>`;const h=document.getElementById("btn-save-teso-tx");if(h&&h.dataset.submitting!=="true"){const A=r?"RC":"CE";i>.01?h.innerHTML=`<i class="fas fa-paper-plane mr-2"></i>Registrar ${A} (+ Excedente ${I(d)})`:h.innerHTML=`<i class="fas fa-paper-plane mr-2"></i>Registrar ${A}`}yt()}async function Ct(e){var ee,K,V,P,H,me,B,L,j,J,xe,O,X,se,be,he,ke,Pe,Be,Te,Ne,Ae;const o=document.getElementById("teso-modal-monto"),a=document.getElementById("teso-modal-modo"),t=document.getElementById("teso-modal-cuenta"),n=document.getElementById("teso-modal-referencia"),s=document.getElementById("teso-modal-obs"),r=document.getElementById("teso-modal-tx-type"),l=document.getElementById("teso-modal-doc-number"),c=document.getElementById("teso-modal-date"),p=document.getElementById("teso-modal-branch"),u=document.getElementById("teso-modal-cost-center"),f=z((o==null?void 0:o.value)||"0"),w=(a==null?void 0:a.value)||"auto",v=(t==null?void 0:t.value)||"",y=t==null?void 0:t.options[t.selectedIndex],i=((ee=y==null?void 0:y.dataset)==null?void 0:ee.account)||"",d=((K=n==null?void 0:n.value)==null?void 0:K.trim())||"",h=((V=s==null?void 0:s.value)==null?void 0:V.trim())||"",$=(r==null?void 0:r.value)||"";let T=((P=l==null?void 0:l.value)==null?void 0:P.trim())||"AUTO";const m=Ue.find(N=>N.id===$);if(m){const N=(m.prefix||m.code||"TX").trim().toUpperCase(),W=(Number(m.consecutive)||0)+1,te=`${N}-${String(W).padStart(8,"0")}`;(!T||T==="AUTO"||T===te||T.startsWith("AUTO")||T.startsWith(`${N}-`))&&(T="AUTO")}const E=(c==null?void 0:c.value)||window.todayStr();let F=(p==null?void 0:p.value)||"";if(!F){const N=U(),W=((H=N==null?void 0:N.authStore)==null?void 0:H.model)||(N==null?void 0:N.currentUser)||((me=window.API)==null?void 0:me.currentUser),te=(W==null?void 0:W.default_branch_id)||(W==null?void 0:W.branch_id)||"",ye=window.CURRENT_BRANCH_ID||localStorage.getItem("active_branch_id")||"TODAS";F=te||(ye!=="TODAS"&&ye?ye:"")}const D=(u==null?void 0:u.value)||"";if(!ae){k("Debes seleccionar un tercero o unidad","warning");return}let A=[],g=0,C=0;if(w==="manual"){if(document.querySelectorAll(".teso-abono-input").forEach(N=>{const W=N,te=z(W.value||"0");if(te>.001){const ye=W.dataset.nature==="CREDITO";ye?C+=te:g+=te,A.push({key:W.dataset.key,cross_doc_ref:W.dataset.ref,account_id:W.dataset.account,monto:te,nature:W.dataset.nature||"DEBITO",is_credit:ye})}}),A.length===0){k("Debes indicar al menos un abono manual mayor a 0","warning");return}if(g<=0&&C>0){k("Debes seleccionar al menos una factura viva para cruzar con la Nota Crédito","warning");return}if(C>g){k(`El valor de notas crédito (${I(C)}) no puede superar las facturas a cancelar (${I(g)})`,"warning");return}}else{if(f<=0){k("El monto debe ser mayor a $0 para poder registrar la transacción","warning"),o==null||o.focus();return}if(Y.reduce((W,te)=>W+te.saldo,0)<=0&&f>0&&!window.confirm(`Este tercero no tiene cartera abierta.
Se registrará un anticipo de ${I(f)} a su favor.

¿Continuar?`))return}const _=w==="manual"?Math.max(0,g-C):f;if(!Ie&&(!i||!v)&&_>.01){k("Debes seleccionar un método de pago válido","warning");return}const b=document.getElementById("btn-save-teso-tx");if(((B=b==null?void 0:b.dataset)==null?void 0:B.submitting)==="true"||b!=null&&b.disabled)return;const R=(b==null?void 0:b.innerHTML)||"";b&&(b.dataset.submitting="true",b.disabled=!0,b.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Procesando...');const q=e?"RC":"CE";try{const N=U(),W=((L=document.getElementById("teso-modal-has-retenciones"))==null?void 0:L.checked)||!1;let te=0,ye=0,je=0,M="",ie="",pe="";if(W){if(te=z(((j=document.getElementById("teso-modal-ret-fuente"))==null?void 0:j.value)||"0"),ye=z(((J=document.getElementById("teso-modal-ret-ica"))==null?void 0:J.value)||"0"),je=z(((xe=document.getElementById("teso-modal-descuento"))==null?void 0:xe.value)||"0"),e){const S=await N.listAll("accounts",{filter:'code ~ "135515%" || code = "135515"',limit:1});S.length&&(M=S[0].id);const Q=await N.listAll("accounts",{filter:'code ~ "135518%" || code = "135518"',limit:1});Q.length&&(ie=Q[0].id);const G=await N.listAll("accounts",{filter:'code ~ "5305%" || code = "5305"',limit:1});G.length&&(pe=G[0].id)}else{const S=await N.listAll("accounts",{filter:'code ~ "2365%" || code = "2365"',limit:1});S.length&&(M=S[0].id);const Q=await N.listAll("accounts",{filter:'code ~ "2368%" || code = "2368"',limit:1});Q.length&&(ie=Q[0].id);const G=await N.listAll("accounts",{filter:'code ~ "4210%" || code = "4210"',limit:1});G.length&&(pe=G[0].id)}if(te>0&&!M){k("No se encontró la cuenta contable para Retención en la Fuente (135515/2365)","error"),b&&(delete b.dataset.submitting,b.disabled=!1,b.innerHTML=R);return}if(ye>0&&!ie){k("No se encontró la cuenta contable para Retención ICA (135518/2368)","error"),b&&(delete b.dataset.submitting,b.disabled=!1,b.innerHTML=R);return}if(je>0&&!pe){k("No se encontró la cuenta contable para Descuentos (5305/4210)","error"),b&&(delete b.dataset.submitting,b.disabled=!1,b.innerHTML=R);return}}const oe=((O=document.getElementById("teso-modal-has-ajuste-peso"))==null?void 0:O.checked)||!1;let Z=0,ve="faltante",Ee="";if(oe&&(Z=z(((X=document.getElementById("teso-modal-ajuste-monto"))==null?void 0:X.value)||"0"),ve=((se=document.getElementById("teso-modal-ajuste-tipo"))==null?void 0:se.value)||"faltante",Ee=((be=document.getElementById("teso-modal-ajuste-cuenta"))==null?void 0:be.value)||"",Z>0&&!Ee&&(dt(),Ee=ve==="sobrante"?$e.sobrante:$e.faltante),Z>0&&!Ee)){k("Debes configurar las cuentas de Ajuste al Peso en Configuración de Tesorería","warning"),b&&(delete b.dataset.submitting,b.disabled=!1,b.innerHTML=R);return}const ne=w==="manual"?Math.max(0,g-C):f;if(w==="manual"){if(A.length===0){k("Debes indicar al menos una partida a cruzar","warning"),b&&(b.disabled=!1,b.innerHTML=R);return}}else if(ne<=0){k("El valor total de la transacción debe ser mayor a $0","warning"),b&&(b.disabled=!1,b.innerHTML=R);return}const Le=Math.max(0,ne-te-ye-je);let ge=ne;oe&&Z>0&&(e?ge=ve==="faltante"?ne+Z:ne-Z:ge=ve==="sobrante"?ne+Z:ne-Z),ge=Math.round(ge*100)/100;const Me=((he=document.getElementById("teso-modal-cruzar-anticipos"))==null?void 0:he.checked)??!1,re={third_party_id:ae.id,amount:Le,monto_bruto:ne,total_debito_manual:g,total_credito_manual:C,contrapartida_account_id:i||null,cost_center_id:D||null,cruzar_anticipos:Me,ret_fuente_amount:te,ret_fuente_account_id:M||null,ret_ica_amount:ye,ret_ica_account_id:ie||null,descuento_amount:je,descuento_account_id:pe||null,ajuste_peso_amount:Z,ajuste_peso_type:ve,ajuste_peso_account_id:Ee||null};if(Ie){if(de.length===0){k("Debes agregar al menos un medio de pago en el desglose mixto","warning"),b&&(b.disabled=!1,b.innerHTML=R);return}let S=0;const Q=[];for(let G=0;G<de.length;G++){const ue=de[G];if(!ue.bankAccountId){k(`Seleccione la cuenta/banco para la fila ${G+1} de medios de pago`,"warning"),b&&(b.disabled=!1,b.innerHTML=R);return}if(ue.monto<=0){k(`El monto de la fila ${G+1} debe ser mayor a $0`,"warning"),b&&(b.disabled=!1,b.innerHTML=R);return}const ce=Re.find(mt=>mt.id===ue.bankAccountId),Oe=(ce==null?void 0:ce.account_id)||((Pe=(ke=ce==null?void 0:ce.expand)==null?void 0:ke.account_id)==null?void 0:Pe.id)||"";if(!Oe){k(`No se encontró la cuenta contable para el banco de la fila ${G+1}`,"error"),b&&(b.disabled=!1,b.innerHTML=R);return}S+=ue.monto,Q.push({bank_account_id:ue.bankAccountId,account_id:Oe,monto:ue.monto,referencia:((Be=ue.referencia)==null?void 0:Be.trim())||"",metodo:ue.metodo||"Transferencia"})}if(Math.abs(S-Le)>=1){k(`La suma de los medios de pago (${I(S)}) no coincide con el total neto (${I(Le)}).`,"warning"),b&&(b.disabled=!1,b.innerHTML=R);return}re.is_pago_mixto=!0,re.medios_pago=Q,re.contrapartida_account_id=Q[0].account_id}if(Xe==="ph"&&Ye&&(re.ph_property_id=Ye),w==="manual"){if(oe&&Z>0&&A.length>0){let S=null;for(const Q of A){const G=Y.find(ue=>ue.key===Q.key||ue.ref===Q.cross_doc_ref);if(G&&Math.abs(G.saldo-Q.monto-Z)<.05){S=Q;break}}S||(S=A[0]),e?S.monto=ve==="faltante"?S.monto+Z:Math.max(0,S.monto-Z):S.monto=ve==="sobrante"?S.monto+Z:Math.max(0,S.monto-Z),S.monto=Math.round(S.monto*100)/100}re.distribucion=A}else{if(Y.length>0){let G=ge;const ue=[];for(const ce of Y){if(G<=0)break;if(ce.saldo<=0)continue;const Oe=Math.min(G,ce.saldo);ue.push({key:ce.key,cross_doc_ref:ce.ref,account_id:ce.accountId,monto:Oe}),G-=Oe}re.distribucion=ue}const S=await N.listAll("settings",{filter:'key="treasury_rules"'});let Q={primeroVencido:!0,primeroMora:!0};if(S.length&&S[0].value)try{Q=JSON.parse(S[0].value)}catch{}re.reglas=Q}const at=`${q}-${Date.now()}`,He=ae.name||ae.doc_number||"",Ve=(y==null?void 0:y.text)||"",le=((Te=N==null?void 0:N.authStore)==null?void 0:Te.model)||(N==null?void 0:N.currentUser)||((Ne=window.API)==null?void 0:Ne.currentUser),Fe=await N.create("transactions",{tx_type_id:$,number:T||"AUTO",date:E,third_party_id:ae.id,user_id:(le==null?void 0:le.id)||null,description:h||`${e?"Recaudo":"Pago"} vía Módulo Tesorería${d?" Ref: "+d:""}`,status:"active",teso_mode:w,branch_id:F||null,teso_params:JSON.stringify(re)});if(e&&re.distribucion&&re.distribucion.length>0){for(const S of re.distribucion)if(S.cross_doc_ref)try{const Q=await N.listAll("invoices",{filter:`number="${S.cross_doc_ref}"`});if(Q.length>0){const G=Q[0].id,ue=await N.listAll("crm_deals",{filter:`invoice_id="${G}"`});for(const ce of ue)await N.create("crm_interactions",{deal_id:ce.id,user_id:((Ae=N.currentUser)==null?void 0:Ae.id)||(le==null?void 0:le.id)||null,type:"WHATSAPP",request_details:`Recaudo registrado para la factura ${S.cross_doc_ref}`,response_details:`Monto recaudado: ${window.fmt(S.monto)}. Ref: ${d||"N/A"}.`,response_at:E})}}catch(Q){console.error("Error al registrar interacción de recaudo en CRM:",Q)}}await new Promise(S=>setTimeout(S,800));let nt=Fe;try{nt=await N.get("transactions",Fe.id)}catch{}let We=[];try{We=await N.listAll("tx_lines",{filter:`tx_id="${Fe.id}"`,expand:"account_id"})}catch{}vt();const st=((le==null?void 0:le.name)||(le==null?void 0:le.full_name)||(le==null?void 0:le.username)||(e?"Cajero / Recaudos":"Auxiliar de Tesorería")).trim();Ft({tipo:e?"RECIBO DE CAJA":"COMPROBANTE DE EGRESO",numero:nt.number||at,fecha:E,tercero:He,terceroObj:ae,elaboradoPor:st,monto:ne,cuenta:Ie?"Pago Mixto":Ve,referencia:d,observaciones:h,partidas:Y.slice(),modo:w,lineas:We,isPagoMixto:Ie,mediosPago:Ie?de.map(S=>{const Q=Re.find(G=>G.id===S.bankAccountId);return{cuentaNombre:(Q==null?void 0:Q.name)||"Caja/Banco",metodo:S.metodo,referencia:S.referencia,monto:S.monto}}):null});const we=document.getElementById("recaudos-listado-content")||document.getElementById("egresos-listado-content")||document.getElementById("teso-content");we&&et(we,q);try{Ue=await N.listAll("transaction_types",{filter:"active=true",sort:"code"})}catch{}}catch(N){console.error("[TESO ERROR]",N);let W=N.message||"No fue posible registrar el comprobante.";if(N.data&&N.data.message&&(W=N.data.message),W.includes('{"')||W.includes('status":'))try{const te=JSON.parse(W);te.message&&(W=te.message)}catch{W=W.replace(/\{.*\}$/g,"").trim()}k(W,"error"),b&&(b.disabled=!1,b.innerHTML=`<i class="fas fa-paper-plane mr-2"></i>Registrar ${q}`)}finally{b&&delete b.dataset.submitting}}function ze(e){const o=["","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve","diez","once","doce","trece","catorce","quince","dieciseis","diecisiete","dieciocho","diecinueve","veinte","veintiuno","veintidos","veintitres","veinticuatro","veinticinco","veintiseis","veintisiete","veintiocho","veintinueve"],a=["","","veinte","treinta","cuarenta","cincuenta","sesenta","setenta","ochenta","noventa"],t=["","ciento","doscientos","trescientos","cuatrocientos","quinientos","seiscientos","setecientos","ochocientos","novecientos"];if(e===0)return"cero";if(e<0)return"menos "+ze(-e);const n=Math.floor(e),s=Math.round((e-n)*100);let r="";if(n>=1e6){const u=Math.floor(n/1e6);r+=u===1?"un millon ":ze(u)+" millones "}if(n>=1e3){const u=Math.floor(n%1e6/1e3);r+=u===1?"mil ":ze(u)+" mil "}const l=n%1e3;l>=100&&(r+=l===100?"cien ":t[Math.floor(l/100)]+" ");const c=l%100;c>0&&c<30?r+=o[c]+" ":c>=30&&(r+=a[Math.floor(c/10)]+(c%10>0?" y "+o[c%10]+" ":" "));const p=r.trim();return p.charAt(0).toUpperCase()+p.slice(1)+" pesos"+(s>0?" con "+s+"/100":" con 00/100")+" M/Cte."}async function _t(e,o=[]){var F,D,A;const a=(e.tipo||"").includes("CAJA"),t=a?"#1D6F42":"#B91C1C",n=a?"#F0FDF4":"#FFF1F2",s=a?"#D1FAE5":"#FECDD3",r=a?"RECIBO DE CAJA":"COMPROBANTE DE EGRESO",l=U();let c={name:"",nit:"",address:"",phone:"",email:""};try{const g=await l.listAll("settings",{}),C=Object.fromEntries(g.map(_=>[_.key,_.value||""]));c={name:C.company_name||"",nit:C.company_nit||"",address:C.company_address||"",phone:C.company_phone||"",email:C.company_email||""}}catch{}let p=String(e.elaboradoPor||e.usuario||"").trim(),u=String(e.elaboradorCargo||"").trim();if(!p)try{const g=((F=l==null?void 0:l.authStore)==null?void 0:F.model)||(l==null?void 0:l.currentUser)||((D=window.API)==null?void 0:D.currentUser);g&&(p=(g.name||g.full_name||g.username||"").trim(),u=(g.role||(a?"Cajero / Recaudos":"Auxiliar de Tesorería")).trim())}catch{}p||(p=a?"Cajero / Recaudos":"Auxiliar de Tesorería"),u||(u=a?"Caja y Cartera":"Control de Pagos");const f=e.terceroObj||{};let w=0;try{if(f.id){const g=await l.listAll("tx_lines",{filter:`third_party_id="${f.id}" && tx_id.status="active"`,expand:"account_id"});for(const C of g){const _=(A=C.expand)==null?void 0:A.account_id;if(!_||!_.maneja_cruce)continue;const b=_.code||"";a&&b.startsWith("13")?w+=(C.debit||0)-(C.credit||0):!a&&(b.startsWith("21")||b.startsWith("22")||b.startsWith("23"))&&(w+=(C.credit||0)-(C.debit||0))}}}catch(g){console.error("Error al calcular saldo de cartera en impresión:",g)}const v=f.name||e.tercero||"",y=f.doc_number||"",i=f.email||"",d=f.phone||"",h=f.address||"",$=ze(Number(e.monto||0)),T=o.filter(g=>g.cross_doc_ref),m=T.length>0?T.map(g=>{var K,V,P,H,me,B;let C=x(g.cross_doc_ref),_="Abono/Pago a documento";const b=g.description==="Retención en la Fuente"||((V=(K=g.expand)==null?void 0:K.account_id)==null?void 0:V.code)&&(g.expand.account_id.code.startsWith("135515")||g.expand.account_id.code.startsWith("2365")),R=g.description==="Retención ICA"||((H=(P=g.expand)==null?void 0:P.account_id)==null?void 0:H.code)&&(g.expand.account_id.code.startsWith("135518")||g.expand.account_id.code.startsWith("2368")),q=g.description==="Descuento"||((B=(me=g.expand)==null?void 0:me.account_id)==null?void 0:B.code)&&(g.expand.account_id.code.startsWith("5305")||g.expand.account_id.code.startsWith("4210"));b?(C="Retención en la Fuente",_="Deducción tributaria aplicada"):R?(C="Retención ICA",_="Deducción tributaria de industria y comercio"):q?(C="Descuento Comercial",_="Descuento/Ajuste aplicado"):g.cross_doc_ref.startsWith("ANT-")&&(C="Anticipo / Saldo a favor",_="Aplicación de saldo a favor o excedente");const ee=Math.max(Number(g.debit||0),Number(g.credit||0));return`
        <tr style="border-bottom:1px solid #E5E7EB">
          <td style="padding:5px 10px;font-size:12px">
            <strong>${C}</strong> 
            <span style="color:#6B7280;font-size:11px"> — ${_}</span>
          </td>
          <td style="padding:5px 10px;font-size:12px;text-align:right">
            ${I(ee)}
          </td>
        </tr>`}).join(""):`<tr style="border-bottom:1px solid #E5E7EB">
        <td style="padding:5px 10px;font-size:12px;color:#6B7280;font-style:italic">
          Monto total registrado (anticipo o concepto sin cruce de factura)
        </td>
        <td style="padding:5px 10px;font-size:12px;text-align:right">${I(e.monto)}</td>
      </tr>`,E=o.map(g=>{var C,_,b,R;return`<tr style="border-bottom:1px solid #E5E7EB">
      <td style="padding:4px 10px;font-size:11px;font-family:monospace">${x(((_=(C=g.expand)==null?void 0:C.account_id)==null?void 0:_.code)||"")} - ${x(((R=(b=g.expand)==null?void 0:b.account_id)==null?void 0:R.name)||"")}</td>
      <td style="padding:4px 10px;font-size:11px;text-align:right">${Number(g.debit)>0?I(g.debit):""}</td>
      <td style="padding:4px 10px;font-size:11px;text-align:right">${Number(g.credit)>0?I(g.credit):""}</td>
      <td style="padding:4px 10px;font-size:11px;color:#9CA3AF">${x(g.cross_doc_ref||"")}</td>
    </tr>`}).join("");return`<!DOCTYPE html><html lang="es"><head>
  <meta charset="UTF-8">
  <title>${r} ${e.numero||""}</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'Segoe UI',Arial,sans-serif;font-size:13px;color:#111;background:#fff}
    .page{width:216mm;min-height:279mm;margin:0 auto;padding:14mm 16mm;background:#fff}
    .no-print{text-align:center;padding:12px;background:#F3F4F6;border-top:1px solid #E5E7EB}
    table{border-collapse:collapse;width:100%}
    @media print{.no-print{display:none}@page{size:letter;margin:12mm 14mm}}
  </style>
</head><body>
<div class="page">

  <table style="margin-bottom:14px">
    <tr>
      <td style="width:65%;vertical-align:top">
        <div style="font-size:18px;font-weight:800;color:#0D2137">${x(c.name)||"Razon Social"}</div>
        ${c.nit?`<div style="font-size:11px;color:#6B7280">NIT: ${x(c.nit)}</div>`:""}
        ${c.address?`<div style="font-size:11px;color:#6B7280">${x(c.address)}</div>`:""}
        ${c.phone?`<div style="font-size:11px;color:#6B7280">Tel: ${x(c.phone)}${c.email?" | "+x(c.email):""}</div>`:""}
      </td>
      <td style="width:35%;vertical-align:top;text-align:right">
        <div style="display:inline-block;background:${t};color:#fff;padding:8px 16px;border-radius:8px;text-align:center">
          <div style="font-size:11px;font-weight:800;letter-spacing:1px">${r}</div>
          <div style="font-size:22px;font-weight:900;letter-spacing:2px">No. ${x(e.numero||"")}</div>
        </div>
      </td>
    </tr>
  </table>

  <hr style="border:none;border-top:2px solid ${t};margin-bottom:12px">

  <table style="margin-bottom:12px;font-size:12px">
    <tr>
      <td style="width:50%;vertical-align:top;padding-right:12px">
        <div style="background:${n};border:1px solid ${s};border-radius:8px;padding:10px 12px">
          <div style="font-size:9px;text-transform:uppercase;font-weight:700;color:${t};margin-bottom:6px">DATOS DEL ${a?"CLIENTE":"PROVEEDOR"}</div>
          <div style="font-weight:700;font-size:13px;color:#111">${x(v)||"---"}</div>
          ${y?`<div style="color:#374151">C.C./NIT: <strong>${x(y)}</strong></div>`:""}
          ${h?`<div style="color:#6B7280;font-size:11px">${x(h)}</div>`:""}
          ${d?`<div style="color:#6B7280;font-size:11px">Tel: ${x(d)}</div>`:""}
          ${i?`<div style="color:#6B7280;font-size:11px">${x(i)}</div>`:""}
        </div>
      </td>
      <td style="width:50%;vertical-align:top">
        <table style="font-size:12px;width:100%">
          <tr><td style="color:#6B7280;padding:3px 0">Fecha:</td><td style="font-weight:700;text-align:right">${x(String(e.fecha||"").slice(0,10))}</td></tr>
          ${e.mediosPago&&e.mediosPago.length>0?`
            <tr>
              <td style="color:#6B7280;padding:3px 0;vertical-align:top">Forma de pago:</td>
              <td style="text-align:right;font-size:11px">
                <strong style="color:${t}">Pago Mixto</strong>
                <div style="margin-top:2px">
                  ${e.mediosPago.map(g=>`
                    <div style="font-size:10px;color:#374151;padding:1px 0">
                      ${x(g.metodo||"Medio")}: <strong>${I(g.monto)}</strong>
                      ${g.cuentaNombre?`<span style="color:#6B7280"> (${x(g.cuentaNombre)})</span>`:""}
                      ${g.referencia?`<br><span style="font-size:9px;color:#6B7280">Ref: ${x(g.referencia)}</span>`:""}
                    </div>
                  `).join("")}
                </div>
              </td>
            </tr>
          `:`
            <tr><td style="color:#6B7280;padding:3px 0">Metodo ${a?"recaudo":"pago"}:</td><td style="text-align:right;font-size:11px">${x(e.cuenta||"")}</td></tr>
            ${e.referencia?`<tr><td style="color:#6B7280;padding:3px 0">Referencia:</td><td style="font-weight:700;text-align:right">${x(e.referencia)}</td></tr>`:""}
          `}
        </table>
      </td>
    </tr>
  </table>

  <div style="background:${n};border:1.5px solid ${s};border-radius:10px;padding:12px 16px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center">
    <div>
      <div style="font-size:9px;text-transform:uppercase;font-weight:700;color:${t}">VALOR ${a?"RECIBIDO":"PAGADO"}</div>
      <div style="font-size:28px;font-weight:900;color:${t}">${I(e.monto||0)}</div>
      <div style="font-size:10px;color:#374151;margin-top:2px;font-style:italic">${$}</div>
    </div>
    <div style="text-align:right;border-left:1px dashed ${s};padding-left:20px;min-width:160px">
      <div style="font-size:9px;text-transform:uppercase;font-weight:700;color:#6B7280">SALDO PENDIENTE CARTERA</div>
      <div style="font-size:18px;font-weight:800;color:#374151;margin-top:4px">${w<=.01?"$0":I(w)}</div>
      <div style="font-size:9px;color:#9CA3AF;margin-top:2px;font-style:italic">Cx${a?"C":"P"} neto posterior</div>
    </div>
  </div>

  <div style="margin-bottom:12px">
    <div style="font-size:9px;text-transform:uppercase;font-weight:700;color:#374151;margin-bottom:4px">DETALLE DE APLICACION</div>
    <table style="border:1px solid #E5E7EB">
      <thead><tr style="background:#F3F4F6">
        <th style="padding:5px 10px;text-align:left;font-size:11px">Documento / Concepto</th>
        <th style="padding:5px 10px;text-align:right;font-size:11px">Valor Aplicado</th>
      </tr></thead>
      <tbody>${m}</tbody>
    </table>
  </div>

  ${E?`
  <div style="margin-bottom:12px">
    <div style="font-size:9px;text-transform:uppercase;font-weight:700;color:#374151;margin-bottom:4px">ASIENTO CONTABLE</div>
    <table style="border:1px solid #E5E7EB">
      <thead><tr style="background:#F3F4F6">
        <th style="padding:4px 10px;text-align:left;font-size:11px">Cuenta</th>
        <th style="padding:4px 10px;text-align:right;font-size:11px">Debito</th>
        <th style="padding:4px 10px;text-align:right;font-size:11px">Credito</th>
        <th style="padding:4px 10px;text-align:left;font-size:11px">Doc. Cruce</th>
      </tr></thead>
      <tbody>${E}</tbody>
    </table>
  </div>`:""}

  ${e.observaciones?`
  <div style="border:1px solid #E5E7EB;border-radius:6px;padding:8px 12px;margin-bottom:12px;font-size:12px">
    <span style="font-size:9px;text-transform:uppercase;font-weight:700;color:#6B7280">Observaciones: </span>
    <span style="color:#374151">${x(e.observaciones)}</span>
  </div>`:""}

  <div style="display:flex;gap:20px;justify-content:space-between;margin-top:36px">
    <div style="text-align:center;flex:1">
      <div style="border-top:1px solid #374151;padding-top:6px;margin-top:40px">
        <div style="font-size:11px;font-weight:700;color:#111">${x(p)}</div>
        <div style="font-size:10px;color:#4B5563;font-weight:600">${x(u)}</div>
        <div style="font-size:9px;color:#9CA3AF;text-transform:uppercase;letter-spacing:0.5px">Elaborado por</div>
      </div>
    </div>
    <div style="text-align:center;flex:1">
      <div style="border-top:1px solid #374151;padding-top:6px;margin-top:40px">
        <div style="font-size:11px;font-weight:700;color:#111">&nbsp;</div>
        <div style="font-size:10px;color:#4B5563;font-weight:600">Revisión y Control Contable</div>
        <div style="font-size:9px;color:#9CA3AF;text-transform:uppercase;letter-spacing:0.5px">Revisado / Aprobado</div>
      </div>
    </div>
    <div style="text-align:center;flex:1">
      <div style="border-top:1px solid #374151;padding-top:6px;margin-top:40px">
        <div style="font-size:11px;font-weight:700;color:#111">${x(v||"—")}</div>
        <div style="font-size:10px;color:#4B5563">${y?"C.C./NIT: "+x(y):"Firma y Huella"}</div>
        <div style="font-size:9px;color:#9CA3AF;text-transform:uppercase;letter-spacing:0.5px">${a?"Firma Quien Entrega (Cliente)":"Firma y Sello Beneficiario"}</div>
      </div>
    </div>
  </div>

  <div style="margin-top:18px;padding-top:8px;border-top:1px dashed #D1D5DB;text-align:center;font-size:9px;color:#9CA3AF">
    GRAVY v2.0 - Soporte Oficial de Tesorería - Digitado por ${x(p)} el ${new Date().toLocaleString("es-CO")} - Documento de control interno
  </div>

</div>
<div class="no-print">
  <button onclick="window.print()" style="padding:9px 24px;background:#1E40AF;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:14px;font-weight:600">
    Imprimir
  </button>
  <button onclick="window.close()" style="margin-left:10px;padding:9px 20px;background:#E5E7EB;color:#374151;border:none;border-radius:8px;cursor:pointer;font-size:14px">
    Cerrar
  </button>
</div>
</body></html>`}async function Ft(e){var c;const o=(e.tipo||"").includes("CAJA"),a=o?"#1D6F42":"#B91C1C",t=o?"#F0FDF4":"#FFF1F2";ae&&(e.terceroObj=ae);let n=0;const s=e.terceroObj||{};try{if(s.id){const u=await U().listAll("tx_lines",{filter:`third_party_id="${s.id}" && tx_id.status="active"`,expand:"account_id"});for(const f of u){const w=(c=f.expand)==null?void 0:c.account_id;if(!w||!w.maneja_cruce)continue;const v=w.code||"";o&&v.startsWith("13")?n+=(f.debit||0)-(f.credit||0):!o&&(v.startsWith("21")||v.startsWith("22")||v.startsWith("23"))&&(n+=(f.credit||0)-(f.debit||0))}}}catch(p){console.error("Error al calcular saldo en preview:",p)}const r=await _t(e,e.lineas||[]),l=`
    <div style="font-size:13px;font-family:'Segoe UI',sans-serif">
      <div style="display:flex;align-items:center;gap:12px;padding:14px;background:${t};border-radius:10px;margin-bottom:10px">
        <i class="fas fa-check-circle" style="font-size:28px;color:${a};flex-shrink:0"></i>
        <div style="flex:1">
          <p style="font-weight:700;font-size:14px;color:#111;margin:0">${x(e.tipo)} registrado</p>
          <p style="color:#6B7280;font-size:12px;margin:3px 0 0">No. <strong>${x(e.numero)}</strong> &bull; <strong>${I(e.monto)}</strong></p>
          <p style="color:#6B7280;font-size:11px;font-style:italic;margin:2px 0 0">${ze(e.monto)}</p>
        </div>
      </div>
      <div style="background:#F3F4F6;padding:10px 14px;border-radius:10px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center">
        <span style="font-weight:600;color:#4B5563;font-size:12px">Saldo pendiente en cartera:</span>
        <span style="font-weight:700;color:#111827;font-size:13px;text-align:right;flex:1">${n<=.01?"$0":I(n)}</span>
      </div>
      <p style="font-size:11px;color:#9CA3AF;text-align:center;margin:0">
        El recibo incluye datos de empresa, tercero, asiento contable completo y firmas.
      </p>
    </div>`;window.openModal(`${e.tipo} registrado`,l,`<button class="btn btn-outline" onclick="closeModal()"><i class="fas fa-times mr-1"></i>Cerrar</button>
     <button class="btn btn-primary" id="btn-print-recibo"><i class="fas fa-print mr-1"></i>Imprimir Recibo</button>`,!1),setTimeout(()=>{var p;(p=document.getElementById("btn-print-recibo"))==null||p.addEventListener("click",()=>{const u=window.open("","_blank","width=920,height=760");u&&(u.document.write(r),u.document.close())})},100)}window._printRecibo=async e=>{if(e){const t=window.open("","_blank","width=900,height=750");t&&(t.document.write(e),t.document.close());return}const o=document.getElementById("modal-body")||document.querySelector("[id*=modal] > div");if(!o)return;const a=window.open("","_blank","width=900,height=750");a&&(a.document.write(o.innerHTML),a.document.close())};let Ue=[];function gt(){const e=document.getElementById("teso-modal-tx-type"),o=document.getElementById("teso-modal-doc-number");if(!e||!o)return;const a=e.value,t=Ue.find(n=>n.id===a);if(t){const n=(t.prefix||t.code||"TX").trim().toUpperCase(),s=(Number(t.consecutive)||0)+1,r=`${n}-${String(s).padStart(8,"0")}`,l=o.value.trim();(!l||l==="AUTO"||l.startsWith("AUTO (")||Ue.some(p=>{const u=(p.prefix||p.code||"TX").trim().toUpperCase(),f=(Number(p.consecutive)||0)+1;return l===`${u}-${String(f).padStart(8,"0")}`}))&&(o.value=r)}}function Dt(){const e=document.getElementById("teso-modal-has-retenciones"),o=document.querySelectorAll(".teso-ret-field"),a=document.getElementById("teso-modal-ret-fuente"),t=document.getElementById("teso-modal-ret-ica"),n=document.getElementById("teso-modal-descuento");e!=null&&e.checked?(o.forEach(s=>{s.classList.remove("opacity-40","pointer-events-none")}),a&&(a.removeAttribute("disabled"),a.classList.replace("bg-gray-50","bg-white")),t&&(t.removeAttribute("disabled"),t.classList.replace("bg-gray-50","bg-white")),n&&(n.removeAttribute("disabled"),n.classList.replace("bg-gray-50","bg-white")),Et()):(o.forEach(s=>{s.classList.add("opacity-40","pointer-events-none")}),a&&(a.setAttribute("disabled","true"),a.value="",a.classList.replace("bg-white","bg-gray-50")),t&&(t.setAttribute("disabled","true"),t.value="",t.classList.replace("bg-white","bg-gray-50")),n&&(n.setAttribute("disabled","true"),n.value="",n.classList.replace("bg-white","bg-gray-50")),fe())}window._handleToggleBannerCruzarAnticipos=e=>{const o=document.getElementById("teso-modal-cruzar-anticipos");if(o&&(o.checked=e),ae){const a=!!document.getElementById("modal-rc-wrap");Ke(ae.id,a,Ye||void 0).then(()=>{const t=e&&qe>.01?ot:tt,n=document.getElementById("teso-modal-monto");if(n){const s=window.getDecimalPlaces?window.getDecimalPlaces():2;n.value=t>0?t.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:s}):""}window._applyDefaultRetenciones?window._applyDefaultRetenciones():fe()})}};window._toggleTesoCruzarAnticipos=()=>{const e=document.getElementById("teso-modal-cruzar-anticipos"),o=(e==null?void 0:e.checked)??!1;window._handleToggleBannerCruzarAnticipos(o)};function Qe(e){const o=document.getElementById("teso-modal-nombre-show"),a=document.getElementById("teso-modal-dir-show"),t=document.getElementById("teso-modal-tel-show");e?(o&&(o.value=e.name||""),a&&(a.value=e.address||"—"),t&&(t.value=e.phone||"—")):(o&&(o.value=""),a&&(a.value=""),t&&(t.value=""))}function Et(){const e=document.getElementById("teso-modal-has-retenciones");if(!e||!ae)return;const o=parseFloat(ae.prf||0),a=parseFloat(ae.pi||0),t=document.getElementById("teso-rate-rf"),n=document.getElementById("teso-rate-ica");if(t&&(t.textContent=o>0?`(${o}%)`:""),n&&(n.textContent=a>0?`(${a}%)`:""),!e.checked){fe();return}const s=document.getElementById("teso-modal-monto"),r=z((s==null?void 0:s.value)||"0");if(r<=0)return;const l=document.getElementById("teso-modal-ret-fuente"),c=document.getElementById("teso-modal-ret-ica"),p=window.getDecimalPlaces?window.getDecimalPlaces():2,u=Math.pow(10,p);if(l)if(o>0){const f=Math.round((r*(o/100)+Number.EPSILON)*u)/u;l.value=f.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:p})}else l.value="";if(c)if(a>0){const f=Math.round((r*(a/100)+Number.EPSILON)*u)/u;c.value=f.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:p})}else c.value="";fe()}let $e={sobrante:"",faltante:""},Ce=[];function dt(){if(!$e.sobrante&&Ce.length>0){const e=Ce.find(o=>(o.code||"").startsWith("429581")||(o.name||"").toUpperCase().includes("AJUSTE AL PESO"))||Ce.find(o=>(o.code||"").startsWith("421010"))||Ce.find(o=>(o.code||"").startsWith("4210"));e&&($e.sobrante=e.id)}if(!$e.faltante&&Ce.length>0){const e=Ce.find(o=>(o.code||"").startsWith("530595")||(o.name||"").toUpperCase().includes("AJUSTE AL PESO"))||Ce.find(o=>(o.code||"").startsWith("530510"))||Ce.find(o=>(o.code||"").startsWith("5305"))||Ce.find(o=>(o.code||"").startsWith("5395"));e&&($e.faltante=e.id)}}window._toggleTesoAjustePeso=()=>{const e=document.getElementById("teso-modal-has-ajuste-peso"),o=document.getElementById("teso-ajuste-peso-container");if(o){if(e!=null&&e.checked)o.classList.remove("hidden"),window._updateAjustePesoAccountOptions();else{o.classList.add("hidden");const a=document.getElementById("teso-modal-ajuste-monto");a&&(a.value="")}fe(),_e()}};window._updateAjustePesoAccountOptions=()=>{const e=document.getElementById("teso-modal-ajuste-tipo"),o=document.getElementById("teso-modal-ajuste-cuenta"),a=document.getElementById("teso-modal-ajuste-cuenta-display");if(!e)return;dt();const n=e.value==="sobrante"?$e.sobrante:$e.faltante;o&&(o.value=n||"");const s=n&&Ce.length>0?Ce.find(r=>r.id===n):null;a&&(s?(a.textContent=`${s.code} - ${s.name}`,a.title=`Cuenta PUC: ${s.code} - ${s.name} (Parametrizada en Sistema)`):n?a.textContent=`Cuenta Parametrizada (${n.slice(0,8)})`:a.textContent="Sin parametrizar (Clic en Configurar)")};window._handleAjustePesoInput=e=>{Ze(e),fe(),_e()};window._autoAjustarPeso=()=>{var f,w;const e=document.getElementById("teso-modal-monto"),o=document.getElementById("teso-modal-ajuste-monto"),a=document.getElementById("teso-modal-ajuste-tipo");if(!e||!o||!a)return;const t=Y.reduce((v,y)=>v+y.saldo,0),n=z(e.value||"0"),s=((f=document.getElementById("teso-modal-modo"))==null?void 0:f.value)==="manual";let r=0;if(s){const v=Array.from(document.querySelectorAll(".teso-abono-input")).filter(d=>z(d.value||"0")>0);if(v.length===0){k("Debes ingresar al menos un abono en la grilla para calcular la diferencia de ajuste al peso.","info");return}let y=0,i=0;for(const d of v){const h=z(d.value||"0"),$=Y.find(T=>T.key===d.dataset.key||T.ref===d.dataset.ref);y+=h,i+=$?$.saldo:h}r=y-i}else{if(t<=0||n<=0){k("Debes ingresar el valor bruto y contar con saldos pendientes para calcular el ajuste al peso.","info");return}let v=n,y=!1;for(const i of Y){if(v<=0)break;if(v<i.saldo){r=v-i.saldo,y=!0;break}else v-=i.saldo}y||(r=v>0?v:0)}const l=Math.abs(r);if(l<.001){k("El monto ingresado coincide exactamente con el valor de la cartera seleccionada.","info");return}const c=!!document.getElementById("modal-rc-wrap")||((w=document.getElementById("teso-modal-doc-number"))==null?void 0:w.classList.contains("text-blue-700"));c?a.value=r<0?"faltante":"sobrante":a.value=r<0?"sobrante":"faltante";const p=window.getDecimalPlaces?window.getDecimalPlaces():2;o.value=l.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:p}),window._updateAjustePesoAccountOptions(),fe(),_e();const u=a.value==="sobrante"?c?"Sobrante (Ingreso)":"Sobrante (Aprovechamiento a favor)":c?"Faltante (Gasto asumido)":"Faltante (Mayor valor pagado/Gasto)";k(`Ajuste al peso calculado: ${u} de ${I(l)}`,"success")};function fe(){const e=document.getElementById("teso-modal-monto"),o=document.getElementById("teso-modal-ret-fuente"),a=document.getElementById("teso-modal-ret-ica"),t=document.getElementById("teso-modal-descuento"),n=document.getElementById("teso-modal-neto-valor"),s=z((e==null?void 0:e.value)||"0"),r=z((o==null?void 0:o.value)||"0"),l=z((a==null?void 0:a.value)||"0"),c=z((t==null?void 0:t.value)||"0"),p=Math.max(0,s-r-l-c);n&&(n.textContent=I(p)),Ie&&lt()}function St(e){Ze(e),fe()}async function $t(){var h,$,T;Y=[],ae=null;const e=U();Je.length||(Je=await e.listAll("third_parties",{filter:"active=true",sort:"name"}));const[o,a,t,n,s,r]=await Promise.all([e.listAll("bank_accounts",{expand:"account_id",filter:"active=true",sort:"name"}),e.listAll("branches",{filter:"active=true",sort:"name"}),e.listAll("cost_centers",{filter:"active=true",sort:"code"}),e.listAll("transaction_types",{filter:'code="RC" || code ~ "RC%"',sort:"name"}),e.listAll("settings",{filter:'key="treasury_rules"'}),e.listAll("accounts",{filter:"level>=3",sort:"code"})]);Re=o,Ie=!1,de=[],Ce=r||[];let l=!1;if(s.length>0&&s[0].value)try{const m=JSON.parse(s[0].value);l=!!m.allowManualDocNumber,$e={sobrante:m.ajuste_peso_sobrante_account_id||"",faltante:m.ajuste_peso_faltante_account_id||""}}catch{}dt(),Ue=n;const c=((h=e==null?void 0:e.authStore)==null?void 0:h.model)||(e==null?void 0:e.currentUser)||(($=window.API)==null?void 0:$.currentUser),p=(c==null?void 0:c.default_branch_id)||(c==null?void 0:c.branch_id)||"",u=window.CURRENT_BRANCH_ID||localStorage.getItem("active_branch_id")||"TODAS",f=p&&a.some(m=>m.id===p)?p:u!=="TODAS"&&u&&a.some(m=>m.id===u)?u:((T=a[0])==null?void 0:T.id)||"",w=a.map(m=>`<option value="${m.id}" ${m.id===f?"selected":""}>${x(m.code?m.code+" - "+m.name:m.name)}</option>`).join(""),v=t.map(m=>`<option value="${m.id}">${x(m.code)} — ${x(m.name)}</option>`).join(""),y=n.map(m=>`<option value="${m.id}">${x(m.prefix||m.code)} — ${x(m.name)}</option>`).join(""),i=`
    <div class="flex flex-col h-full gap-4 text-gray-800" style="font-family:'Segoe UI',sans-serif;">
      <!-- SECCIÓN: INFORMACIÓN GENERAL -->
      <div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-4">
        
        <!-- Cabecera de Sección con No. de Recibo integrado -->
        <div class="flex items-center justify-between border-b border-gray-100 pb-2">
          <h3 class="text-sm font-bold text-gray-700">Información General</h3>
          <div class="flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-lg px-3 py-1.5 shadow-sm">
            <span class="text-[10px] font-bold text-blue-800 uppercase tracking-wider">No. de Recibo:</span>
            <input id="teso-modal-doc-number" type="text"
              class="w-64 text-center font-mono text-xs font-bold rounded px-2 py-0.5 focus:ring-1 focus:ring-blue-400 focus:outline-none ${l?"text-blue-700 bg-white border border-blue-200":"text-gray-500 bg-gray-100 border border-gray-300 cursor-not-allowed"}"
              value=""
              ${l?"":"disabled"}
              onblur="if(!this.value.trim()) window._updateTesoDocNumberPlaceholder()">
          </div>
        </div>
        
        <!-- Fila 1: Tipo de Comprobante, Fecha, Sucursal, Centro de Costo -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Tipo de Comprobante (Serie)</label>
            <select id="teso-modal-tx-type" class="form-input py-1.5 text-xs bg-gray-50" onchange="window._updateTesoDocNumberPlaceholder()">
              ${y}
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Fecha</label>
            <input id="teso-modal-date" type="date" class="form-input py-1.5 text-xs bg-gray-50" value="${window.todayStr()}">
          </div>
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Sucursal</label>
            <select id="teso-modal-branch" class="form-input py-1.5 text-xs bg-gray-50">
              <option value="">— Seleccione —</option>
              ${w}
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Centro Costo</label>
            <select id="teso-modal-cost-center" class="form-input py-1.5 text-xs bg-gray-50">
              <option value="">— Seleccione —</option>
              ${v}
            </select>
          </div>
        </div>

        <!-- Fila 2: Contribuyente, Forma de Pago, Método/Banco, Clasificador -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div class="form-group mb-0">
            <div class="flex items-center justify-between mb-1">
              <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider" id="teso-lbl-tercero">Contribuyente</label>
              ${Se()?`
                <div class="inline-flex rounded border border-gray-300 bg-gray-100 p-0.5 text-[10px]">
                  <button type="button" id="teso-btn-origen-comercial" class="px-2 py-0.5 rounded font-bold transition-all ${Xe==="comercial"?"bg-blue-600 text-white shadow-xs":"text-gray-600 hover:text-gray-900"}" onclick="window._changeTesoOrigen('comercial')">
                    Tercero
                  </button>
                  <button type="button" id="teso-btn-origen-ph" class="px-2 py-0.5 rounded font-bold transition-all ${Xe==="ph"?"bg-blue-600 text-white shadow-xs":"text-gray-600 hover:text-gray-900"}" onclick="window._changeTesoOrigen('ph')">
                    Unidad PH
                  </button>
                </div>
              `:""}
            </div>
            <div id="modal-rc-wrap" class="relative">
              <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-400"><i class="fas fa-search text-xs"></i></div>
              <input id="modal-rc-search" class="form-input pl-7 py-1.5 text-xs bg-gray-50 focus:bg-white transition-colors" autocomplete="off" placeholder="Buscar NIT/CC...">
              <input id="modal-rc-hidden" type="hidden" value="">
              <div id="modal-rc-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:160px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:8px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:50"></div>
            </div>
          </div>
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Forma de Pago</label>
            <select id="teso-modal-pago-modo" class="form-input py-1.5 text-xs font-semibold bg-blue-50/50 text-blue-900 border-blue-200" onchange="window._toggleTesoPagoMixtoMode()">
              <option value="unico">Medio Único</option>
              <option value="mixto">⚡ Pago Mixto (Múltiples Medios)</option>
            </select>
          </div>
          <div class="form-group mb-0" id="teso-single-cuenta-group">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Método / Banco</label>
            <select id="teso-modal-cuenta" class="form-input py-1.5 text-xs bg-gray-50">
              <option value="">— Seleccione —</option>
              ${o.map(m=>`<option value="${m.id}" data-account="${m.account_id}">${x(m.name)} (${x(m.bank)})</option>`).join("")}
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Clasificador (Aplicación)</label>
            <select id="teso-modal-modo" class="form-input py-1.5 text-xs bg-gray-50" onchange="window._toggleModalManualMode()">
              <option value="auto">Automática</option>
              <option value="manual">Manual (Grilla)</option>
            </select>
          </div>
        </div>

        <!-- Fila 3: Referencia y Descripción -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div class="form-group mb-0 col-span-1">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Referencia General</label>
            <input id="teso-modal-referencia" type="text" class="form-input py-1.5 text-xs bg-gray-50" placeholder="No. recibo, transferencia, etc.">
          </div>
          <div class="form-group mb-0 col-span-3">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Descripción</label>
            <textarea id="teso-modal-obs" class="form-input py-1 text-xs bg-gray-50 w-full" rows="1" placeholder="Detalle o descripción de la transacción..."></textarea>
          </div>
        </div>
      </div>

      <!-- SECCIÓN: DETALLE (VALORES Y RETENCIONES) -->
      <div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-4">
        <!-- Cabecera con checks inline -->
        <div class="flex items-center justify-between border-b border-gray-100 pb-2">
          <h3 class="text-sm font-bold text-gray-700">Detalle de Valores</h3>
          <div class="flex items-center gap-2">
            <label class="flex items-center gap-2 cursor-pointer select-none bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-1 text-xs font-semibold text-emerald-800" title="Activa o desactiva la búsqueda y cruce automático de anticipos acumulados">
              <input id="teso-modal-cruzar-anticipos" type="checkbox" class="rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500" onchange="window._toggleTesoCruzarAnticipos()">
              Cruzar Anticipos
            </label>
            <label class="flex items-center gap-2 cursor-pointer select-none bg-amber-50 border border-amber-100 rounded-lg px-3 py-1 text-xs font-semibold text-amber-800" title="Activa o desactiva el ajuste por sobrante o faltante">
              <input id="teso-modal-has-ajuste-peso" type="checkbox" class="rounded border-amber-300 text-amber-600 focus:ring-amber-500" onchange="window._toggleTesoAjustePeso()">
              Ajuste al Peso
            </label>
            <label class="flex items-center gap-2 cursor-pointer select-none bg-blue-50 border border-blue-100 rounded-lg px-3 py-1 text-xs font-semibold text-blue-800">
              <input id="teso-modal-has-retenciones" type="checkbox" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" onchange="window._toggleTesoRetenciones()">
              Retenciones y Descuentos
            </label>
          </div>
        </div>

        <!-- Fila de Ajuste al Peso (Oculta por defecto) -->
        <div id="teso-ajuste-peso-container" class="bg-amber-50/60 p-3 rounded-xl border border-amber-200 hidden space-y-2">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <i class="fas fa-scale-balanced text-amber-600"></i>
              <span class="text-xs font-bold text-amber-900 uppercase">Opciones de Ajuste al Peso</span>
            </div>
            <button type="button" class="btn btn-xs bg-amber-600 text-white hover:bg-amber-700 font-semibold" onclick="window._autoAjustarPeso()">
              <i class="fas fa-calculator mr-1"></i>Auto-Ajustar Peso (Diferencia Cartera)
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <div>
              <label class="block text-[10px] font-bold text-amber-800 uppercase mb-1">Concepto de Ajuste</label>
              <select id="teso-modal-ajuste-tipo" class="form-input py-1.5 text-xs bg-white font-semibold text-amber-900 border-amber-300" onchange="window._updateAjustePesoAccountOptions(); window._recalculateTesoNeto();">
                <option value="faltante">Faltante (Gasto por ajuste al peso)</option>
                <option value="sobrante">Sobrante (Ingreso por aprovechamiento)</option>
              </select>
            </div>
            <div>
              <label class="block text-[10px] font-bold text-amber-800 uppercase mb-1">Valor del Ajuste ($)</label>
              <input id="teso-modal-ajuste-monto" type="text" class="form-input py-1.5 text-xs text-amber-900 font-bold bg-white border-amber-300" placeholder="0" oninput="window._handleAjustePesoInput(this)">
            </div>
            <div>
              <div class="flex items-center justify-between mb-1">
                <label class="block text-[10px] font-bold text-amber-800 uppercase">Cuenta PUC (Parametrizada)</label>
                <button type="button" class="text-[10px] text-amber-700 hover:text-amber-900 hover:underline font-semibold flex items-center gap-1" onclick="window.openTesoreriaConfigModal()" title="Parametrizar cuentas contables de tesorería">
                  <i class="fas fa-cog"></i>Configurar
                </button>
              </div>
              <div class="h-[34px] px-2.5 bg-amber-100/70 border border-amber-300 rounded-lg flex items-center justify-between text-xs text-amber-950 font-bold overflow-hidden shadow-2xs" title="Cuenta contable parametrizada en el sistema para este concepto">
                <div class="flex items-center gap-1.5 truncate">
                  <i class="fas fa-check-circle text-amber-600 text-xs flex-shrink-0"></i>
                  <span id="teso-modal-ajuste-cuenta-display" class="truncate font-mono text-[11px]">Cargando cuenta...</span>
                </div>
                <input type="hidden" id="teso-modal-ajuste-cuenta" value="">
              </div>
            </div>
          </div>
        </div>
        
        <!-- Fila de Valores Recaudo -->
        <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Valor Recibido en Banco / Caja</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500 font-bold">$</div>
              <input id="teso-modal-monto" type="text"
                class="form-input pl-7 py-1.5 text-xs font-bold text-green-700 bg-green-50/20 border-green-200 focus:border-green-500"
                placeholder="0" oninput="window._handleMontoInput(this)">
            </div>
            <div id="teso-monto-indicator" class="mt-1 min-h-[16px]"></div>
          </div>

          <!-- Campos de Retenciones -->
          <div class="form-group mb-0 teso-ret-field opacity-40 pointer-events-none">
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">ReteFuente <span id="teso-rate-rf" class="text-blue-500 font-bold"></span></label>
            <input id="teso-modal-ret-fuente" type="text" class="form-input py-1.5 text-xs text-red-600 font-bold bg-gray-50 border-gray-200" placeholder="0" disabled oninput="window._handleRetInput(this)">
          </div>

          <div class="form-group mb-0 teso-ret-field opacity-40 pointer-events-none">
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">ReteICA <span id="teso-rate-ica" class="text-blue-500 font-bold"></span></label>
            <input id="teso-modal-ret-ica" type="text" class="form-input py-1.5 text-xs text-red-600 font-bold bg-gray-50 border-gray-200" placeholder="0" disabled oninput="window._handleRetInput(this)">
          </div>

          <div class="form-group mb-0 teso-ret-field opacity-40 pointer-events-none">
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Valor Descuento</label>
            <input id="teso-modal-descuento" type="text" class="form-input py-1.5 text-xs text-indigo-600 font-bold bg-gray-50 border-gray-200" placeholder="0" disabled oninput="window._handleRetInput(this)">
          </div>

          <div class="form-group mb-0 col-span-2 md:col-span-1">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Total Valor Neto</label>
            <div class="h-[34px] flex items-center justify-end px-3 bg-blue-50/50 border border-blue-200 rounded-lg text-lg font-black text-blue-700" id="teso-modal-neto-valor">
              $0
            </div>
          </div>
        </div>

        <!-- CONTENEDOR DE MEDIOS DE PAGO MIXTOS -->
        <div id="teso-mixed-cuentas-container" class="bg-blue-50/40 p-3.5 rounded-xl border border-blue-200/80 space-y-3 hidden">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i class="fas fa-layer-group text-blue-600"></i>
              <h4 class="text-xs font-bold text-gray-800 uppercase tracking-wider">Desglose de Medios de Pago (Pago Mixto)</h4>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" class="btn btn-xs bg-white border border-blue-300 text-blue-700 hover:bg-blue-50 font-semibold" onclick="window._addTesoMixedRow()">
                <i class="fas fa-plus mr-1"></i>Agregar Medio
              </button>
              <button type="button" class="btn btn-xs bg-blue-600 text-white hover:bg-blue-700 font-semibold" onclick="window._autoFillTesoMixedRow()">
                <i class="fas fa-magic mr-1"></i>Completar Saldo Restante
              </button>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-xs">
              <thead>
                <tr class="text-left text-[10px] font-bold text-gray-500 uppercase border-b border-blue-200/60 pb-1">
                  <th class="pb-1 pr-2">Cuenta / Banco</th>
                  <th class="pb-1 pr-2 w-32">Tipo Método</th>
                  <th class="pb-1 pr-2 w-40">Referencia / Comprobante</th>
                  <th class="pb-1 pr-2 w-36 text-right">Valor ($)</th>
                  <th class="pb-1 w-8 text-center"></th>
                </tr>
              </thead>
              <tbody id="teso-mixed-rows-tbody">
              </tbody>
            </table>
          </div>

          <div id="teso-mixed-balance-bar" class="flex items-center justify-between p-2 rounded-lg text-xs font-bold bg-white border border-gray-200 shadow-xs">
          </div>
        </div>

        <!-- CONTENEDOR DE CARTERA (GRILLA DE FACTURAS Y CONCEPTOS) -->
        <div id="teso-modal-items-container" class="rounded-xl border border-gray-200 min-h-[140px] flex flex-col items-center justify-center text-gray-400 transition-all w-full">
          <div class="text-center p-6">
            <div class="bg-gray-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <i class="fas fa-search-dollar text-xl text-gray-400"></i>
            </div>
            <p class="text-xs font-medium text-gray-500">Busca un tercero para visualizar su cartera</p>
          </div>
        </div>
      </div>
    </div>
  `;ct("Nuevo Recibo de Caja",i,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-teso-tx" onclick="window._saveTransaccionTeso(true)">
      <i class="fas fa-paper-plane mr-2"></i>Registrar RC
    </button>
  `,!0),setTimeout(async()=>{bt("modal-rc-wrap","modal-rc-search","modal-rc-hidden","modal-rc-results",m=>m.type==="CLIENTE",m=>{ae=m,Qe(m),Ke(m.id,!0).then(()=>{const E=Y.reduce((D,A)=>D+A.saldo,0),F=document.getElementById("teso-modal-monto");F&&(F.value=E>0?Math.round(E).toLocaleString("es-CO"):""),window._applyDefaultRetenciones?window._applyDefaultRetenciones():fe()})});try{const m=await e.listAll("settings",{filter:'key="treasury_rules"'});let E={modoOperacion:"comercial"};if(m.length&&m[0].value)try{E={...E,...JSON.parse(m[0].value)}}catch{}window._changeTesoOrigen(E.modoOperacion==="ph"&&Se()?"ph":"comercial")}catch{window._changeTesoOrigen("comercial")}gt()},50)}async function kt(){var h,$,T;Y=[],ae=null;const e=U();Je.length||(Je=await e.listAll("third_parties",{filter:"active=true",sort:"name"}));const[o,a,t,n,s,r]=await Promise.all([e.listAll("bank_accounts",{expand:"account_id",filter:"active=true",sort:"name"}),e.listAll("branches",{filter:"active=true",sort:"name"}),e.listAll("cost_centers",{filter:"active=true",sort:"code"}),e.listAll("transaction_types",{filter:'code="CE" || code ~ "CE%"',sort:"name"}),e.listAll("settings",{filter:'key="treasury_rules"'}),e.listAll("accounts",{filter:"level>=3",sort:"code"})]);Re=o,Ie=!1,de=[],Ce=r||[];let l=!1;if(s.length>0&&s[0].value)try{const m=JSON.parse(s[0].value);l=!!m.allowManualDocNumber,$e={sobrante:m.ajuste_peso_sobrante_account_id||"",faltante:m.ajuste_peso_faltante_account_id||""}}catch{}dt(),Ue=n;const c=((h=e==null?void 0:e.authStore)==null?void 0:h.model)||(e==null?void 0:e.currentUser)||(($=window.API)==null?void 0:$.currentUser),p=(c==null?void 0:c.default_branch_id)||(c==null?void 0:c.branch_id)||"",u=window.CURRENT_BRANCH_ID||localStorage.getItem("active_branch_id")||"TODAS",f=p&&a.some(m=>m.id===p)?p:u!=="TODAS"&&u&&a.some(m=>m.id===u)?u:((T=a[0])==null?void 0:T.id)||"",w=a.map(m=>`<option value="${m.id}" ${m.id===f?"selected":""}>${x(m.code?m.code+" - "+m.name:m.name)}</option>`).join(""),v=t.map(m=>`<option value="${m.id}">${x(m.code)} — ${x(m.name)}</option>`).join(""),y=n.map(m=>`<option value="${m.id}">${x(m.prefix||m.code)} — ${x(m.name)}</option>`).join(""),i=`
    <div class="flex flex-col h-full gap-4 text-gray-800" style="font-family:'Segoe UI',sans-serif;">
      <!-- SECCIÓN: INFORMACIÓN GENERAL -->
      <div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-4">
        
        <!-- Cabecera de Sección con No. de Egreso integrado -->
        <div class="flex items-center justify-between border-b border-gray-100 pb-2">
          <h3 class="text-sm font-bold text-gray-700">Información General</h3>
          <div class="flex items-center gap-2 bg-red-50 border border-red-100 rounded-lg px-3 py-1.5 shadow-sm">
            <span class="text-[10px] font-bold text-red-800 uppercase tracking-wider">No. de Egreso:</span>
            <input id="teso-modal-doc-number" type="text"
              class="w-64 text-center font-mono text-xs font-bold rounded px-2 py-0.5 focus:ring-1 focus:ring-red-400 focus:outline-none ${l?"text-red-700 bg-white border border-red-200":"text-gray-500 bg-gray-100 border border-gray-300 cursor-not-allowed"}"
              value=""
              ${l?"":"disabled"}
              onblur="if(!this.value.trim()) window._updateTesoDocNumberPlaceholder()">
          </div>
        </div>
        
        <!-- Fila 1: Tipo de Comprobante, Fecha, Sucursal, Centro de Costo -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Tipo de Comprobante (Serie)</label>
            <select id="teso-modal-tx-type" class="form-input py-1.5 text-xs bg-gray-50" onchange="window._updateTesoDocNumberPlaceholder()">
              ${y}
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Fecha</label>
            <input id="teso-modal-date" type="date" class="form-input py-1.5 text-xs bg-gray-50" value="${window.todayStr()}">
          </div>
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Sucursal</label>
            <select id="teso-modal-branch" class="form-input py-1.5 text-xs bg-gray-50">
              <option value="">— Seleccione —</option>
              ${w}
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Centro Costo</label>
            <select id="teso-modal-cost-center" class="form-input py-1.5 text-xs bg-gray-50">
              <option value="">— Seleccione —</option>
              ${v}
            </select>
          </div>
        </div>

        <!-- Fila 2: Proveedor, Forma de Pago, Cuenta de Origen, Clasificador -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Proveedor</label>
            <div id="modal-eg-wrap" class="relative">
              <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-400"><i class="fas fa-search text-xs"></i></div>
              <input id="modal-eg-search" class="form-input pl-7 py-1.5 text-xs bg-gray-50 focus:bg-white transition-colors" autocomplete="off" placeholder="Buscar NIT/CC...">
              <input id="modal-eg-hidden" type="hidden" value="">
              <div id="modal-eg-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:160px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:8px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:50"></div>
            </div>
          </div>
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Forma de Pago</label>
            <select id="teso-modal-pago-modo" class="form-input py-1.5 text-xs font-semibold bg-red-50/50 text-red-900 border-red-200" onchange="window._toggleTesoPagoMixtoMode()">
              <option value="unico">Medio Único</option>
              <option value="mixto">⚡ Pago Mixto (Múltiples Medios)</option>
            </select>
          </div>
          <div class="form-group mb-0" id="teso-single-cuenta-group">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Cuenta de Origen</label>
            <select id="teso-modal-cuenta" class="form-input py-1.5 text-xs bg-gray-50">
              <option value="">— Seleccione —</option>
              ${o.map(m=>`<option value="${m.id}" data-account="${m.account_id}">${x(m.name)} (${x(m.bank)})</option>`).join("")}
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Clasificador (Aplicación)</label>
            <select id="teso-modal-modo" class="form-input py-1.5 text-xs bg-gray-50" onchange="window._toggleModalManualMode()">
              <option value="auto">Automática</option>
              <option value="manual">Manual (Grilla)</option>
            </select>
          </div>
        </div>

        <!-- Fila 3: Referencia y Descripción -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div class="form-group mb-0 col-span-1">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Referencia General</label>
            <input id="teso-modal-referencia" type="text" class="form-input py-1.5 text-xs bg-gray-50" placeholder="No. cheque, transferencia, etc.">
          </div>
          <div class="form-group mb-0 col-span-3">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Descripción</label>
            <textarea id="teso-modal-obs" class="form-input py-1 text-xs bg-gray-50 w-full" rows="1" placeholder="Detalle o descripción de la transacción..."></textarea>
          </div>
        </div>
      </div>

      <!-- SECCIÓN: DETALLE (VALORES Y RETENCIONES) -->
      <div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-4">
        <!-- Cabecera con checks inline -->
        <div class="flex items-center justify-between border-b border-gray-100 pb-2">
          <h3 class="text-sm font-bold text-gray-700">Detalle de Valores</h3>
          <div class="flex items-center gap-2">
            <label class="flex items-center gap-2 cursor-pointer select-none bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-1 text-xs font-semibold text-emerald-800" title="Activa o desactiva la búsqueda y cruce automático de anticipos acumulados">
              <input id="teso-modal-cruzar-anticipos" type="checkbox" class="rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500" onchange="window._toggleTesoCruzarAnticipos()">
              Cruzar Anticipos
            </label>
            <label class="flex items-center gap-2 cursor-pointer select-none bg-amber-50 border border-amber-100 rounded-lg px-3 py-1 text-xs font-semibold text-amber-800" title="Activa o desactiva el ajuste por sobrante o faltante">
              <input id="teso-modal-has-ajuste-peso" type="checkbox" class="rounded border-amber-300 text-amber-600 focus:ring-amber-500" onchange="window._toggleTesoAjustePeso()">
              Ajuste al Peso
            </label>
            <label class="flex items-center gap-2 cursor-pointer select-none bg-red-50 border border-red-100 rounded-lg px-3 py-1 text-xs font-semibold text-red-800">
              <input id="teso-modal-has-retenciones" type="checkbox" class="rounded border-gray-300 text-red-600 focus:ring-red-500" onchange="window._toggleTesoRetenciones()">
              Retenciones y Descuentos
            </label>
          </div>
        </div>
        
        <!-- Fila de Ajuste al Peso (Oculta por defecto) -->
        <div id="teso-ajuste-peso-container" class="bg-amber-50/60 p-3 rounded-xl border border-amber-200 hidden space-y-2">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <i class="fas fa-scale-balanced text-amber-600"></i>
              <span class="text-xs font-bold text-amber-900 uppercase">Opciones de Ajuste al Peso</span>
            </div>
            <button type="button" class="btn btn-xs bg-amber-600 text-white hover:bg-amber-700 font-semibold" onclick="window._autoAjustarPeso()">
              <i class="fas fa-calculator mr-1"></i>Auto-Ajustar Peso (Diferencia Obligaciones)
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <div>
              <label class="block text-[10px] font-bold text-amber-800 uppercase mb-1">Concepto de Ajuste</label>
              <select id="teso-modal-ajuste-tipo" class="form-input py-1.5 text-xs bg-white font-semibold text-amber-900 border-amber-300" onchange="window._updateAjustePesoAccountOptions(); window._recalculateTesoNeto();">
                <option value="sobrante">Sobrante (Ingreso por aprovechamiento)</option>
                <option value="faltante">Faltante (Gasto por ajuste al peso)</option>
              </select>
            </div>
            <div>
              <label class="block text-[10px] font-bold text-amber-800 uppercase mb-1">Valor del Ajuste ($)</label>
              <input id="teso-modal-ajuste-monto" type="text" class="form-input py-1.5 text-xs text-amber-900 font-bold bg-white border-amber-300" placeholder="0" oninput="window._handleAjustePesoInput(this)">
            </div>
            <div>
              <div class="flex items-center justify-between mb-1">
                <label class="block text-[10px] font-bold text-amber-800 uppercase">Cuenta PUC (Parametrizada)</label>
                <button type="button" class="text-[10px] text-amber-700 hover:text-amber-900 hover:underline font-semibold flex items-center gap-1" onclick="window.openTesoreriaConfigModal()" title="Parametrizar cuentas contables de tesorería">
                  <i class="fas fa-cog"></i>Configurar
                </button>
              </div>
              <div class="h-[34px] px-2.5 bg-amber-100/70 border border-amber-300 rounded-lg flex items-center justify-between text-xs text-amber-950 font-bold overflow-hidden shadow-2xs" title="Cuenta contable parametrizada en el sistema para este concepto">
                <div class="flex items-center gap-1.5 truncate">
                  <i class="fas fa-check-circle text-amber-600 text-xs flex-shrink-0"></i>
                  <span id="teso-modal-ajuste-cuenta-display" class="truncate font-mono text-[11px]">Cargando cuenta...</span>
                </div>
                <input type="hidden" id="teso-modal-ajuste-cuenta" value="">
              </div>
            </div>
          </div>
        </div>
        
        <!-- Fila de Valores Egreso -->
        <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
          <div class="form-group mb-0">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Valor Girado / Pagado</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-500 font-bold">$</div>
              <input id="teso-modal-monto" type="text"
                class="form-input pl-7 py-1.5 text-xs font-bold text-red-700 bg-red-50/20 border-red-200 focus:border-red-500"
                placeholder="0" oninput="window._handleMontoInput(this)">
            </div>
          </div>

          <!-- Campos de Retenciones -->
          <div class="form-group mb-0 teso-ret-field opacity-40 pointer-events-none">
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">ReteFuente <span id="teso-rate-rf" class="text-blue-500 font-bold"></span></label>
            <input id="teso-modal-ret-fuente" type="text" class="form-input py-1.5 text-xs text-red-600 font-bold bg-gray-50 border-gray-200" placeholder="0" disabled oninput="window._handleRetInput(this)">
          </div>

          <div class="form-group mb-0 teso-ret-field opacity-40 pointer-events-none">
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">ReteICA <span id="teso-rate-ica" class="text-blue-500 font-bold"></span></label>
            <input id="teso-modal-ret-ica" type="text" class="form-input py-1.5 text-xs text-red-600 font-bold bg-gray-50 border-gray-200" placeholder="0" disabled oninput="window._handleRetInput(this)">
          </div>

          <div class="form-group mb-0 teso-ret-field opacity-40 pointer-events-none">
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Valor Descuento</label>
            <input id="teso-modal-descuento" type="text" class="form-input py-1.5 text-xs text-indigo-600 font-bold bg-gray-50 border-gray-200" placeholder="0" disabled oninput="window._handleRetInput(this)">
          </div>

          <div class="form-group mb-0 col-span-2 md:col-span-1">
            <label class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Total Valor Neto</label>
            <div class="h-[34px] flex items-center justify-end px-3 bg-blue-50/50 border border-blue-200 rounded-lg text-lg font-black text-blue-700" id="teso-modal-neto-valor">
              $0
            </div>
          </div>
        </div>

        <!-- CONTENEDOR DE MEDIOS DE PAGO MIXTOS -->
        <div id="teso-mixed-cuentas-container" class="bg-blue-50/40 p-3.5 rounded-xl border border-blue-200/80 space-y-3 hidden">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i class="fas fa-layer-group text-blue-600"></i>
              <h4 class="text-xs font-bold text-gray-800 uppercase tracking-wider">Desglose de Medios de Pago (Pago Mixto)</h4>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" class="btn btn-xs bg-white border border-blue-300 text-blue-700 hover:bg-blue-50 font-semibold" onclick="window._addTesoMixedRow()">
                <i class="fas fa-plus mr-1"></i>Agregar Medio
              </button>
              <button type="button" class="btn btn-xs bg-blue-600 text-white hover:bg-blue-700 font-semibold" onclick="window._autoFillTesoMixedRow()">
                <i class="fas fa-magic mr-1"></i>Completar Saldo Restante
              </button>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-xs">
              <thead>
                <tr class="text-left text-[10px] font-bold text-gray-500 uppercase border-b border-blue-200/60 pb-1">
                  <th class="pb-1 pr-2">Cuenta / Banco</th>
                  <th class="pb-1 pr-2 w-32">Tipo Método</th>
                  <th class="pb-1 pr-2 w-40">Referencia / Comprobante</th>
                  <th class="pb-1 pr-2 w-36 text-right">Valor ($)</th>
                  <th class="pb-1 w-8 text-center"></th>
                </tr>
              </thead>
              <tbody id="teso-mixed-rows-tbody">
              </tbody>
            </table>
          </div>

          <div id="teso-mixed-balance-bar" class="flex items-center justify-between p-2 rounded-lg text-xs font-bold bg-white border border-gray-200 shadow-xs">
          </div>
        </div>

        <!-- CONTENEDOR DE CARTERA (GRILLA DE OBLIGACIONES) -->
        <div id="teso-modal-items-container" class="rounded-xl border border-gray-200 min-h-[140px] flex flex-col items-center justify-center text-gray-400 transition-all w-full">
          <div class="text-center p-6">
            <div class="bg-gray-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <i class="fas fa-file-invoice-dollar text-xl text-gray-400"></i>
            </div>
            <p class="text-xs font-medium text-gray-500">Busca un proveedor para visualizar sus obligaciones</p>
          </div>
        </div>
      </div>
    </div>
  `;ct("Nuevo Comprobante de Egreso",i,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-danger" id="btn-save-teso-tx" onclick="window._saveTransaccionTeso(false)">
      <i class="fas fa-paper-plane mr-2"></i>Registrar Pago
    </button>
  `,!0),setTimeout(()=>{bt("modal-eg-wrap","modal-eg-search","modal-eg-hidden","modal-eg-results",m=>m.type==="PROVEEDOR",m=>{ae=m,Qe(m),Ke(m.id,!1).then(()=>{var _;const E=qe,F=ot,D=tt||Y.reduce((b,R)=>b+R.saldo,0),g=(((_=document.getElementById("teso-modal-cruzar-anticipos"))==null?void 0:_.checked)??!1)&&E>.01&&F>.01?F:D,C=document.getElementById("teso-modal-monto");if(C){const b=window.getDecimalPlaces?window.getDecimalPlaces():2;C.value=g>0?g.toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:b}):""}window._applyDefaultRetenciones?window._applyDefaultRetenciones():fe(),_e()})}),gt()},50)}async function At(){try{const e=U(),o=await e.listAll("settings",{filter:'key="treasury_rules"'}),a=await e.listAll("accounts",{filter:"level>=3",sort:"code"});let t={primeroVencido:!0,primeroMora:!0,interesPrioridad:!0,cuentasInteres:[],ajuste_peso_sobrante_account_id:"",ajuste_peso_faltante_account_id:"",anticipo_cliente_account_id:"",anticipo_proveedor_account_id:""},n="";if(o.length>0&&(n=o[0].id,o[0].value))try{t={...t,...JSON.parse(o[0].value)}}catch{}const s=Se(),r=a.map(y=>`<option value="${y.code}">${y.code} - ${y.name}</option>`).join(""),l=a.map(y=>`<option value="${y.id}">${y.code} - ${y.name}</option>`).join(""),c=`
      <div class="border-b mb-4 flex gap-4" style="border-color:#E5E7EB">
        <button type="button" id="tab-teso-rules" class="py-2 px-1 font-bold text-sm text-blue-600 border-b-2 border-blue-600 focus:outline-none flex items-center gap-2" onclick="window.switchTesoConfigTab('rules')">
          <i class="fas fa-sliders"></i>Reglas de Recaudo
        </button>
        <button type="button" id="tab-teso-concepts" class="py-2 px-1 font-semibold text-sm text-gray-500 hover:text-gray-700 focus:outline-none flex items-center gap-2" onclick="window.switchTesoConfigTab('concepts')">
          <i class="fas fa-list-check"></i>Conceptos de Caja (POS)
        </button>
      </div>

      <div id="teso-pane-rules" class="space-y-6">
        <div class="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-4">
          <h4 class="font-bold text-gray-800 mb-3"><i class="fas fa-building mr-2 text-blue-600"></i>Modo de Operación de Recaudos</h4>
          <p class="text-xs text-gray-500 mb-4">Define el comportamiento predeterminado para buscar la cartera al hacer un Recibo de Caja.</p>
          <div class="space-y-3">
            <label class="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-100 cursor-pointer hover:bg-blue-50 transition-colors">
              <input type="radio" name="teso-cfg-modo-operacion" value="comercial" class="mt-1 w-4 h-4 text-blue-600" ${!s||t.modoOperacion!=="ph"?"checked":""}>
              <div>
                <span class="block font-semibold text-sm text-gray-800">Comercial (Búsqueda por Tercero)</span>
                <span class="block text-xs text-gray-500 mt-1">Busca clientes de forma global por nombre o documento.</span>
              </div>
            </label>
            <label class="flex items-start gap-3 p-3 rounded-lg border transition-colors ${s?"bg-white border-gray-100 cursor-pointer hover:bg-blue-50":"bg-gray-100/70 border-gray-200 cursor-not-allowed opacity-60"}">
              <input type="radio" name="teso-cfg-modo-operacion" value="ph" class="mt-1 w-4 h-4 text-blue-600" ${s&&t.modoOperacion==="ph"?"checked":""} ${s?"":"disabled"}>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block font-semibold text-sm ${s?"text-gray-800":"text-gray-500"}">Propiedad Horizontal (Búsqueda por Unidad)</span>
                  ${s?"":'<span class="inline-flex items-center gap-1 text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300"><i class="fas fa-lock text-[9px]"></i>Requiere Licencia Copropiedades</span>'}
                </div>
                <span class="block text-xs text-gray-500 mt-1">Busca inmuebles (Ej: APTO A101) para filtrar y pagar solo la cartera de esa unidad.</span>
              </div>
            </label>
          </div>
        </div>

        <div class="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-4">
          <h4 class="font-bold text-gray-800 mb-3"><i class="fas fa-piggy-bank mr-2 text-emerald-600"></i>Cuentas PUC de Anticipos y Saldos a Favor</h4>
          <p class="text-xs text-gray-500 mb-4">Parametriza las cuentas contables del PUC utilizadas para causar, detectar y cruzar anticipos en Recibos de Caja y Comprobantes de Egreso.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1">Anticipos de Clientes (Recibos de Caja - RC)</label>
              <select id="teso-cfg-anticipo-cliente-account" class="form-input text-xs bg-white w-full border border-gray-300 rounded-lg">
                <option value="">— Predeterminada (2805 / 28) —</option>
                ${l}
              </select>
              <span class="block text-[10px] text-gray-400 mt-1">Cuenta de Pasivo para registrar y cruzar saldos a favor de clientes.</span>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1">Anticipos a Proveedores (Comprobantes de Egreso - CE)</label>
              <select id="teso-cfg-anticipo-proveedor-account" class="form-input text-xs bg-white w-full border border-gray-300 rounded-lg">
                <option value="">— Predeterminada (1330 / 133005) —</option>
                ${l}
              </select>
              <span class="block text-[10px] text-gray-400 mt-1">Cuenta de Activo para registrar y cruzar anticipos girados a proveedores.</span>
            </div>
          </div>
        </div>

        <div class="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-4">
          <h4 class="font-bold text-gray-800 mb-3"><i class="fas fa-scale-balanced mr-2 text-amber-600"></i>Cuentas de Ajuste al Peso</h4>
          <p class="text-xs text-gray-500 mb-4">Configura las cuentas contables del PUC asignadas por defecto para registrar diferencias por sobrante o faltante en recaudos y egresos.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1">Ajuste por Sobrante (Ingreso / Aprovechamiento)</label>
              <select id="teso-cfg-sobrante-account" class="form-input text-xs bg-white w-full border border-gray-300 rounded-lg">
                <option value="">— Seleccionar Cuenta PUC —</option>
                ${l}
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-700 mb-1">Ajuste por Faltante (Gasto / Pérdida)</label>
              <select id="teso-cfg-faltante-account" class="form-input text-xs bg-white w-full border border-gray-300 rounded-lg">
                <option value="">— Seleccionar Cuenta PUC —</option>
                ${l}
              </select>
            </div>
          </div>
        </div>

        <div class="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-4">
          <h4 class="font-bold text-gray-800 mb-3"><i class="fas fa-file-invoice mr-2 text-blue-600"></i>Numeración de Documentos</h4>
          <p class="text-xs text-gray-500 mb-4">Define si los usuarios pueden modificar manualmente el número sugerido de los comprobantes.</p>
          <div class="space-y-3">
            <label class="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-100 cursor-pointer hover:bg-blue-50 transition-colors">
              <input type="checkbox" id="teso-cfg-manual-doc" class="mt-1 w-4 h-4 text-blue-600" ${t.allowManualDocNumber?"checked":""}>
              <div>
                <span class="block font-semibold text-sm text-gray-800">Permitir edición manual de números de documento</span>
                <span class="block text-xs text-gray-500 mt-1">Si está desactivado, el campo de número estará bloqueado y se generará strictly según la secuencia correlativa configurada.</span>
              </div>
            </label>
          </div>
        </div>

        <div class="bg-gray-50 border border-gray-200 rounded-xl p-5">
          <h4 class="font-bold text-gray-800 mb-3"><i class="fas fa-sort-amount-down mr-2 text-blue-600"></i>Prioridad de Aplicación Automática</h4>
          <p class="text-xs text-gray-500 mb-4">Cuando se registre un pago o recaudo en modo "Automático", el sistema ordenará las partidas abiertas del tercero siguiendo estas reglas:</p>
          
          <div class="space-y-3">
            <label class="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-100 cursor-pointer hover:bg-blue-50 transition-colors">
              <input type="checkbox" id="teso-cfg-fifo" class="mt-1 w-4 h-4 text-blue-600" ${t.primeroVencido?"checked":""}>
              <div>
                <span class="block font-semibold text-sm text-gray-800">Método FIFO (Facturas más antiguas primero)</span>
                <span class="block text-xs text-gray-500 mt-1">Aplica los abonos comenzando por los saldos cuya fecha de causación sea más antigua.</span>
              </div>
            </label>
            
            <label class="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-100 cursor-pointer hover:bg-blue-50 transition-colors">
              <input type="checkbox" id="teso-cfg-mora" class="mt-1 w-4 h-4 text-blue-600" ${t.primeroMora?"checked":""}>
              <div>
                <span class="block font-semibold text-sm text-gray-800">Priorizar facturas vencidas (En mora)</span>
                <span class="block text-xs text-gray-500 mt-1">Si está activo, se pagarán primero las facturas que ya pasaron su fecha de vencimiento.</span>
              </div>
            </label>

            ${s?`
              <label class="flex items-start gap-3 p-3 bg-white rounded-lg border border-blue-200 bg-blue-50/50 cursor-pointer">
                <input type="checkbox" id="teso-cfg-interes" class="mt-1 w-4 h-4 text-blue-600" ${t.interesPrioridad?"checked":""}>
                <div class="w-full">
                  <span class="block font-semibold text-sm text-blue-900">Regla Especial: Interés a Capital (Copropiedades)</span>
                  <span class="block text-xs text-blue-700 mt-1 mb-2">Aplica el abono primero a las líneas de interés antes que a capital, identificándolas por código contable.</span>
                  
                  <div class="form-group mt-2 mb-0">
                    <label class="text-xs font-semibold text-gray-600">Códigos contables de cuentas de Intereses (separados por coma)</label>
                    <input id="teso-cfg-cuentas-interes" type="text" class="form-input text-sm" placeholder="Ej: 1345, 134510" value="${(t.cuentasInteres||[]).join(", ")}">
                  </div>
                </div>
              </label>
            `:`
              <div class="p-3 bg-gray-50 rounded-lg border border-gray-200 opacity-60 flex items-center justify-between text-xs text-gray-500">
                <span class="font-semibold"><i class="fas fa-lock mr-2 text-gray-400"></i>Regla Especial: Interés a Capital (Copropiedades)</span>
                <span class="text-[10px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded font-medium">Requiere Licencia Copropiedades</span>
              </div>
            `}
          </div>
        </div>
      </div>

      <div id="teso-pane-concepts" class="space-y-4" style="display:none">
        <!-- Editor de conceptos dinámicos de caja -->
      </div>
    `;ct("Configuración de Tesorería Automática",c,`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-save-cfg">
        <i class="fas fa-save mr-2"></i>Guardar Reglas
      </button>
    `,!1);const u=document.getElementById("teso-cfg-sobrante-account"),f=document.getElementById("teso-cfg-faltante-account"),w=document.getElementById("teso-cfg-anticipo-cliente-account"),v=document.getElementById("teso-cfg-anticipo-proveedor-account");u&&t.ajuste_peso_sobrante_account_id&&(u.value=t.ajuste_peso_sobrante_account_id),f&&t.ajuste_peso_faltante_account_id&&(f.value=t.ajuste_peso_faltante_account_id),w&&t.anticipo_cliente_account_id&&(w.value=t.anticipo_cliente_account_id),v&&t.anticipo_proveedor_account_id&&(v.value=t.anticipo_proveedor_account_id),document.getElementById("btn-save-cfg").onclick=async()=>{var _,b,R,q,ee,K,V;const y=document.getElementById("btn-save-cfg");y.disabled=!0,y.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Guardando...';const i=document.getElementById("teso-cfg-fifo").checked,d=document.getElementById("teso-cfg-mora").checked,h=s?((_=document.getElementById("teso-cfg-interes"))==null?void 0:_.checked)??!1:!1,T=(s&&((b=document.getElementById("teso-cfg-cuentas-interes"))==null?void 0:b.value)||"").split(",").map(P=>P.trim()).filter(P=>P.length>0);let m=((R=document.querySelector('input[name="teso-cfg-modo-operacion"]:checked'))==null?void 0:R.value)||"comercial";!s&&m==="ph"&&(m="comercial");const E=document.getElementById("teso-cfg-manual-doc").checked,F=((q=document.getElementById("teso-cfg-sobrante-account"))==null?void 0:q.value)||"",D=((ee=document.getElementById("teso-cfg-faltante-account"))==null?void 0:ee.value)||"",A=((K=document.getElementById("teso-cfg-anticipo-cliente-account"))==null?void 0:K.value)||"",g=((V=document.getElementById("teso-cfg-anticipo-proveedor-account"))==null?void 0:V.value)||"",C={key:"treasury_rules",value:JSON.stringify({modoOperacion:m,primeroVencido:i,primeroMora:d,interesPrioridad:h,cuentasInteres:T,allowManualDocNumber:E,ajuste_peso_sobrante_account_id:F,ajuste_peso_faltante_account_id:D,anticipo_cliente_account_id:A,anticipo_proveedor_account_id:g})};try{n?await e.update("settings",n,C):await e.create("settings",C),$e={sobrante:F,faltante:D},_updateAjustePesoAccountOptions(),k("Reglas guardadas correctamente","success"),vt()}catch(P){k(`Error: ${P.message}`,"error"),y.disabled=!1,y.innerHTML='<i class="fas fa-save mr-2"></i>Guardar Reglas'}}}catch(e){k(`Error al abrir configuración: ${e.message}`,"error")}}async function pt(e){const o=window.getPageContainer?window.getPageContainer(e,"recaudos"):e||document.getElementById("tab-pane-recaudos");if(!o)return;o.innerHTML=`
    <div class="page-header flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
      <div>
        <h2 class="text-3xl font-bold tracking-tight text-gray-900">Recaudos (Recibos de Caja)</h2>
        <p class="text-gray-500 text-sm mt-1">Gestión de ingresos, cartera de clientes y carga masiva de recaudos.</p>
      </div>
      <button class="btn bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 shadow-sm" onclick="openTesoreriaConfigModal()">
        <i class="fas fa-cog mr-2 text-gray-500"></i>Configuración
      </button>
    </div>

    <!-- Quick Info Cards Section -->
    <div id="recaudos-quick-info" class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div class="p-6 bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-2xl shadow-sm animate-pulse">
        <div class="h-4 bg-green-200/50 rounded w-2/3 mb-2"></div>
        <div class="h-8 bg-green-200/50 rounded w-1/2 mb-2"></div>
        <div class="h-3 bg-green-200/50 rounded w-3/4"></div>
      </div>
      <div class="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl shadow-sm animate-pulse">
        <div class="h-4 bg-blue-200/50 rounded w-2/3 mb-2"></div>
        <div class="h-8 bg-blue-200/50 rounded w-1/2 mb-2"></div>
        <div class="h-3 bg-blue-200/50 rounded w-3/4"></div>
      </div>
    </div>

    <div id="recaudos-listado-content"></div>
  `;const a=document.getElementById("recaudos-listado-content");et(a,"RC"),Rt().then(t=>{const n=document.getElementById("recaudos-quick-info");n&&(n.innerHTML=`
        <div class="p-6 bg-gradient-to-br from-green-50 to-emerald-100/70 border border-green-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold text-emerald-800 tracking-wider uppercase flex items-center gap-1.5">
                <i class="fas fa-hand-holding-dollar text-emerald-600"></i> Cartera Neta Exigible
              </span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-200/70 text-emerald-800">
                Cobro Neto
              </span>
            </div>
            <div class="text-3xl lg:text-4xl font-extrabold text-emerald-950 my-1 tracking-tight">
              ${I(t.portfolioNet||t.totalCxC)}
            </div>
          </div>
          <div class="pt-3 border-t border-emerald-200/60 mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="text-emerald-800 font-medium">
              Facturas Brutas: <b>${I(t.portfolioGross||t.totalCxC)}</b> <span class="text-emerald-600 font-normal">(${t.countCxC} docs)</span>
            </span>
            ${(t.portfolioCreditBalances||0)>0?`
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 font-semibold text-[11px]" title="Anticipos y saldos a favor de clientes para cruzar">
                <i class="fas fa-arrow-down text-[9px]"></i> Anticipos: -${I(t.portfolioCreditBalances)}
              </span>`:""}
          </div>
        </div>

        <div class="p-6 bg-gradient-to-br from-blue-50 to-indigo-100/70 border border-blue-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold text-blue-800 tracking-wider uppercase flex items-center gap-1.5">
                <i class="fas fa-cash-register text-blue-600"></i> Recaudado este Mes
              </span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-200/70 text-blue-800">
                Flujo Real
              </span>
            </div>
            <div class="text-3xl lg:text-4xl font-extrabold text-blue-950 my-1 tracking-tight">
              ${I(t.totalRecaudadoMes)}
            </div>
          </div>
          <div class="pt-3 border-t border-blue-200/60 mt-3 text-xs text-blue-700 flex items-center justify-between">
            <span>Ingresos efectivos liquidados en Caja y Bancos (Cuentas 11)</span>
          </div>
        </div>
      `)})}async function Rt(){var e,o,a;try{const t=U(),n=window.todayStr(),s=window.getColombiaFirstDayOfMonth(),r=window.getColombiaLastDayOfMonth(),l=localStorage.getItem("active_branch_id")||((e=t==null?void 0:t.currentUser)==null?void 0:e.default_branch_id)||"",c=l&&l!=="TODAS"&&l!=="ALL"?`&branch_id=${encodeURIComponent(l)}`:"";try{const i=await t.send(`/api/gravy/treasury-metrics?mode=recaudos&asOfDate=${n}&startDate=${s}&endDate=${r}${c}`,{});if(i&&typeof i.portfolioTotal=="number"&&(i.portfolioTotal>0||i.monthTotal>0||i.portfolioGross>0))return{totalCxC:Number(i.portfolioNet??i.portfolioTotal??0),portfolioNet:Number(i.portfolioNet??i.portfolioTotal??0),portfolioGross:Number(i.portfolioGross??0),portfolioCreditBalances:Number(i.portfolioCreditBalances??0),countCxC:Number(i.portfolioCount??0),totalRecaudadoMes:Number(i.monthTotal??0)}}catch{}const p=await t.send(`/api/gravy/report-portfolio-aging?mode=cxc&asOfDate=${n}${c}`,{}).catch(()=>[]);let u=0,f=0,w=0;if(Array.isArray(p))for(const i of p){const d=Number(i.open||0);d>.001?(u+=d,w++):d<-.001&&(f+=Math.abs(d))}let v=0;try{const i=await t.listAll("transactions",{filter:`(tx_type_id.code="RC" || tx_type_id.code ~ "RC%" || tx_type_id.prefix ~ "RC%" || number ~ "RC%") && status="active" && date >= "${s}" && date <= "${r} 23:59:59"`});if(i.length){const d=i.map($=>$.id),h=40;for(let $=0;$<d.length;$+=h){const m=d.slice($,$+h).map(F=>`tx_id="${F}"`).join(" || "),E=await t.listAll("tx_lines",{filter:m,expand:"account_id"});for(const F of E)(((a=(o=F.expand)==null?void 0:o.account_id)==null?void 0:a.code)||"").startsWith("11")&&(v+=Number(F.debit||0))}}}catch{}const y=Math.max(0,u-f);return{totalCxC:y,portfolioNet:y,portfolioGross:u,portfolioCreditBalances:f,countCxC:w,totalRecaudadoMes:v}}catch(t){return console.error("Error cargando estadísticas de Recaudos:",t),{totalCxC:0,portfolioNet:0,portfolioGross:0,portfolioCreditBalances:0,countCxC:0,totalRecaudadoMes:0}}}async function ut(e){const o=window.getPageContainer?window.getPageContainer(e,"egresos"):e||document.getElementById("tab-pane-egresos");if(!o)return;o.innerHTML=`
    <div class="page-header flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
      <div>
        <h2 class="text-3xl font-bold tracking-tight text-gray-900">Egresos (Comprobantes de Pago)</h2>
        <p class="text-gray-500 text-sm mt-1">Gestión de egresos rápidos, pagos a proveedores y obligaciones contables.</p>
      </div>
      <button class="btn bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 shadow-sm" onclick="openEgresosConfigModal()">
        <i class="fas fa-sliders mr-2 text-gray-500"></i>Configurar Egresos
      </button>
    </div>

    <!-- Quick Info Cards Section -->
    <div id="egresos-quick-info" class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div class="p-6 bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-2xl shadow-sm animate-pulse">
        <div class="h-4 bg-red-200/50 rounded w-2/3 mb-2"></div>
        <div class="h-8 bg-red-200/50 rounded w-1/2 mb-2"></div>
        <div class="h-3 bg-red-200/50 rounded w-3/4"></div>
      </div>
      <div class="p-6 bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-2xl shadow-sm animate-pulse">
        <div class="h-4 bg-amber-200/50 rounded w-2/3 mb-2"></div>
        <div class="h-8 bg-amber-200/50 rounded w-1/2 mb-2"></div>
        <div class="h-3 bg-amber-200/50 rounded w-3/4"></div>
      </div>
    </div>

    <div id="egresos-listado-content"></div>
  `;const a=document.getElementById("egresos-listado-content");et(a,"CE"),Pt().then(t=>{const n=document.getElementById("egresos-quick-info");if(n){let s="proveedores";const r=()=>{var f,w;const l=s==="proveedores",c=l?t.proveedoresGross||t.totalCxP:t.obligacionesGross||t.totalCxP,p=l?t.proveedoresCount||t.countCxP:t.obligacionesCount||t.countCxP,u=l?"Obligaciones comerciales a proveedores (Cuentas 22)":`Proveedores (${I(t.proveedoresGross||0)}) + Nómina/Otros (${I(t.laboralesGross||0)})`;n.innerHTML=`
          <div class="p-6 bg-gradient-to-br from-rose-50 to-red-100/70 border border-red-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-2 flex-wrap gap-2">
                <span class="text-xs font-bold text-red-800 tracking-wider uppercase flex items-center gap-1.5">
                  <i class="fas fa-file-invoice-dollar text-red-600"></i> Cuentas por Pagar (Obligaciones)
                </span>
                <!-- Selector dual de vista -->
                <div class="inline-flex rounded-lg p-0.5 bg-red-200/60 text-[11px] font-bold">
                  <button type="button" id="btn-egresos-view-prov" class="px-2.5 py-1 rounded-md transition-all ${l?"bg-white text-red-900 shadow-sm":"text-red-700 hover:text-red-900"}">
                    Proveedores (22)
                  </button>
                  <button type="button" id="btn-egresos-view-all" class="px-2.5 py-1 rounded-md transition-all ${l?"text-red-700 hover:text-red-900":"bg-white text-red-900 shadow-sm"}">
                    Total Obligaciones (22, 23, 25)
                  </button>
                </div>
              </div>
              <div class="text-3xl lg:text-4xl font-extrabold text-red-950 my-1 tracking-tight">
                ${I(c)}
              </div>
            </div>
            <div class="pt-3 border-t border-red-200/60 mt-3 flex items-center justify-between text-xs text-red-800">
              <span><b>${p}</b> obligaciones pendientes</span>
              <span class="text-[11px] text-red-700 font-medium">${u}</span>
            </div>
          </div>

          <div class="p-6 bg-gradient-to-br from-amber-50 to-yellow-100/70 border border-amber-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-bold text-amber-800 tracking-wider uppercase flex items-center gap-1.5">
                  <i class="fas fa-money-bill-transfer text-amber-600"></i> Pagado este Mes
                </span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-200/70 text-amber-800">
                  Flujo Salidas
                </span>
              </div>
              <div class="text-3xl lg:text-4xl font-extrabold text-amber-950 my-1 tracking-tight">
                ${I(t.totalPagadoMes)}
              </div>
            </div>
            <div class="pt-3 border-t border-amber-200/60 mt-3 text-xs text-amber-700">
              Pagos y egresos totales liquidados de Caja y Bancos en el mes
            </div>
          </div>
        `,(f=document.getElementById("btn-egresos-view-prov"))==null||f.addEventListener("click",()=>{s="proveedores",r()}),(w=document.getElementById("btn-egresos-view-all"))==null||w.addEventListener("click",()=>{s="todas",r()})};r()}})}async function Pt(){var e,o,a;try{const t=U(),n=window.todayStr(),s=window.getColombiaFirstDayOfMonth(),r=window.getColombiaLastDayOfMonth(),l=localStorage.getItem("active_branch_id")||((e=t==null?void 0:t.currentUser)==null?void 0:e.default_branch_id)||"",c=l&&l!=="TODAS"&&l!=="ALL"?`&branch_id=${encodeURIComponent(l)}`:"";try{const d=await t.send(`/api/gravy/treasury-metrics?mode=egresos&asOfDate=${n}&startDate=${s}&endDate=${r}${c}`,{});if(d&&typeof d.portfolioTotal=="number"&&(d.portfolioTotal>0||d.monthTotal>0||d.obligacionesGross>0||d.proveedoresGross>0))return{totalCxP:Number(d.proveedoresGross??d.portfolioTotal??0),proveedoresGross:Number(d.proveedoresGross??0),proveedoresCount:Number(d.proveedoresCount??0),obligacionesGross:Number(d.obligacionesGross??0),obligacionesCount:Number(d.obligacionesCount??0),laboralesGross:Number(d.laboralesGross??0),laboralesCount:Number(d.laboralesCount??0),costosGross:Number(d.costosGross??0),totalPagadoMes:Number(d.monthTotal??0)}}catch{}const p=await t.send(`/api/gravy/report-portfolio-aging?mode=cxp&asOfDate=${n}${c}`,{}).catch(()=>[]);let u=0,f=0,w=0,v=0,y=0;if(Array.isArray(p))for(const d of p){const h=Number(d.open||0),$=String(d.account_code||"");h>.001&&(w+=h,v++,$.startsWith("22")?(u+=h,f++):$.startsWith("25")&&(y+=h))}let i=0;try{const d=await t.listAll("transactions",{filter:`(tx_type_id.code="CE" || tx_type_id.code ~ "CE%" || tx_type_id.prefix ~ "CE%" || tx_type_id.prefix ~ "CG%" || tx_type_id.prefix ~ "EF%" || number ~ "CE%" || number ~ "CG%" || number ~ "EF%") && status="active" && date >= "${s}" && date <= "${r} 23:59:59"`});if(d.length){const h=d.map(T=>T.id),$=40;for(let T=0;T<(rcIds==null?void 0:rcIds.length)||T<h.length;T+=$){const E=h.slice(T,T+$).map(D=>`tx_id="${D}"`).join(" || "),F=await t.listAll("tx_lines",{filter:E,expand:"account_id"});for(const D of F)(((a=(o=D.expand)==null?void 0:o.account_id)==null?void 0:a.code)||"").startsWith("11")&&(i+=Number(D.credit||0))}}}catch{}return{totalCxP:u,proveedoresGross:u,proveedoresCount:f,obligacionesGross:w,obligacionesCount:v,laboralesGross:y,laboralesCount:v-f,costosGross:0,totalPagadoMes:i}}catch(t){return console.error("Error cargando estadísticas de Egresos:",t),{totalCxP:0,proveedoresGross:0,proveedoresCount:0,obligacionesGross:0,obligacionesCount:0,laboralesGross:0,laboralesCount:0,costosGross:0,totalPagadoMes:0}}}async function It(){ct("Configuración de Egresos Rápidos",`
    <div class="space-y-4">
      <div id="egresos-quick-concepts-pane" class="space-y-4">
        <!-- Renders concepts list dynamically -->
      </div>
    </div>
  `,`
    <button class="btn btn-primary" onclick="closeModal()">Cerrar</button>
  `,!1),window.renderQuickEgresosConceptsList=async()=>{const a=document.getElementById("egresos-quick-concepts-pane");if(a){a.innerHTML='<div class="text-center py-4 text-xs text-gray-400"><i class="fas fa-spinner fa-spin mr-1"></i>Cargando conceptos de egreso...</div>';try{const t=U(),[n,s]=await Promise.all([t.listAll("cash_concepts",{filter:'type="egreso"',expand:"account_id",sort:"name"}),t.listAll("accounts",{filter:"level>=3",sort:"code"})]),r=s.map(c=>`<option value="${c.id}">${c.code} - ${c.name}</option>`).join(""),l=n.map(c=>{var p;return`
        <tr class="border-b" style="border-color:#F3F4F6">
          <td class="px-3 py-2 font-bold text-xs text-gray-800">${x(c.name)}</td>
          <td class="px-3 py-2 text-xs text-gray-600">
            ${(p=c.expand)!=null&&p.account_id?`${c.expand.account_id.code} - ${c.expand.account_id.name}`:"—"}
          </td>
          <td class="px-3 py-2 text-xs">
            <button class="btn btn-outline py-0.5 px-2 text-[10px] ${c.active?"text-emerald-600 border-emerald-200 bg-emerald-50/20":"text-gray-400"}" 
                    onclick="window.toggleQuickEgresoActive('${c.id}', ${c.active})">
              ${c.active?"Activo":"Inactivo"}
            </button>
          </td>
          <td class="px-3 py-2 text-right space-x-1">
            <button class="btn btn-outline py-1 px-2 text-[10px] text-blue-600 border-blue-200 bg-blue-50/15" 
                    onclick="window.editQuickEgreso('${c.id}', '${x(c.name)}', '${c.account_id}')">
              <i class="fas fa-pen"></i>
            </button>
            <button class="btn btn-danger py-1 px-2 text-[10px]" onclick="window.deleteQuickEgreso('${c.id}')">
              <i class="fas fa-trash-can"></i>
            </button>
          </td>
        </tr>
      `}).join("");a.innerHTML=`
        <div class="flex justify-between items-center bg-gray-50 border p-3 rounded-xl border-gray-200">
          <div>
            <h4 class="font-bold text-xs text-gray-800">Conceptos de Caja (Egresos)</h4>
            <p class="text-[10px] text-gray-400">Conceptos parametrizados para egresos rápidos en caja contable.</p>
          </div>
          <button class="btn btn-primary py-1 px-3 text-xs" onclick="window.showCreateQuickEgresoBox()">
            <i class="fas fa-plus mr-1"></i>Nuevo Concepto
          </button>
        </div>

        <!-- Formulario Concepto -->
        <div id="egresos-quick-concept-form" class="bg-gray-50 border p-3 rounded-xl border-gray-200 space-y-3" style="display:none">
          <h5 class="font-bold text-xs text-gray-800 uppercase">Crear Concepto de Egreso</h5>
          <div class="form-group">
            <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1">Nombre del Concepto</label>
            <input type="text" id="eg-concept-name" class="form-input text-xs w-full" placeholder="Ej: Gastos de Cafetería" style="background:#fff">
          </div>
          <div class="form-group">
            <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1">Cuenta Contable Mapeada</label>
            <select id="eg-concept-account" class="form-input text-xs w-full" style="background:#fff">
              <option value="">Selecciona la cuenta PUC...</option>
              ${r}
            </select>
          </div>
          <div class="flex gap-2 justify-end pt-1">
            <button class="btn btn-outline py-1 px-3 text-xs" onclick="document.getElementById('egresos-quick-concept-form').style.display='none'">Cancelar</button>
            <button class="btn btn-primary py-1 px-3 text-xs" id="btn-save-eg-concept" onclick="window.saveQuickEgresoConcept()">Guardar</button>
          </div>
        </div>

        <div class="overflow-x-auto border rounded-xl" style="border-color:#E5E7EB">
          <table class="w-full text-left" style="background:#fff">
            <thead>
              <tr class="bg-gray-50 border-b text-[10px] font-bold text-gray-500 uppercase" style="border-color:#E5E7EB">
                <th class="px-3 py-2">Nombre</th>
                <th class="px-3 py-2">Cuenta Contable</th>
                <th class="px-3 py-2">Estado</th>
                <th class="px-3 py-2 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${l||'<tr><td colspan="4" class="text-center py-4 text-gray-400 text-xs">No hay conceptos de egreso.</td></tr>'}
            </tbody>
          </table>
        </div>
      `}catch(t){a.innerHTML=`<div class="text-center py-4 text-xs text-red-500">Error: ${t.message}</div>`}}},window.showCreateQuickEgresoBox=()=>{const a=document.getElementById("egresos-quick-concept-form");if(!a)return;a.style.display=a.style.display==="none"?"block":"none";const t=a.querySelector("h5");t&&(t.textContent="Crear Concepto de Egreso"),document.getElementById("eg-concept-name").value="",document.getElementById("eg-concept-account").value="";const n=document.getElementById("btn-save-eg-concept");n.textContent="Guardar",n.onclick=()=>window.saveQuickEgresoConcept()},window.editQuickEgreso=(a,t,n)=>{const s=document.getElementById("egresos-quick-concept-form");if(!s)return;s.style.display="block";const r=s.querySelector("h5");r&&(r.textContent="Editar Concepto de Egreso"),document.getElementById("eg-concept-name").value=t,document.getElementById("eg-concept-account").value=n;const l=document.getElementById("btn-save-eg-concept");l.textContent="Actualizar",l.onclick=()=>window.updateQuickEgresoConcept(a)},window.saveQuickEgresoConcept=async()=>{const a=document.getElementById("eg-concept-name").value.trim(),t=document.getElementById("eg-concept-account").value;if(!a||!t){k("Faltan campos obligatorios","warning");return}try{await U().create("cash_concepts",{name:a,type:"egreso",account_id:t,active:!0,description:"Egreso rápido parametrizado"}),k("Concepto creado","success"),window.renderQuickEgresosConceptsList()}catch(n){k(n.message,"error")}},window.updateQuickEgresoConcept=async a=>{const t=document.getElementById("eg-concept-name").value.trim(),n=document.getElementById("eg-concept-account").value;if(!t||!n){k("Faltan campos obligatorios","warning");return}try{await U().update("cash_concepts",a,{name:t,account_id:n}),k("Concepto actualizado","success"),window.renderQuickEgresosConceptsList()}catch(s){k(s.message,"error")}},window.toggleQuickEgresoActive=async(a,t)=>{try{await U().update("cash_concepts",a,{active:!t}),window.renderQuickEgresosConceptsList()}catch(n){k(n.message,"error")}},window.deleteQuickEgreso=async a=>{if(confirm("¿Deseas eliminar este concepto de egreso?"))try{await U().delete("cash_concepts",a),k("Concepto eliminado","success"),window.renderQuickEgresosConceptsList()}catch(t){k(t.message,"error")}},await window.renderQuickEgresosConceptsList()}window.registerModule&&(window.registerModule("recaudos",pt),window.registerModule("egresos",ut));window.showRecaudosScreen=pt;window.showEgresosScreen=ut;window.openRecaudoModal=$t;window.openPagoModal=kt;window.openTesoreriaConfigModal=At;window.openEgresosConfigModal=It;window._toggleModalManualMode=ft;window._saveTransaccionTeso=Ct;window._updateMontoIndicator=_e;window._changeTesoOrigen=_changeTesoOrigen;function Nt(){const e=window.XLSX;if(!e){k("Librería XLSX no cargada","error");return}const o=e.utils.aoa_to_sheet([["codigo_unidad","fecha","valor","referencia","observaciones"],["A101","2026-05-16",45e4,"TRANSF-9821","Pago mayo"],["B202","2026-05-16",38e4,"","Pago cuota ordinaria"],["C303","2026-05-16",52e4,"CHQ-4455",""]]);o["!cols"]=[{wch:16},{wch:14},{wch:12},{wch:18},{wch:24}];const a=e.utils.book_new();e.utils.book_append_sheet(a,o,"Recaudos"),e.writeFile(a,"plantilla_recaudos_ph.xlsx")}async function jt(){if(!Se()){k("La Carga Masiva de recaudos por unidad habitacional requiere la licencia activa de Copropiedades.","warning");return}const e=U(),[o,a,t,n]=await Promise.all([e.listAll("bank_accounts",{expand:"account_id",filter:"active=true",sort:"name"}),e.listAll("transaction_types",{filter:'active=true && (code="RC" || code ~ "RC%" || prefix ~ "RC%")',sort:"code,prefix"}),e.listAll("settings",{filter:'key="ph_config_v1"'}).catch(()=>[]),e.listAll("accounts",{filter:'active=true && (code ~ "1345%" || code ~ "1305%" || code ~ "13%")',sort:"code"}).catch(()=>[])]);if(!o.length){k("No hay cuentas bancarias activas","warning");return}let s=a||[];s.length||(s=await e.listAll("transaction_types",{filter:'code="RC"',sort:"code"}));let r={};if(t&&t.length>0&&t[0].value)try{r=JSON.parse(t[0].value)}catch{}const l=String(r.cxc_code||"13459501").trim(),p=(n||[]).filter(i=>Number(i.level||0)>=3||i.code&&i.code.length>=6).map(i=>{const d=String(i.code||"").trim()===l;return`<option value="${x(i.id)}" data-code="${x(i.code)}"${d?" selected":""}>${x(i.code)} — ${x(i.name)}</option>`}).join("");let u=[];const f=o.map(i=>`<option value="${x(i.id)}" data-account="${x(i.account_id)}">${x(i.name)} (${x(i.bank)})</option>`).join(""),v=`<div style="font-family:'Segoe UI',sans-serif">
    <div id="mass-rc-step1">
      <p class="text-sm text-gray-600 mb-3">Descarga la plantilla, completa los datos y súbela para registrar múltiples recaudos automáticamente.</p>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
        <div class="form-group">
          <label class="block text-xs font-bold text-gray-500 uppercase mb-1"><i class="fas fa-receipt mr-1"></i>Tipo de Comprobante / Serie</label>
          <select id="mass-rc-tx-type" class="form-input">${s.map(i=>`<option value="${x(i.id)}">[${x(i.prefix||i.code)}] ${x(i.name)} (${i.numbering_mode==="period"?"Mensual":"Continuo"})</option>`).join("")||'<option value="">-- No hay series RC activas --</option>'}</select>
        </div>
        <div class="form-group">
          <label class="block text-xs font-bold text-gray-500 uppercase mb-1"><i class="fas fa-university mr-1"></i>Método de Pago (aplica a todos)</label>
          <select id="mass-rc-cuenta" class="form-input"><option value="">-- Seleccionar --</option>${f}</select>
        </div>
        <div class="form-group">
          <label class="block text-xs font-bold text-gray-500 uppercase mb-1"><i class="fas fa-folder-tree mr-1 text-emerald-600"></i>Cartera Principal PH (CxC)</label>
          <select id="mass-rc-cxc" class="form-input font-mono text-xs"><option value="">-- Por defecto (${l}) --</option>${p}</select>
        </div>
      </div>

      <div class="form-group mb-3">
        <label class="block text-xs font-bold text-gray-500 uppercase mb-1"><i class="fas fa-comment-dots mr-1"></i>Concepto General (si la fila no trae observación)</label>
        <input type="text" id="mass-rc-concepto" class="form-input text-sm" placeholder="Ej: Recaudo cuota de administración" value="Recaudo cuota de administración">
        <p class="text-xs text-gray-400 mt-1">El comentario iniciará obligatoriamente con el código del apartamento/unidad: <code>[Apartamento] - [Propietario] - [Concepto] (Ref: ...)</code></p>
      </div>

      <div id="mass-rc-drop" class="rounded-2xl border-2 border-dashed flex flex-col items-center justify-center py-10 cursor-pointer transition-all mt-3" style="border-color:#D1D5DB;background:#FAFAFA">
        <i class="fas fa-cloud-arrow-up text-3xl mb-3" style="color:#9CA3AF"></i>
        <p class="text-sm font-medium text-gray-700">Arrastra el archivo aquí o <span style="color:#1D6F42;text-decoration:underline">haz clic</span></p>
        <p class="text-xs mt-1 text-gray-400">Formato: .xlsx / .xls — máx. 8 MB</p>
        <input type="file" id="mass-rc-file" accept=".xlsx,.xls" class="hidden">
      </div>
    </div>
    <div id="mass-rc-step2" class="hidden">
      <div class="flex items-center justify-between mb-2">
        <p class="text-sm font-semibold text-gray-800">Vista previa y validación</p>
        <span id="mass-rc-badge" class="text-xs font-semibold"></span>
      </div>
      <div class="border border-gray-200 rounded-xl overflow-hidden" style="max-height:340px;overflow-y:auto">
        <table class="data-table w-full text-xs"><thead class="bg-gray-50"><tr>
          <th class="p-2">Fila</th>
          <th class="p-2 text-left">Unidad</th>
          <th class="p-2 text-left">Propietario</th>
          <th class="p-2 text-left">Fecha</th>
          <th class="p-2 text-right">Valor</th>
          <th class="p-2 text-left">Comentario a generar</th>
          <th class="p-2 text-center">Estado</th>
          <th class="p-2 text-left">Detalle</th>
        </tr></thead><tbody id="mass-rc-tbody"></tbody></table>
      </div>
    </div>
    <div id="mass-rc-step3" class="hidden text-center">
      <div class="rounded-xl p-5" style="background:#F0FDF4;border:1px solid #D1FAE5">
        <i class="fas fa-spinner fa-spin text-3xl mb-3" id="mass-rc-spin" style="color:#059669"></i>
        <i class="fas fa-check-circle text-3xl mb-3 hidden" id="mass-rc-done-icon" style="color:#059669"></i>
        <p class="font-semibold text-gray-800 mb-3" id="mass-rc-status">Procesando recaudos...</p>
        <div class="w-full rounded-full h-3 mb-2" style="background:#D1FAE5">
          <div id="mass-rc-bar" class="h-3 rounded-full transition-all" style="background:#059669;width:0%"></div>
        </div>
        <p class="text-xs text-gray-500" id="mass-rc-detail"></p>
      </div>
      <div id="mass-rc-result" class="mt-3 hidden"></div>
    </div>
  </div>`;window.openModal("Carga Masiva de Recaudos PH",v,`<button class="btn btn-outline" onclick="closeModal()"><i class="fas fa-times mr-1"></i>Cancelar</button>
    <button class="btn btn-outline" onclick="window._downloadPlantillaRC()"><i class="fas fa-download mr-1"></i>Plantilla</button>
    <button class="btn btn-outline text-amber-700" onclick="window._normalizeLegacyMassRCTransactions()" title="Renumerar y corregir glosas de comprobantes generados previamente con número RC-MASIVO-"><i class="fas fa-wand-magic-sparkles mr-1"></i>Corregir Anteriores</button>
    <button class="btn btn-primary hidden" id="mass-rc-btn-next"></button>`,!0),setTimeout(()=>{const i=document.getElementById("mass-rc-drop"),d=document.getElementById("mass-rc-file"),h=document.getElementById("mass-rc-btn-next"),$=E=>{i&&(i.style.borderColor=E?"#1D6F42":"#D1D5DB",i.style.background=E?"#ECFDF5":"#FAFAFA")};i==null||i.addEventListener("click",()=>d==null?void 0:d.click()),i==null||i.addEventListener("dragover",E=>{E.preventDefault(),$(!0)}),i==null||i.addEventListener("dragleave",()=>$(!1)),i==null||i.addEventListener("drop",E=>{var D,A;E.preventDefault(),$(!1);const F=(A=(D=E.dataTransfer)==null?void 0:D.files)==null?void 0:A[0];F&&T(F)}),d==null||d.addEventListener("change",()=>{var E;(E=d.files)!=null&&E[0]&&T(d.files[0])}),h==null||h.addEventListener("click",()=>m());async function T(E){var Te,Ne,Ae,N,W,te,ye,je;if(E.size>8*1024*1024){k("El archivo supera 8 MB","error");return}const F=window.XLSX;if(!F){k("Librería XLSX no cargada","error");return}const D=document.getElementById("mass-rc-tx-type"),A=document.getElementById("mass-rc-cuenta"),g=document.getElementById("mass-rc-cxc"),C=document.getElementById("mass-rc-concepto");if(!(D!=null&&D.value)){k("Selecciona una serie de comprobante primero","warning");return}if(!(A!=null&&A.value)){k("Selecciona un método de pago primero","warning");return}const _=D.value,b=A.value,R=((Ne=(Te=A.options[A.selectedIndex])==null?void 0:Te.dataset)==null?void 0:Ne.account)||"",q=(g==null?void 0:g.value)||"",ee=((N=(Ae=g==null?void 0:g.options[g==null?void 0:g.selectedIndex])==null?void 0:Ae.dataset)==null?void 0:N.code)||l,K=((C==null?void 0:C.value)||"").trim(),V=F.read(await E.arrayBuffer(),{type:"array",cellDates:!0}),P=V.Sheets[V.SheetNames[0]],H=F.utils.sheet_to_json(P,{defval:""}),me=M=>String(M||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"_").trim(),B=H.map(M=>{const ie={};return Object.entries(M).forEach(([pe,oe])=>{ie[me(pe)]=oe}),ie}).filter(M=>M.codigo_unidad||M.codigo||M.unidad);if(!B.length){k("No se encontraron filas con datos","warning");return}const L=await e.listAll("ph_properties",{filter:"active=true",expand:"owner_id",sort:"code"}),j=new Map(L.map(M=>[String(M.code||"").trim().toUpperCase(),M])),[J,xe]=await Promise.all([e.listAll("ph_invoices",{filter:'status != "paid" && status != "voided"',expand:"property_id"}).catch(()=>[]),e.listAll("ph_billing_concepts",{filter:"active=true"}).catch(()=>[])]);function O(M){if(!M)return 0;let ie=Number(M.admin_fee||0);if(ie>0)return ie;const pe=Number(M.coef_participacion||0);let oe=0;for(const Z of xe||[]){const ve=Number(Z.amount||0),Ee=String(Z.code||"").toUpperCase();Ee!=="MORA"&&(Z.applies_coef&&pe>0?oe+=ve*(pe/100):(!Z.is_variable||Ee==="ADM"||String(Z.name||"").toUpperCase().includes("ADMIN"))&&(oe+=ve))}return oe>0?Math.round(oe):0}const X=new Map;for(const M of J||[]){const ie=String(M.property_id||((te=(W=M.expand)==null?void 0:W.property_id)==null?void 0:te.id)||"");ie&&X.set(ie,(X.get(ie)||0)+Number(M.total||0))}let se="";const be=B.map((M,ie)=>{var st;const pe=String(M.codigo_unidad||M.codigo||M.unidad||"").toUpperCase().trim(),oe=M.fecha||M.date||"",Z=M.valor||M.value||M.monto||0,ve=String(M.referencia||M.reference||"").trim(),Ee=String(M.observaciones||M.obs||"").trim();let ne="";if(oe instanceof Date)ne=window.getColombiaDateStr(oe);else{const we=String(oe).trim();if(/^\d{4}-\d{2}-\d{2}$/.test(we))ne=we;else if(/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(we)){const[S,Q,G]=we.split("/");ne=`${G}-${Q.padStart(2,"0")}-${S.padStart(2,"0")}`}else{const S=new Date(we);isNaN(S.getTime())||(ne=window.getColombiaDateStr(S))}}!se&&ne&&(se=ne);const Le=Number(String(Z).replace(/[^0-9.]/g,""))||0,ge=j.get(pe),Me=((st=ge==null?void 0:ge.expand)==null?void 0:st.owner_id)||null,re=[];pe?ge?Me||re.push("Sin propietario"):re.push(`Unidad "${pe}" no encontrada`):re.push("Falta código"),ne||re.push("Fecha inválida"),Le<=0&&re.push("Valor debe ser > 0");const at=ge&&X.get(ge.id)||0,He=ge?O(ge):0,Ve=Math.max(0,Le-at),le=[];if(Ve>.01&&He>0){let we=Ve,S=ne?new Date(ne+"T00:00:00"):new Date,Q=S.getFullYear(),G=S.getMonth()+1;for(at>0&&(G++,G>12&&(G=1,Q++));we>.01&&le.length<24;){const ue=`${Q}-${String(G).padStart(2,"0")}`,ce=Math.min(we,He),Oe=ce<He,mt=Math.round(ce/He*100);le.push({period:ue,amount:ce,isPartial:Oe,pct:mt}),we=Math.round((we-ce)*100)/100,G++,G>12&&(G=1,Q++)}}const Fe=[];Fe.push(pe||"Sin Unidad"),Me!=null&&Me.name&&Fe.push(Me.name);const nt=Ee||K||"Recaudo cuota de administración";Fe.push(nt);let We=Fe.join(" - ");return ve&&(We+=` (Ref: ${ve})`),{rowNo:ie+2,codigo:pe,fecha:ne,valor:Le,ref:ve,obs:Ee,prop:ge,txTypeId:_,bankAccountId:b,cuentaAccId:R,cxcAccountId:q,cxcCode:ee,owner:Me,description:We,isAnticipoCruce:!1,anticipoDisponible:0,excess:Ve,futurePeriods:le,ok:re.length===0,errors:re}});se||(se=window.getColombiaDateStr?window.getColombiaDateStr(new Date):new Date().toISOString().slice(0,10)),u=be,(ye=document.getElementById("mass-rc-step1"))==null||ye.classList.add("hidden"),(je=document.getElementById("mass-rc-step2"))==null||je.classList.remove("hidden");const he=u.filter(M=>M.ok).length,ke=u.length-he,Pe=document.getElementById("mass-rc-badge");Pe&&(Pe.innerHTML=`<span style="color:${ke>0?"#B91C1C":"#166534"}">${u.length} partidas del archivo · ${he} válidas${ke>0?" · "+ke+" con error":""}</span>`);const Be=document.getElementById("mass-rc-tbody");Be&&(Be.innerHTML=u.map(M=>{var ie,pe;return`<tr style="${M.ok?"":"background:#FFF7F7"}">
        <td class="p-2 text-center text-gray-400">${M.rowNo}</td>
        <td class="p-2 font-mono font-bold text-blue-800">${x(M.codigo)}</td>
        <td class="p-2">${x(((ie=M.owner)==null?void 0:ie.name)||"—")}</td>
        <td class="p-2">${x(M.fecha||"—")}</td>
        <td class="p-2 text-right font-bold">
          ${I(M.valor)}
          ${M.futurePeriods&&M.futurePeriods.length>0?`
            <div class="text-[11px] font-semibold text-emerald-700 mt-0.5" title="${M.futurePeriods.map(oe=>`${oe.period}: ${I(oe.amount)} (${oe.pct}%)`).join(", ")}">
              <i class="fas fa-layer-group mr-1"></i>+${M.futurePeriods.length} mes(es) anticipo
            </div>
          `:""}
        </td>
        <td class="p-2 text-xs font-medium text-gray-700" title="${x(M.description)}">
          <div class="truncate" style="max-width:280px">${x(M.description)}</div>
          ${M.futurePeriods&&M.futurePeriods.length>0?`
            <div class="text-[10px] text-emerald-800 font-mono mt-0.5">
              ${M.futurePeriods.map(oe=>`${oe.period}: ${I(oe.amount)}${oe.isPartial?" (abono)":""}`).join(" · ")}
            </div>
          `:""}
        </td>
        <td class="p-2 text-center">
          ${M.futurePeriods&&M.futurePeriods.length>0?'<span class="badge badge-green" title="Recaudo con saldo a favor proyectado">OK + Anticipo</span>':M.ok?'<span class="badge badge-green">OK</span>':'<span class="badge badge-red">Error</span>'}
        </td>
        <td class="p-2 text-xs" style="color:${M.ok?"#6B7280":"#B91C1C"}">
          ${M.ok?(pe=M.futurePeriods)!=null&&pe.length?`Excedente ${I(M.excess)} pre-asignado a cuotas futuras`:"Listo":M.errors.join(" · ")}
        </td>
      </tr>`}).join("")),he>0&&(h.classList.remove("hidden"),h.innerHTML=`<i class="fas fa-bolt mr-1"></i>Procesar ${he} recaudo(s)`)}async function m(){var q,ee,K,V;const E=u.filter(P=>P.ok);if(!E.length)return;(q=document.getElementById("mass-rc-step2"))==null||q.classList.add("hidden"),(ee=document.getElementById("mass-rc-step3"))==null||ee.classList.remove("hidden"),h.classList.add("hidden");const F=document.getElementById("mass-rc-bar"),D=document.getElementById("mass-rc-status"),A=document.getElementById("mass-rc-detail");let g=0,C=0;const _=[];for(let P=0;P<E.length;P++){const H=E[P];F&&(F.style.width=`${Math.round(P/E.length*100)}%`),D&&(D.textContent=`Procesando ${P+1} de ${E.length}...`),A&&(A.textContent=`Unidad ${H.codigo} — ${H.isAnticipoCruce?"Cruce de anticipo":I(H.valor)}`);try{await e.create("transactions",{tx_type_id:H.txTypeId,number:"AUTO",date:H.fecha,third_party_id:H.owner.id,description:H.description,status:"active",teso_mode:"auto",teso_params:JSON.stringify({third_party_id:H.owner.id,ph_property_id:H.prop.id,amount:H.valor,contrapartida_account_id:H.cuentaAccId,cxc_account_id:H.cxcAccountId||void 0,cxc_code:H.cxcCode||void 0,cruzar_anticipos:!1,is_cruce_anticipo:H.isAnticipoCruce===!0,reglas:{primeroVencido:!0,primeroMora:!0}})}),g++}catch(me){C++,_.push(`Unidad ${H.codigo}: ${me.message}`)}}F&&(F.style.width="100%"),D&&(D.textContent="Proceso completado"),A&&(A.textContent=""),(K=document.getElementById("mass-rc-spin"))==null||K.classList.add("hidden"),(V=document.getElementById("mass-rc-done-icon"))==null||V.classList.remove("hidden");const b=document.getElementById("mass-rc-result");b&&(b.classList.remove("hidden"),b.innerHTML=`<div class="rounded-xl p-4" style="background:#F9FAFB;border:1px solid #E5E7EB">
        <div class="flex gap-6 justify-center mb-3">
          <div class="text-center"><div class="text-3xl font-bold" style="color:#059669">${g}</div><div class="text-xs text-gray-500 mt-1">Registrados</div></div>
          ${C>0?`<div class="text-center"><div class="text-3xl font-bold" style="color:#DC2626">${C}</div><div class="text-xs text-gray-500 mt-1">Con error</div></div>`:""}
        </div>
        ${_.length?`<div style="background:#FFF1F2;border-radius:8px;padding:8px;font-size:11px;color:#B91C1C">${_.map(P=>`<div>• ${x(P)}</div>`).join("")}</div>`:'<p class="text-center text-xs text-green-700 font-medium">✓ Todos los recaudos fueron registrados exitosamente</p>'}
      </div>`);try{const P=Array.from(new Set(E.map(H=>{var me;return(me=H.prop)==null?void 0:me.id}).filter(Boolean)));for(const H of P)fetch(`${e.baseUrl}/api/ph/unit-balance?propertyId=${encodeURIComponent(H)}`,{headers:e.headers()}).catch(()=>{})}catch{}const R=document.getElementById("teso-content");R&&et(R,"RC")}},120)}async function Lt(){const e=U();try{const o=await e.listAll("transactions",{filter:'number ~ "RC-MASIVO-%"',sort:"date,created"});if(!o.length){k("No se encontraron transacciones con prefijo RC-MASIVO-","info");return}if(!confirm(`Se encontraron ${o.length} transacción(es) con número "RC-MASIVO-". ¿Deseas renumerarlas según la serie configurada y corregir su comentario para que comience con la unidad?`))return;k(`Normalizando ${o.length} transacciones...`,"info");let t=0;for(const s of o){let r={};try{r=JSON.parse(s.teso_params||"{}")}catch{}let l="";if(r.ph_property_id)try{l=(await e.get("ph_properties",r.ph_property_id)).code||""}catch{}let c="";if(s.third_party_id)try{c=(await e.get("third_parties",s.third_party_id)).name||""}catch{}const p=String(s.description||"").match(/Ref:\s*([^\s]+)/i),u=p?p[1]:"",f=[];l&&f.push(l),c&&f.push(c),f.push("Recaudo cuota de administración");let w=f.join(" - ");u&&(w+=` (Ref: ${u})`);const v=s.tx_type_id;let y="";try{const i=await e.get("transaction_types",v),d=String(i.prefix||i.code||"RC").trim().toUpperCase();if(i.numbering_mode==="period"){const h=String(s.date||"").slice(0,7).replace("-","");let $=typeof i.period_counters=="string"?JSON.parse(i.period_counters||"{}"):i.period_counters||{},T=Number($[h])||0;for(;T++,y=`${d}-${h}-${String(T).padStart(6,"0")}`,!!(await e.listAll("transactions",{filter:`number="${y}" && id!="${s.id}"`})).length;);$[h]=T,await e.update("transaction_types",v,{period_counters:JSON.stringify($)})}else{let h=Number(i.consecutive||0);for(;h++,y=`${d}-${String(h).padStart(8,"0")}`,!!(await e.listAll("transactions",{filter:`number="${y}" && id!="${s.id}"`})).length;);await e.update("transaction_types",v,{consecutive:h})}}catch{y=`RC-${Date.now()}`}await e.update("transactions",s.id,{number:y,description:w}),t++}k(`${t} transacciones normalizadas correctamente`,"success");const n=document.getElementById("teso-content");n&&et(n,"RC")}catch(o){k("Error al normalizar: "+o.message,"error")}}window._openMassRCModal=jt;window._downloadPlantillaRC=Nt;window._normalizeLegacyMassRCTransactions=Lt;window.switchTesoConfigTab=function(e){const o=document.getElementById("tab-teso-rules"),a=document.getElementById("tab-teso-concepts"),t=document.getElementById("teso-pane-rules"),n=document.getElementById("teso-pane-concepts"),s=document.getElementById("btn-save-cfg");e==="rules"?(o==null||o.classList.add("text-blue-600","border-b-2","border-blue-600"),o==null||o.classList.remove("text-gray-500"),a==null||a.classList.remove("text-blue-600","border-b-2","border-blue-600"),a==null||a.classList.add("text-gray-500"),t&&(t.style.display="block"),n&&(n.style.display="none"),s&&(s.style.display="inline-flex")):(a==null||a.classList.add("text-blue-600","border-b-2","border-blue-600"),a==null||a.classList.remove("text-gray-500"),o==null||o.classList.remove("text-blue-600","border-b-2","border-blue-600"),o==null||o.classList.add("text-gray-500"),t&&(t.style.display="none"),n&&(n.style.display="block",window.renderTesoConceptsList()),s&&(s.style.display="none"))};window.renderTesoConceptsList=async function(){const e=document.getElementById("teso-pane-concepts");if(e){e.innerHTML='<div class="text-center py-4 text-xs text-gray-400"><i class="fas fa-spinner fa-spin mr-1"></i>Cargando conceptos de caja...</div>';try{const o=U(),[a,t]=await Promise.all([o.listAll("cash_concepts",{expand:"account_id",sort:"name"}),o.listAll("accounts",{filter:"level>=3",sort:"code"})]),n=t.map(r=>`
      <option value="${r.id}">${r.code} - ${r.name}</option>
    `).join(""),s=a.map(r=>{var l;return`
      <tr class="border-b" style="border-color:#F3F4F6">
        <td class="px-3 py-2.5 font-bold text-xs text-gray-800">${x(r.name)}</td>
        <td class="px-3 py-2.5 text-xs">
          <span class="px-2 py-0.5 rounded font-bold text-[10px] ${r.type==="egreso"?"bg-red-50 text-red-600 border border-red-100":"bg-emerald-50 text-emerald-600 border border-emerald-100"}">
            ${r.type.toUpperCase()}
          </span>
        </td>
        <td class="px-3 py-2.5 text-xs text-gray-600">
          ${(l=r.expand)!=null&&l.account_id?`${r.expand.account_id.code} - ${r.expand.account_id.name}`:"—"}
        </td>
        <td class="px-3 py-2.5 text-xs">
          <button class="btn btn-outline py-0.5 px-2 text-[10px] ${r.active?"text-emerald-600 border-emerald-200 bg-emerald-50/20":"text-gray-400"}" 
                  onclick="window.toggleTesoConceptActive('${r.id}', ${r.active})">
            ${r.active?"Activo":"Inactivo"}
          </button>
        </td>
        <td class="px-3 py-2.5 text-right space-x-1">
          <button class="btn btn-outline py-1 px-2 text-[10px] text-blue-600 border-blue-200 bg-blue-50/15" 
                  onclick="window.editTesoConcept('${r.id}', '${x(r.name)}', '${r.type}', '${r.account_id}')" title="Editar concepto">
            <i class="fas fa-pen"></i>
          </button>
          <button class="btn btn-danger py-1 px-2 text-[10px]" onclick="window.deleteTesoConcept('${r.id}')" title="Eliminar concepto">
            <i class="fas fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `}).join("");e.innerHTML=`
      <div class="flex justify-between items-center bg-gray-50 border p-4 rounded-xl border-gray-200">
        <div>
          <h4 class="font-bold text-xs text-gray-800 uppercase tracking-wider">Conceptos de Caja (POS)</h4>
          <p class="text-[10px] text-gray-400">Estos conceptos aparecen dinámicamente al registrar egresos o recaudos directos en el POS.</p>
        </div>
        <button class="btn btn-primary py-1.5 px-3 text-xs" onclick="window.showCreateTesoConceptBox()">
          <i class="fas fa-plus mr-1"></i>Nuevo Concepto
        </button>
      </div>

      <!-- Formulario de creación/edición (oculto por defecto) -->
      <div id="teso-create-concept-box" class="bg-gray-50 border p-4 rounded-xl border-gray-200 space-y-3" style="display:none">
        <h5 class="font-bold text-xs text-gray-800 uppercase tracking-wider mb-2">Crear Nuevo Concepto</h5>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1">Nombre del Concepto</label>
            <input type="text" id="new-concept-name" class="form-input text-xs w-full" placeholder="Ej: Pago de Telefonía" style="background:#fff;color:#0D2137">
          </div>
          <div class="form-group">
            <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1">Tipo de Movimiento</label>
            <select id="new-concept-type" class="form-input text-xs w-full" style="background:#fff;color:#0D2137">
              <option value="egreso">Egreso (Salida de dinero / Gasto)</option>
              <option value="recaudo">Recaudo (Entrada de dinero / Ingreso)</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="block text-[10px] font-bold text-gray-500 uppercase mb-1">Cuenta Contable Mapeada</label>
          <select id="new-concept-account" class="form-input text-xs w-full" style="background:#fff;color:#0D2137">
            <option value="">Selecciona la cuenta PUC...</option>
            ${n}
          </select>
        </div>
        <div class="flex gap-2 justify-end pt-2">
          <button class="btn btn-outline py-1 px-3 text-xs" onclick="document.getElementById('teso-create-concept-box').style.display='none'">Cancelar</button>
          <button class="btn btn-primary py-1 px-3 text-xs" id="btn-save-new-concept" onclick="window.saveNewTesoConcept()">Guardar Concepto</button>
        </div>
      </div>

      <div class="overflow-x-auto border rounded-xl" style="border-color:#E5E7EB">
        <table class="w-full text-left" style="background:#fff">
          <thead>
            <tr class="bg-gray-50 border-b text-[10px] font-bold text-gray-500 uppercase tracking-wider" style="border-color:#E5E7EB">
              <th class="px-3 py-2">Nombre</th>
              <th class="px-3 py-2">Tipo</th>
              <th class="px-3 py-2">Cuenta Contable</th>
              <th class="px-3 py-2">Estado</th>
              <th class="px-3 py-2 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${s||'<tr><td colspan="5" class="text-center py-6 text-gray-400 text-xs">No hay conceptos registrados.</td></tr>'}
          </tbody>
        </table>
      </div>
    `}catch(o){e.innerHTML=`<div class="text-center py-4 text-xs text-red-500">Error: ${o.message}</div>`}}};window.showCreateTesoConceptBox=function(){const e=document.getElementById("teso-create-concept-box");if(!e)return;e.style.display=e.style.display==="none"?"block":"none";const o=e.querySelector("h5");o&&(o.textContent="Crear Nuevo Concepto");const a=document.getElementById("new-concept-name"),t=document.getElementById("new-concept-type"),n=document.getElementById("new-concept-account"),s=document.getElementById("btn-save-new-concept");a&&(a.value=""),t&&(t.value="egreso"),n&&(n.value=""),s&&(s.textContent="Guardar Concepto",s.onclick=()=>window.saveNewTesoConcept())};window.editTesoConcept=function(e,o,a,t){const n=document.getElementById("teso-create-concept-box");if(!n)return;n.style.display="block";const s=n.querySelector("h5");s&&(s.textContent="Editar Concepto de Caja");const r=document.getElementById("new-concept-name"),l=document.getElementById("new-concept-type"),c=document.getElementById("new-concept-account"),p=document.getElementById("btn-save-new-concept");r&&(r.value=o),l&&(l.value=a),c&&(c.value=t),p&&(p.textContent="Actualizar Concepto",p.onclick=()=>window.updateTesoConcept(e))};window.saveNewTesoConcept=async function(){const e=document.getElementById("new-concept-name"),o=document.getElementById("new-concept-type"),a=document.getElementById("new-concept-account"),t=(e==null?void 0:e.value.trim())||"",n=(o==null?void 0:o.value)||"egreso",s=(a==null?void 0:a.value)||"";if(!t){k("Escribe un nombre para el concepto.","warning");return}if(!s){k("Selecciona una cuenta contable asociada.","warning");return}const r=document.getElementById("btn-save-new-concept");r&&(r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...');try{await U().create("cash_concepts",{name:t,type:n,account_id:s,active:!0,description:"Creado dinámicamente"}),k("Concepto de caja creado correctamente.","success"),window.renderTesoConceptsList()}catch(l){k(`Error al guardar: ${l.message}`,"error"),r&&(r.disabled=!1,r.textContent="Guardar Concepto")}};window.updateTesoConcept=async function(e){const o=document.getElementById("new-concept-name"),a=document.getElementById("new-concept-type"),t=document.getElementById("new-concept-account"),n=(o==null?void 0:o.value.trim())||"",s=(a==null?void 0:a.value)||"egreso",r=(t==null?void 0:t.value)||"";if(!n){k("Escribe un nombre para el concepto.","warning");return}if(!r){k("Selecciona una cuenta contable asociada.","warning");return}const l=document.getElementById("btn-save-new-concept");l&&(l.disabled=!0,l.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Actualizando...');try{await U().update("cash_concepts",e,{name:n,type:s,account_id:r}),k("Concepto de caja actualizado correctamente.","success"),window.renderTesoConceptsList()}catch(c){k(`Error al actualizar: ${c.message}`,"error"),l&&(l.disabled=!1,l.textContent="Actualizar Concepto")}};window.toggleTesoConceptActive=async function(e,o){try{await U().update("cash_concepts",e,{active:!o}),k("Estado del concepto actualizado.","success"),window.renderTesoConceptsList()}catch(a){k(`Error al actualizar estado: ${a.message}`,"error")}};window.deleteTesoConcept=async function(e){if(confirm("¿Estás seguro de que deseas eliminar este concepto de caja?"))try{await U().delete("cash_concepts",e),k("Concepto de caja eliminado.","success"),window.renderTesoConceptsList()}catch(o){k(`Error al eliminar: ${o.message}`,"error")}};async function Bt(e){const o=window.getPageContainer?window.getPageContainer(e,"cuentas-bancarias"):e||document.getElementById("tab-pane-cuentas-bancarias");if(!o)return;o.innerHTML=`
    <div class="page-header mb-6">
      <h2 class="text-3xl font-bold tracking-tight text-gray-900">Cuentas Bancarias y Métodos de Pago</h2>
      <p class="text-gray-500 text-sm mt-1">Administración de cuentas financieras, pasarelas de pago y su respectiva asignación a cuentas contables del PUC.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Columna Formulario (1/3) -->
      <div class="lg:col-span-1 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm h-fit">
        <h3 id="ba-form-title" class="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <i class="fas fa-plus-circle text-blue-600 mr-2"></i> Nueva Cuenta / Método
        </h3>
        
        <form id="bank-account-form" onsubmit="event.preventDefault();" class="space-y-4">
          <input type="hidden" id="ba-id" value="">
          
          <div class="form-group">
            <label class="block text-xs font-bold text-gray-600 uppercase mb-1">Nombre descriptivo / Alias *</label>
            <input type="text" id="ba-name" class="form-input text-sm w-full border border-gray-300 rounded-xl px-3 py-2 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500/20" placeholder="Ej: Bancolombia Ahorros Principal" required>
          </div>

          <div class="form-group">
            <label class="block text-xs font-bold text-gray-600 uppercase mb-1">Banco / Entidad Financiera *</label>
            <input type="text" id="ba-bank" class="form-input text-sm w-full border border-gray-300 rounded-xl px-3 py-2 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500/20" placeholder="Ej: Bancolombia, Banco de Bogotá, Nequi" required>
          </div>

          <div class="form-group">
            <label class="block text-xs font-bold text-gray-600 uppercase mb-1">Número de Cuenta / Referencia *</label>
            <input type="text" id="ba-number" class="form-input text-sm w-full border border-gray-300 rounded-xl px-3 py-2 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500/20" placeholder="Ej: 123-456789-01, EFE-01" required>
          </div>

          <div class="form-group">
            <label class="block text-xs font-bold text-gray-600 uppercase mb-1">Cuenta Contable Asociada (PUC) *</label>
            <select id="ba-account" class="form-input text-sm w-full border border-gray-300 rounded-xl px-3 py-2 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500/20" required>
              <option value="">Selecciona una cuenta contable...</option>
            </select>
          </div>

          <div class="flex items-center gap-2 py-2">
            <input type="checkbox" id="ba-active" class="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300" checked>
            <label for="ba-active" class="text-sm font-medium text-gray-700 cursor-pointer">Cuenta activa (Disponible para transacciones)</label>
          </div>

          <div class="flex gap-2 pt-2">
            <button type="button" id="btn-ba-clear" class="btn border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 flex-1 py-2 px-3 text-sm rounded-xl font-medium shadow-sm" style="display:none;" onclick="window.clearBankAccountForm()">
              Cancelar
            </button>
            <button type="button" id="btn-ba-save" class="btn bg-blue-600 hover:bg-blue-700 text-white flex-1 py-2 px-3 text-sm rounded-xl font-medium shadow-sm" onclick="window.saveBankAccountRecord()">
              <i class="fas fa-save mr-1"></i> Guardar
            </button>
          </div>
        </form>
      </div>

      <!-- Columna Listado (2/3) -->
      <div class="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h3 class="text-lg font-bold text-gray-800">Cuentas y Métodos Registrados</h3>
            <p class="text-gray-400 text-xs mt-0.5">Listado de canales de entrada y salida de tesorería.</p>
          </div>
          <div class="w-full sm:w-64 relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
              <i class="fas fa-magnifying-glass text-xs"></i>
            </span>
            <input type="text" id="ba-search" class="form-input text-xs pl-8 pr-3 py-2 w-full border border-gray-300 rounded-xl" placeholder="Buscar por banco, número o alias..." oninput="window.filterBankAccountsTable()">
          </div>
        </div>

        <div class="overflow-x-auto border border-gray-100 rounded-xl">
          <table class="w-full text-left" id="bank-accounts-table">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-150 text-[10px] font-bold text-gray-500 uppercase">
                <th class="px-4 py-3">Banco / Entidad</th>
                <th class="px-4 py-3">Nº Cuenta</th>
                <th class="px-4 py-3">Alias</th>
                <th class="px-4 py-3">Mapeo Contable PUC</th>
                <th class="px-4 py-3 text-center">Estado</th>
                <th class="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 text-xs">
              <tr>
                <td colspan="6" class="text-center py-8 text-gray-400">
                  <i class="fas fa-spinner fa-spin mr-1 text-sm"></i> Cargando cuentas...
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;let a="",t=[];window.clearBankAccountForm=()=>{a="";const n=document.getElementById("ba-id"),s=document.getElementById("ba-name"),r=document.getElementById("ba-bank"),l=document.getElementById("ba-number"),c=document.getElementById("ba-account"),p=document.getElementById("ba-active");n&&(n.value=""),s&&(s.value=""),r&&(r.value=""),l&&(l.value=""),c&&(c.value=""),p&&(p.checked=!0);const u=document.getElementById("ba-form-title");u&&(u.innerHTML='<i class="fas fa-plus-circle text-blue-600 mr-2"></i> Nueva Cuenta / Método');const f=document.getElementById("btn-ba-clear");f&&(f.style.display="none")},window.editBankAccount=n=>{var y,i;const s=t.find(d=>d.id===n);if(!s)return;a=n;const r=document.getElementById("ba-id"),l=document.getElementById("ba-name"),c=document.getElementById("ba-bank"),p=document.getElementById("ba-number"),u=document.getElementById("ba-account"),f=document.getElementById("ba-active");r&&(r.value=n),l&&(l.value=s.name),c&&(c.value=s.bank),p&&(p.value=s.number),u&&(u.value=s.account_id||""),f&&(f.checked=!!s.active);const w=document.getElementById("ba-form-title");w&&(w.innerHTML='<i class="fas fa-edit text-orange-500 mr-2"></i> Editar Cuenta / Método');const v=document.getElementById("btn-ba-clear");v&&(v.style.display="block"),(y=document.getElementById("ba-name"))==null||y.scrollIntoView({behavior:"smooth",block:"center"}),(i=document.getElementById("ba-name"))==null||i.focus()},window.saveBankAccountRecord=async()=>{const n=document.getElementById("ba-name"),s=document.getElementById("ba-bank"),r=document.getElementById("ba-number"),l=document.getElementById("ba-account"),c=document.getElementById("ba-active"),p=(n==null?void 0:n.value.trim())||"",u=(s==null?void 0:s.value.trim())||"",f=(r==null?void 0:r.value.trim())||"",w=(l==null?void 0:l.value)||"",v=(c==null?void 0:c.checked)??!0;if(!p||!u||!f||!w){k("Por favor completa todos los campos obligatorios.","warning");return}if(!a){const d=t.find(h=>h.number.trim().toLowerCase()===f.toLowerCase());if(d){k(`Ya existe una cuenta con el número "${f}" (${d.bank} - ${d.name}).`,"warning");return}}const y={name:p,bank:u,number:f,account_id:w,active:v,currency:"COP"},i=document.getElementById("btn-ba-save");i&&(i.disabled=!0,i.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Guardando...');try{const d=U();a?(await d.update("bank_accounts",a,y),k("Cuenta bancaria actualizada correctamente.","success")):(await d.create("bank_accounts",y),k("Cuenta bancaria registrada correctamente.","success")),window.clearBankAccountForm(),await window.refreshBankAccountsList()}catch(d){console.error("[BankAccount Save Error]",d),k(`Error al guardar: ${d.message}`,"error")}finally{i&&(i.disabled=!1,i.innerHTML='<i class="fas fa-save mr-1"></i> Guardar')}},window.deleteBankAccountRecord=async n=>{try{await U().get("bank_accounts",n)}catch{k("Esta cuenta ya no existe en el sistema.","warning"),await window.refreshBankAccountsList();return}let s=0;try{const r=U().escapeFilterValue(n);s=(await U().listAll("bank_movements",{filter:`bank_account_id="${r}"`})).length}catch{}if(s>0){k(`No es posible eliminar: esta cuenta bancaria contiene ${s} movimiento(s) contable(s) vinculados. Desactívala si prefieres no usarla.`,"warning");return}if(confirm("¿Estás seguro de que deseas eliminar esta cuenta bancaria? Esta acción no se puede deshacer."))try{await U().delete("bank_accounts",n),k("Cuenta bancaria eliminada con éxito.","success"),await window.refreshBankAccountsList()}catch(r){k(`Error al eliminar: ${r.message}`,"error")}},window.toggleBankAccountActiveRecord=async(n,s)=>{try{await U().update("bank_accounts",n,{active:!s}),k("Estado de la cuenta actualizado.","success"),await window.refreshBankAccountsList()}catch(r){k(`Error al actualizar estado: ${r.message}`,"error")}},window.refreshBankAccountsList=async()=>{const n=document.querySelector("#bank-accounts-table tbody");if(n)try{t=await U().listAll("bank_accounts",{sort:"name",expand:"account_id"}),window.renderBankAccountsRows(t)}catch(s){n.innerHTML=`<tr><td colspan="6" class="text-center py-6 text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>Error al cargar listado: ${s.message}</td></tr>`}},window.renderBankAccountsRows=n=>{const s=document.querySelector("#bank-accounts-table tbody");if(s){if(!n.length){s.innerHTML='<tr><td colspan="6" class="text-center py-8 text-gray-400">No hay cuentas bancarias registradas.</td></tr>';return}s.innerHTML=n.map(r=>{var l;return`
      <tr class="hover:bg-gray-50/50 transition-colors duration-150 border-b border-gray-100">
        <td class="px-4 py-3 font-semibold text-gray-900">${x(r.bank)}</td>
        <td class="px-4 py-3 text-gray-600">${x(r.number)}</td>
        <td class="px-4 py-3 font-medium text-gray-700">${x(r.name)}</td>
        <td class="px-4 py-3 text-gray-500">
          ${(l=r.expand)!=null&&l.account_id?`<span class="bg-gray-100 text-gray-800 font-bold px-2 py-0.5 rounded mr-1">${r.expand.account_id.code}</span> ${x(r.expand.account_id.name)}`:'<span class="text-gray-400 font-normal">No asignada</span>'}
        </td>
        <td class="px-4 py-3 text-center">
          <button class="btn btn-outline py-0.5 px-2 text-[10px] ${r.active?"text-emerald-600 border-emerald-200 bg-emerald-50/20":"text-gray-400 border-gray-200"}"
                  onclick="window.toggleBankAccountActiveRecord('${r.id}', ${r.active})">
            ${r.active?"Activo":"Inactivo"}
          </button>
        </td>
        <td class="px-4 py-3 text-right space-x-1">
          <button class="btn btn-outline py-1 px-2 text-[10px] text-blue-600 border-blue-200 bg-blue-50/15"
                  onclick="window.editBankAccount('${r.id}')" title="Editar">
            <i class="fas fa-pen"></i>
          </button>
          <button class="btn btn-danger py-1 px-2 text-[10px]"
                  onclick="window.deleteBankAccountRecord('${r.id}')" title="Eliminar">
            <i class="fas fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `}).join("")}},window.filterBankAccountsTable=()=>{const n=document.getElementById("ba-search"),s=(n==null?void 0:n.value.trim().toLowerCase())||"";if(!s){window.renderBankAccountsRows(t);return}const r=t.filter(l=>{var c;return l.bank.toLowerCase().includes(s)||l.number.toLowerCase().includes(s)||l.name.toLowerCase().includes(s)||((c=l.expand)==null?void 0:c.account_id)&&(l.expand.account_id.code.includes(s)||l.expand.account_id.name.toLowerCase().includes(s))});window.renderBankAccountsRows(r)};try{const n=U(),s=document.getElementById("ba-account"),r=await n.listAll("accounts",{filter:"level>=3",sort:"code"});s&&(s.innerHTML='<option value="">Selecciona la cuenta PUC...</option>'+r.map(l=>`<option value="${l.id}">${l.code} - ${l.name}</option>`).join("")),await window.refreshBankAccountsList()}catch(n){k(`Error al cargar datos auxiliares: ${n.message}`,"error")}}window.registerModule&&(window.registerModule("recaudos",pt),window.registerModule("egresos",ut),window.registerModule("cuentas-bancarias",Bt));window.showRecaudosScreen=pt;window.showEgresosScreen=ut;window.showBankAccountsScreen=Bt;window.openRecaudoModal=$t;window.openPagoModal=kt;window.openTesoreriaConfigModal=At;window.openEgresosConfigModal=It;window._toggleModalManualMode=ft;window._saveTransaccionTeso=Ct;window._updateMontoIndicator=_e;window._changeTesoOrigen=_changeTesoOrigen;window._toggleTesoRetenciones=Dt;window._applyDefaultRetenciones=Et;window._recalculateTesoNeto=fe;window._handleRetInput=St;window._handleAjustePesoInput=window._handleAjustePesoInput;window._autoAjustarPeso=window._autoAjustarPeso;window._updateTesoDocNumberPlaceholder=gt;
