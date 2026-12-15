const Ie={draft:{label:"Borrador",badge:"badge-orange"},posted:{label:"Contabilizada",badge:"badge-green"},paid:{label:"Pagada",badge:"badge-blue"},voided:{label:"Anulada",badge:"badge-red"}},He={pending:{label:"Pendiente",badge:"badge-orange"},confirmed:{label:"Confirmada",badge:"badge-green"},cancelled:{label:"Cancelada",badge:"badge-red"}},Se={open:{label:"Abierta",badge:"badge-orange"},in_process:{label:"En proceso",badge:"badge-blue"},resolved:{label:"Resuelta",badge:"badge-green"},closed:{label:"Cerrada",badge:"badge-gray"}},Ne={baja:{label:"Baja",badge:"badge-gray"},media:{label:"Media",badge:"badge-orange"},alta:{label:"Alta",badge:"badge-red"}},Me=[{value:"PETICION",label:"Petición"},{value:"QUEJA",label:"Queja"},{value:"RECLAMO",label:"Reclamo"},{value:"SUGERENCIA",label:"Sugerencia"},{value:"FELICITACION",label:"Felicitación"}],Xe=["APARTAMENTO","PARQUEADERO","DEPOSITO","LOCAL","CASA","OFICINA","OTRO"],j=a=>typeof window.fmt=="function"?window.fmt(a):typeof fmt=="function"?fmt(a):`$${Number(a||0).toLocaleString("es-CO")}`;function ge(a,o,e,t,i){return`
    <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${a}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${t};background:${i}">
          <i class="${e}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950">${o}</p>
    </div>
  `}function ye(){const a=new Date;return`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}`}function xe(a){if(!a)return"—";const[o,e]=String(a).split("-");return`${["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"][(parseInt(e,10)||1)-1]} ${o}`}async function kt(a){a.innerHTML=`<div class="p-8 text-center" style="color:#9CA3AF">
    <i class="fas fa-spinner fa-spin mr-2"></i>Cargando módulo Copropiedades...</div>`,ut(a,"facturacion")}function ut(a,o){const e=[{id:"facturacion",label:"Facturación",icon:"fa-file-invoice-dollar"},{id:"cartera",label:"Cartera",icon:"fa-chart-line"},{id:"presupuesto",label:"Presupuesto",icon:"fa-sack-dollar"},{id:"unidades",label:"Unidades",icon:"fa-building"},{id:"reservas",label:"Reservas",icon:"fa-calendar-check"},{id:"pqrs",label:"PQRs",icon:"fa-comments"},{id:"votaciones",label:"Votaciones PH",icon:"fa-check-to-slot"},{id:"documentos",label:"Documental",icon:"fa-folder-open"},{id:"config",label:"Configuración",icon:"fa-sliders"}];a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-city mr-2" style="color:#7C3AED"></i>Copropiedades
        </h3>
        <span class="badge badge-indigo text-[11px] font-semibold">Ley 675/2001</span>
        ${(window.gravyInfoTip||(()=>""))({title:"Propiedad Horizontal (PH)",normative:"Ley 675 de 2001 · Orientación Técnica CTCP 015",whatIs:"Gestión integral de conjuntos residenciales, comerciales y mixtos.",purpose:"Administrar inmuebles, coeficientes de copropiedad, facturación masiva de expensas, recaudo e intereses de mora.",howItWorks:"Navega por las pestañas para configurar unidades, generar cuotas mensuales y consultar cartera."})}
      </div>
    </div>
    <div class="flex gap-1 mb-5 border-b flex-wrap" style="border-color:#E5E7EB">
      ${e.map(s=>`
        <button class="tab-btn${s.id===o?" active":""}" data-tab="${s.id}">
          <i class="fas ${s.icon} mr-2"></i>${s.label}
        </button>`).join("")}
    </div>
    <div id="ph-tab-content"></div>`;const t=a.querySelector("#ph-tab-content");function i(s){a.querySelectorAll(".tab-btn").forEach(n=>n.classList.toggle("active",n.dataset.tab===s)),s==="facturacion"&&Te(t),s==="cartera"&&Ze(t),s==="presupuesto"&&ot(t),s==="unidades"&&De(t),s==="reservas"&&we(t),s==="pqrs"&&Oe(t),s==="votaciones"&&ve(t),s==="documentos"&&Ce(t),s==="config"&&Ee(t)}a.querySelectorAll(".tab-btn").forEach(s=>s.addEventListener("click",()=>i(s.dataset.tab))),i(o)}async function Te(a){var o,e,t,i,s,n,r,d,f;a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>';try{const p=ye(),b=pb.escapeFilterValue(p),[u,c]=await Promise.all([API.getPhInvoices({filter:`period="${b}"`,perPage:200}),API.getPhInvoices({filter:"",perPage:1})]),m=u.items||[],g=c.totalItems||0,l=m.filter(v=>v.status==="posted").length,y=m.filter(v=>v.status==="paid").length,$=m.filter(v=>v.status==="draft").length,E=m.reduce((v,D)=>v+(D.total||0),0);a.innerHTML=`
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        ${ge("Facturas del mes",m.length,"fas fa-file-invoice","#7C3AED","#EDE9FE")}
        ${ge("Borradores",$,"fas fa-pen-to-square","#D97706","#FEF3C7")}
        ${ge("Contabilizadas",l,"fas fa-check-circle","#059669","#DCFCE7")}
        ${ge("Valor del mes",fmt(E),"fas fa-coins","#7C3AED","#EDE9FE")}
      </div>

      <!-- Barra de acciones -->
      <div class="bg-white rounded-2xl border p-4 mb-4 flex flex-wrap items-center gap-3" style="border-color:#F0F0F0">
        <div>
          <label class="form-label mb-1">Período</label>
          <input id="ph-period-filter" type="month" class="form-input" style="max-width:180px" value="${esc(p)}">
        </div>
        <div class="flex-1"></div>
        ${can("canApprove")?`
          <button class="btn btn-outline" id="ph-post-period-btn" title="Contabilizar todas las facturas en borrador del período"
            style="color:#059669;border-color:#6EE7B7">
            <i class="fas fa-layer-group"></i> Contabilizar período
          </button>
          <button class="btn btn-outline" id="ph-unpost-period-btn" title="Descontabilizar liquidación del período"
            style="color:#7C3AED;border-color:#DDD6FE">
            <i class="fas fa-rotate-left"></i> Descontabilizar período
          </button>
          <button class="btn btn-outline" id="ph-delete-period-btn" title="Eliminar liquidación del período"
            style="color:#DC2626;border-color:#FECACA">
            <i class="fas fa-trash"></i> Eliminar período
          </button>`:""}
        ${can("canWrite")?`
          <button class="btn btn-outline" id="ph-config-btn" title="Configuración Copropiedades" style="color:#7C3AED;border-color:#DDD6FE">
            <i class="fas fa-cog"></i>
          </button>
          <button class="btn btn-outline" id="ph-bulk-pdf-btn" title="Descargar PDF unificado con todas las facturas del período para impresión masiva" style="color:#1D4ED8;border-color:#93C5FD">
            <i class="fas fa-file-pdf"></i> Imprimir período (PDF)
          </button>
          <button class="btn btn-outline" id="ph-bulk-email-btn" title="Enviar masivo de facturas o estados de cuenta por correo" style="color:#7C3AED;border-color:#C4B5FD">
            <i class="fas fa-mail-bulk"></i> Enviar masivo
          </button>
          <button class="btn btn-primary" id="ph-gen-btn">
            <i class="fas fa-wand-magic-sparkles"></i> Generar facturas del período
          </button>`:""}
      </div>

      <!-- Tabla de facturas -->
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="px-5 py-3 border-b flex items-center justify-between" style="border-color:#F0F0F0">
          <span class="font-bold text-sm" style="color:#0D2137">
            Facturas — <span id="ph-period-label">${xe(p)}</span>
          </span>
          <input id="ph-inv-search" class="form-input text-sm" placeholder="Buscar unidad..." style="max-width:200px">
        </div>
        <div class="overflow-x-auto">
          <table class="data-table" id="ph-inv-table">
            <thead>
              <tr>
                <th>N°</th>
                <th>Unidad</th>
                <th>Propietario</th>
                <th>Período</th>
                <th class="text-right">Total</th>
                <th>Vence</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="ph-inv-tbody">
              ${Fe(m)}
            </tbody>
          </table>
        </div>
        ${m.length===0?`
          <div class="py-12 text-center" style="color:#9CA3AF">
            <i class="fas fa-file-invoice text-3xl mb-3 block"></i>
            No hay facturas para este período. Usa <strong>Generar facturas</strong> para crearlas.
          </div>`:""}
      </div>`,(o=document.getElementById("ph-period-filter"))==null||o.addEventListener("change",async v=>{const D=v.target.value;if(!D)return;document.getElementById("ph-period-label").textContent=xe(D);const O=pb.escapeFilterValue(D),ee=await API.getPhInvoices({filter:`period="${O}"`,perPage:200});document.getElementById("ph-inv-tbody").innerHTML=Fe(ee.items||[]),$e();const oe=document.getElementById("ph-inv-table");oe&&window.reapplyTableSort(oe)}),(e=document.getElementById("ph-inv-search"))==null||e.addEventListener("input",debounce(()=>{var D;const v=(((D=document.getElementById("ph-inv-search"))==null?void 0:D.value)||"").toLowerCase();document.querySelectorAll("#ph-inv-table tbody tr").forEach(O=>{O.style.display=v&&!O.textContent.toLowerCase().includes(v)?"none":""})},150)),(t=document.getElementById("ph-gen-btn"))==null||t.addEventListener("click",()=>gt()),(i=document.getElementById("ph-bulk-pdf-btn"))==null||i.addEventListener("click",()=>Lt()),(s=document.getElementById("ph-bulk-email-btn"))==null||s.addEventListener("click",()=>Ft()),(n=document.getElementById("ph-post-period-btn"))==null||n.addEventListener("click",()=>mt(a)),(r=document.getElementById("ph-unpost-period-btn"))==null||r.addEventListener("click",()=>bt(a)),(d=document.getElementById("ph-delete-period-btn"))==null||d.addEventListener("click",()=>ft(a)),(f=document.getElementById("ph-config-btn"))==null||f.addEventListener("click",()=>{openModal("Configuración Copropiedades",'<div id="ph-config-modal-body" style="min-height: 450px;"></div>','<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0),Ee(document.getElementById("ph-config-modal-body"))});const R=document.getElementById("ph-inv-table");R&&window.makeTableSortable(R),$e()}catch(p){a.innerHTML=`<div class="p-6 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${esc(p.message)}</div>`}}function Fe(a){return a.length?a.map(o=>{var n,r,d;const e=(n=o.expand)==null?void 0:n.property_id,t=((r=e==null?void 0:e.expand)==null?void 0:r.owner_id)||((d=o.expand)==null?void 0:d["property_id.owner_id"]),i=Ie[o.status]||Ie.draft,s=o.status==="voided";return`<tr data-id="${esc(o.id)}" style="${s?"opacity:.55":""}">
      <td class="font-mono text-xs">${esc(o.number)}</td>
      <td>
        <span class="font-semibold" style="color:#0D2137">${esc((e==null?void 0:e.name)||(e==null?void 0:e.code)||o.property_id)}</span>
        <br><span class="text-xs" style="color:#9CA3AF">${esc((e==null?void 0:e.unit_type)||"")}</span>
      </td>
      <td class="text-sm">${esc((t==null?void 0:t.name)||"—")}</td>
      <td>${xe(o.period)}</td>
      <td class="text-right font-semibold">${fmt(o.total||0)}</td>
      <td class="text-sm">${esc(o.due_date||"—")}</td>
      <td><span class="badge ${i.badge}">${i.label}</span></td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-inv-view" data-id="${esc(o.id)}" title="Ver detalle">
            <i class="fas fa-eye"></i>
          </button>
          <button class="btn btn-outline btn-sm ph-inv-download-pdf" data-id="${esc(o.id)}" title="Descargar PDF (Estado de Cuenta Integral)"
            style="color:#DC2626;border-color:#FCA5A5">
            <i class="fas fa-file-pdf"></i>
          </button>
          ${o.status==="draft"?`
            <button class="btn btn-outline btn-sm ph-inv-edit-draft" data-id="${esc(o.id)}" title="Editar factura borrador (conceptos y valores)"
              style="color:#D97706;border-color:#FDE68A">
              <i class="fas fa-pen-to-square"></i>
            </button>
            <button class="btn btn-outline btn-sm ph-inv-add-individual" data-id="${esc(o.id)}" title="Añadir concepto individual"
              style="color:#7C3AED;border-color:#C4B5FD">
              <i class="fas fa-plus-circle"></i>
            </button>
            <button class="btn btn-sm ph-inv-post" data-id="${esc(o.id)}" title="Contabilizar"
              style="background:#ECFDF5;color:#059669;border:1.5px solid #6EE7B7">
              <i class="fas fa-check"></i>
            </button>`:""}
          ${o.status==="posted"?`
            <button class="btn btn-sm ph-inv-paid" data-id="${esc(o.id)}" title="Marcar pagada"
              style="background:#EDE9FE;color:#7C3AED;border:1.5px solid #DDD6FE">
              <i class="fas fa-coins"></i>
            </button>`:""}
          ${can("canApprove")&&(o.status==="posted"||o.status==="paid")?`
            <button class="btn btn-outline btn-sm ph-inv-unpost" data-id="${esc(o.id)}" title="Descontabilizar factura"
              style="color:#7C3AED;border-color:#DDD6FE">
              <i class="fas fa-rotate-left"></i>
            </button>`:""}
          ${o.status==="draft"||o.status==="posted"?`
            <button class="btn btn-outline btn-sm ph-inv-void" data-id="${esc(o.id)}" title="Anular"
              style="color:#DC2626;border-color:#FECACA">
              <i class="fas fa-ban"></i>
            </button>`:""}
        </div>
      </td>
    </tr>`}).join(""):'<tr><td colspan="8" class="text-center py-8" style="color:#9CA3AF">Sin registros</td></tr>'}function $e(){const a=(o,e)=>{document.querySelectorAll(o).forEach(t=>{const i=t;i.dataset.bound!=="true"&&(i.dataset.bound="true",i.addEventListener("click",s=>{s.stopPropagation(),e(i,s)}))})};a(".ph-inv-view",o=>Be(o.dataset.id)),a(".ph-inv-edit-draft",o=>Be(o.dataset.id)),a(".ph-inv-download-pdf",o=>st(o.dataset.id)),a(".ph-inv-add-individual",o=>tt(o.dataset.id)),a(".ph-inv-post",o=>yt(o.dataset.id,o)),a(".ph-inv-paid",o=>xt(o.dataset.id)),a(".ph-inv-unpost",o=>wt(o.dataset.id,o)),a(".ph-inv-void",o=>Et(o.dataset.id))}function mt(a){var e;const o=((e=document.getElementById("ph-period-filter"))==null?void 0:e.value)||ye();openModal("Contabilizar Liquidación del Período",`<div class="space-y-4">
      <p class="text-sm" style="color:#374151">
        Esta acción contabilizará en lote todas las facturas en estado <strong>Borrador</strong> del período <strong>${xe(o)}</strong>.
      </p>
      <ul class="text-sm list-disc pl-5" style="color:#6B7280">
        <li>Las facturas ya contabilizadas o pagadas serán omitidas.</li>
        <li>Si alguna factura falla, el proceso continuará con las demás.</li>
      </ul>
      <div class="form-group mb-0">
        <label class="form-label">Confirma escribiendo el período</label>
        <input id="ph-post-period-confirm" class="form-input" placeholder="${esc(o)}">
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-post-period-confirm-btn"><i class="fas fa-layer-group mr-1"></i>Contabilizar</button>`),setTimeout(()=>{var t;(t=document.getElementById("ph-post-period-confirm-btn"))==null||t.addEventListener("click",async()=>{var n;if((((n=document.getElementById("ph-post-period-confirm"))==null?void 0:n.value)||"").trim()!==o){showToast(`Debes escribir exactamente ${o}.`,"warning");return}const s=document.getElementById("ph-post-period-confirm-btn");if(!((s==null?void 0:s.dataset.submitting)==="true"||s!=null&&s.disabled)){s&&(s.dataset.submitting="true",s.disabled=!0,s.textContent="Procesando...");try{const r=await API.postPhInvoicesByPeriod(o);showToast(`Período ${o}: ${r.posted} contabilizadas, ${r.skipped} omitidas, ${r.failed} fallidas.`,r.failed?"warning":"success"),closeModal(),Te(a)}catch(r){showToast(r.message||"Error al contabilizar período.","error"),s&&(s.dataset.submitting="false",s.disabled=!1,s.innerHTML='<i class="fas fa-layer-group mr-1"></i>Contabilizar')}}},{once:!0})},50)}function bt(a){var e;const o=((e=document.getElementById("ph-period-filter"))==null?void 0:e.value)||ye();openModal("Descontabilizar Liquidación del Período",`<div class="space-y-4">
      <p class="text-sm" style="color:#374151">
        Esta acción quitará la contabilización de todas las facturas del período <strong>${xe(o)}</strong>.
      </p>
      <ul class="text-sm list-disc pl-5" style="color:#6B7280">
        <li>Facturas en estado Contabilizada pasarán a Borrador.</li>
        <li>Se eliminarán completamente los comprobantes contables de causación asociados en el módulo de Contabilidad.</li>
        <li><strong class="text-amber-600">Nota:</strong> Las facturas con recaudos registrados (pagadas) están protegidas y no se revertirán.</li>
      </ul>
      <div class="form-group mb-0">
        <label class="form-label">Confirma escribiendo el período</label>
        <input id="ph-unpost-period-confirm" class="form-input" placeholder="${esc(o)}">
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-unpost-period-confirm-btn"><i class="fas fa-rotate-left mr-1"></i>Descontabilizar</button>`),setTimeout(()=>{var t;(t=document.getElementById("ph-unpost-period-confirm-btn"))==null||t.addEventListener("click",async()=>{var n;if((((n=document.getElementById("ph-unpost-period-confirm"))==null?void 0:n.value)||"").trim()!==o){showToast(`Debes escribir exactamente ${o}.`,"warning");return}const s=document.getElementById("ph-unpost-period-confirm-btn");if(!((s==null?void 0:s.dataset.submitting)==="true"||s!=null&&s.disabled)){s&&(s.dataset.submitting="true",s.disabled=!0,s.textContent="Procesando...");try{const r=await API.unpostPhInvoicesByPeriod(o);showToast(`Período ${o}: ${r.reverted} facturas descontabilizadas.`,"success"),closeModal(),Te(a)}catch(r){showToast(r.message||"Error al descontabilizar período.","error"),s&&(s.dataset.submitting="false",s.disabled=!1,s.innerHTML='<i class="fas fa-rotate-left mr-1"></i>Descontabilizar')}}},{once:!0})},50)}function ft(a){var e;const o=((e=document.getElementById("ph-period-filter"))==null?void 0:e.value)||ye();openModal("Eliminar Liquidación del Período",`<div class="space-y-4">
      <p class="text-sm" style="color:#374151">
        Esta acción eliminará todas las facturas del período <strong>${xe(o)}</strong>.
      </p>
      <ul class="text-sm list-disc pl-5" style="color:#DC2626">
        <li>Se eliminarán cabeceras y líneas de factura del período.</li>
        <li>Se eliminarán definitivamente los comprobantes contables en el módulo de Contabilidad.</li>
        <li>Las facturas con pagos/recaudos registrados no pueden eliminarse (debe anular sus recibos de caja primero).</li>
        <li>Esta acción no se puede deshacer.</li>
      </ul>
      <div class="form-group mb-0">
        <label class="form-label">Confirma escribiendo <strong>ELIMINAR ${esc(o)}</strong></label>
        <input id="ph-delete-period-confirm" class="form-input" placeholder="ELIMINAR ${esc(o)}">
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-danger" id="ph-delete-period-confirm-btn"><i class="fas fa-trash mr-1"></i>Eliminar Todo</button>`),setTimeout(()=>{var t;(t=document.getElementById("ph-delete-period-confirm-btn"))==null||t.addEventListener("click",async()=>{var r;const i=(((r=document.getElementById("ph-delete-period-confirm"))==null?void 0:r.value)||"").trim().toUpperCase(),s=`ELIMINAR ${o}`.toUpperCase();if(i!==s){showToast(`Debes escribir exactamente: ${s}`,"warning");return}const n=document.getElementById("ph-delete-period-confirm-btn");n&&(n.disabled=!0,n.textContent="Eliminando...");try{const d=await API.deletePhInvoicesByPeriod(o);showToast(`Período ${o}: ${d.deleted} facturas eliminadas.`,"success"),closeModal(),Te(a)}catch(d){showToast(d.message||"Error al eliminar período.","error"),n&&(n.disabled=!1,n.innerHTML='<i class="fas fa-trash mr-1"></i>Eliminar Todo')}},{once:!0})},50)}async function gt(){var i;const a=((i=document.getElementById("ph-period-filter"))==null?void 0:i.value)||ye(),[o,e]=a.split("-").map(Number);e===12?o+1:`${o}${String(e+1).padStart(2,"0")}`;let t="";try{const n=(await API.getPhProperties(!0)).filter(r=>!r.owner_id);n.length>0&&(t=`<div class="p-3 rounded-xl text-xs bg-amber-50 border border-amber-200 text-amber-800 flex items-start gap-2">
        <i class="fas fa-triangle-exclamation mt-0.5 text-amber-600"></i>
        <span><strong>Aviso contable:</strong> Hay ${n.length} unidad(es) sin propietario asignado (${n.slice(0,3).map(r=>esc(r.name||r.code)).join(", ")}${n.length>3?"...":""}). Podrás generar sus borradores, pero para contabilizarlas contablemente requerirán un propietario con NIT asignado.</span>
      </div>`)}catch{}openModal("Generar Facturas del Período",`<div class="space-y-4">
      <p class="text-sm" style="color:#374151">
        Se generará una factura en estado <strong>Borrador</strong> para cada unidad activa que no tenga factura en este período.
        Los conceptos y montos se toman de la configuración de <em>Conceptos de Facturación</em>.
      </p>
      ${t}
      <div class="grid grid-cols-2 gap-4">
        <div class="form-group mb-0">
          <label class="form-label">Período</label>
          <input id="ph-gen-period" type="month" class="form-input" value="${esc(a)}">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Fecha de Vencimiento</label>
          <input id="ph-gen-due" type="date" class="form-input" value="${esc(a+"-10")}">
        </div>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-gen-confirm-btn">
       <i class="fas fa-wand-magic-sparkles"></i> Generar
     </button>`),setTimeout(()=>{var s;(s=document.getElementById("ph-gen-confirm-btn"))==null||s.addEventListener("click",async()=>{var f,p;const n=(f=document.getElementById("ph-gen-period"))==null?void 0:f.value,r=(p=document.getElementById("ph-gen-due"))==null?void 0:p.value,d=document.getElementById("ph-gen-confirm-btn");if(!n){showToast("Selecciona un período.","warning");return}d.disabled=!0,d.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Generando...';try{const b=await API.generatePhInvoices(n,r);showToast(`${b} facturas generadas para ${xe(n)}.`,"success"),closeModal();const u=document.getElementById("ph-period-filter");u&&(u.value=n);const c=document.getElementById("ph-inv-tbody");if(c){const m=pb.escapeFilterValue(n),g=await API.getPhInvoices({filter:`period="${m}"`,perPage:200});c.innerHTML=Fe(g.items||[]),$e()}}catch(b){showToast(b.message||"Error al generar facturas.","error"),d.disabled=!1,d.innerHTML='<i class="fas fa-wand-magic-sparkles"></i> Generar'}},{once:!0})},50)}async function Be(a){var o,e,t,i;try{const[s,n]=await Promise.all([pb.get("ph_invoices",a,{expand:"property_id,property_id.owner_id,tx_id"}),API.getPhInvoiceLines(a)]),r=(o=s.expand)==null?void 0:o.property_id,d=(e=r==null?void 0:r.expand)==null?void 0:e.owner_id,f=Ie[s.status]||Ie.draft,p=s.status==="draft"&&(typeof window.can=="function"?window.can("canWrite"):!0),b=u=>{var g,l,y,$;const c=String(((l=(g=u==null?void 0:u.expand)==null?void 0:g.concept_id)==null?void 0:l.code)||"").trim().toUpperCase();if(c==="MORA")return'<span class="badge badge-orange text-xs mr-1.5" title="Interés de mora">MORA</span>';if(c)return`<span class="badge badge-purple text-xs mr-1.5" title="Concepto maestro: ${esc((($=(y=u==null?void 0:u.expand)==null?void 0:y.concept_id)==null?void 0:$.name)||"")}">${esc(c)}</span>`;const m=String((u==null?void 0:u.description)||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");return m.includes("interes")||m.includes("mora")?'<span class="badge badge-orange text-xs mr-1.5" title="Interés de mora">MORA</span>':'<span class="badge badge-gray text-xs mr-1.5" title="Concepto individual / manual">MANUAL</span>'};openModal(`Factura ${s.number}`,`<div class="space-y-4">
        <div class="grid grid-cols-2 gap-3 p-3 rounded-xl" style="background:#F8FAFF">
          <div><p class="text-xs" style="color:#6B7280">Unidad</p><p class="font-bold" style="color:#0D2137">${esc((r==null?void 0:r.name)||(r==null?void 0:r.code)||s.property_id)}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Tipo</p><p class="font-semibold" style="color:#374151">${esc((r==null?void 0:r.unit_type)||"—")}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Propietario</p><p class="font-semibold" style="color:#374151">${esc((d==null?void 0:d.name)||"—")}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Período</p><p class="font-semibold" style="color:#374151">${xe(s.period)}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Fecha</p><p class="font-semibold" style="color:#374151">${esc(s.date)}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Vence</p><p class="font-semibold" style="color:#374151">${esc(s.due_date||"—")}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Estado</p><span class="badge ${f.badge}">${f.label}</span></div>
          ${s.tx_id?`<div><p class="text-xs" style="color:#6B7280">Asiento</p><p class="font-mono text-xs" style="color:#374151">${esc(((i=(t=s.expand)==null?void 0:t.tx_id)==null?void 0:i.number)||s.tx_id)}</p></div>`:""}
        </div>
        ${p?`
          <div class="p-3 rounded-xl border flex items-center justify-between gap-3 text-xs" style="background:#FFFBEB;border-color:#FDE68A;color:#92400E">
            <div class="flex items-center gap-2">
              <i class="fas fa-pen-to-square text-amber-600 text-sm"></i>
              <span>Factura en <strong>Borrador</strong>: Puedes editar valores o eliminar conceptos antes de contabilizar. El total se recalculará automáticamente.</span>
            </div>
            <button class="btn btn-outline btn-xs flex-shrink-0 ph-inv-detail-add-concept" data-id="${esc(s.id)}" style="color:#7C3AED;border-color:#C4B5FD">
              <i class="fas fa-plus-circle mr-1"></i>Añadir concepto
            </button>
          </div>
        `:""}
        <table class="data-table text-sm">
          <thead><tr><th>Concepto</th><th class="text-right">Valor</th>${p?'<th style="width:90px" class="text-center">Acciones</th>':""}</tr></thead>
          <tbody>
            ${n.map(u=>`<tr>
              <td>${b(u)}<span class="font-medium text-gray-800">${esc(u.description)}</span></td>
              <td class="text-right font-semibold">${fmt(u.amount||0)}</td>
              ${p?`<td class="text-center">
                <div class="flex items-center justify-center gap-1">
                  <button class="btn btn-outline btn-sm ph-line-edit" data-line-id="${esc(u.id)}" data-inv-id="${esc(s.id)}" title="Editar valor o descripción"><i class="fas fa-pen"></i></button>
                  <button class="btn btn-outline btn-sm ph-line-del" data-line-id="${esc(u.id)}" data-inv-id="${esc(s.id)}" data-desc="${esc(u.description)}" title="Eliminar concepto de la factura" style="color:#DC2626;border-color:#FECACA"><i class="fas fa-trash"></i></button>
                </div>
              </td>`:""}
            </tr>`).join("")}
            <tr style="border-top:2px solid #E5E7EB">
              <td class="font-bold" style="color:#0D2137">TOTAL</td>
              <td class="text-right font-bold text-lg" style="color:#0D2137">${fmt(s.total||0)}</td>
              ${p?"<td></td>":""}
            </tr>
          </tbody>
        </table>
        <div class="p-3.5 rounded-xl border bg-gray-50 flex items-start justify-between gap-3 mt-3" style="border-color:#E5E7EB">
          <div class="flex-1">
            <p class="text-xs font-bold text-gray-700 uppercase mb-1 flex items-center gap-1.5">
              <i class="fas fa-comment-dots text-indigo-500"></i>Comentario / Pie de Factura:
            </p>
            <p class="text-xs text-gray-600 italic whitespace-pre-line" id="ph-inv-detail-note-display">${esc(s.notes||"— Sin nota individual asignada (usará el comentario configurado en la copropiedad) —")}</p>
          </div>
          ${p?`
            <button class="btn btn-outline btn-sm flex-shrink-0" id="ph-edit-inv-note-btn" title="Editar nota de esta factura">
              <i class="fas fa-pen mr-1"></i>Editar nota
            </button>
          `:""}
        </div>
      </div>`,`<div class="flex flex-wrap gap-2">
        <button class="btn btn-outline" id="ph-inv-detail-download-pdf" style="color:#DC2626;border-color:#FCA5A5"><i class="fas fa-file-pdf mr-1"></i> Descargar PDF</button>
        <button class="btn btn-outline" id="ph-inv-detail-print-statement"><i class="fas fa-print mr-1"></i> Imprimir Estado de Cuenta</button>
        <button class="btn btn-primary" id="ph-inv-detail-send-email"><i class="fas fa-envelope mr-1"></i> Enviar Correo</button>
        <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
       </div>`),setTimeout(()=>{var u,c,m,g;(u=document.getElementById("ph-inv-detail-download-pdf"))==null||u.addEventListener("click",()=>st(a)),(c=document.getElementById("ph-inv-detail-print-statement"))==null||c.addEventListener("click",()=>Nt(a,"statement")),(m=document.getElementById("ph-inv-detail-send-email"))==null||m.addEventListener("click",()=>Mt(a)),p&&((g=document.getElementById("ph-edit-inv-note-btn"))==null||g.addEventListener("click",()=>{openModal("Editar Pie de Factura",`<div class="space-y-3">
               <p class="text-xs text-gray-600">Instrucción o cuentas bancarias para el pie de esta factura:</p>
               <textarea id="ph-modal-edit-note" class="form-input text-xs font-sans" rows="4" style="resize:vertical;">${esc(s.notes||"")}</textarea>
             </div>`,`<button class="btn btn-outline" onclick="openPhInvoiceDetail('${esc(a)}')">Cancelar</button>
             <button class="btn btn-primary" id="ph-modal-save-note-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`),setTimeout(()=>{var l;(l=document.getElementById("ph-modal-save-note-btn"))==null||l.addEventListener("click",async()=>{var $;const y=((($=document.getElementById("ph-modal-edit-note"))==null?void 0:$.value)||"").trim();try{await pb.update("ph_invoices",a,{notes:y}),showToast("Nota de la factura actualizada.","success"),Be(a)}catch(E){showToast(E.message||"Error al actualizar nota.","error")}})},50)}),document.querySelectorAll(".ph-inv-detail-add-concept").forEach(l=>{l.addEventListener("click",()=>tt(l.dataset.id))}),document.querySelectorAll(".ph-line-edit").forEach(l=>{l.addEventListener("click",()=>ht(l.dataset.lineId,l.dataset.invId))}),document.querySelectorAll(".ph-line-del").forEach(l=>{const y=l;y.addEventListener("click",()=>vt(y.dataset.lineId,y.dataset.invId,y.dataset.desc))}))},40)}catch(s){showToast(s.message||"Error al cargar la factura.","error")}}async function ht(a,o){let e;try{e=await pb.get("ph_invoice_lines",a)}catch{showToast("No se pudo cargar la línea.","error");return}openModal("Editar Concepto en Borrador",`<div class="space-y-4">
      <div class="form-group mb-0">
        <label class="form-label">Descripción del Concepto <span class="text-red-500">*</span></label>
        <input id="ph-line-edit-desc" class="form-input" value="${esc(e.description||"")}">
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Valor ($) <span class="text-red-500">*</span></label>
        <input id="ph-line-edit-amount" type="number" min="0" step="1" class="form-input" value="${esc(e.amount||0)}">
      </div>
      <p class="text-xs text-gray-500 italic">
        Al guardar, el subtotal y total de la factura borrador se recalcularán automáticamente.
      </p>
    </div>`,`<button class="btn btn-outline" onclick="openPhInvoiceDetail('${esc(o)}')">Cancelar</button>
     <button class="btn btn-primary" id="ph-line-edit-save-btn"><i class="fas fa-save mr-1"></i>Guardar Cambios</button>`),setTimeout(()=>{var t;(t=document.getElementById("ph-line-edit-save-btn"))==null||t.addEventListener("click",async()=>{var r,d;const i=(((r=document.getElementById("ph-line-edit-desc"))==null?void 0:r.value)||"").trim(),s=parseFloat(((d=document.getElementById("ph-line-edit-amount"))==null?void 0:d.value)||0)||0;if(!i||s<=0){showToast("Descripción y valor (mayor a 0) son obligatorios.","warning");return}const n=document.getElementById("ph-line-edit-save-btn");n&&(n.disabled=!0,n.textContent="Guardando...");try{const f=await API.updatePhDraftInvoiceLine(a,{description:i,amount:s,account_code:e.account_code||""});showToast("Concepto actualizado y total recalculado.","success");const p=document.querySelector(`tr[data-id="${CSS.escape(o)}"]`);if(p&&(f==null?void 0:f.total)!==void 0){const b=p.querySelector("td:nth-child(5)");b&&(b.textContent=fmt(f.total))}Be(o)}catch(f){showToast(f.message||"Error al actualizar línea.","error"),n&&(n.disabled=!1,n.innerHTML='<i class="fas fa-save mr-1"></i>Guardar Cambios')}},{once:!0})},40)}async function vt(a,o,e=""){const t=e?`"${e}"`:"este concepto";if(confirm(`¿Estás seguro de eliminar el concepto ${t} de esta factura en borrador?

El total de la factura se recalculará automáticamente.`))try{const i=await API.deletePhDraftInvoiceLine(a);showToast("Concepto eliminado y total recalculado.","success");const s=document.querySelector(`tr[data-id="${CSS.escape(o)}"]`);if(s&&(i==null?void 0:i.total)!==void 0){const n=s.querySelector("td:nth-child(5)");n&&(n.textContent=fmt(i.total))}Be(o)}catch(i){showToast(i.message||"Error al eliminar concepto.","error")}}async function yt(a,o){if(!(o&&(o.dataset.submitting==="true"||o.disabled))&&confirm("¿Contabilizar esta factura? Se generará el asiento contable correspondiente.")){o&&(o.dataset.submitting="true",o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin"></i>');try{await API.postPhInvoice(a),showToast("Factura contabilizada correctamente.","success");const e=document.querySelector(`tr[data-id="${CSS.escape(a)}"]`);if(e){const t=await pb.get("ph_invoices",a,{expand:"property_id,property_id.owner_id"}),i=Ie[t.status];e.querySelector("td:nth-child(7)").innerHTML=`<span class="badge ${i.badge}">${i.label}</span>`,e.querySelector("td:nth-child(8)").innerHTML=`
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-inv-view" data-id="${esc(t.id)}" title="Ver detalle"><i class="fas fa-eye"></i></button>
          <button class="btn btn-outline btn-sm ph-inv-download-pdf" data-id="${esc(t.id)}" title="Descargar PDF" style="color:#DC2626;border-color:#FCA5A5"><i class="fas fa-file-pdf"></i></button>
          <button class="btn btn-sm ph-inv-paid" data-id="${esc(t.id)}" title="Marcar pagada"
            style="background:#EDE9FE;color:#7C3AED;border:1.5px solid #DDD6FE"><i class="fas fa-coins"></i></button>
          ${can("canApprove")?`<button class="btn btn-outline btn-sm ph-inv-unpost" data-id="${esc(t.id)}" title="Descontabilizar factura"
            style="color:#7C3AED;border-color:#DDD6FE"><i class="fas fa-rotate-left"></i></button>`:""}
          <button class="btn btn-outline btn-sm ph-inv-void" data-id="${esc(t.id)}" title="Anular"
            style="color:#DC2626;border-color:#FECACA"><i class="fas fa-ban"></i></button>
        </div>`,$e()}}catch(e){showToast(e.message||"Error al contabilizar.","error"),o&&(o.dataset.submitting="false",o.disabled=!1,o.innerHTML='<i class="fas fa-check"></i>')}}}async function Rt(a,o){var e,t;try{const[i,s]=await Promise.all([pb.get("ph_invoices",a,{expand:"property_id,property_id.owner_id"}),API.getAccounts(!0).catch(()=>[])]),n=(e=i.expand)==null?void 0:e.property_id,r=(t=n==null?void 0:n.expand)==null?void 0:t.owner_id,d=(s||[]).filter(b=>b.active!==!1&&String(b.code||"").startsWith("11")&&Number(b.level||0)>=3).sort((b,u)=>String(b.code||"").localeCompare(String(u.code||""))),f=new Date().toISOString().slice(0,10),p=fmt(i.total||0);openModal(`Registrar Recaudo — Factura ${i.number}`,`<div class="space-y-4">
        <div class="grid grid-cols-2 gap-3 p-3 rounded-xl text-xs" style="background:#F8FAFF;border:1px solid #E2E8F0">
          <div><p class="text-gray-500">Unidad</p><p class="font-bold text-gray-800">${esc((n==null?void 0:n.name)||(n==null?void 0:n.code)||"—")}</p></div>
          <div><p class="text-gray-500">Propietario</p><p class="font-semibold text-gray-800">${esc((r==null?void 0:r.name)||"—")}</p></div>
          <div><p class="text-gray-500">Período</p><p class="font-semibold text-gray-800">${xe(i.period)}</p></div>
          <div><p class="text-gray-500">Total a Recaudar</p><p class="font-bold text-sm text-indigo-700">${p}</p></div>
        </div>

        <div class="form-group mb-0">
          <label class="form-label font-semibold">Cuenta de Tesorería (Caja / Bancos) <span class="text-red-500">*</span></label>
          <select id="ph-pay-acc" class="form-input text-xs font-mono">
            ${d.map(b=>`<option value="${esc(b.id)}">${esc(b.code)} — ${esc(b.name)}</option>`).join("")}
            ${d.length?"":'<option value="">Sin cuentas de Disponible (11) activas</option>'}
          </select>
          <p class="text-xs text-gray-500 mt-1">Cuenta donde ingresa el dinero (se debitará en el Recibo de Caja RC).</p>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="form-group mb-0">
            <label class="form-label font-semibold">Fecha de Pago</label>
            <input id="ph-pay-date" type="date" class="form-input text-xs" value="${f}">
          </div>
          <div class="form-group mb-0">
            <label class="form-label font-semibold">Referencia / Comprobante</label>
            <input id="ph-pay-ref" class="form-input text-xs" placeholder="Ej. Transf. Bancolombia #1234">
          </div>
        </div>

        <div class="p-3 rounded-lg border bg-gray-50 text-xs text-gray-600 flex items-center gap-2">
          <input type="checkbox" id="ph-pay-skip-accounting" style="width:16px;height:16px;cursor:pointer">
          <label for="ph-pay-skip-accounting" class="cursor-pointer">
            Solo cambiar estado a <strong>Pagada</strong> sin generar comprobante contable (para pagos históricos o migración).
          </label>
        </div>
      </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="ph-pay-confirm-btn"><i class="fas fa-coins mr-1"></i>Confirmar Recaudo</button>`),setTimeout(()=>{var b;(b=document.getElementById("ph-pay-confirm-btn"))==null||b.addEventListener("click",async()=>{var y,$,E,R;const u=(y=document.getElementById("ph-pay-acc"))==null?void 0:y.value,c=($=document.getElementById("ph-pay-date"))==null?void 0:$.value,m=(E=document.getElementById("ph-pay-ref"))==null?void 0:E.value,g=(R=document.getElementById("ph-pay-skip-accounting"))==null?void 0:R.checked;if(!g&&!u){showToast("Selecciona la cuenta de Caja o Bancos.","warning");return}const l=document.getElementById("ph-pay-confirm-btn");l&&(l.disabled=!0,l.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Procesando recaudo...');try{const v=await API.payPhInvoice(a,{paymentAccountId:u,date:c||f,reference:m||"",skipAccounting:!!g});showToast(v.txNumber?`Recaudo registrado exitosamente (RC ${v.txNumber}).`:"Factura marcada como pagada.","success"),closeModal();const D=document.querySelector(`tr[data-id="${CSS.escape(a)}"]`);D&&(D.querySelector("td:nth-child(7)").innerHTML='<span class="badge badge-blue">Pagada</span>',D.querySelector("td:nth-child(8)").innerHTML=`
              <div class="flex gap-1">
                <button class="btn btn-outline btn-sm ph-inv-view" data-id="${esc(a)}" title="Ver detalle"><i class="fas fa-eye"></i></button>
                <button class="btn btn-outline btn-sm ph-inv-download-pdf" data-id="${esc(a)}" title="Descargar PDF" style="color:#DC2626;border-color:#FCA5A5"><i class="fas fa-file-pdf"></i></button>
              </div>`,$e())}catch(v){showToast(v.message||"Error al procesar recaudo.","error"),l&&(l.disabled=!1,l.innerHTML='<i class="fas fa-coins mr-1"></i>Confirmar Recaudo')}})},50)}catch(i){showToast(i.message||"Error al cargar datos para recaudo.","error")}}async function xt(a,o){return Rt(a)}async function wt(a,o){if(!(o&&(o.dataset.submitting==="true"||o.disabled))&&confirm("¿Descontabilizar esta factura? Volverá a estado Borrador y se eliminará su comprobante contable.")){o&&(o.dataset.submitting="true",o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin"></i>');try{await API.unpostPhInvoice(a),showToast("Factura descontabilizada correctamente.","success");const e=document.querySelector(`tr[data-id="${CSS.escape(a)}"]`);if(e){const t=Ie.draft||{badge:"badge-orange",label:"Borrador"};e.style.opacity="",e.querySelector("td:nth-child(7)").innerHTML=`<span class="badge ${t.badge}">${t.label}</span>`,e.querySelector("td:nth-child(8)").innerHTML=`
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-inv-view" data-id="${esc(a)}" title="Ver detalle"><i class="fas fa-eye"></i></button>
          <button class="btn btn-outline btn-sm ph-inv-download-pdf" data-id="${esc(a)}" title="Descargar PDF" style="color:#DC2626;border-color:#FCA5A5"><i class="fas fa-file-pdf"></i></button>
          <button class="btn btn-outline btn-sm ph-inv-edit-draft" data-id="${esc(a)}" title="Editar factura borrador (conceptos y valores)"
            style="color:#D97706;border-color:#FDE68A"><i class="fas fa-pen-to-square"></i></button>
          <button class="btn btn-outline btn-sm ph-inv-add-individual" data-id="${esc(a)}" title="Añadir concepto individual"
            style="color:#7C3AED;border-color:#C4B5FD"><i class="fas fa-plus-circle"></i></button>
          <button class="btn btn-sm ph-inv-post" data-id="${esc(a)}" title="Contabilizar"
            style="background:#ECFDF5;color:#059669;border:1.5px solid #6EE7B7"><i class="fas fa-check"></i></button>
          <button class="btn btn-outline btn-sm ph-inv-void" data-id="${esc(a)}" title="Anular"
            style="color:#DC2626;border-color:#FECACA"><i class="fas fa-ban"></i></button>
        </div>`,$e()}}catch(e){showToast(e.message||"Error al descontabilizar factura.","error"),o&&(o.dataset.submitting="false",o.disabled=!1,o.innerHTML='<i class="fas fa-rotate-left"></i>')}}}function Et(a){openModal("Anular Factura PH",`<div class="space-y-4">
      <p class="text-sm" style="color:#374151">
        <i class="fas fa-triangle-exclamation text-orange-500 mr-1"></i>
        Si la factura está contabilizada, el asiento contable también será anulado.
      </p>
      <div class="form-group mb-0">
        <label class="form-label">Motivo de anulación <span class="text-red-500">*</span></label>
        <textarea id="ph-void-reason" class="form-input" rows="3" placeholder="Describe el motivo..."></textarea>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-danger" id="ph-void-confirm-btn"><i class="fas fa-ban mr-1"></i>Anular</button>`),setTimeout(()=>{var o;(o=document.getElementById("ph-void-confirm-btn"))==null||o.addEventListener("click",async()=>{var i;const e=(((i=document.getElementById("ph-void-reason"))==null?void 0:i.value)||"").trim();if(e.length<8){showToast("Indica un motivo de al menos 8 caracteres.","warning");return}const t=document.getElementById("ph-void-confirm-btn");t&&(t.disabled=!0,t.textContent="Anulando...");try{await API.voidPhInvoice(a,e),showToast("Factura anulada.","success"),closeModal();const s=document.querySelector(`tr[data-id="${CSS.escape(a)}"]`);s&&(s.style.opacity=".55",s.querySelector("td:nth-child(7)").innerHTML='<span class="badge badge-red">Anulada</span>',s.querySelector("td:nth-child(8)").innerHTML=`
            <div class="flex gap-1">
              <button class="btn btn-outline btn-sm ph-inv-view" data-id="${esc(a)}" title="Ver detalle"><i class="fas fa-eye"></i></button>
              <button class="btn btn-outline btn-sm ph-inv-download-pdf" data-id="${esc(a)}" title="Descargar PDF" style="color:#DC2626;border-color:#FCA5A5"><i class="fas fa-file-pdf"></i></button>
            </div>`,$e())}catch(s){showToast(s.message||"Error al anular.","error"),t&&(t.disabled=!1,t.textContent="Anular")}},{once:!0})},50)}async function Ze(a){var o,e,t,i,s,n,r,d,f;a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando cartera...</div>';try{let p=function(){const I=new Date,B=I.getFullYear(),z=String(I.getMonth()+1).padStart(2,"0"),H=String(I.getDate()).padStart(2,"0");return`${B}${z}${H}`},b=function(I,B=null){var J,w,A,V,L,h,x,_,P;const z=document.getElementById("ph-cartera-integrity");if(!z)return;if(!I&&!B){z.innerHTML="";return}const H=Math.abs(Number((B==null?void 0:B.diferenciaGlobal)||0)),Q=Math.abs(Number(((J=I==null?void 0:I.totals)==null?void 0:J.diferenciaGlobal)||0)),Y=(B?H<=1:!0)&&(I?Q<=1:!0),X=B&&B.ok&&B.balanced,te=Y&&X&&(I?I.isBalanced:!0);let re=`
        <div class="rounded-2xl border transition-all overflow-hidden ${Y?"bg-emerald-50/60 border-emerald-200":"bg-rose-50/60 border-rose-200"}">
          <div class="px-4 py-3 flex flex-wrap items-center justify-between gap-3 cursor-pointer select-none" id="ph-integrity-toggle">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-xl flex items-center justify-center text-sm shadow-2xs ${Y?"bg-emerald-100 text-emerald-700":"bg-rose-100 text-rose-700"}">
                <i class="fas ${Y?"fa-shield-check":"fa-triangle-exclamation"}"></i>
              </div>
              <div>
                <span class="text-xs font-bold ${Y?"text-emerald-950":"text-rose-950"} block">
                  ${te?"Integridad Contable 100% Cuadrada (Cartera PH === Libro Auxiliar 13459501)":Y?"Integridad Contable Cuadrada Globalmente (Diferencia: $ 0,00)":"Alerta: Se detectaron inconsistencias en la auditoría contable (Ley 675 / CTCP)"}
                </span>
                <span class="text-[11px] text-gray-500 block mt-0.5">
                  ${B?`${B.balancedUnits||0}/${B.unitsCount||0} unidades en balance perfecto`:""} · Diferencia global: <strong class="${Y?"text-emerald-700":"text-rose-700"}">${j((B==null?void 0:B.diferenciaGlobal)||0)}</strong>
                </span>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" class="text-xs font-semibold px-3 py-1.5 rounded-xl border ${Y?"bg-white/80 border-emerald-200 text-emerald-800 hover:bg-emerald-100":"bg-white/80 border-rose-200 text-rose-800 hover:bg-rose-100"} transition-all flex items-center gap-1.5">
                <span id="ph-integrity-btn-label">${Y?"Ver detalles":"Ocultar detalles"}</span>
                <i class="fas fa-chevron-${Y?"down":"up"}" id="ph-integrity-icon"></i>
              </button>
            </div>
          </div>
          <div id="ph-integrity-details" class="px-4 pb-4 pt-2 border-t ${Y?"border-emerald-100 hidden":"border-rose-100"} space-y-3">
            ${B&&B.ok?`
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs ${Y?"text-emerald-900":"text-rose-900"}">
                <div>Total Cartera PH: <strong>${j(B.totalCartera)}</strong></div>
                <div>Total Libro (13459501): <strong>${j(B.totalLibro)}</strong></div>
                <div>Diferencia Global: <strong>${j(B.diferenciaGlobal)}</strong></div>
                <div>Auditoría: <span class="font-mono text-[11px]">${new Date(B.auditedAt||Date.now()).toLocaleTimeString()}</span></div>
              </div>
              ${B.mismatches&&B.mismatches.length?`
                <div class="mt-2 p-3 rounded-xl bg-white/90 border ${Y?"border-amber-200 text-amber-900":"border-rose-200 text-rose-900"} text-xs">
                  <div class="font-bold mb-1">${B.mismatches.length} unidad(es) con micro-diferencia contable por centavos:</div>
                  ${B.mismatches.map(T=>`
                    <div>Unidad ${esc(T.code)} (${esc(T.name)}): Cartera ${j(T.carteraBalance)} vs Libro ${j(T.libroBalance)} (Dif: ${j(T.diferencia)})</div>
                  `).join("")}
                </div>
              `:""}
            `:""}

            ${I?`
              <div class="pt-2 border-t ${Y?"border-emerald-100":"border-rose-100"}">
                <div class="flex items-center justify-between text-xs mb-2 ${Y?"text-emerald-900":"text-rose-900"}">
                  <span class="font-semibold"><i class="fas fa-file-invoice mr-1.5"></i>Consistencia Operativa de Facturas y Recaudos</span>
                  <span>Facturas: <strong>${((w=I.totals)==null?void 0:w.invoices)||0}</strong> | Líneas: <strong>${((A=I.totals)==null?void 0:A.lines)||0}</strong></span>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-6 gap-2 text-[11px] text-gray-700">
                  <div>Facturas Emitidas: <strong>${j(((V=I.totals)==null?void 0:V.totalFacturas)||0)}</strong></div>
                  <div>Recaudo Total: <strong class="text-emerald-800">${j(((L=I.totals)==null?void 0:L.totalRecaudado)||0)}</strong></div>
                  <div>Canceladas 100%: <strong>${j(((h=I.totals)==null?void 0:h.totalCancelado)||0)}</strong></div>
                  <div>Abonos Parciales: <strong>${j(((x=I.totals)==null?void 0:x.totalAbonosParciales)||0)}</strong></div>
                  <div>Cartera Neta: <strong class="text-purple-900">${j(((_=I.totals)==null?void 0:_.totalPendiente)||0)}</strong></div>
                  <div>Diferencia: <strong class="${Q<=1?"text-emerald-700":"text-rose-700"}">${j(((P=I.totals)==null?void 0:P.diferenciaGlobal)||0)}</strong></div>
                </div>
                ${I.mismatches&&I.mismatches.length?`
                  <div class="mt-2 text-xs text-rose-800">
                    <div class="font-semibold mb-1">Facturas descuadradas (Top ${Math.min(5,I.mismatches.length)}):</div>
                    ${I.mismatches.slice(0,5).map(T=>`<div>#${esc(T.number)} (${esc(T.period)}): Factura ${j(T.totalFactura)} vs Líneas ${j(T.totalOriginalLines||T.totalLineas)} (dif ${j(T.diferencia)})</div>`).join("")}
                  </div>
                `:""}
              </div>
            `:""}
          </div>
        </div>
      `;z.innerHTML=re;const ne=document.getElementById("ph-integrity-toggle");ne==null||ne.addEventListener("click",()=>{const T=document.getElementById("ph-integrity-details"),k=document.getElementById("ph-integrity-icon"),M=document.getElementById("ph-integrity-btn-label");if(T&&k&&M){const q=T.classList.contains("hidden");T.classList.toggle("hidden",!q),k.className=`fas fa-chevron-${q?"up":"down"}`,M.textContent=q?"Ocultar detalles":"Ver detalles"}})},u=function(I,B){const z=document.getElementById("ph-cartera-kpi-bar");if(!z)return;let H=0,Q=0,Y=0,X=0,te=0,re=0;const ne=new Map;for(const L of B){H+=Number(L.carteraExigible||0);const h=Number(L.saldoAnticipo||0);h>.01&&(Q+=h,re++);for(const[x,_]of Object.entries(L.byConcept||{})){const P=Number(_||0);P<=.01||(x==="CUOTA DE ADMINISTRACION"?Y+=P:x==="INTERES DE MORA"?X+=P:ne.set(x,(ne.get(x)||0)+P))}}Y=Math.round(Y*100)/100,X=Math.round(X*100)/100,H=Math.round(H*100)/100,Q=Math.round(Q*100)/100;let J=0;for(const L of ne.values())J+=L;J=Math.round(J*100)/100;for(const L of I){const h=Number(L.amount||0);Number(L.diasMoraRaw!==void 0?L.diasMoraRaw:L.diasMora||0)>90&&h>0&&L.estado!=="saldo_a_favor"&&(te+=h)}const w=Math.round((H-Q)*100)/100,A=J>.01;z.className=A?"grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4":"grid grid-cols-2 md:grid-cols-5 gap-3 mb-4";let V="Extras, multas y otros";if(ne.size===1){const L=Array.from(ne.keys())[0];V=L.charAt(0)+L.slice(1).toLowerCase()}else ne.size>1&&(V=`${ne.size} conceptos adicionales`);z.innerHTML=`
        <div class="p-3.5 rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
          <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
            <span>Cartera Exigible</span>
            <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-purple-50 text-purple-700">
              <i class="fas fa-coins text-xs"></i>
            </div>
          </div>
          <div class="text-lg font-black tracking-tight text-purple-950">${j(H)}</div>
          <div class="text-[11px] text-gray-400 mt-0.5">Saldo neto: ${j(w)}</div>
        </div>

        <div class="p-3.5 rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
          <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
            <span>Cuotas Admón</span>
            <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-blue-50 text-blue-700">
              <i class="fas fa-building text-xs"></i>
            </div>
          </div>
          <div class="text-lg font-black tracking-tight text-blue-950">${j(Y)}</div>
          <div class="text-[11px] text-gray-400 mt-0.5">Capital ordinario causante</div>
        </div>

        <div class="p-3.5 rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
          <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
            <span>Intereses de Mora</span>
            <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-amber-50 text-amber-700">
              <i class="fas fa-percent text-xs"></i>
            </div>
          </div>
          <div class="text-lg font-black tracking-tight text-amber-950">${j(X)}</div>
          <div class="text-[11px] text-gray-400 mt-0.5">Tasa máxima Ley 675</div>
        </div>

        ${A?`
          <div class="p-3.5 rounded-2xl border border-indigo-200/80 bg-white shadow-2xs">
            <div class="flex items-center justify-between text-xs text-indigo-700 font-semibold mb-1">
              <span>Otros Conceptos</span>
              <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-indigo-50 text-indigo-700">
                <i class="fas fa-layer-group text-xs"></i>
              </div>
            </div>
            <div class="text-lg font-black tracking-tight text-indigo-950">${j(J)}</div>
            <div class="text-[11px] text-indigo-600 font-medium mt-0.5 truncate" title="${esc(V)}">${esc(V)}</div>
          </div>
        `:""}

        <div class="p-3.5 rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
          <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
            <span>Cobro Prejurídico</span>
            <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-rose-50 text-rose-700">
              <i class="fas fa-gavel text-xs"></i>
            </div>
          </div>
          <div class="text-lg font-black tracking-tight text-rose-950">${j(te)}</div>
          <div class="text-[11px] text-rose-600 font-medium mt-0.5">Cartera &gt; 90 días</div>
        </div>

        <div class="p-3.5 rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
          <div class="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
            <span>Saldos a Favor</span>
            <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-emerald-50 text-emerald-700">
              <i class="fas fa-piggy-bank text-xs"></i>
            </div>
          </div>
          <div class="text-lg font-black tracking-tight text-emerald-950">${j(Q)}</div>
          <div class="text-[11px] text-emerald-700 font-medium mt-0.5">${re} unidades con anticipos</div>
        </div>
      `},c=function(){var M,q,ae,C;const I=((M=document.getElementById("ph-cartera-omni-search"))==null?void 0:M.value)||"",B=W(I),z=((q=document.getElementById("ph-cartera-unit-filter"))==null?void 0:q.value)||"",H=((ae=document.getElementById("ph-cartera-concept-filter"))==null?void 0:ae.value)||"",Q=((C=document.getElementById("ph-cartera-status-filter"))==null?void 0:C.value)||"ALL",Y=new Map;for(const S of v){const F=String(S.propertyId||"");Y.has(F)||Y.set(F,{deuda:0,anticipo:0,hasCritical90:!1,hasCredit:!1});const G=Y.get(F),le=Number(S.amount||0),Z=Number(S.diasMoraRaw!==void 0?S.diasMoraRaw:S.diasMora||0);S.estado==="saldo_a_favor"||le<-.01?(G.anticipo+=Math.abs(le),G.hasCredit=!0):(G.deuda+=le,Z>90&&le>0&&(G.hasCritical90=!0)),Number(S.saldoAnticipo||0)>0&&(G.hasCredit=!0)}const X=v.filter(S=>{if(z&&String(S.propertyId)!==z||H&&String(S.conceptoId||"")!==H&&oe(S.concepto||"")!==oe(H))return!1;const F=Y.get(String(S.propertyId||""))||{deuda:0,anticipo:0,hasCritical90:!1,hasCredit:!1};if(Q==="WITH_DEBT"&&F.deuda<=.01||Q==="CRITICAL_90"&&!F.hasCritical90||Q==="CREDIT_BALANCE"&&!F.hasCredit&&F.anticipo<=.01||Q==="UP_TO_DATE"&&F.deuda>.01)return!1;if(B){const G=W(S.propertyCode).includes(B),le=W(S.propertyName).includes(B),Z=W(S.ownerName).includes(B),he=W(S.ownerDoc).includes(B),ue=W(S.concepto).includes(B),me=W(S.invoiceNumber).includes(B);if(!G&&!le&&!Z&&!he&&!ue&&!me)return!1}return!0}),te=document.getElementById("ph-cartera-resumen-thead"),re=document.getElementById("ph-cartera-resumen-colgroup"),ne=document.getElementById("ph-cartera-resumen-tbody"),J=document.getElementById("ph-cartera-resumen-tfoot"),w=document.getElementById("ph-cartera-bal-meta"),A=document.getElementById("ph-cartera-bal-count-badge"),V=document.getElementById("ph-cartera-pdf-bal"),L=document.getElementById("ph-cartera-excel-bal");if(X.length===0)re&&(re.innerHTML=`
            <col style="width:170px">
            <col style="width:200px">
            <col style="width:140px">
            <col style="width:130px">
            <col style="width:140px">
            <col style="width:115px">`),te&&(te.innerHTML=`
          <tr>
            <th>Unidad</th>
            <th>Propietario / Tercero</th>
            <th class="text-right">Cartera Exigible</th>
            <th class="text-right">Saldos a Favor</th>
            <th class="text-right">Saldo Neto</th>
            <th class="text-center">Estado</th>
          </tr>`),ne&&(ne.innerHTML='<tr><td colspan="6" class="text-center py-6 text-gray-400">No se encontraron saldos para los filtros aplicados.</td></tr>'),J&&(J.innerHTML=""),w&&(w.innerHTML='<i class="fas fa-info-circle mr-1 text-purple-600"></i>Sin datos con los filtros seleccionados.'),A&&(A.textContent="0 unidades"),V&&(V.disabled=!0),L&&(L.disabled=!0),g=null,u([],[]);else{const S=new Map;for(const N of X){if(N.estado==="saldo_a_favor"||Number(N.amount||0)<-.01)continue;let U=String(N.concepto||"Concepto").trim()||"Concepto";const fe=oe(U);fe==="CUOTA DE ADMINISTRACION"?U="Cuota de administración":fe==="INTERES DE MORA"?U="Interés de mora":U=U.replace(/\s*\((?:proporcional|prorrateo)[^)]*\)/gi,"").trim()||"Concepto",S.has(fe)||S.set(fe,U)}const F=[...S.entries()].map(([N,U])=>({id:N,label:U})).sort((N,U)=>se(N.label,U.label)),G=new Map;for(const N of X){const U=[N.propertyCode,N.propertyName].filter(Boolean).join(" - ")||"Unidad",fe=`${N.propertyId}|${U}`;G.has(fe)||G.set(fe,{propertyId:N.propertyId,unidad:U,ownerName:N.ownerName||"",ownerDoc:N.ownerDoc||"",byConcept:{},carteraExigible:0,saldoAnticipo:0,totalNeto:0,maxDiasMora:0});const be=G.get(fe);!be.ownerName&&N.ownerName&&(be.ownerName=N.ownerName,be.ownerDoc=N.ownerDoc||"");const _e=Number(N.amount||0),nt=Number(N.diasMoraRaw!==void 0?N.diasMoraRaw:N.diasMora||0);if(nt>be.maxDiasMora&&_e>0&&(be.maxDiasMora=nt),N.estado==="saldo_a_favor"||_e<-.01)be.saldoAnticipo+=Math.abs(_e);else{const rt=oe(N.concepto||"Concepto");be.byConcept[rt]=(be.byConcept[rt]||0)+_e,be.carteraExigible+=_e}N.saldoAnticipo&&Number(N.saldoAnticipo)>0&&(be.saldoAnticipo=Math.max(be.saldoAnticipo,Number(N.saldoAnticipo)))}const le=[...G.values()].sort((N,U)=>N.unidad.localeCompare(U.unidad,"es")),Z={};let he=0,ue=0,me=0,pe=0;for(const N of le){N.carteraExigible=Math.round(N.carteraExigible*100)/100,N.saldoAnticipo=Math.round(N.saldoAnticipo*100)/100,N.totalNeto=Math.round((N.carteraExigible-N.saldoAnticipo)*100)/100,he+=N.carteraExigible,ue+=N.saldoAnticipo,me+=N.totalNeto,N.saldoAnticipo>.01&&pe++;for(const U of F)Z[U.id]=(Z[U.id]||0)+Number(N.byConcept[U.id]||0)}he=Math.round(he*100)/100,ue=Math.round(ue*100)/100,me=Math.round(me*100)/100,A&&(A.textContent=`${le.length} ${le.length===1?"unidad":"unidades"}`),w&&(w.innerHTML=`Unidades: <strong>${le.length}</strong> · Cartera Exigible: <strong class="text-purple-950 font-bold">${j(he)}</strong>${ue>0?` · Saldos a favor: <strong class="text-emerald-700 font-semibold">-${j(ue)} (${pe} unidades)</strong>`:""} · Saldo neto CxC: <strong class="text-gray-950 font-black">${j(me)}</strong>`),re&&(re.innerHTML=`
            <col style="width:170px">
            <col style="width:200px">
            ${F.map(()=>'<col style="width:135px">').join("")}
            <col style="width:145px">
            <col style="width:135px">
            <col style="width:145px">
            <col style="width:115px">`),te&&(te.innerHTML=`
          <tr>
            <th>Unidad</th>
            <th>Propietario / Tercero</th>
            ${F.map(N=>`<th class="text-right">${esc(N.label)}</th>`).join("")}
            <th class="text-right text-purple-950 font-bold bg-purple-50/50">Cartera Exigible</th>
            <th class="text-right text-emerald-900 font-bold bg-emerald-50/50">Saldos a Favor</th>
            <th class="text-right text-gray-900 font-bold bg-gray-100/60">Saldo Neto</th>
            <th class="text-center">Estado</th>
          </tr>`),ne&&(ne.innerHTML=le.map(N=>{const U=N.saldoAnticipo>0&&N.carteraExigible<=0,fe=N.maxDiasMora>90&&N.carteraExigible>0;return`
            <tr class="${U?"bg-emerald-50/20":fe?"bg-rose-50/15":"hover:bg-gray-50/50"} transition-colors">
              <td class="font-semibold text-gray-900">${esc(N.unidad)}</td>
              <td>
                <span class="text-xs font-medium text-gray-800">${esc(N.ownerName||"—")}</span>
                ${N.ownerDoc?`<br><span class="text-[11px] text-gray-400 font-mono">${esc(N.ownerDoc)}</span>`:""}
              </td>
              ${F.map(be=>{const _e=Number(N.byConcept[be.id]||0);return Math.abs(_e)<.01?'<td class="text-right text-gray-300 font-mono">—</td>':`<td class="text-right font-medium font-mono text-gray-800">${j(_e)}</td>`}).join("")}
              <td class="text-right font-bold font-mono text-purple-950 bg-purple-50/20">
                ${N.carteraExigible>0?j(N.carteraExigible):"—"}
              </td>
              <td class="text-right font-semibold font-mono text-emerald-700 bg-emerald-50/20">
                ${N.saldoAnticipo>0?`(${j(N.saldoAnticipo)})`:"—"}
              </td>
              <td class="text-right font-black font-mono bg-gray-50/40 ${N.totalNeto<0?"text-emerald-700":N.totalNeto>0?"text-gray-900":"text-gray-400"}">
                ${N.totalNeto<0?`(${j(Math.abs(N.totalNeto))})`:j(N.totalNeto)}
              </td>
              <td class="text-center">
                ${U?'<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800" title="Saldo a favor disponible para cuotas futuras"><i class="fas fa-piggy-bank mr-1"></i>A favor</span>':fe?'<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800" title="Cartera mayor a 90 días (Cobro prejurídico Ley 675)"><i class="fas fa-gavel mr-1"></i>Prejurídico</span>':N.carteraExigible>0?'<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800" title="Mora corriente"><i class="fas fa-clock mr-1"></i>En mora</span>':'<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800" title="Sin deuda pendiente"><i class="fas fa-check mr-1"></i>Al día</span>'}
              </td>
            </tr>`}).join("")),J&&(J.innerHTML=`
            <tr class="bg-gray-100/90 border-t-2 border-gray-300">
              <td colspan="2" class="font-bold text-gray-900">Total general (${le.length} unidades)</td>
              ${F.map(N=>{const U=Number(Z[N.id]||0);return`<td class="font-bold font-mono text-right text-gray-900">${U?j(U):"—"}</td>`}).join("")}
              <td class="font-black font-mono text-right text-purple-950 bg-purple-100/60">${j(he)}</td>
              <td class="font-bold font-mono text-right text-emerald-700 bg-emerald-100/60">${ue>0?`(${j(ue)})`:"—"}</td>
              <td class="font-black font-mono text-right text-gray-950 bg-gray-200/70">${me<0?`(${j(Math.abs(me))})`:j(me)}</td>
              <td></td>
            </tr>`),g={concepts:F,rows:le,totalByConcept:Z,grandExigible:he,grandAnticipos:ue,grandNeto:me},V&&(V.disabled=!1),L&&(L.disabled=!1),u(X,le)}const h=document.getElementById("ph-cartera-detalle-tbody"),x=document.getElementById("ph-cartera-detalle-tfoot"),_=document.getElementById("ph-cartera-aging-meta"),P=document.getElementById("ph-cartera-aging-count-badge"),T=document.getElementById("ph-cartera-pdf-aging"),k=document.getElementById("ph-cartera-excel-aging");if(X.length===0)h&&(h.innerHTML='<tr><td colspan="9" class="text-center py-6 text-gray-400">No se encontró cartera por edades para los filtros aplicados.</td></tr>'),x&&(x.innerHTML=""),_&&(_.innerHTML='<i class="fas fa-info-circle mr-1 text-amber-600"></i>Sin datos con los filtros seleccionados.'),P&&(P.textContent="0 unidades"),T&&(T.disabled=!0),k&&(k.disabled=!0),l=null;else{const S=ue=>{const me=Number(ue||0);return me<0?"por_vencer":me<=30?"b0_30":me<=60?"b31_60":me<=90?"b61_90":"b90p"},F={};for(const ue of X){const me=S(ue.diasMoraRaw!==void 0?ue.diasMoraRaw:ue.diasMora),pe=Number(ue.amount||0),N=[ue.propertyCode,ue.propertyName].filter(Boolean).join(" - ")||"Unidad";let U=String(ue.concepto||"Concepto").trim();const fe=oe(U);fe==="CUOTA DE ADMINISTRACION"?U="Cuota de administración":fe==="INTERES DE MORA"?U="Interés de mora":U=U.replace(/\s*\((?:proporcional|prorrateo)[^)]*\)/gi,"").trim()||"Concepto",F[N]||(F[N]={}),F[N][U]||(F[N][U]={unidad:N,ownerName:ue.ownerName||"",ownerDoc:ue.ownerDoc||"",concepto:U,por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0});const be=F[N][U];!be.ownerName&&ue.ownerName&&(be.ownerName=ue.ownerName,be.ownerDoc=ue.ownerDoc||""),me==="por_vencer"?be.por_vencer+=pe:me==="b0_30"?be.de_0_a_30+=pe:me==="b31_60"?be.de_31_a_60+=pe:me==="b61_90"?be.de_61_a_90+=pe:me==="b90p"&&(be.mayor_a_90+=pe),be.total+=pe}const G=[],le=[];let Z={por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};const he=Object.keys(F).sort((ue,me)=>ue.localeCompare(me,"es"));he.forEach(ue=>{const me=F[ue];let pe={por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};le.push(`<tr class="bg-gray-100/70 border-t border-gray-200">
            <td colspan="9" class="font-bold px-3 py-1.5 text-xs text-gray-800">
              <i class="fas fa-building mr-1.5 text-purple-600"></i>${esc(ue)}
            </td>
          </tr>`),Object.keys(me).sort(se).forEach(N=>{const U=me[N],fe=Number(U.mayor_a_90||0)>0;le.push(`<tr class="hover:bg-gray-50/50 transition-colors">
              <td class="font-semibold text-gray-900">${esc(U.unidad)}</td>
              <td>
                <span class="text-xs font-medium text-gray-800">${esc(U.ownerName||"—")}</span>
                ${U.ownerDoc?`<br><span class="text-[11px] text-gray-400 font-mono">${esc(U.ownerDoc)}</span>`:""}
              </td>
              <td class="text-gray-700">${esc(U.concepto)}</td>
              <td class="text-right font-mono ${U.por_vencer>0?"text-emerald-700 font-medium":"text-gray-400"}">${U.por_vencer?j(U.por_vencer):"—"}</td>
              <td class="text-right font-mono ${U.de_0_a_30>0?"text-gray-800 font-medium":"text-gray-400"}">${U.de_0_a_30?j(U.de_0_a_30):"—"}</td>
              <td class="text-right font-mono ${U.de_31_a_60>0?"text-amber-800 font-medium":"text-gray-400"}">${U.de_31_a_60?j(U.de_31_a_60):"—"}</td>
              <td class="text-right font-mono ${U.de_61_a_90>0?"text-orange-800 font-medium":"text-gray-400"}">${U.de_61_a_90?j(U.de_61_a_90):"—"}</td>
              <td class="text-right font-mono ${fe?"text-rose-700 font-bold":"text-gray-400"}">
                ${U.mayor_a_90?j(U.mayor_a_90):"—"}
                ${fe?'<span class="ml-1 inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-100 text-rose-800" title="Tramo mayor a 90 días (Pase a Cobro Prejurídico Ley 675)">Prejurídico</span>':""}
              </td>
              <td class="text-right font-bold font-mono text-gray-900">${j(U.total)}</td>
            </tr>`),G.push({...U}),pe.por_vencer+=U.por_vencer,pe.de_0_a_30+=U.de_0_a_30,pe.de_31_a_60+=U.de_31_a_60,pe.de_61_a_90+=U.de_61_a_90,pe.mayor_a_90+=U.mayor_a_90,pe.total+=U.total}),le.push(`<tr class="bg-amber-50/40 border-b border-gray-200">
            <td colspan="3" class="font-bold text-xs text-amber-950">Subtotal ${esc(ue)}</td>
            <td class="font-bold font-mono text-right text-emerald-800">${pe.por_vencer?j(pe.por_vencer):"—"}</td>
            <td class="font-bold font-mono text-right text-gray-900">${pe.de_0_a_30?j(pe.de_0_a_30):"—"}</td>
            <td class="font-bold font-mono text-right text-amber-900">${pe.de_31_a_60?j(pe.de_31_a_60):"—"}</td>
            <td class="font-bold font-mono text-right text-orange-900">${pe.de_61_a_90?j(pe.de_61_a_90):"—"}</td>
            <td class="font-bold font-mono text-right text-rose-900">${pe.mayor_a_90?j(pe.mayor_a_90):"—"}</td>
            <td class="font-black font-mono text-right text-gray-900">${j(pe.total)}</td>
          </tr>`),Z.por_vencer+=pe.por_vencer,Z.de_0_a_30+=pe.de_0_a_30,Z.de_31_a_60+=pe.de_31_a_60,Z.de_61_a_90+=pe.de_61_a_90,Z.mayor_a_90+=pe.mayor_a_90,Z.total+=pe.total}),P&&(P.textContent=`${he.length} ${he.length===1?"unidad":"unidades"}`),_&&(_.innerHTML=`Unidades con cartera: <strong>${he.length}</strong> · Total Cartera por Edades: <strong class="text-amber-950 font-bold">${j(Z.total)}</strong> · Crítico &gt; 90d: <strong class="text-rose-700">${j(Z.mayor_a_90)}</strong>`),h&&(h.innerHTML=le.join("")),x&&(x.innerHTML=`
            <tr class="bg-gray-100 border-t-2 border-gray-300">
              <td colspan="3" class="font-black text-gray-900">Total General Cartera por Edades</td>
              <td class="font-bold font-mono text-right text-emerald-800">${Z.por_vencer?j(Z.por_vencer):"—"}</td>
              <td class="font-bold font-mono text-right text-gray-900">${Z.de_0_a_30?j(Z.de_0_a_30):"—"}</td>
              <td class="font-bold font-mono text-right text-amber-900">${Z.de_31_a_60?j(Z.de_31_a_60):"—"}</td>
              <td class="font-bold font-mono text-right text-orange-900">${Z.de_61_a_90?j(Z.de_61_a_90):"—"}</td>
              <td class="font-bold font-mono text-right text-rose-900">${Z.mayor_a_90?j(Z.mayor_a_90):"—"}</td>
              <td class="font-black font-mono text-right text-gray-900">${j(Z.total)}</td>
            </tr>`),l={rows:G,totals:Z},T&&(T.disabled=!1),k&&(k.disabled=!1)}};const m=await API.getPhProperties(!1);a.innerHTML=`
      <!-- KPI Bar Contable Ley 675 -->
      <div id="ph-cartera-kpi-bar" class="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
        <div class="p-3.5 rounded-2xl border border-purple-100 bg-purple-50/40 animate-pulse col-span-2 md:col-span-5 text-xs text-purple-700 font-medium">
          <i class="fas fa-spinner fa-spin mr-1.5"></i>Cargando métricas de cartera...
        </div>
      </div>

      <!-- Barra de Control Unificada (Estilo Devoluciones) -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-2xs p-4 space-y-3.5 mb-4">
        <!-- Fila 1: Segmented Tabs (Izquierda) + Fecha de Corte & Refrescar (Derecha) -->
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div class="inline-flex p-1 bg-gray-100 rounded-xl text-xs font-semibold select-none" id="ph-cartera-type-tabs">
            <button class="px-3.5 py-1.5 rounded-lg transition-all ph-cartera-tab-btn active bg-white shadow-2xs text-purple-900 font-bold" data-tab="resumen">
              <i class="fas fa-table-list mr-1.5 text-purple-600"></i> Saldos Cuentas por Cobrar
            </button>
            <button class="px-3.5 py-1.5 rounded-lg transition-all ph-cartera-tab-btn text-gray-600 hover:text-gray-900 font-semibold" data-tab="detalle">
              <i class="fas fa-hourglass-half mr-1.5 text-amber-600"></i> Cartera por Edades
            </button>
          </div>
          <div class="flex items-center gap-2.5 flex-wrap">
            <span class="text-xs font-medium text-gray-500 select-none">Fecha de corte:</span>
            <div class="relative">
              <input id="ph-cartera-to" type="date" class="form-input text-xs py-1.5 px-3 rounded-xl border-gray-200 bg-gray-50/60 focus:bg-white text-gray-800 font-medium shadow-2xs" value="${new Date().toISOString().slice(0,10)}">
            </div>
            <button id="ph-cartera-refresh-btn" class="btn btn-primary btn-sm text-xs font-semibold py-1.5 px-3.5 rounded-xl shadow-2xs flex items-center gap-1.5">
              <i class="fas fa-rotate"></i> Actualizar
            </button>
          </div>
        </div>

        <!-- Fila 2: Omni-Search + Selector Unidad + Selector Concepto + Selector Estado -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div class="md:col-span-5 relative">
            <i class="fas fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs"></i>
            <input id="ph-cartera-omni-search" type="text" class="w-full pl-8 pr-7 py-2 text-xs rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all outline-none" placeholder="Buscar por unidad (ej: 101), torre, propietario o cédula...">
            <button id="ph-cartera-search-clear" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs hidden" title="Limpiar búsqueda">
              <i class="fas fa-xmark"></i>
            </button>
          </div>
          <div class="md:col-span-3">
            <select id="ph-cartera-unit-filter" class="w-full py-2 px-3 text-xs rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-purple-400 transition-all outline-none text-gray-700 font-medium">
              <option value="">— Todas las unidades —</option>
              ${m.map(I=>`<option value="${esc(I.id)}">${esc(I.code)} - ${esc(I.name)}</option>`).join("")}
            </select>
          </div>
          <div class="md:col-span-2">
            <select id="ph-cartera-concept-filter" class="w-full py-2 px-3 text-xs rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-purple-400 transition-all outline-none text-gray-700 font-medium">
              <option value="">Todos los Conceptos</option>
            </select>
          </div>
          <div class="md:col-span-2">
            <select id="ph-cartera-status-filter" class="w-full py-2 px-3 text-xs rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-purple-400 transition-all outline-none text-gray-700 font-medium">
              <option value="ALL">Todos los Estados</option>
              <option value="WITH_DEBT">Con Saldo Pendiente</option>
              <option value="CRITICAL_90">Cobro Prejurídico (&gt;90d)</option>
              <option value="CREDIT_BALANCE">Saldos a Favor (Anticipos)</option>
              <option value="UP_TO_DATE">Al Día (Sin saldo)</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Banner de Auditoría e Integridad Contable (Progressive Disclosure) -->
      <div id="ph-cartera-integrity" class="mb-4"></div>

      <!-- Tab Content: Saldos Cuentas por Cobrar -->
      <div id="ph-cartera-resumen" class="cartera-tab-content">
        <div class="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
          <div class="px-5 py-3.5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3 bg-gray-50/40">
            <div class="flex items-center gap-2">
              <span class="font-bold text-sm text-gray-900">Saldos CxC PH por Unidad y Concepto</span>
              <span id="ph-cartera-bal-count-badge" class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-purple-100 text-purple-800">0 unidades</span>
            </div>
            <div class="flex items-center gap-2">
              <button class="btn btn-outline btn-sm rounded-xl text-gray-700 hover:text-emerald-700 border-gray-200 hover:border-emerald-300" id="ph-cartera-excel-bal" disabled title="Exportar vista filtrada a Excel">
                <i class="fas fa-file-excel mr-1.5 text-emerald-600"></i> Excel
              </button>
              <button class="btn btn-outline btn-sm rounded-xl text-gray-700 hover:text-rose-700 border-gray-200 hover:border-rose-300" id="ph-cartera-pdf-bal" disabled title="Exportar vista filtrada a PDF">
                <i class="fas fa-file-pdf mr-1.5 text-rose-600"></i> PDF
              </button>
            </div>
          </div>
          <div id="ph-cartera-bal-meta" class="px-5 py-2.5 border-b border-gray-100 text-xs text-gray-500 bg-white">
            <i class="fas fa-spinner fa-spin mr-1.5"></i>Cargando saldos...
          </div>
          <div class="overflow-x-auto">
            <table class="data-table w-full text-xs" id="ph-cartera-resumen-table">
              <colgroup id="ph-cartera-resumen-colgroup">
                <col style="width:180px">
                <col style="width:230px">
                <col style="width:160px">
              </colgroup>
              <thead id="ph-cartera-resumen-thead">
                <tr>
                  <th>Unidad</th>
                  <th>Propietario / Tercero</th>
                  <th class="text-right">Total general</th>
                </tr>
              </thead>
              <tbody id="ph-cartera-resumen-tbody">
                <tr><td colspan="3" class="text-center py-6 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando cartera...</td></tr>
              </tbody>
              <tfoot id="ph-cartera-resumen-tfoot"></tfoot>
            </table>
          </div>
        </div>
      </div>

      <!-- Tab Content: Cartera por Edades -->
      <div id="ph-cartera-detalle" class="cartera-tab-content" style="display:none">
        <div class="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
          <div class="px-5 py-3.5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3 bg-gray-50/40">
            <div class="flex items-center gap-2">
              <span class="font-bold text-sm text-gray-900">Cartera por Edades PH por Concepto</span>
              <span id="ph-cartera-aging-count-badge" class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">0 unidades</span>
            </div>
            <div class="flex items-center gap-2">
              <button class="btn btn-outline btn-sm rounded-xl text-gray-700 hover:text-emerald-700 border-gray-200 hover:border-emerald-300" id="ph-cartera-excel-aging" disabled title="Exportar vista filtrada a Excel">
                <i class="fas fa-file-excel mr-1.5 text-emerald-600"></i> Excel
              </button>
              <button class="btn btn-outline btn-sm rounded-xl text-gray-700 hover:text-rose-700 border-gray-200 hover:border-rose-300" id="ph-cartera-pdf-aging" disabled title="Exportar vista filtrada a PDF">
                <i class="fas fa-file-pdf mr-1.5 text-rose-600"></i> PDF
              </button>
            </div>
          </div>
          <div id="ph-cartera-aging-meta" class="px-5 py-2.5 border-b border-gray-100 text-xs text-gray-500 bg-white">
            <i class="fas fa-hourglass-half mr-1.5 text-amber-500"></i>Distribución por vencer / 0-30 / 31-60 / 61-90 / más de 90 días (Ley 675).
          </div>
          <div class="overflow-x-auto">
            <table class="data-table w-full text-xs" id="ph-cartera-detalle-table">
              <thead>
                <tr>
                  <th>Unidad</th>
                  <th>Propietario / Tercero</th>
                  <th>Concepto</th>
                  <th class="text-right">Por Vencer</th>
                  <th class="text-right">0-30 días</th>
                  <th class="text-right">31-60 días</th>
                  <th class="text-right">61-90 días</th>
                  <th class="text-right">Más de 90 (Prejurídico)</th>
                  <th class="text-right">Total</th>
                </tr>
              </thead>
              <tbody id="ph-cartera-detalle-tbody">
                <tr><td colspan="9" class="text-center py-6 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando cartera por edades...</td></tr>
              </tbody>
              <tfoot id="ph-cartera-detalle-tfoot"></tfoot>
            </table>
          </div>
        </div>
      </div>`,a.querySelectorAll(".ph-cartera-tab-btn").forEach(I=>{I.addEventListener("click",()=>{a.querySelectorAll(".ph-cartera-tab-btn").forEach(H=>{const Q=H===I;H.classList.toggle("active",Q),H.classList.toggle("bg-white",Q),H.classList.toggle("shadow-2xs",Q),H.classList.toggle("text-purple-900",Q),H.classList.toggle("font-bold",Q),H.classList.toggle("text-gray-600",!Q),H.classList.toggle("font-semibold",!Q)});const B=I.dataset.tab;a.querySelectorAll(".cartera-tab-content").forEach(H=>H.style.display="none");const z=a.querySelector(`#ph-cartera-${B}`);z&&(z.style.display="")})});let g=null,l=null;async function y(){var B,z,H,Q,Y,X,te,re,ne,J;if(!((B=g==null?void 0:g.rows)!=null&&B.length)){showToast("No hay datos para exportar en Saldos CxC.","warning");return}const I=typeof getPdfCtorOrWarn=="function"?getPdfCtorOrWarn():null;if(I)try{const w=typeof getPdfHeaderContext=="function"?await getPdfHeaderContext():{companyName:"GRAVY",companyNit:"N/A",companyAddress:"",softwareName:"GRAVY v2.0",userName:String(sessionStorage.getItem("user_name")||"Usuario").trim(),generatedAt:new Date().toLocaleString("es-CO")},A=new I({orientation:"landscape",unit:"pt",format:"letter"}),V=document.getElementById("ph-cartera-unit-filter"),L=((Q=(H=(z=V==null?void 0:V.selectedOptions)==null?void 0:z[0])==null?void 0:H.textContent)==null?void 0:Q.trim())||"Todas las unidades",h=((Y=document.getElementById("ph-cartera-to"))==null?void 0:Y.value)||new Date().toISOString().slice(0,10),x=(te=(X=document.getElementById("ph-cartera-omni-search"))==null?void 0:X.value)==null?void 0:te.trim(),_=document.getElementById("ph-cartera-status-filter"),P=_&&_.value!=="ALL"?(J=(ne=(re=_.selectedOptions)==null?void 0:re[0])==null?void 0:ne.textContent)==null?void 0:J.trim():"",T=[`Unidad: ${L}`,`Fecha de corte: ${h}`];x&&T.push(`Búsqueda: "${x}"`),P&&T.push(`Estado: ${P}`);const k=typeof drawPdfHeader=="function"?drawPdfHeader(A,w,{title:"Copropiedades - Saldos CxC por Concepto (Vista Filtrada)",subtitles:T}):{marginLeft:24,marginRight:A.internal.pageSize.getWidth()-24,startY:50},M=[["Unidad","Propietario / Tercero",...g.concepts.map(C=>C.label),"Cartera Exigible","Saldos a Favor","Saldo Neto","Estado"]],q=M[0].length,ae=g.rows.map(C=>{const S=C.ownerName?C.ownerDoc?`${C.ownerName} (${C.ownerDoc})`:C.ownerName:"—",F=C.saldoAnticipo>0&&C.carteraExigible<=0?"A favor":C.maxDiasMora>90&&C.carteraExigible>0?"Prejurídico (>90d)":C.carteraExigible>0?"En mora":"Al día";return[C.unidad,S,...g.concepts.map(G=>{const le=Number(C.byConcept[G.id]||0);return le?typeof fmtPdfNum=="function"?fmtPdfNum(le):fmt(le):""}),typeof fmtPdfNum=="function"?fmtPdfNum(C.carteraExigible||0):fmt(C.carteraExigible||0),C.saldoAnticipo>0?`(${typeof fmtPdfNum=="function"?fmtPdfNum(C.saldoAnticipo):fmt(C.saldoAnticipo)})`:"",typeof fmtPdfNum=="function"?fmtPdfNum(C.totalNeto||0):fmt(C.totalNeto||0),F]});ae.push(["TOTAL GENERAL","",...g.concepts.map(C=>{const S=Number(g.totalByConcept[C.id]||0);return S?typeof fmtPdfNum=="function"?fmtPdfNum(S):fmt(S):""}),typeof fmtPdfNum=="function"?fmtPdfNum(g.grandExigible||0):fmt(g.grandExigible||0),g.grandAnticipos>0?`(${typeof fmtPdfNum=="function"?fmtPdfNum(g.grandAnticipos):fmt(g.grandAnticipos)})`:"",typeof fmtPdfNum=="function"?fmtPdfNum(g.grandNeto||0):fmt(g.grandNeto||0),""]),A.autoTable({startY:k.startY,head:M,body:ae,theme:"plain",margin:{top:k.startY,left:k.marginLeft,right:24,bottom:24},styles:{font:"helvetica",fontSize:7,textColor:[55,55,55],cellPadding:2.2,lineWidth:0},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:7.2,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:95,halign:"left"},1:{cellWidth:125,halign:"left"}},didParseCell:C=>{if(C.column.index>=2&&C.column.index<q-1?C.cell.styles.halign="right":C.column.index===q-1&&(C.cell.styles.halign="center"),C.section!=="body")return;C.row.index===ae.length-1&&(C.cell.styles.fontStyle="bold",C.cell.styles.fillColor=[236,236,236],C.cell.styles.textColor=[13,33,55],C.cell.styles.lineWidth={top:.2},C.cell.styles.lineColor=[13,33,55])},didDrawPage:C=>{typeof drawPdfFooter=="function"&&drawPdfFooter(A,C.pageNumber)}}),A.save(`ph_saldos_cxc_${p()}.pdf`)}catch(w){showToast(`Error al generar PDF: ${w.message}`,"error")}}async function $(){var B,z,H,Q,Y,X,te,re,ne,J;if(!((B=g==null?void 0:g.rows)!=null&&B.length)){showToast("No hay datos para exportar en Saldos CxC.","warning");return}const I=window.XLSX;if(!I){showToast("La librería XLSX no se encuentra disponible.","error");return}try{const w=document.getElementById("ph-cartera-unit-filter"),A=((Q=(H=(z=w==null?void 0:w.selectedOptions)==null?void 0:z[0])==null?void 0:H.textContent)==null?void 0:Q.trim())||"Todas las unidades",V=((Y=document.getElementById("ph-cartera-to"))==null?void 0:Y.value)||new Date().toISOString().slice(0,10),L=(te=(X=document.getElementById("ph-cartera-omni-search"))==null?void 0:X.value)==null?void 0:te.trim(),h=document.getElementById("ph-cartera-status-filter"),x=h&&h.value!=="ALL"?(J=(ne=(re=h.selectedOptions)==null?void 0:re[0])==null?void 0:ne.textContent)==null?void 0:J.trim():"",_=typeof getPdfHeaderContext=="function"?await getPdfHeaderContext():typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{},P=String((_==null?void 0:_.companyName)||sessionStorage.getItem("company_name")||"COPROPIEDAD").trim(),T=String((_==null?void 0:_.companyNit)||"").trim(),k=[];k.push([P.toUpperCase(),T?`NIT: ${T}`:""]),k.push(["SALDOS CUENTAS POR COBRAR PH POR CONCEPTO (VISTA FILTRADA)"]);const M=[`Fecha de Corte: ${V}`,`Filtro Unidad: ${A}`];L&&M.push(`Búsqueda: "${L}"`),x&&M.push(`Estado: ${x}`),M.push(`Generado: ${new Date().toLocaleString("es-CO")}`),k.push(M),k.push([]),k.push(["Unidad","Propietario / Tercero","Documento",...g.concepts.map(C=>C.label),"Cartera Exigible","Saldos a Favor (Anticipos)","Saldo Neto","Estado"]),g.rows.forEach(C=>{const S=C.saldoAnticipo>0&&C.carteraExigible<=0?"A favor":C.maxDiasMora>90&&C.carteraExigible>0?"Prejurídico (>90d)":C.carteraExigible>0?"En mora":"Al día";k.push([C.unidad,C.ownerName||"—",C.ownerDoc||"—",...g.concepts.map(F=>Number(C.byConcept[F.id]||0)),Number(C.carteraExigible||0),Number(C.saldoAnticipo?-C.saldoAnticipo:0),Number(C.totalNeto||0),S])}),k.push(["TOTAL GENERAL","","",...g.concepts.map(C=>Number(g.totalByConcept[C.id]||0)),Number(g.grandExigible||0),Number(g.grandAnticipos?-g.grandAnticipos:0),Number(g.grandNeto||0),""]);const q=I.utils.aoa_to_sheet(k);q["!cols"]=[{wch:20},{wch:30},{wch:15},...g.concepts.map(()=>({wch:18})),{wch:18},{wch:18},{wch:18},{wch:16}];const ae=I.utils.book_new();I.utils.book_append_sheet(ae,q,"Saldos CxC PH"),I.writeFile(ae,`ph_saldos_cxc_${p()}.xlsx`),showToast("Saldos CxC exportados exitosamente a Excel.","success")}catch(w){showToast(`Error al exportar Excel: ${w.message}`,"error")}}async function E(){var B,z,H,Q,Y,X,te,re,ne,J,w;if(!((B=l==null?void 0:l.rows)!=null&&B.length)){showToast("No hay datos para exportar en Cartera por Edades.","warning");return}const I=typeof getPdfCtorOrWarn=="function"?getPdfCtorOrWarn():null;if(I)try{const A=typeof getPdfHeaderContext=="function"?await getPdfHeaderContext():{companyName:"GRAVY",companyNit:"N/A",companyAddress:"",softwareName:"GRAVY v2.0",userName:String(sessionStorage.getItem("user_name")||"Usuario").trim(),generatedAt:new Date().toLocaleString("es-CO")},V=new I({orientation:"landscape",unit:"pt",format:"letter"}),L=document.getElementById("ph-cartera-unit-filter"),h=((Q=(H=(z=L==null?void 0:L.selectedOptions)==null?void 0:z[0])==null?void 0:H.textContent)==null?void 0:Q.trim())||"Todas las unidades",x=((Y=document.getElementById("ph-cartera-to"))==null?void 0:Y.value)||new Date().toISOString().slice(0,10),_=(te=(X=document.getElementById("ph-cartera-omni-search"))==null?void 0:X.value)==null?void 0:te.trim(),P=document.getElementById("ph-cartera-status-filter"),T=P&&P.value!=="ALL"?(J=(ne=(re=P.selectedOptions)==null?void 0:re[0])==null?void 0:ne.textContent)==null?void 0:J.trim():"",k=[`Unidad: ${h}`,`Fecha de corte: ${x}`];_&&k.push(`Búsqueda: "${_}"`),T&&k.push(`Estado: ${T}`);const M=typeof drawPdfHeader=="function"?drawPdfHeader(V,A,{title:"Copropiedades - Cartera por Edades (Vista Filtrada)",subtitles:k}):{marginLeft:24,marginRight:V.internal.pageSize.getWidth()-24,startY:50},q=l.rows,ae=[];let C=null,S={por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};for(let F=0;F<q.length;F++){const G=q[F];C!==G.unidad&&(C=G.unidad,S={por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0});const le=G.ownerName?G.ownerDoc?`${G.ownerName} (${G.ownerDoc})`:G.ownerName:"—";ae.push([G.unidad,le,G.concepto,typeof fmtPdfNum=="function"?fmtPdfNum(G.por_vencer||0):fmt(G.por_vencer||0),typeof fmtPdfNum=="function"?fmtPdfNum(G.de_0_a_30||0):fmt(G.de_0_a_30||0),typeof fmtPdfNum=="function"?fmtPdfNum(G.de_31_a_60||0):fmt(G.de_31_a_60||0),typeof fmtPdfNum=="function"?fmtPdfNum(G.de_61_a_90||0):fmt(G.de_61_a_90||0),typeof fmtPdfNum=="function"?fmtPdfNum(G.mayor_a_90||0):fmt(G.mayor_a_90||0),typeof fmtPdfNum=="function"?fmtPdfNum(G.total||0):fmt(G.total||0)]),S.por_vencer+=G.por_vencer,S.de_0_a_30+=G.de_0_a_30,S.de_31_a_60+=G.de_31_a_60,S.de_61_a_90+=G.de_61_a_90,S.mayor_a_90+=G.mayor_a_90,S.total+=G.total,((w=q[F+1])==null?void 0:w.unidad)!==C&&ae.push([`Subtotal ${C}`,"","",typeof fmtPdfNum=="function"?fmtPdfNum(S.por_vencer):fmt(S.por_vencer),typeof fmtPdfNum=="function"?fmtPdfNum(S.de_0_a_30):fmt(S.de_0_a_30),typeof fmtPdfNum=="function"?fmtPdfNum(S.de_31_a_60):fmt(S.de_31_a_60),typeof fmtPdfNum=="function"?fmtPdfNum(S.de_61_a_90):fmt(S.de_61_a_90),typeof fmtPdfNum=="function"?fmtPdfNum(S.mayor_a_90):fmt(S.mayor_a_90),typeof fmtPdfNum=="function"?fmtPdfNum(S.total):fmt(S.total)])}ae.push(["TOTAL","","",typeof fmtPdfNum=="function"?fmtPdfNum(l.totals.por_vencer||0):fmt(l.totals.por_vencer||0),typeof fmtPdfNum=="function"?fmtPdfNum(l.totals.de_0_a_30||0):fmt(l.totals.de_0_a_30||0),typeof fmtPdfNum=="function"?fmtPdfNum(l.totals.de_31_a_60||0):fmt(l.totals.de_31_a_60||0),typeof fmtPdfNum=="function"?fmtPdfNum(l.totals.de_61_a_90||0):fmt(l.totals.de_61_a_90||0),typeof fmtPdfNum=="function"?fmtPdfNum(l.totals.mayor_a_90||0):fmt(l.totals.mayor_a_90||0),typeof fmtPdfNum=="function"?fmtPdfNum(l.totals.total||0):fmt(l.totals.total||0)]),V.autoTable({startY:M.startY,head:[["Unidad","Propietario / Tercero","Concepto","Por Vencer","0-30","31-60","61-90","Más de 90","Total"]],body:ae,theme:"plain",margin:{top:M.startY,left:M.marginLeft,right:24,bottom:24},styles:{font:"helvetica",fontSize:7,textColor:[55,55,55],cellPadding:2.4,lineWidth:0},headStyles:{fillColor:[230,230,230],textColor:[13,33,55],fontStyle:"bold",fontSize:7.2,lineWidth:{bottom:.25}},columnStyles:{0:{cellWidth:110,halign:"left"},1:{cellWidth:144,halign:"left"},2:{cellWidth:130,halign:"left"},3:{cellWidth:60,halign:"right"},4:{cellWidth:60,halign:"right"},5:{cellWidth:60,halign:"right"},6:{cellWidth:60,halign:"right"},7:{cellWidth:60,halign:"right"},8:{cellWidth:60,halign:"right"}},didParseCell:F=>{if(F.column.index>=3&&(F.cell.styles.halign="right"),F.section!=="body")return;const G=F.row.index===ae.length-1,le=String(F.row.raw[0]||"").startsWith("Subtotal ");(G||le)&&(F.cell.styles.fontStyle="bold",F.cell.styles.fillColor=[236,236,236],F.cell.styles.textColor=[13,33,55],F.cell.styles.lineWidth={top:.2},F.cell.styles.lineColor=[13,33,55])},didDrawPage:F=>{typeof drawPdfFooter=="function"&&drawPdfFooter(V,F.pageNumber)}}),V.save(`ph_cartera_edades_${p()}.pdf`)}catch(A){showToast(`Error al generar PDF: ${A.message}`,"error")}}async function R(){var B,z,H,Q,Y,X,te,re,ne,J,w;if(!((B=l==null?void 0:l.rows)!=null&&B.length)){showToast("No hay datos para exportar en Cartera por Edades.","warning");return}const I=window.XLSX;if(!I){showToast("La librería XLSX no se encuentra disponible.","error");return}try{const A=document.getElementById("ph-cartera-unit-filter"),V=((Q=(H=(z=A==null?void 0:A.selectedOptions)==null?void 0:z[0])==null?void 0:H.textContent)==null?void 0:Q.trim())||"Todas las unidades",L=((Y=document.getElementById("ph-cartera-to"))==null?void 0:Y.value)||new Date().toISOString().slice(0,10),h=(te=(X=document.getElementById("ph-cartera-omni-search"))==null?void 0:X.value)==null?void 0:te.trim(),x=document.getElementById("ph-cartera-status-filter"),_=x&&x.value!=="ALL"?(J=(ne=(re=x.selectedOptions)==null?void 0:re[0])==null?void 0:ne.textContent)==null?void 0:J.trim():"",P=typeof getPdfHeaderContext=="function"?await getPdfHeaderContext():typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{},T=String((P==null?void 0:P.companyName)||sessionStorage.getItem("company_name")||"COPROPIEDAD").trim(),k=String((P==null?void 0:P.companyNit)||"").trim(),M=l.rows,q=[];q.push([T.toUpperCase(),k?`NIT: ${k}`:""]),q.push(["CARTERA POR EDADES PH POR CONCEPTO Y UNIDAD (VISTA FILTRADA)"]);const ae=[`Fecha de Corte: ${L}`,`Filtro Unidad: ${V}`];h&&ae.push(`Búsqueda: "${h}"`),_&&ae.push(`Estado: ${_}`),ae.push(`Generado: ${new Date().toLocaleString("es-CO")}`),q.push(ae),q.push([]),q.push(["Unidad","Propietario / Tercero","Documento","Concepto","Por Vencer","0 a 30 días","31 a 60 días","61 a 90 días","Más de 90 días","Total"]);let C=null,S={por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0};for(let le=0;le<M.length;le++){const Z=M[le];C!==Z.unidad&&(C=Z.unidad,S={por_vencer:0,de_0_a_30:0,de_31_a_60:0,de_61_a_90:0,mayor_a_90:0,total:0}),q.push([Z.unidad,Z.ownerName||"—",Z.ownerDoc||"—",Z.concepto,Number(Z.por_vencer||0),Number(Z.de_0_a_30||0),Number(Z.de_31_a_60||0),Number(Z.de_61_a_90||0),Number(Z.mayor_a_90||0),Number(Z.total||0)]),S.por_vencer+=Number(Z.por_vencer||0),S.de_0_a_30+=Number(Z.de_0_a_30||0),S.de_31_a_60+=Number(Z.de_31_a_60||0),S.de_61_a_90+=Number(Z.de_61_a_90||0),S.mayor_a_90+=Number(Z.mayor_a_90||0),S.total+=Number(Z.total||0),((w=M[le+1])==null?void 0:w.unidad)!==C&&(q.push([`Subtotal ${C}`,"","","SUBTOTAL UNIDAD",S.por_vencer,S.de_0_a_30,S.de_31_a_60,S.de_61_a_90,S.mayor_a_90,S.total]),q.push([]))}q.push(["TOTAL GENERAL","","","TOTAL CARTERA COPROPIEDAD",Number(l.totals.por_vencer||0),Number(l.totals.de_0_a_30||0),Number(l.totals.de_31_a_60||0),Number(l.totals.de_61_a_90||0),Number(l.totals.mayor_a_90||0),Number(l.totals.total||0)]);const F=I.utils.aoa_to_sheet(q);F["!cols"]=[{wch:22},{wch:30},{wch:15},{wch:25},{wch:16},{wch:16},{wch:16},{wch:16},{wch:16},{wch:18}];const G=I.utils.book_new();I.utils.book_append_sheet(G,F,"Cartera por Edades"),I.writeFile(G,`ph_cartera_edades_${p()}.xlsx`),showToast("Cartera por Edades exportada exitosamente a Excel.","success")}catch(A){showToast(`Error al exportar Excel: ${A.message}`,"error")}}let v=[],D=[],O=null,ee=null;const oe=I=>{let B=String(I||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s*\((?:proporcional|prorrateo)[^)]*\)/gi,"").replace(/\s+/g," ").trim().toUpperCase();return B.includes("ADMINISTRA")?"CUOTA DE ADMINISTRACION":B.includes("INTERES")&&B.includes("MORA")?"INTERES DE MORA":B},W=I=>String(I||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim(),se=(I,B)=>{const z=W(I),H=W(B),Q=z.includes("cuota de administracion")||z.includes("cuota administracion"),Y=H.includes("cuota de administracion")||H.includes("cuota administracion"),X=z.includes("interes de mora")||z.includes("intereses de mora")||z.includes("interes mora")||z.includes("intereses mora"),te=H.includes("interes de mora")||H.includes("intereses de mora")||H.includes("interes mora")||H.includes("intereses mora");return Q&&!Y?-1:!Q&&Y?1:X&&!te?-1:!X&&te?1:I.localeCompare(B,"es")};async function K(I=!1){var Y;const B=document.getElementById("ph-cartera-refresh-btn"),z=((Y=document.getElementById("ph-cartera-to"))==null?void 0:Y.value)||"";B&&(B.disabled=!0,B.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Actualizando...');const H=document.getElementById("ph-cartera-resumen-tbody"),Q=document.getElementById("ph-cartera-detalle-tbody");H&&(H.innerHTML='<tr><td colspan="3" class="text-center py-6 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando saldos al corte...</td></tr>'),Q&&(Q.innerHTML='<tr><td colspan="9" class="text-center py-6 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando cartera por edades...</td></tr>');try{const{openParties:X,cartera:te,integrity:re,sysIntegrity:ne}=await API.getPhCarteraBundle("","",z,{forceRefresh:I});v=(X||[]).filter(w=>w.estado!=="cancelado"),D=te||[],O=re,ee=ne,b(re,ne);const J=document.getElementById("ph-cartera-concept-filter");if(J){const w=J.value;J.innerHTML=`<option value="">Todos los Conceptos</option>${te.map(A=>`<option value="${esc(A.conceptoId)}">${esc(A.concepto)}</option>`).join("")}`,J.value=w}c()}catch(X){console.error(X),showToast(`Error al cargar cartera: ${X.message}`,"error"),H&&(H.innerHTML=`<tr><td colspan="3" class="text-center py-6 text-rose-500">${esc(X.message)}</td></tr>`),Q&&(Q.innerHTML=`<tr><td colspan="9" class="text-center py-6 text-rose-500">${esc(X.message)}</td></tr>`)}finally{B&&(B.disabled=!1,B.innerHTML='<i class="fas fa-rotate"></i> Actualizar')}}let ie=null;const de=document.getElementById("ph-cartera-omni-search"),ce=document.getElementById("ph-cartera-search-clear");de==null||de.addEventListener("input",()=>{ce&&ce.classList.toggle("hidden",!de.value),clearTimeout(ie),ie=setTimeout(()=>{c()},150)}),ce==null||ce.addEventListener("click",()=>{de&&(de.value=""),ce.classList.add("hidden"),c()}),(o=document.getElementById("ph-cartera-unit-filter"))==null||o.addEventListener("change",c),(e=document.getElementById("ph-cartera-concept-filter"))==null||e.addEventListener("change",c),(t=document.getElementById("ph-cartera-status-filter"))==null||t.addEventListener("change",c),(i=document.getElementById("ph-cartera-refresh-btn"))==null||i.addEventListener("click",()=>K(!0)),(s=document.getElementById("ph-cartera-to"))==null||s.addEventListener("change",()=>K(!0)),(n=document.getElementById("ph-cartera-pdf-bal"))==null||n.addEventListener("click",y),(r=document.getElementById("ph-cartera-excel-bal"))==null||r.addEventListener("click",$),(d=document.getElementById("ph-cartera-pdf-aging"))==null||d.addEventListener("click",E),(f=document.getElementById("ph-cartera-excel-aging"))==null||f.addEventListener("click",R),K()}catch(p){a.innerHTML=`<div class="p-6 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${esc(p.message)}</div>`}}async function De(a){var o,e,t,i,s,n;a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>';try{const r=await API.getPhProperties(!1),d=can("canWrite"),f=r.filter(E=>E.active!==!1),p=f.length,b=r.length-p,u=Math.round(f.reduce((E,R)=>E+Number(R.coef_participacion||0),0)*1e4)/1e4,c=Math.abs(u-100)<=.01,m=c?"#059669":u>100.01?"#DC2626":"#D97706",g=c?"#ECFDF5":u>100.01?"#FEE2E2":"#FEF3C7",l=Array.from(new Set(r.map(E=>String(E.tower||"").trim()).filter(Boolean))).sort();a.innerHTML=`
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        ${ge("Total unidades",r.length,"fas fa-building","#7C3AED","#F5F3FF")}
        ${ge("Activas",p,"fas fa-check-circle","#059669","#ECFDF5")}
        ${ge("Inactivas",b,"fas fa-pause-circle","#C46516","#FFF8F0")}
        ${ge("Coef. Total (Ley 675)",`${u.toFixed(4)}%`,"fas fa-chart-pie",m,g)}
      </div>
      ${!c&&p>0?`
        <div class="mb-4 p-3 rounded-xl border text-xs flex items-center justify-between gap-2"
          style="background:${g};border-color:${m}33;color:${m}">
          <span><i class="fas fa-triangle-exclamation mr-1.5"></i>
            <strong>Alerta Ley 675 (Art. 25):</strong> La suma de coeficientes de unidades activas es <strong>${u.toFixed(4)}%</strong> (debe sumar exactamente 100.0000%).
          </span>
        </div>`:""}
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="px-5 py-3 border-b flex items-center justify-between flex-wrap gap-2" style="border-color:#F0F0F0">
          <span class="font-bold text-sm" style="color:#0D2137">Unidades Habitacionales</span>
          <div class="flex gap-2 flex-wrap">
            <input id="ph-unit-search" class="form-input text-sm" placeholder="Buscar..." style="max-width:170px">
            <select id="ph-unit-type-filter" class="form-input text-sm" style="max-width:140px">
              <option value="">Todos los tipos</option>
              ${Xe.map(E=>`<option value="${E}">${E}</option>`).join("")}
            </select>
            ${l.length?`
              <select id="ph-unit-tower-filter" class="form-input text-sm" style="max-width:130px">
                <option value="">Todas las torres</option>
                ${l.map(E=>`<option value="${esc(E)}">${esc(E)}</option>`).join("")}
              </select>`:""}
            <select id="ph-unit-status-filter" class="form-input text-sm" style="max-width:130px">
              <option value="">Todos estados</option>
              <option value="active">Activas</option>
              <option value="inactive">Inactivas</option>
            </select>
            ${d?`
            <button class="btn btn-outline btn-sm" id="ph-unit-import-btn" title="Cargar unidades masivamente desde Excel o CSV">
              <i class="fas fa-file-excel mr-1 text-emerald-600"></i>Carga Masiva
            </button>
            <button class="btn btn-primary btn-sm" id="ph-unit-add-btn">
              <i class="fas fa-plus mr-1"></i>Nueva Unidad
            </button>`:""}
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table" id="ph-unidades-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Tipo</th>
                <th>Apartamento</th>
                <th>Coef. %</th>
                <th>Cuota Admin.</th>
                <th>F. Entrega</th>
                <th>Propietario</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="ph-units-tbody">
              ${qe(r,d)}
            </tbody>
          </table>
        </div>
      </div>`;const y=()=>{var ee,oe,W,se;const E=(((ee=document.getElementById("ph-unit-search"))==null?void 0:ee.value)||"").toLowerCase(),R=((oe=document.getElementById("ph-unit-type-filter"))==null?void 0:oe.value)||"",v=((W=document.getElementById("ph-unit-tower-filter"))==null?void 0:W.value)||"",D=((se=document.getElementById("ph-unit-status-filter"))==null?void 0:se.value)||"",O=r.filter(K=>{var de,ce;if(R&&K.unit_type!==R||v&&String(K.tower||"").trim()!==v)return!1;const ie=K.active!==!1;return!(D==="active"&&!ie||D==="inactive"&&ie||E&&!`${K.code||""} ${K.name||""} ${K.apartment||""} ${K.tower||""} ${K.matricula_inmobiliaria||""} ${K.assigned_parking||""} ${((ce=(de=K.expand)==null?void 0:de.owner_id)==null?void 0:ce.name)||""}`.toLowerCase().includes(E))});document.getElementById("ph-units-tbody").innerHTML=qe(O,d),d&&(a.querySelectorAll(".ph-unit-edit").forEach(K=>{K.addEventListener("click",()=>Le(K.dataset.id,a))}),a.querySelectorAll(".ph-unit-mobile").forEach(K=>{K.addEventListener("click",()=>ke(K.dataset.id,a))}),a.querySelectorAll(".ph-unit-toggle").forEach(K=>{K.addEventListener("click",()=>Ue(K.dataset.id,K.dataset.active==="true",a))}))};(o=document.getElementById("ph-unit-search"))==null||o.addEventListener("input",debounce(y,150)),(e=document.getElementById("ph-unit-type-filter"))==null||e.addEventListener("change",y),(t=document.getElementById("ph-unit-tower-filter"))==null||t.addEventListener("change",y),(i=document.getElementById("ph-unit-status-filter"))==null||i.addEventListener("change",y),(s=document.getElementById("ph-unit-import-btn"))==null||s.addEventListener("click",()=>{typeof window._openMassPhUnitsImportModal=="function"&&window._openMassPhUnitsImportModal()}),(n=document.getElementById("ph-unit-add-btn"))==null||n.addEventListener("click",()=>Le(null,a)),d&&(a.querySelectorAll(".ph-unit-edit").forEach(E=>{E.addEventListener("click",()=>Le(E.dataset.id,a))}),a.querySelectorAll(".ph-unit-mobile").forEach(E=>{E.addEventListener("click",()=>ke(E.dataset.id,a))}),a.querySelectorAll(".ph-unit-toggle").forEach(E=>{E.addEventListener("click",()=>Ue(E.dataset.id,E.dataset.active==="true",a))}));const $=document.getElementById("ph-unidades-table");$&&window.makeTableSortable($)}catch(r){a.innerHTML=`<div class="p-6 text-center" style="color:#EF4444">${esc(r.message)}</div>`}}function qe(a,o=can("canWrite")){return a.length?a.map(e=>{var n;const t=(n=e.expand)==null?void 0:n.owner_id,i=e.active!==!1,s=e.delivery_date?String(e.delivery_date).slice(0,10):"";return`<tr>
      <td class="font-mono text-xs font-bold">${esc(e.code)}</td>
      <td>
        <div class="font-semibold" style="color:#0D2137">${esc(e.name)}</div>
        ${e.matricula_inmobiliaria||e.assigned_parking?`
          <div class="text-[11px] flex flex-wrap gap-1.5 mt-0.5" style="color:#6B7280">
            ${e.matricula_inmobiliaria?`<span class="font-mono">Mat: ${esc(e.matricula_inmobiliaria)}</span>`:""}
            ${e.assigned_parking?`<span><i class="fas fa-square-parking mr-0.5"></i>${esc(e.assigned_parking)}</span>`:""}
          </div>`:""}
      </td>
      <td><span class="badge badge-gray">${esc(e.unit_type||"—")}</span></td>
      <td class="text-sm font-semibold">${esc(e.apartment||"—")}</td>
      <td class="text-sm text-right">${e.coef_participacion?fmtN(e.coef_participacion)+"%":"—"}</td>
      <td class="text-sm text-right font-semibold" style="color:#E87D1E">${e.admin_fee?fmt(e.admin_fee):"—"}</td>
      <td class="text-xs text-center">${s?`<span class="badge badge-blue" title="Fecha de entrega material">${esc(s)}</span>`:'<span class="text-gray-400">—</span>'}</td>
      <td class="text-sm">${esc((t==null?void 0:t.name)||"—")}</td>
      <td><span class="badge ${i?"badge-green":"badge-gray"}">${i?"Activa":"Inactiva"}</span></td>
      <td>
        ${o?`<div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-unit-edit" data-id="${esc(e.id)}" title="Editar">
            <i class="fas fa-pen"></i>
          </button>
          <button class="btn btn-outline btn-sm ph-unit-mobile" data-id="${esc(e.id)}" title="Accesos App Móvil (Propietario / Inquilino)"
            style="color:#1B4332;border-color:#A7F3D0">
            <i class="fas fa-mobile-screen-button"></i>
          </button>
          <button class="btn btn-outline btn-sm ph-unit-toggle" data-id="${esc(e.id)}"
            data-active="${i}" title="${i?"Desactivar":"Activar"}"
            style="${i?"color:#DC2626;border-color:#FECACA":"color:#059669;border-color:#6EE7B7"}">
            <i class="fas ${i?"fa-toggle-on":"fa-toggle-off"}"></i>
          </button>
        </div>`:'<span class="text-xs" style="color:#9CA3AF">Solo lectura</span>'}
      </td>
    </tr>`}).join(""):'<tr><td colspan="10" class="text-center py-10" style="color:#9CA3AF">No hay unidades registradas.</td></tr>'}async function Le(a,o){if(!can("canWrite")){showToast("No tienes permisos para guardar unidades.","warning");return}let e=null,t=[];try{[t]=await Promise.all([API.getTerceros(),a?pb.get("ph_properties",a).then(n=>{e=n}):Promise.resolve()]),t=(t||[]).filter(n=>{if(e&&e.owner_id===n.id)return!0;const r=String(n.role||"").toLowerCase();return!(r==="proveedor"||r==="empleado")})}catch{showToast("Error al cargar datos de la unidad.","error");return}const i=e?"Editar Unidad":"Nueva Unidad";openModal(i,`<div class="grid grid-cols-2 gap-4">
      <div class="form-group">
        <label class="form-label">Código <span class="text-red-500">*</span></label>
        <input id="pu-code" class="form-input" value="${esc((e==null?void 0:e.code)||"")}" placeholder="Ej: 101, P-02">
      </div>
      <div class="form-group">
        <label class="form-label">Nombre <span class="text-red-500">*</span></label>
        <input id="pu-name" class="form-input" value="${esc((e==null?void 0:e.name)||"")}" placeholder="Ej: Apartamento 101">
      </div>
      <div class="form-group">
        <label class="form-label">Tipo <span class="text-red-500">*</span></label>
        <select id="pu-type" class="form-input">
          ${Xe.map(n=>`<option value="${n}" ${(e==null?void 0:e.unit_type)===n?"selected":""}>${n}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Torre</label>
        <input id="pu-tower" class="form-input" value="${esc((e==null?void 0:e.tower)||"")}" placeholder="Ej: Torre 1, A, Norte">
      </div>
      <div class="form-group">
        <label class="form-label">Piso / Nivel</label>
        <input id="pu-floor" class="form-input" value="${esc((e==null?void 0:e.floor)||"")}" placeholder="Ej: 1, 2, PB, S1">
      </div>
      <div class="form-group">
        <label class="form-label">Apartamento (número sin torre)</label>
        <input id="pu-apartment" class="form-input" value="${esc((e==null?void 0:e.apartment)||"")}" placeholder="Ej: 101, 305, PB-01">
      </div>
      <div class="form-group">
        <label class="form-label">Matrícula Inmobiliaria (ORIP)</label>
        <input id="pu-matricula" class="form-input font-mono" value="${esc((e==null?void 0:e.matricula_inmobiliaria)||"")}" placeholder="Ej: 050N-20458912">
      </div>
      <div class="form-group">
        <label class="form-label">Parqueadero Asignado</label>
        <input id="pu-parking" class="form-input" value="${esc((e==null?void 0:e.assigned_parking)||"")}" placeholder="Ej: P-104, S1-12">
      </div>
      <div class="form-group">
        <label class="form-label">Coef. Participación (%)</label>
        <input id="pu-coef" type="number" step="0.0001" min="0" max="100" class="form-input"
          value="${esc((e==null?void 0:e.coef_participacion)??"")}" placeholder="0.0000">
      </div>
      <div class="form-group">
        <label class="form-label">Cuota Administración (valor fijo)</label>
        <input id="pu-admin-fee" type="number" min="0" step="0.01" class="form-input"
          value="${esc((e==null?void 0:e.admin_fee)??"")}" placeholder="0.00">
        <p class="text-xs mt-1" style="color:#6B7280">Si se completa, esta unidad pagará este valor fijo en vez del coeficiente.</p>
      </div>
      <div class="form-group">
        <label class="form-label">Área (m²)</label>
        <input id="pu-area" type="number" min="0" step="0.01" class="form-input"
          value="${esc((e==null?void 0:e.area_m2)??"")}" placeholder="0.00">
      </div>
      <div class="form-group">
        <label class="form-label">Estado</label>
        <select id="pu-active" class="form-input">
          <option value="true"  ${(e==null?void 0:e.active)!==!1?"selected":""}>Activa</option>
          <option value="false" ${(e==null?void 0:e.active)===!1?"selected":""}>Inactiva</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Propietario</label>
        <select id="pu-owner" class="form-input">
          <option value="">— Sin asignar —</option>
          ${t.map(n=>`<option value="${esc(n.id)}" ${(e==null?void 0:e.owner_id)===n.id?"selected":""}>${esc(n.name)} (${esc(n.doc_number||"N/A")})</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Arrendatario / Residente</label>
        <select id="pu-occupant" class="form-input">
          <option value="">— Sin asignar —</option>
          ${t.map(n=>`<option value="${esc(n.id)}" ${(e==null?void 0:e.occupant_id)===n.id?"selected":""}>${esc(n.name)} (${esc(n.doc_number||"N/A")})</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Fecha de Entrega</label>
        <input id="pu-delivery-date" type="date" class="form-input"
          value="${esc(e!=null&&e.delivery_date?String(e.delivery_date).slice(0,10):"")}">
        <p class="text-xs mt-1" style="color:#6B7280">Si la entrega ocurrió en el mes de facturación, se causará la expensa proporcional a los días transcurridos.</p>
      </div>
      <div class="form-group">
        <label class="form-label">Notas</label>
        <textarea id="pu-notes" class="form-input" rows="2" placeholder="Observaciones...">${esc((e==null?void 0:e.notes)||"")}</textarea>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pu-save-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`);const s=document.getElementById("pu-save-btn");s==null||s.addEventListener("click",async()=>{var u,c,m,g,l,y,$,E,R,v,D,O,ee,oe,W,se;const n=(((u=document.getElementById("pu-code"))==null?void 0:u.value)||"").trim(),r=(((c=document.getElementById("pu-name"))==null?void 0:c.value)||"").trim(),d=((m=document.getElementById("pu-type"))==null?void 0:m.value)||"APARTAMENTO";if(!n||!r){showToast("Código y nombre son obligatorios.","warning");return}const f=((g=document.getElementById("pu-owner"))==null?void 0:g.value)||"",p=((l=document.getElementById("pu-occupant"))==null?void 0:l.value)||"",b={code:n,name:r,unit_type:d,tower:(((y=document.getElementById("pu-tower"))==null?void 0:y.value)||"").trim(),floor:((($=document.getElementById("pu-floor"))==null?void 0:$.value)||"").trim(),apartment:(((E=document.getElementById("pu-apartment"))==null?void 0:E.value)||"").trim(),matricula_inmobiliaria:(((R=document.getElementById("pu-matricula"))==null?void 0:R.value)||"").trim(),assigned_parking:(((v=document.getElementById("pu-parking"))==null?void 0:v.value)||"").trim(),coef_participacion:parseFloat(((D=document.getElementById("pu-coef"))==null?void 0:D.value)||"0")||0,admin_fee:parseFloat(((O=document.getElementById("pu-admin-fee"))==null?void 0:O.value)||"0")||0,area_m2:parseFloat(((ee=document.getElementById("pu-area"))==null?void 0:ee.value)||"0")||0,delivery_date:(((oe=document.getElementById("pu-delivery-date"))==null?void 0:oe.value)||"").trim()||null,owner_id:f||null,occupant_id:p||null,notes:((W=document.getElementById("pu-notes"))==null?void 0:W.value)||"",active:((se=document.getElementById("pu-active"))==null?void 0:se.value)==="true"};s.setAttribute("disabled","true"),s.textContent="Guardando...";try{if(b.active&&b.coef_participacion>0){const ie=(await API.getPhProperties(!0).catch(()=>[])||[]).filter(ce=>!e||ce.id!==e.id).reduce((ce,I)=>ce+Number(I.coef_participacion||0),0),de=Math.round((ie+b.coef_participacion)*1e4)/1e4;if(de>100.01&&!confirm(`Advertencia Ley 675: Con este coeficiente, el total de unidades activas sumará ${de.toFixed(4)}% (supera el 100%). ¿Deseas guardar de todas formas?`)){s.removeAttribute("disabled"),s.textContent="Guardar";return}}if(e&&e.id)await pb.update("ph_properties",e.id,b),await API.logAudit("UPDATE","PhProperty",e.id,`Unidad ${n} actualizada`),showToast("Unidad actualizada.","success");else{const K=await pb.create("ph_properties",b);await API.logAudit("CREATE","PhProperty",K.id,`Nueva unidad ${n}`),showToast("Unidad creada.","success")}closeModal(),De(o)}catch(K){showToast(K.message||"Error al guardar.","error"),s.removeAttribute("disabled"),s.textContent="Guardar"}})}async function Ue(a,o,e){if(!can("canWrite")){showToast("No tienes permisos para actualizar unidades.","warning");return}const t=o?"desactivar":"activar";if(confirm(`¿${t.charAt(0).toUpperCase()+t.slice(1)} esta unidad?`))try{await pb.update("ph_properties",a,{active:!o}),showToast(`Unidad ${t}da.`,"success"),De(e)}catch(i){showToast(i.message||"Error.","error")}}async function ke(a,o){var n,r;let e=null,t=[];try{[e,t]=await Promise.all([pb.get("ph_properties",a,{expand:"owner_id,occupant_id"}),API.getPhMobileUsersByProperty(a).catch(()=>[])])}catch{showToast("Error al cargar accesos móviles.","error");return}const i=(n=e.expand)==null?void 0:n.owner_id,s=(r=e.expand)==null?void 0:r.occupant_id;openModal(`Accesos App Móvil — ${esc(e.name)} (${esc(e.code)})`,`<div class="space-y-4">
      <div class="p-3 rounded-xl border text-xs" style="background:#FBF9F5;border-color:#E5E7EB">
        <p class="font-bold" style="color:#1B4332"><i class="fas fa-shield-halved mr-1"></i>Colección separada (<code>ph_mobile_users</code>)</p>
        <p class="mt-0.5" style="color:#6B7280">Estos usuarios solo pueden iniciar sesión en la App Móvil de Copropiedades, nunca en el ERP de escritorio.</p>
      </div>
      <div class="space-y-2 max-h-48 overflow-y-auto">
        ${t.length?t.map(d=>`
          <div class="flex items-center justify-between p-2.5 rounded-xl border text-xs" style="border-color:#E5E7EB">
            <div>
              <span class="badge ${d.resident_type==="PROPIETARIO"?"badge-green":"badge-blue"} mr-1">${esc(d.resident_type)}</span>
              <strong>${esc(d.full_name)}</strong> · <span class="font-mono">${esc(d.email)}</span>
              <div class="mt-0.5" style="color:#6B7280">
                Doc: ${esc(d.doc_number)} · ${d.can_vote?"Vota":"Sin voto"} · ${d.can_view_billing?"Ve cartera":"Sin cartera"}
                ${d.expires_at?` · Expira: <strong>${esc(d.expires_at)}</strong>`:" · Sin vencimiento"}
              </div>
            </div>
            <button class="btn btn-outline btn-sm ph-mob-toggle" data-id="${esc(d.id)}" data-active="${d.active!==!1}">
              <span class="badge ${d.active!==!1?"badge-green":"badge-red"}">${d.active!==!1?"Activo":"Suspendido"}</span>
            </button>
          </div>`).join(""):'<p class="text-xs text-center py-4" style="color:#9CA3AF">Sin usuarios móviles asignados a esta unidad.</p>'}
      </div>
      <div class="border-t pt-3" style="border-color:#E5E7EB">
        <p class="font-bold text-xs uppercase tracking-wider mb-2" style="color:#0D2137">Crear nuevo acceso móvil</p>
        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <label class="form-label">Tipo de Residente</label>
            <select id="pmu-type" class="form-input">
              <option value="PROPIETARIO">Propietario</option>
              <option value="INQUILINO">Inquilino (Temporal)</option>
              <option value="AUTORIZADO">Autorizado</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Nombre completo <span class="text-red-500">*</span></label>
            <input id="pmu-name" class="form-input" value="${esc((i==null?void 0:i.name)||"")}">
          </div>
          <div class="form-group">
            <label class="form-label">Documento <span class="text-red-500">*</span></label>
            <input id="pmu-doc" class="form-input" value="${esc((i==null?void 0:i.doc_number)||"")}">
          </div>
          <div class="form-group">
            <label class="form-label">Correo electrónico <span class="text-red-500">*</span></label>
            <input id="pmu-email" type="email" class="form-input" value="${esc((i==null?void 0:i.email)||"")}">
          </div>
          <div class="form-group">
            <label class="form-label">Contraseña inicial <span class="text-red-500">*</span></label>
            <input id="pmu-pass" type="password" class="form-input" placeholder="Mín. 8 caracteres">
          </div>
          <div class="form-group">
            <label class="form-label">Fecha de vencimiento (Inquilinos)</label>
            <input id="pmu-exp" type="date" class="form-input">
          </div>
          <div class="col-span-2 flex gap-4 text-xs">
            <label class="flex items-center gap-1.5 cursor-pointer"><input id="pmu-bill" type="checkbox" checked> Puede consultar cartera/facturas</label>
            <label class="flex items-center gap-1.5 cursor-pointer"><input id="pmu-vote" type="checkbox" checked> Puede votar en asambleas</label>
          </div>
        </div>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
     <button class="btn btn-primary" id="pmu-create-btn"><i class="fas fa-user-plus mr-1"></i>Crear Acceso Móvil</button>`),setTimeout(()=>{var f;const d=document.getElementById("pmu-type");d==null||d.addEventListener("change",()=>{const p=d.value==="INQUILINO";document.getElementById("pmu-vote").checked=!p,document.getElementById("pmu-bill").checked=!p,p&&s?(document.getElementById("pmu-name").value=s.name||"",document.getElementById("pmu-doc").value=s.doc_number||"",document.getElementById("pmu-email").value=s.email||""):!p&&i&&(document.getElementById("pmu-name").value=i.name||"",document.getElementById("pmu-doc").value=i.doc_number||"",document.getElementById("pmu-email").value=i.email||"")}),document.querySelectorAll(".ph-mob-toggle").forEach(p=>{p.addEventListener("click",async()=>{const b=p;try{await pb.update("ph_mobile_users",b.dataset.id,{active:b.dataset.active!=="true"}),showToast("Estado de acceso móvil actualizado.","success"),ke(a,o)}catch(u){showToast(u.message||"Error.","error")}})}),(f=document.getElementById("pmu-create-btn"))==null||f.addEventListener("click",async()=>{var g,l,y,$,E,R,v;const p=(g=document.getElementById("pmu-email"))==null?void 0:g.value.trim(),b=((l=document.getElementById("pmu-pass"))==null?void 0:l.value)||"",u=(y=document.getElementById("pmu-name"))==null?void 0:y.value.trim(),c=($=document.getElementById("pmu-doc"))==null?void 0:$.value.trim(),m=(d==null?void 0:d.value)||"PROPIETARIO";if(!p||b.length<8||!u||!c){showToast("Completa nombre, documento, correo y contraseña (mín. 8 caracteres).","warning");return}try{await pb.create("ph_mobile_users",{email:p,password:b,passwordConfirm:b,full_name:u,doc_number:c,resident_type:m,third_party_id:m==="INQUILINO"?(s==null?void 0:s.id)||null:(i==null?void 0:i.id)||null,property_ids:[a],can_view_billing:!!((E=document.getElementById("pmu-bill"))!=null&&E.checked),can_vote:!!((R=document.getElementById("pmu-vote"))!=null&&R.checked),expires_at:((v=document.getElementById("pmu-exp"))==null?void 0:v.value)||"",active:!0}),showToast("Acceso móvil creado.","success"),ke(a,o)}catch(D){showToast(D.message||"Error al crear acceso móvil.","error")}},{once:!0})},50)}const it={none:{label:"N/A",badge:"badge-gray"},pending:{label:"Por cobrar",badge:"badge-orange"},held:{label:"En custodia",badge:"badge-blue"},released:{label:"Devuelto",badge:"badge-green"},forfeited:{label:"Retenido",badge:"badge-red"}};async function we(a){var o,e,t,i;a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>';try{const s=window.todayStr(),[n,r]=await Promise.all([API.getPhReservations({filter:`date>="${pb.escapeFilterValue(s)}"`,sort:"date,time_from",perPage:100}),API.getPhCommonAreas(!0)]),d=n.items||[],f=d.filter(c=>c.deposit_status==="held").reduce((c,m)=>c+Number(m.deposit_amount||0),0),p=d.filter(c=>c.status!=="cancelled"&&c.charge_status==="pending").reduce((c,m)=>c+Number(m.rental_fee||0),0);a.innerHTML=`
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5">
        <div class="lg:col-span-7 bg-white rounded-2xl border p-4 flex items-center justify-between" style="border-color:#E5E7EB;background:#FBF9F5">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider" style="color:#6B7280">Control Operativo de Reservas</p>
            <p class="text-2xl font-extrabold mt-1" style="color:#1B4332">${d.length} <span class="text-sm font-medium" style="color:#6B7280">activas/próximas</span></p>
            <p class="text-xs mt-1" style="color:#6B7280">${r.length} zonas comunes habilitadas · ${d.filter(c=>c.status==="confirmed").length} confirmadas</p>
          </div>
          <button class="btn btn-primary" id="ph-res-add-btn" style="background:#1B4332;border-color:#1B4332">
            <i class="fas fa-plus mr-1"></i>Nueva Reserva
          </button>
        </div>
        <div class="lg:col-span-5 grid grid-cols-2 gap-3">
          ${ge("Depósitos en custodia",j(f),"fas fa-shield-halved","#1B4332","#E8F3EE")}
          ${ge("Tarifas por facturar",j(p),"fas fa-file-invoice","#C85A32","#FDF0EB")}
        </div>
      </div>
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#E5E7EB">
        <div class="px-5 py-3 border-b flex items-center justify-between flex-wrap gap-2" style="border-color:#E5E7EB">
          <span class="font-bold text-sm" style="color:#0D2137">Agenda de Zonas Comunes</span>
          <div class="flex gap-2 flex-wrap">
            <select id="ph-res-scope-filter" class="form-input text-sm" style="max-width:150px">
              <option value="upcoming">Desde hoy</option>
              <option value="all">Histórico completo</option>
            </select>
            <select id="ph-res-status-filter" class="form-input text-sm" style="max-width:150px">
              <option value="">Todos los estados</option>
              <option value="pending">Pendiente</option>
              <option value="confirmed">Confirmada</option>
              <option value="cancelled">Cancelada</option>
            </select>
            <select id="ph-res-area-filter" class="form-input text-sm" style="max-width:190px">
              <option value="">Todas las zonas</option>
              ${r.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table" id="ph-reservas-table">
            <thead><tr>
              <th>Zona</th><th>Unidad</th><th>Fecha / Horario</th>
              <th>Asist.</th><th>Tarifa / Depósito</th><th>Estado</th><th>Acciones</th>
            </tr></thead>
            <tbody id="ph-res-tbody">
              ${ze(d)}
            </tbody>
          </table>
        </div>
      </div>`;async function b(){var E,R,v;const c=((E=document.getElementById("ph-res-area-filter"))==null?void 0:E.value)||"",m=((R=document.getElementById("ph-res-status-filter"))==null?void 0:R.value)||"",g=((v=document.getElementById("ph-res-scope-filter"))==null?void 0:v.value)||"upcoming",l=[];g==="upcoming"&&l.push(`date>="${pb.escapeFilterValue(s)}"`),c&&l.push(`area_id="${pb.escapeFilterValue(c)}"`),m&&l.push(`status="${pb.escapeFilterValue(m)}"`);const y=await API.getPhReservations({filter:l.join(" && "),sort:g==="upcoming"?"date,time_from":"-date,-time_from",perPage:100});document.getElementById("ph-res-tbody").innerHTML=ze(y.items||[]),Ve(a,r);const $=document.getElementById("ph-reservas-table");$&&window.reapplyTableSort($)}(o=document.getElementById("ph-res-area-filter"))==null||o.addEventListener("change",b),(e=document.getElementById("ph-res-status-filter"))==null||e.addEventListener("change",b),(t=document.getElementById("ph-res-scope-filter"))==null||t.addEventListener("change",b),(i=document.getElementById("ph-res-add-btn"))==null||i.addEventListener("click",()=>Je(null,a,r)),Ve(a,r);const u=document.getElementById("ph-reservas-table");u&&window.makeTableSortable(u)}catch(s){a.innerHTML=`<div class="p-6 text-center" style="color:#EF4444">${esc(s.message)}</div>`}}function ze(a){return a.length?a.map(o=>{var p,b;const e=(p=o.expand)==null?void 0:p.area_id,t=(b=o.expand)==null?void 0:b.property_id,i=He[o.status]||He.pending,s=it[o.deposit_status||"none"]||it.none,n=Number(o.rental_fee||0),r=Number(o.deposit_amount||0),d=o.status!=="cancelled"&&(n>0&&o.charge_status!=="billed"&&o.charge_status!=="paid"||r>0&&o.deposit_status==="pending"),f=o.status!=="cancelled"&&o.deposit_status==="held";return`<tr data-res-id="${esc(o.id)}">
      <td class="font-semibold" style="color:#0D2137">${esc((e==null?void 0:e.name)||"—")}</td>
      <td>${esc((t==null?void 0:t.name)||(t==null?void 0:t.code)||"—")}</td>
      <td>
        <div class="font-medium text-sm">${esc(o.date)}</div>
        <div class="text-xs" style="color:#6B7280">${esc(o.time_from)} – ${esc(o.time_to)}</div>
      </td>
      <td class="text-center">${o.attendees||"—"}</td>
      <td class="text-xs">
        ${n>0?`<div>Alq: <strong>${j(n)}</strong> <span class="badge ${o.charge_status==="billed"||o.charge_status==="paid"?"badge-green":"badge-orange"}">${o.charge_status==="billed"?"Facturado":o.charge_status==="paid"?"Pagado":"Pend."}</span></div>`:""}
        ${r>0?`<div class="mt-0.5">Dep: <strong>${j(r)}</strong> <span class="badge ${s.badge}">${s.label}</span></div>`:""}
        ${n<=0&&r<=0?'<span style="color:#9CA3AF">Gratuita</span>':""}
      </td>
      <td><span class="badge ${i.badge}">${i.label}</span></td>
      <td>
        <div class="flex gap-1 flex-wrap">
          <button class="btn btn-outline btn-sm ph-res-edit" data-id="${esc(o.id)}" title="Ver / Editar"><i class="fas fa-pen"></i></button>
          ${o.status==="pending"?`
            <button class="btn btn-sm ph-res-confirm" data-id="${esc(o.id)}" title="Confirmar"
              style="background:#ECFDF5;color:#059669;border:1.5px solid #6EE7B7"><i class="fas fa-check"></i></button>`:""}
          ${d?`
            <button class="btn btn-sm ph-res-bill" data-id="${esc(o.id)}" title="Cargar tarifa/depósito a borrador"
              style="background:#EFF6FF;color:#1D4ED8;border:1.5px solid #BFDBFE"><i class="fas fa-file-invoice-dollar"></i></button>`:""}
          ${f?`
            <button class="btn btn-sm ph-res-release" data-id="${esc(o.id)}" title="Devolver depósito"
              style="background:#ECFDF5;color:#059669;border:1.5px solid #6EE7B7"><i class="fas fa-hand-holding-dollar"></i></button>
            <button class="btn btn-sm ph-res-forfeit" data-id="${esc(o.id)}" title="Retener depósito por daños"
              style="background:#FEF2F2;color:#DC2626;border:1.5px solid #FECACA"><i class="fas fa-gavel"></i></button>`:""}
          ${o.status!=="cancelled"?`
            <button class="btn btn-sm ph-res-cancel" data-id="${esc(o.id)}" title="Cancelar"
              style="background:#FEF2F2;color:#DC2626;border:1.5px solid #FECACA"><i class="fas fa-xmark"></i></button>`:""}
        </div>
      </td>
    </tr>`}).join(""):'<tr><td colspan="7" class="text-center py-10" style="color:#9CA3AF">No hay reservas que coincidan con los filtros seleccionados.</td></tr>'}function Ve(a,o){a.querySelectorAll(".ph-res-edit").forEach(e=>{e.addEventListener("click",()=>Je(e.dataset.id,a,o))}),a.querySelectorAll(".ph-res-confirm").forEach(e=>{e.addEventListener("click",async()=>{try{await pb.update("ph_reservations",e.dataset.id,{status:"confirmed"}),showToast("Reserva confirmada.","success"),we(a)}catch(t){showToast(t.message||"No se pudo confirmar.","error")}})}),a.querySelectorAll(".ph-res-bill").forEach(e=>{e.addEventListener("click",async()=>{try{const t=await API.billPhReservationDeposit(e.dataset.id);showToast(`Cargado ${j(t.addedAmount)} a factura borrador ${t.invoiceNumber}.`,"success"),we(a)}catch(t){showToast(t.message||"No se pudo cargar a borrador.","error")}})}),a.querySelectorAll(".ph-res-release").forEach(e=>{e.addEventListener("click",async()=>{if(confirm("¿Confirmas que la zona fue entregada sin novedades y deseas marcar el depósito como Devuelto?"))try{await pb.update("ph_reservations",e.dataset.id,{deposit_status:"released"}),showToast("Depósito marcado como devuelto.","success"),we(a)}catch(t){showToast(t.message||"Error al liberar depósito.","error")}})}),a.querySelectorAll(".ph-res-forfeit").forEach(e=>{e.addEventListener("click",async()=>{const t=prompt("Motivo de retención del depósito por daños o incumplimiento:");if(t!==null)try{await pb.update("ph_reservations",e.dataset.id,{deposit_status:"forfeited",notes:t?`[Depósito retenido: ${t}]`:"[Depósito retenido]"}),showToast("Depósito marcado como retenido.","warning"),we(a)}catch(i){showToast(i.message||"Error al retener depósito.","error")}})}),a.querySelectorAll(".ph-res-cancel").forEach(e=>{e.addEventListener("click",async()=>{if(confirm("¿Cancelar esta reserva? Esta acción liberará el horario en la agenda."))try{await pb.update("ph_reservations",e.dataset.id,{status:"cancelled"}),showToast("Reserva cancelada.","success"),we(a)}catch(t){showToast(t.message||"No se pudo cancelar.","error")}})})}async function Je(a,o,e){let t=null,i=e||[],s=[];try{[s]=await Promise.all([API.getPhProperties(!0),a?pb.get("ph_reservations",a,{expand:"area_id,property_id"}).then(r=>{t=r}):Promise.resolve()]),i.length||(i=await API.getPhCommonAreas(!0))}catch{showToast("Error al cargar datos de reserva.","error");return}const n=window.todayStr();openModal(t?"Editar Reserva":"Nueva Reserva",`<div class="grid grid-cols-2 gap-4">
      <div class="form-group col-span-2">
        <label class="form-label">Zona Común <span class="text-red-500">*</span></label>
        <select id="pr-area" class="form-input">
          <option value="">Seleccionar zona...</option>
          ${i.map(r=>`<option value="${esc(r.id)}" ${(t==null?void 0:t.area_id)===r.id?"selected":""}>
            ${esc(r.name)}${r.capacity?` (cap: ${r.capacity})`:""}${r.is_paid&&r.hourly_rate?` · ${j(r.hourly_rate)}/h`:""}
          </option>`).join("")}
        </select>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Unidad <span class="text-red-500">*</span></label>
        <select id="pr-prop" class="form-input">
          <option value="">Seleccionar unidad...</option>
          ${s.map(r=>`<option value="${esc(r.id)}" ${(t==null?void 0:t.property_id)===r.id?"selected":""}>${esc(r.name)} (${esc(r.code)})</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Fecha <span class="text-red-500">*</span></label>
        <input id="pr-date" type="date" class="form-input" ${t?"":`min="${n}"`} value="${esc((t==null?void 0:t.date)||n)}">
      </div>
      <div class="form-group">
        <label class="form-label">Número de asistentes</label>
        <input id="pr-att" type="number" min="0" class="form-input" value="${esc((t==null?void 0:t.attendees)||"")}">
      </div>
      <div class="form-group">
        <label class="form-label">Hora inicio <span class="text-red-500">*</span></label>
        <input id="pr-from" type="time" class="form-input" value="${esc((t==null?void 0:t.time_from)||"08:00")}">
      </div>
      <div class="form-group">
        <label class="form-label">Hora fin <span class="text-red-500">*</span></label>
        <input id="pr-to" type="time" class="form-input" value="${esc((t==null?void 0:t.time_to)||"10:00")}">
      </div>
      <div class="form-group">
        <label class="form-label">Tarifa alquiler (COP)</label>
        <input id="pr-fee" type="number" min="0" step="100" class="form-input" value="${esc((t==null?void 0:t.rental_fee)??0)}">
      </div>
      <div class="form-group">
        <label class="form-label">Depósito garantía (COP)</label>
        <input id="pr-dep" type="number" min="0" step="100" class="form-input" value="${esc((t==null?void 0:t.deposit_amount)??0)}">
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Notas / Observaciones</label>
        <textarea id="pr-notes" class="form-input" rows="2" placeholder="Ej: Reunión familiar...">${esc((t==null?void 0:t.notes)||"")}</textarea>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pr-save-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`),setTimeout(()=>{var r;(r=document.getElementById("pr-save-btn"))==null||r.addEventListener("click",async()=>{var y,$,E,R,v,D,O,ee,oe;const d=(y=document.getElementById("pr-area"))==null?void 0:y.value,f=($=document.getElementById("pr-prop"))==null?void 0:$.value,p=(E=document.getElementById("pr-date"))==null?void 0:E.value,b=(R=document.getElementById("pr-from"))==null?void 0:R.value,u=(v=document.getElementById("pr-to"))==null?void 0:v.value;if(!d||!f||!p||!b||!u){showToast("Completa los campos obligatorios.","warning");return}if(u<=b){showToast("La hora fin debe ser posterior a la hora inicio.","warning");return}const c=parseFloat(((D=document.getElementById("pr-fee"))==null?void 0:D.value)||"0")||0,m=parseFloat(((O=document.getElementById("pr-dep"))==null?void 0:O.value)||"0")||0,g={area_id:d,property_id:f,date:p,time_from:b,time_to:u,attendees:parseInt(((ee=document.getElementById("pr-att"))==null?void 0:ee.value)||"0",10)||0,notes:((oe=document.getElementById("pr-notes"))==null?void 0:oe.value)||"",rental_fee:c,deposit_amount:m,status:t&&t.status||"pending"};t||(g.charge_status=c>0?"pending":"none",g.deposit_status=m>0?"pending":"none");const l=document.getElementById("pr-save-btn");l&&(l.disabled=!0,l.textContent="Guardando...");try{t?(await pb.update("ph_reservations",t.id,g),showToast("Reserva actualizada.","success")):(await pb.create("ph_reservations",g),showToast("Reserva creada.","success")),closeModal(),we(o)}catch(W){showToast(W.message||"No se pudo guardar la reserva.","error"),l&&(l.disabled=!1,l.textContent="Guardar")}},{once:!0})},50)}async function Oe(a){var o,e,t;a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>';try{const[i,s]=await Promise.all([API.getPhPqrs({perPage:100}),API.getPhProperties(!0)]),r=(i.items||[]).filter(c=>(c.status||"open")!=="closed"),d=r.filter(c=>c.status==="open").length,f=r.filter(c=>c.status==="in_process").length,p=r.filter(c=>c.priority==="alta").length;a.innerHTML=`
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        ${ge("Abiertas",d,"fas fa-inbox","#D97706","#FEF3C7")}
        ${ge("En proceso",f,"fas fa-arrows-spin","#7C3AED","#EDE9FE")}
        ${ge("Prioridad Alta",p,"fas fa-triangle-exclamation","#DC2626","#FEE2E2")}
        ${ge("Total activas",r.length,"fas fa-comments","#7C3AED","#EDE9FE")}
      </div>
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="px-5 py-3 border-b flex items-center justify-between flex-wrap gap-2" style="border-color:#F0F0F0">
          <span class="font-bold text-sm" style="color:#0D2137">PQRs Activas</span>
          <div class="flex gap-2 flex-wrap">
            <select id="ph-pqr-status-filter" class="form-input text-sm" style="max-width:160px">
              <option value="">Todos los estados</option>
              ${Object.entries(Se).map(([c,m])=>`<option value="${c}">${m.label}</option>`).join("")}
            </select>
            <select id="ph-pqr-type-filter" class="form-input text-sm" style="max-width:160px">
              <option value="">Todos los tipos</option>
              ${Me.map(c=>`<option value="${c.value}">${c.label}</option>`).join("")}
            </select>
            <button class="btn btn-primary btn-sm" id="ph-pqr-add-btn">
              <i class="fas fa-plus mr-1"></i>Nueva PQR
            </button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table" id="ph-pqrs-table">
            <thead><tr>
              <th>N°</th><th>Tipo</th><th>Asunto</th><th>Unidad</th>
              <th>Prioridad</th><th>Estado</th><th>Venc. Ley 1755</th><th>Fecha</th><th>Acciones</th>
            </tr></thead>
            <tbody id="ph-pqrs-tbody">
              ${Ge(r)}
            </tbody>
          </table>
        </div>
      </div>`;async function b(){var $,E;const c=($=document.getElementById("ph-pqr-status-filter"))==null?void 0:$.value,m=(E=document.getElementById("ph-pqr-type-filter"))==null?void 0:E.value,l=((await API.getPhPqrs({perPage:100})).items||[]).filter(R=>{const v=R.status||"open";return!(!c&&v==="closed"||c&&v!==c||m&&R.pqrs_type!==m)});document.getElementById("ph-pqrs-tbody").innerHTML=Ge(l),We(a,s);const y=document.getElementById("ph-pqrs-table");y&&window.reapplyTableSort(y)}(o=document.getElementById("ph-pqr-status-filter"))==null||o.addEventListener("change",b),(e=document.getElementById("ph-pqr-type-filter"))==null||e.addEventListener("change",b),(t=document.getElementById("ph-pqr-add-btn"))==null||t.addEventListener("click",()=>et(null,a,s)),We(a,s);const u=document.getElementById("ph-pqrs-table");u&&window.makeTableSortable(u)}catch(i){a.innerHTML=`<div class="p-6 text-center" style="color:#EF4444">${esc(i.message)}</div>`}}function _t(a){if(a.status==="resolved"||a.status==="closed")return'<span class="badge badge-green">Atendida</span>';if(!a.due_date)return'<span class="text-xs" style="color:#9CA3AF">—</span>';const o=window.todayStr(),e=new Date(`${a.due_date}T00:00:00Z`).getTime()-new Date(`${o}T00:00:00Z`).getTime(),t=Math.ceil(e/864e5);return t<0?`<span class="badge badge-red">Vencida (${Math.abs(t)}d)</span>`:t<=2?`<span class="badge badge-red">Vence ${a.due_date}</span>`:t<=5?`<span class="badge badge-orange">${t}d (${a.due_date})</span>`:`<span class="badge badge-green">${t}d (${a.due_date})</span>`}function Ge(a){return a.length?a.map(o=>{var d,f;const e=(d=o.expand)==null?void 0:d.property_id,t=Se[o.status]||Se.open,i=Ne[o.priority]||Ne.media,s=((f=Me.find(p=>p.value===o.pqrs_type))==null?void 0:f.label)||o.pqrs_type||"—",n=o.created?new Date(o.created).toLocaleDateString("es-CO"):"—",r=Array.isArray(o.evidences)?o.evidences.length:o.evidences?1:0;return`<tr>
      <td class="font-mono text-xs font-bold">${esc(o.number)}</td>
      <td><span class="badge badge-gray">${esc(s)}</span></td>
      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"
          title="${esc(o.subject)}">${esc(o.subject)}${r?` <i class="fas fa-paperclip text-xs ml-1" style="color:#6B7280" title="${r} adjunto(s)"></i>`:""}</td>
      <td class="text-sm">${esc((e==null?void 0:e.name)||(e==null?void 0:e.code)||"—")}</td>
      <td><span class="badge ${i.badge}">${i.label}</span></td>
      <td><span class="badge ${t.badge}">${t.label}</span></td>
      <td class="text-xs">${_t(o)}</td>
      <td class="text-xs">${n}</td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-pqr-view" data-id="${esc(o.id)}" title="Ver / Responder">
            <i class="fas fa-eye"></i>
          </button>
        </div>
      </td>
    </tr>`}).join(""):'<tr><td colspan="9" class="text-center py-10" style="color:#9CA3AF">No hay PQRs activas.</td></tr>'}function We(a,o){a.querySelectorAll(".ph-pqr-view").forEach(e=>{e.addEventListener("click",()=>et(e.dataset.id,a,o))})}async function et(a,o,e){var f,p,b;let t=null,i=e||[];try{a&&(t=await pb.get("ph_pqrs",a,{expand:"property_id"})),i.length||(i=await API.getPhProperties(!1))}catch{showToast("Error al cargar datos.","error");return}const s=t?`PQR ${t.number}`:"Nueva PQR",n=Object.entries(Se).map(([u,c])=>`<option value="${u}" ${(t==null?void 0:t.status)===u?"selected":""}>${c.label}</option>`).join(""),r=t?Array.isArray(t.evidences)?t.evidences:t.evidences?[t.evidences]:[]:[];let d=[];if(t!=null&&t.history_json)try{d=JSON.parse(t.history_json)}catch{}openModal(s,`<div class="space-y-4">
      ${t?`
        <div class="grid grid-cols-4 gap-3 p-3 rounded-xl text-sm" style="background:#FBF9F5;border:1px solid #E5E7EB">
          <div><p class="text-xs" style="color:#6B7280">Número</p><p class="font-bold font-mono">${esc(t.number)}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Tipo</p><p class="font-semibold">${esc(((f=Me.find(u=>u.value===t.pqrs_type))==null?void 0:f.label)||t.pqrs_type)}</p></div>
          <div><p class="text-xs" style="color:#6B7280">Venc. Ley 1755</p>${_t(t)}</div>
          <div><p class="text-xs" style="color:#6B7280">Prioridad</p>
            <span class="badge ${((p=Ne[t.priority])==null?void 0:p.badge)||"badge-gray"}">${((b=Ne[t.priority])==null?void 0:b.label)||t.priority||"—"}</span>
          </div>
        </div>`:""}
      <div class="grid grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label">Tipo <span class="text-red-500">*</span></label>
          <select id="pq-type" class="form-input" ${t?"disabled":""}>
            ${Me.map(u=>`<option value="${u.value}" ${(t==null?void 0:t.pqrs_type)===u.value?"selected":""}>${u.label}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Prioridad</label>
          <select id="pq-priority" class="form-input">
            <option value="baja"  ${(t==null?void 0:t.priority)==="baja"?"selected":""}>Baja</option>
            <option value="media" ${(t==null?void 0:t.priority)==="media"?"selected":""}>Media</option>
            <option value="alta"  ${(t==null?void 0:t.priority)==="alta"?"selected":""}>Alta</option>
          </select>
        </div>
        <div class="form-group col-span-2">
          <label class="form-label">Unidad</label>
          <select id="pq-prop" class="form-input" ${t?"disabled":""}>
            <option value="">— Sin unidad específica —</option>
            ${i.map(u=>`<option value="${esc(u.id)}" ${(t==null?void 0:t.property_id)===u.id?"selected":""}>${esc(u.name)} (${esc(u.code)})</option>`).join("")}
          </select>
        </div>
        <div class="form-group col-span-2">
          <label class="form-label">Asunto <span class="text-red-500">*</span></label>
          <input id="pq-subject" class="form-input" value="${esc((t==null?void 0:t.subject)||"")}" placeholder="Descripción breve del motivo" ${t?"readonly":""}>
        </div>
        <div class="form-group col-span-2">
          <label class="form-label">Descripción <span class="text-red-500">*</span></label>
          <textarea id="pq-desc" class="form-input" rows="3" placeholder="Detalle completo de la solicitud..." ${t?"readonly":""}>${esc((t==null?void 0:t.description)||"")}</textarea>
        </div>
        ${r.length?`
          <div class="form-group col-span-2">
            <label class="form-label">Evidencias adjuntas (${r.length})</label>
            <div class="flex flex-wrap gap-2">
              ${r.map(u=>{const c=`${pb.baseUrl||""}/api/files/ph_pqrs/${encodeURIComponent(t.id)}/${encodeURIComponent(u)}`,m=/\.(jpg|jpeg|png|gif|webp)$/i.test(u);return`<a href="${c}" target="_blank" rel="noopener" class="flex items-center gap-2 p-2 rounded-lg border text-xs hover:bg-gray-50" style="border-color:#E5E7EB">
                  ${m?`<img src="${c}?thumb=80x80" alt="${esc(u)}" class="w-10 h-10 object-cover rounded">`:'<i class="fas fa-file-pdf text-red-500 text-lg"></i>'}
                  <span class="truncate max-w-[140px]">${esc(u)}</span>
                </a>`}).join("")}
            </div>
          </div>`:""}
        ${t?`
          <div class="form-group">
            <label class="form-label">Estado</label>
            <select id="pq-status" class="form-input">${n}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Asignado a</label>
            <input id="pq-assigned" class="form-input" value="${esc(t.assigned_to||"")}" placeholder="Nombre del responsable">
          </div>
          <div class="form-group col-span-2">
            <label class="form-label">Respuesta / Gestión</label>
            <textarea id="pq-response" class="form-input" rows="3" placeholder="Describe las acciones tomadas...">${esc(t.response||"")}</textarea>
            <label class="flex items-center gap-2 text-xs mt-1.5 cursor-pointer" style="color:#6B7280">
              <input id="pq-internal" type="checkbox">
              <span>Registrar en bitácora como nota interna (no visible al residente)</span>
            </label>
          </div>
          ${d.length?`
            <div class="form-group col-span-2">
              <label class="form-label">Bitácora de trazabilidad</label>
              <div class="max-h-36 overflow-y-auto space-y-1.5 p-2.5 rounded-xl border text-xs" style="background:#FBF9F5;border-color:#E5E7EB">
                ${d.map(u=>`
                  <div class="flex justify-between gap-2 border-b pb-1 last:border-b-0" style="border-color:#E5E7EB">
                    <div>
                      <span class="font-bold" style="color:#1B4332">${esc(u.action||"GESTIÓN")}</span>
                      ${u.internal?'<span class="badge badge-gray ml-1">Interna</span>':""}
                      <span class="ml-1" style="color:#374151">${esc(u.note||"")}</span>
                    </div>
                    <span class="whitespace-nowrap" style="color:#9CA3AF">${esc(u.by||"")} · ${esc(String(u.at||"").slice(0,16))}</span>
                  </div>`).join("")}
              </div>
            </div>`:""}`:""}
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
     <button class="btn btn-primary" id="pq-save-btn">
       <i class="fas fa-save mr-1"></i>${t?"Actualizar":"Crear PQR"}
     </button>`),setTimeout(()=>{var u;(u=document.getElementById("pq-save-btn"))==null||u.addEventListener("click",async()=>{var m,g,l,y,$,E,R,v,D,O,ee,oe;const c=document.getElementById("pq-save-btn");c&&(c.disabled=!0,c.textContent="Guardando...");try{if(t){const W=(m=document.getElementById("pq-status"))==null?void 0:m.value,se=((g=document.getElementById("pq-response"))==null?void 0:g.value)||"",K=((l=document.getElementById("pq-assigned"))==null?void 0:l.value)||"",ie=((y=document.getElementById("pq-priority"))==null?void 0:y.value)||"media",de=!!(($=document.getElementById("pq-internal"))!=null&&$.checked),ce=window.nowStr(),I=d.concat([{at:ce,by:((E=window.currentUser)==null?void 0:E.name)||((R=window.currentUser)==null?void 0:R.email)||"Admin",action:`${t.status||"open"} → ${W}`,note:se||"Actualización de estado/asignación.",internal:de}]),B={status:W,response:de?t.response||"":se,assigned_to:K,priority:ie,history_json:JSON.stringify(I)};(W==="closed"||W==="resolved")&&(B.closed_at=ce),await pb.update("ph_pqrs",t.id,B),await API.logAudit("UPDATE","PhPqr",t.id,`PQR ${t.number} → ${W}`),showToast("PQR actualizada.","success")}else{const W=(((v=document.getElementById("pq-subject"))==null?void 0:v.value)||"").trim(),se=(((D=document.getElementById("pq-desc"))==null?void 0:D.value)||"").trim(),K=((O=document.getElementById("pq-type"))==null?void 0:O.value)||"PETICION",ie=((ee=document.getElementById("pq-priority"))==null?void 0:ee.value)||"media",de=((oe=document.getElementById("pq-prop"))==null?void 0:oe.value)||null;if(!W){showToast("El asunto es obligatorio.","warning"),c&&(c.disabled=!1,c.textContent="Crear PQR");return}if(!se){showToast("La descripción es obligatoria.","warning"),c&&(c.disabled=!1,c.textContent="Crear PQR");return}const ce=await API.nextPhPqrNumber(),I=await pb.create("ph_pqrs",{number:ce,subject:W,description:se,pqrs_type:K,priority:ie,property_id:de||null,status:"open",opened_at:window.nowStr()});await API.logAudit("CREATE","PhPqr",I.id,`Nueva PQR ${ce} — ${W}`),showToast("PQR creada correctamente.","success")}closeModal(),Oe(o)}catch(W){showToast(W.message||"Error.","error"),c&&(c.disabled=!1,c.textContent=t?"Actualizar":"Crear PQR")}},{once:!0})},50)}async function Ee(a){var o,e,t,i,s,n,r;a.id=a.id||"ph-config-container",a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>';try{const[d,f,p,b,u,c,m,g,l,y,$]=await Promise.all([API.getPhBillingConcepts(!1),API.getPhCommonAreas(!1),API.getSetting("ph_config_v1"),API.getAccounts(!0),API.getPhProperties(!0),API.getPhIndividualCharges({filter:""}).catch(()=>({items:[]})),API.getSetting("ph_invoice_footer_note").catch(()=>""),API.getSetting("ph_email_template_invoice_subject").catch(()=>""),API.getSetting("ph_email_template_invoice_body").catch(()=>""),API.getSetting("ph_email_monthly_notice").catch(()=>""),pb.listAll("transaction_types",{filter:"active=true",sort:"code,prefix"}).catch(()=>[])]),E=((c==null?void 0:c.items)||[]).slice().sort((w,A)=>{const V=String((w==null?void 0:w.name)||(w==null?void 0:w.description)||"").toLowerCase(),L=String((A==null?void 0:A.name)||(A==null?void 0:A.description)||"").toLowerCase();return V.localeCompare(L)}),R=new Map((u||[]).map(w=>[w.id,w]));let v={};try{v=p?JSON.parse(p):{}}catch{v={}}const O=(m||v.invoice_footer_note||"CONSIGNAR EN LAS CUENTAS BANCARIAS AUTORIZADAS DE LA COPROPIEDAD INDICANDO LA REFERENCIA DE UNIDAD PARA RECAUDO.").trim(),ee="{copropiedad} — Estado de Cuenta {periodo} — Unidad {unidad}",oe=`Estimado(a) {propietario},

Le compartimos su estado de cuenta integral correspondiente al período {periodo} para la unidad {unidad}.

{aviso_adicional}

Adjunto a este correo encontrará su documento oficial en formato PDF.

Instrucciones de Pago:
{instrucciones_pago}

Agradecemos realizar su pago oportunamente.
Atentamente,
Administración {copropiedad}`,W=g||ee,se=l||oe,K=y||"",ie=v.cxc_code||"130505",de=v.income_code||"413505",ce=v.late_fee_income_code||de,I=v.anticipo_account_code||"",B=v.cruce_anticipo_tx_type_id||"",z=v.metodo_saldos_favor||"CARTERA_DIRECTA",H=(b||[]).filter(w=>w.active!==!1&&Number(w.level||0)>=3).sort((w,A)=>String(w.code||"").localeCompare(String(A.code||""))),Q=new Map(H.map(w=>[String(w.code||""),w])),Y=H.filter(w=>String(w.code||"").startsWith("1")),X=H.filter(w=>String(w.code||"").startsWith("4")),te=H.filter(w=>String(w.code||"").startsWith("2")),re=(w,A="")=>{const V=String(A||""),L=w.some(x=>String(x.code||"")===V);return`${V&&!L?`<option value="${esc(V)}" selected>${esc(V)} — (No encontrada en PUC activo)</option>`:""}<option value="">— Seleccionar cuenta —</option>${w.map(x=>`<option value="${esc(x.code)}"${String(x.code||"")===V?" selected":""}>${esc(x.code)} — ${esc(x.name||"")}</option>`).join("")}`},ne=(w,A="")=>`<option value="">— Automático (Sugerido: Nota Contable NC / CC / AJ) —</option>${(w||[]).map(V=>{const L=String(V.id)===String(A||"")?" selected":"";return`<option value="${esc(V.id)}"${L}>[${esc(V.prefix||V.code)}] ${esc(V.name)}</option>`}).join("")}`;a.innerHTML=`
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <!-- Plantilla de Correo y Avisos para Facturación PH -->
        <div class="bg-white rounded-2xl border p-5 lg:col-span-2" style="border-color:#F0F0F0">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h4 class="font-bold text-base" style="color:#0D2137">
                <i class="fas fa-envelope-open-text mr-2" style="color:#7C3AED"></i>Plantilla de Correo y Avisos para Facturación PH
              </h4>
              <p class="text-xs text-gray-500">
                Personaliza el asunto predeterminado, el cuerpo del correo y los avisos o circulares (ej: convocatorias a asamblea) que recibirán los copropietarios.
              </p>
            </div>
            <button class="btn btn-primary btn-sm" id="ph-cfg-save-email-btn">
              <i class="fas fa-save mr-1"></i>Guardar Plantilla de Correo
            </button>
          </div>

          <!-- Barra de ayuda de variables dinámicas -->
          <div class="p-3 rounded-xl bg-purple-50 border border-purple-100 mb-4 text-xs">
            <span class="font-bold text-purple-900 block mb-1.5"><i class="fas fa-tags mr-1"></i>Variables dinámicas disponibles (haz clic para insertar en el campo activo):</span>
            <div class="flex flex-wrap gap-1.5" id="ph-cfg-email-tokens">
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{propietario}">{propietario}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{unidad}">{unidad}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{periodo}">{periodo}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{numero_factura}">{numero_factura}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{total_mes}">{total_mes}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{saldo_anterior}">{saldo_anterior}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{total_pagar}">{total_pagar}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{fecha_vencimiento}">{fecha_vencimiento}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{copropiedad}">{copropiedad}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-white border border-purple-200 text-purple-700 font-mono hover:bg-purple-100 transition cursor-pointer" data-token="{instrucciones_pago}">{instrucciones_pago}</button>
              <button type="button" class="ph-token-chip px-2 py-1 rounded bg-amber-100 border border-amber-300 text-amber-800 font-mono font-bold hover:bg-amber-200 transition cursor-pointer" data-token="{aviso_adicional}">📢 {aviso_adicional}</button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="space-y-3">
              <div class="form-group mb-0">
                <label class="form-label font-semibold">Asunto Predeterminado del Correo</label>
                <input id="ph-cfg-email-subject" class="form-input text-xs font-mono" value="${esc(W)}" placeholder="[{copropiedad}] Cuenta de Cobro No. {numero_factura} — Unidad {unidad}">
                <p class="text-xs text-gray-400 mt-1">Soporta tokens como {copropiedad}, {periodo}, {unidad}, {propietario}, etc.</p>
              </div>
              <div class="form-group mb-0">
                <label class="form-label font-semibold">
                  <span class="text-amber-600 mr-1">📢</span>Aviso / Circular del Mes (Opcional)
                </label>
                <textarea id="ph-cfg-email-notice" class="form-input font-sans text-xs bg-amber-50/40 border-amber-200" rows="4" style="resize:vertical;"
                  placeholder="Ej: Recuerde la asamblea extraordinaria de copropietarios el sábado 28 de marzo a las 9:00 a.m. en el salón comunal.">${esc(K)}</textarea>
                <p class="text-xs text-amber-700 mt-1">Si se diligencia, se resalta como comunicado oficial de la administración.</p>
              </div>
            </div>

            <div class="form-group mb-0">
              <label class="form-label font-semibold">Cuerpo Predeterminado del Correo</label>
              <textarea id="ph-cfg-email-body" class="form-input font-sans text-xs" rows="8" style="resize:vertical;"
                placeholder="Texto del cuerpo del correo...">${esc(se)}</textarea>
              <p class="text-xs text-gray-400 mt-1">La cuenta de cobro oficial siempre irá adjunta en formato PDF.</p>
            </div>
          </div>
        </div>

        <!-- Parámetros de Facturación y Pie de Factura -->
        <div class="bg-white rounded-2xl border p-5" style="border-color:#F0F0F0">
          <h4 class="font-bold mb-4" style="color:#0D2137">
            <i class="fas fa-file-invoice-dollar mr-2" style="color:#7C3AED"></i>Parámetros de Facturación y Pie de Factura
          </h4>
          <p class="text-sm mb-4" style="color:#6B7280">
            Define el comentario, instrucciones de consignación y cuentas bancarias oficiales que se imprimirán al pie de las facturas y cuentas de cobro de esta copropiedad.
          </p>
          <div class="form-group">
            <label class="form-label font-semibold">Comentario / Instrucciones de Pago al Pie de Factura</label>
            <textarea id="ph-cfg-footer-note" class="form-input font-sans text-xs" rows="5" style="resize:vertical;"
              placeholder="Ej: CONSIGNAR EN LA CUENTA CORRIENTE BANCOLOMBIA No. 123-456789-01 A NOMBRE DE LA COPROPIEDAD...">${esc(O)}</textarea>
            <p class="text-xs mt-1.5" style="color:#9CA3AF">
              Indica números de cuenta, convenios bancarios, PSE, Nequi/Daviplata o advertencias de recaudo específicas de este conjunto.
            </p>
          </div>
          <button class="btn btn-primary" id="ph-cfg-save-note-btn">
            <i class="fas fa-save mr-1"></i>Guardar Parámetros de Facturación
          </button>
        </div>

        <!-- Configuración Contable -->
        <div class="bg-white rounded-2xl border p-5" style="border-color:#F0F0F0">
          <h4 class="font-bold mb-4" style="color:#0D2137">
            <i class="fas fa-calculator mr-2" style="color:#7C3AED"></i>Cuentas Contables PH
          </h4>
          <p class="text-sm mb-4" style="color:#6B7280">
            Cuentas utilizadas al contabilizar facturas de copropiedad.
          </p>
          <div class="form-group">
            <label class="form-label">Cuenta CxC Propietarios (Débito)</label>
            <select id="ph-cfg-cxc" class="form-input font-mono">${re(Y,ie)}</select>
            <p class="text-xs mt-1" style="color:#9CA3AF">Cuenta a debitar al generar la factura (cartera de propietarios).</p>
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta de Ingreso por Defecto (Crédito)</label>
            <select id="ph-cfg-income" class="form-input font-mono">${re(X,de)}</select>
            <p class="text-xs mt-1" style="color:#9CA3AF">Usada cuando el concepto no tiene cuenta propia asignada.</p>
          </div>
          <div class="form-group">
            <label class="form-label"><i class="fas fa-piggy-bank mr-1" style="color:#059669"></i>Cuenta de Anticipos de Propietarios (Pasivo)</label>
            <select id="ph-cfg-anticipo" class="form-input font-mono">${re(te,I)}</select>
            <p class="text-xs mt-1" style="color:#9CA3AF">Cuenta clase 2 donde se registran los saldos a favor de propietarios (ej: 280505 Anticipos de Clientes).</p>
          </div>
          <div class="form-group mb-4 p-3 bg-blue-50/50 rounded-xl border border-blue-200">
            <label class="form-label font-bold text-sm text-blue-900 mb-1">
              <i class="fas fa-layer-group mr-1.5 text-blue-600"></i>Método para Manejo de Saldos a Favor de Copropietarios
            </label>
            <p class="text-xs text-blue-800/80 mb-2">
              Define dónde y cómo se gestionan los recaudos anticipados o excedentes de pago de las unidades habitacionales.
            </p>
            <div class="space-y-2">
              <label class="flex items-start gap-2.5 p-2 bg-white rounded-lg border border-blue-100 hover:border-blue-300 cursor-pointer">
                <input type="radio" name="ph-cfg-metodo-saldos" value="CARTERA_DIRECTA" class="mt-1" ${z==="CARTERA_DIRECTA"?"checked":""}>
                <div class="text-xs">
                  <span class="font-bold text-gray-900">Cartera Directa (Cuentas 13 — Recomendado PH)</span>
                  <p class="text-gray-500 mt-0.5">El excedente se abona directamente como saldo crédito en la cuenta de cartera (134595) de la unidad, descomponiéndose por cuotas mensuales futuras (FIFO) y amortizándose automáticamente en las próximas facturaciones sin comprobantes artificiales de cruce.</p>
                </div>
              </label>
              <label class="flex items-start gap-2.5 p-2 bg-white rounded-lg border border-blue-100 hover:border-blue-300 cursor-pointer">
                <input type="radio" name="ph-cfg-metodo-saldos" value="ANTICIPOS_PASIVO_2805" class="mt-1" ${z==="ANTICIPOS_PASIVO_2805"?"checked":""}>
                <div class="text-xs">
                  <span class="font-bold text-gray-900">Pasivo Separado (Cuenta 2805 — Estándar NIIF Estricto)</span>
                  <p class="text-gray-500 mt-0.5">Los anticipos se contabilizan en la cuenta 280505 de pasivos y requieren la emisión de un comprobante contable de cruce para aplicarse contra las facturas mensuales.</p>
                </div>
              </label>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label"><i class="fas fa-file-invoice mr-1" style="color:#2563EB"></i>Tipo de Comprobante para Cruce de Anticipos</label>
            <select id="ph-cfg-cruce-tx-type" class="form-input">${ne($,B)}</select>
            <p class="text-xs mt-1" style="color:#9CA3AF">Tipo de comprobante utilizado para registrar los cruces contables de saldos a favor cuando se use el modo de Pasivo 2805 (ej: Nota de Contabilidad NC, Comprobante CC o Ajustes AJ).</p>
          </div>
          <button class="btn btn-primary" id="ph-cfg-save-btn">
            <i class="fas fa-save mr-1"></i>Guardar Cuentas Contables
          </button>
        </div>

        <!-- Zonas Comunes -->
        <div class="bg-white rounded-2xl border p-5" style="border-color:#F0F0F0">
          <div class="flex items-center justify-between mb-4">
            <h4 class="font-bold" style="color:#0D2137">
              <i class="fas fa-map-marked-alt mr-2" style="color:#7C3AED"></i>Zonas Comunes
            </h4>
            <button class="btn btn-primary btn-sm" id="ph-area-add-btn">
              <i class="fas fa-plus mr-1"></i>Nueva zona
            </button>
          </div>
          <div id="ph-areas-list">
            ${$t(f,a)}
          </div>
        </div>

        <!-- Conceptos de Facturación -->
        <div class="bg-white rounded-2xl border p-5 lg:col-span-2" style="border-color:#F0F0F0">
          <div class="flex items-center justify-between mb-4">
            <h4 class="font-bold" style="color:#0D2137">
              <i class="fas fa-tags mr-2" style="color:#059669"></i>Conceptos de Facturación
            </h4>
            <button class="btn btn-primary btn-sm" id="ph-concept-add-btn">
              <i class="fas fa-plus mr-1"></i>Nuevo concepto
            </button>
          </div>
          <div class="overflow-x-auto">
            <table class="data-table text-sm">
              <thead>
                <tr>
                  <th>Código</th><th>Nombre</th><th>Valor</th>
                  <th>Aplica Coef.</th><th>Cuenta Cartera (CxC 13)</th><th>Cuenta Ingreso (4)</th><th>Estado</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody id="ph-concepts-tbody">
                ${Pt(d,b)}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Intereses de Mora -->
        <div class="bg-white rounded-2xl border p-5" style="border-color:#F0F0F0">
          <h4 class="font-bold mb-4" style="color:#0D2137">
            <i class="fas fa-hourglass-end mr-2" style="color:#DC2626"></i>Configuración de Intereses de Mora
          </h4>
          <p class="text-sm mb-4" style="color:#6B7280">
            Define qué conceptos generan interés de mora y la tasa mensual aplicable sobre saldos vencidos.
          </p>
          <div class="form-group">
            <label class="form-label">Tasa de Mora (% mensual)</label>
            <input id="ph-late-rate" type="number" min="0" max="100" step="0.01" class="form-input" 
              value="${v.late_fee_rate||2}" placeholder="2">
            <p class="text-xs mt-1" style="color:#6B7280">Ingresa el valor entero. Ej: <strong>2</strong> para aplicar el 2% mensual sobre el saldo vencido.</p>
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta de Ingreso para Intereses de Mora</label>
            <select id="ph-late-income" class="form-input font-mono">${re(X,ce)}</select>
            <p class="text-xs mt-1" style="color:#6B7280">Cuenta clase 4 donde se contabilizarán los intereses de mora.</p>
          </div>
          <div class="form-group">
            <label class="form-label">Conceptos que generan mora</label>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:8px;margin-top:8px">
              ${d.filter(w=>w.active!==!1).map(w=>`
                <label class="flex items-center gap-2 p-3 rounded-lg" style="background:#F8FAFF;border:1px solid #E5E7EB;cursor:pointer">
                  <input type="checkbox" class="ph-mora-concept" value="${esc(w.id)}" 
                    ${(v.late_fee_concepts||[]).includes(w.id)?"checked":""}>
                  <span class="text-sm font-medium">${esc(w.code)} — ${esc(w.name)}</span>
                </label>`).join("")}
            </div>
          </div>
          <button class="btn btn-primary mt-4" id="ph-mora-save-btn">
            <i class="fas fa-save mr-1"></i>Guardar Configuración de Mora
          </button>
        </div>

        <!-- Conceptos Individuales -->
        <div class="bg-white rounded-2xl border p-5 lg:col-span-2" style="border-color:#F0F0F0">
          <div class="flex items-center justify-between mb-4">
            <h4 class="font-bold" style="color:#0D2137">
              <i class="fas fa-receipt mr-2" style="color:#7C3AED"></i>Conceptos Individuales
            </h4>
            <button class="btn btn-primary btn-sm" id="ph-individual-concept-add-btn">
              <i class="fas fa-plus mr-1"></i>Nuevo concepto individual
            </button>
          </div>
          <p class="text-sm mb-4" style="color:#6B7280">
            Conceptos que se añaden manualmente a facturas individuales en borrador (sanciones, servicios adicionales, etc.).
            No se agregan automáticamente; se seleccionan por unidad luego de generar las facturas del período.
          </p>
          <div class="overflow-x-auto">
            <table class="data-table text-sm">
              <thead>
                <tr>
                  <th>Código</th><th>Nombre</th><th>Descripción</th><th class="text-right">Valor ref.</th>
                  <th>Cuenta ingreso</th><th>Estado</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody id="ph-ind-concepts-tbody">
                ${Ct(E,b)}
              </tbody>
            </table>
          </div>
        </div>
      </div>`,(o=document.getElementById("ph-cfg-save-email-btn"))==null||o.addEventListener("click",async()=>{var h,x,_;const w=(((h=document.getElementById("ph-cfg-email-subject"))==null?void 0:h.value)||"").trim(),A=(((x=document.getElementById("ph-cfg-email-body"))==null?void 0:x.value)||"").trim(),V=(((_=document.getElementById("ph-cfg-email-notice"))==null?void 0:_.value)||"").trim(),L=document.getElementById("ph-cfg-save-email-btn");L&&(L.disabled=!0,L.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...');try{await Promise.all([API.setSetting("ph_email_template_invoice_subject",w),API.setSetting("ph_email_template_invoice_body",A),API.setSetting("ph_email_monthly_notice",V)]),showToast("Plantilla de correo y avisos guardados exitosamente.","success")}catch(P){showToast(P.message||"Error al guardar plantilla.","error")}finally{L&&(L.disabled=!1,L.innerHTML='<i class="fas fa-save mr-1"></i>Guardar Plantilla de Correo')}});let J=document.getElementById("ph-cfg-email-body");["ph-cfg-email-subject","ph-cfg-email-body","ph-cfg-email-notice"].forEach(w=>{var A;(A=document.getElementById(w))==null||A.addEventListener("focus",V=>{J=V.target})}),document.querySelectorAll("#ph-cfg-email-tokens .ph-token-chip").forEach(w=>{w.addEventListener("click",()=>{const A=w.getAttribute("data-token");if(!A||!J)return;const V=J.selectionStart||0,L=J.selectionEnd||0,h=J.value;J.value=h.substring(0,V)+A+h.substring(L),J.focus(),J.selectionStart=J.selectionEnd=V+A.length})}),(e=document.getElementById("ph-cfg-save-note-btn"))==null||e.addEventListener("click",async()=>{var V;const w=(((V=document.getElementById("ph-cfg-footer-note"))==null?void 0:V.value)||"").trim(),A=document.getElementById("ph-cfg-save-note-btn");A&&(A.disabled=!0,A.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...');try{const L={...v,invoice_footer_note:w};await Promise.all([API.setSetting("ph_config_v1",JSON.stringify(L)),API.setSetting("ph_invoice_footer_note",w)]),v.invoice_footer_note=w,showToast("Parámetros de facturación guardados exitosamente.","success")}catch(L){showToast(L.message||"Error al guardar parámetros.","error")}finally{A&&(A.disabled=!1,A.innerHTML='<i class="fas fa-save mr-1"></i>Guardar Parámetros de Facturación')}}),(t=document.getElementById("ph-cfg-save-btn"))==null||t.addEventListener("click",async()=>{var x,_,P,T,k,M;const w=(((x=document.getElementById("ph-cfg-cxc"))==null?void 0:x.value)||"").trim(),A=(((_=document.getElementById("ph-cfg-income"))==null?void 0:_.value)||"").trim(),V=(((P=document.getElementById("ph-cfg-anticipo"))==null?void 0:P.value)||"").trim(),L=(((T=document.getElementById("ph-cfg-footer-note"))==null?void 0:T.value)||"").trim();if(!w||!A){showToast("Completa la cuenta CxC y la cuenta de ingreso.","warning");return}if(!Q.has(w)||!Q.has(A)){showToast("Selecciona cuentas válidas del PUC activo.","warning");return}if(!w.startsWith("1")){showToast("La cuenta CxC debe ser de clase 1 (Activo).","warning");return}if(!A.startsWith("4")){showToast("La cuenta de ingreso debe ser de clase 4 (Ingreso).","warning");return}const h=document.getElementById("ph-cfg-save-btn");h&&(h.disabled=!0,h.textContent="Guardando...");try{let q=null;if(V)try{const F=await pb.listAll("accounts",{filter:`code="${V}"`,perPage:1});F.length&&(q=F[0].id)}catch{}const ae=(((k=document.getElementById("ph-cfg-cruce-tx-type"))==null?void 0:k.value)||"").trim()||null,C=((M=document.querySelector('input[name="ph-cfg-metodo-saldos"]:checked'))==null?void 0:M.value)||"CARTERA_DIRECTA",S={...v,cxc_code:w,income_code:A,anticipo_account_code:V||null,anticipo_account_id:q,cruce_anticipo_tx_type_id:ae,metodo_saldos_favor:C,invoice_footer_note:L};await Promise.all([API.setSetting("ph_config_v1",JSON.stringify(S)),API.setSetting("ph_invoice_footer_note",L)]),v=S,showToast("Configuración contable guardada.","success")}catch(q){showToast(q.message||"Error.","error")}finally{h&&(h.disabled=!1,h.innerHTML='<i class="fas fa-save mr-1"></i>Guardar Cuentas Contables')}}),(i=document.getElementById("ph-mora-save-btn"))==null||i.addEventListener("click",async()=>{var h,x;const w=parseFloat(((h=document.getElementById("ph-late-rate"))==null?void 0:h.value)||.5)||.5,A=(((x=document.getElementById("ph-late-income"))==null?void 0:x.value)||"").trim(),V=Array.from(document.querySelectorAll(".ph-mora-concept:checked")).map(_=>_.value);if(!A){showToast("Selecciona la cuenta de ingreso para mora.","warning");return}if(!Q.has(A)||!A.startsWith("4")){showToast("La cuenta de mora debe existir en el PUC activo y ser clase 4.","warning");return}const L=document.getElementById("ph-mora-save-btn");L&&(L.disabled=!0,L.textContent="Guardando...");try{const _={...v,late_fee_rate:w,late_fee_concepts:V,late_fee_income_code:A};await API.setSetting("ph_config_v1",JSON.stringify(_)),showToast("Configuración de mora guardada.","success")}catch(_){showToast(_.message||"Error.","error")}finally{L&&(L.disabled=!1,L.innerHTML='<i class="fas fa-save mr-1"></i>Guardar Configuración de Mora')}}),(s=document.getElementById("ph-individual-concept-add-btn"))==null||s.addEventListener("click",()=>Ke(null,a,b)),a.querySelectorAll(".ph-ind-concept-edit").forEach(w=>{w.addEventListener("click",()=>Ke(w.dataset.id,a,b))}),a.querySelectorAll(".ph-ind-concept-toggle").forEach(w=>{w.addEventListener("click",async()=>{const A=w.dataset.active==="true";await pb.update("ph_individual_charges",w.dataset.id,{active:!A}),showToast(`Concepto ${A?"desactivado":"activado"}.`,"success"),Ee(a)})}),(n=document.getElementById("ph-area-add-btn"))==null||n.addEventListener("click",()=>Ye(null,a)),a.querySelectorAll(".ph-area-edit").forEach(w=>{w.addEventListener("click",()=>Ye(w.dataset.id,a))}),a.querySelectorAll(".ph-area-toggle").forEach(w=>{w.addEventListener("click",async()=>{const A=w.dataset.active==="true";await pb.update("ph_common_areas",w.dataset.id,{active:!A}),showToast(`Zona ${A?"desactivada":"activada"}.`,"success"),Ee(a)})}),(r=document.getElementById("ph-concept-add-btn"))==null||r.addEventListener("click",()=>Qe(null,a,b)),a.querySelectorAll(".ph-concept-edit").forEach(w=>{w.addEventListener("click",()=>Qe(w.dataset.id,a,b))}),a.querySelectorAll(".ph-concept-toggle").forEach(w=>{w.addEventListener("click",async()=>{const A=w.dataset.active==="true";await pb.update("ph_billing_concepts",w.dataset.id,{active:!A}),showToast(`Concepto ${A?"desactivado":"activado"}.`,"success"),Ee(a)})})}catch(d){a.innerHTML=`<div class="p-6 text-center" style="color:#EF4444">${esc(d.message)}</div>`}}function $t(a,o){return a.length?`<div class="space-y-2">
    ${a.map(e=>{const t=[];return e.capacity&&t.push(`Cap: ${e.capacity} pers.`),(e.open_time||e.close_time)&&t.push(`${e.open_time||"00:00"}–${e.close_time||"23:59"}`),e.is_paid&&e.hourly_rate&&t.push(`Tarifa: ${j(e.hourly_rate)}/h`),e.deposit_amount&&t.push(`Depósito: ${j(e.deposit_amount)}`),e.block_if_delinquent&&t.push("Restringe mora"),e.description&&t.push(esc(e.description)),`
      <div class="flex items-center justify-between p-3 rounded-xl border" style="background:#FBF9F5;border-color:#E5E7EB">
        <div>
          <p class="font-semibold text-sm" style="color:#0D2137">
            <span class="font-mono text-xs px-1.5 py-0.5 rounded mr-1.5" style="background:#E5E7EB;color:#374151">${esc(e.code)}</span>
            ${esc(e.name)}
          </p>
          <p class="text-xs mt-0.5" style="color:#6B7280">${t.join(" · ")||"Sin reglas adicionales"}</p>
        </div>
        <div class="flex gap-1 items-center">
          <span class="badge ${e.active!==!1?"badge-green":"badge-gray"} mr-2">
            ${e.active!==!1?"Activa":"Inactiva"}
          </span>
          <button class="btn btn-outline btn-sm ph-area-edit" data-id="${esc(e.id)}" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn btn-outline btn-sm ph-area-toggle" data-id="${esc(e.id)}"
            data-active="${e.active!==!1}"
            style="${e.active!==!1?"color:#DC2626;border-color:#FECACA":"color:#059669;border-color:#6EE7B7"}" title="${e.active!==!1?"Desactivar":"Activar"}">
            <i class="fas ${e.active!==!1?"fa-toggle-on":"fa-toggle-off"}"></i>
          </button>
        </div>
      </div>`}).join("")}
  </div>`:'<p class="text-sm text-center py-4" style="color:#9CA3AF">No hay zonas comunes registradas.</p>'}function Ct(a,o){if(!a.length)return'<tr><td colspan="6" class="text-center py-8" style="color:#9CA3AF">No hay conceptos individuales. Crea el primero.</td></tr>';const e=new Map((o||[]).map(t=>[String(t.code||""),t]));return a.map(t=>{var r;const i=t.active!==!1,s=je(t),n=s?((r=e.get(s))==null?void 0:r.name)||s:"—";return`<tr>
      <td class="font-mono text-xs font-bold">${esc(t.code||"GEN")}</td>
      <td class="font-semibold" style="color:#0D2137">${esc(t.name||t.description||"—")}</td>
      <td class="text-xs" style="color:#6B7280">${esc(t.description||"")}</td>
      <td class="text-right font-semibold">${t.amount?fmt(t.amount):"—"}</td>
      <td class="font-mono text-xs">${s?esc(s+" — "+n):"—"}</td>
      <td><span class="badge ${i?"badge-green":"badge-gray"}">${i?"Activo":"Inactivo"}</span></td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-ind-concept-edit" data-id="${esc(t.id)}" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn btn-outline btn-sm ph-ind-concept-toggle" data-id="${esc(t.id)}"
            data-active="${i}"
            style="${i?"color:#DC2626;border-color:#FECACA":"color:#059669;border-color:#6EE7B7"}">
            <i class="fas ${i?"fa-toggle-on":"fa-toggle-off"}"></i>
          </button>
        </div>
      </td>
    </tr>`}).join("")}function je(a){const o=String((a==null?void 0:a.account_code)||"").trim();if(o)return o;const t=String((a==null?void 0:a.notes)||"").match(/\[ACC:([^\]]+)\]/i);return t?String(t[1]||"").trim():""}function At(a,o){const e=String(a||"").replace(/\[ACC:[^\]]+\]\s*/ig,"").trim(),t=String(o||"").trim();return t?`[ACC:${t}]${e?" "+e:""}`:e}function Pt(a,o){return a.length?a.map(e=>{var n,r;const t=(n=e.expand)==null?void 0:n.account_id,i=(r=e.expand)==null?void 0:r.cxc_account_id,s=e.active!==!1;return`<tr>
      <td class="font-mono text-xs font-bold">${esc(e.code)}</td>
      <td class="font-semibold" style="color:#0D2137">${esc(e.name)}</td>
      <td class="text-right font-semibold">${fmt(e.amount||0)}</td>
      <td class="text-center">${e.applies_coef?'<i class="fas fa-check text-green-500"></i>':'<i class="fas fa-minus text-gray-300"></i>'}</td>
      <td class="font-mono text-xs">
        ${i?`<div class="flex items-center gap-1.5"><span class="px-1.5 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-blue-800 border border-blue-200">${esc(i.code)}</span><span class="text-gray-600 truncate max-w-[140px]" title="${esc(i.name)}">${esc(i.name)}</span></div>`:'<span class="text-gray-400 italic font-sans text-xs">Global (130505)</span>'}
      </td>
      <td class="font-mono text-xs">
        ${t?`<div class="flex items-center gap-1.5"><span class="px-1.5 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">${esc(t.code)}</span><span class="text-gray-600 truncate max-w-[140px]" title="${esc(t.name)}">${esc(t.name)}</span></div>`:'<span class="text-gray-400 italic font-sans text-xs">Por defecto</span>'}
      </td>
      <td><span class="badge ${s?"badge-green":"badge-gray"}">${s?"Activo":"Inactivo"}</span></td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-concept-edit" data-id="${esc(e.id)}" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn btn-outline btn-sm ph-concept-toggle" data-id="${esc(e.id)}"
            data-active="${s}"
            style="${s?"color:#DC2626;border-color:#FECACA":"color:#059669;border-color:#6EE7B7"}">
            <i class="fas ${s?"fa-toggle-on":"fa-toggle-off"}"></i>
          </button>
        </div>
      </td>
    </tr>`}).join(""):'<tr><td colspan="8" class="text-center py-8" style="color:#9CA3AF">No hay conceptos de facturación. Crea el primero.</td></tr>'}async function Ye(a,o){let e=null;try{a&&(e=await pb.get("ph_common_areas",a))}catch{showToast("Error al cargar zona.","error");return}openModal(e?"Editar Zona Común":"Nueva Zona Común",`<div class="grid grid-cols-2 gap-4">
      <div class="form-group">
        <label class="form-label">Código <span class="text-red-500">*</span></label>
        <input id="pa-code" class="form-input" value="${esc((e==null?void 0:e.code)||"")}" placeholder="Ej: SALON, PISCINA">
      </div>
      <div class="form-group">
        <label class="form-label">Nombre <span class="text-red-500">*</span></label>
        <input id="pa-name" class="form-input" value="${esc((e==null?void 0:e.name)||"")}" placeholder="Ej: Salón Comunal">
      </div>
      <div class="form-group">
        <label class="form-label">Capacidad (personas)</label>
        <input id="pa-cap" type="number" min="0" class="form-input" value="${esc((e==null?void 0:e.capacity)??"")}">
      </div>
      <div class="form-group">
        <label class="form-label">Máx. reservas / mes por unidad</label>
        <input id="pa-maxmonth" type="number" min="0" class="form-input" value="${esc((e==null?void 0:e.max_monthly_per_unit)??"")}" placeholder="0 = sin límite">
      </div>
      <div class="form-group">
        <label class="form-label">Horas mín. reserva</label>
        <input id="pa-minhrs" type="number" min="0" step="0.5" class="form-input" value="${esc((e==null?void 0:e.min_hours)??"")}">
      </div>
      <div class="form-group">
        <label class="form-label">Horas máx. reserva</label>
        <input id="pa-maxhrs" type="number" min="0" step="0.5" class="form-input" value="${esc((e==null?void 0:e.max_hours)??"")}">
      </div>
      <div class="form-group">
        <label class="form-label">Hora apertura</label>
        <input id="pa-open" type="time" class="form-input" value="${esc((e==null?void 0:e.open_time)||"07:00")}">
      </div>
      <div class="form-group">
        <label class="form-label">Hora cierre</label>
        <input id="pa-close" type="time" class="form-input" value="${esc((e==null?void 0:e.close_time)||"22:00")}">
      </div>
      <div class="form-group col-span-2 p-3 rounded-xl border" style="background:#FBF9F5;border-color:#E5E7EB">
        <p class="text-xs font-bold mb-2" style="color:#1B4332">Tarifas, Depósito en Garantía y Normativa PH</p>
        <div class="grid grid-cols-2 gap-3">
          <label class="flex items-center gap-2 text-sm cursor-pointer">
            <input id="pa-ispaid" type="checkbox" ${e!=null&&e.is_paid?"checked":""}>
            <span>Zona con tarifa de alquiler</span>
          </label>
          <label class="flex items-center gap-2 text-sm cursor-pointer">
            <input id="pa-blockmora" type="checkbox" ${e!=null&&e.block_if_delinquent?"checked":""}>
            <span>Restringir a unidades en mora</span>
          </label>
          <div class="form-group">
            <label class="form-label">Tarifa por hora (COP)</label>
            <input id="pa-rate" type="number" min="0" step="100" class="form-input" value="${esc((e==null?void 0:e.hourly_rate)??0)}">
          </div>
          <div class="form-group">
            <label class="form-label">Depósito reembolsable (Pasivo 28xx)</label>
            <input id="pa-deposit" type="number" min="0" step="100" class="form-input" value="${esc((e==null?void 0:e.deposit_amount)??0)}">
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta ingreso alquiler (PUC)</label>
            <input id="pa-incacc" class="form-input font-mono text-sm" value="${esc((e==null?void 0:e.income_account_code)||"")}" placeholder="Ej: 413595">
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta depósito garantía (PUC)</label>
            <input id="pa-depacc" class="form-input font-mono text-sm" value="${esc((e==null?void 0:e.deposit_account_code)||"280505")}" placeholder="280505">
          </div>
        </div>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Descripción</label>
        <input id="pa-desc" class="form-input" value="${esc((e==null?void 0:e.description)||"")}" placeholder="Breve descripción de la zona">
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Reglamento / Reglas de uso</label>
        <textarea id="pa-rules" class="form-input" rows="3" placeholder="Reglas de uso de la zona común...">${esc((e==null?void 0:e.rules)||"")}</textarea>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pa-save-btn"><i class="fas fa-save mr-1"></i>Guardar</button>`),setTimeout(()=>{var t;(t=document.getElementById("pa-save-btn"))==null||t.addEventListener("click",async()=>{var r,d,f,p,b,u,c,m,g,l,y,$,E,R,v,D;const i=(((r=document.getElementById("pa-code"))==null?void 0:r.value)||"").trim().toUpperCase(),s=(((d=document.getElementById("pa-name"))==null?void 0:d.value)||"").trim();if(!i||!s){showToast("Código y nombre son obligatorios.","warning");return}const n=document.getElementById("pa-save-btn");n&&(n.disabled=!0,n.textContent="Guardando...");try{const O={code:i,name:s,capacity:parseInt(((f=document.getElementById("pa-cap"))==null?void 0:f.value)||0)||0,max_monthly_per_unit:parseInt(((p=document.getElementById("pa-maxmonth"))==null?void 0:p.value)||0)||0,min_hours:parseFloat(((b=document.getElementById("pa-minhrs"))==null?void 0:b.value)||0)||0,max_hours:parseFloat(((u=document.getElementById("pa-maxhrs"))==null?void 0:u.value)||0)||0,open_time:((c=document.getElementById("pa-open"))==null?void 0:c.value)||"",close_time:((m=document.getElementById("pa-close"))==null?void 0:m.value)||"",is_paid:!!((g=document.getElementById("pa-ispaid"))!=null&&g.checked),block_if_delinquent:!!((l=document.getElementById("pa-blockmora"))!=null&&l.checked),hourly_rate:parseFloat(((y=document.getElementById("pa-rate"))==null?void 0:y.value)||0)||0,deposit_amount:parseFloat((($=document.getElementById("pa-deposit"))==null?void 0:$.value)||0)||0,income_account_code:(((E=document.getElementById("pa-incacc"))==null?void 0:E.value)||"").trim(),deposit_account_code:(((R=document.getElementById("pa-depacc"))==null?void 0:R.value)||"").trim(),description:((v=document.getElementById("pa-desc"))==null?void 0:v.value)||"",rules:((D=document.getElementById("pa-rules"))==null?void 0:D.value)||"",active:e?e.active!==!1:!0};e?(await pb.update("ph_common_areas",e.id,O),showToast("Zona actualizada.","success")):(await pb.create("ph_common_areas",O),showToast("Zona creada.","success")),closeModal(),Ee(o)}catch(O){showToast(O.message||"Error.","error"),n&&(n.disabled=!1,n.textContent="Guardar")}},{once:!0})},50)}async function Qe(a,o,e){let t=null,i=e||[];try{a&&(t=await pb.get("ph_billing_concepts",a,{expand:"account_id,cxc_account_id"})),i.length||(i=await API.getAccounts(!0))}catch{showToast("Error al cargar datos.","error");return}const s=i.filter(d=>d.active!==!1&&Number(d.level||0)>=3),n=(s.length?s:i).filter(d=>String(d.code||"").startsWith("4")),r=(s.length?s:i).filter(d=>String(d.code||"").startsWith("1"));openModal(t?"Editar Concepto":"Nuevo Concepto de Facturación",`<div class="grid grid-cols-2 gap-4">
      <div class="form-group">
        <label class="form-label">Código <span class="text-red-500">*</span></label>
        <input id="pc-code" class="form-input font-mono font-bold" value="${esc((t==null?void 0:t.code)||"")}" placeholder="Ej: ADM, FIM, MORA, EXTRA">
      </div>
      <div class="form-group">
        <label class="form-label">Nombre <span class="text-red-500">*</span></label>
        <input id="pc-name" class="form-input" value="${esc((t==null?void 0:t.name)||"")}" placeholder="Ej: Cuota de administración ordinaria">
      </div>
      <div class="form-group">
        <label class="form-label">Valor Base <span class="text-xs text-gray-400 font-normal">(0 si es variable o mora)</span></label>
        <input id="pc-amount" type="number" min="0" step="1" class="form-input"
          value="${esc((t==null?void 0:t.amount)??0)}" placeholder="0">
      </div>
      <div class="form-group">
        <label class="form-label">¿Aplicar coeficiente de participación?</label>
        <select id="pc-coef" class="form-input">
          <option value="false" ${t!=null&&t.applies_coef?"":"selected"}>No — Valor fijo igual para todos</option>
          <option value="true"  ${t!=null&&t.applies_coef?"selected":""}>Sí — Proporcional al coeficiente</option>
        </select>
      </div>

      <div class="form-group col-span-2 p-3 bg-blue-50/50 rounded-xl border border-blue-200">
        <label class="form-label font-bold text-xs text-blue-900 mb-1">
          <i class="fas fa-file-invoice text-blue-600 mr-1.5"></i>Cuenta Contable de Cartera / CxC (Clase 13 — Opcional)
        </label>
        <select id="pc-cxc-account" class="form-input font-mono text-xs">
          <option value="">— Usar cuenta de cartera global configurada en la copropiedad —</option>
          ${r.map(d=>`<option value="${esc(d.id)}" ${(t==null?void 0:t.cxc_account_id)===d.id?"selected":""}>
              ${esc(d.code)} — ${esc(d.name)}
            </option>`).join("")}
        </select>
        <p class="text-[11px] mt-1 text-blue-800/80">
          Permite segregar la cartera de este concepto (ej. 13050501 Ordinaria, 13050502 Extraordinaria, 13050503 Intereses de Mora) para emitir balances de comprobación y reportes financieros discriminados.
        </p>
      </div>

      <div class="form-group col-span-2 p-3 bg-emerald-50/40 rounded-xl border border-emerald-200">
        <label class="form-label font-bold text-xs text-emerald-900 mb-1">
          <i class="fas fa-hand-holding-usd text-emerald-600 mr-1.5"></i>Cuenta Contable de Ingreso (Clase 4 — Opcional)
        </label>
        <select id="pc-account" class="form-input font-mono text-xs">
          <option value="">— Usar cuenta de ingreso por defecto —</option>
          ${n.map(d=>`<option value="${esc(d.id)}" ${(t==null?void 0:t.account_id)===d.id?"selected":""}>
              ${esc(d.code)} — ${esc(d.name)}
            </option>`).join("")}
        </select>
        <p class="text-[11px] mt-1 text-emerald-800/80">
          Cuenta donde se causará el crédito de ingresos de este concepto (ej. 413505 Cuotas ordinarias, 413510 Cuotas extraordinarias, 421005 Intereses de mora).
        </p>
      </div>

      <div class="form-group col-span-2">
        <label class="form-label">Descripción</label>
        <input id="pc-desc" class="form-input" value="${esc((t==null?void 0:t.description)||"")}" placeholder="Descripción explicativa del concepto">
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pc-save-btn"><i class="fas fa-save mr-1"></i>Guardar Concepto</button>`),setTimeout(()=>{var d;(d=document.getElementById("pc-save-btn"))==null||d.addEventListener("click",async()=>{var m,g,l,y,$,E,R;const f=(((m=document.getElementById("pc-code"))==null?void 0:m.value)||"").trim().toUpperCase(),p=(((g=document.getElementById("pc-name"))==null?void 0:g.value)||"").trim(),b=(((l=document.getElementById("pc-amount"))==null?void 0:l.value)||"").trim(),u=b===""?0:parseFloat(b)||0;if(!f||!p){showToast("Código y nombre son obligatorios.","warning");return}if(isNaN(u)||u<0){showToast("El valor base no puede ser negativo.","warning");return}const c=document.getElementById("pc-save-btn");c&&(c.disabled=!0,c.textContent="Guardando...");try{const v=(((y=document.getElementById("pc-account"))==null?void 0:y.value)||"").trim(),D=((($=document.getElementById("pc-cxc-account"))==null?void 0:$.value)||"").trim(),O={code:f,name:p,amount:u,applies_coef:((E=document.getElementById("pc-coef"))==null?void 0:E.value)==="true",is_variable:u===0||f==="MORA",description:(((R=document.getElementById("pc-desc"))==null?void 0:R.value)||"").trim(),account_id:v||"",cxc_account_id:D||"",active:!0};t?(await pb.update("ph_billing_concepts",t.id,O),showToast("Concepto actualizado.","success")):(await pb.create("ph_billing_concepts",O),showToast("Concepto creado.","success")),closeModal(),Ee(o)}catch(v){showToast(v.message||"Error.","error"),c&&(c.disabled=!1,c.textContent="Guardar Concepto")}},{once:!0})},50)}async function tt(a){var n;let o=null,e=[];try{[o,e]=await Promise.all([pb.get("ph_invoices",a,{expand:"property_id"}),API.getPhIndividualCharges({filter:""})]),e=((e==null?void 0:e.items)||[]).filter(r=>(r==null?void 0:r.active)!==!1)}catch{showToast("Error al cargar datos.","error");return}if(!e.length){showToast("No hay conceptos individuales activos. Crea al menos uno en Configuración.","warning");return}const t=(n=o.expand)==null?void 0:n.property_id,i=t?`${esc(t.name||t.code||"")}`:esc(o.property_id),s=e.slice().sort((r,d)=>{const f=String((r==null?void 0:r.name)||(r==null?void 0:r.description)||"").toLowerCase(),p=String((d==null?void 0:d.name)||(d==null?void 0:d.description)||"").toLowerCase();return f.localeCompare(p)});openModal(`Añadir conceptos individuales — ${i}`,`<div class="space-y-3">
      <p class="text-sm" style="color:#6B7280">
        Selecciona los conceptos a añadir y ajusta el valor si es necesario.
        Solo se puede modificar facturas en estado <strong>Borrador</strong>.
      </p>
      <div class="space-y-2" id="ph-add-ind-list">
        ${s.map((r,d)=>{const f=je(r);return`
          <div class="flex items-center gap-3 p-3 rounded-lg" style="background:#F8FAFF;border:1px solid #E5E7EB">
            <input type="checkbox" class="ph-add-ind-check" id="pic-chk-${d}"
              data-idx="${d}" data-name="${esc(r.name||r.description||"")}"
              data-code="${esc(r.code||"GEN")}"
              data-account="${esc(f||"")}" style="width:18px;height:18px;cursor:pointer">
            <label for="pic-chk-${d}" class="flex-1 cursor-pointer">
              <p class="font-medium text-sm" style="color:#0D2137"><span class="badge badge-gray mr-2">${esc(r.code||"GEN")}</span>${esc(r.name||r.description||"—")}</p>
              ${r.description?`<p class="text-xs" style="color:#9CA3AF">${esc(r.description)}</p>`:""}
            </label>
            <input type="number" class="form-input ph-add-ind-amount" data-idx="${d}"
              min="0" step="1" style="max-width:130px;text-align:right"
              value="${esc(r.amount||"")}" placeholder="Valor">
          </div>`}).join("")}
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-add-ind-confirm-btn">
       <i class="fas fa-plus-circle mr-1"></i>Añadir a factura
     </button>`),setTimeout(()=>{var r;(r=document.getElementById("ph-add-ind-confirm-btn"))==null||r.addEventListener("click",async()=>{const d=[];if(document.querySelectorAll(".ph-add-ind-check:checked").forEach(p=>{const b=p.dataset.idx,u=document.querySelector(`.ph-add-ind-amount[data-idx="${b}"]`),c=parseFloat((u==null?void 0:u.value)||0)||0;c<=0||d.push({description:`[${p.dataset.code||"GEN"}] ${p.dataset.name}`,amount:c,account_code:p.dataset.account||""})}),!d.length){showToast("Selecciona al menos un concepto con valor mayor a 0.","warning");return}const f=document.getElementById("ph-add-ind-confirm-btn");f&&(f.disabled=!0,f.textContent="Guardando...");try{const p=await API.addPhIndividualLinesToInvoice(a,d);showToast(`${d.length} concepto(s) añadido(s). Nuevo total: ${fmt(p)}`,"success"),closeModal();const b=document.querySelector(`tr[data-id="${CSS.escape(a)}"]`);b&&(b.querySelector("td:nth-child(5)").textContent=fmt(p))}catch(p){showToast(p.message||"Error al añadir conceptos.","error"),f&&(f.disabled=!1,f.innerHTML='<i class="fas fa-plus-circle mr-1"></i>Añadir a factura')}},{once:!0})},50)}async function Ke(a,o,e){let t=null,i=e||[],s=[];try{a&&(t=await pb.get("ph_individual_charges",a)),i.length||(i=await API.getAccounts(!0)),s=await API.getPhProperties(!0)}catch{showToast("Error al cargar datos.","error");return}const n=je(t);openModal(t?"Editar Concepto Individual":"Nuevo Concepto Individual",`<div class="grid grid-cols-2 gap-4">
      <div class="form-group">
        <label class="form-label">Código <span class="text-red-500">*</span></label>
        <input id="pic-code" class="form-input" value="${esc((t==null?void 0:t.code)||"")}"
          placeholder="Ej: MUL, PAR">
      </div>
      <div class="form-group">
        <label class="form-label">Nombre <span class="text-red-500">*</span></label>
        <input id="pic-name" class="form-input" value="${esc((t==null?void 0:t.name)||(t==null?void 0:t.description)||"")}"
          placeholder="Ej: Sanción de convivencia, Parqueadero extra">
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Descripción</label>
        <input id="pic-desc" class="form-input" value="${esc((t==null?void 0:t.description)||"")}"
          placeholder="Descripción adicional del concepto">
      </div>
      <div class="form-group">
        <label class="form-label">Valor de referencia</label>
        <input id="pic-amount" type="number" min="0" step="1" class="form-input"
          value="${esc((t==null?void 0:t.amount)||"")}" placeholder="0 (ajustable al aplicar)">
        <p class="text-xs mt-1" style="color:#6B7280">Opcional. Se puede modificar al añadir a cada factura.</p>
      </div>
      <div class="form-group">
        <label class="form-label">Estado</label>
        <select id="pic-active" class="form-input">
          <option value="true"  ${(t==null?void 0:t.active)!==!1?"selected":""}>Activo</option>
          <option value="false" ${(t==null?void 0:t.active)===!1?"selected":""}>Inactivo</option>
        </select>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Cuenta de Ingreso (opcional)</label>
        <select id="pic-account" class="form-input font-mono">
          <option value="">— Usar cuenta por defecto de la configuración —</option>
          ${i.filter(r=>String(r.code||"").startsWith("4")).map(r=>`<option value="${esc(r.code)}" ${n===r.code?"selected":""}>
              ${esc(r.code)} — ${esc(r.name)}
            </option>`).join("")}
        </select>
        <p class="text-xs mt-1" style="color:#6B7280">Cuenta clase 4. Si no seleccionas, se usa la cuenta de ingreso por defecto al contabilizar.</p>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pic-save-btn"><i class="fas fa-save mr-1"></i>${t?"Actualizar":"Crear"}</button>`),setTimeout(()=>{var r;(r=document.getElementById("pic-save-btn"))==null||r.addEventListener("click",async()=>{var g,l,y,$,E,R,v;const d=(((g=document.getElementById("pic-code"))==null?void 0:g.value)||"").trim().toUpperCase(),f=(((l=document.getElementById("pic-name"))==null?void 0:l.value)||"").trim(),p=(((y=document.getElementById("pic-desc"))==null?void 0:y.value)||"").trim(),b=parseFloat((($=document.getElementById("pic-amount"))==null?void 0:$.value)||0)||0,u=((E=document.getElementById("pic-active"))==null?void 0:E.value)!=="false",c=(((R=document.getElementById("pic-account"))==null?void 0:R.value)||"").trim();if(!f||!d){showToast("El código y el nombre son obligatorios.","warning");return}const m=document.getElementById("pic-save-btn");m&&(m.disabled=!0,m.textContent="Guardando...");try{const D=(t==null?void 0:t.property_id)||((v=s==null?void 0:s[0])==null?void 0:v.id)||"",O={code:d||"GEN",name:f,description:p||f,amount:b||0,active:u,account_code:c||"",period:(t==null?void 0:t.period)||ye(),notes:At((t==null?void 0:t.notes)||"",c)};D&&(O.property_id=D),t?(await pb.update("ph_individual_charges",t.id,O),showToast("Concepto actualizado.","success")):(await pb.create("ph_individual_charges",O),showToast("Concepto creado. Disponible para añadir a facturas en borrador.","success")),closeModal(),Ee(o)}catch(D){showToast(D.message||"Error al guardar. Si persiste, reinicia el servidor para aplicar la migración.","error"),m&&(m.disabled=!1,m.textContent=t?"Actualizar":"Crear")}},{once:!0})},50)}async function Ot(a){a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-file-invoice-dollar mr-2" style="color:#7C3AED"></i>Facturación PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Gestión y generación de facturas mensuales por unidad.</p>
      </div>
    </div>
    <div id="ph-facturacion-inner"></div>`,Te(a.querySelector("#ph-facturacion-inner"))}async function jt(a){a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-wallet mr-2" style="color:#7C3AED"></i>Cartera PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Control de cartera, saldos por concepto y edades.</p>
      </div>
    </div>
    <div id="ph-cartera-inner"></div>`,Ze(a.querySelector("#ph-cartera-inner"))}async function Ht(a){a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-sack-dollar mr-2" style="color:#059669"></i>Presupuesto PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Presupuesto anual y comparación de ejecución.</p>
      </div>
    </div>
    <div id="ph-presupuesto-inner"></div>`,ot(a.querySelector("#ph-presupuesto-inner"))}async function qt(a){a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-building mr-2" style="color:#7C3AED"></i>Unidades PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Administración de unidades habitacionales y coeficientes.</p>
      </div>
    </div>
    <div id="ph-unidades-inner"></div>`,De(a.querySelector("#ph-unidades-inner"))}async function Ut(a){a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-calendar-days mr-2" style="color:#7C3AED"></i>Reservas PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Reservación de zonas comunes y control de depósitos.</p>
      </div>
    </div>
    <div id="ph-reservas-inner"></div>`,we(a.querySelector("#ph-reservas-inner"))}async function zt(a){a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-comments mr-2" style="color:#059669"></i>PQRs PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Propiedad Horizontal — Peticiones, Quejas, Reclamos y Sugerencias de copropietarios.</p>
      </div>
    </div>
    <div id="ph-pqrs-inner"></div>`,Oe(a.querySelector("#ph-pqrs-inner"))}const Ae={scheduled:{label:"Programada",badge:"badge-gray"},checkin_open:{label:"Registro Abierto",badge:"badge-blue"},in_session:{label:"En Sesión",badge:"badge-green"},closed:{label:"Cerrada",badge:"badge-red"}};async function Vt(a){a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-check-to-slot mr-2" style="color:#1B4332"></i>Votaciones PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Asambleas con quórum por coeficiente (Ley 675), poderes digitales y consultas móviles.</p>
      </div>
    </div>
    <div id="ph-votaciones-inner"></div>`,ve(a.querySelector("#ph-votaciones-inner"))}async function ve(a,o=null){var e,t,i,s,n,r;a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando asambleas y votaciones...</div>';try{const f=(await API.getPhAssemblies({perPage:50})).items||[],p=o&&f.find(l=>l.id===o)||f[0]||null;let b=null,u=[],c=[];p&&([b,u,c]=await Promise.all([API.getPhAssemblySummary(p.id).catch(()=>null),API.getPhProxies(p.id).catch(()=>[]),API.getPhAssemblyAttendees(p.id).catch(()=>[])]));const m=(b==null?void 0:b.quorum)||{presentUnits:0,totalUnits:0,presentCoef:0,totalCoef:100,quorumPct:0,quorumReached:!1},g=(b==null?void 0:b.polls)||[];if(a.innerHTML=`
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-4 space-y-4">
          <div class="bg-white rounded-2xl border p-4" style="border-color:#E5E7EB;background:#FBF9F5">
            <div class="flex items-center justify-between mb-3">
              <span class="font-bold text-sm" style="color:#0D2137">Asambleas y Consultas</span>
              <button class="btn btn-primary btn-sm" id="ph-asm-add-btn" style="background:#1B4332;border-color:#1B4332">
                <i class="fas fa-plus mr-1"></i>Nueva
              </button>
            </div>
            ${f.length?`
              <div class="space-y-2">
                ${f.map(l=>{const y=Ae[l.status]||Ae.scheduled,$=p&&l.id===p.id;return`
                    <div class="p-3 rounded-xl border cursor-pointer ph-asm-select ${$?"ring-2":""}" data-id="${esc(l.id)}"
                      style="background:${$?"#FFFFFF":"#F7F9F8"};border-color:${$?"#1B4332":"#E5E7EB"}">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-mono text-xs font-bold" style="color:#1B4332">${esc(l.code)}</span>
                        <span class="badge ${y.badge}">${y.label}</span>
                      </div>
                      <p class="font-semibold text-sm mt-1" style="color:#0D2137">${esc(l.title)}</p>
                      <p class="text-xs mt-0.5" style="color:#6B7280">${esc(l.assembly_type)} · ${esc(l.scheduled_at)}</p>
                    </div>`}).join("")}
              </div>`:'<p class="text-sm py-6 text-center" style="color:#6B7280">No hay asambleas ni consultas creadas.</p>'}
          </div>
        </div>

        <div class="lg:col-span-8 space-y-4">
          ${p?`
            <div class="bg-white rounded-2xl border p-5" style="border-color:#E5E7EB">
              <div class="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-mono text-xs px-2 py-0.5 rounded font-bold" style="background:#E8F3EE;color:#1B4332">${esc(p.code)}</span>
                    <span class="badge ${(Ae[p.status]||Ae.scheduled).badge}">${(Ae[p.status]||Ae.scheduled).label}</span>
                  </div>
                  <h4 class="text-base font-bold mt-1" style="color:#0D2137">${esc(p.title)}</h4>
                  <p class="text-xs" style="color:#6B7280">Convocatoria ${p.convocation_num||1} · Morosos habilitados según Ley 675 (Sentencia C-318/02)</p>
                </div>
                <div class="flex gap-1.5 flex-wrap">
                  <select id="ph-asm-status-sel" class="form-input text-xs" style="max-width:155px">
                    ${Object.entries(Ae).map(([l,y])=>`<option value="${l}" ${p.status===l?"selected":""}>${y.label}</option>`).join("")}
                  </select>
                  <button class="btn btn-outline btn-sm" id="ph-asm-refresh-btn" title="Actualizar escrutinio"><i class="fas fa-rotate"></i></button>
                  <button class="btn btn-outline btn-sm" id="ph-asm-checkin-btn"><i class="fas fa-user-check mr-1"></i>Check-in</button>
                  <button class="btn btn-outline btn-sm" id="ph-asm-publish-btn" title="Publicar resultado en Biblioteca Documental de la App"><i class="fas fa-bullhorn mr-1"></i>Publicar Resultado</button>
                  <button class="btn btn-primary btn-sm" id="ph-poll-add-btn" style="background:#C85A32;border-color:#C85A32"><i class="fas fa-plus mr-1"></i>Pregunta</button>
                </div>
              </div>

              <div class="p-3 rounded-xl border mb-4" style="background:#FBF9F5;border-color:#E5E7EB">
                <div class="flex justify-between text-xs font-semibold mb-1.5">
                  <span style="color:#0D2137">Quórum en vivo: ${m.presentUnits}/${m.totalUnits} unidades (${m.presentCoef}% de ${m.totalCoef}%)</span>
                  <span style="color:${m.quorumReached?"#059669":"#D97706"}">${m.quorumReached?"Quórum alcanzado":`Requiere ${p.quorum_required_pct||0}%`}</span>
                </div>
                <div class="w-full h-2.5 rounded-full overflow-hidden" style="background:#E5E7EB">
                  <div class="h-full rounded-full" style="width:${Math.min(100,m.quorumPct)}%;background:${m.quorumReached?"#1B4332":"#D97706"}"></div>
                </div>
              </div>

              <div class="space-y-3">
                <h5 class="font-bold text-sm" style="color:#0D2137">Proposiciones / Votaciones (${g.length})</h5>
                ${g.length?g.map(l=>`
                  <div class="p-3.5 rounded-xl border" style="border-color:#E5E7EB">
                    <div class="flex items-center justify-between gap-2 mb-2">
                      <div>
                        <span class="badge ${l.status==="open"?"badge-green":l.status==="closed"?"badge-red":"badge-gray"} mr-1.5">${l.status==="open"?"Abierta":l.status==="closed"?"Cerrada":"Borrador"}</span>
                        <span class="font-semibold text-sm" style="color:#0D2137">${esc(l.title)}</span>
                        <span class="text-xs ml-1.5" style="color:#6B7280">(${esc(l.majority_type)} · ${l.totalVotes} votos)</span>
                      </div>
                      <div class="flex gap-1">
                        ${l.status!=="open"?`<button class="btn btn-outline btn-sm ph-poll-status" data-id="${esc(l.id)}" data-status="open">Abrir</button>`:""}
                        ${l.status==="open"?`<button class="btn btn-outline btn-sm ph-poll-status" data-id="${esc(l.id)}" data-status="closed">Cerrar</button>`:""}
                      </div>
                    </div>
                    <div class="space-y-1.5">
                      ${(l.breakdown||[]).map(y=>`
                        <div class="text-xs">
                          <div class="flex justify-between mb-0.5">
                            <span>${esc(y.option)}</span>
                            <span class="font-mono">${y.votesCount} votos · ${y.coefSum}% (${y.pctOfPresent}% pres. / ${y.pctOfTotal}% total)</span>
                          </div>
                          <div class="w-full h-1.5 rounded-full overflow-hidden" style="background:#F3F4F6">
                            <div class="h-full rounded-full" style="width:${Math.min(100,y.pctOfPresent)}%;background:#1B4332"></div>
                          </div>
                        </div>`).join("")}
                    </div>
                  </div>`).join(""):'<p class="text-xs py-4 text-center" style="color:#9CA3AF">Aún no hay preguntas en esta sesión.</p>'}
              </div>

              <div class="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-2 gap-4" style="border-color:#E5E7EB">
                <div>
                  <h5 class="font-bold text-xs uppercase tracking-wider mb-2" style="color:#6B7280">Poderes registrados (${u.length})</h5>
                  <div class="space-y-1.5 max-h-40 overflow-y-auto">
                    ${u.length?u.map(l=>{var y,$;return`
                      <div class="flex items-center justify-between p-2 rounded-lg border text-xs" style="border-color:#E5E7EB">
                        <div>
                          <span class="font-semibold">${esc((($=(y=l.expand)==null?void 0:y.property_id)==null?void 0:$.code)||l.property_id)}</span> → ${esc(l.proxy_holder_name)} (${esc(l.proxy_holder_doc)})
                        </div>
                        <div class="flex gap-1 items-center">
                          <span class="badge ${l.status==="approved"?"badge-green":l.status==="rejected"?"badge-red":"badge-orange"}">${esc(window.translateStatus?window.translateStatus(l.status):l.status)}</span>
                          ${l.status==="pending"?`
                            <button class="btn btn-outline btn-sm ph-proxy-act" data-id="${esc(l.id)}" data-status="approved" title="Aprobar"><i class="fas fa-check text-green-600"></i></button>
                            <button class="btn btn-outline btn-sm ph-proxy-act" data-id="${esc(l.id)}" data-status="rejected" title="Rechazar"><i class="fas fa-xmark text-red-600"></i></button>`:""}
                        </div>
                      </div>`}).join(""):'<p class="text-xs" style="color:#9CA3AF">Sin poderes.</p>'}
                  </div>
                </div>
                <div>
                  <h5 class="font-bold text-xs uppercase tracking-wider mb-2" style="color:#6B7280">Unidades en Quórum (${c.length})</h5>
                  <div class="space-y-1 max-h-40 overflow-y-auto text-xs">
                    ${c.length?c.map(l=>{var y,$,E,R;return`
                      <div class="flex justify-between p-1.5 rounded border" style="border-color:#F3F4F6">
                        <span class="font-medium">${esc((($=(y=l.expand)==null?void 0:y.property_id)==null?void 0:$.name)||((R=(E=l.expand)==null?void 0:E.property_id)==null?void 0:R.code)||l.property_id)}</span>
                        <span class="font-mono" style="color:#1B4332">${l.coef_snapshot}%</span>
                      </div>`}).join(""):'<p class="text-xs" style="color:#9CA3AF">Sin check-in registrado.</p>'}
                  </div>
                </div>
              </div>
            </div>`:`
            <div class="bg-white rounded-2xl border p-8 text-center" style="border-color:#E5E7EB">
              <i class="fas fa-check-to-slot text-3xl mb-2" style="color:#9CA3AF"></i>
              <p class="font-semibold" style="color:#0D2137">Crea tu primera Asamblea o Consulta Móvil</p>
              <p class="text-sm mt-1" style="color:#6B7280">Los copropietarios podrán registrar asistencia, poderes y votar desde la app móvil.</p>
            </div>`}
        </div>
      </div>`,a.querySelectorAll(".ph-asm-select").forEach(l=>{l.addEventListener("click",()=>ve(a,l.dataset.id))}),(e=document.getElementById("ph-asm-add-btn"))==null||e.addEventListener("click",()=>Gt(a)),(t=document.getElementById("ph-asm-refresh-btn"))==null||t.addEventListener("click",()=>ve(a,p==null?void 0:p.id)),(i=document.getElementById("ph-asm-status-sel"))==null||i.addEventListener("change",async l=>{const y=l.target.value;try{await pb.update("ph_assemblies",p.id,{status:y}),showToast("Estado de asamblea actualizado.","success"),ve(a,p.id)}catch($){showToast($.message||"Error al actualizar estado.","error")}}),(s=document.getElementById("ph-poll-add-btn"))==null||s.addEventListener("click",()=>Wt(p.id,a)),(n=document.getElementById("ph-asm-checkin-btn"))==null||n.addEventListener("click",()=>Yt(p.id,a)),(r=document.getElementById("ph-asm-publish-btn"))==null||r.addEventListener("click",()=>Zt(p,b)),a.querySelectorAll(".ph-poll-status").forEach(l=>{l.addEventListener("click",async()=>{const y=l;try{await pb.update("ph_polls",y.dataset.id,{status:y.dataset.status}),showToast(`Votación ${y.dataset.status==="open"?"abierta":"cerrada"}.`,"success"),ve(a,p.id)}catch($){showToast($.message||"Error.","error")}})}),a.querySelectorAll(".ph-proxy-act").forEach(l=>{l.addEventListener("click",async()=>{const y=l;try{await pb.update("ph_proxies",y.dataset.id,{status:y.dataset.status}),showToast("Poder actualizado.","success"),ve(a,p.id)}catch($){showToast($.message||"Error.","error")}})}),p&&typeof pb.subscribe=="function"){const l=debounce(()=>{document.body.contains(a)&&document.getElementById("ph-asm-refresh-btn")&&ve(a,p.id)},1e3);try{pb.subscribe("ph_votes","*",l),pb.subscribe("ph_assembly_attendees","*",l)}catch{}}}catch(d){a.innerHTML=`<div class="p-6 text-center" style="color:#EF4444">${esc(d.message)}</div>`}}function Gt(a){const o=window.todayStr();openModal("Nueva Asamblea / Consulta Móvil",`<div class="grid grid-cols-2 gap-4">
      <div class="form-group">
        <label class="form-label">Código <span class="text-red-500">*</span></label>
        <input id="pa-asm-code" class="form-input" placeholder="Ej: ASM-2026-01">
      </div>
      <div class="form-group">
        <label class="form-label">Tipo</label>
        <select id="pa-asm-type" class="form-input">
          <option value="ORDINARIA">Asamblea Ordinaria (Ley 675)</option>
          <option value="EXTRAORDINARIA">Asamblea Extraordinaria</option>
          <option value="CONSULTA_MOVIL">Consulta Móvil Asincrónica</option>
        </select>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Título <span class="text-red-500">*</span></label>
        <input id="pa-asm-title" class="form-input" placeholder="Ej: Asamblea General Ordinaria 2026">
      </div>
      <div class="form-group">
        <label class="form-label">Fecha y hora</label>
        <input id="pa-asm-date" type="datetime-local" class="form-input" value="${o}T18:00">
      </div>
      <div class="form-group">
        <label class="form-label">Convocatoria / Quórum (%)</label>
        <div class="flex gap-2">
          <select id="pa-asm-conv" class="form-input" style="max-width:90px">
            <option value="1">1ra</option>
            <option value="2">2da</option>
          </select>
          <input id="pa-asm-quorum" type="number" step="0.01" class="form-input" value="50.01">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Máx. poderes por persona</label>
        <input id="pa-asm-maxp" type="number" min="0" class="form-input" value="2">
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pa-asm-save">Crear Asamblea</button>`),setTimeout(()=>{var e;(e=document.getElementById("pa-asm-save"))==null||e.addEventListener("click",async()=>{var s,n,r,d,f,p,b;const t=(s=document.getElementById("pa-asm-code"))==null?void 0:s.value.trim().toUpperCase(),i=(n=document.getElementById("pa-asm-title"))==null?void 0:n.value.trim();if(!t||!i){showToast("Código y título son obligatorios.","warning");return}try{const u=await pb.create("ph_assemblies",{code:t,title:i,assembly_type:((r=document.getElementById("pa-asm-type"))==null?void 0:r.value)||"ORDINARIA",status:"scheduled",convocation_num:parseInt(((d=document.getElementById("pa-asm-conv"))==null?void 0:d.value)||"1",10),scheduled_at:((f=document.getElementById("pa-asm-date"))==null?void 0:f.value)||o,quorum_required_pct:parseFloat(((p=document.getElementById("pa-asm-quorum"))==null?void 0:p.value)||"50.01")||0,max_proxies_per_user:parseInt(((b=document.getElementById("pa-asm-maxp"))==null?void 0:b.value)||"2",10)||0,allow_delinquent_in_poll:!0});showToast("Asamblea creada.","success"),closeModal(),ve(a,u.id)}catch(u){showToast(u.message||"Error al crear asamblea.","error")}},{once:!0})},50)}function Wt(a,o){openModal("Nueva Proposición / Pregunta",`<div class="space-y-3">
      <div class="form-group">
        <label class="form-label">Pregunta o Proposición <span class="text-red-500">*</span></label>
        <input id="pp-title" class="form-input" placeholder="Ej: ¿Aprueba el presupuesto de gastos 2027?">
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label">Tipo de Mayoría</label>
          <select id="pp-maj" class="form-input">
            <option value="SIMPLE_COEF">Mayoría Simple por Coeficiente</option>
            <option value="QUALIFIED_70_COEF">Mayoría Calificada 70% (Art. 46)</option>
            <option value="UNIT_COUNT">Encuesta (1 voto por unidad)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Modalidad</label>
          <select id="pp-mode" class="form-input">
            <option value="NOMINAL">Nominal</option>
            <option value="SECRET">Secreta</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Opciones (una por línea)</label>
        <textarea id="pp-opts" class="form-input" rows="3">A favor
En contra
Abstención</textarea>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pp-save">Crear Pregunta</button>`),setTimeout(()=>{var e;(e=document.getElementById("pp-save"))==null||e.addEventListener("click",async()=>{var s,n,r,d;const t=(s=document.getElementById("pp-title"))==null?void 0:s.value.trim(),i=(((n=document.getElementById("pp-opts"))==null?void 0:n.value)||"").split(`
`).map(f=>f.trim()).filter(Boolean);if(!t||i.length<2){showToast("Ingresa la pregunta y al menos 2 opciones.","warning");return}try{await pb.create("ph_polls",{assembly_id:a,title:t,majority_type:((r=document.getElementById("pp-maj"))==null?void 0:r.value)||"SIMPLE_COEF",vote_mode:((d=document.getElementById("pp-mode"))==null?void 0:d.value)||"NOMINAL",options:i,status:"draft"}),showToast("Pregunta agregada.","success"),closeModal(),ve(o,a)}catch(f){showToast(f.message||"Error al crear pregunta.","error")}},{once:!0})},50)}async function Yt(a,o){let e=[];try{e=await API.getPhProperties(!0)}catch{}openModal("Registrar Check-in de Unidad",`<div class="form-group">
      <label class="form-label">Unidad <span class="text-red-500">*</span></label>
      <select id="pc-prop" class="form-input">
        <option value="">Seleccionar unidad...</option>
        ${e.map(t=>`<option value="${esc(t.id)}">${esc(t.name)} (${esc(t.code)}) — ${t.coef_participacion||0}%</option>`).join("")}
      </select>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pc-save">Registrar Asistencia</button>`),setTimeout(()=>{var t;(t=document.getElementById("pc-save"))==null||t.addEventListener("click",async()=>{var s;const i=(s=document.getElementById("pc-prop"))==null?void 0:s.value;if(!i){showToast("Selecciona una unidad.","warning");return}try{await pb.create("ph_assembly_attendees",{assembly_id:a,property_id:i,coef_snapshot:0,checkin_at:window.nowStr()}),showToast("Asistencia registrada en quórum.","success"),closeModal(),ve(o,a)}catch(n){showToast(n.message||"No se pudo registrar asistencia.","error")}},{once:!0})},50)}const Re=[{value:"ANUNCIO",label:"Anuncio General",badge:"badge-blue"},{value:"AVISO",label:"Aviso Operativo",badge:"badge-orange"},{value:"SOLICITUD",label:"Solicitud",badge:"badge-gray"},{value:"URGENTE",label:"Urgente",badge:"badge-red"}],at=[{value:"ACTA_ASAMBLEA",label:"Acta de Asamblea"},{value:"ESTADO_FINANCIERO",label:"Estado Financiero"},{value:"PRESUPUESTO",label:"Presupuesto Anual"},{value:"REGLAMENTO",label:"Reglamento / Manual"},{value:"RESULTADO_VOTACION",label:"Resultado de Votación"},{value:"OTRO",label:"Otro Documento"}];async function Qt(a){a.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg font-bold" style="color:#0D2137">
          <i class="fas fa-folder-open mr-2" style="color:#1B4332"></i>Gestión Documental y Cartelera PH
        </h3>
        <p class="text-sm" style="color:#6B7280">Publicación de anuncios, avisos, actas, estados financieros y resultados hacia la app móvil de copropietarios.</p>
      </div>
    </div>
    <div id="ph-documentos-inner"></div>`,Ce(a.querySelector("#ph-documentos-inner"))}async function Ce(a,o="announcements"){var t,i;a.innerHTML=`
    <div class="flex gap-2 mb-5">
      <button class="btn btn-outline ${o==="announcements"?"btn-primary active":""}" id="ph-doc-tab-ann">
        <i class="fas fa-bullhorn mr-1.5"></i>Cartelera y Comunicados
      </button>
      <button class="btn btn-outline ${o==="documents"?"btn-primary active":""}" id="ph-doc-tab-lib">
        <i class="fas fa-book mr-1.5"></i>Biblioteca Documental (Actas / EEFF)
      </button>
    </div>
    <div id="ph-docs-subcontent"></div>`;const e=a.querySelector("#ph-docs-subcontent");(t=a.querySelector("#ph-doc-tab-ann"))==null||t.addEventListener("click",()=>Ce(a,"announcements")),(i=a.querySelector("#ph-doc-tab-lib"))==null||i.addEventListener("click",()=>Ce(a,"documents")),o==="announcements"?await Kt(e,a):await Xt(e,a)}async function Kt(a,o){var e,t,i;a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando cartelera...</div>';try{const n=(await API.getPhAnnouncements({perPage:100})).items||[],r=n.filter(u=>u.status==="published").length,d=n.filter(u=>u.is_pinned&&u.status==="published").length,f=n.filter(u=>u.status==="draft").length;a.innerHTML=`
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5">
        <div class="lg:col-span-7 rounded-2xl border p-4 flex items-center justify-between" style="border-color:#E5E7EB;background:#FBF9F5">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider" style="color:#6B7280">Cartelera Móvil de Copropietarios</p>
            <p class="text-2xl font-extrabold mt-1" style="color:#1B4332">${r} <span class="text-sm font-medium" style="color:#6B7280">publicados</span></p>
            <p class="text-xs mt-1" style="color:#6B7280">${d} fijados en cabecera · ${f} borradores</p>
          </div>
          <button class="btn btn-primary" id="ph-ann-add-btn" style="background:#1B4332;border-color:#1B4332">
            <i class="fas fa-plus mr-1"></i>Nuevo Comunicado
          </button>
        </div>
        <div class="lg:col-span-5 grid grid-cols-2 gap-3">
          ${ge("Fijados",d,"fas fa-thumbtack","#C85A32","#FDF0EB")}
          ${ge("Borradores",f,"fas fa-file-pen","#D97706","#FEF3C7")}
        </div>
      </div>
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#E5E7EB">
        <div class="px-5 py-3 border-b flex items-center justify-between flex-wrap gap-2" style="border-color:#E5E7EB">
          <span class="font-bold text-sm" style="color:#0D2137">Anuncios, Avisos y Solicitudes</span>
          <div class="flex gap-2">
            <select id="ph-ann-cat-filter" class="form-input text-sm" style="max-width:170px">
              <option value="">Todas las categorías</option>
              ${Re.map(u=>`<option value="${u.value}">${u.label}</option>`).join("")}
            </select>
            <select id="ph-ann-st-filter" class="form-input text-sm" style="max-width:150px">
              <option value="">Todos los estados</option>
              <option value="published">Publicado</option>
              <option value="draft">Borrador</option>
              <option value="archived">Archivado</option>
            </select>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table">
            <thead><tr>
              <th>Título</th><th>Categoría</th><th>Audiencia</th><th>Vigencia</th><th>Estado</th><th>Acciones</th>
            </tr></thead>
            <tbody id="ph-ann-tbody">
              ${lt(n)}
            </tbody>
          </table>
        </div>
      </div>`;const p=()=>{var g,l;const u=((g=document.getElementById("ph-ann-cat-filter"))==null?void 0:g.value)||"",c=((l=document.getElementById("ph-ann-st-filter"))==null?void 0:l.value)||"",m=n.filter(y=>(!u||y.category===u)&&(!c||y.status===c));document.getElementById("ph-ann-tbody").innerHTML=lt(m),b()},b=()=>{a.querySelectorAll(".ph-ann-edit").forEach(u=>u.addEventListener("click",()=>ct(u.dataset.id,o))),a.querySelectorAll(".ph-ann-reads").forEach(u=>u.addEventListener("click",()=>It("announcement",u.dataset.id,u.dataset.title))),a.querySelectorAll(".ph-ann-pub").forEach(u=>u.addEventListener("click",async()=>{try{await pb.update("ph_announcements",u.dataset.id,{status:"published",published_at:window.nowStr()}),showToast("Comunicado publicado en la app móvil.","success"),Ce(o,"announcements")}catch(c){showToast(c.message||"Error.","error")}}))};(e=document.getElementById("ph-ann-cat-filter"))==null||e.addEventListener("change",p),(t=document.getElementById("ph-ann-st-filter"))==null||t.addEventListener("change",p),(i=document.getElementById("ph-ann-add-btn"))==null||i.addEventListener("click",()=>ct(null,o)),b()}catch(s){a.innerHTML=`<div class="p-6 text-center" style="color:#EF4444">${esc(s.message)}</div>`}}function lt(a){return a.length?a.map(o=>{const e=Re.find(n=>n.value===o.category)||Re[0],t=o.status==="published"?"badge-green":o.status==="archived"?"badge-gray":"badge-orange",i=o.status==="published"?"Publicado":o.status==="archived"?"Archivado":"Borrador",s=Array.isArray(o.attachments)?o.attachments.length:o.attachments?1:0;return`<tr>
      <td>
        <div class="font-semibold text-sm" style="color:#0D2137">
          ${o.is_pinned?'<i class="fas fa-thumbtack text-xs mr-1" style="color:#C85A32" title="Fijado"></i>':""}
          ${esc(o.title)}
          ${s?`<i class="fas fa-paperclip text-xs ml-1" style="color:#6B7280" title="${s} adjunto(s)"></i>`:""}
        </div>
        ${o.summary?`<div class="text-xs truncate max-w-[260px]" style="color:#6B7280">${esc(o.summary)}</div>`:""}
      </td>
      <td><span class="badge ${e.badge}">${e.label}</span></td>
      <td class="text-xs">${esc(o.audience_type||"ALL")}${o.audience_target?`: ${esc(o.audience_target)}`:""}</td>
      <td class="text-xs">${o.expires_at?`Hasta ${esc(o.expires_at)}`:"Permanente"}</td>
      <td><span class="badge ${t}">${i}</span></td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-ann-edit" data-id="${esc(o.id)}" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn btn-outline btn-sm ph-ann-reads" data-id="${esc(o.id)}" data-title="${esc(o.title)}" title="Acuses de lectura"><i class="fas fa-eye"></i></button>
          ${o.status!=="published"?`<button class="btn btn-outline btn-sm ph-ann-pub" data-id="${esc(o.id)}" title="Publicar"><i class="fas fa-paper-plane text-emerald-600"></i></button>`:""}
        </div>
      </td>
    </tr>`}).join(""):'<tr><td colspan="6" class="text-center py-10" style="color:#9CA3AF">No hay comunicados registrados.</td></tr>'}async function Xt(a,o){var e,t,i;a.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando biblioteca documental...</div>';try{const n=(await API.getPhDocuments({perPage:100})).items||[],r=Array.from(new Set(n.map(p=>p.fiscal_year).filter(Boolean))).sort((p,b)=>b-p);a.innerHTML=`
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#E5E7EB">
        <div class="px-5 py-3 border-b flex items-center justify-between flex-wrap gap-2" style="border-color:#E5E7EB">
          <span class="font-bold text-sm" style="color:#0D2137">Repositorio Documental (Actas, Estados Financieros, Votaciones)</span>
          <div class="flex gap-2 flex-wrap">
            <select id="ph-doc-cat-filter" class="form-input text-sm" style="max-width:190px">
              <option value="">Todas las categorías</option>
              ${at.map(p=>`<option value="${p.value}">${p.label}</option>`).join("")}
            </select>
            <select id="ph-doc-year-filter" class="form-input text-sm" style="max-width:120px">
              <option value="">Todos años</option>
              ${r.map(p=>`<option value="${p}">${p}</option>`).join("")}
            </select>
            <button class="btn btn-primary btn-sm" id="ph-doc-add-btn" style="background:#1B4332;border-color:#1B4332">
              <i class="fas fa-upload mr-1"></i>Subir Documento
            </button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="data-table">
            <thead><tr>
              <th>Documento</th><th>Categoría</th><th>Año / Período</th><th>Archivo</th><th>Estado</th><th>Acciones</th>
            </tr></thead>
            <tbody id="ph-doc-tbody">
              ${dt(n)}
            </tbody>
          </table>
        </div>
      </div>`;const d=()=>{var c,m;const p=((c=document.getElementById("ph-doc-cat-filter"))==null?void 0:c.value)||"",b=((m=document.getElementById("ph-doc-year-filter"))==null?void 0:m.value)||"",u=n.filter(g=>(!p||g.category===p)&&(!b||String(g.fiscal_year)===b));document.getElementById("ph-doc-tbody").innerHTML=dt(u),f()},f=()=>{a.querySelectorAll(".ph-doc-edit").forEach(p=>p.addEventListener("click",()=>pt(p.dataset.id,o))),a.querySelectorAll(".ph-doc-reads").forEach(p=>p.addEventListener("click",()=>It("document",p.dataset.id,p.dataset.title)))};(e=document.getElementById("ph-doc-cat-filter"))==null||e.addEventListener("change",d),(t=document.getElementById("ph-doc-year-filter"))==null||t.addEventListener("change",d),(i=document.getElementById("ph-doc-add-btn"))==null||i.addEventListener("click",()=>pt(null,o)),f()}catch(s){a.innerHTML=`<div class="p-6 text-center" style="color:#EF4444">${esc(s.message)}</div>`}}function dt(a){return a.length?a.map(o=>{var s;const e=((s=at.find(n=>n.value===o.category))==null?void 0:s.label)||o.category,t=o.file?`${pb.baseUrl||""}/api/files/ph_documents/${encodeURIComponent(o.id)}/${encodeURIComponent(o.file)}`:"",i=o.status==="published"?"badge-green":o.status==="archived"?"badge-gray":"badge-orange";return`<tr>
      <td>
        <div class="font-semibold text-sm" style="color:#0D2137">${esc(o.title)}</div>
        ${o.description?`<div class="text-xs truncate max-w-[260px]" style="color:#6B7280">${esc(o.description)}</div>`:""}
      </td>
      <td><span class="badge badge-blue">${esc(e)}</span></td>
      <td class="text-xs font-mono">${o.fiscal_year||"—"}${o.period?` · ${esc(o.period)}`:""}</td>
      <td class="text-xs">${t?`<a href="${t}" target="_blank" rel="noopener" class="underline" style="color:#1B4332"><i class="fas fa-file-arrow-down mr-1"></i>${esc(o.file)}</a>`:'<span style="color:#9CA3AF">Registro digital</span>'}</td>
      <td><span class="badge ${i}">${o.status==="published"?"Publicado":o.status==="archived"?"Archivado":"Borrador"}</span></td>
      <td>
        <div class="flex gap-1">
          <button class="btn btn-outline btn-sm ph-doc-edit" data-id="${esc(o.id)}" title="Editar"><i class="fas fa-pen"></i></button>
          <button class="btn btn-outline btn-sm ph-doc-reads" data-id="${esc(o.id)}" data-title="${esc(o.title)}" title="Acuses de lectura"><i class="fas fa-eye"></i></button>
        </div>
      </td>
    </tr>`}).join(""):'<tr><td colspan="6" class="text-center py-10" style="color:#9CA3AF">No hay documentos cargados.</td></tr>'}async function ct(a,o){let e=null;if(a)try{e=await pb.get("ph_announcements",a)}catch{showToast("Error al cargar comunicado.","error");return}openModal(e?"Editar Comunicado":"Nuevo Comunicado para App Móvil",`<div class="grid grid-cols-2 gap-4">
      <div class="form-group col-span-2">
        <label class="form-label">Título <span class="text-red-500">*</span></label>
        <input id="pa-ann-title" class="form-input" value="${esc((e==null?void 0:e.title)||"")}" placeholder="Ej: Suspensión programada de agua - Torre 1">
      </div>
      <div class="form-group">
        <label class="form-label">Categoría</label>
        <select id="pa-ann-cat" class="form-input">
          ${Re.map(t=>`<option value="${t.value}" ${(e==null?void 0:e.category)===t.value?"selected":""}>${t.label}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Estado</label>
        <select id="pa-ann-st" class="form-input">
          <option value="published" ${!e||e.status==="published"?"selected":""}>Publicado (visible en App)</option>
          <option value="draft" ${(e==null?void 0:e.status)==="draft"?"selected":""}>Borrador</option>
          <option value="archived" ${(e==null?void 0:e.status)==="archived"?"selected":""}>Archivado</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Audiencia</label>
        <select id="pa-ann-aud" class="form-input">
          <option value="ALL" ${!e||e.audience_type==="ALL"?"selected":""}>Toda la copropiedad</option>
          <option value="TOWER" ${(e==null?void 0:e.audience_type)==="TOWER"?"selected":""}>Torre específica</option>
          <option value="SPECIFIC_UNITS" ${(e==null?void 0:e.audience_type)==="SPECIFIC_UNITS"?"selected":""}>Unidades específicas</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Torre / Unidades destino</label>
        <input id="pa-ann-target" class="form-input" value="${esc((e==null?void 0:e.audience_target)||"")}" placeholder="Ej: Torre 1 o 101,102">
      </div>
      <div class="form-group">
        <label class="form-label">Fecha de expiración (opcional)</label>
        <input id="pa-ann-exp" type="date" class="form-input" value="${esc((e==null?void 0:e.expires_at)||"")}">
      </div>
      <div class="form-group flex items-end pb-2">
        <label class="flex items-center gap-2 text-sm cursor-pointer">
          <input id="pa-ann-pin" type="checkbox" ${e!=null&&e.is_pinned?"checked":""}>
          <span>Fijar en parte superior</span>
        </label>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Resumen corto</label>
        <input id="pa-ann-sum" class="form-input" value="${esc((e==null?void 0:e.summary)||"")}" placeholder="Vista previa en la notificación">
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Contenido completo <span class="text-red-500">*</span></label>
        <textarea id="pa-ann-body" class="form-input" rows="4" placeholder="Detalle del comunicado...">${esc((e==null?void 0:e.body)||"")}</textarea>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Adjuntos (PDF / Imágenes, máx 5)</label>
        <input id="pa-ann-files" type="file" multiple accept="image/*,.pdf,.xlsx,.docx,.txt" class="form-input">
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pa-ann-save">Guardar Comunicado</button>`),setTimeout(()=>{var t;(t=document.getElementById("pa-ann-save"))==null||t.addEventListener("click",async()=>{var f,p,b,u,c,m,g,l,y,$;const i=(f=document.getElementById("pa-ann-title"))==null?void 0:f.value.trim(),s=(p=document.getElementById("pa-ann-body"))==null?void 0:p.value.trim();if(!i||!s){showToast("Título y contenido son obligatorios.","warning");return}const n=((b=document.getElementById("pa-ann-st"))==null?void 0:b.value)||"published",r=new FormData;r.append("title",i),r.append("body",s),r.append("summary",((u=document.getElementById("pa-ann-sum"))==null?void 0:u.value)||""),r.append("category",((c=document.getElementById("pa-ann-cat"))==null?void 0:c.value)||"ANUNCIO"),r.append("status",n),r.append("audience_type",((m=document.getElementById("pa-ann-aud"))==null?void 0:m.value)||"ALL"),r.append("audience_target",((g=document.getElementById("pa-ann-target"))==null?void 0:g.value)||""),r.append("expires_at",((l=document.getElementById("pa-ann-exp"))==null?void 0:l.value)||""),r.append("is_pinned",(y=document.getElementById("pa-ann-pin"))!=null&&y.checked?"true":"false"),n==="published"&&!(e!=null&&e.published_at)&&r.append("published_at",window.nowStr());const d=($=document.getElementById("pa-ann-files"))==null?void 0:$.files;if(d!=null&&d.length)for(let E=0;E<Math.min(d.length,5);E++)r.append("attachments",d[E]);try{e?await pb.update("ph_announcements",e.id,r):await pb.create("ph_announcements",r),showToast("Comunicado guardado.","success"),closeModal(),Ce(o,"announcements")}catch(E){showToast(E.message||"Error al guardar comunicado.","error")}},{once:!0})},50)}async function pt(a,o){let e=null;if(a)try{e=await pb.get("ph_documents",a)}catch{showToast("Error al cargar documento.","error");return}const t=new Date().getFullYear();openModal(e?"Editar Documento":"Subir Documento a Biblioteca PH",`<div class="grid grid-cols-2 gap-4">
      <div class="form-group col-span-2">
        <label class="form-label">Título <span class="text-red-500">*</span></label>
        <input id="pd-title" class="form-input" value="${esc((e==null?void 0:e.title)||"")}" placeholder="Ej: Estados Financieros Octubre 2026">
      </div>
      <div class="form-group">
        <label class="form-label">Categoría</label>
        <select id="pd-cat" class="form-input">
          ${at.map(i=>`<option value="${i.value}" ${(e==null?void 0:e.category)===i.value?"selected":""}>${i.label}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Estado</label>
        <select id="pd-st" class="form-input">
          <option value="published" ${!e||e.status==="published"?"selected":""}>Publicado (visible en App)</option>
          <option value="draft" ${(e==null?void 0:e.status)==="draft"?"selected":""}>Borrador</option>
          <option value="archived" ${(e==null?void 0:e.status)==="archived"?"selected":""}>Archivado</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Año Fiscal</label>
        <input id="pd-year" type="number" class="form-input" value="${esc((e==null?void 0:e.fiscal_year)||t)}">
      </div>
      <div class="form-group">
        <label class="form-label">Período (opcional)</label>
        <input id="pd-period" class="form-input" value="${esc((e==null?void 0:e.period)||"")}" placeholder="Ej: 2026-11">
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Descripción / Nota</label>
        <textarea id="pd-desc" class="form-input" rows="3" placeholder="Resumen o detalle del documento...">${esc((e==null?void 0:e.description)||"")}</textarea>
      </div>
      <div class="form-group col-span-2">
        <label class="form-label">Archivo (PDF, Excel, Word o Imagen)</label>
        <input id="pd-file" type="file" accept=".pdf,image/*,.xlsx,.xls,.docx,.txt" class="form-input">
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="pd-save">Guardar Documento</button>`),setTimeout(()=>{var i;(i=document.getElementById("pd-save"))==null||i.addEventListener("click",async()=>{var f,p,b,u,c,m,g,l;const s=(f=document.getElementById("pd-title"))==null?void 0:f.value.trim();if(!s){showToast("El título es obligatorio.","warning");return}const n=((p=document.getElementById("pd-st"))==null?void 0:p.value)||"published",r=new FormData;r.append("title",s),r.append("category",((b=document.getElementById("pd-cat"))==null?void 0:b.value)||"OTRO"),r.append("status",n),r.append("fiscal_year",((u=document.getElementById("pd-year"))==null?void 0:u.value)||String(t)),r.append("period",((c=document.getElementById("pd-period"))==null?void 0:c.value)||""),r.append("description",((m=document.getElementById("pd-desc"))==null?void 0:m.value)||""),e||r.append("source_type","manual"),n==="published"&&!(e!=null&&e.published_at)&&r.append("published_at",window.nowStr());const d=(l=(g=document.getElementById("pd-file"))==null?void 0:g.files)==null?void 0:l[0];d&&r.append("file",d);try{e?await pb.update("ph_documents",e.id,r):await pb.create("ph_documents",r),showToast("Documento guardado.","success"),closeModal(),Ce(o,"documents")}catch(y){showToast(y.message||"Error al guardar documento.","error")}},{once:!0})},50)}async function It(a,o,e){let t=[];try{t=await API.getPhNoticeReads(a,o)}catch{}openModal(`Acuses de Lectura — ${esc(e||"")}`,`<div class="space-y-2 max-h-80 overflow-y-auto">
      <p class="text-xs" style="color:#6B7280">Total de lecturas confirmadas desde la App Móvil: <strong>${t.length}</strong></p>
      ${t.length?`
        <table class="data-table text-xs">
          <thead><tr><th>Usuario</th><th>Unidad</th><th>Fecha Lectura</th></tr></thead>
          <tbody>
            ${t.map(i=>{var s,n,r,d,f,p,b,u;return`<tr>
              <td>${esc(((n=(s=i.expand)==null?void 0:s.user_id)==null?void 0:n.name)||((d=(r=i.expand)==null?void 0:r.user_id)==null?void 0:d.email)||i.user_id)}</td>
              <td>${esc(((p=(f=i.expand)==null?void 0:f.property_id)==null?void 0:p.name)||((u=(b=i.expand)==null?void 0:b.property_id)==null?void 0:u.code)||"—")}</td>
              <td class="font-mono">${esc(i.read_at)}</td>
            </tr>`}).join("")}
          </tbody>
        </table>`:'<p class="text-sm text-center py-6" style="color:#9CA3AF">Aún no se registran lecturas para esta publicación.</p>'}
    </div>`,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>')}async function Zt(a,o){if(a)try{const e=(o==null?void 0:o.quorum)||{},t=(o==null?void 0:o.polls)||[],i=[`Quórum registrado: ${e.presentUnits||0}/${e.totalUnits||0} unidades (${e.presentCoef||0}% de coeficientes).`,...t.map((s,n)=>{const r=(s.breakdown||[]).map(d=>`• ${d.option}: ${d.votesCount} votos (${d.coefSum}% coef., ${d.pctOfPresent}% pres.)`).join(" | ");return`${n+1}. ${s.title} [${s.majority_type}]: ${r}`})];await pb.create("ph_documents",{title:`Resultados Votación: ${a.title} (${a.code})`,description:i.join(`
`),category:"RESULTADO_VOTACION",fiscal_year:new Date().getFullYear(),source_type:"assembly",source_id:a.id,published_at:window.nowStr(),status:"published"}),showToast("Resultados publicados en la Biblioteca Documental de la App Móvil.","success")}catch(e){showToast(e.message||"No se pudieron publicar los resultados.","error")}}async function Jt(a){try{const o=await pb.get("ph_budgets",a);await pb.create("ph_documents",{title:`Presupuesto PH ${o.year}: ${o.name}`,description:`Estado: ${o.status==="approved"?"Aprobado por Asamblea":"Borrador"} · Monto total: ${fmt(o.total_amount||0)}`,category:"PRESUPUESTO",fiscal_year:Number(o.year||new Date().getFullYear()),source_type:"budget",source_id:o.id,published_at:window.nowStr(),status:"published"}),showToast("Presupuesto publicado en la Biblioteca Documental de la App Móvil.","success")}catch(o){showToast(o.message||"No se pudo publicar el presupuesto.","error")}}window.publishPhBudgetToApp=Jt;window.renderPhDocumentosPage=Qt;window.renderPhDocumentos=Ce;window.renderPhVotacionesPage=Vt;window.renderPhVotaciones=ve;window.renderPhFacturacionPage=Ot;window.renderPhCarteraPage=jt;window.renderPhPresupuestoPage=Ht;window.renderPhUnidadesPage=qt;window.renderPhReservasPage=Ut;window.renderPhPqrsPage=zt;window.postPhInvoiceConfirm=yt;window.renderPhIndividualConceptRows=Ct;window.PH_UNIT_TYPES=Xe;window.renderPhConfig=Ee;window.attachPhInvActions=$e;window.PH_PQRS_STATUS=Se;window.phKpi=ge;window.attachPhPqrActions=We;window.openPhPostPeriodModal=mt;window.getIndividualConceptAccountCode=je;window.voidPhInvoiceModal=Et;window.openPhEditDraftLineModal=ht;window.renderPhFacturacion=Te;window.renderPhUnitRows=qe;window.removePhDraftLineConfirm=vt;window.renderPhAreasList=$t;window.renderCopropiedades=kt;window.openPhAreaModal=Ye;window.openPhResModal=Je;window.openPhIndividualConceptModal=Ke;window.openPhUnpostPeriodModal=bt;window.openPhConceptModal=Qe;window.openPhDeletePeriodModal=ft;window.upsertIndividualConceptAccInNotes=At;window.openPhGenerateModal=gt;window.attachPhResActions=Ve;window.openPhPqrModal=et;window.renderPhPqrs=Oe;window.PH_RES_STATUS=He;window.renderPhCartera=Ze;async function ot(a){a.innerHTML=`
    <div class="flex gap-1 mb-5">
      <button class="btn btn-outline active" id="ph-pres-list-tab">Listado de Presupuestos</button>
      <button class="btn btn-outline" id="ph-pres-exec-tab">Ejecución Presupuestal</button>
    </div>
    <div id="ph-pres-content"></div>`;const o=a.querySelector("#ph-pres-content"),e={list:a.querySelector("#ph-pres-list-tab"),exec:a.querySelector("#ph-pres-exec-tab")},t=i=>{Object.values(e).forEach(s=>s.classList.remove("active","btn-primary")),e[i].classList.add("active","btn-primary"),i==="list"&&Bt(o),i==="exec"&&ea(o)};e.list.addEventListener("click",()=>t("list")),e.exec.addEventListener("click",()=>t("exec")),t("list")}async function Bt(a){a.innerHTML='<div class="py-10 text-center"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>';try{const o=await API.getPhBudgets();a.innerHTML=`
      <div class="flex justify-between items-center mb-4">
        <h4 class="font-bold">Presupuestos Anuales</h4>
        <div class="flex gap-2">
          <button class="btn btn-outline" onclick="if (typeof window.launchReportModal === 'function' && typeof window.renderDetailedBudgetExecutionReport === 'function') { window.launchReportModal('Ejecución Presupuestal Detallada', () => window.renderDetailedBudgetExecutionReport()); } else { window.showToast('Módulo de Reportes no cargado aún.', 'warning'); }">
            <i class="fas fa-chart-line mr-1 text-emerald-600"></i>Ejecución Detallada
          </button>
          <button class="btn btn-primary" onclick="openPhBudgetModal()">
            <i class="fas fa-plus mr-1"></i>Nuevo Presupuesto
          </button>
        </div>
      </div>
      <div class="bg-white rounded-2xl border overflow-hidden">
        <table class="data-table">
          <thead>
            <tr>
              <th>Año</th><th>Nombre</th><th>Monto Total</th><th>Estado</th><th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${o.map(e=>`
              <tr>
                <td>${e.year}</td>
                <td>${esc(e.name)}</td>
                <td>${fmt(e.total_amount||0)}</td>
                <td><span class="badge ${e.status==="approved"?"badge-green":"badge-orange"}">${esc(window.translateStatus?window.translateStatus(e.status):e.status)}</span></td>
                <td>
                  <div class="flex gap-1">
                    <button class="btn btn-outline btn-sm" onclick="openPhBudgetModal('${e.id}')" title="Editar"><i class="fas fa-pen"></i></button>
                    <button class="btn btn-outline btn-sm" onclick="printPhBudget('${e.id}')" title="Imprimir"><i class="fas fa-print"></i></button>
                    <button class="btn btn-outline btn-sm text-emerald-600 border-emerald-300" onclick="if (typeof window.launchReportModal === 'function' && typeof window.renderDetailedBudgetExecutionReport === 'function') { window.launchReportModal('Ejecución Presupuestal Detallada', () => window.renderDetailedBudgetExecutionReport('${e.id}', '${e.year}')); } else { window.showToast('Módulo de Reportes no cargado aún.', 'warning'); }" title="Ejecución Detallada"><i class="fas fa-chart-line"></i></button>
                    <button class="btn btn-outline btn-sm" onclick="publishPhBudgetToApp('${e.id}')" title="Publicar resumen en App Móvil"><i class="fas fa-bullhorn text-amber-700"></i></button>
                  </div>
                </td>
              </tr>
            `).join("")}
            ${o.length===0?'<tr><td colspan="5" class="text-center py-10">No hay presupuestos registrados.</td></tr>':""}
          </tbody>
        </table>
      </div>`}catch(o){a.innerHTML=`<div class="alert alert-danger">${esc(o.message)}</div>`}}function Pe(a){const o=String(a||"").trim();return o.startsWith("4")?"INCOME":o.startsWith("5")||o.startsWith("6")?"EXPENSE":"OTHER"}async function Tt(a=null){var p,b,u;let o={name:"",year:new Date().getFullYear(),status:"draft",total_amount:0},e=[];if(a)try{o=await pb.get("ph_budgets",a),e=await API.getPhBudgetLines(a)}catch(c){return showToast(c.message,"error")}const t=o.status==="approved",s=(await API.getAccounts()||[]).slice().sort((c,m)=>{const g=Pe(c.code)==="OTHER"?1:0,l=Pe(m.code)==="OTHER"?1:0;return g!==l?g-l:String(c.code||"").localeCompare(String(m.code||""))}),n=new Map(s.map(c=>[c.id,c])),r=(c,m)=>{const g=Pe(c.code),l=g==="INCOME"?"[Ingreso] ":g==="EXPENSE"?"[Gasto/Costo] ":"";return`<option value="${c.id}" data-code="${esc(c.code||"")}" ${m===c.id?"selected":""}>${l}${c.code} - ${esc(c.name)}</option>`};openModal(a?"Editar Presupuesto":"Nuevo Presupuesto",`
    ${t?`
      <div class="mb-4 p-3 rounded-xl border text-xs flex items-center justify-between gap-2" style="background:#ECFDF5;border-color:#6EE7B7;color:#065F46">
        <span><i class="fas fa-lock mr-1.5"></i><strong>Presupuesto Aprobado por Asamblea:</strong> Las partidas están bloqueadas contra edición accidental (Ley 675 Art. 38).</span>
        <button class="btn btn-outline btn-sm" id="reopen-pres-btn" style="border-color:#059669;color:#065F46">Reabrir a Borrador</button>
      </div>`:""}
    <div class="grid grid-cols-3 gap-4 mb-4">
      <div class="form-group">
        <label class="form-label">Año</label>
        <input id="pres-year" type="number" class="form-input" value="${o.year}" ${t?"disabled":""}>
      </div>
      <div class="form-group">
        <label class="form-label">Nombre</label>
        <input id="pres-name" class="form-input" value="${esc(o.name)}" placeholder="Ej: Presupuesto 2026" ${t?"disabled":""}>
      </div>
      <div class="form-group">
        <label class="form-label">Estado</label>
        <select id="pres-status" class="form-input" ${t?"disabled":""}>
          <option value="draft" ${o.status==="draft"?"selected":""}>Borrador</option>
          <option value="approved" ${o.status==="approved"?"selected":""}>Aprobado</option>
        </select>
      </div>
    </div>
    <div class="mb-2 flex justify-between items-center">
      <h5 class="font-bold text-sm">Cuentas y Montos</h5>
      ${t?"":'<button class="btn btn-sm btn-outline" id="add-pres-line"><i class="fas fa-plus mr-1"></i>Añadir Cuenta</button>'}
    </div>
    <div class="overflow-x-auto" style="max-height: 340px">
      <table class="data-table text-sm" id="pres-lines-table">
        <thead>
          <tr>
            <th>Cuenta (PUC)</th><th class="text-right">Monto Anual</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${e.map((c,m)=>`
            <tr data-idx="${m}">
              <td>
                <select class="form-input pres-acc-select" style="min-width: 260px" ${t?"disabled":""}>
                  ${s.map(g=>r(g,c.account_id)).join("")}
                </select>
              </td>
              <td><input type="number" class="form-input text-right pres-amount" value="${c.annual_amount}" ${t?"disabled":""}></td>
              <td>${t?"—":'<button class="btn btn-danger btn-sm remove-line"><i class="fas fa-trash"></i></button>'}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
    <div id="pres-modal-summary" class="mt-3 p-3 rounded-xl border grid grid-cols-3 gap-2 text-xs" style="background:#FBF9F5;border-color:#E5E7EB"></div>
    `,`<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
     ${t?"":'<button class="btn btn-primary" id="save-pres-btn"><i class="fas fa-save mr-1"></i>Guardar</button>'}`);const d=document.getElementById("pres-lines-table").querySelector("tbody"),f=()=>{let c=0,m=0;d.querySelectorAll("tr").forEach(y=>{var D;const $=y.querySelector(".pres-acc-select"),E=parseFloat(((D=y.querySelector(".pres-amount"))==null?void 0:D.value)||"0")||0,R=n.get($==null?void 0:$.value);Pe((R==null?void 0:R.code)||"")==="INCOME"?c+=E:m+=E});const g=c-m,l=document.getElementById("pres-modal-summary");l&&(l.innerHTML=`
        <div><span style="color:#6B7280">Ingresos (Clase 4):</span> <strong class="block text-sm" style="color:#059669">${fmt(c)}</strong></div>
        <div><span style="color:#6B7280">Gastos/Costos (5/6):</span> <strong class="block text-sm" style="color:#DC2626">${fmt(m)}</strong>
          <span class="text-[11px]" style="color:#6B7280">Imprevistos 1% ref.: ${fmt(m*.01)}</span>
        </div>
        <div><span style="color:#6B7280">Equilibrio (Ing. − Gas.):</span> <strong class="block text-sm" style="color:${Math.abs(g)<1?"#059669":"#D97706"}">${fmt(g)}</strong></div>`)};f(),(p=document.getElementById("reopen-pres-btn"))==null||p.addEventListener("click",async()=>{if(confirm("¿Reabrir este presupuesto aprobado a estado Borrador? Esta acción quedará registrada en auditoría."))try{await pb.update("ph_budgets",a,{status:"draft"}),await API.logAudit("REOPEN_PH_BUDGET","PhBudget",a,`Presupuesto ${o.year} - ${o.name} reabierto a borrador`),showToast("Presupuesto reabierto a Borrador.","success"),closeModal(),Tt(a)}catch(c){showToast(c.message||"No se pudo reabrir.","error")}}),(b=document.getElementById("add-pres-line"))==null||b.addEventListener("click",()=>{var m,g,l;const c=document.createElement("tr");c.innerHTML=`
      <td>
        <select class="form-input pres-acc-select" style="min-width: 260px">
          ${s.map(y=>r(y,"")).join("")}
        </select>
      </td>
      <td><input type="number" class="form-input text-right pres-amount" value="0"></td>
      <td><button class="btn btn-danger btn-sm remove-line"><i class="fas fa-trash"></i></button></td>
    `,d.appendChild(c),(m=c.querySelector(".remove-line"))==null||m.addEventListener("click",()=>{c.remove(),f()}),(g=c.querySelector(".pres-acc-select"))==null||g.addEventListener("change",f),(l=c.querySelector(".pres-amount"))==null||l.addEventListener("input",f),f()}),d.querySelectorAll(".remove-line").forEach(c=>{c.addEventListener("click",()=>{c.closest("tr").remove(),f()})}),d.querySelectorAll(".pres-acc-select").forEach(c=>c.addEventListener("change",f)),d.querySelectorAll(".pres-amount").forEach(c=>c.addEventListener("input",f)),(u=document.getElementById("save-pres-btn"))==null||u.addEventListener("click",async()=>{const c=document.getElementById("save-pres-btn"),m=[];let g=0,l=0;d.querySelectorAll("tr").forEach(E=>{const R=E.querySelector(".pres-acc-select").value,v=parseFloat(E.querySelector(".pres-amount").value)||0,D=n.get(R);Pe((D==null?void 0:D.code)||"")==="INCOME"?g+=v:l+=v,m.push({account_id:R,annual_amount:v})});const y=l>0?l:g,$={id:a,year:parseInt(document.getElementById("pres-year").value,10),name:document.getElementById("pres-name").value,status:document.getElementById("pres-status").value,total_amount:y};if(!$.name||!$.year)return showToast("Nombre y Año son requeridos","warning");c.disabled=!0,c.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...';try{await API.savePhBudget($,m),showToast("Presupuesto guardado correctamente","success"),closeModal(),Bt(document.getElementById("ph-pres-content"))}catch(E){showToast(E.message,"error"),c.disabled=!1,c.innerHTML='<i class="fas fa-save mr-1"></i>Guardar'}})}async function ea(a){var o,e;a.innerHTML='<div class="py-10 text-center"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando comparativa...</div>';try{const t=await API.getPhBudgets();if(t.length===0){a.innerHTML='<div class="py-12 text-center text-gray-500">No hay presupuestos creados para comparar ejecución.</div>';return}const i=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],s=new Date().getMonth()+1;a.innerHTML=`
      <div class="bg-white rounded-2xl border p-4 mb-4 flex flex-wrap gap-4 items-end">
        <div class="flex-1 min-w-[220px]">
          <label class="form-label">Selecciona Presupuesto</label>
          <select id="exec-pres-id" class="form-input">
            ${t.map(d=>`<option value="${d.id}" data-year="${d.year}">${d.year} - ${esc(d.name)}</option>`).join("")}
          </select>
        </div>
        <div style="min-width:170px">
          <label class="form-label">Corte YTD al mes de</label>
          <select id="exec-cutoff-month" class="form-input">
            ${i.map((d,f)=>`<option value="${f+1}" ${f+1===s?"selected":""}>${d} (${f+1}/12)</option>`).join("")}
          </select>
        </div>
        <button class="btn btn-primary" id="refresh-exec-btn"><i class="fas fa-sync mr-1"></i>Actualizar</button>
      </div>
      <div id="exec-results"></div>`;const n=a.querySelector("#exec-results"),r=async()=>{var u;const d=document.getElementById("exec-pres-id"),f=parseInt(((u=document.getElementById("exec-cutoff-month"))==null?void 0:u.value)||"12",10),p=d.value,b=d.options[d.selectedIndex].dataset.year;n.innerHTML='<div class="py-10 text-center"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando ejecución...</div>';try{const m=(await API.getBudgetExecution(p,b)).map(E=>{var ee,oe;const v=(Array.isArray(E.monthly_executed)?E.monthly_executed:[]).slice(0,f).reduce((W,se)=>W+Number(se||0),0),D=Number(E.annual_amount||0)/12*f,O=Pe(((oe=(ee=E.expand)==null?void 0:ee.account_id)==null?void 0:oe.code)||"");return{...E,execYtd:v,expectedYtd:D,nature:O}}),g=m.filter(E=>E.nature==="INCOME"),l=m.filter(E=>E.nature!=="INCOME"),y=(E,R,v)=>{if(!R.length)return"";const D=R.reduce((W,se)=>W+Number(se.annual_amount||0),0),O=R.reduce((W,se)=>W+se.expectedYtd,0),ee=R.reduce((W,se)=>W+Math.abs(se.execYtd),0),oe=v?ee-O:O-ee;return`
            <tr style="background:#FBF9F5"><td colspan="6" class="font-bold text-xs uppercase tracking-wider" style="color:#1B4332">${E}</td></tr>
            ${R.map(W=>{var ce,I,B,z;const se=Math.abs(W.execYtd),K=v?se-W.expectedYtd:W.expectedYtd-se,ie=W.expectedYtd>0?se/W.expectedYtd*100:0,de=v?ie>=95?"text-green-600":ie>=75?"text-orange-600":"text-red-600":ie>100?"text-red-600":ie>90?"text-orange-600":"text-green-600";return`
                <tr>
                  <td><span class="font-bold">${(I=(ce=W.expand)==null?void 0:ce.account_id)==null?void 0:I.code}</span> - ${esc((z=(B=W.expand)==null?void 0:B.account_id)==null?void 0:z.name)}</td>
                  <td class="text-right">${fmt(W.annual_amount)}</td>
                  <td class="text-right font-semibold">${fmt(W.expectedYtd)}</td>
                  <td class="text-right font-semibold">${fmt(se)}</td>
                  <td class="text-right ${K<0?"text-red-600":"text-green-600"}">${fmt(K)}</td>
                  <td class="text-right font-bold ${de}">${ie.toFixed(1)}%</td>
                </tr>`}).join("")}
            <tr class="bg-gray-50 font-bold">
              <td>Subtotal ${E}</td>
              <td class="text-right">${fmt(D)}</td>
              <td class="text-right">${fmt(O)}</td>
              <td class="text-right">${fmt(ee)}</td>
              <td class="text-right ${oe<0?"text-red-600":"text-green-600"}">${fmt(oe)}</td>
              <td class="text-right">${O>0?(ee/O*100).toFixed(1)+"%":"—"}</td>
            </tr>`},$=g.reduce((E,R)=>E+Math.abs(R.execYtd),0)-l.reduce((E,R)=>E+Math.abs(R.execYtd),0);n.innerHTML=`
          <div class="bg-white rounded-2xl border overflow-hidden">
            <table class="data-table text-sm">
              <thead>
                <tr>
                  <th>Cuenta</th>
                  <th class="text-right">Presup. Anual</th>
                  <th class="text-right">Esperado YTD (${f}/12)</th>
                  <th class="text-right">Ejecutado YTD</th>
                  <th class="text-right">Variación YTD</th>
                  <th class="text-right">% Ejec. YTD</th>
                </tr>
              </thead>
              <tbody>
                ${y("Ingresos (Clase 4)",g,!0)}
                ${y("Gastos y Costos (Clases 5 y 6)",l,!1)}
                <tr class="font-bold" style="background:#F3F4F6">
                  <td colspan="3">Resultado Neto Ejecutado YTD (Ingresos − Gastos)</td>
                  <td class="text-right ${$<0?"text-red-600":"text-green-600"}">${fmt($)}</td>
                  <td colspan="2"></td>
                </tr>
              </tbody>
            </table>
          </div>`}catch(c){n.innerHTML=`<div class="alert alert-danger">${esc(c.message)}</div>`}};(o=document.getElementById("refresh-exec-btn"))==null||o.addEventListener("click",r),(e=document.getElementById("exec-cutoff-month"))==null||e.addEventListener("change",r),r()}catch(t){a.innerHTML=`<div class="alert alert-danger">${esc(t.message)}</div>`}}async function St(a,o){var V,L;const[e,t,i]=await Promise.all([window.pb.get("ph_invoices",a,{expand:"property_id,property_id.owner_id"}),window.API.getPhInvoiceLines(a),window.API.getPhBillingConcepts(!1).catch(()=>[])]),s=(V=e.expand)==null?void 0:V.property_id;let n=(L=s==null?void 0:s.expand)==null?void 0:L.owner_id;if(!n&&(s!=null&&s.owner_id))try{n=await window.pb.get("third_parties",s.owner_id)}catch{}let r=[];if(o==="statement")try{const h=window.pb.escapeFilterValue(e.property_id),x=await window.pb.listAll("ph_invoices",{filter:`property_id="${h}" && id!="${a}" && status!="paid" && status!="voided" && period < "${e.period}"`,sort:"period"}),_={};(x||[]).forEach(P=>{(!_[P.period]||P.number>_[P.period].number)&&(_[P.period]=P)}),r=Object.values(_)}catch(h){console.warn("Error al cargar cartera pendiente:",h)}const[d,f,p,b,u,c,m,g]=await Promise.all([window.API.getSetting("company_name").catch(()=>"GRAVY S.A.S"),window.API.getSetting("company_nit").catch(()=>""),window.API.getSetting("company_address").catch(()=>""),window.API.getSetting("company_phone").catch(()=>""),window.API.getSetting("company_email").catch(()=>""),window.API.getSetting("company_city").catch(()=>""),window.API.getSetting("company_logo").catch(()=>""),window.API.getSetting("ph_invoice_footer_note").catch(()=>"")]);function l(h){if(!h)return"CONCEPTO";const x=String(h).trim(),_=x.toLowerCase().replace(/[áàäâ]/g,"a").replace(/[éèëê]/g,"e").replace(/[íìïî]/g,"i").replace(/[óòöô]/g,"o").replace(/[úùüû]/g,"u");return _.includes("interes")&&_.includes("mora")||_==="mora"||_.startsWith("mora ")||_.includes("intereses mora")?"INTERESES DE MORA":_.includes("cuota de administracion")||_.includes("cuota administracion")||_.includes("cuota ordinaria")||_==="administracion"?"CUOTA ADMINISTRACION":_.includes("fondo de imprevistos")||_.includes("fondo imprevistos")?"FONDO DE IMPREVISTOS":x}const y={},$={};let E="";(i||[]).forEach(h=>{const x=String(h.code||"").trim().toUpperCase(),_=String(h.name||"").trim();y[h.id]=h,(x==="MORA"||_.toUpperCase().includes("MORA"))&&(E=h.id),$[l(_)]=h.id});function R(h){const x=h.concept_id||"",_=h.description||"Concepto",P=l(_),T=x?y[x]:null;if(x&&(x===E||T&&(T.code==="MORA"||String(T.name).toUpperCase().includes("MORA")))||P==="INTERESES DE MORA")return{groupKey:"__MORA__",conceptId:(T?T.id:E)||"",description:"INTERESES DE MORA"};if(T)return{groupKey:"ID_"+T.id,conceptId:T.id,description:String(T.name).toUpperCase()};if($[P]){const q=$[P],ae=y[q];if(ae)return{groupKey:"ID_"+ae.id,conceptId:ae.id,description:String(ae.name).toUpperCase()}}return x?{groupKey:"ID_"+x,conceptId:x,description:P||String(_).toUpperCase()}:{groupKey:"__TEXT_"+P,conceptId:"",description:P||"CONCEPTO"}}const v={};t.forEach(h=>{const x=R(h);v[x.groupKey]||(v[x.groupKey]={conceptId:x.conceptId,description:x.description,saldoAnterior:0,cobrosMes:0,saldoActual:0}),v[x.groupKey].cobrosMes+=Number(h.amount)||0,v[x.groupKey].saldoActual+=Number(h.amount)||0});let D={};try{const h=`${window.pb.baseUrl}/api/ph/unit-balance?propertyId=${encodeURIComponent(e.property_id)}`,x=await fetch(h,{headers:window.pb.headers()});if(x.ok){const _=await x.json();Array.isArray(_==null?void 0:_.invoices)&&_.invoices.forEach(P=>{D[P.invoiceId]=P})}}catch(h){console.warn("Error al consultar saldo contable de unidad:",h)}if(Object.keys(D).length===0&&r.length>0)try{for(const h of r){const x=window.pb.escapeFilterValue(h.number),P=(await window.pb.listAll("tx_lines",{filter:`(cross_doc_ref="${x}" || cross_doc_ref~"${x}-") && credit > 0 && (tx_id.status="active" || tx_id.status="posted")`}).catch(()=>[])||[]).reduce((M,q)=>M+(Number(q.credit)||0),0),T=Number(h.total||0),k=Math.max(0,T-P);D[h.id]={invoiceId:h.id,invoiceNumber:h.number,period:h.period,total:T,paidAmount:P,pendingAmount:k,isSettled:k<.01}}}catch(h){console.warn("Error en fallback contable de saldo anterior:",h)}let O=999999,ee=0;const oe=`${e.period}-01`;try{const h=window.pb.escapeFilterValue(e.property_id),x=n!=null&&n.id?window.pb.escapeFilterValue(n.id):"",[_,P]=await Promise.all([window.pb.listAll("tx_lines",{filter:`account_id.code ~ "13%" && tx_id.status = "active" && tx_id.date < "${oe}" && (cross_doc_ref ~ "${h}" || third_party_id = "${x}")`}).catch(()=>[]),window.pb.listAll("tx_lines",{filter:`account_id.code ~ "28%" && tx_id.status = "active" && tx_id.date < "${oe}" && (cross_doc_ref ~ "${h}" || third_party_id = "${x}")`}).catch(()=>[])]),T=(_||[]).reduce((M,q)=>M+(Number(q.debit)||0)-(Number(q.credit)||0),0),k=(P||[]).reduce((M,q)=>M+(Number(q.credit)||0)-(Number(q.debit)||0),0);O=Math.max(0,T-k),ee=Math.max(0,-T)+Math.max(0,k)}catch{}const W=O<.01?[]:r;for(const h of W)try{const x=D[h.id];if(x&&(x.isSettled||Number(x.pendingAmount||0)<.01))continue;const _=Number(h.total||0),P=x?Number(x.pendingAmount||0):_,T=_>.01&&P<_?P/_:1;(await window.API.getPhInvoiceLines(h.id)).forEach(M=>{const q=Number(M.amount)||0,ae=Math.round(q*T);if(ae<.01)return;const C=R(M);v[C.groupKey]||(v[C.groupKey]={conceptId:C.conceptId,description:C.description,saldoAnterior:0,cobrosMes:0,saldoActual:0}),v[C.groupKey].saldoAnterior+=ae,v[C.groupKey].saldoActual+=ae})}catch{}if(O>.01){const h=Object.values(v).reduce((x,_)=>x+(_.saldoAnterior||0),0);if(h>.01&&Math.abs(h-O)>.01){const x=O/h;let _=0;const P=Object.keys(v).filter(T=>v[T].saldoAnterior>0);P.forEach((T,k)=>{if(k===P.length-1){const M=Math.round((O-_)*100)/100;v[T].saldoAnterior=M}else{const M=Math.round(v[T].saldoAnterior*x*100)/100;v[T].saldoAnterior=M,_+=M}v[T].saldoActual=Math.round((v[T].cobrosMes+v[T].saldoAnterior)*100)/100})}else if(h<=.01){const x=Object.keys(v).find(_=>_.includes("ADMIN")||v[_].description.includes("ADMIN"))||Object.keys(v)[0];x&&v[x]&&(v[x].saldoAnterior=O,v[x].saldoActual=Math.round((v[x].cobrosMes+O)*100)/100)}}else Object.keys(v).forEach(h=>{v[h].saldoAnterior>0&&(v[h].saldoActual-=v[h].saldoAnterior,v[h].saldoAnterior=0)});const se=Object.values(v).reduce((h,x)=>h+x.cobrosMes,0);let K=0;if(ee>.01&&se>0){K=Math.min(ee,se);const h=Math.max(0,Math.round((ee-K)*100)/100),x=h>.01?`SALDO A FAVOR APLICADO (ANTICIPO PREVIO - REMANENTE: ${j(h)})`:"SALDO A FAVOR APLICADO (ANTICIPO PREVIO)";v.__ANTICIPO_APLICADO__={conceptId:"",description:x,saldoAnterior:-K,cobrosMes:0,saldoActual:-K}}const ie=Math.max(0,Math.round((ee-K)*100)/100),de=[];if(ie>.01){let h=B(e.period);const x=e.period.split("-").map(Number);let _=x[0],P=x[1]+1;P>12&&(P=1,_++),h=`${_}-${String(P).padStart(2,"0")}`;let T=ie;const k=se>0?se:T;for(;T>.01;){const M=Math.round(Math.min(T,k)*100)/100,q=M<k;de.push({period:h,monthName:z(h),amount:M,isPartial:q,status:q?`Abono parcial (${j(M)} de ${j(k)})`:"Cubierto por anticipado (100%)"}),T=Math.round((T-M)*100)/100;let[ae,C]=h.split("-").map(Number);if(C++,C>12&&(C=1,ae++),h=`${ae}-${String(C).padStart(2,"0")}`,M>=T&&T<=.01)break}}const ce=Object.keys(v).map(h=>v[h]);ce.sort((h,x)=>{const _=h.description.toUpperCase(),P=x.description.toUpperCase(),T=_.includes("ANTICIPO")||_.includes("SALDO A FAVOR"),k=P.includes("ANTICIPO")||P.includes("SALDO A FAVOR");return T&&!k?1:!T&&k||_.includes("ADMIN")&&!P.includes("ADMIN")?-1:!_.includes("ADMIN")&&P.includes("ADMIN")||_.includes("MORA")&&!P.includes("MORA")?1:!_.includes("MORA")&&P.includes("MORA")?-1:_.localeCompare(P,"es")});const I=ce.reduce((h,x)=>h+x.saldoActual,0);function B(h){if(!h||typeof h!="string")return"";const x=h.split("-");let _=parseInt(x[0],10),P=parseInt(x[1],10)-1;return P<1&&(P=12,_-=1),`${_}-${String(P).padStart(2,"0")}`}function z(h){if(!h)return"";const x=h.split("-"),_=parseInt(x[1],10)||1;return["ENERO","FEBRERO","MARZO","ABRIL","MAYO","JUNIO","JULIO","AGOSTO","SEPTIEMBRE","OCTUBRE","NOVIEMBRE","DICIEMBRE"][_-1]||""}const H=B(e.period),Q=z(H);let Y=0,X=0;if(H)try{const h=window.pb.escapeFilterValue(e.property_id),x=(s==null?void 0:s.owner_id)||(n==null?void 0:n.id)||"",_=x?window.pb.escapeFilterValue(x):"",P=`${H}-01`,T=`${H}-31`;try{let k=`date >= "${P}" && date <= "${T}" && status="active" && (number ~ "RC-" || teso_mode != "")`;_?k+=` && (third_party_id="${_}" || teso_params~"${h}")`:k+=` && teso_params~"${h}"`;const M=await window.pb.listAll("transactions",{filter:k}).catch(()=>[]);for(const q of M||[]){let ae=0;try{const C=JSON.parse(q.teso_params||"{}");C.amount&&(ae=Number(C.amount)||0)}catch{}ae<=0&&q.id&&(ae=(await window.pb.listAll("tx_lines",{filter:`tx_id="${q.id}" && credit > 0`,expand:"account_id"}).catch(()=>[])||[]).reduce((S,F)=>{var le,Z;const G=String(((Z=(le=F.expand)==null?void 0:le.account_id)==null?void 0:Z.code)||F.account_code||"");return!G||G.startsWith("13")?S+(Number(F.credit)||0):S},0)),Y+=ae}}catch(k){console.warn("Error al consultar transacciones de recaudo de unidad:",k)}if(Y<=0)try{const M=(await window.pb.listAll("tx_lines",{filter:`account_id.code ~ "13%" && tx_id.status = "active" && tx_id.date >= "${P}" && tx_id.date <= "${T}" && credit > 0 && (cross_doc_ref ~ "${h}" || third_party_id = "${_}")`}).catch(()=>[])||[]).reduce((q,ae)=>q+(Number(ae.credit)||0),0);M>0&&(Y=M)}catch{}try{const k=await window.pb.listAll("transactions",{filter:`date >= "${P}" && date <= "${T}" && status="active" && (number ~ "RC-" || teso_mode != "")`}).catch(()=>[]);if(k&&k.length>0)for(const M of k)try{const q=JSON.parse(M.teso_params||"{}");q.amount?X+=Number(q.amount)||0:M.total&&(X+=Number(M.total)||0)}catch{M.total&&(X+=Number(M.total)||0)}}catch(k){console.warn("Error al consultar recaudo total del mes:",k)}if(X<=0){const k=await window.pb.listAll("ph_invoices",{filter:`period="${H}" && status="paid"`}).catch(()=>[]);k&&k.length>0&&(X=k.reduce((M,q)=>M+(Number(q.total)||0),0))}}catch(h){console.warn("Error al calcular recaudos del mes anterior:",h)}const te=n!=null&&n.doc_number?n.doc_number+(n.dv?"-"+n.dv:""):(n==null?void 0:n.nit)||(n==null?void 0:n.document)||"—",re=e.number||"cuenta",J=((s==null?void 0:s.name)||(s==null?void 0:s.code)||"Unidad").replace(/[^a-zA-Z0-9_\-]/g,"_"),w=`${o==="statement"?"EstadoCuenta":"CuentaCobro"}_${re}_${J}`,A=(e.notes||g||"CONSIGNAR EN LAS CUENTAS BANCARIAS AUTORIZADAS DE LA COPROPIEDAD INDICANDO LA REFERENCIA DE UNIDAD PARA RECAUDO.").trim();return{filename:w,statementData:{companyName:d,companyNit:f,companyAddress:p,companyPhone:b,companyEmail:u,companyCity:c,companyLogo:m,docType:o,docNumber:re,period:e.period,date:e.date,dueDate:e.due_date||e.date,propertyName:(s==null?void 0:s.name)||(s==null?void 0:s.code)||"Unidad",propertyCode:(s==null?void 0:s.code)||"",propertyArea:(s==null?void 0:s.area_m2)||(s==null?void 0:s.area)||"",propertyCoef:s!=null&&s.coef_participacion?`${s.coef_participacion}%`:"",propertyMatricula:(s==null?void 0:s.matricula)||"",ownerName:(n==null?void 0:n.name)||"Copropietario",ownerNit:te,ownerDocNumber:te,ownerAddress:(n==null?void 0:n.address)||"",ownerPhone:(n==null?void 0:n.phone)||(n==null?void 0:n.celular)||"—",ownerEmail:(n==null?void 0:n.email)||(n==null?void 0:n.correo)||"—",conceptsList:ce,totalActual:I,notes:A,previousBalance:ee>.01?-ee:O>.01&&O<9e8?O:0,totalAdvanceAvailable:ee,advanceAppliedToThisMonth:K,prevMonthUnitRecaudo:Y,prevMonthTotalRecaudo:X,prevMonthName:Q,futureAdvances:de,futureAdvanceRemaining:ie}}}async function Nt(a,o){try{window.showToast("Generando documento oficial en PDF...","info");const{filename:e,statementData:t}=await St(a,o);let i="";try{const p=await window.API.generatePhStatementPdfDirect(t,e);p&&p.pdfBase64&&(i=p.pdfBase64)}catch(p){console.warn("Fallo generación directa orquestador, intentando fallback backend:",p);const b=await window.API.downloadPhInvoicePdf(a,o);b&&b.pdfBase64&&(i=b.pdfBase64)}if(!i)throw new Error("No se pudo generar el archivo PDF oficial.");const s=atob(i),n=new Array(s.length);for(let p=0;p<s.length;p++)n[p]=s.charCodeAt(p);const r=new Uint8Array(n),d=new Blob([r],{type:"application/pdf"}),f=URL.createObjectURL(d);window.open(f,"_blank"),window.showToast("Documento PDF oficial abierto en nueva pestaña.","success")}catch(e){console.error("Error al imprimir documento PDF:",e),window.showToast("Error al generar PDF: "+(e.message||e),"error")}}async function Mt(a){var o,e;try{const i=(o=(await window.pb.get("ph_invoices",a,{expand:"property_id,property_id.owner_id"})).expand)==null?void 0:o.property_id,s=(e=i==null?void 0:i.expand)==null?void 0:e.owner_id,n=(s==null?void 0:s.email)||(s==null?void 0:s.correo)||"";window.openModal("Enviar Documento por Correo",`<div class="space-y-4">
        <p class="text-xs text-gray-500">Envía la factura o estado de cuenta al propietario de la unidad <strong>${window.esc((i==null?void 0:i.name)||"")}</strong>.</p>
        <div class="p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-700 flex items-center gap-2">
          <i class="fas fa-file-pdf text-red-500 text-base"></i>
          <span>Se adjuntará automáticamente el archivo <strong>PDF oficial</strong> de cobro en el correo.</span>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Correo Destinatario <span class="text-red-500">*</span></label>
          <input id="ph-email-dest" type="email" class="form-input" value="${window.esc(n)}" placeholder="correo@ejemplo.com">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Tipo de Documento</label>
          <select id="ph-email-type" class="form-input" disabled>
            <option value="statement" selected>Estado de Cuenta Completo (Incluye Cartera y Saldos Anteriores)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Asunto Personalizado (Opcional)</label>
          <input id="ph-email-subject" class="form-input" placeholder="Asunto predeterminado del sistema">
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Mensaje Corto (Opcional)</label>
          <textarea id="ph-email-msg" class="form-input" rows="2" placeholder="Se enviará junto al cobro..."></textarea>
        </div>
      </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="ph-email-send-btn"><i class="fas fa-paper-plane mr-1"></i> Enviar</button>`),setTimeout(()=>{var r;(r=document.getElementById("ph-email-send-btn"))==null||r.addEventListener("click",async()=>{var c,m,g,l;const d=(c=document.getElementById("ph-email-dest"))==null?void 0:c.value.trim(),f=(m=document.getElementById("ph-email-type"))==null?void 0:m.value,p=(g=document.getElementById("ph-email-subject"))==null?void 0:g.value.trim(),b=(l=document.getElementById("ph-email-msg"))==null?void 0:l.value.trim();if(!d){window.showToast("El correo destinatario es obligatorio.","warning");return}const u=document.getElementById("ph-email-send-btn");u.disabled=!0,u.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Enviando...';try{const y=await window.API.sendPhInvoiceEmail(a,f,d,p,b);window.showToast(y.message||"Correo enviado exitosamente","success"),window.closeModal()}catch(y){window.showToast(y.message||"Error al enviar correo","error"),u.disabled=!1,u.innerHTML='<i class="fas fa-paper-plane mr-1"></i> Enviar'}})},40)}catch(t){window.showToast("Error al cargar datos de contacto: "+t.message,"error")}}async function st(a){await Dt(a,"statement")}async function Dt(a,o){try{window.showToast("Generando y descargando PDF oficial...","info");const{filename:e,statementData:t}=await St(a,o);let i="",s=e?`${e}.pdf`:`Factura_${a}.pdf`;try{const u=await window.API.generatePhStatementPdfDirect(t,e);u&&u.pdfBase64&&(i=u.pdfBase64,u.filename&&(s=u.filename.endsWith(".pdf")?u.filename:`${u.filename}.pdf`))}catch(u){console.warn("Fallo generación directa orquestador, intentando fallback backend:",u);const c=await window.API.downloadPhInvoicePdf(a,o);c&&c.pdfBase64&&(i=c.pdfBase64,c.filename&&(s=c.filename.endsWith(".pdf")?c.filename:`${c.filename}.pdf`))}if(!i)throw new Error("No se pudo generar el archivo PDF oficial desde el orquestador.");const n=atob(i),r=new Array(n.length);for(let u=0;u<n.length;u++)r[u]=n.charCodeAt(u);const d=new Uint8Array(r),f=new Blob([d],{type:"application/pdf"}),p=window.URL.createObjectURL(f),b=document.createElement("a");b.href=p,b.download=s,document.body.appendChild(b),b.click(),document.body.removeChild(b),window.URL.revokeObjectURL(p),window.showToast("Archivo PDF oficial descargado exitosamente.","success")}catch(e){console.error("[GRAVY PH DOWNLOAD PDF ERROR]",e),window.showToast("Error al descargar PDF: "+(e.message||e),"error")}}async function Lt(){const a=document.getElementById("ph-period-filter"),o=(a&&a.value?a.value.trim():"")||ye();window.openModal("Imprimir Período en PDF (Lote Unificado)",`<div class="space-y-4">
      <p class="text-sm text-gray-600">
        Esta utilidad compila todas las facturas activas del período en un <strong>único documento PDF multipágina</strong> (1 página tamaño Carta por unidad), en orden correlativo, listo para impresión masiva inmediata con <code>Ctrl + P</code>.
      </p>
      <div class="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-800 flex items-center gap-2">
        <i class="fas fa-print text-blue-600 text-base"></i>
        <span>Ideal para la entrega física de cuentas de cobro en portería o casilleros sin necesidad de imprimir unidad por unidad.</span>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div class="form-group mb-0">
          <label class="form-label">Período de Facturación</label>
          <input id="ph-bulk-pdf-period" type="month" class="form-input" value="${window.esc(o)}" disabled>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Tipo de Documento</label>
          <select id="ph-bulk-pdf-type" class="form-input" disabled>
            <option value="statement" selected>Estados de Cuenta Integrales (Con Cartera / Saldos Anteriores)</option>
          </select>
        </div>
      </div>
      
      <!-- Estado y progreso -->
      <div id="ph-bulk-pdf-status" class="hidden text-xs font-semibold text-blue-600 flex items-center gap-2 p-3 rounded-lg bg-blue-50 border border-blue-100">
        <i class="fas fa-spinner fa-spin text-base"></i>
        <span>El orquestador está compilando el archivo PDF unificado en alta fidelidad... Por favor espere unos segundos.</span>
      </div>
    </div>`,`<button class="btn btn-outline" id="ph-bulk-pdf-cancel" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-bulk-pdf-download-btn"><i class="fas fa-download mr-1"></i> Descargar PDF Unificado</button>`),setTimeout(()=>{var e;(e=document.getElementById("ph-bulk-pdf-download-btn"))==null||e.addEventListener("click",async()=>{const t=document.getElementById("ph-bulk-pdf-period"),i=document.getElementById("ph-period-filter"),s=(t&&t.value?t.value.trim():"")||(i&&i.value?i.value.trim():"")||o||ye();if(!s){window.showToast("Por favor seleccione un período válido.","error");return}const n="statement",r=document.getElementById("ph-bulk-pdf-download-btn"),d=document.getElementById("ph-bulk-pdf-cancel"),f=document.getElementById("ph-bulk-pdf-status");r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Generando PDF...',d.disabled=!0,f&&f.classList.remove("hidden");try{window.showToast("Compilando lote de facturas en PDF...","info");const p=await window.API.downloadPhPeriodPdf(s,n);if(p&&p.success&&p.pdfBase64){const b=atob(p.pdfBase64),u=new Array(b.length);for(let y=0;y<b.length;y++)u[y]=b.charCodeAt(y);const c=new Uint8Array(u),m=new Blob([c],{type:"application/pdf"}),g=window.URL.createObjectURL(m),l=document.createElement("a");l.href=g,l.download=p.filename||`Facturas_Copropiedad_${s}.pdf`,document.body.appendChild(l),l.click(),document.body.removeChild(l),window.URL.revokeObjectURL(g),window.showToast(`PDF unificado descargado exitosamente (${p.totalInvoices||"todas las"} unidades compiladas).`,"success"),window.closeModal();return}throw new Error((p==null?void 0:p.message)||"No se recibió el archivo PDF consolidado desde el servidor.")}catch(p){console.error("[GRAVY PH BULK PDF ERROR]",p),window.showToast(p.message||"Error al generar el PDF unificado","error"),r.disabled=!1,r.innerHTML='<i class="fas fa-download mr-1"></i> Descargar PDF Unificado',d.disabled=!1,f&&f.classList.add("hidden")}})},40)}async function Ft(){var u,c;const a=document.getElementById("ph-period-filter"),o=(a&&a.value?a.value.trim():"")||ye();let e="",t="",i="",s="Copropiedad",n=null,r=0,d=0;try{const[m,g,l,y,$]=await Promise.all([window.API.getSetting("ph_email_template_invoice_subject").catch(()=>""),window.API.getSetting("ph_email_template_invoice_body").catch(()=>""),window.API.getSetting("ph_email_monthly_notice").catch(()=>""),window.API.getSetting("company_name").catch(()=>"Copropiedad"),window.API.getPhInvoices({filter:`period="${window.pb.escapeFilterValue(o)}" && status != 'voided'`,perPage:500,expand:"property_id,property_id.owner_id"}).catch(()=>({items:[]}))]);e=m||"",t=g||"",i=l||"",s=y||"Copropiedad",$&&$.items&&$.items.length>0&&(n=$.items[0],r=$.items.length,d=$.items.filter(E=>!E.email_sent&&E.email_status!=="sent").length)}catch{}const f=e||"{copropiedad} — Estado de Cuenta {periodo} — Unidad {unidad}",p=t||`Estimado(a) {propietario},

Le compartimos su estado de cuenta integral correspondiente al período {periodo} para la unidad {unidad}.

{aviso_adicional}

Adjunto a este correo encontrará su documento oficial en formato PDF.

Instrucciones de Pago:
{instrucciones_pago}

Agradecemos realizar su pago oportunamente.
Atentamente,
Administración {copropiedad}`,b=i||"";window.openModal("Envío Masivo por Correo (Con PDF Adjunto)",`<div class="space-y-4">
      <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-center gap-2">
        <i class="fas fa-shield-alt text-amber-600 text-base"></i>
        <span>El proceso aplicará la plantilla personalizada y control de ráfagas (rate limiting) para garantizar la compatibilidad con el servidor <strong>SMTP de Gmail</strong> sin bloqueos.</span>
      </div>

      <!-- Selector de Período y Documento -->
      <div class="grid grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label font-semibold">Período</label>
          <input id="ph-bulk-email-period" type="month" class="form-input" value="${window.esc(o)}" disabled>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-semibold">Tipo de Documento</label>
          <select id="ph-bulk-email-type" class="form-input" disabled>
            <option value="statement" selected>Estado de Cuenta Integral (Con Cartera y Saldos Anteriores)</option>
          </select>
        </div>
      </div>

      <!-- Pestañas del Modal -->
      <div class="flex border-b border-gray-200 text-xs font-semibold gap-4">
        <button type="button" id="ph-bulk-tab-edit-btn" class="pb-2 text-blue-600 border-b-2 border-blue-600 flex items-center gap-1 cursor-pointer">
          <i class="fas fa-pen-to-square"></i> Mensaje y Parámetros
        </button>
        <button type="button" id="ph-bulk-tab-prev-btn" class="pb-2 text-gray-500 hover:text-gray-700 flex items-center gap-1 cursor-pointer">
          <i class="fas fa-eye"></i> Vista Previa Simulada
        </button>
      </div>

      <!-- Pestaña 1: Editor -->
      <div id="ph-bulk-pane-edit" class="space-y-3">
        <div class="form-group mb-0">
          <label class="form-label font-semibold">Asunto del Correo (Con Tokens)</label>
          <input id="ph-bulk-email-subject" class="form-input font-mono text-xs" value="${window.esc(f)}" placeholder="Asunto...">
        </div>

        <!-- Chips interactivos de tokens -->
        <div class="p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs">
          <span class="font-bold text-gray-700 block mb-1"><i class="fas fa-tags mr-1"></i>Insertar variable en el campo activo:</span>
          <div class="flex flex-wrap gap-1" id="ph-bulk-email-tokens">
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{propietario}">{propietario}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{unidad}">{unidad}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{periodo}">{periodo}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{numero_factura}">{numero_factura}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{total_pagar}">{total_pagar}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-white border border-gray-300 text-gray-700 font-mono hover:bg-gray-100 transition cursor-pointer" data-token="{fecha_vencimiento}">{fecha_vencimiento}</button>
            <button type="button" class="ph-bulk-token px-2 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-800 font-mono font-bold hover:bg-amber-200 transition cursor-pointer" data-token="{aviso_adicional}">📢 {aviso_adicional}</button>
          </div>
        </div>

        <div class="form-group mb-0">
          <label class="form-label font-semibold">
            <span class="text-amber-600 mr-1">📢</span>Aviso / Circular Especial del Mes (Opcional)
          </label>
          <textarea id="ph-bulk-email-notice" class="form-input font-sans text-xs bg-amber-50/50 border-amber-200" rows="2" style="resize:vertical;"
            placeholder="Ej: Recuerde la asamblea extraordinaria de copropietarios convocada para el sábado 28 de marzo...">${window.esc(b)}</textarea>
          <p class="text-xs text-amber-700 mt-0.5">Se resalta en el correo como comunicado oficial o sustituye el token {aviso_adicional}.</p>
        </div>

        <div class="form-group mb-0">
          <label class="form-label font-semibold">Cuerpo / Mensaje del Correo</label>
          <textarea id="ph-bulk-email-message" class="form-input font-sans text-xs" rows="5" style="resize:vertical;"
            placeholder="Texto que recibirá el copropietario...">${window.esc(p)}</textarea>
        </div>

        <!-- Filtro inteligente para reanudar envíos pendientes -->
        <div class="p-2.5 rounded-lg bg-blue-50/80 border border-blue-200 text-xs mt-1">
          <label class="flex items-center gap-2 cursor-pointer font-semibold text-blue-950 select-none">
            <input type="checkbox" id="ph-bulk-email-only-pending" checked class="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer" />
            <span><i class="fas fa-filter text-blue-600 mr-1"></i> Omitir facturas ya enviadas exitosamente <span class="font-normal text-blue-700">(Reanudar solo pendientes del período)</span></span>
          </label>
        </div>
      </div>

      <!-- Pestaña 2: Vista Previa Simulada -->
      <div id="ph-bulk-pane-prev" class="hidden border rounded-xl p-3.5 bg-gray-50 border-gray-200 space-y-2.5">
        <div class="text-xs text-gray-500 font-semibold border-b pb-1.5 flex justify-between">
          <span>Vista Previa con datos de: <strong id="ph-prev-unit-label" class="text-blue-600">${((c=(u=n==null?void 0:n.expand)==null?void 0:u.property_id)==null?void 0:c.name)||"Unidad de Ejemplo"}</strong></span>
          <span class="text-green-600"><i class="fas fa-paperclip"></i> PDF adjunto incluido</span>
        </div>
        <div class="bg-white p-3 rounded-lg border border-gray-200 text-xs space-y-2">
          <div><strong class="text-gray-500">Asunto:</strong> <span id="ph-prev-subject" class="font-bold text-gray-800"></span></div>
          <hr class="border-gray-100">
          <div id="ph-prev-notice-box" class="hidden p-2.5 rounded bg-amber-50 border-l-4 border-amber-500 text-amber-900 text-xs">
            <strong class="block text-amber-800 mb-0.5">📢 AVISO IMPORTANTE DE LA ADMINISTRACIÓN</strong>
            <span id="ph-prev-notice-text"></span>
          </div>
          <div id="ph-prev-body" class="text-gray-700 whitespace-pre-line leading-relaxed"></div>
        </div>
      </div>
      
      <!-- Panel de Registro / Progreso -->
      <div id="ph-bulk-email-progress-container" class="hidden border rounded-xl p-3 bg-gray-50" style="border-color:#e2e8f0;">
        <div class="flex justify-between items-center mb-2">
          <span class="text-xs font-bold text-gray-500 uppercase">Estado del Envío</span>
          <span id="ph-bulk-email-progress-counts" class="text-xs font-bold text-blue-600">${d} / ${r} Pendientes</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5 mb-3 overflow-hidden">
          <div id="ph-bulk-email-progress-bar" class="bg-blue-600 h-2.5 rounded-full transition-all duration-300" style="width: 0%"></div>
        </div>
        <div id="ph-bulk-email-log" class="text-xs font-mono bg-white border p-2 rounded-lg overflow-y-auto max-h-36 space-y-1" style="height: 120px; border-color:#e2e8f0;">
          <p class="text-gray-400">${r>0?d>0?`Listo para enviar ${d} facturas pendientes.`:`Todas las facturas (${r}) de este período ya fueron enviadas.`:"No se encontraron facturas activas para el período seleccionado."}</p>
        </div>
      </div>
    </div>`,`<button class="btn btn-outline" id="ph-bulk-email-cancel" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="ph-bulk-email-confirm-btn"><i class="fas fa-mail-bulk mr-1"></i> Iniciar Envío Masivo</button>`),setTimeout(()=>{var R;let m=document.getElementById("ph-bulk-email-message");["ph-bulk-email-subject","ph-bulk-email-notice","ph-bulk-email-message"].forEach(v=>{var D;(D=document.getElementById(v))==null||D.addEventListener("focus",O=>{m=O.target})}),document.querySelectorAll("#ph-bulk-email-tokens .ph-bulk-token").forEach(v=>{v.addEventListener("click",()=>{const D=v.getAttribute("data-token");if(!D||!m)return;const O=m.selectionStart||0,ee=m.selectionEnd||0,oe=m.value;m.value=oe.substring(0,O)+D+oe.substring(ee),m.focus(),m.selectionStart=m.selectionEnd=O+D.length})});const g=document.getElementById("ph-bulk-tab-edit-btn"),l=document.getElementById("ph-bulk-tab-prev-btn"),y=document.getElementById("ph-bulk-pane-edit"),$=document.getElementById("ph-bulk-pane-prev"),E=()=>{var B,z,H,Q,Y;const v=((B=document.getElementById("ph-bulk-email-subject"))==null?void 0:B.value)||"",D=((z=document.getElementById("ph-bulk-email-message"))==null?void 0:z.value)||"",O=((H=document.getElementById("ph-bulk-email-notice"))==null?void 0:H.value.trim())||"",ee=(Q=n==null?void 0:n.expand)==null?void 0:Q.property_id,oe=(Y=ee==null?void 0:ee.expand)==null?void 0:Y.owner_id,W={"{propietario}":(oe==null?void 0:oe.name)||"Carlos Alberto Gómez","{unidad}":(ee==null?void 0:ee.name)||"Apto 302 - Torre A","{periodo}":window.fmtPeriod(o),"{numero_factura}":(n==null?void 0:n.number)||"CC-2026-0001","{total_mes}":window.fmt((n==null?void 0:n.total)||245e3),"{saldo_anterior}":"$ 0","{total_pagar}":window.fmt((n==null?void 0:n.total)||245e3),"{fecha_vencimiento}":n!=null&&n.due_date?window.fmtDate(n.due_date):"15/03/2026","{copropiedad}":s||"Copropiedad","{instrucciones_pago}":"Consignar a la Cuenta de Ahorros Bancolombia No. 123-456789-00 a nombre de la copropiedad.","{aviso_adicional}":O};let se=v,K=D;Object.keys(W).forEach(X=>{const te=new RegExp(X,"gi");se=se.replace(te,W[X]),K=K.replace(te,W[X])});const ie=document.getElementById("ph-prev-subject"),de=document.getElementById("ph-prev-body"),ce=document.getElementById("ph-prev-notice-box"),I=document.getElementById("ph-prev-notice-text");ie&&(ie.textContent=se),de&&(de.textContent=K),O&&!D.includes("{aviso_adicional}")?(ce&&ce.classList.remove("hidden"),I&&(I.textContent=O)):ce&&ce.classList.add("hidden")};g==null||g.addEventListener("click",()=>{g.className="pb-2 text-blue-600 border-b-2 border-blue-600 flex items-center gap-1 cursor-pointer",l.className="pb-2 text-gray-500 hover:text-gray-700 flex items-center gap-1 cursor-pointer",y==null||y.classList.remove("hidden"),$==null||$.classList.add("hidden")}),l==null||l.addEventListener("click",()=>{l.className="pb-2 text-blue-600 border-b-2 border-blue-600 flex items-center gap-1 cursor-pointer",g.className="pb-2 text-gray-500 hover:text-gray-700 flex items-center gap-1 cursor-pointer",$==null||$.classList.remove("hidden"),y==null||y.classList.add("hidden"),E()}),(R=document.getElementById("ph-bulk-email-confirm-btn"))==null||R.addEventListener("click",async()=>{var H,Q,Y,X;const v=document.getElementById("ph-bulk-email-period"),D=document.getElementById("ph-period-filter"),O=(v&&v.value?v.value.trim():"")||(D&&D.value?D.value.trim():"")||o||ye();if(!O){window.showToast("Por favor seleccione un período válido.","error");return}const ee="statement",oe=(H=document.getElementById("ph-bulk-email-subject"))==null?void 0:H.value.trim(),W=(Q=document.getElementById("ph-bulk-email-message"))==null?void 0:Q.value.trim(),se=(Y=document.getElementById("ph-bulk-email-notice"))==null?void 0:Y.value.trim(),K=((X=document.getElementById("ph-bulk-email-only-pending"))==null?void 0:X.checked)??!0,ie=document.getElementById("ph-bulk-email-confirm-btn"),de=document.getElementById("ph-bulk-email-cancel"),ce=document.getElementById("ph-bulk-email-progress-container"),I=document.getElementById("ph-bulk-email-progress-counts"),B=document.getElementById("ph-bulk-email-progress-bar"),z=document.getElementById("ph-bulk-email-log");ie.disabled=!0,de.disabled=!0,ce.classList.remove("hidden"),z.innerHTML=`<p class="text-blue-500 font-bold"><i class="fas fa-spinner fa-spin mr-1"></i> Consultando facturas del período ${O}...</p>`;try{const te=await window.API.getPhInvoices({filter:`period="${window.pb.escapeFilterValue(O)}" && status != 'voided'`,perPage:1e3,sort:"number"}),re=te&&te.items?te.items:[];if(!re.length){z.innerHTML=`<div class="p-3 bg-amber-50 border-l-4 border-amber-500 text-amber-900 rounded text-xs font-semibold">
            <i class="fas fa-exclamation-triangle text-amber-600 mr-1.5"></i> No se encontraron facturas activas para el período <strong>${O}</strong>.<br>
            <span class="text-gray-600 font-normal">Por favor verifique que la facturación de dicho mes ya haya sido emitida en el módulo.</span>
          </div>`,window.showToast(`No hay facturas activas para el período ${O}.`,"warning"),ie.disabled=!1,ie.innerHTML='<i class="fas fa-mail-bulk mr-1"></i> Iniciar Envío Masivo',de.disabled=!1;return}let ne=re;if(K&&(ne=re.filter(M=>!M.email_sent&&M.email_status!=="sent")),!ne.length){I.textContent=`${re.length} / ${re.length} Enviadas`,B.style.width="100%",z.innerHTML=`<div class="p-3 bg-green-50 border-l-4 border-green-500 text-green-900 rounded text-xs font-semibold">
            <i class="fas fa-check-circle text-green-600 mr-1.5"></i> Todas las facturas (${re.length}) de este período ya fueron enviadas exitosamente.<br>
            <span class="text-gray-600 font-normal">Si desea reenviarlas a todos los copropietarios, desmarque la casilla "Omitir facturas ya enviadas".</span>
          </div>`,window.showToast("Todas las facturas ya fueron enviadas previamente.","info"),ie.disabled=!1,ie.innerHTML='<i class="fas fa-check mr-1"></i> Completado',de.disabled=!1,de.textContent="Cerrar";return}const J=ne.length;I.textContent=`0 / ${J} Procesados`,B.style.width="0%",z.innerHTML=`<p class="text-blue-600 font-bold mb-1">Iniciando envío seguro por lotes (${J} facturas a procesar)...</p>`;const w=3,A=[];for(let M=0;M<ne.length;M+=w)A.push(ne.slice(M,M+w));let V=0,L=0,h=0,x=0,_=!1,P="";for(let M=0;M<A.length;M++){const q=A[M],ae=q.map(C=>C.id);try{const C=await window.API.sendPhBulkEmails(O,ee,oe,W,se,K,ae);V+=C.sent||0,L+=C.skipped||0,h+=C.failed||0,x+=q.length;const S=Math.min(100,Math.round(x/J*100));if(B.style.width=`${S}%`,I.textContent=`${x} / ${J} (${S}%)`,C.details&&C.details.length>0&&(C.details.forEach(F=>{const G=document.createElement("p");if(F.status==="sent"){const le=F.pdfAttached?' <span style="color:#10b981;font-weight:bold;">[+PDF]</span>':"";G.className="text-green-600",G.innerHTML=`[ENV] Unidad ${F.unit||""} — Enviado a ${F.email} ${le}`}else F.status==="skipped"?(G.className="text-orange-500",G.textContent=`[OMI] Factura ${F.number||""} ${F.unit?"Unidad "+F.unit:""} — ${F.reason||""}`):(G.className="text-red-500",G.textContent=`[ERR] Factura ${F.number||""} — Error: ${F.reason||""}`);z.appendChild(G)}),z.scrollTop=z.scrollHeight),C.circuitBreaker&&C.circuitBreaker.triggered){_=!0,P=C.circuitBreaker.reason||"Protección SMTP activada.";break}}catch(C){console.error("[GRAVY PH CHUNK ERROR]",C),h+=q.length,x+=q.length;const S=document.createElement("p");S.className="text-red-500 font-bold",S.textContent=`[ERR LOTE] Error en lote ${M+1}: ${C.message||C}`,z.appendChild(S),z.scrollTop=z.scrollHeight}}let T="";_?(T=`<div class="p-2.5 mt-2 bg-amber-50 border-l-4 border-amber-500 text-amber-900 rounded text-xs font-semibold">
            <i class="fas fa-shield-alt text-amber-600 mr-1.5"></i><strong>Envío en pausa preventiva (Circuit Breaker):</strong><br>
            <span>${P}</span><br>
            <span class="text-gray-600 font-normal">Los correos ya enviados están registrados. Cuando se renueve la cuota o configure Brevo, presione "Reintentar Pendientes".</span>
          </div>`,window.showToast(`Envío pausado por seguridad: ${P}`,"warning"),ie.disabled=!1,ie.innerHTML='<i class="fas fa-redo mr-1"></i> Reintentar Pendientes'):(T='<p class="text-green-600 font-bold mt-2">¡Proceso de envío finalizado!</p>',window.showToast(`Envío masivo completo. ${V} enviados con PDF, ${L} omitidos, ${h} fallidos.`,h>0?"warning":"success"),ie.disabled=!1,ie.innerHTML='<i class="fas fa-check mr-1"></i> Finalizado');const k=document.createElement("div");k.innerHTML=T+`<p class="text-xs font-semibold text-gray-700 mt-1 mb-2">Total procesado: ${V} enviados (+PDF), ${L} omitidos, ${h} fallidos.</p>`,z.appendChild(k),z.scrollTop=z.scrollHeight,de.disabled=!1,de.textContent="Cerrar"}catch(te){console.error("[GRAVY PH BULK EMAIL ERROR]",te),z.innerHTML+=`<p class="text-red-500 font-bold"><i class="fas fa-exclamation-circle mr-1"></i> Fallo general: ${te.message}</p>`,window.showToast(te.message||"Error en envío masivo","error"),ie.disabled=!1,ie.innerHTML='<i class="fas fa-mail-bulk mr-1"></i> Iniciar Envío Masivo',de.disabled=!1}})},40)}window.renderPhPresupuesto=ot;window.openPhBudgetModal=Tt;async function ta(a){if(!a)return showToast("Presupuesto no especificado.","warning");const o=typeof getPdfCtorOrWarn=="function"?getPdfCtorOrWarn():null;if(o)try{showToast("Generando PDF del presupuesto...","info");const[e,t,i]=await Promise.all([pb.get("ph_budgets",a),API.getPhBudgetLines(a),API.getAccounts().catch(()=>[])]),s=new Map((i||[]).map(m=>[m.id,m])),n=(t||[]).map(m=>{var E;const g=((E=m.expand)==null?void 0:E.account_id)||s.get(m.account_id)||{},l=String(g.code||"").trim(),y=String(g.name||"Cuenta").trim(),$=Number(m.annual_amount||0);return{code:l,name:y,nature:Pe(l),monthly:$/12,annual:$}}).sort((m,g)=>m.code.localeCompare(g.code)),r=typeof getPdfHeaderContext=="function"?await getPdfHeaderContext():{companyName:"GRAVY",companyNit:"N/A",companyAddress:"",softwareName:"GRAVY v2.0",userName:String(sessionStorage.getItem("user_name")||"Usuario").trim(),generatedAt:new Date().toLocaleString("es-CO")},d=window.translateStatus?window.translateStatus(e.status):e.status||"Borrador",f=new o({orientation:"portrait",unit:"pt",format:"letter"}),p=typeof drawPdfHeader=="function"?drawPdfHeader(f,r,{title:`Presupuesto Anual PH — ${e.year}`,subtitles:[`Presupuesto: ${e.name||"Sin nombre"}`,`Estado: ${d} · Total Presupuestado: ${fmt(e.total_amount||0)}`]}):{marginLeft:36,marginRight:f.internal.pageSize.getWidth()-36,startY:60},b=[],u=(m,g)=>{if(!g.length)return;b.push([{content:m,colSpan:4,styles:{fillColor:[241,245,249],fontStyle:"bold",textColor:[27,67,50]}}]);let l=0,y=0;for(const $ of g)l+=$.monthly,y+=$.annual,b.push([$.code||"—",$.name,typeof fmtPdfNum=="function"?fmtPdfNum($.monthly):fmt($.monthly),typeof fmtPdfNum=="function"?fmtPdfNum($.annual):fmt($.annual)]);b.push([{content:`Subtotal ${m}`,colSpan:2,styles:{fontStyle:"bold",fillColor:[249,250,251]}},{content:typeof fmtPdfNum=="function"?fmtPdfNum(l):fmt(l),styles:{fontStyle:"bold",halign:"right",fillColor:[249,250,251]}},{content:typeof fmtPdfNum=="function"?fmtPdfNum(y):fmt(y),styles:{fontStyle:"bold",halign:"right",fillColor:[249,250,251]}}])};u("Ingresos (Clase 4)",n.filter(m=>m.nature==="INCOME")),u("Gastos y Costos (Clases 5 y 6)",n.filter(m=>m.nature==="EXPENSE")),u("Otras Cuentas",n.filter(m=>m.nature==="OTHER")),b.length||b.push([{content:"Este presupuesto no tiene rubros/cuentas registradas.",colSpan:4,styles:{halign:"center"}}]),f.autoTable({startY:p.startY,margin:{left:p.marginLeft,right:f.internal.pageSize.getWidth()-p.marginRight},head:[["Código PUC","Cuenta / Rubro","Cuota Mensual","Presupuesto Anual"]],body:b,theme:"grid",styles:{fontSize:8,cellPadding:4},headStyles:{fillColor:[13,33,55],textColor:255,fontStyle:"bold"},columnStyles:{0:{cellWidth:75},2:{halign:"right",cellWidth:95},3:{halign:"right",cellWidth:105}},didDrawPage:m=>{typeof drawPdfFooter=="function"&&drawPdfFooter(f,m.pageNumber)}});const c=String(e.name||`Presupuesto_${e.year}`).replace(/[^\w\-]+/g,"_");f.save(`Presupuesto_PH_${e.year}_${c}.pdf`)}catch(e){showToast("Error al imprimir presupuesto: "+((e==null?void 0:e.message)||e),"error")}}window.printPhBudget=ta;window.renderPhPqrRows=Ge;window.openPhAddIndividualLinesModal=tt;window.PH_STATUS=Ie;window.renderPhReservas=we;window.PH_PQRS_TYPES=Me;window.markPhPaidConfirm=xt;window.openPhUnitModal=Le;window.fmtPeriod=xe;window.openPhInvoiceDetail=Be;window.renderPhInvRows=Fe;window.renderPhUnidades=De;window.PH_PQRS_PRIORITY=Ne;window.renderPhConceptRows=Pt;window.renderPhResRows=ze;window.currentPeriod=ye;window.unpostPhInvoiceConfirm=wt;window._renderPhPage=ut;window.togglePhUnit=Ue;window.printPhInvoice=Nt;window.openPhInvoiceEmailModal=Mt;window.openPhBulkEmailModal=Ft;window.openPhBulkPdfModal=Lt;window.openPhDownloadPdfModal=st;window.executePhInvoicePdfDownload=Dt;
