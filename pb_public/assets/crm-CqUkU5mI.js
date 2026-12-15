import{d as P,C as L,b as q}from"./main-DQ2h5Hj1.js";import"./style-bFom1tpi.js";L.register(...q);const A=[{key:"CONTACTO",label:"Contacto Inicial",color:"#3B82F6",bg:"#EFF6FF",border:"#BFDBFE",icon:"fa-comments"},{key:"PROPUESTA",label:"Propuesta / Cotiz.",color:"#F97316",bg:"#FFF7ED",border:"#FED7AA",icon:"fa-file-invoice-dollar"},{key:"NEGOCIACION",label:"Negociación",color:"#8B5CF6",bg:"#F5F3FF",border:"#DDD6FE",icon:"fa-handshake"},{key:"GANADO",label:"Cierre Exitoso",color:"#10B981",bg:"#ECFDF5",border:"#A7F3D0",icon:"fa-circle-check"},{key:"PERDIDO",label:"Cierre Perdido",color:"#EF4444",bg:"#FEF2F2",border:"#FCA5A5",icon:"fa-circle-xmark"}];async function O(e){const r=(window.getPageContainer||(c=>c||document.getElementById("page-content")))(e,"crm");if(r){r.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando embudo CRM...</div>';try{await V(r)}catch(c){r.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${window.esc(c.message)}</div>`}}}async function V(e){const[i,r]=await Promise.all([window.pb.listAll("crm_deals",{expand:"client_id,sales_order_id,invoice_id",sort:"-created"}),window.pb.listAll("third_parties",{filter:"active=true",sort:"name"})]);window._crmDealsList=i,window._crmClientsList=r,H(e,i,r)}function H(e,i,r){var g,h,E,u;const c=i.reduce((t,o)=>t+(o.value||0),0),p=i.filter(t=>t.stage!=="GANADO"&&t.stage!=="PERDIDO").length,s=i.filter(t=>t.stage==="GANADO").reduce((t,o)=>t+(o.value||0),0),m=i.filter(t=>t.stage==="GANADO").length,w=i.filter(t=>t.stage==="GANADO"||t.stage==="PERDIDO").length,f=w>0?Math.round(m/w*100):0;e.innerHTML=`
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">Seguimiento de Ventas (CRM)</h3>
        ${(window.gravyInfoTip||(()=>""))({title:"Pipeline de Ventas (CRM)",whatIs:"Tablero visual de oportunidades comerciales por etapa de negociación.",purpose:"Dar seguimiento a prospectos, actividades de contacto y pronóstico de cierre.",howItWorks:"Crea oportunidades, registra llamadas/reuniones en la línea de tiempo y muévelas entre etapas."})}
      </div>
      <div class="flex gap-2">
        <button class="btn btn-secondary text-blue-700" style="border-color:#3B82F6; background:#fff" id="btn-crm-reports"><i class="fas fa-chart-pie mr-1"></i> Reportes e Indicadores</button>
        <button class="btn btn-primary" id="btn-new-deal"><i class="fas fa-plus"></i> Nueva Oportunidad</button>
      </div>
    </div>

    <!-- KPIs -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
      ${B("Valor del Pipeline",window.fmt(c),"fas fa-funnel-dollar","#7C3AED","#EDE9FE")}
      ${B("Oportunidades Activas",p,"fas fa-clock","#D97706","#FEF3C7")}
      ${B("Cierres Exitosos",window.fmt(s),"fas fa-coins","#059669","#DCFCE7")}
      ${B("Tasa de Conversión",`${f}%`,"fas fa-chart-line","#7C3AED","#EDE9FE")}
    </div>

    <!-- Filtros -->
    <div class="bg-white rounded-2xl border p-3 mb-5 flex flex-wrap gap-3 items-center" style="border-color:#F0F0F0">
      <input id="crm-q" class="form-input flex-1 min-w-48" placeholder="Buscar por título o cliente...">
      <select id="crm-client-f" class="form-input" style="max-width:240px">
        <option value="">Todos los clientes</option>
        ${r.map(t=>`<option value="${window.esc(t.id)}">${window.esc(t.name)}</option>`).join("")}
      </select>
    </div>

    <!-- Tablero Kanban -->
    <div class="flex gap-4 overflow-x-auto pb-4" style="min-height:55vh; align-items: flex-start;">
      ${A.map(t=>{const o=i.filter(l=>l.stage===t.key),n=o.reduce((l,a)=>l+(a.value||0),0);return`
          <div class="flex-1 min-w-[280px] max-w-[320px] bg-gray-50/70 border rounded-2xl p-3 flex flex-col" style="border-color:#E5E7EB; min-height: 50vh;">
            <!-- Column Header -->
            <div class="flex items-center justify-between mb-3 pb-2 border-b" style="border-color:#E5E7EB">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${t.color}"></span>
                <span class="font-bold text-sm text-gray-800">${t.label}</span>
                <span class="text-xs px-2 py-0.5 rounded-full font-semibold column-badge" style="background:${t.bg}; color:${t.color}">${o.length}</span>
              </div>
            </div>
            
            <div class="text-xs font-bold mb-3 flex justify-between" style="color:#6B7280">
              <span>Total acumulado:</span>
              <span class="column-total" style="color:${t.color}">${window.fmt(n)}</span>
            </div>

            <!-- List of Cards -->
            <div class="space-y-3 flex-1 overflow-y-auto crm-column" data-stage="${t.key}" style="max-height: 60vh;">
              <div class="text-center py-8 text-xs text-gray-400 border border-dashed rounded-xl bg-white/50 empty-placeholder" style="border-color:#D1D5DB; display: ${o.length?"none":"block"};">
                Sin oportunidades
              </div>
              ${o.map(l=>G(l,t)).join("")}
            </div>
          </div>
        `}).join("")}
    </div>
  `,(g=document.getElementById("btn-new-deal"))==null||g.addEventListener("click",()=>M(null,()=>V(e))),(h=document.getElementById("btn-crm-reports"))==null||h.addEventListener("click",()=>z());const b=()=>{var l,a;const t=(((l=document.getElementById("crm-q"))==null?void 0:l.value)||"").toLowerCase().trim(),o=((a=document.getElementById("crm-client-f"))==null?void 0:a.value)||"";e.querySelectorAll(".crm-column").forEach(d=>{const x=d.querySelectorAll(".card-opportunity");let v=0,y=0;x.forEach(D=>{const $=(D.getAttribute("data-title")||"").toLowerCase(),T=(D.getAttribute("data-client-name")||"").toLowerCase(),k=(D.getAttribute("data-client-doc")||"").toLowerCase(),S=D.getAttribute("data-client-id")||"",F=parseFloat(D.getAttribute("data-value")||"0");(!t||$.includes(t)||T.includes(t)||k.includes(t))&&(!o||S===o)?(D.style.display="",v++,y+=F):D.style.display="none"});const _=d.parentElement.querySelector(".column-badge");_&&(_.textContent=String(v));const C=d.parentElement.querySelector(".column-total");C&&(C.textContent=window.fmt(y));const I=d.querySelector(".empty-placeholder");I&&(I.style.display=v===0?"":"none")})};(E=document.getElementById("crm-q"))==null||E.addEventListener("input",b),(u=document.getElementById("crm-client-f"))==null||u.addEventListener("change",b)}function B(e,i,r,c,p){return`
    <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${e}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${c};background:${p}">
          <i class="${r}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950">${i}</p>
    </div>
  `}function G(e,i){var b,g,h,E,u,t,o,n,l,a;const r=((g=(b=e.expand)==null?void 0:b.client_id)==null?void 0:g.name)||"Cliente sin nombre",c=((E=(h=e.expand)==null?void 0:h.client_id)==null?void 0:E.doc_number)||((t=(u=e.expand)==null?void 0:u.client_id)==null?void 0:t.nit)||"",p=e.expected_close?window.fmtDate(e.expected_close):"Sin fecha",s=A.findIndex(d=>d.key===e.stage),m=s>0,w=s<A.length-1;let f="";if(e.invoice_id){const d=((n=(o=e.expand)==null?void 0:o.invoice_id)==null?void 0:n.number)||"Ver Factura";f=`
      <div class="mt-2 flex items-center justify-between gap-1">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer inline-flex items-center gap-1" style="background:#ECFDF5; color:#059669; border: 1.5px solid #A7F3D0;" onclick="window._viewInvoiceDirect('${e.invoice_id}')" title="Ver Factura"><i class="fas fa-file-invoice"></i> ${d}</span>
        <button type="button" class="px-1.5 py-0.5 rounded text-[9px] font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 cursor-pointer flex items-center gap-1" onclick="window.openDocumentTrackingModal('invoice', '${e.invoice_id}')" title="Ver Expediente de Seguimiento"><i class="fas fa-route"></i> Seguimiento</button>
      </div>
    `}else if(e.sales_order_id){const d=((a=(l=e.expand)==null?void 0:l.sales_order_id)==null?void 0:a.number)||"Ver Pedido";f=`
      <div class="mt-2 flex flex-wrap gap-1 items-center justify-between">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer inline-flex items-center gap-1" style="background:#EFF6FF; color:#1B72E8; border: 1.5px solid #BFDBFE;" onclick="window._viewOrderDirect('${e.sales_order_id}')" title="Ver Pedido"><i class="fas fa-file-signature"></i> ${d}</span>
        <div class="flex items-center gap-1">
          <button type="button" class="px-1.5 py-0.5 rounded text-[9px] font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 cursor-pointer flex items-center gap-1" onclick="window.openDocumentTrackingModal('order', '${e.sales_order_id}')" title="Ver Expediente de Seguimiento"><i class="fas fa-route"></i></button>
          <button class="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-green-600 hover:bg-green-700 text-white border-none cursor-pointer flex items-center gap-0.5" onclick="window._invoiceSalesOrderDirectFromCRM('${e.sales_order_id}')" title="Facturar este Pedido"><i class="fas fa-receipt"></i> Facturar</button>
        </div>
      </div>
    `}else(e.stage==="PROPUESTA"||e.stage==="NEGOCIACION")&&(f=`
      <div class="mt-2 flex items-center justify-between gap-1">
        <button type="button" class="px-1.5 py-0.5 rounded text-[9px] font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 cursor-pointer flex items-center gap-1" onclick="window.openCustomerTrackingModal('${e.client_id}')" title="Ver Historial 360° del Cliente"><i class="fas fa-clock-rotate-left"></i> Historial 360°</button>
        <button class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-600 hover:bg-blue-700 text-white border-none cursor-pointer inline-flex items-center gap-1" onclick="window._convertDealToOrder('${e.id}')" title="Crear Pedido para esta oportunidad"><i class="fas fa-file-signature"></i> Crear Pedido</button>
      </div>
    `);return`
    <div class="bg-white border rounded-xl p-3.5 shadow-sm hover:shadow-md transition-all duration-200 card-opportunity" 
         style="border-color:#E5E7EB; border-left: 4.5px solid ${i.color};"
         data-title="${window.esc(e.title)}"
         data-client-name="${window.esc(r)}"
         data-client-doc="${window.esc(c)}"
         data-client-id="${e.client_id}"
         data-value="${e.value||0}">
      <div class="flex justify-between items-start mb-2 gap-2">
        <h4 class="font-bold text-xs text-gray-800 line-clamp-2" title="${window.esc(e.title)}">${window.esc(e.title)}</h4>
        <div class="flex gap-1 flex-shrink-0">
          <button class="text-gray-400 hover:text-blue-700 bg-transparent border-none p-0.5 cursor-pointer" onclick="window._editDealDirect('${e.id}')" title="Editar"><i class="fas fa-pen text-[10px]"></i></button>
          <button class="text-gray-400 hover:text-red-600 bg-transparent border-none p-0.5 cursor-pointer" onclick="window._deleteDealDirect('${e.id}', '${window.esc(e.title)}')" title="Eliminar"><i class="fas fa-trash text-[10px]"></i></button>
        </div>
      </div>
      
      <p class="text-[11px] font-medium text-gray-500 mb-1 truncate" title="${window.esc(r)}">
        <i class="fas fa-user text-[9px] mr-1 text-gray-400"></i>${window.esc(r)}
      </p>

      <div class="flex justify-between items-center mt-2 pt-2 border-t border-gray-100">
        <div class="text-[10px] text-gray-400">
          <div class="font-bold text-blue-700" style="font-size:11px">${window.fmt(e.value)}</div>
          <div class="mt-0.5">ETA: ${p}</div>
        </div>
        
        <!-- Controles de navegación de columnas -->
        <div class="flex gap-1">
          ${m?`<button class="w-5 h-5 rounded flex items-center justify-center border hover:bg-gray-100 text-gray-600 cursor-pointer" style="font-size:9px" onclick="window._moveDealStage('${e.id}', -1)" title="Mover a etapa anterior"><i class="fas fa-chevron-left"></i></button>`:""}
          ${w?`<button class="w-5 h-5 rounded flex items-center justify-center border hover:bg-gray-100 text-gray-600 cursor-pointer" style="font-size:9px" onclick="window._moveDealStage('${e.id}', 1)" title="Mover a siguiente etapa"><i class="fas fa-chevron-right"></i></button>`:""}
        </div>
      </div>

      ${f}
    </div>
  `}window._viewInvoiceDirect=function(e){window.navigate("ventas"),setTimeout(()=>{typeof window.viewSalesInvoiceDetail=="function"&&window.viewSalesInvoiceDetail(e)},250)};window._viewOrderDirect=function(e){window.navigate("pedidos"),setTimeout(()=>{typeof window.viewSalesOrderDetail=="function"&&window.viewSalesOrderDetail(e)},250)};window._convertDealToOrder=function(e){window.navigate("pedidos"),setTimeout(()=>{typeof window.openOrderForm=="function"&&window.openOrderForm(null,()=>{window.navigate("crm")},e)},250)};window._invoiceSalesOrderDirectFromCRM=function(e){window.navigate("ventas"),setTimeout(()=>{typeof window.invoiceSalesOrderDirect=="function"&&window.invoiceSalesOrderDirect(e)},250)};window._moveDealStage=async function(e,i){const c=(window._crmDealsList||[]).find(w=>w.id===e);if(!c)return;const s=A.findIndex(w=>w.key===c.stage)+i;if(s<0||s>=A.length)return;const m=A[s].key;try{await window.pb.update("crm_deals",e,{stage:m}),window.showToast(`Oportunidad movida a: ${A[s].label}`,"success"),await window.API.logAudit("MOVE_STAGE","crm_deals",e,`Oportunidad "${c.title}" movida a ${A[s].label}`),window.reloadTab?window.reloadTab("crm"):O()}catch(w){window.showToast(w.message||"Error al mover oportunidad","error")}};window._editDealDirect=function(e){const r=(window._crmDealsList||[]).find(c=>c.id===e);r&&M(r,()=>{window.reloadTab?window.reloadTab("crm"):O()})};window._deleteDealDirect=async function(e,i){if(confirm(`¿Estás seguro de que deseas eliminar la oportunidad "${i}"?`))try{await window.pb.delete("crm_deals",e),window.showToast("Oportunidad eliminada con éxito","success"),await window.API.logAudit("DELETE","crm_deals",e,`Oportunidad "${i}" eliminada del CRM`),window.reloadTab?window.reloadTab("crm"):O()}catch(r){window.showToast(r.message||"Error al eliminar","error")}};function j(e){var t,o,n,l;const i=e.created?window.fmtDate(e.created):"—",r=e.created?new Date(e.created).toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"}):"",c=((o=(t=e.expand)==null?void 0:t.user_id)==null?void 0:o.full_name)||((l=(n=e.expand)==null?void 0:n.user_id)==null?void 0:l.name)||"Sistema",s={LLAMADA:"fa-phone text-blue-500 bg-blue-50 border-blue-200",CORREO:"fa-envelope text-purple-500 bg-purple-50 border-purple-200",REUNION:"fa-handshake text-orange-500 bg-orange-50 border-orange-200",WHATSAPP:"fa-comments text-green-500 bg-green-50 border-green-200",COTIZACION:"fa-file-invoice-dollar text-teal-500 bg-teal-50 border-teal-200",OTRO:"fa-info-circle text-gray-500 bg-gray-50 border-gray-200"}[e.type]||"fa-info-circle text-gray-500 bg-gray-50 border-gray-200";let m="";e.isVirtual&&(e.docType==="order"?m=`<span class="mt-1.5 px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer inline-flex items-center gap-1 bg-blue-50 text-blue-600 border border-blue-200 w-fit" onclick="window._viewOrderDirect('${e.docId}')"><i class="fas fa-file-signature"></i> Ver Pedido</span>`:e.docType==="invoice"&&(m=`<span class="mt-1.5 px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer inline-flex items-center gap-1 bg-green-50 text-green-600 border border-green-200 w-fit" onclick="window._viewInvoiceDirect('${e.docId}')"><i class="fas fa-file-invoice"></i> Ver Factura</span>`));const w=window.pb.currentUser,f=w&&(w.role==="superadmin"||w.role==="propietario"),b=w&&e.user_id===w.id;let g=!1;if(e.created){const a=new Date(e.created);g=(Date.now()-a.getTime())/1e3/60<=30}const h=!e.isVirtual&&(b&&g||f),E=!e.isVirtual&&f;let u="";return(h||E)&&(u=`
      <div class="flex items-center gap-2 ml-2">
        ${h?`<button class="text-gray-400 hover:text-blue-600 bg-transparent border-none p-0 cursor-pointer" onclick="window._editCrmInteraction('${e.id}')" title="Editar interacción"><i class="fas fa-pen text-[10px]"></i></button>`:""}
        ${E?`<button class="text-gray-400 hover:text-red-600 bg-transparent border-none p-0 cursor-pointer" onclick="window._deleteCrmInteraction('${e.id}', '${e.deal_id}')" title="Eliminar interacción"><i class="fas fa-trash text-[10px]"></i></button>`:""}
      </div>
    `),`
    <div class="flex gap-3 text-xs relative group pb-4">
      <div class="absolute left-[15px] top-[30px] bottom-0 w-0.5 bg-gray-200 group-last:hidden"></div>
      
      <div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border bg-white ${s.split(" ")[2]||""}">
        <i class="fas ${s.split(" ")[0]} ${s.split(" ")[1]}" style="font-size: 11px;"></i>
      </div>
      
      <div class="flex-1 bg-white border rounded-xl p-2.5 shadow-sm" style="border-color:#E5E7EB">
        <div class="flex items-center justify-between gap-2 mb-1">
          <span class="font-bold text-gray-800">${c}</span>
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] text-gray-400 font-medium">${i} ${r}</span>
            ${u}
          </div>
        </div>
        
        <div class="text-gray-600 whitespace-pre-wrap">${window.esc(e.request_details)}</div>
        
        ${e.response_details?`
          <div class="mt-2 bg-gray-50 border-l-2 p-2 rounded-r text-gray-500 font-medium" style="border-color: #3B82F6">
            <span class="font-bold text-[10px] text-blue-600 uppercase block mb-0.5">Respuesta / Compromiso:</span>
            ${window.esc(e.response_details)}
            ${e.response_at?`<span class="block text-[9px] text-gray-400 mt-1 font-normal">Resuelto el: ${e.response_at}</span>`:""}
          </div>
        `:""}
        
        ${m}
      </div>
    </div>
  `}async function N(e){var r,c;const i=document.getElementById("crm-timeline-list");if(i)try{const[p,s]=await Promise.all([window.pb.listAll("crm_interactions",{filter:`deal_id="${e}"`,sort:"-created",expand:"user_id"}),window.pb.get("crm_deals",e,{expand:"sales_order_id,invoice_id"})]),m=[...p];if(s.sales_order_id&&((r=s.expand)!=null&&r.sales_order_id)&&m.push({id:"v-so",type:"COTIZACION",created:s.expand.sales_order_id.created,request_details:`Pedido de venta enlazado al proceso: ${s.expand.sales_order_id.number||"Ver Pedido"}`,response_details:`Valor del pedido: ${window.fmt(s.expand.sales_order_id.total||0)}`,expand:{user_id:{name:"Sistema / Ventas"}},isVirtual:!0,docType:"order",docId:s.sales_order_id}),s.invoice_id&&((c=s.expand)!=null&&c.invoice_id)&&m.push({id:"v-inv",type:"COTIZACION",created:s.expand.invoice_id.created,request_details:`Factura de venta enlazada al proceso: ${s.expand.invoice_id.number||"Ver Factura"}`,response_details:`Valor facturado: ${window.fmt(s.expand.invoice_id.total||0)}`,expand:{user_id:{name:"Sistema / Facturación"}},isVirtual:!0,docType:"invoice",docId:s.invoice_id}),m.sort((w,f)=>new Date(f.created).getTime()-new Date(w.created).getTime()),!m.length){i.innerHTML=`
        <div class="text-center py-10 text-xs text-gray-400">
          <i class="fas fa-history text-lg mb-2 block"></i>
          Aún no se han registrado interacciones o seguimiento en este proceso.
        </div>
      `;return}i.innerHTML=m.map(w=>j(w)).join("")}catch(p){i.innerHTML=`
      <div class="text-center py-10 text-xs text-red-500">
        <i class="fas fa-exclamation-triangle text-lg mb-2 block"></i>
        Error al cargar historial: ${p.message}
      </div>
    `}}window._deleteCrmInteraction=async function(e,i){if(confirm("¿Estás seguro de que deseas eliminar esta interacción del historial? Esta acción no se puede deshacer."))try{await window.pb.delete("crm_interactions",e),window.showToast("Interacción eliminada con éxito","success"),await window.API.logAudit("DELETE","crm_interactions",e,`Interacción de seguimiento eliminada para el trato: ${i}`),window._activeEditingInteractionId===e&&window._clearCrmActivityFormEdit(),await N(i)}catch(r){window.showToast("Error al eliminar interacción: "+r.message,"error")}};window._editCrmInteraction=async function(e){try{const i=await window.pb.get("crm_interactions",e),r=document.getElementById("act-type"),c=document.getElementById("act-request"),p=document.getElementById("act-response");r&&(r.value=i.type),c&&(c.value=i.request_details),p&&(p.value=i.response_details||"");const s=document.getElementById("crm-activity-form-container"),m=document.getElementById("crm-activity-form-title"),w=document.getElementById("crm-activity-actions-wrap");if(s&&(s.style.borderColor="#3B82F6",s.style.backgroundColor="#EFF6FF"),m&&(m.innerHTML='<i class="fas fa-pen-to-square text-blue-600 mr-1.5"></i>Editar Actividad (Modo Edición)'),window._activeEditingInteractionId=e,w&&!document.getElementById("btn-cancel-activity-edit")){const f=document.getElementById("btn-save-activity");f&&(f.innerHTML='<i class="fas fa-check mr-1"></i> Guardar Cambios',f.className="btn btn-primary btn-sm flex-1 font-bold py-2");const b=document.createElement("button");b.type="button",b.id="btn-cancel-activity-edit",b.className="btn btn-outline btn-sm flex-1 font-bold py-2",b.innerHTML='<i class="fas fa-xmark mr-1"></i> Cancelar',b.addEventListener("click",()=>{window._clearCrmActivityFormEdit()}),w.appendChild(b)}}catch(i){window.showToast("Error al cargar la actividad: "+i.message,"error")}};window._clearCrmActivityFormEdit=function(){const e=document.getElementById("act-type"),i=document.getElementById("act-request"),r=document.getElementById("act-response");e&&(e.value="LLAMADA"),i&&(i.value=""),r&&(r.value="");const c=document.getElementById("crm-activity-form-container"),p=document.getElementById("crm-activity-form-title");document.getElementById("crm-activity-actions-wrap"),c&&(c.style.borderColor="#E5E7EB",c.style.backgroundColor="#F9FAFB"),p&&(p.innerHTML='<i class="fas fa-plus-circle text-green-600 mr-1.5"></i>Registrar Actividad'),window._activeEditingInteractionId=null;const s=document.getElementById("btn-cancel-activity-edit");s&&s.remove();const m=document.getElementById("btn-save-activity");m&&(m.innerHTML='<i class="fas fa-save mr-1"></i> Guardar Seguimiento',m.className="btn btn-primary btn-sm w-full font-bold py-2")};async function M(e=null,i=null){var E;const r=window._crmClientsList||[],c=P(r,"VENDEDOR"),p=`
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="form-group">
        <label class="form-label font-bold">Título de la Oportunidad <span style="color:#EF4444">*</span></label>
        <input id="deal-title" class="form-input" placeholder="Ej: Implementación software, Venta lote 12, etc." value="${window.esc((e==null?void 0:e.title)||"")}">
      </div>

      <div class="form-group relative">
        <label class="form-label font-bold">Cliente <span style="color:#EF4444">*</span></label>
        <div id="deal-client-search-wrap" class="relative flex gap-1 items-center">
          <input id="deal-client-search" class="form-input" autocomplete="off" placeholder="Escribe NIT o nombre del cliente...">
          <button type="button" class="btn btn-outline p-2 h-[34px] flex items-center justify-center flex-shrink-0" onclick="window._crmQuickAddCustomer()" title="Nuevo Cliente" style="border-color:#D1D5DB; background:#fff;">
            <i class="fas fa-user-plus text-xs" style="color:#4B5563"></i>
          </button>
          <input id="deal-client-id" type="hidden" value="${window.esc((e==null?void 0:e.client_id)||"")}">
          <div id="deal-client-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:160px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:100"></div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label font-bold">Valor Estimado <span style="color:#EF4444">*</span></label>
          <input id="deal-value" type="number" min="0" step="0.01" class="form-input text-right font-semibold" placeholder="0.00" value="${(e==null?void 0:e.value)??""}">
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Vendedor Asignado</label>
          <select id="deal-seller-id" class="form-input">
            <option value="">— Sin vendedor —</option>
            ${c.map(u=>`<option value="${u.id}" ${(e==null?void 0:e.seller_id)===u.id?"selected":""}>${window.esc(u.name)}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="form-group">
          <label class="form-label font-bold">Etapa <span style="color:#EF4444">*</span></label>
          <select id="deal-stage" class="form-input">
            ${A.map(u=>`<option value="${u.key}" ${(e==null?void 0:e.stage)===u.key?"selected":""}>${u.label}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Fecha Estimada de Cierre</label>
          <input id="deal-expected-close" type="date" class="form-input" value="${(e==null?void 0:e.expected_close)||""}">
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Activo</label>
          <select id="deal-active" class="form-input">
            <option value="true" ${(e==null?void 0:e.active)!==!1?"selected":""}>Sí</option>
            <option value="false" ${(e==null?void 0:e.active)===!1?"selected":""}>No</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label font-bold">Notas / Comentarios</label>
        <textarea id="deal-notes" class="form-input" rows="3" placeholder="Detalles de contacto, requerimientos especiales...">${window.esc((e==null?void 0:e.notes)||"")}</textarea>
      </div>
    </div>
  `;let s="";const m=!!(e&&e.id);m?s=`
      <div class="space-y-4">
        <!-- Tabs Selector -->
        <div class="flex border-b" style="border-color:#E5E7EB; margin-bottom:12px;">
          <button type="button" class="tab-btn active" data-tab="tab-crm-details">
            <i class="fas fa-file-invoice mr-1.5"></i> Detalles de la Oportunidad
          </button>
          <button type="button" class="tab-btn" data-tab="tab-crm-timeline">
            <i class="fas fa-history mr-1.5"></i> Historial y Seguimiento
          </button>
        </div>

        <!-- Tab Content: Details -->
        <div id="tab-crm-details" class="tab-content">
          ${p}
        </div>

        <!-- Tab Content: Timeline -->
        <div id="tab-crm-timeline" class="tab-content hidden">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <!-- Columna Izquierda: Timeline -->
            <div class="lg:col-span-7 flex flex-col">
              <h4 class="font-bold text-xs text-gray-800 mb-3"><i class="fas fa-list text-blue-500 mr-1.5"></i>Línea de Tiempo de Contactos</h4>
              <div id="crm-timeline-list" class="space-y-3 overflow-y-auto pr-1" style="max-height: 380px; min-height: 200px;">
                <div class="text-center py-8 text-xs text-gray-400"><i class="fas fa-spinner fa-spin mr-1"></i>Cargando historial...</div>
              </div>
            </div>
            
            <!-- Columna Derecha: Registrar Actividad -->
            <div class="lg:col-span-5 bg-gray-50 border rounded-xl p-4 transition-all duration-200" style="border-color:#E5E7EB" id="crm-activity-form-container">
              <h4 class="font-bold text-xs text-gray-800 mb-3" id="crm-activity-form-title"><i class="fas fa-plus-circle text-green-600 mr-1.5"></i>Registrar Actividad</h4>
              <div class="space-y-3 text-xs">
                <div class="form-group">
                  <label class="form-label font-semibold">Tipo de Contacto <span style="color:#EF4444">*</span></label>
                  <select id="act-type" class="form-input text-xs" style="height: 34px; padding: 6px 12px;">
                    <option value="LLAMADA">Llamada Telefónica</option>
                    <option value="CORREO">Correo Electrónico</option>
                    <option value="REUNION">Reunión / Visita</option>
                    <option value="WHATSAPP">Mensaje WhatsApp</option>
                    <option value="COTIZACION">Entrega Cotización</option>
                    <option value="OTRO">Otro contacto</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label font-semibold">¿Qué solicita el cliente? <span style="color:#EF4444">*</span></label>
                  <textarea id="act-request" class="form-input text-xs" rows="3" placeholder="Detalle de la solicitud o requerimiento..."></textarea>
                </div>
                <div class="form-group">
                  <label class="form-label font-semibold">Respuesta / Compromiso <span class="text-gray-400 font-normal">(opcional)</span></label>
                  <textarea id="act-response" class="form-input text-xs" rows="3" placeholder="Detalle de lo que se le respondió o agendó..."></textarea>
                </div>
                <div class="flex gap-2" id="crm-activity-actions-wrap">
                  <button type="button" class="btn btn-primary btn-sm w-full font-bold py-2" id="btn-save-activity"><i class="fas fa-save mr-1"></i> Guardar Seguimiento</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `:s=p,window.openModal(m?"Editar Oportunidad CRM":"Nueva Oportunidad CRM",s,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-deal"><i class="fas fa-floppy-disk"></i> Guardar Oportunidad</button>
  `,m);const f=document.getElementById("deal-client-search"),b=document.getElementById("deal-client-id"),g=document.getElementById("deal-client-results");if(f&&b&&g){if(e&&e.client_id){const o=r.find(n=>n.id===e.client_id);o&&(f.value=`${o.doc_number||o.nit||""} - ${o.name}`)}const u=(o,n)=>{b.value=o,f.value=n,g.style.display="none"},t=o=>{const n=o.toLowerCase().trim(),l=n?r.filter(a=>`${a.name||""} ${a.doc_number||""} ${a.nit||""}`.toLowerCase().includes(n)).slice(0,20):r.slice(0,20);if(!l.length){g.innerHTML='<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>';return}g.innerHTML=l.map(a=>{const d=`${a.doc_number||a.nit||""} - ${a.name}`;return`
          <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block client-option-btn"
                  data-id="${window.esc(a.id)}"
                  data-text="${window.esc(d)}">
            <div class="font-bold text-gray-800 pointer-events-none">${window.esc(a.name)}</div>
            <div class="text-[10px] text-gray-500 pointer-events-none">Doc: ${a.doc_number||a.nit||"S/N"}</div>
          </button>
        `}).join("")};if(f.addEventListener("focus",()=>{t(f.value),g.style.display="block"}),f.addEventListener("input",()=>{b.value="",t(f.value),g.style.display="block"}),f.addEventListener("blur",()=>{setTimeout(()=>{g.style.display="none"},200)}),g.addEventListener("click",o=>{const n=o.target.closest(".client-option-btn");if(n){const l=n.getAttribute("data-id"),a=n.getAttribute("data-text");l&&a&&u(l,a)}}),g.addEventListener("mousedown",o=>{o.preventDefault()}),typeof window.initKeyboardAutocomplete=="function"&&window.initKeyboardAutocomplete({input:f,results:g,itemSelector:"button.client-option-btn",onSelect:o=>{const n=o.getAttribute("data-id"),l=o.getAttribute("data-text");n&&l&&u(n,l)}}),window.__crmSelectCustomerAfterLoad){const o=window.__crmSelectCustomerAfterLoad;window.__crmSelectCustomerAfterLoad=null,u(o.id,o.text),window.showToast("Cliente creado y seleccionado en CRM.","success")}}if(window._activeEditingInteractionId=null,m){const u=document.querySelectorAll(".tab-btn");u.forEach(o=>{o.addEventListener("click",()=>{u.forEach(a=>{a.classList.remove("active")}),o.classList.add("active");const n=o.getAttribute("data-tab");document.querySelectorAll(".tab-content").forEach(a=>{a.classList.add("hidden")});const l=document.getElementById(n);l&&l.classList.remove("hidden"),n==="tab-crm-timeline"&&N(e.id)})});const t=document.getElementById("btn-save-activity");t&&t.addEventListener("click",async()=>{var o,n,l,a;try{const d=(o=document.getElementById("act-type"))==null?void 0:o.value,x=(n=document.getElementById("act-request"))==null?void 0:n.value.trim(),v=(l=document.getElementById("act-response"))==null?void 0:l.value.trim(),y=(a=window.pb.currentUser)==null?void 0:a.id;if(!x)throw new Error("Por favor describe lo que necesita o solicita el cliente.");if(!y)throw new Error("No se pudo determinar el usuario en sesión.");t.setAttribute("disabled","true"),t.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Guardando...';const _={deal_id:e.id,user_id:y,type:d,request_details:x,response_details:v||"",response_at:v?window.todayStr():""},C=window._activeEditingInteractionId;C?(await window.pb.update("crm_interactions",C,_),window.showToast("Actividad actualizada correctamente.","success"),window._clearCrmActivityFormEdit()):(await window.pb.create("crm_interactions",_),window.showToast("Actividad registrada correctamente.","success"),document.getElementById("act-request").value="",document.getElementById("act-response").value=""),await N(e.id)}catch(d){window.showToast(d.message||"No se pudo guardar el seguimiento.","error")}finally{t.removeAttribute("disabled");const d=!!window._activeEditingInteractionId;t.innerHTML=d?'<i class="fas fa-check mr-1"></i> Guardar Cambios':'<i class="fas fa-save mr-1"></i> Guardar Seguimiento'}})}const h=()=>{var y,_,C,I,D,$,T,k;const u=((y=document.getElementById("deal-title"))==null?void 0:y.value)||"",t=((_=document.getElementById("deal-client-id"))==null?void 0:_.value)||"",o=((C=document.getElementById("deal-value"))==null?void 0:C.value)||"0",n=parseFloat(o)||0,l=((I=document.getElementById("deal-seller-id"))==null?void 0:I.value)||"",a=(D=document.getElementById("deal-stage"))==null?void 0:D.value,d=(($=document.getElementById("deal-expected-close"))==null?void 0:$.value)||"",x=((T=document.getElementById("deal-active"))==null?void 0:T.value)==="true",v=((k=document.getElementById("deal-notes"))==null?void 0:k.value)||"";return{id:(e==null?void 0:e.id)||"",title:u,client_id:t,value:n,seller_id:l,stage:a,expected_close:d,active:x,notes:v}};window._crmQuickAddCustomer=function(){if(typeof window.openTerceroForm=="function"){const u=h();window.__crmPreservedState={deal:u,onDone:i},window.__modalCloseCallback=async()=>{const t=window.__crmPreservedState;if(t){window.__crmPreservedState=null;try{const o=await window.pb.listAll("third_parties",{filter:"active=true",sort:"name"});window._crmClientsList=o}catch(o){console.error("Error recargando terceros:",o)}await M(t.deal,t.onDone)}},window.openTerceroForm({type:"CLIENTE"},async t=>{const o=t.doc_number||t.nit||"",n=o?`${o} - ${t.name}`:t.name;window.__crmSelectCustomerAfterLoad={id:t.id,text:n}})}else window.showToast("Módulo de terceros no disponible.","warning")},(E=document.getElementById("btn-save-deal"))==null||E.addEventListener("click",async()=>{var u,t,o,n,l,a,d,x,v;try{const y=(u=document.getElementById("deal-title"))==null?void 0:u.value.trim(),_=(t=document.getElementById("deal-client-id"))==null?void 0:t.value,C=parseFloat(((o=document.getElementById("deal-value"))==null?void 0:o.value)||"0"),I=((n=document.getElementById("deal-seller-id"))==null?void 0:n.value)||null,D=(l=document.getElementById("deal-stage"))==null?void 0:l.value,$=(a=document.getElementById("deal-expected-close"))==null?void 0:a.value,T=(d=document.getElementById("deal-notes"))==null?void 0:d.value.trim(),k=((x=document.getElementById("deal-active"))==null?void 0:x.value)==="true",S=((v=window.pb.currentUser)==null?void 0:v.id)||null;if(!y)throw new Error("Por favor ingresa un título para la oportunidad.");if(!_)throw new Error("Por favor selecciona un cliente de la lista.");if(isNaN(C)||C<0)throw new Error("El valor estimado debe ser un número positivo.");const F={title:y,client_id:_,value:C,stage:D,expected_close:$,notes:T,active:k,seller_id:I,user_id:S};if(e&&e.id)await window.pb.update("crm_deals",e.id,F),window.showToast("Oportunidad actualizada correctamente","success"),await window.API.logAudit("UPDATE","crm_deals",e.id,`Oportunidad CRM "${y}" modificada`);else{const R=await window.pb.create("crm_deals",F);window.showToast("Oportunidad registrada con éxito","success"),await window.API.logAudit("CREATE","crm_deals",R.id,`Nueva Oportunidad CRM "${y}" registrada por valor de ${C}`)}window.closeModal(),i&&i()}catch(y){window.showToast(y.message||"No se pudo guardar la oportunidad","error")}})}async function z(){const e=window._crmDealsList||[],i=window._crmClientsList||[],r=P(i,"VENDEDOR"),c=e.reduce((t,o)=>t+(o.value||0),0),p=e.filter(t=>t.stage!=="GANADO"&&t.stage!=="PERDIDO").length;e.filter(t=>t.stage==="GANADO").reduce((t,o)=>t+(o.value||0),0);const s=e.filter(t=>t.stage==="GANADO").length,m=e.filter(t=>t.stage==="GANADO"||t.stage==="PERDIDO").length,w=m>0?Math.round(s/m*100):0;let f=[];try{f=await window.pb.listAll("crm_interactions")}catch(t){console.error("Error al cargar actividades para reportes:",t)}const b={LLAMADA:0,CORREO:0,REUNION:0,WHATSAPP:0,COTIZACION:0,OTRO:0};f.forEach(t=>{b[t.type]!==void 0?b[t.type]++:b.OTRO++});const g=[],h=e.filter(t=>!t.seller_id);if(h.length>0){const t=h.reduce((a,d)=>a+(d.value||0),0),o=h.filter(a=>a.stage==="GANADO"),n=o.reduce((a,d)=>a+(d.value||0),0),l=Math.round(o.length/h.length*100);g.push({name:"Sin asignar",count:h.length,value:t,wonCount:o.length,wonValue:n,rate:l})}r.forEach(t=>{const o=e.filter(x=>x.seller_id===t.id);if(o.length===0)return;const n=o.reduce((x,v)=>x+(v.value||0),0),l=o.filter(x=>x.stage==="GANADO"),a=l.reduce((x,v)=>x+(v.value||0),0),d=o.length>0?Math.round(l.length/o.length*100):0;g.push({name:t.name,count:o.length,value:n,wonCount:l.length,wonValue:a,rate:d})});const E=`
    <div class="space-y-6 text-sm" style="color:#374151">
      <!-- Mini KPIs -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="bg-gray-50 border rounded-2xl p-4 flex flex-col" style="border-color:#E5E7EB">
          <span class="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Valor total Pipeline</span>
          <span class="text-xl font-extrabold text-blue-900 mt-1">${window.fmt(c)}</span>
          <span class="text-[10px] text-gray-400 mt-0.5">Suma total de oportunidades</span>
        </div>
        <div class="bg-gray-50 border rounded-2xl p-4 flex flex-col" style="border-color:#E5E7EB">
          <span class="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Tasa de Conversión</span>
          <span class="text-xl font-extrabold text-purple-700 mt-1">${w}%</span>
          <span class="text-[10px] text-gray-400 mt-0.5">Efectividad de cierre</span>
        </div>
        <div class="bg-gray-50 border rounded-2xl p-4 flex flex-col" style="border-color:#E5E7EB">
          <span class="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Tratos Activos</span>
          <span class="text-xl font-extrabold text-orange-600 mt-1">${p}</span>
          <span class="text-[10px] text-gray-400 mt-0.5">En proceso de negociación</span>
        </div>
        <div class="bg-gray-50 border rounded-2xl p-4 flex flex-col" style="border-color:#E5E7EB">
          <span class="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Tratos Ganados</span>
          <span class="text-xl font-extrabold text-emerald-600 mt-1">${s}</span>
          <span class="text-[10px] text-gray-400 mt-0.5">Cierres exitosos logrados</span>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <!-- Izquierda: Gráficos -->
        <div class="lg:col-span-6 space-y-5">
          <!-- Gráfico de Embudo (Funnel) -->
          <div class="bg-white border rounded-2xl p-4 shadow-sm" style="border-color:#E5E7EB">
            <h4 class="font-bold text-xs text-gray-800 mb-3"><i class="fas fa-funnel-dollar text-blue-600 mr-1.5"></i>Embudo de Ventas (Valor por Etapa)</h4>
            <div class="relative w-full h-[220px]">
              <canvas id="crm-chart-funnel"></canvas>
            </div>
          </div>

          <!-- Gráfico de Actividades -->
          <div class="bg-white border rounded-2xl p-4 shadow-sm" style="border-color:#E5E7EB">
            <h4 class="font-bold text-xs text-gray-800 mb-3"><i class="fas fa-history text-purple-600 mr-1.5"></i>Actividades de Seguimiento por Tipo</h4>
            <div class="relative w-full h-[220px] flex justify-center items-center">
              <canvas id="crm-chart-activities" style="max-width: 280px;"></canvas>
            </div>
          </div>
        </div>

        <!-- Derecha: Rendimiento Vendedores -->
        <div class="lg:col-span-6">
          <div class="bg-white border rounded-2xl p-4 shadow-sm h-full flex flex-col" style="border-color:#E5E7EB">
            <h4 class="font-bold text-xs text-gray-800 mb-3"><i class="fas fa-users-viewfinder text-green-600 mr-1.5"></i>Rendimiento de Vendedores</h4>
            <div class="overflow-x-auto flex-1">
              <table class="w-full text-xs text-left">
                <thead>
                  <tr class="bg-gray-50 text-gray-500 font-bold uppercase border-b" style="border-color:#E5E7EB">
                    <th class="p-2.5 rounded-l-xl">Vendedor</th>
                    <th class="p-2.5 text-center">Tratos</th>
                    <th class="p-2.5 text-right">Valor Pipeline</th>
                    <th class="p-2.5 text-center">Ganados</th>
                    <th class="p-2.5 text-right rounded-r-xl">Efectividad</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  ${g.length===0?'<tr><td colspan="5" class="p-4 text-center text-gray-400">Sin datos de gestión de vendedores</td></tr>':g.map(t=>`
                      <tr class="hover:bg-gray-50/50">
                        <td class="p-2.5 font-bold text-gray-800">${window.esc(t.name)}</td>
                        <td class="p-2.5 text-center text-gray-600">${t.count}</td>
                        <td class="p-2.5 text-right font-semibold text-blue-900">${window.fmt(t.value)}</td>
                        <td class="p-2.5 text-center text-emerald-600 font-bold">${t.wonCount}</td>
                        <td class="p-2.5 text-right font-extrabold text-purple-700">${t.rate}%</td>
                      </tr>
                    `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;window.openModal("Reportes y Estadísticas CRM",E,`
    <button class="btn btn-outline" style="border-color:#D1D5DB" onclick="closeModal()">Cerrar</button>
    <button class="btn btn-primary" onclick="window._exportCrmToExcel()"><i class="fas fa-file-excel mr-1"></i> Exportar Pipeline (Excel)</button>
  `,!0),setTimeout(()=>{var n,l;const t=(n=document.getElementById("crm-chart-funnel"))==null?void 0:n.getContext("2d");if(t){window._crmFunnelChart&&window._crmFunnelChart.destroy();const a=A.map(v=>e.filter(y=>y.stage===v.key).reduce((y,_)=>y+(_.value||0),0)),d=A.map(v=>v.label),x=A.map(v=>v.color);window._crmFunnelChart=new L(t,{type:"bar",data:{labels:d,datasets:[{label:"Valor total ($)",data:a,backgroundColor:x,borderRadius:6,borderWidth:0,barThickness:18}]},options:{indexAxis:"y",responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{callbacks:{label:v=>`Valor: ${window.fmt(v.raw)}`}}},scales:{x:{grid:{display:!1},ticks:{font:{size:10}}},y:{grid:{display:!1},ticks:{font:{size:10,weight:"bold"}}}}}})}const o=(l=document.getElementById("crm-chart-activities"))==null?void 0:l.getContext("2d");if(o){window._crmActivitiesChart&&window._crmActivitiesChart.destroy();const a=["Llamada","Correo","Reunión","WhatsApp","Cotización","Otro"],d=[b.LLAMADA,b.CORREO,b.REUNION,b.WHATSAPP,b.COTIZACION,b.OTRO],x=["#3B82F6","#8B5CF6","#F97316","#10B981","#06B6D4","#6B7280"];window._crmActivitiesChart=new L(o,{type:"doughnut",data:{labels:a,datasets:[{data:d,backgroundColor:x,borderWidth:2,borderColor:"#ffffff"}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"right",labels:{boxWidth:10,font:{size:10}}}},cutout:"65%"}})}},100)}window._exportCrmToExcel=function(){const e=window._crmDealsList||[],i=window._crmClientsList||[];if(!e.length){window.showToast("No hay datos para exportar","warning");return}const r=[{key:"title",label:"Título de la Oportunidad"},{key:"client",label:"Cliente"},{key:"doc",label:"Documento Cliente"},{key:"value",label:"Valor Estimado"},{key:"stage",label:"Etapa"},{key:"date",label:"Fecha Estimada Cierre"},{key:"notes",label:"Notas / Comentarios"},{key:"status",label:"Estado"},{key:"seller",label:"Vendedor Responsable"}],c=e.map(p=>{var o;const s=i.find(n=>n.id===p.client_id),m=s?s.name:"Desconocido",w=s&&(s.doc_number||s.nit)||"",f=i.find(n=>n.id===p.seller_id),b=f?f.name:"Sin asignar",g=((o=A.find(n=>n.key===p.stage))==null?void 0:o.label)||p.stage,h=p.value||0,E=p.expected_close||"",u=p.notes||"",t=p.active?"Activo":"Inactivo";return{title:p.title,client:m,doc:w,value:h,stage:g,date:E,notes:u,status:t,seller:b}});typeof window.exportToExcel=="function"?(window.exportToExcel(c,r,"pipeline_crm"),window.showToast("Reporte de Excel exportado con éxito","success")):window.showToast("Función de exportación a Excel no disponible","error")};window.renderCRM=O;export{O as renderCRM};
