const $={list:(o,i={})=>{const e=window.pb;if(typeof(e==null?void 0:e.list)=="function")return e.list(o,i);if(typeof(e==null?void 0:e.collection)=="function")return e.collection(o).getList(i.page||1,i.perPage||200,i);throw new Error("Cliente PocketBase no disponible")},listAll:(o,i={})=>{const e=window.pb;if(typeof(e==null?void 0:e.listAll)=="function")return e.listAll(o,i);if(typeof(e==null?void 0:e.collection)=="function")return e.collection(o).getFullList(i);throw new Error("Cliente PocketBase no disponible")},get:(o,i,e={})=>{const n=window.pb;if(typeof(n==null?void 0:n.get)=="function")return n.get(o,i,e);if(typeof(n==null?void 0:n.collection)=="function")return n.collection(o).getOne(i,e);throw new Error("Cliente PocketBase no disponible")},create:(o,i)=>{const e=window.pb;if(typeof(e==null?void 0:e.create)=="function")return e.create(o,i);if(typeof(e==null?void 0:e.collection)=="function")return e.collection(o).create(i);throw new Error("Cliente PocketBase no disponible")},update:(o,i,e)=>{const n=window.pb;if(typeof(n==null?void 0:n.update)=="function")return n.update(o,i,e);if(typeof(n==null?void 0:n.collection)=="function")return n.collection(o).update(i,e);throw new Error("Cliente PocketBase no disponible")},delete:(o,i)=>{const e=window.pb;if(typeof(e==null?void 0:e.delete)=="function")return e.delete(o,i);if(typeof(e==null?void 0:e.collection)=="function")return e.collection(o).delete(i);throw new Error("Cliente PocketBase no disponible")}},st={borrador:{label:"Borrador",badge:"badge-gray",icon:"fa-pencil"},estudio:{label:"En Estudio",badge:"badge-blue",icon:"fa-chart-pie"},aprobada:{label:"Aprobada / Viable",badge:"badge-green",icon:"fa-circle-check"},descartada:{label:"Descartada",badge:"badge-red",icon:"fa-circle-xmark"}};function ot(){return{code:"PRELIQ-MUESTRA",name:"Muestra Preliquidación Cerámica 60x120 y TPB (3 Contenedores)",status:"estudio",currency:"USD",exchange_rate:3200,containers_count:3,freight_per_container_usd:4e3,origin_costs_per_container_usd:330,insurance_rate:.003,insurance_fixed_usd:0,itr_per_container_cop:17e5,storage_per_container_cop:17e5,inspection_per_bl_cop:19e5,customs_agency_per_bl_cop:46e4,other_local_costs_cop:0,global_breakage_rate:.02,global_commission_rate:.01,global_target_margin:.23,notes:"Simulación basada en la plantilla muestra_preliq.xlsx para evaluación de viabilidad.",lines:[{product_type:"60x120",boxes_count:3060,conversion_factor:1.44,unit_measure:"mt2",qty_base:4406.4,fob_unit:3.6,fob_total:15863.04,cost_distribution_pct:.6707,freight_usd:8048.96,insurance_usd:71.74,base_cif_usd:23983.74,arancel_rate:.25,iva_rate:.19,arancel_usd:5933.51,arancel_cop:18987223,iva_usd:5636.83,iva_cop:18037862,landed_allocation_pct:.84,landed_total_item_cop:146612015,unit_initial_cost_cop:33272.52,breakage_rate:.02,breakage_amount_cop:665.45,commission_rate:.01,commission_amount_cop:332.73,unit_final_cost_cop:34270.69,target_margin:.23,suggested_price_cop:44507.39,unit_profit_cop:10236.7,total_profit_cop:45106995},{product_type:"TPB",boxes_count:0,conversion_factor:1,unit_measure:"unidad",qty_base:27e3,fob_unit:.2884,fob_total:7786.8,cost_distribution_pct:.3293,freight_usd:3951.04,insurance_usd:35.21,base_cif_usd:11773.05,arancel_rate:0,iva_rate:.19,arancel_usd:0,arancel_cop:0,iva_usd:2286.99,iva_cop:7318374,landed_allocation_pct:.16,landed_total_item_cop:27926098,unit_initial_cost_cop:1034.3,breakage_rate:0,breakage_amount_cop:0,commission_rate:.01,commission_amount_cop:10.34,unit_final_cost_cop:1044.64,target_margin:.15,suggested_price_cop:1228.99,unit_profit_cop:184.35,total_profit_cop:4977416}]}}function X(o){const i=Number(o.exchange_rate)||1,e=Number(o.containers_count)||1,t=(Number(o.freight_per_container_usd)||0)*e,x=(Number(o.origin_costs_per_container_usd)||0)*e,c=x*i,u=(Number(o.itr_per_container_cop)||0)*e,P=(Number(o.storage_per_container_cop)||0)*e,h=Number(o.inspection_per_bl_cop)||0,L=Number(o.customs_agency_per_bl_cop)||0,B=Number(o.other_local_costs_cop)||0;let w=0,k=0,D=0;o.lines.forEach(a=>{const m=Number(a.boxes_count)||0,f=Number(a.conversion_factor)||0;m>0&&f>0?a.qty_base=Math.round(m*f*100)/100:a.qty_base=Number(a.qty_base)||0,a.fob_unit=Number(a.fob_unit)||0,a.fob_total=Math.round(a.qty_base*a.fob_unit*100)/100,w+=a.fob_total}),w=Math.round(w*100)/100;const q=o.lines.length;if(q>0)if(w>0){let a=0;o.lines.forEach((m,f)=>{if(f===q-1)m.cost_distribution_pct=Math.max(0,Math.round((1-a)*1e4)/1e4);else{const S=Math.round(m.fob_total/w*1e4)/1e4;m.cost_distribution_pct=S,a+=S}})}else{const a=Math.round(1/q*1e4)/1e4;let m=0;o.lines.forEach((f,S)=>{S===q-1?f.cost_distribution_pct=Math.max(0,Math.round((1-m)*1e4)/1e4):(f.cost_distribution_pct=a,m+=a)})}o.lines.forEach(a=>{k+=Number(a.cost_distribution_pct)||0,D+=Number(a.landed_allocation_pct)||0});let A=0,M=0,d=0,l=0,s=0,_=0;o.lines.forEach((a,m)=>{const f=Number(a.cost_distribution_pct)||0;if(m===q-1&&t>0?a.freight_usd=Math.max(0,Math.round((t-s)*100)/100):(a.freight_usd=Math.round(t*f*100)/100,s+=a.freight_usd),o.insurance_fixed_usd>0)m===q-1?a.insurance_usd=Math.max(0,Math.round((o.insurance_fixed_usd-_)*100)/100):(a.insurance_usd=Math.round(o.insurance_fixed_usd*f*100)/100,_+=a.insurance_usd);else{const O=Number(o.insurance_rate)||.003;a.insurance_usd=Math.round((a.fob_total+a.freight_usd)*O*100)/100}A+=a.insurance_usd,a.base_cif_usd=Math.round((a.fob_total+a.freight_usd+a.insurance_usd)*100)/100,l+=a.base_cif_usd;const S=Number(a.arancel_rate)||0;a.arancel_usd=Math.round(a.base_cif_usd*S*100)/100,a.arancel_cop=Math.round(a.arancel_usd*i),M+=a.arancel_cop;const I=Number(a.iva_rate)||0;a.iva_usd=Math.round((a.base_cif_usd+a.arancel_usd)*I*100)/100,a.iva_cop=Math.round(a.iva_usd*i),d+=a.iva_cop});const b=Math.round(l*i),p=Math.round(b+c+u+P+h+L+B+M+d);let v=0,E=0;o.lines.forEach(a=>{const m=Number(a.landed_allocation_pct)||0;a.landed_total_item_cop=Math.round(p*m),a.qty_base>0?a.unit_initial_cost_cop=Math.round(a.landed_total_item_cop/a.qty_base*100)/100:a.unit_initial_cost_cop=0;const f=Number(a.breakage_rate??o.global_breakage_rate)||0;a.breakage_amount_cop=Math.round(a.unit_initial_cost_cop*f*100)/100;const S=Number(a.commission_rate??o.global_commission_rate)||0;a.commission_amount_cop=Math.round(a.unit_initial_cost_cop*S*100)/100,a.unit_final_cost_cop=Math.round((a.unit_initial_cost_cop+a.breakage_amount_cop+a.commission_amount_cop)*100)/100;const I=Number(a.target_margin??o.global_target_margin)||0;I<1?a.suggested_price_cop=Math.round(a.unit_final_cost_cop/(1-I)*100)/100:a.suggested_price_cop=a.unit_final_cost_cop,a.unit_profit_cop=Math.round((a.suggested_price_cop-a.unit_final_cost_cop)*100)/100,a.total_profit_cop=Math.round(a.unit_profit_cop*a.qty_base);const O=Math.round(a.suggested_price_cop*a.qty_base);v+=O,E+=a.total_profit_cop});const R=v>0?E/v:0;return{totalFobUsd:Math.round(w*100)/100,totalFreightUsd:Math.round(t*100)/100,totalInsuranceUsd:Math.round(A*100)/100,totalCifUsd:Math.round(l*100)/100,totalOriginUsd:Math.round(x*100)/100,totalOriginCop:c,totalCifCop:b,totalItrCop:u,totalStorageCop:P,totalInspectionCop:h,totalAgencyCop:L,totalOtherLocalCop:B,totalArancelCop:M,totalIvaCop:d,totalBolsaCostosCop:p,sumDistCostPct:Math.round(k*1e3)/1e3,sumLandedAllocPct:Math.round(D*1e3)/1e3,totalRevenueCop:v,totalProfitCop:E,overallMarginPct:Math.round(R*1e4)/1e4}}async function N(o){const e=(window.getPageContainer||((n,t)=>n||document.getElementById("tab-pane-"+t)))(o,"preliquidaciones");if(e){e.innerHTML=`
    <div class="p-8 text-center text-slate-400">
      <i class="fas fa-spinner fa-spin mr-2"></i> Cargando simulaciones de preliquidación...
    </div>
  `;try{let n=[];try{n=(await $.list("import_simulations",{sort:"-id",page:1,perPage:100})).items||[]}catch{n=[]}nt(e,n)}catch(n){e.innerHTML=`
      <div class="p-8 text-center text-rose-500">
        <i class="fas fa-circle-exclamation mr-2"></i> ${n.message}
      </div>
    `}}}function nt(o,i){var u,P;const e=i.length,n=i.filter(h=>h.status==="aprobada").length,t=i.filter(h=>h.status==="estudio").length;o.innerHTML=`
    <!-- Barra Superior de Acciones -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="text-lg font-bold text-slate-900 flex items-center gap-2">
          <i class="fas fa-calculator text-blue-700"></i>
          Simulador y Preliquidación de Costos de Importación
        </h3>
        <span class="badge badge-blue text-[11px] font-semibold">Simulador</span>
        ${(window.gravyInfoTip||(()=>""))({title:"Preliquidación de Importación",whatIs:"Simulador 100% aislado de la contabilidad para estudio de viabilidad comercial.",purpose:"Estimar costos landed, aranceles, fletes y márgenes antes de comprometer una importación real."})}
      </div>
      <div class="flex items-center gap-2">
        <button type="button" class="btn btn-outline text-xs flex items-center gap-1.5 border-blue-300 text-blue-700 hover:bg-blue-50" id="btn-load-sample-preliq">
          <i class="fas fa-file-excel text-emerald-600"></i>
          <span>Cargar Muestra Excel (60x120 + TPB)</span>
        </button>
        <button type="button" class="btn btn-primary text-xs flex items-center gap-1.5" id="btn-new-preliq">
          <i class="fas fa-plus"></i>
          <span>Nueva Preliquidación</span>
        </button>
      </div>
    </div>

    <!-- KPIs de Simulaciones -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
      ${V("Total Simulaciones",e,"fas fa-folder-open","#7C3AED","#EDE9FE")}
      ${V("En Estudio",t,"fas fa-chart-pie","#D97706","#FEF3C7")}
      ${V("Aprobadas / Viables",n,"fas fa-circle-check","#059669","#DCFCE7")}
      ${V("Modelo de Referencia","muestra_preliq.xlsx","fas fa-file-invoice-dollar","#7C3AED","#EDE9FE")}
    </div>

    <!-- Filtros de Búsqueda -->
    <div class="bg-white rounded-2xl border p-3 mb-4 flex flex-wrap gap-3 items-center border-slate-200 shadow-sm">
      <input id="preliq-search" class="form-input flex-1 min-w-48 text-xs py-1.5" placeholder="Buscar por código, nombre de simulación o notas...">
      <select id="preliq-status-filter" class="form-input text-xs py-1.5" style="max-width:180px">
        <option value="">Todos los estados</option>
        <option value="borrador">Borradores</option>
        <option value="estudio">En Estudio</option>
        <option value="aprobada">Aprobadas / Viables</option>
        <option value="descartada">Descartadas</option>
      </select>
    </div>

    <!-- Tabla de Simulaciones Guardadas -->
    <div class="bg-white rounded-2xl border overflow-hidden border-slate-200 shadow-sm">
      <div class="overflow-x-auto">
        <table class="data-table w-full text-xs text-left" id="preliq-table">
          <thead>
            <tr class="bg-slate-50 text-slate-600 border-b border-slate-200">
              <th class="py-2.5 px-3">Código</th>
              <th class="py-2.5 px-3">Nombre del Escenario</th>
              <th class="py-2.5 px-3">Fecha</th>
              <th class="py-2.5 px-3 text-center">Contenedores</th>
              <th class="py-2.5 px-3 text-right">TRM (COP)</th>
              <th class="py-2.5 px-3 text-right">Flete USD</th>
              <th class="py-2.5 px-3 text-right">Bolsa Costos (COP)</th>
              <th class="py-2.5 px-3 text-center">Estado</th>
              <th class="py-2.5 px-3 text-center" style="width:130px">Acciones</th>
            </tr>
          </thead>
          <tbody id="preliq-tbody" class="divide-y divide-slate-100">
            ${i.length>0?i.map(rt).join(""):`
              <tr>
                <td colspan="9" class="text-center py-12 text-slate-400">
                  <div class="flex flex-col items-center justify-center gap-2">
                    <i class="fas fa-calculator text-3xl text-slate-300"></i>
                    <p class="font-medium">No hay preliquidaciones registradas aún.</p>
                    <p class="text-[11px] text-slate-400">Crea una nueva simulación o prueba con la muestra de referencia del Excel.</p>
                  </div>
                </td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `,(u=document.getElementById("btn-new-preliq"))==null||u.addEventListener("click",()=>{G(null,null,()=>N(o))}),(P=document.getElementById("btn-load-sample-preliq"))==null||P.addEventListener("click",()=>{const h=ot();G(null,h,()=>N(o))});const r=document.getElementById("preliq-search"),x=document.getElementById("preliq-status-filter"),c=()=>{const h=((r==null?void 0:r.value)||"").toLowerCase().trim(),L=(x==null?void 0:x.value)||"";document.querySelectorAll("#preliq-tbody tr[data-preliq-id]").forEach(w=>{const k=w.innerText.toLowerCase(),D=w.dataset.status||"",q=!h||k.includes(h),A=!L||D===L;w.style.display=q&&A?"":"none"})};r==null||r.addEventListener("input",c),x==null||x.addEventListener("change",c)}function V(o,i,e,n,t){return`
    <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04);transition:all .2s ease">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-purple-900/75">${o}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${n};background:${t}">
          <i class="${e}"></i>
        </div>
      </div>
      <p class="text-2xl font-extrabold tracking-tight text-purple-950">${i}</p>
    </div>
  `}function rt(o){const i=st[o.status]||{label:o.status,badge:"badge-gray",icon:"fa-tag"},e=o.created?o.created.split(" ")[0]:"—",n=o.summary_cache||{};return`
    <tr data-preliq-id="${o.id}" data-status="${o.status}" class="hover:bg-slate-50/80 transition-colors">
      <td class="py-2.5 px-3 font-mono font-bold text-blue-700">${window.esc(o.code||"S/N")}</td>
      <td class="py-2.5 px-3 font-semibold text-slate-800">
        <div>${window.esc(o.name||"Sin título")}</div>
        ${o.notes?`<div class="text-[10px] text-slate-400 truncate max-w-xs">${window.esc(o.notes)}</div>`:""}
      </td>
      <td class="py-2.5 px-3 text-slate-500">${e}</td>
      <td class="py-2.5 px-3 text-center font-bold text-slate-700">${o.containers_count||1}</td>
      <td class="py-2.5 px-3 text-right font-mono text-slate-600">${window.fmt(o.exchange_rate||0)}</td>
      <td class="py-2.5 px-3 text-right font-mono font-semibold text-sky-800">$ ${(n.totalFreightUsd||0).toLocaleString()} USD</td>
      <td class="py-2.5 px-3 text-right font-mono font-bold text-emerald-800">${window.fmt(n.totalBolsaCostosCop||0)}</td>
      <td class="py-2.5 px-3 text-center">
        <span class="badge ${i.badge} text-[10px] py-0.5 px-2">
          <i class="fas ${i.icon} mr-1"></i> ${i.label}
        </span>
      </td>
      <td class="py-2.5 px-3 text-center">
        <div class="flex items-center justify-center gap-1">
          <button type="button" class="btn btn-outline btn-xs p-1 text-blue-600 hover:text-blue-800" title="Abrir y Editar en Simulador" onclick="window.openPreliqById('${o.id}')">
            <i class="fas fa-calculator"></i>
          </button>
          <button type="button" class="btn btn-outline btn-xs p-1 text-emerald-600 hover:text-emerald-800" title="Exportar a Excel (Formato muestra_preliq)" onclick="window.exportPreliqById('${o.id}')">
            <i class="fas fa-file-excel"></i>
          </button>
          <button type="button" class="btn btn-outline btn-xs p-1 text-rose-600 hover:text-rose-800" title="Eliminar Simulación" onclick="window.deletePreliqById('${o.id}')">
            <i class="fas fa-trash-can"></i>
          </button>
        </div>
      </td>
    </tr>
  `}const lt=new Set(["cost_distribution_pct","arancel_rate","iva_rate","landed_allocation_pct","breakage_rate","commission_rate","target_margin"]);function T(o){if(o==null||isNaN(Number(o)))return"0";const i=Number(o),e=i>1?i:i*100,n=Math.round(e*1e3)/1e3;return String(n)}function y(o,i){if(o==null||o==="")return i;const e=Number(o);return isNaN(e)?i:e>1?e/100:e}async function G(o=null,i=null,e=null){var L,B,w,k,D,q,A,M;const n=document.getElementById("preliq-modal-overlay");n&&n.remove();let t;if(i)t=JSON.parse(JSON.stringify(i));else if(o)try{const d=await $.get("import_simulations",o),l=await $.listAll("import_simulation_lines",{filter:`simulation_id="${o}"`,sort:"line_order"});t={id:d.id,code:d.code,name:d.name,status:d.status,currency:d.currency||"USD",exchange_rate:d.exchange_rate||3200,containers_count:d.containers_count||1,freight_per_container_usd:d.freight_per_container_usd||0,origin_costs_per_container_usd:d.origin_costs_per_container_usd||0,insurance_rate:d.insurance_rate||.003,insurance_fixed_usd:d.insurance_fixed_usd||0,itr_per_container_cop:d.itr_per_container_cop||0,storage_per_container_cop:d.storage_per_container_cop||0,inspection_per_bl_cop:d.inspection_per_bl_cop||0,customs_agency_per_bl_cop:d.customs_agency_per_bl_cop||0,other_local_costs_cop:d.other_local_costs_cop||0,global_breakage_rate:d.global_breakage_rate||.02,global_commission_rate:d.global_commission_rate||.01,global_target_margin:.23,notes:d.notes||"",lines:l.map(s=>({id:s.id,product_type:s.product_type||"",boxes_count:s.boxes_count||0,conversion_factor:s.conversion_factor||1,unit_measure:s.unit_measure||"mt2",qty_base:s.qty_base||0,fob_unit:s.fob_unit||0,fob_total:s.fob_total||0,cost_distribution_pct:y(s.cost_distribution_pct,0),freight_usd:0,insurance_usd:0,base_cif_usd:0,arancel_rate:y(s.arancel_rate,0),iva_rate:y(s.iva_rate,.19),arancel_usd:0,arancel_cop:0,iva_usd:0,iva_cop:0,landed_allocation_pct:y(s.landed_allocation_pct,0),landed_total_item_cop:0,unit_initial_cost_cop:0,breakage_rate:y(s.breakage_rate,.02),breakage_amount_cop:0,commission_rate:y(s.commission_rate,.01),commission_amount_cop:0,unit_final_cost_cop:0,target_margin:y(s.target_margin,.23),suggested_price_cop:0,unit_profit_cop:0,total_profit_cop:0}))}}catch(d){window.showToast("Error al cargar la simulación: "+d.message,"error");return}else t={code:`PRELIQ-${Math.floor(1e3+Math.random()*9e3)}`,name:"Nueva Simulación de Importación",status:"borrador",currency:"USD",exchange_rate:4e3,containers_count:1,freight_per_container_usd:4e3,origin_costs_per_container_usd:300,insurance_rate:.003,insurance_fixed_usd:0,itr_per_container_cop:17e5,storage_per_container_cop:17e5,inspection_per_bl_cop:19e5,customs_agency_per_bl_cop:46e4,other_local_costs_cop:0,global_breakage_rate:.02,global_commission_rate:.01,global_target_margin:.23,notes:"",lines:[{product_type:"Producto Principal",boxes_count:1e3,conversion_factor:1.44,unit_measure:"mt2",qty_base:1440,fob_unit:4.5,fob_total:6480,cost_distribution_pct:1,freight_usd:4e3,insurance_usd:31.44,base_cif_usd:10511.44,arancel_rate:.15,iva_rate:.19,arancel_usd:0,arancel_cop:0,iva_usd:0,iva_cop:0,landed_allocation_pct:1,landed_total_item_cop:0,unit_initial_cost_cop:0,breakage_rate:.02,breakage_amount_cop:0,commission_rate:.01,commission_amount_cop:0,unit_final_cost_cop:0,target_margin:.23,suggested_price_cop:0,unit_profit_cop:0,total_profit_cop:0}]};const r=document.createElement("div");r.id="preliq-modal-overlay",r.style.cssText="position:fixed;inset:0;background:rgba(15,23,42,0.75);backdrop-filter:blur(4px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:12px;",r.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden w-full max-w-7xl h-[94vh] animate-in fade-in zoom-in-95 duration-150">
      
      <!-- Cabecera del Modal -->
      <div class="p-3.5 bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white flex items-center justify-between flex-wrap gap-2 border-b border-slate-700">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-400/30 text-blue-300 font-bold">
            <i class="fas fa-calculator text-base"></i>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h3 class="font-extrabold text-sm text-white" id="preliq-modal-title">
                ${t.id?"Editar Preliquidación":"Simulador de Preliquidación & Costos Landed"}
              </h3>
              <span class="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-400 text-slate-950">
                PROCESO AISLADO
              </span>
            </div>
            <p class="text-[11px] text-slate-300">
              Control manual "al tanteo" de porcentajes de distribución para estimación de viabilidad y precio sugerido.
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button type="button" class="btn btn-outline btn-xs bg-slate-800/80 text-emerald-300 border-slate-600 hover:bg-slate-700 flex items-center gap-1" id="btn-preliq-load-sample" title="Cargar los datos del Excel muestra_preliq.xlsx">
            <i class="fas fa-file-excel"></i> Muestra Excel
          </button>
          <button type="button" class="btn btn-outline btn-xs bg-slate-800/80 text-sky-300 border-slate-600 hover:bg-slate-700 flex items-center gap-1" id="btn-preliq-suggest-fob" title="Sincronizar el porcentaje de Asignación de Bolsa (% Asign. Total) con el prorrateo automático FOB">
            <i class="fas fa-wand-magic-sparkles"></i> Sincronizar Bolsa con FOB
          </button>
          <button type="button" class="btn btn-outline btn-xs bg-slate-800/80 text-amber-300 border-slate-600 hover:bg-slate-700 flex items-center gap-1" id="btn-preliq-export-excel" title="Descargar como archivo Excel">
            <i class="fas fa-download"></i> Descargar Excel
          </button>
          <button type="button" class="btn btn-primary btn-xs flex items-center gap-1" id="btn-preliq-save">
            <i class="fas fa-floppy-disk"></i> Guardar Simulación
          </button>
          <button type="button" class="text-slate-400 hover:text-white text-lg p-1 ml-2 border-0 bg-transparent cursor-pointer" id="btn-preliq-close">
            <i class="fas fa-xmark"></i>
          </button>
        </div>
      </div>

      <!-- Cuerpo del Modal (Scrollable) -->
      <div class="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/70 text-xs">
        
        <!-- Bloque 1: Parámetros del Escenario -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          
          <!-- Tarjeta A: Datos del Escenario y Tránsito -->
          <div class="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2.5">
            <div class="flex items-center justify-between border-b pb-1.5 border-slate-100">
              <span class="font-bold text-slate-800 flex items-center gap-1.5">
                <i class="fas fa-ship text-blue-600"></i> 1. Tránsito & Fletes
              </span>
              <select id="preliq-status" class="form-input text-[11px] py-0.5 px-2" style="width:110px">
                <option value="borrador" ${t.status==="borrador"?"selected":""}>Borrador</option>
                <option value="estudio" ${t.status==="estudio"?"selected":""}>En Estudio</option>
                <option value="aprobada" ${t.status==="aprobada"?"selected":""}>Aprobada</option>
                <option value="descartada" ${t.status==="descartada"?"selected":""}>Descartada</option>
              </select>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold text-slate-600 text-[10px] mb-0.5">Código:</label>
                <input type="text" id="preliq-code" class="form-input text-xs font-mono font-bold w-full" value="${window.esc(t.code)}">
              </div>
              <div>
                <label class="block font-semibold text-slate-600 text-[10px] mb-0.5">TRM COP <span class="text-rose-500">*</span></label>
                <input type="number" id="preliq-exchange-rate" class="form-input text-xs font-mono font-bold text-right w-full" min="1" step="1" value="${t.exchange_rate}">
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-600 text-[10px] mb-0.5">Nombre / Referencia de Estudio:</label>
              <input type="text" id="preliq-name" class="form-input text-xs font-semibold w-full" placeholder="Ej: Cerámica 60x120 - 3 Contenedores..." value="${window.esc(t.name)}">
            </div>

            <div class="grid grid-cols-3 gap-2">
              <div>
                <label class="block font-semibold text-slate-600 text-[10px] mb-0.5"># Contenedores:</label>
                <input type="number" id="preliq-containers" class="form-input text-xs font-bold text-center w-full" min="1" step="1" value="${t.containers_count}">
              </div>
              <div>
                <label class="block font-semibold text-slate-600 text-[10px] mb-0.5">Flete USD/Cont:</label>
                <input type="number" id="preliq-freight-cont" class="form-input text-xs font-mono text-right w-full" min="0" step="50" value="${t.freight_per_container_usd}">
              </div>
              <div>
                <label class="block font-semibold text-slate-600 text-[10px] mb-0.5">Origen USD/Cont:</label>
                <input type="number" id="preliq-origin-cont" class="form-input text-xs font-mono text-right w-full" min="0" step="10" value="${t.origin_costs_per_container_usd}">
              </div>
            </div>

            <div class="flex items-center justify-between text-[11px] pt-1 bg-slate-50 p-2 rounded-lg border border-slate-100 font-mono">
              <span class="text-slate-500">Total Flete:</span>
              <strong class="text-sky-900" id="lbl-preliq-total-freight">$ 0 USD</strong>
            </div>
          </div>

          <!-- Tarjeta B: Gastos Portuarios y Locales (COP) -->
          <div class="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2.5">
            <div class="flex items-center justify-between border-b pb-1.5 border-slate-100">
              <span class="font-bold text-slate-800 flex items-center gap-1.5">
                <i class="fas fa-truck text-emerald-600"></i> 2. Gastos Portuarios (COP)
              </span>
              <span class="text-[10px] text-slate-400">Por Contenedor / BL</span>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold text-slate-600 text-[10px] mb-0.5">ITR / Contenedor ($):</label>
                <input type="number" id="preliq-itr-cont" class="form-input text-xs font-mono text-right w-full" step="10000" value="${t.itr_per_container_cop}">
              </div>
              <div>
                <label class="block font-semibold text-slate-600 text-[10px] mb-0.5">Bodegaje / Cont ($):</label>
                <input type="number" id="preliq-storage-cont" class="form-input text-xs font-mono text-right w-full" step="10000" value="${t.storage_per_container_cop}">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block font-semibold text-slate-600 text-[10px] mb-0.5">Inspección / BL ($):</label>
                <input type="number" id="preliq-inspection-bl" class="form-input text-xs font-mono text-right w-full" step="10000" value="${t.inspection_per_bl_cop}">
              </div>
              <div>
                <label class="block font-semibold text-slate-600 text-[10px] mb-0.5">Agenciamiento / BL ($):</label>
                <input type="number" id="preliq-agency-bl" class="form-input text-xs font-mono text-right w-full" step="10000" value="${t.customs_agency_per_bl_cop}">
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-600 text-[10px] mb-0.5">Otros Gastos Locales / Flete a Bodega ($):</label>
              <input type="number" id="preliq-other-local" class="form-input text-xs font-mono text-right w-full" step="10000" value="${t.other_local_costs_cop}">
            </div>

            <div class="flex items-center justify-between text-[11px] pt-1 bg-slate-50 p-2 rounded-lg border border-slate-100 font-mono">
              <span class="text-slate-500">Total Gastos Locales:</span>
              <strong class="text-emerald-900" id="lbl-preliq-total-locals">$ 0 COP</strong>
            </div>
          </div>

          <!-- Tarjeta C: Bolsa Total de Costos & Resumen de Liquidación -->
          <div class="p-3 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-xl shadow-md space-y-2 flex flex-col justify-between">
            <div class="flex items-center justify-between border-b pb-1.5 border-slate-700">
              <span class="font-extrabold text-xs text-blue-200 flex items-center gap-1.5">
                <i class="fas fa-sack-dollar text-amber-400"></i> BOLSA TOTAL DE COSTOS
              </span>
              <span class="text-[10px] text-slate-300 font-mono" id="lbl-preliq-cif-usd">CIF: $ 0 USD</span>
            </div>

            <div class="space-y-1 text-[11px]">
              <div class="flex justify-between text-slate-300">
                <span>Base CIF (Mercancía + Logística):</span>
                <span class="font-mono text-white" id="lbl-res-cif-cop">$ 0</span>
              </div>
              <div class="flex justify-between text-slate-300">
                <span>Gastos Origen (COP):</span>
                <span class="font-mono text-white" id="lbl-res-origin-cop">$ 0</span>
              </div>
              <div class="flex justify-between text-slate-300">
                <span>Gastos Locales Puerto:</span>
                <span class="font-mono text-white" id="lbl-res-ports-cop">$ 0</span>
              </div>
              <div class="flex justify-between text-slate-300">
                <span>Aranceles DIAN:</span>
                <span class="font-mono text-amber-300" id="lbl-res-arancel-cop">$ 0</span>
              </div>
              <div class="flex justify-between text-slate-300">
                <span>IVA Importación DIAN:</span>
                <span class="font-mono text-amber-300" id="lbl-res-iva-cop">$ 0</span>
              </div>
            </div>

            <div class="p-2.5 bg-blue-950/80 rounded-xl border border-blue-400/30 text-center mt-1">
              <div class="text-[10px] uppercase tracking-wider font-extrabold text-blue-300">Costo Total Desembolsado</div>
              <div class="text-xl font-black text-amber-300 font-mono mt-0.5" id="lbl-res-bolsa-total">$ 0 COP</div>
              <div class="text-[9px] text-slate-400 mt-0.5">Bolsa total a distribuir al tanteo entre los productos</div>
            </div>
          </div>

        </div>

        <!-- Bloque 2: Tabla Reactiva de Productos con Controles Al Tanteo -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden space-y-0">
          
          <div class="p-3 bg-slate-50/90 border-b border-slate-200 flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-3">
              <h4 class="font-bold text-xs text-slate-800 flex items-center gap-1.5">
                <i class="fas fa-boxes-packing text-blue-600"></i>
                Productos y Distribución al Tanteo
              </h4>

              <!-- Indicador de Balance de % Distribución -->
              <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold" id="badge-dist-flete-wrap" style="background:#ECFDF5;border-color:#A7F3D0">
                <span class="text-slate-500">Distribución Flete:</span>
                <span class="font-mono text-emerald-700 font-bold" id="lbl-sum-dist-pct">100%</span>
                <span class="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold border border-emerald-300">Auto 100%</span>
              </div>

              <!-- Indicador de Balance de % Asignación de Costo Total -->
              <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold" id="badge-dist-landed-wrap" style="background:#F8FAFC;border-color:#E2E8F0">
                <span class="text-slate-500">Asignación Bolsa Costos:</span>
                <span class="font-mono" id="lbl-sum-alloc-pct">0%</span>
              </div>
            </div>

            <div class="flex items-center gap-2">
              <button type="button" class="btn btn-primary btn-xs flex items-center gap-1" id="btn-preliq-add-line">
                <i class="fas fa-plus"></i> Agregar Producto
              </button>
            </div>
          </div>

          <!-- Contenedor con Scroll Horizontal para la Matriz Completa -->
          <div class="overflow-x-auto max-h-[48vh] border border-slate-200 rounded-xl shadow-inner bg-white">
            <style>
              #preliq-lines-table input[type=number]::-webkit-inner-spin-button,
              #preliq-lines-table input[type=number]::-webkit-outer-spin-button {
                opacity: 0.25;
                cursor: pointer;
              }
              #preliq-lines-table input[type=number]:hover::-webkit-inner-spin-button,
              #preliq-lines-table input[type=number]:focus::-webkit-inner-spin-button {
                opacity: 1;
              }
            </style>
            <table class="text-xs text-left border-collapse" id="preliq-lines-table" style="min-width:3200px; width:100%; table-layout:fixed;">
              <thead class="sticky top-0 bg-slate-100 text-slate-700 font-semibold border-b border-slate-300 z-10 shadow-sm">
                <tr>
                  <th class="py-2.5 px-2 text-center" style="width:45px">#</th>
                  <th class="py-2.5 px-2" style="width:220px">Producto / Partida</th>
                  <th class="py-2.5 px-2 text-right" style="width:110px">Cajas</th>
                  <th class="py-2.5 px-2 text-right" style="width:100px">Factor</th>
                  <th class="py-2.5 px-2 text-right" style="width:130px">Cant. Base</th>
                  <th class="py-2.5 px-2 text-center" style="width:95px">Unidad</th>
                  <th class="py-2.5 px-2 text-right" style="width:125px">FOB Unit ($)</th>
                  <th class="py-2.5 px-2 text-right" style="width:135px">FOB Total ($)</th>
                  <th class="py-2.5 px-2 text-right bg-blue-50/70 border-x border-blue-200" style="width:130px" title="Prorrateo Automático de Costo (Flete y Seguro) basado en Cantidad × Costo FOB. Suma siempre 100%">
                    <div class="flex items-center justify-end gap-1">
                      <span>% Dist. Costo</span>
                      <span class="text-[9px] px-1 py-0.5 rounded font-extrabold bg-blue-200 text-blue-800 border border-blue-300" title="Prorrateo automático Cantidad × Costo FOB">AUTO</span>
                    </div>
                  </th>
                  <th class="py-2.5 px-2 text-right" style="width:110px">Seguro ($)</th>
                  <th class="py-2.5 px-2 text-right" style="width:125px">Flete ($)</th>
                  <th class="py-2.5 px-2 text-right" style="width:135px">Base CIF ($)</th>
                  <th class="py-2.5 px-2 text-right" style="width:100px">Arancel %</th>
                  <th class="py-2.5 px-2 text-right" style="width:100px">IVA %</th>
                  <th class="py-2.5 px-2 text-right" style="width:135px">Arancel ($COP)</th>
                  <th class="py-2.5 px-2 text-right" style="width:135px">IVA ($COP)</th>
                  <th class="py-2.5 px-2 text-right bg-amber-50/80 border-x border-amber-200" style="width:125px" title="Porcentaje manual al tanteo para asignar la bolsa total de costos">
                    % Asign. Total <i class="fas fa-sliders text-amber-600 text-[10px]"></i>
                  </th>
                  <th class="py-2.5 px-2 text-right" style="width:145px">Costo Asign. ($)</th>
                  <th class="py-2.5 px-2 text-right font-bold text-slate-800" style="width:140px">Costo Inic./Unid</th>
                  <th class="py-2.5 px-2 text-right" style="width:105px">Rotura %</th>
                  <th class="py-2.5 px-2 text-right" style="width:105px">Comisión %</th>
                  <th class="py-2.5 px-2 text-right font-extrabold bg-indigo-50/80 text-indigo-950 border-x border-indigo-200" style="width:145px">
                    Costo Final/Unid
                  </th>
                  <th class="py-2.5 px-2 text-right bg-emerald-50/50" style="width:105px">Margen %</th>
                  <th class="py-2.5 px-2 text-right font-black bg-emerald-50 text-emerald-900 border-x border-emerald-200" style="width:150px">
                    Precio Sugerido
                  </th>
                  <th class="py-2.5 px-2 text-right" style="width:130px">Margen ($)</th>
                  <th class="py-2.5 px-2 text-right font-bold text-emerald-700" style="width:145px">Utilidad Total</th>
                  <th class="py-2.5 px-2 text-center" style="width:50px"></th>
                </tr>
              </thead>
              <tbody id="preliq-lines-tbody" class="divide-y divide-slate-200">
                <!-- Filas renderizadas dinámicamente -->
              </tbody>
              <tfoot class="sticky bottom-0 bg-slate-100/95 font-bold border-t-2 border-slate-300 text-slate-800 z-10" id="preliq-lines-tfoot">
                <!-- Fila de Totales -->
              </tfoot>
            </table>
          </div>

        </div>

        <!-- Bloque 3: Resumen Ejecutivo de Rentabilidad y Viabilidad -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          
          <div class="p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
            <span class="text-[10px] uppercase font-bold text-slate-400">Total Unidades Base</span>
            <div class="text-base font-extrabold text-slate-800 font-mono mt-0.5" id="kpi-total-units">0</div>
            <div class="text-[10px] text-slate-400 mt-1">Superficie o unidades importadas</div>
          </div>

          <div class="p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
            <span class="text-[10px] uppercase font-bold text-slate-400">Facturación Estimada Sugerida</span>
            <div class="text-base font-extrabold text-sky-900 font-mono mt-0.5" id="kpi-total-revenue">$ 0 COP</div>
            <div class="text-[10px] text-slate-400 mt-1">Ventas brutas a precios sugeridos</div>
          </div>

          <div class="p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
            <span class="text-[10px] uppercase font-bold text-slate-400">Utilidad Bruta Proyectada</span>
            <div class="text-base font-extrabold text-emerald-700 font-mono mt-0.5" id="kpi-total-profit">$ 0 COP</div>
            <div class="text-[10px] text-slate-400 mt-1">Beneficio después de rotura y comisión</div>
          </div>

          <div class="p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
            <span class="text-[10px] uppercase font-bold text-slate-400">Margen Promedio de Operación</span>
            <div class="text-base font-black text-indigo-700 font-mono mt-0.5" id="kpi-overall-margin">0.0 %</div>
            <div class="text-[10px] text-slate-400 mt-1">Rentabilidad sobre ventas</div>
          </div>

        </div>

      </div>

      <!-- Pie del Modal -->
      <div class="p-3 bg-white border-t border-slate-200 flex items-center justify-between flex-wrap gap-2 text-xs">
        <div class="flex items-center gap-2 text-slate-500">
          <i class="fas fa-info-circle text-blue-500"></i>
          <span>Este simulador es autónomo. Los valores calculados sirven para toma de decisiones y fijación de precios comerciales.</span>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" class="btn btn-outline" id="btn-preliq-cancel">Cerrar</button>
          <button type="button" class="btn btn-primary" id="btn-preliq-save-bottom">
            <i class="fas fa-floppy-disk mr-1"></i> Guardar Simulación
          </button>
        </div>
      </div>

    </div>
  `,document.body.appendChild(r);function x(){const d=r.querySelector("#preliq-lines-tbody"),l=r.querySelector("#preliq-lines-tfoot");if(!d||!l)return;const s=X(t),_=r.querySelector("#badge-dist-flete-wrap"),b=r.querySelector("#lbl-sum-dist-pct");b&&_&&(b.innerText=`${Math.round(s.sumDistCostPct*100)}%`,Math.abs(s.sumDistCostPct-1)<.001?(_.style.background="#ECFDF5",_.style.borderColor="#A7F3D0",b.className="font-mono text-emerald-700 font-bold"):(_.style.background="#FEF3C7",_.style.borderColor="#FDE68A",b.className="font-mono text-amber-700 font-bold"));const p=r.querySelector("#badge-dist-landed-wrap"),v=r.querySelector("#lbl-sum-alloc-pct");v&&p&&(v.innerText=`${Math.round(s.sumLandedAllocPct*100)}%`,Math.abs(s.sumLandedAllocPct-1)<.001?(p.style.background="#ECFDF5",p.style.borderColor="#A7F3D0",v.className="font-mono text-emerald-700 font-bold"):(p.style.background="#FFF1F2",p.style.borderColor="#FECDD3",v.className="font-mono text-rose-700 font-bold"));const E=r.querySelector("#lbl-preliq-cif-usd");E&&(E.textContent=`CIF: $ ${s.totalCifUsd.toLocaleString()} USD`);const R=r.querySelector("#lbl-preliq-total-freight");R&&(R.textContent=`$ ${s.totalFreightUsd.toLocaleString()} USD ($ ${(s.totalFreightUsd*t.exchange_rate).toLocaleString()} COP)`);const a=r.querySelector("#lbl-preliq-total-locals"),m=s.totalItrCop+s.totalStorageCop+s.totalInspectionCop+s.totalAgencyCop+s.totalOtherLocalCop;a&&(a.textContent=`$ ${m.toLocaleString()} COP`);const f=r.querySelector("#lbl-res-cif-cop");f&&(f.textContent=`$ ${s.totalCifCop.toLocaleString()}`);const S=r.querySelector("#lbl-res-origin-cop");S&&(S.textContent=`$ ${s.totalOriginCop.toLocaleString()}`);const I=r.querySelector("#lbl-res-ports-cop");I&&(I.textContent=`$ ${m.toLocaleString()}`);const O=r.querySelector("#lbl-res-arancel-cop");O&&(O.textContent=`$ ${s.totalArancelCop.toLocaleString()}`);const H=r.querySelector("#lbl-res-iva-cop");H&&(H.textContent=`$ ${s.totalIvaCop.toLocaleString()}`);const J=r.querySelector("#lbl-res-bolsa-total");J&&(J.textContent=`$ ${s.totalBolsaCostosCop.toLocaleString()} COP`);let K=0;t.lines.forEach(F=>K+=F.qty_base);const Z=r.querySelector("#kpi-total-units");Z&&(Z.textContent=`${K.toLocaleString()}`);const W=r.querySelector("#kpi-total-revenue");W&&(W.textContent=`$ ${s.totalRevenueCop.toLocaleString()}`);const Y=r.querySelector("#kpi-total-profit");Y&&(Y.textContent=`$ ${s.totalProfitCop.toLocaleString()}`);const tt=r.querySelector("#kpi-overall-margin");tt&&(tt.textContent=`${(s.overallMarginPct*100).toFixed(1)} %`),d.querySelectorAll("tr[data-line-index]").forEach(F=>{const U=Number(F.dataset.lineIndex),g=t.lines[U];if(!g)return;const C=(j,it)=>{const et=F.querySelector(`.${j}`);et&&(et.textContent=it)};C("cell-fob-total",`$ ${(g.fob_total||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`);const z=F.querySelector(".cell-cost-dist-pct");if(z){const j=`${(Number(g.cost_distribution_pct||0)*100).toFixed(2)}%`;z.value=j,z.title=`Prorrateo FOB automático: $ ${(g.fob_total||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})} / $ ${s.totalFobUsd.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})} = ${j} (Suma 100%)`}C("cell-insurance-usd",`$ ${(g.insurance_usd||0).toFixed(2)}`),C("cell-freight-usd",`$ ${(g.freight_usd||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`),C("cell-base-cif-usd",`$ ${(g.base_cif_usd||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`),C("cell-arancel-cop",`${(g.arancel_cop||0).toLocaleString()}`),C("cell-iva-cop",`${(g.iva_cop||0).toLocaleString()}`),C("cell-landed-total-item-cop",`${(g.landed_total_item_cop||0).toLocaleString()}`),C("cell-unit-initial-cost-cop",`${(g.unit_initial_cost_cop||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`),C("cell-unit-final-cost-cop",`${(g.unit_final_cost_cop||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`),C("cell-suggested-price-cop",`${(g.suggested_price_cop||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`),C("cell-unit-profit-cop",`${(g.unit_profit_cop||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`),C("cell-total-profit-cop",`${(g.total_profit_cop||0).toLocaleString()}`);const Q=F.querySelector('input[data-field="qty_base"]');Q&&document.activeElement!==Q&&(Q.value=String(g.qty_base))}),l.innerHTML=`
      <tr>
        <td colspan="2" class="py-2.5 px-3 whitespace-nowrap" style="width:265px">TOTALES</td>
        <td class="py-2.5 px-2 text-right font-mono whitespace-nowrap" style="width:110px">${t.lines.reduce((F,U)=>F+(Number(U.boxes_count)||0),0).toLocaleString()}</td>
        <td class="py-2.5 px-2" style="width:100px"></td>
        <td class="py-2.5 px-2 text-right font-mono whitespace-nowrap" style="width:130px">${t.lines.reduce((F,U)=>F+(Number(U.qty_base)||0),0).toLocaleString()}</td>
        <td class="py-2.5 px-2" style="width:95px"></td>
        <td class="py-2.5 px-2" style="width:125px"></td>
        <td class="py-2.5 px-2 text-right font-mono whitespace-nowrap" style="width:135px">$ ${s.totalFobUsd.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}</td>
        <td class="py-2.5 px-2 text-right font-mono font-extrabold text-blue-950 bg-blue-100/80 border-x border-blue-200 whitespace-nowrap" style="width:130px">${Math.round(s.sumDistCostPct*100)}%</td>
        <td class="py-2.5 px-2 text-right font-mono whitespace-nowrap" style="width:110px">$ ${s.totalInsuranceUsd.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}</td>
        <td class="py-2.5 px-2 text-right font-mono whitespace-nowrap" style="width:125px">$ ${s.totalFreightUsd.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}</td>
        <td class="py-2.5 px-2 text-right font-mono whitespace-nowrap" style="width:135px">$ ${s.totalCifUsd.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}</td>
        <td class="py-2.5 px-2" style="width:100px"></td>
        <td class="py-2.5 px-2" style="width:100px"></td>
        <td class="py-2.5 px-2 text-right font-mono whitespace-nowrap" style="width:135px">${s.totalArancelCop.toLocaleString()}</td>
        <td class="py-2.5 px-2 text-right font-mono whitespace-nowrap" style="width:135px">${s.totalIvaCop.toLocaleString()}</td>
        <td class="py-2.5 px-2 text-right font-mono bg-amber-50/80 border-x border-amber-200 whitespace-nowrap" style="width:125px">${Math.round(s.sumLandedAllocPct*100)}%</td>
        <td class="py-2.5 px-2 text-right font-mono whitespace-nowrap" style="width:145px">${s.totalBolsaCostosCop.toLocaleString()}</td>
        <td colspan="7" class="py-2.5 px-2" style="width:880px"></td>
        <td class="py-2.5 px-2 text-right font-mono text-emerald-800 font-extrabold whitespace-nowrap" style="width:145px">${s.totalProfitCop.toLocaleString()}</td>
        <td class="py-2.5 px-2" style="width:50px"></td>
      </tr>
    `}function c(){const d=r.querySelector("#preliq-lines-tbody");d&&(d.innerHTML=t.lines.map((l,s)=>`
      <tr class="hover:bg-slate-50/80 transition-colors" data-line-index="${s}">
        <td class="py-2.5 px-2 text-center text-slate-400 font-mono" style="width:45px">${s+1}</td>
        
        <!-- Nombre Producto -->
        <td class="py-2.5 px-2" style="width:220px">
          <input type="text" class="form-input text-xs font-semibold py-1.5 px-2.5 w-full line-field rounded-lg border-slate-300 bg-white focus:ring-1 focus:ring-blue-500 shadow-sm" data-field="product_type" value="${window.esc(l.product_type)}" title="${window.esc(l.product_type)}">
        </td>

        <!-- Cajas -->
        <td class="py-2.5 px-2 text-right" style="width:110px">
          <input type="number" class="form-input text-xs text-right font-mono py-1.5 px-2 w-full line-field rounded-lg border-slate-300 bg-white focus:ring-1 focus:ring-blue-500 shadow-sm" data-field="boxes_count" min="0" step="1" value="${l.boxes_count}">
        </td>

        <!-- Factor -->
        <td class="py-2.5 px-2 text-right" style="width:100px">
          <input type="number" class="form-input text-xs text-right font-mono py-1.5 px-2 w-full line-field rounded-lg border-slate-300 bg-white focus:ring-1 focus:ring-blue-500 shadow-sm" data-field="conversion_factor" min="0" step="0.01" value="${l.conversion_factor}">
        </td>

        <!-- Cantidad Base -->
        <td class="py-2.5 px-2 text-right" style="width:130px">
          <input type="number" class="form-input text-xs text-right font-bold font-mono py-1.5 px-2 w-full line-field rounded-lg border-slate-300 bg-white focus:ring-1 focus:ring-blue-500 shadow-sm" data-field="qty_base" min="0.01" step="0.01" value="${l.qty_base}">
        </td>

        <!-- Unidad -->
        <td class="py-2.5 px-2 text-center" style="width:95px">
          <input type="text" class="form-input text-xs text-center py-1.5 px-1.5 w-full line-field rounded-lg border-slate-300 bg-white focus:ring-1 focus:ring-blue-500 shadow-sm" data-field="unit_measure" value="${window.esc(l.unit_measure||"mt2")}">
        </td>

        <!-- FOB Unit USD -->
        <td class="py-2.5 px-2 text-right" style="width:125px">
          <input type="number" class="form-input text-xs text-right font-mono py-1.5 px-2 w-full line-field rounded-lg border-slate-300 bg-white focus:ring-1 focus:ring-blue-500 shadow-sm" data-field="fob_unit" min="0" step="0.01" value="${l.fob_unit}">
        </td>

        <!-- FOB Total USD -->
        <td class="py-2.5 px-2 text-right font-mono font-semibold text-slate-800 whitespace-nowrap cell-fob-total" style="width:135px">
          $ ${(l.fob_total||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
        </td>

        <!-- % Distribución Costo Flete (AUTOMÁTICO: Cantidad x Costo FOB) -->
        <td class="py-2.5 px-2 text-right bg-blue-50/40 border-x border-blue-200" style="width:130px">
          <input type="text" readonly tabindex="-1" class="form-input text-xs text-right font-mono font-extrabold text-blue-900 py-1.5 px-2 w-full rounded-lg border-blue-300 bg-blue-100/60 cursor-default shadow-sm select-all cell-cost-dist-pct" data-field="cost_distribution_pct" value="${(Number(l.cost_distribution_pct||0)*100).toFixed(2)}%" title="Prorrateado automáticamente por FOB Total (Cantidades × Costo FOB). Suma siempre 100%">
        </td>

        <!-- Seguro USD -->
        <td class="py-2.5 px-2 text-right font-mono text-slate-600 whitespace-nowrap cell-insurance-usd" style="width:110px">
          $ ${(l.insurance_usd||0).toFixed(2)}
        </td>

        <!-- Flete USD -->
        <td class="py-2.5 px-2 text-right font-mono text-sky-800 whitespace-nowrap cell-freight-usd" style="width:125px">
          $ ${(l.freight_usd||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
        </td>

        <!-- Base CIF USD -->
        <td class="py-2.5 px-2 text-right font-mono font-semibold text-slate-900 whitespace-nowrap cell-base-cif-usd" style="width:135px">
          $ ${(l.base_cif_usd||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
        </td>

        <!-- % Arancel (0 - 100) -->
        <td class="py-2.5 px-2 text-right" style="width:100px">
          <input type="number" class="form-input text-xs text-right font-mono py-1.5 px-2 w-full line-field rounded-lg border-slate-300 bg-white focus:ring-1 focus:ring-blue-500 shadow-sm" data-field="arancel_rate" min="0" max="100" step="any" value="${T(l.arancel_rate)}" placeholder="0">
        </td>

        <!-- % IVA (0 - 100) -->
        <td class="py-2.5 px-2 text-right" style="width:100px">
          <input type="number" class="form-input text-xs text-right font-mono py-1.5 px-2 w-full line-field rounded-lg border-slate-300 bg-white focus:ring-1 focus:ring-blue-500 shadow-sm" data-field="iva_rate" min="0" max="100" step="any" value="${T(l.iva_rate)}" placeholder="19">
        </td>

        <!-- Arancel COP -->
        <td class="py-2.5 px-2 text-right font-mono text-slate-700 whitespace-nowrap cell-arancel-cop" style="width:135px">
          ${(l.arancel_cop||0).toLocaleString()}
        </td>

        <!-- IVA COP -->
        <td class="py-2.5 px-2 text-right font-mono text-slate-700 whitespace-nowrap cell-iva-cop" style="width:135px">
          ${(l.iva_cop||0).toLocaleString()}
        </td>

        <!-- % Asignación Bolsa Total (AL TANTEO: 0 - 100) -->
        <td class="py-2.5 px-2 text-right bg-amber-50/60 border-x border-amber-200" style="width:125px">
          <input type="number" class="form-input text-xs text-right font-mono font-bold text-amber-950 py-1.5 px-2 w-full line-field rounded-lg border-amber-300 bg-amber-50/50 focus:ring-1 focus:ring-amber-500 shadow-sm" data-field="landed_allocation_pct" min="0" max="100" step="any" value="${T(l.landed_allocation_pct)}" placeholder="0">
        </td>

        <!-- Costo Asignado COP -->
        <td class="py-2.5 px-2 text-right font-mono font-semibold text-slate-800 whitespace-nowrap cell-landed-total-item-cop" style="width:145px">
          ${(l.landed_total_item_cop||0).toLocaleString()}
        </td>

        <!-- Costo Inicial Unitario COP -->
        <td class="py-2.5 px-2 text-right font-mono font-bold text-slate-900 whitespace-nowrap cell-unit-initial-cost-cop" style="width:140px">
          ${(l.unit_initial_cost_cop||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
        </td>

        <!-- Rotura % (0 - 100) -->
        <td class="py-2.5 px-2 text-right" style="width:105px">
          <input type="number" class="form-input text-xs text-right font-mono py-1.5 px-2 w-full line-field rounded-lg border-slate-300 bg-white focus:ring-1 focus:ring-blue-500 shadow-sm" data-field="breakage_rate" min="0" max="100" step="any" value="${T(l.breakage_rate)}" placeholder="0">
        </td>

        <!-- Comisión % (0 - 100) -->
        <td class="py-2.5 px-2 text-right" style="width:105px">
          <input type="number" class="form-input text-xs text-right font-mono py-1.5 px-2 w-full line-field rounded-lg border-slate-300 bg-white focus:ring-1 focus:ring-blue-500 shadow-sm" data-field="commission_rate" min="0" max="100" step="any" value="${T(l.commission_rate)}" placeholder="0">
        </td>

        <!-- Costo Final Unitario COP -->
        <td class="py-2.5 px-2 text-right font-mono font-extrabold bg-indigo-50/50 text-indigo-950 border-x border-indigo-200 whitespace-nowrap cell-unit-final-cost-cop" style="width:145px">
          ${(l.unit_final_cost_cop||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
        </td>

        <!-- Margen % (0 - 100) -->
        <td class="py-2.5 px-2 text-right bg-emerald-50/30" style="width:105px">
          <input type="number" class="form-input text-xs text-right font-mono font-bold py-1.5 px-2 w-full line-field rounded-lg border-emerald-300 bg-white focus:ring-1 focus:ring-emerald-500 shadow-sm" data-field="target_margin" min="0" max="100" step="any" value="${T(l.target_margin)}" placeholder="0">
        </td>

        <!-- Precio Sugerido Venta -->
        <td class="py-2.5 px-2 text-right font-mono font-black text-emerald-900 bg-emerald-50/70 border-x border-emerald-200 whitespace-nowrap cell-suggested-price-cop" style="width:150px">
          ${(l.suggested_price_cop||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
        </td>

        <!-- Margen Unitario $ -->
        <td class="py-2.5 px-2 text-right font-mono text-slate-700 whitespace-nowrap cell-unit-profit-cop" style="width:130px">
          ${(l.unit_profit_cop||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
        </td>

        <!-- Utilidad Total $ -->
        <td class="py-2.5 px-2 text-right font-mono font-bold text-emerald-700 whitespace-nowrap cell-total-profit-cop" style="width:145px">
          ${(l.total_profit_cop||0).toLocaleString()}
        </td>

        <!-- Eliminar fila -->
        <td class="py-2.5 px-2 text-center" style="width:50px">
          <button type="button" class="text-rose-500 hover:text-rose-700 border-0 bg-transparent cursor-pointer p-1 transition-colors" data-remove-line="${s}" title="Eliminar fila">
            <i class="fas fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `).join(""),d.querySelectorAll(".line-field").forEach(l=>{l.addEventListener("focus",()=>{l.select()}),l.addEventListener("input",s=>{const _=s.target.closest("tr"),b=Number(_==null?void 0:_.dataset.lineIndex),p=s.target.dataset.field;if(isNaN(b)||!p||!t.lines[b])return;const v=s.target.value;if(p==="product_type"||p==="unit_measure")t.lines[b][p]=v;else if(lt.has(p)){const E=parseFloat(v);t.lines[b][p]=isNaN(E)?0:E/100}else t.lines[b][p]=parseFloat(v)||0;x()})}),d.querySelectorAll("[data-remove-line]").forEach(l=>{l.addEventListener("click",()=>{const s=Number(l.dataset.removeLine);if(t.lines.length<=1){window.showToast("Debe haber al menos un producto en la preliquidación.","warning");return}t.lines.splice(s,1),c()})}),x())}const u=(d,l,s=!0)=>{const _=r.querySelector(`#${d}`);_&&_.addEventListener("input",()=>{s?t[l]=parseFloat(_.value)||0:t[l]=_.value,x()})};u("preliq-code","code",!1),u("preliq-name","name",!1),u("preliq-status","status",!1),u("preliq-exchange-rate","exchange_rate",!0),u("preliq-containers","containers_count",!0),u("preliq-freight-cont","freight_per_container_usd",!0),u("preliq-origin-cont","origin_costs_per_container_usd",!0),u("preliq-itr-cont","itr_per_container_cop",!0),u("preliq-storage-cont","storage_per_container_cop",!0),u("preliq-inspection-bl","inspection_per_bl_cop",!0),u("preliq-agency-bl","customs_agency_per_bl_cop",!0),u("preliq-other-local","other_local_costs_cop",!0),(L=r.querySelector("#btn-preliq-add-line"))==null||L.addEventListener("click",()=>{t.lines.push({product_type:`Producto ${t.lines.length+1}`,boxes_count:0,conversion_factor:1,unit_measure:"unidad",qty_base:100,fob_unit:1,fob_total:100,cost_distribution_pct:0,freight_usd:0,insurance_usd:0,base_cif_usd:0,arancel_rate:.1,iva_rate:.19,arancel_usd:0,arancel_cop:0,iva_usd:0,iva_cop:0,landed_allocation_pct:0,landed_total_item_cop:0,unit_initial_cost_cop:0,breakage_rate:t.global_breakage_rate||.02,breakage_amount_cop:0,commission_rate:t.global_commission_rate||.01,commission_amount_cop:0,unit_final_cost_cop:0,target_margin:t.global_target_margin||.23,suggested_price_cop:0,unit_profit_cop:0,total_profit_cop:0}),c(),window.showToast("Nuevo producto agregado. Costo distribuido automáticamente al 100%.","info")}),(B=r.querySelector("#btn-preliq-suggest-fob"))==null||B.addEventListener("click",()=>{let d=0;if(t.lines.forEach(s=>d+=s.qty_base*s.fob_unit),d<=0){window.showToast("Ingrese cantidades y precios FOB primero.","warning");return}t.lines.forEach(s=>{s.landed_allocation_pct=s.cost_distribution_pct});const l=r.querySelector("#preliq-lines-tbody");l&&l.querySelectorAll("tr[data-line-index]").forEach(s=>{const _=Number(s.dataset.lineIndex),b=t.lines[_];if(!b)return;const p=s.querySelector('input[data-field="landed_allocation_pct"]');p&&(p.value=T(b.landed_allocation_pct))}),x(),window.showToast("Porcentajes de Asignación de Bolsa sincronizados con el prorrateo FOB (100%).","info")}),(w=r.querySelector("#btn-preliq-load-sample"))==null||w.addEventListener("click",()=>{t=ot(),r.querySelector("#preliq-code").value=t.code,r.querySelector("#preliq-name").value=t.name,r.querySelector("#preliq-exchange-rate").value=String(t.exchange_rate),r.querySelector("#preliq-containers").value=String(t.containers_count),r.querySelector("#preliq-freight-cont").value=String(t.freight_per_container_usd),r.querySelector("#preliq-origin-cont").value=String(t.origin_costs_per_container_usd),r.querySelector("#preliq-itr-cont").value=String(t.itr_per_container_cop),r.querySelector("#preliq-storage-cont").value=String(t.storage_per_container_cop),r.querySelector("#preliq-inspection-bl").value=String(t.inspection_per_bl_cop),r.querySelector("#preliq-agency-bl").value=String(t.customs_agency_per_bl_cop),r.querySelector("#preliq-other-local").value=String(t.other_local_costs_cop),c(),window.showToast("Datos de muestra_preliq.xlsx cargados.","success")}),(k=r.querySelector("#btn-preliq-export-excel"))==null||k.addEventListener("click",()=>{at(t)});const P=async()=>{const d=r.querySelector("#btn-preliq-save");d&&(d.disabled=!0);try{const l=X(t),s={code:t.code.trim()||`PRELIQ-${Date.now().toString().slice(-4)}`,name:t.name.trim()||"Simulación de Importación",status:t.status||"borrador",currency:t.currency||"USD",exchange_rate:Number(t.exchange_rate)||3200,containers_count:Number(t.containers_count)||1,freight_per_container_usd:Number(t.freight_per_container_usd)||0,origin_costs_per_container_usd:Number(t.origin_costs_per_container_usd)||0,insurance_rate:Number(t.insurance_rate)||.003,insurance_fixed_usd:Number(t.insurance_fixed_usd)||0,itr_per_container_cop:Number(t.itr_per_container_cop)||0,storage_per_container_cop:Number(t.storage_per_container_cop)||0,inspection_per_bl_cop:Number(t.inspection_per_bl_cop)||0,customs_agency_per_bl_cop:Number(t.customs_agency_per_bl_cop)||0,other_local_costs_cop:Number(t.other_local_costs_cop)||0,global_breakage_rate:Number(t.global_breakage_rate)||.02,global_commission_rate:Number(t.global_commission_rate)||.01,notes:t.notes||"",summary_cache:l,created:new Date().toISOString().replace("T"," ").substring(0,19),updated:new Date().toISOString().replace("T"," ").substring(0,19)};let _=t.id;if(t.id?await $.update("import_simulations",t.id,s):(_=(await $.create("import_simulations",s)).id,t.id=_),_){try{const b=await $.listAll("import_simulation_lines",{filter:`simulation_id="${_}"`});for(const p of b)await $.delete("import_simulation_lines",p.id)}catch{}for(let b=0;b<t.lines.length;b++){const p=t.lines[b];await $.create("import_simulation_lines",{simulation_id:_,product_type:p.product_type||"Ítem",boxes_count:p.boxes_count||0,conversion_factor:p.conversion_factor||1,unit_measure:p.unit_measure||"mt2",qty_base:p.qty_base||0,fob_unit:p.fob_unit||0,fob_total:p.fob_total||0,cost_distribution_pct:p.cost_distribution_pct||0,landed_allocation_pct:p.landed_allocation_pct||0,arancel_rate:p.arancel_rate||0,iva_rate:p.iva_rate||.19,breakage_rate:p.breakage_rate||.02,commission_rate:p.commission_rate||.01,target_margin:p.target_margin||.23,line_order:b+1})}}window.showToast("Preliquidación guardada exitosamente.","success"),r.remove(),typeof e=="function"&&e()}catch(l){window.showToast("Error al guardar: "+l.message,"error")}finally{d&&(d.disabled=!1)}};(D=r.querySelector("#btn-preliq-save"))==null||D.addEventListener("click",P),(q=r.querySelector("#btn-preliq-save-bottom"))==null||q.addEventListener("click",P);const h=()=>r.remove();(A=r.querySelector("#btn-preliq-close"))==null||A.addEventListener("click",h),(M=r.querySelector("#btn-preliq-cancel"))==null||M.addEventListener("click",h),c()}function at(o){if(typeof window.XLSX>"u"){window.showToast("La librería XLSX no está disponible en este momento.","error");return}const i=window.XLSX,e=X(o),n=[];n.push(["","","","","","","","","","","","","","","","","Rotura","Comision / Mt"]),n.push(["","","","","","","","","","","","","","","","",o.global_breakage_rate,o.global_commission_rate]),n.push(["","","","","","","","","","","","","","","","Costos Totales","","","","Rentabilidad"]),n.push(["tipo de Producto","Cantidad Cajas","Unidad de medida base","Cantidad (en unidad de medida)","FOB unitario","FOB Total","% de distribucion de costo","SEGURO en USD","FLETE en USD","%ARANCEL","BASE","ARANCEL","IVA","ARANCEL $","IVA $","LIQ $ X ITEM","Costo inicial / Mt","Rotura","Comision venta /mt","Costo final / Mt","% utilidad en venta","Precio sugerido x mt2","Diferencia","Total Utilidad Proyectada"]),o.lines.forEach(c=>{n.push([c.product_type,c.boxes_count,c.unit_measure,c.qty_base,c.fob_unit,c.fob_total,c.cost_distribution_pct,c.insurance_usd,c.freight_usd,c.arancel_rate,c.base_cif_usd,c.arancel_usd,c.iva_usd,c.arancel_cop,c.iva_cop,c.landed_total_item_cop,c.unit_initial_cost_cop,c.breakage_amount_cop,c.commission_amount_cop,c.unit_final_cost_cop,c.target_margin,c.suggested_price_cop,c.unit_profit_cop,c.total_profit_cop])}),n.push(["TOTAL",o.lines.reduce((c,u)=>c+(u.boxes_count||0),0),"",o.lines.reduce((c,u)=>c+(u.qty_base||0),0),"",e.totalFobUsd,e.sumDistCostPct,e.totalInsuranceUsd,e.totalFreightUsd,"",e.totalCifUsd,"","",e.totalArancelCop,e.totalIvaCop,e.totalBolsaCostosCop,"",o.lines.reduce((c,u)=>c+(u.breakage_amount_cop||0),0),o.lines.reduce((c,u)=>c+(u.commission_amount_cop||0),0),o.lines.reduce((c,u)=>c+(u.unit_final_cost_cop||0),0),"","","",e.totalProfitCop]),n.push([]),n.push([]),n.push(["TASA COP",o.exchange_rate,"PRINCIPALES","","TOTAL USD","TOTAL COP"]),n.push(["Flete + gastos origen",o.freight_per_container_usd,"Flete USD",e.totalFreightUsd,e.totalFreightUsd,e.totalFreightUsd*o.exchange_rate]),n.push(["Gastos Origen",o.origin_costs_per_container_usd,"# Contenedor",o.containers_count,e.totalOriginUsd,e.totalOriginCop]),n.push(["","","Base FOB",e.totalFobUsd,e.totalFobUsd,e.totalFobUsd*o.exchange_rate]),n.push(["","","Seguro",e.totalInsuranceUsd,e.totalInsuranceUsd,e.totalInsuranceUsd*o.exchange_rate]),n.push(["","","Base Liquidadora CIF",e.totalCifUsd,e.totalCifUsd,e.totalCifCop+e.totalOriginCop]),n.push(["","","ITR"]),n.push(["ITR / Cont",o.itr_per_container_cop,"Transporte ITR",e.totalItrCop,"",e.totalItrCop]),n.push(["Bodegaje / Cont",o.storage_per_container_cop,"Bodegaje",e.totalStorageCop,"",e.totalStorageCop]),n.push(["Inspección / BL",o.inspection_per_bl_cop,"Inspección",e.totalInspectionCop,"",e.totalInspectionCop]),n.push(["Agenciamiento / BL",o.customs_agency_per_bl_cop,"Agenciamiento",e.totalAgencyCop,"",e.totalAgencyCop]),n.push(["","","IMPUESTOS"]),n.push(["Arancel Total","","Arancel","","",e.totalArancelCop]),n.push(["IVA Total","","IVA Importación","","",e.totalIvaCop]),n.push([]),n.push(["","","TOTAL COSTOS DE IMPORTACION","","",e.totalBolsaCostosCop]);const t=i.utils.aoa_to_sheet(n),r=i.utils.book_new();i.utils.book_append_sheet(r,t,"PRELIQUIDACION");const x=(o.code||"PRELIQ").replace(/[^a-zA-Z0-9_-]/g,"_");i.writeFile(r,`${x}_Preliquidacion.xlsx`),window.showToast("Archivo Excel descargado exitosamente.","success")}window.openPreliqById=function(o){G(o,null,()=>{const e=(window.getPageContainer||((n,t)=>n||document.getElementById("tab-pane-"+t)))(null,"preliquidaciones")||document.getElementById("imp-tab-content")||document.getElementById("page-content");e&&N(e)})};window.exportPreliqById=async function(o){try{const i=await $.get("import_simulations",o),e=await $.listAll("import_simulation_lines",{filter:`simulation_id="${o}"`,sort:"line_order"}),n={id:i.id,code:i.code,name:i.name,status:i.status,currency:i.currency||"USD",exchange_rate:i.exchange_rate||3200,containers_count:i.containers_count||1,freight_per_container_usd:i.freight_per_container_usd||0,origin_costs_per_container_usd:i.origin_costs_per_container_usd||0,insurance_rate:i.insurance_rate||.003,insurance_fixed_usd:i.insurance_fixed_usd||0,itr_per_container_cop:i.itr_per_container_cop||0,storage_per_container_cop:i.storage_per_container_cop||0,inspection_per_bl_cop:i.inspection_per_bl_cop||0,customs_agency_per_bl_cop:i.customs_agency_per_bl_cop||0,other_local_costs_cop:i.other_local_costs_cop||0,global_breakage_rate:i.global_breakage_rate||.02,global_commission_rate:i.global_commission_rate||.01,global_target_margin:.23,notes:i.notes||"",lines:e.map(t=>({id:t.id,product_type:t.product_type||"",boxes_count:t.boxes_count||0,conversion_factor:t.conversion_factor||1,unit_measure:t.unit_measure||"mt2",qty_base:t.qty_base||0,fob_unit:t.fob_unit||0,fob_total:t.fob_total||0,cost_distribution_pct:y(t.cost_distribution_pct,0),freight_usd:0,insurance_usd:0,base_cif_usd:0,arancel_rate:y(t.arancel_rate,0),iva_rate:y(t.iva_rate,.19),arancel_usd:0,arancel_cop:0,iva_usd:0,iva_cop:0,landed_allocation_pct:y(t.landed_allocation_pct,0),landed_total_item_cop:0,unit_initial_cost_cop:0,breakage_rate:y(t.breakage_rate,.02),breakage_amount_cop:0,commission_rate:y(t.commission_rate,.01),commission_amount_cop:0,unit_final_cost_cop:0,target_margin:y(t.target_margin,.23),suggested_price_cop:0,unit_profit_cop:0,total_profit_cop:0}))};at(n)}catch(i){window.showToast("Error al exportar: "+i.message,"error")}};window.deletePreliqById=async function(o){if(confirm("¿Está seguro de eliminar esta simulación de preliquidación?"))try{await $.delete("import_simulations",o),window.showToast("Simulación eliminada.","info");const e=(window.getPageContainer||((n,t)=>n||document.getElementById("tab-pane-"+t)))(null,"preliquidaciones")||document.getElementById("imp-tab-content")||document.getElementById("page-content");e&&N(e)}catch(i){window.showToast("Error al eliminar: "+i.message,"error")}};window.renderPreliquidaciones=N;window.openPreliquidacionModal=G;export{at as exportPreliquidacionToExcel,ot as getDefaultSamplePreliq,G as openPreliquidacionModal,X as recalculatePreliqModel,N as renderPreliquidaciones};
