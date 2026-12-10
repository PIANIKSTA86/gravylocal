let Fe="diagnostico";const O={accounts:[],filteredAccounts:[],page:1,perPage:50,search:""},qe={2022:38004,2023:42412,2024:47065,2025:49799,2026:52374,2027:55e3},Ue=50,he="fixed_assets_depreciation_config",ue={start_policy:"calendar_days",reference_date:"start_service_date",allow_immediate_50uvt:!0,auto_suggest_50uvt:!1,custom_uvt_value:0,rounding_mode:"round_peso",default_tx_type_id:""};let ne=null;function $e(t){const e=["calendar_days","commercial_30","full_purchase_month","next_month"],s=["start_service_date","purchase_date"],n=["round_peso","decimals_2"];return{start_policy:e.includes(t==null?void 0:t.start_policy)?t.start_policy:ue.start_policy,reference_date:s.includes(t==null?void 0:t.reference_date)?t.reference_date:ue.reference_date,allow_immediate_50uvt:(t==null?void 0:t.allow_immediate_50uvt)!==!1,auto_suggest_50uvt:(t==null?void 0:t.auto_suggest_50uvt)===!0,custom_uvt_value:Math.max(0,Number((t==null?void 0:t.custom_uvt_value)||0)),rounding_mode:n.includes(t==null?void 0:t.rounding_mode)?t.rounding_mode:ue.rounding_mode,default_tx_type_id:String((t==null?void 0:t.default_tx_type_id)||"")}}function be(){return ne||ue}async function ce(t=!1){var e,s;if(ne&&!t)return ne;try{const n=await((s=(e=window.API)==null?void 0:e.getSetting)==null?void 0:s.call(e,he));if(n){const o=typeof n=="string"?JSON.parse(n):n;return ne=$e(o),ne}}catch{}return ne={...ue},ne}async function Oe(t){var s,n;const e=$e(t);return await((n=(s=window.API)==null?void 0:s.setSetting)==null?void 0:n.call(s,he,JSON.stringify(e))),ne=e,e}function ae(t,e="round_peso"){return isFinite(t)?e==="decimals_2"?Math.round(t*100)/100:Math.round(t):0}function xe(t){switch(t){case"calendar_days":return"Proporcional (Días calendario)";case"commercial_30":return"Proporcional (Base 30 días)";case"full_purchase_month":return"Mes completo en compra";case"next_month":return"Mes vencido (Mes siguiente)";default:return"Proporcional (Días calendario)"}}function me(){var e;const t=String(((e=pb.currentUser)==null?void 0:e.role)||"").toLowerCase();return["superadmin","administrador","admin","contador"].includes(t)||can("canDelete")}function Ie(t){const e=Math.max(0,Number((t==null?void 0:t.cost)||0)),s=(t==null?void 0:t.is_depreciable)!==!1,n=s&&(t==null?void 0:t.is_immediate_depreciation)===!0,o=n?0:Math.max(0,Number((t==null?void 0:t.residual_value)||0)),i=Math.max(0,Number((t==null?void 0:t.impairment)||0)),a=s?Math.max(0,e-o):0,d=s?e:0,v=s?Math.min(a,Math.max(Number((t==null?void 0:t.initial_depreciation_niif)||0),Number((t==null?void 0:t.accumulated_depreciation_niif)||0))):0,l=s?Math.min(d,Math.max(Number((t==null?void 0:t.initial_depreciation_fiscal)||0),Number((t==null?void 0:t.accumulated_depreciation_fiscal)||0))):0,p=Math.max(0,e-v-i),S=Math.max(0,e-l);return{cost:e,isDepr:s,isImmediate:n,residual:o,impairment:i,maxNIIF:a,maxFiscal:d,accumNIIF:v,accumFiscal:l,netNIIF:p,netFiscal:S}}function _e(t,e){let s=new Date().getFullYear();if(typeof t=="number"&&t>2e3)s=t;else if(typeof t=="string"&&t.trim()){const o=t.trim().match(/^(\d{4})/);o&&(s=Number(o[1]))}const n=e&&e>0&&s===2026?e:qe[s]||e||52374;return{year:s,uvtValue:n,limit50Uvt:n*Ue}}async function Ne(){var t,e,s,n,o;try{const i=await ce();if(i.custom_uvt_value>0)return i.custom_uvt_value;const a=await((e=(t=window.API)==null?void 0:t.getSetting)==null?void 0:e.call(t,"nomina_accounting_config"));if(a){const v=typeof a=="string"?JSON.parse(a):a,l=Number(((s=v==null?void 0:v.company_rules)==null?void 0:s.uvt_value)||0);if(l>0)return l}const d=await((o=(n=window.API)==null?void 0:n.getSetting)==null?void 0:o.call(n,"uvt_value"));if(Number(d)>0)return Number(d)}catch{}return 52374}function Ae(t){const[e,s]=t.split("-").map(Number);return isNaN(e)||isNaN(s)?t:s>=12?`${e+1}-01`:`${e}-${String(s+1).padStart(2,"0")}`}function De(t,e=be()){return e.reference_date==="purchase_date"?String((t==null?void 0:t.purchase_date)||(t==null?void 0:t.start_service_date)||(t==null?void 0:t.invoice_date)||"").trim():String((t==null?void 0:t.start_service_date)||(t==null?void 0:t.purchase_date)||(t==null?void 0:t.invoice_date)||"").trim()}function Pe(t,e=be()){const s=De(t,e);if(!s)return null;const n=s.match(/^(\d{4})-(\d{2})/);if(n)return`${n[1]}-${n[2]}`;const o=new Date(s);return isNaN(o.getTime())?null:`${o.getUTCFullYear()}-${String(o.getUTCMonth()+1).padStart(2,"0")}`}function re(t,e=be()){if((t==null?void 0:t.is_depreciable)===!1)return null;const s=Pe(t,e);return s?(t==null?void 0:t.is_immediate_depreciation)===!0?s:e.start_policy==="next_month"?Ae(s):s:null}function de(t,e,s=be()){const n=Number((t==null?void 0:t.cost)||0),o=(t==null?void 0:t.is_immediate_depreciation)===!0,i=o?0:Number((t==null?void 0:t.residual_value)||0),a=De(t,s),d=(t==null?void 0:t.purchase_date)||(t==null?void 0:t.start_service_date)||"",v=Pe(t,s),l=re(t,s),p=Math.max(0,n-i),S=Math.max(0,n),f=Math.min(p,Math.max(Number((t==null?void 0:t.initial_depreciation_niif)||0),Number((t==null?void 0:t.accumulated_depreciation_niif)||0))),x=Math.min(S,Math.max(Number((t==null?void 0:t.initial_depreciation_fiscal)||0),Number((t==null?void 0:t.accumulated_depreciation_fiscal)||0))),g=Math.max(0,p-f),N=Math.max(0,S-x);if((t==null?void 0:t.is_depreciable)===!1)return{eligible:!1,reasonCode:"non_depreciable",reasonLabel:"Catalogado como No Depreciable (NIC 16)",acqDateStr:d,acqPeriod:v,firstEligiblePeriod:null,isImmediate:!1,isProportional:!1,activeDays:0,totalDaysInMonth:0,deprNIIF:0,deprFiscal:0,prevAccumNIIF:f,prevAccumFiscal:x,remainingNIIF:0,remainingFiscal:0,maxNIIF:p,maxFiscal:S};if(l&&e<l){const b=s.start_policy==="next_month"&&v===e,u=b?`Comprado en ${d||v} — Política mes vencido: inicia en ${l}`:`Comprado en ${d||v} (fecha posterior a ${e}) — Inicia en ${l}`;return{eligible:!1,reasonCode:b?"same_month_purchase":"future_purchase",reasonLabel:u,acqDateStr:d,acqPeriod:v,firstEligiblePeriod:l,isImmediate:o,isProportional:!1,activeDays:0,totalDaysInMonth:0,deprNIIF:0,deprFiscal:0,prevAccumNIIF:f,prevAccumFiscal:x,remainingNIIF:g,remainingFiscal:N,maxNIIF:p,maxFiscal:S}}const r=((t==null?void 0:t.last_depreciation_period)||"").trim();if(r&&/^\d{4}-\d{2}$/.test(r)&&e<=r)return{eligible:!1,reasonCode:"already_closed_period",reasonLabel:`Ya registra cierre/depreciación hasta el periodo ${r}`,acqDateStr:d,acqPeriod:v,firstEligiblePeriod:l,isImmediate:o,isProportional:!1,activeDays:0,totalDaysInMonth:0,deprNIIF:0,deprFiscal:0,prevAccumNIIF:f,prevAccumFiscal:x,remainingNIIF:g,remainingFiscal:N,maxNIIF:p,maxFiscal:S};const F=o?1:Math.max(1,Number(t==null?void 0:t.useful_life_niif)||1),w=o?1:Math.max(1,Number(t==null?void 0:t.useful_life_fiscal)||1),M=!o&&(t==null?void 0:t.depreciation_method)==="saldos_decrecientes";let q=0,j=0;if(o)q=p,j=S;else if(M){const b=Math.min(1,2/F),u=Math.min(1,2/w),P=Math.max(0,n-f),h=Math.max(0,n-x);q=Math.min(g,P*b),j=Math.min(N,h*u)}else q=p/F,j=S/w;let W=ae(q,s.rounding_mode),D=ae(j,s.rounding_mode),U=!1,G=0,m=0;if(!o&&v&&e===v&&(s.start_policy==="calendar_days"||s.start_policy==="commercial_30")){const[b,u]=e.split("-"),P=Number(b),h=Number(u),A=new Date(P,h,0).getDate();let L=1;const B=a.match(/^\d{4}-\d{2}-(\d{1,2})/);if(B)L=parseInt(B[1],10);else{const z=new Date(a);isNaN(z.getTime())||(L=z.getUTCDate())}if(s.start_policy==="commercial_30"){m=30;const z=Math.min(Math.max(1,L),30);G=Math.max(1,30-z+1)}else{m=A;const z=Math.min(Math.max(1,L),A);G=A-z+1}if(G<m){U=!0;const z=G/m;W=ae(q*z,s.rounding_mode),D=ae(j*z,s.rounding_mode)}}const c=Math.min(W,g),E=Math.min(D,N);return c<=0&&E<=0?{eligible:!1,reasonCode:"fully_depreciated",reasonLabel:"Vida útil agotada (100% depreciado en libros)",acqDateStr:d,acqPeriod:v,firstEligiblePeriod:l,isImmediate:o,isProportional:!1,activeDays:G,totalDaysInMonth:m,deprNIIF:0,deprFiscal:0,prevAccumNIIF:f,prevAccumFiscal:x,remainingNIIF:0,remainingFiscal:0,maxNIIF:p,maxFiscal:S}:{eligible:!0,reasonCode:"ok",reasonLabel:o?"Depreciación Inmediata (<= 50 UVT - 100%)":U?`Cuota proporcional (${G}/${m} días)`:"Cuota mensual ordinaria",acqDateStr:d,acqPeriod:v,firstEligiblePeriod:l,isImmediate:o,isProportional:U,activeDays:G,totalDaysInMonth:m,deprNIIF:c,deprFiscal:E,prevAccumNIIF:f,prevAccumFiscal:x,remainingNIIF:g,remainingFiscal:N,maxNIIF:p,maxFiscal:S}}window.getUvtForDateOrYear=_e;window.fetchConfiguredCompanyUvt=Ne;window.evaluateAssetDepreciationForPeriod=de;window.getAssetFirstDepreciationPeriod=re;async function ze(t,e){switch(e&&(Fe=e),t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando módulo NIIF...</div>',Fe){case"diagnostico":await He(t);break;case"politicas":await Ge(t);break;case"mapeo":await We(t);break;case"activos":await Se(t);break;case"arrendamientos":await Je(t);break;case"impuesto":await Qe(t);break;case"notas":await Xe(t);break;case"reportes":await Ke(t);break}}async function He(t){var d,v;t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Analizando estado de la base de datos...</div>';let e=null;try{const l=await pb.listAll("niif_settings",{limit:1});l.length>0&&(e=l[0])}catch{}let s=0,n=0,o=0,i=0;try{const[l,p,S,f]=await Promise.all([pb.listAll("accounts",{filter:"active=true"}),pb.listAll("niif_assets",{filter:"active=true"}),pb.listAll("financial_notes",{filter:"revisado=false"}),pb.listAll("inmo_contracts",{filter:'active=true && type="RECIBIDO"'})]);s=l.filter(x=>!x.niif_classification||!x.niif_statement).length,n=p.filter(x=>!x.useful_life_niif||!x.useful_life_fiscal).length,o=S.length,i=f.filter(x=>!x.right_of_use_value).length}catch(l){console.warn("[NIIF Diagnostic] Error running diagnostics:",l)}const a=s+n+o+i>0;t.innerHTML=`
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Panel de Clasificación de Grupo -->
      <div class="lg:col-span-2 bg-white rounded-2xl border p-6 space-y-6" style="border-color:#F0F0F0">
        <div class="flex items-center gap-1.5">
          <h4 class="text-base font-bold" style="color:#0D2137"><i class="fas fa-circle-nodes text-indigo-500 mr-1.5"></i>Clasificación de Grupo de Adopción</h4>
          ${(window.gravyInfoTip||(()=>""))({title:"Grupo de Adopción NIIF",normative:"Decreto 2420 de 2015 (Colombia)",whatIs:"Determinación del marco técnico normativo aplicable (Grupo 1 Plenas, Grupo 2 PyMEs o Grupo 3 Microempresas).",purpose:"Configurar el marco contable NIIF oficial de la entidad.",howItWorks:'Ingresa empleados, activos e ingresos en SMMLV y usa "Calcular Grupo Sugerido".'})}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl" style="background:#F8F9FC; border: 1px solid #EEF0F5">
          <div class="form-group">
            <label class="form-label text-xs">Grupo Asignado Actualmente</label>
            <div class="font-bold text-indigo-900 text-lg">${(e==null?void 0:e.grupo_empresa)||"NO PARAMETRIZADO"}</div>
          </div>
          <div class="form-group">
            <label class="form-label text-xs">Moneda Funcional</label>
            <div class="font-bold text-gray-800 text-sm">${(e==null?void 0:e.moneda_funcional)||"COP (Pesos Colombianos)"}</div>
          </div>
        </div>

        <div class="border-t pt-4 space-y-4">
          <h5 class="text-xs font-bold text-gray-700 uppercase tracking-wider">Asistente de Clasificación NIIF</h5>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label class="form-label">Número de empleados</label>
              <input id="diag-emp" type="number" class="form-input" placeholder="Ej: 15" min="0">
            </div>
            <div class="form-group">
              <label class="form-label">Activos Totales (en SMMLV)</label>
              <input id="diag-act" type="number" class="form-input" placeholder="Ej: 500" min="0">
            </div>
            <div class="form-group">
              <label class="form-label">Ingresos Anuales (en SMMLV)</label>
              <input id="diag-ing" type="number" class="form-input" placeholder="Ej: 300" min="0">
            </div>
            <div class="form-group">
              <label class="form-label">¿Es Entidad sin Ánimo de Lucro / PH?</label>
              <select id="diag-esal" class="form-input">
                <option value="1">Sí (Propiedad Horizontal / ESAL)</option>
                <option value="0">No (Comercial / S.A.S. / Persona Natural)</option>
              </select>
            </div>
          </div>
          <div class="flex gap-2 justify-end">
            <button class="btn btn-outline btn-sm" id="btn-diag-calc"><i class="fas fa-wand-magic-sparkles mr-1.5"></i>Calcular Grupo Sugerido</button>
            <button class="btn btn-primary btn-sm" id="btn-diag-save-settings"><i class="fas fa-floppy-disk mr-1.5"></i>Guardar Parámetros</button>
          </div>
        </div>
      </div>

      <!-- Panel del Motor de Validaciones Automático -->
      <div class="bg-white rounded-2xl border p-6 flex flex-col justify-between" style="border-color:#F0F0F0">
        <div class="space-y-4">
          <div class="flex items-center gap-1.5">
            <h4 class="text-base font-bold" style="color:#0D2137"><i class="fas fa-shield-halved text-emerald-500 mr-1.5"></i>Motor de Validaciones NIIF</h4>
            ${(window.gravyInfoTip||(()=>""))({title:"Motor de Validaciones NIIF",whatIs:"Diagnóstico automático previo al cierre contable NIIF.",purpose:"Detectar cuentas sin homologación, activos sin vida útil dual, arrendamientos NIIF 16 o notas pendientes.",howItWorks:"Haz clic en cualquier alerta para ir directamente al módulo a corregirla."})}
          </div>

          <div class="space-y-3">
            ${ge("Cuentas sin clasificación NIIF",s,"mapeo","fa-route","text-amber-500")}
            ${ge("Activos sin depreciación dual parametrizada",n,"activos","fa-building","text-indigo-500")}
            ${ge("Arrendamientos sin medición NIIF 16",i,"arrendamientos","fa-file-signature","text-rose-500")}
            ${ge("Notas/revelaciones pendientes de revisar",o,"notas","fa-note-sticky","text-sky-500")}
          </div>
        </div>

        <div class="border-t pt-4 mt-6">
          <div class="p-3 rounded-xl flex items-center gap-3" style="background:${a?"rgba(245,158,11,0.08)":"rgba(16,185,129,0.08)"}">
            <div class="w-8 h-8 rounded-full flex items-center justify-center" style="background:${a?"#F59E0B":"#10B981"}; color:#fff">
              <i class="fas ${a?"fa-triangle-exclamation":"fa-circle-check"}"></i>
            </div>
            <div>
              <div class="text-xs font-bold text-gray-900">${a?"Requiere Atención":"Cumplimiento Completo"}</div>
              <div class="text-xxs text-gray-500">${a?"Resuelva las alertas antes de generar los reportes.":"La configuración NIIF está al día."}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,(d=$("#btn-diag-calc"))==null||d.addEventListener("click",()=>{var g,N,r,F;const l=Number(((g=$("#diag-emp"))==null?void 0:g.value)||0),p=Number(((N=$("#diag-act"))==null?void 0:N.value)||0),S=Number(((r=$("#diag-ing"))==null?void 0:r.value)||0),f=((F=$("#diag-esal"))==null?void 0:F.value)==="1";let x="Grupo 3 (Microempresas)";f?x="Grupo 2 (NIIF para PYMES)":p>3e4||S>6e3||l>200?x="Grupo 1 (NIIF Plenas)":(p>500||S>6e3||l>10)&&(x="Grupo 2 (NIIF para PYMES)"),confirmDialog("Grupo NIIF Sugerido",`De acuerdo con las variables ingresadas, su copropiedad/empresa se clasifica en el <strong>${x}</strong>.<br><br>¿Desea establecer este grupo como el oficial en la configuración de GRAVY?`,()=>{$("#diag-group-input"),showToast("Grupo sugerido calculado. Haga clic en Guardar para confirmar.","success"),localStorage.setItem("gravy_niif_sug_group",x),loadActiveTab()})}),(v=$("#btn-diag-save-settings"))==null||v.addEventListener("click",async()=>{const p={grupo_empresa:localStorage.getItem("gravy_niif_sug_group")||(e==null?void 0:e.grupo_empresa)||"Grupo 2",moneda_funcional:"COP",moneda_presentacion:"COP",politicas_aprobadas:!0};try{e!=null&&e.id?await pb.update("niif_settings",e.id,p):await pb.create("niif_settings",p),showToast("Configuración general NIIF guardada","success"),loadActiveTab()}catch(S){showToast("Error al guardar configuración: "+S.message,"error")}})}function ge(t,e,s,n,o){const i=e>0?"bg-amber-100 text-amber-800":"bg-green-100 text-green-800";return`
    <div class="flex items-center justify-between p-2 rounded-lg border hover:bg-gray-50 transition cursor-pointer" onclick="navigateTab('${s}')" style="border-color:#F3F4F6">
      <div class="flex items-center gap-2.5">
        <i class="fas ${n} ${o} text-sm"></i>
        <span class="text-xs font-semibold text-gray-700">${t}</span>
      </div>
      <span class="px-2 py-0.5 rounded-full text-xxs font-bold ${i}">${e}</span>
    </div>
  `}window.navigateTab=t=>{const e=document.querySelector(`.niif-tab-btn[data-tab="${t}"]`);e&&e.click()};async function Ge(t){var e,s;t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando políticas contables...</div>';try{let n=await pb.listAll("niif_policies",{sort:"code"});if(n.length===0){t.innerHTML=`
        <div class="p-8 text-center bg-white rounded-2xl border" style="border-color:#F0F0F0">
          <i class="fas fa-seedling text-indigo-500 text-4xl mb-4"></i>
          <h4 class="text-base font-bold mb-2" style="color:#0D2137">No se encontraron políticas contables</h4>
          <p class="text-xs text-gray-500 max-width: 440px; margin: 0 auto 16px">¿Desea sembrar automáticamente las políticas contables estándar adaptadas a la Propiedad Horizontal y PYMES colombianas bajo el Decreto 2420 de 2015?</p>
          <button class="btn btn-primary" id="btn-seed-policies"><i class="fas fa-magic mr-1.5"></i>Crear Políticas Estándar</button>
        </div>
      `,(e=$("#btn-seed-policies"))==null||e.addEventListener("click",async()=>{t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Generando políticas contables estándar...</div>';const i=[{code:"POL-01",name:"Efectivo y Equivalentes de Efectivo",standard:"NIIF para PYMES Sección 7 / NIC 7",objective:"Establecer las bases para el reconocimiento y presentación del disponible.",scope:"Aplica a caja general, fondos fijos y cuentas de ahorro o corrientes en bancos.",recognition:"Se reconoce cuando existe disponibilidad inmediata de los recursos.",initial_measurement:"Se medirá al costo de la transacción, el cual equivale a su valor nominal.",subsequent_measurement:"Se presentará al valor nominal. Los rendimientos financieros se reconocen en el estado de resultados.",derecognition:"Se dará de baja cuando se giren los cheques o se debiten las transferencias electrónicas.",disclosures:"Revelar las conciliaciones bancarias, restricciones al efectivo y tasas de interés devengadas.",status:"aprobada",version:"1.0",date:X()},{code:"POL-02",name:"Propiedades, Planta y Equipo",standard:"NIIF para PYMES Sección 17 / NIC 16",objective:"Prescribir el tratamiento contable de los activos fijos tangibles.",scope:"Aplica a terrenos, edificaciones, equipos de computación, maquinaria y muebles.",recognition:"Se reconoce si es probable que generen beneficios económicos futuros y su costo sea medible con fiabilidad.",initial_measurement:"Medición al costo de adquisición más gastos directos de instalación y transporte.",subsequent_measurement:"Modelo del costo menos depreciación acumulada y pérdidas por deterioro.",derecognition:"Baja en cuentas por venta, obsolescencia o retiro físico definitivo.",disclosures:"Revelar vidas útiles, métodos de depreciación, depreciación acumulada y conciliación de saldos.",status:"aprobada",version:"1.0",date:X()},{code:"POL-03",name:"Arrendamientos y Derechos de Uso",standard:"NIIF para PYMES Sección 20 / NIIF 16",objective:"Establecer los lineamientos para el reconocimiento de contratos de arrendamiento.",scope:"Aplica a contratos sobre bienes inmuebles y equipos bajo control de la entidad.",recognition:"Reconocimiento inicial de un activo por derecho de uso y un pasivo por arrendamiento financiero.",initial_measurement:"Valor presente neto de los cánones de arrendamiento futuros descontados a la tasa implícita.",subsequent_measurement:"Depreciación en línea recta del derecho de uso y amortización a costo amortizado del pasivo.",derecognition:"Terminación anticipada o vencimiento del plazo del contrato de arrendamiento.",disclosures:"Revelar tabla de amortización, tasas aplicadas y canon de arrendamiento total cancelado.",status:"aprobada",version:"1.0",date:X()}];try{for(const a of i)await pb.create("niif_policies",a);showToast("Políticas estándar creadas correctamente","success"),loadActiveTab()}catch(a){showToast("Error al crear políticas: "+a.message,"error"),loadActiveTab()}});return}t.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-1.5">
          <h4 class="text-base font-bold" style="color:#0D2137">Manual de Políticas Contables NIIF</h4>
          ${(window.gravyInfoTip||(()=>""))({title:"Manual de Políticas Contables",normative:"Decreto 2420/2015 · NIC 8 / Sec. 10 NIIF PyMEs",whatIs:"Marco oficial de criterios de reconocimiento, medición y revelación contable de la entidad.",purpose:"Documentar y mantener vigentes las políticas aprobadas por la gerencia/asamblea.",howItWorks:"Selecciona una política a la izquierda para leerla o editarla, o crea una nueva."})}
        </div>
        ${can("canWrite")?'<button class="btn btn-primary btn-sm" id="btn-new-policy"><i class="fas fa-plus mr-1.5"></i>Nueva Política</button>':""}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <!-- Lista de políticas a la izquierda -->
        <div class="md:col-span-1 space-y-2 border-r pr-4" style="border-color:#EEF0F5" id="policies-list">
          ${n.map((i,a)=>`
            <div class="p-3 rounded-xl border hover:bg-indigo-50/30 transition cursor-pointer policy-item ${a===0?"bg-indigo-50/50 border-indigo-200":"border-gray-200"}" data-id="${esc(i.id)}" style="box-shadow: 0 2px 8px rgba(0,0,0,0.01)">
              <div class="text-xxs font-bold text-indigo-600 mb-1">${esc(i.code)}</div>
              <div class="text-xs font-bold text-gray-800">${esc(i.name)}</div>
              <div class="text-xxs text-gray-400 mt-2">${esc(i.standard||"—")}</div>
            </div>
          `).join("")}
        </div>

        <!-- Visor / Editor detallado a la derecha -->
        <div class="md:col-span-3 bg-white rounded-2xl border p-6" style="border-color:#F0F0F0" id="policy-detail-panel">
          <p class="text-xs text-gray-400 text-center py-20">Selecciona una política de la lista para ver sus detalles o editarla.</p>
        </div>
      </div>
    `;const o=async i=>{const a=document.getElementById("policy-detail-panel");if(a){a.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando detalles de política...</div>';try{const d=await pb.get("niif_policies",i),v=can("canWrite");a.innerHTML=`
          <div class="space-y-4">
            <div class="flex items-center justify-between border-b pb-4" style="border-color:#EEF0F5">
              <div>
                <span class="text-xxs font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">${esc(d.code)}</span>
                <h4 class="text-base font-bold text-gray-900 mt-1">${esc(d.name)}</h4>
              </div>
              <div class="flex items-center gap-2">
                <span class="badge ${d.status==="aprobada"?"badge-green":"badge-orange"}">${esc(d.status.toUpperCase())}</span>
                ${v?`<button class="btn btn-outline btn-sm" onclick="editPolicyForm('${esc(d.id)}')"><i class="fas fa-pen mr-1"></i>Editar</button>`:""}
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div><strong class="text-gray-500">Estándar / Norma:</strong> <span class="text-gray-800 font-semibold">${esc(d.standard||"—")}</span></div>
              <div><strong class="text-gray-500">Fecha de Aprobación:</strong> <span class="text-gray-800 font-semibold">${esc(d.date||"—")}</span></div>
              <div><strong class="text-gray-500">Versión:</strong> <span class="text-gray-800 font-semibold">${esc(d.version||"1.0")}</span></div>
              <div><strong class="text-gray-500">Responsable / Dueño:</strong> <span class="text-gray-800 font-semibold">${esc(d.owner||"Contador General")}</span></div>
            </div>

            <div class="space-y-3 pt-2 text-xs">
              <div>
                <strong class="text-gray-700 block font-bold mb-1">1. Objetivo</strong>
                <p class="text-gray-600 bg-gray-50 p-2.5 rounded-lg border leading-relaxed">${esc(d.objective||"Sin definir.")}</p>
              </div>
              <div>
                <strong class="text-gray-700 block font-bold mb-1">2. Alcance</strong>
                <p class="text-gray-600 bg-gray-50 p-2.5 rounded-lg border leading-relaxed">${esc(d.scope||"Sin definir.")}</p>
              </div>
              <div>
                <strong class="text-gray-700 block font-bold mb-1">3. Reconocimiento Inicial</strong>
                <p class="text-gray-600 bg-gray-50 p-2.5 rounded-lg border leading-relaxed">${esc(d.recognition||"Sin definir.")}</p>
              </div>
              <div>
                <strong class="text-gray-700 block font-bold mb-1">4. Medición Inicial</strong>
                <p class="text-gray-600 bg-gray-50 p-2.5 rounded-lg border leading-relaxed">${esc(d.initial_measurement||"Sin definir.")}</p>
              </div>
              <div>
                <strong class="text-gray-700 block font-bold mb-1">5. Medición Posterior</strong>
                <p class="text-gray-600 bg-gray-50 p-2.5 rounded-lg border leading-relaxed">${esc(d.subsequent_measurement||"Sin definir.")}</p>
              </div>
              <div>
                <strong class="text-gray-700 block font-bold mb-1">6. Baja en Cuentas</strong>
                <p class="text-gray-600 bg-gray-50 p-2.5 rounded-lg border leading-relaxed">${esc(d.derecognition||"Sin definir.")}</p>
              </div>
              <div>
                <strong class="text-gray-700 block font-bold mb-1">7. Revelaciones</strong>
                <p class="text-gray-600 bg-gray-50 p-2.5 rounded-lg border leading-relaxed">${esc(d.disclosures||"Sin definir.")}</p>
              </div>
            </div>
          </div>
        `}catch(d){a.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-1.5"></i>Error al cargar detalles: ${esc(d.message)}</div>`}}};t.querySelectorAll(".policy-item").forEach(i=>{i.addEventListener("click",()=>{t.querySelectorAll(".policy-item").forEach(a=>{a.classList.remove("bg-indigo-50/50","border-indigo-200"),a.classList.add("border-gray-200")}),i.classList.remove("border-gray-200"),i.classList.add("bg-indigo-50/50","border-indigo-200"),o(i.dataset.id)})}),n.length>0&&o(n[0].id),(s=$("#btn-new-policy"))==null||s.addEventListener("click",()=>editPolicyForm()),window.editPolicyForm=async i=>{var l;let a=null;i&&(a=await pb.get("niif_policies",i));const d=i?"Editar Política Contable":"Nueva Política Contable",v=`
        <form class="space-y-4" id="policy-form">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-group">
              <label class="form-label">Código <span class="text-red-500">*</span></label>
              <input id="pol-code" class="form-input" placeholder="Ej: POL-04" value="${esc((a==null?void 0:a.code)||"")}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Nombre de Política <span class="text-red-500">*</span></label>
              <input id="pol-name" class="form-input" placeholder="Ej: Cartera e Instrumentos" value="${esc((a==null?void 0:a.name)||"")}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Norma / Estándar Asociado</label>
              <input id="pol-std" class="form-input" placeholder="Ej: Sección 11 NIIF para PYMES" value="${esc((a==null?void 0:a.standard)||"")}">
            </div>
            <div class="form-group">
              <label class="form-label">Estado</label>
              <select id="pol-status" class="form-input">
                <option value="borrador" ${(a==null?void 0:a.status)==="borrador"?"selected":""}>Borrador</option>
                <option value="aprobada" ${(a==null?void 0:a.status)==="aprobada"?"selected":""}>Aprobada</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Objetivo</label>
            <textarea id="pol-obj" class="form-input" rows="2">${esc((a==null?void 0:a.objective)||"")}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Alcance</label>
            <textarea id="pol-scope" class="form-input" rows="2">${esc((a==null?void 0:a.scope)||"")}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Reconocimiento Inicial</label>
            <textarea id="pol-rec" class="form-input" rows="2">${esc((a==null?void 0:a.recognition)||"")}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Medición Inicial</label>
            <textarea id="pol-meas-init" class="form-input" rows="2">${esc((a==null?void 0:a.initial_measurement)||"")}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Medición Posterior</label>
            <textarea id="pol-meas-post" class="form-input" rows="2">${esc((a==null?void 0:a.subsequent_measurement)||"")}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Baja en Cuentas</label>
            <textarea id="pol-derec" class="form-input" rows="2">${esc((a==null?void 0:a.derecognition)||"")}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Revelaciones</label>
            <textarea id="pol-disc" class="form-input" rows="2">${esc((a==null?void 0:a.disclosures)||"")}</textarea>
          </div>
        </form>
      `;openModal(d,v,`
        <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-primary btn-sm" id="btn-save-policy"><i class="fas fa-floppy-disk mr-1"></i>Guardar</button>
      `),(l=$("#btn-save-policy"))==null||l.addEventListener("click",async()=>{const p={code:getInputVal("pol-code").trim(),name:getInputVal("pol-name").trim(),standard:getInputVal("pol-std").trim(),status:getSelectVal("pol-status"),objective:getInputVal("pol-obj").trim(),scope:getInputVal("pol-scope").trim(),recognition:getInputVal("pol-rec").trim(),initial_measurement:getInputVal("pol-meas-init").trim(),subsequent_measurement:getInputVal("pol-meas-post").trim(),derecognition:getInputVal("pol-derec").trim(),disclosures:getInputVal("pol-disc").trim(),date:X(),version:"1.0"};if(!p.code||!p.name)return showToast("El código y el nombre son campos obligatorios","warning");try{i?(await pb.update("niif_policies",i,p),showToast("Política contable actualizada","success")):(await pb.create("niif_policies",p),showToast("Política contable creada","success")),closeModal(),loadActiveTab()}catch(S){showToast("Error al guardar política: "+S.message,"error")}})}}catch(n){t.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-1.5"></i>Error: ${esc(n.message)}</div>`}}async function We(t){var e,s;t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando plan de cuentas y catálogo...</div>';try{O.accounts.length||(O.accounts=await pb.listAll("accounts",{sort:"code"})),O.search="",O.filteredAccounts=[...O.accounts],O.page=1;const n=["Efectivo y equivalentes de efectivo","Deudores comerciales y otras cuentas por cobrar","Inventarios","Activos biológicos","Propiedades de inversión","Propiedades, planta y equipo","Activos intangibles distintos de la plusvalía","Obligaciones financieras","Cuentas por pagar comerciales y otras cuentas por pagar","Pasivos por impuestos diferidos","Provisiones por beneficios a empleados","Capital social","Reservas y ganancias acumuladas","Ingresos de actividades ordinarias","Costo de ventas","Gastos de administración","Gastos de ventas","Costos financieros","Impuesto sobre la renta"],o=[{code:"ESF_corriente",name:"Estado Situación Financiera - Corriente"},{code:"ESF_no_corriente",name:"Estado Situación Financiera - No Corriente"},{code:"ER_ingreso",name:"Estado de Resultados - Ingreso"},{code:"ER_gasto",name:"Estado de Resultados - Gasto / Costo"},{code:"Patrimonio",name:"Patrimonio"}];t.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-1.5">
          <h4 class="text-base font-bold" style="color:#0D2137">Homologación y Catálogo NIIF</h4>
          ${(window.gravyInfoTip||(()=>""))({title:"Homologación PUC → NIIF",whatIs:"Mapeo entre cada cuenta del PUC colombiano y las categorías de estados financieros NIIF.",purpose:"Asegurar que el Balance y Estado de Resultados NIIF agrupen correctamente cada cuenta.",howItWorks:"Busca una cuenta por código o nombre y asigna su categoría NIIF en la tabla."})}
        </div>
        <div class="flex items-center gap-3">
          <select id="mapeo-per-page" class="form-input text-xs w-28">
            <option value="50" ${O.perPage===50?"selected":""}>50 por pág.</option>
            <option value="100" ${O.perPage===100?"selected":""}>100 por pág.</option>
            <option value="200" ${O.perPage===200?"selected":""}>200 por pág.</option>
          </select>
          <input id="mapeo-search" class="form-input text-xs w-64" placeholder="Buscar por código o nombre..." value="${esc(O.search)}">
        </div>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto" style="max-height: calc(100vh - 350px)">
          <table class="data-table" id="mapeo-table">
            <thead>
              <tr>
                <th>Código PUC</th>
                <th>Nombre Cuenta</th>
                <th>Naturaleza</th>
                <th>Clasificación NIIF / Rubro</th>
                <th>Estándar / Sección</th>
                <th>Estado Financiero Destino</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="mapeo-table-body">
            </tbody>
          </table>
        </div>
        
        <div id="mapeo-pagination" class="flex justify-between items-center px-6 py-4 border-t bg-gray-50/50" style="border-color:#F0F0F0">
        </div>
      </div>
    `;const i=document.getElementById("mapeo-table-body"),a=document.getElementById("mapeo-pagination"),d=()=>{var g,N;const l=O.filteredAccounts.length,p=Math.ceil(l/O.perPage)||1;O.page>p&&(O.page=p);const S=(O.page-1)*O.perPage,f=Math.min(S+O.perPage,l),x=O.filteredAccounts.slice(S,f);if(x.length===0){i.innerHTML=`
          <tr>
            <td colspan="7" class="text-center py-8 text-gray-500">
              <i class="fas fa-circle-info mr-1.5"></i>No se encontraron cuentas con el filtro ingresado
            </td>
          </tr>
        `,a.innerHTML="";return}i.innerHTML=x.map(r=>{var w;const F=r.nature==="debit"?'<span class="badge badge-blue">D</span>':'<span class="badge badge-orange">C</span>';return`
          <tr data-id="${esc(r.id)}" class="hover:bg-gray-50/50">
            <td><strong style="color:#7C3AED">${esc(r.code)}</strong></td>
            <td><span class="text-xs font-semibold text-gray-800">${esc(r.name)}</span></td>
            <td class="text-center">${F}</td>
            <td>
              <span class="text-xs text-gray-600 font-medium">${esc(r.niif_classification||"— Sin Clasificar —")}</span>
            </td>
            <td>
              <span class="text-xxs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md font-semibold">${esc(r.niif_standard||"—")}</span>
            </td>
            <td>
              <span class="text-xs text-indigo-900 font-medium">${esc(((w=o.find(M=>M.code===r.niif_statement))==null?void 0:w.name)||"—")}</span>
            </td>
            <td>
              <button class="btn btn-outline btn-sm btn-edit-mapping" data-id="${esc(r.id)}" title="Editar Homologación"><i class="fas fa-pencil"></i></button>
            </td>
          </tr>
        `}).join(""),a.innerHTML=`
        <span class="text-xs text-gray-500">
          Mostrando <strong>${l===0?0:S+1}–${f}</strong> de <strong>${l}</strong> cuentas
        </span>
        <div class="flex gap-2">
          <button class="btn btn-outline btn-sm" id="mapeo-prev" ${O.page<=1?"disabled":""}><i class="fas fa-chevron-left"></i> Ant.</button>
          <span class="text-xs font-semibold px-3 flex items-center bg-white border rounded-lg text-gray-700">Pág. ${O.page} / ${p}</span>
          <button class="btn btn-outline btn-sm" id="mapeo-next" ${O.page>=p?"disabled":""}>Sig. <i class="fas fa-chevron-right"></i></button>
        </div>
      `,(g=document.getElementById("mapeo-prev"))==null||g.addEventListener("click",()=>{O.page--,d()}),(N=document.getElementById("mapeo-next"))==null||N.addEventListener("click",()=>{O.page++,d()}),i.querySelectorAll(".btn-edit-mapping").forEach(r=>{r.addEventListener("click",F=>{const M=F.currentTarget.dataset.id;M&&window.openMappingModal(M)})})},v=()=>{var p;const l=((p=$("#mapeo-search"))==null?void 0:p.value.toLowerCase().trim())||"";O.search=l,l?O.filteredAccounts=O.accounts.filter(S=>S.code.toLowerCase().includes(l)||S.name.toLowerCase().includes(l)):O.filteredAccounts=[...O.accounts],O.page=1,d()};(e=$("#mapeo-search"))==null||e.addEventListener("input",debounce(v,200)),(s=$("#mapeo-per-page"))==null||s.addEventListener("change",l=>{const p=l.currentTarget;O.perPage=Number(p.value),O.page=1,d()}),d(),window.openMappingModal=async l=>{var f;let p=O.accounts.find(x=>x.id===l);p||(p=await pb.get("accounts",l));const S=`
        <div class="space-y-4">
          <div class="p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs">
            <strong>Cuenta Seleccionada:</strong> <span class="text-indigo-900 font-bold">${esc(p.code)} - ${esc(p.name)}</span>
          </div>
          <div class="form-group">
            <label class="form-label">Clasificación NIIF (Rubro de Presentación)</label>
            <select id="map-class" class="form-input">
              <option value="">-- Sin Definir --</option>
              ${n.map(x=>`<option value="${esc(x)}" ${p.niif_classification===x?"selected":""}>${esc(x)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Estándar Internacional (NIC / NIIF)</label>
            <input id="map-std" class="form-input" placeholder="Ej: NIC 7, NIC 16, NIIF 16" value="${esc(p.niif_standard||"")}">
          </div>
          <div class="form-group">
            <label class="form-label">Estado Financiero Destino</label>
            <select id="map-statement" class="form-input">
              <option value="">-- Sin Definir --</option>
              ${o.map(x=>`<option value="${esc(x.code)}" ${p.niif_statement===x.code?"selected":""}>${esc(x.name)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Categoría para Flujo de Efectivo</label>
            <select id="map-cf" class="form-input">
              <option value="">-- No aplica --</option>
              <option value="operacion" ${p.niif_cf_category==="operacion"?"selected":""}>Actividades de Operación</option>
              <option value="inversion" ${p.niif_cf_category==="inversion"?"selected":""}>Actividades de Inversión</option>
              <option value="financiacion" ${p.niif_cf_category==="financiacion"?"selected":""}>Actividades de Financiación</option>
            </select>
          </div>
        </div>
      `;openModal("Homologar Cuenta PUC a NIIF",S,`
        <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-primary btn-sm" id="btn-save-mapping"><i class="fas fa-check mr-1"></i>Guardar Mapeo</button>
      `),(f=$("#btn-save-mapping"))==null||f.addEventListener("click",async()=>{const x={niif_classification:getSelectVal("map-class"),niif_standard:getInputVal("map-std").trim().toUpperCase(),niif_statement:getSelectVal("map-statement"),niif_cf_category:getSelectVal("map-cf")};try{await pb.update("accounts",l,x),showToast("Mapeo de cuenta guardado correctamente","success");const g=O.accounts.findIndex(r=>r.id===l);g!==-1&&(O.accounts[g]={...O.accounts[g],...x});const N=O.search;N?O.filteredAccounts=O.accounts.filter(r=>r.code.toLowerCase().includes(N)||r.name.toLowerCase().includes(N)):O.filteredAccounts=[...O.accounts],closeModal(),d()}catch(g){showToast("Error al guardar: "+g.message,"error")}})}}catch(n){t.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-1.5"></i>Error: ${esc(n.message)}</div>`}}let Te="catalogo";async function Se(t){switch(Te){case"catalogo":await le(t);break;case"categorias":await we(t);break;case"depreciacion":await ye(t);break;case"inventario":await ve(t);break}}async function le(t){var e,s,n,o,i,a,d,v,l,p,S;t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando catálogo de activos...</div>';try{const[f,x,g,N,r]=await Promise.all([pb.listAll("niif_assets",{sort:"code",expand:"category_id,cost_center_id,owner_id,custodian_tp_id"}),pb.listAll("niif_asset_categories",{filter:"active=true",sort:"code"}),pb.listAll("cost_centers",{filter:"active=true",sort:"code"}),pb.listAll("users",{sort:"name"}),ce(!0)]),F=c=>{const E=c.is_depreciable!==!1,b=E&&c.is_immediate_depreciation===!0,u=Number(c.cost||0),P=b?0:Number(c.residual_value||0),h=re(c,r);if(!E)return{isDepreciable:!1,isImmediate:!1,firstEligiblePeriod:null,accumNIIF:0,accumFiscal:0,netNIIF:u,netFiscal:u,variance:0,deprNIIFMonthly:0,deprFiscalMonthly:0,lastPeriod:null,monthsPending:0,pendingNIIFAmount:0,status:"no_depr"};const A=Number(c.initial_depreciation_niif||0),L=Number(c.initial_depreciation_fiscal||0),B=Number(c.accumulated_depreciation_niif||0),z=Number(c.accumulated_depreciation_fiscal||0),H=Math.max(0,u-P),C=u,I=b?H:(u-P)/(c.useful_life_niif||1),_=b?C:u/(c.useful_life_fiscal||1),y=Math.min(H,Math.max(A,B)),k=Math.min(C,Math.max(L,z)),V=Math.max(0,u-y-(c.impairment||0)),T=Math.max(0,u-k),R=Math.abs(y-k),J=c.last_depreciation_period||null,Y=new Date,K=Y.getFullYear(),Q=Y.getMonth()+1,ee=`${K}-${String(Q).padStart(2,"0")}`;let Z=0,se=!1;if(y>=H)Z=0;else if(h&&ee<h)Z=0,se=!0;else if(J&&/^\d{4}-\d{2}$/.test(J)){const[te,pe]=J.split("-").map(Number);Z=Math.max(0,(K-te)*12+(Q-pe))}else if(h&&/^\d{4}-\d{2}$/.test(h)){const[te,pe]=h.split("-").map(Number);Z=Math.max(0,(K-te)*12+(Q-pe)+1)}b&&Z>0&&(Z=1);const ie=Math.min(Math.max(0,H-y),Z*I);let oe="up_to_date";return se?oe="scheduled":!J&&B===0&&A===0&&y<H?oe="never_run":Z>0&&(oe="pending"),{isDepreciable:!0,isImmediate:b,firstEligiblePeriod:h,accumNIIF:y,accumFiscal:k,netNIIF:V,netFiscal:T,variance:R,deprNIIFMonthly:I,deprFiscalMonthly:_,lastPeriod:J,monthsPending:Z,pendingNIIFAmount:ie,status:oe}};let w=0,M=0,q=0,j=0,W=0;f.forEach(c=>{if(c.status==="retired"||c.status==="sold"||c.status==="lost")return;w+=c.cost||0;const E=F(c);M+=E.accumNIIF,q+=E.accumFiscal,E.isDepreciable&&E.monthsPending>0&&(j++,W+=E.pendingNIIFAmount)});const D=w-M,U=window.fmt||(c=>`$ ${c.toLocaleString("es-CO")}`);t.innerHTML=`
      <!-- Panel de Indicadores Premium -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div class="stat-card flex flex-col justify-between" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04)">
          <div>
            <span class="text-[11px] font-bold text-purple-900/75 uppercase tracking-wider block mb-1">Costo Histórico PPE</span>
            <h3 class="text-xl font-extrabold text-purple-950">${U(w)}</h3>
          </div>
          <span class="text-[11px] text-emerald-700 font-semibold mt-2"><i class="fas fa-arrow-trend-up mr-1"></i>Activos capitalizados</span>
        </div>

        <div class="stat-card flex flex-col justify-between" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04)">
          <div>
            <span class="text-[11px] font-bold text-purple-900/75 uppercase tracking-wider block mb-1">Valor Neto en Libros</span>
            <h3 class="text-xl font-extrabold text-purple-950">${U(D)}</h3>
          </div>
          <span class="text-[11px] text-purple-700/80 mt-2 font-medium">NIIF (Costo - Depr. Asentada)</span>
        </div>

        <div class="stat-card flex flex-col justify-between" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04)">
          <div>
            <span class="text-[11px] font-bold text-purple-900/75 uppercase tracking-wider block mb-1">Depreciación Acumulada</span>
            <div class="text-xs font-semibold text-purple-950">NIIF: ${U(M)}</div>
            <div class="text-xs text-purple-800/80">Fiscal: ${U(q)}</div>
          </div>
          <span class="text-[11px] text-emerald-700 font-semibold mt-1"><i class="fas fa-book-bookmark mr-1"></i>Saldos causados en libros</span>
        </div>

        <div class="stat-card flex flex-col justify-between" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04)">
          <div>
            <span class="text-[11px] font-bold text-purple-900/75 uppercase tracking-wider block mb-1">Control de Causación</span>
            <h3 class="text-xl font-extrabold ${j>0?"text-amber-700":"text-emerald-700"}">${j} con rezago</h3>
          </div>
          <span class="text-[11px] ${j>0?"text-amber-600":"text-emerald-600"} font-semibold mt-2">
            <i class="fas ${j>0?"fa-clock":"fa-circle-check"} mr-1"></i>${j>0?`${U(W)} pendiente`:"Todos los activos al día"}
          </span>
        </div>
      </div>

      <!-- Barra de Filtros -->
      <div class="bg-white rounded-2xl border p-4 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div class="text-xs font-bold text-gray-700"><i class="fas fa-filter text-indigo-500 mr-1.5"></i>Búsqueda y Filtros</div>
          <div class="flex items-center gap-2">
            <button class="btn btn-outline btn-sm" id="btn-export-excel-assets" title="Exportar a Excel"><i class="fas fa-file-excel mr-1.5" style="color:#10B981"></i>Excel</button>
            <button class="btn btn-outline btn-sm" id="btn-export-pdf-assets" title="Exportar a PDF"><i class="fas fa-file-pdf mr-1.5" style="color:#EF4444"></i>PDF</button>
            ${me()?`
              <button class="btn btn-outline btn-sm" id="btn-assets-config" title="Configurar políticas de depreciación"><i class="fas fa-sliders mr-1.5 text-indigo-600"></i>Configuración</button>
            `:""}
            ${can("canWrite")?`
              <button class="btn btn-outline btn-sm" id="btn-import-excel-assets" title="Cargar catálogo desde Excel o CSV"><i class="fas fa-file-import mr-1.5" style="color:#059669"></i>Importar Excel</button>
              <button class="btn btn-primary btn-sm" id="btn-new-asset"><i class="fas fa-plus mr-1.5"></i>Nuevo Activo Fijo</button>
            `:""}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-6 gap-3">
          <input id="ast-q" class="form-input text-xs" placeholder="Buscar por código, placa, nombre o marca...">
          <select id="ast-filter-cat" class="form-input text-xs">
            <option value="">Todas las Categorías</option>
            ${x.map(c=>`<option value="${esc(c.id)}">${esc(c.code)} - ${esc(c.name)}</option>`).join("")}
          </select>
          <select id="ast-filter-cc" class="form-input text-xs">
            <option value="">Todos los Centros de Costo</option>
            ${g.map(c=>`<option value="${esc(c.id)}">${esc(c.code)} - ${esc(c.name)}</option>`).join("")}
          </select>
          <select id="ast-filter-status" class="form-input text-xs">
            <option value="">Todos los Estados</option>
            <option value="active">Activos</option>
            <option value="suspended">Suspendidos</option>
            <option value="in_repair">En Reparación</option>
            <option value="retired">Dados de Baja</option>
            <option value="sold">Vendidos</option>
          </select>
          <select id="ast-filter-depreciable" class="form-input text-xs">
            <option value="">Todos (Depreciables y No)</option>
            <option value="depreciable">Solo Depreciables</option>
            <option value="immediate_50uvt">Solo Menor Cuantía (≤ 50 UVT)</option>
            <option value="no_depreciable">Solo No Depreciables</option>
          </select>
          <select id="ast-filter-depr-status" class="form-input text-xs">
            <option value="">Causación (Todos)</option>
            <option value="up_to_date">Al Día</option>
            <option value="pending">Con Rezago / Pendiente</option>
            <option value="never_run">Sin Causar</option>
            <option value="scheduled">Programado (Compra Mes Actual/Futuro)</option>
          </select>
        </div>
      </div>

      <!-- Tabla del Catálogo -->
      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto" style="max-height: calc(100vh - 350px)">
          <table class="data-table" id="assets-table">
            <thead>
              <tr>
                <th>Placa / Código</th>
                <th>Activo</th>
                <th>Categoría</th>
                <th>Costo de Adq.</th>
                <th>V. Residual NIIF</th>
                <th>Depr. Acum. NIIF</th>
                <th>V. Neto Libros</th>
                <th>Causación NIIF</th>
                <th>Centro Costo</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${f.length?f.map(c=>{var L,B,z;const E=(L=c.expand)==null?void 0:L.category_id,b=(B=c.expand)==null?void 0:B.cost_center_id,u=F(c),h={active:'<span class="badge badge-green">Activo</span>',suspended:'<span class="badge badge-gray">Suspendido</span>',in_repair:'<span class="badge badge-orange">En Reparación</span>',retired:'<span class="badge badge-red">Retirado</span>',sold:'<span class="badge badge-blue">Vendido</span>',lost:'<span class="badge badge-red">Perdido</span>',obsolete:'<span class="badge badge-gray">Obsoleto</span>'}[c.status]||`<span class="badge badge-green">${esc(window.translateStatus?window.translateStatus(c.status,"Activo"):c.status||"Activo")}</span>`;let A='<span class="text-gray-400 text-xxs font-medium">N/A</span>';return u.isDepreciable&&(u.status==="scheduled"?A=`
                      <div class="flex flex-col gap-0.5">
                        <span class="badge badge-purple text-[9px] font-bold" title="Según fecha de compra (${esc(c.purchase_date||c.start_service_date||"")}), inicia depreciación en ${esc(u.firstEligiblePeriod||"")}">
                          <i class="fas fa-calendar-day mr-0.5"></i>Inicia ${esc(u.firstEligiblePeriod||"")}
                        </span>
                      </div>
                    `:u.status==="pending"?A=`
                      <div class="flex flex-col gap-0.5">
                        <span class="text-xxs font-bold text-gray-700">${esc(u.lastPeriod||"Sin causar")}</span>
                        <span class="badge badge-orange text-[9px] font-bold" title="${u.monthsPending} mes(es) pendientes por causar (estimado pendiente: ${U(u.pendingNIIFAmount)})">
                          <i class="fas fa-clock mr-0.5"></i>${u.monthsPending}m pend.
                        </span>
                      </div>
                    `:u.status==="never_run"?A=`
                      <div class="flex flex-col gap-0.5">
                        <span class="badge badge-blue text-[9px] font-bold" title="Nunca se ha corrido depreciación para este activo">
                          <i class="fas fa-circle-exclamation mr-0.5"></i>Sin causar
                        </span>
                        ${u.monthsPending>0?`<span class="text-[9px] text-amber-700 font-semibold">${u.monthsPending}m pend.</span>`:""}
                      </div>
                    `:A=`
                      <div class="flex flex-col gap-0.5">
                        <span class="text-xxs font-bold text-emerald-800">${esc(u.lastPeriod||"Al día")}</span>
                        <span class="badge badge-green text-[9px] font-bold"><i class="fas fa-check mr-0.5"></i>Al día</span>
                      </div>
                    `),`
                  <tr class="hover:bg-gray-50/50" data-cat="${esc(c.category_id||"")}" data-cc="${esc(c.cost_center_id||"")}" data-status="${esc(c.status||"active")}" data-depreciable="${c.is_depreciable!==!1?"1":"0"}" data-immediate="${c.is_immediate_depreciation?"1":"0"}" data-deprstatus="${u.status}" data-search="${esc(c.code.toLowerCase())} ${esc(c.name.toLowerCase())} ${esc(((z=c.brand)==null?void 0:z.toLowerCase())||"")}">
                    <td><strong class="text-indigo-900">${esc(c.code)}</strong></td>
                    <td>
                      <div class="text-xs font-bold text-gray-800">${esc(c.name)}</div>
                      ${c.brand?`<div class="text-xxs text-gray-400">${esc(c.brand)} ${esc(c.model||"")}</div>`:""}
                      ${c.purchase_date||c.start_service_date?`<div class="text-[10px] text-indigo-600/80 font-medium"><i class="fas fa-calendar-check mr-1"></i>Compra: ${esc(c.purchase_date||c.start_service_date)}</div>`:""}
                    </td>
                    <td><span class="text-xs text-gray-600 font-semibold">${E?esc(E.name):"—"}</span></td>
                    <td class="font-semibold text-gray-800">${U(c.cost)}</td>
                    <td>${u.isDepreciable?U(u.isImmediate?0:c.residual_value||0):'<span class="text-gray-400 text-xxs font-medium">N/A</span>'}</td>
                    <td class="text-gray-700 font-semibold">${U(u.accumNIIF)}</td>
                    <td class="font-bold text-indigo-950">${U(u.netNIIF)}</td>
                    <td>${A}</td>
                    <td><span class="text-xxs text-gray-500">${b?`${esc(b.code)} - ${esc(b.name)}`:"—"}</span></td>
                    <td>
                      <div class="flex flex-col gap-1 items-start">
                        ${h}
                        ${c.is_depreciable!==!1?c.is_immediate_depreciation?'<span class="badge badge-purple text-[10px]" title="Menor cuantía <= 50 UVT (Art. 1.2.1.18.5 DUR 1625): Depreciación inmediata 100%"><i class="fas fa-bolt mr-1"></i>≤ 50 UVT (100%)</span>':'<span class="badge badge-green text-[10px]" title="Activo sujeto a depreciación contable"><i class="fas fa-calculator mr-1"></i>Depreciable</span>':'<span class="badge badge-blue text-[10px]" style="background:#E0E7FF;color:#3730A3;border:1px solid #C7D2FE" title="Activo no depreciable (NIC 16: terrenos, obras, etc.)"><i class="fas fa-ban mr-1"></i>No Depr.</span>'}
                      </div>
                    </td>
                    <td>
                      <div class="flex gap-1.5 items-center">
                        <button class="btn btn-outline btn-xs" onclick="viewAssetDetail('${esc(c.id)}')" title="Ver Hoja de Vida"><i class="fas fa-eye"></i></button>
                        ${can("canWrite")?`
                          <button class="btn btn-outline btn-xs" onclick="toggleActivoDepreciable('${esc(c.id)}', ${c.is_depreciable!==!1?"false":"true"})" title="${c.is_depreciable!==!1?"Marcar como No Depreciable":"Marcar como Depreciable"}" style="${c.is_depreciable!==!1?"color:#D97706;border-color:#F59E0B":"color:#059669;border-color:#A7F3D0"}">
                            <i class="fas ${c.is_depreciable!==!1?"fa-ban":"fa-check"}"></i>
                          </button>
                          <button class="btn btn-outline btn-xs" onclick="openAssetForm('${esc(c.id)}')" title="Editar Ficha"><i class="fas fa-pencil"></i></button>
                        `:""}
                        ${can("canDelete")?`<button class="btn btn-danger btn-xs" onclick="deleteAsset('${esc(c.id)}')" title="Eliminar"><i class="fas fa-trash-can"></i></button>`:""}
                      </div>
                    </td>
                  </tr>
                `}).join(""):'<tr><td colspan="11" class="text-center py-12 text-gray-400"><i class="fas fa-info-circle mr-1.5"></i>No hay activos fijos en el catálogo.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;const G=()=>{var A,L,B,z,H,C;const c=((A=$("#ast-q"))==null?void 0:A.value.toLowerCase().trim())||"",E=((L=$("#ast-filter-cat"))==null?void 0:L.value)||"",b=((B=$("#ast-filter-cc"))==null?void 0:B.value)||"",u=((z=$("#ast-filter-status"))==null?void 0:z.value)||"",P=((H=$("#ast-filter-depreciable"))==null?void 0:H.value)||"",h=((C=$("#ast-filter-depr-status"))==null?void 0:C.value)||"";$$("#assets-table tbody tr").forEach(I=>{const _=I.dataset.search||"",y=I.dataset.cat||"",k=I.dataset.cc||"",V=I.dataset.status||"active",T=I.dataset.depreciable||"1",R=I.dataset.immediate||"0",J=I.dataset.deprstatus||"",Y=!c||_.includes(c),K=!E||y===E,Q=!b||k===b,ee=!u||V===u,Z=!P||(P==="depreciable"?T==="1":P==="immediate_50uvt"?R==="1":T==="0"),se=!h||J===h;I.style.display=Y&&K&&Q&&ee&&Z&&se?"":"none"})};(e=$("#ast-q"))==null||e.addEventListener("input",debounce(G,200)),(s=$("#ast-filter-cat"))==null||s.addEventListener("change",G),(n=$("#ast-filter-cc"))==null||n.addEventListener("change",G),(o=$("#ast-filter-status"))==null||o.addEventListener("change",G),(i=$("#ast-filter-depreciable"))==null||i.addEventListener("change",G),(a=$("#ast-filter-depr-status"))==null||a.addEventListener("change",G),(d=$("#btn-new-asset"))==null||d.addEventListener("click",()=>window.openAssetForm()),(v=$("#btn-assets-config"))==null||v.addEventListener("click",()=>{Me(async()=>{const c=document.getElementById("activos-subtab-content");c&&await le(c)})}),(l=$("#btn-import-excel-assets"))==null||l.addEventListener("click",()=>{typeof window._openMassFixedAssetsImportModal=="function"?window._openMassFixedAssetsImportModal({onComplete:async()=>{const c=document.getElementById("activos-subtab-content");c&&await le(c)}}):showToast("Utilidad de importación de activos no disponible","error")}),(p=document.getElementById("btn-export-excel-assets"))==null||p.addEventListener("click",()=>{const c=f.map(b=>{var L,B;const u=(L=b.expand)==null?void 0:L.category_id,P=(B=b.expand)==null?void 0:B.cost_center_id,h=F(b),A={active:"Activo",suspended:"Suspendido",in_repair:"En Reparación",retired:"Retirado",sold:"Vendido",lost:"Perdido",obsolete:"Obsoleto"};return{placa:b.code,nombre:b.name,marca:b.brand||"",modelo:b.model||"",serial:b.serial_number||"",categoria:u?`${u.code} - ${u.name}`:"",es_depreciable:b.is_depreciable!==!1?"Sí":"No",depr_inmediata_50uvt:b.is_immediate_depreciation?"Sí":"No",costo:b.cost,v_residual_niif:b.is_depreciable!==!1?b.is_immediate_depreciation?0:b.residual_value||0:0,v_util_niif:b.is_depreciable!==!1?b.is_immediate_depreciation?1:b.useful_life_niif||0:0,v_util_fiscal:b.is_depreciable!==!1?b.is_immediate_depreciation?1:b.useful_life_fiscal||0:0,depr_acum_niif:h.accumNIIF,depr_acum_fiscal:h.accumFiscal,v_neto_libros:h.netNIIF,dif_temporaria:h.variance,ultimo_periodo:h.lastPeriod||(h.status==="scheduled"?`Inicia ${h.firstEligiblePeriod}`:h.isDepreciable?"Sin causar":"N/A"),meses_pendientes:h.monthsPending,depr_pendiente_niif:h.pendingNIIFAmount,centro_costo:P?`${P.code} - ${P.name}`:"",estado:A[b.status]||b.status||"Activo",ubicacion:b.location||"",fecha_compra:b.purchase_date||"",fecha_servicio:b.start_service_date||""}}),E=[{key:"placa",label:"Placa / Código"},{key:"nombre",label:"Nombre del Activo"},{key:"marca",label:"Marca"},{key:"modelo",label:"Modelo"},{key:"serial",label:"No. Serial"},{key:"categoria",label:"Categoría"},{key:"es_depreciable",label:"Depreciable"},{key:"depr_inmediata_50uvt",label:"Menor Cuantía <= 50 UVT"},{key:"costo",label:"Costo de Adquisición"},{key:"v_residual_niif",label:"Valor Residual NIIF"},{key:"v_util_niif",label:"Vida Útil NIIF (meses)"},{key:"v_util_fiscal",label:"Vida Útil Fiscal (meses)"},{key:"depr_acum_niif",label:"Depr. Acum. NIIF (Libros)"},{key:"depr_acum_fiscal",label:"Depr. Acum. Fiscal"},{key:"v_neto_libros",label:"Valor Neto en Libros"},{key:"ultimo_periodo",label:"Último Periodo Causado"},{key:"meses_pendientes",label:"Meses Pendientes"},{key:"depr_pendiente_niif",label:"Depr. Pendiente NIIF"},{key:"dif_temporaria",label:"Diferencia Temporaria"},{key:"centro_costo",label:"Centro de Costo"},{key:"estado",label:"Estado"},{key:"ubicacion",label:"Ubicación"},{key:"fecha_compra",label:"Fecha de Compra"},{key:"fecha_servicio",label:"Fecha Inicio Servicio"}];window.exportToExcel(c,E,`Listado_Activos_Fijos_${window.todayStr()}`)}),(S=document.getElementById("btn-export-pdf-assets"))==null||S.addEventListener("click",async()=>{var c;try{const E=((c=window.jspdf)==null?void 0:c.jsPDF)??window.jsPDF;if(typeof E!="function"){showToast("No se pudo inicializar el generador PDF. Recarga la página.","error");return}const b=window.drawPdfHeader,u=window.getPdfHeaderContext,P=typeof u=="function"?await u():{companyName:"",companyNit:"",companyAddress:"",softwareName:"GRAVY v2.0",userName:"",generatedAt:new Date().toLocaleString("es-CO")},h=C=>Number(C||0).toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2}),A=new E({orientation:"landscape",unit:"pt",format:"letter"}),L=typeof b=="function"?b(A,P,{title:"Listado de Activos Fijos",subtitles:[`Generado: ${new Date().toLocaleDateString("es-CO")}`]}):{startY:66,marginLeft:24,marginRight:A.internal.pageSize.getWidth()-24},B=f.map(C=>{var T,R;const I=(T=C.expand)==null?void 0:T.category_id,_=(R=C.expand)==null?void 0:R.cost_center_id,y=F(C),k={active:"Activo",suspended:"Suspendido",in_repair:"En Reparación",retired:"Retirado",sold:"Vendido",lost:"Perdido",obsolete:"Obsoleto"},V=C.is_depreciable!==!1?`${C.useful_life_niif||0}m`:"No Depr.";return[C.code,C.name+(C.brand?`
${C.brand} ${C.model||""}`.trim():""),I?I.name:"—",h(C.cost),C.is_depreciable!==!1?h(C.residual_value||0):"—",V,h(y.accumNIIF),h(y.netNIIF),_?_.name:"—",k[C.status]||C.status||"Activo"]}),z=f.reduce((C,I)=>C+(I.cost||0),0),H=f.reduce((C,I)=>C+F(I).accumNIIF,0);B.push(["TOTAL",`${f.length} activos`,"",h(z),"","",h(H),h(z-H),"",""]),A.autoTable({startY:L.startY,head:[["Placa","Nombre / Marca","Categoría","Costo Adq.","V. Residual","V. Útil NIIF","Depr. Acum. NIIF","V. Neto Libros","C. Costo","Estado"]],body:B,theme:"plain",margin:{top:L.startY,left:L.marginLeft,right:24,bottom:26},styles:{font:"helvetica",fontSize:6.5,textColor:[55,55,55],cellPadding:2.2,lineWidth:0,overflow:"linebreak"},headStyles:{fillColor:[230,230,242],textColor:[13,33,55],fontStyle:"bold",fontSize:6.8,lineWidth:{bottom:.3}},columnStyles:{0:{cellWidth:52},1:{cellWidth:110},2:{cellWidth:70},3:{cellWidth:72,halign:"right"},4:{cellWidth:60,halign:"right"},5:{cellWidth:54,halign:"center"},6:{cellWidth:72,halign:"right"},7:{cellWidth:72,halign:"right"},8:{cellWidth:65},9:{cellWidth:50,halign:"center"}},didParseCell:C=>{if(C.section!=="body")return;C.row.index===B.length-1&&(C.cell.styles.fontStyle="bold",C.cell.styles.fillColor=[236,236,236],C.cell.styles.textColor=[13,33,55],C.cell.styles.lineWidth={top:.2})},didDrawPage:C=>{const I=A.internal.pageSize.getWidth(),_=A.internal.pageSize.getHeight();A.setFont("helvetica","normal"),A.setFontSize(7),A.setTextColor(140,140,140),A.text("Reporte generado por GRAVY — Activos Fijos",24,_-10),A.text(`Página ${C.pageNumber}`,I-24,_-10,{align:"right"})}}),A.save(`Listado_Activos_Fijos_${window.todayStr()}.pdf`)}catch(E){showToast(`Error al generar PDF: ${E.message}`,"error")}});const m=document.getElementById("assets-table");m&&window.makeTableSortable(m)}catch(f){t.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-1.5"></i>Error: ${esc(f.message)}</div>`}}window.toggleActivoDepreciable=async(t,e)=>{const s=e?"Habilitar Depreciación de Activo":"Marcar como Activo No Depreciable",n=e?"¿Deseas activar la depreciación para este activo? Comenzará a causar cuota contable y fiscal en las ejecuciones mensuales.":"¿Deseas marcar este activo como NO depreciable (ej. Terreno, Obra de arte o Lote)? El activo mantendrá su costo histórico y no generará gastos de depreciación acumulada.";confirmDialog(s,n,async()=>{try{await pb.update("niif_assets",t,{is_depreciable:e});const o=await pb.get("niif_assets",t);await API.logAudit("UPDATE","Asset",t,`Cambió depreciabilidad de activo ${o.code} a: ${e?"Depreciable":"No Depreciable"}`),showToast(`Activo ${o.code} marcado como ${e?"Depreciable":"No Depreciable"}`,"success");const i=document.getElementById("activos-subtab-content");i&&await le(i)}catch(o){showToast("Error al actualizar estado del activo: "+o.message,"error")}})};async function we(t){var e;t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando categorías contables...</div>';try{const s=await pb.listAll("niif_asset_categories",{sort:"code"}),n=await pb.listAll("accounts",{filter:"active=true",sort:"code"}),o=new Map(n.map(a=>[a.id,a]));t.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h4 class="text-sm font-bold text-gray-800">Categorías de Activos Fijos</h4>
          <p class="text-xs text-gray-500">Defina las políticas de depreciación por defecto y el mapeo al Plan de Cuentas PUC para cada categoría.</p>
        </div>
        ${can("canWrite")?'<button class="btn btn-primary btn-sm" id="btn-new-category"><i class="fas fa-plus mr-1.5"></i>Nueva Categoría</button>':""}
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table" id="asset-categories-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>V. Útil NIIF / Fiscal</th>
                <th>Método Depr.</th>
                <th>V. Residual</th>
                <th>Cuenta Activo</th>
                <th>Cuenta Depr. Acum.</th>
                <th>Cuenta Gasto Depr.</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${s.length?s.map(a=>{const d=o.get(a.account_asset_id),v=o.get(a.account_depr_accum_id),l=o.get(a.account_depr_expense_id);return`
                  <tr class="hover:bg-gray-50/50">
                    <td><strong class="text-indigo-900">${esc(a.code)}</strong></td>
                    <td><span class="text-xs font-bold text-gray-800">${esc(a.name)}</span></td>
                    <td>
                      <span class="badge badge-blue">${a.useful_life_niif_default||"—"} m (NIIF)</span>
                      <span class="badge badge-gray">${a.useful_life_fiscal_default||"—"} m (Fiscal)</span>
                    </td>
                    <td><span class="text-xs text-gray-500">${a.depreciation_method_default==="linea_recta"?"Línea Recta":a.depreciation_method_default||"—"}</span></td>
                    <td><span class="text-xs text-gray-600">${a.residual_value_percent_default||0}%</span></td>
                    <td><span class="text-xxs text-gray-500 font-mono">${d?`${d.code} - ${d.name}`:"—"}</span></td>
                    <td><span class="text-xxs text-gray-500 font-mono">${v?`${v.code} - ${v.name}`:"—"}</span></td>
                    <td><span class="text-xxs text-gray-500 font-mono">${l?`${l.code} - ${l.name}`:"—"}</span></td>
                    <td>${a.active!==!1?'<span class="badge badge-green">Activo</span>':'<span class="badge badge-gray">Inactivo</span>'}</td>
                    <td>
                      <div class="flex gap-2">
                        ${can("canWrite")?`<button class="btn btn-outline btn-xs" onclick="openCategoryForm('${esc(a.id)}')" title="Editar"><i class="fas fa-pencil"></i></button>`:""}
                        ${can("canDelete")?`<button class="btn btn-danger btn-xs" onclick="deleteCategory('${esc(a.id)}')" title="Eliminar"><i class="fas fa-trash-can"></i></button>`:""}
                      </div>
                    </td>
                  </tr>
                `}).join(""):'<tr><td colspan="10" class="text-center py-12 text-gray-400"><i class="fas fa-info-circle mr-1.5"></i>No hay categorías de activos configuradas.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `,(e=$("#btn-new-category"))==null||e.addEventListener("click",()=>window.openCategoryForm());const i=document.getElementById("asset-categories-table");i&&window.makeTableSortable(i)}catch(s){t.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-1.5"></i>Error: ${esc(s.message)}</div>`}}window.openCategoryForm=async t=>{var a;let e=null;if(t)try{e=await pb.get("niif_asset_categories",t)}catch(d){return showToast("Error al cargar categoría: "+d.message,"error")}let s=[];try{s=await pb.listAll("accounts",{filter:"active=true",sort:"code"})}catch(d){return showToast("Error al cargar plan de cuentas: "+d.message,"error")}const n=(d,v)=>`
      <option value="">-- Seleccionar Cuenta --</option>
      ${s.filter(p=>p.code.startsWith(d)).map(p=>`<option value="${esc(p.id)}" ${v===p.id?"selected":""}>${esc(p.code)} - ${esc(p.name)}</option>`).join("")}
    `,o=t?"Editar Categoría de Activos":"Nueva Categoría de Activos",i=`
    <form class="space-y-4 text-xs" id="category-form">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label">Código <span class="text-red-500">*</span></label>
          <input id="cat-code" class="form-input" placeholder="Ej: VEH" value="${esc((e==null?void 0:e.code)||"")}" style="text-transform:uppercase" required ${t?"disabled":""}>
        </div>
        <div class="form-group">
          <label class="form-label">Nombre <span class="text-red-500">*</span></label>
          <input id="cat-name" class="form-input" placeholder="Ej: VEHÍCULOS" value="${esc((e==null?void 0:e.name)||"")}" style="text-transform:uppercase" required>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="form-group">
          <label class="form-label">Vida Útil NIIF (Meses)</label>
          <input id="cat-life-niif" type="number" class="form-input" placeholder="Ej: 120" value="${(e==null?void 0:e.useful_life_niif_default)||""}">
        </div>
        <div class="form-group">
          <label class="form-label">Vida Útil Fiscal (Meses)</label>
          <input id="cat-life-fiscal" type="number" class="form-input" placeholder="Ej: 120" value="${(e==null?void 0:e.useful_life_fiscal_default)||""}">
        </div>
        <div class="form-group">
          <label class="form-label">Método Depreciación</label>
          <select id="cat-method" class="form-input">
            <option value="linea_recta" ${(e==null?void 0:e.depreciation_method_default)==="linea_recta"?"selected":""}>Línea Recta</option>
            <option value="saldos_decrecientes" ${(e==null?void 0:e.depreciation_method_default)==="saldos_decrecientes"?"selected":""}>Saldos Decrecientes</option>
            <option value="unidades_produccion" ${(e==null?void 0:e.depreciation_method_default)==="unidades_produccion"?"selected":""}>Unidades Producción</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Valor Residual Defecto (%)</label>
          <input id="cat-residual" type="number" class="form-input" placeholder="Ej: 10" value="${(e==null?void 0:e.residual_value_percent_default)||"0"}">
        </div>
      </div>

      <h5 class="text-xs font-bold text-gray-700 uppercase tracking-wider border-b pb-1 mt-4">Mapeo Contable PUC (Cuentas)</h5>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label">Cuenta del Activo (Clase 15)</label>
          <select id="cat-acc-asset" class="form-input">${n("15",e==null?void 0:e.account_asset_id)}</select>
        </div>
        <div class="form-group">
          <label class="form-label">Cuenta Depr. Acumulada (Clase 159)</label>
          <select id="cat-acc-depr-accum" class="form-input">${n("159",e==null?void 0:e.account_depr_accum_id)}</select>
        </div>
        <div class="form-group">
          <label class="form-label">Cuenta Gasto Depreciación (Clase 5)</label>
          <select id="cat-acc-depr-exp" class="form-input">${n("5",e==null?void 0:e.account_depr_expense_id)}</select>
        </div>
        <div class="form-group">
          <label class="form-label">Cuenta Deterioro Acumulado (Clase 159/1)</label>
          <select id="cat-acc-imp-accum" class="form-input">${n("159",e==null?void 0:e.account_impairment_accum_id)}</select>
        </div>
        <div class="form-group">
          <label class="form-label">Cuenta Gasto Deterioro (Clase 5)</label>
          <select id="cat-acc-imp-exp" class="form-input">${n("5",e==null?void 0:e.account_impairment_expense_id)}</select>
        </div>
        <div class="form-group">
          <label class="form-label">Cuenta Superávit Revaluación (Clase 3)</label>
          <select id="cat-acc-reval" class="form-input">${n("3",e==null?void 0:e.account_revaluation_id)}</select>
        </div>
        <div class="form-group">
          <label class="form-label">Cuenta Ganancia en Bajas (Clase 4)</label>
          <select id="cat-acc-gain" class="form-input">${n("4",e==null?void 0:e.account_disposal_gain_id)}</select>
        </div>
        <div class="form-group">
          <label class="form-label">Cuenta Pérdida en Bajas (Clase 5)</label>
          <select id="cat-acc-loss" class="form-input">${n("5",e==null?void 0:e.account_disposal_loss_id)}</select>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Estado</label>
        <select id="cat-active" class="form-input">
          <option value="1" ${(e==null?void 0:e.active)!==!1?"selected":""}>Activo</option>
          <option value="0" ${(e==null?void 0:e.active)===!1?"selected":""}>Inactivo</option>
        </select>
      </div>
    </form>
  `;openModal(o,i,`
    <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary btn-sm" id="btn-save-cat"><i class="fas fa-check mr-1.5"></i>Guardar Categoría</button>
  `,!0),(a=$("#btn-save-cat"))==null||a.addEventListener("click",async()=>{const d=getInputVal("cat-code").toUpperCase().trim(),v=getInputVal("cat-name").toUpperCase().trim();if(!d||!v)return showToast("El código y el nombre son campos obligatorios","warning");const l={code:d,name:v,useful_life_niif_default:Number(getInputVal("cat-life-niif"))||null,useful_life_fiscal_default:Number(getInputVal("cat-life-fiscal"))||null,depreciation_method_default:getSelectVal("cat-method")||null,residual_value_percent_default:Number(getInputVal("cat-residual"))||0,account_asset_id:getSelectVal("cat-acc-asset")||null,account_depr_accum_id:getSelectVal("cat-acc-depr-accum")||null,account_depr_expense_id:getSelectVal("cat-acc-depr-exp")||null,account_impairment_accum_id:getSelectVal("cat-acc-imp-accum")||null,account_impairment_expense_id:getSelectVal("cat-acc-imp-exp")||null,account_revaluation_id:getSelectVal("cat-acc-reval")||null,account_disposal_gain_id:getSelectVal("cat-acc-gain")||null,account_disposal_loss_id:getSelectVal("cat-acc-loss")||null,active:getSelectVal("cat-active")==="1"};try{if(t)await pb.update("niif_asset_categories",t,l),await API.logAudit("UPDATE","Asset Category",t,`Modificó categoría de activo: ${d} - ${v}`),showToast("Categoría actualizada con éxito","success");else{const S=await pb.create("niif_asset_categories",l);await API.logAudit("CREATE","Asset Category",S.id,`Creó categoría de activo: ${d} - ${v}`),showToast("Categoría creada con éxito","success")}closeModal();const p=document.getElementById("activos-subtab-content");p&&await we(p)}catch(p){showToast("Error al guardar categoría: "+p.message,"error")}})};window.deleteCategory=async t=>{confirmDialog("Eliminar Categoría","¿Estás seguro de que deseas eliminar esta categoría? Si hay activos asociados a ella, esta acción fallará.",async()=>{try{const e=await pb.get("niif_asset_categories",t);if((await pb.list("niif_assets",{filter:`category_id="${t}"`,perPage:1})).items.length>0)return showToast("No se puede eliminar la categoría porque hay activos fijos asignados a ella.","error");await pb.delete("niif_asset_categories",t),await API.logAudit("DELETE","Asset Category",t,`Eliminó categoría de activo: ${e.code}`),showToast("Categoría eliminada con éxito","success");const n=document.getElementById("activos-subtab-content");n&&await we(n)}catch(e){showToast("Error al eliminar categoría: "+e.message,"error")}})};window.openAssetForm=async t=>{var r,F,w,M,q,j,W,D,U,G;let e=null;if(t)try{e=await pb.get("niif_assets",t)}catch(m){return showToast("Error al cargar activo: "+m.message,"error")}let s=[],n=[],o=[],i=[],a=[],d=52374,v=be();try{const[m,c,E,b,u,P,h]=await Promise.all([pb.listAll("niif_asset_categories",{filter:"active=true",sort:"code",expand:"account_asset_id"}),pb.listAll("cost_centers",{filter:"active=true",sort:"code"}),pb.listAll("users",{sort:"name"}),pb.listAll("third_parties",{filter:"active=true",sort:"name"}),pb.listAll("niif_assets",{sort:"code"}),Ne(),ce(!0)]);s=m,n=c,o=E,i=b,a=u,d=P||52374,v=h,t&&(a=a.filter(A=>A.id!==t))}catch(m){return showToast("Error al cargar dependencias: "+m.message,"error")}const l=window.gravyInfoTip||(()=>""),p=window.fmt||(m=>`$ ${m.toLocaleString("es-CO")}`),S=t?"Editar Activo Fijo":"Nuevo Activo Fijo",f=`
    <form class="space-y-4 text-xs" id="asset-form">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="form-group">
          <label class="form-label">Código / Placa <span class="text-red-500">*</span></label>
          <div class="flex gap-1.5">
            <input id="ast-code" class="form-input flex-1" placeholder="Ej: AST-001 o 15280501" value="${esc((e==null?void 0:e.code)||"")}" style="text-transform:uppercase" required ${t?"disabled":""}>
            ${t?"":'<button type="button" class="btn btn-outline btn-xs px-2" id="btn-suggest-ast-code" title="Sugerir siguiente consecutivo según categoría"><i class="fas fa-wand-magic-sparkles text-indigo-600"></i></button>'}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Nombre del Activo <span class="text-red-500">*</span></label>
          <input id="ast-name" class="form-input" placeholder="Ej: Planta Eléctrica Principal" value="${esc((e==null?void 0:e.name)||"")}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Categoría <span class="text-red-500">*</span></label>
          <select id="ast-cat" class="form-input" required>
            <option value="">-- Seleccionar Categoría --</option>
            ${s.map(m=>`<option value="${esc(m.id)}" ${(e==null?void 0:e.category_id)===m.id?"selected":""}>${esc(m.code)} - ${esc(m.name)}</option>`).join("")}
          </select>
        </div>
      </div>

      <h5 class="text-xs font-bold text-gray-700 uppercase tracking-wider border-b pb-1 mt-4 flex items-center justify-between">
        <span>Parámetros Financieros y Depreciación</span>
        <span class="text-xxs font-normal text-gray-400">NIC 16 / NIIF PYMES Sec. 17</span>
      </h5>

      <!-- Switch Activo Depreciable -->
      <div class="p-3 bg-indigo-50/70 border border-indigo-100 rounded-xl flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
            <i class="fas fa-calculator"></i>
          </div>
          <div>
            <div class="font-bold text-gray-900 text-xs">¿Este activo es sujeto a Depreciación?</div>
            <div class="text-gray-500 text-xxs">Desactiva esta opción para Terrenos, Lotes, Obras de arte o Activos en montaje (no generarán cuota de depreciación acumulada).</div>
          </div>
        </div>
        <label class="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" id="ast-is-depreciable" class="sr-only peer" ${(e==null?void 0:e.is_depreciable)!==!1?"checked":""}>
          <div class="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
        </label>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="form-group">
          <label class="form-label">Costo de Adquisición ($ COP) <span class="text-red-500">*</span></label>
          <input id="ast-cost" type="number" class="form-input" placeholder="Costo total de compra" value="${(e==null?void 0:e.cost)||""}" required>
        </div>
        <div class="form-group depr-param-field">
          <label class="form-label">Valor Residual NIIF ($ COP)</label>
          <input id="ast-residual" type="number" class="form-input" placeholder="Valor de salvamento NIIF" value="${(e==null?void 0:e.residual_value)??"0"}">
        </div>
        <div class="form-group depr-param-field">
          <label class="form-label">Método Depreciación</label>
          <select id="ast-method" class="form-input">
            <option value="linea_recta" ${(e==null?void 0:e.depreciation_method)==="linea_recta"?"selected":""}>Línea Recta</option>
            <option value="saldos_decrecientes" ${(e==null?void 0:e.depreciation_method)==="saldos_decrecientes"?"selected":""}>Saldos Decrecientes</option>
            <option value="unidades_produccion" ${(e==null?void 0:e.depreciation_method)==="unidades_produccion"?"selected":""}>Unidades Producción</option>
          </select>
        </div>
      </div>

      <!-- Opción Depreciación Inmediata Menor Cuantía <= 50 UVT (Art. 1.2.1.18.5 DUR 1625 / E.T.) -->
      <div id="ast-immediate-depr-card" class="p-3.5 rounded-xl border transition-all depr-param-field ${!v.allow_immediate_50uvt&&!(e!=null&&e.is_immediate_depreciation)?"hidden":""}" style="background:linear-gradient(135deg, #FAF5FF 0%, #F5F3FF 100%); border-color:#DDD6FE">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3 flex-1">
            <div id="ast-imm-icon" class="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-sm shrink-0">
              <i class="fas fa-bolt"></i>
            </div>
            <div class="space-y-0.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-bold text-gray-900 text-xs">Depreciación Inmediata (≤ 50 UVT)</span>
                ${l("Menor Cuantía ≤ 50 UVT","Permite depreciar el 100% del activo en el mismo mes de compra (Art. 1.2.1.18.5 DUR 1625/2016).","Al activarlo, fija vida útil en 1 mes y valor residual en $0 tanto en NIIF como en Fiscal.")}
                <span id="ast-uvt-badge" class="badge badge-gray text-[10px]">Evaluando UVT...</span>
              </div>
              <div id="ast-uvt-calc-detail" class="text-[10px] font-semibold text-purple-900 pt-0.5"></div>
            </div>
          </div>
          <label class="relative inline-flex items-center cursor-pointer shrink-0" title="Activar/Desactivar depreciación inmediata al 100% (<= 50 UVT)">
            <input type="checkbox" id="ast-is-immediate-depr" class="sr-only peer" ${e!=null&&e.is_immediate_depreciation?"checked":""}>
            <div class="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-disabled:opacity-40 peer-disabled:cursor-not-allowed peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
          </label>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 depr-param-field" id="ast-lifes-row">
        <div class="form-group">
          <label class="form-label">Vida Útil NIIF (Meses) <span class="text-red-500 life-req">*</span></label>
          <input id="ast-life-niif" type="number" class="form-input" placeholder="Vida útil contable en meses" value="${(e==null?void 0:e.useful_life_niif)||""}">
        </div>
        <div class="form-group">
          <label class="form-label">Vida Útil Fiscal (Meses) <span class="text-red-500 life-req">*</span></label>
          <input id="ast-life-fiscal" type="number" class="form-input" placeholder="Vida útil tributaria en meses" value="${(e==null?void 0:e.useful_life_fiscal)||""}">
        </div>
      </div>

      <!-- Depreciación Acumulada Previa / Saldos Iniciales -->
      <div class="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-2 depr-param-field" id="ast-init-depr-panel">
        <div class="flex items-center justify-between">
          <div class="text-xxs font-bold text-gray-700 flex items-center gap-1.5">
            <i class="fas fa-history text-indigo-500"></i> Depreciación Acumulada Previa / Saldo Inicial Individual
          </div>
          <button type="button" class="btn btn-outline btn-xs" id="btn-calc-init-depr" style="font-size:10px; padding:2px 8px;">
            <i class="fas fa-calculator mr-1"></i>Calcular cuotas a la fecha de corte
          </button>
        </div>
        <div class="text-xxs text-gray-500">Si este activo tenía depreciación acumulada antes del periodo actual (ej. a diciembre 2025), ingrese la porción individual correspondiente a esta placa.</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-1">
          <div class="form-group">
            <label class="form-label text-xxs">Depr. Acumulada Inicial NIIF ($)</label>
            <input id="ast-init-depr-niif" type="number" class="form-input text-xs" placeholder="0" value="${(e==null?void 0:e.initial_depreciation_niif)||""}">
          </div>
          <div class="form-group">
            <label class="form-label text-xxs">Depr. Acumulada Inicial Fiscal ($)</label>
            <input id="ast-init-depr-fiscal" type="number" class="form-input text-xs" placeholder="0" value="${(e==null?void 0:e.initial_depreciation_fiscal)||""}">
          </div>
          <div class="form-group">
            <label class="form-label text-xxs">Periodo de Corte Saldo Inicial (Cierre)</label>
            <input id="ast-init-depr-period" type="month" class="form-input text-xs" placeholder="AAAA-MM" value="${(e==null?void 0:e.last_depreciation_period)||"2025-12"}">
          </div>
        </div>
        <div class="text-[10px] text-indigo-700 bg-indigo-50/70 p-2 rounded-lg border border-indigo-100 flex items-start gap-1.5">
          <i class="fas fa-circle-info mt-0.5 text-indigo-500"></i>
          <span><strong>Nota Contable:</strong> La cuenta PUC de la categoría (ej. 15923501) puede agrupar varios activos fijos. Ingrese aquí únicamente la alícuota que pertenece a este activo físico individual. El sistema tomará este periodo de corte para calcular con precisión los meses pendientes en el año en curso.</span>
        </div>
      </div>

      <div id="ast-non-depr-banner" class="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs flex items-center gap-2" style="display:none">
        <i class="fas fa-info-circle text-amber-600 text-sm"></i>
        <span>Este activo está catalogado como <strong>No Depreciable</strong>. Su valor en libros se mantendrá igual a su costo histórico salvo revaluaciones o deterioros.</span>
      </div>

      <h5 class="text-xs font-bold text-gray-700 uppercase tracking-wider border-b pb-1 mt-4">Ubicación y Responsable</h5>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="form-group">
          <label class="form-label">Centro de Costos</label>
          <select id="ast-cc" class="form-input">
            <option value="">-- Ninguno --</option>
            ${n.map(m=>`<option value="${esc(m.id)}" ${(e==null?void 0:e.cost_center_id)===m.id?"selected":""}>${esc(m.code)} - ${esc(m.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Responsable Custodia (Empleado)</label>
          <select id="ast-owner" class="form-input">
            <option value="">-- Seleccionar Empleado --</option>
            ${i.filter(m=>m.type==="EMPLEADO").map(m=>`<option value="${esc(m.id)}" ${(e==null?void 0:e.custodian_tp_id)===m.id?"selected":""}>${esc(m.name)}${m.doc_number?` (${esc(m.doc_number)})`:""}${m.job_title?` — ${esc(m.job_title)}`:""}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Ubicación Física</label>
          <input id="ast-location" class="form-input" placeholder="Ej: Oficina 302, Sede Norte" value="${esc((e==null?void 0:e.location)||"")}">
        </div>
        <div class="form-group">
          <label class="form-label">Activo Principal (NIIF Componente)</label>
          <select id="ast-parent" class="form-input">
            <option value="">-- Ninguno (Activo Principal) --</option>
            ${a.map(m=>`<option value="${esc(m.id)}" ${(e==null?void 0:e.parent_asset_id)===m.id?"selected":""}>${esc(m.code)} - ${esc(m.name)}</option>`).join("")}
          </select>
        </div>
      </div>

      <h5 class="text-xs font-bold text-gray-700 uppercase tracking-wider border-b pb-1 mt-4">Adquisición e Identificación</h5>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="form-group">
          <label class="form-label">Proveedor</label>
          <select id="ast-provider" class="form-input">
            <option value="">-- Seleccionar Proveedor --</option>
            ${i.map(m=>`<option value="${esc(m.id)}" ${(e==null?void 0:e.provider_id)===m.id?"selected":""}>${esc(m.doc_number)} - ${esc(m.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Nro Factura</label>
          <input id="ast-inv-num" class="form-input" placeholder="Ej: FE-1234" value="${esc((e==null?void 0:e.invoice_number)||"")}">
        </div>
        <div class="form-group">
          <label class="form-label">Fecha Compra <span class="text-red-500 date-req">*</span></label>
          <input id="ast-purchase-date" type="date" class="form-input" value="${(e==null?void 0:e.purchase_date)||""}">
        </div>
        <div class="form-group">
          <label class="form-label">Puesta en Servicio</label>
          <input id="ast-service-date" type="date" class="form-input" value="${(e==null?void 0:e.start_service_date)||""}">
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="form-group">
          <label class="form-label">Marca</label>
          <input id="ast-brand" class="form-input" placeholder="Ej: Caterpillar" value="${esc((e==null?void 0:e.brand)||"")}">
        </div>
        <div class="form-group">
          <label class="form-label">Modelo / Serie</label>
          <input id="ast-model" class="form-input" placeholder="Ej: 320D / S-45678" value="${esc((e==null?void 0:e.model)||"")}">
        </div>
        <div class="form-group">
          <label class="form-label">Fotografía del Activo (URL)</label>
          <input id="ast-photo" class="form-input" placeholder="URL de la imagen" value="${esc((e==null?void 0:e.photo_url)||"")}">
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="form-group">
          <label class="form-label">Placa de Identificación / QR</label>
          <input id="ast-qr" class="form-input" placeholder="Código impreso en placa o QR" value="${esc((e==null?void 0:e.qr_code)||"")}">
        </div>
        <div class="form-group">
          <label class="form-label">Estado Físico / Operativo</label>
          <select id="ast-status" class="form-input">
            <option value="active" ${(e==null?void 0:e.status)==="active"||!e?"selected":""}>Activo (En Operación)</option>
            <option value="suspended" ${(e==null?void 0:e.status)==="suspended"?"selected":""}>Suspendido (Sin depreciar temporalmente)</option>
            <option value="in_repair" ${(e==null?void 0:e.status)==="in_repair"?"selected":""}>En Reparación</option>
            <option value="retired" ${(e==null?void 0:e.status)==="retired"?"selected":""}>Dado de Baja (Retirado)</option>
            <option value="sold" ${(e==null?void 0:e.status)==="sold"?"selected":""}>Vendido</option>
          </select>
        </div>
      </div>
    </form>
  `;openModal(S,f,`
    <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary btn-sm" id="btn-save-asset"><i class="fas fa-check mr-1.5"></i>Guardar Activo</button>
  `,!0);const x=(m=!1)=>{var V;const c=!!((V=document.getElementById("ast-is-depreciable"))!=null&&V.checked),E=document.getElementById("ast-is-immediate-depr"),b=document.getElementById("ast-uvt-badge"),u=document.getElementById("ast-uvt-calc-detail"),P=document.getElementById("ast-immediate-depr-card"),h=$("#ast-life-niif"),A=$("#ast-life-fiscal"),L=$("#ast-residual");if(!E||!c)return;const B=Number(getInputVal("ast-cost")||0),z=getInputVal("ast-purchase-date")||getInputVal("ast-service-date")||X(),{year:H,uvtValue:C,limit50Uvt:I}=_e(z,d),_=B>0?B/C:0;if(!(B>0&&B<=I)){const T=E.checked;if(E.checked=!1,E.disabled=!0,P&&(P.style.background="#F9FAFB",P.style.borderColor="#E5E7EB"),B<=0?(b&&(b.className="badge badge-gray text-[10px]",b.innerHTML=`<i class="fas fa-circle-info mr-1"></i>Tope 50 UVT (${H}): ${p(I)}`),u&&(u.className="text-[10px] font-medium text-gray-500 pt-0.5",u.textContent=`1 UVT (${H}) = ${p(C)}. Ingrese un costo ≤ ${p(I)} para habilitar esta opción.`)):(b&&(b.className="badge badge-orange text-[10px]",b.innerHTML=`<i class="fas fa-lock mr-1"></i>Supera 50 UVT (${_.toFixed(1)} UVT) — No elegible`),u&&(u.className="text-[10px] font-semibold text-amber-800 pt-0.5",u.textContent=`Equivale a ${_.toFixed(2)} UVT (supera tope ${p(I)}). Regla activa: ${xe(v.start_policy)}.`)),T){if(h){h.readOnly=!1;const R=s.find(J=>J.id===getSelectVal("ast-cat"));h.value==="1"&&(h.value=String((R==null?void 0:R.useful_life_niif_default)||60))}if(A){A.readOnly=!1;const R=s.find(J=>J.id===getSelectVal("ast-cat"));A.value==="1"&&(A.value=String((R==null?void 0:R.useful_life_fiscal_default)||60))}L&&(L.readOnly=!1)}return}if(!v.allow_immediate_50uvt&&!E.checked){E.disabled=!0;return}E.disabled=!1,!t&&!m&&v.auto_suggest_50uvt&&E.dataset.userTouched!=="true"&&(E.checked=!0);const k=E.checked;if(P&&(P.style.background=k?"linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)":"linear-gradient(135deg, #FAF5FF 0%, #F5F3FF 100%)",P.style.borderColor=k?"#6EE7B7":"#DDD6FE"),b&&(b.className=k?"badge badge-green text-[10px]":"badge badge-purple text-[10px]",b.innerHTML=k?`<i class="fas fa-bolt mr-1"></i>Activa: 100% en mes de compra (${_.toFixed(1)} UVT)`:`<i class="fas fa-check-circle mr-1"></i>Elegible: ${_.toFixed(2)} UVT (≤ 50 UVT)`),u&&(u.className=k?"text-[10px] font-bold text-emerald-900 pt-0.5":"text-[10px] font-semibold text-purple-900 pt-0.5",u.textContent=k?`✓ 100% (${p(B)}) en 1 cuota (Vida útil = 1 mes, Residual = $0).`:`Tope 50 UVT (${p(I)}). Si no se activa, aplica: ${xe(v.start_policy)}.`),k)h&&(h.value&&h.value!=="1"&&(h.dataset.prevLife=h.value),h.value="1",h.readOnly=!0),A&&(A.value&&A.value!=="1"&&(A.dataset.prevLife=A.value),A.value="1",A.readOnly=!0),L&&(L.value&&L.value!=="0"&&(L.dataset.prevResidual=L.value),L.value="0",L.readOnly=!0);else if(m){const T=s.find(R=>R.id===getSelectVal("ast-cat"));if(h&&(h.readOnly=!1,h.value=h.dataset.prevLife||String((T==null?void 0:T.useful_life_niif_default)||60)),A&&(A.readOnly=!1,A.value=A.dataset.prevLife||String((T==null?void 0:T.useful_life_fiscal_default)||60)),L){L.readOnly=!1;const R=((T==null?void 0:T.residual_value_percent_default)||0)/100;L.value=L.dataset.prevResidual||String(Math.round(B*R))}}},g=()=>{var E;const m=!!((E=document.getElementById("ast-is-depreciable"))!=null&&E.checked);$$(".depr-param-field").forEach(b=>{b.style.display=m?"":"none"});const c=document.getElementById("ast-non-depr-banner");c&&(c.style.display=m?"none":"flex"),$$(".life-req").forEach(b=>{b.style.display=m?"inline":"none"}),$$(".date-req").forEach(b=>{b.style.display=m?"inline":"none"}),m&&x(!1)};(r=document.getElementById("ast-is-depreciable"))==null||r.addEventListener("change",g),(F=document.getElementById("ast-is-immediate-depr"))==null||F.addEventListener("change",m=>{m.currentTarget.dataset.userTouched="true",x(!0)}),(w=document.getElementById("ast-purchase-date"))==null||w.addEventListener("change",()=>x(!1)),(M=document.getElementById("ast-service-date"))==null||M.addEventListener("change",()=>x(!1)),g();const N=(m,c=!1)=>{var B,z;if(!m||t)return;const E=$("#ast-code");if(!E||!c&&E.value.trim()&&E.dataset.autoFilled!=="true")return;const b=s.find(H=>H.id===m);if(!b)return;const u=(((z=(B=b.expand)==null?void 0:B.account_asset_id)==null?void 0:z.code)||"").replace(/[^0-9]/g,""),P=u||b.code||"AST";let h=0;a.forEach(H=>{const C=String(H.code||"").trim();if(u&&C.startsWith(u)){const I=C.slice(u.length).replace(/[^0-9]/g,""),_=parseInt(I,10);!isNaN(_)&&_>h&&(h=_)}else if(!u&&C.startsWith(P)){const I=C.slice(P.length).replace(/[^0-9]/g,""),_=parseInt(I,10);!isNaN(_)&&_>h&&(h=_)}});const A=h+1;let L="";u?L=`${u}${String(A).padStart(2,"0")}`:L=`${P}-${String(A).padStart(3,"0")}`,E.value=L,E.dataset.autoFilled="true",c&&showToast(`Código sugerido generado: ${L}`,"info",3e3)};(q=$("#btn-suggest-ast-code"))==null||q.addEventListener("click",()=>{const m=getSelectVal("ast-cat");if(!m){showToast("Selecciona primero una categoría para sugerir el código","warning");return}N(m,!0)}),(j=$("#ast-code"))==null||j.addEventListener("input",()=>{const m=$("#ast-code");m&&(m.dataset.autoFilled="false")}),(W=$("#ast-cat"))==null||W.addEventListener("change",()=>{const m=getSelectVal("ast-cat");if(!m)return;const c=s.find(A=>A.id===m);if(!c)return;t||N(m,!1);const E=Number(getInputVal("ast-cost")||0),b=$("#ast-life-niif"),u=$("#ast-life-fiscal"),P=$("#ast-method"),h=$("#ast-residual");if(b&&!b.value&&(b.value=String(c.useful_life_niif_default||"")),u&&!u.value&&(u.value=String(c.useful_life_fiscal_default||"")),P&&(P.value=c.depreciation_method_default||"linea_recta"),h&&(!h.value||h.value==="0")){const A=(c.residual_value_percent_default||0)/100;h.value=String(Math.round(E*A))}}),(D=$("#ast-cost"))==null||D.addEventListener("input",()=>{var P;if(x(!1),!!((P=document.getElementById("ast-is-immediate-depr"))!=null&&P.checked))return;const c=Number(getInputVal("ast-cost")||0),E=getSelectVal("ast-cat");if(!E)return;const b=s.find(h=>h.id===E);if(!b||!b.residual_value_percent_default)return;const u=$("#ast-residual");if(u){const h=b.residual_value_percent_default/100;u.value=String(Math.round(c*h))}}),(U=$("#btn-calc-init-depr"))==null||U.addEventListener("click",()=>{var k;const m=Number(getInputVal("ast-cost")||0),c=!!((k=document.getElementById("ast-is-immediate-depr"))!=null&&k.checked),E=c?0:Number(getInputVal("ast-residual")||0),b=c?1:Number(getInputVal("ast-life-niif")||0),u=getInputVal("ast-purchase-date")||getInputVal("ast-service-date"),P=getInputVal("ast-init-depr-period")||"2025-12";if(!m||!b||!u||!P)return showToast("Ingrese costo, vida útil, fecha de compra y periodo de corte para calcular","warning");const h=re({is_depreciable:!0,is_immediate_depreciation:c,purchase_date:u});if(!h||P<h){const V=$("#ast-init-depr-niif"),T=$("#ast-init-depr-fiscal");return V&&(V.value="0"),T&&(T.value="0"),showToast(`El activo inicia depreciación en ${h||u}; al corte ${P} su depreciación acumulada es $ 0.`,"info")}const[A,L]=h.split("-").map(Number),[B,z]=P.split("-").map(Number),H=c?1:Math.min(b,Math.max(0,(B-A)*12+(z-L)+1)),C=(m-E)/b,I=Math.min(m-E,Math.round(C*H)),_=$("#ast-init-depr-niif"),y=$("#ast-init-depr-fiscal");_&&(_.value=String(I)),y&&(y.value=String(I)),showToast(`Cuotas calculadas: ${H} mes(es) desde ${h} hasta ${P} = $ ${I.toLocaleString("es-CO")}`,"info")}),(G=$("#btn-save-asset"))==null||G.addEventListener("click",async()=>{var H,C,I;const m=getInputVal("ast-code").toUpperCase().trim(),c=getInputVal("ast-name").trim(),E=Number(getInputVal("ast-cost")),b=getSelectVal("ast-cat"),u=!!((H=document.getElementById("ast-is-depreciable"))!=null&&H.checked),P=u&&!!((C=document.getElementById("ast-is-immediate-depr"))!=null&&C.checked),h=getInputVal("ast-purchase-date"),A=getInputVal("ast-service-date");if(!m||!c||!E||!b)return showToast("Por favor llene todos los campos obligatorios (*)","warning");if(P){const{year:_,limit50Uvt:y}=_e(h||A||X(),d);if(E>y)return showToast(`El costo supera el tope de 50 UVT (${p(y)} para ${_}). No aplica para Depreciación Inmediata.`,"error")}const L=u?P?1:Number(getInputVal("ast-life-niif")):Number(getInputVal("ast-life-niif"))||(e==null?void 0:e.useful_life_niif)||120,B=u?P?1:Number(getInputVal("ast-life-fiscal")):Number(getInputVal("ast-life-fiscal"))||(e==null?void 0:e.useful_life_fiscal)||120;if(u){if(!L||!B)return showToast("Para un activo depreciable, las vidas útiles NIIF y Fiscal en meses son obligatorias","warning");if(!h&&!A)return showToast("Para un activo depreciable, ingrese al menos la fecha de compra o de puesta en servicio","warning")}const z={code:m,name:c,cost:E,category_id:b,is_depreciable:u,is_immediate_depreciation:P,useful_life_niif:L,useful_life_fiscal:B,residual_value:u&&!P?Number(getInputVal("ast-residual")||0):0,initial_depreciation_niif:u?Number(getInputVal("ast-init-depr-niif")||0):0,initial_depreciation_fiscal:u?Number(getInputVal("ast-init-depr-fiscal")||0):0,last_depreciation_period:u&&(getInputVal("ast-init-depr-period").trim()||(e==null?void 0:e.last_depreciation_period))||null,depreciation_method:u&&getSelectVal("ast-method")||"linea_recta",cost_center_id:getSelectVal("ast-cc")||null,custodian_tp_id:getSelectVal("ast-owner")||null,owner_id:(e==null?void 0:e.owner_id)||null,location:getInputVal("ast-location").trim(),parent_asset_id:getSelectVal("ast-parent")||null,provider_id:getSelectVal("ast-provider")||null,invoice_number:getInputVal("ast-inv-num").trim(),invoice_date:h||null,purchase_date:h||null,start_service_date:A||h||null,brand:getInputVal("ast-brand").trim(),model:getInputVal("ast-model").trim(),photo_url:getInputVal("ast-photo").trim(),qr_code:getInputVal("ast-qr").trim()||m,status:getSelectVal("ast-status")||"active",active:getSelectVal("ast-status")!=="retired"};try{if(t)await pb.update("niif_assets",t,z),await API.logAudit("UPDATE","Asset",t,`Modificó ficha de activo: ${m} - ${c} (${u?"Depreciable":"No Depreciable"})`),showToast("Activo fijo actualizado correctamente","success");else{const y=await pb.create("niif_assets",z);await API.logAudit("CREATE","Asset",y.id,`Creó ficha de activo: ${m} - ${c} (${u?"Depreciable":"No Depreciable"})`),showToast("Activo fijo creado correctamente","success")}closeModal();const _=document.getElementById("activos-subtab-content");_&&await le(_)}catch(_){let y="";if((I=_==null?void 0:_.data)!=null&&I.data&&typeof _.data.data=="object"){const k=Object.entries(_.data.data);if(k.length>0){const V={code:"Código/Placa",name:"Nombre",cost:"Costo",category_id:"Categoría",depreciation_method:"Método depreciación",useful_life_niif:"Vida útil NIIF",useful_life_fiscal:"Vida útil Fiscal",provider_id:"Proveedor"};y=": "+k.map(([T,R])=>{const J=V[T]||T,Y=(R==null?void 0:R.message)||(R==null?void 0:R.code)||"inválido";return`${J} (${Y==="Value must be unique."?"ya existe, asigne otro código":Y})`}).join(", ")}}else(_==null?void 0:_.status)===400&&(_==null?void 0:_.message)==="Failed to create record."?y=": Tu rol actual no tiene permisos suficientes para registrar activos fijos o hay datos incompletos.":_!=null&&_.message&&(y=": "+_.message);showToast("Error al guardar activo"+y,"error",8e3)}})};window.deleteAsset=async t=>{confirmDialog("Eliminar Activo","¿Estás seguro de que deseas eliminar permanentemente este activo de la base de datos? Esta acción es irreversible.",async()=>{var e;try{const s=await pb.get("niif_assets",t);await pb.delete("niif_assets",t),await API.logAudit("DELETE","Asset",t,`Eliminó activo fijo: ${s.code} - ${s.name}`),showToast("Activo fijo eliminado","success");const n=document.getElementById("activos-subtab-content");n&&await le(n)}catch(s){const n=(s==null?void 0:s.status)===400&&((e=s==null?void 0:s.message)!=null&&e.includes("delete")||(s==null?void 0:s.message)==="Failed to delete record.")?"No tienes permisos de rol para eliminar activos fijos.":s.message;showToast("Error al eliminar activo: "+n,"error")}})};window.viewAssetDetail=async t=>{var g,N,r,F;let e=null,s=null,n=null,o=null,i=[],a=[];try{e=await pb.get("niif_assets",t,{expand:"category_id,cost_center_id,owner_id,custodian_tp_id,provider_id"}),s=(g=e.expand)==null?void 0:g.category_id,n=(N=e.expand)==null?void 0:N.cost_center_id,o=((r=e.expand)==null?void 0:r.custodian_tp_id)||((F=e.expand)==null?void 0:F.owner_id);try{i=await pb.listAll("niif_asset_events",{filter:`asset_id="${t}"`,sort:"-date",expand:"cost_center_from_id,cost_center_to_id,owner_from_id,owner_to_id,custodian_from_tp_id,custodian_to_tp_id,transaction_id"})}catch{try{i=await pb.listAll("niif_asset_events",{filter:`asset_id="${t}"`,sort:"-date"})}catch{i=[]}}a=await pb.listAll("niif_assets",{filter:`parent_asset_id="${t}"`,sort:"code"})}catch(w){return showToast("Error al cargar hoja de vida: "+w.message,"error")}const d=window.fmt||(w=>`$ ${w.toLocaleString("es-CO")}`),v=`Hoja de Vida: Placa ${esc(e.qr_code||e.code)}`,l=()=>{var P;const w=e.is_depreciable!==!1,M=w&&e.is_immediate_depreciation===!0,q=re(e);let j=0,W=0,D=0,U=0,G=(e.cost||0)-(e.impairment||0),m=e.cost||0,c=0,E=0,b="up_to_date";const u=e.last_depreciation_period||null;if(w){const h=Number(e.initial_depreciation_niif||0),A=Number(e.initial_depreciation_fiscal||0),L=Number(e.accumulated_depreciation_niif||0),B=Number(e.accumulated_depreciation_fiscal||0),z=M?0:Number(e.residual_value||0),H=Math.max(0,(e.cost||0)-z),C=e.cost||0;j=M?H:((e.cost||0)-z)/(e.useful_life_niif||1),W=M?C:(e.cost||0)/(e.useful_life_fiscal||1),D=Math.min(H,Math.max(h,L)),U=Math.min(C,Math.max(A,B)),G=Math.max(0,(e.cost||0)-D-(e.impairment||0)),m=Math.max(0,(e.cost||0)-U);const I=new Date,_=I.getFullYear(),y=I.getMonth()+1,k=`${_}-${String(y).padStart(2,"0")}`;let V=!1;if(D>=H)c=0;else if(q&&k<q)c=0,V=!0;else if(u&&/^\d{4}-\d{2}$/.test(u)){const[T,R]=u.split("-").map(Number);c=Math.max(0,(_-T)*12+(y-R))}else if(q&&/^\d{4}-\d{2}$/.test(q)){const[T,R]=q.split("-").map(Number);c=Math.max(0,(_-T)*12+(y-R)+1)}M&&c>0&&(c=1),E=Math.min(Math.max(0,H-D),c*j),V?b="scheduled":!u&&L===0&&h===0&&D<H?b="never_run":c>0?b="pending":b="up_to_date"}return`
      <div class="space-y-4 text-xs">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Datos Generales -->
          <div class="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col justify-between">
            <div>
              <div class="flex justify-between items-center border-b pb-1.5 mb-2">
                <h6 class="font-bold text-gray-700 mb-0"><i class="fas fa-circle-info mr-1 text-indigo-500"></i>Especificaciones Generales</h6>
                <div class="flex gap-1">
                  ${w?M?'<span class="badge badge-purple text-[10px]"><i class="fas fa-bolt mr-1"></i>≤ 50 UVT (Inmediata)</span>':'<span class="badge badge-green text-[10px]">Depreciable</span>':'<span class="badge badge-blue text-[10px]" style="background:#E0E7FF;color:#3730A3;border:1px solid #C7D2FE">No Depreciable</span>'}
                </div>
              </div>
              <div class="space-y-1.5">
                <div><strong class="text-gray-500">Nombre:</strong> <span class="text-gray-800 font-semibold">${esc(e.name)}</span></div>
                <div><strong class="text-gray-500">Categoría:</strong> <span class="text-gray-800 font-semibold">${s?esc(s.name):"—"}</span></div>
                <div><strong class="text-gray-500">Marca/Modelo:</strong> <span class="text-gray-800 font-semibold">${esc(e.brand||"—")} / ${esc(e.model||"—")}</span></div>
                <div><strong class="text-gray-500">Ubicación:</strong> <span class="text-gray-800 font-semibold">${esc(e.location||"—")}</span></div>
                <div><strong class="text-gray-500">Centro de Costo:</strong> <span class="text-gray-800 font-semibold">${n?`${esc(n.code)} - ${esc(n.name)}`:"—"}</span></div>
                <div><strong class="text-gray-500">Responsable Custodia:</strong> <span class="text-gray-800 font-semibold">${o?esc(o.name):"—"}</span></div>
                <div><strong class="text-gray-500">Proveedor:</strong> <span class="text-gray-800 font-semibold">${(P=e.expand)!=null&&P.provider_id?esc(e.expand.provider_id.name):"—"}</span></div>
                <div><strong class="text-gray-500">Factura Compra:</strong> <span class="text-gray-800 font-semibold">${esc(e.invoice_number||"—")} (${esc(e.purchase_date||"—")})</span></div>
                ${q?`<div><strong class="text-gray-500">Primer periodo de depreciación:</strong> <span class="text-purple-900 font-bold">${esc(q)} ${M?"(Mes de compra - 100%)":"(Mes siguiente a compra)"}</span></div>`:""}
                ${e.last_depreciation_period?`<div><strong class="text-gray-500">Último periodo contabilizado:</strong> <span class="text-indigo-900 font-bold">${esc(e.last_depreciation_period)}</span></div>`:""}
              </div>
            </div>
          </div>

          <!-- Datos Financieros Dual -->
          <div class="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col justify-between">
            <div>
              <div class="flex justify-between items-center border-b pb-1.5 mb-2">
                <h6 class="font-bold text-gray-700 mb-0"><i class="fas fa-calculator mr-1 text-emerald-500"></i>Saldos en Libros (Contabilizados)</h6>
                ${w&&u?`<span class="badge badge-gray text-[10px]" title="Último periodo cerrado en libros contables">Cierre: ${esc(u)}</span>`:w?'<span class="badge badge-orange text-[10px]">Sin Cierre Contable</span>':""}
              </div>
              ${w?`
                <table class="w-full text-xxs leading-relaxed">
                  <thead>
                    <tr class="border-b text-gray-500 text-left">
                      <th class="pb-1">Concepto</th>
                      <th class="pb-1 text-right">Libro NIIF</th>
                      <th class="pb-1 text-right">Libro Fiscal</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="border-b"><td class="py-1">Costo Original</td><td class="text-right font-semibold">${d(e.cost)}</td><td class="text-right text-gray-600">${d(e.cost)}</td></tr>
                    <tr class="border-b"><td class="py-1">Valor Residual</td><td class="text-right font-semibold">${d(M?0:e.residual_value||0)}</td><td class="text-right text-gray-400">$ 0</td></tr>
                    <tr class="border-b"><td class="py-1">Vida Útil</td><td class="text-right font-semibold">${M?"1 m (100%)":`${e.useful_life_niif} m`}</td><td class="text-right text-gray-600">${M?"1 m (100%)":`${e.useful_life_fiscal} m`}</td></tr>
                    <tr class="border-b"><td class="py-1">Cuota Mensual Nominal</td><td class="text-right font-bold text-indigo-900">${d(j)}</td><td class="text-right text-gray-600">${d(W)}</td></tr>
                    <tr class="border-b">
                      <td class="py-1">
                        <div>Depr. Acumulada en Libros</div>
                        <div class="text-[9px] text-gray-400 font-normal">${u?`Asentada a ${u}`:"Sin comprobantes causados"}</div>
                      </td>
                      <td class="text-right font-bold text-indigo-900">${d(D)}</td>
                      <td class="text-right text-gray-600">${d(U)}</td>
                    </tr>
                    <tr><td class="py-1">Valor Neto en Libros</td><td class="text-right font-bold text-emerald-700">${d(G)}</td><td class="text-right text-gray-600">${d(m)}</td></tr>
                  </tbody>
                </table>

                <!-- Diagnóstico Operativo a la Fecha de Consulta -->
                ${c>0?`
                  <div class="mt-3 p-2.5 rounded-xl border border-amber-200 bg-amber-50/80 text-xs">
                    <div class="flex items-center justify-between mb-1">
                      <span class="font-bold text-amber-900 text-xxs flex items-center gap-1">
                        <i class="fas fa-clock text-amber-600"></i> Rezago de Causación Detectado
                      </span>
                      <span class="badge badge-orange text-[9px] font-bold">${c} mes(es) sin causar</span>
                    </div>
                    <div class="text-xxs text-amber-800 leading-normal">
                      A la fecha de consulta no se han contabilizado las cuotas de este periodo.
                      Depreciación proyectada pendiente por causar: <strong class="text-amber-950 font-bold">${d(E)}</strong>.
                    </div>
                    <div class="mt-2 flex justify-end">
                      <button class="btn btn-outline btn-xs" style="background:#fff; border-color:#F59E0B; color:#B45309" onclick="closeModal(); if (typeof window.navigate === 'function') window.navigate('fixed-assets-depreciacion');">
                        <i class="fas fa-calculator mr-1"></i>Ir a Depreciación Mensual
                      </button>
                    </div>
                  </div>
                `:b==="scheduled"?`
                  <div class="mt-3 p-2.5 rounded-xl border border-purple-200 bg-purple-50 text-xxs text-purple-900 flex items-center gap-2 font-medium">
                    <i class="fas fa-calendar-day text-purple-600"></i>
                    <span>Activo adquirido en <strong>${esc(e.purchase_date||e.start_service_date||"")}</strong>. Su primera cuota de depreciación se causará en el periodo <strong>${esc(q||"")}</strong>.</span>
                  </div>
                `:b==="up_to_date"?`
                  <div class="mt-3 p-2 rounded-xl border border-emerald-200 bg-emerald-50 text-xxs text-emerald-800 flex items-center gap-1.5 font-medium">
                    <i class="fas fa-circle-check text-emerald-600"></i>
                    <span>Depreciación al día en libros contables (Último cierre: <strong>${esc(u||"Al día")}</strong>).</span>
                  </div>
                `:`
                  <div class="mt-3 p-2 rounded-xl border border-indigo-200 bg-indigo-50 text-xxs text-indigo-800 flex items-center gap-1.5 font-medium">
                    <i class="fas fa-info-circle text-indigo-600"></i>
                    <span>Activo sin registros de depreciación histórica. Listo para comenzar su ciclo contable.</span>
                  </div>
                `}
              `:`
                <div class="py-6 text-center text-gray-500 space-y-2">
                  <i class="fas fa-ban text-indigo-400 text-2xl"></i>
                  <div class="font-bold text-xs text-gray-700">Activo Catalogado como No Depreciable</div>
                  <p class="text-xxs text-gray-500 leading-normal max-w-xs mx-auto">De conformidad con la NIC 16 (párrafo 58), este bien no genera cuota mensual ni amortización acumulada. Su valor en libros se conserva igual a su costo histórico.</p>
                  <div class="mt-2 font-bold text-sm text-indigo-950">Valor en Libros: ${d(e.cost)}</div>
                </div>
              `}
            </div>
          </div>
        </div>

        <!-- Botones de Operaciones del Ciclo de Vida -->
        ${can("canWrite")?`
          <div class="flex gap-2 flex-wrap bg-indigo-50/40 border border-indigo-100 p-3 rounded-xl justify-center">
            <button class="btn btn-outline btn-xs" onclick="openTransferForm('${esc(e.id)}')"><i class="fas fa-truck-ramp-box mr-1"></i>Trasladar Activo</button>
            <button class="btn btn-outline btn-xs" onclick="openImprovementForm('${esc(e.id)}')"><i class="fas fa-circle-plus mr-1"></i>Registrar Mejora</button>
            <button class="btn btn-outline btn-xs" onclick="openImpairmentForm('${esc(e.id)}')"><i class="fas fa-triangle-exclamation mr-1"></i>Deterioro NIC 36</button>
            <button class="btn btn-danger btn-xs" onclick="openDisposalForm('${esc(e.id)}')" style="background:#EF4444; border-color:#EF4444"><i class="fas fa-trash-can mr-1"></i>Dar de Baja</button>
          </div>
        `:""}
      </div>
    `},p=()=>`
      <div class="space-y-4 text-xs">
        <div class="flex justify-between items-center mb-2">
          <h6 class="font-bold text-gray-700"><i class="fas fa-puzzle-piece mr-1.5 text-purple-500"></i>Componentes del Activo (NIIF)</h6>
        </div>
        <div class="bg-white rounded-xl border overflow-hidden">
          <table class="data-table text-xxs">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre del Componente</th>
                <th>Costo</th>
                <th>Vida Útil NIIF</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              ${a.length?a.map(w=>`
                <tr>
                  <td><strong>${esc(w.code)}</strong></td>
                  <td>${esc(w.name)}</td>
                  <td>${d(w.cost)}</td>
                  <td>${w.useful_life_niif} m</td>
                  <td><span class="badge badge-green">${esc(window.translateStatus?window.translateStatus(w.status):w.status)}</span></td>
                </tr>
              `).join(""):'<tr><td colspan="5" class="text-center py-6 text-gray-400">Este activo no tiene componentes registrados.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `,S=()=>`
      <div class="space-y-4 text-xs">
        <h6 class="font-bold text-gray-700 mb-2"><i class="fas fa-history mr-1.5 text-amber-500"></i>Línea de Tiempo de Novedades (Kardex)</h6>
        <div class="relative pl-6 border-l border-gray-200 ml-3 space-y-4">
          ${i.length?i.map(w=>`
              <div class="relative">
                <div class="absolute -left-9 top-0.5 bg-white border w-6 h-6 rounded-full flex items-center justify-center shadow-sm">
                  ${{traslado:'<i class="fas fa-truck-ramp-box text-blue-500"></i>',mejora:'<i class="fas fa-circle-plus text-emerald-500"></i>',revaluacion:'<i class="fas fa-arrow-trend-up text-indigo-500"></i>',deterioro:'<i class="fas fa-triangle-exclamation text-amber-600"></i>',baja:'<i class="fas fa-trash-can text-red-500"></i>'}[w.event_type]||'<i class="fas fa-calendar-day text-gray-500"></i>'}
                </div>
                <div>
                  <div class="flex items-center gap-2">
                    <span class="text-xxs font-bold text-gray-900 uppercase">${esc(w.event_type)}</span>
                    <span class="text-xxs text-gray-400 font-semibold">${esc(w.date)}</span>
                  </div>
                  <p class="text-gray-600 mt-1">${esc(w.description||"")}</p>
                  ${w.amount?`<div class="text-xxs font-bold text-indigo-950 mt-0.5">Monto: ${d(w.amount)}</div>`:""}
                </div>
              </div>
            `).join(""):'<div class="text-center py-6 text-gray-400">No se registran traslados o novedades en este activo.</div>'}
        </div>
      </div>
    `,f=`
    <div class="flex gap-2 border-b mb-4 pb-px text-xxs font-bold">
      <button class="px-3 py-1.5 border-b-2 border-indigo-600 text-indigo-600 modal-tab-btn" data-tab="fin">Financiero & General</button>
      <button class="px-3 py-1.5 border-b-2 border-transparent text-gray-500 hover:text-gray-800 modal-tab-btn" data-tab="comp">Componentes NIIF</button>
      <button class="px-3 py-1.5 border-b-2 border-transparent text-gray-500 hover:text-gray-800 modal-tab-btn" data-tab="event">Historial Novedades</button>
    </div>
    <div id="modal-tab-content">${l()}</div>
  `;openModal(v,f,`
    <button class="btn btn-outline btn-sm" onclick="closeModal()">Cerrar Hoja de Vida</button>
  `,!0);const x=document.getElementById("modal-overlay");x&&x.querySelectorAll(".modal-tab-btn").forEach(w=>{w.addEventListener("click",()=>{x.querySelectorAll(".modal-tab-btn").forEach(j=>{j.classList.remove("border-indigo-600","text-indigo-600"),j.classList.add("border-transparent","text-gray-500")}),w.classList.remove("border-transparent","text-gray-500"),w.classList.add("border-indigo-600","text-indigo-600");const M=w.dataset.tab,q=document.getElementById("modal-tab-content");q&&(M==="fin"?q.innerHTML=l():M==="comp"?q.innerHTML=p():M==="event"&&(q.innerHTML=S()))})})};window.openTransferForm=async t=>{var e;try{const s=await pb.get("niif_assets",t,{expand:"cost_center_id,owner_id,custodian_tp_id"}),n=await pb.listAll("cost_centers",{filter:"active=true",sort:"code"}),o=await pb.listAll("third_parties",{filter:'type="EMPLEADO" && active=true',sort:"name"}),i=`
      <form class="space-y-4 text-xs" id="transfer-form">
        <div class="p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-xxs text-indigo-950 font-semibold mb-2">
          Activo a Trasladar: ${esc(s.code)} - ${esc(s.name)}
        </div>
        <div class="form-group">
          <label class="form-label">Nueva Ubicación Física</label>
          <input id="trn-location" class="form-input" placeholder="Ej: Oficina 404, Sede Norte" value="${esc(s.location||"")}">
        </div>
        <div class="form-group">
          <label class="form-label">Nuevo Centro de Costos</label>
          <select id="trn-cc" class="form-input">
            <option value="">-- Ninguno --</option>
            ${n.map(a=>`<option value="${esc(a.id)}" ${s.cost_center_id===a.id?"selected":""}>${esc(a.code)} - ${esc(a.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Nuevo Responsable Custodia (Empleado)</label>
          <select id="trn-owner" class="form-input">
            <option value="">-- Ninguno --</option>
            ${o.map(a=>`<option value="${esc(a.id)}" ${s.custodian_tp_id===a.id?"selected":""}>${esc(a.name)}${a.doc_number?` (${esc(a.doc_number)})`:""}${a.job_title?` — ${esc(a.job_title)}`:""}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Descripción / Justificación del Traslado <span class="text-red-500">*</span></label>
          <input id="trn-desc" class="form-input" placeholder="Ej: Reasignación por cambio de área de trabajo" required>
        </div>
      </form>
    `;openModal("Trasladar Activo Fijo",i,`
      <button class="btn btn-outline btn-sm" onclick="viewAssetDetail('${esc(s.id)}')">Volver</button>
      <button class="btn btn-primary btn-sm" id="btn-save-transfer"><i class="fas fa-truck-ramp-box mr-1"></i>Confirmar Traslado</button>
    `),(e=$("#btn-save-transfer"))==null||e.addEventListener("click",async()=>{const a=getInputVal("trn-location").trim(),d=getSelectVal("trn-cc")||null,v=getSelectVal("trn-owner")||null,l=getInputVal("trn-desc").trim();if(!l)return showToast("Por favor ingrese la justificación del traslado","warning");try{const p={asset_id:t,event_type:"traslado",date:X(),description:`Traslado. Justificación: ${l}`,location_from:s.location||"—",location_to:a||"—",cost_center_from_id:s.cost_center_id||null,cost_center_to_id:d,custodian_from_tp_id:s.custodian_tp_id||null,custodian_to_tp_id:v};await pb.create("niif_asset_events",p),await pb.update("niif_assets",t,{location:a,cost_center_id:d,custodian_tp_id:v}),await API.logAudit("STATUS","Asset Transfer",t,`Trasladó activo ${s.code} a ${a||"sin ubicación"}`),showToast("Traslado registrado con éxito","success"),await viewAssetDetail(t)}catch(p){showToast("Error al registrar traslado: "+p.message,"error")}})}catch(s){showToast("Error al cargar formulario: "+s.message,"error")}};window.openImprovementForm=async t=>{var e;try{const s=await pb.get("niif_assets",t),n=`
      <form class="space-y-4 text-xs" id="improvement-form">
        <div class="p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-xxs text-indigo-950 font-semibold mb-2">
          Registrar Adición / Mejora para: ${esc(s.code)} - ${esc(s.name)}
        </div>
        <div class="form-group">
          <label class="form-label">Monto de la Mejora (Capitalizable - $ COP) <span class="text-red-500">*</span></label>
          <input id="imp-amount" type="number" class="form-input" placeholder="Monto total a capitalizar" required>
        </div>
        <div class="form-group">
          <label class="form-label">Incremento de Vida Útil NIIF (Meses opcional)</label>
          <input id="imp-life-niif" type="number" class="form-input" placeholder="Ej: 12 (dejar vacío si no cambia)" value="">
        </div>
        <div class="form-group">
          <label class="form-label">Incremento de Vida Útil Fiscal (Meses opcional)</label>
          <input id="imp-life-fiscal" type="number" class="form-input" placeholder="Ej: 12 (dejar vacío si no cambia)" value="">
        </div>
        <div class="form-group">
          <label class="form-label">Descripción de la Mejora <span class="text-red-500">*</span></label>
          <input id="imp-desc" class="form-input" placeholder="Ej: Ampliación de capacidad o repotenciación" required>
        </div>
      </form>
    `;openModal("Registrar Mejora / Adición",n,`
      <button class="btn btn-outline btn-sm" onclick="viewAssetDetail('${esc(s.id)}')">Volver</button>
      <button class="btn btn-primary btn-sm" id="btn-save-improvement"><i class="fas fa-check mr-1.5"></i>Registrar Mejora</button>
    `);const o=window.fmt||(i=>`$ ${i.toLocaleString("es-CO")}`);(e=$("#btn-save-improvement"))==null||e.addEventListener("click",async()=>{const i=Number(getInputVal("imp-amount")||0),a=getInputVal("imp-desc").trim(),d=Number(getInputVal("imp-life-niif")||0),v=Number(getInputVal("imp-life-fiscal")||0);if(!i||!a)return showToast("Por favor ingrese el monto y la descripción","warning");try{const l=s.cost+i,p=s.useful_life_niif+d,S=s.useful_life_fiscal+v,f={asset_id:t,event_type:"mejora",date:X(),description:`Mejora/Adición. Detalle: ${a}. Incremento de vida útil NIIF: +${d} meses, Fiscal: +${v} meses.`,amount:i,previous_value:s.cost,new_value:l};await pb.create("niif_asset_events",f),await pb.update("niif_assets",t,{cost:l,useful_life_niif:p,useful_life_fiscal:S}),await API.logAudit("UPDATE","Asset Improvement",t,`Registró mejora en activo ${s.code} por ${o(i)}`),showToast("Mejora capitalizada con éxito","success"),await viewAssetDetail(t)}catch(l){showToast("Error al registrar mejora: "+l.message,"error")}})}catch(s){showToast("Error al cargar formulario: "+s.message,"error")}};window.openImpairmentForm=async t=>{var e,s,n,o;try{const i=await pb.get("niif_assets",t,{expand:"category_id"}),a=(e=i.expand)==null?void 0:e.category_id,{accumNIIF:d,netNIIF:v}=Ie(i),l=window.fmt||(f=>`$ ${f.toLocaleString("es-CO")}`),p=`
      <form class="space-y-4 text-xs" id="impairment-form">
        <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xxs text-amber-900 font-semibold mb-2">
          Prueba de Deterioro de Activo (NIC 36) para: ${esc(i.code)} - ${esc(i.name)}
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="form-group">
            <label class="form-label">Valor en Libros NIIF Actual</label>
            <input class="form-input text-gray-500 font-semibold" value="${l(v)}" disabled>
          </div>
          <div class="form-group">
            <label class="form-label">Valor de Uso ($ COP) <span class="text-red-500">*</span></label>
            <input id="imp-use-val" type="number" class="form-input" placeholder="Flujos futuros traídos a VP" required>
          </div>
          <div class="form-group">
            <label class="form-label">Valor Razonable neto de Gastos ($ COP) <span class="text-red-500">*</span></label>
            <input id="imp-fair-val" type="number" class="form-input" placeholder="Valor de mercado estimado" required>
          </div>
          <div class="form-group">
            <label class="form-label">Pérdida por Deterioro Calculada</label>
            <input id="imp-loss-calculated" class="form-input font-bold text-red-600" value="$ 0" disabled>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Justificación o Indicadores de Deterioro <span class="text-red-500">*</span></label>
          <input id="imp-notes" class="form-input" placeholder="Ej: Daño físico, obsolescencia tecnológica..." required>
        </div>
      </form>
    `;openModal("Calcular Deterioro (NIC 36)",p,`
      <button class="btn btn-outline btn-sm" onclick="viewAssetDetail('${esc(i.id)}')">Volver</button>
      <button class="btn btn-primary btn-sm" id="btn-save-impairment"><i class="fas fa-calculator mr-1"></i>Contabilizar Deterioro</button>
    `);const S=()=>{const f=Number(getInputVal("imp-use-val")||0),x=Number(getInputVal("imp-fair-val")||0),g=Math.max(f,x),N=Math.max(0,v-g),r=$("#imp-loss-calculated");r&&(r.value=l(N),r.dataset.loss=String(N))};(s=$("#imp-use-val"))==null||s.addEventListener("input",S),(n=$("#imp-fair-val"))==null||n.addEventListener("input",S),(o=$("#btn-save-impairment"))==null||o.addEventListener("click",async()=>{const f=Number(getInputVal("imp-use-val")||0),x=Number(getInputVal("imp-fair-val")||0),g=getInputVal("imp-notes").trim(),N=$("#imp-loss-calculated"),r=Number((N==null?void 0:N.dataset.loss)||0);if(!f||!x||!g)return showToast("Por favor complete todos los campos obligatorios","warning");if(r<=0)return showToast("El valor recuperable es mayor o igual al valor en libros. No se requiere contabilizar pérdida por deterioro.","info");try{const F=a==null?void 0:a.account_impairment_expense_id,w=a==null?void 0:a.account_impairment_accum_id;if(!F||!w)return showToast("La categoría de este activo no tiene parametrizadas las cuentas de deterioro.","error");let M=[];try{M=await pb.listAll("transaction_types")}catch{}const j={tx_type_id:(M.find(U=>U.code==="NA")||M[0]).id,number:"AUTO",date:X(),description:`Ajuste contable deterioro NIC 36 activo: ${i.code} - ${i.name}. Motivo: ${g}`,book_type:"niif"},W=[{account_id:F,debit:r,credit:0,description:`Pérdida por deterioro de activo ${i.code}`,cost_center_id:i.cost_center_id||null,third_party_id:i.provider_id||null},{account_id:w,debit:0,credit:r,description:`Deterioro acumulado activo ${i.code}`,cost_center_id:i.cost_center_id||null,third_party_id:i.provider_id||null}],D=await API.createTransaction(j,W);await pb.create("niif_asset_events",{asset_id:t,event_type:"deterioro",date:X(),description:`Deterioro NIC 36 registrado. Valor Recuperable: ${l(Math.max(f,x))} (Valor de Uso: ${l(f)}, Valor Razonable: ${l(x)}). Justificación: ${g}`,amount:r,previous_value:i.impairment||0,new_value:(i.impairment||0)+r,transaction_id:D.id}),await pb.update("niif_assets",t,{impairment:(i.impairment||0)+r}),await API.logAudit("CREATE","Impairment adjustment",t,`Deterioro registrado para activo ${i.code} por ${l(r)}`),showToast("Deterioro registrado y contabilizado en NIIF","success"),await viewAssetDetail(t)}catch(F){showToast("Error al guardar deterioro: "+F.message,"error")}})}catch(i){showToast("Error al cargar formulario: "+i.message,"error")}};window.openDisposalForm=async t=>{var e,s,n;try{const o=await pb.get("niif_assets",t,{expand:"category_id"}),i=(e=o.expand)==null?void 0:e.category_id,a=window.fmt||(f=>`$ ${f.toLocaleString("es-CO")}`),{accumNIIF:d,netNIIF:v,accumFiscal:l,netFiscal:p}=Ie(o),S=`
      <form class="space-y-4 text-xs" id="disposal-form">
        <div class="p-3 bg-red-50 border border-red-200 rounded-xl text-xxs text-red-950 font-semibold mb-2">
          Procesar Baja contable y tributaria de: ${esc(o.code)} - ${esc(o.name)}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="form-group">
            <label class="form-label">Costo Histórico</label>
            <input class="form-input text-gray-500 font-semibold" value="${a(o.cost)}" disabled>
          </div>
          <div class="form-group">
            <label class="form-label">Depreciación Acumulada NIIF</label>
            <input class="form-input text-gray-500 font-semibold" value="${a(d)}" disabled>
          </div>
          <div class="form-group">
            <label class="form-label">Valor en Libros NIIF</label>
            <input class="form-input text-gray-800 font-bold" value="${a(v)}" disabled>
          </div>
          <div class="form-group">
            <label class="form-label">Valor en Libros Fiscal</label>
            <input class="form-input text-gray-600" value="${a(p)}" disabled>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          <div class="form-group">
            <label class="form-label">Concepto de Baja <span class="text-red-500">*</span></label>
            <select id="dsp-type" class="form-input">
              <option value="venta">Venta comercial</option>
              <option value="retiro">Retiro / Obsolescencia / Chatarra</option>
              <option value="perdida">Pérdida / Hurto / Destrucción</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Precio de Venta ($ COP, si aplica)</label>
            <input id="dsp-price" type="number" class="form-input" placeholder="0" value="0">
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Detalle / Notas de la Baja <span class="text-red-500">*</span></label>
          <input id="dsp-desc" class="form-input" placeholder="Ej: Venta de vehículo según escritura, desmantelamiento de planta..." required>
        </div>
      </form>
    `;openModal("Baja de Activo Fijo (Retiro Contable)",S,`
      <button class="btn btn-outline btn-sm" onclick="viewAssetDetail('${esc(o.id)}')">Volver</button>
      <button class="btn btn-danger btn-sm" id="btn-confirm-disposal"><i class="fas fa-trash-can mr-1"></i>Confirmar Baja y Asiento</button>
    `),(s=$("#dsp-type"))==null||s.addEventListener("change",()=>{const f=getSelectVal("dsp-type"),x=$("#dsp-price");x&&(x.disabled=f!=="venta",f!=="venta"&&(x.value="0"))}),(n=$("#btn-confirm-disposal"))==null||n.addEventListener("click",async()=>{const f=getSelectVal("dsp-type"),x=Number(getInputVal("dsp-price")||0),g=getInputVal("dsp-desc").trim();if(!g)return showToast("Por favor ingrese las notas explicativas de la baja","warning");try{const N=i==null?void 0:i.account_asset_id,r=i==null?void 0:i.account_depr_accum_id,F=i==null?void 0:i.account_disposal_gain_id,w=i==null?void 0:i.account_disposal_loss_id;if(!N||!r||!F||!w)return showToast("La categoría de este activo no tiene parametrizadas las cuentas PUC de baja.","error");let M=[];try{M=await pb.listAll("transaction_types")}catch{}const q=M.find(A=>A.code==="NA")||M[0],j=x-v,W=j>0,D={tx_type_id:q.id,number:"AUTO",date:X(),description:`Baja contable NIIF de activo: ${o.code} - ${o.name}. Detalle: ${g}`,book_type:"niif"},U=[{account_id:r,debit:d,credit:0,description:`Retiro de depr. acumulada NIIF del activo ${o.code}`,cost_center_id:o.cost_center_id||null,third_party_id:o.provider_id||null},{account_id:N,debit:0,credit:o.cost,description:`Retiro del costo histórico NIIF del activo ${o.code}`,cost_center_id:o.cost_center_id||null,third_party_id:o.provider_id||null}];let G=[];try{G=await pb.listAll("accounts",{filter:"active=true",sort:"code"})}catch{}let m=G.find(A=>A.code.startsWith("1105")||A.code.startsWith("1110"));f==="venta"&&x>0&&U.push({account_id:m?m.id:N,debit:x,credit:0,description:`Ingreso por venta de activo ${o.code}`,cost_center_id:o.cost_center_id||null,third_party_id:o.provider_id||null}),j!==0&&U.push({account_id:W?F:w,debit:W?0:Math.abs(j),credit:W?j:0,description:W?`Ganancia en venta de activo ${o.code}`:`Pérdida en retiro/baja de activo ${o.code}`,cost_center_id:o.cost_center_id||null,third_party_id:o.provider_id||null});const c=await API.createTransaction(D,U),E=x-p,b=E>0,u={tx_type_id:q.id,number:"AUTO",date:X(),description:`Baja fiscal de activo: ${o.code} - ${o.name}. Detalle: ${g}`,book_type:"local"},P=[{account_id:r,debit:l,credit:0,description:`Retiro de depr. acumulada fiscal del activo ${o.code}`,cost_center_id:o.cost_center_id||null,third_party_id:o.provider_id||null},{account_id:N,debit:0,credit:o.cost,description:`Retiro del costo histórico fiscal del activo ${o.code}`,cost_center_id:o.cost_center_id||null,third_party_id:o.provider_id||null}];f==="venta"&&x>0&&P.push({account_id:m?m.id:N,debit:x,credit:0,description:`Ingreso por venta fiscal de activo ${o.code}`,cost_center_id:o.cost_center_id||null,third_party_id:o.provider_id||null}),E!==0&&P.push({account_id:b?F:w,debit:b?0:Math.abs(E),credit:b?E:0,description:b?`Ganancia fiscal en venta de activo ${o.code}`:`Pérdida fiscal en baja de activo ${o.code}`,cost_center_id:o.cost_center_id||null,third_party_id:o.provider_id||null}),await API.createTransaction(u,P),await pb.create("niif_asset_events",{asset_id:t,event_type:"baja",date:X(),description:`Baja definitiva del activo. Concepto: ${f.toUpperCase()}. Nota: ${g}. Resultado NIIF: ${j>=0?"Ganancia":"Pérdida"} de ${a(Math.abs(j))}.`,amount:x,transaction_id:c.id}),await pb.update("niif_assets",t,{status:f==="venta"?"sold":"retired",active:!1}),await API.logAudit("DELETE","Asset Disposal",t,`Dio de baja activo ${o.code} (concepto: ${f})`),showToast("Activo dado de baja contable y fiscalmente","success"),closeModal();const h=document.getElementById("activos-subtab-content");h&&await le(h)}catch(N){showToast("Error al procesar baja: "+N.message,"error")}})}catch(o){showToast("Error al cargar formulario: "+o.message,"error")}};function Ce(t){const[e,s]=t.split("-").map(Number);return s===1?`${e-1}-12`:`${e}-${String(s-1).padStart(2,"0")}`}async function Ee(t){const[e,s]=t.split("-"),n=Number(e),o=Number(s),i=new Date(n,o,0).getDate(),a=`${t}-01`,d=`${t}-${String(i).padStart(2,"0")}`;let v=[],l=[],p=[],S=[];try{const[w,M,q,j,W]=await Promise.all([pb.listAll("transactions",{filter:`(cross_type = "DEPRECIACION_MENSUAL" || cross_type = "DEPRE_MENSUAL_NIIF" || cross_type = "DEPRE_MENSUAL_FISCAL") && cross_number = "${t}" && status = "active"`}).catch(()=>[]),pb.listAll("transactions",{filter:`date >= "${a}" && date <= "${d} 23:59:59" && description ~ "Causación Depreciación" && description ~ "${t}" && status = "active"`}).catch(()=>[]),pb.listAll("niif_asset_events",{filter:`description ~ "periodo ${t}" || description ~ "[DEPR_META:" && description ~ "${t}"`}).catch(()=>[]),pb.listAll("transactions",{filter:`date > "${d} 23:59:59" && (cross_type = "DEPRECIACION_MENSUAL" || cross_type = "DEPRE_MENSUAL_NIIF" || cross_type = "DEPRE_MENSUAL_FISCAL" || description ~ "Causación Depreciación") && status = "active"`}).catch(()=>[]),pb.listAll("niif_assets",{filter:`last_depreciation_period = "${t}"`}).catch(()=>[])]),D=new Map;[...w,...M].forEach(U=>D.set(U.id,U)),v=Array.from(D.values()),l=q||[],p=j||[],S=W||[]}catch(w){console.warn("[Depreciation Check] Query check note:",w)}const f=v.filter(w=>w.status==="active"),x=p.length>0,g=l.length===0&&f.length===0?S.filter(w=>w.is_depreciable!==!1):[];let N="available";f.length>0?N="posted":g.length>0?N="desync_unsupported":l.length>0&&(N="inconsistent");const r=f.find(w=>w.cross_type==="DEPRE_MENSUAL_NIIF"||w.book_type==="niif"||w.description&&w.description.toUpperCase().includes("NIIF")),F=f.find(w=>w.id!==(r==null?void 0:r.id)&&(w.cross_type==="DEPRE_MENSUAL_FISCAL"||w.book_type==="local"||w.description&&(w.description.toUpperCase().includes("FISCAL")||w.description.toUpperCase().includes("TRIBUTARIA"))));return{state:N,activeTxList:f,txNIIF:r,txFiscal:F,checkEventItems:l,desyncAssets:g,hasSubsequentPosted:x,subsequentTxCount:p.length}}async function Me(t){var v;if(!me())return showToast("Solo usuarios con rol Contador o Administrador pueden modificar la política contable de Activos Fijos.","error");let e=await ce(!0),s=[];try{s=await pb.listAll("transaction_types",{filter:"active=true",sort:"code"})}catch{try{s=await pb.listAll("transaction_types")}catch{}}const n=window.gravyInfoTip||(()=>""),o=window.fmt||(l=>`$ ${l.toLocaleString("es-CO")}`),i=[`<option value="" ${e.default_tx_type_id?"":"selected"}>Automático (DP Depreciación → NA)</option>`,...s.map(l=>`<option value="${esc(l.id)}" ${e.default_tx_type_id===l.id?"selected":""}>${esc(l.code)} - ${esc(l.name)} (${esc(l.prefix||l.code)})</option>`)].join(""),a=`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
      <!-- Columna Izquierda (60% / 7 cols): Controles de Política Contable -->
      <div class="lg:col-span-7 space-y-4">
        <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
          <div class="font-bold text-slate-800 flex items-center gap-1.5">
            <i class="fas fa-calendar-days text-indigo-600"></i>
            <span>Política de Inicio y Prorrateo (Mes de Compra)</span>
            ${n("Política de Inicio y Prorrateo","Define cómo se calcula la primera cuota mensual cuando un activo se adquiere o entra en operación dentro del mes.","En Colombia (NIC 16 p.55 y Art. 128 E.T.) puedes prorratear por días calendario, usar base comercial de 30 días, cobrar el mes completo o iniciar en el mes siguiente.")}
          </div>

          <div class="form-group">
            <label class="form-label text-xxs font-bold text-slate-600 flex items-center">
              Modalidad de Cálculo
              ${n("Modalidad de Cálculo","Determina el porcentaje de cuota aplicado en el primer mes del activo.","En meses posteriores al de compra, el activo siempre deprecia su cuota mensual ordinaria hasta completar el 100%.")}
            </label>
            <select id="fa-cfg-policy" class="form-input text-xs font-semibold">
              <option value="calendar_days" ${e.start_policy==="calendar_days"?"selected":""}>Proporcional por días calendario reales (28/29/30/31)</option>
              <option value="commercial_30" ${e.start_policy==="commercial_30"?"selected":""}>Proporcional base comercial de 30 días (Año 360)</option>
              <option value="full_purchase_month" ${e.start_policy==="full_purchase_month"?"selected":""}>Mes completo desde el mes de compra (100% cuota)</option>
              <option value="next_month" ${e.start_policy==="next_month"?"selected":""}>Mes vencido (Inicia el mes calendario siguiente)</option>
            </select>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="form-group">
              <label class="form-label text-xxs font-bold text-slate-600 flex items-center">
                Fecha Base de Inicio
                ${n("Fecha Base de Inicio","Elige qué fecha manda para contar los días activos o el mes de inicio.",'NIC 16 recomienda "Puesta en servicio" (disponible para operar). Si el campo está vacío, usa automáticamente la fecha de compra.')}
              </label>
              <select id="fa-cfg-refdate" class="form-input text-xs">
                <option value="start_service_date" ${e.reference_date==="start_service_date"?"selected":""}>Puesta en servicio (fallback Compra)</option>
                <option value="purchase_date" ${e.reference_date==="purchase_date"?"selected":""}>Fecha de compra / factura</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label text-xxs font-bold text-slate-600 flex items-center">
                Redondeo de Cuotas
                ${n("Redondeo Contable","Controla si las cuotas se redondean al peso colombiano entero o conservan 2 decimales.","El estándar DIAN y PUC en Colombia redondea al peso entero; al final de la vida útil se ajusta el remanente exacto.")}
              </label>
              <select id="fa-cfg-rounding" class="form-input text-xs">
                <option value="round_peso" ${e.rounding_mode==="round_peso"?"selected":""}>Al peso entero (Estándar PUC / DIAN)</option>
                <option value="decimals_2" ${e.rounding_mode==="decimals_2"?"selected":""}>Con 2 decimales (Centavos)</option>
              </select>
            </div>
          </div>
        </div>

        <div class="p-4 rounded-xl border border-purple-200/80 bg-purple-50/40 space-y-3">
          <div class="font-bold text-purple-950 flex items-center gap-1.5">
            <i class="fas fa-bolt text-purple-600"></i>
            <span>Menor Cuantía (≤ 50 UVT) y Comprobante</span>
            ${n("Regla de Menor Cuantía ≤ 50 UVT","Regula la depreciación acelerada en una sola cuota (Art. 1.2.1.18.5 DUR 1625/2016).","Los activos marcados con esta opción deprecian el 100% en su mes de compra sin importar la política de prorrata.")}
          </div>

          <div class="flex items-center justify-between gap-3 py-1">
            <label class="text-xs font-semibold text-slate-700 flex items-center cursor-pointer" for="fa-cfg-allow-50uvt">
              Habilitar depreciación inmediata (≤ 50 UVT)
              ${n("Habilitar ≤ 50 UVT","Muestra el interruptor de depreciación al 100% en la ficha del activo.","Si se desactiva, ningún activo nuevo permitirá activar esta modalidad acelerada.")}
            </label>
            <input type="checkbox" id="fa-cfg-allow-50uvt" class="w-4 h-4 accent-purple-600" ${e.allow_immediate_50uvt?"checked":""}>
          </div>

          <div class="flex items-center justify-between gap-3 py-1">
            <label class="text-xs font-semibold text-slate-700 flex items-center cursor-pointer" for="fa-cfg-suggest-50uvt">
              Preseleccionar automáticamente si Costo ≤ 50 UVT
              ${n("Preselección Automática","Marca automáticamente la casilla al crear un activo de menor cuantía.","El contador puede desmarcarla manualmente antes de guardar el activo si prefiere vida útil normal.")}
            </label>
            <input type="checkbox" id="fa-cfg-suggest-50uvt" class="w-4 h-4 accent-purple-600" ${e.auto_suggest_50uvt?"checked":""}>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div class="form-group">
              <label class="form-label text-xxs font-bold text-slate-600 flex items-center">
                UVT Personalizada ($ COP)
                ${n("Valor UVT","Permite fijar manualmente el valor de la UVT para el tope de 50 UVT.","Déjelo en 0 para usar automáticamente la tabla oficial DIAN por año (2026: $52.374).")}
              </label>
              <input id="fa-cfg-uvt" type="number" min="0" class="form-input text-xs" placeholder="0 = Automático (DIAN)" value="${e.custom_uvt_value||""}">
            </div>

            <div class="form-group">
              <label class="form-label text-xxs font-bold text-slate-600 flex items-center">
                Comprobante por Defecto
                ${n("Comprobante por Defecto","Tipo de documento contable preseleccionado en Depreciación Mensual.","En Automático prioriza DP (Depreciación de Activos Fijos) y si no existe selecciona NA.")}
              </label>
              <select id="fa-cfg-txtype" class="form-input text-xs">
                ${i}
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- Columna Derecha (40% / 5 cols): Simulador en Vivo -->
      <div class="lg:col-span-5 flex flex-col justify-between p-4 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-4">
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="font-bold text-indigo-950 text-xs flex items-center gap-1.5">
              <i class="fas fa-flask text-indigo-600"></i> Simulador en Vivo
            </span>
            <span class="badge badge-indigo text-[10px]">Ejemplo Real</span>
          </div>

          <div class="p-3 rounded-lg bg-white border border-indigo-100 space-y-1.5 text-[11px] text-slate-600">
            <div class="flex justify-between"><span>Activo ejemplo:</span><strong class="text-slate-900">Equipo Cómputo</strong></div>
            <div class="flex justify-between"><span>Costo histórico:</span><strong class="text-slate-900">${o(6e6)}</strong></div>
            <div class="flex justify-between"><span>Vida útil NIIF / Fiscal:</span><strong class="text-slate-900">60 meses ($100.000/mes)</strong></div>
            <div class="flex justify-between"><span>Fecha compra / servicio:</span><strong class="text-slate-900">2026-01-16 (Enero: 31d)</strong></div>
          </div>

          <div id="fa-cfg-sim-result" class="p-3.5 rounded-xl bg-white border border-indigo-200 space-y-2 shadow-sm">
            <!-- Dinámico -->
          </div>
        </div>

        <div class="p-2.5 rounded-lg bg-amber-50/80 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
          <i class="fas fa-shield-halved text-amber-600 mt-0.5"></i>
          <span>Aplicación prospectiva: los comprobantes ya contabilizados en firme no se modifican al cambiar esta política.</span>
        </div>
      </div>
    </div>
  `;openModal('<i class="fas fa-sliders mr-2 text-indigo-600"></i>Configuración de Activos Fijos',a,`<button type="button" class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button type="button" class="btn btn-primary" id="btn-save-fa-config"><i class="fas fa-save mr-1.5"></i>Guardar Configuración</button>`,!0);const d=()=>{var N,r;const l=document.getElementById("fa-cfg-sim-result");if(!l)return;const p=$e({start_policy:getSelectVal("fa-cfg-policy"),reference_date:getSelectVal("fa-cfg-refdate"),allow_immediate_50uvt:(N=document.getElementById("fa-cfg-allow-50uvt"))==null?void 0:N.checked,auto_suggest_50uvt:(r=document.getElementById("fa-cfg-suggest-50uvt"))==null?void 0:r.checked,custom_uvt_value:Number(getInputVal("fa-cfg-uvt")||0),rounding_mode:getSelectVal("fa-cfg-rounding"),default_tx_type_id:getSelectVal("fa-cfg-txtype")}),S={cost:6e6,residual_value:0,useful_life_niif:60,useful_life_fiscal:60,purchase_date:"2026-01-16",start_service_date:"2026-01-16",is_depreciable:!0},f=de(S,"2026-01",p),x=de({...S,accumulated_depreciation_niif:f.deprNIIF,accumulated_depreciation_fiscal:f.deprFiscal,last_depreciation_period:f.eligible?"2026-01":""},"2026-02",p),g=F=>p.rounding_mode==="decimals_2"?`$ ${F.toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2})}`:o(F);l.innerHTML=`
      <div class="text-[11px] font-bold text-indigo-900 uppercase tracking-wider">Resultado Proyectado</div>
      <div class="flex items-center justify-between pt-1 border-t border-slate-100">
        <span class="text-slate-600">Enero 2026 (Mes compra):</span>
        <strong class="text-sm ${f.eligible?"text-indigo-700":"text-slate-400"}">${f.eligible?g(f.deprNIIF):"$ 0 (Omitido)"}</strong>
      </div>
      <div class="text-[10px] text-slate-500">${esc(f.reasonLabel)}</div>
      <div class="flex items-center justify-between pt-1.5 border-t border-slate-100">
        <span class="text-slate-600">Febrero 2026 (Mes 2):</span>
        <strong class="text-sm text-emerald-700">${g(x.deprNIIF)}</strong>
      </div>
    `};["fa-cfg-policy","fa-cfg-refdate","fa-cfg-rounding","fa-cfg-txtype"].forEach(l=>{var p;(p=document.getElementById(l))==null||p.addEventListener("change",d)}),["fa-cfg-allow-50uvt","fa-cfg-suggest-50uvt","fa-cfg-uvt"].forEach(l=>{var p;(p=document.getElementById(l))==null||p.addEventListener("input",d)}),d(),(v=document.getElementById("btn-save-fa-config"))==null||v.addEventListener("click",async()=>{var p,S;const l=document.getElementById("btn-save-fa-config");l&&(l.disabled=!0,l.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Guardando...');try{const f=await Oe({start_policy:getSelectVal("fa-cfg-policy"),reference_date:getSelectVal("fa-cfg-refdate"),allow_immediate_50uvt:!!((p=document.getElementById("fa-cfg-allow-50uvt"))!=null&&p.checked),auto_suggest_50uvt:!!((S=document.getElementById("fa-cfg-suggest-50uvt"))!=null&&S.checked),custom_uvt_value:Math.max(0,Number(getInputVal("fa-cfg-uvt")||0)),rounding_mode:getSelectVal("fa-cfg-rounding"),default_tx_type_id:getSelectVal("fa-cfg-txtype")});await API.logAudit("UPDATE","FixedAssetsConfig",he,`Actualizó política de depreciación: ${f.start_policy} | Fecha: ${f.reference_date} | Redondeo: ${f.rounding_mode}`),showToast("Configuración de Activos Fijos guardada","success"),closeModal(),typeof t=="function"&&await t()}catch(f){showToast("Error al guardar configuración: "+f.message,"error"),l&&(l.disabled=!1,l.innerHTML='<i class="fas fa-save mr-1.5"></i>Guardar Configuración')}})}async function ye(t){var x,g,N;const e=X().slice(0,7),s=await ce(!0),n=window.gravyInfoTip||(()=>"");let o=[];try{o=await pb.listAll("transaction_types",{filter:"active=true",sort:"code"})}catch{try{o=await pb.listAll("transaction_types")}catch{}}o.length||(o=[{id:"na_default",code:"NA",name:"Nota contable y de ajuste",prefix:"AC"}]);const i=s.default_tx_type_id&&o.some(r=>r.id===s.default_tx_type_id),a=o.some(r=>r.prefix==="DP"||r.code==="DP"||r.name&&r.name.toUpperCase().includes("DEPRECIA")),d=o.map(r=>{const F=i?r.id===s.default_tx_type_id:a?r.prefix==="DP"||r.code==="DP"||r.name&&r.name.toUpperCase().includes("DEPRECIA"):r.code==="NA"||r.prefix==="AC"||r.name.toLowerCase().includes("ajuste")||r.name.toLowerCase().includes("nota");return`<option value="${r.id}" ${F?"selected":""}>${esc(r.code)} - ${esc(r.name)} (${esc(r.prefix||r.code)})</option>`}).join(""),v=xe(s.start_policy),l=s.reference_date==="purchase_date"?"Fecha de compra":"Puesta en servicio",p=s.rounding_mode==="decimals_2"?"2 decimales":"Al peso";t.innerHTML=`
    <div class="bg-white rounded-2xl border p-6 mb-6" style="border-color:#F0F0F0">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div class="flex items-center gap-2">
          <h4 class="text-base font-bold" style="color:#0D2137"><i class="fas fa-calculator text-indigo-500 mr-2"></i>Depreciación Mensual</h4>
          ${n("Depreciación Mensual Dual","Calcula y contabiliza la cuota mensual en paralelo para el libro NIIF y el libro Fiscal.","Proyecta los activos elegibles del periodo, genera los comprobantes en firme y permite reversión cronológica LIFO.")}
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2.5 py-1 rounded-full text-xxs font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200 flex items-center gap-1.5">
            <i class="fas fa-scale-balanced text-indigo-600"></i>
            <span>${esc(v)} · ${esc(l)} · ${esc(p)}</span>
          </span>
          ${me()?`
            <button type="button" class="btn btn-outline btn-sm" id="btn-depr-config">
              <i class="fas fa-sliders mr-1.5 text-indigo-600"></i>Configuración
            </button>
          `:""}
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-end text-xs">
        <div class="form-group md:col-span-3">
          <label class="form-label text-xxs font-bold text-gray-500 flex items-center">
            Periodo a Depreciar
            ${n("Periodo a Depreciar","Mes contable (AAAA-MM) que se va a proyectar o contabilizar.","Los comprobantes se registran con fecha del último día calendario del mes elegido.")}
          </label>
          <input id="depr-month" type="month" class="form-input" value="${e}">
        </div>
        <div class="form-group md:col-span-4">
          <label class="form-label text-xxs font-bold text-gray-500 flex items-center">
            Tipo de Comprobante <span class="text-indigo-600 ml-0.5">*</span>
            ${n("Tipo de Comprobante","Documento contable bajo el cual se asentarán los comprobantes NIIF y Fiscal.","Puede definir el tipo predeterminado desde el botón Configuración.")}
          </label>
          <select id="depr-tx-type" class="form-input text-xs font-semibold">
            ${d}
          </select>
        </div>
        <div class="form-group md:col-span-5 flex items-center gap-2">
          <button class="btn btn-primary flex-1" id="btn-depr-proj"><i class="fas fa-search-plus mr-1.5"></i>Proyectar Cálculo</button>
          ${n("Proyectar Cálculo","Simula las cuotas del periodo sin afectar la contabilidad.","Evalúa qué activos aplican según fecha, política vigente y saldo restante, mostrando aparte los omitidos.")}
          <button class="btn btn-secondary flex-1" id="btn-depr-post" disabled><i class="fas fa-floppy-disk mr-1.5"></i>Procesar y Contabilizar</button>
          ${n("Procesar y Contabilizar","Asienta en el libro diario los comprobantes NIIF y Fiscal del periodo.","Actualiza la depreciación acumulada de cada activo elegible y bloquea el periodo contra duplicidades.")}
        </div>
      </div>
    </div>

    <!-- Panel de Resultados de Proyección -->
    <div id="depr-projection-output" class="bg-white rounded-2xl border p-6 min-height: 300px" style="border-color:#F0F0F0">
      <p class="text-xs text-gray-400 text-center py-20"><i class="fas fa-calendar-check text-gray-300 text-3xl block mb-3"></i>Seleccione el periodo y presione Proyectar Cálculo.</p>
    </div>
  `,(x=$("#btn-depr-config"))==null||x.addEventListener("click",()=>{Me(async()=>{await ye(t)})});let S=[],f=null;(g=$("#btn-depr-proj"))==null||g.addEventListener("click",async()=>{var w,M,q;const r=getInputVal("depr-month"),F=document.getElementById("depr-projection-output");if(F){F.innerHTML=`<div class="p-12 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Analizando activos y estado contable del periodo ${r}...</div>`;try{const[j,W,D,U]=await Promise.all([pb.listAll("niif_assets",{filter:'status="active" || status="in_repair"',expand:"category_id"}),pb.listAll("niif_asset_categories",{filter:"active=true"}),Ee(r),ce(!0)]);f=D;const G=j.filter(I=>I.is_depreciable!==!1),m=window.fmt||(I=>`$ ${I.toLocaleString("es-CO")}`);if(G.length===0){F.innerHTML='<div class="p-12 text-center text-gray-400"><i class="fas fa-circle-info mr-1"></i>No se encontraron activos fijos depreciables en operación.</div>';return}const c=G.map(I=>({asset:I,evalRes:de(I,r,U)})),E=c.filter(({asset:I,evalRes:_})=>(D.state==="posted"||D.state==="desync_unsupported")&&I.last_depreciation_period===r&&_.reasonCode==="already_closed_period"?!0:_.eligible),b=c.filter(I=>!E.includes(I));S=E.map(I=>I.asset);let u=0,P=0;const h=E.length>0?E.map(({asset:I,evalRes:_})=>{const y=I.last_depreciation_period===r,k=(D.state==="posted"||D.state==="desync_unsupported")&&y&&_.deprNIIF===0?Math.round(_.nominalNIIF):_.deprNIIF,V=(D.state==="posted"||D.state==="desync_unsupported")&&y&&_.deprFiscal===0?Math.round(_.nominalFiscal):_.deprFiscal;u+=k,P+=V;const T=k-V,R=!!I.is_immediate_depreciation,J=R?'<span class="badge badge-indigo text-xxs font-bold" title="Depreciación Inmediata ≤ 50 UVT (100% en mes de compra)"><i class="fas fa-bolt mr-1"></i>≤ 50 UVT (100%)</span>':`<span class="text-gray-600 font-medium">${I.depreciation_method==="linea_recta"?"Línea Recta":esc(I.depreciation_method)}</span>`,Y=I.purchase_date||I.start_service_date||"—";return`
          <tr>
            <td><strong>${esc(I.code)}</strong></td>
            <td>
              <div class="font-semibold text-gray-800">${esc(I.name)}</div>
              <div class="text-xxs text-gray-400">Compra: ${esc(Y)} · Inicia: <strong>${esc(_.firstDepreciationPeriod||"—")}</strong></div>
            </td>
            <td>${m(I.cost)}</td>
            <td>${m(R?0:I.residual_value||0)}</td>
            <td>${J}</td>
            <td class="text-right font-semibold text-indigo-950">${m(k)}</td>
            <td class="text-right text-gray-600">${m(V)}</td>
            <td class="text-right font-bold ${T!==0?"text-amber-600":"text-gray-400"}">${m(T)}</td>
          </tr>
        `}).join(""):`
        <tr>
          <td colspan="8" class="py-8 text-center text-gray-400">
            <i class="fas fa-calendar-xmark text-xl block mb-1.5 text-gray-300"></i>
            Ningún activo cumple condiciones para depreciar en el periodo <strong>${esc(r)}</strong>. Revise el detalle de activos omitidos más abajo.
          </td>
        </tr>
      `,A=b.length>0?`
        <details class="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden">
          <summary class="px-4 py-3 cursor-pointer select-none flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700 hover:bg-slate-100/80 transition-colors">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-slate-200/80 text-slate-700 flex items-center justify-center text-xxs">
                <i class="fas fa-filter"></i>
              </span>
              <span>Activos Omitidos en el Periodo ${esc(r)} (${b.length} de ${G.length})</span>
            </div>
            <span class="text-xxs font-semibold text-indigo-600 flex items-center gap-1">
              <i class="fas fa-eye"></i> Ver causal de exclusión por activo
            </span>
          </summary>
          <div class="p-4 pt-2 border-t border-slate-200/80 bg-white">
            <p class="text-xxs text-gray-500 mb-2.5">
              Estos activos no generan cuota contable ni fiscal en <strong>${esc(r)}</strong> por control cronológico de fecha de compra/ingreso o estado de depreciación acumulada:
            </p>
            <div class="overflow-x-auto">
              <table class="data-table text-xxs">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Activo</th>
                    <th>Fecha Compra</th>
                    <th>1er Periodo Depreciable</th>
                    <th>Costo</th>
                    <th>Causal de Exclusión en ${esc(r)}</th>
                  </tr>
                </thead>
                <tbody>
                  ${b.map(({asset:I,evalRes:_})=>{const y=_.reasonCode==="future_purchase"||_.reasonCode==="same_month_purchase"?"badge-purple":_.reasonCode==="fully_depreciated"?"badge-blue":"badge-gray";return`
                      <tr>
                        <td><strong>${esc(I.code)}</strong></td>
                        <td>${esc(I.name)}</td>
                        <td class="font-mono text-gray-600">${esc(I.purchase_date||I.start_service_date||"—")}</td>
                        <td class="font-mono font-bold text-indigo-900">${esc(_.firstEligiblePeriod||"—")}</td>
                        <td>${m(I.cost)}</td>
                        <td>
                          <span class="badge ${y} text-xxs font-semibold mr-1.5">Omitido</span>
                          <span class="text-gray-600">${esc(_.reasonLabel)}</span>
                        </td>
                      </tr>
                    `}).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      `:"";let L="",B="";if(D.state==="posted"){L='<span class="badge badge-orange"><i class="fas fa-lock mr-1"></i>Periodo Contabilizado</span>';const I=D.txNIIF?esc(D.txNIIF.number||D.txNIIF.id):'<span class="text-amber-600 font-semibold italic"><i class="fas fa-triangle-exclamation mr-1"></i>No generado</span>',_=D.txFiscal?esc(D.txFiscal.number||D.txFiscal.id):'<span class="text-amber-600 font-semibold italic"><i class="fas fa-triangle-exclamation mr-1"></i>No generado</span>';B=`
          <div class="p-4 bg-amber-50/90 border border-amber-200 rounded-2xl space-y-3 text-xs text-amber-950">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <span class="w-9 h-9 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-800 text-base shadow-sm">
                  <i class="fas fa-lock"></i>
                </span>
                <div>
                  <h5 class="font-bold text-amber-900 text-sm">Periodo ${r} Liquidado y Contabilizado</h5>
                  <p class="text-xxs text-amber-700">Existen comprobantes contables activos en el libro diario para este periodo. El procesamiento está bloqueado para proteger la contabilidad.</p>
                </div>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xxs font-bold bg-amber-200/80 text-amber-900 border border-amber-300">
                <i class="fas fa-circle-check mr-1 text-emerald-600"></i>Contabilidad en Firme
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-amber-200/60">
              <div class="p-3 bg-white/90 rounded-xl border border-amber-100 flex items-center justify-between">
                <div>
                  <span class="text-xxs text-gray-400 uppercase font-bold block">Comprobante NIIF (Financiero)</span>
                  <span class="font-bold text-indigo-950 text-xs">${I}</span>
                  <span class="text-xxs text-gray-500 block truncate max-w-xs">${D.txNIIF?esc(D.txNIIF.description):"Libro NIIF"}</span>
                </div>
                <span class="badge badge-indigo text-xxs font-bold">NIIF</span>
              </div>
              <div class="p-3 bg-white/90 rounded-xl border border-amber-100 flex items-center justify-between">
                <div>
                  <span class="text-xxs text-gray-400 uppercase font-bold block">Comprobante Fiscal (Tributario)</span>
                  <span class="font-bold text-gray-800 text-xs">${_}</span>
                  <span class="text-xxs text-gray-500 block truncate max-w-xs">${D.txFiscal?esc(D.txFiscal.description):"Libro Fiscal"}</span>
                </div>
                <span class="badge badge-gray text-xxs font-bold">Fiscal</span>
              </div>
            </div>

            <div class="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-amber-200/60">
              <div class="text-xxs text-amber-800 flex items-center gap-1.5">
                <i class="fas fa-info-circle text-amber-600"></i>
                ${D.hasSubsequentPosted?`<span class="text-rose-700 font-semibold">Existen ${D.subsequentTxCount} periodo(s) posterior(es) contabilizado(s). Por regla cronológica LIFO, debe levantar primero el periodo más reciente.</span>`:"Para corregir o recalcular este periodo, puede levantar la liquidación: anulará los comprobantes contables y restaurará los saldos."}
              </div>
              <div>
                ${me()?`
                  <button class="btn btn-sm ${D.hasSubsequentPosted?"btn-secondary opacity-50 cursor-not-allowed":"btn-danger"}" 
                          id="btn-depr-revert" 
                          ${D.hasSubsequentPosted?"disabled":""} 
                          data-month="${r}">
                    <i class="fas fa-undo-alt mr-1.5"></i>Levantar Liquidación del Periodo
                  </button>
                `:'<span class="text-xxs text-amber-700 font-semibold">Requiere rol Contador/Admin para revertir</span>'}
              </div>
            </div>
          </div>
        `}else D.state==="desync_unsupported"?(L='<span class="badge badge-amber"><i class="fas fa-triangle-exclamation mr-1"></i>Desincronización Detectada</span>',B=`
          <div class="p-4 bg-amber-50/90 border border-amber-300 rounded-2xl space-y-3 text-xs text-amber-950">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <span class="w-9 h-9 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-800 text-base shadow-sm">
                  <i class="fas fa-triangle-exclamation"></i>
                </span>
                <div>
                  <h5 class="font-bold text-amber-900 text-sm">Desincronización de Periodo ${r} Detectada</h5>
                  <p class="text-xxs text-amber-700">Se encontraron <strong>${D.desyncAssets.length}</strong> activo(s) marcados con cierre en el periodo <strong>${r}</strong>, pero <strong>no existe comprobante contable activo</strong> de depreciación en el libro diario. Sincronice los saldos para reabrir el periodo y procesar formalmente.</p>
                </div>
              </div>
              <button class="btn btn-warning btn-sm" id="btn-depr-resync-period" data-month="${r}">
                <i class="fas fa-rotate-left mr-1.5"></i>Sincronizar y Reabrir Periodo ${r}
              </button>
            </div>
          </div>
        `):D.state==="inconsistent"?(L='<span class="badge badge-rose"><i class="fas fa-triangle-exclamation mr-1"></i>Inconsistencia Detectada</span>',B=`
          <div class="p-4 bg-rose-50/90 border border-rose-200 rounded-2xl space-y-3 text-xs text-rose-950">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <span class="w-9 h-9 rounded-xl bg-rose-100 border border-rose-200 flex items-center justify-center text-rose-700 text-base shadow-sm">
                  <i class="fas fa-triangle-exclamation"></i>
                </span>
                <div>
                  <h5 class="font-bold text-rose-900 text-sm">Registros Huérfanos en Periodo ${r}</h5>
                  <p class="text-xxs text-rose-700">Se encontraron ${D.checkEventItems.length} registro(s) de intentos previos, pero <strong>no existe comprobante contable activo</strong> en el libro diario. Subsanelos para procesar en limpio.</p>
                </div>
              </div>
              <button class="btn btn-outline btn-sm" id="btn-depr-clean-orphan" data-month="${r}">
                <i class="fas fa-broom mr-1.5"></i>Subsanar y Limpiar Inconsistencia
              </button>
            </div>
          </div>
        `):E.length===0?L='<span class="badge badge-gray"><i class="fas fa-calendar-xmark mr-1"></i>Sin activos elegibles en el periodo</span>':L=`<span class="badge badge-green"><i class="fas fa-check mr-1"></i>${E.length} activo(s) listo(s) para procesar</span>`;const z=E.filter(({asset:I})=>{const _=String(I.last_depreciation_period||"").trim();if(_&&/^\d{4}-\d{2}$/.test(_))return Ae(_)<r;const y=re(I,U);return!!(y&&y<r&&Number(I.accumulated_depreciation_niif||0)===0)}),H=D.state==="available"&&z.length>0?`
        <div class="p-3.5 bg-amber-50 border border-amber-300 rounded-xl flex items-start gap-2.5 text-xs text-amber-950">
          <i class="fas fa-calendar-exclamation text-amber-600 mt-0.5 text-sm"></i>
          <div>
            <strong class="block text-amber-900">Control Cronológico: ${z.length} activo(s) tienen periodos anteriores sin liquidar</strong>
            <span class="text-xxs text-amber-800">Si contabiliza ${esc(r)} directamente, los meses previos quedarán cerrados sin causarse. Se recomienda liquidar mes a mes en orden cronológico.</span>
          </div>
        </div>
      `:"";F.innerHTML=`
        <div class="space-y-4">
          ${B}
          ${H}
          <div class="flex flex-wrap justify-between items-center gap-2 pb-3 border-b" style="border-color:#EEF0F5">
            <div>
              <h5 class="text-xs font-bold text-gray-800">Proyección de Depreciación para el Periodo: ${r}</h5>
              <p class="text-xxs text-gray-400">Activos incluidos en el cálculo del mes: <strong>${E.length}</strong> · Activos omitidos por fecha o tope: <strong>${b.length}</strong></p>
            </div>
            ${L}
          </div>

          <div class="overflow-x-auto">
            <table class="data-table text-xxs">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Nombre del Activo / Vigencia</th>
                  <th>Costo Histórico</th>
                  <th>V. Residual NIIF</th>
                  <th>Modalidad</th>
                  <th class="text-right">Cuota Mensual NIIF</th>
                  <th class="text-right">Cuota Mensual Fiscal</th>
                  <th class="text-right">Diferencia</th>
                </tr>
              </thead>
              <tbody>
                ${h}
                <tr class="font-bold bg-gray-50 border-t-2" style="border-color:#CBD5E1">
                  <td colspan="5" class="py-2">TOTALES A CONTABILIZAR (${E.length} ACTIVOS)</td>
                  <td class="text-right text-indigo-900">${m(u)}</td>
                  <td class="text-right text-gray-800">${m(P)}</td>
                  <td class="text-right text-amber-700">${m(u-P)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          ${A}
        </div>
      `;const C=document.getElementById("btn-depr-post");C&&(C.dataset.month=r,C.dataset.state=D.state,D.state==="posted"?(C.disabled=!0,C.classList.add("opacity-60","cursor-not-allowed"),C.title="Periodo ya contabilizado. Para volver a procesarlo, primero debe levantar la liquidación existente.",C.innerHTML='<i class="fas fa-lock mr-1.5"></i>Periodo Contabilizado'):D.state==="desync_unsupported"?(C.disabled=!0,C.classList.add("opacity-60","cursor-not-allowed"),C.title='Se detectó desincronización de activos sin comprobante. Presione "Sincronizar y Reabrir Periodo" antes de procesar.',C.innerHTML='<i class="fas fa-rotate-left mr-1.5"></i>Requiere Sincronización'):D.state==="inconsistent"?(C.disabled=!0,C.classList.add("opacity-60","cursor-not-allowed"),C.title='Se detectaron registros huérfanos. Presione "Subsanar y Limpiar Inconsistencia" antes de procesar.',C.innerHTML='<i class="fas fa-triangle-exclamation mr-1.5"></i>Requiere Subsanación'):E.length===0?(C.disabled=!0,C.classList.add("opacity-60","cursor-not-allowed"),C.title=`No hay activos con cuota depreciable para el periodo ${r}.`,C.innerHTML='<i class="fas fa-ban mr-1.5"></i>Sin Activos Elegibles'):(C.disabled=!1,C.classList.remove("opacity-60","cursor-not-allowed"),C.title="",C.innerHTML='<i class="fas fa-floppy-disk mr-1.5"></i>Procesar y Contabilizar')),(w=$("#btn-depr-resync-period"))==null||w.addEventListener("click",()=>{var I;confirmDialog("Sincronizar y Reabrir Periodo",`Se detectaron <strong>${((I=D.desyncAssets)==null?void 0:I.length)||0}</strong> activos marcados con periodo <strong>${r}</strong> sin comprobante contable en el libro diario.<br><br>
           Esta acción de contingencia:<br>
           <ul class="list-disc pl-4 space-y-1 text-xs text-amber-900 mt-2">
             <li>Restaurará los activos al corte previo de saldo inicial/anterior.</li>
             <li>Reajustará las cuotas no asentadas en la contabilidad.</li>
             <li>Reabrirá el periodo <strong>${r}</strong> para permitir una liquidación limpia con su respectivo comprobante contable.</li>
           </ul><br>¿Desea sincronizar y reabrir el periodo ahora?`,async()=>{var y;const _=$("#btn-depr-resync-period");_&&(_.disabled=!0,_.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Sincronizando...');try{const k=Ce(r);for(const V of D.desyncAssets||[]){const T=re(V,U);if(T&&r<T)await pb.update("niif_assets",V.id,{accumulated_depreciation_niif:0,accumulated_depreciation_fiscal:0,last_depreciation_period:""});else{const J=!!V.is_immediate_depreciation,Y=(V.cost-(J?0:V.residual_value||0))/(J?1:V.useful_life_niif||1),K=V.cost/(J?1:V.useful_life_fiscal||1),Q=Number(V.initial_depreciation_niif||0),ee=Number(V.initial_depreciation_fiscal||0),Z=Math.max(Q,Number(V.accumulated_depreciation_niif||0)-ae(Y,U.rounding_mode)),se=Math.max(ee,Number(V.accumulated_depreciation_fiscal||0)-ae(K,U.rounding_mode)),ie=T&&T===r?"":k;await pb.update("niif_assets",V.id,{accumulated_depreciation_niif:Z,accumulated_depreciation_fiscal:se,last_depreciation_period:ie})}}for(const V of D.checkEventItems)try{await pb.delete("niif_asset_events",V.id)}catch{}await API.logAudit("REPAIR","Depreciation Run",r,`Sincronizó y reabrió periodo ${r} tras desincronización de comprobantes`),showToast(`Periodo ${r} sincronizado y reabierto con éxito.`,"success"),(y=$("#btn-depr-proj"))==null||y.click()}catch(k){showToast("Error al sincronizar periodo: "+k.message,"error"),_&&(_.disabled=!1,_.innerHTML=`<i class="fas fa-rotate-left mr-1.5"></i>Sincronizar y Reabrir Periodo ${r}`)}})}),(M=$("#btn-depr-clean-orphan"))==null||M.addEventListener("click",()=>{confirmDialog("Subsanar Inconsistencia de Registros Huérfanos",`Se eliminarán los <strong>${D.checkEventItems.length}</strong> registro(s) de intentos huérfanos que no poseen comprobante contable asociado en el periodo <strong>${r}</strong>.<br><br>¿Desea limpiar estos registros y habilitar el periodo para liquidación?`,async()=>{var I;try{for(const _ of D.checkEventItems)try{await pb.delete("niif_asset_events",_.id)}catch{}showToast(`Inconsistencia del periodo ${r} subsanada con éxito.`,"success"),(I=$("#btn-depr-proj"))==null||I.click()}catch(_){showToast("Error al subsanar registros: "+_.message,"error")}})}),(q=$("#btn-depr-revert"))==null||q.addEventListener("click",()=>{if(!me()){showToast("Solo usuarios con rol Contador o Administrador pueden levantar liquidaciones contables.","error");return}if(D.hasSubsequentPosted){showToast(`No es posible levantar el periodo ${r}. Por integridad contable LIFO, debe levantar primero los periodos posteriores.`,"warning",5e3);return}const I=D.activeTxList.map(_=>_.number||_.id).join(", ");confirmDialog("Levantar Liquidación Mensual",`¿Está seguro de que desea levantar la liquidación del periodo <strong>${r}</strong>?<br><br>
           <div class="p-3.5 bg-red-50 border border-red-200 rounded-xl text-left text-xs text-red-900 space-y-2 mt-2">
             <div class="font-bold flex items-center gap-1.5 text-red-800">
               <i class="fas fa-triangle-exclamation"></i> Acciones contables de reversión:
             </div>
             <ul class="list-disc pl-4 space-y-1 text-red-700">
               <li>Se anularán formalmente los comprobantes contables (<strong>${I||"Activos"}</strong>) pasándolos a estado <em>anulado (voided)</em>.</li>
               <li>Se descontarán las cuotas mensuales de la depreciación acumulada (NIIF y Fiscal) únicamente en la ficha de los activos que fueron depreciados en <strong>${r}</strong>.</li>
               <li>Se restaurará el periodo de última depreciación previo en cada activo afectado.</li>
               <li>Se reabrirá el periodo <strong>${r}</strong> para permitir una nueva proyección o ajuste.</li>
             </ul>
           </div>`,async()=>{var y;const _=$("#btn-depr-revert");_&&(_.disabled=!0,_.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Levantando...');try{for(const T of D.activeTxList)await API.voidTransaction(T.id,`Levantamiento de liquidación mensual de depreciación periodo ${r}`);const k=new Map;for(const T of D.checkEventItems)T.asset_id&&k.set(T.asset_id,T);const V=Ce(r);for(const T of G){const R=k.get(T.id);if(!(!!R||T.last_depreciation_period===r))continue;const Y=re(T,U);if(Y&&r<Y&&T.last_depreciation_period!==r&&!R)continue;const K=!!T.is_immediate_depreciation,Q=K?1:T.useful_life_niif||1,ee=K?1:T.useful_life_fiscal||1,Z=K?0:T.residual_value||0,se=de(T,r,U);let ie=se.deprNIIF||Math.round(((T.cost||0)-Z)/Q),oe=se.deprFiscal||Math.round((T.cost||0)/ee),te=V;if(R&&typeof R.description=="string"){const fe=R.description.match(/\[DEPR_META:niif=([\d.]+);fiscal=([\d.]+);prevPeriod=([^\]]*)\]/);fe?(ie=Number(fe[1]),oe=Number(fe[2]),te=fe[3]||""):typeof R.amount=="number"&&R.amount>0&&(ie=Math.round(R.amount))}Y&&Y===r&&te<Y&&(te="");const pe=Number(T.accumulated_depreciation_niif||0),ke=Number(T.accumulated_depreciation_fiscal||0),Ve=Number(T.initial_depreciation_niif||0),je=Number(T.initial_depreciation_fiscal||0),Re=Math.max(Ve,pe-ie),Be=Math.max(je,ke-oe);await pb.update("niif_assets",T.id,{accumulated_depreciation_niif:Re,accumulated_depreciation_fiscal:Be,last_depreciation_period:te})}for(const T of D.checkEventItems)try{await pb.delete("niif_asset_events",T.id)}catch{}await API.logAudit("VOID","Depreciation Run",r,`Levantó y anuló la liquidación mensual de depreciación del periodo ${r}`),showToast(`Liquidación del periodo ${r} levantada con éxito. El periodo ha sido reabierto.`,"success"),(y=$("#btn-depr-proj"))==null||y.click()}catch(k){showToast("Error al levantar liquidación: "+k.message,"error"),_&&(_.disabled=!1,_.innerHTML='<i class="fas fa-undo-alt mr-1.5"></i>Levantar Liquidación del Periodo')}},!0)})}catch(j){F.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-1.5"></i>Error al proyectar: ${esc(j.message)}</div>`}}}),(N=$("#btn-depr-post"))==null||N.addEventListener("click",async()=>{var q;const r=$("#btn-depr-post");if(!r)return;const F=r.dataset.month||getInputVal("depr-month")||X().slice(0,7);if(f&&f.state==="posted"){showToast(`El periodo ${F} ya se encuentra contabilizado en firme. Para volver a procesarlo debe levantar primero dicha liquidación.`,"error",6e3);return}if(f&&f.state==="desync_unsupported"){showToast(`El periodo ${F} presenta desincronización de saldos. Por favor presione "Sincronizar y Reabrir Periodo" antes de procesar.`,"warning",6e3);return}if(f&&f.state==="inconsistent"){showToast(`El periodo ${F} posee registros huérfanos. Por favor presione "Subsanar y Limpiar Inconsistencia" antes de continuar.`,"warning",6e3);return}const w=getInputVal("depr-tx-type")||((q=o.find(j=>j.code==="NA")||o[0])==null?void 0:q.id),M=o.find(j=>j.id===w)||o[0];confirmDialog("Contabilizar Depreciación Mensual",`¿Desea procesar y contabilizar la depreciación del periodo <strong>${F}</strong>?<br><br>
       <div class="p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-left text-xs text-indigo-950 space-y-2">
         <div><strong>Tipo de Comprobante seleccionado:</strong> <span class="font-bold text-indigo-900">${esc(M.code)} - ${esc(M.name)} (${esc(M.prefix||M.code)})</span></div>
         <p class="text-xxs text-indigo-700">Se generarán 2 comprobantes independientes (Comprobante NIIF y Comprobante Fiscal) en el libro diario únicamente para los activos elegibles en el periodo <strong>${F}</strong>.</p>
       </div>`,async()=>{var j,W;r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Procesando...';try{const D=await Ee(F);if(D.state==="posted"){showToast(`El periodo ${F} ya fue contabilizado por otra sesión. Recargando proyección...`,"error",6e3),(j=$("#btn-depr-proj"))==null||j.click();return}if(D.state==="desync_unsupported"||D.state==="inconsistent"){showToast(`Se detectó una inconsistencia en el periodo ${F}. Subsánela antes de contabilizar.`,"warning",6e3),(W=$("#btn-depr-proj"))==null||W.click();return}const[U,G,m]=await Promise.all([pb.listAll("niif_asset_categories"),pb.listAll("niif_assets",{filter:'status="active" || status="in_repair"',expand:"category_id"}),ce(!0)]),c=G.filter(y=>y.is_depreciable!==!1).map(y=>({asset:y,evalRes:de(y,F,m)})).filter(({evalRes:y})=>y.eligible);S=c.map(y=>y.asset);const E=new Map(U.map(y=>[y.id,y])),b=new Set,u=[],P=[],h=new Set,A=window.fmt||(y=>`$ ${y.toLocaleString("es-CO")}`);if(c.forEach(({asset:y,evalRes:k})=>{const V=E.get(y.category_id);if(!V){b.add("Sin categoría asignada");return}if(!V.account_depr_expense_id||!V.account_depr_accum_id){b.add(`${V.code} - ${V.name}`);return}const T=k.deprNIIF,R=k.deprFiscal,Y=!!y.is_immediate_depreciation?" [Depr. Inmediata ≤50 UVT]":"",K=y.provider_id||null;if(T>0){const Q=ae(T,m.rounding_mode);u.push({account_id:V.account_depr_expense_id,debit:Q,credit:0,description:`Depr. contable NIIF mes ${F} de activo ${y.code}${Y}`,cost_center_id:y.cost_center_id||null,third_party_id:K,line_order:u.length+1}),u.push({account_id:V.account_depr_accum_id,debit:0,credit:Q,description:`Depr. acum. contable NIIF mes ${F} de activo ${y.code}${Y}`,cost_center_id:y.cost_center_id||null,third_party_id:K,line_order:u.length+1}),h.add(y.id)}if(R>0){const Q=ae(R,m.rounding_mode);P.push({account_id:V.account_depr_expense_id,debit:Q,credit:0,description:`Depr. tributaria fiscal mes ${F} de activo ${y.code}${Y}`,cost_center_id:y.cost_center_id||null,third_party_id:K,line_order:P.length+1}),P.push({account_id:V.account_depr_accum_id,debit:0,credit:Q,description:`Depr. acum. fiscal mes ${F} de activo ${y.code}${Y}`,cost_center_id:y.cost_center_id||null,third_party_id:K,line_order:P.length+1}),h.add(y.id)}}),b.size>0){showToast(`Contabilización detenida: las siguientes categorías no tienen cuentas PUC de depreciación: ${[...b].join(", ")}.`,"error",7e3),r.disabled=!1,r.innerHTML='<i class="fas fa-floppy-disk mr-1.5"></i>Procesar y Contabilizar';return}if(u.length===0&&P.length===0){showToast(`No hay activos elegibles con saldo por depreciar en ${F} o faltan cuentas PUC parametrizadas.`,"warning"),r.disabled=!1,r.innerHTML='<i class="fas fa-floppy-disk mr-1.5"></i>Procesar y Contabilizar';return}const[L,B]=F.split("-"),z=new Date(Number(L),Number(B),0).getDate(),H=`${F}-${String(z).padStart(2,"0")}`;let C="",I="";const _=[];try{if(u.length>0){const y={tx_type_id:w,number:"AUTO",date:H,description:`Causación Depreciación Contable NIIF - Periodo ${F}`,book_type:"niif",cross_enabled:!0,cross_type:"DEPRE_MENSUAL_NIIF",cross_number:F,idempotency_key:`depre_niif_${F}_${H}_${u.length}`};C=(await API.createTransaction(y,u)).id}if(P.length>0){const y={tx_type_id:w,number:"AUTO",date:H,description:`Causación Depreciación Tributaria Fiscal - Periodo ${F}`,book_type:"local",cross_enabled:!0,cross_type:"DEPRE_MENSUAL_FISCAL",cross_number:F,idempotency_key:`depre_fiscal_${F}_${H}_${P.length}`};I=(await API.createTransaction(y,P)).id}for(const{asset:y,evalRes:k}of c){if(!h.has(y.id))continue;const V=!!y.is_immediate_depreciation,T=V?0:y.residual_value||0,R=Math.max(0,(y.cost||0)-T),J=y.cost||0,Y=Number(y.accumulated_depreciation_niif||y.initial_depreciation_niif||0),K=Number(y.accumulated_depreciation_fiscal||y.initial_depreciation_fiscal||0),Q=ae(k.deprNIIF,m.rounding_mode),ee=ae(k.deprFiscal,m.rounding_mode),Z=Math.min(R,ae(Y+Q,m.rounding_mode)),se=Math.min(J,ae(K+ee,m.rounding_mode));let ie="";if(Q>0||ee>0){const oe=`[DEPR_META:niif=${Q};fiscal=${ee};prevPeriod=${y.last_depreciation_period||""}]`,te=await pb.create("niif_asset_events",{asset_id:y.id,event_type:"mejora",date:X(),description:`Depreciación mensual procesada para el periodo ${F}${V?" (Depreciación Inmediata ≤50 UVT)":""}. Cuota NIIF: ${A(Q)} | Fiscal: ${A(ee)}. ${oe}`,amount:Q,previous_value:Y,new_value:Z,transaction_id:C||I||""});ie=(te==null?void 0:te.id)||""}await pb.update("niif_assets",y.id,{accumulated_depreciation_niif:Z,accumulated_depreciation_fiscal:se,last_depreciation_period:F}),_.push({id:y.id,prevNIIF:Y,prevFiscal:K,prevPeriod:y.last_depreciation_period||"",eventId:ie})}}catch(y){if(console.error("[Depreciation Atomic Rollback]",y),C)try{await API.voidTransaction(C,`Rollback automático por falla en corrida ${F}`)}catch{}if(I)try{await API.voidTransaction(I,`Rollback automático por falla en corrida ${F}`)}catch{}for(const k of _){try{await pb.update("niif_assets",k.id,{accumulated_depreciation_niif:k.prevNIIF,accumulated_depreciation_fiscal:k.prevFiscal,last_depreciation_period:k.prevPeriod})}catch{}if(k.eventId)try{await pb.delete("niif_asset_events",k.eventId)}catch{}}throw new Error(`Falla en contabilización (rollback aplicado automáticamente): ${y.message}`)}await API.logAudit("CREATE","Depreciation Run",F,`Corrió depreciación mensual del periodo ${F}`),showToast("Depreciación mensual contabilizada con éxito (comprobantes NIIF y Fiscal generados)","success"),await ye(t)}catch(D){showToast("Error al contabilizar depreciación: "+D.message,"error"),r.disabled=!1,r.innerHTML='<i class="fas fa-floppy-disk mr-1.5"></i>Procesar y Contabilizar'}})})}async function ve(t){var e;t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando inventarios físicos...</div>';try{const s=await pb.listAll("niif_asset_inventories",{sort:"-date"}),n=await pb.listAll("niif_assets",{filter:"active=true"}),o=s.map(a=>{const d=a.status==="open"?'<span class="badge badge-orange">Abierto</span>':'<span class="badge badge-green">Conciliado / Cerrado</span>';return`
        <tr class="hover:bg-gray-50/50">
          <td><strong class="text-indigo-900">${esc(a.code)}</strong></td>
          <td><span class="text-xs font-semibold text-gray-800">${esc(a.date)}</span></td>
          <td><span class="text-xs text-gray-500">${esc(a.description||"—")}</span></td>
          <td>${d}</td>
          <td>
            <div class="flex gap-2">
              <button class="btn btn-outline btn-xs" onclick="openInventoryConveyor('${esc(a.id)}')" title="Escanear y Conciliar"><i class="fas fa-qrcode mr-1"></i>${a.status==="open"?"Escanear":"Ver resultados"}</button>
              ${can("canDelete")?`<button class="btn btn-danger btn-xs" onclick="deleteInventory('${esc(a.id)}')" title="Eliminar"><i class="fas fa-trash-can"></i></button>`:""}
            </div>
          </td>
        </tr>
      `}).join(""),i=can("canWrite")?'<button class="btn btn-primary btn-sm" id="btn-new-inventory"><i class="fas fa-plus mr-1.5"></i>Iniciar Conteo Físico</button>':"";t.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h4 class="text-sm font-bold text-gray-800">Conciliación e Inventario Físico (Lectura QR)</h4>
          <p class="text-xs text-gray-500">Registre los conteos de activos tomados en bodega y concilie diferencias contra el catálogo contable.</p>
        </div>
        ${i}
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table">
            <thead>
              <tr>
                <th>Código de Conteo</th>
                <th>Fecha Conteo</th>
                <th>Descripción</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${o||'<tr><td colspan="5" class="text-center py-12 text-gray-400"><i class="fas fa-qrcode mr-1.5"></i>No hay conteos de inventario registrados.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `,(e=$("#btn-new-inventory"))==null||e.addEventListener("click",()=>Ye(n))}catch(s){t.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-1.5"></i>Error: ${esc(s.message)}</div>`}}async function Ye(t){var n;const s=`
    <form class="space-y-4 text-xs" id="new-inventory-form">
      <div class="form-group">
        <label class="form-label">Código del Conteo <span class="text-red-500">*</span></label>
        <input id="inv-code" class="form-input" value="${`INV-${X().replace(/\-/g,"")}`}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Fecha de Inicio <span class="text-red-500">*</span></label>
        <input id="inv-date" type="date" class="form-input" value="${X()}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Descripción / Notas del Conteo</label>
        <input id="inv-desc" class="form-input" placeholder="Ej: Conteo anual de equipos de oficina de la sede principal">
      </div>
    </form>
  `;openModal("Iniciar Conteo Físico",s,`
    <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary btn-sm" id="btn-create-inventory"><i class="fas fa-check mr-1.5"></i>Crear Conteo</button>
  `),(n=$("#btn-create-inventory"))==null||n.addEventListener("click",async()=>{const o=getInputVal("inv-code").toUpperCase().trim(),i=getInputVal("inv-date"),a=getInputVal("inv-desc").trim();if(!o||!i)return showToast("Por favor llene los campos obligatorios","warning");try{const d={code:o,date:i,description:a,status:"open",results:JSON.stringify([])};await pb.create("niif_asset_inventories",d),showToast("Conteo físico iniciado con éxito","success"),closeModal();const v=document.getElementById("activos-subtab-content");v&&await ve(v)}catch(d){showToast("Error al iniciar conteo: "+d.message,"error")}})}window.openInventoryConveyor=async t=>{var e,s;try{const n=await pb.get("niif_asset_inventories",t),o=await pb.listAll("niif_assets",{filter:"active=true"}),i=JSON.parse(n.results||"[]"),a=new Set(i.map(g=>g.code)),d=o.filter(g=>!a.has(g.code)),v=o.filter(g=>a.has(g.code)),l=v.map(g=>`
      <tr class="border-b"><td class="py-1"><strong>${esc(g.code)}</strong></td><td class="py-1 text-gray-700">${esc(g.name)}</td></tr>
    `).join(""),p=d.map(g=>`
      <tr class="border-b"><td class="py-1"><strong class="text-red-900">${esc(g.code)}</strong></td><td class="py-1 text-gray-500">${esc(g.name)}</td></tr>
    `).join(""),S=o.map(g=>`<option value="${esc(g.code)}">${esc(g.code)} - ${esc(g.name)}</option>`).join(""),f=n.status==="open"?`
      <div class="bg-gray-50 border p-4 rounded-xl space-y-3">
        <h6 class="font-bold text-gray-700"><i class="fas fa-qrcode text-indigo-500 mr-1.5"></i>Simulador de Lectura QR / Entrada Placa</h6>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
          <div class="form-group md:col-span-2">
            <label class="form-label text-xxs">Seleccione o digite la placa del activo escaneado</label>
            <select id="scan-select-asset" class="form-input text-xs">
              <option value="">-- Seleccionar Placa --</option>
              ${S}
            </select>
          </div>
          <button class="btn btn-primary btn-sm" id="btn-simulate-scan"><i class="fas fa-barcode mr-1.5"></i>Escanear Placa</button>
        </div>
      </div>
    `:"",x=`
      <div class="space-y-4 text-xs">
        <div class="p-3 bg-indigo-50 border border-indigo-100 rounded-xl flex justify-between items-center text-xxs font-semibold mb-2">
          <div><strong>Conteo:</strong> <span class="text-indigo-900 font-bold">${esc(n.code)}</span></div>
          <div><strong>Total Activos Registrados:</strong> <span class="text-gray-700 font-bold">${o.length}</span></div>
          <div><strong>Escaneados/Encontrados:</strong> <span class="text-emerald-700 font-bold">${i.length}</span></div>
        </div>

        ${f}

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Encontrados -->
          <div class="bg-white rounded-xl border p-4">
            <h6 class="font-bold text-emerald-700 border-b pb-1.5 mb-2"><i class="fas fa-circle-check mr-1.5"></i>Encontrados / Conciliados (${v.length})</h6>
            <div class="overflow-y-auto" style="max-height: 250px">
              <table class="w-full text-xxs leading-relaxed">
                <tbody>
                  ${l||'<tr><td class="text-center py-6 text-gray-400">Ningún activo escaneado aún.</td></tr>'}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Faltantes -->
          <div class="bg-white rounded-xl border p-4">
            <h6 class="font-bold text-red-700 border-b pb-1.5 mb-2"><i class="fas fa-triangle-exclamation mr-1.5"></i>Faltantes en Conteo (${d.length})</h6>
            <div class="overflow-y-auto" style="max-height: 250px">
              <table class="w-full text-xxs leading-relaxed">
                <tbody>
                  ${p||'<tr><td class="text-center py-6 text-emerald-600 font-semibold">¡Todos los activos conciliados con éxito!</td></tr>'}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;openModal(`Conteo Físico: ${esc(n.code)}`,x,`
      <button class="btn btn-outline btn-sm" onclick="closeModal()">Cerrar</button>
      ${n.status==="open"?'<button class="btn btn-primary btn-sm" id="btn-close-inventory"><i class="fas fa-check-double mr-1.5"></i>Cerrar and Conciliar Conteo</button>':""}
    `,!0),(e=$("#btn-simulate-scan"))==null||e.addEventListener("click",async()=>{const g=getSelectVal("scan-select-asset");if(!g)return showToast("Por favor seleccione una placa","warning");if(i.find(N=>N.code===g))return showToast("Esta placa ya fue escaneada en este conteo.","warning");i.push({code:g,timestamp:window.nowStr()});try{await pb.update("niif_asset_inventories",t,{results:JSON.stringify(i)}),showToast(`Placa ${g} escaneada con éxito`,"success"),await openInventoryConveyor(t)}catch(N){showToast("Error al registrar lectura: "+N.message,"error")}}),(s=$("#btn-close-inventory"))==null||s.addEventListener("click",async()=>{confirmDialog("Cerrar Conteo Físico","¿Estás seguro de que deseas finalizar este conteo? Esto bloqueará los cambios de escaneo y registrará el informe definitivo de conciliación.",async()=>{try{await pb.update("niif_asset_inventories",t,{status:"closed"}),showToast("Conteo físico cerrado y conciliado con éxito","success"),closeModal();const g=document.getElementById("activos-subtab-content");g&&await ve(g)}catch(g){showToast("Error al cerrar conteo: "+g.message,"error")}},!1)})}catch(n){showToast("Error al cargar conteo: "+n.message,"error")}};window.deleteInventory=async t=>{confirmDialog("Eliminar Conteo Físico","¿Estás seguro de que deseas eliminar permanentemente este conteo de inventario? Se perderán las lecturas registradas.",async()=>{try{await pb.delete("niif_asset_inventories",t),showToast("Conteo de inventario eliminado","success");const e=document.getElementById("activos-subtab-content");e&&await ve(e)}catch(e){showToast("Error al eliminar: "+e.message,"error")}})};async function Je(t){var e;t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando arrendamientos NIIF 16...</div>';try{const s=await pb.listAll("inmo_contracts",{filter:'type="RECIBIDO"',sort:"number",expand:"lessor_id"});t.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h4 class="text-base font-bold" style="color:#0D2137">Contratos de Arrendamiento (NIIF 16)</h4>
          <p class="text-xs text-gray-500">Valore los activos por derecho de uso y pasivos por arrendamiento descontando flujos de caja futuros.</p>
        </div>
        ${can("canWrite")?'<button class="btn btn-primary btn-sm" id="btn-new-lease"><i class="fas fa-plus mr-1.5"></i>Registrar Contrato NIIF 16</button>':""}
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nro Contrato</th>
                <th>Descripción / Arrendador</th>
                <th>Plazo (Meses)</th>
                <th>Canon Mensual</th>
                <th>Tasa Implícita</th>
                <th>Valor Presente (VPN)</th>
                <th>Derecho de Uso Inicial</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${s.length?s.map(n=>{var i,a;const o=window.fmt||(d=>`$ ${d.toLocaleString("es-CO")}`);return`
                  <tr class="hover:bg-gray-50/50">
                    <td><strong class="text-indigo-900">${esc(n.number)}</strong></td>
                    <td>
                      <div class="text-xs font-bold text-gray-800">${esc(n.description)}</div>
                      <div class="text-xxs text-gray-500">Arrendador: ${esc(((a=(i=n.expand)==null?void 0:i.lessor_id)==null?void 0:a.name)||"—")}</div>
                      <div class="text-xxs text-gray-400">Inicio: ${esc(n.start_date||"—")}</div>
                    </td>
                    <td><span class="badge bg-indigo-50 text-indigo-700 font-bold">${n.term_months} meses</span></td>
                    <td class="font-semibold text-gray-800">${o(n.monthly_rent||0)}</td>
                    <td><span class="text-xs font-medium text-gray-600">${n.implicit_interest_rate}% mensual</span></td>
                    <td class="font-bold text-emerald-700">${o(n.right_of_use_value||0)}</td>
                    <td class="font-semibold text-gray-700">${o(n.lease_liability_value||0)}</td>
                    <td>
                      <div class="flex gap-2">
                        <button class="btn btn-outline btn-sm" onclick="openContractModal('${esc(n.id)}', 'RECIBIDO')" title="Editar Contrato NIIF 16"><i class="fas fa-pen"></i></button>
                        <button class="btn btn-outline btn-sm" onclick="viewAmortizationTable('${esc(n.id)}')" title="Tabla de Amortización"><i class="fas fa-table-list"></i></button>
                        <button class="btn btn-danger btn-sm" onclick="deleteLease('${esc(n.id)}')" title="Eliminar"><i class="fas fa-trash-can"></i></button>
                      </div>
                    </td>
                  </tr>
                `}).join(""):'<tr><td colspan="8" class="text-center py-12 text-gray-400"><i class="fas fa-circle-info mr-1.5"></i>No hay contratos de arrendamiento bajo NIIF 16.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `,(e=$("#btn-new-lease"))==null||e.addEventListener("click",()=>window.openContractModal("","RECIBIDO")),window.viewAmortizationTable=async n=>{const o=await pb.get("inmo_contracts",n),i=JSON.parse(o.amortization_table||"[]"),a=window.fmt||(v=>`$ ${v.toLocaleString("es-CO")}`),d=`
        <div class="space-y-4">
          <div class="flex justify-between items-center bg-indigo-50 p-4 rounded-xl border border-indigo-100 text-xs">
            <div><strong>Contrato:</strong> <span class="text-indigo-900 font-bold">${esc(o.number)}</span></div>
            <div><strong>VP Activo Derecho de Uso:</strong> <span class="text-indigo-900 font-bold">${a(o.right_of_use_value)}</span></div>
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
                ${i.map(v=>`
                  <tr>
                    <td class="text-center font-bold">${v.month}</td>
                    <td>${a(v.beg)}</td>
                    <td class="text-rose-600 font-medium">${a(v.interest)}</td>
                    <td class="font-semibold text-gray-800">${a(v.payment)}</td>
                    <td class="text-emerald-700 font-medium">${a(v.principal)}</td>
                    <td class="font-bold">${a(v.end)}</td>
                    <td>${a(v.dep)}</td>
                    <td class="text-indigo-900 font-semibold">${a(v.carrying)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;openModal("Tabla de Amortización NIIF 16",d,`
        <button class="btn btn-outline btn-sm" onclick="closeModal()">Cerrar</button>
      `,!0)},window.deleteLease=async n=>{confirmDialog("Eliminar Contrato","¿Estás seguro de que deseas eliminar permanentemente este contrato NIIF 16?",async()=>{try{await pb.delete("inmo_contracts",n),showToast("Contrato eliminado correctamente","success"),loadActiveTab()}catch(o){showToast("Error al eliminar: "+o.message,"error")}})}}catch(s){t.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-1.5"></i>Error: ${esc(s.message)}</div>`}}async function Qe(t){var e;t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando diferencias temporarias para impuesto diferido...</div>';try{const s=await pb.listAll("niif_assets",{filter:"active=true"}),n=window.fmt||(i=>`$ ${i.toLocaleString("es-CO")}`);let o=35;t.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h4 class="text-base font-bold" style="color:#0D2137">Impuesto Diferido (Diferencias Temporarias NIC 12)</h4>
          <p class="text-xs text-gray-500">Conciliación automática de la base contable (NIIF) y base fiscal de los rubros patrimoniales.</p>
        </div>
        <div class="flex items-center gap-2">
          <label class="text-xs font-bold text-gray-600">Tarifa Renta Aplicable:</label>
          <input id="imp-rate" type="number" class="form-input text-xs w-20 text-center" value="${o}"> <span class="text-xs">%</span>
        </div>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto">
          <table class="data-table">
            <thead>
              <tr>
                <th>Activo / Concepto</th>
                <th>Base Contable (NIIF)</th>
                <th>Base Fiscal (Tributaria)</th>
                <th>Diferencia Temporaria</th>
                <th>Tipo Diferencia</th>
                <th>Impuesto Diferido Sugerido</th>
                <th>Cuenta de Destino</th>
              </tr>
            </thead>
            <tbody>
              ${s.length?s.map(i=>{const{netNIIF:a,netFiscal:d}=Ie(i),v=a-d,l=v>0,p=v===0?"Sin diferencia":l?"Pasivo Diferido":"Activo Diferido",S=v===0?"badge-gray":l?"badge-orange":"badge-green",f=o/100,x=Math.abs(v*f);return`
                  <tr class="hover:bg-gray-50/50">
                    <td><strong class="text-indigo-900">${esc(i.code)}</strong> - <span class="text-xs font-bold text-gray-800">${esc(i.name)}</span></td>
                    <td class="font-semibold text-indigo-950">${n(a)}</td>
                    <td class="font-semibold text-gray-500">${n(d)}</td>
                    <td class="font-bold ${v!==0?"text-indigo-900":"text-gray-400"}">${n(v)}</td>
                    <td><span class="badge ${S}">${p}</span></td>
                    <td class="font-bold ${v!==0?"text-amber-700":"text-gray-400"}">${n(x)}</td>
                    <td class="text-xxs font-mono text-gray-500">${l?"272505 (Pasivo Imp. Diferido)":"171010 (Activo Imp. Diferido)"}</td>
                  </tr>
                `}).join(""):'<tr><td colspan="7" class="text-center py-12 text-gray-400"><i class="fas fa-circle-info mr-1.5"></i>Registre activos fijos para proyectar diferencias temporarias.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `,(e=$("#imp-rate"))==null||e.addEventListener("change",()=>{var i;o=Number(((i=$("#imp-rate"))==null?void 0:i.value)||35),loadActiveTab()})}catch(s){t.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-1.5"></i>Error: ${esc(s.message)}</div>`}}async function Xe(t){var e;t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando notas y revelaciones contables...</div>';try{const s=X().slice(0,7),n=await pb.listAll("financial_notes",{filter:`periodo="${s}"`,sort:"nota_num"}),o=window.fmt||(i=>`$ ${i.toLocaleString("es-CO")}`);t.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h4 class="text-base font-bold" style="color:#0D2137">Editor de Notas y Revelaciones Financieras</h4>
          <p class="text-xs text-gray-500">Redacte y apruebe las notas aclaratorias obligatorias para el cierre contable del periodo <strong>${s}</strong>.</p>
        </div>
        ${can("canWrite")?'<button class="btn btn-primary btn-sm" id="btn-new-note"><i class="fas fa-plus mr-1.5"></i>Redactar Nueva Nota</button>':""}
      </div>

      <div class="space-y-4">
        ${n.length?n.map(i=>`
          <div class="bg-white rounded-2xl border p-6 flex flex-col justify-between hover:shadow-md transition" style="border-color:#F0F0F0; box-shadow: 0 4px 12px rgba(0,0,0,0.01)">
            <div class="flex justify-between items-start border-b pb-3 mb-3" style="border-color:#EEF0F5">
              <div>
                <span class="text-xxs font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">Nota Nro. ${i.nota_num} - ${esc(i.tipo_informe)}</span>
                <h5 class="text-sm font-bold text-gray-800 mt-1">${esc(i.titulo)}</h5>
              </div>
              <div class="flex items-center gap-2">
                <span class="badge ${i.revisado?"badge-green":"badge-orange"}">${i.revisado?"Revisada":"Pendiente"}</span>
                <button class="btn btn-outline btn-xs" onclick="openNoteForm('${esc(i.id)}')" title="Editar"><i class="fas fa-pencil"></i></button>
              </div>
            </div>
            <div class="text-xs text-gray-600 leading-relaxed whitespace-pre-line">${esc(i.contenido||"— Sin redactar aún —")}</div>
            ${i.sugerido?`
              <div class="mt-4 p-3 rounded-lg border text-xxs text-amber-700 bg-amber-50/50" style="border-color:#FDE68A">
                <strong>Sugerencia del Sistema (Saldos):</strong><br>
                ${esc(i.sugerido)}
              </div>
            `:""}
          </div>
        `).join(""):`
          <div class="p-8 text-center bg-white rounded-2xl border" style="border-color:#F0F0F0">
            <i class="fas fa-note-sticky text-gray-300 text-4xl mb-4"></i>
            <h4 class="text-base font-bold mb-2" style="color:#0D2137">No hay notas redactadas</h4>
            <p class="text-xs text-gray-500 max-width: 440px; margin: 0 auto">Cree las revelaciones explicativas para cada rubro contable de este periodo.</p>
          </div>
        `}
      </div>
    `,(e=$("#btn-new-note"))==null||e.addEventListener("click",()=>openNoteForm()),window.openNoteForm=async i=>{var p,S;let a=null;i&&(a=await pb.get("financial_notes",i));const d=await pb.listAll("accounts",{filter:"level=2"}),v=i?"Editar Nota Financiera":"Redactar Nueva Nota",l=`
        <form class="space-y-4" id="note-form">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="form-group">
              <label class="form-label">Número de Nota <span class="text-red-500">*</span></label>
              <input id="nte-num" type="number" class="form-input" placeholder="Ej: 1" value="${(a==null?void 0:a.nota_num)||""}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Estado Financiero <span class="text-red-500">*</span></label>
              <select id="nte-inf" class="form-input">
                <option value="ESF" ${(a==null?void 0:a.tipo_informe)==="ESF"?"selected":""}>Estado de Situación Financiera (ESF)</option>
                <option value="ER" ${(a==null?void 0:a.tipo_informe)==="ER"?"selected":""}>Estado de Resultados Integral (ERI)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Rubro Asociado</label>
              <select id="nte-code" class="form-input">
                <option value="">-- Seleccionar Cuenta Raíz --</option>
                ${d.map(f=>`<option value="${esc(f.code)}" ${(a==null?void 0:a.cuenta_codigo)===f.code?"selected":""}>${esc(f.code)} - ${esc(f.name)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Título de la Nota <span class="text-red-500">*</span></label>
            <input id="nte-title" class="form-input" placeholder="Ej: Efectivo y Equivalentes de Efectivo" value="${esc((a==null?void 0:a.titulo)||"")}" required>
          </div>
          <div class="form-group">
            <label class="form-label">Contenido / Revelación <span class="text-red-500">*</span></label>
            <textarea id="nte-content" class="form-input font-sans text-xs" rows="8" placeholder="Redacte el detalle explicativo..." required>${esc((a==null?void 0:a.contenido)||"")}</textarea>
          </div>
          <div class="form-group flex items-center gap-2">
            <input type="checkbox" id="nte-rev" ${a!=null&&a.revisado?"checked":""} class="w-4 h-4" style="accent-color:#10B981">
            <label class="form-label mb-0" for="nte-rev">Marcar esta nota como revisada y aprobada</label>
          </div>
        </form>
      `;openModal(v,l,`
        <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-primary btn-sm" id="btn-save-note"><i class="fas fa-check mr-1.5"></i>Guardar Nota</button>
      `,!0),(p=$("#nte-code"))==null||p.addEventListener("change",async()=>{const f=getSelectVal("nte-code");if(f)try{const g=(await pb.listAll("accounts",{filter:`code^="${f}" && active=true`})).map(M=>`account_id="${M.id}"`).join(" || ");let N=0;if(g){const M=Le(s);N=(await pb.listAll("tx_lines",{filter:`(${g}) && tx_id.date <= "${M} 23:59:59" && tx_id.status = "active"`})).reduce((j,W)=>j+(Number(W.debit||0)-Number(W.credit||0)),0)}const F=`Al corte del periodo contable, el rubro presenta un saldo de ${(window.fmt||(M=>`$ ${M.toLocaleString("es-CO")}`))(N)}, representado principalmente por los saldos conciliados en bancos y cuentas de ahorro. No existen restricciones de uso sobre estos recursos.`,w=$("#nte-content");w&&!w.value&&(w.value=F)}catch{}}),(S=$("#btn-save-note"))==null||S.addEventListener("click",async()=>{var M,q;const f=Number(getInputVal("nte-num")),x=getSelectVal("nte-inf"),g=getSelectVal("nte-code"),N=getInputVal("nte-title").trim(),r=getInputVal("nte-content").trim(),F=!!((M=document.getElementById("nte-rev"))!=null&&M.checked);if(!f||!x||!N||!r)return showToast("Por favor llene todos los campos obligatorios","warning");const w={periodo:s,nota_num:f,tipo_informe:x,cuenta_codigo:g,titulo:N,contenido:r,revisado:F,updated_by:((q=pb.currentUser)==null?void 0:q.id)||null};try{i?(await pb.update("financial_notes",i,w),showToast("Nota financiera guardada","success")):(await pb.create("financial_notes",w),showToast("Nota financiera creada","success")),closeModal(),loadActiveTab()}catch(j){showToast("Error al guardar: "+j.message,"error")}})}}catch(s){t.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-1.5"></i>Error: ${esc(s.message)}</div>`}}async function Ke(t){var s;const e=X().slice(0,7);t.innerHTML=`
    <div class="bg-white rounded-2xl border p-6 mb-6" style="border-color:#F0F0F0">
      <h4 class="text-base font-bold mb-4" style="color:#0D2137"><i class="fas fa-filter text-indigo-500 mr-1.5"></i>Generar Estados Financieros NIIF</h4>
      
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 items-end text-xs">
        <div class="form-group">
          <label class="form-label text-xxs font-bold text-gray-500">Periodo Contable</label>
          <input id="rep-month" type="month" class="form-input" value="${e}">
        </div>
        <div class="form-group">
          <label class="form-label text-xxs font-bold text-gray-500">Tipo de Reporte NIIF</label>
          <select id="rep-type" class="form-input">
            <option value="esf">Estado de Situación Financiera (ESF)</option>
            <option value="eri">Estado de Resultados Integral (ERI)</option>
            <option value="conciliacion">Conciliación Fiscal (NIIF vs Local)</option>
          </select>
        </div>
        <div class="form-group flex gap-2">
          <button class="btn btn-primary w-full" id="btn-niif-gen"><i class="fas fa-calculator mr-1"></i>Generar</button>
          <button class="btn btn-outline" id="btn-niif-pdf" disabled><i class="fas fa-file-pdf"></i> PDF</button>
        </div>
        <div class="form-group">
          <span class="text-xxs text-gray-400 leading-normal block">Filtra automáticamente transacciones de tipo libro <strong>both</strong> y <strong>niif</strong>, excluyendo apuntes tributarios locales.</span>
        </div>
      </div>
    </div>

    <!-- Panel de Resultados de Reporte -->
    <div id="niif-report-output" class="bg-white rounded-2xl border p-6 min-height: 400px" style="border-color:#F0F0F0">
      <p class="text-xs text-gray-400 text-center py-24"><i class="fas fa-chart-column text-gray-300 text-3xl block mb-3"></i>Selecciona el reporte y presiona Generar.</p>
    </div>
  `,(s=$("#btn-niif-gen"))==null||s.addEventListener("click",async()=>{const n=getInputVal("rep-month"),o=getSelectVal("rep-type"),i=document.getElementById("niif-report-output");if(i){i.innerHTML='<div class="p-12 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando base de datos NIIF...</div>';try{const a=Le(n),[d,v]=await Promise.all([pb.listAll("accounts",{filter:"active=true"}),pb.listAll("tx_lines",{filter:`tx_id.date <= "${a} 23:59:59" && tx_id.status = "active"`,expand:"tx_id"})]),l=window.fmt||(f=>`$ ${f.toLocaleString("es-CO")}`),p=f=>{var g;const x=Object.fromEntries(d.map(N=>[N.id,0]));for(const N of v){const r=(g=N.expand)==null?void 0:g.tx_id;if(!r)continue;const F=r.book_type||"both";if(f==="niif"){if(F==="local")continue}else if(F==="niif")continue;x[N.account_id]=(x[N.account_id]||0)+(Number(N.debit||0)-Number(N.credit||0))}return x};if(o==="esf"){const f=p("niif"),x={};d.forEach(g=>{g.niif_classification&&(x[g.niif_classification]=(x[g.niif_classification]||0)+(f[g.id]||0))}),i.innerHTML=`
          <div class="space-y-4">
            <div class="text-center pb-4 border-b" style="border-color:#EEF0F5">
              <h5 class="text-base font-bold text-gray-900">Estado de Situación Financiera NIIF</h5>
              <div class="text-xs text-gray-500">Periodo de Reporte: ${n} | Estándares Internacionales</div>
            </div>

            <div class="overflow-x-auto">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Rubro NIIF / Clasificación Financiera</th>
                    <th class="text-right">Saldo en Libros NIIF</th>
                  </tr>
                </thead>
                <tbody>
                  ${Object.entries(x).map(([g,N])=>`
                    <tr>
                      <td><span class="text-xs font-bold text-gray-800">${esc(g)}</span></td>
                      <td class="text-right font-semibold ${N<0?"text-red-600":"text-gray-900"}">${l(N)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `}else if(o==="eri"){const f=p("niif"),x={};d.forEach(g=>{g.niif_classification&&(g.code.startsWith("4")||g.code.startsWith("5")||g.code.startsWith("6"))&&(x[g.niif_classification]=(x[g.niif_classification]||0)+(f[g.id]||0))}),i.innerHTML=`
          <div class="space-y-4">
            <div class="text-center pb-4 border-b" style="border-color:#EEF0F5">
              <h5 class="text-base font-bold text-gray-900">Estado de Resultados Integral NIIF</h5>
              <div class="text-xs text-gray-500">Periodo de Reporte: ${n}</div>
            </div>

            <div class="overflow-x-auto">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Grupo / Concepto</th>
                    <th class="text-right">Monto NIIF</th>
                  </tr>
                </thead>
                <tbody>
                  ${Object.entries(x).map(([g,N])=>`
                    <tr>
                      <td><span class="text-xs font-bold text-gray-800">${esc(g)}</span></td>
                      <td class="text-right font-semibold ${N<0?"text-red-600":"text-gray-900"}">${l(N)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `}else{const f=p("niif"),x=p("local");i.innerHTML=`
          <div class="space-y-4">
            <div class="text-center pb-4 border-b" style="border-color:#EEF0F5">
              <h5 class="text-base font-bold text-gray-900">Conciliación Contable NIIF vs Fiscal</h5>
              <div class="text-xs text-gray-500">Comparativo al corte de: ${n}</div>
            </div>

            <div class="overflow-x-auto">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Cuenta PUC</th>
                    <th>Nombre Cuenta</th>
                    <th class="text-right">Base Fiscal (Local)</th>
                    <th class="text-right">Base NIIF (Internacional)</th>
                    <th class="text-right">Diferencia</th>
                  </tr>
                </thead>
                <tbody>
                  ${d.filter(g=>g.level<=4).map(g=>{const N=x[g.id]||0,r=f[g.id]||0,F=r-N;return N===0&&r===0?"":`
                      <tr class="hover:bg-gray-50/50">
                        <td><strong>${esc(g.code)}</strong></td>
                        <td><span class="text-xs text-gray-700">${esc(g.name)}</span></td>
                        <td class="text-right text-gray-600">${l(N)}</td>
                        <td class="text-right text-indigo-950 font-semibold">${l(r)}</td>
                        <td class="text-right font-bold ${F!==0?"text-amber-600":"text-gray-500"}">${l(F)}</td>
                      </tr>
                    `}).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `}const S=document.getElementById("btn-niif-pdf");S&&(S.disabled=!1)}catch(a){i.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-1.5"></i>Error al consultar saldos: ${esc(a.message)}</div>`}}})}function X(){return window.getColombiaDateStr()}function Le(t){if(!t)return X();const e=t.split("-"),s=Number(e[0]),n=Number(e[1]);if(isNaN(s)||isNaN(n))return t+"-31";const o=new Date(s,n,0).getDate();return`${t}-${String(o).padStart(2,"0")}`}window.renderNIIF=ze;window.renderTabActivosSidebar=async(t,e)=>{Te=e,await Se(t)};
