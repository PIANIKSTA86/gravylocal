const U=(e,a,o,s)=>{const n=window.gravyInfoTip;return typeof n=="function"?n({title:e,whatIs:a,purpose:o,howItWorks:s}):""},r=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),O=e=>String(e||"").replace(/[^a-zA-Z0-9_-]/g,""),g=e=>typeof formatCOP=="function"?formatCOP(e||0):"$"+Number(e||0).toLocaleString("es-CO",{minimumFractionDigits:0,maximumFractionDigits:0});let S="",V=[],ue=[],be=[],W=[],me=[],z=[];async function xe(){const[e,a,o,s,n,c]=await Promise.all([pb.collection("const_projects").getFullList({sort:"code",expand:"client_id,cost_center_id,warehouse_id"}).catch(()=>[]),pb.collection("third_parties").getFullList({sort:"name",filter:"active = true"}).catch(()=>[]),pb.collection("cost_centers").getFullList({sort:"code"}).catch(()=>[]),pb.collection("warehouses").getFullList({sort:"name"}).catch(()=>[]),pb.collection("accounts").getFullList({sort:"code"}).catch(()=>[]),pb.collection("products").getFullList({sort:"name",filter:"active = true"}).catch(()=>[])]);V=e,ue=a,be=o,W=s,me=n,z=c,!S&&V.length>0&&(S=V[0].id)}function te(){return`
    <div class="flex items-center gap-2">
      <label class="text-xs font-semibold text-slate-600">Obra:</label>
      <select data-const-project-select class="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white min-w-[220px]">
        ${V.map(a=>`<option value="${r(a.id)}" ${a.id===S?"selected":""}>${r(a.code)} — ${r(a.name)}</option>`).join("")||'<option value="">Sin obras creadas</option>'}
      </select>
    </div>
  `}function G(e,a){var o;(o=e.querySelector("[data-const-project-select]"))==null||o.addEventListener("change",s=>{S=s.target.value,a()})}async function fe(e){var o;const a=V.map(s=>{var l,m,f,w,k,h;const n=Number(s.advance_total||0),c=Number(s.advance_amortized||0),p=Math.max(0,n-c),t=((m=(l=s.expand)==null?void 0:l.client_id)==null?void 0:m.name)||"Cliente",u=((w=(f=s.expand)==null?void 0:f.cost_center_id)==null?void 0:w.name)||"Sin Centro Costos",d=((h=(k=s.expand)==null?void 0:k.warehouse_id)==null?void 0:h.name)||"Sin Bodega";return`
      <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
        <div class="flex items-start justify-between gap-2 mb-2">
          <div>
            <span class="text-[11px] font-mono text-indigo-600 font-semibold">${r(s.code)}</span>
            <h3 class="text-sm font-bold text-slate-800">${r(s.name)}</h3>
            <p class="text-xs text-slate-500">${r(t)}</p>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${s.contract_type==="AIU"?"bg-amber-50 text-amber-700 border border-amber-200":"bg-sky-50 text-sky-700 border border-sky-200"}">${r(s.contract_type)}</span>
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs my-3 bg-slate-50 p-2.5 rounded-lg">
          <div>
            <span class="text-slate-400 block text-[10px]">Valor Contrato</span>
            <span class="font-bold text-slate-700">${g(s.contract_value||0)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">Anticipo x Amortizar</span>
            <span class="font-bold text-slate-700">${g(p)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">Centro Costos</span>
            <span class="font-medium text-slate-600 truncate block">${r(u)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">Bodega Obra</span>
            <span class="font-medium text-slate-600 truncate block">${r(d)}</span>
          </div>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-slate-100">
          <span class="text-[11px] text-slate-500">Retegarantía: <strong>${Number(s.retention_pct||0)}%</strong></span>
          <button type="button" data-open-proj-budget="${r(s.id)}" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">
            Presupuesto APU <i class="fas fa-arrow-right ml-1"></i>
          </button>
        </div>
      </div>
    `}).join("");e.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-helmet-safety text-amber-600 mr-2"></i>Obras y Contratos</h2>
        ${U("Obras y Contratos","Registro maestro de cada proyecto de construcción.","Centraliza modalidad (AIU o Todo Costo), bodega de obra y centro de costos.","Vincule un cliente, un centro de costos y una bodega para consolidar ingresos y costos.")}
      </div>
      <button type="button" data-new-const-project class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm">
        <i class="fas fa-plus mr-1"></i> Nueva Obra
      </button>
    </div>
    ${a?`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">${a}</div>`:'<div class="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center text-slate-500 text-xs">No hay obras registradas. Haz clic en <strong>Nueva Obra</strong> para iniciar.</div>'}
  `,(o=e.querySelector("[data-new-const-project]"))==null||o.addEventListener("click",()=>_e(e)),e.querySelectorAll("[data-open-proj-budget]").forEach(s=>{s.addEventListener("click",()=>{S=s.dataset.openProjBudget,typeof window.navigate=="function"?window.navigate("const-presupuesto"):M(e)})})}async function M(e){var t,u;const a=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-calculator text-indigo-600 mr-2"></i>Presupuesto APU y Control</h2>
        ${U("Presupuesto y APU","Estructura de capítulos e ítems con Análisis de Precios Unitarios.","Controla el costo estimado frente a lo comprometido y ejecutado en obra.","Cree capítulos, agregue ítems con cantidad y precio unitario, y monitoree el semáforo de desviación.")}
      </div>
      ${te()}
    </div>
  `;if(!S){e.innerHTML=a+'<div class="p-6 bg-white rounded-xl border text-xs text-slate-500">Crea primero una obra en la sección <strong>Obras</strong>.</div>',G(e,()=>M(e));return}let o=null;try{o=await pb.send(`/api/const/projects/${S}/budget-vs-actual`,{method:"GET"})}catch(d){showToast("Error cargando presupuesto: "+((d==null?void 0:d.message)||d),"error")}const s=(o==null?void 0:o.summary)||{total_budget:0,total_committed:0,total_executed:0,variance:0},n=(o==null?void 0:o.chapters)||[],c=(o==null?void 0:o.items)||[];let p="";n.length>0&&(p=n.map(d=>{const l=c.filter(h=>h.chapter_id===d.id),m=l.reduce((h,L)=>h+Number(L.budget_total||0),0),f=l.reduce((h,L)=>h+Number(L.executed||0),0),w=`
        <tr class="bg-slate-100/90 border-b border-slate-200 text-xs">
          <td class="py-2 px-3 font-mono font-bold text-indigo-700">${r(d.code)}</td>
          <td colspan="3" class="py-2 px-3 font-bold text-slate-800"><i class="fas fa-folder-open text-amber-500 mr-1.5"></i>${r(d.name)}</td>
          <td class="py-2 px-3 text-right font-bold text-slate-800">${g(m)}</td>
          <td class="py-2 px-3"></td>
          <td class="py-2 px-3 text-right font-bold text-indigo-700">${g(f)}</td>
          <td class="py-2 px-3"></td>
          <td class="py-2 px-3 text-center">
            <div class="inline-flex items-center gap-1">
              <button type="button" data-add-item-chapter="${r(d.id)}" title="Agregar ítem" class="px-2 py-0.5 bg-white border border-indigo-200 hover:bg-indigo-50 text-indigo-700 rounded text-[11px] font-semibold">
                <i class="fas fa-plus mr-0.5"></i> Ítem
              </button>
              <button type="button" data-edit-chapter="${r(d.id)}" title="Editar capítulo" class="p-1 text-slate-500 hover:text-indigo-600 rounded">
                <i class="fas fa-pen-to-square"></i>
              </button>
              <button type="button" data-del-chapter="${r(d.id)}" title="Eliminar capítulo" class="p-1 text-slate-500 hover:text-rose-600 rounded">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      `,k=l.length>0?l.map(h=>{const L=h.status_flag==="OVER_BUDGET"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">Sobrecosto</span>':h.status_flag==="WARNING"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Alerta ≥85%</span>':'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Normal</span>';return`
              <tr class="border-b border-slate-100 hover:bg-slate-50 text-xs">
                <td class="py-2 px-3 pl-6 font-mono text-slate-600">${r(h.code)}</td>
                <td class="py-2 px-3 font-medium text-slate-800">${r(h.description)}</td>
                <td class="py-2 px-3 text-center text-slate-500">${r(h.unit)}</td>
                <td class="py-2 px-3 text-right">${Number(h.budget_qty||0)}</td>
                <td class="py-2 px-3 text-right font-semibold">${g(h.budget_total)}</td>
                <td class="py-2 px-3 text-right text-amber-700">${g(h.committed)}</td>
                <td class="py-2 px-3 text-right text-indigo-700 font-semibold">${g(h.executed)}</td>
                <td class="py-2 px-3 text-center">${h.pct_used}%</td>
                <td class="py-2 px-3 text-center">
                  <div class="inline-flex items-center gap-1.5">
                    ${L}
                    <button type="button" data-edit-apu="${r(h.id)}" title="Editar ítem" class="p-1 text-slate-400 hover:text-indigo-600 rounded">
                      <i class="fas fa-pen-to-square"></i>
                    </button>
                    <button type="button" data-del-apu="${r(h.id)}" title="Eliminar ítem" class="p-1 text-slate-400 hover:text-rose-600 rounded">
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            `}).join(""):'<tr><td colspan="9" class="py-2 px-6 text-[11px] text-slate-400 italic border-b border-slate-100">Sin ítems APU en este capítulo todavía.</td></tr>';return w+k}).join("")),e.innerHTML=a+`
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Presupuestado ${U("Presupuestado","Valor total estimado según el APU.","Sirve de línea base para medir desviaciones.","Suma Cantidad x Precio Unitario de todos los ítems.")}</span>
        <div class="text-base font-bold text-slate-800 mt-1">${g(s.total_budget)}</div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Comprometido ${U("Comprometido","Órdenes de compra abiertas de la obra.","Anticipa salidas de dinero antes de recibir factura.","Lee órdenes de compra vinculadas a esta obra.")}</span>
        <div class="text-base font-bold text-amber-600 mt-1">${g(s.total_committed)}</div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Ejecutado Real ${U("Ejecutado Real","Costo real consumido en obra.","Incluye requisiciones de almacén, compras directas y nómina del centro de costos.","Consolida salidas de bodega + facturas + asientos contables clase 7/5.")}</span>
        <div class="text-base font-bold text-indigo-600 mt-1">${g(s.total_executed)}</div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-3">
        <span class="text-[11px] text-slate-500">Disponible</span>
        <div class="text-base font-bold ${s.variance<0?"text-rose-600":"text-emerald-600"} mt-1">${g(s.variance)}</div>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <h3 class="text-sm font-bold text-slate-800">Capítulos e Ítems APU (${n.length} capítulos)</h3>
      <div class="flex gap-2">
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
          ${p||'<tr><td colspan="9" class="py-6 text-center text-xs text-slate-400">Sin ítems APU registrados en esta obra.</td></tr>'}
        </tbody>
      </table>
    </div>
  `,G(e,()=>M(e)),(t=e.querySelector("[data-new-chapter]"))==null||t.addEventListener("click",()=>ee(e,void 0,n)),(u=e.querySelector("[data-new-apu-item]"))==null||u.addEventListener("click",()=>X(e,n,void 0,void 0,c)),e.querySelectorAll("[data-add-item-chapter]").forEach(d=>{d.addEventListener("click",()=>{const l=d.dataset.addItemChapter;X(e,n,l,void 0,c)})}),e.querySelectorAll("[data-edit-chapter]").forEach(d=>{d.addEventListener("click",()=>{const l=n.find(m=>m.id===d.dataset.editChapter);l&&ee(e,l,n)})}),e.querySelectorAll("[data-del-chapter]").forEach(d=>{d.addEventListener("click",async()=>{const l=d.dataset.delChapter,m=n.find(w=>w.id===l),f=c.filter(w=>w.chapter_id===l);if(f.some(w=>Number(w.executed_qty||0)>0||Number(w.executed||0)>0)){showToast("No puedes eliminar un capítulo con ítems ya ejecutados o facturados.","error");return}if(confirm(`¿Eliminar el capítulo "${(m==null?void 0:m.name)||""}"${f.length?` y sus ${f.length} ítems`:""}?`))try{await pb.collection("const_chapters").delete(l),showToast("Capítulo eliminado","success"),await M(e)}catch(w){showToast((w==null?void 0:w.message)||"Error eliminando capítulo","error")}})}),e.querySelectorAll("[data-edit-apu]").forEach(d=>{d.addEventListener("click",()=>{const l=c.find(m=>m.id===d.dataset.editApu);l&&X(e,n,l.chapter_id,l,c)})}),e.querySelectorAll("[data-del-apu]").forEach(d=>{d.addEventListener("click",async()=>{const l=d.dataset.delApu,m=c.find(f=>f.id===l);if(m&&(Number(m.executed_qty||0)>0||Number(m.executed||0)>0)){showToast("No puedes eliminar un ítem APU que ya tiene ejecución o facturación.","error");return}if(confirm(`¿Eliminar el ítem APU "${(m==null?void 0:m.description)||""}"?`))try{await pb.collection("const_apu_items").delete(l),showToast("Ítem APU eliminado","success"),await M(e)}catch(f){showToast((f==null?void 0:f.message)||"Error eliminando ítem APU","error")}})})}const ae="const_req_numbering_v1",se="const_act_numbering_v1";async function oe(e,a){const o={prefix:a,next_number:1,padding:4};try{const s=await pb.collection("settings").getFirstListItem(`key = "${e}"`),n=JSON.parse(s.value||"{}");return{recordId:s.id,cfg:{prefix:typeof n.prefix=="string"?n.prefix:a,next_number:Math.max(1,Number(n.next_number||1)),padding:Math.max(1,Math.min(8,Number(n.padding||4)))}}}catch{return{recordId:null,cfg:o}}}async function re(e,a,o){const s={key:e,value:JSON.stringify(a)};if(o)await pb.collection("settings").update(o,s);else{const n=await oe(e,a.prefix);n.recordId?await pb.collection("settings").update(n.recordId,s):await pb.collection("settings").create(s)}}function D(e,a,o){return`${e}${String(Math.max(1,a)).padStart(o,"0")}`}async function ve(e,a,o,s){const{recordId:n,cfg:c}=await oe(e,a),p=await pb.collection(o).getFullList({fields:`id,${s}`}).catch(()=>[]);let t=0;const u=c.prefix||"";for(const l of p){const m=String(l[s]||"").trim();if(u&&m.startsWith(u)){const f=m.slice(u.length);/^\d+$/.test(f)&&(t=Math.max(t,Number(f)))}else!u&&/^\d+$/.test(m)&&(t=Math.max(t,Number(m)))}const d=Math.max(c.next_number,t+1);return{suggestion:D(u,d,c.padding),nextSeq:d,cfg:c,recordId:n}}const he=(e,a)=>re(ae,e,a),ge=()=>ve(ae,"RQ-","const_requisitions","number"),we=()=>ve(se,"ACT-","const_progress_acts","code");function ye(e,a,o,s){oe(a,o).then(({recordId:n,cfg:c})=>{Y(e,`
      <div class="grid grid-cols-3 gap-3 text-xs">
        <div>
          <label class="font-semibold block mb-1">Prefijo</label>
          <input id="rn-prefix" class="w-full border rounded-lg px-2.5 py-1.5" value="${r(c.prefix)}" placeholder="${r(o)}">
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
          Vista previa: <strong id="rn-preview" class="font-mono text-indigo-700">${r(D(c.prefix,c.next_number,c.padding))}</strong>
        </div>
      </div>
    `,async p=>{const t=p.querySelector("#rn-prefix").value.trim(),u=Math.max(1,Math.floor(Number(p.querySelector("#rn-next").value||1))),d=Math.max(1,Math.min(8,Math.floor(Number(p.querySelector("#rn-pad").value||4))));await re(a,{prefix:t,next_number:u,padding:d},n),showToast("Numeración actualizada","success"),await s()}),setTimeout(()=>{const p=document.getElementById("rn-prefix"),t=document.getElementById("rn-next"),u=document.getElementById("rn-pad"),d=document.getElementById("rn-preview"),l=()=>{d&&p&&t&&u&&(d.textContent=D(p.value.trim(),Number(t.value||1),Number(u.value||4)))};p==null||p.addEventListener("input",l),t==null||t.addEventListener("input",l),u==null||u.addEventListener("input",l)},30)})}function ie(e){ye("Configurar Numeración de Requisiciones",ae,"RQ-",()=>F(e))}function ne(e){ye("Configurar Numeración de Actas",se,"ACT-",()=>B(e))}async function F(e){var n,c,p;const a=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-boxes-packing text-emerald-600 mr-2"></i>Requisiciones y Almacén de Obra</h2>
        ${U("Aprobar Salida","Despacho físico de materiales desde la bodega de obra.","Descuenta el stock de la bodega de obra y traslada el costo al proyecto.","Crea una SALIDA en Inventarios y genera el asiento Débito Costo (71xx) vs Crédito Inventario (14xx).")}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        ${te()}
        <button type="button" data-config-req-num title="Configurar numeración secuencial" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg">
          <i class="fas fa-hashtag mr-1"></i> Numeración
        </button>
        ${S?'<button type="button" data-new-req class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg"><i class="fas fa-plus mr-1"></i> Nueva Requisición</button>':""}
      </div>
    </div>
  `;if(!S){e.innerHTML=a+'<div class="p-6 bg-white rounded-xl border text-xs text-slate-500">Crea primero una obra en la sección <strong>Obras</strong>.</div>',G(e,()=>F(e)),(n=e.querySelector("[data-config-req-num]"))==null||n.addEventListener("click",()=>ie(e));return}const o=await pb.collection("const_requisitions").getFullList({filter:`project_id = "${O(S)}"`,sort:"-date,-created",expand:"warehouse_id"}).catch(()=>[]),s=o.map(t=>{var d,l;const u=t.status==="approved"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Aprobada</span>':t.status==="voided"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">Anulada</span>':'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Borrador</span>';return`
      <tr class="border-b border-slate-100 text-xs hover:bg-slate-50">
        <td class="py-2.5 px-3 font-mono font-semibold">${r(t.number)}</td>
        <td class="py-2.5 px-3">${r(t.date)}</td>
        <td class="py-2.5 px-3">${r(((l=(d=t.expand)==null?void 0:d.warehouse_id)==null?void 0:l.name)||"-")}</td>
        <td class="py-2.5 px-3">${r(t.requested_by||"-")}</td>
        <td class="py-2.5 px-3 text-right font-semibold">${g(t.total_cost||0)}</td>
        <td class="py-2.5 px-3 text-center">${u}</td>
        <td class="py-2.5 px-3 text-right">
          <div class="inline-flex items-center gap-1">
            <button type="button" data-view-req="${r(t.id)}" title="Ver detalle" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
              <i class="fas fa-eye"></i>
            </button>
            ${t.status==="draft"?`
              <button type="button" data-edit-req="${r(t.id)}" title="Editar borrador" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
                <i class="fas fa-pen-to-square"></i>
              </button>
              <button type="button" data-del-req="${r(t.id)}" title="Eliminar borrador" class="p-1.5 text-slate-500 hover:text-rose-600 rounded">
                <i class="fas fa-trash"></i>
              </button>
              <button type="button" data-approve-req="${r(t.id)}" class="ml-1 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[11px] font-semibold">Aprobar Salida</button>
            `:'<span class="text-[11px] text-slate-400 ml-1">Contabilizada</span>'}
          </div>
        </td>
      </tr>
    `}).join("");e.innerHTML=a+`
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
  `,G(e,()=>F(e)),(c=e.querySelector("[data-config-req-num]"))==null||c.addEventListener("click",()=>ie(e)),(p=e.querySelector("[data-new-req]"))==null||p.addEventListener("click",()=>ce(e)),e.querySelectorAll("[data-view-req]").forEach(t=>{t.addEventListener("click",()=>{const u=o.find(d=>d.id===t.dataset.viewReq);u&&Ee(u)})}),e.querySelectorAll("[data-edit-req]").forEach(t=>{t.addEventListener("click",()=>{const u=o.find(d=>d.id===t.dataset.editReq);u&&ce(e,u)})}),e.querySelectorAll("[data-del-req]").forEach(t=>{t.addEventListener("click",async()=>{const u=t.dataset.delReq,d=o.find(l=>l.id===u);if(confirm(`¿Eliminar la requisición en borrador "${(d==null?void 0:d.number)||""}"?`))try{await pb.collection("const_requisitions").delete(u),showToast("Requisición eliminada","success"),await F(e)}catch(l){showToast((l==null?void 0:l.message)||"Error eliminando requisición","error")}})}),e.querySelectorAll("[data-approve-req]").forEach(t=>{t.addEventListener("click",async()=>{var d;const u=t.dataset.approveReq;try{const l=await pb.send(`/api/const/requisitions/${u}/approve`,{method:"POST"});showToast(`Salida aprobada por ${g(l.total_cost||0)}`,"success"),(d=l.warnings)!=null&&d.length&&showToast(l.warnings[0],"warning"),F(e)}catch(l){showToast((l==null?void 0:l.message)||"Error aprobando requisición","error")}})})}async function B(e){var n,c,p;const a=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <h2 class="text-base font-bold text-slate-800"><i class="fas fa-file-invoice-dollar text-amber-600 mr-2"></i>Actas de Avance y Liquidación AIU</h2>
        ${U("Facturación AIU","Liquidación tributaria para contratos de construcción (Art. 462-1 ET).","Aplica IVA 19% únicamente sobre la Utilidad, amortiza anticipo y descuenta retegarantía.","Genera una factura en Ventas con líneas separadas para Costo Directo, A, I y Utilidad lista para DIAN.")}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        ${te()}
        <button type="button" data-config-act-num title="Configurar numeración estándar de actas" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg">
          <i class="fas fa-hashtag mr-1"></i> Numeración
        </button>
        ${S?'<button type="button" data-new-act class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg"><i class="fas fa-plus mr-1"></i> Nueva Acta</button>':""}
      </div>
    </div>
  `;if(!S){e.innerHTML=a+'<div class="p-6 bg-white rounded-xl border text-xs text-slate-500">Crea primero una obra en la sección <strong>Obras</strong>.</div>',G(e,()=>B(e)),(n=e.querySelector("[data-config-act-num]"))==null||n.addEventListener("click",()=>ne(e));return}const o=await pb.collection("const_progress_acts").getFullList({filter:`project_id = "${O(S)}"`,sort:"-act_number"}).catch(()=>[]),s=o.map(t=>{const u=t.status==="approved"||t.status==="draft",d=t.status==="pending_billing",l=t.status==="invoiced"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Facturada</span>':d?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200">En Ventas (Borrador)</span>':t.status==="voided"?'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">Anulada</span>':'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Pendiente Facturar</span>';return`
      <tr class="border-b border-slate-100 text-xs hover:bg-slate-50">
        <td class="py-2.5 px-3 font-mono font-semibold">#${t.act_number} (${r(t.code)})</td>
        <td class="py-2.5 px-3">${r(t.date)}</td>
        <td class="py-2.5 px-3 text-right">${g(t.gross_amount||0)}</td>
        <td class="py-2.5 px-3 text-right">${g((t.admin_amount||0)+(t.imprevistos_amount||0)+(t.utilidad_amount||0))}</td>
        <td class="py-2.5 px-3 text-right">${g(t.iva_amount||0)}</td>
        <td class="py-2.5 px-3 text-right text-amber-700">-${g(t.advance_amortization||0)}</td>
        <td class="py-2.5 px-3 text-right text-slate-600">-${g(t.retention_amount||0)}</td>
        <td class="py-2.5 px-3 text-right font-bold text-indigo-700">${g(t.net_payable||0)}</td>
        <td class="py-2.5 px-3 text-center">${l}</td>
        <td class="py-2.5 px-3 text-right">
          <div class="inline-flex items-center gap-1">
            <button type="button" data-view-act="${r(t.id)}" title="Ver detalle" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
              <i class="fas fa-eye"></i>
            </button>
            ${u?`
              <button type="button" data-edit-act="${r(t.id)}" title="Editar acta" class="p-1.5 text-slate-500 hover:text-indigo-600 rounded">
                <i class="fas fa-pen-to-square"></i>
              </button>
              <button type="button" data-del-act="${r(t.id)}" title="Eliminar acta" class="p-1.5 text-slate-500 hover:text-rose-600 rounded">
                <i class="fas fa-trash"></i>
              </button>
              <button type="button" data-invoice-act="${r(t.id)}" class="ml-1 px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[11px] font-semibold">Enviar a Ventas</button>
            `:d&&t.invoice_id?`
              <button type="button" data-open-draft-inv="${r(t.invoice_id)}" class="ml-1 px-2.5 py-1 bg-sky-600 hover:bg-sky-700 text-white rounded text-[11px] font-semibold">Completar en Ventas</button>
            `:""}
          </div>
        </td>
      </tr>
    `}).join("");e.innerHTML=a+`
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
  `,G(e,()=>B(e)),(c=e.querySelector("[data-config-act-num]"))==null||c.addEventListener("click",()=>ne(e)),(p=e.querySelector("[data-new-act]"))==null||p.addEventListener("click",()=>pe(e,o)),e.querySelectorAll("[data-view-act]").forEach(t=>{t.addEventListener("click",()=>{const u=o.find(d=>d.id===t.dataset.viewAct);u&&Se(u)})}),e.querySelectorAll("[data-edit-act]").forEach(t=>{t.addEventListener("click",()=>{const u=o.find(d=>d.id===t.dataset.editAct);u&&pe(e,o,u)})}),e.querySelectorAll("[data-del-act]").forEach(t=>{t.addEventListener("click",async()=>{const u=t.dataset.delAct,d=o.find(l=>l.id===u);if(confirm(`¿Eliminar el Acta #${(d==null?void 0:d.act_number)||""} (${(d==null?void 0:d.code)||""})?`))try{await pb.collection("const_progress_acts").delete(u),showToast("Acta eliminada","success"),await B(e)}catch(l){showToast((l==null?void 0:l.message)||"Error eliminando acta","error")}})}),e.querySelectorAll("[data-invoice-act]").forEach(t=>{t.addEventListener("click",async()=>{var d;const u=t.dataset.invoiceAct;try{const l=await pb.send(`/api/const/acts/${u}/invoice`,{method:"POST"});showToast(`Pre-factura enviada a Ventas en Borrador. Neto estimado: ${g(((d=l.breakdown)==null?void 0:d.net_payable)||0)}`,"success"),B(e)}catch(l){showToast((l==null?void 0:l.message)||"Error enviando acta a Ventas","error")}})}),e.querySelectorAll("[data-open-draft-inv]").forEach(t=>{t.addEventListener("click",async()=>{const u=t.dataset.openDraftInv;typeof window.navigate=="function"&&await window.navigate("ventas"),setTimeout(()=>{typeof window.editSalesInvoice=="function"&&window.editSalesInvoice(u)},250)})})}function Y(e,a,o){var n;const s=document.createElement("div");s.className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",s.innerHTML=`
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">${r(e)}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600">&times;</button>
      </div>
      <div class="p-5 space-y-3 max-h-[75vh] overflow-y-auto">${a}</div>
      <div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
        <button type="button" data-close-modal class="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-300 rounded-lg">Cancelar</button>
        <button type="button" data-save-modal class="px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">Guardar</button>
      </div>
    </div>
  `,document.body.appendChild(s),s.querySelectorAll("[data-close-modal]").forEach(c=>c.addEventListener("click",()=>s.remove())),(n=s.querySelector("[data-save-modal]"))==null||n.addEventListener("click",async()=>{var c,p;try{await o(s),s.remove()}catch(t){const u=((c=t==null?void 0:t.data)==null?void 0:c.data)||((p=t==null?void 0:t.response)==null?void 0:p.data),d=u&&typeof u=="object"?Object.entries(u).map(([l,m])=>`${l}: ${(m==null?void 0:m.message)||m}`).join(" | "):"";showToast(((t==null?void 0:t.message)||"Error guardando registro")+(d?` (${d})`:""),"error")}})}function _e(e){const a=ue.map(c=>`<option value="${r(c.id)}">${r(c.name)}</option>`).join(""),o=be.map(c=>`<option value="${r(c.id)}">${r(c.code)} - ${r(c.name)}</option>`).join(""),s=W.map(c=>`<option value="${r(c.id)}">${r(c.name)}</option>`).join(""),n=me.map(c=>`<option value="${r(c.id)}">${r(c.code)} - ${r(c.name)}</option>`).join("");Y("Nueva Obra / Contrato",`
    <div class="grid grid-cols-2 gap-3 text-xs">
      <div><label class="font-semibold block mb-1">Código</label><input id="m-code" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="OBR-001"></div>
      <div><label class="font-semibold block mb-1">Modalidad ${U("Modalidad","Tipo tributario del contrato.","Define si el IVA aplica sobre la Utilidad (AIU) o total.","AIU grava 19% solo sobre Utilidad; Todo Costo sobre el total.")}</label>
        <select id="m-type" class="w-full border rounded-lg px-2.5 py-1.5"><option value="AIU">AIU</option><option value="TODO_COSTO">Todo Costo</option></select>
      </div>
      <div class="col-span-2"><label class="font-semibold block mb-1">Nombre de la Obra</label><input id="m-name" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="Ej. Edificio Parque Central"></div>
      <div class="col-span-2"><label class="font-semibold block mb-1">Cliente</label><select id="m-client" class="w-full border rounded-lg px-2.5 py-1.5">${a}</select></div>
      <div><label class="font-semibold block mb-1">Centro Costos</label><select id="m-cc" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${o}</select></div>
      <div><label class="font-semibold block mb-1">Bodega Obra</label><select id="m-wh" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${s}</select></div>
      <div><label class="font-semibold block mb-1">% Admin (A)</label><input id="m-a" type="number" step="0.1" value="10" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">% Imprev. (I)</label><input id="m-i" type="number" step="0.1" value="5" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">% Utilidad (U)</label><input id="m-u" type="number" step="0.1" value="5" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">Valor Contrato</label><input id="m-val" type="number" value="0" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">% Anticipo ${U("Anticipo","Porcentaje de amortización por acta.","Reduce el saldo del pasivo 2805 en cada cobro.","Se descuenta en cada acta hasta completar el anticipo recibido.")}</label><input id="m-adv-pct" type="number" step="0.1" value="20" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">Anticipo Recibido $</label><input id="m-adv-tot" type="number" value="0" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">% Retegarantía ${U("Retegarantía","Garantía retenida por el cliente.","Asegura calidad de obra hasta la liquidación final.","Se descuenta del neto a pagar en cada acta (PUC 1345/1380).")}</label><input id="m-ret" type="number" step="0.1" value="5" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">% ReteFuente</label><input id="m-rf" type="number" step="0.1" value="2" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">Cuenta Costo (71xx)</label><select id="m-acc-cost" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${n}</select></div>
      <div><label class="font-semibold block mb-1">Cuenta Inventario (14xx)</label><select id="m-acc-inv" class="w-full border rounded-lg px-2.5 py-1.5"><option value="">-- Opcional --</option>${n}</select></div>
    </div>
  `,async c=>{const p=f=>{var w;return((w=c.querySelector(`#${f}`))==null?void 0:w.value)||""},t=p("m-code").trim(),u=p("m-name").trim(),d=p("m-client").trim();if(!t||!u||!d)throw new Error("Código, Nombre y Cliente son obligatorios.");const l=f=>Math.max(0,Math.min(100,isNaN(f)?0:f));S=(await pb.collection("const_projects").create({code:t,name:u,client_id:d,cost_center_id:p("m-cc")||null,warehouse_id:p("m-wh")||null,contract_type:p("m-type"),pct_admin:l(Number(p("m-a"))),pct_imprevistos:l(Number(p("m-i"))),pct_utilidad:l(Number(p("m-u"))),contract_value:Math.max(0,Number(p("m-val")||0)),advance_pct:l(Number(p("m-adv-pct"))),advance_total:Math.max(0,Number(p("m-adv-tot")||0)),advance_amortized:0,retention_pct:l(Number(p("m-ret"))),retefuente_pct:l(Number(p("m-rf")||2)),account_cost_id:p("m-acc-cost")||null,account_inv_id:p("m-acc-inv")||null,status:"active"})).id,showToast("Obra creada correctamente","success"),await xe(),await fe(e)})}function $e(e){const a=new Set(e.map(s=>String(s.code||"").trim().toUpperCase()));let o=e.length+1;for(;a.has(String(o).padStart(2,"0"));)o++;return String(o).padStart(2,"0")}function qe(e,a){const o=String((e==null?void 0:e.code)||"01").trim(),s=new Set(a.map(p=>String(p.code||"").trim().toUpperCase()));let c=a.filter(p=>p.chapter_id===(e==null?void 0:e.id)).length+1;for(;s.has(`${o}.${String(c).padStart(2,"0")}`.toUpperCase());)c++;return`${o}.${String(c).padStart(2,"0")}`}function ee(e,a,o=[]){const s=(a==null?void 0:a.code)||$e(o);Y(a?"Editar Capítulo de Obra":"Nuevo Capítulo de Obra",`
    <div class="grid grid-cols-3 gap-3 text-xs">
      <div><label class="font-semibold block mb-1">Código</label><input id="ch-code" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="01" value="${r(s)}"></div>
      <div class="col-span-2"><label class="font-semibold block mb-1">Nombre del Capítulo</label><input id="ch-name" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="Preliminares y Cimentación" value="${r((a==null?void 0:a.name)||"")}"></div>
      <div><label class="font-semibold block mb-1">Orden</label><input id="ch-order" type="number" min="0" class="w-full border rounded-lg px-2.5 py-1.5" value="${Number((a==null?void 0:a.order_index)??o.length+1)}"></div>
    </div>
  `,async n=>{const c=n.querySelector("#ch-code").value.trim().toUpperCase(),p=n.querySelector("#ch-name").value.trim(),t=Math.max(0,Number(n.querySelector("#ch-order").value||0));if(!c||!p)throw new Error("Código y Nombre son obligatorios.");if(o.find(d=>d.id!==(a==null?void 0:a.id)&&String(d.code||"").trim().toUpperCase()===c))throw new Error(`Ya existe un capítulo con el código "${c}" en esta obra.`);a?(await pb.collection("const_chapters").update(a.id,{code:c,name:p,order_index:t}),showToast("Capítulo actualizado","success")):(await pb.collection("const_chapters").create({project_id:S,code:c,name:p,order_index:t}),showToast("Capítulo creado","success")),await M(e)})}function X(e,a,o,s,n=[]){var d;if(!a||a.length===0){showToast("Primero crea al menos un capítulo para esta obra.","warning"),ee(e,void 0,a);return}const c=(s==null?void 0:s.chapter_id)||o||((d=a[0])==null?void 0:d.id),p=a.find(l=>l.id===c)||a[0],t=(s==null?void 0:s.code)||qe(p,n),u=a.map(l=>`<option value="${r(l.id)}" ${l.id===c?"selected":""}>${r(l.code)} - ${r(l.name)}</option>`).join("");Y(s?"Editar Ítem APU":"Nuevo Ítem APU",`
    <div class="grid grid-cols-2 gap-3 text-xs">
      <div class="col-span-2"><label class="font-semibold block mb-1">Capítulo</label><select id="ai-ch" class="w-full border rounded-lg px-2.5 py-1.5">${u}</select></div>
      <div><label class="font-semibold block mb-1">Código</label><input id="ai-code" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="01.01" value="${r(t)}"></div>
      <div><label class="font-semibold block mb-1">Unidad</label><input id="ai-unit" class="w-full border rounded-lg px-2.5 py-1.5" value="${r((s==null?void 0:s.unit)||"M2")}"></div>
      <div class="col-span-2"><label class="font-semibold block mb-1">Descripción</label><input id="ai-desc" class="w-full border rounded-lg px-2.5 py-1.5" placeholder="Excavación manual en tierra" value="${r((s==null?void 0:s.description)||"")}"></div>
      <div><label class="font-semibold block mb-1">Cantidad Presupuestada</label><input id="ai-qty" type="number" step="0.01" min="0" value="${Number((s==null?void 0:s.budget_qty)??1)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
      <div><label class="font-semibold block mb-1">Precio Unitario</label><input id="ai-price" type="number" step="1" min="0" value="${Number((s==null?void 0:s.unit_price)??0)}" class="w-full border rounded-lg px-2.5 py-1.5"></div>
    </div>
  `,async l=>{const m=l.querySelector("#ai-ch").value,f=l.querySelector("#ai-code").value.trim().toUpperCase(),w=l.querySelector("#ai-desc").value.trim(),k=l.querySelector("#ai-unit").value.trim(),h=Math.max(0,Number(l.querySelector("#ai-qty").value||0)),L=Math.max(0,Number(l.querySelector("#ai-price").value||0));if(!f||!w||!k)throw new Error("Código, Descripción y Unidad son obligatorios.");if(n.find(x=>x.id!==(s==null?void 0:s.id)&&String(x.code||"").trim().toUpperCase()===f))throw new Error(`Ya existe un ítem APU con el código "${f}" en esta obra.`);const i={chapter_id:m,code:f,description:w,unit:k,budget_qty:h,unit_price:L,budget_total:Number((h*L).toFixed(2))};s?(await pb.collection("const_apu_items").update(s.id,i),showToast("Ítem APU actualizado","success")):(await pb.collection("const_apu_items").create({...i,project_id:S,executed_qty:0}),showToast("Ítem APU agregado","success")),await M(e)})}async function Ee(e){var n,c;const o=(await pb.collection("const_requisition_lines").getFullList({filter:`requisition_id = "${O(e.id)}"`,expand:"apu_item_id,product_id"}).catch(()=>[])).map(p=>{var t,u,d;return`
    <tr class="border-b border-slate-100 text-xs">
      <td class="py-2 px-2.5 font-mono text-slate-600">${r((t=p.expand)!=null&&t.apu_item_id?`${p.expand.apu_item_id.code} - ${p.expand.apu_item_id.description}`:"-")}</td>
      <td class="py-2 px-2.5 font-medium text-slate-800">${r(((d=(u=p.expand)==null?void 0:u.product_id)==null?void 0:d.name)||"-")}</td>
      <td class="py-2 px-2.5 text-right">${Number(p.qty||0)}</td>
      <td class="py-2 px-2.5 text-right">${g(p.unit_cost||0)}</td>
      <td class="py-2 px-2.5 text-right font-semibold">${g(p.line_total||0)}</td>
    </tr>
  `}).join(""),s=document.createElement("div");s.className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",s.innerHTML=`
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">Detalle Requisición ${r(e.number)}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
          <div><span class="text-slate-400 block text-[10px]">Fecha</span><strong>${r(e.date)}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Bodega</span><strong>${r(((c=(n=e.expand)==null?void 0:n.warehouse_id)==null?void 0:c.name)||"-")}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Solicitante</span><strong>${r(e.requested_by||"-")}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Costo Total</span><strong class="text-indigo-700">${g(e.total_cost||0)}</strong></div>
        </div>
        ${e.notes?`<div class="text-slate-600"><strong>Notas:</strong> ${r(e.notes)}</div>`:""}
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
  `,document.body.appendChild(s),s.querySelectorAll("[data-close-modal]").forEach(p=>p.addEventListener("click",()=>s.remove()))}async function ce(e,a){var h,L,H;const o=V.find(i=>i.id===S),[s,n,c]=await Promise.all([pb.collection("const_apu_items").getFullList({filter:`project_id = "${O(S)}"`,sort:"code"}).catch(()=>[]),a?Promise.resolve(null):ge(),a?pb.collection("const_requisition_lines").getFullList({filter:`requisition_id = "${O(a.id)}"`,expand:"product_id"}).catch(()=>[]):Promise.resolve([])]);if(s.length===0){showToast("Primero debes registrar al menos un Ítem APU en Presupuesto para asignarlo a la requisición.","warning");return}if(z.length===0){showToast("No hay productos activos en el catálogo para requisitar.","warning");return}if(W.length===0){showToast("No hay bodegas configuradas para despachar la requisición.","warning");return}const p=(a==null?void 0:a.warehouse_id)||(o==null?void 0:o.warehouse_id)||((h=W[0])==null?void 0:h.id)||"",t=W.map(i=>`<option value="${r(i.id)}" ${i.id===p?"selected":""}>${r(i.name)}</option>`).join(""),u=i=>'<option value="">-- Seleccionar Ítem APU --</option>'+s.map(x=>`<option value="${r(x.id)}" ${x.id===i?"selected":""}>${r(x.code)} - ${r(x.description)}</option>`).join(""),d=a?a.number:(n==null?void 0:n.suggestion)||"RQ-0001",l=a?a.date:new Date().toISOString().slice(0,10),m=i=>String(i||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),f=document.createElement("div");f.className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",f.innerHTML=`
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">${a?`Editar Requisición ${r(a.number)}`:"Nueva Requisición de Almacén"}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <label class="font-semibold block mb-1">Número <span class="text-rose-500">*</span></label>
            <input id="rq-num" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 font-mono" value="${r(d)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Fecha <span class="text-rose-500">*</span></label>
            <input id="rq-date" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${r(l)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Solicitante <span class="text-rose-500">*</span></label>
            <input id="rq-by" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" placeholder="Residente de obra" value="${r((a==null?void 0:a.requested_by)||"")}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Bodega Obra <span class="text-rose-500">*</span></label>
            <select id="rq-wh" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5">${t}</select>
          </div>
          <div class="col-span-2 md:col-span-4">
            <label class="font-semibold block mb-1">Notas (opcional)</label>
            <input id="rq-notes" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" placeholder="Observaciones del despacho" value="${r((a==null?void 0:a.notes)||"")}">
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
        <button type="button" data-save-modal class="px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">${a?"Guardar Cambios":"Guardar Borrador"}</button>
      </div>
    </div>
  `,document.body.appendChild(f),f.querySelectorAll("[data-close-modal]").forEach(i=>i.addEventListener("click",()=>f.remove()));const w=f.querySelector("#rq-lines-container"),k=i=>{var N;const x=document.createElement("div");x.className="grid grid-cols-12 gap-2 items-start bg-slate-50 p-2.5 rounded-xl border border-slate-200 rq-line-row",i!=null&&i.id&&(x.dataset.lineId=i.id);const v=i!=null&&i.product_id?z.find(y=>y.id===i.product_id):null,_=(i==null?void 0:i.product_label)||(v?`${v.code||v.sku?`[${v.code||v.sku}] `:""}${v.name}`:"");x.innerHTML=`
      <div class="col-span-12 md:col-span-4">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Ítem APU Destino <span class="text-rose-500">*</span></label>
        <select class="rq-line-apu w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white">${u((i==null?void 0:i.apu_item_id)||"")}</select>
      </div>
      <div class="col-span-9 md:col-span-5 relative">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Buscar Producto / Material <span class="text-rose-500">*</span></label>
        <input type="hidden" class="rq-line-prod-id" value="${r((i==null?void 0:i.product_id)||"")}">
        <div class="relative">
          <input type="text" autocomplete="off" class="rq-line-prod-search w-full border border-slate-300 rounded-lg pl-7 pr-7 py-1.5 bg-white" placeholder="Escribe nombre o código..." value="${r(_)}">
          <i class="fas fa-search absolute left-2.5 top-2 text-slate-400 text-[11px]"></i>
          <button type="button" class="rq-line-prod-clear absolute right-2 top-1.5 text-slate-400 hover:text-rose-600 ${i!=null&&i.product_id?"":"hidden"}" title="Limpiar selección">&times;</button>
        </div>
        <div class="rq-line-prod-results hidden absolute left-0 right-0 z-50 mt-1 bg-white border border-slate-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"></div>
      </div>
      <div class="col-span-3 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Cantidad <span class="text-rose-500">*</span></label>
        <input type="number" step="0.01" min="0.01" class="rq-line-qty w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white text-right" value="${Number((i==null?void 0:i.qty)??1)}">
      </div>
      <div class="col-span-12 md:col-span-1 flex justify-end md:pt-5">
        <button type="button" class="rq-del-line p-1.5 text-slate-400 hover:text-rose-600 rounded" title="Quitar línea"><i class="fas fa-trash"></i></button>
      </div>
    `;const $=x.querySelector(".rq-line-prod-search"),A=x.querySelector(".rq-line-prod-id"),q=x.querySelector(".rq-line-prod-clear"),C=x.querySelector(".rq-line-prod-results"),j=y=>{const P=m(y.trim()),E=(P?z.filter(b=>m(`${b.code||""} ${b.sku||""} ${b.barcode||""} ${b.name||""}`).includes(P)):z).slice(0,25);E.length===0?C.innerHTML=`<div class="px-3 py-2 text-[11px] text-slate-400 italic">Sin coincidencias para "${r(y)}"</div>`:(C.innerHTML=E.map(b=>{const T=b.code||b.sku||b.barcode||"";return`
            <button type="button" data-pick-prod="${r(b.id)}" class="w-full text-left px-3 py-1.5 hover:bg-indigo-50 border-b border-slate-100 last:border-0 flex items-center justify-between gap-2">
              <span class="truncate"><strong class="font-mono text-indigo-700">${T?r(T)+" ":""}</strong>${r(b.name)}</span>
              ${b.unit?`<span class="text-[10px] text-slate-400 shrink-0">${r(b.unit)}</span>`:""}
            </button>
          `}).join(""),C.querySelectorAll("[data-pick-prod]").forEach(b=>{b.addEventListener("mousedown",T=>{T.preventDefault();const R=b.dataset.pickProd,I=z.find(Z=>Z.id===R);if(!I)return;const Q=I.code||I.sku||"";A.value=I.id,$.value=`${Q?`[${Q}] `:""}${I.name}`,q.classList.remove("hidden"),C.classList.add("hidden")})})),C.classList.remove("hidden")};$.addEventListener("focus",()=>j(A.value?"":$.value)),$.addEventListener("input",()=>{A.value="",q.classList.add("hidden"),j($.value)}),$.addEventListener("blur",()=>setTimeout(()=>C.classList.add("hidden"),150)),q.addEventListener("click",()=>{A.value="",$.value="",q.classList.add("hidden"),$.focus()}),(N=x.querySelector(".rq-del-line"))==null||N.addEventListener("click",()=>{if(w.querySelectorAll(".rq-line-row").length<=1){showToast("La requisición debe tener al menos una línea de material.","warning");return}x.remove()}),w.appendChild(x)};a&&c.length>0?c.forEach(i=>{var x;return k({id:i.id,apu_item_id:i.apu_item_id,product_id:i.product_id,product_label:(x=i.expand)!=null&&x.product_id?`${i.expand.product_id.code||i.expand.product_id.sku?`[${i.expand.product_id.code||i.expand.product_id.sku}] `:""}${i.expand.product_id.name}`:"",qty:i.qty})}):k(),(L=f.querySelector("#rq-add-line"))==null||L.addEventListener("click",()=>k()),(H=f.querySelector("[data-save-modal]"))==null||H.addEventListener("click",async()=>{var i,x;try{const v=f.querySelector("#rq-num").value.trim(),_=f.querySelector("#rq-date").value,$=f.querySelector("#rq-by").value.trim(),A=f.querySelector("#rq-wh").value,q=f.querySelector("#rq-notes").value.trim();if(!v)throw new Error("El Número de requisición es obligatorio.");if(!_)throw new Error("La Fecha es obligatoria.");if(!$)throw new Error("El Solicitante es obligatorio.");if(!A)throw new Error("La Bodega de Obra es obligatoria.");const C=Array.from(w.querySelectorAll(".rq-line-row"));if(C.length===0)throw new Error("Agrega al menos un material.");const j=C.map((N,y)=>{const P=N.querySelector(".rq-line-apu").value,E=N.querySelector(".rq-line-prod-id").value,b=Number(N.querySelector(".rq-line-qty").value||0);if(!P)throw new Error(`Línea ${y+1}: El Ítem APU Destino es obligatorio.`);if(!E)throw new Error(`Línea ${y+1}: Debes seleccionar un producto del buscador.`);if(b<=0)throw new Error(`Línea ${y+1}: La cantidad debe ser mayor a 0.`);return{id:N.dataset.lineId||"",apu_item_id:P,product_id:E,qty:b}});if(a){await pb.collection("const_requisitions").update(a.id,{number:v,date:_,requested_by:$,warehouse_id:A,notes:q});const N=new Set(j.filter(y=>y.id).map(y=>y.id));for(const y of c)N.has(y.id)||await pb.collection("const_requisition_lines").delete(y.id);for(const y of j)y.id?await pb.collection("const_requisition_lines").update(y.id,{apu_item_id:y.apu_item_id,product_id:y.product_id,qty:y.qty}):await pb.collection("const_requisition_lines").create({requisition_id:a.id,apu_item_id:y.apu_item_id,product_id:y.product_id,qty:y.qty});showToast("Requisición actualizada","success")}else{const N=await pb.collection("const_requisitions").create({number:v,project_id:S,warehouse_id:A,date:_,requested_by:$,notes:q,status:"draft"});try{for(const y of j)await pb.collection("const_requisition_lines").create({requisition_id:N.id,apu_item_id:y.apu_item_id,product_id:y.product_id,qty:y.qty})}catch(y){throw await pb.collection("const_requisitions").delete(N.id).catch(()=>{}),y}if(n){const y=n.cfg.prefix||"",P=y&&v.startsWith(y)?v.slice(y.length):v,E=/^\d+$/.test(P)?Number(P):n.nextSeq;E>=n.cfg.next_number&&await he({...n.cfg,next_number:E+1},n.recordId).catch(()=>{})}showToast("Requisición creada en borrador","success")}f.remove(),await F(e)}catch(v){const _=((i=v==null?void 0:v.data)==null?void 0:i.data)||((x=v==null?void 0:v.response)==null?void 0:x.data),$=_&&typeof _=="object"?Object.entries(_).map(([A,q])=>`${A}: ${(q==null?void 0:q.message)||q}`).join(" | "):"";showToast(((v==null?void 0:v.message)||"Error guardando requisición")+($?` (${$})`:""),"error")}})}async function Se(e){const o=(await pb.collection("const_progress_act_lines").getFullList({filter:`act_id = "${O(e.id)}"`,expand:"apu_item_id"}).catch(()=>[])).map(n=>{var c;return`
    <tr class="border-b border-slate-100 text-xs">
      <td class="py-2 px-2.5 font-mono text-slate-700">${r((c=n.expand)!=null&&c.apu_item_id?`${n.expand.apu_item_id.code} - ${n.expand.apu_item_id.description}`:"-")}</td>
      <td class="py-2 px-2.5 text-right text-slate-500">${Number(n.prev_qty||0)}</td>
      <td class="py-2 px-2.5 text-right font-semibold">${Number(n.current_qty||0)}</td>
      <td class="py-2 px-2.5 text-right">${g(n.unit_price||0)}</td>
      <td class="py-2 px-2.5 text-right font-semibold">${g(n.line_total||0)}</td>
    </tr>
  `}).join(""),s=document.createElement("div");s.className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",s.innerHTML=`
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">Detalle Acta #${e.act_number} (${r(e.code)})</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
          <div><span class="text-slate-400 block text-[10px]">Fecha Corte</span><strong>${r(e.date)}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Costo Directo</span><strong>${g(e.gross_amount||0)}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">AIU + IVA</span><strong>${g((e.admin_amount||0)+(e.imprevistos_amount||0)+(e.utilidad_amount||0)+(e.iva_amount||0))}</strong></div>
          <div><span class="text-slate-400 block text-[10px]">Neto a Cobrar</span><strong class="text-indigo-700">${g(e.net_payable||0)}</strong></div>
        </div>
        ${e.period_from||e.period_to?`<div class="text-slate-600"><strong>Período:</strong> ${r(e.period_from||"-")} al ${r(e.period_to||"-")}</div>`:""}
        ${e.notes?`<div class="text-slate-600"><strong>Notas:</strong> ${r(e.notes)}</div>`:""}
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
  `,document.body.appendChild(s),s.querySelectorAll("[data-close-modal]").forEach(n=>n.addEventListener("click",()=>s.remove()))}async function pe(e,a=[],o){var L,H;const[s,n,c]=await Promise.all([pb.collection("const_apu_items").getFullList({filter:`project_id = "${O(S)}"`,sort:"code"}).catch(()=>[]),o?Promise.resolve(null):we(),o?pb.collection("const_progress_act_lines").getFullList({filter:`act_id = "${O(o.id)}"`}).catch(()=>[]):Promise.resolve([])]);if(s.length===0){showToast("Primero registra ítems APU en Presupuesto para poder crear un Acta.","warning");return}const p=a.reduce((i,x)=>Math.max(i,Number(x.act_number||0)),0),t=o?Number(o.act_number||1):p+1,u=o?o.code:(n==null?void 0:n.suggestion)||"ACT-0001",d=o?o.date:new Date().toISOString().slice(0,10),l=i=>'<option value="">-- Seleccionar Ítem APU --</option>'+s.map(x=>`<option value="${r(x.id)}" data-price="${Number(x.unit_price||0)}" data-exec="${Number(x.executed_qty||0)}" data-budget="${Number(x.budget_qty||0)}" ${x.id===i?"selected":""}>${r(x.code)} - ${r(x.description)} (${g(x.unit_price)})</option>`).join(""),m=document.createElement("div");m.className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",m.innerHTML=`
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden">
      <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h3 class="text-sm font-bold text-slate-800">${o?`Editar Acta #${o.act_number} (${r(o.code)})`:"Nueva Acta de Avance"}</h3>
        <button type="button" data-close-modal class="text-slate-400 hover:text-slate-600 text-lg">&times;</button>
      </div>
      <div class="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <label class="font-semibold block mb-1">N° Acta <span class="text-rose-500">*</span></label>
            <input id="ac-num" type="number" min="1" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${t}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Código <span class="text-rose-500">*</span></label>
            <input id="ac-code" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 font-mono" value="${r(u)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Fecha Corte <span class="text-rose-500">*</span></label>
            <input id="ac-date" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${r(d)}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Costo Directo Total</label>
            <div id="ac-gross-preview" class="w-full bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-indigo-700 text-right">$0</div>
          </div>
          <div>
            <label class="font-semibold block mb-1">Período Desde</label>
            <input id="ac-from" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${r((o==null?void 0:o.period_from)||"")}">
          </div>
          <div>
            <label class="font-semibold block mb-1">Período Hasta</label>
            <input id="ac-to" type="date" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" value="${r((o==null?void 0:o.period_to)||"")}">
          </div>
          <div class="col-span-2">
            <label class="font-semibold block mb-1">Notas (opcional)</label>
            <input id="ac-notes" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5" placeholder="Observaciones del corte de obra" value="${r((o==null?void 0:o.notes)||"")}">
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
  `,document.body.appendChild(m),m.querySelectorAll("[data-close-modal]").forEach(i=>i.addEventListener("click",()=>m.remove()));const f=m.querySelector("#ac-lines-container"),w=m.querySelector("#ac-gross-preview"),k=()=>{let i=0;f.querySelectorAll(".ac-line-row").forEach(x=>{var j;const _=x.querySelector(".ac-line-apu").selectedOptions[0],$=Number(((j=_==null?void 0:_.dataset)==null?void 0:j.price)||0),A=Number(x.querySelector(".ac-line-qty").value||0),q=Math.max(0,A*$);i+=q;const C=x.querySelector(".ac-line-sub");C&&(C.textContent=g(q))}),w.textContent=g(i)},h=i=>{var q;const x=document.createElement("div");x.className="grid grid-cols-12 gap-2 items-start bg-slate-50 p-2.5 rounded-xl border border-slate-200 ac-line-row",i!=null&&i.id&&(x.dataset.lineId=i.id),x.innerHTML=`
      <div class="col-span-12 md:col-span-5">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Ítem APU <span class="text-rose-500">*</span></label>
        <select class="ac-line-apu w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white">${l((i==null?void 0:i.apu_item_id)||"")}</select>
      </div>
      <div class="col-span-4 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Ejec. Ant.</label>
        <div class="ac-line-prev bg-slate-100 border border-slate-200 rounded-lg px-2 py-1.5 text-right text-slate-600">0</div>
      </div>
      <div class="col-span-4 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Cant. Corte <span class="text-rose-500">*</span></label>
        <input type="number" step="0.01" min="0.01" class="ac-line-qty w-full border border-slate-300 rounded-lg px-2 py-1.5 bg-white text-right" value="${Number((i==null?void 0:i.current_qty)??1)}">
      </div>
      <div class="col-span-4 md:col-span-2">
        <label class="text-[10px] font-semibold text-slate-500 block mb-0.5">Subtotal</label>
        <div class="ac-line-sub bg-slate-100 border border-slate-200 rounded-lg px-2 py-1.5 text-right font-semibold text-slate-700">$0</div>
      </div>
      <div class="col-span-12 md:col-span-1 flex justify-end md:pt-5">
        <button type="button" class="ac-del-line p-1.5 text-slate-400 hover:text-rose-600 rounded" title="Quitar línea"><i class="fas fa-trash"></i></button>
      </div>
    `;const v=x.querySelector(".ac-line-apu"),_=x.querySelector(".ac-line-prev"),$=x.querySelector(".ac-line-qty"),A=()=>{var N;const C=v.selectedOptions[0],j=(i==null?void 0:i.prev_qty)!==void 0&&v.value===i.apu_item_id?Number(i.prev_qty):Number(((N=C==null?void 0:C.dataset)==null?void 0:N.exec)||0);_.textContent=String(j),k()};v.addEventListener("change",A),$.addEventListener("input",k),(q=x.querySelector(".ac-del-line"))==null||q.addEventListener("click",()=>{if(f.querySelectorAll(".ac-line-row").length<=1){showToast("El acta debe tener al menos un ítem APU.","warning");return}x.remove(),k()}),f.appendChild(x),A()};o&&c.length>0?c.forEach(i=>h({id:i.id,apu_item_id:i.apu_item_id,prev_qty:i.prev_qty,current_qty:i.current_qty})):h(),(L=m.querySelector("#ac-add-line"))==null||L.addEventListener("click",()=>h()),(H=m.querySelector("[data-save-modal]"))==null||H.addEventListener("click",async()=>{var i,x;try{const v=Math.floor(Number(m.querySelector("#ac-num").value||0)),_=m.querySelector("#ac-code").value.trim().toUpperCase(),$=m.querySelector("#ac-date").value,A=m.querySelector("#ac-from").value,q=m.querySelector("#ac-to").value,C=m.querySelector("#ac-notes").value.trim();if(v<1||!_||!$)throw new Error("N° Acta, Código y Fecha Corte son obligatorios.");if(a.find(E=>E.id!==(o==null?void 0:o.id)&&Number(E.act_number)===v))throw new Error(`Ya existe un Acta #${v} en esta obra.`);const N=Array.from(f.querySelectorAll(".ac-line-row"));if(N.length===0)throw new Error("Agrega al menos un ítem APU.");let y=0;const P=N.map((E,b)=>{var de;const T=E.querySelector(".ac-line-apu"),R=T.value,I=T.selectedOptions[0],Q=Number(((de=I==null?void 0:I.dataset)==null?void 0:de.price)||0),Z=Number(E.querySelector(".ac-line-prev").textContent||0),K=Number(E.querySelector(".ac-line-qty").value||0);if(!R)throw new Error(`Línea ${b+1}: Selecciona un Ítem APU.`);if(K<=0)throw new Error(`Línea ${b+1}: La cantidad ejecutada debe ser mayor a 0.`);const le=Number((K*Q).toFixed(2));return y+=le,{id:E.dataset.lineId||"",apu_item_id:R,prev_qty:Z,current_qty:K,unit_price:Q,line_total:le}});if(y=Number(y.toFixed(2)),o){await pb.collection("const_progress_acts").update(o.id,{act_number:v,code:_,date:$,period_from:A,period_to:q,notes:C,gross_amount:y});const E=new Set(P.filter(b=>b.id).map(b=>b.id));for(const b of c)E.has(b.id)||await pb.collection("const_progress_act_lines").delete(b.id);for(const b of P)b.id?await pb.collection("const_progress_act_lines").update(b.id,{apu_item_id:b.apu_item_id,prev_qty:b.prev_qty,current_qty:b.current_qty,unit_price:b.unit_price,line_total:b.line_total}):await pb.collection("const_progress_act_lines").create({act_id:o.id,apu_item_id:b.apu_item_id,prev_qty:b.prev_qty,current_qty:b.current_qty,unit_price:b.unit_price,line_total:b.line_total});showToast("Acta actualizada","success")}else{const E=await pb.collection("const_progress_acts").create({project_id:S,act_number:v,code:_,date:$,period_from:A,period_to:q,notes:C,gross_amount:y,status:"approved"});try{for(const b of P)await pb.collection("const_progress_act_lines").create({act_id:E.id,apu_item_id:b.apu_item_id,prev_qty:b.prev_qty,current_qty:b.current_qty,unit_price:b.unit_price,line_total:b.line_total})}catch(b){throw await pb.collection("const_progress_acts").delete(E.id).catch(()=>{}),b}if(n){const b=n.cfg.prefix||"",T=b&&_.startsWith(b)?_.slice(b.length):_,R=/^\d+$/.test(T)?Number(T):n.nextSeq;R>=n.cfg.next_number&&await re(se,{...n.cfg,next_number:R+1},n.recordId).catch(()=>{})}showToast("Acta registrada. Lista para facturar AIU/DIAN.","success")}m.remove(),await B(e)}catch(v){const _=((i=v==null?void 0:v.data)==null?void 0:i.data)||((x=v==null?void 0:v.response)==null?void 0:x.data),$=_&&typeof _=="object"?Object.entries(_).map(([A,q])=>`${A}: ${(q==null?void 0:q.message)||q}`).join(" | "):"";showToast(((v==null?void 0:v.message)||"Error guardando acta")+($?` (${$})`:""),"error")}})}async function J(e,a="proyectos"){e.innerHTML='<div class="p-6 text-xs text-slate-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>',await xe(),a==="proyectos"?await fe(e):a==="presupuesto"?await M(e):a==="requisiciones"?await F(e):a==="actas"&&await B(e)}window.renderConstruccion=e=>J(e,"proyectos");window.renderConstPresupuestoPage=e=>J(e,"presupuesto");window.renderConstRequisicionesPage=e=>J(e,"requisiciones");window.renderConstActasPage=e=>J(e,"actas");export{J as renderConstruccion};
