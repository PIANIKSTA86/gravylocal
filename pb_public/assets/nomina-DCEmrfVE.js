import{E as Po,p as ko,r as Mo}from"./main-CbS6wio7.js";import"./style-BGEaCBSK.js";const Mt="payroll_accounting_config_v1",dt={core:`${Mt}_core`,mappings:`${Mt}_mappings`,employee_groups:`${Mt}_employee_groups`,group_rules:`${Mt}_group_rules`,employee_rules:`${Mt}_employee_rules`},ya={INCAPACIDADES:[{key:"INCAPACIDAD_ENFERMEDAD_GENERAL",label:"Incapacidad Enfermedad General"},{key:"INCAPACIDAD_ACCIDENTE_TRABAJO",label:"Incapacidad Accidente de Trabajo"},{key:"INCAPACIDAD_ENFERMEDAD_PROFESION",label:"Incapacidad Enfermedad Profesional"}],LICENCIAS:[{key:"LICENCIA_REMUNERADA",label:"Licencia Remunerada"},{key:"LICENCIA_NO_REMUNERADA",label:"Licencia No Remunerada"},{key:"LICENCIA_MATERNIDAD",label:"Licencia de Maternidad"},{key:"LICENCIA_PATERNIDAD",label:"Licencia de Paternidad"},{key:"LICENCIA_LUTO",label:"Licencia por Luto"}],PERMISOS:[{key:"PERMISO_REMUNERADO",label:"Permiso Remunerado"},{key:"PERMISO_NO_REMUNERADO",label:"Permiso No Remunerado"}],HORAS_EXTRAS:[{key:"HORA_EXTRA_DIURNA",label:"Hora Extra Diurna (HED 1.25)"},{key:"HORA_EXTRA_NOCTURNA",label:"Hora Extra Nocturna (HEN 1.75)"},{key:"HORA_EXTRA_DOMINICAL",label:"Hora Extra Dom./Festiva Diurna (HEDDF 2.0)"},{key:"HORA_EXTRA_DOMINICAL_NOCTURNA",label:"Hora Extra Dom./Festiva Nocturna (HENDF 2.5)"}],RECARGOS:[{key:"RECARGO_NOCTURNO",label:"Recargo Nocturno (0.35)"},{key:"RECARGO_DOMINICAL",label:"Recargo Dominical/Festivo Diurno (0.75)"},{key:"RECARGO_DOMINICAL_NOCTURNO",label:"Recargo Dominical/Festivo Nocturno (HRNDF 1.10)"}],DESCUENTOS:[{key:"PRESTAMO",label:"Préstamo Empresa"},{key:"ANTICIPO",label:"Anticipo de Nómina"},{key:"MULTA",label:"Multa / Sanción Disciplinaria"},{key:"SANCION_PRIVADA",label:"Sanción Disciplinaria Privada"},{key:"SANCION_PUBLICA",label:"Sanción Disciplinaria Pública"},{key:"EMBARGO",label:"Embargo Judicial / Fiscal"},{key:"LIBRANZA",label:"Descuento por Libranza"},{key:"SINDICATO",label:"Cuota Sindical"},{key:"PENSION_VOLUNTARIA",label:"Pensión Voluntaria"},{key:"AHORRO_AFC",label:"Ahorro AFC"},{key:"COOPERATIVA",label:"Aporte / Cuota Cooperativa"},{key:"PLAN_COMPLEMENTARIO",label:"Plan Complementario de Salud"},{key:"EDUCACION",label:"Deducción por Educación"},{key:"PAGO_TERCERO",label:"Pago a Terceros (Deducción)"},{key:"REINTEGRO_DEDUCCION",label:"Reintegro / Ajuste a favor de la Empresa"},{key:"RETENCION_PORCENTAJE",label:"Retención en la Fuente (% Fijo)"},{key:"OTRA_DEDUCCION",label:"Otra Deducción"}],INGRESOS_ADICIONALES:[{key:"BONIFICACION",label:"Bonificación"},{key:"COMISION",label:"Comisión"},{key:"AJUSTE_SALARIAL",label:"Ajuste Salarial"},{key:"GASTOS_REPRESENTACION",label:"Gastos de Representación"},{key:"AUX_NO_SALARIALES",label:"Auxilios No Salariales"},{key:"AUXILIO_RODAMIENTO",label:"Auxilio de Rodamiento"},{key:"VIATICO_SALARIAL",label:"Viáticos Manutención y Alojamiento (Salariales)"},{key:"VIATICO_NO_SALARIAL",label:"Viáticos Manutención y Alojamiento (No Salariales)"},{key:"COMPENSATORIOS",label:"Compensatorios"},{key:"AUXILIO_ALIMENTACION",label:"Auxilio de Alimentación"},{key:"BONO_ALIMENTACION",label:"Bonos de Alimentación / Canasta (EPCTV)"},{key:"TELETRABAJO",label:"Auxilio de Conectividad / Teletrabajo"},{key:"APOYO_SOSTENIMIENTO",label:"Apoyo Sostenimiento (SENA / Prácticas)"},{key:"COMPENSACION_ORDINARIA",label:"Compensación Ordinaria (CTA / Cooperativa)"},{key:"COMPENSACION_EXTRAORDINARIA",label:"Compensación Extraordinaria (CTA / Cooperativa)"},{key:"PAGO_TERCERO_DEVENGO",label:"Pago a Terceros (Asumido por Empleador)"},{key:"BONIFICACION_RETIRO",label:"Bonificación por Retiro Voluntario / Arreglo"},{key:"INDEMNIZACION",label:"Indemnización Laboral"},{key:"REINTEGRO_DEVENGO",label:"Reintegro / Devolución a favor del Trabajador"},{key:"PRIMA_SERVICIOS",label:"Prima de Servicios (Legal)"},{key:"INTERESES_CESANTIAS",label:"Intereses de Cesantías"},{key:"CESANTIAS",label:"Cesantías (Pago Directo)"},{key:"DOTACION",label:"Dotación (Entrega en Especie)"},{key:"PRIMA_EXTRALGAL",label:"Prima Extralegal"},{key:"OTRO_INGRESO",label:"Otro Ingreso"}],OTROS:[{key:"RETIRO",label:"Retiro / Terminación de Contrato"},{key:"VACACIONES",label:"Vacaciones Disfrutadas"},{key:"VACACIONES_COMPENSADAS",label:"Vacaciones Compensadas en Dinero"},{key:"SUSPENSION",label:"Suspensión Disciplinaria / Contractual"},{key:"HUELGA_LEGAL",label:"Huelga Legal (Suspensión de Contrato)"}]},_a={HORA_EXTRA_DIURNA:"hed",HORA_EXTRA_NOCTURNA:"hen",RECARGO_NOCTURNO:"rno",HORA_EXTRA_DOMINICAL:"heddf",HORA_EXTRA_DOMINICAL_NOCTURNA:"hendf",RECARGO_DOMINICAL:"rdfd",RECARGO_FESTIVO:"rdfd",RECARGO_DOMINICAL_NOCTURNO:"hrndf",RECARGO_NOCTURNO_DOMINICAL:"hrndf",RECARGO_NOCTURNO_FESTIVO:"hrndf"};Object.values(ya).flat().map(e=>e.key);const va=5e3;function ft(){var o;const e=String(((o=pb.currentUser)==null?void 0:o.role)||"").toLowerCase();return["superadmin","admin","administrador","contador"].includes(e)}const Ca=[{key:"salary_base",label:"Salario base",default_side:"debit"},{key:"overtime",label:"Horas extra / recargos",default_side:"debit"},{key:"transport_allowance",label:"Auxilio de transporte",default_side:"debit"},{key:"incapacidades",label:"Incapacidades",default_side:"debit"},{key:"licencias",label:"Licencias",default_side:"debit"},{key:"gastos_representacion",label:"Gastos de representacion",default_side:"debit"},{key:"bonificacion",label:"Bonificacion",default_side:"debit"},{key:"aux_no_salariales",label:"Aux no salariales",default_side:"debit"},{key:"comisiones",label:"Comisiones",default_side:"debit"},{key:"dotaciones",label:"Dotaciones",default_side:"debit"},{key:"compensatorios",label:"Compensatorios",default_side:"debit"},{key:"alimentacion",label:"Alimentacion",default_side:"debit"},{key:"rodamiento",label:"Auxilio de rodamiento",default_side:"debit"},{key:"ajuste_salarial",label:"Ajuste Salarial (Base IBC)",default_side:"debit"},{key:"vacaciones_disfrutadas",label:"Pago Vacaciones",default_side:"debit"},{key:"prima_servicios",label:"Prima de servicios",default_side:"debit"},{key:"cesantias_pagadas",label:"Pago Cesantías",default_side:"debit"},{key:"intereses_cesantias",label:"Pago Intereses cesantías",default_side:"debit"},{key:"deduction_health",label:"Deduccion salud trabajador",default_side:"credit"},{key:"deduction_pension",label:"Deduccion pension trabajador",default_side:"credit"},{key:"solidarity_fund",label:"Fondo de solidaridad",default_side:"credit"},{key:"withholding_tax",label:"Retencion en la fuente",default_side:"credit"},{key:"deduction_other",label:"Otras deducciones trabajador",default_side:"credit"},{key:"embargo",label:"Embargo",default_side:"credit"},{key:"cxc",label:"CxC",default_side:"credit"},{key:"libranza",label:"Libranza",default_side:"credit"},{key:"prestamos",label:"Prestamos",default_side:"credit"},{key:"net_pay",label:"Neto a pagar",default_side:"credit"},{key:"employer_health",label:"Aporte salud empleador",default_side:"debit"},{key:"employer_pension",label:"Aporte pension empleador",default_side:"debit"},{key:"employer_arl",label:"ARL",default_side:"debit"},{key:"sena",label:"SENA",default_side:"debit"},{key:"icbf",label:"ICBF",default_side:"debit"},{key:"caja_comp",label:"Caja de compensacion",default_side:"debit"},{key:"cesantias",label:"Cesantias causadas",default_side:"debit"},{key:"intereses_ces",label:"Intereses cesantias",default_side:"debit"},{key:"prima",label:"Prima de servicios (causación)",default_side:"debit"},{key:"vacaciones",label:"Vacaciones causadas",default_side:"debit"},{key:"otros_ingresos",label:"Otros ingresos",default_side:"debit"}],rt=Ca.reduce((e,o)=>(e[o.key]=o,e),{}),ct=["incapacidades","licencias","gastos_representacion","bonificacion","aux_no_salariales","comisiones","dotaciones","compensatorios","alimentacion","rodamiento","ajuste_salarial","vacaciones_disfrutadas","prima_servicios","cesantias_pagadas","intereses_cesantias","otros_ingresos"],pt=["embargo","cxc","libranza","prestamos"],xa={devengo:"Devengos",descuento:"Descuentos",aportes:"Aportes",provision:"Provisiones"},ao={salary_base:{category:"devengo",allowed_sides:["debit"]},overtime:{category:"devengo",allowed_sides:["debit"]},transport_allowance:{category:"devengo",allowed_sides:["debit"]},incapacidades:{category:"devengo",allowed_sides:["debit"]},licencias:{category:"devengo",allowed_sides:["debit"]},gastos_representacion:{category:"devengo",allowed_sides:["debit"]},bonificacion:{category:"devengo",allowed_sides:["debit"]},aux_no_salariales:{category:"devengo",allowed_sides:["debit"]},comisiones:{category:"devengo",allowed_sides:["debit"]},dotaciones:{category:"devengo",allowed_sides:["debit"]},compensatorios:{category:"devengo",allowed_sides:["debit"]},alimentacion:{category:"devengo",allowed_sides:["debit"]},rodamiento:{category:"devengo",allowed_sides:["debit"]},ajuste_salarial:{category:"devengo",allowed_sides:["debit"]},vacaciones_disfrutadas:{category:"devengo",allowed_sides:["debit"]},prima_servicios:{category:"devengo",allowed_sides:["debit"]},cesantias_pagadas:{category:"devengo",allowed_sides:["debit"]},intereses_cesantias:{category:"devengo",allowed_sides:["debit"]},otros_ingresos:{category:"devengo",allowed_sides:["debit"]},net_pay:{category:"devengo",allowed_sides:["credit"]},deduction_health:{category:"descuento",allowed_sides:["credit"]},deduction_pension:{category:"descuento",allowed_sides:["credit"]},solidarity_fund:{category:"descuento",allowed_sides:["credit"]},withholding_tax:{category:"descuento",allowed_sides:["credit"]},deduction_other:{category:"descuento",allowed_sides:["credit"]},embargo:{category:"descuento",allowed_sides:["credit"]},cxc:{category:"descuento",allowed_sides:["credit"]},libranza:{category:"descuento",allowed_sides:["credit"]},prestamos:{category:"descuento",allowed_sides:["credit"]},employer_health:{category:"aportes",allowed_sides:["debit","credit"]},employer_pension:{category:"aportes",allowed_sides:["debit","credit"]},employer_arl:{category:"aportes",allowed_sides:["debit","credit"]},sena:{category:"aportes",allowed_sides:["debit","credit"]},icbf:{category:"aportes",allowed_sides:["debit","credit"]},caja_comp:{category:"aportes",allowed_sides:["debit","credit"]},cesantias:{category:"provision",allowed_sides:["debit","credit"]},intereses_ces:{category:"provision",allowed_sides:["debit","credit"]},prima:{category:"provision",allowed_sides:["debit","credit"]},vacaciones:{category:"provision",allowed_sides:["debit","credit"]}};function Qt(e){var o;return ao[e]||{category:"devengo",allowed_sides:[(((o=rt[e])==null?void 0:o.default_side)||"debit")==="credit"?"credit":"debit"]}}function oo(e){return xa[e]||e||"Sin categoría"}function so(e){return Ca.filter(o=>Qt(o.key).category===e)}const Ot=[{key:"hed",label:"Extra Diurna (HED)",factor:1.25},{key:"hen",label:"Extra Nocturna (HEN)",factor:1.75},{key:"rno",label:"Recargo Nocturno Ordinario",factor:.35},{key:"heddf",label:"Hora Extra Diurna Dominical/Festiva (HEDDF)",factor:2},{key:"hendf",label:"Hora Extra Nocturna Dominical/Festiva (HENDF)",factor:2.5},{key:"rdfd",label:"Recargo Dominical/Festivo Diurno",factor:.75},{key:"hrndf",label:"Recargo Dominical/Festivo Nocturno (HRNDF)",factor:1.1}],st={1:.00522,2:.01044,3:.02436,4:.0435,5:.0696},n=e=>Math.round((Number(e)||0)*100)/100;function ha(e,o){if(!e||!o||o<=0)return 0;const a=e/o;if(a<4)return 0;let s=.01;return a>=20?s=.02:a>=19?s=.018:a>=18?s=.016:a>=17?s=.014:a>=16?s=.012:s=.01,n(e*s)}function ka(e,o){if(!e)return!0;const a=e.date_to||e.date_from||"",s=parseInt(a.slice(8,10)||"30",10);return!(Array.isArray(o)&&o.length>1&&o.some(t=>t.id===e.id?!1:(t.date_to||t.date_from||"")>a)||s<25)}function ua(e,o="MENSUAL"){if(e){const s=String(e.name||"").toUpperCase();if(s.includes("Q1")||s.includes("Q2")||s.includes("QUINCEN")||s.includes("1Q")||s.includes("2Q"))return 15;if(s.includes("SEM")||s.includes("W1")||s.includes("W2")||s.includes("W3")||s.includes("W4"))return 7;if(s.includes("CATORCEN"))return 14;if(e.date_from&&e.date_to){const r=new Date(e.date_from+"T00:00:00"),t=new Date(e.date_to+"T00:00:00"),i=Math.round((t.getTime()-r.getTime())/(1e3*60*60*24))+1;if(i>=13&&i<=16)return 15;if(i>=6&&i<=8)return 7;if(i>=12&&i<=14)return 14;if(i>=27&&i<=31)return 30}}const a=String(o||"MENSUAL").toUpperCase();return a==="QUINCENAL"?15:a==="CATORCENA"?14:a==="SEMANAL"?7:a==="JORNAL"?1:30}function ca(e){if(!e)return"";const o=String(e).trim().slice(0,10);if(/^\d{4}-\d{2}-\d{2}$/.test(o))return o;const a=o.split(/[\/\-]/);if(a.length===3){if(a[0].length===4)return`${a[0]}-${a[1].padStart(2,"0")}-${a[2].padStart(2,"0")}`;if(a[2].length===4)return`${a[2]}-${a[1].padStart(2,"0")}-${a[0].padStart(2,"0")}`}return o}function Aa(e,o,a){const s=ca(e==null?void 0:e.date_from),r=ca(e==null?void 0:e.date_to),t=ca(o==null?void 0:o.start_date),i=ca(o==null?void 0:o.end_date);if(!s||!r)return{isEligible:!0,effectiveBaseDays:a,isPartialPeriod:!1};if(t&&t>r)return{isEligible:!1,reason:`El contrato del empleado inicia el ${t}, fecha posterior a la finalización del período (${r}).`,effectiveBaseDays:0,isPartialPeriod:!1};if(i&&i<s)return{isEligible:!1,reason:`El contrato del empleado finalizó el ${i}, fecha anterior al inicio del período (${s}).`,effectiveBaseDays:0,isPartialPeriod:!1};const d=!!(t&&t>s),l=!!(i&&i<r);if(!d&&!l)return{isEligible:!0,effectiveBaseDays:a,isPartialPeriod:!1};const b=new Date(s+"T00:00:00"),_=new Date(r+"T00:00:00"),h=d?new Date(t+"T00:00:00"):b,w=l?new Date(i+"T00:00:00"):_;let y=h.getDate(),f=w.getDate();f===31&&(f=30),y===31&&(y=30);let A=0;if(h.getFullYear()===w.getFullYear()&&h.getMonth()===w.getMonth())A=Math.max(1,f-y+1);else{const p=w.getTime()-h.getTime();A=Math.max(1,Math.round(p/(1e3*60*60*24))+1)}return{isEligible:!0,effectiveBaseDays:Math.min(a,A),isPartialPeriod:!0}}async function Za(e,o,a){var t;let s=0,r=0;try{const i=await pb.listAll("payroll_periods",{filter:`(date_from ~ "${a}" || date_to ~ "${a}") && id != "${pb.escapeFilterValue(o)}"`}).catch(()=>[]);if(!i.length)return{previousIbc:0,previousFsp:0};const l=i.map(_=>_.id).map(_=>`period_id="${pb.escapeFilterValue(_)}"`).join(" || ");if(!l)return{previousIbc:0,previousFsp:0};const b=await pb.listAll("payroll_lines",{filter:`employee_id="${pb.escapeFilterValue(e)}" && (${l})`}).catch(()=>[]);for(const _ of b){let h=0;if(_.notes)try{const w=JSON.parse(_.notes);h=Number(((t=w==null?void 0:w.payroll_meta)==null?void 0:t.ibc)||0)}catch{}if(!h){const w=Number(_.deduction_health||0);if(w>0)h=n(w/.04);else{const y=Number(_.salary_base||0),f=Number(_.days_worked!==void 0&&_.days_worked!==null&&!isNaN(Number(_.days_worked))?_.days_worked:30),A=Number(_.overtime||0);h=n(y/30*f+A)}}s+=h,r+=Number(_.solidarity_fund||0)}}catch(i){console.error("Error obteniendo acumulados de nómina del mes:",i)}return{previousIbc:n(s),previousFsp:n(r)}}function wa(e,o,a,s,r=52374,t=0){const i=r||52374,d=Math.max(0,(e||0)-((o||0)+(a||0)+(s||0)));if(d<=0)return 0;if(t>0)return n(d*t);const l=Math.min(d*.25,d*.4),_=Math.max(0,d-l)/i;let h=0;return _<=95?h=0:_<=150?h=(_-95)*.19:_<=360?h=(_-150)*.28+10:_<=640?h=(_-360)*.33+69:_<=945?h=(_-640)*.35+162:_<=2300?h=(_-945)*.37+268:h=(_-2300)*.39+770,n(h*i)}function Ea(e){return`${(e==null?void 0:e.doc_number)||""} - ${(e==null?void 0:e.name)||""}`.trim()}function $a(e,o){return o&&(Array.isArray(e)?e:[]).find(a=>a.id===o)||null}function jt({terceros:e,hiddenId:o,inputId:a,resultsId:s,onSelected:r}){const t=document.getElementById(o),i=document.getElementById(a),d=document.getElementById(s);if(!t||!i||!d)return;const l=(_="")=>{const h=Array.isArray(e)?e:[],w=String(_||"").toLowerCase().trim(),y=w?w.split(/\s+/).filter(Boolean):[],f=(y.length?h.filter(A=>{const x=`${A.doc_number||""} ${A.name||""}`.toLowerCase();return y.every(p=>x.includes(p))}):h).slice(0,30);d.innerHTML=`
      <button type="button" data-third-id="" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer;border-bottom:1px solid #F1F5F9">Sin tercero</button>
      ${f.map(A=>`
        <button type="button" data-third-id="${esc(A.id)}" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer">
          <div style="font-weight:600">${esc(A.doc_number||"SIN DOC")}</div>
          <div style="font-size:12px;color:#6B7280">${esc(A.name||"")}</div>
        </button>
      `).join("")}
    `};(()=>{const _=$a(e,t.value);i.value=_?Ea(_):""})(),i.onfocus=()=>{l(i.value),d.style.display="block"},i.oninput=()=>{t.value="",typeof r=="function"&&r(""),l(i.value),d.style.display="block"},i.onblur=()=>setTimeout(()=>{d.style.display="none"},120),d.onmousedown=_=>_.preventDefault(),d.onclick=_=>{const h=_.target.closest("[data-third-id]");if(!h)return;const w=h.getAttribute("data-third-id")||"";t.value=w;const y=$a(e,w);i.value=y?Ea(y):"",d.style.display="none",typeof r=="function"&&r(w)},window.initKeyboardAutocomplete({input:i,results:d,itemSelector:"[data-third-id]"})}function ea(){return{balancing_account_id:"",adjustment_account_id:"",mappings:[],employee_groups:[],group_rules:[],company_rules:{smmlv:1750905,uvt_value:52374,transport_allowance:2e5,solidarity_threshold_smmlv:4,solidarity_rate:.01,exempt_sena_icbf:!1,weekly_hours:44,tercero_sena_id:"",tercero_icbf_id:"",period_type:"MENSUAL"},employee_rules:[]}}function zt(e){const o=e&&typeof e=="object"?e:{},a=Array.isArray(o.mappings)?o.mappings:[],s=Array.isArray(o.employee_groups)?o.employee_groups:[],r=Array.isArray(o.group_rules)?o.group_rules:[],t=o.company_rules&&typeof o.company_rules=="object"?o.company_rules:{},i=Array.isArray(o.employee_rules)?o.employee_rules:[];return{balancing_account_id:o.balancing_account_id||"",adjustment_account_id:o.adjustment_account_id||"",mappings:a.map((d,l)=>({id:d.id||`m-${Date.now()}-${l}`,concept:d.concept||"",side:d.side==="credit"?"credit":"debit",account_id:d.account_id||"",employee_id:d.employee_id||"",group_id:d.group_id||"",active:d.active!==!1})).filter(d=>d.concept&&d.account_id),employee_groups:s.map((d,l)=>({id:d.id||`g-${Date.now()}-${l}`,name:(d.name||"").trim(),active:d.active!==!1})).filter(d=>d.name),group_rules:r.map(d=>({group_id:d.group_id||"",basic_salary:Number(d.basic_salary)>=0?Number(d.basic_salary):0,arl_risk_level:Math.max(1,Math.min(5,parseInt(d.arl_risk_level||1,10)||1)),is_pensioner:!!d.is_pensioner,apply_solidarity_fund:!!d.apply_solidarity_fund,apply_withholding_tax:!!d.apply_withholding_tax,withholding_rate:Number(d.withholding_rate)>=0?Number(d.withholding_rate):0})).filter(d=>d.group_id),company_rules:{smmlv:Number(t.smmlv)>0?Number(t.smmlv):1750905,uvt_value:Number(t.uvt_value)>0?Number(t.uvt_value):52374,transport_allowance:Number(t.transport_allowance)>=0?Number(t.transport_allowance):162e3,solidarity_threshold_smmlv:Number(t.solidarity_threshold_smmlv)>0?Number(t.solidarity_threshold_smmlv):3,solidarity_rate:Number(t.solidarity_rate)>=0?Number(t.solidarity_rate):.01,exempt_sena_icbf:!!t.exempt_sena_icbf,weekly_hours:[42,44,46,47,48].includes(Number(t.weekly_hours))?Number(t.weekly_hours):44,tercero_sena_id:t.tercero_sena_id||"",tercero_icbf_id:t.tercero_icbf_id||"",period_type:["MENSUAL","QUINCENAL","CATORCENA","SEMANAL","JORNAL"].includes(t.period_type)?t.period_type:"MENSUAL"},employee_rules:i.map(d=>({employee_id:d.employee_id||"",group_id:d.group_id||"",basic_salary:d.basic_salary===null||d.basic_salary===void 0||d.basic_salary===""?null:Number(d.basic_salary)>=0?Number(d.basic_salary):null,arl_risk_level:d.arl_risk_level===null||d.arl_risk_level===void 0||d.arl_risk_level===""?null:Math.max(1,Math.min(5,parseInt(d.arl_risk_level,10)||1)),is_pensioner:typeof d.is_pensioner=="boolean"?d.is_pensioner:null,apply_transport_allowance:typeof d.apply_transport_allowance=="boolean"?d.apply_transport_allowance:null,apply_solidarity_fund:typeof d.apply_solidarity_fund=="boolean"?d.apply_solidarity_fund:null,apply_withholding_tax:typeof d.apply_withholding_tax=="boolean"?d.apply_withholding_tax:null,withholding_rate:d.withholding_rate===null||d.withholding_rate===void 0||d.withholding_rate===""?null:Number(d.withholding_rate)>=0?Number(d.withholding_rate):null,tercero_salud_id:d.tercero_salud_id||"",tercero_pension_id:d.tercero_pension_id||"",tercero_arl_id:d.tercero_arl_id||"",tercero_caja_id:d.tercero_caja_id||"",position:d.position||"",workday_type:d.workday_type||"",contract_type:d.contract_type||"",start_date:d.start_date||"",end_date:d.end_date||""})).filter(d=>d.employee_id)}}function no(e){const o=zt(e);return{balancing_account_id:o.balancing_account_id||"",adjustment_account_id:o.adjustment_account_id||"",mappings:(o.mappings||[]).map(a=>({id:a.id||"",concept:a.concept||"",side:a.side==="credit"?"credit":"debit",account_id:a.account_id||"",employee_id:a.employee_id||"",group_id:a.group_id||"",active:a.active!==!1})),employee_groups:(o.employee_groups||[]).map(a=>({id:a.id||"",name:(a.name||"").trim(),active:a.active!==!1})),group_rules:o.group_rules||[],company_rules:o.company_rules||{},employee_rules:(o.employee_rules||[]).map(a=>{const s={employee_id:a.employee_id||""};return a.group_id&&(s.group_id=a.group_id),a.basic_salary!==null&&a.basic_salary!==void 0&&(s.basic_salary=Number(a.basic_salary||0)),a.arl_risk_level!==null&&a.arl_risk_level!==void 0&&(s.arl_risk_level=Number(a.arl_risk_level||1)),typeof a.is_pensioner=="boolean"&&(s.is_pensioner=a.is_pensioner),typeof a.apply_transport_allowance=="boolean"&&(s.apply_transport_allowance=a.apply_transport_allowance),typeof a.apply_solidarity_fund=="boolean"&&(s.apply_solidarity_fund=a.apply_solidarity_fund),typeof a.apply_withholding_tax=="boolean"&&(s.apply_withholding_tax=a.apply_withholding_tax),a.withholding_rate!==null&&a.withholding_rate!==void 0&&(s.withholding_rate=Number(a.withholding_rate||0)),a.tercero_salud_id&&(s.tercero_salud_id=a.tercero_salud_id),a.tercero_pension_id&&(s.tercero_pension_id=a.tercero_pension_id),a.tercero_arl_id&&(s.tercero_arl_id=a.tercero_arl_id),a.tercero_caja_id&&(s.tercero_caja_id=a.tercero_caja_id),a.position&&(s.position=a.position),a.workday_type&&(s.workday_type=a.workday_type),a.contract_type&&(s.contract_type=a.contract_type),a.start_date&&(s.start_date=a.start_date),a.end_date&&(s.end_date=a.end_date),s})}}async function Ye(){var i;const e=await pb.list("settings",{perPage:200,page:1,filter:`key~"${pb.escapeFilterValue(Mt+"_")}"`}),o={};if(((e==null?void 0:e.items)||[]).forEach(d=>{o[d.key]=d}),Object.keys(dt).some(d=>!!o[dt[d]])){const d=await Ht(dt.core,{}),l={balancing_account_id:(d==null?void 0:d.balancing_account_id)||"",adjustment_account_id:(d==null?void 0:d.adjustment_account_id)||"",company_rules:d!=null&&d.company_rules&&typeof d.company_rules=="object"?d.company_rules:{},mappings:await Ht(dt.mappings,[]),employee_groups:await Ht(dt.employee_groups,[]),group_rules:await Ht(dt.group_rules,[]),employee_rules:await Ht(dt.employee_rules,[])};return{row:o[dt.core]||null,config:zt(l)}}const s=pb.escapeFilterValue(Mt),r=await pb.list("settings",{perPage:1,page:1,filter:`key="${s}"`}),t=((i=r==null?void 0:r.items)==null?void 0:i[0])||null;if(!t)return{row:null,config:ea()};try{return{row:t,config:zt(JSON.parse(t.value||"{}"))}}catch{return{row:t,config:ea()}}}function io(e,o=va){const a=String(e||"");if(!a)return[""];const s=[];for(let r=0;r<a.length;r+=o)s.push(a.slice(r,r+o));return s}function Ma(e,o){return`${e}_part_${String(o+1).padStart(3,"0")}`}async function Ha(e){const o=pb.escapeFilterValue(e),a=await pb.list("settings",{perPage:200,page:1,filter:`key~"${o}"`});return(Array.isArray(a==null?void 0:a.items)?a.items:[]).filter(r=>String(r.key||"").startsWith(e))}async function Oa(e){var r;const o=pb.escapeFilterValue(e),a=await pb.list("settings",{perPage:1,page:1,filter:`key="${o}"`}),s=((r=a==null?void 0:a.items)==null?void 0:r[0])||null;s!=null&&s.id&&await pb.delete("settings",s.id)}async function Ht(e,o){var d;const a=`${e}_part_`,s=await Ha(a);if(s.length){const b=s.slice().sort((_,h)=>String(_.key||"").localeCompare(String(h.key||""))).map(_=>String(_.value||"")).join("");try{return JSON.parse(b||"null")??o}catch{return o}}const r=pb.escapeFilterValue(e),t=await pb.list("settings",{perPage:1,page:1,filter:`key="${r}"`}),i=((d=t==null?void 0:t.items)==null?void 0:d[0])||null;if(!(i!=null&&i.value))return o;try{return JSON.parse(i.value)}catch{return o}}async function La(e,o){var t;const a=pb.escapeFilterValue(e),s=await pb.list("settings",{perPage:1,page:1,filter:`key="${a}"`}),r=((t=s==null?void 0:s.items)==null?void 0:t[0])||null;if(r!=null&&r.id)try{return await pb.update("settings",r.id,{value:o})}catch(i){if((i==null?void 0:i.status)!==400)throw i;return await pb.delete("settings",r.id).catch(()=>{}),pb.create("settings",{key:e,value:o})}return pb.create("settings",{key:e,value:o})}async function ro(e,o){const a=JSON.stringify(o),s=`${e}_part_`,r=await Ha(s);if(a.length<=va){await La(e,a);for(const i of r)await pb.delete("settings",i.id).catch(()=>{});return}const t=io(a,va);for(let i=0;i<t.length;i++)await La(Ma(e,i),t[i]);for(let i=t.length;i<r.length;i++){const d=Ma(e,i);await Oa(d).catch(()=>{})}await Oa(e).catch(()=>{})}async function ta(e,o=""){const a=no(e),s={balancing_account_id:a.balancing_account_id||"",adjustment_account_id:a.adjustment_account_id||"",company_rules:a.company_rules||{}},r=[[dt.core,s],[dt.mappings,a.mappings||[]],[dt.employee_groups,a.employee_groups||[]],[dt.group_rules,a.group_rules||[]],[dt.employee_rules,a.employee_rules||[]]];for(const[t,i]of r)try{await ro(t,i)}catch(d){const l=d!=null&&d.message?`: ${d.message}`:"";throw new Error(`Error guardando configuración de nómina en ${t}${l}`)}}function St(e){if(!(e!=null&&e.notes))return{};try{const o=JSON.parse(e.notes);if(o&&typeof o=="object"&&o.payroll_meta&&typeof o.payroll_meta=="object")return o.payroll_meta}catch{}return{}}function Ue(e,o){const s=(Array.isArray(e==null?void 0:e.employee_rules)?e.employee_rules:[]).find(t=>t.employee_id===o),r={employee_id:o||"",group_id:(s==null?void 0:s.group_id)||"",basic_salary:0,arl_risk_level:1,is_pensioner:!1,apply_transport_allowance:!0,apply_solidarity_fund:!1,apply_withholding_tax:!1,withholding_rate:0,tercero_salud_id:"",tercero_pension_id:"",tercero_arl_id:"",tercero_caja_id:"",contract_type:(s==null?void 0:s.contract_type)||"INDEFINIDO",start_date:(s==null?void 0:s.start_date)||"",end_date:(s==null?void 0:s.end_date)||"",position:(s==null?void 0:s.position)||"",workday_type:(s==null?void 0:s.workday_type)||"COMPLETA"};return s&&(s.group_id&&(r.group_id=s.group_id),s.basic_salary!==null&&s.basic_salary!==void 0&&(r.basic_salary=Number(s.basic_salary||0)),s.arl_risk_level!==null&&s.arl_risk_level!==void 0&&(r.arl_risk_level=Math.max(1,Math.min(5,parseInt(s.arl_risk_level||1,10)||1))),typeof s.is_pensioner=="boolean"&&(r.is_pensioner=s.is_pensioner),typeof s.apply_transport_allowance=="boolean"&&(r.apply_transport_allowance=s.apply_transport_allowance),typeof s.apply_solidarity_fund=="boolean"&&(r.apply_solidarity_fund=s.apply_solidarity_fund),typeof s.apply_withholding_tax=="boolean"&&(r.apply_withholding_tax=s.apply_withholding_tax),s.withholding_rate!==null&&s.withholding_rate!==void 0&&(r.withholding_rate=Number(s.withholding_rate||0)),s.tercero_salud_id&&(r.tercero_salud_id=s.tercero_salud_id),s.tercero_pension_id&&(r.tercero_pension_id=s.tercero_pension_id),s.tercero_arl_id&&(r.tercero_arl_id=s.tercero_arl_id),s.tercero_caja_id&&(r.tercero_caja_id=s.tercero_caja_id),s.contract_type&&(r.contract_type=s.contract_type),s.start_date&&(r.start_date=s.start_date),s.end_date&&(r.end_date=s.end_date),s.position&&(r.position=s.position),s.workday_type&&(r.workday_type=s.workday_type)),r}function Fa(e,o){return(Array.isArray(e==null?void 0:e.employee_rules)?e.employee_rules:[]).find(s=>s.employee_id===o)||null}function Ut(e){return!!e&&Number(e.basic_salary||0)>0}function Lt(e){const o=St(e),a=n(o.solidarity_fund||0),s=n(o.withholding_tax||0);return{solidarity:a,withholding:s,total:n(a+s)}}function yt(e){const o=St(e),a=o&&typeof o.concept_amounts=="object"&&o.concept_amounts?{...o.concept_amounts}:{},s={};return[...ct,...pt].forEach(r=>{s[r]=n(Number(a[r]||0))}),Object.keys(a).forEach(r=>{if(s[r]===void 0){const t=a[r];s[r]=typeof t=="number"||typeof t=="string"&&t.trim()!==""&&!isNaN(Number(t))?n(Number(t)):t}}),s}function ht(e){const o=St(e),a=o&&typeof o.overtime_breakdown=="object"&&o.overtime_breakdown?o.overtime_breakdown:{},s=Ot.map(i=>{const d=a[i.key]&&typeof a[i.key]=="object"?a[i.key]:{};return{key:i.key,label:i.label,factor:i.factor,hours:n(Number(d.hours||0)),amount:n(Number(d.amount||0))}}),r=n(s.reduce((i,d)=>i+(d.amount||0),0)),t=s.some(i=>i.hours>0||i.amount>0);return{hourly_rate:n(Number(a.hourly_rate||0)),breakdown:s,total_amount:t?r:n(Number((e==null?void 0:e.overtime)||0)),hasBreakdown:t}}function Vt(e){const o=yt(e),a=n(ct.reduce((r,t)=>r+(o[t]||0),0)),s=n(pt.reduce((r,t)=>r+(o[t]||0),0));return{conceptAmounts:o,earnings:a,deductions:s}}function _t(e,o){if(!e||!o)return 0;if(o==="salary_base"){const a=e.days_worked!==void 0&&e.days_worked!==null&&!isNaN(Number(e.days_worked))?Number(e.days_worked):30;return n((e.salary_base||0)/30*a)}if(o==="solidarity_fund")return Lt(e).solidarity;if(o==="withholding_tax")return Lt(e).withholding;if(o==="overtime")return ht(e).total_amount;if(o==="prima"){const s=yt(e).prima_servicios||0,r=n(e.prima||0);return s>0&&r>s?n(r-s):r}if(o==="cesantias"){const s=yt(e).cesantias_pagadas||0,r=n(e.cesantias||0);return s>0&&r>s?n(r-s):r}if(o==="intereses_ces"){const s=yt(e).intereses_cesantias||0,r=n(e.intereses_ces||0);return s>0&&r>s?n(r-s):r}return ct.includes(o)||pt.includes(o)?yt(e)[o]||0:n(e[o]||0)}function ut(e){const o=Vt(e),a=(e==null?void 0:e.days_worked)!==void 0&&(e==null?void 0:e.days_worked)!==null&&!isNaN(Number(e==null?void 0:e.days_worked))?Number(e.days_worked):30,s=((e==null?void 0:e.salary_base)||0)/30*a;return n(s+((e==null?void 0:e.transport_allowance)||0)+_t(e,"overtime")+o.earnings)}function vt(e){const o=Lt(e),a=Vt(e);return n(((e==null?void 0:e.deduction_health)||0)+((e==null?void 0:e.deduction_pension)||0)+((e==null?void 0:e.deduction_other)||0)+o.total+a.deductions)}function Oo(e,o,a,s=""){const r=(e||[]).filter(d=>d.active!==!1),t=r.find(d=>d.concept===o&&d.employee_id===a);if(t)return t;const i=s?r.find(d=>d.concept===o&&d.group_id===s&&!d.employee_id):null;return i||r.find(d=>d.concept===o&&!d.employee_id&&!d.group_id)||null}function aa(e,o,a,s=""){const r=(e||[]).filter(i=>i.active!==!1&&i.concept===o),t=[];for(const i of["debit","credit"]){const d=r.filter(h=>h.side===i);if(!d.length)continue;const l=d.find(h=>h.employee_id===a);if(l){t.push(l);continue}const b=s?d.find(h=>h.group_id===s&&!h.employee_id):null;if(b){t.push(b);continue}const _=d.find(h=>!h.employee_id&&!h.group_id);_&&t.push(_)}if(!t.length){let i="";if(o==="prima_servicios"?i="prima":o==="cesantias_pagadas"?i="cesantias":o==="intereses_cesantias"?i="intereses_ces":o==="vacaciones_disfrutadas"&&(i="vacaciones"),i){const d=aa(e,i,a,s).find(l=>l.side==="credit");d&&t.push({...d,concept:o,side:"debit"})}}return t}function za(e,o,a,s){const r=o.employee_id||"";switch(e){case"net_pay":case"cesantias":case"cesantias_pagadas":case"intereses_ces":case"intereses_cesantias":case"prima":case"prima_servicios":case"vacaciones":case"vacaciones_disfrutadas":return r;case"deduction_health":case"employer_health":return a.tercero_salud_id||"";case"deduction_pension":case"employer_pension":case"solidarity_fund":return a.tercero_pension_id||"";case"employer_arl":return a.tercero_arl_id||"";case"caja_comp":return a.tercero_caja_id||"";case"sena":return s.tercero_sena_id||"";case"icbf":return s.tercero_icbf_id||"";default:return r}}function lo(e,o,a){var r,t;const s=((t=(r=a.expand)==null?void 0:r.employee_id)==null?void 0:t.doc_number)||a.employee_id||"";return e==="net_pay"?`NOM-${o}-EMP-${s}`:""}async function co(e,o,a){var y,f,A;const s=[],r={},t=a.company_rules||{},i=(e.date_from||e.date_to||"").slice(0,7).replace("-",""),d=String(e.name||"").trim(),l=d.toLowerCase().startsWith("nómina")||d.toLowerCase().startsWith("nomina")?d:`Nómina ${d}`;for(const x of o){const p=Ue(a,x.employee_id),T=_t(x,"dotaciones");for(const g of Ca){if(g.key==="dotaciones")continue;let N=_t(x,g.key);if(g.key==="net_pay"&&T>0&&(N=Math.max(0,n(N-T))),N<=0)continue;const v=aa(a.mappings,g.key,x.employee_id,p.group_id||"");if(!v.length){s.push({employee:((f=(y=x.expand)==null?void 0:y.employee_id)==null?void 0:f.name)||"Empleado",concept:g.label});continue}const I=za(g.key,x,p,t),L=lo(g.key,i,x);for(const k of v){const m=k.side==="credit"?"credit":"debit",D=`${k.account_id}__${m}__${I}`;r[D]||(r[D]={account_id:k.account_id,third_party_id:I||void 0,cross_doc_ref:L||void 0,debit:0,credit:0,description:`${l} - ${g.label}`}),m==="debit"?r[D].debit=n(r[D].debit+N):r[D].credit=n(r[D].credit+N)}}}if(s.length){const x=s.slice(0,3).map(p=>`${p.employee}: ${p.concept}`).join(" | ");throw new Error(`Faltan mapeos contables para algunos conceptos de nómina. ${x}`)}const b=Object.values(r).filter(x=>x.debit>0||x.credit>0),_=n(b.reduce((x,p)=>x+(p.debit||0),0)),h=n(b.reduce((x,p)=>x+(p.credit||0),0)),w=n(_-h);if(Math.abs(w)>.01){const x=a.adjustment_account_id||a.balancing_account_id;if(!x)throw new Error(`La nómina no está cuadrada (D ${fmt(_)} / C ${fmt(h)}). Configura la cuenta de ajuste contable en el engranaje de Nómina.`);const p=((A=o.find(T=>!!T.employee_id))==null?void 0:A.employee_id)||"";b.push({account_id:x,third_party_id:p||void 0,cross_doc_ref:`NOM-${i}`,debit:w<0?Math.abs(w):0,credit:w>0?Math.abs(w):0,description:`Ajuste de cuadre nómina ${e.name}`})}return b}const pa=new Map;async function po(e){if(pa.has(e))return await pa.get(e);const o=(async()=>{var y,f,A;const a=await pb.get("payroll_periods",e);if(a.tx_id&&(Array.isArray(a.tx_id)?a.tx_id.length>0:a.tx_id))return a.tx_id;const s=await pb.listAll("payroll_lines",{filter:`period_id="${pb.escapeFilterValue(e)}"`,expand:"employee_id"});if(!s.length)throw new Error("El período no tiene liquidaciones para contabilizar.");const r=await API.getTxTypes(),t=r.find(x=>x.code==="NM")||r.find(x=>(x.name||"").toLowerCase().includes("nomina"));if(!t)throw new Error("No existe tipo de transacción activo para Nómina (código NM).");const{config:i}=await Ye();if(!i.mappings.length)throw new Error("Primero configura los mapeos contables de nómina (botón de engranaje).");const d=String(a.name||"").trim(),l=d.toLowerCase().startsWith("nómina")||d.toLowerCase().startsWith("nomina")?d:`Nómina ${d}`,b=await pb.listAll("transactions",{filter:`tx_type_id="${t.id}" && description ~ "${pb.escapeFilterValue(l)}" && status="active"`}).catch(()=>[]);if(b.length>0)return console.warn(`[NÓMINA] Ya existen ${b.length} transacciones NM activas para ${l}. Se vincularán sin duplicar.`),b.map(x=>x.id);const _={};s.forEach(x=>{const p=x.employee_id;p&&(_[p]||(_[p]=[]),_[p].push(x))});const h=[];for(const x of Object.keys(_)){const p=_[x],T=await co(a,p,i);if(!T.length)continue;const g=[...new Set(T.map(k=>k.account_id).filter(Boolean))],N=await pb.listAll("accounts",{filter:g.map(k=>`id="${pb.escapeFilterValue(k)}"`).join("||")}).catch(()=>[]),v={};N.forEach(k=>{v[k.id]=k});const I=((A=(f=(y=p[0])==null?void 0:y.expand)==null?void 0:f.employee_id)==null?void 0:A.name)||"Empleado",L=[];if(T.forEach(k=>{const m=v[k.account_id];m&&(m.requires_third_party&&!k.third_party_id&&L.push(`Cuenta ${m.code} - ${m.name}: requiere tercero pero no está asignado.`),m.maneja_cruce&&!k.cross_doc_ref&&L.push(`Cuenta ${m.code} - ${m.name}: requiere cruce pero no tiene referencia.`))}),L.length)throw new Error(`Errores de validación contable para el empleado ${I}:
${L.slice(0,5).join(`
`)}`);h.push({employeeName:I,empId:x,txLines:T})}const w=[];for(const x of h){const p=`${a.id}-${x.empId}`,T=await pb.listAll("transactions",{filter:`cross_type="payroll_period" && cross_number="${pb.escapeFilterValue(p)}" && status="active"`,limit:1}).catch(()=>[]);if(T.length>0){w.push(T[0].id);continue}const g=await API.createTransaction({tx_type_id:t.id,date:a.date_to||todayStr(),description:`${l} - ${x.employeeName}`,third_party_id:x.empId||void 0,branch_id:a.branch_id||null,cross_enabled:!0,cross_type:"payroll_period",cross_number:p,idempotency_key:`idemp_nom_${a.id}_${x.empId}`},x.txLines);w.push(g.id)}return w})();pa.set(e,o);try{return await o}finally{pa.delete(e)}}async function mo(e=[]){var o,a,s,r,t,i,d,l;try{const[{row:b,config:_},h,w]=await Promise.all([Ye(),pb.listAll("accounts",{filter:"active=true",sort:"code"}),pb.listAll("third_parties",{filter:"active=true",sort:"name"})]);if(!h.length)return showToast("No hay cuentas activas para mapear.","warning");const y={rowId:(b==null?void 0:b.id)||"",config:zt(_)},f=`<option value="">Selecciona cuenta...</option>${h.map(k=>`<option value="${esc(k.id)}">${esc(k.code)} - ${esc(k.name)}</option>`).join("")}`,A=`<option value="">Selecciona categoría...</option>${Object.keys(xa).map(k=>`<option value="${esc(k)}">${esc(xa[k])}</option>`).join("")}`,x=()=>`<option value="">Selecciona grupo...</option>${(y.config.employee_groups||[]).map(k=>`<option value="${esc(k.id)}">${esc(k.name)}</option>`).join("")}`;openModal("Configuración Contable de Nómina",`
      <div class="space-y-4">
        <div class="rounded-xl p-3 text-sm" style="background:#F8FAFC;border:1px solid #E2E8F0;color:#334155">
          Configura mapeos contables por grupo para reutilizar reglas contables en grandes volúmenes de empleados.
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div class="form-group">
            <label class="form-label">Jornada laboral semanal (Ley 2101/2021)</label>
            <select id="nom-weekly-hours" class="form-input">
              <option value="48" ${(y.config.company_rules.weekly_hours||44)===48?"selected":""}>48 h/sem (antes Jul 2023)</option>
              <option value="47" ${(y.config.company_rules.weekly_hours||44)===47?"selected":""}>47 h/sem (Jul 2023 – Jun 2024)</option>
              <option value="46" ${(y.config.company_rules.weekly_hours||44)===46?"selected":""}>46 h/sem (Jul 2024 – Jun 2025)</option>
              <option value="44" ${(y.config.company_rules.weekly_hours||44)===44?"selected":""}>44 h/sem (Jul 2025 – Jun 2026)</option>
              <option value="42" ${(y.config.company_rules.weekly_hours||44)===42?"selected":""}>42 h/sem (desde Jul 2026)</option>
            </select>
            <p class="text-xs mt-1" style="color:#6B7280">Define el valor hora base.</p>
          </div>
          <div class="form-group">
            <label class="form-label">Frecuencia de Pago de Nómina *</label>
            <select id="nom-period-type" class="form-input">
              <option value="MENSUAL" ${(y.config.company_rules.period_type||"MENSUAL")==="MENSUAL"?"selected":""}>Mensual (30 días)</option>
              <option value="QUINCENAL" ${(y.config.company_rules.period_type||"MENSUAL")==="QUINCENAL"?"selected":""}>Quincenal (15 días)</option>
              <option value="CATORCENA" ${(y.config.company_rules.period_type||"MENSUAL")==="CATORCENA"?"selected":""}>Catorcenal (14 días)</option>
              <option value="SEMANAL" ${(y.config.company_rules.period_type||"MENSUAL")==="SEMANAL"?"selected":""}>Semanal (7 días)</option>
              <option value="JORNAL" ${(y.config.company_rules.period_type||"MENSUAL")==="JORNAL"?"selected":""}>Jornal (Diario)</option>
            </select>
            <p class="text-xs mt-1" style="color:#6B7280">Determina el cálculo de períodos.</p>
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta de Contrapartida *</label>
            <select id="nom-balancing-account" class="form-input">${f}</select>
            <p class="text-xs mt-1" style="color:#6B7280">Salarios por pagar (Neto).</p>
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta de Ajuste (Diferencias) *</label>
            <select id="nom-adjustment-account" class="form-input">${f}</select>
            <p class="text-xs mt-1" style="color:#6B7280">Cuenta para cuadrar diferencias.</p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="form-group">
            <label class="form-label">Tercero SENA</label>
            <div class="relative">
              <input id="nom-tercero-sena-search" class="form-input" autocomplete="off" placeholder="Buscar tercero por documento o nombre">
              <input id="nom-tercero-sena" type="hidden" value="${esc(y.config.company_rules.tercero_sena_id||"")}">
              <div id="nom-tercero-sena-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Tercero ICBF</label>
            <div class="relative">
              <input id="nom-tercero-icbf-search" class="form-input" autocomplete="off" placeholder="Buscar tercero por documento o nombre">
              <input id="nom-tercero-icbf" type="hidden" value="${esc(y.config.company_rules.tercero_icbf_id||"")}">
              <div id="nom-tercero-icbf-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-5 gap-3">
          <div class="form-group">
            <label class="form-label">SMMLV vigente</label>
            <input id="nom-smmlv" class="form-input" type="number" min="1" step="1" value="${esc(String(y.config.company_rules.smmlv||1423500))}">
          </div>
          <div class="form-group">
            <label class="form-label">Valor UVT (2026)</label>
            <input id="nom-uvt-value" class="form-input" type="number" min="1" step="1" value="${esc(String(y.config.company_rules.uvt_value||52374))}">
          </div>
          <div class="form-group">
            <label class="form-label">Auxilio de transporte</label>
            <input id="nom-transport-allowance" class="form-input" type="number" min="0" step="1" value="${esc(String(y.config.company_rules.transport_allowance||162e3))}">
          </div>
          <div class="form-group">
            <label class="form-label">Umbral fondo solidaridad (SMMLV)</label>
            <input id="nom-sol-threshold" class="form-input" type="number" min="0" step="0.01" value="${esc(String(y.config.company_rules.solidarity_threshold_smmlv||3))}">
          </div>
          <div class="form-group">
            <label class="form-label">Tarifa fondo solidaridad (%)</label>
            <input id="nom-sol-rate" class="form-input" type="number" min="0" step="0.01" value="${esc(String((y.config.company_rules.solidarity_rate||.01)*100))}">
          </div>
        </div>
        <div class="flex items-center gap-2 mt-2">
          <label class="inline-flex items-center gap-2 text-sm" style="color:#334155">
            <input id="nom-exempt-sena-icbf" type="checkbox" ${y.config.company_rules.exempt_sena_icbf?"checked":""}>
            Empresa exenta de parafiscales SENA e ICBF
          </label>
        </div>

        <div class="rounded-xl p-3" style="border:1px solid #E5E7EB;background:#FFFFFF">
          <p class="font-semibold mb-2" style="color:#0D2137">Grupos de Empleados</p>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
            <input id="nom-group-name" class="form-input md:col-span-3" placeholder="Ej: Administrativos, Comerciales, Producción">
            <button class="btn btn-primary" id="btn-add-group"><i class="fas fa-plus"></i> Crear Grupo</button>
          </div>
          <div class="overflow-x-auto">
            <table class="data-table text-sm">
              <thead><tr><th>Grupo</th><th></th></tr></thead>
              <tbody id="nom-groups-body"></tbody>
            </table>
          </div>
        </div>

        <div class="rounded-xl p-3" style="border:1px solid #E5E7EB;background:#FFFFFF">
          <p class="font-semibold mb-2" style="color:#0D2137">Nuevo mapeo contable</p>
          <div class="grid grid-cols-1 md:grid-cols-6 gap-2">
            <select id="nom-map-group" class="form-input">${x()}</select>
            <select id="nom-map-category" class="form-input">${A}</select>
            <select id="nom-map-concept" class="form-input"><option value="">Selecciona concepto...</option></select>
            <select id="nom-map-account-debit" class="form-input">${f}</select>
            <select id="nom-map-account-credit" class="form-input">${f}</select>
            <button class="btn btn-primary" id="btn-add-map"><i class="fas fa-plus"></i> Agregar</button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="data-table text-sm">
            <thead><tr><th>Grupo</th><th>Categoría</th><th>Concepto</th><th>Cuenta Débito</th><th>Cuenta Crédito</th><th></th></tr></thead>
            <tbody id="nom-map-body"></tbody>
          </table>
        </div>
      </div>`,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button><button class="btn btn-primary" id="btn-save-nom-config">Guardar Configuración</button>',!0);const p={};h.forEach(k=>{p[k.id]=k});const T=()=>{const k={};return(y.config.employee_groups||[]).forEach(m=>{k[m.id]=m}),k};$("#nom-balancing-account")&&($("#nom-balancing-account").value=y.config.balancing_account_id||""),$("#nom-adjustment-account")&&($("#nom-adjustment-account").value=y.config.adjustment_account_id||""),jt({terceros:w,hiddenId:"nom-tercero-sena",inputId:"nom-tercero-sena-search",resultsId:"nom-tercero-sena-results"}),jt({terceros:w,hiddenId:"nom-tercero-icbf",inputId:"nom-tercero-icbf-search",resultsId:"nom-tercero-icbf-results"});const g=()=>{const k=$("#nom-map-group"),m=k?k.value:"";if(k){const D=(y.config.employee_groups||[]).map(S=>`<option value="${esc(S.id)}">${esc(S.name)}</option>`).join("");k.innerHTML=`<option value="">Selecciona grupo...</option>${D}`,m&&(y.config.employee_groups||[]).some(S=>S.id===m)&&(k.value=m)}},N=()=>{const k=getSelectVal("nom-map-category"),m=$("#nom-map-concept");if(!m)return;const D=k?so(k).map(S=>`<option value="${esc(S.key)}">${esc(S.label)}</option>`).join(""):"";m.innerHTML=`<option value="">Selecciona concepto...</option>${D}`},v=()=>{const k=getSelectVal("nom-map-concept"),m=$("#nom-map-account-debit"),D=$("#nom-map-account-credit");if(!k){m&&(m.disabled=!0,m.value=""),D&&(D.disabled=!0,D.value="");return}const S=Qt(k),O=Array.isArray(S.allowed_sides)?S.allowed_sides:["debit"];if(m){const C=O.includes("debit");m.disabled=!C,C||(m.value="")}if(D){const C=O.includes("credit");D.disabled=!C,C||(D.value="")}},I=()=>{const k=$("#nom-groups-body");if(!k)return;const m=y.config.employee_groups||[];k.innerHTML=m.length?m.map(D=>`<tr><td>${esc(D.name)}</td><td class="text-right"><button class="btn btn-outline btn-sm btn-del-group" data-id="${esc(D.id)}"><i class="fas fa-trash"></i></button></td></tr>`).join(""):'<tr><td colspan="2" class="text-center py-6" style="color:#9CA3AF">Sin grupos definidos.</td></tr>',g()},L=()=>{const k=$("#nom-map-body");if(!k)return;const m=T(),D={};(y.config.mappings||[]).forEach(O=>{if(O.employee_id)return;const C=O.group_id||"",R=`${C}__${O.concept}`;D[R]||(D[R]={group_id:C,concept:O.concept,debit_account_id:"",credit_account_id:""}),O.side==="credit"?D[R].credit_account_id=O.account_id||"":D[R].debit_account_id=O.account_id||""});const S=Object.values(D).filter(O=>{const C=getSelectVal("nom-map-group")||"";return C?(O.group_id||"")===C:!0}).sort((O,C)=>{var j,q,J,G;const R=((j=m[O.group_id])==null?void 0:j.name)||"",B=((q=m[C.group_id])==null?void 0:q.name)||"";return R!==B?R.localeCompare(B):(((J=rt[O.concept])==null?void 0:J.label)||O.concept).localeCompare(((G=rt[C.concept])==null?void 0:G.label)||C.concept)});k.innerHTML=S.length?S.map(O=>{var J,G;const C=O.group_id?((J=m[O.group_id])==null?void 0:J.name)||"Grupo no encontrado":"Sin grupo",R=((G=rt[O.concept])==null?void 0:G.label)||O.concept,B=oo(Qt(O.concept).category),j=p[O.debit_account_id]?`${p[O.debit_account_id].code} - ${p[O.debit_account_id].name}`:"—",q=p[O.credit_account_id]?`${p[O.credit_account_id].code} - ${p[O.credit_account_id].name}`:"—";return`<tr>
            <td>${esc(C)}</td>
            <td>${esc(B)}</td>
            <td>${esc(R)}</td>
            <td>${esc(j)}</td>
            <td>${esc(q)}</td>
            <td class="text-right"><button class="btn btn-outline btn-sm btn-del-map" data-group="${esc(O.group_id||"")}" data-concept="${esc(O.concept)}"><i class="fas fa-trash"></i></button></td>
          </tr>`}).join(""):'<tr><td colspan="6" class="text-center py-6" style="color:#9CA3AF">Sin mapeos configurados para el grupo seleccionado.</td></tr>'};I(),L(),(o=$("#btn-add-group"))==null||o.addEventListener("click",()=>{const k=(getInputVal("nom-group-name")||"").trim();if(!k)return showToast("Ingresa un nombre para el grupo.","warning");if((y.config.employee_groups||[]).some(D=>(D.name||"").toLowerCase()===k.toLowerCase()))return showToast("Ya existe un grupo con ese nombre.","info");y.config.employee_groups.push({id:`g-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,name:k,active:!0}),setInputVal("nom-group-name",""),I(),L()}),(a=$("#nom-groups-body"))==null||a.addEventListener("click",k=>{var S,O;const m=(O=(S=k.target)==null?void 0:S.closest)==null?void 0:O.call(S,".btn-del-group");if(!m)return;const D=m.getAttribute("data-id")||"";y.config.employee_groups=(y.config.employee_groups||[]).filter(C=>C.id!==D),y.config.mappings=(y.config.mappings||[]).filter(C=>C.group_id!==D),y.config.employee_rules=(y.config.employee_rules||[]).map(C=>C.group_id===D?{...C,group_id:""}:C),I(),L()}),(s=$("#btn-add-map"))==null||s.addEventListener("click",()=>{const k=getSelectVal("nom-map-group"),m=getSelectVal("nom-map-category"),D=getSelectVal("nom-map-concept"),S=getSelectVal("nom-map-account-debit"),O=getSelectVal("nom-map-account-credit");if(!k)return showToast("Selecciona un grupo para el mapeo contable.","warning");if(!m)return showToast("Selecciona una categoría.","warning");if(!D)return showToast("Selecciona un concepto.","warning");const C=Qt(D),R=Array.isArray(C.allowed_sides)?C.allowed_sides:["debit"];if(C.category!==m)return showToast("El concepto no pertenece a la categoría seleccionada.","warning");if(R.includes("debit")&&!S)return showToast("Este concepto requiere cuenta débito.","warning");if(R.includes("credit")&&!O)return showToast("Este concepto requiere cuenta crédito.","warning");const B=(j,q)=>{const J=(y.config.mappings||[]).find(G=>G.concept===D&&(G.group_id||"")===(k||"")&&!G.employee_id&&G.side===j);if(J){J.account_id=q,J.active=!0;return}y.config.mappings.push({id:`m-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,employee_id:"",group_id:k||"",concept:D,side:j,account_id:q,active:!0})};y.config.mappings=(y.config.mappings||[]).filter(j=>j.employee_id||j.concept!==D||(j.group_id||"")!==(k||"")?!0:R.includes(j.side==="credit"?"credit":"debit")),R.includes("debit")&&B("debit",S),R.includes("credit")&&B("credit",O),L(),showToast("Mapeo actualizado","success")}),(r=$("#nom-map-group"))==null||r.addEventListener("change",()=>{L()}),(t=$("#nom-map-category"))==null||t.addEventListener("change",()=>{N(),v()}),(i=$("#nom-map-concept"))==null||i.addEventListener("change",v),g(),N(),v(),(d=$("#nom-map-body"))==null||d.addEventListener("click",k=>{var O,C;const m=(C=(O=k.target)==null?void 0:O.closest)==null?void 0:C.call(O,".btn-del-map");if(!m)return;const D=m.getAttribute("data-concept")||"",S=m.getAttribute("data-group")||"";y.config.mappings=(y.config.mappings||[]).filter(R=>R.employee_id||R.concept!==D?!0:(R.group_id||"")!==S),L()}),(l=$("#btn-save-nom-config"))==null||l.addEventListener("click",async()=>{var k;try{y.config.balancing_account_id=getSelectVal("nom-balancing-account")||"",y.config.adjustment_account_id=getSelectVal("nom-adjustment-account")||"",y.config.company_rules={smmlv:Math.max(1,parseNum(getInputVal("nom-smmlv"))||1423500),uvt_value:Math.max(1,parseNum(getInputVal("nom-uvt-value"))||52374),transport_allowance:Math.max(0,parseNum(getInputVal("nom-transport-allowance"))||162e3),solidarity_threshold_smmlv:Math.max(0,parseNum(getInputVal("nom-sol-threshold"))||3),solidarity_rate:Math.max(0,(parseNum(getInputVal("nom-sol-rate"))||1)/100),exempt_sena_icbf:!!((k=$("#nom-exempt-sena-icbf"))!=null&&k.checked),weekly_hours:[42,44,46,47,48].includes(Number(getInputVal("nom-weekly-hours")))?Number(getInputVal("nom-weekly-hours")):44,tercero_sena_id:getSelectVal("nom-tercero-sena")||"",tercero_icbf_id:getSelectVal("nom-tercero-icbf")||"",period_type:getSelectVal("nom-period-type")||"MENSUAL"},await ta(y.config,y.rowId),closeModal(),showToast("Configuración de nómina guardada","success")}catch(m){showToast(m.message||"No se pudo guardar la configuración","error")}})}catch(b){showToast(b.message||"No se pudo abrir la configuración de nómina","error")}}async function uo(e=[],o=null){var a,s,r,t,i;try{const[{row:d,config:l},b]=await Promise.all([Ye(),pb.listAll("third_parties",{filter:"active=true",sort:"name"})]),_={rowId:(d==null?void 0:d.id)||"",config:zt(l),editingEmployeeId:""},h=`<option value="">Selecciona empleado...</option>${e.map(g=>`<option value="${esc(g.id)}">${esc(g.doc_number||"")} - ${esc(g.name)}</option>`).join("")}`,w=`<option value="">Sin grupo</option>${(_.config.employee_groups||[]).map(g=>`<option value="${esc(g.id)}">${esc(g.name)}</option>`).join("")}`,y={};(_.config.employee_groups||[]).forEach(g=>{y[g.id]=g.name});const f=g=>`Nivel ${g} (${n((st[g]||st[1])*100)}%)`;openModal("Parámetros por Empleado — Nómina",`
      <div class="space-y-4">
        <div class="rounded-xl p-3 text-sm" style="background:#F8FAFC;border:1px solid #E2E8F0;color:#334155">
          Asigna un grupo/tipo para mapeo contable y define aquí los parámetros operativos individuales por empleado.
        </div>

        <div id="nom-emp-rules-summary"></div>

        <div class="rounded-xl p-3" style="border:1px solid #E5E7EB;background:#FFFFFF">
          <p class="font-semibold mb-2" style="color:#0D2137">Editar parámetro de empleado</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="form-group">
              <label class="form-label">Empleado</label>
              <select id="nom-emp-rule-employee" class="form-input">${h}</select>
            </div>
            <div class="form-group">
              <label class="form-label">Tipo / Grupo</label>
              <select id="nom-emp-rule-group" class="form-input">${w}</select>
            </div>
            <div class="form-group">
              <label class="form-label">Salario básico mensual</label>
              <input id="nom-emp-rule-salary" class="form-input" type="number" min="0" step="1" value="0">
            </div>
            <div class="form-group">
              <label class="form-label">Categoría ARL</label>
              <select id="nom-emp-rule-arl" class="form-input">
                <option value="1">ARL nivel 1 (0.522%)</option>
                <option value="2">ARL nivel 2 (1.044%)</option>
                <option value="3">ARL nivel 3 (2.436%)</option>
                <option value="4">ARL nivel 4 (4.350%)</option>
                <option value="5">ARL nivel 5 (6.960%)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="inline-flex items-center gap-2 text-sm mt-8" style="color:#334155"><input id="nom-emp-rule-pensioner" type="checkbox"> Es pensionado</label>
              <label class="inline-flex items-center gap-2 text-sm mt-3" style="color:#334155"><input id="nom-emp-rule-transport" type="checkbox" checked> Aplica auxilio transporte</label>
            </div>
            <div class="form-group">
              <label class="inline-flex items-center gap-2 text-sm" style="color:#334155"><input id="nom-emp-rule-solidarity" type="checkbox"> Aporta Fondo de Solidaridad Pensional</label>
              <label class="inline-flex items-center gap-2 text-sm mt-3" style="color:#334155"><input id="nom-emp-rule-withholding" type="checkbox"> Aplica Retención en la Fuente (Art. 383 E.T.)</label>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 pt-3" style="border-top:1px solid #E5E7EB">
            <p class="md:col-span-2 text-xs font-semibold" style="color:#6B7280">TERCEROS ENTIDADES (para contabilización automática)</p>
            <div class="form-group">
              <label class="form-label">EPS (Salud)</label>
              <div class="relative">
                <input id="nom-emp-rule-tercero-salud-search" class="form-input" autocomplete="off" placeholder="Buscar tercero...">
                <input id="nom-emp-rule-tercero-salud" type="hidden" value="">
                <div id="nom-emp-rule-tercero-salud-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">AFP (Pensión)</label>
              <div class="relative">
                <input id="nom-emp-rule-tercero-pension-search" class="form-input" autocomplete="off" placeholder="Buscar tercero...">
                <input id="nom-emp-rule-tercero-pension" type="hidden" value="">
                <div id="nom-emp-rule-tercero-pension-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">ARL</label>
              <div class="relative">
                <input id="nom-emp-rule-tercero-arl-search" class="form-input" autocomplete="off" placeholder="Buscar tercero...">
                <input id="nom-emp-rule-tercero-arl" type="hidden" value="">
                <div id="nom-emp-rule-tercero-arl-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Caja de Compensación</label>
              <div class="relative">
                <input id="nom-emp-rule-tercero-caja-search" class="form-input" autocomplete="off" placeholder="Buscar tercero...">
                <input id="nom-emp-rule-tercero-caja" type="hidden" value="">
                <div id="nom-emp-rule-tercero-caja-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mt-3 pt-3" style="border-top:1px solid #E5E7EB">
            <p class="md:col-span-4 text-xs font-semibold text-emerald-800"><i class="fas fa-building-columns mr-1"></i>DATOS BANCARIOS Y DISPERSIÓN DE NÓMINA (para nómina electrónica DIAN)</p>
            <datalist id="nom-emp-colombian-banks">
              <option value="Bancolombia">
              <option value="Banco de Bogotá">
              <option value="Davivienda">
              <option value="BBVA Colombia">
              <option value="Banco de Occidente">
              <option value="Nequi">
              <option value="Daviplata">
              <option value="Scotiabank Colpatria">
              <option value="Banco Popular">
              <option value="Banco AV Villas">
              <option value="Banco Caja Social">
              <option value="Banco Agrario de Colombia">
              <option value="Banco Falabella">
              <option value="Banco Pichincha">
              <option value="Lulo Bank">
              <option value="Dale!">
              <option value="Nubank">
            </datalist>
            <div class="form-group">
              <label class="form-label">Entidad Bancaria</label>
              <input id="nom-emp-bank-name" list="nom-emp-colombian-banks" class="form-input" placeholder="Ej: Bancolombia">
            </div>
            <div class="form-group">
              <label class="form-label">Tipo de Cuenta</label>
              <select id="nom-emp-bank-account-type" class="form-input">
                <option value="Ahorros">Ahorros</option>
                <option value="Corriente">Corriente</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Número de Cuenta</label>
              <input id="nom-emp-bank-account" type="text" class="form-input font-mono" placeholder="Ej: 123456789">
            </div>
            <div class="form-group">
              <label class="form-label">Método de Pago DIAN</label>
              <select id="nom-emp-payment-method" class="form-input">
                <option value="30">30 - Transferencia Débito ACH</option>
                <option value="47">47 - Transferencia Mismo Banco</option>
                <option value="10">10 - Efectivo</option>
                <option value="42">42 - Consignación Bancaria</option>
              </select>
            </div>
          </div>

          <div class="mt-3 pt-3" style="border-top:1px solid #E5E7EB">
            <p class="text-xs font-semibold text-amber-800 mb-2"><i class="fas fa-id-badge mr-1"></i>PERFIL LABORAL Y ROLES OPERATIVOS (habilita al empleado en Comisiones, Ventas, POS, Despachos o Spa)</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
              <div class="form-group mb-0">
                <label class="form-label">Cargo / Título</label>
                <input id="nom-emp-job-title" type="text" class="form-input" placeholder="Ej: Asesor Comercial, Auxiliar Contable...">
              </div>
              <div class="md:col-span-2">
                <label class="form-label mb-1.5">Roles Operativos Habilitados</label>
                <div class="flex flex-wrap gap-2" id="nom-emp-roles-wrap">
                  ${Po.map(g=>`
                    <label class="inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer select-none transition-all min-h-[40px]"
                      style="border-color:#CBD5E1;background:#FFFFFF;color:#475569">
                      <input type="checkbox" class="nom-emp-role-cb" value="${esc(g.id)}" style="accent-color:#D97706;width:15px;height:15px">
                      <i class="fas ${g.icon}"></i>
                      <span>${esc(g.label)}</span>
                    </label>`).join("")}
                </div>
              </div>
            </div>
          </div>

          <div class="mt-3 flex gap-2">
            <button class="btn btn-primary" id="btn-nom-emp-rule-upsert"><i class="fas fa-floppy-disk"></i> Guardar en Lista</button>
            <button class="btn btn-outline" id="btn-nom-emp-rule-clear">Limpiar</button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="data-table text-sm">
            <thead><tr><th>Empleado</th><th>Grupo</th><th>Dispersión / Banco</th><th>Estado</th><th>Salario básico</th><th>ARL</th><th>Pensionado</th><th>Aux. Transp</th><th>Solidaridad</th><th>Retefuente</th><th></th></tr></thead>
            <tbody id="nom-emp-rules-body"></tbody>
          </table>
        </div>
      </div>`,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button><button class="btn btn-primary" id="btn-save-nom-employee-rules">Guardar Cambios</button>',!0);const A=()=>{_.editingEmployeeId="",setInputVal("nom-emp-rule-employee",""),setInputVal("nom-emp-rule-group",""),setInputVal("nom-emp-rule-salary","0"),setInputVal("nom-emp-rule-arl","1"),$("#nom-emp-rule-pensioner")&&($("#nom-emp-rule-pensioner").checked=!1),$("#nom-emp-rule-transport")&&($("#nom-emp-rule-transport").checked=!0),$("#nom-emp-rule-solidarity")&&($("#nom-emp-rule-solidarity").checked=!1),$("#nom-emp-rule-withholding")&&($("#nom-emp-rule-withholding").checked=!1),setInputVal("nom-emp-rule-withholding-rate","0"),setInputVal("nom-emp-rule-tercero-salud",""),setInputVal("nom-emp-rule-tercero-pension",""),setInputVal("nom-emp-rule-tercero-arl",""),setInputVal("nom-emp-rule-tercero-caja",""),setInputVal("nom-emp-bank-name",""),setInputVal("nom-emp-bank-account",""),setInputVal("nom-emp-bank-account-type","Ahorros"),setInputVal("nom-emp-payment-method","30"),setInputVal("nom-emp-job-title",""),document.querySelectorAll(".nom-emp-role-cb").forEach(g=>{g.checked=!1;const N=g.closest("label");N&&(N.style.borderColor="#CBD5E1",N.style.background="#FFFFFF",N.style.color="#475569")}),x()},x=()=>{[["nom-emp-rule-tercero-salud","nom-emp-rule-tercero-salud-search"],["nom-emp-rule-tercero-pension","nom-emp-rule-tercero-pension-search"],["nom-emp-rule-tercero-arl","nom-emp-rule-tercero-arl-search"],["nom-emp-rule-tercero-caja","nom-emp-rule-tercero-caja-search"]].forEach(([N,v])=>{const I=document.getElementById(N),L=document.getElementById(v);if(!I||!L)return;const k=$a(b,I.value||"");L.value=k?Ea(k):""})},p=g=>{const N=Fa(_.config,g)||{},v=Ue(_.config,g);_.editingEmployeeId=g,setInputVal("nom-emp-rule-employee",g),setInputVal("nom-emp-rule-group",N.group_id||v.group_id||""),setInputVal("nom-emp-rule-salary",String(n((N.basic_salary??v.basic_salary)||0))),setInputVal("nom-emp-rule-arl",String(N.arl_risk_level??v.arl_risk_level??1)),$("#nom-emp-rule-pensioner")&&($("#nom-emp-rule-pensioner").checked=!!(N.is_pensioner??v.is_pensioner)),$("#nom-emp-rule-transport")&&($("#nom-emp-rule-transport").checked=!!(N.apply_transport_allowance??v.apply_transport_allowance??!0)),$("#nom-emp-rule-solidarity")&&($("#nom-emp-rule-solidarity").checked=!!(N.apply_solidarity_fund??v.apply_solidarity_fund)),$("#nom-emp-rule-withholding")&&($("#nom-emp-rule-withholding").checked=!!(N.apply_withholding_tax??v.apply_withholding_tax)),setInputVal("nom-emp-rule-withholding-rate",String(n((N.withholding_rate??v.withholding_rate??0)*100))),$("#nom-emp-rule-tercero-salud")&&($("#nom-emp-rule-tercero-salud").value=N.tercero_salud_id||""),$("#nom-emp-rule-tercero-pension")&&($("#nom-emp-rule-tercero-pension").value=N.tercero_pension_id||""),$("#nom-emp-rule-tercero-arl")&&($("#nom-emp-rule-tercero-arl").value=N.tercero_arl_id||""),$("#nom-emp-rule-tercero-caja")&&($("#nom-emp-rule-tercero-caja").value=N.tercero_caja_id||""),x();const I=e.find(L=>L.id===g);if(I){setInputVal("nom-emp-bank-name",I.bank_name||""),setInputVal("nom-emp-bank-account",I.bank_account||""),setInputVal("nom-emp-bank-account-type",I.bank_account_type||"Ahorros"),setInputVal("nom-emp-payment-method",I.payment_method||(I.bank_account?"30":"10")),setInputVal("nom-emp-job-title",N.position||I.job_title||"");const L=ko(I);document.querySelectorAll(".nom-emp-role-cb").forEach(k=>{const m=L.includes(k.value);k.checked=m;const D=k.closest("label");D&&(D.style.borderColor=m?"#D97706":"#CBD5E1",D.style.background=m?"#FFFBEB":"#FFFFFF",D.style.color=m?"#92400E":"#475569")})}},T=()=>{const g=$("#nom-emp-rules-summary"),N=$("#nom-emp-rules-body");if(!N)return;const v=[...e].sort((L,k)=>(L.name||"").localeCompare(k.name||"")),I=v.filter(L=>!Ut(Ue(_.config,L.id)));g&&(g.innerHTML=I.length?`<div class="rounded-xl p-3 text-sm" style="background:#FEF2F2;border:1px solid #FECACA;color:#991B1B">
               <p class="font-semibold"><i class="fas fa-triangle-exclamation mr-1"></i>Parámetros incompletos: ${I.length} empleado(s)</p>
               <p class="mt-1">Pendientes de salario básico efectivo: ${esc(I.slice(0,8).map(L=>L.name).join(", "))}${I.length>8?"...":""}</p>
             </div>`:`<div class="rounded-xl p-3 text-sm" style="background:#F0FFF4;border:1px solid #BBF7D0;color:#166534">
               <p class="font-semibold"><i class="fas fa-circle-check mr-1"></i>Todos los empleados activos tienen parámetros completos para liquidación.</p>
             </div>`),N.innerHTML=v.length?v.map(L=>{const k=Ue(_.config,L.id),m=Fa(_.config,L.id),D=Ut(k),S=k.group_id?y[k.group_id]||"Grupo no encontrado":"Sin grupo",O=D?"":' style="background:#FFF7ED"',C=L.bank_account?`<span class="badge badge-green text-3xs font-mono"><i class="fas fa-building-columns mr-1"></i>${esc(L.bank_name||"Banco")} ${esc(L.bank_account)}</span>`:'<span class="badge text-3xs" style="background:#F3F4F6;color:#6B7280"><i class="fas fa-money-bill-wave mr-1"></i>Efectivo (10)</span>';return`<tr${O}>
            <td>
              <div class="font-medium">${esc(L.name||"Empleado")}</div>
              ${L.job_title?`<div class="text-[11px] text-slate-500">${esc(L.job_title)}</div>`:""}
              ${Mo(L)}
            </td>
            <td>${esc(S)}</td>
            <td>${C}</td>
            <td>${D?'<span class="badge badge-green">Completo</span>':'<span class="badge" style="background:#FEE2E2;color:#991B1B">Pendiente</span>'}</td>
            <td>${fmt(k.basic_salary||0)}</td>
            <td>${esc(f(k.arl_risk_level||1))}</td>
            <td>${k.is_pensioner?"Sí":"No"}</td>
            <td>${k.apply_transport_allowance?"Sí":"No"}</td>
            <td>${k.apply_solidarity_fund?"Sí":"No"}</td>
            <td>${k.apply_withholding_tax?`${n((k.withholding_rate||0)*100)}%`:"No"}</td>
            <td class="text-right">
              <div class="flex gap-1 justify-end">
                <button class="btn btn-outline btn-sm btn-edit-emp-rule" data-emp="${esc(L.id)}" title="Editar"><i class="fas fa-pen"></i></button>
                ${m?`<button class="btn btn-outline btn-sm btn-del-emp-rule" data-emp="${esc(L.id)}" title="Eliminar"><i class="fas fa-trash"></i></button>`:""}
              </div>
            </td>
          </tr>`}).join(""):'<tr><td colspan="11" class="text-center py-6" style="color:#9CA3AF">Sin empleados activos.</td></tr>'};T(),jt({terceros:b,hiddenId:"nom-emp-rule-tercero-salud",inputId:"nom-emp-rule-tercero-salud-search",resultsId:"nom-emp-rule-tercero-salud-results"}),jt({terceros:b,hiddenId:"nom-emp-rule-tercero-pension",inputId:"nom-emp-rule-tercero-pension-search",resultsId:"nom-emp-rule-tercero-pension-results"}),jt({terceros:b,hiddenId:"nom-emp-rule-tercero-arl",inputId:"nom-emp-rule-tercero-arl-search",resultsId:"nom-emp-rule-tercero-arl-results"}),jt({terceros:b,hiddenId:"nom-emp-rule-tercero-caja",inputId:"nom-emp-rule-tercero-caja-search",resultsId:"nom-emp-rule-tercero-caja-results"}),x(),document.querySelectorAll(".nom-emp-role-cb").forEach(g=>{g.addEventListener("change",()=>{const N=g.closest("label");N&&(N.style.borderColor=g.checked?"#D97706":"#CBD5E1",N.style.background=g.checked?"#FFFBEB":"#FFFFFF",N.style.color=g.checked?"#92400E":"#475569")})}),(a=$("#nom-emp-rule-employee"))==null||a.addEventListener("change",()=>{const g=getSelectVal("nom-emp-rule-employee");g&&p(g)}),(s=$("#btn-nom-emp-rule-upsert"))==null||s.addEventListener("click",async()=>{var O,C,R,B;const g=getSelectVal("nom-emp-rule-employee");if(!g)return showToast("Selecciona un empleado.","warning");const N=!!((O=$("#nom-emp-rule-withholding"))!=null&&O.checked),v=parseNum(getInputVal("nom-emp-rule-withholding-rate")),I={employee_id:g,group_id:getSelectVal("nom-emp-rule-group")||"",basic_salary:Math.max(0,parseNum(getInputVal("nom-emp-rule-salary"))||0),arl_risk_level:Math.max(1,Math.min(5,parseInt(getSelectVal("nom-emp-rule-arl")||"1",10)||1)),is_pensioner:!!((C=$("#nom-emp-rule-pensioner"))!=null&&C.checked),apply_transport_allowance:!!((R=$("#nom-emp-rule-transport"))!=null&&R.checked),apply_solidarity_fund:!!((B=$("#nom-emp-rule-solidarity"))!=null&&B.checked),apply_withholding_tax:N,withholding_rate:N?Math.max(0,v/100):0,tercero_salud_id:getSelectVal("nom-emp-rule-tercero-salud")||"",tercero_pension_id:getSelectVal("nom-emp-rule-tercero-pension")||"",tercero_arl_id:getSelectVal("nom-emp-rule-tercero-arl")||"",tercero_caja_id:getSelectVal("nom-emp-rule-tercero-caja")||"",position:(getInputVal("nom-emp-job-title")||"").trim()},L=(getInputVal("nom-emp-bank-name")||"").trim(),k=(getInputVal("nom-emp-bank-account")||"").trim(),m=getSelectVal("nom-emp-bank-account-type")||"Ahorros",D=getSelectVal("nom-emp-payment-method")||(k?"30":"10"),S=[];document.querySelectorAll(".nom-emp-role-cb:checked").forEach(j=>{S.push(j.value)});try{await pb.update("third_parties",g,{bank_name:L,bank_account:k,bank_account_type:m,payment_method:D,employee_roles:S,job_title:I.position,payroll_group:I.group_id});const j=e.find(q=>q.id===g);j&&(j.bank_name=L,j.bank_account=k,j.bank_account_type=m,j.payment_method=D,j.employee_roles=S,j.job_title=I.position,j.payroll_group=I.group_id)}catch(j){console.warn("No se pudieron actualizar los datos bancarios en third_parties:",j)}_.config.employee_rules=(_.config.employee_rules||[]).filter(j=>j.employee_id!==g),_.config.employee_rules.push(I),T(),showToast("Parámetro y datos bancarios de empleado actualizados","success")}),(r=$("#btn-nom-emp-rule-clear"))==null||r.addEventListener("click",()=>{A()}),(t=$("#nom-emp-rules-body"))==null||t.addEventListener("click",g=>{var L,k,m,D;const N=(k=(L=g.target)==null?void 0:L.closest)==null?void 0:k.call(L,".btn-edit-emp-rule");if(N){const S=N.getAttribute("data-emp")||"";S&&p(S);return}const v=(D=(m=g.target)==null?void 0:m.closest)==null?void 0:D.call(m,".btn-del-emp-rule");if(!v)return;const I=v.getAttribute("data-emp")||"";_.config.employee_rules=(_.config.employee_rules||[]).filter(S=>S.employee_id!==I),_.editingEmployeeId===I&&A(),T()}),(i=$("#btn-save-nom-employee-rules"))==null||i.addEventListener("click",async()=>{var g;try{await ta(_.config,_.rowId);const N=Array.isArray((g=_.config)==null?void 0:g.employee_rules)?_.config.employee_rules:[];await Promise.all(N.map(async v=>{if(v!=null&&v.employee_id)try{await pb.update("third_parties",v.employee_id,{job_title:String(v.position||"").trim(),payroll_group:String(v.group_id||"").trim()})}catch{}})),closeModal(),showToast("Parámetros por empleado guardados","success")}catch(N){showToast(N.message||"No se pudieron guardar los parámetros por empleado","error")}}),o&&setTimeout(()=>{const g=$("#nom-emp-rule-employee");g&&(g.value=o,g.dispatchEvent(new Event("change")))},100)}catch(d){showToast(d.message||"No se pudo abrir el panel de empleados de nómina","error")}}async function Lo(e){var o,a,s,r,t,i;try{const d=await pb.get("payroll_periods",e);if((d.status||"draft")!=="draft")return showToast("Solo se pueden liquidar periodos en estado Borrador.","warning");const{config:l}=await Ye(),b=await pb.listAll("third_parties",{filter:'type="EMPLEADO" && active=true',sort:"name"});if(!b.length)return showToast("No hay empleados activos para liquidar.","warning");const _=ua(d,((o=l.company_rules)==null?void 0:o.period_type)||"MENSUAL"),h=[];let w=0;const y=[];for(const B of b){const j=Ue(l,B.id),q=Aa(d,j,_);q.isEligible?h.push({emp:B,empRule:j,contractInfo:q}):(w++,y.push(`${B.name} (${j.start_date?"Inicio: "+j.start_date:"Contrato no vigente"})`))}if(!h.length){const B=y.slice(0,3).join(", ");return showToast(`Ningun empleado activo tiene contrato vigente en este periodo (${d.date_from||""} al ${d.date_to||""}). Omitidos: ${B}`,"warning")}const f=h.map(B=>B.emp).filter(B=>!Ut(Ue(l,B.id)));if(f.length){const B=f.slice(0,5).map(j=>j.name).join(", ");return showToast(`Configura el salario basico en Parametros por Empleado antes de liquidar. Pendientes: ${B}`,"warning")}showToast("Generando liquidaciones masivas...","info");const A=await pb.listAll("payroll_lines",{filter:`period_id="${pb.escapeFilterValue(e)}"`});for(const B of A)if(!h.some(q=>q.emp.id===B.employee_id))try{await pb.delete("payroll_lines",B.id)}catch{}const x=A.filter(B=>h.some(j=>j.emp.id===B.employee_id)),p={};x.forEach(B=>{p[B.employee_id]=B});const T=await pb.listAll("payroll_novelties",{filter:`period_id="${pb.escapeFilterValue(e)}"`}),g={};T.forEach(B=>{g[B.employee_id]||(g[B.employee_id]=[]),g[B.employee_id].push(B)});const N=(d.date_from||d.date_to||"").slice(0,7),v=await pb.listAll("payroll_periods",{filter:`date_from ~ "${N}" || date_to ~ "${N}"`}).catch(()=>[]),I=ka(d,v),L=v.filter(B=>B.id!==e).map(B=>B.id),k=new Map;if(L.length>0){const B=L.map(q=>`period_id="${pb.escapeFilterValue(q)}"`).join(" || "),j=await pb.listAll("payroll_lines",{filter:B}).catch(()=>[]);for(const q of j){let J=0;if(q.notes)try{const ne=JSON.parse(q.notes);J=Number(((a=ne==null?void 0:ne.payroll_meta)==null?void 0:a.ibc)||0)}catch{}if(!J){const ne=Number(q.deduction_health||0);if(ne>0)J=n(ne/.04);else{const ce=Number(q.salary_base||0),K=Number(q.days_worked!==void 0&&q.days_worked!==null&&!isNaN(Number(q.days_worked))?q.days_worked:30),c=Number(q.overtime||0);J=n(ce/30*K+c)}}const G=q.employee_id,re=k.get(G)||{previousIbc:0,previousFsp:0};re.previousIbc=n(re.previousIbc+J),re.previousFsp=n(re.previousFsp+Number(q.solidarity_fund||0)),k.set(G,re)}}const m=l.company_rules.smmlv||1423500,D=l.company_rules.uvt_value||52374,S=l.company_rules.transport_allowance||(m<=1423500?162e3:18e4);let O=0,C=0;for(const{emp:B,empRule:j,contractInfo:q}of h){const J=g[B.id]||[];let G=0,re=0,ne=0,ce=0,K=0,c=0,E=0,z=0,P=!1,F=!1,V="",X=0,Z=0,Y=0,H=0,ae=0,M=0,ee=0,se=0,le=0,u=0,Q=0,te=0,me=0,W=0,_e=0,fe=0,ye=0,U=0,de=0,xe=0,Ee=0,ke=0,Oe=0,Pe=0,Be=1,oe=0,ze=0,Se=0,Ie=0,Le=0,Je=0,Ae=0,Fe=0,We=0,Qe=0,ge=0,we=0,Ge=0,tt=0,ot="",ve="",$e=0,pe=0,Ne=0,ue=0;const he={hed:0,hen:0,rno:0,heddf:0,hendf:0,rdfd:0,hrndf:0};J.forEach(qe=>{const be=qe.type||"",De=Number(qe.qty||0),Te=Number(qe.amount||0),Pa=String(qe.note||qe.motivo||qe.description||"").toLowerCase();if(be==="RETIRO")F=!0,V=qe.date_from||"";else if(be==="INCAPACIDAD_ENFERMEDAD_GENERAL")Be=1,G+=De,re+=De;else if(be==="INCAPACIDAD_ACCIDENTE_TRABAJO")Be=3,G+=De,re+=De;else if(be==="INCAPACIDAD_ENFERMEDAD_PROFESION")Be=2,G+=De,re+=De;else if(be.startsWith("INCAPACIDAD"))G+=De,re+=De;else if(be==="LICENCIA_NO_REMUNERADA"||be==="PERMISO_NO_REMUNERADO"||be==="SUSPENSION")fe+=De,re+=De;else if(be==="HUELGA_LEGAL")tt+=De,re+=De,!ot&&qe.date_from&&(ot=qe.date_from),qe.date_to&&(ve=qe.date_to);else if(be==="VACACIONES"||be==="VACACIONES_RETIRO")ne+=De,re+=De,(be==="VACACIONES_RETIRO"||Pa.includes("retiro")||Pa.includes("cancelac")||Pa.includes("liquidacion definitiva"))&&(P=!0);else if(be==="VACACIONES_COMPENSADAS")Oe+=De||1,ke+=Te>0?Te:n((j.basic_salary||0)/30*(De||1));else if(be==="LICENCIA_MATERNIDAD"||be==="LICENCIA_PATERNIDAD")Pe+=De,ce+=De;else if(be==="LICENCIA_REMUNERADA"||be==="LICENCIA_LUTO"||be==="PERMISO_REMUNERADO")ce+=De;else if(be==="BONIFICACION"||be==="PRIMA_EXTRALGAL")K+=Te;else if(be==="COMISION")c+=Te;else if(be==="PRIMA_SERVICIOS")M+=Te;else if(be==="INTERESES_CESANTIAS")ee+=Te;else if(be==="CESANTIAS")se+=Te;else if(be==="DOTACION")le+=Te;else if(be==="AJUSTE_SALARIAL")z+=Te;else if(be==="TELETRABAJO")U+=Te||De;else if(be==="APOYO_SOSTENIMIENTO")de+=Te||De;else if(be==="BONO_ALIMENTACION")xe+=Te||De;else if(be==="VIATICO_SALARIAL")Ae+=Te||De;else if(be==="VIATICO_NO_SALARIAL")Fe+=Te||De;else if(be==="COMPENSACION_ORDINARIA")We+=Te||De;else if(be==="COMPENSACION_EXTRAORDINARIA")Qe+=Te||De;else if(be==="PAGO_TERCERO_DEVENGO")ge+=Te||De;else if(be==="BONIFICACION_RETIRO")we+=Te||De;else if(be==="INDEMNIZACION")Ee+=Te||De;else if(be==="REINTEGRO_DEVENGO")Ge+=Te||De;else if(be==="OTRO_INGRESO"||be==="REINTEGRO")E+=Te;else if(be==="PRESTAMO")X+=Te;else if(be==="ANTICIPO")Z+=Te;else if(be==="MULTA")Y+=Te;else if(be==="SANCION_PRIVADA")pe+=Te;else if(be==="SANCION_PUBLICA")Ne+=Te;else if(be==="EMBARGO")H+=Te;else if(be==="LIBRANZA")_e+=Te;else if(be==="SINDICATO")$e+=Te||De;else if(be==="PENSION_VOLUNTARIA")oe+=Te||De;else if(be==="AHORRO_AFC")ze+=Te||De;else if(be==="COOPERATIVA")Se+=Te||De;else if(be==="PLAN_COMPLEMENTARIO")Ie+=Te||De;else if(be==="EDUCACION")Le+=Te||De;else if(be==="PAGO_TERCERO")Je+=Te||De;else if(be==="REINTEGRO_DEDUCCION")ue+=Te||De;else if(be==="OTRA_DEDUCCION")ae+=Te;else if(be==="GASTOS_REPRESENTACION")u+=Te;else if(be==="AUX_NO_SALARIALES")Q+=Te;else if(be==="AUXILIO_RODAMIENTO")te+=Te;else if(be==="COMPENSATORIOS")me+=Te;else if(be==="AUXILIO_ALIMENTACION")W+=Te;else if(be==="RETENCION_PORCENTAJE")ye=Math.max(ye,De>0?De/100:Te>0?Te/100:0);else if(_a[be]){const To=_a[be];he[To]+=De}});let Re=q.effectiveBaseDays;if(F&&V&&d.date_from){const qe=j.start_date&&j.start_date>d.date_from?j.start_date:d.date_from,be=Dt(qe,V);Re=Math.min(_,Math.max(1,be))}const je=Math.max(0,Re-re),Me=j.basic_salary||0,Ze=n(Me/30*je),Ke=l.company_rules.weekly_hours||44,it=n(Me/(Ke*5));let at=0;const lt={};Ot.forEach(qe=>{const be=he[qe.key]||0,De=n(it*be*qe.factor);at=n(at+De),lt[qe.key]={hours:be,amount:De}});const Ce=j.is_integral_salary||String(j.salary_type||"").toUpperCase()==="INTEGRAL",Ve=j.subtipoTrabajador==="APRENDIZ",Xe=Me<=m*2&&!Ce&&!Ve&&j.apply_transport_allowance!==!1;let nt=0;const At=Math.max(0,je);Xe&&(nt=n(S/30*At));const bt=n(Me/30*ne),wt=n(Me/30*ce),Et=n(Me/30*G*.6667),xt=n(Ze+nt+at+bt+wt+Et+K+c+z+E+u+Q+te+me+W+M+ee+se+U+de+xe+Ee+ke+Ae+Fe+We+Qe+ge+we+Ge),Gt=P?0:bt,Jt=Math.min(Ze+at+Gt+wt+Et+c+z,m*25),Da=n(Ce?xt*.7:Jt),oa=n(Me/30*Math.max(0,Re-(re-fe))),Sa=Math.min(oa+at+Gt+wt+Et+c+z,m*25),mt=n(Ce?(xt+n(Me/30*fe))*.7:Sa),It=Ve?0:n(mt*.04),Ft=Ve||j.is_pensioner?0:n(mt*.04);let Tt=0;if(j.apply_solidarity_fund!==!1&&I){const qe=k.get(B.id)||{previousIbc:0,previousFsp:0},be=n(qe.previousIbc+mt),De=ha(be,m);Tt=Math.max(0,n(De-qe.previousFsp))}const Wt=ye>0?ye:j.apply_withholding_tax!==!1&&(j.withholding_rate||0)>0?j.withholding_rate:0,Xt=j.apply_withholding_tax!==!1?wa(xt,It,Ft,Tt,D,Wt):0,Yt=X+Z+Y+H+ae+_e+oe+ze+Se+Ie+Le+Je+$e+pe+Ne+ue,sa=n(It+Ft+Tt+Xt+Yt),ie=n(xt-sa),na=((s=l.company_rules)==null?void 0:s.smmlv)||1750905,qt=!!((r=l.company_rules)!=null&&r.exempt_sena_icbf)&&mt<na*10,ia=Ve||qt?0:n(mt*.085),et=Ve||j.is_pensioner?0:n(mt*.12),gt=st[j.arl_risk_level]||st[1],Pt=F?n(Ze+at):mt,kt=n(Ve?Ze*st[1]:Pt*gt),$t=P?bt:0,Rt=Ve?0:n(mt+$t),ra=Ve||qt?0:n(Rt*.02),la=Ve||qt?0:n(Rt*.03),Nt=Ve?0:n(Rt*.04),Ct=F?je:_,Ia=n(Me/30*Ct),Ta=Me<=m*2&&!Ce&&!Ve?n(S/30*Ct):0,He=Ce||Ve?0:n(Ia+Ta+at+c+z),da=Ce||Ve?0:n(He*.0833),Xa=Ce||Ve?0:n(He*.0833),No=Ce||Ve?0:n(Xa*.12),Co=n(Ia+at+c+z),Do=Ve?0:n((Ce?xt*.7:Co)*.0417),So={incapacidades:Et,incapacidades_tipo:Be,licencias:wt,dias_licencia_mp:Pe,gastos_representacion:u,bonificacion:K,aux_no_salariales:Q,comisiones:c,dotaciones:le,compensatorios:me,alimentacion:W,rodamiento:te,ajuste_salarial:z,vacaciones_disfrutadas:bt,vacaciones_compensadas:ke,dias_vacaciones_compensadas:Oe,teletrabajo:U,apoyo_sostenimiento:de,bono_alimentacion:xe,indemnizacion:Ee,viatico_salarial:Ae,viatico_no_salarial:Fe,compensacion_ordinaria:We,compensacion_extraordinaria:Qe,pago_tercero_devengo:ge,bonificacion_retiro:we,reintegro_devengo:Ge,dias_huelga_legal:tt,huelga_legal_inicio:ot,huelga_legal_fin:ve,prima_servicios:M,cesantias_pagadas:se,intereses_cesantias:ee,otros_ingresos:E,embargo:H,cxc:0,libranza:_e,sindicato:$e,sancion_privada:pe,sancion_publica:Ne,reintegro_deduccion:ue,pension_voluntaria:oe,ahorro_afc:ze,cooperativa:Se,plan_complementario:Ie,educacion:Le,pago_tercero:Je,prestamos:X+Z+Y},Io={payroll_meta:{ibc:n(Jt),ibc_ss:n(mt),ibc_pension:n(mt),ibc_cajas:n(Rt),dias_vacaciones:ne,dias_licencia_no_rem:fe,vacaciones_disfrutadas:P?0:bt,vacaciones_compensadas_retiro:n($t),arl_risk_level:j.arl_risk_level,arl_rate:gt,is_pensioner:!!j.is_pensioner,solidarity_fund:n(Tt),withholding_tax:n(Xt),withholding_rate_used:Wt>0?n(Wt*100):0,company_exempt_sena_icbf:!!l.company_rules.exempt_sena_icbf,overtime_breakdown:{hourly_rate:it,total_hours:Object.values(he).reduce((qe,be)=>qe+be,0),total_amount:at,...lt},transport_days:At,transport_monthly:S,concept_amounts:So,is_retiro:F,retiro_date:V}},Ya={period_id:e,employee_id:B.id,salary_base:Me,days_worked:je,overtime:at,transport_allowance:nt,deduction_health:It,deduction_pension:Ft,solidarity_fund:n(Tt),withholding_tax:n(Xt),deduction_other:Yt,net_pay:ie,employer_health:ia,employer_pension:et,employer_arl:kt,sena:ra,icbf:la,caja_comp:Nt,cesantias:Xa,intereses_ces:No,prima:da,vacaciones:Do,notes:JSON.stringify(Io)},Qa=p[B.id];try{Qa?(await pb.update("payroll_lines",Qa.id,Ya),C++):(await pb.create("payroll_lines",Ya),O++)}catch(qe){const be=((t=qe==null?void 0:qe.data)==null?void 0:t.message)||((i=qe==null?void 0:qe.response)==null?void 0:i.message)||(qe==null?void 0:qe.message)||"Error de validación";throw console.error("[NOMINA] Error guardando línea de empleado",B.name,qe),new Error(`Empleado ${B.name}: ${be}`)}}const R=w>0?` (${w} empleados omitidos por contrato no vigente en este periodo)`:"";showToast(`Liquidacion completada. Creadas: ${O}, Actualizadas: ${C}.${R}`,"success"),typeof window.reloadTab=="function"?window.reloadTab(window.currentPage||"nomina-liquidacion"):navigate(window.currentPage||"nomina-liquidacion",!0)}catch(d){showToast(`Error al liquidar periodo: ${d.message}`,"error")}}async function Fo(e,o,a,s,r,t,i){var _,h;const d=w=>({draft:'<span class="badge" style="background:#F3F4F6;color:#374151">Borrador</span>',approved:'<span class="badge badge-blue">Aprobada</span>',paid:'<span class="badge badge-green">Pagada</span>'})[w]||'<span class="badge" style="background:#F3F4F6;color:#374151">Borrador</span>';e.innerHTML=`
    ${r.length?`
      <div class="mb-4 p-4 rounded-2xl border text-left" style="background:#FEF2F2;border-color:#FECACA">
        <p class="font-semibold" style="color:#B91C1C"><i class="fas fa-triangle-exclamation mr-2"></i>Se detectaron errores de carga</p>
        <p class="text-sm" style="color:#6B7280">${esc(r.join(" | "))}</p>
      </div>`:""}

    ${t||i?`
      <div class="mb-4 p-4 rounded-2xl border text-left" style="background:#FFF8F0;border-color:#FED7AA">
        <div class="flex flex-wrap items-center gap-3 justify-between">
          <div>
            <p class="font-semibold" style="color:#C46516"><i class="fas fa-triangle-exclamation mr-2"></i>Configuración inicial requerida</p>
            <p class="text-sm" style="color:#6B7280">
              ${t?"No hay terceros tipo EMPLEADO activos.":""}
              ${t&&i?" ":""}
              ${i?"No hay Periodos de nómina creados.":""}
            </p>
          </div>
          <div class="flex gap-2">
            ${t?'<button class="btn btn-outline btn-sm" id="btn-go-empleados"><i class="fas fa-users"></i> Crear Empleado</button>':""}
            ${i&&can("canWrite")?'<button class="btn btn-primary btn-sm" id="btn-fast-period"><i class="fas fa-calendar-plus"></i> Crear Periodo</button>':""}
          </div>
        </div>
      </div>`:""}

    <!-- Períodos -->
    <div class="bg-white rounded-2xl border overflow-hidden mb-4" style="border-color:#F0F0F0">
      <div class="p-4 border-b flex items-center justify-between text-left" style="border-color:#F3F4F6">
         <h4 class="font-bold text-sm text-gray-800">Historial de Períodos de Nómina</h4>
      </div>
      <div class="overflow-x-auto text-left">
        <table class="data-table" id="payroll-periods-table">
          <thead><tr><th>Nombre</th><th>Desde</th><th>Hasta</th><th>Empleados</th><th>Devengado</th><th>Parafiscales</th><th>Neto Pago</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>
            ${o.length?o.map(w=>{var f;const y=s[w.id]||{devengado:0,neto:0,parafiscales:0,count:0};return`<tr>
                <td class="font-semibold">${esc(w.name)}</td>
                <td>${esc(w.date_from)}</td><td>${esc(w.date_to)}</td>
                <td class="text-center">${y.count}</td>
                <td>${fmt(y.devengado)}</td>
                <td>${fmt(y.parafiscales)}</td>
                <td class="font-semibold">${fmt(y.neto)}</td>
                <td>${d(w.status)}</td>
                <td>
                  <div class="flex gap-1 justify-end flex-wrap">
                    <button class="btn btn-outline btn-sm" title="Ver liquidaciones" onclick="viewPeriodLines('${esc(w.id)}','${esc(w.name)}','${esc(w.status||"draft")}')"><i class="fas fa-list-ul"></i></button>
                    ${y.count>0?`<button class="btn btn-outline btn-sm text-indigo-600 font-semibold" title="Imprimir Desprendibles Consolidados del Período" onclick="window.printConsolidatedPayrollSlips('${esc(w.id)}')"><i class="fas fa-copy mr-1"></i>Desprendibles</button>`:""}
                    ${y.count>0?`<button class="btn btn-outline btn-sm text-emerald-700 font-semibold" title="Imprimir Lista de Pago Consolidada / Planilla" onclick="window.printConsolidatedPayrollSummary('${esc(w.id)}')"><i class="fas fa-file-invoice-dollar mr-1"></i>Lista de Pago</button>`:""}
                    ${can("canWrite")&&w.status==="draft"?`<button class="btn btn-outline btn-sm text-emerald-700 font-bold" title="Pre-liquidar período automáticamente" onclick="window.liquidarPeriodoMasivo('${esc(w.id)}')"><i class="fas fa-calculator mr-1"></i>Pre-liquidar</button>`:""}
                    ${ft()&&w.status==="draft"?`<button class="btn btn-primary btn-sm" title="Aprobar período" onclick="setPeriodStatus('${esc(w.id)}','approved')"><i class="fas fa-check mr-1"></i>Aprobar</button>`:""}
                    ${ft()&&w.status==="approved"?`<button class="btn btn-secondary btn-sm" title="Marcar pagada" onclick="setPeriodStatus('${esc(w.id)}','paid')"><i class="fas fa-money-bill-wave mr-1"></i>Pagar Salarios</button>`:""}
                    ${can("canDelete")&&w.status==="draft"?`<button class="btn btn-outline btn-sm" title="Eliminar período" onclick="deletePayrollPeriod('${esc(w.id)}','${esc(w.name)}')"><i class="fas fa-trash"></i></button>`:""}
                    ${(can("canDelete")||["superadmin","administrador","admin","propietario","gerente"].includes(String(((f=pb.currentUser)==null?void 0:f.role)||"").toLowerCase()))&&y.count>0?`<button class="btn btn-outline btn-sm text-red-600 font-bold" title="Reversar y eliminar liquidaciones (Borrador/Aprobado/Pagado)" onclick="window.reversarLiquidacionPeriodo('${esc(w.id)}')"><i class="fas fa-undo mr-1"></i>Reversar</button>`:""}
                  </div>
                </td>
              </tr>`}).join(""):'<tr><td colspan="9" class="text-center py-8" style="color:#9CA3AF">Sin períodos de nómina.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Liquidaciones recientes -->
    <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
      <div class="p-4 border-b text-left" style="border-color:#F3F4F6">
        <h4 class="font-bold text-sm text-gray-800">Liquidaciones Recientes</h4>
      </div>
      <div class="overflow-x-auto text-left">
        <table class="data-table" id="payroll-lines-table">
           <thead><tr><th>Período</th><th>Empleado</th><th>Días</th><th>Devengado</th><th>Salud/Pens.</th><th>Neto</th><th></th></tr></thead>
          <tbody>
            ${a.length?a.slice(0,30).map(w=>{var y,f,A,x,p,T;return`
              <tr>
                <td>${esc(((f=(y=w.expand)==null?void 0:y.period_id)==null?void 0:f.name)||"?")}</td>
                <td>${esc(((x=(A=w.expand)==null?void 0:A.employee_id)==null?void 0:x.name)||"?")}</td>
                <td class="text-center">${esc(String(w.days_worked!==void 0&&w.days_worked!==null&&!isNaN(Number(w.days_worked))?w.days_worked:30))}</td>
                <td>${fmt(ut(w))}</td>
                <td>${fmt(vt(w))}</td>
                <td class="font-semibold">${fmt(w.net_pay||0)}</td>
                <td>
                  <div class="flex gap-1 justify-end">
                    <button class="btn btn-outline btn-sm" title="Ver detalle" onclick="viewPayrollLineDetail('${esc(w.id)}')"><i class="fas fa-eye"></i></button>
                    <button class="btn btn-outline btn-sm" title="Imprimir volante" onclick="printPayrollSlip('${esc(w.id)}')"><i class="fas fa-print"></i></button>
                    ${can("canWrite")&&(((T=(p=w.expand)==null?void 0:p.period_id)==null?void 0:T.status)||"draft")==="draft"?`<button class="btn btn-outline btn-sm" title="Eliminar liquidación" onclick="deletePayrollLine('${esc(w.id)}')"><i class="fas fa-trash"></i></button>`:""}
                  </div>
                </td>
              </tr>`}).join(""):'<tr><td colspan="7" class="text-center py-8" style="color:#9CA3AF">Sin liquidaciones.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>`,(_=$("#btn-go-empleados"))==null||_.addEventListener("click",()=>navigate("nomina-empleados")),(h=$("#btn-fast-period"))==null||h.addEventListener("click",()=>Wa());const l=document.getElementById("payroll-periods-table");l&&window.makeTableSortable(l);const b=document.getElementById("payroll-lines-table");b&&window.makeTableSortable(b)}async function ba(e){var o,a;e.innerHTML='<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando empleados...</div>';try{const s=await pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}),{config:r}=await Ye();e.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-2 flex-wrap">
           <h3 class="text-lg font-bold" style="color:#0D2137">Empleados de Nómina</h3>
           ${(window.gravyInfoTip||(()=>""))({title:"Gestión de Empleados",normative:"CST · Nómina Electrónica DIAN (Res. 000013/2021)",whatIs:"Directorio de colaboradores con parámetros salariales, seguridad social y roles operativos.",purpose:"Centralizar contratos, IBC, ARL, EPS, fondo de pensiones y cuentas bancarias para liquidación y transmisión DIAN.",howItWorks:"Registra o edita empleados y ajusta la configuración contable de nómina desde el botón superior."})}
        </div>
        <div class="flex gap-2">
          ${can("canWrite")?`
            <button class="btn btn-outline" id="btn-nomina-config-emp" title="Configurar contabilización y SMMLV"><i class="fas fa-gear"></i> Configuración Contable</button>
            <button class="btn btn-secondary" id="btn-new-employee-np"><i class="fas fa-plus"></i> Registrar Empleado</button>
          `:""}
        </div>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto text-left">
          <table class="data-table text-sm" id="employees-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Identificación</th>
                <th>Grupo / Mapeo</th>
                <th>Dispersión / Pago</th>
                <th class="text-right">Salario Básico</th>
                <th>ARL</th>
                <th>Salud/Pensión</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${s.length?s.map(i=>{var h,w;const d=Ue(r,i.id),l=((w=(h=r.employee_groups)==null?void 0:h.find(y=>y.id===d.group_id))==null?void 0:w.name)||"Sin grupo",b=`Nivel ${d.arl_risk_level}`,_=i.bank_account?`<div>
                       <span class="text-xs font-semibold text-emerald-800"><i class="fas fa-building-columns mr-1 text-emerald-600"></i>${esc(i.bank_name||"Banco")}</span>
                       <div class="text-[11px] text-gray-500 font-mono">${esc(i.bank_account_type||"Ahorros")}: ${esc(i.bank_account)}</div>
                     </div>`:'<span class="badge text-xs" style="background:#F3F4F6;color:#6B7280"><i class="fas fa-money-bill-wave mr-1"></i>Efectivo (10)</span>';return`
                  <tr>
                    <td class="font-semibold">${esc(i.name)}</td>
                    <td>${esc(i.doc_type||"CC")} ${esc(i.doc_number||"")}</td>
                    <td><span class="badge" style="background:#E2E8F0;color:#334155">${esc(l)}</span></td>
                    <td>${_}</td>
                    <td class="text-right font-medium text-blue-900">${d.basic_salary?fmt(d.basic_salary):'<span class="text-red-500 font-semibold">No parametrizado</span>'}</td>
                    <td>${esc(b)}</td>
                    <td>
                      ${d.is_pensioner?'<span class="badge badge-green">Pensionado</span>':'<span class="badge" style="background:#EBF8FF;color:#2B6CB0">Activo (4%)</span>'}
                    </td>
                    <td>
                      ${i.active?'<span class="badge badge-green">Activo</span>':'<span class="badge badge-red">Inactivo</span>'}
                    </td>
                    <td class="text-right">
                      <div class="flex gap-1 justify-end">
                        <button class="btn btn-outline btn-sm btn-edit-emp-params" data-id="${esc(i.id)}" title="Configurar parámetros de nómina"><i class="fas fa-user-gear"></i></button>
                        <button class="btn btn-outline btn-sm btn-edit-emp-profile" data-id="${esc(i.id)}" title="Editar datos personales"><i class="fas fa-pen"></i></button>
                        <button class="btn btn-outline btn-sm btn-toggle-emp-active ${i.active?"text-red-600 hover:bg-red-50":"text-green-600 hover:bg-green-50"}" data-id="${esc(i.id)}" data-active="${i.active}" title="${i.active?"Desactivar empleado":"Activar empleado"}">
                          <i class="fas ${i.active?"fa-user-slash":"fa-user-check"}"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `}).join(""):'<tr><td colspan="9" class="text-center py-8 text-gray-400">No se encontraron empleados registrados.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `,(o=$("#btn-nomina-config-emp"))==null||o.addEventListener("click",()=>mo(s)),(a=$("#btn-new-employee-np"))==null||a.addEventListener("click",()=>{typeof window.openTerceroForm=="function"?window.openTerceroForm(null,()=>{ba(e)}):showToast("Formulario de terceros no disponible.","error")}),e.querySelectorAll(".btn-edit-emp-params").forEach(i=>{i.addEventListener("click",()=>{const d=i.getAttribute("data-id");uo(s,d)})}),e.querySelectorAll(".btn-edit-emp-profile").forEach(i=>{i.addEventListener("click",()=>{const d=i.getAttribute("data-id");typeof window.openTerceroForm=="function"?window.openTerceroForm(d,()=>{ba(e)}):showToast("Formulario de terceros no disponible.","error")})}),e.querySelectorAll(".btn-toggle-emp-active").forEach(i=>{i.addEventListener("click",async()=>{const d=i.getAttribute("data-id"),l=i.getAttribute("data-active")==="true";try{i.disabled=!0,await pb.update("third_parties",d,{active:!l}),showToast(`Empleado ${l?"desactivado":"activado"} correctamente.`,"success"),await ba(e)}catch(b){showToast(b.message||"No se pudo cambiar el estado del empleado","error"),i.disabled=!1}})});const t=document.getElementById("employees-table");t&&window.makeTableSortable(t)}catch(s){e.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(s.message)}</div>`}}async function bo(e){e.innerHTML='<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando contratos...</div>';try{const o=await pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}),{config:a}=await Ye();e.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <h3 class="text-lg font-bold" style="color:#0D2137">Contratos de Trabajo</h3>
           <p class="text-sm" style="color:#6B7280">Control de tipos de contrato, fechas de inicio/fin y asignación salarial.</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto text-left">
          <table class="data-table text-sm" id="contracts-table">
            <thead>
              <tr>
                <th>Empleado</th>
                <th>Identificación</th>
                <th>Cargo</th>
                <th>Jornada</th>
                <th>Tipo de Contrato</th>
                <th>Fecha Inicio</th>
                <th>Fecha Fin</th>
                <th class="text-right">Salario Base</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${o.length?o.map(r=>{var w;const t=Ue(a,r.id),i=t.contract_type||"INDEFINIDO",d={INDEFINIDO:"Término Indefinido",TERMINADO_FIJO:"Término Fijo",OBRA_LABOR:"Obra o Labor",APRENDIZAJE:"Aprendizaje",PRACTICA:"Práctica"}[i]||i,l=((w=a.company_rules)==null?void 0:w.weekly_hours)||44,b={COMPLETA:`Tiempo Completo (${l}h/sem)`,MEDIA:"Medio Tiempo",PARCIAL:"Tiempo Parcial / Horas",OTRO:"Otro"}[t.workday_type||""]||t.workday_type||`Tiempo Completo (${l}h/sem)`,_=t.start_date||"—",h=t.end_date||"—";return`
                  <tr>
                    <td class="font-semibold">${esc(r.name)}</td>
                    <td>${esc(r.doc_number||"")}</td>
                    <td><span class="text-gray-700 font-semibold text-xs">${esc(t.position||"—")}</span></td>
                    <td><span class="text-xs text-gray-500">${esc(b)}</span></td>
                    <td><span class="badge" style="background:#EEF2F6;color:#475569">${esc(d)}</span></td>
                    <td>${esc(_)}</td>
                    <td>${esc(h)}</td>
                    <td class="text-right font-semibold text-blue-900">${t.basic_salary?fmt(t.basic_salary):"—"}</td>
                    <td>
                      ${r.active?'<span class="badge badge-green">Vigente</span>':'<span class="badge badge-red">Finalizado</span>'}
                    </td>
                    <td class="text-right">
                      <div class="inline-flex gap-1 justify-end">
                        <button class="btn btn-outline btn-sm btn-edit-contract" data-id="${esc(r.id)}"><i class="fas fa-file-signature mr-1"></i>Editar Contrato</button>
                        ${r.active?`
                          <button class="btn btn-outline btn-sm text-red-600 hover:bg-red-50 font-semibold btn-liquidar-contract" data-id="${esc(r.id)}" title="Liquidar y finalizar contrato de trabajo">
                            <i class="fas fa-user-slash mr-1"></i>Liquidar
                          </button>
                        `:""}
                      </div>
                    </td>
                  </tr>
                `}).join(""):'<tr><td colspan="10" class="text-center py-8 text-gray-400">No se encontraron empleados registrados.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `,e.querySelectorAll(".btn-edit-contract").forEach(r=>{r.addEventListener("click",()=>{const t=r.getAttribute("data-id");Ro(o,t)})}),e.querySelectorAll(".btn-liquidar-contract").forEach(r=>{r.addEventListener("click",()=>{const t=r.getAttribute("data-id");window._pendingSettlementEmployeeId=t,navigate("nomina-liquidacion-definitiva")})});const s=document.getElementById("contracts-table");s&&window.makeTableSortable(s)}catch(o){e.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(o.message)}</div>`}}async function Ro(e,o){var a,s;try{const{row:r,config:t}=await Ye(),i=e.find(g=>g.id===o);if(!i)return;const d=Ue(t,o),l=[{v:"INDEFINIDO",l:"Término Indefinido"},{v:"TERMINADO_FIJO",l:"Término Fijo"},{v:"OBRA_LABOR",l:"Obra o Labor"},{v:"APRENDIZAJE",l:"Aprendizaje"},{v:"PRACTICA",l:"Práctica"}].map(g=>`<option value="${g.v}" ${d.contract_type===g.v?"selected":""}>${g.l}</option>`).join(""),_=[{v:"COMPLETA",l:`Tiempo Completo (${((a=t.company_rules)==null?void 0:a.weekly_hours)||44}h/sem)`},{v:"MEDIA",l:"Medio Tiempo"},{v:"PARCIAL",l:"Tiempo Parcial / Por Horas"},{v:"OTRO",l:"Otro"}].map(g=>`<option value="${g.v}" ${d.workday_type===g.v?"selected":""}>${g.l}</option>`).join(""),h=`
      <div class="border-b mb-4 flex gap-4 text-xs font-semibold">
        <button class="tab-btn active" id="tab-contract-details" type="button" style="padding-bottom:8px">Detalles del Contrato</button>
        <button class="tab-btn" id="tab-contract-docs" type="button" style="padding-bottom:8px">Documentos Adjuntos</button>
      </div>

      <!-- Panel 1: Detalles del Contrato -->
      <div id="panel-contract-details" class="space-y-4 animate-fadeIn">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-left">
          <div class="form-group md:col-span-2">
            <label class="form-label">Empleado</label>
            <input class="form-input bg-gray-100" value="${esc(i.name)}" disabled>
          </div>
          <div class="form-group">
            <label class="form-label">Cargo / Puesto *</label>
            <input type="text" id="cont-form-position" class="form-input" placeholder="Ej: Auxiliar Contable" value="${esc(d.position||"")}">
          </div>
          <div class="form-group">
            <label class="form-label">Jornada Laboral *</label>
            <select id="cont-form-workday" class="form-input">${_}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Tipo de Contrato *</label>
            <select id="cont-form-type" class="form-input">${l}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Salario Básico Mensual *</label>
            <input type="number" id="cont-form-salary" class="form-input" min="0" value="${d.basic_salary||0}">
          </div>
          <div class="form-group">
            <label class="form-label">Fecha de Inicio *</label>
            <input type="date" id="cont-form-start" class="form-input" value="${d.start_date||todayStr()}">
          </div>
          <div class="form-group">
            <label class="form-label">Fecha de Fin (término fijo)</label>
            <input type="date" id="cont-form-end" class="form-input" value="${d.end_date||""}">
          </div>
        </div>
      </div>

      <!-- Panel 2: Documentos Adjuntos -->
      <div id="panel-contract-docs" class="hidden space-y-4 animate-fadeIn">
        <div class="p-4 rounded-xl border grid grid-cols-1 md:grid-cols-3 gap-3 items-end text-left" style="background:#F9FAFB; border-color:#E5E7EB">
          <div class="form-group">
            <label class="form-label text-xs font-semibold">Categoría *</label>
            <select id="doc-upload-cat" class="form-input text-xs">
              <option value="HOJA_VIDA">Hoja de Vida</option>
              <option value="ESTUDIOS">Certificado de Estudios</option>
              <option value="SEGURIDAD_SOCIAL">Afiliación Seguridad Social</option>
              <option value="EXAMEN_MEDICO">Examen Médico Ocupacional</option>
              <option value="HISTORIA_CLINICA">Historia Clínica</option>
              <option value="OTRO">Otro Documento</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label text-xs font-semibold">Selecciona Archivo *</label>
            <input type="file" id="doc-upload-file" class="form-input text-xs" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png">
          </div>
          <button class="btn btn-secondary w-full justify-center text-xs" id="btn-upload-doc" type="button">
            <i class="fas fa-upload mr-1"></i>Subir Documento
          </button>
        </div>

        <div class="overflow-x-auto border rounded-xl" style="border-color:#F0F0F0">
          <table class="data-table text-xs text-left" id="tbl-contract-docs">
            <thead>
              <tr>
                <th>Documento</th>
                <th>Categoría</th>
                <th>Fecha Carga</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody id="body-contract-docs">
              <tr>
                <td colspan="4" class="text-center py-4 text-gray-400"><i class="fas fa-spinner fa-spin mr-1"></i>Cargando documentos...</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;openModal(`Editar Contrato — ${esc(i.name)}`,h,'<button class="btn btn-outline" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" id="btn-save-contract">Guardar Contrato</button>');const w=$("#btn-save-contract"),y=$("#tab-contract-details"),f=$("#tab-contract-docs"),A=$("#panel-contract-details"),x=$("#panel-contract-docs");y==null||y.addEventListener("click",()=>{y.classList.add("active"),f==null||f.classList.remove("active"),A==null||A.classList.remove("hidden"),x==null||x.classList.add("hidden"),w&&(w.style.display="")}),f==null||f.addEventListener("click",()=>{f.classList.add("active"),y==null||y.classList.remove("active"),x==null||x.classList.remove("hidden"),A==null||A.classList.add("hidden"),w&&(w.style.display="none"),T()});const p={HOJA_VIDA:"Hoja de Vida",ESTUDIOS:"Certificado de Estudios",SEGURIDAD_SOCIAL:"Afiliación Seguridad Social",EXAMEN_MEDICO:"Examen Médico Ocupacional",HISTORIA_CLINICA:"Historia Clínica",OTRO:"Otro Documento"},T=async()=>{const g=$("#body-contract-docs");if(g){g.innerHTML='<tr><td colspan="4" class="text-center py-4 text-gray-400"><i class="fas fa-spinner fa-spin mr-1"></i>Cargando...</td></tr>';try{const N=await pb.listAll("payroll_documents",{filter:`employee_id = "${pb.escapeFilterValue(o)}"`,sort:"-created"});N.length===0?g.innerHTML='<tr><td colspan="4" class="text-center py-4 text-gray-400">Sin documentos registrados.</td></tr>':(g.innerHTML=N.map(v=>{var L;const I=`${window.PB_URL}/api/files/payroll_documents/${v.id}/${v.file}${window.pb.authToken?"?token="+window.pb.authToken:""}`;return`
              <tr class="text-xs">
                <td class="font-semibold">${esc(v.name)}</td>
                <td><span class="badge" style="background:#EBF8FF;color:#2B6CB0">${esc(p[v.category]||v.category)}</span></td>
                <td>${esc(v.date||((L=v.created)==null?void 0:L.slice(0,10))||"")}</td>
                <td class="text-right space-x-1">
                  <a href="${I}" target="_blank" class="btn btn-outline btn-xs inline-flex items-center" title="Descargar / Ver"><i class="fas fa-download"></i></a>
                  <button class="btn btn-danger btn-xs btn-delete-doc" data-doc-id="${esc(v.id)}" title="Eliminar"><i class="fas fa-trash-can"></i></button>
                </td>
              </tr>
            `}).join(""),g.querySelectorAll(".btn-delete-doc").forEach(v=>{v.addEventListener("click",async()=>{const I=v.getAttribute("data-doc-id");if(I&&confirm("¿Estás seguro de eliminar este documento? Esta acción no se puede deshacer."))try{await pb.delete("payroll_documents",I),showToast("Documento eliminado con éxito.","success"),T()}catch(L){showToast(`Error al eliminar: ${L.message}`,"error")}})}))}catch(N){g.innerHTML=`<tr><td colspan="4" class="text-center py-4 text-red-500">Error al cargar documentos: ${esc(N.message)}</td></tr>`}}};(s=$("#btn-upload-doc"))==null||s.addEventListener("click",async()=>{var L;const g=document.getElementById("doc-upload-file"),N=getSelectVal("doc-upload-cat"),v=(L=g==null?void 0:g.files)==null?void 0:L[0];if(!v)return showToast("Selecciona un archivo para subir","warning");if(v.size>10*1024*1024)return showToast("El archivo no debe superar los 10 MB","error");const I=$("#btn-upload-doc");I&&(I.disabled=!0,I.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Subiendo...');try{const k=new FormData;k.append("employee_id",o),k.append("category",N),k.append("file",v),k.append("name",v.name),k.append("date",todayStr()),await pb.create("payroll_documents",k),showToast("Documento cargado correctamente","success"),g.value="",T()}catch(k){showToast(`Error al subir archivo: ${k.message}`,"error")}finally{I&&(I.disabled=!1,I.innerHTML='<i class="fas fa-upload mr-1"></i>Subir Documento')}}),w==null||w.addEventListener("click",async()=>{try{const g=getInputVal("cont-form-position").trim(),N=getSelectVal("cont-form-workday"),v=getSelectVal("cont-form-type"),I=parseNum(getInputVal("cont-form-salary"))||0,L=getInputVal("cont-form-start"),k=getInputVal("cont-form-end")||"";if(!v||I<=0||!L||!g)return showToast("Completa los campos obligatorios.","warning");const m=Array.isArray(t.employee_rules)?[...t.employee_rules]:[],D=m.findIndex(O=>O.employee_id===o),S={...D>=0?m[D]:{employee_id:o},basic_salary:I,contract_type:v,start_date:L,end_date:k,position:g,workday_type:N};D>=0?m[D]=S:m.push(S),t.employee_rules=m,await ta(t,(r==null?void 0:r.id)||""),closeModal(),showToast("Contrato actualizado con éxito","success"),bo($("#page-content"))}catch(g){showToast(g.message,"error")}})}catch(r){showToast(r.message,"error")}}async function fo(e){var o;e.innerHTML='<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando períodos...</div>';try{const a=[],[s,r,t]=await Promise.all([pb.listAll("payroll_periods",{sort:"-date_from"}).catch(l=>(a.push(`periodos: ${l.message}`),[])),pb.listAll("third_parties",{filter:'type="EMPLEADO" && active=true',sort:"name"}).catch(l=>(a.push(`empleados: ${l.message}`),[])),pb.listAll("payroll_lines",{sort:"-id",expand:"period_id,employee_id"}).catch(async l=>{try{return await pb.listAll("payroll_lines",{expand:"period_id,employee_id"})}catch{return a.push(`liquidaciones: ${l.message}`),[]}})]),i={};t.forEach(l=>{const b=l.period_id;i[b]||(i[b]={devengado:0,deducciones:0,neto:0,parafiscales:0,count:0});const _=ut(l),h=vt(l),w=(l.employer_health||0)+(l.employer_pension||0)+(l.employer_arl||0)+(l.sena||0)+(l.icbf||0)+(l.caja_comp||0);i[b].devengado+=_,i[b].deducciones+=h,i[b].neto+=l.net_pay||0,i[b].parafiscales+=w,i[b].count++}),e.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <h3 class="text-lg font-bold" style="color:#0D2137">Períodos de Nómina</h3>
           <p class="text-sm" style="color:#6B7280">Gestión de períodos de pago mensuales o quincenales.</p>
        </div>
        ${can("canWrite")?`
          <button class="btn btn-primary" id="btn-new-period-pg"><i class="fas fa-calendar-plus"></i> Nuevo Período</button>
        `:""}
      </div>
    `;const d=document.createElement("div");e.appendChild(d),await Fo(d,s,t,i,a,r.length===0,s.length===0),(o=$("#btn-new-period-pg"))==null||o.addEventListener("click",()=>Wa())}catch(a){e.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(a.message)}</div>`}}async function jo(e){e.innerHTML='<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando novedades...</div>';try{const o=await pb.listAll("payroll_periods",{sort:"-date_from"}),a=await pb.listAll("third_parties",{filter:'type="EMPLEADO" && active=true',sort:"name"});e.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <h3 class="text-lg font-bold" style="color:#0D2137">Novedades de Nómina</h3>
           <p class="text-sm" style="color:#6B7280">Registro de incapacidades, horas extras, bonificaciones y deducciones del mes.</p>
        </div>
      </div>
      <div id="novedades-content-pg"></div>
    `,await go($("#novedades-content-pg"),o,a)}catch(o){e.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(o.message)}</div>`}}async function Bo(e){var o,a,s;e.innerHTML='<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando liquidaciones...</div>';try{const r=await pb.listAll("payroll_periods",{sort:"-date_from"}),t=await pb.listAll("third_parties",{filter:'type="EMPLEADO" && active=true',sort:"name"}),i=r.filter(b=>b.status==="draft"||!b.status),d=i.map(b=>`<option value="${esc(b.id)}">${esc(b.name)}</option>`).join("");e.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <h3 class="text-lg font-bold" style="color:#0D2137">Proceso de Liquidación</h3>
           <p class="text-sm" style="color:#6B7280">Pre-liquidación masiva en un solo clic y gestión de volantes individuales.</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl border p-4 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div class="form-group mb-0 text-left" style="min-width:240px">
            <label class="form-label text-xs font-semibold">Selecciona Período en Borrador</label>
            <select id="liq-period-select" class="form-input">${d||'<option value="">No hay periodos en borrador</option>'}</select>
          </div>
          <div class="flex gap-2">
            ${can("canWrite")&&i.length?`
              <button class="btn btn-secondary btn-sm" id="btn-liq-manual"><i class="fas fa-plus mr-1"></i>Nueva Liquidación Manual</button>
              <button class="btn btn-primary btn-sm" id="btn-liq-masiva-pg"><i class="fas fa-calculator mr-1"></i>Pre-liquidar Masivamente (1-Click)</button>
            `:""}
          </div>
        </div>

        <div id="liquidacion-resultados-pg">
          <!-- Carga dinámica -->
        </div>
      </div>
    `;const l=async()=>{var h;const b=getSelectVal("liq-period-select"),_=$("#liquidacion-resultados-pg");if(_){if(!b){_.innerHTML='<div class="p-8 text-center text-gray-400">Selecciona un período activo para visualizar y procesar las liquidaciones.</div>';return}_.innerHTML='<div class="p-4 text-center text-gray-500">Cargando liquidaciones del período...</div>';try{const w=await pb.listAll("payroll_lines",{filter:`period_id="${b}"`,expand:"employee_id,period_id",sort:"id"});if(!w.length){_.innerHTML=`
            <div class="p-8 text-center text-gray-500 border border-dashed rounded-2xl">
              <i class="fas fa-calculator text-gray-300 text-4xl mb-2"></i>
              <p class="font-medium">No se han generado liquidaciones para este período.</p>
              <p class="text-xs text-gray-400 mt-1">Presiona "Pre-liquidar Masivamente (1-Click)" para calcular automáticamente el salario y las novedades.</p>
            </div>
          `;return}const y=w.reduce((g,N)=>g+ut(N),0),f=w.reduce((g,N)=>g+(N.net_pay||0),0),A=w.reduce((g,N)=>g+(N.employer_health||0)+(N.employer_pension||0)+(N.employer_arl||0)+(N.sena||0)+(N.icbf||0)+(N.caja_comp||0),0),x=w.reduce((g,N)=>g+(N.cesantias||0)+(N.intereses_ces||0)+(N.prima||0)+(N.vacaciones||0),0),p=["superadmin","administrador","admin","propietario","gerente"].includes(String(((h=pb.currentUser)==null?void 0:h.role)||"").toLowerCase())||can("canDelete");_.innerHTML=`
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 bg-gray-50 p-3 rounded-xl border mb-4">
            <div class="text-center"><div class="text-xs text-gray-400">Total Devengado</div><div class="font-bold text-sm text-blue-900">${fmt(y)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Total Neto</div><div class="font-bold text-sm text-emerald-800">${fmt(f)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Parafiscales</div><div class="font-bold text-sm text-orange-900">${fmt(A)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Provisiones</div><div class="font-bold text-sm text-purple-900">${fmt(x)}</div></div>
          </div>

          <div class="flex justify-between items-center mb-4 gap-3 flex-wrap">
            <div class="text-sm font-semibold text-gray-700">Listado de Colillas</div>
            <div class="flex gap-2">
              <button class="btn btn-outline btn-sm text-indigo-600 font-semibold" onclick="window.printConsolidatedPayrollSlips('${esc(b)}')"><i class="fas fa-copy mr-1"></i>Desprendibles Consolidados</button>
              <button class="btn btn-outline btn-sm text-emerald-700 font-semibold" onclick="window.printConsolidatedPayrollSummary('${esc(b)}')"><i class="fas fa-file-invoice-dollar mr-1"></i>Lista de Pago Consolidada</button>
              ${p?`
                <button class="btn btn-danger btn-sm" onclick="window.reversarLiquidacionPeriodo('${esc(b)}')">
                  <i class="fas fa-trash-can mr-1"></i>Eliminar Liquidación de Período
                </button>
              `:""}
            </div>
          </div>

          <div class="overflow-x-auto text-left">
            <table class="data-table text-xs" id="liq-page-table">
               <thead><tr><th>Empleado</th><th>Días</th><th>Salario Base</th><th>Devengado</th><th>Deducciones</th><th class="font-semibold">Neto a Pagar</th><th class="text-right">Acciones</th></tr></thead>
              <tbody>
                ${w.map(g=>{var N,v,I,L;return`<tr data-emp-group="${esc(((v=(N=g.expand)==null?void 0:N.employee_id)==null?void 0:v.payroll_group)||"")}">
                  <td class="font-semibold">${esc(((L=(I=g.expand)==null?void 0:I.employee_id)==null?void 0:L.name)||"?")}</td>
                  <td class="text-center">${g.days_worked!==void 0&&g.days_worked!==null&&!isNaN(Number(g.days_worked))?g.days_worked:30}</td>
                  <td>${fmt(g.salary_base||0)}</td>
                  <td>${fmt(ut(g))}</td>
                  <td>${fmt(vt(g))}</td>
                  <td class="font-semibold text-emerald-800">${fmt(g.net_pay||0)}</td>
                  <td class="text-right">
                    <div class="flex gap-1 justify-end">
                      <button class="btn btn-outline btn-sm" title="Ver detalle" onclick="viewPayrollLineDetail('${esc(g.id)}')"><i class="fas fa-eye"></i></button>
                      <button class="btn btn-outline btn-sm" title="Imprimir volante" onclick="printPayrollSlip('${esc(g.id)}')"><i class="fas fa-print"></i></button>
                      ${can("canWrite")?`
                        <button class="btn btn-outline btn-sm text-blue-600 btn-edit-liq-pg" data-id="${esc(g.id)}" title="Editar liquidación"><i class="fas fa-pen"></i></button>
                        <button class="btn btn-outline btn-sm text-red-600" title="Eliminar liquidación" onclick="deletePayrollLine('${esc(g.id)}')"><i class="fas fa-trash"></i></button>
                      `:""}
                    </div>
                  </td>
                </tr>`}).join("")}
              </tbody>
            </table>
          </div>
        `,_.querySelectorAll(".btn-edit-liq-pg").forEach(g=>{g.addEventListener("click",async()=>{const N=g.getAttribute("data-id"),v=w.find(I=>I.id===N);v&&Na(r,t,v)})});const T=document.getElementById("liq-page-table");T&&window.makeTableSortable(T)}catch(w){_.innerHTML=`<div class="p-4 text-center text-red-500">${esc(w.message)}</div>`}}};(o=$("#liq-period-select"))==null||o.addEventListener("change",l),(a=$("#btn-liq-masiva-pg"))==null||a.addEventListener("click",async()=>{const b=getSelectVal("liq-period-select");if(!b)return showToast("Selecciona un período","warning");const _=$("#btn-liq-masiva-pg");_&&(_.disabled=!0,_.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Liquidando...');try{await window.liquidarPeriodoMasivo(b),l()}catch(h){showToast(h.message,"error")}finally{_&&(_.disabled=!1,_.innerHTML='<i class="fas fa-calculator mr-1"></i>Pre-liquidar Masivamente (1-Click)')}}),(s=$("#btn-liq-manual"))==null||s.addEventListener("click",()=>{Na(r,t)}),l()}catch(r){e.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(r.message)}</div>`}}async function Bt(e){e.innerHTML='<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando nómina electrónica...</div>';try{const o=await pb.listAll("payroll_periods",{sort:"-date_from"});e.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <h3 class="text-lg font-bold" style="color:#0D2137">Nómina Electrónica DIAN</h3>
           <p class="text-sm" style="color:#6B7280">Consolidación de nómina individual electrónica y reportes DIAN.</p>
        </div>
      </div>
      <div id="electronica-content-pg"></div>
    `,await _o($("#electronica-content-pg"),o)}catch(o){e.innerHTML=`<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(o.message)}</div>`}}async function Vo(e){return fo(e)}async function go(e,o,a){var s,r,t;e.innerHTML='<div class="p-4 text-center text-sm text-gray-500">Cargando novedades...</div>';try{const[i,d]=await Promise.all([pb.listAll("payroll_novelties",{expand:"period_id,employee_id",sort:"-date_from"}),pb.listAll("payroll_settlements",{filter:'status="approved"'}).catch(()=>[])]),l=`<option value="all">Todos los empleados</option>${a.map(w=>`<option value="${esc(w.id)}">${esc(w.name)}</option>`).join("")}`,b=`<option value="all">Todos los tipos</option>${Object.entries(ya).map(([w,y])=>`
      <optgroup label="${esc(w)}">
        ${y.map(f=>`<option value="${esc(f.key)}">${esc(f.label)}</option>`).join("")}
      </optgroup>
    `).join("")}`;e.innerHTML=`
      <div class="bg-white rounded-2xl border p-4 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div class="flex flex-wrap items-center gap-3">
            <div class="form-group mb-0" style="min-width:200px">
              <select id="nov-filter-employee" class="form-input text-sm">${l}</select>
            </div>
            <div class="form-group mb-0" style="min-width:200px">
              <select id="nov-filter-type" class="form-input text-sm">${b}</select>
            </div>
          </div>
          ${can("canWrite")?'<button class="btn btn-primary btn-sm" id="btn-new-novelty"><i class="fas fa-plus mr-1"></i>Registrar Novedad</button>':""}
        </div>

        <div class="overflow-x-auto">
          <table class="data-table text-sm" id="novelties-table">
            <thead>
              <tr>
                <th>Empleado</th>
                <th>Periodo</th>
                <th>Tipo de Novedad</th>
                <th>Fecha Inicio</th>
                <th>Fecha Fin</th>
                <th class="text-center">Cant/Horas/Días</th>
                <th class="text-right">Valor COP</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody id="novelties-table-body">
              <!-- Carga dinámica -->
            </tbody>
          </table>
        </div>
      </div>
    `;const _=()=>{var p,T;const w=((p=$("#nov-filter-employee"))==null?void 0:p.value)||"all",y=((T=$("#nov-filter-type"))==null?void 0:T.value)||"all",f=$("#novelties-table-body");if(!f)return;const A=i.filter(g=>{const N=w==="all"||g.employee_id===w,v=y==="all"||g.type===y;return N&&v}),x=g=>{let N=g;return Object.values(ya).forEach(v=>{const I=v.find(L=>L.key===g);I&&(N=I.label)}),N};f.innerHTML=A.length?A.map(g=>{var R,B,j,q,J,G,re;const N=((B=(R=g.expand)==null?void 0:R.employee_id)==null?void 0:B.name)||"Empleado no encontrado",v=(j=g.expand)!=null&&j.employee_id?!!g.expand.employee_id.active:!0,I=((J=(q=g.expand)==null?void 0:q.period_id)==null?void 0:J.name)||"Sin periodo",L=(((re=(G=g.expand)==null?void 0:G.period_id)==null?void 0:re.status)||"draft")==="draft",k=g.type==="RETIRO",D=!!d.find(ne=>ne.employee_id===g.employee_id);let S="";k?D?S='<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Liquidado</span>':S='<span class="badge" style="background:#FEF3C7;color:#92400E;font-weight:600"><i class="fas fa-clock mr-1"></i>Sin Finiquito</span>':S=L?'<span class="badge" style="background:#FFF3CD;color:#856404">Pendiente</span>':'<span class="badge badge-green">Procesado</span>';const O=ft()||can("canWrite"),C=L&&can("canWrite")||k&&!D&&O||O&&!L;return`
          <tr>
            <td class="font-semibold">
              ${esc(N)}
              ${v?"":'<span class="text-3xs text-red-500 font-bold ml-1">(Inactivo)</span>'}
            </td>
            <td>${esc(I)}</td>
            <td>
              ${k?`<span class="badge" style="background:#FEE2E2;color:#991B1B;font-weight:600"><i class="fas fa-user-minus mr-1"></i>${esc(x(g.type))}</span>`:esc(x(g.type))}
            </td>
            <td>${esc(g.date_from)}</td>
            <td>${esc(g.date_to||"—")}</td>
            <td class="text-center">${g.qty||"—"}</td>
            <td class="text-right">${g.amount?fmt(g.amount):"—"}</td>
            <td>${S}</td>
            <td class="text-right">
              <div class="flex gap-1 justify-end items-center">
                ${k&&!D?`
                  <button class="btn btn-outline btn-sm text-purple-700 border-purple-300 hover:bg-purple-50 btn-finiquito-direct" data-emp-id="${esc(g.employee_id)}" title="Proceder a Liquidación Definitiva (Finiquito)"><i class="fas fa-file-invoice-dollar mr-1"></i>Finiquito</button>
                `:""}
                ${k&&!D&&!v&&O?`
                  <button class="btn btn-outline btn-sm text-emerald-700 border-emerald-300 hover:bg-emerald-50 btn-reactivate-emp" data-emp-id="${esc(g.employee_id)}" data-emp-name="${esc(N)}" title="Reactivar empleado en el sistema"><i class="fas fa-user-check mr-1"></i>Reactivar</button>
                `:""}
                ${C?`
                  <button class="btn btn-outline btn-sm btn-edit-novelty" data-id="${esc(g.id)}" title="Editar o trasladar periodo"><i class="fas fa-pen"></i></button>
                  <button class="btn btn-outline btn-sm btn-del-novelty" data-id="${esc(g.id)}" title="Eliminar novedad"><i class="fas fa-trash"></i></button>
                `:"—"}
              </div>
            </td>
          </tr>
        `}).join(""):'<tr><td colspan="9" class="text-center py-6 text-gray-400">No se encontraron novedades registradas.</td></tr>',f.querySelectorAll(".btn-finiquito-direct").forEach(g=>{g.addEventListener("click",()=>{const N=g.getAttribute("data-emp-id");N&&(window._pendingSettlementEmployeeId=N,typeof window.reloadTab=="function"?window.reloadTab("nomina-liquidacion-definitiva"):navigate("nomina-liquidacion-definitiva"))})}),f.querySelectorAll(".btn-reactivate-emp").forEach(g=>{g.addEventListener("click",()=>{const N=g.getAttribute("data-emp-id"),v=g.getAttribute("data-emp-name")||"el empleado";N&&confirmDialog("Reactivar Empleado",`¿Deseas reactivar a ${v} para permitir gestionar sus novedades y nómina?`,async()=>{try{await pb.update("third_parties",N,{active:!0}),showToast(`Empleado ${v} reactivado exitosamente.`,"success"),typeof window.reloadTab=="function"?window.reloadTab("nomina-novedades"):navigate("nomina-novedades",!0)}catch(I){showToast(`Error al reactivar: ${I.message}`,"error")}})})}),f.querySelectorAll(".btn-edit-novelty").forEach(g=>{g.addEventListener("click",()=>{const N=g.getAttribute("data-id"),v=i.find(I=>I.id===N);v&&Ra(o,a,v)})}),f.querySelectorAll(".btn-del-novelty").forEach(g=>{g.addEventListener("click",()=>{const N=g.getAttribute("data-id");confirmDialog("Eliminar Novedad","¿Confirmas eliminar esta novedad de la nómina?",async()=>{try{await pb.delete("payroll_novelties",N),showToast("Novedad eliminada","success"),typeof window.reloadTab=="function"?window.reloadTab("nomina-novedades"):navigate("nomina-novedades",!0)}catch(v){showToast(v.message,"error")}})})})};(s=$("#nov-filter-employee"))==null||s.addEventListener("change",_),(r=$("#nov-filter-type"))==null||r.addEventListener("change",_),(t=$("#btn-new-novelty"))==null||t.addEventListener("click",()=>Ra(o,a)),_();const h=document.getElementById("novelties-table");h&&window.makeTableSortable(h)}catch(i){e.innerHTML=`<div class="p-4 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(i.message)}</div>`}}function Ra(e,o,a=null){var w,y,f,A;const s=e.filter(x=>x.status==="draft"||!x.status);if(!s.length&&!a)return showToast("No hay periodos en borrador para registrar novedades.","warning");const r=[...s];if(a&&a.period_id&&!r.some(x=>x.id===a.period_id)){const x=e.find(p=>p.id===a.period_id);x&&r.unshift(x)}const t=`<option value="">— Seleccionar empleado —</option>${o.map(x=>`<option value="${esc(x.id)}" ${(a==null?void 0:a.employee_id)===x.id?"selected":""}>${esc(x.doc_number||"")} - ${esc(x.name)}${x.active?"":" (Inactivo)"}</option>`).join("")}`,i=r.map(x=>{const p=x.status&&x.status!=="draft";return`<option value="${esc(x.id)}" ${(a==null?void 0:a.period_id)===x.id?"selected":""}>${esc(x.name)}${p?" [Período Cerrado/Aprobado]":""}</option>`}).join(""),d=`<option value="">— Seleccionar tipo de novedad —</option>${Object.entries(ya).map(([x,p])=>`
    <optgroup label="${esc(x)}">
      ${p.map(T=>`<option value="${esc(T.key)}">${esc(T.label)}</option>`).join("")}
    </optgroup>
  `).join("")}`,l=`
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-left">
      <div class="form-group"><label class="form-label">Periodo de Nómina *</label><select id="nov-form-period" class="form-input">${i}</select></div>
      <div class="form-group"><label class="form-label">Empleado *</label><select id="nov-form-employee" class="form-input">${t}</select></div>
      <div class="form-group md:col-span-2"><label class="form-label">Tipo de Novedad *</label><select id="nov-form-type" class="form-input">${d}</select></div>
      <div id="nov-retiro-info" class="p-3 bg-purple-50 border border-purple-200 rounded-xl text-xs text-purple-900 md:col-span-2" style="display:none">
        <i class="fas fa-info-circle mr-1 text-purple-600"></i><strong>Novedad de Retiro / Terminación:</strong> Ajusta los días laborados y aportes ARL en la nómina del período hasta la fecha de retiro y te permitirá generar posteriormente la Liquidación Definitiva (Finiquito) sin duplicidad de salarios.
      </div>
      <div class="form-group"><label class="form-label" id="lbl-nov-date-from">Fecha Inicio *</label><input type="date" id="nov-form-date-from" class="form-input" value="${todayStr()}"></div>
      <div class="form-group" id="container-nov-date-to"><label class="form-label">Fecha Fin (opcional)</label><input type="date" id="nov-form-date-to" class="form-input"></div>
      <div class="form-group" id="container-nov-qty"><label class="form-label" id="lbl-nov-qty">Cantidad (Días / Horas)</label><input type="number" id="nov-form-qty" class="form-input" min="0" step="0.1" value="0"></div>
      <div class="form-group" id="container-nov-amount" style="display:none"><label class="form-label">Valor total (COP)</label><input type="number" id="nov-form-amount" class="form-input" min="0" step="1" value="0"></div>
      <div class="form-group"><label class="form-label">Número de soporte (EPS/Radicado/Acta)</label><input type="text" id="nov-form-support" class="form-input" placeholder="Ej: INC-94827 o ACT-01"></div>
      <div class="form-group md:col-span-2"><label class="form-label" id="lbl-nov-desc">Observaciones</label><textarea id="nov-form-desc" class="form-input" rows="2" placeholder="Detalles de la novedad..."></textarea></div>
    </div>
  `;openModal(a?"Editar Novedad de Nómina":"Registrar Novedad de Nómina",l,'<button class="btn btn-outline" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" id="btn-save-novelty">Guardar</button>');const b=x=>x==="RETIRO"?"retiro":["HORA_EXTRA_DIURNA","HORA_EXTRA_NOCTURNA","HORA_EXTRA_DOMINICAL","HORA_EXTRA_DOMINICAL_NOCTURNA","RECARGO_NOCTURNO","RECARGO_DOMINICAL","RECARGO_DOMINICAL_NOCTURNO"].includes(x)?"horas":["RETENCION_PORCENTAJE"].includes(x)?"porcentaje":["PRESTAMO","ANTICIPO","MULTA","SANCION_PRIVADA","SANCION_PUBLICA","EMBARGO","OTRA_DEDUCCION","BONIFICACION","COMISION","AJUSTE_SALARIAL","PRIMA_SERVICIOS","INTERESES_CESANTIAS","CESANTIAS","DOTACION","PRIMA_EXTRALGAL","OTRO_INGRESO","GASTOS_REPRESENTACION","AUX_NO_SALARIALES","AUXILIO_RODAMIENTO","VIATICO_SALARIAL","VIATICO_NO_SALARIAL","COMPENSATORIOS","AUXILIO_ALIMENTACION","LIBRANZA","SINDICATO","PENSION_VOLUNTARIA","AHORRO_AFC","COOPERATIVA","PLAN_COMPLEMENTARIO","EDUCACION","PAGO_TERCERO","PAGO_TERCERO_DEVENGO","REINTEGRO_DEVENGO","REINTEGRO_DEDUCCION","TELETRABAJO","APOYO_SOSTENIMIENTO","COMPENSACION_ORDINARIA","COMPENSACION_EXTRAORDINARIA","BONIFICACION_RETIRO","BONO_ALIMENTACION","INDEMNIZACION"].includes(x)?"valor":"dias",_=()=>{var m;const x=((m=$("#nov-form-type"))==null?void 0:m.value)||"",p=b(x),T=$("#container-nov-qty"),g=$("#container-nov-amount"),N=$("#container-nov-date-to"),v=$("#nov-retiro-info"),I=$("#lbl-nov-qty"),L=$("#lbl-nov-date-from"),k=$("#lbl-nov-desc");v&&(v.style.display=p==="retiro"?"":"none"),p==="retiro"?(T&&(T.style.display="none"),g&&(g.style.display="none"),N&&(N.style.display="none"),L&&(L.innerHTML="Fecha de Retiro / Último día laborado *"),k&&(k.innerHTML="Motivo del Retiro (Renuncia voluntaria, Despido, Vencimiento contrato, etc.)")):p==="horas"?(T&&(T.style.display=""),g&&(g.style.display="none"),N&&(N.style.display=""),I&&(I.innerHTML="Cantidad de Horas *"),L&&(L.innerHTML="Fecha Inicio *"),k&&(k.innerHTML="Observaciones")):p==="porcentaje"?(T&&(T.style.display=""),g&&(g.style.display="none"),N&&(N.style.display=""),I&&(I.innerHTML="Porcentaje de Retención (%) *  — Ej: 5 para 5%"),L&&(L.innerHTML="Fecha Inicio *"),k&&(k.innerHTML="Observaciones")):p==="valor"?(T&&(T.style.display="none"),g&&(g.style.display=""),N&&(N.style.display=""),L&&(L.innerHTML="Fecha Inicio *"),k&&(k.innerHTML="Observaciones")):(T&&(T.style.display=""),g&&(g.style.display="none"),N&&(N.style.display=""),I&&(I.innerHTML="Cantidad de Días *"),L&&(L.innerHTML="Fecha Inicio *"),k&&(k.innerHTML="Observaciones"))};(w=$("#nov-form-type"))==null||w.addEventListener("change",_);const h=()=>{var g,N,v;const x=((g=$("#nov-form-date-from"))==null?void 0:g.value)||"",p=((N=$("#nov-form-date-to"))==null?void 0:N.value)||"",T=((v=$("#nov-form-type"))==null?void 0:v.value)||"";if(x&&p&&b(T)==="dias"){const I=new Date(x),L=new Date(p),k=Math.ceil((L.getTime()-I.getTime())/(1e3*60*60*24))+1;k>0&&$("#nov-form-qty")&&($("#nov-form-qty").value=String(k))}};(y=$("#nov-form-date-from"))==null||y.addEventListener("change",h),(f=$("#nov-form-date-to"))==null||f.addEventListener("change",h),a&&($("#nov-form-period")&&($("#nov-form-period").value=a.period_id||""),$("#nov-form-employee")&&($("#nov-form-employee").value=a.employee_id||""),$("#nov-form-type")&&($("#nov-form-type").value=a.type||""),$("#nov-form-date-from")&&($("#nov-form-date-from").value=a.date_from||""),$("#nov-form-date-to")&&($("#nov-form-date-to").value=a.date_to||""),$("#nov-form-qty")&&($("#nov-form-qty").value=String(a.qty||0)),$("#nov-form-amount")&&($("#nov-form-amount").value=String(a.amount||0)),$("#nov-form-support")&&($("#nov-form-support").value=a.support_number||""),$("#nov-form-desc")&&($("#nov-form-desc").value=a.description||""),_()),(A=$("#btn-save-novelty"))==null||A.addEventListener("click",async()=>{try{const x={period_id:getSelectVal("nov-form-period"),employee_id:getSelectVal("nov-form-employee"),type:getSelectVal("nov-form-type"),date_from:getInputVal("nov-form-date-from"),date_to:getInputVal("nov-form-date-to")||void 0,qty:parseNum(getInputVal("nov-form-qty"))||0,amount:parseNum(getInputVal("nov-form-amount"))||0,support_number:getInputVal("nov-form-support")||"",description:getInputVal("nov-form-desc")||"",status:"draft"};if(!x.period_id||!x.employee_id||!x.type||!x.date_from)return showToast("Completa los campos obligatorios.","warning");const{config:p}=await Ye(),T=e.find(v=>v.id===x.period_id),g=Ue(p,x.employee_id),N=Aa(T,g,30);if(!N.isEligible&&x.type!=="RETIRO")return showToast(N.reason||"El empleado no tiene contrato vigente en este periodo.","error");if(a?(await pb.update("payroll_novelties",a.id,x),showToast("Novedad actualizada","success")):(await pb.create("payroll_novelties",x),showToast("Novedad registrada","success")),x.type==="RETIRO"&&x.date_from)try{const{config:v,row:I}=await Ye(),L=Array.isArray(v.employee_rules)?[...v.employee_rules]:[],k=L.findIndex(m=>m.employee_id===x.employee_id);k>=0&&L[k].end_date!==x.date_from&&(L[k]={...L[k],end_date:x.date_from},v.employee_rules=L,await ta(v,(I==null?void 0:I.id)||""))}catch(v){console.warn("No se pudo sincronizar fecha de fin de contrato con novedad de retiro:",v)}if(closeModal(),x.type==="RETIRO"&&!a){confirmDialog("Novedad de Retiro Registrada","¿Deseas abrir ahora el módulo de Liquidación Definitiva para realizar el finiquito de prestaciones de este empleado?",()=>{window._pendingSettlementEmployeeId=x.employee_id,typeof window.reloadTab=="function"?window.reloadTab("nomina-liquidacion-definitiva"):navigate("nomina-liquidacion-definitiva")},()=>{typeof window.reloadTab=="function"?window.reloadTab(window.currentPage||"nomina-novedades"):navigate(window.currentPage||"nomina-novedades",!0)},"Ir a Liquidación Definitiva","Permanecer en Novedades");return}typeof window.reloadTab=="function"?window.reloadTab(window.currentPage||"nomina-novedades"):navigate(window.currentPage||"nomina-novedades",!0)}catch(x){showToast(x.message,"error")}})}async function ja(e,o){var a,s,r,t,i,d,l,b;try{const _=String(o).padStart(2,"0"),h=`${e}-${_}`,y=(await pb.listAll("payroll_periods")).filter(u=>(u.date_from||"").startsWith(h)||(u.date_to||"").startsWith(h));if(!y.length)return showToast(`No hay períodos de nómina registrados para ${o}/${e}.`,"warning");const A=y.map(u=>u.id).map(u=>`period_id="${pb.escapeFilterValue(u)}"`).join("||"),x=await pb.listAll("payroll_lines",{filter:A,expand:"employee_id"});if(!x.length)return showToast(`No se encontraron liquidaciones de nómina registradas para los períodos de ${o}/${e}.`,"warning");const{config:p}=await Ye(),T=await pb.listAll("third_parties",{filter:"active=true"}).catch(()=>[]),g=new Map(T.map(u=>[u.id,u])),N=await pb.listAll("payroll_novelties",{filter:A}).catch(()=>[]),v=new Map;N.forEach(u=>{u.employee_id&&(v.has(u.employee_id)||v.set(u.employee_id,[]),v.get(u.employee_id).push(u))});const I=u=>{const Q=(u||"").toUpperCase().trim();return Q?Q==="INGRESO"||Q==="ING"?"ING":Q==="RETIRO"||Q==="RET"?"RET":Q==="TRASLADO_DESDE_EPS"||Q==="TDE"?"TDE":Q==="TRASLADO_A_EPS"||Q==="TAE"?"TAE":Q==="TRASLADO_DESDE_AFP"||Q==="TDP"?"TDP":Q==="TRASLADO_A_AFP"||Q==="TAP"?"TAP":Q==="AJUSTE_SALARIAL"||Q==="VSP"||Q==="VARIACION_SALARIO"?"VSP":Q.startsWith("HORA_EXTRA")||Q.startsWith("RECARGO")||Q==="COMISION"||Q==="BONIFICACION"||Q==="VST"?"VST":Q==="VCT"||Q==="VARIACION_CENTRO_TRABAJO"?"VCT":Q==="LICENCIA_NO_REMUNERADA"||Q==="PERMISO_NO_REMUNERADO"||Q==="SUSPENSION"||Q==="SLN"?"SLN":Q==="INCAPACIDAD_ENFERMEDAD_GENERAL"||Q==="INCAPACIDAD"||Q==="IGE"?"IGE":Q==="LICENCIA_MATERNIDAD"||Q==="LICENCIA_PATERNIDAD"||Q==="LMA"?"LMA":Q==="VACACIONES"||Q==="VAC"?"VAC":Q==="AVP"||Q==="APORTE_VOLUNTARIO_PENSION"?"AVP":Q==="INCAPACIDAD_ACCIDENTE_TRABAJO"||Q==="INCAPACIDAD_ENFERMEDAD_PROFESION"||Q==="IRL"?"IRL":Q:""},L=new Map;for(const u of x){const Q=u.employee_id||((s=(a=u.expand)==null?void 0:a.employee_id)==null?void 0:s.id)||"";if(!Q)continue;const te=((r=u.expand)==null?void 0:r.employee_id)||{},me=Ue(p,Q);if(!L.has(Q)){const Ce=me.tercero_pension_id||"",Ve=me.tercero_salud_id||"",Xe=me.tercero_caja_id||"",nt=((t=g.get(Ce))==null?void 0:t.name)||(Ce?"Fondo Pensión":"NO ASIGNADO"),At=((i=g.get(Ve))==null?void 0:i.name)||(Ve?"EPS":"NO ASIGNADO"),bt=((d=g.get(Xe))==null?void 0:d.name)||(Xe?"CCF":"NO ASIGNADO"),wt=me.arl_risk_level||u.arl_risk_level||1,Et=st[wt]||.00522,xt=`${n(Et*100)}%`;L.set(Q,{empId:Q,doc:te.doc_number||te.numeroDocumento||u.employee_id||"—",name:te.name||(te.first_name?`${te.first_name} ${te.last_name||""}`:"Empleado"),noveltySet:new Set,novedad:"NO",horasExtrasHoras:0,horasExtrasMonto:0,otDetalleParts:[],comisionesMonto:0,diasLaborados:0,diasCotizados:0,diasAfp:0,diasEps:0,diasArp:0,diasCcf:0,adminPension:nt,ibcPension:0,aportePension:0,adminSalud:At,ibcSalud:0,aporteSalud:0,adminCajas:bt,vacacionesRetiro:0,ibcCajas:0,aporteCajas:0,tarifaRiesgos:xt,ibcRiesgos:0,aporteRiesgos:0,aporteSena:0,aporteIcbf:0,esap:0,aporteMinisterio:0,fondoSolidaridad:0,retencionFuente:0,totalEmpPila:0,totalAportesEmpleado:0})}const W=L.get(Q),_e=v.get(Q)||[];let fe=!1,ye=0;_e.forEach(Ce=>{const Ve=I(Ce.type);Ve&&(W.noveltySet.add(Ve),Ve==="SLN"&&(fe=!0,ye+=Number(Ce.qty||0)))});const U=ht(u),de=U.total_amount||n(Number(u.overtime||0));let xe=0;U.breakdown&&Array.isArray(U.breakdown)&&U.breakdown.forEach(Ce=>{(Ce.hours>0||Ce.amount>0)&&(xe+=Ce.hours||0,W.otDetalleParts.push(`${Ce.hours}h ${Ce.key.toUpperCase()} ($${fmt(Ce.amount||0)})`))}),de>0&&W.noveltySet.add("VST");const Ee=yt(u),ke=n(Number(Ee.comisiones||0));ke>0&&W.noveltySet.add("VST");const Oe=n(Number(Ee.incapacidades||0)),Pe=n(Number(Ee.licencias||0)),Be=n(Number(Ee.vacaciones_disfrutadas||0)),oe=n(Number(Ee.ajuste_salarial||0)),ze=n(Number(Ee.bonificacion||0));Oe>0&&W.noveltySet.add("IGE"),Pe>0&&W.noveltySet.add("SLN"),Be>0&&W.noveltySet.add("VAC"),(ze>0||oe>0)&&W.noveltySet.add("VST");const Se=u.days_worked!==void 0&&u.days_worked!==null&&!isNaN(Number(u.days_worked))?Number(u.days_worked):30,Ie=(()=>{try{return JSON.parse(u.notes||"{}").payroll_meta||{}}catch{return{}}})();Number(Ie.dias_licencia_no_rem||0)>0?(fe=!0,ye=Math.max(ye,Number(Ie.dias_licencia_no_rem)),W.noveltySet.add("SLN")):Ie.dias_periodo_base&&Number(Ie.dias_periodo_base)>Se&&Ie.ibc_ss&&(fe=!0,ye=Math.max(ye,Number(Ie.dias_periodo_base)-Se),W.noveltySet.add("SLN"));const Le=me.start_date||te.hire_date||"",Je=me.end_date||te.termination_date||"";Le&&Le.startsWith(h)&&W.noveltySet.add("ING"),Je&&Je.startsWith(h)&&W.noveltySet.add("RET");const Ae=n((u.salary_base||0)/30*Se),Fe=n(Ae+de+ke+Oe+Pe+Be+oe+ze),We=me.is_pensioner?0:fe?Math.min(30,Se+ye):Se,Qe=fe?Math.min(30,Se+ye):Se,ge=fe?Ie.ibc_ss||Ie.ibc_pension?n(Ie.ibc_ss||Ie.ibc_pension):n(Number(u.salary_base||0)+de+ke+oe+ze):Fe,we=me.is_pensioner?0:ge,Ge=u.deduction_health||0,tt=u.employer_health||0,ot=u.deduction_pension||0,ve=u.employer_pension||0,$e=n((u.solidarity_fund||0)+(u.solidarity_fund?0:Ie.solidarity_fund||0)),pe=u.employer_arl||0,Ne=u.caja_comp||0,ue=u.sena||0,he=u.icbf||0;W.horasExtrasMonto+=de,W.horasExtrasHoras+=xe,W.comisionesMonto+=ke,W.diasLaborados+=Se,W.diasCotizados+=fe?Math.min(30,Se+ye):Se,W.diasAfp+=We,W.diasEps+=Qe,W.diasArp+=Se,W.diasCcf+=Se;const Re=!!p.company_rules.exempt_sena_icbf&&Fe<p.company_rules.smmlv*10,je=Re?0:ue,Me=Re?0:he,Ze=n(Ge+(Re?0:tt));W.ibcPension+=we,W.aportePension+=n(ot+ve+$e),W.ibcSalud+=ge,W.aporteSalud+=Ze;const Ke=n(Number(Ie.vacaciones_compensadas_retiro||Ie.vacaciones_retiro||Ee.vacaciones_compensadas_retiro||0)),it=n(Ie.ibc_cajas?Number(Ie.ibc_cajas):Fe+Ke),at=Ne>0?Ne:n(it*.04);W.vacacionesRetiro=n((W.vacacionesRetiro||0)+Ke),Ke>0&&W.noveltySet.add("RET"),W.ibcCajas+=it,W.aporteCajas+=at,W.ibcRiesgos+=Fe,W.aporteRiesgos+=pe,W.aporteSena+=je,W.aporteIcbf+=Me,W.esap+=0,W.aporteMinisterio+=0,W.fondoSolidaridad+=$e;const lt=(()=>{var Ce;try{return((Ce=JSON.parse(u.notes||"{}").payroll_meta)==null?void 0:Ce.withholding_tax)||0}catch{return 0}})();W.retencionFuente+=n(u.withholding_tax||0||lt),W.totalAportesEmpleado+=n(Ge+ot+$e)}const k=Array.from(L.values()).map(u=>{const Q=Array.from(u.noveltySet);u.novedad=Q.length>0?Q.join(", "):"NO",u.horasExtrasMonto=n(u.horasExtrasMonto),u.horasExtrasHoras=n(u.horasExtrasHoras),u.comisionesMonto=n(u.comisionesMonto);const te=Array.from(new Set(u.otDetalleParts));return u.horasExtrasDetalle=te.length>0?te.join(" | "):u.horasExtrasHoras>0?`${u.horasExtrasHoras} hrs ($${fmt(u.horasExtrasMonto)})`:"—",u.diasLaborados=Math.min(30,u.diasLaborados),u.diasCotizados=Math.min(30,u.diasCotizados),u.diasAfp=Math.min(30,u.diasAfp),u.diasEps=Math.min(30,u.diasEps),u.diasArp=Math.min(30,u.diasArp),u.diasCcf=Math.min(30,u.diasCcf),u.ibcPension=n(u.ibcPension),u.aportePension=n(u.aportePension),u.ibcSalud=n(u.ibcSalud),u.aporteSalud=n(u.aporteSalud),u.ibcCajas=n(u.ibcCajas),u.aporteCajas=n(u.aporteCajas),u.ibcRiesgos=n(u.ibcRiesgos),u.aporteRiesgos=n(u.aporteRiesgos),u.aporteSena=n(u.aporteSena),u.aporteIcbf=n(u.aporteIcbf),u.esap=n(u.esap),u.aporteMinisterio=n(u.aporteMinisterio),u.fondoSolidaridad=n(u.fondoSolidaridad),u.retencionFuente=n(u.retencionFuente),u.totalAportesEmpleado=n(u.totalAportesEmpleado),u.totalEmpPila=n(u.aporteSalud+u.aportePension+u.aporteRiesgos+u.aporteCajas+u.aporteSena+u.aporteIcbf+u.esap+u.aporteMinisterio),u});let m=0,D=0,S=0,O=0,C=0,R=0,B=0,j=0,q=0,J=0,G=0,re=0,ne=0,ce=0,K=0,c=0,E=0,z=0,P=0;k.forEach(u=>{ne+=u.horasExtrasMonto,ce+=u.horasExtrasHoras,K+=u.comisionesMonto,m+=u.ibcPension,D+=u.aportePension,S+=u.ibcSalud,O+=u.aporteSalud,C+=u.ibcCajas,R+=u.aporteCajas,B+=u.ibcRiesgos,j+=u.aporteRiesgos,q+=u.aporteSena,J+=u.aporteIcbf,G+=u.esap,re+=u.aporteMinisterio,c+=u.totalEmpPila,E+=u.totalAportesEmpleado,z+=u.fondoSolidaridad,P+=u.retencionFuente});const F=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:""},V=await pb.listAll("settings",{filter:'key="company" || key="company_name" || key="company_nit" || key="company_dv"'}).catch(()=>[]);let X=F.companyName||"EMPRESA",Z=F.companyNit||"";const Y=V.find(u=>u.key==="company");if(Y)try{const u=typeof Y.value=="string"?JSON.parse(Y.value):Y.value;X=u.name||u.razon_social||X,Z=u.nit||Z}catch{}const H=V.find(u=>u.key==="company_name"),ae=V.find(u=>u.key==="company_nit"),M=V.find(u=>u.key==="company_dv");if(H!=null&&H.value&&(X=String(H.value).trim()),ae!=null&&ae.value){Z=String(ae.value).trim();const u=String((M==null?void 0:M.value)||"").trim();Z&&u&&!Z.includes("-")&&(Z=`${Z}-${u}`)}const se=["","Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"][o]||String(o),le=`
      <div class="space-y-4 text-left text-xs" id="printable-pila-report">
        <div class="flex flex-wrap justify-between items-center bg-gray-50 p-3 rounded-xl border">
          <div>
            <h3 class="font-bold text-sm text-gray-800">PLANILLA DE REVISIÓN DE SEGURIDAD SOCIAL Y PARAFISCALES (PILA)</h3>
            <p class="text-gray-500">Período Acumulado: <strong>${se} / ${e}</strong> — Empleados Consolidados: <strong>${k.length}</strong></p>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-outline btn-sm text-emerald-700 font-bold" id="btn-export-pila-excel"><i class="fas fa-file-excel mr-1"></i>Exportar a Excel (25+ Campos)</button>
            <button class="btn btn-primary btn-sm font-bold" id="btn-export-pila-pdf"><i class="fas fa-file-pdf mr-1"></i>Imprimir / Exportar a PDF</button>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-6 gap-2 text-center font-semibold">
          <div class="bg-blue-50 p-2 rounded-lg border border-blue-100"><div class="text-gray-400 text-3xs">TOTAL IBC</div><div class="text-blue-900 text-xs font-bold">${fmt(S)}</div></div>
          <div class="bg-indigo-50 p-2 rounded-lg border border-indigo-100"><div class="text-gray-400 text-3xs">HORAS EXTRAS / COMIS.</div><div class="text-indigo-900 text-xs font-bold">${fmt(ne+K)}</div></div>
          <div class="bg-emerald-50 p-2 rounded-lg border border-emerald-100"><div class="text-gray-400 text-3xs">TOTAL SALUD</div><div class="text-emerald-900 text-xs font-bold">${fmt(O)}</div></div>
          <div class="bg-purple-50 p-2 rounded-lg border border-purple-100"><div class="text-gray-400 text-3xs">TOTAL PENSIÓN</div><div class="text-purple-900 text-xs font-bold">${fmt(D)}</div></div>
          <div class="bg-amber-50 p-2 rounded-lg border border-amber-100"><div class="text-gray-400 text-3xs">TOTAL ARL</div><div class="text-amber-900 text-xs font-bold">${fmt(j)}</div></div>
          <div class="bg-emerald-100 p-2 rounded-lg border border-emerald-300"><div class="text-emerald-800 text-3xs">TOTAL PLANILLA PILA</div><div class="text-emerald-950 text-sm font-bold">${fmt(c)}</div></div>
        </div>

        <div class="overflow-x-auto border rounded-xl bg-white max-h-96">
          <table class="data-table text-xs whitespace-nowrap">
            <thead>
              <tr class="bg-gray-100 text-gray-700">
                <th class="sticky left-0 bg-gray-100 z-10">Empleado / Cédula</th>
                <th class="text-center">Novedad</th>
                <th class="text-right">Horas Extras / Recargos</th>
                <th class="text-right">Comisiones</th>
                <th class="text-center">Días (Lab/Cot)</th>
                <th class="text-center">Días (AFP/EPS/ARP/CCF)</th>
                <th>Administrador Pensión</th>
                <th class="text-right">IBC Pensión</th>
                <th class="text-right">Aporte Pensión</th>
                <th>Administrador Salud</th>
                <th class="text-right">IBC Salud</th>
                <th class="text-right">Aporte Salud</th>
                <th>Administrador Cajas</th>
                <th class="text-right">IBC Cajas</th>
                <th class="text-right">Aporte Cajas</th>
                <th class="text-center">Tarifa ARL</th>
                <th class="text-right">IBC Riesgos</th>
                <th class="text-right">Aporte Riesgos</th>
                <th class="text-right">Aporte SENA</th>
                <th class="text-right">Aporte ICBF</th>
                <th class="text-right">ESAP</th>
                <th class="text-right">Aporte Ministerio</th>
                <th class="text-right text-violet-900">Fondo Solidaridad</th>
                <th class="text-right text-rose-900">Reten. Fuente</th>
                <th class="text-right font-bold text-indigo-900">Aportes Empleado ($)</th>
                <th class="text-right font-bold text-emerald-900">Total PILA ($)</th>
              </tr>
            </thead>
            <tbody>
              ${k.map(u=>`
                <tr>
                  <td class="sticky left-0 bg-white z-10 border-r">
                    <div class="font-semibold text-gray-800">${esc(u.name)}</div>
                    <div class="text-gray-400 text-3xs">${esc(u.doc)}</div>
                  </td>
                  <td class="text-center">
                    <span class="badge ${u.novedad!=="NO"&&u.novedad!=="No"?"badge-amber font-bold":"badge-gray"}">${esc(u.novedad)}</span>
                  </td>
                  <td class="text-right">
                    <div class="font-semibold ${u.horasExtrasMonto>0?"text-indigo-900":"text-gray-400"}">${fmt(u.horasExtrasMonto)}</div>
                    <div class="text-gray-400 text-3xs" title="${esc(u.horasExtrasDetalle)}">${esc(u.horasExtrasDetalle)}</div>
                  </td>
                  <td class="text-right font-semibold ${u.comisionesMonto>0?"text-blue-900":"text-gray-400"}">
                    ${fmt(u.comisionesMonto)}
                  </td>
                  <td class="text-center font-mono">${u.diasLaborados} / ${u.diasCotizados}</td>
                  <td class="text-center font-mono text-3xs text-gray-600">${u.diasAfp} / ${u.diasEps} / ${u.diasArp} / ${u.diasCcf}</td>
                  <td>${esc(u.adminPension)}</td>
                  <td class="text-right font-mono">${fmt(u.ibcPension)}</td>
                  <td class="text-right font-semibold text-purple-900">${fmt(u.aportePension)}</td>
                  <td>${esc(u.adminSalud)}</td>
                  <td class="text-right font-mono">${fmt(u.ibcSalud)}</td>
                  <td class="text-right font-semibold text-emerald-900">${fmt(u.aporteSalud)}</td>
                  <td>${esc(u.adminCajas)}</td>
                  <td class="text-right font-mono">
                    <div>${fmt(u.ibcCajas)}</div>
                    ${u.vacacionesRetiro>0?`<div class="text-3xs text-emerald-700 font-bold" title="Incluye vacaciones compensadas en retiro según Art. 17 Ley 21/1982">+${fmt(u.vacacionesRetiro)} Vac. Retiro</div>`:""}
                  </td>
                  <td class="text-right font-mono font-semibold text-emerald-900">${fmt(u.aporteCajas)}</td>
                  <td class="text-center font-mono text-xs">${esc(u.tarifaRiesgos)}</td>
                  <td class="text-right font-mono">${fmt(u.ibcRiesgos)}</td>
                  <td class="text-right font-semibold text-amber-900">${fmt(u.aporteRiesgos)}</td>
                  <td class="text-right font-mono">${fmt(u.aporteSena)}</td>
                  <td class="text-right font-mono">${fmt(u.aporteIcbf)}</td>
                  <td class="text-right font-mono">${fmt(u.esap)}</td>
                  <td class="text-right font-mono">${fmt(u.aporteMinisterio)}</td>
                  <td class="text-right font-semibold text-violet-900">${fmt(u.fondoSolidaridad)}</td>
                  <td class="text-right font-semibold text-rose-900">${fmt(u.retencionFuente)}</td>
                  <td class="text-right font-semibold text-indigo-900">${fmt(u.totalAportesEmpleado)}</td>
                  <td class="text-right font-bold text-emerald-800 text-sm">${fmt(u.totalEmpPila)}</td>
                </tr>
              `).join("")}
            </tbody>
            <tfoot>
              <tr class="bg-gray-100 font-bold border-t">
                <td colspan="2" class="sticky left-0 bg-gray-100 z-10">TOTALES CONSOLIDADOS (${k.length} Empleados)</td>
                <td class="text-right text-indigo-900">${fmt(ne)}</td>
                <td class="text-right text-blue-900">${fmt(K)}</td>
                <td colspan="2">—</td>
                <td>—</td>
                <td class="text-right">${fmt(m)}</td>
                <td class="text-right text-purple-900">${fmt(D)}</td>
                <td>—</td>
                <td class="text-right">${fmt(S)}</td>
                <td class="text-right text-emerald-900">${fmt(O)}</td>
                <td>—</td>
                <td class="text-right">${fmt(C)}</td>
                <td class="text-right">${fmt(R)}</td>
                <td>—</td>
                <td class="text-right">${fmt(B)}</td>
                <td class="text-right text-amber-900">${fmt(j)}</td>
                <td class="text-right">${fmt(q)}</td>
                <td class="text-right">${fmt(J)}</td>
                <td class="text-right">${fmt(G)}</td>
                <td class="text-right">${fmt(re)}</td>
                <td class="text-right text-violet-900 font-bold">${fmt(z)}</td>
                <td class="text-right text-rose-900 font-bold">${fmt(P)}</td>
                <td class="text-right text-indigo-950 font-bold">${fmt(E)}</td>
                <td class="text-right text-emerald-950 text-sm">${fmt(c)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;openModal(`Planilla PILA de Revisión — ${se} ${e}`,le,'<button class="btn btn-primary" onclick="closeModal()">Cerrar</button>',!0),(l=$("#btn-export-pila-pdf"))==null||l.addEventListener("click",()=>{const u={name:X,nit:Z},Q={totIbcSalud:S,totAporteSalud:O,totIbcPension:m,totAportePension:D,totIbcRiesgos:B,totAporteRiesgos:j,totIbcCajas:C,totAporteCajas:R,totSena:q,totIcbf:J,totEsap:G,totMinisterio:re,totFondoSolidaridad:z,totRetencionFuente:P,totHorasExtrasMonto:ne,totHorasExtrasHoras:ce,totComisionesMonto:K,totParafiscales:R+q+J+G+re,totPilaGlobal:c,totAportesEmpleado:E};Ua(se,e,k,Q,u)}),(b=$("#btn-export-pila-excel"))==null||b.addEventListener("click",()=>{const u=k.map(te=>({identificacion_empleado:te.doc,nombre_empleado:te.name,novedad:te.novedad,horas_extras_cant:te.horasExtrasHoras,horas_extras_monto:te.horasExtrasMonto,horas_extras_detalle:te.horasExtrasDetalle,comisiones_monto:te.comisionesMonto,dias_laborados:te.diasLaborados,dias_cotizados:te.diasCotizados,dias_afp:te.diasAfp,dias_eps:te.diasEps,dias_arp:te.diasArp,dias_ccf:te.diasCcf,admin_pension:te.adminPension,ibc_pension:te.ibcPension,aporte_pension:te.aportePension,admin_salud:te.adminSalud,ibc_salud:te.ibcSalud,aporte_salud:te.aporteSalud,admin_cajas:te.adminCajas,vacaciones_compensadas_retiro:te.vacacionesRetiro||0,ibc_cajas:te.ibcCajas,aporte_cajas:te.aporteCajas,tarifa_arl:te.tarifaRiesgos,ibc_riesgos:te.ibcRiesgos,aporte_riesgos:te.aporteRiesgos,aporte_sena:te.aporteSena,aporte_icbf:te.aporteIcbf,esap:te.esap,aporte_ministerio:te.aporteMinisterio,fondo_solidaridad:te.fondoSolidaridad,retencion_fuente:te.retencionFuente,aportes_empleado:te.totalAportesEmpleado,total_pila:te.totalEmpPila}));u.push({identificacion_empleado:"TOTALES",nombre_empleado:"TOTAL CONSOLIDADO",novedad:"",horas_extras_cant:ce,horas_extras_monto:ne,horas_extras_detalle:"",comisiones_monto:K,dias_laborados:k.reduce((te,me)=>te+me.diasLaborados,0),dias_cotizados:k.reduce((te,me)=>te+me.diasCotizados,0),dias_afp:k.reduce((te,me)=>te+me.diasAfp,0),dias_eps:k.reduce((te,me)=>te+me.diasEps,0),dias_arp:k.reduce((te,me)=>te+me.diasArp,0),dias_ccf:k.reduce((te,me)=>te+me.diasCcf,0),admin_pension:"",ibc_pension:m,aporte_pension:D,admin_salud:"",ibc_salud:S,aporte_salud:O,admin_cajas:"",vacaciones_compensadas_retiro:k.reduce((te,me)=>te+(me.vacacionesRetiro||0),0),ibc_cajas:C,aporte_cajas:R,tarifa_arl:"",ibc_riesgos:B,aporte_riesgos:j,aporte_sena:q,aporte_icbf:J,esap:G,aporte_ministerio:re,fondo_solidaridad:z,retencion_fuente:P,aportes_empleado:E,total_pila:c});const Q=[{key:"identificacion_empleado",label:"Identificación Empleado"},{key:"nombre_empleado",label:"Nombre Completo Empleado"},{key:"novedad",label:"Novedad PILA"},{key:"horas_extras_cant",label:"Horas Extras (Cant. Horas)"},{key:"horas_extras_monto",label:"Horas Extras ($)"},{key:"horas_extras_detalle",label:"Detalle Horas Extras"},{key:"comisiones_monto",label:"Comisiones ($)"},{key:"dias_laborados",label:"Días Laborados"},{key:"dias_cotizados",label:"Días Cotizados"},{key:"dias_afp",label:"Días a Pagar AFP"},{key:"dias_eps",label:"Días a Pagar EPS"},{key:"dias_arp",label:"Días a Pagar ARP"},{key:"dias_ccf",label:"Días a Pagar CCF"},{key:"admin_pension",label:"Administrador Pensión"},{key:"ibc_pension",label:"IBC Pensión ($)"},{key:"aporte_pension",label:"Aporte Pensión ($)"},{key:"admin_salud",label:"Administrador Salud"},{key:"ibc_salud",label:"IBC Salud ($)"},{key:"aporte_salud",label:"Aporte Salud ($)"},{key:"admin_cajas",label:"Administrador Cajas"},{key:"vacaciones_compensadas_retiro",label:"Vacaciones Compensadas Retiro ($ - Art. 17 Ley 21/1982)"},{key:"ibc_cajas",label:"IBC Cajas ($ - Incluye Vac. Retiro)"},{key:"aporte_cajas",label:"Aporte Cajas (4% - $)"},{key:"tarifa_arl",label:"Tarifa Riesgos ARL"},{key:"ibc_riesgos",label:"IBC Riesgos ($)"},{key:"aporte_riesgos",label:"Aporte Riesgos ($)"},{key:"aporte_sena",label:"Aportes SENA ($)"},{key:"aporte_icbf",label:"Aporte ICBF ($)"},{key:"esap",label:"ESAP ($)"},{key:"aporte_ministerio",label:"Aporte Ministerio ($)"},{key:"fondo_solidaridad",label:"Fondo de Solidaridad ($)"},{key:"retencion_fuente",label:"Retención en la Fuente ($)"},{key:"aportes_empleado",label:"Aportes Empleado ($)"},{key:"total_pila",label:"Total PILA ($)"}];typeof window.exportToExcel=="function"?window.exportToExcel(u,Q,`Planilla_PILA_Revision_${se}_${e}`):showToast("La función de exportación a Excel no está disponible.","error")})}catch(_){showToast(`Error al generar planilla de revisión: ${_.message}`,"error")}}function Ua(e,o,a,s,r){const t=new Date,i=t.toLocaleDateString("es-CO")+" "+t.toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"}),d=`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Planilla PILA de Revisión — ${e} ${o}</title>
  <style>
    @page {
      size: letter landscape;
      margin: 8mm 10mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      font-size: 8pt;
      color: #1f2937;
      margin: 0;
      padding: 0;
      background: #fff;
    }
    .header-container {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #0f766e;
      padding-bottom: 6px;
      margin-bottom: 8px;
    }
    .company-title {
      font-size: 13pt;
      font-weight: 800;
      color: #0f766e;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .report-title {
      font-size: 10.5pt;
      font-weight: 700;
      color: #1e293b;
      margin-top: 2px;
    }
    .meta-text {
      font-size: 8pt;
      color: #64748b;
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 6px;
      margin-bottom: 8px;
    }
    .kpi-card {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 5px;
      text-align: center;
    }
    .kpi-card.highlight {
      background-color: #f0fdf4;
      border-color: #86efac;
    }
    .kpi-label {
      font-size: 6.5pt;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
    }
    .kpi-value {
      font-size: 8.5pt;
      font-weight: 800;
      color: #0f172a;
      margin-top: 2px;
    }
    .kpi-card.highlight .kpi-value {
      color: #166534;
      font-size: 9.5pt;
    }
    table.pila-pdf-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 7pt;
    }
    table.pila-pdf-table th, table.pila-pdf-table td {
      border: 1px solid #cbd5e1;
      padding: 3px 4px;
      vertical-align: middle;
    }
    table.pila-pdf-table th {
      background-color: #f1f5f9;
      color: #334155;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 6pt;
      text-align: center;
    }
    table.pila-pdf-table tr:nth-child(even) td {
      background-color: #f8fafc;
    }
    .text-left { text-align: left; }
    .text-center { text-align: center; }
    .text-right { text-align: right; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    .font-bold { font-weight: 700; }
    .badge-pdf {
      display: inline-block;
      padding: 1px 3px;
      border-radius: 3px;
      font-size: 6pt;
      font-weight: 700;
    }
    .badge-pdf-amber { background-color: #fef3c7; color: #92400e; }
    .badge-pdf-gray { background-color: #f1f5f9; color: #64748b; }

    .tfoot-row td {
      background-color: #e2e8f0 !important;
      font-weight: 800;
      font-size: 7.5pt;
      border-top: 2px solid #0f766e;
    }
    .signatures-container {
      margin-top: 15px;
      display: flex;
      justify-content: space-between;
      page-break-inside: avoid;
    }
    .signature-box {
      width: 42%;
      border-top: 1px solid #94a3b8;
      padding-top: 4px;
      text-align: center;
      font-size: 7.5pt;
      color: #475569;
    }
    @media print {
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="background:#1e293b; color:#fff; padding:8px 12px; text-align:center; margin-bottom:10px; border-radius:6px; font-size:12px;">
    <button onclick="window.print()" style="background:#0f766e; color:#fff; border:none; padding:6px 14px; border-radius:4px; font-weight:bold; cursor:pointer;">
      🖨️ Imprimir / Guardar como PDF
    </button>
    <span style="margin-left:12px; opacity:0.85;">Recomendado: Orientación <strong>Horizontal (Landscape)</strong> en tamaño Carta/A4.</span>
  </div>

  <div class="header-container">
    <div>
      <div class="company-title">${esc(r.name)}</div>
      <div class="meta-text">${r.nit?"NIT: "+esc(r.nit):""}</div>
      <div class="report-title">PLANILLA DE REVISIÓN DE SEGURIDAD SOCIAL Y PARAFISCALES (PILA)</div>
      <div class="meta-text">Nómina Electrónica DIAN — Resumen Acumulado Mensual por Empleado</div>
    </div>
    <div class="text-right">
      <div class="meta-text">Período: <strong>${e} / ${o}</strong></div>
      <div class="meta-text">Empleados Consolidados: <strong>${a.length}</strong></div>
      <div class="meta-text">Generado: ${i}</div>
    </div>
  </div>

  <div class="kpi-grid">
    <div class="kpi-card"><div class="kpi-label">TOTAL IBC</div><div class="kpi-value">${fmt(s.totIbcSalud)}</div></div>
    <div class="kpi-card"><div class="kpi-label">HORAS EXTRAS / COMIS.</div><div class="kpi-value" style="color:#3730a3;">${fmt((s.totHorasExtrasMonto||0)+(s.totComisionesMonto||0))}</div></div>
    <div class="kpi-card"><div class="kpi-label">TOTAL SALUD</div><div class="kpi-value">${fmt(s.totAporteSalud)}</div></div>
    <div class="kpi-card"><div class="kpi-label">TOTAL PENSIÓN</div><div class="kpi-value">${fmt(s.totAportePension)}</div></div>
    <div class="kpi-card"><div class="kpi-label">TOTAL ARL</div><div class="kpi-value">${fmt(s.totAporteRiesgos)}</div></div>
    <div class="kpi-card highlight"><div class="kpi-label">TOTAL PLANILLA PILA</div><div class="kpi-value">${fmt(s.totPilaGlobal)}</div></div>
  </div>

  <table class="pila-pdf-table">
    <thead>
      <tr>
        <th style="width:9%;">Empleado / Cédula</th>
        <th style="width:3.5%;">Nov.</th>
        <th style="width:6.5%;">Horas Extras / Recargos</th>
        <th style="width:4.5%;">Comisiones</th>
        <th style="width:3%;">Días</th>
        <th style="width:3.5%;">Entidades</th>
        <th style="width:6.5%;">Fondo Pensión</th>
        <th style="width:4.5%;">IBC Pensión</th>
        <th style="width:4.5%;">Aporte Pensión</th>
        <th style="width:6.5%;">EPS Salud</th>
        <th style="width:4.5%;">IBC Salud</th>
        <th style="width:4.5%;">Aporte Salud</th>
        <th style="width:5.5%;">Caja CCF</th>
        <th style="width:4.5%;">IBC Cajas</th>
        <th style="width:4%;">Aporte Cajas</th>
        <th style="width:3%;">ARL %</th>
        <th style="width:4%;">Aporte ARL</th>
        <th style="width:3%;">SENA</th>
        <th style="width:3%;">ICBF</th>
        <th style="width:3.5%;">F.Solidar.</th>
        <th style="width:4.5%;">Aportes Emp.</th>
        <th style="width:5%;">Total PILA</th>
      </tr>
    </thead>
    <tbody>
      ${a.map(b=>`
        <tr>
          <td class="text-left font-bold">
            <div>${esc(b.name)}</div>
            <div style="font-size:6pt; color:#64748b; font-weight:normal;">${esc(b.doc)}</div>
          </td>
          <td class="text-center">
            <span class="badge-pdf ${b.novedad!=="NO"&&b.novedad!=="No"?"badge-pdf-amber":"badge-pdf-gray"}">${esc(b.novedad)}</span>
          </td>
          <td class="text-right font-mono">
            <div style="font-weight:bold; color:${b.horasExtrasMonto>0?"#3730a3":"#64748b"};">${fmt(b.horasExtrasMonto)}</div>
            <div style="font-size:5.5pt; color:#64748b;">${esc(b.horasExtrasDetalle)}</div>
          </td>
          <td class="text-right font-mono font-bold" style="color:${b.comisionesMonto>0?"#1e3a8a":"#64748b"};">
            ${fmt(b.comisionesMonto)}
          </td>
          <td class="text-center font-mono">${b.diasLaborados}/${b.diasCotizados}</td>
          <td class="text-center font-mono" style="font-size:6pt;">${b.diasAfp}/${b.diasEps}/${b.diasArp}/${b.diasCcf}</td>
          <td class="text-left">${esc(b.adminPension)}</td>
          <td class="text-right font-mono">${fmt(b.ibcPension)}</td>
          <td class="text-right font-mono font-bold" style="color:#581c87;">${fmt(b.aportePension)}</td>
          <td class="text-left">${esc(b.adminSalud)}</td>
          <td class="text-right font-mono">${fmt(b.ibcSalud)}</td>
          <td class="text-right font-mono font-bold" style="color:#065f46;">${fmt(b.aporteSalud)}</td>
          <td class="text-left">${esc(b.adminCajas)}</td>
          <td class="text-right font-mono">
            <div>${fmt(b.ibcCajas)}</div>
            ${b.vacacionesRetiro>0?`<div style="font-size:5.5pt; color:#166534; font-weight:bold;">(+${fmt(b.vacacionesRetiro)} Vac.Ret)</div>`:""}
          </td>
          <td class="text-right font-mono font-bold" style="color:#065f46;">${fmt(b.aporteCajas)}</td>
          <td class="text-center font-mono">${esc(b.tarifaRiesgos)}</td>
          <td class="text-right font-mono font-bold" style="color:#92400e;">${fmt(b.aporteRiesgos)}</td>
          <td class="text-right font-mono">${fmt(b.aporteSena)}</td>
          <td class="text-right font-mono">${fmt(b.aporteIcbf)}</td>
          <td class="text-right font-mono font-bold" style="color:#6d28d9;">${fmt(b.fondoSolidaridad)}</td>
          <td class="text-right font-mono font-bold" style="color:#312e81;">${fmt(b.totalAportesEmpleado)}</td>
          <td class="text-right font-mono font-bold" style="color:#064e3b; font-size:7.5pt;">${fmt(b.totalEmpPila)}</td>
        </tr>
      `).join("")}
    </tbody>
    <tfoot>
      <tr class="tfoot-row">
        <td colspan="2" class="text-left">TOTALES CONSOLIDADOS (${a.length} EMPLEADOS)</td>
        <td class="text-right font-mono" style="color:#3730a3;">${fmt(s.totHorasExtrasMonto||0)}</td>
        <td class="text-right font-mono" style="color:#1e3a8a;">${fmt(s.totComisionesMonto||0)}</td>
        <td colspan="2" class="text-center">—</td>
        <td class="text-center">—</td>
        <td class="text-right font-mono">${fmt(s.totIbcPension)}</td>
        <td class="text-right font-mono" style="color:#581c87;">${fmt(s.totAportePension)}</td>
        <td class="text-center">—</td>
        <td class="text-right font-mono">${fmt(s.totIbcSalud)}</td>
        <td class="text-right font-mono" style="color:#065f46;">${fmt(s.totAporteSalud)}</td>
        <td class="text-center">—</td>
        <td class="text-right font-mono">${fmt(s.totIbcCajas)}</td>
        <td class="text-right font-mono">${fmt(s.totAporteCajas)}</td>
        <td class="text-center">—</td>
        <td class="text-right font-mono" style="color:#92400e;">${fmt(s.totAporteRiesgos)}</td>
        <td class="text-right font-mono">${fmt(s.totSena)}</td>
        <td class="text-right font-mono">${fmt(s.totIcbf)}</td>
        <td class="text-right font-mono" style="color:#6d28d9;">${fmt(s.totFondoSolidaridad||0)}</td>
        <td class="text-right font-mono" style="color:#312e81;">${fmt(s.totAportesEmpleado)}</td>
        <td class="text-right font-mono" style="color:#064e3b; font-size:8pt;">${fmt(s.totPilaGlobal)}</td>
      </tr>
    </tfoot>
  </table>

  <div class="signatures-container">
    <div class="signature-box">
      <br><br>
      <strong>Elaborado por / Liquidación de Nómina</strong><br>
      Firma y Cédula
    </div>
    <div class="signature-box">
      <br><br>
      <strong>Revisado y Aprobado / Contabilidad y Gerencia</strong><br>
      Firma, Cédula y T.P.
    </div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 400);
    };
  <\/script>
</body>
</html>`,l=window.open("","_blank","width=1200,height=800,scrollbars=yes");if(!l){showToast("El navegador bloqueó la ventana emergente. Permite popups para esta página.","warning");return}l.document.write(d),l.document.close()}window.exportPlanillaPilaPdf=Ua;async function Ba(e,o){var a,s,r,t,i,d,l,b,_,h,w,y;try{const f=String(o).padStart(2,"0"),A=`${e}-${f}`,p=(await pb.listAll("payroll_periods")).filter(c=>(c.date_from||"").startsWith(A)||(c.date_to||"").startsWith(A));if(!p.length)return showToast(`No hay períodos de nómina registrados para ${o}/${e}.`,"warning");const g=p.map(c=>c.id).map(c=>`period_id="${pb.escapeFilterValue(c)}"`).join("||"),N=await pb.listAll("payroll_lines",{filter:g,expand:"employee_id"});if(!N.length)return showToast(`No se encontraron liquidaciones de nómina registradas para los períodos de ${o}/${e}.`,"warning");const{config:v}=await Ye(),I=await pb.listAll("third_parties",{filter:"active=true"}).catch(()=>[]),L=new Map(I.map(c=>[c.id,c])),k=await pb.listAll("payroll_novelties",{filter:g}).catch(()=>[]),m=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:""},D=await pb.listAll("settings",{filter:'key="company" || key="company_name" || key="company_nit" || key="company_dv"'}).catch(()=>[]);let S=m.companyName||"EMPRESA",O=m.companyNit||"";const C=D.find(c=>c.key==="company");if(C)try{const c=typeof C.value=="string"?JSON.parse(C.value):C.value;S=c.name||c.razon_social||S,O=c.nit||O}catch{}const R=D.find(c=>c.key==="company_name"),B=D.find(c=>c.key==="company_nit"),j=D.find(c=>c.key==="company_dv");if(R!=null&&R.value&&(S=String(R.value).trim()),B!=null&&B.value){O=String(B.value).trim();const c=String((j==null?void 0:j.value)||"").trim();O&&c&&!O.includes("-")&&(O=`${O}-${c}`)}const J=["","Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"][o]||String(o),G=[];let re=0,ne=0,ce=0;for(const c of N){const E=c.employee_id||((s=(a=c.expand)==null?void 0:a.employee_id)==null?void 0:s.id)||"";if(!E)continue;const z=((r=c.expand)==null?void 0:r.employee_id)||{},P=Ue(v,E),F=St(c),V=yt(c),X=ht(c),Z=p.find(ge=>ge.id===c.period_id)||{},Y=(Z.date_to||"").split("-"),H=Y.length===3?`${Y[2]}/${Y[1]}/${Y[0]}`:"",ae=c.days_worked!==void 0&&c.days_worked!==null&&!isNaN(Number(c.days_worked))?c.days_worked:15,M=Z.name||(Z.period_type?`${Z.period_type} (${ae}d)`:"Período Liquidado"),ee=k.filter(ge=>ge.employee_id===E),se=n((c.salary_base||0)/30*ae),le=ge=>{var we;return((we=X.breakdown)==null?void 0:we.find(Ge=>Ge.key===ge))||{hours:0,amount:0}},u=ee.filter(ge=>ge.type==="INCAPACIDAD_ENFERMEDAD_GENERAL"),Q=u.reduce((ge,we)=>ge+(we.qty||0),0),te=u.reduce((ge,we)=>ge+(we.amount||0),0),me=ee.filter(ge=>ge.type==="LICENCIA_MATERNIDAD"||ge.type==="LICENCIA_PATERNIDAD"),W=me.reduce((ge,we)=>ge+(we.qty||0),0),_e=me.reduce((ge,we)=>ge+(we.amount||0),0),fe=ee.filter(ge=>ge.type==="INCAPACIDAD_ACCIDENTE_TRABAJO"||ge.type==="INCAPACIDAD_ENFERMEDAD_PROFESION"),ye=fe.reduce((ge,we)=>ge+(we.qty||0),0),U=fe.reduce((ge,we)=>ge+(we.amount||0),0),de=ee.filter(ge=>ge.type==="LICENCIA_NO_REMUNERADA"||ge.type==="PERMISO_NO_REMUNERADO"||ge.type==="SUSPENSION"),xe=de.reduce((ge,we)=>ge+(we.qty||0),0),Ee=de.reduce((ge,we)=>ge+(we.amount||0),0),ke=((t=de[0])==null?void 0:t.date_from)||"",Oe=((i=de[0])==null?void 0:i.date_to)||"",Pe=n((V.alimentacion||0)+(V.rodamiento||0)+(V.aux_no_salariales||0)),Be=ee.filter(ge=>ge.type==="PRIMA_SERVICIOS").reduce((ge,we)=>ge+(we.amount||0),0),oe=ee.filter(ge=>ge.type==="CESANTIAS").reduce((ge,we)=>ge+(we.amount||0),0),ze=ee.filter(ge=>ge.type==="INTERESES_CESANTIAS").reduce((ge,we)=>ge+(we.amount||0),0),Se=n(se+(c.transport_allowance||0)+(X.total_amount||0)+(V.vacaciones_disfrutadas||0)+Be+oe+ze+(V.gastos_representacion||0)+(V.bonificacion||0)+(V.ajuste_salarial||0)+Pe+(V.comisiones||0)+(V.dotaciones||0)+(V.compensatorios||0)+(V.otros_ingresos||0)+(V.incapacidades||0)+(V.licencias||0)),Ie=F.solidarity_fund||c.solidarity_fund||0,Le=c.withholding_tax||F.withholding_tax||0,Je=n((c.deduction_health||0)+(c.deduction_pension||0)+Ie+Le+(V.embargo||0)+(V.libranza||0)+(V.prestamos||0)+(c.deduction_other||0)),Ae=n(Se-Je),Fe=c.deduction_health>0?n(c.deduction_health/.04):0,We=Ie>0&&Fe>0?n(Ie/Fe*100):0,Qe={periodo_nombre:M,dias_trabajados:ae,fecha_liquidacion:H,doc_number:z.doc_number||z.numeroDocumento||c.employee_id||"",full_name:z.name||(z.first_name?`${z.first_name} ${z.last_name||""}`:"Empleado"),sueldo_basico:c.salary_base||0,sueldo_trabajado:se,aux_transporte:n(c.transport_allowance||0),viaticos1:0,viaticos2:0,hed_cant:le("hed").hours,hed_pago:n(le("hed").amount),hen_cant:le("hen").hours,hen_pago:n(le("hen").amount),hrn_cant:le("rno").hours,hrn_pago:n(le("rno").amount),heddf_cant:le("heddf").hours,heddf_pago:n(le("heddf").amount),hrddf_cant:le("rdfd").hours,hrddf_pago:n(le("rdfd").amount),hendf_cant:le("hendf").hours,hendf_pago:n(le("hendf").amount),hrndf_cant:0,hrndf_pago:0,vac_cant:(V.vacaciones_disfrutadas||0)>0&&F.dias_vacaciones||0,vac_pago:n(V.vacaciones_disfrutadas||0),primas_cant:Be>0?180:0,primas_pago:n(Be),primas_pago_ns:0,cesantias_pago:n(oe),cesantias_porc:oe>0?8.33:0,cesantias_int:n(ze),incap_inicio:((d=u[0])==null?void 0:d.date_from)||"",incap_fin:((l=u[0])==null?void 0:l.date_to)||"",incap_cant:Q,incap_tipo:u[0]?"General":"",incap_pago:n(te),lic_mp_inicio:((b=me[0])==null?void 0:b.date_from)||"",lic_mp_fin:((_=me[0])==null?void 0:_.date_to)||"",lic_mp_cant:W,lic_mp_pago:n(_e),incap_arl_inicio:((h=fe[0])==null?void 0:h.date_from)||"",incap_arl_fin:((w=fe[0])==null?void 0:w.date_to)||"",incap_arl_cant:ye,incap_arl_pago:n(U),lic_nr_inicio:ke,lic_nr_fin:Oe,lic_nr_cant:xe,lic_nr_pago:n(Ee),gastos_represen:n(V.gastos_representacion||0),bonif_salarial:n(V.bonificacion||0),bonif_no_salarial:0,aux_salariales:0,aux_no_salariales:Pe,huelga_inicio:"",huelga_fin:"",huelga_cant:0,otro_cpt_desc:V.ajuste_salarial>0&&V.otros_ingresos>0?"Ajuste Salarial / Otros Ingresos":V.ajuste_salarial>0?"Ajuste Salarial (Base IBC)":V.otros_ingresos>0?"Otros Ingresos":"",otro_cpt_sal:n(V.ajuste_salarial||0),otro_cpt_no_sal:n(V.otros_ingresos||0),compensacion_ord:0,compensacion_ext:0,bonos_pagosal:0,bonos_pagonosal:0,bonos_alimsal:0,pago_rec_tercero:0,comision:n(V.comisiones||0),pago_anticipado:0,dotacion_anticipado:0,apoyos_anticipado:0,bono_retiro:0,prestamos_anticipos:n(V.prestamos||0),indemniza:0,pension_voluntaria:0,retefuente:n(Le),ica:0,afc_cesantias:0,cooperativa:0,embargos:n(V.embargo||0),educacion:0,reintegro:0,deuda:0,redondeo:0,devengos_total:Se,deducciones_total:Je,comprobante_total:Ae,salud_porc:4,salud_base:Fe,salud_ded:n(c.deduction_health||0),pension_porc:P.is_pensioner?0:4,pension_base:c.deduction_pension>0?Fe:0,pension_ded:n(c.deduction_pension||0),fsp_porc:We,fsp_ded:n(Ie),fsp_sub:0,base_aportes:Fe,sindicato_porc:0,sindicato_ded:0,sancion_pub:0,sancion_priv:0,libranza_desc:V.libranza>0?"Libranza":"",libranza_ded:n(V.libranza||0),pago_terceros:0,prestamos:n(V.prestamos||0),otras_ded:n(c.deduction_other||0),prov_cesantias:n((c.cesantias||0)-oe),prov_int_ces:n((c.intereses_ces||0)-ze),prov_primas:n((c.prima||0)-Be),prov_vacaciones:n(c.vacaciones||0),aporte_salud_patron:n(c.employer_health||0),aporte_pension_patron:n(c.employer_pension||0),aporte_riesgos:n(c.employer_arl||0),aporte_caja:n(c.caja_comp||0),aporte_icbf:n(c.icbf||0),aporte_sena:n(c.sena||0)};re+=Se,ne+=Je,ce+=Ae,G.push(Qe)}const K=`
      <div class="space-y-4 text-left text-xs">
        <div class="flex flex-wrap justify-between items-center bg-gray-50 p-3 rounded-xl border">
          <div>
            <h3 class="font-bold text-sm text-gray-800">REPORTE DETALLADO DE NÓMINA (REVISIÓN AUDITORÍA)</h3>
            <p class="text-gray-500">Período: <strong>${J} / ${e}</strong> — Liquidaciones Auditadas: <strong>${G.length}</strong></p>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-primary btn-sm font-bold" id="btn-export-detailed-excel"><i class="fas fa-file-excel mr-1"></i>Exportar a Excel Detallado (115 Columnas)</button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-center font-semibold">
          <div class="bg-blue-50 p-2 rounded-lg border border-blue-100"><div class="text-gray-400 text-3xs">TOTAL DEVENGOS</div><div class="text-blue-900 text-xs font-bold">${fmt(re)}</div></div>
          <div class="bg-red-50 p-2 rounded-lg border border-red-100"><div class="text-gray-400 text-3xs">TOTAL DEDUCCIONES</div><div class="text-red-900 text-xs font-bold">${fmt(ne)}</div></div>
          <div class="bg-emerald-50 p-2 rounded-lg border border-emerald-100"><div class="text-gray-400 text-3xs">NETO A PAGAR (CONSOLIDADO)</div><div class="text-emerald-950 text-sm font-bold">${fmt(ce)}</div></div>
        </div>

        <div class="overflow-x-auto border rounded-xl bg-white max-h-96">
          <table class="data-table text-xs whitespace-nowrap">
            <thead>
              <tr class="bg-gray-100 text-gray-700">
                <th class="sticky left-0 bg-gray-100 z-10">Doc. Identidad</th>
                <th>Empleado / Nombre Completo</th>
                <th>Período Liquidado</th>
                <th class="text-center">Días</th>
                <th class="text-right">Sueldo Básico</th>
                <th class="text-right">Sueldo Trabajado</th>
                <th class="text-right">Aux. Transporte</th>
                <th class="text-right">Salud Empleado</th>
                <th class="text-right">Pensión Empleado</th>
                <th class="text-right text-violet-900">Fondo Solidaridad</th>
                <th class="text-right">Total Deducciones</th>
                <th class="text-right font-bold text-emerald-900">Neto a Pagar ($)</th>
              </tr>
            </thead>
            <tbody>
              ${G.map(c=>`
                <tr>
                  <td class="sticky left-0 bg-white z-10 border-r font-mono">${esc(c.doc_number)}</td>
                  <td class="font-semibold text-gray-800">${esc(c.full_name)}</td>
                  <td class="text-xs text-indigo-900 font-medium">${esc(c.periodo_nombre)}</td>
                  <td class="text-center font-mono font-bold">${c.dias_trabajados}</td>
                  <td class="text-right font-mono">${fmt(c.sueldo_basico)}</td>
                  <td class="text-right font-mono">${fmt(c.sueldo_trabajado)}</td>
                  <td class="text-right font-mono">${fmt(c.aux_transporte)}</td>
                  <td class="text-right font-mono">${fmt(c.salud_ded)}</td>
                  <td class="text-right font-mono">${fmt(c.pension_ded)}</td>
                  <td class="text-right font-semibold text-violet-900 font-mono">${fmt(c.fsp_ded)}</td>
                  <td class="text-right font-semibold text-red-900 font-mono">${fmt(c.deducciones_total)}</td>
                  <td class="text-right font-bold text-emerald-800 font-mono">${fmt(c.comprobante_total)}</td>
                </tr>
              `).join("")}
            </tbody>
            <tfoot>
              <tr class="bg-gray-100 font-bold border-t">
                <td colspan="4" class="sticky left-0 bg-gray-100 z-10">TOTALES AUDITADOS (${G.length} Liquidaciones)</td>
                <td>—</td>
                <td>—</td>
                <td>—</td>
                <td class="text-right text-violet-900 font-bold font-mono">${fmt(G.reduce((c,E)=>c+E.salud_ded,0))}</td>
                <td class="text-right text-violet-900 font-bold font-mono">${fmt(G.reduce((c,E)=>c+E.pension_ded,0))}</td>
                <td class="text-right text-violet-950 font-bold font-mono">${fmt(G.reduce((c,E)=>c+E.fsp_ded,0))}</td>
                <td class="text-right text-red-900 font-mono">${fmt(ne)}</td>
                <td class="text-right text-emerald-950 font-mono">${fmt(ce)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;openModal(`Reporte Detallado de Nómina — ${J} ${e}`,K,'<button class="btn btn-primary" onclick="closeModal()">Cerrar</button>',!0),(y=$("#btn-export-detailed-excel"))==null||y.addEventListener("click",()=>{yo(J,e,G)})}catch(f){showToast(`Error al generar reporte detallado: ${f.message}`,"error")}}function yo(e,o,a){const s=a.map(t=>({periodo:t.periodo_nombre,dias_trabajados:t.dias_trabajados,fecha_liq:t.fecha_liquidacion,doc_id:t.doc_number,full_name:t.full_name,sueldo_basico:t.sueldo_basico,sueldo_trabajado:t.sueldo_trabajado,aux_transporte:t.aux_transporte,viaticos1:t.viaticos1,viaticos2:t.viaticos2,hed_cant:t.hed_cant,hed_pago:t.hed_pago,hen_cant:t.hen_cant,hen_pago:t.hen_pago,hrn_cant:t.hrn_cant,hrn_pago:t.hrn_pago,heddf_cant:t.heddf_cant,heddf_pago:t.heddf_pago,hrddf_cant:t.hrddf_cant,hrddf_pago:t.hrddf_pago,hendf_cant:t.hendf_cant,hendf_pago:t.hendf_pago,hrndf_cant:t.hrndf_cant,hrndf_pago:t.hrndf_pago,vac_cant:t.vac_cant,vac_pago:t.vac_pago,primas_cant:t.primas_cant,primas_pago:t.primas_pago,primas_pago_ns:t.primas_pago_ns,cesantias_pago:t.cesantias_pago,cesantias_porc:t.cesantias_porc,cesantias_int:t.cesantias_int,incap_inicio:t.incap_inicio,incap_fin:t.incap_fin,incap_cant:t.incap_cant,incap_tipo:t.incap_tipo,incap_pago:t.incap_pago,lic_mp_inicio:t.lic_mp_inicio,lic_mp_fin:t.lic_mp_fin,lic_mp_cant:t.lic_mp_cant,lic_mp_pago:t.lic_mp_pago,incap_arl_inicio:t.incap_arl_inicio,incap_arl_fin:t.incap_arl_fin,incap_arl_cant:t.incap_arl_cant,incap_arl_pago:t.incap_arl_pago,lic_nr_inicio:t.lic_nr_inicio,lic_nr_fin:t.lic_nr_fin,lic_nr_pago:t.lic_nr_pago,gastos_represen:t.gastos_represen,bonif_salarial:t.bonif_salarial,bonif_no_salarial:t.bonif_no_salarial,aux_salariales:t.aux_salariales,aux_no_salariales:t.aux_no_salariales,huelga_inicio:t.huelga_inicio,huelga_fin:t.huelga_fin,huelga_cant:t.huelga_cant,otro_cpt_desc:t.otro_cpt_desc,otro_cpt_sal:t.otro_cpt_sal,otro_cpt_no_sal:t.otro_cpt_no_sal,compensacion_ord:t.compensacion_ord,compensacion_ext:t.compensacion_ext,bonos_pagosal:t.bonos_pagosal,bonos_pagonosal:t.bonos_pagonosal,bonos_alimsal:t.bonos_alimsal,pago_rec_tercero:t.pago_rec_tercero,comision:t.comision,pago_anticipado:t.pago_anticipado,dotacion_anticipado:t.dotacion_anticipado,apoyos_anticipado:t.apoyos_anticipado,bono_retiro:t.bono_retiro,prestamos_anticipos:t.prestamos_anticipos,indemniza:t.indemniza,pension_voluntaria:t.pension_voluntaria,retefuente:t.retefuente,ica:t.ica,afc_cesantias:t.afc_cesantias,cooperativa:t.cooperativa,embargos:t.embargos,educacion:t.educacion,reintegro:t.reintegro,deuda:t.deuda,redondeo:t.redondeo,devengos_total:t.devengos_total,deducciones_total:t.deducciones_total,comprobante_total:t.comprobante_total,salud_porc:t.salud_porc,salud_base:t.salud_base,salud_ded:t.salud_ded,pension_porc:t.pension_porc,pension_base:t.pension_base,pension_ded:t.pension_ded,fsp_porc:t.fsp_porc,fsp_ded:t.fsp_ded,fsp_sub:t.fsp_sub,base_aportes:t.base_aportes,sindicato_porc:t.sindicato_porc,sindicato_ded:t.sindicato_ded,sancion_pub:t.sancion_pub,sancion_priv:t.sancion_priv,libranza_desc:t.libranza_desc,libranza_ded:t.libranza_ded,pago_terceros:t.pago_terceros,prestamos:t.prestamos,otras_ded:t.otras_ded,prov_cesantias:t.prov_cesantias,prov_int_ces:t.prov_int_ces,prov_primas:t.prov_primas,prov_vacaciones:t.prov_vacaciones,aporte_salud_patron:t.aporte_salud_patron,aporte_pension_patron:t.aporte_pension_patron,aporte_riesgos:t.aporte_riesgos,aporte_caja:t.aporte_caja,aporte_icbf:t.aporte_icbf,aporte_sena:t.aporte_sena}));s.push({periodo:"TOTALES",dias_trabajados:a.reduce((t,i)=>t+(Number(i.dias_trabajados)||0),0),fecha_liq:"",doc_id:"TOTAL CONSOLIDADO",full_name:"",sueldo_basico:a.reduce((t,i)=>t+i.sueldo_basico,0),sueldo_trabajado:a.reduce((t,i)=>t+i.sueldo_trabajado,0),aux_transporte:a.reduce((t,i)=>t+i.aux_transporte,0),viaticos1:0,viaticos2:0,hed_cant:a.reduce((t,i)=>t+i.hed_cant,0),hed_pago:a.reduce((t,i)=>t+i.hed_pago,0),hen_cant:a.reduce((t,i)=>t+i.hen_cant,0),hen_pago:a.reduce((t,i)=>t+i.hen_pago,0),hrn_cant:a.reduce((t,i)=>t+i.hrn_cant,0),hrn_pago:a.reduce((t,i)=>t+i.hrn_pago,0),heddf_cant:a.reduce((t,i)=>t+i.heddf_cant,0),heddf_pago:a.reduce((t,i)=>t+i.heddf_pago,0),hrddf_cant:a.reduce((t,i)=>t+i.hrddf_cant,0),hrddf_pago:a.reduce((t,i)=>t+i.hrddf_pago,0),hendf_cant:a.reduce((t,i)=>t+i.hendf_cant,0),hendf_pago:a.reduce((t,i)=>t+i.hendf_pago,0),hrndf_cant:0,hrndf_pago:0,vac_cant:a.reduce((t,i)=>t+i.vac_cant,0),vac_pago:a.reduce((t,i)=>t+i.vac_pago,0),primas_cant:0,primas_pago:a.reduce((t,i)=>t+i.primas_pago,0),primas_pago_ns:0,cesantias_pago:a.reduce((t,i)=>t+i.cesantias_pago,0),cesantias_porc:0,cesantias_int:a.reduce((t,i)=>t+i.cesantias_int,0),incap_inicio:"",incap_fin:"",incap_cant:a.reduce((t,i)=>t+i.incap_cant,0),incap_tipo:"",incap_pago:a.reduce((t,i)=>t+i.incap_pago,0),lic_mp_inicio:"",lic_mp_fin:"",lic_mp_cant:a.reduce((t,i)=>t+i.lic_mp_cant,0),lic_mp_pago:a.reduce((t,i)=>t+i.lic_mp_pago,0),incap_arl_inicio:"",incap_arl_fin:"",incap_arl_cant:a.reduce((t,i)=>t+i.incap_arl_cant,0),incap_arl_pago:a.reduce((t,i)=>t+i.incap_arl_pago,0),lic_nr_inicio:"",lic_nr_fin:"",lic_nr_cant:a.reduce((t,i)=>t+i.lic_nr_cant,0),lic_nr_pago:a.reduce((t,i)=>t+i.lic_nr_pago,0),gastos_represen:a.reduce((t,i)=>t+i.gastos_represen,0),bonif_salarial:a.reduce((t,i)=>t+i.bonif_salarial,0),bonif_no_salarial:0,aux_salariales:0,aux_no_salariales:a.reduce((t,i)=>t+i.aux_no_salariales,0),huelga_inicio:"",huelga_fin:"",huelga_cant:0,otro_cpt_desc:"",otro_cpt_sal:a.reduce((t,i)=>t+i.otro_cpt_sal,0),otro_cpt_no_sal:a.reduce((t,i)=>t+i.otro_cpt_no_sal,0),compensacion_ord:0,compensacion_ext:0,bonos_pagosal:0,bonos_pagonosal:0,bonos_alimsal:0,pago_rec_tercero:0,comision:a.reduce((t,i)=>t+i.comision,0),pago_anticipado:0,dotacion_anticipado:0,apoyos_anticipado:0,bono_retiro:0,prestamos_anticipos:a.reduce((t,i)=>t+i.prestamos_anticipos,0),indemniza:0,pension_voluntaria:0,retefuente:a.reduce((t,i)=>t+i.retefuente,0),ica:0,afc_cesantias:0,cooperativa:0,embargos:a.reduce((t,i)=>t+i.embargos,0),educacion:0,reintegro:0,deuda:0,redondeo:0,devengos_total:a.reduce((t,i)=>t+i.devengos_total,0),deducciones_total:a.reduce((t,i)=>t+i.deducciones_total,0),comprobante_total:a.reduce((t,i)=>t+i.comprobante_total,0),salud_porc:0,salud_base:a.reduce((t,i)=>t+i.salud_base,0),salud_ded:a.reduce((t,i)=>t+i.salud_ded,0),pension_porc:0,pension_base:a.reduce((t,i)=>t+i.pension_base,0),pension_ded:a.reduce((t,i)=>t+i.pension_ded,0),fsp_porc:0,fsp_ded:a.reduce((t,i)=>t+i.fsp_ded,0),fsp_sub:0,base_aportes:a.reduce((t,i)=>t+i.base_aportes,0),sindicato_porc:0,sindicato_ded:0,sancion_pub:0,sancion_priv:0,libranza_desc:"",libranza_ded:a.reduce((t,i)=>t+i.libranza_ded,0),pago_terceros:0,prestamos:a.reduce((t,i)=>t+i.prestamos,0),otras_ded:a.reduce((t,i)=>t+i.otras_ded,0),prov_cesantias:a.reduce((t,i)=>t+i.prov_cesantias,0),prov_int_ces:a.reduce((t,i)=>t+i.prov_int_ces,0),prov_primas:a.reduce((t,i)=>t+i.prov_primas,0),prov_vacaciones:a.reduce((t,i)=>t+i.prov_vacaciones,0),aporte_salud_patron:a.reduce((t,i)=>t+i.aporte_salud_patron,0),aporte_pension_patron:a.reduce((t,i)=>t+i.aporte_pension_patron,0),aporte_riesgos:a.reduce((t,i)=>t+i.aporte_riesgos,0),aporte_caja:a.reduce((t,i)=>t+i.aporte_caja,0),aporte_icbf:a.reduce((t,i)=>t+i.aporte_icbf,0),aporte_sena:a.reduce((t,i)=>t+i.aporte_sena,0)});const r=[{key:"periodo",label:"1.Periodo Liquidado"},{key:"dias_trabajados",label:"6.Dias Trabajados"},{key:"fecha_liq",label:"7.Fecha Liquidacion"},{key:"doc_id",label:"8.Codigo Trabajador/ No.ID"},{key:"full_name",label:"16.Nombre Completo"},{key:"sueldo_basico",label:"32.Sueldo Basico"},{key:"sueldo_trabajado",label:"39.Sueldo Trabajado"},{key:"aux_transporte",label:"40.Auxilio Transporte"},{key:"viaticos1",label:"41.Viaticos1"},{key:"viaticos2",label:"42.Viaticos2"},{key:"hed_cant",label:"45.HED Cantidad"},{key:"hed_pago",label:"46.HED Pago"},{key:"hen_cant",label:"49.HEN Cantidad"},{key:"hen_pago",label:"50.HEN Pago"},{key:"hrn_cant",label:"53.HRN Cantidad"},{key:"hrn_pago",label:"54.HRN Pago"},{key:"heddf_cant",label:"57.HEDDF Cantidad"},{key:"heddf_pago",label:"58.HEDDF Pago"},{key:"hrddf_cant",label:"61.HRDDF Cantidad"},{key:"hrddf_pago",label:"62.HRDDF Pago"},{key:"hendf_cant",label:"65.HENDF Cantidad"},{key:"hendf_pago",label:"66.HENDF Pago"},{key:"hrndf_cant",label:"69.HRNDF Cantidad"},{key:"hrndf_pago",label:"70.HRNDF Pago"},{key:"vac_cant",label:"73.Cantidad Vac.Comun"},{key:"vac_pago",label:"74.Pago Vac.Comun"},{key:"primas_cant",label:"79.Primas Cantidad"},{key:"primas_pago",label:"80.Prima Pago"},{key:"primas_pago_ns",label:"81.Prima PagoNS"},{key:"cesantias_pago",label:"82.Cesantias Pago"},{key:"cesantias_porc",label:"83.Cesantias Porcentaje"},{key:"cesantias_int",label:"84.Cesantias Intereses"},{key:"incap_inicio",label:"85.FechaIncio Incapacidad"},{key:"incap_fin",label:"86.FechaFin Incapacidad"},{key:"incap_cant",label:"87.Cantidad Incapacidad"},{key:"incap_tipo",label:"88.Tipo Incapacidad"},{key:"incap_pago",label:"89.Pago Incapacidad"},{key:"lic_mp_inicio",label:"90.FechaIncio LicenciaMP"},{key:"lic_mp_fin",label:"91.FechaFin LicenciaMP"},{key:"lic_mp_cant",label:"92.Cantidad LicenciaMP"},{key:"lic_mp_pago",label:"93.Pago LicenciaMP"},{key:"incap_arl_inicio",label:"94.FechaIncio Incap. ARL"},{key:"incap_arl_fin",label:"95.FechaFin Incap. ARL"},{key:"incap_arl_cant",label:"96.Cantidad Incap. ARL"},{key:"incap_arl_pago",label:"97.Pago Incap. ARL"},{key:"lic_nr_inicio",label:"98.FechaIncio LicenciaNR"},{key:"lic_nr_fin",label:"99.FechaFin LicenciaNR"},{key:"lic_nr_pago",label:"100.Pago LicenciaNR"},{key:"gastos_represen",label:"101.Gastos Represen"},{key:"bonif_salarial",label:"102.Bonificacion Salarial"},{key:"bonif_no_salarial",label:"103.Bonificacion NoSalarial"},{key:"aux_salariales",label:"104.Auxilios Salariales"},{key:"aux_no_salariales",label:"105.Auxilios NoSalarial"},{key:"huelga_inicio",label:"106.FechaIncio Huelga"},{key:"huelga_fin",label:"107.FechaFin Huelga"},{key:"huelga_cant",label:"108.Cantidad Huelga"},{key:"otro_cpt_desc",label:"109.OtroConcepto Descripcion"},{key:"otro_cpt_sal",label:"110.OtroConcepto Salarial"},{key:"otro_cpt_no_sal",label:"111.OtroConcepto NoSalarial"},{key:"compensacion_ord",label:"112.Compensacion Ordinaria"},{key:"compensacion_ext",label:"113.Compensacion Ext.Ord"},{key:"bonos_pagosal",label:"114.Bonos PagoSal"},{key:"bonos_pagonosal",label:"115.Bonos PagoNoSal"},{key:"bonos_alimsal",label:"116.Bonos AlimSal"},{key:"pago_rec_tercero",label:"117.Pago Rec de tercero"},{key:"comision",label:"118.Comision"},{key:"pago_anticipado",label:"119.Pago Anticipado"},{key:"dotacion_anticipado",label:"120.Dotacion Anticipado"},{key:"apoyos_anticipado",label:"121.ApoyoS Anticipado"},{key:"bono_retiro",label:"122.Bono Retiro Anticipado"},{key:"prestamos_anticipos",label:"123.Prestamos Anticipos"},{key:"indemniza",label:"124.Indemniza Anticipado"},{key:"pension_voluntaria",label:"125.Pension Voluntaria"},{key:"retefuente",label:"126.Retefuente"},{key:"ica",label:"127.ICA"},{key:"afc_cesantias",label:"128.AFC cesantias"},{key:"cooperativa",label:"129.Cooperativa"},{key:"embargos",label:"130.Embargos"},{key:"educacion",label:"132.Educacion"},{key:"reintegro",label:"133.Reintegro"},{key:"deuda",label:"134.Deuda"},{key:"redondeo",label:"135.Redondeo"},{key:"devengos_total",label:"136.Devengos Total"},{key:"deducciones_total",label:"137.Deduccion Total"},{key:"comprobante_total",label:"138.Comprobante Total"},{key:"salud_porc",label:"139.Salud Porcentaje"},{key:"salud_base",label:"140.Salud Base"},{key:"salud_ded",label:"141.Salud Deduccion"},{key:"pension_porc",label:"142.Pension Porcentaje"},{key:"pension_base",label:"143.Pension Base"},{key:"pension_ded",label:"144.Pension Deduccion"},{key:"fsp_porc",label:"145.Fondo Solid Porc."},{key:"fsp_ded",label:"146.Fondo Solid Ded."},{key:"fsp_sub",label:"147.FondoSP Porc_Sub"},{key:"base_aportes",label:"148.Base aportes Liquidacion"},{key:"sindicato_porc",label:"149.Sindicato Porcentaje"},{key:"sindicato_ded",label:"150.Sindicato Deduccion"},{key:"sancion_pub",label:"151.Sancion Publica"},{key:"sancion_priv",label:"152.Sancion Privada"},{key:"libranza_desc",label:"153.Libranza Descripcion"},{key:"libranza_ded",label:"154.Libranza Deduccion"},{key:"pago_terceros",label:"155.Pago Terceros"},{key:"prestamos",label:"156.Prestamos"},{key:"otras_ded",label:"157.Otras Deducciones"},{key:"prov_cesantias",label:"158.Provision Cesantias"},{key:"prov_int_ces",label:"159.Provision Int.Cesant."},{key:"prov_primas",label:"160.Provision Primas"},{key:"prov_vacaciones",label:"161.Provision Vacaciones"},{key:"aporte_salud_patron",label:"162.Aporte Salud 8.5"},{key:"aporte_pension_patron",label:"163.Aporte Pension 12"},{key:"aporte_riesgos",label:"164.Aporte Riesgos"},{key:"aporte_caja",label:"165.Aporte CCF 4"},{key:"aporte_icbf",label:"166.Aporte ICBF 3"},{key:"aporte_sena",label:"167.Aporte SENA 2"}];typeof window.exportToExcel=="function"?window.exportToExcel(s,r,`Reporte_Detallado_Nomina_${e}_${o}`):showToast("La función de exportación a Excel no está disponible.","error")}window.exportPlanillaPilaPdf=Ua;window.renderDetailedPayrollReport=Ba;window.exportDetailedPayrollExcel=yo;async function _o(e,o){var a,s,r,t,i;if(e){e.innerHTML='<div class="p-4 text-center text-sm text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando nómina electrónica...</div>';try{const d=new Date().getFullYear(),l=new Date().getMonth()+1,b=[];for(let f=d;f>=d-4;f--)b.push(f);const _=[{v:1,l:"Enero"},{v:2,l:"Febrero"},{v:3,l:"Marzo"},{v:4,l:"Abril"},{v:5,l:"Mayo"},{v:6,l:"Junio"},{v:7,l:"Julio"},{v:8,l:"Agosto"},{v:9,l:"Septiembre"},{v:10,l:"Octubre"},{v:11,l:"Noviembre"},{v:12,l:"Diciembre"}],h=b.map(f=>`<option value="${f}" ${f===d?"selected":""}>${f}</option>`).join(""),w=_.map(f=>`<option value="${f.v}" ${f.v===l?"selected":""}>${f.l}</option>`).join("");e.innerHTML=`
      <div class="bg-white rounded-2xl border p-4 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-end gap-3 mb-4">
          <div class="form-group mb-0" style="min-width:120px">
            <label class="form-label text-xs">Año</label>
            <select id="ne-filter-year" class="form-input text-sm">${h}</select>
          </div>
          <div class="form-group mb-0" style="min-width:150px">
            <label class="form-label text-xs">Mes</label>
            <select id="ne-filter-month" class="form-input text-sm">${w}</select>
          </div>
          <button class="btn btn-primary btn-sm" id="btn-generate-ne"><i class="fas fa-file-export mr-1"></i>Generar Nómina Electrónica (Individual por Empleado)</button>
          <button class="btn btn-outline btn-sm text-indigo-700 font-bold" id="btn-view-pila-report"><i class="fas fa-table mr-1"></i>Listado Planilla PILA (Revisión)</button>
          <button class="btn btn-outline btn-sm text-indigo-700 font-bold" id="btn-view-detailed-payroll-report"><i class="fas fa-list-alt mr-1"></i>Reporte Detallado Nómina</button>
          <span id="ne-pila-pay-slot" class="inline-flex items-center"></span>
        </div>

        <div id="ne-result-container" class="space-y-4">
          <!-- Carga del reporte de nomina electronica -->
        </div>
      </div>
    `;const y=async()=>{var g,N,v,I;const f=$("#ne-result-container");if(!f)return;f.innerHTML='<div class="p-4 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando comprobantes de nómina...</div>';const A=parseInt(((g=$("#ne-filter-year"))==null?void 0:g.value)||"0"),x=parseInt(((N=$("#ne-filter-month"))==null?void 0:N.value)||"0"),p=`${A}-${String(x).padStart(2,"0")}`,T=$("#ne-pila-pay-slot");T&&ft()?(T.innerHTML='<span class="text-xs text-gray-400 px-2"><i class="fas fa-spinner fa-spin mr-1"></i>PILA...</span>',pb.listAll("transactions",{filter:`cross_type="payroll_pila" && cross_number="${pb.escapeFilterValue(p)}" && status="active"`,limit:1}).then(L=>{var m;const k=$("#ne-pila-pay-slot");k&&(L&&L.length>0?k.innerHTML=`<span class="badge badge-green font-bold px-2.5 py-1.5 text-xs"><i class="fas fa-check-circle mr-1"></i>Planilla PILA Pagada (${esc(L[0].number||"CE")})</span>`:(k.innerHTML=`<button class="btn btn-sm font-bold text-white" style="background:#059669;border-color:#059669" id="btn-pay-pila-month"><i class="fas fa-file-invoice-dollar mr-1"></i>Pagar Planilla PILA (${esc(p)})</button>`,(m=$("#btn-pay-pila-month"))==null||m.addEventListener("click",()=>{window._openPayPlanillaModal(A,x)})))}).catch(()=>{var k;const L=$("#ne-pila-pay-slot");L&&(L.innerHTML=`<button class="btn btn-sm font-bold text-white" style="background:#059669;border-color:#059669" id="btn-pay-pila-month"><i class="fas fa-file-invoice-dollar mr-1"></i>Pagar Planilla PILA (${esc(p)})</button>`,(k=$("#btn-pay-pila-month"))==null||k.addEventListener("click",()=>{window._openPayPlanillaModal(A,x)}))})):T&&(T.innerHTML="");try{const L=await pb.listAll("electronic_payrolls",{filter:`ano=${A} && mes=${x}`,expand:"employee_id"});if(!L.length){f.innerHTML=`
            <div class="p-8 text-center text-gray-500 border border-dashed rounded-2xl">
              <i class="fas fa-file-invoice-dollar text-gray-300 text-4xl mb-2"></i>
              <p class="font-medium">No se han generado volantes de nómina electrónica individual para este mes.</p>
              <p class="text-xs text-gray-400 mt-1">Presiona "Generar Nómina Electrónica" para estructurar un documento UBL 2.1 individual con CUNE único por cada trabajador, o "Listado Planilla PILA (Revisión)" para auditar aportes.</p>
            </div>
          `;return}const k=L.reduce((J,G)=>J+(G.total_devengos||0),0),m=L.reduce((J,G)=>J+(G.total_deducciones||0),0),D=L.reduce((J,G)=>J+(G.total_neto||0),0),S=L.reduce((J,G)=>J+(G.total_empleador||0),0),O=L.filter(J=>J.estado_dian==="APROBADO").length,C=O===L.length?'<span class="badge badge-green font-bold">TODOS APROBADOS DIAN</span>':`<span class="badge font-bold" style="background:#FFF3CD;color:#856404">${O} DE ${L.length} APROBADOS</span>`,B=(await pb.listAll("dian_resolutions",{filter:'document_type="NE" && active=true'}).catch(()=>[]))[0]||null;let j="";B?j=`
            <div class="flex justify-between border-b pb-1">
              <span class="text-gray-400">Resolución DIAN (Nómina NE)</span>
              <span class="font-mono text-indigo-700 font-bold"><i class="fas fa-file-signature mr-1"></i>Res. ${esc(B.resolution_number||"S/N")} (Prefijo: ${esc(B.prefix||"NOM")} | Próx. #${B.current_number||1})</span>
            </div>
          `:j=`
            <div class="flex justify-between border-b pb-1">
              <span class="text-gray-400">Resolución DIAN (Nómina NE)</span>
              <span class="text-amber-700 font-semibold"><i class="fas fa-exclamation-triangle mr-1"></i>Sin resolución NE activa (Prefijo Libre NOM) — <a href="#resoluciones" class="underline font-bold hover:text-amber-900">Configurar Resolución</a></span>
            </div>
          `,f.innerHTML=`
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 bg-gray-50 p-3 rounded-xl border">
            <div class="text-center"><div class="text-xs text-gray-400">Total Devengos</div><div class="font-bold text-sm text-blue-900">${fmt(k)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Total Deducciones</div><div class="font-bold text-sm text-red-950">${fmt(m)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Neto Total Nómina</div><div class="font-bold text-sm text-emerald-800">${fmt(D)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Costo Empleador</div><div class="font-bold text-sm text-purple-900">${fmt(S)}</div></div>
          </div>

          <div class="border rounded-xl p-3 text-xs bg-white space-y-2">
            ${j}
            <div class="flex justify-between border-b pb-1">
              <span class="text-gray-400">Estado Consolidado DIAN</span>
              <div>${C}</div>
            </div>
            <div class="flex justify-between border-b pb-1">
              <span class="text-gray-400">Volantes Individuales Generados</span>
              <span class="font-semibold">${L.length} Empleados</span>
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            <button class="btn btn-primary btn-sm" onclick="window.emitAllNominaElectronicaDian(${A}, ${x})"><i class="fas fa-paper-plane mr-1"></i>Transmitir Todo a DIAN (Lote)</button>
            <button class="btn btn-outline btn-sm text-indigo-700 font-bold" id="btn-view-pila-report-inner"><i class="fas fa-file-invoice-dollar mr-1"></i>Planilla PILA de Revisión</button>
            <button class="btn btn-outline btn-sm text-indigo-700 font-bold" id="btn-view-detailed-payroll-report-inner"><i class="fas fa-list-alt mr-1"></i>Reporte Detallado de Nómina</button>
          </div>

          <div class="border rounded-xl overflow-hidden bg-white mt-4">
            <div class="p-3 bg-gray-50 border-b flex justify-between items-center font-semibold text-xs text-gray-700">
              <span>Volantes de Nómina Electrónica Individual por Empleado (${L.length})</span>
              <span class="text-gray-400 text-3xs font-normal">Firma, XML, PDF y CUNE independientes por cada trabajador</span>
            </div>
            <div class="overflow-x-auto">
              <table class="data-table text-xs">
                <thead>
                  <tr>
                    <th>Consecutivo</th>
                    <th>Empleado</th>
                    <th>Documento</th>
                    <th class="text-right">Devengos</th>
                    <th class="text-right">Deducciones</th>
                    <th class="text-right font-semibold">Neto a Pagar</th>
                    <th>CUNE</th>
                    <th>Estado DIAN</th>
                    <th class="text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  ${L.map(J=>{var X;const G=((X=J.expand)==null?void 0:X.employee_id)||{},re=G.name||"Empleado",ne=G.doc_number||"—",ce=`${J.prefijo||"NOM"}-${J.consecutivo||"0"}`,K=J.xml_generado&&(J.xml_generado.includes("NominaIndividualDeAjuste")||J.xml_generado.includes('"payroll_type"')||J.xml_generado.includes("predecessor"))||J.prefijo&&(J.prefijo.startsWith("NA")||J.prefijo.includes("AJUS")||J.prefijo==="NANE"),c={PENDIENTE:"background:#FFF3CD;color:#856404",EN_PROCESO:"background:#DBEAFE;color:#1E40AF",EN_COLA:"background:#E0E7FF;color:#3730A3",SIMULADO:"background:#EDE9FE;color:#5B21B6",APROBADO:"background:#D4EDDA;color:#155724",ANULADO:"background:#FEE2E2;color:#991B1B;text-decoration:line-through",RECHAZADO:"background:#F8D7DA;color:#721C24"}[J.estado_dian||"PENDIENTE"]||"background:#E2E8F0;color:#334155",E=J.estado_dian==="APROBADO"||!!J.cufe,z=!!J.cufe;let P='<span class="text-gray-400 text-3xs italic">Pendiente de firma</span>';const F=J.cufe||"",V=F?F.slice(0,10)+"..."+F.slice(-6):"—";return J.estado_dian==="APROBADO"&&F?P=`
                        <div class="flex items-center gap-1">
                          <span class="font-mono text-3xs text-emerald-800 font-bold" title="${esc(F)}">${esc(V)}</span>
                          <button class="text-gray-400 hover:text-emerald-700 p-0.5" title="Copiar CUNE Oficial DIAN" onclick="navigator.clipboard.writeText('${esc(F)}'); showToast('CUNE Oficial copiado al portapapeles', 'success');"><i class="fas fa-copy text-3xs"></i></button>
                        </div>
                      `:J.estado_dian==="EN_PROCESO"||J.estado_dian==="EN_COLA"?P='<span class="text-blue-600 font-medium text-3xs flex items-center gap-1"><i class="fas fa-spinner fa-spin"></i>En firma DIAN...</span>':J.estado_dian==="SIMULADO"&&F?P=`
                        <div class="flex items-center gap-1">
                          <span class="font-mono text-3xs text-purple-700 font-medium" title="Hash Simulado (No registrado en DIAN)">${esc(V)}</span>
                          <span class="badge" style="background:#EDE9FE;color:#5B21B6;font-size:9px;padding:1px 4px">Simulado</span>
                        </div>
                      `:J.estado_dian==="RECHAZADO"&&(P='<span class="text-red-500 text-3xs italic font-medium">Rechazado por DIAN</span>'),`
                      <tr>
                        <td class="font-mono font-bold text-gray-700">
                          ${esc(ce)}
                          ${K?'<span class="inline-block ml-1 px-1.5 py-0.5 rounded text-3xs font-semibold bg-amber-100 text-amber-800 border border-amber-300">Ajuste</span>':""}
                        </td>
                        <td>
                          <div class="font-semibold text-gray-900">${esc(re)}</div>
                          <div class="text-gray-400 text-3xs">${esc(G.notes||"Colaborador")}</div>
                        </td>
                        <td class="font-mono text-gray-600">${esc(ne)}</td>
                        <td class="text-right text-blue-900 font-medium">${fmt(J.total_devengos||0)}</td>
                        <td class="text-right text-red-900 font-medium">${fmt(J.total_deducciones||0)}</td>
                        <td class="text-right font-bold text-emerald-800">${fmt(J.total_neto||0)}</td>
                        <td>
                          ${P}
                        </td>
                        <td>
                          <span class="badge font-bold" style="${c}">${J.estado_dian||"PENDIENTE"}</span>
                        </td>
                        <td class="text-right">
                          <div class="flex items-center gap-1.5 justify-end">
                            <button type="button" class="btn btn-sm px-2.5 py-1 text-xs inline-flex items-center gap-1.5 shadow-2xs font-semibold ${E?"btn-outline border-gray-300 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300":"btn-primary bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600"}" title="${E?"Volver a Transmitir ante la DIAN":"Firmar y Transmitir ante la DIAN"}" onclick="window.emitNominaElectronicaDian('${esc(J.id)}')">
                              <i class="fas fa-paper-plane text-xs ${E?"text-gray-400":"text-white"}"></i>
                              <span>Firmar</span>
                            </button>
                            <button type="button" class="btn btn-outline btn-sm px-2 py-1 text-gray-500 hover:text-gray-900 border-gray-200 hover:border-gray-300 shadow-2xs transition-colors" title="Más opciones" onclick="window.openNominaRowActionMenu(event, { id: '${esc(J.id)}', approved: ${E}, hasCufe: ${z} })">
                              <i class="fas fa-ellipsis-vertical text-xs"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    `}).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `;const q=f.querySelector("table");q&&window.makeTableSortable(q),(v=$("#btn-view-pila-report-inner"))==null||v.addEventListener("click",()=>{ja(A,x)}),(I=$("#btn-view-detailed-payroll-report-inner"))==null||I.addEventListener("click",()=>{Ba(A,x)})}catch(L){f.innerHTML=`<div class="p-4 text-center text-red-500">${esc(L.message)}</div>`}};(a=$("#ne-filter-year"))==null||a.addEventListener("change",y),(s=$("#ne-filter-month"))==null||s.addEventListener("change",y),(r=$("#btn-generate-ne"))==null||r.addEventListener("click",()=>{var x,p;const f=parseInt(((x=$("#ne-filter-year"))==null?void 0:x.value)||"0"),A=parseInt(((p=$("#ne-filter-month"))==null?void 0:p.value)||"0");Ja(f,A,$("#btn-generate-ne"))}),(t=$("#btn-view-pila-report"))==null||t.addEventListener("click",()=>{var x,p;const f=parseInt(((x=$("#ne-filter-year"))==null?void 0:x.value)||"0"),A=parseInt(((p=$("#ne-filter-month"))==null?void 0:p.value)||"0");ja(f,A)}),(i=$("#btn-view-detailed-payroll-report"))==null||i.addEventListener("click",()=>{var x,p;const f=parseInt(((x=$("#ne-filter-year"))==null?void 0:x.value)||"0"),A=parseInt(((p=$("#ne-filter-month"))==null?void 0:p.value)||"0");Ba(f,A)}),await y()}catch(d){e.innerHTML=`<div class="p-4 text-red-500">${esc(d.message)}</div>`}}}function vo(e){const o=String(e||"").replace(/\D/g,"");if(!o)return"0";const a=[3,7,13,17,19,23,29,37,41,43,47,53,59,67,71];let s=0;for(let t=0;t<o.length;t++)s+=Number(o[o.length-1-t])*a[t];const r=s%11;return String(r<2?r:11-r)}function Va(e,o,a,s,r,t,i,d,l,b){const _=`${r}-${String(t).padStart(2,"0")}`,h=s||(b?"NANE":"NOM");if(b==="2"){const U=l!=null&&l.prefijo?`${l.prefijo}-${l.consecutivo}`:`NOM-${(l==null?void 0:l.consecutivo)||1}`,de=(l==null?void 0:l.cune)||"",xe=((l==null?void 0:l.fechaGen)||i||`${r}-01-01`).slice(0,10);return{payroll_type:"delete",document_number:String(a),prefix:h,resolution_number:o.resolutionNumber||"18760000001",deleting_predecessor:{number:U,cune:de,generation_date:xe}}}const w=i||`${_}-01`,y=d||`${_}-30`,f=(e.fechaIngreso||i||`${_}-01`).trim(),A=e.fechaRetiro?e.fechaRetiro.trim():null,x=String(e.diasLaborados||30),p=String(e.tipoDocumento||"CC").toUpperCase().trim();let T=1;p==="CE"?T=2:p==="NIT"?T=3:p==="TI"?T=7:p==="RC"?T=6:p==="TE"?T=8:p==="PAS"||p==="PASAPORTE"?T=9:p==="DIE"||p==="EXTRANJERO"?T=10:p==="PEP"?T=14:p==="PPT"?T=13:p==="NUIP"&&(T=12);const g=(U,de=1006)=>{if(!U)return de;const xe=String(U).trim(),Ee=parseInt(xe,10);if(!isNaN(Ee)&&Ee>0&&Ee<=1200&&xe.length<=4)return Ee;if(xe==="76520")return 1032;if(xe==="76001")return 1006;if(xe==="11001")return 149;if(xe==="05001")return 1;if(xe==="08001")return 126;if(xe==="68001")return 846;if(xe==="66001")return 832;if(xe==="13001")return 150;if(xe==="17001")return 319;if(xe==="63001")return 820;const ke=xe.toLowerCase();return ke.includes("palmira")?1032:ke.includes("cali")?1006:ke.includes("bogot")?149:de},N=g(o.cityCode||o.deptCode,1006),v=g(e.cityCode,N),I=parseInt(e.tipoContratoCode||"2",10)||2,L=v;let k=parseInt(e.tipoTrabajador||"1",10)||1;k===0&&(k=1);const m=!!(e.is_pensioner||e.subTipoTrabajador==="01"||e.subTipoTrabajador==="2"||n(e.pensionDeduccion||0)===0&&n(e.sueldoBasico||0)>0);let D=1;const S=String(e.subTipoTrabajador||"").trim();m||S==="01"||S==="2"?D=2:S==="02"||S==="3"?D=3:S==="03"||S==="4"?D=4:S==="04"||S==="5"?D=5:S==="05"||S==="6"?D=6:S==="06"||S==="7"?D=7:D=1;let O=String(e.primerApellido||"").trim(),C=String(e.segundoApellido||"").trim(),R=String(e.primerNombre||"").trim(),B=String(e.otrosNombres||"").trim();if(!O||O.toUpperCase()==="EMPLEADO"||!R||R.toUpperCase()==="COLABORADOR"){const U=String(e.nombreCompleto||e.nombre||e.name||"").trim();if(U&&U.toUpperCase()!=="EMPLEADO"){const de=U.split(/\s+/).filter(Boolean);de.length>=4?(R=de[0],B=de.slice(1,de.length-2).join(" "),O=de[de.length-2],C=de[de.length-1]):de.length===3?(R=de[0],B="",O=de[1],C=de[2]):de.length===2?(R=de[0],B="",O=de[1],C=""):de.length===1&&(R=de[0],B="",O=de[0],C="")}}O||(O="EMPLEADO"),R||(R="COLABORADOR");const j={worker_type_id:k,worker_subtype_id:D,contract_type_id:I,identity_document_id:String(T),document_number:String(e.numeroDocumento||"00000000"),first_surname:O,second_surname:C,first_name:R,other_names:B,working_country_id:45,work_city_id:v,work_address:String(e.direccion||o.companyDir||"CL 29 5 50"),high_risk_pension:e.altoRiesgo?"true":"false",integral_salary:e.salarioIntegral?"true":"false",salary:n(e.salarioContrato||e.sueldoBasico||0).toFixed(2),worker_code:String(e.numeroDocumento||"00000000")},q=String(e.metodoPagoCode||e.metodoPago||"").toUpperCase().trim();let J="30";q==="EFECTIVO"||q==="10"?J="10":q==="CHEQUE"||q==="20"?J="20":["30","42","47","48","49","1"].includes(q)?J=q:(!e.numeroCuenta||String(e.numeroCuenta).trim()==="0000000000")&&(J=q==="TRANSFERENCIA"?"30":"10");const G=["30","42","47"].includes(J),re=String(e.numeroCuenta||"").trim(),ne=G&&re!==""&&re!=="0000000000",ce={payment_method_id:1,means_payment_id:J};ne&&(ce.bank=String(e.banco||"Bancolombia").trim(),ce.account_type=String(e.tipoCuenta||"Ahorros").trim(),ce.account_number=re);const K={basic:{worked_days:x,salary_worked:n(e.sueldoBasico||0).toFixed(2)}},c=n(e.auxilioTransporte||0),E=n(e.viaticoSalMonto||0),z=n(e.viaticoNoSalMonto||0);if((c>0||E>0||z>0)&&(K.transport={transportation_assistance:c.toFixed(2),viatic_maintenance:E.toFixed(2),viatic_non_salary_maintenance:z.toFixed(2)}),e.otBreakdownMap&&Object.keys(e.otBreakdownMap).length>0){const U=e.otBreakdownMap;U.hed&&U.hed.amount>0&&(K.HEDs=[{start_time:null,final_hour:null,amount:String(U.hed.hours),percentage:"25.00",payment:n(U.hed.amount).toFixed(2)}]),U.hen&&U.hen.amount>0&&(K.HENs=[{start_time:null,final_hour:null,amount:String(U.hen.hours),percentage:"75.00",payment:n(U.hen.amount).toFixed(2)}]),U.rno&&U.rno.amount>0&&(K.HRNs=[{start_time:null,final_hour:null,amount:String(U.rno.hours),percentage:"35.00",payment:n(U.rno.amount).toFixed(2)}]),U.heddf&&U.heddf.amount>0&&(K.HEDDFs=[{start_time:null,final_hour:null,amount:String(U.heddf.hours),percentage:"100.00",payment:n(U.heddf.amount).toFixed(2)}]),U.rdfd&&U.rdfd.amount>0&&(K.HRDDFs=[{start_time:null,final_hour:null,amount:String(U.rdfd.hours),percentage:"75.00",payment:n(U.rdfd.amount).toFixed(2)}]),U.hendf&&U.hendf.amount>0&&(K.HENDFs=[{start_time:null,final_hour:null,amount:String(U.hendf.hours),percentage:"150.00",payment:n(U.hendf.amount).toFixed(2)}]),U.hrndf&&U.hrndf.amount>0&&(K.HRNDFs=[{start_time:null,final_hour:null,amount:String(U.hrndf.hours),percentage:"110.00",payment:n(U.hrndf.amount).toFixed(2)}])}else(e.horasExtrasMonto||0)>0&&(K.HEDs=[{start_time:null,final_hour:null,amount:"1",percentage:"25.00",payment:n(e.horasExtrasMonto).toFixed(2)}]);if((e.vacacionesMonto||0)>0||(e.vacacionesCompensadasMonto||0)>0){if(K.vacations={},(e.vacacionesMonto||0)>0){const U=Math.max(1,Math.round(Number(e.vacacionesDias)||1));K.vacations.common={start_date:w,final_date:y,amount:String(U),payment:n(e.vacacionesMonto).toFixed(2)}}if((e.vacacionesCompensadasMonto||0)>0){const U=Math.max(1,Math.round(Number(e.vacacionesCompensadasDias)||1));K.vacations.paid={amount:String(U),payment:n(e.vacacionesCompensadasMonto).toFixed(2)}}}if((e.primaMonto||0)>0){const U=Math.max(1,Math.round(Number(e.primaDias)||180));K.bonus={amount:String(U),payment:n(e.primaMonto).toFixed(2),non_salary_payment:"0.00"},K.service_bonus=K.bonus}if(((e.cesantiasMonto||0)>0||(e.interesesCesantiasMonto||0)>0)&&(K.cesantias={payment:n(e.cesantiasMonto||0).toFixed(2),percentage:"12.00",interest_payment:n(e.interesesCesantiasMonto||0).toFixed(2)},K.severance=K.cesantias),(e.incapacidadesMonto||0)>0){const U=Math.max(1,Math.round(Number(e.incapacidadesDias)||1));K.incapacity=[{start_date:w,final_date:y,amount:String(U),type_id:parseInt(String(e.incapacidadTipo||"1"),10)||1,payment:n(e.incapacidadesMonto).toFixed(2)}],K.work_disabilities=K.incapacity}if((e.licenciasMPMonto||0)>0){const U=Math.max(1,Math.round(Number(e.licenciasMPDias)||1));K.licenses||(K.licenses={}),K.licenses.licenseMP={start_date:w,final_date:y,amount:String(U),payment:n(e.licenciasMPMonto).toFixed(2)},K.maternities=[{start_date:w,final_date:y,amount:String(U),type:"1",payment:n(e.licenciasMPMonto).toFixed(2)}]}if((e.licenciasMonto||0)>0){const U=Math.max(1,Math.round(Number(e.licenciasDias)||1));K.licenses||(K.licenses={}),K.licenses.licenseR={start_date:w,final_date:y,amount:String(U),payment:n(e.licenciasMonto).toFixed(2)},K.paid_leaves=[{start_date:w,final_date:y,amount:String(U),payment:n(e.licenciasMonto).toFixed(2)}]}if((e.licenciasNRDias||0)>0){const U=Math.max(1,Math.round(Number(e.licenciasNRDias)||1));K.licenses||(K.licenses={}),K.licenses.licenseNR={start_date:e.licenciasNRInicio||w,final_date:e.licenciasNRFin||y,amount:String(U)},K.non_paid_leaves=[{start_date:e.licenciasNRInicio||w,final_date:e.licenciasNRFin||y,amount:String(U)}]}if((e.bonificacionesMonto||0)>0&&(K.bonuses=[{bonusS:n(e.bonificacionesMonto).toFixed(2),bonusNS:"0.00",salary_bonus:n(e.bonificacionesMonto).toFixed(2),non_salary_bonus:"0.00"}]),(e.dotacionMonto||0)>0){const U=n(e.dotacionMonto).toFixed(2);K.endowment=U,K.endowments=[{endowment:U}]}const P=n((e.rodamientoMonto||0)+(e.auxNoSalarialesMonto||0)+(e.alimentacionMonto||0));P>0&&(K.assistances=[{assistanceS:"0.00",assistanceNS:P.toFixed(2)}],K.aid=[{salary_assistance:"0.00",non_salary_assistance:P.toFixed(2)}]),(e.comisionesMonto||0)>0&&(K.commissions=[{commission:n(e.comisionesMonto).toFixed(2)}]),(e.huelgaLegalDias||0)>0&&(K.legal_strikes=[{start_date:e.huelgaLegalIni||w,final_date:e.huelgaLegalFin||y,amount:String(e.huelgaLegalDias)}],K.legal_strike=K.legal_strikes);const F=n((e.otrosIngresosMonto||0)+(e.gastosRepresentacionMonto||0));if(F>0){const U=F.toFixed(2);K.other_concepts=[{conceptS:"0.00",conceptNS:U,description:"Otros Devengados"}]}if(((e.compOrdMonto||0)>0||(e.compExtraMonto||0)>0||(e.compensatoriosMonto||0)>0)&&(K.compensations=[{compensationO:n(e.compOrdMonto||0).toFixed(2),compensationE:n((e.compExtraMonto||0)+(e.compensatoriosMonto||0)).toFixed(2)}]),(e.bonoAlimentacionMonto||0)>0){const U=n(e.bonoAlimentacionMonto).toFixed(2);K.bondEPCTVs=[{paymentS:"0.00",paymentNS:U,payment_foodS:"0.00",payment_foodNS:U}],K.vouchers=[{payment:U}]}if((e.indemnizacionMonto||0)>0){const U=n(e.indemnizacionMonto).toFixed(2);K.indemnification=U,K.indemnities=[{indemnity:U}]}if((e.reintegroDevMonto||0)>0){const U=n(e.reintegroDevMonto).toFixed(2);K.refund=U,K.refunds=[{refund:U}]}if((e.pagoTerceroDevMonto||0)>0){const U=n(e.pagoTerceroDevMonto).toFixed(2);K.payments_third_party=[{payment_third_party:U}],K.third_party_payments=[{third_party_payment:U}]}if((e.teletrabajoMonto||0)>0){const U=n(e.teletrabajoMonto).toFixed(2);K.teleworking=U,K.telecommuting=U}if((e.apoyoSostenimientoMonto||0)>0){const U=n(e.apoyoSostenimientoMonto).toFixed(2);K.sustaining_support=U,K.support_sustainability=U}if((e.bonifRetiroMonto||0)>0){const U=n(e.bonifRetiroMonto).toFixed(2);K.withdrawal_bonus=U,K.end_work_bonus=U}const X=n(e.saludDeduccion||0).toFixed(2),Z="4.00",Y=n(e.pensionDeduccion||0),H=m||Y===0?X:Y.toFixed(2),ae="4.00",M=n(e.solidaridadDeduccion||0),ee=M.toFixed(2),se=n(e.subsolidaridadDeduccion||0),le=se.toFixed(2),u={health:{percentage:Z,deduction:X},pension_fund:{percentage:ae,deduction:H}};if((M>0||se>0)&&(u.fundSP={percentage:M>0?"1.00":"0.00",deduction:ee,percentageSub:se>0?"1.00":"0.00",deductionSub:le}),(e.sindicatoDeduccion||0)>0){const U=n(e.sindicatoDeduccion).toFixed(2);u.trade_union=[{percentage:"1.00",deduction:U}],u.labor_union=[{percentage:"1.00",deduction:U}]}if((e.sancionPubDeduccion||0)>0||(e.sancionPrivDeduccion||0)>0){const U=n(e.sancionPubDeduccion||0).toFixed(2),de=n(e.sancionPrivDeduccion||0).toFixed(2);u.sanctions=[{sanctionPublic:U,sanctionPriv:de,public_sanction:U,private_sanction:de}]}if((e.libranzaDeduccion||0)>0){const U=n(e.libranzaDeduccion).toFixed(2);u.libranzas=[{description:"Deducción Libranza",deduction:U}],u.orders=[{description:"Deducción Libranza",deduction:U}]}if((e.anticipoDeduccion||0)>0&&(u.advances=[{advance:n(e.anticipoDeduccion).toFixed(2)}]),(e.pagoTerceroDeduccion||0)>0&&(u.third_party_payment=[{third_party_pay:n(e.pagoTerceroDeduccion).toFixed(2)}]),(e.pensionVoluntariaDeduccion||0)>0){const U=n(e.pensionVoluntariaDeduccion).toFixed(2);u.voluntary_pension=U,u.pension_voluntary=U}if((e.retencionDeduccion||0)>0&&(u.retefuente=n(e.retencionDeduccion).toFixed(2)),(e.afcDeduccion||0)>0&&(u.afc=n(e.afcDeduccion).toFixed(2)),(e.cooperativaDeduccion||0)>0&&(u.cooperative=n(e.cooperativaDeduccion).toFixed(2)),(e.embargoDeduccion||0)>0){const U=n(e.embargoDeduccion).toFixed(2);u.tax_embargo=U,u.tax_liens=U}if((e.planComplementarioDeduccion||0)>0){const U=n(e.planComplementarioDeduccion).toFixed(2);u.complementary_plan=U,u.supplementary_plan=U}if((e.educacionDeduccion||0)>0&&(u.education=n(e.educacionDeduccion).toFixed(2)),(e.reintegroDeduccion||0)>0&&(u.refund=n(e.reintegroDeduccion).toFixed(2)),(e.deudaDeduccion||0)>0&&(u.debt=n(e.deudaDeduccion).toFixed(2)),(e.otrasDeducciones||0)>0){const U=n(e.otrasDeducciones).toFixed(2);u.other_deductions=[{other_deduction:U}]}const Q=n(e.totalDevengos||0).toFixed(2),te=n(e.totalDeducciones||0).toFixed(2),me=n(e.netoPagar||0).toFixed(2),W=new Date(Date.now()-5*3600*1e3),_e=W.toISOString().slice(0,10),fe=W.toISOString().slice(11,19),ye={document_number:String(a),prefix:h,resolution_number:o.resolutionNumber||"18760000001",generation_city_id:String(N||L),worker_code:String(e.numeroDocumento||"00000000"),novelty:!1,pay_day:y,notes:"",rounding:"0.00",payroll_period_id:5,settlement_type_id:1,period:{settlement_start_date:w,settlement_end_date:y,amount_time:`${x}.00`,date_issue:_e,date_entry:f,departure_date:A,time_worked:x,generation_date:_e},general_information:{generation_date:_e,generation_time:fe,period_id:5,currency_id:272,trm:"0",type_xml_id:b==="1"?103:102},employee:j,payment:ce,payment_dates:[y],earn:K,deductions:u,total_earned:Q,deductions_total:te,total_voucher:me};if(b==="1"){ye.payroll_type="replace";const U=l!=null&&l.prefijo?`${l.prefijo}-${l.consecutivo}`:`NOM-${(l==null?void 0:l.consecutivo)||1}`;ye.relevant_predecessor={number:U,cune:(l==null?void 0:l.cune)||"",generation_date:((l==null?void 0:l.fechaGen)||i||`${r}-01-01`).slice(0,10)},ye.replacing_predecessor={number:U,cune:(l==null?void 0:l.cune)||"",generation_date:((l==null?void 0:l.fechaGen)||i||`${r}-01-01`).slice(0,10)}}return ye}async function xo(e,o,a,s,r){var y,f,A,x;const t=`${e}-${String(o).padStart(2,"0")}`,i=`${t}-01`,d=`${t}-31`,l=await pb.listAll("payroll_settlements",{filter:`settlement_date >= "${i}" && settlement_date <= "${d}" && status != "draft"`,expand:"employee_id,tx_id"}).catch(()=>[]),b=new Set,_=new Set,h=[];for(const p of l)p.employee_id&&(p.tx_id&&_.add(p.tx_id),b.add(p.employee_id),h.push({empId:p.employee_id,settlementDate:p.settlement_date,cesantias:n(Number(p.severance_amount||0)),intCes:n(Number(p.severance_interest_amount||0)),prima:n(Number(p.bonus_amount||0)),vacaciones:n(Number(p.vacation_amount||0)),vacDays:Number(p.vacation_days||0),indemnizacion:n(Number(p.indemnity_amount||0)),pendingSal:n(Number(p.pending_salary_amount||0)),pendingTrans:n(Number(p.pending_transport_amount||0))}));const w=await pb.listAll("transactions",{filter:`cross_type = "payroll_settlement" && date >= "${i}" && date <= "${d}" && status != "void" && status != "cancelled"`,expand:"third_party_id"}).catch(()=>[]);for(const p of w){const T=p.third_party_id;if(!T||_.has(p.id)||b.has(T))continue;const g=await pb.listAll("tx_lines",{filter:`tx_id = "${p.id}"`,expand:"account_id"}).catch(()=>[]);let N=0,v=0,I=0,L=0,k=0,m=0,D=0;for(const C of g){const R=String(((f=(y=C.expand)==null?void 0:y.account_id)==null?void 0:f.code)||C.account_code||""),B=String(C.description||"").toLowerCase(),j=Number(C.debit||0),q=Number(C.credit||0),J=j-q;R.startsWith("2370")||R.startsWith("510572")||B.includes("caja")||B.includes("ccf")||B.includes("parafiscal")||(R.startsWith("261005")||R.startsWith("510530")||B.includes("cesant")&&!B.includes("interes")?N+=J:R.startsWith("261010")||R.startsWith("510533")||B.includes("interes")?v+=J:R.startsWith("261020")||R.startsWith("510536")||B.includes("prima")?I+=J:R.startsWith("261015")||R.startsWith("510539")||B.includes("vacacion")&&!B.includes("caja")?L+=J:R.startsWith("510569")||R.startsWith("510560")||B.includes("indemniz")?k+=J:R.startsWith("510506")||B.includes("salario pend")?m+=J:(R.startsWith("510527")||B.includes("transporte pend"))&&(D+=J))}let S=p.date;const O=((A=p.description)==null?void 0:A.match(/Retiro:\s*(\d{4}-\d{2}-\d{2})/i))||((x=p.cross_number)==null?void 0:x.match(/(\d{4}-\d{2}-\d{2})/));O&&(S=O[1]),h.push({empId:T,settlementDate:S,cesantias:n(N),intCes:n(v),prima:n(I),vacaciones:n(L),vacDays:0,indemnizacion:n(k),pendingSal:n(m),pendingTrans:n(D)})}for(const p of h){const T=s?Ue(s,p.empId):null,g=Number((T==null?void 0:T.basic_salary)||0);let N=p.vacDays;N<=0&&p.vacaciones>0&&(g>0&&(N=Math.round(p.vacaciones/(g/30)*100)/100),N<=0&&(N=1));const v=a.get(p.empId);if(v){v.fechaRetiro=p.settlementDate,v.cesantiasMonto=n((v.cesantiasMonto||0)+p.cesantias),v.interesesCesantiasMonto=n((v.interesesCesantiasMonto||0)+p.intCes),v.primaMonto=n((v.primaMonto||0)+p.prima),v.vacacionesCompensadasMonto=n((v.vacacionesCompensadasMonto||0)+p.vacaciones),v.vacacionesCompensadasDias=(v.vacacionesCompensadasDias||0)+N,v.indemnizacionMonto=n((v.indemnizacionMonto||0)+p.indemnizacion);const I=n(p.cesantias+p.intCes+p.prima+p.vacaciones+p.indemnizacion+p.pendingSal+p.pendingTrans);v.totalDevengos=n(v.totalDevengos+I),v.netoPagar=n(v.totalDevengos-v.totalDeducciones)}else{const I=await pb.get("third_parties",p.empId).catch(()=>null);if(I){const L=I.first_name&&I.last_name?`${I.first_name} ${I.last_name}`:I.name||"Empleado";let k="Empleado",m="",D="Apellido",S="";const O=String(I.first_name||"").trim(),C=String(I.last_name||"").trim();if(O&&C){const G=O.split(/\s+/).filter(Boolean);k=G[0]||"Empleado",m=G.slice(1).join(" ");const re=C.split(/\s+/).filter(Boolean);D=re[0]||"Apellido",S=re.slice(1).join(" ")}else{const G=L.trim().split(/\s+/).filter(Boolean);G.length>=4?(k=G[0],m=G.slice(1,G.length-2).join(" "),D=G[G.length-2],S=G[G.length-1]):G.length===3?(k=G[0],m="",D=G[1],S=G[2]):G.length===2?(k=G[0],m="",D=G[1],S=""):(k=G[0]||"Empleado",m="",D=G[0]||"SinApellido",S="")}const R=(T==null?void 0:T.contract_type)||I.contract_type||"INDEFINIDO";let B="2";R==="TERMINADO_FIJO"||R==="FIJO"?B="1":R==="INDEFINIDO"?B="2":R==="OBRA_LABOR"?B="3":R==="APRENDIZAJE"?B="4":(R==="PRACTICA"||R==="PRACTICAS")&&(B="5");const q=((T==null?void 0:T.start_date)||I.date_hired||I.hire_date||I.fecha_ingreso||"").trim()||`${t}-01`,J=n(p.cesantias+p.intCes+p.prima+p.vacaciones+p.indemnizacion+p.pendingSal+p.pendingTrans);a.set(p.empId,{empId:p.empId,nombreCompleto:L,primerNombre:k,otrosNombres:m,primerApellido:D,segundoApellido:S,tipoDocumento:I.doc_type||"CC",numeroDocumento:I.doc_number||p.empId,cargo:(T==null?void 0:T.position)||I.notes||"Colaborador",email:I.email||"",banco:(I.bank_name||"").trim(),numeroCuenta:(I.bank_account||"").trim(),tipoCuenta:I.bank_account_type||"Ahorros",metodoPago:I.payment_method==="10"||!I.bank_account&&I.payment_method!=="30"&&I.payment_method!=="47"&&I.payment_method!=="42"?"EFECTIVO":"TRANSFERENCIA",metodoPagoCode:I.payment_method||(I.bank_account?"30":"10"),fechaIngreso:q,fechaRetiro:p.settlementDate,tipoTrabajador:"01",subTipoTrabajador:T!=null&&T.is_pensioner||I.is_pensioner?"01":"00",is_pensioner:!!(T!=null&&T.is_pensioner||I.is_pensioner),tipoContratoCode:B,salarioIntegral:!1,altoRiesgo:!1,deptCode:I.dept_code||r.deptCode,cityCode:I.city_code||r.cityCode,direccion:I.address||r.companyDir,sueldoBasico:g,salarioContrato:g,totalDevengos:J,totalDeducciones:0,netoPagar:J,totalEmpleador:0,diasLaborados:0,ibc:0,auxilioTransporte:p.pendingTrans,horasExtrasMonto:0,otBreakdownMap:{},comisionesMonto:0,bonificacionesMonto:0,incapacidadesMonto:0,licenciasMonto:0,vacacionesMonto:0,primaMonto:p.prima,cesantiasMonto:p.cesantias,interesesCesantiasMonto:p.intCes,dotacionMonto:0,otrosIngresosMonto:0,gastosRepresentacionMonto:0,rodamientoMonto:0,auxNoSalarialesMonto:0,alimentacionMonto:0,compensatoriosMonto:0,teletrabajoMonto:0,apoyoSostenimientoMonto:0,bonoAlimentacionMonto:0,indemnizacionMonto:p.indemnizacion,viaticoSalMonto:0,viaticoNoSalMonto:0,compOrdMonto:0,compExtraMonto:0,pagoTerceroDevMonto:0,bonifRetiroMonto:0,reintegroDevMonto:0,huelgaLegalDias:0,huelgaLegalIni:"",huelgaLegalFin:"",vacacionesCompensadasMonto:p.vacaciones,vacacionesCompensadasDias:N,licenciasMPDias:0,licenciasMPMonto:0,incapacidadTipo:1,saludDeduccion:0,pensionDeduccion:0,solidaridadDeduccion:0,retencionDeduccion:0,sindicatoDeduccion:0,libranzaDeduccion:0,anticipoDeduccion:0,embargoDeduccion:0,deudaDeduccion:0,pensionVoluntariaDeduccion:0,afcDeduccion:0,cooperativaDeduccion:0,planComplementarioDeduccion:0,educacionDeduccion:0,pagoTerceroDeduccion:0,sancionPrivDeduccion:0,sancionPubDeduccion:0,reintegroDeduccion:0,otrasDeducciones:0,licenciasNRDias:0,licenciasNRInicio:"",licenciasNRFin:""})}}}}async function Ga(e,o,a){const s=`${e}-${String(o).padStart(2,"0")}`,r=await pb.listAll("payroll_periods",{filter:`date_from ~ "${s}" || date_to ~ "${s}"`,sort:"date_from"}).catch(()=>[]),t=l=>!!(l!=null&&l.tx_id&&(Array.isArray(l.tx_id)?l.tx_id.length>0:String(l.tx_id).trim()!=="")),i=l=>((l==null?void 0:l.status)==="approved"||(l==null?void 0:l.status)==="paid")&&t(l);if(a){const l=r.find(b=>b.id===a)||await pb.get("payroll_periods",a).catch(()=>null);if(!l)return{ok:!1,message:`No se encontró el período de nómina asociado (${a}).`};if(!i(l))return{ok:!1,message:`Bloqueado: El período "${l.name||s}" no ha sido aprobado y contabilizado en su totalidad (estado actual: ${l.status||"draft"}). Aprueba el período en Contabilidad antes de generar o firmar documentos.`}}if(!r.length)return{ok:!1,message:`No se encontraron períodos de nómina para ${s}.`};const d=r.filter(l=>!i(l));if(d.length>0){const l=d.map(b=>`"${b.name||b.id}" (${b.status||"draft"}${t(b)?"":", sin asiento contable"})`).join(", ");return{ok:!1,message:`Bloqueado: La nómina del mes ${s} tiene períodos sin aprobar/contabilizar en su totalidad: ${l}. Debes aprobarlos primero.`}}return{ok:!0,periods:r}}async function Ja(e,o,a){var s,r,t,i;a&&(a.disabled=!0,a.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Generando XML UBL 2.1 con CUNE SHA-384...');try{const d=`${e}-${String(o).padStart(2,"0")}`,l=await Ga(e,o);if(!l.ok)return showToast(l.message||"El período no está aprobado en contabilidad.","error");const b=l.periods||[],_=b.map(c=>c.id),h=((s=b[0])==null?void 0:s.date_from)||`${d}-01`,w=((r=b[b.length-1])==null?void 0:r.date_to)||`${d}-30`,y=_.map(c=>`period_id = "${c}"`).join(" || "),f=await pb.listAll("payroll_lines",{filter:y,expand:"employee_id,period_id"});if(!f.length)return showToast("No hay liquidaciones registradas en los períodos de este mes.","warning");const A=await pb.listAll("settings",{filter:'key="company_rules" || key="company" || key="company_name" || key="company_nit" || key="company_address" || key="company_dv" || key="ftech_software_pin" || key="ftech_environment"'}).catch(()=>[]);let x="Empresa S.A.S.",p="900000000",T="0",g="Calle Principal",N="76",v="76001",I="75315",L="1";const k=A.find(c=>c.key==="company");if(k)try{const c=typeof k.value=="string"?JSON.parse(k.value):k.value;x=c.name||c.razon_social||x,p=c.nit||p,T=c.dv||T,g=c.address||g,N=c.dept_code||c.state_code||N,v=c.city_code||v}catch{}else{const c=A.find(F=>F.key==="company_name"),E=A.find(F=>F.key==="company_nit"),z=A.find(F=>F.key==="company_address"),P=A.find(F=>F.key==="company_dv");c&&(x=c.value),E&&(p=E.value),z&&(g=z.value),P&&P.value&&(T=P.value)}const m=A.find(c=>c.key==="ftech_software_pin"||c.key==="dian_software_pin");m&&m.value&&(I=m.value);const D=A.find(c=>c.key==="ftech_environment");D&&(D.value==="demo"||D.value==="2"||D.value==="pruebas")&&(L="2"),p=String(p).split("-")[0].replace(/[^0-9]/g,"")||"900000000",T=String(T).replace(/[^0-9]/g,""),(!T||T==="0")&&(T=vo(p));const O=(await pb.listAll("dian_resolutions",{filter:'document_type="NE" && active=true'}).catch(()=>[]))[0]||null;let C="NOM",R=1;O?(C=(O.prefix||"NOM").trim(),R=Number(O.current_number||1)):R=(((t=(await pb.listAll("electronic_payrolls",{sort:"-consecutivo",perPage:1}).catch(()=>[]))[0])==null?void 0:t.consecutivo)||0)+1;const B=new Map,{config:j}=await Ye().catch(()=>({config:null})),q=await pb.listAll("payroll_novelties",{filter:y}).catch(()=>[]),J=new Map;q.forEach(c=>{c.employee_id&&(J.has(c.employee_id)||J.set(c.employee_id,[]),J.get(c.employee_id).push(c))}),f.forEach(c=>{var na,qt,ia;const E=(na=c.expand)==null?void 0:na.employee_id;if(!E)return;const z=E.id,P=j?Ue(j,z):null,F=J.get(z)||[],V=F.filter(et=>et.type==="LICENCIA_NO_REMUNERADA"||et.type==="PERMISO_NO_REMUNERADO"||et.type==="SUSPENSION"),X=V.reduce((et,gt)=>et+(gt.qty||0),0),Z=((qt=V[0])==null?void 0:qt.date_from)||"",Y=((ia=V[0])==null?void 0:ia.date_to)||Z,H=F.find(et=>et.type==="RETIRO"),ae=(H?H.date_from||H.date||"":(P==null?void 0:P.end_date)||"").trim(),M=c.days_worked!==void 0&&c.days_worked!==null&&!isNaN(Number(c.days_worked))?Number(c.days_worked):30,ee=n((c.salary_base||0)/30*M),se=ht(c),le=se.total_amount||n(c.overtime||0),u=yt(c),Q=n(Number(u.comisiones||0)),te=n(Number(u.bonificacion||0)),me=n(Number(u.ajuste_salarial||0)),W=n(Number(u.incapacidades||0)),_e=n(Number(u.licencias||0)),fe=n(Number(u.vacaciones_disfrutadas||0)),ye=n(Number(u.dotaciones||0)),U=n(Number(u.otros_ingresos||0)),de=n(Number(u.gastos_representacion||0)),xe=n(Number(u.rodamiento||0)),Ee=n(Number(u.aux_no_salariales||0)),ke=n(Number(u.alimentacion||0)),Oe=n(Number(u.compensatorios||0)),Pe=n(Number(u.teletrabajo||0)),Be=n(Number(u.apoyo_sostenimiento||0)),oe=n(Number(u.bono_alimentacion||0)),ze=n(Number(u.indemnizacion||0)),Se=n(Number(u.vacaciones_compensadas||0)),Ie=Number(u.dias_vacaciones_compensadas||0),Le=Number(u.dias_licencia_mp||0),Je=Le>0?n((c.salary_base||0)/30*Le):0,Ae=Number(u.incapacidades_tipo||1),Fe=n(Number(u.pension_voluntaria||0)),We=n(Number(u.ahorro_afc||0)),Qe=n(Number(u.cooperativa||0)),ge=n(Number(u.plan_complementario||0)),we=n(Number(u.educacion||0)),Ge=n(Number(u.pago_tercero||0)),tt=n(Number(u.viatico_salarial||0)),ot=n(Number(u.viatico_no_salarial||0)),ve=n(Number(u.compensacion_ordinaria||0)),$e=n(Number(u.compensacion_extraordinaria||0)),pe=n(Number(u.pago_tercero_devengo||0)),Ne=n(Number(u.bonificacion_retiro||0)),ue=n(Number(u.reintegro_devengo||0)),he=Number(u.dias_huelga_legal||0),Re=String(u.huelga_legal_inicio||""),je=String(u.huelga_legal_fin||""),Me=n(Number(u.sancion_privada||0)),Ze=n(Number(u.sancion_publica||0)),Ke=n(Number(u.reintegro_deduccion||0)),it=n(Number(c.cesantias||0)),at=n(Number(c.intereses_ces||0)),lt=n(Number(c.prima||0)),Ce=n(Number(c.vacaciones||0)),Ve=n(Number(u.prima_servicios||u.prima_pagada||u.prima||0)),Xe=n(Number(u.cesantias_pagadas||u.cesantias||0)),nt=n(Number(u.intereses_cesantias||u.intereses_cesantias_pagados||0)),At=c.deduction_health||0,bt=c.deduction_pension||0,wt=c.solidarity_fund||0,Et=c.withholding_tax||0,xt=n(Number(u.sindicato||0)),Gt=n(Number(u.libranza||0)),Jt=n(Number(u.prestamos||0)),Da=n(Number(u.embargo||0)),oa=n(Number(u.deuda||0)),Sa=n(Number(u.cxc||0)),mt=n(Number(c.deduction_other||0)+Sa),It=ut(c),Ft=vt(c),Tt=n(It-Ft),Wt=(c.employer_health||0)+(c.employer_pension||0)+(c.employer_arl||0)+(c.sena||0)+(c.icbf||0)+(c.caja_comp||0),Xt=it+at+lt+Ce,Yt=It+Wt+Xt,sa=n(ee+le+Q+W+_e+fe+te+me),ie=B.get(z);if(ie)ie.sueldoBasico+=ee,ie.totalDevengos+=It,ie.totalDeducciones+=Ft,ie.netoPagar+=Tt,ie.totalEmpleador+=Yt,ie.diasLaborados+=M,ie.ibc+=sa,ie.auxilioTransporte+=c.transport_allowance||0,ie.horasExtrasMonto+=le,ie.comisionesMonto+=Q,ie.bonificacionesMonto+=te,ie.incapacidadesMonto+=W,ie.licenciasMonto+=_e,ie.vacacionesMonto+=fe,ie.primaMonto+=Ve,ie.cesantiasMonto+=Xe,ie.interesesCesantiasMonto+=nt,ie.dotacionMonto+=ye,ie.otrosIngresosMonto+=U+me,ie.gastosRepresentacionMonto+=de,ie.rodamientoMonto+=xe,ie.auxNoSalarialesMonto+=Ee,ie.alimentacionMonto+=ke,ie.compensatoriosMonto+=Oe,ie.teletrabajoMonto=(ie.teletrabajoMonto||0)+Pe,ie.apoyoSostenimientoMonto=(ie.apoyoSostenimientoMonto||0)+Be,ie.bonoAlimentacionMonto=(ie.bonoAlimentacionMonto||0)+oe,ie.indemnizacionMonto=(ie.indemnizacionMonto||0)+ze,ie.viaticoSalMonto=(ie.viaticoSalMonto||0)+tt,ie.viaticoNoSalMonto=(ie.viaticoNoSalMonto||0)+ot,ie.compOrdMonto=(ie.compOrdMonto||0)+ve,ie.compExtraMonto=(ie.compExtraMonto||0)+$e,ie.pagoTerceroDevMonto=(ie.pagoTerceroDevMonto||0)+pe,ie.bonifRetiroMonto=(ie.bonifRetiroMonto||0)+Ne,ie.reintegroDevMonto=(ie.reintegroDevMonto||0)+ue,ie.huelgaLegalDias=(ie.huelgaLegalDias||0)+he,!ie.huelgaLegalIni&&Re&&(ie.huelgaLegalIni=Re),je&&(ie.huelgaLegalFin=je),ie.vacacionesCompensadasMonto=(ie.vacacionesCompensadasMonto||0)+Se,ie.vacacionesCompensadasDias=(ie.vacacionesCompensadasDias||0)+Ie,ie.licenciasMPDias=(ie.licenciasMPDias||0)+Le,ie.licenciasMPMonto=(ie.licenciasMPMonto||0)+Je,ie.incapacidadTipo=Ae,ie.saludDeduccion+=At,ie.pensionDeduccion+=bt,ie.solidaridadDeduccion+=wt,ie.retencionDeduccion+=Et,ie.sindicatoDeduccion+=xt,ie.libranzaDeduccion+=Gt,ie.anticipoDeduccion+=Jt,ie.embargoDeduccion+=Da,ie.deudaDeduccion+=oa,ie.pensionVoluntariaDeduccion=(ie.pensionVoluntariaDeduccion||0)+Fe,ie.afcDeduccion=(ie.afcDeduccion||0)+We,ie.cooperativaDeduccion=(ie.cooperativaDeduccion||0)+Qe,ie.planComplementarioDeduccion=(ie.planComplementarioDeduccion||0)+ge,ie.educacionDeduccion=(ie.educacionDeduccion||0)+we,ie.pagoTerceroDeduccion=(ie.pagoTerceroDeduccion||0)+Ge,ie.sancionPrivDeduccion=(ie.sancionPrivDeduccion||0)+Me,ie.sancionPubDeduccion=(ie.sancionPubDeduccion||0)+Ze,ie.reintegroDeduccion=(ie.reintegroDeduccion||0)+Ke,ie.otrasDeducciones+=mt,ie.licenciasNRDias=(ie.licenciasNRDias||0)+X,!ie.licenciasNRInicio&&Z&&(ie.licenciasNRInicio=Z),Y&&(ie.licenciasNRFin=Y),!ie.fechaRetiro&&ae&&(ie.fechaRetiro=ae),se.breakdown&&Array.isArray(se.breakdown)&&se.breakdown.forEach(et=>{(et.hours>0||et.amount>0)&&(ie.otBreakdownMap[et.key]||(ie.otBreakdownMap[et.key]={key:et.key,label:et.label,factor:et.factor,hours:0,amount:0}),ie.otBreakdownMap[et.key].hours+=et.hours||0,ie.otBreakdownMap[et.key].amount+=et.amount||0)});else{const et=E.first_name&&E.last_name?`${E.first_name} ${E.last_name}`:E.name||"Empleado";let gt="Empleado",Pt="",kt="Apellido",$t="";const Rt=String(E.first_name||"").trim(),ra=String(E.last_name||"").trim();if(Rt&&ra){const He=Rt.split(/\s+/).filter(Boolean);gt=He[0]||"Empleado",Pt=He.slice(1).join(" ");const da=ra.split(/\s+/).filter(Boolean);kt=da[0]||"Apellido",$t=da.slice(1).join(" ")}else{const He=et.trim().split(/\s+/).filter(Boolean);He.length>=4?(gt=He[0],Pt=He.slice(1,He.length-2).join(" "),kt=He[He.length-2],$t=He[He.length-1]):He.length===3?(gt=He[0],Pt="",kt=He[1],$t=He[2]):He.length===2?(gt=He[0],Pt="",kt=He[1],$t=""):(gt=He[0]||"Empleado",Pt="",kt=He[0]||"SinApellido",$t="")}const la={};se.breakdown&&Array.isArray(se.breakdown)&&se.breakdown.forEach(He=>{(He.hours>0||He.amount>0)&&(la[He.key]={key:He.key,label:He.label,factor:He.factor,hours:He.hours||0,amount:He.amount||0})});const Nt=(P==null?void 0:P.contract_type)||E.contract_type||"INDEFINIDO";let Ct="2";Nt==="TERMINADO_FIJO"||Nt==="FIJO"?Ct="1":Nt==="INDEFINIDO"?Ct="2":Nt==="OBRA_LABOR"?Ct="3":Nt==="APRENDIZAJE"?Ct="4":(Nt==="PRACTICA"||Nt==="PRACTICAS")&&(Ct="5");const Ta=((P==null?void 0:P.start_date)||E.date_hired||E.hire_date||E.fecha_ingreso||"").trim()||h||`${d}-01`;B.set(z,{empId:z,nombreCompleto:et,primerNombre:gt,otrosNombres:Pt,primerApellido:kt,segundoApellido:$t,tipoDocumento:E.doc_type||"CC",numeroDocumento:E.doc_number||"00000000",cargo:(P==null?void 0:P.position)||E.notes||"Colaborador",email:E.email||"",banco:(E.bank_name||"").trim(),numeroCuenta:(E.bank_account||"").trim(),tipoCuenta:E.bank_account_type||"Ahorros",metodoPago:E.payment_method==="10"||!E.bank_account&&E.payment_method!=="30"&&E.payment_method!=="47"&&E.payment_method!=="42"?"EFECTIVO":"TRANSFERENCIA",metodoPagoCode:E.payment_method||(E.bank_account?"30":"10"),fechaIngreso:Ta,fechaRetiro:ae,tipoTrabajador:"01",subTipoTrabajador:P!=null&&P.is_pensioner||E.is_pensioner?"01":"00",is_pensioner:!!(P!=null&&P.is_pensioner||E.is_pensioner),tipoContratoCode:Ct,salarioIntegral:!1,altoRiesgo:!1,deptCode:E.dept_code||N,cityCode:E.city_code||v,direccion:E.address||g,sueldoBasico:ee,salarioContrato:Number((P==null?void 0:P.basic_salary)||c.salary_base||ee),totalDevengos:It,totalDeducciones:Ft,netoPagar:Tt,totalEmpleador:Yt,diasLaborados:M,ibc:sa,auxilioTransporte:c.transport_allowance||0,horasExtrasMonto:le,otBreakdownMap:la,comisionesMonto:Q,bonificacionesMonto:te,incapacidadesMonto:W,licenciasMonto:_e,vacacionesMonto:fe,primaMonto:Ve,cesantiasMonto:Xe,interesesCesantiasMonto:nt,dotacionMonto:ye,otrosIngresosMonto:U+me,gastosRepresentacionMonto:de,rodamientoMonto:xe,auxNoSalarialesMonto:Ee,alimentacionMonto:ke,compensatoriosMonto:Oe,teletrabajoMonto:Pe,apoyoSostenimientoMonto:Be,bonoAlimentacionMonto:oe,indemnizacionMonto:ze,viaticoSalMonto:tt,viaticoNoSalMonto:ot,compOrdMonto:ve,compExtraMonto:$e,pagoTerceroDevMonto:pe,bonifRetiroMonto:Ne,reintegroDevMonto:ue,huelgaLegalDias:he,huelgaLegalIni:Re,huelgaLegalFin:je,vacacionesCompensadasMonto:Se,vacacionesCompensadasDias:Ie,licenciasMPDias:Le,licenciasMPMonto:Je,incapacidadTipo:Ae,saludDeduccion:At,pensionDeduccion:bt,solidaridadDeduccion:wt,retencionDeduccion:Et,sindicatoDeduccion:xt,libranzaDeduccion:Gt,anticipoDeduccion:Jt,embargoDeduccion:Da,deudaDeduccion:oa,pensionVoluntariaDeduccion:Fe,afcDeduccion:We,cooperativaDeduccion:Qe,planComplementarioDeduccion:ge,educacionDeduccion:we,pagoTerceroDeduccion:Ge,sancionPrivDeduccion:Me,sancionPubDeduccion:Ze,reintegroDeduccion:Ke,otrasDeducciones:mt,licenciasNRDias:X,licenciasNRInicio:Z,licenciasNRFin:Y})}}),await xo(e,o,B,j,{deptCode:N,cityCode:v,companyDir:g});const G=Array.from(B.values());let re=0;const ne=new Date(Date.now()-5*3600*1e3),ce=ne.toISOString().slice(0,10),K=ne.toISOString().slice(11,19)+"-05:00";for(let c=0;c<G.length;c++){const E=G[c],P=(await pb.listAll("electronic_payrolls",{filter:`ano=${e} && mes=${o} && (employee_id="${E.empId}" || (xml_generado ~ "${E.numeroDocumento}"))`})).filter(se=>{const le=(se.prefijo||"").toUpperCase();return!le.startsWith("NA")&&!le.startsWith("AJ")&&le!=="NANE"});if(P.find(se=>se.estado_dian==="APROBADO"))continue;const V=P.find(se=>(se.estado_dian==="PENDIENTE"||se.estado_dian==="RECHAZADO")&&se.estado_dian!=="ANULADO");let X=0,Z=C,Y=null;V&&V.consecutivo?(X=V.consecutivo,V.prefijo&&(Z=V.prefijo),Y=V.id):(X=R++,re++);const ae=Va(E,{companyName:x,companyNit:p,companyDv:T,companyDir:g,deptCode:N,cityCode:v,prefijo:Z,ambienteDian:L},X,Z,e,o,h,w,null,null),M=JSON.stringify(ae,null,2),ee={periodo_id:((i=b[0])==null?void 0:i.id)||void 0,employee_id:E.empId,ano:e,mes:o,consecutivo:X,prefijo:Z,total_devengos:n(E.totalDevengos),total_deducciones:n(E.totalDeducciones),total_neto:n(E.netoPagar),total_empleador:n(E.totalEmpleador),total_empleados:1,xml_generado:M,estado_dian:(V==null?void 0:V.estado_dian)||"PENDIENTE",numero_envio:1,fecha_envio:todayStr(),cufe:""};Y?await pb.update("electronic_payrolls",Y,ee):await pb.create("electronic_payrolls",ee)}O&&re>0&&await pb.update("dian_resolutions",O.id,{current_number:R}).catch(c=>console.warn("No se pudo actualizar current_number en la resolución NE:",c)),showToast(`Nómina Electrónica UBL 2.1 estructurada exitosamente. ${G.length} volantes individuales listos para firma y transmisión ante la DIAN.`,"success"),Bt($("#page-content"))}catch(d){showToast(d.message,"error")}finally{a&&(a.disabled=!1,a.innerHTML='<i class="fas fa-file-export mr-1"></i>Generar Nómina Electrónica (Individual por Empleado)')}}window.openNominaWorkerDetailModal=async function(e){var o,a,s;try{const r=await pb.get("electronic_payrolls",e,{expand:"employee_id"}),t=((o=r.expand)==null?void 0:o.employee_id)||{},i=(r.xml_generado||"").trim(),d=i.startsWith("{");let l=null;if(d)try{l=JSON.parse(i)}catch{}const b=d&&l?esc(JSON.stringify(l,null,2)):i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");let _="— (Se asignará y sellará digitalmente tras la firma y validación DIAN)";r.estado_dian==="APROBADO"&&r.cufe?r.cufe.startsWith("SIM-")?_=`${esc(r.cufe)} <span class="badge ml-2 font-bold" style="background:#FEF3C7;color:#92400E">Simulación Local</span>`:_=`${esc(r.cufe)} <span class="badge badge-green ml-2 font-bold">Oficial DIAN</span>`:r.estado_dian==="SIMULADO"&&r.cufe?_=`${esc(r.cufe)} <span class="badge ml-2 font-bold" style="background:#EDE9FE;color:#5B21B6">Simulación Local</span>`:(r.estado_dian==="EN_PROCESO"||r.estado_dian==="EN_COLA")&&(_='<span class="text-blue-600 font-semibold"><i class="fas fa-spinner fa-spin mr-1"></i>En proceso de firma y validación DIAN...</span>');const h=r.prefijo&&(r.prefijo.startsWith("NA")||r.prefijo.startsWith("AJ")||r.prefijo==="NANE")||i.includes("NominaIndividualDeAjuste")||i.includes('"payroll_type"')||i.includes("predecessor"),w=h&&(l&&(l.payroll_type==="delete"||!!l.deleting_predecessor)||i.includes("<TipoNota>2</TipoNota>")||i.includes("<Eliminando>")),y=h&&!w;let f="";if(l)f=((a=l.deleting_predecessor)==null?void 0:a.number)||((s=l.relevant_predecessor)==null?void 0:s.number)||"";else{const T=i.match(/Numero\s*=\s*"([^"]*)"/i);f=T?T[1]:""}const A=w?"Nota de Ajuste de Nómina Electrónica — Eliminación (Tipo 2)":y?"Nota de Ajuste de Nómina Electrónica — Reemplazo (Tipo 1)":"Volante Individual de Nómina Electrónica — DIAN",x=`
      <div class="space-y-4 text-left text-xs">
        <div class="bg-gray-50 p-3 rounded-xl border flex justify-between items-center">
          <div>
            <div class="font-bold text-sm text-gray-800">${esc(A)}</div>
            <div class="text-gray-500">Empleado: <strong>${esc(t.name||"Empleado")}</strong> | Documento: <strong class="font-mono">${esc(t.doc_number||"—")}</strong></div>
            <div class="text-gray-400 text-3xs mt-0.5">Consecutivo: <strong>${esc(r.prefijo||"NOM")}-${esc(r.consecutivo||"0")}</strong>${f?` | Predecesor: <strong class="text-amber-700">${esc(f)}</strong>`:""}</div>
          </div>
          <span class="badge font-bold ${r.estado_dian==="APROBADO"?"badge-green":r.estado_dian==="RECHAZADO"?"badge-red":r.estado_dian==="EN_PROCESO"?"badge-blue":"badge-amber"}">${r.estado_dian||"PENDIENTE"}</span>
        </div>

        ${w?`
          <div class="bg-red-50 border border-red-200 text-red-900 p-3 rounded-xl flex items-start gap-3">
            <i class="fas fa-ban text-red-500 mt-1 text-base"></i>
            <div>
              <strong class="font-bold text-xs text-red-950">Comprobante de Anulación Fiscal (Tipo 2 — Eliminar)</strong>
              <p class="text-3xs text-red-800 mt-0.5 leading-relaxed">
                Este documento anula formalmente ante la DIAN el comprobante previo <strong>${esc(f||"predecesor")}</strong>. Por directriz técnica DIAN (Resolución 000013/2021), una nota de eliminación no contiene devengos ni deducciones y su valor nominal es $0,00 para extinguir los efectos tributarios del documento original.
              </p>
            </div>
          </div>
        `:`
          <div class="grid grid-cols-3 gap-2 text-center bg-blue-50 p-3 rounded-xl border border-blue-100">
            <div><div class="text-gray-400 text-3xs">TOTAL DEVENGOS</div><div class="font-bold text-blue-900">${fmt(r.total_devengos||0)}</div></div>
            <div><div class="text-gray-400 text-3xs">TOTAL DEDUCCIONES</div><div class="font-bold text-red-900">${fmt(r.total_deducciones||0)}</div></div>
            <div><div class="text-gray-400 text-3xs">NETO A PAGAR</div><div class="font-bold text-emerald-800 text-sm">${fmt(r.total_neto||0)}</div></div>
          </div>
        `}

        <div class="border rounded-xl p-3 bg-white space-y-1 text-3xs">
          <div class="flex justify-between items-center"><span class="text-gray-400">CUNE:</span><span class="font-mono text-gray-700 font-bold break-all">${_}</span></div>
          <div class="flex justify-between"><span class="text-gray-400">ID Transacción DIAN:</span><span class="font-mono text-gray-700">${esc(r.ftech_transaction_id||"—")}</span></div>
          <div class="flex justify-between"><span class="text-gray-400">Estado DIAN:</span><span class="font-bold">${esc(r.estado_dian||"PENDIENTE")}</span></div>
          ${r.dian_response?`
            <div class="mt-2 pt-2 border-t text-left">
              <span class="text-gray-400 block mb-0.5 font-medium">Respuesta del Servidor DIAN:</span>
              <div class="p-2 rounded font-mono text-3xs ${r.estado_dian==="RECHAZADO"?"text-red-800 bg-red-50 border border-red-200":"text-gray-700 bg-gray-50 border"}">${esc(r.dian_response)}</div>
            </div>
          `:""}
        </div>

        <div class="border rounded-xl p-3 bg-white space-y-2">
          <div class="flex justify-between items-center border-b pb-1">
            <div class="font-bold text-xs text-gray-700">${d?"Payload Nativo JSON (DIAN API — UBL 2.1)":"UBL 2.1 NominaIndividual (XML para DIAN)"}</div>
            <span class="text-3xs ${d?"text-emerald-700 bg-emerald-50 border border-emerald-200":"text-blue-700 bg-blue-50 border border-blue-200"} px-2 py-0.5 rounded font-mono font-bold">${d?"JSON Nativo DIAN API":"XML DIAN"}</span>
          </div>
          <pre class="font-mono text-3xs bg-gray-900 ${d?"text-emerald-400":"text-green-400"} p-3 rounded-lg overflow-auto max-h-60" style="white-space: pre-wrap;">${b}</pre>
        </div>
      </div>
    `,p=`
      <div class="flex justify-between items-center w-full">
        <div class="flex gap-2">
          <button class="btn btn-outline border-indigo-600 text-indigo-700 hover:bg-indigo-50" onclick="closeModal(); window.previewNominaModal('${esc(r.id)}')">
            <i class="fas fa-file-invoice mr-1 text-indigo-600"></i>Ver Volante Previo
          </button>
          ${r.estado_dian==="APROBADO"||r.cufe?`
            <button class="btn btn-outline border-amber-600 text-amber-700 hover:bg-amber-50" onclick="closeModal(); window.openNominaAjusteModal('${esc(r.id)}')">
              <i class="fas fa-file-pen mr-1 text-amber-600"></i>Emitir Nota de Ajuste DIAN
            </button>
          `:""}
        </div>
        <button class="btn btn-primary" onclick="closeModal()">Cerrar</button>
      </div>
    `;openModal(`Detalle Nómina Individual — ${t.name||"Empleado"} (${r.prefijo||"NOM"}-${r.consecutivo||"0"})`,x,p,!0)}catch(r){showToast("Error al abrir detalle: "+r.message,"error")}};async function fa(e,o=!1){try{showToast("Transmitiendo comprobante de nómina a la DIAN...","info");const a=await pb.send("/api/dian/nomina/emit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:e,reassignConsecutive:o})});a&&a.success?(a.simulated?showToast("Nómina procesada en MODO SIMULACIÓN. (No transmitida a DIAN real - Verifique credenciales en Configuración)","warning"):a.status==="APROBADO"?showToast("Nómina Electrónica APROBADA y validada por la DIAN.","success"):a.status==="EN_PROCESO"?showToast(`Nómina en proceso de validación DIAN. (ID: ${a.transactionID||"OK"})`,"info"):a.status==="RECHAZADO"?showToast(`Nómina rechazada por DIAN: ${a.message||"Verifique detalles"}`,"error"):showToast(`Nómina emitida: Estado ${a.status}`,"info"),Bt($("#page-content"))):showToast(a.message||"Error al emitir nómina electrónica","error")}catch(a){showToast(a.message||"Error en comunicación DIAN","error")}}window.emitNominaElectronicaDian=async function(e){var o,a,s;try{const r=await pb.get("electronic_payrolls",e),t=await Ga(Number(r.ano),Number(r.mes),r.periodo_id||void 0);if(!t.ok)return showToast(t.message||"El período no ha sido aprobado en su totalidad en contabilidad.","error");const i=`${r.prefijo||"NOM"}-${r.consecutivo||"0"}`;if(r.estado_dian==="RECHAZADO"){const d=r.prefijo&&(r.prefijo.startsWith("NA")||r.prefijo.startsWith("AJ"))||r.xml_generado&&r.xml_generado.includes("NominaIndividualDeAjuste"),l=d?"NANE":"NE",_=(await pb.listAll("dian_resolutions",{filter:`document_type="${l}" && active=true`}).catch(()=>[]))[0]||null;let h=1,w=r.prefijo||(d?"NANE":"NOM");if(_)w=(_.prefix||w).trim(),h=Number(_.current_number||1);else{const x=d?'prefijo ~ "NANE" || prefijo ~ "NA"':'prefijo ~ "NOM"';h=(((o=(await pb.listAll("electronic_payrolls",{filter:x,sort:"-consecutivo",perPage:1}).catch(()=>[]))[0])==null?void 0:o.consecutivo)||0)+1}const y=`${w}-${h}`,f=`
        <div class="space-y-3 text-left text-xs">
          <div class="bg-red-50 border border-red-200 text-red-800 p-3 rounded-xl flex items-start gap-2">
            <i class="fas fa-exclamation-triangle text-red-500 mt-0.5 text-base"></i>
            <div>
              <strong class="font-bold">Comprobante Previamente Rechazado (${esc(i)})</strong>
              <p class="text-3xs mt-1 text-red-700">La DIAN rechazó este comprobante en un intento anterior. Si el folio ya fue invalidado, puede requerirse reemitir con un consecutivo nuevo.</p>
              ${r.dian_response?`<div class="mt-2 p-1.5 bg-white border border-red-200 rounded font-mono text-3xs text-red-900">${esc(r.dian_response)}</div>`:""}
            </div>
          </div>
          <div class="p-3 bg-gray-50 border rounded-xl space-y-1.5 text-xs">
            <div class="flex justify-between">
              <span class="text-gray-500">Consecutivo actual:</span>
              <strong class="font-mono text-red-700 font-bold">${esc(i)}</strong>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">Siguiente consecutivo sugerido:</span>
              <strong class="font-mono text-emerald-700 font-bold">${esc(y)}</strong>
            </div>
          </div>
          <p class="text-gray-600 text-3xs italic">Selecciona cómo deseas proceder con la transmisión ante la DIAN:</p>
        </div>
      `,A=`
        <div class="flex flex-wrap gap-2 justify-end">
          <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
          <button class="btn btn-outline btn-sm border-gray-400 hover:bg-gray-100" id="btn-reemit-same"><i class="fas fa-rotate-left mr-1"></i>Reintentar con ${esc(i)}</button>
          <button class="btn btn-primary btn-sm bg-emerald-600 hover:bg-emerald-700" id="btn-reemit-next"><i class="fas fa-arrow-right mr-1"></i>Asignar ${esc(y)} y Transmitir</button>
        </div>
      `;openModal(`Reemisión de Nómina — ${esc(i)}`,f,A,!1),(a=document.getElementById("btn-reemit-same"))==null||a.addEventListener("click",async()=>{closeModal(),await fa(e,!1)}),(s=document.getElementById("btn-reemit-next"))==null||s.addEventListener("click",async()=>{closeModal(),await fa(e,!0)});return}confirmDialog("Transmitir Volante Individual a la DIAN",`¿Confirmas el firmado digital y emisión del volante <strong>${esc(i)}</strong> ante la DIAN?`,async()=>{await fa(e,!1)})}catch(r){showToast("Error al preparar emisión: "+r.message,"error")}};window.openNominaAjusteModal=async function(e){var o,a,s,r,t,i,d;try{const l=await pb.get("electronic_payrolls",e,{expand:"employee_id"}),b=((o=l.expand)==null?void 0:o.employee_id)||{},_=b.name||"Empleado",h=b.doc_number||"—",w=`${l.prefijo||"NOM"}-${l.consecutivo||"0"}`,y=l.cufe||"",f=l.ano,A=l.mes;if(!y)return showToast("El comprobante original no tiene CUNE registrado. Debe estar APROBADO por la DIAN.","warning");const x=await pb.listAll("dian_resolutions",{filter:'active=true && (document_type="NANE" || prefix ~ "NANE" || prefix ~ "NA" || prefix ~ "AJ")'}).catch(()=>[]),p=x.find(W=>W.document_type==="NANE"||W.prefix==="NANE")||x[0]||null;let T=p?(p.prefix||"NANE").trim():"NANE",g=p?Number(p.current_number||1):1;if(!p){const W=await pb.listAll("electronic_payrolls",{filter:'prefijo ~ "NANE" || prefijo ~ "NA" || prefijo ~ "AJ"',sort:"-consecutivo",perPage:1}).catch(()=>[]);W.length>0&&(g=(W[0].consecutivo||0)+1)}const N=`${f}-${String(A).padStart(2,"0")}`,v=await pb.listAll("payroll_periods",{filter:`date_from ~ "${N}" || date_to ~ "${N}"`,sort:"date_from"}).catch(()=>[]),I=v.map(W=>W.id),L=I.length>0?I.map(W=>`period_id = "${W}"`).join(" || "):"",k=await pb.listAll("settings",{filter:'key="company_rules" || key="company" || key="company_name" || key="company_nit" || key="company_address" || key="company_dv" || key="ftech_software_pin" || key="ftech_environment"'}).catch(()=>[]);let m="Empresa S.A.S.",D="900000000",S="0",O="Calle Principal",C="76",R="76001",B="1";const j=k.find(W=>W.key==="company");if(j)try{const W=typeof j.value=="string"?JSON.parse(j.value):j.value;m=W.name||W.razon_social||m,D=W.nit||D,S=W.dv||S,O=W.address||O,C=W.dept_code||W.state_code||C,R=W.city_code||R}catch{}else{const W=k.find(U=>U.key==="company_name"),_e=k.find(U=>U.key==="company_nit"),fe=k.find(U=>U.key==="company_address"),ye=k.find(U=>U.key==="company_dv");W&&(m=W.value),_e&&(D=_e.value),fe&&(O=fe.value),ye&&ye.value&&(S=ye.value)}const q=k.find(W=>W.key==="ftech_environment");q&&(q.value==="demo"||q.value==="2"||q.value==="pruebas")&&(B="2"),D=String(D).split("-")[0].replace(/[^0-9]/g,"")||"900000000",S=String(S).replace(/[^0-9]/g,""),(!S||S==="0")&&(S=vo(D));const J=((a=v[0])==null?void 0:a.date_from)||`${N}-01`,G=((s=v[v.length-1])==null?void 0:s.date_to)||`${N}-30`,{config:re}=await Ye().catch(()=>({config:null})),ne=re?Ue(re,l.employee_id):null,K=(L?await pb.listAll("payroll_novelties",{filter:L}).catch(()=>[]):[]).filter(W=>W.employee_id===l.employee_id),c=K.filter(W=>W.type==="LICENCIA_NO_REMUNERADA"||W.type==="PERMISO_NO_REMUNERADO"||W.type==="SUSPENSION"),E=c.reduce((W,_e)=>W+(_e.qty||0),0),z=((r=c[0])==null?void 0:r.date_from)||"",P=((t=c[0])==null?void 0:t.date_to)||z,F=K.find(W=>W.type==="RETIRO"),V=(F?F.date_from||F.date||"":(ne==null?void 0:ne.end_date)||"").trim(),X=(ne==null?void 0:ne.contract_type)||b.contract_type||"INDEFINIDO";let Z="2";X==="TERMINADO_FIJO"||X==="FIJO"?Z="1":X==="INDEFINIDO"?Z="2":X==="OBRA_LABOR"?Z="3":X==="APRENDIZAJE"?Z="4":(X==="PRACTICA"||X==="PRACTICAS")&&(Z="5");const H=((ne==null?void 0:ne.start_date)||b.date_hired||b.hire_date||b.fecha_ingreso||"").trim()||J||`${N}-01`,ae=L?await pb.listAll("payroll_lines",{filter:`employee_id = "${l.employee_id}" && (${L})`,expand:"employee_id,period_id"}).catch(()=>[]):[];let M=null;ae.forEach(W=>{const _e=W.days_worked!==void 0&&W.days_worked!==null&&!isNaN(Number(W.days_worked))?Number(W.days_worked):30,fe=n((W.salary_base||0)/30*_e),U=ht(W).total_amount||n(W.overtime||0),de=yt(W),xe=n(Number(de.comisiones||0)),Ee=n(Number(de.bonificacion||0)),ke=n(Number(de.ajuste_salarial||0)),Oe=n(Number(de.incapacidades||0)),Pe=n(Number(de.licencias||0)),Be=n(Number(de.vacaciones_disfrutadas||0)),oe=n(Number(de.dotaciones||0)),ze=n(Number(de.otros_ingresos||0)),Se=n(Number(de.gastos_representacion||0)),Ie=n(Number(de.rodamiento||0)),Le=n(Number(de.aux_no_salariales||0)),Je=n(Number(de.alimentacion||0)),Ae=n(Number(de.compensatorios||0)),Fe=n(Number(de.prima_servicios||de.prima_pagada||de.prima||0)),We=n(Number(de.cesantias_pagadas||de.cesantias||0)),Qe=n(Number(de.intereses_cesantias||de.intereses_cesantias_pagados||0)),ge=W.deduction_health||0,we=W.deduction_pension||0,Ge=W.solidarity_fund||0,tt=W.withholding_tax||0,ot=n(Number(de.cxc||0)),ve=n(Number(W.deduction_other||0)+ot),$e=ut(W),pe=vt(W),Ne=n($e-pe),ue=$e+(W.employer_health||0)+(W.employer_pension||0)+(W.employer_arl||0)+(W.sena||0)+(W.icbf||0)+(W.caja_comp||0);if(M)M.sueldoBasico+=fe,M.totalDevengos+=$e,M.totalDeducciones+=pe,M.netoPagar+=Ne,M.totalEmpleador+=ue,M.diasLaborados+=_e,M.auxilioTransporte+=W.transport_allowance||0,M.horasExtrasMonto+=U,M.comisionesMonto+=xe,M.bonificacionesMonto+=Ee,M.incapacidadesMonto+=Oe,M.licenciasMonto+=Pe,M.vacacionesMonto+=Be,M.primaMonto+=Fe,M.cesantiasMonto+=We,M.interesesCesantiasMonto+=Qe,M.dotacionMonto+=oe,M.otrosIngresosMonto+=ze+ke,M.gastosRepresentacionMonto+=Se,M.rodamientoMonto+=Ie,M.auxNoSalarialesMonto+=Le,M.alimentacionMonto+=Je,M.compensatoriosMonto+=Ae,M.saludDeduccion+=ge,M.pensionDeduccion+=we,M.solidaridadDeduccion+=Ge,M.retencionDeduccion+=tt,M.otrasDeducciones+=ve;else{const he=b.first_name&&b.last_name?`${b.first_name} ${b.last_name}`:b.name||"Empleado";let Re=b.first_name||"Empleado",je=b.last_name||"Apellido",Me="",Ze="";const Ke=he.split(/\s+/).filter(Boolean);Ke.length>=2&&(Re=Ke[0],je=Ke[1],Ke.length>=3&&(Ze=Ke[2])),M={empId:l.employee_id,nombreCompleto:he,primerNombre:Re,otrosNombres:Me,primerApellido:je,segundoApellido:Ze,tipoDocumento:b.doc_type||"CC",numeroDocumento:b.doc_number||"00000000",cargo:(ne==null?void 0:ne.position)||b.notes||"Colaborador",banco:(b.bank_name||"").trim(),numeroCuenta:(b.bank_account||"").trim(),tipoCuenta:b.bank_account_type||"Ahorros",metodoPago:b.payment_method||(b.bank_account?"30":"10"),metodoPagoCode:b.payment_method||(b.bank_account?"30":"10"),fechaIngreso:H,fechaRetiro:V,tipoTrabajador:"01",subTipoTrabajador:ne!=null&&ne.is_pensioner||b.is_pensioner?"01":"00",is_pensioner:!!(ne!=null&&ne.is_pensioner||b.is_pensioner),tipoContratoCode:Z,salarioIntegral:!1,altoRiesgo:!1,deptCode:b.dept_code||C,cityCode:b.city_code||R,direccion:b.address||O,sueldoBasico:fe,salarioContrato:Number((ne==null?void 0:ne.basic_salary)||W.salary_base||fe),totalDevengos:$e,totalDeducciones:pe,netoPagar:Ne,totalEmpleador:ue,diasLaborados:_e,auxilioTransporte:W.transport_allowance||0,horasExtrasMonto:U,otBreakdownMap:{},comisionesMonto:xe,bonificacionesMonto:Ee,incapacidadesMonto:Oe,licenciasMonto:Pe,vacacionesMonto:Be,primaMonto:Fe,cesantiasMonto:We,interesesCesantiasMonto:Qe,dotacionMonto:oe,otrosIngresosMonto:ze+ke,gastosRepresentacionMonto:Se,rodamientoMonto:Ie,auxNoSalarialesMonto:Le,alimentacionMonto:Je,compensatoriosMonto:Ae,saludDeduccion:ge,pensionDeduccion:we,solidaridadDeduccion:Ge,retencionDeduccion:tt,sindicatoDeduccion:0,libranzaDeduccion:0,anticipoDeduccion:0,embargoDeduccion:0,deudaDeduccion:0,otrasDeducciones:ve,licenciasNRDias:E,licenciasNRInicio:z,licenciasNRFin:P}}}),M||(M={empId:l.employee_id,nombreCompleto:_,primerNombre:"Empleado",primerApellido:"Apellido",tipoDocumento:b.doc_type||"CC",numeroDocumento:h,sueldoBasico:l.total_devengos||0,totalDevengos:l.total_devengos||0,totalDeducciones:l.total_deducciones||0,netoPagar:l.total_neto||0,totalEmpleador:0,diasLaborados:30});const ee=new Map;ee.set(l.employee_id,M),await xo(f,A,ee,re,{deptCode:C,cityCode:R,companyDir:O}),M=ee.get(l.employee_id);const se=M.totalDevengos||0,le=M.totalDeducciones||0,u=M.netoPagar||0,Q=`
      <div class="space-y-4 text-xs text-left">
        <div class="bg-amber-50 border border-amber-200 text-amber-900 p-3 rounded-xl flex items-start gap-2">
          <i class="fas fa-file-pen text-amber-600 mt-0.5 text-base"></i>
          <div>
            <strong class="font-bold">Estructurar Nota de Ajuste de Nómina Electrónica (DIAN TipoXML 103)</strong>
            <p class="text-3xs mt-1 text-amber-800 leading-relaxed">
              Corrige o anula el soporte de pago electrónico de <strong>${esc(_)}</strong> (${esc(h)}) correspondiente a <strong>${A}/${f}</strong>.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3 bg-gray-50 p-3 rounded-xl border text-xs">
          <div>
            <span class="text-gray-400 block text-3xs">Comprobante Predecesor:</span>
            <span class="font-mono font-bold text-gray-800">${esc(w)}</span>
          </div>
          <div>
            <span class="text-gray-400 block text-3xs">CUNE Predecesor:</span>
            <span class="font-mono text-3xs text-emerald-800 truncate block font-bold" title="${esc(y)}">${esc(y.slice(0,14))}...${esc(y.slice(-8))}</span>
          </div>
        </div>

        <div class="border rounded-xl p-3 bg-white space-y-3">
          <label class="block font-semibold text-gray-700">Tipo de Nota de Ajuste (Resolución 000013/2021):</label>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label class="border p-2.5 rounded-lg flex items-start gap-2 cursor-pointer hover:bg-gray-50 border-indigo-300 bg-indigo-50/30">
              <input type="radio" name="na-tipo-ajuste" value="1" checked class="mt-0.5">
              <div>
                <strong class="text-indigo-900 block text-xs">Tipo 1 — Reemplazar</strong>
                <span class="text-3xs text-gray-500">Sustituye por completo el comprobante previo consolidando devengos ordinarios y liquidación definitiva.</span>
              </div>
            </label>
            <label class="border p-2.5 rounded-lg flex items-start gap-2 cursor-pointer hover:bg-gray-50">
              <input type="radio" name="na-tipo-ajuste" value="2" class="mt-0.5">
              <div>
                <strong class="text-red-900 block text-xs">Tipo 2 — Eliminar</strong>
                <span class="text-3xs text-gray-500">Anula y deja sin efectos tributarios el documento previo (trabajador no laboró o duplicidad).</span>
              </div>
            </label>
          </div>
        </div>

        <div id="na-preview-container" class="border rounded-xl p-3 bg-gray-50 space-y-3">
          <div class="font-semibold text-gray-700 flex justify-between items-center">
            <span>Valores Consolidados a Reportar en la Nota de Ajuste</span>
            <span class="badge badge-blue font-mono font-bold">Consecutivo: ${esc(T)}-${g}</span>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center pt-1">
            <div class="bg-white p-2.5 rounded-lg border shadow-xs">
              <div class="text-3xs text-gray-500 font-medium">Total Devengos (Mes + Liq.)</div>
              <div class="font-bold text-sm text-blue-900" id="na-val-dev">${fmt(se)}</div>
            </div>
            <div class="bg-white p-2.5 rounded-lg border shadow-xs">
              <div class="text-3xs text-gray-500 font-medium">Total Deducciones (Salud/Pensión)</div>
              <div class="font-bold text-sm text-red-900" id="na-val-ded">${fmt(le)}</div>
            </div>
            <div class="bg-white p-2.5 rounded-lg border shadow-xs">
              <div class="text-3xs text-gray-500 font-medium">Neto Ajustado a Pagar</div>
              <div class="font-bold text-sm text-emerald-800" id="na-val-net">${fmt(u)}</div>
            </div>
          </div>

          <!-- Desglose transparente de conceptos incluidos en el reemplazo -->
          <div class="bg-white p-3 rounded-lg border text-3xs space-y-2">
            <div class="font-bold text-gray-700 uppercase tracking-wider text-4xs border-b pb-1 flex justify-between items-center">
              <span><i class="fas fa-list-check mr-1 text-indigo-600"></i>Composición del Documento de Reemplazo (TipoXML 103)</span>
              <span class="text-gray-400 font-normal">Reemplaza íntegramente a ${esc(w)}</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Sueldo Básico (${M.diasLaborados||30} días laborados):</span>
                <span class="font-mono font-bold text-gray-800">${fmt(M.sueldoBasico)}</span>
              </div>
              ${M.auxilioTransporte>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Auxilio de Transporte:</span>
                <span class="font-mono font-bold text-gray-800">${fmt(M.auxilioTransporte)}</span>
              </div>
              `:""}
              ${M.comisionesMonto>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Comisiones:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(M.comisionesMonto)}</span>
              </div>
              `:""}
              ${M.otrosIngresosMonto>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Otros Devengados Periodo:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(M.otrosIngresosMonto)}</span>
              </div>
              `:""}
              ${M.horasExtrasMonto>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Horas Extras / Recargos:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(M.horasExtrasMonto)}</span>
              </div>
              `:""}
              ${M.bonificacionesMonto>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Bonificaciones:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(M.bonificacionesMonto)}</span>
              </div>
              `:""}
              ${M.incapacidadesMonto>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Incapacidades:</span>
                <span class="font-mono font-bold text-amber-700">${fmt(M.incapacidadesMonto)}</span>
              </div>
              `:""}
              ${M.licenciasMonto>0||M.licenciasMPMonto>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Licencias Remuneradas:</span>
                <span class="font-mono font-bold text-amber-700">${fmt((M.licenciasMonto||0)+(M.licenciasMPMonto||0))}</span>
              </div>
              `:""}
              ${M.primaMonto>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Prima de Servicios (Liquidación):</span>
                <span class="font-mono font-bold text-indigo-700">${fmt(M.primaMonto)}</span>
              </div>
              `:""}
              ${M.cesantiasMonto>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Cesantías Pagadas (Liquidación):</span>
                <span class="font-mono font-bold text-indigo-700">${fmt(M.cesantiasMonto)}</span>
              </div>
              `:""}
              ${M.interesesCesantiasMonto>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Intereses Cesantías (Liquidación):</span>
                <span class="font-mono font-bold text-indigo-700">${fmt(M.interesesCesantiasMonto)}</span>
              </div>
              `:""}
              ${M.vacacionesMonto>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Vacaciones Disfrutadas (Ordinarias):</span>
                <span class="font-mono font-bold text-gray-800">${fmt(M.vacacionesMonto)}</span>
              </div>
              `:""}
              ${(M.vacacionesCompensadasMonto||0)>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Vacaciones Compensadas (${M.vacacionesCompensadasDias?M.vacacionesCompensadasDias+" días liq.":"Liquidación"}):</span>
                <span class="font-mono font-bold text-indigo-700">${fmt(M.vacacionesCompensadasMonto)}</span>
              </div>
              `:""}
              ${(M.dotacionMonto||0)>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800"><i class="fas fa-tshirt mr-1 text-xs"></i>Dotación (Suministro en Especie):</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(M.dotacionMonto)}</span>
              </div>
              `:""}
              ${(M.rodamientoMonto||0)+(M.auxNoSalarialesMonto||0)+(M.alimentacionMonto||0)>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Auxilios No Salariales (Rodamiento/Otros):</span>
                <span class="font-mono font-bold text-emerald-700">${fmt((M.rodamientoMonto||0)+(M.auxNoSalarialesMonto||0)+(M.alimentacionMonto||0))}</span>
              </div>
              `:""}
              ${(M.indemnizacionMonto||0)>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-purple-800">Indemnización (Liquidación Definitiva):</span>
                <span class="font-mono font-bold text-purple-700">${fmt(M.indemnizacionMonto)}</span>
              </div>
              `:""}
              ${(M.teletrabajoMonto||0)>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Auxilio Conectividad / Teletrabajo:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(M.teletrabajoMonto)}</span>
              </div>
              `:""}
              ${(M.bonoAlimentacionMonto||0)>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Bono Alimentación (Canasta EPCTV):</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(M.bonoAlimentacionMonto)}</span>
              </div>
              `:""}
              ${(M.bonifRetiroMonto||0)>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Bonificación de Retiro:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(M.bonifRetiroMonto)}</span>
              </div>
              `:""}
              ${(M.apoyoSostenimientoMonto||0)>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Apoyo de Sostenimiento (SENA):</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(M.apoyoSostenimientoMonto)}</span>
              </div>
              `:""}
              ${(M.reintegroDevMonto||0)>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Reintegro de Devengos:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(M.reintegroDevMonto)}</span>
              </div>
              `:""}
              ${(M.compOrdMonto||0)+(M.compExtraMonto||0)+(M.compensatoriosMonto||0)>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Compensaciones Ordinarias / Extra:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt((M.compOrdMonto||0)+(M.compExtraMonto||0)+(M.compensatoriosMonto||0))}</span>
              </div>
              `:""}
              ${(M.pagoTerceroDevMonto||0)>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Pagos a Terceros (Devengo):</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(M.pagoTerceroDevMonto)}</span>
              </div>
              `:""}
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Deducción Salud (4% ordinario):</span>
                <span class="font-mono font-bold text-red-700">-${fmt(M.saludDeduccion)}</span>
              </div>
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Deducción Pensión (4% ordinario):</span>
                <span class="font-mono font-bold text-red-700">-${fmt(M.pensionDeduccion)}</span>
              </div>
              ${M.solidaridadDeduccion>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Fondo Solidaridad Pensional:</span>
                <span class="font-mono font-bold text-red-700">-${fmt(M.solidaridadDeduccion)}</span>
              </div>
              `:""}
              ${M.retencionDeduccion>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Retención en la Fuente:</span>
                <span class="font-mono font-bold text-red-700">-${fmt(M.retencionDeduccion)}</span>
              </div>
              `:""}
              ${M.libranzaDeduccion>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Libranzas:</span>
                <span class="font-mono font-bold text-red-700">-${fmt(M.libranzaDeduccion)}</span>
              </div>
              `:""}
              ${M.embargoDeduccion>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Embargos:</span>
                <span class="font-mono font-bold text-red-700">-${fmt(M.embargoDeduccion)}</span>
              </div>
              `:""}
              ${M.otrasDeducciones>0?`
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Otras Deducciones:</span>
                <span class="font-mono font-bold text-red-700">-${fmt(M.otrasDeducciones)}</span>
              </div>
              `:""}
            </div>
            <div class="bg-blue-50 border border-blue-200 text-blue-900 rounded p-2 text-4xs leading-relaxed mt-1">
              <i class="fas fa-info-circle text-blue-600 mr-1"></i>
              <strong>Regla Técnica DIAN (Resolución 000013/2021):</strong> La DIAN no admite notas de ajuste de tipo "diferencia" (delta). Toda Nota de Reemplazo (TipoXML 103) <em>sustituye y deja sin vigencia</em> el soporte anterior (${esc(w)}). Por tal motivo, el nuevo documento debe contener la nómina consolidada del mes (ordinaria + finiquito) con todas sus deducciones correspondientes.
            </div>
          </div>
        </div>

        <div class="space-y-1">
          <label class="block font-semibold text-gray-700">Prefijo y Consecutivo de Nota de Ajuste:</label>
          <div class="flex gap-2">
            <input type="text" id="na-input-pfx" value="${esc(T)}" class="input input-sm w-24 font-mono font-bold text-center" placeholder="Prefijo">
            <input type="number" id="na-input-num" value="${g}" class="input input-sm w-32 font-mono font-bold text-center" placeholder="Número">
            <span class="text-3xs text-gray-400 flex items-center italic">Resolución: ${p?esc(p.resolution_number||"S/N"):"Prefijo Libre"}</span>
          </div>
        </div>
      </div>
    `;openModal(`Nota de Ajuste — ${esc(_)} (${esc(w)})`,Q,`
      <div class="flex flex-wrap gap-2 justify-end">
        <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-outline btn-sm border-indigo-600 text-indigo-700 hover:bg-indigo-50" id="btn-preview-na-payload"><i class="fas fa-file-code mr-1"></i>Ver Volante Previo (JSON)</button>
        <button class="btn btn-primary btn-sm bg-amber-600 hover:bg-amber-700" id="btn-confirm-emit-na"><i class="fas fa-paper-plane mr-1"></i>Generar y Emitir Nota de Ajuste DIAN</button>
      </div>
    `,!1),document.querySelectorAll('input[name="na-tipo-ajuste"]').forEach(W=>{W.addEventListener("change",()=>{var ye;const _e=(ye=document.querySelector('input[name="na-tipo-ajuste"]:checked'))==null?void 0:ye.value,fe=document.getElementById("na-preview-container");_e==="2"?fe&&(fe.style.display="none"):fe&&(fe.style.display="block")})}),(i=document.getElementById("btn-preview-na-payload"))==null||i.addEventListener("click",()=>{var Oe,Pe,Be;const W=((Oe=document.querySelector('input[name="na-tipo-ajuste"]:checked'))==null?void 0:Oe.value)||"1",_e=((Pe=$("#na-input-pfx"))==null?void 0:Pe.value.trim())||T,fe=parseInt(((Be=$("#na-input-num"))==null?void 0:Be.value)||String(g),10),ye={companyName:m,companyNit:D,companyDv:S,companyDir:O,deptCode:C,cityCode:R,prefijo:_e,ambienteDian:B,resolutionNumber:(p==null?void 0:p.resolution_number)||"18760000001"},U={prefijo:l.prefijo||"NOM",consecutivo:l.consecutivo||1,cune:y,fechaGen:(l.fecha_envio||l.created||new Date().toISOString().slice(0,10)).slice(0,10)},de=Va(M,ye,fe,_e,f,A,J,G,U,W),xe=JSON.stringify(de,null,2),Ee=`
        <div class="space-y-4 text-xs text-left">
          <div class="bg-indigo-50 border border-indigo-200 text-indigo-900 p-3 rounded-xl flex items-start gap-2">
            <i class="fas fa-eye text-indigo-600 mt-0.5 text-base"></i>
            <div>
              <strong class="font-bold">Volante Previo — Nota de Ajuste Tipo 103 (Pre-Firma DIAN)</strong>
              <p class="text-3xs mt-1 text-indigo-800 leading-relaxed">
                Este es el contenido exacto consolidado conforme a MATIAS API y Resolución DIAN 000013/2021 para <strong>${esc(_)}</strong> (${esc(h)}).
              </p>
            </div>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-2 bg-gray-50 p-3 rounded-xl border text-center">
            <div class="bg-white p-2 rounded-lg border">
              <span class="text-3xs text-gray-400 block">Consecutivo</span>
              <span class="font-bold text-gray-800">${esc(_e)}-${fe}</span>
            </div>
            <div class="bg-white p-2 rounded-lg border">
              <span class="text-3xs text-gray-400 block">Total Devengado</span>
              <span class="font-bold text-blue-900">${fmt(de.total_earned||0)}</span>
            </div>
            <div class="bg-white p-2 rounded-lg border">
              <span class="text-3xs text-gray-400 block">Total Deducciones</span>
              <span class="font-bold text-red-900">${fmt(de.deductions_total||0)}</span>
            </div>
            <div class="bg-white p-2 rounded-lg border">
              <span class="text-3xs text-gray-400 block">Neto Comprobante</span>
              <span class="font-bold text-emerald-800">${fmt(de.total_voucher||0)}</span>
            </div>
          </div>

          <div class="border rounded-xl p-3 bg-white space-y-2">
            <div class="flex justify-between items-center border-b pb-1">
              <span class="font-bold text-gray-700">Payload JSON UBL 2.1 MATIAS API</span>
              <button class="btn btn-xs btn-outline" onclick="navigator.clipboard.writeText(document.getElementById('pre-na-json-view').textContent); showToast('JSON copiado al portapapeles', 'info')">
                <i class="fas fa-copy mr-1"></i>Copiar JSON
              </button>
            </div>
            <pre id="pre-na-json-view" class="bg-gray-900 text-emerald-400 p-3 rounded-lg text-3xs font-mono max-h-72 overflow-y-auto leading-relaxed select-all">${esc(xe)}</pre>
          </div>
        </div>
      `,ke=`
        <div class="flex justify-end gap-2">
          <button class="btn btn-primary btn-sm" onclick="closeModal(); window.openNominaAjusteModal('${esc(e)}')">Volver al Ajuste</button>
        </div>
      `;openModal(`Vista Previa JSON Nota de Ajuste — ${esc(_)}`,Ee,ke,!0)}),(d=document.getElementById("btn-confirm-emit-na"))==null||d.addEventListener("click",async()=>{var U,de,xe,Ee;const W=((U=document.querySelector('input[name="na-tipo-ajuste"]:checked'))==null?void 0:U.value)||"1",_e=((de=$("#na-input-pfx"))==null?void 0:de.value.trim())||T,fe=parseInt(((xe=$("#na-input-num"))==null?void 0:xe.value)||String(g),10),ye=document.getElementById("btn-confirm-emit-na");ye&&(ye.disabled=!0,ye.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Estructurando XML Tipo 103...');try{const ke={companyName:m,companyNit:D,companyDv:S,companyDir:O,deptCode:C,cityCode:R,prefijo:_e,ambienteDian:B,resolutionNumber:(p==null?void 0:p.resolution_number)||"18760000001"},Oe={prefijo:l.prefijo||"NOM",consecutivo:l.consecutivo||1,cune:y,fechaGen:(l.fecha_envio||l.created||new Date().toISOString().slice(0,10)).slice(0,10)},Pe=Va(M,ke,fe,_e,f,A,J,G,Oe,W),Be=JSON.stringify(Pe,null,2),oe={periodo_id:l.periodo_id||((Ee=v[0])==null?void 0:Ee.id)||void 0,employee_id:l.employee_id,ano:f,mes:A,consecutivo:fe,prefijo:_e,total_devengos:W==="2"?0:n(M.totalDevengos),total_deducciones:W==="2"?0:n(M.totalDeducciones),total_neto:W==="2"?0:n(M.netoPagar),total_empleador:W==="2"?0:n(M.totalEmpleador),total_empleados:1,xml_generado:Be,estado_dian:"PENDIENTE",numero_envio:(l.numero_envio||1)+1,fecha_envio:todayStr(),cufe:""},ze=await pb.create("electronic_payrolls",oe);p&&await pb.update("dian_resolutions",p.id,{current_number:fe+1}).catch(()=>{}),closeModal(),showToast(`Nota de Ajuste ${_e}-${fe} generada exitosamente. Transmitiendo ante la DIAN...`,"info"),await fa(ze.id,!1)}catch(ke){showToast("Error al generar Nota de Ajuste: "+ke.message,"error"),ye&&(ye.disabled=!1,ye.innerHTML='<i class="fas fa-paper-plane mr-1"></i>Generar y Emitir Nota de Ajuste DIAN')}})}catch(l){showToast("Error al preparar Nota de Ajuste: "+l.message,"error")}};window.checkNominaFtechStatus=async function(e){try{showToast("Consultando estado en la DIAN...","info");const o=await pb.send("/api/dian/nomina/check-status",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:e})});o&&o.success?(showToast(`Estado DIAN: ${o.status}. ${o.message||""}`,o.status==="APROBADO"?"success":"info"),Bt($("#page-content"))):showToast(o.message||"No se pudo consultar el estado","error")}catch(o){showToast(o.message||"Error al consultar estado","error")}};window.emitAllNominaElectronicaDian=async function(e,o){const a=await Ga(e,o);if(!a.ok)return showToast(a.message||"El período no ha sido aprobado en su totalidad en contabilidad.","error");confirmDialog("Transmitir Nómina Electrónica en Lote (Segundo Plano)",`¿Confirmas iniciar el proceso de firmado digital y transmisión de los volantes de nómina del período ${o}/${e} ante la DIAN? El proceso se ejecutará en segundo plano en el servidor sin bloquear el sistema.`,async()=>{try{showToast("Encolando transmisión masiva...","info");const s=await pb.send("/api/dian/nomina/emit-batch-async",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ano:e,mes:o})});s&&s.success?(showToast(s.message||"Proceso encolado exitosamente.","success"),qo(e,o)):showToast(s.message||"Error al iniciar transmisión en lote","error")}catch(s){showToast(s.message||"Error en comunicación backend","error")}})};function qo(e,o){var t;let a=null;const s=`
    <div class="space-y-4 text-center py-2" id="batch-progress-container">
      <div class="p-3 bg-blue-50 border border-blue-100 rounded-xl text-left text-xs space-y-1">
        <div class="font-bold text-blue-900 flex items-center gap-2">
          <i class="fas fa-server text-blue-600 animate-pulse"></i>
          <span>Worker Asíncrono en Segundo Plano (pb_hooks)</span>
        </div>
        <div class="text-blue-700 text-3xs">
          La transmisión se ejecuta en el servidor. Puedes cerrar esta ventana o continuar trabajando en el ERP sin interrumpir el firmado ni la validación DIAN.
        </div>
      </div>

      <div class="space-y-1 text-left">
        <div class="flex justify-between text-xs font-semibold text-gray-700">
          <span>Progreso de Transmisión Lote ${o}/${e}</span>
          <span id="batch-pct-label" class="font-mono text-indigo-600">0%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div id="batch-progress-bar" class="bg-indigo-600 h-3 rounded-full transition-all duration-500" style="width: 0%"></div>
        </div>
      </div>

      <div class="grid grid-cols-4 gap-2 text-center text-xs pt-2">
        <div class="bg-gray-50 p-2 rounded-lg border">
          <div class="text-3xs text-gray-400">TOTAL</div>
          <div id="batch-total-cnt" class="font-bold text-gray-800">0</div>
        </div>
        <div class="bg-green-50 p-2 rounded-lg border border-green-100">
          <div class="text-3xs text-green-600">APROBADOS</div>
          <div id="batch-aprobados-cnt" class="font-bold text-green-700">0</div>
        </div>
        <div class="bg-yellow-50 p-2 rounded-lg border border-yellow-100">
          <div class="text-3xs text-yellow-600">EN COLA</div>
          <div id="batch-encola-cnt" class="font-bold text-yellow-700">0</div>
        </div>
        <div class="bg-red-50 p-2 rounded-lg border border-red-100">
          <div class="text-3xs text-red-600">RECHAZADOS</div>
          <div id="batch-rechazados-cnt" class="font-bold text-red-700">0</div>
        </div>
      </div>

      <div id="batch-status-msg" class="text-3xs text-gray-400 animate-pulse">
        <i class="fas fa-spinner fa-spin mr-1"></i>Conectando con el estado del worker...
      </div>
    </div>
  `;openModal(`Transmisión Masiva Nómina Electrónica — Periodo ${o}/${e}`,s,'<button class="btn btn-primary" id="btn-close-batch-modal"><i class="fas fa-check mr-1"></i>Entendido (Seguir en segundo plano)</button>',!0);const r=async()=>{try{const i=await pb.send(`/api/dian/nomina/batch-status?ano=${e}&mes=${o}`,{method:"GET"});if(!i||!i.success)return;const d=$("#batch-progress-bar"),l=$("#batch-pct-label"),b=$("#batch-total-cnt"),_=$("#batch-aprobados-cnt"),h=$("#batch-encola-cnt"),w=$("#batch-rechazados-cnt"),y=$("#batch-status-msg");d&&(d.style.width=`${i.porcentaje}%`),l&&(l.textContent=`${i.porcentaje}%`),b&&(b.textContent=String(i.total)),_&&(_.textContent=String(i.aprobados)),h&&(h.textContent=String(i.enCola)),w&&(w.textContent=String(i.rechazados)),i.finalizado?(y&&(y.classList.remove("animate-pulse","text-gray-400"),y.classList.add("text-emerald-600","font-bold"),y.innerHTML=`<i class="fas fa-check-circle mr-1"></i>¡Lote procesado al 100%! ${i.aprobados} comprobante(s) aprobados por la DIAN.`),a&&clearInterval(a),Bt($("#page-content"))):y&&(y.innerHTML=`<i class="fas fa-sync fa-spin mr-1 text-indigo-500"></i>Procesando en segundo plano... (${i.procesados} de ${i.total} procesados)`)}catch{}};r(),a=setInterval(r,2500),(t=$("#btn-close-batch-modal"))==null||t.addEventListener("click",()=>{a&&clearInterval(a),closeModal(),Bt($("#page-content"))})}window.checkNominaFtechStatus=async function(e){try{showToast("Consultando estado en la DIAN...","info");const o=await pb.send("/api/dian/nomina/check-status",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:e})});if(o&&o.success){const a=o.status==="APROBADO"||o.status==="aceptada",s=o.status==="RECHAZADO"||o.status==="rechazada";showToast(`Estado DIAN: ${o.status}. ${o.message||""}`,a?"success":s?"error":"info"),Bt($("#page-content"))}else showToast(o.message||"Error al consultar estado","error")}catch(o){showToast(o.message||"Error al consultar estado DIAN","error")}};function Ho(e){const o=parseFloat(String(e||0)).toFixed(2).split("."),a=parseInt(o[0],10),s=o[1];if(a===0)return"CERO PESOS M/CTE CON "+s+"/100";function r(t){if(t<10)return["","Un","Dos","Tres","Cuatro","Cinco","Seis","Siete","Ocho","Nueve"][t];if(t<20)return["Diez","Once","Doce","Trece","Catorce","Quince","Dieciséis","Diecisiete","Dieciocho","Diecinueve"][t-10];if(t<30)return t===20?"Veinte":"Veinti"+r(t-20).toLowerCase();if(t<100){const i=t%10,d=Math.floor(t/10);return["","","","Treinta","Cuarenta","Cincuenta","Sesenta","Setenta","Ochenta","Noventa"][d]+(i>0?" y "+r(i).toLowerCase():"")}if(t<1e3){const i=t%100,d=Math.floor(t/100),l=["","Cien","Doscientos","Trescientos","Cuatrocientos","Quinientos","Seiscientos","Setecientos","Ochocientos","Novecientos"];return t===100?"Cien":d===1?"Ciento "+r(i).toLowerCase():l[d]+(i>0?" "+r(i).toLowerCase():"")}if(t<1e6){const i=Math.floor(t/1e3),d=t%1e3;return(i===1?"Mil":r(i)+" mil")+(d>0?" "+r(d).toLowerCase():"")}if(t<1e9){const i=Math.floor(t/1e6),d=t%1e6;return(i===1?"Un millón":r(i)+" millones")+(d>0?" "+r(d).toLowerCase():"")}return String(t)}return(r(a)+" PESOS M/CTE CON "+s+"/100").toUpperCase()}function zo(e){var r,t,i;const o=[],a=[];if(!e)return{devengos:o,deducciones:a};const s=e.trim();if(s.startsWith("{"))try{const d=JSON.parse(s),l=d.earn||d.accrued||{},b=d.deductions||{},_=String(((r=d.period)==null?void 0:r.time_worked)||((t=d.period)==null?void 0:t.amount_time)||"30");if(l.basic){const c=parseFloat(l.basic.salary_worked||"0"),E=l.basic.worked_days||_;c>0&&o.push({code:"001",name:"Sueldo Básico",qty:`${E} días`,value:c})}if(l.transport){const c=parseFloat(l.transport.transportation_assistance||"0");c>0&&o.push({code:"040",name:"Auxilio de Transporte",qty:`${_} días`,value:c});const E=parseFloat(l.transport.viatic_maintenance||"0");E>0&&o.push({code:"041",name:"Viáticos Salariales",qty:"—",value:E});const z=parseFloat(l.transport.viatic_non_salary_maintenance||"0");z>0&&o.push({code:"042",name:"Viáticos No Salariales",qty:"—",value:z})}const h={HEDs:{code:"101",name:"Hora Extra Diurna",defaultPct:"25%"},HENs:{code:"102",name:"Hora Extra Nocturna",defaultPct:"75%"},HRNs:{code:"103",name:"Recargo Nocturno",defaultPct:"35%"},HEDDFs:{code:"104",name:"Hora Extra Diurna Dominical/Festiva",defaultPct:"100%"},HRDDFs:{code:"105",name:"Recargo Dominical/Festivo",defaultPct:"75%"},HRDFs:{code:"105",name:"Recargo Dominical/Festivo",defaultPct:"75%"},HENDFs:{code:"106",name:"Hora Extra Nocturna Dominical/Festiva",defaultPct:"150%"},HRNDFs:{code:"107",name:"Recargo Nocturno Dominical/Festivo",defaultPct:"110%"}};if(Object.keys(h).forEach(c=>{const E=l[c];Array.isArray(E)&&E.forEach(z=>{const P=parseFloat(z.payment||"0");if(P>0){const F=z.amount||"1",V=z.percentage?`${z.percentage}%`:h[c].defaultPct;o.push({code:h[c].code,name:`${h[c].name} (${V})`,qty:`${F} hrs`,value:P})}})}),l.vacations){if(l.vacations.common){const c=parseFloat(l.vacations.common.payment||"0"),E=l.vacations.common.amount||"—";c>0&&o.push({code:"085",name:"Vacaciones Disfrutadas / Comunes",qty:`${E} días`,value:c})}if(l.vacations.paid){const c=parseFloat(l.vacations.paid.payment||"0"),E=l.vacations.paid.amount||"—";c>0&&o.push({code:"086",name:"Vacaciones Compensadas",qty:`${E} días`,value:c})}}const w=l.bonus||l.service_bonus;if(w){const c=parseFloat(w.payment||"0"),E=w.amount||"";c>0&&o.push({code:"080",name:"Prima de Servicios",qty:E?`${E} días`:"—",value:c})}const y=l.cesantias||l.severance;if(y){const c=parseFloat(y.payment||"0"),E=parseFloat(y.interest_payment||y.payment_interest||"0"),z=y.percentage||"12.00";c>0&&o.push({code:"090",name:"Cesantías Pagadas",qty:"—",value:c}),E>0&&o.push({code:"091",name:"Intereses a las Cesantías Pagados",qty:`${z}%`,value:E})}const f=l.work_disabilities||l.incapacity;Array.isArray(f)&&f.forEach(c=>{const E=parseFloat(c.payment||"0"),z=c.amount||"1",P=String(c.type||c.type_id||"1"),F=P==="1"?"Común":P==="2"?"Profesional":"Laboral";E>0&&o.push({code:"120",name:`Incapacidad (${F})`,qty:`${z} días`,value:E})});const A=l.maternities||l.licenses&&[l.licenses.licenseMP].filter(Boolean);Array.isArray(A)&&A.forEach(c=>{const E=parseFloat(c.payment||"0");E>0&&o.push({code:"131",name:"Licencia Maternidad / Paternidad",qty:`${c.amount||1} días`,value:E})});const x=l.paid_leaves||l.licenses&&[l.licenses.licenseR].filter(Boolean);Array.isArray(x)&&x.forEach(c=>{const E=parseFloat(c.payment||"0");E>0&&o.push({code:"130",name:"Licencia Remunerada",qty:`${c.amount||1} días`,value:E})});const p=l.non_paid_leaves||l.licenses&&[l.licenses.licenseNR].filter(Boolean);Array.isArray(p)&&p.forEach(c=>{o.push({code:"132",name:"Licencia No Remunerada",qty:`${c.amount||1} días`,value:0})}),Array.isArray(l.bonuses)&&l.bonuses.forEach(c=>{const E=parseFloat(c.salary_bonus||c.bonusS||"0"),z=parseFloat(c.non_salary_bonus||c.bonusNS||"0");E>0&&o.push({code:"060",name:"Bonificación Salarial",qty:"—",value:E}),z>0&&o.push({code:"061",name:"Bonificación No Salarial",qty:"—",value:z})});const T=l.aid||l.assistances;Array.isArray(T)&&T.forEach(c=>{const E=parseFloat(c.salary_assistance||c.assistanceS||"0"),z=parseFloat(c.non_salary_assistance||c.assistanceNS||"0");E>0&&o.push({code:"070",name:"Auxilio Salarial",qty:"—",value:E}),z>0&&o.push({code:"071",name:"Auxilio No Salarial",qty:"—",value:z})}),Array.isArray(l.commissions)&&l.commissions.forEach(c=>{const E=parseFloat(c.commission||c.payment||"0");E>0&&o.push({code:"050",name:"Comisiones",qty:"—",value:E})});const g=parseFloat(l.endowment||l.dotacion||"0");g>0&&o.push({code:"140",name:"Dotación",qty:"—",value:g}),Array.isArray(l.other_concepts)&&l.other_concepts.forEach(c=>{const E=parseFloat(c.conceptS||c.salary_concept||"0"),z=parseFloat(c.conceptNS||c.non_salary_concept||"0"),P=c.description||c.concept_description||"Otros Devengados";E>0&&o.push({code:"190",name:`${P} (Salarial)`,qty:"—",value:E}),z>0&&o.push({code:"191",name:`${P} (No Salarial)`,qty:"—",value:z})}),Array.isArray(l.compensations)&&l.compensations.forEach(c=>{const E=parseFloat(c.ordinary_compensation||c.compensationO||"0"),z=parseFloat(c.extraordinary_compensation||c.compensationE||"0");E>0&&o.push({code:"160",name:"Compensación Ordinaria",qty:"—",value:E}),z>0&&o.push({code:"161",name:"Compensación Extraordinaria",qty:"—",value:z})});const N=parseFloat(l.teleworking||l.telecommuting||"0");N>0&&o.push({code:"170",name:"Apoyo Teletrabajo",qty:"—",value:N});const v=parseFloat(l.sustaining_support||l.support_sustainability||"0");v>0&&o.push({code:"180",name:"Apoyo Sostenimiento",qty:"—",value:v});const I=parseFloat(l.withdrawal_bonus||l.end_work_bonus||"0");I>0&&o.push({code:"185",name:"Bonificación Retiro",qty:"—",value:I});const L=parseFloat(l.indemnification||"0");L>0?o.push({code:"175",name:"Indemnización",qty:"—",value:L}):Array.isArray(l.indemnities)&&l.indemnities.forEach(c=>{const E=parseFloat(c.indemnity||"0");E>0&&o.push({code:"175",name:"Indemnización",qty:"—",value:E})});const k=parseFloat(l.refund||"0");k>0&&o.push({code:"195",name:"Reintegro Devengos",qty:"—",value:k});const m=l.payments_third_party||l.third_party_payments;Array.isArray(m)&&m.forEach(c=>{const E=parseFloat(c.payment_third_party||c.third_party_payment||"0");E>0&&o.push({code:"196",name:"Pago a Terceros (Devengo)",qty:"—",value:E})});const D=l.bondEPCTVs||l.vouchers;Array.isArray(D)&&D.forEach(c=>{const E=parseFloat(c.paymentNS||c.paymentS||c.payment||"0");E>0&&o.push({code:"165",name:"Bono de Alimentación / Canasta",qty:"—",value:E})});const S=b.health||b.eps_type;if(S){const c=parseFloat(S.deduction||"0"),E=S.percentage||"4";c>0&&a.push({code:"201",name:"Salud (Aporte Trabajador)",qty:`${E}%`,value:c})}const O=b.pension_fund||b.pension_type;if(O){const c=parseFloat(O.deduction||"0"),E=O.percentage||"4";c>0&&a.push({code:"202",name:"Fondo Pensión (Aporte Trabajador)",qty:`${E}%`,value:c})}const C=b.fundSP||b.deduction_sp;if(C){const c=parseFloat(C.deduction||C.deduction_sp||"0"),E=parseFloat(C.deductionSub||"0"),z=C.percentage||"1";c>0&&a.push({code:"203",name:"Fondo de Solidaridad Pensional",qty:`${z}%`,value:c}),E>0&&a.push({code:"204",name:"Fondo de Subsistencia Pensional",qty:"—",value:E})}const R=b.trade_union||b.labor_union;Array.isArray(R)&&R.forEach(c=>{const E=parseFloat(c.deduction||"0"),z=c.percentage||"";E>0&&a.push({code:"210",name:"Cuota Sindical",qty:z?`${z}%`:"—",value:E})}),Array.isArray(b.sanctions)&&b.sanctions.forEach(c=>{const E=parseFloat(c.sanctionPublic||c.public_sanction||"0"),z=parseFloat(c.sanctionPriv||c.private_sanction||"0"),P=E+z;P>0&&a.push({code:"220",name:"Sanciones Disciplinarias",qty:"—",value:P})});const B=b.libranzas||b.orders;Array.isArray(B)&&B.forEach(c=>{const E=parseFloat(c.deduction||"0"),z=c.description||"Libranza";E>0&&a.push({code:"230",name:`Libranza (${z})`,qty:"—",value:E})}),Array.isArray(b.advances)&&b.advances.forEach(c=>{const E=parseFloat(c.advance||c.deduction||"0");E>0&&a.push({code:"235",name:"Anticipos de Nómina",qty:"—",value:E})}),Array.isArray(b.third_party_payment)&&b.third_party_payment.forEach(c=>{const E=parseFloat(c.third_party_pay||"0");E>0&&a.push({code:"238",name:"Pago a Terceros",qty:"—",value:E})});const j=parseFloat(b.retefuente||b.withholding_at_source||"0");j>0&&a.push({code:"240",name:"Retención en la Fuente",qty:"—",value:j});const q=parseFloat(b.tax_embargo||b.tax_liens||"0");q>0&&a.push({code:"250",name:"Embargo Fiscal / Judicial",qty:"—",value:q});const J=parseFloat(b.cooperative||"0");J>0&&a.push({code:"260",name:"Cooperativas",qty:"—",value:J});const G=parseFloat(b.complementary_plan||b.supplementary_plan||"0");G>0&&a.push({code:"265",name:"Plan Complementario",qty:"—",value:G});const re=parseFloat(b.education||"0");re>0&&a.push({code:"268",name:"Educación",qty:"—",value:re});const ne=parseFloat(b.voluntary_pension||b.pension_voluntary||"0");ne>0&&a.push({code:"270",name:"Pensión Voluntaria",qty:"—",value:ne});const ce=parseFloat(b.afc||"0");ce>0&&a.push({code:"280",name:"Ahorro AFC",qty:"—",value:ce});const K=parseFloat(b.debt||"0");return K>0&&a.push({code:"290",name:"Deudas con la Empresa",qty:"—",value:K}),Array.isArray(b.other_deductions)&&b.other_deductions.forEach(c=>{const E=parseFloat(c.other_deduction||"0");E>0&&a.push({code:"295",name:"Otras Deducciones",qty:"—",value:E})}),{devengos:o,deducciones:a}}catch(d){console.warn("Error parseando JSON de conceptos de nómina:",d)}try{const l=new DOMParser().parseFromString(e,"text/xml"),b=l.querySelector("Devengados");if(b){let h=((i=l.querySelector("Periodo"))==null?void 0:i.getAttribute("TiempoLaborado"))||"30";const w=b.querySelector("Basico");if(w){const A=parseFloat(w.getAttribute("SueldoTrabajado")||w.textContent||"0"),x=w.getAttribute("DiasTrabajados")||h||"30";h=x,A>0&&o.push({code:"001",name:"Sueldo Básico",qty:`${x} días`,value:A})}const y=b.querySelector("Transporte");if(y){const A=parseFloat(y.getAttribute("AuxilioTransporte")||"0");A>0&&o.push({code:"040",name:"Auxilio de Transporte",qty:`${h} días`,value:A});const x=parseFloat(y.getAttribute("ViaticoManuAlojS")||y.getAttribute("ViaticoManutS")||"0");x>0&&o.push({code:"041",name:"Viáticos Salariales",qty:"—",value:x});const p=parseFloat(y.getAttribute("ViaticoManuAlojNS")||y.getAttribute("ViaticoManutNS")||"0");p>0&&o.push({code:"042",name:"Viáticos No Salariales",qty:"—",value:p})}b.querySelectorAll("Comisiones Comision, Comision").forEach(A=>{const x=parseFloat(A.textContent||A.getAttribute("Pago")||"0");x>0&&o.push({code:"050",name:"Comisiones",qty:"—",value:x})});const f={HED:{code:"101",name:"Hora Extra Diurna (25%)"},HEN:{code:"102",name:"Hora Extra Nocturna (75%)"},HRN:{code:"103",name:"Recargo Nocturno (35%)"},HEDDF:{code:"104",name:"Hora Extra Diurna Dominical/Festiva (100%)"},HRDF:{code:"105",name:"Recargo Dominical/Festivo (75%)"},HRDDF:{code:"105",name:"Recargo Dominical/Festivo (75%)"},HENDF:{code:"106",name:"Hora Extra Nocturna Dominical/Festiva (150%)"},HRNDF:{code:"107",name:"Recargo Nocturno Dominical/Festivo (110%)"}};Object.keys(f).forEach(A=>{b.querySelectorAll(A).forEach(p=>{const T=parseFloat(p.getAttribute("Pago")||p.textContent||"0"),g=p.getAttribute("Cantidad")||"1",N=p.getAttribute("Porcentaje")||"";T>0&&o.push({code:f[A].code,name:f[A].name,qty:`${g} hrs${N?` (${N}%)`:""}`,value:T})})}),b.querySelectorAll("VacacionesComunes, VacacionesCompensadas").forEach(A=>{const x=parseFloat(A.getAttribute("Pago")||A.textContent||"0"),p=A.getAttribute("Cantidad")||"—",T=A.tagName.toLowerCase().includes("compensada");x>0&&o.push({code:T?"086":"085",name:T?"Vacaciones Compensadas":"Vacaciones Disfrutadas / Comunes",qty:`${p} días`,value:x})}),b.querySelectorAll("Primas, Prima").forEach(A=>{const x=parseFloat(A.getAttribute("Pago")||A.textContent||"0"),p=A.getAttribute("Cantidad")||"";x>0&&o.push({code:"080",name:"Prima de Servicios (Pagada)",qty:p?`${p} días`:"—",value:x})}),b.querySelectorAll("Cesantias").forEach(A=>{const x=parseFloat(A.getAttribute("Pago")||"0"),p=parseFloat(A.getAttribute("PagoIntereses")||"0"),T=A.getAttribute("Porcentaje")||"12.00";x>0&&o.push({code:"090",name:"Cesantías Pagadas",qty:"—",value:x}),p>0&&o.push({code:"091",name:"Intereses a las Cesantías Pagados",qty:`${T}%`,value:p})}),b.querySelectorAll("Incapacidad").forEach(A=>{const x=parseFloat(A.getAttribute("Pago")||A.textContent||"0"),p=A.getAttribute("Cantidad")||"1",T=A.getAttribute("Tipo")||"1",g=T==="1"?"Común":T==="2"?"Profesional":"Laboral";x>0&&o.push({code:"120",name:`Incapacidad (${g})`,qty:`${p} días`,value:x})}),b.querySelectorAll("LicenciaMP, LicenciaR, LicenciaNR").forEach(A=>{const x=parseFloat(A.getAttribute("Pago")||A.textContent||"0"),p=A.getAttribute("Cantidad")||"1",T=A.tagName==="LicenciaMP"?"Licencia Maternidad / Paternidad":A.tagName==="LicenciaR"?"Licencia Remunerada":"Licencia No Remunerada",g=A.tagName==="LicenciaMP"?"131":A.tagName==="LicenciaR"?"130":"132";x>0&&o.push({code:g,name:T,qty:`${p} días`,value:x})}),b.querySelectorAll("Bonificacion, BonificacionS, BonificacionNS").forEach(A=>{if(A.tagName==="Bonificacion"){const x=parseFloat(A.getAttribute("BonificacionS")||"0"),p=parseFloat(A.getAttribute("BonificacionNS")||"0");x>0&&o.push({code:"060",name:"Bonificación Salarial",qty:"—",value:x}),p>0&&o.push({code:"061",name:"Bonificación No Salarial",qty:"—",value:p})}else{const x=parseFloat(A.getAttribute("Pago")||A.textContent||"0"),p=A.tagName.includes("BonificacionS");x>0&&o.push({code:p?"060":"061",name:p?"Bonificación Salarial":"Bonificación No Salarial",qty:"—",value:x})}}),b.querySelectorAll("Auxilio, AuxilioS, AuxilioNS").forEach(A=>{if(A.tagName==="Auxilio"){const x=parseFloat(A.getAttribute("AuxilioS")||"0"),p=parseFloat(A.getAttribute("AuxilioNS")||"0");x>0&&o.push({code:"070",name:"Auxilio Salarial",qty:"—",value:x}),p>0&&o.push({code:"071",name:"Auxilio No Salarial",qty:"—",value:p})}else{const x=parseFloat(A.getAttribute("Pago")||A.textContent||"0"),p=A.tagName.includes("AuxilioS");x>0&&o.push({code:p?"070":"071",name:p?"Auxilio Salarial":"Auxilio No Salarial",qty:"—",value:x})}}),b.querySelectorAll("Dotacion").forEach(A=>{const x=parseFloat(A.textContent||A.getAttribute("Pago")||"0");x>0&&o.push({code:"140",name:"Dotación",qty:"—",value:x})}),b.querySelectorAll("OtroConcepto").forEach(A=>{const x=parseFloat(A.getAttribute("ConceptoS")||A.getAttribute("PagoS")||"0"),p=parseFloat(A.getAttribute("ConceptoNS")||A.getAttribute("PagoNS")||A.getAttribute("PagoConcepto")||"0"),T=A.getAttribute("DescripcionConcepto")||A.getAttribute("Conceptoo")||A.getAttribute("Descripcion")||"Otros Conceptos";x>0&&o.push({code:"190",name:`${T} (Salarial)`,qty:"—",value:x}),p>0&&o.push({code:"191",name:`${T} (No Salarial)`,qty:"—",value:p})})}const _=l.querySelector("Deducciones");if(_){const h=_.querySelector("Salud");if(h){const f=parseFloat(h.getAttribute("Deduccion")||h.textContent||"0"),A=h.getAttribute("Porcentaje")||"4";f>0&&a.push({code:"201",name:"Salud (Aporte Trabajador)",qty:`${A}%`,value:f})}const w=_.querySelector("FondoPension");if(w){const f=parseFloat(w.getAttribute("Deduccion")||w.textContent||"0"),A=w.getAttribute("Porcentaje")||"4";f>0&&a.push({code:"202",name:"Fondo Pensión (Aporte Trabajador)",qty:`${A}%`,value:f})}const y=_.querySelector("FondoSP");if(y){const f=parseFloat(y.getAttribute("DeduccionSP")||y.getAttribute("Deduccion")||y.textContent||"0"),A=parseFloat(y.getAttribute("DeduccionSub")||"0"),x=y.getAttribute("Porcentaje")||"1";f>0&&a.push({code:"203",name:"Fondo de Solidaridad Pensional",qty:`${x}%`,value:f}),A>0&&a.push({code:"204",name:"Fondo de Subsistencia Pensional",qty:"—",value:A})}_.querySelectorAll("Sindicato").forEach(f=>{const A=parseFloat(f.getAttribute("Deduccion")||f.textContent||"0"),x=f.getAttribute("Porcentaje")||"";A>0&&a.push({code:"210",name:"Cuota Sindical",qty:x?`${x}%`:"—",value:A})}),_.querySelectorAll("Sancion").forEach(f=>{const A=parseFloat(f.getAttribute("SancionP")||f.getAttribute("SancionV")||f.textContent||"0");A>0&&a.push({code:"220",name:"Sanciones Disciplinarias",qty:"—",value:A})}),_.querySelectorAll("Libranza").forEach(f=>{const A=parseFloat(f.getAttribute("Deduccion")||f.textContent||"0"),x=f.getAttribute("Descripcion")||"Libranza";A>0&&a.push({code:"230",name:`Libranza (${x})`,qty:"—",value:A})}),_.querySelectorAll("Anticipo").forEach(f=>{const A=parseFloat(f.textContent||f.getAttribute("Deduccion")||"0");A>0&&a.push({code:"235",name:"Anticipos de Nómina",qty:"—",value:A})}),_.querySelectorAll("RetencionFuente").forEach(f=>{const A=parseFloat(f.textContent||f.getAttribute("Deduccion")||"0"),x=f.getAttribute("Porcentaje")||"";A>0&&a.push({code:"240",name:"Retención en la Fuente",qty:x?`${x}%`:"—",value:A})}),_.querySelectorAll("EmbargoFiscal").forEach(f=>{const A=parseFloat(f.textContent||f.getAttribute("Deduccion")||"0");A>0&&a.push({code:"250",name:"Embargo Fiscal / Judicial",qty:"—",value:A})}),_.querySelectorAll("Deuda, OtraDeduccion").forEach(f=>{const A=parseFloat(f.textContent||f.getAttribute("Deduccion")||"0");A>0&&a.push({code:"290",name:"Otras Deducciones / Préstamos",qty:"—",value:A})})}}catch(d){console.warn("Error parseando XML para representación gráfica:",d)}return{devengos:o,deducciones:a}}window.downloadNominaPdf=async function(e){try{showToast("Generando Representación Gráfica oficial en PDF...","info");const o=await pb.send("/api/dian/nomina/download-pdf",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:e})});if(o&&o.success&&o.pdfBase64){const a=atob(o.pdfBase64),s=new Array(a.length);for(let l=0;l<a.length;l++)s[l]=a.charCodeAt(l);const r=new Uint8Array(s),t=new Blob([r],{type:"application/pdf"}),i=URL.createObjectURL(t),d=document.createElement("a");d.href=i,d.download=o.filename||`NominaIndividual_${e}.pdf`,document.body.appendChild(d),d.click(),document.body.removeChild(d),URL.revokeObjectURL(i),showToast("Representación Gráfica PDF descargada exitosamente.","success")}else throw new Error((o==null?void 0:o.message)||"No se pudo generar el archivo PDF.")}catch(o){showToast("Error al descargar PDF: "+(o.message||String(o)),"error")}};window.previewNominaModal=async function(e){var o,a,s,r,t,i,d,l,b,_,h,w;try{const y=await pb.get("electronic_payrolls",e,{expand:"employee_id"});let f=((o=y.expand)==null?void 0:o.employee_id)||{};!f.id&&y.employee_id&&(f=await pb.get("third_parties",y.employee_id).catch(()=>({})));const A=(f.first_name||"").trim(),x=(f.last_name||"").trim();let p=A&&x?`${A} ${x}`:f.name||f.commercial_name||"Empleado",T=f.doc_number||"—";const g=f.notes||f.cargo||f.position||"Colaborador",N=`${y.prefijo||"NOM"}-${String(y.consecutivo||"1").padStart(4,"0")}`,I=["","Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"][y.mes]||String(y.mes),L=(y.xml_generado||"").trim(),k=L.startsWith("{");let m=null,D="",S="",O="",C="",R="",B="",j="",q="",J="",G="",re="",ne="",ce="",K=0;if(L)if(k)try{m=JSON.parse(L);const pe=m.employee||m.worker||{},Ne=[pe.first_name,pe.other_names,pe.first_surname,pe.second_surname].filter(Boolean).map(he=>he.trim()).join(" ");Ne&&Ne.toUpperCase()!=="EMPLEADO"?p=Ne:pe.name&&String(pe.name).toUpperCase()!=="EMPLEADO"&&(p=String(pe.name).trim()),pe.document_number&&(T=pe.document_number),pe.salary&&(K=parseFloat(pe.salary)),(pe.work_address||pe.address)&&(ne=pe.work_address||pe.address);const ue=pe.work_city_id||pe.municipality_id||m.generation_city_id;ue===1032||ue==="1032"||ue==="76520"?ce="Palmira, Valle del Cauca":ue===1006||ue==="1006"||ue==="76001"?ce="Cali, Valle del Cauca":ue===149||ue==="149"||ue==="11001"?ce="Bogotá, D.C.":ue===1||ue==="1"||ue==="05001"?ce="Medellín, Antioquia":ue===126||ue==="126"||ue==="08001"?ce="Barranquilla, Atlántico":ue&&(ce=`Municipio ID ${ue}`),C=((a=m.period)==null?void 0:a.date_entry)||"",R=((s=m.period)==null?void 0:s.departure_date)||"",B=((r=m.period)==null?void 0:r.settlement_start_date)||"",j=((t=m.period)==null?void 0:t.settlement_end_date)||"",q=((i=m.payment)==null?void 0:i.bank)||((d=m.payment)==null?void 0:d.bank_name)||"",J=((l=m.payment)==null?void 0:l.account_type)||"",G=((b=m.payment)==null?void 0:b.account_number)||"",re=((_=m.payment)==null?void 0:_.means_payment_id)==="10"||((h=m.payment)==null?void 0:h.payment_method_id)===10?"10 - Efectivo":"30 - Transferencia ACH"}catch{}else try{const Ne=new DOMParser().parseFromString(L,"text/xml"),ue=Ne.querySelector("Empleador");if(ue){D=ue.getAttribute("RazonSocial")||"";const Me=ue.getAttribute("NIT")||"",Ze=ue.getAttribute("DV")||"";S=Me?Ze?`${Me}-${Ze}`:Me:"",O=ue.getAttribute("Direccion")||""}const he=Ne.querySelector("Trabajador");if(he){const Me=he.getAttribute("PrimerNombre")||"",Ze=he.getAttribute("OtrosNombres")||"",Ke=he.getAttribute("PrimerApellido")||"",it=he.getAttribute("SegundoApellido")||"",at=[Me,Ze,Ke,it].filter(Boolean).map(Ce=>Ce.trim()).join(" ");at&&at.toUpperCase()!=="EMPLEADO"&&(p=at);const lt=he.getAttribute("NumeroDocumento")||"";lt&&(T=lt)}const Re=Ne.querySelector("Periodo");Re&&(C=Re.getAttribute("FechaIngreso")||"",R=Re.getAttribute("FechaRetiro")||"",B=Re.getAttribute("FechaLiquidacionInicio")||"",j=Re.getAttribute("FechaLiquidacionFin")||"");const je=Ne.querySelector("Pago");je&&(q=je.getAttribute("Banco")||"",J=je.getAttribute("TipoCuenta")||"",G=je.getAttribute("NumeroCuenta")||"",re=je.getAttribute("Metodo")||"")}catch{}if((!p||p.toUpperCase()==="EMPLEADO"||p.toUpperCase()==="COLABORADOR")&&T&&T!=="—"){const pe=await pb.listAll("third_parties",{filter:`doc_number="${pb.escapeFilterValue(T)}"`}).catch(()=>[]);if(pe.length>0){const Ne=pe[0],ue=(Ne.first_name||"").trim(),he=(Ne.last_name||"").trim();ue&&he?p=`${ue} ${he}`:ue||he?p=ue||he:Ne.name&&Ne.name.toUpperCase()!=="EMPLEADO"&&(p=Ne.name)}}if(!D||!S){const pe=await pb.listAll("settings",{filter:'key="company" || key="company_name" || key="company_nit" || key="company_address"'}).catch(()=>[]),Ne=pe.find(ue=>ue.key==="company");if(Ne)try{const ue=typeof Ne.value=="string"?JSON.parse(Ne.value):Ne.value;D||(D=ue.name||ue.razon_social||""),S||(S=ue.nit?`${ue.nit}-${ue.dv||""}`:""),O||(O=ue.address||"")}catch{}if(!D){const ue=pe.find(he=>he.key==="company_name");ue&&(D=ue.value||"")}if(!S){const ue=pe.find(he=>he.key==="company_nit");ue&&(S=ue.value||"")}if(!O){const ue=pe.find(he=>he.key==="company_address");ue&&(O=ue.value||"")}}D||(D="DOMESTIKO SAS"),S||(S="901428834-2");let c=y.total_devengos||0,E=y.total_deducciones||0,z=y.total_neto||0;m&&((m.total_earned||m.accrued_total)&&(c=parseFloat(m.total_earned||m.accrued_total)),m.deductions_total&&(E=parseFloat(m.deductions_total)),(m.total_voucher||m.payroll_total)&&(z=parseFloat(m.total_voucher||m.payroll_total)));const P=y.estado_dian==="APROBADO"&&y.cufe&&!y.cufe.startsWith("SIM-"),F=!P,V=y.cufe||"—",X=Ho(z),Y=`https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(`NumFac=${N}&FecFac=${y.fecha_envio||todayStr()}&NitFac=${S}&DocAdq=${T}&ValDev=${c}&ValDed=${E}&ValTol=${z}&CUFE=${V}`)}`;let H=null;try{const{config:pe}=await Ye();pe&&f.id&&(H=Ue(pe,f.id))}catch{}const ae=[H==null?void 0:H.tercero_salud_id,H==null?void 0:H.tercero_pension_id,H==null?void 0:H.tercero_arl_id,H==null?void 0:H.tercero_caja_id].filter(Boolean),M=new Map;if(ae.length>0)try{const pe=ae.map(ue=>`id = "${ue}"`).join(" || ");(await pb.listAll("third_parties",{filter:pe})).forEach(ue=>{M.set(ue.id,ue.name||ue.razon_social||"")})}catch{}const ee=zo(L),se=n(ee.devengos.reduce((pe,Ne)=>pe+Ne.value,0)),le=n(c-se);Math.abs(le)>=.01&&(ee.devengos.length===0?ee.devengos.push({code:"001",name:"Sueldo Básico / Devengados",qty:"30 días",value:c}):le>0&&ee.devengos.push({code:"099",name:"Otros Devengados Período",qty:"—",value:le}));const u=n(ee.deducciones.reduce((pe,Ne)=>pe+Ne.value,0)),Q=n(E-u);Math.abs(Q)>=.01&&(ee.deducciones.length===0&&E>0?ee.deducciones.push({code:"299",name:"Deducciones de Nómina",qty:"—",value:E}):Q>0&&ee.deducciones.push({code:"299",name:"Otras Deducciones Período",qty:"—",value:Q}));let te="";ee.devengos.forEach(pe=>{te+=`
        <tr>
          <td class="font-mono text-gray-700">${esc(pe.code)}</td>
          <td class="font-semibold text-gray-900">${esc(pe.name)}</td>
          <td class="text-center text-gray-600">${esc(pe.qty)}</td>
          <td class="text-right font-medium text-blue-900">${fmt(pe.value)}</td>
          <td class="text-right text-gray-300">—</td>
        </tr>
      `}),ee.deducciones.forEach(pe=>{te+=`
        <tr>
          <td class="font-mono text-gray-700">${esc(pe.code)}</td>
          <td class="font-semibold text-gray-900">${esc(pe.name)}</td>
          <td class="text-center text-gray-600">${esc(pe.qty)}</td>
          <td class="text-right text-gray-300">—</td>
          <td class="text-right font-medium text-red-900">${fmt(pe.value)}</td>
        </tr>
      `}),te||(te=`
        <tr>
          <td class="font-mono text-gray-700">001</td>
          <td class="font-semibold text-gray-900">Sueldo Básico</td>
          <td class="text-center text-gray-600">30 días</td>
          <td class="text-right font-medium text-blue-900">${fmt(c)}</td>
          <td class="text-right text-gray-300">—</td>
        </tr>
      `);const me=q||f.bank_name||"",W=J||f.bank_account_type||"Ahorros",_e=G||f.bank_account||"",fe=_e?`${me||"Banco"} · ${W}: ${_e}`:"Efectivo / Sin cuenta",ye=re||f.payment_method||"42",U=(String(ye).match(/\d+/)||[ye])[0],xe={10:"10 - Efectivo",42:"42 - Consignación Bancaria",30:"30 - Transferencia ACH",47:"47 - Transferencia Débito Bancaria",20:"20 - Cheque",48:"48 - Tarjeta Crédito",49:"49 - Tarjeta Débito"}[U]||(String(ye).length>3?String(ye):`${ye} - Transferencia Bancaria`),Ee=(H==null?void 0:H.start_date)||f.date_hired||f.hire_date||f.fecha_ingreso||C||"—";R=R||(H==null?void 0:H.end_date)||(L.match(/FechaRetiro="([^"]*)"/i)||[])[1]||(H==null?void 0:H.retirement_date)||"";const ke=R?`${R} (Cese de Contrato)`:"Vigente (Sin Retiro)",Oe=j||`${y.ano}-${String(y.mes).padStart(2,"0")}-30`,Pe=f.cost_center||f.centro_costo||"General / Colaboradores",Be=ne||f.address||"—",oe=ce||(f.city&&f.department?`${f.city}, ${f.department}`:f.city||f.department||"—"),ze=f.phone||f.phone2||f.contact_phone||"—",Se=f.email||f.email2||"—",Le=(H!=null&&H.tercero_salud_id?M.get(H.tercero_salud_id):"")||(f.eps&&f.eps!=="EPS Registrada"?f.eps:f.health_entity&&f.health_entity!=="EPS Registrada"?f.health_entity:"No asignada"),Ae=(H!=null&&H.tercero_pension_id?M.get(H.tercero_pension_id):"")||(f.pension_fund&&f.pension_fund!=="AFP Registrada"?f.pension_fund:f.afp&&f.afp!=="AFP Registrada"?f.afp:H!=null&&H.is_pensioner?"Pensionado (Exento)":"No asignada"),Fe=H!=null&&H.tercero_arl_id?M.get(H.tercero_arl_id):"",We=(H==null?void 0:H.arl_risk_level)||1,ge={1:"0.522%",2:"1.044%",3:"2.436%",4:"4.350%",5:"6.960%"}[We]||"0.522%";let we="No asignada";Fe?we=`${Fe} - Riesgo ${We} (${ge})`:f.arl&&!f.arl.includes("Sura / Positiva")?we=`${f.arl} - Riesgo ${We} (${ge})`:H!=null&&H.tercero_arl_id?we=`ARL Asignada - Riesgo ${We} (${ge})`:we=`ARL - Riesgo ${We} (${ge})`;const tt=(H!=null&&H.tercero_caja_id?M.get(H.tercero_caja_id):"")||(f.caja_compensacion&&f.caja_compensacion!=="Caja de Compensación"?f.caja_compensacion:"No asignada"),ot=(H==null?void 0:H.basic_salary)||f.salary_base||((w=ee.devengos.find(pe=>pe.code==="001"))==null?void 0:w.value)||c,ve=`
      <style>
        @media print {
          body * { visibility: hidden; }
          #printable-voucher, #printable-voucher * { visibility: visible; }
          #printable-voucher { position: absolute; left: 0; top: 0; width: 100%; font-size: 11px; padding: 0; }
          .modal-footer, .modal-header-close, .no-print { display: none !important; }
        }
        .ne-pdf-table { width: 100%; border-collapse: collapse; margin-bottom: 8px; font-size: 11px; }
        .ne-pdf-table th, .ne-pdf-table td { border: 1px solid #E5E7EB; padding: 4px 6px; text-align: left; }
        .ne-pdf-table th { background-color: #F9FAFB; font-weight: 600; }
      </style>

      ${F?`
        <div class="bg-amber-50 border-2 border-dashed border-amber-300 text-amber-900 p-3 rounded-xl flex items-center justify-between mb-3 shadow-sm no-print">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 text-lg">
              <i class="fas fa-file-invoice"></i>
            </div>
            <div>
              <div class="font-extrabold text-sm text-amber-900 tracking-tight">VOLANTE PREVIO DE NÓMINA ELECTRÓNICA (BORRADOR PRE-FIRMA)</div>
              <div class="text-3xs text-amber-800">
                Este comprobante refleja la <strong>totalidad de los datos cargados en el archivo JSON</strong> para que corrobore cada concepto antes de firmar y emitir a la DIAN.
              </div>
            </div>
          </div>
          <span class="badge font-bold px-3 py-1 text-2xs bg-amber-200 text-amber-900 border border-amber-400 uppercase tracking-wide">
            <i class="fas fa-clock mr-1"></i>Pre-Firma DIAN
          </span>
        </div>
      `:""}

      <div class="p-4 text-left font-sans text-xs bg-white text-gray-800 space-y-3" id="printable-voucher">
        <!-- Encabezado -->
        <div class="flex justify-between items-start border-b border-rose-200 pb-3">
          <div class="space-y-1">
            <h2 class="font-bold text-sm ${F?"text-amber-700":"text-rose-700"} tracking-tight">
              ${F?"Documento Previo de Nómina Electrónica (Borrador Pre-Firma)":"Documento Soporte de Pago de Nómina Electrónica"}
            </h2>
            <div class="font-bold text-base text-gray-900">${esc(D)}</div>
            <div class="text-gray-600 font-mono text-xs">NIT: ${esc(S)}</div>
            <div class="text-gray-500 text-xs">Periodo liquidado: ${B||`01 de ${I} de ${y.ano}`} al ${j||`30 de ${I} de ${y.ano}`}</div>
            <div class="font-bold text-indigo-900 font-mono text-sm">Secuencia: ${esc(N)}</div>
            <div class="text-gray-400 text-3xs">Fecha de emisión: ${y.fecha_envio||todayStr()} 12:00:00-05:00</div>
          </div>
          <div class="text-right">
            ${P?`
              <img src="${Y}" alt="QR DIAN" class="w-20 h-20 border p-1 rounded-lg bg-white inline-block" />
            `:`
              <div class="w-24 h-24 border-2 border-dashed border-amber-300 rounded-xl bg-amber-50 flex flex-col items-center justify-center p-2 text-center text-amber-800 inline-block">
                <i class="fas fa-file-signature text-2xl text-amber-600 mb-1"></i>
                <span class="font-bold text-3xs uppercase tracking-wider block">Borrador</span>
                <span class="text-4xs text-amber-700 font-semibold block">Pre-Firma DIAN</span>
              </div>
            `}
          </div>
        </div>

        <!-- Ficha Empleado y Afiliaciones -->
        <table class="ne-pdf-table">
          <tr>
            <td style="width:16%" class="font-bold bg-gray-50">Empleado:</td>
            <td style="width:34%" class="font-semibold text-gray-900">${esc(p)}</td>
            <td style="width:18%" class="font-bold bg-gray-50">Identificación:</td>
            <td style="width:32%" class="font-mono text-gray-800">${esc(T)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Dirección:</td>
            <td>${esc(Be)}</td>
            <td class="font-bold bg-gray-50">Ciudad / Depto:</td>
            <td>${esc(oe)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Teléfono:</td>
            <td class="font-mono">${esc(ze)}</td>
            <td class="font-bold bg-gray-50">Correo Electrónico:</td>
            <td>${esc(Se)}</td>
          </tr>

          <tr>
            <td class="font-bold bg-gray-50">Sueldo Base:</td>
            <td class="font-bold text-blue-900">${fmt(ot)}</td>
            <td class="font-bold bg-gray-50">Banco / Cuenta:</td>
            <td>${esc(fe)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Fecha Ingreso:</td>
            <td>${esc(Ee)}</td>
            <td class="font-bold bg-gray-50">Fecha Retiro:</td>
            <td class="${R?"font-bold text-red-700":""}">${esc(ke)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Método de Pago:</td>
            <td>${esc(xe)}</td>
            <td class="font-bold bg-gray-50">Fechas de Pago:</td>
            <td class="font-mono">${esc(Oe)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Entidad Salud:</td>
            <td>${esc(Le)}</td>
            <td class="font-bold bg-gray-50">Entidad Pensión:</td>
            <td>${esc(Ae)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Entidad ARL:</td>
            <td>${esc(we)}</td>
            <td class="font-bold bg-gray-50">Entidad Caja:</td>
            <td>${esc(tt)}</td>
          </tr>
        </table>

        <!-- Tabla de Conceptos Dinámicos (Devengos vs Deducciones del JSON) -->
        <table class="ne-pdf-table">
          <thead>
            <tr class="bg-gray-100 text-gray-900 border-b border-gray-300">
              <th style="width:10%">Código</th>
              <th style="width:42%">Descripción</th>
              <th style="width:14%" class="text-center">Unidades / %</th>
              <th style="width:17%" class="text-right">Devengos</th>
              <th style="width:17%" class="text-right">Deducciones</th>
            </tr>
          </thead>
          <tbody>
            ${te}
          </tbody>
          <tfoot>
            <tr class="font-bold bg-gray-50 border-t">
              <td colspan="3" class="text-right">Totales:</td>
              <td class="text-right text-blue-950">${fmt(c)}</td>
              <td class="text-right text-red-950">${fmt(E)}</td>
            </tr>
            <tr class="font-bold bg-rose-50 text-rose-950 text-xs">
              <td colspan="3" class="text-right font-extrabold">Neto a Pagar:</td>
              <td colspan="2" class="text-right text-rose-900 font-extrabold text-sm">${fmt(z)}</td>
            </tr>
          </tfoot>
        </table>

        <!-- Valor en Letras -->
        <div class="p-2.5 bg-gray-50 border rounded-lg text-3xs font-semibold text-gray-800">
          <span class="text-gray-500">Valor en letras:</span> ${esc(X)}
        </div>

        <div class="p-2 border rounded-lg text-3xs text-gray-500">
          <strong>Notas:</strong> Comprobante de nómina procesado electrónicamente. Corrobore los importes contra su liquidación contable.
        </div>

        <!-- Bloque DIAN Legal & Firma Digital -->
        ${P?`
          <div class="border border-rose-200 rounded-xl p-2.5 bg-white space-y-1.5 font-mono text-3xs">
            <div><span class="text-gray-500 font-sans font-bold">CUNE:</span> <span class="font-bold text-gray-800 break-all">${esc(V)}</span></div>
            <div><span class="text-gray-500 font-sans font-bold">Fecha Firmado:</span> <span class="text-gray-700">${y.fecha_envio||todayStr()} 12:00:00-05:00</span></div>
            <div><span class="text-gray-500 font-sans font-bold">Firma Digital:</span> <span class="text-gray-500 break-all">SMbWtszsoY4c35SftX23XLEjWd0w9oDxB/jkn9H3H0eb4kz3kccNtRuWUqia4Ygm...</span></div>
          </div>
        `:`
          <div class="border border-amber-200 rounded-xl p-2.5 bg-amber-50/50 space-y-1 font-mono text-3xs">
            <div><span class="text-amber-800 font-sans font-bold">Estado del Documento:</span> <span class="font-bold text-amber-900 uppercase">Borrador Previo (Pendiente de Firma y Transmisión a DIAN)</span></div>
            <div><span class="text-gray-500 font-sans font-bold">Estructura Fuente:</span> <span class="text-gray-700">${k?"Payload Nativo JSON DIAN API (UBL 2.1)":"XML UBL 2.1 DIAN"}</span></div>
            <div><span class="text-gray-500 font-sans font-bold">CUNE:</span> <span class="text-gray-400 italic">Se asignará y sellará digitalmente tras la firma ante la DIAN</span></div>
          </div>
        `}

        <div class="text-center text-3xs text-gray-400 border-t pt-2">
          Representación Gráfica de Nómina Individual. Software: GRAVY v2.0 | Emisión Electrónica DIAN UBL 2.1.
        </div>
      </div>
    `,$e=`
      <div class="flex flex-wrap justify-between items-center w-full gap-2">
        <div class="flex gap-2">
          <button class="btn btn-outline btn-sm" onclick="closeModal()">Cerrar</button>
          <button class="btn btn-outline btn-sm border-gray-400 hover:bg-gray-100" onclick="window.print()"><i class="fas fa-print mr-1"></i>Imprimir / Guardar PDF</button>
          <button class="btn btn-outline btn-sm border-indigo-400 text-indigo-700 hover:bg-indigo-50" onclick="closeModal(); window.openNominaWorkerDetailModal('${esc(e)}')"><i class="fas fa-code mr-1"></i>Ver JSON / XML</button>
        </div>
        ${F?`
          <button class="btn btn-primary btn-sm bg-emerald-600 hover:bg-emerald-700 font-bold" onclick="closeModal(); window.emitNominaElectronicaDian('${esc(e)}')">
            <i class="fas fa-paper-plane mr-1"></i>Firmar y Transmitir ante la DIAN
          </button>
        `:""}
      </div>
    `;openModal(F?`Volante Previo de Nómina (Pre-Firma) — ${p} (${N})`:`Representación Gráfica de Nómina — ${p} (${N})`,ve,$e,!0)}catch(y){showToast(y.message,"error")}};window.downloadNominaXml=async function(e){try{showToast("Obteniendo XML oficial de respuesta DIAN...","info");const o=await pb.send("/api/dian/nomina/download-xml",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:e})});if(o&&o.success&&o.xml){const a=new Blob([o.xml],{type:"application/xml;charset=utf-8"}),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download=o.filename||`NominaIndividual_${e}.xml`,r.click(),URL.revokeObjectURL(s),showToast(o.isSigned?"XML Oficial Firmado con respuesta DIAN descargado exitosamente.":"XML borrador descargado exitosamente.","success")}else showToast(o.message||"Error al obtener XML de la nómina","error")}catch(o){showToast(o.message||"Error al descargar XML","error")}};window.resendNominaEmail=async function(e){var o;try{showToast("Consultando información del comprobante...","info");const a=await pb.get("electronic_payrolls",e,{expand:"employee_id"}),s=((o=a.expand)==null?void 0:o.employee_id)||{},r=s.email||"",t=s.name||s.first_name||"Empleado",i=a.prefijo||"NOM",d=a.consecutivo||1,l=`${i}-${d}`,b=`
      <div class="space-y-4">
        <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
          <i class="fas fa-file-invoice-dollar text-emerald-600 mt-1"></i>
          <div class="text-xs text-emerald-800">
            <p class="font-bold text-sm text-emerald-900 mb-1">Envío de Comprobante de Nómina Electrónica</p>
            <p>Se enviará al colaborador su comprobante formal DIAN (desprendible y XML oficial) correspondiente al documento <strong>${esc(l)}</strong>.</p>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label font-bold text-gray-700 text-sm">Colaborador / Empleado</label>
          <input type="text" class="form-input w-full bg-gray-100 text-gray-600 cursor-not-allowed text-sm" value="${esc(t)}" disabled readonly>
        </div>

        <div class="form-group">
          <label class="form-label font-bold text-gray-700 text-sm">Correo Electrónico Destinatario <span class="text-red-500">*</span></label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <i class="fas fa-envelope"></i>
            </span>
            <input id="resend-nomina-email-input" type="email" class="form-input w-full pl-9 text-sm" placeholder="colaborador@empresa.com" value="${esc(r)}">
          </div>
          <p class="text-xs text-gray-400 mt-1">Confirme o modifique el correo para el envío de este comprobante.</p>
        </div>
      </div>
    `;openModal(`Enviar Nómina ${l}`,b,`
      <button class="btn btn-outline text-sm" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary text-sm flex items-center gap-1.5" id="btn-confirm-resend-nomina">
        <i class="fas fa-paper-plane"></i> Enviar Comprobante
      </button>
    `),setTimeout(()=>{const w=document.getElementById("resend-nomina-email-input");w&&(w.focus(),w.select())},150);const h=document.getElementById("btn-confirm-resend-nomina");h==null||h.addEventListener("click",async()=>{var A;const y=(((A=document.getElementById("resend-nomina-email-input"))==null?void 0:A.value)||"").trim();if(!y||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(y))return showToast("Por favor ingrese un correo electrónico válido (ej: nombre@dominio.com).","warning");h.disabled=!0,h.innerHTML='<i class="fas fa-spinner fa-spin"></i> Enviando...';try{const x=await pb.send("/api/dian/nomina/resend-email",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:e,email:y})});x&&x.success?(closeModal(),showToast(x.message||`Comprobante de nómina enviado exitosamente a ${y}.`,"success")):(h.disabled=!1,h.innerHTML='<i class="fas fa-paper-plane"></i> Enviar Comprobante',showToast((x==null?void 0:x.message)||"Error al enviar comprobante de nómina.","error"))}catch(x){h.disabled=!1,h.innerHTML='<i class="fas fa-paper-plane"></i> Enviar Comprobante',showToast(x.message||"Error al conectar con el servidor para enviar nómina.","error")}})}catch(a){showToast(a.message||"Error al preparar el envío del comprobante.","error")}};window.openNominaRowActionMenu=function(e,o){e.stopPropagation();const a=document.getElementById("nomina-row-action-floating-menu");a&&a.remove();const s=e.currentTarget||e.target,r=s.closest("button")||s,t=r.getBoundingClientRect(),i=document.createElement("div");i.id="nomina-row-action-floating-menu",i.className="fixed z-50 bg-white rounded-2xl shadow-xl border border-gray-200/90 py-1.5 min-w-[230px] text-xs animate-in fade-in zoom-in-95 duration-100";let d=`
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-indigo-700 hover:bg-indigo-50 flex items-center gap-2.5 transition-colors font-semibold" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.previewNominaModal('${o.id}')">
      <i class="fas fa-file-invoice text-indigo-600 w-4"></i>
      <span>Ver Volante Previo (Pre-Firma)</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.openNominaWorkerDetailModal('${o.id}')">
      <i class="fas fa-eye text-gray-500 w-4"></i>
      <span>Ver Detalle y JSON / XML</span>
    </button>
  `;(o.approved||o.hasCufe)&&(d+=`
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-amber-800 hover:bg-amber-50 flex items-center gap-2.5 transition-colors font-medium" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.openNominaAjusteModal('${o.id}')">
        <i class="fas fa-file-pen text-amber-600 w-4"></i>
        <span>Emitir Nota de Ajuste DIAN</span>
      </button>
    `),d+=`
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-blue-700 hover:bg-blue-50 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.checkNominaFtechStatus('${o.id}')">
      <i class="fas fa-arrows-rotate text-blue-600 w-4"></i>
      <span>Consultar Estado DIAN</span>
    </button>
    <div class="my-1 border-t border-gray-100"></div>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-purple-700 hover:bg-purple-50 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.downloadNominaPdf('${o.id}')">
      <i class="fas fa-file-pdf text-purple-600 w-4"></i>
      <span>Descargar PDF (Desprendible)</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-amber-700 hover:bg-amber-50 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.downloadNominaXml('${o.id}')">
      <i class="fas fa-file-code text-amber-600 w-4"></i>
      <span>Descargar XML UBL 2.1</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-indigo-700 hover:bg-indigo-50 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.resendNominaEmail('${o.id}')">
      <i class="fas fa-envelope text-indigo-600 w-4"></i>
      <span>Reenviar por Correo</span>
    </button>
  `,i.innerHTML=d,document.body.appendChild(i);const l=230,b=i.offsetHeight||250;let _=t.bottom+4,h=t.right-l;h<10&&(h=10),_+b>window.innerHeight-10&&(_=Math.max(10,t.top-b-4)),i.style.top=`${_}px`,i.style.left=`${h}px`;const w=f=>{!i.contains(f.target)&&f.target!==r&&!r.contains(f.target)&&(i.remove(),document.removeEventListener("click",w),window.removeEventListener("scroll",y,!0),window.removeEventListener("resize",y))},y=()=>{i.remove(),document.removeEventListener("click",w),window.removeEventListener("scroll",y,!0),window.removeEventListener("resize",y)};setTimeout(()=>{document.addEventListener("click",w),window.addEventListener("scroll",y,!0),window.addEventListener("resize",y)},10)};function Uo(e){var i;const o=(e.xml_generado||"").trim(),a=o.startsWith("{");let s="",r="Documento Nómina Electrónica UBL 2.1",t="Copiar XML";if(a){r="Payload Nativo JSON (DIAN API — UBL 2.1)",t="Copiar JSON";try{const d=JSON.stringify(JSON.parse(o),null,2);s=`<div class="text-left font-mono text-xs bg-gray-900 text-emerald-400 p-4 rounded-xl overflow-auto max-h-96" style="white-space: pre;">${esc(d)}</div>`}catch{s=`<div class="text-left font-mono text-xs bg-gray-900 text-emerald-400 p-4 rounded-xl overflow-auto max-h-96" style="white-space: pre;">${esc(o)}</div>`}}else r="XML Nómina Electrónica UBL 2.1",t="Copiar XML",s=`<div class="text-left font-mono text-xs bg-gray-900 text-green-400 p-4 rounded-xl overflow-auto max-h-96" style="white-space: pre;">${o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")||"No hay documento generado"}</div>`;openModal(r,s,`<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
     <button class="btn btn-primary" id="btn-copy-doc"><i class="fas fa-copy mr-1"></i>${t}</button>`),(i=$("#btn-copy-doc"))==null||i.addEventListener("click",()=>{navigator.clipboard.writeText(o),showToast(`${t} copiado al portapapeles`,"success")})}async function Go(e){return window.emitNominaElectronicaDian(e)}let ma=!1;async function Jo(e,o){if(ma)return;if(!ft())return showToast("Acceso restringido: Solo los usuarios SUPERADMINISTRADOR, ADMINISTRADOR y CONTADOR pueden aprobar o cambiar el estado de la nómina.","error");if(o==="paid")return ho(e);const a={approved:"Aprobar"};confirmDialog(`${a[o]||"Cambiar estado"}`,"¿Confirmas cambiar el estado del período?",async()=>{if(!ma){ma=!0;try{const s=await pb.get("payroll_periods",e).catch(()=>null);if((s==null?void 0:s.status)===o){showToast(`El período ya se encuentra en estado ${o}.`,"info");return}const r={status:o};if(o==="approved"){const t=await po(e);t&&(r.tx_id=t)}await pb.update("payroll_periods",e,r),showToast("Estado actualizado","success"),typeof window.reloadTab=="function"?window.reloadTab("nomina-periodos"):navigate("nomina-periodos",!0)}catch(s){showToast(s.message,"error")}finally{ma=!1}}})}async function Wo(e,o=""){if(!can("canDelete"))return showToast("No tienes permisos para eliminar períodos de nómina","error");try{const a=await pb.get("payroll_periods",e);if((a.status||"draft")!=="draft")return showToast("Solo puedes eliminar períodos en estado borrador.","warning");if(a.tx_id&&(Array.isArray(a.tx_id)?a.tx_id.length>0:a.tx_id))return showToast("No puedes eliminar un período que ya tiene contabilización asociada.","warning");const s=o||a.name||"este período";confirmDialog("Eliminar período de nómina",`¿Confirmas eliminar el período ${esc(s)}? También se eliminarán sus liquidaciones.`,async()=>{try{await pb.delete("payroll_periods",e),showToast("Período eliminado","success"),typeof window.reloadTab=="function"?window.reloadTab("nomina-periodos"):navigate("nomina-periodos",!0)}catch(r){showToast(r.message||"No se pudo eliminar el período","error")}})}catch(a){showToast(a.message||"No se pudo validar el período","error")}}async function Xo(e){var o,a,s,r;if(!can("canWrite"))return showToast("No tienes permisos para eliminar liquidaciones","error");try{const t=await pb.get("payroll_lines",e,{expand:"period_id,employee_id"});if((((a=(o=t.expand)==null?void 0:o.period_id)==null?void 0:a.status)||"draft")!=="draft")return showToast("Solo puedes eliminar liquidaciones de períodos en borrador.","warning");const d=((r=(s=t.expand)==null?void 0:s.employee_id)==null?void 0:r.name)||"este empleado";confirmDialog("Eliminar liquidación",`¿Confirmas eliminar la liquidación de ${esc(d)}?`,async()=>{try{await pb.delete("payroll_lines",e),showToast("Liquidación eliminada","success"),closeModal(),typeof window.reloadTab=="function"?window.reloadTab("nomina-liquidacion"):navigate("nomina-liquidacion",!0)}catch(l){showToast(l.message||"No se pudo eliminar la liquidación","error")}})}catch(t){showToast(t.message||"No se pudo validar la liquidación","error")}}async function Yo(e,o,a="draft"){try{const s=await pb.listAll("payroll_lines",{filter:`period_id="${e}"`,expand:"employee_id,period_id",sort:"id"});if(!s.length)return showToast("Este período no tiene liquidaciones","info");const r=s.reduce((l,b)=>l+ut(b),0),t=s.reduce((l,b)=>l+(b.net_pay||0),0),i=s.reduce((l,b)=>l+(b.employer_health||0)+(b.employer_pension||0)+(b.employer_arl||0)+(b.sena||0)+(b.icbf||0)+(b.caja_comp||0),0),d=s.reduce((l,b)=>l+_t(b,"cesantias")+_t(b,"intereses_ces")+_t(b,"prima")+(b.vacaciones||0),0);openModal(`Liquidaciones — ${esc(o)}`,`<div class="space-y-4">
        <div class="grid grid-cols-4 gap-3">
          <div class="rounded-xl p-3 text-center" style="background:#F5F3FF;border:1px solid #DDD6FE"><div class="text-xs" style="color:#5B21B6">Total Devengado</div><div class="font-bold text-sm" style="color:#7C3AED">${fmt(r)}</div></div>
          <div class="rounded-xl p-3 text-center" style="background:#F0FFF4"><div class="text-xs" style="color:#6B7280">Total Neto</div><div class="font-bold text-sm" style="color:#15803D">${fmt(t)}</div></div>
          <div class="rounded-xl p-3 text-center" style="background:#FFF8F0"><div class="text-xs" style="color:#6B7280">Parafiscales</div><div class="font-bold text-sm" style="color:#C46516">${fmt(i)}</div></div>
          <div class="rounded-xl p-3 text-center" style="background:#FEF2F2"><div class="text-xs" style="color:#6B7280">Provisiones</div><div class="font-bold text-sm" style="color:#B91C1C">${fmt(d)}</div></div>
        </div>

        <div class="flex justify-between items-center flex-wrap gap-2 pt-2 border-t">
          <div class="text-xs font-bold text-gray-700"><i class="fas fa-print mr-1 text-gray-500"></i>Reportes del Período</div>
          <div class="flex gap-2">
            <button class="btn btn-outline btn-sm text-indigo-600 font-semibold" onclick="window.printConsolidatedPayrollSlips('${esc(e)}')"><i class="fas fa-copy mr-1"></i>Desprendibles Consolidados</button>
            <button class="btn btn-outline btn-sm text-emerald-700 font-semibold" onclick="window.printConsolidatedPayrollSummary('${esc(e)}')"><i class="fas fa-file-invoice-dollar mr-1"></i>Lista de Pago Consolidada</button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="data-table text-xs">
             <thead><tr><th>Empleado</th><th>Días</th><th>Salario</th><th>Devengado</th><th>Deduc.</th><th>Neto</th><th></th></tr></thead>
            <tbody>
              ${s.map(l=>{var b,_;return`<tr>
                <td>${esc(((_=(b=l.expand)==null?void 0:b.employee_id)==null?void 0:_.name)||"?")}</td>
                <td class="text-center">${l.days_worked!==void 0&&l.days_worked!==null&&!isNaN(Number(l.days_worked))?l.days_worked:30}</td>
                <td>${fmt(l.salary_base||0)}</td>
                <td>${fmt(ut(l))}</td>
                <td>${fmt(vt(l))}</td>
                <td class="font-semibold">${fmt(l.net_pay||0)}</td>
                <td>
                  <div class="flex gap-1 justify-end">
                    <button class="btn btn-outline btn-sm" title="Ver detalle" onclick="viewPayrollLineDetail('${esc(l.id)}')"><i class="fas fa-eye"></i></button>
                    <button class="btn btn-outline btn-sm" title="Imprimir volante" onclick="printPayrollSlip('${esc(l.id)}')"><i class="fas fa-print"></i></button>
                    ${can("canWrite")&&a==="draft"?`
                      <button class="btn btn-outline btn-sm text-blue-600 font-semibold" title="Editar liquidación" onclick="window.editarLiquidacionIndividual('${esc(l.id)}')"><i class="fas fa-pen"></i></button>
                      <button class="btn btn-outline btn-sm text-red-600" title="Eliminar liquidación" onclick="deletePayrollLine('${esc(l.id)}')"><i class="fas fa-trash"></i></button>
                    `:""}
                  </div>
                </td>
              </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>`,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0)}catch(s){showToast(s.message,"error")}}window.editarLiquidacionIndividual=async e=>{try{const o=await pb.get("payroll_lines",e),a=await pb.listAll("payroll_periods"),s=await pb.listAll("third_parties",{filter:'type="EMPLEADO" && active=true',sort:"name"});closeModal(),Na(a,s,o)}catch(o){showToast(o.message,"error")}};async function Qo(e){var o,a,s,r;try{const t=await pb.get("payroll_lines",e,{expand:"period_id,employee_id"}),i=St(t),d=Lt(t),l=n((Number(i.arl_rate||st[1])||st[1])*100),b=ht(t),h=Vt(t).conceptAmounts,w=ut(t),y=vt(t),f=(t.employer_health||0)+(t.employer_pension||0)+(t.employer_arl||0)+(t.sena||0)+(t.icbf||0)+(t.caja_comp||0),A=_t(t,"cesantias"),x=_t(t,"intereses_ces"),p=_t(t,"prima"),T=n(t.vacaciones||0),g=n(A+x+p+T),N=t.days_worked!==void 0&&t.days_worked!==null&&!isNaN(Number(t.days_worked))?Number(t.days_worked):30,v=Number(i.transport_days!==void 0&&i.transport_days!==null&&!isNaN(Number(i.transport_days))?i.transport_days:N),I=(D,S,O=!1)=>`<div class="flex justify-between py-1 border-b" style="border-color:#F3F4F6">
        <span style="color:#6B7280">${D}</span>
        <span class="${O?"font-bold":"font-medium"}">${typeof S=="number"?fmt(S):S}</span>
      </div>`,L=b.hasBreakdown?b.breakdown.map(D=>I(`${D.label} (${D.hours} h)`,D.amount||0)).join(""):I("Horas extra / recargos",t.overtime||0),k=ct.filter(D=>(h[D]||0)>0).map(D=>{var S;return I(((S=rt[D])==null?void 0:S.label)||D,h[D]||0)}).join(""),m=pt.filter(D=>(h[D]||0)>0).map(D=>{var S;return I(((S=rt[D])==null?void 0:S.label)||D,h[D]||0)}).join("");openModal(`Detalle Liquidación — ${esc(((a=(o=t.expand)==null?void 0:o.employee_id)==null?void 0:a.name)||"")}`,`<div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
        <div>
          <p class="font-semibold mb-2" style="color:#0D2137">Devengos</p>
           ${I("Salario base (30 días)",t.salary_base||0)}
           ${I("Días trabajados ordinarios",String(N))}
           ${(s=i.payroll_meta)!=null&&s.dias_vacaciones||h.dias_vacaciones?I("Días de vacaciones",String(((r=i.payroll_meta)==null?void 0:r.dias_vacaciones)||h.dias_vacaciones)):""}
           ${I("Salario proporcional ordinario",(t.salary_base||0)/30*N)}
          ${L}
          ${I("Días auxilio transporte",String(v))}
          ${I("Aux. transporte",t.transport_allowance||0)}
          ${k}
          ${I("TOTAL DEVENGADO",w,!0)}
        </div>
        <div>
          <p class="font-semibold mb-2" style="color:#0D2137">Deducciones Trabajador</p>
          ${I("Salud (4%)",t.deduction_health||0)}
           ${I("Pensión (4%)",t.deduction_pension||0)}
          ${I("Fondo solidaridad",d.solidarity||0)}
          ${I("Retención en la fuente",d.withholding||0)}
          ${I("Otras deducciones",t.deduction_other||0)}
          ${m}
          ${I("TOTAL DEDUCCIONES",y,!0)}
          <p class="font-bold mt-3 py-2 px-3 rounded-lg text-base" style="background:#F0FFF4;color:#15803D">Neto a pagar: ${fmt(n(w-y))}</p>
        </div>
        <div>
          <p class="font-semibold mb-2" style="color:#0D2137">Aportes Empleador</p>
          ${I("Salud (8.5%)",t.employer_health||0)}
           ${I("Pensión (12%)",t.employer_pension||0)}
          ${I(`ARL (${l}%)`,t.employer_arl||0)}
          ${I("SENA (2%)",t.sena||0)}
          ${I("ICBF (3%)",t.icbf||0)}
           ${I("Caja de Compensación (4%)",t.caja_comp||0)}
          ${I("TOTAL PARAFISCALES",f,!0)}
        </div>
        <div>
          <p class="font-semibold mb-2" style="color:#0D2137">Provisiones (Causadas)</p>
           ${I("Cesantías (8.33%)",A)}
           ${I("Intereses cesantías (12%)",x)}
          ${I("Prima de servicios (8.33%)",p)}
          ${I("Vacaciones (4.17%)",T)}
          ${I("TOTAL PROVISIONES",g,!0)}
        </div>
      </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
       <button class="btn btn-primary" onclick="printPayrollSlip('${e}')"><i class="fas fa-print mr-1"></i>Imprimir volante</button>`,!0)}catch(t){showToast(t.message,"error")}}async function Zo(e){var o,a,s,r;try{const t=await pb.get("payroll_lines",e,{expand:"period_id,employee_id"}),i=St(t),d=Lt(t),l=n((Number(i.arl_rate||st[1])||st[1])*100),b=ht(t),h=Vt(t).conceptAmounts,w=ut(t),y=vt(t),f=t.days_worked!==void 0&&t.days_worked!==null&&!isNaN(Number(t.days_worked))?Number(t.days_worked):30,A=Number(i.transport_days!==void 0&&i.transport_days!==null&&!isNaN(Number(i.transport_days))?i.transport_days:f),[x,p,T,g]=await Promise.all([API.getSetting("company_name").catch(()=>""),API.getSetting("company_nit").catch(()=>""),API.getSetting("company_address").catch(()=>""),Ye().catch(()=>({config:null}))]);let N=(o=t.expand)==null?void 0:o.employee_id;!N&&t.employee_id&&(N=await pb.get("third_parties",t.employee_id).catch(()=>null)),N=N||{};const v=(g==null?void 0:g.config)||null,I=v&&t.employee_id?Ue(v,t.employee_id):null,L=((I==null?void 0:I.start_date)||N.date_hired||N.hire_date||N.fecha_ingreso||"").trim(),k=((I==null?void 0:I.end_date)||"").trim(),m=(I==null?void 0:I.contract_type)||"INDEFINIDO",D={INDEFINIDO:"Término Indefinido",TERMINADO_FIJO:"Término Fijo",OBRA_LABOR:"Obra o Labor",APRENDIZAJE:"Aprendizaje",PRACTICA:"Práctica"}[m]||m,S=N.notes||N.cargo||N.position||"",O=(I==null?void 0:I.position)||S||"Colaborador",C=(N.first_name||"").trim(),R=(N.last_name||"").trim(),B=(N.name||N.commercial_name||"").trim(),j=C&&R?`${C} ${R}`:B||C||R||"Colaborador",q=N.doc_number||"",J=N.doc_type||"CC",G=((a=t.expand)==null?void 0:a.period_id)||{},re=(G==null?void 0:G.name)||"",ne=(G==null?void 0:G.date_from)||"",ce=(G==null?void 0:G.date_to)||"",K=(G==null?void 0:G.status)||"draft",c="LQD-"+(t.id||"").toUpperCase();let E="";const z=G==null?void 0:G.tx_id;if(z){const ee=Array.isArray(z)?z:[z];if(ee.length===1){const se=await pb.get("transactions",ee[0]).catch(()=>null);se!=null&&se.number&&(E=se.number)}else if(ee.length>1){const se=await pb.listAll("transactions",{filter:`third_party_id="${pb.escapeFilterValue(t.employee_id)}" && (${ee.map(le=>`id="${pb.escapeFilterValue(le)}"`).join(" || ")})`}).catch(()=>[]);if(se.length>0&&se[0].number)E=se[0].number;else{const le=await pb.get("transactions",ee[0]).catch(()=>null);le!=null&&le.number&&(E=le.number)}}}const P=ee=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(Number(ee)||0),F=(ee,se,le=!1)=>`<tr>
         <td style="padding:3px 8px;color:#374151;${le?"font-weight:700;":""}">${ee}</td>
         <td style="padding:3px 8px;text-align:right;${le?"font-weight:700;":""}">${typeof se=="number"?P(se):se}</td>
       </tr>`,V=b.hasBreakdown?b.breakdown.filter(ee=>ee.hours>0).map(ee=>F(`${ee.label} (${ee.hours} h)`,ee.amount)).join(""):t.overtime?F("Horas extra / recargos",t.overtime||0):"",X=ct.filter(ee=>(h[ee]||0)>0).map(ee=>{var se;return F(((se=rt[ee])==null?void 0:se.label)||ee,h[ee])}).join(""),Z=pt.filter(ee=>(h[ee]||0)>0).map(ee=>{var se;return F(((se=rt[ee])==null?void 0:se.label)||ee,h[ee])}).join(""),Y=K==="paid"?"Pagada":K==="approved"?"Causada / Aprobada":"Borrador",H=K==="paid"?"#059669":K==="approved"?"#2563EB":"#D97706",ae=`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Volante de Nómina — ${j} (${c})</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #111827; background: #fff; }
    .page { width: 210mm; margin: 0 auto; padding: 12mm 14mm; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0D2137; padding-bottom: 10px; margin-bottom: 12px; }
    .company-name { font-size: 16px; font-weight: 700; color: #0D2137; }
    .company-sub { font-size: 11px; color: #6B7280; margin-top: 2px; }
    .slip-title { font-size: 14px; font-weight: 700; color: #7C3AED; text-align: right; }
    .slip-period { font-size: 11px; color: #6B7280; text-align: right; margin-top: 2px; }
    .slip-doc-info { font-size: 11px; text-align: right; margin-top: 4px; font-weight: 700; }
    .emp-card { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 8px 12px; margin-bottom: 14px; display: flex; gap: 24px; flex-wrap: wrap; }
    .emp-field label { font-size: 10px; color: #6B7280; display: block; text-transform: uppercase; font-weight: 600; }
    .emp-field span { font-size: 12px; font-weight: 600; color: #0D2137; }
    .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
    .section { border: 1px solid #E5E7EB; border-radius: 6px; overflow: hidden; }
    .section-title { background: #F1F5F9; font-weight: 700; font-size: 11px; color: #0D2137; padding: 5px 8px; letter-spacing: .4px; text-transform: uppercase; }
    table { width: 100%; border-collapse: collapse; }
    tr:nth-child(even) td { background: #FAFAFA; }
    .neto-bar { background: #ECFDF5; border: 2px solid #6EE7B7; border-radius: 6px; text-align: center; padding: 10px; margin-bottom: 16px; }
    .neto-bar .n-label { font-size: 11px; color: #065F46; }
    .neto-bar .n-value { font-size: 22px; font-weight: 800; color: #059669; }
    .employer-grid { display: grid; grid-template-columns: 1fr 1fr; }
    .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 24px; }
    .sig-line { border-top: 1px solid #374151; padding-top: 4px; margin-top: 40px; text-align: center; font-size: 10px; color: #6B7280; }
    .audit-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; font-size: 9px; color: #9CA3AF; border-top: 1px dashed #E5E7EB; padding-top: 6px; }
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .page { padding: 8mm 10mm; }
    }
  </style>
</head>
<body>
<div class="page">
  <div class="header">
    <div>
      <div class="company-name">${x||"Empresa"}</div>
      ${p?`<div class="company-sub">NIT: ${p}</div>`:""}
      ${T?`<div class="company-sub">${T}</div>`:""}
    </div>
    <div>
      <div class="slip-title">VOLANTE DE PAGO DE NÓMINA</div>
      <div class="slip-period">${re}${ne?" &nbsp;·&nbsp; Del "+ne:""}${ce?" al "+ce:""}</div>
      <div class="slip-doc-info">
        <span style="color:#7C3AED">Liquidación: ${c}</span>
        ${E?`<span style="margin-left:8px;padding:2px 6px;background:#EFF6FF;color:#1D4ED8;border-radius:4px;border:1px solid #BFDBFE">Comprobante: ${E}</span>`:'<span style="margin-left:8px;color:#9CA3AF;font-weight:normal">(Sin causar)</span>'}
      </div>
    </div>
  </div>

  <div class="emp-card">
    <div class="emp-field"><label>Empleado</label><span>${j}</span></div>
    <div class="emp-field"><label>Identificación</label><span>${J} ${q||"—"}</span></div>
    <div class="emp-field"><label>Cargo / Puesto</label><span>${O}</span></div>
    <div class="emp-field"><label>Tipo Contrato</label><span>${D}</span></div>
    <div class="emp-field"><label>Inicio Contrato</label><span>${L||"—"}</span></div>
    ${k?`<div class="emp-field"><label>Fin Contrato</label><span>${k}</span></div>`:""}
    <div class="emp-field"><label>Días trabajados</label><span>${f}</span></div>
    ${(s=i.payroll_meta)!=null&&s.dias_vacaciones||h.dias_vacaciones?`<div class="emp-field"><label>Días vacaciones</label><span>${((r=i.payroll_meta)==null?void 0:r.dias_vacaciones)||h.dias_vacaciones}</span></div>`:""}
    <div class="emp-field"><label>Días aux. transporte</label><span>${A}</span></div>
    <div class="emp-field"><label>Estado</label><span style="color:${H};text-transform:uppercase">${Y}</span></div>
  </div>

  <div class="cols">
    <div class="section">
      <div class="section-title">Devengado</div>
      <table>
        ${F("Salario base (mensual)",t.salary_base||0)}
        ${F("Salario proporcional ordinario",(t.salary_base||0)/30*f)}
        ${V}
        ${F("Auxilio de transporte",t.transport_allowance||0)}
        ${X}
        ${F("TOTAL DEVENGADO",w,!0)}
      </table>
    </div>
    <div class="section">
      <div class="section-title">Deducciones trabajador</div>
      <table>
        ${F("Salud trabajador (4%)",t.deduction_health||0)}
        ${F("Pensión trabajador (4%)",t.deduction_pension||0)}
        ${d.solidarity>0?F("Fondo de solidaridad pensional",d.solidarity):""}
        ${d.withholding>0?F("Retención en la fuente",d.withholding):""}
        ${(t.deduction_other||0)>0?F("Otras deducciones",t.deduction_other):""}
        ${Z}
        ${F("TOTAL DEDUCCIONES",y,!0)}
      </table>
    </div>
  </div>

  <div class="neto-bar">
    <div class="n-label">NETO A PAGAR</div>
    <div class="n-value">${P(n(w-y))}</div>
  </div>

  <div class="section" style="margin-bottom:14px">
    <div class="section-title">Aportes empleador y provisiones (referencia — no afectan el neto)</div>
    <div class="employer-grid">
      <table>
        ${F("Salud empleador (8.5%)",t.employer_health||0)}
        ${F("Pensión empleador (12%)",t.employer_pension||0)}
        ${F("ARL ("+l+"%)",t.employer_arl||0)}
        ${F("Caja de Compensación (4%)",t.caja_comp||0)}
        ${F("SENA (2%)",t.sena||0)}
        ${F("ICBF (3%)",t.icbf||0)}
      </table>
      <table>
        ${F("Cesantías (8.33%)",t.cesantias||0)}
        ${F("Intereses cesantías (12%)",t.intereses_ces||0)}
        ${F("Prima de servicios (8.33%)",t.prima||0)}
        ${F("Vacaciones causadas (4.17%)",t.vacaciones||0)}
      </table>
    </div>
  </div>

  <div class="signatures">
    <div><div class="sig-line">Firma empleador / Representante legal</div></div>
    <div><div class="sig-line">Firma empleado — ${j}</div></div>
  </div>

  <div class="audit-footer">
    <div>Documento soporte de liquidación de nómina para fines de control interno y auditoría contable.</div>
    <div>Expedición: ${new Date().toLocaleDateString("es-CO")} ${new Date().toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"})}</div>
  </div>
</div>
<script>window.onload = function () { window.print(); };<\/script>
</body>
</html>`,M=window.open("","_blank","width=900,height=720");if(!M){showToast("El navegador bloqueó la ventana emergente. Permite popups para esta página.","warning");return}M.document.write(ae),M.document.close()}catch(t){showToast(t.message||"No se pudo generar el volante","error")}}async function Ko(e){var o,a,s,r,t,i;try{const d=await pb.get("payroll_periods",e).catch(()=>({})),l=await pb.listAll("payroll_lines",{filter:`period_id="${e}"`,expand:"period_id,employee_id",sort:"id"});if(!l.length)return showToast("Este período no tiene liquidaciones registradas para generar desprendibles.","warning");l.sort((m,D)=>{var C,R,B,j;const S=String(((R=(C=m.expand)==null?void 0:C.employee_id)==null?void 0:R.name)||"").toLowerCase(),O=String(((j=(B=D.expand)==null?void 0:B.employee_id)==null?void 0:j.name)||"").toLowerCase();return S.localeCompare(O)});const[b,_,h,w]=await Promise.all([API.getSetting("company_name").catch(()=>""),API.getSetting("company_nit").catch(()=>""),API.getSetting("company_address").catch(()=>""),Ye().catch(()=>({config:null}))]),y=(w==null?void 0:w.config)||null,f=(d==null?void 0:d.tx_id)||((s=(a=(o=l[0])==null?void 0:o.expand)==null?void 0:a.period_id)==null?void 0:s.tx_id),A=new Map;let x="";if(f){const m=Array.isArray(f)?f:[f];m.length>0&&(await pb.listAll("transactions",{filter:m.map(S=>`id="${pb.escapeFilterValue(S)}"`).join(" || ")}).catch(()=>[])).forEach(S=>{S.third_party_id&&A.set(S.third_party_id,S.number||""),!x&&S.number&&(x=S.number)})}const p=m=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(Number(m)||0),T=(m,D,S=!1)=>`<tr>
         <td style="padding:3px 8px;color:#374151;${S?"font-weight:700;":""}">${m}</td>
         <td style="padding:3px 8px;text-align:right;${S?"font-weight:700;":""}">${typeof D=="number"?p(D):D}</td>
       </tr>`,g=(d==null?void 0:d.status)||((i=(t=(r=l[0])==null?void 0:r.expand)==null?void 0:t.period_id)==null?void 0:i.status)||"draft",N=g==="paid"?"Pagada":g==="approved"?"Causada / Aprobada":"Borrador",v=g==="paid"?"#059669":g==="approved"?"#2563EB":"#D97706",L=`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Desprendibles Consolidados de Nómina</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #111827; background: #fff; }
    .page { width: 210mm; margin: 0 auto; padding: 12mm 14mm; min-height: 270mm; position: relative; }
    .page-break { page-break-after: always; break-after: page; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0D2137; padding-bottom: 10px; margin-bottom: 12px; }
    .company-name { font-size: 16px; font-weight: 700; color: #0D2137; }
    .company-sub { font-size: 11px; color: #6B7280; margin-top: 2px; }
    .slip-title { font-size: 14px; font-weight: 700; color: #7C3AED; text-align: right; }
    .slip-period { font-size: 11px; color: #6B7280; text-align: right; margin-top: 2px; }
    .slip-doc-info { font-size: 11px; text-align: right; margin-top: 4px; font-weight: 700; }
    .emp-card { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 8px 12px; margin-bottom: 14px; display: flex; gap: 24px; flex-wrap: wrap; }
    .emp-field label { font-size: 10px; color: #6B7280; display: block; text-transform: uppercase; font-weight: 600; }
    .emp-field span { font-size: 12px; font-weight: 600; color: #0D2137; }
    .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
    .section { border: 1px solid #E5E7EB; border-radius: 6px; overflow: hidden; }
    .section-title { background: #F1F5F9; font-weight: 700; font-size: 11px; color: #0D2137; padding: 5px 8px; letter-spacing: .4px; text-transform: uppercase; }
    table { width: 100%; border-collapse: collapse; }
    tr:nth-child(even) td { background: #FAFAFA; }
    .neto-bar { background: #ECFDF5; border: 2px solid #6EE7B7; border-radius: 6px; text-align: center; padding: 10px; margin-bottom: 16px; }
    .neto-bar .n-label { font-size: 11px; color: #065F46; }
    .neto-bar .n-value { font-size: 22px; font-weight: 800; color: #059669; }
    .employer-grid { display: grid; grid-template-columns: 1fr 1fr; }
    .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 24px; }
    .sig-line { border-top: 1px solid #374151; padding-top: 4px; margin-top: 40px; text-align: center; font-size: 10px; color: #6B7280; }
    .audit-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; font-size: 9px; color: #9CA3AF; border-top: 1px dashed #E5E7EB; padding-top: 6px; }
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .page { padding: 8mm 10mm; }
    }
  </style>
</head>
<body>
${l.map((m,D)=>{var u,Q,te,me,W,_e,fe,ye,U,de,xe,Ee,ke,Oe,Pe,Be,oe,ze,Se,Ie,Le,Je;const S=St(m),O=Lt(m),C=n((Number(S.arl_rate||st[1])||st[1])*100),R=ht(m),j=Vt(m).conceptAmounts,q=ut(m),J=vt(m),G=m.days_worked!==void 0&&m.days_worked!==null&&!isNaN(Number(m.days_worked))?Number(m.days_worked):30,re=Number(S.transport_days!==void 0&&S.transport_days!==null&&!isNaN(Number(S.transport_days))?S.transport_days:G),ne=((Q=(u=m.expand)==null?void 0:u.employee_id)==null?void 0:Q.name)||"Empleado sin nombre",ce=((me=(te=m.expand)==null?void 0:te.employee_id)==null?void 0:me.doc_number)||"",K=((_e=(W=m.expand)==null?void 0:W.employee_id)==null?void 0:_e.doc_type)||"CC",c=((ye=(fe=m.expand)==null?void 0:fe.employee_id)==null?void 0:ye.notes)||"",E=y&&m.employee_id?Ue(y,m.employee_id):null,z=((E==null?void 0:E.start_date)||((de=(U=m.expand)==null?void 0:U.employee_id)==null?void 0:de.date_hired)||((Ee=(xe=m.expand)==null?void 0:xe.employee_id)==null?void 0:Ee.hire_date)||((Oe=(ke=m.expand)==null?void 0:ke.employee_id)==null?void 0:Oe.fecha_ingreso)||"").trim(),P=((E==null?void 0:E.end_date)||"").trim(),F=(E==null?void 0:E.contract_type)||"INDEFINIDO",V={INDEFINIDO:"Término Indefinido",TERMINADO_FIJO:"Término Fijo",OBRA_LABOR:"Obra o Labor",APRENDIZAJE:"Aprendizaje",PRACTICA:"Práctica"}[F]||F,X=(E==null?void 0:E.position)||c||"Colaborador",Z=((Be=(Pe=m.expand)==null?void 0:Pe.period_id)==null?void 0:Be.name)||(d==null?void 0:d.name)||"",Y=((ze=(oe=m.expand)==null?void 0:oe.period_id)==null?void 0:ze.date_from)||(d==null?void 0:d.date_from)||"",H=((Ie=(Se=m.expand)==null?void 0:Se.period_id)==null?void 0:Ie.date_to)||(d==null?void 0:d.date_to)||"",ae="LQD-"+(m.id||"").toUpperCase(),M=A.get(m.employee_id)||x||"",ee=R.hasBreakdown?R.breakdown.filter(Ae=>Ae.hours>0).map(Ae=>T(`${Ae.label} (${Ae.hours} h)`,Ae.amount)).join(""):m.overtime?T("Horas extra / recargos",m.overtime||0):"",se=ct.filter(Ae=>(j[Ae]||0)>0).map(Ae=>{var Fe;return T(((Fe=rt[Ae])==null?void 0:Fe.label)||Ae,j[Ae])}).join(""),le=pt.filter(Ae=>(j[Ae]||0)>0).map(Ae=>{var Fe;return T(((Fe=rt[Ae])==null?void 0:Fe.label)||Ae,j[Ae])}).join("");return`
        <div class="page ${D<l.length-1?"page-break":""}">
          <div class="header">
            <div>
              <div class="company-name">${b||"Empresa"}</div>
              ${_?`<div class="company-sub">NIT: ${_}</div>`:""}
              ${h?`<div class="company-sub">${h}</div>`:""}
            </div>
            <div>
              <div class="slip-title">VOLANTE DE PAGO DE NÓMINA</div>
              <div class="slip-period">${Z}${Y?" &nbsp;·&nbsp; Del "+Y:""}${H?" al "+H:""}</div>
              <div class="slip-doc-info">
                <span style="color:#7C3AED">Liquidación: ${ae}</span>
                ${M?`<span style="margin-left:8px;padding:2px 6px;background:#EFF6FF;color:#1D4ED8;border-radius:4px;border:1px solid #BFDBFE">Comprobante: ${M}</span>`:'<span style="margin-left:8px;color:#9CA3AF;font-weight:normal">(Sin causar)</span>'}
              </div>
            </div>
          </div>

          <div class="emp-card">
            <div class="emp-field"><label>Empleado</label><span>${ne}</span></div>
            <div class="emp-field"><label>Identificación</label><span>${K} ${ce||"—"}</span></div>
            <div class="emp-field"><label>Cargo / Puesto</label><span>${X}</span></div>
            <div class="emp-field"><label>Tipo de Contrato</label><span>${V}</span></div>
            <div class="emp-field"><label>Inicio Contrato</label><span>${z||"—"}</span></div>
            ${P?`<div class="emp-field"><label>Fin Contrato</label><span>${P}</span></div>`:""}
            <div class="emp-field"><label>Días trabajados</label><span>${G}</span></div>
            ${(Le=S.payroll_meta)!=null&&Le.dias_vacaciones||j.dias_vacaciones?`<div class="emp-field"><label>Días vacaciones</label><span>${((Je=S.payroll_meta)==null?void 0:Je.dias_vacaciones)||j.dias_vacaciones}</span></div>`:""}
            <div class="emp-field"><label>Días aux. transporte</label><span>${re}</span></div>
            <div class="emp-field"><label>Estado</label><span style="color:${v};text-transform:uppercase">${N}</span></div>
          </div>

          <div class="cols">
            <div class="section">
              <div class="section-title">Devengado</div>
              <table>
                ${T("Salario base (mensual)",m.salary_base||0)}
                ${T("Salario proporcional ordinario",(m.salary_base||0)/30*G)}
                ${ee}
                ${T("Auxilio de transporte",m.transport_allowance||0)}
                ${se}
                ${T("TOTAL DEVENGADO",q,!0)}
              </table>
            </div>
            <div class="section">
              <div class="section-title">Deducciones trabajador</div>
              <table>
                ${T("Salud trabajador (4%)",m.deduction_health||0)}
                ${T("Pensión trabajador (4%)",m.deduction_pension||0)}
                ${O.solidarity>0?T("Fondo de solidaridad pensional",O.solidarity):""}
                ${O.withholding>0?T("Retención en la fuente",O.withholding):""}
                ${(m.deduction_other||0)>0?T("Otras deducciones",m.deduction_other):""}
                ${le}
                ${T("TOTAL DEDUCCIONES",J,!0)}
              </table>
            </div>
          </div>

          <div class="neto-bar">
            <div class="n-label">NETO A PAGAR</div>
            <div class="n-value">${p(n(q-J))}</div>
          </div>

          <div class="section" style="margin-bottom:14px">
            <div class="section-title">Aportes empleador y provisiones (referencia — no afectan el neto)</div>
            <div class="employer-grid">
              <table>
                ${T("Salud empleador (8.5%)",m.employer_health||0)}
                ${T("Pensión empleador (12%)",m.employer_pension||0)}
                ${T("ARL ("+C+"%)",m.employer_arl||0)}
                ${T("Caja de Compensación (4%)",m.caja_comp||0)}
                ${T("SENA (2%)",m.sena||0)}
                ${T("ICBF (3%)",m.icbf||0)}
              </table>
              <table>
                ${T("Cesantías (8.33%)",m.cesantias||0)}
                ${T("Intereses cesantías (12%)",m.intereses_ces||0)}
                ${T("Prima de servicios (8.33%)",m.prima||0)}
                ${T("Vacaciones causadas (4.17%)",m.vacaciones||0)}
              </table>
            </div>
          </div>

          <div class="signatures">
            <div><div class="sig-line">Firma empleador / Representante legal</div></div>
            <div><div class="sig-line">Firma empleado — ${ne}</div></div>
          </div>

          <div class="audit-footer">
            <div>Documento soporte de liquidación de nómina para fines de control interno y auditoría contable.</div>
            <div>Expedición: ${new Date().toLocaleDateString("es-CO")} ${new Date().toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"})}</div>
          </div>
        </div>
      `}).join("")}
<script>window.onload = function () { window.print(); };<\/script>
</body>
</html>`,k=window.open("","_blank","width=950,height=750,scrollbars=yes");if(!k){showToast("El navegador bloqueó la ventana emergente. Permite popups para esta página.","warning");return}k.document.write(L),k.document.close()}catch(d){showToast(d.message||"Error al generar los desprendibles consolidados","error")}}async function es(e){var o,a,s,r,t,i,d,l,b;try{const _=await pb.get("payroll_periods",e).catch(()=>null),h=await pb.listAll("payroll_lines",{filter:`period_id="${e}"`,expand:"period_id,employee_id",sort:"id"});if(!h.length)return showToast("Este período no tiene liquidaciones registradas para generar la lista de pago.","warning");h.sort((Y,H)=>{var ee,se,le,u;const ae=String(((se=(ee=Y.expand)==null?void 0:ee.employee_id)==null?void 0:se.name)||"").toLowerCase(),M=String(((u=(le=H.expand)==null?void 0:le.employee_id)==null?void 0:u.name)||"").toLowerCase();return ae.localeCompare(M)});const[w,y,f,A]=await Promise.all([API.getSetting("company_name").catch(()=>""),API.getSetting("company_nit").catch(()=>""),API.getSetting("company_address").catch(()=>""),Ye().catch(()=>({config:null}))]),x=(A==null?void 0:A.config)||null,p=(_==null?void 0:_.name)||((s=(a=(o=h[0])==null?void 0:o.expand)==null?void 0:a.period_id)==null?void 0:s.name)||"Período",T=(_==null?void 0:_.date_from)||((i=(t=(r=h[0])==null?void 0:r.expand)==null?void 0:t.period_id)==null?void 0:i.date_from)||"",g=(_==null?void 0:_.date_to)||((b=(l=(d=h[0])==null?void 0:d.expand)==null?void 0:l.period_id)==null?void 0:b.date_to)||"",N={draft:"Borrador",approved:"Aprobada",paid:"Pagada"}[(_==null?void 0:_.status)||"draft"]||"Borrador",v=Y=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(Number(Y)||0);let I=0,L=0,k=0,m=0,D=0,S=0,O=0,C=0,R=0,B=0,j=0,q=0,J=0,G=0,re=0,ne=0,ce=0,K=0,c=0,E=0,z=0;const P=h.map((Y,H)=>{var Q,te,me,W,_e,fe;const ae=ut(Y),M=vt(Y),ee=Lt(Y);I+=Y.salary_base||0,L+=ae,k+=M,m+=Y.net_pay||0,D+=Y.deduction_health||0,S+=Y.deduction_pension||0,O+=ee.solidarity,C+=ee.withholding,R+=Y.deduction_other||0,B+=Y.transport_allowance||0,j+=Y.overtime||0,q+=Y.employer_health||0,J+=Y.employer_pension||0,G+=Y.employer_arl||0,re+=Y.sena||0,ne+=Y.icbf||0,ce+=Y.caja_comp||0,K+=Y.cesantias||0,c+=Y.intereses_ces||0,E+=Y.prima||0,z+=Y.vacaciones||0;const se=((te=(Q=Y.expand)==null?void 0:Q.employee_id)==null?void 0:te.name)||"Empleado sin nombre",le=((W=(me=Y.expand)==null?void 0:me.employee_id)==null?void 0:W.doc_type)||"CC",u=((fe=(_e=Y.expand)==null?void 0:_e.employee_id)==null?void 0:fe.doc_number)||"—";return`
        <tr>
          <td style="text-align:center;">${H+1}</td>
          <td style="font-weight:600;color:#0D2137;">${se}</td>
          <td>${le} ${u}</td>
          <td style="text-align:center;">${Y.days_worked!==void 0&&Y.days_worked!==null&&!isNaN(Number(Y.days_worked))?Y.days_worked:30}</td>
          <td style="text-align:right;">${v(Y.salary_base||0)}</td>
          <td style="text-align:right;">${v(ae)}</td>
          <td style="text-align:right;">${v(M)}</td>
          <td style="text-align:right;font-weight:700;color:#059669;background:#ECFDF5;">${v(Y.net_pay||0)}</td>
          <td style="border-bottom: 1px dashed #94A3B8;"></td>
        </tr>
      `}).join(""),F=q+J+G+re+ne+ce,V=K+c+E+z,X=`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Lista de Pago y Consolidado de Nómina — ${p}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 11px; color: #1E293B; background: #fff; }
    .page { width: 279mm; margin: 0 auto; padding: 12mm 12mm; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0D2137; padding-bottom: 10px; margin-bottom: 14px; }
    .company-title { font-size: 18px; font-weight: 800; color: #0D2137; }
    .company-sub { font-size: 11px; color: #64748B; margin-top: 2px; }
    .doc-title { font-size: 15px; font-weight: 800; color: #1E3A8A; text-align: right; letter-spacing: .5px; }
    .doc-meta { font-size: 11px; color: #64748B; text-align: right; margin-top: 3px; }

    .kpi-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-bottom: 16px; }
    .kpi-card { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 8px; text-align: center; }
    .kpi-label { font-size: 10px; color: #64748B; font-weight: 600; text-transform: uppercase; }
    .kpi-val { font-size: 13px; font-weight: 800; color: #0F172A; margin-top: 2px; }
    .kpi-highlight { background: #ECFDF5; border-color: #A7F3D0; }
    .kpi-highlight .kpi-val { color: #047857; font-size: 15px; }

    table.report-table { width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 10px; }
    table.report-table th { background: #0D2137; color: #fff; padding: 6px 8px; text-align: left; font-weight: 700; }
    table.report-table td { padding: 6px 8px; border-bottom: 1px solid #E2E8F0; }
    table.report-table tr:nth-child(even) td { background: #F8FAFC; }
    table.report-table tfoot td { background: #F1F5F9; font-weight: 800; border-top: 2px solid #0D2137; border-bottom: 2px solid #0D2137; font-size: 11px; }

    .summary-cols { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom: 20px; }
    .summary-box { border: 1px solid #CBD5E1; border-radius: 6px; overflow: hidden; }
    .summary-box-title { background: #E2E8F0; font-weight: 700; font-size: 10px; color: #0F172A; padding: 5px 8px; text-transform: uppercase; letter-spacing: .3px; }
    .summary-table { width: 100%; border-collapse: collapse; font-size: 10px; }
    .summary-table td { padding: 4px 8px; border-bottom: 1px solid #F1F5F9; }
    .summary-table td:last-child { text-align: right; font-weight: 600; }
    .summary-table tr.total-row td { background: #F1F5F9; font-weight: 800; border-top: 1px solid #CBD5E1; }

    .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; margin-top: 36px; page-break-inside: avoid; }
    .sig-block { border-top: 1px solid #334155; padding-top: 4px; text-align: center; font-size: 10px; color: #475569; }

    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      @page { size: landscape; margin: 8mm; }
      .page { width: 100%; padding: 0; }
    }
  </style>
</head>
<body>
<div class="page">
  <div class="header">
    <div>
      <div class="company-title">${w||"Empresa"}</div>
      ${y?`<div class="company-sub">NIT: ${y}</div>`:""}
      ${f?`<div class="company-sub">${f}</div>`:""}
    </div>
    <div>
      <div class="doc-title">LISTA DE PAGO Y CONSOLIDADO DE NÓMINA</div>
      <div class="doc-meta"><strong>Período:</strong> ${p} &nbsp;|&nbsp; <strong>Fechas:</strong> ${T} a ${g} &nbsp;|&nbsp; <strong>Estado:</strong> ${N}</div>
    </div>
  </div>

  <div class="kpi-grid">
    <div class="kpi-card"><div class="kpi-label">Empleados</div><div class="kpi-val">${h.length}</div></div>
    <div class="kpi-card"><div class="kpi-label">Total Devengado</div><div class="kpi-val" style="color:#1E40AF;">${v(L)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Total Deducciones</div><div class="kpi-val" style="color:#991B1B;">${v(k)}</div></div>
    <div class="kpi-card kpi-highlight"><div class="kpi-label">Neto a Pagar</div><div class="kpi-val">${v(m)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Parafiscales Patronales</div><div class="kpi-val" style="color:#C46516;">${v(F)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Provisiones Ley</div><div class="kpi-val" style="color:#6B21A8;">${v(V)}</div></div>
  </div>

  <table class="report-table">
    <thead>
      <tr>
        <th style="width:30px;text-align:center;">#</th>
        <th>Empleado</th>
        <th>Documento</th>
        <th style="width:60px;text-align:center;">Días</th>
        <th style="text-align:right;">Sueldo Base</th>
        <th style="text-align:right;">Devengados</th>
        <th style="text-align:right;">Deducciones</th>
        <th style="text-align:right;">Neto a Pagar</th>
        <th style="width:180px;">Firma / Confirmación Pago</th>
      </tr>
    </thead>
    <tbody>
      ${P}
    </tbody>
    <tfoot>
      <tr>
        <td colspan="4" style="text-align:right;">TOTALES GENERALES:</td>
        <td style="text-align:right;">${v(I)}</td>
        <td style="text-align:right;color:#1E40AF;">${v(L)}</td>
        <td style="text-align:right;color:#991B1B;">${v(k)}</td>
        <td style="text-align:right;color:#047857;font-size:12px;">${v(m)}</td>
        <td></td>
      </tr>
    </tfoot>
  </table>

  <div class="summary-cols">
    <div class="summary-box">
      <div class="summary-box-title">Devengados y Deducciones Empleados</div>
      <table class="summary-table">
        <tr><td>Auxilio de Transporte Total</td><td>${v(B)}</td></tr>
        <tr><td>Horas Extra / Recargos Total</td><td>${v(j)}</td></tr>
        <tr><td>Salud Empleados (4%)</td><td>${v(D)}</td></tr>
        <tr><td>Pensión Empleados (4%)</td><td>${v(S)}</td></tr>
        ${O>0?`<tr><td>Fondo de Solidaridad</td><td>${v(O)}</td></tr>`:""}
        ${C>0?`<tr><td>Retención en la Fuente</td><td>${v(C)}</td></tr>`:""}
        ${R>0?`<tr><td>Otras Deducciones Total</td><td>${v(R)}</td></tr>`:""}
        <tr class="total-row"><td>TOTAL NETO PAGO</td><td>${v(m)}</td></tr>
      </table>
    </div>

    <div class="summary-box">
      <div class="summary-box-title">Aportes Patronales (Seg. Social / Parafiscales)</div>
      <table class="summary-table">
        <tr><td>Salud Empleador (8.5%)</td><td>${v(q)}</td></tr>
        <tr><td>Pensión Empleador (12%)</td><td>${v(J)}</td></tr>
        <tr><td>ARL Patronal</td><td>${v(G)}</td></tr>
        <tr><td>Caja de Compensación (4%)</td><td>${v(ce)}</td></tr>
        <tr><td>SENA (2%)</td><td>${v(re)}</td></tr>
        <tr><td>ICBF (3%)</td><td>${v(ne)}</td></tr>
        <tr class="total-row"><td>TOTAL APORTES PATRONALES</td><td>${v(F)}</td></tr>
      </table>
    </div>

    <div class="summary-box">
      <div class="summary-box-title">Provisiones Prestaciones Sociales</div>
      <table class="summary-table">
        <tr><td>Cesantías (8.33%)</td><td>${v(K)}</td></tr>
        <tr><td>Intereses Cesantías (12% s/ces)</td><td>${v(c)}</td></tr>
        <tr><td>Prima de Servicios (8.33%)</td><td>${v(E)}</td></tr>
        <tr><td>Vacaciones (4.17%)</td><td>${v(z)}</td></tr>
        <tr class="total-row"><td>TOTAL PROVISIONES DE LEY</td><td>${v(V)}</td></tr>
      </table>
    </div>
  </div>

  <div class="signatures">
    <div>
      <div class="sig-block">
        <strong>Elaborado por:</strong><br>
        Firma / Responsable de Nómina
      </div>
    </div>
    <div>
      <div class="sig-block">
        <strong>Revisado y Aprobado por:</strong><br>
        Firma / Director Financiero o Gerente
      </div>
    </div>
  </div>
</div>
<script>window.onload = function () { window.print(); };<\/script>
</body>
</html>`,Z=window.open("","_blank","width=1100,height=800,scrollbars=yes");if(!Z){showToast("El navegador bloqueó la ventana emergente. Permite popups para esta página.","warning");return}Z.document.write(X),Z.document.close()}catch(_){showToast(_.message||"Error al generar la lista de pago consolidada","error")}}function Ka(e,o,a){const s=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],r=new Date(e,o-1,1),t=new Date(e,o,0),i=[],d=s[o-1],l=_=>String(_).padStart(2,"0"),b=_=>`${_.getFullYear()}-${l(_.getMonth()+1)}-${l(_.getDate())}`;switch(a){case"MENSUAL":i.push({name:`Nómina ${d} ${e}`,date_from:b(r),date_to:b(t)});break;case"QUINCENAL":i.push({name:`Nómina ${d} ${e} — Q1`,date_from:b(r),date_to:b(new Date(e,o-1,15))},{name:`Nómina ${d} ${e} — Q2`,date_from:b(new Date(e,o-1,16)),date_to:b(t)});break;case"CATORCENA":{let _=new Date(r),h=1;for(;_<=t;){const w=new Date(_);w.setDate(w.getDate()+13),w>t&&w.setTime(t.getTime()),i.push({name:`Nómina ${d} ${e} — Catorcena ${h}`,date_from:b(new Date(_)),date_to:b(w)}),_=new Date(w),_.setDate(_.getDate()+1),h++}break}case"SEMANAL":{let _=new Date(r),h=1;for(;_<=t;){const w=new Date(_);w.setDate(w.getDate()+6),w>t&&w.setTime(t.getTime()),i.push({name:`Nómina ${d} ${e} — Semana ${h}`,date_from:b(new Date(_)),date_to:b(w)}),_=new Date(w),_.setDate(_.getDate()+1),h++}break}case"JORNAL":{for(let _=1;_<=t.getDate();_++)i.push({name:`Nómina ${d} ${e} — Día ${_}`,date_from:b(new Date(e,o-1,_)),date_to:b(new Date(e,o-1,_))});break}}return i}async function Wa(){var e,o,a;try{const{config:s}=await Ye(),r=s.company_rules.period_type||"MENSUAL",t={MENSUAL:"Mensual (30 días)",QUINCENAL:"Quincenal (15 días)",CATORCENA:"Catorcenal (14 días)",SEMANAL:"Semanal (7 días)",JORNAL:"Jornal (Diario)"}[r]||r,i=new Date().getFullYear(),d=new Date().getMonth()+1;let l="";for(let y=i-1;y<=i+2;y++)l+=`<option value="${y}" ${y===i?"selected":""}>${y}</option>`;const b=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];let _="";b.forEach((y,f)=>{_+=`<option value="${f+1}" ${f+1===d?"selected":""}>${y}</option>`});const h=`
      <div class="space-y-4 text-sm text-left">
        <div class="p-3 rounded-xl border flex items-center justify-between" style="background:#F0FDF4;border-color:#BBF7D0">
          <div>
            <span class="text-[10px] text-emerald-800 font-semibold uppercase tracking-wider">Frecuencia de Pago de la Empresa</span>
            <p class="font-bold text-sm text-emerald-950">${esc(t)}</p>
          </div>
          <span class="badge badge-green"><i class="fas fa-building mr-1"></i>Configuración</span>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <label class="form-label text-xs font-semibold">Año de Generación</label>
            <select id="gen-period-year" class="form-input">${l}</select>
          </div>
          <div class="form-group">
            <label class="form-label text-xs font-semibold">Mes de Generación</label>
            <select id="gen-period-month" class="form-input">${_}</select>
          </div>
        </div>

        <div class="rounded-xl border p-3 bg-white" style="border-color:#E5E7EB">
          <p class="font-bold text-xs text-gray-500 uppercase tracking-wider mb-2">Períodos a Crear</p>
          <div class="max-h-60 overflow-y-auto space-y-2" id="gen-periods-preview-list">
            <!-- Carga dinámica -->
          </div>
        </div>
      </div>
    `;openModal("Generador de Períodos de Nómina",h,'<button class="btn btn-outline" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" id="btn-save-period">Generar Períodos</button>');const w=()=>{const y=parseInt(getSelectVal("gen-period-year"),10),f=parseInt(getSelectVal("gen-period-month"),10),A=Ka(y,f,r),x=document.getElementById("gen-periods-preview-list");x&&(x.innerHTML=A.map(p=>`
        <div class="flex items-center justify-between p-2.5 rounded-lg border text-xs" style="background:#F8FAFC;border-color:#F1F5F9">
          <div>
            <span class="font-semibold text-gray-800">${esc(p.name)}</span>
            <div class="text-[10px] text-gray-400 mt-0.5"><i class="fas fa-calendar-day mr-1"></i>${p.date_from} al ${p.date_to}</div>
          </div>
          <span class="badge" style="background:#E2E8F0;color:#475569">Borrador</span>
        </div>
      `).join(""))};(e=$("#gen-period-year"))==null||e.addEventListener("change",w),(o=$("#gen-period-month"))==null||o.addEventListener("change",w),w(),(a=$("#btn-save-period"))==null||a.addEventListener("click",async()=>{const y=$("#btn-save-period");y&&(y.disabled=!0,y.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Generando...');try{const f=parseInt(getSelectVal("gen-period-year"),10),A=parseInt(getSelectVal("gen-period-month"),10),x=Ka(f,A,r),p=localStorage.getItem("active_branch_id"),T=pb.currentUser,g=p&&p!=="TODAS"?p:(T==null?void 0:T.default_branch_id)||null,N=await pb.listAll("payroll_periods",{filter:`date_from >= "${f}-${String(A).padStart(2,"0")}-01" && date_to <= "${f}-${String(A).padStart(2,"0")}-31"`});let v=0,I=0;for(const L of x)N.some(m=>m.date_from===L.date_from&&m.date_to===L.date_to)?I++:(await pb.create("payroll_periods",{name:L.name,date_from:L.date_from,date_to:L.date_to,status:"draft",branch_id:g||null}),v++);closeModal(),v>0?showToast(`Se crearon ${v} período(s) de nómina exitosamente.${I>0?` (${I} ya existían)`:""}`,"success"):showToast("Los períodos para este mes ya se encontraban creados.","info"),navigate(window.currentPage||"nomina-periodos")}catch(f){showToast(f.message,"error")}finally{y&&(y.disabled=!1,y.innerHTML="Generar Períodos")}})}catch(s){showToast(s.message||"No se pudo cargar la configuración de la empresa","error")}}async function Na(e,o,a=null){var T,g,N,v,I,L,k,m,D,S,O;if(!e.length)return showToast("Primero crea un período de nómina","warning");if(!o.length)return showToast("No hay terceros tipo EMPLEADO activos","warning");const s=e.filter(C=>C.status==="draft"||!C.status);if(!s.length&&!a)return showToast("No hay períodos en estado Borrador para liquidar","warning");const{config:r}=await Ye(),t=o.filter(C=>{const R=Ue(r,C.id);return!Ut(R)});if(t.length&&!a){const C=t.slice(0,5).map(R=>R.name).join(", ");return showToast(`Debes configurar salario básico en todos los empleados activos antes de liquidar. Pendientes: ${C}`,"warning")}const i=(a==null?void 0:a.period_id)||window._currentNominaPeriodId||((T=s[0])==null?void 0:T.id)||((g=e[0])==null?void 0:g.id),d=e.find(C=>C.id===i);let l=ua(d,((N=r.company_rules)==null?void 0:N.period_type)||"MENSUAL");const b=Ot.map(C=>`
    <div class="form-group">
      <label class="form-label">${esc(C.label)} (horas)</label>
      <input id="pl-ot-${esc(C.key)}" class="form-input" value="0">
    </div>
  `).join(""),_=ct.filter(C=>!["prima_servicios","cesantias_pagadas","intereses_cesantias"].includes(C)).map(C=>{var R;return`
    <div class="form-group">
      <label class="form-label">${esc(((R=rt[C])==null?void 0:R.label)||C)}</label>
      <input id="pl-cpt-${esc(C)}" class="form-input" value="0">
    </div>
  `}).join(""),h=pt.map(C=>{var R;return`
    <div class="form-group">
      <label class="form-label">${esc(((R=rt[C])==null?void 0:R.label)||C)}</label>
      <input id="pl-cpt-${esc(C)}" class="form-input" value="0">
    </div>
  `}).join("");openModal(a?"Editar Liquidación de Nómina":"Nueva Liquidación de Nómina",`
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-left">
      <div class="form-group"><label class="form-label">Período</label><select id="pl-period" class="form-input" ${a?"disabled":""}>${e.map(C=>`<option value="${esc(C.id)}">${esc(C.name)}</option>`).join("")}</select></div>
      <div class="form-group"><label class="form-label">Empleado</label><select id="pl-emp" class="form-input" ${a?"disabled":""}>${o.map(C=>`<option value="${esc(C.id)}">${esc(C.doc_number)} - ${esc(C.name)}</option>`).join("")}</select></div>
      <div class="form-group"><label class="form-label">Salario Base (mensual)</label><input id="pl-salary" class="form-input" value="0"><p class="text-xs mt-1" style="color:#6B7280">Se autocompleta según parámetro del empleado.</p></div>
      <div class="form-group"><label class="form-label">Días salario (max ${l})</label><input id="pl-days-salary" class="form-input" value="${l}"></div>
      <div class="form-group"><label class="form-label">Días auxilio transporte (0 a ${l})</label><input id="pl-days-transport" class="form-input" value="${l}"></div>
      <div class="form-group"><label class="form-label">Auxilio de Transporte mensual</label><input id="pl-aux" class="form-input" value="${esc(String(((v=r.company_rules)==null?void 0:v.transport_allowance)!==void 0?r.company_rules.transport_allowance:162e3))}" title="Auxilio de transporte configurado"><p class="text-xs mt-1" style="color:#6B7280">Se liquida proporcional con los días de auxilio.</p></div>
      <div class="form-group"><label class="form-label">Otras Deducciones</label><input id="pl-ded-other" class="form-input" value="0" placeholder="Deducciones varias no clasificadas"></div>
    </div>

    <div class="rounded-xl p-3 mt-4 text-left" style="background:#F8FAFC;border:1px solid #E2E8F0">
      <p class="font-semibold mb-2" style="color:#0D2137">Horas extra y recargos — jornada ${((I=r.company_rules)==null?void 0:I.weekly_hours)||44} h/semana (valor hora = salario / ${(((L=r.company_rules)==null?void 0:L.weekly_hours)||44)*5})</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">${b}</div>
    </div>

    <div class="rounded-xl p-3 mt-4 text-left" style="background:#F8FAFC;border:1px solid #E2E8F0">
      <p class="font-semibold mb-2" style="color:#0D2137">Devengos adicionales (débito)</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">${_}</div>
    </div>

    <div class="rounded-xl p-3 mt-4 text-left" style="background:#F0FDF4;border:1px solid #BBF7D0">
      <p class="font-semibold mb-2 text-emerald-950"><i class="fas fa-hand-holding-dollar mr-1"></i>Liquidación de Prestaciones y Acumulados (Pagos Directos)</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div class="form-group"><label class="form-label">Prima de Servicios ($)</label><input id="pl-prima" class="form-input" value="0"></div>
        <div class="form-group"><label class="form-label">Cesantías ($)</label><input id="pl-cesantias" class="form-input" value="0"></div>
        <div class="form-group"><label class="form-label">Intereses de Cesantías ($)</label><input id="pl-intereses-ces" class="form-input" value="0"></div>
      </div>
    </div>

    <div class="rounded-xl p-3 mt-4 text-left" style="background:#F8FAFC;border:1px solid #E2E8F0">
      <p class="font-semibold mb-2" style="color:#0D2137">Deducciones por concepto (crédito)</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${h}</div>
    </div>

    <div id="nomina-preview" class="mt-4 p-3 rounded-xl text-sm" style="background:#F9FAFB;border:1px solid #E5E7EB;display:none"></div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-secondary btn-sm" id="btn-preview-pl"><i class="fas fa-calculator"></i> Calcular</button>
     <button class="btn btn-primary" id="btn-save-pl">Guardar</button>`);const w=()=>{const C={};return[...ct,...pt].forEach(R=>{C[R]=n(parseNum(getInputVal(`pl-cpt-${R}`))||0)}),C.prima_servicios=n(parseNum(getInputVal("pl-prima"))||0),C.cesantias_pagadas=n(parseNum(getInputVal("pl-cesantias"))||0),C.intereses_cesantias=n(parseNum(getInputVal("pl-intereses-ces"))||0),C},y=C=>{var q;const R=((q=r.company_rules)==null?void 0:q.weekly_hours)||44,B=n((C||0)/(R*5)),j=Ot.map(J=>{const G=n(parseNum(getInputVal(`pl-ot-${J.key}`))||0),re=n(B*G*J.factor);return{key:J.key,hours:G,amount:re}});return{hourly_rate:B,total_hours:n(j.reduce((J,G)=>J+(G.hours||0),0)),total_amount:n(j.reduce((J,G)=>J+(G.amount||0),0)),breakdown:j}},f=async()=>{const C=parseNum(getInputVal("pl-salary")),R=parseNum(getInputVal("pl-days-salary")),B=isNaN(R)?l:R,j=parseNum(getInputVal("pl-days-transport")),q=isNaN(j)?0:j,J=parseNum(getInputVal("pl-aux")),G=n(J/30*q),re=parseNum(getInputVal("pl-ded-other")),ne=getSelectVal("pl-emp");if(C<=0)return;const K=y(C).total_amount,c=w(),E=n(ct.filter(je=>je!=="dotaciones").reduce((je,Me)=>je+(c[Me]||0),0)),z=n(pt.reduce((je,Me)=>je+(c[Me]||0),0)),P=Ue(r,ne),F=r.company_rules||ea().company_rules,V=C/30*B,X=V+K,Z=c.es_retiro?0:c.vacaciones||0,Y=X+G+E,H=P.is_integral_salary||String(P.salary_type||"").toUpperCase()==="INTEGRAL",ae=Math.min(X+(c.incapacidades||0)+(c.licencias||0)+(c.comisiones||0)+(c.ajuste_salarial||0)+Z,(F.smmlv||1423500)*25),M=n(H?Y*.7:ae),ee=C/30*maxAllowedDays,se=Math.min(ee+K+(c.incapacidades||0)+(c.licencias||0)+(c.comisiones||0)+(c.ajuste_salarial||0)+Z,(F.smmlv||1423500)*25),le=n(H?(Y+C/30*Math.max(0,l-B))*.7:se),u=Pe?0:n(le*.04),Q=Pe||P.is_pensioner?0:n(le*.04),te=F.smmlv||1423500,me=F.uvt_value||52374,W=getSelectVal("pl-period")||window._currentNominaPeriodId;let _e=!0,fe=0,ye=0;if(W){const je=await pb.get("payroll_periods",W).catch(()=>null);if(je){const Me=(je.date_from||je.date_to||"").slice(0,7),Ze=await pb.listAll("payroll_periods",{filter:`date_from ~ "${Me}" || date_to ~ "${Me}"`}).catch(()=>[]);if(_e=ka(je,Ze),_e&&ne){const Ke=await Za(ne,W,Me);fe=Ke.previousIbc,ye=Ke.previousFsp}}}let U=0;if(P.apply_solidarity_fund!==!1&&_e){const je=n(fe+M),Me=ha(je,te);U=Math.max(0,n(Me-ye))}const de=P.apply_withholding_tax!==!1?wa(Y,u,Q,U,me):0,xe=n(u+Q+U+de+re+z),Ee=n(Y-xe),ke=F.smmlv||1750905,Oe=!!F.exempt_sena_icbf&&le<ke*10,Pe=P.subtipoTrabajador==="APRENDIZ",Be=st[P.arl_risk_level]||st[1],oe=Pe||Oe?0:.085,ze=Pe||Oe?0:.02,Se=Pe||Oe?0:.03,Ie=Pe||P.is_pensioner?0:.12,Le=Pe?0:.04,Ae=!!c.es_retiro&&c.vacaciones||0,Fe=Pe?0:n(le+Ae),We=n(Fe*Le),Qe=n(le*(oe+Ie+Be+ze+Se)+We),ge=C<=te*2&&!H&&!Pe?F.transport_allowance||162e3:0,we=n(C/30*l),Ge=n(ge/30*l),tt=n((c.comisiones||0)+(c.ajuste_salarial||0)),ot=H||Pe?0:n(we+Ge+K+tt),ve=H||Pe?0:n(ot*.0833),$e=H||Pe?0:n(ot*.0833),pe=H||Pe?0:n($e*.12),Ne=n(we+K+tt),ue=Pe?0:n((H?Y*.7:Ne)*.0417),he=n($e+pe+ve+ue),Re=$("#nomina-preview");Re&&(Re.style.display="",Re.innerHTML=`
      <div class="grid grid-cols-3 gap-3 text-center">
        <div><div class="text-xs" style="color:#6B7280">Devengado</div><div class="font-bold" style="color:#7C3AED">${fmt(Y)}</div></div>
        <div><div class="text-xs" style="color:#6B7280">Deducciones</div><div class="font-bold" style="color:#B91C1C">${fmt(xe)}</div></div>
        <div><div class="text-xs" style="color:#6B7280">Neto a Pagar</div><div class="font-bold" style="color:#15803D">${fmt(Ee)}</div></div>
        <div><div class="text-xs" style="color:#6B7280">Parafiscales</div><div class="font-medium" style="color:#C46516">${fmt(Qe)}</div></div>
        <div><div class="text-xs" style="color:#6B7280">Provisiones</div><div class="font-medium" style="color:#7C3AED">${fmt(he)}</div></div>
        <div><div class="text-xs" style="color:#6B7280">Costo Total</div><div class="font-bold" style="color:#0D2137">${fmt(Y+Qe+he)}</div></div>
      </div>
      <div class="mt-3 text-xs" style="color:#64748B">
        Salario (${B} días): ${fmt(V)} | Auxilio (${q} días): ${fmt(G)} | Horas extra/recargos: ${fmt(K)} | Devengos adicionales: ${fmt(E)} | Deducciones por concepto: ${fmt(z)}
      </div>`)};(k=$("#btn-preview-pl"))==null||k.addEventListener("click",f),["pl-salary","pl-days-salary","pl-days-transport","pl-aux","pl-ded-other","pl-prima","pl-cesantias","pl-intereses-ces",...Ot.map(C=>`pl-ot-${C.key}`),...ct.map(C=>`pl-cpt-${C}`),...pt.map(C=>`pl-cpt-${C}`)].forEach(C=>{var R;return(R=$("#"+C))==null?void 0:R.addEventListener("input",debounce(()=>{f()},250))});const x=async(C,R)=>{if(!(!C||!R))try{const B=await pb.listAll("payroll_novelties",{filter:`period_id="${pb.escapeFilterValue(C)}" && employee_id="${pb.escapeFilterValue(R)}"`});Ot.forEach(E=>{$("#pl-ot-"+E.key)&&setInputVal("pl-ot-"+E.key,"0")}),[...ct,...pt].forEach(E=>{$("#pl-cpt-"+E)&&setInputVal("pl-cpt-"+E,"0")}),setInputVal("pl-ded-other","0"),setInputVal("pl-prima","0"),setInputVal("pl-cesantias","0"),setInputVal("pl-intereses-ces","0");let j=0,q=0,J=0,G=0;B.forEach(E=>{const z=E.type||"",P=Number(E.qty||0),F=Number(E.amount||0);if(z.startsWith("INCAPACIDAD")?(J+=P,j+=P):z==="LICENCIA_NO_REMUNERADA"||z==="PERMISO_NO_REMUNERADO"||z==="SUSPENSION"?j+=P:z==="VACACIONES"?(q+=P,j+=P):(z==="LICENCIA_REMUNERADA"||z==="LICENCIA_MATERNIDAD"||z==="LICENCIA_PATERNIDAD"||z==="LICENCIA_LUTO"||z==="PERMISO_REMUNERADO")&&(G+=P),_a[z]){const V=_a[z],X=$("#pl-ot-"+V);X&&setInputVal("pl-ot-"+V,String(Number(X.value||0)+P))}if(z==="PRIMA_SERVICIOS")setInputVal("pl-prima",String(F));else if(z==="CESANTIAS")setInputVal("pl-cesantias",String(F));else if(z==="INTERESES_CESANTIAS")setInputVal("pl-intereses-ces",String(F));else{let V="";if(z==="BONIFICACION"||z==="PRIMA_EXTRALGAL"?V="bonificacion":z==="COMISION"?V="comisiones":z==="DOTACION"?V="dotaciones":z==="PRESTAMO"||z==="ANTICIPO"||z==="MULTA"||z==="OTRA_DEDUCCION"?V="prestamos":z==="EMBARGO"?V="embargo":z==="GASTOS_REPRESENTACION"?V="gastos_representacion":z==="AUX_NO_SALARIALES"?V="aux_no_salariales":z==="AUXILIO_RODAMIENTO"?V="rodamiento":z==="COMPENSATORIOS"?V="compensatorios":z==="AUXILIO_ALIMENTACION"?V="alimentacion":z==="LIBRANZA"?V="libranza":z.startsWith("INCAPACIDAD")?V="incapacidades":z.startsWith("LICENCIA_")&&(V="licencias"),V){const X=$("#pl-cpt-"+V);X&&setInputVal("pl-cpt-"+V,String(Number(X.value||0)+F))}}});const re=empRule.basic_salary||parseNum(getInputVal("pl-salary"))||0;if(J>0&&$("#pl-cpt-incapacidades")&&parseNum(getInputVal("pl-cpt-incapacidades"))===0){const E=n(re/30*J*.6667);setInputVal("pl-cpt-incapacidades",String(E))}if(G>0&&$("#pl-cpt-licencias")&&parseNum(getInputVal("pl-cpt-licencias"))===0){const E=n(re/30*G);setInputVal("pl-cpt-licencias",String(E))}if(q>0&&$("#pl-cpt-vacaciones_disfrutadas")&&parseNum(getInputVal("pl-cpt-vacaciones_disfrutadas"))===0){const E=n(re/30*q);setInputVal("pl-cpt-vacaciones_disfrutadas",String(E))}let ne=l;const ce=B.find(E=>E.type==="RETIRO");if(ce&&ce.date_from){const E=e.find(z=>z.id===C);if(E!=null&&E.date_from){const z=empRule!=null&&empRule.start_date&&empRule.start_date>E.date_from?empRule.start_date:E.date_from,P=Dt(z,ce.date_from);ne=Math.min(l,Math.max(1,P)),showToast(`Novedad de retiro detectada (${ce.date_from}). Días del período ajustados a ${ne}.`,"info")}}const K=Math.max(0,ne-j),c=Math.max(0,K);setInputVal("pl-days-salary",String(K)),setInputVal("pl-days-transport",String(c)),f()}catch(B){console.error("Error al cargar novedades del empleado:",B)}},p=async()=>{var G,re,ne;const C=getSelectVal("pl-emp"),R=getSelectVal("pl-period"),B=e.find(ce=>ce.id===R);B&&(l=ua(B,((G=r.company_rules)==null?void 0:G.period_type)||"MENSUAL"));const j=Ue(r,C),q=Aa(B,j,l);q.isEligible||showToast(q.reason||"El empleado no tiene contrato vigente para este periodo.","warning");const J=q.isEligible?q.effectiveBaseDays:0;if((j.basic_salary||0)>0&&setInputVal("pl-salary",String(n(j.basic_salary))),!a){const ce=j.basic_salary||0,K=2*(((re=r.company_rules)==null?void 0:re.smmlv)||1423500);$("#pl-aux")&&(j.apply_transport_allowance===!1||ce>K?setInputVal("pl-aux","0"):setInputVal("pl-aux",String(((ne=r.company_rules)==null?void 0:ne.transport_allowance)||162e3))),setInputVal("pl-days-salary",String(J)),setInputVal("pl-days-transport",String(J)),await x(R,C)}};if((m=$("#pl-emp"))==null||m.addEventListener("change",async()=>{await p()}),(D=$("#pl-period"))==null||D.addEventListener("change",async()=>{await p()}),a){if($("#pl-period")&&($("#pl-period").value=a.period_id||""),$("#pl-emp")&&($("#pl-emp").value=a.employee_id||""),$("#pl-salary")&&($("#pl-salary").value=String(a.salary_base||0)),$("#pl-days-salary")){const q=a.days_worked!==void 0&&a.days_worked!==null&&!isNaN(Number(a.days_worked))?a.days_worked:l;$("#pl-days-salary").value=String(q)}const C=St(a);if($("#pl-days-transport")){const q=C.transport_days!==void 0&&C.transport_days!==null&&!isNaN(Number(C.transport_days))?C.transport_days:a.days_worked!==void 0&&a.days_worked!==null&&!isNaN(Number(a.days_worked))?a.days_worked:l;$("#pl-days-transport").value=String(q)}$("#pl-aux")&&($("#pl-aux").value=String(C.transport_monthly||((S=r.company_rules)==null?void 0:S.transport_allowance)||162e3)),$("#pl-ded-other")&&($("#pl-ded-other").value=String(a.deduction_other||0));const R=ht(a),j=Vt(a).conceptAmounts;$("#pl-prima")&&($("#pl-prima").value=String(j.prima_servicios||0)),$("#pl-cesantias")&&($("#pl-cesantias").value=String(j.cesantias_pagadas||0)),$("#pl-intereses-ces")&&($("#pl-intereses-ces").value=String(j.intereses_cesantias||0)),Ot.forEach(q=>{var re;const J=((re=R.breakdown)==null?void 0:re.find(ne=>ne.key===q.key))||R[q.key],G=J?J.hours??J.qty??0:0;$("#pl-ot-"+q.key)&&($("#pl-ot-"+q.key).value=String(G))}),[...ct,...pt].forEach(q=>{$("#pl-cpt-"+q)&&($("#pl-cpt-"+q).value=String(j[q]||0))})}else p();f(),(O=$("#btn-save-pl"))==null||O.addEventListener("click",async()=>{var R,B,j;const C=$("#btn-save-pl");if(!(((R=C==null?void 0:C.dataset)==null?void 0:R.submitting)==="true"||C!=null&&C.disabled)){C&&(C.dataset.submitting="true",C.disabled=!0,C.innerHTML='<i class="fas fa-spinner fa-spin"></i> Guardando...');try{const q=parseNum(getInputVal("pl-salary")),J=parseNum(getInputVal("pl-days-salary")),G=isNaN(J)?l:J,re=parseNum(getInputVal("pl-days-transport")),ne=isNaN(re)?0:re,ce=parseNum(getInputVal("pl-aux")),K=n(ce/30*ne),c=parseNum(getInputVal("pl-ded-other")),E=getSelectVal("pl-emp"),z=getSelectVal("pl-period");if(!z)return showToast("Selecciona un Periodo","warning");const P=await pb.get("payroll_periods",z);if((P.status||"draft")!=="draft"&&!a)return showToast("El Periodo seleccionado no esta en borrador. No se pueden registrar nuevas liquidaciones.","error");l=ua(P,((B=r.company_rules)==null?void 0:B.period_type)||"MENSUAL");const F=Ue(r,E),V=Aa(P,F,l);if(!V.isEligible)return showToast(V.reason||"El empleado no tiene contrato vigente para este periodo.","error");if(q<=0)return showToast("El salario base debe ser mayor a cero","warning");const X=V.effectiveBaseDays;if(G<0||G>X)return showToast(`Dias salario debe estar entre 0 y ${X}${V.isPartialPeriod?" (proporcional a vigencia de contrato)":""}`,"warning");if(ne<0||ne>X)return showToast(`Dias auxilio transporte debe estar entre 0 y ${X}`,"warning");if(!a&&(await pb.listAll("payroll_lines",{filter:`period_id="${pb.escapeFilterValue(z)}" && employee_id="${pb.escapeFilterValue(E)}"`}).catch(()=>[])).length>0)return showToast("Este empleado ya cuenta con una liquidación en este período. Edita la liquidación existente en la lista.","warning");const Z=y(q),Y=Z.total_amount,H=w(),ae=n(ct.filter(Xe=>Xe!=="dotaciones").reduce((Xe,nt)=>Xe+(H[nt]||0),0)),M=n(pt.reduce((Xe,nt)=>Xe+(H[nt]||0),0)),ee=q/30*G,se=ee+Y,u=q/30*X+Y;if(!Ut(F))return showToast("El empleado no tiene salario básico configurado en Parámetros por Empleado.","warning");const Q=r.company_rules||ea().company_rules,te=F.is_integral_salary||String(F.salary_type||"").toUpperCase()==="INTEGRAL",me=H.es_retiro?0:H.vacaciones||0,W=se+K+ae,_e=Math.min(se+(H.incapacidades||0)+(H.licencias||0)+(H.comisiones||0)+(H.ajuste_salarial||0)+me,(Q.smmlv||1423500)*25),fe=n(te?W*.7:_e),ye=Math.min(u+(H.incapacidades||0)+(H.licencias||0)+(H.comisiones||0)+(H.ajuste_salarial||0)+me,(Q.smmlv||1423500)*25),U=n(te?W*.7:ye),de=n(U*.04),xe=F.is_pensioner?0:n(U*.04),Ee=Q.smmlv||1423500,ke=Q.uvt_value||52374,Oe=(P.date_from||P.date_to||"").slice(0,7),Pe=await pb.listAll("payroll_periods",{filter:`date_from ~ "${Oe}" || date_to ~ "${Oe}"`}).catch(()=>[]),Be=ka(P,Pe);let oe=0;if(F.apply_solidarity_fund!==!1&&Be){const{previousIbc:Xe,previousFsp:nt}=await Za(E,z,Oe),At=n(Xe+U),bt=ha(At,Ee);oe=Math.max(0,n(bt-nt))}const ze=F.apply_withholding_tax!==!1&&(F.withholding_rate||0)>0?F.withholding_rate:0,Se=F.apply_withholding_tax!==!1?wa(W,de,xe,oe,ke,ze):0,Ie=c,Le=Q.smmlv||1750905,Je=!!Q.exempt_sena_icbf&&U<Le*10,Ae=F.subtipoTrabajador==="APRENDIZ",Fe=Ae||Je?0:n(U*.085),We=Ae||F.is_pensioner?0:n(U*.12),Qe=st[F.arl_risk_level]||st[1],we=!!H.es_retiro&&H.vacaciones||0,Ge=Ae?0:n(U+we),tt=n(Ae?ee*st[1]:U*Qe),ot=Ae||Je?0:n(Ge*.02),ve=Ae||Je?0:n(Ge*.03),$e=Ae?0:n(Ge*.04),pe=q<=Ee*2&&!te&&!Ae?Q.transport_allowance||162e3:0,Ne=n(q/30*l),ue=n(pe/30*l),he=n((H.comisiones||0)+(H.ajuste_salarial||0)),Re=te||Ae?0:n(Ne+ue+Y+he),je=te||Ae?0:n(Re*.0833),Me=te||Ae?0:n(Re*.0833),Ze=te||Ae?0:n(Me*.12),Ke=n(Ne+Y+he),it=Ae?0:n((te?W*.7:Ke)*.0417),at=n(W-de-xe-oe-Se-Ie-M),lt={};Z.breakdown.forEach(Xe=>{lt[Xe.key]={hours:n(Xe.hours||0),amount:n(Xe.amount||0)}});const Ce={payroll_meta:{ibc:n(fe),ibc_ss:n(U),ibc_pension:n(U),ibc_cajas:n(Ge),vacaciones_compensadas_retiro:n(we),dias_periodo_base:l,arl_risk_level:F.arl_risk_level,arl_rate:Qe,is_pensioner:!!F.is_pensioner,solidarity_fund:n(oe),withholding_tax:n(Se),company_exempt_sena_icbf:!!Q.exempt_sena_icbf,overtime_breakdown:{hourly_rate:n(Z.hourly_rate||0),total_hours:n(Z.total_hours||0),total_amount:n(Y||0),...lt},transport_days:ne,transport_monthly:n(ce||0),concept_amounts:H}},Ve={period_id:z,employee_id:E,salary_base:q,days_worked:G,overtime:Y,transport_allowance:K,deduction_health:de,deduction_pension:xe,solidarity_fund:n(oe),withholding_tax:n(Se),deduction_other:Ie,net_pay:at,employer_health:Fe,employer_pension:We,employer_arl:tt,sena:ot,icbf:ve,caja_comp:$e,cesantias:Me,intereses_ces:Ze,prima:je,vacaciones:it,notes:JSON.stringify(Ce)};if(a)await pb.update("payroll_lines",a.id,Ve),showToast("Liquidación actualizada","success");else{const Xe=await pb.listAll("payroll_lines",{filter:`period_id="${pb.escapeFilterValue(z)}" && employee_id="${pb.escapeFilterValue(E)}"`,limit:1}).catch(()=>[]);Xe.length>0?(await pb.update("payroll_lines",Xe[0].id,Ve),showToast("Liquidación actualizada sin duplicar","info")):(await pb.create("payroll_lines",Ve),showToast("Liquidación registrada","success"))}closeModal(),typeof window.reloadTab=="function"?window.reloadTab(window.currentPage||"nomina-liquidacion"):navigate(window.currentPage||"nomina-liquidacion",!0)}catch(q){const J=(j=q==null?void 0:q.data)!=null&&j.data?Object.values(q.data.data).map(G=>G==null?void 0:G.message).filter(Boolean).join(" | "):"";showToast(J||q.message||"No se pudo registrar la Liquidacion","error")}finally{C&&(C.dataset.submitting="false",C.disabled=!1,C.innerHTML="Guardar")}}})}window.ARL_RISK_RATES=st;window.openNominaEmployeeSettings=uo;window.compactNominaConfigForStorage=no;window.writeSettingJsonMaybeChunked=ro;window.upsertSettingByKey=La;window.isEmployeePayrollRuleComplete=Ut;window.viewPeriodLines=Yo;window.listSettingsByPrefix=Ha;window.nominaThirdDisplay=Ea;window.getEmployeePayrollRule=Ue;window.getNominaAdditionalConceptTotals=Vt;window.getNominaConfigWithRow=Ye;window.deleteSettingByKey=Oa;window.saveNominaConfig=ta;window.normalizeNominaConfig=zt;window.getNominaConceptRule=Qt;window.getNominaDeduccionesTotal=vt;window.NOMINA_EXTRA_DEDUCTION_KEYS=pt;window.round2=n;window.nominaFindThirdById=$a;window.renderNomina=Vo;window.setPeriodStatus=Jo;window.openNominaAccountingSettings=mo;window.initNominaThirdSearchInput=jt;window.getExtraDeductionsFromLine=Lt;window.getNominaConceptAmountsFromLine=yt;window.postNominaPeriodAccounting=po;window.viewPayrollLineDetail=Qo;window.NOMINA_CONCEPTS=Ca;window.NOMINA_CATEGORY_LABELS=xa;window.findEmployeePayrollRule=Fa;window.getNominaOvertimeMetaFromLine=ht;window.resolveNominaCrossDocRef=lo;window.NOMINA_OVERTIME_TYPES=Ot;window.NOMINA_EXTRA_EARNING_KEYS=ct;window.deletePayrollPeriod=Wo;window.buildNominaAccountingLines=co;window.openPayrollLineForm=Na;window.defaultNominaConfig=ea;window.settingChunkKey=Ma;window.resolveAllNominaMappings=aa;window.NOMINA_CONFIG_VALUE_MAX_CHARS=va;window.printPayrollSlip=Zo;window.calculateSolidarityFund=ha;window.calculateWithholdingTax=wa;window.printConsolidatedPayrollSlips=Ko;window.printConsolidatedPayrollSummary=es;window.resolveNominaTerceroId=za;window.readSettingJsonMaybeChunked=Ht;window.deletePayrollLine=Xo;window.NOMINA_CONFIG_KEYS=dt;window.NOMINA_CONCEPT_RULES=ao;window.getNominaConceptAmount=_t;window.NOMINA_CONFIG_KEY=Mt;window.getNominaCategoryConcepts=so;window.splitTextInChunks=io;window.getNominaCategoryLabel=oo;window.resolveNominaMapping=Oo;window.getNominaLineMeta=St;window.NOMINA_CONCEPT_BY_KEY=rt;window.openPeriodForm=Wa;window.getNominaDevengadoTotal=ut;window.liquidarPeriodoMasivo=Lo;window.renderNominaNovedades=go;window.openNoveltyForm=Ra;window.renderNominaElectronica=_o;window.generateNominaElectronica=Ja;window.generarNominaElectronica=Ja;window.verXmlNominaElectronica=Uo;window.enviarDianNominaElectronica=Go;window.renderNominaEmpleados=ba;window.renderNominaContratos=bo;window.renderNominaPeriodosPage=fo;window.renderNominaNovedadesPage=jo;window.renderNominaLiquidacionPage=Bo;window.renderNominaElectronicaPage=Bt;window.canApproveOrPayPayroll=ft;window.renderPlanillaPilaRevision=ja;window.reversarLiquidacionPeriodo=async e=>{var a;if(!(["superadmin","administrador","admin","propietario","gerente"].includes(String(((a=pb.currentUser)==null?void 0:a.role)||"").toLowerCase())||can("canDelete")))return showToast("No tienes permisos de administrador para eliminar liquidaciones.","error");try{const s=await pb.get("payroll_periods",e);let r="¿Estás totalmente seguro de eliminar TODAS las liquidaciones generadas para este período? Esta acción no se puede deshacer y borrará las colillas calculadas.";if(s.status==="approved"||s.status==="paid"?r=`¡ATENCIÓN! Este período se encuentra en estado ${s.status.toUpperCase()}. Al reversar, se borrarán de forma definitiva todas las colillas calculadas, se eliminará el comprobante contable del diario y se restablecerá el período a Borrador. ¿Estás seguro de proceder?`:s.tx_id&&(Array.isArray(s.tx_id)?s.tx_id.length>0:s.tx_id)&&(r="ATENCIÓN: Este período ya tiene un comprobante contable asociado. Al reversar se eliminarán las colillas y el comprobante del diario. ¿Estás seguro de proceder?"),!confirm(r))return;const t=await pb.listAll("payroll_lines",{filter:`period_id="${pb.escapeFilterValue(e)}"`});for(const d of t)await pb.delete("payroll_lines",d.id);if(s.tx_id){const d=Array.isArray(s.tx_id)?s.tx_id:[s.tx_id];for(const l of d)l&&await pb.delete("transactions",l).catch(b=>{console.warn("No se pudo borrar el comprobante contable de la bd:",b)})}await pb.update("payroll_periods",e,{status:"draft",tx_id:""}),showToast("Liquidación de período reversada correctamente.","success");const i=window.currentPage||"nomina-periodos";typeof window.reloadTab=="function"?window.reloadTab(i):navigate(i,!0)}catch(s){showToast(`Error al reversar: ${s.message}`,"error")}};async function ho(e){var o,a,s,r,t,i;if(!ft())return showToast("Acceso restringido: Solo los usuarios SUPERADMINISTRADOR, ADMINISTRADOR y CONTADOR pueden registrar el pago de nómina.","error");try{const d=await pb.get("payroll_periods",e),l=await pb.listAll("bank_accounts",{expand:"account_id",filter:"active=true",sort:"name"});if(!l.length)return showToast("No hay métodos de pago o cuentas bancarias activas registradas.","warning");const b=await pb.listAll("payroll_lines",{filter:`period_id="${pb.escapeFilterValue(e)}"`,expand:"employee_id"});if(!b.length)return showToast("El período no tiene liquidaciones registradas.","warning");const{config:_}=await Ye(),h=[];let w=0;const y=(d.date_from||d.date_to||"").slice(0,7).replace("-","");for(const A of b){const x=A.net_pay||0;if(x<=.01)continue;const p=Ue(_,A.employee_id),g=aa(_.mappings,"net_pay",A.employee_id,p.group_id||"").find(I=>I.side==="credit");if(!g)throw new Error(`Falta mapeo de pasivo (Crédito) para el concepto Neto a pagar de ${((a=(o=A.expand)==null?void 0:o.employee_id)==null?void 0:a.name)||"empleado"}. Configúralo en el engranaje de nómina.`);const N=((r=(s=A.expand)==null?void 0:s.employee_id)==null?void 0:r.doc_number)||A.employee_id||"",v=`NOM-${y}-EMP-${N}`;h.push({accountId:g.account_id,thirdPartyId:A.employee_id,employeeName:((i=(t=A.expand)==null?void 0:t.employee_id)==null?void 0:i.name)||"Empleado",crossDocRef:v,amount:x}),w=n(w+x)}if(w<=.01)return showToast("El total neto a pagar para este período es cero.","warning");window._payPayrollData={periodId:e,periodName:d.name,grouped:h,grandTotal:w};const f=`
      <div class="space-y-4 text-sm text-left">
        <div class="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100">
          <strong>Período:</strong> ${esc(d.name)}<br>
          <strong>Total Neto a Pagar (Salarios):</strong> ${fmt(w)}
        </div>
        <div class="form-group">
          <label class="form-label">Método / Banco / Caja</label>
          <select id="modal-pay-payroll-cuenta" class="form-input">
            <option value="">— Seleccionar —</option>
            ${l.map(A=>`<option value="${A.id}" data-account="${A.account_id}">${esc(A.name)} (${esc(A.bank)})</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Fecha de Pago</label>
          <input type="date" id="modal-pay-payroll-date" class="form-input" value="${todayStr()}">
        </div>
        <div class="form-group">
          <label class="form-label">Observaciones</label>
          <input type="text" id="modal-pay-payroll-obs" class="form-input" value="Pago Salarios Nómina período ${d.name}">
        </div>
      </div>
    `;openModal("Registrar Pago de Nómina (Salarios)",f,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="btn-confirm-pay-payroll" onclick="window._savePayPayroll()"><i class="fas fa-check mr-2"></i>Registrar Pago</button>`,!1)}catch(d){showToast(d.message,"error")}}async function Ao(e){try{const o=await window.API.getSetting("company_third_party_id").catch(()=>"")||"";if(o)return o;const a=await window.API.getSetting("company_nit").catch(()=>"")||"";if(a){const s=a.replace(/[^0-9]/g,""),r=s?`doc_number="${pb.escapeFilterValue(s)}" || doc_number="${pb.escapeFilterValue(a)}"`:`doc_number="${pb.escapeFilterValue(a)}"`,t=await pb.listAll("third_parties",{filter:r});if(t.length>0)return t[0].id}}catch{}return e}async function ts(){var b,_,h,w,y;if(!ft())return showToast("Acceso restringido: Solo los usuarios SUPERADMINISTRADOR, ADMINISTRADOR y CONTADOR pueden registrar el pago de nómina.","error");const e=$("#modal-pay-payroll-cuenta"),o=$("#modal-pay-payroll-date"),a=$("#modal-pay-payroll-obs"),s=(e==null?void 0:e.value)||"",r=((_=(b=e==null?void 0:e.options[e.selectedIndex])==null?void 0:b.dataset)==null?void 0:_.account)||"",t=(o==null?void 0:o.value)||todayStr(),i=((h=a==null?void 0:a.value)==null?void 0:h.trim())||"";if(!s||!r)return showToast("Selecciona un método de pago válido.","warning");const d=window._payPayrollData;if(!d)return;const l=$("#btn-confirm-pay-payroll");if(!(((w=l==null?void 0:l.dataset)==null?void 0:w.submitting)==="true"||l!=null&&l.disabled)){l&&(l.dataset.submitting="true",l.disabled=!0,l.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Registrando...');try{const f=await pb.get("payroll_periods",d.periodId).catch(()=>null);if((f==null?void 0:f.status)==="paid"){closeModal(),showToast("Este período de nómina ya fue registrado como pagado.","info");return}const A=await pb.listAll("transaction_types",{filter:'code="CE"'});if(!A.length)throw new Error("No se encontró el tipo de transacción CE.");const x=A[0].id,p=[];let T=1;for(const S of d.grouped)p.push({account_id:S.accountId,third_party_id:S.thirdPartyId||void 0,cross_doc_ref:S.crossDocRef||void 0,debit:S.amount,credit:0,description:`Pago Nómina ${d.periodName} - ${S.employeeName}`,line_order:T++});const g=((y=d.grouped[0])==null?void 0:y.thirdPartyId)||"",N=await Ao(g);p.push({account_id:r,third_party_id:N||void 0,debit:0,credit:d.grandTotal,description:`Salida de Caja/Bancos por Pago Nómina período ${d.periodName}`,line_order:T++});let v=null;try{if(d.periodId){const S=await pb.get("payroll_periods",d.periodId);v=(S==null?void 0:S.branch_id)||null}}catch{}if(!v){const S=localStorage.getItem("active_branch_id"),O=pb.currentUser;v=S&&S!=="TODAS"?S:(O==null?void 0:O.default_branch_id)||null}const I=[...new Set(p.map(S=>S.account_id).filter(Boolean))],L=await pb.listAll("accounts",{filter:I.map(S=>`id="${pb.escapeFilterValue(S)}"`).join("||")}).catch(()=>[]),k={};L.forEach(S=>{k[S.id]=S});const m=[];if(p.forEach(S=>{const O=k[S.account_id];O&&(O.requires_third_party&&!S.third_party_id&&m.push(`Cuenta ${O.code} - ${O.name}: requiere tercero pero no está asignado.`),O.maneja_cruce&&!S.cross_doc_ref&&m.push(`Cuenta ${O.code} - ${O.name}: requiere cruce pero no tiene referencia.`))}),m.length)throw new Error(`Errores de validación contable:
${m.slice(0,5).join(`
`)}`);const D=await window.API.createTransaction({tx_type_id:x,date:t,description:i||`Pago Nómina período ${d.periodName}`,status:"active",branch_id:v||null,cross_type:"payroll_payment",cross_number:d.periodId,idempotency_key:`idemp_pay_payroll_${d.periodId}`},p);await pb.update("payroll_periods",d.periodId,{status:"paid"}),closeModal(),showToast(`Comprobante de Egreso ${D.number} creado y nómina marcada como pagada.`,"success"),typeof window.reloadTab=="function"?window.reloadTab("nomina-periodos"):navigate("nomina-periodos",!0)}catch(f){showToast(`Error al registrar pago: ${f.message}`,"error")}finally{l&&(delete l.dataset.submitting,l.disabled=!1,l.innerHTML='<i class="fas fa-check mr-2"></i>Registrar Pago')}}}async function as(e,o){var a,s;if(!ft())return showToast("Acceso restringido: Solo los usuarios SUPERADMINISTRADOR, ADMINISTRADOR y CONTADOR pueden registrar el pago de la planilla de aportes.","error");try{const r=await pb.listAll("bank_accounts",{expand:"account_id",filter:"active=true",sort:"name"});if(!r.length)return showToast("No hay métodos de pago o cuentas bancarias activas registradas.","warning");const t=await pb.listAll("payroll_lines",{filter:`period_id="${pb.escapeFilterValue(e)}"`,expand:"employee_id"});if(!t.length)return showToast("El período no tiene liquidaciones registradas.","warning");const{config:i}=await Ye(),d=i.company_rules||{},l=["deduction_health","employer_health","deduction_pension","employer_pension","solidarity_fund","employer_arl","caja_comp","sena","icbf"],b=new Map;let _=0;for(const w of t){const y=Ue(i,w.employee_id);for(const f of l){const A=_t(w,f);if(A<=0)continue;const p=aa(i.mappings,f,w.employee_id,y.group_id||"").find(v=>v.side==="credit");if(!p)throw new Error(`Falta mapeo de pasivo (Crédito) para el concepto ${((a=rt[f])==null?void 0:a.label)||f}. Configúralo en el engranaje de nómina.`);const T=za(f,w,y,d),g=`${p.account_id}|${T}`;b.has(g)||b.set(g,{accountId:p.account_id,thirdPartyId:T,amount:0,label:((s=rt[f])==null?void 0:s.label)||f});const N=b.get(g);N.amount=n(N.amount+A),_=n(_+A)}}if(_<=.01)return showToast("El total de la planilla de aportes y parafiscales para este período es cero.","warning");window._payPlanillaData={periodId:e,periodName:o,grouped:Array.from(b.values()),grandTotal:_};const h=`
      <div class="space-y-4 text-sm text-left">
        <div class="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100">
          <strong>Período:</strong> ${esc(o)}<br>
          <strong>Total Planilla Aportes y Parafiscales:</strong> ${fmt(_)}
        </div>
        <div class="form-group">
          <label class="form-label">Método / Banco / Caja</label>
          <select id="modal-pay-planilla-cuenta" class="form-input">
            <option value="">— Seleccionar —</option>
            ${r.map(w=>`<option value="${w.id}" data-account="${w.account_id}">${esc(w.name)} (${esc(w.bank)})</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Fecha de Pago</label>
          <input type="date" id="modal-pay-planilla-date" class="form-input" value="${todayStr()}">
        </div>
        <div class="form-group">
          <label class="form-label">Observaciones</label>
          <input type="text" id="modal-pay-planilla-obs" class="form-input" value="Pago Planilla Aportes Nómina período ${o}">
        </div>
      </div>
    `;openModal("Registrar Pago de Planilla Aportes",h,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="btn-confirm-pay-planilla" onclick="window._savePayPlanilla()"><i class="fas fa-check mr-2"></i>Registrar Pago</button>`,!1)}catch(r){showToast(r.message,"error")}}async function os(){var b,_,h,w,y;if(!ft())return showToast("Acceso restringido: Solo los usuarios SUPERADMINISTRADOR, ADMINISTRADOR y CONTADOR pueden registrar el pago de la planilla de aportes.","error");const e=$("#modal-pay-planilla-cuenta"),o=$("#modal-pay-planilla-date"),a=$("#modal-pay-planilla-obs"),s=(e==null?void 0:e.value)||"",r=((_=(b=e==null?void 0:e.options[e.selectedIndex])==null?void 0:b.dataset)==null?void 0:_.account)||"",t=(o==null?void 0:o.value)||todayStr(),i=((h=a==null?void 0:a.value)==null?void 0:h.trim())||"";if(!s||!r)return showToast("Selecciona un método de pago válido.","warning");const d=window._payPlanillaData;if(!d)return;const l=$("#btn-confirm-pay-planilla");if(!(((w=l==null?void 0:l.dataset)==null?void 0:w.submitting)==="true"||l!=null&&l.disabled)){l&&(l.dataset.submitting="true",l.disabled=!0,l.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Registrando...');try{const f=await pb.listAll("transaction_types",{filter:'code="CE"'});if(!f.length)throw new Error("No se encontró el tipo de transacción CE.");const A=f[0].id,x=[];let p=1;for(const I of d.grouped)I.amount<=.01||x.push({account_id:I.accountId,third_party_id:I.thirdPartyId||void 0,debit:I.amount,credit:0,description:`Pago Planilla Nómina ${d.periodName} - ${I.label}`,line_order:p++});const T=((y=d.grouped[0])==null?void 0:y.thirdPartyId)||"",g=await Ao(T);x.push({account_id:r,third_party_id:g||void 0,debit:0,credit:d.grandTotal,description:"Salida de Caja/Bancos por Pago Planilla Aportes Nómina",line_order:p++});let N=null;try{if(d.periodId){const I=await pb.get("payroll_periods",d.periodId);N=(I==null?void 0:I.branch_id)||null}}catch{}if(!N){const I=localStorage.getItem("active_branch_id"),L=pb.currentUser;N=I&&I!=="TODAS"?I:(L==null?void 0:L.default_branch_id)||null}const v=await window.API.createTransaction({tx_type_id:A,date:t,description:i||`Pago Planilla Aportes Nómina período ${d.periodName}`,status:"active",branch_id:N||null,cross_type:"payroll_pila",cross_number:d.periodId,idempotency_key:`idemp_pay_pila_${d.periodId}`},x);closeModal(),showToast(`Comprobante de Egreso ${v.number} creado exitosamente.`,"success"),typeof window.reloadTab=="function"?window.reloadTab("nomina-periodos"):navigate("nomina-periodos",!0)}catch(f){showToast(`Error al registrar pago: ${f.message}`,"error")}finally{l&&(delete l.dataset.submitting,l.disabled=!1,l.innerHTML='<i class="fas fa-check mr-2"></i>Registrar Pago')}}}async function ss(e){var o,a,s,r,t,i,d;e.innerHTML='<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando datos de distribución...</div>';try{const b=(await pb.listAll("payroll_periods",{sort:"-date_from"})).filter(c=>c.status==="draft"||!c.status),{config:_}=await Ye().catch(()=>({config:null})),w=Number(((o=_==null?void 0:_.company_rules)==null?void 0:o.smmlv)||1750905)*2,y=await pb.listAll("third_parties",{filter:'type="EMPLEADO" && active=true',sort:"name"}),f=await pb.listAll("third_parties",{filter:"active=true",sort:"name"});if(!b.length){e.innerHTML=`
        <div class="p-8 text-center text-gray-500 border border-dashed rounded-2xl max-w-xl mx-auto mt-10 bg-white">
          <i class="fas fa-calendar-times text-red-400 text-4xl mb-2"></i>
          <p class="font-bold text-gray-700">No hay períodos de nómina en Borrador</p>
          <p class="text-sm text-gray-400 mt-1">Debes crear un período de nómina en estado borrador antes de distribuir dotaciones.</p>
          <button class="btn btn-primary btn-sm mt-4" onclick="navigate('nomina-periodos')">Ir a Períodos</button>
        </div>
      `;return}const A=f.filter(c=>c.type==="PROVEEDOR"),x=f.filter(c=>c.type!=="PROVEEDOR"&&c.type!=="EMPLEADO"),p={};y.forEach(c=>{var V,X;const E=(V=_==null?void 0:_.employee_rules)==null?void 0:V.find(Z=>Z.employee_id===c.id),z=(X=_==null?void 0:_.group_rules)==null?void 0:X.find(Z=>Z.group_id===(E==null?void 0:E.group_id)),P=Number((E==null?void 0:E.basic_salary)??(z==null?void 0:z.basic_salary)??0),F=P>0?P<=w:!0;p[c.id]={salary:P,qualifies:F}});const T=b.map(c=>`<option value="${esc(c.id)}" data-start="${c.date_from}" data-end="${c.date_to}">${esc(c.name)}</option>`).join("");e.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <div class="flex items-center gap-2">
             <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 text-sm">
               <i class="fas fa-shirt"></i>
             </span>
             <h3 class="text-lg font-bold" style="color:#0D2137">Distribución Masiva de Dotaciones</h3>
           </div>
           <p class="text-xs text-gray-500 mt-1">
             Asocia facturas de compra, documentos soporte o comprobantes contables a la dotación de tus empleados en cumplimiento del CST (Art. 230).
           </p>
        </div>
        <div class="flex items-center gap-2">
          <button class="btn btn-outline btn-sm text-xs" onclick="navigate('nomina-novedades')">
            <i class="fas fa-arrow-left mr-1"></i>Volver a Novedades
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left animate-fadeIn">
        <!-- Columna izquierda: Configuración de la factura y distribución -->
        <div class="lg:col-span-1 space-y-4">
          <div class="bg-white rounded-2xl border p-5 space-y-4 shadow-sm" style="border-color:#EAF2F8">
            <div class="flex items-center justify-between border-b pb-2">
              <h4 class="font-bold text-gray-800 text-sm flex items-center">
                <i class="fas fa-receipt mr-2 text-blue-600"></i>Origen de la Dotación
              </h4>
              <span class="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
                Paso 1
              </span>
            </div>
            
            <div class="form-group">
              <label class="form-label text-xs font-semibold text-gray-700">Período de Nómina Target *</label>
              <select id="dd-period" class="form-input text-xs">${T}</select>
            </div>

            <div class="form-group">
              <div class="flex justify-between items-center mb-1">
                <label class="form-label text-xs font-semibold text-gray-700 m-0">Tercero / Proveedor *</label>
                <span class="text-[10px] text-gray-400">NIT o Razón Social</span>
              </div>
              <input id="dd-supplier-filter" type="text" class="form-input text-xs mb-1.5" placeholder="🔍 Filtrar lista de proveedores...">
              <select id="dd-supplier" class="form-input text-xs" size="6" style="height:120px">
                <option value="" disabled>-- Selecciona un tercero --</option>
                <optgroup label="Proveedores Registrados (${A.length})">
                  ${A.map(c=>`<option value="${esc(c.id)}" data-doc="${esc(c.doc_number||"")}" data-name="${esc(c.name.toLowerCase())}">${esc(c.doc_number||"")} - ${esc(c.name)}</option>`).join("")}
                </optgroup>
                <optgroup label="Otros Terceros (${x.length})">
                  ${x.map(c=>`<option value="${esc(c.id)}" data-doc="${esc(c.doc_number||"")}" data-name="${esc(c.name.toLowerCase())}">[${esc(c.type)}] ${esc(c.doc_number||"")} - ${esc(c.name)}</option>`).join("")}
                </optgroup>
              </select>
            </div>

            <div class="form-group">
              <div class="flex justify-between items-center mb-1">
                <label class="form-label text-xs font-semibold text-gray-700 m-0">Factura / Soporte de Compra *</label>
                <button type="button" id="dd-btn-manual-toggle" class="text-[11px] text-blue-600 hover:text-blue-800 font-semibold underline">
                  Digitar soporte manual
                </button>
              </div>
              <select id="dd-invoice" class="form-input text-xs" disabled>
                <option value="">-- Selecciona primero un tercero --</option>
              </select>
              <div id="dd-invoice-status-banner" class="hidden text-xs p-2.5 rounded-xl border mt-2"></div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div class="form-group">
                <label class="form-label text-xs font-semibold text-gray-700">Total Factura</label>
                <input type="text" id="dd-total-invoice" class="form-input text-xs font-mono bg-gray-50 text-gray-600" disabled value="$ 0">
              </div>
              <div class="form-group">
                <label class="form-label text-xs font-semibold text-gray-700">Saldo Disponible</label>
                <input type="text" id="dd-balance-invoice" class="form-input text-xs font-mono bg-emerald-50 text-emerald-800 font-semibold border-emerald-200" disabled value="$ 0">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label text-xs font-semibold text-gray-700">Valor a Distribuir ($) *</label>
              <input type="number" id="dd-amount-distribute" class="form-input text-sm font-mono font-bold text-blue-900" min="1" value="0">
              <p class="text-[11px] text-gray-400 mt-1">Monto total que será prorrateado entre los empleados.</p>
            </div>

            <div class="form-group">
              <label class="form-label text-xs font-semibold text-gray-700">Soporte / N° de Factura *</label>
              <input type="text" id="dd-support" class="form-input text-xs font-mono" placeholder="Ej: FC-00000001, DSE-320...">
            </div>

            <div class="form-group">
              <label class="form-label text-xs font-semibold text-gray-700">Descripción de la Novedad</label>
              <textarea id="dd-desc" class="form-input text-xs" rows="2" placeholder="Ej: Dotación de calzado y vestido de labor período 2..."></textarea>
            </div>
          </div>
        </div>

        <!-- Columna derecha: Empleados y Distribución -->
        <div class="lg:col-span-2 space-y-4">
          <div class="bg-white rounded-2xl border p-5 shadow-sm" style="border-color:#EAF2F8">
            <div class="flex flex-wrap justify-between items-center border-b pb-3 mb-3 gap-2">
              <div>
                <h4 class="font-bold text-gray-800 text-sm flex items-center">
                  <i class="fas fa-users mr-2 text-emerald-600"></i>Empleados Beneficiarios
                </h4>
                <p class="text-[11px] text-gray-500">
                  CST Art. 230: Obligatorio para trabajadores con salario ≤ 2 SMMLV (${fmt(w)}).
                </p>
              </div>
              <div class="text-right">
                <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200" id="dd-selected-count">
                  0 seleccionados
                </span>
              </div>
            </div>

            <div class="flex flex-wrap gap-2 mb-3 items-center">
              <div class="relative flex-1 min-w-[200px]">
                <input id="dd-emp-search" class="form-input text-xs pl-8" placeholder="Buscar por nombre o documento...">
                <i class="fas fa-search absolute left-3 top-2.5 text-gray-400 text-xs"></i>
              </div>
              <button class="btn btn-outline btn-sm text-xs font-medium" id="dd-btn-select-cst" type="button" title="Selecciona automáticamente quienes devengan hasta 2 SMMLV">
                <i class="fas fa-shield-halved mr-1 text-emerald-600"></i>Solo con Derecho CST
              </button>
              <button class="btn btn-outline btn-sm text-xs" id="dd-btn-select-all" type="button">Todos</button>
              <button class="btn btn-outline btn-sm text-xs" id="dd-btn-deselect-all" type="button">Ninguno</button>
              <button class="btn btn-outline btn-sm text-xs text-blue-700 border-blue-200 hover:bg-blue-50" id="dd-btn-equidistribute" type="button" title="Repartir el valor en partes iguales">
                <i class="fas fa-scale-balanced mr-1"></i>Equidistribuir
              </button>
            </div>

            <div class="overflow-y-auto border rounded-xl" style="max-height: 320px; border-color:#F0F0F0">
              <table class="data-table text-xs text-left w-full" id="dd-emp-table">
                <thead class="bg-gray-50 text-gray-600 font-semibold sticky top-0 border-b">
                  <tr>
                    <th width="40" class="text-center p-2">Sel.</th>
                    <th class="p-2">Documento</th>
                    <th class="p-2">Nombre Empleado</th>
                    <th class="p-2">Criterio Legal CST</th>
                    <th width="150" class="p-2 text-right">Valor Asignado ($)</th>
                  </tr>
                </thead>
                <tbody id="dd-emp-list" class="divide-y divide-gray-100">
                  ${y.map(c=>{const E=p[c.id]||{salary:0,qualifies:!0};return`
                      <tr class="emp-row hover:bg-slate-50 transition-colors" data-name="${esc(c.name.toLowerCase())}" data-doc="${esc(c.doc_number||"")}" data-cst="${E.qualifies?"1":"0"}">
                        <td class="text-center p-2">
                          <input type="checkbox" class="dd-emp-checkbox" value="${esc(c.id)}">
                        </td>
                        <td class="p-2 font-mono text-gray-600">${esc(c.doc_number||"—")}</td>
                        <td class="p-2 font-semibold text-gray-800">${esc(c.name)}</td>
                        <td class="p-2">
                          ${E.qualifies?'<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"><i class="fas fa-check text-[9px]"></i>≤ 2 SMMLV (Aplica)</span>':'<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500 border border-slate-200">> 2 SMMLV (Opcional)</span>'}
                        </td>
                        <td class="p-2 text-right">
                          <input type="number" class="dd-emp-amount form-input form-input-sm text-right text-xs py-1 px-2 w-32 font-mono font-bold text-slate-700 inline-block" data-emp-id="${esc(c.id)}" value="0" min="0" step="100" disabled>
                        </td>
                      </tr>
                    `}).join("")}
                </tbody>
              </table>
            </div>

            <!-- Tarjeta de Cuadre y Proyección -->
            <div class="mt-4 p-4 rounded-xl border bg-slate-50 space-y-3" style="border-color:#E2E8F0">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div class="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                  <span class="text-[11px] text-slate-500 block uppercase font-bold tracking-wider">Valor a Distribuir:</span>
                  <span class="text-base font-bold text-slate-800 font-mono" id="dd-summary-target">$ 0</span>
                </div>
                <div class="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                  <span class="text-[11px] text-slate-500 block uppercase font-bold tracking-wider">Total Asignado:</span>
                  <span class="text-base font-bold text-blue-900 font-mono" id="dd-summary-assigned">$ 0</span>
                </div>
                <div class="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                  <span class="text-[11px] text-slate-500 block uppercase font-bold tracking-wider">Diferencia / Saldo:</span>
                  <span class="text-base font-bold text-emerald-600 font-mono" id="dd-summary-diff">$ 0</span>
                </div>
              </div>
              <div id="dd-summary-reconciliation-msg" class="text-xs p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-between">
                <span><i class="fas fa-check-circle mr-1 text-emerald-600"></i>Montos cuadrados al 100%.</span>
                <span class="text-[11px] text-emerald-700 font-semibold" id="dd-unit-projection-info"></span>
              </div>
              <p class="text-[11px] text-gray-500">
                <i class="fas fa-info-circle mr-1 text-blue-500"></i><strong>Efecto Contable:</strong> Crea una novedad por cada empleado de tipo "Dotación (Entrega en Especie)". Esta prestación no suma al valor neto en efectivo a pagar al trabajador, pero se transmite en el XML de Nómina Electrónica DIAN para deducibilidad tributaria (E.T. Art. 107 y 108).
              </p>
            </div>

            <div class="mt-5 flex justify-end gap-2 border-t pt-4">
              <button class="btn btn-outline" id="dd-btn-cancel" type="button">Cancelar</button>
              <button class="btn btn-primary" id="dd-btn-process" type="button">
                <i class="fas fa-share-nodes mr-1.5"></i>Distribuir y Crear Novedades
              </button>
            </div>
          </div>
        </div>
      </div>
    `;const g=$("#dd-supplier"),N=$("#dd-supplier-filter"),v=$("#dd-invoice"),I=$("#dd-total-invoice"),L=$("#dd-balance-invoice"),k=$("#dd-amount-distribute"),m=$("#dd-support"),D=$("#dd-desc"),S=$("#dd-invoice-status-banner"),O=$("#dd-btn-manual-toggle"),C=$("#dd-summary-target"),R=$("#dd-summary-assigned"),B=$("#dd-summary-diff"),j=$("#dd-summary-reconciliation-msg"),q=$("#dd-unit-projection-info"),J=$("#dd-selected-count");let G=[],re=!1;N==null||N.addEventListener("input",()=>{const c=N.value.toLowerCase().trim();g.querySelectorAll("option").forEach(z=>{if(!z.value)return;const P=z.getAttribute("data-name")||"",F=z.getAttribute("data-doc")||"",V=P.includes(c)||F.includes(c);z.style.display=V?"":"none"})});const ne=c=>{re=c,c?(O.textContent="Volver a selector de facturas",v.disabled=!0,v.innerHTML='<option value="__manual__">📝 Modo Manual Activo (Caja Menor / Externo)</option>',m.removeAttribute("readonly"),I.value="$ 0 (Manual)",L.value="N/A",S.className="text-xs p-2.5 rounded-xl border mt-2 bg-amber-50 text-amber-800 border-amber-200 block",S.innerHTML='<i class="fas fa-keyboard mr-1"></i><strong>Modo Manual:</strong> Ingresa el número de comprobante/soporte y el valor total a distribuir.',m.focus()):(O.textContent="Digitar soporte manual",v.disabled=!1,g.value?g.dispatchEvent(new Event("change")):(v.innerHTML='<option value="">-- Selecciona primero un tercero --</option>',v.disabled=!0,S.className="hidden"))};O==null||O.addEventListener("click",()=>{ne(!re)});const ce=(c=!1)=>{const E=Number((k==null?void 0:k.value)||0),z=Array.from(document.querySelectorAll("#dd-emp-list .emp-row")).filter(X=>{const Z=X.querySelector(".dd-emp-checkbox");return Z&&Z.checked}),P=z.length;if(J.textContent=`${P} seleccionados`,c&&P>0&&E>0){const X=n(E/P);let Z=0;z.forEach((Y,H)=>{const ae=Y.querySelector(".dd-emp-amount");if(H===P-1){const M=n(E-Z);ae.value=String(Math.max(0,M))}else ae.value=String(X),Z=n(Z+X)})}let F=0;document.querySelectorAll("#dd-emp-list .emp-row").forEach(X=>{const Z=X.querySelector(".dd-emp-checkbox"),Y=X.querySelector(".dd-emp-amount");Z&&Z.checked?(Y.disabled=!1,F=n(F+Number(Y.value||0))):(Y.disabled=!0,Y.value="0")});const V=n(E-F);if(C.textContent=`$ ${fmt(E)}`,R.textContent=`$ ${fmt(F)}`,B.textContent=`$ ${fmt(Math.abs(V))}`,P>0&&E>0){const X=n(E/P);q.textContent=`Promedio: $ ${fmt(X)} / emp`}else q.textContent="";Math.abs(V)<.01&&E>0?(B.className="text-base font-bold text-emerald-600 font-mono",j.className="text-xs p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-between",j.innerHTML=`<span><i class="fas fa-check-circle mr-1 text-emerald-600"></i>Montos cuadrados exactamente al 100%.</span><span class="text-[11px] font-semibold">${q.textContent}</span>`):V>0?(B.className="text-base font-bold text-blue-700 font-mono",j.className="text-xs p-2 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 flex items-center justify-between",j.innerHTML=`<span><i class="fas fa-info-circle mr-1 text-blue-600"></i>Remanente por asignar: $ ${fmt(V)}. Usa el botón "Equidistribuir" para repartirlo parejo.</span>`):V<0?(B.className="text-base font-bold text-amber-700 font-mono",j.className="text-xs p-2 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 flex items-center justify-between",j.innerHTML=`<span><i class="fas fa-exclamation-triangle mr-1 text-amber-600"></i>El total asignado supera el valor a distribuir en $ ${fmt(Math.abs(V))}.</span>`):(B.className="text-base font-bold text-slate-600 font-mono",j.className="text-xs p-2 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-between",j.innerHTML='<span><i class="fas fa-info-circle mr-1"></i>Ingresa un valor a distribuir y selecciona los empleados beneficiarios.</span>')};g==null||g.addEventListener("change",async()=>{const c=g.value;if(c){re=!1,O.textContent="Digitar soporte manual",v.innerHTML='<option value="">⏳ Buscando facturas en compras, documentos soporte y contabilidad...</option>',v.disabled=!0,I.value="$ 0",L.value="$ 0",k.value="0",m.value="",D.value="",S.className="hidden",ce(!1);try{const[E,z,P,F,V]=await Promise.all([pb.listAll("purchase_invoices",{filter:`supplier_id = "${pb.escapeFilterValue(c)}"`,sort:"-date"}).catch(()=>[]),pb.listAll("support_documents",{filter:`supplier_id = "${pb.escapeFilterValue(c)}"`,sort:"-date"}).catch(()=>[]),pb.listAll("transactions",{filter:`third_party_id = "${pb.escapeFilterValue(c)}" && number ~ "FC-"`,sort:"-date"}).catch(()=>[]),pb.listAll("tx_lines",{filter:`third_party_id = "${pb.escapeFilterValue(c)}" && credit > 0`,fields:"tx_id,credit"}).catch(()=>[]),pb.listAll("payroll_novelties",{filter:'type = "DOTACION"',fields:"support_number,amount"}).catch(()=>[])]),X={};F.forEach(ae=>{X[ae.tx_id]=n((X[ae.tx_id]||0)+Number(ae.credit||0))});const Z={};V.forEach(ae=>{const M=(ae.support_number||"").trim();M&&(Z[M]=n((Z[M]||0)+Number(ae.amount||0)))});const Y=new Set,H=[];E.forEach(ae=>{var le;const M=(ae.number||ae.id).trim();M&&Y.add(M);const ee=Number(ae.total||ae.payable_total||0),se=n(Z[M]||0);H.push({id:ae.id,source:"purchase_invoices",sourceLabel:"Factura Compra",badgeClass:"bg-blue-100 text-blue-800",number:M,date:((le=ae.date)==null?void 0:le.slice(0,10))||"",total:ee,alreadyUsed:se,balance:Math.max(0,n(ee-se))})}),z.forEach(ae=>{var le;const M=(ae.number||ae.id).trim();M&&Y.add(M);const ee=Number(ae.total||0),se=n(Z[M]||0);H.push({id:ae.id,source:"support_documents",sourceLabel:"Doc. Soporte",badgeClass:"bg-purple-100 text-purple-800",number:M,date:((le=ae.date)==null?void 0:le.slice(0,10))||"",total:ee,alreadyUsed:se,balance:Math.max(0,n(ee-se))})}),P.forEach(ae=>{var le;const M=(ae.number||ae.id).trim();if(Y.has(M))return;Y.add(M);const ee=n(X[ae.id]||ae.cross_amount||0),se=n(Z[M]||0);H.push({id:ae.id,source:"transactions",sourceLabel:"Comprobante FC",badgeClass:"bg-emerald-100 text-emerald-800",number:M,date:((le=ae.date)==null?void 0:le.slice(0,10))||"",total:ee,alreadyUsed:se,balance:Math.max(0,n(ee-se))})}),G=H,H.length===0?(v.innerHTML=`
            <option value="">Sin facturas registradas en el sistema para este tercero</option>
            <option value="__manual__">📝 Usar modo manual (Caja Menor / Soporte Externo)</option>
          `,v.disabled=!1,S.className="text-xs p-2.5 rounded-xl border mt-2 bg-amber-50 text-amber-800 border-amber-200 block",S.innerHTML='<i class="fas fa-circle-info mr-1"></i>No hay facturas registradas para este proveedor. Puedes usar la opción <strong>"Digitar soporte manual"</strong>.'):(v.innerHTML='<option value="">-- Selecciona una factura o documento --</option>'+H.map(ae=>{const M=ae.balance<=0?" [AGOTADA 100%]":ae.alreadyUsed>0?` [Disp: $${fmt(ae.balance)}]`:"";return`<option value="${esc(ae.id)}" data-number="${esc(ae.number)}" data-total="${ae.total}" data-balance="${ae.balance}" data-used="${ae.alreadyUsed}" data-source="${ae.sourceLabel}">
                [${ae.sourceLabel}] ${esc(ae.number)} — Total: $${fmt(ae.total)}${M} (${ae.date})
              </option>`}).join("")+'<option value="__manual__">📝 [Ingreso Manual] Digitar soporte y valor libremente</option>',v.disabled=!1)}catch(E){v.innerHTML='<option value="">Error al cargar facturas</option><option value="__manual__">📝 Continuar con ingreso manual</option>',v.disabled=!1,showToast(`Error al cargar facturas: ${E.message}`,"error")}}}),v==null||v.addEventListener("change",()=>{const c=v.value;if(!c){I.value="$ 0",L.value="$ 0",k.value="0",m.value="",D.value="",S.className="hidden",ce(!1);return}if(c==="__manual__"){ne(!0);return}const E=v.options[v.selectedIndex],z=E.getAttribute("data-number")||"",P=Number(E.getAttribute("data-total")||0),F=Number(E.getAttribute("data-balance")||0),V=Number(E.getAttribute("data-used")||0),X=E.getAttribute("data-source")||"Factura";I.value=`$ ${fmt(P)}`,L.value=`$ ${fmt(F)}`,m.value=z,D.value=`Distribución de Dotación según ${X} N° ${z}`;const Z=F>0?F:P;k.value=String(Z),S.className="text-xs p-2.5 rounded-xl border mt-2 bg-blue-50/70 text-blue-900 border-blue-200 block",S.innerHTML=`
        <div class="flex flex-wrap justify-between items-center gap-2">
          <div>
            <strong>${X}: ${z}</strong>
            <div class="text-[11px] text-blue-700">Total: $ ${fmt(P)} | Ya Distribuido: $ ${fmt(V)}</div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${F>0?"bg-emerald-100 text-emerald-800":"bg-red-100 text-red-800"}">
            Saldo Disponible: $ ${fmt(F)}
          </span>
        </div>
      `,ce(!0)}),k==null||k.addEventListener("input",()=>{ce(!0)}),document.querySelectorAll(".dd-emp-checkbox").forEach(c=>{c.addEventListener("change",()=>{ce(!0)})}),document.querySelectorAll(".dd-emp-amount").forEach(c=>{c.addEventListener("input",()=>{ce(!1)})}),(a=$("#dd-btn-equidistribute"))==null||a.addEventListener("click",()=>{ce(!0)});const K=$("#dd-emp-search");K==null||K.addEventListener("input",()=>{const c=K.value.toLowerCase().trim();document.querySelectorAll("#dd-emp-list .emp-row").forEach(E=>{const z=E.getAttribute("data-name")||"",P=E.getAttribute("data-doc")||"",F=z.includes(c)||P.includes(c);E.style.display=F?"":"none"})}),(s=$("#dd-btn-select-cst"))==null||s.addEventListener("click",()=>{document.querySelectorAll("#dd-emp-list .emp-row").forEach(c=>{const E=c.querySelector(".dd-emp-checkbox"),z=c.getAttribute("data-cst")==="1";E.checked=z}),ce(!0),showToast("Seleccionados los empleados con salario ≤ 2 SMMLV (CST Art. 230)","info")}),(r=$("#dd-btn-select-all"))==null||r.addEventListener("click",()=>{document.querySelectorAll(".dd-emp-checkbox").forEach(c=>{c.checked=!0}),ce(!0)}),(t=$("#dd-btn-deselect-all"))==null||t.addEventListener("click",()=>{document.querySelectorAll(".dd-emp-checkbox").forEach(c=>{c.checked=!1}),ce(!1)}),(i=$("#dd-btn-cancel"))==null||i.addEventListener("click",()=>{navigate("nomina-novedades")}),(d=$("#dd-btn-process"))==null||d.addEventListener("click",async()=>{const c=$("#dd-period"),E=c.value,z=m.value.trim(),P=D.value.trim(),F=Array.from(document.querySelectorAll("#dd-emp-list .emp-row")).filter(Y=>{const H=Y.querySelector(".dd-emp-checkbox");return H&&H.checked});if(!E)return showToast("Selecciona un período de nómina target","warning");if(!z)return showToast("Ingresa el número de soporte o factura","warning");if(!F.length)return showToast("Selecciona al menos un empleado beneficiario","warning");const V=[];let X=0;for(const Y of F){const H=Y.querySelector(".dd-emp-checkbox"),ae=Y.querySelector(".dd-emp-amount"),M=Number((ae==null?void 0:ae.value)||0);if(M<=0)return showToast("Todos los empleados seleccionados deben tener un monto asignado mayor a cero","warning");V.push({empId:H.value,amount:M}),X=n(X+M)}const Z=$("#dd-btn-process");Z&&(Z.disabled=!0,Z.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Procesando novedades...');try{const Y=c.options[c.selectedIndex],H=Y.getAttribute("data-start")||"",ae=Y.getAttribute("data-end")||"";for(const M of V)await pb.create("payroll_novelties",{period_id:E,employee_id:M.empId,type:"DOTACION",date_from:H,date_to:ae||void 0,qty:0,amount:M.amount,support_number:z||void 0,description:P||void 0,status:"draft"});showToast(`¡Distribución completada! Se crearon ${V.length} novedades de dotación por un total de $ ${fmt(X)}.`,"success"),navigate("nomina-novedades")}catch(Y){showToast(`Error al distribuir dotaciones: ${Y.message}`,"error"),Z&&(Z.disabled=!1,Z.innerHTML='<i class="fas fa-share-nodes mr-1.5"></i>Distribuir y Crear Novedades')}})}catch(l){e.innerHTML=`<div class="p-8 text-center text-red-500 font-bold">${esc(l.message)}</div>`}}window.renderNominaDistribucionDotacionPage=ss;window._openPayPlanillaModal=as;window._savePayPlanilla=os;window._openPayPayrollModal=ho;window._savePayPayroll=ts;const ns=1423500,ga=2e5;function Dt(e,o){if(!e||!o||e>o)return 0;const[a,s,r]=e.split("-").map(Number),[t,i,d]=o.split("-").map(Number),l=Math.min(r,30),b=d===31?30:d;return Math.max(0,(t-a)*360+(i-s)*30+(b-l)+1)}function wo(e){return e.toISOString().slice(0,10)}function eo(){return wo(new Date)}function Zt(e){const o=new Date(e+"T00:00:00"),a=o.getMonth()+1,s=o.getFullYear();return a<=6?`${s}-01-01`:`${s}-07-01`}function is(e,o){const[a,s,r]=e.split("-").map(Number),[t,i,d]=o.split("-").map(Number);let l=t-a;return(i<s||i===s&&d<r)&&l--,Math.max(0,l)}function rs(e){const{hire_date:o,settlement_date:a,basic_salary:s,apply_transport:r,smmlv:t,contract_type:i,pending_salary_days:d,extra_deductions:l,include_indemnity:b,vacation_days_pending:_,prima_days_pending:h,transport_allowance:w=ga,base_cesantias_override:y,base_prima_override:f,base_vacaciones_override:A,variable_salary_breakdown:x}=e,p=n,T=i==="INTEGRAL"||i==="SALARIO_INTEGRAL",g=s<=t*2&&!T,N=(r||g)&&g?w||ga:0,v=p(s+N),I=r&&!T?w||ga:0,L=y!==void 0&&y>0?p(y+I):v,k=f!==void 0&&f>0?p(f+I):v,m=A!==void 0&&A>0?p(A):s,D=Zt(a),S=a.slice(0,4)+"-01-01",O=o>S?o:S,C=o>D?o:D,R=Dt(O,a),B=Dt(C,a),j=h!==void 0&&!isNaN(h)?Math.max(0,h):B,q=_,J=p(L*R/360),G=p(J*R*.12/360),re=p(k*j/360),ne=p(m/30*q),ce=p(s/30*d),K=p(N/30*d),c=p(ce),E=p(c*.04),z=p(c*.04);let P=0;if(b&&s>0){const H=is(o,a),ae=Dt(a,wo(new Date(new Date(o).setFullYear(new Date(o).getFullYear()+H+1))));if(i==="TERMINADO_FIJO")P=p(s/30*Math.max(0,ae));else{const M=s<t*10;if(H<1)P=p(s/30*30);else{const ee=p(s/30*30),se=p(M?s/30*20*(H-1):s/30*40*(H-1));P=p(ee+se)}}}const F=p(ce+K+J+G+re+ne+P),V=p(E+z+l),X=p(F-V),Z=p(ce+ne),Y=p(Z*.04);return{daysCesantias:R,daysPrima:j,daysPrimaCalculated:B,daysVacaciones:q,pending_salary_days:d,pendingSalary:ce,pendingTransport:K,cesantias:J,interesesCes:G,prima:re,vacaciones:ne,indemnity:P,transport:N,basePrest:v,baseCesantias:L,basePrima:k,baseVacaciones:m,variable_salary_breakdown:x,healthDed:E,pensionDed:z,baseCajaComp:Z,cajaComp:Y,totalEarnings:F,totalDeductions:V,netPay:X}}async function ls(e,o,a,s=""){var r;try{const t=o.length>=4?o.slice(0,4):o,i=`${t}-01-01`,d=o.length>=10?Zt(o):i,l=await pb.listAll("payroll_lines",{filter:`employee_id="${pb.escapeFilterValue(e)}"`,expand:"period_id"}),b=l.filter(p=>{var g,N;const T=((N=(g=p.expand)==null?void 0:g.period_id)==null?void 0:N.date_from)||"";return T>=i&&T<`${Number(t)+1}-01-01`}),_=l.filter(p=>{var g,N;const T=((N=(g=p.expand)==null?void 0:g.period_id)==null?void 0:N.date_from)||"";return T>=d&&T<`${Number(t)+1}-01-01`}),h=l,w=n(b.reduce((p,T)=>p+(Number(T.cesantias)||0),0)),y=n(b.reduce((p,T)=>p+(Number(T.intereses_ces)||0),0)),f=n(_.reduce((p,T)=>p+(Number(T.prima)||0),0)),A=n(h.reduce((p,T)=>p+(Number(T.vacaciones)||0),0));let x=f;try{let p="";if(a&&a.length>0){const T=a.filter(N=>N.active!==!1&&N.concept==="prima"&&N.side==="credit"),g=T.find(N=>N.employee_id===e);if(g!=null&&g.account_id)p=g.account_id;else if(s){const N=T.find(v=>v.group_id===s&&!v.employee_id);N!=null&&N.account_id&&(p=N.account_id)}if(!p){const N=T.find(v=>!v.employee_id&&!v.group_id);p=(N==null?void 0:N.account_id)||((r=T[0])==null?void 0:r.account_id)||""}}if(!p){const T=await pb.listAll("accounts",{filter:'code ~ "261020"',limit:1}).catch(()=>[]);T.length>0&&(p=T[0].id)}if(p){const T=await pb.listAll("tx_lines",{filter:`account_id="${pb.escapeFilterValue(p)}" && third_party_id="${pb.escapeFilterValue(e)}"`,ignoreBranch:!0}).catch(()=>[]);if(T.length>0){const g=T.reduce((I,L)=>I+(Number(L.credit)||0),0),N=T.reduce((I,L)=>I+(Number(L.debit)||0),0),v=Math.max(0,n(g-N));v>0?x=f>0?Math.min(f,v):v:f>0&&N>0&&v===0&&(x=0)}}}catch{}return{cesantias:w,intereses_ces:y,prima:x,vacaciones:A}}catch{return{cesantias:0,intereses_ces:0,prima:0,vacaciones:0}}}function Eo(e,o,a,s,r,t,i,d,l="",b=""){const _=n,h=[],w=[],y=p=>`Liquidación Definitiva ${t} - ${p}`;function f(p,T){var I;const g=(a||[]).filter(L=>L.active!==!1&&L.concept===p&&L.side===T),N=g.find(L=>L.employee_id===s);if(N!=null&&N.account_id)return N.account_id;if(l){const L=g.find(k=>k.group_id===l&&!k.employee_id);if(L!=null&&L.account_id)return L.account_id}const v=g.find(L=>!L.employee_id&&!L.group_id);return v!=null&&v.account_id?v.account_id:((I=g[0])==null?void 0:I.account_id)||""}function A(p,T,g,N,v="",I="",L=""){if(!(T<=0&&g<=0)){if(!p){I&&!w.includes(I)&&w.push(I);return}h.push({account_id:p,debit:_(T),credit:_(g),description:N,third_party_id:v||void 0,cross_doc_ref:L||void 0})}}function x(p,T,g,N){if(T<=0)return;const v=f(p,"credit"),I=f(p,"debit"),L=_(Math.min(T,Math.max(0,g))),k=_(T-L),m=_(g-L);L>0&&A(v,L,0,y(`Cancelación Provisión ${N}`),s,`${p} (Pasivo)`),k>0&&A(I,k,0,y(`Gasto ${N} no provisionado`),s,`${p} (Gasto)`),m>0&&A(v,m,0,y(`Ajuste Sobreprovisión ${N}`),s,`${p} (Pasivo)`),m>0&&A(I,0,m,y(`Reintegro Sobreprovisión ${N}`),s,`${p} (Gasto)`)}if((e.pendingSalary||0)>0){const p=f("salary_base","debit");A(p,e.pendingSalary,0,y("Salario Pendiente"),s,"salary_base (Gasto)")}if((e.pendingTransport||0)>0){const p=f("transport_allowance","debit");A(p,e.pendingTransport,0,y("Auxilio Transporte Pendiente"),s,"transport_allowance (Gasto)")}if(x("cesantias",e.cesantias||0,o.cesantias||0,"Cesantías"),x("intereses_ces",e.interesesCes||0,o.intereses_ces||0,"Intereses Cesantías"),x("prima",e.prima||0,o.prima||0,"Prima de Servicios"),x("vacaciones",e.vacaciones||0,o.vacaciones||0,"Vacaciones"),(e.indemnity||0)>0){const p=f("salary_base","debit");A(p,e.indemnity,0,y("Indemnización Art.64 CST"),s,"indemnizacion (Gasto)")}if((e.healthDed||0)>0){const p=f("deduction_health","credit");A(p,0,e.healthDed,y("Deducción Salud Empleado"),i||s,"deduction_health (Pasivo EPS)")}if((e.pensionDed||0)>0){const p=f("deduction_pension","credit");A(p,0,e.pensionDed,y("Deducción Pensión Empleado"),d||s,"deduction_pension (Pasivo Pensión)")}if((e.otherDeductions||0)>0){const p=f("deduction_other","credit")||f("cxc","credit");A(p,0,e.otherDeductions,y("Otras Deducciones / Descuentos"),s,"deduction_other (Pasivo/CxC)")}if((e.cajaComp||0)>0){const p=f("caja_comp","debit")||f("salary_base","debit"),T=f("caja_comp","credit")||f("deduction_other","credit");A(p,e.cajaComp,0,y("Gasto Caja Compensación Vacaciones Retiro (4%)"),s,"caja_comp (Gasto)"),A(T,0,e.cajaComp,y("Caja Compensación por Pagar (4%)"),s,"caja_comp (Pasivo)")}if((e.netPay||0)>0){const p=f("net_pay","credit");A(p,0,e.netPay,y("Neto a Pagar Liquidación Definitiva"),s,"net_pay (Pasivo Salarios)")}return h.missingAccounts=w,h}async function $o(e){var o,a,s;try{let r=e;if(typeof e=="string"&&(r=await pb.get("payroll_settlements",e,{expand:"employee_id"})),!r)throw new Error("No se encontró el registro de liquidación.");let t=(o=r.expand)==null?void 0:o.employee_id;if(!t&&r.employee_id&&typeof r.employee_id=="string")try{t=await pb.get("third_parties",r.employee_id)}catch{}t=t||(typeof r.employee_id=="object"?r.employee_id:{});const i=t.name||r.employee_name||"Empleado",d=t.doc_number||"",[l,b]=await Promise.all([((a=API.getSetting)==null?void 0:a.call(API,"company_name").catch(()=>"EMPRESA"))??"EMPRESA",((s=API.getSetting)==null?void 0:s.call(API,"company_nit").catch(()=>""))??""]),_=l||"EMPRESA",h=b||"",w=B=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(B||0),y={RENUNCIA_VOLUNTARIA:"Renuncia Voluntaria",DESPIDO_SIN_JUSTA_CAUSA:"Despido Sin Justa Causa (Aplica Indemnización Art. 64 CST)",TERMINACION_JUSTA_CAUSA:"Terminación con Justa Causa (Art. 62 CST)",VENCIMIENTO_CONTRATO:"Vencimiento del Plazo / Obra o Labor",JUBILACION:"Reconocimiento de Pensión / Jubilación",MUTUO_ACUERDO:"Mutuo Acuerdo entre las Partes",FALLECIMIENTO:"Fallecimiento del Trabajador"},f=Number(r.basic_salary||0),A=Number(r.pending_salary_amount||0),x=Number(r.pending_transport_amount||0),p=Number(r.severance_amount||0),T=Number(r.severance_interest_amount||0),g=Number(r.bonus_amount||0),N=Number(r.vacation_amount||0),v=Number(r.indemnity_amount||0),I=Number(r.total_earnings||A+x+p+T+g+N+v),L=Number(r.health_deduction||0),k=Number(r.pension_deduction||0),m=Number(r.other_deductions||0),D=Number(r.total_deductions||L+k+m),S=Number(r.net_pay||I-D),O=[A>0?[`Salario días pendientes (${r.pending_salary_days||0} días)`,A]:null,x>0?["Auxilio de Transporte pendiente",x]:null,p>0?[`Cesantías (${r.severance_days||0} días)`,p]:null,T>0?["Intereses sobre Cesantías (12% anual)",T]:null,g>0?[`Prima de Servicios (${r.bonus_days||0} días)`,g]:null,N>0?[`Vacaciones compensadas (${r.vacation_days||0} días)`,N]:null,v>0?["Indemnización por Despido Injustificado (Art. 64 CST)",v]:null].filter(Boolean),C=`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">
      <title>Acta de Liquidación - ${esc(i)}</title>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 12px; color: #111; margin: 35px; line-height: 1.4; }
        h2, h3 { text-align: center; margin: 4px 0; }
        .header { border-bottom: 2px solid #0D2137; padding-bottom: 12px; margin-bottom: 16px; text-align: center; }
        .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px; margin-bottom: 14px; background: #F8FAFC; padding: 12px 16px; border-radius: 8px; border: 1px solid #E2E8F0; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #CBD5E1; padding: 7px 10px; }
        th { background: #F1F5F9; color: #1E293B; font-weight: 600; }
        .text-right { text-align: right; }
        .total-row { font-weight: bold; background: #E2E8F0; color: #0F172A; }
        .net-row { font-size: 13px; font-weight: bold; background: #DCFCE7; color: #166534; }
        .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; margin-top: 55px; }
        .sig-line { border-top: 1px solid #000; text-align: center; padding-top: 8px; font-size: 11px; }
        @media print {
          body { margin: 15mm; }
          button { display: none; }
        }
      </style>
    </head><body>
      <div class="header">
        <h2 style="color:#0D2137;margin-bottom:2px">${esc(_)}</h2>
        ${h?`<p style="font-size:11px;color:#64748B;margin:0 0 6px">NIT: ${esc(h)}</p>`:""}
        <h3 style="color:#1E293B">ACTA DE LIQUIDACIÓN DEFINITIVA Y FINIQUITO DE CONTRATO</h3>
        <p style="font-size:11px;color:#64748B;margin:2px 0 0">Conforme al Código Sustantivo del Trabajo (Colombia)</p>
      </div>

      <div class="grid2">
        <div><strong>Trabajador:</strong> ${esc(i)}</div>
        <div><strong>Identificación:</strong> ${esc(d||"—")}</div>
        <div><strong>Fecha de Ingreso:</strong> ${esc(r.hire_date||"—")}</div>
        <div><strong>Fecha de Retiro:</strong> ${esc(r.settlement_date||"—")}</div>
        <div><strong>Motivo Terminación:</strong> ${esc(y[r.reason]||r.reason||"—")}</div>
        <div><strong>Tipo de Contrato:</strong> ${esc(r.contract_type||"INDEFINIDO")}</div>
        <div><strong>Salario Base Mensual:</strong> ${w(f)}</div>
        <div><strong>Base Prestaciones:</strong> ${w(Number(r.base_prestaciones||f))}</div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Concepto</th>
            <th class="text-right" style="width:140px">Devengado</th>
            <th class="text-right" style="width:140px">Deducción</th>
          </tr>
        </thead>
        <tbody>
          ${O.map(([B,j])=>`<tr><td>${B}</td><td class="text-right">${w(j)}</td><td class="text-right text-gray-400">—</td></tr>`).join("")}
          <tr class="total-row"><td>TOTAL DEVENGADO</td><td class="text-right">${w(I)}</td><td></td></tr>
          ${L>0?`<tr><td>Deducción Salud Empleado (4%)</td><td></td><td class="text-right">${w(L)}</td></tr>`:""}
          ${k>0?`<tr><td>Deducción Pensión Empleado (4%)</td><td></td><td class="text-right">${w(k)}</td></tr>`:""}
          ${m>0?`<tr><td>Otras Deducciones / Préstamos / Descuentos</td><td></td><td class="text-right">${w(m)}</td></tr>`:""}
          <tr class="total-row"><td>TOTAL DEDUCCIONES</td><td></td><td class="text-right">${w(D)}</td></tr>
          <tr class="net-row"><td colspan="2">VALOR NETO A PAGAR AL TRABAJADOR</td><td class="text-right">${w(S)}</td></tr>
        </tbody>
      </table>

      <p style="margin-top:16px;font-size:11px;color:#475569;text-align:justify;line-height:1.5">
        Con el pago de la suma neta indicada en la presente acta, el trabajador declara de manera expresa y libre que ha recibido a entera satisfacción el importe total de sus salarios, horas extras, prestaciones sociales legales (cesantías, intereses a las cesantías, prima de servicios), vacaciones compensadas y cualquier otra acreencia o indemnización dimanante del contrato de trabajo que los unió, declarando a la empresa a <strong>PAZ Y SALVO</strong> por todo concepto laboral.
      </p>

      <div class="signatures">
        <div class="sig-line"><strong>EMPLEADOR</strong><br/>Firma y Sello / Representante Legal</div>
        <div class="sig-line"><strong>TRABAJADOR</strong><br/>${esc(i)}<br/>C.C. ${esc(d||"—")}</div>
      </div>
    </body></html>`,R=window.open("","_blank");R&&(R.document.write(C),R.document.close(),R.focus(),setTimeout(()=>R.print(),250))}catch(r){showToast(`Error al generar acta: ${r.message}`,"error")}}window._printSettlementActa=$o;async function ds(e){var o,a,s,r,t,i,d,l,b,_,h;e.innerHTML='<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando módulo...</div>';try{const[w,y,{config:f},A]=await Promise.all([pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}),pb.listAll("payroll_settlements",{filter:'status="approved"'}).catch(()=>[]),Ye(),API.getTxTypes().catch(()=>[])]),x=new Set(y.map(P=>P.employee_id)),p=w.filter(P=>!!P.active&&!x.has(P.id)),T=["LQ","NM","NC","NA","CE"],g=A.filter(P=>T.includes(P.code)||(P.name||"").toLowerCase().includes("nómin")||(P.name||"").toLowerCase().includes("liquid")),N=A.filter(P=>!g.some(F=>F.id===P.id)),v=g.find(P=>P.code==="LQ")||g.find(P=>P.code==="NM")||A[0]||null;let I="";g.length>0&&(I+='<optgroup label="Comprobantes de Nómina y Liquidación">'+g.map(P=>`<option value="${esc(P.id)}" ${(v==null?void 0:v.id)===P.id?"selected":""}>${esc(P.code)} — ${esc(P.name)}</option>`).join("")+"</optgroup>"),N.length>0&&(I+='<optgroup label="Otros Comprobantes Contables">'+N.map(P=>`<option value="${esc(P.id)}" ${(v==null?void 0:v.id)===P.id?"selected":""}>${esc(P.code)} — ${esc(P.name)}</option>`).join("")+"</optgroup>");const L=Number(((o=f.company_rules)==null?void 0:o.smmlv)||ns),k=Number(((a=f.company_rules)==null?void 0:a.transport_allowance)??ga),m=window._pendingSettlementEmployeeId||"";if(window._pendingSettlementEmployeeId=null,m&&!p.some(P=>P.id===m)){const P=w.find(X=>X.id===m),F=x.has(m),V=P?F?`El empleado ${P.name} ya cuenta con una liquidación definitiva aprobada. El proceso solo se realiza una vez.`:`El contrato de ${P.name} ya está cerrado (empleado inactivo).`:"El empleado seleccionado no está disponible para liquidación.";setTimeout(()=>showToast(V,"warning"),150)}e.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="text-lg font-bold" style="color:#0D2137">Liquidación Definitiva y Cierre de Contrato</h3>
          <p class="text-sm" style="color:#6B7280">Finiquito de prestaciones sociales al retiro. Conforme al Código Sustantivo del Trabajo (Colombia).</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Formulario -->
        <div class="bg-white rounded-2xl border p-6" style="border-color:#F0F0F0">
          <h4 class="font-bold text-sm mb-4" style="color:#0D2137">Datos del Finiquito</h4>

          <div class="space-y-3">
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Empleado a liquidar *</label>
              <select id="sld-employee" class="w-full form-input text-sm">
                <option value="">${p.length>0?"-- Selecciona un empleado activo --":"-- No hay empleados activos pendientes de liquidar --"}</option>
                ${p.map(P=>`<option value="${esc(P.id)}" ${P.id===m?"selected":""}>${esc(P.name)} (${esc(P.doc_number||"")})</option>`).join("")}
              </select>
              <div class="flex justify-between items-center mt-1 text-xs text-gray-500">
                <span><i class="fas fa-shield-alt mr-1 text-emerald-600"></i>Solo empleados activos sin liquidación previa.</span>
                <span class="font-semibold text-indigo-700">${p.length} disponible${p.length===1?"":"s"}</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Fecha de Ingreso</label>
                <input type="date" id="sld-hire-date" class="w-full form-input text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Fecha de Retiro / Finiquito *</label>
                <input type="date" id="sld-settlement-date" class="w-full form-input text-sm" value="${eo()}" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Motivo de Terminación *</label>
              <select id="sld-reason" class="w-full form-input text-sm">
                <option value="RENUNCIA_VOLUNTARIA">Renuncia Voluntaria (Trabajador)</option>
                <option value="TERMINACION_JUSTA_CAUSA">Terminación con Justa Causa (Art. 62 CST)</option>
                <option value="DESPIDO_SIN_JUSTA_CAUSA">Despido Sin Justa Causa (Aplica Indemnización Art. 64 CST)</option>
                <option value="VENCIMIENTO_CONTRATO">Vencimiento del Plazo / Obra o Labor</option>
                <option value="JUBILACION">Reconocimiento de Pensión / Jubilación</option>
                <option value="MUTUO_ACUERDO">Mutuo Acuerdo entre las Partes</option>
                <option value="FALLECIMIENTO">Fallecimiento del Trabajador</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Días de salario pendientes del mes</label>
              <input type="number" id="sld-pending-days" class="w-full form-input text-sm" value="0" min="0" max="30" />
              <div id="sld-pending-days-hint">
                <span class="text-xs text-gray-400">Días laborados del mes en curso no liquidados previamente</span>
              </div>
            </div>

            <!-- Modalidad Salarial (Art. 253 CST: Salario Fijo vs Variable por Horas Extras) -->
            <div class="p-3.5 rounded-xl border border-amber-200 bg-amber-50/50 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-amber-950 flex items-center gap-1.5">
                  <i class="fas fa-coins text-amber-600"></i>Modalidad Salarial de Liquidación
                </span>
                <span class="badge" style="background:#FEF3C7;color:#92400E;font-size:10px;font-weight:700">Art. 253 & 306 CST</span>
              </div>

              <div class="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-700">
                <label class="flex items-center gap-1.5 cursor-pointer">
                  <input type="radio" name="sld-salary-mode" id="sld-mode-fixed" value="fixed" checked class="text-indigo-600 focus:ring-indigo-500" />
                  <span>Salario Fijo Contractual</span>
                </label>
                <label class="flex items-center gap-1.5 cursor-pointer">
                  <input type="radio" name="sld-salary-mode" id="sld-mode-variable" value="variable" class="text-indigo-600 focus:ring-indigo-500" />
                  <span class="font-bold text-amber-900">Salario Variable (Horas Extras / Novedades)</span>
                </label>
              </div>

              <!-- Contenedor interactivo de matriz mensual para Salario Variable -->
              <div id="sld-variable-salary-container" class="hidden space-y-3 pt-2 border-t border-amber-200/80">
                <div class="text-xs text-amber-900 leading-snug">
                  <p class="font-semibold mb-1">
                    <i class="fas fa-info-circle text-amber-600 mr-1"></i>Liquidación con Horas Extras Habituales no contabilizadas:
                  </p>
                  <p class="text-amber-800">
                    Conforme al Art. 253 del CST, las cesantías y vacaciones se liquidan sobre el <strong>promedio del último año</strong> (o fracción). La prima se liquida sobre el <strong>promedio del semestre actual</strong> (Art. 306 CST). Ingresa o pega el valor mensual devengado por horas extras.
                  </p>
                </div>

                <!-- Barra de Acciones de Entrada -->
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="sld-btn-paste-overtime" class="btn btn-outline btn-xs bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-50">
                    <i class="fas fa-paste mr-1 text-indigo-500"></i>Pegar desde Excel
                  </button>
                  <label class="btn btn-outline btn-xs bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50 cursor-pointer mb-0">
                    <i class="fas fa-file-csv mr-1 text-emerald-600"></i>Cargar CSV / Excel
                    <input type="file" id="sld-file-overtime" accept=".csv,.txt" class="hidden" />
                  </label>
                  <button type="button" id="sld-btn-template-overtime" class="btn btn-outline btn-xs bg-white text-gray-600 border-gray-200 hover:bg-gray-50">
                    <i class="fas fa-download mr-1"></i>Plantilla CSV
                  </button>
                  <button type="button" id="sld-btn-clear-overtime" class="btn btn-outline btn-xs bg-white text-red-600 border-red-200 hover:bg-red-50 ml-auto">
                    <i class="fas fa-eraser mr-1"></i>Limpiar
                  </button>
                </div>

                <!-- Tabla de los 12 meses -->
                <div class="border rounded-lg overflow-hidden bg-white max-h-60 overflow-y-auto" style="border-color:#E2E8F0">
                  <table class="w-full text-xs border-collapse">
                    <thead class="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
                      <tr>
                        <th class="p-1.5 text-left text-gray-600 font-semibold">Periodo (Mes)</th>
                        <th class="p-1.5 text-right text-gray-600 font-semibold">Salario Básico</th>
                        <th class="p-1.5 text-right text-amber-700 font-semibold">Horas Extras</th>
                        <th class="p-1.5 text-right text-gray-700 font-semibold">Total Devengado</th>
                        <th class="p-1.5 text-center text-gray-500 font-semibold">Semestre</th>
                      </tr>
                    </thead>
                    <tbody id="sld-overtime-table-body">
                      <!-- Render dinámico de filas de meses -->
                    </tbody>
                  </table>
                </div>

                <!-- Resumen de Promedios en Tiempo Real -->
                <div class="grid grid-cols-2 gap-2 text-xs">
                  <div class="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
                    <div class="text-emerald-800 font-medium text-[11px]">Promedio Devengado Último Año</div>
                    <div id="sld-avg-year-display" class="font-bold text-sm text-emerald-950">$0</div>
                    <div class="text-[10px] text-emerald-700 mt-0.5">Base Cesantías, Int. y Vacaciones (Art. 253 CST)</div>
                  </div>
                  <div class="p-2.5 rounded-lg bg-indigo-50 border border-indigo-200">
                    <div class="text-indigo-800 font-medium text-[11px]">Promedio Devengado Semestre Actual</div>
                    <div id="sld-avg-sem-display" class="font-bold text-sm text-indigo-950">$0</div>
                    <div class="text-[10px] text-indigo-700 mt-0.5">Base Prima de Servicios (Art. 306 CST)</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bloque interactivo de Vacaciones (Art. 186 CST) -->
            <div class="p-3.5 rounded-xl border border-sky-200 bg-sky-50/60 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-sky-950 flex items-center gap-1.5">
                  <i class="fas fa-umbrella-beach text-sky-600"></i>Cálculo Semiautomático de Vacaciones (Art. 186 CST)
                </span>
                <span id="sld-vac-earned-badge" class="badge" style="background:#E0F2FE;color:#0369A1;font-size:10px;font-weight:700">
                  0 días causados
                </span>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-medium text-gray-600 mb-1">Días ya disfrutados / pagados</label>
                  <input type="number" id="sld-vac-taken" class="w-full form-input text-sm bg-white" value="0" min="0" step="0.5" />
                  <span class="text-xs text-gray-400">Gozados en el contrato</span>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-blue-900 mb-1">Días pendientes a liquidar *</label>
                  <input type="number" id="sld-vac-days" class="w-full form-input text-sm font-bold text-blue-900 bg-white" value="0" min="0" step="0.01" />
                  <span class="text-xs text-gray-400">Días netos a compensar</span>
                </div>
              </div>

              <p id="sld-vac-hint" class="text-xs text-sky-900 leading-tight">
                Selecciona un empleado para calcular los días causados según el tiempo laborado.
              </p>
            </div>

            <!-- Bloque interactivo de Prima de Servicios (Art. 306 CST) -->
            <div class="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/60 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                  <i class="fas fa-award text-indigo-600"></i>Cálculo Semiautomático de Prima (Art. 306 CST)
                </span>
                <span id="sld-prima-earned-badge" class="badge" style="background:#EEF2FF;color:#4338CA;font-size:10px;font-weight:700">
                  0 días en semestre
                </span>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-medium text-gray-600 mb-1">Días ya cancelados en semestre</label>
                  <input type="number" id="sld-prima-taken" class="w-full form-input text-sm bg-white" value="0" min="0" step="1" />
                  <span class="text-xs text-gray-400">Pagados en nómina periódica</span>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-indigo-900 mb-1">Días pendientes a liquidar *</label>
                  <input type="number" id="sld-prima-days" class="w-full form-input text-sm font-bold text-indigo-900 bg-white" value="0" min="0" step="1" />
                  <span class="text-xs text-gray-400">Días netos de prima a pagar</span>
                </div>
              </div>

              <div id="sld-prima-hint" class="text-xs text-indigo-900 leading-tight">
                Selecciona un empleado para calcular los días de prima del semestre actual.
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Otras Deducciones al Empleado (COP)</label>
              <input type="number" id="sld-extra-ded" class="w-full form-input text-sm" value="0" min="0" />
              <span class="text-xs text-gray-400">Préstamos, embargos o libranzas a descontar del finiquito</span>
            </div>

            <!-- Parámetros de Contabilización Oficial del Finiquito -->
            <div class="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                  <i class="fas fa-file-invoice text-indigo-600"></i>Contabilización del Finiquito
                </span>
                <span class="badge" style="background:#E0E7FF;color:#3730A3;font-size:10px;font-weight:700">Libro Diario</span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-gray-700 mb-1">Tipo de Comprobante *</label>
                  <select id="sld-tx-type" class="w-full form-input text-sm bg-white font-medium">
                    ${I||'<option value="">Sin tipos disponibles</option>'}
                  </select>
                  <span class="text-xs text-gray-400">Tipo de documento contable</span>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-gray-700 mb-1">Fecha Contable *</label>
                  <input type="date" id="sld-tx-date" class="w-full form-input text-sm bg-white font-medium" value="${eo()}" />
                  <span class="text-xs text-gray-400">Fecha de registro en libros</span>
                </div>
              </div>
            </div>

            <div class="pt-1">
              <label class="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" id="sld-include-indemnity" class="rounded" />
                <span>Calcular Indemnización por Despido Injustificado (Art. 64 CST)</span>
              </label>
            </div>

            <button id="sld-btn-calc" class="w-full btn btn-primary mt-2">
              <i class="fas fa-calculator mr-2"></i>Calcular y Previsualizar Contabilización
            </button>
          </div>
        </div>

        <!-- Resultado del Cálculo y Previsualización -->
        <div class="bg-white rounded-2xl border p-6" style="border-color:#F0F0F0">
          <div id="sld-results">
            <div class="p-8 text-center text-gray-400">
              <i class="fas fa-file-invoice-dollar text-4xl mb-3 text-gray-300"></i>
              <p class="font-medium text-sm">Ingresa los datos y haz clic en "Calcular y Previsualizar Contabilización"</p>
              <p class="text-xs text-gray-400 mt-1">El sistema calculará las prestaciones y generará el asiento contable con cruce de provisiones y documento de referencia.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Historial de liquidaciones realizadas -->
      <div class="mt-6 bg-white rounded-2xl border p-6" style="border-color:#F0F0F0">
        <h4 class="font-bold text-sm mb-4" style="color:#0D2137">
          <i class="fas fa-history mr-2 text-indigo-500"></i>Historial de Liquidaciones Registradas
        </h4>
        <div id="sld-history">
          <p class="text-sm text-gray-400 text-center py-4"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando historial...</p>
        </div>
      </div>
    `;const D=document.getElementById("sld-employee"),S=document.getElementById("sld-hire-date"),O=document.getElementById("sld-reason"),C=document.getElementById("sld-include-indemnity"),R=async(P=!1)=>{var u;const F=D.value,V=S.value,X=(u=document.getElementById("sld-settlement-date"))==null?void 0:u.value,Z=document.getElementById("sld-vac-taken"),Y=document.getElementById("sld-vac-days"),H=document.getElementById("sld-vac-earned-badge"),ae=document.getElementById("sld-vac-hint");if(!F||!V||!X)return;const M=Dt(V,X),ee=Math.max(0,Math.round(M*15/360*100)/100);let se=Number((Z==null?void 0:Z.value)||0);if(P)try{se=(await pb.listAll("payroll_novelties",{filter:`employee_id="${pb.escapeFilterValue(F)}" && (type="VACACIONES" || type="VACACIONES_RETIRO")`})).reduce((me,W)=>me+(Number(W.qty)||0),0),Z&&(Z.value=String(se))}catch{}const le=Math.max(0,Math.round((ee-se)*100)/100);Y&&(Y.value=String(le)),H&&(H.textContent=`${ee} días causados`),ae&&(ae.innerHTML=`Tiempo laborado: <strong>${M} días</strong> | Causados por ley: <strong>${ee} d</strong> − Ya disfrutados: <strong>${se} d</strong> = <strong>${le} d</strong> a liquidar.`)},B=async(P=!1)=>{var Q;const F=D.value,V=S.value,X=(Q=document.getElementById("sld-settlement-date"))==null?void 0:Q.value,Z=document.getElementById("sld-prima-taken"),Y=document.getElementById("sld-prima-days"),H=document.getElementById("sld-prima-earned-badge"),ae=document.getElementById("sld-prima-hint");if(!F||!V||!X)return;const M=Zt(X),ee=V>M?V:M,se=Dt(ee,X);let le=Number((Z==null?void 0:Z.value)||0);if(P)try{const me=(await pb.listAll("payroll_lines",{filter:`employee_id="${pb.escapeFilterValue(F)}"`,expand:"period_id"})).filter(_e=>{var xe,Ee,ke,Oe;const fe=((Ee=(xe=_e.expand)==null?void 0:xe.period_id)==null?void 0:Ee.date_from)||"",ye=((Oe=(ke=_e.expand)==null?void 0:ke.period_id)==null?void 0:Oe.date_to)||"",U=yt(_e);return Number(U.prima_servicios||0)>0&&(fe>=M||ye>=M)}),W=await pb.listAll("payroll_novelties",{filter:`employee_id="${pb.escapeFilterValue(F)}" && type="PRIMA_SERVICIOS" && date_from >= "${M}"`}).catch(()=>[]);if(me.length>0||W.length>0){le=se,Z&&(Z.value=String(le));const _e=me.map(fe=>{var ye,U;return((U=(ye=fe.expand)==null?void 0:ye.period_id)==null?void 0:U.name)||"período"}).join(", ");ae&&(ae.innerHTML=`<div class="p-2 bg-amber-50 rounded border border-amber-200 text-amber-800 text-xs">
                <i class="fas fa-check-circle text-emerald-600 mr-1"></i>
                <strong>Pago previo detectado:</strong> Se identificó pago de Prima de Servicios en nómina ordinaria del semestre actual (${_e||"novedades"}). Días pendientes ajustados a <strong>0</strong> para evitar doble desembolso.
              </div>`)}else le=0,Z&&(Z.value="0")}catch{}const u=Math.max(0,se-le);Y&&(Y.value=String(u)),H&&(H.textContent=`${se} días en semestre`),ae&&le===0&&(ae.innerHTML=`Semestre actual (desde <strong>${ee}</strong> hasta <strong>${X}</strong>): <strong>${se} días causados</strong> − Días ya cancelados: <strong>${le} d</strong> = <strong>${u} días</strong> a liquidar.`)},j=async()=>{var ae,M;const P=D.value;if(!P)return;const F=p.find(ee=>ee.id===P);if(!F||!F.active){showToast("El contrato de este empleado ya está cerrado (empleado inactivo).","warning"),D.value="";return}const V=Ue(f,P),X=V.start_date||F.hire_date||F.date_hired||F.fecha_ingreso||"";X&&(S.value=X),V.contract_type&&(O.value=V.contract_type==="TERMINADO_FIJO"?"VENCIMIENTO_CONTRATO":"RENUNCIA_VOLUNTARIA"),V.end_date&&H&&!H.value&&(H.value=V.end_date);const Z=document.getElementById("sld-pending-days"),Y=document.getElementById("sld-pending-days-hint"),H=document.getElementById("sld-settlement-date");try{const ee=await pb.listAll("payroll_novelties",{filter:`employee_id="${pb.escapeFilterValue(P)}" && type="RETIRO"`,sort:"-date_from",limit:1});if(ee.length>0){const se=ee[0];if(se.date_from&&H){H.value=se.date_from;const Q=document.getElementById("sld-tx-date");Q&&Q.dataset.userEdited!=="true"&&(Q.value=se.date_from)}if(se.description){const Q=se.description.toLowerCase();Q.includes("sin justa causa")||Q.includes("injust")?(O.value="DESPIDO_SIN_JUSTA_CAUSA",C.checked=!0):Q.includes("justa causa")?(O.value="TERMINACION_JUSTA_CAUSA",C.checked=!1):Q.includes("venc")||Q.includes("obra")?(O.value="VENCIMIENTO_CONTRATO",C.checked=!1):Q.includes("mutuo")||Q.includes("acuerdo")?(O.value="MUTUO_ACUERDO",C.checked=!1):(Q.includes("pension")||Q.includes("jubila"))&&(O.value="JUBILACION",C.checked=!1)}const u=(await pb.listAll("payroll_lines",{filter:`employee_id="${pb.escapeFilterValue(P)}"`,expand:"period_id"})).find(Q=>{var W,_e,fe,ye;const te=(_e=(W=Q.expand)==null?void 0:W.period_id)==null?void 0:_e.date_from,me=(ye=(fe=Q.expand)==null?void 0:fe.period_id)==null?void 0:ye.date_to;return te&&me&&se.date_from>=te&&se.date_from<=me});u?(Z&&(Z.value="0"),Y&&(Y.innerHTML=`<div class="text-xs text-amber-800 bg-amber-50 p-2.5 rounded-lg mt-1 border border-amber-200"><i class="fas fa-check-circle mr-1 text-emerald-600"></i><strong>Novedad de Retiro detectada (${se.date_from}):</strong> El salario y auxilio hasta la fecha de retiro ya fueron liquidados en la nómina periódica ordinaria (<strong>${((M=(ae=u.expand)==null?void 0:ae.period_id)==null?void 0:M.name)||"período"}</strong>). Días de salario pendientes ajustados a <strong>0</strong> para no duplicar el pago.</div>`)):Y&&(Y.innerHTML=`<div class="text-xs text-indigo-800 bg-indigo-50 p-2.5 rounded-lg mt-1 border border-indigo-200"><i class="fas fa-info-circle mr-1 text-indigo-600"></i><strong>Novedad de Retiro (${se.date_from}):</strong> No se detectó liquidación ordinaria previa para este período. Ingresa los días de salario pendientes correspondientes a la fracción del mes.</div>`)}else Y&&(Y.innerHTML='<span class="text-xs text-gray-400">Días laborados del mes en curso no liquidados previamente</span>')}catch{}await R(!0),await B(!0),ce()};let q=[];const J=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],G=(P,F,V)=>{if(!F)return[];const[X,Z]=F.split("-").map(Number),Y=Zt(F),H=[],ae=P||`${X-1}-${String(Z).padStart(2,"0")}-01`,[M,ee]=ae.split("-").map(Number),se=Math.max(1,(X-M)*12+(Z-ee)+1),le=Math.min(12,Math.max(1,se));for(let u=le-1;u>=0;u--){let Q=Z-u,te=X;for(;Q<=0;)Q+=12,te-=1;const me=`${te}-${String(Q).padStart(2,"0")}`,_e=`${me}-01`>=Y||me===Y.slice(0,7),fe=q.find(ye=>ye.period===me);H.push({period:me,label:`${J[Q-1]} ${te}`,basic:V,overtime:fe?fe.overtime:0,total:V+(fe?fe.overtime:0),isSemestre:_e})}return H},re=()=>{const P=document.getElementById("sld-avg-year-display"),F=document.getElementById("sld-avg-sem-display");if(!q.length){P&&(P.textContent="$0"),F&&(F.textContent="$0");return}const V=q.reduce((ae,M)=>ae+M.total,0),X=n(V/q.length),Z=q.filter(ae=>ae.isSemestre),Y=Z.reduce((ae,M)=>ae+M.total,0),H=Z.length>0?n(Y/Z.length):X;P&&(P.textContent=fmt(X)),F&&(F.textContent=fmt(H))},ne=()=>{const P=document.getElementById("sld-overtime-table-body");if(P){if(!q.length){P.innerHTML='<tr><td colspan="5" class="p-3 text-center text-gray-400">Selecciona un empleado para cargar los periodos.</td></tr>';return}P.innerHTML=q.map((F,V)=>`
        <tr class="border-b border-gray-100 hover:bg-amber-50/30 transition-colors">
          <td class="p-1.5 font-medium text-gray-800">
            <div>${esc(F.label)}</div>
            <div class="text-[10px] text-gray-400 font-mono">${esc(F.period)}</div>
          </td>
          <td class="p-1.5 text-right font-medium text-gray-600">${fmt(F.basic)}</td>
          <td class="p-1.5 text-right">
            <input
              type="number"
              min="0"
              step="1000"
              class="sld-ot-input form-input text-right text-xs py-0.5 px-1.5 w-28 font-bold text-amber-900 bg-amber-50/50 border-amber-300 focus:bg-white"
              data-idx="${V}"
              value="${F.overtime||0}"
            />
          </td>
          <td class="p-1.5 text-right font-bold text-gray-900" id="sld-ot-total-${V}">
            ${fmt(F.total)}
          </td>
          <td class="p-1.5 text-center">
            ${F.isSemestre?'<span class="badge" style="background:#EEF2FF;color:#4338CA;font-size:9px;font-weight:700">Prima Sem.</span>':'<span class="text-gray-300 text-[10px]">—</span>'}
          </td>
        </tr>
      `).join(""),P.querySelectorAll(".sld-ot-input").forEach(F=>{F.addEventListener("input",V=>{const X=Number(V.target.dataset.idx),Z=Math.max(0,Number(V.target.value)||0);if(q[X]){q[X].overtime=Z,q[X].total=n(q[X].basic+Z);const Y=document.getElementById(`sld-ot-total-${X}`);Y&&(Y.textContent=fmt(q[X].total)),re()}})}),re()}},ce=()=>{var Y;const P=D.value;if(!P){q=[],ne();return}const F=S.value,V=(Y=document.getElementById("sld-settlement-date"))==null?void 0:Y.value,X=Ue(f,P),Z=Number(X.basic_salary||0);q=G(F,V,Z),ne()},K=document.getElementById("sld-mode-fixed"),c=document.getElementById("sld-mode-variable"),E=document.getElementById("sld-variable-salary-container"),z=()=>{c!=null&&c.checked?(E==null||E.classList.remove("hidden"),ce()):E==null||E.classList.add("hidden")};K==null||K.addEventListener("change",z),c==null||c.addEventListener("change",z),(s=document.getElementById("sld-btn-paste-overtime"))==null||s.addEventListener("click",async()=>{try{let P="";if(navigator.clipboard&&navigator.clipboard.readText?P=await navigator.clipboard.readText():P=prompt("Pega aquí los valores copiados desde Excel (una columna con los valores de horas extras):")||"",!P.trim())return;const F=P.trim().split(/\r?\n/).map(X=>X.trim()).filter(Boolean);let V=0;F.forEach((X,Z)=>{if(Z<q.length){const Y=X.replace(/[^0-9.,-]/g,"").replace(/\.(?=\d{3})/g,"").replace(",","."),H=parseFloat(Y);!isNaN(H)&&H>=0&&(q[Z].overtime=H,q[Z].total=n(q[Z].basic+H),V++)}}),ne(),showToast(`Se cargaron ${V} valores de horas extras desde el portapapeles.`,"success")}catch(P){showToast(`No se pudo leer el portapapeles: ${P.message}`,"error")}}),(r=document.getElementById("sld-file-overtime"))==null||r.addEventListener("change",P=>{var X;const F=(X=P.target.files)==null?void 0:X[0];if(!F)return;const V=new FileReader;V.onload=Z=>{var Y;try{const ae=String(((Y=Z.target)==null?void 0:Y.result)||"").split(/\r?\n/).map(ee=>ee.trim()).filter(Boolean);let M=0;ae.forEach(ee=>{if(ee.toLowerCase().includes("period")||ee.toLowerCase().includes("mes"))return;const se=ee.split(/[,;\t]/).map(le=>le.trim());if(se.length>=2){const le=se[0],Q=(se.length>=3?se[2]:se[1]).replace(/[^0-9.,-]/g,"").replace(/\.(?=\d{3})/g,"").replace(",","."),te=parseFloat(Q),me=q.find(W=>W.period===le);me&&!isNaN(te)&&te>=0&&(me.overtime=te,me.total=n(me.basic+te),M++)}else if(se.length===1&&M<q.length){const le=se[0].replace(/[^0-9.,-]/g,"").replace(/\.(?=\d{3})/g,"").replace(",","."),u=parseFloat(le);!isNaN(u)&&u>=0&&(q[M].overtime=u,q[M].total=n(q[M].basic+u),M++)}}),ne(),showToast(`Archivo procesado: se actualizaron ${M} periodos.`,"success")}catch(H){showToast(`Error al procesar archivo: ${H.message}`,"error")}finally{P.target.value=""}},V.readAsText(F)}),(t=document.getElementById("sld-btn-template-overtime"))==null||t.addEventListener("click",()=>{const F=`Periodo,Salario_Basico,Horas_Extras
`+(q.length?q.map(Y=>`${Y.period},${Y.basic},0`):["2026-01,2000000,0","2026-02,2000000,0"]).join(`
`),V=new Blob([F],{type:"text/csv;charset=utf-8;"}),X=URL.createObjectURL(V),Z=document.createElement("a");Z.href=X,Z.download=`plantilla_horas_extras_${D.value||"liquidacion"}.csv`,document.body.appendChild(Z),Z.click(),document.body.removeChild(Z),URL.revokeObjectURL(X)}),(i=document.getElementById("sld-btn-clear-overtime"))==null||i.addEventListener("click",()=>{q.forEach(P=>{P.overtime=0,P.total=P.basic}),ne(),showToast("Matriz de horas extras limpiada a $0.","info")}),m&&j(),D.addEventListener("change",j),S.addEventListener("change",()=>{R(!1),B(!1),ce()}),(d=document.getElementById("sld-settlement-date"))==null||d.addEventListener("change",P=>{const F=document.getElementById("sld-tx-date");F&&F.dataset.userEdited!=="true"&&(F.value=P.target.value),R(!1),B(!1),ce()}),(l=document.getElementById("sld-tx-date"))==null||l.addEventListener("input",()=>{const P=document.getElementById("sld-tx-date");P&&(P.dataset.userEdited="true")}),(b=document.getElementById("sld-vac-taken"))==null||b.addEventListener("input",()=>{var ee;const P=S.value,F=(ee=document.getElementById("sld-settlement-date"))==null?void 0:ee.value,V=document.getElementById("sld-vac-taken"),X=document.getElementById("sld-vac-days"),Z=document.getElementById("sld-vac-hint"),Y=Dt(P,F),H=Math.max(0,Math.round(Y*15/360*100)/100),ae=Number((V==null?void 0:V.value)||0),M=Math.max(0,Math.round((H-ae)*100)/100);X&&(X.value=String(M)),Z&&(Z.innerHTML=`Tiempo laborado: <strong>${Y} días</strong> | Causados por ley: <strong>${H} d</strong> − Ya disfrutados: <strong>${ae} d</strong> = <strong>${M} d</strong> a liquidar.`)}),(_=document.getElementById("sld-prima-taken"))==null||_.addEventListener("input",()=>{var se;const P=S.value,F=(se=document.getElementById("sld-settlement-date"))==null?void 0:se.value,V=document.getElementById("sld-prima-taken"),X=document.getElementById("sld-prima-days"),Z=document.getElementById("sld-prima-hint"),Y=Zt(F),H=P>Y?P:Y,ae=Dt(H,F),M=Number((V==null?void 0:V.value)||0),ee=Math.max(0,ae-M);X&&(X.value=String(ee)),Z&&(Z.innerHTML=`Semestre actual (desde <strong>${H}</strong> hasta <strong>${F}</strong>): <strong>${ae} días causados</strong> − Días ya cancelados: <strong>${M} d</strong> = <strong>${ee} días</strong> a liquidar.`)}),O.addEventListener("change",()=>{C.checked=O.value==="DESPIDO_SIN_JUSTA_CAUSA"}),(h=document.getElementById("sld-btn-calc"))==null||h.addEventListener("click",async()=>{var _e,fe,ye,U,de,xe;const P=D.value;if(!P)return showToast("Selecciona un empleado activo para liquidar","warning");const F=p.find(Ee=>Ee.id===P);if(!F||!F.active)return showToast("No se puede liquidar este empleado: su contrato ya está cerrado o se encuentra inactivo.","error");if((await pb.listAll("payroll_settlements",{filter:`employee_id="${pb.escapeFilterValue(P)}" && status="approved"`,limit:1}).catch(()=>[])).length>0)return showToast("Este empleado ya cuenta con una liquidación definitiva aprobada. El proceso solo se puede realizar una vez por contrato.","error");const X=document.getElementById("sld-settlement-date").value;if(!X)return showToast("Indica la fecha de retiro","warning");const Z=((_e=document.getElementById("sld-tx-date"))==null?void 0:_e.value)||X,Y=((fe=document.getElementById("sld-tx-type"))==null?void 0:fe.value)||"",H=A.find(Ee=>Ee.id===Y)||v,ae=S.value||X,M=Number(document.getElementById("sld-pending-days").value||0),ee=Number(document.getElementById("sld-vac-days").value||0),se=Number(((ye=document.getElementById("sld-prima-days"))==null?void 0:ye.value)||0),le=Number(document.getElementById("sld-extra-ded").value||0),u=C.checked,Q=O.value,te=Ue(f,P),me=Number(te.basic_salary||0);if(me<=0)return showToast("El empleado no tiene salario base configurado en Contratos.","warning");const W=document.getElementById("sld-results");W.innerHTML=`<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando y generando asiento contable (${esc((H==null?void 0:H.code)||"LQ")} — ${esc(Z)})...</div>`;try{const Ee=(U=document.getElementById("sld-mode-variable"))==null?void 0:U.checked;let ke,Oe,Pe,Be;if(Ee&&q.length>0){const ve=q.reduce((he,Re)=>he+Re.total,0),$e=n(ve/q.length),pe=q.filter(he=>he.isSemestre),Ne=pe.reduce((he,Re)=>he+Re.total,0),ue=pe.length>0?n(Ne/pe.length):$e;ke=$e,Oe=ue,Pe=$e,Be={is_variable:!0,avg_year:$e,avg_semester:ue,months:q.map(he=>({period:he.period,label:he.label,basic:he.basic,overtime:he.overtime,total:he.total,is_semestre:he.isSemestre}))}}const oe=rs({hire_date:ae,settlement_date:X,basic_salary:me,apply_transport:te.apply_transport_allowance!==!1,smmlv:L,contract_type:te.contract_type||"INDEFINIDO",pending_salary_days:M,extra_deductions:le,include_indemnity:u,vacation_days_pending:ee,prima_days_pending:se,transport_allowance:k,base_cesantias_override:ke,base_prima_override:Oe,base_vacaciones_override:Pe,variable_salary_breakdown:Be}),ze=X.slice(0,4),Se=await ls(P,X,f.mappings||[],te.group_id),Ie=(F==null?void 0:F.doc_number)||P,Le=Eo(oe,Se,f.mappings||[],P,X,(F==null?void 0:F.name)||"",te.tercero_salud_id,te.tercero_pension_id,te.group_id,Ie),Je=[...new Set(Le.map(ve=>ve.account_id).filter(Boolean))],Ae=Je.length?await pb.listAll("accounts",{filter:Je.map(ve=>`id="${pb.escapeFilterValue(ve)}"`).join("||")}).catch(()=>[]):[],Fe=new Map(Ae.map(ve=>[ve.id,ve]));Le.forEach(ve=>{const $e=Fe.get(ve.account_id);$e&&String($e.code||"").startsWith("2505")&&!!$e.maneja_cruce?ve.cross_doc_ref=`LIQ-${X.replace(/-/g,"")}-EMP-${Ie}`:ve.cross_doc_ref=void 0});const We=n(Le.reduce((ve,$e)=>ve+($e.debit||0),0)),Qe=n(Le.reduce((ve,$e)=>ve+($e.credit||0),0)),ge=Math.abs(We-Qe)<=.05&&Le.length>0,we=Le.missingAccounts||[],Ge=ve=>`<span class="font-bold text-blue-900">${fmt(ve)}</span>`,tt=(ve,$e)=>{if(ve<=0)return'<span class="text-xs text-amber-600 font-semibold">$0 causado → 100% al gasto</span>';const pe=n($e-ve);return Math.abs(pe)<1?'<span class="text-xs text-green-600 font-semibold">✓ Provisionado exacto</span>':pe>0?`<span class="text-xs text-amber-600 font-semibold">Subprov. ${fmt(pe)} → gasto</span>`:`<span class="text-xs text-purple-600 font-semibold">Sobreprov. ${fmt(Math.abs(pe))} → reintegro</span>`},ot={RENUNCIA_VOLUNTARIA:"Renuncia Voluntaria",TERMINACION_JUSTA_CAUSA:"Terminación Justa Causa",DESPIDO_SIN_JUSTA_CAUSA:"Despido Sin Justa Causa",VENCIMIENTO_CONTRATO:"Vencimiento Contrato",JUBILACION:"Jubilación/Pensión",MUTUO_ACUERDO:"Mutuo Acuerdo",FALLECIMIENTO:"Fallecimiento"};W.innerHTML=`
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-sm" style="color:#0D2137">Resultado — ${esc((F==null?void 0:F.name)||"")}</h4>
              <span class="badge" style="background:#FEF3C7;color:#B45309">${esc(ot[Q]||Q)}</span>
            </div>

            <div class="p-2.5 rounded-lg border ${oe.variable_salary_breakdown?"border-amber-200 bg-amber-50/70":"border-indigo-100 bg-indigo-50/60"} flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="${oe.variable_salary_breakdown?"text-amber-950":"text-indigo-950"} font-medium">
                <i class="fas fa-balance-scale mr-1.5 ${oe.variable_salary_breakdown?"text-amber-600":"text-indigo-600"}"></i>
                ${oe.variable_salary_breakdown?`
                  <strong>Bases CST Salario Variable:</strong>
                  Cesantías / Intereses: <strong class="text-amber-900">${fmt(oe.baseCesantias)}</strong>
                  <span class="mx-1 text-gray-300">|</span>
                  Prima Semestre: <strong class="text-amber-900">${fmt(oe.basePrima)}</strong>
                  <span class="mx-1 text-gray-300">|</span>
                  Vacaciones: <strong class="text-amber-900">${fmt(oe.baseVacaciones)}</strong>
                  ${oe.transport>0?`<span class="text-emerald-700 ml-1 font-semibold">(Aux. Transporte incluido: ${fmt(oe.transport)})</span>`:""}
                `:`
                  Base Prestaciones (Cesantías, Intereses, Prima): <strong class="text-indigo-900">${fmt(oe.basePrest)}</strong>
                  ${oe.transport>0?`<span class="text-indigo-700 ml-1 font-semibold">(Salario: ${fmt(me)} + Aux. Transporte: ${fmt(oe.transport)})</span>`:'<span class="text-gray-500 ml-1">(Sin auxilio de transporte por superar 2 SMMLV o Salario Integral)</span>'}
                `}
              </span>
              <span class="badge" style="background:${oe.variable_salary_breakdown?"#FEF3C7":"#E0E7FF"};color:${oe.variable_salary_breakdown?"#92400E":"#3730A3"};font-weight:700">
                ${oe.variable_salary_breakdown?"Arts. 253 & 306 CST (Variable)":"Art. 7 Ley 1/1963"}
              </span>
            </div>

            <table class="w-full text-sm border-collapse">
              <thead>
                <tr style="background:#F8FAFC">
                  <th class="text-left p-2 font-semibold text-gray-600 border-b">Concepto</th>
                  <th class="text-center p-2 font-semibold text-gray-600 border-b">Días</th>
                  <th class="text-right p-2 font-semibold text-gray-600 border-b">Valor</th>
                  <th class="text-center p-2 font-semibold text-gray-600 border-b text-xs">Provisión Acumulada</th>
                </tr>
              </thead>
              <tbody>
                ${oe.pendingSalary>0?`<tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Salario días pendientes</td>
                  <td class="p-2 text-center text-gray-500">${oe.pending_salary_days}</td>
                  <td class="p-2 text-right">${Ge(oe.pendingSalary)}</td>
                  <td class="p-2 text-center text-xs text-gray-400">—</td>
                </tr>`:""}
                ${oe.pendingTransport>0?`<tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Aux. Transporte pendiente</td>
                  <td class="p-2 text-center text-gray-500">${oe.pending_salary_days}</td>
                  <td class="p-2 text-right">${Ge(oe.pendingTransport)}</td>
                  <td class="p-2 text-center text-xs text-gray-400">—</td>
                </tr>`:""}
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Cesantías (Art. 249 CST)</td>
                  <td class="p-2 text-center text-gray-500">${oe.daysCesantias}</td>
                  <td class="p-2 text-right">${Ge(oe.cesantias)}</td>
                  <td class="p-2 text-center">${tt(Se.cesantias,oe.cesantias)}</td>
                </tr>
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Intereses Cesantías (12% anual)</td>
                  <td class="p-2 text-center text-gray-500">${oe.daysCesantias}</td>
                  <td class="p-2 text-right">${Ge(oe.interesesCes)}</td>
                  <td class="p-2 text-center">${tt(Se.intereses_ces,oe.interesesCes)}</td>
                </tr>
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Prima de Servicios (Semestre Actual - Art. 306 CST)</td>
                  <td class="p-2 text-center text-gray-500">${oe.daysPrima}</td>
                  <td class="p-2 text-right">${Ge(oe.prima)}</td>
                  <td class="p-2 text-center">${tt(Se.prima,oe.prima)}</td>
                </tr>
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Vacaciones compensadas (Art. 186 CST)</td>
                  <td class="p-2 text-center text-gray-500">${oe.daysVacaciones}</td>
                  <td class="p-2 text-right">${Ge(oe.vacaciones)}</td>
                  <td class="p-2 text-center">${tt(Se.vacaciones,oe.vacaciones)}</td>
                </tr>
                ${oe.indemnity>0?`<tr class="border-b border-gray-50">
                  <td class="p-2 text-orange-700 font-semibold">Indemnización (Art. 64 CST)</td>
                  <td class="p-2 text-center text-gray-500">—</td>
                  <td class="p-2 text-right text-orange-700 font-bold">${fmt(oe.indemnity)}</td>
                  <td class="p-2 text-center text-xs text-gray-400">—</td>
                </tr>`:""}
                <tr style="background:#EFF6FF">
                  <td class="p-2 font-bold text-blue-900" colspan="2">TOTAL DEVENGADO</td>
                  <td class="p-2 text-right font-bold text-blue-900">${fmt(oe.totalEarnings)}</td>
                  <td></td>
                </tr>
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-red-600">(-) Salud empleado (4% s/salario)</td>
                  <td class="p-2 text-center text-gray-500">—</td>
                  <td class="p-2 text-right text-red-600">(${fmt(oe.healthDed)})</td>
                  <td></td>
                </tr>
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-red-600">(-) Pensión empleado (4% s/salario)</td>
                  <td class="p-2 text-center text-gray-500">—</td>
                  <td class="p-2 text-right text-red-600">(${fmt(oe.pensionDed)})</td>
                  <td></td>
                </tr>
                ${le>0?`<tr class="border-b border-gray-50">
                  <td class="p-2 text-red-600">(-) Otras deducciones</td>
                  <td class="p-2 text-center text-gray-500">—</td>
                  <td class="p-2 text-right text-red-600">(${fmt(le)})</td>
                  <td></td>
                </tr>`:""}
                <tr style="background:#F0FDF4">
                  <td class="p-2 font-bold text-green-800" colspan="2">NETO A PAGAR</td>
                  <td class="p-2 text-right font-bold text-green-700 text-lg">${fmt(oe.netPay)}</td>
                  <td></td>
                </tr>
              </tbody>
            </table>

            <div class="p-3 rounded-lg text-xs space-y-1.5" style="background:#FEF9ED;border:1px solid #FDE68A">
              <div><strong>Base prestaciones:</strong> ${fmt(oe.basePrest)} (salario + ${oe.transport>0?"aux. transporte":"sin aux. transporte"}) | <strong>Año fiscal:</strong> ${ze} | <strong>Días cálculo cesantías/intereses:</strong> ${oe.daysCesantias} | <strong>Días prima semestre:</strong> ${oe.daysPrima}</div>
              <div class="text-emerald-950 border-t border-amber-200 pt-1.5 flex flex-wrap items-center justify-between gap-1">
                <span>
                  <i class="fas fa-landmark mr-1 text-emerald-700"></i><strong>Parafiscales Retiro (Art. 17 Ley 21/1982):</strong>
                  Base Caja de Compensación: <strong class="text-emerald-900">${fmt(oe.baseCajaComp)}</strong>
                  <span class="text-gray-600">(Salario días pendientes: ${fmt(oe.pendingSalary)} + Vacaciones compensadas: ${fmt(oe.vacaciones)})</span>
                  → Aporte CCF (4%): <strong class="text-emerald-900">${fmt(oe.cajaComp)}</strong>
                </span>
                <span class="badge" style="background:#DCFCE7;color:#166534;font-size:10px;font-weight:700">ARL / SS No Aplica</span>
              </div>
            </div>

            <!-- Previsualización Contabilización y Asignación Contable -->
            <div class="border rounded-xl overflow-hidden mt-3" style="border-color:#E2E8F0">
              <div class="p-2.5 bg-gray-50 border-b flex items-center justify-between" style="border-color:#E2E8F0">
                <div>
                  <h5 class="font-bold text-xs uppercase tracking-wider text-gray-700">
                    <i class="fas fa-balance-scale mr-1 text-indigo-600"></i>Previsualización Asignación Contable
                  </h5>
                  <p class="text-xs text-gray-600 mt-0.5">
                    Comprobante: <strong class="text-indigo-900">${esc((H==null?void 0:H.code)||"LQ")} — ${esc((H==null?void 0:H.name)||"Liquidación")}</strong>
                    <span class="mx-1.5 text-gray-300">|</span>
                    Fecha Contable: <strong class="text-indigo-900">${esc(Z)}</strong>
                    <span class="mx-1.5 text-gray-300">|</span>
                    Fecha Retiro: <strong class="text-gray-700">${esc(X)}</strong>
                  </p>
                </div>
                <div>
                  ${ge?'<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Asiento Cuadrado</span>':`<span class="badge badge-red"><i class="fas fa-exclamation-triangle mr-1"></i>Descuadre ${fmt(Math.abs(We-Qe))}</span>`}
                </div>
              </div>

              ${we.length>0?`
                <div class="p-2 bg-amber-50 text-amber-800 text-xs border-b border-amber-200">
                  <i class="fas fa-exclamation-circle mr-1"></i><strong>Atención:</strong> Faltan cuentas contables en la configuración de nómina para: <em>${esc(we.join(", "))}</em>.
                </div>
              `:""}

              <div class="overflow-x-auto">
                <table class="w-full text-xs font-mono">
                  <thead>
                    <tr class="bg-gray-100 text-gray-600 border-b">
                      <th class="p-2 text-left">Cuenta</th>
                      <th class="p-2 text-left">Concepto / Glosa</th>
                      <th class="p-2 text-left">Doc. Cruce</th>
                      <th class="p-2 text-right">Débito</th>
                      <th class="p-2 text-right">Crédito</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${Le.length>0?Le.map(ve=>{const $e=Fe.get(ve.account_id);return`
                        <tr class="border-b hover:bg-gray-50">
                          <td class="p-2">
                            <span class="font-bold text-indigo-700">${esc(($e==null?void 0:$e.code)||ve.account_id)}</span>
                            <span class="text-gray-500 font-sans ml-1 text-xs">${esc(($e==null?void 0:$e.name)||"")}</span>
                          </td>
                          <td class="p-2 text-gray-700 font-sans">${esc(ve.description)}</td>
                          <td class="p-2 font-mono">
                            ${ve.cross_doc_ref?`<span class="badge" style="background:#EDE9FE;color:#7C3AED;font-size:10px"><i class="fas fa-link mr-1"></i>${esc(ve.cross_doc_ref)}</span>`:'<span class="text-gray-300">—</span>'}
                          </td>
                          <td class="p-2 text-right ${ve.debit>0?"font-bold text-blue-900":"text-gray-300"}">${ve.debit>0?fmt(ve.debit):"—"}</td>
                          <td class="p-2 text-right ${ve.credit>0?"font-bold text-green-900":"text-gray-300"}">${ve.credit>0?fmt(ve.credit):"—"}</td>
                        </tr>
                      `}).join(""):'<tr><td colspan="5" class="p-4 text-center text-red-500 font-sans">No se generaron líneas contables. Verifica los mapeos en Configuración de Nómina.</td></tr>'}
                  </tbody>
                  <tfoot>
                    <tr class="bg-gray-50 font-bold">
                      <td class="p-2" colspan="3">TOTALES</td>
                      <td class="p-2 text-right text-blue-900">${fmt(We)}</td>
                      <td class="p-2 text-right text-green-900">${fmt(Qe)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <div class="flex gap-2 pt-2">
              <button id="sld-btn-save" class="btn btn-success flex-1" ${ge?"":'disabled style="opacity:0.6;cursor:not-allowed"'}>
                <i class="fas fa-save mr-2"></i>Guardar y Contabilizar
              </button>
              <button id="sld-btn-print" class="btn btn-outline flex-1">
                <i class="fas fa-print mr-2"></i>Imprimir Acta
              </button>
            </div>
          </div>
        `,(de=document.getElementById("sld-btn-save"))==null||de.addEventListener("click",async()=>{var $e,pe,Ne,ue,he;const ve=document.getElementById("sld-btn-save");if(!((($e=ve==null?void 0:ve.dataset)==null?void 0:$e.submitting)==="true"||ve!=null&&ve.disabled)){ve.dataset.submitting="true",ve.disabled=!0,ve.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Procesando...';try{if(!ge||Le.length===0)throw new Error(`El asiento no cuadra o faltan líneas contables (D:${fmt(We)} / C:${fmt(Qe)}). Verifica los mapeos contables.`);const[Re,je]=await Promise.all([pb.get("third_parties",P).catch(()=>null),pb.listAll("payroll_settlements",{filter:`employee_id="${pb.escapeFilterValue(P)}" && status="approved"`,limit:1}).catch(()=>[])]);if(!Re||!Re.active)throw new Error("Operación cancelada: El contrato de este empleado ya está cerrado (empleado inactivo).");if(je.length>0)throw new Error("Operación cancelada: Este empleado ya cuenta con una liquidación definitiva aprobada. El proceso solo se permite realizar una vez por contrato.");const Me=((pe=document.getElementById("sld-tx-type"))==null?void 0:pe.value)||"",Ze=((Ne=document.getElementById("sld-tx-date"))==null?void 0:Ne.value)||X,Ke=await API.getTxTypes(),it=Ke.find(Ce=>Ce.id===Me)||Ke.find(Ce=>Ce.code==="LQ")||Ke.find(Ce=>Ce.code==="NM");if(!it)throw new Error("No existe tipo de transacción para liquidaciones definitivas. Verifica la configuración.");const at=Le.map((Ce,Ve)=>{const Xe=Fe.get(Ce.account_id),nt=Xe&&String(Xe.code||"").startsWith("2505")&&!!Xe.maneja_cruce;return{account_id:Ce.account_id,debit:Ce.debit,credit:Ce.credit,description:Ce.description,third_party_id:Ce.third_party_id||P,cross_doc_ref:nt?Ce.cross_doc_ref||`LIQ-${X.replace(/-/g,"")}-EMP-${Ie}`:void 0,line_order:Ve+1}}),lt=await API.createTransaction({tx_type_id:it.id,date:Ze,description:`Liquidación Definitiva — ${(F==null?void 0:F.name)||""} — Retiro: ${X}`,third_party_id:P,cross_type:"payroll_settlement",cross_number:`${P}-${X}`,idempotency_key:`idemp_liq_def_${P}_${X}_${Ze}`},at);await pb.create("payroll_settlements",{employee_id:P,settlement_date:X,hire_date:ae,contract_type:te.contract_type||"INDEFINIDO",reason:Q,basic_salary:me,transport_allowance:oe.transport,base_prestaciones:oe.baseCesantias||oe.basePrest,pending_salary_days:oe.pending_salary_days,pending_salary_amount:oe.pendingSalary,pending_transport_amount:oe.pendingTransport,severance_days:oe.daysCesantias,severance_amount:oe.cesantias,severance_interest_amount:oe.interesesCes,bonus_days:oe.daysPrima,bonus_amount:oe.prima,vacation_days:oe.daysVacaciones,vacation_amount:oe.vacaciones,indemnity_amount:oe.indemnity,total_earnings:oe.totalEarnings,health_deduction:oe.healthDed,pension_deduction:oe.pensionDed,other_deductions:le,total_deductions:oe.totalDeductions,net_pay:oe.netPay,provisions_applied:Se,variable_salary_breakdown:oe.variable_salary_breakdown||null,notes:`Motivo: ${Q}. Comprobante: ${it.code} (Fecha contable: ${Ze}). Días vac liquidados: ${ee} (disfrutados prev: ${Number(((ue=document.getElementById("sld-vac-taken"))==null?void 0:ue.value)||0)}). Días prima liquidados: ${oe.daysPrima} (cancelados prev: ${Number(((he=document.getElementById("sld-prima-taken"))==null?void 0:he.value)||0)}).${oe.variable_salary_breakdown?" [SALARIO VARIABLE CST: Horas Extras Promediadas]":""} Doc cruce: LIQ-${X.replace(/-/g,"")}-EMP-${Ie}`,status:"approved",tx_id:lt.id}),await pb.update("third_parties",P,{active:!1}),showToast("Liquidación guardada y contabilizada correctamente. Empleado marcado como inactivo.","success"),window.renderNominaLiquidacionDefinitivaPage(e)}catch(Re){showToast(`Error: ${Re.message}`,"error")}finally{ve&&(delete ve.dataset.submitting,ve.disabled=!1,ve.innerHTML='<i class="fas fa-save mr-2"></i>Guardar y Contabilizar')}}}),(xe=document.getElementById("sld-btn-print"))==null||xe.addEventListener("click",()=>{$o({employee_id:P,expand:{employee_id:F},hire_date:ae,settlement_date:X,reason:Q,contract_type:te.contract_type||"INDEFINIDO",basic_salary:me,base_prestaciones:oe.baseCesantias||oe.basePrest,pending_salary_days:oe.pending_salary_days,pending_salary_amount:oe.pendingSalary,pending_transport_amount:oe.pendingTransport,severance_days:oe.daysCesantias,severance_amount:oe.cesantias,severance_interest_amount:oe.interesesCes,bonus_days:oe.daysPrima,bonus_amount:oe.prima,vacation_days:oe.daysVacaciones,vacation_amount:oe.vacaciones,indemnity_amount:oe.indemnity,total_earnings:oe.totalEarnings,health_deduction:oe.healthDed,pension_deduction:oe.pensionDed,other_deductions:le,total_deductions:oe.totalDeductions,net_pay:oe.netPay})})}catch(Ee){W.innerHTML=`<div class="p-4 text-red-500 text-sm">${esc(Ee.message)}</div>`}}),await Kt()}catch(w){e.innerHTML=`<div class="p-8 text-center text-red-500">${esc(w.message)}</div>`}}async function Kt(){const e=document.getElementById("sld-history");if(e)try{const o=await pb.listAll("payroll_settlements",{sort:"-settlement_date",expand:"employee_id,tx_id"});if(!o.length){e.innerHTML='<p class="text-sm text-gray-400 text-center py-4">Aún no hay liquidaciones definitivas registradas.</p>';return}const a=s=>({draft:'<span class="badge" style="background:#FEF3C7;color:#B45309"><i class="fas fa-clock mr-1"></i>Borrador</span>',approved:'<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Contabilizado</span>',paid:'<span class="badge" style="background:#DBEAFE;color:#1D4ED8"><i class="fas fa-money-bill mr-1"></i>Pagado</span>'})[s]||s;e.innerHTML=`
      <div class="overflow-x-auto">
        <table class="data-table text-sm w-full">
          <thead><tr>
            <th>Empleado</th><th>Fecha Retiro</th><th>Motivo</th>
            <th class="text-right">Neto Liquidado</th><th>Estado</th><th>Comprobante</th>
            <th class="text-right" style="width:160px">Acciones</th>
          </tr></thead>
          <tbody>
            ${o.map(s=>{var r,t,i,d,l,b;return`<tr>
              <td class="font-semibold">${esc(((t=(r=s.expand)==null?void 0:r.employee_id)==null?void 0:t.name)||s.employee_id)}</td>
              <td>${esc(s.settlement_date)}</td>
              <td><span class="text-xs text-gray-500">${esc(s.reason||"—")}</span></td>
              <td class="text-right font-bold text-blue-900">${fmt(s.net_pay||0)}</td>
              <td>${a(s.status||"draft")}</td>
              <td>
                ${s.tx_id?'<span class="text-xs font-mono font-bold text-indigo-700"><i class="fas fa-receipt mr-1"></i>Asiento Contable</span>':'<span class="text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Sin Contabilizar</span>'}
              </td>
              <td class="text-right whitespace-nowrap">
                <div class="flex items-center justify-end gap-1.5">
                  <button
                    class="btn btn-sm ${s.status==="draft"?"btn-primary":"btn-outline"} text-xs"
                    style="padding:3px 8px"
                    onclick="window._openSettlementDetail('${esc(s.id)}','${esc(s.tx_id||"")}','${esc(((d=(i=s.expand)==null?void 0:i.employee_id)==null?void 0:d.name)||s.employee_id)}')"
                    title="Ver detalle de la liquidación y contabilización"
                  >
                    <i class="fas ${s.status==="draft"?"fa-balance-scale":"fa-search"} mr-1"></i>${s.status==="draft"?"Ver / Contabilizar":"Ver"}
                  </button>
                  <button
                    class="btn btn-sm btn-outline text-xs text-gray-700 hover:text-blue-700"
                    style="padding:3px 8px"
                    onclick="window._printSettlementActa('${esc(s.id)}')"
                    title="Imprimir Acta de Liquidación y Finiquito"
                  >
                    <i class="fas fa-print mr-1 text-gray-500"></i>Imprimir
                  </button>
                  ${ft()?`
                    <button
                      class="btn btn-sm btn-outline text-xs text-red-600 hover:bg-red-50"
                      style="padding:3px 8px"
                      onclick="window._reverseSettlementDirect('${esc(s.id)}','${esc(((b=(l=s.expand)==null?void 0:l.employee_id)==null?void 0:b.name)||s.employee_id)}')"
                      title="Reversar / Anular liquidación definitiva y reactivar empleado"
                    >
                      <i class="fas fa-undo mr-1"></i>Reversar
                    </button>
                  `:""}
                </div>
              </td>
            </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    `}catch{e.innerHTML='<p class="text-sm text-gray-400 text-center py-4">No se pudo cargar el historial.</p>'}}window._reverseSettlementDirect=async function(e,o){confirmDialog("Reversar Liquidación Definitiva",`¿Confirmas anular la liquidación definitiva de ${o}? Se anulará el comprobante contable si existe, el empleado será reactivado en el sistema y sus novedades de retiro volverán a estado pendiente.`,async()=>{try{const a=await pb.get("payroll_settlements",e);if(a.tx_id)try{await API.deleteTransaction(a.tx_id)}catch{}await pb.update("third_parties",a.employee_id,{active:!0}),await pb.delete("payroll_settlements",a.id);const s=await pb.listAll("payroll_novelties",{filter:`employee_id="${pb.escapeFilterValue(a.employee_id)}" && type="RETIRO"`}).catch(()=>[]);for(const r of s)await pb.update("payroll_novelties",r.id,{status:"draft"}).catch(()=>{});showToast(`Liquidación definitiva de ${o} anulada y empleado reactivado exitosamente.`,"success"),await Kt(),typeof window.reloadTab=="function"?window.reloadTab(window.currentPage||"nomina-liquidacion-definitiva"):navigate(window.currentPage||"nomina-liquidacion-definitiva",!0)}catch(a){showToast(`Error al reversar liquidación: ${a.message}`,"error")}})};window._openSettlementDetail=async function(e,o,a){var s,r,t,i,d,l,b,_;try{const h=await pb.get("payroll_settlements",e,{expand:"employee_id"}),{config:w}=await Ye(),y=Ue(w,h.employee_id),f=((r=(s=h.expand)==null?void 0:s.employee_id)==null?void 0:r.doc_number)||h.employee_id;let A=[],x=null,p=!o||h.status==="draft",T=new Map;if(o)try{[x,A]=await Promise.all([pb.get("transactions",o,{expand:"tx_type_id"}),pb.listAll("tx_lines",{filter:`tx_id="${pb.escapeFilterValue(o)}"`,expand:"account_id,third_party_id"})])}catch{}if(!A.length&&p){const m=h.provisions_applied?typeof h.provisions_applied=="string"?JSON.parse(h.provisions_applied):h.provisions_applied:{},D={pendingSalary:Number(h.pending_salary_amount||0),pendingTransport:Number(h.pending_transport_amount||0),cesantias:Number(h.severance_amount||0),interesesCes:Number(h.severance_interest_amount||0),prima:Number(h.bonus_amount||0),vacaciones:Number(h.vacation_amount||0),indemnity:Number(h.indemnity_amount||0),healthDed:Number(h.health_deduction||0),pensionDed:Number(h.pension_deduction||0),otherDeductions:Number(h.other_deductions||0),netPay:Number(h.net_pay||0)},S=Eo(D,m,w.mappings||[],h.employee_id,h.settlement_date,a,y.tercero_salud_id,y.tercero_pension_id,y.group_id,f),O=[...new Set(S.map(R=>R.account_id).filter(Boolean))],C=O.length?await pb.listAll("accounts",{filter:O.map(R=>`id="${pb.escapeFilterValue(R)}"`).join("||")}).catch(()=>[]):[];T=new Map(C.map(R=>[R.id,R])),A=S.map(R=>{const B=T.get(R.account_id),q=B&&String(B.code||"").startsWith("2505")&&!!B.maneja_cruce?`LIQ-${String(h.settlement_date||"").replace(/-/g,"")}-EMP-${f}`:void 0;return{...R,cross_doc_ref:q,expand:{account_id:B,third_party_id:{name:a,id:R.third_party_id}}}})}const g=n(A.reduce((m,D)=>m+(Number(D.debit)||0),0)),N=n(A.reduce((m,D)=>m+(Number(D.credit)||0),0)),v=Math.abs(g-N)<=.05&&A.length>0,I=m=>({draft:'<span class="badge" style="background:#FEF3C7;color:#B45309"><i class="fas fa-clock mr-1"></i>Borrador</span>',approved:'<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Contabilizado</span>',paid:'<span class="badge" style="background:#DBEAFE;color:#1D4ED8"><i class="fas fa-money-bill mr-1"></i>Pagado</span>'})[m]||`<span class="badge">${esc(m)}</span>`,L=A.length>0?`
        <table class="w-full text-xs border-collapse mt-3" style="font-family:monospace">
          <thead>
            <tr style="background:#F1F5F9">
              <th class="text-left p-2 border-b font-semibold text-gray-600">Cuenta</th>
              <th class="text-left p-2 border-b font-semibold text-gray-600">Descripción</th>
              <th class="text-left p-2 border-b font-semibold text-gray-600">Doc. Cruce</th>
              <th class="text-right p-2 border-b font-semibold text-gray-600">Débito</th>
              <th class="text-right p-2 border-b font-semibold text-gray-600">Crédito</th>
            </tr>
          </thead>
          <tbody>
            ${A.map(m=>{var D,S,O,C;return`
              <tr class="border-b border-gray-50 hover:bg-gray-50">
                <td class="p-2">
                  <span class="font-bold text-indigo-700">${esc(((S=(D=m.expand)==null?void 0:D.account_id)==null?void 0:S.code)||m.account_id||"—")}</span>
                  <div class="text-gray-500 font-sans" style="font-size:10px">${esc(((C=(O=m.expand)==null?void 0:O.account_id)==null?void 0:C.name)||"")}</div>
                </td>
                <td class="p-2 text-gray-600 font-sans" style="font-size:10px;max-width:180px">${esc(m.description||"—")}</td>
                <td class="p-2 font-mono">
                  ${m.cross_doc_ref?`<span class="badge" style="background:#EDE9FE;color:#7C3AED;font-size:10px"><i class="fas fa-link mr-1"></i>${esc(m.cross_doc_ref)}</span>`:'<span class="text-gray-300">—</span>'}
                </td>
                <td class="p-2 text-right ${m.debit>0?"font-bold text-blue-800":"text-gray-300"}">${m.debit>0?fmt(m.debit):"—"}</td>
                <td class="p-2 text-right ${m.credit>0?"font-bold text-green-800":"text-gray-300"}">${m.credit>0?fmt(m.credit):"—"}</td>
              </tr>
            `}).join("")}
          </tbody>
          <tfoot>
            <tr style="background:#F8FAFC;font-weight:700">
              <td class="p-2" colspan="3">TOTALES</td>
              <td class="p-2 text-right text-blue-900">${fmt(g)}</td>
              <td class="p-2 text-right text-green-900">${fmt(N)}</td>
            </tr>
          </tfoot>
        </table>
        <div class="mt-2 text-xs p-2 rounded" style="background:${v?"#F0FDF4":"#FFF1F2"};color:${v?"#166534":"#991B1B"}">
          <i class="fas ${v?"fa-check-circle":"fa-exclamation-triangle"} mr-1"></i>
          ${v?"Asiento cuadrado correctamente.":`Asiento descuadrado: Diferencia ${fmt(Math.abs(g-N))}`}
        </div>
      `:`<div class="p-4 text-center text-gray-400 text-xs mt-2">
          <i class="fas fa-info-circle mr-1"></i>
          No se pudieron reconstruir las líneas contables. Verifica los mapeos contables de nómina.
        </div>`,k=`
      <div style="font-family:'Segoe UI',sans-serif;color:#1F2937;min-width:620px">

        ${p?`
          <div class="p-3 mb-4 rounded-xl text-xs bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2">
            <i class="fas fa-info-circle text-amber-600 mt-0.5"></i>
            <div>
              <strong>Registro en estado Borrador:</strong> Esta liquidación definitiva aún no ha sido asentada en el libro diario.
              A continuación puedes revisar la asignación contable propuesta (incluyendo documento de cruce) y contabilizarla directamente.
            </div>
          </div>
        `:""}

        <!-- Cabecera resumen -->
        <div class="grid grid-cols-3 gap-3 mb-4">
          <div class="p-3 rounded-xl" style="background:#F8FAFC;border:1px solid #E5E7EB">
            <p class="text-xs text-gray-500 uppercase font-bold mb-1">Empleado</p>
            <p class="font-bold text-sm text-gray-900">${esc(a)}</p>
            <p class="text-xs text-gray-400">${esc(h.reason||"—")}</p>
          </div>
          <div class="p-3 rounded-xl" style="background:#F8FAFC;border:1px solid #E5E7EB">
            <p class="text-xs text-gray-500 uppercase font-bold mb-1">Fecha Retiro</p>
            <p class="font-bold text-sm text-gray-900">${esc(h.settlement_date||"—")}</p>
            <p class="text-xs text-gray-400">Ingreso: ${esc(h.hire_date||"—")}</p>
          </div>
          <div class="p-3 rounded-xl text-right" style="background:#EFF6FF;border:1px solid #BFDBFE">
            <p class="text-xs text-blue-600 uppercase font-bold mb-1">Neto a Pagar</p>
            <p class="font-black text-xl text-blue-900">${fmt(h.net_pay||0)}</p>
            <div class="mt-1">${I(h.status||"draft")}</div>
          </div>
        </div>

        ${(t=h.variable_salary_breakdown)!=null&&t.is_variable?`
          <div class="p-3 rounded-xl mb-4 bg-amber-50 border border-amber-200 text-xs text-amber-950">
            <div class="flex items-center justify-between mb-1.5">
              <span class="font-bold flex items-center gap-1.5 text-amber-900">
                <i class="fas fa-coins text-amber-600"></i>Liquidado con Salario Variable (Arts. 253 & 306 CST)
              </span>
              <span class="badge" style="background:#FEF3C7;color:#92400E;font-size:10px;font-weight:700">Horas Extras Incluidas</span>
            </div>
            <div class="grid grid-cols-2 gap-2 text-[11px] border-t border-amber-200/60 pt-1.5">
              <div>Promedio 12 meses (Cesantías/Vacaciones): <strong>${fmt(h.variable_salary_breakdown.avg_year||h.base_prestaciones||0)}</strong></div>
              <div>Promedio Semestre (Prima de Servicios): <strong>${fmt(h.variable_salary_breakdown.avg_semester||h.base_prestaciones||0)}</strong></div>
            </div>
          </div>
        `:""}

        <!-- Conceptos resumidos -->
        <div class="grid grid-cols-2 gap-2 mb-4 text-xs">
          ${[["Salario pendiente",h.pending_salary_amount],["Aux. Transporte pend.",h.pending_transport_amount],["Cesantías",h.severance_amount],["Int. Cesantías",h.severance_interest_amount],["Prima",h.bonus_amount],["Vacaciones comp.",h.vacation_amount],["Indemnización",h.indemnity_amount],["Deducción Salud",h.health_deduction],["Deducción Pensión",h.pension_deduction],["Otras Deducciones",h.other_deductions]].filter(([,m])=>Number(m)>0).map(([m,D])=>`<div class="flex justify-between p-2 rounded" style="background:#F9FAFB;border:1px solid #F3F4F6">
              <span class="text-gray-600">${m}</span>
              <span class="font-bold text-gray-900">${fmt(Number(D))}</span>
            </div>`).join("")}
        </div>

        <!-- Documento contable -->
        <div style="border:1px solid #E5E7EB;border-radius:10px;padding:12px">
          <div class="flex items-center justify-between mb-1">
            <p class="font-bold text-sm text-gray-800">
              <i class="fas fa-book mr-1 text-indigo-500"></i>${p?"Asignación Contable Propuesta":"Comprobante Contable Registrado"}
            </p>
            ${x?`<span class="text-xs text-gray-500 font-mono">
              ${esc(((d=(i=x.expand)==null?void 0:i.tx_type_id)==null?void 0:d.code)||"")} #${esc(x.number||"—")} &mdash; ${String(x.date||"").slice(0,10)}
            </span>`:""}
          </div>
          ${L}
        </div>

        ${p?`
          <div class="flex justify-between items-center gap-3 mt-4 pt-3 border-t">
            <button id="modal-btn-delete-draft" class="btn btn-outline text-red-600 btn-sm">
              <i class="fas fa-trash-alt mr-1"></i>Eliminar Borrador
            </button>
            <div class="flex gap-2">
              <button class="btn btn-outline btn-sm text-gray-700" onclick="window._printSettlementActa('${esc(h.id)}')">
                <i class="fas fa-print mr-1 text-gray-500"></i>Imprimir Acta
              </button>
              <button class="btn btn-outline btn-sm" onclick="closeModal()">Cerrar</button>
              <button id="modal-btn-post-draft" class="btn btn-success btn-sm" ${v?"":'disabled style="opacity:0.6"'}>
                <i class="fas fa-check-circle mr-1"></i>Contabilizar este Borrador Ahora
              </button>
            </div>
          </div>
        `:`
          <div class="flex justify-between items-center gap-2 mt-4 pt-3 border-t">
            ${ft()?`
              <button id="modal-btn-reverse-settlement" class="btn btn-outline text-red-600 btn-sm">
                <i class="fas fa-undo mr-1"></i>Reversar / Anular Finiquito
              </button>
            `:"<div></div>"}
            <div class="flex gap-2">
              <button class="btn btn-outline btn-sm text-gray-700" onclick="window._printSettlementActa('${esc(h.id)}')">
                <i class="fas fa-print mr-1 text-gray-500"></i>Imprimir Acta
              </button>
              <button class="btn btn-primary btn-sm" onclick="closeModal()">Cerrar</button>
            </div>
          </div>
        `}

      </div>
    `;openModal(`Detalle Liquidación — ${a}`,k),p?((l=document.getElementById("modal-btn-post-draft"))==null||l.addEventListener("click",async()=>{var S;const m=document.getElementById("modal-btn-post-draft");if(((S=m==null?void 0:m.dataset)==null?void 0:S.submitting)==="true"||m!=null&&m.disabled)return;if(!v||!A.length)return showToast("El asiento contable no está cuadrado o no tiene líneas válidas.","error");if((await pb.listAll("payroll_settlements",{filter:`employee_id="${pb.escapeFilterValue(h.employee_id)}" && status="approved" && id!="${pb.escapeFilterValue(h.id)}"`,limit:1}).catch(()=>[])).length>0)return showToast("Operación cancelada: Este empleado ya tiene otra liquidación aprobada en el sistema. Solo se permite una liquidación por contrato.","error");try{m.dataset.submitting="true",m.disabled=!0,m.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Contabilizando...';const O=await API.getTxTypes(),C=O.find(j=>j.code==="LQ")||O.find(j=>j.code==="NM")||O[0];if(!C)throw new Error("No existe tipo de transacción configurado.");const R=A.map((j,q)=>{var re;const J=((re=j.expand)==null?void 0:re.account_id)||T.get(j.account_id),G=J&&String(J.code||"").startsWith("2505")&&!!J.maneja_cruce;return{account_id:j.account_id,debit:j.debit,credit:j.credit,description:j.description,third_party_id:j.third_party_id||h.employee_id,cross_doc_ref:G?j.cross_doc_ref||`LIQ-${String(h.settlement_date||"").replace(/-/g,"")}-EMP-${f}`:void 0,line_order:q+1}}),B=await API.createTransaction({tx_type_id:C.id,date:h.settlement_date,description:`Liquidación Definitiva — ${a} — ${h.settlement_date}`,third_party_id:h.employee_id,cross_type:"payroll_settlement",cross_number:`${h.employee_id}-${h.settlement_date}`,idempotency_key:`idemp_liq_def_${h.employee_id}_${h.settlement_date}`},R);await pb.update("payroll_settlements",h.id,{tx_id:B.id,status:"approved"}),await pb.update("third_parties",h.employee_id,{active:!1}).catch(()=>{}),showToast("Liquidación contabilizada exitosamente.","success"),closeModal(),await Kt()}catch(O){showToast(`Error al contabilizar: ${O.message}`,"error")}finally{m&&(delete m.dataset.submitting,m.disabled=!1,m.innerHTML='<i class="fas fa-check-circle mr-1"></i>Contabilizar este Borrador Ahora')}}),(b=document.getElementById("modal-btn-delete-draft"))==null||b.addEventListener("click",async()=>{if(confirm(`¿Estás seguro de eliminar este registro en borrador de ${a}?`))try{await pb.delete("payroll_settlements",h.id),showToast("Borrador eliminado correctamente.","info"),closeModal(),await Kt()}catch(m){showToast(`Error al eliminar: ${m.message}`,"error")}})):(_=document.getElementById("modal-btn-reverse-settlement"))==null||_.addEventListener("click",async()=>{confirmDialog("Reversar Liquidación Definitiva",`¿Confirmas anular la liquidación definitiva de ${a}? Esta acción anulará el comprobante contable si existe, reactivará al empleado en el sistema y liberará sus novedades de retiro para permitir gestionarlas.`,async()=>{const m=document.getElementById("modal-btn-reverse-settlement");m&&(m.disabled=!0,m.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Reversando...');try{if(h.tx_id)try{await API.deleteTransaction(h.tx_id)}catch(D){console.warn("No se pudo eliminar la transacción contable vinculada:",D)}await pb.update("third_parties",h.employee_id,{active:!0}),await pb.delete("payroll_settlements",h.id);try{const D=await pb.listAll("payroll_novelties",{filter:`employee_id="${pb.escapeFilterValue(h.employee_id)}" && type="RETIRO"`});for(const S of D)await pb.update("payroll_novelties",S.id,{status:"draft"}).catch(()=>{})}catch{}showToast(`Liquidación definitiva de ${a} anulada. Empleado reactivado correctamente.`,"success"),closeModal(),await Kt(),typeof window.reloadTab=="function"?window.reloadTab(window.currentPage||"nomina-liquidacion-definitiva"):navigate(window.currentPage||"nomina-liquidacion-definitiva",!0)}catch(D){showToast(`Error al reversar liquidación: ${D.message}`,"error")}finally{m&&(m.disabled=!1,m.innerHTML='<i class="fas fa-undo mr-1"></i>Reversar / Anular Finiquito')}})})}catch(h){showToast(`Error al cargar detalle: ${h.message}`,"error")}};window.renderNominaLiquidacionDefinitivaPage=ds;async function qa(e){var o,a;e.innerHTML='<div class="p-8 text-center text-slate-500 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Libro de Vacaciones y colaboradores...</div>';try{const[s,r,t,i,d,l]=await Promise.all([pb.listAll("third_parties",{filter:'type="EMPLEADO"',sort:"name"}).catch(()=>[]),pb.listAll("payroll_novelties",{filter:'type="VACACIONES" || type="VACACIONES_COMPENSADAS" || type="VACACIONES_RETIRO" || type="RETIRO"',expand:"period_id,employee_id",sort:"-date_from"}).catch(()=>[]),pb.listAll("payroll_settlements").catch(()=>[]),pb.listAll("payroll_lines").catch(()=>[]),pb.listAll("payroll_periods",{sort:"date_from"}).catch(()=>[]),Ye().catch(()=>({config:null}))]),b=(l==null?void 0:l.config)||null,_=todayStr(),h=new Map((d||[]).map(D=>[D.id,D])),w=new Map;(i||[]).forEach(D=>{const S=h.get(D.period_id);if(!S)return;const O=w.get(D.employee_id)||{minDate:S.date_from,maxDate:S.date_to};S.date_from&&S.date_from<O.minDate&&(O.minDate=S.date_from),S.date_to&&S.date_to>O.maxDate&&(O.maxDate=S.date_to),w.set(D.employee_id,O)});const y=D=>D?D.slice(0,10):"—",f=s.map(D=>{const S=b&&D.id?Ue(b,D.id):null,O=w.get(D.id)||null,C=r.find(Q=>Q.employee_id===D.id&&(Q.type==="RETIRO"||Q.novelty_type==="RETIRO")),R=C?(C.date_from||C.date_to||"").slice(0,10):"",B=(t||[]).find(Q=>Q.employee_id===D.id&&Q.status!=="cancelled"),j=((B==null?void 0:B.settlement_date)||"").slice(0,10),q=S!=null&&S.end_date?S.end_date.slice(0,10):"",J=S&&S.active===!1,G=D.active===0||D.active===!1,re=!!R,ne=!!j,ce=!!(q&&q<=_),K=G||J||re||ne||ce;let c=_;K&&(c=R||j||q||(O==null?void 0:O.maxDate)||_),c=c.slice(0,10);let E=((S==null?void 0:S.start_date)||D.hire_date||D.date_hired||D.fecha_ingreso||(O==null?void 0:O.minDate)||D.created||_).slice(0,10);E>c&&(E=O!=null&&O.minDate&&O.minDate<=c?O.minDate:c);const z=new Date(E),P=new Date(c),F=Math.max(0,P.getTime()-z.getTime()),V=Math.max(1,Math.round(F/(1e3*3600*24))),X=Math.floor(V/365),Z=Math.floor(V%365/30),Y=X>0?`${X}a ${Z}m`:`${Z} meses`,H=n(V*15/360),ae=r.filter(Q=>Q.employee_id===D.id&&Q.type!=="RETIRO"&&Q.novelty_type!=="RETIRO");let M=0,ee=0;ae.forEach(Q=>{const te=Number(Q.qty!==void 0?Q.qty:Q.quantity||0),me=Q.type||Q.novelty_type||"";me==="VACACIONES_COMPENSADAS"||me==="VACACIONES_RETIRO"?ee+=te:M+=te}),B&&Number(B.vacation_days)>0&&(ee+=Number(B.vacation_days)),M=n(M),ee=n(ee);const se=n(M+ee),le=n(H-se),u=H>0?Math.min(100,Math.round(se/H*100)):0;return{emp:D,empRule:S,startDate:E,endDate:c,isTerminated:K,retiroDate:R,settlementDate:j,totalDaysWorked:V,seniorityLabel:Y,diasCausados:H,diasDisfrutados:M,diasCompensados:ee,totalTomados:se,saldoPendiente:le,pctDisfrutado:u,novelties:ae}}),A=f.filter(D=>!D.isTerminated).length,x=f.filter(D=>D.isTerminated).length,p=n(f.reduce((D,S)=>D+S.diasCausados,0)),T=n(f.reduce((D,S)=>D+S.totalTomados,0)),g=n(f.reduce((D,S)=>D+Math.max(0,S.saldoPendiente),0));e.innerHTML=`
      <div class="space-y-5 font-sans text-slate-800">
        <!-- Cabecera de Página -->
        <div class="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div>
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-amber-100 text-amber-700">
                <i class="fas fa-umbrella-beach"></i>
              </span>
              <h3 class="text-lg font-bold text-slate-900">Libro de Vacaciones</h3>
            </div>
            <p class="text-xs text-slate-500 mt-1">Control normativo de causación, disfrute total o parcial y saldos de vacaciones acumuladas (Art. 186-190 CST).</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="btn btn-outline text-slate-700 border-slate-300 hover:bg-slate-50 text-xs font-bold" id="btn-vac-export">
              <i class="fas fa-file-excel mr-1 text-emerald-600"></i> Exportar Libro
            </button>
            ${can("canWrite")?`
              <button type="button" class="btn btn-primary text-xs font-bold" id="btn-vac-nuevo">
                <i class="fas fa-plus mr-1"></i> Nuevo Registro
              </button>
            `:""}
          </div>
        </div>

        <!-- Tarjetas Resumen Pasivo Vacacional -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
            <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Censo de Colaboradores</div>
            <div class="flex items-baseline gap-2 mt-1">
              <span class="text-2xl font-extrabold text-slate-900">${A}</span>
              <span class="text-xs font-bold text-emerald-700">activos</span>
              <span class="text-slate-300">/</span>
              <span class="text-sm font-semibold text-slate-500">${x} ret.</span>
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5">con control de corte legal</div>
          </div>
          <div class="bg-blue-50/70 border border-blue-200 rounded-xl p-3.5 shadow-xs">
            <div class="text-[11px] font-bold text-blue-700 uppercase tracking-wider">Días Causados Totales</div>
            <div class="text-2xl font-extrabold text-blue-950 mt-1">${p} <span class="text-xs font-normal">días</span></div>
            <div class="text-[11px] text-blue-600 mt-0.5">15 días / 360 días laborados</div>
          </div>
          <div class="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 shadow-xs">
            <div class="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">Días Disfrutados / Comp.</div>
            <div class="text-2xl font-extrabold text-emerald-950 mt-1">${T} <span class="text-xs font-normal">días</span></div>
            <div class="text-[11px] text-emerald-600 mt-0.5">tiempo y dinero</div>
          </div>
          <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 shadow-xs">
            <div class="text-[11px] font-bold text-amber-800 uppercase tracking-wider">Saldo Pendiente Global</div>
            <div class="text-2xl font-extrabold text-amber-950 mt-1">${g} <span class="text-xs font-normal">días</span></div>
            <div class="text-[11px] text-amber-700 mt-0.5">pasivo vacacional real</div>
          </div>
        </div>

        <!-- Barra de Búsqueda y Filtros -->
        <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div class="flex flex-wrap items-center gap-3 flex-1">
            <div class="relative min-w-[260px] flex-1 max-w-md">
              <i class="fas fa-magnifying-glass absolute left-3 top-2.5 text-slate-400 text-xs"></i>
              <input type="text" id="vac-search" class="form-input text-xs pl-8 pr-8 bg-white border-slate-300 w-full" placeholder="Buscar por colaborador o identificación..." autocomplete="off">
              <button type="button" id="vac-search-clear" class="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 text-xs hidden" title="Limpiar búsqueda">
                <i class="fas fa-times-circle"></i>
              </button>
            </div>
            <div class="min-w-[200px]">
              <select id="vac-filter-status" class="form-input text-xs bg-white border-slate-300">
                <option value="ALL">Todos los Colaboradores (${f.length})</option>
                <option value="ACTIVE">Solo Activos (${A})</option>
                <option value="TERMINATED">Solo Finalizados / Retirados (${x})</option>
                <option value="PENDING">Con Días Pendientes (&gt; 0)</option>
                <option value="ALERT">Alerta Acumulados (&gt; 15 días)</option>
                <option value="UP_TO_DATE">Al Día (Saldo 0)</option>
              </select>
            </div>
          </div>
          <div class="text-xs text-slate-500 font-medium" id="vac-count-indicator">
            Mostrando ${f.length} colaboradores
          </div>
        </div>

        <!-- Tabla Principal del Libro de Vacaciones -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div class="overflow-x-auto max-h-[600px]">
            <table class="w-full text-left text-xs data-table border-collapse" id="tbl-libro-vacaciones">
              <thead class="bg-slate-800 text-white sticky top-0 z-10 text-[11px]">
                <tr>
                  <th class="p-3 font-bold">Colaborador / Identificación</th>
                  <th class="p-3 text-center font-bold">Estado Contrato</th>
                  <th class="p-3 font-bold">Fecha Ingreso</th>
                  <th class="p-3 font-bold">Fecha Corte / Retiro</th>
                  <th class="p-3 text-center font-bold">Antigüedad</th>
                  <th class="p-3 text-right font-bold">Días Laborados</th>
                  <th class="p-3 text-right font-bold text-blue-200">Causados</th>
                  <th class="p-3 text-right font-bold text-emerald-200">Disfrutados</th>
                  <th class="p-3 text-right font-bold text-cyan-200">Compensados</th>
                  <th class="p-3 text-right font-black bg-slate-900 text-amber-300">Saldo Pendiente</th>
                  <th class="p-3 font-bold" style="width: 130px;">Progreso Disfrute</th>
                  <th class="p-3 text-center font-bold" style="width: 130px;">Acciones</th>
                </tr>
              </thead>
              <tbody id="vac-tbody" class="divide-y divide-slate-100"></tbody>
            </table>
          </div>
        </div>
      </div>
    `;const N=document.getElementById("vac-tbody"),v=document.getElementById("vac-search"),I=document.getElementById("vac-search-clear"),L=document.getElementById("vac-filter-status"),k=document.getElementById("vac-count-indicator"),m=()=>{const D=((v==null?void 0:v.value)||"").toLowerCase().trim(),S=(L==null?void 0:L.value)||"ALL";I&&(D?I.classList.remove("hidden"):I.classList.add("hidden"));const O=f.filter(C=>{const R=(C.emp.name||`${C.emp.first_name||""} ${C.emp.last_name||""}`).toLowerCase(),B=String(C.emp.doc_number||"").toLowerCase();return!(D&&!R.includes(D)&&!B.includes(D)||S==="ACTIVE"&&C.isTerminated||S==="TERMINATED"&&!C.isTerminated||S==="PENDING"&&C.saldoPendiente<=0||S==="ALERT"&&C.saldoPendiente<15||S==="UP_TO_DATE"&&C.saldoPendiente>0)});if(k&&(k.innerText=`Mostrando ${O.length} de ${f.length} colaboradores`),!O.length){N.innerHTML='<tr><td colspan="12" class="p-8 text-center text-slate-400">No se encontraron colaboradores con los criterios seleccionados.</td></tr>';return}N.innerHTML=O.map(C=>{var re;const R=C.emp.name||[C.emp.first_name,C.emp.last_name].filter(Boolean).join(" ")||"Colaborador",B=C.emp.doc_number||"—",j=((re=C.empRule)==null?void 0:re.position)||C.emp.notes||"Colaborador",q=C.isTerminated?`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-700 border border-slate-300" title="Contrato finalizado el ${y(C.endDate)}"><i class="fas fa-user-slash text-[9px] text-slate-500"></i>Finalizado</span>`:'<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300"><i class="fas fa-circle-check text-[9px] text-emerald-600"></i>Activo</span>',J=C.isTerminated?`<span class="font-mono text-slate-800 font-bold" title="Fecha fin de contrato">${y(C.endDate)}</span>`:`<span class="font-mono text-slate-500">${y(_)} <span class="text-[9px] text-emerald-600 font-semibold">(Hoy)</span></span>`;let G="";return C.saldoPendiente<=0?G='<span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-300">0.0 días</span>':C.saldoPendiente<15?G=`<span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">${C.saldoPendiente} días</span>`:C.saldoPendiente<=30?G=`<span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300">${C.saldoPendiente} días</span>`:G=`<span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 text-rose-900 border border-rose-300"><i class="fas fa-triangle-exclamation mr-1"></i>${C.saldoPendiente} días</span>`,`
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="p-3">
              <div class="font-bold text-slate-900">${window.esc(R)}</div>
              <div class="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                <span class="font-mono">${window.esc(B)}</span>
                <span>•</span>
                <span>${window.esc(j)}</span>
              </div>
            </td>
            <td class="p-3 text-center">${q}</td>
            <td class="p-3 font-mono text-slate-600">${y(C.startDate)}</td>
            <td class="p-3">${J}</td>
            <td class="p-3 text-center">
              <span class="inline-block px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-700">
                ${C.seniorityLabel}
              </span>
            </td>
            <td class="p-3 text-right font-mono text-slate-600">${C.totalDaysWorked} d</td>
            <td class="p-3 text-right font-mono font-bold text-blue-700 bg-blue-50/30">${C.diasCausados}</td>
            <td class="p-3 text-right font-mono font-bold text-emerald-700 bg-emerald-50/30">${C.diasDisfrutados}</td>
            <td class="p-3 text-right font-mono text-cyan-700 bg-cyan-50/30">${C.diasCompensados}</td>
            <td class="p-3 text-right font-mono font-black">${G}</td>
            <td class="p-3">
              <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                <div class="bg-emerald-500 h-2 rounded-full transition-all" style="width: ${C.pctDisfrutado}%"></div>
              </div>
              <div class="text-[10px] text-slate-500 font-mono mt-0.5 text-right">${C.pctDisfrutado}% disfrutado</div>
            </td>
            <td class="p-3 text-center">
              <div class="flex items-center justify-center gap-1.5">
                <button type="button" class="btn btn-outline btn-xs px-2.5 py-1 text-[11px] font-semibold text-blue-700 border-blue-300 hover:bg-blue-50 btn-registrar-indiv" data-emp-id="${C.emp.id}" title="Nuevo Registro">
                  <i class="fas fa-calendar-plus mr-1"></i>Nuevo Registro
                </button>
                <button type="button" class="btn btn-outline btn-xs px-2 py-1 text-[11px] font-semibold text-slate-700 border-slate-300 hover:bg-slate-100 btn-kardex-indiv" data-emp-id="${C.emp.id}" title="Ver Kárdex">
                  <i class="fas fa-clock-rotate-left"></i>
                </button>
              </div>
            </td>
          </tr>
        `}).join(""),N.querySelectorAll(".btn-registrar-indiv").forEach(C=>{C.addEventListener("click",()=>{const R=C.getAttribute("data-emp-id");to(R,f,()=>qa(e))})}),N.querySelectorAll(".btn-kardex-indiv").forEach(C=>{C.addEventListener("click",()=>{const R=C.getAttribute("data-emp-id"),B=f.find(j=>j.emp.id===R);B&&cs(B)})})};v==null||v.addEventListener("input",m),I==null||I.addEventListener("click",()=>{v&&(v.value=""),m(),v==null||v.focus()}),L==null||L.addEventListener("change",m),m(),(o=document.getElementById("btn-vac-nuevo"))==null||o.addEventListener("click",()=>{to(null,f,()=>qa(e))}),(a=document.getElementById("btn-vac-export"))==null||a.addEventListener("click",()=>{const D=document.getElementById("tbl-libro-vacaciones");D&&exportHtmlTableToExcel(D.outerHTML,`Libro_Vacaciones_GRAVY_${todayStr()}`)})}catch(s){e.innerHTML=`<div class="p-8 text-center text-rose-500 font-sans"><i class="fas fa-circle-exclamation mr-2"></i>Error al cargar Libro de Vacaciones: ${s.message}</div>`}}function to(e,o,a){var L,k;let s=o.find(m=>m.emp.id===e)||(e?null:o[0]);const r=todayStr(),t=m=>{if(!m)return"";const D=(m.first_name||"").trim(),S=(m.last_name||"").trim();return D&&S?`${D} ${S}`:m.name||m.commercial_name||"Colaborador"},i=s?t(s.emp):"",d=((L=s==null?void 0:s.emp)==null?void 0:L.doc_number)||"—",l=`
    <form id="form-registrar-vacacion" class="space-y-4 text-xs font-sans" onsubmit="return false;">
      <!-- Buscador Dinámico de Tercero / Colaborador -->
      <div class="form-group mb-0 relative">
        <label class="form-label font-bold text-slate-700 flex items-center justify-between">
          <span>Colaborador / Tercero <span class="text-rose-500">*</span></span>
          <span class="text-[10px] text-slate-400 font-normal">Búsqueda dinámica por nombre o documento</span>
        </label>
        <div class="relative flex items-center">
          <i class="fas fa-search absolute left-3 top-2.5 text-slate-400 text-xs pointer-events-none"></i>
          <input type="text" id="vac-reg-emp-search" class="form-input text-xs pl-8 pr-8 bg-white border-slate-300 w-full"
            placeholder="Escribe el nombre o documento del colaborador..."
            value="${window.esc(i)}"
            autocomplete="off">
          <button type="button" id="vac-reg-emp-clear" class="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 text-xs ${s?"":"hidden"}" title="Limpiar selección">
            <i class="fas fa-times-circle"></i>
          </button>
        </div>
        <input type="hidden" id="vac-reg-emp" value="${s?s.emp.id:""}">

        <!-- Dropdown flotante con resultados en tiempo real -->
        <div id="vac-reg-emp-results" class="hidden absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-xl max-h-56 overflow-y-auto z-50 divide-y divide-slate-100 text-xs"></div>
      </div>

      <!-- Tarjeta Informativa del Saldo del Colaborador -->
      <div class="bg-blue-50/70 border border-blue-200 rounded-xl p-3 flex items-center justify-between text-xs" id="vac-emp-info-badge">
        <div>
          <div class="font-bold text-slate-800 text-xs" id="vac-badge-name">${window.esc(i||"Ningún colaborador seleccionado")}</div>
          <div class="text-[10px] text-slate-500 font-mono mt-0.5" id="vac-badge-doc">Doc: ${window.esc(d)}</div>
        </div>
        <div class="flex items-center gap-4 text-right">
          <div>
            <div class="text-[10px] text-slate-400 font-bold uppercase">Causados</div>
            <strong class="text-blue-900 font-mono" id="vac-badge-causados">${(s==null?void 0:s.diasCausados)??0}</strong>
          </div>
          <div>
            <div class="text-[10px] text-slate-400 font-bold uppercase">Tomados</div>
            <strong class="text-slate-700 font-mono" id="vac-badge-tomados">${(s==null?void 0:s.totalTomados)??0}</strong>
          </div>
          <div>
            <div class="text-[10px] text-emerald-700 font-bold uppercase">Saldo Disponible</div>
            <strong class="text-emerald-800 font-mono text-sm font-extrabold" id="vac-badge-saldo">${(s==null?void 0:s.saldoPendiente)??0} días</strong>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label font-bold text-slate-700">Modalidad de Vacaciones <span class="text-rose-500">*</span></label>
          <select id="vac-reg-type" class="form-input text-xs bg-white text-slate-900 border-slate-300 w-full">
            <option value="VACACIONES">Disfrute en Tiempo (Total o Parcial)</option>
            <option value="VACACIONES_COMPENSADAS">Compensadas en Dinero (Hasta 50%)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-slate-700">Período Causado a Imputar</label>
          <input type="text" id="vac-reg-periodo" class="form-input text-xs border-slate-300 w-full" placeholder="Ej: 2024 - 2025 (Automático)">
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-3" id="vac-dates-row">
        <div class="form-group mb-0">
          <label class="form-label font-bold text-slate-700">Fecha Inicio <span class="text-rose-500">*</span></label>
          <input type="date" id="vac-reg-start" class="form-input text-xs border-slate-300 w-full" value="${r}" required>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-slate-700">Días Hábiles a Tomar <span class="text-rose-500">*</span></label>
          <input type="number" id="vac-reg-qty" class="form-input text-xs border-slate-300 w-full font-mono font-bold" min="1" max="60" step="1" value="${s?Math.min(15,Math.max(1,Math.round(s.saldoPendiente||15))):15}" required>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-slate-700">Fecha Reintegro a Labores</label>
          <input type="date" id="vac-reg-return" class="form-input text-xs border-slate-300 w-full">
        </div>
      </div>

      <div class="form-group mb-0">
        <label class="form-label font-bold text-slate-700">Observaciones / Concepto Legal</label>
        <textarea id="vac-reg-notes" class="form-input text-xs border-slate-300 w-full" rows="2" placeholder="Detalle de solicitud aprobada, disfrute fraccionado o liquidación acordada..."></textarea>
      </div>
    </form>
  `;openModal('<i class="fas fa-calendar-plus text-indigo-600 mr-2"></i>Nuevo Registro de Vacaciones',l,`
    <button type="button" class="btn btn-outline text-xs" onclick="closeModal()">Cancelar</button>
    <button type="button" class="btn btn-primary text-xs font-bold" id="btn-save-vacacion"><i class="fas fa-check mr-1"></i>Guardar Registro</button>
  `,!0);const _=document.getElementById("vac-reg-emp-search"),h=document.getElementById("vac-reg-emp"),w=document.getElementById("vac-reg-emp-clear"),y=document.getElementById("vac-reg-emp-results"),f=document.getElementById("vac-badge-name"),A=document.getElementById("vac-badge-doc"),x=document.getElementById("vac-badge-causados"),p=document.getElementById("vac-badge-tomados"),T=document.getElementById("vac-badge-saldo"),g=document.getElementById("vac-reg-qty"),N=m=>{if(s=m,m){const D=t(m.emp);h.value=m.emp.id,_.value=D,w.classList.remove("hidden"),f.innerText=D,A.innerText=`Doc: ${m.emp.doc_number||"—"} • ${m.isTerminated?`Retirado (${m.endDate})`:"Contrato Activo"}`,x.innerText=String(m.diasCausados??0),p.innerText=String(m.totalTomados??0),T.innerText=`${m.saldoPendiente??0} días`,g&&m.saldoPendiente>0&&(g.value=String(Math.min(15,Math.max(1,Math.round(m.saldoPendiente)))))}else h.value="",w.classList.add("hidden"),f.innerText="Ningún colaborador seleccionado",A.innerText="Doc: —",x.innerText="0",p.innerText="0",T.innerText="0 días"},v=m=>{if(!y)return;const D=(m||"").toLowerCase().trim(),S=o.filter(O=>{if(!D)return!0;const C=(O.emp.name||`${O.emp.first_name||""} ${O.emp.last_name||""}`).toLowerCase(),R=String(O.emp.doc_number||"").toLowerCase();return C.includes(D)||R.includes(D)});S.length?y.innerHTML=S.map(O=>{const C=t(O.emp),R=O.emp.doc_number||"—";return`
          <div class="vac-emp-item p-2.5 hover:bg-indigo-50 cursor-pointer transition-colors flex items-center justify-between ${O.emp.id===h.value?"bg-indigo-50/60 font-bold":""}" data-id="${O.emp.id}">
            <div>
              <div class="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                <span>${window.esc(C)}</span>
                ${O.isTerminated?'<span class="text-[9px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-semibold">Retirado</span>':'<span class="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">Activo</span>'}
              </div>
              <div class="text-[10px] text-slate-400 font-mono">C.C. / NIT: ${window.esc(R)}</div>
            </div>
            <div class="text-right">
              <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${O.saldoPendiente>0?"bg-emerald-100 text-emerald-800":"bg-slate-100 text-slate-600"}">
                Saldo: ${O.saldoPendiente} d
              </span>
            </div>
          </div>
        `}).join(""):y.innerHTML=`<div class="p-3 text-center text-slate-400 text-xs italic">No se encontraron colaboradores con "${window.esc(m)}"</div>`,y.classList.remove("hidden")};_==null||_.addEventListener("focus",()=>v(_.value)),_==null||_.addEventListener("input",()=>{_.value.trim()?w.classList.remove("hidden"):w.classList.add("hidden"),v(_.value)}),w==null||w.addEventListener("click",m=>{m.stopPropagation(),_.value="",N(null),v(""),_.focus()}),y==null||y.addEventListener("click",m=>{const D=m.target.closest(".vac-emp-item");if(!D)return;const S=D.dataset.id,O=o.find(C=>C.emp.id===S);O&&N(O),y.classList.add("hidden")});const I=m=>{!y.contains(m.target)&&m.target!==_&&y.classList.add("hidden")};document.addEventListener("click",I),(k=document.getElementById("btn-save-vacacion"))==null||k.addEventListener("click",async()=>{var j,q,J,G,re,ne,ce;const m=h==null?void 0:h.value,D=((j=document.getElementById("vac-reg-type"))==null?void 0:j.value)||"VACACIONES",S=(q=document.getElementById("vac-reg-start"))==null?void 0:q.value,O=parseFloat(((J=document.getElementById("vac-reg-qty"))==null?void 0:J.value)||"0"),C=(G=document.getElementById("vac-reg-return"))==null?void 0:G.value,R=((re=document.getElementById("vac-reg-periodo"))==null?void 0:re.value)||"",B=((ne=document.getElementById("vac-reg-notes"))==null?void 0:ne.value)||"";if(!m||!S||O<=0)return showToast("Por favor selecciona el colaborador, la fecha de inicio y la cantidad de días.","warning");try{const K=await pb.listAll("payroll_periods",{sort:"-date_from"}).catch(()=>[]),c=K.find(P=>P.status==="draft"||!P.status);let E=(c==null?void 0:c.id)||((ce=K[0])==null?void 0:ce.id);if(!E){const P=new Date,F=P.getFullYear(),V=String(P.getMonth()+1).padStart(2,"0"),X=new Date(F,P.getMonth()+1,0).getDate();E=(await pb.create("payroll_periods",{name:`Nómina ${F}-${V}`,date_from:`${F}-${V}-01`,date_to:`${F}-${V}-${X}`,status:"draft"})).id}const z={employee_id:m,period_id:E,type:D,date_from:S,date_to:C||S,qty:O,amount:0,support_number:R?`PER:${R}`:"",description:`[Libro de Vacaciones] ${O} días de vacaciones (${R?`Período: ${R}`:"Disfrute ordinario"}). ${B?`Obs: ${B}`:""}`.trim(),status:"draft"};await pb.create("payroll_novelties",z),document.removeEventListener("click",I),showToast(`Registro de vacaciones (${O} días) guardado exitosamente.`,"success"),closeModal(),a()}catch(K){showToast(`Error al registrar vacaciones: ${K.message}`,"error")}})}function cs(e){var i;const o=e.emp.name||[e.emp.first_name,e.emp.last_name].filter(Boolean).join(" ")||"Colaborador",a=e.emp.doc_number||"—",s=((i=e.empRule)==null?void 0:i.position)||e.emp.notes||"Colaborador",r=`
    <div class="space-y-4 text-xs font-sans text-slate-800" id="print-vac-kardex">
      <!-- Ficha del Trabajador -->
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="flex items-center gap-2">
            <h4 class="text-base font-bold text-slate-900">${window.esc(o)}</h4>
            ${e.isTerminated?`
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-800 border border-slate-300">
                <i class="fas fa-user-slash text-[9px] text-slate-500"></i>Contrato Finalizado (${e.endDate})
              </span>
            `:`
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                <i class="fas fa-circle-check text-[9px] text-emerald-600"></i>Contrato Activo
              </span>
            `}
          </div>
          <div class="text-xs text-slate-500 font-medium mt-1">
            <span>Doc: <strong class="font-mono">${window.esc(a)}</strong></span>
            <span class="mx-2">•</span>
            <span>Cargo: <strong>${window.esc(s)}</strong></span>
          </div>
        </div>
        <div class="text-right">
          <div class="text-xs text-slate-500">Período Contractual Computado:</div>
          <div class="text-sm font-bold text-slate-900 font-mono">${e.startDate} &rarr; ${e.isTerminated?e.endDate:"Vigente (Hoy)"}</div>
          <div class="text-[11px] text-blue-700 font-semibold mt-0.5">${e.seniorityLabel} de antigüedad (${e.totalDaysWorked} días)</div>
        </div>
      </div>

      ${e.isTerminated?`
        <!-- Aviso Normativo CST para Contratos Concluidos -->
        <div class="bg-amber-50/90 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-start gap-2.5">
          <i class="fas fa-triangle-exclamation text-amber-600 mt-0.5 text-sm"></i>
          <div>
            <strong class="font-bold text-amber-950">Corte de Liquidación Contractual (Art. 186-190 CST):</strong>
            Este contrato de trabajo finalizó el <strong class="font-mono">${e.endDate}</strong>. El cómputo de días laborados y causación de vacaciones se encuentra legalmente congelado a dicha fecha de retiro, garantizando que el colaborador no continúe acumulando pasivo vacacional posterior al cese de actividades.
          </div>
        </div>
      `:""}

      <!-- Métricas del Kárdex -->
      <div class="grid grid-cols-4 gap-2 text-center">
        <div class="border border-slate-200 rounded-xl p-2.5 bg-white">
          <div class="text-[10px] text-slate-400 font-bold uppercase">Días Laborados</div>
          <div class="text-lg font-extrabold text-slate-800 font-mono mt-0.5">${e.totalDaysWorked} d</div>
        </div>
        <div class="border border-blue-200 rounded-xl p-2.5 bg-blue-50/50">
          <div class="text-[10px] text-blue-700 font-bold uppercase">Días Causados</div>
          <div class="text-lg font-extrabold text-blue-900 font-mono mt-0.5">${e.diasCausados}</div>
        </div>
        <div class="border border-emerald-200 rounded-xl p-2.5 bg-emerald-50/50">
          <div class="text-[10px] text-emerald-700 font-bold uppercase">Días Disfrutados / Comp.</div>
          <div class="text-lg font-extrabold text-emerald-900 font-mono mt-0.5">${e.totalTomados}</div>
        </div>
        <div class="border border-amber-200 rounded-xl p-2.5 bg-amber-50/50">
          <div class="text-[10px] text-amber-800 font-bold uppercase">Saldo ${e.isTerminated?"al Retiro":"Actual"}</div>
          <div class="text-lg font-black text-amber-950 font-mono mt-0.5">${e.saldoPendiente} días</div>
        </div>
      </div>

      <!-- Tabla Cronológica de Movimientos -->
      <div class="border border-slate-200 rounded-xl overflow-hidden">
        <div class="bg-slate-800 text-white p-2.5 text-[11px] font-bold flex items-center justify-between">
          <span><i class="fas fa-list-check mr-1.5 text-amber-300"></i>Historial Cronológico de Disfrute y Novedades</span>
          <span class="text-slate-300">${e.novelties.length} registros</span>
        </div>
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-100 text-slate-700 text-[10px] uppercase font-bold border-b border-slate-200">
            <tr>
              <th class="p-2">Fecha Inicio</th>
              <th class="p-2">Fecha Fin / Reintegro</th>
              <th class="p-2">Concepto</th>
              <th class="p-2 text-right">Días Tomados</th>
              <th class="p-2">Observaciones / Período</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${e.novelties.length?e.novelties.map(d=>`
              <tr class="hover:bg-slate-50">
                <td class="p-2 font-mono text-slate-600">${(d.date_from||d.date_start||d.created||"").slice(0,10)}</td>
                <td class="p-2 font-mono text-slate-600">${(d.date_to||d.date_end||"—").slice(0,10)}</td>
                <td class="p-2 font-semibold">
                  <span class="inline-block px-2 py-0.5 rounded text-[10px] ${d.type==="VACACIONES_COMPENSADAS"||d.novelty_type==="VACACIONES_COMPENSADAS"?"bg-cyan-100 text-cyan-800":"bg-emerald-100 text-emerald-800"}">
                    ${d.type==="VACACIONES_COMPENSADAS"||d.novelty_type==="VACACIONES_COMPENSADAS"?"Compensadas Dinero":"Disfrutadas en Tiempo"}
                  </span>
                </td>
                <td class="p-2 text-right font-mono font-bold text-slate-800">${d.qty!==void 0?d.qty:d.quantity||0} días</td>
                <td class="p-2 text-slate-500 italic">${window.esc(d.description||d.notes||"—")}</td>
              </tr>
            `).join(""):`
              <tr><td colspan="5" class="p-6 text-center text-slate-400">No registra salidas ni compensaciones de vacaciones a la fecha.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;openModal(`<i class="fas fa-id-card text-indigo-600 mr-2"></i>Kárdex de Vacaciones — ${window.esc(o)}`,r,`
    <button type="button" class="btn btn-outline text-xs" onclick="closeModal()">Cerrar</button>
    <button type="button" class="btn btn-primary text-xs font-bold" onclick="window.print()">
      <i class="fas fa-print mr-1"></i> Imprimir Kárdex
    </button>
  `,!0)}window.renderNominaVacacionesPage=qa;export{Va as buildMatiasPayrollPayload,qa as renderNominaVacacionesPage};
