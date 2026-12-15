import{C as ae,b as fe}from"./main-DQ2h5Hj1.js";import"./style-bFom1tpi.js";ae.register(...fe);window.renderAgendaPagos=async function(N){N.innerHTML=`
    <div class="p-8 text-center" style="color:#9CA3AF">
      <i class="fas fa-spinner fa-spin mr-2"></i>Cargando agenda de pagos y flujo de caja...
    </div>
  `;try{let $=function(l){const i=Math.abs(l),s=l<0?"-":"";return i>=1e6?`${s}$${(i/1e6).toFixed(1)}M`:i>=1e3?`${s}$${(i/1e3).toFixed(0)}k`:`${s}$${i.toLocaleString("es-CO")}`},oe=function(){var l,i,s,r,x,g,c,y,v,w;N.innerHTML=`
        <div class="anim-slide-up" style="display:flex; flex-direction:column; gap:24px; padding:24px">
          
          <!-- Filtros y Controles Superiores -->
          <div class="stat-card" style="padding: 20px; border-radius: 16px;">
            <div style="display:flex; flex-wrap:wrap; gap:16px; align-items:flex-end; justify-content:space-between">
              <div style="display:flex; flex-wrap:wrap; gap:16px; align-items:flex-end">
                <div class="form-group" style="margin-bottom:0">
                  <label class="form-label" style="font-size:11px">Desde</label>
                  <input type="date" id="agenda-filter-from" class="form-input" value="${a.dateFrom}" style="max-width:150px">
                </div>
                <div class="form-group" style="margin-bottom:0">
                  <label class="form-label" style="font-size:11px">Hasta</label>
                  <input type="date" id="agenda-filter-to" class="form-input" value="${a.dateTo}" style="max-width:150px">
                </div>
                <div class="form-group" style="margin-bottom:0">
                  <label class="form-label" style="font-size:11px">Tipo</label>
                  <select id="agenda-filter-type" class="form-input" style="max-width:180px">
                    <option value="TODOS" ${a.type==="TODOS"?"selected":""}>Todos los Vencimientos</option>
                    <option value="cxp_proveedor" ${a.type==="cxp_proveedor"?"selected":""}>CXP Proveedores Locales</option>
                    <option value="cxp_importacion" ${a.type==="cxp_importacion"?"selected":""}>CXP Importaciones (FOB/Fletes/Navieras)</option>
                    <option value="cxc_cliente" ${a.type==="cxc_cliente"?"selected":""}>CXC Clientes (Cartera)</option>
                    <option value="impuesto_dian_iva" ${a.type==="impuesto_dian_iva"?"selected":""}>Impuesto IVA (DIAN)</option>
                    <option value="impuesto_dian_retencion" ${a.type==="impuesto_dian_retencion"?"selected":""}>Retenciones (DIAN)</option>
                    <option value="exogena_dian" ${a.type==="exogena_dian"?"selected":""}>Info Exógena (DIAN)</option>
                    <option value="otro" ${a.type==="otro"?"selected":""}>Otros Vencimientos</option>
                  </select>
                </div>
                <div class="form-group" style="margin-bottom:0">
                  <label class="form-label" style="font-size:11px">Estado</label>
                  <select id="agenda-filter-status" class="form-input" style="max-width:150px">
                    <option value="TODOS" ${a.status==="TODOS"?"selected":""}>Todos los Estados</option>
                    <option value="pendiente" ${a.status==="pendiente"?"selected":""}>Pendiente</option>
                    <option value="programado" ${a.status==="programado"?"selected":""}>Programado</option>
                    <option value="pagado" ${a.status==="pagado"?"selected":""}>Pagado</option>
                    <option value="vencido" ${a.status==="vencido"?"selected":""}>Vencido</option>
                  </select>
                </div>
              </div>
              
              <div style="display:flex; gap:8px">
                <button id="btn-agenda-sync" class="btn btn-outline" style="border-color:#3b82f6; color:#2563eb" title="Sincronizar facturas de compra y venta a crédito existentes">
                  <i class="fas fa-arrows-rotate mr-1"></i> Sincronizar Cartera & CXP
                </button>
                <button id="btn-agenda-dian" class="btn btn-outline" style="border-color:var(--accent-violet-strong); color:var(--accent-violet-strong)">
                  <i class="fas fa-calendar-plus mr-1"></i> Calendario DIAN 2026
                </button>
                <button id="btn-agenda-nuevo" class="btn btn-primary">
                  <i class="fas fa-plus mr-1"></i> Programar Pago
                </button>
              </div>
            </div>
          </div>

          <!-- Tarjetas KPI: Rolling Cashflow (Real Ejecutado + Proyectado) -->
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:16px">
            <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04)">
              <div style="color:#5B21B6; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.5px">Cobros / Recaudos (CXC)</div>
              <div id="kpi-total-cxc" style="font-size:22px; font-weight:800; color:#059669; margin-top:6px">$0</div>
              <p id="kpi-sub-cxc" style="color:#6D28D9; font-size:11px; margin-top:4px; opacity:0.85">Real RC: $0 | Proy: $0</p>
            </div>
            <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04)">
              <div style="color:#5B21B6; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.5px">Pagos Proveedores (CXP)</div>
              <div id="kpi-total-cxp" style="font-size:22px; font-weight:800; color:#EA580C; margin-top:6px">$0</div>
              <p id="kpi-sub-cxp" style="color:#6D28D9; font-size:11px; margin-top:4px; opacity:0.85">Real CE: $0 | Proy: $0</p>
            </div>
            <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04)">
              <div style="color:#5B21B6; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.5px">Impuestos & DIAN</div>
              <div id="kpi-total-dian" style="font-size:22px; font-weight:800; color:#7C3AED; margin-top:6px">$0</div>
              <p style="color:#6D28D9; font-size:11px; margin-top:4px; opacity:0.85">Compromisos fiscales del periodo</p>
            </div>
            <div class="stat-card" style="background:#F5F3FF;border:1px solid #DDD6FE;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04)">
              <div style="color:#5B21B6; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.5px">Total Vencido</div>
              <div id="kpi-total-vencido" style="font-size:22px; font-weight:800; color:#DC2626; margin-top:6px">$0</div>
              <p style="color:#DC2626; font-size:11px; margin-top:4px">Obligaciones fuera de plazo</p>
            </div>
            <div class="stat-card" style="background:#F5F3FF;border:1.5px solid #7C3AED;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px rgba(124,58,237,0.04)">
              <div style="color:#5B21B6; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.5px">Flujo Neto Rolling</div>
              <div id="kpi-total-neto" style="font-size:22px; font-weight:800; color:#1E1B4B; margin-top:6px">$0</div>
              <p id="kpi-sub-neto" style="color:#6D28D9; font-size:11px; margin-top:4px; opacity:0.85">Neto Real a Hoy: $0</p>
            </div>
          </div>

          <!-- Grid principal: Gráfico y Calendario -->
          <div style="display:grid; grid-template-columns: 1fr; gap:24px;">
            
            <!-- Gráfica de proyección / flujo diario -->
            <div class="stat-card" style="padding:24px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px">
                <div>
                  <h3 class="text-sm font-bold" style="color:var(--text-strong); text-transform:uppercase; letter-spacing:.5px">
                    <i class="fas fa-chart-line mr-2" style="color:var(--accent-violet)"></i>Flujo de Caja Diario: Ejecutado Real (RC/CE) vs Proyecciones Futuras
                  </h3>
                  <p style="font-size:11px; color:var(--text-muted); margin:2px 0 0 0">
                    Muestra los ingresos y egresos bancarios contabilizados hasta hoy y la proyección de vencimientos futuros.
                  </p>
                </div>
              </div>
              <div style="height: 280px; position: relative;">
                <canvas id="agenda-projection-chart"></canvas>
              </div>
            </div>

            <!-- Calendario Interactivo de Vencimientos -->
            <div class="stat-card" style="padding:24px; border-radius:18px;">
              <!-- Toolbar del Calendario -->
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:16px; margin-bottom:20px; padding-bottom:16px; border-bottom:1px solid var(--border-soft)">
                <div style="display:flex; align-items:center; gap:12px">
                  <div style="width:40px; height:40px; border-radius:12px; background:linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%); display:flex; align-items:center; justify-content:center; color:#fff; box-shadow:0 4px 10px rgba(109,40,217,0.25)">
                    <i class="fas fa-calendar-days text-lg"></i>
                  </div>
                  <div>
                    <h3 id="cal-month-title" class="text-lg font-extrabold" style="color:var(--text-strong); margin:0; line-height:1.2">
                      ${q[a.calendarMonth]} ${a.calendarYear}
                    </h3>
                    <p style="font-size:12px; color:var(--text-muted); margin:0">Haz clic en cualquier día para inspeccionar cobros reales, pagos efectuados o vencimientos programados</p>
                  </div>
                </div>

                <!-- Controles de Navegación del Calendario -->
                <div style="display:flex; align-items:center; gap:10px">
                  <div style="display:flex; background:rgba(15,23,42,0.04); padding:3px; border-radius:10px; border:1px solid var(--border-soft)">
                    <button id="btn-cal-prev" class="btn btn-sm btn-ghost" style="padding:6px 12px; border-radius:8px" title="Mes Anterior">
                      <i class="fas fa-chevron-left"></i>
                    </button>
                    <button id="btn-cal-today" class="btn btn-sm btn-ghost font-bold" style="padding:6px 14px; border-radius:8px" title="Ir al Mes Actual">
                      Hoy
                    </button>
                    <button id="btn-cal-next" class="btn btn-sm btn-ghost" style="padding:6px 12px; border-radius:8px" title="Mes Siguiente">
                      <i class="fas fa-chevron-right"></i>
                    </button>
                  </div>
                  <span id="agenda-count-badge" class="badge" style="background:#EDE9FE; color:#6D28D9; font-size:12px; font-weight:700; padding:6px 14px; border-radius:10px">
                    0 Vencimientos
                  </span>
                </div>
              </div>

              <!-- Leyenda Rápida de Colores -->
              <div style="display:flex; flex-wrap:wrap; gap:16px; align-items:center; margin-bottom:18px; font-size:11px; font-weight:600; color:var(--text-muted); padding:0 4px">
                <div style="display:flex; align-items:center; gap:6px">
                  <span style="width:10px; height:10px; border-radius:3px; background:#059669; display:inline-block"></span>
                  <span>Recaudo Real Contabilizado (RC)</span>
                </div>
                <div style="display:flex; align-items:center; gap:6px">
                  <span style="width:10px; height:10px; border-radius:3px; background:#DC2626; display:inline-block"></span>
                  <span>Pago Real Contabilizado (CE)</span>
                </div>
                <div style="display:flex; align-items:center; gap:6px">
                  <span style="width:10px; height:10px; border-radius:3px; background:#10B981; display:inline-block"></span>
                  <span>Cobro Proyectado (CXC)</span>
                </div>
                <div style="display:flex; align-items:center; gap:6px">
                  <span style="width:10px; height:10px; border-radius:3px; background:#F97316; display:inline-block"></span>
                  <span>CXP Proveedores</span>
                </div>
                <div style="display:flex; align-items:center; gap:6px">
                  <span style="width:10px; height:10px; border-radius:3px; background:#0284C7; display:inline-block"></span>
                  <span>CXP Importación</span>
                </div>
                <div style="display:flex; align-items:center; gap:6px">
                  <span style="width:10px; height:10px; border-radius:3px; background:#8B5CF6; display:inline-block"></span>
                  <span>Impuestos DIAN</span>
                </div>
                <div style="display:flex; align-items:center; gap:6px">
                  <span style="width:10px; height:10px; border-radius:3px; background:#EF4444; display:inline-block"></span>
                  <span>Vencidos en Mora</span>
                </div>
              </div>

              <!-- Grid del Calendario -->
              <div style="overflow-x:auto">
                <div id="agenda-calendar-container" style="min-width:760px"></div>
              </div>
            </div>

          </div>
        </div>
      `,(l=document.getElementById("agenda-filter-from"))==null||l.addEventListener("change",o=>{if(a.dateFrom=o.target.value,a.dateFrom){const e=a.dateFrom.split("-").map(Number);e.length===3&&(a.calendarYear=e[0],a.calendarMonth=e[1]-1)}S()}),(i=document.getElementById("agenda-filter-to"))==null||i.addEventListener("change",o=>{a.dateTo=o.target.value,S()}),(s=document.getElementById("agenda-filter-type"))==null||s.addEventListener("change",o=>{a.type=o.target.value,S()}),(r=document.getElementById("agenda-filter-status"))==null||r.addEventListener("change",o=>{a.status=o.target.value,S()}),(x=document.getElementById("btn-cal-prev"))==null||x.addEventListener("click",()=>{J(-1)}),(g=document.getElementById("btn-cal-next"))==null||g.addEventListener("click",()=>{J(1)}),(c=document.getElementById("btn-cal-today"))==null||c.addEventListener("click",()=>{const o=new Date;K(o.getFullYear(),o.getMonth())}),(y=document.getElementById("btn-agenda-nuevo"))==null||y.addEventListener("click",()=>{Z()}),(v=document.getElementById("btn-agenda-dian"))==null||v.addEventListener("click",()=>{le()}),(w=document.getElementById("btn-agenda-sync"))==null||w.addEventListener("click",async()=>{const o=document.getElementById("btn-agenda-sync");o&&(o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Sincronizando...');try{const e=window.SupplyChainOrchestrator;if(e&&typeof e.syncHistoricalInvoicesToAgenda=="function"){const n=await e.syncHistoricalInvoicesToAgenda();window.showToast(`Sincronización completada. Se incorporaron ${n} facturas históricas a la agenda.`,"success"),window.renderAgendaPagos(N)}else throw new Error("Servicio de sincronización no disponible.")}catch(e){window.showToast("Error al sincronizar facturas: "+(e.message||e),"error"),o&&(o.disabled=!1,o.innerHTML='<i class="fas fa-arrows-rotate mr-1"></i> Sincronizar Cartera & CXP')}}),S()},J=function(l){let i=a.calendarMonth+l,s=a.calendarYear;i<0?(i=11,s--):i>11&&(i=0,s++),K(s,i)},K=function(l,i){a.calendarYear=l,a.calendarMonth=i;const s=new Date(l,i,1),r=new Date(l,i+1,0);a.dateFrom=_(s),a.dateTo=_(r);const x=document.getElementById("agenda-filter-from"),g=document.getElementById("agenda-filter-to");x&&(x.value=a.dateFrom),g&&(g.value=a.dateTo),S()},ne=function(l){const i=document.getElementById("agenda-calendar-container");if(!i)return;const s=a.calendarYear,r=a.calendarMonth,g=new Date(s,r,1).getDay(),c=g===0?6:g-1,y=new Date(s,r+1,0).getDate(),v=new Date(s,r,0).getDate(),w=Math.ceil((c+y)/7)*7,e=_(new Date),n=L.filter(d=>{const b=a.type==="TODOS"||d.type===a.type,p=a.status==="TODOS"||d.status===a.status;return b&&p}),h=new Map;n.forEach(d=>{h.has(d.due_date)||h.set(d.due_date,[]),h.get(d.due_date).push(d)});const f=new Map;R.transactions.forEach(d=>{f.has(d.date)||f.set(d.date,[]),f.get(d.date).push(d)});let C=`
        <div style="display:grid; grid-template-columns: repeat(7, 1fr); gap:8px; margin-bottom:8px">
          ${pe.map(d=>`
            <div style="background:#F1F5F9; color:#475569; font-size:11px; font-weight:800; text-align:center; padding:9px 4px; border-radius:8px; text-transform:uppercase; letter-spacing:.5px">
              ${d}
            </div>
          `).join("")}
        </div>
        <div style="display:grid; grid-template-columns: repeat(7, 1fr); gap:8px">
      `;for(let d=0;d<w;d++){let b=s,p=r,F=0,k=!0;d<c?(F=v-c+d+1,p=r-1,p<0&&(p=11,b--),k=!1):d>=c+y?(F=d-(c+y)+1,p=r+1,p>11&&(p=0,b++),k=!1):F=d-c+1;const D=`${b}-${H(p+1)}-${H(F)}`,A=D===e,t=D<=e,m=h.get(D)||[],E=f.get(D)||[];let O=0,Y=0;E.forEach(u=>{u.type==="RC"?O+=u.amount:Y+=u.amount});let G=0,U=0,Q=!1;m.forEach(u=>{u.status==="vencido"&&(Q=!0),u.status!=="pagado"&&(u.type==="cxc_cliente"?G+=u.amount:U+=u.amount)});const V=t?O+G-(Y+U):G-U,ee=m.length>0||E.length>0;let te=k?"#FFFFFF":"#F8FAFC",X="1px solid #E2E8F0",ue=k?"1":"0.45";A?(X="2px solid #8B5CF6",te="#FAF5FF"):Q&&(X="1px solid #FECACA"),C+=`
          <div class="cal-day-cell" data-date="${D}" style="
            min-height: 118px;
            background: ${te};
            border: ${X};
            border-radius: 12px;
            padding: 8px 10px;
            display: flex;
            flex-direction: column;
            cursor: pointer;
            transition: all 0.15s ease;
            position: relative;
            box-shadow: 0 1px 2px rgba(0,0,0,0.03);
          " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 14px rgba(0,0,0,0.06)'; this.style.borderColor='#CBD5E1'"
             onmouseout="this.style.transform='none'; this.style.boxShadow='0 1px 2px rgba(0,0,0,0.03)'; this.style.borderColor='${X.split(" ")[2]}'">
            
            <!-- Encabezado de la celda: Número de día y Saldo del Día -->
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px">
              <div style="display:flex; align-items:center; gap:6px">
                <span style="font-size:13px; font-weight:800; color:${A?"#7C3AED":"#1E293B"}; opacity:${ue}">
                  ${F}
                </span>
                ${A?'<span style="background:#7C3AED; color:#fff; font-size:9px; font-weight:800; padding:1px 5px; border-radius:6px">Hoy</span>':""}
                ${E.length>0?'<span style="background:#ECFDF5; color:#047857; font-size:8.5px; font-weight:800; padding:1px 4px; border-radius:4px" title="Movimientos bancarios reales ejecutados">Real</span>':""}
              </div>

              ${ee?`
                <div style="font-size:10px; font-weight:800; padding:1px 6px; border-radius:6px; ${V>0?"background:#ECFDF5; color:#059669":V<0?"background:#FEF2F2; color:#DC2626":"background:#F3F4F6; color:#4B5563"}" title="Flujo neto del día: ${$(V)}">
                  ${V>0?"+":""}${$(V)}
                </div>
              `:""}
            </div>

            <!-- Chips de Movimientos Reales y Vencimientos Programados -->
            <div style="display:flex; flex-direction:column; gap:4px; flex:1">
              
              <!-- Chips de Movimientos Reales Contabilizados (RC / CE) -->
              ${E.slice(0,2).map(u=>{const B=u.type==="RC",W=B?"#ECFDF5":"#FEF2F2",I=B?"#065F46":"#991B1B",z=B?"#A7F3D0":"#FECACA",P=B?"fa-money-bill-transfer":"fa-receipt";return`
                  <div style="
                    display:flex;
                    align-items:center;
                    justify-content:space-between;
                    background: ${W};
                    color: ${I};
                    border: 1px solid ${z};
                    border-left: 3px solid ${B?"#059669":"#DC2626"};
                    border-radius: 6px;
                    padding: 2px 6px;
                    font-size: 9.5px;
                    font-weight: 700;
                    line-height: 1.3;
                  " title="${B?"RC":"CE"}: ${u.number} — ${u.third_name} (${$(u.amount)}) [REAL CONTABILIZADO]">
                    <div style="display:flex; align-items:center; gap:4px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:68%">
                      <i class="fas ${P}" style="font-size:8.5px"></i>
                      <span style="overflow:hidden; text-overflow:ellipsis">${u.number}</span>
                    </div>
                    <span style="font-weight:800; font-size:9px; white-space:nowrap">${B?"+":"-"}${$(u.amount)}</span>
                  </div>
                `}).join("")}

              <!-- Chips de Vencimientos Programados de la Agenda -->
              ${m.slice(0,Math.max(1,3-E.length)).map(u=>{const B=u.status==="pagado",W=u.status==="vencido";let I="#F3F4F6",z="#374151",P="#E5E7EB",T="fa-circle-dot";u.type==="cxc_cliente"?(I="#ECFDF5",z="#065F46",P="#A7F3D0",T="fa-hand-holding-dollar"):u.type==="cxp_proveedor"?(I="#FFF7ED",z="#9A3412",P="#FED7AA",T="fa-truck-field"):u.type==="cxp_importacion"?(I="#F0F9FF",z="#075985",P="#BAE6FD",T="fa-ship"):(u.type.startsWith("impuesto_dian")||u.type==="exogena_dian")&&(I="#FAF5FF",z="#581C87",P="#E9D5FF",T="fa-building-columns"),W?(I="#FEE2E2",z="#991B1B",P="#FCA5A5",T="fa-triangle-exclamation"):B&&(I="#D1FAE5",z="#065F46",P="#6EE7B7",T="fa-check");const xe=u.title.length>20?u.title.substring(0,20)+"...":u.title;return`
                  <div style="
                    display:flex;
                    align-items:center;
                    justify-content:space-between;
                    background: ${I};
                    color: ${z};
                    border: 1px solid ${P};
                    border-radius: 6px;
                    padding: 2px 6px;
                    font-size: 9.5px;
                    font-weight: 700;
                    line-height: 1.3;
                    ${B?"opacity:0.75; text-decoration:line-through":""}
                  " title="${u.title} — ${$(u.amount)} (${u.status.toUpperCase()})">
                    <div style="display:flex; align-items:center; gap:4px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:68%">
                      <i class="fas ${T}" style="font-size:8.5px"></i>
                      <span style="overflow:hidden; text-overflow:ellipsis">${xe}</span>
                    </div>
                    <span style="font-weight:800; font-size:9px; white-space:nowrap">${$(u.amount)}</span>
                  </div>
                `}).join("")}

              ${m.length+E.length>3?`
                <div style="font-size:9.5px; font-weight:800; color:#6D28D9; background:#EDE9FE; border-radius:6px; padding:1px 4px; text-align:center; margin-top:auto">
                  + ${m.length+E.length-3} más...
                </div>
              `:""}

              ${ee?"":`
                <div style="display:flex; align-items:center; justify-content:center; height:100%; opacity:0; transition:opacity 0.15s" class="hover-add-indicator">
                  <span style="font-size:10px; color:#94A3B8; font-weight:600"><i class="fas fa-plus mr-1"></i>Añadir</span>
                </div>
              `}
            </div>

          </div>
        `}C+="</div>",i.innerHTML=C,i.querySelectorAll(".cal-day-cell").forEach(d=>{d.addEventListener("click",()=>{const b=d.getAttribute("data-date");if(!b)return;const p=h.get(b)||[],F=f.get(b)||[];ie(b,p,F)})})},ie=function(l,i,s=[]){var D,A;const r=l.split("-").map(Number),x=new Date(r[0],r[1]-1,r[2]),g=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"][x.getDay()],c=q[r[1]-1],y=`${g}, ${r[2]} de ${c} de ${r[0]}`,v=window.fmt||(t=>`$ ${t.toLocaleString("es-CO")}`);let w=0,o=0;s.forEach(t=>{t.type==="RC"?w+=t.amount:o+=t.amount});let e=0,n=0;i.forEach(t=>{t.status!=="pagado"&&(t.type==="cxc_cliente"?e+=t.amount:n+=t.amount)});const h=_(new Date),f=l<=h,C=f?w+e-(o+n):e-n,d={cxp_proveedor:"CXP Proveedor",cxp_importacion:"CXP Importación",cxc_cliente:"CXC Cliente (Cartera)",impuesto_dian_iva:"IVA (DIAN)",impuesto_dian_retencion:"Rete. (DIAN)",exogena_dian:"Exógena (DIAN)",otro:"Otro"},b={cxp_proveedor:"#F97316",cxp_importacion:"#0284C7",cxc_cliente:"#10B981",impuesto_dian_iva:"#A855F7",impuesto_dian_retencion:"#6366F1",exogena_dian:"#EF4444",otro:"#6B7280"},p={pendiente:"background:#FEF3C7; color:#D97706; font-size:11px; padding:2px 8px; border-radius:12px; font-weight:700",programado:"background:#DBEAFE; color:#2563EB; font-size:11px; padding:2px 8px; border-radius:12px; font-weight:700",pagado:"background:#D1FAE5; color:#059669; font-size:11px; padding:2px 8px; border-radius:12px; font-weight:700",vencido:"background:#FEE2E2; color:#DC2626; font-size:11px; padding:2px 8px; border-radius:12px; font-weight:700"},F=`
        <div style="display:flex; flex-direction:column; gap:20px">
          
          <!-- Balance financiero del día (Real Contabilizado + Proyección) -->
          <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:12px; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:14px; padding:14px">
            <div>
              <div style="font-size:11px; font-weight:700; color:#059669; text-transform:uppercase">
                Cobros / Recaudos
              </div>
              <div style="font-size:16px; font-weight:800; color:#065F46; margin-top:2px">
                ${v(w+e)}
              </div>
              <div style="font-size:10px; color:#475569; margin-top:2px">
                Real: <strong>${$(w)}</strong> | Proy: <strong>${$(e)}</strong>
              </div>
            </div>
            <div>
              <div style="font-size:11px; font-weight:700; color:#EA580C; text-transform:uppercase">
                Pagos / Egresos
              </div>
              <div style="font-size:16px; font-weight:800; color:#9A3412; margin-top:2px">
                ${v(o+n)}
              </div>
              <div style="font-size:10px; color:#475569; margin-top:2px">
                Real: <strong>${$(o)}</strong> | Proy: <strong>${$(n)}</strong>
              </div>
            </div>
            <div>
              <div style="font-size:11px; font-weight:700; color:#5B21B6; text-transform:uppercase">Flujo Neto</div>
              <div style="font-size:16px; font-weight:800; color:${C>=0?"#10B981":"#EF4444"}; margin-top:2px">
                ${C>=0?"+":""}${v(C)}
              </div>
              <div style="font-size:10px; color:#6B7280; margin-top:2px">
                ${f?"Flujo Ejecutado / Neto":"Proyección Estimada"}
              </div>
            </div>
          </div>

          <!-- SECCIÓN 1: Movimientos Reales Contabilizados en Caja y Bancos (si existen) -->
          ${s.length>0?`
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px">
                <span style="font-size:12px; font-weight:800; color:#047857; text-transform:uppercase; letter-spacing:0.5px">
                  <i class="fas fa-file-invoice-dollar mr-1"></i> Movimientos Reales Contabilizados en Bancos/Caja (${s.length})
                </span>
                <span class="badge" style="background:#D1FAE5; color:#065F46; font-size:10px; font-weight:700">
                  <i class="fas fa-check-double mr-1"></i>Cuentas 11 (Disponible)
                </span>
              </div>
              <div style="display:flex; flex-direction:column; gap:8px">
                ${s.map(t=>{const m=t.type==="RC";return`
                    <div style="
                      background: ${m?"#F0FDF4":"#FEF2F2"};
                      border: 1px solid ${m?"#BBF7D0":"#FECACA"};
                      border-left: 4px solid ${m?"#059669":"#DC2626"};
                      border-radius: 10px;
                      padding: 10px 14px;
                      display: flex;
                      justify-content: space-between;
                      align-items: center;
                    ">
                      <div>
                        <div style="display:flex; align-items:center; gap:8px">
                          <span class="badge" style="background:${m?"#059669":"#DC2626"}; color:#fff; font-size:10px; font-weight:800; padding:2px 6px">
                            ${m?"RECAUDO RC":"COMPROBANTE CE"}
                          </span>
                          <span style="font-size:13px; font-weight:800; color:#0F172A">${t.number}</span>
                          <span style="font-size:12px; color:#475569; font-weight:600">${t.third_name}</span>
                        </div>
                        ${t.description?`<div style="font-size:11px; color:#64748B; margin-top:3px">${t.description}</div>`:""}
                      </div>
                      <div style="text-align:right">
                        <div style="font-size:15px; font-weight:800; color:${m?"#059669":"#DC2626"}">
                          ${m?"+":"-"}${v(t.amount)}
                        </div>
                        <span style="font-size:10px; font-weight:700; color:#4B5563">
                          ${m?"Ingreso Efectivo":"Egreso Efectivo"}
                        </span>
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>
          `:""}

          <!-- SECCIÓN 2: Listado de Obligaciones y Vencimientos Programados -->
          <div>
            <div style="font-size:12px; font-weight:800; color:#4338CA; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:8px">
              <i class="fas fa-calendar-check mr-1"></i> Compromisos y Vencimientos Programados (${i.length})
            </div>

            <div style="display:flex; flex-direction:column; gap:10px; max-height:360px; overflow-y:auto; padding-right:4px">
              ${i.length===0?`
                <div style="text-align:center; padding:24px 16px; color:#94A3B8; background:#F8FAFC; border:1px dashed #CBD5E1; border-radius:10px">
                  <i class="fas fa-calendar-plus text-2xl mb-2" style="opacity:0.6"></i>
                  <p style="margin:0; font-size:12.5px; font-weight:600">No hay compromisos pendientes de agenda registrados para esta fecha.</p>
                </div>
              `:i.map(t=>{const m=t.assigned_roles&&t.assigned_roles.length>0?t.assigned_roles.map(E=>E.toUpperCase()).join(", "):"TODOS";return`
                  <div style="
                    background:#FFFFFF;
                    border:1px solid #E2E8F0;
                    border-radius:12px;
                    padding:12px 14px;
                    display:flex;
                    flex-direction:column;
                    gap:8px;
                    box-shadow:0 1px 3px rgba(0,0,0,0.02);
                  ">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px">
                      <div>
                        <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px">
                          <span class="badge" style="background:rgba(15,23,42,0.05); color:${b[t.type]}; font-size:11px; font-weight:700">
                            ${d[t.type]||t.type}
                          </span>
                          <span style="${p[t.status]}">
                            ${t.status.toUpperCase()}
                          </span>
                          <span style="font-size:11px; color:#64748B; font-weight:600">
                            Roles: ${m}
                          </span>
                        </div>
                        <div style="font-size:13px; font-weight:700; color:#1E293B">${t.title}</div>
                        ${t.description?`<div style="font-size:11px; color:#64748B; margin-top:2px">${t.description}</div>`:""}
                      </div>
                      <div style="text-align:right">
                        <div style="font-size:15px; font-weight:800; color:#0F172A">${v(t.amount)}</div>
                      </div>
                    </div>

                    <!-- Botones de Acción -->
                    <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:2px; padding-top:6px; border-top:1px solid #F1F5F9">
                      ${t.status!=="pagado"?`
                        <button class="btn btn-sm btn-outline text-emerald-600 border-emerald-300 btn-day-mark-paid" data-id="${t.id}" title="Marcar como Pagado">
                          <i class="fas fa-check mr-1"></i> Pagado
                        </button>
                      `:""}
                      <button class="btn btn-sm btn-outline text-blue-600 border-blue-300 btn-day-reprogram" data-id="${t.id}" title="Reprogramar fecha de vencimiento">
                        <i class="fas fa-clock mr-1"></i> Reprogramar
                      </button>
                      <button class="btn btn-sm btn-outline text-red-600 border-red-300 btn-day-delete" data-id="${t.id}" title="Eliminar de la agenda">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                `}).join("")}
            </div>
          </div>

        </div>
      `;window.openModal(`Detalle Diario: ${y}`,F,`
        <div style="display:flex; justify-content:space-between; width:100%; align-items:center">
          <button class="btn btn-primary btn-sm" id="btn-modal-add-for-date">
            <i class="fas fa-plus mr-1"></i> Programar compromiso para esta fecha
          </button>
          <button class="btn btn-outline btn-sm" id="btn-modal-day-close">
            Cerrar
          </button>
        </div>
      `),(D=document.getElementById("btn-modal-day-close"))==null||D.addEventListener("click",()=>{window.closeModal()}),(A=document.getElementById("btn-modal-add-for-date"))==null||A.addEventListener("click",()=>{window.closeModal(),Z(l)}),document.querySelectorAll(".btn-day-mark-paid").forEach(t=>{t.addEventListener("click",async m=>{const E=m.currentTarget.dataset.id;E&&(await updateStatus(E,"pagado"),window.closeModal())})}),document.querySelectorAll(".btn-day-reprogram").forEach(t=>{t.addEventListener("click",m=>{const E=m.currentTarget.dataset.id,O=L.find(Y=>Y.id===E);O&&(window.closeModal(),openReprogramModal(O))})}),document.querySelectorAll(".btn-day-delete").forEach(t=>{t.addEventListener("click",async m=>{const E=m.currentTarget.dataset.id;E&&confirm("¿Estás seguro de que deseas eliminar este vencimiento de la agenda?")&&(await deleteItem(E),window.closeModal())})})},se=function(l){const i=document.getElementById("agenda-projection-chart");if(!i)return;a.chartInstance&&(a.chartInstance.destroy(),a.chartInstance=null);const s=[];try{const[e,n,h]=a.dateFrom.split("-").map(Number),[f,C,d]=a.dateTo.split("-").map(Number),b=new Date(e,n-1,h,12,0,0),p=new Date(f,C-1,d,12,0,0);for(;b<=p;){const F=b.getFullYear(),k=String(b.getMonth()+1).padStart(2,"0"),D=String(b.getDate()).padStart(2,"0");s.push(`${F}-${k}-${D}`),b.setDate(b.getDate()+1)}}catch{}const r=_(new Date),x={},g={};s.forEach(e=>{x[e]=0,g[e]=0}),l.forEach(e=>{if(e.status!=="pagado"){const n=e.due_date;x[n]===void 0&&(x[n]=0,g[n]=0,s.includes(n)||s.push(n)),e.type==="cxc_cliente"?x[n]+=e.amount:g[n]+=e.amount}}),s.sort();const c=[],y=[],v=[];s.forEach(e=>{const n=e<=r;let h=0,f=0;n?(h=(R.dailyRealCxc[e]||0)+(e===r&&x[e]||0),f=(R.dailyRealCxp[e]||0)+(e===r&&g[e]||0)):(h=x[e]||0,f=g[e]||0),c.push(h),y.push(f),v.push(h-f)});const w=s.map(e=>{const n=e.split("-");return`${n[2]}/${n[1]}`});i.getContext("2d")&&(a.chartInstance=new ae(i,{data:{labels:w,datasets:[{type:"bar",label:"Cobros / Ingresos (+)",data:c,backgroundColor:"#10B981",hoverBackgroundColor:"#059669",borderRadius:4,barPercentage:.6,categoryPercentage:.8,order:2},{type:"bar",label:"Pagos / Egresos (-)",data:y,backgroundColor:"#F97316",hoverBackgroundColor:"#EA580C",borderRadius:4,barPercentage:.6,categoryPercentage:.8,order:2},{type:"line",label:"Flujo Neto Rolling",data:v,borderColor:"#2563EB",backgroundColor:"rgba(37, 99, 235, 0.1)",fill:!1,tension:.3,pointRadius:3,pointHoverRadius:6,borderWidth:2,order:1}]},options:{responsive:!0,maintainAspectRatio:!1,interaction:{mode:"index",intersect:!1},plugins:{legend:{display:!0,position:"top",labels:{boxWidth:12,font:{size:11,weight:"bold"}}},tooltip:{callbacks:{title:function(e){if(!e||e.length===0)return"";const n=e[0].dataIndex,h=s[n],f=h<=r;return`${e[0].label} (${h}) — ${f?"Real Ejecutado / Hoy":"Proyección Futura"}`},label:function(e){const n=e.raw||0;return` ${e.dataset.label}: $ ${Number(n).toLocaleString("es-CO")}`}}}},scales:{x:{grid:{display:!1},ticks:{font:{size:10}}},y:{grid:{color:"rgba(0,0,0,0.05)"},ticks:{font:{size:10},callback:function(e){return Math.abs(e)>=1e6?`$ ${(e/1e6).toFixed(1)}M`:Math.abs(e)>=1e3?`$ ${(e/1e3).toFixed(0)}k`:`$ ${e}`}}}}}}))},Z=function(l){var v,w;const i=re.map(o=>`
        <option value="${o.id}">${o.name} (${o.nit})</option>
      `).join(""),s=l||_(new Date),r=`
        <form id="form-agenda-nuevo" style="display:flex; flex-direction:column; gap:16px">
          <div class="form-group">
            <label class="form-label">Tipo de Obligación</label>
            <select id="new-agenda-type" class="form-input" required>
              <option value="cxp_proveedor">Cuentas por Pagar (CXP Proveedor)</option>
              <option value="impuesto_dian_iva">Impuesto de IVA (DIAN)</option>
              <option value="impuesto_dian_retencion">Retención en la Fuente (DIAN)</option>
              <option value="exogena_dian">Información Exógena (DIAN)</option>
              <option value="otro">Otro Compromiso</option>
            </select>
          </div>

          <div class="form-group" id="group-agenda-supplier">
            <label class="form-label">Proveedor</label>
            <select id="new-agenda-supplier" class="form-input">
              <option value="">-- Seleccionar Tercero --</option>
              ${i}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Concepto / Título</label>
            <input type="text" id="new-agenda-title" class="form-input" placeholder="Ej: Pago de retenciones DIAN" required>
          </div>

          <div class="form-group">
            <label class="form-label">Descripción Detallada (Opcional)</label>
            <textarea id="new-agenda-desc" class="form-input" placeholder="Detalles de la transacción..." rows="2"></textarea>
          </div>

          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px">
            <div class="form-group">
              <label class="form-label">Monto ($ COP)</label>
              <input type="number" id="new-agenda-amount" class="form-input" min="0" required placeholder="0">
            </div>
            <div class="form-group">
              <label class="form-label">Fecha de Vencimiento</label>
              <input type="date" id="new-agenda-date" class="form-input" value="${s}" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Roles Asignados</label>
            <div style="display:flex; gap:12px; margin-top:8px">
              <label style="display:flex; align-items:center; gap:6px; font-size:13px">
                <input type="checkbox" name="assigned_roles" value="auxiliar" checked> Auxiliar
              </label>
              <label style="display:flex; align-items:center; gap:6px; font-size:13px">
                <input type="checkbox" name="assigned_roles" value="contador" checked> Contador
              </label>
              <label style="display:flex; align-items:center; gap:6px; font-size:13px">
                <input type="checkbox" name="assigned_roles" value="admin" checked> Admin
              </label>
            </div>
          </div>
        </form>
      `;window.openModal("Programar Pago / Vencimiento",r,`
        <button class="btn btn-outline" id="btn-modal-cancel">Cancelar</button>
        <button class="btn btn-primary" id="btn-modal-save">
          <i class="fas fa-save mr-1"></i>Guardar Recordatorio
        </button>
      `);const g=document.getElementById("new-agenda-type"),c=document.getElementById("new-agenda-title"),y=document.getElementById("group-agenda-supplier");g.addEventListener("change",()=>{const o=g.value;o==="cxp_proveedor"?(y.style.display="block",c.value=""):(y.style.display="none",o==="impuesto_dian_iva"?c.value="Pago Impuesto IVA (DIAN)":o==="impuesto_dian_retencion"?c.value="Declaración de Retención en la Fuente":o==="exogena_dian"?c.value="Presentación de Información Exógena":c.value="")}),(v=document.getElementById("btn-modal-save"))==null||v.addEventListener("click",async()=>{if(!document.getElementById("form-agenda-nuevo").reportValidity())return;const e=g.value;let n=c.value;const h=document.getElementById("new-agenda-desc").value,f=parseFloat(document.getElementById("new-agenda-amount").value)||0,C=document.getElementById("new-agenda-date").value;if(e==="cxp_proveedor"){const p=document.getElementById("new-agenda-supplier");p.value?n=`CXP Proveedor: ${p.options[p.selectedIndex].text}`:n=n||"CXP Proveedor Sin Nombre"}const d=document.querySelectorAll('input[name="assigned_roles"]:checked'),b=[];d.forEach(p=>b.push(p.value));try{const p=await M.create("agenda_vencimientos",{type:e,title:n,description:h,due_date:C,amount:f,status:"pendiente",assigned_roles:b});window.showToast("Vencimiento programado exitosamente","success"),window.closeModal(),L.push({id:p.id,type:p.type,title:p.title,description:p.description,due_date:p.due_date,amount:p.amount||0,status:p.status||"pendiente",assigned_roles:p.assigned_roles||[]}),L.sort((F,k)=>F.due_date.localeCompare(k.due_date)),S(),typeof window.checkUpcomingVencimientos=="function"&&window.checkUpcomingVencimientos()}catch(p){console.error("Error al guardar recordatorio de pago:",p),window.showToast("Error al programar el vencimiento","error")}}),(w=document.getElementById("btn-modal-cancel"))==null||w.addEventListener("click",()=>{window.closeModal()})},le=function(){var s,r;window.openModal("Generar Calendario Tributario DIAN 2026",`
        <div style="display:flex; flex-direction:column; gap:16px">
          <p style="font-size:13px; color:var(--text-muted)">
            El sistema consultará el NIT de la empresa y generará automáticamente los vencimientos oficiales de <strong>Retención en la Fuente</strong> (mensuales) y de <strong>IVA</strong> para el año 2026.
          </p>
          <div class="form-group">
            <label class="form-label">Periodicidad del IVA</label>
            <select id="dian-iva-periodicity" class="form-input">
              <option value="bimestral">IVA Bimestral (Actividades ordinarias / Régimen Común)</option>
              <option value="cuatrimestral">IVA Cuatrimestral (Pequeños contribuyentes / Ingresos bajos)</option>
            </select>
          </div>
        </div>
      `,`
        <button class="btn btn-outline" id="btn-dian-cancel">Cancelar</button>
        <button class="btn btn-primary" id="btn-dian-confirm">
          <i class="fas fa-magic mr-1"></i> Generar Calendario
        </button>
      `),(s=document.getElementById("btn-dian-confirm"))==null||s.addEventListener("click",async()=>{const x=document.getElementById("dian-iva-periodicity").value,g=document.getElementById("btn-dian-confirm");g.disabled=!0,g.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Generando...';try{const c=await fetch(`${M.baseUrl}/api/gravy/agenda/generar-calendario-dian`,{method:"POST",headers:M.headers(),body:JSON.stringify({periodicity:x})}),y=await c.json();if(!c.ok)throw new Error(y.message||"Error al generar el calendario tributario");window.showToast(y.message,"success"),window.closeModal(),window.renderAgendaPagos(N)}catch(c){console.error(c),window.showToast(c.message||"Error al generar el calendario","error"),g.disabled=!1,g.innerHTML='<i class="fas fa-magic mr-1"></i> Generar Calendario'}}),(r=document.getElementById("btn-dian-cancel"))==null||r.addEventListener("click",()=>{window.closeModal()})};const M=window.pb;let L=(await M.listAll("agenda_vencimientos",{sort:"due_date"})).map(l=>({id:l.id,type:l.type,title:l.title,description:l.description,due_date:l.due_date,amount:l.amount||0,status:l.status||"pendiente",assigned_roles:l.assigned_roles||[]}));const re=await M.listAll("third_parties",{filter:"active=true",sort:"name"}),j=new Date,de=new Date(j.getFullYear(),j.getMonth(),1),ce=new Date(j.getFullYear(),j.getMonth()+1,0),H=l=>l.toString().padStart(2,"0"),_=l=>`${l.getFullYear()}-${H(l.getMonth()+1)}-${H(l.getDate())}`,q=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],pe=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"];let a={calendarYear:j.getFullYear(),calendarMonth:j.getMonth(),dateFrom:_(de),dateTo:_(ce),type:"TODOS",status:"TODOS",chartInstance:null},R={transactions:[],dailyRealCxc:{},dailyRealCxp:{},totals:{totalRealCxc:0,totalRealCxp:0,netReal:0}};async function ge(){var l,i,s;try{const r=await fetch(`${M.baseUrl}/api/gravy/agenda/real-cashflow?startDate=${a.dateFrom}&endDate=${a.dateTo}`,{headers:M.headers()});if(r.ok){const x=await r.json();R={transactions:x.transactions||[],dailyRealCxc:x.dailyRealCxc||{},dailyRealCxp:x.dailyRealCxp||{},totals:x.totals||{totalRealCxc:0,totalRealCxp:0,netReal:0}};return}}catch(r){console.warn("Endpoint /api/gravy/agenda/real-cashflow no disponible, usando fallback PB...",r)}try{const r=await M.listAll("tx_lines",{filter:`account_id.code ~ '11%' && tx_id.status = 'active' && tx_id.date >= '${a.dateFrom}' && tx_id.date <= '${a.dateTo} 23:59:59'`,expand:"tx_id,third_party_id"}),x={},g={};let c=0,y=0;const v=new Map;for(const w of r){const o=(l=w.expand)==null?void 0:l.tx_id;if(!o)continue;const e=String(o.number||""),n=e.startsWith("RC"),h=e.startsWith("CE")||e.startsWith("CG")||e.startsWith("EF");if(!n&&!h)continue;const f=String(o.date).slice(0,10),C=Number(n?w.debit||0:w.credit||0);if(!(C<=0))if(n?(c+=C,x[f]=(x[f]||0)+C):(y+=C,g[f]=(g[f]||0)+C),v.has(o.id))v.get(o.id).amount+=C;else{const d=((s=(i=w.expand)==null?void 0:i.third_party_id)==null?void 0:s.name)||o.third_party_name||"Tercero";v.set(o.id,{id:o.id,number:o.number,date:f,type:n?"RC":"CE",third_name:d,description:o.description||w.description||"",amount:C})}}R={transactions:Array.from(v.values()),dailyRealCxc:x,dailyRealCxp:g,totals:{totalRealCxc:c,totalRealCxp:y,netReal:c-y}}}catch(r){console.error("Error en fallback de flujo real:",r),R={transactions:[],dailyRealCxc:{},dailyRealCxp:{},totals:{totalRealCxc:0,totalRealCxp:0,netReal:0}}}}oe();async function S(){await ge();const l=_(new Date),i=L.filter(t=>{const m=t.due_date>=a.dateFrom&&t.due_date<=a.dateTo,E=a.type==="TODOS"||t.type===a.type,O=a.status==="TODOS"||t.status===a.status;return m&&E&&O}),s=R.totals.totalRealCxc||0,r=R.totals.totalRealCxp||0,x=R.totals.netReal||0;let g=0,c=0,y=0,v=0;i.forEach(t=>{const m=t.type==="impuesto_dian_iva"||t.type==="impuesto_dian_retencion"||t.type==="exogena_dian";t.status==="vencido"&&(v+=t.amount),t.status!=="pagado"&&(t.type==="cxc_cliente"?g+=t.amount:t.type==="cxp_proveedor"||t.type==="cxp_importacion"?c+=t.amount:m&&(y+=t.amount))});const w=s+g,o=r+c,e=w-o-y,n=window.fmt||(t=>`$ ${t.toLocaleString("es-CO")}`),h=document.getElementById("kpi-total-cxc"),f=document.getElementById("kpi-sub-cxc"),C=document.getElementById("kpi-total-cxp"),d=document.getElementById("kpi-sub-cxp"),b=document.getElementById("kpi-total-dian"),p=document.getElementById("kpi-total-vencido"),F=document.getElementById("kpi-total-neto"),k=document.getElementById("kpi-sub-neto"),D=document.getElementById("agenda-count-badge"),A=document.getElementById("cal-month-title");h&&(h.innerText=n(w)),f&&(f.innerText=`Real RC: ${$(s)} | Proy: ${$(g)}`),C&&(C.innerText=n(o)),d&&(d.innerText=`Real CE: ${$(r)} | Proy: ${$(c)}`),b&&(b.innerText=n(y)),p&&(p.innerText=n(v)),F&&(F.innerText=n(e),F.style.color=e>=0?"#10B981":"#EF4444"),k&&(k.innerText=`Neto Real a Hoy: ${$(x)}`),D&&(D.innerText=`${i.length} Vencimientos`),A&&(A.innerText=`${q[a.calendarMonth]} ${a.calendarYear}`),ne(i),se(i)}}catch($){console.error("Error al iniciar el módulo de agenda de pagos:",$),N.innerHTML=`
      <div class="stat-card" style="margin:24px; padding:24px; text-align:center; color:#EF4444">
        <i class="fas fa-exclamation-triangle mr-2 text-2xl"></i>
        <span>Error al inicializar la Agenda de Pagos. Por favor, reinicia el servidor para aplicar las colecciones.</span>
      </div>
    `}};
