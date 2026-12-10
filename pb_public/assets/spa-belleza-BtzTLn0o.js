import{a as le}from"./main-CbS6wio7.js";import"./style-BGEaCBSK.js";const ae={pending:{label:"Programada",badge:"badge-orange",color:"#C46516"},in_progress:{label:"En Proceso",badge:"badge-blue",color:"#2446B8"},completed:{label:"Terminada",badge:"badge-green",color:"#059669"},cancelled:{label:"Cancelada",badge:"badge-red",color:"#DC2626"}};let ye=!1;function O(s){if(!s)return 0;const p=s.base_price||0;if(ye){const n=s.iva_rate??19;return Math.round(p*(1+n/100)*100)/100}return p}function xe(s){if(!s)return"—";const p=String(s).split("-");if(p.length!==3)return s;const n=parseInt(p[0],10),e=parseInt(p[1],10)-1,u=parseInt(p[2],10);if(isNaN(n)||isNaN(e)||isNaN(u))return s;const g=new Date;let x=g.getFullYear()-n,m=g.getMonth()-e,l=g.getDate()-u;if(l<0){m--;const y=new Date(g.getFullYear(),g.getMonth(),0);l+=y.getDate()}m<0&&(x--,m+=12);const d=[];return x>0&&d.push(`${x} ${x===1?"año":"años"}`),m>0&&d.push(`${m} ${m===1?"mes":"meses"}`),x===0&&m===0&&l>=0&&d.push(`${l} ${l===1?"día":"días"}`),d.join(", ")||"0 días"}function we(s){var e;window.openModal("Registrar Nuevo Cliente",`
    <div class="space-y-3 text-xs" style="color:#374151">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label font-bold">Tipo Documento</label>
          <select id="quickc-doc-type" class="form-input text-xs">
            <option value="CC" selected>Cédula de Ciudadanía (CC)</option>
            <option value="CE">Cédula de Extranjería (CE)</option>
            <option value="NIT">NIT</option>
            <option value="PP">Pasaporte</option>
            <option value="TI">Tarjeta de Identidad</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Número de Documento <span style="color:#EF4444">*</span></label>
          <input id="quickc-doc-num" class="form-input text-xs" placeholder="Ej: 1020304050" required>
        </div>
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Nombre Completo <span style="color:#EF4444">*</span></label>
          <input id="quickc-name" class="form-input text-xs" placeholder="Ej: Laura Sofía Gómez" required>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Teléfono Celular / WhatsApp</label>
          <input id="quickc-phone" class="form-input text-xs" placeholder="Ej: 3101234567">
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Correo Electrónico</label>
          <input id="quickc-email" type="email" class="form-input text-xs" placeholder="Ej: cliente@correo.com">
        </div>
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Dirección</label>
          <input id="quickc-address" class="form-input text-xs" placeholder="Ej: Calle 10 # 40-20">
        </div>
      </div>
    </div>
  `,`
    <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary btn-sm" id="btn-save-quick-client" style="background:#8B5CF6; border-color:#8B5CF6">
      <i class="fas fa-user-plus mr-1"></i> Guardar y Seleccionar
    </button>
  `,!1),(e=document.getElementById("btn-save-quick-client"))==null||e.addEventListener("click",async()=>{const u=document.getElementById("btn-save-quick-client"),g=document.getElementById("quickc-doc-type").value,x=document.getElementById("quickc-doc-num").value.trim(),m=document.getElementById("quickc-name").value.trim(),l=document.getElementById("quickc-phone").value.trim(),d=document.getElementById("quickc-email").value.trim().toLowerCase(),y=document.getElementById("quickc-address").value.trim();if(!x||!m){window.showToast("Documento y Nombre son campos requeridos.","warning");return}u&&(u.disabled=!0,u.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...');try{const r={type:"CLIENTE",doc_type:g,doc_number:x,name:m,phone:l,email:d,address:y,active:!0},b=await window.pb.create("third_parties",r);window.showToast("Cliente creado exitosamente.","success"),window.closeModal(),s(b)}catch(r){window.showToast("Error creando cliente: "+(r.message||r),"error")}finally{u&&(u.disabled=!1,u.innerHTML='<i class="fas fa-user-plus mr-1"></i> Guardar y Seleccionar')}})}function oe(s){const{searchInput:p,hiddenInput:n,resultsContainer:e,getItems:u,onSelect:g}=s;let x=-1,m=[];const l=()=>{const r=p.value.toLowerCase().trim();if(m=u(r),x=m.length>0?0:-1,m.length===0){e.innerHTML=`
        <div class="px-3 py-3 text-xs text-gray-400 italic text-center">No se encontraron coincidencias</div>
      `,e.style.display="block";return}e.innerHTML=m.map((c,_)=>`
      <div data-idx="${_}" class="ac-item-row w-full text-left px-3 py-2 text-xs border-b cursor-pointer transition-colors ${_===x?"bg-purple-100 font-bold":"bg-white hover:bg-gray-100"}" style="border-bottom-color:#F3F4F6">
        <div class="font-bold text-gray-800 flex items-center justify-between">
          <span>${window.esc(c.title)}</span>
          ${c.badge?`<span class="text-[10px] px-1.5 py-0.5 rounded bg-purple-100 text-purple-700 font-semibold">${window.esc(c.badge)}</span>`:""}
        </div>
        ${c.subtitle?`<div class="text-[10px] text-gray-500 mt-0.5">${window.esc(c.subtitle)}</div>`:""}
      </div>
    `).join(""),e.style.display="block",e.querySelectorAll(".ac-item-row").forEach((c,_)=>{c.addEventListener("mousedown",w=>{w.preventDefault(),y(m[_])}),c.addEventListener("mouseenter",()=>{d(_)})})},d=r=>{e.querySelectorAll(".ac-item-row").forEach((c,_)=>{_===r?(c.classList.add("bg-purple-100","font-bold"),c.classList.remove("bg-white","hover:bg-gray-100"),c.scrollIntoView({block:"nearest"})):(c.classList.remove("bg-purple-100","font-bold"),c.classList.add("bg-white"))}),x=r},y=r=>{r&&(n.value=r.id,p.value=r.title,e.style.display="none",g&&g(r))};p.addEventListener("focus",()=>{l()}),p.addEventListener("input",()=>{n.value="",l()}),p.addEventListener("blur",()=>{setTimeout(()=>{e.style.display="none"},180)}),p.addEventListener("keydown",r=>{if(e.style.display==="none"&&(r.key==="ArrowDown"||r.key==="ArrowUp")){l();return}if(r.key==="ArrowDown"){if(r.preventDefault(),m.length>0){const b=(x+1)%m.length;d(b)}}else if(r.key==="ArrowUp"){if(r.preventDefault(),m.length>0){const b=(x-1+m.length)%m.length;d(b)}}else r.key==="Enter"?e.style.display==="block"&&x>=0&&x<m.length&&(r.preventDefault(),y(m[x])):r.key==="Escape"&&(e.style.display="none")})}async function he(s){var r,b,c,_;if(s=(window.getPageContainer||(w=>w||document.getElementById("page-content")))(s),!s)return;window.renderSpaBelleza=he;try{const[w,o]=await Promise.all([window.API.getSetting("sales_settings_v2").catch(()=>null),window.API.getSetting("pos_settings_v1").catch(()=>null)]),t=w?JSON.parse(w):null,i=o?JSON.parse(o):null;ye=((r=t==null?void 0:t.operational)==null?void 0:r.prices_include_iva)===!0||((b=i==null?void 0:i.special)==null?void 0:b.prices_include_iva)===!0}catch(w){console.warn("Error loading config in spa-belleza.ts:",w)}s.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold flex items-center gap-2" style="color:#0D2137">
          <i class="fas fa-[#8B5CF6] fa-spa text-purple-600"></i> Spa de Belleza y Estética Humana
        </h3>
        ${(window.gravyInfoTip||(()=>""))({title:"Spa de Belleza y Estética",whatIs:"Gestión de cosmetología, tratamientos faciales/corporales y fichas clínicas estéticas.",purpose:"Coordinar agenda con especialistas, portal de citas online y facturación."})}
      </div>

      <div class="flex items-center gap-2">
        <a href="/citas.html" target="_blank" class="btn btn-outline btn-sm text-purple-700 font-bold border-purple-300 hover:bg-purple-50" title="Abrir página web pública de agendamiento de citas">
          <i class="fas fa-globe text-purple-600"></i> Portal Citas Online <i class="fas fa-up-right-from-square text-[10px] ml-0.5"></i>
        </a>
        <button id="btn-new-beauty-client-main" class="btn btn-outline btn-sm">
          <i class="fas fa-user-plus text-purple-600"></i> Nueva Ficha Estética
        </button>
        <button id="btn-new-beauty-appt-main" class="btn btn-primary btn-sm" style="background:#8B5CF6; border-color:#8B5CF6">
          <i class="fas fa-calendar-plus"></i> Agendar Cita Estética
        </button>
      </div>
    </div>

    <!-- Pestañas Principales -->
    <div class="border-b mb-6" style="border-color:#E5E7EB">
      <nav class="flex gap-6 text-sm font-semibold">
        <button id="tab-btn-beauty-agenda" class="pb-3 border-b-2 text-purple-600 border-purple-600 flex items-center gap-2 cursor-pointer bg-transparent border-none">
          <i class="fas fa-calendar-days"></i> Agenda de Citas
        </button>
        <button id="tab-btn-beauty-clients" class="pb-3 border-b-2 text-gray-500 border-transparent hover:text-gray-700 flex items-center gap-2 cursor-pointer bg-transparent border-none">
          <i class="fas fa-id-card"></i> Expedientes Estéticos
        </button>
        <button id="tab-btn-beauty-reports" class="pb-3 border-b-2 text-gray-500 border-transparent hover:text-gray-700 flex items-center gap-2 cursor-pointer bg-transparent border-none">
          <i class="fas fa-chart-line"></i> Reportes y Métricas
        </button>
        <button id="tab-btn-beauty-config" class="pb-3 border-b-2 text-gray-500 border-transparent hover:text-gray-700 flex items-center gap-2 cursor-pointer bg-transparent border-none">
          <i class="fas fa-sliders text-purple-500"></i> Portal Citas & Servicios Online
        </button>
      </nav>
    </div>

    <!-- Contenedores de Sección -->
    <div id="beauty-sec-agenda" class="spa-tab-sec block"></div>
    <div id="beauty-sec-clients" class="spa-tab-sec hidden"></div>
    <div id="beauty-sec-reports" class="spa-tab-sec hidden"></div>
    <div id="beauty-sec-config" class="spa-tab-sec hidden"></div>
  `;const n=document.getElementById("tab-btn-beauty-agenda"),e=document.getElementById("tab-btn-beauty-clients"),u=document.getElementById("tab-btn-beauty-reports"),g=document.getElementById("tab-btn-beauty-config"),x=document.getElementById("beauty-sec-agenda"),m=document.getElementById("beauty-sec-clients"),l=document.getElementById("beauty-sec-reports"),d=document.getElementById("beauty-sec-config"),y=(w,o)=>{[n,e,u,g].forEach(t=>{t&&(t.classList.remove("text-purple-600","border-purple-600"),t.classList.add("text-gray-500","border-transparent"))}),[x,m,l,d].forEach(t=>{t&&t.classList.add("hidden")}),w.classList.remove("text-gray-500","border-transparent"),w.classList.add("text-purple-600","border-purple-600"),o.classList.remove("hidden")};n.addEventListener("click",()=>{y(n,x),U(x)}),e.addEventListener("click",()=>{y(e,m),se(m)}),u.addEventListener("click",()=>{y(u,l),Ce(l)}),g.addEventListener("click",()=>{y(g,d),Q(d)}),(c=document.getElementById("btn-new-beauty-client-main"))==null||c.addEventListener("click",()=>{ne(null,()=>{m.classList.contains("hidden")||se(m)})}),(_=document.getElementById("btn-new-beauty-appt-main"))==null||_.addEventListener("click",()=>{re(null,()=>{x.classList.contains("hidden")||U(x)})}),U(x)}async function U(s){const p=await window.pb.listAll("third_parties",{filter:le("ESTILISTA"),sort:"name"}).catch(()=>[]),n=await window.pb.listAll("third_parties",{filter:"active=true",sort:"name"}).catch(()=>[]),e=new Map(n.map(r=>[r.id,r]));s.innerHTML=`
    <div class="p-4 rounded-xl bg-white border mb-6 flex flex-wrap items-center justify-between gap-4" style="border-color:#E5E7EB">
      <div class="flex flex-wrap items-center gap-3">
        <div>
          <label class="text-xs font-bold text-gray-500 block mb-1">Fecha de Agenda</label>
          <input id="beauty-agenda-date" type="date" class="form-input text-sm py-1.5 px-3" value="${window.todayStr()}">
        </div>
        <div>
          <label class="text-xs font-bold text-gray-500 block mb-1">Cosmetóloga / Especialista</label>
          <select id="beauty-agenda-stylist" class="form-input text-sm py-1.5 px-3">
            <option value="">— Todas las Especialistas —</option>
            ${p.map(r=>`<option value="${r.id}">${window.esc(r.name)}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button id="btn-export-beauty-agenda" class="btn btn-outline btn-sm">
          <i class="fas fa-file-excel text-green-600 mr-1"></i> Exportar Agenda
        </button>
        <button id="btn-new-beauty-appt" class="btn btn-primary btn-sm" style="background:#8B5CF6; border-color:#8B5CF6">
          <i class="fas fa-plus mr-1"></i> Agendar Cita
        </button>
      </div>
    </div>

    <!-- Grid de Citas -->
    <div id="beauty-agenda-list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="col-span-full py-10 text-center text-gray-400"><i class="fas fa-calendar-days mr-2"></i>Cargando citas estéticas del día...</div>
    </div>
  `;const u=document.getElementById("beauty-agenda-date"),g=document.getElementById("beauty-agenda-stylist"),x=document.getElementById("beauty-agenda-list"),m=document.getElementById("btn-new-beauty-appt"),l=document.getElementById("btn-export-beauty-agenda");let d=[];const y=async()=>{x.innerHTML='<div class="col-span-full py-10 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando citas...</div>';const r=u.value,b=g.value;try{let c=`start_time >= "${r} 00:00" && start_time <= "${r} 23:59"`;b&&(c+=` && stylist_id = "${b}"`);const w=(await window.pb.listAll("appointments",{filter:c,sort:"start_time",expand:"spa_client_id,client_id,stylist_id,service_id,sales_order_id"}).catch(()=>window.pb.listAll("appointments",{filter:c}).catch(()=>[]))).filter(o=>!o.pet_id);if(d=w,w.length===0){x.innerHTML=`
          <div class="col-span-full p-12 text-center bg-white rounded-2xl border" style="border-color:#F0F0F0; color:#9CA3AF">
            <i class="fas fa-calendar-xmark text-3xl mb-2" style="color:#8B5CF6"></i>
            <p class="text-sm font-semibold">No hay citas de belleza/estética para esta fecha.</p>
            <p class="text-xs mt-1">Haz clic en "Agendar Cita" para programar una sesión estética.</p>
          </div>
        `;return}x.innerHTML=w.map(o=>{var F,C,T,H,j,G;const t=(F=o.expand)==null?void 0:F.spa_client_id,i=(o.client_id?e.get(o.client_id):null)||((C=o.expand)==null?void 0:C.client_id)||(t!=null&&t.client_id?e.get(t.client_id):null)||((T=t==null?void 0:t.expand)==null?void 0:T.client_id),v=ae[o.status]||{label:o.status,badge:"badge-gray",color:"#6B7280"},a=(H=o.expand)==null?void 0:H.service_id,E=(j=o.expand)==null?void 0:j.stylist_id,h=(G=o.expand)==null?void 0:G.sales_order_id,L=O(a),P=(i==null?void 0:i.name)||"Cliente",R=(i==null?void 0:i.doc_number)||(i==null?void 0:i.nit)||"—",D=(t==null?void 0:t.medical_conditions)&&t.medical_conditions.trim(),I=(t==null?void 0:t.allergies)&&t.allergies.trim();return`
          <div class="p-4 bg-white rounded-2xl border shadow-sm flex flex-col justify-between" style="border-color:#E5E7EB">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg" style="background:#F5F3FF; color:#6D28D9">
                  <i class="far fa-clock mr-1"></i> ${o.start_time.split(" ")[1]||""} - ${o.end_time.split(" ")[1]||""}
                </span>
                <span class="badge ${v.badge}">${v.label}</span>
              </div>

              <div class="flex items-start gap-3 mb-3">
                <div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style="background:#F3E8FF; color:#7E22CE">
                  <i class="fas fa-user font-bold"></i>
                </div>
                <div>
                  <h4 class="font-extrabold text-sm text-gray-900 flex items-center gap-1.5 cursor-pointer hover:text-purple-600" 
                      onclick="${t!=null&&t.id?`window.viewBeautyClientDetail('${t.id}')`:i!=null&&i.id?`window.createOrOpenSpaClientFromThirdParty('${i.id}')`:""}"
                      title="Ver o crear expediente estético">
                    ${window.esc(P)}
                  </h4>
                  <p class="text-[11px] text-gray-500">
                    CC/NIT: <strong>${window.esc(R)}</strong> ${t!=null&&t.skin_type?`— Piel: <strong class="text-purple-700">${t.skin_type}</strong>`:""}
                  </p>
                </div>
              </div>

              ${D||I?`
                <div class="mb-3 p-2.5 rounded-lg text-xs space-y-1" style="background:#FAF5FF; border: 1px solid #E9D5FF">
                  ${D?`<div class="text-purple-900 font-semibold"><i class="fas fa-notes-medical mr-1 text-purple-600"></i> Médicos: ${window.esc(t.medical_conditions)}</div>`:""}
                  ${I?`<div class="text-red-800 font-semibold"><i class="fas fa-circle-exclamation mr-1 text-red-600"></i> Alergias: ${window.esc(t.allergies)}</div>`:""}
                </div>
              `:""}

              <div class="space-y-1.5 text-xs text-gray-600 border-t pt-2.5 mb-3" style="border-color:#F3F4F6">
                <div class="flex justify-between"><span class="text-gray-400">Tratamiento:</span><span class="font-bold text-gray-800">${window.esc((a==null?void 0:a.name)||"—")}</span></div>
                <div class="flex justify-between"><span class="text-gray-400">Especialista:</span><span class="font-semibold">${window.esc((E==null?void 0:E.name)||"—")}</span></div>
                <div class="flex justify-between"><span class="text-gray-400">Valor Estimado:</span><span class="font-bold text-purple-700">${window.fmt(L)}</span></div>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2 border-t pt-3" style="border-color:#F3F4F6">
              ${o.status==="pending"?`
                <button class="btn btn-primary btn-sm flex-1 text-xs" style="background:#8B5CF6; border-color:#8B5CF6" onclick="window.updateBeautyApptStatus('${o.id}', 'in_progress')">
                  <i class="fas fa-play mr-1"></i> Iniciar
                </button>
              `:""}
              ${o.status==="in_progress"?`
                <button class="btn btn-success btn-sm flex-1 text-xs" style="background:#059669; border-color:#059669" onclick="window.updateBeautyApptStatus('${o.id}', 'completed')">
                  <i class="fas fa-check mr-1"></i> Finalizar
                </button>
              `:""}
              ${(o.status==="in_progress"||o.status==="completed")&&(h==null?void 0:h.status)==="pending"?`
                <button class="btn btn-sm text-xs font-bold" style="background:#059669; color:#fff; border:none" onclick="window.payBeautyApptInPos('${o.id}')" title="Cobrar cita inmediatamente en Punto de Venta POS">
                  <i class="fas fa-cash-register mr-1"></i> Cobrar en POS
                </button>
              `:""}
              <button class="btn btn-outline btn-sm" onclick="window.editBeautyApptRecord('${o.id}')" title="Editar cita">
                <i class="fas fa-pen"></i>
              </button>
              ${t!=null&&t.id?`
                <button class="btn btn-outline btn-sm text-purple-700" onclick="window.viewBeautyClientDetail('${t.id}')" title="Ver Expediente Estético">
                  <i class="fas fa-id-card"></i>
                </button>
              `:i!=null&&i.id?`
                <button class="btn btn-outline btn-sm text-purple-700" onclick="window.createOrOpenSpaClientFromThirdParty('${i.id}')" title="Crear Ficha Estética">
                  <i class="fas fa-plus-circle"></i> Ficha
                </button>
              `:""}
              ${(h==null?void 0:h.status)==="pending"?`
                <button class="btn btn-outline btn-sm text-purple-700" onclick="window.location.hash='#pedidos'" title="Ver pedido contable">
                  <i class="fas fa-receipt"></i>
                </button>
              `:""}
              ${o.status!=="cancelled"?`
                <button class="btn btn-outline btn-sm text-red-600" onclick="window.updateBeautyApptStatus('${o.id}', 'cancelled')" title="Cancelar cita y anular orden de venta">
                  <i class="fas fa-xmark"></i>
                </button>
              `:""}
            </div>
          </div>
        `}).join("")}catch(c){x.innerHTML=`<div class="col-span-full py-10 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>Error: ${window.esc(c.message)}</div>`}};u.addEventListener("change",y),g.addEventListener("change",y),m.addEventListener("click",()=>re(null,y)),l.addEventListener("click",()=>{if(d.length===0){window.showToast("No hay citas para exportar en la fecha seleccionada.","warning");return}const r=d.map(b=>{var _,w,o,t,i,v,a;const c=e.get(b.client_id)||((_=b.expand)==null?void 0:_.client_id);return{"Fecha/Hora":b.start_time,Cliente:(c==null?void 0:c.name)||"",Documento:(c==null?void 0:c.doc_number)||(c==null?void 0:c.nit)||"",Tratamiento:((o=(w=b.expand)==null?void 0:w.service_id)==null?void 0:o.name)||"",Especialista:((i=(t=b.expand)==null?void 0:t.stylist_id)==null?void 0:i.name)||"",Estado:((v=ae[b.status])==null?void 0:v.label)||b.status,Valor:O((a=b.expand)==null?void 0:a.service_id)}});window.exportExcel(r,`Agenda_Estetica_${u.value}`)}),y()}async function se(s){s.innerHTML=`
    <div class="p-4 rounded-xl bg-white border mb-6 flex flex-wrap items-center justify-between gap-4" style="border-color:#E5E7EB">
      <div class="relative flex-1 max-w-md">
        <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
        <input id="beauty-clients-q" class="form-input pl-9 text-sm" placeholder="Buscar expediente por nombre o documento...">
      </div>
      <button id="btn-new-beauty-client-tab" class="btn btn-primary btn-sm" style="background:#8B5CF6; border-color:#8B5CF6">
        <i class="fas fa-plus mr-1"></i> Nueva Ficha Estética
      </button>
    </div>

    <div id="beauty-clients-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div class="col-span-full py-10 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando expedientes estéticos...</div>
    </div>
  `;const p=document.getElementById("beauty-clients-q"),n=document.getElementById("beauty-clients-grid"),e=document.getElementById("btn-new-beauty-client-tab"),u=async()=>{n.innerHTML='<div class="col-span-full py-10 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando expedientes...</div>';const g=p.value.toLowerCase().trim();try{const m=(await window.pb.listAll("spa_clients",{sort:"-id",expand:"client_id"}).catch(()=>window.pb.listAll("spa_clients").catch(()=>[]))).filter(l=>{var r;const d=(r=l.expand)==null?void 0:r.client_id;return`${(d==null?void 0:d.name)||""} ${(d==null?void 0:d.doc_number)||""} ${(d==null?void 0:d.nit)||""} ${l.skin_type||""}`.toLowerCase().includes(g)});if(m.length===0){n.innerHTML=`
          <div class="col-span-full p-12 text-center bg-white rounded-2xl border" style="border-color:#F0F0F0; color:#9CA3AF">
            <i class="fas fa-id-card text-3xl mb-2" style="color:#8B5CF6"></i>
            <p class="text-sm font-semibold">No se encontraron expedientes estéticos.</p>
            <p class="text-xs mt-1">Haz clic en <strong>"Nueva Ficha Estética"</strong> para crear la primera.</p>
          </div>
        `;return}n.innerHTML=m.map(l=>{var y;const d=(y=l.expand)==null?void 0:y.client_id;return`
          <div class="p-4 bg-white rounded-2xl border shadow-sm flex flex-col justify-between" style="border-color:#E5E7EB">
            <div>
              <div class="flex items-center gap-3 mb-3">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style="background:#F3E8FF; color:#7E22CE">
                  <i class="fas fa-user"></i>
                </div>
                <div>
                  <h4 class="font-extrabold text-sm text-gray-900">${window.esc((d==null?void 0:d.name)||"Cliente")}</h4>
                  <span class="text-xs text-purple-700 font-bold">Doc: ${window.esc((d==null?void 0:d.doc_number)||(d==null?void 0:d.nit)||"—")}</span>
                </div>
              </div>

              <div class="space-y-1 text-xs text-gray-600 border-t pt-2 mb-3" style="border-color:#F3F4F6">
                <div><span class="text-gray-400">Tipo de Piel:</span> <strong class="text-purple-800">${l.skin_type||"—"}</strong></div>
                <div><span class="text-gray-400">Edad:</span> <strong class="text-gray-700">${xe(l.birthdate)}</strong></div>
                <div><span class="text-gray-400">Teléfono:</span> ${window.esc((d==null?void 0:d.phone)||"—")}</div>
              </div>
            </div>

            <div class="flex items-center gap-2 border-t pt-3" style="border-color:#F3F4F6">
              <button class="btn btn-outline btn-sm flex-1 justify-center" onclick="window.viewBeautyClientDetail('${l.id}')">
                <i class="fas fa-eye"></i> Expediente
              </button>
              <button class="btn btn-outline btn-sm" onclick="window.editBeautyClientRecord('${l.id}')">
                <i class="fas fa-pen"></i>
              </button>
            </div>
          </div>
        `}).join("")}catch(x){n.innerHTML=`<div class="col-span-full py-10 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>Error: ${window.esc(x.message)}</div>`}};p.addEventListener("input",()=>{const g=window.__beautySearchTimer;g&&clearTimeout(g),window.__beautySearchTimer=setTimeout(u,200)}),e.addEventListener("click",()=>ne(null,u)),u()}window.viewBeautyClientDetail=async function(s){var p;try{const n=await window.pb.get("spa_clients",s,{expand:"client_id"}).catch(()=>window.pb.get("spa_clients",s)),e=(p=n.expand)==null?void 0:p.client_id,u=n.client_id||(e==null?void 0:e.id);let g=[];try{g=(await window.pb.listAll("appointments",{sort:"-start_time",expand:"stylist_id,service_id,sales_order_id"}).catch(()=>window.pb.listAll("appointments").catch(()=>[]))).filter(r=>r.client_id===u||r.spa_client_id===s)}catch{g=[]}const x=n.medical_conditions&&n.medical_conditions.trim(),m=n.allergies&&n.allergies.trim(),l=`
      <div class="space-y-6 text-sm" style="color:#374151">
        <div class="flex items-start gap-4 p-4 rounded-xl border" style="background:#FAF5FF; border-color:#E9D5FF">
          <div class="w-16 h-16 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style="background:#F3E8FF; color:#7E22CE">
            <i class="fas fa-id-card"></i>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 flex-1">
            <div class="col-span-full"><span class="text-[10px] uppercase font-bold text-purple-500">Paciente / Cliente</span><h3 class="text-lg font-extrabold text-purple-900">${window.esc((e==null?void 0:e.name)||"Cliente")}</h3></div>
            <div><span class="text-[10px] uppercase font-bold text-gray-400">Documento / Tipo Piel</span><p class="font-semibold">${(e==null?void 0:e.doc_number)||(e==null?void 0:e.nit)||"—"} (Piel: <span class="text-purple-700 font-bold">${n.skin_type||"Normal"}</span>)</p></div>
            <div><span class="text-[10px] uppercase font-bold text-gray-400">Nacimiento / Edad</span><p class="font-semibold">${n.birthdate||"—"} (${xe(n.birthdate)})</p></div>
            <div class="col-span-full border-t pt-2 mt-1" style="border-color:#E9D5FF"><span class="text-[10px] uppercase font-bold text-gray-400 block">Contacto</span><span class="font-semibold text-gray-800">Teléfono: ${(e==null?void 0:e.phone)||"—"} | Email: ${(e==null?void 0:e.email)||"—"}</span></div>
          </div>
        </div>

        ${x||m?`
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${x?`
              <div class="p-3.5 rounded-xl text-purple-900 border flex items-start gap-2.5" style="background:#FAF5FF; border-color:#E9D5FF">
                <i class="fas fa-notes-medical text-purple-600 mt-0.5 text-base"></i>
                <div>
                  <span class="text-[10px] font-extrabold uppercase tracking-wide block text-purple-800">Condiciones Médicas</span>
                  <p class="font-bold text-xs mt-0.5">${window.esc(n.medical_conditions)}</p>
                </div>
              </div>
            `:""}
            ${m?`
              <div class="p-3.5 rounded-xl text-red-900 border flex items-start gap-2.5" style="background:#FEF2F2; border-color:#FCA5A5">
                <i class="fas fa-circle-exclamation text-red-500 mt-0.5 text-base"></i>
                <div>
                  <span class="text-[10px] font-extrabold uppercase tracking-wide block text-red-800">Alergias Cosméticas</span>
                  <p class="font-bold text-xs mt-0.5">${window.esc(n.allergies)}</p>
                </div>
              </div>
            `:""}
          </div>
        `:""}

        <!-- Historial de Tratamientos -->
        <div>
          <h4 class="font-bold text-sm text-gray-800 mb-3"><i class="fas fa-sparkles mr-1.5 text-purple-500"></i> Historial de Tratamientos Estéticos</h4>
          <div class="border rounded-xl overflow-hidden" style="border-color:#E5E7EB">
            <table class="data-table w-full">
              <thead>
                <tr style="background:#F9FAFB">
                  <th>Fecha</th>
                  <th>Tratamiento</th>
                  <th>Especialista</th>
                  <th>Notas</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                ${g.length?g.map(y=>{var _,w;const r=ae[y.status]||{label:y.status,badge:"badge-gray"},b=(_=y.expand)==null?void 0:_.stylist_id,c=(w=y.expand)==null?void 0:w.service_id;return`
                    <tr>
                      <td class="font-semibold text-xs whitespace-nowrap">${window.esc(y.start_time.split(" ")[0]||y.start_time)}</td>
                      <td class="font-bold text-purple-900">${window.esc((c==null?void 0:c.name)||"—")}</td>
                      <td class="text-xs">${window.esc((b==null?void 0:b.name)||"—")}</td>
                      <td class="text-xs text-gray-500 italic">"${window.esc(y.notes||"—")}"</td>
                      <td><span class="badge ${r.badge}">${r.label}</span></td>
                    </tr>
                  `}).join(""):'<tr><td colspan="5" class="text-center py-8 text-gray-400 italic">No registra sesiones anteriores.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;window.openModal(`Expediente Estético: ${(e==null?void 0:e.name)||""}`,l,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0)}catch(n){window.showToast("Error cargando expediente: "+n.message,"error")}};async function ne(s=null,p=null,n=null){var r,b;let e=null;const u=await window.pb.listAll("third_parties",{filter:"active=true",sort:"name"}).catch(()=>[]);s&&(e=await window.pb.get("spa_clients",s,{expand:"client_id"}).catch(()=>null));const g=`
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <!-- Cliente Tercero -->
        <div class="form-group relative md:col-span-2">
          <div class="flex items-center justify-between mb-1">
            <label class="form-label font-bold mb-0">Cliente / Paciente <span style="color:#EF4444">*</span></label>
            <button type="button" id="btn-quick-client-in-f" class="text-xs text-purple-600 font-bold hover:underline bg-transparent border-none cursor-pointer flex items-center gap-1">
              <i class="fas fa-plus-circle"></i> Nuevo Cliente
            </button>
          </div>
          <input id="beautyf-client-search" class="form-input" autocomplete="off" placeholder="Buscar por cédula o nombre...">
          <input id="beautyf-client-id" type="hidden" value="${(e==null?void 0:e.client_id)||n||""}">
          <div id="beautyf-client-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:40"></div>
        </div>

        <!-- Tipo de Piel -->
        <div class="form-group">
          <label class="form-label font-bold">Tipo de Piel</label>
          <select id="beautyf-skin-type" class="form-input">
            <option value="NORMAL" ${(e==null?void 0:e.skin_type)==="NORMAL"?"selected":""}>Normal</option>
            <option value="MIXTA" ${(e==null?void 0:e.skin_type)==="MIXTA"?"selected":""}>Mixta</option>
            <option value="GRASA" ${(e==null?void 0:e.skin_type)==="GRASA"?"selected":""}>Grasa</option>
            <option value="SECA" ${(e==null?void 0:e.skin_type)==="SECA"?"selected":""}>Seca</option>
            <option value="SENSIBLE" ${(e==null?void 0:e.skin_type)==="SENSIBLE"?"selected":""}>Sensible</option>
          </select>
        </div>

        <!-- Fecha Nacimiento -->
        <div class="form-group">
          <label class="form-label font-bold">Fecha de Nacimiento</label>
          <input id="beautyf-birth" type="date" class="form-input" value="${(e==null?void 0:e.birthdate)||""}">
        </div>

        <!-- Condición Médica / Contraindicaciones -->
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold text-purple-800"><i class="fas fa-notes-medical"></i> Condiciones Médicas / Contraindicaciones</label>
          <input id="beautyf-medical" class="form-input" placeholder="Ej: Embarazo, marcapasos, hipertensión, peeling reciente, botox" value="${window.esc((e==null?void 0:e.medical_conditions)||"")}">
        </div>

        <!-- Alergias Cosméticas -->
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold text-red-800"><i class="fas fa-circle-exclamation"></i> Alergias Cosméticas / Sensibilidades</label>
          <input id="beautyf-allergies" class="form-input" placeholder="Ej: Alergia a retinol, ácido salicílico, fragancias sintéticas" value="${window.esc((e==null?void 0:e.allergies)||"")}">
        </div>

        <!-- Observaciones / Preferencias -->
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Preferencias / Historial de Tratamientos</label>
          <input id="beautyf-notes" class="form-input" placeholder="Ej: Prefiere masajes de presión media, fragancias lavanda" value="${window.esc((e==null?void 0:e.treatment_notes)||"")}">
        </div>

      </div>
    </div>
  `;window.openModal(s?"Editar Ficha Estética":"Registrar Ficha Estética",g,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-beauty-client" style="background:#8B5CF6; border-color:#8B5CF6"><i class="fas fa-floppy-disk"></i> Guardar Expediente</button>
  `,!1);const m=document.getElementById("beautyf-client-search"),l=document.getElementById("beautyf-client-id"),d=document.getElementById("beautyf-client-results"),y=(e==null?void 0:e.client_id)||n;if(y){const c=u.find(_=>_.id===y);c&&(m.value=`${c.doc_number||c.nit||""} - ${c.name}`)}(r=document.getElementById("btn-quick-client-in-f"))==null||r.addEventListener("click",()=>{we(c=>{u.unshift(c),l.value=c.id,m.value=`${c.doc_number||c.nit||""} - ${c.name}`})}),oe({searchInput:m,hiddenInput:l,resultsContainer:d,getItems:c=>(c?u.filter(w=>`${w.name} ${w.doc_number||""} ${w.nit||""}`.toLowerCase().includes(c)).slice(0,30):u.slice(0,30)).map(w=>({id:w.id,title:w.name,subtitle:`Doc: ${w.doc_number||w.nit||"—"}`}))}),(b=document.getElementById("btn-save-beauty-client"))==null||b.addEventListener("click",async()=>{try{const c=l.value,_=document.getElementById("beautyf-skin-type").value,w=document.getElementById("beautyf-birth").value,o=document.getElementById("beautyf-medical").value.trim(),t=document.getElementById("beautyf-allergies").value.trim(),i=document.getElementById("beautyf-notes").value.trim();if(!c)throw new Error("Debes seleccionar un cliente registrado.");const v={client_id:c,skin_type:_,birthdate:w,medical_conditions:o,allergies:t,treatment_notes:i};s?(await window.pb.update("spa_clients",s,v),window.showToast("Ficha estética actualizada con éxito.","success")):(await window.pb.create("spa_clients",v),window.showToast("Ficha estética registrada con éxito.","success")),window.closeModal(),p&&p()}catch(c){window.showToast(c.message,"error")}})}window.editBeautyClientRecord=function(s){ne(s,()=>{const p=document.getElementById("beauty-sec-clients");p&&!p.classList.contains("hidden")&&se(p)})};async function re(s=null,p=null){var F,C,T,H,j,G,X,K,W,z;const[n,e,u,g,x]=await Promise.all([window.pb.listAll("spa_clients",{sort:"-id",expand:"client_id"}).catch(()=>[]),window.pb.listAll("third_parties",{filter:"active=true",sort:"name"}),window.pb.listAll("products",{filter:'active=true && type="SERVICIO"',sort:"name"}),window.pb.listAll("third_parties",{filter:le("ESTILISTA"),sort:"name"}),window.API.getWarehouses(!0)]);if(u.length===0){window.showToast('Crea primero productos de tipo "SERVICIO" en Productos.',"warning");return}const m=((F=x[0])==null?void 0:F.id)||"";let l=null,d=60;if(s&&(l=await window.pb.get("appointments",s,{expand:"client_id,spa_client_id,service_id"}).catch(()=>window.pb.get("appointments",s).catch(()=>null)),l!=null&&l.start_time&&(l!=null&&l.end_time))){const f=new Date(l.start_time.replace(" ","T")),$=new Date(l.end_time.replace(" ","T"));d=Math.round(($.getTime()-f.getTime())/6e4)}let y="",r="";if(l){const f=((C=l.expand)==null?void 0:C.spa_client_id)||n.find(S=>S.id===l.spa_client_id),$=l.client_id||(f==null?void 0:f.client_id)||(typeof(f==null?void 0:f.client_id)=="string"?f.client_id:(T=f==null?void 0:f.client_id)==null?void 0:T.id),k=e.find(S=>S.id===$)||((H=l.expand)==null?void 0:H.client_id)||((j=f==null?void 0:f.expand)==null?void 0:j.client_id);y=k?k.id:$||"",r=k?`${k.name} (${k.doc_number||k.nit||"CC/NIT"})`:""}const b=l?l.service_id:"",c=l?`${(X=(G=l.expand)==null?void 0:G.service_id)==null?void 0:X.name} — ${window.fmt(O((K=l.expand)==null?void 0:K.service_id))}`:"",_=l?l.start_time.replace(" ","T"):`${window.todayStr()}T09:00`,w=l&&l.notes||"",o=`
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <!-- Autocomplete Cliente Persona -->
        <div class="form-group relative">
          <div class="flex items-center justify-between mb-1">
            <label class="form-label font-bold mb-0">Cliente / Paciente <span style="color:#EF4444">*</span></label>
            <button type="button" id="btn-quick-client-in-appt" class="text-xs text-purple-600 font-bold hover:underline bg-transparent border-none cursor-pointer flex items-center gap-1">
              <i class="fas fa-plus-circle"></i> Nuevo Cliente
            </button>
          </div>
          <input id="apptf-subj-search" class="form-input" autocomplete="off" placeholder="Escribe para buscar cliente..." value="${window.esc(r)}">
          <input id="apptf-subj-id" type="hidden" value="${y}">
          <div id="apptf-subj-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:40"></div>
        </div>

        <!-- Servicio / Tratamiento -->
        <div class="form-group relative">
          <label class="form-label font-bold">Tratamiento / Servicio Estético <span style="color:#EF4444">*</span></label>
          <input id="apptf-service-search" class="form-input" autocomplete="off" placeholder="Escribe para buscar tratamiento..." value="${window.esc(c)}">
          <input id="apptf-service" type="hidden" value="${b}">
          <div id="apptf-service-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:40"></div>
        </div>

        <!-- Cosmetóloga / Especialista -->
        <div class="form-group">
          <label class="form-label font-bold">Cosmetóloga / Especialista <span style="color:#EF4444">*</span></label>
          <select id="apptf-stylist" class="form-input">
            <option value="">— Seleccionar Especialista —</option>
            ${g.map(f=>`<option value="${f.id}" ${(l==null?void 0:l.stylist_id)===f.id?"selected":""}>${window.esc(f.name)}</option>`).join("")}
          </select>
        </div>

        <input type="hidden" id="apptf-wh" value="${m}">

        <!-- Horarios -->
        <div class="form-group">
          <label class="form-label font-bold">Fecha y Hora de Cita <span style="color:#EF4444">*</span></label>
          <input id="apptf-start" type="datetime-local" class="form-input" value="${_}">
        </div>

        <!-- Duración Estimada -->
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Duración Estimada</label>
          <div class="flex flex-wrap gap-2 items-center" id="apptf-duration-container">
            <button type="button" class="btn ${d===30?"btn-primary active":"btn-outline"} btn-sm duration-btn" data-mins="30">30 min</button>
            <button type="button" class="btn ${d===60?"btn-primary active":"btn-outline"} btn-sm duration-btn" data-mins="60">1 hora</button>
            <button type="button" class="btn ${d===90?"btn-primary active":"btn-outline"} btn-sm duration-btn" data-mins="90">1.5 horas</button>
            <button type="button" class="btn ${d===120?"btn-primary active":"btn-outline"} btn-sm duration-btn" data-mins="120">2 horas</button>
            <div class="flex items-center gap-1.5 ml-auto">
              <input id="apptf-duration-custom" type="number" class="form-input text-xs py-1 px-2 text-center" style="max-width:75px;height:32px" placeholder="Minutos" value="${[30,60,90,120].includes(d)?"":d}">
              <span class="text-xs text-gray-500 font-semibold">min</span>
            </div>
          </div>
          <input id="apptf-duration" type="hidden" value="${d}">
        </div>

        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Notas / Indicaciones adicionales</label>
          <input id="apptf-notes" class="form-input" placeholder="Ej: Piel sensible, preferencia suero ácido hialurónico" value="${window.esc(w)}">
        </div>

      </div>
    </div>
  `,i=`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-appt" style="background:#8B5CF6; border-color:#8B5CF6"><i class="fas fa-calendar-check"></i> ${s?"Guardar Cambios":"Agendar y Generar Pedido"}</button>
  `;window.openModal(s?"Modificar Cita Estética":"Agendar Cita Estética",o,i,!1);const v=document.getElementById("apptf-subj-search"),a=document.getElementById("apptf-subj-id"),E=document.getElementById("apptf-subj-results");(W=document.getElementById("btn-quick-client-in-appt"))==null||W.addEventListener("click",()=>{we(f=>{e.unshift(f),a.value=f.id,v.value=`${f.name} (${f.doc_number||f.nit||"CC/NIT"})`})}),oe({searchInput:v,hiddenInput:a,resultsContainer:E,getItems:f=>(f?e.filter(k=>`${k.name} ${k.doc_number||""} ${k.nit||""}`.toLowerCase().includes(f)).slice(0,30):e.slice(0,30)).map(k=>{const S=n.find(M=>{var J,Z,ee;return M.client_id===k.id||((J=M.client_id)==null?void 0:J.id)===k.id||((ee=(Z=M.expand)==null?void 0:Z.client_id)==null?void 0:ee.id)===k.id});return{id:k.id,title:k.name,subtitle:`Doc: ${k.doc_number||k.nit||"—"}${S!=null&&S.skin_type?` — Piel: ${S.skin_type}`:""}`,badge:(S==null?void 0:S.skin_type)||""}})});const h=document.getElementById("apptf-service-search"),L=document.getElementById("apptf-service"),P=document.getElementById("apptf-service-results");oe({searchInput:h,hiddenInput:L,resultsContainer:P,getItems:f=>(f?u.filter(k=>`${k.name} ${k.code||""}`.toLowerCase().includes(f)).slice(0,30):u.slice(0,30)).map(k=>({id:k.id,title:k.name,subtitle:`Precio: ${window.fmt(O(k))}`,badge:window.fmt(O(k))}))});const R=document.getElementById("apptf-duration"),D=document.querySelectorAll(".duration-btn"),I=document.getElementById("apptf-duration-custom");D.forEach(f=>{f.addEventListener("click",()=>{D.forEach($=>{$.classList.remove("btn-primary","active"),$.classList.add("btn-outline")}),f.classList.remove("btn-outline"),f.classList.add("btn-primary","active"),R.value=f.dataset.mins,I.value=""})}),I.addEventListener("input",()=>{D.forEach(f=>{f.classList.remove("btn-primary","active"),f.classList.add("btn-outline")}),R.value=I.value||"0"}),(z=document.getElementById("btn-save-appt"))==null||z.addEventListener("click",async()=>{const f=document.getElementById("btn-save-appt");f&&(f.disabled=!0,f.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...');try{const $=a.value,k=L.value,S=document.getElementById("apptf-stylist").value,M=document.getElementById("apptf-start").value,J=parseInt(R.value||"60"),Z=document.getElementById("apptf-notes").value.trim(),ee=document.getElementById("apptf-wh").value||null;if(!$)throw new Error("Debes seleccionar un cliente.");if(!k)throw new Error("Debes seleccionar el servicio estético.");if(!S)throw new Error("Debes seleccionar una Cosmetóloga/Especialista.");if(!M)throw new Error("La fecha y hora de inicio son obligatorias.");if(J<=0)throw new Error("La duración debe ser mayor a 0 minutos.");const ie=new Date(M),ce=new Date(ie.getTime()+J*60*1e3),de=B=>{const A=N=>String(N).padStart(2,"0");return`${B.getFullYear()}-${A(B.getMonth()+1)}-${A(B.getDate())} ${A(B.getHours())}:${A(B.getMinutes())}`},Ee=de(ie),_e=de(ce),pe=M.split("T")[0],ke=`stylist_id = "${S}" && start_time >= "${pe} 00:00" && start_time <= "${pe} 23:59" && status != "cancelled"`;if((await window.pb.listAll("appointments",{filter:ke}).catch(()=>[])).some(B=>{if(s&&B.id===s)return!1;const A=new Date(B.start_time.replace(" ","T")),N=new Date(B.end_time.replace(" ","T"));return ie<N&&A<ce}))throw new Error("La Cosmetóloga/Especialista seleccionada ya tiene otra cita programada en ese rango horario.");const V=e.find(B=>B.id===$),ue=n.find(B=>{var A,N,ve;return B.client_id===$||((A=B.client_id)==null?void 0:A.id)===$||((ve=(N=B.expand)==null?void 0:N.client_id)==null?void 0:ve.id)===$}),q=u.find(B=>B.id===k),te=(q==null?void 0:q.base_price)||0,be=(q==null?void 0:q.iva_rate)??19,me=te*(be/100),$e=te+me,fe={customer_id:$,warehouse_id:ee,seller_id:S,date:M.split("T")[0],due_date:M.split("T")[0],notes:`Spa Belleza: Tratamiento ${(q==null?void 0:q.name)||""} para ${(V==null?void 0:V.name)||""}`},ge=[{product_id:k,description:`Servicio Spa Belleza: ${(q==null?void 0:q.name)||""} (${(V==null?void 0:V.name)||""})`,qty:1,unit_price:te,iva_rate:be,iva_amount:me,subtotal:te,total:$e}],Y={client_id:$,stylist_id:S,start_time:Ee,end_time:_e,service_id:k,notes:Z};if(ue&&(Y.spa_client_id=ue.id),s){const A=(await window.pb.get("appointments",s)).sales_order_id;if(A){const N=await window.pb.get("sales_orders",A).catch(()=>null);N&&N.status==="pending"&&await window.API.updateSalesOrder(A,fe,ge)}await window.pb.update("appointments",s,Y),window.showToast("Cita estética modificada con éxito.","success")}else{const B=await window.API.createSalesOrder(fe,ge);Y.sales_order_id=B.id,Y.status="pending",await window.pb.create("appointments",Y),window.showToast("Cita estética agendada y pedido generado.","success")}window.closeModal(),p&&p()}catch($){window.showToast($.message||"No se pudo guardar la cita.","error")}finally{f&&(f.disabled=!1,f.innerHTML=s?'<i class="fas fa-floppy-disk"></i> Guardar Cambios':'<i class="fas fa-calendar-check"></i> Agendar y Generar Pedido')}})}window.editBeautyApptRecord=function(s){re(s,()=>{const p=document.getElementById("beauty-sec-agenda");p&&!p.classList.contains("hidden")&&U(p)})};window.payBeautyApptInPos=async function(s){try{const p=await window.pb.get("appointments",s,{expand:"sales_order_id"}).catch(()=>null);if(!p)throw new Error("Cita no encontrada.");const n=p.sales_order_id;if(!n){window.showToast("Esta cita no tiene un pedido de venta contable asociado.","warning");return}window.showToast("Cargando pedido en Terminal POS...","info"),typeof window.navigate=="function"?window.navigate("pos"):window.location.hash="#pos",setTimeout(()=>{typeof window.posApplyOrderToCart=="function"?window.posApplyOrderToCart(n):window.showToast("Abre el menú de pedidos en POS para cargar la orden.","info")},320)}catch(p){window.showToast("Error cargando al POS: "+(p.message||p),"error")}};window.createOrOpenSpaClientFromThirdParty=async function(s){try{const p=await window.pb.listAll("spa_clients",{filter:`client_id = "${s}"`}).catch(()=>[]);p.length>0?window.viewBeautyClientDetail(p[0].id):ne(null,()=>{const n=document.getElementById("beauty-sec-clients");n&&!n.classList.contains("hidden")&&se(n);const e=document.getElementById("beauty-sec-agenda");e&&!e.classList.contains("hidden")&&U(e)},s)}catch(p){window.showToast("Error accediendo al expediente: "+p.message,"error")}};window.updateBeautyApptStatus=async function(s,p){var n;try{const e=await window.pb.get("appointments",s).catch(()=>null);if(await window.pb.update("appointments",s,{status:p}),p==="cancelled"&&(e!=null&&e.sales_order_id))try{const g=await window.pb.get("sales_orders",e.sales_order_id).catch(()=>null);g&&g.status==="pending"&&(await window.pb.update("sales_orders",e.sales_order_id,{status:"cancelled"}),window.showToast("Pedido de venta asociado marcado como cancelado.","info"))}catch{}window.showToast(`Estado de cita actualizado a: ${((n=ae[p])==null?void 0:n.label)||p}`,"success");const u=document.getElementById("beauty-sec-agenda");u&&!u.classList.contains("hidden")&&U(u)}catch(e){window.showToast("No se pudo cambiar el estado: "+e.message,"error")}};async function Ce(s){s.innerHTML=`
    <div class="p-4 rounded-xl bg-white border mb-6 flex flex-wrap items-center justify-between gap-4" style="border-color:#E5E7EB">
      <div class="flex flex-wrap items-center gap-3">
        <div>
          <label class="text-xs font-bold text-gray-500 block mb-1">Fecha Inicial</label>
          <input id="beauty-rep-start" type="date" class="form-input text-sm py-1.5 px-3" value="${window.todayStr()}">
        </div>
        <div>
          <label class="text-xs font-bold text-gray-500 block mb-1">Fecha Final</label>
          <input id="beauty-rep-end" type="date" class="form-input text-sm py-1.5 px-3" value="${window.todayStr()}">
        </div>
        <div class="self-end">
          <button id="btn-filter-beauty-rep" class="btn btn-primary btn-sm" style="background:#8B5CF6; border-color:#8B5CF6">
            <i class="fas fa-filter mr-1"></i> Generar Reporte
          </button>
        </div>
      </div>
    </div>

    <div id="beauty-rep-content" class="space-y-6">
      <div class="py-10 text-center text-gray-400"><i class="fas fa-chart-pie text-2xl mb-2 block"></i>Selecciona un rango de fechas y presiona "Generar Reporte".</div>
    </div>
  `;const p=document.getElementById("beauty-rep-start"),n=document.getElementById("beauty-rep-end"),e=document.getElementById("btn-filter-beauty-rep"),u=document.getElementById("beauty-rep-content"),g=async()=>{u.innerHTML='<div class="py-10 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Procesando datos de estética...</div>';const x=p.value,m=n.value;try{const[l,d]=await Promise.all([window.pb.listAll("third_parties",{filter:le("ESTILISTA"),sort:"name"}),window.pb.listAll("appointments",{filter:`start_time >= "${x} 00:00" && start_time <= "${m} 23:59"`,expand:"client_id,stylist_id,service_id"}).catch(()=>[])]),y=d.filter(b=>!b.pet_id);if(y.length===0){u.innerHTML='<div class="p-8 text-center bg-white rounded-xl border text-gray-500" style="border-color:#E5E7EB">No hay citas de belleza/estética en el rango seleccionado.</div>';return}const r=new Map;l.forEach(b=>{r.set(b.id,{name:b.name,pending:0,in_progress:0,completed:0,cancelled:0,totalRevenue:0})}),y.forEach(b=>{var _;const c=b.stylist_id;if(c&&r.has(c)){const w=r.get(c);w[b.status]=(w[b.status]||0)+1,b.status==="completed"&&(w.totalRevenue+=O((_=b.expand)==null?void 0:_.service_id))}}),u.innerHTML=`
        <div class="bg-white p-5 rounded-2xl border" style="border-color:#E5E7EB">
          <h4 class="font-bold text-base text-gray-800 mb-4 flex items-center gap-2">
            <i class="fas fa-sparkles text-purple-600"></i> Rendimiento por Cosmetóloga / Especialista
          </h4>
          <div class="overflow-x-auto">
            <table class="data-table w-full text-xs">
              <thead>
                <tr style="background:#F9FAFB">
                  <th>Especialista</th>
                  <th class="text-center">Programadas</th>
                  <th class="text-center">En Proceso</th>
                  <th class="text-center">Terminadas</th>
                  <th class="text-center">Canceladas</th>
                  <th class="text-right">Recaudo Estimado</th>
                </tr>
              </thead>
              <tbody>
                ${Array.from(r.values()).map(b=>`
                  <tr>
                    <td class="font-bold text-gray-800">${window.esc(b.name)}</td>
                    <td class="text-center">${b.pending}</td>
                    <td class="text-center">${b.in_progress}</td>
                    <td class="text-center text-green-700 font-bold">${b.completed}</td>
                    <td class="text-center text-red-600">${b.cancelled}</td>
                    <td class="text-right font-extrabold text-purple-700">${window.fmt(b.totalRevenue)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `}catch(l){u.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>Error: ${window.esc(l.message)}</div>`}};e.addEventListener("click",g),g()}async function Ie(s,p){const n=new Set(s.map(t=>t.id));window.openModal("Seleccionar Productos del Inventario",`
    <div class="space-y-4 text-xs" style="color:#374151">
      <div class="p-3.5 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200 text-purple-950 flex items-start gap-3">
        <div class="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center shrink-0 mt-0.5">
          <i class="fas fa-boxes-stacked text-sm"></i>
        </div>
        <div>
          <span class="font-bold text-sm block text-purple-900">Seleccionar del Inventario Existente</span>
          <span class="text-xs text-gray-600">
            No tienes que volver a crear productos. Selecciona los ítems que ya tienes en tu inventario para ofrecerlos en el portal web de citas online.
          </span>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="relative flex-1 min-w-[240px]">
          <i class="fas fa-search absolute left-3 top-2.5 text-gray-400"></i>
          <input id="inv-picker-search" type="text" class="form-input text-xs pl-8 pr-3 py-1.5 w-full" placeholder="Buscar por código, nombre o categoría en inventario...">
        </div>
        <div class="flex items-center gap-1.5 bg-gray-100 p-1 rounded-xl" id="inv-filter-type-group">
          <button type="button" class="inv-type-pill px-2.5 py-1 rounded-lg text-xs font-bold transition bg-white text-purple-700 shadow-sm" data-type="ALL">Todos</button>
          <button type="button" class="inv-type-pill px-2.5 py-1 rounded-lg text-xs font-medium text-gray-600 hover:text-gray-900 transition" data-type="SERVICIO">Servicios</button>
          <button type="button" class="inv-type-pill px-2.5 py-1 rounded-lg text-xs font-medium text-gray-600 hover:text-gray-900 transition" data-type="PRODUCTO">Productos</button>
        </div>
        <div class="text-xs text-purple-800 font-bold px-3 py-1.5 rounded-lg bg-purple-100" id="inv-picker-count">
          0 seleccionados
        </div>
      </div>

      <div class="border rounded-xl max-h-[360px] overflow-y-auto" style="border-color:#E5E7EB">
        <table class="data-table w-full text-xs">
          <thead class="sticky top-0 bg-gray-50 z-10">
            <tr>
              <th class="w-10 text-center">
                <input type="checkbox" id="inv-picker-check-all" class="w-4 h-4 text-purple-600 rounded cursor-pointer" title="Marcar todos los visibles">
              </th>
              <th class="w-24">Código</th>
              <th>Producto / Tratamiento</th>
              <th class="w-24">Tipo</th>
              <th class="w-28 text-right">Precio Base</th>
              <th class="w-28 text-right">Total IVA</th>
            </tr>
          </thead>
          <tbody id="inv-picker-tbody">
            <tr>
              <td colspan="6" class="text-center py-8 text-gray-400">
                <i class="fas fa-spinner fa-spin mr-1"></i> Consultando catálogo de inventario...
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,`
    <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary btn-sm" id="btn-confirm-inv-picker" style="background:#8B5CF6; border-color:#8B5CF6" disabled>
      <i class="fas fa-plus mr-1"></i> Incorporar Seleccionados al Catálogo
    </button>
  `,!0);const g=document.getElementById("inv-picker-tbody"),x=document.getElementById("inv-picker-count"),m=document.getElementById("btn-confirm-inv-picker"),l=document.getElementById("inv-picker-search"),d=document.getElementById("inv-picker-check-all");let y=[];const r=new Map;let b="ALL";const c=()=>{const t=r.size;x&&(x.textContent=`${t} seleccionado${t===1?"":"s"}`),m&&(m.disabled=t===0,m.innerHTML=t>0?`<i class="fas fa-plus mr-1"></i> Incorporar ${t} Seleccionado${t===1?"":"s"} al Catálogo`:'<i class="fas fa-plus mr-1"></i> Incorporar Seleccionados al Catálogo')},_=()=>{const t=l?l.value.trim().toLowerCase():"";return y.filter(i=>{const v=(i.type||"PRODUCTO").toUpperCase();if(b==="SERVICIO"&&v!=="SERVICIO"||b==="PRODUCTO"&&v==="SERVICIO")return!1;if(!t)return!0;const a=(i.name||"").toLowerCase(),E=(i.code||"").toLowerCase(),h=(i.category||"").toLowerCase();return a.includes(t)||E.includes(t)||h.includes(t)})},w=()=>{if(!g)return;const t=_();if(t.length===0){g.innerHTML='<tr><td colspan="6" class="text-center py-6 text-gray-400">No se encontraron productos coincidentes en el inventario.</td></tr>';return}g.innerHTML=t.map(i=>{const v=n.has(i.id),a=r.has(i.id);return`
        <tr class="inv-picker-row ${v?"opacity-60 bg-gray-50":"hover:bg-purple-50/40 cursor-pointer"} ${a?"bg-purple-50/50":""}" data-pid="${i.id}">
          <td class="text-center" onclick="event.stopPropagation()">
            ${v?`
              <span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700" title="Ya está en el catálogo del Spa">
                <i class="fas fa-check"></i> En catálogo
              </span>
            `:`
              <input type="checkbox" class="inv-chk w-4 h-4 text-purple-600 rounded cursor-pointer" data-pid="${i.id}" ${a?"checked":""}>
            `}
          </td>
          <td class="font-mono font-bold text-gray-700">${window.esc(i.code||"—")}</td>
          <td>
            <div class="font-bold text-gray-900">${window.esc(i.name)}</div>
            <div class="text-[10px] text-gray-400">${window.esc(i.category||"General")}</div>
          </td>
          <td>
            <span class="badge text-[10px] ${i.type==="SERVICIO"?"badge-blue":"badge-gray"}">${window.esc(i.type||"PRODUCTO")}</span>
          </td>
          <td class="text-right text-gray-600">${window.fmt(i.base_price)}</td>
          <td class="text-right font-bold text-purple-700">${window.fmt(i.total)}</td>
        </tr>
      `}).join(""),g.querySelectorAll(".inv-chk").forEach(i=>{i.addEventListener("change",v=>{const a=v.target.dataset.pid,E=y.find(h=>h.id===a);v.target.checked?E&&r.set(a,E):r.delete(a),c()})}),g.querySelectorAll(".inv-picker-row").forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.pid;if(!v||n.has(v))return;const a=i.querySelector(".inv-chk");if(a){a.checked=!a.checked;const E=y.find(h=>h.id===v);a.checked?(E&&r.set(v,E),i.classList.add("bg-purple-50/50")):(r.delete(v),i.classList.remove("bg-purple-50/50")),c()}})})};try{let t=[];try{t=await window.pb.send("/api/gravy/spa-beauty/inventory-products",{method:"GET"})}catch{t=(await window.pb.listAll("products",{filter:"active = true",sort:"name"})||[]).map(a=>{const E=a.base_price||0,h=a.iva_rate!==void 0?a.iva_rate:19;return{id:a.id,code:a.code||"",name:a.name||"",description:a.description||"",type:a.type||"PRODUCTO",category:a.categoria||a.category||"General",base_price:E,iva_rate:h,total:Math.round(E*(1+h/100))}})}y=t,w()}catch(t){g&&(g.innerHTML=`<tr><td colspan="6" class="text-center py-6 text-red-500">Error cargando inventario: ${window.esc(t.message||t)}</td></tr>`)}l&&l.addEventListener("input",()=>{w()});const o=document.querySelectorAll(".inv-type-pill");o.forEach(t=>{t.addEventListener("click",()=>{o.forEach(i=>{i.classList.remove("bg-white","text-purple-700","shadow-sm","font-bold"),i.classList.add("text-gray-600","font-medium")}),t.classList.add("bg-white","text-purple-700","shadow-sm","font-bold"),t.classList.remove("text-gray-600","font-medium"),b=t.dataset.type||"ALL",w()})}),d&&d.addEventListener("change",()=>{const t=d.checked;_().forEach(a=>{n.has(a.id)||(t?r.set(a.id,a):r.delete(a.id))}),g.querySelectorAll(".inv-chk").forEach(a=>{a.checked=t;const E=a.closest("tr");E&&E.classList.toggle("bg-purple-50/50",t)}),c()}),m&&m.addEventListener("click",()=>{const t=Array.from(r.values());window.closeModal(),p(t)})}function Be(s){var e;window.openModal("Nuevo Servicio de Estética",`
    <div class="space-y-4 text-xs" style="color:#374151">
      <div class="p-3 bg-purple-50 rounded-xl border border-purple-200 text-purple-900 flex items-start gap-2">
        <i class="fas fa-magic text-purple-600 mt-0.5"></i>
        <div>
          <span class="font-bold">Creación Directa de Servicio Estético:</span>
          Se creará en el catálogo contable de productos como SERVICIO y quedará configurado inmediatamente para reservas online.
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Nombre del Tratamiento / Servicio <span style="color:#EF4444">*</span></label>
          <input id="qsvc-name" class="form-input text-xs" placeholder="Ej: Limpieza Facial Profunda con Hidratación" required>
        </div>

        <div class="form-group">
          <label class="form-label font-bold">Código (Opcional)</label>
          <input id="qsvc-code" class="form-input text-xs" placeholder="Ej: SPA-FACIAL-01 (Dejar vacío para autogenerar)">
        </div>

        <div class="form-group">
          <label class="form-label font-bold">Categoría / Etiqueta Web</label>
          <select id="qsvc-category" class="form-input text-xs">
            <option value="Facial" selected>Facial</option>
            <option value="Corporal">Corporal</option>
            <option value="Masajes">Masajes & Relajación</option>
            <option value="Pestañas & Cejas">Pestañas & Cejas</option>
            <option value="Manicura & Pedicura">Manicura & Pedicura</option>
            <option value="Depilación">Depilación</option>
            <option value="Estética">Estética General</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label font-bold">Precio Base COP ($) <span style="color:#EF4444">*</span></label>
          <input id="qsvc-price" type="number" min="0" step="1000" class="form-input text-xs" placeholder="Ej: 80000" required>
        </div>

        <div class="form-group">
          <label class="form-label font-bold">Tarifa IVA (%)</label>
          <select id="qsvc-iva" class="form-input text-xs">
            <option value="0">0% (Exento / Excluido)</option>
            <option value="5">5%</option>
            <option value="19" selected>19% (Tarifa General)</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label font-bold">Duración Estimada Cita</label>
          <select id="qsvc-duration" class="form-input text-xs">
            <option value="15">15 minutos</option>
            <option value="30">30 minutos</option>
            <option value="45">45 minutos</option>
            <option value="60" selected>60 minutos (1 hora)</option>
            <option value="75">75 minutos</option>
            <option value="90">90 minutos (1.5 horas)</option>
            <option value="120">120 minutos (2 horas)</option>
          </select>
        </div>

        <div class="form-group flex items-center pt-5">
          <label class="flex items-center gap-2 cursor-pointer font-bold select-none text-purple-900">
            <input id="qsvc-publish" type="checkbox" class="w-4 h-4 text-purple-600 rounded" checked>
            <span>Publicar en Portal Online</span>
          </label>
        </div>

        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Descripción Comercial para el Portal</label>
          <textarea id="qsvc-desc" rows="2" class="form-input text-xs" placeholder="Ej: Tratamiento exfoliante para eliminar impurezas, puntos negros y recuperar la luminosidad cutánea."></textarea>
        </div>
      </div>
    </div>
  `,`
    <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary btn-sm" id="btn-save-quick-svc" style="background:#8B5CF6; border-color:#8B5CF6">
      <i class="fas fa-check mr-1"></i> Crear y Guardar Servicio
    </button>
  `,!1),(e=document.getElementById("btn-save-quick-svc"))==null||e.addEventListener("click",async()=>{const u=document.getElementById("btn-save-quick-svc"),g=document.getElementById("qsvc-name").value.trim(),x=document.getElementById("qsvc-code").value.trim(),m=document.getElementById("qsvc-category").value,l=parseFloat(document.getElementById("qsvc-price").value)||0,d=parseFloat(document.getElementById("qsvc-iva").value)||0,y=parseInt(document.getElementById("qsvc-duration").value,10)||60,r=document.getElementById("qsvc-publish").checked,b=document.getElementById("qsvc-desc").value.trim();if(!g){window.showToast("El nombre del servicio es obligatorio.","warning");return}if(l<=0){window.showToast("Por favor ingresa un precio base válido.","warning");return}u&&(u.disabled=!0,u.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...');try{await window.pb.send("/api/gravy/spa-beauty/quick-service",{method:"POST",body:JSON.stringify({name:g,code:x,category:m,base_price:l,iva_rate:d,duration:y,published:r,description:b})}),window.showToast(`Servicio "${g}" creado exitosamente.`,"success"),window.closeModal(),s()}catch(c){window.showToast("Error al crear servicio: "+(c.message||c),"error")}finally{u&&(u.disabled=!1,u.innerHTML='<i class="fas fa-check mr-1"></i> Crear y Guardar Servicio')}})}async function Q(s){var p;s.innerHTML=`
    <div class="py-16 text-center text-gray-500">
      <i class="fas fa-spinner fa-spin text-3xl text-purple-600 mb-3 block"></i>
      <p class="font-medium text-sm">Cargando configuración del portal y catálogo de servicios...</p>
    </div>
  `;try{let n={},e=[];try{const o=await window.pb.send("/api/gravy/spa-beauty/settings",{method:"GET"});n=o.config||{},e=o.all_services||[]}catch{try{const a=await window.pb.listAll("settings",{filter:'key = "spa_beauty_config_v1"'});a&&a.length>0&&a[0].value&&(n=typeof a[0].value=="string"?JSON.parse(a[0].value):a[0].value)}catch{n={}}n||(n={});const t=n.services||{},i=Object.keys(t),v=new Map;if(i.length>0)try{const a=i.map(h=>`id = "${h}"`).join(" || ");(await window.pb.listAll("products",{filter:a})||[]).forEach(h=>{const L=h.base_price||0,P=h.iva_rate!==void 0?h.iva_rate:19;v.set(h.id,{id:h.id,code:h.code||"",name:h.name||"",description:h.description||"",type:h.type||"PRODUCTO",category:h.categoria||h.category||"General",base_price:L,iva_rate:P,total:Math.round(L*(1+P/100))})})}catch{}if(v.size===0)try{(await window.pb.listAll("products",{filter:'active = true && (type = "SERVICIO" || code ~ "SPA")',sort:"name"})||[]).forEach(E=>{const h=E.base_price||0,L=E.iva_rate!==void 0?E.iva_rate:19;v.set(E.id,{id:E.id,code:E.code||"",name:E.name||"",description:E.description||"",type:E.type||"SERVICIO",category:E.categoria||E.category||"General",base_price:h,iva_rate:L,total:Math.round(h*(1+L/100))})})}catch{}e=Array.from(v.values())}const u=n.services||{},g=n.spa_name||"",x=n.whatsapp||"",m=n.welcome_msg||"",l=n.start_hour!==void 0?parseInt(n.start_hour,10):8,d=n.end_hour!==void 0?parseInt(n.end_hour,10):19,y=n.slot_interval!==void 0?parseInt(n.slot_interval,10):60,r=()=>{const o=e.filter(t=>{if(u[t.id])return u[t.id].published===!0;const i=(t.code||"").toUpperCase(),v=(t.category||"").toLowerCase(),a=(t.name||"").toLowerCase();return i.startsWith("SPA")||v.includes("spa")||v.includes("facial")||v.includes("estetica")||a.includes("facial")||a.includes("masaje")}).length;s.innerHTML=`
        <!-- Cabecera Superior con Enlaces de Acción -->
        <div class="p-5 rounded-2xl bg-gradient-to-r from-purple-900 to-indigo-800 text-white shadow-lg mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-purple-200 text-xs font-semibold uppercase tracking-wider mb-1">
              <i class="fas fa-globe"></i> Página Web Pública & Agendamiento Online
            </div>
            <h4 class="text-xl font-black text-white">Configuración del Portal y Catálogo de Servicios</h4>
            <p class="text-xs text-purple-100 mt-1 max-w-xl">
              Selecciona directamente del inventario los productos que deseas ofrecer, configura duraciones, horarios y WhatsApp de atención.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <a href="/citas.html" target="_blank" class="px-4 py-2 rounded-xl bg-white text-purple-900 font-bold text-xs hover:bg-purple-50 transition shadow flex items-center gap-2">
              <i class="fas fa-external-link-alt text-purple-600"></i> Abrir Portal en Vivo
            </a>
            <button id="btn-open-inv-picker" class="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs transition shadow flex items-center gap-2">
              <i class="fas fa-boxes-stacked"></i> Seleccionar del Inventario
            </button>
            <button id="btn-quick-new-svc" class="px-3 py-2 rounded-xl bg-purple-800/60 hover:bg-purple-800 text-purple-200 text-xs transition border border-purple-400/30 flex items-center gap-1.5" title="Crear un servicio nuevo si no existe en inventario">
              <i class="fas fa-plus"></i> Crear Nuevo
            </button>
            <button id="btn-save-beauty-cfg-top" class="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs transition shadow flex items-center gap-2">
              <i class="fas fa-floppy-disk"></i> Guardar Todo
            </button>
          </div>
        </div>

        <!-- Formulario 1: Parámetros Generales de la Página -->
        <div class="bg-white rounded-2xl border p-5 mb-6 shadow-sm" style="border-color:#E5E7EB">
          <h5 class="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
            <i class="fas fa-store text-purple-600"></i> Parámetros de la Página Web y Horarios
          </h5>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label class="font-bold text-gray-700 block mb-1">Nombre Comercial del Spa / Centro Estético</label>
              <input id="cfg-spa-name" class="form-input text-xs w-full" placeholder="Ej: Bella Piel Spa & Belleza" value="${window.esc(g)}">
              <span class="text-[11px] text-gray-400 mt-0.5 block">Se mostrará en el encabezado del portal público.</span>
            </div>

            <div>
              <label class="font-bold text-gray-700 block mb-1">WhatsApp de Confirmaciones (con cód. país)</label>
              <input id="cfg-spa-wa" class="form-input text-xs w-full" placeholder="Ej: 573101234567" value="${window.esc(x)}">
              <span class="text-[11px] text-gray-400 mt-0.5 block">Número donde los clientes recibirán o enviarán su confirmación.</span>
            </div>

            <div>
              <label class="font-bold text-gray-700 block mb-1">Intervalo Base de Turnos</label>
              <select id="cfg-spa-interval" class="form-input text-xs w-full">
                <option value="30" ${y===30?"selected":""}>Cada 30 minutos</option>
                <option value="45" ${y===45?"selected":""}>Cada 45 minutos</option>
                <option value="60" ${y===60?"selected":""}>Cada 60 minutos (Recomendado)</option>
                <option value="90" ${y===90?"selected":""}>Cada 90 minutos</option>
              </select>
              <span class="text-[11px] text-gray-400 mt-0.5 block">Granularidad de los bloques de horario.</span>
            </div>

            <div>
              <label class="font-bold text-gray-700 block mb-1">Hora de Apertura</label>
              <select id="cfg-spa-start" class="form-input text-xs w-full">
                ${[6,7,8,9,10,11,12].map(t=>`<option value="${t}" ${l===t?"selected":""}>${String(t).padStart(2,"0")}:00 ${t<12?"AM":"PM"}</option>`).join("")}
              </select>
            </div>

            <div>
              <label class="font-bold text-gray-700 block mb-1">Hora de Cierre</label>
              <select id="cfg-spa-end" class="form-input text-xs w-full">
                ${[16,17,18,19,20,21,22].map(t=>`<option value="${t}" ${d===t?"selected":""}>${String(t).padStart(2,"0")}:00 PM</option>`).join("")}
              </select>
            </div>

            <div class="md:col-span-3">
              <label class="font-bold text-gray-700 block mb-1">Mensaje de Bienvenida / Eslogan para Clientes</label>
              <input id="cfg-spa-welcome" class="form-input text-xs w-full" placeholder="Ej: Reserva tu sesión de belleza, relajación o cuidado facial en línea de forma fácil y segura." value="${window.esc(m)}">
            </div>
          </div>
        </div>

        <!-- Sección 2: Servicios y Publicación Online -->
        <div class="bg-white rounded-2xl border p-5 shadow-sm" style="border-color:#E5E7EB">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h5 class="text-sm font-bold text-gray-800 flex items-center gap-2">
                <i class="fas fa-list-check text-purple-600"></i> Catálogo de Servicios y Publicación en Línea
              </h5>
              <p class="text-xs text-gray-500 mt-0.5">
                Servicios seleccionados del inventario. Puedes ajustar su visibilidad web, duración por turno y etiqueta pública.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <div class="relative">
                <i class="fas fa-search absolute left-3 top-2.5 text-gray-400 text-xs"></i>
                <input id="beauty-cfg-search" type="text" class="form-input text-xs pl-8 pr-3 py-1.5 w-56" placeholder="Filtrar por código o nombre...">
              </div>
              <button id="btn-add-from-inv-table" class="btn btn-primary btn-sm text-xs" style="background:#8B5CF6; border-color:#8B5CF6">
                <i class="fas fa-boxes-stacked mr-1"></i> + Seleccionar del Inventario
              </button>
              <button id="btn-toggle-all-svc" class="btn btn-outline btn-sm text-xs">
                <i class="fas fa-check-double mr-1"></i> Marcar Todos
              </button>
              <span class="text-xs font-bold px-3 py-1.5 rounded-lg bg-purple-100 text-purple-800" id="badge-svc-count">
                ${o} de ${e.length} publicados
              </span>
            </div>
          </div>

          <div class="overflow-x-auto border rounded-xl" style="border-color:#E5E7EB">
            <table class="data-table w-full text-xs" id="table-beauty-cfg-services">
              <thead>
                <tr style="background:#F9FAFB">
                  <th class="w-16 text-center">¿Publicar?</th>
                  <th class="w-24">Código</th>
                  <th>Producto / Servicio</th>
                  <th class="w-36">Etiqueta Web</th>
                  <th class="w-36">Duración</th>
                  <th class="w-24 text-right">Precio Base</th>
                  <th class="w-24 text-right">Total IVA</th>
                  <th class="min-w-[180px]">Descripción para el Portal</th>
                  <th class="w-12 text-center">Quitar</th>
                </tr>
              </thead>
              <tbody id="beauty-cfg-services-tbody">
                ${b()}
              </tbody>
            </table>
          </div>

          <!-- Barra Inferior de Guardado -->
          <div class="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t" style="border-color:#E5E7EB">
            <div class="text-xs text-gray-500">
              <i class="fas fa-info-circle text-purple-500 mr-1"></i>
              Los cambios guardados se reflejarán instantáneamente en la página de agendamiento <span class="font-mono text-purple-700">/citas.html</span>.
            </div>
            <button id="btn-save-beauty-cfg-bottom" class="btn btn-primary px-6 py-2.5 font-bold shadow-lg" style="background:#8B5CF6; border-color:#8B5CF6">
              <i class="fas fa-floppy-disk mr-2"></i> Guardar Configuración y Servicios
            </button>
          </div>
        </div>
      `,c()},b=()=>e.length===0?`
          <tr>
            <td colspan="9" class="text-center py-10 text-gray-400">
              <i class="fas fa-boxes-stacked text-3xl text-purple-300 mb-2 block"></i>
              <p class="font-bold text-gray-700 text-sm">No has seleccionado productos del inventario para la página web.</p>
              <p class="text-xs text-gray-400 mt-1">Haz clic en el botón de abajo para elegir los tratamientos o productos existentes de tu inventario.</p>
              <button class="btn btn-primary btn-sm mt-4" id="btn-empty-select-inv" style="background:#8B5CF6; border-color:#8B5CF6">
                <i class="fas fa-boxes-stacked mr-1.5"></i> Seleccionar Productos del Inventario
              </button>
            </td>
          </tr>
        `:e.map(o=>{const t=u[o.id]||{};let i=!1;if(u[o.id])i=t.published===!0;else{const h=(o.code||"").toUpperCase(),L=(o.category||"").toLowerCase(),P=(o.name||"").toLowerCase();i=h.startsWith("SPA")||L.includes("spa")||L.includes("facial")||L.includes("estetica")||P.includes("facial")||P.includes("masaje")}const v=t.badge||o.category||"Estética",a=t.duration||60,E=t.description_override||o.description||"";return`
          <tr class="service-cfg-row ${i?"bg-purple-50/30":""}" data-sid="${o.id}" data-name="${window.esc(o.name.toLowerCase())}" data-code="${window.esc(o.code.toLowerCase())}">
            <td class="text-center">
              <input type="checkbox" class="cfg-svc-pub-chk w-4 h-4 text-purple-600 rounded cursor-pointer" data-sid="${o.id}" ${i?"checked":""}>
            </td>
            <td class="font-mono font-bold text-gray-700">${window.esc(o.code||"—")}</td>
            <td>
              <div class="font-bold text-gray-900">${window.esc(o.name)}</div>
              <div class="flex items-center gap-1.5 mt-0.5">
                <span class="badge text-[10px] ${o.type==="SERVICIO"?"badge-blue":"badge-gray"}">${window.esc(o.type||"PRODUCTO")}</span>
                <span class="text-[10px] text-gray-400">${window.esc(o.category||"General")}</span>
              </div>
            </td>
            <td>
              <input type="text" class="cfg-svc-badge form-input text-xs py-1 px-2 w-full" data-sid="${o.id}" value="${window.esc(v)}" placeholder="Ej: Facial">
            </td>
            <td>
              <select class="cfg-svc-dur form-input text-xs py-1 px-2 w-full" data-sid="${o.id}">
                <option value="15" ${a===15?"selected":""}>15 min</option>
                <option value="30" ${a===30?"selected":""}>30 min</option>
                <option value="45" ${a===45?"selected":""}>45 min</option>
                <option value="60" ${a===60?"selected":""}>60 min (1 h)</option>
                <option value="75" ${a===75?"selected":""}>75 min</option>
                <option value="90" ${a===90?"selected":""}>90 min (1.5 h)</option>
                <option value="120" ${a===120?"selected":""}>120 min (2 h)</option>
              </select>
            </td>
            <td class="text-right font-medium text-gray-600">${window.fmt(o.base_price)}</td>
            <td class="text-right font-black text-purple-700">${window.fmt(o.total)}</td>
            <td>
              <input type="text" class="cfg-svc-desc form-input text-xs py-1 px-2 w-full" data-sid="${o.id}" value="${window.esc(E)}" placeholder="Descripción breve para la web...">
            </td>
            <td class="text-center">
              <button type="button" class="btn-remove-cfg-row text-red-500 hover:text-red-700 p-1.5 rounded hover:bg-red-50 transition" data-sid="${o.id}" title="Quitar este servicio del portal web">
                <i class="fas fa-trash-can text-xs"></i>
              </button>
            </td>
          </tr>
        `}).join(""),c=()=>{var a,E,h,L,P,R,D;const o=()=>{Ie(e,I=>{if(!I||I.length===0)return;I.forEach(C=>{e.find(T=>T.id===C.id)||(e.push(C),u[C.id]={published:!0,duration:60,badge:C.category||"Estética",description_override:C.description||""})});const F=document.getElementById("beauty-cfg-services-tbody");F&&(F.innerHTML=b(),_(),w()),window.showToast(`${I.length} producto(s) incorporado(s) desde el inventario.`,"success")})};(a=document.getElementById("btn-open-inv-picker"))==null||a.addEventListener("click",o),(E=document.getElementById("btn-add-from-inv-table"))==null||E.addEventListener("click",o),(h=document.getElementById("btn-empty-select-inv"))==null||h.addEventListener("click",o),(L=document.getElementById("btn-quick-new-svc"))==null||L.addEventListener("click",()=>{Be(()=>Q(s))});const t=document.getElementById("beauty-cfg-search");t&&t.addEventListener("input",()=>{const I=t.value.trim().toLowerCase();s.querySelectorAll(".service-cfg-row").forEach(C=>{const T=C.dataset.name||"",H=C.dataset.code||"";!I||T.includes(I)||H.includes(I)?C.style.display="":C.style.display="none"})});let i=!1;(P=document.getElementById("btn-toggle-all-svc"))==null||P.addEventListener("click",()=>{i=!i,s.querySelectorAll(".cfg-svc-pub-chk").forEach(F=>{F.checked=i;const C=F.closest("tr");C&&C.classList.toggle("bg-purple-50/30",i)}),w()}),_();const v=async()=>{const I=document.getElementById("btn-save-beauty-cfg-top"),F=document.getElementById("btn-save-beauty-cfg-bottom"),C=T=>{I&&(I.disabled=T,I.innerHTML=T?'<i class="fas fa-spinner fa-spin"></i> Guardando...':'<i class="fas fa-floppy-disk"></i> Guardar Todo'),F&&(F.disabled=T,F.innerHTML=T?'<i class="fas fa-spinner fa-spin mr-2"></i>Guardando...':'<i class="fas fa-floppy-disk mr-2"></i> Guardar Configuración y Servicios')};C(!0);try{const T=document.getElementById("cfg-spa-name").value.trim(),H=document.getElementById("cfg-spa-wa").value.trim(),j=parseInt(document.getElementById("cfg-spa-interval").value,10)||60,G=parseInt(document.getElementById("cfg-spa-start").value,10)||8,X=parseInt(document.getElementById("cfg-spa-end").value,10)||19,K=document.getElementById("cfg-spa-welcome").value.trim(),W={};e.forEach(f=>{const $=s.querySelector(`.cfg-svc-pub-chk[data-sid="${f.id}"]`),k=s.querySelector(`.cfg-svc-badge[data-sid="${f.id}"]`),S=s.querySelector(`.cfg-svc-dur[data-sid="${f.id}"]`),M=s.querySelector(`.cfg-svc-desc[data-sid="${f.id}"]`);W[f.id]={published:$?$.checked:!1,badge:k?k.value.trim():f.category||"Estética",duration:S&&parseInt(S.value,10)||60,description_override:M?M.value.trim():""}});const z={spa_name:T,whatsapp:H,slot_interval:j,start_hour:G,end_hour:X,welcome_msg:K,services:W};try{await window.pb.send("/api/gravy/spa-beauty/settings",{method:"POST",body:JSON.stringify({config:z})})}catch{const $=await window.pb.listAll("settings",{filter:'key = "spa_beauty_config_v1"'});$&&$.length>0?await window.pb.update("settings",$[0].id,{value:JSON.stringify(z)}):await window.pb.create("settings",{key:"spa_beauty_config_v1",value:JSON.stringify(z)})}window.showToast("Configuración y catálogo de citas online guardados exitosamente.","success"),Q(s)}catch(T){window.showToast("Error al guardar configuración: "+(T.message||T),"error")}finally{C(!1)}};(R=document.getElementById("btn-save-beauty-cfg-top"))==null||R.addEventListener("click",v),(D=document.getElementById("btn-save-beauty-cfg-bottom"))==null||D.addEventListener("click",v)},_=()=>{var i;s.querySelectorAll(".cfg-svc-pub-chk").forEach(v=>{v.addEventListener("change",()=>{const a=v.closest("tr");a&&a.classList.toggle("bg-purple-50/30",v.checked),w()})}),s.querySelectorAll(".btn-remove-cfg-row").forEach(v=>{v.addEventListener("click",()=>{const a=v.dataset.sid;if(!a)return;e=e.filter(h=>h.id!==a),delete u[a];const E=document.getElementById("beauty-cfg-services-tbody");E&&(E.innerHTML=b(),_(),w()),window.showToast("Servicio retirado de la lista del portal web.","info")})}),(i=document.getElementById("btn-empty-select-inv"))==null||i.addEventListener("click",()=>{var v;(v=document.getElementById("btn-open-inv-picker"))==null||v.click()})},w=()=>{const o=s.querySelectorAll(".cfg-svc-pub-chk:checked").length,t=document.getElementById("badge-svc-count");t&&(t.textContent=`${o} de ${e.length} publicados`)};r()}catch(n){s.innerHTML=`
      <div class="p-8 text-center text-red-500 bg-white rounded-2xl border" style="border-color:#FCA5A5">
        <i class="fas fa-circle-exclamation text-3xl mb-2 block"></i>
        <p class="font-bold text-sm">Error cargando configuración del portal</p>
        <p class="text-xs text-gray-500 mt-1">${window.esc(n.message||n)}</p>
        <button class="btn btn-outline btn-sm mt-4" id="btn-retry-beauty-cfg">Reintentar</button>
      </div>
    `,(p=document.getElementById("btn-retry-beauty-cfg"))==null||p.addEventListener("click",()=>Q(s))}}window.renderBeautyConfig=Q;window.renderSpaBelleza=he;export{he as renderSpaBelleza};
