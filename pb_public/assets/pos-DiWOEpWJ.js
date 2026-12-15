import{a as $t}from"./main-DQ2h5Hj1.js";import"./style-bFom1tpi.js";const _t="pos_settings_v1";function dt(){return{operational:{enable_discounts:!0,enable_freight:!1,enable_withholdings:!0,inherit_sales_tax_rules:!0,enable_inc:!0,enable_bag_tax:!0,default_bag_tax:66,withholdings:{reterenta:!0,reteiva:!1,reteica:!0},default_due_days:0,allow_negative_stock:!1,require_cash_count:!0},accounting:{accounts:{sales_code:"",cash_code:"",iva_by_rate:{0:"240805",5:"240805",19:"240805"},inc_code:"249505",bag_tax_code:"249510",other_tax_code:"249515",discount_code:"",freight_code:"",payment_accounts:{efectivo_code:"",transferencia_code:"",credito_code:""}},withholding_rules:[]},special:{allow_price_edit:!1,require_customer:!0,price_source:"base_price",catalog_view_mode:"grid",show_product_images:!0,prices_include_iva:!1,default_customer_id:"",print_logo:!0,enable_dian_button:!0,keyboard_mode:!1,uvt_value:49799,uvt5_policy:"warn",tax_regime_label:"Responsable de IVA",software_manufacturer_company:"GRAVY TECH SAS",software_manufacturer_name:"GRAVY POS",ticket_title:`DOCUMENTO EQUIVALENTE ELECTRÓNICO POS
(Tiquete de máquina registradora con sistema P.O.S.)`}}}function nt(e,t,a,o={}){var g;const n=!!((g=a==null?void 0:a.special)!=null&&g.prices_include_iva),s=Number(t||0),i=Number(o.incRate||0),r=Number(o.otherTaxRate||0),c=Math.max(0,Number(o.bagTaxPerUnit||0)),m=s+i+r;let u=e,d=0,p=0,y=0;if(n&&m>0){const x=Math.max(0,e-c);u=Math.round(x/(1+m/100)*100)/100,d=s>0?Math.round(u*s/100*100)/100:0,p=i>0?Math.round(u*i/100*100)/100:0,y=r>0?Math.round(u*r/100*100)/100:0}else u=Math.round(e*100)/100,d=s>0?Math.round(u*s/100*100)/100:0,p=i>0?Math.round(u*i/100*100)/100:0,y=r>0?Math.round(u*r/100*100)/100:0;const b=Math.round((u+d+p+y+c)*100)/100;return{base:u,ivaAmount:d,incAmount:p,bagTaxAmount:c,otherTaxAmount:y,total:b}}function ut(e,t,a,o,n){let s=0,i=0,r=0,c=0,m=0,u=0;for(const b of e){const g=b.discount_amount||0,x=Math.max(0,b.sales_price-g);g>0&&(u+=g*b.qty);const C=nt(x,b.iva_rate,t,{incRate:b.inc_rate||0,bagTaxPerUnit:b.bag_tax_per_unit||0,otherTaxRate:b.other_tax_rate||0});s+=b.qty*C.base,i+=b.qty*C.ivaAmount,r+=b.qty*C.incAmount,c+=b.qty*C.bagTaxAmount,m+=b.qty*C.otherTaxAmount}s=Math.round(s*100)/100,i=Math.round(i*100)/100,r=Math.round(r*100)/100,c=Math.round(c*100)/100,m=Math.round(m*100)/100,u=Math.round(u*100)/100;const d=a==="percent"?Math.round(s*(o/100)*100)/100:Math.min(s,Math.round(o*100)/100);if(d>0&&s>0){const b=Math.max(0,(s-d)/s);i>0&&(i=Math.round(i*b*100)/100),r>0&&(r=Math.round(r*b*100)/100),m>0&&(m=Math.round(m*b*100)/100)}const p=Math.round(Number(n||0)*100)/100,y=Math.max(0,Math.round((s-d+i+r+c+m+p)*100)/100);return{subtotal:s,ivaTotal:i,incTotal:r,bagTaxTotal:c,otherTaxTotal:m,totalLineSavings:u,discountAmount:d,freightAmount:p,total:y}}function Ct(){try{const e=new(window.AudioContext||window.webkitAudioContext),t=e.createOscillator(),a=e.createGain();t.type="sine",t.frequency.setValueAtTime(880,e.currentTime),a.gain.setValueAtTime(.08,e.currentTime),a.gain.exponentialRampToValueAtTime(.001,e.currentTime+.08),t.connect(a),a.connect(e.destination),t.start(),t.stop(e.currentTime+.08)}catch{}}const Et="pos_promotions_v2";async function He(){try{const e=await window.API.getSetting(Et);return e?JSON.parse(e):[]}catch{return[]}}async function mt(e){await window.API.setSetting(Et,JSON.stringify(e)),await window.API.logAudit("CONFIG","POSPromotions",null,"Promociones de POS actualizadas")}async function it(){if(!H||H.length===0)try{H=await window.API.getProducts({activeOnly:!0})}catch(r){console.warn("Error loading products for promotions modal:",r)}const e=await He(),t=r=>{switch(r){case"bogo":return'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:#EBF5FF;color:#1E3A8A"><i class="fas fa-layer-group mr-1"></i>Paga X Lleva Y</span>';case"percent_product":return'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:#ECFDF5;color:#065F46"><i class="fas fa-percent mr-1"></i>Descuento Producto</span>';case"percent_category":return'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:#F5F3FF;color:#5B21B6"><i class="fas fa-folder mr-1"></i>Descuento Categoría</span>';case"flat_product":return'<span class="px-2 py-0.5 rounded-full text-[10px] font-bold" style="background:#FFF8F0;color:#9A3412"><i class="fas fa-tag mr-1"></i>Precio Oferta</span>';default:return`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 text-gray-800">${r}</span>`}},a=r=>{if(r.type==="percent_category")return`Categoría: <strong>${window.esc(r.category||"—")}</strong>`;const c=H.find(d=>d.id===r.product_id),m=c?c.name:"Producto no encontrado";return`<strong>${c?`[${c.code}] `:""}${window.esc(m)}</strong>`},o=r=>r.type==="bogo"?`Compra ${r.buy_qty} lleva ${r.get_qty} (con ${r.discount_pct}% desc)`:r.type==="flat_product"?`Descuento: <strong>${window.fmt(r.discount_flat||0)}</strong>`:`Descuento: <strong>${r.discount_pct}%</strong>`;let n="";e.length?n=e.map((r,c)=>`
      <tr class="border-b" style="border-color:#E5E7EB">
        <td class="py-3 px-4 font-bold text-gray-800">${window.esc(r.name)}</td>
        <td class="py-3 px-4">${t(r.type)}</td>
        <td class="py-3 px-4 text-xs text-gray-600">${a(r)}</td>
        <td class="py-3 px-4 text-xs text-gray-700">${o(r)}</td>
        <td class="py-3 px-4 text-center">
          <button class="btn ${r.active?"btn-success bg-emerald-500 hover:bg-emerald-600 text-white":"btn-secondary bg-gray-200 text-gray-700"} btn-xs px-2.5 py-1 font-bold border-none cursor-pointer rounded-lg" onclick="window.togglePromoActiveState(${c})">
            ${r.active?"Activo":"Inactivo"}
          </button>
        </td>
        <td class="py-3 px-4 text-center">
          <div class="flex gap-1 justify-center">
            <button class="btn btn-outline btn-xs px-2 py-1 text-blue-600 hover:bg-blue-50 border-blue-200 cursor-pointer rounded-lg" onclick="window.openPromotionFormModal(${c})" title="Editar"><i class="fas fa-edit"></i></button>
            <button class="btn btn-outline btn-xs px-2 py-1 text-red-600 hover:bg-red-50 border-red-200 cursor-pointer rounded-lg" onclick="window.deletePOSPromotion(${c})" title="Eliminar"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join(""):n=`
      <tr>
        <td colspan="6" class="text-center py-10 text-gray-400">
          <i class="fas fa-tags text-3xl mb-2 block text-gray-300"></i>
          No hay promociones u ofertas configuradas aún.
        </td>
      </tr>
    `;const s=`
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="flex justify-between items-center">
        <p class="text-xs text-gray-500">Configura promociones automáticas de volumen, descuentos por categoría o precios de oferta por tiempo limitado.</p>
        <button class="btn btn-primary btn-sm flex items-center gap-1.5 font-bold cursor-pointer rounded-lg" onclick="window.openPromotionFormModal(null)"><i class="fas fa-plus"></i> Crear Promoción</button>
      </div>

      <div class="border rounded-2xl overflow-hidden" style="border-color:#E5E7EB">
        <div class="overflow-x-auto" style="max-height:400px">
          <table class="w-full text-xs text-left" style="background:#fff">
            <thead>
              <tr style="background:#F9FAFB;border-bottom:1px solid #E5E7EB;color:#374151" class="font-extrabold uppercase text-[10px]">
                <th class="py-3 px-4">Nombre</th>
                <th class="py-3 px-4">Tipo</th>
                <th class="py-3 px-4">Aplica A</th>
                <th class="py-3 px-4">Beneficio</th>
                <th class="py-3 px-4 text-center">Estado</th>
                <th class="py-3 px-4 text-center">Acción</th>
              </tr>
            </thead>
            <tbody>
              ${n}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;window.openModal("Administración de Promociones y Ofertas",s,'<button class="btn btn-outline cursor-pointer rounded-lg" onclick="closeModal()">Cerrar</button>',!0)}async function Pt(e=null){if(!H||H.length===0)try{H=await window.API.getProducts({activeOnly:!0})}catch(c){console.warn("Error loading products for promotion form:",c)}const t=await He(),a=e!==null,o=a?t[e]:{name:"",type:"bogo",product_id:"",category:"",buy_qty:2,get_qty:1,discount_pct:100,discount_flat:0,active:!0},n=[...new Set(H.map(c=>{var m;return(m=c.categoria)==null?void 0:m.trim()}).filter(Boolean))].sort(),s=`
    <div class="space-y-4" style="color:#374151">
      <div class="form-group">
        <label class="form-label font-bold block mb-1">Nombre de la Promoción <span class="text-red-500">*</span></label>
        <input type="text" id="promo-name-inp" class="form-input w-full" value="${window.esc(o.name)}" placeholder="Ej: 2x1 en Cervezas, 15% Descuento Bebidas...">
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Tipo de Promoción <span class="text-red-500">*</span></label>
          <select id="promo-type-inp" class="form-input w-full" onchange="window.onPromoTypeChange()">
            <option value="bogo" ${o.type==="bogo"?"selected":""}>Paga X Lleva Y (BOGO / Volumen)</option>
            <option value="percent_product" ${o.type==="percent_product"?"selected":""}>Descuento Porcentual por Producto</option>
            <option value="percent_category" ${o.type==="percent_category"?"selected":""}>Descuento Porcentual por Categoría</option>
            <option value="flat_product" ${o.type==="flat_product"?"selected":""}>Descuento de Valor Fijo por Producto (Oferta)</option>
          </select>
        </div>

        <div class="form-group flex items-end">
          <label class="inline-flex items-center gap-2 cursor-pointer font-bold mt-3">
            <input type="checkbox" id="promo-active-inp" class="rounded text-[#7C3AED] focus:ring-[#7C3AED]" ${o.active?"checked":""}>
            <span>Promoción Activa</span>
          </label>
        </div>
      </div>

      <!-- Configuración Condicional: Categoría -->
      <div id="promo-category-group" class="form-group" style="display:none">
        <label class="form-label font-bold block mb-1">Seleccionar Categoría <span class="text-red-500">*</span></label>
        <select id="promo-category-inp" class="form-input w-full">
          <option value="">— Seleccionar Categoría —</option>
          ${n.map(c=>`<option value="${window.esc(c)}"${o.category===c?" selected":""}>${window.esc(c)}</option>`).join("")}
        </select>
      </div>

      <!-- Configuración Condicional: Producto Buscable -->
      <div id="promo-product-group" class="form-group" style="display:none">
        <label class="form-label font-bold block mb-1">Seleccionar Producto <span class="text-red-500">*</span></label>
        <div id="promo-prod-select-wrap" class="relative">
          <input id="promo-prod-search" class="form-input w-full text-xs" autocomplete="off" placeholder="Escribe el nombre o código del producto...">
          <input id="promo-prod-id" type="hidden" value="${window.esc(o.product_id||"")}">
          <div id="promo-prod-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:150px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:90"></div>
        </div>
      </div>

      <!-- Configuración Condicional: BOGO/Volumen -->
      <div id="promo-bogo-group" class="grid grid-cols-3 gap-4" style="display:none">
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Compra Mínima (X)</label>
          <input type="number" id="promo-buy-qty-inp" class="form-input w-full font-bold text-center" min="1" value="${o.buy_qty||2}">
          <span class="text-[9px] text-gray-400 block mt-1">Unidades pagadas</span>
        </div>
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Lleva Con Desc. (Y)</label>
          <input type="number" id="promo-get-qty-inp" class="form-input w-full font-bold text-center" min="1" value="${o.get_qty||1}">
          <span class="text-[9px] text-gray-400 block mt-1">Unidades descontadas</span>
        </div>
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Descuento (%)</label>
          <input type="number" id="promo-bogo-pct-inp" class="form-input w-full font-bold text-center" min="1" max="100" value="${o.discount_pct||100}">
          <span class="text-[9px] text-gray-400 block mt-1">Ej: 100% para gratis</span>
        </div>
      </div>

      <!-- Configuración Condicional: Descuento Porcentual -->
      <div id="promo-percent-group" class="form-group" style="display:none">
        <label class="form-label font-bold block mb-1">Porcentaje de Descuento (%) <span class="text-red-500">*</span></label>
        <input type="number" id="promo-pct-inp" class="form-input w-full font-bold" min="1" max="100" value="${o.discount_pct||10}">
      </div>

      <!-- Configuración Condicional: Descuento de Valor Fijo (Oferta) -->
      <div id="promo-flat-group" class="form-group" style="display:none">
        <label class="form-label font-bold block mb-1">Valor del Descuento ($ COP) <span class="text-red-500">*</span></label>
        <input type="number" id="promo-flat-inp" class="form-input w-full font-bold" min="50" step="50" value="${o.discount_flat||1e3}">
      </div>
    </div>
  `,i=`
    <button class="btn btn-outline cursor-pointer rounded-lg" onclick="window.openPOSPromotionsModal()">Volver</button>
    <button class="btn btn-primary cursor-pointer rounded-lg" id="btn-save-promo" onclick="window.savePOSPromotionData(${e})"><i class="fas fa-save mr-1.5"></i>Guardar Promoción</button>
  `;window.openModal(a?"Editar Promoción":"Nueva Promoción",s,i,!1),window.onPromoTypeChange=()=>{var b;const c=(b=document.getElementById("promo-type-inp"))==null?void 0:b.value,m=document.getElementById("promo-category-group"),u=document.getElementById("promo-product-group"),d=document.getElementById("promo-bogo-group"),p=document.getElementById("promo-percent-group"),y=document.getElementById("promo-flat-group");c&&(m&&(m.style.display=c==="percent_category"?"block":"none"),u&&(u.style.display=c==="percent_product"||c==="flat_product"||c==="bogo"?"block":"none"),d&&(d.style.display=c==="bogo"?"grid":"none"),p&&(p.style.display=c==="percent_product"||c==="percent_category"?"block":"none"),y&&(y.style.display=c==="flat_product"?"block":"none"))},(()=>{const c=document.getElementById("promo-prod-search"),m=document.getElementById("promo-prod-id"),u=document.getElementById("promo-prod-results");if(console.log("initPromoProductSearch initialized",{searchExists:!!c,hiddenExists:!!m,resultsExists:!!u,productsCount:H.length}),!c||!m||!u)return;if(o.product_id){const p=H.find(y=>y.id===o.product_id);c.value=p?`${p.code} - ${p.name}`:""}const d=p=>{console.log("performSearch called",{val:p});const y=p.toLowerCase().trim(),b=y?H.filter(g=>`${g.name} ${g.code}`.toLowerCase().includes(y)).slice(0,30):H.slice(0,30);if(console.log("performSearch filtered",{query:y,count:b.length,results:b.map(g=>g.name)}),!b.length){u.innerHTML='<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>';return}u.innerHTML=b.map(g=>`
        <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block"
                data-id="${g.id}"
                data-text="${window.esc(g.code)} - ${window.esc(g.name)}"
                onmousedown="event.preventDefault()"
                onclick="window.selectPromoProduct(this)">
          <div class="font-bold text-gray-800">${window.esc(g.name)}</div>
          <div class="text-[10px] text-gray-500">Código: ${g.code} | Tarifa IVA: ${g.iva_rate}%</div>
        </button>
      `).join("")};c.addEventListener("focus",()=>{console.log("Search input focused"),d(c.value),u.style.display="block"}),c.addEventListener("input",()=>{console.log("Search input typing",{value:c.value}),m.value="",d(c.value),u.style.display="block"}),c.addEventListener("blur",()=>{console.log("Search input blurred"),setTimeout(()=>{u.style.display="none"},200)}),window.selectPromoProduct=p=>{const y=p.getAttribute("data-id")||"",b=p.getAttribute("data-text")||"";console.log("selectPromoProduct selected",{id:y,text:b}),m.value=y,c.value=b,u.style.display="none"},window.initKeyboardAutocomplete({input:c,results:u,itemSelector:"button"})})(),window.onPromoTypeChange()}window.openPromotionFormModal=Pt;window.savePOSPromotionData=async function(e){var s,i,r,c,m,u,d,p,y,b,g;const t=(s=document.getElementById("promo-name-inp"))==null?void 0:s.value.trim(),a=(i=document.getElementById("promo-type-inp"))==null?void 0:i.value,o=(r=document.getElementById("promo-active-inp"))==null?void 0:r.checked;if(!t){window.showToast("Por favor, ingresa un nombre para la promoción.","warning");return}const n={name:t,type:a,active:o};if(a==="percent_category"){const x=(c=document.getElementById("promo-category-inp"))==null?void 0:c.value;if(!x){window.showToast("Por favor, selecciona una categoría.","warning");return}if(n.category=x,n.discount_pct=parseFloat((m=document.getElementById("promo-pct-inp"))==null?void 0:m.value)||0,n.discount_pct<=0||n.discount_pct>100){window.showToast("El porcentaje de descuento debe estar entre 1 y 100.","warning");return}}else{const x=(u=document.getElementById("promo-prod-id"))==null?void 0:u.value;if(!x){window.showToast("Por favor, selecciona un producto válido de la lista.","warning");return}if(n.product_id=x,a==="bogo"){if(n.buy_qty=parseInt((d=document.getElementById("promo-buy-qty-inp"))==null?void 0:d.value)||0,n.get_qty=parseInt((p=document.getElementById("promo-get-qty-inp"))==null?void 0:p.value)||0,n.discount_pct=parseFloat((y=document.getElementById("promo-bogo-pct-inp"))==null?void 0:y.value)||0,n.buy_qty<=0||n.get_qty<=0){window.showToast("Las cantidades de compra y regalo deben ser mayores a 0.","warning");return}if(n.discount_pct<=0||n.discount_pct>100){window.showToast("El porcentaje de descuento debe estar entre 1 y 100.","warning");return}}else if(a==="percent_product"){if(n.discount_pct=parseFloat((b=document.getElementById("promo-pct-inp"))==null?void 0:b.value)||0,n.discount_pct<=0||n.discount_pct>100){window.showToast("El porcentaje de descuento debe estar entre 1 y 100.","warning");return}}else if(a==="flat_product"&&(n.discount_flat=parseFloat((g=document.getElementById("promo-flat-inp"))==null?void 0:g.value)||0,n.discount_flat<=0)){window.showToast("El valor de descuento debe ser mayor a 0.","warning");return}}try{const x=await He();e!=null?x[e]=n:x.push(n),await mt(x),Re=x,window.showToast("Promoción guardada con éxito.","success"),await it(),window.renderPOSCart()}catch(x){window.showToast("Error al guardar: "+x.message,"error")}};window.togglePromoActiveState=async function(e){try{const t=await He();t[e]&&(t[e].active=!t[e].active,await mt(t),Re=t,window.showToast(t[e].active?"Promoción activada":"Promoción desactivada","info"),await it(),window.renderPOSCart())}catch(t){window.showToast("Error al actualizar: "+t.message,"error")}};window.deletePOSPromotion=function(e){window.confirmDialog("Eliminar Promoción","¿Estás seguro de que deseas eliminar esta promoción de forma permanente?",async()=>{try{const t=await He();t.splice(e,1),await mt(t),Re=t,window.showToast("Promoción eliminada con éxito.","info"),await it(),window.renderPOSCart()}catch(t){window.showToast("Error al eliminar: "+t.message,"error")}})};async function rt(){var e;try{const t=await window.API.getSetting(_t);if(!t)return dt();const a=JSON.parse(t)||{},o=dt();return{operational:{...o.operational,...a.operational},accounting:{...o.accounting,...a.accounting||{},accounts:{...o.accounting.accounts,...((e=a.accounting)==null?void 0:e.accounts)||{}}},special:{...o.special,...a.special}}}catch{return dt()}}async function Tt(e){await window.API.setSetting(_t,JSON.stringify(e)),await window.API.logAudit("CONFIG","POSConfig",null,"Configuración de POS actualizada")}async function St(e=null){var c,m,u,d,p,y,b,g,x,C,P,f,w,v,_,B,h,O,E,S,R,D,ae,ue;const[t,a,o]=await Promise.all([rt(),window.API.getAccounts(!0),window.API.getTerceros({type:"CLIENTE"})]),n=(X="")=>`<option value="">— Sin definir —</option>${a.filter(j=>j.active&&Number(j.level)>=3).sort((j,q)=>j.code.localeCompare(q.code)).map(j=>`<option value="${window.esc(j.code)}"${j.code===X?" selected":""}>${window.esc(j.code)} — ${window.esc(j.name)}</option>`).join("")}`,s=Array.from(new Set(["0","5","19",...Object.keys(((m=(c=t.accounting)==null?void 0:c.accounts)==null?void 0:m.iva_by_rate)||{})])).sort((X,G)=>Number(X)-Number(G)),i=`
    <div class="space-y-5" style="color:#374151">
      <div class="rounded-xl border p-4" style="border-color:#E5E7EB;background:#FCFCFD">
        <div class="flex items-center gap-1.5 mb-3">
          <h4 class="font-bold" style="color:#0D2137"><i class="fas fa-sliders mr-2"></i>Parámetros operativos</h4>
          ${(window.gravyInfoTip||(()=>""))({title:"Parámetros Operativos POS",whatIs:"Opciones generales de comportamiento del punto de venta.",purpose:"Habilitar descuentos, fletes, retenciones, impuestos especiales (INC/ICUI/IBUA/Bolsas) y control de arqueo."})}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-discount" type="checkbox" ${t.operational.enable_discounts?"checked":""}>Habilitar descuentos</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-freight" type="checkbox" ${t.operational.enable_freight?"checked":""}>Habilitar fletes</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-withholding" type="checkbox" ${t.operational.enable_withholdings?"checked":""}>Habilitar retenciones en caja</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-inherit-sales-rules" type="checkbox" ${t.operational.inherit_sales_tax_rules!==!1?"checked":""}>Heredar reglas de retenciones e IVA de Facturación Comercial</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-enable-inc" type="checkbox" ${t.operational.enable_inc!==!1?"checked":""}>Habilitar Impoconsumo (INC 8%/4%) e ICUI/IBUA</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-enable-bag-tax" type="checkbox" ${t.operational.enable_bag_tax!==!1?"checked":""}>Habilitar Impuesto Nominal Bolsas Plásticas</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-neg-stock" type="checkbox" ${t.operational.allow_negative_stock?"checked":""}>Permitir stock negativo</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-cash-count" type="checkbox" ${t.operational.require_cash_count?"checked":""}>Exigir arqueo de caja</label>
          <div class="form-group mb-0">
            <label class="form-label">Plazo por defecto (días)</label>
            <input id="pos-cfg-default-due" class="form-input" type="number" min="0" step="1" value="${window.esc(String(t.operational.default_due_days||0))}">
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Tarifa Bolsa Plástica ($/und)</label>
            <input id="pos-cfg-default-bag-tax" class="form-input" type="number" min="0" step="1" value="${window.esc(String(t.operational.default_bag_tax??66))}">
          </div>
        </div>
      </div>
      <div class="rounded-xl border p-4" style="border-color:#E5E7EB;background:#FCFCFD">
        <div class="flex items-center gap-1.5 mb-3">
          <h4 class="font-bold" style="color:#0D2137"><i class="fas fa-book mr-2"></i>Parámetros contables</h4>
          ${(window.gravyInfoTip||(()=>""))({title:"Parámetros Contables POS",whatIs:"Cuentas PUC predeterminadas para la contabilización automática de ventas POS.",purpose:"Asegurar que cada factura POS genere su asiento de ingresos, caja/bancos, descuentos y fletes."})}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Ventas Fallback (Cr)</label>
            <select id="pos-cfg-sales" class="form-input">${n(t.accounting.accounts.sales_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Descuentos</label>
            <select id="pos-cfg-discount-acct" class="form-input">${n(t.accounting.accounts.discount_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Fletes</label>
            <select id="pos-cfg-freight-acct" class="form-input">${n(t.accounting.accounts.freight_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Efectivo Cuenta Caja (Dr)</label>
            <select id="pos-cfg-cash-acct" class="form-input">${n(((p=(d=(u=t.accounting)==null?void 0:u.accounts)==null?void 0:d.payment_accounts)==null?void 0:p.efectivo_code)||t.accounting.accounts.cash_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Transferencia Cuenta Banco (Dr)</label>
            <select id="pos-cfg-transfer-acct" class="form-input">${n((g=(b=(y=t.accounting)==null?void 0:y.accounts)==null?void 0:b.payment_accounts)==null?void 0:g.transferencia_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Crédito Cuenta CxC (Dr)</label>
            <select id="pos-cfg-credit-acct" class="form-input">${n((P=(C=(x=t.accounting)==null?void 0:x.accounts)==null?void 0:C.payment_accounts)==null?void 0:P.credito_code)}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta INC / Impoconsumo por Pagar (2495)</label>
            <select id="pos-cfg-inc-acct" class="form-input">${n(((w=(f=t.accounting)==null?void 0:f.accounts)==null?void 0:w.inc_code)||"249505")}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta Impuesto Bolsas Plásticas (2495)</label>
            <select id="pos-cfg-bag-acct" class="form-input">${n(((_=(v=t.accounting)==null?void 0:v.accounts)==null?void 0:_.bag_tax_code)||"249510")}</select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Cuenta ICUI / IBUA / Otros Tributos (2495)</label>
            <select id="pos-cfg-other-tax-acct" class="form-input">${n(((h=(B=t.accounting)==null?void 0:B.accounts)==null?void 0:h.other_tax_code)||"249515")}</select>
          </div>

          <div class="mt-4 rounded-xl border p-3 col-span-2" style="border-color:#E5E7EB;background:#fff">
            <div class="flex items-center justify-between mb-2">
              <label class="form-label" style="margin-bottom:0">Cuentas IVA Generado por tarifa</label>
              <button type="button" class="btn btn-outline btn-sm" id="btn-pos-cfg-add-iva-rate"><i class="fas fa-plus"></i> Agregar tarifa</button>
            </div>
            <div id="pos-cfg-iva-rates-wrap" class="space-y-2"></div>
            <p class="text-xs mt-2" style="color:#6B7280">La contabilización buscará la cuenta de pasivo según el IVA % de cada línea.</p>
          </div>
        </div>
      </div>
      <div class="rounded-xl border p-4" style="border-color:#E5E7EB;background:#FCFCFD">
        <h4 class="font-bold mb-1" style="color:#0D2137"><i class="fas fa-cogs mr-2"></i>Opciones Especiales</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-price-edit" type="checkbox" ${t.special.allow_price_edit?"checked":""}>Permitir editar precio en venta</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-require-customer" type="checkbox" ${t.special.require_customer?"checked":""}>Exigir cliente en cada venta</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-prices-include-iva" type="checkbox" ${t.special.prices_include_iva?"checked":""}><span>Precios <strong>incluyen IVA</strong> (precio tax-in)</span></label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-show-images" type="checkbox" ${((O=t.special)==null?void 0:O.show_product_images)!==!1?"checked":""}><span><i class="fas fa-image text-blue-500 mr-1"></i>Mostrar <strong>fotos de productos</strong> en catálogo</span></label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-print-logo" type="checkbox" ${t.special.print_logo!==!1?"checked":""}>Imprimir logo en tirilla</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-enable-dian" type="checkbox" ${t.special.enable_dian_button!==!1?"checked":""}>Habilitar botón "Enviar a DIAN" al finalizar venta</label>
          <label class="inline-flex items-center gap-2"><input id="pos-cfg-keyboard-mode" type="checkbox" ${t.special.keyboard_mode?"checked":""}>Modo de trabajo sin mouse (Teclado)</label>
          <div class="form-group mb-0">
            <label class="form-label">Cliente Predeterminado</label>
            <select id="pos-cfg-default-customer" class="form-input">
              <option value="">— Consumidor Final / Ninguno —</option>
              ${o.map(X=>{var G;return`<option value="${X.id}"${((G=t.special)==null?void 0:G.default_customer_id)===X.id?" selected":""}>${window.esc(X.name)} (${X.doc_number||X.nit})</option>`}).join("")}
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Origen de Precio en POS</label>
            <select id="pos-cfg-price-source" class="form-input">
              <option value="base_price" ${t.special.price_source==="base_price"?"selected":""}>Precio 1 (Base)</option>
              <option value="precio_venta_2" ${t.special.price_source==="precio_venta_2"?"selected":""}>Precio 2</option>
              <option value="precio_venta_3" ${t.special.price_source==="precio_venta_3"?"selected":""}>Precio 3</option>
              <option value="free" ${t.special.price_source==="free"?"selected":""}>Precio Libre (Cajero Digita)</option>
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Modalidad de Navegación del Catálogo</label>
            <select id="pos-cfg-catalog-view" class="form-input">
              <option value="grid" ${(t.special.catalog_view_mode||"grid")==="grid"?"selected":""}>Cuadrícula Directa con Pestañas Superiores (Recomendado)</option>
              <option value="categories" ${t.special.catalog_view_mode==="categories"?"selected":""}>Navegación por Carpetas de Categorías (Oculta pestañas)</option>
              <option value="lines" ${t.special.catalog_view_mode==="lines"?"selected":""}>Navegación por Carpetas de Líneas (Oculta pestañas)</option>
              <option value="flat" ${t.special.catalog_view_mode==="flat"?"selected":""}>Cuadrícula Plana (Sin pestañas ni carpetas)</option>
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Valor UVT Vigente (COP)</label>
            <input id="pos-cfg-uvt-value" class="form-input" type="number" min="1" step="1" value="${window.esc(String(((E=t.special)==null?void 0:E.uvt_value)||49799))}">
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Política Ventas &gt; 5 UVT (DIAN)</label>
            <select id="pos-cfg-uvt5-policy" class="form-input">
              <option value="warn" ${(((S=t.special)==null?void 0:S.uvt5_policy)||"warn")==="warn"?"selected":""}>Advertir al cajero (Permitir POS)</option>
              <option value="force_fe" ${((R=t.special)==null?void 0:R.uvt5_policy)==="force_fe"?"selected":""}>Forzar cambio a Factura Electrónica (FE)</option>
            </select>
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Régimen Fiscal Emisor (Tirilla)</label>
            <input id="pos-cfg-tax-regime" class="form-input" type="text" value="${window.esc(((D=t.special)==null?void 0:D.tax_regime_label)||"Responsable de IVA")}">
          </div>
          <div class="form-group mb-0">
            <label class="form-label">Fabricante Software POS (Tirilla/DIAN)</label>
            <input id="pos-cfg-sw-mfg" class="form-input" type="text" value="${window.esc(((ae=t.special)==null?void 0:ae.software_manufacturer_company)||"GRAVY TECH SAS")}">
          </div>
          <div class="form-group mb-0 col-span-2">
            <label class="form-label">Título impreso en Tiquete POS</label>
            <textarea id="pos-cfg-ticket-title" class="form-input w-full" rows="2" style="background:#fff;color:#0D2137;" placeholder="Título que se imprime arriba en el tiquete...">${window.esc(((ue=t.special)==null?void 0:ue.ticket_title)||`DOCUMENTO EQUIVALENTE ELECTRÓNICO POS
(Tiquete de máquina registradora con sistema P.O.S.)`)}</textarea>
          </div>
        </div>
      </div>
    </div>
  `;window.openModal("Configuración POS",i,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-pos-cfg-save">Guardar Cambios</button>`,!1),setTimeout(()=>{var j,q;const X=document.getElementById("pos-cfg-iva-rates-wrap"),G=(L="",se="")=>{var I;if(!X)return;const $=document.createElement("div");$.className="grid grid-cols-12 gap-2 items-center",$.innerHTML=`
        <div class="col-span-3">
          <input class="form-input pos-cfg-iva-rate" type="number" min="0" step="0.01" placeholder="Tarifa %" value="${window.esc(String(L||""))}">
        </div>
        <div class="col-span-8">
          <select class="form-input pos-cfg-iva-acct">${n(se)}</select>
        </div>
        <div class="col-span-1 text-right">
          <button type="button" class="btn btn-danger btn-sm pos-cfg-iva-del"><i class="fas fa-trash"></i></button>
        </div>`,(I=$.querySelector(".pos-cfg-iva-del"))==null||I.addEventListener("click",()=>$.remove()),X.appendChild($)};s.length?s.forEach(L=>{var se;return G(L,((se=t.accounting.accounts.iva_by_rate)==null?void 0:se[L])||"")}):G("19",""),(j=document.getElementById("btn-pos-cfg-add-iva-rate"))==null||j.addEventListener("click",()=>G("","")),(q=document.getElementById("btn-pos-cfg-save"))==null||q.addEventListener("click",async()=>{var I,M,Z,Q,T,k,V,W,ce,ye,oe,Ee,me,Se,F,K,le,ee,pe,ve,fe,we,lt,je,Ve,ke,Ae,Ue,Oe,Be,ze,Te,Ne,Ye,Xe,Ge,qe;const L={};document.querySelectorAll("#pos-cfg-iva-rates-wrap > div").forEach(Qe=>{var A,U;const Ke=(A=Qe.querySelector(".pos-cfg-iva-rate"))==null?void 0:A.value.trim(),De=(U=Qe.querySelector(".pos-cfg-iva-acct"))==null?void 0:U.value;Ke&&De&&(L[Ke]=De)});const $={operational:{enable_discounts:(I=document.getElementById("pos-cfg-discount"))==null?void 0:I.checked,enable_freight:(M=document.getElementById("pos-cfg-freight"))==null?void 0:M.checked,enable_withholdings:(Z=document.getElementById("pos-cfg-withholding"))==null?void 0:Z.checked,inherit_sales_tax_rules:(Q=document.getElementById("pos-cfg-inherit-sales-rules"))==null?void 0:Q.checked,enable_inc:(T=document.getElementById("pos-cfg-enable-inc"))==null?void 0:T.checked,enable_bag_tax:(k=document.getElementById("pos-cfg-enable-bag-tax"))==null?void 0:k.checked,default_bag_tax:Math.max(0,Number(((V=document.getElementById("pos-cfg-default-bag-tax"))==null?void 0:V.value)||66)),allow_negative_stock:(W=document.getElementById("pos-cfg-neg-stock"))==null?void 0:W.checked,require_cash_count:(ce=document.getElementById("pos-cfg-cash-count"))==null?void 0:ce.checked,default_due_days:Number(((ye=document.getElementById("pos-cfg-default-due"))==null?void 0:ye.value)||0),withholdings:{reterenta:!0,reteiva:!1,reteica:!0}},accounting:{accounts:{sales_code:(oe=document.getElementById("pos-cfg-sales"))==null?void 0:oe.value,cash_code:(Ee=document.getElementById("pos-cfg-cash-acct"))==null?void 0:Ee.value,discount_code:(me=document.getElementById("pos-cfg-discount-acct"))==null?void 0:me.value,freight_code:(Se=document.getElementById("pos-cfg-freight-acct"))==null?void 0:Se.value,inc_code:((F=document.getElementById("pos-cfg-inc-acct"))==null?void 0:F.value)||"249505",bag_tax_code:((K=document.getElementById("pos-cfg-bag-acct"))==null?void 0:K.value)||"249510",other_tax_code:((le=document.getElementById("pos-cfg-other-tax-acct"))==null?void 0:le.value)||"249515",payment_accounts:{efectivo_code:(ee=document.getElementById("pos-cfg-cash-acct"))==null?void 0:ee.value,transferencia_code:(pe=document.getElementById("pos-cfg-transfer-acct"))==null?void 0:pe.value,credito_code:(ve=document.getElementById("pos-cfg-credit-acct"))==null?void 0:ve.value},iva_by_rate:L},withholding_rules:((fe=t.accounting)==null?void 0:fe.withholding_rules)||[]},special:{allow_price_edit:(we=document.getElementById("pos-cfg-price-edit"))==null?void 0:we.checked,require_customer:(lt=document.getElementById("pos-cfg-require-customer"))==null?void 0:lt.checked,prices_include_iva:(je=document.getElementById("pos-cfg-prices-include-iva"))==null?void 0:je.checked,price_source:((Ve=document.getElementById("pos-cfg-price-source"))==null?void 0:Ve.value)||"base_price",catalog_view_mode:((ke=document.getElementById("pos-cfg-catalog-view"))==null?void 0:ke.value)||"grid",show_product_images:(Ae=document.getElementById("pos-cfg-show-images"))==null?void 0:Ae.checked,default_customer_id:((Ue=document.getElementById("pos-cfg-default-customer"))==null?void 0:Ue.value)||"",print_logo:(Oe=document.getElementById("pos-cfg-print-logo"))==null?void 0:Oe.checked,enable_dian_button:(Be=document.getElementById("pos-cfg-enable-dian"))==null?void 0:Be.checked,keyboard_mode:(ze=document.getElementById("pos-cfg-keyboard-mode"))==null?void 0:ze.checked,uvt_value:Math.max(1,Number(((Te=document.getElementById("pos-cfg-uvt-value"))==null?void 0:Te.value)||49799)),uvt5_policy:((Ne=document.getElementById("pos-cfg-uvt5-policy"))==null?void 0:Ne.value)||"warn",tax_regime_label:((Ye=document.getElementById("pos-cfg-tax-regime"))==null?void 0:Ye.value)||"Responsable de IVA",software_manufacturer_company:((Xe=document.getElementById("pos-cfg-sw-mfg"))==null?void 0:Xe.value)||"GRAVY TECH SAS",software_manufacturer_name:((Ge=t.special)==null?void 0:Ge.software_manufacturer_name)||"GRAVY POS",ticket_title:((qe=document.getElementById("pos-cfg-ticket-title"))==null?void 0:qe.value)||""}};await Tt($),l=$,window.showToast("Configuración guardada","success"),window.closeModal(),typeof window.renderPOSCategoryChips=="function"&&window.renderPOSCategoryChips(),typeof window.filterPosProducts=="function"&&window.filterPosProducts(),e&&e()})},100)}let J=null,H=[],z=[],tt=[],N=[],Y="",be="",l=null,Re=[],he="",Ce="",ie="percent",re=0,ge=0,_e=null,Pe=null;function ft(){try{const e=localStorage.getItem("pos_held_carts");return e?JSON.parse(e):[]}catch{return[]}}function kt(e){try{localStorage.setItem("pos_held_carts",JSON.stringify(e))}catch(t){console.error("Error saving held carts:",t)}}function At(){const e=document.getElementById("pos-held-count-badge");e&&(e.textContent=String(ft().length))}const at="pos_active_cart_state";function ct(){try{if(!N||N.length===0){localStorage.removeItem(at);return}const e={shiftId:(J==null?void 0:J.id)||"",cart:N,customerId:Y,warehouseId:be,discountType:ie,discountValue:re,freightAmt:ge,loadedSalesOrderId:_e,loadedSellerId:Pe,timestamp:Date.now()};localStorage.setItem(at,JSON.stringify(e))}catch(e){console.warn("Error al guardar estado activo del carrito POS:",e)}}function Le(){try{localStorage.removeItem(at)}catch{}}function Ot(){try{const e=localStorage.getItem(at);if(!e)return!1;const t=JSON.parse(e);return!t||!Array.isArray(t.cart)||t.cart.length===0||J!=null&&J.id&&t.shiftId&&t.shiftId!==J.id&&Date.now()-(t.timestamp||0)>24*3600*1e3?(Le(),!1):(N=t.cart,t.customerId&&(Y=t.customerId),t.warehouseId&&(be=t.warehouseId),t.discountType&&(ie=t.discountType),typeof t.discountValue=="number"&&(re=t.discountValue),typeof t.freightAmt=="number"&&(ge=t.freightAmt),t.loadedSalesOrderId&&(_e=t.loadedSalesOrderId),t.loadedSellerId&&(Pe=t.loadedSellerId),!0)}catch(e){return console.warn("Error al restaurar carrito POS activo:",e),!1}}window.getPOSHeldCarts=ft;window.savePOSHeldCarts=kt;window.updatePOSHeldBadge=At;window.saveActivePOSCartState=ct;window.clearActivePOSCartState=Le;async function Bt(e){var n;if(e=(window.getPageContainer||((s,i)=>s||document.getElementById("tab-pane-"+i)))(e,"pos"),!e)return;window.openPOSSettingsModal=St,window.openPOSPromotionsModal=it;const a=((n=window.pb.currentUser)==null?void 0:n.role)??"",o=["admin","administrador","contador","superadmin"].includes(a);e.innerHTML=`
    <div class="rounded-xl border p-6 space-y-6 min-h-[600px] flex flex-col justify-between" style="border-color:#E5E7EB;background:#FCFCFD">
      ${o?`
      <div class="flex justify-end gap-2 mb-2">
        <button class="btn btn-outline btn-sm cursor-pointer rounded-lg" title="Promociones y Ofertas" onclick="window.openPOSPromotionsModal()" style="color:#10B981;border-color:#10B981">
          <i class="fas fa-tags mr-1"></i> Promociones
        </button>
        <button class="btn btn-outline btn-sm cursor-pointer rounded-lg" title="Configuración POS" onclick="window.openPOSSettingsModal()" style="color:#7C3AED;border-color:#DDD6FE">
          <i class="fas fa-cog mr-1"></i> Config. POS
        </button>
      </div>`:""}
      <div id="pos-shift-container" class="flex-grow flex flex-col justify-center items-center py-12">
        <div class="text-center" style="color:#374151">
          <i class="fas fa-spinner fa-spin text-4xl mb-4" style="color:#7C3AED"></i>
          <p class="text-sm" style="color:#6B7280">Verificando estado del turno de caja...</p>
        </div>
      </div>
    </div>
  `,await window.checkActiveShift()}window.checkActiveShift=async function(){const e=document.getElementById("pos-shift-container");if(e)try{const t=window.pb.currentUser;if(!t){e.innerHTML=`
        <div class="text-center max-w-md p-6 border rounded-2xl" style="border-color:#FCA5A5;background:#FEF2F2;color:#DC2626">
          <i class="fas fa-exclamation-triangle text-4xl mb-3"></i>
          <h3 class="font-bold text-lg">Sesión no Iniciada</h3>
          <p class="text-xs mt-2" style="color:#6B7280">Por favor inicia sesión en la plataforma para poder abrir un turno de caja POS.</p>
        </div>
      `;return}const a=await window.pb.list("pos_shifts",{filter:`user_id="${window.pb.escapeFilterValue(t.id)}" && status="open"`,perPage:1,ignoreBranch:!0});if(a.items.length){J=a.items[0];const o=document.getElementById("global-branch-selector");o&&(o.disabled=!0),await window.loadPOSInterface()}else{J=null;const o=await window.pb.listAll("pos_registers",{filter:"active = true"}).catch(()=>[]);window.renderShiftOpeningForm(o)}}catch(t){e.innerHTML=`
      <div class="text-center text-red-400 p-6">
        <i class="fas fa-triangle-exclamation text-3xl mb-2"></i>
        <p class="text-sm">Error de conexión: ${t.message}</p>
        <button class="btn btn-primary btn-sm mt-4" onclick="window.checkActiveShift()">Reintentar</button>
      </div>
    `}};window.renderShiftOpeningForm=function(e=[]){var r;const t=document.getElementById("global-branch-selector");t&&(t.disabled=!1);const a=document.getElementById("pos-shift-container");if(!a)return;let o=localStorage.getItem("gravy_pos_register_id")||"";o&&!e.some(c=>c.id===o)&&(localStorage.removeItem("gravy_pos_register_id"),o="");let n="";e.length>0?n=`
      <div>
        <label class="form-label mb-2 block font-semibold text-xs text-gray-700">Caja Registradora / Terminal <span style="color:#EF4444">*</span></label>
        <select id="pos-opening-register" class="form-input w-full" style="background:#fff;color:#0D2137">
          <option value="">— Seleccionar Caja —</option>
          ${e.map(c=>`<option value="${c.id}" ${o===c.id?"selected":""}>${window.esc(c.name)} (${window.esc(c.terminal_key)})</option>`).join("")}
        </select>
      </div>
    `:n=`
      <div class="p-4 rounded-xl border border-amber-200 bg-amber-50 text-amber-900 text-xs space-y-2">
        <div class="flex items-center gap-2 font-bold text-amber-800">
          <i class="fas fa-triangle-exclamation text-sm"></i> No hay cajas registradoras activas
        </div>
        <p>Para abrir un turno POS se requiere una terminal física registrada.</p>
        <button type="button" class="btn btn-sm btn-primary w-full mt-2" onclick="window.posQuickCreateDefaultRegister()">
          <i class="fas fa-plus mr-1"></i> Aprovisionar Caja Principal (POS-01)
        </button>
      </div>
    `,a.innerHTML=`
    <div class="max-w-md w-full p-8 rounded-2xl border" style="border-color:#E5E7EB;background:#FCFCFD">
      <div class="text-center space-y-2 mb-6">
        <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-blue-500 text-3xl">
          <i class="fas fa-cash-register"></i>
        </div>
        <h3 class="text-xl font-bold" style="color:#0D2137">Apertura de Turno de Caja</h3>
        <p class="text-xs" style="color:#6B7280">Ingresa la base de efectivo inicial en cajón para abrir la jornada.</p>
      </div>

      <div class="space-y-4">
        <div>
          <label class="form-label mb-2 block font-semibold text-xs text-gray-700">Base Inicial en Efectivo (COP) <span style="color:#EF4444">*</span></label>
          <div class="relative">
            <span class="absolute left-3 top-2.5 text-gray-400 font-bold">$</span>
            <input type="number" id="pos-initial-cash" class="form-input w-full pl-8 font-bold text-lg" min="0" step="50" value="100000" style="background:#fff;color:#0D2137">
          </div>
        </div>

        ${n}

        <div>
          <label class="form-label mb-2 block font-semibold text-xs text-gray-700">Notas de Apertura</label>
          <textarea id="pos-opening-notes" class="form-input w-full" rows="2" placeholder="Ej: Billetes sencillos para cambio, turno mañana..." style="background:#fff;color:#0D2137"></textarea>
        </div>

        <button class="btn btn-primary w-full py-3 font-bold text-sm tracking-wide mt-2" onclick="window.openPOSShift()">
          <i class="fas fa-key mr-1"></i> ABRIR CAJA Y EMPEZAR
        </button>
      </div>
    </div>
  `;const s=((r=window.pb.currentUser)==null?void 0:r.role)??"viewer";if(["superadmin","admin","contador","auxiliar","auditor"].includes(s)){const c=document.createElement("button");c.type="button",c.className="btn btn-outline w-full text-xs",c.style.cssText="border-color:#CBD5E1;color:#64748B;margin-top:8px",c.innerHTML='<i class="fas fa-history mr-1"></i> Ver Historial de Turnos Anteriores',c.onclick=()=>window.showPOSShiftHistory();const m=a.querySelector(".space-y-4");m&&m.appendChild(c)}};window.posQuickCreateDefaultRegister=async function(){try{const e=window.pb.currentUser,t=localStorage.getItem("active_branch_id"),a=t&&t!=="TODAS"?t:(e==null?void 0:e.default_branch_id)||null,o=await window.pb.create("pos_registers",{name:"Caja Principal 01",terminal_key:"POS-01",active:!0,branch_id:a||null});localStorage.setItem("gravy_pos_register_id",o.id),window.showToast("Caja Principal creada y asignada con éxito","success"),await window.checkActiveShift()}catch(e){window.showToast("Error al crear caja predeterminada: "+e.message,"error")}};window.showPOSShiftHistory=async function(){window.openModal("Historial de Turnos de Caja",'<div class="py-8 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando historial...</div>','<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!1);try{const e=await window.pb.listAll("pos_shifts",{filter:'status="closed"',sort:"-closed_at",expand:"user_id,pos_register_id"}),t=document.querySelector(".modal-body");if(!t)return;if(!e.length){t.innerHTML='<div class="py-10 text-center text-gray-400 font-semibold"><i class="fas fa-inbox text-3xl mb-3 block"></i>No hay turnos cerrados registrados aún.</div>';return}const a=e.map(o=>{var b,g,x,C,P,f,w,v;const n=window.esc(((g=(b=o.expand)==null?void 0:b.user_id)==null?void 0:g.name)||((C=(x=o.expand)==null?void 0:x.user_id)==null?void 0:C.email)||"—"),s=window.esc(((f=(P=o.expand)==null?void 0:P.pos_register_id)==null?void 0:f.name)||"—"),i=window.esc(((v=(w=o.expand)==null?void 0:w.pos_register_id)==null?void 0:v.terminal_key)||""),r=o.opened_at?o.opened_at.slice(0,16).replace("T"," "):"—",c=o.closed_at?o.closed_at.slice(0,16).replace("T"," "):"—",m=window.fmt(o.cash_expected??0),u=window.fmt(o.cash_actual??0),d=(o.cash_actual??0)-(o.cash_expected??0),y=Math.abs(d)<.01?'<span class="badge badge-green" style="font-size:9px">Cuadrada</span>':d>0?`<span class="badge badge-orange" style="font-size:9px">Sob: ${window.fmt(d)}</span>`:`<span class="badge" style="font-size:9px;background:#FEF2F2;color:#DC2626">Falt: ${window.fmt(d)}</span>`;return`
        <tr class="border-b hover:bg-gray-50" style="border-color:#F0F0F0">
          <td class="py-2 px-3 text-xs text-gray-600">${r}</td>
          <td class="py-2 px-3 text-xs text-gray-600">${c}</td>
          <td class="py-2 px-3 text-xs font-semibold">${n}</td>
          <td class="py-2 px-3 text-xs">${s}${i?` <span class="text-gray-400">(${i})</span>`:""}</td>
          <td class="py-2 px-3 text-xs text-right">${m}</td>
          <td class="py-2 px-3 text-xs text-right">${u}</td>
          <td class="py-2 px-3 text-xs text-center">${y}</td>
          <td class="py-2 px-3">
            <div class="flex gap-1 justify-center">
              <button title="Tirilla de Arqueo" class="btn btn-outline btn-sm" style="padding:3px 8px;font-size:10px;border-color:#64748B;color:#334155" onclick="window.printArqueoTicket('${o.id}')">
                <i class="fas fa-print mr-1"></i>Arqueo
              </button>
              <button title="Informe Diario DIAN" class="btn btn-primary btn-sm" style="padding:3px 8px;font-size:10px" onclick="window.printInformeDiarioTicket('${o.id}')">
                <i class="fas fa-file-invoice mr-1"></i>Informe
              </button>
            </div>
          </td>
        </tr>`}).join("");t.innerHTML=`
      <div class="overflow-x-auto" style="max-height:70vh">
        <table class="data-table w-full text-xs">
          <thead>
            <tr style="background:#F4F8FF">
              <th class="text-left py-2 px-3">Apertura</th>
              <th class="text-left py-2 px-3">Cierre</th>
              <th class="text-left py-2 px-3">Cajero</th>
              <th class="text-left py-2 px-3">Terminal</th>
              <th class="text-right py-2 px-3">Esperado</th>
              <th class="text-right py-2 px-3">Real</th>
              <th class="text-center py-2 px-3">Cuadre</th>
              <th class="text-center py-2 px-3">Reimprimir</th>
            </tr>
          </thead>
          <tbody>${a}</tbody>
        </table>
      </div>
    `}catch(e){window.showToast("Error al cargar historial: "+e.message,"error")}};window.openPOSShift=async function(){var s,i,r,c,m,u,d;const e=parseFloat(((s=document.getElementById("pos-initial-cash"))==null?void 0:s.value)||"0"),t=((i=document.getElementById("pos-opening-notes"))==null?void 0:i.value.trim())||"",a=document.getElementById("pos-opening-register");let o=a?a.value.trim():localStorage.getItem("gravy_pos_register_id")||"";if(Number.isNaN(e)||e<0){window.showToast("La base inicial debe ser un número igual o mayor a cero.","warning");return}if(a&&!o){window.showToast("Por favor selecciona la caja registradora para este turno.","warning");return}if(!o){window.showToast("Debes configurar o seleccionar una caja registradora antes de abrir turno.","warning");return}let n=null;try{const p=await window.pb.get("pos_registers",o);n=(p==null?void 0:p.branch_id)||null}catch{localStorage.removeItem("gravy_pos_register_id"),window.showToast("La caja configurada no existe o fue eliminada. Selecciona una caja válida.","error"),await window.checkActiveShift();return}try{const p=await window.pb.list("pos_shifts",{filter:`pos_register_id="${o}" && status="open"`,perPage:1,expand:"user_id"});if(p.items.length){const y=((c=(r=p.items[0].expand)==null?void 0:r.user_id)==null?void 0:c.name)||((u=(m=p.items[0].expand)==null?void 0:m.user_id)==null?void 0:u.email)||"otro usuario",b=((d=p.items[0].opened_at)==null?void 0:d.slice(0,16).replace("T"," "))||"—";window.showToast(`❌ Esta caja ya está abierta por: ${y} (desde ${b}). Pídele que cierre su turno primero.`,"error");return}}catch{window.showToast("No se pudo verificar si la caja ya tiene un turno abierto. Verifica tu conexión e intenta de nuevo.","error");return}try{const p=window.pb.currentUser;if(!n){const g=localStorage.getItem("active_branch_id");n=g&&g!=="TODAS"?g:(p==null?void 0:p.default_branch_id)||null}const y=await window.pb.create("pos_shifts",{user_id:p.id,opened_at:window.nowStr(),cash_initial:e,cash_sales:0,cash_expected:e,status:"open",notes:t,pos_register_id:o||null,branch_id:n||null});o&&localStorage.setItem("gravy_pos_register_id",o),window.showToast("Turno de caja abierto correctamente","success");const b=document.getElementById("global-branch-selector");b&&(b.disabled=!0),J=y,await window.loadPOSInterface()}catch(p){window.showToast(p.message||"Error al abrir caja","error")}};window.loadPOSInterface=async function(){var t,a,o,n,s,i,r;const e=(t=document.getElementById("pos-shift-container"))==null?void 0:t.parentElement;if(e)try{l=await rt(),Re=await He(),he="",Ce="",e.id="pos-main-container",e.style.minHeight="0",e.style.height="100%",e.className="rounded-xl border p-4 h-full flex flex-col justify-between";const[c,m,u]=await Promise.all([window.API.getProducts({activeOnly:!0}),window.API.getTerceros({type:"CLIENTE"}),window.API.getWarehouses(!0,(J==null?void 0:J.branch_id)||"")]);H=c,z=m;const d=window.pb.currentUser;let p=u;d!=null&&d.allowed_warehouses&&d.allowed_warehouses.length>0&&(p=u.filter(f=>d.allowed_warehouses.includes(f.id))),tt=p;const y=(a=l==null?void 0:l.special)==null?void 0:a.default_customer_id,b=y?z.find(f=>f.id===y):z.find(f=>f.doc_number==="222222222"||f.nit==="222222222"||f.name.toLowerCase().includes("consumidor"));Y=b?b.id:((o=z[0])==null?void 0:o.id)||"";const g=(d==null?void 0:d.default_warehouse_id)||"";g&&tt.some(f=>f.id===g)?be=g:be=((n=tt[0])==null?void 0:n.id)||"",N=[],ie="percent",re=0,ge=0,_e=null,Pe=null,e.innerHTML=`
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pos-grid" style="height: 100%; min-height: 500px;">
        <!-- Panel Izquierdo: Catálogo y Buscador (Col 7) -->
        <div class="lg:col-span-7 flex flex-col justify-between space-y-3 pos-catalog-container" style="height: 100%; overflow: hidden;">
          <div class="flex items-center gap-2">
            <div class="relative flex-grow" id="pos-search-product-wrap">
              <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>
              <input type="text" id="pos-search-product" class="form-input w-full pl-9 py-2 text-xs" placeholder="Buscar por código de barra, SKU o nombre... [F3]" oninput="window.filterPosProducts()" style="background:#fff;color:#0D2137" autocomplete="off">
              <div id="pos-search-product-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:250px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:90"></div>
            </div>
            <button class="btn btn-outline py-2 px-3 text-xs" onclick="window.renderPOSStockReload()" title="Recargar Stock"><i class="fas fa-rotate"></i></button>
            <button class="btn btn-outline py-2 px-3 text-xs" onclick="window.togglePOSFullscreen()" title="Pantalla Completa (F11)"><i class="fas fa-expand"></i></button>
          </div>

          <!-- Barra de Categorías (Chips / Pills) -->
          <div id="pos-category-chips-bar" class="flex items-center gap-1.5 overflow-x-auto py-1 flex-shrink-0" style="scrollbar-width: thin; -webkit-overflow-scrolling: touch;"></div>
 
          <!-- Cuadrícula Catálogo -->
          <div class="flex-grow overflow-y-auto pr-1" id="pos-catalog-grid" style="height: 0; flex-grow: 1; min-height: 0;">
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <!-- Productos se cargan aquí -->
            </div>
          </div>
        </div>
 
        <!-- Panel Derecho: Carrito de Compras (Col 5) -->
        <div class="lg:col-span-5 flex flex-col rounded-2xl border pos-cart-container" style="border-color:#E5E7EB;background:#FCFCFD;overflow:hidden;height: 100%">

          <!-- Barra superior del Carrito -->
          <div class="flex justify-between items-center border-b px-5 pt-3 pb-2.5 flex-shrink-0" style="border-color:#E5E7EB">
            <div>
              <span class="font-bold block text-sm" style="color:#0D2137"><i class="fas fa-cart-shopping text-blue-500 mr-1"></i> Carrito de Ventas</span>
              <span class="text-xs" style="color:#6B7280">Turno de: ${window.esc((s=window.pb.currentUser)==null?void 0:s.name)}</span>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              <button class="btn btn-outline btn-sm text-orange-600 flex items-center gap-1" style="border-color:#EA580C" onclick="window.posHoldCart()" title="Congelar venta actual (F7)">
                <i class="fas fa-snowflake"></i>Congelar <kbd class="bg-orange-100 text-orange-800 text-[8px] font-mono px-1 rounded">F7</kbd>
              </button>
              <button class="btn btn-outline btn-sm text-emerald-600 flex items-center gap-1" style="border-color:#059669" onclick="window.posShowHeldCartsModal()" title="Ventas en espera (F8)">
                <i class="fas fa-pause"></i>Espera <kbd class="bg-emerald-100 text-emerald-800 text-[8px] font-mono px-1 rounded">F8</kbd>
                <span id="pos-held-count-badge" class="px-1.5 py-0.2 text-[9px] bg-emerald-600 text-white rounded-full font-extrabold">${ft().length}</span>
              </button>
              <button class="btn btn-outline btn-sm" onclick="window.posLoadPendingOrderModal()" title="Cargar Pedido de Venta" style="border-color:#DDD6FE; color:#7C3AED">
                <i class="fas fa-file-import mr-1"></i>Pedido
              </button>
              ${["admin","administrador","contador","superadmin"].includes((i=window.pb.currentUser)==null?void 0:i.role)?`
              <button class="btn btn-outline btn-sm cursor-pointer rounded-lg" title="Promociones y Ofertas" onclick="window.openPOSPromotionsModal()" style="color:#10B981;border-color:#10B981">
                <i class="fas fa-tags"></i>
              </button>
              <button class="btn btn-outline btn-sm cursor-pointer rounded-lg" title="Configuración POS" onclick="window.openPOSSettingsModal(window.loadPOSInterface)" style="color:#7C3AED;border-color:#DDD6FE">
                <i class="fas fa-cog"></i>
              </button>`:""}


              <button class="btn btn-outline btn-sm text-red-500 hover:text-red-400" onclick="window.clearPOSCart()" title="Vaciar carrito"><i class="fas fa-trash-can"></i></button>
            </div>
          </div>

          <!-- Selector de Cliente y Bodega -->
          <div class="grid grid-cols-2 gap-3 px-5 pt-3 pb-2 flex-shrink-0">
            <div>
              <label class="text-[10px] uppercase font-bold block mb-1" style="color:#6B7280">Cliente <span class="text-gray-400 font-normal">[F4]</span></label>
              <div class="flex gap-1 items-center">
                <div id="pos-cart-customer-wrap" class="relative flex-1">
                  <input id="pos-cart-customer-search" class="form-input text-xs w-full" style="background:#fff;color:#0D2137;height:34px" autocomplete="off" placeholder="Escribe NIT o nombre... [F4]">
                  <input id="pos-cart-customer" type="hidden" value="${Y}">
                  <div id="pos-cart-customer-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:220px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:40"></div>
                </div>
                <button type="button" class="btn btn-outline p-2 h-[34px] flex items-center justify-center flex-shrink-0" onclick="window.posQuickAddCustomer()" title="Nuevo Cliente" style="border-color:#D1D5DB; background:#fff;">
                  <i class="fas fa-user-plus text-xs" style="color:#4B5563"></i>
                </button>
              </div>
            </div>
            <div>
              <label class="text-[10px] uppercase font-bold block mb-1" style="color:#6B7280">Bodega</label>
              <select id="pos-cart-warehouse" class="form-input w-full text-xs" onchange="window.posOnWarehouseChange()" style="background:#fff;color:#0D2137">
                ${tt.map(f=>`<option value="${f.id}"${be===f.id?" selected":""}>${f.name}</option>`).join("")}
              </select>
            </div>
          </div>

          <!-- Banner Pedido Cargado -->
          <div id="pos-loaded-order-banner" class="px-5 py-2 flex-shrink-0" style="display:none">
            <div class="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl p-2 text-xs text-blue-800 font-medium">
              <span><i class="fas fa-file-invoice mr-1"></i> Pedido cargado: <strong id="pos-loaded-order-number">PED-XXXX</strong></span>
              <button class="btn btn-sm btn-outline py-0.5 px-2 text-[10px] text-blue-700 bg-white" onclick="window.posUnloadOrder()"><i class="fas fa-times"></i> Quitar</button>
            </div>
          </div>

          <!-- Lista de items del carrito (scroll independiente) -->
          <div class="flex-grow overflow-y-auto px-5 py-2 space-y-3" id="pos-cart-body" style="height: 0; flex-grow: 1; min-height: 0;">
            <!-- Items del carrito -->
          </div>

          <!-- Resumen de Totales y Pago (siempre visible al fondo) -->
          <div class="border-t px-5 pt-3 pb-4 space-y-3 flex-shrink-0" style="border-color:#E5E7EB;background:#FCFCFD">
            ${l.operational.enable_discounts||l.operational.enable_freight?`
            <div class="grid grid-cols-2 gap-3 text-xs border-b pb-2 mb-2" style="border-color:#E5E7EB">
              ${l.operational.enable_discounts?`
              <div>
                <div class="flex justify-between items-center mb-1">
                  <label class="text-[10px] uppercase font-bold block" style="color:#6B7280">Descuento</label>
                  <select id="pos-cart-discount-type" onchange="window.posUpdateDiscountFreight()" class="text-[10px] font-bold border-none bg-transparent text-gray-500 cursor-pointer p-0 focus:ring-0 outline-none" style="height:auto; width:auto; background-image:none; padding-right:0;">
                    <option value="percent" ${ie==="percent"?"selected":""}>%</option>
                    <option value="flat" ${ie==="flat"?"selected":""}>$</option>
                  </select>
                </div>
                <input type="number" id="pos-cart-discount-input" class="form-input w-full text-xs py-1 px-2 font-bold" min="0" value="${re}" oninput="window.posUpdateDiscountFreight()" style="background:#fff;color:#0D2137;height:28px">
              </div>`:""}
              ${l.operational.enable_freight?`
              <div>
                <label class="text-[10px] uppercase font-bold block mb-1" style="color:#6B7280">Flete ($)</label>
                <input type="number" id="pos-cart-freight-input" class="form-input w-full text-xs py-1 px-2 font-bold" min="0" value="0" oninput="window.posUpdateDiscountFreight()" style="background:#fff;color:#0D2137;height:28px">
              </div>`:""}
            </div>`:""}

            <div class="space-y-1 text-xs">
              ${l.operational.enable_bag_tax!==!1?`
              <div class="flex justify-end pb-1">
                <button type="button" class="px-2 py-0.5 rounded-md border border-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100 text-[10px] font-bold cursor-pointer" onclick="window.addPlasticBagToPOSCart()">
                  <i class="fas fa-bag-shopping mr-1"></i> + Bolsa Plástica ($${l.operational.default_bag_tax??66})
                </button>
              </div>`:""}
              <div class="flex justify-between" style="color:#6B7280"><span>Subtotal:</span> <span id="pos-cart-sub" class="font-bold" style="color:#374151">$ 0</span></div>
              <div class="flex justify-between" style="color:#6B7280"><span>Impuestos (IVA/INC/Bolsas):</span> <span id="pos-cart-iva" class="font-bold" style="color:#374151">$ 0</span></div>
              <div class="flex justify-between text-emerald-600 font-bold" id="pos-cart-promo-savings-row" style="display:none"><span>Ahorro en Promos:</span> <span id="pos-cart-promo-savings-val">-$ 0</span></div>
              ${l.operational.enable_discounts?'<div class="flex justify-between text-red-500" id="pos-cart-discount-row" style="display:none"><span>Descuento Gral:</span> <span id="pos-cart-discount-val" class="font-bold">-$ 0</span></div>':""}
              ${l.operational.enable_freight?'<div class="flex justify-between text-emerald-600" id="pos-cart-freight-row" style="display:none"><span>Flete:</span> <span id="pos-cart-freight-val" class="font-bold">+$ 0</span></div>':""}
              <div class="flex justify-between text-base border-t pt-2 font-extrabold" style="border-color:#E5E7EB;color:#0D2137">
                <span>TOTAL A PAGAR:</span> <span id="pos-cart-total" class="text-blue-500 text-lg">$ 0</span>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2 pt-1">
              <button class="btn btn-outline py-2 font-semibold text-[9px] text-orange-500 hover:text-orange-400 flex flex-col items-center justify-center gap-1" onclick="window.openArqueoPOSModal()" title="Cerrar caja y arqueo">
                <i class="fas fa-lock"></i><span>ARQUEO</span>
              </button>
              <button class="btn btn-outline py-2 font-semibold text-[9px] text-purple-600 hover:text-purple-500 hover:border-purple-400 border-purple-200 bg-purple-50/20 flex flex-col items-center justify-center gap-1" onclick="window.openPOSCashMovementsModal()" title="Registrar gastos o recaudos directos (F9)">
                <i class="fas fa-money-bill-transfer"></i><span>MOV. CAJA <kbd class="bg-purple-100 text-purple-800 text-[8px] font-mono px-1 rounded">F9</kbd></span>
              </button>
              <button class="btn btn-primary py-2 font-bold text-[9px] flex flex-col items-center justify-center gap-1" id="btn-pos-checkout" onclick="window.openPOSPaymentModal()" title="Cobrar y facturar (F2)">
                <i class="fas fa-cash-register"></i><span>FACTURAR <kbd class="bg-blue-800 text-white text-[8px] font-mono px-1 rounded">F2</kbd></span>
              </button>
            </div>
          </div>

        </div>
      </div>
    `;const x=()=>{const f=document.getElementById("pos-cart-customer-wrap"),w=document.getElementById("pos-cart-customer-search"),v=document.getElementById("pos-cart-customer"),_=document.getElementById("pos-cart-customer-results");if(!f||!w||!v||!_)return;const B=E=>z.find(S=>S.id===E)||null;(()=>{const E=B(v.value);w.value=E?`${E.doc_number||E.nit||""} - ${E.name}`:""})();const O=E=>{const S=E.toLowerCase().trim(),R=S?z.filter(D=>`${D.name} ${D.doc_number} ${D.nit}`.toLowerCase().includes(S)).slice(0,30):z.slice(0,30);if(!R.length){const D=window.esc(E.trim());_.innerHTML=`
            <div class="p-3 text-xs text-center space-y-2">
              <div class="text-gray-500 font-medium">No se encontró cliente con "${D||"este criterio"}"</div>
              <button type="button" class="btn btn-sm btn-primary w-full py-1.5 text-xs font-bold flex items-center justify-center gap-1.5 rounded-lg shadow-2xs cursor-pointer"
                      onmousedown="event.preventDefault(); window.posQuickAddCustomer('${D}')">
                <i class="fas fa-bolt text-amber-300"></i> Crear cliente rápido
              </button>
            </div>
          `;return}_.innerHTML=R.map(D=>`
          <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block"
                  onclick="window.selectPosCustomer('${window.esc(D.id)}', '${window.esc(D.doc_number||D.nit||"")} - ${window.esc(D.name)}')">
            <div class="font-bold text-gray-800">${window.esc(D.name)}</div>
            <div class="text-[10px] text-gray-500">Doc: ${D.doc_number||D.nit||"S/N"}</div>
          </button>
        `).join("")+`
          <div class="p-1.5 border-t border-gray-100 bg-gray-50">
            <button type="button" class="w-full py-1 text-2xs text-blue-600 hover:text-blue-800 font-bold flex items-center justify-center gap-1 cursor-pointer"
                    onmousedown="event.preventDefault(); window.posQuickAddCustomer('${window.esc(E.trim())}')">
              <i class="fas fa-plus-circle"></i> + Crear cliente rápido
            </button>
          </div>
        `};w.addEventListener("focus",()=>{O(w.value),_.style.display="block"}),w.addEventListener("input",()=>{v.value="",O(w.value),_.style.display="block"}),w.addEventListener("blur",()=>{setTimeout(()=>{_.style.display="none"},200)}),window.initKeyboardAutocomplete({input:w,results:_,itemSelector:"button"})};if(window.selectPosCustomer=function(f,w){const v=document.getElementById("pos-cart-customer"),_=document.getElementById("pos-cart-customer-search");v&&_&&(v.value=f,_.value=w,Y=f),ct()},x(),(r=l==null?void 0:l.special)!=null&&r.keyboard_mode){const f=document.getElementById("pos-search-product"),w=document.getElementById("pos-search-product-results");f&&w&&window.initKeyboardAutocomplete({input:f,results:w,itemSelector:"button"})}if(await window.loadPosProductsWithStock(),Ot()&&N.length>0){if(Y){const _=z.find(B=>B.id===Y);if(_){const B=document.getElementById("pos-cart-customer"),h=document.getElementById("pos-cart-customer-search");B&&(B.value=_.id),h&&(h.value=`${_.name} (${_.doc_number||_.nit||""})`)}}if(be){const _=document.getElementById("pos-cart-warehouse");_&&(_.value=be)}const f=document.getElementById("pos-cart-discount-input"),w=document.getElementById("pos-cart-discount-type");f&&re&&(f.value=String(re)),w&&ie&&(w.value=ie);const v=document.getElementById("pos-cart-freight-input");if(v&&ge&&(v.value=String(ge)),_e){const _=document.getElementById("pos-loaded-order-banner");_&&(_.style.display="block")}window.renderPOSCart(),window.showToast(`Venta en curso recuperada automáticamente (${N.length} productos)`,"info",2500)}window._posBeforeUnloadAttached||(window._posBeforeUnloadAttached=!0,window.addEventListener("beforeunload",f=>{if(N&&N.length>0)return f.preventDefault(),f.returnValue="Tienes una venta con productos cargados en el POS. ¿Deseas recargar la página?",f.returnValue})),setTimeout(()=>{const f=document.getElementById("pos-search-product");f&&(f.focus(),f.addEventListener("keydown",async w=>{var v;if(w.key==="Enter"){const _=document.getElementById("pos-search-product-results");if(_&&_.style.display!=="none")return;const B=f.value.trim();if(B===""){w.preventDefault(),N.length>0&&typeof window.openPOSPaymentModal=="function"&&window.openPOSPaymentModal();return}const h=H.find(O=>String(O.code||"").trim()===B||String(O.ean_code||"").trim()===B);if(h){w.preventDefault();const O=(v=l==null?void 0:l.operational)==null?void 0:v.allow_negative_stock,E=N.find(R=>R.id===h.id),S=E?E.qty:0;if(h.type==="BIEN"&&!O&&S+1>h.stock){window.showToast(`Existencias insuficientes para ${h.name} (disp. ${h.stock}).`,"warning");return}typeof window.addToPOSCart=="function"&&window.addToPOSCart(h.id),Ct(),f.value="",typeof window.filterPosProducts=="function"&&window.filterPosProducts()}}}))},150);const P=document.getElementById("pos-main-container")||e;P&&P.addEventListener("click",f=>{if(!f.target.closest("input, textarea, select, button, a, [onclick], .btn, .interactive-item")){const _=document.getElementById("pos-search-product");_&&_.focus()}}),window.renderPOSCategoryChips(),Nt()}catch(c){window.showToast(c.message||"Error al iniciar POS","error")}};window.togglePOSFullscreen=function(){const e=document.getElementById("pos-main-container")||document.documentElement;document.fullscreenElement?document.exitFullscreen&&document.exitFullscreen().catch(()=>{}):e.requestFullscreen&&e.requestFullscreen().catch(()=>{})};window.renderPOSStockReload=async function(){window.showToast("Sincronizando inventario...","info"),await window.loadPosProductsWithStock()};window.loadPosProductsWithStock=async function(){try{const e=await window.API.getInventoryStock({warehouseId:be});H.forEach(t=>{if(t.type==="SERVICIO")t.stock=9999;else{const a=e.find(o=>o.product_id===t.id);t.stock=a?Number(a.qty_on_hand||0):0}}),window.filterPosProducts(),window.renderPOSCategoryChips()}catch{window.showToast("Error al actualizar existencias","error")}};function st(e,t){var n;const a=((n=t==null?void 0:t.special)==null?void 0:n.price_source)||"base_price";if(a==="free")return Number(e.base_price??0);const o=Number(e[a]??0);return o<=0&&a!=="base_price"?Number(e.base_price??0):o}window.renderPOSCategoryChips=function(){var s;const e=document.getElementById("pos-category-chips-bar");if(!e)return;const t=((s=l==null?void 0:l.special)==null?void 0:s.catalog_view_mode)||"grid";if(t==="categories"||t==="lines"||t==="flat"){e.style.display="none",e.innerHTML="";return}const a=Array.from(new Set(H.map(i=>(i.categoria||"").trim()).filter(Boolean))).sort();if(!a.length){e.style.display="none",e.innerHTML="";return}e.style.display="flex";const o=!he;let n=`
    <button type="button" class="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 border-none cursor-pointer flex-shrink-0 ${o?"bg-blue-600 text-white shadow-sm ring-2 ring-blue-400/20":"bg-gray-100 hover:bg-gray-200 text-gray-700"}" onclick="window.setCatalogCategoryFilter('')">
      <i class="fas fa-layer-group text-[10px]"></i> Todos <span class="text-[9px] ${o?"text-blue-100":"text-gray-500"}">(${H.length})</span>
    </button>
  `;a.forEach(i=>{const r=he===i,c=H.filter(m=>(m.categoria||"").trim()===i).length;n+=`
      <button type="button" class="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 border-none cursor-pointer flex-shrink-0 ${r?"bg-blue-600 text-white shadow-sm ring-2 ring-blue-400/20":"bg-gray-100 hover:bg-gray-200 text-gray-700"}" onclick="window.setCatalogCategoryFilter('${window.esc(i)}')">
        ${window.esc(i)} <span class="text-[9px] ${r?"text-blue-100":"text-gray-500"}">(${c})</span>
      </button>
    `}),e.innerHTML=n};let Me="",ht=0;function Nt(){window._posShortcutsInitialized||(window._posShortcutsInitialized=!0,window.addEventListener("keydown",e=>{var c;if(!document.getElementById("pos-main-container"))return;const a=document.querySelector(".modal-container, .modal-backdrop"),o=a&&window.getComputedStyle(a).display!=="none";if(e.key==="F2"){if(e.preventDefault(),o)return;N.length>0?typeof window.openPOSPaymentModal=="function"&&window.openPOSPaymentModal():window.showToast("El carrito está vacío. Agrega productos primero.","info");return}if(e.key==="F3"){e.preventDefault();const m=document.getElementById("pos-search-product");m&&(m.focus(),m.select());return}if(e.key==="F4"){e.preventDefault();const m=document.getElementById("pos-cart-customer-search");m&&(m.focus(),m.select());return}if(e.key==="F7"){e.preventDefault(),!o&&typeof window.posHoldCart=="function"&&window.posHoldCart();return}if(e.key==="F8"){e.preventDefault(),!o&&typeof window.posShowHeldCartsModal=="function"&&window.posShowHeldCartsModal();return}if(e.key==="F9"){e.preventDefault(),!o&&typeof window.openPOSCashMovementsModal=="function"&&window.openPOSCashMovementsModal();return}if(e.key==="F11"){e.preventDefault(),window.togglePOSFullscreen();return}if(o)return;const n=e.target,s=n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.tagName==="SELECT",i=Date.now(),r=i-ht;if(ht=i,e.key==="Enter"){if(Me.length>=3){const m=Me.trim();Me="";const u=H.find(d=>d.code&&d.code.toLowerCase()===m.toLowerCase()||d.barcode&&d.barcode.toLowerCase()===m.toLowerCase()||d.ean_code&&d.ean_code.toLowerCase()===m.toLowerCase());if(u){e.preventDefault();const d=(c=l==null?void 0:l.operational)==null?void 0:c.allow_negative_stock,p=N.find(g=>g.id===u.id),y=p?p.qty:0;if(u.type==="BIEN"&&!d&&y+1>u.stock){window.showToast(`Existencias insuficientes para ${u.name} (disp. ${u.stock}).`,"warning");return}window.addToPOSCart(u.id),window.showToast(`+1 ${window.esc(u.name)} (Escaneado)`,"success");const b=document.getElementById("pos-search-product");b&&(b.value="");return}}Me="";return}if(s&&r>70){Me="";return}e.key.length===1&&(r>80?Me=e.key:Me+=e.key)}))}window.setCatalogCategoryFilter=function(e){he=e,window.filterPosProducts(),window.renderPOSCategoryChips()};window.setCatalogLineFilter=function(e){Ce=e,window.filterPosProducts()};window.clearCatalogFilter=function(){he="",Ce="",window.filterPosProducts(),window.renderPOSCategoryChips()};window.filterPosProducts=function(){var p,y,b,g,x,C,P,f;const e=((p=document.getElementById("pos-search-product"))==null?void 0:p.value.toLowerCase().trim())||"",t=document.getElementById("pos-search-product-results");if((y=l==null?void 0:l.special)!=null&&y.keyboard_mode&&e){if(t){const w=H.filter(v=>`${v.name} ${v.code} ${v.ean_code||""}`.toLowerCase().includes(e));if(!w.length){t.innerHTML='<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>',t.style.display="block";return}t.innerHTML=w.slice(0,30).map(v=>{var E;const _=st(v,l),B=v.type==="BIEN"&&v.stock<=0,h=(E=l==null?void 0:l.operational)==null?void 0:E.allow_negative_stock,O=B&&!h;return`
          <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block ${O?"opacity-55 cursor-not-allowed":""}"
                  data-id="${v.id}"
                  data-name="${window.esc(v.name)}"
                  onmousedown="event.preventDefault()"
                  ${O?"disabled":`onclick="window.onKeyboardSelectProduct('${v.id}')"`}>
            <div class="font-bold text-gray-800">${window.esc(v.name)}</div>
            <div class="text-[10px] text-gray-500">Cód: ${v.code} | Stock: ${v.type==="SERVICIO"?"Servicio":v.stock} | Precio: ${window.fmt(_)}</div>
          </button>
        `}).join(""),t.style.display="block"}return}t&&(t.style.display="none",t.innerHTML="");const a=document.getElementById("pos-catalog-grid");if(!a)return;e&&(he="",Ce="");const o=((b=l==null?void 0:l.special)==null?void 0:b.catalog_view_mode)||"grid";if(o==="categories"&&!he&&!e){const w=[...new Set(H.map(v=>{var _;return(_=v.categoria)==null?void 0:_.trim()}).filter(Boolean))].sort();H.some(v=>{var _;return!((_=v.categoria)!=null&&_.trim())})&&w.push("Sin Categoría"),a.innerHTML=`
      <div class="mb-3 px-1 flex items-center gap-2">
        <span class="text-xs font-bold uppercase tracking-wider text-gray-500"><i class="fas fa-folder-open text-blue-500 mr-1"></i> Categorías de Producto</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        ${w.map(v=>`
          <div class="rounded-xl border p-5 text-center cursor-pointer transition-all duration-200 hover:scale-[1.02] flex flex-col justify-center items-center gap-3 hover:border-blue-300 shadow-sm" 
               style="border-color:#E5E7EB;background:#FCFCFD"
               onclick="window.setCatalogCategoryFilter('${window.esc(v)}')">
            <div class="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 text-lg">
              <i class="fas fa-folder"></i>
            </div>
            <span class="font-bold text-xs text-gray-700 truncate max-w-full" title="${window.esc(v)}">${window.esc(v)}</span>
          </div>
        `).join("")}
      </div>
    `;return}if(o==="lines"&&!Ce&&!e){const w=[...new Set(H.map(v=>{var _;return(_=v.linea)==null?void 0:_.trim()}).filter(Boolean))].sort();H.some(v=>{var _;return!((_=v.linea)!=null&&_.trim())})&&w.push("Sin Línea"),a.innerHTML=`
      <div class="mb-3 px-1 flex items-center gap-2">
        <span class="text-xs font-bold uppercase tracking-wider text-gray-500"><i class="fas fa-tags text-violet-500 mr-1"></i> Líneas de Producto</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        ${w.map(v=>`
          <div class="rounded-xl border p-5 text-center cursor-pointer transition-all duration-200 hover:scale-[1.02] flex flex-col justify-center items-center gap-3 hover:border-violet-300 shadow-sm" 
               style="border-color:#E5E7EB;background:#FCFCFD"
               onclick="window.setCatalogLineFilter('${window.esc(v)}')">
            <div class="w-12 h-12 rounded-full bg-violet-50 flex items-center justify-center text-violet-500 text-lg">
              <i class="fas fa-tag"></i>
            </div>
            <span class="font-bold text-xs text-gray-700 truncate max-w-full" title="${window.esc(v)}">${window.esc(v)}</span>
          </div>
        `).join("")}
      </div>
    `;return}const n=H.filter(w=>{var v,_,B,h;return e?`${w.name} ${w.code} ${w.ean_code||""}`.toLowerCase().includes(e):he?he==="Sin Categoría"?!((v=w.categoria)!=null&&v.trim()):((_=w.categoria)==null?void 0:_.trim())===he:Ce?Ce==="Sin Línea"?!((B=w.linea)!=null&&B.trim()):((h=w.linea)==null?void 0:h.trim())===Ce:!0});if(!n.length){let w="";(he||Ce)&&(w='<button class="btn btn-outline btn-sm mt-3" onclick="window.clearCatalogFilter()"><i class="fas fa-chevron-left"></i> Volver al Catálogo</button>'),a.innerHTML=`
      <div class="text-center py-12 text-gray-500 w-full col-span-3">
        <i class="fas fa-box-open text-3xl mb-2 block"></i> No se encontraron productos/servicios en el catálogo.
        <br>${w}
      </div>
    `;return}let s="";o==="categories"&&he?s=`
      <div class="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl p-3 mb-3 text-xs text-blue-800 font-medium">
        <span><i class="fas fa-folder-open mr-1"></i> Categoría: <strong>${window.esc(he)}</strong></span>
        <button class="btn btn-sm btn-outline py-1 px-3 text-[10px] text-blue-700 bg-white" onclick="window.clearCatalogFilter()"><i class="fas fa-chevron-left"></i> Volver a categorías</button>
      </div>
    `:o==="lines"&&Ce&&(s=`
      <div class="flex items-center justify-between bg-violet-50 border border-violet-100 rounded-xl p-3 mb-3 text-xs text-violet-800 font-medium">
        <span><i class="fas fa-tags mr-1"></i> Línea: <strong>${window.esc(Ce)}</strong></span>
        <button class="btn btn-sm btn-outline py-1 px-3 text-[10px] text-violet-700 bg-white" onclick="window.clearCatalogFilter()"><i class="fas fa-chevron-left"></i> Volver a líneas</button>
      </div>
    `);const i=48,r=n.slice(0,i),c=n.length>i?`<div class="w-full text-center py-3 px-4 text-xs bg-blue-50/80 text-blue-700 rounded-xl border border-blue-100 font-medium mt-4 col-span-2 sm:col-span-3">
         <i class="fas fa-circle-info mr-1"></i> Mostrando ${i} de ${n.length} productos. Refina tu búsqueda para ver otros artículos.
       </div>`:"",m=((g=l==null?void 0:l.special)==null?void 0:g.show_product_images)!==!1,u=window.PB_URL||((x=window.pb)==null?void 0:x.baseUrl)||"",d=((P=(C=window.pb)==null?void 0:C.authStore)==null?void 0:P.token)||((f=window.pb)==null?void 0:f.authToken)||"";a.innerHTML=`
    ${s}
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
      ${r.map(w=>{var X,G,j;const v=(X=l==null?void 0:l.operational)==null?void 0:X.allow_negative_stock,B=w.type==="BIEN"&&w.stock<=0&&!v,h=w.type==="SERVICIO"?"SERVICIO":`${w.stock} DISP <i class="fas fa-circle-info ml-1" style="font-size:8px"></i>`,O=w.type==="SERVICIO"?"bg-blue-500/10 text-blue-500 border border-blue-500/20":w.stock>10?"bg-emerald-500/10 text-emerald-600 border border-emerald-500/20":w.stock>0?"bg-amber-500/10 text-amber-600 border border-amber-500/20":"bg-red-500/10 text-red-500 border border-red-500/20",E=st(w,l),S=((G=l==null?void 0:l.special)==null?void 0:G.price_source)==="free",R=S?"Precio Libre":window.fmt(E),D=!S&&((j=l==null?void 0:l.special)!=null&&j.prices_include_iva)?'<span class="text-[8px] text-orange-500 font-bold block leading-tight">IVA incl.</span>':"",ae=m&&w.image?`${u}/api/files/products/${w.id}/${w.image}?thumb=300x300${d?"&token="+d:""}`:"",ue=m?ae?`<div class="w-full h-28 rounded-lg overflow-hidden mb-2 bg-gray-50 flex items-center justify-center relative border border-gray-100 group">
                   <img src="${ae}" alt="${window.esc(w.name)}" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'flex flex-col items-center justify-center text-gray-300 w-full h-full p-2 text-center\\'><i class=\\'fas fa-image text-xl mb-1 text-gray-300\\'></i><span class=\\'text-[9px] text-gray-400 font-medium\\'>Sin imagen</span></div>'" />
                 </div>`:`<div class="w-full h-24 rounded-lg mb-2 bg-gray-50/70 border border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-300">
                   <i class="fas fa-box-open text-xl mb-1 text-gray-300"></i>
                   <span class="text-[9px] text-gray-400 font-medium">Sin foto</span>
                 </div>`:"";return`
          <div class="rounded-xl border p-3 flex flex-col justify-between relative select-none cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:border-blue-300 hover:shadow-sm ${B?"opacity-55 cursor-not-allowed":""}" 
               style="border-color:#E5E7EB;background:#FCFCFD"
               onclick="${B?"":`window.addToPOSCart('${w.id}')`}">
            <div>
              ${ue}
              <div class="flex justify-between items-start gap-1">
                <span class="text-[9px] font-mono text-gray-400 block truncate" title="${window.esc(w.code||"")}">[${window.esc(w.code||"S/C")}]</span>
                <span class="text-[9px] px-1.5 py-0.5 rounded font-bold ${O} hover:scale-105 active:scale-95 transition-transform flex-shrink-0" onclick="event.stopPropagation(); window.showStockBreakdownModal('${w.id}', '${window.esc(w.name)}')">${h}</span>
              </div>
              <h4 class="font-semibold text-xs text-gray-800 mt-1 line-clamp-2 leading-snug" title="${window.esc(w.name)}">${window.esc(w.name)}</h4>
            </div>
            <div class="mt-2.5 pt-2 border-t border-gray-100 flex justify-between items-end">
              <div>
                <span class="font-extrabold text-blue-600 text-sm tracking-tight">${R}</span>
                ${D}
              </div>
              <span class="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 text-xs hover:bg-blue-500/20 active:scale-95 transition-all"><i class="fas fa-plus"></i></span>
            </div>
          </div>
        `}).join("")}
      ${c}
    </div>
  `};window.posOnCustomerChange=function(){var e;Y=((e=document.getElementById("pos-cart-customer"))==null?void 0:e.value)||"",ct()};window.posOnWarehouseChange=async function(){var e;be=((e=document.getElementById("pos-cart-warehouse"))==null?void 0:e.value)||"",N=[],Le(),window.renderPOSCart(),await window.loadPosProductsWithStock()};window.onKeyboardSelectProduct=function(e){var c,m;const t=H.find(u=>u.id===e);if(!t)return;const a=document.getElementById("pos-search-product-results");a&&(a.style.display="none");const o=document.getElementById("pos-search-product");o&&(o.value="");const n=st(t,l),s=!!((c=l==null?void 0:l.special)!=null&&c.allow_price_edit)||((m=l==null?void 0:l.special)==null?void 0:m.price_source)==="free",i=`
    <div class="space-y-4 text-sm" style="color:#374151">
      <div class="p-3 rounded-xl bg-blue-50 border border-blue-100 text-blue-800 font-medium">
        Agregar al carrito: <strong>${window.esc(t.name)}</strong>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Cantidad</label>
          <input type="number" id="kbd-qty-inp" class="form-input w-full font-bold text-lg text-center" min="1" step="1" value="1" style="background:#fff;color:#0D2137">
        </div>
        <div class="form-group">
          <label class="form-label font-bold block mb-1">Precio Unitario</label>
          <input type="number" id="kbd-price-inp" class="form-input w-full font-bold text-lg text-right" min="0" step="50" value="${n}" ${s?"":"disabled"} style="background:#fff;color:#0D2137">
        </div>
      </div>
    </div>
  `,r=`
    <button class="btn btn-outline" onclick="window.closeKbdPrompt()">Cancelar</button>
    <button class="btn btn-primary" id="btn-kbd-confirm" onclick="window.confirmKbdProductAdd('${t.id}')">Agregar (Enter)</button>
  `;window.openModal("Agregar Producto",i,r,!1),setTimeout(()=>{const u=document.getElementById("kbd-qty-inp");if(u&&(u.focus(),u.select(),u.addEventListener("keydown",d=>{if(d.key==="Enter")if(d.preventDefault(),s){const p=document.getElementById("kbd-price-inp");p&&(p.focus(),p.select())}else window.confirmKbdProductAdd(t.id)})),s){const d=document.getElementById("kbd-price-inp");d&&d.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),window.confirmKbdProductAdd(t.id))})}},100)};window.closeKbdPrompt=function(){window.closeModal(),setTimeout(()=>{const e=document.getElementById("pos-search-product");e&&(e.focus(),typeof window.filterPosProducts=="function"&&window.filterPosProducts())},50)};window.confirmKbdProductAdd=function(e){var r,c,m;const t=H.find(u=>u.id===e);if(!t)return;const a=parseFloat(((r=document.getElementById("kbd-qty-inp"))==null?void 0:r.value)||"0"),o=parseFloat(((c=document.getElementById("kbd-price-inp"))==null?void 0:c.value)||"0");if(Number.isNaN(a)||a<=0){window.showToast("Cantidad no válida","warning");return}if(Number.isNaN(o)||o<0){window.showToast("Precio no válido","warning");return}const n=(m=l==null?void 0:l.operational)==null?void 0:m.allow_negative_stock,s=N.find(u=>u.id===e),i=s?s.qty:0;if(t.type==="BIEN"&&!n&&i+a>t.stock){window.showToast(`Existencias insuficientes. Stock disponible: ${t.stock}`,"warning");return}s?(s.qty+=a,s.sales_price=o):N.push({id:t.id,code:t.code,name:t.name,sales_price:o,iva_rate:t.iva_rate??19,qty:a,type:t.type}),window.showToast(`Agregado al carrito: ${t.name} (x${a})`,"info",1500),window.renderPOSCart(),window.closeKbdPrompt()};window.addToPOSCart=function(e){var s;const t=H.find(i=>i.id===e);if(!t)return;const a=N.find(i=>i.id===e),o=a?a.qty:0,n=(s=l==null?void 0:l.operational)==null?void 0:s.allow_negative_stock;if(t.type==="BIEN"&&!n&&o+1>t.stock){window.showToast(`No puedes vender más de ${t.stock} unidades de este producto (stock insuficiente).`,"warning");return}if(a)a.qty++;else{const i=st(t,l);N.push({id:t.id,code:t.code,name:t.name,sales_price:i,iva_rate:t.iva_rate??19,inc_rate:Number(t.inc_rate||0),bag_tax_per_unit:Number(t.bag_tax_per_unit||0),other_tax_rate:Number(t.other_tax_rate||0),qty:1,type:t.type})}window.showToast(`Agregado al carrito: ${t.name}`,"info",1500),window.renderPOSCart()};window.togglePOSCartLineInc=function(e){const t=N.find(a=>a.id===e);t&&(Number(t.inc_rate||0)>0?t.inc_rate=0:(t.inc_rate=8,t.iva_rate=0),window.renderPOSCart())};window.addPlasticBagToPOSCart=function(){var o,n;if(((o=l==null?void 0:l.operational)==null?void 0:o.enable_bag_tax)===!1){window.showToast("El impuesto a bolsas plásticas está deshabilitado en Configuración POS.","warning");return}const e=Math.max(0,Number(((n=l==null?void 0:l.operational)==null?void 0:n.default_bag_tax)??66)),t="__POS_PLASTIC_BAG__",a=N.find(s=>s.id===t);a?a.qty++:N.push({id:t,code:"BOLSA-INC",name:"Bolsa Plástica (Imp. Nominal)",sales_price:e,iva_rate:0,inc_rate:0,bag_tax_per_unit:e,other_tax_rate:0,qty:1,type:"SERVICIO",is_bag_tax:!0}),window.renderPOSCart()};window.updateCartQty=function(e,t){var s;const a=N.find(i=>i.id===e);if(!a)return;const o=H.find(i=>i.id===e);if(!o)return;const n=(s=l==null?void 0:l.operational)==null?void 0:s.allow_negative_stock;if(a.qty+t<=0)N=N.filter(i=>i.id!==e);else{if(o.type==="BIEN"&&!n&&a.qty+t>o.stock){window.showToast("Existencias insuficientes en bodega.","warning");return}a.qty+=t}window.renderPOSCart()};window.removeCartItem=function(e){N=N.filter(t=>t.id!==e),window.renderPOSCart()};window.clearPOSCart=function(){N=[],_e=null,Pe=null,Le();const e=document.getElementById("pos-loaded-order-banner");e&&(e.style.display="none"),window.renderPOSCart()};function Ft(){N.forEach(e=>{if(e.manual_discount_pct!==void 0&&e.manual_discount_pct>0){e.discount_pct=e.manual_discount_pct,e.discount_amount=Math.round(e.sales_price*(e.discount_pct/100)*100)/100,e.promo_name="Desc. Manual";return}if(e.discount_pct=0,e.discount_amount=0,e.promo_name="",!Re||!Re.length)return;let t=0,a="",o=0;Re.forEach(n=>{var s,i;if(n.active){if(n.type==="bogo"&&e.id===n.product_id){const r=n.buy_qty+n.get_qty;if(e.qty>=r){const u=Math.floor(e.qty/r)*n.get_qty*e.sales_price*(n.discount_pct/100),d=u/e.qty;d>t&&(t=d,a=n.name,o=Math.round(u/(e.qty*e.sales_price)*100))}}else if(n.type==="percent_product"&&e.id===n.product_id){const r=e.sales_price*(n.discount_pct/100);r>t&&(t=r,a=n.name,o=n.discount_pct)}else if(n.type==="percent_category"){const r=H.find(c=>c.id===e.id);if(r&&((s=r.categoria)==null?void 0:s.trim())===((i=n.category)==null?void 0:i.trim())){const c=e.sales_price*(n.discount_pct/100);c>t&&(t=c,a=n.name,o=n.discount_pct)}}else if(n.type==="flat_product"&&e.id===n.product_id){const r=Number(n.discount_flat||0);r>t&&(t=r,a=n.name,o=Math.round(r/e.sales_price*100))}}}),t>0&&(e.discount_amount=Math.round(t*100)/100,e.discount_pct=o,e.promo_name=a)})}window.updateCartItemDiscount=function(e,t){const a=parseFloat(t);if(Number.isNaN(a)||a<0||a>100){window.showToast("Porcentaje de descuento no válido (0 a 100)","warning");return}const o=N.find(n=>n.id===e);o&&(o.manual_discount_pct=a,window.renderPOSCart())};window.renderPOSCart=function(){var P;const e=document.getElementById("pos-cart-body");if(!e)return;if(!N.length){Le(),e.innerHTML=`
      <div class="flex-grow flex flex-col justify-center items-center py-12 text-gray-500 h-full border border-dashed border-gray-800 rounded-2xl">
        <i class="fas fa-basket-shopping text-3xl mb-2"></i>
        <p class="text-xs">Carrito vacío. Haz clic en los artículos de la izquierda.</p>
      </div>
    `;const f=document.getElementById("pos-cart-sub"),w=document.getElementById("pos-cart-iva"),v=document.getElementById("pos-cart-total");f&&(f.textContent=window.fmt(0)),w&&(w.textContent=window.fmt(0)),v&&(v.textContent=window.fmt(0));const _=document.getElementById("pos-cart-discount-row");_&&(_.style.display="none");const B=document.getElementById("pos-cart-freight-row");B&&(B.style.display="none");const h=document.getElementById("pos-cart-promo-savings-row");h&&(h.style.display="none");const O=document.getElementById("pos-cart-discount-input");O&&(O.value="0");const E=document.getElementById("pos-cart-discount-type");E&&(E.value="percent");const S=document.getElementById("pos-cart-freight-input");S&&(S.value="0"),ie="percent",re=0,ge=0;return}Ft();let t=0,a=0,o=0;const n=!!((P=l==null?void 0:l.special)!=null&&P.prices_include_iva);e.innerHTML=N.map(f=>{var q,L,se;const w=f.discount_amount||0,v=f.sales_price-w;w>0&&(o+=w*f.qty);const _=nt(v,f.iva_rate,l,{incRate:f.inc_rate||0,bagTaxPerUnit:f.bag_tax_per_unit||0,otherTaxRate:f.other_tax_rate||0}),B=f.qty*_.base,h=f.qty*_.ivaAmount,O=f.qty*_.total;t+=B,a+=h;const E=((q=l==null?void 0:l.special)==null?void 0:q.price_source)==="free"||((L=l==null?void 0:l.special)==null?void 0:L.allow_price_edit);let S="";E?S=`<input type="number" min="0" step="50" class="form-input py-0.5 px-1 text-xs w-20 font-bold inline-block text-right" value="${f.sales_price}" onchange="window.updateCartItemPrice('${f.id}', this.value)" style="background:#fff;color:#0D2137;border:1px solid #DCE6F8;height:24px">`:S=`<strong>${window.fmt(f.sales_price)}</strong>`,w>0&&(S=`<span class="text-gray-400 line-through mr-1">${window.fmt(f.sales_price)}</span>`+S+` <span class="text-[10px] text-emerald-600 font-bold">(${window.fmt(v)} net)</span>`);const R=H.find($=>$.id===f.id),D=f.type==="SERVICIO"?"SERVICIO":`${R?R.stock:0} DISP`,ae=f.type==="SERVICIO"?"":`<span>| Stock: </span><span class="cursor-pointer hover:underline text-blue-600 font-bold" onclick="window.showStockBreakdownModal('${f.id}', '${window.esc(f.name)}')">${D} <i class="fas fa-circle-info text-[9px]"></i></span>`,ue=[f.inc_rate>0?`<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold">INC ${f.inc_rate}%</span>`:"",f.bag_tax_per_unit>0?`<span class="px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 text-[9px] font-bold">Bolsa ${window.fmt(f.bag_tax_per_unit)}</span>`:"",f.other_tax_rate>0?`<span class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[9px] font-bold">ICUI ${f.other_tax_rate}%</span>`:"",((se=l==null?void 0:l.operational)==null?void 0:se.enable_inc)!==!1&&!f.is_bag_tax?`<button type="button" class="px-1.5 py-0.5 rounded border border-amber-300 text-amber-700 hover:bg-amber-50 text-[9px] font-semibold cursor-pointer bg-white" onclick="window.togglePOSCartLineInc('${f.id}')" title="Alternar Impoconsumo 8%">${f.inc_rate>0?"Quitar INC":"+INC 8%"}</button>`:""].filter(Boolean).join(" "),X=n?`<span class="text-orange-500 font-bold">(IVA incl. ${f.iva_rate}%)</span> ${ue} ${ae}`:`<span>| IVA: ${f.iva_rate}%</span> ${ue} ${ae}`,G=l.operational.enable_discounts?`<div class="flex items-center gap-1.5 mt-1 text-[11px]">
           <span class="text-gray-500">Desc %:</span>
           <input type="number" min="0" max="100" class="form-input text-center font-bold text-gray-800" value="${f.manual_discount_pct??0}" onchange="window.updateCartItemDiscount('${f.id}', this.value)" style="background:#FFFFFF;color:#0D2137;border:1px solid #CBD5E1;height:28px;width:48px;padding:2px 4px;font-size:11px;border-radius:6px">
         </div>`:"",j=f.promo_name&&f.promo_name!=="Desc. Manual"?`<span class="badge text-[9px] mt-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded-md flex items-center gap-1 max-w-max font-bold"><i class="fas fa-tag"></i> ${f.promo_name} (-${window.fmt(w*f.qty)})</span>`:"";return`
      <div class="rounded-xl p-3 border flex justify-between items-center gap-3 transition-all" style="border-color:#E2E8F0;background:#FFFFFF;box-shadow:0 1px 2px rgba(13,33,55,0.04)">
        <div class="flex-grow">
          <h5 class="font-bold text-xs text-slate-900 line-clamp-1">${window.esc(f.name)}</h5>
          <div class="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5 flex-wrap">
            <span>Precio:</span> ${S} ${X}
            ${G}
            ${j}
            <span class="ml-auto font-bold text-slate-700">${window.fmt(O)}</span>
          </div>
        </div>
        <div class="flex items-center gap-1.5">
          <div class="flex items-center gap-0.5 border rounded-lg p-0.5" style="border-color:#CBD5E1;background:#F8FAFC">
            <button type="button" class="w-9 h-9 rounded-md flex items-center justify-center text-slate-800 hover:bg-slate-200/70 active:scale-95 transition-transform border-none bg-transparent cursor-pointer" onclick="window.updateCartQty('${f.id}', -1)" title="Disminuir cantidad"><i class="fas fa-minus text-xs"></i></button>
            <span class="text-xs text-slate-900 font-bold px-2 min-w-[24px] text-center">${window.fmtN(f.qty)}</span>
            <button type="button" class="w-9 h-9 rounded-md flex items-center justify-center text-slate-800 hover:bg-slate-200/70 active:scale-95 transition-transform border-none bg-transparent cursor-pointer" onclick="window.updateCartQty('${f.id}', 1)" title="Aumentar cantidad"><i class="fas fa-plus text-xs"></i></button>
          </div>
          <button type="button" class="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 active:scale-95 transition-all border-none bg-transparent cursor-pointer" onclick="window.removeCartItem('${f.id}')" title="Quitar producto"><i class="fas fa-times text-sm"></i></button>
        </div>
      </div>
    `}).join("");const s=ut(N,l,ie,re,ge);t=s.subtotal,a=s.ivaTotal+s.incTotal+s.bagTaxTotal+s.otherTaxTotal,o=s.totalLineSavings;const i=s.discountAmount,r=s.freightAmount,c=s.total,m=document.getElementById("pos-cart-sub"),u=document.getElementById("pos-cart-iva"),d=document.getElementById("pos-cart-total");m&&(m.textContent=window.fmt(t)),u&&(u.textContent=window.fmt(a));const p=document.getElementById("pos-cart-discount-row"),y=document.getElementById("pos-cart-discount-val");p&&y&&(i>0?(p.style.display="flex",y.textContent=`-${window.fmt(i)}`):p.style.display="none");const b=document.getElementById("pos-cart-promo-savings-row"),g=document.getElementById("pos-cart-promo-savings-val");b&&g&&(o>0?(b.style.display="flex",g.textContent=`-${window.fmt(o)}`):b.style.display="none");const x=document.getElementById("pos-cart-freight-row"),C=document.getElementById("pos-cart-freight-val");x&&C&&(r>0?(x.style.display="flex",C.textContent=`+${window.fmt(r)}`):x.style.display="none"),d&&(d.textContent=window.fmt(c)),ct()};window.posUpdateDiscountFreight=function(){const e=document.getElementById("pos-cart-discount-input"),t=document.getElementById("pos-cart-freight-input"),a=document.getElementById("pos-cart-discount-type");if(a&&(ie=a.value),e){const o=parseFloat(e.value);ie==="percent"?re=Number.isNaN(o)?0:Math.max(0,Math.min(100,o)):re=Number.isNaN(o)?0:Math.max(0,o)}if(t){const o=parseFloat(t.value);ge=Number.isNaN(o)?0:Math.max(0,o)}window.renderPOSCart()};window.updateCartItemPrice=function(e,t){const a=parseFloat(t);if(Number.isNaN(a)||a<0){window.showToast("Precio no válido","warning");return}const o=N.find(n=>n.id===e);o&&(o.sales_price=a,window.renderPOSCart())};window.openArqueoPOSModal=async function(){if(J)try{const e=await window.calculatePOSShiftTotals(J.id),t=e.cashSales,a=e.cashRecaudos,o=e.cashEgresos,n=e.bankRecaudos||0,s=e.bankEgresos||0,i=e.expectedCash,r=`
      <div class="space-y-5 text-sm" style="color:#374151">
        <div class="text-center p-4 rounded-xl mb-3" style="background:#F3F4F6">
          <span class="text-xs text-gray-500 block uppercase font-bold">Total Esperado en Efectivo Físico</span>
          <span class="text-2xl font-black text-blue-700">${window.fmt(i)}</span>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div><div class="text-xs text-gray-500">Base Efectivo Apertura</div><div class="font-bold text-gray-800">${window.fmt(J.cash_initial)}</div></div>
          <div><div class="text-xs text-gray-500">Ventas en Efectivo (+)</div><div class="font-bold text-gray-800">${window.fmt(t)}</div></div>
          <div><div class="text-xs text-gray-500">Recaudos en Efectivo (+)</div><div class="font-bold text-green-600">${window.fmt(a)}</div></div>
          <div><div class="text-xs text-gray-500">Egresos en Efectivo (-)</div><div class="font-bold text-red-600">${window.fmt(o)}</div></div>
        </div>

        <div class="p-3.5 rounded-xl space-y-2" style="background:#EFF6FF;border:1px solid #BFDBFE">
          <span class="text-[10px] text-blue-800 block uppercase font-bold tracking-wider">Movimientos por Banco (No afectan caja física)</span>
          <div class="grid grid-cols-2 gap-4 text-xs">
            <div><div class="text-gray-500">Recaudos por Transf. (+)</div><div class="font-bold text-blue-700">${window.fmt(n)}</div></div>
            <div><div class="text-gray-500">Egresos por Transf. (-)</div><div class="font-bold text-blue-700">${window.fmt(s)}</div></div>
          </div>
        </div>

        <div class="border-t pt-4 space-y-4" style="border-color:#E5E7EB">
          <div>
            <label class="form-label font-bold text-gray-700 mb-1.5 block">Efectivo Físico Contado en Cajón <span style="color:#EF4444">*</span></label>
            <div class="relative">
              <span class="absolute left-3 top-2.5 text-gray-400 font-bold">$</span>
              <input type="number" id="pos-close-actual" class="form-input w-full pl-8 font-black text-lg text-gray-900" min="0" step="50" value="${i}">
            </div>
            <p class="text-[10px] text-gray-400 mt-1">Digita el valor real de los billetes y monedas que tienes en la caja física.</p>
          </div>

          <div>
            <label class="form-label font-bold text-gray-700 mb-1.5 block">Notas y Observaciones de Cierre</label>
            <textarea id="pos-close-notes" class="form-input w-full text-gray-800" rows="3" placeholder="Ej: Faltante por entrega de vueltas, descuadre de sencillo, todo cuadra ok..."></textarea>
          </div>
        </div>
      </div>
    `;window.openModal("Cierre de Caja y Arqueo Diario",r,`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-danger" id="btn-pos-close-shift" onclick="window.closePOSShift()"><i class="fas fa-lock mr-1"></i> CERTIFICAR Y CERRAR TURNO</button>
    `,!1)}catch{window.showToast("Error al calcular arqueo","error")}};window.closePOSShift=async function(){var o,n;const e=document.getElementById("btn-pos-close-shift"),t=parseFloat(((o=document.getElementById("pos-close-actual"))==null?void 0:o.value)||"0"),a=((n=document.getElementById("pos-close-notes"))==null?void 0:n.value.trim())||"";if(Number.isNaN(t)||t<0){window.showToast("Digita una cantidad de efectivo físico válida.","warning");return}e&&(e.disabled=!0,e.textContent="Guardando cierre...");try{const s=await window.calculatePOSShiftTotals(J.id),i=s.cashSales,r=s.cashRecaudos,c=s.cashEgresos,m=s.bankRecaudos||0,u=s.bankEgresos||0,d=s.expectedCash;await window.pb.update("pos_shifts",J.id,{closed_at:window.nowStr(),cash_sales:i,cash_recaudos:r,cash_egresos:c,bank_recaudos:m,bank_egresos:u,cash_expected:d,cash_actual:t,status:"closed",notes:a});const p=t-d,y=J.id;J=null,Le();const b=Math.abs(p)<.01?'<span class="text-green-600 font-bold">Caja Cuadrada</span>':p>0?`<span class="text-orange-600 font-bold">Sobrante: ${window.fmt(p)}</span>`:`<span class="text-red-600 font-bold">Faltante: ${window.fmt(p)}</span>`,g=`
      <div class="space-y-4 text-center text-sm" style="color:#374151">
        <div class="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xl mx-auto mb-2">
          <i class="fas fa-check-double"></i>
        </div>
        <h4 class="font-extrabold text-base text-gray-900">¡Turno de Caja Cerrado con Éxito!</h4>
        <p class="text-xs text-gray-500">Se han guardado todos los datos contables y de arqueo del turno.</p>
        
        <div class="bg-gray-50 p-3.5 rounded-xl border max-w-sm mx-auto text-left space-y-1.5" style="border-color:#E2E8F0">
          <div class="flex justify-between"><span>Efectivo Esperado:</span><span class="font-bold">${window.fmt(d)}</span></div>
          <div class="flex justify-between"><span>Efectivo Contado:</span><span class="font-bold">${window.fmt(t)}</span></div>
          <div class="flex justify-between border-t pt-1.5 mt-1.5"><span>Diferencia:</span><span>${b}</span></div>
        </div>

        <div class="grid grid-cols-1 gap-2 max-w-xs mx-auto pt-3">
          <button class="btn btn-secondary justify-center text-xs py-2" onclick="window.printArqueoTicket('${y}')">
            <i class="fas fa-print mr-2"></i> Imprimir Tirilla de Arqueo
          </button>
          <button class="btn btn-primary justify-center text-xs py-2" onclick="window.printInformeDiarioTicket('${y}')">
            <i class="fas fa-file-invoice mr-2"></i> Imprimir Informe Diario POS
          </button>
        </div>
      </div>
    `;window.openModal("Cierre Contable Certificado",g,`
      <button class="btn btn-outline justify-center w-full text-xs" id="btn-finish-closing-wizard">Finalizar y Salir</button>
    `,!1),setTimeout(()=>{var C;(C=document.getElementById("btn-finish-closing-wizard"))==null||C.addEventListener("click",()=>{window.closeModal(),J=null;const P=document.getElementById("global-branch-selector");if(P&&(P.disabled=!1),typeof window.reloadTab=="function")window.reloadTab("pos");else{const f=document.getElementById("pos-main-container")||(window.getTabPane?window.getTabPane("pos"):null);f?window.renderPOS(f):window.renderShiftOpeningForm()}})},50)}catch(s){window.showToast(s.message||"Error al cerrar caja","error"),e&&(e.disabled=!1,e.textContent="CERTIFICAR Y CERRAR TURNO")}};window.printArqueoTicket=async function(e){var t,a,o,n,s,i;try{const r=await window.pb.get("pos_shifts",e,{expand:"user_id,pos_register_id"}),c=await window.pb.listAll("invoices",{filter:`pos_shift_id="${e}" && status="posted"`}),[m,u,d,p]=await Promise.all([window.API.getSetting("company_name").catch(()=>"GRAVY S.A.S"),window.API.getSetting("company_nit").catch(()=>"1130636393-2"),window.API.getSetting("company_address").catch(()=>""),window.API.getSetting("company_phone").catch(()=>"")]);let y=0,b=0,g=0,x=0;const C=c.length;c.forEach(E=>{const S=E.payable_total??E.total??0,R=E.payment_method;if(R==="EFECTIVO")y+=S;else if(R==="TRANSFERENCIA")b+=S;else if(R==="CREDITO")g+=S;else if(R==="MIXTO"&&E.payment_split)try{const D=typeof E.payment_split=="string"?JSON.parse(E.payment_split):E.payment_split;y+=D.EFECTIVO||0,b+=D.TRANSFERENCIA||0,g+=D.CREDITO||0}catch{x+=S}else x+=S});const P=y+b+g+x,f=window.open("","_blank");if(!f){window.showToast("Por favor permite ventanas emergentes.","warning");return}const w=r.cash_recaudos||0,v=r.cash_egresos||0,_=r.cash_initial+y+w-v,B=r.cash_actual-_,h=Math.abs(B)<.01?"CUADRADO":B>0?`SOBRANTE: ${window.fmt(B)}`:`FALTANTE: ${window.fmt(B)}`;let O=`
      <html>
      <head>
        <title>Arqueo POS - ${r.id}</title>
        <style>
          @page { size: 80mm auto; margin: 0; }
          body { font-family: monospace; font-size: 11px; margin: 2mm; color:#000; width: 62mm; line-height: 1.3; }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          .flex-between { display: flex; justify-content: space-between; }
          .hr { border-top: 1px dashed #000; margin: 5px 0; }
          .dbl-hr { border-top: 1.5px double #000; margin: 5px 0; }
        </style>
      </head>
      <body>
        <div class="center bold">${window.esc(m)}</div>
        <div class="center">NIT: ${window.esc(u)}</div>
        ${d?`<div class="center">${window.esc(d)}</div>`:""}
        ${p?`<div class="center">Teléfono: ${window.esc(p)}</div>`:""}
        <div class="dbl-hr"></div>
        <div class="center bold">ARQUEO Y CUADRE DE CAJA</div>
        <div class="dbl-hr"></div>
        <div><strong>Turno ID:</strong> ${r.id}</div>
        <div><strong>Cajero:</strong> ${window.esc(((a=(t=r.expand)==null?void 0:t.user_id)==null?void 0:a.name)||"—")}</div>
        <div><strong>Terminal:</strong> ${window.esc(((n=(o=r.expand)==null?void 0:o.pos_register_id)==null?void 0:n.name)||"—")} (${window.esc(((i=(s=r.expand)==null?void 0:s.pos_register_id)==null?void 0:i.terminal_key)||"—")})</div>
        <div><strong>Apertura:</strong> ${r.opened_at}</div>
        <div><strong>Cierre:</strong> ${r.closed_at||window.nowStr()}</div>
        <div class="dbl-hr"></div>
        <div class="center bold">RESUMEN DE EFECTIVO</div>
        <div class="hr"></div>
        <div class="flex-between"><span>Base Apertura:</span><span>${window.fmt(r.cash_initial)}</span></div>
        <div class="flex-between"><span>Ventas Efectivo:</span><span>${window.fmt(y)}</span></div>
        <div class="flex-between"><span>Recaudos Caja (+):</span><span>${window.fmt(w)}</span></div>
        <div class="flex-between"><span>Egresos Caja (-):</span><span>${window.fmt(v)}</span></div>
        <div class="hr"></div>
        <div class="flex-between bold"><span>Efectivo Esperado:</span><span>${window.fmt(_)}</span></div>
        <div class="flex-between bold"><span>Efectivo Real Contado:</span><span>${window.fmt(r.cash_actual)}</span></div>
        <div class="hr"></div>
        <div class="flex-between bold"><span>Diferencia:</span><span>${h}</span></div>
        <div class="dbl-hr"></div>
        <div class="center bold">OTROS MEDIOS DE PAGO</div>
        <div class="hr"></div>
        <div class="flex-between"><span>Ventas Transf. (Banco):</span><span>${window.fmt(b)}</span></div>
        <div class="flex-between"><span>Recaudos Transf. (+):</span><span>${window.fmt(r.bank_recaudos||0)}</span></div>
        <div class="flex-between"><span>Egresos Transf. (-):</span><span>${window.fmt(r.bank_egresos||0)}</span></div>
        <div class="flex-between"><span>Ventas a Crédito:</span><span>${window.fmt(g)}</span></div>
        ${x>0?`<div class="flex-between"><span>Otros Métodos:</span><span>${window.fmt(x)}</span></div>`:""}
        <div class="dbl-hr"></div>
        <div class="center bold">TOTAL DE VENTAS</div>
        <div class="hr"></div>
        <div class="flex-between"><span>No. Transacciones:</span><span>${C}</span></div>
        <div class="flex-between"><span>Efectivo:</span><span>${window.fmt(y)}</span></div>
        <div class="flex-between"><span>Transferencias:</span><span>${window.fmt(b)}</span></div>
        <div class="flex-between"><span>Crédito:</span><span>${window.fmt(g)}</span></div>
        ${x>0?`<div class="flex-between"><span>Otros:</span><span>${window.fmt(x)}</span></div>`:""}
        <div class="hr"></div>
        <div class="flex-between bold" style="font-size:13px"><span>TOTAL VENTAS:</span><span>${window.fmt(P)}</span></div>
        <div class="dbl-hr"></div>
        <div><strong>Observaciones:</strong></div>
        <div style="font-style:italic">${window.esc(r.notes||"Ninguna")}</div>
        <div class="dbl-hr" style="margin-top:25px"></div>
        <br>
        <div class="center">_______________________________</div>
        <div class="center">Firma Cajero</div>
        <br><br>
        <div class="center">_______________________________</div>
        <div class="center">Firma Auditor/Admin</div>
        <script>
          window.onload = function() { window.print(); setTimeout(function(){ window.close(); }, 500); }
        <\/script>
      </body>
      </html>
    `;f.document.write(O),f.document.close()}catch(r){window.showToast("Error al imprimir arqueo: "+r.message,"error")}};window.printInformeDiarioTicket=async function(e){var t,a,o,n,s,i,r,c,m,u;try{const d=await window.pb.get("pos_shifts",e,{expand:"user_id,pos_register_id"}),p=await window.pb.listAll("invoices",{filter:`pos_shift_id="${e}" && status="posted"`,sort:"number"}),[y,b,g,x,C]=await Promise.all([window.API.getSetting("company_name").catch(()=>"GRAVY S.A.S"),window.API.getSetting("company_nit").catch(()=>"1130636393-2"),window.API.getSetting("company_address").catch(()=>""),window.API.getSetting("company_phone").catch(()=>""),window.API.getSetting("company_city").catch(()=>"")]),P=p.map(T=>T.id),f=[];if(P.length>0)for(let T=0;T<P.length;T+=30){const V=P.slice(T,T+30).map(ce=>`invoice_id="${ce}"`).join(" || "),W=await window.pb.listAll("invoice_lines",{filter:V,expand:"product_id"});f.push(...W)}const w={};f.forEach(T=>{var ye,oe,Ee;const k=((Ee=(oe=(ye=T.expand)==null?void 0:ye.product_id)==null?void 0:oe.categoria)==null?void 0:Ee.trim())||"General",V=Number(T.iva_rate||0),W=Number(T.subtotal||0),ce=Number(T.iva_amount||0);w[k]||(w[k]={exento:0,gravado:{}}),V===0?w[k].exento+=W:(w[k].gravado[V]||(w[k].gravado[V]={base:0,iva:0}),w[k].gravado[V].base+=W,w[k].gravado[V].iva+=ce)});const v={};p.forEach(T=>{const k=String(T.notes||"").match(/\[POS_TAX_META:(.*?)\]/);if(k&&k[1])try{v[T.id]=JSON.parse(k[1])}catch{}});const _={};let B=0,h=0,O=0;f.forEach(T=>{const k=Number(T.iva_rate||0),V=Number(T.subtotal||0),W=Number(T.iva_amount||0);_[k]||(_[k]={base:0,iva:0}),_[k].base+=V,_[k].iva+=W,B+=Number(T.inc_amount||0),h+=Number(T.bag_tax_amount||0),O+=Number(T.other_tax_amount||0)}),B===0&&h===0&&O===0&&Object.values(v).forEach(T=>{B+=Number((T==null?void 0:T.incTotal)||0),h+=Number((T==null?void 0:T.bagTaxTotal)||0),O+=Number((T==null?void 0:T.otherTaxTotal)||0)});let E=0,S=0,R=0,D=0,ae=0,ue=0,X=0,G=0,j=0,q=0;p.forEach(T=>{const k=T.payable_total??T.total??0,V=T.payment_method;if(V==="EFECTIVO")E+=k,S++;else if(V==="TRANSFERENCIA")j+=k,q++;else if(V==="CREDITO")ae+=k,ue++;else if(V==="MIXTO"&&T.payment_split)try{const W=typeof T.payment_split=="string"?JSON.parse(T.payment_split):T.payment_split;W.EFECTIVO>0&&(E+=W.EFECTIVO),W.TRANSFERENCIA>0&&(j+=W.TRANSFERENCIA),W.CREDITO>0&&(ae+=W.CREDITO),q++}catch{j+=k,q++}else j+=k,q++});const L=p.length>0?p[0].number:"N/A",se=p.length>0?p[p.length-1].number:"N/A",$=p.reduce((T,k)=>T+(k.payable_total??k.total??0),0),I=window.open("","_blank");if(!I){window.showToast("Por favor permite ventanas emergentes.","warning");return}let M="";for(const T of Object.keys(w).sort()){const k=w[T];M+=`<div class="bold" style="margin-top:4px">- DEPT: ${T}</div>`,k.exento>0&&(M+=`<div class="flex-between" style="padding-left:8px"><span>* Exento:</span><span>${window.fmt(k.exento)}</span></div>`);for(const V of Object.keys(k.gravado).map(Number).sort((W,ce)=>W-ce)){const W=k.gravado[V];M+=`
          <div class="flex-between" style="padding-left:8px">
            <span>* Gravado ${V}%:</span>
            <span>Base: ${window.fmt(W.base)} | IVA: ${window.fmt(W.iva)}</span>
          </div>
        `}}let Z="";for(const T of Object.keys(_).map(Number).sort((k,V)=>k-V)){const k=_[T];Z+=`
        <div class="flex-between">
          <span>TARIFA ${T}%:</span>
          <span>Base: ${window.fmt(k.base)} | IVA: ${window.fmt(k.iva)}</span>
        </div>
      `}let Q=`
      <html>
      <head>
        <title>Informe Diario POS - ${d.id}</title>
        <style>
          @page { size: 80mm auto; margin: 0; }
          body { font-family: monospace; font-size: 11px; margin: 2mm; color:#000; width: 62mm; line-height: 1.3; }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          .flex-between { display: flex; justify-content: space-between; }
          .hr { border-top: 1px dashed #000; margin: 5px 0; }
          .dbl-hr { border-top: 1.5px double #000; margin: 5px 0; }
        </style>
      </head>
      <body>
        <div class="center bold">${window.esc(y)}</div>
        <div class="center">NIT: ${window.esc(b)}</div>
        ${g?`<div class="center">${window.esc(g)}</div>`:""}
        ${C?`<div class="center">Ciudad: ${window.esc(C)}</div>`:""}
        <div class="dbl-hr"></div>
        <div class="center bold">COMPROBANTE INFORME DIARIO DE VENTAS</div>
        <div class="center">(Resolución 000055 de 2016 - DIAN)</div>
        <div class="dbl-hr"></div>
        <div><strong>Fecha Informe:</strong> ${d.closed_at?d.closed_at.slice(0,10):new Date().toLocaleDateString()}</div>
        <div><strong>Cajero / Servidor:</strong> ${window.esc(((a=(t=d.expand)==null?void 0:t.user_id)==null?void 0:a.name)||"—")}</div>
        <div><strong>Máquina POS:</strong> ${window.esc(((n=(o=d.expand)==null?void 0:o.pos_register_id)==null?void 0:n.name)||"—")} (${window.esc(((i=(s=d.expand)==null?void 0:s.pos_register_id)==null?void 0:i.terminal_key)||"—")})</div>
        <div><strong>Ubicación:</strong> ${window.esc(g||"Establecimiento Principal")}</div>
        <div class="dbl-hr"></div>
        <div class="center bold">RANGO DE OPERACIONES</div>
        <div class="hr"></div>
        <div class="flex-between"><span>Transacción Inicial:</span><span>${L}</span></div>
        <div class="flex-between"><span>Transacción Final:</span><span>${se}</span></div>
        <div class="flex-between"><span>Total Transacciones:</span><span>${p.length}</span></div>
        <div class="dbl-hr"></div>
        <div class="center bold">AGRUPACIÓN POR DEPARTAMENTOS</div>
        <div class="hr"></div>
        ${M||'<div class="center">Sin ventas registradas</div>'}
        <div class="dbl-hr"></div>
        <div class="center bold">DESGLOSE DE IMPUESTOS Y TRIBUTOS</div>
        <div class="hr"></div>
        ${Z||'<div class="center">Sin IVA registrado</div>'}
        ${B>0?`<div class="flex-between"><span>INC (Impoconsumo):</span><span>${window.fmt(B)}</span></div>`:""}
        ${h>0?`<div class="flex-between"><span>Imp. Bolsas Plásticas:</span><span>${window.fmt(h)}</span></div>`:""}
        ${O>0?`<div class="flex-between"><span>ICUI / IBUA:</span><span>${window.fmt(O)}</span></div>`:""}
        <div class="dbl-hr"></div>
        <div class="center bold">TOTALIZACIÓN MEDIOS DE PAGO</div>
        <div class="hr"></div>
        <div class="flex-between"><span>Efectivo:</span><span>(${S}) ${window.fmt(E)}</span></div>
        <div class="flex-between"><span>Tarjetas (D/C):</span><span>(${D}) ${window.fmt(R)}</span></div>
        <div class="flex-between"><span>Ventas a Crédito:</span><span>(${ue}) ${window.fmt(ae)}</span></div>
        <div class="flex-between"><span>Vales/Bonos:</span><span>(${G}) ${window.fmt(X)}</span></div>
        <div class="flex-between"><span>Otros (Transf/Mixto):</span><span>(${q}) ${window.fmt(j)}</span></div>
        <div class="hr"></div>
        <div class="flex-between bold"><span>TOTAL REGISTRADO:</span><span>${window.fmt($)}</span></div>
        <div class="dbl-hr" style="margin-top:20px"></div>
        <div class="center">
          Inventario de Máquinas POS:<br>
          Serial: ${window.esc(((c=(r=d.expand)==null?void 0:r.pos_register_id)==null?void 0:c.id)||"S/N")} | Terminal: ${window.esc(((u=(m=d.expand)==null?void 0:m.pos_register_id)==null?void 0:u.terminal_key)||"POS-1")}<br>
          Ubicación: ${window.esc(g||"Sede Principal")}
        </div>
        <script>
          window.onload = function() { window.print(); setTimeout(function(){ window.close(); }, 500); }
        <\/script>
      </body>
      </html>
    `;I.document.write(Q),I.document.close()}catch(d){window.showToast("Error al imprimir informe diario: "+d.message,"error")}};let wt="POS";window.selectPosDocType=function(e){wt=e;const t=document.getElementById("btn-pos-doc-pos"),a=document.getElementById("btn-pos-doc-fe"),o=document.getElementById("pos-doc-type-hint"),n=document.getElementById("pos-fe-warning");if(e==="POS")t&&(t.className="btn btn-sm btn-primary text-xs py-1 px-3 font-bold"),a&&(a.className="btn btn-sm btn-outline text-xs py-1 px-3 font-bold text-gray-600"),o&&(o.textContent="Ticket POS (Doc. Equivalente)"),n&&(n.style.display="none");else{t&&(t.className="btn btn-sm btn-outline text-xs py-1 px-3 font-bold text-gray-600"),a&&(a.className="btn btn-sm btn-primary text-xs py-1 px-3 font-bold"),o&&(o.textContent="Factura Electrónica de Venta (FE)");const s=z.find(r=>r.id===Y),i=!s||s.doc_number==="222222222"||s.nit==="222222222"||(s.name||"").toLowerCase().includes("consumidor");n&&(n.style.display=i?"block":"none")}};window.openPOSPaymentModal=async function(){var f,w,v,_,B,h,O;if(!N.length){window.showToast("Agrega productos al carrito primero.","warning");return}wt="POS";let e=[],t=[];try{const[E,S]=await Promise.all([window.pb.listAll("third_parties",{filter:$t(["VENDEDOR","CAJERO"]),sort:"name"}),window.pb.listAll("bank_accounts",{filter:"active=true",sort:"name"})]);e=E,t=S}catch(E){console.warn("Fallo al obtener maestros en POS payment modal:",E)}const{subtotal:a,ivaTotal:o,incTotal:n,bagTaxTotal:s,otherTaxTotal:i,discountAmount:r,freightAmount:c,total:m}=ut(N,l,ie,re,ge),d=Number(((f=l==null?void 0:l.special)==null?void 0:f.uvt_value)||49799)*5,p=((w=l==null?void 0:l.special)==null?void 0:w.uvt5_policy)==="force_fe"&&m>d;m>d&&window.showToast(p?`Normativa DIAN (> 5 UVT / ${window.fmt(d)}): Se ha cambiado automáticamente a Factura Electrónica.`:`Aviso DIAN: Esta venta supera 5 UVT (${window.fmt(d)}). Si el cliente requiere deducción de costos/gastos o factura electrónica, cambia a FE.`,"warning",7e3);const y=!!((v=l==null?void 0:l.special)!=null&&v.prices_include_iva);let b=[];if((_=l==null?void 0:l.operational)!=null&&_.enable_withholdings)try{if(((B=l==null?void 0:l.operational)==null?void 0:B.inherit_sales_tax_rules)!==!1){const E=await window.API.getSetting("sales_settings_v2");if(E){const S=JSON.parse(E);Array.isArray((h=S==null?void 0:S.accounting)==null?void 0:h.withholding_rules)&&(b=S.accounting.withholding_rules)}}else Array.isArray((O=l==null?void 0:l.accounting)==null?void 0:O.withholding_rules)&&(b=l.accounting.withholding_rules)}catch{}window.__posActiveRetRules=b;let g=`Base: ${window.fmt(a)}`;r>0&&(g+=` - Desc: ${window.fmt(r)}`),o>0&&(g+=` + IVA: ${window.fmt(o)}`),n>0&&(g+=` + INC: ${window.fmt(n)}`),s>0&&(g+=` + Bolsas: ${window.fmt(s)}`),i>0&&(g+=` + Otros Imp: ${window.fmt(i)}`),c>0&&(g+=` + Flete: ${window.fmt(c)}`);const x=y?`<span class="text-[10px] text-orange-600 font-bold"><i class="fas fa-circle-info mr-1"></i>Precios con IVA incluido — ${g}</span>`:`<span class="text-[10px] text-gray-400">${g}</span>`,C=`
    <div class="space-y-5 text-sm" style="color:#374151">
      <div class="text-center p-4 rounded-xl" style="background:#EEF2F6">
        <span class="text-xs text-gray-500 uppercase font-black block">Total a Recaudar</span>
        <span class="text-3xl font-extrabold text-blue-700" id="pos-pay-tot" data-val="${m}">${window.fmt(m)}</span>
        <div class="mt-1">${x}</div>
      </div>

      <!-- Selector de Tipo de Documento Fiscal -->
      <div class="p-3 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between">
        <div>
          <span class="text-xs font-bold text-gray-800 block">Comprobante Fiscal</span>
          <span class="text-[10px] text-gray-500" id="pos-doc-type-hint">Ticket POS (Doc. Equivalente)</span>
        </div>
        <div class="flex gap-1" id="pos-doc-type-toggle">
          <button type="button" class="btn btn-sm btn-primary text-xs py-1 px-3 font-bold" id="btn-pos-doc-pos" onclick="window.selectPosDocType('POS')">
            <i class="fas fa-receipt mr-1"></i> Ticket POS
          </button>
          <button type="button" class="btn btn-sm btn-outline text-xs py-1 px-3 font-bold text-gray-600" id="btn-pos-doc-fe" onclick="window.selectPosDocType('FE')">
            <i class="fas fa-file-invoice mr-1"></i> Factura Electrónica
          </button>
        </div>
      </div>
      <div id="pos-fe-warning" style="display:none;" class="p-2.5 rounded-lg border border-amber-200 bg-amber-50 text-amber-900 text-xs">
        <i class="fas fa-circle-exclamation mr-1 text-amber-700"></i> Recuerda verificar que el cliente seleccionado tenga NIT/Cédula y correo electrónico para emisión electrónica DIAN.
      </div>

      <div class="form-group mb-2">
        <label class="form-label font-bold text-gray-700 mb-1 block">Vendedor Asignado</label>
        <select id="pos-pay-seller" class="form-input w-full">
          <option value="">— Seleccionar Vendedor —</option>
          ${e.map(E=>`<option value="${window.esc(E.id)}"${Pe===E.id?" selected":""}>${window.esc(E.name)}</option>`).join("")}
        </select>
      </div>

      <div class="grid grid-cols-4 gap-2" id="pos-pay-methods-grid">
        <button type="button" class="btn btn-outline py-2.5 px-1 flex flex-col items-center gap-1 active text-xs" data-pos-method="EFECTIVO" onclick="window.selectPosPayMethod('EFECTIVO')">
          <i class="fas fa-money-bill-wave text-lg text-emerald-600"></i><span class="font-bold">Efectivo</span>
        </button>
        <button type="button" class="btn btn-outline py-2.5 px-1 flex flex-col items-center gap-1 text-xs" data-pos-method="TRANSFERENCIA" onclick="window.selectPosPayMethod('TRANSFERENCIA')">
          <i class="fas fa-credit-card text-lg text-blue-600"></i><span class="font-bold">Transfer.</span>
        </button>
        <button type="button" class="btn btn-outline py-2.5 px-1 flex flex-col items-center gap-1 text-xs" data-pos-method="CREDITO" onclick="window.selectPosPayMethod('CREDITO')">
          <i class="fas fa-calendar-days text-lg text-orange-600"></i><span class="font-bold">Crédito</span>
        </button>
        <button type="button" class="btn btn-outline py-2.5 px-1 flex flex-col items-center gap-1 text-xs" data-pos-method="MIXTO" onclick="window.selectPosPayMethod('MIXTO')">
          <i class="fas fa-layer-group text-lg text-violet-600"></i><span class="font-bold">Mixto</span>
        </button>
      </div>

      <!-- Sección Transferencia / Banco Destino (Visible solo si método es TRANSFERENCIA) -->
      <div id="pos-pay-transfer-sec" class="space-y-4 border-t pt-4" style="border-color:#E5E7EB; display:none">
        <div>
          <label class="form-label font-bold text-gray-700 mb-1.5 block">Cuenta Bancaria Destino <span style="color:#EF4444">*</span></label>
          <select id="pos-pay-bank-account" class="form-input w-full">
            ${t.map(E=>`<option value="${window.esc(E.id)}">${window.esc(E.bank)} — ${window.esc(E.number)} (${window.esc(E.name)})</option>`).join("")}
          </select>
          <p class="text-[10px] text-gray-400 mt-1">Selecciona la cuenta destino donde el cliente transfirió el dinero.</p>
        </div>
      </div>

      <!-- Sección Efectivo -->
      <div id="pos-pay-cash-sec" class="space-y-4 border-t pt-4" style="border-color:#E5E7EB">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="form-label font-bold text-gray-700 mb-1.5 block">Efectivo Recibido</label>
            <input type="number" id="pos-received-cash" class="form-input w-full font-black text-xl text-emerald-800" min="${m}" step="50" value="${m}" oninput="window.posCalcChange()">
          </div>
          <div>
            <label class="form-label font-bold text-gray-500 mb-1.5 block">Vueltas (Cambio)</label>
            <div class="text-2xl font-black text-emerald-600 pt-2" id="pos-val-change">$ 0</div>
          </div>
        </div>

        <div>
          <label class="text-[10px] text-gray-500 font-bold uppercase block mb-1">Denominaciones rápidas</label>
          <div class="flex gap-2 flex-wrap" id="pos-quick-bills-wrap">
            <!-- Cargados por JS -->
          </div>
        </div>
      </div>

      <!-- Sección Pago Mixto -->
      <div id="pos-pay-mixed-sec" class="space-y-4 border-t pt-4" style="border-color:#E5E7EB; display:none">
        <p class="text-xs text-gray-500 font-bold mb-2">Distribuye el total entre las formas de pago:</p>
        <div class="space-y-3">
          <div class="grid grid-cols-12 gap-3 items-center">
            <div class="col-span-4 font-bold text-emerald-600"><i class="fas fa-money-bill-wave mr-1"></i> Efectivo</div>
            <div class="col-span-8">
              <input type="number" id="pos-mixed-efectivo" class="form-input w-full text-right font-bold text-emerald-800" min="0" value="${m}" oninput="window.posMixedCalc()">
            </div>
          </div>
          <div class="grid grid-cols-12 gap-3 items-center">
            <div class="col-span-4 font-bold text-blue-600"><i class="fas fa-credit-card mr-1"></i> Transferencia</div>
            <div class="col-span-8">
              <input type="number" id="pos-mixed-transferencia" class="form-input w-full text-right font-bold text-blue-800" min="0" value="0" oninput="window.posMixedCalc()">
            </div>
          </div>
          <div class="grid grid-cols-12 gap-3 items-center" id="pos-mixed-bank-row" style="display:none">
            <div class="col-span-4 text-xs font-bold text-blue-500">Banco Destino <span style="color:#EF4444">*</span></div>
            <div class="col-span-8">
              <select id="pos-mixed-bank-account" class="form-input w-full text-xs" style="height:34px">
                ${t.map(E=>`<option value="${window.esc(E.id)}">${window.esc(E.bank)} — ${window.esc(E.number)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="grid grid-cols-12 gap-3 items-center">
            <div class="col-span-4 font-bold text-orange-600"><i class="fas fa-calendar-days mr-1"></i> Crédito</div>
            <div class="col-span-8">
              <input type="number" id="pos-mixed-credito" class="form-input w-full text-right font-bold text-orange-800" min="0" value="0" oninput="window.posMixedCalc()">
            </div>
          </div>
        </div>

        <div class="border-t pt-3 flex justify-between items-center text-xs font-bold" style="border-color:#E5E7EB">
          <span>Total asignado:</span>
          <span id="pos-mixed-assigned-val" class="text-emerald-600 font-extrabold text-sm">$ 0</span>
        </div>
        <div class="flex justify-between items-center text-xs font-bold text-gray-500" id="pos-mixed-status-row" style="display:none">
          <span>Falta asignar:</span>
          <span id="pos-mixed-status-val" class="font-extrabold text-sm">$ 0</span>
        </div>

        <div class="grid grid-cols-12 gap-3 items-center border-t pt-3" style="border-color:#E5E7EB">
          <div class="col-span-4 text-xs font-bold text-gray-700">Efectivo Recibido</div>
          <div class="col-span-4">
            <input type="number" id="pos-mixed-received" class="form-input w-full text-right font-bold text-emerald-800 text-xs py-1" min="0" value="${m}" oninput="window.posMixedCalc()">
          </div>
          <div class="col-span-4 text-right">
            <span class="text-[9px] text-gray-400 block font-bold uppercase">Vueltas</span>
            <span id="pos-mixed-change" class="font-extrabold text-emerald-600 text-sm">$ 0</span>
          </div>
        </div>
      </div>
    </div>
  `;window.openModal("Checkout y Recaudo POS",C,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-pos-pay-confirm" onclick="window.confirmPOSPayment()"><i class="fas fa-circle-check mr-1"></i> CONFIRMAR E IMPRIMIR</button>
  `,!1),window.selectPosPayMethod("EFECTIVO"),setTimeout(()=>{const E=document.getElementById("pos-received-cash");E&&(E.focus(),E.select(),E.onkeydown=S=>{if(S.key==="Enter"){S.preventDefault();const R=document.getElementById("btn-pos-pay-confirm");R&&!R.disabled&&typeof window.confirmPOSPayment=="function"&&window.confirmPOSPayment()}})},150)};let Fe="EFECTIVO";window.selectPosPayMethod=function(e){var s;Fe=e,document.querySelectorAll("#pos-pay-methods-grid button").forEach(i=>{const r=i.getAttribute("data-pos-method")===e;i.classList.toggle("active",r),i.style.borderColor=r?"#7C3AED":"#E5E7EB",i.style.background=r?"#F5F3FF":"#fff"});const a=document.getElementById("pos-pay-cash-sec"),o=document.getElementById("pos-pay-mixed-sec"),n=document.getElementById("pos-pay-transfer-sec");if(a&&(a.style.display=e==="EFECTIVO"?"block":"none"),o&&(o.style.display=e==="MIXTO"?"block":"none"),n&&(n.style.display=e==="TRANSFERENCIA"?"block":"none"),e==="EFECTIVO"){window.loadQuickBills(),window.posCalcChange();const i=document.getElementById("btn-pos-pay-confirm");i&&(i.disabled=!1)}else if(e==="MIXTO"){const i=document.getElementById("pos-mixed-efectivo"),r=document.getElementById("pos-mixed-transferencia"),c=document.getElementById("pos-mixed-credito"),m=document.getElementById("pos-mixed-received"),u=parseFloat(((s=document.getElementById("pos-pay-tot"))==null?void 0:s.getAttribute("data-val"))||"0");i&&(i.value=String(u)),r&&(r.value="0"),c&&(c.value="0"),m&&(m.value=String(u)),window.posMixedCalc(),setTimeout(()=>{i&&(i.focus(),i.select()),m&&(m.onkeydown=d=>{if(d.key==="Enter"){d.preventDefault();const p=document.getElementById("btn-pos-pay-confirm");p&&!p.disabled&&typeof window.confirmPOSPayment=="function"&&window.confirmPOSPayment()}})},150)}else{const i=document.getElementById("btn-pos-pay-confirm");i&&(i.disabled=!1)}};window.loadQuickBills=function(){var n;const e=parseFloat(((n=document.getElementById("pos-pay-tot"))==null?void 0:n.getAttribute("data-val"))||"0"),t=document.getElementById("pos-quick-bills-wrap");if(!t)return;const o=[1e3,2e3,5e3,1e4,2e4,5e4,1e5].filter(s=>s>=e).slice(0,4);o.includes(e)||o.unshift(e),t.innerHTML=o.map(s=>`
    <button type="button" class="btn btn-outline py-2 px-3 font-bold text-xs" onclick="window.setPosReceivedCash(${s})">${s===e?"EXACTO":window.fmt(s)}</button>
  `).join("")};window.setPosReceivedCash=function(e){const t=document.getElementById("pos-received-cash");t&&(t.value=String(e),window.posCalcChange())};window.posCalcChange=function(){var n,s;const e=parseFloat(((n=document.getElementById("pos-pay-tot"))==null?void 0:n.getAttribute("data-val"))||"0"),t=parseFloat(((s=document.getElementById("pos-received-cash"))==null?void 0:s.value)||"0")||0,a=Math.max(0,t-e),o=document.getElementById("pos-val-change");o&&(o.textContent=window.fmt(a))};window.posMixedCalc=function(){var b,g,x,C,P;const e=parseFloat(((b=document.getElementById("pos-pay-tot"))==null?void 0:b.getAttribute("data-val"))||"0"),t=parseFloat(((g=document.getElementById("pos-mixed-efectivo"))==null?void 0:g.value)||"0")||0,a=parseFloat(((x=document.getElementById("pos-mixed-transferencia"))==null?void 0:x.value)||"0")||0,o=parseFloat(((C=document.getElementById("pos-mixed-credito"))==null?void 0:C.value)||"0")||0,n=t+a+o,s=e-n,i=document.getElementById("pos-mixed-bank-row");i&&(i.style.display=a>0?"grid":"none");const r=document.getElementById("pos-mixed-assigned-val"),c=document.getElementById("pos-mixed-status-row"),m=document.getElementById("pos-mixed-status-val"),u=document.getElementById("btn-pos-pay-confirm");if(r&&(r.textContent=window.fmt(n)),t<0||a<0||o<0){r&&(r.className="text-red-500 font-extrabold text-sm"),u&&(u.disabled=!0);return}if(Math.abs(s)<.01)r&&(r.className="text-emerald-600 font-extrabold text-sm",r.innerHTML=`${window.fmt(n)} <i class="fas fa-circle-check"></i>`),c&&(c.style.display="none"),u&&(u.disabled=!1);else{if(r&&(r.className="text-red-500 font-extrabold text-sm"),c){c.style.display="flex";const f=s>0?"Falta asignar:":"Excedente:";c.firstElementChild.textContent=f,m&&(m.textContent=window.fmt(Math.abs(s)),m.className=s>0?"text-red-500 font-extrabold text-sm":"text-orange-500 font-extrabold text-sm")}u&&(u.disabled=!0)}const d=parseFloat(((P=document.getElementById("pos-mixed-received"))==null?void 0:P.value)||"0")||0,p=Math.max(0,d-t),y=document.getElementById("pos-mixed-change");y&&(y.textContent=window.fmt(p))};let pt=!1,ot=null;window.confirmPOSPayment=async function(){var t,a,o,n,s,i,r,c,m;if(pt)return;pt=!0;const e=document.getElementById("btn-pos-pay-confirm");e&&(e.disabled=!0,e.textContent="Validando...");try{const u=parseFloat(((t=document.getElementById("pos-pay-tot"))==null?void 0:t.getAttribute("data-val"))||"0"),d=((a=document.getElementById("pos-pay-seller"))==null?void 0:a.value)||null;let p=0,y=0,b=null,g=null;if(Fe==="EFECTIVO"){if(p=parseFloat(((o=document.getElementById("pos-received-cash"))==null?void 0:o.value)||"0")||0,p<u-.01){window.showToast("El dinero recibido no puede ser inferior al total a pagar.","warning");return}y=p-u}else if(Fe==="TRANSFERENCIA"){if(g=((n=document.getElementById("pos-pay-bank-account"))==null?void 0:n.value)||null,!g){window.showToast("Por favor selecciona la cuenta bancaria destino.","warning");return}}else if(Fe==="MIXTO"){const $=parseFloat(((s=document.getElementById("pos-mixed-efectivo"))==null?void 0:s.value)||"0")||0,I=parseFloat(((i=document.getElementById("pos-mixed-transferencia"))==null?void 0:i.value)||"0")||0,M=parseFloat(((r=document.getElementById("pos-mixed-credito"))==null?void 0:r.value)||"0")||0;if($<0||I<0||M<0){window.showToast("Los montos de pago mixto no pueden ser negativos.","warning");return}if(Math.abs(u-($+I+M))>.01){window.showToast("La asignación de valores no coincide con el total.","warning");return}if(p=parseFloat(((c=document.getElementById("pos-mixed-received"))==null?void 0:c.value)||"0")||0,p<$-.01){window.showToast("El efectivo recibido no puede ser inferior a la porción en efectivo asignada.","warning");return}if(y=p-$,I>0&&(g=((m=document.getElementById("pos-mixed-bank-account"))==null?void 0:m.value)||null,!g)){window.showToast("Por favor selecciona la cuenta bancaria para la porción de transferencia.","warning");return}b=JSON.stringify({EFECTIVO:$,TRANSFERENCIA:I,CREDITO:M})}e&&(e.disabled=!0,e.textContent="Emitiendo ticket contable...");const x="AUTO",C=N.map($=>{const I=$.discount_amount||0,M=$.sales_price-I,Z=nt($.sales_price,$.iva_rate,l),Q=nt(M,$.iva_rate,l,{incRate:$.inc_rate||0,bagTaxPerUnit:$.bag_tax_per_unit||0,otherTaxRate:$.other_tax_rate||0}),T=Math.round($.qty*Q.base*100)/100,k=Math.round($.qty*Q.ivaAmount*100)/100,V=Math.round($.qty*Q.incAmount*100)/100,W=Math.round($.qty*Q.bagTaxAmount*100)/100,ce=Math.round($.qty*Q.otherTaxAmount*100)/100,ye=Z.base-Q.base;return{product_id:$.is_bag_tax?null:$.id,description:$.is_bag_tax?$.name:void 0,qty:$.qty,unit_price:Math.round(Z.base*100)/100,iva_rate:$.iva_rate,iva_amount:k,inc_rate:$.inc_rate||0,inc_amount:V,bag_tax_per_unit:$.bag_tax_per_unit||0,bag_tax_amount:W,other_tax_rate:$.other_tax_rate||0,other_tax_amount:ce,subtotal:T,total:Math.round((T+k+V+W+ce)*100)/100,discount_pct:$.discount_pct||0,discount_rate:Math.round(ye*100)/100}}),{subtotal:P,ivaTotal:f,incTotal:w,bagTaxTotal:v,otherTaxTotal:_,discountAmount:B,freightAmount:h}=ut(N,l,ie,re,ge);let O=0,E=0;if(d)try{const $=await window.API.getSetting("commission_settings_v1");if(($?JSON.parse($):{method:"dinamico"}).method==="historico"){const M=await window.pb.listAll("commission_rules",{filter:"active=true",sort:"priority,name"}),Z=Q=>Math.round((Number(Q||0)+Number.EPSILON)*100)/100;if(C.length>0)for(const Q of C){const T=M.find(k=>k.seller_id===d&&k.product_id===Q.product_id)||M.find(k=>!k.seller_id&&k.product_id===Q.product_id)||M.find(k=>k.seller_id===d&&k.type==="total_sale")||M.find(k=>!k.seller_id&&k.type==="total_sale");T&&(E+=Number(T.rate||0)/100*Number(Q.subtotal||0))}else{const Q=M.find(T=>T.seller_id===d&&T.type==="total_sale")||M.find(T=>!T.seller_id&&T.type==="total_sale");Q&&(E=Number(Q.rate||0)/100*Number(P||0))}E=Z(E),O=P>0?Z(E/P*100):0}}catch($){console.warn("Fallo al pre-calcular comisión histórica en POS:",$)}let S="1",R="10",D=window.todayStr();if(Fe==="CREDITO"){S="2",R="30";let $=30;if(Y&&typeof z<"u"&&Array.isArray(z)){const M=z.find(Z=>Z.id===Y);M&&Number(M.payment_days)>0&&($=Number(M.payment_days))}const I=new Date;I.setDate(I.getDate()+$),D=I.toISOString().slice(0,10)}else if(Fe==="TRANSFERENCIA")S="1",R="47";else if(Fe==="MIXTO")try{const $=JSON.parse(b||"{}");if(Number($.CREDITO||0)>0&&Number($.EFECTIVO||0)===0&&Number($.TRANSFERENCIA||0)===0){S="2",R="30";let I=30;if(Y&&typeof z<"u"&&Array.isArray(z)){const Z=z.find(Q=>Q.id===Y);Z&&Number(Z.payment_days)>0&&(I=Number(Z.payment_days))}const M=new Date;M.setDate(M.getDate()+I),D=M.toISOString().slice(0,10)}else Number($.TRANSFERENCIA||0)>Number($.EFECTIVO||0)&&(R="47")}catch{}const ae=wt==="FE";if(ae){const $=z.find(Z=>Z.id===Y),I=String(($==null?void 0:$.doc_number)||($==null?void 0:$.nit)||"").replace(/[^0-9]/g,"");if(!$||I==="222222222"||I==="222222222222"||($.name||"").toLowerCase().includes("consumidor")){window.showToast("Para emitir Factura Electrónica debes asignar un cliente con NIT o Cédula válido, no Consumidor Final.","warning"),e&&(e.disabled=!1,e.textContent="CONFIRMAR E IMPRIMIR");return}if(!$.email||!String($.email).includes("@")){window.showToast("El cliente seleccionado no tiene correo electrónico válido para recibir la Factura Electrónica.","warning"),e&&(e.disabled=!1,e.textContent="CONFIRMAR E IMPRIMIR");return}}const ue={incTotal:w,bagTaxTotal:v,otherTaxTotal:_,lines:C.map(($,I)=>({idx:I,incRate:$.inc_rate||0,incAmount:$.inc_amount||0,bagTaxPerUnit:$.bag_tax_per_unit||0,bagTaxAmount:$.bag_tax_amount||0,otherTaxRate:$.other_tax_rate||0,otherTaxAmount:$.other_tax_amount||0})).filter($=>$.incAmount>0||$.bagTaxAmount>0||$.otherTaxAmount>0)},X=w>0||v>0||_>0,G=ae?`Factura Electrónica emitida en POS turno #${J.id.slice(-5)}`:`Venta POS turno #${J.id.slice(-5)}`,j=X?`${G} [POS_TAX_META:${JSON.stringify(ue)}]`:G,q={number:x,customer_id:Y,warehouse_id:be,seller_id:d,commission_rate:O,commission_amount:E,date:window.todayStr(),due_date:D,notes:j,payment_method:Fe,payment_form:S,payment_dian_code:R,ret_total:0,subtotal:P,iva_total:f,total:Math.max(0,Math.round((P-B+f+w+v+_+h)*100)/100),payable_total:Math.max(0,Math.round((P-B+f+w+v+_+h)*100)/100),status:"draft",pos_shift_id:J.id,branch_id:J.branch_id||null,discount_amount:B,freight_amount:h,payment_split:b,bank_account_id:g,sales_order_id:_e,is_electronic:ae};let L=null;ot&&(L=await window.pb.get("invoices",ot).catch(()=>null)),L||(L=await window.API.createInvoice(q,C),ot=L.id),await window.API.postInvoice(L.id),ot=null,window.showToast("Venta procesada y contabilizada","success"),window.closeModal(),N=[],_e=null,Pe=null;const se=document.getElementById("pos-loaded-order-banner");se&&(se.style.display="none"),window.renderPOSCart(),window.showThermalTicketReceipt(L.id,p,y)}catch(u){window.showToast(u.message||"Error al procesar cobro","error")}finally{pt=!1,e&&(e.disabled=!1,e.textContent="CONFIRMAR E IMPRIMIR")}};function Dt(e){let t=0;for(let i=0;i<e.length;i++)t=(t<<5)-t+e.charCodeAt(i),t|=0;let a=t;const o=()=>(a=a*1664525+1013904223|0,Math.abs(a)%16),n="0123456789abcdef";let s="";for(let i=0;i<96;i++)s+=n[o()];return s}function It(e,t,a,o,n){const s=e!=null&&e.cufe&&String(e.cufe).trim().length>=32?String(e.cufe).trim():"",i=s&&t?s:o?Dt(a):"",r=n?'<div class="dbl-hr"></div>':"<div>================================</div>",c=n?'class="center" ':"";if(i){const m=e!=null&&e.sent_at?String(e.sent_at).replace(" ","T").slice(0,19):"";return`
      ${r}
      <div ${c}style="text-align:center;margin-top:8px">
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent("https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey="+i)}" style="display:inline-block;width:120px;height:120px;" alt="QR DIAN"/>
      </div>
      <div ${c}style="word-break:break-all;text-align:center;margin-top:4px;line-height:1.1">
        <strong>CUDE:</strong><br>${i}
      </div>
      ${m?`<div ${c}style="text-align:center;margin-top:3px;font-size:10px">Fecha de certificación: ${m}</div>`:""}
    `}return`
    ${r}
    <div ${c}style="word-break:break-word;text-align:center;margin-top:6px;line-height:1.2;${n?"":"color:#475569"}">
      <strong>CUFE / CUDE:</strong><br>(Pendiente de emisión DIAN — Sin validez electrónica)
    </div>
  `}window.showThermalTicketReceipt=async function(e,t,a){var o,n,s,i,r,c,m,u,d,p,y,b,g,x,C,P,f,w,v,_,B,h,O,E,S,R,D,ae,ue,X,G,j,q,L,se,$;try{l||(l=await rt());const I=await window.pb.get("invoices",e,{expand:"customer_id,warehouse_id,tx_id,tx_id.tx_type_id,pos_shift_id,pos_shift_id.user_id,pos_shift_id.pos_register_id"}),M=await window.API.getInvoiceLines(e),[Z,Q,T,k,V,W,ce,ye]=await Promise.all([window.API.getSetting("company_name").catch(()=>"GRAVY S.A.S"),window.API.getSetting("company_nit").catch(()=>"1130636393-2"),window.API.getSetting("company_address").catch(()=>""),window.API.getSetting("company_phone").catch(()=>""),window.API.getSetting("company_email").catch(()=>""),window.API.getSetting("company_city").catch(()=>""),window.API.getSetting("company_country").catch(()=>""),window.API.getSetting("company_logo").catch(()=>"")]);let oe=null;if(I.tx_id)try{const A=await window.pb.list("einvoice_docs",{filter:`tx_id="${I.tx_id}"`,perPage:1});A.items.length&&(oe=A.items[0])}catch(A){console.log("No einvoice doc found or error querying",A)}let Ee="";I.number&&I.number.includes("-")&&(Ee=I.number.split("-")[0].trim().toUpperCase());let me="POS";I.number&&(I.number.startsWith("FE")||I.number.startsWith("FV")||I.number.startsWith("NC")||I.number.startsWith("ND"))?I.number.startsWith("FE")||I.number.startsWith("FV")?me="FV":I.number.startsWith("NC")?me="NC":I.number.startsWith("ND")&&(me="ND"):I.pos_shift_id||(me="FV");const Se=oe&&oe.status==="aceptada",F=me==="FV"||me==="POS"?"FACTURA ELECTRÓNICA DE VENTA":((o=l==null?void 0:l.special)==null?void 0:o.ticket_title)||"FACTURA ELECTRÓNICA DE VENTA",K=window.esc(F).replace(/\n/g,"<br>");let le=((s=(n=I.expand)==null?void 0:n.customer_id)==null?void 0:s.name)||"Consumidor Final",ee=((r=(i=I.expand)==null?void 0:i.customer_id)==null?void 0:r.doc_number)||((m=(c=I.expand)==null?void 0:c.customer_id)==null?void 0:m.nit)||"222222222222";ee==="222222222"&&(ee="222222222222");const pe=((y=(p=(d=(u=I.expand)==null?void 0:u.tx_id)==null?void 0:d.expand)==null?void 0:p.tx_type_id)==null?void 0:y.name)||"DOCUMENTO EQUIVALENTE DE VENTA",ve=((C=(x=(g=(b=I.expand)==null?void 0:b.tx_id)==null?void 0:g.expand)==null?void 0:x.tx_type_id)==null?void 0:C.description)||"";let fe="";try{const A=((f=(P=I.expand)==null?void 0:P.pos_shift_id)==null?void 0:f.pos_register_id)||"";let U=`document_type="${me}" && active=true`,ne=[];if(A&&me==="POS"&&(ne=await window.pb.listAll("dian_resolutions",{filter:`${U} && pos_register_id="${window.pb.escapeFilterValue(A)}"`})),!ne.length){let de=`${U}`;me==="POS"&&(de+=' && pos_register_id=""'),Ee&&(de+=` && prefix="${window.pb.escapeFilterValue(Ee)}"`),ne=await window.pb.listAll("dian_resolutions",{filter:de})}ne.length||(ne=await window.pb.listAll("dian_resolutions",{filter:`document_type="${me}" && active=true`}));let te=null;if(ne.length){const de=I.number.split("-"),Ie=parseInt(de[de.length-1],10)||0;te=ne.find($e=>Ie>=$e.number_from&&Ie<=$e.number_to),te||(te=ne.find($e=>$e.active)||ne[0])}if(te){const de=te.resolution_date?te.resolution_date.slice(0,10):"—",Ie=te.expiration_date?te.expiration_date.slice(0,10):"—",$e=te.prefix?te.prefix+" ":"",xe=te.document_type==="FV"?"Autorización Numeración Facturación":"Autorización Numeración Facturación POS";let Ze="";if(te.resolution_date&&te.expiration_date)try{const et=new Date(de),We=new Date(Ie),Je=(We.getFullYear()-et.getFullYear())*12+(We.getMonth()-et.getMonth());Je>0&&(Ze=` - ${Je} meses`)}catch{}fe=`
          <div class="text-center" style="margin-top:4px;line-height:1.2">
            ${xe} No. ${te.resolution_number}<br>
            Vigente desde ${de} hasta ${Ie}${Ze}<br>
            Numeración: AUTORIZADA<br>
            Prefijo ${$e}del ${te.number_from} al ${te.number_to}
          </div>
        `}}catch(A){console.warn("Error resolviendo resolución DIAN para ticket:",A)}let we=null;const je=String(I.notes||"").match(/\[POS_TAX_META:(.*?)\]/);if(je&&je[1])try{we=JSON.parse(je[1])}catch{}const Ve={};we&&Array.isArray(we.lines)&&we.lines.forEach(A=>{Ve[Number(A.idx)]=A});const ke={},Ae={};let Ue=0,Oe=0,Be=0;M.forEach((A,U)=>{const ne=Ve[U]||{},te=Number(A.iva_rate||0),de=Number(A.inc_rate||ne.incRate||0),Ie=Number(A.inc_amount||ne.incAmount||0),$e=Number(A.bag_tax_amount||ne.bagTaxAmount||0),xe=Number(A.other_tax_amount||ne.otherTaxAmount||0);$e>0?(Ue+=Number(A.qty||1),Oe+=$e):Ie>0||de>0||(ke[te]||(ke[te]={base:0,tax:0}),ke[te].base+=Number(A.subtotal||0),ke[te].tax+=Number(A.iva_amount||0)),(Ie>0||de>0)&&(Ae[de]||(Ae[de]={base:0,tax:0}),Ae[de].base+=Number(A.subtotal||0),Ae[de].tax+=Ie),xe>0&&(Be+=xe)});const ze=!!((w=l==null?void 0:l.special)!=null&&w.prices_include_iva);let Te=0;for(const A of M){const U=Number(A.qty||0)*Number(A.unit_price||0)-Number(A.subtotal||0);U>0&&(ze?Te+=U*(1+(A.iva_rate||0)/100):Te+=U)}Te=Math.round(Te*100)/100;let Ne=`
      <div>--------------------------------</div>
      <div style="font-weight:bold;text-align:center">DESGLOSE DE IMPUESTOS Y TRIBUTOS</div>
      <div style="display:flex;justify-content:space-between;font-weight:bold">
        <span style="width:34%">Tributo</span>
        <span style="width:33%;text-align:right">Base</span>
        <span style="width:33%;text-align:right">Valor</span>
      </div>
    `;for(const A of Object.keys(ke).map(Number).sort((U,ne)=>U-ne)){const U=ke[A],ne=A===0?"Vta Exc (0%)":`Vta ${A}%`;Ne+=`
        <div style="display:flex;justify-content:space-between">
          <span style="width:34%">${ne}</span>
          <span style="width:33%;text-align:right">${window.fmt(U.base)}</span>
          <span style="width:33%;text-align:right">${window.fmt(U.tax)}</span>
        </div>
      `}for(const A of Object.keys(Ae).map(Number).sort((U,ne)=>U-ne)){const U=Ae[A];Ne+=`
        <div style="display:flex;justify-content:space-between">
          <span style="width:34%">INC ${A}%</span>
          <span style="width:33%;text-align:right">${window.fmt(U.base)}</span>
          <span style="width:33%;text-align:right">${window.fmt(U.tax)}</span>
        </div>
      `}Oe>0&&(Ne+=`
        <div style="display:flex;justify-content:space-between">
          <span style="width:34%">INC Bolsas (${Ue})</span>
          <span style="width:33%;text-align:right">$ 0</span>
          <span style="width:33%;text-align:right">${window.fmt(Oe)}</span>
        </div>
      `),Be>0&&(Ne+=`
        <div style="display:flex;justify-content:space-between">
          <span style="width:34%">ICUI/IBUA</span>
          <span style="width:33%;text-align:right">—</span>
          <span style="width:33%;text-align:right">${window.fmt(Be)}</span>
        </div>
      `);const Ye=((v=l==null?void 0:l.special)==null?void 0:v.enable_dian_button)===!1,Xe=It(oe,Se,e,Ye,!1);let Ge="";if(I.payment_method==="MIXTO"&&I.payment_split)try{const A=typeof I.payment_split=="string"?JSON.parse(I.payment_split):I.payment_split;Ge=Object.keys(A).map(U=>A[U]>0?`<div style="display:flex;justify-content:space-between;padding-left:10px"><span>- ${U}:</span><span>${window.fmt(A[U])}</span></div>`:"").join("")}catch{}let qe="";const Qe=oe&&oe.status==="en_validacion";Qe?qe=`
        <div class="p-3 mb-3 rounded-xl border text-amber-900 bg-amber-50 border-amber-200 text-xs flex items-start justify-between gap-3">
          <div>
            <div class="font-bold flex items-center gap-1.5 mb-1 text-amber-900">
              <i class="fas fa-clock text-sm"></i> En validación ante la DIAN
            </div>
            <p class="font-medium">${window.esc(oe.dian_response||"El documento está siendo validado. Consulta su estado antes de reintentar.")}</p>
          </div>
          <button type="button" class="btn btn-sm btn-outline flex-shrink-0 text-xs" onclick="window.checkPosDianStatus('${e}', ${t}, ${a})">
            <i class="fas fa-rotate mr-1"></i> Consultar Estado
          </button>
        </div>
      `:oe&&(oe.status==="rechazada"||oe.dian_response&&oe.dian_response.toLowerCase().includes("error"))&&(qe=`
        <div class="p-3 mb-3 rounded-xl border text-red-800 bg-red-50 border-red-200 text-xs flex items-start justify-between gap-3">
          <div>
            <div class="font-bold flex items-center gap-1.5 mb-1 text-red-900">
              <i class="fas fa-circle-exclamation text-sm"></i> Rechazado por la DIAN / Error de Emisión
            </div>
            <p class="font-medium">${window.esc(oe.dian_response||"Error desconocido al emitir a la DIAN.")}</p>
          </div>
          <button type="button" class="btn btn-sm btn-outline flex-shrink-0 text-xs" onclick="window.emitPosToDian('${e}', ${t}, ${a})">
            <i class="fas fa-paper-plane mr-1"></i> Reintentar
          </button>
        </div>
      `);const Ke=`
      <div class="space-y-4" style="color:#222">
        ${qe}
        <p class="text-xs text-center text-gray-500">A continuación puedes previsualizar e imprimir la tirilla térmica legal de venta de 80mm.</p>
        
        <div id="pos-thermal-tirilla" class="mx-auto p-5 border shadow-inner font-mono text-[11px] leading-tight text-black max-w-[280px]" style="background:#fffff8;border-color:#e2e8f0;box-shadow:inset 0 0 10px rgba(0,0,0,0.05)">
          ${((_=l==null?void 0:l.special)==null?void 0:_.print_logo)!==!1&&ye?`
            <div class="text-center" style="margin-bottom:8px">
              <img src="data:image/png;base64,${ye}" style="max-height:130px; max-width:250px; display:inline-block; object-fit:contain;" />
            </div>
          `:""}
          <div class="text-center" style="font-weight:bold">${window.esc(Z)}</div>
          <div class="text-center">NIT: ${window.esc(Q)}</div>
          <div class="text-center" style="font-size:10px">${window.esc(((B=l==null?void 0:l.special)==null?void 0:B.tax_regime_label)||"Responsable de IVA")}</div>
          ${T?`<div class="text-center">${window.esc(T)}</div>`:""}
          ${k?`<div class="text-center">Teléfono: ${window.esc(k)}</div>`:""}
          <div class="text-center">================================</div>
          <div class="text-center" style="font-weight:bold;line-height:1.2">${K}</div>
          <div class="text-center" style="font-weight:bold">${I.number}</div>
          <div>================================</div>
          <div>Fecha Emisión: ${window.fmtDate(I.date)} ${((oe==null?void 0:oe.sent_at)||I.created||"").slice(11,16)||window.nowStr().slice(11,16)} | ${I.payment_form==="2"||I.payment_method==="CREDITO"?"CRÉDITO":"CONTADO"}</div>
          <div>Caja: ${window.esc(((S=(E=(O=(h=I.expand)==null?void 0:h.pos_shift_id)==null?void 0:O.expand)==null?void 0:E.pos_register_id)==null?void 0:S.name)||"Principal")} | Turno: ${window.esc(((D=(R=I.expand)==null?void 0:R.pos_shift_id)==null?void 0:D.shift_number)||(I.pos_shift_id?String(I.pos_shift_id).slice(-6).toUpperCase():"—"))}</div>
          <div>Cajero: ${window.esc(((G=(X=(ue=(ae=I.expand)==null?void 0:ae.pos_shift_id)==null?void 0:ue.expand)==null?void 0:X.user_id)==null?void 0:G.name)||((j=window.pb.currentUser)==null?void 0:j.name)||"Cajero POS")}</div>
          <div>Cliente: ${window.esc(le)}</div>
          <div>NIT/C.C: ${ee}</div>
          <div>================================</div>
          <div style="font-weight:bold;display:flex;justify-content:space-between"><span>REG DETALLE</span><span>TOTAL</span></div>
          <div>--------------------------------</div>
          ${M.map((A,U)=>{var We,Je,gt,yt,vt,xt;const ne=Ve[U]||{},te=Number(A.inc_rate||ne.incRate||0),de=Number(A.bag_tax_amount||ne.bagTaxAmount||0),Ie=ze?Math.round(A.unit_price*(1+(A.iva_rate||0)/100)*100)/100:A.unit_price,$e=de>0?`Bolsa Nominal: ${window.fmt(de)}`:te>0?`INC: ${te}%`:`IVA: ${A.iva_rate??0}%`,xe=String(((Je=(We=A.expand)==null?void 0:We.product_id)==null?void 0:Je.unit)||"94").toUpperCase(),Ze=xe==="94"||xe==="EA"||xe==="UND"?"UN":xe==="KGM"||xe==="KG"?"kg":xe==="GRM"||xe==="GR"?"gr":xe;return`
              <div style="margin-bottom:4px">
                <div style="font-weight:bold">${String(U+1).padStart(3,"0")} ${window.esc(((yt=(gt=A.expand)==null?void 0:gt.product_id)==null?void 0:yt.name)||A.description)}</div>
                <div style="color:#000;">Cód: ${window.esc(((xt=(vt=A.expand)==null?void 0:vt.product_id)==null?void 0:xt.code)||"—")} | ${$e}</div>
                <div style="display:flex;justify-content:space-between">
                  <span>${window.fmtN(A.qty)} ${Ze} x ${window.fmt(Ie)}${A.discount_pct>0?` (Desc. ${A.discount_pct}%)`:""}</span>
                  <span>${window.fmt(A.total)}</span>
                </div>
              </div>
            `}).join("")}
          <div>--------------------------------</div>
          ${Te>0?`<div style="display:flex;justify-content:space-between"><span>Subtotal Bruto:</span><span>${window.fmt((I.subtotal||0)+Te)}</span></div><div style="display:flex;justify-content:space-between;color:#10b981"><span>Dscto Promoción:</span><span>-${window.fmt(Te)}</span></div>`:""}
          <div style="display:flex;justify-content:space-between"><span>TOTAL SIN IVA:</span><span>${window.fmt(I.subtotal||0)}</span></div>
          ${I.discount_amount>0?`<div style="display:flex;justify-content:space-between;color:#dc2626"><span>Descuento Gral:</span><span>-${window.fmt(I.discount_amount)}</span></div>`:""}
          ${I.freight_amount>0?`<div style="display:flex;justify-content:space-between;color:#059669"><span>Flete:</span><span>+${window.fmt(I.freight_amount)}</span></div>`:""}
          <div style="display:flex;justify-content:space-between"><span>IVA:</span><span>${window.fmt(I.iva_total||0)}</span></div>
          ${(we==null?void 0:we.incTotal)>0?`<div style="display:flex;justify-content:space-between"><span>IMPOCONSUMO:</span><span>${window.fmt(we.incTotal)}</span></div>`:""}
          ${Oe>0?`<div style="display:flex;justify-content:space-between"><span>Imp. Bolsas:</span><span>${window.fmt(Oe)}</span></div>`:""}
          ${Be>0?`<div style="display:flex;justify-content:space-between"><span>ICUI / IBUA:</span><span>${window.fmt(Be)}</span></div>`:""}
          ${I.ret_total>0?`<div style="display:flex;justify-content:space-between;color:#dc2626"><span>Retenciones:</span><span>-${window.fmt(I.ret_total)}</span></div>`:""}
          <div style="display:flex;justify-content:space-between;font-weight:bold;"><span>TOTAL:</span><span>${window.fmt(I.payable_total??I.total??0)}</span></div>
          <div style="display:flex;justify-content:space-between;font-size:10px;color:#333"><span>Total Registros:</span><span>${String(M.length).padStart(4,"0")}</span></div>
          <div style="display:flex;justify-content:space-between;font-size:10px;color:#333"><span>Total Cantidades:</span><span>${M.reduce((A,U)=>A+Number(U.qty||0),0).toFixed(3)}</span></div>
          ${Ne}
          <div>================================</div>
          <div style="display:flex;justify-content:space-between"><span>Forma Pago:</span><span>${I.payment_form==="2"||I.payment_method==="CREDITO"?`Crédito (Vence ${I.due_date||I.date})`:"Contado"}</span></div>
          <div style="display:flex;justify-content:space-between"><span>Medio Pago:</span><span>${I.payment_dian_code||"10"} ${I.payment_method}</span></div>
          ${Ge}
          ${I.payment_method==="EFECTIVO"||I.payment_method==="MIXTO"&&t>0?`
            <div style="display:flex;justify-content:space-between"><span>Recibido:</span><span>${window.fmt(t)}</span></div>
            <div style="display:flex;justify-content:space-between;font-weight:bold"><span>Vueltas:</span><span>${window.fmt(a)}</span></div>
          `:""}
          <div>================================</div>
          ${pe&&!pe.toLowerCase().includes("factura de venta pos")?`
            <div class="text-center" style="font-weight:bold">${pe}</div>
          `:""}
          ${ve?`<div class="text-center">${ve}</div>`:""}
          ${fe}
          <div class="text-center" style="margin-top:6px">
            Software: ${window.esc(((q=l==null?void 0:l.special)==null?void 0:q.software_manufacturer_name)||"GRAVY POS")}<br>
            Fabricante: ${window.esc(((L=l==null?void 0:l.special)==null?void 0:L.software_manufacturer_company)||"JULIAN ESPINOSA ARRUBLA")} (NIT ${window.esc(((se=l==null?void 0:l.special)==null?void 0:se.software_manufacturer_nit)||"1130636393-2")})<br>
            Proveedor Tecnológico (Software Propio): ${window.esc(Z)} NIT ${window.esc(Q)}
          </div>
          ${Xe}
        </div>
      </div>
    `;let De=`
      <button class="btn btn-outline" onclick="closeModal(); window.renderPOSCart(); window.loadPosProductsWithStock();">Nueva Venta</button>
    `;!Se&&(($=l==null?void 0:l.special)==null?void 0:$.enable_dian_button)!==!1&&(Qe?De+=`
          <button id="btn-pos-dian-status" class="btn btn-secondary" onclick="window.checkPosDianStatus('${e}', ${t}, ${a})"><i class="fas fa-rotate mr-1"></i> Consultar Estado DIAN</button>
        `:De+=`
          <button id="btn-pos-emit-dian" class="btn btn-secondary" onclick="window.emitPosToDian('${e}', ${t}, ${a})"><i class="fas fa-paper-plane mr-1"></i> Emitir a DIAN</button>
        `),De+=`
      <button class="btn btn-primary" onclick="window.printThermalReceipt('${e}', ${t}, ${a})"><i class="fas fa-print"></i> Imprimir Tirilla</button>
    `,window.openModal("Tirilla de Venta Emitida",Ke,De,!1)}catch{window.showToast("Error al generar tirilla","error")}};window.checkPosDianStatus=async function(e,t=0,a=0){var n;const o=document.getElementById("btn-pos-dian-status");o&&(o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Consultando...');try{const s=await window.pb.get("invoices",e);if(!s.tx_id){window.showToast("Esta venta no tiene transacción contable asociada.","warning");return}const i=await window.pb.send("/api/dian/check-status",{method:"POST",body:JSON.stringify({txId:s.tx_id}),headers:{"Content-Type":"application/json"}});i&&i.success?(window.showToast(`Estado DIAN actualizado: ${i.status||"Procesado"}`,i.status==="aceptada"?"success":"info"),window.closeModal(),window.showThermalTicketReceipt(e,t,a)):window.showToast((i==null?void 0:i.dianResponse)||(i==null?void 0:i.message)||"Aún en validación ante la DIAN.","warning")}catch(s){window.showToast(((n=s==null?void 0:s.response)==null?void 0:n.message)||(s==null?void 0:s.message)||"Error consultando estado DIAN","error")}finally{o&&(o.disabled=!1,o.innerHTML='<i class="fas fa-rotate mr-1"></i> Consultar Estado DIAN')}};window.emitPosToDian=async function(e,t=0,a=0){try{const o=await window.pb.get("invoices",e),n=o.tx_id;if(!n){window.showToast("Esta venta no tiene transacción contable asociada.","warning");return}window.confirmDialog("Emitir Factura POS a la DIAN",`¿Deseas firmar digitalmente y emitir el tiquete POS <strong>${o.number}</strong> a la DIAN como factura electrónica?`,async()=>{var i;const s=document.getElementById("btn-pos-emit-dian");s&&(s.disabled=!0,s.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Emitiendo...');try{window.showToast("Generando y emitiendo XML POS a DIAN...","info");const r=await window.pb.send("/api/dian/emit",{method:"POST",body:JSON.stringify({txId:n}),headers:{"Content-Type":"application/json"}});r&&r.pendingValidation?(window.showToast(r.dianResponse||"Documento en validación DIAN. Consulta su estado en unos segundos.","warning"),window.closeModal(),window.showThermalTicketReceipt(e,t,a)):r&&r.success?(window.showToast(`Tiquete POS ${o.number} emitido correctamente a la DIAN. Estado: ${r.status}. ${r.simulated?"(MODO SIMULADO)":""}`,"success"),window.closeModal(),window.showThermalTicketReceipt(e,t,a)):window.showToast(`Error al emitir: ${r.dianResponse||"Respuesta desconocida"}`,"error")}catch(r){const c=((i=r.response)==null?void 0:i.message)||r.message||"Error en comunicación";window.showToast(c,"error")}finally{s&&(s.disabled=!1,s.innerHTML='<i class="fas fa-paper-plane mr-1"></i> Emitir a DIAN')}})}catch(o){window.showToast("Error al cargar datos del tiquete: "+o.message,"error")}};window.printThermalReceipt=async function(e,t,a){var o,n,s,i,r,c,m,u,d,p,y,b,g,x,C,P,f,w,v,_,B;try{l||(l=await rt());const h=await window.pb.get("invoices",e,{expand:"customer_id,warehouse_id,tx_id,tx_id.tx_type_id,pos_shift_id,pos_shift_id.user_id,pos_shift_id.pos_register_id"}),O=await window.API.getInvoiceLines(e),[E,S,R,D,ae,ue,X,G]=await Promise.all([window.API.getSetting("company_name").catch(()=>"GRAVY S.A.S"),window.API.getSetting("company_nit").catch(()=>"1130636393-2"),window.API.getSetting("company_address").catch(()=>""),window.API.getSetting("company_phone").catch(()=>""),window.API.getSetting("company_email").catch(()=>""),window.API.getSetting("company_city").catch(()=>""),window.API.getSetting("company_country").catch(()=>""),window.API.getSetting("company_logo").catch(()=>"")]);let j=null;if(h.tx_id)try{const F=await window.pb.list("einvoice_docs",{filter:`tx_id="${h.tx_id}"`,perPage:1});F.items.length&&(j=F.items[0])}catch(F){console.log("No einvoice doc found or error querying",F)}let q="";h.number&&h.number.includes("-")&&(q=h.number.split("-")[0].trim().toUpperCase());let L="POS";h.number&&(h.number.startsWith("FE")||h.number.startsWith("FV")||h.number.startsWith("NC")||h.number.startsWith("ND"))?h.number.startsWith("FE")||h.number.startsWith("FV")?L="FV":h.number.startsWith("NC")?L="NC":h.number.startsWith("ND")&&(L="ND"):h.pos_shift_id||(L="FV");const se=j&&j.status==="aceptada",$=L==="FV"||L==="POS"?"FACTURA ELECTRÓNICA DE VENTA":((o=l==null?void 0:l.special)==null?void 0:o.ticket_title)||"FACTURA ELECTRÓNICA DE VENTA",I=window.esc($).replace(/\n/g,"<br>");let M=((s=(n=h.expand)==null?void 0:n.customer_id)==null?void 0:s.name)||"Consumidor Final",Z=((r=(i=h.expand)==null?void 0:i.customer_id)==null?void 0:r.doc_number)||((m=(c=h.expand)==null?void 0:c.customer_id)==null?void 0:m.nit)||"222222222222";Z==="222222222"&&(Z="222222222222");const Q=((y=(p=(d=(u=h.expand)==null?void 0:u.tx_id)==null?void 0:d.expand)==null?void 0:p.tx_type_id)==null?void 0:y.name)||"DOCUMENTO EQUIVALENTE DE VENTA",T=((C=(x=(g=(b=h.expand)==null?void 0:b.tx_id)==null?void 0:g.expand)==null?void 0:x.tx_type_id)==null?void 0:C.description)||"";let k="";try{const F=((f=(P=h.expand)==null?void 0:P.pos_shift_id)==null?void 0:f.pos_register_id)||"";let K=`document_type="${L}" && active=true`,le=[];if(F&&L==="POS"&&(le=await window.pb.listAll("dian_resolutions",{filter:`${K} && pos_register_id="${window.pb.escapeFilterValue(F)}"`})),!le.length){let pe=`${K}`;L==="POS"&&(pe+=' && pos_register_id=""'),q&&(pe+=` && prefix="${window.pb.escapeFilterValue(q)}"`),le=await window.pb.listAll("dian_resolutions",{filter:pe})}le.length||(le=await window.pb.listAll("dian_resolutions",{filter:`document_type="${L}" && active=true`}));let ee=null;if(le.length){const pe=h.number.split("-"),ve=parseInt(pe[pe.length-1],10)||0;ee=le.find(fe=>ve>=fe.number_from&&ve<=fe.number_to),ee||(ee=le.find(fe=>fe.active)||le[0])}if(ee){const pe=ee.resolution_date?ee.resolution_date.slice(0,10):"—",ve=ee.expiration_date?ee.expiration_date.slice(0,10):"—",fe=ee.prefix?ee.prefix+" ":"";k=`
          <div class="center" style="margin-top:4px;line-height:1.2">
            ${ee.document_type==="FV"?"Resolución Facturación Electrónica":"Autorización Facturación POS"} No. ${ee.resolution_number}<br>
            Fecha Res: ${pe} | Vigencia hasta: ${ve}<br>
            Rango: ${fe}${ee.number_from} al ${fe}${ee.number_to}
          </div>
        `}}catch(F){console.warn("Error resolviendo resolución DIAN para ticket impreso:",F)}const V={};for(const F of O){const K=Number(F.iva_rate||0);V[K]||(V[K]={base:0,tax:0}),V[K].base+=Number(F.subtotal||0),V[K].tax+=Number(F.iva_amount||0)}const W=!!((w=l==null?void 0:l.special)!=null&&w.prices_include_iva);let ce=0;for(const F of O){const K=Number(F.qty||0)*Number(F.unit_price||0)-Number(F.subtotal||0);K>0&&(W?ce+=K*(1+(F.iva_rate||0)/100):ce+=K)}ce=Math.round(ce*100)/100;let ye=`
      <div class="hr"></div>
      <div class="center bold">DESGLOSE DE IMPUESTOS (IVA)</div>
      <div class="flex-between bold">
        <span>Tarifa</span>
        <span>Base</span>
        <span>Impuesto</span>
      </div>
    `;for(const F of Object.keys(V).map(Number).sort((K,le)=>K-le)){const K=V[F];ye+=`
        <div class="flex-between">
          <span>IVA ${F}%</span>
          <span>${window.fmt(K.base)}</span>
          <span>${window.fmt(K.tax)}</span>
        </div>
      `}const oe=((v=l==null?void 0:l.special)==null?void 0:v.enable_dian_button)===!1,Ee=It(j,se,e,oe,!0);let me="";if(h.payment_method==="MIXTO"&&h.payment_split)try{const F=typeof h.payment_split=="string"?JSON.parse(h.payment_split):h.payment_split;me=Object.keys(F).map(K=>F[K]>0?`<div class="flex-between" style="padding-left:10px"><span>- ${K}:</span><span>${window.fmt(F[K])}</span></div>`:"").join("")}catch{}const Se=window.open("","_blank");if(!Se){window.showToast("Por favor permite ventanas emergentes.","warning");return}Se.document.write(`
      <html>
      <head>
        <title>Tirilla POS — ${h.number}</title>
        <style>
          @page { size: 80mm auto; margin: 0; }
          body { font-family: monospace; font-size: 11px; margin: 2mm; color:#000; width: 62mm; line-height: 1.3; }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          .flex-between { display: flex; justify-content: space-between; }
          .hr { border-top: 1px dashed #000; margin: 5px 0; }
          .dbl-hr { border-top: 1.5px double #000; margin: 5px 0; }
          .total-row { font-weight: bold; }
        </style>
      </head>
      <body>
        ${((_=l==null?void 0:l.special)==null?void 0:_.print_logo)!==!1&&G?`
          <div class="center" style="margin-bottom:8px">
            <img src="data:image/png;base64,${G}" style="max-height:130px; max-width:250px; display:inline-block; object-fit:contain;" />
          </div>
        `:""}
        <div class="center bold">${window.esc(E)}</div>
        <div class="center">NIT: ${window.esc(S)}</div>
        ${R?`<div class="center">${window.esc(R)}</div>`:""}
        ${D?`<div class="center">Teléfono: ${window.esc(D)}</div>`:""}
        <div class="dbl-hr"></div>
        <div class="center bold">${I}</div>
        <div class="center bold">${h.number}</div>
        <div class="dbl-hr"></div>
        <div>Fecha: ${window.fmtDate(h.date)} ${window.nowStr().slice(11,16)}</div>
        <div>Cajero: ${window.esc((B=window.pb.currentUser)==null?void 0:B.name)}</div>
        <div>Cliente: ${window.esc(M)}</div>
        <div>NIT/C.C: ${Z}</div>
        <div class="dbl-hr"></div>
        <div class="flex-between bold"><span>DETALLE</span><span>TOTAL</span></div>
        <div class="hr"></div>
        ${O.map(F=>{var le,ee,pe,ve,fe,we;const K=W?Math.round(F.unit_price*(1+(F.iva_rate||0)/100)*100)/100:F.unit_price;return`
            <div style="margin-bottom:3px">
              <div class="bold">${window.esc(((ee=(le=F.expand)==null?void 0:le.product_id)==null?void 0:ee.name)||F.description)}</div>
              <div style="color:#000;">Cód: ${window.esc(((ve=(pe=F.expand)==null?void 0:pe.product_id)==null?void 0:ve.code)||"—")} | IVA: ${F.iva_rate??0}%</div>
              <div class="flex-between">
                <span>${window.fmtN(F.qty)} ${window.esc(((we=(fe=F.expand)==null?void 0:fe.product_id)==null?void 0:we.unit)||"Und")} x ${window.fmt(K)}${F.discount_pct>0?` (Desc. ${F.discount_pct}%)`:""}</span>
                <span>${window.fmt(F.total)}</span>
              </div>
            </div>
          `}).join("")}
        <div class="hr"></div>
        <div class="flex-between"><span>Subtotal:</span><span>${window.fmt(h.subtotal||0)}</span></div>
        ${ce>0?`<div class="flex-between" style="color:#10b981"><span>Ahorro Promos:</span><span>-${window.fmt(ce)}</span></div>`:""}
        ${h.discount_amount>0?`<div class="flex-between" style="color:#dc2626"><span>Descuento Gral:</span><span>-${window.fmt(h.discount_amount)}</span></div>`:""}
        ${h.freight_amount>0?`<div class="flex-between" style="color:#059669"><span>Flete:</span><span>+${window.fmt(h.freight_amount)}</span></div>`:""}
        <div class="flex-between"><span>IVA:</span><span>${window.fmt(h.iva_total||0)}</span></div>
        <div class="flex-between total-row"><span>TOTAL:</span><span>${window.fmt(h.payable_total??h.total??0)}</span></div>
        ${ye}
        <div class="dbl-hr"></div>
        <div class="flex-between"><span>Método Pago:</span><span>${h.payment_method}</span></div>
        ${me}
        ${h.payment_method==="EFECTIVO"||h.payment_method==="MIXTO"&&t>0?`
          <div class="flex-between"><span>Recibido:</span><span>${window.fmt(t)}</span></div>
          <div class="flex-between bold"><span>Vueltas:</span><span>${window.fmt(a)}</span></div>
        `:""}
        <div class="dbl-hr"></div>
        ${Q&&!Q.toLowerCase().includes("factura de venta pos")?`
          <div class="center bold">${Q}</div>
        `:""}
        ${T?`<div class="center">${T}</div>`:""}
        ${k}
        <div class="center" style="margin-top:6px">
          Software: GRAVY POS | Fabricante: ${window.esc(E)} (NIT ${window.esc(S)})
        </div>
        ${Ee}
        <script>
          window.onload = function() { window.print(); setTimeout(function(){ window.close(); }, 500); }
        <\/script>
      </body>
      </html>
    `),Se.document.close()}catch{window.showToast("Error al imprimir tirilla","error")}};window.renderPOS=Bt;function bt(e){if(!e||!/^\d+$/.test(e))return"";const t=[0,3,7,13,17,19,23,29,37,41,43,47,53,59,67,71];let a=0;const o=e.length;for(let s=0;s<o;s++){const i=parseInt(e.charAt(o-1-s),10);a+=i*t[s+1]}const n=a%11;return n>1?String(11-n):String(n)}window.posQcOnPersonTypeChange=function(e){const t=document.getElementById("pos-qc-natural-names"),a=document.getElementById("pos-qc-juridica-name"),o=document.getElementById("pos-qc-doc-type");e==="JURIDICA"?(t&&(t.style.display="none"),a&&(a.style.display="block"),o&&(o.value="NIT")):(t&&(t.style.display="grid"),a&&(a.style.display="none"),o&&(o.value="CC")),window.posQcRecalcDv()};window.posQcRecalcDv=function(){const e=document.getElementById("pos-qc-doc-num"),t=document.getElementById("pos-qc-dv");if(!e||!t)return;const a=e.value.replace(/\D/g,"");t.value=bt(a)};window.posQcOnDocInput=function(){const e=document.getElementById("pos-qc-doc-num"),t=document.getElementById("pos-qc-dup-warn"),a=document.getElementById("pos-qc-dup-name");if(!e)return;window.posQcRecalcDv();const o=e.value.trim();if(window.__posQcExistingCustomer=null,o&&o.length>=5&&Array.isArray(z)){const n=z.find(s=>s.doc_number===o||s.nit===o||s.doc_number===o.replace(/\D/g,"")||s.nit===o.replace(/\D/g,""));if(n){window.__posQcExistingCustomer=n,t&&(t.style.display="flex"),a&&(a.textContent=`${n.name} (${n.doc_number||n.nit||""})`);return}}t&&(t.style.display="none")};window.posQcSelectExisting=function(){const e=window.__posQcExistingCustomer;e&&(window.selectPosCustomer(e.id,`${e.doc_number||e.nit||""} - ${e.name}`),window.closeModal(),window.showToast(`Cliente ${e.name} seleccionado en la venta.`,"info"),setTimeout(()=>{const t=document.getElementById("pos-search-product");t&&t.focus()},150))};window.posQcOpenFullForm=function(){window.closeModal(),typeof window.openTerceroForm=="function"&&window.openTerceroForm(null,async e=>{try{z=await window.API.getTerceros({type:"CLIENTE"}),Y=e.id;const a=document.getElementById("pos-cart-customer"),o=document.getElementById("pos-cart-customer-search");if(a&&o){a.value=e.id;const n=e.doc_number||e.nit||"";o.value=n?`${n} - ${e.name}`:e.name}window.showToast("Cliente creado y seleccionado en la venta.","success")}catch(t){window.showToast("Error al recargar clientes: "+t.message,"error")}})};window.posQcSaveCustomer=async function(){if(window.__posQcExistingCustomer){window.posQcSelectExisting();return}const e=document.querySelector('input[name="pos-qc-ptype"]:checked'),a=(e?e.value:"NATURAL")==="NATURAL",o=document.getElementById("pos-qc-doc-type"),n=o?o.value:"CC",s=document.getElementById("pos-qc-doc-num"),i=s?s.value.trim():"",r=document.getElementById("pos-qc-dv"),c=r?r.value.trim():bt(i)||"";if(!i){window.showToast("Ingresa el número de identificación del cliente.","warning"),s==null||s.focus();return}let m="",u="",d="";if(a){const v=document.getElementById("pos-qc-first-name"),_=document.getElementById("pos-qc-last-name");if(m=v?v.value.trim():"",u=_?_.value.trim():"",!m){window.showToast("Ingresa el nombre del cliente.","warning"),v==null||v.focus();return}d=[m,u].filter(Boolean).join(" ")}else{const v=document.getElementById("pos-qc-biz-name"),_=v?v.value.trim():"";if(!_){window.showToast("Ingresa la razón social de la empresa.","warning"),v==null||v.focus();return}d=_}const p=document.getElementById("pos-qc-email"),y=p?p.value.trim():"",b=document.getElementById("pos-qc-phone"),g=b?b.value.trim():"",x=document.getElementById("pos-qc-address"),C=x?x.value.trim():"",P=document.getElementById("pos-qc-city"),f=P?P.value.trim():"Bogotá D.C.",w=document.getElementById("pos-qc-save-btn");w&&(w.disabled=!0,w.innerHTML='<i class="fas fa-spinner fa-spin mr-1.5"></i> Guardando...');try{const v=window.pb.escapeFilterValue(i),_=await window.pb.listAll("third_parties",{filter:`doc_number = "${v}"`});if(_&&_.length>0){const O=_[0];z.some(E=>E.id===O.id)||z.unshift(O),window.selectPosCustomer(O.id,`${O.doc_number||O.nit||""} - ${O.name}`),window.closeModal(),window.showToast(`El cliente ya existía (${O.name}) y fue asignado a la venta.`,"info"),setTimeout(()=>{const E=document.getElementById("pos-search-product");E&&E.focus()},150);return}const B={person_type:a?"NATURAL":"JURIDICA",type:"CLIENTE",doc_type:n,doc_number:i,dv:c,name:d,first_name:m,last_name:u,business_name:a?"":d,email:y,phone:g,address:C||"Sin dirección",city:f||"Bogotá D.C.",city_code:"11001",department:"Bogotá",dept_code:"11",country:"CO",tax_regime:a?"NO_RESP":"COMUN",active:!0,credit_limit:0,max_invoices:1,payment_days:0,payment_method:"10"},h=await window.pb.create("third_parties",B);try{await window.pb.create("third_party_branches",{third_party_id:h.id,code:"001",name:"Sede Principal",is_main:!0,country:"CO",city:f||"Bogotá D.C.",city_code:"11001",address:C||"Sin dirección",phone:g,email:y})}catch(O){console.warn("Advertencia creando sede principal express:",O)}Array.isArray(z)&&z.unshift(h),window.selectPosCustomer(h.id,`${i} - ${d}`),window.closeModal(),window.showToast("Cliente creado y asignado a la venta.","success"),setTimeout(()=>{const O=document.getElementById("pos-search-product");O&&O.focus()},150)}catch(v){console.error("Error guardando cliente express:",v),window.showToast("Error al guardar cliente: "+(v.message||v),"error"),w&&(w.disabled=!1,w.innerHTML='<i class="fas fa-check mr-1.5"></i> Guardar y Asignar a Venta')}};window.posQuickAddCustomer=function(e=""){window.__posQcExistingCustomer=null;const t=typeof e=="string"?e.trim():"",a=/^\d+$/.test(t),o=a?t:"",n=a?"":t,s=o?bt(o):"",i=`
    <div id="pos-qc-container" class="space-y-3.5 text-xs text-slate-800" onkeydown="if(event.key==='Enter'&&event.target.tagName!=='TEXTAREA') window.posQcSaveCustomer()">
      <!-- Cabecera explicativa con badge de agilidad -->
      <div class="flex items-center justify-between bg-blue-50/70 p-2.5 rounded-xl border border-blue-200">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-sm font-bold shadow-xs">
            <i class="fas fa-user-check"></i>
          </div>
          <div>
            <h4 class="font-bold text-slate-800 text-xs">Registro Express de Cliente</h4>
            <p class="text-[11px] text-slate-500">Datos para Factura Electrónica y POS sin frenar la fila.</p>
          </div>
        </div>
        <span class="text-3xs font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
          <i class="fas fa-bolt mr-1"></i> Express POS
        </span>
      </div>

      <!-- Tipo de Persona -->
      <div class="flex items-center gap-4 bg-slate-50 p-2 rounded-xl border border-slate-200">
        <span class="font-bold text-slate-700 text-xs">Tipo Persona:</span>
        <label class="inline-flex items-center gap-1.5 cursor-pointer font-semibold text-slate-700">
          <input type="radio" name="pos-qc-ptype" value="NATURAL" checked onchange="window.posQcOnPersonTypeChange('NATURAL')" class="accent-blue-600 cursor-pointer">
          <span>Natural</span>
        </label>
        <label class="inline-flex items-center gap-1.5 cursor-pointer font-semibold text-slate-700">
          <input type="radio" name="pos-qc-ptype" value="JURIDICA" onchange="window.posQcOnPersonTypeChange('JURIDICA')" class="accent-blue-600 cursor-pointer">
          <span>Jurídica (Empresa)</span>
        </label>
      </div>

      <!-- Identificación y DV -->
      <div class="grid grid-cols-12 gap-2">
        <div class="col-span-4">
          <label class="block font-bold text-slate-700 mb-1">Tipo Doc. <span class="text-red-500">*</span></label>
          <select id="pos-qc-doc-type" class="form-input w-full text-xs font-semibold" style="height:36px" onchange="window.posQcRecalcDv()">
            <option value="CC" selected>Cédula (CC)</option>
            <option value="NIT">NIT</option>
            <option value="CE">Cédula Ext. (CE)</option>
            <option value="PP">Pasaporte</option>
            <option value="TI">Tarjeta Identidad</option>
            <option value="DIE">Doc. Extranjero</option>
          </select>
        </div>
        <div class="col-span-6">
          <label class="block font-bold text-slate-700 mb-1">Número Documento <span class="text-red-500">*</span></label>
          <input type="text" id="pos-qc-doc-num" class="form-input w-full text-xs font-mono font-bold" style="height:36px"
                 placeholder="Ej: 1020304050" value="${window.esc(o)}" oninput="window.posQcOnDocInput()" autocomplete="off">
        </div>
        <div class="col-span-2">
          <label class="block font-bold text-slate-700 mb-1 text-center" title="Dígito Verificación DIAN">DV</label>
          <input type="text" id="pos-qc-dv" class="form-input w-full text-xs font-mono font-bold text-center bg-slate-100" style="height:36px"
                 readonly placeholder="-" value="${window.esc(s)}">
        </div>
      </div>

      <!-- Alerta si cliente ya existe -->
      <div id="pos-qc-dup-warn" class="p-2.5 bg-amber-50 border border-amber-300 rounded-xl text-amber-900 text-xs flex items-center justify-between" style="display:none">
        <div class="flex items-center gap-2">
          <i class="fas fa-circle-exclamation text-amber-600 text-sm"></i>
          <span>Ya registrado: <strong id="pos-qc-dup-name">...</strong></span>
        </div>
        <button type="button" class="btn btn-sm btn-primary py-0.5 px-2 text-xs font-bold cursor-pointer" onclick="window.posQcSelectExisting()">
          Seleccionar
        </button>
      </div>

      <!-- Nombres / Razón Social -->
      <div id="pos-qc-natural-names" class="grid grid-cols-2 gap-2">
        <div>
          <label class="block font-bold text-slate-700 mb-1">Nombres <span class="text-red-500">*</span></label>
          <input type="text" id="pos-qc-first-name" class="form-input w-full text-xs font-semibold" style="height:36px"
                 placeholder="Nombres" value="${window.esc(n)}">
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Apellidos</label>
          <input type="text" id="pos-qc-last-name" class="form-input w-full text-xs font-semibold" style="height:36px" placeholder="Apellidos">
        </div>
      </div>

      <div id="pos-qc-juridica-name" style="display:none">
        <label class="block font-bold text-slate-700 mb-1">Razón Social <span class="text-red-500">*</span></label>
        <input type="text" id="pos-qc-biz-name" class="form-input w-full text-xs font-semibold" style="height:36px"
               placeholder="Nombre de la empresa" value="${window.esc(n)}">
      </div>

      <!-- Correo y Teléfono -->
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block font-bold text-slate-700 mb-1">Correo Electrónico <span class="text-blue-600 font-normal">(FE / POS)</span></label>
          <input type="email" id="pos-qc-email" class="form-input w-full text-xs" style="height:36px" placeholder="cliente@correo.com">
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Teléfono / Celular <span class="text-slate-400 font-normal">(Opcional)</span></label>
          <input type="tel" id="pos-qc-phone" class="form-input w-full text-xs" style="height:36px" placeholder="3001234567">
        </div>
      </div>

      <!-- Dirección y Ciudad -->
      <div class="grid grid-cols-12 gap-2">
        <div class="col-span-8">
          <label class="block font-bold text-slate-700 mb-1">Dirección <span class="text-slate-400 font-normal">(Opcional)</span></label>
          <input type="text" id="pos-qc-address" class="form-input w-full text-xs" style="height:36px" placeholder="Calle, Carrera, Local...">
        </div>
        <div class="col-span-4">
          <label class="block font-bold text-slate-700 mb-1">Ciudad</label>
          <input type="text" id="pos-qc-city" class="form-input w-full text-xs" style="height:36px" value="Bogotá D.C.">
        </div>
      </div>

      <!-- Footer interno con tips y enlace a ficha completa -->
      <div class="flex justify-between items-center pt-2 text-[11px] text-slate-500 border-t border-slate-100">
        <span><kbd class="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-3xs font-mono font-bold">Enter</kbd> para guardar rápido</span>
        <button type="button" class="text-blue-600 hover:text-blue-800 underline font-semibold cursor-pointer" onclick="window.posQcOpenFullForm()">
          ¿Ficha completa o RUT? Clic aquí
        </button>
      </div>
    </div>
  `;window.openModal('<i class="fas fa-bolt text-amber-500 mr-1.5"></i> Crear Cliente Express POS',i,`
    <button class="btn btn-outline cursor-pointer" onclick="closeModal()">Cancelar (Esc)</button>
    <button class="btn btn-primary cursor-pointer font-bold flex items-center gap-1.5" id="pos-qc-save-btn" onclick="window.posQcSaveCustomer()">
      <i class="fas fa-check"></i> Guardar y Asignar a Venta
    </button>
  `,!1),setTimeout(()=>{if(o){const c=document.getElementById("pos-qc-first-name");c&&c.focus(),window.posQcOnDocInput()}else{const c=document.getElementById("pos-qc-doc-num");c&&c.focus()}},120)};window.posLoadPendingOrderModal=async function(){let e='status="pending"';const t=z.find(o=>o.id===Y),a=t&&(t.doc_number==="222222222"||t.nit==="222222222"||t.name.toLowerCase().includes("consumidor"));Y&&!a&&(e+=` && customer_id="${window.pb.escapeFilterValue(Y)}"`);try{const n=(await window.API.getSalesOrders({filter:e,perPage:100})).items||[];let s="";n.length?s=`
        <div class="overflow-x-auto text-sm" style="color:#374151">
          <table class="data-table w-full">
            <thead>
              <tr style="background:#F4F8FF">
                <th>Número</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th class="text-right">Total</th>
                <th class="text-center">Acción</th>
              </tr>
            </thead>
            <tbody>
              ${n.map(i=>{var r,c;return`
                <tr>
                  <td><span class="font-mono font-semibold">${window.esc(i.number)}</span></td>
                  <td>${window.esc(i.date)}</td>
                  <td>${window.esc(((c=(r=i.expand)==null?void 0:r.customer_id)==null?void 0:c.name)||"—")}</td>
                  <td class="text-right font-semibold font-mono">${window.fmt(i.total||0)}</td>
                  <td class="text-center">
                    <button class="btn btn-primary btn-sm" onclick="window.posApplyOrderToCart('${i.id}')">Cargar</button>
                  </td>
                </tr>
              `}).join("")}
            </tbody>
          </table>
        </div>
      `:s=`<div class="p-8 text-center text-gray-400"><i class="fas fa-info-circle mr-2"></i>No hay pedidos pendientes ${Y&&!a?"para este cliente":""}.</div>`,window.openModal("Cargar Pedido Pendiente en POS",s,'<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>',!1),window.posApplyOrderToCart=async function(i){var r;window.closeModal();try{window.showToast("Cargando pedido...","info");const c=await window.pb.get("sales_orders",i,{expand:"customer_id"}),m=await window.API.getSalesOrderLines(i);_e=c.id,Pe=c.seller_id||null,Y=c.customer_id;const u=document.getElementById("pos-cart-customer"),d=document.getElementById("pos-cart-customer-search");if(u&&d){u.value=Y;const C=z.find(P=>P.id===Y);d.value=C?`${C.doc_number||C.nit||""} - ${C.name}`:""}if(c.warehouse_id){be=c.warehouse_id;const C=document.getElementById("pos-cart-warehouse");C&&(C.value=be),await window.loadPosProductsWithStock()}const p=document.getElementById("pos-cart-discount-input"),y=document.getElementById("pos-cart-discount-type");c.discount_amount?(ie="flat",re=c.discount_amount,y&&(y.value="flat"),p&&(p.value=String(re))):(ie="percent",re=0,y&&(y.value="percent"),p&&(p.value="0"));const b=!!((r=l==null?void 0:l.special)!=null&&r.prices_include_iva);N=m.map(C=>{var w;const P=(w=C.expand)==null?void 0:w.product_id,f=b?Math.round(C.unit_price*(1+(C.iva_rate||0)/100)*100)/100:C.unit_price;return{id:C.product_id,code:(P==null?void 0:P.code)||"",name:(P==null?void 0:P.name)||C.description||"",sales_price:f,iva_rate:C.iva_rate??19,qty:C.qty,type:(P==null?void 0:P.type)||"BIEN"}});const g=document.getElementById("pos-loaded-order-banner"),x=document.getElementById("pos-loaded-order-number");g&&x&&(x.textContent=c.number,g.style.display="block"),window.renderPOSCart(),window.showToast(`Pedido ${c.number} cargado con éxito`,"success")}catch(c){console.error(c),window.showToast("Error al cargar líneas del pedido: "+c.message,"error")}}}catch(o){window.showToast("Error al buscar pedidos: "+o.message,"error")}};window.posUnloadOrder=function(){_e=null,Pe=null;const e=document.getElementById("pos-loaded-order-banner");e&&(e.style.display="none"),N=[],window.renderPOSCart(),window.showToast("Pedido desvinculado del carrito","info")};window.posHoldCart=function(){if(!N.length){window.showToast("El carrito está vacío. No hay nada que congelar.","warning");return}const e=document.getElementById("pos-cart-customer-search"),t=e?e.value.trim():"Consumidor Final",a=`
    <div class="space-y-4 text-sm" style="color:#374151">
      <p class="text-gray-600">Esto guardará temporalmente los productos de esta venta en la lista "En Espera" para que puedas realizar otra transacción de inmediato.</p>
      <div class="form-group">
        <label class="form-label font-bold text-xs mb-1 block">Identificador / Referencia de la venta <span class="text-red-500">*</span></label>
        <input type="text" id="pos-hold-ref" class="form-input w-full" value="${window.esc(t)}" placeholder="Ej: Mesa 3, Señor de azul, etc.">
      </div>
    </div>
  `;window.openModal("Congelar Venta (Poner en Espera)",a,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-confirm-hold"><i class="fas fa-snowflake mr-1"></i>Congelar Venta</button>
  `,!1),setTimeout(()=>{const n=document.getElementById("btn-confirm-hold"),s=document.getElementById("pos-hold-ref");s&&(s.focus(),s.select(),s.addEventListener("keydown",i=>{i.key==="Enter"&&(n==null||n.click())})),n==null||n.addEventListener("click",()=>{var x,C;const i=s?s.value.trim():t;if(!i){window.showToast("Por favor, ingresa un identificador o referencia.","warning");return}const r=document.getElementById("pos-cart-discount-input"),c=document.getElementById("pos-cart-freight-input"),m={id:"hc_"+Date.now(),timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),date:new Date().toLocaleDateString(),label:i,customerId:Y,customerSearchText:t,warehouseId:be,cart:JSON.parse(JSON.stringify(N)),discountType:ie,discountValue:re,discountPct:ie==="percent"?re:0,freightAmt:c?parseFloat(c.value)||0:ge,loadedSalesOrderId:_e,loadedSellerId:Pe},u=window.getPOSHeldCarts();u.push(m),window.savePOSHeldCarts(u),N=[],_e=null,Pe=null,ie="percent",re=0,ge=0;const d=document.getElementById("pos-loaded-order-banner");d&&(d.style.display="none");const p=(x=l==null?void 0:l.special)==null?void 0:x.default_customer_id,y=p?z.find(P=>P.id===p):z.find(P=>P.doc_number==="222222222"||P.nit==="222222222"||P.name.toLowerCase().includes("consumidor"));Y=y?y.id:((C=z[0])==null?void 0:C.id)||"";const b=document.getElementById("pos-cart-customer"),g=document.getElementById("pos-cart-customer-search");b&&g&&(b.value=Y,g.value=y?`${y.doc_number||y.nit||""} - ${y.name}`:""),r&&(r.value="0"),c&&(c.value="0"),window.closeModal(),window.renderPOSCart(),window.posUpdateDiscountFreight(),window.updatePOSHeldBadge(),window.showToast("Venta congelada con éxito.","success")})},50)};window.posShowHeldCartsModal=function(){const e=window.getPOSHeldCarts();if(!e.length){window.openModal("Ventas en Espera",`
      <div class="py-12 text-center text-gray-500">
        <i class="fas fa-snowflake text-4xl mb-3 text-gray-300"></i>
        <p class="font-bold text-sm">No tienes ventas congeladas en espera.</p>
        <p class="text-xs mt-1">Cuando tengas una venta activa y necesites atender a otro cliente, haz clic en el botón "Congelar".</p>
      </div>
      `,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!1);return}const t=(n,s,i)=>{let r=0,c=0;n.forEach(u=>{const d=u.sales_price||0,p=u.qty||1,y=d*p,b=y*((u.iva_rate||0)/100);r+=y,c+=b});const m=r*(s/100);return r+c-m+i},a=`
    <div class="space-y-3 text-sm" style="color:#374151">
      <p class="text-xs text-gray-500">Selecciona una venta para reanudarla en el carrito, o elimínala si ya no la necesitas.</p>
      <div class="border rounded-xl overflow-hidden max-h-[350px] overflow-y-auto">
        <table class="data-table w-full text-xs">
          <thead>
            <tr style="background:#F3F4F6">
              <th class="text-left py-2 px-3">Referencia / Identificador</th>
              <th class="text-left py-2 px-3">Hora</th>
              <th class="text-center py-2 px-3">Artículos</th>
              <th class="text-right py-2 px-3">Total</th>
              <th class="text-center py-2 px-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(n=>{const s=t(n.cart,n.discountPct,n.freightAmt),i=n.cart.reduce((r,c)=>r+(c.qty||1),0);return`
                <tr class="border-b" style="border-color:#F3F4F6">
                  <td class="py-2.5 px-3 font-bold text-gray-800">${window.esc(n.label)}</td>
                  <td class="py-2.5 px-3 text-xs text-gray-500">${window.esc(n.timestamp)}</td>
                  <td class="py-2.5 px-3 text-center font-semibold text-gray-600">${i}</td>
                  <td class="py-2.5 px-3 text-right font-bold text-blue-700">${window.fmt(s)}</td>
                  <td class="py-2.5 px-3 text-center">
                    <div class="flex justify-center gap-1.5">
                      <button class="btn btn-primary btn-xs py-1 px-2.5" onclick="window.posResumeHeldCart('${n.id}')" title="Reanudar venta"><i class="fas fa-play mr-1"></i>Reanudar</button>
                      <button class="btn btn-outline btn-xs text-red-500 hover:text-red-400 py-1 px-2" style="border-color:#FCA5A5" onclick="window.posDeleteHeldCart('${n.id}')" title="Eliminar"><i class="fas fa-trash"></i></button>
                    </div>
                  </td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;window.openModal("Ventas en Espera (Congeladas)",a,`
    <button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
  `,!0)};window.posResumeHeldCart=function(e){if(N.length>0){window.showToast("El carrito actual tiene productos. Congela o vacía la venta actual antes de reanudar.","warning");return}const t=window.getPOSHeldCarts(),a=t.findIndex(d=>d.id===e);if(a===-1)return;const o=t[a];N=o.cart,Y=o.customerId,be=o.warehouseId,ie=o.discountType||"percent",re=o.discountValue||o.discountPct||0,ge=o.freightAmt,_e=o.loadedSalesOrderId,Pe=o.loadedSellerId;const n=document.getElementById("pos-cart-customer"),s=document.getElementById("pos-cart-customer-search");n&&s&&(n.value=Y,s.value=o.customerSearchText||"");const i=document.getElementById("pos-cart-discount-input"),r=document.getElementById("pos-cart-discount-type"),c=document.getElementById("pos-cart-freight-input");r&&(r.value=ie),i&&(i.value=String(re)),c&&(c.value=String(ge));const m=document.getElementById("pos-cart-warehouse");m&&(m.value=be);const u=document.getElementById("pos-loaded-order-banner");if(u)if(_e){u.style.display="flex";const d=document.getElementById("pos-loaded-order-num");d&&(d.textContent="Pedido cargado")}else u.style.display="none";t.splice(a,1),window.savePOSHeldCarts(t),window.closeModal(),window.renderPOSCart(),window.posUpdateDiscountFreight(),window.updatePOSHeldBadge(),window.showToast("Venta reanudada con éxito.","success")};window.posDeleteHeldCart=function(e){window.confirmDialog("Eliminar venta en espera","¿Estás seguro de que deseas eliminar esta venta congelada permanentemente?",()=>{const a=window.getPOSHeldCarts().filter(o=>o.id!==e);window.savePOSHeldCarts(a),window.updatePOSHeldBadge(),window.posShowHeldCartsModal(),window.showToast("Venta en espera eliminada.","info")})};window.addEventListener("keydown",e=>{if(!document.body.classList.contains("pos-active-page"))return;const t=document.body.classList.contains("modal-open")||!!document.getElementById("modal-container"),a=document.activeElement,o=a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.tagName==="SELECT"),n=a&&a.id==="pos-search-product";if(t){if(e.key==="F1"||e.key==="F2"||e.key==="F3"||e.key==="F4"){e.preventDefault();const i={F1:"EFECTIVO",F2:"TRANSFERENCIA",F3:"CREDITO",F4:"MIXTO"}[e.key];i&&typeof window.selectPosPayMethod=="function"&&window.selectPosPayMethod(i);return}if(!o&&(e.key==="1"||e.key==="2"||e.key==="3"||e.key==="4")){e.preventDefault();const i={1:"EFECTIVO",2:"TRANSFERENCIA",3:"CREDITO",4:"MIXTO"}[e.key];i&&typeof window.selectPosPayMethod=="function"&&window.selectPosPayMethod(i);return}if(e.key==="Enter"){const s=document.getElementById("btn-pos-pay-confirm");s&&!s.disabled&&(a==null?void 0:a.tagName)!=="BUTTON"&&(e.preventDefault(),typeof window.confirmPOSPayment=="function"&&window.confirmPOSPayment())}}else{if(e.key==="Escape"||e.key==="F2"){const s=document.getElementById("pos-search-product");s&&(e.preventDefault(),s.value="",s.focus(),typeof window.filterPosProducts=="function"&&window.filterPosProducts());return}if(e.key==="F8"||e.key==="Enter"&&e.ctrlKey){e.preventDefault(),typeof window.openPOSPaymentModal=="function"&&window.openPOSPaymentModal();return}if(n&&(e.key==="+"||e.key==="-")&&a.value===""&&(e.preventDefault(),N.length>0)){const i=N[N.length-1],r=e.key==="+"?1:-1;typeof window.updateCartQty=="function"&&window.updateCartQty(i.id,r)}if(!o&&e.key.length===1&&!e.ctrlKey&&!e.altKey&&!e.metaKey){const s=document.getElementById("pos-search-product");s&&s.focus()}}});window.calculatePOSShiftTotals=async function(e){var m,u,d,p,y,b;const t=window.pb,o=(await t.listAll("invoices",{filter:`pos_shift_id="${e}" && status="posted"`})).reduce((g,x)=>g+(x.payment_method==="EFECTIVO"?x.payable_total??x.total:0),0);let n=0,s=0,i=0,r=0;try{const g=await t.listAll("tx_lines",{filter:`tx_id.pos_shift_id="${e}" && tx_id.status="active" && (account_id.code ~ "1105" || account_id.code ~ "1110" || account_id.code ~ "1120")`,expand:"tx_id,tx_id.tx_type_id,account_id"});for(const x of g){const C=((p=(d=(u=(m=x.expand)==null?void 0:m.tx_id)==null?void 0:u.expand)==null?void 0:d.tx_type_id)==null?void 0:p.code)||"",f=(((b=(y=x.expand)==null?void 0:y.account_id)==null?void 0:b.code)||"").startsWith("1105");if(C==="RC"){const w=(x.debit||0)-(x.credit||0);f?n+=w:i+=w}else if(C==="CE"){const w=(x.credit||0)-(x.debit||0);f?s+=w:r+=w}}}catch(g){console.error("Error al calcular movimientos directos de caja:",g)}const c=J.cash_initial+o+n-s;return{cashSales:o,cashRecaudos:n,cashEgresos:s,bankRecaudos:i,bankEgresos:r,expectedCash:c}};window.openPOSCashMovementsModal=async function(){if(!J)return;window.openModal("Registro de Egresos y Recaudos Directos",`
    <div class="space-y-4 text-sm text-gray-700" style="font-family:'Segoe UI',sans-serif">
      <!-- Tipo de Movimiento -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Tipo de Movimiento</label>
        <div class="grid grid-cols-2 gap-3">
          <button type="button" id="btn-mov-type-egreso" class="btn btn-outline py-2.5 font-bold text-xs justify-center border-red-300 text-red-600 bg-red-50/20" onclick="window.changePOSCashMovementType('egreso')">
            <i class="fas fa-arrow-up-from-bracket mr-1.5"></i>EGRESO (GASTO)
          </button>
          <button type="button" id="btn-mov-type-recaudo" class="btn btn-outline py-2.5 font-bold text-xs justify-center border-gray-200 text-gray-500" onclick="window.changePOSCashMovementType('recaudo')">
            <i class="fas fa-arrow-down-to-bracket mr-1.5"></i>RECAUDO (INGRESO)
          </button>
        </div>
        <input type="hidden" id="mov-type-value" value="egreso">
      </div>

      <!-- Concepto -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Concepto Preconfigurado <span style="color:#EF4444">*</span></label>
        <select id="mov-concepto" class="form-input w-full" style="background:#fff;color:#0D2137">
          <option value="">Cargando conceptos...</option>
        </select>
      </div>

      <!-- Método de Pago -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Método de Pago / Origen del dinero</label>
        <select id="mov-metodo-pago" class="form-input w-full" style="background:#fff;color:#0D2137" onchange="window.onPOSMovMethodChange()">
          <option value="efectivo">Efectivo (Afecta Caja Física)</option>
          <option value="transferencia">Transferencia / Consignación (Banco)</option>
        </select>
      </div>

      <!-- Selección de Banco -->
      <div class="form-group" id="mov-bank-select-wrap" style="display:none">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Cuenta de Banco / Destino <span style="color:#EF4444">*</span></label>
        <select id="mov-cuenta-bancaria" class="form-input w-full" style="background:#fff;color:#0D2137">
          <option value="">Cargando bancos...</option>
        </select>
      </div>

      <!-- Monto -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Monto (COP) <span style="color:#EF4444">*</span></label>
        <div class="relative">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 font-bold">$</div>
          <input type="number" id="mov-monto" class="form-input w-full pl-8 font-black text-lg" min="1" step="50" placeholder="0" style="background:#fff;color:#0D2137">
        </div>
      </div>

      <!-- Tercero / Beneficiario -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Tercero / Beneficiario <span style="color:#EF4444">*</span></label>
        <div id="mov-third-wrap" class="relative">
          <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-400"><i class="fas fa-search"></i></div>
          <input id="mov-third-search" class="form-input pl-8 py-2 text-sm w-full" autocomplete="off" placeholder="Buscar por NIT o nombre..." style="background:#fff;color:#0D2137">
          <input id="mov-third-hidden" type="hidden" value="">
          <div id="mov-third-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:180px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:99"></div>
        </div>
      </div>

      <!-- Observaciones -->
      <div class="form-group">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Observaciones / Descripción</label>
        <textarea id="mov-obs" class="form-input w-full text-xs" rows="2" placeholder="Ej: Pago de papelería para oficina, servicio de fletes..." style="background:#fff;color:#0D2137"></textarea>
      </div>
    </div>
  `,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-mov" onclick="window.savePOSCashMovement()">
      <i class="fas fa-save mr-2"></i>REGISTRAR MOVIMIENTO
    </button>
  `,!1),setTimeout(async()=>{var u;window.changePOSCashMovementType("egreso");try{const p=await window.pb.listAll("bank_accounts",{expand:"account_id",filter:"active=true",sort:"name"}),y=document.getElementById("mov-cuenta-bancaria");y&&(y.innerHTML='<option value="">Selecciona la cuenta de banco...</option>'+p.map(b=>{var g,x,C,P;return`
          <option value="${((x=(g=b.expand)==null?void 0:g.account_id)==null?void 0:x.id)||b.account_id}">
            ${window.esc(b.name)} (${window.esc(b.number||"")}) - ${window.esc(((P=(C=b.expand)==null?void 0:C.account_id)==null?void 0:P.code)||"")}
          </option>
        `}).join(""))}catch(d){console.warn("Fallo al obtener cuentas bancarias:",d)}const a=document.getElementById("mov-third-wrap"),o=document.getElementById("mov-third-search"),n=document.getElementById("mov-third-hidden"),s=document.getElementById("mov-third-results");if(!a||!o||!n||!s)return;const i=(u=l==null?void 0:l.special)==null?void 0:u.default_customer_id,r=i?z.find(d=>d.id===i):z.find(d=>d.doc_number==="222222222"||d.nit==="222222222"||d.name.toLowerCase().includes("consumidor"));r&&(n.value=r.id,o.value=`${r.doc_number||r.nit||""} - ${r.name}`);let c;o.addEventListener("input",()=>{n.value="",clearTimeout(c),c=setTimeout(async()=>{const d=o.value.trim();if(d)try{const p=await window.pb.list("third_parties",{filter:`active=true && (name~"${window.pb.escapeFilterValue(d)}" || doc_number~"${window.pb.escapeFilterValue(d)}")`,perPage:20});if(!p.items.length){s.innerHTML='<div class="px-3 py-2 text-xs text-gray-400">Sin coincidencias</div>';return}s.innerHTML=p.items.map(y=>`
            <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block text-gray-800"
                    onclick="window.selectPOSCashMovementThird('${window.esc(y.id)}', '${window.esc(y.doc_number||"")} - ${window.esc(y.name)}')">
              <div class="font-bold">${window.esc(y.name)}</div>
              <div class="text-[10px] text-gray-500">Doc: ${y.doc_number||"S/N"}</div>
            </button>
          `).join(""),s.style.display="block"}catch{}},300)}),o.addEventListener("focus",async()=>{try{const d=await window.pb.list("third_parties",{filter:"active=true",perPage:20,sort:"name"});s.innerHTML=d.items.map(p=>`
          <button type="button" class="w-full text-left px-3 py-2 text-xs border-none bg-white hover:bg-gray-100 cursor-pointer block text-gray-800"
                  onclick="window.selectPOSCashMovementThird('${window.esc(p.id)}', '${window.esc(p.doc_number||"")} - ${window.esc(p.name)}')">
            <div class="font-bold">${window.esc(p.name)}</div>
            <div class="text-[10px] text-gray-500">Doc: ${p.doc_number||"S/N"}</div>
          </button>
        `).join(""),s.style.display="block"}catch{}});const m=d=>{a.contains(d.target)||(s.style.display="none")};document.addEventListener("click",m)},100)};window.onPOSMovMethodChange=function(){var a;const e=(a=document.getElementById("mov-metodo-pago"))==null?void 0:a.value,t=document.getElementById("mov-bank-select-wrap");t&&(t.style.display=e==="transferencia"?"block":"none")};window.changePOSCashMovementType=async function(e){const t=e==="egreso",a=document.getElementById("mov-type-value");a&&(a.value=e);const o=document.getElementById("btn-mov-type-egreso"),n=document.getElementById("btn-mov-type-recaudo");t?(o==null||o.classList.add("border-red-300","text-red-600","bg-red-50/20"),o==null||o.classList.remove("border-gray-200","text-gray-500"),n==null||n.classList.add("border-gray-200","text-gray-500"),n==null||n.classList.remove("border-green-300","text-green-600","bg-green-50/20")):(n==null||n.classList.add("border-green-300","text-green-600","bg-green-50/20"),n==null||n.classList.remove("border-gray-200","text-gray-500"),o==null||o.classList.add("border-gray-200","text-gray-500"),o==null||o.classList.remove("border-red-300","text-red-600","bg-red-50/20"));const s=document.getElementById("mov-concepto");if(s){s.innerHTML='<option value="">Cargando conceptos...</option>';try{const i=await window.pb.listAll("cash_concepts",{filter:`active=true && type="${e}"`,sort:"name"});if(!i.length){s.innerHTML='<option value="">No hay conceptos configurados</option>';return}s.innerHTML=i.map(r=>`
        <option value="${r.id}" data-account="${r.account_id}">${window.esc(r.name)}</option>
      `).join("")}catch(i){s.innerHTML=`<option value="">Error: ${i.message}</option>`}}};window.selectPOSCashMovementThird=function(e,t){const a=document.getElementById("mov-third-hidden"),o=document.getElementById("mov-third-search"),n=document.getElementById("mov-third-results");a&&o&&(a.value=e,o.value=t),n&&(n.style.display="none")};window.savePOSCashMovement=async function(){var y,b,g;const e=((y=document.getElementById("mov-type-value"))==null?void 0:y.value)||"egreso",t=document.getElementById("mov-concepto"),a=document.getElementById("mov-monto"),o=document.getElementById("mov-third-hidden"),n=document.getElementById("mov-obs"),s=t==null?void 0:t.value,i=t==null?void 0:t.options[t.selectedIndex],r=(i==null?void 0:i.text)||"",c=((b=i==null?void 0:i.dataset)==null?void 0:b.account)||"",m=parseFloat((a==null?void 0:a.value)||"0"),u=(o==null?void 0:o.value)||"",d=(n==null?void 0:n.value.trim())||"";if(!s||!c){window.showToast("Por favor selecciona un concepto válido.","warning");return}if(Number.isNaN(m)||m<=0){window.showToast("Por favor ingresa un monto mayor a 0.","warning");return}if(!u){window.showToast("Por favor selecciona un tercero / beneficiario.","warning");return}const p=document.getElementById("btn-save-mov");p&&(p.disabled=!0,p.textContent="Registrando...");try{const x=window.pb,C=((g=document.getElementById("mov-metodo-pago"))==null?void 0:g.value)||"efectivo";let P="";if(C==="efectivo"){let E="";try{const S=await x.list("treasury_settings",{perPage:1});S.items.length&&(E=S.items[0].default_cash_account_id)}catch{}if(!E)try{let S=await x.list("accounts",{filter:'code="110505"',perPage:1});S.items.length?E=S.items[0].id:(S=await x.list("accounts",{filter:'code ~ "1105"',sort:"code",perPage:1}),S.items.length&&(E=S.items[0].id))}catch{}if(!E){window.showToast("No se encontró ninguna cuenta de caja configurada en el plan de cuentas (código 1105).","error"),p&&(p.disabled=!1,p.textContent="Registrar Movimiento");return}P=E}else{const E=document.getElementById("mov-cuenta-bancaria");if(P=E==null?void 0:E.value,!P){window.showToast("Por favor selecciona una cuenta de banco.","warning"),p&&(p.disabled=!1,p.textContent="Registrar Movimiento");return}}const f=e==="egreso",w=f?"CE":"RC",v=await x.listAll("transaction_types",{filter:`code="${w}"`});if(!v.length)throw new Error(`No se encontró el tipo de transacción: ${w}`);const _=[{account_id:c,debit:f?m:0,credit:f?0:m,description:`Concepto: ${r}. ${d}`.trim(),third_party_id:u},{account_id:P,debit:f?0:m,credit:f?m:0,description:`${C==="efectivo"?"Caja":"Banco"} por movimiento: ${r}. ${d}`.trim(),third_party_id:u}],B=await window.API.createTransaction({tx_type_id:v[0].id,number:"AUTO",date:window.nowStr().slice(0,10),description:`Movimiento Caja: ${r}. ${d}`.trim(),third_party_id:u,status:"active",pos_shift_id:J.id,branch_id:J.branch_id||null},_);window.showToast("Movimiento de caja registrado correctamente","success"),window.closeModal();const h=`
      <div class="space-y-4 text-center text-sm" style="color:#374151">
        <div class="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xl mx-auto mb-2">
          <i class="fas fa-check-double"></i>
        </div>
        <h4 class="font-extrabold text-base text-gray-900">¡Movimiento Registrado con Éxito!</h4>
        <p class="text-xs text-gray-500">Se han guardado todos los datos contables en la transacción <strong>${B.number}</strong>.</p>
        
        <div class="bg-gray-50 p-3.5 rounded-xl border max-w-sm mx-auto text-left space-y-1.5" style="border-color:#E2E8F0">
          <div class="flex justify-between"><span>Tipo:</span><span class="font-bold">${f?"Egreso (Salida)":"Recaudo (Entrada)"}</span></div>
          <div class="flex justify-between"><span>Concepto:</span><span class="font-bold">${r}</span></div>
          <div class="flex justify-between"><span>Monto:</span><span class="font-bold">${window.fmt(m)}</span></div>
        </div>

        <div class="grid grid-cols-2 gap-2 max-w-xs mx-auto pt-3">
          <button class="btn btn-secondary justify-center text-xs py-2" onclick="window.printCashMovementTicket('${B.id}')">
            <i class="fas fa-print mr-2"></i> Imprimir Tirilla
          </button>
          <button class="btn btn-primary justify-center text-xs py-2" onclick="window.printCashMovementLetter('${B.id}')">
            <i class="fas fa-file-invoice mr-2"></i> Ver Comprobante
          </button>
        </div>
      </div>
    `;window.openModal("Movimiento de Caja Certificado",h,`
      <button class="btn btn-outline justify-center w-full text-xs" onclick="closeModal()">Finalizar y Salir</button>
    `,!1)}catch(x){window.showToast(`Error al guardar: ${x.message}`,"error"),p&&(p.disabled=!1,p.textContent="REGISTRAR MOVIMIENTO")}};window.printCashMovementTicket=async function(e){var t,a,o,n,s,i,r,c;try{const m=window.pb,u=await m.get("transactions",e,{expand:"third_party_id,user_id,tx_type_id"}),d=await m.listAll("tx_lines",{filter:`tx_id="${e}"`,expand:"account_id"}),[p,y,b,g]=await Promise.all([window.API.getSetting("company_name").catch(()=>"GRAVY S.A.S"),window.API.getSetting("company_nit").catch(()=>"1130636393-2"),window.API.getSetting("company_address").catch(()=>""),window.API.getSetting("company_phone").catch(()=>"")]),x=((a=(t=u.expand)==null?void 0:t.tx_type_id)==null?void 0:a.code)==="CE",C=x?"COMPROBANTE DE EGRESO":"RECIBO DE CAJA",P=d.find(_=>_.account_id===d[0].account_id),f=P?x?P.debit:P.credit:0,w=window.open("","_blank");if(!w){window.showToast("Por favor permite ventanas emergentes.","warning");return}let v=`
      <html>
      <head>
        <title>Soporte de Caja - ${u.number}</title>
        <style>
          @page { size: 80mm auto; margin: 0; }
          body { font-family: monospace; font-size: 11px; margin: 2mm; color:#000; width: 62mm; line-height: 1.3; }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          .flex-between { display: flex; justify-content: space-between; }
          .hr { border-top: 1px dashed #000; margin: 5px 0; }
          .dbl-hr { border-top: 1.5px double #000; margin: 5px 0; }
        </style>
      </head>
      <body>
        <div class="center bold">${window.esc(p)}</div>
        <div class="center">NIT: ${window.esc(y)}</div>
        ${b?`<div class="center">${window.esc(b)}</div>`:""}
        ${g?`<div class="center">Teléfono: ${window.esc(g)}</div>`:""}
        <div class="dbl-hr"></div>
        <div class="center bold">${C}</div>
        <div class="center bold">No. ${u.number}</div>
        <div class="dbl-hr"></div>
        <div><strong>Fecha:</strong> ${u.date||u.created.slice(0,10)}</div>
        <div><strong>Tercero:</strong> ${window.esc(((n=(o=u.expand)==null?void 0:o.third_party_id)==null?void 0:n.name)||"Consumidor Final")}</div>
        <div><strong>Doc/NIT:</strong> ${window.esc(((i=(s=u.expand)==null?void 0:s.third_party_id)==null?void 0:i.doc_number)||"")}</div>
        <div><strong>Cajero:</strong> ${window.esc(((c=(r=u.expand)==null?void 0:r.user_id)==null?void 0:c.name)||"—")}</div>
        <div class="hr"></div>
        <div class="bold">DESCRIPCIÓN DEL CONCEPTO:</div>
        <div>${window.esc(u.description)}</div>
        <div class="hr"></div>
        <div class="flex-between bold" style="font-size:12px">
          <span>VALOR:</span>
          <span>${window.fmt(f)}</span>
        </div>
        <div class="dbl-hr" style="margin-top:20px"></div>
        <br>
        <div class="center">_______________________________</div>
        <div class="center">Firma Responsable</div>
        <script>
          window.onload = function() { window.print(); setTimeout(function(){ window.close(); }, 500); }
        <\/script>
      </body>
      </html>
    `;w.document.write(v),w.document.close()}catch(m){window.showToast("Error al imprimir ticket: "+m.message,"error")}};window.printCashMovementLetter=async function(e){var t,a,o,n,s,i,r,c,m,u,d,p,y,b;try{const g=window.pb,x=await g.get("transactions",e,{expand:"third_party_id,user_id,tx_type_id"}),C=await g.listAll("tx_lines",{filter:`tx_id="${e}"`,expand:"account_id"}),[P,f,w,v,_,B]=await Promise.all([window.API.getSetting("company_name").catch(()=>"GRAVY S.A.S"),window.API.getSetting("company_nit").catch(()=>"1130636393-2"),window.API.getSetting("company_address").catch(()=>""),window.API.getSetting("company_phone").catch(()=>""),window.API.getSetting("company_email").catch(()=>""),window.API.getSetting("representante_legal_name").catch(()=>"")]),h=((a=(t=x.expand)==null?void 0:t.tx_type_id)==null?void 0:a.code)==="CE",O=h?"COMPROBANTE DE EGRESO":"RECIBO DE CAJA",E=C.find(q=>q.account_id===C[0].account_id),S=E?h?E.debit:E.credit:0,R=((n=(o=x.expand)==null?void 0:o.third_party_id)==null?void 0:n.name)||"Consumidor Final",D=((i=(s=x.expand)==null?void 0:s.third_party_id)==null?void 0:i.doc_number)||"",ae=((c=(r=x.expand)==null?void 0:r.third_party_id)==null?void 0:c.address)||"",ue=((u=(m=x.expand)==null?void 0:m.third_party_id)==null?void 0:u.phone)||"",X=C.map(q=>{var L,se,$,I;return`
      <tr style="border-bottom:1px solid #E5E7EB">
        <td style="padding:10px;font-family:monospace;font-size:11px">${window.esc(((se=(L=q.expand)==null?void 0:L.account_id)==null?void 0:se.code)||"")} - ${window.esc(((I=($=q.expand)==null?void 0:$.account_id)==null?void 0:I.name)||"")}</td>
        <td style="padding:10px;text-align:right">${q.debit>0?window.fmt(q.debit):""}</td>
        <td style="padding:10px;text-align:right">${q.credit>0?window.fmt(q.credit):""}</td>
      </tr>
    `}).join(""),G=window.open("","_blank","width=900,height=750");if(!G){window.showToast("Por favor permite ventanas emergentes.","warning");return}let j=`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${O} - ${x.number}</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 13px; color: #374151; margin: 0; padding: 20px; }
          .page { width: 216mm; margin: 0 auto; background: #fff; border: 1px solid #E5E7EB; border-radius: 8px; padding: 30px; }
          .flex-between { display: flex; justify-content: space-between; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; }
          th, td { border: 1px solid #E5E7EB; padding: 10px; text-align: left; }
          th { background: #F9FAFB; font-weight: bold; }
          .no-print { text-align: center; margin-top: 20px; }
          .no-print button { padding: 9px 24px; background: #1E40AF; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; }
          @media print { .no-print { display: none; } body { padding: 0; } .page { border: none; padding: 0; } }
        </style>
      </head>
      <body>
        <div class="page">
          <div class="flex-between" style="margin-bottom: 20px;">
            <div>
              <div style="font-size: 18px; font-weight: 800; color: #0D2137;">${window.esc(P)}</div>
              <div style="font-size: 11px; color: #6B7280;">NIT: ${f}</div>
              <div style="font-size: 11px; color: #6B7280;">${w}</div>
              <div style="font-size: 11px; color: #6B7280;">Tel: ${v} ${_?" | "+_:""}</div>
            </div>
            <div style="background: ${h?"#B91C1C":"#1D6F42"}; color: #fff; padding: 10px 20px; border-radius: 8px; text-align: center;">
              <div style="font-size: 10px; font-weight: 800; letter-spacing: 1px;">${O}</div>
              <div style="font-size: 20px; font-weight: 900; margin-top: 2px;">No. ${x.number}</div>
            </div>
          </div>
          <hr style="border: none; border-top: 2px solid ${h?"#B91C1C":"#1D6F42"}; margin-bottom: 20px;">
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
            <div style="background: #F9FAFB; padding: 12px; border-radius: 8px; border: 1px solid #E5E7EB;">
              <div style="font-size: 9px; font-weight: 700; color: #6B7280; text-transform: uppercase;">DATOS DEL TERCERO</div>
              <div style="font-weight: bold; font-size: 13px; margin-top: 4px;">${window.esc(R)}</div>
              <div style="margin-top: 2px;">C.C. / NIT: ${D}</div>
              <div style="font-size: 11px; color: #6B7280;">${ae}</div>
            </div>
            <div style="background: #F9FAFB; padding: 12px; border-radius: 8px; border: 1px solid #E5E7EB;">
              <div style="font-size: 9px; font-weight: 700; color: #6B7280; text-transform: uppercase;">DETALLE DEL MOVIMIENTO</div>
              <div style="margin-top: 4px;"><strong>Fecha:</strong> ${x.date||x.created.slice(0,10)}</div>
              <div><strong>Cajero:</strong> ${window.esc(((p=(d=x.expand)==null?void 0:d.user_id)==null?void 0:p.name)||"—")}</div>
            </div>
          </div>

          <div style="background: #F9FAFB; border: 1.5px solid #E5E7EB; border-radius: 8px; padding: 15px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-size: 9px; font-weight: 700; color: #6B7280; text-transform: uppercase;">VALOR REGISTRADO</div>
              <div style="font-size: 24px; font-weight: 900; color: ${h?"#B91C1C":"#1D6F42"}; margin-top: 2px;">${window.fmt(S)}</div>
            </div>
            <div style="max-width: 60%; text-align: right;">
              <div style="font-size: 9px; font-weight: 700; color: #6B7280; text-transform: uppercase;">DESCRIPCIÓN / OBSERVACIONES</div>
              <div style="font-size: 12px; margin-top: 4px; font-style: italic;">${window.esc(x.description)}</div>
            </div>
          </div>

          <div style="margin-bottom: 20px;">
            <div style="font-size: 10px; font-weight: 700; color: #6B7280; text-transform: uppercase; margin-bottom: 6px;">ASIENTO CONTABLE EN CONTABILIDAD</div>
            <table>
              <thead>
                <tr>
                  <th>Cuenta Contable</th>
                  <th style="text-align: right; width: 150px;">Débito</th>
                  <th style="text-align: right; width: 150px;">Crédito</th>
                </tr>
              </thead>
              <tbody>
                ${X}
              </tbody>
            </table>
          </div>

          <div style="display: flex; gap: 40px; justify-content: space-around; margin-top: 50px;">
            <div style="text-align: center; flex: 1;">
              <div style="border-top: 1px solid #374151; padding-top: 6px; margin-top: 40px;">
                <div style="font-size: 11px; font-weight: bold;">${window.esc(((b=(y=x.expand)==null?void 0:y.user_id)==null?void 0:b.name)||"Cajero")}</div>
                <div style="font-size: 10px; color: #6B7280;">Elaborado por</div>
              </div>
            </div>
            <div style="text-align: center; flex: 1;">
              <div style="border-top: 1px solid #374151; padding-top: 6px; margin-top: 40px;">
                <div style="font-size: 11px; font-weight: bold;">&nbsp;</div>
                <div style="font-size: 10px; color: #6B7280;">Firma Recibido / Autorizado</div>
                <div style="font-size: 9px; color: #9CA3AF;">NIT/C.C.: ${D}</div>
              </div>
            </div>
          </div>

          <div style="margin-top: 30px; padding-top: 10px; border-top: 1px dashed #D1D5DB; text-align: center; font-size: 9px; color: #9CA3AF;">
            GRAVY v2.0 - Soporte de Caja Contable - Generado el ${new Date().toLocaleString("es-CO")}
          </div>
        </div>

        <div class="no-print">
          <button onclick="window.print()">Imprimir Comprobante</button>
          <button onclick="window.close()" style="margin-left: 10px; background: #E5E7EB; color: #374151;">Cerrar</button>
        </div>
      </body>
      </html>
    `;G.document.write(j),G.document.close()}catch(g){window.showToast("Error al cargar comprobante: "+g.message,"error")}};export{Bt as renderPOS};
