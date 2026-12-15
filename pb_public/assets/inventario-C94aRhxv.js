const at=()=>window.pb,pt=[{value:"ENTRADA",label:"Entrada",icon:"fa-arrow-down",color:"#059669"},{value:"SALIDA",label:"Salida",icon:"fa-arrow-up",color:"#DC2626"},{value:"TRASLADO",label:"Traslado",icon:"fa-right-left",color:"#7C3AED"},{value:"AJUSTE_POSITIVO",label:"Ajuste +",icon:"fa-plus-circle",color:"#059669"},{value:"AJUSTE_NEGATIVO",label:"Ajuste −",icon:"fa-minus-circle",color:"#C46516"}],xt={draft:{label:"Borrador",badge:"badge-gray"},applied:{label:"Aplicado",badge:"badge-green"},voided:{label:"Anulado",badge:"badge-orange"}},Vt={stock:{title:"Stock de Inventario",subtitle:"Existencias actuales por bodega, valorización estimada y filtros por producto.",icon:"fa-boxes-stacked"},lotes:{title:"Lotes y Vencimientos",subtitle:"Control de fechas de caducidad, trazabilidad de lotes y alertas de vencimiento temprano.",icon:"fa-barcode"},pallets:{title:"Embalaje",subtitle:"Control de almacenamiento por estibas, pallets, ubicaciones físicas y capacidad de carga.",icon:"fa-pallet"},movimientos:{title:"Movimientos de Inventario",subtitle:"Registro y trazabilidad de entradas, salidas, traslados y ajustes.",icon:"fa-arrows-rotate"},kardex:{title:"Kardex Valorizado",subtitle:"Seguimiento valorizado de movimientos por producto (PEPS / Promedio Ponderado).",icon:"fa-table-list"},bodegas:{title:"Gestión de Bodegas y Almacenes",subtitle:"Administración de almacenes, puntos de despacho y configuración de ubicaciones.",icon:"fa-warehouse"},consignaciones:{title:"Inventario en Consignación",subtitle:"Control de mercancía entregada en consignación a terceros o recibida de proveedores.",icon:"fa-handshake"},devoluciones:{title:"Devoluciones de Mercancías",subtitle:"Gestión centralizada de devoluciones de clientes (ventas) y a proveedores (compras), inspección de mercancías y cruces.",icon:"fa-arrow-right-arrow-left"}};async function wt(t,i="stock",f={}){if(t=(window.getPageContainer||(c=>c||document.getElementById("page-content")))(t,"inventario-"+(i||"stock")),!t)return;if(i==="devoluciones"&&typeof window.renderDevoluciones=="function")return window.renderDevoluciones(t);const y=Vt[i]||{title:"Gestión de Inventarios",subtitle:"Stock actual, lotes, movimientos y bodegas.",icon:"fa-warehouse"};t.innerHTML=`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5 w-full">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:#EDE9FE;color:#7C3AED">
          <i class="fas ${y.icon} text-lg"></i>
        </div>
        <div class="flex items-center gap-1.5">
          <h3 class="text-lg font-bold" style="color:#0D2137">${y.title}</h3>
          ${(window.gravyInfoTip||(()=>""))({title:y.title,whatIs:y.subtitle||"Control operativo y contable de existencias por bodega.",purpose:"Consultar saldos, trazabilidad de movimientos, Kardex valorizado y ajustes de inventario.",howItWorks:"Usa los filtros de bodega, producto o rango de fechas para inspeccionar o exportar."})}
        </div>
      </div>
    </div>
    <div id="inv-section-content"></div>`;const e=t.querySelector("#inv-section-content")||t;return i==="stock"?bt(e,f):i==="lotes"?vt(e,f):i==="pallets"?dt(e,f):i==="movimientos"?Tt(e,f):i==="kardex"?Mt(e,f):i==="bodegas"?mt(e,f):i==="consignaciones"?ut(e,f):bt(e,f)}async function nt(t,i="stock",f={}){return wt(t,i,f)}window.renderInventarioSection=wt;window.renderInventario=nt;async function bt(t,i={}){var f,o,y,e,c,a,n,s,l;t.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando stock...</div>';try{const m=todayStr(),p=i.asOfDate||m,[x,b,v]=await Promise.all([i.warehouses?Promise.resolve(i.warehouses):API.getWarehouses(!1),p===m?API.getInventoryStock():API.getInventoryStockAsOf({asOfDate:p}),at().listAll("import_lines",{filter:'import_id.status="transito" || import_id.status="nacionalizacion"',expand:"import_id,product_id"}).catch(()=>[])]);i.warehouses=x;const w=b||[];i.stock=w;const u={};let A=0;for(const k of v||[]){const B=k.product_id;if(!B)continue;const j=Number(k.qty||0);if(j<=0)continue;const S=(f=k.expand)==null?void 0:f.import_id,O=S!=null&&S.estimated_arrival?String(S.estimated_arrival).substring(0,10):"",D=(S==null?void 0:S.number)||"IMP",F=(S==null?void 0:S.status)==="nacionalizacion"?"Nacionalización":"En tránsito";u[B]||(u[B]={totalQty:0,shipments:[],product:(o=k.expand)==null?void 0:o.product_id}),u[B].totalQty+=j,u[B].shipments.push({number:D,qty:j,eta:O,status:F}),A+=j}const g=new Set(w.map(k=>k.product_id));for(const[k,B]of Object.entries(u))g.has(k)||w.push({id:`transit_${k}`,product_id:k,warehouse_id:"",qty_on_hand:0,avg_cost:Number(((y=B.product)==null?void 0:y.cost_price)||0),last_mov_date:"En tránsito",expand:{product_id:B.product||{name:"Producto en Tránsito",code:"S/C"},warehouse_id:{name:"En Tránsito (Importación)"}}});const I=new Set(w.map(k=>k.product_id)).size;let r=w.reduce((k,B)=>k+(Number(B.qty_on_hand)||0),0);Math.abs(r)<1e-4&&(r=0);const E=w.filter(k=>(Number(k.qty_on_hand)||0)<=0).length;let C=w.reduce((k,B)=>k+(Number(B.qty_on_hand)||0)*(Number(B.avg_cost)||0),0);Math.abs(C)<.01&&(C=0),t.innerHTML=`
      <div class="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
        ${ot("SKUs en inventario",I,"fas fa-box","#7C3AED","#EDE9FE")}
        ${ot("Físico en Bodegas",fmtN(r),"fas fa-cubes","#059669","#DCFCE7")}
        ${ot("En Tránsito (ETA)",fmtN(A),"fas fa-ship","#0284C7","#E0F2FE")}
        ${ot("Sin stock físico",E,"fas fa-triangle-exclamation","#D97706","#FEF3C7")}
        ${ot("Valor estimado",fmt(C),"fas fa-coins","#7C3AED","#EDE9FE")}
      </div>

      <!-- Filtros en una sola fila -->
      <div class="bg-white rounded-2xl border p-3 mb-4 flex items-center gap-2.5 flex-nowrap overflow-x-auto shadow-xs" style="border-color:#F0F0F0">
        <div class="relative flex-1 min-w-[180px] max-w-xs">
          <input id="st-q" class="form-input w-full text-xs py-2 pl-8" placeholder="Buscar producto...">
          <i class="fas fa-search absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none"></i>
        </div>
        <select id="st-wh" class="form-input text-xs py-2 w-auto shrink-0" style="min-width:160px; max-width:210px">
          <option value="">Todas las bodegas</option>
          ${x.map(k=>`<option value="${esc(k.id)}">${esc(k.name)}</option>`).join("")}
        </select>
        <select id="st-status" class="form-input text-xs py-2 w-auto shrink-0" style="min-width:170px; max-width:210px">
          <option value="">Todo el stock</option>
          <option value="ok">Con stock físico</option>
          <option value="transit">🚢 En tránsito (importación)</option>
          <option value="zero">Sin stock físico / Agotado</option>
        </select>
        <div class="flex items-center gap-1.5 bg-blue-50/70 p-1 rounded-xl border border-blue-200 shrink-0">
          <span class="text-xs font-bold text-blue-900 ml-1"><i class="fas fa-calendar-day mr-1"></i>Corte:</span>
          <input type="date" id="st-as-of-date" class="form-input text-xs py-1 px-2 border-blue-300 w-auto" value="${p}">
          <button id="btn-apply-as-of" class="btn btn-primary py-1 px-2.5 text-xs whitespace-nowrap" title="Consultar stock a la fecha de corte">
            <i class="fas fa-filter mr-1"></i>Filtrar
          </button>
        </div>
        ${["superadmin","admin"].includes((e=at().currentUser)==null?void 0:e.role)?`
          <button id="btn-recalc-stock" class="btn btn-orange-subtle flex items-center gap-1.5 font-bold shrink-0 ml-auto whitespace-nowrap" style="border-radius:12px; font-size:12px; padding:6px 12px">
            <i class="fas fa-arrows-rotate text-orange-600"></i> Recalcular Existencias
          </button>
        `:""}
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table" id="stock-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Código</th>
                <th>Bodega</th>
                <th class="text-right">Mínimo</th>
                <th class="text-right">Máximo</th>
                <th class="text-right">Stock Físico (${p===m?"Actual":"al "+p})</th>
                <th class="text-right">En Tránsito</th>
                <th class="text-right">Costo prom.</th>
                <th class="text-right">Valor total</th>
                <th>Estado Alerta</th>
                <th>Últ. movimiento</th>
              </tr>
            </thead>
            <tbody id="stock-tbody">
              ${w.length?Ct(w,u):'<tr><td colspan="11" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-boxes-stacked mr-2"></i>No hay stock registrado a la fecha seleccionada.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;const h=()=>At();(c=$("#st-q"))==null||c.addEventListener("input",debounce(h,150)),(a=$("#st-wh"))==null||a.addEventListener("change",h),(n=$("#st-status"))==null||n.addEventListener("change",h),(s=$("#btn-apply-as-of"))==null||s.addEventListener("click",()=>{var B;const k=(B=document.getElementById("st-as-of-date"))==null?void 0:B.value;i.asOfDate=k,bt(t,i)}),(l=$("#btn-recalc-stock"))==null||l.addEventListener("click",()=>{const k=window.confirmDialog,B=async()=>{const j=document.getElementById("btn-recalc-stock");if(!j)return;j.disabled=!0;const S=j.innerHTML;j.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Recalculando...';try{const O=await window.API.recalculateStock();O&&O.success?(showToast(O.message||"Existencias recalculadas exitosamente.","success"),await bt(t,i)):showToast((O==null?void 0:O.message)||"No se pudo completar la recalculación.","error")}catch(O){showToast(O.message||"Error al recalcular stock.","error")}finally{j.disabled=!1,j.innerHTML=S}};k?k("Recalcular Existencias","¿Deseas recalcular todas las existencias y costo promedio ponderado de los productos? Se procesará cronológicamente todo el historial de movimientos aplicados y puede demorar unos segundos.",B):window.confirm("¿Deseas recalcular todas las existencias y costos promedio de los productos?")&&B()});const N=$("#stock-table");N&&window.makeTableSortable(N)}catch(m){t.innerHTML=`<div class="p-6 text-center" style="color:#EF4444">${esc(m.message)}</div>`}}function Ct(t,i={}){return t.map(f=>{var u,A,g;const o=(u=f.expand)==null?void 0:u.product_id,y=(A=f.expand)==null?void 0:A.warehouse_id;let e=Number(f.qty_on_hand??0),c=Number(f.avg_cost??0);Math.abs(e)<1e-4&&(e=0),Math.abs(c)<1e-4&&(c=0);let a=e*c;Math.abs(a)<.01&&(a=0);const n=f.product_id?i[f.product_id]:null,s=(n==null?void 0:n.totalQty)||0,l=(o==null?void 0:o.stock_min)!==null&&(o==null?void 0:o.stock_min)!==void 0?Number(o.stock_min):null,m=(o==null?void 0:o.stock_max)!==null&&(o==null?void 0:o.stock_max)!==void 0?Number(o.stock_max):null,p=l!==null&&l>0?fmtN(l):"—",x=m!==null&&m>0?fmtN(m):"—";let b='<span class="badge badge-green">OK</span>',v="font-semibold text-green-700";e<=0?(b='<span class="badge badge-red">Agotado</span>',v="font-semibold text-red-500"):l!==null&&l>0&&e<l?(b='<span class="badge badge-orange">Bajo Mínimo</span>',v="font-semibold text-orange-600"):m!==null&&m>0&&e>m&&(b='<span class="badge badge-blue" style="background:#EFF6FF; color:#1E40AF; border-color:#DBEAFE">Sobre Máximo</span>',v="font-semibold text-blue-600");let w='<span style="color:#9CA3AF">—</span>';if(s>0){const I=((n==null?void 0:n.shipments)||[]).map(E=>`• ${E.number}: ${fmtN(E.qty)} unds ${E.eta?`(ETA: ${E.eta})`:""} [${E.status}]`).join(`
`),r=((g=((n==null?void 0:n.shipments)||[]).find(E=>E.eta))==null?void 0:g.eta)||"";w=`
        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-800 border border-sky-200 cursor-help" title="${esc(I)}">
          <i class="fas fa-ship text-sky-600 text-[11px]"></i>
          <span>${fmtN(s)}</span>
          ${r?`<span class="text-[10px] text-sky-600 font-normal">(${r})</span>`:""}
        </span>`}return`<tr data-whid="${esc(f.warehouse_id)}" data-qty="${e}" data-transit="${s}">
      <td class="font-medium">${o?esc(o.name):'<span style="color:#9CA3AF">—</span>'}</td>
      <td><span class="font-mono text-xs" style="color:#7C3AED">${o?esc(o.code):"—"}</span></td>
      <td>${y?esc(y.name):"—"}</td>
      <td class="text-right">${p}</td>
      <td class="text-right">${x}</td>
      <td class="text-right ${v}">${fmtN(e)}</td>
      <td class="text-right">${w}</td>
      <td class="text-right">${c?fmt(c):"—"}</td>
      <td class="text-right">${a?fmt(a):"—"}</td>
      <td>${b}</td>
      <td class="text-sm" style="color:#6B7280">${esc(f.last_mov_date||"—")}</td>
    </tr>`}).join("")}function At(){const t=(getInputVal("st-q")||"").toLowerCase(),i=getSelectVal("st-wh"),f=getSelectVal("st-status");$$("#stock-table tbody tr[data-qty]").forEach(o=>{const y=o.textContent.toLowerCase(),e=parseFloat(o.dataset.qty??"0"),c=parseFloat(o.dataset.transit??"0"),a=!t||y.includes(t),n=!i||o.dataset.whid===i;let s=!0;f==="ok"?s=e>0:f==="transit"?s=c>0:f==="zero"&&(s=e<=0),o.style.display=a&&n&&s?"":"none"})}const Rt=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];function kt(t){if(!t||!t.includes("-"))return t;const[i,f]=t.split("-"),o=parseInt(f,10)-1;return`${Rt[o]||f} ${i}`}async function jt(){const t=todayStr().slice(0,7),i=new Set;i.add(t);try{const e=await API.getSetting("periodos_cierre");if(e){const c=JSON.parse(e);Array.isArray(c)&&c.forEach(a=>{a&&a.key&&i.add(a.key)})}}catch{}const[f,o]=t.split("-").map(Number);for(let e=0;e<24;e++){const c=new Date(f,o-1-e,1),a=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}`;i.add(a)}return Array.from(i).sort().reverse().map(e=>({key:e,label:kt(e)+(e===t?" (Actual)":""),isCurrent:e===t}))}const Y={page:1,perPage:50,period:"",warehouseId:"",type:"",status:"",q:""};async function Tt(t,i={}){var o,y,e,c,a,n,s,l,m,p;const f=todayStr().slice(0,7);Y.period||(Y.period=f),t.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando movimientos...</div>';try{const[x,b,v]=await Promise.all([i.warehouses?Promise.resolve(i.warehouses):API.getWarehouses(!1),i.products?Promise.resolve(i.products):API.getProducts({activeOnly:!0}),jt()]);i.warehouses=x,i.products=b,t.innerHTML=`
      <!-- Tarjetas Resumen (KPIs UX/UI) -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4" id="mov-kpi-container">
        ${ot("Movimientos Registrados","...","fa-arrows-rotate","#7C3AED","#EDE9FE")}
        ${ot("Total Unidades Movidas","...","fa-cubes","#059669","#DCFCE7")}
        ${ot("Valor Total en Movs.","...","fa-coins","#7C3AED","#EDE9FE")}
      </div>

      <!-- Barra de Filtros Avanzada por Período y Estado -->
      <div class="bg-white rounded-2xl border p-3 mb-4 space-y-3" style="border-color:#F0F0F0">
        <div class="flex flex-wrap gap-2.5 items-center justify-between">
          <div class="flex flex-wrap gap-2.5 flex-1 items-center">
            
            <!-- Selector de Período Contable -->
            <div class="flex items-center gap-1.5 bg-blue-50/80 px-2.5 py-1 rounded-xl border border-blue-200">
              <i class="fas fa-calendar-days text-blue-700 text-xs"></i>
              <span class="text-xs font-bold text-blue-900">Período:</span>
              <select id="mov-period-f" class="form-input text-xs py-1 px-2 border-blue-300 font-semibold text-blue-900 bg-white" style="min-width:160px">
                ${v.map(u=>`<option value="${esc(u.key)}"${u.key===Y.period?" selected":""}>${esc(u.label)}</option>`).join("")}
                <option value="ALL"${Y.period==="ALL"?" selected":""}>🌐 Todos los períodos (Histórico)</option>
              </select>
            </div>

            <!-- Selector de Bodega -->
            <select id="mov-wh-f" class="form-input text-xs" style="max-width:180px">
              <option value="">Todas las bodegas</option>
              ${x.map(u=>`<option value="${esc(u.id)}"${u.id===Y.warehouseId?" selected":""}>${esc(u.name)}</option>`).join("")}
            </select>

            <!-- Selector de Tipo -->
            <select id="mov-type-f" class="form-input text-xs" style="max-width:160px">
              <option value="">Todos los tipos</option>
              ${pt.map(u=>`<option value="${u.value}"${u.value===Y.type?" selected":""}>${u.label}</option>`).join("")}
            </select>

            <!-- Selector de Estado -->
            <select id="mov-status-f" class="form-input text-xs" style="max-width:145px">
              <option value="">Todos los estados</option>
              <option value="draft"${Y.status==="draft"?" selected":""}>Borrador</option>
              <option value="applied"${Y.status==="applied"?" selected":""}>Aplicado</option>
              <option value="voided"${Y.status==="voided"?" selected":""}>Anulado</option>
            </select>

            <!-- Búsqueda rápida -->
            <div class="relative flex-1 min-w-[200px]">
              <input id="mov-q" class="form-input text-xs w-full pl-8" placeholder="Buscar número, nota, ref..." value="${esc(Y.q||"")}">
              <i class="fas fa-search absolute left-2.5 top-2.5 text-gray-400 text-xs"></i>
            </div>

            <!-- Botón Limpiar -->
            <button type="button" class="btn btn-outline text-xs py-1 px-2.5" id="mov-btn-clear" title="Restablecer filtros">
              <i class="fas fa-eraser mr-1"></i> Limpiar
            </button>
          </div>

          <div class="flex items-center gap-2 flex-wrap">
            ${((o=at().currentUser)==null?void 0:o.role)==="superadmin"?`
              <button type="button" class="btn btn-outline text-xs text-purple-700 border-purple-200 hover:bg-purple-50" title="Renumerar historial de movimientos al formato mensual" onclick="renumberInventoryMovements()">
                <i class="fas fa-wand-magic-sparkles mr-1"></i> Renumerar Historial
              </button>
            `:""}
            ${can("canWrite")?`
              <button type="button" class="btn btn-outline text-xs text-indigo-700 border-indigo-200 hover:bg-indigo-50" id="btn-manage-concepts" title="Configurar conceptos contables de inventario">
                <i class="fas fa-tags mr-1"></i> Conceptos
              </button>
              <button type="button" class="btn btn-primary text-xs" id="btn-new-mov"><i class="fas fa-plus mr-1"></i> Nuevo Movimiento</button>
            `:""}
          </div>
        </div>
      </div>

      <!-- Tabla de Movimientos -->
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table" id="mov-table">
            <thead>
              <tr>
                <th>Número</th>
                <th>Tipo</th>
                <th>Concepto</th>
                <th>Fecha</th>
                <th>Doc. Asociado</th>
                <th>Bodega Origen</th>
                <th>Bodega Destino</th>
                <th>Comentario / Observación</th>
                <th class="text-right">Cant. Total</th>
                <th class="text-right">Costo Total</th>
                <th>Estado</th>
                <th class="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody id="mov-tbody">
              <tr><td colspan="12" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando movimientos...</td></tr>
            </tbody>
          </table>
        </div>
        
        <!-- Paginación y Estado Server-Side -->
        <div id="mov-pagination-bar" class="flex flex-wrap items-center justify-between px-4 py-3 border-t bg-gray-50/60 gap-3" style="border-color:#F0F0F0">
          <div class="text-xs text-gray-500 font-medium" id="mov-page-info">
            Cargando registros...
          </div>
          <div class="flex items-center gap-3">
            <div class="flex items-center gap-1.5 text-xs text-gray-500">
              <span>Por página:</span>
              <select id="mov-per-page-select" class="form-input text-xs py-0.5 px-2">
                <option value="25"${Y.perPage===25?" selected":""}>25</option>
                <option value="50"${Y.perPage===50?" selected":""}>50</option>
                <option value="100"${Y.perPage===100?" selected":""}>100</option>
              </select>
            </div>
            <div id="mov-pagination-nav" class="flex items-center gap-1"></div>
          </div>
        </div>
      </div>`;const w=async(u=1)=>{Y.page=Math.max(1,u);const A=document.getElementById("mov-tbody"),g=document.getElementById("mov-page-info"),I=document.getElementById("mov-pagination-nav");A&&(A.innerHTML=`<tr><td colspan="12" class="text-center py-8" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando página ${Y.page}...</td></tr>`);try{const r=[];if(Y.period&&Y.period!=="ALL"){const[M,T]=Y.period.split("-"),R=parseInt(M,10),U=parseInt(T,10),H=new Date(R,U,0).getDate(),J=`${Y.period}-01`,W=`${Y.period}-${String(H).padStart(2,"0")}`;r.push(`date >= "${J}" && date <= "${W}"`)}if(Y.type&&r.push(`mov_type = "${pb.escapeFilterValue(Y.type)}"`),Y.status&&r.push(`status = "${pb.escapeFilterValue(Y.status)}"`),Y.warehouseId){const M=pb.escapeFilterValue(Y.warehouseId);r.push(`(warehouse_id = "${M}" || dest_warehouse_id = "${M}")`)}if(Y.q&&Y.q.trim()){const M=pb.escapeFilterValue(Y.q.trim());r.push(`(number ~ "${M}" || notes ~ "${M}")`)}const E=r.join(" && "),C=await API.getInventoryMovements({page:Y.page,perPage:Y.perPage,filter:E,sort:"-date,-number"}),h=C.items||[],N=C.totalItems||0,k=Math.max(1,C.totalPages||1),B=C.page||1,j=h.map(M=>M.id),S=new Map,O=new Map;if(j.length>0)try{const M=j.map(U=>`inv_movement_id="${pb.escapeFilterValue(U)}"`).join("||"),[T,R]=await Promise.all([pb.listAll("invoices",{filter:M,fields:"id,number,inv_movement_id,status,tx_number,cost_corrected,cost_corrected_at"}).catch(()=>[]),pb.listAll("purchase_invoices",{filter:M,fields:"id,number,inv_movement_id,status,tx_number"}).catch(()=>[])]);(T||[]).forEach(U=>S.set(U.inv_movement_id,U)),(R||[]).forEach(U=>O.set(U.inv_movement_id,U))}catch{}const D=h.reduce((M,T)=>M+(Number(T.total_qty)||0),0),F=h.reduce((M,T)=>M+(Number(T.total_cost)||0),0),L=document.getElementById("mov-kpi-container");if(L){const M=Y.period==="ALL"?"Histórico Completo":kt(Y.period);L.innerHTML=`
            ${ot("Movimientos del Período",fmtN(N),"fa-arrows-rotate","#7C3AED","#EDE9FE")}
            ${ot("Unidades (Pág. "+B+")",fmtN(D),"fa-cubes","#059669","#DCFCE7")}
            ${ot("Valor Total (Pág. "+B+")",fmt(F),"fa-coins","#7C3AED","#EDE9FE")}
          `}A&&(A.innerHTML=h.length?St(h,S,O):'<tr><td colspan="12" class="text-center py-10" style="color:#9CA3AF"><i class="fas fa-arrows-rotate mr-2"></i>No se encontraron movimientos registrados para este período o filtro.</td></tr>');const d=N===0?0:(B-1)*Y.perPage+1,_=Math.min(B*Y.perPage,N);if(g&&(g.innerHTML=`Mostrando <strong class="text-gray-700">${fmtN(d)} - ${fmtN(_)}</strong> de <strong class="text-gray-700">${fmtN(N)}</strong> movimientos`),I){let M="";M+=`<button class="btn btn-outline btn-sm py-1 px-2 text-xs" ${B<=1?"disabled":""} onclick="window._invMovGoToPage(1)" title="Primera página"><i class="fas fa-angles-left"></i></button>`,M+=`<button class="btn btn-outline btn-sm py-1 px-2.5 text-xs" ${B<=1?"disabled":""} onclick="window._invMovGoToPage(${B-1})" title="Página anterior"><i class="fas fa-chevron-left mr-1"></i>Anterior</button>`;const T=[];for(let R=1;R<=k;R++)R===1||R===k||Math.abs(R-B)<=2?T.push(R):T[T.length-1]!=="…"&&T.push("…");T.forEach(R=>{R==="…"?M+='<span class="px-2 text-xs text-gray-400">…</span>':M+=`<button class="btn btn-sm py-1 px-2.5 text-xs ${R===B?"btn-primary font-bold":"btn-outline"}" onclick="window._invMovGoToPage(${R})">${R}</button>`}),M+=`<button class="btn btn-outline btn-sm py-1 px-2.5 text-xs" ${B>=k?"disabled":""} onclick="window._invMovGoToPage(${B+1})" title="Página siguiente">Siguiente<i class="fas fa-chevron-right ml-1"></i></button>`,M+=`<button class="btn btn-outline btn-sm py-1 px-2 text-xs" ${B>=k?"disabled":""} onclick="window._invMovGoToPage(${k})" title="Última página"><i class="fas fa-angles-right"></i></button>`,I.innerHTML=M}const P=document.getElementById("mov-table");P&&window.makeTableSortable(P)}catch(r){A&&(A.innerHTML=`<tr><td colspan="12" class="text-center py-8 text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(r.message)}</td></tr>`)}};window._invMovGoToPage=u=>{w(u)},(y=$("#mov-period-f"))==null||y.addEventListener("change",u=>{Y.period=u.target.value,w(1)}),(e=$("#mov-wh-f"))==null||e.addEventListener("change",u=>{Y.warehouseId=u.target.value,w(1)}),(c=$("#mov-type-f"))==null||c.addEventListener("change",u=>{Y.type=u.target.value,w(1)}),(a=$("#mov-status-f"))==null||a.addEventListener("change",u=>{Y.status=u.target.value,w(1)}),(n=$("#mov-per-page-select"))==null||n.addEventListener("change",u=>{Y.perPage=parseInt(u.target.value,10)||50,w(1)}),(s=$("#mov-q"))==null||s.addEventListener("input",debounce(u=>{Y.q=u.target.value,w(1)},250)),(l=$("#mov-btn-clear"))==null||l.addEventListener("click",()=>{Y.period=todayStr().slice(0,7),Y.warehouseId="",Y.type="",Y.status="",Y.q="",Y.page=1;const u=document.getElementById("mov-period-f");u&&(u.value=Y.period);const A=document.getElementById("mov-wh-f");A&&(A.value="");const g=document.getElementById("mov-type-f");g&&(g.value="");const I=document.getElementById("mov-status-f");I&&(I.value="");const r=document.getElementById("mov-q");r&&(r.value=""),w(1)}),(m=$("#btn-manage-concepts"))==null||m.addEventListener("click",()=>{gt(()=>w(Y.page))}),(p=$("#btn-new-mov"))==null||p.addEventListener("click",()=>{ft(null,i,()=>w(Y.page))}),w(Y.page)}catch(x){t.innerHTML=`<div class="p-6 text-center" style="color:#EF4444">${esc(x.message)}</div>`}}function Ut(t,i,f){var c,a,n,s,l;const o=i.get(t.id);if(o){const m=t.tx_id||((a=(c=t.expand)==null?void 0:c.tx_id)==null?void 0:a.id)||"",p=m?`onclick="window.seeTxDetail('${esc(m)}')" style="cursor:pointer;" title="Factura de Venta ${esc(o.number)} (Ver asiento contable)"`:`title="Factura de Venta ${esc(o.number)}"`,x=o.cost_corrected?`<i class="fas fa-rotate text-blue-400 ml-1" title="Costo corregido el ${esc(o.cost_corrected_at||"")}"></i>`:"";return`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200" ${p}>
      <i class="fas fa-file-invoice-dollar text-blue-500"></i> ${esc(o.number)}${x}
    </span>`}const y=f.get(t.id);if(y){const m=t.tx_id||((s=(n=t.expand)==null?void 0:n.tx_id)==null?void 0:s.id)||"";return`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200" ${m?`onclick="window.seeTxDetail('${esc(m)}')" style="cursor:pointer;" title="Factura de Compra ${esc(y.number)} (Ver asiento contable)"`:`title="Factura de Compra ${esc(y.number)}"`}>
      <i class="fas fa-file-import text-emerald-500"></i> ${esc(y.number)}
    </span>`}const e=(l=t.expand)==null?void 0:l.tx_id;if(e){const m=t.notes&&(t.notes.includes("CDE")||t.notes.includes("Electrónico")),p=t.notes&&(t.notes.includes("toma física")||t.notes.includes("Toma física"));let x="fa-file-invoice",b="bg-purple-50 text-purple-700 border-purple-200",v="text-purple-500";return m?(x="fa-receipt",b="bg-indigo-50 text-indigo-700 border-indigo-200",v="text-indigo-500"):p&&(x="fa-clipboard-check",b="bg-amber-50 text-amber-700 border-amber-200",v="text-amber-500"),`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold ${b} cursor-pointer" onclick="window.seeTxDetail('${esc(e.id)}')" title="Asiento Contable ${esc(e.number)} (Click para ver detalle)">
      <i class="fas ${x} ${v}"></i> ${esc(e.number)}
    </span>`}if(t.notes){const m=t.notes.match(/(?:Factura|Doc|Documento|Ref|POS|CDE)[\s:#-]*([A-Z0-9-]+)/i);if(m&&m[0])return`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200" title="${esc(t.notes)}">
        <i class="fas fa-file-alt text-gray-400"></i> ${esc(m[0])}
      </span>`}return'<span class="text-xs text-gray-400">—</span>'}function St(t,i=new Map,f=new Map){return t.map(o=>{var x,b,v,w;const y=pt.find(u=>u.value===o.mov_type),e=xt[o.status]||{label:o.status,badge:"badge-gray"},c=(x=o.expand)==null?void 0:x.warehouse_id,a=(b=o.expand)==null?void 0:b.dest_warehouse_id,n=(v=o.expand)==null?void 0:v.concept_id,s=Number(o.total_qty||0),l=Number(o.total_cost||0),m=Ut(o,i,f),p=n?`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200" title="${esc(n.name)}">
          <i class="fas fa-tag text-indigo-500"></i> ${esc(n.name)}
        </span>`:'<span class="text-gray-300">—</span>';return`<tr data-movid="${esc(o.id)}" data-movtype="${esc(o.mov_type)}" data-movstatus="${esc(o.status)}" data-totalqty="${s}" data-totalcost="${l}">
      <td><span class="font-mono font-semibold text-sm" style="color:#7C3AED">${esc(o.number)}</span></td>
      <td><span style="color:${(y==null?void 0:y.color)||"#6B7280"}"><i class="fas ${(y==null?void 0:y.icon)||"fa-box"} mr-1"></i>${esc((y==null?void 0:y.label)||o.mov_type)}</span></td>
      <td>${p}</td>
      <td class="whitespace-nowrap text-xs text-gray-600">${esc(o.date)}</td>
      <td>${m}</td>
      <td>${c?esc(c.name):"—"}</td>
      <td>${a?esc(a.name):"—"}</td>
      <td class="max-w-xs text-xs font-normal truncate" title="${o.notes?esc(o.notes):""}">
        ${o.notes?`<span class="italic" style="color:#374151">${esc(o.notes)}</span>`:'<span class="text-gray-300">—</span>'}
      </td>
      <td class="text-right font-semibold text-gray-800">${fmtN(s)}</td>
      <td class="text-right font-semibold" style="color:#059669">${fmt(l)}</td>
      <td><span class="badge ${e.badge}">${e.label}</span></td>
      <td class="text-center">
        <div class="flex justify-center gap-1">
          <button class="btn btn-outline btn-sm" title="Ver detalle" onclick="viewMovDetail('${esc(o.id)}')"><i class="fas fa-eye"></i></button>
          <button class="btn btn-outline btn-sm" title="Imprimir comprobante PDF" style="border-color:#334155;color:#334155" onclick="printInventoryMovement('${esc(o.id)}')"><i class="fas fa-print"></i></button>
          ${(o.status==="draft"||o.status==="applied")&&can("canWrite")?`
            <button class="btn btn-outline btn-sm text-blue-600 border-blue-200 hover:bg-blue-50" title="Editar movimiento" onclick="editMovement('${esc(o.id)}')"><i class="fas fa-pen-to-square"></i></button>
          `:""}
          ${o.status==="draft"&&can("canWrite")?`<button class="btn btn-primary btn-sm" title="Aplicar movimiento" onclick="applyMovement('${esc(o.id)}')"><i class="fas fa-check"></i></button>`:""}
          ${o.status==="applied"&&can("canDelete")?`<button class="btn btn-outline btn-sm" title="Anular" onclick="voidMovement('${esc(o.id)}', '${esc(o.number)}')"><i class="fas fa-ban"></i></button>`:""}
          ${(o.status==="draft"||o.status==="voided")&&["superadmin","admin"].includes((w=at().currentUser)==null?void 0:w.role)?`
            <button class="btn btn-outline btn-sm text-red-600 border-red-200 hover:bg-red-50" title="Eliminar permanentemente" onclick="window._deleteInventoryMovement('${esc(o.id)}', '${esc(o.number)}')"><i class="fas fa-trash-can"></i></button>
          `:""}
        </div>
      </td>
    </tr>`}).join("")}async function zt(){var t;if(((t=at().currentUser)==null?void 0:t.role)!=="superadmin")return showToast("Esta acción está reservada únicamente para el Superadministrador.","error");confirmDialog("Homogeneizar Numeración Histórica","¿Deseas renumerar todos los movimientos de inventario existentes al nuevo formato mensual <strong>INV-YYYYMM-0001</strong>?<br><br>Esta acción actualizará la base de datos central de la empresa y todos los equipos verán los cambios inmediatamente.",async()=>{try{showToast("Procesando renumeración en la base de datos...","info");const i=await API.renumberLegacyInventoryMovements();showToast(`Proceso completado. ${i.updated} documentos renumerados de ${i.total} totales.`,"success"),window.reloadTab?window.reloadTab("inventario-movimientos"):nt(void 0,"movimientos")}catch(i){showToast(i.message||"Error al renumerar documentos","error")}})}async function _t(){let t={auto_code:!1,prefix:"PROD-",consecutive:1,digits:4};try{const c=await API.getSetting("product_config_v1");c&&(t={...t,...JSON.parse(c)})}catch{}let i={allow_negative_stock:!1,default_iva_rate:19,costing_scope:"GLOBAL"};try{const c=await API.getSetting("inventory_settings_v1");c&&(i={...i,...JSON.parse(c)})}catch{}const f=Number(i.default_iva_rate??19),o=i.costing_scope||"GLOBAL",y=`
    <div class="space-y-4 text-left" style="font-family:'Segoe UI',sans-serif">
      <!-- Sección 1: Codificación Automática de Productos (SKU) -->
      <div class="p-4 rounded-xl border border-gray-200 bg-gray-50/70">
        <h4 class="font-bold text-gray-800 text-sm mb-3 flex items-center gap-2 border-b pb-2">
          <i class="fas fa-barcode text-blue-600"></i> Codificación Automática de Productos (SKU)
          ${(window.gravyInfoTip||(()=>""))({title:"Codificación Automática SKU",whatIs:"Generación automática de códigos consecutivos para nuevos productos y servicios.",howItWorks:"Define el prefijo, el siguiente número y los dígitos de relleno (ej. PROD-0001)."})}
        </h4>
        
        <div class="form-group flex items-center gap-3 mb-3">
          <input type="checkbox" id="cfg-cod-auto" class="rounded text-blue-600 w-4 h-4 cursor-pointer" ${t.auto_code?"checked":""} onchange="window._toggleCodificacionFields(this.checked)">
          <label for="cfg-cod-auto" class="text-xs font-bold text-gray-700 cursor-pointer select-none">Habilitar Codificación Automática de SKU</label>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3" id="cfg-cod-fields" style="${t.auto_code?"":"display:none"}">
          <div class="form-group">
            <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Prefijo</label>
            <input id="cfg-cod-prefix" type="text" class="form-input text-xs w-full font-mono uppercase" value="${esc(t.prefix||"")}" placeholder="Ej: PROD-">
          </div>
          <div class="form-group">
            <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Siguiente Consecutivo <span class="text-red-500">*</span></label>
            <input id="cfg-cod-consecutive" type="number" min="1" step="1" class="form-input text-xs w-full font-mono" value="${t.consecutive||1}">
          </div>
          <div class="form-group">
            <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Dígitos de Relleno <span class="text-red-500">*</span></label>
            <input id="cfg-cod-digits" type="number" min="1" max="10" step="1" class="form-input text-xs w-full font-mono" value="${t.digits||4}" placeholder="Ej: 4">
          </div>
        </div>
      </div>

      <!-- Sección 2: Operaciones de Inventario & Stock Negativo -->
      <div class="p-4 rounded-xl border border-gray-200 bg-gray-50/70">
        <h4 class="font-bold text-gray-800 text-sm mb-2 flex items-center gap-2 border-b pb-2">
          <i class="fas fa-boxes-stacked text-emerald-600"></i> Operaciones de Inventario y Stock Negativo
        </h4>
        <label class="flex items-start gap-3 cursor-pointer">
          <input id="inv-cfg-allow-negative" type="checkbox" class="form-checkbox h-5 w-5 text-emerald-600 rounded mt-0.5" ${i.allow_negative_stock?"checked":""}>
          <div>
            <span class="font-bold text-gray-800 block text-xs">Permitir salidas de inventario con stock en rojo / negativo</span>
            <span class="text-[11px] text-gray-500 block mt-0.5">Si se activa, el sistema autorizará el registro y aplicación de salidas, traslados y ajustes negativos aun cuando la bodega de origen no cuente con existencias suficientes.</span>
          </div>
        </label>
      </div>

      <!-- Sección 3: Tarifa de IVA Predeterminada para Nuevos Productos -->
      <div class="p-4 rounded-xl border border-gray-200 bg-gray-50/70">
        <h4 class="font-bold text-gray-800 text-sm mb-3 flex items-center gap-2 border-b pb-2">
          <i class="fas fa-percent text-amber-600"></i> Tarifa de IVA Predeterminada
          ${(window.gravyInfoTip||(()=>""))({title:"Tarifa IVA Predeterminada",normative:"Art. 468 ET · Colombia",whatIs:"Tarifa de IVA asignada automáticamente al crear nuevos productos en cualquier módulo.",purpose:"Agilizar la creación de ítems en inventarios, compras y facturación."})}
        </h4>
        <div class="max-w-xs">
          <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Tarifa IVA por Defecto <span class="text-red-500">*</span></label>
          <select id="inv-cfg-default-iva" class="form-input text-xs w-full font-bold">
            <option value="19" ${f===19?"selected":""}>19 % — Tarifa General</option>
            <option value="5" ${f===5?"selected":""}>5 % — Tarifa Reducida</option>
            <option value="0" ${f===0?"selected":""}>0 % — Exento / Excluido</option>
          </select>
        </div>
      </div>

      <!-- Sección 4: Enfoque de Costeo de Inventario -->
      <div class="p-4 rounded-xl border border-gray-200 bg-gray-50/70">
        <h4 class="font-bold text-gray-800 text-sm mb-2 flex items-center gap-2 border-b pb-2">
          <i class="fas fa-layer-group text-purple-600"></i> Enfoque de Costeo de Inventario
        </h4>
        <p class="text-xs text-gray-500 mb-3">Define si el costo promedio ponderado de los productos se calcula de forma corporativa (global para toda la empresa) o de manera independiente por cada bodega física.</p>
        <div class="space-y-2">
          <label class="flex items-start gap-3 p-2.5 rounded-lg border cursor-pointer hover:bg-white transition-colors ${o==="GLOBAL"?"border-purple-300 bg-purple-50/50":"border-gray-200"}">
            <input type="radio" name="inv-costing-scope" value="GLOBAL" class="form-radio text-purple-600 mt-1" ${o==="GLOBAL"?"checked":""}>
            <div>
              <span class="font-bold text-gray-800 text-xs block">Global / Corporativo (Recomendado)</span>
              <span class="text-[11px] text-gray-500 block">Un producto maneja un único costo promedio ponderado en toda la empresa. Los traslados entre bodegas no alteran el costo ni generan discrepancias de valorización entre sucursales.</span>
            </div>
          </label>
          <label class="flex items-start gap-3 p-2.5 rounded-lg border cursor-pointer hover:bg-white transition-colors ${o==="POR_BODEGA"?"border-purple-300 bg-purple-50/50":"border-gray-200"}">
            <input type="radio" name="inv-costing-scope" value="POR_BODEGA" class="form-radio text-purple-600 mt-1" ${o==="POR_BODEGA"?"checked":""}>
            <div>
              <span class="font-bold text-gray-800 text-xs block">Individual por Bodega</span>
              <span class="text-[11px] text-gray-500 block">Cada bodega mantiene un costo promedio independiente según sus compras directas y el costo al que recibió sus traslados de mercancía.</span>
            </div>
          </label>
        </div>
      </div>
    </div>
  `;openModal("Configuración de Productos e Inventarios",y,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-unified-cfg" onclick="window._saveUnifiedInventoryConfig()">
      <i class="fas fa-floppy-disk mr-1.5"></i>Guardar Configuración
    </button>
  `,!0)}async function Ht(t){try{const i=await pb.get("inventory_movements",t);if(i.status==="voided")return showToast("Los movimientos anulados no se pueden modificar.","warning");if(i.status==="applied"){confirmDialog("Modificar movimiento aplicado",`El movimiento <strong>${esc(i.number)}</strong> ya se encuentra aplicado al inventario.<br><br>Para modificarlo, el sistema validará existencias y <strong>revertirá temporalmente su stock a estado borrador</strong>.<br><br>¿Deseas continuar?`,async()=>{try{showToast("Validando existencias y desaplicando movimiento...","info"),await API.unapplyMovementForEdit(t),showToast("Movimiento desaplicado. Puedes realizar los cambios y volver a aplicarlo.","success");const o=await pb.get("inventory_movements",t),y=await API.getInventoryMovementLines(t);ft({mov:o,lines:y},{},()=>{window.reloadTab?window.reloadTab("inventario-movimientos"):nt(void 0,"movimientos")})}catch(o){showToast(o.message||"Error al desaplicar el movimiento","error")}});return}const f=await API.getInventoryMovementLines(t);ft({mov:i,lines:f},{},()=>{window.reloadTab?window.reloadTab("inventario-movimientos"):nt(void 0,"movimientos")})}catch(i){showToast(i.message||"Error al abrir el movimiento para edición","error")}}async function Nt(t){var i,f,o,y,e,c;try{const[a,n]=await Promise.all([pb.get("inventory_movements",t,{expand:"warehouse_id,dest_warehouse_id,third_party_id,tx_id,concept_id,concept_id.account_id"}),API.getInventoryMovementLines(t)]),s=pt.find(u=>u.value===a.mov_type),l=xt[a.status]||{label:a.status,badge:"badge-gray"},m=(i=a.expand)==null?void 0:i.warehouse_id,p=(f=a.expand)==null?void 0:f.dest_warehouse_id,x=(o=a.expand)==null?void 0:o.third_party_id,b=(y=a.expand)==null?void 0:y.concept_id,v=n.reduce((u,A)=>u+(Number(A.qty)||0),0),w=n.reduce((u,A)=>u+(Number(A.qty)||0)*(Number(A.unit_cost)||0),0);openModal(`Movimiento — ${esc(a.number)}`,`<div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-4 bg-gray-50 p-3.5 rounded-xl border border-gray-100">
        <div><span class="form-label text-xs">Número</span><p class="font-mono font-semibold" style="color:#7C3AED">${esc(a.number)}</p></div>
        <div><span class="form-label text-xs">Tipo</span><p class="font-medium" style="color:${s==null?void 0:s.color}">${esc((s==null?void 0:s.label)||a.mov_type)}</p></div>
        <div><span class="form-label text-xs">Fecha</span><p class="font-medium">${esc(a.date)}</p></div>
        <div><span class="form-label text-xs">Estado</span><p><span class="badge ${l.badge}">${l.label}</span></p></div>
        <div><span class="form-label text-xs">Bodega Origen</span><p class="font-medium">${m?esc(m.name):"—"}</p></div>
        <div><span class="form-label text-xs">Bodega Destino</span><p class="font-medium">${p?esc(p.name):"—"}</p></div>
        <div><span class="form-label text-xs">Total Cantidades</span><p class="font-bold text-gray-800 text-base">${fmtN(v)}</p></div>
        <div><span class="form-label text-xs">Costo Total Doc.</span><p class="font-bold text-emerald-600 text-base">${fmt(w)}</p></div>
        ${b?`<div class="md:col-span-2"><span class="form-label text-xs">Concepto de Inventario</span><p class="font-semibold text-indigo-700 text-xs"><i class="fas fa-tag mr-1 text-xs"></i>${esc(b.name)} ${(e=b.expand)!=null&&e.account_id?`(${esc(b.expand.account_id.code)} - ${esc(b.expand.account_id.name)})`:""}</p></div>`:""}
        ${(c=a.expand)!=null&&c.tx_id?`<div class="md:col-span-2"><span class="form-label text-xs">Asiento Contable</span><p class="font-mono font-semibold"><a href="#" onclick="closeModal(); (window as any).seeTxDetail('${esc(a.tx_id.id||a.tx_id)}'); return false;" class="text-blue-600 hover:underline"><i class="fas fa-file-invoice mr-1 text-xs"></i>${esc(a.expand.tx_id.number)}</a></p></div>`:""}
        ${x?`<div class="md:col-span-2"><span class="form-label text-xs">Tercero</span><p class="font-medium">${esc(x.name)}</p></div>`:""}
        ${a.notes?`<div class="md:col-span-4"><span class="form-label text-xs">Notas</span><p class="text-gray-600 italic">${esc(a.notes)}</p></div>`:""}
      </div>
      <div class="border rounded-xl overflow-hidden" style="border-color:#F0F0F0">
        <table class="data-table">
          <thead>
            <tr class="bg-gray-100 text-gray-700">
              <th>Producto</th>
              <th>Código</th>
              <th class="text-center">Unidad (UM)</th>
              <th class="text-right">Cantidad</th>
              <th class="text-right">Costo Unit.</th>
              <th class="text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${n.map(u=>{var r;const A=(r=u.expand)==null?void 0:r.product_id,g=(A==null?void 0:A.unit)||(A==null?void 0:A.unit_measure)||"UND",I=(Number(u.qty)||0)*(Number(u.unit_cost)||0);return`<tr>
                <td class="font-medium">${A?esc(A.name):"—"}</td>
                <td class="font-mono text-xs text-gray-500">${A?esc(A.code):"—"}</td>
                <td class="text-center"><span class="px-2 py-0.5 rounded text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-200">${esc(g)}</span></td>
                <td class="text-right font-semibold">${fmtN(u.qty)}</td>
                <td class="text-right text-gray-600">${u.unit_cost?fmt(u.unit_cost):"—"}</td>
                <td class="text-right font-semibold text-gray-800">${fmt(I)}</td>
              </tr>`}).join("")}
          </tbody>
          <tfoot>
            <tr class="bg-gray-50 font-bold border-t border-gray-200 text-sm">
              <td colspan="3" class="text-right py-2.5 px-4 text-gray-700">TOTALES DEL DOCUMENTO:</td>
              <td class="text-right py-2.5 px-4 text-blue-900">${fmtN(v)}</td>
              <td></td>
              <td class="text-right py-2.5 px-4 text-emerald-700">${fmt(w)}</td>
            </tr>
          </tfoot>
        </table>
      </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
       <button class="btn btn-primary" onclick="printInventoryMovement('${esc(a.id)}')"><i class="fas fa-print mr-1.5"></i> Imprimir / PDF</button>`,!0)}catch(a){showToast(a.message,"error")}}async function Lt(t){var i,f,o,y,e,c,a,n,s;try{const[l,m,p,x,b,v,w,u,A,g]=await Promise.all([pb.get("inventory_movements",t,{expand:"warehouse_id,dest_warehouse_id,third_party_id,tx_id,concept_id,concept_id.account_id,user_id"}),API.getInventoryMovementLines(t),pb.listAll("invoices",{filter:`inv_movement_id="${pb.escapeFilterValue(t)}"`}).catch(()=>[]),pb.listAll("purchase_invoices",{filter:`inv_movement_id="${pb.escapeFilterValue(t)}"`}).catch(()=>[]),API.getSetting("company_name").catch(()=>""),API.getSetting("company_nit").catch(()=>""),API.getSetting("company_address").catch(()=>""),API.getSetting("company_phone").catch(()=>""),API.getSetting("company_email").catch(()=>""),API.getSetting("company_city").catch(()=>"")]),I=pt.find(J=>J.value===l.mov_type),r=xt[l.status]||{label:l.status,badge:"badge-gray"},E=(i=l.expand)==null?void 0:i.warehouse_id,C=(f=l.expand)==null?void 0:f.dest_warehouse_id,h=(o=l.expand)==null?void 0:o.third_party_id,N=(y=l.expand)==null?void 0:y.concept_id,k=(e=l.expand)==null?void 0:e.tx_id,B=((a=(c=l.expand)==null?void 0:c.user_id)==null?void 0:a.name)||"Sistema",j=((n=pb.currentUser)==null?void 0:n.name)||"Usuario del Sistema";let S="COMPROBANTE DE MOVIMIENTO DE INVENTARIO",O=(I==null?void 0:I.label)||l.mov_type||"MOVIMIENTO",D="#7C3AED",F="#EDE9FE",L="#7C3AED";l.mov_type==="ENTRADA"?(S="COMPROBANTE DE ENTRADA DE ALMACÉN",D="#065F46",F="#ECFDF5",L="#065F46"):l.mov_type==="SALIDA"?(S="COMPROBANTE DE SALIDA / REMISIÓN DE INVENTARIO",D="#991B1B",F="#FEF2F2",L="#991B1B"):l.mov_type==="TRASLADO"?(S="COMPROBANTE DE TRASLADO ENTRE BODEGAS",D="#1E3A8A",F="#EEF2FF",L="#1E3A8A"):l.mov_type==="AJUSTE_POSITIVO"?(S="COMPROBANTE DE AJUSTE POSITIVO DE INVENTARIO",D="#065F46",F="#ECFDF5",L="#065F46"):l.mov_type==="AJUSTE_NEGATIVO"&&(S="COMPROBANTE DE AJUSTE NEGATIVO DE INVENTARIO",D="#C2410C",F="#FFF7ED",L="#C2410C");let d="—";p.length>0?d=`Factura de Venta: ${p.map(J=>J.number).join(", ")}`:x.length>0?d=`Factura de Compra: ${x.map(J=>J.number).join(", ")}`:k&&(d=`Asiento Contable: ${k.number||""}`);const _=m.reduce((J,W)=>J+(Number(W.qty)||0),0),P=m.reduce((J,W)=>J+(Number(W.qty)||0)*(Number(W.unit_cost)||0),0),M=new Date,T=M.toLocaleDateString("es-CO",{year:"numeric",month:"long",day:"numeric"})+" "+M.toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"}),R=m.map((J,W)=>{var Z;const X=(Z=J.expand)==null?void 0:Z.product_id,q=(X==null?void 0:X.code)||"S/C",V=(X==null?void 0:X.name)||"Producto sin descripción",z=(X==null?void 0:X.unit)||(X==null?void 0:X.unit_measure)||"UND",G=Number(J.qty)||0,K=Number(J.unit_cost)||0,Q=G*K,tt=J.notes||J.details||"";return`
        <tr class="${W%2===0?"row-even":"row-odd"}">
          <td class="col-num">${W+1}</td>
          <td class="col-code font-mono">${esc(q)}</td>
          <td class="col-desc">
            <div class="prod-name">${esc(V)}</div>
            ${tt?`<div class="prod-notes">${esc(tt)}</div>`:""}
          </td>
          <td class="col-unit text-center"><span class="unit-badge">${esc(z)}</span></td>
          <td class="col-qty text-right font-bold">${fmtN(G)}</td>
          <td class="col-cost text-right">${fmt(K)}</td>
          <td class="col-subtotal text-right font-bold">${fmt(Q)}</td>
        </tr>`}).join(""),U=`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>${esc(S)} — ${esc(l.number)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', Arial, Helvetica, sans-serif; font-size: 9pt; color: #1F2937; background: #fff; padding: 12mm 14mm 14mm 14mm; line-height: 1.35; }
    
    /* Toolbar superior (oculta automáticamente al imprimir) */
    .no-print-toolbar {
      display: flex; justify-content: space-between; align-items: center;
      background: #0F172A; color: #fff; padding: 10px 18px; border-radius: 10px;
      margin-bottom: 20px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    .no-print-toolbar .btn-print {
      background: #2563EB; color: #fff; border: none; padding: 7px 16px; border-radius: 6px;
      font-weight: 700; font-size: 13px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
      transition: background 0.2s;
    }
    .no-print-toolbar .btn-print:hover { background: #1D4ED8; }
    .no-print-toolbar .btn-close {
      background: #334155; color: #E2E8F0; border: none; padding: 7px 14px; border-radius: 6px;
      font-weight: 600; font-size: 13px; cursor: pointer;
    }
    .no-print-toolbar .btn-close:hover { background: #475569; }

    /* Cabecera Principal */
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2.5px solid ${D}; padding-bottom: 10px; margin-bottom: 12px; }
    .company-block { flex: 1; }
    .company-name { font-size: 14pt; font-weight: 800; color: #0D2137; letter-spacing: -0.2px; }
    .company-sub { font-size: 8.5pt; color: #4B5563; margin-top: 1.5px; }
    
    .doc-block { text-align: right; min-width: 250px; }
    .doc-type-badge { display: inline-block; background: ${F}; color: ${L}; border: 1px solid ${D}40; padding: 2px 8px; border-radius: 4px; font-size: 8pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
    .doc-number { font-size: 15pt; font-weight: 800; color: ${D}; font-family: monospace; letter-spacing: 0.5px; }
    .doc-status { margin-top: 3px; }
    .status-badge { display: inline-block; font-size: 7.5pt; font-weight: 700; padding: 2px 6px; border-radius: 4px; text-transform: uppercase; }
    .status-applied { background: #DCFCE7; color: #15803D; border: 1px solid #86EFAC; }
    .status-draft { background: #FEF3C7; color: #B45309; border: 1px solid #FCD34D; }
    .status-voided { background: #FEE2E2; color: #B91C1C; border: 1px solid #FCA5A5; }

    /* Cuadrícula de Metadatos */
    .meta-box { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 9px 12px; margin-bottom: 12px; }
    .meta-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px 20px; font-size: 8.5pt; }
    .meta-row { display: flex; align-items: baseline; gap: 6px; }
    .meta-label { font-weight: 700; color: #475569; min-width: 120px; white-space: nowrap; }
    .meta-val { color: #1E293B; font-weight: 500; }
    .meta-val-highlight { color: #0F172A; font-weight: 700; }
    .meta-row-full { grid-column: span 2; display: flex; align-items: baseline; gap: 6px; }

    /* Tabla de Partidas de Inventario */
    .section-title { font-size: 8pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #64748B; margin-bottom: 5px; }
    table.lines-table { width: 100%; border-collapse: collapse; font-size: 8.5pt; margin-bottom: 12px; }
    table.lines-table thead tr { background: #0F172A; color: #fff; }
    table.lines-table thead th { padding: 6px 8px; text-align: left; font-weight: 700; border: 1px solid #0F172A; font-size: 8pt; text-transform: uppercase; letter-spacing: 0.3px; }
    table.lines-table thead th.text-right { text-align: right; }
    table.lines-table thead th.text-center { text-align: center; }
    
    table.lines-table tbody tr.row-even { background: #F8FAFC; }
    table.lines-table tbody tr.row-odd { background: #FFFFFF; }
    table.lines-table tbody td { padding: 5.5px 8px; border: 1px solid #E2E8F0; vertical-align: middle; }
    
    .col-num { width: 28px; text-align: center; color: #64748B; font-weight: 600; }
    .col-code { width: 95px; font-size: 8pt; font-weight: 600; color: #1E3A8A; }
    .col-desc { min-width: 180px; }
    .prod-name { font-weight: 600; color: #0F172A; }
    .prod-notes { font-size: 7.5pt; color: #64748B; margin-top: 1px; font-style: italic; }
    .col-unit { width: 65px; text-align: center; }
    .unit-badge { display: inline-block; background: #E2E8F0; color: #334155; font-weight: 700; font-size: 7.5pt; padding: 1px 5px; border-radius: 3px; }
    .col-qty { width: 85px; text-align: right; font-variant-numeric: tabular-nums; }
    .col-cost { width: 100px; text-align: right; font-variant-numeric: tabular-nums; color: #475569; }
    .col-subtotal { width: 110px; text-align: right; font-variant-numeric: tabular-nums; color: #065F46; }

    /* Totales */
    table.lines-table tfoot td { border: 1.5px solid #CBD5E1; padding: 6px 8px; font-weight: 800; font-size: 9pt; background: #F1F5F9; }
    .totals-label { text-align: right; color: #0F172A; text-transform: uppercase; font-size: 8pt; }
    .totals-qty { text-align: right; color: #1E3A8A; }
    .totals-cost { text-align: right; color: #065F46; font-size: 9.5pt; }

    /* Firmas y Controles */
    .signatures-section { margin-top: 24px; border-top: 1px solid #CBD5E1; padding-top: 12px; }
    .sig-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 10px; }
    .sig-card { border: 1px dashed #94A3B8; border-radius: 6px; padding: 8px 6px; text-align: center; min-height: 75px; display: flex; flex-direction: column; justify-content: space-between; }
    .sig-name { font-weight: 600; font-size: 8pt; color: #0F172A; }
    .sig-line { border-top: 1px solid #475569; margin-top: 25px; padding-top: 3px; font-size: 7pt; text-transform: uppercase; font-weight: 700; color: #475569; }

    /* Footer Legal */
    .footer-bar { margin-top: 18px; display: flex; justify-content: space-between; align-items: center; font-size: 7.5pt; color: #94A3B8; border-top: 1px solid #E2E8F0; padding-top: 6px; }

    @media print {
      body { padding: 0; }
      .no-print-toolbar { display: none !important; }
      @page { margin: 12mm 10mm 10mm 10mm; size: letter portrait; }
    }
  </style>
</head>
<body>
  <div class="no-print-toolbar">
    <div style="font-size:12px;font-weight:600;">
      Vista previa de impresión &mdash; <span style="color:#93C5FD">${esc(l.number)}</span>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn-print" onclick="window.print()">
        <span>🖨️ Imprimir / Guardar como PDF</span>
      </button>
      <button class="btn-close" onclick="window.close()">✕ Cerrar</button>
    </div>
  </div>

  <div class="header">
    <div class="company-block">
      <div class="company-name">${esc(b||"GRAVY")}</div>
      ${v?`<div class="company-sub"><strong>NIT:</strong> ${esc(v)}</div>`:""}
      ${w?`<div class="company-sub"><strong>Dirección:</strong> ${esc(w)}${g?" &mdash; "+esc(g):""}</div>`:""}
      ${u||A?`<div class="company-sub">${u?"<strong>Tel:</strong> "+esc(u):""}${u&&A?" | ":""}${A?"<strong>Email:</strong> "+esc(A):""}</div>`:""}
    </div>
    <div class="doc-block">
      <div><span class="doc-type-badge">${esc(S)}</span></div>
      <div class="doc-number">${esc(l.number||"SIN NÚMERO")}</div>
      <div class="doc-status">
        <span class="status-badge ${l.status==="applied"?"status-applied":l.status==="voided"?"status-voided":"status-draft"}">
          ${l.status==="applied"?"✓ Aplicado en Kardex":l.status==="voided"?"⛔ Anulado / Revertido":"⚠ Borrador"}
        </span>
      </div>
    </div>
  </div>

  <div class="meta-box">
    <div class="meta-grid">
      <div class="meta-row">
        <span class="meta-label">Fecha Movimiento:</span>
        <span class="meta-val-highlight">${esc(l.date||"—")}</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">Bodega Origen:</span>
        <span class="meta-val-highlight">${E?esc(E.name):"—"}</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">Tipo de Movimiento:</span>
        <span class="meta-val font-bold" style="color:${L}">${esc(O)}</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">Bodega Destino:</span>
        <span class="meta-val">${C?esc(C.name):l.mov_type==="TRASLADO"?"—":"N/A"}</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">Concepto Contable:</span>
        <span class="meta-val">${N?esc(N.name)+((s=N.expand)!=null&&s.account_id?` (${esc(N.expand.account_id.code)})`:""):"—"}</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">Tercero / Titular:</span>
        <span class="meta-val">${h?esc(h.name)+(h.doc_number?" ["+esc(h.doc_number)+"]":""):"—"}</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">Doc. Relacionado:</span>
        <span class="meta-val">${esc(d)}</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">Elaborado por:</span>
        <span class="meta-val">${esc(B)}</span>
      </div>
      ${l.notes?`
        <div class="meta-row-full">
          <span class="meta-label">Observaciones:</span>
          <span class="meta-val" style="font-style:italic;color:#374151">${esc(l.notes)}</span>
        </div>
      `:""}
    </div>
  </div>

  <div class="section-title">Detalle de Artículos y Existencias Movidas</div>
  <table class="lines-table">
    <thead>
      <tr>
        <th class="col-num">#</th>
        <th class="col-code">Código</th>
        <th class="col-desc">Descripción del Producto</th>
        <th class="col-unit text-center">UM</th>
        <th class="col-qty text-right">Cantidad</th>
        <th class="col-cost text-right">Costo Unit.</th>
        <th class="col-subtotal text-right">Subtotal</th>
      </tr>
    </thead>
    <tbody>${R}</tbody>
    <tfoot>
      <tr>
        <td colspan="4" class="totals-label">TOTALES DEL COMPROBANTE:</td>
        <td class="totals-qty font-bold">${fmtN(_)}</td>
        <td></td>
        <td class="totals-cost">${fmt(P)}</td>
      </tr>
    </tfoot>
  </table>

  <div class="signatures-section">
    <div class="section-title" style="margin-bottom:2px;">Control Interno y Firmas de Autorización</div>
    <div class="sig-grid">
      <div class="sig-card">
        <div class="sig-name">${esc(B)}</div>
        <div class="sig-line">Entregó / Elaboró</div>
      </div>
      <div class="sig-card">
        <div class="sig-name">&nbsp;</div>
        <div class="sig-line">Recibió a Conformidad (C.C.)</div>
      </div>
      <div class="sig-card">
        <div class="sig-name">&nbsp;</div>
        <div class="sig-line">Bodega / Despacho</div>
      </div>
      <div class="sig-card">
        <div class="sig-name">&nbsp;</div>
        <div class="sig-line">Aprobación / Contabilidad</div>
      </div>
    </div>
  </div>

  <div class="footer-bar">
    <div>GRAVY &mdash; Sistema de Gestión e Inventarios</div>
    <div>Documento: <strong>${esc(l.number)}</strong> &mdash; Fecha Doc: ${esc(l.date||"")}</div>
    <div>Impreso por: ${esc(j)} (${T})</div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() { window.print(); }, 250);
    };
  <\/script>
</body>
</html>`,H=window.open("","_blank","width=950,height=750,scrollbars=yes");if(!H)return showToast("El navegador bloqueó la ventana emergente. Por favor, permite ventanas emergentes para imprimir.","warning");H.document.open(),H.document.write(U),H.document.close()}catch(l){showToast("Error al generar comprobante de movimiento: "+l.message,"error")}}async function Bt(t){confirmDialog("Aplicar movimiento","¿Confirmas aplicar este movimiento? Se actualizará el stock de las bodegas y no se podrá deshacer salvo anulación.",async()=>{try{await API.applyInventoryMovement(t),showToast("Movimiento aplicado. Stock actualizado.","success"),window.reloadTab?window.reloadTab("inventario-movimientos"):nt(void 0,"movimientos")}catch(i){showToast(i.message,"error")}})}function Pt(t,i){if(!can("canDelete"))return showToast("No tienes permisos para anular movimientos de inventario","error");confirmDialog("Anular movimiento",`¿Confirmas anular el movimiento <strong>${esc(i)}</strong>? El stock será revertido.`,async()=>{try{await API.voidInventoryMovement(t),showToast("Movimiento anulado. Stock revertido.","success"),window.reloadTab?window.reloadTab("inventario-movimientos"):nt(void 0,"movimientos")}catch(f){showToast(f.message,"error")}})}function Gt(t,i,f,o,y){const e=document.getElementById(`ml-prod-${t}`),c=document.getElementById(`ml-prod-input-${t}`),a=document.getElementById(`ml-prod-dropdown-${t}`);if(!e||!c||!a)return;let n=-1;const s=p=>{if(!p.length){a.innerHTML='<div class="px-3 py-2 text-xs text-gray-400"><i class="fas fa-box-open mr-1"></i>Sin coincidencias</div>',a.style.display="block";return}const x=o();a.innerHTML=p.map((b,v)=>{const w=f.get(b.id)||0,u=x?`
        <span class="text-[10px] px-1.5 py-0.5 rounded font-bold ${w>0?"bg-emerald-50 text-emerald-700 border border-emerald-200":"bg-red-50 text-red-700 border border-red-200"}">
          Disp: ${fmtN(w)}
        </span>
      `:"";return`
        <button type="button"
          data-prod-idx="${v}"
          class="w-full text-left px-3 py-2 text-xs border-none bg-white cursor-pointer block ml-dropdown-item-${t}"
          style="border-bottom:1px solid #F3F4F6;transition:background .1s">
          <div class="flex items-center justify-between gap-2">
            <div class="flex flex-col min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-900">${esc(b.code||"S/C")}</span>
                <span class="font-medium text-gray-800 truncate">${esc(b.name)}</span>
              </div>
            </div>
            <div class="flex items-center gap-2 flex-shrink-0">
              ${u}
              <span class="font-bold text-gray-700">${fmt(b.cost_price||0)}</span>
            </div>
          </div>
        </button>
      `}).join(""),n=-1,a.style.display="block",a.querySelectorAll(`.ml-dropdown-item-${t}`).forEach((b,v)=>{b.addEventListener("mouseenter",()=>l(v)),b.addEventListener("mousedown",w=>w.preventDefault()),b.addEventListener("click",()=>m(p[v]))})},l=p=>{const x=a.querySelectorAll(`.ml-dropdown-item-${t}`);x.forEach(b=>b.style.background=""),p>=0&&p<x.length&&(x[p].style.background="#EEF4FF",x[p].scrollIntoView({block:"nearest"}),n=p)},m=p=>{e.value=p.id,c.value=`${p.code} — ${p.name}`,a.style.display="none";const x=document.getElementById(`ml-cost-${t}`),b=document.getElementById(`ml-unit-${t}`);b&&(b.textContent=p.unit||p.unit_measure||"UND"),x&&(!x.value||parseFloat(x.value)===0)&&(x.value=p.cost_price||0),y(),setTimeout(()=>{const v=document.getElementById(`ml-qty-${t}`);v==null||v.focus(),v==null||v.select()},50)};c.addEventListener("input",()=>{e.value="";const p=c.value.trim().toLowerCase();if(!p){a.style.display="none";return}const x=i.filter(b=>b.type==="BIEN"&&`${b.name} ${b.code} ${b.ean_code||""}`.toLowerCase().includes(p)).slice(0,30);s(x)}),c.addEventListener("focus",()=>{const p=c.value.trim().toLowerCase(),x=i.filter(b=>b.type==="BIEN"&&(!p||`${b.name} ${b.code}`.toLowerCase().includes(p))).slice(0,30);s(x)}),c.addEventListener("keydown",p=>{const x=a.querySelectorAll(`.ml-dropdown-item-${t}`);if(p.key==="ArrowDown")p.preventDefault(),l(Math.min(n+1,x.length-1));else if(p.key==="ArrowUp")p.preventDefault(),l(Math.max(n-1,0));else if(p.key==="Enter"){p.preventDefault();const b=c.value.trim().toLowerCase(),v=i.filter(w=>w.type==="BIEN"&&`${w.name} ${w.code} ${w.ean_code||""}`.toLowerCase().includes(b)).slice(0,30);n>=0&&v[n]?m(v[n]):v.length>0&&m(v[0])}else p.key==="Escape"&&(a.style.display="none")}),c.addEventListener("blur",()=>setTimeout(()=>{a.style.display="none"},200))}function Wt(t,i,f,o){const y=document.getElementById("mf-prod-search-global"),e=document.getElementById("mf-prod-results-global");if(!y||!e)return;let c=-1;const a=l=>{if(!l.length){e.innerHTML='<div class="px-3 py-2 text-xs text-gray-400"><i class="fas fa-box-open mr-1"></i>Sin resultados</div>',e.style.display="block";return}const m=f();e.innerHTML=l.map((p,x)=>{const b=i.get(p.id)||0,v=m?`
        <span class="text-[10px] px-1.5 py-0.5 rounded font-bold ${b>0?"bg-emerald-50 text-emerald-700 border border-emerald-200":"bg-red-50 text-red-700 border border-red-200"}">
          Disp: ${fmtN(b)}
        </span>
      `:"";return`
        <button type="button"
          class="w-full text-left px-3 py-2 text-xs border-none bg-white cursor-pointer block mf-gsr-row"
          style="border-bottom:1px solid #F3F4F6;transition:background .1s">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-900">${esc(p.code||"S/C")}</span>
              <span class="font-medium text-gray-800 truncate">${esc(p.name)}</span>
            </div>
            <div class="flex items-center gap-2 flex-shrink-0">
              ${v}
              <span class="font-bold text-gray-700">${fmt(p.cost_price||0)}</span>
            </div>
          </div>
        </button>
      `}).join(""),c=-1,e.style.display="block",e.querySelectorAll(".mf-gsr-row").forEach((p,x)=>{p.addEventListener("mouseenter",()=>n(x)),p.addEventListener("mousedown",b=>b.preventDefault()),p.addEventListener("click",()=>s(l[x]))})},n=l=>{const m=e.querySelectorAll(".mf-gsr-row");m.forEach(p=>p.style.background=""),l>=0&&l<m.length&&(m[l].style.background="#EEF4FF",m[l].scrollIntoView({block:"nearest"}),c=l)},s=l=>{e.style.display="none",y.value="",o({product_id:l.id,unit_cost:l.cost_price||0})};y.addEventListener("input",()=>{const l=y.value.trim().toLowerCase();if(!l){e.style.display="none";return}const m=t.filter(p=>p.type==="BIEN"&&`${p.name} ${p.code} ${p.ean_code||""}`.toLowerCase().includes(l)).slice(0,30);a(m)}),y.addEventListener("keydown",l=>{const m=e.querySelectorAll(".mf-gsr-row");if(l.key==="ArrowDown")l.preventDefault(),n(Math.min(c+1,m.length-1));else if(l.key==="ArrowUp")l.preventDefault(),n(Math.max(c-1,0));else if(l.key==="Enter"){l.preventDefault();const p=y.value.trim().toLowerCase(),x=t.filter(b=>b.type==="BIEN"&&`${b.name} ${b.code} ${b.ean_code||""}`.toLowerCase().includes(p)).slice(0,30);c>=0&&x[c]?s(x[c]):x.length>0&&s(x[0])}else l.key==="Escape"&&(e.style.display="none")}),y.addEventListener("blur",()=>setTimeout(()=>{e.style.display="none"},200))}async function ft(t=null,i={},f=null){var j,S,O,D,F;const o=i.warehouses||await API.getWarehouses(!0),y=i.products||await API.getProducts({activeOnly:!0}),e=await API.getAccounts(!0).catch(()=>[]),c=await API.getTerceros({}).catch(()=>[]),a=await API.getTxTypes().catch(()=>[]),n=await API.getInventoryConcepts({activeOnly:!0}).catch(()=>[]),s=!!(t&&t.mov),l=s?t.mov:null,m=s?t.lines||[]:[];let p=new Map;async function x(L){if(p.clear(),!L)return;const d=await API.getInventoryStock({warehouseId:L}).catch(()=>[]);for(const _ of d)p.set(_.product_id,Number(_.qty_on_hand||0))}const b=()=>{const L=getSelectVal("mf-type");return L==="SALIDA"||L==="TRASLADO"||L==="AJUSTE_NEGATIVO"},v=L=>L==="ENTRADA"||L==="AJUSTE_POSITIVO"?n.filter(d=>d.type==="ENTRADA"||d.type==="AMBOS"):L==="SALIDA"||L==="AJUSTE_NEGATIVO"?n.filter(d=>d.type==="SALIDA"||d.type==="AMBOS"):n;let w=0;function u(){let L=0,d=0;const _=document.getElementById("mov-lines-body");if(!_)return;const P=b();_.querySelectorAll("tr").forEach(R=>{const U=R.id.replace("mov-line-",""),H=parseInt(U,10);if(isNaN(H))return;const J=document.getElementById(`ml-prod-${H}`),W=document.getElementById(`ml-qty-${H}`),X=document.getElementById(`ml-cost-${H}`),q=document.getElementById(`ml-stock-${H}`),V=(J==null?void 0:J.value)||"",z=parseFloat((W==null?void 0:W.value)||"0"),G=parseFloat((X==null?void 0:X.value)||"0"),K=z*G,Q=p.get(V)||0;q&&(V&&P?(q.textContent=`Disp: ${fmtN(Q)}`,q.className=`inline-block px-1.5 py-0.5 rounded text-[11px] font-bold border ${Q>0?"bg-emerald-50 text-emerald-700 border-emerald-200":"bg-red-50 text-red-700 border-red-200"}`,q.style.display=""):q.style.display="none"),V&&P&&z>Q?(W==null||W.classList.add("border-red-500","bg-red-50","text-red-700"),W==null||W.setAttribute("title",`Cantidad excede el stock disponible en bodega origen (${fmtN(Q)})`)):(W==null||W.classList.remove("border-red-500","bg-red-50","text-red-700"),W==null||W.removeAttribute("title"));const tt=document.getElementById(`ml-subtotal-${H}`);tt&&(tt.textContent=fmt(K)),isNaN(z)||(L+=z),isNaN(G)||(d+=K)});const M=document.getElementById("mf-total-qty"),T=document.getElementById("mf-total-cost");M&&(M.textContent=fmtN(L)),T&&(T.textContent=fmt(d))}function A(L={}){var R,U,H,J;w++;const d=w,_=document.getElementById("mov-lines-body");if(!_)return;let P="",M="UND";if(L.product_id){const W=y.find(X=>X.id===L.product_id)||((R=L.expand)==null?void 0:R.product_id);W&&(P=`${W.code} — ${W.name}`,M=W.unit||W.unit_measure||"UND")}const T=document.createElement("tr");T.id=`mov-line-${d}`,T.innerHTML=`
      <td>
        <div class="relative min-w-[220px]">
          <input type="hidden" id="ml-prod-${d}" value="${L.product_id||""}">
          <input type="text" id="ml-prod-input-${d}" class="form-input text-xs" autocomplete="off" placeholder="Buscar por código o nombre..." value="${esc(P)}">
          <div id="ml-prod-dropdown-${d}" class="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 max-h-56 overflow-y-auto hidden text-xs"></div>
        </div>
        <div class="mt-1" id="ml-stock-${d}" style="display:none"></div>
      </td>
      <td class="text-center align-middle">
        <span id="ml-unit-${d}" class="inline-block px-2 py-1 rounded text-xs font-bold bg-gray-100 text-gray-600 border border-gray-200 min-w-[45px]">${esc(M)}</span>
      </td>
      <td><input id="ml-qty-${d}" type="number" min="0.0001" step="0.0001" class="form-input text-right ml-calc-input" style="min-width:90px" placeholder="0" value="${L.qty??""}"></td>
      <td><input id="ml-cost-${d}" type="number" min="0" step="0.01" class="form-input text-right ml-calc-input" style="min-width:110px" placeholder="0.00" value="${L.unit_cost??""}"></td>
      <td class="text-right font-semibold align-middle text-gray-800" id="ml-subtotal-${d}">$0.00</td>
      <td><input id="ml-notes-${d}" class="form-input" style="min-width:120px" placeholder="Nota" value="${esc(L.notes||"")}"></td>
      <td class="text-center"><button type="button" class="btn btn-danger btn-sm" id="btn-del-line-${d}"><i class="fas fa-times"></i></button></td>`,_.appendChild(T),Gt(d,y,p,b,u),(U=document.getElementById(`ml-qty-${d}`))==null||U.addEventListener("input",u),(H=document.getElementById(`ml-cost-${d}`))==null||H.addEventListener("input",u),(J=document.getElementById(`btn-del-line-${d}`))==null||J.addEventListener("click",()=>{T.remove(),u()})}const g=()=>getSelectVal("mf-type")==="TRASLADO",I=s?l.mov_type:"SALIDA",r=v(I),E=s?`Editar Movimiento — ${esc(l.number)}`:"Nuevo Movimiento de Inventario",C=s?'<i class="fas fa-floppy-disk mr-1"></i> Actualizar Borrador':'<i class="fas fa-floppy-disk mr-1"></i> Guardar Borrador';openModal(E,`<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      <div class="form-group">
        <label class="form-label">Tipo Movimiento <span style="color:#EF4444">*</span></label>
        <select id="mf-type" class="form-input">
          ${pt.map(L=>`<option value="${L.value}" ${s&&l.mov_type===L.value?"selected":""}>${L.label}</option>`).join("")}
        </select>
      </div>
      <div class="form-group" id="concept-wrap" style="${I==="TRASLADO"?"display:none":""}">
        <label class="form-label">Concepto de Inventario <span style="color:#EF4444">*</span></label>
        <select id="mf-concept-id" class="form-input">
          <option value="">— Seleccionar Concepto —</option>
          ${r.map(L=>`<option value="${esc(L.id)}" ${s&&l.concept_id===L.id?"selected":""}>${esc(L.code)} - ${esc(L.name)}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Fecha <span style="color:#EF4444">*</span></label>
        <input id="mf-date" type="date" class="form-input" value="${s?esc(l.date):todayStr()}">
      </div>
      <div class="form-group">
        <label class="form-label">Bodega Origen <span style="color:#EF4444">*</span></label>
        <select id="mf-wh" class="form-input">
          <option value="">— Seleccionar —</option>
          ${o.map(L=>`<option value="${esc(L.id)}" ${s&&l.warehouse_id===L.id?"selected":""}>${esc(L.name)}</option>`).join("")}
        </select>
      </div>
      <div class="form-group" id="dest-wh-row" style="${s&&l.mov_type==="TRASLADO"?"":"display:none"}">
        <label class="form-label">Bodega Destino <span style="color:#EF4444">*</span></label>
        <select id="mf-dest-wh" class="form-input">
          <option value="">— Seleccionar —</option>
          ${o.map(L=>`<option value="${esc(L.id)}" ${s&&l.dest_warehouse_id===L.id?"selected":""}>${esc(L.name)}</option>`).join("")}
        </select>
      </div>
      <div class="form-group md:col-span-2">
        <label class="form-label">Notas / Observaciones</label>
        <input id="mf-notes" class="form-input" placeholder="Observaciones generales del movimiento" value="${s?esc(l.notes||""):""}">
      </div>
      <div class="form-group md:col-span-3" id="posting-container" style="${I==="TRASLADO"?"display:none":""}">
        <div class="p-3.5 rounded-xl border border-blue-200 bg-blue-50/60">
          <div class="flex items-center justify-between mb-2">
            <span class="font-bold text-xs text-blue-900 flex items-center gap-1.5">
              <i class="fas fa-file-invoice-dollar text-blue-700 text-sm"></i>
              Contabilización Automática Obligatoria
            </span>
            <span class="badge badge-blue text-[10px] uppercase font-mono">Partida Doble</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div>
              <label class="block text-[11px] font-bold text-gray-700 mb-1">Tipo de Comprobante Contable <span class="text-red-500">*</span></label>
              <select id="mf-posting-tx-type" class="form-input text-xs">
                <option value="">— Seleccionar Tipo Comprobante —</option>
                ${a.map(L=>`<option value="${esc(L.id)}">${esc(L.prefix||L.code||"")} - ${esc(L.name)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-gray-700 mb-1">Cuenta Contable de Contrapartida <span class="text-red-500">*</span></label>
              <div id="mf-concept-account-badge" class="px-2.5 py-1.5 rounded bg-white border border-blue-200 font-mono text-xs font-semibold text-blue-900 flex items-center gap-1.5 min-h-[34px]">
                <i class="fas fa-link text-blue-500"></i> <span id="mf-concept-account-name">Selecciona un concepto</span>
              </div>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-gray-700 mb-1">Tercero Asociado (Opcional)</label>
              <select id="mf-posting-third" class="form-input text-xs">
                <option value="">— Seleccionar Tercero —</option>
                ${c.map(L=>`<option value="${esc(L.id)}" ${s&&(l==null?void 0:l.third_party_id)===L.id?"selected":""}>${esc(L.name)} (${esc(L.doc_number||"")})</option>`).join("")}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sección de Líneas con Buscador Rápido Global -->
    <div class="border rounded-xl overflow-hidden mb-3" style="border-color:#E5E7EB">
      <div class="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-gray-50 border-b border-gray-200">
        <div class="flex items-center gap-2 flex-1 min-w-[260px]">
          <span class="text-sm font-bold text-gray-800 flex-shrink-0"><i class="fas fa-boxes-stacked mr-1 text-blue-800"></i>Detalle Productos</span>
          <div class="relative flex-1 max-w-sm">
            <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none"></i>
            <input id="mf-prod-search-global" class="form-input pl-8 py-1 text-xs" autocomplete="off" placeholder="Búsqueda rápida por código o nombre (Enter agrega)...">
            <div id="mf-prod-results-global" class="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 max-h-60 overflow-y-auto hidden text-xs"></div>
          </div>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="btn-add-line"><i class="fas fa-plus mr-1"></i> Agregar Fila</button>
      </div>
      <div class="overflow-x-auto">
        <table class="data-table">
          <thead>
            <tr>
              <th>Producto (Búsqueda Teclado/Mouse)</th>
              <th class="text-center">Unidad</th>
              <th class="text-right">Cantidad</th>
              <th class="text-right">Costo Unit.</th>
              <th class="text-right">Subtotal</th>
              <th>Nota Línea</th>
              <th class="text-center">Acción</th>
            </tr>
          </thead>
          <tbody id="mov-lines-body"></tbody>
          <tfoot>
            <tr class="bg-blue-50/50 font-bold border-t border-gray-200 text-sm">
              <td colspan="2" class="text-right py-3 px-4 text-gray-700">TOTALES DEL BORRADOR:</td>
              <td class="text-right py-3 px-4 text-blue-900 text-base" id="mf-total-qty">0</td>
              <td></td>
              <td class="text-right py-3 px-4 text-emerald-700 text-base" id="mf-total-cost">$0.00</td>
              <td colspan="2"></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="btn-save-mov">${C}</button>`,!0),Wt(y,p,b,A);const h=s?l.warehouse_id:getSelectVal("mf-wh");h&&await x(h),(j=document.getElementById("mf-wh"))==null||j.addEventListener("change",async function(){await x(this.value),u()});function N(L=!1){const d=document.getElementById("mf-posting-tx-type");if(!d||(L&&(d.value=""),d.value))return;const _=getSelectVal("mf-type");let P=null;_==="ENTRADA"||_==="AJUSTE_POSITIVO"?P=a.find(M=>(M.prefix||"").toUpperCase()==="EI"||(M.prefix||"").toUpperCase()==="ENT"||(M.code||"").toUpperCase()==="EI"||(M.name||"").toLowerCase().includes("entrada")):(_==="SALIDA"||_==="AJUSTE_NEGATIVO")&&(P=a.find(M=>(M.prefix||"").toUpperCase()==="SI"||(M.prefix||"").toUpperCase()==="SAL"||(M.code||"").toUpperCase()==="SI"||(M.name||"").toLowerCase().includes("salida"))),P?d.value=P.id:a.length>0&&!d.value&&(d.value=a[0].id)}function k(){var M;const L=getSelectVal("mf-concept-id"),d=document.getElementById("mf-concept-account-name");if(!d)return;if(!L){d.textContent="Selecciona un concepto";return}const _=n.find(T=>T.id===L);if(!_){d.textContent="Selecciona un concepto";return}const P=((M=_.expand)==null?void 0:M.account_id)||e.find(T=>T.id===_.account_id);P?d.textContent=`${P.code} - ${P.name}`:d.textContent="Cuenta no configurada"}function B(L){const d=document.getElementById("mf-concept-id");if(!d)return;const _=v(L),P=d.value;d.innerHTML='<option value="">— Seleccionar Concepto —</option>'+_.map(M=>`<option value="${esc(M.id)}" ${P===M.id||s&&(l==null?void 0:l.concept_id)===M.id?"selected":""}>${esc(M.code)} - ${esc(M.name)}</option>`).join(""),k()}(S=document.getElementById("mf-concept-id"))==null||S.addEventListener("change",k),(O=document.getElementById("mf-type"))==null||O.addEventListener("change",()=>{const L=getSelectVal("mf-type"),d=document.getElementById("dest-wh-row"),_=document.getElementById("concept-wrap"),P=document.getElementById("posting-container");d&&(d.style.display=g()?"":"none"),_&&(_.style.display=L==="TRASLADO"?"none":""),P&&(P.style.display=L==="TRASLADO"?"none":""),B(L),N(!0),u()}),N(),k(),(D=document.getElementById("btn-add-line"))==null||D.addEventListener("click",()=>A()),m.length>0?m.forEach(L=>A(L)):A(),u(),(F=document.getElementById("btn-save-mov"))==null||F.addEventListener("click",async()=>{var d;const L=document.getElementById("btn-save-mov");L&&(L.disabled=!0,L.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Guardando...');try{const _=getSelectVal("mf-type"),P=getInputVal("mf-date"),M=getSelectVal("mf-wh"),T=getSelectVal("mf-dest-wh"),R=getInputVal("mf-notes"),U=getSelectVal("mf-concept-id"),H=getSelectVal("mf-posting-third")||null,J=getSelectVal("mf-posting-tx-type")||null;if(!_)return showToast("Selecciona el tipo de movimiento","warning");if(!P||!P.match(/^\d{4}-\d{2}-\d{2}$/))return showToast("La fecha es obligatoria y debe ser válida (AAAA-MM-DD)","warning");if(!M)return showToast("Selecciona la bodega origen","warning");if(_==="TRASLADO"){if(!T)return showToast("Selecciona la bodega destino para el traslado","warning");if(T===M)return showToast("La bodega destino debe ser diferente a la bodega origen","warning")}else{if(!U)return showToast("El selector de conceptos es obligatorio para entradas y salidas de inventario.","warning");const Q=n.find(Z=>Z.id===U);if(!Q)return showToast("El concepto seleccionado no es válido o está inactivo","warning");const tt=((d=Q.expand)==null?void 0:d.account_id)||e.find(Z=>Z.id===Q.account_id);if(!tt||!tt.id)return showToast(`El concepto "${Q.name}" no posee una cuenta contable de contrapartida válida asignada.`,"warning");if(!J)return showToast("Selecciona el Tipo de Comprobante Contable para la contabilización obligatoria.","warning")}const W=[];let X=0,q=0,V=1;for(;;){const Q=document.getElementById(`ml-prod-${V}`);if(!Q){if(V++,V>w+5)break;continue}const tt=Q.value,Z=parseFloat(getInputVal(`ml-qty-${V}`)||"0"),et=parseFloat(getInputVal(`ml-cost-${V}`)||"0"),it=getInputVal(`ml-notes-${V}`)||"";if(tt||Z>0){if(!tt)return showToast(`Fila #${W.length+1}: Selecciona un producto válido`,"warning");if(isNaN(Z)||Z<=0)return showToast(`Fila #${W.length+1}: La cantidad debe ser mayor a cero (>0)`,"warning");if(isNaN(et)||et<0)return showToast(`Fila #${W.length+1}: El costo unitario debe ser mayor o igual a cero (>=0)`,"warning");const rt=Z*et;X+=Z,q+=rt,W.push({product_id:tt,qty:Z,unit_cost:et||0,notes:it,line_order:W.length+1})}if(V++,V>w+2)break}if(!W.length)return showToast("Agrega al menos un producto con cantidad válida (>0)","warning");if(_!=="TRASLADO"){if(q<=0)return showToast("El costo total del movimiento debe ser mayor a $0.00 para generar la transacción contable.","warning");const Q=new Set(e.filter(Z=>Z.active!==!1).map(Z=>Z.id)),tt=e.find(Z=>Z.code.startsWith("1435")||Z.code.startsWith("14"));for(const Z of W){const et=y.find(rt=>rt.id===Z.product_id);if(!((et==null?void 0:et.inventory_account_id)&&Q.has(et.inventory_account_id))&&!tt)return showToast(`El producto "${(et==null?void 0:et.name)||Z.product_id}" no tiene cuenta de inventario y no existe cuenta 1435 en el plan de cuentas.`,"error")}}(_==="SALIDA"||_==="TRASLADO"||_==="AJUSTE_NEGATIVO")&&await API.validateOutgoingStock(M,W,_);const z={mov_type:_,date:P,warehouse_id:M,dest_warehouse_id:T||null,concept_id:U||null,notes:R,status:"draft",total_qty:X,total_cost:q};let G=null;if(s)await API.updateInventoryMovement(l.id,z,W),showToast(`Movimiento ${l.number} actualizado correctamente.`,"success");else{const Q=await API.getNextInventoryMovementNumber(P,_);z.number=Q,G=await pb.create("inventory_movements",z);for(const tt of W)await pb.create("inventory_movement_lines",{movement_id:G.id,...tt});await API.logAudit("CREATE","InventoryMovement",G.id,`${_} — ${Q}`),showToast(`Movimiento ${Q} creado en borrador exitosamente.`,"success")}const K=s?l.id:G==null?void 0:G.id;if(_!=="TRASLADO"&&U&&K)try{showToast("Generando asiento contable automático obligatorio...","info");const Q=n.find(Z=>Z.id===U),tt=(Q==null?void 0:Q.account_id)||null;await API.createInventoryMovementTransaction(K,tt,H,J),showToast("Comprobante contable automático generado exitosamente.","success")}catch(Q){showToast(`Movimiento guardado, pero no se pudo contabilizar: ${Q.message}`,"warning")}closeModal(),f&&f()}catch(_){showToast(_.message||"No se pudo guardar","error")}finally{L&&(L.disabled=!1,L.innerHTML=C)}})}async function gt(t){var i;try{const[f,o]=await Promise.all([API.getInventoryConcepts({activeOnly:!1}),API.getAccounts(!0)]),y=c=>c.length?c.map(a=>{var m;const n=((m=a.expand)==null?void 0:m.account_id)||o.find(p=>p.id===a.account_id),s=a.type==="ENTRADA"?'<span class="badge badge-green">Entrada</span>':a.type==="SALIDA"?'<span class="badge badge-red">Salida</span>':'<span class="badge badge-blue">Ambos</span>',l=a.active!==!1?'<span class="badge badge-green">Activo</span>':'<span class="badge badge-gray">Inactivo</span>';return`<tr>
          <td><span class="font-mono font-bold text-xs text-blue-900">${esc(a.code)}</span></td>
          <td class="font-semibold text-gray-800">${esc(a.name)}</td>
          <td>${s}</td>
          <td>
            ${n?`<span class="font-mono text-xs text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200" title="${esc(n.name)}">${esc(n.code)} - ${esc(n.name)}</span>`:'<span class="text-red-500 text-xs">Sin cuenta</span>'}
          </td>
          <td>${l}</td>
          <td class="text-center">
            <div class="flex justify-center gap-1">
              <button class="btn btn-outline btn-sm text-blue-600 border-blue-200 hover:bg-blue-50" title="Editar" onclick="window._editInventoryConcept('${esc(a.id)}')">
                <i class="fas fa-pen-to-square"></i>
              </button>
              <button class="btn btn-outline btn-sm ${a.active!==!1?"text-amber-600 border-amber-200 hover:bg-amber-50":"text-emerald-600 border-emerald-200 hover:bg-emerald-50"}" title="${a.active!==!1?"Desactivar":"Activar"}" onclick="window._toggleInventoryConceptStatus('${esc(a.id)}')">
                <i class="fas ${a.active!==!1?"fa-ban":"fa-check"}"></i>
              </button>
            </div>
          </td>
        </tr>`}).join(""):'<tr><td colspan="6" class="text-center py-8 text-gray-400"><i class="fas fa-tags mr-2"></i>No hay conceptos registrados. Crea el primero.</td></tr>',e=`
      <div class="space-y-4 text-left">
        <div class="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-200">
          <div>
            <h4 class="font-bold text-sm text-gray-800 flex items-center gap-2">
              <i class="fas fa-tags text-indigo-600"></i> Conceptos de Inventario y Cuentas Contables
            </h4>
            <p class="text-xs text-gray-500">Configuración de motivos de entrada y salida con su contrapartida contable asignada.</p>
          </div>
          ${can("canWrite")?`
            <button class="btn btn-primary text-xs px-3 py-1.5" id="btn-add-concept">
              <i class="fas fa-plus mr-1"></i> Nuevo Concepto
            </button>
          `:""}
        </div>

        <div class="border rounded-xl overflow-hidden" style="border-color:#F0F0F0">
          <table class="data-table" id="concepts-table">
            <thead>
              <tr class="bg-gray-100 text-gray-700">
                <th>Código</th>
                <th>Nombre del Concepto</th>
                <th>Aplica a</th>
                <th>Cuenta Contable (PUC)</th>
                <th>Estado</th>
                <th class="text-center">Acción</th>
              </tr>
            </thead>
            <tbody id="concepts-tbody">
              ${y(f)}
            </tbody>
          </table>
        </div>
      </div>
    `;openModal("Configuración de Conceptos de Inventario",e,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0),window._editInventoryConcept=c=>{const a=f.find(n=>n.id===c);a&&It(a,o,async()=>{closeModal(),gt(t)})},window._toggleInventoryConceptStatus=async c=>{const a=f.find(n=>n.id===c);if(a)try{await API.updateInventoryConcept(c,{active:!a.active}),showToast(`Concepto ${a.active?"desactivado":"activado"} correctamente`,"success"),closeModal(),gt(t)}catch(n){showToast(n.message||"Error al cambiar estado","error")}},(i=document.getElementById("btn-add-concept"))==null||i.addEventListener("click",()=>{It(null,o,async()=>{closeModal(),gt(t)})})}catch(f){showToast(f.message||"Error al cargar conceptos","error")}}function It(t=null,i=[],f){var a;const o=!!t,y=o?`Editar Concepto — ${esc(t.code)}`:"Nuevo Concepto de Inventario",e=`
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
      <div class="form-group">
        <label class="form-label">Código <span class="text-red-500">*</span></label>
        <input id="cf-code" class="form-input font-mono uppercase" placeholder="Ej: CON-SAL-001" value="${o?esc(t.code):""}">
      </div>
      <div class="form-group">
        <label class="form-label">Tipo de Aplicación <span class="text-red-500">*</span></label>
        <select id="cf-type" class="form-input">
          <option value="SALIDA" ${o&&t.type==="SALIDA"?"selected":""}>Salida de Inventario</option>
          <option value="ENTRADA" ${o&&t.type==="ENTRADA"?"selected":""}>Entrada de Inventario</option>
          <option value="AMBOS" ${o&&t.type==="AMBOS"?"selected":""}>Ambos (Entrada y Salida)</option>
        </select>
      </div>
      <div class="form-group md:col-span-2">
        <label class="form-label">Nombre del Concepto <span class="text-red-500">*</span></label>
        <input id="cf-name" class="form-input" placeholder="Ej: Baja por Deterioro / Avería de Mercancía" value="${o?esc(t.name):""}">
      </div>
      <div class="form-group md:col-span-2">
        <label class="form-label">Cuenta Contable de Contrapartida (PUC) <span class="text-red-500">*</span></label>
        <select id="cf-account" class="form-input font-mono text-xs">
          <option value="">— Seleccionar Cuenta Contable —</option>
          ${i.map(n=>`<option value="${esc(n.id)}" ${o&&t.account_id===n.id?"selected":""}>${esc(n.code)} - ${esc(n.name)}</option>`).join("")}
        </select>
        <span class="text-[11px] text-gray-500 mt-1 block">Cuenta contable que recibirá la contrapartida al registrar el movimiento con este concepto.</span>
      </div>
      <div class="form-group md:col-span-2">
        <label class="form-label">Descripción / Justificación</label>
        <input id="cf-desc" class="form-input" placeholder="Descripción adicional del motivo de inventario" value="${o?esc(t.description||""):""}">
      </div>
      <div class="form-group flex items-center gap-2">
        <input type="checkbox" id="cf-active" class="form-checkbox h-4 w-4 text-blue-600 rounded" ${!o||t.active!==!1?"checked":""}>
        <label for="cf-active" class="font-bold text-xs text-gray-700 cursor-pointer select-none">Concepto Activo</label>
      </div>
    </div>
  `;openModal(y,e,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-concept"><i class="fas fa-floppy-disk mr-1"></i> Guardar Concepto</button>
  `,!0),(a=document.getElementById("btn-save-concept"))==null||a.addEventListener("click",async()=>{var v;const n=(getInputVal("cf-code")||"").trim().toUpperCase(),s=(getInputVal("cf-name")||"").trim(),l=getSelectVal("cf-type"),m=getSelectVal("cf-account"),p=(getInputVal("cf-desc")||"").trim(),x=((v=document.getElementById("cf-active"))==null?void 0:v.checked)??!0;if(!n)return showToast("El código es obligatorio","warning");if(!s)return showToast("El nombre del concepto es obligatorio","warning");if(!l)return showToast("Selecciona el tipo de aplicación","warning");if(!m)return showToast("Selecciona la cuenta contable de contrapartida","warning");const b={code:n,name:s,type:l,account_id:m,description:p,active:x};try{o?(await API.updateInventoryConcept(t.id,b),showToast("Concepto actualizado exitosamente","success")):(await API.createInventoryConcept(b),showToast("Concepto creado exitosamente","success")),closeModal(),f&&f()}catch(w){showToast(w.message||"Error al guardar el concepto","error")}})}async function mt(t,i={}){var f;t.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando bodegas...</div>';try{const[o,y]=await Promise.all([API.getWarehouses(!1),pb.listAll("branches",{filter:"active=true",ignoreBranch:!0}).catch(()=>[])]);i.warehouses=o,t.innerHTML=`
      <div class="flex items-center justify-between mb-4">
        <p class="text-sm" style="color:#6B7280">${o.length} bodega(s) registrada(s).</p>
        ${can("canWrite")?'<button class="btn btn-primary" id="btn-new-wh"><i class="fas fa-plus"></i> Nueva Bodega</button>':""}
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4" id="wh-cards">
        ${o.length?o.map(e=>Dt(e,y)).join(""):'<div class="md:col-span-3 text-center py-10" style="color:#9CA3AF"><i class="fas fa-warehouse mr-2"></i>No hay bodegas. Crea la primera.</div>'}
      </div>`,(f=$("#btn-new-wh"))==null||f.addEventListener("click",()=>ht(null,()=>mt(t,i))),$$(".btn-edit-wh").forEach(e=>e.addEventListener("click",()=>{const c=o.find(a=>a.id===e.dataset.id);c&&ht(c,()=>mt(t,i))})),$$(".btn-toggle-wh").forEach(e=>e.addEventListener("click",async()=>{try{const c=o.find(a=>a.id===e.dataset.id);await pb.update("warehouses",c.id,{active:!c.active}),await API.logAudit("STATUS","Bodega",c.id,`${c.name} → ${c.active?"Inactiva":"Activa"}`),showToast(`Bodega ${c.active?"desactivada":"activada"}`,"success"),mt(t,i)}catch(c){showToast(c.message,"error")}}))}catch(o){t.innerHTML=`<div class="p-6 text-center" style="color:#EF4444">${esc(o.message)}</div>`}}function Dt(t,i=[]){const f=i.find(e=>e.id===t.branch_id),o=f?`<span class="badge badge-indigo text-xs mt-1" style="background:#EEF2FF;color:#4F46E5;border:1px solid #E0E7FF"><i class="fas fa-building mr-1"></i>${esc(f.code)} - ${esc(f.name)}</span>`:'<span class="badge badge-gray text-xs mt-1" style="background:#F3F4F6;color:#4B5563;border:1px solid #E5E7EB"><i class="fas fa-globe mr-1"></i>Global / Todas</span>';let y="";return t.is_consignment&&(t.consignment_type==="INBOUND"?y='<span class="badge text-xs mt-1" style="background:#ECFDF5;color:#059669;border:1px solid #A7F3D0"><i class="fas fa-handshake mr-1"></i>Consignación Proveedor</span>':t.consignment_type==="OUTBOUND"&&(y='<span class="badge text-xs mt-1" style="background:#F5F3FF;color:#7C3AED;border:1px solid #DDD6FE"><i class="fas fa-truck-ramp-box mr-1"></i>Consignación Cliente</span>')),`<div class="bg-white rounded-2xl border p-4 flex flex-col justify-between" style="border-color:#F0F0F0">
    <div>
      <div class="flex items-start justify-between mb-2">
        <div>
          <p class="font-mono text-xs font-semibold mb-1" style="color:#7C3AED">${esc(t.code)}</p>
          <h4 class="font-bold text-sm" style="color:#0D2137">${esc(t.name)}</h4>
        </div>
        ${t.active?'<span class="badge badge-green">Activa</span>':'<span class="badge badge-gray">Inactiva</span>'}
      </div>
      <div class="mb-3 flex flex-wrap gap-1">${o} ${y}</div>
      ${t.address?`<p class="text-xs mb-2" style="color:#6B7280"><i class="fas fa-location-dot mr-1"></i>${esc(t.address)}</p>`:""}
      ${t.notes?`<p class="text-xs mb-2" style="color:#9CA3AF">${esc(t.notes)}</p>`:""}
    </div>
    ${can("canWrite")?`<div class="flex gap-2 mt-3 pt-2 border-t border-[#FAFAFA]">
      <button class="btn btn-outline btn-sm flex-1 btn-edit-wh" data-id="${esc(t.id)}"><i class="fas fa-pen"></i> Editar</button>
      <button class="btn btn-outline btn-sm btn-toggle-wh" data-id="${esc(t.id)}" title="${t.active?"Desactivar":"Activar"}">
        <i class="fas ${t.active?"fa-toggle-on":"fa-toggle-off"}"></i></button>
    </div>`:""}
  </div>`}async function ht(t=null,i=null){var s,l,m;let f=[],o=[];try{[f,o]=await Promise.all([pb.listAll("branches",{filter:"active=true",ignoreBranch:!0}).catch(()=>[]),pb.listAll("third_parties",{filter:"active=true"}).catch(()=>[])])}catch(p){console.warn("Error al cargar datos:",p)}const y=o.filter(p=>p.type==="PROVEEDOR"),e=o.filter(p=>p.type==="CLIENTE"||p.type==="EMPLEADO"),c='<option value="">— Ninguna (Global) —</option>'+f.map(p=>`<option value="${esc(p.id)}"${(t==null?void 0:t.branch_id)===p.id?" selected":""}>${esc(p.code)} - ${esc(p.name)}</option>`).join("");openModal(t?`Editar bodega — ${esc(t.code)}`:"Nueva Bodega",`<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="form-group">
        <label class="form-label">Código <span style="color:#EF4444">*</span></label>
        <input id="wf-code" class="form-input font-mono" value="${esc((t==null?void 0:t.code)||"")}" placeholder="BG-01" oninput="this.value=this.value.toUpperCase()" style="text-transform:uppercase">
      </div>
      <div class="form-group">
        <label class="form-label">Nombre <span style="color:#EF4444">*</span></label>
        <input id="wf-name" class="form-input" value="${esc((t==null?void 0:t.name)||"")}" placeholder="Bodega principal">
      </div>
      <div class="form-group md:col-span-2">
        <label class="form-label">Sucursal <span style="font-size:11px;color:#9CA3AF;font-weight:400">— opcional</span></label>
        <select id="wf-branch" class="form-input">
          ${c}
        </select>
      </div>
      <div class="form-group md:col-span-2">
        <label class="form-label">Dirección</label>
        <input id="wf-address" class="form-input" value="${esc((t==null?void 0:t.address)||"")}" placeholder="Cra. 1 #23-45, Bogotá">
      </div>
      <div class="form-group md:col-span-2">
        <label class="form-label">Notas</label>
        <textarea id="wf-notes" class="form-input" rows="2" placeholder="Descripción u observaciones">${esc((t==null?void 0:t.notes)||"")}</textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Activa</label>
        <select id="wf-active" class="form-input">
          <option value="true"  ${(t==null?void 0:t.active)!==!1?"selected":""}>Sí</option>
          <option value="false" ${(t==null?void 0:t.active)===!1?"selected":""}>No</option>
        </select>
      </div>

      <!-- Consignment Fields -->
      <div class="form-group md:col-span-2 border-t pt-3 mt-2" style="border-color:#F0F0F0">
        <label class="inline-flex items-center gap-2 cursor-pointer font-semibold text-gray-700">
          <input type="checkbox" id="wf-is-consignment" class="rounded text-violet-600 focus:ring-violet-500" ${t!=null&&t.is_consignment?"checked":""}>
          <span>¿Es bodega de consignación?</span>
        </label>
      </div>
      <div class="form-group" id="wf-cons-type-group" style="display:none;">
        <label class="form-label text-xs">Tipo de Consignación</label>
        <select id="wf-consignment-type" class="form-input text-xs">
          <option value="">— Seleccionar Tipo —</option>
          <option value="INBOUND" ${(t==null?void 0:t.consignment_type)==="INBOUND"?"selected":""}>Inbound (Recibido de Proveedor)</option>
          <option value="OUTBOUND" ${(t==null?void 0:t.consignment_type)==="OUTBOUND"?"selected":""}>Outbound (Entregado a Cliente)</option>
        </select>
      </div>
      <div class="form-group" id="wf-cons-party-group" style="display:none;">
        <label class="form-label text-xs" id="wf-cons-party-label">Tercero Relacionado</label>
        <select id="wf-linked-party" class="form-input text-xs">
          <option value="">— Seleccionar Tercero —</option>
        </select>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary" id="btn-save-wh"><i class="fas fa-floppy-disk"></i> Guardar</button>`,!1);const a=()=>{var v;const p=(v=document.getElementById("wf-is-consignment"))==null?void 0:v.checked,x=document.getElementById("wf-cons-type-group"),b=document.getElementById("wf-cons-party-group");x&&(x.style.display=p?"block":"none"),b&&(b.style.display=p?"block":"none")},n=()=>{var v;const p=(v=document.getElementById("wf-consignment-type"))==null?void 0:v.value,x=document.getElementById("wf-linked-party"),b=document.getElementById("wf-cons-party-label");x&&(x.innerHTML='<option value="">— Seleccionar Tercero —</option>',p==="INBOUND"?(b&&(b.textContent="Proveedor"),y.forEach(w=>{x.innerHTML+=`<option value="${esc(w.id)}" ${(t==null?void 0:t.linked_third_party_id)===w.id?"selected":""}>${esc(w.name)}</option>`})):p==="OUTBOUND"&&(b&&(b.textContent="Cliente / Vendedor"),e.forEach(w=>{x.innerHTML+=`<option value="${esc(w.id)}" ${(t==null?void 0:t.linked_third_party_id)===w.id?"selected":""}>${esc(w.name)}</option>`})))};(s=document.getElementById("wf-is-consignment"))==null||s.addEventListener("change",()=>{a(),n()}),(l=document.getElementById("wf-consignment-type"))==null||l.addEventListener("change",n),a(),n(),(m=document.getElementById("btn-save-wh"))==null||m.addEventListener("click",async()=>{var x;const p=document.getElementById("btn-save-wh");p&&(p.disabled=!0,p.innerHTML='<i class="fas fa-spinner fa-spin"></i> Guardando...');try{const b=getInputVal("wf-code").trim().toUpperCase(),v=getInputVal("wf-name").trim();if(!b)return showToast("El código es obligatorio","warning");if(!v)return showToast("El nombre es obligatorio","warning");if(!(t!=null&&t.id)&&(await pb.list("warehouses",{filter:`code="${pb.escapeFilterValue(b)}"`,perPage:1})).items.length)return showToast(`Ya existe una bodega con el código ${b}`,"warning");const w=((x=document.getElementById("wf-is-consignment"))==null?void 0:x.checked)||!1,u={code:b,name:v,address:getInputVal("wf-address").trim(),notes:getInputVal("wf-notes").trim(),active:getSelectVal("wf-active")==="true",branch_id:getSelectVal("wf-branch")||null,is_consignment:w,consignment_type:w&&getSelectVal("wf-consignment-type")||null,linked_third_party_id:w&&getSelectVal("wf-linked-party")||null};if(t!=null&&t.id)await pb.update("warehouses",t.id,u),await API.logAudit("UPDATE","Bodega",t.id,`${b} — ${v}`);else{const A=await pb.create("warehouses",u);await API.logAudit("CREATE","Bodega",A.id,`${b} — ${v}`)}showToast("Bodega guardada","success"),closeModal(),i&&i()}catch(b){showToast(b.message||"No se pudo guardar","error")}finally{p&&(p.disabled=!1,p.innerHTML='<i class="fas fa-floppy-disk"></i> Guardar')}})}function ot(t,i,f,o,y){return`
    <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${t}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${o};background:${y}">
          <i class="${f}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950">${i}</p>
    </div>
  `}async function Mt(t,i={}){var f,o,y;t.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando filtros...</div>';try{const[e,c]=await Promise.all([API.getProducts({activeOnly:!1}),i.warehouses?Promise.resolve(i.warehouses):API.getWarehouses(!1)]),a=e.filter(v=>v.type==="BIEN");t.innerHTML=`
      <div class="bg-white rounded-2xl border p-4 mb-4" style="border-color:#F0F0F0">
        <h4 class="text-sm font-bold mb-3" style="color:#0D2137"><i class="fas fa-filter mr-2" style="color:#7C3AED"></i>Consultar Kardex de Referencia</h4>
        <div class="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
          <div class="form-group md:col-span-2 relative">
            <label class="form-label font-bold text-xs">Producto / Referencia <span style="color:#EF4444">*</span></label>
            <input type="hidden" id="kd-prod" value="">
            <input type="text" id="kd-prod-search" class="form-input w-full text-xs" placeholder="🔍 Escribe para buscar por código o nombre..." autocomplete="off">
            <div id="kd-prod-results" class="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg overflow-y-auto max-h-60 z-50" style="display:none"></div>
          </div>
          <div class="form-group">
            <label class="form-label font-bold text-xs">Bodega <span style="color:#EF4444">*</span></label>
            <select id="kd-wh" class="form-input w-full text-xs">
              <option value="">— Seleccione Bodega —</option>
              ${c.map(v=>`<option value="${esc(v.id)}">${esc(v.name)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label font-bold text-xs">Desde</label>
            <input id="kd-date-start" type="date" class="form-input w-full text-xs">
          </div>
          <div class="form-group">
            <label class="form-label font-bold text-xs">Hasta</label>
            <input id="kd-date-end" type="date" class="form-input w-full text-xs">
          </div>
          <div class="flex gap-2 md:col-span-5 justify-end mt-2">
            <button class="btn btn-outline py-2 text-xs" id="kd-btn-clear" title="Limpiar Filtros"><i class="fas fa-eraser mr-1"></i>Limpiar</button>
            <button class="btn btn-primary py-2 text-xs px-6" id="kd-btn-search"><i class="fas fa-magnifying-glass mr-1"></i>Consultar</button>
            <button class="btn btn-outline py-2" id="kd-btn-excel" disabled title="Exportar a Excel"><i class="fas fa-file-excel text-[#059669]"></i></button>
          </div>
        </div>
      </div>

      <div id="kardex-results-container">
        <div class="p-8 text-center bg-white rounded-2xl border" style="border-color:#F0F0F0; color:#9CA3AF">
          <i class="fas fa-table mr-2" style="font-size:24px"></i>
          <p class="mt-2 text-sm">Selecciona un producto y una bodega para consultar los movimientos del Kardex.</p>
        </div>
      </div>
    `,(()=>{const v=document.getElementById("kd-prod-search"),w=document.getElementById("kd-prod"),u=document.getElementById("kd-prod-results");if(!v||!w||!u)return;let A=-1,g=[];const I=C=>{if(g=C,!C.length){u.innerHTML='<div class="p-3 text-xs text-gray-400 text-center"><i class="fas fa-box-open mr-1"></i>Sin resultados</div>';return}u.innerHTML=C.map((h,N)=>`
          <button type="button"
            class="w-full text-left px-3 py-2 text-xs hover:bg-blue-50 border-none bg-white cursor-pointer block text-gray-800 transition-colors kd-prod-row"
            style="border-bottom:1px solid #F3F4F6; text-align:left;"
            data-index="${N}">
            <div class="flex items-center gap-2">
              <span class="font-mono text-[10px] text-blue-700 bg-blue-50 px-1 py-0.5 rounded font-semibold">[${esc(h.code)}]</span>
              <span class="font-semibold truncate">${esc(h.name)}</span>
            </div>
          </button>
        `).join(""),A=-1,u.querySelectorAll(".kd-prod-row").forEach(h=>{h.addEventListener("click",N=>{N.preventDefault(),N.stopPropagation();const k=parseInt(h.getAttribute("data-index")||"0");r(g[k])})})},r=C=>{v.value=`${C.code} — ${C.name}`,w.value=C.id,u.style.display="none",A=-1},E=C=>{const h=u.querySelectorAll(".kd-prod-row");h.forEach(N=>{N.style.background=""}),C>=0&&C<h.length&&(h[C].style.background="#EEF4FF",h[C].scrollIntoView({block:"nearest"}))};v.addEventListener("input",()=>{const C=v.value.trim().toLowerCase();if(!C){w.value="",u.style.display="none";return}const h=a.filter(N=>`${N.name} ${N.code}`.toLowerCase().includes(C)).slice(0,30);I(h),u.style.display="block"}),v.addEventListener("focus",()=>{const C=v.value.trim().toLowerCase();if(C){const h=a.filter(N=>`${N.name} ${N.code}`.toLowerCase().includes(C)).slice(0,30);I(h),u.style.display="block"}}),document.addEventListener("click",C=>{C.target!==v&&C.target!==u&&!u.contains(C.target)&&(u.style.display="none")}),v.addEventListener("keydown",C=>{if(u.style.display==="none")return;const h=u.querySelectorAll(".kd-prod-row");h.length&&(C.key==="ArrowDown"?(C.preventDefault(),A=(A+1)%h.length,E(A)):C.key==="ArrowUp"?(C.preventDefault(),A=(A-1+h.length)%h.length,E(A)):C.key==="Enter"?(C.preventDefault(),A>=0&&A<g.length&&r(g[A])):C.key==="Escape"&&(u.style.display="none",v.blur()))})})();let s=[],l="",m="";const p=async()=>{var E,C,h;const v=getSelectVal("kd-prod"),w=getSelectVal("kd-wh"),u=getInputVal("kd-date-start"),A=getInputVal("kd-date-end");if(!v)return showToast("Selecciona un producto.","warning");if(!w)return showToast("Selecciona una bodega.","warning");const g=document.getElementById("kd-btn-search"),I=document.getElementById("kd-btn-excel"),r=document.getElementById("kardex-results-container");g&&(g.disabled=!0,g.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Consultando...'),I&&(I.disabled=!0),r&&(r.innerHTML='<div class="p-8 text-center bg-white rounded-2xl border" style="border-color:#F0F0F0; color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando movimientos...</div>');try{const N=a.find(T=>T.id===v),k=c.find(T=>T.id===w);l=N?`${N.code} - ${N.name}`:"Producto",m=k?k.name:"Bodega";let B="GLOBAL";try{const T=await API.getSetting("inventory_settings_v1");if(T){const R=JSON.parse(T);R.costing_scope&&(B=R.costing_scope)}}catch{}let j=`product_id="${window.pb.escapeFilterValue(v)}" && movement_id.status="applied"`;A&&(j+=` && movement_id.date <= "${A}"`);const S=await window.pb.listAll("inventory_movement_lines",{filter:j,expand:"movement_id,movement_id.warehouse_id,movement_id.dest_warehouse_id,movement_id.third_party_id"}),O={ENTRADA:1,AJUSTE_POSITIVO:1,TRASLADO:2,SALIDA:3,AJUSTE_NEGATIVO:3};S.sort((T,R)=>{var G,K;const U=(G=T.expand)==null?void 0:G.movement_id,H=(K=R.expand)==null?void 0:K.movement_id,J=(U==null?void 0:U.date)||"",W=(H==null?void 0:H.date)||"";if(J!==W)return J.localeCompare(W);const X=O[U==null?void 0:U.mov_type]||4,q=O[H==null?void 0:H.mov_type]||4;if(X!==q)return X-q;const V=(U==null?void 0:U.number)||"",z=(H==null?void 0:H.number)||"";return V!==z?V.localeCompare(z):(T.line_order||0)-(R.line_order||0)});let D=0,F=Number((N==null?void 0:N.cost_price)||0);const L={},d=T=>(L[T]||(L[T]={qty:0,avgCost:Number((N==null?void 0:N.cost_price)||0)}),L[T]);let _=0,P=0;const M=[];for(const T of S){const R=(E=T.expand)==null?void 0:E.movement_id;if(!R)continue;const U=R.mov_type,H=R.warehouse_id,J=R.dest_warehouse_id,W=R.date||"",X=Number(T.qty||0),q=Number(T.unit_cost||0);if(U==="ENTRADA"||U==="AJUSTE_POSITIVO"){const st=D,lt=F;D+=X,D>0&&q>0?F=Math.round((Math.max(0,st)*lt+X*q)/D*100)/100:q>0&&(F=q)}else(U==="SALIDA"||U==="AJUSTE_NEGATIVO")&&(D-=X);const V=d(H),z=B==="GLOBAL"?F:V.avgCost>0?V.avgCost:q>0?q:Number((N==null?void 0:N.cost_price)||0);if(U==="ENTRADA"||U==="AJUSTE_POSITIVO"){const st=V.qty,lt=V.avgCost;V.qty+=X,B==="GLOBAL"?V.avgCost=F:V.qty>0&&q>0?V.avgCost=Math.round((st*lt+X*q)/V.qty*100)/100:q>0&&(V.avgCost=q)}else if(U==="SALIDA"||U==="AJUSTE_NEGATIVO")V.qty-=X,B==="GLOBAL"&&(V.avgCost=F);else if(U==="TRASLADO"&&(V.qty-=X,J)){const st=d(J),lt=st.qty,yt=st.avgCost;st.qty+=X,B==="GLOBAL"?(V.avgCost=F,st.avgCost=F):st.qty>0&&z>0?st.avgCost=Math.round((lt*yt+X*z)/st.qty*100)/100:z>0&&(st.avgCost=z)}if(!(U==="TRASLADO"?H===w||J===w:H===w))continue;let K=!1,Q=!1,tt=0,Z=0;U==="TRASLADO"?J===w?(K=!0,tt=B==="GLOBAL"?F:z):H===w&&(Q=!0,Z=B==="GLOBAL"?F:z):U==="ENTRADA"||U==="AJUSTE_POSITIVO"?(K=!0,tt=q):(U==="SALIDA"||U==="AJUSTE_NEGATIVO")&&(Q=!0,Z=B==="GLOBAL"?F:V.avgCost);const et=d(w),it=B==="GLOBAL"?F:et.avgCost,rt=et.qty;if(u&&W<u)_=rt,P=it;else{const st=((h=(C=R.expand)==null?void 0:C.third_party_id)==null?void 0:h.name)||"—",lt=K?X:0,yt=lt*tt,Et=Q?X:0,Ot=Et*Z,qt=rt*it;M.push({date:W,docNumber:R.number,movType:R.mov_type,notes:T.notes||R.notes||"",partner:st,qtyIn:lt,costIn:tt,totalIn:yt,qtyOut:Et,costOut:Z,totalOut:Ot,qtyBal:rt,costBal:it,totalBal:qt,txId:R.tx_id||"",movId:R.id})}}s=[],u&&s.push({date:u,docNumber:"SALDO INICIAL",movType:"—",notes:`Saldo acumulado antes del ${u}`,partner:"—",qtyIn:0,costIn:0,totalIn:0,qtyOut:0,costOut:0,totalOut:0,qtyBal:_,costBal:P,totalBal:_*P,isInitial:!0}),s.push(...M),r&&(s.length===0||s.length===1&&s[0].isInitial&&s[0].qtyBal===0?r.innerHTML=`
              <div class="p-8 text-center bg-white rounded-2xl border" style="border-color:#F0F0F0; color:#9CA3AF">
                <i class="fas fa-circle-exclamation mr-2" style="font-size:24px; color:#C46516"></i>
                <p class="mt-2 text-sm">No se encontraron movimientos registrados para este producto en la bodega y rango de fechas seleccionados.</p>
              </div>
            `:(r.innerHTML=`
              <div class="bg-white rounded-2xl border overflow-hidden shadow-sm" style="border-color:#F0F0F0">
                <div class="overflow-x-auto">
                  <table class="data-table text-xs w-full" id="kardex-table" style="min-width:1100px">
                    <thead>
                      <tr class="bg-gray-50 border-b font-bold" style="border-color:#E5E7EB">
                        <th colspan="5" class="border-r py-2.5 text-center text-gray-700" style="border-color:#E5E7EB">Datos del Documento</th>
                        <th colspan="3" class="border-r text-center bg-green-50/50" style="border-color:#E5E7EB; color:#047857">Entradas</th>
                        <th colspan="3" class="border-r text-center bg-red-50/50" style="border-color:#E5E7EB; color:#B91C1C">Salidas</th>
                        <th colspan="3" class="text-center bg-blue-50/50" style="color:#1D4ED8">Saldos</th>
                      </tr>
                      <tr class="bg-gray-100/50 font-bold border-b text-gray-600" style="border-color:#E5E7EB">
                        <th class="py-2">Fecha</th>
                        <th>Documento</th>
                        <th>Tipo</th>
                        <th>Tercero</th>
                        <th class="border-r" style="border-color:#E5E7EB">Detalle / Notas</th>
                        
                        <th class="text-right bg-green-50/20" style="color:#047857">Cant.</th>
                        <th class="text-right bg-green-50/20" style="color:#047857">Costo U.</th>
                        <th class="text-right border-r bg-green-50/20" style="border-color:#E5E7EB; color:#047857">Total</th>
                        
                        <th class="text-right bg-red-50/20" style="color:#B91C1C">Cant.</th>
                        <th class="text-right bg-red-50/20" style="color:#B91C1C">Costo U.</th>
                        <th class="text-right border-r bg-red-50/20" style="border-color:#E5E7EB; color:#B91C1C">Total</th>
                        
                        <th class="text-right bg-blue-50/20" style="color:#1D4ED8">Cant.</th>
                        <th class="text-right bg-blue-50/20" style="color:#1D4ED8">Costo Prom.</th>
                        <th class="text-right bg-blue-50/20" style="color:#1D4ED8">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${s.map(T=>`
                        <tr class="hover:bg-gray-50 border-b ${T.isInitial?"bg-blue-50/20 font-semibold":""}" style="border-color:#F3F4F6">
                          <td class="py-2">${esc(T.date)}</td>
                          <td class="font-mono font-semibold">
                            ${T.movId?`
                              <a href="#" onclick="event.preventDefault(); window.viewMovDetail('${esc(T.movId)}');" 
                                 class="hover:text-blue-800 hover:underline inline-flex items-center gap-1" 
                                 style="color:#7C3AED; font-weight:700;"
                                 title="Ver detalle del movimiento de inventario">
                                <i class="fas fa-box text-[10px] opacity-75"></i>
                                ${esc(T.docNumber)}
                              </a>
                            `:esc(T.docNumber)}
                            ${T.txId?`
                              <a href="#" onclick="event.preventDefault(); event.stopPropagation(); window.openAuxTxDetailInReport('${esc(T.txId)}');"
                                 class="ml-1.5 px-1.5 py-0.5 rounded text-[9px] bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold border border-purple-200 inline-flex items-center gap-1"
                                 style="text-decoration:none;"
                                 title="Ver comprobante contable">
                                <i class="fas fa-book text-[9px]"></i>
                                Comp.
                              </a>
                            `:""}
                          </td>
                          <td><span class="text-[10px] font-bold uppercase">${esc(T.movType)}</span></td>
                          <td>${esc(T.partner)}</td>
                          <td class="border-r text-gray-500 max-w-xs truncate" style="border-color:#E5E7EB" title="${esc(T.notes)}">${esc(T.notes)}</td>
                          
                          <td class="text-right font-semibold text-green-700 bg-green-50/30">${T.isInitial?"—":T.qtyIn?fmtN(T.qtyIn):"—"}</td>
                          <td class="text-right text-green-700 bg-green-50/30">${T.isInitial?"—":T.qtyIn?fmt(T.costIn):"—"}</td>
                          <td class="text-right border-r font-semibold text-green-700 bg-green-50/30" style="border-color:#E5E7EB">${T.isInitial?"—":T.qtyIn?fmt(T.totalIn):"—"}</td>
                          
                          <td class="text-right font-semibold text-red-700 bg-red-50/30">${T.isInitial?"—":T.qtyOut?fmtN(T.qtyOut):"—"}</td>
                          <td class="text-right text-red-700 bg-red-50/30">${T.isInitial?"—":T.qtyOut?fmt(T.costOut):"—"}</td>
                          <td class="text-right border-r font-semibold text-red-700 bg-red-50/30" style="border-color:#E5E7EB">${T.isInitial?"—":T.qtyOut?fmt(T.totalOut):"—"}</td>
                          
                          <td class="text-right font-bold text-blue-800 bg-blue-50/30">${fmtN(T.qtyBal)}</td>
                          <td class="text-right text-blue-800 bg-blue-50/30">${fmt(T.costBal)}</td>
                          <td class="text-right font-bold text-blue-800 bg-blue-50/30">${fmt(T.totalBal)}</td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>
              </div>
            `,I&&(I.disabled=!1)))}catch(N){showToast(N.message,"error"),r&&(r.innerHTML=`<div class="p-8 text-center bg-white rounded-2xl border" style="border-color:#F0F0F0; color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>Error: ${esc(N.message)}</div>`)}finally{g&&(g.disabled=!1,g.innerHTML='<i class="fas fa-magnifying-glass mr-1"></i>Consultar')}},x=()=>{const v=document.getElementById("kd-prod"),w=document.getElementById("kd-prod-search"),u=document.getElementById("kd-wh"),A=document.getElementById("kd-date-start"),g=document.getElementById("kd-date-end");v&&(v.value=""),w&&(w.value=""),u&&(u.value=""),A&&(A.value=""),g&&(g.value=""),s=[];const I=document.getElementById("kardex-results-container");I&&(I.innerHTML=`
          <div class="p-8 text-center bg-white rounded-2xl border" style="border-color:#F0F0F0; color:#9CA3AF">
            <i class="fas fa-table mr-2" style="font-size:24px"></i>
            <p class="mt-2 text-sm">Selecciona un producto y una bodega para consultar los movimientos del Kardex.</p>
          </div>
        `);const r=document.getElementById("kd-btn-excel");r&&(r.disabled=!0)},b=()=>{if(!s.length)return;const v=s.map(g=>({Fecha:g.date,Documento:g.docNumber,Tipo:g.movType,Tercero:g.partner,Notas:g.notes,"Entradas Cant.":g.isInitial?"—":g.qtyIn||0,"Entradas Costo Unit.":g.isInitial?"—":g.costIn||0,"Entradas Costo Total":g.isInitial?"—":g.totalIn||0,"Salidas Cant.":g.isInitial?"—":g.qtyOut||0,"Salidas Costo Unit.":g.isInitial?"—":g.costOut||0,"Salidas Costo Total":g.isInitial?"—":g.totalOut||0,"Saldo Cant.":g.qtyBal,"Saldo Costo Prom.":g.costBal,"Saldo Costo Total":g.totalBal})),w=[{key:"Fecha",label:"Fecha"},{key:"Documento",label:"Documento"},{key:"Tipo",label:"Tipo Movimiento"},{key:"Tercero",label:"Tercero / Cliente / Prov"},{key:"Notas",label:"Notas"},{key:"Entradas Cant.",label:"Entradas Cant."},{key:"Entradas Costo Unit.",label:"Entradas Costo Unit."},{key:"Entradas Costo Total",label:"Entradas Costo Total"},{key:"Salidas Cant.",label:"Salidas Cant."},{key:"Salidas Costo Unit.",label:"Salidas Costo Unit."},{key:"Salidas Costo Total",label:"Salidas Costo Total"},{key:"Saldo Cant.",label:"Saldo Cant. Saldo"},{key:"Saldo Costo Prom.",label:"Saldo Costo Prom."},{key:"Saldo Costo Total",label:"Saldo Costo Total"}],A=`Kardex_${l.replace(/[^a-zA-Z0-9]/g,"_")}_${m.replace(/\s+/g,"_")}`;window.exportToExcel(v,w,A),showToast("Kardex exportado a Excel.","success")};(f=$("#kd-btn-search"))==null||f.addEventListener("click",p),(o=$("#kd-btn-clear"))==null||o.addEventListener("click",x),(y=$("#kd-btn-excel"))==null||y.addEventListener("click",b)}catch(e){t.innerHTML=`<div class="p-6 text-center" style="color:#EF4444">${esc(e.message)}</div>`}}window.renderStockTab=bt;window.filterStockTable=At;window.openWarehouseForm=ht;window.renderBodegasTab=mt;window.renderMovimientosTab=Tt;window.applyMovement=Bt;window.renderStockRows=Ct;window.voidMovement=Pt;window.whCard=Dt;window.invKpi=ot;window.INV_STATUS_META=xt;window.openMovForm=ft;window.renderInventario=nt;window.renderMovRows=St;window.viewMovDetail=Nt;window.printInventoryMovement=Lt;window._renderInvPage=wt;window.INV_MOV_TYPES=pt;window.renderKardexTab=Mt;async function Jt(t){const i=document.getElementById("toma-products-body");if(i){if(!t){i.innerHTML='<tr><td colspan="5" class="text-center py-10 text-gray-400"><i class="fas fa-warehouse text-2xl mb-2"></i><p>Selecciona una bodega para listar las existencias.</p></td></tr>';return}i.innerHTML='<tr><td colspan="5" class="text-center py-10 text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando existencias a la fecha de corte...</td></tr>';try{const f=document.getElementById("toma-date"),o=((f==null?void 0:f.value)||todayStr()).slice(0,10),y=o===todayStr();let e=[];y?e=await API.getInventoryStock({warehouseId:t}):e=await API.getInventoryStockAsOf({asOfDate:o,warehouseId:t});const c=new Map(e.filter(n=>!n.warehouse_id||n.warehouse_id===t).map(n=>[n.product_id,n])),a=window._tomaProducts||[];if(!a.length){i.innerHTML='<tr><td colspan="5" class="text-center py-10 text-gray-400">No hay productos tipo BIEN registrados.</td></tr>';return}i.innerHTML=a.map(n=>{const s=c.get(n.id)||{qty_on_hand:0,avg_cost:Number(n.cost_price||0)},l=Number(s.qty_on_hand||0),m=Number(s.avg_cost||n.cost_price||0);return`
        <tr class="toma-prod-row hover:bg-gray-50 border-b border-gray-100" data-code="${esc(n.code)}" data-name="${esc(n.name)}">
          <td class="p-2 font-mono text-xs text-blue-800 font-semibold">${esc(n.code)}</td>
          <td class="p-2 text-sm">${esc(n.name)}</td>
          <td class="p-2 text-xs text-gray-500">${esc(n.unit||"—")}</td>
          <td class="p-2 text-right font-semibold text-gray-700" id="toma-sys-${n.id}">${fmtN(l)}</td>
          <td class="p-2 text-right">
            <input type="number" step="0.0001" 
              class="form-input text-right w-24 py-1 text-xs toma-phys-input" 
              id="toma-phys-${n.id}" 
              data-prodid="${n.id}" 
              data-sys="${l}" 
              data-avgcost="${m}" 
              data-lastcost="${n.cost_price||0}"
              placeholder="Sin contar">
          </td>
        </tr>
      `}).join("")}catch(f){i.innerHTML=`<tr><td colspan="5" class="text-center py-10 text-red-500">Error al cargar existencias: ${esc(f.message)}</td></tr>`}}}async function Qt(){const t=getSelectVal("toma-wh");if(!t){showToast("Selecciona primero la bodega para generar la plantilla.","warning");return}const i=document.getElementById("toma-wh"),f=i.options[i.selectedIndex].text,o=(getInputVal("toma-date")||todayStr()).slice(0,10),y=o===todayStr(),e=window.XLSX;if(!e){showToast("La librería XLSX no está cargada.","error");return}try{let c=[];y?c=await API.getInventoryStock({warehouseId:t}):c=await API.getInventoryStockAsOf({asOfDate:o,warehouseId:t});const a=new Map(c.filter(p=>!p.warehouse_id||p.warehouse_id===t).map(p=>[p.product_id,p])),n=window._tomaProducts||[];if(!n.length){showToast("No hay productos tipo BIEN registrados para exportar.","warning");return}const s=n.map(p=>{const x=a.get(p.id)||{qty_on_hand:0},b=Number(x.qty_on_hand||0);return{Código:p.code||"",Producto:p.name||"",Unidad:p.unit||"","Stock Sistema":b,"Cantidad Física":""}}),l=e.utils.json_to_sheet(s),m=e.utils.book_new();e.utils.book_append_sheet(m,l,"Toma Física"),e.writeFile(m,`Plantilla_Toma_Fisica_${f.replaceAll(" ","_")}_${o}.xlsx`),showToast("Plantilla descargada con éxito.","success")}catch(c){showToast(`Error al generar plantilla: ${c.message}`,"error")}}async function Kt(t){const i=window.XLSX;if(!i){showToast("La librería XLSX no está cargada.","error");return}if(!getSelectVal("toma-wh")){showToast("Por favor, selecciona primero la Bodega a Ajustar antes de importar el conteo.","warning");return}try{const o=await t.arrayBuffer(),y=i.read(o,{type:"array"}),e=y.SheetNames[0],c=y.Sheets[e],a=i.utils.sheet_to_json(c,{defval:""});if(!a||a.length===0){showToast("El archivo Excel está vacío o no es válido.","warning");return}let n="",s="";const l=a[0],m=Object.keys(l);for(const u of m){const A=u.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();["codigo","code","ref","referencia"].includes(A)&&(n=u),["cantidad fisica","cantidad","qty","cant","cant. fisica","fisico","conteo"].includes(A)&&(s=u)}if(n||(n=m[0]),!s){for(const u of m){const A=u.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();if(A.includes("cant")||A.includes("fisic")||A.includes("conteo")||A.includes("real")){s=u;break}}!s&&m.length>1&&(s=m[m.length-1])}if(!n||!s||n===s){showToast("No se pudieron identificar las columnas de Código y Cantidad Física en el Excel.","error");return}const p=window._tomaProducts||[],x=new Map(p.map(u=>[String(u.code).trim().toLowerCase(),u]));let b=0,v=[],w=0;for(const u of a){const A=String(u[n]||"").trim();if(!A)continue;const g=A.toLowerCase(),I=x.get(g);if(!I){v.push(A);continue}const r=u[s];if(r==null||String(r).trim()==="")continue;const E=parseFloat(r);if(isNaN(E)||E<0){w++;continue}const C=document.getElementById(`toma-phys-${I.id}`);C&&(C.value=E.toString(),b++)}if(b>0?showToast(`Éxito: Se cargaron ${b} cantidades del Excel.`,"success"):showToast("No se actualizó ningún producto. Verifica los códigos y cantidades en el archivo.","warning"),v.length>0){const A=v.slice(0,5).join(", "),g=v.length>5?` y ${v.length-5} más`:"";showToast(`Aviso: ${v.length} códigos no existen en bodega (${A}${g}).`,"info")}w>0&&showToast(`Aviso: Se ignoraron ${w} filas con cantidades no válidas.`,"warning")}catch(o){showToast(`Error al importar Excel: ${o.message}`,"error")}}async function Xt(t){var f;const i=(f=t.files)==null?void 0:f[0];i&&(showToast("Procesando archivo Excel...","info"),await Kt(i),t.value="")}async function Yt(){const[t,i,f]=await Promise.all([API.getProducts({activeOnly:!0}),API.getWarehouses(!0),API.getAccounts(!1)]),o=t.filter(a=>a.type==="BIEN");window._tomaProducts=o;const y=f.filter(a=>a.level>=3&&a.active).sort((a,n)=>(a.code||"").localeCompare(n.code||"")),e=`
    <div class="space-y-4" style="font-family:'Segoe UI',sans-serif">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div class="form-group">
          <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Bodega a Ajustar <span class="text-red-500">*</span></label>
          <select id="toma-wh" class="form-input text-xs w-full" onchange="window._updateTomaFisicaSystemStock(this.value)">
            <option value="">— Seleccionar —</option>
            ${i.map(a=>`<option value="${esc(a.id)}">${esc(a.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Fecha de Ajuste <span class="text-red-500">*</span></label>
          <input id="toma-date" type="date" class="form-input text-xs w-full" value="${todayStr()}" onchange="window._updateTomaFisicaSystemStock(getSelectVal('toma-wh'))">
        </div>
        <div class="form-group">
          <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Costo a Utilizar <span class="text-red-500">*</span></label>
          <select id="toma-cost-type" class="form-input text-xs w-full">
            <option value="promedio">Costo Promedio Actual</option>
            <option value="ultimo">Último Costo del Producto</option>
          </select>
        </div>
        <div class="form-group">
          <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Cuenta Contrapartida <span class="text-red-500">*</span></label>
          <select id="toma-acc" class="form-input text-xs w-full">
            <option value="">— Seleccionar Cuenta —</option>
            ${y.map(a=>`<option value="${esc(a.id)}">${esc(a.code)} — ${esc(a.name)}</option>`).join("")}
          </select>
        </div>
      </div>

      <!-- Barra de Acciones (Buscador + Excel) -->
      <div class="flex flex-col sm:flex-row gap-2 items-center justify-between bg-gray-50 p-2.5 rounded-xl border border-gray-200">
        <div class="relative w-full sm:flex-grow">
          <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-400"><i class="fas fa-search text-xs"></i></div>
          <input id="toma-search" class="form-input pl-8 py-1.5 text-xs w-full bg-white border-gray-200" placeholder="Filtrar por código o nombre..." oninput="window._filterTomaFisicaTable(this.value)">
        </div>
        <div class="flex gap-2 w-full sm:w-auto justify-end flex-shrink-0">
          <button class="btn btn-outline py-1.5 px-3 text-xs flex items-center gap-1.5 border-green-200 text-green-700 hover:bg-green-50" onclick="window._downloadTomaFisicaTemplate()">
            <i class="fas fa-file-excel text-green-600"></i> Descargar Plantilla
          </button>
          <label class="btn btn-outline py-1.5 px-3 text-xs flex items-center gap-1.5 cursor-pointer border-blue-200 text-blue-700 hover:bg-blue-50">
            <i class="fas fa-file-import text-blue-600"></i> Cargar Conteo
            <input type="file" id="toma-excel-input" accept=".xlsx,.xls,.csv" class="hidden" onchange="window._handleTomaFisicaExcelUpload(this)">
          </label>
        </div>
      </div>

      <!-- Tabla de Productos -->
      <div class="border border-gray-200 rounded-xl overflow-hidden shadow-inner max-h-[300px] overflow-y-auto">
        <table class="w-full text-xs data-table">
          <thead class="bg-gray-50 sticky top-0 z-10 border-b border-gray-200">
            <tr>
              <th class="p-2 text-left">Código</th>
              <th class="p-2 text-left">Producto</th>
              <th class="p-2 text-left">Unidad</th>
              <th class="p-2 text-right">Stock Sistema</th>
              <th class="p-2 text-right" style="width: 130px">Cant. Física</th>
            </tr>
          </thead>
          <tbody id="toma-products-body">
            <tr>
              <td colspan="5" class="text-center py-10 text-gray-400">
                <i class="fas fa-warehouse text-2xl mb-2"></i>
                <p>Selecciona una bodega para listar las existencias.</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="text-[10px] text-gray-400 italic">* Nota: Los productos con cantidad física vacía ("Sin contar") no sufrirán ningún cambio ni ajuste.</p>
    </div>
  `;openModal("Toma de Inventario Físico y Ajuste Contable",e,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-toma-save" onclick="window._saveTomaFisica()">
      <i class="fas fa-floppy-disk mr-2"></i>Aplicar Ajuste Físico
    </button>
  `,!0)}window._filterTomaFisicaTable=t=>{const i=t.toLowerCase().trim();document.querySelectorAll(".toma-prod-row").forEach(o=>{var c,a;const y=((c=o.dataset.code)==null?void 0:c.toLowerCase())||"",e=((a=o.dataset.name)==null?void 0:a.toLowerCase())||"";!i||y.includes(i)||e.includes(i)?o.style.display="":o.style.display="none"})};async function Zt(){var a;const t=getSelectVal("toma-wh"),i=getInputVal("toma-date"),f=getSelectVal("toma-cost-type"),o=getSelectVal("toma-acc");if(!t)return showToast("Selecciona la bodega a ajustar.","warning");if(!i)return showToast("La fecha es obligatoria.","warning");if(!o)return showToast("Selecciona la cuenta contable de contrapartida.","warning");const y=document.getElementById("toma-wh"),e=((a=y==null?void 0:y.options[y.selectedIndex])==null?void 0:a.text)||"Bodega",c=document.getElementById("btn-toma-save");c&&(c.disabled=!0,c.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Procesando ajuste...');try{const n=at(),s=document.querySelectorAll(".toma-phys-input"),l=[];for(const h of s){const N=h.value.trim();if(N==="")continue;const k=parseFloat(N);if(isNaN(k)||k<0)throw new Error("Las cantidades contadas deben ser números mayores o iguales a 0.");const B=h.dataset.prodid,j=parseFloat(h.dataset.sys||"0"),S=parseFloat(h.dataset.avgcost||"0"),O=parseFloat(h.dataset.lastcost||"0"),D=k-j;if(Math.abs(D)>1e-4){const F=f==="promedio"?S:O;l.push({productId:B,qtyDiff:D,cost:F,systemQty:j,physicalQty:k})}}if(!l.length){showToast("No se detectaron diferencias entre el conteo físico y el stock del sistema.","info"),closeModal();return}const m=window._tomaProducts||[],p=new Map(m.map(h=>[h.id,h]));let x=await n.listAll("transaction_types",{filter:'code="AJ"'});x.length||(x=[await n.create("transaction_types",{code:"AJ",prefix:"AJ",name:"Ajuste de Inventario",description:"Ajustes por toma física de inventario",consecutive:0,active:!0})]);const b=x[0].id,v=[],w=i||window.todayStr(),u=await api.nextConsecutive(b);for(const h of l){const N=p.get(h.productId),k=N==null?void 0:N.inventory_account_id;if(!k)throw new Error(`El producto "${N==null?void 0:N.code} — ${N==null?void 0:N.name}" no tiene configurada una cuenta de inventario.`);const B=Math.round(Math.abs(h.qtyDiff)*h.cost*100)/100;B<=0||(h.qtyDiff>0?(v.push({account_id:k,debit:B,credit:0,description:`Sobrante toma física ${N.code} (${fmtN(h.qtyDiff)} und) - ${e}`,line_order:v.length+1}),v.push({account_id:o,debit:0,credit:B,description:`Ajuste sobrante ${N.code} en ${e}`,line_order:v.length+1})):(v.push({account_id:k,debit:0,credit:B,description:`Faltante toma física ${N.code} (${fmtN(Math.abs(h.qtyDiff))} und) - ${e}`,line_order:v.length+1}),v.push({account_id:o,debit:B,credit:0,description:`Ajuste faltante ${N.code} en ${e}`,line_order:v.length+1})))}if(!v.length)throw new Error("El valor total de los ajustes es de $0. No se requiere registro contable.");const A=localStorage.getItem("active_branch_id"),g=at().currentUser,I=A&&A!=="TODAS"?A:(g==null?void 0:g.default_branch_id)||null,r=await API.createTransaction({tx_type_id:b,number:u,date:i,description:`Ajuste por Toma Física de Inventario en ${e}`,status:"draft",payment_days:0,cross_enabled:!1,branch_id:I||null},v),E=l.filter(h=>h.qtyDiff>0),C=l.filter(h=>h.qtyDiff<0);if(E.length){const h=await API.getNextInventoryMovementNumber(i||w,"AJUSTE_POSITIVO"),N=await n.create("inventory_movements",{number:h,mov_type:"AJUSTE_POSITIVO",date:i,warehouse_id:t,notes:`Ajuste sobrantes toma física (${e}) - Ref Tx ${u}`,status:"draft",tx_id:r.id,branch_id:I||null});for(let k=0;k<E.length;k++){const B=E[k];await n.create("inventory_movement_lines",{movement_id:N.id,product_id:B.productId,qty:B.qtyDiff,unit_cost:B.cost,notes:`Sobrante: contados ${fmtN(B.physicalQty)} vs sistema ${fmtN(B.systemQty)} en ${e}`,line_order:k+1})}await API.applyInventoryMovement(N.id)}if(C.length){const h=await API.getNextInventoryMovementNumber(i||w,"AJUSTE_NEGATIVO"),N=await n.create("inventory_movements",{number:h,mov_type:"AJUSTE_NEGATIVO",date:i,warehouse_id:t,notes:`Ajuste faltantes toma física (${e}) - Ref Tx ${u}`,status:"draft",tx_id:r.id,branch_id:I||null});for(let k=0;k<C.length;k++){const B=C[k];await n.create("inventory_movement_lines",{movement_id:N.id,product_id:B.productId,qty:Math.abs(B.qtyDiff),unit_cost:B.cost,notes:`Faltante: contados ${fmtN(B.physicalQty)} vs sistema ${fmtN(B.systemQty)} en ${e}`,line_order:k+1})}await API.applyInventoryMovement(N.id)}await n.update("transactions",r.id,{status:"active"}),showToast(`Ajuste contable e inventario aplicados con éxito en ${e}.`,"success"),closeModal(),window.reloadTab?window.reloadTab("inventario-stock"):nt(void 0,"stock")}catch(n){showToast(`Error: ${n.message}`,"error")}finally{c&&(c.disabled=!1,c.innerHTML='<i class="fas fa-floppy-disk mr-2"></i>Aplicar Ajuste Físico')}}window._printReport=async t=>{try{const i=at(),[f,o]=await Promise.all([i.listAll("products",{filter:"active=true",sort:"code"}),API.getWarehouses(!1)]),y=new Map(o.map(c=>[c.id,c.name]));let e=[];if(t==="general"){const c=(getInputVal("rep-gen-date")||todayStr()).slice(0,10),a=c===todayStr(),n=getSelectVal("rep-gen-wh"),s=getSelectVal("rep-gen-cost"),l=getSelectVal("rep-gen-cat"),m=getSelectVal("rep-gen-line");a?e=await API.getInventoryStock():e=await API.getInventoryStockAsOf({asOfDate:c});const p=n?e.filter(r=>r.warehouse_id===n):e,x=new Map;for(const r of p){const E=r.product_id;x.has(E)||x.set(E,{qty:0,costSum:0,costCount:0});const C=x.get(E);C.qty+=Number(r.qty_on_hand||0),Number(r.avg_cost||0)>0&&(C.costSum+=Number(r.avg_cost),C.costCount++)}let b=f;l&&(b=b.filter(r=>r.categoria===l)),m&&(b=b.filter(r=>r.linea===m));let u=`Filtros - ${n?`Bodega: ${y.get(n)||""}`:"Consolidado General"} | Costo: ${s==="promedio"?"Costo Promedio Kardex":"Último Costo del Producto"}`;l&&(u+=` | Categoría: ${l}`),m&&(u+=` | Línea: ${m}`);let A=`
        <h3>${u}</h3>
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Línea</th>
              <th>Unidad</th>
              <th class="text-right">Stock</th>
              <th class="text-right">Costo Unit.</th>
              <th class="text-right">Valor Estimado</th>
            </tr>
          </thead>
          <tbody>
      `,g=0,I=0;for(const r of b){const E=x.get(r.id)||{qty:0,costSum:0,costCount:0};let C=0;s==="promedio"?C=E.costCount>0?E.costSum/E.costCount:Number(r.cost_price||0):C=Number(r.cost_price||0);const h=E.qty*C;g+=E.qty,I+=h,A+=`
          <tr>
            <td style="font-family:monospace">${esc(r.code)}</td>
            <td>${esc(r.name)}</td>
            <td>${esc(r.categoria||"—")}</td>
            <td>${esc(r.linea||"—")}</td>
            <td>${esc(r.unit||"—")}</td>
            <td class="text-right">${fmtN(E.qty)}</td>
            <td class="text-right">${fmt(C)}</td>
            <td class="text-right">${fmt(h)}</td>
          </tr>
        `}A+=`
          </tbody>
          <tfoot>
            <tr style="font-weight:bold;background:#f9f9f9">
              <td colspan="5">TOTALES</td>
              <td class="text-right">${fmtN(g)}</td>
              <td></td>
              <td class="text-right">${fmt(I)}</td>
            </tr>
          </tfoot>
        </table>
      `,ct("Reporte General de Inventarios",A)}else if(t==="comparativo"){e=await API.getInventoryStock();const c=o.filter(s=>s.active),a=new Map;for(const s of e)a.set(`${s.product_id}_${s.warehouse_id}`,Number(s.qty_on_hand||0));let n=`
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Producto</th>
              <th>Unidad</th>
              ${c.map(s=>`<th class="text-right">${esc(s.name)}</th>`).join("")}
              <th class="text-right">Total Existencia</th>
            </tr>
          </thead>
          <tbody>
      `;for(const s of f.filter(l=>l.type==="BIEN")){let l=0;const m=c.map(p=>{const x=a.get(`${s.id}_${p.id}`)||0;return l+=x,`<td class="text-right">${x>0?fmtN(x):"—"}</td>`}).join("");n+=`
          <tr>
            <td style="font-family:monospace">${esc(s.code)}</td>
            <td>${esc(s.name)}</td>
            <td>${esc(s.unit||"—")}</td>
            ${m}
            <td class="text-right" style="font-weight:bold">${fmtN(l)}</td>
          </tr>
        `}n+="</tbody></table>",ct("Reporte Comparativo de Existencias por Bodega",n)}else if(t==="conteo"){e=await API.getInventoryStock();const c=getSelectVal("rep-conteo-wh"),a=document.getElementById("rep-conteo-show-stock").checked,n=document.getElementById("rep-conteo-only-mov-stock").checked,s=e.filter(x=>x.warehouse_id===c),l=new Map(s.map(x=>[x.product_id,x.qty_on_hand]));let m=`
        <h3>Bodega: ${y.get(c)||""}</h3>
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Producto</th>
              <th>Unidad</th>
              ${a?'<th class="text-right">Stock Sistema</th>':""}
              <th style="width:180px">Conteo Físico (Lápiz)</th>
              <th style="width:200px">Observación</th>
            </tr>
          </thead>
          <tbody>
      `,p=f.filter(x=>x.type==="BIEN");n&&(p=p.filter(x=>l.has(x.id)));for(const x of p){const b=l.get(x.id)||0;m+=`
          <tr>
            <td style="font-family:monospace">${esc(x.code)}</td>
            <td>${esc(x.name)}</td>
            <td>${esc(x.unit||"—")}</td>
            ${a?`<td class="text-right">${fmtN(b)}</td>`:""}
            <td style="border-bottom: 1px solid #000; height: 30px;"></td>
            <td style="border-bottom: 1px solid #000;"></td>
          </tr>
        `}m+=`
          </tbody>
        </table>
        <div style="margin-top: 60px; display:flex; justify-content:space-around">
          <div style="border-top:1px solid #000; width: 220px; text-align:center; padding-top: 5px; font-size:11px">Firma Responsable Conteo</div>
          <div style="border-top:1px solid #000; width: 220px; text-align:center; padding-top: 5px; font-size:11px">Firma Revisor / Auditor</div>
        </div>
      `,ct("Listado para Conteo de Inventario Físico",m)}else if(t==="precios"){let c=`
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Producto / Servicio</th>
              <th>Categoría</th>
              <th>Unidad</th>
              <th class="text-right">Precio Base (1)</th>
              <th class="text-right">Precio 2</th>
              <th class="text-right">Precio 3</th>
              <th class="text-right">IVA</th>
            </tr>
          </thead>
          <tbody>
      `;for(const a of f)c+=`
          <tr>
            <td style="font-family:monospace">${esc(a.code)}</td>
            <td>${esc(a.name)}</td>
            <td>${esc(a.categoria||"—")}</td>
            <td>${esc(a.unit||"—")}</td>
            <td class="text-right">${fmt(a.base_price||0)}</td>
            <td class="text-right">${a.precio_venta_2?fmt(a.precio_venta_2):"—"}</td>
            <td class="text-right">${a.precio_venta_3?fmt(a.precio_venta_3):"—"}</td>
            <td class="text-right">${a.iva_rate?a.iva_rate+"%":"Exento"}</td>
          </tr>
        `;c+="</tbody></table>",ct("Lista de Precios Vigente",c)}else if(t==="alertas"){e=await API.getInventoryStock();const c=getSelectVal("rep-alert-wh"),a=getSelectVal("rep-alert-type"),n=c?e.filter(b=>b.warehouse_id===c):e,s=new Map;for(const b of n){const v=b.product_id;s.has(v)||s.set(v,0),s.set(v,s.get(v)+Number(b.qty_on_hand||0))}let m=`Alertas de Stock - ${c?`Bodega: ${y.get(c)||""}`:"Consolidado General (Todas las Bodegas)"}`;a==="bajo_min"?m+=" (Solo Bajo Mínimo)":a==="sobre_max"&&(m+=" (Solo Sobre Máximo)");let p=`
        <h3>${m}</h3>
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Producto</th>
              <th>Unidad</th>
              <th class="text-right">Mínimo</th>
              <th class="text-right">Máximo</th>
              <th class="text-right">Stock Actual</th>
              <th class="text-right">Desviación</th>
              <th>Estado Alerta</th>
            </tr>
          </thead>
          <tbody>
      `,x=0;for(const b of f.filter(v=>v.type==="BIEN")){const v=s.get(b.id)||0,w=b.stock_min!==null&&b.stock_min!==void 0?Number(b.stock_min):null,u=b.stock_max!==null&&b.stock_max!==void 0?Number(b.stock_max):null;let A=!1,g="—",I="",r="";if(v<=0){A=!0,I="Agotado";const E=w!==null?w:0;g=E>0?`Déficit: -${fmtN(E)}`:"—",r="color:#DC2626; font-weight:bold; background-color:#FEF2F2;"}else w!==null&&v<w?(A=!0,I="Bajo Mínimo",g=`Déficit: -${fmtN(w-v)}`,r="color:#C46516; background-color:#FFFBEB;"):u!==null&&v>u&&(A=!0,I="Sobre Máximo",g=`Exceso: +${fmtN(v-u)}`,r="color:#1E40AF; background-color:#EFF6FF;");if(A){if(a==="bajo_min"&&I==="Sobre Máximo"||a==="sobre_max"&&(I==="Bajo Mínimo"||I==="Agotado"))continue;x++,p+=`
            <tr style="${r}">
              <td style="font-family:monospace">${esc(b.code)}</td>
              <td>${esc(b.name)}</td>
              <td>${esc(b.unit||"—")}</td>
              <td class="text-right">${w!==null?fmtN(w):"—"}</td>
              <td class="text-right">${u!==null?fmtN(u):"—"}</td>
              <td class="text-right">${fmtN(v)}</td>
              <td class="text-right">${g}</td>
              <td>${I}</td>
            </tr>
          `}}x===0&&(p+='<tr><td colspan="8" class="text-center" style="padding: 20px; color:#6B7280">No hay desvíos de stock que reportar bajo los criterios seleccionados.</td></tr>'),p+="</tbody></table>",ct("Reporte de Alertas de Stock Mínimo y Máximo",p)}else if(t==="rotacion"){const c=window._lastTurnoverAnalysisData||[];if(!c.length)return showToast("No hay datos de análisis para imprimir. Realice el cálculo primero.","warning");let a=`
        <h3>Filtro Bodega: ${window._lastTurnoverWhName||"Todas"} | Período: ${window._lastTurnoverPeriod||"—"}</h3>
        <table>
          <thead>
            <tr>
              <th>SKU</th>
              <th>Producto</th>
              <th class="text-right">S. Inicial</th>
              <th class="text-right">Entradas</th>
              <th class="text-right">Salidas (Cant. COGS)</th>
              <th class="text-right">S. Final</th>
              <th class="text-right">Costo Prom</th>
              <th class="text-right">Valor COGS</th>
              <th class="text-right">Stock Prom</th>
              <th class="text-right">Valor Stock Prom</th>
              <th class="text-right">Rotación (Veces)</th>
              <th class="text-right">Días Inv. (DSI)</th>
              <th>Recomendación</th>
            </tr>
          </thead>
          <tbody>
      `;for(const n of c)a+=`
          <tr>
            <td style="font-family:monospace">${esc(n.sku)}</td>
            <td>${esc(n.name)}</td>
            <td class="text-right">${fmtN(n.qtyInitial)}</td>
            <td class="text-right">${fmtN(n.qtyIn)}</td>
            <td class="text-right">${fmtN(n.qtyOut)}</td>
            <td class="text-right">${fmtN(n.qtyFinal)}</td>
            <td class="text-right">${fmt(n.cost)}</td>
            <td class="text-right">${fmt(n.valOut)}</td>
            <td class="text-right">${fmtN(n.qtyAvg)}</td>
            <td class="text-right">${fmt(n.valAvg)}</td>
            <td class="text-right">${n.turnoverStr}</td>
            <td class="text-right">${n.dsiStr}</td>
            <td>${esc(n.suggestion)}</td>
          </tr>
        `;a+="</tbody></table>",ct("Análisis de Rotación de Inventarios",a)}}catch(i){showToast(i.message,"error")}};window._exportReport=async t=>{try{const i=at(),[f,o]=await Promise.all([i.listAll("products",{filter:"active=true",sort:"code"}),API.getWarehouses(!1)]),y=new Map(o.map(c=>[c.id,c.name]));let e=[];if(t==="general"){const c=(getInputVal("rep-gen-date")||todayStr()).slice(0,10),a=c===todayStr(),n=getSelectVal("rep-gen-wh"),s=getSelectVal("rep-gen-cost"),l=getSelectVal("rep-gen-cat"),m=getSelectVal("rep-gen-line");a?e=await API.getInventoryStock():e=await API.getInventoryStockAsOf({asOfDate:c});const p=n?e.filter(g=>g.warehouse_id===n):e,x=new Map;for(const g of p){const I=g.product_id;x.has(I)||x.set(I,{qty:0,costSum:0,costCount:0});const r=x.get(I);r.qty+=Number(g.qty_on_hand||0),Number(g.avg_cost||0)>0&&(r.costSum+=Number(g.avg_cost),r.costCount++)}let v=await i.listAll("products",{filter:"active=true",sort:"code",expand:"income_account_id,cost_account_id,inventory_account_id"});l&&(v=v.filter(g=>g.categoria===l)),m&&(v=v.filter(g=>g.linea===m));const w=v.map(g=>{var N,k,B;const I=x.get(g.id)||{qty:0,costSum:0,costCount:0};let r=0;s==="promedio"?r=I.costCount>0?I.costSum/I.costCount:Number(g.cost_price||0):r=Number(g.cost_price||0);const E=(N=g.expand)==null?void 0:N.income_account_id,C=(k=g.expand)==null?void 0:k.cost_account_id,h=(B=g.expand)==null?void 0:B.inventory_account_id;return{codigo:g.code,nombre:g.name,tipo:g.type||"—",categoria:g.categoria||"—",linea:g.linea||"—",unidad:g.unit||"—",presentacion:g.presentacion||"—",iva_rate:g.iva_rate!=null?`${g.iva_rate}%`:"—",base_price:g.base_price||0,precio_venta_2:g.precio_venta_2||0,precio_venta_3:g.precio_venta_3||0,cost_price_ficha:g.cost_price||0,existencia:I.qty,costo_unitario:r,valor_estimado:I.qty*r,posicion_arancelaria:g.posicion_arancelaria||"—",arancel_rate:g.arancel_rate_default!=null?`${g.arancel_rate_default}%`:"—",pais_origen:g.pais_origen||"—",marca:g.marca||"—",modelo:g.modelo||"—",visto_bueno_req:g.visto_bueno_required?"Sí":"No",visto_bueno_ent:g.visto_bueno_entidad||"—",registro_sanitario:g.registro_sanitario||"—",peso_neto:g.peso_neto||0,peso_bruto:g.peso_bruto||0,peso_general:g.peso||0,cajas_pallet:g.cajas_en_pallet||0,und_empaque:g.und_empaque||0,peso_und_empaque:g.peso_x_und_empaque||0,ean_code:g.ean_code||"—",unspsc_code:g.unspsc_code||"—",description:g.description||"—",cuenta_ingresos:E?`${E.code} — ${E.name}`:"—",cuenta_costos:C?`${C.code} — ${C.name}`:"—",cuenta_inventario:h?`${h.code} — ${h.name}`:"—"}}),u=[{key:"codigo",label:"Código"},{key:"nombre",label:"Producto"},{key:"tipo",label:"Tipo"},{key:"categoria",label:"Categoría"},{key:"linea",label:"Línea"},{key:"unidad",label:"Unidad de Medida"},{key:"presentacion",label:"Presentación"},{key:"iva_rate",label:"Tarifa IVA"},{key:"base_price",label:"Precio Base Venta"},{key:"precio_venta_2",label:"Precio Venta 2"},{key:"precio_venta_3",label:"Precio Venta 3"},{key:"cost_price_ficha",label:"Costo de Ficha"},{key:"existencia",label:"Existencia"},{key:"costo_unitario",label:"Costo Unitario Reportado"},{key:"valor_estimado",label:"Valorización Inventario"},{key:"posicion_arancelaria",label:"Posición Arancelaria"},{key:"arancel_rate",label:"Arancel %"},{key:"pais_origen",label:"País de Origen"},{key:"marca",label:"Marca"},{key:"modelo",label:"Modelo"},{key:"visto_bueno_req",label:"¿Requiere Visto Bueno?"},{key:"visto_bueno_ent",label:"Entidad Visto Bueno"},{key:"registro_sanitario",label:"Registro Sanitario / Venta"},{key:"peso_neto",label:"Peso Neto (Kg)"},{key:"peso_bruto",label:"Peso Bruto (Kg)"},{key:"peso_general",label:"Peso General (Kg)"},{key:"cajas_pallet",label:"Cajas en Pallet"},{key:"und_empaque",label:"Unidades por Empaque"},{key:"peso_und_empaque",label:"Peso x Unidad Empaque"},{key:"ean_code",label:"Código EAN/Barras"},{key:"unspsc_code",label:"Código UNSPSC (DIAN)"},{key:"description",label:"Descripción"},{key:"cuenta_ingresos",label:"Cuenta de Ingresos"},{key:"cuenta_costos",label:"Cuenta de Costos/Gastos"},{key:"cuenta_inventario",label:"Cuenta de Inventario"}],A=n?y.get(n):"Consolidado";window.exportToExcel(w,u,`Reporte_Inventario_${A}`),showToast("Reporte exportado a Excel.","success")}else if(t==="comparativo"){e=await API.getInventoryStock();const c=o.filter(l=>l.active),a=new Map;for(const l of e)a.set(`${l.product_id}_${l.warehouse_id}`,Number(l.qty_on_hand||0));const n=f.filter(l=>l.type==="BIEN").map(l=>{const m={codigo:l.code,nombre:l.name,unidad:l.unit||"—"};let p=0;return c.forEach(x=>{const b=a.get(`${l.id}_${x.id}`)||0;m[x.id]=b,p+=b}),m.total=p,m}),s=[{key:"codigo",label:"Código"},{key:"nombre",label:"Producto"},{key:"unidad",label:"Unidad"},...c.map(l=>({key:l.id,label:l.name})),{key:"total",label:"Total Existencia"}];window.exportToExcel(n,s,"Comparativo_Existencias_Bodegas"),showToast("Comparativo exportado a Excel.","success")}else if(t==="conteo"){e=await API.getInventoryStock();const c=getSelectVal("rep-conteo-wh"),a=document.getElementById("rep-conteo-show-stock").checked,n=document.getElementById("rep-conteo-only-mov-stock").checked,s=e.filter(b=>b.warehouse_id===c),l=new Map(s.map(b=>[b.product_id,b.qty_on_hand]));let m=f.filter(b=>b.type==="BIEN");n&&(m=m.filter(b=>l.has(b.id)));const p=m.map(b=>{const v=l.get(b.id)||0,w={codigo:b.code,nombre:b.name,unidad:b.unit||"—"};return a&&(w.stock_sistema=v),w.conteo_fisico="",w.observacion="",w}),x=[{key:"codigo",label:"Código"},{key:"nombre",label:"Producto"},{key:"unidad",label:"Unidad"}];a&&x.push({key:"stock_sistema",label:"Stock Sistema"}),x.push({key:"conteo_fisico",label:"Conteo Físico"}),x.push({key:"observacion",label:"Observación"}),window.exportToExcel(p,x,`Planilla_Conteo_${y.get(c)}`),showToast("Planilla de conteo exportada.","success")}else if(t==="precios"){const c=f.map(n=>({codigo:n.code,nombre:n.name,categoria:n.categoria||"—",unidad:n.unit||"—",precio_base:n.base_price||0,precio_2:n.precio_venta_2||0,precio_3:n.precio_venta_3||0,tarifa_iva:n.iva_rate?n.iva_rate+"%":"Exento"})),a=[{key:"codigo",label:"Código"},{key:"nombre",label:"Producto"},{key:"categoria",label:"Categoría"},{key:"unidad",label:"Unidad"},{key:"precio_base",label:"Precio Base (1)"},{key:"precio_2",label:"Precio 2"},{key:"precio_3",label:"Precio 3"},{key:"tarifa_iva",label:"IVA"}];window.exportToExcel(c,a,"Lista_Precios_Inventario"),showToast("Lista de precios exportada a Excel.","success")}else if(t==="alertas"){e=await API.getInventoryStock();const c=getSelectVal("rep-alert-wh"),a=getSelectVal("rep-alert-type"),n=c?e.filter(x=>x.warehouse_id===c):e,s=new Map;for(const x of n){const b=x.product_id;s.has(b)||s.set(b,0),s.set(b,s.get(b)+Number(x.qty_on_hand||0))}const l=[];for(const x of f.filter(b=>b.type==="BIEN")){const b=s.get(x.id)||0,v=x.stock_min!==null&&x.stock_min!==void 0?Number(x.stock_min):null,w=x.stock_max!==null&&x.stock_max!==void 0?Number(x.stock_max):null;let u=!1,A=0,g="—",I="";if(b<=0){u=!0,I="Agotado";const r=v!==null?v:0;A=-r,g=r>0?`Déficit: -${r}`:"—"}else v!==null&&b<v?(u=!0,I="Bajo Mínimo",A=b-v,g=`Déficit: -${v-b}`):w!==null&&b>w&&(u=!0,I="Sobre Máximo",A=b-w,g=`Exceso: +${b-w}`);if(u){if(a==="bajo_min"&&I==="Sobre Máximo"||a==="sobre_max"&&(I==="Bajo Mínimo"||I==="Agotado"))continue;l.push({codigo:x.code,nombre:x.name,unidad:x.unit||"—",stock_minimo:v!==null?v:"—",stock_maximo:w!==null?w:"—",stock_actual:b,desviacion_num:A,desviacion_txt:g,estado_alerta:I})}}const m=[{key:"codigo",label:"Código"},{key:"nombre",label:"Producto"},{key:"unidad",label:"Unidad"},{key:"stock_minimo",label:"Stock Mínimo"},{key:"stock_maximo",label:"Stock Máximo"},{key:"stock_actual",label:"Stock Actual"},{key:"desviacion_txt",label:"Desviación"},{key:"estado_alerta",label:"Estado Alerta"}],p=c?y.get(c):"Consolidado";window.exportToExcel(l,m,`Alertas_Stock_${p}`),showToast("Alertas exportadas a Excel.","success")}else if(t==="rotacion"){const c=window._lastTurnoverAnalysisData||[];if(!c.length)return showToast("No hay datos de análisis para exportar. Realice el cálculo primero.","warning");const a=c.map(s=>({sku:s.sku,producto:s.name,stock_inicial:s.qtyInitial,entradas:s.qtyIn,salidas_cogs_qty:s.qtyOut,stock_final:s.qtyFinal,costo_promedio:s.cost,valor_cogs:s.valOut,stock_promedio:s.qtyAvg,valor_stock_promedio:s.valAvg,indice_rotacion_veces:s.turnoverRate,dias_permanencia_dsi:s.dsi,recomendacion:s.suggestion})),n=[{key:"sku",label:"SKU"},{key:"producto",label:"Producto"},{key:"stock_inicial",label:"Stock Inicial"},{key:"entradas",label:"Entradas"},{key:"salidas_cogs_qty",label:"Salidas (Cant. COGS)"},{key:"stock_final",label:"Stock Final"},{key:"costo_promedio",label:"Costo Promedio"},{key:"valor_cogs",label:"Valor COGS (Consumo)"},{key:"stock_promedio",label:"Stock Promedio"},{key:"valor_stock_promedio",label:"Valor Stock Promedio"},{key:"indice_rotacion_veces",label:"Índice Rotación (Veces)"},{key:"dias_permanencia_dsi",label:"Días Permanencia (DSI)"},{key:"recomendacion",label:"Recomendación"}];window.exportToExcel(a,n,"Analisis_Rotacion_Inventario"),showToast("Análisis de rotación exportado a Excel.","success")}}catch(i){showToast(i.message,"error")}};function ct(t,i){const f=window.open("","_blank","width=950,height=750");if(!f){typeof showToast=="function"&&showToast("El navegador bloqueó la ventana emergente de impresión. Habilite popups para imprimir.","warning");return}f.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${t}</title>
    <style>
      body { font-family: 'Segoe UI', Arial, sans-serif; padding: 25px; font-size: 11.5px; color: #333; }
      table { border-collapse: collapse; width: 100%; margin-top: 15px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
      th, td { border: 1px solid #e2e8f0; padding: 7px 9px; text-align: left; }
      th { background-color: #f7fafc; color: #2d3748; font-weight: bold; }
      tfoot tr td { background-color: #edf2f7; color: #2d3748; }
      .text-right { text-align: right; }
      .no-print { display: inline-block; padding: 8px 18px; background: #7c3aed; color: white; border: none; cursor: pointer; border-radius: 6px; font-weight: 600; margin-bottom: 20px; transition: background 0.2s; }
      .no-print:hover { background: #6d28d9; }
      h2 { color: #0d2137; font-size: 20px; margin-bottom: 4px; }
      p { margin: 2px 0; color: #718096; }
      @media print { .no-print { display: none; } body { padding: 0; } }
    </style>
    </head><body>
    <h2>${t}</h2>
    <p>Generado el: ${new Date().toLocaleString("es-CO")}</p>
    <button class="no-print" onclick="window.print()"><i class="fas fa-print"></i> Imprimir Reporte</button>
    ${i}
    </body></html>`),f.document.close()}async function te(){try{const t=await API.getWarehouses(!0),i=window.getColombiaFirstDayOfMonth(),f=window.todayStr(),o=`
      <div class="space-y-4" style="font-family:'Segoe UI',sans-serif">
        <div class="bg-purple-50 border border-purple-100 rounded-xl p-4 text-xs text-purple-800 flex items-start gap-2.5 mb-2">
          <i class="fas fa-circle-info mt-0.5 text-purple-500 text-sm"></i>
          <div>
            <span class="font-bold">¿Cómo funciona?</span> Esta herramienta recorre el historial completo de movimientos de inventario de forma estrictamente cronológica, usando los costos de entrada vigentes hoy (incluye correcciones tardías de costo). Detecta tanto resoluciones de saldo negativo como ventas cuyo costo posteado quedó desactualizado tras corregir una entrada. Cuando la venta afectada tiene factura y su periodo contable sigue abierto, el ajuste se aplica <span class="font-bold">directamente sobre el asiento original de esa factura</span>; en los demás casos (periodo cerrado o sin factura asociada) se agrupa en un asiento de ajuste consolidado.
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="form-group">
            <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Fecha Inicio <span class="text-red-500">*</span></label>
            <input id="reval-start-date" type="date" class="form-input text-xs w-full" value="${i}">
          </div>
          <div class="form-group">
            <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Fecha Fin <span class="text-red-500">*</span></label>
            <input id="reval-end-date" type="date" class="form-input text-xs w-full" value="${f}">
          </div>
          <div class="form-group">
            <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Bodega <span class="text-red-500">*</span></label>
            <select id="reval-wh" class="form-input text-xs w-full">
              <option value="">— Todas las Bodegas —</option>
              ${t.map(e=>`<option value="${esc(e.id)}">${esc(e.name)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="flex justify-start">
          <button class="btn btn-primary bg-purple-600 hover:bg-purple-700 border-none text-white px-5 py-2.5 flex items-center gap-2 shadow-sm rounded-lg text-xs" id="btn-reval-analyze" onclick="window._analyzeRevaluation()">
            <i class="fas fa-magnifying-glass"></i> Analizar Diferencias
          </button>
        </div>

        <!-- Resultados -->
        <div id="reval-results" class="border border-gray-200 rounded-xl overflow-hidden shadow-inner max-h-[280px] overflow-y-auto bg-gray-50">
          <div class="text-center py-12 text-gray-400">
            <i class="fas fa-calculator text-3xl mb-2 text-purple-200"></i>
            <p class="text-xs">Define el rango de fechas y haz clic en <strong>Analizar Diferencias</strong>.</p>
          </div>
        </div>

        <!-- Resumen de Ajuste -->
        <div id="reval-summary-box" class="bg-gray-100 border border-gray-200 rounded-xl p-3 flex justify-between items-center text-xs hidden">
          <div>
            <span class="text-gray-500">Ajustes seleccionados:</span>
            <span class="font-bold text-purple-800 ml-1" id="reval-selected-count">0</span>
          </div>
          <div class="flex gap-4">
            <div>
              <span class="text-gray-500">Total Débito Costos (+):</span>
              <span class="font-bold text-green-600 ml-1" id="reval-total-debit">$ 0.00</span>
            </div>
            <div>
              <span class="text-gray-500">Total Crédito Costos (-):</span>
              <span class="font-bold text-red-600 ml-1" id="reval-total-credit">$ 0.00</span>
            </div>
          </div>
        </div>
      </div>
    `;openModal("Recálculo y Revalorización de Costos",o,`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary bg-purple-600 hover:bg-purple-700 border-none text-white" id="btn-reval-apply" disabled onclick="window._applyRevaluation()">
        <i class="fas fa-calculator mr-2"></i>Aplicar Ajustes
      </button>
    `,!0)}catch(t){showToast(`Error al cargar el modal: ${t.message}`,"error")}}async function ee(){var c,a,n,s,l,m,p;const t=getInputVal("reval-start-date"),i=getInputVal("reval-end-date"),f=getSelectVal("reval-wh");if(!t||!i)return showToast("Por favor, selecciona las fechas de inicio y fin.","warning");const o=document.getElementById("btn-reval-analyze"),y=document.getElementById("reval-results"),e=document.getElementById("reval-summary-box");if(y){o&&(o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Analizando...'),y.innerHTML='<div class="text-center py-12 text-gray-500"><i class="fas fa-spinner fa-spin mr-2 text-2xl text-purple-600"></i><p class="text-xs mt-2">Simulando flujo cronológico de inventarios...</p></div>',e&&e.classList.add("hidden");try{const x=at(),[b,v]=await Promise.all([x.listAll("products",{filter:"active=true"}),API.getWarehouses(!1)]),w=b.filter(d=>d.type==="BIEN"),u=new Map(w.map(d=>[d.id,d])),A=new Map(v.map(d=>[d.id,d.name])),[g,I]=await Promise.all([x.listAll("inventory_movement_lines",{filter:'movement_id.status != "voided"',expand:"movement_id"}),x.listAll("invoices",{fields:"id,number,date,status,tx_id,inv_movement_id,cost_corrected"}).catch(()=>[])]),r=new Map;(I||[]).forEach(d=>{d.inv_movement_id&&r.set(d.inv_movement_id,d)});const E={ENTRADA:1,AJUSTE_POSITIVO:1,TRASLADO:2,SALIDA:3,AJUSTE_NEGATIVO:3};g.sort((d,_)=>{var J,W,X,q,V,z,G,K,Q,tt,Z,et;const P=((W=(J=d.expand)==null?void 0:J.movement_id)==null?void 0:W.date)||"",M=((q=(X=_.expand)==null?void 0:X.movement_id)==null?void 0:q.date)||"";if(P!==M)return P.localeCompare(M);const T=E[(z=(V=d.expand)==null?void 0:V.movement_id)==null?void 0:z.mov_type]||4,R=E[(K=(G=_.expand)==null?void 0:G.movement_id)==null?void 0:K.mov_type]||4;if(T!==R)return T-R;const U=((tt=(Q=d.expand)==null?void 0:Q.movement_id)==null?void 0:tt.created)||"",H=((et=(Z=_.expand)==null?void 0:Z.movement_id)==null?void 0:et.created)||"";return U!==H?U.localeCompare(H):(d.line_order||0)-(_.line_order||0)});let C="GLOBAL";try{const d=await API.getSetting("inventory_settings_v1");if(d){const _=JSON.parse(d);_.costing_scope&&(C=_.costing_scope)}}catch{}const h={},N={},k=(d,_)=>{if(h[d]||(h[d]={}),!h[d][_]){const P=u.get(d);h[d][_]={qty:0,avg_cost:Number((P==null?void 0:P.cost_price)||0)}}return h[d][_]},B=d=>{if(!N[d]){const _=u.get(d);N[d]={qty:0,avg_cost:Number((_==null?void 0:_.cost_price)||0)}}return N[d]},j=[];for(const d of g){const _=(c=d.expand)==null?void 0:c.movement_id;if(!_)continue;const P=d.product_id;if(!u.has(P))continue;const M=_.mov_type,T=Number(d.qty||0),R=Number(d.unit_cost||0),U=_.date||"",H=U>=t&&U<=i,J=!f||_.warehouse_id===f||_.dest_warehouse_id===f,W=r.get(_.id),X=W&&(String(W.number||"").startsWith("NC")||String(_.notes||"").toLowerCase().includes("crédito")||String(_.notes||"").toLowerCase().includes("credito")||String(_.notes||"").toLowerCase().includes("devolución")||String(_.notes||"").toLowerCase().includes("devolucion"));if(C==="GLOBAL"){if(M==="ENTRADA"||M==="AJUSTE_POSITIVO"){const q=k(P,_.warehouse_id),V=B(P),z=V.qty,G=V.avg_cost;if(X){let K=G;K<=0&&((a=u.get(P))==null?void 0:a.cost_price)>0&&(K=Number(u.get(P).cost_price),V.avg_cost=K);const Q=R,tt=K-Q,Z=Math.round(T*tt*100)/100;H&&J&&Math.abs(Z)>.009&&K>0&&j.push({prodId:P,whId:_.warehouse_id,date:U,adjustmentVal:Z,resolvedQty:T,costDiff:tt,priorAvgCost:Q,newCost:K,movementNumber:_.number,movementId:_.id,movementLineId:d.id,kind:"DEVOLUCION_VENTA_COST_FIX",isCreditNote:!0}),q.qty+=T;const et=z+T;et>0?V.avg_cost=Math.round((z*G+T*K)/et*100)/100:V.avg_cost=K,V.qty=et,q.avg_cost=V.avg_cost}else{q.qty+=T;const K=z+T;if(z<0){const Q=Math.min(T,Math.abs(z)),tt=R-G,Z=Math.round(Q*tt*100)/100;H&&J&&Math.abs(Z)>.009&&j.push({prodId:P,whId:_.warehouse_id,date:U,adjustmentVal:Z,resolvedQty:Q,costDiff:tt,priorAvgCost:G,newCost:R,movementNumber:_.number,movementId:_.id,movementLineId:d.id,kind:"NEG_STOCK_RESOLUTION"}),V.avg_cost=R}else K>0&&R>0?V.avg_cost=Math.round((Math.max(0,z)*G+T*R)/K*100)/100:R>0&&(V.avg_cost=R);V.qty=K,q.avg_cost=V.avg_cost}}else if(M==="SALIDA"||M==="AJUSTE_NEGATIVO"){const q=k(P,_.warehouse_id),V=B(P);let z=V.avg_cost;z<=0&&((n=u.get(P))==null?void 0:n.cost_price)>0&&(z=Number(u.get(P).cost_price),V.avg_cost=z);const G=R,K=z-G,Q=Math.round(T*K*100)/100;H&&J&&Math.abs(Q)>.009&&z>0&&j.push({prodId:P,whId:_.warehouse_id,date:U,adjustmentVal:Q,resolvedQty:T,costDiff:K,priorAvgCost:G,newCost:z,movementNumber:_.number,movementId:_.id,movementLineId:d.id,kind:"SALIDA_COST_FIX",isCreditNote:!1}),q.qty-=T,V.qty-=T,q.avg_cost=z}else if(M==="TRASLADO"){const q=k(P,_.warehouse_id),V=k(P,_.dest_warehouse_id),z=B(P);q.qty-=T,V.qty+=T,q.avg_cost=z.avg_cost,V.avg_cost=z.avg_cost;const G=R,K=z.avg_cost>0?z.avg_cost:G>0?G:Number(((s=u.get(P))==null?void 0:s.cost_price)||0);H&&J&&Math.abs(G-K)>.009&&K>0&&j.push({prodId:P,whId:_.warehouse_id,destWhId:_.dest_warehouse_id,date:U,adjustmentVal:0,resolvedQty:T,costDiff:K-G,priorAvgCost:G,newCost:K,movementNumber:_.number,movementId:_.id,movementLineId:d.id,kind:"TRASLADO_COST_FIX",isCreditNote:!1})}}else if(M==="ENTRADA"||M==="AJUSTE_POSITIVO"){const q=k(P,_.warehouse_id),V=q.qty,z=q.avg_cost;if(X){let G=z;G<=0&&((l=u.get(P))==null?void 0:l.cost_price)>0&&(G=Number(u.get(P).cost_price),q.avg_cost=G);const K=R,Q=G-K,tt=Math.round(T*Q*100)/100;H&&J&&Math.abs(tt)>.009&&G>0&&j.push({prodId:P,whId:_.warehouse_id,date:U,adjustmentVal:tt,resolvedQty:T,costDiff:Q,priorAvgCost:K,newCost:G,movementNumber:_.number,movementId:_.id,movementLineId:d.id,kind:"DEVOLUCION_VENTA_COST_FIX",isCreditNote:!0}),q.qty=V+T,q.qty>0?q.avg_cost=Math.round((V*z+T*G)/q.qty*100)/100:q.avg_cost=G}else if(q.qty=V+T,V<0){const G=Math.min(T,Math.abs(V)),K=R-z,Q=Math.round(G*K*100)/100;H&&J&&Math.abs(Q)>.009&&j.push({prodId:P,whId:_.warehouse_id,date:U,adjustmentVal:Q,resolvedQty:G,costDiff:K,priorAvgCost:z,newCost:R,movementNumber:_.number,movementId:_.id,movementLineId:d.id,kind:"NEG_STOCK_RESOLUTION"}),q.avg_cost=R}else q.qty>0?q.avg_cost=Math.round((V*z+T*R)/q.qty*100)/100:q.avg_cost=R}else if(M==="SALIDA"||M==="AJUSTE_NEGATIVO"){const q=k(P,_.warehouse_id),V=q.qty;let z=q.avg_cost;z<=0&&((m=u.get(P))==null?void 0:m.cost_price)>0&&(z=Number(u.get(P).cost_price),q.avg_cost=z);const G=R,K=z-G,Q=Math.round(T*K*100)/100;H&&J&&Math.abs(Q)>.009&&z>0&&j.push({prodId:P,whId:_.warehouse_id,date:U,adjustmentVal:Q,resolvedQty:T,costDiff:K,priorAvgCost:G,newCost:z,movementNumber:_.number,movementId:_.id,movementLineId:d.id,kind:"SALIDA_COST_FIX",isCreditNote:!1}),q.qty=V-T}else if(M==="TRASLADO"){const q=k(P,_.warehouse_id),z=q.avg_cost>0?q.avg_cost:R>0?R:Number(((p=u.get(P))==null?void 0:p.cost_price)||0);q.qty=q.qty-T;const G=k(P,_.dest_warehouse_id),K=G.qty,Q=G.avg_cost;G.qty=K+T;const tt=R;if(H&&J&&Math.abs(tt-z)>.009&&z>0&&j.push({prodId:P,whId:_.warehouse_id,destWhId:_.dest_warehouse_id,date:U,adjustmentVal:0,resolvedQty:T,costDiff:z-tt,priorAvgCost:tt,newCost:z,movementNumber:_.number,movementId:_.id,movementLineId:d.id,kind:"TRASLADO_COST_FIX",isCreditNote:!1}),K<0){const Z=Math.min(T,Math.abs(K)),et=z-Q,it=Math.round(Z*et*100)/100;H&&J&&Math.abs(it)>.009&&j.push({prodId:P,whId:_.dest_warehouse_id,date:U,adjustmentVal:it,resolvedQty:Z,costDiff:et,priorAvgCost:Q,newCost:z,movementNumber:_.number,movementId:_.id,kind:"NEG_STOCK_RESOLUTION"}),G.avg_cost=z}else G.qty>0?G.avg_cost=Math.round((K*Q+T*z)/G.qty*100)/100:G.avg_cost=z}}let S=[];try{const d=await API.getSetting("periodos_cierre");d&&(S=JSON.parse(d))}catch{}const O=d=>{if(!S||!S.length)return!1;const _=(d||"").slice(0,7),P=S.find(M=>M.key===_);return!!(P&&P.closed===!0)};for(const d of j){const _=r.get(d.movementId);d.invoiceId=_?_.id:null,d.invoiceNumber=_?_.number:null,d.invoiceTxId=_?_.tx_id:null,d.invoiceDate=_?_.date:null,d.periodClosed=_?O(_.date):!1,d.directTarget=!!(_&&_.tx_id&&!d.periodClosed),_&&String(_.number||"").startsWith("NC")&&(d.isCreditNote=!0)}const D={};for(const d of j){const _=`${d.prodId}_${d.whId}`;if(!D[_]){const P=u.get(d.prodId);D[_]={prodId:d.prodId,code:(P==null?void 0:P.code)||"",name:(P==null?void 0:P.name)||"",whId:d.whId,whName:A.get(d.whId)||"",totalAdjustment:0,details:[],directInvoicesCount:0,directCreditNotesCount:0,consolidatedCount:0,hasAccounts:!!(P!=null&&P.inventory_account_id&&(P!=null&&P.cost_account_id))}}D[_].totalAdjustment+=d.adjustmentVal,D[_].details.push(d),d.directTarget?d.isCreditNote?D[_].directCreditNotesCount++:D[_].directInvoicesCount++:d.kind==="TRASLADO_COST_FIX"?D[_].transfersCount=(D[_].transfersCount||0)+1:D[_].consolidatedCount++}const F=Object.values(D);if(window._simulatedRevalAdjustments=F,!F.length){y.innerHTML=`
        <div class="text-center py-12 text-gray-500">
          <i class="fas fa-check-circle text-3xl mb-2 text-green-500"></i>
          <p class="text-xs">No se encontraron desfases de costos ni resoluciones de stock negativo en el rango seleccionado.</p>
        </div>
      `;const d=document.getElementById("btn-reval-apply");d&&(d.disabled=!0);return}e&&e.classList.remove("hidden");const L=F.map((d,_)=>{const P=Math.round(d.totalAdjustment*100)/100,M=P>0,T=d.hasAccounts?'<span class="badge badge-green text-[10px]">Listo</span>':'<span class="badge badge-red text-[10px]" title="Configura cuenta de inventario y costo en catálogo de productos"><i class="fas fa-circle-exclamation mr-1"></i>Sin Cuentas</span>',R=d.hasAccounts?"":"disabled",U=d.hasAccounts?"checked":"",H=[];d.directInvoicesCount&&H.push(`${d.directInvoicesCount} Factura(s)`),d.directCreditNotesCount&&H.push(`${d.directCreditNotesCount} Devolución(es)`);const J=[H.length?`<span class="badge badge-blue text-[10px]" title="Se corrige directamente el asiento">${H.join(", ")}</span>`:"",d.transfersCount?`<span class="badge badge-purple text-[10px]" title="Corrección de costo en traslado entre bodegas">${d.transfersCount} Traslado(s)</span>`:"",d.consolidatedCount?`<span class="badge badge-gray text-[10px]" title="Periodo cerrado, sin documento asociado o resolución de stock negativo: va a un asiento consolidado AJ-REV">${d.consolidatedCount} Consolidado</span>`:""].filter(Boolean).join(" ");return`
        <tr class="hover:bg-gray-50 border-b border-gray-100">
          <td class="p-2 text-center">
            <input type="checkbox" class="reval-select-row w-4 h-4 text-purple-600 rounded" data-index="${_}" ${R} ${U} onchange="window._recalcRevalTotals()">
          </td>
          <td class="p-2 font-mono text-xs text-purple-900 font-semibold">${esc(d.code)}</td>
          <td class="p-2 text-sm">${esc(d.name)}</td>
          <td class="p-2 text-xs text-gray-500">${esc(d.whName)}</td>
          <td class="p-2 text-center text-xs text-gray-500 font-semibold">${d.details.length}</td>
          <td class="p-2 text-center">${J}</td>
          <td class="p-2 text-right font-bold text-xs ${M?"text-green-600":"text-red-600"}">
            $ ${fmtN(P)}
          </td>
          <td class="p-2 text-center">${T}</td>
        </tr>
      `}).join("");y.innerHTML=`
      <table class="w-full text-xs data-table">
        <thead class="bg-purple-50 sticky top-0 z-10 border-b border-purple-200">
          <tr>
            <th class="p-2 text-center" style="width: 40px">
              <input type="checkbox" id="reval-select-all" class="w-4 h-4 text-purple-600 rounded" checked onchange="window._revalToggleAll(this.checked)">
            </th>
            <th class="p-2 text-left">Código</th>
            <th class="p-2 text-left">Producto</th>
            <th class="p-2 text-left">Bodega</th>
            <th class="p-2 text-center">Resoluciones</th>
            <th class="p-2 text-center">Destino</th>
            <th class="p-2 text-right">Ajuste Neto</th>
            <th class="p-2 text-center">Estado</th>
          </tr>
        </thead>
        <tbody>
          ${L}
        </tbody>
      </table>
    `,window._recalcRevalTotals()}catch(x){y.innerHTML=`<div class="p-6 text-center text-red-500">Error: ${esc(x.message)}</div>`}finally{o&&(o.disabled=!1,o.innerHTML='<i class="fas fa-magnifying-glass"></i> Analizar Diferencias')}}}async function oe(){var y;const t=window._simulatedRevalAdjustments||[],i=document.querySelectorAll(".reval-select-row"),f=[];if(i.forEach(e=>{if(e.checked){const c=parseInt(e.dataset.index||"0",10),a=t[c];a&&f.push(a)}}),!f.length)return showToast("Por favor, selecciona al menos un producto para ajustar.","warning");const o=document.getElementById("btn-reval-apply");o&&(o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Aplicando revalorización...');try{const e=at(),c=await e.listAll("products",{filter:"active=true"}),a=new Map(c.map(I=>[I.id,I])),n=I=>Math.round((Number(I||0)+Number.EPSILON)*100)/100,s=window.todayStr(),l=[],m=[];for(const I of f){const r=a.get(I.prodId);if(!r)continue;const E=r.inventory_account_id,C=r.cost_account_id;if(!E||!C)throw new Error(`El producto "${r.code} — ${r.name}" no tiene cuentas configuradas.`);for(const h of I.details||[])h.directTarget&&h.invoiceId?l.push({...h,prod:r}):m.push({...h,prod:r})}const p={};for(const I of l)p[I.invoiceId]||(p[I.invoiceId]=[]),p[I.invoiceId].push(I);let x=0;const b=[],v=new Set;for(const I of Object.keys(p)){const r=p[I],E=await e.get("invoices",I).catch(()=>null);if(!E||!E.tx_id){m.push(...r);continue}E.inv_movement_id&&v.add(E.inv_movement_id);let C=!1;try{const S=await API.getSetting("periodos_cierre");if(S){const O=JSON.parse(S),D=(E.date||"").slice(0,7),F=O.find(L=>L.key===D);F&&F.closed===!0&&(C=!0)}}catch{}if(C){m.push(...r);continue}let h=await e.listAll("tx_lines",{filter:`tx_id="${e.escapeFilterValue(E.tx_id)}"`,ignoreBranch:!0});const N=new Map,k=new Map,B=[];let j=!0;for(const S of r){const O=S.prod,D=n(S.adjustmentVal);if(S.movementId&&v.add(S.movementId),Math.abs(D)<=.009)continue;let F=h.find(d=>d.account_id===O.cost_account_id);F||(F=h.find(d=>String(d.description||"").toLowerCase().includes("costo")));let L=h.find(d=>d.account_id===O.inventory_account_id);if(L||(L=h.find(d=>String(d.description||"").toLowerCase().includes("inventario")||String(d.description||"").toLowerCase().includes("cogs"))),!F)try{F=await e.create("tx_lines",{tx_id:E.tx_id,account_id:O.cost_account_id,debit:0,credit:0,description:`Costo de Ventas consolidado - ${E.number}`,line_order:h.length+1}),h.push(F)}catch(d){console.warn("[REVAL] No se pudo crear línea de costo en tx:",d)}if(!L)try{L=await e.create("tx_lines",{tx_id:E.tx_id,account_id:O.inventory_account_id,debit:0,credit:0,description:`Baja Inventario COGS consolidada - ${E.number}`,line_order:h.length+1}),h.push(L)}catch(d){console.warn("[REVAL] No se pudo crear línea de inventario en tx:",d)}if(!F||!L){j=!1;break}N.set(F.id,n((N.get(F.id)||0)+D)),N.set(L.id,n((N.get(L.id)||0)+D)),k.set(F.id,F),k.set(L.id,L),B.push(S)}if(!j||!B.length){m.push(...r);continue}for(const[S,O]of N.entries()){const D=k.get(S);if(!D)continue;const F=Number(D.debit||0),L=Number(D.credit||0);if(F>0||L===0){const d=n(Math.max(0,F+O));await e.update("tx_lines",S,{debit:d,credit:0})}else{const d=n(Math.max(0,L+O));await e.update("tx_lines",S,{credit:d,debit:0})}}for(const S of B)if(S.movementLineId){const O=await e.get("inventory_movement_lines",S.movementLineId).catch(()=>null);if(O){const D={unit_cost:n(S.newCost)};(O.original_unit_cost===null||O.original_unit_cost===void 0||O.original_unit_cost===0)&&(D.original_unit_cost=O.unit_cost||S.priorAvgCost),await e.update("inventory_movement_lines",S.movementLineId,D)}}await e.update("invoices",I,{cost_corrected:!0,cost_corrected_at:s}),await API.logAudit("COST_CORRECTION","Invoice",I,JSON.stringify({invoice:E.number,adjustedLinesCount:B.length,totalAdjustedDelta:r.reduce((S,O)=>S+O.adjustmentVal,0)})),x++,b.push(E.number)}const w={};for(const I of m){const r=I.prodId||((y=I.prod)==null?void 0:y.id);I.movementId&&v.add(I.movementId),r&&(w[r]||(w[r]={prod:I.prod,total:0,details:[]}),w[r].total+=Number(I.adjustmentVal||0),w[r].details.push(I))}for(const I of Object.values(w))for(const r of I.details)if(r.movementLineId&&(r.kind==="SALIDA_COST_FIX"||r.kind==="TRASLADO_COST_FIX"||r.kind==="DEVOLUCION_VENTA_COST_FIX")){const E=await e.get("inventory_movement_lines",r.movementLineId).catch(()=>null);if(E){const C={unit_cost:n(r.newCost)};(E.original_unit_cost===null||E.original_unit_cost===void 0||E.original_unit_cost===0)&&(C.original_unit_cost=E.unit_cost||r.priorAvgCost),await e.update("inventory_movement_lines",r.movementLineId,C)}}for(const I of v)try{const r=await e.listAll("inventory_movement_lines",{filter:`movement_id="${e.escapeFilterValue(I)}"`});if(r.length){const E=r.reduce((N,k)=>N+Number(k.qty||0)*Number(k.unit_cost||0),0),C=await e.get("inventory_movements",I).catch(()=>null),h={total_cost:n(E)};C&&C.status==="draft"&&(h.status="applied"),await e.update("inventory_movements",I,h)}}catch(r){console.warn(`[REVAL] No se pudo actualizar cabecera del movimiento ${I}:`,r)}let u="";const A=Object.values(w).filter(I=>Math.abs(n(I.total))>.009);if(A.length){let I=await e.listAll("transaction_types",{filter:'code="AJ"'});I.length||(I=[await e.create("transaction_types",{code:"AJ",prefix:"AJ",name:"Ajuste de Inventario",description:"Ajustes por revalorización de costos",consecutive:0,active:!0})]);const r=I[0].id;u=await api.nextConsecutive(r);const E=[];for(const{prod:C,total:h}of A){const N=n(h),k=C.inventory_account_id,B=C.cost_account_id;if(N>0)E.push({account_id:B,debit:N,credit:0,description:`Ajuste Costo Ventas revalorización ${C.code}`,line_order:E.length+1}),E.push({account_id:k,debit:0,credit:N,description:`Ajuste Inventario revalorización ${C.code}`,line_order:E.length+1});else{const j=Math.abs(N);E.push({account_id:B,debit:0,credit:j,description:`Ajuste Costo Ventas revalorización ${C.code}`,line_order:E.length+1}),E.push({account_id:k,debit:j,credit:0,description:`Ajuste Inventario revalorización ${C.code}`,line_order:E.length+1})}}E.length&&(await API.createTransaction({tx_type_id:r,number:u,date:s,description:"Revalorización manual de costos de inventario",status:"active",payment_days:0,cross_enabled:!1},E),await API.logAudit("COST_CORRECTION","transactions",null,`Ajuste consolidado ${u} por revalorización de costos (resoluciones de negativo / periodos cerrados / sin factura).`))}if(!x&&!u)throw new Error("El valor neto de los ajustes seleccionados es de $0. No se requiere registro contable.");const g=[];x&&g.push(`${x} factura(s) de venta actualizada(s) directamente en sus cuentas 14 (Inventario) y 61 (Costo)`),u&&g.push(`asiento de ajuste consolidado ${u} para salidas sin factura`),showToast(`Recálculo de costos aplicado con éxito: ${g.join(" y ")}.`,"success"),closeModal(),window.reloadTab?window.reloadTab("inventario-kardex"):nt(void 0,"kardex")}catch(e){showToast(`Error al aplicar revalorización: ${e.message}`,"error")}finally{o&&(o.disabled=!1,o.innerHTML='<i class="fas fa-calculator mr-2"></i>Aplicar Ajustes')}}window._revalToggleAll=t=>{document.querySelectorAll(".reval-select-row:not(:disabled)").forEach(f=>f.checked=t),window._recalcRevalTotals()};window._recalcRevalTotals=()=>{const t=window._simulatedRevalAdjustments||[],i=document.querySelectorAll(".reval-select-row");let f=0,o=0,y=0;i.forEach(s=>{if(s.checked){const l=parseInt(s.dataset.index||"0",10),m=t[l];if(m){y++;const p=Math.round(m.totalAdjustment*100)/100;p>0?f+=p:o+=Math.abs(p)}}});const e=document.getElementById("reval-selected-count"),c=document.getElementById("reval-total-debit"),a=document.getElementById("reval-total-credit");e&&(e.innerText=String(y)),c&&(c.innerText=`$ ${fmtN(f)}`),a&&(a.innerText=`$ ${fmtN(o)}`);const n=document.getElementById("btn-reval-apply");n&&(n.disabled=y===0,n.innerHTML=`<i class="fas fa-calculator mr-2"></i>Aplicar Ajustes (${y})`)};async function ae(){try{const t=await API.getWarehouses(!0),i=window.getColombiaFirstDayOfMonth(),f=window.todayStr(),o=`
      <div class="space-y-4" style="font-family:'Segoe UI',sans-serif">
        <div class="bg-blue-50 border border-blue-100 rounded-xl p-4 text-xs text-blue-800 flex items-start gap-2.5 mb-2">
          <i class="fas fa-circle-info mt-0.5 text-blue-500 text-sm"></i>
          <div>
            <span class="font-bold">Análisis de Rotación de Inventarios (Veces y DSI)</span><br>
            El índice de rotación mide cuántas veces se venden o consumen las existencias de un producto en un período. 
            Los días de inventario (DSI) indican el número promedio de días que tarda el stock en agotarse.
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="form-group">
            <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Fecha Inicio <span class="text-red-500">*</span></label>
            <input id="rot-start-date" type="date" class="form-input text-xs w-full" value="${i}">
          </div>
          <div class="form-group">
            <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Fecha Fin <span class="text-red-500">*</span></label>
            <input id="rot-end-date" type="date" class="form-input text-xs w-full" value="${f}">
          </div>
          <div class="form-group">
            <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Bodega (Opcional)</label>
            <select id="rot-wh" class="form-input text-xs w-full">
              <option value="">— Todas las Bodegas (Consolidado) —</option>
              ${t.map(e=>`<option value="${esc(e.id)}">${esc(e.name)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="flex justify-start">
          <button class="btn btn-primary px-5 py-2.5 flex items-center gap-2 shadow-sm rounded-lg text-xs" id="btn-rot-analyze" onclick="window._runRotacionAnalysis()">
            <i class="fas fa-arrows-spin"></i> Ejecutar Análisis
          </button>
        </div>

        <!-- Resultados -->
        <div id="rot-results" class="border border-gray-200 rounded-xl overflow-hidden shadow-inner max-h-[300px] overflow-y-auto bg-gray-50">
          <div class="text-center py-12 text-gray-400">
            <i class="fas fa-chart-line text-3xl mb-2 text-blue-200"></i>
            <p class="text-xs">Define el rango de fechas y haz clic en <strong>Ejecutar Análisis</strong>.</p>
          </div>
        </div>
      </div>
    `;openModal("Análisis de Rotación de Inventario",o,`
      <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
      <button class="btn btn-outline border-blue-600 text-blue-600" id="btn-rot-print" disabled onclick="window._printReport('rotacion')">
        <i class="fas fa-print mr-2"></i>Imprimir
      </button>
      <button class="btn btn-primary" id="btn-rot-excel" disabled onclick="window._exportReport('rotacion')">
        <i class="fas fa-file-excel mr-2"></i>Exportar Excel
      </button>
    `,!0)}catch(t){showToast(`Error al abrir modal de rotación: ${t.message}`,"error")}}async function se(){var a,n,s;const t=getInputVal("rot-start-date"),i=getInputVal("rot-end-date"),f=getSelectVal("rot-wh");if(!t||!i)return showToast("Por favor, selecciona las fechas de inicio y fin.","warning");const o=document.getElementById("btn-rot-analyze"),y=document.getElementById("rot-results"),e=document.getElementById("btn-rot-print"),c=document.getElementById("btn-rot-excel");if(y){o&&(o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Analizando...'),y.innerHTML='<div class="text-center py-12 text-gray-500"><i class="fas fa-spinner fa-spin mr-2 text-2xl text-blue-600"></i><p class="text-xs mt-2">Calculando índices de rotación...</p></div>';try{const l=at(),[m,p,x]=await Promise.all([l.listAll("products",{filter:'active=true && type="BIEN"'}),API.getInventoryStock(),API.getWarehouses(!1)]),b=new Map(x.map(r=>[r.id,r.name])),v=f?p.filter(r=>r.warehouse_id===f):p,w=new Map;for(const r of v){const E=r.product_id;w.has(E)||w.set(E,{qty:0,costSum:0,costCount:0});const C=w.get(E);C.qty+=Number(r.qty_on_hand||0),Number(r.avg_cost||0)>0&&(C.costSum+=Number(r.avg_cost),C.costCount++)}const u=await l.listAll("inventory_movement_lines",{filter:`movement_id.status = "applied" && movement_id.date >= "${t}"`,expand:"movement_id"}),A=new Map;for(const r of u){const E=(a=r.expand)==null?void 0:a.movement_id;if(!E)continue;const C=r.product_id;A.has(C)||A.set(C,{periodIn:0,periodOut:0,postIn:0,postOut:0,outCostSum:0});const h=A.get(C),N=Number(r.qty||0),k=Number(r.unit_cost||((s=(n=r.expand)==null?void 0:n.product_id)==null?void 0:s.cost_price)||0),j=(E.date||"")>i;let S=!1,O=!1;f?E.mov_type==="TRASLADO"?E.dest_warehouse_id===f?S=!0:E.warehouse_id===f&&(O=!0):E.warehouse_id===f&&(S=E.mov_type==="ENTRADA"||E.mov_type==="AJUSTE_POSITIVO",O=E.mov_type==="SALIDA"||E.mov_type==="AJUSTE_NEGATIVO"):E.mov_type!=="TRASLADO"&&(S=E.mov_type==="ENTRADA"||E.mov_type==="AJUSTE_POSITIVO",O=E.mov_type==="SALIDA"||E.mov_type==="AJUSTE_NEGATIVO"),S?j?h.postIn+=N:h.periodIn+=N:O&&(j?h.postOut+=N:(h.periodOut+=N,h.outCostSum+=N*k))}const g=[],I=Math.max(1,Math.round((new Date(i).getTime()-new Date(t).getTime())/(1e3*60*60*24))+1);for(const r of m){const E=A.get(r.id)||{periodIn:0,periodOut:0,postIn:0,postOut:0,outCostSum:0},C=w.get(r.id)||{qty:0,costSum:0,costCount:0};let h=0;C.costCount>0?h=C.costSum/C.costCount:h=Number(r.cost_price||0),h=Math.round(h*100)/100;const N=C.qty-E.postIn+E.postOut,k=N-E.periodIn+E.periodOut,B=Math.max(0,(k+N)/2),j=Math.round(B*h*100)/100,S=E.periodOut,O=E.outCostSum>0?Math.round(E.outCostSum*100)/100:Math.round(S*h*100)/100;let D=0,F="0.00",L=0,d="—",_="";j>0?(D=O/j,F=fmtN(D),D>0&&(L=I/D,d=`${fmtN(L)} días`)):O>0&&(D=99.9,F="Alta",L=0,d="0 días"),S===0?_="Sin movimiento (Inventario estancado)":L<=30?_="Alta rotación: Monitorear stock para evitar rotura":L>30&&L<=90?_="Rotación saludable":L>90&&L<=180?_="Rotación lenta: Reducir compras":_="Exceso de stock: Liquidar excedentes",N<(r.stock_min??0)?_+=" | ¡Bajo mínimo!":r.stock_max!==null&&N>r.stock_max&&(_+=" | Exceso sobre máx"),g.push({id:r.id,sku:r.code,name:r.name,qtyInitial:k,qtyIn:E.periodIn,qtyOut:S,qtyFinal:N,cost:h,valOut:O,qtyAvg:B,valAvg:j,turnoverRate:D,turnoverStr:F,dsi:L,dsiStr:d,suggestion:_})}g.sort((r,E)=>E.turnoverRate-r.turnoverRate),window._lastTurnoverAnalysisData=g,window._lastTurnoverWhName=f?b.get(f):"Todas las Bodegas",window._lastTurnoverPeriod=`Desde ${t} hasta ${i} (${I} días)`,y.innerHTML=`
      <table class="w-full text-xs data-table">
        <thead class="bg-blue-50 sticky top-0 z-10 border-b border-blue-200">
          <tr>
            <th class="p-2 text-left">Código</th>
            <th class="p-2 text-left">Producto</th>
            <th class="p-2 text-right">Cant. Inicial</th>
            <th class="p-2 text-right">Consumo Qty</th>
            <th class="text-right p-2">Valor COGS</th>
            <th class="text-right p-2">Stock Prom.</th>
            <th class="text-right p-2">Rotación (Veces)</th>
            <th class="text-right p-2">Permanencia (DSI)</th>
            <th class="p-2 text-left">Sugerencia</th>
          </tr>
        </thead>
        <tbody>
          ${g.map(r=>`
            <tr class="hover:bg-gray-50 border-b border-gray-100">
              <td class="p-2 font-mono text-xs text-blue-800 font-semibold">${esc(r.sku)}</td>
              <td class="p-2 text-xs font-medium">${esc(r.name)}</td>
              <td class="p-2 text-right text-gray-500">${fmtN(r.qtyInitial)}</td>
              <td class="p-2 text-right font-semibold text-gray-700">${fmtN(r.qtyOut)}</td>
              <td class="p-2 text-right">${fmt(r.valOut)}</td>
              <td class="p-2 text-right text-gray-500">${fmtN(r.qtyAvg)}</td>
              <td class="p-2 text-right font-bold text-blue-700">${r.turnoverStr}</td>
              <td class="p-2 text-right font-bold text-purple-700">${r.dsiStr}</td>
              <td class="p-2 text-xs text-gray-600 max-w-xs truncate" title="${esc(r.suggestion)}">${esc(r.suggestion)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `,e&&(e.disabled=!1),c&&(c.disabled=!1)}catch(l){y.innerHTML=`<div class="p-6 text-center text-red-500">Error: ${esc(l.message)}</div>`}finally{o&&(o.disabled=!1,o.innerHTML='<i class="fas fa-arrows-spin"></i> Ejecutar Análisis')}}}window._updateTomaFisicaSystemStock=Jt;window._openTomaFisicaModal=Yt;window._downloadTomaFisicaTemplate=Qt;window._handleTomaFisicaExcelUpload=Xt;window._saveTomaFisica=Zt;window._printReport=_printReport;window._exportReport=_exportReport;window._printHTMLReport=ct;window._openRevalorizacionModal=te;window._analyzeRevaluation=ee;window._applyRevaluation=oe;window._openRotacionModal=ae;window._runRotacionAnalysis=se;async function ne(){const t=at(),[i,f,o,y]=await Promise.all([API.getProducts({activeOnly:!0}),API.getWarehouses(!0),API.getAccounts(!1),t.listAll("transaction_types",{filter:"active=true",sort:"code"})]),e=i.filter(s=>s.type==="BIEN"),c=o.filter(s=>s.level>=3&&s.active).sort((s,l)=>(s.code||"").localeCompare(l.code||"")),a=`
    <div class="space-y-4" style="font-family:'Segoe UI',sans-serif">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div class="form-group">
          <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Tipo de Documento <span class="text-red-500">*</span></label>
          <select id="imp-inv-tx-type" class="form-input text-xs w-full">
            ${y.map(s=>`<option value="${esc(s.id)}" ${s.code==="AP"?"selected":""}>${esc(s.code)} — ${esc(s.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Bodega de Destino <span class="text-red-500">*</span></label>
          <select id="imp-inv-wh" class="form-input text-xs w-full">
            <option value="">— Seleccionar —</option>
            ${f.map(s=>`<option value="${esc(s.id)}">${esc(s.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Fecha de Registro <span class="text-red-500">*</span></label>
          <input id="imp-inv-date" type="date" class="form-input text-xs w-full" value="${todayStr()}">
        </div>
        <div class="form-group">
          <label class="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">Cuenta de Contrapartida <span class="text-red-500">*</span></label>
          <select id="imp-inv-acc" class="form-input text-xs w-full">
            <option value="">— Seleccionar Cuenta —</option>
            ${c.map(s=>`<option value="${esc(s.id)}">${esc(s.code)} — ${esc(s.name)}</option>`).join("")}
          </select>
        </div>
      </div>

      <!-- Barra de Acciones (Descargar plantilla + Cargar) -->
      <div class="flex flex-col sm:flex-row gap-2 items-center justify-between bg-gray-50 p-2.5 rounded-xl border border-gray-200">
        <div class="text-xs text-gray-500 font-medium">
          Carga existencias y costos unitarios reales en lote desde un archivo Excel/CSV.
        </div>
        <div class="flex gap-2 w-full sm:w-auto justify-end flex-shrink-0">
          <button class="btn btn-outline py-1.5 px-3 text-xs flex items-center gap-1.5 border-green-200 text-green-700 hover:bg-green-50" onclick="window._downloadImportInventarioTemplate()">
            <i class="fas fa-file-excel text-green-600"></i> Descargar Plantilla
          </button>
          <label class="btn btn-outline py-1.5 px-3 text-xs flex items-center gap-1.5 cursor-pointer border-blue-200 text-blue-700 hover:bg-blue-50">
            <i class="fas fa-file-import text-blue-600"></i> Seleccionar Archivo
            <input type="file" id="imp-inv-excel-input" accept=".xlsx,.xls,.csv" class="hidden" onchange="window._handleImportInventarioExcelUpload(this)">
          </label>
        </div>
      </div>

      <!-- Vista Previa de Productos Cargados -->
      <div id="imp-inv-preview-container" class="hidden font-sans">
        <h5 class="font-bold text-xs text-gray-700 mb-2 uppercase tracking-wide">Vista Previa de Carga</h5>
        <div class="border border-gray-200 rounded-xl overflow-hidden shadow-inner max-h-[250px] overflow-y-auto bg-white">
          <table class="w-full text-xs data-table">
            <thead class="bg-gray-50 sticky top-0 z-10 border-b border-gray-200">
              <tr>
                <th class="p-2 text-left">Fila</th>
                <th class="p-2 text-left">Código</th>
                <th class="p-2 text-left">Nombre</th>
                <th class="p-2 text-right">Cantidad</th>
                <th class="p-2 text-right">Costo Unit.</th>
                <th class="p-2 text-right">Subtotal</th>
                <th class="p-2 text-center">Estado</th>
              </tr>
            </thead>
            <tbody id="imp-inv-tbody"></tbody>
          </table>
        </div>
        <div class="mt-2.5 flex items-center justify-between text-xs font-semibold bg-blue-50/50 p-2.5 rounded-xl border border-blue-100" style="color:#1E3A8A">
          <div>Ítems Válidos: <span id="imp-inv-val-count">0</span> / <span id="imp-inv-tot-count">0</span></div>
          <div>Costo Total: <span id="imp-inv-tot-value">$0.00</span></div>
        </div>
      </div>
    </div>
  `,n=`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary hidden" id="btn-imp-inv-save" onclick="window._saveImportInventario()">
      <i class="fas fa-bolt mr-1"></i>Ejecutar Carga Masiva
    </button>
  `;window._importedInvRows=[],window._importInventarioProducts=e,openModal("Carga Masiva de Inventarios (Excel/CSV)",a,n,!0)}function ie(){const t=[{key:"codigo",label:"codigo (REQUERIDO)"},{key:"cantidad",label:"cantidad (REQUERIDO)"},{key:"costo_unitario",label:"costo_unitario (REQUERIDO)"},{key:"detalles",label:"detalles (opcional)"}],i=[{codigo:"P-001",cantidad:100,costo_unitario:5e3,detalles:"Inventario de apertura"},{codigo:"P-002",cantidad:50,costo_unitario:12e3,detalles:"Compra de inventario inicial"}];window.exportToExcel(i,t,"plantilla_carga_inventarios")}async function le(t){var n;const i=(n=t.files)==null?void 0:n[0];if(!i)return;const f=document.getElementById("btn-imp-inv-save"),o=document.getElementById("imp-inv-tbody"),y=document.getElementById("imp-inv-preview-container"),e=document.getElementById("imp-inv-val-count"),c=document.getElementById("imp-inv-tot-count"),a=document.getElementById("imp-inv-tot-value");if(!(!o||!y)){showToast("Procesando archivo Excel...","info");try{const s=await i.arrayBuffer(),l=window._massTxParseExcel(s),m=Array.isArray(l)?l:(l==null?void 0:l.rows)||[],p=window._importInventarioProducts||[],x=new Map(p.map(u=>[String(u.code||"").toUpperCase().trim(),u])),b=[];let v=0,w=0;m.forEach((u,A)=>{const g=A+2,I=String(u.codigo||"").toUpperCase().trim(),r=parseFloat(u.cantidad),E=parseFloat(u.costo_unitario||u.costo),C=String(u.detalles||u.detalle||"").trim(),h=x.get(I);let N="",k=!0,B="";I?h?isNaN(r)||r<=0?(k=!1,B="Cantidad inválida"):isNaN(E)||E<0?(k=!1,B="Costo inválido"):h.inventory_account_id||(k=!1,B="Sin cuenta inventario"):(k=!1,B="No encontrado"):(k=!1,B="Código vacío");const j=k?r:0,S=k?E:0,O=j*S;k?(v++,w+=O,N='<span class="badge badge-green">Válido</span>'):N=`<span class="badge badge-red" title="${esc(B)}">${esc(B)}</span>`,b.push({rowNo:g,code:I||"—",name:h?h.name:"—",qty:j,cost:S,subtotal:O,details:C,productId:(h==null?void 0:h.id)||null,inventoryAccId:(h==null?void 0:h.inventory_account_id)||null,isValid:k,statusHtml:N})}),window._importedInvRows=b,o.innerHTML=b.map(u=>`
        <tr class="${u.isValid?"":"bg-red-50/50"}">
          <td class="p-2 text-center text-gray-500 font-mono">${u.rowNo}</td>
          <td class="p-2 font-mono font-medium">${esc(u.code)}</td>
          <td class="p-2">${esc(u.name)}</td>
          <td class="p-2 text-right font-semibold">${u.isValid?fmtN(u.qty):"—"}</td>
          <td class="p-2 text-right">${u.isValid?fmt(u.cost):"—"}</td>
          <td class="p-2 text-right font-semibold">${u.isValid?fmt(u.subtotal):"—"}</td>
          <td class="p-2 text-center">${u.statusHtml}</td>
        </tr>
      `).join(""),e.textContent=String(v),c.textContent=String(b.length),a.textContent=fmt(w),y.classList.remove("hidden"),v>0?f==null||f.classList.remove("hidden"):f==null||f.classList.add("hidden"),showToast(`Procesado: ${v} filas válidas de ${b.length} encontradas.`,"success")}catch(s){showToast(`Error al leer el archivo: ${s.message}`,"error")}finally{t.value=""}}}async function re(){var c;const t=getSelectVal("imp-inv-wh"),i=getInputVal("imp-inv-date"),f=getSelectVal("imp-inv-acc");if(!t)return showToast("Selecciona la bodega de destino.","warning");if(!i)return showToast("La fecha de registro es obligatoria.","warning");if(!f)return showToast("Selecciona la cuenta contable de contrapartida.","warning");const y=(window._importedInvRows||[]).filter(a=>a.isValid);if(!y.length)return showToast("No hay filas válidas para cargar.","warning");const e=document.getElementById("btn-imp-inv-save");e&&(e.disabled=!0,e.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Procesando Carga...');try{const a=at(),n=new Map;y.forEach(h=>{const N=h.inventoryAccId,k=n.get(N)||0;n.set(N,k+h.subtotal)});let s=0;const l=[];let m=1;n.forEach((h,N)=>{const k=Math.round(h*100)/100;k<=0||(s+=k,l.push({account_id:N,debit:k,credit:0,description:"Carga masiva de inventario - Ingreso mercancía",line_order:m++}))});const p=Math.round(s*100)/100;if(p<=0)throw new Error("El valor total neto cargado es $0. No se requiere registro contable.");l.push({account_id:f,debit:0,credit:p,description:"Contrapartida de carga masiva de inventarios",line_order:m++});const x=localStorage.getItem("active_branch_id"),b=a.currentUser;let v=x&&x!=="TODAS"?x:(b==null?void 0:b.default_branch_id)||null;if(!v){const h=await a.listAll("branches").catch(()=>[]);h.length>0&&(v=h[0].id)}const w=(c=document.getElementById("imp-inv-tx-type"))==null?void 0:c.value;if(!w)throw new Error("El tipo de documento es obligatorio.");const A=(await a.get("transaction_types",w)).code||"AJ",g=String(Date.now()).slice(-4),I=`${A}-${i.replaceAll("-","")}-${g}`,r=await API.createTransaction({tx_type_id:w,number:I,date:i,description:"Carga masiva de inventario en bodega",status:"draft",payment_days:0,cross_enabled:!1,branch_id:v||null},l),E=await API.getNextInventoryMovementNumber(i,"ENTRADA"),C=await a.create("inventory_movements",{number:E,mov_type:"ENTRADA",date:i,warehouse_id:t,notes:`Carga masiva de inventario - Ref Tx ${I}`,status:"draft",tx_id:r.id,branch_id:v||null});for(let h=0;h<y.length;h++){const N=y[h];await a.create("inventory_movement_lines",{movement_id:C.id,product_id:N.productId,qty:N.qty,unit_cost:N.cost,notes:N.details||`Carga masiva - Fila Excel ${N.rowNo}`,line_order:h+1})}await API.applyInventoryMovement(C.id),await a.update("transactions",r.id,{status:"active"}),showToast(`Inventario cargado exitosamente. Se ingresaron ${y.length} productos.`,"success"),closeModal(),window.reloadTab?window.reloadTab("inventario-stock"):nt(void 0,"stock")}catch(a){showToast(`Error al ejecutar la carga: ${a.message}`,"error")}finally{e&&(e.disabled=!1,e.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar Carga Masiva')}}window._openImportInventarioModal=ne;window._downloadImportInventarioTemplate=ie;window._handleImportInventarioExcelUpload=le;window._saveImportInventario=re;window._toggleCodificacionFields=t=>{const i=document.getElementById("cfg-cod-fields");i&&(i.style.display=t?"":"none")};async function Ft(){var i,f,o,y,e,c;const t=document.getElementById("btn-save-unified-cfg");t&&(t.disabled=!0,t.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Guardando...');try{const a=((i=document.getElementById("cfg-cod-auto"))==null?void 0:i.checked)||!1,n=(((f=document.getElementById("cfg-cod-prefix"))==null?void 0:f.value)||"").trim().toUpperCase(),s=parseInt(((o=document.getElementById("cfg-cod-consecutive"))==null?void 0:o.value)||"1"),l=parseInt(((y=document.getElementById("cfg-cod-digits"))==null?void 0:y.value)||"4");if(a){if(isNaN(s)||s<1)throw new Error("El consecutivo debe ser un número entero mayor o igual a 1.");if(isNaN(l)||l<1||l>10)throw new Error("Los dígitos de relleno deben ser un número entre 1 y 10.")}const m={auto_code:a,prefix:n,consecutive:s,digits:l};await API.setSetting("product_config_v1",JSON.stringify(m));const p=((e=document.getElementById("inv-cfg-allow-negative"))==null?void 0:e.checked)||!1,x=parseFloat(((c=document.getElementById("inv-cfg-default-iva"))==null?void 0:c.value)||"19"),b=isNaN(x)?19:x,v=document.querySelector('input[name="inv-costing-scope"]:checked'),w=v?v.value:"GLOBAL",u={allow_negative_stock:p,default_iva_rate:b,costing_scope:w};await API.setSetting("inventory_settings_v1",JSON.stringify(u)),showToast("Configuración de productos e inventario guardada correctamente.","success"),closeModal(),window.reloadTab?window.reloadTab("inventario-stock"):nt(void 0,"stock")}catch(a){showToast(`Error al guardar: ${a.message}`,"error")}finally{t&&(t.disabled=!1,t.innerHTML='<i class="fas fa-floppy-disk mr-1.5"></i>Guardar Configuración')}}window.openUnifiedInventoryConfigModal=_t;window.openInventoryConfigModal=_t;window._openConfigCodificacionModal=_t;window._saveUnifiedInventoryConfig=Ft;window._saveConfigCodificacion=Ft;async function ce(t,i){if(confirm(`¿Estás seguro de que deseas eliminar permanentemente el movimiento ${i}? Esta acción borrará el registro y sus líneas en la base de datos.`))try{const f=at(),o=await API.getInventoryMovementLines(t);for(const y of o)await f.delete("inventory_movement_lines",y.id);await f.delete("inventory_movements",t),showToast(`Movimiento ${i} eliminado exitosamente.`,"success"),window.reloadTab?window.reloadTab("inventario-movimientos"):nt(void 0,"movimientos")}catch(f){showToast(`Error al eliminar: ${f.message}`,"error")}}async function ut(t,i={}){t.innerHTML='<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando panel de consignaciones...</div>';try{const[f,o,y]=await Promise.all([API.getWarehouses(!1),API.getConsignmentSettlements({perPage:200}),API.getInventoryStock()]),e=f.filter(m=>m.is_consignment),c=e.filter(m=>m.consignment_type==="INBOUND").map(m=>m.id),a=e.filter(m=>m.consignment_type==="OUTBOUND").map(m=>m.id),n=y.filter(m=>c.includes(m.warehouse_id)).reduce((m,p)=>m+(p.qty_on_hand||0)*(p.avg_cost||0),0),s=y.filter(m=>a.includes(m.warehouse_id)).reduce((m,p)=>m+(p.qty_on_hand||0)*(p.avg_cost||0),0),l=o.items.filter(m=>m.status==="draft").length;t.innerHTML=`
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <div class="bg-white rounded-2xl border p-4 shadow-sm flex items-center gap-4" style="border-color:#F0F0F0">
          <div class="rounded-xl p-3 bg-emerald-50 text-emerald-600"><i class="fas fa-handshake text-xl"></i></div>
          <div>
            <p class="text-xs text-gray-500 uppercase font-bold">Consignación Proveedores</p>
            <h4 class="text-lg font-bold text-gray-800">${fmt(n)}</h4>
            <p class="text-[10px] text-gray-400">Stock físico de terceros en nuestras bodegas</p>
          </div>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm flex items-center gap-4" style="border-color:#F0F0F0">
          <div class="rounded-xl p-3 bg-violet-50 text-violet-600"><i class="fas fa-truck-ramp-box text-xl"></i></div>
          <div>
            <p class="text-xs text-gray-500 uppercase font-bold">Consignación Clientes</p>
            <h4 class="text-lg font-bold text-gray-800">${fmt(s)}</h4>
            <p class="text-[10px] text-gray-400">Stock nuestro entregado en custodia</p>
          </div>
        </div>
        <div class="bg-white rounded-2xl border p-4 shadow-sm flex items-center gap-4" style="border-color:#F0F0F0">
          <div class="rounded-xl p-3 bg-amber-50 text-amber-600"><i class="fas fa-file-invoice text-xl"></i></div>
          <div>
            <p class="text-xs text-gray-500 uppercase font-bold">Liquidaciones Pendientes</p>
            <h4 class="text-lg font-bold text-gray-800">${l}</h4>
            <p class="text-[10px] text-gray-400">Borradores pendientes de contabilización</p>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between gap-3 mb-4 w-full">
        <h4 class="text-sm font-bold text-gray-800"><i class="fas fa-history mr-1.5 text-gray-400"></i>Historial de Liquidaciones</h4>
        <div class="flex gap-2">
          ${can("canWrite")?`
            <button class="btn btn-primary" onclick="openConsignmentSettlementWizard()"><i class="fas fa-calculator mr-1.5"></i>Nueva Liquidación</button>
          `:""}
        </div>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table">
            <thead>
              <tr>
                <th>Número</th>
                <th>Tipo</th>
                <th>Tercero</th>
                <th>Bodega</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Vínculo Doc.</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${o.items.length?o.items.map(m=>{var w,u,A,g,I,r,E,C;const p=m.status==="posted"?"badge-green":m.status==="voided"?"badge-orange":"badge-gray",x=m.status==="posted"?"Aplicada":m.status==="voided"?"Anulada":"Borrador",b=m.type==="INBOUND"?'<span class="text-emerald-700 font-medium"><i class="fas fa-arrow-down mr-1"></i>Proveedor (Inbound)</span>':'<span class="text-violet-700 font-medium"><i class="fas fa-arrow-up mr-1"></i>Cliente (Outbound)</span>';let v="—";return m.invoice_id?v=`<a href="#" onclick="closeModal(); (window as any).seeInvoiceDetail && (window as any).seeInvoiceDetail('${m.invoice_id}'); return false;" class="text-blue-600 hover:underline"><i class="fas fa-file-invoice mr-1 text-xs"></i>FV-${((u=(w=m.expand)==null?void 0:w.invoice_id)==null?void 0:u.number)||"Venta"}</a>`:m.purchase_invoice_id&&(v=`<a href="#" onclick="closeModal(); (window as any).seePurchaseDetail && (window as any).seePurchaseDetail('${m.purchase_invoice_id}'); return false;" class="text-blue-600 hover:underline"><i class="fas fa-file-invoice mr-1 text-xs"></i>FC-${((g=(A=m.expand)==null?void 0:A.purchase_invoice_id)==null?void 0:g.number)||"Compra"}</a>`),`
                  <tr>
                    <td><span class="font-mono font-semibold" style="color:#7C3AED">${esc(m.number)}</span></td>
                    <td>${b}</td>
                    <td>${esc(((r=(I=m.expand)==null?void 0:I.third_party_id)==null?void 0:r.name)||"—")}</td>
                    <td>${esc(((C=(E=m.expand)==null?void 0:E.warehouse_id)==null?void 0:C.name)||"—")}</td>
                    <td>${esc(m.date)}</td>
                    <td><span class="badge ${p}">${x}</span></td>
                    <td>${v}</td>
                    <td>
                      <div class="flex gap-1.5">
                        <button class="btn btn-outline btn-sm" onclick="viewConsignmentSettlementDetail('${esc(m.id)}')" title="Ver detalle"><i class="fas fa-eye"></i></button>
                        ${m.status==="draft"&&can("canWrite")?`
                          <button class="btn btn-primary btn-sm" onclick="applyConsignmentSettlement('${esc(m.id)}')" title="Contabilizar"><i class="fas fa-check"></i></button>
                          <button class="btn btn-outline btn-sm text-red-600 border-red-200 hover:bg-red-50" onclick="deleteConsignmentSettlement('${esc(m.id)}', '${esc(m.number)}')" title="Eliminar"><i class="fas fa-trash-can"></i></button>
                        `:""}
                        ${m.status==="posted"&&can("canWrite")?`
                          <button class="btn btn-outline btn-sm text-orange-600 border-orange-200 hover:bg-orange-50" onclick="voidConsignmentSettlement('${esc(m.id)}', '${esc(m.number)}')" title="Anular"><i class="fas fa-ban"></i></button>
                        `:""}
                      </div>
                    </td>
                  </tr>
                `}).join(""):'<tr><td colspan="8" class="text-center py-10 text-gray-400"><i class="fas fa-handshake mr-2 text-lg"></i>No hay liquidaciones registradas en el sistema.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `}catch(f){t.innerHTML=`<div class="p-6 text-center text-red-500"><i class="fas fa-triangle-exclamation mr-2"></i>Error al cargar panel: ${esc(f.message)}</div>`}}async function de(){var t,i,f,o,y,e;openModal("Cargando...",'<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>',"",!0);try{const c=await API.getWarehouses(!1),a=c.filter(A=>A.is_consignment);openModal("Nueva Liquidación de Consignación",`
      <div id="cons-wizard-step1">
        <h4 class="text-sm font-bold text-gray-800 mb-3">Paso 1: Selección de Tercero y Bodega</h4>
        <div class="grid grid-cols-1 gap-4 mb-4">
          <div class="form-group">
            <label class="form-label">Tipo de Consignación <span class="text-red-500">*</span></label>
            <select id="wz-type" class="form-input">
              <option value="INBOUND">Inbound (Recibido de Proveedores)</option>
              <option value="OUTBOUND">Outbound (Entregado a Clientes/Vendedores)</option>
            </select>
          </div>
          <div class="form-group relative">
            <label class="form-label" id="wz-party-label">Proveedor <span class="text-red-500">*</span></label>
            <input type="hidden" id="wz-party-id" value="">
            <input type="text" id="wz-party-search" class="form-input" placeholder="Escribe para buscar..." autocomplete="off">
            <div id="wz-party-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:200px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:60"></div>
          </div>
          <div class="form-group">
            <label class="form-label">Bodega de Consignación <span class="text-red-500">*</span></label>
            <select id="wz-warehouse" class="form-input">
              <option value="">— Seleccionar Bodega —</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Fecha de Registro <span class="text-red-500">*</span></label>
            <input type="date" id="wz-date" class="form-input" value="${window.todayStr()}">
          </div>
          <div class="form-group">
            <label class="form-label">Bodega de Retorno (para Devoluciones)</label>
            <select id="wz-return-wh" class="form-input">
              <option value="">— Seleccionar Bodega de Devolución —</option>
              ${c.filter(A=>!A.is_consignment).map(A=>`<option value="${esc(A.id)}">${esc(A.name)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2 border-t pt-3">
          <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
          <button class="btn btn-primary" id="wz-btn-go-step2">Siguiente <i class="fas fa-arrow-right ml-1"></i></button>
        </div>
      </div>

      <div id="cons-wizard-step2" style="display:none;">
        <h4 class="text-sm font-bold text-gray-800 mb-2">Paso 2: Conciliación de Existencias</h4>
        <p class="text-xs text-gray-500 mb-4">Ingresa las cantidades vendidas/legalizadas y las devueltas. El stock restante se calculará de forma automática.</p>
        <div class="overflow-x-auto max-h-[350px] border rounded-xl mb-4" style="border-color:#F0F0F0">
          <table class="data-table text-xs">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Código</th>
                <th class="text-right">Stock Actual</th>
                <th class="text-right" style="width:110px">Cant. Vendida</th>
                <th class="text-right" style="width:110px">Cant. Devuelta</th>
                <th class="text-right">Nuevo Stock</th>
                <th class="text-right">Costo/Precio</th>
              </tr>
            </thead>
            <tbody id="wz-step2-tbody"></tbody>
          </table>
        </div>
        <div class="flex justify-between items-center border-t pt-3">
          <button class="btn btn-outline" id="wz-btn-back-step1"><i class="fas fa-arrow-left mr-1"></i> Atrás</button>
          <div class="flex gap-2">
            <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
            <button class="btn btn-primary" id="wz-btn-go-step3">Siguiente <i class="fas fa-arrow-right ml-1"></i></button>
          </div>
        </div>
      </div>

      <div id="cons-wizard-step3" style="display:none;">
        <h4 class="text-sm font-bold text-gray-800 mb-3">Paso 3: Confirmación y Resumen</h4>
        <div class="bg-violet-50/20 border border-violet-100/50 rounded-xl p-4 mb-4 text-xs">
          <div class="grid grid-cols-2 gap-y-2">
            <span class="text-gray-500">Tipo:</span><span class="font-bold text-gray-800" id="wz-summary-type"></span>
            <span class="text-gray-500">Tercero:</span><span class="font-bold text-gray-800" id="wz-summary-party"></span>
            <span class="text-gray-500">Bodega Consignación:</span><span class="font-bold text-gray-800" id="wz-summary-wh"></span>
            <span class="text-gray-500">Fecha:</span><span class="font-bold text-gray-800" id="wz-summary-date"></span>
            <span class="text-gray-500">Total Liquidado:</span><span class="font-bold text-violet-700 text-sm" id="wz-summary-total"></span>
          </div>
        </div>
        <div class="form-group mb-4">
          <label class="form-label">Observaciones / Notas</label>
          <textarea id="wz-notes" class="form-input" rows="2" placeholder="Notas opcionales para la liquidación"></textarea>
        </div>
        <div class="flex justify-between items-center border-t pt-3">
          <button class="btn btn-outline" id="wz-btn-back-step2"><i class="fas fa-arrow-left mr-1"></i> Atrás</button>
          <div class="flex gap-2">
            <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
            <button class="btn btn-primary" id="wz-btn-save-draft"><i class="fas fa-floppy-disk mr-1"></i> Guardar Borrador</button>
            <button class="btn btn-success" id="wz-btn-post"><i class="fas fa-check-double mr-1"></i> Contabilizar Ahora</button>
          </div>
        </div>
      </div>
      `,"",!1);const n=document.getElementById("wz-type"),s=document.getElementById("wz-party-search"),l=document.getElementById("wz-party-id"),m=document.getElementById("wz-party-results"),p=document.getElementById("wz-warehouse"),x=document.getElementById("wz-party-label"),b=()=>{const A=n.value,g=l.value;p.innerHTML='<option value="">— Seleccionar Bodega —</option>',a.filter(r=>r.consignment_type===A&&(r.linked_third_party_id===g||!r.linked_third_party_id)).forEach(r=>{p.innerHTML+=`<option value="${esc(r.id)}">${esc(r.name)}</option>`})};n.addEventListener("change",()=>{x.textContent=n.value==="INBOUND"?"Proveedor *":"Cliente / Vendedor *",s.value="",l.value="",b()});let v=null;s.addEventListener("input",()=>{clearTimeout(v);const A=s.value.trim();if(!A){l.value="",m.style.display="none",b();return}v=setTimeout(async()=>{try{const r=`active=true && ${n.value==="INBOUND"?'type="PROVEEDOR"':'(type="CLIENTE" || type="EMPLEADO")'} && (name ~ "${pb.escapeFilterValue(A)}" || doc_number ~ "${pb.escapeFilterValue(A)}")`,E=await pb.list("third_parties",{page:1,perPage:10,filter:r,sort:"name"});E.items.length?(m.innerHTML=E.items.map(C=>`
              <div class="p-2.5 hover:bg-gray-50 cursor-pointer text-xs border-b border-gray-100 last:border-0" data-id="${esc(C.id)}" data-name="${esc(C.name)}">
                <span class="font-semibold text-gray-700">${esc(C.name)}</span>
                <span class="text-gray-400 ml-1">(${esc(C.doc_number||"")})</span>
              </div>
            `).join(""),m.querySelectorAll("[data-id]").forEach(C=>{C.addEventListener("click",()=>{l.value=C.dataset.id,s.value=C.dataset.name,m.style.display="none",b()})})):m.innerHTML='<div class="p-3 text-xs text-gray-400 text-center">No se encontraron resultados</div>',m.style.display="block"}catch(g){console.error("Error al buscar tercero:",g)}},250)}),document.addEventListener("click",A=>{!s.contains(A.target)&&!m.contains(A.target)&&(m.style.display="none")}),b();let w=[];(t=document.getElementById("wz-btn-go-step2"))==null||t.addEventListener("click",async()=>{const A=n.value,g=l.value,I=p.value,r=document.getElementById("wz-date").value;if(!g)return showToast("Selecciona el tercero relacionado","warning");if(!I)return showToast("Selecciona la bodega de consignación","warning");if(!r)return showToast("La fecha es obligatoria","warning");const E=document.getElementById("wz-step2-tbody");if(E){E.innerHTML='<tr><td colspan="7" class="text-center py-6 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando saldos...</td></tr>',document.getElementById("cons-wizard-step1").style.display="none",document.getElementById("cons-wizard-step2").style.display="block";try{const C=await API.getInventoryStock({warehouseId:I});let h=C;if(A==="INBOUND"&&g&&(h=C.filter(k=>{var B,j;return((j=(B=k.expand)==null?void 0:B.product_id)==null?void 0:j.consignment_supplier_id)===g})),w=h,!h.length){E.innerHTML='<tr><td colspan="7" class="text-center py-6 text-gray-400"><i class="fas fa-boxes-stacked mr-2"></i>No hay existencias registradas de este proveedor en la bodega seleccionada.</td></tr>';return}E.innerHTML=C.map((k,B)=>{var F,L,d,_,P,M,T,R,U,H;const j=((L=(F=k.expand)==null?void 0:F.product_id)==null?void 0:L.name)||"—",S=((_=(d=k.expand)==null?void 0:d.product_id)==null?void 0:_.code)||"—",O=k.qty_on_hand||0,D=A==="INBOUND"?((M=(P=k.expand)==null?void 0:P.product_id)==null?void 0:M.consignment_cost)||((R=(T=k.expand)==null?void 0:T.product_id)==null?void 0:R.cost_price)||0:((H=(U=k.expand)==null?void 0:U.product_id)==null?void 0:H.base_price)||0;return`
            <tr data-stock-idx="${B}">
              <td class="font-semibold text-gray-700">${esc(j)}</td>
              <td class="font-mono text-[10px] text-gray-500">${esc(S)}</td>
              <td class="text-right font-semibold" id="wz-stock-${B}">${fmtN(O)}</td>
              <td><input type="number" id="wz-qty-sold-${B}" class="form-input text-xs text-right p-1 py-0.5 wz-calc-trigger" value="0" min="0" max="${O}" step="any"></td>
              <td><input type="number" id="wz-qty-ret-${B}" class="form-input text-xs text-right p-1 py-0.5 wz-calc-trigger" value="0" min="0" max="${O}" step="any"></td>
              <td class="text-right font-bold text-gray-600" id="wz-stock-new-${B}">${fmtN(O)}</td>
              <td class="text-right font-mono font-semibold" data-cost="${D}">${fmt(D)}</td>
            </tr>
          `}).join("");const N=k=>{const B=w[k].qty_on_hand||0,j=parseFloat(document.getElementById(`wz-qty-sold-${k}`).value||"0"),S=parseFloat(document.getElementById(`wz-qty-ret-${k}`).value||"0");if(j<0||S<0)return;const O=Math.max(0,B-j-S);document.getElementById(`wz-stock-new-${k}`).textContent=fmtN(O)};E.querySelectorAll(".wz-calc-trigger").forEach(k=>{k.addEventListener("input",B=>{const j=B.target.closest("tr"),S=parseInt(j.dataset.stockIdx);N(S)})})}catch(C){showToast("Error al cargar existencias: "+C.message,"error")}}}),(i=document.getElementById("wz-btn-back-step1"))==null||i.addEventListener("click",()=>{document.getElementById("cons-wizard-step2").style.display="none",document.getElementById("cons-wizard-step1").style.display="block"}),(f=document.getElementById("wz-btn-go-step3"))==null||f.addEventListener("click",()=>{var h,N,k,B,j,S,O,D;const A=n.value,g=s.value,I=p.options[p.selectedIndex].text,r=document.getElementById("wz-date").value;let E=0,C=!1;for(let F=0;F<w.length;F++){const L=parseFloat(document.getElementById(`wz-qty-sold-${F}`).value||"0"),d=parseFloat(document.getElementById(`wz-qty-ret-${F}`).value||"0"),_=w[F].qty_on_hand||0;if(L+d>_){showToast(`La cantidad liquidada/devuelta para el producto ${(N=(h=w[F].expand)==null?void 0:h.product_id)==null?void 0:N.name} supera el stock actual.`,"warning");return}if(L>0||d>0){C=!0;const P=A==="INBOUND"?((B=(k=w[F].expand)==null?void 0:k.product_id)==null?void 0:B.consignment_cost)||((S=(j=w[F].expand)==null?void 0:j.product_id)==null?void 0:S.cost_price)||0:((D=(O=w[F].expand)==null?void 0:O.product_id)==null?void 0:D.base_price)||0;E+=L*P}}if(!C)return showToast("Ingresa al menos una cantidad a liquidar o devolver.","warning");document.getElementById("wz-summary-type").textContent=A==="INBOUND"?"Inbound (De Proveedores)":"Outbound (A Clientes)",document.getElementById("wz-summary-party").textContent=g,document.getElementById("wz-summary-wh").textContent=I,document.getElementById("wz-summary-date").textContent=r,document.getElementById("wz-summary-total").textContent=fmt(E),document.getElementById("cons-wizard-step2").style.display="none",document.getElementById("cons-wizard-step3").style.display="block"}),(o=document.getElementById("wz-btn-back-step2"))==null||o.addEventListener("click",()=>{document.getElementById("cons-wizard-step3").style.display="none",document.getElementById("cons-wizard-step2").style.display="block"});const u=async(A=!1)=>{var S,O,D,F,L,d,_;const g=n.value,I=l.value,r=p.value,E=document.getElementById("wz-date").value,C=document.getElementById("wz-return-wh").value,h=document.getElementById("wz-notes").value.trim(),N=[];for(let P=0;P<w.length;P++){const M=parseFloat(document.getElementById(`wz-qty-sold-${P}`).value||"0"),T=parseFloat(document.getElementById(`wz-qty-ret-${P}`).value||"0"),R=g==="INBOUND"?((O=(S=w[P].expand)==null?void 0:S.product_id)==null?void 0:O.consignment_cost)||((F=(D=w[P].expand)==null?void 0:D.product_id)==null?void 0:F.cost_price)||0:((d=(L=w[P].expand)==null?void 0:L.product_id)==null?void 0:d.base_price)||0;(M>0||T>0)&&N.push({product_id:w[P].product_id,qty_sold:M,qty_returned:T,unit_cost:R,subtotal:M*R})}const k=localStorage.getItem("active_branch_id"),B=k&&k!=="TODAS"?k:((_=pb.currentUser)==null?void 0:_.default_branch_id)||null,j={type:g,third_party_id:I,warehouse_id:r,date:E,notes:h,return_warehouse_id:C||null,branch_id:B};try{const P=await API.createConsignmentSettlement(j,N);A?(await API.postConsignmentSettlement(P.id),showToast("Liquidación contabilizada exitosamente","success")):showToast("Liquidación guardada en borrador","success"),closeModal(),ut(document.getElementById("inv-tab-content"),{})}catch(P){showToast("Error al guardar: "+P.message,"error")}};(y=document.getElementById("wz-btn-save-draft"))==null||y.addEventListener("click",()=>u(!1)),(e=document.getElementById("wz-btn-post"))==null||e.addEventListener("click",()=>u(!0))}catch(c){showToast(c.message,"error")}}async function pe(t){var i,f,o,y,e,c,a,n;openModal("Cargando...",'<div class="p-6 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando...</div>',"",!0);try{const[s,l]=await Promise.all([pb.get("consignment_settlements",t,{expand:"third_party_id,warehouse_id,invoice_id,purchase_invoice_id"}),API.getConsignmentSettlementLines(t)]),m=s.status==="posted"?"badge-green":s.status==="voided"?"badge-orange":"badge-gray",p=s.status==="posted"?"Aplicada":s.status==="voided"?"Anulada":"Borrador",x=s.type==="INBOUND"?"Inbound (De Proveedores)":"Outbound (A Clientes)";let b="—";s.invoice_id?b=`<a href="#" onclick="closeModal(); (window as any).seeInvoiceDetail && (window as any).seeInvoiceDetail('${s.invoice_id}'); return false;" class="text-blue-600 hover:underline font-semibold"><i class="fas fa-file-invoice mr-1 text-xs"></i>FV-${((f=(i=s.expand)==null?void 0:i.invoice_id)==null?void 0:f.number)||s.invoice_id}</a>`:s.purchase_invoice_id&&(b=`<a href="#" onclick="closeModal(); (window as any).seePurchaseDetail && (window as any).seePurchaseDetail('${s.purchase_invoice_id}'); return false;" class="text-blue-600 hover:underline font-semibold"><i class="fas fa-file-invoice mr-1 text-xs"></i>FC-${((y=(o=s.expand)==null?void 0:o.purchase_invoice_id)==null?void 0:y.number)||s.purchase_invoice_id}</a>`);const v=l.reduce((w,u)=>w+(u.subtotal||0),0);openModal(`Liquidación — ${esc(s.number)}`,`
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs mb-4">
        <div><span class="form-label">Número</span><p class="font-mono font-semibold" style="color:#7C3AED">${esc(s.number)}</p></div>
        <div><span class="form-label">Tipo</span><p class="font-semibold text-gray-800">${x}</p></div>
        <div><span class="form-label">Fecha</span><p>${esc(s.date)}</p></div>
        <div><span class="form-label">Bodega Consignación</span><p>${esc(((c=(e=s.expand)==null?void 0:e.warehouse_id)==null?void 0:c.name)||"—")}</p></div>
        <div><span class="form-label">Estado</span><p><span class="badge ${m}">${p}</span></p></div>
        <div><span class="form-label">Tercero Relacionado</span><p>${esc(((n=(a=s.expand)==null?void 0:a.third_party_id)==null?void 0:n.name)||"—")}</p></div>
        <div><span class="form-label">Documento Relacionado</span><p>${b}</p></div>
        ${s.notes?`<div class="md:col-span-3"><span class="form-label">Notas</span><p>${esc(s.notes)}</p></div>`:""}
      </div>
      <div class="border rounded-xl overflow-hidden mb-2" style="border-color:#F0F0F0">
        <table class="data-table text-xs">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Código</th>
              <th class="text-right">Cant. Vendida</th>
              <th class="text-right">Cant. Devuelta</th>
              <th class="text-right">Precio/Costo Unit.</th>
              <th class="text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${l.map(w=>{var g,I,r,E;const u=((I=(g=w.expand)==null?void 0:g.product_id)==null?void 0:I.name)||"—",A=((E=(r=w.expand)==null?void 0:r.product_id)==null?void 0:E.code)||"—";return`
                <tr>
                  <td>${esc(u)}</td>
                  <td class="font-mono text-[10px] text-gray-500">${esc(A)}</td>
                  <td class="text-right">${fmtN(w.qty_sold)}</td>
                  <td class="text-right">${fmtN(w.qty_returned)}</td>
                  <td class="text-right">${fmt(w.unit_cost)}</td>
                  <td class="text-right font-semibold">${fmt(w.subtotal)}</td>
                </tr>
              `}).join("")}
          </tbody>
          <tfoot>
            <tr class="font-bold">
              <td colspan="5" class="text-right py-2">Total Consolidado:</td>
              <td class="text-right py-2 text-violet-700 font-bold">${fmt(v)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      `,'<button class="btn btn-primary" onclick="closeModal()">Cerrar</button>',!1)}catch(s){showToast("Error al cargar detalle: "+s.message,"error")}}async function ue(t){confirmDialog("Contabilizar Liquidación","¿Confirmas contabilizar esta liquidación? Se generará el documento contable de venta/compra y se descargarán las existencias físicamente.",async()=>{try{await API.postConsignmentSettlement(t),showToast("Liquidación contabilizada exitosamente.","success"),ut(document.getElementById("inv-tab-content"),{})}catch(i){showToast(i.message,"error")}})}async function me(t,i){confirmDialog("Anular Liquidación",`¿Confirmas anular la liquidación ${esc(i)}? Se anularán las facturas de venta/compra vinculadas y se revertirá el inventario.`,async()=>{try{await API.voidConsignmentSettlement(t),showToast("Liquidación anulada y transacciones revertidas.","success"),ut(document.getElementById("inv-tab-content"),{})}catch(f){showToast(f.message,"error")}})}async function be(t,i){confirmDialog("Eliminar Liquidación",`¿Confirmas eliminar permanentemente el borrador de la liquidación ${esc(i)}? Esta acción es irreversible.`,async()=>{try{const f=await API.getConsignmentSettlementLines(t);for(const o of f)await pb.delete("consignment_settlement_lines",o.id);await pb.delete("consignment_settlements",t),showToast("Borrador eliminado.","success"),ut(document.getElementById("inv-tab-content"),{})}catch(f){showToast(f.message,"error")}})}async function vt(t,i={}){var o,y,e,c,a;const f=t||document.getElementById("inv-tab-content");if(f){f.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando lotes y trazabilidad...</div>';try{const[n,s]=await Promise.all([API.getInventoryLots(),i.warehouses?i.warehouses:API.getWarehouses(!1)]);i.warehouses=s;const l=new Date,m=todayStr(),p=n.filter(g=>(Number(g.qty_on_hand)||0)>0),x=p.reduce((g,I)=>g+(Number(I.qty_on_hand)||0),0),b=n.filter(g=>!g.expiry_date||(Number(g.qty_on_hand)||0)<=0?!1:g.expiry_date.slice(0,10)<m),v=n.filter(g=>{if(!g.expiry_date||(Number(g.qty_on_hand)||0)<=0)return!1;const I=new Date(g.expiry_date.slice(0,10)),r=Math.ceil((I.getTime()-l.getTime())/(1e3*60*60*24));return r<=60&&r>=0}),w=p.reduce((g,I)=>g+(Number(I.qty_on_hand)||0)*(Number(I.unit_cost)||0),0);f.innerHTML=`
      <!-- KPIs -->
      <div class="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
        ${ot("Lotes con Stock",fmtN(p.length),"fas fa-barcode","#7C3AED","#EDE9FE")}
        ${ot("Unidades en Lotes",fmtN(x),"fas fa-cubes","#059669","#DCFCE7")}
        ${ot("Por Vencer (<60d)",v.length,"fas fa-clock","#D97706","#FEF3C7")}
        ${ot("Lotes Vencidos",b.length,"fas fa-triangle-exclamation","#DC2626","#FEE2E2")}
        ${ot("Valor Total en Lotes",fmt(w),"fas fa-coins","#7C3AED","#EDE9FE")}
      </div>

      <!-- Filtros -->
      <div class="bg-white rounded-2xl border p-3 mb-4 flex flex-wrap gap-3 items-center justify-between" style="border-color:#F0F0F0">
        <div class="flex flex-wrap gap-3 flex-1 items-center">
          <input id="lot-search-q" class="form-input min-w-48 text-xs py-1.5" placeholder="Buscar por referencia, nombre o lote...">
          <select id="lot-wh-filter" class="form-input text-xs py-1.5" style="max-width:200px">
            <option value="">Todas las bodegas</option>
            ${s.map(g=>`<option value="${esc(g.id)}">${esc(g.name)}</option>`).join("")}
          </select>
          <select id="lot-stock-filter" class="form-input text-xs py-1.5" style="max-width:180px">
            <option value="with_stock">Solo con existencias (>0)</option>
            <option value="all">Todos los lotes (historial)</option>
            <option value="zero">Agotados / Sin stock (=0)</option>
          </select>
          <select id="lot-expiry-filter" class="form-input text-xs py-1.5" style="max-width:180px">
            <option value="all">Todos los vencimientos</option>
            <option value="warning">🟡 Por vencer en < 60 días</option>
            <option value="expired">🔴 Lotes vencidos</option>
            <option value="valid">🟢 Lotes vigentes</option>
          </select>
        </div>
        <div class="flex items-center gap-2">
          <button id="btn-export-lots" class="btn btn-outline text-xs py-1.5 px-3">
            <i class="fas fa-file-excel mr-1.5 text-emerald-600"></i>Exportar CSV
          </button>
        </div>
      </div>

      <!-- Tabla de Lotes -->
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table text-xs" id="lots-table">
            <thead>
              <tr>
                <th style="min-width:220px">Producto & Referencia</th>
                <th>Nro. Lote</th>
                <th>Bodega</th>
                <th>F. Fabricación</th>
                <th>F. Vencimiento & FEFO</th>
                <th class="text-right">Stock Disponible</th>
                <th class="text-right">Costo Unitario</th>
                <th class="text-right">Valor Total</th>
                <th>Origen</th>
                <th class="text-center">Estado</th>
                <th class="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody id="lots-tbody">
            </tbody>
          </table>
        </div>
      </div>
    `;const u=()=>{var N,k,B,j;const g=((N=document.getElementById("lot-search-q"))==null?void 0:N.value.toLowerCase().trim())||"",I=((k=document.getElementById("lot-wh-filter"))==null?void 0:k.value)||"",r=((B=document.getElementById("lot-stock-filter"))==null?void 0:B.value)||"with_stock",E=((j=document.getElementById("lot-expiry-filter"))==null?void 0:j.value)||"all",C=n.filter(S=>{var P;const O=(P=S.expand)==null?void 0:P.product_id,D=((O==null?void 0:O.name)||"").toLowerCase(),F=((O==null?void 0:O.code)||"").toLowerCase(),L=(S.lot_number||"").toLowerCase(),d=(S.notes||"").toLowerCase();if(g&&!D.includes(g)&&!F.includes(g)&&!L.includes(g)&&!d.includes(g)||I&&S.warehouse_id!==I)return!1;const _=Number(S.qty_on_hand)||0;if(r==="with_stock"&&_<=0||r==="zero"&&_>0)return!1;if(E!=="all"){if(!S.expiry_date)return!1;const M=new Date(S.expiry_date.slice(0,10)),T=Math.ceil((M.getTime()-l.getTime())/(1e3*60*60*24));if(E==="expired"&&T>=0||E==="warning"&&(T<0||T>60)||E==="valid"&&T<=60)return!1}return!0}),h=document.getElementById("lots-tbody");if(h){if(!C.length){h.innerHTML=`
          <tr>
            <td colspan="11" class="text-center py-12" style="color:#9CA3AF">
              <i class="fas fa-barcode text-3xl mb-2 text-slate-300 block"></i>
              No se encontraron lotes que coincidan con los filtros aplicados.
            </td>
          </tr>
        `;return}h.innerHTML=C.map(S=>{var J,W,X,q;const O=(J=S.expand)==null?void 0:J.product_id,D=((W=S.expand)==null?void 0:W.warehouse_id)||s.find(V=>V.id===S.warehouse_id),F=(X=S.expand)==null?void 0:X.import_id,L=(q=S.expand)==null?void 0:q.supplier_id,d=Number(S.qty_on_hand)||0,_=Number(S.initial_qty)||d,P=Number(S.unit_cost)||0,M=d*P,T=(O==null?void 0:O.unit)||"UND",R=_>0?Math.min(100,Math.max(0,Math.round(d/_*100))):0;let U='<span class="text-slate-400">Sin vencimiento</span>';if(S.expiry_date){const V=new Date(S.expiry_date.slice(0,10)),z=Math.ceil((V.getTime()-l.getTime())/(1e3*60*60*24));z<0?U=`<span class="badge badge-red font-bold text-[11px]"><i class="fas fa-circle-xmark mr-1"></i>${S.expiry_date.slice(0,10)} (Venció hace ${Math.abs(z)}d)</span>`:z<=60?U=`<span class="badge badge-orange font-bold text-[11px]"><i class="fas fa-clock mr-1"></i>${S.expiry_date.slice(0,10)} (Vence en ${z}d)</span>`:U=`<span class="badge badge-green font-bold text-[11px]"><i class="fas fa-check-circle mr-1"></i>${S.expiry_date.slice(0,10)} (${z}d)</span>`}let H='<span class="badge badge-emerald">Activo</span>';return S.status==="quarantine"?H='<span class="badge badge-amber">Cuarentena</span>':S.status==="expired"?H='<span class="badge badge-rose font-bold">Vencido</span>':(S.status==="depleted"||S.status==="closed"||d<=0)&&(H='<span class="badge badge-slate">Agotado</span>'),`
          <tr>
            <td class="font-medium">
              <div class="font-bold text-slate-900">${O?`${esc(O.code)} - ${esc(O.name)}`:'<span class="text-slate-400">Sin producto</span>'}</div>
              <span class="text-[10px] text-slate-500 font-mono">Unidad: ${T}</span>
            </td>
            <td>
              <span class="font-mono font-extrabold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                ${esc(S.lot_number||"S/L")}
              </span>
            </td>
            <td class="text-slate-700 font-semibold">${D?esc(D.name):"—"}</td>
            <td class="font-mono text-slate-600">${S.manufacturing_date?S.manufacturing_date.slice(0,10):"—"}</td>
            <td>${U}</td>
            <td class="text-right font-mono">
              <div class="font-bold text-slate-800">${fmtN(d)} ${T}</div>
              <div class="w-24 ml-auto bg-slate-200 rounded-full h-1.5 mt-1 overflow-hidden" title="${R}% restante">
                <div class="${R>25?"bg-blue-600":"bg-amber-500"} h-1.5 rounded-full" style="width:${R}%"></div>
              </div>
            </td>
            <td class="text-right font-mono text-slate-700">${fmt(P)}</td>
            <td class="text-right font-mono font-bold text-slate-900">${fmt(M)}</td>
            <td>
              ${F?`
                <button class="badge badge-blue font-mono font-bold hover:underline cursor-pointer border-0" onclick="window.viewImportDetail && window.viewImportDetail('${F.id}')" title="Ver importación de origen">
                  <i class="fas fa-ship mr-1"></i>${esc(F.number)}
                </button>
              `:L?`<span class="text-slate-600 truncate max-w-[120px] block" title="${esc(L.name)}">${esc(L.name)}</span>`:'<span class="text-slate-400">Ingreso Directo</span>'}
            </td>
            <td class="text-center">${H}</td>
            <td class="text-center whitespace-nowrap">
              <button class="btn btn-outline btn-xs mr-1 text-blue-700" title="Ver Trazabilidad y Detalle" onclick="window.invViewLotTraceability('${S.id}')">
                <i class="fas fa-magnifying-glass"></i>
              </button>
              <button class="btn btn-secondary btn-xs text-slate-700" title="Editar Estado y Observaciones" onclick="window.invOpenLotEditModal('${S.id}')">
                <i class="fas fa-pen"></i>
              </button>
            </td>
          </tr>
        `}).join("")}};u(),(o=document.getElementById("lot-search-q"))==null||o.addEventListener("input",debounce(u,150)),(y=document.getElementById("lot-wh-filter"))==null||y.addEventListener("change",u),(e=document.getElementById("lot-stock-filter"))==null||e.addEventListener("change",u),(c=document.getElementById("lot-expiry-filter"))==null||c.addEventListener("change",u),(a=document.getElementById("btn-export-lots"))==null||a.addEventListener("click",()=>{let g=`Referencia;Producto;Lote;Bodega;F_Fabricacion;F_Vencimiento;Stock;Unidad;Costo_Unit;Valor_Total;Origen
`;n.forEach(C=>{var S,O,D;const h=(S=C.expand)==null?void 0:S.product_id,N=((O=C.expand)==null?void 0:O.warehouse_id)||s.find(F=>F.id===C.warehouse_id),k=(D=C.expand)==null?void 0:D.import_id,B=Number(C.qty_on_hand)||0,j=Number(C.unit_cost)||0;g+=`"${(h==null?void 0:h.code)||""}";"${(h==null?void 0:h.name)||""}";"${C.lot_number||""}";"${(N==null?void 0:N.name)||""}";"${C.manufacturing_date||""}";"${C.expiry_date||""}";${B};"${(h==null?void 0:h.unit)||"UND"}";${j};${B*j};"${(k==null?void 0:k.number)||"Directo"}"
`});const I=new Blob([g],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(I),E=document.createElement("a");E.href=r,E.download=`lotes_inventario_${m}.csv`,E.click()});const A=document.getElementById("lots-table");A&&window.makeTableSortable(A)}catch(n){f.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>Error al cargar lotes: ${esc(n.message)}</div>`}}}async function dt(t,i={}){var o,y,e,c,a,n,s;const f=t||document.getElementById("inv-tab-content");if(f){f.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando organización de estibas y pallets...</div>';try{const[l,m,p]=await Promise.all([API.getInventoryPallets(),i.warehouses?i.warehouses:API.getWarehouses(!1),i.products?i.products:API.getProducts()]);i.warehouses=m,i.products=p;let x=window.__invPalletViewMode||"grouped",b=window.__invPalletFilterProductId||"";const v=l.filter(r=>(Number(r.units_available)||0)>0),w=v.length,u=v.reduce((r,E)=>r+(Number(E.boxes_current)||0),0),A=v.reduce((r,E)=>r+(Number(E.units_available)||0),0),g=new Set(v.map(r=>r.product_id)).size;f.innerHTML=`
      <!-- KPIs -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        ${ot("Estibas Disponibles",fmtN(w),"fas fa-pallet","#7C3AED","#EDE9FE")}
        ${ot("Referencias Estibadas",g,"fas fa-boxes-stacked","#059669","#DCFCE7")}
        ${ot("Cajas en Estibas",fmtN(u),"fas fa-box","#7C3AED","#EDE9FE")}
        ${ot("Unidades en Estibas",fmtN(A),"fas fa-cubes","#D97706","#FEF3C7")}
      </div>

      <!-- Filtros y Selector de Modo de Vista -->
      <div class="bg-white rounded-2xl border p-3 mb-4 flex flex-wrap gap-3 items-center justify-between" style="border-color:#F0F0F0">
        <div class="flex flex-wrap gap-3 flex-1 items-center">
          
          <div class="flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200">
            <button id="btn-view-grouped" class="px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${x==="grouped"?"bg-white shadow text-blue-900":"text-slate-600 hover:text-slate-900"}">
              <i class="fas fa-layer-group mr-1.5"></i>Organización por Referencia
            </button>
            <button id="btn-view-individual" class="px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${x==="individual"?"bg-white shadow text-blue-900":"text-slate-600 hover:text-slate-900"}">
              <i class="fas fa-barcode mr-1.5"></i>Detalle Individual (LPN)
            </button>
          </div>

          <input id="plt-search-q" class="form-input min-w-44 text-xs py-1.5" placeholder="Buscar producto, referencia, LPN o ubicación...">
          <select id="plt-wh-filter" class="form-input text-xs py-1.5" style="max-width:180px">
            <option value="">Todas las bodegas</option>
            ${m.map(r=>`<option value="${esc(r.id)}">${esc(r.name)}</option>`).join("")}
          </select>
          <select id="plt-status-filter" class="form-input text-xs py-1.5" style="max-width:170px">
            <option value="available">Solo con stock (>0)</option>
            <option value="all">Todas las estibas</option>
            <option value="empty">Vacías / Despachadas</option>
          </select>
        </div>

        <div class="flex items-center gap-2">
          ${b?`
            <button id="btn-clear-prod-filter" class="btn btn-secondary text-xs py-1.5 px-3">
              <i class="fas fa-filter-circle-xmark mr-1 text-slate-500"></i>Quitar filtro producto
            </button>
          `:""}
          <button id="btn-print-all-lpn" class="btn btn-outline text-xs py-1.5 px-3 text-indigo-700 font-bold border-indigo-200 hover:bg-indigo-50">
            <i class="fas fa-print mr-1.5 text-indigo-600"></i>Imprimir Rótulos LPN
          </button>
        </div>
      </div>

      <!-- Contenedor dinámico de la vista -->
      <div id="pallets-view-container"></div>
    `;const I=()=>{var k,B,j;const r=((k=document.getElementById("plt-search-q"))==null?void 0:k.value.toLowerCase().trim())||"",E=((B=document.getElementById("plt-wh-filter"))==null?void 0:B.value)||"",C=((j=document.getElementById("plt-status-filter"))==null?void 0:j.value)||"available",h=l.filter(S=>{var M,T,R;if(b&&S.product_id!==b||E&&S.warehouse_id!==E)return!1;const O=Number(S.units_available)||0;if(C==="available"&&O<=0||C==="empty"&&O>0)return!1;const D=((M=S.expand)==null?void 0:M.product_id)||p.find(U=>U.id===S.product_id),F=((D==null?void 0:D.name)||"").toLowerCase(),L=((D==null?void 0:D.code)||"").toLowerCase(),d=(S.pallet_code||"").toLowerCase(),_=(S.location_code||"").toLowerCase(),P=(((R=(T=S.expand)==null?void 0:T.lot_id)==null?void 0:R.lot_number)||"").toLowerCase();return!(r&&!F.includes(r)&&!L.includes(r)&&!d.includes(r)&&!_.includes(r)&&!P.includes(r))}),N=document.getElementById("pallets-view-container");if(N)if(x==="grouped"){const S=new Map;if(h.forEach(F=>{const L=F.product_id||"unassigned";S.has(L)||S.set(L,[]),S.get(L).push(F)}),!S.size){N.innerHTML=`
            <div class="bg-white rounded-2xl border p-12 text-center" style="border-color:#F0F0F0; color:#9CA3AF">
              <i class="fas fa-pallet text-3xl mb-2 text-slate-300 block"></i>
              No se encontraron referencias estibadas con los filtros seleccionados.
            </div>
          `;return}let O=`
          <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
            <div class="overflow-x-auto">
              <table class="data-table text-xs" id="pallets-grouped-table">
                <thead>
                  <tr>
                    <th style="min-width:240px">Producto & Referencia</th>
                    <th>Bodegas</th>
                    <th class="text-center">Estibas Disp.</th>
                    <th style="min-width:280px">Organización y Embalaje por Estibas</th>
                    <th class="text-right">Total Cajas</th>
                    <th class="text-right">Total Unidades</th>
                    <th class="text-right">Cubicaje (m³)</th>
                    <th class="text-right">Peso Bruto (Kg)</th>
                    <th class="text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody>
        `;S.forEach((F,L)=>{var W,X;const d=p.find(q=>q.id===L)||((X=(W=F[0])==null?void 0:W.expand)==null?void 0:X.product_id),_=Array.from(new Set(F.map(q=>{var z;const V=m.find(G=>G.id===q.warehouse_id)||((z=q.expand)==null?void 0:z.warehouse_id);return(V==null?void 0:V.name)||"Bodega Principal"}))).join(", "),P=F.length,M=F.reduce((q,V)=>q+(Number(V.boxes_current)||0),0),T=F.reduce((q,V)=>q+(Number(V.units_available)||0),0),R=F.reduce((q,V)=>q+(Number(V.gross_weight_kg)||0),0),U=F.reduce((q,V)=>{const z=Number(V.height_cm)||120,G=V.pallet_type==="EUROPALLET_120x80";return q+1.2*(G?.8:1)*(z/100)*(V.boxes_current>0?1:0)},0),H=new Map;F.forEach(q=>{const V=Number(q.boxes_current||q.boxes_initial||1),z=Number(q.units_per_box||1),G=`${V}_${z}`;H.has(G)||H.set(G,{count:0,boxes:V,unitsPerBox:z}),H.get(G).count+=1});const J=Array.from(H.values()).map(q=>`
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-blue-50 text-blue-900 border border-blue-200 mr-1.5 mb-1 shadow-2xs" title="${q.count} estibas con ${q.boxes} cajas cada una">
              <i class="fas fa-pallet text-blue-600"></i>
              <strong>${q.count} plts</strong> × ${q.boxes} cjs <span class="text-blue-600 font-normal">(${q.unitsPerBox} ${(d==null?void 0:d.unit)||"und"}/cj)</span>
            </span>
          `).join("");O+=`
            <tr>
              <td class="font-medium">
                <div class="font-bold text-slate-900 text-sm">${d?`${esc(d.code)} - ${esc(d.name)}`:"Sin asignar"}</div>
                <div class="text-[10px] text-slate-500 font-mono mt-0.5">Tipo: ${(d==null?void 0:d.type)||"BIEN"} · Unidad: <strong>${(d==null?void 0:d.unit)||"UND"}</strong></div>
              </td>
              <td class="text-slate-700 font-semibold">${esc(_)}</td>
              <td class="text-center font-mono">
                <span class="badge badge-blue font-bold text-sm px-2.5 py-0.5">${P}</span>
              </td>
              <td>
                <div class="flex flex-wrap items-center">
                  ${J}
                </div>
              </td>
              <td class="text-right font-mono font-bold text-slate-800">${fmtN(M)}</td>
              <td class="text-right font-mono font-extrabold text-blue-900 text-sm">${fmtN(T)} ${(d==null?void 0:d.unit)||"UND"}</td>
              <td class="text-right font-mono text-slate-600">${U.toFixed(3)} m³</td>
              <td class="text-right font-mono text-slate-600">${R.toFixed(1)} Kg</td>
              <td class="text-center whitespace-nowrap">
                <button class="btn btn-outline btn-xs mr-1 text-blue-700 font-semibold" onclick="window.invFilterPalletsByProduct('${L}')" title="Ver estibas individuales de este producto">
                  <i class="fas fa-list-check mr-1"></i>Ver ${P} Estibas
                </button>
                <button class="btn btn-secondary btn-xs text-indigo-700 font-semibold" onclick="window.invPrintProductPalletLabels('${L}')" title="Imprimir rótulos LPN de este producto">
                  <i class="fas fa-qrcode mr-1"></i>Rótulos
                </button>
              </td>
            </tr>
          `}),O+=`
                </tbody>
              </table>
            </div>
          </div>
        `,N.innerHTML=O;const D=document.getElementById("pallets-grouped-table");D&&window.makeTableSortable(D)}else{if(!h.length){N.innerHTML=`
            <div class="bg-white rounded-2xl border p-12 text-center" style="border-color:#F0F0F0; color:#9CA3AF">
              <i class="fas fa-barcode text-3xl mb-2 text-slate-300 block"></i>
              No se encontraron estibas con los filtros seleccionados.
            </div>
          `;return}let S=`
          <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
            <div class="overflow-x-auto">
              <table class="data-table text-xs" id="pallets-individual-table">
                <thead>
                  <tr>
                    <th>LPN / Estiba</th>
                    <th style="min-width:220px">Producto & Referencia</th>
                    <th>Bodega</th>
                    <th>Ubicación Almacén</th>
                    <th>Lote Fabr.</th>
                    <th>Tipo Estiba</th>
                    <th class="text-right">Cajas (Act/Ini)</th>
                    <th class="text-right">Unidades Disp.</th>
                    <th>Dimensiones</th>
                    <th class="text-center">Estado</th>
                    <th class="text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody>
        `;S+=h.map(D=>{var J,W,X;const F=((J=D.expand)==null?void 0:J.product_id)||p.find(q=>q.id===D.product_id),L=((W=D.expand)==null?void 0:W.warehouse_id)||m.find(q=>q.id===D.warehouse_id),d=(X=D.expand)==null?void 0:X.lot_id,_=Number(D.units_available)||0,P=Number(D.units_per_box)||1,M=Number(D.boxes_current)||0,T=Number(D.boxes_initial)||M,R=(F==null?void 0:F.unit)||"UND";let U='<span class="badge badge-green">Disponible</span>';_<=0?U='<span class="badge badge-slate">Vacío</span>':M<T&&(U='<span class="badge badge-orange">Parcial</span>');const H=D.location_code?`
            <span class="font-mono font-extrabold text-blue-900 bg-slate-100 hover:bg-blue-100 px-2 py-0.5 rounded border border-slate-300 cursor-pointer inline-flex items-center gap-1" onclick="window.invOpenLocationModal('${D.id}', '${esc(D.location_code)}', '${esc(D.notes||"")}')" title="Clic para cambiar ubicación física">
              <i class="fas fa-location-dot text-blue-600"></i> ${esc(D.location_code)}
            </span>
          `:`
            <button class="badge badge-amber font-semibold cursor-pointer border-0 inline-flex items-center gap-1" onclick="window.invOpenLocationModal('${D.id}', '', '${esc(D.notes||"")}')" title="Asignar rack / pasillo">
              <i class="fas fa-plus"></i> Asignar Rack
            </button>
          `;return`
            <tr>
              <td>
                <span class="font-mono font-black text-slate-900 text-sm tracking-wide block">${esc(D.pallet_code)}</span>
                <span class="text-[10px] text-slate-500 uppercase">${D.pallet_type==="EUROPALLET_120x80"?"Euro 120x80":"Estándar 120x100"}</span>
              </td>
              <td class="font-medium">
                <div class="font-bold text-slate-900">${F?`${esc(F.code)} - ${esc(F.name)}`:"Sin asignar"}</div>
                <div class="text-[10px] text-slate-500 font-mono mt-0.5">Empaque: ${P} ${R}/caja</div>
              </td>
              <td class="text-slate-700 font-semibold">${L?esc(L.name):"—"}</td>
              <td>${H}</td>
              <td>
                ${d?`
                  <span class="font-mono font-bold text-indigo-900 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200">
                    ${esc(d.lot_number)}
                  </span>
                `:'<span class="text-slate-400 font-mono">S/L</span>'}
              </td>
              <td class="text-slate-600">${D.pallet_type==="EUROPALLET_120x80"?"Europallet":"Estándar"}</td>
              <td class="text-right font-mono font-bold text-slate-800">${M} / ${T}</td>
              <td class="text-right font-mono font-extrabold text-blue-900">${fmtN(_)} ${R}</td>
              <td class="text-slate-600 font-mono text-[11px]">${D.height_cm||120} cm · ${D.gross_weight_kg||0} Kg</td>
              <td class="text-center">${U}</td>
              <td class="text-center whitespace-nowrap">
                <button class="btn btn-outline btn-xs mr-1 text-indigo-700 font-bold" title="Imprimir Rótulo LPN con Código de Barras" onclick="window.invPrintSinglePalletLabel('${D.id}')">
                  <i class="fas fa-qrcode"></i>
                </button>
                <button class="btn btn-secondary btn-xs text-slate-700" title="Reubicar en Almacén" onclick="window.invOpenLocationModal('${D.id}', '${esc(D.location_code||"")}', '${esc(D.notes||"")}')">
                  <i class="fas fa-arrows-up-down-left-right"></i>
                </button>
              </td>
            </tr>
          `}).join(""),S+=`
                </tbody>
              </table>
            </div>
          </div>
        `,N.innerHTML=S;const O=document.getElementById("pallets-individual-table");O&&window.makeTableSortable(O)}};I(),(o=document.getElementById("btn-view-grouped"))==null||o.addEventListener("click",()=>{x="grouped",window.__invPalletViewMode="grouped",dt(t,i)}),(y=document.getElementById("btn-view-individual"))==null||y.addEventListener("click",()=>{x="individual",window.__invPalletViewMode="individual",dt(t,i)}),(e=document.getElementById("btn-clear-prod-filter"))==null||e.addEventListener("click",()=>{b="",window.__invPalletFilterProductId="",dt(t,i)}),(c=document.getElementById("plt-search-q"))==null||c.addEventListener("input",debounce(I,150)),(a=document.getElementById("plt-wh-filter"))==null||a.addEventListener("change",I),(n=document.getElementById("plt-status-filter"))==null||n.addEventListener("change",I),(s=document.getElementById("btn-print-all-lpn"))==null||s.addEventListener("click",()=>{var N,k,B;const r=((N=document.getElementById("plt-search-q"))==null?void 0:N.value.toLowerCase().trim())||"",E=((k=document.getElementById("plt-wh-filter"))==null?void 0:k.value)||"",C=((B=document.getElementById("plt-status-filter"))==null?void 0:B.value)||"available",h=l.filter(j=>{if(b&&j.product_id!==b||E&&j.warehouse_id!==E)return!1;const S=Number(j.units_available)||0;return!(C==="available"&&S<=0)});if(!h.length){showToast("No hay estibas disponibles para imprimir con los filtros seleccionados.","warning");return}window.invRenderLabelsModal(h)})}catch(l){f.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>Error al cargar estibas: ${esc(l.message)}</div>`}}}function fe(t){window.__invPalletFilterProductId=t,window.__invPalletViewMode="individual",dt(document.getElementById("inv-tab-content"),{})}async function ge(t,i="",f=""){var o,y,e;try{const c=await at().get("inventory_pallets",t,{expand:"product_id,warehouse_id"}),a=(o=c.expand)==null?void 0:o.product_id,n=(y=c.expand)==null?void 0:y.warehouse_id,s=`
      <div class="space-y-4 text-xs">
        <div class="p-3 bg-slate-50 border rounded-xl flex items-center justify-between">
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-500">Estiba / LPN</span>
            <div class="font-mono font-black text-blue-900 text-sm">${esc(c.pallet_code)}</div>
            <div class="text-slate-700 font-semibold">${a?`${esc(a.code)} - ${esc(a.name)}`:"—"}</div>
          </div>
          <div class="text-right">
            <span class="badge badge-blue font-bold">${n?esc(n.name):"Bodega"}</span>
            <div class="font-mono text-slate-600 mt-1">${c.boxes_current} cjs (${c.units_available} und)</div>
          </div>
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">Código de Ubicación en Bodega (Pasillo - Rack - Nivel - Posición)</label>
          <input type="text" id="modal-plt-location" class="form-input w-full font-mono font-bold text-sm uppercase" placeholder="Ej: A-02-04" value="${esc(i||"")}">
          <p class="text-[10px] text-slate-500 mt-1">Usa un estándar como <strong>PASILLO-RACK-NIVEL</strong> (ej: A-01-03, B-05-01).</p>
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">Notas de Almacenamiento / Observaciones</label>
          <textarea id="modal-plt-notes" class="form-input w-full text-xs" rows="2" placeholder="Observaciones de manipulación o estado...">${esc(f||"")}</textarea>
        </div>
      </div>
    `;openModal(`Ubicación de Estiba — ${c.pallet_code}`,s,`
      <button type="button" class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button type="button" class="btn btn-primary" id="btn-save-plt-loc"><i class="fas fa-floppy-disk mr-1.5"></i>Guardar Ubicación</button>
    `),(e=document.getElementById("btn-save-plt-loc"))==null||e.addEventListener("click",async()=>{var x,b;const m=((x=document.getElementById("modal-plt-location"))==null?void 0:x.value.trim().toUpperCase())||"",p=((b=document.getElementById("modal-plt-notes"))==null?void 0:b.value.trim())||"";try{await API.updateInventoryPallet(t,{location_code:m,notes:p}),showToast("Ubicación física de la estiba actualizada.","success"),closeModal(),dt(document.getElementById("inv-tab-content"),{})}catch(v){showToast("Error al guardar ubicación: "+v.message,"error")}})}catch(c){showToast("Error al abrir ubicación: "+c.message,"error")}}async function ve(t){var i,f,o;try{const y=await at().get("inventory_lots",t,{expand:"product_id,warehouse_id"}),e=(i=y.expand)==null?void 0:i.product_id,c=(f=y.expand)==null?void 0:f.warehouse_id,a=`
      <div class="space-y-4 text-xs">
        <div class="p-3 bg-slate-50 border rounded-xl flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-500">Producto & Referencia</span>
            <div class="font-bold text-slate-900 text-sm">${e?`${esc(e.code)} - ${esc(e.name)}`:"—"}</div>
            <div class="text-[11px] text-slate-600 mt-0.5"><i class="fas fa-warehouse mr-1 text-slate-400"></i>Bodega: <strong>${c?esc(c.name):"Sin bodega"}</strong></div>
          </div>
          <div class="flex items-center gap-3">
            <div class="text-right">
              <span class="text-slate-500 font-bold block text-[10px] uppercase">Stock Disponible</span>
              <span class="font-mono font-extrabold text-blue-900 text-sm">${fmtN(y.qty_on_hand)} ${(e==null?void 0:e.unit)||"UND"}</span>
            </div>
            <div class="text-right border-l pl-3 border-slate-200">
              <span class="text-slate-500 font-bold block text-[10px] uppercase">Cantidad Inicial</span>
              <span class="font-mono font-bold text-slate-700 text-sm">${fmtN(y.initial_qty||y.qty_on_hand)} ${(e==null?void 0:e.unit)||"UND"}</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label class="font-bold text-slate-700 block mb-1">Número de Lote <span class="text-red-500">*</span></label>
            <input type="text" id="modal-lot-number" class="form-input w-full text-xs font-mono font-bold uppercase text-blue-900" value="${esc(y.lot_number||"")}">
          </div>

          <div>
            <label class="font-bold text-slate-700 block mb-1">Estado Operativo del Lote <span class="text-red-500">*</span></label>
            <select id="modal-lot-status" class="form-input w-full text-xs font-semibold">
              <option value="active" ${y.status==="active"?"selected":""}>🟢 Activo (Disponible para despacho)</option>
              <option value="quarantine" ${y.status==="quarantine"?"selected":""}>🟡 Cuarentena (En inspección / Bloqueado)</option>
              <option value="depleted" ${y.status==="depleted"||y.status==="closed"?"selected":""}>⚪ Agotado / Cerrado</option>
              <option value="expired" ${y.status==="expired"?"selected":""}>🔴 Vencido / Caducado</option>
            </select>
          </div>

          <div>
            <label class="font-bold text-slate-700 block mb-1">Fecha de Fabricación</label>
            <input type="date" id="modal-lot-mfg" class="form-input w-full text-xs font-mono" value="${(y.manufacturing_date||"").slice(0,10)}">
          </div>

          <div>
            <label class="font-bold text-slate-700 block mb-1">Fecha de Vencimiento <span class="text-red-500">*</span></label>
            <input type="date" id="modal-lot-exp" class="form-input w-full text-xs font-mono" value="${(y.expiry_date||"").slice(0,10)}">
          </div>

          <div>
            <label class="font-bold text-slate-700 block mb-1">Costo Unitario COP ($)</label>
            <input type="number" id="modal-lot-cost" class="form-input w-full text-xs font-mono text-right font-bold" min="0" step="any" value="${y.unit_cost||0}">
          </div>

          <div>
            <label class="font-bold text-slate-700 block mb-1">Stock Actual en Bodega</label>
            <input type="text" class="form-input w-full text-xs font-mono bg-slate-100 text-slate-600 font-bold" value="${fmtN(y.qty_on_hand)} ${(e==null?void 0:e.unit)||"UND"}" disabled title="Para modificar el saldo use un movimiento de inventario">
          </div>
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">Observaciones / Certificados de Calidad (COA)</label>
          <textarea id="modal-lot-notes" class="form-input w-full text-xs" rows="2" placeholder="Información técnica, certificados COA, resultados de laboratorio, motivos de ajuste...">${esc(y.notes||"")}</textarea>
        </div>
      </div>
    `;openModal(`Editar Lote — ${y.lot_number}`,a,`
      <button type="button" class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button type="button" class="btn btn-primary" id="btn-save-lot-modal"><i class="fas fa-floppy-disk mr-1.5"></i>Guardar Cambios</button>
    `),(o=document.getElementById("btn-save-lot-modal"))==null||o.addEventListener("click",async()=>{var w,u,A,g,I,r,E,C;const s=(w=document.getElementById("modal-lot-number"))==null?void 0:w.value.trim().toUpperCase(),l=((u=document.getElementById("modal-lot-status"))==null?void 0:u.value)||"active",m=((A=document.getElementById("modal-lot-mfg"))==null?void 0:A.value)||"",p=((g=document.getElementById("modal-lot-exp"))==null?void 0:g.value)||"",x=parseFloat(((I=document.getElementById("modal-lot-cost"))==null?void 0:I.value)||"0")||0,b=((r=document.getElementById("modal-lot-notes"))==null?void 0:r.value.trim())||"";if(!s)return showToast("El número de lote es obligatorio.","warning");if(!p)return showToast("La fecha de vencimiento es obligatoria.","warning");const v=document.getElementById("btn-save-lot-modal");v&&(v.disabled=!0,v.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i>Guardando...');try{const h={lot_number:s,status:l,expiry_date:p,manufacturing_date:m,unit_cost:x,notes:b};await API.updateInventoryLot(t,h),showToast(`Lote "${s}" actualizado exitosamente.`,"success"),closeModal(),document.getElementById("lots-table")&&typeof vt=="function"&&vt(document.getElementById("inv-tab-content"),{}),window.__currentQuickLotProductId&&typeof window.prodOpenQuickLotModal=="function"&&window.prodOpenQuickLotModal(window.__currentQuickLotProductId,window.__currentQuickLotProductName||"")}catch(h){let N=h.message||"Error desconocido";const k=((E=h==null?void 0:h.response)==null?void 0:E.data)||((C=h==null?void 0:h.data)==null?void 0:C.data);if(k&&typeof k=="object"){const B=Object.entries(k).map(([j,S])=>`${j}: ${(S==null?void 0:S.message)||JSON.stringify(S)}`).join(" | ");B&&(N+=` (${B})`)}showToast("Error al actualizar lote: "+N,"error"),v&&(v.disabled=!1,v.innerHTML='<i class="fas fa-floppy-disk mr-1.5"></i>Guardar Cambios')}})}catch(y){showToast("Error al abrir lote: "+y.message,"error")}}async function xe(t){var i,f,o,y;try{const[e,c]=await Promise.all([at().get("inventory_lots",t,{expand:"product_id,warehouse_id,supplier_id,import_id"}),API.getInventoryPallets({filter:`lot_id="${t}"`}).catch(()=>[])]),a=(i=e.expand)==null?void 0:i.product_id,n=(f=e.expand)==null?void 0:f.warehouse_id,s=(o=e.expand)==null?void 0:o.import_id,l=(y=e.expand)==null?void 0:y.supplier_id,m=Number(e.qty_on_hand)||0,p=Number(e.initial_qty)||m,x=p>0?Math.round(m/p*100):0,b=(a==null?void 0:a.unit)||"UND",v=`
      <div class="space-y-5 text-xs">
        
        <!-- Header Lote -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-500">Lote de Fabricación</span>
            <div class="font-mono font-black text-blue-900 text-base">${esc(e.lot_number)}</div>
          </div>
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-500">Producto</span>
            <div class="font-bold text-slate-900 text-xs truncate">${a?`${esc(a.code)} - ${esc(a.name)}`:"—"}</div>
          </div>
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-500">Bodega</span>
            <div class="font-semibold text-slate-800">${n?esc(n.name):"—"}</div>
          </div>
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-500">Estado</span>
            <div><span class="badge ${e.status==="active"?"badge-green":e.status==="quarantine"?"badge-amber":"badge-slate"}">${esc(window.translateStatus?window.translateStatus(e.status,"Activo"):e.status||"Activo")}</span></div>
          </div>
        </div>

        <!-- Fechas y Existencias -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-3 rounded-xl border bg-white space-y-2">
            <h4 class="font-bold text-slate-800 uppercase text-[11px] tracking-wider"><i class="fas fa-calendar-check mr-1 text-blue-600"></i> Cronograma y Caducidad</h4>
            <div class="flex justify-between py-1 border-b"><span>Fecha de Fabricación:</span> <span class="font-mono font-bold">${e.manufacturing_date?e.manufacturing_date.slice(0,10):"No registrada"}</span></div>
            <div class="flex justify-between py-1 border-b"><span>Fecha de Vencimiento:</span> <span class="font-mono font-bold text-rose-700">${e.expiry_date?e.expiry_date.slice(0,10):"Sin vencimiento"}</span></div>
            <div class="flex justify-between py-1"><span>Origen / Proveedor:</span> <span class="font-semibold">${s?`Importación ${esc(s.number)}`:l?esc(l.name):"Ingreso Local"}</span></div>
          </div>

          <div class="p-3 rounded-xl border bg-white space-y-2">
            <h4 class="font-bold text-slate-800 uppercase text-[11px] tracking-wider"><i class="fas fa-chart-pie mr-1 text-emerald-600"></i> Balance de Cantidades</h4>
            <div class="flex justify-between py-1 border-b"><span>Cantidad Inicial:</span> <span class="font-mono font-bold">${fmtN(p)} ${b}</span></div>
            <div class="flex justify-between py-1 border-b"><span>Stock Actual en Bodega:</span> <span class="font-mono font-extrabold text-blue-900">${fmtN(m)} ${b}</span></div>
            <div class="flex justify-between py-1"><span>Costo Unitario COP:</span> <span class="font-mono font-bold">${fmt(e.unit_cost||0)}</span></div>
            <div class="w-full bg-slate-200 rounded-full h-2 mt-2 overflow-hidden">
              <div class="bg-blue-600 h-2 rounded-full" style="width:${x}%"></div>
            </div>
            <div class="text-[10px] text-right text-slate-500 font-mono">${x}% remanente en inventario</div>
          </div>
        </div>

        <!-- Estibas Físicas Asociadas a este Lote -->
        <div>
          <h4 class="font-bold text-slate-800 uppercase text-[11px] tracking-wider mb-2 flex items-center justify-between">
            <span><i class="fas fa-pallet mr-1 text-indigo-600"></i> Estibas Físicas de este Lote (${c.length})</span>
          </h4>
          ${c.length?`
            <div class="border rounded-xl overflow-hidden">
              <table class="w-full text-xs text-left">
                <thead class="bg-slate-100 font-semibold border-b">
                  <tr>
                    <th class="p-2">LPN / Estiba</th>
                    <th class="p-2">Ubicación Rack</th>
                    <th class="p-2 text-right">Cajas Disp.</th>
                    <th class="p-2 text-right">Unidades Disp.</th>
                    <th class="p-2 text-center">Acción</th>
                  </tr>
                </thead>
                <tbody class="divide-y">
                  ${c.map(w=>`
                    <tr>
                      <td class="p-2 font-mono font-bold text-slate-900">${esc(w.pallet_code)}</td>
                      <td class="p-2 font-mono font-extrabold text-blue-900">${w.location_code?esc(w.location_code):'<span class="text-slate-400">Sin asignar</span>'}</td>
                      <td class="p-2 text-right font-mono">${w.boxes_current} cjs</td>
                      <td class="p-2 text-right font-mono font-bold text-blue-900">${fmtN(w.units_available)} ${b}</td>
                      <td class="p-2 text-center">
                        <button class="btn btn-outline btn-xs" onclick="closeModal(); window.invPrintSinglePalletLabel('${w.id}')"><i class="fas fa-qrcode mr-1"></i>Rótulo</button>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          `:`
            <div class="p-4 rounded-xl border border-dashed text-center text-slate-400">
              No hay estibas físicas desglosadas para este lote (almacenamiento a granel o estantería suelta).
            </div>
          `}
        </div>

      </div>
    `;openModal(`Trazabilidad de Lote — ${e.lot_number}`,v,'<button class="btn btn-primary" onclick="closeModal()">Cerrar</button>',!0)}catch(e){showToast("Error al cargar trazabilidad: "+e.message,"error")}}function $t(t){if(!t.length)return;const i=t.map((o,y)=>{var m,p,x;const e=(m=o.expand)==null?void 0:m.product_id,c=(p=o.expand)==null?void 0:p.lot_id,a=(x=o.expand)==null?void 0:x.import_id,n=Number(o.units_available)||(o.boxes_current||1)*(o.units_per_box||1),s=Number(o.boxes_current)||1,l=Number(o.units_per_box)||1;return`
      <div class="border-2 border-slate-900 rounded-xl p-4 bg-white shadow-sm flex flex-col justify-between print:break-inside-avoid print:border-black mb-4" style="min-height:260px">
        <div>
          <div class="flex items-center justify-between border-b-2 border-slate-900 pb-2 mb-2">
            <div>
              <span class="text-[10px] uppercase font-extrabold tracking-widest text-slate-500">GRAVY WMS · UNIDAD LOGÍSTICA</span>
              <h3 class="text-sm font-black text-slate-900 leading-tight">${a?`IMPORTACIÓN #${esc(a.number)}`:"ALMACENAMIENTO BODEGA"}</h3>
            </div>
            <div class="text-right">
              <span class="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-100 border border-slate-300">ESTIBA #${y+1}/${t.length}</span>
            </div>
          </div>

          <div class="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-center my-2">
            <div class="text-[10px] uppercase font-bold text-slate-500 tracking-wider">License Plate Number (LPN / SSCC)</div>
            <div class="text-xl font-black font-mono tracking-wider text-blue-950">${esc(o.pallet_code)}</div>
            
            <div class="flex items-center justify-center gap-[2px] h-9 my-1">
              ${[...Array(38)].map((b,v)=>`
                <div style="width:${v%3===0||v%7===0?"3px":"1.5px"}; height:100%; background:#000;"></div>
              `).join("")}
            </div>
            <div class="text-[10px] font-mono text-slate-700 tracking-widest">${esc(o.pallet_code)}</div>
          </div>

          <div class="space-y-1.5 text-xs mt-3">
            <div class="flex items-baseline justify-between">
              <span class="font-bold text-slate-500 text-[10px] uppercase">PRODUCTO:</span>
              <span class="font-mono font-extrabold text-blue-900">[${(e==null?void 0:e.code)||"S/C"}]</span>
            </div>
            <div class="font-black text-sm text-slate-900 truncate">${esc((e==null?void 0:e.name)||"Producto")}</div>

            <div class="grid grid-cols-3 gap-2 pt-1 border-t border-slate-200 mt-2">
              <div>
                <span class="text-[10px] text-slate-500 font-bold uppercase block">Lote Fabr.</span>
                <span class="font-mono font-extrabold text-xs text-indigo-900">${c?esc(c.lot_number):"S/L"}</span>
              </div>
              <div>
                <span class="text-[10px] text-slate-500 font-bold uppercase block">Fecha Venc.</span>
                <span class="font-mono font-extrabold text-xs text-rose-700">${c!=null&&c.expiry_date?c.expiry_date.slice(0,10):"—"}</span>
              </div>
              <div>
                <span class="text-[10px] text-slate-500 font-bold uppercase block">Ubicación</span>
                <span class="font-mono font-extrabold text-xs text-blue-900">${o.location_code?esc(o.location_code):"—"}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="pt-2 border-t-2 border-slate-900 mt-3 flex items-center justify-between text-xs">
          <div>
            <span class="text-[10px] text-slate-500 font-bold uppercase block">Empaque</span>
            <span class="font-black text-slate-900">${s} Cajas × ${l} Und</span>
          </div>
          <div class="text-right">
            <span class="text-[10px] text-slate-500 font-bold uppercase block">Total Estiba</span>
            <span class="font-black text-base text-blue-900 font-mono">${fmtN(n)} ${(e==null?void 0:e.unit)||"UND"}</span>
          </div>
        </div>
      </div>
    `}).join(""),f=`
    <div>
      <div class="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-xl mb-4 text-xs text-blue-900">
        <div>
          <strong>${t.length} rótulos LPN listos para impresión.</strong>
          <p class="text-[11px] text-blue-700 mt-0.5">Incluye códigos de barras Code128, LPN único, detalle de cajas por estiba y vencimiento.</p>
        </div>
        <button type="button" class="btn btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5" onclick="window.print()">
          <i class="fas fa-print"></i> Imprimir Rótulos
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[65vh] overflow-y-auto p-1">
        ${i}
      </div>
    </div>
  `;openModal(`Rótulos de Estibas (LPN / WMS) — ${t.length} Pallets`,f,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0)}async function ye(t){try{const i=await at().get("inventory_pallets",t,{expand:"product_id,warehouse_id,lot_id,import_id"});$t([i])}catch(i){showToast("Error al cargar estiba: "+i.message,"error")}}async function he(t){try{const i=await API.getInventoryPallets({productId:t,filter:"units_available > 0"});if(!i.length){showToast("No hay estibas disponibles con stock para este producto.","warning");return}$t(i)}catch(i){showToast("Error al cargar estibas del producto: "+i.message,"error")}}window.renderLotesTab=vt;window.renderPalletsTab=dt;window.invFilterPalletsByProduct=fe;window.invOpenLocationModal=ge;window.invOpenLotEditModal=ve;window.invViewLotTraceability=xe;window.invRenderLabelsModal=$t;window.invPrintSinglePalletLabel=ye;window.invPrintProductPalletLabels=he;window.openInventoryConfigModal=openInventoryConfigModal;window.renumberInventoryMovements=zt;window.editMovement=Ht;window.viewMovDetail=Nt;window.printInventoryMovement=Lt;window.applyMovement=Bt;window.voidMovement=Pt;window.openMovForm=ft;window.renderConsignacionesTab=ut;window.openConsignmentSettlementWizard=de;window.viewConsignmentSettlementDetail=pe;window.applyConsignmentSettlement=ue;window.voidConsignmentSettlement=me;window.deleteConsignmentSettlement=be;window._deleteInventoryMovement=ce;
