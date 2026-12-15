const Q={DISPONIBLE:{label:"Disponible",badge:"badge-green"},ARRENDADO:{label:"Arrendado",badge:"badge-blue"},VENDIDO:{label:"Vendido",badge:"badge-gray"},MANTENIMIENTO:{label:"Mantenimiento",badge:"badge-orange"}},K={VIGENTE:{label:"Vigente",badge:"badge-green"},FINALIZADO:{label:"Finalizado",badge:"badge-gray"},SUSPENDIDO:{label:"Suspendido",badge:"badge-orange"}},H={draft:{label:"Borrador",badge:"badge-orange"},posted:{label:"Contabilizada",badge:"badge-green"},paid:{label:"Pagada",badge:"badge-blue"},voided:{label:"Anulada",badge:"badge-red"}},le=["CASA","APARTAMENTO","LOCAL","BODEGA","OFICINA","LOTE","OTRO"],j={PROGRAMADO:{label:"Programado",badge:"badge-purple"},EN_COTIZACION:{label:"En Cotización",badge:"badge-blue"},EN_EJECUCION:{label:"En Ejecución",badge:"badge-orange"},COMPLETADO:{label:"Completado",badge:"badge-green"},CANCELADO:{label:"Cancelado",badge:"badge-gray"}},X={PREVENTIVO:{label:"Preventivo",icon:"fa-shield-halved"},CORRECTIVO:{label:"Correctivo",icon:"fa-wrench"},LOCATIVO:{label:"Locativo / Pintura",icon:"fa-paint-roller"},ENTREGA_DESALOJO:{label:"Entrega / Desalojo",icon:"fa-door-open"}},q={CERT_TRADICION:{label:"Certificado Tradición y Libertad",icon:"fa-certificate",badge:"badge-blue"},ESCRITURA:{label:"Escritura Pública",icon:"fa-landmark",badge:"badge-purple"},CONTRATO_FIRMADO:{label:"Contrato de Arriendo Firmado",icon:"fa-file-signature",badge:"badge-green"},POLIZA_SEGURO:{label:"Póliza de Arrendamiento / Fianza",icon:"fa-shield-heart",badge:"badge-pink"},PAZ_Y_SALVO:{label:"Paz y Salvo de Administración",icon:"fa-circle-check",badge:"badge-teal"},RUT_CEDULA:{label:"Documentos Identidad / RUT",icon:"fa-id-card",badge:"badge-gray"},ACTA_ENTREGA:{label:"Acta de Inventario y Entrega",icon:"fa-clipboard-list",badge:"badge-orange"},RECIBO_SERVICIO:{label:"Recibo Servicios Públicos",icon:"fa-bolt",badge:"badge-yellow"},OTRO:{label:"Otro Soporte",icon:"fa-file-lines",badge:"badge-gray"}};function A(a,e,s,n,m){return`<div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
      <span style="font-size:11.5px;font-weight:600;color:#5B21B6;text-transform:uppercase;letter-spacing:0.04em">${a}</span>
      <div style="width:30px;height:30px;border-radius:8px;background:${n}15;display:flex;align-items:center;justify-content:center">
        <i class="${s}" style="color:${n};font-size:13px"></i>
      </div>
    </div>
    <p style="font-size:22px;font-weight:800;color:#2E1065;line-height:1.2;margin:0;font-variant-numeric:tabular-nums">${e}</p>
  </div>`}function U(a){var e,s;if((e=a==null?void 0:a.data)!=null&&e.data){const n=Object.entries(a.data.data).map(([m,t])=>`${m}: ${(t==null?void 0:t.message)||JSON.stringify(t)}`).join(", ");if(n)return`${a.message||"Error de validación"}: (${n})`}if((s=a==null?void 0:a.response)!=null&&s.data){const n=Object.entries(a.response.data).map(([m,t])=>`${m}: ${(t==null?void 0:t.message)||JSON.stringify(t)}`).join(", ");if(n)return`${a.message||"Error de validación"}: (${n})`}return(a==null?void 0:a.message)||"Error en la operación"}function V(a,e,s,n=""){const m=document.getElementById(a),t=document.getElementById(e),c=document.getElementById(s);!m||!t||!c||(m.addEventListener("keydown",p=>{p.key!=="Enter"&&p.key!=="Tab"&&(t.value="")}),m.addEventListener("input",window.debounce(async()=>{const p=m.value.trim();if(p.length<2){c.style.display="none";return}try{const l=await window.API.getTerceros({query:p});if(!l||!l.length){c.innerHTML='<div class="p-3 text-xs text-gray-400">Sin resultados</div>',c.style.display="block";return}const g=[...l].sort((b,i)=>{if(n){if(b.type===n&&i.type!==n)return-1;if(b.type!==n&&i.type===n)return 1}return 0});c.innerHTML=g.map(b=>`
        <div class="p-2 hover:bg-gray-100 cursor-pointer text-xs flex justify-between items-center" data-id="${b.id}" data-name="${window.esc(b.name)}">
          <div>
            <strong>${window.esc(b.name)}</strong>
            <span class="text-[10px] text-gray-500 block">NIT/CC: ${b.doc_number||"—"}</span>
          </div>
          <span class="badge ${b.type==="PROPIETARIO"?"badge-pink":"badge-gray"}">${b.type}</span>
        </div>
      `).join(""),c.style.display="block",c.querySelectorAll("[data-id]").forEach(b=>{b.addEventListener("click",()=>{const i=b.getAttribute("data-id")||"",r=b.getAttribute("data-name")||"";t.value=i,m.value=r,c.style.display="none"})})}catch(l){console.error("[GRAVY-INMO] Error en autocompletado de terceros:",l)}},200)),document.addEventListener("click",p=>{p.target!==m&&p.target!==c&&(c.style.display="none")}))}async function S(a,e){const s=document.getElementById(a);if(s)try{const n=await window.API.getAccounts(!0);let m=e;const t=n.some(p=>p.code===e);if(!t&&e){const p=n.find(l=>l.code&&l.code.startsWith(e));p&&(m=p.code)}const c=n.map(p=>`
      <option value="${p.code}" ${p.code===m?"selected":""}>
        ${p.code} - ${window.esc(p.name)}
      </option>
    `).join("");s.innerHTML=t||m?c:`<option value="">-- Seleccionar Cuenta PUC --</option>${c}`}catch(n){console.error(n)}}async function re(a){var s;a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-house-chimney-window mr-2" style="color:#EC4899"></i>Gestión de Inmuebles
        </h3>
        ${(window.gravyInfoTip||(()=>""))({title:"Gestión de Inmuebles",whatIs:"Inventario inmobiliario con ficha técnica, matrícula, canon y propietario.",purpose:"Centralizar propiedades disponibles o arrendadas para vincularlas a contratos y mantenimientos."})}
      </div>
      <div>
        <button class="btn btn-outline" id="btn-inmo-config-header" title="Configuración del Módulo Inmobiliario">
          <i class="fas fa-cog text-base mr-1.5"></i>Configuración
        </button>
      </div>
    </div>
    <div id="inmo-inmuebles-content"></div>`,(s=a.querySelector("#btn-inmo-config-header"))==null||s.addEventListener("click",()=>window.openInmoConfigModal());const e=a.querySelector("#inmo-inmuebles-content");await z(e)}async function de(a){a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-file-signature mr-2" style="color:#EC4899"></i>Contratos de Arrendamiento
        </h3>
        ${(window.gravyInfoTip||(()=>""))({title:"Contratos de Arrendamiento",normative:"Ley 820 de 2003 · Código de Comercio",whatIs:"Control de contratos entre propietario, inquilino e inmobiliaria.",purpose:"Automatizar facturación de cánones, comisiones de administración y liquidación a propietarios."})}
      </div>
    </div>
    <div id="inmo-contratos-content"></div>`;const e=a.querySelector("#inmo-contratos-content");await Z(e)}async function ce(a){a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-screwdriver-wrench mr-2" style="color:#EC4899"></i>Mantenimientos de Inmuebles
        </h3>
        ${(window.gravyInfoTip||(()=>""))({title:"Mantenimientos Inmobiliarios",whatIs:"Programación y control operativo de reparaciones locativas o preventivas.",purpose:"Asignar costos al propietario, inquilino o inmobiliaria y mantener trazabilidad."})}
      </div>
    </div>
    <div id="inmo-mantenimientos-content"></div>`;const e=a.querySelector("#inmo-mantenimientos-content");await J(e)}async function me(a){a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-folder-open mr-2" style="color:#EC4899"></i>Expedientes y Documentación
        </h3>
        <p class="text-sm" style="color:#6B7280">Gestión documental centralizada de inmuebles y contratos con control de vigencias.</p>
      </div>
    </div>
    <div id="inmo-expedientes-content"></div>`;const e=a.querySelector("#inmo-expedientes-content");await Y(e)}async function pe(a){var s;a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-file-invoice-dollar mr-2" style="color:#EC4899"></i>Liquidación de Arrendamiento
        </h3>
        <p class="text-sm" style="color:#6B7280">Procesar causación y liquidación mensual de cánones de arriendo.</p>
      </div>
      <div>
        <button class="btn btn-outline" id="btn-inmo-config" title="Configuración Contable">
          <i class="fas fa-cog text-base"></i>
        </button>
      </div>
    </div>
    <div id="inmo-liquidacion-content"></div>`,(s=document.getElementById("btn-inmo-config"))==null||s.addEventListener("click",()=>window.openInmoConfigModal());const e=a.querySelector("#inmo-liquidacion-content");await M(e)}async function J(a){var e,s,n,m;a.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando mantenimientos...</div>';try{const t=await window.API.getInmoMaintenances(),c=t.length,p=t.filter(r=>r.status==="PROGRAMADO"||r.status==="EN_COTIZACION"||r.status==="EN_EJECUCION").length,l=t.filter(r=>r.status==="COMPLETADO").length,g=t.reduce((r,d)=>r+(d.actual_cost||d.estimated_cost||0),0);a.innerHTML=`
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        ${A("Total Mantenimientos",c,"fas fa-screwdriver-wrench","#3B82F6","#EFF6FF")}
        ${A("En Curso / Programados",p,"fas fa-clock","#F59E0B","#FFFBEB")}
        ${A("Completados",l,"fas fa-check-double","#10B981","#ECFDF5")}
        ${A("Costo Total",window.fmt(g),"fas fa-receipt","#EC4899","#FDF2F8")}
      </div>

      <div class="bg-white rounded-2xl border p-4 mb-4 flex flex-wrap items-center gap-3 justify-between" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center gap-2 flex-1">
          <input id="mnt-search" class="form-input text-sm" placeholder="Buscar por código, título o inmueble..." style="max-width:280px">
          <select id="mnt-filter-status" class="form-input text-sm" style="max-width:180px">
            <option value="">Todos los Estados</option>
            ${Object.keys(j).map(r=>`<option value="${r}">${j[r].label}</option>`).join("")}
          </select>
          <select id="mnt-filter-charged" class="form-input text-sm" style="max-width:180px">
            <option value="">A cargo de: Todos</option>
            <option value="PROPIETARIO">Propietario</option>
            <option value="INQUILINO">Inquilino</option>
            <option value="INMOBILIARIA">Inmobiliaria</option>
          </select>
        </div>
        <button class="btn btn-primary" id="btn-add-mnt-inline">
          <i class="fas fa-plus mr-1"></i>Nuevo Mantenimiento
        </button>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table" id="table-mantenimientos">
            <thead>
              <tr>
                <th>Código</th>
                <th>Inmueble</th>
                <th>Título / Tipo</th>
                <th>Fecha Programada</th>
                <th>Técnico / Proveedor</th>
                <th class="text-right">Costo Est. / Real</th>
                <th>A Cargo De</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(r=>{var y,h;const d=(y=r.expand)==null?void 0:y.property_id,o=(h=r.expand)==null?void 0:h.provider_id,u=j[r.status]||{label:r.status,badge:"badge-gray"},v=X[r.type]||{label:r.type,icon:"fa-wrench"},w=r.charged_to==="PROPIETARIO"?"badge-pink":r.charged_to==="INQUILINO"?"badge-blue":"badge-purple";return`<tr data-id="${r.id}" data-status="${r.status}" data-charged="${r.charged_to}">
                  <td class="font-mono text-xs font-bold text-pink-600">${window.esc(r.code)}</td>
                  <td>
                    <span class="font-semibold text-gray-800">${window.esc((d==null?void 0:d.title)||"—")}</span>
                    ${d?`<br><span class="text-xs text-gray-400 font-mono">${window.esc(d.code)}</span>`:""}
                  </td>
                  <td>
                    <span class="font-medium text-gray-800">${window.esc(r.title)}</span>
                    <br><span class="text-[11px] text-gray-500"><i class="fas ${v.icon} mr-1 text-purple-600"></i>${v.label}</span>
                    ${r.attachments&&r.attachments.length?`<span class="badge badge-purple text-[10px] ml-1" title="${r.attachments.length} archivo(s) adjunto(s)"><i class="fas fa-paperclip mr-1"></i>${r.attachments.length}</span>`:""}
                  </td>
                  <td>${r.scheduled_date?`<span class="text-xs font-mono font-medium">${r.scheduled_date}</span>`:'<span class="text-gray-400 text-xs">Sin fecha</span>'}</td>
                  <td class="text-xs">${window.esc((o==null?void 0:o.name)||"No asignado")}</td>
                  <td class="text-right">
                    <span class="font-bold text-gray-800">${window.fmt(r.actual_cost||r.estimated_cost||0)}</span>
                    ${r.actual_cost>0&&r.estimated_cost>0?`<br><span class="text-[10px] text-gray-400">Est: ${window.fmt(r.estimated_cost)}</span>`:""}
                  </td>
                  <td><span class="badge ${w} text-[10px] uppercase font-bold">${r.charged_to}</span></td>
                  <td><span class="badge ${u.badge}">${u.label}</span></td>
                  <td>
                    <div class="flex items-center gap-1">
                      <button class="btn btn-outline btn-sm inmo-mnt-edit" data-id="${r.id}" title="Editar Mantenimiento"><i class="fas fa-pen text-xs"></i></button>
                      <button class="btn btn-outline btn-sm inmo-mnt-del text-red-500 hover:bg-red-50 border-red-200" data-id="${r.id}" title="Eliminar"><i class="fas fa-trash text-xs"></i></button>
                    </div>
                  </td>
                </tr>`}).join("")}
              ${t.length?"":'<tr><td colspan="9" class="text-center py-8 text-gray-400">No hay órdenes de mantenimiento registradas</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;const b=()=>{var u,v,w;const r=((u=document.getElementById("mnt-search"))==null?void 0:u.value.toLowerCase())||"",d=((v=document.getElementById("mnt-filter-status"))==null?void 0:v.value)||"",o=((w=document.getElementById("mnt-filter-charged"))==null?void 0:w.value)||"";document.querySelectorAll("#table-mantenimientos tbody tr").forEach(y=>{var I;const h=((I=y.textContent)==null?void 0:I.toLowerCase())||"",f=y.dataset.status||"",_=y.dataset.charged||"",$=h.includes(r),E=!d||f===d,x=!o||_===o;y.style.display=$&&E&&x?"":"none"})};(e=document.getElementById("mnt-search"))==null||e.addEventListener("input",b),(s=document.getElementById("mnt-filter-status"))==null||s.addEventListener("change",b),(n=document.getElementById("mnt-filter-charged"))==null||n.addEventListener("change",b),(m=document.getElementById("btn-add-mnt-inline"))==null||m.addEventListener("click",()=>W()),document.querySelectorAll(".inmo-mnt-edit").forEach(r=>{r.addEventListener("click",()=>W(r.dataset.id))}),document.querySelectorAll(".inmo-mnt-del").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.id||"";if(confirm("¿Deseas eliminar este registro de mantenimiento?"))try{await window.pb.delete("inmo_maintenance",d),window.showToast("Mantenimiento eliminado.","success"),J(a)}catch(o){window.showToast("Error al eliminar: "+o.message,"error")}})});const i=document.getElementById("table-mantenimientos");i&&window.makeTableSortable(i)}catch(t){a.innerHTML=`<div class="p-6 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${window.esc(t.message)}</div>`}}async function W(a=""){var t,c,p;let e={code:`MNT-${String(Date.now()).slice(-5)}`,property_id:"",contract_id:"",provider_id:"",title:"",type:"CORRECTIVO",status:"PROGRAMADO",scheduled_date:window.todayStr(),completed_date:"",estimated_cost:0,actual_cost:0,charged_to:"PROPIETARIO",is_deducted:!1,description:"",attachments:[]},s="",n=[],m=[];try{[n,m]=await Promise.all([window.API.getInmoProperties(!1),window.API.getInmoContracts(!1,"ALL")])}catch(l){console.error(l)}if(a)try{const l=await window.pb.get("inmo_maintenance",a,{expand:"provider_id,property_id"});e={...e,...l},s=((c=(t=l.expand)==null?void 0:t.provider_id)==null?void 0:c.name)||""}catch(l){window.showToast("Error al cargar mantenimiento: "+l.message,"error");return}window.openModal(a?"Editar Mantenimiento":"Programar Mantenimiento",`<div class="space-y-4 text-sm" style="text-align: left; max-height: 75vh; overflow-y: auto; padding-right: 4px;">
      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Código Único <span class="text-red-500">*</span></label>
          <input id="mnt-code" class="form-input" value="${window.esc(e.code)}" ${a?"disabled":""}>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Inmueble <span class="text-red-500">*</span></label>
          <select id="mnt-property" class="form-input">
            <option value="">Selecciona inmueble...</option>
            ${n.map(l=>`<option value="${l.id}" ${e.property_id===l.id?"selected":""}>${l.code} - ${window.esc(l.title)}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Título del Trabajo <span class="text-red-500">*</span></label>
          <input id="mnt-title" class="form-input" placeholder="Ej: Reparación fuga de tubería en cocina" value="${window.esc(e.title)}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Tipo de Mantenimiento</label>
          <select id="mnt-type" class="form-input">
            ${Object.keys(X).map(l=>`<option value="${l}" ${e.type===l?"selected":""}>${X[l].label}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Estado</label>
          <select id="mnt-status" class="form-input">
            ${Object.keys(j).map(l=>`<option value="${l}" ${e.status===l?"selected":""}>${j[l].label}</option>`).join("")}
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">A Cargo De <span class="text-red-500">*</span></label>
          <select id="mnt-charged" class="form-input">
            <option value="PROPIETARIO" ${e.charged_to==="PROPIETARIO"?"selected":""}>Propietario (Deducir de arriendo)</option>
            <option value="INQUILINO" ${e.charged_to==="INQUILINO"?"selected":""}>Inquilino (Cobro en factura)</option>
            <option value="INMOBILIARIA" ${e.charged_to==="INMOBILIARIA"?"selected":""}>Inmobiliaria (Gasto propio)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Contrato Asociado</label>
          <select id="mnt-contract" class="form-input">
            <option value="">(Ninguno / Desocupado)</option>
            ${m.map(l=>{var g,b;return`<option value="${l.id}" ${e.contract_id===l.id?"selected":""}>${l.number} (${window.esc(((b=(g=l.expand)==null?void 0:g.tenant_id)==null?void 0:b.name)||"Inquilino")})</option>`}).join("")}
          </select>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Fecha Programada</label>
          <input id="mnt-sched-date" type="date" class="form-input" value="${e.scheduled_date||""}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Fecha Culminación</label>
          <input id="mnt-comp-date" type="date" class="form-input" value="${e.completed_date||""}">
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Presupuesto Estimado ($)</label>
          <input id="mnt-est-cost" type="number" class="form-input" value="${e.estimated_cost||0}" min="0">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Costo Real Final ($)</label>
          <input id="mnt-act-cost" type="number" class="form-input" value="${e.actual_cost||0}" min="0">
        </div>
      </div>

      <div class="form-group mb-0 relative">
        <label class="form-label">Técnico / Proveedor Contratista</label>
        <input id="mnt-provider-search" class="form-input" autocomplete="off" placeholder="Buscar por NIT o nombre del técnico/proveedor..." value="${window.esc(s)}">
        <input id="mnt-provider-id" type="hidden" value="${window.esc(e.provider_id||"")}">
        <div id="mnt-provider-results" class="absolute left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg mt-1 max-h-40 overflow-y-auto hidden z-50"></div>
      </div>

      <div class="form-group mb-0">
        <label class="form-label">Descripción de Trabajos y Novedades</label>
        <textarea id="mnt-desc" class="form-input" rows="3" placeholder="Detalles de la falla, materiales requeridos, alcance...">${window.esc(e.description||"")}</textarea>
      </div>

      <div class="form-group mb-0">
        <label class="form-label">Adjuntar Evidencias / Cotización (Fotos, Facturas, PDF)</label>
        <input id="mnt-file-input" type="file" multiple class="form-input text-xs" accept="image/*,.pdf">
        ${e.attachments&&e.attachments.length?`
          <div class="mt-2 p-2.5 rounded-xl bg-gray-50 border border-gray-100 text-xs space-y-1">
            <span class="font-bold text-gray-700 block">Archivos adjuntos actuales:</span>
            <div class="flex flex-wrap gap-2">
              ${e.attachments.map(l=>`<a href="${`${window.PB_URL}/api/files/inmo_maintenance/${e.id}/${l}${window.pb.authToken?"?token="+window.pb.authToken:""}`}" target="_blank" class="badge badge-blue text-[11px] hover:underline flex items-center gap-1">
                  <i class="fas fa-paperclip"></i> ${window.esc(l)}
                </a>`).join("")}
            </div>
          </div>
        `:""}
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="mnt-save-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`),V("mnt-provider-search","mnt-provider-id","mnt-provider-results","PROVEEDOR"),(p=document.getElementById("mnt-save-btn"))==null||p.addEventListener("click",async()=>{var E;const l=document.getElementById("mnt-code").value.trim(),g=document.getElementById("mnt-property").value,b=document.getElementById("mnt-title").value.trim(),i=document.getElementById("mnt-type").value,r=document.getElementById("mnt-status").value,d=document.getElementById("mnt-charged").value,o=document.getElementById("mnt-contract").value||null,u=document.getElementById("mnt-sched-date").value,v=document.getElementById("mnt-comp-date").value,w=parseFloat(document.getElementById("mnt-est-cost").value)||0,y=parseFloat(document.getElementById("mnt-act-cost").value)||0,h=document.getElementById("mnt-provider-id").value||null,f=document.getElementById("mnt-desc").value.trim(),_=document.getElementById("mnt-file-input");if(!l||!g||!b){window.showToast("Código, inmueble y título son obligatorios.","warning");return}const $=document.getElementById("mnt-save-btn");$.disabled=!0,$.textContent="Guardando...";try{const x=new FormData;if(x.append("code",l),x.append("property_id",g),x.append("title",b),x.append("type",i),x.append("status",r),x.append("charged_to",d),o&&x.append("contract_id",o),u&&x.append("scheduled_date",u),v&&x.append("completed_date",v),x.append("estimated_cost",String(w)),x.append("actual_cost",String(y)),h&&x.append("provider_id",h),x.append("description",f),(E=_==null?void 0:_.files)!=null&&E.length)for(let C=0;C<_.files.length;C++)x.append("attachments",_.files[C]);a?(await window.pb.update("inmo_maintenance",a,x),window.showToast("Mantenimiento actualizado.","success")):(await window.pb.create("inmo_maintenance",x),window.showToast("Mantenimiento programado exitosamente.","success")),window.closeModal();const I=document.getElementById("inmo-mantenimientos-content")||(window.getActivePane?window.getActivePane():null);I&&J(I)}catch(x){console.error(x),window.showToast(U(x),"error"),$.disabled=!1,$.innerHTML='<i class="fas fa-save mr-1"></i>Guardar'}})}async function Y(a){var e,s,n,m;a.innerHTML='<div class="p-6 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando expedientes...</div>';try{const[t,c]=await Promise.all([window.API.getInmoDocuments(),window.API.getInmoProperties(!1)]),p=window.todayStr(),l=t.length,g=t.filter(o=>o.category==="POLIZA_SEGURO").length,b=t.filter(o=>o.category==="CERT_TRADICION"||o.category==="ESCRITURA").length,i=t.filter(o=>o.expiration_date?Math.ceil((new Date(o.expiration_date).getTime()-new Date(p).getTime())/(1e3*60*60*24))<=30:!1).length;a.innerHTML=`
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        ${A("Total Expedientes",l,"fas fa-folder-open","#3B82F6","#EFF6FF")}
        ${A("Pólizas & Seguros",g,"fas fa-shield-heart","#EC4899","#FDF2F8")}
        ${A("Títulos & Certificados",b,"fas fa-certificate","#8B5CF6","#F5F3FF")}
        ${A("Por Vencer / Vencidos",i,"fas fa-triangle-exclamation",i>0?"#EF4444":"#10B981",i>0?"#FEF2F2":"#ECFDF5")}
      </div>

      <div class="bg-white rounded-2xl border p-4 mb-4 flex flex-wrap items-center gap-3 justify-between" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center gap-2 flex-1">
          <input id="doc-search" class="form-input text-sm" placeholder="Buscar documento o inmueble..." style="max-width:280px">
          <select id="doc-filter-cat" class="form-input text-sm" style="max-width:220px">
            <option value="">Todas las Categorías</option>
            ${Object.keys(q).map(o=>`<option value="${o}">${q[o].label}</option>`).join("")}
          </select>
          <select id="doc-filter-prop" class="form-input text-sm" style="max-width:220px">
            <option value="">Todos los Inmuebles</option>
            ${c.map(o=>`<option value="${o.id}">${o.code} - ${window.esc(o.title)}</option>`).join("")}
          </select>
        </div>
        <button class="btn btn-primary" id="btn-add-doc-inline">
          <i class="fas fa-cloud-arrow-up mr-1"></i>Subir Documento
        </button>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table" id="table-expedientes">
            <thead>
              <tr>
                <th>Documento</th>
                <th>Categoría</th>
                <th>Inmueble / Contrato</th>
                <th>Vigencia</th>
                <th>Archivo</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(o=>{var h;const u=(h=o.expand)==null?void 0:h.property_id,v=q[o.category]||{label:o.category,icon:"fa-file-lines",badge:"badge-gray"};let w='<span class="badge badge-gray text-xs">Sin Vencimiento</span>';if(o.expiration_date){const f=Math.ceil((new Date(o.expiration_date).getTime()-new Date(p).getTime())/864e5);f<0?w=`<span class="badge badge-red font-bold text-xs"><i class="fas fa-triangle-exclamation mr-1"></i>Vencido (${o.expiration_date})</span>`:f<=30?w=`<span class="badge badge-orange font-bold text-xs"><i class="fas fa-clock mr-1"></i>Vence en ${f} d (${o.expiration_date})</span>`:w=`<span class="badge badge-green font-semibold text-xs"><i class="fas fa-circle-check mr-1"></i>Vigente (${o.expiration_date})</span>`}const y=o.file?`${window.PB_URL}/api/files/inmo_documents/${o.id}/${o.file}${window.pb.authToken?"?token="+window.pb.authToken:""}`:"";return`<tr data-id="${o.id}" data-cat="${o.category}" data-prop="${o.property_id||""}">
                  <td>
                    <div class="flex items-center gap-2.5">
                      <div class="w-8 h-8 rounded-lg bg-pink-50 text-pink-600 flex items-center justify-center shrink-0">
                        <i class="fas ${v.icon} text-sm"></i>
                      </div>
                      <div>
                        <span class="font-semibold text-gray-800 text-sm">${window.esc(o.title)}</span>
                        ${o.notes?`<p class="text-xs text-gray-400 mt-0.5 line-clamp-1">${window.esc(o.notes)}</p>`:""}
                      </div>
                    </div>
                  </td>
                  <td><span class="badge ${v.badge} text-xs">${v.label}</span></td>
                  <td>
                    <span class="font-medium text-gray-800 text-xs">${u?window.esc(u.title):'<span class="text-gray-400">General / Global</span>'}</span>
                    ${u?`<br><span class="text-[10px] text-gray-400 font-mono">${window.esc(u.code)}</span>`:""}
                  </td>
                  <td>${w}</td>
                  <td>
                    ${y?`
                      <a href="${y}" target="_blank" class="btn btn-outline btn-xs text-blue-600 border-blue-200 hover:bg-blue-50 inline-flex items-center gap-1 font-semibold">
                        <i class="fas fa-arrow-down mr-1"></i>Ver / Descargar
                      </a>
                    `:'<span class="text-gray-400 text-xs">Sin archivo</span>'}
                  </td>
                  <td>
                    <div class="flex items-center gap-1">
                      <button class="btn btn-outline btn-sm inmo-doc-edit" data-id="${o.id}" title="Editar"><i class="fas fa-pen text-xs"></i></button>
                      <button class="btn btn-outline btn-sm inmo-doc-del text-red-500 hover:bg-red-50 border-red-200" data-id="${o.id}" title="Eliminar"><i class="fas fa-trash text-xs"></i></button>
                    </div>
                  </td>
                </tr>`}).join("")}
              ${t.length?"":'<tr><td colspan="6" class="text-center py-8 text-gray-400">No hay documentos cargados en el repositorio</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;const r=()=>{var w,y,h;const o=((w=document.getElementById("doc-search"))==null?void 0:w.value.toLowerCase())||"",u=((y=document.getElementById("doc-filter-cat"))==null?void 0:y.value)||"",v=((h=document.getElementById("doc-filter-prop"))==null?void 0:h.value)||"";document.querySelectorAll("#table-expedientes tbody tr").forEach(f=>{var B;const _=((B=f.textContent)==null?void 0:B.toLowerCase())||"",$=f.dataset.cat||"",E=f.dataset.prop||"",x=_.includes(o),I=!u||$===u,C=!v||E===v;f.style.display=x&&I&&C?"":"none"})};(e=document.getElementById("doc-search"))==null||e.addEventListener("input",r),(s=document.getElementById("doc-filter-cat"))==null||s.addEventListener("change",r),(n=document.getElementById("doc-filter-prop"))==null||n.addEventListener("change",r),(m=document.getElementById("btn-add-doc-inline"))==null||m.addEventListener("click",()=>ee()),document.querySelectorAll(".inmo-doc-edit").forEach(o=>{o.addEventListener("click",()=>ee(o.dataset.id))}),document.querySelectorAll(".inmo-doc-del").forEach(o=>{o.addEventListener("click",async()=>{const u=o.dataset.id||"";if(confirm("¿Deseas eliminar este documento del expediente?"))try{await window.pb.delete("inmo_documents",u),window.showToast("Documento eliminado.","success"),Y(a)}catch(v){window.showToast("Error al eliminar: "+v.message,"error")}})});const d=document.getElementById("table-expedientes");d&&window.makeTableSortable(d)}catch(t){a.innerHTML=`<div class="p-6 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${window.esc(t.message)}</div>`}}async function ee(a=""){var m;let e={title:"",category:"CERT_TRADICION",property_id:"",contract_id:"",expiration_date:"",notes:"",file:""},s=[],n=[];try{[s,n]=await Promise.all([window.API.getInmoProperties(!1),window.API.getInmoContracts(!1,"ALL")])}catch(t){console.error(t)}if(a)try{const t=await window.pb.get("inmo_documents",a);e={...e,...t}}catch(t){window.showToast("Error al cargar documento: "+t.message,"error");return}window.openModal(a?"Editar Expediente Documental":"Subir Documento al Expediente",`<div class="space-y-4 text-sm" style="text-align: left; max-height: 75vh; overflow-y: auto; padding-right: 4px;">
      <div class="form-group mb-0">
        <label class="form-label">Título del Documento <span class="text-red-500">*</span></label>
        <input id="doc-title" class="form-input" placeholder="Ej: Certificado Tradición y Libertad Julio 2026" value="${window.esc(e.title)}">
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Categoría <span class="text-red-500">*</span></label>
          <select id="doc-category" class="form-input">
            ${Object.keys(q).map(t=>`<option value="${t}" ${e.category===t?"selected":""}>${q[t].label}</option>`).join("")}
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Fecha de Vencimiento (Opcional)</label>
          <input id="doc-exp-date" type="date" class="form-input" value="${e.expiration_date||""}">
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Inmueble Asociado</label>
          <select id="doc-property" class="form-input">
            <option value="">(Ninguno / Documento Global)</option>
            ${s.map(t=>`<option value="${t.id}" ${e.property_id===t.id?"selected":""}>${t.code} - ${window.esc(t.title)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Contrato Asociado</label>
          <select id="doc-contract" class="form-input">
            <option value="">(Ninguno)</option>
            ${n.map(t=>{var c,p;return`<option value="${t.id}" ${e.contract_id===t.id?"selected":""}>${t.number} (${window.esc(((p=(c=t.expand)==null?void 0:c.tenant_id)==null?void 0:p.name)||"Inquilino")})</option>`}).join("")}
          </select>
        </div>
      </div>

      <div class="form-group mb-0">
        <label class="form-label">Archivo Adjunto ${a?"":'<span class="text-red-500">*</span>'}</label>
        <input id="doc-file-input" type="file" class="form-input text-xs" accept=".pdf,image/*,.zip">
        ${e.file?`<span class="text-xs text-gray-400 mt-1 block">Archivo actual: <strong>${e.file}</strong> (dejar vacío si no deseas reemplazarlo)</span>`:""}
      </div>

      <div class="form-group mb-0">
        <label class="form-label">Notas u Observaciones</label>
        <textarea id="doc-notes" class="form-input" rows="2" placeholder="Observaciones adicionales sobre este documento...">${window.esc(e.notes||"")}</textarea>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="doc-save-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`),(m=document.getElementById("doc-save-btn"))==null||m.addEventListener("click",async()=>{const t=document.getElementById("doc-title").value.trim(),c=document.getElementById("doc-category").value,p=document.getElementById("doc-property").value||null,l=document.getElementById("doc-contract").value||null,g=document.getElementById("doc-exp-date").value,b=document.getElementById("doc-notes").value.trim(),i=document.getElementById("doc-file-input");if(!t){window.showToast("El título del documento es obligatorio.","warning");return}if(!a&&(!i.files||!i.files.length)){window.showToast("Debes seleccionar un archivo para subir.","warning");return}const r=document.getElementById("doc-save-btn");r.disabled=!0,r.textContent="Subiendo...";try{const d=new FormData;d.append("title",t),d.append("category",c),p&&d.append("property_id",p),l&&d.append("contract_id",l),g&&d.append("expiration_date",g),d.append("notes",b),i.files&&i.files.length&&d.append("file",i.files[0]),a?(await window.pb.update("inmo_documents",a,d),window.showToast("Documento actualizado exitosamente.","success")):(await window.pb.create("inmo_documents",d),window.showToast("Documento subido al expediente exitosamente.","success")),window.closeModal();const o=document.getElementById("inmo-expedientes-content")||(window.getActivePane?window.getActivePane():null);o&&Y(o)}catch(d){console.error(d),window.showToast(U(d),"error"),r.disabled=!1,r.innerHTML='<i class="fas fa-save mr-1"></i>Guardar'}})}async function z(a){var e,s;a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando inmuebles...</div>';try{const[n,m,t]=await Promise.all([window.API.getInmoProperties(!1),window.API.getInmoContracts(!1),window.API.getInmoInvoices({perPage:100})]),c=m.filter(o=>o.status==="VIGENTE"&&o.active).length,p=n.length,l=typeof window.currentPeriod=="function"?window.currentPeriod():new Date().toISOString().slice(0,7),b=(t.items||[]).filter(o=>o.period===l&&o.status==="posted").reduce((o,u)=>o+(u.commission_amount||0),0),r=(t.items||[]).filter(o=>o.status==="posted").reduce((o,u)=>o+(u.total||0),0);a.innerHTML=`
      <!-- Tarjetas KPI Unificadas -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        ${A("Total Inmuebles",p,"fas fa-building","#3B82F6","#EFF6FF")}
        ${A("Contratos Activos",c,"fas fa-file-signature","#10B981","#ECFDF5")}
        ${A("Comisiones del Mes",window.fmt(b),"fas fa-percent","#EC4899","#FDF2F8")}
        ${A("Cartera Pendiente",window.fmt(r),"fas fa-wallet","#F59E0B","#FFFBEB")}
      </div>

      <div class="bg-white rounded-2xl border p-4 mb-4 flex flex-wrap items-center gap-3 justify-between" style="border-color:#F0F0F0">
        <input id="inmo-search" class="form-input text-sm" placeholder="Buscar inmueble por código o nombre..." style="max-width:300px">
        <button class="btn btn-primary" id="btn-new-inmueble">
          <i class="fas fa-plus mr-1"></i>Nuevo Inmueble
        </button>
      </div>
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table" id="table-inmuebles">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Tipo</th>
                <th>Ciudad</th>
                <th>Propietario</th>
                <th class="text-right">Alquiler Ref.</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${n.map(o=>{var w;const u=(w=o.expand)==null?void 0:w.owner_id,v=Q[o.status]||{label:o.status,badge:"badge-gray"};return`<tr data-id="${o.id}">
                  <td class="font-mono text-xs font-bold">${window.esc(o.code)}</td>
                  <td>
                    <span class="font-semibold text-gray-800">${window.esc(o.title)}</span>
                    <br><span class="text-xs text-gray-400">${window.esc(o.address||"")}</span>
                  </td>
                  <td><span class="text-xs font-medium">${o.type}</span></td>
                  <td>${window.esc(o.city||"—")}</td>
                  <td class="text-sm">${window.esc((u==null?void 0:u.name)||"—")}</td>
                  <td class="text-right font-semibold">${window.fmt(o.rental_price||0)}</td>
                  <td><span class="badge ${v.badge}">${v.label}</span></td>
                  <td>
                    <div class="flex items-center gap-1">
                      <button class="btn btn-outline btn-sm inmo-edit-btn" data-id="${o.id}" title="Editar Inmueble"><i class="fas fa-pen text-xs"></i></button>
                      <button class="btn btn-outline btn-sm inmo-history-btn text-purple-600 border-purple-200 hover:bg-purple-50" data-id="${o.id}" title="Ver Historial"><i class="fas fa-clock text-xs"></i></button>
                      ${(o.sale_price||0)>1?`<button class="btn btn-outline btn-sm inmo-sell-btn text-emerald-600 border-emerald-200 hover:bg-emerald-50" data-id="${o.id}" title="Vender / Facturar"><i class="fas fa-receipt text-xs"></i></button>`:""}
                      <button class="btn btn-outline btn-sm inmo-del-btn text-red-500 hover:bg-red-50 border-red-200" data-id="${o.id}" title="Eliminar Inmueble"><i class="fas fa-trash text-xs"></i></button>
                    </div>
                  </td>
                </tr>`}).join("")}
              ${n.length?"":'<tr><td colspan="8" class="text-center py-8 text-gray-400">No hay inmuebles registrados</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`,(e=document.getElementById("inmo-search"))==null||e.addEventListener("input",()=>{const o=document.getElementById("inmo-search").value.toLowerCase();document.querySelectorAll("#table-inmuebles tbody tr").forEach(u=>{var w;const v=((w=u.textContent)==null?void 0:w.toLowerCase())||"";u.style.display=v.includes(o)?"":"none"})}),(s=document.getElementById("btn-new-inmueble"))==null||s.addEventListener("click",()=>se()),document.querySelectorAll(".inmo-edit-btn").forEach(o=>{o.addEventListener("click",()=>se(o.dataset.id))}),document.querySelectorAll(".inmo-history-btn").forEach(o=>{o.addEventListener("click",()=>window.openPropertyHistoryModal(o.dataset.id))}),document.querySelectorAll(".inmo-sell-btn").forEach(o=>{o.addEventListener("click",()=>{const u=o.dataset.id||"";window.openPropertySellModal(u,a)})}),document.querySelectorAll(".inmo-del-btn").forEach(o=>{o.addEventListener("click",async()=>{const u=o.dataset.id||"";if(confirm("¿Deseas eliminar este inmueble? Solo se eliminará si no tiene contratos o dependencias activas."))try{if((await window.pb.listAll("inmo_contracts",{filter:`property_id="${u}"`}).catch(()=>[])).length){window.showToast("No se puede eliminar el inmueble porque tiene contratos vinculados. Puedes editarlo y desactivarlo.","warning");return}await window.pb.delete("inmo_properties",u),window.showToast("Inmueble eliminado exitosamente.","success"),z(a)}catch(v){window.showToast(v.message,"error")}})});const d=document.getElementById("table-inmuebles");d&&window.makeTableSortable(d)}catch(n){a.innerHTML=`<div class="p-6 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${window.esc(n.message)}</div>`}}async function se(a=""){var n,m,t;let e={code:"",title:"",type:"APARTAMENTO",address:"",city:"",owner_id:"",rental_price:0,sale_price:0,commission_rate:0,status:"DISPONIBLE",notes:"",active:!0,neighborhood:"",social_stratum:3,area_sqm:0,rooms:0,bathrooms:0,parking_spaces:0,admon_price:0,year_built:new Date().getFullYear(),has_elevator:!1,has_pool:!1,has_gym:!1,has_balcony:!1,has_storage:!1,pet_friendly:!1},s="";if(a)try{const c=await window.pb.get("inmo_properties",a,{expand:"owner_id"});e={...e,...c},s=((m=(n=c.expand)==null?void 0:n.owner_id)==null?void 0:m.name)||""}catch(c){window.showToast("Error al cargar inmueble: "+c.message,"error");return}window.openModal(a?"Editar Inmueble":"Nuevo Inmueble",`<div class="space-y-4 text-sm" style="text-align: left; max-height: 75vh; overflow-y: auto; padding-right: 4px;">
      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Código Único <span class="text-red-500">*</span></label>
          <input id="inmo-code" class="form-input" value="${window.esc(e.code)}" placeholder="Ej: APTO-101" ${a?"disabled":""}>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Título/Nombre <span class="text-red-500">*</span></label>
          <input id="inmo-title" class="form-input" value="${window.esc(e.title)}" placeholder="Ej: Apartamento 101 Edificio Central">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Tipo de Inmueble</label>
          <select id="inmo-type" class="form-input">
            ${le.map(c=>`<option value="${c}" ${e.type===c?"selected":""}>${c}</option>`).join("")}
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Estado</label>
          <select id="inmo-status" class="form-input">
            ${Object.keys(Q).map(c=>`<option value="${c}" ${e.status===c?"selected":""}>${Q[c].label}</option>`).join("")}
          </select>
        </div>
      </div>
      
      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Dirección</label>
          <input id="inmo-address" class="form-input" value="${window.esc(e.address)}" placeholder="Ej: Calle 45 # 10-20">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Ciudad</label>
          <input id="inmo-city" class="form-input" value="${window.esc(e.city)}" placeholder="Ej: Bogotá">
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Barrio</label>
          <input id="inmo-neighborhood" class="form-input" value="${window.esc(e.neighborhood||"")}" placeholder="Ej: Chicó Reservado">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Estrato Social</label>
          <select id="inmo-social-stratum" class="form-input">
            ${[1,2,3,4,5,6].map(c=>`<option value="${c}" ${Number(e.social_stratum)===c?"selected":""}>Estrato ${c}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="grid grid-cols-4 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Área (m²)</label>
          <input id="inmo-area" type="number" class="form-input" value="${e.area_sqm||0}" min="0">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Habitaciones</label>
          <input id="inmo-rooms" type="number" class="form-input" value="${e.rooms||0}" min="0">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Baños</label>
          <input id="inmo-bathrooms" type="number" class="form-input" value="${e.bathrooms||0}" min="0">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Parqueaderos</label>
          <input id="inmo-parking" type="number" class="form-input" value="${e.parking_spaces||0}" min="0">
        </div>
      </div>

      <div class="form-group mb-0 relative">
        <label class="form-label">Propietario (Tercero) <span class="text-red-500">*</span></label>
        <input id="inmo-owner-search" class="form-input" autocomplete="off" placeholder="Buscar por NIT o nombre..." value="${window.esc(s)}">
        <input id="inmo-owner-id" type="hidden" value="${window.esc(e.owner_id)}">
        <div id="inmo-owner-results" class="absolute left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg mt-1 max-h-40 overflow-y-auto hidden z-50"></div>
      </div>

      <div class="grid grid-cols-3 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Canon Alquiler Ref.</label>
          <input id="inmo-rent" type="number" class="form-input" value="${e.rental_price}" min="0">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Precio Venta Ref.</label>
          <input id="inmo-sale" type="number" class="form-input" value="${e.sale_price}" min="0">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">% Comisión Admin</label>
          <input id="inmo-rate" type="number" class="form-input" value="${e.commission_rate}" min="0" max="100" step="0.5">
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Administración ($)</label>
          <input id="inmo-admon-price" type="number" class="form-input" value="${e.admon_price||0}" min="0">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Año Construcción</label>
          <input id="inmo-year-built" type="number" class="form-input" value="${e.year_built||new Date().getFullYear()}" min="1800">
        </div>
      </div>

      <div class="p-3.5 rounded-xl border border-gray-100 bg-gray-50/50 space-y-2">
        <span class="text-xs text-gray-500 font-bold block mb-1">Características y Comodidades</span>
        <div class="grid grid-cols-3 gap-2">
          <div class="flex items-center gap-1.5">
            <input id="inmo-has-elevator" type="checkbox" ${e.has_elevator?"checked":""} class="w-4 h-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500">
            <label for="inmo-has-elevator" class="text-xs font-semibold text-gray-700 select-none cursor-pointer">Ascensor</label>
          </div>
          <div class="flex items-center gap-1.5">
            <input id="inmo-has-pool" type="checkbox" ${e.has_pool?"checked":""} class="w-4 h-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500">
            <label for="inmo-has-pool" class="text-xs font-semibold text-gray-700 select-none cursor-pointer">Piscina</label>
          </div>
          <div class="flex items-center gap-1.5">
            <input id="inmo-has-gym" type="checkbox" ${e.has_gym?"checked":""} class="w-4 h-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500">
            <label for="inmo-has-gym" class="text-xs font-semibold text-gray-700 select-none cursor-pointer">Gimnasio</label>
          </div>
          <div class="flex items-center gap-1.5">
            <input id="inmo-has-balcony" type="checkbox" ${e.has_balcony?"checked":""} class="w-4 h-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500">
            <label for="inmo-has-balcony" class="text-xs font-semibold text-gray-700 select-none cursor-pointer">Balcón/Terraza</label>
          </div>
          <div class="flex items-center gap-1.5">
            <input id="inmo-has-storage" type="checkbox" ${e.has_storage?"checked":""} class="w-4 h-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500">
            <label for="inmo-has-storage" class="text-xs font-semibold text-gray-700 select-none cursor-pointer">Depósito</label>
          </div>
          <div class="flex items-center gap-1.5">
            <input id="inmo-pet-friendly" type="checkbox" ${e.pet_friendly?"checked":""} class="w-4 h-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500">
            <label for="inmo-pet-friendly" class="text-xs font-semibold text-gray-700 select-none cursor-pointer">Mascotas OK</label>
          </div>
        </div>
      </div>

      <div class="form-group mb-0">
        <label class="form-label">Notas Adicionales</label>
        <textarea id="inmo-notes" class="form-input" rows="2" placeholder="Observaciones...">${window.esc(e.notes)}</textarea>
      </div>
      <div class="flex items-center gap-2">
        <input id="inmo-active" type="checkbox" ${e.active?"checked":""}>
        <label for="inmo-active" class="text-sm font-semibold select-none cursor-pointer">Inmueble Activo</label>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="inmo-save-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`),V("inmo-owner-search","inmo-owner-id","inmo-owner-results","PROPIETARIO"),(t=document.getElementById("inmo-save-btn"))==null||t.addEventListener("click",async()=>{const c=document.getElementById("inmo-code").value.trim(),p=document.getElementById("inmo-title").value.trim(),l=document.getElementById("inmo-type").value,g=document.getElementById("inmo-status").value,b=document.getElementById("inmo-address").value.trim(),i=document.getElementById("inmo-city").value.trim(),r=document.getElementById("inmo-owner-id").value,d=Math.max(0,parseFloat(document.getElementById("inmo-rent").value)||0),o=Math.max(0,parseFloat(document.getElementById("inmo-sale").value)||0),u=parseFloat(document.getElementById("inmo-rate").value),v=isNaN(u)?0:Math.min(100,Math.max(0,u)),w=document.getElementById("inmo-notes").value.trim(),y=document.getElementById("inmo-active").checked,h=document.getElementById("inmo-neighborhood").value.trim(),f=parseInt(document.getElementById("inmo-social-stratum").value)||3,_=Math.min(6,Math.max(1,f)),$=Math.max(0,parseFloat(document.getElementById("inmo-area").value)||0),E=Math.max(0,parseInt(document.getElementById("inmo-rooms").value)||0),x=Math.max(0,parseInt(document.getElementById("inmo-bathrooms").value)||0),I=Math.max(0,parseInt(document.getElementById("inmo-parking").value)||0),C=Math.max(0,parseFloat(document.getElementById("inmo-admon-price").value)||0),B=document.getElementById("inmo-year-built").value,T=parseInt(B),P=!isNaN(T)&&T>=1800?T:new Date().getFullYear(),k=document.getElementById("inmo-has-elevator").checked,D=document.getElementById("inmo-has-pool").checked,F=document.getElementById("inmo-has-gym").checked,N=document.getElementById("inmo-has-balcony").checked,L=document.getElementById("inmo-has-storage").checked,O=document.getElementById("inmo-pet-friendly").checked;if(!c||!p||!r){window.showToast("Código, título y propietario son obligatorios.","warning");return}const ne={code:c,title:p,type:l,status:g,address:b,city:i,owner_id:r,rental_price:d,sale_price:o,commission_rate:v,notes:w,active:y,neighborhood:h,social_stratum:_,area_sqm:$,rooms:E,bathrooms:x,parking_spaces:I,admon_price:C,year_built:P,has_elevator:k,has_pool:D,has_gym:F,has_balcony:N,has_storage:L,pet_friendly:O},G=document.getElementById("inmo-save-btn");G.disabled=!0,G.textContent="Guardando...";try{a?(await window.pb.update("inmo_properties",a,ne),window.showToast("Inmueble actualizado exitosamente.","success")):(await window.pb.create("inmo_properties",ne),window.showToast("Inmueble creado exitosamente.","success")),window.closeModal();const R=document.getElementById("inmo-tab-content")||document.getElementById("inmo-inmuebles-content")||(window.getTabPane?window.getTabPane("inmobiliarias"):null)||(window.getActivePane?window.getActivePane():null);R&&z(R)}catch(R){console.error("[GRAVY-INMO] Error al guardar inmueble:",R),window.showToast(U(R),"error"),G.disabled=!1,G.innerHTML='<i class="fas fa-save mr-1"></i>Guardar'}})}window.openPropertyHistoryModal=async function(a){var e,s;try{const[n,m,t,c]=await Promise.all([window.pb.get("inmo_properties",a,{expand:"owner_id"}),window.pb.listAll("inmo_contracts",{filter:`property_id="${a}"`,sort:"-id",expand:"tenant_id"}),window.pb.listAll("inmo_property_history",{filter:`property_id="${a}"`,sort:"-date"}),window.pb.listAll("inmo_maintenance",{filter:`property_id="${a}"`,sort:"-scheduled_date",expand:"provider_id"}).catch(()=>[])]),p=(e=n.expand)==null?void 0:e.owner_id,l=[];n.has_elevator&&l.push('<span class="badge badge-blue"><i class="fas fa-elevator mr-1"></i>Ascensor</span>'),n.has_pool&&l.push('<span class="badge badge-blue"><i class="fas fa-water mr-1"></i>Piscina</span>'),n.has_gym&&l.push('<span class="badge badge-blue"><i class="fas fa-dumbbell mr-1"></i>Gimnasio</span>'),n.has_balcony&&l.push('<span class="badge badge-blue"><i class="fas fa-table-cells-large mr-1"></i>Balcón</span>'),n.has_storage&&l.push('<span class="badge badge-blue"><i class="fas fa-box mr-1"></i>Depósito</span>'),n.pet_friendly&&l.push('<span class="badge badge-green"><i class="fas fa-paw mr-1"></i>Mascotas OK</span>');const g=[...t.map(i=>({date:i.date||"",title:i.title,description:i.description,cost:i.cost||0,typeLabel:i.event_type==="MANTENIMIENTO"?"Mantenimiento":i.event_type==="MEJORA_ESTRUCTURAL"?"Mejora Estructural":"Novedad",badgeClass:i.event_type==="MANTENIMIENTO"?"badge-orange":i.event_type==="MEJORA_ESTRUCTURAL"?"badge-blue":"badge-gray"})),...c.map(i=>{var r,d;return{date:i.completed_date||i.scheduled_date||"",title:`[${i.code}] ${i.title}`,description:`${i.description||""}${(d=(r=i.expand)==null?void 0:r.provider_id)!=null&&d.name?` • Técnico: ${i.expand.provider_id.name}`:""} • A cargo de: ${i.charged_to}`,cost:i.actual_cost||i.estimated_cost||0,typeLabel:`Orden: ${i.status}`,badgeClass:i.status==="COMPLETADO"?"badge-green":i.status==="EN_EJECUCION"?"badge-orange":"badge-purple"}})].sort((i,r)=>(r.date||"").localeCompare(i.date||"")),b=`
      <div class="space-y-6 text-sm" style="color:#374151; text-align: left; max-height:75vh; overflow-y:auto; padding-right:4px;">
        <!-- Header Info Card -->
        <div class="p-4 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm space-y-3">
          <div class="flex justify-between items-start flex-wrap gap-2">
            <div>
              <span class="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Ficha Técnica Inmueble</span>
              <h3 class="font-bold text-gray-800 text-lg">${window.esc(n.title)} <span class="font-mono text-pink-600 text-sm ml-1.5">(${n.code})</span></h3>
              <p class="text-xs text-gray-500"><i class="fas fa-location-dot mr-1"></i>${window.esc(n.address||"")} ${n.city?"— "+n.city:""} ${n.neighborhood?" | Barrio: "+n.neighborhood:""}</p>
            </div>
            <div class="text-right">
              <span class="badge badge-pink font-semibold">${n.type}</span>
              <p class="text-xs font-bold text-emerald-600 mt-1">Alquiler Ref: ${window.fmt(n.rental_price||0)}</p>
            </div>
          </div>
          
          <div class="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2.5 border-t border-gray-200/60 text-xs">
            <div><span class="text-gray-400 block">Propietario:</span><span class="font-semibold text-gray-700">${window.esc((p==null?void 0:p.name)||"—")}</span></div>
            <div><span class="text-gray-400 block">Estrato / Antigüedad:</span><span class="font-semibold text-gray-700">Estrato ${n.social_stratum||"—"} / ${n.year_built||"—"}</span></div>
            <div><span class="text-gray-400 block">Área construida:</span><span class="font-semibold text-gray-700">${n.area_sqm?n.area_sqm+" m²":"—"}</span></div>
            <div><span class="text-gray-400 block">Administración:</span><span class="font-semibold text-gray-700">${n.admon_price?window.fmt(n.admon_price):"Sin Costo"}</span></div>
          </div>
          
          <div class="grid grid-cols-3 gap-2 text-center bg-white p-2 rounded-xl border border-gray-100 text-xs">
            <div><span class="text-gray-400 block text-[10px]">Habitaciones</span><span class="font-bold text-gray-800 text-sm">${n.rooms||0}</span></div>
            <div><span class="text-gray-400 block text-[10px]">Baños</span><span class="font-bold text-gray-800 text-sm">${n.bathrooms||0}</span></div>
            <div><span class="text-gray-400 block text-[10px]">Parqueaderos</span><span class="font-bold text-gray-800 text-sm">${n.parking_spaces||0}</span></div>
          </div>

          ${l.length?`
            <div class="flex flex-wrap gap-1.5 pt-1">
              ${l.join("")}
            </div>
          `:""}
        </div>

        <!-- 3 últimos arrendatarios (derivado de contratos) -->
        <div class="space-y-2">
          <h4 class="font-bold text-gray-800 flex items-center gap-1.5 border-b pb-1.5"><i class="fas fa-users text-blue-500"></i>Historial de Arrendamientos (Últimos 3 Contratos)</h4>
          <div class="border rounded-xl overflow-hidden shadow-sm bg-white">
            <table class="data-table text-xs">
              <thead>
                <tr style="background:#F9FAFB">
                  <th>Contrato</th>
                  <th>Inquilino</th>
                  <th>Período</th>
                  <th class="text-right">Canon Pactado</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                ${m.slice(0,3).map(i=>{var d;const r=(d=i.expand)==null?void 0:d.tenant_id;return`
                    <tr>
                      <td class="font-mono font-bold">${window.esc(i.number)}</td>
                      <td>
                        <span class="font-semibold text-gray-700">${window.esc((r==null?void 0:r.name)||"—")}</span>
                        <br><span class="text-[10px] text-gray-400">NIT: ${(r==null?void 0:r.doc_number)||"—"}</span>
                      </td>
                      <td class="text-gray-500">${window.esc(i.start_date||"—")} al ${window.esc(i.end_date||"—")}</td>
                      <td class="text-right font-bold text-gray-700">${window.fmt(i.monthly_rent||0)}</td>
                      <td><span class="badge ${i.status==="VIGENTE"?"badge-green":"badge-gray"}">${i.status}</span></td>
                    </tr>
                  `}).join("")}
                ${m.length?"":'<tr><td colspan="5" class="text-center py-4 text-gray-400">Sin historial de contratos registrados</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Bitácora de eventos y novedades -->
        <div class="space-y-2">
          <div class="flex justify-between items-center border-b pb-1.5">
            <h4 class="font-bold text-gray-800 flex items-center gap-1.5 mb-0"><i class="fas fa-tools text-purple-500"></i>Bitácora de Novedades y Mantenimientos</h4>
            <button class="btn btn-outline btn-xs text-purple-600 border-purple-200 hover:bg-purple-50 flex items-center gap-1" id="btn-add-property-event">
              <i class="fas fa-plus"></i> Registrar Evento
            </button>
          </div>
          <div class="space-y-3 pt-1">
            ${g.map(i=>`
              <div class="p-3 rounded-xl border border-gray-100 bg-white shadow-sm flex items-start justify-between gap-4">
                <div class="space-y-1">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge ${i.badgeClass} text-[10px] font-bold uppercase">${i.typeLabel}</span>
                    <span class="text-xs font-mono font-bold text-gray-400">${i.date||"Sin fecha"}</span>
                  </div>
                  <p class="font-bold text-gray-800 text-sm mt-1">${window.esc(i.title)}</p>
                  ${i.description?`<p class="text-xs text-gray-500 whitespace-pre-line">${window.esc(i.description)}</p>`:""}
                </div>
                ${i.cost>0?`
                  <div class="text-right min-w-[100px]">
                    <span class="text-[10px] text-gray-400 block font-semibold">Costo asociado</span>
                    <span class="font-extrabold text-red-600 text-sm">${window.fmt(i.cost)}</span>
                  </div>
                `:""}
              </div>
            `).join("")}
            ${g.length?"":'<div class="text-center py-6 text-gray-400 border border-dashed rounded-xl bg-gray-50/50">No hay eventos ni mantenimientos registrados en la bitácora</div>'}
          </div>
        </div>
      </div>
    `;window.openModal(`Historial y Bitácora: ${n.code}`,b,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>'),(s=document.getElementById("btn-add-property-event"))==null||s.addEventListener("click",()=>{ie(a,n.code)})}catch(n){window.showToast("Error al cargar historial: "+n.message,"error")}};function ie(a,e){var l,g,b,i,r;const s=`
    <div class="space-y-4" style="text-align: left;">
      <div class="form-group mb-0">
        <label class="form-label">Tipo de Novedad <span class="text-red-500">*</span></label>
        <select id="event-type" class="form-input">
          <option value="MANTENIMIENTO">Mantenimiento (Reparaciones, pintura, etc)</option>
          <option value="MEJORA_ESTRUCTURAL">Mejora Estructural (Remodelación, etc)</option>
          <option value="OTRO">Novedad / Otro</option>
        </select>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Fecha del Evento <span class="text-red-500">*</span></label>
          <input id="event-date" type="date" class="form-input" value="${window.todayStr()}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Costo Asociado ($)</label>
          <input id="event-cost" type="number" class="form-input" value="0" min="0">
        </div>
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Título del Evento <span class="text-red-500">*</span></label>
        <input id="event-title" class="form-input" placeholder="Ej: Reparación fuga de agua en cocina">
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Descripción detallada</label>
        <textarea id="event-description" class="form-input" rows="3" placeholder="Detalles de la mejora o novedad..."></textarea>
      </div>
    </div>
  `,n=((l=document.querySelector(".modal-title"))==null?void 0:l.textContent)||`Historial y Bitácora: ${e}`,m=((g=document.querySelector(".modal-body"))==null?void 0:g.innerHTML)||"",t=((b=document.querySelector(".modal-footer"))==null?void 0:b.innerHTML)||"",c=`Registrar Evento - Inmueble ${e}`;window.openModal(c,s,`
    <button class="btn btn-outline" id="btn-cancel-event">Atrás</button>
    <button class="btn btn-primary" id="btn-save-event"><i class="fas fa-save mr-1"></i>Guardar Evento</button>
  `),(i=document.getElementById("btn-cancel-event"))==null||i.addEventListener("click",()=>{var d;window.openModal(n,m,t),(d=document.getElementById("btn-add-property-event"))==null||d.addEventListener("click",()=>{ie(a,e)})}),(r=document.getElementById("btn-save-event"))==null||r.addEventListener("click",async()=>{const d=document.getElementById("event-type").value,o=document.getElementById("event-date").value,u=parseFloat(document.getElementById("event-cost").value)||0,v=document.getElementById("event-title").value.trim(),w=document.getElementById("event-description").value.trim();if(!o||!v){window.showToast("La fecha y el título son obligatorios.","warning");return}const y=document.getElementById("btn-save-event");y.disabled=!0,y.textContent="Guardando...";try{await window.pb.create("inmo_property_history",{property_id:a,event_type:d,date:o,title:v,description:w,cost:u}),window.showToast("Evento registrado exitosamente.","success"),window.closeModal(),await window.openPropertyHistoryModal(a)}catch(h){window.showToast("Error al registrar evento: "+h.message,"error"),y.disabled=!1,y.innerHTML='<i class="fas fa-save mr-1"></i>Guardar Evento'}})}async function Z(a){var e,s;a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando contratos...</div>';try{const n=await window.API.getInmoContracts(!1,"ALL");a.innerHTML=`
      <div class="bg-white rounded-2xl border p-4 mb-4 flex flex-wrap items-center gap-3 justify-between" style="border-color:#F0F0F0">
        <input id="contract-search" class="form-input text-sm" placeholder="Buscar por número, inquilino o tipo..." style="max-width:300px">
        <button class="btn btn-primary" id="btn-new-contract">
          <i class="fas fa-plus mr-1"></i>Nuevo Contrato
        </button>
      </div>
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table" id="table-contratos">
            <thead>
              <tr>
                <th>Contrato N°</th>
                <th>Tipo</th>
                <th>Inmueble / Descripción</th>
                <th>Inquilino / Arrendador</th>
                <th>Inicio</th>
                <th>Vence / Plazo</th>
                <th class="text-right">Canon Mensual</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${n.map(t=>{var i,r,d;const c=(i=t.expand)==null?void 0:i.property_id,p=(r=t.expand)==null?void 0:r.tenant_id,l=(d=t.expand)==null?void 0:d.lessor_id,g=K[t.status]||{label:t.status,badge:"badge-gray"},b=t.type==="RECIBIDO";return`<tr data-id="${t.id}">
                  <td class="font-mono text-xs font-bold">${window.esc(t.number)}</td>
                  <td>
                    <span class="badge ${b?"bg-purple-50 text-purple-700 font-bold border border-purple-200":"bg-blue-50 text-blue-700 font-bold border border-blue-200"}">
                      ${b?"RECIBIDO":"EMITIDO"}
                    </span>
                  </td>
                  <td>
                    <span class="font-semibold text-gray-800">
                      ${b?window.esc(t.description||""):window.esc((c==null?void 0:c.title)||"")}
                    </span>
                  </td>
                  <td>
                    ${b?window.esc((l==null?void 0:l.name)||""):window.esc((p==null?void 0:p.name)||"")}
                  </td>
                  <td>${t.start_date}</td>
                  <td>
                    ${b?`<span class="badge bg-purple-50 text-purple-700 font-medium">${t.term_months} meses</span>`:t.end_date}
                  </td>
                  <td class="text-right font-semibold">${window.fmt(t.monthly_rent||0)}</td>
                  <td><span class="badge ${g.badge}">${g.label}</span></td>
                  <td>
                    <div class="flex gap-2">
                      <button class="btn btn-outline btn-sm contract-edit-btn" data-id="${t.id}" title="Editar"><i class="fas fa-pen"></i></button>
                      ${b?`<button class="btn btn-outline btn-sm" onclick="viewAmortizationTable('${t.id}')" title="Tabla de Amortización"><i class="fas fa-table-list"></i></button>`:""}
                      <button class="btn btn-outline btn-sm contract-del-btn text-red-500 hover:bg-red-50 border-red-200" data-id="${t.id}" title="Eliminar Contrato"><i class="fas fa-trash text-xs"></i></button>
                    </div>
                  </td>
                </tr>`}).join("")}
              ${n.length?"":'<tr><td colspan="9" class="text-center py-8 text-gray-400">No hay contratos registrados</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`,(e=document.getElementById("contract-search"))==null||e.addEventListener("input",()=>{const t=document.getElementById("contract-search").value.toLowerCase();document.querySelectorAll("#table-contratos tbody tr").forEach(c=>{var l;const p=((l=c.textContent)==null?void 0:l.toLowerCase())||"";c.style.display=p.includes(t)?"":"none"})}),(s=document.getElementById("btn-new-contract"))==null||s.addEventListener("click",()=>te()),document.querySelectorAll(".contract-edit-btn").forEach(t=>{t.addEventListener("click",()=>te(t.dataset.id))}),document.querySelectorAll(".contract-del-btn").forEach(t=>{t.addEventListener("click",async()=>{const c=t.dataset.id||"";if(confirm("¿Deseas eliminar este contrato? Solo podrá eliminarse si no posee facturas generadas."))try{if((await window.pb.listAll("inmo_invoices",{filter:`contract_id="${c}"`}).catch(()=>[])).length){window.showToast("No se puede eliminar el contrato porque ya tiene facturas de arriendo asociadas. Puedes cambiar su estado a Finalizado.","warning");return}const l=await window.pb.get("inmo_contracts",c);await window.pb.delete("inmo_contracts",c),l.property_id&&((await window.pb.listAll("inmo_contracts",{filter:`property_id="${l.property_id}" && status="VIGENTE"`}).catch(()=>[])).length||await window.pb.update("inmo_properties",l.property_id,{status:"DISPONIBLE"}).catch(()=>null)),window.showToast("Contrato eliminado exitosamente.","success"),Z(a)}catch(p){window.showToast(p.message,"error")}})});const m=document.getElementById("table-contratos");m&&window.makeTableSortable(m)}catch(n){a.innerHTML=`<div class="p-6 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${window.esc(n.message)}</div>`}}async function ue(a){try{const e=await window.pb.get("inmo_contracts",a),s=JSON.parse(e.amortization_table||"[]"),n=window.fmt||(c=>`$ ${c.toLocaleString("es-CO")}`),m=window.esc,t=`
      <div class="space-y-4" style="text-align: left;">
        <div class="flex justify-between items-center bg-indigo-50 p-4 rounded-xl border border-indigo-100 text-xs">
          <div><strong>Contrato:</strong> <span class="text-indigo-900 font-bold">${m(e.number)}</span></div>
          <div><strong>VP Activo Derecho de Uso:</strong> <span class="text-indigo-900 font-bold">${n(e.right_of_use_value)}</span></div>
        </div>

        <div class="overflow-y-auto" style="max-height: 400px">
          <table class="data-table text-xxs">
            <thead>
              <tr>
                <th>Mes</th>
                <th>Saldo Inicial Pasivo</th>
                <th>Gasto Interés</th>
                <th>Canon de Pago</th>
                <th>Abono Principal</th>
                <th>Saldo Final Pasivo</th>
                <th>Depr. Derecho Uso</th>
                <th>Costo en Libros Activo</th>
              </tr>
            </thead>
            <tbody>
              ${s.map(c=>`
                <tr>
                  <td class="text-center font-bold">${c.month}</td>
                  <td>${n(c.beg)}</td>
                  <td class="text-rose-600 font-medium">${n(c.interest)}</td>
                  <td class="font-semibold text-gray-800">${n(c.payment)}</td>
                  <td class="text-emerald-700 font-medium">${n(c.principal)}</td>
                  <td class="font-bold">${n(c.end)}</td>
                  <td>${n(c.dep)}</td>
                  <td class="text-indigo-900 font-semibold">${n(c.carrying)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;window.openModal("Tabla de Amortización NIIF 16",t,`
      <button class="btn btn-outline btn-sm" onclick="closeModal()">Cerrar</button>
    `,!0)}catch(e){window.showToast("Error al abrir la tabla: "+e.message,"error")}}async function te(a="",e="EMITIDO"){var l,g,b,i,r;let s={type:e,number:"",property_id:"",tenant_id:"",start_date:"",end_date:"",monthly_rent:0,increment_percentage:0,status:"VIGENTE",notes:"",active:!0,description:"",term_months:12,implicit_interest_rate:0,lessor_id:""},n="",m="",t=[];try{t=await window.API.getInmoProperties(!0)}catch(d){console.error(d)}if(a)try{const d=await window.pb.get("inmo_contracts",a,{expand:"tenant_id,lessor_id"});s={...s,...d},n=((g=(l=d.expand)==null?void 0:l.tenant_id)==null?void 0:g.name)||"",m=((i=(b=d.expand)==null?void 0:b.lessor_id)==null?void 0:i.name)||""}catch(d){window.showToast("Error al cargar contrato: "+d.message,"error");return}window.openModal(a?"Editar Contrato":"Nuevo Contrato",`<div class="space-y-4" style="text-align: left;">
      <!-- Selector de Tipo de Contrato -->
      <div class="form-group mb-3">
        <label class="form-label">Tipo de Contrato</label>
        <div class="flex items-center gap-4">
          <label class="flex items-center gap-1.5 cursor-pointer font-semibold text-xs text-gray-700">
            <input type="radio" name="cont-type" value="EMITIDO" ${s.type!=="RECIBIDO"?"checked":""} ${a?"disabled":""}>
            Emitido (Inmobiliaria / Cobros)
          </label>
          <label class="flex items-center gap-1.5 cursor-pointer font-semibold text-xs text-gray-700">
            <input type="radio" name="cont-type" value="RECIBIDO" ${s.type==="RECIBIDO"?"checked":""} ${a?"disabled":""}>
            Recibido (NIIF 16 / Pagos)
          </label>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Contrato N° <span class="text-red-500">*</span></label>
          <input id="cont-number" class="form-input" value="${window.esc(s.number)}" placeholder="Ej: CON-2026-001" ${a?"disabled":""}>
        </div>
        
        <!-- Campo exclusivo de Arrendamiento Emitido: Inmueble -->
        <div class="form-group mb-0 emitido-only">
          <label class="form-label">Inmueble Asociado <span class="text-red-500">*</span></label>
          <select id="cont-property" class="form-input">
            <option value="">Selecciona inmueble...</option>
            ${t.map(d=>{const o=d.status==="ARRENDADO"?" (Arrendado)":d.status==="DISPONIBLE"?" (Disponible)":` (${d.status})`;return`<option value="${d.id}" ${s.property_id===d.id?"selected":""}>${d.code} - ${window.esc(d.title)}${o}</option>`}).join("")}
          </select>
        </div>

        <!-- Campo exclusivo de Arrendamiento Recibido: Descripción -->
        <div class="form-group mb-0 recibido-only hidden">
          <label class="form-label">Descripción del Contrato <span class="text-red-500">*</span></label>
          <input id="cont-description" class="form-input" value="${window.esc(s.description)}" placeholder="Ej: Oficina Principal Piso 4">
        </div>
      </div>

      <!-- Autocomplete de Inquilino (Emitido) -->
      <div class="form-group mb-0 relative emitido-only">
        <label class="form-label">Inquilino / Arrendatario <span class="text-red-500">*</span></label>
        <input id="cont-tenant-search" class="form-input" autocomplete="off" placeholder="Buscar por NIT o nombre del inquilino..." value="${window.esc(n)}">
        <input id="cont-tenant-id" type="hidden" value="${window.esc(s.tenant_id)}">
        <div id="cont-tenant-results" class="absolute left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg mt-1 max-h-40 overflow-y-auto hidden z-50"></div>
      </div>

      <!-- Autocomplete de Arrendador (Recibido NIIF 16) -->
      <div class="form-group mb-0 relative recibido-only hidden">
        <label class="form-label">Arrendador (Tercero) <span class="text-red-500">*</span></label>
        <input id="cont-lessor-search" class="form-input" autocomplete="off" placeholder="Buscar por NIT o nombre del arrendador..." value="${window.esc(m)}">
        <input id="cont-lessor-id" type="hidden" value="${window.esc(s.lessor_id)}">
        <div id="cont-lessor-results" class="absolute left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg mt-1 max-h-40 overflow-y-auto hidden z-50"></div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Fecha de Inicio <span class="text-red-500">*</span></label>
          <input id="cont-start" type="date" class="form-input" value="${s.start_date}">
        </div>

        <!-- Fecha de vencimiento solo para Emitido -->
        <div class="form-group mb-0 emitido-only">
          <label class="form-label">Fecha de Vencimiento <span class="text-red-500">*</span></label>
          <input id="cont-end" type="date" class="form-input" value="${s.end_date}">
        </div>

        <!-- Plazo en meses solo para Recibido -->
        <div class="form-group mb-0 recibido-only hidden">
          <label class="form-label">Plazo del Contrato (Meses) <span class="text-red-500">*</span></label>
          <input id="cont-term" type="number" class="form-input" value="${s.term_months}" placeholder="Ej: 36">
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label">Valor Canon Mensual ($) <span class="text-red-500">*</span></label>
          <input id="cont-rent" type="number" class="form-input" value="${s.monthly_rent}" min="0">
        </div>

        <!-- Incremento anual solo para Emitido -->
        <div class="form-group mb-0 emitido-only">
          <label class="form-label">% Incremento Anual</label>
          <input id="cont-increment" type="number" class="form-input" value="${s.increment_percentage}" min="0" max="100">
        </div>

        <!-- Tasa de Interés solo para Recibido -->
        <div class="form-group mb-0 recibido-only hidden">
          <label class="form-label">Tasa de Interés Implícita (% Mensual) <span class="text-red-500">*</span></label>
          <input id="cont-rate" type="number" step="0.001" class="form-input" value="${s.implicit_interest_rate}" placeholder="Ej: 0.85">
        </div>
      </div>

      <div class="form-group mb-0">
        <label class="form-label">Estado</label>
        <select id="cont-status" class="form-input">
          ${Object.keys(K).map(d=>`<option value="${d}" ${s.status===d?"selected":""}>${K[d].label}</option>`).join("")}
        </select>
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Notas del Contrato</label>
        <textarea id="cont-notes" class="form-input" rows="2" placeholder="Términos especiales, codeudores...">${window.esc(s.notes)}</textarea>
      </div>
      <div class="flex items-center gap-2">
        <input id="cont-active" type="checkbox" ${s.active?"checked":""}>
        <label for="cont-active" class="text-sm font-semibold select-none cursor-pointer">Contrato Activo</label>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="cont-save-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`),V("cont-tenant-search","cont-tenant-id","cont-tenant-results","CLIENTE"),V("cont-lessor-search","cont-lessor-id","cont-lessor-results","");const c=document.getElementsByName("cont-type"),p=d=>{document.querySelectorAll(".emitido-only").forEach(o=>{d==="EMITIDO"?o.classList.remove("hidden"):o.classList.add("hidden")}),document.querySelectorAll(".recibido-only").forEach(o=>{d==="RECIBIDO"?o.classList.remove("hidden"):o.classList.add("hidden")})};c.forEach(d=>{d.addEventListener("change",o=>{p(o.target.value)})}),p(s.type),(r=document.getElementById("cont-save-btn"))==null||r.addEventListener("click",async()=>{var $;const d=(($=document.querySelector('input[name="cont-type"]:checked'))==null?void 0:$.value)||"EMITIDO",o=document.getElementById("cont-number").value.trim(),u=document.getElementById("cont-start").value,v=parseFloat(document.getElementById("cont-rent").value)||0,w=document.getElementById("cont-status").value,y=document.getElementById("cont-notes").value.trim(),h=document.getElementById("cont-active").checked;let f={type:d,number:o,start_date:u,monthly_rent:v,status:w,notes:y,active:h};if(d==="EMITIDO"){const E=document.getElementById("cont-property").value,x=document.getElementById("cont-tenant-id").value,I=document.getElementById("cont-end").value,C=parseFloat(document.getElementById("cont-increment").value)||0;if(!o||!E||!x||!u||!I||v<=0){window.showToast("Completa todos los campos obligatorios.","warning");return}if(I<u){window.showToast("La fecha de fin no puede ser anterior a la fecha de inicio del contrato.","warning");return}if(w==="VIGENTE")try{const B=`property_id="${E}" && status="VIGENTE"${a?` && id!="${a}"`:""}`,T=await window.pb.listAll("inmo_contracts",{filter:B});if(T.length>0){const P=T[0].number||"existente";if(!confirm(`El inmueble seleccionado ya tiene un contrato VIGENTE (${P}). ¿Deseas continuar y registrar otro contrato vigente para este inmueble?`))return}}catch{}f={...f,property_id:E,tenant_id:x,end_date:I,increment_percentage:C,description:"",term_months:0,implicit_interest_rate:0,right_of_use_value:0,lease_liability_value:0,amortization_table:"[]",lessor_id:null}}else{const E=document.getElementById("cont-description").value.trim(),x=document.getElementById("cont-lessor-id").value,I=parseInt(document.getElementById("cont-term").value)||0,C=parseFloat(document.getElementById("cont-rate").value)||0;if(!o||!E||!u||I<=0||v<=0||C<0){window.showToast("Completa todos los campos obligatorios.","warning");return}const B=C/100;let T=0;for(let F=1;F<=I;F++)T+=v/Math.pow(1+B,F);let P=T;const k=T/I,D=[];for(let F=1;F<=I;F++){const N=P*B,L=v-N,O=P-L;D.push({month:F,beg:P,interest:N,payment:v,principal:L,end:O,dep:k,carrying:T-k*F}),P=O}f={...f,description:E,lessor_id:x||null,term_months:I,implicit_interest_rate:C,right_of_use_value:Math.round(T*100)/100,lease_liability_value:Math.round(T*100)/100,amortization_table:JSON.stringify(D),property_id:null,tenant_id:null,end_date:"",increment_percentage:0}}const _=document.getElementById("cont-save-btn");_.disabled=!0,_.textContent="Guardando...";try{let E=null,x=null;if(a){try{const C=await window.pb.get("inmo_contracts",a);E=C.property_id||null,x=C.status||null}catch{}await window.pb.update("inmo_contracts",a,f),d==="EMITIDO"&&(w==="VIGENTE"&&f.property_id?await window.pb.update("inmo_properties",f.property_id,{status:"ARRENDADO"}).catch(()=>null):(w==="FINALIZADO"||w==="SUSPENDIDO")&&f.property_id&&((await window.pb.listAll("inmo_contracts",{filter:`property_id="${f.property_id}" && status="VIGENTE" && id!="${a}"`}).catch(()=>[])).length||await window.pb.update("inmo_properties",f.property_id,{status:"DISPONIBLE"}).catch(()=>null)),E&&E!==f.property_id&&((await window.pb.listAll("inmo_contracts",{filter:`property_id="${E}" && status="VIGENTE" && id!="${a}"`}).catch(()=>[])).length||await window.pb.update("inmo_properties",E,{status:"DISPONIBLE"}).catch(()=>null))),window.showToast("Contrato actualizado exitosamente.","success")}else await window.pb.create("inmo_contracts",f),d==="EMITIDO"&&w==="VIGENTE"&&f.property_id&&await window.pb.update("inmo_properties",f.property_id,{status:"ARRENDADO"}).catch(()=>null),window.showToast("Contrato creado exitosamente.","success");window.closeModal();const I=document.getElementById("inmo-tab-content")||document.getElementById("inmo-contratos-content")||(window.getTabPane?window.getTabPane("inmo-contratos"):null)||(window.getActivePane?window.getActivePane():null);I&&(d==="RECIBIDO"&&window.loadActiveTab?window.loadActiveTab():Z(I))}catch(E){console.error("[GRAVY-INMO] Error al guardar contrato:",E),window.showToast(U(E),"error"),_.disabled=!1,_.innerHTML='<i class="fas fa-save mr-1"></i>Guardar'}})}async function M(a){var e,s,n,m,t,c,p;a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando facturas...</div>';try{const l=typeof window.currentPeriod=="function"?window.currentPeriod():new Date().toISOString().slice(0,7),g=pb.escapeFilterValue(l),i=(await window.API.getInmoInvoices({filter:`period="${g}"`,perPage:200})).items||[],r=i.reduce((y,h)=>y+(h.total||0),0),d=i.reduce((y,h)=>y+(h.tax_amount||0),0),o=i.reduce((y,h)=>y+(h.commission_amount||0),0),u=i.filter(y=>y.status==="draft").length,v=i.filter(y=>y.status==="posted").length;a.innerHTML=`
      <div class="grid grid-cols-2 md:grid-cols-5 gap-3 mb-5">
        ${A("Total Facturado",window.fmt(r),"fas fa-sack-dollar","#3B82F6","#EFF6FF")}
        ${A("IVA Arriendos",window.fmt(d),"fas fa-percent","#8B5CF6","#F5F3FF")}
        ${A("Comisiones",window.fmt(o),"fas fa-chart-line","#EC4899","#FDF2F8")}
        ${A("Borradores",u,"fas fa-pen-to-square","#F59E0B","#FFFBEB")}
        ${A("Contabilizadas",v,"fas fa-check-circle","#10B981","#ECFDF5")}
      </div>

      <div class="bg-white rounded-2xl border p-4 mb-4 flex flex-wrap items-center gap-3" style="border-color:#F0F0F0">
        <div>
          <label class="form-label mb-1">Período de Facturación</label>
          <input id="inmo-period-filter" type="month" class="form-input" style="max-width:180px" value="${l}">
        </div>
        <div class="flex-1"></div>
        <button class="btn btn-outline" id="inmo-send-sales-btn" style="color:#7C3AED;border-color:#7C3AED" title="Enviar a Ventas y Facturación Comercial como Borradores FV (con prefijo FE y datos de Mandato)">
          <i class="fas fa-file-export"></i> Enviar a Facturación
        </button>
        <button class="btn btn-outline" id="inmo-post-period-btn" style="color:#10B981;border-color:#10B981" title="Contabilizar lote">
          <i class="fas fa-layer-group"></i> Contabilizar período
        </button>
        <button class="btn btn-outline" id="inmo-unpost-period-btn" style="color:#3B82F6;border-color:#3B82F6" title="Descontabilizar lote">
          <i class="fas fa-rotate-left"></i> Descontabilizar período
        </button>
        <button class="btn btn-outline" id="inmo-delete-period-btn" style="color:#EF4444;border-color:#EF4444" title="Eliminar periodo">
          <i class="fas fa-trash"></i> Eliminar período
        </button>
        <button class="btn btn-primary" id="inmo-gen-btn">
          <i class="fas fa-wand-magic-sparkles mr-1"></i> Generar facturas
        </button>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="px-5 py-3 border-b flex items-center justify-between" style="border-color:#F0F0F0">
          <span class="font-bold text-sm" style="color:#0D2137">
            Facturas de Arriendo — <span id="inmo-period-label">${window.fmtPeriod(l)}</span>
          </span>
          <input id="inmo-inv-search" class="form-input text-sm" placeholder="Buscar inquilino..." style="max-width:200px">
        </div>
        <div class="overflow-x-auto">
          <table class="data-table" id="inmo-inv-table">
            <thead>
              <tr>
                <th>Factura N°</th>
                <th>Inmueble</th>
                <th>Inquilino</th>
                <th class="text-right">Canon Base</th>
                <th class="text-right">IVA Arriendo</th>
                <th class="text-right">Comisión</th>
                <th class="text-right">Neto Dueño</th>
                <th class="text-right">Total Facturado</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="inmo-inv-tbody">
              ${ae(i)}
            </tbody>
          </table>
        </div>
      </div>`,(e=document.getElementById("inmo-period-filter"))==null||e.addEventListener("change",async y=>{const h=y.target.value;if(!h)return;document.getElementById("inmo-period-label").textContent=window.fmtPeriod(h);const f=pb.escapeFilterValue(h),_=await window.API.getInmoInvoices({filter:`period="${f}"`,perPage:200});document.getElementById("inmo-inv-tbody").innerHTML=ae(_.items||[]),oe();const $=document.getElementById("inmo-inv-table");$&&window.reapplyTableSort($)}),(s=document.getElementById("inmo-inv-search"))==null||s.addEventListener("input",()=>{const y=document.getElementById("inmo-inv-search").value.toLowerCase();document.querySelectorAll("#inmo-inv-table tbody tr").forEach(h=>{var _;const f=((_=h.textContent)==null?void 0:_.toLowerCase())||"";h.style.display=f.includes(y)?"":"none"})}),(n=document.getElementById("inmo-gen-btn"))==null||n.addEventListener("click",()=>be(a)),(m=document.getElementById("inmo-send-sales-btn"))==null||m.addEventListener("click",()=>ge(a)),(t=document.getElementById("inmo-post-period-btn"))==null||t.addEventListener("click",()=>fe(a)),(c=document.getElementById("inmo-unpost-period-btn"))==null||c.addEventListener("click",()=>we(a)),(p=document.getElementById("inmo-delete-period-btn"))==null||p.addEventListener("click",()=>ve(a));const w=document.getElementById("inmo-inv-table");w&&window.makeTableSortable(w),oe()}catch(l){a.innerHTML=`<div class="p-6 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${window.esc(l.message)}</div>`}}function ae(a){return a.length?a.map(e=>{var p,l,g;const s=(p=e.expand)==null?void 0:p.contract_id,n=(l=s==null?void 0:s.expand)==null?void 0:l.property_id,m=(g=s==null?void 0:s.expand)==null?void 0:g.tenant_id,t=H[e.status]||H.draft,c=e.tax_amount||0;return`<tr data-id="${e.id}">
      <td class="font-mono text-xs">${e.number}</td>
      <td>
        <span class="font-semibold" style="color:#0D2137">${window.esc((n==null?void 0:n.title)||"")}</span>
      </td>
      <td>${window.esc((m==null?void 0:m.name)||"")}</td>
      <td class="text-right font-semibold">${window.fmt(e.rent_amount||0)}</td>
      <td class="text-right font-semibold ${c>0?"text-purple-600":"text-gray-400"}">${c>0?window.fmt(c):"—"}</td>
      <td class="text-right text-gray-500">${window.fmt(e.commission_amount||0)}</td>
      <td class="text-right text-emerald-600 font-semibold">${window.fmt(e.net_to_owner||0)}</td>
      <td class="text-right font-extrabold text-blue-700">${window.fmt(e.total||0)}</td>
      <td><span class="badge ${t.badge}">${t.label}</span></td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm inmo-inv-view" data-id="${e.id}" title="Ver Detalle" style="color:#4B5563;border-color:#D1D5DB;padding: 4px 8px;">
            <i class="fas fa-eye"></i>
          </button>
          ${e.status==="draft"?`
            <button class="btn btn-sm inmo-inv-post-btn" data-id="${e.id}" title="Contabilizar" style="background:#ECFDF5;color:#10B981;border:1px solid #A7F3D0;padding: 4px 8px;">
              <i class="fas fa-check"></i>
            </button>
            <button class="btn btn-outline btn-sm inmo-inv-del text-red-500 hover:bg-red-50 border-red-200" data-id="${e.id}" title="Eliminar Borrador" style="padding: 4px 8px;">
              <i class="fas fa-trash"></i>
            </button>`:""}
          ${e.status==="posted"?`
            <button class="btn btn-outline btn-sm inmo-inv-unpost" data-id="${e.id}" title="Descontabilizar" style="color:#3B82F6;border-color:#93C5FD;padding: 4px 8px;">
              <i class="fas fa-rotate-left"></i>
            </button>`:""}
        </div>
      </td>
    </tr>`}).join(""):'<tr><td colspan="10" class="text-center py-8 text-gray-400">Sin facturas para este período.</td></tr>'}function oe(){document.querySelectorAll(".inmo-inv-view").forEach(a=>{a.addEventListener("click",async()=>{const e=a.dataset.id||"";window.viewInmoInvoiceDetail(e)})}),document.querySelectorAll(".inmo-inv-post-btn").forEach(a=>{a.addEventListener("click",async()=>{const e=a.dataset.id||"";window.openInmoPostingChoicesModal(e)})}),document.querySelectorAll(".inmo-inv-del").forEach(a=>{a.addEventListener("click",async()=>{var s;const e=a.dataset.id||"";if(confirm("¿Eliminar esta factura en borrador?"))try{await window.API.deleteInmoInvoice(e),window.showToast("Factura eliminada exitosamente.","success");const n=(s=document.getElementById("inmo-period-filter"))==null?void 0:s.value,m=window.pb.escapeFilterValue(n||window.currentPeriod()),t=await window.API.getInmoInvoices({filter:`period="${m}"`,perPage:200}),c=document.getElementById("inmo-inv-tbody");c&&(c.innerHTML=ae(t.items||[])),oe()}catch(n){window.showToast(n.message,"error")}})}),document.querySelectorAll(".inmo-inv-unpost").forEach(a=>{a.addEventListener("click",async()=>{const e=a.dataset.id||"";if(confirm("¿Descontabilizar esta factura? Volverá a estado borrador."))try{await window.API.unpostInmoInvoice(e),window.showToast("Factura revertida a borrador.","success");const s=document.getElementById("inmo-tab-content")||document.getElementById("inmo-liquidacion-content")||(window.getTabPane?window.getTabPane("inmo-liquidacion"):null)||(window.getActivePane?window.getActivePane():null);s&&M(s)}catch(s){window.showToast(s.message,"error")}})})}async function be(a){var l,g,b;const e=((l=document.getElementById("inmo-period-filter"))==null?void 0:l.value)||window.currentPeriod();let s={};try{const i=await window.API.getSetting("inmo_config_v1");i&&(s=JSON.parse(i))}catch{}let n=!1;try{const i=await window.API.getSetting("sales_config_v1");if(i){const r=JSON.parse(i);n=!!((g=r==null?void 0:r.operational)!=null&&g.prices_include_iva)}}catch{}const m=s.prices_include_tax!==void 0?!!s.prices_include_tax:n,t=!!s.rent_has_iva,c=t?parseFloat(s.rent_iva_rate)||19:0,p=t?`<div class="p-3 rounded-xl bg-purple-50 border border-purple-100 text-xs text-purple-900 flex items-center gap-2.5">
        <i class="fas fa-percent text-purple-600 text-base"></i>
        <div>
          <strong class="font-bold">IVA Arrendamiento Directo Activo (${c}%):</strong><br>
          <span class="text-purple-700">Configuración: <u>${m?"Los cánones TIENEN el IVA Incluido (Tax-Inclusive)":"El IVA se adicióna sobre el Canon (Tax-Exclusive)"}</u>.</span>
        </div>
       </div>`:`<div class="p-3 rounded-xl bg-gray-50 border border-gray-100 text-xs text-gray-600 flex items-center gap-2.5">
        <i class="fas fa-circle-info text-gray-500 text-base"></i>
        <div>Arrendamiento directo configurado como <strong>Exento / No Responsable de IVA (0% IVA)</strong>.</div>
       </div>`;window.openModal("Generar Facturas del Período",`<div class="space-y-4" style="text-align: left;">
      <p class="text-sm text-gray-600">
        Esta acción generará facturas en estado <strong>Borrador</strong> para todos los contratos vigentes que no tengan facturas en el período <strong>${window.fmtPeriod(e)}</strong>.
      </p>

      ${p}

      <div class="form-group mb-0">
        <label class="form-label font-bold text-gray-700">Período de Facturación</label>
        <input id="gen-inmo-period" type="month" class="form-input" value="${e}">
      </div>
      <div class="form-group mb-0">
        <label class="form-label font-bold text-gray-700">Fecha Límite de Pago</label>
        <input id="gen-inmo-due" type="date" class="form-input" value="${e}-10">
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="gen-inmo-confirm-btn"><i class="fas fa-wand-magic-sparkles mr-1"></i> Generar</button>`),(b=document.getElementById("gen-inmo-confirm-btn"))==null||b.addEventListener("click",async()=>{const i=document.getElementById("gen-inmo-period").value,r=document.getElementById("gen-inmo-due").value;if(!i)return;const d=document.getElementById("gen-inmo-confirm-btn");d.disabled=!0,d.textContent="Generando...";try{const o=await window.API.generateInmoInvoices(i,r);window.showToast(`${o} facturas generadas para el período.`,"success"),window.closeModal(),M(a)}catch(o){window.showToast(o.message,"error"),d.disabled=!1,d.innerHTML='<i class="fas fa-wand-magic-sparkles mr-1"></i> Generar'}})}async function ge(a){const e=document.getElementById("inmo-period-filter").value;if(confirm(`¿Deseas enviar las facturas del período ${e} como Borradores al módulo de Ventas y Facturación Comercial (con numeración FV y datos de Mandato)?`))try{const s=await window.API.sendInmoInvoicesToSales(e);window.showToast(`Enviadas a Facturación: ${s.created} borradores creados${s.skipped?`, ${s.skipped} ya existían`:""}.`,"success"),M(a)}catch(s){window.showToast(s.message,"error")}}async function fe(a){const e=document.getElementById("inmo-period-filter").value;if(confirm(`¿Deseas contabilizar en lote todas las facturas del período ${e}?`))try{const s=await window.API.postInmoInvoicesByPeriod(e);window.showToast(`Período contabilizado: ${s.posted} facturas procesadas, ${s.failed} fallidas.`,"success"),M(a)}catch(s){window.showToast(s.message,"error")}}async function we(a){const e=document.getElementById("inmo-period-filter").value;if(confirm(`¿Deseas descontabilizar todas las facturas del período ${e}? Se pasarán a borrador.`))try{const s=await window.API.unpostInmoInvoicesByPeriod(e);window.showToast(`Período descontabilizado: ${s.reverted} facturas revertidas.`,"success"),M(a)}catch(s){window.showToast(s.message,"error")}}async function ve(a){const e=document.getElementById("inmo-period-filter").value;if(confirm(`¿ATENCIÓN: Deseas eliminar permanentemente todas las facturas del período ${e}? Esta acción no se puede deshacer.`))try{const s=await window.API.deleteInmoInvoicesByPeriod(e);window.showToast(`Período eliminado: ${s.deleted} facturas eliminadas del sistema.`,"success"),M(a)}catch(s){window.showToast(s.message,"error")}}async function ye(){var s;const a="inmo-config-modal-body";window.openModal("Configuración Contable del Módulo",`<div id="${a}" class="p-1"></div>`,`<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
     <button class="btn btn-primary" id="btn-save-cfg-modal"><i class="fas fa-save mr-1"></i>Guardar Configuración</button>`,!1);const e=document.getElementById(a);if(e)try{const n=await window.API.getSetting("inmo_config_v1");let m={cxc_tenant_code:"130505",commission_income_code:"413505",cxp_owner_code:"220505",commission_has_iva:!1,iva_commission_code:"240810",rent_has_iva:!1,rent_iva_rate:19,rent_iva_code:"240805",rent_income_code:"415505"};if(n)try{m={...m,...JSON.parse(n)}}catch{}e.innerHTML=`
      <div class="space-y-4 text-sm" style="text-align: left;">
        <p class="text-xs text-gray-500 mb-2">Define las cuentas PUC predeterminadas e impuestos para las transacciones automáticas del módulo de Inmobiliaria.</p>

        <!-- Sección 1: Intermediación / Mandato (Comisión > 0%) -->
        <div class="p-3.5 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
          <span class="text-xs font-bold text-gray-800 block border-b pb-1">1. Parámetros de Intermediación / Mandato (Con Comisión)</span>
          <div class="form-group mb-0">
            <label class="form-label font-bold text-gray-700">Cuenta CxC Inquilinos (Débito)</label>
            <select id="cfg-cxc-tenant" class="form-input"></select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label font-bold text-gray-700">Cuenta Ingresos por Comisión (Crédito)</label>
            <select id="cfg-comm-income" class="form-input"></select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label font-bold text-gray-700">Cuenta CxP Propietarios (Crédito)</label>
            <select id="cfg-cxp-owner" class="form-input"></select>
          </div>

          <div class="form-group flex items-center gap-2 py-1">
            <input type="checkbox" id="cfg-comm-has-iva" ${m.commission_has_iva?"checked":""} class="w-4 h-4 rounded text-pink-600 border-gray-300 focus:ring-pink-500" style="width:16px;height:16px;">
            <label for="cfg-comm-has-iva" class="text-xs font-bold text-gray-700 select-none cursor-pointer">Calcular IVA sobre Comisión de Administración (19%)</label>
          </div>

          <div class="form-group mb-0" id="cfg-iva-comm-sec" style="display: ${m.commission_has_iva?"block":"none"}">
            <label class="form-label font-bold text-gray-700">Cuenta Impuesto IVA sobre Comisión (Crédito)</label>
            <select id="cfg-iva-commission" class="form-input"></select>
          </div>
        </div>

        <!-- Sección 2: Arrendamiento Estándar / Directo (Comisión = 0%) -->
        <div class="p-3.5 rounded-xl bg-purple-50/50 border border-purple-100 space-y-3">
          <span class="text-xs font-bold text-purple-900 block border-b border-purple-200/60 pb-1">2. Parámetros de Facturación Directa / Estándar (Sin Comisión / Gestión Directa)</span>
          
          <div class="form-group mb-0">
            <label class="form-label font-bold text-gray-700">Cuenta Ingresos por Arrendamiento Directo (Crédito)</label>
            <select id="cfg-rent-income" class="form-input"></select>
          </div>

          <div class="form-group flex items-center gap-2 py-1">
            <input type="checkbox" id="cfg-rent-has-iva" ${m.rent_has_iva?"checked":""} class="w-4 h-4 rounded text-purple-600 border-gray-300 focus:ring-purple-500" style="width:16px;height:16px;">
            <label for="cfg-rent-has-iva" class="text-xs font-bold text-gray-700 select-none cursor-pointer">Obligado a cobrar IVA en Arrendamiento Directo/Estándar</label>
          </div>

          <div id="cfg-rent-iva-sec" class="space-y-3" style="display: ${m.rent_has_iva?"block":"none"}">
            <div class="form-group flex items-center gap-2 py-1 bg-white p-2.5 rounded-lg border border-purple-100">
              <input type="checkbox" id="cfg-rent-prices-include-tax" ${m.prices_include_tax?"checked":""} class="w-4 h-4 rounded text-purple-600 border-gray-300 focus:ring-purple-500" style="width:16px;height:16px;">
              <div>
                <label for="cfg-rent-prices-include-tax" class="text-xs font-bold text-purple-900 select-none cursor-pointer block">Los precios de canon tienen el IVA incluido (Tax-Inclusive)</label>
                <span class="text-[10px] text-gray-500 block">Si se desmarca, se asume que el valor mensual del contrato es la Base gravable y el IVA se suma adicionalmente.</span>
              </div>
            </div>

            <div class="form-group mb-0">
              <label class="form-label font-bold text-gray-700">Tarifa IVA Arrendamiento (%)</label>
              <input id="cfg-rent-iva-rate" type="number" class="form-input" value="${m.rent_iva_rate||19}" min="0" max="100" step="1">
            </div>
            <div class="form-group mb-0">
              <label class="form-label font-bold text-gray-700">Cuenta Impuesto IVA Generado Arrendamiento (Crédito)</label>
              <select id="cfg-rent-iva-code" class="form-input"></select>
            </div>
          </div>
        </div>

        <!-- Sección 3: Resolución de Facturación Electrónica DIAN -->
        <div class="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100 space-y-3">
          <span class="text-xs font-bold text-blue-900 block border-b border-blue-200/60 pb-1">3. Resolución de Facturación Electrónica DIAN Predeterminada</span>
          <div class="form-group mb-0">
            <label class="form-label font-bold text-gray-700">Resolución DIAN para Transmisión Electrónica</label>
            <select id="cfg-dian-resolution" class="form-input"></select>
          </div>
        </div>
      </div>`;const t=await window.pb.listAll("dian_resolutions",{filter:"active=true"}).catch(()=>[]),c=document.getElementById("cfg-dian-resolution");c&&(c.innerHTML='<option value="">-- Seleccionar Resolución DIAN Predeterminada --</option>'+t.map(i=>`
          <option value="${i.id}" ${m.dian_resolution_id===i.id?"selected":""}>
            ${i.prefix?i.prefix+" - ":""}Res. N° ${i.resolution_number||""} (${i.document_type||"FE"})
          </option>
        `).join("")),await Promise.all([S("cfg-cxc-tenant",m.cxc_tenant_code),S("cfg-comm-income",m.commission_income_code),S("cfg-cxp-owner",m.cxp_owner_code),S("cfg-iva-commission",m.iva_commission_code),S("cfg-rent-income",m.rent_income_code),S("cfg-rent-iva-code",m.rent_iva_code)]);const p=document.getElementById("cfg-comm-has-iva"),l=document.getElementById("cfg-iva-comm-sec");p==null||p.addEventListener("change",()=>{l&&(l.style.display=p.checked?"block":"none")});const g=document.getElementById("cfg-rent-has-iva"),b=document.getElementById("cfg-rent-iva-sec");g==null||g.addEventListener("change",()=>{b&&(b.style.display=g.checked?"block":"none")}),(s=document.getElementById("btn-save-cfg-modal"))==null||s.addEventListener("click",async()=>{var x,I,C,B,T,P,k,D,F,N,L;const i=((x=document.getElementById("cfg-cxc-tenant"))==null?void 0:x.value)||"130505",r=((I=document.getElementById("cfg-comm-income"))==null?void 0:I.value)||"413505",d=((C=document.getElementById("cfg-cxp-owner"))==null?void 0:C.value)||"220505",o=((B=document.getElementById("cfg-comm-has-iva"))==null?void 0:B.checked)||!1,u=((T=document.getElementById("cfg-iva-commission"))==null?void 0:T.value)||"240810",v=((P=document.getElementById("cfg-rent-has-iva"))==null?void 0:P.checked)||!1,w=((k=document.getElementById("cfg-rent-prices-include-tax"))==null?void 0:k.checked)||!1,y=parseFloat(((D=document.getElementById("cfg-rent-iva-rate"))==null?void 0:D.value)||"19")||19,h=((F=document.getElementById("cfg-rent-iva-code"))==null?void 0:F.value)||"240805",f=((N=document.getElementById("cfg-rent-income"))==null?void 0:N.value)||"415505",_=((L=document.getElementById("cfg-dian-resolution"))==null?void 0:L.value)||"",$={cxc_tenant_code:i,commission_income_code:r,cxp_owner_code:d,commission_has_iva:o,iva_commission_code:u,rent_has_iva:v,prices_include_tax:w,rent_iva_rate:y,rent_iva_code:h,rent_income_code:f,dian_resolution_id:_},E=document.getElementById("btn-save-cfg-modal");E.disabled=!0,E.textContent="Guardando...";try{await window.API.setSetting("inmo_config_v1",JSON.stringify($)),window.showToast("Configuración guardada exitosamente.","success"),window.closeModal()}catch(O){window.showToast(O.message,"error"),E.disabled=!1,E.innerHTML='<i class="fas fa-save mr-1"></i>Guardar Configuración'}})}catch(n){e.innerHTML=`<div class="p-6 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${window.esc(n.message)}</div>`}}async function xe(a,e){var s,n,m;try{const t=await window.pb.get("inmo_properties",a,{expand:"owner_id"}),c=((n=(s=t.expand)==null?void 0:s.owner_id)==null?void 0:n.name)||"Propietario Desconocido",p=t.sale_price||0,l=t.commission_rate??0,g=`
      <div class="space-y-4 text-sm" style="text-align: left;">
        <div class="p-3.5 rounded-xl bg-gray-50 border border-gray-100 mb-4 shadow-sm">
          <span class="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Inmueble a Facturar</span>
          <h4 class="font-bold text-gray-800 text-sm">${window.esc(t.title)} <span class="font-mono text-pink-600">(${t.code})</span></h4>
          <p class="text-xs text-gray-500 mt-1">Propietario actual: <strong>${window.esc(c)}</strong></p>
          <p class="text-xs text-gray-500">Precio Venta Ref: <strong>${window.fmt(p)}</strong> | % Comisión: <strong>${l}%</strong></p>
        </div>

        <div class="form-group">
          <label class="form-label font-bold text-gray-700">Tipo de Facturación</label>
          <select id="sell-type" class="form-input">
            <option value="MANDATO">Factura por Mandato (Venta total del inmueble)</option>
            <option value="COMISION">Factura por Comisión (Honorarios de Intermediación)</option>
          </select>
        </div>

        <!-- Autocomplete Comprador -->
        <div class="form-group relative">
          <label class="form-label font-bold text-gray-700">Cliente / Adquirente <span class="text-red-500">*</span></label>
          <input id="sell-buyer-search" class="form-input" autocomplete="off" placeholder="Escribe NIT o nombre del cliente...">
          <input id="sell-buyer-id" type="hidden">
          <div id="sell-buyer-results" class="absolute left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg mt-1 max-h-40 overflow-y-auto hidden z-50"></div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="form-group mb-0">
            <label class="form-label font-bold text-gray-700" id="lbl-sell-amount">Valor Venta Inmueble <span class="text-red-500">*</span></label>
            <input id="sell-amount" type="number" class="form-input" value="${p}" min="0">
          </div>
          <div class="form-group mb-0" id="sec-sell-rate" style="display: none;">
            <label class="form-label font-bold text-gray-700">Comisión Pactada (%)</label>
            <input id="sell-rate" type="number" class="form-input" value="${l}" min="0" max="100" step="0.1">
          </div>
        </div>
      </div>
    `;window.openModal("Facturar Venta de Inmueble",g,`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-confirm-sell"><i class="fas fa-arrow-right-to-bracket mr-1"></i> Ir a Facturación</button>
    `,!1),V("sell-buyer-search","sell-buyer-id","sell-buyer-results","CLIENTE");const i=document.getElementById("sell-type"),r=document.getElementById("sell-amount"),d=document.getElementById("sec-sell-rate"),o=document.getElementById("sell-rate"),u=document.getElementById("lbl-sell-amount"),v=()=>{if(i.value==="MANDATO")d.style.display="none",u.textContent="Valor Venta Inmueble *",r.value=String(p);else{d.style.display="block",u.textContent="Monto Comisión de Venta *";const y=p*(parseFloat(o.value||"0")/100);r.value=String(y)}};i.addEventListener("change",v),o.addEventListener("input",v),(m=document.getElementById("btn-confirm-sell"))==null||m.addEventListener("click",async()=>{const w=document.getElementById("sell-buyer-id").value,y=i.value,h=parseFloat(r.value)||0;if(!w){window.showToast("Debes seleccionar un cliente/adquirente.","warning");return}if(h<=0){window.showToast("El monto a facturar debe ser mayor a cero.","warning");return}window.closeModal();try{window.showToast("Preparando factura de venta...","info");const f=await window.API.getProducts({activeOnly:!0});let _,$="";if(y==="MANDATO"?(_=f.find(I=>I.type==="SERVICIO"&&(I.name.toLowerCase().includes("venta")||I.name.toLowerCase().includes("inmueble"))),_||(_=f.find(I=>I.type==="SERVICIO")),$=`Venta por mandato de inmueble ${t.code} - ${t.title}. Propietario: ${c}`):(_=f.find(I=>I.type==="SERVICIO"&&(I.name.toLowerCase().includes("comisi")||I.name.toLowerCase().includes("honorario"))),_||(_=f.find(I=>I.type==="SERVICIO")),$=`Comisión por intermediación venta de inmueble ${t.code} - ${t.title}`),!_){window.showToast("No se encontró ningún producto de tipo SERVICIO en el catálogo para facturar.","error");return}const E=_.iva_rate||0,x=h*(E/100);localStorage.setItem("__soTempState",JSON.stringify({inv:{customer_id:w,notes:$,date:window.todayStr()},lines:[{product_id:_.id,qty:1,unit_price:h,iva_rate:E,iva_amount:x,subtotal:h,total:h+x}]})),typeof window.openSalesForm=="function"?(await window.openSalesForm(null,()=>{z(e)}),setTimeout(()=>{localStorage.removeItem("__soTempState")},800)):window.showToast("Módulo de facturación de ventas no disponible.","error")}catch(f){window.showToast("Error preparando facturación: "+f.message,"error")}})}catch(t){window.showToast("Error al abrir la venta: "+t.message,"error")}}window.renderInmobiliarias=re;window.renderInmoInmuebles=z;window.renderInmoContratos=Z;window.renderInmoLiquidacion=M;window.openInmoConfigModal=ye;window.openPropertySellModal=xe;window.renderInmoContratosPage=de;window.openContractModal=te;window.viewAmortizationTable=ue;window.renderInmoLiquidacionPage=pe;window.renderInmoMantenimientosPage=ce;window.renderInmoMantenimientos=J;window.openMaintenanceModal=W;window.renderInmoExpedientesPage=me;window.renderInmoExpedientes=Y;window.openDocumentModal=ee;window.openInmoPostingChoicesModal=async function(a){var b,i,r,d,o;let e,s={},n=[];try{const[u,v,w]=await Promise.all([window.pb.get("inmo_invoices",a,{expand:"contract_id,contract_id.property_id,contract_id.tenant_id"}),window.API.getSetting("inmo_config_v1").catch(()=>null),window.pb.listAll("dian_resolutions",{filter:"active=true"}).catch(()=>[])]);if(e=u,v)try{s=JSON.parse(v)}catch{}n=w||[]}catch(u){window.showToast("Error al cargar la factura: "+u.message,"error");return}const m=e.rent_amount||0,t=e.number||"",c=((d=(r=(i=(b=e.expand)==null?void 0:b.contract_id)==null?void 0:i.expand)==null?void 0:r.tenant_id)==null?void 0:d.name)||"Inquilino";window.openModal("Contabilizar Factura de Arriendo",`
      <div class="space-y-4 text-sm text-gray-700" style="text-align: left;">
        <div class="p-3.5 rounded-xl border flex flex-col gap-1" style="background:#F9FAFB; border-color:#E5E7EB">
          <p><strong>Factura N°:</strong> <span class="font-mono text-pink-600 font-bold">${window.esc(t)}</span></p>
          <p><strong>Inquilino:</strong> ${window.esc(c)}</p>
          <p><strong>Valor Canon:</strong> ${window.fmt(m)}</p>
        </div>
        
        <p class="text-xs text-gray-500 font-bold mb-2">Seleccione la opción de contabilización que desea aplicar para este documento:</p>
        
        <div class="space-y-3">
          <!-- Opción 1: Directa -->
          <label class="flex items-start gap-3 p-3 rounded-xl border hover:bg-gray-50 cursor-pointer transition-all" style="border-color:#E5E7EB">
            <input type="radio" name="post-choice" id="choice-direct" value="direct" checked class="mt-1 text-pink-600 focus:ring-pink-500" style="width: 16px; height: 16px;">
            <div>
              <span class="font-bold text-gray-800 block text-sm">Contabilizar directamente (Local)</span>
              <span class="text-xs text-gray-500 block">Genera el asiento contable en los libros de la empresa y cambia el estado de la factura a Contabilizada. No transmite a la DIAN.</span>
            </div>
          </label>
          
          <!-- Opción 2: Electrónica + Contabilizar -->
          <div class="p-3 rounded-xl border hover:bg-gray-50 transition-all space-y-2" style="border-color:#E5E7EB">
            <label class="flex items-start gap-3 cursor-pointer">
              <input type="radio" name="post-choice" id="choice-electronic" value="electronic" class="mt-1 text-pink-600 focus:ring-pink-500" style="width: 16px; height: 16px;">
              <div>
                <span class="font-bold text-gray-800 block text-sm">
                  ${(e.commission_amount||0)>0?"Facturar electrónicamente por Mandato y Contabilizar":"Facturar electrónicamente como Servicio Estándar y Contabilizar"}
                </span>
                <span class="text-xs text-gray-500 block">
                  ${(e.commission_amount||0)>0?"Contabiliza el documento en local y luego lo transmite de forma inmediata ante la DIAN como factura por mandato, adjuntando la información fiscal del propietario.":"Contabiliza el documento en local y lo transmite ante la DIAN como Factura Electrónica estándar por servicios de arrendamiento (sin mandato, aplicando la configuración de IVA del módulo)."}
                </span>
              </div>
            </label>

            <!-- Selección de Resolución DIAN -->
            <div id="inmo-post-dian-res-sec" class="pt-2 pl-7 border-t border-dashed border-gray-200 mt-2" style="display: none;">
              <label class="block text-xs font-bold text-purple-900 mb-1"><i class="fas fa-file-signature text-purple-600 mr-1"></i>Resolución DIAN para la Firma Electrónica:</label>
              <select id="inmo-post-dian-resolution" class="form-input text-xs border-purple-300 focus:ring-purple-500 bg-purple-50/40">
                ${n.map(u=>`
                  <option value="${u.id}" ${s.dian_resolution_id===u.id?"selected":""}>
                    ${u.prefix?u.prefix+" - ":""}Res. N° ${u.resolution_number||""} (${u.document_type||"FE"})
                  </option>
                `).join("")}
                ${n.length?"":'<option value="">-- Resolución por Defecto DIAN --</option>'}
              </select>
            </div>
          </div>
        </div>
      </div>
    `,`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-confirm-inmo-post"><i class="fas fa-check-circle mr-1"></i> Procesar</button>
    `);const p=document.getElementById("choice-direct"),l=document.getElementById("choice-electronic"),g=document.getElementById("inmo-post-dian-res-sec");p==null||p.addEventListener("change",()=>{g&&(g.style.display="none")}),l==null||l.addEventListener("change",()=>{g&&(g.style.display="block")}),(o=document.getElementById("btn-confirm-inmo-post"))==null||o.addEventListener("click",async()=>{var y,h,f,_;const u=document.getElementById("choice-direct").checked,v=((y=document.getElementById("inmo-post-dian-resolution"))==null?void 0:y.value)||"",w=document.getElementById("btn-confirm-inmo-post");w.disabled=!0;try{if(u){w.textContent="Contabilizando...",await window.API.postInmoInvoice(a),window.showToast("Factura contabilizada exitosamente.","success"),window.closeModal();const $=document.getElementById("inmo-tab-content")||document.getElementById("inmo-liquidacion-content")||document.getElementById("page-content");$&&M($)}else{w.textContent="Procesando Contabilidad...";const $=await window.API.postInmoInvoice(a,v),E=((h=$==null?void 0:$.tx)==null?void 0:h.id)||e.tx_id||((f=$==null?void 0:$.inv)==null?void 0:f.tx_id);if(!E)throw new Error("No se encontró el comprobante contable asociado para la transmisión DIAN.");w.textContent="Transmitiendo a DIAN...",window.showToast("Generando XML UBL 2.1 y transmitiendo a la DIAN...","info");const x=await window.pb.send("/api/dian/emit",{method:"POST",body:JSON.stringify({txId:E}),headers:{"Content-Type":"application/json"}});x&&x.success?window.showToast(`Factura ${t} emitida correctamente a la DIAN. Estado: ${x.status}.`,"success"):window.showToast(`Error al emitir a la DIAN: ${x.dianResponse||"Respuesta desconocida"}`,"warning"),window.closeModal();const I=document.getElementById("inmo-tab-content")||document.getElementById("inmo-liquidacion-content")||document.getElementById("page-content");I&&M(I)}}catch($){const E=((_=$.response)==null?void 0:_.message)||$.message||"Error en la operación";window.showToast(E,"error"),w.disabled=!1,w.innerHTML='<i class="fas fa-check-circle mr-1"></i> Procesar'}})};window.viewInmoInvoiceDetail=async function(a){var e,s,n,m;try{const[t,c,p]=await Promise.all([window.pb.get("inmo_invoices",a,{expand:"contract_id,contract_id.property_id,contract_id.property_id.owner_id,contract_id.tenant_id"}),window.API.getInmoInvoiceLines(a),window.API.getSetting("inmo_config_v1").catch(()=>null)]),l=(e=t.expand)==null?void 0:e.contract_id,g=(s=l==null?void 0:l.expand)==null?void 0:s.property_id,b=(n=g==null?void 0:g.expand)==null?void 0:n.owner_id,i=(m=l==null?void 0:l.expand)==null?void 0:m.tenant_id,r=H[t.status]||H.draft;let d={commission_has_iva:!1};if(p)try{d=JSON.parse(p)}catch{}let o=0,u=t.net_to_owner||0;d.commission_has_iva&&t.commission_amount>0&&(o=Math.round(t.commission_amount*.19),u=Math.max(0,u-o));let v=[];t.tx_id&&(v=await window.API.getTxLines(t.tx_id).catch(()=>[]));let w=null;if(t.tx_id)try{const f=await window.pb.list("einvoice_docs",{filter:`tx_id="${window.pb.escapeFilterValue(t.tx_id)}"`,perPage:1});f.items.length&&(w=f.items[0])}catch{}const y=`
      <div class="space-y-6 text-sm" style="color:#374151; text-align: left;">
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 rounded-xl" style="background:#F9FAFB">
          <div><span class="text-xs text-gray-500 block">Número Factura</span><p class="font-mono font-bold text-pink-600">${window.esc(t.number)}</p></div>
          <div><span class="text-xs text-gray-500 block">Estado</span><p><span class="badge ${r.badge}">${r.label}</span></p></div>
          <div><span class="text-xs text-gray-500 block">Período</span><p class="font-semibold">${window.fmtPeriod(t.period)}</p></div>
          <div><span class="text-xs text-gray-500 block">Fecha Emisión</span><p>${window.esc(t.date)}</p></div>
          <div><span class="text-xs text-gray-500 block">Fecha Vence</span><p>${window.esc(t.due_date||"—")}</p></div>
          <div><span class="text-xs text-gray-500 block">Contrato Ref.</span><p class="font-semibold">${l?window.esc(l.number):"—"}</p></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Propietario (Mandante) -->
          <div class="p-4 rounded-xl border border-gray-100 bg-white shadow-sm">
            <span class="text-xs text-gray-400 font-extrabold uppercase tracking-wider block mb-2"><i class="fas fa-user-tie text-pink-500 mr-1.5"></i>Propietario (Mandante)</span>
            <p class="font-bold text-gray-800">${b?window.esc(b.name):"—"}</p>
            <p class="text-xs text-gray-500 mt-1">NIT/CC: ${b?window.esc(b.doc_number):"—"}</p>
            <p class="text-xs text-gray-500">Tel: ${(b==null?void 0:b.phone)||"—"} | E-mail: ${(b==null?void 0:b.email)||"—"}</p>
          </div>

          <!-- Inquilino (Adquirente) -->
          <div class="p-4 rounded-xl border border-gray-100 bg-white shadow-sm">
            <span class="text-xs text-gray-400 font-extrabold uppercase tracking-wider block mb-2"><i class="fas fa-user-tag text-blue-500 mr-1.5"></i>Inquilino (Arrendatario)</span>
            <p class="font-bold text-gray-800">${i?window.esc(i.name):"—"}</p>
            <p class="text-xs text-gray-500 mt-1">NIT/CC: ${i?window.esc(i.doc_number):"—"}</p>
            <p class="text-xs text-gray-500">Tel: ${(i==null?void 0:i.phone)||"—"} | E-mail: ${(i==null?void 0:i.email)||"—"}</p>
          </div>
        </div>

        <!-- Detalles Inmueble -->
        <div class="p-3.5 rounded-xl border border-gray-100 bg-white shadow-sm flex items-center gap-3">
          <div class="p-2.5 rounded-lg bg-pink-50 text-pink-500"><i class="fas fa-house-chimney text-base"></i></div>
          <div>
            <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Inmueble Facturado</span>
            <p class="font-bold text-gray-800 text-xs">${g?window.esc(g.title):"—"} <span class="font-mono text-gray-400 font-normal ml-1">(${(g==null?void 0:g.code)||""})</span></p>
            <p class="text-xs text-gray-500 mt-0.5">${(g==null?void 0:g.address)||""} ${g!=null&&g.city?"— "+g.city:""}</p>
          </div>
        </div>

        <!-- Líneas de Factura -->
        <div class="border rounded-xl overflow-hidden shadow-sm" style="border-color:#F0F0F0">
          <table class="data-table text-xs">
            <thead>
              <tr style="background:#F9FAFB">
                <th style="color:#000">Descripción del Concepto</th>
                <th class="text-right" style="color:#000; width:150px;">Valor</th>
              </tr>
            </thead>
            <tbody>
              ${c.map(f=>`
                <tr>
                  <td class="font-semibold text-gray-800">${window.esc(f.description)}</td>
                  <td class="text-right font-bold text-gray-800">${window.fmt(f.amount)}</td>
                </tr>
              `).join("")}
              ${c.length?"":'<tr><td colspan="2" class="text-center py-4 text-gray-400">Sin líneas de concepto</td></tr>'}
            </tbody>
          </table>
        </div>

        <!-- Liquidación de montos -->
        <div class="flex justify-end p-4 rounded-xl bg-gray-50">
          <div class="text-xs space-y-1.5 min-w-80">
            <div class="flex justify-between gap-8"><span class="text-gray-500">Valor Canon Base:</span><span class="font-bold text-gray-800">${window.fmt(t.rent_amount||0)}</span></div>
            ${(t.tax_amount||0)>0?`<div class="flex justify-between gap-8"><span class="text-purple-600 font-semibold">IVA Arrendamiento:</span><span class="font-bold text-purple-700">+ ${window.fmt(t.tax_amount)}</span></div>`:""}
            ${t.other_amount>0?`<div class="flex justify-between gap-8"><span class="text-gray-500">Otros Conceptos:</span><span class="font-bold text-gray-800">${window.fmt(t.other_amount||0)}</span></div>`:""}
            <div class="flex justify-between gap-8 border-t pt-1.5" style="border-color:#E5E7EB"><span class="font-bold text-gray-700">Total Facturado (Cobro Inquilino):</span><span class="font-extrabold text-blue-700 text-sm">${window.fmt(t.total||0)}</span></div>
            
            ${(t.commission_amount||0)>0?`
              <div class="flex justify-between gap-8 pt-3 border-t border-dashed" style="border-color:#D1D5DB"><span class="text-gray-500 flex items-center gap-1">Comisión Administración:</span><span class="font-bold text-red-600">- ${window.fmt(t.commission_amount||0)}</span></div>
              ${o>0?`<div class="flex justify-between gap-8"><span class="text-gray-500">IVA sobre Comisión (19%):</span><span class="font-bold text-red-600">- ${window.fmt(o)}</span></div>`:""}
              <div class="flex justify-between gap-8 border-t pt-1.5 font-bold" style="border-color:#E5E7EB"><span class="text-emerald-700">Neto a Liquidar Propietario:</span><span class="font-extrabold text-emerald-600 text-sm">${window.fmt(u)}</span></div>
            `:'<div class="text-xs text-gray-400 italic pt-2">Gestión Directa por el Propietario (Sin comisión de intermediación)</div>'}
          </div>
        </div>

        <!-- Asiento Contable Diario -->
        ${v.length?`
          <div class="border rounded-xl p-4 space-y-3 bg-white shadow-sm" style="border-color:#E5E7EB">
            <h4 class="font-bold text-gray-800 border-b pb-1.5 flex items-center gap-1.5"><i class="fas fa-book-open text-purple-600"></i>Asiento Diario Contable [${t.tx_id}]</h4>
            <table class="data-table text-xs">
              <thead>
                <tr style="background:#F9FAFB">
                  <th style="color:#000">Cuenta</th>
                  <th style="color:#000">Tercero</th>
                  <th style="color:#000">Descripción</th>
                  <th class="text-right" style="color:#000">Débito</th>
                  <th class="text-right" style="color:#000">Crédito</th>
                </tr>
              </thead>
              <tbody>
                ${v.map(f=>{var _,$,E,x,I,C;return`
                  <tr>
                    <td class="font-semibold text-gray-800">${window.esc(($=(_=f.expand)==null?void 0:_.account_id)==null?void 0:$.code)} - ${window.esc((x=(E=f.expand)==null?void 0:E.account_id)==null?void 0:x.name)}</td>
                    <td>${window.esc(((C=(I=f.expand)==null?void 0:I.third_party_id)==null?void 0:C.name)||"—")}</td>
                    <td class="text-gray-500">${window.esc(f.description)}</td>
                    <td class="text-right font-bold text-emerald-700">${f.debit>0?window.fmt(f.debit):"—"}</td>
                    <td class="text-right font-bold text-rose-700">${f.credit>0?window.fmt(f.credit):"—"}</td>
                  </tr>
                `}).join("")}
              </tbody>
            </table>
          </div>
        `:""}

        <!-- Facturación Electrónica DIAN -->
        ${w?`
          <div class="border rounded-xl p-4 space-y-3 bg-white shadow-sm" style="border-color:#E5E7EB">
            <h4 class="font-bold text-gray-800 border-b pb-1.5 flex items-center gap-1.5"><i class="fas fa-file-invoice text-blue-600"></i>Facturación Electrónica DIAN</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div><span class="text-gray-400 font-semibold block">Estado DIAN:</span><span class="badge ${w.status==="aceptada"?"badge-green":w.status==="rechazada"?"badge-red":"badge-orange"} font-bold">${w.status.toUpperCase()}</span></div>
              ${w.cufe?`<div class="md:col-span-2"><span class="text-gray-400 font-semibold block">CUFE Key:</span><code class="text-[10px] break-all font-mono font-bold bg-gray-50 p-1.5 rounded border block mt-0.5">${w.cufe}</code></div>`:""}
              <div class="md:col-span-2"><span class="text-gray-400 font-semibold block">Respuesta de DIAN:</span><p class="text-gray-600 italic bg-gray-50 p-2 rounded mt-0.5">${window.esc(w.dian_response)}</p></div>
            </div>
            
            <div class="flex gap-2 pt-2 border-t border-gray-100 flex-wrap">
              <button class="btn btn-outline btn-sm text-xs" onclick="window.downloadDianZip('${t.tx_id}', '${t.number}')"><i class="fas fa-file-zipper mr-1"></i> Descargar ZIP</button>
              <button class="btn btn-outline btn-sm text-xs" onclick="window.resendDianEmail('${t.tx_id}', '${t.number}')"><i class="fas fa-paper-plane mr-1"></i> Reenviar Correo</button>
              ${w.status!=="aceptada"&&w.ftech_transaction_id?`
                <button class="btn btn-sm btn-outline text-xs" style="border-color:#3B82F6;color:#3B82F6;" onclick="window.checkFtechStatus('${w.id}', '${t.tx_id}')"><i class="fas fa-rotate mr-1"></i> Consultar Estado</button>
              `:""}
            </div>
          </div>
        `:t.status==="posted"?`
          <div class="p-3.5 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 text-xs flex justify-between items-center gap-3">
            <div>
              <p class="font-bold mb-0.5"><i class="fas fa-circle-info mr-1.5"></i>Factura Contabilizada Localmente</p>
              <p>Este documento no ha sido transmitido electrónicamente a la DIAN.</p>
            </div>
            <button class="btn btn-primary btn-sm text-xs whitespace-nowrap" onclick="closeModal(); window.emitInmoInvoiceToDian('${t.tx_id}', '${t.number}')"><i class="fas fa-paper-plane mr-1"></i> Emitir a DIAN</button>
          </div>
        `:""}
      </div>
    `,h=`
      <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
      ${t.status==="draft"?`
        <button class="btn btn-primary" onclick="closeModal(); window.openInmoPostingChoicesModal('${t.id}')"><i class="fas fa-check-circle"></i> Contabilizar</button>
      `:""}
      ${t.status==="posted"?`
        <button class="btn btn-outline" style="color:#EF4444; border-color:#FCA5A5" onclick="closeModal(); document.querySelector('.inmo-inv-unpost[data-id=\\'${t.id}\\']')?.click()"><i class="fas fa-rotate-left"></i> Descontabilizar</button>
      `:""}
    `;window.openModal("Detalle de Factura de Arriendo",y,h,!0)}catch(t){window.showToast(t.message||"Error al abrir detalle","error")}};window.emitInmoInvoiceToDian=async function(a,e){window.confirmDialog("Emitir a la DIAN",`¿Deseas firmar digitalmente y emitir la factura de arriendo por mandato <strong>${e}</strong> a la DIAN?<br><br>Se transmitirá incluyendo los datos fiscales del propietario.`,async()=>{var s;try{window.showToast("Generando y firmando XML UBL 2.1...","info");const n=await window.pb.send("/api/dian/emit",{method:"POST",body:JSON.stringify({txId:a}),headers:{"Content-Type":"application/json"}});if(n&&n.success){window.showToast(`Factura ${e} emitida correctamente. Estado: ${n.status}.`,"success");const m=document.getElementById("inmo-tab-content")||document.getElementById("inmo-liquidacion-content")||document.getElementById("page-content");m&&M(m)}else window.showToast(`Error al emitir: ${n.dianResponse||"Respuesta rechazada"}`,"error")}catch(n){const m=((s=n.response)==null?void 0:s.message)||n.message||"Error al emitir a la DIAN";window.showToast(m,"error")}})};
