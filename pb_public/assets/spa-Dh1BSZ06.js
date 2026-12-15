import{a as K}from"./main-DQ2h5Hj1.js";import"./style-bFom1tpi.js";const Y={pending:{label:"Programada",badge:"badge-orange",color:"#C46516"},in_progress:{label:"En Proceso",badge:"badge-blue",color:"#2446B8"},completed:{label:"Terminada",badge:"badge-green",color:"#059669"},cancelled:{label:"Cancelada",badge:"badge-red",color:"#DC2626"}};let ce=!1;function P(n){if(!n)return 0;const r=n.base_price||0;if(ce){const e=n.iva_rate??19;return Math.round(r*(1+e/100)*100)/100}return r}function pe(n){if(!n)return"—";const r=new Date(n);if(isNaN(r.getTime()))return n;const e=new Date;let i=e.getFullYear()-r.getFullYear(),d=e.getMonth()-r.getMonth(),b=e.getDate()-r.getDate();if(b<0){d--;const m=new Date(e.getFullYear(),e.getMonth(),0);b+=m.getDate()}d<0&&(i--,d+=12);const u=[];return i>0&&u.push(`${i} ${i===1?"año":"años"}`),d>0&&u.push(`${d} ${d===1?"mes":"meses"}`),i===0&&d===0&&b>=0&&u.push(`${b} ${b===1?"día":"días"}`),u.join(", ")||"0 días"}function U(n){const{searchInput:r,hiddenInput:e,resultsContainer:i,getItems:d,onSelect:b}=n;let u=-1,m=[];const t=()=>{const s=r.value.toLowerCase().trim();if(m=d(s),u=m.length>0?0:-1,m.length===0){i.innerHTML=`
        <div class="px-3 py-3 text-xs text-gray-400 italic text-center">No se encontraron coincidencias</div>
      `,i.style.display="block";return}i.innerHTML=m.map((o,w)=>`
      <div data-idx="${w}" class="ac-item-row w-full text-left px-3 py-2 text-xs border-b cursor-pointer transition-colors ${w===u?"bg-blue-100 font-bold":"bg-white hover:bg-gray-100"}" style="border-bottom-color:#F3F4F6">
        <div class="font-bold text-gray-800 flex items-center justify-between">
          <span>${window.esc(o.title)}</span>
          ${o.badge?`<span class="text-[10px] px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 font-semibold">${window.esc(o.badge)}</span>`:""}
        </div>
        ${o.subtitle?`<div class="text-[10px] text-gray-500 mt-0.5">${window.esc(o.subtitle)}</div>`:""}
      </div>
    `).join(""),i.style.display="block",i.querySelectorAll(".ac-item-row").forEach((o,w)=>{o.addEventListener("mousedown",g=>{g.preventDefault(),l(m[w])}),o.addEventListener("mouseenter",()=>{c(w)})})},c=s=>{i.querySelectorAll(".ac-item-row").forEach((o,w)=>{w===s?(o.classList.add("bg-blue-100","font-bold"),o.classList.remove("bg-white","hover:bg-gray-100"),o.scrollIntoView({block:"nearest"})):(o.classList.remove("bg-blue-100","font-bold"),o.classList.add("bg-white"))}),u=s},l=s=>{s&&(e.value=s.id,r.value=s.title,i.style.display="none",b&&b(s))};r.addEventListener("focus",()=>{t()}),r.addEventListener("input",()=>{e.value="",t()}),r.addEventListener("blur",()=>{setTimeout(()=>{i.style.display="none"},180)}),r.addEventListener("keydown",s=>{if(i.style.display==="none"&&(s.key==="ArrowDown"||s.key==="ArrowUp")){t();return}if(s.key==="ArrowDown"){if(s.preventDefault(),m.length>0){const a=(u+1)%m.length;c(a)}}else if(s.key==="ArrowUp"){if(s.preventDefault(),m.length>0){const a=(u-1+m.length)%m.length;c(a)}}else s.key==="Enter"?i.style.display==="block"&&u>=0&&u<m.length&&(s.preventDefault(),l(m[u])):s.key==="Escape"&&(i.style.display="none")})}async function ue(n){var c,l,s,a;if(n=(window.getPageContainer||(o=>o||document.getElementById("page-content")))(n),!n)return;window.renderSpa=ue;try{const[o,w]=await Promise.all([window.API.getSetting("sales_settings_v2").catch(()=>null),window.API.getSetting("pos_settings_v1").catch(()=>null)]),g=o?JSON.parse(o):null,f=w?JSON.parse(w):null;ce=((c=g==null?void 0:g.operational)==null?void 0:c.prices_include_iva)===!0||((l=f==null?void 0:f.special)==null?void 0:l.prices_include_iva)===!0}catch(o){console.warn("Error loading config in spa.ts:",o)}n.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold flex items-center gap-2" style="color:#0D2137">
          <i class="fas fa-spa text-blue-600"></i> Spa y Peluquería de Mascotas
        </h3>
        ${(window.gravyInfoTip||(()=>""))({title:"Spa y Peluquería de Mascotas",whatIs:"Agenda de baño, corte y peluquería canina/felina con fichas de mascotas.",purpose:"Controlar citas, alertas de comportamiento, historial de servicios y facturación contable."})}
      </div>

      <div class="flex items-center gap-2">
        <button id="btn-new-pet-main" class="btn btn-outline btn-sm">
          <i class="fas fa-dog text-blue-600"></i> Registrar Mascota
        </button>
        <button id="btn-new-appointment-top" class="btn btn-primary btn-sm">
          <i class="fas fa-calendar-plus"></i> Agendar Cita
        </button>
      </div>
    </div>

    <!-- Pestañas Principales -->
    <div class="border-b mb-6" style="border-color:#E5E7EB">
      <nav class="flex gap-6 text-sm font-semibold">
        <button id="tab-btn-agenda" class="pb-3 border-b-2 text-blue-600 border-blue-600 flex items-center gap-2 cursor-pointer bg-transparent border-none">
          <i class="fas fa-calendar-days"></i> Agenda del Día
        </button>
        <button id="tab-btn-pets" class="pb-3 border-b-2 text-gray-500 border-transparent hover:text-gray-700 flex items-center gap-2 cursor-pointer bg-transparent border-none">
          <i class="fas fa-paw"></i> Expediente de Mascotas
        </button>
        <button id="tab-btn-reports" class="pb-3 border-b-2 text-gray-500 border-transparent hover:text-gray-700 flex items-center gap-2 cursor-pointer bg-transparent border-none">
          <i class="fas fa-chart-line"></i> Reportes y Métricas
        </button>
      </nav>
    </div>

    <!-- Contenedores de Sección -->
    <div id="spa-sec-agenda" class="spa-tab-sec block"></div>
    <div id="spa-sec-pets" class="spa-tab-sec hidden"></div>
    <div id="spa-sec-reports" class="spa-tab-sec hidden"></div>
  `;const e=document.getElementById("tab-btn-agenda"),i=document.getElementById("tab-btn-pets"),d=document.getElementById("tab-btn-reports"),b=document.getElementById("spa-sec-agenda"),u=document.getElementById("spa-sec-pets"),m=document.getElementById("spa-sec-reports"),t=(o,w)=>{[e,i,d].forEach(g=>{g.classList.remove("text-blue-600","border-blue-600"),g.classList.add("text-gray-500","border-transparent")}),[b,u,m].forEach(g=>g.classList.add("hidden")),o.classList.remove("text-gray-500","border-transparent"),o.classList.add("text-blue-600","border-blue-600"),w.classList.remove("hidden")};e.addEventListener("click",()=>{t(e,b),N(b)}),i.addEventListener("click",()=>{t(i,u),W(u)}),d.addEventListener("click",()=>{t(d,m),xe(m)}),(s=document.getElementById("btn-new-pet-main"))==null||s.addEventListener("click",()=>{Q(null,()=>{u.classList.contains("hidden")||W(u)})}),(a=document.getElementById("btn-new-appointment-top"))==null||a.addEventListener("click",()=>{X(null,()=>{b.classList.contains("hidden")||N(b)})}),N(b)}async function N(n){const r=await window.pb.listAll("third_parties",{filter:K("ESTILISTA"),sort:"name"}).catch(()=>[]),e=await window.pb.listAll("third_parties",{filter:"active=true",sort:"name"}).catch(()=>[]),i=new Map(e.map(s=>[s.id,s]));n.innerHTML=`
    <div class="p-4 rounded-xl bg-white border mb-6 flex flex-wrap items-center justify-between gap-4" style="border-color:#E5E7EB">
      <div class="flex flex-wrap items-center gap-3">
        <div>
          <label class="text-xs font-bold text-gray-500 block mb-1">Fecha de la Agenda</label>
          <input id="spa-agenda-date" type="date" class="form-input text-sm py-1.5 px-3" value="${window.todayStr()}">
        </div>
        <div>
          <label class="text-xs font-bold text-gray-500 block mb-1">Estilista / Groomer</label>
          <select id="spa-agenda-stylist" class="form-input text-sm py-1.5 px-3">
            <option value="">— Todos los Estilistas —</option>
            ${r.map(s=>`<option value="${s.id}">${window.esc(s.name)}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button id="btn-export-agenda-today" class="btn btn-outline btn-sm">
          <i class="fas fa-file-excel text-green-600 mr-1"></i> Exportar Agenda
        </button>
        <button id="btn-new-appointment" class="btn btn-primary btn-sm">
          <i class="fas fa-plus mr-1"></i> Agendar Cita
        </button>
      </div>
    </div>

    <!-- Grid de Citas -->
    <div id="spa-agenda-list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="col-span-full py-10 text-center text-gray-400"><i class="fas fa-calendar-days mr-2"></i>Cargando citas del día...</div>
    </div>
  `;const d=document.getElementById("spa-agenda-date"),b=document.getElementById("spa-agenda-stylist"),u=document.getElementById("spa-agenda-list"),m=document.getElementById("btn-new-appointment"),t=document.getElementById("btn-export-agenda-today");let c=[];const l=async()=>{u.innerHTML='<div class="col-span-full py-10 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando citas...</div>';const s=d.value,a=b.value;try{let o=`start_time >= "${s} 00:00" && start_time <= "${s} 23:59"`;a&&(o+=` && stylist_id = "${a}"`);const g=(await window.pb.listAll("appointments",{filter:o,sort:"start_time",expand:"pet_id,client_id,stylist_id,service_id,sales_order_id"}).catch(()=>window.pb.listAll("appointments",{filter:o}).catch(()=>[]))).filter(f=>f.pet_id);if(c=g,g.length===0){u.innerHTML=`
          <div class="col-span-full p-12 text-center bg-white rounded-2xl border" style="border-color:#F0F0F0; color:#9CA3AF">
            <i class="fas fa-calendar-xmark text-3xl mb-2" style="color:#C46516"></i>
            <p class="text-sm font-semibold">No hay citas de mascotas para esta fecha.</p>
            <p class="text-xs mt-1">Haz clic en "Agendar Cita" para programar una cita de peluquería canina/felina.</p>
          </div>
        `;return}u.innerHTML=g.map(f=>{var S,j,R,H,G;const p=(S=f.expand)==null?void 0:S.pet_id,I=((j=p==null?void 0:p.expand)==null?void 0:j.owner_id)||(p!=null&&p.owner_id?i.get(p.owner_id):null)||(f.client_id?i.get(f.client_id):null),B=Y[f.status]||{label:f.status,badge:"badge-gray",color:"#6B7280"},$=(R=f.expand)==null?void 0:R.service_id,F=(H=f.expand)==null?void 0:H.stylist_id,L=(G=f.expand)==null?void 0:G.sales_order_id,k=P($);let T="fa-dog";(p==null?void 0:p.species)==="GATO"?T="fa-cat":(p==null?void 0:p.species)==="OTRO"&&(T="fa-paw");const A=(p==null?void 0:p.behavior_notes)&&p.behavior_notes.trim(),M=(p==null?void 0:p.allergies)&&p.allergies.trim();return`
          <div class="p-4 bg-white rounded-2xl border shadow-sm flex flex-col justify-between" style="border-color:#E5E7EB">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-extrabold px-2.5 py-1 rounded-lg" style="background:#F3F4F6; color:#374151">
                  <i class="far fa-clock mr-1 text-blue-600"></i> ${f.start_time.split(" ")[1]||""} - ${f.end_time.split(" ")[1]||""}
                </span>
                <span class="badge ${B.badge}">${B.label}</span>
              </div>

              <div class="flex items-start gap-3 mb-3">
                <div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style="background:#F5F3FF; color:#7C3AED">
                  <i class="fas ${T}"></i>
                </div>
                <div>
                  <h4 class="font-extrabold text-sm text-gray-900 flex items-center gap-1.5 cursor-pointer hover:text-blue-600" onclick="window.viewPetDetail('${(p==null?void 0:p.id)||f.pet_id}')">
                    ${window.esc((p==null?void 0:p.name)||"Mascota")}
                  </h4>
                  <p class="text-[11px] text-gray-500">
                    (${(p==null?void 0:p.species)||"Mascota"}) — Dueño: <strong>${window.esc((I==null?void 0:I.name)||"—")}</strong>
                  </p>
                </div>
              </div>

              ${A||M?`
                <div class="mb-3 p-2.5 rounded-lg text-xs space-y-1" style="background:#FFF8F0; border: 1px solid #FFE4C4">
                  ${A?`<div class="text-orange-800 font-semibold"><i class="fas fa-triangle-exclamation mr-1 text-orange-600"></i> Conducta: ${window.esc(p.behavior_notes)}</div>`:""}
                  ${M?`<div class="text-red-800 font-semibold"><i class="fas fa-circle-exclamation mr-1 text-red-600"></i> Alergias: ${window.esc(p.allergies)}</div>`:""}
                </div>
              `:""}

              <div class="space-y-1.5 text-xs text-gray-600 border-t pt-2.5 mb-3" style="border-color:#F3F4F6">
                <div class="flex justify-between"><span class="text-gray-400">Servicio:</span><span class="font-bold text-gray-800">${window.esc(($==null?void 0:$.name)||"—")}</span></div>
                <div class="flex justify-between"><span class="text-gray-400">Groomer:</span><span class="font-semibold">${window.esc((F==null?void 0:F.name)||"—")}</span></div>
                <div class="flex justify-between"><span class="text-gray-400">Valor:</span><span class="font-bold text-blue-700">${window.fmt(k)}</span></div>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2 border-t pt-3" style="border-color:#F3F4F6">
              ${f.status==="pending"?`
                <button class="btn btn-primary btn-sm flex-1 text-xs" onclick="window.updateApptStatus('${f.id}', 'in_progress')">
                  <i class="fas fa-play mr-1"></i> Iniciar
                </button>
              `:""}
              ${f.status==="in_progress"?`
                <button class="btn btn-success btn-sm flex-1 text-xs" onclick="window.updateApptStatus('${f.id}', 'completed')">
                  <i class="fas fa-check mr-1"></i> Finalizar
                </button>
              `:""}
              <button class="btn btn-outline btn-sm" onclick="window.editApptRecord('${f.id}')" title="Editar cita">
                <i class="fas fa-pen"></i>
              </button>
              ${(L==null?void 0:L.status)==="pending"?`
                <button class="btn btn-outline btn-sm text-blue-700" onclick="window.location.hash='#pedidos'" title="Ver pedido contable">
                  <i class="fas fa-receipt mr-1"></i> Pedido
                </button>
              `:""}
              ${f.status!=="cancelled"?`
                <button class="btn btn-outline btn-sm text-red-600" onclick="window.updateApptStatus('${f.id}', 'cancelled')" title="Cancelar cita">
                  <i class="fas fa-xmark"></i>
                </button>
              `:""}
            </div>
          </div>
        `}).join("")}catch(o){u.innerHTML=`<div class="col-span-full py-10 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>Error: ${window.esc(o.message)}</div>`}};d.addEventListener("change",l),b.addEventListener("change",l),m.addEventListener("click",()=>X(null,l)),t.addEventListener("click",()=>{if(c.length===0){window.showToast("No hay citas para exportar en la fecha seleccionada.","warning");return}const s=c.map(a=>{var o,w,g,f,p,I,B,$,F,L,k,T,A;return{"Fecha/Hora":a.start_time,Mascota:((w=(o=a.expand)==null?void 0:o.pet_id)==null?void 0:w.name)||"",Especie:((f=(g=a.expand)==null?void 0:g.pet_id)==null?void 0:f.species)||"",Propietario:((B=i.get(((I=(p=a.expand)==null?void 0:p.pet_id)==null?void 0:I.owner_id)||a.client_id))==null?void 0:B.name)||"",Servicio:((F=($=a.expand)==null?void 0:$.service_id)==null?void 0:F.name)||"",Groomer:((k=(L=a.expand)==null?void 0:L.stylist_id)==null?void 0:k.name)||"",Estado:((T=Y[a.status])==null?void 0:T.label)||a.status,Valor:P((A=a.expand)==null?void 0:A.service_id)}});window.exportExcel(s,`Agenda_Mascotas_${d.value}`)}),l()}async function W(n){n.innerHTML=`
    <div class="p-4 rounded-xl bg-white border mb-6 flex flex-wrap items-center justify-between gap-4" style="border-color:#E5E7EB">
      <div class="relative flex-1 max-w-md">
        <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
        <input id="spa-pets-q" class="form-input pl-9 text-sm" placeholder="Buscar mascota por nombre, raza o dueño...">
      </div>
      <button id="btn-new-pet-tab" class="btn btn-primary btn-sm">
        <i class="fas fa-plus mr-1"></i> Registrar Mascota
      </button>
    </div>

    <div id="spa-pets-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div class="col-span-full py-10 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando expediente de mascotas...</div>
    </div>
  `;const r=document.getElementById("spa-pets-q"),e=document.getElementById("spa-pets-grid"),i=document.getElementById("btn-new-pet-tab"),d=async()=>{e.innerHTML='<div class="col-span-full py-10 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando mascotas...</div>';const b=r.value.toLowerCase().trim();try{const m=(await window.pb.listAll("pets",{sort:"name",expand:"owner_id"}).catch(()=>window.pb.listAll("pets").catch(()=>[]))).filter(t=>{var s;const c=(s=t.expand)==null?void 0:s.owner_id;return`${t.name} ${t.species||""} ${t.breed||""} ${(c==null?void 0:c.name)||""} ${(c==null?void 0:c.doc_number)||""}`.toLowerCase().includes(b)});if(m.length===0){e.innerHTML=`
          <div class="col-span-full p-12 text-center bg-white rounded-2xl border" style="border-color:#F0F0F0; color:#9CA3AF">
            <i class="fas fa-dog text-3xl mb-2" style="color:#2563EB"></i>
            <p class="text-sm font-semibold">No se encontraron mascotas registradas.</p>
            <p class="text-xs mt-1">Haz clic en <strong>"Registrar Mascota"</strong> para añadir una nueva.</p>
          </div>
        `;return}e.innerHTML=m.map(t=>{var s;const c=(s=t.expand)==null?void 0:s.owner_id;let l="fa-dog";return t.species==="GATO"?l="fa-cat":t.species==="OTRO"&&(l="fa-paw"),`
          <div class="p-4 bg-white rounded-2xl border shadow-sm flex flex-col justify-between" style="border-color:#E5E7EB">
            <div>
              <div class="flex items-center gap-3 mb-3">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style="background:#F5F3FF; color:#7C3AED">
                  <i class="fas ${l}"></i>
                </div>
                <div>
                  <h4 class="font-extrabold text-sm text-gray-900">${window.esc(t.name)}</h4>
                  <span class="text-xs text-blue-700 font-bold">${t.species} ${t.breed?`— ${t.breed}`:""}</span>
                </div>
              </div>

              <div class="space-y-1 text-xs text-gray-600 border-t pt-2 mb-3" style="border-color:#F3F4F6">
                <div><span class="text-gray-400">Edad:</span> <strong class="text-gray-700">${pe(t.birthdate)}</strong></div>
                <div><span class="text-gray-400">Propietario:</span> <strong>${window.esc((c==null?void 0:c.name)||"—")}</strong></div>
                <div><span class="text-gray-400">Teléfono:</span> ${window.esc((c==null?void 0:c.phone)||"—")}</div>
              </div>
            </div>

            <div class="flex items-center gap-2 border-t pt-3" style="border-color:#F3F4F6">
              <button class="btn btn-outline btn-sm flex-1 justify-center" onclick="window.viewPetDetail('${t.id}')">
                <i class="fas fa-eye"></i> Ficha
              </button>
              <button class="btn btn-outline btn-sm" onclick="window.editPetRecord('${t.id}')">
                <i class="fas fa-pen"></i>
              </button>
            </div>
          </div>
        `}).join("")}catch(u){e.innerHTML=`<div class="col-span-full py-10 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>Error: ${window.esc(u.message)}</div>`}};r.addEventListener("input",()=>{const b=window.__petSearchTimer;b&&clearTimeout(b),window.__petSearchTimer=setTimeout(d,200)}),i.addEventListener("click",()=>Q(null,d)),d()}window.viewPetDetail=async function(n){var r;try{const e=await window.pb.get("pets",n,{expand:"owner_id"}).catch(()=>window.pb.get("pets",n));let i=[];try{i=(await window.pb.listAll("appointments",{sort:"-start_time",expand:"stylist_id,service_id,sales_order_id"}).catch(()=>window.pb.listAll("appointments").catch(()=>[]))).filter(s=>s.pet_id===n)}catch{i=[]}const d=(r=e.expand)==null?void 0:r.owner_id;let b="fa-dog";e.species==="GATO"?b="fa-cat":e.species==="OTRO"&&(b="fa-paw");const u=e.behavior_notes&&e.behavior_notes.trim(),m=e.allergies&&e.allergies.trim(),t=`
      <div class="space-y-6 text-sm" style="color:#374151">
        <div class="flex items-start gap-4 p-4 rounded-xl border" style="background:#F9FAFB; border-color:#E5E7EB">
          <div class="w-16 h-16 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style="background:#F5F3FF; color:#7C3AED">
            <i class="fas ${b}"></i>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 flex-1">
            <div class="col-span-full"><span class="text-[10px] uppercase font-bold text-gray-400">Mascota</span><h3 class="text-lg font-extrabold text-blue-900">${window.esc(e.name)}</h3></div>
            <div><span class="text-[10px] uppercase font-bold text-gray-400">Especie / Raza</span><p class="font-semibold">${window.esc(e.species)} — ${window.esc(e.breed||"No definida")}</p></div>
            <div><span class="text-[10px] uppercase font-bold text-gray-400">Fecha Nacimiento / Edad</span><p class="font-semibold">${e.birthdate||"—"} (${pe(e.birthdate)})</p></div>
            <div class="col-span-full border-t pt-2 mt-1" style="border-color:#E5E7EB"><span class="text-[10px] uppercase font-bold text-gray-400 block">Propietario</span><span class="font-semibold text-gray-800">${d?window.esc(d.name):"—"} (Celular: ${(d==null?void 0:d.phone)||"—"})</span></div>
          </div>
        </div>

        ${u||m?`
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${u?`
              <div class="p-3.5 rounded-xl text-orange-900 border flex items-start gap-2.5" style="background:#FFFDF5; border-color:#FDE68A">
                <i class="fas fa-triangle-exclamation text-orange-500 mt-0.5 text-base"></i>
                <div>
                  <span class="text-[10px] font-extrabold uppercase tracking-wide block text-orange-800">Alertas de Conducta</span>
                  <p class="font-bold text-xs mt-0.5">${window.esc(e.behavior_notes)}</p>
                </div>
              </div>
            `:""}
            ${m?`
              <div class="p-3.5 rounded-xl text-red-900 border flex items-start gap-2.5" style="background:#FEF2F2; border-color:#FCA5A5">
                <i class="fas fa-circle-exclamation text-red-500 mt-0.5 text-base"></i>
                <div>
                  <span class="text-[10px] font-extrabold uppercase tracking-wide block text-red-800">Alergias Conocidas</span>
                  <p class="font-bold text-xs mt-0.5">${window.esc(e.allergies)}</p>
                </div>
              </div>
            `:""}
          </div>
        `:""}

        <!-- Historial de Citas -->
        <div>
          <h4 class="font-bold text-sm text-gray-800 mb-3"><i class="fas fa-clock-rotate-left mr-1.5 text-gray-400"></i> Historial de Servicios de Peluquería</h4>
          <div class="border rounded-xl overflow-hidden" style="border-color:#E5E7EB">
            <table class="data-table w-full">
              <thead>
                <tr style="background:#F9FAFB">
                  <th>Fecha</th>
                  <th>Servicio</th>
                  <th>Groomer</th>
                  <th>Notas</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                ${i.length?i.map(l=>{var w,g;const s=Y[l.status]||{label:l.status,badge:"badge-gray"},a=(w=l.expand)==null?void 0:w.stylist_id,o=(g=l.expand)==null?void 0:g.service_id;return`
                    <tr>
                      <td class="font-semibold text-xs whitespace-nowrap">${window.esc(l.start_time.split(" ")[0]||l.start_time)}</td>
                      <td class="font-bold">${window.esc((o==null?void 0:o.name)||"—")}</td>
                      <td class="text-xs">${window.esc((a==null?void 0:a.name)||"—")}</td>
                      <td class="text-xs text-gray-500 italic">"${window.esc(l.notes||"—")}"</td>
                      <td><span class="badge ${s.badge}">${s.label}</span></td>
                    </tr>
                  `}).join(""):'<tr><td colspan="5" class="text-center py-8 text-gray-400 italic">No registra servicios anteriores.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;window.openModal(`Expediente Mascota: ${e.name}`,t,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0)}catch(e){window.showToast("Error cargando ficha: "+e.message,"error")}};async function Q(n=null,r=null){var c;let e=null;const i=await window.pb.listAll("third_parties",{filter:"active=true",sort:"name"}).catch(()=>[]);n&&(e=await window.pb.get("pets",n,{expand:"owner_id"}).catch(()=>null));const d=`
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <!-- Nombre Mascota -->
        <div class="form-group">
          <label class="form-label font-bold">Nombre de la Mascota <span style="color:#EF4444">*</span></label>
          <input id="petf-name" class="form-input" placeholder="Ej: Lucas, Mumu, Pelusa" value="${window.esc((e==null?void 0:e.name)||"")}">
        </div>

        <!-- Propietario -->
        <div class="form-group relative">
          <label class="form-label font-bold">Propietario / Dueño <span style="color:#EF4444">*</span></label>
          <input id="petf-owner-search" class="form-input" autocomplete="off" placeholder="Buscar por cédula o nombre...">
          <input id="petf-owner-id" type="hidden" value="${(e==null?void 0:e.owner_id)||""}">
          <div id="petf-owner-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:40"></div>
        </div>

        <!-- Especie -->
        <div class="form-group">
          <label class="form-label font-bold">Especie</label>
          <select id="petf-species" class="form-input">
            <option value="PERRO" ${(e==null?void 0:e.species)==="PERRO"?"selected":""}>Perro</option>
            <option value="GATO" ${(e==null?void 0:e.species)==="GATO"?"selected":""}>Gato</option>
            <option value="OTRO" ${(e==null?void 0:e.species)==="OTRO"?"selected":""}>Otro</option>
          </select>
        </div>

        <!-- Raza -->
        <div class="form-group">
          <label class="form-label font-bold">Raza</label>
          <input id="petf-breed" class="form-input" placeholder="Ej: Poodle, Criollo, Labrador" value="${window.esc((e==null?void 0:e.breed)||"")}">
        </div>

        <!-- Fecha Nacimiento -->
        <div class="form-group">
          <label class="form-label font-bold">Fecha de Nacimiento</label>
          <input id="petf-birth" type="date" class="form-input" value="${(e==null?void 0:e.birthdate)||""}">
        </div>

        <!-- Notas de Conducta -->
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold text-orange-800"><i class="fas fa-triangle-exclamation"></i> Notas de Conducta / Temperamento</label>
          <input id="petf-behavior" class="form-input" placeholder="Ej: Muerde al secar, hiperactivo, nervioso con extraños" value="${window.esc((e==null?void 0:e.behavior_notes)||"")}">
        </div>

        <!-- Alergias -->
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold text-red-800"><i class="fas fa-circle-exclamation"></i> Alergias a Jabones / Componentes</label>
          <input id="petf-allergies" class="form-input" placeholder="Ej: Alérgico a champú con fragancia, dermatitis" value="${window.esc((e==null?void 0:e.allergies)||"")}">
        </div>

      </div>
    </div>
  `;window.openModal(n?"Editar Registro de Mascota":"Registrar Nueva Mascota",d,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-pet"><i class="fas fa-floppy-disk"></i> Guardar Mascota</button>
  `,!1);const u=document.getElementById("petf-owner-search"),m=document.getElementById("petf-owner-id"),t=document.getElementById("petf-owner-results");if(e&&e.owner_id){const l=i.find(s=>s.id===e.owner_id);l&&(u.value=`${l.doc_number||l.nit||""} - ${l.name}`)}U({searchInput:u,hiddenInput:m,resultsContainer:t,getItems:l=>(l?i.filter(a=>`${a.name} ${a.doc_number||""} ${a.nit||""}`.toLowerCase().includes(l)).slice(0,30):i.slice(0,30)).map(a=>({id:a.id,title:a.name,subtitle:`Doc: ${a.doc_number||a.nit||"—"}`}))}),(c=document.getElementById("btn-save-pet"))==null||c.addEventListener("click",async()=>{try{const l=document.getElementById("petf-name").value.trim(),s=m.value,a=document.getElementById("petf-species").value,o=document.getElementById("petf-breed").value.trim(),w=document.getElementById("petf-birth").value,g=document.getElementById("petf-behavior").value.trim(),f=document.getElementById("petf-allergies").value.trim();if(!l)throw new Error("El nombre de la mascota es obligatorio.");if(!s)throw new Error("Debes seleccionar un propietario registrado.");const p={name:l,owner_id:s,species:a,breed:o,birthdate:w,behavior_notes:g,allergies:f};n?(await window.pb.update("pets",n,p),window.showToast("Mascota actualizada con éxito.","success")):(await window.pb.create("pets",p),window.showToast("Mascota registrada con éxito.","success")),window.closeModal(),r&&r()}catch(l){window.showToast(l.message,"error")}})}window.editPetRecord=function(n){Q(n,()=>{const r=document.getElementById("spa-sec-pets");r&&!r.classList.contains("hidden")&&W(r)})};async function X(n=null,r=null){var j,R,H,G,Z,ee;const[e,i,d,b,u]=await Promise.all([window.pb.listAll("pets",{sort:"name"}).catch(()=>[]),window.pb.listAll("third_parties",{filter:"active=true",sort:"name"}),window.pb.listAll("products",{filter:'active=true && type="SERVICIO"',sort:"name"}),window.pb.listAll("third_parties",{filter:K("ESTILISTA"),sort:"name"}),window.API.getWarehouses(!0)]);if(d.length===0){window.showToast('Crea primero productos de tipo "SERVICIO" en Productos.',"warning");return}const m=((j=u[0])==null?void 0:j.id)||"";let t=null,c=60;if(n&&(t=await window.pb.get("appointments",n,{expand:"pet_id,service_id"}).catch(()=>window.pb.get("appointments",n).catch(()=>null)),t!=null&&t.start_time&&(t!=null&&t.end_time))){const v=new Date(t.start_time.replace(" ","T")),h=new Date(t.end_time.replace(" ","T"));c=Math.round((h.getTime()-v.getTime())/6e4)}let l=t&&t.pet_id||"",s=(R=t==null?void 0:t.expand)!=null&&R.pet_id?`${t.expand.pet_id.name} (${t.expand.pet_id.breed||t.expand.pet_id.species})`:"";const a=t?t.service_id:"",o=t?`${(G=(H=t.expand)==null?void 0:H.service_id)==null?void 0:G.name} — ${window.fmt(P((Z=t.expand)==null?void 0:Z.service_id))}`:"",w=t?t.start_time.replace(" ","T"):`${window.todayStr()}T09:00`,g=t&&t.notes||"",f=`
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <!-- Autocomplete Mascota -->
        <div class="form-group relative">
          <label class="form-label font-bold">Mascota <span style="color:#EF4444">*</span></label>
          <input id="apptf-subj-search" class="form-input" autocomplete="off" placeholder="Escribe para buscar mascota..." value="${window.esc(s)}">
          <input id="apptf-subj-id" type="hidden" value="${l}">
          <div id="apptf-subj-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:40"></div>
        </div>

        <!-- Servicio -->
        <div class="form-group relative">
          <label class="form-label font-bold">Servicio del Spa <span style="color:#EF4444">*</span></label>
          <input id="apptf-service-search" class="form-input" autocomplete="off" placeholder="Escribe para buscar servicio..." value="${window.esc(o)}">
          <input id="apptf-service" type="hidden" value="${a}">
          <div id="apptf-service-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:40"></div>
        </div>

        <!-- Groomer / Estilista -->
        <div class="form-group">
          <label class="form-label font-bold">Estilista / Groomer <span style="color:#EF4444">*</span></label>
          <select id="apptf-stylist" class="form-input">
            <option value="">— Seleccionar Groomer —</option>
            ${b.map(v=>`<option value="${v.id}" ${(t==null?void 0:t.stylist_id)===v.id?"selected":""}>${window.esc(v.name)}</option>`).join("")}
          </select>
        </div>

        <input type="hidden" id="apptf-wh" value="${m}">

        <!-- Horarios -->
        <div class="form-group">
          <label class="form-label font-bold">Fecha y Hora de Cita <span style="color:#EF4444">*</span></label>
          <input id="apptf-start" type="datetime-local" class="form-input" value="${w}">
        </div>

        <!-- Duración Estimada -->
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Duración Estimada</label>
          <div class="flex flex-wrap gap-2 items-center" id="apptf-duration-container">
            <button type="button" class="btn ${c===30?"btn-primary active":"btn-outline"} btn-sm duration-btn" data-mins="30">30 min</button>
            <button type="button" class="btn ${c===60?"btn-primary active":"btn-outline"} btn-sm duration-btn" data-mins="60">1 hora</button>
            <button type="button" class="btn ${c===90?"btn-primary active":"btn-outline"} btn-sm duration-btn" data-mins="90">1.5 horas</button>
            <button type="button" class="btn ${c===120?"btn-primary active":"btn-outline"} btn-sm duration-btn" data-mins="120">2 horas</button>
            <div class="flex items-center gap-1.5 ml-auto">
              <input id="apptf-duration-custom" type="number" class="form-input text-xs py-1 px-2 text-center" style="max-width:75px;height:32px" placeholder="Minutos" value="${[30,60,90,120].includes(c)?"":c}">
              <span class="text-xs text-gray-500 font-semibold">min</span>
            </div>
          </div>
          <input id="apptf-duration" type="hidden" value="${c}">
        </div>

        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Notas / Indicaciones adicionales</label>
          <input id="apptf-notes" class="form-input" placeholder="Ej: Cuidado con las orejas, corte bajo en patas" value="${window.esc(g)}">
        </div>

      </div>
    </div>
  `,I=`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-appt"><i class="fas fa-calendar-check"></i> ${n?"Guardar Cambios":"Agendar y Generar Pedido"}</button>
  `;window.openModal(n?"Modificar Cita de Mascota":"Agendar Cita de Mascota",f,I,!1);const B=document.getElementById("apptf-subj-search"),$=document.getElementById("apptf-subj-id"),F=document.getElementById("apptf-subj-results");U({searchInput:B,hiddenInput:$,resultsContainer:F,getItems:v=>(v?e.filter(x=>`${x.name} ${x.breed||""} ${x.species||""}`.toLowerCase().includes(v)).slice(0,30):e.slice(0,30)).map(x=>({id:x.id,title:x.name,subtitle:`${x.species||""} ${x.breed?`— ${x.breed}`:""}`,badge:x.species||""}))});const L=document.getElementById("apptf-service-search"),k=document.getElementById("apptf-service"),T=document.getElementById("apptf-service-results");U({searchInput:L,hiddenInput:k,resultsContainer:T,getItems:v=>(v?d.filter(x=>`${x.name} ${x.code||""}`.toLowerCase().includes(v)).slice(0,30):d.slice(0,30)).map(x=>({id:x.id,title:x.name,subtitle:`Precio: ${window.fmt(P(x))}`,badge:window.fmt(P(x))}))});const A=document.getElementById("apptf-duration"),M=document.querySelectorAll(".duration-btn"),S=document.getElementById("apptf-duration-custom");M.forEach(v=>{v.addEventListener("click",()=>{M.forEach(h=>{h.classList.remove("btn-primary","active"),h.classList.add("btn-outline")}),v.classList.remove("btn-outline"),v.classList.add("btn-primary","active"),A.value=v.dataset.mins,S.value=""})}),S.addEventListener("input",()=>{M.forEach(v=>{v.classList.remove("btn-primary","active"),v.classList.add("btn-outline")}),A.value=S.value||"0"}),(ee=document.getElementById("btn-save-appt"))==null||ee.addEventListener("click",async()=>{const v=document.getElementById("btn-save-appt");v&&(v.disabled=!0,v.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...');try{const h=$.value,x=k.value,z=document.getElementById("apptf-stylist").value,O=document.getElementById("apptf-start").value,te=parseInt(A.value||"60"),be=document.getElementById("apptf-notes").value.trim(),me=document.getElementById("apptf-wh").value||null;if(!h)throw new Error("Debes seleccionar una mascota.");if(!x)throw new Error("Debes seleccionar el servicio.");if(!z)throw new Error("Debes seleccionar un Estilista/Groomer.");if(!O)throw new Error("La fecha y hora de inicio son obligatorias.");if(te<=0)throw new Error("La duración debe ser mayor a 0 minutos.");const J=new Date(O),se=new Date(J.getTime()+te*60*1e3),ae=y=>{const _=D=>String(D).padStart(2,"0");return`${y.getFullYear()}-${_(y.getMonth()+1)}-${_(y.getDate())} ${_(y.getHours())}:${_(y.getMinutes())}`},fe=ae(J),ge=ae(se),ne=O.split("T")[0],we=`stylist_id = "${z}" && start_time >= "${ne} 00:00" && start_time <= "${ne} 23:59" && status != "cancelled"`;if((await window.pb.listAll("appointments",{filter:we}).catch(()=>[])).some(y=>{if(n&&y.id===n)return!1;const _=new Date(y.start_time.replace(" ","T")),D=new Date(y.end_time.replace(" ","T"));return J<D&&_<se}))throw new Error("El Estilista/Groomer seleccionado ya tiene otra cita programada en ese rango horario.");const C=e.find(y=>y.id===h);if(!(C!=null&&C.owner_id))throw new Error("La mascota seleccionada no posee propietario asignado.");const ie=C.owner_id,E=d.find(y=>y.id===x),q=(E==null?void 0:E.base_price)||0,oe=(E==null?void 0:E.iva_rate)??19,re=q*(oe/100),ve=q+re,le={customer_id:ie,warehouse_id:me,seller_id:z,date:O.split("T")[0],due_date:O.split("T")[0],notes:`Spa Mascotas: Servicio ${(E==null?void 0:E.name)||""} para ${C.name}`},de=[{product_id:x,description:`Servicio Spa Mascotas: ${(E==null?void 0:E.name)||""} (${C.name})`,qty:1,unit_price:q,iva_rate:oe,iva_amount:re,subtotal:q,total:ve}],V={pet_id:h,client_id:ie,stylist_id:z,start_time:fe,end_time:ge,service_id:x,notes:be};if(n){const _=(await window.pb.get("appointments",n)).sales_order_id;if(_){const D=await window.pb.get("sales_orders",_).catch(()=>null);D&&D.status==="pending"&&await window.API.updateSalesOrder(_,le,de)}await window.pb.update("appointments",n,V),window.showToast("Cita modificada con éxito.","success")}else{const y=await window.API.createSalesOrder(le,de);V.sales_order_id=y.id,V.status="pending",await window.pb.create("appointments",V),window.showToast("Cita de mascota agendada y pedido generado.","success")}window.closeModal(),r&&r()}catch(h){window.showToast(h.message||"No se pudo guardar la cita.","error")}finally{v&&(v.disabled=!1,v.innerHTML=n?'<i class="fas fa-floppy-disk"></i> Guardar Cambios':'<i class="fas fa-calendar-check"></i> Agendar y Generar Pedido')}})}window.editApptRecord=function(n){X(n,()=>{const r=document.getElementById("spa-sec-agenda");r&&!r.classList.contains("hidden")&&N(r)})};window.updateApptStatus=async function(n,r){var e;try{await window.pb.update("appointments",n,{status:r}),window.showToast(`Estado de cita actualizado a: ${((e=Y[r])==null?void 0:e.label)||r}`,"success");const i=document.getElementById("spa-sec-agenda");i&&!i.classList.contains("hidden")&&N(i)}catch(i){window.showToast("No se pudo cambiar el estado: "+i.message,"error")}};async function xe(n){n.innerHTML=`
    <div class="p-4 rounded-xl bg-white border mb-6 flex flex-wrap items-center justify-between gap-4" style="border-color:#E5E7EB">
      <div class="flex flex-wrap items-center gap-3">
        <div>
          <label class="text-xs font-bold text-gray-500 block mb-1">Fecha Inicial</label>
          <input id="spa-rep-start" type="date" class="form-input text-sm py-1.5 px-3" value="${window.todayStr()}">
        </div>
        <div>
          <label class="text-xs font-bold text-gray-500 block mb-1">Fecha Final</label>
          <input id="spa-rep-end" type="date" class="form-input text-sm py-1.5 px-3" value="${window.todayStr()}">
        </div>
        <div class="self-end">
          <button id="btn-filter-spa-rep" class="btn btn-primary btn-sm">
            <i class="fas fa-filter mr-1"></i> Generar Reporte
          </button>
        </div>
      </div>
    </div>

    <div id="spa-rep-content" class="space-y-6">
      <div class="py-10 text-center text-gray-400"><i class="fas fa-chart-pie text-2xl mb-2 block"></i>Selecciona un rango de fechas y presiona "Generar Reporte".</div>
    </div>
  `;const r=document.getElementById("spa-rep-start"),e=document.getElementById("spa-rep-end"),i=document.getElementById("btn-filter-spa-rep"),d=document.getElementById("spa-rep-content"),b=async()=>{d.innerHTML='<div class="py-10 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Procesando datos de peluquería...</div>';const u=r.value,m=e.value;try{const[t,c]=await Promise.all([window.pb.listAll("third_parties",{filter:K("ESTILISTA"),sort:"name"}),window.pb.listAll("appointments",{filter:`start_time >= "${u} 00:00" && start_time <= "${m} 23:59"`,expand:"pet_id,client_id,stylist_id,service_id"}).catch(()=>[])]),l=c.filter(a=>a.pet_id);if(l.length===0){d.innerHTML='<div class="p-8 text-center bg-white rounded-xl border text-gray-500" style="border-color:#E5E7EB">No hay citas de mascotas en el rango seleccionado.</div>';return}const s=new Map;t.forEach(a=>{s.set(a.id,{name:a.name,pending:0,in_progress:0,completed:0,cancelled:0,totalRevenue:0})}),l.forEach(a=>{var w;const o=a.stylist_id;if(o&&s.has(o)){const g=s.get(o);g[a.status]=(g[a.status]||0)+1,a.status==="completed"&&(g.totalRevenue+=P((w=a.expand)==null?void 0:w.service_id))}}),d.innerHTML=`
        <div class="bg-white p-5 rounded-2xl border" style="border-color:#E5E7EB">
          <h4 class="font-bold text-base text-gray-800 mb-4 flex items-center gap-2">
            <i class="fas fa-dog text-blue-600"></i> Rendimiento por Groomer / Estilista
          </h4>
          <div class="overflow-x-auto">
            <table class="data-table w-full text-xs">
              <thead>
                <tr style="background:#F9FAFB">
                  <th>Groomer</th>
                  <th class="text-center">Programadas</th>
                  <th class="text-center">En Proceso</th>
                  <th class="text-center">Terminadas</th>
                  <th class="text-center">Canceladas</th>
                  <th class="text-right">Recaudo Estimado</th>
                </tr>
              </thead>
              <tbody>
                ${Array.from(s.values()).map(a=>`
                  <tr>
                    <td class="font-bold text-gray-800">${window.esc(a.name)}</td>
                    <td class="text-center">${a.pending}</td>
                    <td class="text-center">${a.in_progress}</td>
                    <td class="text-center text-green-700 font-bold">${a.completed}</td>
                    <td class="text-center text-red-600">${a.cancelled}</td>
                    <td class="text-right font-extrabold text-blue-700">${window.fmt(a.totalRevenue)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `}catch(t){d.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>Error: ${window.esc(t.message)}</div>`}};i.addEventListener("click",b),b()}window.renderSpa=ue;export{ue as renderSpa};
