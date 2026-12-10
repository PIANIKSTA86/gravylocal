let ce="",we="",be="",fe="",De=!1,oe=!1,de=null,$e=[];function Fe(t){const a=String(t||"").trim().match(/^(\d{4})-(\d{2})$/),i=new Date,r=a?parseInt(a[1],10):i.getFullYear(),c=a?parseInt(a[2],10):i.getMonth()+1,l=`${r}-${String(c).padStart(2,"0")}-01`,k=new Date(r,c,0).getDate(),o=`${r}-${String(c).padStart(2,"0")}-${String(k).padStart(2,"0")}`;return{from:l,to:o,period:`${r}-${String(c).padStart(2,"0")}`}}function tt(t,n){const a=new Date(t+"T00:00:00");return isNaN(a.getTime())?t:(a.setDate(a.getDate()-n),a.toISOString().slice(0,10))}async function he(t){var a,i,r,c,l,k,o,h,w,m,E,e,_,u,f,x,S,T,V;if(t=(window.getPageContainer||(F=>F||document.getElementById("page-content")))(t,"conciliacion"),!!t){t.innerHTML='<div class="p-8 text-center" style="color:#9CA3AF"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando módulo de conciliación bancaria...</div>';try{const[F,L]=await Promise.all([pb.listAll("bank_accounts",{sort:"name",expand:"account_id,third_party_id,default_tx_type_id"}),API.getAccounts(!0)]);if(!De){F.length>0&&(ce=F[0].id),we=todayStr().slice(0,7);const A=Fe(we);be=A.from,fe=A.to,De=!0}let N=[],M=[],X="all",d="all";t.innerHTML=`
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="text-xl font-bold flex items-center gap-2" style="color:#0D2137">
            <i class="fas fa-scale-balanced text-blue-600"></i> Conciliación Bancaria Mensual Dual
          </h3>
          ${(window.gravyInfoTip||(()=>""))({title:"Conciliación Bancaria Dual",normative:"Control Interno Contable · NIC 7",whatIs:"Cruce lado a lado entre el Libro Auxiliar Contable y el Extracto Bancario mensual.",purpose:"Identificar partidas conciliatorias (cheques en tránsito, notas débito/crédito no registradas) y certificar el saldo real.",howItWorks:"Importa el extracto bancario, empareja movimientos automáticamente o manualmente y genera el acta de conciliación."})}
        </div>
        ${can("canWrite")?`
        <div class="flex flex-wrap gap-2">
          <button class="btn btn-secondary" id="btn-manage-banks"><i class="fas fa-building-columns"></i> Cuentas Bancarias</button>
          <button class="btn btn-secondary" id="btn-config-recon-mapping" title="Configurar Cuentas PUC de Ajuste y Comprobante"><i class="fas fa-gear"></i></button>
          <button class="btn btn-secondary" id="btn-import-ext"><i class="fas fa-file-import"></i> Importar Extracto</button>
          <button class="btn btn-primary" id="btn-new-mov"><i class="fas fa-plus"></i> Nuevo Movimiento</button>
        </div>`:""}
      </div>

      <!-- Barra de Filtros y Controles -->
      <div class="bg-white rounded-2xl border p-4 mb-4 shadow-sm" style="border-color:#E5E7EB">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div class="md:col-span-4 form-group mb-0">
            <label class="text-xs font-bold text-gray-600 block mb-1">Cuenta Bancaria</label>
            <select id="bank-filter" class="form-input w-full font-medium">
              <option value="">Todas las cuentas bancarias</option>
              ${F.map(A=>`<option value="${esc(A.id)}" ${A.id===ce?"selected":""}>${esc(A.bank)} - ${esc(A.number)} (${esc(A.name)})</option>`).join("")}
            </select>
          </div>
          <div class="md:col-span-3 form-group mb-0">
            <label class="text-xs font-bold text-gray-600 block mb-1">
              <i class="fas fa-calendar-days text-blue-600 mr-1"></i> Período Mensual
            </label>
            <input id="filter-period" type="month" class="form-input w-full font-bold text-xs" value="${esc(we)}">
          </div>
          <div class="md:col-span-2 mb-0">
            <button class="btn btn-primary w-full" id="btn-search-movs" style="height:38px; display:flex; align-items:center; justify-content:center; gap:6px;">
              <i class="fas fa-rotate mr-1"></i> Cargar Mes
            </button>
          </div>
          <div class="md:col-span-3 form-group mb-0">
            <label class="text-xs font-bold text-gray-600 block mb-1">Filtro rápido en pantalla</label>
            <input id="mov-q" class="form-input w-full text-xs" placeholder="Buscar por concepto, comprobante...">
          </div>
        </div>

        ${can("canWrite")?`
        <div class="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3 border-t" style="border-color:#F3F4F6">
          <div class="flex flex-wrap items-center gap-2">
            <button class="btn btn-primary" id="btn-suggest-recon" style="background:#4F46E5;border-color:#4338CA;color:#FFFFFF">
              <i class="fas fa-wand-magic-sparkles mr-1"></i> Sugerir Conciliación Automatizada
            </button>
            <button class="btn btn-secondary" id="btn-gen-adjustment-note" style="background:#F0FDF4;color:#15803D;border-color:#BBF7D0">
              <i class="fas fa-file-invoice-dollar mr-1"></i> Generar Nota de Ajuste (<span id="unrecon-count">0</span>)
            </button>
            <button class="btn btn-secondary" id="btn-close-recon" style="background:#ECFDF5;color:#047857;border-color:#A7F3D0" title="Cerrar período y certificar conciliación formal">
              <i class="fas fa-lock mr-1"></i> Cerrar Conciliación
            </button>
            <div class="h-6 w-px bg-gray-200 mx-1 hidden md:block"></div>
            <button class="btn btn-outline" id="btn-save-draft" title="Guardar avance preliminar de la conciliación sin emitir cierre formal">
              <i class="fas fa-bookmark mr-1 text-sky-600"></i> Borrador
            </button>
            <button class="btn btn-outline" id="btn-export-excel" title="Exportar Papel de Trabajo Completo a Excel (NIIF / Revisoría)">
              <i class="fas fa-file-excel mr-1 text-emerald-600"></i> Papel de Trabajo (Excel)
            </button>
            <button class="btn btn-outline" id="btn-history-recon" title="Ver actas y certificados emitidos">
              <i class="fas fa-certificate mr-1 text-blue-600"></i> Actas / Certificados
            </button>
            <button class="btn btn-outline text-red-600 border-red-200 hover:bg-red-50" id="btn-clear-movs" title="Limpiar Extracto">
              <i class="fas fa-trash-can mr-1"></i> Limpiar Extracto
            </button>
          </div>
          <div class="text-xs text-gray-500 font-medium">
            <i class="fas fa-keyboard text-slate-400 mr-1"></i> Atajo: <kbd class="px-1.5 py-0.5 bg-gray-100 border rounded text-[11px] font-mono">Espacio</kbd> seleccionar · <kbd class="px-1.5 py-0.5 bg-gray-100 border rounded text-[11px] font-mono">Enter</kbd> conciliar
          </div>
        </div>
        `:""}
      </div>

      <!-- Banner de Período con Conciliación Cerrada / Bloqueada -->
      <div id="recon-closed-banner" style="display:none" class="mb-4 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
      </div>

      <!-- Banner de Alerta de Asientos Contables Retroactivos -->
      <div id="recon-retroactive-banner" style="display:none" class="mb-4 bg-amber-50 border border-amber-300 text-amber-900 rounded-2xl p-4 shadow-xs">
      </div>

      <!-- Tarjetas de Métricas KPI -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <div class="bg-white rounded-xl border p-3 border-blue-100 shadow-sm">
          <div class="text-xs font-semibold text-blue-600 uppercase tracking-wider">Libro Auxiliar Contable</div>
          <div class="text-lg font-bold text-gray-800 mt-1" id="kpi-aux-net">$0</div>
          <div class="text-xs text-gray-500 mt-0.5" id="kpi-aux-counts">0 movimientos</div>
        </div>

        <div class="bg-white rounded-xl border p-3 border-emerald-100 shadow-sm">
          <div class="text-xs font-semibold text-emerald-600 uppercase tracking-wider">Extracto Bancario</div>
          <div class="text-lg font-bold text-gray-800 mt-1" id="kpi-bank-net">$0</div>
          <div class="text-xs text-gray-500 mt-0.5" id="kpi-bank-counts">0 movimientos</div>
        </div>

        <div class="bg-white rounded-xl border p-3 border-amber-100 shadow-sm">
          <div class="text-xs font-semibold text-amber-600 uppercase tracking-wider">Diferencia de Conciliación</div>
          <div class="text-lg font-bold text-gray-800 mt-1" id="kpi-diff">$0</div>
          <div class="text-xs text-gray-500 mt-0.5">Delta de saldos</div>
        </div>

        <div class="bg-white rounded-xl border p-3 border-purple-100 shadow-sm">
          <div class="text-xs font-semibold text-purple-600 uppercase tracking-wider">Avance de Cruce</div>
          <div class="text-lg font-bold text-purple-700 mt-1" id="kpi-progress">0%</div>
          <div class="text-xs text-gray-500 mt-0.5" id="kpi-match-counts">0 concilidados</div>
        </div>
      </div>

      <!-- DOCK FLOTANTE / STICKY DE COMPARACIÓN Y CRUCE EN TIEMPO REAL -->
      <div id="selection-summary-bar" style="display:none;" class="sticky bottom-4 z-30 bg-white/95 backdrop-blur-md border border-slate-300 rounded-2xl p-3.5 shadow-2xl transition-all duration-200">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <!-- Columna Izquierda: Libro Auxiliar Seleccionado -->
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-base shrink-0">
              <i class="fas fa-book"></i>
            </div>
            <div>
              <div class="text-[11px] text-gray-500 font-bold uppercase tracking-wider">
                Libro Auxiliar (<span id="sel-aux-count" class="text-blue-700 font-extrabold">0</span>)
              </div>
              <div class="text-base font-extrabold text-gray-900" id="sel-aux-net">$0</div>
              <div class="text-[11px] text-gray-500" id="sel-aux-detail">Déb: $0 | Cré: $0</div>
            </div>
          </div>

          <!-- Centro: Diferencia / Delta en Tiempo Real -->
          <div class="text-center px-5 py-2 rounded-xl border bg-gray-50" id="sel-diff-container" style="min-width: 220px;">
            <div class="text-[10px] uppercase font-bold text-gray-500">Diferencia de Selección</div>
            <div class="text-base font-black text-amber-600" id="sel-diff-val">$0</div>
            <div class="text-[11px] font-semibold text-gray-600" id="sel-diff-msg">Selecciona ítems para comparar</div>
          </div>

          <!-- Columna Derecha: Extracto Bancario Seleccionado -->
          <div class="flex items-center gap-3">
            <div class="text-right">
              <div class="text-[11px] text-gray-500 font-bold uppercase tracking-wider">
                Extracto Bancario (<span id="sel-bank-count" class="text-emerald-700 font-extrabold">0</span>)
              </div>
              <div class="text-base font-extrabold text-gray-900" id="sel-bank-net">$0</div>
              <div class="text-[11px] text-gray-500" id="sel-bank-detail">Ingresos: $0 | Egresos: $0</div>
            </div>
            <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-base shrink-0">
              <i class="fas fa-building-columns"></i>
            </div>
          </div>

          <!-- Acciones de Selección dentro del Dock -->
          <div class="flex items-center gap-2 shrink-0">
            <button class="btn btn-primary px-4 py-2 font-bold shadow-md" id="btn-pair-selected" disabled>
              <i class="fas fa-link mr-1"></i> Conciliar Selección <kbd class="ml-1 text-[10px] bg-black/20 px-1.5 py-0.5 rounded font-mono">Enter</kbd>
            </button>
            <button class="btn btn-outline btn-sm text-gray-600 hover:text-red-600 font-semibold" id="btn-clear-selection" title="Desmarcar todos los movimientos seleccionados">
              <i class="fas fa-xmark mr-1"></i> Desmarcar
            </button>
          </div>
        </div>
      </div>

      <!-- DUAL PANEL SIDE-BY-SIDE GRID -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <!-- COLUMNA IZQUIERDA: LIBRO AUXILIAR CONTABLE -->
        <div class="bg-white rounded-2xl border flex flex-col overflow-hidden shadow-sm" style="border-color:#E5E7EB">
          <div class="p-3 bg-gray-50 border-b flex items-center justify-between" style="border-color:#E5E7EB">
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded-full bg-blue-500 inline-block"></span>
              <h4 class="font-bold text-sm text-gray-800">1. Libro Auxiliar (Software)</h4>
              <span class="badge badge-blue text-xs" id="badge-aux-count">0</span>
            </div>
            <div class="flex gap-1 text-xs">
              <button class="px-2 py-1 rounded font-semibold btn-tab-left bg-blue-600 text-white" data-tab="all">Todos</button>
              <button class="px-2 py-1 rounded font-semibold btn-tab-left bg-gray-100 text-gray-600" data-tab="pending">Pendientes</button>
              <button class="px-2 py-1 rounded font-semibold btn-tab-left bg-gray-100 text-gray-600" data-tab="reconciled">Conciliados</button>
            </div>
          </div>

          <div class="overflow-x-auto overflow-y-auto" style="max-height: calc(100vh - 360px); min-height: 380px;">
            <table class="data-table w-full text-xs" id="table-aux">
              <thead class="sticky top-0 bg-gray-100 z-10">
                <tr>
                  <th style="width:30px; text-align:center;">
                    <input type="checkbox" id="check-all-aux" title="Marcar / Desmarcar todos en Libros" style="cursor:pointer; accent-color:#2563EB;">
                  </th>
                  <th>Fecha</th>
                  <th>Comprobante</th>
                  <th>Detalle / Tercero</th>
                  <th class="text-right">Débito ($)</th>
                  <th class="text-right">Crédito ($)</th>
                  <th class="text-center">Estado</th>
                </tr>
              </thead>
              <tbody>
                <tr><td colspan="7" class="text-center py-10 text-gray-400">Cargando libro auxiliar...</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- COLUMNA DERECHA: EXTRACTO BANCARIO -->
        <div class="bg-white rounded-2xl border flex flex-col overflow-hidden shadow-sm" style="border-color:#E5E7EB">
          <div class="p-3 bg-gray-50 border-b flex items-center justify-between" style="border-color:#E5E7EB">
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
              <h4 class="font-bold text-sm text-gray-800">2. Extracto Bancario (Banco)</h4>
              <span class="badge badge-green text-xs" id="badge-bank-count">0</span>
            </div>
            <div class="flex gap-1 text-xs">
              <button class="px-2 py-1 rounded font-semibold btn-tab-right bg-emerald-600 text-white" data-tab="all">Todos</button>
              <button class="px-2 py-1 rounded font-semibold btn-tab-right bg-gray-100 text-gray-600" data-tab="pending">Pendientes</button>
              <button class="px-2 py-1 rounded font-semibold btn-tab-right bg-gray-100 text-gray-600" data-tab="reconciled">Conciliados</button>
            </div>
          </div>

          <div class="overflow-x-auto overflow-y-auto" style="max-height: calc(100vh - 360px); min-height: 380px;">
            <table class="data-table w-full text-xs" id="table-bank">
              <thead class="sticky top-0 bg-gray-100 z-10">
                <tr>
                  <th style="width:30px; text-align:center;">
                    <input type="checkbox" id="check-all-bank" title="Marcar / Desmarcar todos en Extracto" style="cursor:pointer; accent-color:#059669;">
                  </th>
                  <th>Fecha</th>
                  <th>Descripción / Concepto</th>
                  <th class="text-right">Ingreso ($)</th>
                  <th class="text-right">Egreso ($)</th>
                  <th class="text-center">Estado</th>
                  <th style="width:40px"></th>
                </tr>
              </thead>
              <tbody>
                <tr><td colspan="7" class="text-center py-10 text-gray-400">Cargando extracto bancario...</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;const y=new Map,j=new Map,O=new Map;let D=null,P=null;const H=()=>{const A=Array.from(document.querySelectorAll("#table-aux tbody .check-left:checked")),I=Array.from(document.querySelectorAll("#table-bank tbody .check-right:checked")),b=$("#btn-pair-selected"),g=$("#selection-summary-bar");let s=0,C=0;A.forEach(ee=>{const ae=M.find(ie=>ie.id===ee.value);ae&&(s+=ae.debit||0,C+=ae.credit||0)});const p=s-C;let v=0,B=0;I.forEach(ee=>{const ae=N.find(ie=>ie.id===ee.value);ae&&(v+=ae.credit||0,B+=ae.debit||0)});const z=v-B,q=Math.abs(p-z),W=q<1,J=A.length>0||I.length>0;if(g)if(J){g.style.display="block";const ee=$("#sel-aux-count"),ae=$("#sel-aux-net"),ie=$("#sel-aux-detail");ee&&(ee.textContent=String(A.length)),ae&&(ae.textContent=`${fmt(Math.abs(p))} (${p>=0?"Débito":"Crédito"})`),ie&&(ie.textContent=`Déb: ${fmt(s)} | Cré: ${fmt(C)}`);const se=$("#sel-bank-count"),re=$("#sel-bank-net"),K=$("#sel-bank-detail");se&&(se.textContent=String(I.length)),re&&(re.textContent=`${fmt(Math.abs(z))} (${z>=0?"Ingreso":"Egreso"})`),K&&(K.textContent=`Ing: ${fmt(v)} | Egr: ${fmt(B)}`);const Z=$("#sel-diff-val"),Y=$("#sel-diff-msg"),te=$("#sel-diff-container");A.length>0&&I.length>0?(Z&&(Z.textContent=q<.001?"$0,00":fmt(q),Z.className=`text-base font-black ${W?"text-emerald-600":"text-amber-600"}`),Y&&(Y.innerHTML=W?'<span class="text-emerald-700 font-bold"><i class="fas fa-circle-check mr-1"></i>¡Cuadre Exacto! Listo para conciliar</span>':`<span class="text-amber-700 font-bold"><i class="fas fa-triangle-exclamation mr-1"></i>Descuadre de ${fmt(q)}</span>`),te&&(te.className=`text-center px-5 py-2 rounded-xl border ${W?"bg-emerald-50/80 border-emerald-300":"bg-amber-50/80 border-amber-300"}`)):A.length>0?(Z&&(Z.textContent=fmt(Math.abs(p)),Z.className="text-base font-black text-blue-600"),Y&&(Y.innerHTML='<span class="text-blue-700 font-medium">Selecciona los conceptos del extracto</span>'),te&&(te.className="text-center px-5 py-2 rounded-xl border bg-blue-50/70 border-blue-200")):(Z&&(Z.textContent=fmt(Math.abs(z)),Z.className="text-base font-black text-emerald-600"),Y&&(Y.innerHTML='<span class="text-emerald-700 font-medium">Selecciona el apunte contable a cruzar</span>'),te&&(te.className="text-center px-5 py-2 rounded-xl border bg-emerald-50/70 border-emerald-200"))}else g.style.display="none";if(b){if(A.length===0||I.length===0){b.disabled=!0,b.className="btn btn-primary",b.innerHTML='<i class="fas fa-link mr-1"></i> Conciliar Selección (0:0)';return}if(b.disabled=!W,W){b.className="btn btn-primary px-4 py-2 font-bold shadow-md";const ee=q>.001?`Δ ${fmt(q)}`:"Exacto";b.innerHTML=`<i class="fas fa-link mr-1"></i> Conciliar Selección (${A.length}:${I.length}) [${ee}] <kbd class="ml-1 text-[10px] bg-black/20 px-1.5 py-0.5 rounded font-mono">Enter</kbd>`}else b.className="btn btn-secondary px-4 py-2 font-medium",b.innerHTML=`<i class="fas fa-scale-unbalanced mr-1"></i> Descuadre: ${fmt(q)} (${A.length}:${I.length})`}},Q=()=>{const A=$("#table-aux tbody");if(!A)return;const I=getInputVal("mov-q").toLowerCase(),b=M.filter(s=>{var p,v,B,z;const C=y.has(s.id);if(X==="pending"&&C||X==="reconciled"&&!C)return!1;if(I){const q=(((v=(p=s.expand)==null?void 0:p.tx_id)==null?void 0:v.number)||"").toLowerCase(),W=(s.description||"").toLowerCase(),J=(((z=(B=s.expand)==null?void 0:B.third_party_id)==null?void 0:z.name)||"").toLowerCase();if(!q.includes(I)&&!W.includes(I)&&!J.includes(I))return!1}return!0});if(!b.length){A.innerHTML='<tr><td colspan="7" class="text-center py-10 text-gray-400">No hay movimientos contables en este período mensual.</td></tr>';return}b.sort((s,C)=>{var B,z,q,W;const p=((z=(B=s.expand)==null?void 0:B.tx_id)==null?void 0:z.date)||"",v=((W=(q=C.expand)==null?void 0:q.tx_id)==null?void 0:W.date)||"";return p!==v?p.localeCompare(v):(s.line_order||0)-(C.line_order||0)}),A.innerHTML=b.map(s=>{var ee,ae,ie,se,re,K;const C=((ae=(ee=s.expand)==null?void 0:ee.tx_id)==null?void 0:ae.date)||"",p=((se=(ie=s.expand)==null?void 0:ie.tx_id)==null?void 0:se.number)||"Comp",v=((K=(re=s.expand)==null?void 0:re.third_party_id)==null?void 0:K.name)||"",B=s.description||v||"Sin detalle",z=y.get(s.id),q=O.get(s.id)||0,W=q>0;return`
          <tr class="${W?"bg-emerald-50/50 hover:bg-emerald-100/60":"bg-amber-50/40 hover:bg-amber-100/50"} transition-colors cursor-pointer select-row-aux" data-tx-line-id="${esc(s.id)}" data-partner-mov-id="${z?esc(z.id):""}">
            <td style="text-align:center;"><input type="checkbox" class="check-left" value="${esc(s.id)}" ${oe?'disabled title="Período con conciliación bloqueada y certificada"':""} style="cursor:pointer; accent-color:#2563EB;"></td>
            <td class="whitespace-nowrap font-medium">${esc(C.slice(0,10))}</td>
            <td><span class="font-bold text-blue-700">${esc(p)}</span></td>
            <td title="${esc(B)}"><div class="truncate max-w-[180px]">${esc(B)}</div></td>
            <td class="text-right font-medium text-emerald-700">${s.debit>0?fmt(s.debit):"-"}</td>
            <td class="text-right font-medium text-red-700">${s.credit>0?fmt(s.credit):"-"}</td>
            <td class="text-center">
              ${W?`<span class="badge badge-green" title="Conciliado con ${q} movimiento(s) del extracto"><i class="fas fa-check-double mr-1"></i>Conciliado${q>1?` (${q})`:""}</span>`:'<span class="badge badge-orange" title="Pendiente de cruce contable">Pendiente</span>'}
            </td>
          </tr>
        `}).join("");const g=Array.from($$("#table-aux tbody .check-left"));g.forEach((s,C)=>{s.addEventListener("click",p=>{if(p.shiftKey&&D&&D!==s){const v=g.indexOf(D),B=C;if(v>=0){const[z,q]=[Math.min(v,B),Math.max(v,B)],W=D.checked;for(let J=z;J<=q;J++)g[J].disabled||(g[J].checked=W)}}D=s,H()})}),$$("#table-aux tbody tr.select-row-aux").forEach(s=>{s.addEventListener("click",C=>{const p=C.target;if(p.tagName==="INPUT"||p.tagName==="BUTTON"||p.closest("button"))return;const v=s.querySelector(".check-left");v&&!v.disabled&&(v.checked=!v.checked,D=v,H())})})},R=()=>{const A=$("#table-bank tbody");if(!A)return;const I=getInputVal("mov-q").toLowerCase(),b=N.filter(s=>{const C=s.reconciled||j.has(s.id);if(d==="pending"&&C||d==="reconciled"&&!C)return!1;if(I){const p=(s.description||"").toLowerCase(),v=(s.ref||"").toLowerCase();if(!p.includes(I)&&!v.includes(I))return!1}return!0});if(!b.length){A.innerHTML='<tr><td colspan="7" class="text-center py-10 text-gray-400">No hay movimientos de extracto bancario en este período mensual.</td></tr>';return}b.sort((s,C)=>{const p=s.date||"",v=C.date||"";return p.localeCompare(v)}),A.innerHTML=b.map(s=>{var q;const C=s.date||"",p=s.description||"Movimiento Banco",v=j.get(s.id)||((q=s.expand)==null?void 0:q.tx_line_id),B=s.reconciled||!!v;return`
          <tr class="${B?"bg-emerald-50/50 hover:bg-emerald-100/60":"bg-amber-50/40 hover:bg-amber-100/50"} transition-colors cursor-pointer select-row-bank" data-bank-mov-id="${esc(s.id)}" data-partner-tx-id="${v?esc(v.id||v):""}">
            <td style="text-align:center;"><input type="checkbox" class="check-right" value="${esc(s.id)}" ${oe?'disabled title="Período con conciliación bloqueada y certificada"':""} style="cursor:pointer; accent-color:#059669;"></td>
            <td class="whitespace-nowrap font-medium">${esc(C.slice(0,10))}</td>
            <td title="${esc(p)}"><div class="truncate max-w-[200px] font-medium text-gray-800">${esc(p)}</div></td>
            <td class="text-right font-medium text-emerald-700">${s.credit>0?fmt(s.credit):"-"}</td>
            <td class="text-right font-medium text-red-700">${s.debit>0?fmt(s.debit):"-"}</td>
            <td class="text-center">
              ${B?'<span class="badge badge-green" title="Conciliado"><i class="fas fa-check-double mr-1"></i>Conciliado</span>':'<span class="badge badge-orange" title="Extracto pendiente de cruce">Pendiente</span>'}
            </td>
            <td class="text-center">
              ${can("canWrite")?`
                <button class="btn btn-outline btn-sm" style="padding:1px 6px;font-size:10px; ${oe?"opacity:0.35; cursor:not-allowed;":""}" 
                  ${oe?'disabled title="Período bloqueado por conciliación certificada"':`onclick="toggleRecon('${esc(s.id)}', ${B?"false":"true"})" title="${B?"Desconciliar movimiento":"Marcar conciliado"}"`}>
                  <i class="fas ${B?"fa-xmark text-red-500":"fa-check text-emerald-600"}"></i>
                </button>
              `:""}
            </td>
          </tr>
        `}).join("");const g=Array.from($$("#table-bank tbody .check-right"));g.forEach((s,C)=>{s.addEventListener("click",p=>{if(p.shiftKey&&P&&P!==s){const v=g.indexOf(P),B=C;if(v>=0){const[z,q]=[Math.min(v,B),Math.max(v,B)],W=P.checked;for(let J=z;J<=q;J++)g[J].disabled||(g[J].checked=W)}}P=s,H()})}),$$("#table-bank tbody tr.select-row-bank").forEach(s=>{s.addEventListener("click",C=>{const p=C.target;if(p.tagName==="INPUT"||p.tagName==="BUTTON"||p.closest("button"))return;const v=s.querySelector(".check-right");v&&!v.disabled&&(v.checked=!v.checked,P=v,H())})})},U=()=>{const A=$("#kpi-aux-net"),I=$("#kpi-bank-net"),b=$("#kpi-diff"),g=$("#kpi-progress"),s=$("#kpi-aux-counts"),C=$("#kpi-bank-counts"),p=$("#kpi-match-counts");if(oe&&de){const K=de,Z=Number(K.book_balance??0),Y=Number(K.bank_balance??0),te=Number(K.difference??0),ue=Number(K.reconciled_count??N.length),me=N.length||1,le=Math.min(100,Math.round(ue/me*100));A&&(A.textContent=fmt(Z)),I&&(I.textContent=fmt(Y)),b&&(b.textContent=fmt(te),b.className=`text-lg font-bold mt-1 ${Math.abs(te)<1?"text-emerald-600":"text-amber-600"}`),g&&(g.textContent=`${le}%`),s&&(s.textContent=`${M.length} reg (Oficial auditado)`),C&&(C.textContent=`${N.length} reg (Oficial auditado)`),p&&(p.textContent=`${ue} de ${N.length} conciliados`),$("#unrecon-count")&&($("#unrecon-count").textContent="0"),$("#badge-aux-count")&&($("#badge-aux-count").textContent=String(M.length)),$("#badge-bank-count")&&($("#badge-bank-count").textContent=String(N.length));return}const v=M.reduce((K,Z)=>K+(Z.debit||0),0),B=M.reduce((K,Z)=>K+(Z.credit||0),0),z=v-B,q=N.reduce((K,Z)=>K+(Z.credit||0),0),W=N.reduce((K,Z)=>K+(Z.debit||0),0),J=q-W,ee=z-J,ae=N.filter(K=>K.reconciled||j.has(K.id)).length,ie=N.length||1,se=Math.round(ae/ie*100);A&&(A.textContent=fmt(z)),I&&(I.textContent=fmt(J)),b&&(b.textContent=fmt(ee),b.className=`text-lg font-bold mt-1 ${Math.abs(ee)<1?"text-emerald-600":"text-amber-600"}`),g&&(g.textContent=`${se}%`),s&&(s.textContent=`${M.length} reg (Déb: ${fmt(v)} | Cré: ${fmt(B)})`),C&&(C.textContent=`${N.length} reg (Ing: ${fmt(q)} | Egr: ${fmt(W)})`),p&&(p.textContent=`${ae} de ${N.length} concilidados`);const re=N.filter(K=>!K.reconciled&&!j.has(K.id)).length;$("#unrecon-count")&&($("#unrecon-count").textContent=String(re)),$("#badge-aux-count")&&($("#badge-aux-count").textContent=String(M.length)),$("#badge-bank-count")&&($("#badge-bank-count").textContent=String(N.length))},G=async()=>{var g,s,C,p;ce=getSelectVal("bank-filter"),we=getInputVal("filter-period")||todayStr().slice(0,7);const A=Fe(we);be=A.from,fe=A.to;const I=$("#table-aux tbody"),b=$("#table-bank tbody");I&&(I.innerHTML='<tr><td colspan="7" class="text-center py-10 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando auxiliar contable del mes...</td></tr>'),b&&(b.innerHTML='<tr><td colspan="7" class="text-center py-10 text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando extracto del mes...</td></tr>');try{const v=[];ce&&v.push(`bank_account_id = "${pb.escapeFilterValue(ce)}"`),be&&v.push(`date >= "${pb.escapeFilterValue(be)}"`),fe&&v.push(`date <= "${pb.escapeFilterValue(fe)} 23:59:59"`),N=await pb.listAll("bank_movements",{sort:"date",filter:v.join(" && "),expand:"bank_account_id,tx_line_id"});const B=F.find(Y=>Y.id===ce),z=B==null?void 0:B.account_id;if(z){const Y=[z],te=L.find(le=>le.id===z);if(te){const le=(te.code||"").trim();L.forEach(xe=>{if(xe.id!==z){const Le=(xe.code||"").trim();(xe.parent_id&&xe.parent_id===z||le&&Le&&Le.startsWith(le))&&Y.push(xe.id)}})}const me=[`(${Y.map(le=>`account_id="${pb.escapeFilterValue(le)}"`).join(" || ")})`,'tx_id.status != "voided"'];me.push(`tx_id.date >= "${pb.escapeFilterValue(be)}"`),me.push(`tx_id.date <= "${pb.escapeFilterValue(fe)} 23:59:59"`),M=await pb.listAll("tx_lines",{filter:me.join(" && "),expand:"tx_id,third_party_id",sort:"tx_id.date,line_order",ignoreBranch:!0,ignoreCostCenter:!0})}else M=[];y.clear(),j.clear(),O.clear(),N.forEach(Y=>{var ue;const te=[];Array.isArray(Y.matched_tx_line_ids)&&Y.matched_tx_line_ids.length>0?te.push(...Y.matched_tx_line_ids):Y.tx_line_id&&te.push(Y.tx_line_id),te.forEach(me=>{y.set(me,Y);const le=O.get(me)||0;O.set(me,le+1)}),te.length>0&&j.set(Y.id,((ue=Y.expand)==null?void 0:ue.tx_line_id)||{id:te[0]})}),Q(),R(),U(),H();const q=$("#recon-closed-banner"),W=$("#recon-retroactive-banner");if(oe=!1,de=null,$e=[],ce)try{const Y=pb.escapeFilterValue(ce),te=await pb.listAll("bank_reconciliations",{filter:`bank_account_id="${Y}" && status="closed" && period_end>="${pb.escapeFilterValue(be)}" && period_start<="${pb.escapeFilterValue(fe)}"`,sort:"-period_end",expand:"closed_by,bank_account_id"});te.length>0&&(oe=!0,de=te[0])}catch{}if(oe&&(de!=null&&de.closed_at)){const Y=new Date(de.closed_at).getTime();$e=M.filter(te=>{var le,xe;const ue=(xe=(le=te.expand)==null?void 0:le.tx_id)==null?void 0:xe.created;return ue?new Date(ue).getTime()>Y+3e3:!1})}Q(),R(),U(),H();const J=$("#btn-suggest-recon"),ee=$("#btn-gen-adjustment-note"),ae=$("#btn-pair-selected"),ie=$("#btn-save-draft"),se=$("#btn-close-recon"),re=$("#btn-import-ext"),K=$("#btn-clear-movs"),Z=$("#btn-new-mov");if(oe&&de){const Y=de;J&&(J.disabled=!0,J.style.opacity="0.5",J.title="Conciliación bloqueada"),ee&&(ee.disabled=!0,ee.style.opacity="0.5",ee.title="Conciliación bloqueada"),ae&&(ae.disabled=!0,ae.style.opacity="0.5",ae.title="Conciliación bloqueada"),ie&&(ie.disabled=!0,ie.style.opacity="0.5",ie.title="Conciliación bloqueada"),re&&(re.disabled=!0,re.style.opacity="0.5",re.title="Conciliación bloqueada"),K&&(K.disabled=!0,K.style.opacity="0.5",K.title="Conciliación bloqueada"),Z&&(Z.disabled=!0,Z.style.opacity="0.5",Z.title="Conciliación bloqueada"),se&&(se.innerHTML='<i class="fas fa-lock text-emerald-600 mr-1"></i> Conciliación Bloqueada',se.className="btn btn-secondary border-emerald-300 text-emerald-800 bg-emerald-50",se.title="Este período está cerrado y bloqueado exclusivamente para esta cuenta bancaria. Solo lectura."),q&&(q.style.display="flex",q.innerHTML=`
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-lg shadow-xs shrink-0">
                  <i class="fas fa-lock"></i>
                </div>
                <div>
                  <div class="font-bold text-emerald-900 text-sm flex items-center gap-2">
                    <span>Período con Conciliación Bancaria Bloqueada y Certificada</span>
                    <span class="badge badge-green text-xs"><i class="fas fa-certificate mr-1"></i>Auditada</span>
                  </div>
                  <p class="text-xs text-emerald-700 mb-0">
                    Período mensual del <strong>${esc(Y.period_start)}</strong> al <strong>${esc(Y.period_end)}</strong> | Cerrado por: <strong>${esc(((s=(g=Y.expand)==null?void 0:g.closed_by)==null?void 0:s.name)||"Contabilidad")}</strong>. Saldo libros oficial: <strong>${fmt(Y.book_balance||0)}</strong> | Extracto oficial: <strong>${fmt(Y.bank_balance||0)}</strong>.
                    <span class="text-emerald-800 italic block mt-0.5"><i class="fas fa-shield-halved mr-1"></i>Modo solo lectura activo: extracto y cruces inmutables. El resto del ERP permanece abierto.</span>
                  </p>
                </div>
              </div>
              <div class="flex gap-2 shrink-0">
                <button class="btn btn-outline btn-sm bg-white text-emerald-800 border-emerald-300 font-semibold" onclick="window.openReconciliationCertificateModal('${esc(Y.id)}')">
                  <i class="fas fa-certificate mr-1 text-emerald-600"></i> Ver Acta / Certificado
                </button>
                <button class="btn btn-outline btn-sm bg-white text-gray-600 border-gray-300 font-semibold" id="btn-banner-history">
                  <i class="fas fa-clock-rotate-left mr-1"></i> Historial Actas
                </button>
              </div>
            `,(C=$("#btn-banner-history"))==null||C.addEventListener("click",()=>{const te=F.find(ue=>ue.id===ce);Se(te)})),W&&($e.length>0?(W.style.display="block",W.innerHTML=`
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div class="flex items-start gap-3">
                    <div class="w-9 h-9 rounded-xl bg-amber-200 text-amber-800 flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                      <i class="fas fa-triangle-exclamation"></i>
                    </div>
                    <div>
                      <div class="font-bold text-amber-900 text-sm flex items-center gap-2">
                        <span>Alerta de Auditoría: Se detectaron ${$e.length} movimiento(s) contables registrados con posterioridad al cierre</span>
                        <span class="badge badge-orange text-[10px]">Extemporáneo</span>
                      </div>
                      <p class="text-xs text-amber-800 mb-0">
                        Estos asientos contables fueron digitados en el software con fecha de este período después de que se emitió el Acta Oficial. <strong>No alteran las cifras del acta certificada</strong>. Si deben incorporarse formalmente a la conciliación bancaria, un usuario autorizado debe <em>Reabrir</em> el período en el Historial de Actas.
                      </p>
                    </div>
                  </div>
                  <button class="btn btn-outline btn-sm bg-white text-amber-900 border-amber-300 font-semibold shrink-0" id="btn-view-retro-movs">
                    <i class="fas fa-list-check mr-1"></i> Ver ${$e.length} Asiento(s)
                  </button>
                </div>
              `,(p=$("#btn-view-retro-movs"))==null||p.addEventListener("click",()=>{at($e)})):W.style.display="none")}else J&&(J.disabled=!1,J.style.opacity="1",J.title=""),ee&&(ee.disabled=!1,ee.style.opacity="1",ee.title=""),ie&&(ie.disabled=!1,ie.style.opacity="1",ie.title="Guardar avance preliminar de la conciliación sin emitir cierre formal"),re&&(re.disabled=!1,re.style.opacity="1",re.title=""),K&&(K.disabled=!1,K.style.opacity="1",K.title=""),Z&&(Z.disabled=!1,Z.style.opacity="1",Z.title=""),se&&(se.innerHTML='<i class="fas fa-lock mr-1"></i> Cerrar Conciliación',se.className="btn btn-secondary",se.title="Cerrar período y certificar conciliación formal"),q&&(q.style.display="none"),W&&(W.style.display="none")}catch(v){showToast("Error cargando conciliación: "+(v.message||""),"error")}};(a=$("#btn-search-movs"))==null||a.addEventListener("click",G),(i=$("#filter-period"))==null||i.addEventListener("change",G),(r=$("#bank-filter"))==null||r.addEventListener("change",G),(c=$("#mov-q"))==null||c.addEventListener("input",debounce(()=>{Q(),R()},150)),$$(".btn-tab-left").forEach(A=>{A.addEventListener("click",I=>{$$(".btn-tab-left").forEach(g=>{g.className="px-2 py-1 rounded font-semibold btn-tab-left bg-gray-100 text-gray-600"});const b=I.currentTarget;b.className="px-2 py-1 rounded font-semibold btn-tab-left bg-blue-600 text-white",X=b.dataset.tab||"all",Q()})}),$$(".btn-tab-right").forEach(A=>{A.addEventListener("click",I=>{$$(".btn-tab-right").forEach(g=>{g.className="px-2 py-1 rounded font-semibold btn-tab-right bg-gray-100 text-gray-600"});const b=I.currentTarget;b.className="px-2 py-1 rounded font-semibold btn-tab-right bg-emerald-600 text-white",d=b.dataset.tab||"all",R()})}),(l=$("#check-all-aux"))==null||l.addEventListener("change",A=>{const I=A.target.checked;$$("#table-aux tbody .check-left").forEach(b=>{b.disabled||(b.checked=I)}),H()}),(k=$("#check-all-bank"))==null||k.addEventListener("change",A=>{const I=A.target.checked;$$("#table-bank tbody .check-right").forEach(b=>{b.disabled||(b.checked=I)}),H()}),(o=$("#btn-clear-selection"))==null||o.addEventListener("click",()=>{$$("#table-aux tbody .check-left").forEach(b=>{b.checked=!1}),$$("#table-bank tbody .check-right").forEach(b=>{b.checked=!1});const A=$("#check-all-aux"),I=$("#check-all-bank");A&&(A.checked=!1),I&&(I.checked=!1),D=null,P=null,H()}),(h=$("#btn-pair-selected"))==null||h.addEventListener("click",async()=>{if(oe)return showToast("Acción bloqueada: la conciliación de este período está cerrada y certificada (solo lectura).","warning");const A=Array.from(document.querySelectorAll("#table-aux tbody .check-left:checked")),I=Array.from(document.querySelectorAll("#table-bank tbody .check-right:checked"));if(!A.length||!I.length)return showToast("Selecciona al menos 1 movimiento contable y 1 del extracto","warning");const b=$("#btn-pair-selected");b&&(b.disabled=!0,b.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Conciliando...');try{const g=A.map(p=>p.value),s=I.map(p=>p.value),C=[];if(A.length===1){const p=g[0];I.forEach(v=>{C.push(pb.update("bank_movements",v.value,{reconciled:!0,tx_line_id:p,matched_tx_line_ids:[p]}))})}else if(I.length===1){const p=s[0];C.push(pb.update("bank_movements",p,{reconciled:!0,tx_line_id:g[0],matched_tx_line_ids:g}))}else I.forEach(p=>{C.push(pb.update("bank_movements",p.value,{reconciled:!0,tx_line_id:g[0],matched_tx_line_ids:g}))});await Promise.all(C),showToast(`Conciliación exitosa: ${I.length} movimiento(s) de extracto vinculados con ${A.length} apunte(s) contables.`,"success"),await G()}catch(g){showToast("Error conciliando selección: "+(g.message||""),"error")}finally{b&&(b.disabled=!1)}}),(w=$("#btn-suggest-recon"))==null||w.addEventListener("click",async()=>{if(oe)return showToast("Acción bloqueada: la conciliación de este período está cerrada y certificada.","warning");const A=getSelectVal("bank-filter");if(!A)return showToast("Selecciona una cuenta bancaria para sugerir conciliación","warning");const I=F.find(g=>g.id===A);if(!(I!=null&&I.account_id))return showToast("La cuenta bancaria no tiene cuenta contable asociada","warning");const b=$("#btn-suggest-recon");b&&(b.disabled=!0,b.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Analizando sugerencias...');try{const g=await Oe(I,N,30,L);g.length?ot(g,I,async s=>{let C=0;const p=15;for(let v=0;v<s.length;v+=p){const B=s.slice(v,v+p);await Promise.all(B.map(async z=>{try{await pb.update("bank_movements",z.movementId,{reconciled:!0,tx_line_id:z.txLineId}),C++}catch{}}))}showToast(`Se conciliaron ${C} pareja(s) automáticamente con éxito.`,"success"),await G()}):showToast("No se encontraron nuevas parejas automáticas para este período","info")}finally{b&&(b.disabled=!1,b.innerHTML='<i class="fas fa-wand-magic-sparkles mr-1"></i> Sugerir Conciliación Automatizada')}}),(m=$("#btn-gen-adjustment-note"))==null||m.addEventListener("click",()=>{if(oe)return showToast("Acción bloqueada: la conciliación de este período está cerrada y certificada.","warning");const A=F.find(I=>I.id===ce);Ke(A,N,L,G)}),(E=$("#btn-save-draft"))==null||E.addEventListener("click",async()=>{if(oe)return showToast("Este período ya está cerrado y certificado.","info");const A=F.find(I=>I.id===ce);if(!A)return showToast("Selecciona una cuenta bancaria","warning");await Be(A,N,M,be,fe)}),(e=$("#btn-close-recon"))==null||e.addEventListener("click",()=>{const A=F.find(I=>I.id===ce);if(oe&&de){Ne(de);return}Ze(A,N,M,be,fe,G)}),(_=$("#btn-export-excel"))==null||_.addEventListener("click",()=>{const A=F.find(I=>I.id===ce);if(!A)return showToast("Selecciona una cuenta bancaria para exportar la conciliación","warning");Me(A,be,fe,M,N,de)}),(u=$("#btn-history-recon"))==null||u.addEventListener("click",()=>{const A=F.find(I=>I.id===ce);Se(A)}),(f=$("#btn-manage-banks"))==null||f.addEventListener("click",()=>window.navigate("cuentas-bancarias")),(x=$("#btn-config-recon-mapping"))==null||x.addEventListener("click",()=>Je(L)),(S=$("#btn-new-mov"))==null||S.addEventListener("click",()=>{if(oe)return showToast("No se pueden ingresar movimientos manuales en un período cerrado y bloqueado.","warning");je(F)}),(T=$("#btn-import-ext"))==null||T.addEventListener("click",()=>{if(oe)return showToast("No se puede importar extracto: la cuenta bancaria en este período mensual está bloqueada y certificada.","warning");ze(F)}),(V=$("#btn-clear-movs"))==null||V.addEventListener("click",()=>{if(oe)return showToast("No se puede limpiar extracto: la conciliación de este período está bloqueada y certificada.","warning");Ve(F,N)});const ne=A=>{var b;const I=(b=A.target)==null?void 0:b.tagName;if(!["INPUT","TEXTAREA","SELECT"].includes(I)&&A.key==="Enter"){const g=$("#btn-pair-selected");g&&!g.disabled&&(A.preventDefault(),g.click())}};t.setAttribute("tabindex","0"),t.addEventListener("keydown",ne),await G()}catch(F){t.innerHTML=`<div class="p-8 text-center" style="color:#EF4444"><i class="fas fa-circle-exclamation mr-2"></i>${esc(F.message)}</div>`}}}function at(t){if(!t||!t.length)return;const n=t.map(a=>{var c,l;const i=(c=a.expand)==null?void 0:c.tx_id,r=(l=a.expand)==null?void 0:l.third_party_id;return`
      <tr class="text-xs hover:bg-amber-50/40">
        <td class="font-bold text-blue-700">${esc((i==null?void 0:i.number)||"Comp")}</td>
        <td>${esc(((i==null?void 0:i.date)||"").slice(0,10))}</td>
        <td class="text-gray-500 font-mono text-[11px]">${esc(((i==null?void 0:i.created)||"").slice(0,19).replace("T"," "))}</td>
        <td>${esc((r==null?void 0:r.name)||(r==null?void 0:r.doc_number)||"Sin tercero")}</td>
        <td title="${esc(a.description||(i==null?void 0:i.description)||"")}"><div class="truncate max-w-[220px]">${esc(a.description||(i==null?void 0:i.description)||"Sin detalle")}</div></td>
        <td class="text-right font-medium text-emerald-700">${a.debit>0?fmt(a.debit):"-"}</td>
        <td class="text-right font-medium text-red-700">${a.credit>0?fmt(a.credit):"-"}</td>
      </tr>
    `}).join("");openModal('<i class="fas fa-triangle-exclamation mr-2 text-amber-600"></i> Asientos Contables Registrados Posterior al Cierre',`
    <div class="mb-3 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
      <div class="font-bold mb-1"><i class="fas fa-info-circle mr-1"></i> Auditoría de Comprobantes Extemporáneos (${t.length})</div>
      Estos comprobantes fueron guardados en la contabilidad general con fecha de este período <strong>después</strong> de haberse cerrado y certificado formalmente la Conciliación Bancaria. 
      <strong>No modifican el Acta Certificada ya emitida</strong>. Si deben incorporarse a la conciliación, un usuario autorizado debe reabrir la conciliación desde "Historial Actas".
    </div>
    <div style="max-height:360px; overflow-y:auto;" class="border rounded-xl">
      <table class="data-table w-full text-xs">
        <thead class="bg-gray-100 sticky top-0">
          <tr>
            <th>Comprobante</th>
            <th>Fecha Contable</th>
            <th>Fecha Grabado en ERP</th>
            <th>Tercero</th>
            <th>Concepto / Detalle</th>
            <th class="text-right">Débito ($)</th>
            <th class="text-right">Crédito ($)</th>
          </tr>
        </thead>
        <tbody>
          ${n}
        </tbody>
      </table>
    </div>
    `,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0)}function nt(t,n){var w;let a="",i=[...t];const r=m=>m.length?m.map(E=>{var e,_,u,f;return`
      <tr id="ba-m-row-${E.id}">
        <td><strong>${esc(E.bank)}</strong></td>
        <td>${esc(E.number)}</td>
        <td>${esc(E.name)}</td>
        <td>${esc(((_=(e=E.expand)==null?void 0:e.account_id)==null?void 0:_.code)||"")} - ${esc(((f=(u=E.expand)==null?void 0:u.account_id)==null?void 0:f.name)||"")}</td>
        <td>${E.active?'<span class="badge badge-green">Sí</span>':'<span class="badge badge-red">No</span>'}</td>
        <td style="text-align:center">
          <div class="flex justify-center gap-1">
            <button class="btn btn-outline btn-sm" style="padding:2px 8px" onclick="window._editBankAccountInModal('${esc(E.id)}')">
              <i class="fas fa-pencil" style="font-size:11px"></i>
            </button>
            ${can("canDelete")?`
            <button class="btn btn-outline btn-sm" style="padding:2px 8px;color:#EF4444;border-color:#FECACA" onclick="window._deleteBankAccountInModal('${esc(E.id)}')"
              title="Eliminar cuenta (solo si no tiene movimientos)">
              <i class="fas fa-trash-can" style="font-size:11px"></i>
            </button>`:""}
          </div>
        </td>
      </tr>
    `}).join(""):'<tr><td colspan="6" class="text-center py-6" style="color:#9CA3AF">No hay cuentas bancarias registradas.</td></tr>',c=()=>`
      <!-- Formulario de Creación/Edición -->
      <div class="bg-gray-50 rounded-xl p-4 border mb-4" style="border-color:#E5E7EB">
        <h4 class="text-sm font-bold mb-3" id="ba-m-title" style="color:#0D2137"><i class="fas fa-plus mr-1"></i> Nueva Cuenta Bancaria</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
          <div class="form-group mb-0">
            <label class="form-label text-xs">Nombre descriptivo <span style="color:#EF4444">*</span></label>
            <input id="ba-m-name" class="form-input w-full" placeholder="Ej. Ahorros Principal">
          </div>
          <div class="form-group mb-0">
            <label class="form-label text-xs">Banco <span style="color:#EF4444">*</span></label>
            <input id="ba-m-bank" class="form-input w-full" placeholder="Ej. Bancolombia">
          </div>
          <div class="form-group mb-0">
            <label class="form-label text-xs">Número de Cuenta <span style="color:#EF4444">*</span></label>
            <input id="ba-m-number" class="form-input w-full" placeholder="Ej. 123-456789-01">
          </div>
          <div class="form-group mb-0">
            <label class="form-label text-xs">Cuenta contable asociada <span style="color:#EF4444">*</span></label>
            <select id="ba-m-account" class="form-input w-full">
              <option value="">-- Seleccionar cuenta --</option>
              ${n.map(m=>`<option value="${esc(m.id)}">${esc(m.code)} - ${esc(m.name)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="flex items-center justify-between mt-3">
          <label class="flex items-center gap-2 cursor-pointer text-xs" style="font-weight:600;color:#374151">
            <input type="checkbox" id="ba-m-active" checked style="accent-color:#2E6CE6">
            <span>Cuenta Activa (Disponible para movimientos)</span>
          </label>
          <div class="flex gap-2">
            <button class="btn btn-outline btn-sm" id="btn-ba-m-clear" style="display:none">Cancelar Edición</button>
            <button class="btn btn-primary btn-sm" id="btn-ba-m-save"><i class="fas fa-save mr-1"></i> Guardar Cuenta</button>
          </div>
        </div>
      </div>

      <!-- Listado de Cuentas -->
      <p style="font-weight:700;font-size:13px;color:#374151;margin-bottom:10px">Cuentas Bancarias Registradas</p>
      <div style="max-height:240px;overflow-y:auto;border:1px solid #F0F0F0;border-radius:12px">
        <table class="data-table" style="font-size:12px" id="ba-m-table">
          <thead>
            <tr>
              <th>Banco</th>
              <th>Número</th>
              <th>Nombre</th>
              <th>Cuenta Contable</th>
              <th>Activa</th>
              <th style="text-align:center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${r(i)}
          </tbody>
        </table>
      </div>
    `;window.__baMgrNeedsRefresh=!1,openModal('<i class="fas fa-building-columns mr-2"></i>Cuentas Bancarias',`<div id="ba-m-container">${c()}</div>`,`<button class="btn btn-outline" onclick="(function(){ closeModal(); if(window.__baMgrNeedsRefresh){ window.__baMgrNeedsRefresh=false; if(window.reloadTab) window.reloadTab('conciliacion'); else renderConciliacion(); } })()" >Cerrar</button>`,!0);const l=async()=>{try{i=await pb.listAll("bank_accounts",{sort:"name",expand:"account_id"});const m=document.querySelector("#ba-m-table tbody");m&&(m.innerHTML=r(i))}catch(m){showToast("Error al refrescar listado: "+m.message,"error")}},k=()=>{a="",setInputVal("ba-m-name",""),setInputVal("ba-m-bank",""),setInputVal("ba-m-number",""),setSelectVal("ba-m-account","");const m=document.getElementById("ba-m-active");m&&(m.checked=!0);const E=document.getElementById("ba-m-title");E&&(E.innerHTML='<i class="fas fa-plus mr-1"></i> Nueva Cuenta Bancaria');const e=document.getElementById("btn-ba-m-clear");e&&(e.style.display="none")};window._editBankAccountInModal=m=>{var f,x;const E=i.find(S=>S.id===m);if(!E)return;a=m,setInputVal("ba-m-name",E.name),setInputVal("ba-m-bank",E.bank),setInputVal("ba-m-number",E.number),setSelectVal("ba-m-account",E.account_id);const e=document.getElementById("ba-m-active");e&&(e.checked=!!E.active);const _=document.getElementById("ba-m-title");_&&(_.innerHTML='<i class="fas fa-pencil mr-1"></i> Editar Cuenta Bancaria');const u=document.getElementById("btn-ba-m-clear");u&&(u.style.display=""),(f=document.getElementById("ba-m-name"))==null||f.scrollIntoView({behavior:"smooth",block:"center"}),(x=document.getElementById("ba-m-name"))==null||x.focus()},window._deleteBankAccountInModal=async m=>{let E=!0;try{await pb.get("bank_accounts",m)}catch{E=!1}if(!E){showToast("Esta cuenta ya no existe en el sistema. Actualizando lista...","warning"),window.__baMgrNeedsRefresh=!0,await l();return}let e=0;try{const _=pb.escapeFilterValue(m);e=(await pb.listAll("bank_movements",{filter:`bank_account_id="${_}"`})).length}catch{}if(e>0){showToast(`No se puede eliminar: esta cuenta tiene ${e} movimiento(s) bancario(s) registrado(s). Elimínalos primero desde "Limpiar Período", o desactiva la cuenta en lugar de eliminarla.`,"warning");return}if(confirm(`¿Estás seguro de eliminar esta cuenta bancaria?

Esta acción es irreversible. Solo es posible si la cuenta no tiene movimientos asociados.`))try{await pb.delete("bank_accounts",m),showToast("Cuenta bancaria eliminada correctamente","success"),window.__baMgrNeedsRefresh=!0,await l()}catch(_){const u=_.message||"",f=_.status||_.statusCode||0;f===404||u.includes("404")||u.toLowerCase().includes("not found")?(showToast("Esta cuenta ya no existe en el sistema. Actualizando lista...","warning"),window.__baMgrNeedsRefresh=!0,await l()):f===400||u.includes("400")||u.toLowerCase().includes("constraint")||u.toLowerCase().includes("foreign")?showToast("No se puede eliminar: la cuenta está referenciada en otros registros del sistema.","error"):showToast(u||"Error al eliminar la cuenta","error")}},(w=document.getElementById("btn-ba-m-clear"))==null||w.addEventListener("click",k);const o=document.getElementById("btn-ba-m-save"),h=o==null?void 0:o.cloneNode(!0);o&&h&&o.replaceWith(h),h==null||h.addEventListener("click",async()=>{var f;const m=getInputVal("ba-m-name").trim(),E=getInputVal("ba-m-bank").trim(),e=getInputVal("ba-m-number").trim(),_=getSelectVal("ba-m-account").trim();if(!m||!E||!e||!_)return showToast("Completa todos los campos obligatorios","warning");if(!a){const x=i.filter(S=>S.number.trim().toLowerCase()===e.toLowerCase());if(x.length>0){showToast(`Ya existe una cuenta bancaria con el número "${e}" (${x[0].bank} - ${x[0].name}).`,"warning");return}}const u={name:m,bank:E,number:e,account_id:_,currency:"COP",active:((f=document.getElementById("ba-m-active"))==null?void 0:f.checked)??!0};h&&(h.disabled=!0,h.innerHTML='<i class="fas fa-spinner fa-spin"></i> Guardando...');try{a?(await pb.update("bank_accounts",a,u),showToast("Cuenta bancaria actualizada","success")):(await pb.create("bank_accounts",u),showToast("Cuenta bancaria creada","success")),window.__baMgrNeedsRefresh=!0,k(),await l()}catch(x){console.error("[BankAccount save] Error 400 data:",x.data);const S=x.message||"Error al guardar cuenta bancaria";showToast(S,"error")}finally{h&&(h.disabled=!1,h.innerHTML='<i class="fas fa-save mr-1"></i> Guardar Cuenta')}})}function je(t){var n;openModal("Nuevo Movimiento Bancario",`
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="form-group"><label class="form-label">Cuenta Bancaria</label><select id="bm-acc" class="form-input">${t.map(a=>`<option value="${esc(a.id)}">${esc(a.bank)} - ${esc(a.number)}</option>`).join("")}</select></div>
      <div class="form-group"><label class="form-label">Fecha</label><input id="bm-date" type="date" class="form-input" value="${todayStr()}"></div>
      <div class="form-group md:col-span-2"><label class="form-label">Descripción</label><input id="bm-desc" class="form-input"></div>
      <div class="form-group"><label class="form-label">Débito</label><input id="bm-debit" class="form-input" value="0"></div>
      <div class="form-group"><label class="form-label">Crédito</label><input id="bm-credit" class="form-input" value="0"></div>
      <div class="form-group md:col-span-2"><label class="form-label">Referencia</label><input id="bm-ref" class="form-input"></div>
    </div>`,'<button class="btn btn-outline" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" id="btn-save-bm">Guardar</button>'),(n=$("#btn-save-bm"))==null||n.addEventListener("click",async()=>{try{const a={bank_account_id:getSelectVal("bm-acc"),date:getInputVal("bm-date"),description:getInputVal("bm-desc"),debit:parseNum(getInputVal("bm-debit")),credit:parseNum(getInputVal("bm-credit")),balance:0,ref:getInputVal("bm-ref"),reconciled:!1};if(!a.bank_account_id||!a.date)return showToast("Cuenta y fecha son obligatorias","warning");if(!(a.debit>0||a.credit>0))return showToast("Ingresa débito o crédito","warning");await pb.create("bank_movements",a),closeModal(),showToast("Movimiento registrado","success"),window.reloadTab?window.reloadTab("conciliacion"):he()}catch(a){showToast(a.message,"error")}})}async function it(t,n){if(oe)return showToast("Acción bloqueada: la conciliación de este período está cerrada y certificada.","warning");try{const a=await pb.get("bank_movements",t).catch(()=>null);if(a!=null&&a.reconciliation_id){const i=await pb.get("bank_reconciliations",a.reconciliation_id).catch(()=>null);if(i&&i.status==="closed")return showToast("No se puede desconciliar: este movimiento forma parte de un Acta de Conciliación cerrada.","warning")}if(n){showToast('Para conciliar, selecciona el movimiento bancario junto a su asiento contable y pulsa "Conciliar Selección"',"warning");return}else{const i=async()=>{try{await pb.update("bank_movements",t,{reconciled:!1,tx_line_id:"",matched_tx_line_ids:[]}),showToast("Desconciliado: se liberó el vínculo contable del movimiento","info"),window.reloadTab?window.reloadTab("conciliacion"):he()}catch(r){showToast(r.message,"error")}};typeof window.confirmDialog=="function"?window.confirmDialog('<i class="fas fa-triangle-exclamation text-amber-500 mr-2"></i>¿Desconciliar movimiento bancario?',"Esta acción desvinculará este movimiento del extracto de las partidas contables emparejadas. ¿Deseas continuar?",i,!0):await i()}}catch(a){showToast(a.message,"error")}}function ke(t){if(!t)return null;const n=new Date(String(t).slice(0,10)+"T00:00:00");return isNaN(n.getTime())?null:n}function Pe(t,n){const a=ke(t),i=ke(n);return!a||!i?999:Math.round(Math.abs((a.getTime()-i.getTime())/864e5))}function _e(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim()}function Re(t,n){const a=new Set(["de","la","el","los","las","por","para","con","del","y","en","a","un","una"]),i=new Set(_e(t).split(" ").filter(l=>l.length>=4&&!a.has(l))),r=new Set(_e(n).split(" ").filter(l=>l.length>=4&&!a.has(l)));if(!i.size||!r.size)return 0;let c=0;return i.forEach(l=>{r.has(l)&&c++}),c/Math.max(i.size,r.size)}async function Oe(t,n,a=30,i=[]){const r=t==null?void 0:t.account_id;if(!r)return[];const c=[r];if(Array.isArray(i)&&i.length>0){const f=i.find(x=>x.id===r);if(f){const x=(f.code||"").trim();i.forEach(S=>{if(S.id!==r){const T=(S.code||"").trim();(S.parent_id&&S.parent_id===r||x&&T&&T.startsWith(x))&&c.push(S.id)}})}}const l=n.map(f=>(f.date||"").slice(0,10)).filter(Boolean).sort();let k="";if(l.length>0){const f=l[0],x=l[l.length-1],S=tt(f,a||30);k=` && tx_id.date >= "${pb.escapeFilterValue(S)}" && tx_id.date <= "${pb.escapeFilterValue(x)} 23:59:59"`}const o=c.map(f=>`account_id="${pb.escapeFilterValue(f)}"`).join(" || "),h=c.length>1?`(${o}) && tx_id.status != "voided"${k}`:`account_id="${pb.escapeFilterValue(r)}" && tx_id.status != "voided"${k}`;let w=[];try{w=await pb.listAll("tx_lines",{filter:h,expand:"tx_id,third_party_id",sort:"-tx_id.date,line_order",ignoreBranch:!0,ignoreCostCenter:!0})}catch(f){console.warn("[buildReconSuggestions] Error consultando tx_lines con filtro amplio, usando fallback:",f),w=await pb.listAll("tx_lines",{filter:`account_id="${pb.escapeFilterValue(r)}" && tx_id.status != "voided"${k}`,expand:"tx_id,third_party_id",sort:"-tx_id.date,line_order",ignoreBranch:!0,ignoreCostCenter:!0})}const m=new Set;n.filter(f=>f.reconciled).forEach(f=>{f.tx_line_id&&m.add(f.tx_line_id),Array.isArray(f.matched_tx_line_ids)&&f.matched_tx_line_ids.forEach(x=>m.add(x))});const E=w.filter(f=>{var x;return!m.has(f.id)&&((x=f.expand)==null?void 0:x.tx_id)}),e=n.filter(f=>f.bank_account_id===t.id&&(!f.reconciled||!f.tx_line_id));e.sort((f,x)=>(f.date||"").localeCompare(x.date||""));const _=new Set,u=[];for(const f of e){const x=+(f.debit>0?f.debit:f.credit||0);if(!x)continue;const S=f.debit>0?"credit":"debit",T=f.debit>0?"debit":"credit",V=E.filter(d=>!_.has(d.id)).map(d=>{var U,G,ne,A;const y=+(d[S]||0),j=+(d[T]||0);let O=Math.abs(y-x),D=!1;if(O>=1&&j>0){const I=Math.abs(j-x);I<1&&(O=I,D=!0)}if(O>=1)return null;const P=(G=(U=d.expand)==null?void 0:U.tx_id)!=null&&G.date?String(d.expand.tx_id.date).slice(0,10):"",H=Pe(f.date,P),Q=Re(f.description||f.ref||"",d.description||((A=(ne=d.expand)==null?void 0:ne.tx_id)==null?void 0:A.description)||"");let R=Math.max(0,100-H*3)+Q*40;return H===0&&(R+=15),D&&(R-=35),{line:d,dDiff:H,descScore:Q,score:R,isInverseSide:D,diffAmt:O}}).filter(d=>d!==null&&d.dDiff<=a).sort((d,y)=>y.score-d.score);if(!V.length)continue;const F=V[0],L=V[1],N=!L||F.score-L.score>=20;let M="baja";N&&F.dDiff<=2&&!F.isInverseSide?M="alta":F.dDiff<=7&&!F.isInverseSide&&(M="media");let X=`Monto exacto ${fmt(x)} · dif fecha ${F.dDiff} día(s)`;F.isInverseSide&&(X+=" (lado invertido en contabilidad)"),u.push({movementId:f.id,movement:f,txLineId:F.line.id,txLine:F.line,confidence:M,reason:X,dDiff:F.dDiff,amount:x}),_.add(F.line.id)}return u}function ot(t,n,a){var h,w,m,E,e,_;const i=t.filter(u=>u.confidence==="alta").length,r=t.filter(u=>u.confidence==="media").length,c=t.filter(u=>u.confidence==="baja").length;openModal(`<i class="fas fa-wand-magic-sparkles mr-2 text-blue-600"></i>Sugerencias de Conciliación Automática (${t.length})`,`
    <div class="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
      <div>
        <div class="font-bold mb-0.5"><i class="fas fa-robot mr-1 text-blue-600"></i> El motor inteligente encontró ${t.length} posibles emparejamientos:</div>
        <div class="text-[11px] text-blue-700">Revisa las coincidencias antes de aplicarlas. Por defecto se seleccionan las de confianza Alta y Media.</div>
      </div>
      <div class="flex items-center gap-1 shrink-0">
        <span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Alta: ${i}</span>
        <span class="badge badge-blue"><i class="fas fa-check mr-1"></i>Media: ${r}</span>
        <span class="badge badge-orange"><i class="fas fa-triangle-exclamation mr-1"></i>Baja: ${c}</span>
      </div>
    </div>

    <div class="flex items-center justify-between gap-2 mb-2">
      <div class="flex items-center gap-2">
        <button class="btn btn-outline btn-sm font-semibold" id="btn-sug-filter-all">Todas (${t.length})</button>
        <button class="btn btn-outline btn-sm font-semibold" id="btn-sug-filter-alta">Alta (${i})</button>
        <button class="btn btn-outline btn-sm font-semibold" id="btn-sug-filter-media">Media (${r})</button>
        <button class="btn btn-outline btn-sm font-semibold" id="btn-sug-filter-baja">Baja (${c})</button>
      </div>
      <div class="flex items-center gap-2 text-xs font-medium text-gray-600">
        <label class="flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" id="chk-sug-select-all" checked style="accent-color:#2563EB">
          <span>Marcar/Desmarcar visibles</span>
        </label>
      </div>
    </div>

    <div style="max-height:380px;overflow-y:auto;border:1px solid #E5E7EB;border-radius:12px">
      <table class="data-table" style="font-size:11px" id="table-sug-list">
        <thead class="bg-gray-50 sticky top-0 z-10">
          <tr>
            <th style="width:36px;text-align:center">#</th>
            <th style="width:75px">Confianza</th>
            <th>Movimiento Bancario (Extracto)</th>
            <th>Asiento en Libros (Contabilidad)</th>
            <th style="width:85px;text-align:right">Valor</th>
            <th style="width:65px;text-align:center">Dif. Fecha</th>
          </tr>
        </thead>
        <tbody>
          ${t.map((u,f)=>{var X;const x=u.confidence==="alta"||u.confidence==="media",S=u.movement,T=u.txLine,V=(X=T.expand)==null?void 0:X.tx_id,F=u.confidence==="alta"?'<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Alta</span>':u.confidence==="media"?'<span class="badge badge-blue"><i class="fas fa-check mr-1"></i>Media</span>':'<span class="badge badge-orange"><i class="fas fa-triangle-exclamation mr-1"></i>Baja</span>',L=S.credit>0?"Ingreso":"Egreso",N=S.credit>0?S.credit:S.debit,M=V?`${V.number||"Comp"} · ${String(V.date||"").slice(0,10)}`:"Sin comp.";return`
              <tr data-conf="${esc(u.confidence)}" class="sug-row hover:bg-blue-50/40">
                <td style="text-align:center">
                  <input type="checkbox" class="sug-check" data-idx="${f}" ${x?"checked":""} style="accent-color:#2563EB">
                </td>
                <td>${F}</td>
                <td>
                  <div class="font-bold text-gray-800">${esc(S.date)} · <span class="${S.credit>0?"text-emerald-700":"text-blue-700"}">${L}</span></div>
                  <div class="text-gray-600 truncate max-w-[240px]" title="${esc(S.description||"")}">${esc(S.description||S.ref||"Sin detalle")}</div>
                </td>
                <td>
                  <div class="font-bold text-gray-800">${esc(M)}</div>
                  <div class="text-gray-600 truncate max-w-[240px]" title="${esc(T.description||(V==null?void 0:V.description)||"")}">${esc(T.description||(V==null?void 0:V.description)||"Sin detalle")}</div>
                </td>
                <td style="text-align:right;font-weight:700" class="${S.credit>0?"text-emerald-700":"text-blue-700"}">
                  ${fmt(N)}
                </td>
                <td style="text-align:center">
                  <span class="badge ${u.dDiff===0?"badge-green":u.dDiff<=2?"badge-blue":"badge-gray"}">${u.dDiff} d</span>
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    </div>
    `,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-do-apply-sug" style="background:#2563EB">
      <i class="fas fa-check-double mr-1"></i> Conciliar Seleccionadas (<span id="sug-count-label">0</span>)
    </button>
    `,!0);const l=()=>document.querySelectorAll(".sug-check:checked").length,k=()=>{const u=l(),f=document.getElementById("sug-count-label");f&&(f.textContent=String(u));const x=document.getElementById("btn-do-apply-sug");x&&(x.disabled=u===0)};k();const o=u=>{document.querySelectorAll("#table-sug-list tbody tr").forEach(x=>{u==="all"||x.dataset.conf===u?x.style.display="":x.style.display="none"})};(h=document.getElementById("btn-sug-filter-all"))==null||h.addEventListener("click",()=>o("all")),(w=document.getElementById("btn-sug-filter-alta"))==null||w.addEventListener("click",()=>o("alta")),(m=document.getElementById("btn-sug-filter-media"))==null||m.addEventListener("click",()=>o("media")),(E=document.getElementById("btn-sug-filter-baja"))==null||E.addEventListener("click",()=>o("baja")),(e=document.getElementById("chk-sug-select-all"))==null||e.addEventListener("change",u=>{const f=u.target.checked;document.querySelectorAll("#table-sug-list tbody tr").forEach(S=>{if(S.style.display!=="none"){const T=S.querySelector(".sug-check");T&&(T.checked=f)}}),k()}),document.querySelectorAll(".sug-check").forEach(u=>{u.addEventListener("change",k)}),(_=document.getElementById("btn-do-apply-sug"))==null||_.addEventListener("click",async()=>{const u=document.querySelectorAll(".sug-check:checked"),x=Array.from(u).map(T=>parseInt(T.dataset.idx||"-1")).filter(T=>T>=0).map(T=>t[T]);if(!x.length)return;const S=document.getElementById("btn-do-apply-sug");S&&(S.disabled=!0,S.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Conciliando...'),closeModal(),await a(x)})}function Ve(t,n){var l,k,o,h;if(oe)return showToast("No se pueden eliminar movimientos: la conciliación de este período está bloqueada y certificada.","warning");const a=be||getInputVal("filter-from")||"",i=fe||getInputVal("filter-to")||"",r=ce||getSelectVal("bank-filter")||"";openModal('<i class="fas fa-trash-can mr-2" style="color:#DC2626"></i>Limpiar Período',`<div style="background:#FEF2F2;border:1px solid #FECACA;border-radius:10px;padding:12px 14px;font-size:13px;color:#991B1B;margin-bottom:16px">
       <i class="fas fa-triangle-exclamation mr-1"></i>
       Esta acción <strong>elimina permanentemente</strong> los movimientos del rango seleccionado.
       Los movimientos ya conciliados se eliminarán también y perderán su vínculo contable.
     </div>
     <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
       <div class="form-group mb-0">
         <label class="form-label">Cuenta bancaria</label>
         <select id="clr-bank" class="form-input">
           <option value="">Todas las cuentas</option>
           ${t.map(w=>`<option value="${esc(w.id)}" ${w.id===r?"selected":""}>${esc(w.bank)} - ${esc(w.number)} (${esc(w.name)})</option>`).join("")}
         </select>
       </div>
       <div></div>
       <div class="form-group mb-0">
         <label class="form-label">Desde <span style="color:#EF4444">*</span></label>
         <input id="clr-from" type="date" class="form-input" value="${esc(a)}">
       </div>
       <div class="form-group mb-0">
         <label class="form-label">Hasta <span style="color:#EF4444">*</span></label>
         <input id="clr-to" type="date" class="form-input" value="${esc(i)}">
       </div>
     </div>
     <div id="clr-preview" class="mt-4" style="font-size:13px;color:#6B7280;min-height:24px"></div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-danger" id="btn-clr-confirm" disabled>
       <i class="fas fa-trash-can mr-1"></i> Eliminar movimientos
     </button>`);const c=async()=>{const w=getSelectVal("clr-bank"),m=getInputVal("clr-from"),E=getInputVal("clr-to"),e=$("#clr-preview"),_=$("#btn-clr-confirm");if(!m||!E){e&&(e.innerHTML='<span style="color:#9CA3AF">Selecciona el rango de fechas</span>'),_&&(_.disabled=!0);return}if(m>E){e&&(e.innerHTML='<span style="color:#EF4444">La fecha "Desde" no puede ser mayor que "Hasta"</span>'),_&&(_.disabled=!0);return}try{const u=[];w&&u.push(`bank_account_id = "${pb.escapeFilterValue(w)}"`),u.push(`date >= "${pb.escapeFilterValue(m)}"`),u.push(`date <= "${pb.escapeFilterValue(E)}"`);const f=(await pb.list("bank_movements",{filter:u.join(" && "),perPage:1})).totalItems;e&&(e.innerHTML=f>0?`Se encontraron <strong style="color:#DC2626">${f}</strong> movimientos en el rango.`:'<span style="color:#9CA3AF">No hay movimientos en el rango seleccionado.</span>'),_&&(_.disabled=f===0)}catch{}};(l=$("#clr-bank"))==null||l.addEventListener("change",c),(k=$("#clr-from"))==null||k.addEventListener("change",c),(o=$("#clr-to"))==null||o.addEventListener("change",c),c(),(h=$("#btn-clr-confirm"))==null||h.addEventListener("click",async()=>{const w=getSelectVal("clr-bank"),m=getInputVal("clr-from"),E=getInputVal("clr-to"),e=$("#btn-clr-confirm");e&&(e.disabled=!0,e.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Eliminando...');try{if(w&&(await pb.listAll("bank_reconciliations",{filter:`bank_account_id="${pb.escapeFilterValue(w)}" && status="closed" && period_end>="${pb.escapeFilterValue(m)}" && period_start<="${pb.escapeFilterValue(E)}"`})).length>0)return closeModal(),showToast("No se puede eliminar: existe un período con Conciliación Bancaria cerrada y certificada en este rango.","error");const _=[];w&&_.push(`bank_account_id = "${pb.escapeFilterValue(w)}"`),_.push(`date >= "${pb.escapeFilterValue(m)}"`),_.push(`date <= "${pb.escapeFilterValue(E)}"`);const u=await pb.listAll("bank_movements",{filter:_.join(" && ")});if(!u.length){closeModal();return}const f=u.find(T=>T.reconciliation_id);if(f){const T=await pb.get("bank_reconciliations",f.reconciliation_id).catch(()=>null);if(T&&T.status==="closed")return closeModal(),showToast("No se puede eliminar: hay movimientos asociados a una Conciliación cerrada.","error")}let x=0,S=0;for(const T of u)try{await pb.delete("bank_movements",T.id),x++}catch{S++}closeModal(),S?showToast(`Eliminados ${x}. ${S} no pudieron borrarse (pueden tener restricciones).`,"warning"):showToast(`${x} movimiento(s) eliminado(s) correctamente`,"success"),window.reloadTab?window.reloadTab("conciliacion"):he()}catch(_){showToast("Error al eliminar movimientos: "+_.message,"error"),e&&(e.disabled=!1,e.innerHTML='<i class="fas fa-trash-can mr-1"></i> Eliminar movimientos')}})}let pe=[],ve="";function ze(t){pe=[],ve="",openModal('<i class="fas fa-file-import mr-2"></i>Importar Extracto Bancario','<div id="import-wizard-container" class="p-1"></div>',"",!1),Ae(t)}function Ae(t){var r;const n=document.getElementById("import-wizard-container");if(!n)return;n.innerHTML=`
    <div class="mb-4">
      <label class="form-label font-bold text-xs text-gray-700">Cuenta bancaria destino <span style="color:#EF4444">*</span></label>
      <select id="imp-bank-acc" class="form-input w-full font-medium text-xs">
        ${t.map(c=>`<option value="${esc(c.id)}">${esc(c.bank)} — ${esc(c.number)} (${esc(c.name)})</option>`).join("")}
      </select>
    </div>

    <div style="display:flex;gap:0;border-bottom:2px solid #E5E7EB;margin-bottom:16px">
      <button class="imp-tab" data-tab="excel"
        style="padding:8px 20px;font-size:13px;font-weight:600;border:none;background:none;cursor:pointer;border-bottom:3px solid #2E6CE6;color:#2E6CE6;margin-bottom:-2px">
        <i class="fas fa-file-excel mr-1"></i> Excel / CSV
      </button>
      <button class="imp-tab" data-tab="paste"
        style="padding:8px 20px;font-size:13px;font-weight:600;border:none;background:none;cursor:pointer;color:#6B7280">
        <i class="fas fa-paste mr-1"></i> Copiar/Pegar desde PDF
      </button>
    </div>

    <div id="imp-tab-excel">
      <div id="imp-drop-zone"
        style="border:2px dashed #D1D5DB;border-radius:14px;padding:36px;text-align:center;cursor:pointer;background:#F9FAFB;transition:all .2s">
        <i class="fas fa-cloud-upload-alt" style="font-size:2rem;color:#9CA3AF;display:block;margin-bottom:8px"></i>
        <p style="font-weight:600;font-size:14px;color:#374151;margin:0 0 4px">Haz clic o arrastra el archivo aquí</p>
        <p style="font-size:12px;color:#9CA3AF;margin:0">Formatos: .xlsx · .xls · .csv</p>
        <input type="file" id="imp-file-input" accept=".xlsx,.xls,.csv" style="display:none">
      </div>
      <div id="imp-col-map" class="mt-4" style="display:none"></div>
    </div>

    <div id="imp-tab-paste" style="display:none">
      <div style="background:#FFFBEB;border:1px solid #FDE68A;border-radius:10px;padding:10px 14px;font-size:13px;color:#92400E;margin-bottom:10px">
        <i class="fas fa-lightbulb mr-1"></i>
        Abre el PDF, selecciona el texto de la tabla de movimientos (<strong>Ctrl+A</strong> en la página del extracto) y pégalo aquí.
        Soporta extractos de Bancolombia, Davivienda, Banco de Bogotá, Nequi, etc.
      </div>

      <div style="margin-bottom:10px">
        <label class="form-label" style="margin-bottom:6px">¿Cómo están los valores en el extracto?</label>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <label style="display:flex;align-items:center;gap:6px;padding:7px 13px;border:1.5px solid #D1D5DB;border-radius:8px;cursor:pointer;font-size:13px;font-weight:500;color:#374151;background:#fff">
            <input type="radio" name="imp-format" value="tres" checked style="accent-color:#2E6CE6">
            <span><i class="fas fa-table-columns mr-1" style="color:#6B7280"></i> Débito | Crédito | Saldo <span style="font-size:11px;color:#9CA3AF">(más común)</span></span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;padding:7px 13px;border:1.5px solid #D1D5DB;border-radius:8px;cursor:pointer;font-size:13px;font-weight:500;color:#374151;background:#fff">
            <input type="radio" name="imp-format" value="dos" style="accent-color:#2E6CE6">
            <span><i class="fas fa-columns mr-1" style="color:#6B7280"></i> Débito | Crédito (sin saldo)</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;padding:7px 13px;border:1.5px solid #D1D5DB;border-radius:8px;cursor:pointer;font-size:13px;font-weight:500;color:#374151;background:#fff">
            <input type="radio" name="imp-format" value="signos" style="accent-color:#2E6CE6">
            <span><i class="fas fa-plus-minus mr-1" style="color:#6B7280"></i> Valor único (+/−)</span>
          </label>
        </div>
      </div>

      <textarea id="imp-paste-area" class="form-input w-full" rows="7"
        style="font-family:monospace;font-size:12px;resize:vertical"
        placeholder="Pega el texto aquí. Ejemplo:&#10;01/04/2026  TRANSFERENCIA PAGO  1.250.000,00  4.800.000,00&#10;05-Ene-2026 COMPRA POS EXITO    85.400,00    4.714.600,00"></textarea>

      <div style="display:flex;align-items:center;justify-content:between;gap:12px;margin-top:12px">
        <button class="btn btn-secondary" id="btn-imp-analyze">
          <i class="fas fa-wand-magic-sparkles mr-1"></i> Analizar texto
        </button>
        <span style="font-size:12px;color:#9CA3AF">Detección automática de fechas, descripciones y montos.</span>
      </div>
    </div>

    <div class="mt-4 pt-3 border-t flex justify-end gap-2" style="border-color:#E5E7EB">
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    </div>
  `,n.querySelectorAll(".imp-tab").forEach(c=>{c.addEventListener("click",l=>{n.querySelectorAll(".imp-tab").forEach(w=>{w.style.borderBottom="none",w.style.color="#6B7280"});const k=l.currentTarget;k.style.borderBottom="3px solid #2E6CE6",k.style.color="#2E6CE6";const o=n.querySelector("#imp-tab-excel"),h=n.querySelector("#imp-tab-paste");o&&(o.style.display=k.dataset.tab==="excel"?"":"none"),h&&(h.style.display=k.dataset.tab==="paste"?"":"none")})});const a=n.querySelector("#imp-drop-zone"),i=n.querySelector("#imp-file-input");a==null||a.addEventListener("click",()=>i==null?void 0:i.click()),a==null||a.addEventListener("dragover",c=>{c.preventDefault(),a.style.borderColor="#2E6CE6",a.style.background="#EFF6FF"}),a==null||a.addEventListener("dragleave",()=>{a.style.borderColor="#D1D5DB",a.style.background="#F9FAFB"}),a==null||a.addEventListener("drop",c=>{var k,o;c.preventDefault(),a.style.borderColor="#D1D5DB",a.style.background="#F9FAFB";const l=(o=(k=c.dataTransfer)==null?void 0:k.files)==null?void 0:o[0];l&&Ee(l,t)}),i==null||i.addEventListener("change",c=>{const l=c.target.files;l!=null&&l[0]&&Ee(l[0],t)}),(r=n.querySelector("#btn-imp-analyze"))==null||r.addEventListener("click",()=>{var w,m,E;const c=n.querySelector("#imp-paste-area"),l=((w=c==null?void 0:c.value)==null?void 0:w.trim())||"";if(!l)return showToast("Pega el texto del extracto primero","warning");const k=((m=n.querySelector('input[name="imp-format"]:checked'))==null?void 0:m.value)||"tres",o=Ge(l,k);if(!o.length)return showToast("No se detectaron movimientos válidos. Revisa el formato pegado.","warning");const h=((E=n.querySelector("#imp-bank-acc"))==null?void 0:E.value)||"";Ie(o,t,h)})}function Ee(t,n){const a=new FileReader;a.onload=i=>{var r;try{const c=new Uint8Array((r=i.target)==null?void 0:r.result),l=XLSX.read(c,{type:"array",cellDates:!0}),k=l.Sheets[l.SheetNames[0]],o=XLSX.utils.sheet_to_json(k,{header:1,defval:""});if(o.length<2)return showToast("El archivo no tiene datos suficientes","warning");const h=qe(o);He(o,h,t.name,n)}catch(c){showToast("Error al leer archivo Excel: "+c.message,"error")}},a.readAsArrayBuffer(t)}const ye={date:["fecha","date","dia","fec"],desc:["descripcion","descripción","concepto","detalle","movimiento","transaccion","transacción"],debit:["debito","débito","cargo","egreso","salida","retiro","debit","db"],cred:["credito","crédito","abono","ingreso","deposito","depósito","credit","cr","entrada"],ref:["referencia","ref","numero","número","doc","comprobante","nro","cheque"]};function qe(t){let n=0;for(let r=0;r<Math.min(t.length,10);r++){const c=t[r].map(k=>String(k).toLowerCase());let l=0;for(const k of Object.values(ye))c.some(o=>k.some(h=>o.includes(h)))&&l++;if(l>=2){n=r;break}}const a=t[n].map(r=>String(r).toLowerCase().trim()),i=r=>a.findIndex(c=>r.some(l=>c.includes(l)));return{hRow:n,date:i(ye.date),desc:i(ye.desc),debit:i(ye.debit),cred:i(ye.cred),ref:i(ye.ref)}}function He(t,n,a,i){var w;const r=document.getElementById("import-wizard-container");if(!r)return;const c=t[n.hRow],l=t.length-n.hRow-1,k=r.querySelector("#imp-drop-zone");k&&(k.style.cssText="padding:10px 16px;border:1.5px solid #22C55E;border-radius:12px;background:#F0FDF4;display:flex;align-items:center;gap:10px;cursor:default",k.innerHTML=`<i class="fas fa-file-excel" style="color:#16A34A;font-size:1.3rem"></i>
      <span style="font-size:14px;font-weight:600;color:#15803D">${esc(a)}</span>
      <span style="font-size:12px;color:#6B7280">${l} filas detectadas</span>`,k.onclick=null);const o=m=>[-1,...c.keys()].map(E=>`<option value="${E}" ${E===m?"selected":""}>${E<0?"— No usar —":`Col.${E+1}: ${esc(String(c[E]).slice(0,24))}`}</option>`).join(""),h=r.querySelector("#imp-col-map");h&&(h.style.display="",h.innerHTML=`
      <p style="font-size:13px;font-weight:700;color:#374151;margin-bottom:10px">
        Mapeo de columnas <span style="font-weight:400;color:#9CA3AF">(ajusta si es necesario)</span>
      </p>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        <div><label class="form-label">Fecha <span style="color:#EF4444">*</span></label>
             <select id="mc-date"  class="form-input" style="font-size:13px">${o(n.date)}</select></div>
        <div><label class="form-label">Descripción <span style="color:#EF4444">*</span></label>
             <select id="mc-desc"  class="form-input" style="font-size:13px">${o(n.desc)}</select></div>
        <div><label class="form-label">Débito</label>
             <select id="mc-debit" class="form-input" style="font-size:13px">${o(n.debit)}</select></div>
        <div><label class="form-label">Crédito</label>
             <select id="mc-cred"  class="form-input" style="font-size:13px">${o(n.cred)}</select></div>
        <div><label class="form-label">Referencia</label>
             <select id="mc-ref"   class="form-input" style="font-size:13px">${o(n.ref)}</select></div>
      </div>

      <div style="background:#EFF6FF;border:1px solid #BFDBFE;border-radius:10px;padding:12px 14px;margin-bottom:12px">
        <p style="font-size:12px;font-weight:700;color:#1D4ED8;margin:0 0 6px">
          <i class="fas fa-info-circle mr-1"></i> ¿El extracto usa una sola columna de valor con positivo/negativo?
        </p>
        <div style="display:flex;align-items:center;gap:10px">
          <select id="mc-valor" class="form-input" style="font-size:13px;max-width:280px">${o(-1)}</select>
          <span style="font-size:12px;color:#6B7280">Selecciona la columna. Positivo → Crédito · Negativo → Débito. <em>Ignora los campos Débito/Crédito de arriba.</em></span>
        </div>
      </div>

      <button class="btn btn-primary" id="btn-imp-preview">
        <i class="fas fa-eye mr-1"></i> Ver vista previa
      </button>`),(w=r.querySelector("#btn-imp-preview"))==null||w.addEventListener("click",()=>{var u;const m={date:+r.querySelector("#mc-date").value,desc:+r.querySelector("#mc-desc").value,debit:+r.querySelector("#mc-debit").value,cred:+r.querySelector("#mc-cred").value,ref:+r.querySelector("#mc-ref").value,valor:+r.querySelector("#mc-valor").value};if(m.date<0||m.desc<0)return showToast("Las columnas Fecha y Descripción son obligatorias","warning");const E=m.valor>=0;if(!E&&m.debit<0&&m.cred<0)return showToast("Selecciona al menos una columna de valor (Débito, Crédito, o Valor único)","warning");const e=[];for(let f=n.hRow+1;f<t.length;f++){const x=t[f],S=Ue(x[m.date]);if(!S)continue;let T=0,V=0;if(E){const F=Te(x[m.valor]);F<0?T=Math.abs(F):V=F}else T=m.debit>=0?Ce(x[m.debit]):0,V=m.cred>=0?Ce(x[m.cred]):0;!T&&!V||e.push({date:S,description:String(x[m.desc]??"").trim(),debit:T,credit:V,ref:m.ref>=0?String(x[m.ref]??"").trim():""})}if(!e.length)return showToast("No se encontraron filas válidas con el mapeo seleccionado","warning");const _=((u=r.querySelector("#imp-bank-acc"))==null?void 0:u.value)||"";Ie(e,i,_)})}function Ue(t){if(t==null||t==="")return null;if(t instanceof Date&&!isNaN(t.getTime()))return window.getColombiaDateStr(t);if(typeof t=="number"){const l=new Date(Math.round((t-25569)*864e5));return isNaN(l.getTime())?null:window.getColombiaDateStr(l)}const n=String(t).trim(),a={ene:"01",feb:"02",mar:"03",abr:"04",may:"05",jun:"06",jul:"07",ago:"08",sep:"09",oct:"10",nov:"11",dic:"12"},i=n.match(/^(\d{1,2})[\/\-\.]([0-9]{1,2}|[a-zA-Z]{3})[\/\-\.](\d{2,4})$/);if(i){let[,l,k,o]=i;o.length===2&&(o="20"+o);const h=k.toLowerCase().slice(0,3),w=a[h]||k.padStart(2,"0");return`${o}-${w}-${l.padStart(2,"0")}`}const r=n.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);if(r)return`${r[1]}-${r[2].padStart(2,"0")}-${r[3].padStart(2,"0")}`;const c=n.match(/^(\d{1,2})[\/\-\.]([0-9]{1,2}|[a-zA-Z]{3})$/);if(c){let[,l,k]=c;const o=k.toLowerCase().slice(0,3),h=a[o]||k.padStart(2,"0");let w="2026";return be&&be.length>=4?w=be.slice(0,4):w=String(new Date().getFullYear()),`${w}-${h}-${l.padStart(2,"0")}`}return null}function Ce(t){if(t==null||t==="")return 0;if(typeof t=="number")return Math.abs(t);const n=String(t).replace(/\u00A0|\u2009|\u202F|\s/g,"");let a;return/\d\.\d{3},/.test(n)?a=n.replace(/\./g,"").replace(",","."):/\d,\d{3}\./.test(n)?a=n.replace(/,/g,""):a=n.replace(/[^0-9.\-]/g,""),Math.abs(parseFloat(a))||0}function Te(t){if(t==null||t==="")return 0;if(typeof t=="number")return t;const n=String(t).trim(),a=/[-−]/.test(n)||/\(.*\)/.test(n),i=n.replace(/[^0-9.,]/g,""),r=Ce(i);return a?-r:r}function Ge(t,n="tres"){const a=[],i=t.replace(/\u00A0|\u2009|\u202F/g," ").replace(/\u2212/g,"-"),r={ene:"01",feb:"02",mar:"03",abr:"04",may:"05",jun:"06",jul:"07",ago:"08",sep:"09",oct:"10",nov:"11",dic:"12"},c=/\b(\d{1,2})[\/\-\.]([0-9]{1,2}|[a-zA-Z]{3})[\/\-\.](\d{2,4})\b|\b(\d{4})[\/\-](\d{2})[\/\-](\d{2})\b/,l="[-−]?\\(?\\$?\\s*\\d{1,3}(?:[.,\\u00A0\\u2009\\u202F ]\\d{3})+(?:[.,]\\d{1,2})?\\)?|[-−]?\\(?\\$?\\s*\\d+[.,]\\d{2}\\)?",k=[];for(const h of i.split(`
`)){const w=h.trim();if(!w)continue;const m=w.match(c);if(m){let E="";if(m[4])E=`${m[4]}-${m[5]}-${m[6]}`;else{let[,e,_,u]=m;u.length===2&&(u="20"+u);const f=_.toLowerCase().slice(0,3),x=r[f]||_.padStart(2,"0");E=`${u}-${x}-${e.padStart(2,"0")}`}k.push({date:E,lines:[w]})}else k.length>0&&k[k.length-1].lines.push(w)}if(!k.length)return a;let o=null;for(const h of k){const w=h.lines.join(" "),m=[...w.matchAll(new RegExp(l,"g"))].map(x=>{const S=x[0],T=Te(S);return{abs:Math.abs(T),isNeg:T<0,signed:T}}).filter(x=>x.abs>0);if(!m.length)continue;const E=w.match(c);let _=(E?w.slice(E.index+E[0].length):w).replace(new RegExp(l,"g")," ").replace(/[^\w\sáéíóúüñÁÉÍÓÚÜÑ\-\/]/g," ").replace(/\s+/g," ").trim();(!_||_.length<2)&&(_="Movimiento Bancario");let u=0,f=0;if(n==="signos"){const x=m[0];x.isNeg?u=x.abs:f=x.abs}else if(n==="dos")m.length>=2&&(u=m[m.length-2].abs),f=m[m.length-1].abs;else if(m.length>=2){const x=m[m.length-1].abs,S=m[m.length-2].abs;o!==null?x-o>=-S*.01?f=S:u=S:f=S,o=x}else m.length===1&&(f=m[0].abs);!u&&!f||a.push({date:h.date,description:_,debit:u,credit:f,ref:""})}return a}async function Ie(t,n,a){var w,m,E;const i=document.getElementById("import-wizard-container");if(!i)return;i.innerHTML=`
    <div class="p-8 text-center" style="color:#6B7280">
      <i class="fas fa-spinner fa-spin text-blue-600 mr-2 text-lg"></i>
      Analizando movimientos y verificando duplicados en el extracto bancario...
    </div>
  `;let r=[];try{const e=t.map(_=>_.date).filter(Boolean).sort();if(e.length>0&&a){const _=e[0],u=e[e.length-1];r=await pb.listAll("bank_movements",{filter:`bank_account_id="${pb.escapeFilterValue(a)}" && date>="${_}" && date<="${u}"`})}}catch(e){console.warn("Error verificando duplicados existentes:",e)}const c=new Set;r.forEach(e=>{const _=(e.date||"").slice(0,10),u=Number(e.debit||0).toFixed(2),f=Number(e.credit||0).toFixed(2),x=_e(e.ref||e.description||"").slice(0,30);c.add(`${_}_${u}_${f}_${x}`)});let l=0;pe=t.map((e,_)=>{const u=(e.date||"").slice(0,10),f=Number(e.debit||0).toFixed(2),x=Number(e.credit||0).toFixed(2),S=_e(e.ref||e.description||"").slice(0,30),T=c.has(`${u}_${f}_${x}_${S}`);return T&&l++,{...e,_id:_,_isDuplicate:T,_skip:T}}),ve=a;const k=n.find(e=>e.id===a),o=k?`${k.bank} — ${k.number}`:a,h=pe.filter(e=>!e._skip).length;i.innerHTML=`
    <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:12px;gap:12px;flex-wrap:wrap">
      <div>
        <p style="font-weight:700;font-size:14px;color:#374151;margin:0 0 2px">Vista previa de importación</p>
        <p style="font-size:12px;color:#6B7280;margin:0">
          Cuenta: <strong>${esc(o)}</strong> &nbsp;·&nbsp; Total en archivo: <strong>${t.length}</strong> movimientos.
        </p>
      </div>
      <div class="flex items-center gap-2">
        ${l>0?`<span class="badge badge-orange font-semibold"><i class="fas fa-copy mr-1"></i>${l} duplicado(s) detectado(s)</span>`:""}
        <span id="imp-count-badge" class="badge badge-blue" style="white-space:nowrap">
          ${h} a importar
        </span>
      </div>
    </div>

    ${l>0?`
    <div class="p-3 mb-3 bg-amber-50 border border-amber-200 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs text-amber-900">
      <div>
        <i class="fas fa-triangle-exclamation text-amber-600 mr-1.5"></i>
        Se detectaron <strong>${l} movimientos duplicados</strong> que ya están registrados en esta cuenta bancaria.
      </div>
      <label class="flex items-center gap-1.5 font-bold cursor-pointer bg-white px-2.5 py-1 rounded-lg border border-amber-300 text-amber-900 shadow-xs shrink-0">
        <input type="checkbox" id="chk-skip-dups" checked style="accent-color:#D97706">
        <span>Omitir duplicados automáticamente</span>
      </label>
    </div>`:""}

    <div style="max-height:320px;overflow-y:auto;border:1px solid #F0F0F0;border-radius:12px">
      <table class="data-table" style="font-size:12px" id="imp-preview-table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Descripción</th>
            <th style="text-align:right">Débito</th>
            <th style="text-align:right">Crédito</th>
            <th>Ref.</th>
            <th style="text-align:center">Estado</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${pe.map(e=>`
            <tr id="imp-row-${e._id}" class="${e._isDuplicate?"bg-amber-50/50":""}" style="${e._isDuplicate?"opacity:0.6":""}">
              <td>${esc(e.date)}</td>
              <td>${esc(e.description)}</td>
              <td style="text-align:right">${e.debit?fmt(e.debit):'<span style="color:#D1D5DB">—</span>'}</td>
              <td style="text-align:right">${e.credit?fmt(e.credit):'<span style="color:#D1D5DB">—</span>'}</td>
              <td>${esc(e.ref||"—")}</td>
              <td style="text-align:center">
                ${e._isDuplicate?'<span class="badge badge-orange text-[10px]"><i class="fas fa-copy mr-1"></i>Ya existe</span>':'<span class="badge badge-green text-[10px]">Nuevo</span>'}
              </td>
              <td>
                <button class="btn btn-outline btn-sm btn-del-row" data-id="${e._id}"
                  style="color:#EF4444;border-color:#FECACA;padding:2px 8px" title="Eliminar fila">
                  <i class="fas fa-times"></i>
                </button>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>

    <div class="mt-4 pt-3 border-t flex items-center justify-between gap-2" style="border-color:#E5E7EB">
      <button class="btn btn-outline" id="btn-imp-back">
        <i class="fas fa-arrow-left mr-1"></i> Volver
      </button>
      <button class="btn btn-primary" id="btn-imp-confirm" ${h===0?'disabled style="opacity:0.5"':""}>
        <i class="fas fa-file-import mr-1"></i> Importar <span id="imp-confirm-count">${h}</span> movimientos
      </button>
    </div>
  `,(w=i.querySelector("#chk-skip-dups"))==null||w.addEventListener("change",e=>{const _=e.target.checked;pe.forEach(T=>{if(T._isDuplicate){T._skip=_;const V=document.getElementById(`imp-row-${T._id}`);V&&(V.style.opacity=_?"0.5":"1")}});const u=pe.filter(T=>!T._skip).length,f=document.getElementById("imp-count-badge"),x=document.getElementById("imp-confirm-count"),S=document.getElementById("btn-imp-confirm");f&&(f.textContent=`${u} a importar`),x&&(x.textContent=String(u)),S&&(S.disabled=u===0,S.style.opacity=u===0?"0.5":"1")}),i.querySelectorAll(".btn-del-row").forEach(e=>{e.addEventListener("click",_=>{const u=Number(_.currentTarget.dataset.id);Xe(u)})}),(m=i.querySelector("#btn-imp-back"))==null||m.addEventListener("click",()=>{pe=[],ve="",Ae(n)}),(E=i.querySelector("#btn-imp-confirm"))==null||E.addEventListener("click",()=>Ye())}function Xe(t){var c;const n=pe.find(l=>l._id===t);n&&(n._skip=!0),(c=document.getElementById(`imp-row-${t}`))==null||c.remove();const a=pe.filter(l=>!l._skip).length,i=document.getElementById("imp-count-badge"),r=document.getElementById("imp-confirm-count");if(i&&(i.textContent=`${a} a importar`),r&&(r.textContent=String(a)),!a){const l=document.getElementById("btn-imp-confirm");l&&(l.disabled=!0,l.style.opacity="0.5")}}async function Ye(){if(!ve)return showToast("Cuenta bancaria no definida","error");const t=pe.filter(c=>!c._skip);if(!t.length)return showToast("No hay movimientos para importar","warning");const n=document.getElementById("btn-imp-confirm");n&&(n.disabled=!0,n.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Importando...');let a=0,i=0;const r=15;for(let c=0;c<t.length;c+=r){const k=t.slice(c,c+r).map(h=>pb.create("bank_movements",{bank_account_id:ve,date:h.date,description:h.description,debit:h.debit||0,credit:h.credit||0,balance:0,ref:h.ref||"",reconciled:!1}));(await Promise.allSettled(k)).forEach(h=>{h.status==="fulfilled"?a++:i++})}closeModal(),pe=[],ve="",i>0?showToast(`Importados ${a} movimientos correctamente. ${i} fallaron al guardar.`,"warning"):showToast(`${a} movimientos importados correctamente`,"success"),window.reloadTab?window.reloadTab("conciliacion"):he()}let ge=null;async function We(){var t,n;if(ge)return ge;try{const a=await((n=(t=window.API)==null?void 0:t.getSetting)==null?void 0:n.call(t,"bank_recon_config"));if(a)return ge=typeof a=="string"?JSON.parse(a):a,ge}catch{}try{const a=localStorage.getItem("gravy_bank_recon_mappings_v1");if(a)return ge=JSON.parse(a),ge}catch{}return ge={gmf:"511505",comision:"511515",iva_comision:"240801",retencion:"135515",cuota_manejo:"511515",interes:"421005",general:"511595",default_tx_type_id:"",default_third_party_id:""},ge}async function st(t){var n;ge={...t};try{localStorage.setItem("gravy_bank_recon_mappings_v1",JSON.stringify(t))}catch{}try{(n=window.API)!=null&&n.setSetting&&await window.API.setSetting("bank_recon_config",JSON.stringify(t))}catch(a){console.warn("No se pudo persistir en settings de base de datos, usando localStorage:",a)}}async function Je(t){var k;const n=await We();let a=[],i=[];try{[a,i]=await Promise.all([pb.listAll("transaction_types",{filter:"active=true",sort:"name"}),pb.listAll("third_parties",{filter:"active=true",sort:"name"})])}catch{}const r=["NB","NC","AJ","CE","RC"],c=a.filter(o=>r.includes((o.code||"").toUpperCase())),l=a.filter(o=>!r.includes((o.code||"").toUpperCase()));openModal('<i class="fas fa-gear mr-2 text-blue-600"></i> Parametrización Contable de Conciliación y Ajustes Bancarios',`
    <div class="mb-4 bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800">
      <i class="fas fa-info-circle mr-1"></i>
      Configura el <strong>Tipo de Comprobante</strong>, el <strong>Tercero/Banco por Defecto</strong> y las <strong>Cuentas PUC</strong> automáticas que utilizará el motor de Notas de Ajuste y Reconocimiento Inteligente. Esta parametrización centralizada agiliza la conciliación mensual.
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3 text-xs">
      <div class="form-group mb-0 border p-3 rounded-xl bg-gray-50 border-blue-100">
        <label class="font-bold text-gray-800 block mb-1">
          <i class="fas fa-file-lines text-blue-600 mr-1"></i> Tipo de Comprobante por Defecto
        </label>
        <p class="text-gray-500 mb-2">Comprobante asignado para notas de ajuste y causaciones bancarias (Recomendado: NB o NC).</p>
        <select id="cfg-map-tx-type" class="form-input w-full font-medium">
          <option value="">-- Usar detección automática (NB / NC) --</option>
          ${c.length?`<optgroup label="Sugeridos para Bancos">${c.map(o=>`<option value="${esc(o.id)}" ${o.id===n.default_tx_type_id?"selected":""}>${esc(o.code)} - ${esc(o.name)}</option>`).join("")}</optgroup>`:""}
          ${l.length?`<optgroup label="Otros Comprobantes">${l.map(o=>`<option value="${esc(o.id)}" ${o.id===n.default_tx_type_id?"selected":""}>${esc(o.code)} - ${esc(o.name)}</option>`).join("")}</optgroup>`:""}
        </select>
      </div>

      <div class="form-group mb-0 border p-3 rounded-xl bg-gray-50 border-blue-100">
        <label class="font-bold text-gray-800 block mb-1">
          <i class="fas fa-building text-blue-600 mr-1"></i> Tercero / Banco por Defecto
        </label>
        <p class="text-gray-500 mb-2">Tercero (NIT) predeterminado para las líneas de ajuste y contrapartidas.</p>
        <select id="cfg-map-third-party" class="form-input w-full font-medium">
          <option value="">-- Seleccionar Tercero por Defecto --</option>
          ${i.map(o=>`<option value="${esc(o.id)}" ${o.id===n.default_third_party_id?"selected":""}>${esc(o.document_number||"")} - ${esc(o.name)}</option>`).join("")}
        </select>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
      <div class="form-group mb-0 border p-3 rounded-xl bg-gray-50">
        <label class="font-bold text-gray-800 block mb-1 flex items-center gap-2">
          <span class="badge badge-red">4x1000 / GMF</span>
          <span>Gravamen Financiero</span>
        </label>
        <p class="text-gray-500 mb-2">Para descripciones como "4X1000", "GMF", "GRAVAMEN".</p>
        <select id="cfg-map-gmf" class="form-input w-full font-medium">
          <option value="">-- Seleccionar Cuenta PUC --</option>
          ${t.map(o=>`<option value="${esc(o.id)}" ${o.id===n.gmf||o.code===n.gmf?"selected":""}>${esc(o.code)} - ${esc(o.name)}</option>`).join("")}
        </select>
      </div>

      <div class="form-group mb-0 border p-3 rounded-xl bg-gray-50">
        <label class="font-bold text-gray-800 block mb-1 flex items-center gap-2">
          <span class="badge badge-blue">Comisiones / PSE</span>
          <span>Comisiones Bancarias</span>
        </label>
        <p class="text-gray-500 mb-2">Para transferencias, comisiones de datáfono, PSE y transaccionales.</p>
        <select id="cfg-map-comision" class="form-input w-full font-medium">
          <option value="">-- Seleccionar Cuenta PUC --</option>
          ${t.map(o=>`<option value="${esc(o.id)}" ${o.id===n.comision||o.code===n.comision?"selected":""}>${esc(o.code)} - ${esc(o.name)}</option>`).join("")}
        </select>
      </div>

      <div class="form-group mb-0 border p-3 rounded-xl bg-gray-50">
        <label class="font-bold text-gray-800 block mb-1 flex items-center gap-2">
          <span class="badge badge-purple">IVA Comisión</span>
          <span>IVA de Gastos Bancarios</span>
        </label>
        <p class="text-gray-500 mb-2">Para cobros de IVA discriminados en extracto.</p>
        <select id="cfg-map-iva" class="form-input w-full font-medium">
          <option value="">-- Seleccionar Cuenta PUC --</option>
          ${t.map(o=>`<option value="${esc(o.id)}" ${o.id===n.iva_comision||o.code===n.iva_comision?"selected":""}>${esc(o.code)} - ${esc(o.name)}</option>`).join("")}
        </select>
      </div>

      <div class="form-group mb-0 border p-3 rounded-xl bg-gray-50">
        <label class="font-bold text-gray-800 block mb-1 flex items-center gap-2">
          <span class="badge badge-orange">Cuota de Manejo</span>
          <span>Cuotas y Portafolios</span>
        </label>
        <p class="text-gray-500 mb-2">Para cobros periódicos de administración de cuenta o tarjetas.</p>
        <select id="cfg-map-cuota" class="form-input w-full font-medium">
          <option value="">-- Seleccionar Cuenta PUC --</option>
          ${t.map(o=>`<option value="${esc(o.id)}" ${o.id===n.cuota_manejo||o.code===n.cuota_manejo?"selected":""}>${esc(o.code)} - ${esc(o.name)}</option>`).join("")}
        </select>
      </div>

      <div class="form-group mb-0 border p-3 rounded-xl bg-gray-50">
        <label class="font-bold text-gray-800 block mb-1 flex items-center gap-2">
          <span class="badge badge-green">Intereses / Rendimientos</span>
          <span>Abonos Financieros</span>
        </label>
        <p class="text-gray-500 mb-2">Para notas de crédito por rendimientos y abonos de interés.</p>
        <select id="cfg-map-interes" class="form-input w-full font-medium">
          <option value="">-- Seleccionar Cuenta PUC --</option>
          ${t.map(o=>`<option value="${esc(o.id)}" ${o.id===n.interes||o.code===n.interes?"selected":""}>${esc(o.code)} - ${esc(o.name)}</option>`).join("")}
        </select>
      </div>

      <div class="form-group mb-0 border p-3 rounded-xl bg-gray-50">
        <label class="font-bold text-gray-800 block mb-1 flex items-center gap-2">
          <span class="badge badge-gray">Gastos Generales</span>
          <span>Otros Egresos Bancarios</span>
        </label>
        <p class="text-gray-500 mb-2">Para cualquier otro egreso bancario pendiente no clasificado.</p>
        <select id="cfg-map-general" class="form-input w-full font-medium">
          <option value="">-- Seleccionar Cuenta PUC --</option>
          ${t.map(o=>`<option value="${esc(o.id)}" ${o.id===n.general||o.code===n.general?"selected":""}>${esc(o.code)} - ${esc(o.name)}</option>`).join("")}
        </select>
      </div>
    </div>
    `,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-recon-cfg">
      <i class="fas fa-save mr-1"></i> Guardar Parametrización
    </button>
    `,!0),(k=$("#btn-save-recon-cfg"))==null||k.addEventListener("click",async()=>{const o=$("#btn-save-recon-cfg");o&&(o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Guardando...');const h={gmf:getSelectVal("cfg-map-gmf")||"511505",comision:getSelectVal("cfg-map-comision")||"511515",iva_comision:getSelectVal("cfg-map-iva")||"240801",cuota_manejo:getSelectVal("cfg-map-cuota")||"511515",retencion:n.retencion||"135515",interes:getSelectVal("cfg-map-interes")||"421005",general:getSelectVal("cfg-map-general")||"511595",default_tx_type_id:getSelectVal("cfg-map-tx-type")||"",default_third_party_id:getSelectVal("cfg-map-third-party")||""};await st(h),closeModal(),showToast("Parametrización contable de conciliación guardada exitosamente","success")})}async function Ke(t,n,a,i){var S,T,V,F,L,N,M,X;if(!t)return showToast("Selecciona una cuenta bancaria","warning");const r=n.filter(d=>d.bank_account_id===t.id&&!d.reconciled);if(!r.length)return showToast("No hay movimientos pendientes en el extracto bancario para causar.","info");const c=await We();let l=[],k=[];try{[l,k]=await Promise.all([pb.listAll("transaction_types",{filter:"active=true",sort:"name"}),pb.listAll("third_parties",{filter:"active=true",sort:"name"})])}catch{}let o=t.third_party_id||c.default_third_party_id||"";if(!o&&t.bank){const d=t.bank.trim().toLowerCase(),y=k.find(j=>(j.name||"").toLowerCase().includes(d));y&&(o=y.id)}const h=r.map(d=>{const y=(d.description||"").toUpperCase();let j=c.general||"511595",O="Gasto General",D="badge-gray";y.includes("4X1000")||y.includes("GMF")||y.includes("IMPTO GOBIERNO")||y.includes("GRAVAMEN")?(j=c.gmf||"511505",O="4x1000 / GMF",D="badge-red"):y.includes("IVA")||y.includes("IMPUESTO DE LAS VENTAS")||y.includes("IVA COMISION")?(j=c.iva_comision||c.general||"240801",O="IVA Bancario",D="badge-purple"):y.includes("CUOTA")||y.includes("MANEJO")||y.includes("PORTAFOLIO")||y.includes("MENSUALIDAD")?(j=c.cuota_manejo||c.comision||"511515",O="Cuota de Manejo",D="badge-orange"):y.includes("RETE")||y.includes("RETENCION")||y.includes("RTE FTE")?(j=c.retencion||c.general||"135515",O="Retención",D="badge-orange"):y.includes("COMISION")||y.includes("SERVICIO")||y.includes("PSE")||y.includes("CORRESPONSAL")||y.includes("DATAFONO")?(j=c.comision||"511515",O="Comisión / Servicio",D="badge-blue"):(y.includes("INTERES")||y.includes("ABONO INTERES")||y.includes("RENDIMIENTO"))&&(j=c.interes||"421005",O="Interés / Rendimiento",D="badge-green");let P=a.find(H=>H.id===j||(H.code||"").trim()===String(j).trim());return P||(P=a.find(H=>(H.code||"").trim().startsWith(String(j).trim().slice(0,4)))),{mov:d,selectedAccountId:P?P.id:"",category:O,catClass:D,checked:!0}}),w=["NB","NC","AJ","CE","RC"],m=l.filter(d=>w.includes((d.code||"").toUpperCase())),E=l.filter(d=>!w.includes((d.code||"").toUpperCase()));let e=t.default_tx_type_id||c.default_tx_type_id||"";if(!e){const d=l.find(y=>y.code==="NB")||l.find(y=>y.code==="NC")||l.find(y=>y.code==="AJ")||l[0];d&&(e=d.id)}openModal('<i class="fas fa-file-invoice-dollar mr-2 text-emerald-600"></i> Generar Nota de Ajuste Bancario',`
    <div class="mb-3 bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-800">
      <i class="fas fa-lightbulb mr-1"></i>
      Se detectaron <strong>${h.length}</strong> movimientos pendientes en el extracto bancario de <strong>${esc(t.bank)} (${esc(t.number)})</strong>.
      Decide el destino contable (crear un comprobante nuevo o vincular a uno existente) y verifica las cuentas PUC antes de causar.
    </div>

    <!-- Pestañas de Modo de Destino: Nuevo vs Vincular Existente -->
    <div class="flex gap-2 mb-3 border-b pb-2">
      <button type="button" id="tab-adj-new" class="px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-600 text-white transition-colors">
        <i class="fas fa-plus-circle mr-1"></i> 1. Generar Nuevo Comprobante
      </button>
      <button type="button" id="tab-adj-link" class="px-3 py-1.5 text-xs font-bold rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
        <i class="fas fa-link mr-1"></i> 2. Vincular a Comprobante Existente
      </button>
    </div>

    <!-- PANEL 1: NUEVO COMPROBANTE -->
    <div id="panel-adj-new">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3 text-xs">
        <div class="form-group mb-0">
          <label class="font-bold text-gray-700 block mb-1">Tipo de Comprobante <span class="text-red-500">*</span></label>
          <select id="adj-tx-type" class="form-input w-full font-medium">
            ${m.length?`<optgroup label="Sugeridos para Bancos">${m.map(d=>`<option value="${esc(d.id)}" ${d.id===e?"selected":""}>${esc(d.code)} - ${esc(d.name)}</option>`).join("")}</optgroup>`:""}
            ${E.length?`<optgroup label="Otros">${E.map(d=>`<option value="${esc(d.id)}" ${d.id===e?"selected":""}>${esc(d.code)} - ${esc(d.name)}</option>`).join("")}</optgroup>`:""}
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="font-bold text-gray-700 block mb-1">Tercero / Banco (NIT) <span class="text-red-500">*</span></label>
          <select id="adj-third-party" class="form-input w-full font-medium">
            <option value="">-- Seleccionar Tercero / NIT --</option>
            ${k.map(d=>`<option value="${esc(d.id)}" ${d.id===o?"selected":""}>${esc(d.document_number||"")} - ${esc(d.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="font-bold text-gray-700 block mb-1">Fecha del Comprobante <span class="text-red-500">*</span></label>
          <input id="adj-tx-date" type="date" class="form-input w-full" value="${todayStr()}">
        </div>
        <div class="form-group mb-0">
          <label class="font-bold text-gray-700 block mb-1">Concepto General <span class="text-red-500">*</span></label>
          <input id="adj-tx-desc" class="form-input w-full" value="Ajuste y Notas Bancarias ${esc(t.bank)} - ${esc(todayStr().slice(0,7))}">
        </div>
      </div>

      <!-- Opción de Unificación y Resumen Contable -->
      <div class="mb-3 bg-blue-50/70 border border-blue-200 rounded-xl p-3 text-xs flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <input type="checkbox" id="adj-unify-toggle" checked class="w-4 h-4 text-blue-600 rounded cursor-pointer accent-blue-600">
          <div>
            <label for="adj-unify-toggle" class="font-bold text-blue-900 cursor-pointer">
              <i class="fas fa-layer-group text-blue-600 mr-1"></i> Unificar y resumir partidas por cuenta contable PUC (Recomendado)
            </label>
            <p class="text-blue-700 text-[11px] mb-0">Consolida por cuenta PUC y cierra cada rubro con su propia contrapartida bancaria. Desmarcar para cierre individual 1:1.</p>
          </div>
        </div>
        <span id="adj-unify-badge" class="badge badge-blue text-[11px] font-semibold"><i class="fas fa-check mr-1"></i>Resumen Activo</span>
      </div>

      <!-- Vista previa del Asiento Contable Resultante -->
      <div id="adj-unified-preview-container" class="mb-3 border border-blue-200 rounded-xl p-3 bg-white shadow-xs">
        <h5 class="font-bold text-xs text-blue-900 mb-2 flex items-center justify-between">
          <span><i class="fas fa-list-check text-blue-600 mr-1.5"></i> Vista Previa del Asiento Contable Resultante</span>
          <span id="adj-unified-count-tag" class="text-[11px] text-blue-700 font-normal"></span>
        </h5>
        <div style="max-height:140px; overflow-y:auto;">
          <table class="data-table w-full text-xs" id="adj-unified-table">
            <thead class="bg-blue-50/80 sticky top-0">
              <tr>
                <th>Cuenta Contable PUC</th>
                <th>Tercero Responsable</th>
                <th>Concepto / Resumen</th>
                <th class="text-center">Movs</th>
                <th class="text-right">Débito ($)</th>
                <th class="text-right">Crédito ($)</th>
              </tr>
            </thead>
            <tbody id="adj-unified-tbody">
              <!-- Se llena dinámicamente -->
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- PANEL 2: VINCULAR A COMPROBANTE EXISTENTE -->
    <div id="panel-adj-link" style="display:none;" class="mb-3 p-3 bg-amber-50/70 border border-amber-200 rounded-xl text-xs">
      <div class="mb-2 text-amber-900">
        <i class="fas fa-magnifying-glass text-amber-600 mr-1"></i>
        <strong>Vincular a un comprobante contable ya registrado en el sistema:</strong>
        Usa esta opción si el comprobante (ej: Egreso, Recibo o Nota) ya fue creado previamente y solo deseas conciliar sus líneas con el extracto.
      </div>
      <div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-end mb-3">
        <div class="md:col-span-8 form-group mb-0">
          <label class="font-bold text-gray-700 block mb-1">Buscar Comprobante Existente</label>
          <input id="adj-link-search" class="form-input w-full" placeholder="Buscar por número (ej: NB-00000008, NC-123) o descripción...">
        </div>
        <div class="md:col-span-4 mb-0">
          <button type="button" class="btn btn-secondary w-full" id="btn-adj-link-find" style="height:38px;">
            <i class="fas fa-search mr-1"></i> Buscar Comprobante
          </button>
        </div>
      </div>
      <div id="adj-link-results" style="max-height:140px; overflow-y:auto;" class="bg-white border rounded-lg p-2">
        <p class="text-gray-400 text-center py-3">Ingresa un término para buscar transacciones existentes.</p>
      </div>
      <input type="hidden" id="adj-linked-tx-id" value="">
    </div>

    <!-- Tabla interactiva de selección y asignación de rubros -->
    <div style="max-height:240px; overflow-y:auto;" class="border rounded-xl mb-3">
      <table class="data-table w-full text-xs" id="adj-items-table">
        <thead class="sticky top-0 bg-gray-100 z-10">
          <tr>
            <th style="width:30px"><input type="checkbox" id="adj-check-all" checked></th>
            <th>Fecha</th>
            <th>Descripción Extracto</th>
            <th class="text-right">Monto ($)</th>
            <th>Categoría Sugerida</th>
            <th>Cuenta Contable PUC <span class="text-red-500">*</span></th>
          </tr>
        </thead>
        <tbody>
          ${h.map((d,y)=>{const j=d.mov,O=j.debit>0?-j.debit:j.credit,D=j.debit>0;return`
              <tr id="adj-row-${esc(j.id)}">
                <td><input type="checkbox" class="adj-item-check" data-idx="${y}" ${d.checked?"checked":""}></td>
                <td class="whitespace-nowrap font-medium">${esc((j.date||"").slice(0,10))}</td>
                <td title="${esc(j.description)}"><div class="truncate max-w-[220px]">${esc(j.description)}</div></td>
                <td class="text-right font-bold ${D?"text-red-600":"text-emerald-600"}">${fmt(O)}</td>
                <td><span class="badge ${d.catClass}">${esc(d.category)}</span></td>
                <td>
                  <select class="form-input w-full text-xs adj-acc-select" data-idx="${y}" style="padding:2px 4px; height:28px;">
                    <option value="">-- Seleccionar Cuenta Contable --</option>
                    ${a.map(P=>`<option value="${esc(P.id)}" ${P.id===d.selectedAccountId?"selected":""}>${esc(P.code)} - ${esc(P.name)}</option>`).join("")}
                  </select>
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    </div>

    <!-- Resumen de totales de la Nota -->
    <div class="bg-gray-50 border rounded-xl p-3 text-xs flex flex-wrap justify-between items-center gap-2">
      <div>
        <span class="font-bold text-gray-700">Ítems seleccionados: </span>
        <span id="adj-selected-count" class="font-bold text-blue-600">${h.length}</span> de ${h.length}
      </div>
      <div class="flex gap-4">
        <div><span class="text-gray-500">Gastos/GMF: </span><strong class="text-red-600" id="adj-total-exp">$0</strong></div>
        <div><span class="text-gray-500">Ingresos/Intereses: </span><strong class="text-emerald-600" id="adj-total-inc">$0</strong></div>
        <div><span class="text-gray-500">Neto Banco: </span><strong class="text-blue-700" id="adj-total-net">$0</strong></div>
      </div>
    </div>
    `,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-save-adj-note">
      <i class="fas fa-file-invoice-dollar mr-1"></i> Causar y Conciliar Nota de Ajuste
    </button>
    `,!0);let _="new";(S=$("#tab-adj-new"))==null||S.addEventListener("click",()=>{_="new",$("#tab-adj-new").className="px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-600 text-white transition-colors",$("#tab-adj-link").className="px-3 py-1.5 text-xs font-bold rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors",$("#panel-adj-new").style.display="",$("#panel-adj-link").style.display="none";const d=$("#btn-save-adj-note");d&&(d.innerHTML='<i class="fas fa-file-invoice-dollar mr-1"></i> Causar y Conciliar Nota de Ajuste'),f()}),(T=$("#tab-adj-link"))==null||T.addEventListener("click",()=>{_="link",$("#tab-adj-link").className="px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-600 text-white transition-colors",$("#tab-adj-new").className="px-3 py-1.5 text-xs font-bold rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors",$("#panel-adj-new").style.display="none",$("#panel-adj-link").style.display="";const d=$("#btn-save-adj-note");d&&(d.innerHTML='<i class="fas fa-link mr-1"></i> Vincular y Conciliar a Comprobante Existente')});const u=async()=>{const d=getInputVal("adj-link-search").trim(),y=$("#adj-link-results");if(y){y.innerHTML='<div class="text-center py-3 text-gray-400"><i class="fas fa-spinner fa-spin mr-1"></i> Buscando comprobantes...</div>';try{const j=['status != "voided"'];d&&j.push(`(number ~ "${pb.escapeFilterValue(d)}" || description ~ "${pb.escapeFilterValue(d)}")`);const O=await pb.listAll("transactions",{filter:j.join(" && "),sort:"-date",expand:"tx_type_id,third_party_id"});if(!O.length){y.innerHTML=`<div class="text-center py-3 text-gray-500">No se encontraron comprobantes con el criterio "${esc(d)}".</div>`;return}y.innerHTML=`
        <table class="data-table w-full text-xs">
          <thead>
            <tr>
              <th style="width:25px"></th>
              <th>Fecha</th>
              <th>Tipo / Número</th>
              <th>Tercero</th>
              <th>Descripción</th>
            </tr>
          </thead>
          <tbody>
            ${O.slice(0,20).map(D=>{var Q,R,U,G;const P=((R=(Q=D.expand)==null?void 0:Q.tx_type_id)==null?void 0:R.code)||"",H=((G=(U=D.expand)==null?void 0:U.third_party_id)==null?void 0:G.name)||"";return`
                <tr class="cursor-pointer hover:bg-blue-50" onclick="window._selectAdjLinkedTx('${esc(D.id)}', '${esc(D.number)}')">
                  <td><input type="radio" name="radio-linked-tx" value="${esc(D.id)}" id="radio-tx-${esc(D.id)}"></td>
                  <td class="whitespace-nowrap font-medium">${esc((D.date||"").slice(0,10))}</td>
                  <td class="font-bold text-blue-700">${esc(P)} ${esc(D.number)}</td>
                  <td title="${esc(H)}"><div class="truncate max-w-[150px]">${esc(H)}</div></td>
                  <td title="${esc(D.description)}"><div class="truncate max-w-[200px]">${esc(D.description)}</div></td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      `}catch(j){y.innerHTML=`<div class="text-center py-2 text-red-500">Error en búsqueda: ${esc(j.message)}</div>`}}};window._selectAdjLinkedTx=(d,y)=>{setInputVal("adj-linked-tx-id",d);const j=$(`#radio-tx-${d}`);j&&(j.checked=!0),showToast(`Comprobante ${y} seleccionado para vinculación`,"info")},(V=$("#btn-adj-link-find"))==null||V.addEventListener("click",u),(F=$("#adj-link-search"))==null||F.addEventListener("keydown",d=>{d.key==="Enter"&&u()});const f=()=>{var b;const d=((b=document.getElementById("adj-unify-toggle"))==null?void 0:b.checked)??!0,y=$("#adj-unify-badge"),j=$("#adj-unified-preview-container"),O=getSelectVal("adj-third-party"),D=k.find(g=>g.id===O),P=D?`${D.document_number||""} - ${D.name}`:"Tercero Banco";y&&(y.className=d?"badge badge-blue text-[11px] font-semibold":"badge badge-gray text-[11px] font-semibold",y.innerHTML=d?'<i class="fas fa-check mr-1"></i>Resumen Activo':'<i class="fas fa-bars mr-1"></i>Detalle Completo');const H=[];h.forEach((g,s)=>{const C=document.querySelector(`.adj-item-check[data-idx="${s}"]`),p=document.querySelector(`.adj-acc-select[data-idx="${s}"]`);if(C&&C.checked){const v=p?p.value:g.selectedAccountId;H.push({it:g,accId:v})}}),j&&(j.style.display="");const Q=a.find(g=>g.id===t.account_id),R=Q?Q.code:"1110",U=Q?Q.name:`Banco ${t.bank}`;let G="",ne=0;if(d){const g=new Map;H.forEach(({it:s,accId:C})=>{const p=a.find(z=>z.id===C||(z.code||"").trim()===String(C).trim()),v=C||"sin_cuenta";g.has(v)||g.set(v,{accountId:C,accountObj:p,category:s.category||"Ajuste Bancario",debitCount:0,creditCount:0,debit:0,credit:0});const B=g.get(v);s.mov.debit>0?(B.debit+=s.mov.debit,B.debitCount++):s.mov.credit>0&&(B.credit+=s.mov.credit,B.creditCount++)}),g.forEach(s=>{const C=s.accountObj?s.accountObj.code:"---",p=s.accountObj?s.accountObj.name:"Sin cuenta asignada";s.debit>0&&(ne+=2,G+=`
            <tr>
              <td class="font-bold text-blue-900 whitespace-nowrap">${esc(C)} - ${esc(p)}</td>
              <td class="text-gray-700 whitespace-nowrap max-w-[140px] truncate" title="${esc(P)}">${esc(P)}</td>
              <td>Ajuste ${esc(s.category)} (${s.debitCount} mov${s.debitCount>1?"s":""})</td>
              <td class="text-center font-semibold text-gray-700">${s.debitCount}</td>
              <td class="text-right font-bold text-red-600">${fmt(s.debit)}</td>
              <td class="text-right font-bold text-gray-400">$0</td>
            </tr>
            <tr class="bg-blue-50/50 font-semibold border-b border-blue-100">
              <td class="text-blue-900 whitespace-nowrap">${esc(R)} - ${esc(U)}</td>
              <td class="text-gray-700 whitespace-nowrap max-w-[140px] truncate" title="${esc(P)}">${esc(P)}</td>
              <td class="text-blue-800">Contrapartida Banco — ${esc(s.category)} (${s.debitCount} mov${s.debitCount>1?"s":""})</td>
              <td class="text-center text-blue-800">${s.debitCount}</td>
              <td class="text-right text-gray-400">$0</td>
              <td class="text-right text-red-600">${fmt(s.debit)}</td>
            </tr>
          `),s.credit>0&&(ne+=2,G+=`
            <tr>
              <td class="font-bold text-blue-900 whitespace-nowrap">${esc(C)} - ${esc(p)}</td>
              <td class="text-gray-700 whitespace-nowrap max-w-[140px] truncate" title="${esc(P)}">${esc(P)}</td>
              <td>Ajuste ${esc(s.category)} (${s.creditCount} mov${s.creditCount>1?"s":""})</td>
              <td class="text-center font-semibold text-gray-700">${s.creditCount}</td>
              <td class="text-right font-bold text-gray-400">$0</td>
              <td class="text-right font-bold text-emerald-600">${fmt(s.credit)}</td>
            </tr>
            <tr class="bg-blue-50/50 font-semibold border-b border-blue-100">
              <td class="text-blue-900 whitespace-nowrap">${esc(R)} - ${esc(U)}</td>
              <td class="text-gray-700 whitespace-nowrap max-w-[140px] truncate" title="${esc(P)}">${esc(P)}</td>
              <td class="text-blue-800">Contrapartida Banco — ${esc(s.category)} (${s.creditCount} mov${s.creditCount>1?"s":""})</td>
              <td class="text-center text-blue-800">${s.creditCount}</td>
              <td class="text-right text-emerald-600">${fmt(s.credit)}</td>
              <td class="text-right text-gray-400">$0</td>
            </tr>
          `)})}else H.forEach(({it:g,accId:s})=>{const C=g.mov,p=a.find(z=>z.id===s||(z.code||"").trim()===String(s).trim()),v=p?p.code:"---",B=p?p.name:"Sin cuenta asignada";C.debit>0?(ne+=2,G+=`
            <tr>
              <td class="font-bold text-blue-900 whitespace-nowrap">${esc(v)} - ${esc(B)}</td>
              <td class="text-gray-700 whitespace-nowrap max-w-[140px] truncate" title="${esc(P)}">${esc(P)}</td>
              <td class="truncate max-w-[180px]" title="${esc(C.description)}">${esc(C.description)}</td>
              <td class="text-center font-semibold text-gray-700">1</td>
              <td class="text-right font-bold text-red-600">${fmt(C.debit)}</td>
              <td class="text-right font-bold text-gray-400">$0</td>
            </tr>
            <tr class="bg-blue-50/50 font-semibold border-b border-blue-100">
              <td class="text-blue-900 whitespace-nowrap">${esc(R)} - ${esc(U)}</td>
              <td class="text-gray-700 whitespace-nowrap max-w-[140px] truncate" title="${esc(P)}">${esc(P)}</td>
              <td class="text-blue-800 truncate max-w-[180px]" title="${esc(C.description)}">Cierre 1:1 Banco — ${esc(C.description)}</td>
              <td class="text-center text-blue-800">1</td>
              <td class="text-right text-gray-400">$0</td>
              <td class="text-right text-red-600">${fmt(C.debit)}</td>
            </tr>
          `):C.credit>0&&(ne+=2,G+=`
            <tr>
              <td class="font-bold text-blue-900 whitespace-nowrap">${esc(v)} - ${esc(B)}</td>
              <td class="text-gray-700 whitespace-nowrap max-w-[140px] truncate" title="${esc(P)}">${esc(P)}</td>
              <td class="truncate max-w-[180px]" title="${esc(C.description)}">${esc(C.description)}</td>
              <td class="text-center font-semibold text-gray-700">1</td>
              <td class="text-right font-bold text-gray-400">$0</td>
              <td class="text-right font-bold text-emerald-600">${fmt(C.credit)}</td>
            </tr>
            <tr class="bg-blue-50/50 font-semibold border-b border-blue-100">
              <td class="text-blue-900 whitespace-nowrap">${esc(R)} - ${esc(U)}</td>
              <td class="text-gray-700 whitespace-nowrap max-w-[140px] truncate" title="${esc(P)}">${esc(P)}</td>
              <td class="text-blue-800 truncate max-w-[180px]" title="${esc(C.description)}">Cierre 1:1 Banco — ${esc(C.description)}</td>
              <td class="text-center text-blue-800">1</td>
              <td class="text-right text-emerald-600">${fmt(C.credit)}</td>
              <td class="text-right text-gray-400">$0</td>
            </tr>
          `)});const A=$("#adj-unified-tbody");A&&(A.innerHTML=G||'<tr><td colspan="6" class="text-center py-3 text-gray-400">Selecciona ítems para ver el resumen del asiento contable.</td></tr>');const I=$("#adj-unified-count-tag");I&&(I.innerHTML=`Asiento resultante: <strong class="text-blue-900 font-bold">${ne} líneas (${ne/2} cierre${ne/2===1?"":"s"} contra banco)</strong>.`)},x=()=>{let d=0,y=0,j=0;h.forEach((U,G)=>{const ne=document.querySelector(`.adj-item-check[data-idx="${G}"]`);ne&&ne.checked&&(d++,U.mov.debit>0&&(y+=U.mov.debit),U.mov.credit>0&&(j+=U.mov.credit))});const O=j-y,D=$("#adj-selected-count"),P=$("#adj-total-exp"),H=$("#adj-total-inc"),Q=$("#adj-total-net"),R=$("#btn-save-adj-note");D&&(D.textContent=String(d)),P&&(P.textContent=fmt(y)),H&&(H.textContent=fmt(j)),Q&&(Q.textContent=fmt(O)),R&&(R.disabled=d===0),f()};$$("#adj-items-table .adj-item-check").forEach(d=>d.addEventListener("change",x)),(L=$("#adj-check-all"))==null||L.addEventListener("change",d=>{const y=!!d.target.checked;$$("#adj-items-table .adj-item-check").forEach(j=>{j.checked=y}),x()}),$$("#adj-items-table .adj-acc-select").forEach(d=>{d.addEventListener("change",y=>{const j=+y.target.dataset.idx;h[j].selectedAccountId=y.target.value,x()})}),(N=$("#adj-unify-toggle"))==null||N.addEventListener("change",x),(M=$("#adj-third-party"))==null||M.addEventListener("change",f),x(),(X=$("#btn-save-adj-note"))==null||X.addEventListener("click",async()=>{var j;const d=[];for(let O=0;O<h.length;O++){const D=document.querySelector(`.adj-item-check[data-idx="${O}"]`),P=document.querySelector(`.adj-acc-select[data-idx="${O}"]`);if(D&&D.checked){const H=P?P.value:h[O].selectedAccountId;if(!H)return showToast(`Asigna una cuenta contable para el movimiento "${h[O].mov.description.slice(0,30)}"`,"warning");d.push({...h[O],selectedAccountId:H})}}if(!d.length)return showToast("Selecciona al menos un movimiento para ajustar","warning");const y=$("#btn-save-adj-note");y&&(y.disabled=!0,y.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Procesando...');try{if(_==="link"){const C=getInputVal("adj-linked-tx-id").trim();if(!C)return y&&(y.disabled=!1,y.innerHTML='<i class="fas fa-link mr-1"></i> Vincular y Conciliar a Comprobante Existente'),showToast("Selecciona el comprobante existente de la lista para vincular","warning");const p=pb.escapeFilterValue(C),v=await pb.listAll("tx_lines",{filter:`tx_id="${p}"`}),B=v.find(q=>q.account_id===t.account_id)||v[0];let z=0;if(B){const q=d.map(J=>J.mov.id),W=15;for(let J=0;J<q.length;J+=W){const ee=q.slice(J,J+W);await Promise.all(ee.map(async ae=>{try{await pb.update("bank_movements",ae,{reconciled:!0,tx_line_id:B.id}),z++}catch{}}))}}closeModal(),showToast(`Se vincularon y conciliaron ${z} movimientos al comprobante seleccionado.`,"success"),i?i():window.reloadTab?window.reloadTab("conciliacion"):he();return}const O=getSelectVal("adj-tx-type"),D=getSelectVal("adj-third-party"),P=getInputVal("adj-tx-date"),H=getInputVal("adj-tx-desc").trim(),Q=((j=document.getElementById("adj-unify-toggle"))==null?void 0:j.checked)??!0;if(!O||!P||!H)return y&&(y.disabled=!1,y.innerHTML='<i class="fas fa-file-invoice-dollar mr-1"></i> Causar y Conciliar Nota de Ajuste'),showToast("Completa el tipo, fecha y concepto del comprobante","warning");if(!D)return y&&(y.disabled=!1,y.innerHTML='<i class="fas fa-file-invoice-dollar mr-1"></i> Causar y Conciliar Nota de Ajuste'),showToast("Selecciona el Tercero / Banco responsable para el comprobante","warning");const R=[],U=[];let G=1;if(Q){const C=new Map;d.forEach(p=>{const v=p.selectedAccountId;C.has(v)||C.set(v,{accountId:v,category:p.category||"Ajuste Bancario",count:0,debit:0,credit:0,debitMovIds:[],creditMovIds:[]});const B=C.get(v);B.count++,p.mov.debit>0?(B.debit+=p.mov.debit,B.debitMovIds.push(p.mov.id)):p.mov.credit>0&&(B.credit+=p.mov.credit,B.creditMovIds.push(p.mov.id))}),C.forEach(p=>{if(p.debit>0){const v=G++,B=G++;R.push({account_id:p.accountId,third_party_id:D,debit:p.debit,credit:0,description:`Ajuste ${p.category} (${p.debitMovIds.length} movimientos extracto)`,line_order:v}),R.push({account_id:t.account_id,third_party_id:D,debit:0,credit:p.debit,description:`Banco - Ajuste ${p.category} (${p.debitMovIds.length} movs)`,line_order:B}),U.push({lineOrder:B,movIds:p.debitMovIds})}if(p.credit>0){const v=G++,B=G++;R.push({account_id:p.accountId,third_party_id:D,debit:0,credit:p.credit,description:`Ajuste ${p.category} (${p.creditMovIds.length} movimientos extracto)`,line_order:v}),R.push({account_id:t.account_id,third_party_id:D,debit:p.credit,credit:0,description:`Banco - Ajuste ${p.category} (${p.creditMovIds.length} movs)`,line_order:B}),U.push({lineOrder:B,movIds:p.creditMovIds})}})}else d.forEach(C=>{const p=C.mov;if(p.debit>0){const v=G++,B=G++;R.push({account_id:C.selectedAccountId,third_party_id:D,debit:p.debit,credit:0,description:p.description,line_order:v}),R.push({account_id:t.account_id,third_party_id:D,debit:0,credit:p.debit,description:p.description,line_order:B}),U.push({lineOrder:B,movIds:[p.id]})}else if(p.credit>0){const v=G++,B=G++;R.push({account_id:C.selectedAccountId,third_party_id:D,debit:0,credit:p.credit,description:p.description,line_order:v}),R.push({account_id:t.account_id,third_party_id:D,debit:p.credit,credit:0,description:p.description,line_order:B}),U.push({lineOrder:B,movIds:[p.id]})}});const ne={tx_type_id:O,third_party_id:D,date:P,description:H,status:"active"},A=await window.API.createTransaction(ne,R),I=pb.escapeFilterValue(A.id),b=await pb.listAll("tx_lines",{filter:`tx_id="${I}"`});let g=0;const s=15;for(const C of U){const p=b.find(v=>v.line_order===C.lineOrder&&v.account_id===t.account_id)||b.find(v=>v.line_order===C.lineOrder);if(p)for(let v=0;v<C.movIds.length;v+=s){const B=C.movIds.slice(v,v+s);await Promise.all(B.map(async z=>{try{await pb.update("bank_movements",z,{reconciled:!0,tx_line_id:p.id,matched_tx_line_ids:[p.id]}),g++}catch{}}))}}closeModal(),showToast(`Se causó el Comprobante ${A.number||""} (${R.length} líneas / ${U.length} cierres individuales contra banco) y se conciliaron ${g} movimientos.`,"success"),i?i():window.reloadTab?window.reloadTab("conciliacion"):he()}catch(O){showToast("Error causando la nota de ajuste: "+(O.message||""),"error"),y&&(y.disabled=!1,y.innerHTML='<i class="fas fa-file-invoice-dollar mr-1"></i> Causar y Conciliar Nota de Ajuste')}})}async function Be(t,n,a,i,r,c="",l){var V,F,L,N;if(!t)return showToast("Selecciona una cuenta bancaria","warning");const k=a.reduce((M,X)=>M+(X.debit||0),0),o=a.reduce((M,X)=>M+(X.credit||0),0),h=k-o,w=n.reduce((M,X)=>M+(X.credit||0),0),m=n.reduce((M,X)=>M+(X.debit||0),0),E=w-m,e=typeof l=="number"&&!isNaN(l)?l:E,_=h-e,u=n.filter(M=>M.reconciled),f=n.filter(M=>!M.reconciled),x=a.filter(M=>!n.some(X=>X.tx_line_id===M.id)),S={bankAccount:{id:t.id,bank:t.bank,number:t.number,name:t.name,account_code:((F=(V=t.expand)==null?void 0:V.account_id)==null?void 0:F.code)||"",account_name:((N=(L=t.expand)==null?void 0:L.account_id)==null?void 0:N.name)||""},balances:{bookBalance:h,bankBalance:e,difference:_,auxDeb:k,auxCred:o,bankInc:w,bankExp:m},counts:{totalExtracto:n.length,totalLibros:a.length,reconciledCount:u.length,pendingBankCount:f.length,pendingBookCount:x.length},notes:c,savedAt:new Date().toISOString()},T={bank_account_id:t.id,period_start:i,period_end:r,book_balance:h,bank_balance:e,difference:_,status:"draft",reconciled_count:u.length,pending_bank_count:f.length,pending_book_count:x.length,notes:c,snapshot_data:S};try{const M=pb.escapeFilterValue(t.id),X=await pb.listAll("bank_reconciliations",{filter:`bank_account_id="${M}" && status="draft" && period_start="${i}" && period_end="${r}"`});X.length>0?await pb.update("bank_reconciliations",X[0].id,T):await pb.create("bank_reconciliations",T),showToast(`Borrador guardado: ${u.length} partidas conciliadas conservadas. Puedes retomar cuando desees.`,"success")}catch(M){showToast("Error al guardar borrador: "+(M.message||""),"error")}}async function Ze(t,n,a,i,r,c){var V,F;if(!t)return showToast("Selecciona una cuenta bancaria para cerrar conciliación","warning");let l=null;try{const L=pb.escapeFilterValue(t.id),N=await pb.listAll("bank_reconciliations",{filter:`bank_account_id="${L}" && status="draft" && period_start="${i}" && period_end="${r}"`});N.length>0&&(l=N[0])}catch{}const k=a.reduce((L,N)=>L+(N.debit||0),0),o=a.reduce((L,N)=>L+(N.credit||0),0),h=k-o,w=n.reduce((L,N)=>L+(N.credit||0),0),m=n.reduce((L,N)=>L+(N.debit||0),0),E=w-m,e=(l==null?void 0:l.bank_balance)??E,_=h-e,u=n.filter(L=>!L.reconciled),f=a.filter(L=>!n.some(N=>N.tx_line_id===L.id)),x=n.filter(L=>L.reconciled),S=Math.abs(_)<1,T=(l==null?void 0:l.notes)||(S?"Conciliación bancaria efectuada a satisfacción sin diferencias de auditoría.":"");openModal('<i class="fas fa-lock mr-2 text-emerald-600"></i> Cierre y Certificación de Conciliación Bancaria',`
    <div class="mb-3 p-3 rounded-xl border ${S?"bg-emerald-50 border-emerald-200 text-emerald-900":"bg-amber-50 border-amber-200 text-amber-900"} text-xs">
      <div class="flex items-center justify-between gap-2 font-bold mb-1">
        <div class="flex items-center gap-2">
          <i class="fas ${S?"fa-circle-check text-emerald-600":"fa-triangle-exclamation text-amber-600"} text-sm"></i>
          <span>${S?"Conciliación Cuadrada y Lista para Certificar":"Conciliación con Diferencia de Saldos"}</span>
        </div>
        ${l?'<span class="badge badge-blue text-[10px]"><i class="fas fa-bookmark mr-1"></i>Borrador Previsto</span>':""}
      </div>
      <p class="mb-0 text-[11px]">
        ${S?"El saldo en libros auxiliares y el saldo del extracto bancario coinciden perfectamente ($0 diferencia). Puedes guardar tu borrador o cerrar para expedir el Acta Oficial.":"Existe un delta entre el Libro Auxiliar y el Extracto Bancario. Puedes guardar tu avance como <strong>Borrador</strong> para continuar después, o justificar las partidas en tránsito para cerrar."}
      </p>
    </div>

    <!-- Resumen Cuantitativo de la Conciliación -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4 text-xs">
      <div class="bg-gray-50 border rounded-xl p-3">
        <div class="text-gray-500 font-medium">Saldo Libro Auxiliar</div>
        <div class="text-base font-bold text-gray-800 mt-1">${fmt(h)}</div>
        <div class="text-[11px] text-gray-500 mt-0.5">Déb: ${fmt(k)} | Cré: ${fmt(o)}</div>
      </div>
      <div class="bg-gray-50 border rounded-xl p-3">
        <div class="text-gray-500 font-medium">Saldo Extracto Bancario</div>
        <div class="text-base font-bold text-gray-800 mt-1">${fmt(E)}</div>
        <div class="text-[11px] text-gray-500 mt-0.5">Ing: ${fmt(w)} | Egr: ${fmt(m)}</div>
      </div>
      <div class="bg-gray-50 border rounded-xl p-3">
        <div class="text-gray-500 font-medium">Diferencia de Conciliación</div>
        <div class="text-base font-bold mt-1 ${S?"text-emerald-600":"text-amber-600"}">${fmt(_)}</div>
        <div class="text-[11px] text-gray-500 mt-0.5">${S?"Cuadre perfecto (0.00)":"Diferencia a justificar"}</div>
      </div>
    </div>

    <!-- Indicadores de Partidas -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3 text-xs">
      <div class="p-2.5 rounded-lg border bg-emerald-50/60 border-emerald-200">
        <span class="font-bold text-emerald-800"><i class="fas fa-check-double mr-1"></i> Partidas Conciliadas:</span>
        <strong class="text-emerald-900">${x.length}</strong> de ${n.length}
      </div>
      <div class="p-2.5 rounded-lg border bg-amber-50/60 border-amber-200">
        <span class="font-bold text-amber-800"><i class="fas fa-clock mr-1"></i> Pendientes Extracto:</span>
        <strong class="text-amber-900">${u.length}</strong>
      </div>
      <div class="p-2.5 rounded-lg border bg-blue-50/60 border-blue-200">
        <span class="font-bold text-blue-800"><i class="fas fa-book mr-1"></i> Pendientes en Libros:</span>
        <strong class="text-blue-900">${f.length}</strong>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3 text-xs">
      <div class="form-group mb-0">
        <label class="font-bold text-gray-700 block mb-1">Período de Corte</label>
        <input class="form-input w-full bg-gray-100 font-medium" value="${esc(i)} hasta ${esc(r)}" readonly>
      </div>
      <div class="form-group mb-0">
        <label class="font-bold text-gray-700 block mb-1">Saldo Final Oficial según Extracto del Banco ($)</label>
        <input id="close-recon-bank-bal" type="number" step="0.01" class="form-input w-full font-bold text-gray-800" value="${e}">
      </div>
    </div>

    <div class="form-group mb-0 text-xs">
      <label class="font-bold text-gray-700 block mb-1">
        Observaciones y Notas Contables de Auditoría
        ${S?"":'<span class="text-red-500 font-normal">(Requeridas para justificar partidas en tránsito)</span>'}
      </label>
      <textarea id="close-recon-notes" class="form-input w-full text-xs" rows="3" placeholder="Ej: Se certifica que las partidas conciliatorias en tránsito corresponden a 2 cheques girados pendientes de cobro por proveedores...">${esc(T)}</textarea>
    </div>
    `,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-secondary" id="btn-do-save-draft" style="background:#EFF6FF;color:#1D4ED8;border-color:#BFDBFE">
      <i class="fas fa-bookmark mr-1"></i> Guardar Avance (Borrador)
    </button>
    <button class="btn btn-primary" id="btn-do-close-recon" style="background:#059669;border-color:#047857">
      <i class="fas fa-lock mr-1"></i> Cerrar Período y Emitir Acta Oficial
    </button>
    `,!0),(V=$("#btn-do-save-draft"))==null||V.addEventListener("click",async()=>{const L=(getInputVal("close-recon-notes")||"").trim(),N=parseFloat(getInputVal("close-recon-bank-bal"))||E,M=$("#btn-do-save-draft");M&&(M.disabled=!0,M.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Guardando...');try{await Be(t,n,a,i,r,L,N),closeModal(),c&&c()}finally{M&&(M.disabled=!1,M.innerHTML='<i class="fas fa-bookmark mr-1"></i> Guardar Avance (Borrador)')}}),(F=$("#btn-do-close-recon"))==null||F.addEventListener("click",async()=>{var X,d,y,j,O;const L=(getInputVal("close-recon-notes")||"").trim(),N=parseFloat(getInputVal("close-recon-bank-bal"))||E;if(!S&&!L)return showToast("Por favor ingresa las notas contables justificando la diferencia de saldos antes de cerrar.","warning");const M=$("#btn-do-close-recon");M&&(M.disabled=!0,M.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Cerrando y emitiendo acta...');try{const D={bankAccount:{id:t.id,bank:t.bank,number:t.number,name:t.name,account_code:((d=(X=t.expand)==null?void 0:X.account_id)==null?void 0:d.code)||"",account_name:((j=(y=t.expand)==null?void 0:y.account_id)==null?void 0:j.name)||""},balances:{bookBalance:h,bankBalance:N,difference:h-N,auxDeb:k,auxCred:o,bankInc:w,bankExp:m},counts:{totalExtracto:n.length,totalLibros:a.length,reconciledCount:x.length,pendingBankCount:u.length,pendingBookCount:f.length},pendingBankItems:u.map(R=>({date:R.date,description:R.description,debit:R.debit,credit:R.credit,ref:R.ref})),pendingBookItems:f.map(R=>{var U,G,ne,A;return{date:(G=(U=R.expand)==null?void 0:U.tx_id)==null?void 0:G.date,comp:(A=(ne=R.expand)==null?void 0:ne.tx_id)==null?void 0:A.number,description:R.description,debit:R.debit,credit:R.credit}})},P={bank_account_id:t.id,period_start:i,period_end:r,book_balance:h,bank_balance:N,difference:h-N,status:"closed",reconciled_count:x.length,pending_bank_count:u.length,pending_book_count:f.length,closed_by:((O=pb.currentUser)==null?void 0:O.id)||null,closed_at:new Date().toISOString(),notes:L,snapshot_data:D},H=await pb.create("bank_reconciliations",P),Q=x.map(R=>pb.update("bank_movements",R.id,{reconciliation_id:H.id}).catch(()=>{}));await Promise.allSettled(Q),closeModal(),showToast("Conciliación Bancaria cerrada exitosamente.","success"),c&&c(),Ne(H)}catch(D){showToast("Error al cerrar conciliación: "+(D.message||""),"error"),M&&(M.disabled=!1,M.innerHTML='<i class="fas fa-lock mr-1"></i> Cerrar Período y Emitir Acta Oficial')}})}async function Ne(t){var f,x,S,T,V,F,L,N,M,X;let n=null;if(typeof t=="string")try{n=await pb.get("bank_reconciliations",t,{expand:"bank_account_id,closed_by"})}catch(d){return showToast("No se pudo cargar el acta de conciliación: "+d.message,"error")}else n=t;if(!n)return;const a=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:"",companyAddress:""};let i=a.companyName||"EMPRESA",r=a.companyNit||"",c="",l=a.companyAddress||"",k="";try{(await pb.listAll("settings",{filter:'key="company" || key="company_name" || key="company_nit" || key="company_dv" || key="company_address" || key="company_phone"'})).forEach(y=>{(y.key==="company_name"||y.key==="company")&&(i=y.value||i),y.key==="company_nit"&&(r=y.value||r),y.key==="company_dv"&&(c=y.value||""),y.key==="company_address"&&(l=y.value||l),y.key==="company_phone"&&(k=y.value||"")}),r&&c&&!String(r).includes("-")&&(r=`${r}-${c}`)}catch{}const o=n.snapshot_data||{},h=((f=n.expand)==null?void 0:f.bank_account_id)||o.bankAccount||{},w=o.balances||{bookBalance:n.book_balance||0,bankBalance:n.bank_balance||0,difference:n.difference||0},m=n.closed_at?new Date(n.closed_at).toLocaleString("es-CO",{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}):todayStr(),E=((S=(x=n.expand)==null?void 0:x.closed_by)==null?void 0:S.name)||"Departamento Contable",e=o.pendingBankItems||[],_=o.pendingBookItems||[],u=`
    <div id="recon-certificate-doc" class="bg-white text-gray-900 p-6 rounded-xl border shadow-sm font-sans" style="max-width:850px; margin:0 auto; font-size:12px; line-height:1.4;">
      <!-- Encabezado Institucional -->
      <div class="border-b-2 border-gray-800 pb-3 mb-4 flex justify-between items-start">
        <div>
          <h2 class="text-lg font-extrabold uppercase tracking-wide text-gray-900 m-0">${esc(i)}</h2>
          <p class="text-xs text-gray-600 m-0 font-medium">NIT: ${esc(r||"S.N.")} | ${esc(l)} ${k?" - Tel: "+esc(k):""}</p>
          <p class="text-xs font-semibold text-blue-700 m-0 mt-1 uppercase">Módulo de Tesorería y Control Financiero</p>
        </div>
        <div class="text-right">
          <span class="inline-block px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-1">
            <i class="fas fa-certificate mr-1"></i> Documento Certificado
          </span>
          <div class="text-[11px] text-gray-500">Acta N°: <strong>ACTA-${esc((n.period_end||"").slice(0,7).replace("-",""))}-${esc(h.bank||"BANCO").slice(0,4).toUpperCase()}</strong></div>
          <div class="text-[11px] text-gray-500">Fecha de Cierre: ${esc(m)}</div>
        </div>
      </div>

      <!-- Título del Documento -->
      <div class="text-center my-4">
        <h3 class="text-base font-black uppercase text-gray-900 tracking-wider m-0">CERTIFICADO Y ACTA DE CONCILIACIÓN BANCARIA</h3>
        <p class="text-xs text-gray-600 font-medium m-0 mt-0.5">Control Interno No Transaccional y Certificación de Saldos</p>
      </div>

      <!-- Datos de la Cuenta y Período -->
      <div class="grid grid-cols-2 gap-3 mb-4 bg-gray-50 border rounded-lg p-3 text-xs">
        <div>
          <div><span class="font-bold text-gray-700">Entidad Bancaria:</span> ${esc(h.bank||"Banco")}</div>
          <div><span class="font-bold text-gray-700">Número de Cuenta:</span> ${esc(h.number||"")} (${esc(h.name||"")})</div>
          <div><span class="font-bold text-gray-700">Cuenta PUC Asociada:</span> ${esc(h.account_code||((V=(T=h.expand)==null?void 0:T.account_id)==null?void 0:V.code)||"1110")} - ${esc(h.account_name||((L=(F=h.expand)==null?void 0:F.account_id)==null?void 0:L.name)||"")}</div>
        </div>
        <div>
          <div><span class="font-bold text-gray-700">Período Conciliado:</span> Del <strong>${esc(n.period_start)}</strong> al <strong>${esc(n.period_end)}</strong></div>
          <div><span class="font-bold text-gray-700">Estado del Proceso:</span> <strong class="text-emerald-700 uppercase">Conciliación Cerrada al 100%</strong></div>
          <div><span class="font-bold text-gray-700">Responsable de Cierre:</span> ${esc(E)}</div>
        </div>
      </div>

      <!-- ESTADO DE CONCILIACIÓN BANCARIA (ECUACIÓN FORMAL) -->
      <div class="mb-4">
        <h4 class="font-bold text-xs uppercase text-gray-800 border-b pb-1 mb-2">1. Estado Cuantitativo de Conciliación de Saldos</h4>
        <table class="w-full border text-xs" style="border-collapse:collapse;">
          <tbody>
            <tr class="border-b bg-gray-50 font-bold">
              <td class="p-2 text-gray-800">Saldo Final según Libro Auxiliar Contable (al corte ${esc(n.period_end)})</td>
              <td class="p-2 text-right text-gray-900 w-36">${fmt(w.bookBalance)}</td>
            </tr>
            <tr class="border-b text-gray-700">
              <td class="p-2 pl-6">(+) Partidas del Extracto pendientes de registrar en libros (Ingresos no contabilizados)</td>
              <td class="p-2 text-right text-emerald-700">$0</td>
            </tr>
            <tr class="border-b text-gray-700">
              <td class="p-2 pl-6">(-) Partidas del Extracto pendientes de registrar en libros (Gastos/ND no contabilizados)</td>
              <td class="p-2 text-right text-red-700">$0</td>
            </tr>
            <tr class="border-b text-gray-700">
              <td class="p-2 pl-6">(+) Consignaciones en tránsito (registradas en libros, no reflejadas por el banco)</td>
              <td class="p-2 text-right text-emerald-700">${fmt(_.filter(d=>d.debit>0).reduce((d,y)=>d+y.debit,0))}</td>
            </tr>
            <tr class="border-b text-gray-700">
              <td class="p-2 pl-6">(-) Cheques girados y no cobrados / Transferencias en tránsito</td>
              <td class="p-2 text-right text-red-700">${fmt(_.filter(d=>d.credit>0).reduce((d,y)=>d+y.credit,0))}</td>
            </tr>
            <tr class="border-b bg-emerald-50/70 font-bold">
              <td class="p-2 text-emerald-950 font-extrabold">(=) Saldo Conciliado según Extracto Oficial del Banco</td>
              <td class="p-2 text-right text-emerald-800 font-extrabold">${fmt(w.bankBalance)}</td>
            </tr>
            <tr class="bg-gray-100 font-bold">
              <td class="p-2 text-gray-900">DIFERENCIA NETA DE CONCILIACIÓN</td>
              <td class="p-2 text-right ${Math.abs(w.difference)<1?"text-emerald-700":"text-amber-700"}">${fmt(w.difference)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- PARTIDAS CONCILIATORIAS EN TRÁNSITO (SI EXISTEN) -->
      ${_.length>0||e.length>0?`
      <div class="mb-4">
        <h4 class="font-bold text-xs uppercase text-gray-800 border-b pb-1 mb-2">2. Anexo de Partidas Conciliatorias en Tránsito</h4>
        <table class="w-full border text-[11px]" style="border-collapse:collapse;">
          <thead class="bg-gray-100">
            <tr>
              <th class="p-1.5 text-left border">Origen</th>
              <th class="p-1.5 text-left border">Fecha</th>
              <th class="p-1.5 text-left border">Documento / Ref</th>
              <th class="p-1.5 text-left border">Concepto / Tercero</th>
              <th class="p-1.5 text-right border">Monto ($)</th>
            </tr>
          </thead>
          <tbody>
            ${_.map(d=>`
              <tr class="border-b">
                <td class="p-1.5 border font-semibold text-blue-700">Libro Auxiliar</td>
                <td class="p-1.5 border">${esc((d.date||"").slice(0,10))}</td>
                <td class="p-1.5 border">${esc(d.comp||"Tx")}</td>
                <td class="p-1.5 border">${esc(d.description||"")}</td>
                <td class="p-1.5 border text-right font-medium">${fmt(d.debit>0?d.debit:-d.credit)}</td>
              </tr>
            `).join("")}
            ${e.map(d=>`
              <tr class="border-b">
                <td class="p-1.5 border font-semibold text-amber-700">Extracto Bancario</td>
                <td class="p-1.5 border">${esc((d.date||"").slice(0,10))}</td>
                <td class="p-1.5 border">${esc(d.ref||"Mov")}</td>
                <td class="p-1.5 border">${esc(d.description||"")}</td>
                <td class="p-1.5 border text-right font-medium">${fmt(d.credit>0?d.credit:-d.debit)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      `:""}

      <!-- Notas y Observaciones de Auditoría -->
      <div class="mb-5 bg-gray-50 border rounded-lg p-3 text-xs">
        <span class="font-bold text-gray-800 block mb-1">Notas y Dictamen de Conciliación:</span>
        <p class="text-gray-700 mb-0 italic">${esc(n.notes||"Conciliación bancaria cerrada y aprobada sin discrepancias contables. Los saldos en libros y extracto corresponden con exactitud.")}</p>
      </div>

      <!-- Declaración de Certificación -->
      <p class="text-[11px] text-gray-600 text-justify mb-6" style="line-height:1.5;">
        <strong>Certificación:</strong> En cumplimiento de las disposiciones legales y de control interno contable, se hace constar que los saldos y operaciones aquí consignados han sido verificados integralmente cruzando el Libro Auxiliar del software con el Extracto expedido por la entidad financiera, encontrándose la conciliación cerrada, cuadrada y soportada a satisfacción.
      </p>

      <!-- Bloque Formal de Firmas Contables -->
      <div class="grid grid-cols-3 gap-6 pt-6 border-t border-gray-300 text-center text-xs">
        <div>
          <div class="border-b border-gray-400 mb-1" style="height:38px;"></div>
          <strong class="block text-gray-800">ELABORÓ</strong>
          <span class="text-[11px] text-gray-600 block">${esc(E)}</span>
          <span class="text-[10px] text-gray-400">Tesorero / Auxiliar Contable</span>
        </div>
        <div>
          <div class="border-b border-gray-400 mb-1" style="height:38px;"></div>
          <strong class="block text-gray-800">REVISÓ</strong>
          <span class="text-[11px] text-gray-600 block">Contador Público</span>
          <span class="text-[10px] text-gray-400">T.P. Nº: ____________________</span>
        </div>
        <div>
          <div class="border-b border-gray-400 mb-1" style="height:38px;"></div>
          <strong class="block text-gray-800">APROBÓ</strong>
          <span class="text-[11px] text-gray-600 block">Revisor Fiscal / Gerente</span>
          <span class="text-[10px] text-gray-400">C.C. / T.P.: ____________________</span>
        </div>
      </div>
    </div>
  `;openModal('<i class="fas fa-certificate mr-2 text-emerald-600"></i> Acta y Certificado de Conciliación Bancaria',`
    <div class="mb-3 flex justify-between items-center text-xs bg-gray-50 border p-2.5 rounded-xl">
      <span class="text-gray-600">
        <i class="fas fa-info-circle text-blue-500 mr-1"></i>
        Este es un <strong>documento no transaccional</strong> de auditoría contable. Puedes imprimirlo directamente o descargarlo en PDF.
      </span>
      <div class="flex gap-2">
        <button class="btn btn-secondary btn-sm" id="btn-cert-print">
          <i class="fas fa-print mr-1"></i> Imprimir Acta
        </button>
        <button class="btn btn-primary btn-sm" id="btn-cert-pdf" style="background:#059669;border-color:#047857">
          <i class="fas fa-file-pdf mr-1"></i> Descargar PDF
        </button>
        <button class="btn btn-secondary btn-sm" id="btn-cert-excel" style="background:#F0FDF4;color:#166534;border-color:#BBF7D0">
          <i class="fas fa-file-excel mr-1 text-emerald-600"></i> Descargar Excel
        </button>
      </div>
    </div>
    <div style="max-height:calc(100vh - 280px); overflow-y:auto;" class="border rounded-xl p-2 bg-gray-100">
      ${u}
    </div>
    `,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0),(N=$("#btn-cert-print"))==null||N.addEventListener("click",()=>{Qe(i,r,h,n)}),(M=$("#btn-cert-pdf"))==null||M.addEventListener("click",()=>{et(i,r,h,n,w,_,e,E,m)}),(X=$("#btn-cert-excel"))==null||X.addEventListener("click",()=>{Me(h,n.period_start,n.period_end,_,e,n)})}function Qe(t,n,a,i,r,c,l,k,o){var m;const h=window.open("","_blank","width=900,height=800");if(!h)return showToast("Permite ventanas emergentes para imprimir el certificado","warning");const w=((m=document.getElementById("recon-certificate-doc"))==null?void 0:m.innerHTML)||"";h.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="utf-8">
      <title>Acta de Conciliación Bancaria - ${esc(a.bank||"")} (${esc(i.period_end||"")})</title>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 12px; color: #111827; margin: 20px; line-height: 1.4; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
        th, td { border: 1px solid #D1D5DB; padding: 6px 8px; }
        th { background-color: #F3F4F6; }
        .text-right { text-align: right; }
        .text-center { text-align: center; }
        .font-bold { font-weight: bold; }
        .border-b { border-bottom: 1px solid #D1D5DB; }
        @media print {
          body { margin: 0; }
          @page { size: letter; margin: 1.5cm; }
        }
      </style>
    </head>
    <body>
      ${w}
      <script>
        window.onload = function() { window.print(); };
      <\/script>
    </body>
    </html>
  `),h.document.close()}function et(t,n,a,i,r,c,l,k,o){var w,m,E;const h=(w=window.jspdf)==null?void 0:w.jsPDF;if(!h)return showToast('El generador PDF no está listo en esta vista. Puedes usar el botón "Imprimir Acta" y guardar como PDF.',"warning");try{const e=new h({orientation:"portrait",unit:"pt",format:"letter"}),_=e.internal.pageSize.getWidth();e.setFont("helvetica","bold"),e.setFontSize(14),e.text(t.toUpperCase(),_/2,45,{align:"center"}),e.setFontSize(9),e.setFont("helvetica","normal"),e.text(`NIT: ${n||"S.N."} - Módulo de Tesorería y Conciliación Bancaria`,_/2,58,{align:"center"}),e.setDrawColor(20,83,45),e.setLineWidth(1.5),e.line(40,68,_-40,68),e.setFont("helvetica","bold"),e.setFontSize(11),e.setTextColor(15,23,42),e.text("CERTIFICADO Y ACTA DE CONCILIACIÓN BANCARIA",_/2,85,{align:"center"}),e.setFontSize(8.5),e.setFont("helvetica","normal"),e.setTextColor(71,85,105),e.text(`Corte: ${i.period_start} al ${i.period_end}  |  Acta N°: ACTA-${(i.period_end||"").slice(0,7).replace("-","")}-${(a.bank||"BANCO").slice(0,4).toUpperCase()}  |  Emisión: ${o}`,_/2,98,{align:"center"});const u=112;e.setDrawColor(226,232,240),e.setFillColor(248,250,252),e.roundedRect(40,u,_-80,42,4,4,"FD"),e.setFontSize(8.5),e.setTextColor(30,41,59),e.setFont("helvetica","bold"),e.text("Banco / Entidad:",50,u+16),e.text("Cuenta Bancaria:",50,u+30),e.text("Cuenta PUC Software:",320,u+16),e.text("Auditor / Cerrado por:",320,u+30),e.setFont("helvetica","normal"),e.text(a.bank||"Banco",130,u+16),e.text(`${a.number||""} (${a.name||""})`,130,u+30),e.text(`${a.account_code||"1110"} - ${a.account_name||"Bancos"}`,425,u+16),e.text(k,425,u+30);const f=[["Saldo Final según Libro Auxiliar Contable",fmt(r.bookBalance)],["(+) Partidas del Extracto no causadas en libros","$0"],["(-) Partidas del Extracto no causadas en libros","$0"],["(+) Consignaciones en tránsito (libros no extracto)",fmt(c.filter(F=>F.debit>0).reduce((F,L)=>F+L.debit,0))],["(-) Cheques girados y no cobrados / pendientes",fmt(c.filter(F=>F.credit>0).reduce((F,L)=>F+L.credit,0))],["(=) Saldo Conciliado según Extracto Oficial del Banco",fmt(r.bankBalance)],["DIFERENCIA NETA DE CONCILIACIÓN",fmt(r.difference)]];e.autoTable({startY:165,head:[["Concepto / Estado de Conciliación","Valor"]],body:f,theme:"grid",headStyles:{fillColor:[15,23,42],textColor:255,fontSize:8.5,fontStyle:"bold"},bodyStyles:{fontSize:8,textColor:[30,41,59]},columnStyles:{0:{cellWidth:_-80-100},1:{cellWidth:100,halign:"right",fontStyle:"bold"}},margin:{left:40,right:40}});let x=((m=e.lastAutoTable)==null?void 0:m.finalY)||320;if(c.length>0||l.length>0){const F=[...c.map(L=>{var N;return["Libro",((N=L.date)==null?void 0:N.slice(0,10))||"",L.comp||"",L.description||"",fmt(L.debit>0?L.debit:-L.credit)]}),...l.map(L=>{var N;return["Extracto",((N=L.date)==null?void 0:N.slice(0,10))||"",L.ref||"",L.description||"",fmt(L.credit>0?L.credit:-L.debit)]})];e.setFont("helvetica","bold"),e.setFontSize(9),e.setTextColor(15,23,42),e.text("Anexo: Partidas Conciliatorias en Tránsito",40,x+20),e.autoTable({startY:x+26,head:[["Origen","Fecha","Ref","Concepto","Monto"]],body:F.slice(0,15),theme:"striped",headStyles:{fillColor:[71,85,105],textColor:255,fontSize:7.5},bodyStyles:{fontSize:7.5},columnStyles:{0:{cellWidth:50},1:{cellWidth:55},2:{cellWidth:60},3:{cellWidth:_-80-245},4:{cellWidth:80,halign:"right",fontStyle:"bold"}},margin:{left:40,right:40}}),x=((E=e.lastAutoTable)==null?void 0:E.finalY)||x+100}x>580&&(e.addPage(),x=40),e.setFont("helvetica","bold"),e.setFontSize(8.5),e.setTextColor(30,41,59),e.text("Observaciones y Dictamen:",40,x+20),e.setFont("helvetica","italic"),e.setFontSize(8),e.setTextColor(71,85,105);const S=e.splitTextToSize(i.notes||"Conciliación bancaria cerrada y certificada sin diferencias.",_-80);e.text(S,40,x+32);const T=Math.max(x+80,640);e.setDrawColor(148,163,184),e.setLineWidth(.8),e.line(50,T,190,T),e.line(220,T,360,T),e.line(390,T,530,T),e.setFont("helvetica","bold"),e.setFontSize(8),e.setTextColor(15,23,42),e.text("ELABORÓ",120,T+12,{align:"center"}),e.text("REVISÓ",290,T+12,{align:"center"}),e.text("APROBÓ",460,T+12,{align:"center"}),e.setFont("helvetica","normal"),e.setFontSize(7.5),e.setTextColor(100,116,139),e.text(k,120,T+23,{align:"center"}),e.text("Contador Público - T.P.",290,T+23,{align:"center"}),e.text("Revisor Fiscal / Gerente",460,T+23,{align:"center"});const V=`Acta_Conciliacion_${(a.bank||"BANCO").replace(/\s+/g,"_")}_${(i.period_end||"").replace(/-/g,"")}.pdf`;e.save(V),showToast(`PDF ${V} descargado correctamente`,"success")}catch(e){showToast("Error generando PDF: "+e.message,"error")}}async function Se(t){if(!t)return showToast("Selecciona una cuenta bancaria","warning");let n=[];try{const i=pb.escapeFilterValue(t.id);n=await pb.listAll("bank_reconciliations",{filter:`bank_account_id="${i}"`,sort:"-period_end",expand:"closed_by,reopened_by"})}catch(i){return showToast("Error cargando historial de conciliaciones: "+i.message,"error")}const a=()=>n.length?n.map(i=>{var l,k;const r=i.status==="closed",c=r?'<span class="badge badge-green"><i class="fas fa-certificate mr-1"></i>Cerrada</span>':'<span class="badge badge-orange"><i class="fas fa-rotate-left mr-1"></i>Reabierta</span>';return`
        <tr class="hover:bg-gray-50 text-xs">
          <td class="font-bold text-gray-900">${esc(i.period_start)} al ${esc(i.period_end)}</td>
          <td class="text-right font-medium">${fmt(i.book_balance||0)}</td>
          <td class="text-right font-medium">${fmt(i.bank_balance||0)}</td>
          <td class="text-right font-bold ${Math.abs(i.difference||0)<1?"text-emerald-600":"text-amber-600"}">${fmt(i.difference||0)}</td>
          <td class="text-center">${c}</td>
          <td class="text-gray-600">${esc(((k=(l=i.expand)==null?void 0:l.closed_by)==null?void 0:k.name)||"Contabilidad")}</td>
          <td class="text-center">
            <div class="flex justify-center gap-1">
              <button class="btn btn-outline btn-sm" style="padding:2px 6px; font-size:11px;" title="Ver Acta / Certificado" onclick="window.openReconciliationCertificateModal('${esc(i.id)}')">
                <i class="fas fa-file-lines text-emerald-700"></i>
              </button>
              ${can("canWrite")&&r?`
              <button class="btn btn-outline btn-sm text-amber-600 border-amber-300" style="padding:2px 6px; font-size:11px;" title="Reabrir Conciliación bajo condición" onclick="window._openReopenConditionModal('${esc(i.id)}')">
                <i class="fas fa-lock-open"></i>
              </button>`:""}
            </div>
          </td>
        </tr>
      `}).join(""):'<tr><td colspan="7" class="text-center py-6 text-gray-400">No hay conciliaciones cerradas para esta cuenta bancaria.</td></tr>';window._openReopenConditionModal=i=>{var o,h;const r=n.find(w=>w.id===i);if(!r)return;const c=(((o=pb.currentUser)==null?void 0:o.role)||"").toLowerCase();if(!(c==="admin"||c==="contador"||c==="superadmin"||can("canDelete"))){showToast("Acceso denegado: Solo usuarios con rol de Administrador o Contador pueden reabrir conciliaciones certificadas.","error");return}const k=n.filter(w=>w.id!==i&&w.status==="closed"&&(w.period_start>r.period_end||w.period_end>r.period_end));if(k.length>0){const w=k[0];openModal('<i class="fas fa-triangle-exclamation text-amber-600 mr-2"></i> Reapertura Bloqueada por Control Cronológico',`
        <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 mb-3">
          <div class="font-bold mb-1.5 flex items-center gap-2">
            <i class="fas fa-lock text-amber-700"></i>
            <span>Período posterior cerrado y certificado</span>
          </div>
          Existe una Conciliación Bancaria cerrada para un período posterior (<strong>${esc(w.period_start)} al ${esc(w.period_end)}</strong>).
          <br><br>
          Por normativa contable y principio de devengo/integridad de balance, <strong>no se puede reabrir un período histórico dejando los períodos subsiguientes cerrados</strong>, ya que las partidas conciliatorias perderían consistencia cronológica.
          <br><br>
          <span class="font-bold text-amber-950"><i class="fas fa-circle-info mr-1"></i>Condición requerida:</span> Debe reabrir primero el período posterior más reciente (<strong>${esc(w.period_start)} al ${esc(w.period_end)}</strong>) antes de reabrir este período.
        </div>
        `,'<button class="btn btn-outline" onclick="closeModal()">Entendido</button>',!1);return}openModal('<i class="fas fa-lock-open text-amber-600 mr-2"></i> Reapertura Condicionada de Conciliación Bancaria',`
      <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 mb-3">
        <div class="font-bold mb-1 flex items-center gap-1.5">
          <i class="fas fa-triangle-exclamation text-amber-600"></i>
          <span>Advertencia de Control Interno y Auditoría</span>
        </div>
        Estás solicitando reabrir formalmente la Conciliación del <strong>${esc(r.period_start)} al ${esc(r.period_end)}</strong> de la cuenta <strong>${esc(t.bank)} (${esc(t.number)})</strong>.
        <p class="mb-0 text-[11px] text-amber-800 mt-1">
          Al reabrir, se removerá el bloqueo de inmutabilidad para permitir correcciones o ajustes. Se registrará tu usuario, fecha y justificación en la pista de auditoría oficial.
        </p>
      </div>

      <div class="mb-3">
        <label class="form-label font-bold text-xs text-gray-700 block mb-1">
          Motivo formal / Justificación de la reapertura <span class="text-red-500">*</span>
        </label>
        <textarea id="reopen-reason-text" class="form-input w-full text-xs" rows="3" placeholder="Ej: Ajuste de cheque devuelto / Hallazgo de auditoría / Corrección de extracto..."></textarea>
        <p class="text-[11px] text-gray-400 mt-0.5">Obligatorio (mínimo 10 caracteres). Queda registrado en el historial.</p>
      </div>

      <div class="mb-3">
        <label class="form-label font-bold text-xs text-gray-700 block mb-1">
          Para confirmar la reapertura, escribe la palabra <span class="font-mono text-red-600 font-extrabold">REABRIR</span>:
        </label>
        <input id="reopen-confirm-word" type="text" class="form-input w-full text-xs font-mono font-bold uppercase" placeholder="REABRIR">
      </div>
      `,`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary bg-amber-600 border-amber-700 hover:bg-amber-700 text-white" id="btn-do-conditioned-reopen">
        <i class="fas fa-lock-open mr-1"></i> Confirmar Reapertura
      </button>
      `,!1),(h=$("#btn-do-conditioned-reopen"))==null||h.addEventListener("click",async()=>{const w=(getInputVal("reopen-reason-text")||"").trim(),m=(getInputVal("reopen-confirm-word")||"").trim().toUpperCase();if(w.length<10)return showToast("Debes ingresar una justificación formal de al menos 10 caracteres.","warning");if(m!=="REABRIR")return showToast("Debes escribir la palabra REABRIR para confirmar la operación.","warning");const E=$("#btn-do-conditioned-reopen");E&&(E.disabled=!0,E.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Reabriendo período...');try{const e=pb.currentUser,_=(e==null?void 0:e.name)||(e==null?void 0:e.email)||"Usuario",u=`[REAPERTURA ${todayStr()} por ${_}]: ${w}
`+(r.notes||"");await pb.update("bank_reconciliations",i,{status:"reopened",reopened_by:(e==null?void 0:e.id)||null,reopened_at:new Date().toISOString(),reopen_reason:w,notes:u}),showToast("Período de conciliación reabierto bajo condición satisfactoriamente.","success"),closeModal(),window.reloadTab?window.reloadTab("conciliacion"):he()}catch(e){showToast("Error reabriendo conciliación: "+(e.message||""),"error"),E&&(E.disabled=!1)}})},openModal(`<i class="fas fa-certificate mr-2 text-emerald-600"></i> Historial de Actas y Conciliaciones - ${esc(t.bank)} (${esc(t.number)})`,`
    <div class="mb-3 text-xs text-gray-600 bg-gray-50 border rounded-xl p-3">
      Histórico oficial de conciliaciones bancarias periódicas certificadas. Puedes consultar y reimprimir cualquier acta o descargar su PDF correspondiente.
    </div>
    <div style="max-height:360px; overflow-y:auto;" class="border rounded-xl">
      <table class="data-table w-full text-xs">
        <thead class="bg-gray-100 sticky top-0">
          <tr>
            <th>Período Auditado</th>
            <th class="text-right">Saldo Libros ($)</th>
            <th class="text-right">Saldo Extracto ($)</th>
            <th class="text-right">Diferencia ($)</th>
            <th class="text-center">Estado</th>
            <th>Cerrado por</th>
            <th class="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${a()}
        </tbody>
      </table>
    </div>
    `,'<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>',!0)}async function Me(t,n,a,i=[],r=[],c=null){var k,o,h,w,m,E,e,_,u;const l=window.XLSX;if(!l)return showToast("Librería XLSX (SheetJS) no disponible en el sistema","error");showToast("Generando Papel de Trabajo en Excel...","info");try{if((!r||!r.length)&&(t!=null&&t.id))try{const b=pb.escapeFilterValue(t.id);r=await pb.listAll("bank_movements",{filter:`bank_account_id="${b}" && date >= "${n} 00:00:00" && date <= "${a} 23:59:59"`,sort:"date",expand:"tx_line_id.tx_id,tx_line_id.third_party_id"})}catch{}const f=typeof window.getActiveCompanyHeaderSync=="function"?window.getActiveCompanyHeaderSync():{companyName:"EMPRESA",companyNit:""};let x=f.companyName||"EMPRESA",S=f.companyNit||"",T="";try{(await pb.listAll("settings",{filter:'key="company" || key="company_name" || key="company_nit" || key="company_dv"'})).forEach(g=>{(g.key==="company_name"||g.key==="company")&&(x=g.value||x),g.key==="company_nit"&&(S=g.value||S),g.key==="company_dv"&&(T=g.value||"")}),S&&T&&!String(S).includes("-")&&(S=`${S}-${T}`)}catch{}const V=(c==null?void 0:c.snapshot_data)||{},F=(c==null?void 0:c.book_balance)??((k=V.balances)==null?void 0:k.bookBalance)??i.reduce((b,g)=>b+((g.debit||0)-(g.credit||0)),0),L=(c==null?void 0:c.bank_balance)??((o=V.balances)==null?void 0:o.bankBalance)??r.reduce((b,g)=>b+((g.credit||0)-(g.debit||0)),0),N=F-L,M=r.filter(b=>b.reconciled||b.tx_line_id),X=r.filter(b=>!b.reconciled&&!b.tx_line_id),d=new Set(M.map(b=>{var g,s;return b.tx_line_id||((s=(g=b.expand)==null?void 0:g.tx_line_id)==null?void 0:s.id)}).filter(Boolean)),y=i.filter(b=>!d.has(b.id)),j=y.filter(b=>(b.debit||0)>0).reduce((b,g)=>b+g.debit,0),O=y.filter(b=>(b.credit||0)>0).reduce((b,g)=>b+g.credit,0),D=l.utils.book_new(),P=[[x.toUpperCase()],[`NIT: ${S||"S.N."} - PAPEL DE TRABAJO DE CONCILIACIÓN BANCARIA`],[`Período Auditado: Del ${n||""} al ${a||""}`],[""],["INFORMACIÓN INSTITUCIONAL DE LA CUENTA"],["Banco / Entidad Financiera:",t.bank||"BANCO"],["Número de Cuenta:",t.number||""],["Tipo / Denominación:",t.name||"Cuenta Bancaria"],["Cuenta Contable PUC:",`${t.account_code||((w=(h=t.expand)==null?void 0:h.account_id)==null?void 0:w.code)||"1110"} - ${t.account_name||((E=(m=t.expand)==null?void 0:m.account_id)==null?void 0:E.name)||"Bancos"}`],["Estado de la Conciliación:",c?"CERRADA Y CERTIFICADA (AUDITADA)":"EN PROCESO (BORRADOR)"],["Fecha de Emisión:",new Date().toLocaleDateString("es-CO")],[""],["ESTADO CUANTITATIVO DE CONCILIACIÓN DE SALDOS","MONTO ($)"],["Saldo Final según Libro Auxiliar Contable",F],["(+) Consignaciones en tránsito (libros no reflejadas en banco)",j],["(-) Cheques girados y no cobrados / Giros en tránsito",-O],["(+) Partidas del extracto no registradas en contabilidad (Notas Crédito)",0],["(-) Partidas del extracto no registradas en contabilidad (Notas Débito)",0],["(=) Saldo Conciliado según Extracto Oficial del Banco",L],["DIFERENCIA NETA DE CONCILIACIÓN",N],[""],["ESTADÍSTICAS DEL PERÍODO"],["Total Registros en Extracto Bancario:",r.length],["Total Asientos en Libro Auxiliar:",i.length],["Partidas Cruzadas / Conciliadas:",M.length],["Partidas en Tránsito Pendientes:",X.length+y.length],[""],["RESPONSABLES Y FIRMAS"],["Elaboró (Tesorero / Auxiliar):",((_=(e=c==null?void 0:c.expand)==null?void 0:e.closed_by)==null?void 0:_.name)||((u=pb.currentUser)==null?void 0:u.name)||"Contabilidad"],["Revisó (Contador Público):","______________________________  T.P.: _____________"],["Aprobó (Revisor Fiscal / Gerente):","______________________________  C.C.: _____________"]],H=l.utils.aoa_to_sheet(P);H["!cols"]=[{wch:45},{wch:25}],l.utils.book_append_sheet(D,H,"Resumen Conciliacion");const Q=[["RELACIÓN DE MOVIMIENTOS CONCILIADOS (EXTRACTO VS CONTABILIDAD)"],["Período:",`${n} al ${a}`,"Cuenta:",`${t.bank} ${t.number}`],[""],["ID Cruce","Fecha Banco","Descripción Extracto","Referencia","Egreso Banco ($)","Ingreso Banco ($)","Fecha Libro","Comprobante","Tercero","Detalle Contable","Débito Libro ($)","Crédito Libro ($)","Estado"]];M.forEach(b=>{var p,v,B;const g=i.find(z=>{var q,W;return z.id===(b.tx_line_id||((W=(q=b.expand)==null?void 0:q.tx_line_id)==null?void 0:W.id))})||((p=b.expand)==null?void 0:p.tx_line_id),s=(v=g==null?void 0:g.expand)==null?void 0:v.tx_id,C=(B=g==null?void 0:g.expand)==null?void 0:B.third_party_id;Q.push([b.id.slice(-6).toUpperCase(),(b.date||"").slice(0,10),b.description||"",b.ref||"",b.debit||0,b.credit||0,g?((s==null?void 0:s.date)||g.date||"").slice(0,10):"",(s==null?void 0:s.number)||(g==null?void 0:g.comp)||"N/A",(C==null?void 0:C.name)||(C==null?void 0:C.doc_number)||"",(g==null?void 0:g.description)||"",(g==null?void 0:g.debit)||0,(g==null?void 0:g.credit)||0,"CONCILIADO"])}),M.length===0&&Q.push(["No hay partidas conciliadas registradas para este período.","","","",0,0,"","","","",0,0,""]);const R=l.utils.aoa_to_sheet(Q);R["!cols"]=[{wch:12},{wch:12},{wch:30},{wch:14},{wch:16},{wch:16},{wch:12},{wch:14},{wch:25},{wch:30},{wch:16},{wch:16},{wch:14}],l.utils.book_append_sheet(D,R,"Partidas Conciliadas");const U=[["PARTIDAS CONCILIATORIAS EN TRÁNSITO Y PENDIENTES DE AJUSTE"],["Período:",`${n} al ${a}`,"Cuenta:",`${t.bank} ${t.number}`],[""],["1. PARTIDAS EN LIBROS NO REFLEJADAS EN EL EXTRACTO (LIBRO AUXILIAR)"],["Origen","Fecha","Comprobante","Tercero","Detalle Contable","Débito ($)","Crédito ($)","Naturaleza / Clasificación"]];y.forEach(b=>{var p,v;const g=(p=b.expand)==null?void 0:p.tx_id,s=(v=b.expand)==null?void 0:v.third_party_id,C=(b.debit||0)>0;U.push(["Libro Auxiliar",((g==null?void 0:g.date)||b.date||"").slice(0,10),(g==null?void 0:g.number)||b.comp||"Comp",(s==null?void 0:s.name)||(s==null?void 0:s.doc_number)||"",b.description||"",b.debit||0,b.credit||0,C?"Consignación en tránsito (+)":"Cheque girado no cobrado (-)"])}),y.length===0&&U.push(["Libro Auxiliar","N/A","N/A","","Sin partidas pendientes en libros",0,0,"Al día"]),U.push([""]),U.push(["2. PARTIDAS DEL EXTRACTO NO REGISTRADAS EN LIBROS (BANCO)"]),U.push(["Origen","Fecha","Referencia","Concepto Extracto","Retiro / Egreso ($)","Depósito / Ingreso ($)","Acción Requerida","Naturaleza"]),X.forEach(b=>{const g=(b.credit||0)>0;U.push(["Extracto Banco",(b.date||"").slice(0,10),b.ref||"",b.description||"",b.debit||0,b.credit||0,"Requiere Nota Contable de Ajuste",g?"Nota Crédito Banco (Ingreso no causado)":"Nota Débito Banco (Gasto/Comisión/GMF no causado)"])}),X.length===0&&U.push(["Extracto Banco","N/A","","Sin partidas pendientes en extracto",0,0,"Al día","Al día"]);const G=l.utils.aoa_to_sheet(U);G["!cols"]=[{wch:15},{wch:12},{wch:15},{wch:25},{wch:30},{wch:16},{wch:16},{wch:35}],l.utils.book_append_sheet(D,G,"Partidas en Transito");const ne=(t.bank||"BANCO").replace(/[^a-zA-Z0-9]/g,"_"),A=(a||"").slice(0,7).replace("-",""),I=`Conciliacion_${ne}_${A}_PapelDeTrabajo.xlsx`;l.writeFile(D,I),showToast(`Archivo Excel exportado exitosamente: ${I}`,"success")}catch(f){showToast("Error exportando conciliación a Excel: "+f.message,"error")}}window.openBankReconConfigModal=Je;window.openAdjustmentNoteModal=Ke;window.renderConciliacion=he;window._normText=_e;window._renderColMapper=He;window._parseExcelDate=Ue;window._parsePdfText=Ge;window.openBankAccountsManager=nt;window._autoMapColumns=qe;window.openImportModal=ze;window._handleExcelFile=Ee;window._parseColNum=Ce;window.buildReconSuggestions=Oe;window._importRows=pe;window._renderImportStep1=Ae;window._removeImportRow=Xe;window._COL_KEYS=ye;window._renderImportPreview=Ie;window._parseSignedColNum=Te;window._daysDiff=Pe;window.openClearMovementsModal=Ve;window._doImport=Ye;window._importBankAccId=ve;window._asDateOnly=ke;window.openBankMovementForm=je;window.toggleRecon=it;window._textOverlap=Re;window.openCloseReconciliationModal=Ze;window.openReconciliationCertificateModal=Ne;window.openReconciliationsHistoryModal=Se;window.printReconciliationCertificate=Qe;window.downloadReconciliationPdf=et;window.exportReconciliationToExcel=Me;window.saveReconciliationDraft=Be;
