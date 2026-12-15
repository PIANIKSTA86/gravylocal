import{h as N}from"./main-DQ2h5Hj1.js";import"./style-bFom1tpi.js";const B="commission_settings_v1",S="commission_accounting_v1";function L(){return{basis:"facturada",method:"dinamico"}}function D(){return{emp_debit_code:"520518",emp_credit_code:"250505",ind_debit_code:"529505",ind_credit_code:"233520",rete_credit_code:"236520",default_rete_rate:11}}async function P(e,a){try{const s=await window.API.getSetting(e);return s?{...a,...JSON.parse(s)}:a}catch{return a}}async function A(e,a,s){await window.API.setSetting(e,JSON.stringify(a)),await window.API.logAudit("CONFIG",e,null,s)}async function T(e,a){var f,m,o,p;const s=window.pb,l=(s==null?void 0:s.baseUrl)||((f=s==null?void 0:s.client)==null?void 0:f.baseUrl)||"",r=((m=s==null?void 0:s.authStore)==null?void 0:m.token)||((p=(o=s==null?void 0:s.client)==null?void 0:o.authStore)==null?void 0:p.token)||localStorage.getItem("pb_token")||"",b=await fetch(`${l}${e}`,{method:"POST",headers:{"Content-Type":"application/json",...r?{Authorization:r}:{}},body:JSON.stringify(a||{})}),n=await b.json().catch(()=>({}));if(!b.ok)throw new Error((n==null?void 0:n.error)||`Error HTTP ${b.status}`);return n}let x=[],E=null;async function h(e){var r,b,n,f,m,o,p,d;const a=window.esc,s=window.fmt,l=window.pb;e.innerHTML=`
    <div class="space-y-4 p-2">
      <div class="h-10 rounded-xl animate-pulse" style="background:var(--border-soft)"></div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        ${[1,2,3,4].map(()=>'<div class="h-24 rounded-2xl animate-pulse" style="background:var(--border-soft)"></div>').join("")}
      </div>
      <div class="h-64 rounded-2xl animate-pulse" style="background:var(--border-soft)"></div>
    </div>
  `;try{const[u,i,g,_,w,y,$]=await Promise.all([P(B,L()),P(S,D()),l.listAll("commission_schemes",{sort:"name"}).catch(()=>[]),l.listAll("commission_rules",{sort:"priority,name",expand:"product_id,seller_id,scheme_id"}).catch(()=>[]),l.listAll("third_parties",{filter:"active=true",sort:"name"}),l.listAll("products",{filter:"active=true",sort:"name"}),l.listAll("commission_settlements",{sort:"-period_to,-code",expand:"seller_id"}).catch(()=>[])]),k=w.filter(t=>N(t,"VENDEDOR")||t.type==="PROVEEDOR"&&!!t.commission_scheme_id),C=Array.from(new Set(y.map(t=>String(t.category||"").trim()).filter(Boolean))).sort();e.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="text-xl font-extrabold tracking-tight" style="color:var(--text-strong)">Comisiones a Vendedores</h3>
          ${(window.gravyInfoTip||(()=>""))({title:"Motor de Comisiones",normative:"PUC Colombia · Integración Nómina",whatIs:"Cálculo multi-método de comisiones (por venta, por recaudo o por días de recaudo/mora).",purpose:"Liquidar comisiones sin doble pago y contabilizarlas automáticamente hacia PUC y Nómina.",howItWorks:"Define esquemas y reglas por prioridad, precalcula el período y genera la liquidación oficial."})}
        </div>
      </div>

      <!-- PESTAÑAS -->
      <div class="flex flex-wrap gap-1 border-b mb-5" style="border-color:var(--border-soft)">
        <button class="tab-btn active" id="tab-btn-report" onclick="window.switchCommTab('report')"><i class="fas fa-calculator mr-2"></i>Liquidación y Pre-cálculo</button>
        <button class="tab-btn" id="tab-btn-settlements" onclick="window.switchCommTab('settlements')"><i class="fas fa-file-invoice-dollar mr-2"></i>Historial de Liquidaciones</button>
        <button class="tab-btn" id="tab-btn-schemes" onclick="window.switchCommTab('schemes')"><i class="fas fa-layer-group mr-2"></i>Esquemas y Reglas</button>
        <button class="tab-btn" id="tab-btn-settings" onclick="window.switchCommTab('settings')"><i class="fas fa-gears mr-2"></i>Configuración Contable</button>
      </div>

      <!-- 1. PESTAÑA LIQUIDACIÓN Y PRE-CÁLCULO -->
      <div id="comm-sect-report" class="comm-tab-panel">
        <div class="rounded-2xl border p-4 mb-5" style="background:var(--bg-panel);border-color:var(--border-soft)">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div class="form-group mb-0 md:col-span-3">
              <label class="form-label font-bold">Vendedor</label>
              <select id="comm-rep-seller" class="form-input">
                <option value="">— Todos los vendedores —</option>
                ${k.map(t=>`<option value="${t.id}">${a(t.name)} (${t.type==="EMPLEADO"?"Empleado":"Indep."})</option>`).join("")}
              </select>
            </div>
            <div class="form-group mb-0 md:col-span-2">
              <label class="form-label font-bold">Desde</label>
              <input id="comm-rep-from" type="date" class="form-input" value="${window.todayStr().slice(0,8)}01">
            </div>
            <div class="form-group mb-0 md:col-span-2">
              <label class="form-label font-bold">Hasta</label>
              <input id="comm-rep-to" type="date" class="form-input" value="${window.todayStr()}">
            </div>
            <div class="form-group mb-0 md:col-span-2">
              <label class="form-label font-bold">Simular Esquema</label>
              <select id="comm-rep-scheme" class="form-input">
                <option value="">(Según vendedor / global)</option>
                ${g.filter(t=>t.active).map(t=>`<option value="${t.id}">${a(t.name)}</option>`).join("")}
              </select>
            </div>
            <div class="flex flex-wrap gap-2 md:col-span-3 justify-end">
              <button class="btn btn-primary" id="btn-comm-run"><i class="fas fa-play mr-1"></i> Calcular</button>
              <button class="btn btn-outline" id="btn-comm-excel" disabled><i class="fas fa-file-excel mr-1"></i> Excel</button>
              <button class="btn btn-success" id="btn-comm-settle" disabled style="background:var(--color-success);color:#fff"><i class="fas fa-lock mr-1"></i> Liquidar</button>
            </div>
          </div>
        </div>

        <div id="comm-rep-kpis" class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5" style="display:none"></div>

        <div class="rounded-2xl border overflow-hidden" style="background:var(--bg-panel);border-color:var(--border-soft)">
          <div class="overflow-x-auto">
            <table class="data-table" id="comm-table-results">
              <thead>
                <tr>
                  <th style="width:36px"><input type="checkbox" id="comm-check-all" title="Seleccionar pendientes"></th>
                  <th>Factura / Recibo</th>
                  <th>Fecha</th>
                  <th>Vendedor</th>
                  <th>Esquema / Regla</th>
                  <th class="text-right">Base Neta</th>
                  <th class="text-right">Días</th>
                  <th class="text-right">% Com.</th>
                  <th class="text-right">Comisión</th>
                  <th>Estado Corte</th>
                </tr>
              </thead>
              <tbody id="comm-tbody-results">
                <tr><td colspan="10" class="text-center py-10" style="color:var(--text-tertiary)"><i class="fas fa-circle-info mr-2"></i>Selecciona filtros y haz clic en Calcular.</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 2. PESTAÑA HISTORIAL DE LIQUIDACIONES -->
      <div id="comm-sect-settlements" class="comm-tab-panel" style="display:none">
        <div class="rounded-2xl border overflow-hidden" style="background:var(--bg-panel);border-color:var(--border-soft)">
          <div class="overflow-x-auto">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Código Corte</th>
                  <th>Vendedor</th>
                  <th>Naturaleza</th>
                  <th>Período</th>
                  <th class="text-right">Bruto</th>
                  <th class="text-right">Retefuente</th>
                  <th class="text-right">Neto a Pagar</th>
                  <th>Integración</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                ${$.length?$.map(t=>{var c,v;return`
                  <tr>
                    <td class="font-mono font-bold" style="color:var(--brand-primary)">${a(t.code)}</td>
                    <td class="font-medium">${a(((v=(c=t.expand)==null?void 0:c.seller_id)==null?void 0:v.name)||"Vendedor")}</td>
                    <td><span class="badge ${t.seller_type==="EMPLEADO"?"badge-blue":"badge-orange"}">${a(t.seller_type)}</span></td>
                    <td class="text-xs">${a(t.period_from)} → ${a(t.period_to)}</td>
                    <td class="text-right font-semibold">${s(t.gross_commission)}</td>
                    <td class="text-right text-xs" style="color:var(--color-danger)">${t.retefuente_amount>0?"-"+s(t.retefuente_amount):"$0"}</td>
                    <td class="text-right font-extrabold" style="color:var(--color-success)">${s(t.net_payable)}</td>
                    <td class="text-xs">
                      ${t.transaction_id?'<span class="badge badge-green">PUC</span>':""}
                      ${t.payroll_novelty_id?'<span class="badge badge-blue">Nómina</span>':""}
                      ${!t.transaction_id&&!t.payroll_novelty_id?'<span class="text-gray-400">—</span>':""}
                    </td>
                    <td><span class="badge ${t.status==="voided"?"badge-gray":t.status==="accounted"?"badge-green":"badge-blue"}">${a(window.translateStatus?window.translateStatus(t.status):t.status)}</span></td>
                    <td>
                      ${t.status!=="voided"?`<button class="btn btn-danger btn-sm" onclick="window.voidCommSettlement('${t.id}')"><i class="fas fa-ban"></i> Anular</button>`:'<span class="text-xs text-gray-400">Anulada</span>'}
                    </td>
                  </tr>
                `}).join(""):'<tr><td colspan="10" class="text-center py-10" style="color:var(--text-tertiary)">No hay liquidaciones registradas.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 3. PESTAÑA ESQUEMAS Y REGLAS -->
      <div id="comm-sect-schemes" class="comm-tab-panel" style="display:none">
        <div class="flex justify-between items-center mb-3">
          <div>
            <h4 class="font-bold" style="color:var(--text-strong)"><i class="fas fa-layer-group mr-1" style="color:var(--brand-primary)"></i> Esquemas de Cálculo (Métodos y Tablas de Días)</h4>
            <p class="text-xs" style="color:var(--text-muted)">Define cómo se causa la comisión: por venta, por recaudo proporcional o escalonada según días de recaudo/mora.</p>
          </div>
          <button class="btn btn-primary btn-sm" id="btn-new-scheme"><i class="fas fa-plus mr-1"></i> Nuevo Esquema</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          ${g.length?g.map(t=>{let c=[];try{c=typeof t.time_brackets=="string"?JSON.parse(t.time_brackets):t.time_brackets||[]}catch{}return`
              <div class="rounded-2xl border p-4 transition-all hover:shadow-md" style="background:var(--bg-panel);border-color:var(--border-soft)">
                <div class="flex justify-between items-start mb-2">
                  <div>
                    <h5 class="font-bold text-sm" style="color:var(--text-strong)">${a(t.name)}</h5>
                    <span class="badge ${t.basis==="venta_facturada"?"badge-blue":t.basis==="recaudo_escalonado"?"badge-orange":"badge-green"} mt-1">${a(t.basis)}</span>
                  </div>
                  <button class="btn btn-outline btn-sm" onclick="window.editCommScheme('${t.id}')"><i class="fas fa-pen"></i></button>
                </div>
                ${t.basis==="recaudo_escalonado"&&c.length?`
                  <div class="flex flex-wrap gap-1 mt-3">
                    ${c.map(v=>`<span class="text-[11px] px-2 py-0.5 rounded-full font-semibold" style="background:var(--brand-primary-soft);color:var(--brand-primary)">${v.min_days}-${v.max_days}d: ${v.rate}%</span>`).join("")}
                  </div>
                `:`<p class="text-xs mt-2" style="color:var(--text-muted)">Ref: ${a(t.time_reference||"emision_factura")} · Neto sin IVA</p>`}
              </div>
            `}).join(""):'<div class="col-span-3 rounded-2xl border p-6 text-center text-sm" style="color:var(--text-tertiary);border-color:var(--border-soft)">No hay esquemas creados. Se usará el estándar global.</div>'}
        </div>

        <div class="flex justify-between items-center mb-3">
          <h4 class="font-bold" style="color:var(--text-strong)"><i class="fas fa-scale-balanced mr-1" style="color:var(--brand-blue)"></i> Reglas de Tarifa por Prioridad</h4>
          <button class="btn btn-primary btn-sm" id="btn-new-rule"><i class="fas fa-plus mr-1"></i> Nueva Regla</button>
        </div>
        <div class="rounded-2xl border overflow-hidden" style="background:var(--bg-panel);border-color:var(--border-soft)">
          <table class="data-table">
            <thead>
              <tr>
                <th class="text-center">Prioridad</th>
                <th>Nombre Regla</th>
                <th>Tipo Aplicación</th>
                <th>Vendedor</th>
                <th>Producto / Categoría</th>
                <th class="text-right">% Base</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${_.length?_.map(t=>{var c,v;return`
                <tr>
                  <td class="text-center font-mono font-bold">${t.priority??100}</td>
                  <td class="font-semibold">${a(t.name)}</td>
                  <td><span class="badge ${t.type==="total_sale"?"badge-blue":t.type==="per_category"?"badge-green":"badge-orange"}">${a(t.type)}</span></td>
                  <td>${(c=t.expand)!=null&&c.seller_id?a(t.expand.seller_id.name):'<span class="text-gray-400">— Global —</span>'}</td>
                  <td>${(v=t.expand)!=null&&v.product_id?`[${a(t.expand.product_id.code)}] ${a(t.expand.product_id.name)}`:t.category_name?`Cat: ${a(t.category_name)}`:'<span class="text-gray-400">— Todos —</span>'}</td>
                  <td class="text-right font-bold" style="color:var(--brand-blue)">${t.rate}%</td>
                  <td>${t.active?'<span class="badge badge-green">Activa</span>':'<span class="badge badge-gray">Inactiva</span>'}</td>
                  <td>
                    <div class="flex gap-2">
                      <button class="btn btn-outline btn-sm" onclick="window.editCommRule('${t.id}')"><i class="fas fa-pen"></i></button>
                      <button class="btn btn-danger btn-sm" onclick="window.toggleCommRule('${t.id}', ${t.active?"false":"true"})">
                        <i class="fas ${t.active?"fa-ban":"fa-check"}"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `}).join(""):'<tr><td colspan="8" class="text-center py-10" style="color:var(--text-tertiary)">No hay reglas de comisión configuradas.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <!-- 4. PESTAÑA CONFIGURACIÓN CONTABLE (PUC) -->
      <div id="comm-sect-settings" class="comm-tab-panel" style="display:none">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="rounded-2xl border p-6" style="background:var(--bg-panel);border-color:var(--border-soft)">
            <h4 class="font-bold mb-4" style="color:var(--text-strong)"><i class="fas fa-sliders mr-2" style="color:var(--brand-primary)"></i> Parámetros Generales</h4>
            <div class="form-group">
              <label class="form-label font-bold">1. Base Global por Defecto</label>
              <select id="comm-cfg-basis" class="form-input">
                <option value="facturada" ${u.basis==="facturada"?"selected":""}>Venta Facturada (Emisión)</option>
                <option value="cobrada" ${u.basis==="cobrada"?"selected":""}>Venta Cobrada (Recaudos)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label font-bold">2. Método de Valoración</label>
              <select id="comm-cfg-method" class="form-input">
                <option value="dinamico" ${u.method==="dinamico"?"selected":""}>Cálculo Dinámico (Reglas vigentes)</option>
                <option value="historico" ${u.method==="historico"?"selected":""}>Histórico (Congela tarifa al facturar)</option>
              </select>
            </div>
            <div class="flex justify-end mt-4">
              <button class="btn btn-primary" id="btn-save-comm-settings"><i class="fas fa-floppy-disk mr-1"></i> Guardar Generales</button>
            </div>
          </div>

          <div class="rounded-2xl border p-6" style="background:var(--bg-panel);border-color:var(--border-soft)">
            <h4 class="font-bold mb-4" style="color:var(--text-strong)"><i class="fas fa-book mr-2" style="color:var(--brand-teal)"></i> Mapeo Contable PUC (Colombia)</h4>
            <div class="grid grid-cols-2 gap-3 text-sm">
              <div class="form-group">
                <label class="form-label font-bold">Gasto Empleado (Débito)</label>
                <input id="acc-emp-debit" class="form-input font-mono" value="${a(i.emp_debit_code)}">
              </div>
              <div class="form-group">
                <label class="form-label font-bold">Por Pagar Empleado (Crédito)</label>
                <input id="acc-emp-credit" class="form-input font-mono" value="${a(i.emp_credit_code)}">
              </div>
              <div class="form-group">
                <label class="form-label font-bold">Gasto Indep. (Débito)</label>
                <input id="acc-ind-debit" class="form-input font-mono" value="${a(i.ind_debit_code)}">
              </div>
              <div class="form-group">
                <label class="form-label font-bold">CxP Indep. (Crédito)</label>
                <input id="acc-ind-credit" class="form-input font-mono" value="${a(i.ind_credit_code)}">
              </div>
              <div class="form-group">
                <label class="form-label font-bold">Retefuente Comisiones</label>
                <input id="acc-rete-credit" class="form-input font-mono" value="${a(i.rete_credit_code)}">
              </div>
              <div class="form-group">
                <label class="form-label font-bold">% Retefuente Default</label>
                <input id="acc-rete-rate" type="number" step="0.1" class="form-input" value="${i.default_rete_rate}">
              </div>
            </div>
            <div class="flex justify-end mt-4">
              <button class="btn btn-primary" id="btn-save-comm-accounting"><i class="fas fa-floppy-disk mr-1"></i> Guardar Mapeo PUC</button>
            </div>
          </div>
        </div>
      </div>

      <!-- DRAWER AUDITORÍA DE FACTURA -->
      <div id="comm-audit-drawer" class="fixed inset-y-0 right-0 w-full max-w-md shadow-2xl z-50 p-6 overflow-y-auto transition-transform" style="display:none;background:var(--bg-panel);border-left:1px solid var(--border-soft)">
        <div class="flex justify-between items-center mb-4 pb-3 border-b" style="border-color:var(--border-soft)">
          <h4 class="font-bold text-base" style="color:var(--text-strong)">Desglose de Cálculo</h4>
          <button class="btn btn-outline btn-sm" onclick="document.getElementById('comm-audit-drawer').style.display='none'"><i class="fas fa-xmark"></i></button>
        </div>
        <div id="comm-audit-drawer-body" class="space-y-3 text-sm"></div>
      </div>
    `,(r=document.getElementById("btn-save-comm-settings"))==null||r.addEventListener("click",async()=>{const t=document.getElementById("comm-cfg-basis").value,c=document.getElementById("comm-cfg-method").value;await A(B,{basis:t,method:c},"Configuración de comisiones actualizada"),window.showToast("Parámetros globales guardados.","success"),h(e)}),(b=document.getElementById("btn-save-comm-accounting"))==null||b.addEventListener("click",async()=>{const t={emp_debit_code:document.getElementById("acc-emp-debit").value.trim(),emp_credit_code:document.getElementById("acc-emp-credit").value.trim(),ind_debit_code:document.getElementById("acc-ind-debit").value.trim(),ind_credit_code:document.getElementById("acc-ind-credit").value.trim(),rete_credit_code:document.getElementById("acc-rete-credit").value.trim(),default_rete_rate:parseFloat(document.getElementById("acc-rete-rate").value)||11};await A(S,t,"Mapeo contable PUC de comisiones actualizado"),window.showToast("Mapeo contable PUC guardado.","success"),h(e)}),(n=document.getElementById("btn-new-rule"))==null||n.addEventListener("click",()=>window.openCommRuleForm(null,()=>h(e),k,y,g,C)),(f=document.getElementById("btn-new-scheme"))==null||f.addEventListener("click",()=>window.openCommSchemeForm(null,()=>h(e))),(m=document.getElementById("btn-comm-run"))==null||m.addEventListener("click",()=>window.runCommissionsPreview(u)),(o=document.getElementById("btn-comm-excel"))==null||o.addEventListener("click",()=>{if(!x.length)return;const t=[{label:"Factura",key:"invoice_number"},{label:"Fecha Factura",key:"invoice_date"},{label:"Recibo",key:"receipt_number"},{label:"Fecha Recaudo",key:"receipt_date"},{label:"Vendedor",key:"seller_name"},{label:"Naturaleza",key:"seller_type"},{label:"Esquema",key:"scheme_name"},{label:"Base Neta COP",key:"base_amount"},{label:"Días",key:"days_elapsed"},{label:"Tarifa %",key:"applied_rate"},{label:"Comisión COP",key:"commission_amount"},{label:"Corte",key:"settled_code"}];window.exportToExcel(x,t,"Reporte_Comisiones")}),(p=document.getElementById("btn-comm-settle"))==null||p.addEventListener("click",()=>window.openSettleModal(i,()=>{window.runCommissionsPreview(u)})),(d=document.getElementById("comm-check-all"))==null||d.addEventListener("change",t=>{const c=!!t.target.checked;document.querySelectorAll(".comm-row-chk:not(:disabled)").forEach(v=>{v.checked=c})}),window.editCommRule=t=>{const c=_.find(v=>v.id===t);c&&window.openCommRuleForm(c,()=>h(e),k,y,g,C)},window.editCommScheme=t=>{const c=g.find(v=>v.id===t);c&&window.openCommSchemeForm(c,()=>h(e))},window.toggleCommRule=async(t,c)=>{await l.update("commission_rules",t,{active:c}),window.showToast("Estado de regla actualizado.","success"),h(e)},window.voidCommSettlement=async t=>{if(confirm("¿Confirmas anular esta liquidación? Se liberarán las facturas/recibos y se anulará el asiento PUC si existe."))try{await T("/api/gravy/commissions/void",{settlement_id:t}),window.showToast("Liquidación anulada correctamente.","success"),h(e)}catch(c){window.showToast(c.message,"error")}}}catch(u){e.innerHTML=`<div class="p-8 text-center" style="color:var(--color-danger)"><i class="fas fa-circle-exclamation mr-2"></i>${a(u.message)}</div>`}}window.switchCommTab=function(e){document.querySelectorAll(".comm-tab-panel").forEach(l=>l.style.display="none"),document.querySelectorAll(".tab-btn").forEach(l=>l.classList.remove("active"));const a=document.getElementById(`comm-sect-${e}`),s=document.getElementById(`tab-btn-${e}`);a&&(a.style.display="block"),s&&s.classList.add("active")};window.runCommissionsPreview=async function(e){const a=window.esc,s=window.fmt,l=document.getElementById("comm-rep-seller").value,r=document.getElementById("comm-rep-from").value,b=document.getElementById("comm-rep-to").value,n=document.getElementById("comm-rep-scheme").value,f=document.getElementById("btn-comm-run"),m=document.getElementById("comm-tbody-results");if(!r||!b){window.showToast("Define el rango de fechas.","warning");return}f.disabled=!0,m&&(m.innerHTML='<tr><td colspan="10" class="text-center py-10" style="color:var(--text-tertiary)"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando comisiones en motor unificado...</td></tr>');try{const o=await T("/api/gravy/commissions/preview",{seller_id:l,from_date:r,to_date:b,method:e.method,scheme_id:n});x=o.rows||[],E=o.summary||{};const p=document.getElementById("comm-rep-kpis");p&&(p.style.display="grid",p.innerHTML=`
        ${I("Base Neta Comisionable",s(E.total_base||0),"fas fa-file-invoice","var(--brand-primary)","var(--brand-primary-light)")}
        ${I("Recaudo Efectivo",s(E.total_collected||0),"fas fa-sack-dollar","var(--brand-teal)","var(--brand-teal-soft)")}
        ${I("Comisiones Totales",s(E.total_commission||0),"fas fa-percent","var(--brand-blue)","var(--brand-blue-soft)")}
        ${I("Ítems Pendientes / Liquidados",`${E.pending_count||0} / ${E.settled_count||0}`,"fas fa-list-check","var(--color-warning)","var(--color-warning-bg)")}
      `),m&&(x.length?m.innerHTML=x.map((d,u)=>`
          <tr class="hover:bg-slate-50 cursor-pointer" onclick="window.inspectCommRow(${u})">
            <td onclick="event.stopPropagation()">
              <input type="checkbox" class="comm-row-chk" data-idx="${u}" ${d.settled_code?"disabled":"checked"}>
            </td>
            <td>
              <div class="font-mono font-bold text-xs" style="color:var(--brand-primary)">${a(d.invoice_number)}</div>
              ${d.receipt_number?`<div class="text-[11px]" style="color:var(--text-muted)">Rec: ${a(d.receipt_number)}</div>`:""}
            </td>
            <td class="text-xs">${a(d.receipt_date||d.invoice_date)}</td>
            <td>
              <div class="font-medium text-xs">${a(d.seller_name)}</div>
              <span class="text-[10px]" style="color:var(--text-muted)">${a(d.seller_type)}</span>
            </td>
            <td>
              <div class="text-xs font-semibold">${a(d.scheme_name)}</div>
              <div class="text-[11px]" style="color:var(--text-muted)">${a(d.bracket_label)}</div>
            </td>
            <td class="text-right font-medium">${s(d.base_amount)}</td>
            <td class="text-right text-xs">${d.days_elapsed}d</td>
            <td class="text-right font-bold" style="color:var(--brand-blue)">${d.applied_rate}%</td>
            <td class="text-right font-extrabold" style="color:var(--color-success)">${s(d.commission_amount)}</td>
            <td>
              ${d.settled_code?`<span class="badge badge-gray"><i class="fas fa-lock mr-1"></i>${a(d.settled_code)}</span>`:'<span class="badge badge-green">Pendiente</span>'}
            </td>
          </tr>
        `).join(""):m.innerHTML='<tr><td colspan="10" class="text-center py-10" style="color:var(--text-tertiary)">No se encontraron comisiones para los filtros seleccionados.</td></tr>'),document.getElementById("btn-comm-excel").disabled=x.length===0,document.getElementById("btn-comm-settle").disabled=(E.pending_count||0)===0}catch(o){m&&(m.innerHTML=`<tr><td colspan="10" class="text-center py-10" style="color:var(--color-danger)">${a(o.message)}</td></tr>`),window.showToast(o.message,"error")}finally{f.disabled=!1}};window.inspectCommRow=function(e){const a=x[e];if(!a)return;const s=window.fmt,l=window.esc,r=document.getElementById("comm-audit-drawer"),b=document.getElementById("comm-audit-drawer-body");!r||!b||(b.innerHTML=`
    <div class="p-3 rounded-xl" style="background:var(--bg-soft)">
      <div class="text-xs font-bold uppercase" style="color:var(--brand-primary)">Factura ${l(a.invoice_number)}</div>
      <div class="font-semibold">${l(a.customer_name)}</div>
      <div class="text-xs" style="color:var(--text-muted)">Vendedor: ${l(a.seller_name)} (${l(a.seller_type)})</div>
    </div>
    <div class="space-y-2 border-t pt-3" style="border-color:var(--border-soft)">
      <div class="flex justify-between"><span>Subtotal bruto factura:</span><strong>${s(a.raw_subtotal)}</strong></div>
      <div class="flex justify-between"><span>Devoluciones / Notas Crédito:</span><strong style="color:var(--color-danger)">-${s(a.returned_subtotal)}</strong></div>
      <div class="flex justify-between"><span>Base Neta aplicada:</span><strong>${s(a.base_amount)}</strong></div>
      <div class="flex justify-between"><span>Esquema / Regla:</span><strong>${l(a.scheme_name)} / ${l(a.rule_name)}</strong></div>
      <div class="flex justify-between"><span>Tramo temporal:</span><strong>${l(a.bracket_label)} (${a.days_elapsed} días)</strong></div>
      <div class="flex justify-between"><span>Tarifa aplicada:</span><strong>${a.applied_rate}%</strong></div>
      <div class="flex justify-between text-base border-t pt-2" style="border-color:var(--border-soft)">
        <span>Comisión calculada:</span><strong style="color:var(--color-success)">${s(a.commission_amount)}</strong>
      </div>
    </div>
  `,r.style.display="block")};window.openSettleModal=function(e,a){var u;const l=Array.from(document.querySelectorAll(".comm-row-chk:checked")).map(i=>Number(i.dataset.idx)).map(i=>x[i]).filter(i=>i&&!i.settled_code);if(!l.length){window.showToast("Selecciona al menos un ítem pendiente para liquidar.","warning");return}const r=Array.from(new Set(l.map(i=>i.seller_id)));if(r.length>1){window.showToast("Para generar un corte contable, filtra o selecciona ítems de un solo vendedor.","warning");return}const b=l[0].seller_name,n=l[0].seller_type,f=l.reduce((i,g)=>i+Number(g.commission_amount||0),0),m=document.getElementById("comm-rep-from").value,o=document.getElementById("comm-rep-to").value,p=`
    <div class="space-y-4 text-sm">
      <div class="p-3 rounded-xl" style="background:var(--bg-soft)">
        <div><strong>Vendedor:</strong> ${window.esc(b)} <span class="badge badge-blue">${n}</span></div>
        <div><strong>Ítems seleccionados:</strong> ${l.length} · <strong>Bruto:</strong> ${window.fmt(f)}</div>
      </div>
      ${n==="INDEPENDIENTE"?`
        <div class="form-group">
          <label class="form-label font-bold">% Retención en la Fuente</label>
          <input id="settle-rete" type="number" step="0.1" class="form-input" value="${e.default_rete_rate}">
        </div>
      `:`
        <label class="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" id="settle-payroll" checked>
          <span>Enviar automáticamente como novedad <strong>COMISION</strong> al período de Nómina abierto</span>
        </label>
      `}
      <label class="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" id="settle-account" checked>
        <span>Generar causación contable automática en PUC</span>
      </label>
      <div class="form-group">
        <label class="form-label font-bold">Notas del corte</label>
        <input id="settle-notes" class="form-input" placeholder="Ej: Corte quincenal de comisiones">
      </div>
    </div>
  `;window.openModal("Generar Corte y Liquidación de Comisiones",p,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-confirm-settle"><i class="fas fa-check mr-1"></i> Confirmar Liquidación</button>
  `),(u=document.getElementById("btn-confirm-settle"))==null||u.addEventListener("click",async()=>{var g,_,w;const i=document.getElementById("btn-confirm-settle");i.disabled=!0;try{const y=n==="INDEPENDIENTE"&&parseFloat(document.getElementById("settle-rete").value)||0,$=n==="EMPLEADO"&&!!((g=document.getElementById("settle-payroll"))!=null&&g.checked),k=!!((_=document.getElementById("settle-account"))!=null&&_.checked),C=((w=document.getElementById("settle-notes"))==null?void 0:w.value)||"",t=await T("/api/gravy/commissions/settle",{seller_id:r[0],period_from:m,period_to:o,items:l,retefuente_rate:y,send_to_payroll:$,auto_account:k,notes:C});window.closeModal(),window.showToast(`Liquidación ${t.code} generada por ${window.fmt(t.net_payable)}.`,"success"),a()}catch(y){window.showToast(y.message,"error"),i.disabled=!1}})};window.openCommSchemeForm=function(e=null,a){var r,b;let s=[];try{s=e!=null&&e.time_brackets?typeof e.time_brackets=="string"?JSON.parse(e.time_brackets):e.time_brackets:[{min_days:0,max_days:30,rate:5},{min_days:31,max_days:60,rate:3},{min_days:61,max_days:999,rate:0}]}catch{s=[]}const l=`
    <div class="space-y-4 text-sm">
      <div class="form-group">
        <label class="form-label font-bold">Nombre del Esquema *</label>
        <input id="sch-name" class="form-input" value="${window.esc((e==null?void 0:e.name)||"")}" placeholder="Ej: Recaudo Escalonado 30/60d">
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label font-bold">Método de Cálculo *</label>
          <select id="sch-basis" class="form-input">
            <option value="venta_facturada" ${(e==null?void 0:e.basis)==="venta_facturada"?"selected":""}>Por Venta Facturada</option>
            <option value="recaudo_proporcional" ${(e==null?void 0:e.basis)==="recaudo_proporcional"?"selected":""}>Por Recaudo Proporcional</option>
            <option value="recaudo_escalonado" ${(e==null?void 0:e.basis)==="recaudo_escalonado"?"selected":""}>Por Recaudo Variable según Días</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Referencia de Días</label>
          <select id="sch-tref" class="form-input">
            <option value="emision_factura" ${(e==null?void 0:e.time_reference)!=="vencimiento_mora"?"selected":""}>Desde Fecha de Emisión</option>
            <option value="vencimiento_mora" ${(e==null?void 0:e.time_reference)==="vencimiento_mora"?"selected":""}>Días de Mora (desde Vencimiento)</option>
          </select>
        </div>
      </div>
      <div>
        <div class="flex justify-between items-center mb-2">
          <label class="form-label font-bold mb-0">Tabla de Porcentajes por Tiempo de Recaudo</label>
          <button type="button" class="btn btn-outline btn-sm" id="btn-add-bracket"><i class="fas fa-plus"></i> Tramo</button>
        </div>
        <div id="sch-brackets-list" class="space-y-2">
          ${s.map(n=>R(n)).join("")}
        </div>
      </div>
      <label class="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" id="sch-active" ${(e==null?void 0:e.active)!==!1?"checked":""}>
        <span>Esquema activo</span>
      </label>
    </div>
  `;window.openModal(e?"Editar Esquema de Comisión":"Nuevo Esquema de Comisión",l,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-scheme"><i class="fas fa-floppy-disk mr-1"></i> Guardar Esquema</button>
  `),(r=document.getElementById("btn-add-bracket"))==null||r.addEventListener("click",()=>{var n;(n=document.getElementById("sch-brackets-list"))==null||n.insertAdjacentHTML("beforeend",R({min_days:0,max_days:30,rate:0}))}),(b=document.getElementById("btn-save-scheme"))==null||b.addEventListener("click",async()=>{const n=document.getElementById("sch-name").value.trim(),f=document.getElementById("sch-basis").value,m=document.getElementById("sch-tref").value,o=!!document.getElementById("sch-active").checked,p=Array.from(document.querySelectorAll(".sch-bracket-row")).map(i=>({min_days:Number(i.querySelector(".br-min").value||0),max_days:Number(i.querySelector(".br-max").value||999),rate:Number(i.querySelector(".br-rate").value||0)}));if(!n)return window.showToast("El nombre es obligatorio.","warning");const d={name:n,basis:f,time_reference:m,time_brackets:p,tax_treatment:"neto_sin_iva",include_withholdings_as_collected:!0,active:o},u=window.pb;e!=null&&e.id?await u.update("commission_schemes",e.id,d):await u.create("commission_schemes",d),window.closeModal(),window.showToast("Esquema guardado.","success"),a()})};function R(e){return`
    <div class="sch-bracket-row grid grid-cols-4 gap-2 items-center">
      <input type="number" class="form-input br-min" value="${e.min_days??0}" placeholder="Desde (d)">
      <input type="number" class="form-input br-max" value="${e.max_days??30}" placeholder="Hasta (d)">
      <input type="number" step="0.01" class="form-input br-rate" value="${e.rate??0}" placeholder="%">
      <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()"><i class="fas fa-trash"></i></button>
    </div>
  `}window.openCommRuleForm=function(e=null,a,s,l,r,b){var m;const n=window.esc,f=`
    <div class="space-y-4 text-sm">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div class="form-group md:col-span-2">
          <label class="form-label font-bold">Nombre de la Regla *</label>
          <input id="rule-name" class="form-input" value="${n((e==null?void 0:e.name)||"")}">
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Prioridad (1 = mayor)</label>
          <input id="rule-priority" type="number" min="1" class="form-input" value="${(e==null?void 0:e.priority)??10}">
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label font-bold">Tipo de Regla *</label>
          <select id="rule-type" class="form-input" onchange="window.onRuleTypeChange(this.value)">
            <option value="total_sale" ${(e==null?void 0:e.type)==="total_sale"?"selected":""}>Total de la Venta</option>
            <option value="per_product" ${(e==null?void 0:e.type)==="per_product"?"selected":""}>Por Producto Específico</option>
            <option value="per_category" ${(e==null?void 0:e.type)==="per_category"?"selected":""}>Por Categoría de Producto</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Porcentaje Base (%) *</label>
          <input id="rule-rate" type="number" min="0" max="100" step="0.01" class="form-input" value="${(e==null?void 0:e.rate)??""}">
        </div>
      </div>

      <div class="form-group" id="rule-product-wrap" style="${(e==null?void 0:e.type)==="per_product"?"":"display:none"}">
        <label class="form-label font-bold">Producto Asociado</label>
        <select id="rule-product" class="form-input">
          <option value="">— Seleccionar Producto —</option>
          ${l.map(o=>`<option value="${o.id}" ${(e==null?void 0:e.product_id)===o.id?"selected":""}>[${n(o.code)}] ${n(o.name)}</option>`).join("")}
        </select>
      </div>

      <div class="form-group" id="rule-category-wrap" style="${(e==null?void 0:e.type)==="per_category"?"":"display:none"}">
        <label class="form-label font-bold">Categoría</label>
        <select id="rule-category" class="form-input">
          <option value="">— Seleccionar Categoría —</option>
          ${b.map(o=>`<option value="${n(o)}" ${(e==null?void 0:e.category_name)===o?"selected":""}>${n(o)}</option>`).join("")}
        </select>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label font-bold">Vendedor (vacío = Global)</label>
          <select id="rule-seller" class="form-input">
            <option value="">— Todos —</option>
            ${s.map(o=>`<option value="${o.id}" ${(e==null?void 0:e.seller_id)===o.id?"selected":""}>${n(o.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label font-bold">Esquema asociado (opcional)</label>
          <select id="rule-scheme" class="form-input">
            <option value="">— Heredar del vendedor —</option>
            ${r.map(o=>`<option value="${o.id}" ${(e==null?void 0:e.scheme_id)===o.id?"selected":""}>${n(o.name)}</option>`).join("")}
          </select>
        </div>
      </div>
    </div>
  `;window.openModal(e?"Editar Regla de Comisión":"Nueva Regla de Comisión",f,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-rule"><i class="fas fa-floppy-disk mr-1"></i> Guardar Regla</button>
  `),window.onRuleTypeChange=o=>{const p=document.getElementById("rule-product-wrap"),d=document.getElementById("rule-category-wrap");p&&(p.style.display=o==="per_product"?"block":"none"),d&&(d.style.display=o==="per_category"?"block":"none")},(m=document.getElementById("btn-save-rule"))==null||m.addEventListener("click",async()=>{const o=document.getElementById("rule-name").value.trim(),p=parseInt(document.getElementById("rule-priority").value,10)||10,d=document.getElementById("rule-type").value,u=parseFloat(document.getElementById("rule-rate").value),i=document.getElementById("rule-product").value||null,g=document.getElementById("rule-category").value||"",_=document.getElementById("rule-seller").value||null,w=document.getElementById("rule-scheme").value||null;if(!o||isNaN(u))return window.showToast("Nombre y porcentaje son obligatorios.","warning");const y={name:o,priority:p,type:d,rate:u,product_id:d==="per_product"?i:null,category_name:d==="per_category"?g:"",seller_id:_,scheme_id:w,active:(e==null?void 0:e.active)!==!1},$=window.pb;e!=null&&e.id?await $.update("commission_rules",e.id,y):await $.create("commission_rules",y),window.closeModal(),window.showToast("Regla guardada.","success"),a()})};function I(e,a,s,l,r){return`
    <div class="stat-card rounded-2xl border p-4 transition-all hover:shadow-md" style="background:var(--bg-panel);border-color:var(--border-soft)">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-[11px] font-bold uppercase tracking-wider" style="color:var(--text-muted)">${window.esc(e)}</span>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style="color:${l};background:${r}">
          <i class="${s}"></i>
        </div>
      </div>
      <p class="text-xl font-extrabold tracking-tight" style="color:var(--text-strong)">${window.esc(String(a))}</p>
    </div>
  `}window.renderComisiones=h;export{h as renderComisiones};
