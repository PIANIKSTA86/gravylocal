const le={active:{label:"Activa",badge:"badge-orange"},partial:{label:"Parcial",badge:"badge-blue"},completed:{label:"Completada",badge:"badge-green"},released:{label:"Liberada",badge:"badge-gray"},cancelled:{label:"Cancelada",badge:"badge-red"}};async function we(t){if(t=(window.getPageContainer||((a,r)=>a||document.getElementById("tab-pane-"+r)))(t,"reservas-logistica"),!!t){t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando reservas de importacion...</div>';try{await ce(t)}catch(a){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${window.esc(a.message||"No se pudo cargar")}</div>`}}}async function ce(t,e="reservas"){var r,s;t.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">Logística de Reservas & Tránsito</h3>
        ${(window.gravyInfoTip||(()=>""))({title:"Reservas & Inventario en Tránsito",whatIs:"Control de reservas de clientes y disponibilidad de mercancía en camino.",purpose:"Permitir al equipo comercial ofertar unidades en tránsito sin sobrevender."})}
      </div>
    </div>

    <div class="flex border-b mb-5" style="border-color:#E5E7EB">
      <button id="tab-btn-reservas" class="px-5 py-3 font-bold text-sm border-b-2 cursor-pointer transition-colors ${e==="reservas"?"border-blue-700 text-blue-800":"border-transparent text-gray-500 hover:text-gray-700"}">
        <i class="fas fa-clipboard-list mr-2"></i>Gestión de Reservas
      </button>
      <button id="tab-btn-transit-report" class="px-5 py-3 font-bold text-sm border-b-2 cursor-pointer transition-colors ${e==="transit"?"border-blue-700 text-blue-800":"border-transparent text-gray-500 hover:text-gray-700"}">
        <i class="fas fa-boxes-packing mr-2"></i>Inventario en Tránsito & Disponibilidad para Ventas
      </button>
    </div>

    <div id="res-tab-content"></div>
  `;const a=document.getElementById("res-tab-content");(r=document.getElementById("tab-btn-reservas"))==null||r.addEventListener("click",()=>{ce(t,"reservas")}),(s=document.getElementById("tab-btn-transit-report"))==null||s.addEventListener("click",()=>{ce(t,"transit")}),e==="transit"?await ye(a):await _e(a,t)}async function _e(t,e){var E,q,T;const r=(await window.pb.list("sales_reservations",{page:1,perPage:200,sort:"-created",expand:"customer_id,sales_order_id,invoice_id"})).items||[],s=r.length,w=r.filter(y=>y.status==="active"||y.status==="partial").length,f=r.filter(y=>!!y.invoice_id).length;t.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h4 class="text-base font-bold" style="color:#0D2137">Lista de Reservas Activas y Convertidas</h4>
      </div>
      <div class="flex gap-2">
        <button class="btn btn-primary" id="btn-new-reserva"><i class="fas fa-plus"></i> Nueva Reserva</button>
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
      ${X("Total reservas",s,"fas fa-clipboard-list","#7C3AED","#EDE9FE")}
      ${X("Activas",w,"fas fa-hourglass-half","#D97706","#FEF3C7")}
      ${X("Convertidas a factura",f,"fas fa-file-invoice","#059669","#DCFCE7")}
      ${X("Sin facturar",Math.max(0,s-f),"fas fa-truck-loading","#7C3AED","#EDE9FE")}
    </div>

    <div class="bg-white rounded-2xl border p-3 mb-4 flex flex-wrap gap-3 items-center" style="border-color:#F0F0F0">
      <input id="res-q" class="form-input flex-1 min-w-48" placeholder="Buscar por numero, cliente, pedido o observaciones...">
      <select id="res-status-f" class="form-input" style="max-width:200px">
        <option value="">Todos los estados</option>
        <option value="active">Activa</option>
        <option value="partial">Parcial</option>
        <option value="completed">Completada</option>
        <option value="released">Liberada</option>
        <option value="cancelled">Cancelada</option>
      </select>
    </div>

    <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
      <div class="overflow-x-auto">
        <table class="data-table" id="res-table">
          <thead>
            <tr>
              <th>Numero</th>
              <th>Creacion</th>
              <th>Cliente</th>
              <th>Pedido</th>
              <th>Factura</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="res-tbody">
            ${r.length?r.map($e).join(""):'<tr><td colspan="7" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-clipboard-list mr-2"></i>No hay reservas registradas.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  `,(E=document.getElementById("btn-new-reserva"))==null||E.addEventListener("click",()=>ge(()=>ce(e,"reservas")));const l=()=>Ee();(q=document.getElementById("res-q"))==null||q.addEventListener("input",l),(T=document.getElementById("res-status-f"))==null||T.addEventListener("change",l);const N=document.getElementById("res-table");N&&window.makeTableSortable(N)}function X(t,e,a,r,s){return`
    <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${t}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${r};background:${s}">
          <i class="${a}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950">${e}</p>
    </div>
  `}function $e(t){var E,q,T;const e=le[t.status]||{label:t.status||"N/D",badge:"badge-gray"},a=(E=t.expand)==null?void 0:E.customer_id,r=(q=t.expand)==null?void 0:q.sales_order_id,s=(T=t.expand)==null?void 0:T.invoice_id,w=(t.status==="por_confirmar"||t.status==="active")&&!r,f=(t.status==="por_confirmar"||t.status==="accepted"||t.status==="active"||t.status==="partial")&&!s,l=(t.status==="accepted"||t.status==="active"||t.status==="partial")&&!s&&!!r,N=t.status!=="completed"&&t.status!=="released"&&t.status!=="cancelled"&&!s;return`
    <tr data-resid="${window.esc(t.id)}" data-resstatus="${window.esc(t.status)}">
      <td><span class="font-mono font-semibold text-sm" style="color:#7C3AED">${window.esc(t.number||"S/N")}</span></td>
      <td>${window.esc((t.created||"").slice(0,10))}</td>
      <td class="font-medium">${a?window.esc(a.name):"—"}</td>
      <td>${r?`<span class="font-mono" style="color:#2563EB">${window.esc(r.number||"PED")}</span>`:'<span class="text-xs text-amber-600 font-semibold"><i class="fas fa-clock mr-1"></i>Sin Pedido</span>'}</td>
      <td>${s?`<span class="font-mono" style="color:#059669">${window.esc(s.number||"FV")}</span>`:"—"}</td>
      <td><span class="badge ${e.badge}">${e.label}</span></td>
      <td class="text-right">
        <div class="inline-flex items-center gap-1.5 justify-end">
          <button type="button" class="btn btn-outline btn-sm px-2.5 text-gray-700 hover:text-purple-700 hover:border-purple-300 transition-all inline-flex items-center gap-1.5 shadow-2xs" title="Ver detalle de reserva" onclick="window.viewImportReservationDetail('${window.esc(t.id)}')">
            <i class="fas fa-eye text-xs text-purple-600"></i>
            <span class="text-xs font-semibold">Ver</span>
          </button>
          <button type="button" class="btn btn-outline btn-sm px-2 text-gray-500 hover:text-gray-900 border-gray-200 hover:border-gray-300 shadow-2xs transition-colors" title="Más opciones" onclick="window.openReservaActionMenu(event, { id: '${window.esc(t.id)}', number: '${window.esc(t.number||"")}', status: '${window.esc(t.status)}', canAccept: ${w}, canEdit: ${f}, canConvert: ${l}, canCancel: ${N} })">
            <i class="fas fa-ellipsis-vertical text-xs"></i>
          </button>
        </div>
      </td>
    </tr>
  `}window.openReservaActionMenu=function(t,e){t.stopPropagation();const a=document.getElementById("res-row-action-floating-menu");a&&a.remove();const r=t.currentTarget||t.target,s=r.closest("button")||r,w=s.getBoundingClientRect(),f=document.createElement("div");f.id="res-row-action-floating-menu",f.className="fixed z-50 bg-white rounded-2xl shadow-xl border border-gray-200/90 py-1.5 min-w-[220px] text-xs animate-in fade-in zoom-in-95 duration-100";let l=`
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-blue-700 hover:bg-blue-50 hover:text-blue-900 flex items-center gap-2.5 transition-colors font-semibold" onclick="document.getElementById('res-row-action-floating-menu')?.remove(); window.openDocumentTrackingModal('reservation', '${e.id}')">
      <i class="fas fa-route text-blue-600 w-4"></i>
      <span>Expediente de Seguimiento</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('res-row-action-floating-menu')?.remove(); window.viewImportReservationDetail('${e.id}')">
      <i class="fas fa-eye text-gray-500 w-4"></i>
      <span>Ver detalle completo</span>
    </button>
    <div class="my-1 border-t border-gray-100"></div>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('res-row-action-floating-menu')?.remove(); window.printReservationCarta('${e.id}')">
      <i class="fas fa-print text-gray-500 w-4"></i>
      <span>Imprimir Formato Carta</span>
    </button>
  `;e.canAccept&&(l+=`
      <div class="my-1 border-t border-gray-100"></div>
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-emerald-800 hover:bg-emerald-50 flex items-center gap-2.5 transition-colors font-semibold" onclick="document.getElementById('res-row-action-floating-menu')?.remove(); window.acceptImportReservation('${e.id}')">
        <i class="fas fa-check-double text-emerald-600 w-4"></i>
        <span>Aceptar Reserva / Orden Carga</span>
      </button>
    `),e.canEdit&&(l+=`
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-amber-800 hover:bg-amber-50 flex items-center gap-2.5 transition-colors font-medium" onclick="document.getElementById('res-row-action-floating-menu')?.remove(); window.editImportReservation('${e.id}')">
        <i class="fas fa-pen text-amber-600 w-4"></i>
        <span>Editar Reserva</span>
      </button>
    `),e.canConvert&&(l+=`
      <div class="my-1 border-t border-gray-100"></div>
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-purple-700 hover:bg-purple-50 flex items-center gap-2.5 transition-colors font-semibold" onclick="document.getElementById('res-row-action-floating-menu')?.remove(); window.convertReservationToInvoice('${e.id}')">
        <i class="fas fa-file-invoice text-purple-600 w-4"></i>
        <span>Facturar Reserva</span>
      </button>
    `),e.canCancel&&(l+=`
      <div class="my-1 border-t border-gray-100"></div>
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-rose-700 hover:bg-rose-50 flex items-center gap-2.5 transition-colors font-medium" onclick="document.getElementById('res-row-action-floating-menu')?.remove(); window.cancelImportReservation('${e.id}', '${e.number}')">
        <i class="fas fa-ban text-rose-600 w-4"></i>
        <span>Cancelar / Liberar</span>
      </button>
    `),f.innerHTML=l,document.body.appendChild(f);const N=220,E=f.offsetHeight||220;let q=w.bottom+4,T=w.right-N;T<10&&(T=10),q+E>window.innerHeight-10&&(q=Math.max(10,w.top-E-4)),f.style.top=`${q}px`,f.style.left=`${T}px`;const y=I=>{!f.contains(I.target)&&I.target!==s&&!s.contains(I.target)&&(f.remove(),document.removeEventListener("click",y),window.removeEventListener("scroll",m,!0),window.removeEventListener("resize",m))},m=()=>{f.remove(),document.removeEventListener("click",y),window.removeEventListener("scroll",m,!0),window.removeEventListener("resize",m)};setTimeout(()=>{document.addEventListener("click",y),window.addEventListener("scroll",m,!0),window.addEventListener("resize",m)},20)};function Ee(){var r,s;const t=(((r=document.getElementById("res-q"))==null?void 0:r.value)||"").toLowerCase().trim(),e=((s=document.getElementById("res-status-f"))==null?void 0:s.value)||"";document.querySelectorAll("#res-table tbody tr[data-resid]").forEach(w=>{const f=(w.textContent||"").toLowerCase(),l=w.getAttribute("data-resstatus"),N=(!t||f.includes(t))&&(!e||l===e);w.style.display=N?"":"none"})}async function ge(t=null,e=null){var j,V,Z;let a=null,r=null;typeof t=="string"?(a=t,r=e):typeof t=="function"?(r=t,a=null):(r=e,a=null);let s=null,w=[],f=[];if(a){if(s=await window.pb.get("sales_reservations",a,{expand:"customer_id,sales_order_id,invoice_id"}),s.status==="completed"||s.status==="released"||s.invoice_id){window.showToast("Esta reserva no se puede modificar porque ya ha sido facturada o anulada.","warning");return}w=await window.pb.listAll("sales_reservation_lines",{filter:`reservation_id="${window.pb.escapeFilterValue(a)}"`,expand:"product_id,import_id"}),s.sales_order_id&&(f=await window.pb.listAll("sales_order_lines",{filter:`sales_order_id="${window.pb.escapeFilterValue(s.sales_order_id)}"`,expand:"product_id"}))}const[l,N,E,q,T]=await Promise.all([window.pb.listAll("third_parties",{filter:"active=true",sort:"name"}),window.API.getWarehouses(!0),window.API.getProducts({activeOnly:!0}),window.API.getSetting("sales_settings_v2").catch(()=>null),window.API.getSetting("pos_settings_v1").catch(()=>null)]),y=q?JSON.parse(q):null,m=T?JSON.parse(T):null,I=((j=y==null?void 0:y.operational)==null?void 0:j.prices_include_iva)===!0||((V=m==null?void 0:m.special)==null?void 0:V.prices_include_iva)===!0,B=l.filter(o=>o.type==="EMPLEADO");let x=0;const H=`
    <div class="space-y-6 text-sm" style="color:#374151">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-xl" style="background:#F9FAFB;border:1px solid #E5E7EB">
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Cliente <span style="color:#EF4444">*</span></label>
          <div id="res-customer-search-wrap" class="relative flex gap-1 items-center">
            <input id="res-customer-search" class="form-input flex-1" autocomplete="off" placeholder="NIT o nombre del cliente...">
            <button type="button" class="btn btn-outline p-2 h-[34px] flex items-center justify-center flex-shrink-0" onclick="window.resQuickAddThirdParty()" title="Nuevo Cliente" style="border-color:#D1D5DB; background:#fff;">
              <i class="fas fa-user-plus text-xs" style="color:#4B5563"></i>
            </button>
            <input id="res-customer-id" type="hidden" value="">
            <div id="res-customer-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:40"></div>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Bodega</label>
          <select id="res-warehouse" class="form-input">
            <option value="">Sin bodega</option>
            ${N.map(o=>`<option value="${window.esc(o.id)}">${window.esc(o.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Vendedor</label>
          <select id="res-seller" class="form-input">
            <option value="">Sin vendedor</option>
            ${B.map(o=>`<option value="${window.esc(o.id)}">${window.esc(o.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Fecha</label>
          <input id="res-date" type="date" class="form-input" value="${window.esc(window.todayStr())}">
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Entrega estimada</label>
          <input id="res-due-date" type="date" class="form-input" value="${window.esc(window.addDaysToDateStr(window.todayStr(),5))}">
        </div>
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Observaciones</label>
          <input id="res-notes" class="form-input" placeholder="Notas logisticas o comerciales">
        </div>
      </div>

      <div class="border rounded-xl overflow-hidden" style="border-color:#E5E7EB">
        <div class="p-2 border-b" style="border-color:#E5E7EB;background:#fff">
          <div class="relative">
            <i class="fas fa-search" style="position:absolute;left:13px;top:50%;transform:translateY(-50%);color:#9CA3AF;font-size:13px;pointer-events:none"></i>
            <input id="res-prod-search" class="form-input"
              style="padding-left:38px;font-size:14px;border-color:#DCE6F8"
              autocomplete="off"
              placeholder="Buscar producto o servicio por nombre o codigo... (↑↓ para navegar · Enter o clic para agregar)">
            <div id="res-prod-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 3px);max-height:280px;overflow:auto;background:#fff;border:1.5px solid #DCE6F8;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.14);z-index:50"></div>
          </div>
        </div>
        <div style="overflow-x:auto;max-height:300px;overflow-y:auto">
          <table class="data-table" style="min-width:740px">
            <thead>
              <tr>
                <th style="min-width:240px">Producto</th>
                <th class="text-right" style="width:130px">Disponible imp.</th>
                <th class="text-right" style="width:120px">Cant.</th>
                <th class="text-right" style="width:140px">P. Unitario</th>
                <th class="text-right" style="width:90px">IVA %</th>
                <th class="text-right" style="width:140px">Total</th>
                <th style="width:58px">Accion</th>
              </tr>
            </thead>
            <tbody id="res-lines-body"></tbody>
          </table>
        </div>
      </div>

      <div class="flex justify-end p-4 rounded-xl" style="background:#F9FAFB">
        <div class="text-sm space-y-1 min-w-80 font-medium">
          <div class="flex justify-between gap-8"><span style="color:#6B7280">Subtotal:</span> <span id="res-total-sub" class="font-semibold">$ 0</span></div>
          <div class="flex justify-between gap-8"><span style="color:#6B7280">IVA:</span> <span id="res-total-iva" class="font-semibold">$ 0</span></div>
          <div class="flex justify-between gap-8 text-base border-t pt-2 font-extrabold" style="border-color:#E5E7EB;color:#0D2137"><span>TOTAL RESERVA:</span> <span id="res-total-net" class="font-extrabold text-blue-700 text-lg">$ 0</span></div>
        </div>
      </div>
    </div>
  `,k=`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-reserva"><i class="fas fa-floppy-disk"></i> ${s?"Guardar Cambios":"Guardar Reserva"}</button>
  `;window.openModal(s?`Editar Reserva ${s.number||""}`:"Nueva Reserva de Importacion",H,k,!0),setTimeout(()=>{const o=document.getElementById("res-customer-search");o&&(o.focus(),o.select())},80);function G(){const o=document.getElementById("res-customer-search"),n=document.getElementById("res-customer-id"),d=document.getElementById("res-customer-results");if(!o||!n||!d)return;const p=u=>{const $=u.toLowerCase().trim(),R=$?l.filter(v=>`${v.name} ${v.doc_number} ${v.nit}`.toLowerCase().includes($)).slice(0,30):l.slice(0,30);if(!R.length){d.innerHTML='<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>';return}d.innerHTML=R.map(v=>`
        <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block"
                onclick="window.selectResCustomer('${window.esc(v.id)}', '${window.esc(v.doc_number||v.nit||"")} - ${window.esc(v.name)}')">
          <div class="font-bold text-gray-800">${window.esc(v.name)}</div>
          <div class="text-[10px] text-gray-500">Doc: ${v.doc_number||v.nit||"S/N"}</div>
        </button>
      `).join("")};o.addEventListener("focus",()=>{p(o.value),d.style.display="block"}),o.addEventListener("input",()=>{n.value="",p(o.value),d.style.display="block"}),o.addEventListener("blur",()=>{setTimeout(()=>{d.style.display="none"},200)});let i=-1;const g=(u,$)=>{$.forEach(R=>{R.style.background=""}),u>=0&&u<$.length&&($[u].style.background="#EEF4FF",$[u].scrollIntoView({block:"nearest"}))};o.addEventListener("keydown",u=>{const $=d.querySelectorAll("button");if(u.key==="ArrowDown")u.preventDefault(),i=Math.min(i+1,$.length-1),g(i,$);else if(u.key==="ArrowUp")u.preventDefault(),i=Math.max(i-1,0),g(i,$);else if(u.key==="Enter"){if(u.preventDefault(),!o.value.trim())return;if(i>=0){const R=l.filter(F=>`${F.name} ${F.doc_number} ${F.nit}`.toLowerCase().includes(o.value.toLowerCase().trim())).slice(0,30),v=R[i]||R[0];v&&window.selectResCustomer(v.id,`${v.doc_number||v.nit||""} - ${v.name}`)}else if($.length>0){const v=l.filter(F=>`${F.name} ${F.doc_number} ${F.nit}`.toLowerCase().includes(o.value.toLowerCase().trim())).slice(0,30)[0];v&&window.selectResCustomer(v.id,`${v.doc_number||v.nit||""} - ${v.name}`)}}else u.key==="Escape"&&(d.style.display="none")}),d.addEventListener("mousedown",u=>{u.preventDefault()})}window.selectResCustomer=function(o,n){const d=document.getElementById("res-customer-id"),p=document.getElementById("res-customer-search"),i=document.getElementById("res-customer-results");d&&p&&(d.value=o,p.value=n,i&&(i.style.display="none"))},window.resQuickAddThirdParty=function(){typeof window.openTerceroForm=="function"?window.openTerceroForm(null,async o=>{try{const n=await window.pb.listAll("third_parties",{filter:"active=true",sort:"name"});l.length=0,l.push(...n);const d=o.doc_number||o.nit||"",p=d?`${d} - ${o.name}`:o.name;window.selectResCustomer(o.id,p),window.showToast("Cliente creado y seleccionado.","success")}catch(n){window.showToast("Error al recargar terceros: "+n.message,"error")}}):window.showToast("Módulo de terceros no disponible.","warning")},G(),s&&setTimeout(async()=>{var d,p;const o=((d=s.expand)==null?void 0:d.customer_id)||l.find(i=>i.id===s.customer_id);if(o){const i=`${o.doc_number||o.nit||""} - ${o.name}`;window.selectResCustomer(o.id,i)}const n=(p=s.expand)==null?void 0:p.sales_order_id;if(n){const i=document.getElementById("res-warehouse"),g=document.getElementById("res-seller"),u=document.getElementById("res-date"),$=document.getElementById("res-due-date"),R=document.getElementById("res-notes");i&&(i.value=n.warehouse_id||""),g&&(g.value=n.seller_id||""),u&&(u.value=n.date||(s.created||"").slice(0,10)),$&&($.value=n.due_date||window.todayStr()),R&&(R.value=s.notes||n.notes||"")}if(f.length)for(const i of f){const g=E.find(u=>u.id===i.product_id);if(g){const u=I?Math.round(Number(i.unit_price||0)*(1+Number(i.iva_rate||0)/100)*100)/100:Number(i.unit_price||0);await U(g,{qty:i.qty,unit_price:u,iva_rate:i.iva_rate})}}else if(w.length){const i={};w.forEach(g=>{i[g.product_id]=(i[g.product_id]||0)+Number(g.qty_reserved||0)});for(const g of Object.keys(i)){const u=E.find($=>$.id===g);u&&await U(u,{qty:i[g]})}}},100);const U=async(o,n=null)=>{x+=1;const d=x,p=document.getElementById("res-lines-body");if(!p)return;const g=(await window.API.getIncomingStockForProduct(o.id).catch(()=>[])||[]).reduce((F,J)=>F+Number(J.qty_available??J.qty??0),0);let u=0,$=(n==null?void 0:n.qty)??1,R=(n==null?void 0:n.iva_rate)??Number(o.iva_rate??19);if(n&&n.unit_price!==void 0)u=n.unit_price;else{const F=Number(o.base_price||0);I?u=Math.round(F*(1+R/100)*100)/100:u=F}const v=document.createElement("tr");v.id=`res-row-${d}`,v.innerHTML=`
      <td>
        <div class="flex flex-col">
          <span class="text-[10px] font-mono text-gray-400">[${window.esc(o.code||"S/C")}]</span>
          <span class="text-xs font-semibold text-gray-800">${window.esc(o.name)}</span>
        </div>
        <input type="hidden" id="resl-prod-${d}" value="${window.esc(o.id)}">
      </td>
      <td class="text-right font-mono" id="resl-avail-${d}">${window.fmtN(g)}</td>
      <td><input type="number" id="resl-qty-${d}" class="form-input text-right" min="0.001" step="0.001" value="${$}" oninput="window.resRecalcLine(${d})"></td>
      <td><input type="number" id="resl-price-${d}" class="form-input text-right" min="0" step="0.01" value="${u}" oninput="window.resRecalcLine(${d})"></td>
      <td>
        <select id="resl-iva-${d}" class="form-input text-right" onchange="window.resRecalcLine(${d})">
          <option value="0" ${R===0?"selected":""}>0</option>
          <option value="5" ${R===5?"selected":""}>5</option>
          <option value="19" ${R===19?"selected":""}>19</option>
        </select>
      </td>
      <td class="text-right font-extrabold text-blue-700" id="resl-total-${d}">$ 0</td>
      <td class="text-center"><button type="button" class="btn btn-danger btn-sm" onclick="document.getElementById('res-row-${d}').remove(); window.resRecalcTotals();"><i class="fas fa-trash-can"></i></button></td>
    `,p.appendChild(v),window.resRecalcLine(d)},C=document.getElementById("res-prod-search"),M=document.getElementById("res-prod-results");window.__resProdFiltered=[];let c=-1;window.resGlobalSearchHover=o=>{c=o;const n=M.querySelectorAll(".res-gsr-row");n.forEach(d=>{d.style.background=""}),o>=0&&o<n.length&&(n[o].style.background="#EEF4FF")};const b=o=>{const n=(o||"").toLowerCase().trim();if(!n){M.style.display="none";return}const d=E.filter(p=>`${p.name} ${p.code||""} ${p.ean_code||""}`.toLowerCase().includes(n)).slice(0,40);if(window.__resProdFiltered=d,!d.length){M.innerHTML='<div class="px-4 py-3 text-xs text-gray-400"><i class="fas fa-box-open mr-1"></i>Sin resultados para esta busqueda.</div>',c=-1,M.style.display="block";return}M.innerHTML=d.map((p,i)=>`
      <button type="button"
        id="res-gsr-item-${i}"
        data-prod-idx="${i}"
        class="w-full text-left px-4 py-2.5 text-xs border-none bg-white cursor-pointer block res-gsr-row"
        style="border-bottom:1px solid #F3F4F6;transition:background .1s"
        onmouseenter="window.resGlobalSearchHover(${i})"
        onmouseleave="this.style.background=''"
        onclick="window.selectResProduct(${i})">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-[9px] font-mono text-gray-400 flex-shrink-0">[${window.esc(p.code||"S/C")}]</span>
            <span class="font-semibold text-gray-800 truncate">${window.esc(p.name)}</span>
          </div>
          <div class="flex items-center gap-3 flex-shrink-0 text-right">
            <span class="text-[10px] px-1.5 py-0.5 rounded font-bold" style="background:#EDE9FE;color:#7C3AED">IVA ${p.iva_rate??19}%</span>
            <span class="font-extrabold text-blue-600 text-xs">${window.fmt(Number(p.base_price||0))}</span>
          </div>
        </div>
      </button>
    `).join(""),c=-1,M.style.display="block"},A=(o,n)=>{n.forEach(d=>{d.style.background=""}),o>=0&&o<n.length&&(n[o].style.background="#EEF4FF",n[o].scrollIntoView({block:"nearest"}))};C==null||C.addEventListener("input",()=>b(C.value)),C==null||C.addEventListener("focus",()=>b(C.value)),C==null||C.addEventListener("keydown",o=>{const n=M.querySelectorAll(".res-gsr-row");if(o.key==="ArrowDown")o.preventDefault(),c=Math.min(c+1,n.length-1),A(c,n);else if(o.key==="ArrowUp")o.preventDefault(),c=Math.max(c-1,0),A(c,n);else if(o.key==="Enter"){if(o.preventDefault(),!C.value.trim())return;c>=0?window.selectResProduct(c):n.length>0&&window.selectResProduct(0)}else o.key==="Escape"&&(M.style.display="none")}),M.addEventListener("mousedown",o=>{o.preventDefault()}),C==null||C.addEventListener("blur",()=>setTimeout(()=>{M.style.display="none"},200)),window.selectResProduct=async function(o){const d=(window.__resProdFiltered||[])[o];d&&(await U(d),C.value="",C.focus(),M.style.display="none")},window.resRecalcLine=function(o){var R,v,F;const n=parseFloat(((R=document.getElementById(`resl-qty-${o}`))==null?void 0:R.value)||"0"),d=parseFloat(((v=document.getElementById(`resl-price-${o}`))==null?void 0:v.value)||"0"),p=parseFloat(((F=document.getElementById(`resl-iva-${o}`))==null?void 0:F.value)||"0");let i=0,g=0,u=0;I?(u=n*d,i=u/(1+p/100),g=u-i):(i=n*d,g=i*(p/100),u=i+g);const $=document.getElementById(`resl-total-${o}`);$&&($.textContent=window.fmt(u)),window.resRecalcTotals()},window.resRecalcTotals=function(){let o=0,n=0;document.querySelectorAll("#res-lines-body tr").forEach($=>{var se,Q,ie;const R=$.id.split("-").pop(),v=parseFloat(((se=document.getElementById(`resl-qty-${R}`))==null?void 0:se.value)||"0"),F=parseFloat(((Q=document.getElementById(`resl-price-${R}`))==null?void 0:Q.value)||"0"),J=parseFloat(((ie=document.getElementById(`resl-iva-${R}`))==null?void 0:ie.value)||"0");let W=0,te=0;if(I){const re=v*F;W=re/(1+J/100),te=re-W}else W=v*F,te=W*(J/100);o+=W,n+=te});const p=o+n,i=document.getElementById("res-total-sub"),g=document.getElementById("res-total-iva"),u=document.getElementById("res-total-net");i&&(i.textContent=window.fmt(o)),g&&(g.textContent=window.fmt(n)),u&&(u.textContent=window.fmt(p))},(Z=document.getElementById("btn-save-reserva"))==null||Z.addEventListener("click",async()=>{var o,n,d,p,i,g,u,$,R,v,F,J,W,te,se;try{const Q=(o=document.getElementById("res-customer-id"))==null?void 0:o.value,ie=((n=document.getElementById("res-warehouse"))==null?void 0:n.value)||null,re=((d=document.getElementById("res-seller"))==null?void 0:d.value)||null,be=((p=document.getElementById("res-date"))==null?void 0:p.value)||window.todayStr(),he=((i=document.getElementById("res-due-date"))==null?void 0:i.value)||be,pe=((u=(g=document.getElementById("res-notes"))==null?void 0:g.value)==null?void 0:u.trim())||"";if(!Q)throw new Error("Selecciona un cliente para la reserva.");const de=[],ue=[],me=document.querySelectorAll("#res-lines-body tr");if(!me.length)throw new Error("Agrega al menos una linea para reservar.");for(let D=0;D<me.length;D++){const S=me[D].id.split("-").pop(),h=($=document.getElementById(`resl-prod-${S}`))==null?void 0:$.value,_=Number(((R=document.getElementById(`resl-qty-${S}`))==null?void 0:R.value)||0),L=Number(((v=document.getElementById(`resl-price-${S}`))==null?void 0:v.value)||0),K=Number(((F=document.getElementById(`resl-iva-${S}`))==null?void 0:F.value)||0);if(!h)throw new Error(`Producto invalido en linea ${D+1}.`);if(!Number.isFinite(_)||_<=0)throw new Error(`Cantidad invalida en linea ${D+1}.`);if(!Number.isFinite(L)||L<0)throw new Error(`Precio invalido en linea ${D+1}.`);const P=E.find(ee=>ee.id===h);if(!P)throw new Error(`No se encontro el producto de la linea ${D+1}.`);if(String(P.type||"").toUpperCase()!=="BIEN")throw new Error(`Solo se pueden reservar productos tipo BIEN. Revisa la linea ${D+1}.`);const O=I?L/(1+K/100):L,z=_*O,Y=z*(K/100),oe=z+Y;de.push({product_id:h,description:`${P.code||""} - ${P.name}`,qty:_,unit_price:O,iva_rate:K,iva_amount:Y,subtotal:z,total:oe}),ue.push({product:P,qty:_})}if(a&&s){for(const D of w)await window.pb.delete("sales_reservation_lines",D.id).catch(()=>{});try{const D=[];for(const h of ue){let _=Number(h.qty||0);const K=[...await window.API.getIncomingStockForProduct(h.product.id)].sort((P,O)=>{var oe,ee,ae,ne;const z=String(((ee=(oe=P.expand)==null?void 0:oe.import_id)==null?void 0:ee.estimated_arrival)||"9999-99-99"),Y=String(((ne=(ae=O.expand)==null?void 0:ae.import_id)==null?void 0:ne.estimated_arrival)||"9999-99-99");return z.localeCompare(Y)});for(const P of K){if(_<=0)break;const O=Number(P.qty_available??P.qty??0);if(O<=0)continue;const z=Math.min(_,O);D.push({product_id:h.product.id,import_id:P.import_id,import_line_id:P.id,qty_reserved:z,eta_snapshot:((W=(J=P.expand)==null?void 0:J.import_id)==null?void 0:W.estimated_arrival)||null}),_-=z}if(_>0)throw new Error(`No hay suficiente stock en importación para ${h.product.name}. Faltan ${window.fmtN(_)} und.`)}const S=s.sales_order_id;if(S){let h=0,_=0;for(const P of de)h+=P.subtotal||0,_+=P.iva_amount||0;const L=h+_;await window.pb.update("sales_orders",S,{customer_id:Q,warehouse_id:ie,seller_id:re,date:be,due_date:he,notes:pe||"Pedido de reserva de importación actualizado",subtotal:h,iva_total:_,total:L});const K=await window.pb.listAll("sales_order_lines",{filter:`sales_order_id="${window.pb.escapeFilterValue(S)}"`});for(const P of K)await window.pb.delete("sales_order_lines",P.id).catch(()=>{});for(let P=0;P<de.length;P++)await window.pb.create("sales_order_lines",{sales_order_id:S,line_order:P+1,...de[P]})}await window.pb.update("sales_reservations",a,{customer_id:Q,notes:pe||"Reserva actualizada desde módulo logística"});for(let h=0;h<D.length;h++){const _=D[h];await window.pb.create("sales_reservation_lines",{reservation_id:a,line_order:h+1,product_id:_.product_id,import_id:_.import_id,import_line_id:_.import_line_id,qty_reserved:_.qty_reserved,qty_dispatched:0,qty_released:0,eta_snapshot:_.eta_snapshot,status:"active",notes:`Reserva ${s.number}`})}await window.API.logAudit("UPDATE","SalesReservation",a,`Reserva ${s.number} actualizada`),window.closeModal(),window.showToast(`Reserva ${s.number} actualizada correctamente`,"success"),typeof r=="function"&&r()}catch(D){for(let S=0;S<w.length;S++){const h=w[S];await window.pb.create("sales_reservation_lines",{reservation_id:a,line_order:h.line_order||S+1,product_id:h.product_id,import_id:h.import_id,import_line_id:h.import_line_id,qty_reserved:h.qty_reserved,qty_dispatched:h.qty_dispatched||0,qty_released:h.qty_released||0,eta_snapshot:h.eta_snapshot||null,status:h.status||"active",notes:h.notes||""}).catch(()=>{})}throw D}}else{const D=[];for(const _ of ue){let L=Number(_.qty||0);const P=[...await window.API.getIncomingStockForProduct(_.product.id)].sort((O,z)=>{var ee,ae,ne,fe;const Y=String(((ae=(ee=O.expand)==null?void 0:ee.import_id)==null?void 0:ae.estimated_arrival)||"9999-99-99"),oe=String(((fe=(ne=z.expand)==null?void 0:ne.import_id)==null?void 0:fe.estimated_arrival)||"9999-99-99");return Y.localeCompare(oe)});for(const O of P){if(L<=0)break;const z=Number(O.qty_available??O.qty??0);if(z<=0)continue;const Y=Math.min(L,z);D.push({product_id:_.product.id,import_id:O.import_id,import_line_id:O.id,qty_reserved:Y,eta_snapshot:((se=(te=O.expand)==null?void 0:te.import_id)==null?void 0:se.estimated_arrival)||null}),L-=Y}if(L>0)throw new Error(`No hay suficiente stock en importacion para ${_.product.name}. Faltan ${window.fmtN(L)} und.`)}const S=await window.API.nextSalesReservationConsecutive(),h=await window.pb.create("sales_reservations",{number:S,customer_id:Q,sales_order_id:"",status:"por_confirmar",notes:pe||"Reserva creada en estado Por Confirmar"});for(let _=0;_<D.length;_++){const L=D[_];await window.pb.create("sales_reservation_lines",{reservation_id:h.id,line_order:_+1,product_id:L.product_id,import_id:L.import_id,import_line_id:L.import_line_id,qty_reserved:L.qty_reserved,qty_dispatched:0,qty_released:0,eta_snapshot:L.eta_snapshot,status:"active",notes:`Reserva ${S}`})}await window.API.logAudit("CREATE","SalesReservation",h.id,`Reserva ${S} creada en estado Por Confirmar`),window.closeModal(),window.showToast(`Reserva ${S} creada en estado "Por Confirmar". Utiliza el botón "Aceptar" cuando el cliente confirme o abone para generar la Orden de Carga.`,"success"),typeof r=="function"&&r()}}catch(Q){window.showToast(Q.message||"No se pudo guardar la reserva","error")}})}window.viewImportReservationDetail=async function(t){var e,a,r,s,w,f;try{const[l,N]=await Promise.all([window.pb.get("sales_reservations",t,{expand:"customer_id,sales_order_id,invoice_id"}),window.pb.listAll("sales_reservation_lines",{filter:`reservation_id="${window.pb.escapeFilterValue(t)}"`,sort:"line_order",expand:"product_id,import_id,import_line_id"})]),E=le[l.status]||{label:l.status||"N/D",badge:"badge-gray"},q=`
      <div class="space-y-5 text-sm" style="color:#374151">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 rounded-xl border" style="background:#F9FAFB;border-color:#E5E7EB">
          <div><span class="text-[10px] uppercase font-bold block" style="color:#6B7280">Reserva</span><span class="font-mono font-semibold text-sm" style="color:#7C3AED">${window.esc(l.number||"S/N")}</span></div>
          <div><span class="text-[10px] uppercase font-bold block" style="color:#6B7280">Cliente</span><span class="font-semibold">${window.esc(((a=(e=l.expand)==null?void 0:e.customer_id)==null?void 0:a.name)||"—")}</span></div>
          <div><span class="text-[10px] uppercase font-bold block" style="color:#6B7280">Estado</span><span class="badge ${E.badge}">${E.label}</span></div>
          <div><span class="text-[10px] uppercase font-bold block" style="color:#6B7280">Pedido</span><span class="font-mono">${window.esc(((s=(r=l.expand)==null?void 0:r.sales_order_id)==null?void 0:s.number)||"—")}</span></div>
          <div><span class="text-[10px] uppercase font-bold block" style="color:#6B7280">Factura</span><span class="font-mono">${window.esc(((f=(w=l.expand)==null?void 0:w.invoice_id)==null?void 0:f.number)||"—")}</span></div>
          <div><span class="text-[10px] uppercase font-bold block" style="color:#6B7280">Creada</span><span class="font-semibold">${window.esc((l.created||"").slice(0,10))}</span></div>
        </div>

        <div class="border rounded-xl overflow-hidden" style="border-color:#E5E7EB">
          <table class="data-table w-full">
            <thead>
              <tr style="background:#F4F8FF">
                <th>Producto</th>
                <th>Importacion</th>
                <th>ETA</th>
                <th class="text-right">Reservado</th>
                <th class="text-right">Despachado</th>
                <th class="text-right">Liberado</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              ${N.map(m=>{var B,x,H,k;const I=le[m.status]||{label:m.status||"N/D",badge:"badge-gray"};return`<tr>
                  <td>${window.esc(((x=(B=m.expand)==null?void 0:B.product_id)==null?void 0:x.name)||m.product_id)}</td>
                  <td>${window.esc(((k=(H=m.expand)==null?void 0:H.import_id)==null?void 0:k.number)||"—")}</td>
                  <td>${window.esc(m.eta_snapshot||"—")}</td>
                  <td class="text-right font-mono">${window.fmtN(Number(m.qty_reserved||0))}</td>
                  <td class="text-right font-mono">${window.fmtN(Number(m.qty_dispatched||0))}</td>
                  <td class="text-right font-mono">${window.fmtN(Number(m.qty_released||0))}</td>
                  <td><span class="badge ${I.badge}">${I.label}</span></td>
                </tr>`}).join("")}
            </tbody>
          </table>
        </div>

        <div class="p-3 rounded-xl" style="background:#F9FAFB;border:1px solid #E5E7EB">
          <strong>Notas:</strong> ${window.esc(l.notes||"Sin notas")}
        </div>
      </div>
    `,T=(l.status==="active"||l.status==="partial")&&!l.invoice_id&&!!l.sales_order_id,y=`
      <button class="btn btn-outline" style="border-color:#3b82f6;color:#3b82f6" onclick="window.printReservationCarta('${window.esc(l.id)}')"><i class="fas fa-print mr-1"></i> Imprimir</button>
      <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
      ${T?`<button class="btn btn-primary" onclick="window.convertReservationToInvoice('${window.esc(l.id)}')"><i class="fas fa-file-invoice"></i> Convertir a factura</button>`:""}
    `;window.openModal(`Detalle Reserva ${l.number||""}`,q,y,!0)}catch(l){window.showToast(l.message||"No se pudo abrir el detalle","error")}};window.convertReservationToInvoice=async function(t){try{const e=await window.pb.get("sales_reservations",t,{expand:"sales_order_id,invoice_id"});if(e.invoice_id){window.showToast("La reserva ya tiene factura asociada.","info"),typeof window.viewSalesInvoiceFromOrder=="function"&&e.invoice_id&&window.viewSalesInvoiceFromOrder(e.invoice_id);return}if(!e.sales_order_id)throw new Error("La reserva no tiene pedido vinculado para facturar.");if(await window.pb.update("sales_orders",e.sales_order_id,{has_pending_delivery:!0,fulfillment_status:"RESERVADO_IMPORTACION"}).catch(()=>{}),window.closeModal(),typeof window.invoiceSalesOrderDirect=="function")window.invoiceSalesOrderDirect(e.sales_order_id),window.showToast("Pedido de la reserva abierto para facturacion.","info");else throw new Error("No se encontro el flujo de facturacion de pedidos.")}catch(e){window.showToast(e.message||"No se pudo convertir la reserva","error")}};window.acceptImportReservation=async function(t){try{const e=await window.pb.get("sales_reservations",t,{expand:"customer_id,sales_order_id"});if(e.sales_order_id){window.showToast("Esta reserva ya fue aceptada y tiene la Orden de Carga / Pedido generada.","info");return}const a=await window.pb.listAll("sales_reservation_lines",{filter:`reservation_id="${window.pb.escapeFilterValue(t)}"`,expand:"product_id"});if(!a.length)throw new Error("La reserva no contiene productos para generar la orden de carga.");window.confirmDialog("Aceptar Reserva y Crear Pedido",`¿Confirmar que el cliente ACEPTÓ o realizó abono para la reserva <strong>${window.esc(e.number||"")}</strong> y generar la ORDEN DE CARGA / PEDIDO para logística?`,async()=>{var r,s;try{const w=await window.API.getProducts({activeOnly:!1}),f=await window.API.getSetting("sales_settings_v2").catch(()=>null),l=f?JSON.parse(f):null,N=((r=l==null?void 0:l.operational)==null?void 0:r.prices_include_iva)===!0,E={};for(const y of a){const m=((s=y.expand)==null?void 0:s.product_id)||w.find(I=>I.id===y.product_id);m&&(E[m.id]||(E[m.id]={product:m,qty:0}),E[m.id].qty+=Number(y.qty_reserved||0))}const q=[];for(const y of Object.keys(E)){const m=E[y],I=Number(m.product.base_price||0),B=Number(m.product.iva_rate??19),x=N?I/(1+B/100):I,H=m.qty*x,k=H*(B/100),G=H+k;q.push({product_id:m.product.id,description:`${m.product.code||""} - ${m.product.name}`,qty:m.qty,unit_price:x,iva_rate:B,iva_amount:k,subtotal:H,total:G})}const T=await window.API.createSalesOrder({number:"AUTO",customer_id:e.customer_id,date:window.todayStr(),due_date:window.addDaysToDateStr(window.todayStr(),5),notes:e.notes?`Reserva ${e.number}: ${e.notes}`:`Orden de Carga generada desde Reserva ${e.number}`,has_pending_delivery:!0,fulfillment_status:"RESERVADO_IMPORTACION"},q);if(await window.pb.update("sales_reservations",t,{status:"accepted",sales_order_id:T.id,notes:e.notes?`${e.notes} | Aceptada -> Pedido ${T.number}`:`Aceptada -> Pedido ${T.number}`}),await window.API.logAudit("UPDATE","SalesReservation",t,`Reserva ${e.number} ACEPTADA. Pedido ${T.number} generado.`),window.showToast(`Reserva ${e.number} ACEPTADA. Se ha creado la Orden de Carga / Pedido ${T.number} para despacho.`,"success"),typeof window.reloadTab=="function")window.reloadTab("reservas-logistica");else{const y=window.getPageContainer?window.getPageContainer(null,"reservas-logistica"):document.getElementById("tab-pane-reservas-logistica");y&&typeof window.renderReservasImportacion=="function"&&window.renderReservasImportacion(y)}}catch(w){window.showToast("Error al aceptar la reserva: "+(w.message||w),"error")}},!1)}catch(e){window.showToast(e.message||"No se pudo procesar la reserva","error")}};window.cancelImportReservation=async function(t,e){const a=prompt(`Vas a cancelar la reserva ${e}.
Escribe el motivo:`);if(a!==null){if(!a.trim()){alert("Debes indicar un motivo de cancelacion.");return}try{const r=await window.pb.listAll("sales_reservation_lines",{filter:`reservation_id="${window.pb.escapeFilterValue(t)}"`});for(const s of r){const w=Number(s.qty_reserved||0),f=Number(s.qty_dispatched||0),l=Number(s.qty_released||0),N=Math.max(0,w-f-l);await window.pb.update("sales_reservation_lines",s.id,{qty_released:l+N,status:f>=w?"completed":"cancelled",notes:`${s.notes||""} | Cancelada: ${a.trim()}`})}if(await window.pb.update("sales_reservations",t,{status:"cancelled",notes:`Cancelada: ${a.trim()}`}),await window.API.logAudit("CANCEL","SalesReservation",t,`Reserva ${e} cancelada | Motivo: ${a.trim()}`),window.showToast("Reserva cancelada","success"),typeof window.reloadTab=="function")window.reloadTab("reservas-logistica");else{const s=window.getPageContainer?window.getPageContainer(null,"reservas-logistica"):document.getElementById("tab-pane-reservas-logistica");s&&we(s)}}catch(r){window.showToast(r.message||"No se pudo cancelar la reserva","error")}}};window.printReservationCarta=async function(t){var e,a,r,s,w,f,l,N,E,q,T,y,m,I,B;try{const[x,H]=await Promise.all([window.pb.get("sales_reservations",t,{expand:"customer_id,sales_order_id,invoice_id"}),window.pb.listAll("sales_reservation_lines",{filter:`reservation_id="${window.pb.escapeFilterValue(t)}"`,sort:"line_order",expand:"product_id,import_id"})]);let k=null,G=[];x.sales_order_id&&(k=await window.pb.get("sales_orders",x.sales_order_id,{expand:"warehouse_id"}).catch(()=>null),G=await window.API.getSalesOrderLines(x.sales_order_id).catch(()=>[]));const[U,C,M,c,b,A,j]=await Promise.all([window.API.getSetting("company_name").catch(()=>"GRAVY S.A.S"),window.API.getSetting("company_nit").catch(()=>"1130636393-2"),window.API.getSetting("company_address").catch(()=>""),window.API.getSetting("company_phone").catch(()=>""),window.API.getSetting("company_email").catch(()=>""),window.API.getSetting("company_city").catch(()=>""),window.API.getSetting("company_country").catch(()=>"")]),V=window.open("","_blank");if(!V){window.showToast("Por favor, permite abrir ventanas emergentes para imprimir.","warning");return}const Z=Number((k==null?void 0:k.subtotal)||0),o=Number((k==null?void 0:k.iva_total)||0),n=Number((k==null?void 0:k.total)||0),d=V.document;d.write(`
      <html>
      <head>
        <title>Reserva de Importacion — ${window.esc(x.number||"")}</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #222; margin: 40px; font-size: 13px; line-height: 1.5; }
          .hdr-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
          .hdr-left { vertical-align: top; width: 60%; }
          .hdr-right { vertical-align: top; width: 40%; text-align: right; }
          .company-name { font-size: 24px; font-weight: bold; color: #0f172a; margin-bottom: 4px; }
          .document-title { font-size: 22px; font-weight: 800; color: #1e3a8a; margin-bottom: 5px; }
          .box { border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; background: #f8fafc; margin-bottom: 16px; }
          .box-title { font-weight: bold; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-bottom: 10px; color: #1e293b; }
          .details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
          .details-grid div span { font-weight: bold; color: #475569; }
          .lines-table { width: 100%; border-collapse: collapse; margin: 14px 0 24px 0; }
          .lines-table th { background: #0f172a; color: #ffffff; text-align: left; padding: 10px; font-size: 12px; text-transform: uppercase; }
          .lines-table td { padding: 10px; border-bottom: 1px solid #e2e8f0; }
          .lines-table tr:last-child td { border-bottom: 2px solid #0f172a; }
          .totals-table { width: 40%; float: right; border-collapse: collapse; margin-bottom: 30px; }
          .totals-table td { padding: 8px 10px; }
          .totals-table tr.grand-total td { font-size: 15px; font-weight: bold; color: #1e3a8a; border-top: 1px solid #cbd5e1; }
          .footer { clear: both; text-align: center; border-top: 1.5px dashed #cbd5e1; padding-top: 18px; color: #64748b; font-size: 11px; margin-top: 30px; }
        </style>
      </head>
      <body>
        <table class="hdr-table">
          <tr>
            <td class="hdr-left">
              <div class="company-name">${window.esc(U)}</div>
              <div>NIT: ${window.esc(C)}</div>
              ${M?`<div>Direccion: ${window.esc(M)}</div>`:""}
              ${c?`<div>Telefono: ${window.esc(c)}</div>`:""}
              ${b?`<div>Email: ${window.esc(b)}</div>`:""}
              ${A||j?`<div>${window.esc(A)}${A&&j?", ":""}${window.esc(j)}</div>`:""}
            </td>
            <td class="hdr-right">
              <div class="document-title">RESERVA DE IMPORTACION</div>
              <div style="font-size:16px;font-weight:bold;color:#ef4444;margin-bottom:10px">${window.esc(x.number||"S/N")}</div>
              <div>Fecha: ${window.esc((x.created||"").slice(0,10))}</div>
              <div>Estado: ${window.esc((((e=le[x.status])==null?void 0:e.label)||x.status||"N/D").toUpperCase())}</div>
              ${(r=(a=x.expand)==null?void 0:a.sales_order_id)!=null&&r.number?`<div>Pedido: ${window.esc(x.expand.sales_order_id.number)}</div>`:""}
              ${(w=(s=x.expand)==null?void 0:s.invoice_id)!=null&&w.number?`<div>Factura: ${window.esc(x.expand.invoice_id.number)}</div>`:""}
            </td>
          </tr>
        </table>

        <div class="box">
          <div class="box-title">Datos del Cliente</div>
          <div class="details-grid">
            <div><span>Cliente:</span> ${window.esc(((l=(f=x.expand)==null?void 0:f.customer_id)==null?void 0:l.name)||"—")}</div>
            <div><span>NIT/Documento:</span> ${window.esc(((E=(N=x.expand)==null?void 0:N.customer_id)==null?void 0:E.doc_number)||((T=(q=x.expand)==null?void 0:q.customer_id)==null?void 0:T.nit)||"—")}</div>
            <div><span>Pedido asociado:</span> ${window.esc(((m=(y=x.expand)==null?void 0:y.sales_order_id)==null?void 0:m.number)||"—")}</div>
            <div><span>Bodega:</span> ${window.esc(((B=(I=k==null?void 0:k.expand)==null?void 0:I.warehouse_id)==null?void 0:B.name)||"—")}</div>
            <div><span>Notas:</span> ${window.esc(x.notes||"Sin notas")}</div>
          </div>
        </div>

        <div class="box">
          <div class="box-title">Lineas de Reserva (Logistica)</div>
          <table class="lines-table" style="margin-top:0">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Importacion</th>
                <th>ETA</th>
                <th style="text-align:right">Reservado</th>
                <th style="text-align:right">Despachado</th>
                <th style="text-align:right">Liberado</th>
              </tr>
            </thead>
            <tbody>
              ${H.map(p=>{var i,g,u,$;return`
                <tr>
                  <td>${window.esc(((g=(i=p.expand)==null?void 0:i.product_id)==null?void 0:g.name)||p.product_id||"Producto")}</td>
                  <td>${window.esc((($=(u=p.expand)==null?void 0:u.import_id)==null?void 0:$.number)||"—")}</td>
                  <td>${window.esc(p.eta_snapshot||"—")}</td>
                  <td style="text-align:right">${window.fmtN(Number(p.qty_reserved||0))}</td>
                  <td style="text-align:right">${window.fmtN(Number(p.qty_dispatched||0))}</td>
                  <td style="text-align:right">${window.fmtN(Number(p.qty_released||0))}</td>
                </tr>
              `}).join("")}
            </tbody>
          </table>
        </div>

        ${G.length?`
          <div class="box">
            <div class="box-title">Detalle Comercial del Pedido Asociado</div>
            <table class="lines-table" style="margin-top:0">
              <thead>
                <tr>
                  <th>Producto/Servicio</th>
                  <th style="text-align:right">Cant.</th>
                  <th style="text-align:right">Vlr Unitario</th>
                  <th style="text-align:right">IVA %</th>
                  <th style="text-align:right">Total</th>
                </tr>
              </thead>
              <tbody>
                ${G.map(p=>{var i,g;return`
                  <tr>
                    <td>${window.esc(p.description||((g=(i=p.expand)==null?void 0:i.product_id)==null?void 0:g.name)||"Linea")}</td>
                    <td style="text-align:right">${window.fmtN(Number(p.qty||0))}</td>
                    <td style="text-align:right">${window.fmt(Number(p.unit_price||0))}</td>
                    <td style="text-align:right">${window.esc(String(p.iva_rate||0))}%</td>
                    <td style="text-align:right">${window.fmt(Number(p.total||0))}</td>
                  </tr>
                `}).join("")}
              </tbody>
            </table>
          </div>

          <table class="totals-table">
            <tr>
              <td>Subtotal:</td>
              <td style="text-align:right;font-weight:600">${window.fmt(Z)}</td>
            </tr>
            <tr>
              <td>IVA:</td>
              <td style="text-align:right;font-weight:600">${window.fmt(o)}</td>
            </tr>
            <tr class="grand-total">
              <td>TOTAL:</td>
              <td style="text-align:right">${window.fmt(n)}</td>
            </tr>
          </table>
        `:""}

        <div class="footer">
          <p>Documento de reserva logistica de importacion para control de entregas pendientes.</p>
          <p>Software de Gestion GRAVY v2.0</p>
        </div>

        <script>
          window.onload = function() { window.print(); }
        <\/script>
      </body>
      </html>
    `),d.close()}catch(x){window.showToast("Error al imprimir reserva: "+(x.message||x),"error")}};window.renderReservasImportacion=we;window.editImportReservation=t=>{ge(t,()=>{if(typeof window.reloadTab=="function")window.reloadTab("reservas-logistica");else{const e=window.getPageContainer?window.getPageContainer(null,"reservas-logistica"):document.getElementById("tab-pane-reservas-logistica");e&&we(e)}})};async function ye(t){var e,a,r,s,w,f,l,N;t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando reporte de inventario en tránsito...</div>';try{const[E,q,T]=await Promise.all([window.pb.listAll("import_lines",{filter:'import_id.status="transito" || import_id.status="nacionalizacion"',expand:"import_id,product_id,import_id.supplier_id"}),window.pb.listAll("sales_reservation_lines",{filter:'import_line_id!="" && (status="active" || status="partial") && (reservation_id.status="active" || reservation_id.status="partial")',expand:"reservation_id,reservation_id.customer_id,product_id"}).catch(()=>[]),window.API.getProducts({activeOnly:!1})]),y={};for(const c of q){const b=c.import_line_id;if(!b)continue;const A=Math.max(0,Number(c.qty_reserved||0)-Number(c.qty_dispatched||0)-Number(c.qty_released||0));y[b]||(y[b]={qty:0,items:[]}),y[b].qty+=A,y[b].items.push({reservation_number:((a=(e=c.expand)==null?void 0:e.reservation_id)==null?void 0:a.number)||"RES",customer_name:((f=(w=(s=(r=c.expand)==null?void 0:r.reservation_id)==null?void 0:s.expand)==null?void 0:w.customer_id)==null?void 0:f.name)||"Cliente",qty_reserved:A,created:c.created})}const m=E.map(c=>{var d,p,i;const b=((d=c.expand)==null?void 0:d.product_id)||T.find(g=>g.id===c.product_id),A=(p=c.expand)==null?void 0:p.import_id,j=(i=A==null?void 0:A.expand)==null?void 0:i.supplier_id,V=Number(c.qty||0),Z=y[c.id]||{qty:0,items:[]},o=Z.qty,n=Math.max(0,V-o);return{id:c.id,product_id:c.product_id,code:(b==null?void 0:b.code)||"S/C",name:(b==null?void 0:b.name)||"Producto Desconocido",unit_measure:(b==null?void 0:b.unit_measure)||"UND",import_id:A==null?void 0:A.id,import_number:(A==null?void 0:A.number)||"S/N",supplier_name:(j==null?void 0:j.name)||"Proveedor Int.",estimated_arrival:(A==null?void 0:A.estimated_arrival)||"—",total_qty:V,reserved_qty:o,available_qty:n,reservations:Z.items}}),I={};for(const c of m){const b=c.product_id||c.code;I[b]||(I[b]={code:c.code,name:c.name,unit_measure:c.unit_measure,total_qty:0,reserved_qty:0,available_qty:0,imports_count:0,items:[]}),I[b].total_qty+=c.total_qty,I[b].reserved_qty+=c.reserved_qty,I[b].available_qty+=c.available_qty,I[b].imports_count+=1,I[b].items.push(c)}const B=Object.values(I),x=B.length,H=B.reduce((c,b)=>c+b.total_qty,0),k=B.reduce((c,b)=>c+b.reserved_qty,0),G=B.reduce((c,b)=>c+b.available_qty,0);window.__transitReportData={itemRecords:m,summaryRows:B},t.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="text-lg font-bold" style="color:#0D2137">Inventario en Tránsito & Disponibilidad para Ventas</h3>
          <p class="text-sm" style="color:#6B7280">Monitoreo de referencias en importación: unidades totales, reservas de clientes y disponible libre para ofertar.</p>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-outline" id="btn-export-transit-excel"><i class="fas fa-file-excel text-emerald-600 mr-1.5"></i> Exportar a Excel</button>
          <button class="btn btn-outline" id="btn-print-transit-report"><i class="fas fa-print text-blue-600 mr-1.5"></i> Imprimir</button>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        ${X("Referencias en Tránsito",x,"fas fa-boxes-stacked","#7C3AED","#EDE9FE")}
        ${X("Total Unidades Importación",window.fmtN(H),"fas fa-truck-ramp-box","#6D28D9","#EDE9FE")}
        ${X("Unidades Reservadas",window.fmtN(k),"fas fa-lock","#D97706","#FEF3C7")}
        ${X("Disponibles para Vender",window.fmtN(G),"fas fa-circle-check","#059669","#DCFCE7")}
      </div>

      <div class="bg-white rounded-2xl border p-3 mb-4 flex flex-wrap gap-3 items-center justify-between" style="border-color:#F0F0F0">
        <div class="flex flex-1 gap-3 items-center min-w-64">
          <div class="relative flex-1">
            <i class="fas fa-search" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#9CA3AF;font-size:12px"></i>
            <input id="transit-q" class="form-input w-full pl-9 text-sm" placeholder="Buscar por código, producto, importación o proveedor...">
          </div>
          <select id="transit-view-mode" class="form-input text-sm" style="max-width:260px">
            <option value="summary">Vista Consolidada por Producto</option>
            <option value="detailed">Vista Detallada por Importación</option>
          </select>
        </div>
      </div>

      <div id="transit-report-table-wrap" class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        ${ve(B)}
      </div>
    `;const U=document.getElementById("transit-q"),C=document.getElementById("transit-view-mode"),M=()=>{const c=((U==null?void 0:U.value)||"").toLowerCase().trim(),b=(C==null?void 0:C.value)||"summary",A=document.getElementById("transit-report-table-wrap");if(A)if(b==="summary"){const j=B.filter(V=>`${V.code} ${V.name}`.toLowerCase().includes(c));A.innerHTML=ve(j)}else{const j=m.filter(V=>`${V.code} ${V.name} ${V.import_number} ${V.supplier_name}`.toLowerCase().includes(c));A.innerHTML=xe(j)}};U==null||U.addEventListener("input",M),C==null||C.addEventListener("change",M),(l=document.getElementById("btn-export-transit-excel"))==null||l.addEventListener("click",()=>Ie(m)),(N=document.getElementById("btn-print-transit-report"))==null||N.addEventListener("click",()=>Ce(m,B))}catch(E){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>Error al cargar reporte de inventario en tránsito: ${window.esc(E.message)}</div>`}}function ve(t){return t.length?`
    <div class="overflow-x-auto">
      <table class="data-table">
        <thead>
          <tr>
            <th>Código</th>
            <th>Producto / Referencia</th>
            <th class="text-center">Importaciones</th>
            <th class="text-right">Total Tránsito</th>
            <th class="text-right">Reservado Clientes</th>
            <th class="text-right font-extrabold" style="color:#059669">Disponible Ventas</th>
            <th class="text-center">Estado</th>
            <th class="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${t.map(e=>{let a='<span class="badge badge-green">🟢 100% Libre</span>';return e.available_qty<=0?a='<span class="badge badge-red">🔴 100% Reservado</span>':e.reserved_qty>0&&(a='<span class="badge badge-yellow">🔵 Parcialmente Reservado</span>'),`
              <tr>
                <td class="font-mono font-bold text-xs" style="color:#7C3AED">${window.esc(e.code)}</td>
                <td class="font-semibold text-gray-800">${window.esc(e.name)}</td>
                <td class="text-center"><span class="badge badge-gray">${e.imports_count} ord.</span></td>
                <td class="text-right font-mono font-bold">${window.fmtN(e.total_qty)} ${e.unit_measure}</td>
                <td class="text-right font-mono text-amber-600 font-semibold">${window.fmtN(e.reserved_qty)} ${e.unit_measure}</td>
                <td class="text-right font-mono font-extrabold text-emerald-600 text-sm">${window.fmtN(e.available_qty)} ${e.unit_measure}</td>
                <td class="text-center">${a}</td>
                <td class="text-center">
                  <button class="btn btn-outline btn-sm" title="Ver desglose por importación" onclick="window.viewProductTransitDetail('${window.esc(e.code)}')">
                    <i class="fas fa-eye"></i> Detalle
                  </button>
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    </div>
  `:'<div class="p-10 text-center text-gray-400"><i class="fas fa-box-open mr-2 text-xl"></i>No se encontraron referencias en tránsito.</div>'}function xe(t){return t.length?`
    <div class="overflow-x-auto">
      <table class="data-table">
        <thead>
          <tr>
            <th>Importación</th>
            <th>Proveedor Int.</th>
            <th>ETA (Llegada)</th>
            <th>Código</th>
            <th>Producto</th>
            <th class="text-right">Cant. Importada</th>
            <th class="text-right">Reservada</th>
            <th class="text-right font-extrabold" style="color:#059669">Disponible Ventas</th>
            <th>Reservas Activas de Clientes</th>
          </tr>
        </thead>
        <tbody>
          ${t.map(e=>{const a=e.reservations.length?e.reservations.map(r=>`
                  <span class="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200" title="${window.esc(r.customer_name)}">
                    <i class="fas fa-user text-[9px]"></i> <b>${window.esc(r.reservation_number)}:</b> ${window.esc(r.customer_name)} (${window.fmtN(r.qty_reserved)})
                  </span>
                `).join(" "):'<span class="text-xs text-gray-400 italic">Sin reservas</span>';return`
              <tr>
                <td><span class="font-mono font-bold text-xs" style="color:#7C3AED">${window.esc(e.import_number)}</span></td>
                <td class="text-xs text-gray-600">${window.esc(e.supplier_name)}</td>
                <td class="text-xs font-semibold" style="color:#D97706"><i class="fas fa-calendar-day mr-1"></i>${window.esc(e.estimated_arrival)}</td>
                <td class="font-mono text-xs text-gray-700">${window.esc(e.code)}</td>
                <td class="font-semibold text-gray-800 text-xs">${window.esc(e.name)}</td>
                <td class="text-right font-mono text-xs font-bold">${window.fmtN(e.total_qty)}</td>
                <td class="text-right font-mono text-xs text-amber-600 font-semibold">${window.fmtN(e.reserved_qty)}</td>
                <td class="text-right font-mono text-xs font-extrabold text-emerald-600">${window.fmtN(e.available_qty)}</td>
                <td class="text-xs">${a}</td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    </div>
  `:'<div class="p-10 text-center text-gray-400"><i class="fas fa-box-open mr-2 text-xl"></i>No se encontraron importaciones en tránsito.</div>'}function Ie(t){if(typeof window.exportToExcel=="function"){const e=[{key:"import_number",label:"Nro. Importación"},{key:"supplier_name",label:"Proveedor Internacional"},{key:"estimated_arrival",label:"ETA Arribo Estimado"},{key:"code",label:"Código Producto"},{key:"name",label:"Producto / Referencia"},{key:"total_qty",label:"Cantidad Importada"},{key:"reserved_qty",label:"Cantidad Reservada Clientes"},{key:"available_qty",label:"Disponible para Ventas"}];window.exportToExcel("Reporte_Inventario_Transito_Disponibilidad",e,t),window.showToast("Reporte exportado a Excel correctamente.","success")}else window.showToast("Exportador de Excel no disponible.","error")}function Ce(t,e){const a=window.open("","_blank");if(!a)return;const r=`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Reporte de Inventario en Tránsito & Disponibilidad</title>
      <style>
        body { font-family: sans-serif; padding: 20px; color: #333; }
        h2 { color: #0D2137; margin-bottom: 4px; }
        p { color: #666; font-size: 13px; margin-top: 0; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 12px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background: #f3f4f6; color: #111827; }
        .text-right { text-align: right; }
        .font-bold { font-weight: bold; }
        .text-emerald { color: #059669; font-weight: bold; }
        .text-amber { color: #d97706; }
      </style>
    </head>
    <body>
      <h2>GRAVY v2.0 - Reporte de Disponibilidad de Inventario en Tránsito</h2>
      <p>Generado el: ${new Date().toLocaleString("es-CO")}</p>
      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Producto</th>
            <th>Nro. Imp</th>
            <th>Proveedor</th>
            <th>ETA</th>
            <th class="text-right">Importado</th>
            <th class="text-right">Reservado</th>
            <th class="text-right">Disponible Ventas</th>
          </tr>
        </thead>
        <tbody>
          ${t.map(s=>`
            <tr>
              <td>${window.esc(s.code)}</td>
              <td>${window.esc(s.name)}</td>
              <td>${window.esc(s.import_number)}</td>
              <td>${window.esc(s.supplier_name)}</td>
              <td>${window.esc(s.estimated_arrival)}</td>
              <td class="text-right font-bold">${window.fmtN(s.total_qty)}</td>
              <td class="text-right text-amber">${window.fmtN(s.reserved_qty)}</td>
              <td class="text-right text-emerald">${window.fmtN(s.available_qty)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <script>window.onload = function() { window.print(); }<\/script>
    </body>
    </html>
  `;a.document.write(r),a.document.close()}window.viewProductTransitDetail=function(t){const e=window.__transitReportData;if(!e)return;const a=e.itemRecords.filter(w=>w.code===t);if(!a.length){window.showToast("No hay detalles para este producto.","info");return}const r=a[0].name,s=`
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="p-3 rounded-xl bg-blue-50 border border-blue-100">
        <span class="text-xs text-blue-700 font-mono">[${window.esc(t)}]</span>
        <h4 class="font-bold text-blue-900">${window.esc(r)}</h4>
      </div>
      ${xe(a)}
    </div>
  `;window.openModal(`Desglose de Tránsito: ${t}`,s,'<button class="btn btn-primary" onclick="closeModal()">Cerrar</button>',!0)};window.renderTransitInventoryReport=ye;export{we as renderReservasImportacion,ye as renderTransitInventoryReport};
