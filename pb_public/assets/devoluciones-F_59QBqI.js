const G={draft:{label:"Borrador / Solicitud",badge:"badge-orange"},inspected:{label:"Inspeccionada",badge:"badge-blue"},posted:{label:"Contabilizada",badge:"badge-green"},voided:{label:"Anulada",badge:"badge-red"}},z={CALIDAD_DEFECTO:"Defecto de Fábrica / No Conforme",AVERIA_TRANSPORTE:"Avería / Daño en Transporte o Flete",ERROR_DESPACHO:"Error en Despacho / Producto Equivocado",FECHA_VENCIMIENTO:"Fecha de Vencimiento Próxima o Cumplida",DISCONFORMIDAD_PRECIO:"Disconformidad Comercial o de Precio",GARANTIA:"Devolución por Garantía Técnica",OTRO:"Otro Motivo (Ver observaciones)"},j={CRUCE_DOC_ORIGINAL:"Abono directo a la Factura Original",NUEVO_DOC_NC:"Generar nuevo Comprobante / Nota Crédito",SALDO_A_FAVOR:"Saldo a Favor / Anticipo (Reutilizable)",REEMBOLSO_INMEDIATO:"Reembolso Monetario (Caja / Banco)"},q="returns_settings_v1";function R(){return{operational:{require_warehouse_inspection:!1,default_settlement_mode:"CRUCE_DOC_ORIGINAL",default_loss_warehouse_id:""},accounting:{refund_sale_code:"417505",iva_sale_code:"240805",cxc_code:"130505",advance_customer_code:"280505",cogs_code:"613505",inventory_code:"143505",loss_code:"531520",refund_purchase_code:"622505",iva_purchase_code:"240810",cxp_code:"220505",advance_supplier_code:"133005",cash_code:"110505"}}}async function U(){try{const o=await window.API.getSetting(q);if(!o)return R();const t=JSON.parse(o);return{operational:{...R().operational,...t.operational||{}},accounting:{...R().accounting,...t.accounting||{}}}}catch{return R()}}async function K(o){return await window.API.setSetting(q,JSON.stringify(o)),await window.API.logAudit("CONFIG","ReturnsConfig",null,"Parámetros de devoluciones actualizados."),o}async function W(o){const t=o||document.getElementById("content-area");if(!t)return;t.innerHTML=`
    <div class="p-6 max-w-7xl mx-auto space-y-6 animate-fade-in" style="font-family: inherit;">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-2 border-b border-gray-200">
        <div>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-lg shadow-sm">
              <i class="fas fa-arrow-right-arrow-left"></i>
            </div>
            <div>
              <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Gestión de Devoluciones</h1>
              <p class="text-xs text-gray-500 font-medium mt-0.5">Control unificado de Devoluciones en Ventas (Clientes) y Compras (Proveedores), Inspección física y Cruces.</p>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button class="btn btn-outline btn-sm text-gray-600 hover:text-purple-700 border-gray-300" onclick="window.openReturnsSettingsModal()" title="Configuración de cuentas y políticas">
            <i class="fas fa-sliders mr-1.5"></i> Parámetros
          </button>
          <button class="btn btn-outline btn-sm text-purple-700 border-purple-300 bg-purple-50/50 hover:bg-purple-100" onclick="window.reloadTab('devoluciones')" title="Actualizar datos">
            <i class="fas fa-rotate mr-1.5"></i> Refrescar
          </button>
          <div class="relative inline-block text-left">
            <button class="btn btn-primary btn-sm flex items-center gap-2 shadow-sm font-semibold" onclick="window.openNewReturnModal('VENTA')">
              <i class="fas fa-plus"></i> Nueva Devolución
            </button>
          </div>
        </div>
      </div>

      <!-- KPI Bar -->
      <div id="ret-kpi-bar" class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="p-4 rounded-xl border border-purple-100 bg-purple-50/40 animate-pulse">
          <span class="text-xs text-purple-700 font-medium">Cargando indicadores...</span>
        </div>
      </div>

      <!-- Control Bar (Tabs & Filters) -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <!-- Segmented Pills -->
          <div class="inline-flex p-1 bg-gray-100 rounded-xl text-xs font-semibold select-none" id="ret-type-tabs">
            <button class="px-3.5 py-1.5 rounded-lg transition-all ret-tab-btn active bg-white shadow-sm text-purple-900" data-type="ALL" onclick="window.setReturnsTabFilter('ALL', this)">
              Todas
            </button>
            <button class="px-3.5 py-1.5 rounded-lg transition-all ret-tab-btn text-gray-600 hover:text-gray-900" data-type="VENTA" onclick="window.setReturnsTabFilter('VENTA', this)">
              <i class="fas fa-file-invoice-dollar mr-1 text-purple-600"></i> Devoluciones de Clientes (Venta)
            </button>
            <button class="px-3.5 py-1.5 rounded-lg transition-all ret-tab-btn text-gray-600 hover:text-gray-900" data-type="COMPRA" onclick="window.setReturnsTabFilter('COMPRA', this)">
              <i class="fas fa-cart-shopping mr-1 text-blue-600"></i> Devoluciones a Proveedor (Compra)
            </button>
          </div>

          <!-- Date Filters -->
          <div class="flex items-center gap-2 text-xs">
            <span class="text-gray-500 font-medium">Período:</span>
            <input type="date" id="ret-filter-from" class="form-input text-xs py-1 px-2.5 rounded-lg border-gray-300 w-32" onchange="window.reloadReturnsTable()">
            <span class="text-gray-400">—</span>
            <input type="date" id="ret-filter-to" class="form-input text-xs py-1 px-2.5 rounded-lg border-gray-300 w-32" onchange="window.reloadReturnsTable()">
          </div>
        </div>

        <!-- Sub Filters -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-gray-100">
          <div class="relative">
            <i class="fas fa-magnifying-glass absolute left-3 top-2.5 text-gray-400 text-xs"></i>
            <input type="text" id="ret-filter-search" placeholder="Buscar por número, tercero o motivo..." class="form-input pl-8 text-xs py-1.5 w-full rounded-lg border-gray-300" oninput="window.filterReturnsListLocal()">
          </div>
          <div>
            <select id="ret-filter-status" class="form-input text-xs py-1.5 w-full rounded-lg border-gray-300" onchange="window.filterReturnsListLocal()">
              <option value="">Todos los Estados</option>
              <option value="draft">Borrador / Solicitud</option>
              <option value="inspected">Inspeccionada en Bodega</option>
              <option value="posted">Contabilizada / Liquidada</option>
              <option value="voided">Anulada</option>
            </select>
          </div>
          <div>
            <select id="ret-filter-reason" class="form-input text-xs py-1.5 w-full rounded-lg border-gray-300" onchange="window.filterReturnsListLocal()">
              <option value="">Todos los Motivos</option>
              <option value="CALIDAD_DEFECTO">Defecto de Fábrica</option>
              <option value="AVERIA_TRANSPORTE">Avería en Transporte</option>
              <option value="ERROR_DESPACHO">Error en Despacho</option>
              <option value="FECHA_VENCIMIENTO">Vencimiento</option>
              <option value="DISCONFORMIDAD_PRECIO">Disconformidad Comercial</option>
              <option value="GARANTIA">Garantía</option>
              <option value="OTRO">Otro Motivo</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Data Table -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs" id="ret-main-table">
            <thead>
              <tr class="bg-gray-50/80 border-b border-gray-200 text-gray-600 font-semibold uppercase tracking-wider text-[11px]">
                <th class="py-3 px-4">Número</th>
                <th class="py-3 px-3">Fecha</th>
                <th class="py-3 px-3">Tipo</th>
                <th class="py-3 px-4">Tercero (Cliente / Proveedor)</th>
                <th class="py-3 px-3">Doc. Origen</th>
                <th class="py-3 px-3 text-right">Subtotal</th>
                <th class="py-3 px-3 text-right">IVA</th>
                <th class="py-3 px-4 text-right">Total Devuelto</th>
                <th class="py-3 px-3">Estado</th>
                <th class="py-3 px-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody id="ret-table-body" class="divide-y divide-gray-100">
              <tr>
                <td colspan="10" class="py-12 text-center text-gray-400">
                  <i class="fas fa-spinner fa-spin mr-2 text-purple-600 text-base"></i> Cargando devoluciones...
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;const n=new Date,s=n.getFullYear(),l=String(n.getMonth()+1).padStart(2,"0"),u=String(n.getDate()).padStart(2,"0"),d=`${s}-01-01`,e=`${s}-${l}-${u}`,r=document.getElementById("ret-filter-from"),p=document.getElementById("ret-filter-to");r&&(r.value=d),p&&(p.value=e),window.__retActiveTypeFilter="ALL",await window.reloadReturnsTable()}window.reloadReturnsTable=async()=>{var l,u;const o=document.getElementById("ret-table-body");if(!o)return;const t=((l=document.getElementById("ret-filter-from"))==null?void 0:l.value)||"",n=((u=document.getElementById("ret-filter-to"))==null?void 0:u.value)||"";let s="";t&&n?s=`date >= "${t}" && date <= "${n} 23:59:59"`:t?s=`date >= "${t}"`:n&&(s=`date <= "${n} 23:59:59"`);try{const e=(await window.API.getMerchandiseReturns({from:t,to:n,filter:s,page:1,perPage:500,sort:"-date,-number"})).items||[];window.__retLoadedItems=e;let r=0,p=0,a=0,i=0;e.forEach(m=>{if(m.status!=="voided"){const b=Number(m.total||0);r+=b,m.return_type==="VENTA"?p+=b:m.return_type==="COMPRA"&&(a+=b)}(m.status==="draft"||m.status==="inspected")&&i++});const c=document.getElementById("ret-kpi-bar");c&&(c.innerHTML=`
        <div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center text-lg">
            <i class="fas fa-coins"></i>
          </div>
          <div>
            <p class="text-[11px] font-semibold text-gray-500 uppercase">Total Devoluciones</p>
            <p class="text-base font-extrabold text-gray-900">${window.fmt(r)}</p>
            <span class="text-[10px] text-gray-400">${e.length} documento${e.length===1?"":"s"}</span>
          </div>
        </div>

        <div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-violet-50 text-violet-700 flex items-center justify-center text-lg">
            <i class="fas fa-file-invoice-dollar"></i>
          </div>
          <div>
            <p class="text-[11px] font-semibold text-gray-500 uppercase">Dev. Clientes (Ventas)</p>
            <p class="text-base font-extrabold text-violet-950">${window.fmt(p)}</p>
            <span class="text-[10px] text-gray-400">Reclamaciones y NC Facturación</span>
          </div>
        </div>

        <div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center text-lg">
            <i class="fas fa-cart-shopping"></i>
          </div>
          <div>
            <p class="text-[11px] font-semibold text-gray-500 uppercase">Dev. Proveedores (Compras)</p>
            <p class="text-base font-extrabold text-blue-950">${window.fmt(a)}</p>
            <span class="text-[10px] text-gray-400">Salidas por no conformidad / NDS</span>
          </div>
        </div>

        <div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center text-lg">
            <i class="fas fa-clock-rotate-left"></i>
          </div>
          <div>
            <p class="text-[11px] font-semibold text-gray-500 uppercase">En Trámite / Inspección</p>
            <p class="text-base font-extrabold text-amber-900">${i} caso${i===1?"":"s"}</p>
            <span class="text-[10px] text-amber-700 font-medium">Pendientes de liquidar</span>
          </div>
        </div>
      `),window.filterReturnsListLocal()}catch(d){o.innerHTML=`<tr><td colspan="10" class="py-8 text-center text-red-500 font-medium">Error al cargar datos: ${window.esc(d.message)}</td></tr>`}};window.setReturnsTabFilter=(o,t)=>{window.__retActiveTypeFilter=o,document.querySelectorAll(".ret-tab-btn").forEach(n=>{n.classList.remove("active","bg-white","shadow-sm","text-purple-900"),n.classList.add("text-gray-600")}),t.classList.add("active","bg-white","shadow-sm","text-purple-900"),t.classList.remove("text-gray-600"),window.filterReturnsListLocal()};window.filterReturnsListLocal=()=>{var e,r,p;const o=document.getElementById("ret-table-body");if(!o)return;const t=window.__retActiveTypeFilter||"ALL",n=(((e=document.getElementById("ret-filter-search"))==null?void 0:e.value)||"").toLowerCase().trim(),s=((r=document.getElementById("ret-filter-status"))==null?void 0:r.value)||"",l=((p=document.getElementById("ret-filter-reason"))==null?void 0:p.value)||"",d=(window.__retLoadedItems||[]).filter(a=>{var i,c,m,b,w,g;if(t!=="ALL"&&a.return_type!==t||s&&a.status!==s||l&&a.reason_code!==l)return!1;if(n){const x=String(a.number||"").toLowerCase(),y=String(((c=(i=a.expand)==null?void 0:i.third_party_id)==null?void 0:c.name)||"").toLowerCase(),f=String(((b=(m=a.expand)==null?void 0:m.invoice_id)==null?void 0:b.number)||((g=(w=a.expand)==null?void 0:w.purchase_invoice_id)==null?void 0:g.number)||"").toLowerCase(),_=String(a.reason_notes||"").toLowerCase();if(!x.includes(n)&&!y.includes(n)&&!f.includes(n)&&!_.includes(n))return!1}return!0});if(!d.length){o.innerHTML=`
      <tr>
        <td colspan="10" class="py-12 text-center text-gray-400">
          <i class="fas fa-arrow-right-arrow-left text-2xl mb-2 text-gray-300 block"></i>
          No se encontraron devoluciones con los filtros seleccionados.
        </td>
      </tr>
    `;return}o.innerHTML=d.map(a=>{var y,f,_,h,A;const i=G[a.status]||{label:a.status,badge:"badge-gray"},c=(y=a.expand)==null?void 0:y.third_party_id,m=a.return_type==="VENTA",b=m?((_=(f=a.expand)==null?void 0:f.invoice_id)==null?void 0:_.number)||"—":((A=(h=a.expand)==null?void 0:h.purchase_invoice_id)==null?void 0:A.number)||"—",w=m?'<span class="badge badge-purple text-[10px]"><i class="fas fa-file-invoice mr-1"></i>Venta</span>':'<span class="badge badge-blue text-[10px]"><i class="fas fa-cart-shopping mr-1"></i>Compra</span>';let g="";a.origin_source==="INVOICE_NC"?g='<span class="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold bg-purple-50 text-purple-700 border border-purple-200" title="Generada como Nota Crédito en Facturación"><i class="fas fa-bolt mr-1 text-[8px]"></i>Facturación NC</span>':a.origin_source==="PURCHASE_NC"?g='<span class="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold bg-blue-50 text-blue-700 border border-blue-200" title="Generada como Nota de Ajuste en Compras"><i class="fas fa-bolt mr-1 text-[8px]"></i>Compras NC</span>':g='<span class="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200" title="Devolución tramitada en RMA / Bodega"><i class="fas fa-box-open mr-1 text-[8px]"></i>RMA Bodega</span>';const x=j[a.settlement_mode]||a.settlement_mode;return`
      <tr class="hover:bg-purple-50/20 transition-colors">
        <td class="py-3 px-4 font-mono font-bold text-purple-700">
          <div>${window.esc(a.number)}</div>
          <div class="mt-0.5">${g}</div>
        </td>
        <td class="py-3 px-3 text-gray-600">${window.esc(a.date)}</td>
        <td class="py-3 px-3">${w}</td>
        <td class="py-3 px-4 font-medium text-gray-900">
          <div>${c?window.esc(c.name):"—"}</div>
          <div class="text-[10px] text-gray-400 font-mono">${c!=null&&c.nit?"NIT/CC: "+window.esc(c.nit):""}</div>
        </td>
        <td class="py-3 px-3 font-mono font-semibold text-gray-700 text-[11px]">${window.esc(b)}</td>
        <td class="py-3 px-3 text-right text-gray-700 font-mono">${window.fmt(a.subtotal||0)}</td>
        <td class="py-3 px-3 text-right text-gray-500 font-mono">${a.iva_total?window.fmt(a.iva_total):"—"}</td>
        <td class="py-3 px-4 text-right font-bold text-gray-900 font-mono">${window.fmt(a.total||0)}</td>
        <td class="py-3 px-3">
          <div class="flex flex-col gap-0.5">
            <span class="badge ${i.badge} text-[10px]">${i.label}</span>
            <span class="text-[9px] text-gray-400 truncate max-w-[120px]" title="${window.esc(x)}">${window.esc(x)}</span>
          </div>
        </td>
        <td class="py-3 px-4 text-right">
          <div class="inline-flex items-center gap-1">
            <button class="btn btn-outline btn-sm px-2 text-gray-600" title="Ver Detalle" onclick="window.viewReturnDetail('${window.esc(a.id)}')">
              <i class="fas fa-eye"></i>
            </button>
            ${a.status==="draft"||a.status==="inspected"?`
              <button class="btn btn-primary btn-sm px-2 text-[11px] bg-emerald-600 hover:bg-emerald-700 border-emerald-600" title="Contabilizar y Liquidar Devolución" onclick="window.postReturnAction('${window.esc(a.id)}', '${window.esc(a.number)}')">
                <i class="fas fa-check mr-1"></i> Asentar
              </button>
              <button class="btn btn-danger btn-sm px-2 text-red-600 border-red-200" title="Anular" onclick="window.voidReturnAction('${window.esc(a.id)}', '${window.esc(a.number)}')">
                <i class="fas fa-ban"></i>
              </button>
            `:""}
            ${a.status==="posted"?`
              ${a.tx_id?`<button class="btn btn-outline btn-sm px-2 text-purple-600 border-purple-200" title="Ver Comprobante Contable" onclick="window.seeSalesTxDetail ? window.seeSalesTxDetail('${window.esc(a.tx_id)}') : null"><i class="fas fa-book-open"></i></button>`:""}
              ${a.origin_source==="MERCHANDISE_RETURN"?`
                <button class="btn btn-danger btn-sm px-2 text-red-600 border-red-200" title="Anular Devolución" onclick="window.voidReturnAction('${window.esc(a.id)}', '${window.esc(a.number)}')">
                  <i class="fas fa-ban"></i>
                </button>
              `:""}
            `:""}
          </div>
        </td>
      </tr>
    `}).join("")};window.postReturnAction=function(o,t){window.confirmDialog("Contabilizar y Asentar Devolución",`¿Confirmas la liquidación y contabilización de la devolución <strong>${t}</strong>?<br><br>
     Esta operación:<br>
     • Publicará el asiento contable de diario con reversión de ingresos/costos/impuestos.<br>
     • Actualizará Kardex generando el movimiento de inventario correspondiente.<br>
     • Aplicará el saldo contra la cartera o generará saldo a favor según la parametrización.`,async()=>{try{window.showToast("Procesando devolución...","info"),await window.API.postMerchandiseReturn(o),window.showToast(`Devolución ${t} contabilizada exitosamente`,"success"),await window.reloadReturnsTable()}catch(n){window.showToast(n.message||"Error al contabilizar devolución","error")}})};window.voidReturnAction=function(o,t){window.openSalesReasonDialog?window.openSalesReasonDialog({title:"Anular Devolución de Mercancía",messageHtml:`<p>Se anulará definitivamente la devolución <strong>${window.esc(t)}</strong>.</p>
                        <p class="mt-2 text-xs text-gray-500">• Se revertirá el comprobante contable vinculado si estaba asentado.<br>• Se revertirá el movimiento Kardex reingresado o egresado.</p>`,actionLabel:"Anular Devolución",actionClass:"btn-danger",placeholder:"Escribe el motivo legal o justificación de anulación..."},async n=>{await window.API.voidMerchandiseReturn(o,n),window.showToast(`Devolución ${t} anulada correctamente`,"success"),await window.reloadReturnsTable()}):window.confirmDialog("Anular Devolución",`¿Seguro de anular la devolución <strong>${t}</strong>?`,async()=>{await window.API.voidMerchandiseReturn(o,"Anulación directa"),window.showToast(`Devolución ${t} anulada`,"success"),await window.reloadReturnsTable()})};window.openNewReturnModal=async(o="VENTA",t)=>{var e,r,p,a;const n=await U(),l=(await window.API.getWarehouses(!0).catch(()=>[])).map(i=>`<option value="${i.id}">${window.esc(i.name)}</option>`).join(""),u=`
    <div class="space-y-4 text-xs text-gray-700" id="ret-wizard-container">
      <!-- Selector Tipo de Devolución -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label font-bold text-gray-800">Tipo de Devolución <span class="text-red-500">*</span></label>
          <select id="rw-type" class="form-input text-xs" onchange="window.onRwTypeChange(this.value)">
            <option value="VENTA"${o==="VENTA"?" selected":""}>Devolución de Cliente (Venta)</option>
            <option value="COMPRA"${o==="COMPRA"?" selected":""}>Devolución a Proveedor (Compra)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-gray-800">Fecha del Documento</label>
          <input type="date" id="rw-date" class="form-input text-xs" value="${window.todayStr?window.todayStr():new Date().toISOString().slice(0,10)}">
        </div>
      </div>

      <!-- Buscador de Factura Origen -->
      <div class="p-3 bg-purple-50/60 rounded-xl border border-purple-200 space-y-2">
        <div class="flex items-center justify-between">
          <label class="form-label font-bold text-purple-950 mb-0">
            <i class="fas fa-file-invoice mr-1 text-purple-600"></i> Factura de Origen <span class="text-red-500">*</span>
          </label>
          <span class="text-[10px] text-purple-700 font-medium" id="rw-invoice-status-hint">Digita el número o busca el tercero</span>
        </div>
        <div class="relative">
          <input type="text" id="rw-invoice-search" class="form-input text-xs pl-8 w-full" placeholder="Buscar factura (ej: FV-0012, Fac 4500, o nombre)..." autocomplete="off" oninput="window.debounceRwSearchInvoice(this.value)">
          <i class="fas fa-magnifying-glass absolute left-3 top-2.5 text-gray-400 text-xs"></i>
          <input type="hidden" id="rw-selected-invoice-id" value="">
          <div id="rw-invoice-dropdown" class="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto hidden"></div>
        </div>
        <div id="rw-selected-invoice-summary" class="hidden p-2.5 bg-white rounded-lg border border-purple-200 text-xs flex justify-between items-center">
          <div>
            <span class="font-bold text-purple-900" id="rw-summary-num"></span> · <span class="text-gray-600" id="rw-summary-third"></span>
            <div class="text-[10px] text-gray-400" id="rw-summary-date"></div>
          </div>
          <button type="button" class="btn btn-outline btn-sm text-red-500 text-[10px]" onclick="window.clearRwSelectedInvoice()">Cambiar</button>
        </div>
      </div>

      <!-- Tabla de Inspección de Líneas -->
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <label class="form-label font-bold text-gray-800 mb-0">Mercancías a Devolver e Inspección Física</label>
          <span class="text-[10px] text-gray-400">Indica la cantidad real devuelta y su condición</span>
        </div>
        <div class="border border-gray-200 rounded-xl overflow-hidden max-h-56 overflow-y-auto">
          <table class="w-full text-left text-[11px] border-collapse" id="rw-lines-table">
            <thead class="bg-gray-50 text-gray-600 uppercase text-[10px] sticky top-0 bg-gray-50">
              <tr class="border-b border-gray-200">
                <th class="p-2">Producto</th>
                <th class="p-2 text-right">Facturado</th>
                <th class="p-2 text-right">Devuelto Previo</th>
                <th class="p-2 text-right text-purple-700 font-bold">A Devolver</th>
                <th class="p-2">Condición Física</th>
                <th class="p-2 text-right">Precio Unit.</th>
                <th class="p-2 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody id="rw-lines-body" class="divide-y divide-gray-100">
              <tr>
                <td colspan="7" class="p-6 text-center text-gray-400">
                  Selecciona una factura de origen para cargar sus productos.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Parámetros de Liquidación y Bodega -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
        <div class="form-group mb-0">
          <label class="form-label font-semibold text-gray-700">Bodega Destino / Origen <span class="text-red-500">*</span></label>
          <select id="rw-warehouse" class="form-input text-xs">${l}</select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-semibold text-gray-700">Motivo de Devolución <span class="text-red-500">*</span></label>
          <select id="rw-reason-code" class="form-input text-xs">
            <option value="CALIDAD_DEFECTO">Defecto de Fábrica</option>
            <option value="AVERIA_TRANSPORTE">Avería en Transporte</option>
            <option value="ERROR_DESPACHO">Error en Despacho</option>
            <option value="FECHA_VENCIMIENTO">Fecha de Vencimiento</option>
            <option value="DISCONFORMIDAD_PRECIO">Disconformidad Comercial</option>
            <option value="GARANTIA">Garantía Técnica</option>
            <option value="OTRO">Otro Motivo</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-semibold text-gray-700">Disposición Financiera / Cruce</label>
          <select id="rw-settlement-mode" class="form-input text-xs">
            <option value="CRUCE_DOC_ORIGINAL"${((e=n.operational)==null?void 0:e.default_settlement_mode)==="CRUCE_DOC_ORIGINAL"?" selected":""}>Abono a Factura Original</option>
            <option value="NUEVO_DOC_NC"${((r=n.operational)==null?void 0:r.default_settlement_mode)==="NUEVO_DOC_NC"?" selected":""}>Nuevo Documento NC / Cruce</option>
            <option value="SALDO_A_FAVOR"${((p=n.operational)==null?void 0:p.default_settlement_mode)==="SALDO_A_FAVOR"?" selected":""}>Generar Saldo a Favor (Anticipo)</option>
            <option value="REEMBOLSO_INMEDIATO"${((a=n.operational)==null?void 0:a.default_settlement_mode)==="REEMBOLSO_INMEDIATO"?" selected":""}>Reembolso en Efectivo / Banco</option>
          </select>
        </div>
      </div>

      <!-- Observaciones y Totales -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="form-group mb-0">
          <label class="form-label font-semibold text-gray-700">Observaciones / Causa Raíz</label>
          <textarea id="rw-notes" class="form-input text-xs" rows="2" placeholder="Describe detalladamente el estado de la mercancía devuelta..."></textarea>
        </div>
        <div class="p-3 bg-purple-50/40 rounded-xl border border-purple-200 text-xs space-y-1">
          <div class="flex justify-between text-gray-600">
            <span>Subtotal Devolución:</span>
            <span class="font-mono font-semibold" id="rw-total-sub">$ 0</span>
          </div>
          <div class="flex justify-between text-gray-600">
            <span>IVA Reversado:</span>
            <span class="font-mono font-semibold" id="rw-total-iva">$ 0</span>
          </div>
          <div class="flex justify-between text-sm font-bold text-purple-950 pt-1 border-t border-purple-200">
            <span>Total Liquidado:</span>
            <span class="font-mono" id="rw-total-net">$ 0</span>
          </div>
        </div>
      </div>
    </div>
  `;window.openModal("Asistente de Registro de Devolución",u,`
    <button class="btn btn-outline" onclick="window.closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-return-draft" onclick="window.submitNewReturnModal(false)">Guardar Borrador</button>
    <button class="btn btn-primary bg-emerald-600 hover:bg-emerald-700 border-emerald-600" id="btn-save-return-post" onclick="window.submitNewReturnModal(true)">
      <i class="fas fa-check-double mr-1"></i> Asentar y Contabilizar
    </button>
  `,!0),window.__rwLinesData=[],window.__rwCurrentInvoice=null,t&&window.selectRwInvoice(t)};window.onRwTypeChange=()=>{window.clearRwSelectedInvoice()};let k=null;window.debounceRwSearchInvoice=o=>{clearTimeout(k),k=setTimeout(()=>{window.searchRwInvoices(o)},250)};window.searchRwInvoices=async o=>{var l;const t=document.getElementById("rw-invoice-dropdown");if(!t)return;const n=String(o||"").trim();if(n.length<2){t.style.display="none";return}const s=((l=document.getElementById("rw-type"))==null?void 0:l.value)||"VENTA";t.innerHTML='<div class="p-3 text-center text-gray-400 text-xs"><i class="fas fa-spinner fa-spin mr-1"></i> Buscando facturas...</div>',t.style.display="block";try{let u=[];if(s==="VENTA"?u=(await window.pb.list("invoices",{filter:`status="posted" && (number ~ "${window.pb.escapeFilterValue(n)}" || customer_id.name ~ "${window.pb.escapeFilterValue(n)}")`,sort:"-date,-number",perPage:10,expand:"customer_id"})).items||[]:u=(await window.pb.list("purchase_invoices",{filter:`status="posted" && (number ~ "${window.pb.escapeFilterValue(n)}" || supplier_id.name ~ "${window.pb.escapeFilterValue(n)}")`,sort:"-date,-number",perPage:10,expand:"supplier_id"})).items||[],!u.length){t.innerHTML='<div class="p-3 text-center text-gray-400 text-xs">No se encontraron facturas contabilizadas con ese criterio.</div>';return}t.innerHTML=u.map(d=>{var r,p,a;const e=((a=((r=d.expand)==null?void 0:r.customer_id)||((p=d.expand)==null?void 0:p.supplier_id))==null?void 0:a.name)||"Sin tercero";return`
        <div class="p-2.5 hover:bg-purple-50 cursor-pointer border-b border-gray-100 last:border-none flex justify-between items-center transition-colors" onclick="window.selectRwInvoice('${d.id}')">
          <div>
            <div class="font-bold text-gray-900 font-mono text-xs">${window.esc(d.number)}</div>
            <div class="text-[11px] text-gray-500">${window.esc(e)}</div>
          </div>
          <div class="text-right">
            <div class="font-bold text-purple-700 font-mono text-xs">$ ${window.fmt(d.payable_total??d.total??0)}</div>
            <div class="text-[10px] text-gray-400">${window.esc(d.date)}</div>
          </div>
        </div>
      `}).join("")}catch(u){t.innerHTML=`<div class="p-3 text-center text-red-500 text-xs">${window.esc(u.message)}</div>`}};window.selectRwInvoice=async o=>{var s,l,u,d;const t=document.getElementById("rw-invoice-dropdown");t&&(t.style.display="none");const n=((s=document.getElementById("rw-type"))==null?void 0:s.value)||"VENTA";document.getElementById("rw-selected-invoice-id").value=o;try{window.showToast("Cargando ítems de la factura...","info");const e=await window.API.getReturnableInvoiceLines(n,o);window.__rwCurrentInvoice=e.invoice,window.__rwLinesData=e.lines;const r=document.getElementById("rw-selected-invoice-summary"),p=document.getElementById("rw-invoice-search");if(r&&p){const i=((d=((l=e.invoice.expand)==null?void 0:l.customer_id)||((u=e.invoice.expand)==null?void 0:u.supplier_id))==null?void 0:d.name)||"";document.getElementById("rw-summary-num").textContent=e.invoice.number,document.getElementById("rw-summary-third").textContent=i,document.getElementById("rw-summary-date").textContent=`Fecha: ${e.invoice.date} · Total: $ ${window.fmt(e.invoice.payable_total??e.invoice.total??0)}`,r.classList.remove("hidden"),p.classList.add("hidden")}if(e.invoice.warehouse_id){const i=document.getElementById("rw-warehouse");i&&(i.value=e.invoice.warehouse_id)}const a=document.getElementById("rw-lines-body");if(a){if(!e.lines.length){a.innerHTML='<tr><td colspan="7" class="p-6 text-center text-gray-400">Esta factura no tiene líneas o ya fue devuelta en su totalidad.</td></tr>';return}a.innerHTML=e.lines.map((i,c)=>{var g,x;const m=i.description||((x=(g=i.expand)==null?void 0:g.product_id)==null?void 0:x.name)||i._name||"Producto",b=Number(i.unit_price||0),w=Number(i.qty_available_to_return||0);return`
          <tr id="rw-row-${c}" class="hover:bg-gray-50/50">
            <td class="p-2 font-medium text-gray-900">${window.esc(m)}</td>
            <td class="p-2 text-right text-gray-500 font-mono">${window.fmtN(i.qty)}</td>
            <td class="p-2 text-right text-amber-600 font-mono">${window.fmtN(i.qty_previously_returned||0)}</td>
            <td class="p-2 text-right">
              <input type="number" min="0" max="${w}" step="any" class="form-input text-xs py-1 px-1.5 w-20 text-right font-bold text-purple-700 border-purple-300 rounded" id="rw-qty-${c}" value="0" oninput="window.recalcRwLine(${c})">
            </td>
            <td class="p-2">
              <select class="form-input text-[11px] py-0.5 px-1 rounded" id="rw-cond-${c}" onchange="window.recalcRwTotals()">
                <option value="BUENO_REINGRESABLE">Bueno (Reingresa)</option>
                <option value="AVERIA_PERDIDA">Avería / Pérdida (Gasto)</option>
                <option value="REPARACION_GARANTIA">Garantía / Taller</option>
              </select>
            </td>
            <td class="p-2 text-right font-mono text-gray-600">$ ${window.fmt(b)}</td>
            <td class="p-2 text-right font-mono font-bold text-gray-900" id="rw-sub-${c}">$ 0</td>
          </tr>
        `}).join("")}window.recalcRwTotals()}catch(e){window.showToast(e.message||"Error al cargar factura","error")}};window.clearRwSelectedInvoice=()=>{document.getElementById("rw-selected-invoice-id").value="";const o=document.getElementById("rw-invoice-search"),t=document.getElementById("rw-selected-invoice-summary");o&&(o.value="",o.classList.remove("hidden")),t&&t.classList.add("hidden");const n=document.getElementById("rw-lines-body");n&&(n.innerHTML='<tr><td colspan="7" class="p-6 text-center text-gray-400">Selecciona una factura de origen para cargar sus productos.</td></tr>'),window.__rwLinesData=[],window.__rwCurrentInvoice=null,window.recalcRwTotals()};window.recalcRwLine=o=>{const t=window.__rwLinesData[o];if(!t)return;const n=document.getElementById(`rw-qty-${o}`),s=Number(t.qty_available_to_return||0);let l=parseFloat((n==null?void 0:n.value)||"0")||0;l>s&&(l=s,n.value=String(l),window.showToast(`Cantidad máxima a devolver para esta línea: ${s}`,"warning"));const u=Number(t.unit_price||0),d=l*u,e=document.getElementById(`rw-sub-${o}`);e&&(e.textContent=`$ ${window.fmt(d)}`),window.recalcRwTotals()};window.recalcRwTotals=()=>{const o=window.__rwLinesData||[];let t=0,n=0;o.forEach((e,r)=>{const p=document.getElementById(`rw-qty-${r}`),a=parseFloat((p==null?void 0:p.value)||"0")||0;if(a>0){const i=Number(e.unit_price||0),c=Number(e.iva_rate||0),m=a*i,b=m*(c/100);t+=m,n+=b}});const s=t+n,l=document.getElementById("rw-total-sub"),u=document.getElementById("rw-total-iva"),d=document.getElementById("rw-total-net");l&&(l.textContent=`$ ${window.fmt(t)}`),u&&(u.textContent=`$ ${window.fmt(n)}`),d&&(d.textContent=`$ ${window.fmt(s)}`)};window.submitNewReturnModal=async o=>{var _,h,A,N,O,S;const t=window.__rwCurrentInvoice;if(!t)return window.showToast("Debes seleccionar una factura de origen válida.","warning");const n=((_=document.getElementById("rw-type"))==null?void 0:_.value)||"VENTA",s=((h=document.getElementById("rw-date"))==null?void 0:h.value)||"",l=((A=document.getElementById("rw-warehouse"))==null?void 0:A.value)||"",u=((N=document.getElementById("rw-reason-code"))==null?void 0:N.value)||"OTRO",d=((O=document.getElementById("rw-settlement-mode"))==null?void 0:O.value)||"CRUCE_DOC_ORIGINAL",e=((S=document.getElementById("rw-notes"))==null?void 0:S.value)||"";if(!l)return window.showToast("Selecciona la bodega.","warning");const r=window.__rwLinesData||[],p=[];let a=0,i=0,c=0,m=0,b=0;if(r.forEach((v,L)=>{const I=document.getElementById(`rw-qty-${L}`),$=document.getElementById(`rw-cond-${L}`),C=parseFloat((I==null?void 0:I.value)||"0")||0;if(C>0){const B=Number(v.unit_price||0),M=Number(v.iva_rate||0),E=C*B,D=E*(M/100),H=Number(v.qty||1)||1,T=Math.min(1,C/H),P=Math.round(Number(v.inc_amount||0)*T*100)/100||Math.round(E*Number(v.inc_rate||0)/100*100)/100,F=Math.round(Number(v.bag_tax_amount||0)*T*100)/100,V=Math.round(Number(v.other_tax_amount||0)*T*100)/100;a+=E,i+=D,c+=P,m+=F,b+=V,p.push({product_id:v.product_id||null,account_id:v.account_id||null,qty_invoiced:Number(v.qty||0),qty_previously_returned:Number(v.qty_previously_returned||0),qty_returned:C,unit_price:B,unit_cost:Number(v.unit_cost||v.cost_price||0),iva_rate:M,iva_amount:D,subtotal:E,total:E+D+P+F+V,physical_condition:($==null?void 0:$.value)||"BUENO_REINGRESABLE",target_warehouse_id:l})}}),!p.length)return window.showToast("Debes ingresar una cantidad a devolver en al menos un producto.","warning");const w=n==="VENTA"?t.customer_id:t.supplier_id,g=c>0||m>0||b>0?` [RET_TAX_META:${JSON.stringify({incSum:Math.round(c*100)/100,bagSum:Math.round(m*100)/100,otherTaxSum:Math.round(b*100)/100})}]`:"",x={return_type:n,date:s,status:"draft",third_party_id:w,warehouse_id:l,reason_code:u,reason_notes:`${e}${g}`.trim(),subtotal:a,iva_total:i,total:Math.round((a+i+c+m+b)*100)/100,settlement_mode:d};n==="VENTA"?x.invoice_id=t.id:x.purchase_invoice_id=t.id;const y=document.getElementById("btn-save-return-draft"),f=document.getElementById("btn-save-return-post");y&&(y.disabled=!0),f&&(f.disabled=!0);try{window.showToast("Guardando devolución de mercancía...","info");const v=await window.API.createMerchandiseReturn(x,p);o?(window.showToast("Liquidando y contabilizando...","info"),await window.API.postMerchandiseReturn(v.id),window.showToast(`Devolución ${v.number} creada y contabilizada con éxito`,"success")):window.showToast(`Devolución ${v.number} guardada en borrador`,"success"),window.closeModal(),await window.reloadReturnsTable()}catch(v){window.showToast(v.message||"Error al registrar devolución","error"),y&&(y.disabled=!1),f&&(f.disabled=!1)}};window.viewReturnDetail=async o=>{var t,n,s,l,u,d;try{const e=await window.API.getMerchandiseReturn(o),r=G[e.status]||{label:e.status,badge:"badge-gray"},p=((n=(t=e.expand)==null?void 0:t.third_party_id)==null?void 0:n.name)||"—",a=((l=(s=e.expand)==null?void 0:s.invoice_id)==null?void 0:l.number)||((d=(u=e.expand)==null?void 0:u.purchase_invoice_id)==null?void 0:d.number)||"—",i=(e.lines||[]).map((w,g)=>{var f,_;const x=((_=(f=w.expand)==null?void 0:f.product_id)==null?void 0:_.name)||"Producto",y=w.physical_condition==="BUENO_REINGRESABLE"?'<span class="badge badge-green text-[10px]">Apto para Stock</span>':w.physical_condition==="AVERIA_PERDIDA"?'<span class="badge badge-red text-[10px]">Avería / Pérdida</span>':'<span class="badge badge-orange text-[10px]">Garantía</span>';return`
        <tr>
          <td class="p-2 font-mono">${g+1}</td>
          <td class="p-2 font-medium text-gray-900">${window.esc(x)}</td>
          <td class="p-2 text-right font-mono">${window.fmtN(w.qty_returned)}</td>
          <td class="p-2">${y}</td>
          <td class="p-2 text-right font-mono">${window.fmt(w.unit_price)}</td>
          <td class="p-2 text-right font-mono font-bold text-gray-900">${window.fmt(w.total||w.subtotal||0)}</td>
        </tr>
      `}).join("");let c="Módulo Devoluciones (RMA Bodega)";e.origin_source==="INVOICE_NC"?c="Facturación Electrónica (Nota Crédito)":e.origin_source==="PURCHASE_NC"&&(c="Módulo de Compras (Nota de Ajuste)");const m=`
      <div class="space-y-4 text-xs text-gray-700">
        <div class="flex justify-between items-center p-3 bg-purple-50 rounded-xl border border-purple-200">
          <div>
            <div class="flex items-center gap-2">
              <h3 class="text-base font-bold text-purple-900 font-mono">${window.esc(e.number)}</h3>
              <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-white border border-purple-200 text-purple-800">${c}</span>
            </div>
            <p class="text-[11px] text-purple-700 mt-0.5">Tipo: <strong>${e.return_type==="VENTA"?"Devolución de Cliente":"Devolución a Proveedor"}</strong> · Fecha: ${e.date}</p>
          </div>
          <span class="badge ${r.badge} text-xs">${r.label}</span>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs">
          <div>
            <span class="text-gray-400 block text-[10px]">Tercero:</span>
            <span class="font-bold text-gray-900">${window.esc(p)}</span>
          </div>
          <div>
            <span class="text-gray-400 block text-[10px]">Doc. Origen:</span>
            <span class="font-mono font-bold text-purple-700">${window.esc(a)}</span>
          </div>
          <div>
            <span class="text-gray-400 block text-[10px]">Motivo:</span>
            <span class="font-medium text-gray-800">${window.esc(z[e.reason_code]||e.reason_code)}</span>
          </div>
          <div>
            <span class="text-gray-400 block text-[10px]">Disposición:</span>
            <span class="font-medium text-gray-800">${window.esc(j[e.settlement_mode]||e.settlement_mode)}</span>
          </div>
        </div>

        ${e.reason_notes?`
          <div class="p-2.5 bg-amber-50 rounded-lg border border-amber-200 text-[11px] text-amber-900">
            <strong>Observaciones / Detalle DIAN:</strong> ${window.esc(e.reason_notes)}
          </div>
        `:""}

        <div class="border border-gray-200 rounded-xl overflow-hidden">
          <table class="w-full text-left text-xs">
            <thead class="bg-gray-100 text-gray-600 font-semibold uppercase text-[10px]">
              <tr>
                <th class="p-2">#</th>
                <th class="p-2">Producto</th>
                <th class="p-2 text-right">Cant. Devuelta</th>
                <th class="p-2">Condición</th>
                <th class="p-2 text-right">Precio Unit.</th>
                <th class="p-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              ${i}
            </tbody>
          </table>
        </div>

        <div class="flex justify-end gap-6 p-3 bg-purple-50/40 rounded-xl border border-purple-200 text-xs font-mono">
          <div>Subtotal: <strong>${window.fmt(e.subtotal||0)}</strong></div>
          <div>IVA: <strong>${window.fmt(e.iva_total||0)}</strong></div>
          <div class="text-sm font-bold text-purple-950">Total: ${window.fmt(e.total||0)}</div>
        </div>
      </div>
    `,b=`
      <button class="btn btn-outline" onclick="window.closeModal()">Cerrar</button>
      ${e.tx_id?`<button class="btn btn-primary" onclick="window.seeSalesTxDetail ? window.seeSalesTxDetail('${e.tx_id}') : null"><i class="fas fa-book-open mr-1"></i> Comprobante Contable</button>`:""}
      ${e.origin_source==="INVOICE_NC"&&window.viewSalesInvoiceDetail?`<button class="btn btn-outline text-purple-700 border-purple-300" onclick="window.viewSalesInvoiceDetail('${e.id}')"><i class="fas fa-receipt mr-1"></i> Ver Facturación</button>`:""}
    `;window.openModal(`Detalle Devolución — ${e.number}`,m,b,!0)}catch(e){window.showToast(e.message||"Error al ver detalle","error")}};window.openReturnsSettingsModal=async()=>{const o=await U(),t=await window.API.getAccounts(!0).catch(()=>[]),n=await window.API.getWarehouses(!0).catch(()=>[]),s=(e="")=>`<option value="">— Sin definir —</option>${t.map(r=>`<option value="${r.code}"${r.code===e?" selected":""}>${r.code} — ${window.esc(r.name)}</option>`).join("")}`,l=(e="")=>`<option value="">— Ninguna —</option>${n.map(r=>`<option value="${r.id}"${r.id===e?" selected":""}>${window.esc(r.name)}</option>`).join("")}`,u=`
    <div class="space-y-4 text-xs text-gray-700">
      <!-- Parámetros Operativos -->
      <div class="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
        <h4 class="font-bold text-gray-900 text-xs flex items-center gap-1.5">
          <i class="fas fa-sliders text-purple-600"></i> Políticas Operativas
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="form-group mb-0">
            <label class="form-label">Modo de Cruce por Defecto</label>
            <select id="cfg-ret-default-mode" class="form-input text-xs">
              <option value="CRUCE_DOC_ORIGINAL"${o.operational.default_settlement_mode==="CRUCE_DOC_ORIGINAL"?" selected":""}>Abono a Factura Original (Rebaja Cartera)</option>
              <option value="NUEVO_DOC_NC"${o.operational.default_settlement_mode==="NUEVO_DOC_NC"?" selected":""}>Generar nuevo Comprobante NC</option>
              <option value="SALDO_A_FAVOR"${o.operational.default_settlement_mode==="SALDO_A_FAVOR"?" selected":""}>Generar Saldo a Favor / Anticipo</option>
              <option value="REEMBOLSO_INMEDIATO"${o.operational.default_settlement_mode==="REEMBOLSO_INMEDIATO"?" selected":""}>Reembolso en Efectivo / Banco</option>
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Bodega de Averías / Cuarentena</label>
            <select id="cfg-ret-loss-wh" class="form-input text-xs">${l(o.operational.default_loss_warehouse_id)}</select>
          </div>
        </div>
      </div>

      <!-- Cuentas Contables Ventas -->
      <div class="p-3 bg-purple-50/50 rounded-xl border border-purple-200 space-y-3">
        <h4 class="font-bold text-purple-950 text-xs flex items-center gap-1.5">
          <i class="fas fa-file-invoice text-purple-600"></i> Contabilidad Devoluciones en Ventas (Clientes)
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Devoluciones en Ventas (4175)</label>
            <select id="cfg-ret-sale-acct" class="form-input text-xs">${s(o.accounting.refund_sale_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta IVA Devoluciones (2408)</label>
            <select id="cfg-ret-iva-sale-acct" class="form-input text-xs">${s(o.accounting.iva_sale_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Gasto Averías / Deterioro (5315)</label>
            <select id="cfg-ret-loss-acct" class="form-input text-xs">${s(o.accounting.loss_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Anticipos de Clientes (2805)</label>
            <select id="cfg-ret-adv-cust-acct" class="form-input text-xs">${s(o.accounting.advance_customer_code)}</select>
          </div>
        </div>
      </div>

      <!-- Cuentas Contables Compras -->
      <div class="p-3 bg-blue-50/50 rounded-xl border border-blue-200 space-y-3">
        <h4 class="font-bold text-blue-950 text-xs flex items-center gap-1.5">
          <i class="fas fa-cart-shopping text-blue-600"></i> Contabilidad Devoluciones en Compras (Proveedores)
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Devoluciones Compras (6225 / 1435)</label>
            <select id="cfg-ret-pur-acct" class="form-input text-xs">${s(o.accounting.refund_purchase_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta IVA Descontable Reversado (2408)</label>
            <select id="cfg-ret-iva-pur-acct" class="form-input text-xs">${s(o.accounting.iva_purchase_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Proveedores Nacionales (2205)</label>
            <select id="cfg-ret-cxp-acct" class="form-input text-xs">${s(o.accounting.cxp_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Anticipos a Proveedores (1330)</label>
            <select id="cfg-ret-adv-supp-acct" class="form-input text-xs">${s(o.accounting.advance_supplier_code)}</select>
          </div>
        </div>
      </div>
    </div>
  `;window.openModal("Parámetros de Devoluciones",u,`
    <button class="btn btn-outline" onclick="window.closeModal()">Cancelar</button>
    <button class="btn btn-primary" onclick="window.saveReturnsSettingsAction()">Guardar Parámetros</button>
  `,!1)};window.saveReturnsSettingsAction=async()=>{var i,c,m,b,w,g,x,y,f,_;const o=((i=document.getElementById("cfg-ret-default-mode"))==null?void 0:i.value)||"CRUCE_DOC_ORIGINAL",t=((c=document.getElementById("cfg-ret-loss-wh"))==null?void 0:c.value)||"",n=((m=document.getElementById("cfg-ret-sale-acct"))==null?void 0:m.value)||"417505",s=((b=document.getElementById("cfg-ret-iva-sale-acct"))==null?void 0:b.value)||"240805",l=((w=document.getElementById("cfg-ret-loss-acct"))==null?void 0:w.value)||"531520",u=((g=document.getElementById("cfg-ret-adv-cust-acct"))==null?void 0:g.value)||"280505",d=((x=document.getElementById("cfg-ret-pur-acct"))==null?void 0:x.value)||"622505",e=((y=document.getElementById("cfg-ret-iva-pur-acct"))==null?void 0:y.value)||"240810",r=((f=document.getElementById("cfg-ret-cxp-acct"))==null?void 0:f.value)||"220505",p=((_=document.getElementById("cfg-ret-adv-supp-acct"))==null?void 0:_.value)||"133005",a={operational:{default_settlement_mode:o,default_loss_warehouse_id:t,require_warehouse_inspection:!1},accounting:{refund_sale_code:n,iva_sale_code:s,loss_code:l,advance_customer_code:u,cxc_code:"130505",cogs_code:"613505",inventory_code:"143505",refund_purchase_code:d,iva_purchase_code:e,cxp_code:r,advance_supplier_code:p,cash_code:"110505"}};try{await K(a),window.showToast("Parámetros guardados exitosamente","success"),window.closeModal()}catch(h){window.showToast(h.message||"Error al guardar parámetros","error")}};window.renderDevoluciones=W;export{W as renderDevoluciones};
