const Pe=[{name:"settings",label:"Configuración general"},{name:"treasury_settings",label:"Configuración de tesorería"},{name:"licenses",label:"Licencias"},{name:"geo_countries",label:"Países"},{name:"geo_departments",label:"Departamentos"},{name:"geo_municipalities",label:"Municipios"},{name:"branches",label:"Sucursales"},{name:"dian_resolutions",label:"Resoluciones DIAN"},{name:"exogena_concepts",label:"Conceptos de exógena"},{name:"financial_notes",label:"Notas financieras"},{name:"warehouses",label:"Bodegas / Almacenes"},{name:"cash_concepts",label:"Conceptos de caja / tesorería"},{name:"homologation_rules",label:"Reglas de homologación contable"},{name:"agenda_vencimientos",label:"Agenda de vencimientos tributarios"},{name:"account_types",label:"Tipos de cuenta contable"},{name:"accounts",label:"Plan único de cuentas (PUC)"},{name:"cost_centers",label:"Centros de costo"},{name:"third_parties",label:"Terceros (Clientes/Proveedores/Empleados)"},{name:"transaction_types",label:"Tipos de transacción"},{name:"users",label:"Usuarios y roles"},{name:"commission_rules",label:"Reglas de comisión"},{name:"niif_settings",label:"Configuración NIIF"},{name:"niif_policies",label:"Políticas contables NIIF"},{name:"niif_asset_categories",label:"Categorías de activos fijos NIIF"},{name:"niif_assets",label:"Activos fijos NIIF"},{name:"niif_asset_events",label:"Novedades y depreciaciones NIIF"},{name:"niif_asset_inventories",label:"Tomas físicas de activos NIIF"},{name:"niif_leases",label:"Arrendamientos NIIF 16"},{name:"products",label:"Productos y servicios"},{name:"product_components",label:"Componentes y listas de materiales"},{name:"inventory_stock",label:"Stock actual"},{name:"listas_precios",label:"Listas de precios"},{name:"precios_producto",label:"Precios de producto por lista"},{name:"transactions",label:"Transacciones y comprobantes"},{name:"tx_lines",label:"Líneas de movimiento contable"},{name:"payments",label:"Comprobantes de pago / Recibos de caja"},{name:"bank_accounts",label:"Cuentas bancarias"},{name:"bank_movements",label:"Movimientos bancarios"},{name:"payroll_periods",label:"Períodos de nómina"},{name:"payroll_lines",label:"Liquidación de nómina"},{name:"payroll_documents",label:"Documentos acumulados de nómina"},{name:"payroll_novelties",label:"Novedades de nómina"},{name:"electronic_payrolls",label:"Nómina electrónica DIAN"},{name:"einvoice_docs",label:"Documentos facturación electrónica"},{name:"electronic_documents",label:"Registro de documentos electrónicos"},{name:"electronic_document_items",label:"Ítems de documentos electrónicos"},{name:"electronic_document_taxes",label:"Impuestos de documentos electrónicos"},{name:"inventory_movements",label:"Movimientos de inventario"},{name:"inventory_movement_lines",label:"Detalle de movimientos de inventario"},{name:"purchase_invoices",label:"Facturas de compra"},{name:"purchase_invoice_lines",label:"Detalle de facturas de compra"},{name:"consignment_settlements",label:"Liquidaciones de consignación"},{name:"consignment_settlement_lines",label:"Detalle de consignaciones"},{name:"pos_registers",label:"Cajas registradoras POS"},{name:"pos_shifts",label:"Turnos POS"},{name:"invoices",label:"Facturas de venta / POS"},{name:"invoice_lines",label:"Detalle de facturas de venta"},{name:"sales_orders",label:"Pedidos de venta"},{name:"sales_order_lines",label:"Detalle de pedidos"},{name:"sales_reservations",label:"Reservas y cotizaciones"},{name:"sales_reservation_lines",label:"Detalle de reservas"},{name:"clientes",label:"Directorio de clientes de ventas"},{name:"spa_clients",label:"Clientes de estética / SPA"},{name:"pets",label:"Mascotas"},{name:"appointments",label:"Citas médicas / Agenda"},{name:"ph_properties",label:"Propiedades / Unidades PH"},{name:"ph_common_areas",label:"Zonas comunes PH"},{name:"ph_billing_concepts",label:"Conceptos de cobro PH"},{name:"ph_budgets",label:"Presupuestos PH"},{name:"ph_budget_lines",label:"Líneas de presupuesto PH"},{name:"ph_invoices",label:"Facturas PH"},{name:"ph_invoice_lines",label:"Detalle de facturas PH"},{name:"ph_reservations",label:"Reservas de zonas comunes PH"},{name:"ph_pqrs",label:"PQRS PH"},{name:"ph_individual_charges",label:"Cobros individuales PH"},{name:"inmo_properties",label:"Inmuebles"},{name:"inmo_contracts",label:"Contratos de arrendamiento"},{name:"inmo_invoices",label:"Facturas inmobiliarias"},{name:"inmo_invoice_lines",label:"Detalle de facturas inmobiliarias"},{name:"inmo_property_history",label:"Historial de inmuebles"},{name:"crm_deals",label:"Oportunidades CRM"},{name:"crm_interactions",label:"Interacciones CRM"},{name:"logistica_vehicles",label:"Vehículos de logística"},{name:"logistica_deliveries",label:"Despachos / Entregas"},{name:"logistica_delivery_lines",label:"Detalle de despachos"},{name:"imports",label:"Importaciones"},{name:"import_lines",label:"Detalle de importaciones"},{name:"audit_log",label:"Registro de auditoría"}],Me="2.0";let Ae=!1,ke=!1,De=!1,be=!1,me=!1,_e=!1,we=!1,dt=!1;function ce(u){if(typeof window.XLSX>"u"){showToast("La librería de Excel (XLSX) no se encuentra disponible","error");return}const l=window.XLSX,s=l.utils.book_new(),g=u.headers.map(a=>typeof a=="object"?a.key:a),v=l.utils.json_to_sheet(u.rows,{header:g});v["!cols"]=g.map(()=>({wch:24})),l.utils.book_append_sheet(s,v,u.sheetName||"Plantilla de Carga");const f=[["CAMPO / COLUMNA","REQUERIDO","TIPO / FORMATO","DESCRIPCIÓN Y VALORES PERMITIDOS","EJEMPLO"],...u.indications],d=l.utils.aoa_to_sheet(f);d["!cols"]=[{wch:25},{wch:14},{wch:22},{wch:70},{wch:35}],l.utils.book_append_sheet(s,d,"Indicaciones"),l.writeFile(s,`${u.filename}.xlsx`)}function qe(){ce({filename:"plantilla_carga_productos",sheetName:"Plantilla de Productos",headers:["codigo","nombre","tipo","unidad","presentacion","categoria","linea","iva","precio_base","precio_venta_2","precio_venta_3","costo","activo","unspsc","ean","peso","cajas_en_pallet","und_empaque","peso_x_und_empaque","descripcion","posicion_arancelaria","arancel_rate_default","pais_origen","marca","modelo","visto_bueno_required","visto_bueno_entidad","registro_sanitario","peso_neto","peso_bruto","largo_cm","ancho_cm","alto_cm","stock_min","stock_max","cuenta_ingresos","cuenta_costos","cuenta_inventarios","is_combo"],rows:[{codigo:"P-001",nombre:"Detergente Multiuso 1L",tipo:"BIEN",unidad:"94",presentacion:"Caja x 12",categoria:"Aseo",linea:"Hogar",iva:19,precio_base:12e3,precio_venta_2:11500,precio_venta_3:11e3,costo:8e3,activo:"Si",unspsc:"44121618",ean:"7702010123456",peso:1.2,cajas_en_pallet:10,und_empaque:12,peso_x_und_empaque:.1,descripcion:"Detergente líquido concentrado",posicion_arancelaria:"3402200000",arancel_rate_default:10,pais_origen:"Colombia",marca:"LimpiaMax",modelo:"PRO-1L",visto_bueno_required:"No",visto_bueno_entidad:"",registro_sanitario:"NSO-12345",peso_neto:1,peso_bruto:1.2,largo_cm:20,ancho_cm:15,alto_cm:10,stock_min:5,stock_max:100,cuenta_ingresos:"41350201",cuenta_costos:"61359501",cuenta_inventarios:"14350501",is_combo:"No"},{codigo:"S-002",nombre:"Servicio de Mantenimiento Preventivo",tipo:"SERVICIO",unidad:"WSD",presentacion:"",categoria:"Servicios",linea:"Soporte",iva:0,precio_base:15e4,precio_venta_2:0,precio_venta_3:0,costo:0,activo:"Si",unspsc:"72101500",ean:"",peso:"",cajas_en_pallet:"",und_empaque:"",peso_x_und_empaque:"",descripcion:"Inspección técnica anual",posicion_arancelaria:"",arancel_rate_default:"",pais_origen:"",marca:"",modelo:"",visto_bueno_required:"No",visto_bueno_entidad:"",registro_sanitario:"",peso_neto:"",peso_bruto:"",largo_cm:"",ancho_cm:"",alto_cm:"",stock_min:"",stock_max:"",cuenta_ingresos:"41350201",cuenta_costos:"",cuenta_inventarios:"",is_combo:"No"},{codigo:"P-003",nombre:"Materia Prima Granel (Kg)",tipo:"BIEN",unidad:"KGM",presentacion:"Saco x 25 Kg",categoria:"Insumos",linea:"Industrial",iva:5,precio_base:4500,precio_venta_2:4200,precio_venta_3:4e3,costo:3100,activo:"Si",unspsc:"12352100",ean:"",peso:25,cajas_en_pallet:40,und_empaque:1,peso_x_und_empaque:25,descripcion:"Insumo químico en polvo",posicion_arancelaria:"",arancel_rate_default:"",pais_origen:"Colombia",marca:"Quimic",modelo:"",visto_bueno_required:"No",visto_bueno_entidad:"",registro_sanitario:"",peso_neto:25,peso_bruto:25.2,largo_cm:50,ancho_cm:40,alto_cm:25,stock_min:10,stock_max:500,cuenta_ingresos:"41350201",cuenta_costos:"61359501",cuenta_inventarios:"14350501",is_combo:"No"}],indications:[["codigo","SÍ","Texto Alfanumérico","Código único de identificación del producto o servicio. Si el código ya existe, la información del producto será actualizada.","P-001"],["nombre","SÍ","Texto Libre","Nombre o descripción comercial completa del ítem.","Detergente Multiuso 1L"],["tipo","SÍ","Texto (BIEN / SERVICIO)","Indica la naturaleza del ítem. Valores válidos: BIEN (para bienes tangibles con control de inventario) o SERVICIO (servicios/honorarios).","BIEN"],["unidad","SÍ","Código DIAN UBL 2.1",`Código oficial de Unidad de Medida DIAN / UBL 2.1 (REQUERIDO). Catálogo oficial:
• 94: Unidad
• WSD: Servicio
• KGM: Kilogramo
• BX: Caja
• LTR: Litro
• MTR: Metro
• GRM: Gramo
• BO: Botella
• PK: Paquete
• DZN: Docena
• LBR: Libra
• MTK: Metro cuadrado
• MTQ: Metro cúbico
• GN: Galón bruto
• CZ: Combo
• SET: Set (Juego)
• TNE: Tonelada métrica`,"94"],["presentacion","NO","Texto Libre","Forma de presentación comercial del ítem.","Caja x 12 unidades"],["categoria","NO","Texto Libre","Categoría general de clasificación del catálogo.","Aseo"],["linea","NO","Texto Libre","Subgrupo o línea de producto.","Hogar"],["iva","NO","Número (0, 5, 19)","Tarifa del Impuesto a las Ventas aplicable. Si se omite, toma 0 por defecto.","19"],["precio_base","NO","Número Positivo","Precio de venta público principal (Tarifa 1 / General).","12000"],["precio_venta_2","NO","Número Positivo","Precio alternativo / Mayorista.","11500"],["precio_venta_3","NO","Número Positivo","Precio alternativo / Especial.","11000"],["costo","NO","Número Positivo","Costo unitario de adquisición o producción inicial.","8000"],["activo","NO","Texto (Si / No)","Estado del producto. Valores: Si o No (Si omitido, asume Si).","Si"],["unspsc","NO","Texto Numérico","Código de clasificación de bienes y servicios de Naciones Unidas (DIAN / Factura Electrónica).","44121618"],["ean","NO","Texto Numérico","Código de barras de producto (EAN-13 / UPC).","7702010123456"],["cuenta_ingresos","NO","Código PUC Auxiliar","Código de cuenta contable de ventas (clase 4). Debe existir como auxiliar activa.","41350201"],["cuenta_costos","NO","Código PUC Auxiliar","Código de cuenta contable de costos (clase 6). Debe existir como auxiliar activa.","61359501"],["cuenta_inventarios","NO","Código PUC Auxiliar","Código de cuenta contable de inventario (clase 14). Debe existir como auxiliar activa.","14350501"],["is_combo","NO","Texto (Si / No)","Indica si es un kit o producto compuesto.","No"]]})}async function He(){var i,n;if(!can("canWrite"))return showToast("No tienes permisos para importar productos","error");if(window._massProductsImportInProgress)return showToast("Importación en curso, espera...","warning");const u=["codigo","nombre","tipo","unidad"],l=["presentacion","categoria","linea","iva","precio_base","precio_venta_2","precio_venta_3","costo","activo","unspsc","ean","descripcion","is_combo"],s=["peso","cajas_en_pallet","und_empaque","peso_x_und_empaque","peso_neto","peso_bruto","largo_cm","ancho_cm","alto_cm","stock_min","stock_max","cuenta_ingresos","cuenta_costos","cuenta_inventarios","posicion_arancelaria","arancel_rate_default","pais_origen","marca","modelo","visto_bueno_required","visto_bueno_entidad","registro_sanitario","factor_margen","tipo_margen","regla_redondeo","auto_calc_precio"];openModal('<i class="fas fa-boxes-stacked mr-2" style="color:#CA8A04"></i>Carga masiva de productos',`<div class="mb-2">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>Excel (.xlsx/.xls)</strong> o <strong>CSV</strong> con los productos a registrar o actualizar.<br>
        Si el <strong>código</strong> ya existe, el producto será <strong>actualizado</strong>; si no existe, será <strong>creado</strong>.
      </p>
      <div class="rounded-xl p-3 mb-3 text-xs" style="background:#FEF9C3;border:1px solid #FDE68A">
        <p class="font-semibold mb-1" style="color:#CA8A04;text-transform:uppercase;letter-spacing:.05em">Columnas requeridas</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${u.map(r=>`<code class="px-2 py-0.5 rounded" style="background:#FEF3C7;color:#CA8A04">${r}</code>`).join("")}
        </div>
        <p class="font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Columnas opcionales (básicas y precios)</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${l.map(r=>`<code class="px-2 py-0.5 rounded" style="background:#F3F4F6;color:#6B7280">${r}</code>`).join("")}
        </div>
        <p class="font-semibold mb-1" style="color:#1E3A8A;text-transform:uppercase;letter-spacing:.05em">Columnas opcionales (logística e importaciones)</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${s.map(r=>`<code class="px-2 py-0.5 rounded" style="background:#E0F2FE;color:#0369A1">${r}</code>`).join("")}
        </div>
        <p class="text-[10.5px] mt-2" style="color:#CA8A04">
          <strong>tipo</strong>: BIEN o SERVICIO. <strong>unidad</strong>: 94 (Unidad), WSD (Servicio), KGM (Kg), BX (Caja), etc. <strong>iva</strong>: 0, 5, 19.
        </p>
      </div>
      <div id="mass-products-drop-zone" class="rounded-2xl border-2 border-dashed flex flex-col items-center justify-center py-10 cursor-pointer transition-all" style="border-color:#FDE68A;background:#FFFBEB">
        <i class="fas fa-cloud-arrow-up text-3xl mb-3" style="color:#9CA3AF"></i>
        <p class="text-sm font-medium" style="color:#374151">Arrastra tu archivo aquí o <span style="color:#CA8A04;text-decoration:underline">haz clic para seleccionar</span></p>
        <p class="text-xs mt-1" style="color:#9CA3AF">CSV · XLSX · XLS — máx. 8 MB</p>
        <input type="file" id="mass-products-file-input" accept=".csv,.xlsx,.xls" class="hidden">
      </div>
      <div id="mass-products-progress-wrap" class="hidden mt-4">
        <div class="w-full rounded-full h-2" style="background:#E5E7EB">
          <div id="mass-products-progress-bar" class="h-2 rounded-full transition-all" style="background:linear-gradient(90deg,#CA8A04,#7C3AED);width:0%"></div>
        </div>
        <p id="mass-products-progress-text" class="text-xs mt-2" style="color:#6B7280">Preparando...</p>
      </div>
      <div id="mass-products-preview" class="mt-4 hidden">
        <div class="flex items-center justify-between mb-2">
          <p class="text-sm font-semibold" style="color:#0D2137">Vista previa</p>
          <button class="btn btn-outline btn-sm" id="btn-mass-products-clear"><i class="fas fa-xmark mr-1"></i>Limpiar</button>
        </div>
        <div class="rounded-xl border overflow-hidden" style="border-color:#F0F0F0;max-height:320px;overflow-y:auto">
          <table class="data-table text-xs" id="mass-products-preview-table">
            <thead><tr>
              <th>#</th><th>Código</th><th>Nombre</th><th>Tipo</th><th>Unidad</th><th>IVA</th><th>Precio</th><th>Estado</th><th>Detalle</th>
            </tr></thead>
            <tbody id="mass-products-preview-body"></tbody>
          </table>
        </div>
        <div id="mass-products-summary" class="mt-2 text-xs" style="color:#6B7280"></div>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-products-run"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,!0);let g=[];const v=$("#mass-products-drop-zone"),f=$("#mass-products-file-input"),d=$("#btn-mass-products-run"),a=$("#btn-mass-products-clear"),w=()=>{var e;g=[],(e=$("#mass-products-preview"))==null||e.classList.add("hidden"),d==null||d.classList.add("hidden");const r=$("#mass-products-preview-body");r&&(r.innerHTML="");const t=$("#mass-products-summary");t&&(t.innerHTML=""),f&&(f.value="")},h=()=>{v&&(v.style.borderColor="#FDE68A",v.style.background="#FFFBEB")};v==null||v.addEventListener("click",()=>f==null?void 0:f.click()),v==null||v.addEventListener("dragover",r=>{r.preventDefault(),v.style.borderColor="#CA8A04",v.style.background="#FEF9C3"}),v==null||v.addEventListener("dragleave",()=>h()),v==null||v.addEventListener("drop",r=>{var e,p;r.preventDefault(),h();const t=(p=(e=r.dataTransfer)==null?void 0:e.files)==null?void 0:p[0];t&&m(t)}),f==null||f.addEventListener("change",()=>{var t;const r=(t=f.files)==null?void 0:t[0];r&&m(r)}),(i=$("#btn-mass-assets-modal-tpl"))==null||i.addEventListener("click",re),(n=$("#btn-mass-assets-modal-tpl"))==null||n.addEventListener("click",re),a==null||a.addEventListener("click",w),d==null||d.addEventListener("click",()=>mt(g));async function m(r){if(r.size>8*1024*1024)return showToast("El archivo supera el límite de 8 MB","error");const t=String(r.name.split(".").pop()||"").toLowerCase();let e=[];try{if(t==="csv")e=le(await r.text());else if(t==="xlsx"||t==="xls"){const p=ie(await r.arrayBuffer());e=Array.isArray(p)?p:(p==null?void 0:p.rows)||[]}else return showToast("Formato no soportado. Usa CSV, XLSX o XLS.","error")}catch(p){return showToast(`Error al leer el archivo: ${p.message}`,"error")}if(!e.length)return showToast("El archivo no contiene datos","warning");g=await pt(e),ut(g)}}async function pt(u){const[l,s]=await Promise.all([pb.listAll("products",{}),API.getDefaultProductAccountingAndTaxConfig().catch(()=>null)]),g=new Map(l.map(n=>[String(n.code||"").toUpperCase(),n])),v=new Set(["BIEN","SERVICIO"]),f=typeof PRODUCT_UNITS<"u"?PRODUCT_UNITS:[],d=new Set(Array.isArray(f)&&f.length>0&&typeof f[0]=="object"?f.map(n=>n.code):f),a=new Set([0,5,19]),w=await pb.listAll("accounts",{}),h=new Map(w.map(n=>[String(n.code||"").trim(),n.id])),m=new Set(w.map(n=>n.id)),i=n=>n?m.has(n)?n:h.get(n)||"":"";return u.map((n,r)=>{const t=r+2,e=(...M)=>{for(const O of M){const T=n[Ce(O)];if(T!==void 0&&String(T).trim()!=="")return String(T).trim()}return""},p=e("codigo","code","código").toUpperCase(),b=e("nombre","name"),x=e("tipo","type").toUpperCase(),y=e("unidad","unit").toUpperCase(),D=e("iva","iva_rate","tarifa_iva"),F=Number(D!==""?D:(s==null?void 0:s.defaultIvaRate)??19),c=e("activo","active","estado").toLowerCase(),A=!/^(no|0|false|inactivo|inactiva)$/i.test(c),o=e("visto_bueno_required","visto_bueno_req","visto_bueno").toLowerCase(),_=/^(si|sí|yes|1|true)$/i.test(o),C=e("is_combo","combo","es_combo").toLowerCase(),k=/^(si|sí|yes|1|true)$/i.test(C);if(!p)return{ok:!1,rowNo:t,error:`Fila ${t}: falta código`};if(!b)return{ok:!1,rowNo:t,error:`Fila ${t}: falta nombre`};if(!v.has(x))return{ok:!1,rowNo:t,error:`Fila ${t}: tipo inválido (${x})`};if(!d.has(y))return{ok:!1,rowNo:t,error:`Fila ${t}: unidad inválida (${y}). Use códigos DIAN: 94, KGM, WSD, BX, etc.`};if(!a.has(F))return{ok:!1,rowNo:t,error:`Fila ${t}: IVA inválido (${F})`};const E=toNullableNumber(e("largo_cm")),B=toNullableNumber(e("ancho_cm")),I=toNullableNumber(e("alto_cm")),P=[E,B,I],z=P.filter(M=>M!=null&&Number(M)>0).length;if(P.some(M=>M!=null&&Number(M)<0))return{ok:!1,rowNo:t,error:`Fila ${t}: Largo, Ancho y Alto no pueden ser negativos.`};if(z>0&&z<3)return{ok:!1,rowNo:t,error:`Fila ${t}: Para cubicaje debes diligenciar Largo, Ancho y Alto completos; o dejar los tres vacíos.`};const L={code:p,name:b,type:x,unit:y,presentacion:e("presentacion"),categoria:e("categoria"),linea:e("linea"),iva_rate:F,base_price:parseFloat(e("precio_base"))||0,precio_venta_2:toNullableNumber(e("precio_venta_2")),precio_venta_3:toNullableNumber(e("precio_venta_3")),cost_price:parseFloat(e("costo"))||0,active:A,unspsc_code:e("unspsc"),ean_code:e("ean"),peso:toNullableNumber(e("peso")),cajas_en_pallet:toNullableNumber(e("cajas_en_pallet")),und_empaque:toNullableNumber(e("und_empaque")),peso_x_und_empaque:toNullableNumber(e("peso_x_und_empaque")),description:e("descripcion"),posicion_arancelaria:e("posicion_arancelaria","posicion_arancelaria_default"),arancel_rate_default:toNullableNumber(e("arancel_rate_default","arancel_rate")),pais_origen:e("pais_origen"),marca:e("marca"),modelo:e("modelo"),visto_bueno_required:_,visto_bueno_entidad:e("visto_bueno_entidad"),registro_sanitario:e("registro_sanitario"),peso_neto:toNullableNumber(e("peso_neto")),peso_bruto:toNullableNumber(e("peso_bruto")),largo_cm:E,ancho_cm:B,alto_cm:I,stock_min:toNullableNumber(e("stock_min")),stock_max:toNullableNumber(e("stock_max")),income_account_id:i(e("cuenta_ingresos","cuenta_ingreso","income_account"))||(s==null?void 0:s.incomeAccountId)||"",cost_account_id:i(e("cuenta_costos","cuenta_costo","cost_account"))||(s==null?void 0:s.costAccountId)||"",inventory_account_id:x==="BIEN"&&(i(e("cuenta_inventarios","cuenta_inventario","inventory_account"))||(s==null?void 0:s.inventoryAccountId))||"",is_combo:k,margin_factor:toNullableNumber(e("factor_margen","margin_factor")),margin_type:e("tipo_margen","margin_type")||"MARKUP_COST",rounding_type:e("regla_redondeo","rounding_type")||"NEAREST_100",auto_calc_price:String(e("auto_calc_precio","auto_calc_price")).trim().toLowerCase()==="si"||String(e("auto_calc_precio","auto_calc_price")).trim().toLowerCase()==="true"},N=g.has(p);return{ok:!0,rowNo:t,code:p,name:b,type:x,unit:y,iva:F,price:L.base_price,active:A,mode:N?"update":"create",existingId:N?g.get(p).id:null,payload:L}})}function ut(u){const l=$("#mass-products-preview"),s=$("#mass-products-preview-body"),g=$("#mass-products-summary"),v=$("#btn-mass-products-run");if(!l||!s||!g||!v)return;const f=u.filter(a=>a.ok),d=u.filter(a=>!a.ok);s.innerHTML=u.map(a=>a.ok?`<tr>
        <td>${a.rowNo}</td>
        <td><span class="font-semibold" style="color:#CA8A04">${esc(a.code)}</span></td>
        <td>${esc(a.name)}</td>
        <td>${esc(a.type)}</td>
        <td>${esc(a.unit)}</td>
        <td>${a.iva}</td>
        <td>${fmt(a.price)}</td>
        <td><span class="badge ${a.active?"badge-green":"badge-gray"}">${a.active?"Activo":"Inactivo"}</span></td>
        <td><span class="badge ${a.mode==="update"?"badge-orange":"badge-blue"}">${a.mode==="update"?"Actualizar":"Crear"}</span></td>
      </tr>`:`<tr style="background:#FFF7F7">
      <td>${a.rowNo}</td>
      <td colspan="7" class="text-xs" style="color:#EF4444">${esc(a.error||"Error")}</td>
      <td><span class="badge badge-red">Error</span></td>
    </tr>`).join(""),g.innerHTML=`<span style="color:${d.length?"#B91C1C":"#166534"}">
    ${u.length} fila(s): ${f.length} válida(s), ${d.length} con error.
    ${d.length?"Las filas con error serán omitidas.":"Listo para ejecutar."}
  </span>`,l.classList.remove("hidden"),f.length?v.classList.remove("hidden"):v.classList.add("hidden")}async function mt(u){if(window._massProductsImportInProgress)return;const l=(u||[]).filter(m=>m.ok&&m.payload);if(!l.length)return showToast("No hay filas válidas para importar","warning");window._massProductsImportInProgress=!0;const s=$("#btn-mass-products-run"),g=$("#mass-products-progress-wrap"),v=$("#mass-products-progress-bar"),f=$("#mass-products-progress-text");s&&(s.disabled=!0,s.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Importando...'),g==null||g.classList.remove("hidden");let d=0,a=0,w=0;const h=[];try{for(let m=0;m<l.length;m++){const i=l[m],n=m/l.length*100;v&&(v.style.width=`${n}%`),f&&(f.textContent=`Procesando ${m+1} de ${l.length}: ${i.code}`);try{i.mode==="update"&&i.existingId?(await pb.update("products",i.existingId,i.payload),a++):(await pb.create("products",i.payload),d++)}catch(r){w++,h.push(`Fila ${i.rowNo} (${i.code}): ${r.message}`)}}v&&(v.style.width="100%"),f&&(f.textContent="Proceso finalizado"),await API.logAudit("IMPORT","products","bulk",`${d} creados, ${a} actualizados, ${w} con error`),h.length&&console.warn("[CargaMasivaProductos] Errores:",h),showToast(`Carga completada: ${d} creados, ${a} actualizados${w?`, ${w} con error`:""}`,w?"warning":"success",5500),ee(),closeModal()}finally{window._massProductsImportInProgress=!1,s&&(s.disabled=!1,s.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar carga')}}function re(){ce({filename:"plantilla_carga_activos_fijos",sheetName:"Catálogo de Activos Fijos",headers:["codigo","nombre","categoria","costo","es_depreciable","depreciacion_inmediata_50uvt","vida_util_niif","vida_util_fiscal","valor_residual","metodo_depreciacion","depr_acum_inicial_niif","depr_acum_inicial_fiscal","periodo_corte_depreciacion","centro_costos","responsable","proveedor","ubicacion","fecha_compra","fecha_puesta_servicio","factura_numero","marca","modelo","serie","placa_qr","estado","activo_padre"],rows:[{codigo:"ACT-001",nombre:"Portátil Lenovo ThinkPad E14 Gen 4 Core i7 16GB",categoria:"COMP",costo:485e4,es_depreciable:"SI",depreciacion_inmediata_50uvt:"NO",vida_util_niif:60,vida_util_fiscal:60,valor_residual:485e3,metodo_depreciacion:"linea_recta",depr_acum_inicial_niif:0,depr_acum_inicial_fiscal:0,periodo_corte_depreciacion:"2025-12",centro_costos:"ADM-01",responsable:"admin@empresa.com",proveedor:"900123456",ubicacion:"Sede Principal - Oficina 302",fecha_compra:"2025-01-15",fecha_puesta_servicio:"2025-02-01",factura_numero:"FE-10892",marca:"Lenovo",modelo:"ThinkPad E14 Gen 4",serie:"PF-4X9901Z",placa_qr:"PLACA-001",estado:"activo",activo_padre:""},{codigo:"VEH-002",nombre:"Camioneta Changan Deepal S05 Eléctrica",categoria:"VEH",costo:13399e4,es_depreciable:"SI",depreciacion_inmediata_50uvt:"NO",vida_util_niif:60,vida_util_fiscal:60,valor_residual:1e6,metodo_depreciacion:"linea_recta",depr_acum_inicial_niif:6649500,depr_acum_inicial_fiscal:6649500,periodo_corte_depreciacion:"2025-12",centro_costos:"LOG-01",responsable:"",proveedor:"890987654",ubicacion:"Parqueadero Parque Industrial Sede Norte",fecha_compra:"2024-08-10",fecha_puesta_servicio:"2024-08-20",factura_numero:"FAC-88934",marca:"Foton",modelo:"Aumark BJ1051",serie:"9FB4887321049",placa_qr:"WXZ-456",estado:"activo",activo_padre:""},{codigo:"MAQ-003",nombre:"Compresor Industrial de Tornillo 15 HP con Tanque 500L",categoria:"MAQ",costo:32e6,es_depreciable:"SI",depreciacion_inmediata_50uvt:"NO",vida_util_niif:120,vida_util_fiscal:120,valor_residual:0,metodo_depreciacion:"linea_recta",centro_costos:"PROD-01",responsable:"",proveedor:"",ubicacion:"Planta de Operaciones - Nave A",fecha_compra:"2024-11-05",fecha_puesta_servicio:"2024-11-15",factura_numero:"FE-7762",marca:"Schulz",modelo:"SRP 4015",serie:"SC-998822",placa_qr:"MAQ-003",estado:"activo",activo_padre:""}],indications:[["codigo","SÍ","Texto Alfanumérico","Código o placa de inventario única del activo. Si ya existe en el sistema, la ficha del activo será ACTUALIZADA; si no existe, será CREADO.","ACT-001"],["nombre","SÍ","Texto Libre","Descripción o nombre comercial completo del activo fijo.","Portátil Lenovo ThinkPad E14 Gen 4"],["categoria","SÍ","Código o Nombre","Código (ej: COMP, VEH, MAQ) o nombre de la Categoría de Activos Fijos existente en el módulo NIIF.","COMP"],["costo","SÍ","Número Positivo (> 0)","Costo histórico de adquisición del activo en pesos colombianos ($ COP).","4850000"],["es_depreciable","NO (Default: SI)","Texto (SI/NO)","Indica si el activo es depreciable. Si es NO (terrenos, lotes, obras de arte), no genera cuota contable.","SI"],["depreciacion_inmediata_50uvt","NO (Default: NO)","Texto (SI/NO)","Depreciación acelerada al 100% en el mismo mes de compra para activos de menor cuantía (Costo <= 50 UVT, Art. 1.2.1.18.5 DUR 1625/2016). Si es SI y supera 50 UVT, se rechazará la fila.","NO"],["vida_util_niif","NO (Auto)","Número Entero (Meses)","Vida útil contable bajo NIIF en meses. Si se omite, toma la vida útil por defecto de la categoría.","60"],["vida_util_fiscal","NO (Auto)","Número Entero (Meses)","Vida útil tributaria fiscal en meses (Estatuto Tributario Art. 137). Si se omite, toma la de la categoría o la vida útil NIIF.","60"],["valor_residual","NO (Auto)","Número (>= 0)","Valor de salvamento o residual NIIF ($ COP). Si se omite, se calcula con el % por defecto de la categoría o 0.","485000"],["metodo_depreciacion","NO","Texto","Método de cálculo. Valores admitidos: linea_recta, saldos_decrecientes, unidades_produccion (Default: linea_recta).","linea_recta"],["depr_acum_inicial_niif","NO (Opcional)","Número (>= 0)","Depreciación acumulada contable al corte de migración/saldo inicial (ej: dic/2025). Alícuota individual de esta placa.","6649500"],["depr_acum_inicial_fiscal","NO (Opcional)","Número (>= 0)","Depreciación acumulada tributaria fiscal al corte. Si se omite, toma el valor NIIF.","6649500"],["periodo_corte_depreciacion","NO (Opcional)","Texto AAAA-MM","Periodo contable del saldo inicial (ej: 2025-12). GRAVY calculará cuotas pendientes a partir del mes siguiente.","2025-12"],["centro_costos","NO","Código o Nombre","Código o nombre del Centro de Costos registrado en GRAVY (ej: ADM-01, 01, Ventas).","ADM-01"],["responsable","NO","Email, Cédula o Nombre","Usuario responsable o custodio del activo registrado en el sistema.","admin@empresa.com"],["proveedor","NO","NIT o Documento","Número de identificación o NIT del proveedor en el directorio de terceros.","900123456"],["ubicacion","NO","Texto Libre","Ubicación física del bien (oficina, piso, bodega, sede).","Sede Principal - Oficina 302"],["fecha_compra","NO","Fecha (YYYY-MM-DD)","Fecha de adquisición de la factura de compra. Los activos deprecian proporcionalmente por días calendario en el mes de compra/servicio.","2025-01-15"],["fecha_puesta_servicio","NO","Fecha (YYYY-MM-DD)","Fecha de puesta en marcha o inicio de depreciación. Si se define, rige la proporción de días del primer mes (NIC 16). Si se omite, toma la fecha de compra.","2025-02-01"],["factura_numero","NO","Texto","Número de factura o documento de soporte de la compra.","FE-10892"],["marca","NO","Texto","Marca del fabricante del equipo o vehículo.","Lenovo"],["modelo","NO","Texto","Modelo específico del bien.","ThinkPad E14 Gen 4"],["serie","NO","Texto","Número de serie de fábrica o chasis.","PF-4X9901Z"],["placa_qr","NO","Texto","Identificador de placa metálica, código de barras o QR físico. Si se omite, toma el código del activo.","PLACA-001"],["estado","NO","Texto","Estado operativo: activo, suspendido, en reparacion, retirado, vendido (Default: activo).","activo"],["activo_padre","NO","Código Alfanumérico","Código del activo principal si este ítem es una parte, accesorio o componente capitalizable.",""]]})}async function Ge(u){var n,r;if(!can("canWrite"))return showToast("No tienes permisos para registrar o importar activos fijos","error");if(window._massFixedAssetsImportInProgress)return showToast("Importación de activos en curso, por favor espera...","warning");const l=["codigo","nombre","categoria","costo"],s=["es_depreciable","depreciacion_inmediata_50uvt","vida_util_niif","vida_util_fiscal","valor_residual","metodo_depreciacion","depr_acum_inicial_niif","depr_acum_inicial_fiscal","periodo_corte_depreciacion","centro_costos"],g=["responsable","proveedor","ubicacion","fecha_compra","fecha_puesta_servicio","factura_numero","marca","modelo","serie","placa_qr","estado","activo_padre"];openModal('<i class="fas fa-boxes-stacked mr-2" style="color:#059669"></i>Carga masiva de activos fijos',`<div class="mb-2">
      <div class="flex items-center justify-between mb-3">
        <p class="text-sm" style="color:#374151">
          Carga un archivo <strong>Excel (.xlsx/.xls)</strong> o <strong>CSV</strong> con el catálogo de activos fijos.<br>
          Si el <strong>código/placa</strong> ya existe, el activo será <strong>actualizado</strong>; si no existe, será <strong>creado</strong>.
        </p>
        <button type="button" class="btn btn-outline btn-xs whitespace-nowrap ml-2" id="btn-mass-assets-modal-tpl" style="color:#059669;border-color:#A7F3D0">
          <i class="fas fa-file-excel mr-1 text-emerald-600"></i>Descargar plantilla
        </button>
      </div>
      <div class="rounded-xl p-3 mb-3 text-xs" style="background:#ECFDF5;border:1px solid #A7F3D0">
        <p class="font-semibold mb-1" style="color:#059669;text-transform:uppercase;letter-spacing:.05em">Columnas requeridas</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${l.map(t=>`<code class="px-2 py-0.5 rounded font-mono font-semibold" style="background:#D1FAE5;color:#047857">${t}</code>`).join("")}
        </div>
        <p class="font-semibold mb-1" style="color:#1E3A8A;text-transform:uppercase;letter-spacing:.05em">Columnas financieras y depreciación (opcionales / con defaults de categoría)</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${s.map(t=>`<code class="px-2 py-0.5 rounded font-mono" style="background:#DBEAFE;color:#1D4ED8">${t}</code>`).join("")}
        </div>
        <p class="font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Columnas administrativas, técnicas y custodia (opcionales)</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${g.map(t=>`<code class="px-2 py-0.5 rounded font-mono" style="background:#F3F4F6;color:#4B5563">${t}</code>`).join("")}
        </div>
        <p class="text-[11px] mt-2" style="color:#065F46">
          <strong>Categoría</strong>: Código (ej: COMP, VEH) o nombre de categoría NIIF. 
          <strong>Fechas</strong>: Formato YYYY-MM-DD. 
          <strong>Valores monetarios</strong>: Cifras numéricas sin puntos de mil ni signos de peso.
          <br><strong>Saldos Iniciales de Depreciación</strong>: Usa <code>depr_acum_inicial_niif</code>, <code>depr_acum_inicial_fiscal</code> y <code>periodo_corte_depreciacion</code> (ej: <code>2025-12</code>) para conciliar saldos históricos previos.
        </p>
      </div>

      <div id="mass-assets-drop-zone" class="rounded-2xl border-2 border-dashed flex flex-col items-center justify-center py-10 cursor-pointer transition-all" style="border-color:#A7F3D0;background:#F0FDF4">
        <i class="fas fa-cloud-arrow-up text-3xl mb-3" style="color:#10B981"></i>
        <p class="text-sm font-medium" style="color:#374151">Arrastra tu archivo aquí o <span style="color:#059669;text-decoration:underline">haz clic para seleccionar</span></p>
        <p class="text-xs mt-1" style="color:#9CA3AF">CSV · XLSX · XLS — máx. 8 MB</p>
        <input type="file" id="mass-assets-file-input" accept=".csv,.xlsx,.xls" class="hidden">
      </div>

      <div id="mass-assets-progress-wrap" class="hidden mt-4">
        <div class="w-full rounded-full h-2" style="background:#E5E7EB">
          <div id="mass-assets-progress-bar" class="h-2 rounded-full transition-all" style="background:linear-gradient(90deg,#059669,#2563EB);width:0%"></div>
        </div>
        <p id="mass-assets-progress-text" class="text-xs mt-2" style="color:#6B7280">Preparando...</p>
      </div>

      <div id="mass-assets-preview" class="mt-4 hidden">
        <div class="flex items-center justify-between mb-2">
          <p class="text-sm font-semibold" style="color:#0D2137">Vista previa</p>
          <button class="btn btn-outline btn-sm" id="btn-mass-assets-clear"><i class="fas fa-xmark mr-1"></i>Limpiar</button>
        </div>
        <div class="rounded-xl border overflow-hidden" style="border-color:#F0F0F0;max-height:320px;overflow-y:auto">
          <table class="data-table text-xs" id="mass-assets-preview-table">
            <thead><tr>
              <th>#</th><th>Código</th><th>Activo</th><th>Categoría</th><th>Costo</th><th>Vida NIIF</th><th>Depr. Inicial</th><th>Periodo Corte</th><th>Centro Costo</th><th>Estado</th><th>Acción</th>
            </tr></thead>
            <tbody id="mass-assets-preview-body"></tbody>
          </table>
        </div>
        <div id="mass-assets-summary" class="mt-2 text-xs" style="color:#6B7280"></div>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-assets-run" style="background:#059669;border-color:#059669"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,!0);let v=[];const f=$("#mass-assets-drop-zone"),d=$("#mass-assets-file-input"),a=$("#btn-mass-assets-run"),w=$("#btn-mass-assets-clear"),h=()=>{var p;v=[],(p=$("#mass-assets-preview"))==null||p.classList.add("hidden"),a==null||a.classList.add("hidden");const t=$("#mass-assets-preview-body");t&&(t.innerHTML="");const e=$("#mass-assets-summary");e&&(e.innerHTML=""),d&&(d.value="")},m=()=>{f&&(f.style.borderColor="#A7F3D0",f.style.background="#F0FDF4")};f==null||f.addEventListener("click",()=>d==null?void 0:d.click()),f==null||f.addEventListener("dragover",t=>{t.preventDefault(),f.style.borderColor="#059669",f.style.background="#D1FAE5"}),f==null||f.addEventListener("dragleave",()=>m()),f==null||f.addEventListener("drop",t=>{var p,b;t.preventDefault(),m();const e=(b=(p=t.dataTransfer)==null?void 0:p.files)==null?void 0:b[0];e&&i(e)}),d==null||d.addEventListener("change",()=>{var e;const t=(e=d.files)==null?void 0:e[0];t&&i(t)}),(n=$("#btn-mass-assets-modal-tpl"))==null||n.addEventListener("click",re),(r=$("#btn-mass-assets-modal-tpl"))==null||r.addEventListener("click",re),w==null||w.addEventListener("click",h),a==null||a.addEventListener("click",()=>gt(v,u==null?void 0:u.onComplete));async function i(t){if(t.size>8*1024*1024)return showToast("El archivo supera el límite permitido de 8 MB","error");const e=String(t.name.split(".").pop()||"").toLowerCase();let p=[];try{if(e==="csv")p=le(await t.text());else if(e==="xlsx"||e==="xls"){const b=ie(await t.arrayBuffer());p=Array.isArray(b)?b:(b==null?void 0:b.rows)||[]}else return showToast("Formato no soportado. Debe ser CSV, XLSX o XLS.","error")}catch(b){return showToast(`Error al leer el archivo: ${b.message}`,"error")}if(!p.length)return showToast("El archivo no contiene filas de datos","warning");v=await bt(p),ft(v)}}async function bt(u){const[l,s,g,v,f]=await Promise.all([pb.listAll("niif_assets",{}),pb.listAll("niif_asset_categories",{}),pb.listAll("cost_centers",{}),pb.listAll("third_parties",{}),pb.listAll("users",{})]),d=new Map(l.map(b=>[String(b.code||"").trim().toUpperCase(),b])),a=new Map,w=new Map;for(const b of s)b.code&&a.set(String(b.code).trim().toUpperCase(),b),b.name&&w.set(String(b.name).trim().toUpperCase(),b);const h=new Map,m=new Map;for(const b of g)b.code&&h.set(String(b.code).trim().toUpperCase(),b),b.name&&m.set(String(b.name).trim().toUpperCase(),b);const i=new Map,n=new Map;for(const b of v){const x=String(b.doc_number||"").replace(/[^0-9a-zA-Z]/g,"").toUpperCase();x&&i.set(x,b),b.name&&n.set(String(b.name).trim().toUpperCase(),b)}const r=new Map,t=new Map;for(const b of f)b.email&&r.set(String(b.email).trim().toLowerCase(),b),b.name&&t.set(String(b.name).trim().toUpperCase(),b);const e=new Set(["linea_recta","saldos_decrecientes","unidades_produccion"]),p=b=>{if(!b)return null;if(b instanceof Date&&!isNaN(b.getTime()))return b.toISOString().split("T")[0];const x=String(b).trim();if(!x)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(x))return x;const y=x.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);if(y){const F=y[1].padStart(2,"0"),c=y[2].padStart(2,"0");return`${y[3]}-${c}-${F}`}const D=Number(x);if(!isNaN(D)&&D>2e4&&D<9e4){const c=Math.floor(D-25569)*86400;return new Date(c*1e3).toISOString().split("T")[0]}return x};return u.map((b,x)=>{const y=x+2,D=(...Y)=>{for(const W of Y){const oe=b[Ce(W)];if(oe!==void 0&&String(oe).trim()!=="")return String(oe).trim()}return""},F=D("codigo","code","placa","código").toUpperCase(),c=D("nombre","name","descripcion","descripción"),A=D("categoria","category","categoría","cat"),o=D("costo","cost","costo_adquisicion","valor");if(!F)return{ok:!1,rowNo:y,error:`Fila ${y}: Falta el código o placa del activo.`};if(!c)return{ok:!1,rowNo:y,error:`Fila ${y}: Falta el nombre del activo.`};if(!A)return{ok:!1,rowNo:y,error:`Fila ${y}: Falta especificar la categoría del activo.`};const _=parseFloat(o.replace(/[^0-9.-]/g,""));if(isNaN(_)||_<=0)return{ok:!1,rowNo:y,error:`Fila ${y}: Costo de adquisición inválido (${o}). Debe ser un número mayor a cero.`};const C=A.toUpperCase(),k=a.get(C)||w.get(C);if(!k)return{ok:!1,rowNo:y,error:`Fila ${y}: La categoría "${A}" no existe en la parametrización NIIF.`};const E=d.get(F),B=E?"update":"create",I=D("es_depreciable","depreciable","is_depreciable").toLowerCase().trim();let P=!0;I==="no"||I==="false"||I==="0"?P=!1:E&&I===""&&(P=E.is_depreciable!==!1);const z=D("vida_util_niif","useful_life_niif","vida_niif","meses_niif");let S=P?z?parseInt(z,10):k.useful_life_niif_default||60:(E==null?void 0:E.useful_life_niif)||120;(isNaN(S)||S<=0)&&(S=60);const L=D("vida_util_fiscal","useful_life_fiscal","vida_fiscal","meses_fiscal");let N=P?L?parseInt(L,10):k.useful_life_fiscal_default||S:(E==null?void 0:E.useful_life_fiscal)||S;(isNaN(N)||N<=0)&&(N=S);const M=D("valor_residual","residual_value","salvamento");let O=0;P&&(M!==""?O=parseFloat(M.replace(/[^0-9.-]/g,""))||0:k.residual_value_percent_default?O=Math.round(_*(k.residual_value_percent_default/100)):E&&(O=E.residual_value||0));const T=D("depr_acum_inicial_niif","saldo_inicial_depr_niif","depr_inicial_niif","depr_inicial","initial_depreciation_niif"),j=D("depr_acum_inicial_fiscal","saldo_inicial_depr_fiscal","depr_inicial_fiscal","initial_depreciation_fiscal");let H=0,G=0;P&&(T!==""?H=parseFloat(T.replace(/[^0-9.-]/g,""))||0:E&&(H=Number(E.initial_depreciation_niif)||0),j!==""?G=parseFloat(j.replace(/[^0-9.-]/g,""))||0:T!==""?G=H:E&&(G=Number(E.initial_depreciation_fiscal)||H));const U=D("periodo_corte_depreciacion","periodo_corte","ultimo_periodo_depr","ultimo_cierre","last_depreciation_period").trim();let V=null;if(P)if(U)if(/^\d{4}-\d{2}$/.test(U))V=U;else if(/^\d{4}[\/\-]\d{1,2}/.test(U)){const Y=U.split(/[\/\-]/);V=`${Y[0]}-${Y[1].padStart(2,"0")}`}else if(/^\d{1,2}[\/\-]\d{4}/.test(U)){const Y=U.split(/[\/\-]/);V=`${Y[1]}-${Y[0].padStart(2,"0")}`}else{const Y=p(U);Y&&(V=Y.substring(0,7))}else H>0||G>0?V=(E==null?void 0:E.last_depreciation_period)||"2025-12":E!=null&&E.last_depreciation_period&&(V=E.last_depreciation_period);let R=D("metodo_depreciacion","depreciation_method","metodo").toLowerCase().replace(/\s+/g,"_");(!R||!e.has(R))&&(R=k.depreciation_method_default||"linea_recta");let X=null,J="—";const ae=D("centro_costos","cost_center","centro_costo","cc");if(ae){const Y=ae.toUpperCase(),W=h.get(Y)||m.get(Y);W&&(X=W.id,J=W.code||W.name)}let ne=null;const K=D("responsable","owner","custodio","empleado");if(K){const Y=r.get(K.toLowerCase()),W=t.get(K.toUpperCase()),oe=Y||W;oe&&(ne=oe.id)}let Te=null;const Ee=D("proveedor","provider","tercero","nit");if(Ee){const Y=Ee.replace(/[^0-9a-zA-Z]/g,"").toUpperCase(),W=i.get(Y)||n.get(Ee.toUpperCase());W&&(Te=W.id)}let $e=null;const Fe=D("activo_padre","parent_asset","componente_de").toUpperCase();Fe&&d.has(Fe)&&($e=d.get(Fe).id);const xe=p(D("fecha_compra","purchase_date","fecha_factura","fecha_adquisicion")),Ne=p(D("fecha_puesta_servicio","start_service_date","puesta_en_servicio","fecha_servicio"))||xe,de=D("depreciacion_inmediata_50uvt","depreciacion_inmediata","is_immediate_depreciation","menor_cuantia_50uvt").toLowerCase().trim();let pe=!1;if(P&&((de==="si"||de==="sí"||de==="true"||de==="1"||de===""&&(E!=null&&E.is_immediate_depreciation))&&(pe=!0),pe)){const Y=window.getUvtForDateOrYear,oe=(typeof Y=="function"?Y(xe||Ne):52374)*50;if(_>oe)return{ok:!1,rowNo:y,error:`Fila ${y}: El activo "${F}" tiene deprec. inmediata <= 50 UVT en SI, pero su costo ($ ${_.toLocaleString("es-CO")}) supera el tope normativo de 50 UVT ($ ${oe.toLocaleString("es-CO")}).`};S=1,N=1,O=0}const he=D("estado","status").toLowerCase().trim();let Q="active";/^(suspendido|suspendida|suspended)$/i.test(he)?Q="suspended":/^(reparacion|en reparacion|en_reparacion|in_repair)$/i.test(he)?Q="in_repair":/^(retirado|retirada|baja|dado de baja|retired)$/i.test(he)?Q="retired":/^(vendido|vendida|sold)$/i.test(he)&&(Q="sold");const ze=Q!=="retired",Se={code:F,name:c,category_id:k.id,cost:_,is_depreciable:P,is_immediate_depreciation:pe,useful_life_niif:S,useful_life_fiscal:N,residual_value:O,initial_depreciation_niif:H,initial_depreciation_fiscal:G,last_depreciation_period:V,depreciation_method:P?R:"linea_recta",cost_center_id:X,owner_id:ne,provider_id:Te,parent_asset_id:$e,location:D("ubicacion","location"),invoice_number:D("factura_numero","invoice_number","nro_factura","factura"),invoice_date:xe,purchase_date:xe,start_service_date:Ne,brand:D("marca","brand"),model:D("modelo","model"),serial_number:D("serie","serial_number","serial"),qr_code:D("placa_qr","qr_code","placa")||F,status:Q,active:ze};return{ok:!0,rowNo:y,code:F,name:c,category:k.name,cost:_,is_depreciable:P,is_immediate_depreciation:pe,useful_life_niif:S,initial_depreciation_niif:H,last_depreciation_period:V,costCenterDisplay:J,status:Q,mode:B,existingId:E?E.id:null,payload:Se}})}function ft(u){const l=$("#mass-assets-preview"),s=$("#mass-assets-preview-body"),g=$("#mass-assets-summary"),v=$("#btn-mass-assets-run");if(!l||!s||!g||!v)return;const f=u.filter(w=>w.ok),d=u.filter(w=>!w.ok),a={active:'<span class="badge badge-green">Activo</span>',suspended:'<span class="badge badge-gray">Suspendido</span>',in_repair:'<span class="badge badge-orange">Reparación</span>',retired:'<span class="badge badge-red">Retirado</span>',sold:'<span class="badge badge-blue">Vendido</span>'};s.innerHTML=u.map(w=>w.ok?`<tr>
        <td>${w.rowNo}</td>
        <td><strong class="font-mono text-indigo-900">${esc(w.code)}</strong></td>
        <td><div class="font-medium text-gray-800 text-xs">${esc(w.name)}</div></td>
        <td><span class="text-xs text-gray-600">${esc(w.category)}</span></td>
        <td class="font-semibold">${fmt(w.cost)}</td>
        <td>${w.is_depreciable===!1?'<span class="text-gray-400">No depr.</span>':w.is_immediate_depreciation?'<span class="badge badge-indigo font-bold">1m (≤50 UVT)</span>':`${w.useful_life_niif} m`}</td>
        <td>${w.is_depreciable===!1?'<span class="text-gray-400">—</span>':w.initial_depreciation_niif?`<strong class="text-emerald-700">${fmt(w.initial_depreciation_niif)}</strong>`:"$ 0"}</td>
        <td>${w.is_depreciable===!1?'<span class="text-gray-400">—</span>':w.last_depreciation_period?`<span class="badge badge-purple font-mono">${esc(w.last_depreciation_period)}</span>`:'<span class="text-gray-400">Sin corte</span>'}</td>
        <td><span class="text-xxs text-gray-500">${esc(w.costCenterDisplay)}</span></td>
        <td>${a[w.status]||`<span class="badge badge-green">${esc(window.translateStatus?window.translateStatus(w.status):w.status)}</span>`}</td>
        <td><span class="badge ${w.mode==="update"?"badge-orange":"badge-blue"}">${w.mode==="update"?"Actualizar":"Crear"}</span></td>
      </tr>`:`<tr style="background:#FEF2F2">
      <td>${w.rowNo}</td>
      <td colspan="9" class="text-xs font-medium" style="color:#DC2626">${esc(w.error||"Error en la fila")}</td>
      <td><span class="badge badge-red">Error</span></td>
    </tr>`).join(""),g.innerHTML=`<span style="color:${d.length?"#B91C1C":"#166534"}">
    <strong>${u.length}</strong> fila(s) procesadas: <strong>${f.length}</strong> válida(s), <strong>${d.length}</strong> con error.
    ${d.length?"Las filas con error serán omitidas durante la importación.":"Todos los registros están listos para ejecutarse."}
  </span>`,l.classList.remove("hidden"),f.length?v.classList.remove("hidden"):v.classList.add("hidden")}async function gt(u,l){if(window._massFixedAssetsImportInProgress)return;const s=(u||[]).filter(i=>i.ok&&i.payload);if(!s.length)return showToast("No hay registros válidos para importar","warning");window._massFixedAssetsImportInProgress=!0;const g=$("#btn-mass-assets-run"),v=$("#mass-assets-progress-wrap"),f=$("#mass-assets-progress-bar"),d=$("#mass-assets-progress-text");g&&(g.disabled=!0,g.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Importando activos...'),v==null||v.classList.remove("hidden");let a=0,w=0,h=0;const m=[];try{for(let i=0;i<s.length;i++){const n=s[i],r=Math.round(i/s.length*100);f&&(f.style.width=`${r}%`),d&&(d.textContent=`Procesando ${i+1} de ${s.length}: [${n.code}] ${n.name}`);try{n.mode==="update"&&n.existingId?(await pb.update("niif_assets",n.existingId,n.payload),w++):(await pb.create("niif_assets",n.payload),a++)}catch(t){h++,m.push(`Fila ${n.rowNo} (${n.code}): ${t.message}`)}}if(f&&(f.style.width="100%"),d&&(d.textContent="Carga de activos completada"),await API.logAudit("IMPORT","niif_assets","bulk",`${a} activos creados, ${w} actualizados, ${h} con error`),m.length&&console.warn("[CargaMasivaActivosFijos] Errores en importación:",m),showToast(`Catálogo de activos cargado: ${a} creados, ${w} actualizados${h?`, ${h} con error`:""}`,h?"warning":"success",6e3),ee(),closeModal(),typeof l=="function")try{await l()}catch(i){console.error("Error al ejecutar onComplete de carga de activos:",i)}}finally{window._massFixedAssetsImportInProgress=!1,g&&(g.disabled=!1,g.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar carga')}}async function vt(u){var f,d,a,w,h,m,i,n,r,t,e,p,b,x,y,D,F,c,A,o,_,C,k,E,B,I,P,z;const l=requireRole("superadmin"),s=requireRole("admin")||l;String(((f=pb.currentUser)==null?void 0:f.role)||"").toLowerCase().trim()==="contador"||requireRole("contador");const v=l;u.innerHTML=`
    <div class="anim-slide-up">
      <!-- Cabecera -->
      <div class="flex items-center gap-4 mb-6">
        <div class="w-12 h-12 rounded-2xl flex items-center justify-center"
             style="background:linear-gradient(135deg,#E87D1E,#C46516)">
          <i class="fas fa-toolbox text-white text-xl"></i>
        </div>
        <div>
          <h2 class="text-xl font-extrabold" style="color:#0D2137">Utilidades</h2>
          <p class="text-sm" style="color:#6B7280">Herramientas de administración y mantenimiento del sistema</p>
        </div>
      </div>

      <!-- Grid de tarjetas de utilidades -->
      <div class="grid gap-6" style="grid-template-columns:repeat(auto-fill,minmax(340px,1fr))">

        <!-- ── Tarjeta: Backup ──────────────────────────── -->
        <div class="stat-card blue" id="util-card-backup">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(124,58,237,.12)">
                <i class="fas fa-database" style="color:#7C3AED;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Respaldo de datos</h3>
                <p class="text-xs" style="color:#6B7280">Exportar e importar toda la información</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Genera un archivo de respaldo completo con todos los datos del sistema en formato JSON.
            El archivo puede usarse para restaurar la información en caso de pérdida o migración.
          </p>

          <!-- Info última copia -->
          <div id="backup-last-info" class="hidden mb-4 p-3 rounded-lg text-xs"
               style="background:#EFF6FF;border:1px solid #BFDBFE;color:#1E40AF">
            <i class="fas fa-clock-rotate-left mr-1"></i>
            <span id="backup-last-text"></span>
          </div>

          <!-- Barra de progreso -->
          <div id="backup-progress-wrap" class="hidden mb-4">
            <div class="flex justify-between text-xs mb-1" style="color:#6B7280">
              <span id="backup-progress-label">Preparando...</span>
              <span id="backup-progress-pct">0%</span>
            </div>
            <div class="w-full rounded-full h-2" style="background:#E5E7EB">
              <div id="backup-progress-bar" class="h-2 rounded-full transition-all"
                   style="background:linear-gradient(90deg,#2E6BA6,#E87D1E);width:0%"></div>
            </div>
          </div>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-backup-create" class="btn btn-secondary btn-sm">
              <i class="fas fa-download"></i> Crear respaldo completo
            </button>
            ${l?`
              <button id="btn-backup-config-only" class="btn btn-primary btn-sm" style="background:#7C3AED;border-color:#7C3AED">
                <i class="fas fa-screwdriver-wrench"></i> Respaldo de parametrización (Plantilla)
              </button>
            `:""}
            <button id="btn-backup-restore" class="btn btn-outline btn-sm">
              <i class="fas fa-upload"></i> Restaurar respaldo
            </button>
          </div>
          <!-- Input oculto para selección de archivo -->
          <input type="file" id="backup-file-input" accept=".json" class="hidden">
        </div>

        ${l?`
        <!-- ── Tarjeta: Limpieza de Base de Datos ─────────── -->
        <div class="stat-card red" id="util-card-clear-db" style="border-left-color: #EF4444;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(239,68,68,.12)">
                <i class="fas fa-trash-can" style="color:#EF4444;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Limpieza de base de datos</h3>
                <p class="text-xs" style="color:#EF4444;font-weight:600">SOLO SUPERADMIN</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Elimina por completo todas las transacciones, movimientos de inventario, productos y terceros.
            <strong>Conserva intactos</strong> el plan de cuentas, usuarios, sucursales, bodegas y la configuración general.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-clear-db-execute" class="btn btn-danger btn-sm" style="background:#DC2626;border-color:#DC2626">
              <i class="fas fa-triangle-exclamation mr-1"></i> Vaciar base de datos
            </button>
          </div>
        </div>

        <!-- ── Tarjeta: Renumeración Masiva de Referencias (SOLO SUPERADMIN) ── -->
        <div class="stat-card purple" id="util-card-renumber-products" style="border-left-color: #8B5CF6;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(139,92,246,.12)">
                <i class="fas fa-barcode" style="color:#8B5CF6;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Renumeración de referencias</h3>
                <p class="text-xs" style="color:#8B5CF6;font-weight:600">SOLO SUPERADMIN</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Renumera masivamente los códigos y referencias del catálogo de productos (ej: de 1 a 700)
            en orden correlativo. <strong>Mantiene intacto</strong> el histórico de ventas, compras, kardex y contabilidad.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-renumber-products-open" class="btn btn-primary btn-sm" style="background:#7C3AED;border-color:#7C3AED">
              <i class="fas fa-arrow-down-1-9 mr-1"></i> Renumerar referencias
            </button>
          </div>
        </div>
        `:""}

        ${s?`
        <!-- ── Tarjeta: Limpieza por Período ──────────────── -->
        <div class="stat-card orange" id="util-card-clear-period" style="border-left-color: #F59E0B;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(245,158,11,.12)">
                <i class="fas fa-calendar-minus" style="color:#F59E0B;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Limpieza por período</h3>
                <p class="text-xs" style="color:#F59E0B;font-weight:600">ADMIN / SUPERADMIN</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Elimina definitivamente comprobantes y documentos operativos dentro de un período seleccionado
            para reiniciar la digitación de datos, reversando y recalculando los consecutivos automáticamente.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-clear-period-open" class="btn btn-warning btn-sm" style="background:#F59E0B;border-color:#F59E0B;color:#fff">
              <i class="fas fa-calendar-xmark mr-1"></i> Borrar por período
            </button>
          </div>
        </div>
        `:""}

        ${v?`
        <!-- Tarjeta: Corrección y Renumeración Masiva de Consecutivos (Exclusivo Superadmin) -->
        <div class="stat-card purple" id="util-card-renumber-tx" style="border-left-color: #7C3AED;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(124,58,237,.12)">
                <i class="fas fa-arrow-down-1-9" style="color:#7C3AED;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Corrección y Renumeración de Documentos</h3>
                <p class="text-xs flex items-center gap-1" style="color:#7C3AED;font-weight:700">
                  <i class="fas fa-shield-halved"></i> EXCLUSIVO SUPERADMIN
                </p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Herramienta de auditoría para corregir numeraciones anómalas, saltos en la secuencia o renumerar cronológicamente cualquier tipo de documento (comprobantes contables, ajustes, movimientos de inventario, etc.) en un lapso de tiempo.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-renumber-tx-open" class="btn btn-sm" style="background:#7C3AED;border-color:#7C3AED;color:#fff">
              <i class="fas fa-wand-magic-sparkles mr-1"></i> Corregir Numeración
            </button>
          </div>
        </div>
        `:""}

        <!-- ── Tarjeta: Información del sistema ─────────── -->
        <div class="stat-card orange" id="util-card-sysinfo">
          <div class="flex items-start gap-3 mb-4">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                 style="background:rgba(232,125,30,.12)">
              <i class="fas fa-circle-info" style="color:#C46516;font-size:18px"></i>
            </div>
            <div>
              <h3 class="font-bold text-base" style="color:#0D2137">Información del sistema</h3>
              <p class="text-xs" style="color:#6B7280">Estado y estadísticas generales</p>
            </div>
          </div>
          <div id="sysinfo-content">
            <div class="flex items-center gap-2 text-sm" style="color:#9CA3AF">
              <i class="fas fa-spinner fa-spin"></i> Cargando...
            </div>
          </div>
        </div>

        <!-- ── Tarjeta: Carga masiva de transacciones ───── -->
        <div class="stat-card green" id="util-card-mass-tx">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(16,185,129,.12)">
                <i class="fas fa-file-import" style="color:#059669;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Carga masiva de transacciones</h3>
                <p class="text-xs" style="color:#6B7280">Importa comprobantes contables desde CSV o Excel</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Registra o actualiza comprobantes en lote usando una plantilla estándar. Si el comprobante ya existe, actualiza sus líneas; si no existe, lo crea automáticamente.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-mass-tx-template" class="btn btn-outline btn-sm">
              <i class="fas fa-download"></i> Descargar plantilla
            </button>
            <button id="btn-mass-tx-open" class="btn btn-secondary btn-sm">
              <i class="fas fa-upload"></i> Cargar archivo
            </button>
          </div>
        </div>

        <!-- ── Tarjeta: Carga masiva de cuentas ─────────── -->
        <div class="stat-card purple" id="util-card-mass-acc">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(124,58,237,.12)">
                <i class="fas fa-list-tree" style="color:#6D28D9;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Carga masiva de cuentas</h3>
                <p class="text-xs" style="color:#6B7280">Importa el plan de cuentas desde CSV o Excel</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Crea o actualiza cuentas en lote usando una plantilla estándar. Si el código ya existe
            la cuenta se actualiza; si no existe, se crea automáticamente.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-mass-acc-template" class="btn btn-outline btn-sm">
              <i class="fas fa-download"></i> Descargar plantilla
            </button>
            <button id="btn-mass-acc-open" class="btn btn-secondary btn-sm">
              <i class="fas fa-upload"></i> Cargar archivo
            </button>
          </div>
        </div>

        <!-- ── Tarjeta: Carga masiva de terceros ────────── -->
        <div class="stat-card red" id="util-card-mass-tp">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(59,130,246,.12)">
                <i class="fas fa-users" style="color:#1D4ED8;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Carga masiva de terceros</h3>
                <p class="text-xs" style="color:#6B7280">Importa clientes, proveedores y más desde CSV o Excel</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Registra terceros en lote usando una plantilla estándar. El sistema valida documento,
            nombre y tipo antes de grabar. Los duplicados (mismo NIT/documento) se actualizan.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-mass-tp-template" class="btn btn-outline btn-sm">
              <i class="fas fa-download"></i> Descargar plantilla
            </button>
            <button id="btn-mass-tp-open" class="btn btn-secondary btn-sm">
              <i class="fas fa-upload"></i> Cargar archivo
            </button>
          </div>
        </div>

        <!-- ── Tarjeta: Carga masiva de unidades PH ─────── -->
        <div class="stat-card blue" id="util-card-mass-ph-units">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(14,116,144,.12)">
                <i class="fas fa-building-user" style="color:#0E7490;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Carga masiva de unidades PH</h3>
                <p class="text-xs" style="color:#6B7280">Importa unidades habitacionales de copropiedades</p>
              </div>
            </div>
          </div>
          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Crea o actualiza unidades en lote para el módulo de Copropiedades. Si el código ya existe,
            la unidad se actualiza; si no existe, se crea automáticamente.
          </p>
          <div class="flex gap-3 flex-wrap">
            <button id="btn-mass-ph-units-template" class="btn btn-outline btn-sm">
              <i class="fas fa-download"></i> Descargar plantilla
            </button>
            <button id="btn-mass-ph-units-open" class="btn btn-secondary btn-sm">
              <i class="fas fa-upload"></i> Cargar archivo
            </button>
          </div>
        </div>

        <!-- ── Tarjeta: Carga masiva de saldos iniciales PH ── -->
        <div class="stat-card purple" id="util-card-mass-ph-balances" style="border-left-color: #7C3AED;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(124,58,237,.12)">
                <i class="fas fa-file-invoice-dollar" style="color:#7C3AED;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Saldos iniciales PH (Cartera por concepto)</h3>
                <p class="text-xs" style="color:#7C3AED;font-weight:600">COPROPIEDADES / APERTURA</p>
              </div>
            </div>
          </div>
          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Importa la cartera pendiente inicial por unidad y concepto de cobro (Administración, Extraordinarias, Parqueadero, Mora), sincronizando automáticamente las facturas operativas y el comprobante contable de apertura.
          </p>
          <div class="flex gap-3 flex-wrap">
            <button id="btn-mass-ph-bal-template" class="btn btn-outline btn-sm">
              <i class="fas fa-download"></i> Descargar plantilla
            </button>
            <button id="btn-mass-ph-bal-open" class="btn btn-primary btn-sm" style="background:#7C3AED;border-color:#7C3AED;color:#fff">
              <i class="fas fa-upload"></i> Cargar saldos iniciales
            </button>
          </div>
        </div>

        <!-- ── Tarjeta: Carga masiva de productos ───────────── -->
        <div class="stat-card yellow" id="util-card-mass-products">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(234,179,8,.12)">
                <i class="fas fa-boxes-stacked" style="color:#CA8A04;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Carga masiva de productos</h3>
                <p class="text-xs" style="color:#6B7280">Importa productos y servicios desde CSV o Excel</p>
              </div>
            </div>
          </div>
          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Crea o actualiza productos en lote usando una plantilla estándar. Si el código ya existe el producto se actualiza; si no existe, se crea automáticamente.
          </p>
          <div class="flex gap-3 flex-wrap">
            <button id="btn-mass-products-template" class="btn btn-outline btn-sm">
              <i class="fas fa-download"></i> Descargar plantilla
            </button>
            <button id="btn-mass-products-open" class="btn btn-secondary btn-sm">
              <i class="fas fa-upload"></i> Cargar archivo
            </button>
          </div>
        </div>

        <!-- ── Tarjeta: Carga masiva de activos fijos ──── -->
        <div class="stat-card green" id="util-card-mass-assets" style="border-left-color: #10B981;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(16,185,129,.12)">
                <i class="fas fa-boxes-stacked" style="color:#059669;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Carga masiva de activos fijos</h3>
                <p class="text-xs" style="color:#6B7280">Importa catálogo de PPE y activos desde CSV o Excel</p>
              </div>
            </div>
          </div>
          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Crea o actualiza activos fijos en lote con parámetros contables NIIF y fiscales (costo, vida útil, método y centro de costos). Si el código o placa ya existe, la ficha se actualiza automáticamente.
          </p>
          <div class="flex gap-3 flex-wrap">
            <button id="btn-mass-assets-template" class="btn btn-outline btn-sm">
              <i class="fas fa-download"></i> Descargar plantilla
            </button>
            <button id="btn-mass-assets-open" class="btn btn-secondary btn-sm" style="background:#059669;border-color:#059669">
              <i class="fas fa-upload"></i> Cargar archivo
            </button>
          </div>
        </div>

        ${s?`
                <!-- ── Tarjeta: Reasignación masiva de terceros ─────── -->
        <div class="stat-card indigo" id="util-card-bulk-replace-tp" style="border-left-color: #4F46E5;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(79,70,229,.12)">
                <i class="fas fa-user-pen" style="color:#4F46E5;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Reasignación masiva de terceros</h3>
                <p class="text-xs" style="color:#4F46E5;font-weight:600">ADMIN / SUPERADMIN</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Transfiere masivamente todos o parte de los asientos contables y comprobantes causados por error a un tercero hacia el tercero correcto.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-bulk-replace-tp-open" class="btn btn-primary btn-sm" style="background:#4F46E5;border-color:#4F46E5;color:#fff">
              <i class="fas fa-user-pen mr-1"></i> Reasignar movimientos de tercero
            </button>
          </div>
        </div>

        <!-- ── Tarjeta: Reemplazo masivo de cuentas ──────── -->
        <div class="stat-card blue" id="util-card-bulk-replace-acc" style="border-left-color: #2563EB;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(37,99,235,.12)">
                <i class="fas fa-shuffle" style="color:#2563EB;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Reemplazo masivo de cuentas</h3>
                <p class="text-xs" style="color:#2563EB;font-weight:600">ADMIN / SUPERADMIN</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Reemplaza una cuenta contable por otra en todas las líneas de transacciones en un lapso de tiempo.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-bulk-replace-open" class="btn btn-primary btn-sm" style="background:#2563EB;border-color:#2563EB;color:#fff">
              <i class="fas fa-shuffle mr-1"></i> Reemplazar cuenta en lote
            </button>
          </div>
        </div>
        `:""}

        <!-- ── Tarjeta: Toma de Inventario Físico (Ajuste Contable) ── -->
        <div class="stat-card blue" id="util-card-inv-physical-count" style="border-left-color: #2563EB;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(37,99,235,.12)">
                <i class="fas fa-boxes-packing" style="color:#2563EB;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Toma de Inventario Físico</h3>
                <p class="text-xs" style="color:#6B7280">Auditoría física y ajuste contable automático</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Permite cerrar el inventario previo de las referencias contadas en la bodega elegida y genera automáticamente el comprobante contable de ajuste balanceado por faltantes o sobrantes.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-inv-toma-fisica" class="btn btn-primary btn-sm" style="background:#2563EB;border-color:#2563EB;color:#fff">
              <i class="fas fa-boxes-packing mr-1"></i> Iniciar Toma Física
            </button>
          </div>
        </div>

        <!-- ── Tarjeta: Recálculo y Revalorización de Costos ── -->
        <div class="stat-card purple" id="util-card-inv-reval-cost" style="border-left-color: #7C3AED;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(124,58,237,.12)">
                <i class="fas fa-calculator" style="color:#7C3AED;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Recálculo y Revalorización de Costos</h3>
                <p class="text-xs" style="color:#6B7280">Ajuste de Costo Promedio Ponderado (CPP)</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Recalcula el costo promedio ponderado de los productos y genera ajustes contables retroactivos para corregir desfases de costo ocurridos en el período.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-inv-reval-cost" class="btn btn-primary btn-sm" style="background:#7C3AED;border-color:#7C3AED;color:#fff">
              <i class="fas fa-calculator mr-1"></i> Iniciar Recálculo
            </button>
          </div>
        </div>

        <!-- ── Tarjeta: Carga Masiva de Saldos Iniciales de Inventario ── -->
        <div class="stat-card orange" id="util-card-inv-mass-stock" style="border-left-color: #D97706;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(217,119,6,.12)">
                <i class="fas fa-file-import" style="color:#D97706;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Carga Masiva de Inventario (Excel)</h3>
                <p class="text-xs" style="color:#6B7280">Saldos iniciales y entradas en lote</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Carga cantidades y costos unitarios en lote desde una plantilla Excel para registrar entradas de inventario o saldos iniciales con su asiento contable.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-inv-mass-stock" class="btn btn-primary btn-sm" style="background:#D97706;border-color:#D97706;color:#fff">
              <i class="fas fa-file-import mr-1"></i> Importar desde Excel
            </button>
          </div>
        </div>

      </div>
    </div>`,Ae=!1,ke=!1,De=!1,be=!1,me=!1,_e=!1,we=!1,Re(),ee(),(d=$("#btn-backup-create"))==null||d.addEventListener("click",()=>Ie({configOnly:!1})),(a=$("#btn-backup-config-only"))==null||a.addEventListener("click",()=>Ie({configOnly:!0})),(w=$("#btn-backup-restore"))==null||w.addEventListener("click",()=>{var S;return(S=$("#backup-file-input"))==null?void 0:S.click()}),(h=$("#backup-file-input"))==null||h.addEventListener("change",Xe),(m=$("#btn-mass-tx-template"))==null||m.addEventListener("click",Je),(i=$("#btn-mass-tx-open"))==null||i.addEventListener("click",Ke),(n=$("#btn-mass-tp-template"))==null||n.addEventListener("click",We),(r=$("#btn-mass-tp-open"))==null||r.addEventListener("click",Ze),(t=$("#btn-mass-acc-template"))==null||t.addEventListener("click",Be),(e=$("#btn-mass-acc-open"))==null||e.addEventListener("click",st),(p=$("#btn-mass-ph-units-template"))==null||p.addEventListener("click",Oe),(b=$("#btn-mass-ph-units-open"))==null||b.addEventListener("click",nt),(x=$("#btn-mass-ph-bal-template"))==null||x.addEventListener("click",je),(y=$("#btn-mass-ph-bal-open"))==null||y.addEventListener("click",it),(D=$("#btn-mass-products-template"))==null||D.addEventListener("click",qe),(F=$("#btn-mass-products-open"))==null||F.addEventListener("click",He),(c=$("#btn-mass-assets-template"))==null||c.addEventListener("click",re),(A=$("#btn-mass-assets-open"))==null||A.addEventListener("click",()=>Ge()),(o=$("#btn-inv-toma-fisica"))==null||o.addEventListener("click",()=>{typeof window._openTomaFisicaModal=="function"&&window._openTomaFisicaModal()}),(_=$("#btn-inv-reval-cost"))==null||_.addEventListener("click",()=>{typeof window._openRevalorizacionModal=="function"&&window._openRevalorizacionModal()}),(C=$("#btn-inv-mass-stock"))==null||C.addEventListener("click",()=>{typeof window._openImportInventarioModal=="function"&&window._openImportInventarioModal()}),v&&((k=$("#btn-renumber-tx-open"))==null||k.addEventListener("click",ct)),l&&((E=$("#btn-clear-db-execute"))==null||E.addEventListener("click",xt),(B=$("#btn-renumber-products-open"))==null||B.addEventListener("click",lt)),s&&((I=$("#btn-clear-period-open"))==null||I.addEventListener("click",yt),(P=$("#btn-bulk-replace-open"))==null||P.addEventListener("click",At),(z=$("#btn-bulk-replace-tp-open"))==null||z.addEventListener("click",kt))}function Re(){const u=localStorage.getItem("gravy_last_backup")||localStorage.getItem("contaco_last_backup");if(u)try{const l=JSON.parse(u),s=$("#backup-last-info"),g=$("#backup-last-text");s&&g&&(g.textContent=`Último respaldo: ${l.label} — ${l.records} registros`,s.classList.remove("hidden"))}catch{}}async function ee(){const u=$("#sysinfo-content");if(!u)return;const l=await Promise.all(["accounts","third_parties","transactions","tx_lines"].map(async g=>{try{const v=await pb.list(g,{perPage:1,page:1});return{col:g,total:v.totalItems}}catch{return{col:g,total:"—"}}})),s={accounts:"Cuentas contables",third_parties:"Terceros",transactions:"Transacciones",tx_lines:"Líneas contables"};u.innerHTML=l.map(g=>`
    <div class="flex items-center justify-between py-2 border-b last:border-0" style="border-color:#F3F4F6">
      <span class="text-sm" style="color:#374151">${s[g.col]}</span>
      <span class="font-bold text-sm" style="color:#E87D1E">${typeof g.total=="number"?g.total.toLocaleString("es-CO"):g.total}</span>
    </div>
  `).join("")+`
    <div class="flex items-center justify-between pt-3 mt-1">
      <span class="text-xs" style="color:#9CA3AF">Versión GRAVY</span>
      <span class="badge badge-orange">v${Me}</span>
    </div>`}async function Ie(u){var e;if(Ae)return;Ae=!0;const l=(u==null?void 0:u.configOnly)===!0,s=l?$("#btn-backup-config-only"):$("#btn-backup-create"),g=s?s.innerHTML:"";s&&(s.disabled=!0,s.innerHTML='<i class="fas fa-spinner fa-spin"></i> Generando...');const v=$("#backup-progress-wrap"),f=$("#backup-progress-bar"),d=$("#backup-progress-label"),a=$("#backup-progress-pct");v&&v.classList.remove("hidden");const w=(p,b)=>{d&&(d.textContent=p),f&&(f.style.width=`${b}%`),a&&(a.textContent=`${Math.round(b)}%`)},h=new Set(["third_parties","users","pets","commission_rules","transactions","tx_lines","payments","bank_movements","payroll_lines","payroll_documents","payroll_novelties","electronic_payrolls","einvoice_docs","electronic_documents","electronic_document_items","electronic_document_taxes","inventory_movements","inventory_movement_lines","inventory_stock","consignment_settlements","consignment_settlement_lines","purchase_invoices","purchase_invoice_lines","pos_shifts","invoices","invoice_lines","sales_orders","sales_order_lines","sales_reservations","sales_reservation_lines","appointments","ph_invoices","ph_invoice_lines","ph_reservations","ph_pqrs","ph_individual_charges","inmo_contracts","inmo_invoices","inmo_invoice_lines","inmo_property_history","crm_deals","crm_interactions","logistica_deliveries","logistica_delivery_lines","imports","import_lines","audit_log","agenda_vencimientos","niif_asset_events","niif_asset_inventories","niif_assets","niif_leases","clientes","spa_clients"]);let m=[...Pe];try{const p=await pb.collections.getFullList({sort:"name"}),b=new Set(m.map(x=>x.name));for(const x of p)x.name&&!x.name.startsWith("_")&&!b.has(x.name)&&m.push({name:x.name,label:`Colección: ${x.name}`})}catch{}const i=m.filter(p=>!(l&&h.has(p.name)||p.name==="audit_log"&&!can("canViewAudit")));let n="GRAVY";try{const p=JSON.parse(localStorage.getItem("gravy_active_company")||"{}");p&&p.company_name&&(n=p.company_name)}catch(p){console.warn("[Backup] Error al leer la empresa activa de localStorage:",p)}const r={_meta:{version:Me,created_at:window.nowStr(),app:"GRAVY",company:l?`${n} (Plantilla de Parametrización)`:n,type:l?"config_template":"full",user:((e=pb.currentUser)==null?void 0:e.email)??"desconocido"},collections:{}};let t=0;try{for(let A=0;A<i.length;A++){const o=i[A],_=A/i.length*95;w(`Exportando: ${o.label}...`,_);try{const C=await pb.listAll(o.name);r.collections[o.name]=C,t+=C.length}catch(C){r.collections[o.name]=[],console.warn(`[Backup] Colección omitida (${o.name}):`,C.message)}}w("Generando archivo...",97);const p=n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9_-]/g,"_").replace(/_+/g,"_").replace(/^_+|_+$/g,""),b=JSON.stringify(r),x=new Blob([b],{type:"application/json"}),y=URL.createObjectURL(x),D=document.createElement("a"),F=window.nowStr().slice(0,16).replace(" ","_").replace(":","-");D.href=y,l?D.download=`${p}_plantilla_config_${F}.json`:D.download=`${p}_backup_${F}.json`,document.body.appendChild(D),D.click(),document.body.removeChild(D),URL.revokeObjectURL(y),w("Completado",100);const c=JSON.stringify({label:new Date().toLocaleString("es-CO",{dateStyle:"short",timeStyle:"short"}),records:t});localStorage.setItem("gravy_last_backup",c),Re(),await API.logAudit("BACKUP_CREATED","sistema",null,l?`Respaldo de parametrización manual: ${t} registros exportados`:`Respaldo manual completo: ${t} registros exportados`),showToast(`Respaldo creado exitosamente — ${t.toLocaleString("es-CO")} registros`,"success")}catch(p){showToast(`Error al generar respaldo: ${p.message}`,"error"),console.error("[Backup]",p)}finally{Ae=!1,s&&(s.disabled=!1,s.innerHTML=g),v&&setTimeout(()=>v==null?void 0:v.classList.add("hidden"),2e3)}}async function Xe(u){var h,m;const l=(h=u.target.files)==null?void 0:h[0];if(!l)return;if(u.target.value="",!can("canWrite")||!can("canDelete")){showToast("No tienes permiso para restaurar un respaldo","error");return}let s;try{const i=await l.text();s=JSON.parse(i)}catch{showToast("El archivo no es un respaldo válido (JSON malformado)","error");return}if(!((m=s._meta)!=null&&m.version)||!s.collections){showToast("El archivo no corresponde a un respaldo de GRAVY","error");return}const g=s._meta,v=Object.keys(s.collections).length,f=Object.values(s.collections).reduce((i,n)=>i+((n==null?void 0:n.length)??0),0),d=(l.size/(1024*1024)).toFixed(2),a=Object.entries(s.collections).map(([i,n])=>{const r=Array.isArray(n)?n:[],t=Pe.find(e=>e.name===i);return{name:i,label:t?t.label:i,count:r.length}}).filter(i=>i.count>0).sort((i,n)=>n.count-i.count),w=a.length>0?`<div class="mt-3 pt-3" style="border-top:1px solid #E5E7EB">
         <p class="text-xs font-bold uppercase mb-2" style="color:#4B5563">Desglose de colecciones a restaurar (${a.length})</p>
         <div class="max-h-40 overflow-y-auto rounded-lg p-2" style="background:#FFFFFF;border:1px solid #E5E7EB">
           <table class="w-full text-xs">
             <thead>
               <tr style="border-bottom:1px solid #F3F4F6;color:#6B7280;text-align:left">
                 <th class="pb-1">Módulo / Colección</th>
                 <th class="pb-1 text-right">Registros</th>
               </tr>
             </thead>
             <tbody>
               ${a.map(i=>`
                 <tr style="border-bottom:1px solid #F9FAFB">
                   <td class="py-1" style="color:#1F2937">${esc(i.label)} <span style="color:#9CA3AF;font-size:10px">(${esc(i.name)})</span></td>
                   <td class="py-1 text-right font-bold" style="color:#7C3AED">${i.count.toLocaleString("es-CO")}</td>
                 </tr>
               `).join("")}
             </tbody>
           </table>
         </div>
       </div>`:"";openModal("Confirmar restauración de datos",`
    <div class="flex flex-col gap-4">
      <div class="p-4 rounded-xl" style="background:#FEF3C7;border:1px solid #FCD34D">
        <div class="flex items-start gap-3">
          <i class="fas fa-triangle-exclamation mt-0.5" style="color:#D97706;font-size:18px"></i>
          <div>
            <p class="font-bold text-sm mb-1" style="color:#92400E">Advertencia: esta acción afectará la base de datos</p>
            <p class="text-sm" style="color:#78350F;line-height:1.6">
              La restauración <strong>reemplazará</strong> los registros existentes de las colecciones incluidas en el respaldo.
              Asegúrate de haber generado un respaldo reciente antes de continuar.
            </p>
          </div>
        </div>
      </div>
      <div class="rounded-xl p-4" style="background:#F8F9FB;border:1px solid #E5E7EB">
        <p class="text-xs font-bold uppercase mb-3" style="color:#6B7280;letter-spacing:.5px">Detalles del archivo de respaldo</p>
        <div class="grid grid-cols-2 gap-2 text-sm">
          <span style="color:#6B7280">Versión:</span><strong style="color:#0D2137">${esc(g.version)}</strong>
          ${g.company?`<span style="color:#6B7280">Empresa / Base:</span><strong style="color:#0D2137">${esc(g.company)}</strong>`:""}
          <span style="color:#6B7280">Fecha:</span><strong style="color:#0D2137">${esc(new Date(g.created_at).toLocaleString("es-CO"))}</strong>
          <span style="color:#6B7280">Generado por:</span><strong style="color:#0D2137">${esc(g.user)}</strong>
          <span style="color:#6B7280">Colecciones:</span><strong style="color:#0D2137">${v}</strong>
          <span style="color:#6B7280">Registros totales:</span><strong style="color:#E87D1E">${f.toLocaleString("es-CO")}</strong>
          <span style="color:#6B7280">Tamaño archivo:</span><strong style="color:#0D2137">${d} MB</strong>
        </div>
        ${w}
      </div>
      <p class="text-sm text-center" style="color:#374151">¿Deseas continuar con el proceso de restauración masiva?</p>
    </div>`,[{label:"Cancelar",class:"btn-outline",action:()=>closeModal()},{label:"Restaurar",class:"btn-danger",action:()=>Ye(s)}])}async function Ye(u){if(!ke){ke=!0,closeModal(),openModal("Restaurando respaldo...",`
    <div class="flex flex-col items-center gap-4 py-6 text-center">
      <div class="w-12 h-12 rounded-full flex items-center justify-center" style="background:#EFF6FF;color:#2563EB">
        <i class="fas fa-spinner fa-spin text-2xl"></i>
      </div>
      <div>
        <p class="font-bold text-sm mb-1" style="color:#0D2137">Procesando restauración en el servidor...</p>
        <p class="text-xs" style="color:#6B7280;line-height:1.5">
          Subiendo datos y ejecutando transacción en base de datos.<br>
          Por favor <strong>no cierres ni recargues esta ventana</strong>; en respaldos grandes puede tardar varios segundos.
        </p>
      </div>
    </div>`,[]);try{const l=JSON.stringify(u),s=await fetch(`${pb.baseUrl}/api/gravy/restore`,{method:"POST",headers:pb.headers(),body:l}),g=await s.text();let v={};try{v=g?JSON.parse(g):{}}catch{v={message:g||`Error HTTP ${s.status}`}}if(!s.ok)throw s.status===413?new Error("El respaldo excede el límite de tamaño permitido por el servidor (HTTP 413)."):new Error(v.message||`Error HTTP ${s.status} durante la restauración`);closeModal();const f=`Restauración completada con éxito — ${v.restored||0} registros restaurados, ${v.skipped||0} omitidos`;showToast(f,(v.skipped||0)>0?"warning":"success",6e3)}catch(l){closeModal();const g=l instanceof TypeError&&/fetch|network/i.test(l.message||"")?"Se perdió la conexión con el servidor durante la restauración. Verifica que el servicio en puerto 8090 esté activo y revisa si el respaldo supera la capacidad del equipo.":(l==null?void 0:l.message)||"Error desconocido durante la restauración";showToast(`Error al restaurar: ${g}`,"error",8e3),console.error("[Restore Error]",l)}finally{ke=!1,ee()}}}function xt(){if(!requireRole("superadmin")){showToast("Solo los usuarios SUPERADMIN pueden realizar esta acción","error");return}openModal("Limpieza de base de datos",`
    <div class="flex flex-col gap-4">
      <div class="p-4 rounded-xl" style="background:#FEE2E2;border:1px solid #FCA5A5">
        <div class="flex items-start gap-3">
          <i class="fas fa-triangle-exclamation mt-0.5" style="color:#DC2626;font-size:18px"></i>
          <div>
            <p class="font-bold text-sm mb-1" style="color:#991B1B">¡ADVERTENCIA CRÍTICA!</p>
            <p class="text-sm" style="color:#7F1D1D;line-height:1.6">
              Esta operación es **irreversible** y eliminará permanentemente:
              <br>• Todas las transacciones y líneas contables.
              <br>• Todos los movimientos de inventario y stock.
              <br>• Todos los productos, servicios y sus componentes.
              <br>• Todos los terceros (clientes, proveedores, etc.).
              <br><br>
              Se conservarán la parametrización de cuentas, sucursales, bodegas y usuarios.
            </p>
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-2">
        <label class="text-sm font-medium text-gray-700">Para confirmar, escribe la palabra <strong class="text-red-600">ELIMINAR</strong> a continuación:</label>
        <input type="text" id="clear-db-confirm-input" class="input w-full" placeholder="Escribe ELIMINAR" autocomplete="off" style="border: 1px solid #D1D5DB; border-radius: 8px; padding: 8px 12px;">
      </div>
    </div>`,[{label:"Cancelar",class:"btn-outline",action:()=>closeModal()},{label:"Sí, vaciar base de datos",class:"btn-danger",action:()=>{var l;const u=(l=$("#clear-db-confirm-input"))==null?void 0:l.value;if(String(u).trim().toUpperCase()!=="ELIMINAR"){showToast("Confirmación incorrecta","error");return}ht()}}])}async function ht(){closeModal(),showToast("Iniciando limpieza de la base de datos...","info");try{const u=await fetch(`${pb.baseUrl}/api/gravy/clear-data`,{method:"POST",headers:pb.headers()}),l=await u.json();if(!u.ok)throw new Error(l.message||"Error desconocido durante la limpieza");showToast(`Base de datos limpiada con éxito: ${l.cleared||0} registros eliminados`,"success",6e3)}catch(u){showToast(`Error al limpiar la base de datos: ${u.message}`,"error",6e3),console.error("[Clear Database Error]",u)}finally{ee()}}async function yt(){var r,t,e;const u=requireRole("superadmin");if(!(requireRole("admin")||u)){showToast("Solo los usuarios administradores pueden realizar esta acción","error");return}let s=[];try{s=await pb.listAll("transaction_types",{sort:"code,name"})}catch(p){console.warn("[Clear Period] Error fetching txTypes:",p)}const g=new Date,v=g.getFullYear(),f=String(g.getMonth()+1).padStart(2,"0"),d=new Date(v,g.getMonth()+1,0).getDate(),a=`${v}-${f}-01`,w=`${v}-${f}-${String(d).padStart(2,"0")}`,h=s.map(p=>`<option value="${p.id}" ${p.code==="NM"?"selected":""}>[${p.code}] ${p.name||p.code}</option>`).join("");openModal('<i class="fas fa-calendar-xmark mr-2" style="color:#F59E0B"></i>Limpieza y eliminación por período',`
    <div class="flex flex-col gap-4">
      <div class="p-4 rounded-xl" style="background:#FFFBEB;border:1px solid #FDE68A">
        <div class="flex items-start gap-3">
          <i class="fas fa-triangle-exclamation mt-0.5" style="color:#D97706;font-size:18px"></i>
          <div>
            <p class="font-bold text-sm mb-1" style="color:#92400E">¡ADVERTENCIA ADMINISTRATIVA!</p>
            <p class="text-xs" style="color:#78350F;line-height:1.6">
              Esta herramienta permite eliminar comprobantes y documentos causados contablemente (como Nómina <strong>NM</strong>, comprobantes de egreso, etc.) dentro del período de fechas seleccionado.
              Los consecutivos de comprobantes y resoluciones se recalcularán automáticamente.
            </p>
          </div>
        </div>
      </div>

      <!-- Selector de Fechas y Botones Rápidos -->
      <div class="flex flex-col gap-2">
        <div class="grid grid-cols-2 gap-4">
          <div class="form-group">
            <label class="form-label font-bold text-xs" style="color:#374151">Fecha Inicial</label>
            <input type="date" id="clear-period-start" class="form-input" value="${a}" style="border: 1px solid #D1D5DB; border-radius: 8px; padding: 8px; width: 100%;">
          </div>
          <div class="form-group">
            <label class="form-label font-bold text-xs" style="color:#374151">Fecha Final</label>
            <input type="date" id="clear-period-end" class="form-input" value="${w}" style="border: 1px solid #D1D5DB; border-radius: 8px; padding: 8px; width: 100%;">
          </div>
        </div>
        <div class="flex gap-2 justify-end text-xs">
          <button type="button" class="btn btn-xs btn-outline" id="btn-cp-preset-this-month">Mes Actual</button>
          <button type="button" class="btn btn-xs btn-outline" id="btn-cp-preset-last-month">Mes Anterior</button>
          <button type="button" class="btn btn-xs btn-outline" id="btn-cp-preset-this-year">Año Actual</button>
        </div>
      </div>

      <!-- Componentes a Limpiar -->
      <div class="flex flex-col gap-2">
        <label class="font-bold text-xs" style="color:#374151">Componentes a Limpiar:</label>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 p-3 rounded-lg" style="background:#F9FAFB;border:1px solid #E5E7EB">
          <label class="flex items-center gap-2 text-xs cursor-pointer py-1">
            <input type="checkbox" id="chk-clear-tx" checked class="rounded border-gray-300 text-amber-600 focus:ring-amber-500">
            <span class="font-semibold">Comprobantes contables</span>
          </label>
          <label class="flex items-center gap-2 text-xs cursor-pointer py-1">
            <input type="checkbox" id="chk-clear-invoices" class="rounded border-gray-300 text-amber-600 focus:ring-amber-500">
            <span>Facturas de venta y POS</span>
          </label>
          <label class="flex items-center gap-2 text-xs cursor-pointer py-1">
            <input type="checkbox" id="chk-clear-pinvoices" class="rounded border-gray-300 text-amber-600 focus:ring-amber-500">
            <span>Facturas de compra</span>
          </label>
          <label class="flex items-center gap-2 text-xs cursor-pointer py-1">
            <input type="checkbox" id="chk-clear-invmovements" class="rounded border-gray-300 text-amber-600 focus:ring-amber-500">
            <span>Movimientos de inventario</span>
          </label>
          <label class="flex items-center gap-2 text-xs cursor-pointer py-1">
            <input type="checkbox" id="chk-clear-bank" class="rounded border-gray-300 text-amber-600 focus:ring-amber-500">
            <span>Movimientos bancarios</span>
          </label>
          <label class="flex items-center gap-2 text-xs cursor-pointer py-1">
            <input type="checkbox" id="chk-clear-payroll" class="rounded border-gray-300 text-amber-600 focus:ring-amber-500">
            <span>Borrar período de nómina completo</span>
          </label>
        </div>
      </div>

      <!-- Filtro Específico por Tipo de Transacción (ej. NM Nómina) -->
      <div id="box-tx-type-filter" class="p-3 rounded-lg flex flex-col gap-2" style="background:#EFF6FF;border:1px solid #BFDBFE">
        <label class="font-bold text-xs flex items-center justify-between" style="color:#1E40AF">
          <span><i class="fas fa-filter mr-1"></i>Filtrar comprobantes por Tipo de Transacción (Opcional):</span>
        </label>
        <div class="flex items-center gap-4 text-xs">
          <label class="flex items-center gap-1 cursor-pointer">
            <input type="radio" name="cp-txtype-mode" value="all" checked> Todos los tipos
          </label>
          <label class="flex items-center gap-1 cursor-pointer">
            <input type="radio" name="cp-txtype-mode" value="specific"> Seleccionar tipos específicos (ej. NM)
          </label>
        </div>
        <div id="cp-txtype-select-wrap" class="hidden mt-1">
          <select id="cp-txtype-select" multiple class="form-input text-xs w-full" style="height:100px;border:1px solid #93C5FD;border-radius:6px;padding:4px">
            ${h}
          </select>
          <p class="text-xs text-blue-600 mt-1">Mantén presionado Ctrl (o Cmd) para seleccionar múltiples tipos.</p>
        </div>
      </div>

      <!-- Opciones Especiales de Restablecimiento de Nómina -->
      <div class="p-3 rounded-lg flex flex-col gap-2" style="background:#F0FDF4;border:1px solid #BBF7D0">
        <p class="font-bold text-xs" style="color:#166534"><i class="fas fa-rotate-left mr-1"></i>Opciones de Re-liquidación de Nómina:</p>
        <label class="flex items-center gap-2 text-xs cursor-pointer" style="color:#15803D">
          <input type="checkbox" id="chk-cp-reset-payroll" checked class="rounded text-green-600">
          <span>Restablecer períodos de nómina afectados a <strong>Borrador (draft)</strong> y desvincular <code>tx_id</code></span>
        </label>
        <label class="flex items-center gap-2 text-xs cursor-pointer" style="color:#15803D">
          <input type="checkbox" id="chk-cp-clear-payroll-lines" class="rounded text-green-600">
          <span>Eliminar colillas de pago calculadas (payroll_lines) para liquidar totalmente desde cero</span>
        </label>
      </div>

      <!-- Confirmación por Texto -->
      <div class="flex flex-col gap-2">
        <label class="text-xs font-medium text-gray-700">Para confirmar, escribe la palabra <strong class="text-amber-600">REINICIAR</strong> a continuación:</label>
        <input type="text" id="clear-period-confirm-input" class="input w-full" placeholder="Escribe REINICIAR" autocomplete="off" style="border: 1px solid #D1D5DB; border-radius: 8px; padding: 8px 12px; font-size: 14px;">
      </div>
    </div>`,[{label:"Cancelar",class:"btn-outline",action:()=>closeModal()},{label:"Borrar por período",class:"btn-warning",action:()=>{var o,_,C,k,E,B,I,P,z,S,L,N;const p=(o=$("#clear-period-confirm-input"))==null?void 0:o.value;if(String(p).trim().toUpperCase()!=="REINICIAR"){showToast("Confirmación incorrecta","error");return}const b=(_=$("#clear-period-start"))==null?void 0:_.value,x=(C=$("#clear-period-end"))==null?void 0:C.value;if(!b||!x){showToast("Fechas requeridas","error");return}const y=(k=$("#chk-clear-tx"))==null?void 0:k.checked,D=(E=$('input[name="cp-txtype-mode"]:checked'))==null?void 0:E.value;let F=[];if(y&&D==="specific"){const M=$("#cp-txtype-select");if(M&&(F=Array.from(M.selectedOptions).map(O=>O.value)),F.length===0){showToast('Selecciona al menos un tipo de transacción o elige "Todos los tipos"',"warning");return}}const c={transactions:y,tx_type_ids:F,reset_payroll:(B=$("#chk-cp-reset-payroll"))==null?void 0:B.checked,clear_payroll_lines:(I=$("#chk-cp-clear-payroll-lines"))==null?void 0:I.checked,invoices:(P=$("#chk-clear-invoices"))==null?void 0:P.checked,purchase_invoices:(z=$("#chk-clear-pinvoices"))==null?void 0:z.checked,inventory_movements:(S=$("#chk-clear-invmovements"))==null?void 0:S.checked,bank_movements:(L=$("#chk-clear-bank"))==null?void 0:L.checked,payroll:(N=$("#chk-clear-payroll"))==null?void 0:N.checked};if(!(c.transactions||c.invoices||c.purchase_invoices||c.inventory_movements||c.bank_movements||c.payroll||c.reset_payroll)){showToast("Debes seleccionar al menos un componente a limpiar","error");return}_t(b,x,c)}}]);const m=$('input[name="cp-txtype-mode"][value="all"]'),i=$('input[name="cp-txtype-mode"][value="specific"]'),n=$("#cp-txtype-select-wrap");m==null||m.addEventListener("change",()=>n==null?void 0:n.classList.add("hidden")),i==null||i.addEventListener("change",()=>n==null?void 0:n.classList.remove("hidden")),(r=$("#btn-cp-preset-this-month"))==null||r.addEventListener("click",()=>{const p=new Date,b=p.getFullYear(),x=String(p.getMonth()+1).padStart(2,"0"),y=new Date(b,p.getMonth()+1,0).getDate();$("#clear-period-start").value=`${b}-${x}-01`,$("#clear-period-end").value=`${b}-${x}-${String(y).padStart(2,"0")}`}),(t=$("#btn-cp-preset-last-month"))==null||t.addEventListener("click",()=>{const p=new Date;p.setMonth(p.getMonth()-1);const b=p.getFullYear(),x=String(p.getMonth()+1).padStart(2,"0"),y=new Date(b,p.getMonth()+1,0).getDate();$("#clear-period-start").value=`${b}-${x}-01`,$("#clear-period-end").value=`${b}-${x}-${String(y).padStart(2,"0")}`}),(e=$("#btn-cp-preset-this-year"))==null||e.addEventListener("click",()=>{const p=new Date().getFullYear();$("#clear-period-start").value=`${p}-01-01`,$("#clear-period-end").value=`${p}-12-31`})}async function _t(u,l,s){closeModal(),showToast(`Iniciando limpieza desde ${u} hasta ${l}...`,"info");try{const g=await fetch(`${pb.baseUrl}/api/gravy/clear-period`,{method:"POST",headers:pb.headers(),body:JSON.stringify({startDate:u,endDate:l,selections:s})}),v=await g.json();if(!g.ok)throw new Error(v.message||"Error desconocido durante la limpieza");showToast(`Limpieza completada: ${v.cleared||0} registros eliminados.`,"success",6e3)}catch(g){showToast(`Error al limpiar el período: ${g.message}`,"error",6e3),console.error("[Clear Period Error]",g)}finally{ee()}}function wt(u,l){if(!u)return"";const s=new Date(`${u}T00:00:00`);if(isNaN(s.getTime()))return"";s.setDate(s.getDate()+Number(l||0));const g=s.getFullYear(),v=String(s.getMonth()+1).padStart(2,"0"),f=String(s.getDate()).padStart(2,"0");return`${g}-${v}-${f}`}function Je(){ce({filename:"plantilla_carga_transacciones",sheetName:"Plantilla de Transacciones",headers:["grupo","fecha","descripcion","tercero","plazo_dias","cuenta","debito","credito","tercero_linea","descripcion_linea","doc_cruce","fecha_doc_cruce","fecha_vencimiento","sucursal"],rows:[{grupo:"RC-00000001",fecha:"2026-05-01",descripcion:"Registro recaudo factura FV-1001",tercero:"900123456",plazo_dias:0,cuenta:"11100501",debito:15e5,credito:0,tercero_linea:"900123456",descripcion_linea:"Ingreso a banco recaudo",doc_cruce:"FV-1001",fecha_doc_cruce:"2026-01-15",fecha_vencimiento:"2026-02-14",sucursal:"SUC01"},{grupo:"RC-00000001",fecha:"2026-05-01",descripcion:"Registro recaudo factura FV-1001",tercero:"900123456",plazo_dias:0,cuenta:"13050501",debito:0,credito:15e5,tercero_linea:"900123456",descripcion_linea:"Cruce cartera cliente",doc_cruce:"FV-1001",fecha_doc_cruce:"2026-01-15",fecha_vencimiento:"2026-02-14",sucursal:"SUC01"},{grupo:"CE-00000002",fecha:"2026-05-02",descripcion:"Pago proveedor factura FC-888",tercero:"901234567",plazo_dias:30,cuenta:"22050101",debito:45e4,credito:0,tercero_linea:"901234567",descripcion_linea:"Cruce CxP proveedor",doc_cruce:"FC-888",fecha_doc_cruce:"2026-03-01",fecha_vencimiento:"2026-03-31",sucursal:""},{grupo:"CE-00000002",fecha:"2026-05-02",descripcion:"Pago proveedor factura FC-888",tercero:"901234567",plazo_dias:30,cuenta:"11100501",debito:0,credito:45e4,tercero_linea:"901234567",descripcion_linea:"Salida de banco por pago",doc_cruce:"FC-888",fecha_doc_cruce:"2026-03-01",fecha_vencimiento:"2026-03-31",sucursal:""}],indications:[["grupo","SÍ","Texto Alfanumérico","Identificador único del comprobante. Permite agrupar múltiples líneas en una sola transacción contable. Debe iniciar con el prefijo o código del Tipo de Transacción configurado (ej. Modo Continuo: RC-00000001, CE-00000002; Modo Mensual: FC-202601-000001, CC-202601-000002, o simplemente el número secuencial si inicia con el prefijo).","RC-00000001"],["fecha","SÍ","Fecha (YYYY-MM-DD)","Fecha del comprobante contable. El período debe estar abierto en el sistema.","2026-05-01"],["descripcion","SÍ","Texto Libre","Concepto general o encabezado del comprobante contable.","Registro de recaudo cliente"],["cuenta","SÍ","Código PUC Auxiliar","Código numérico de la cuenta contable auxiliar (debe ser cuenta de movimiento, no de mayor).","11100501"],["debito","SÍ (Débito o Crédito)","Número Positivo","Valor del movimiento en el débito. Una misma línea no puede tener valor en Débito y Crédito simultáneamente.","1500000"],["credito","SÍ (Débito o Crédito)","Número Positivo","Valor del movimiento en el crédito. Una misma línea no puede tener valor en Débito y Crédito simultáneamente.","0"],["tercero","NO / CONDICIONAL","NIT / Documento","Documento del tercero del encabezado. Si la cuenta requiere tercero, debe especificarse en el encabezado o en tercero_linea.","900123456"],["tercero_linea","NO","NIT / Documento","Documento del tercero específico de la línea contable. Sobrescribe al tercero del encabezado.","900123456"],["descripcion_linea","NO","Texto Libre","Detalle o leyenda específica de la línea contable. Si se omite, toma la descripción general.","Ingreso por recaudo de cartera"],["doc_cruce","NO","Texto Alfanumérico","Número de factura o documento de referencia para cruce de cartera (CxC / CxP).","FV-1001"],["fecha_doc_cruce","NO","Fecha (YYYY-MM-DD)","Fecha original de emisión de la factura o documento de cruce. Permite que los reportes y envejecimiento de cartera calculen la antigüedad exacta desde la fecha de origen del saldo.","2026-01-15"],["fecha_vencimiento","NO","Fecha (YYYY-MM-DD)","Fecha exacta de vencimiento de la cartera o documento de cruce. Si se omite pero se diligencia fecha_doc_cruce y plazo_dias, se calcula automáticamente.","2026-02-14"],["sucursal","NO","Código Sucursal","Código de la sucursal asignada al comprobante. Si se deja en blanco, utiliza la sucursal seleccionada en el modal.","SUC01"]]})}async function Ke(){var y,D,F,c,A;if(!can("canWrite"))return showToast("No tienes permisos para importar transacciones","error");let u=[];try{u=await pb.listAll("branches",{filter:"active=true",ignoreBranch:!0})}catch{}const l=pb.currentUser;let s=u;(y=l==null?void 0:l.allowed_branches)!=null&&y.length&&(s=u.filter(o=>l.allowed_branches.includes(o.id)));const g=localStorage.getItem("active_branch_id")||"TODAS",v=g!=="TODAS"?g:(l==null?void 0:l.default_branch_id)||((D=s[0])==null?void 0:D.id)||"",f=s.map(o=>`<option value="${esc(o.id)}" ${o.id===v?"selected":""}>${esc(o.code)} - ${esc(o.name)}</option>`).join(""),d=s.length?`<div class="rounded-xl p-3 mb-3 flex items-center gap-3" style="background:#F5F3FF;border:1px solid #DDD6FE">
        <i class="fas fa-building-user" style="color:#7C3AED;font-size:1.1rem"></i>
        <div style="flex:1">
          <label class="text-xs font-semibold block mb-1" style="color:#5B21B6;text-transform:uppercase;letter-spacing:.05em">Sucursal destino</label>
          <select id="mass-tx-branch" class="form-input" style="font-size:13px;padding:5px 10px">
            ${f}
          </select>
        </div>
        <p class="text-xs" style="color:#7C3AED;max-width:200px">Aplica a todos los comprobantes sin sucursal propia en el archivo.</p>
      </div>`:`<div class="rounded-xl p-3 mb-3" style="background:#FEF9C3;border:1px solid #FDE68A">
        <p class="text-xs" style="color:#92400E"><i class="fas fa-triangle-exclamation mr-1"></i>No hay sucursales activas configuradas. Los comprobantes se crearán sin sucursal.</p>
      </div>`;openModal('<i class="fas fa-file-import mr-2" style="color:#059669"></i>Carga masiva de transacciones',`
    <div class="mb-2">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>CSV</strong> o <strong>Excel (.xlsx/.xls)</strong> con líneas contables agrupadas por comprobante.<br>
        Si el <strong>comprobante</strong> ya existe en el sistema, sus líneas serán <strong>actualizadas automáticamente</strong>; si no existe, será <strong>creado</strong>.
      </p>

      ${d}

      <div id="mass-tx-sheet-wrap" class="hidden rounded-xl p-3 mb-3 flex items-center gap-3" style="background:#F0FDF4;border:1px solid #BBF7D0">
        <i class="fas fa-table text-lg" style="color:#059669"></i>
        <div style="flex:1">
          <label class="text-xs font-semibold block mb-1" style="color:#047857;text-transform:uppercase;letter-spacing:.05em">Hoja de cálculo activa</label>
          <select id="mass-tx-sheet-select" class="form-input" style="font-size:13px;padding:5px 10px"></select>
        </div>
        <p class="text-xs" style="color:#047857;max-width:240px">Selecciona la pestaña del Excel con las líneas contables a cargar.</p>
      </div>

      <div id="mass-tx-drop-zone" class="rounded-2xl border-2 border-dashed flex flex-col items-center justify-center py-10 cursor-pointer transition-all" style="border-color:#D1D5DB;background:#FAFAFA">
        <i class="fas fa-cloud-arrow-up text-3xl mb-3" style="color:#9CA3AF"></i>
        <p class="text-sm font-medium" style="color:#374151">Arrastra tu archivo aquí o <span style="color:#7C3AED;text-decoration:underline">haz clic para seleccionar</span></p>
        <p class="text-xs mt-1" style="color:#9CA3AF">CSV · XLSX · XLS — máx. 8 MB · Soporta lotes de 1,000+ comprobantes</p>
        <input type="file" id="mass-tx-file-input" accept=".csv,.xlsx,.xls" class="hidden">
      </div>

      <div id="mass-tx-progress-wrap" class="hidden mt-4">
        <div class="w-full rounded-full h-2.5" style="background:#E5E7EB">
          <div id="mass-tx-progress-bar" class="h-2.5 rounded-full transition-all" style="background:linear-gradient(90deg,#059669,#7C3AED);width:0%"></div>
        </div>
        <p id="mass-tx-progress-text" class="text-xs mt-2 font-medium" style="color:#4B5563">Preparando...</p>
      </div>

      <div id="mass-tx-result-panel" class="hidden mt-4"></div>

      <div id="mass-tx-preview" class="mt-4 hidden">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div>
            <p class="text-sm font-semibold" style="color:#0D2137">Vista previa de comprobantes</p>
            <div id="mass-tx-filter-bar" class="flex flex-wrap items-center gap-1.5 mt-1.5"></div>
          </div>
          <button class="btn btn-outline btn-sm" id="btn-mass-tx-clear"><i class="fas fa-xmark mr-1"></i>Limpiar</button>
        </div>
        <div class="rounded-xl border overflow-hidden" style="border-color:#E5E7EB;max-height:360px;overflow-y:auto">
          <table class="data-table text-xs" id="mass-tx-preview-table">
            <thead><tr>
              <th>Comprobante / Grupo</th><th>Fecha</th><th>Tipo</th><th>Sucursal</th><th>Líneas</th><th>Débito</th><th>Crédito</th><th>Acción</th><th>Detalle</th>
            </tr></thead>
            <tbody id="mass-tx-preview-body"></tbody>
          </table>
        </div>
        <div id="mass-tx-pagination-wrap" class="hidden mt-2 text-center"></div>
        <div id="mass-tx-summary" class="mt-2 text-xs" style="color:#6B7280"></div>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-tx-run"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,!0);let a=[],w=null;const h=$("#mass-tx-drop-zone"),m=$("#mass-tx-file-input"),i=$("#btn-mass-tx-run"),n=$("#btn-mass-tx-clear"),r=$("#mass-tx-sheet-wrap"),t=$("#mass-tx-sheet-select"),e=()=>{var o;return((o=$("#mass-tx-branch"))==null?void 0:o.value)||v||null},p=()=>{var B,I;a=[],w=null,r==null||r.classList.add("hidden"),t&&(t.innerHTML=""),(B=$("#mass-tx-preview"))==null||B.classList.add("hidden"),(I=$("#mass-tx-progress-wrap"))==null||I.classList.add("hidden");const o=$("#mass-tx-result-panel");o&&(o.classList.add("hidden"),o.innerHTML=""),i==null||i.classList.add("hidden");const _=$("#mass-tx-preview-body");_&&(_.innerHTML="");const C=$("#mass-tx-summary");C&&(C.innerHTML="");const k=$("#mass-tx-filter-bar");k&&(k.innerHTML="");const E=$("#mass-tx-pagination-wrap");E&&(E.classList.add("hidden"),E.innerHTML=""),m&&(m.value="")},b=()=>{h&&(h.style.borderColor="#D1D5DB",h.style.background="#FAFAFA")};h==null||h.addEventListener("click",()=>m==null?void 0:m.click()),h==null||h.addEventListener("dragover",o=>{o.preventDefault(),h&&(h.style.borderColor="#7C3AED",h.style.background="#F5F3FF")}),h==null||h.addEventListener("dragleave",()=>b()),h==null||h.addEventListener("drop",o=>{var C,k;o.preventDefault(),b();const _=(k=(C=o.dataTransfer)==null?void 0:C.files)==null?void 0:k[0];_&&x(_)}),(F=$("#mass-tx-branch"))==null||F.addEventListener("change",()=>{a.length&&ve(a)}),t==null||t.addEventListener("change",async()=>{if(!w||!t.value)return;showToast(`Cargando hoja "${t.value}"...`,"info",2e3);const o=ie(w,t.value);a=await Le(o.rows,e(),s),ve(a)}),m==null||m.addEventListener("change",()=>{var _;const o=(_=m.files)==null?void 0:_[0];o&&x(o)}),(c=$("#btn-mass-assets-modal-tpl"))==null||c.addEventListener("click",re),(A=$("#btn-mass-assets-modal-tpl"))==null||A.addEventListener("click",re),n==null||n.addEventListener("click",p),i==null||i.addEventListener("click",()=>Qe(a));async function x(o){if(o.size>8*1024*1024)return showToast("El archivo supera el límite de 8 MB","error");const _=String(o.name.split(".").pop()||"").toLowerCase();let C=[];try{if(_==="csv")r==null||r.classList.add("hidden"),C=le(await o.text());else if(_==="xlsx"||_==="xls"){const k=await o.arrayBuffer();w=k;const E=ie(k);C=E.rows,E.sheets&&E.sheets.length>1?t&&r&&(t.innerHTML=E.sheets.map(B=>`<option value="${esc(B)}" ${B===E.activeSheet?"selected":""}>${esc(B)}</option>`).join(""),r.classList.remove("hidden")):r==null||r.classList.add("hidden")}else return showToast("Formato no soportado. Usa CSV, XLSX o XLS.","error")}catch(k){return showToast(`Error al leer el archivo: ${k.message}`,"error")}if(!C.length)return showToast("El archivo o la hoja seleccionada no contiene datos","warning");C.length>100&&showToast(`Procesando ${C.length} filas, por favor espera...`,"info",3e3),a=await Le(C,e(),s),ve(a)}}function Ce(u){return String(u||"").replace(/\s*\(.*?\)/g,"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"_").trim()}function le(u){const l=String(u||"").replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`).filter(v=>v.trim());if(!l.length)return[];const s=v=>{const f=[];let d="",a=!1;for(let w=0;w<v.length;w++){const h=v[w];if(h==='"'){a&&v[w+1]==='"'?(d+='"',w++):a=!a;continue}if(h===","&&!a){f.push(d.trim()),d="";continue}d+=h}return f.push(d.trim()),f},g=s(l[0]).map(Ce);return l.slice(1).map(v=>{const f=s(v),d={};return g.forEach((a,w)=>{d[a]=String(f[w]??"").trim()}),d})}function ie(u,l=null){const s=window.XLSX.read(u,{type:"array",cellDates:!0}),g=s.SheetNames||[];let v=l;if(!v||!s.Sheets[v]){const h=["datos","terceros","productos","cuentas","unidades","movimientos","inventario","plantilla","hoja1","sheet1"];for(const m of h){const i=g.find(n=>n.toLowerCase().includes(m)&&!n.toLowerCase().includes("indicacion")&&!n.toLowerCase().includes("instruccion"));if(i&&s.Sheets[i]&&window.XLSX.utils.sheet_to_json(s.Sheets[i],{defval:""}).length>0){v=i;break}}if(!v)for(const m of g){if(m.toLowerCase().includes("indicacion")||m.toLowerCase().includes("instruccion")||m.toLowerCase().includes("guia"))continue;const i=s.Sheets[m];if(!i)continue;if(window.XLSX.utils.sheet_to_json(i,{defval:""}).length>0){v=m;break}}v||(v=g.find(m=>!m.toLowerCase().includes("indicacion"))||g[0]||"")}const f=v?s.Sheets[v]:s.Sheets[g[0]],d=f?window.XLSX.utils.sheet_to_json(f,{defval:""}):[],a=h=>{if(h instanceof Date){if(isNaN(h.getTime()))return"";const m=h.getFullYear(),i=String(h.getMonth()+1).padStart(2,"0"),n=String(h.getDate()).padStart(2,"0");return`${m}-${i}-${n}`}return String(h??"").trim()},w=d.map(h=>{const m={};return Object.entries(h).forEach(([i,n])=>{m[Ce(i)]=a(n)}),m});return{sheets:g,activeSheet:v,rows:w}}function q(u,l){for(const s of l){const g=u[s];if(g!==void 0&&String(g).trim()!=="")return String(g).trim()}return""}function fe(u){return String(u||"").replace(/[^0-9a-z]/gi,"").toUpperCase()}function ge(u){if(u==null||u==="")return 0;let l=String(u).trim();if(!l)return 0;l.includes(",")&&l.includes(".")?l=l.replace(/,/g,""):l.includes(",")&&!l.includes(".")&&(l=l.replace(/,/g,".")),l=l.replace(/[^0-9.\-]/g,"");const s=Number(l);return Number.isFinite(s)?s:0}async function Le(u,l=null,s=[]){var c,A;const[g,v,f]=await Promise.all([API.getAccounts(!0),API.getTxTypes(),API.getTerceros({})]),d=new Map;s.forEach(o=>{o.code&&d.set(String(o.code).trim().toUpperCase(),o.id),d.set(String(o.id).trim(),o.id)});const a=new Set(g.map(o=>o.parent_code).filter(Boolean)),w=new Set(g.filter(o=>!a.has(o.code)).map(o=>o.id)),h=new Map(g.map(o=>[String(o.code||"").trim(),o])),m=new Map,i=new Map,n=new Map;v.forEach(o=>{const _=String(o.prefix||"").trim().toUpperCase(),C=String(o.code||"").trim().toUpperCase(),k=String(o.id||"").trim();if(_&&m.set(_,o),k&&n.set(k,o),C){const E=i.get(C);(!E||_===C&&String(E.prefix||"").trim().toUpperCase()!==C)&&i.set(C,o)}});const r=o=>{if(!o)return null;const _=String(o).trim().toUpperCase();return m.has(_)?m.get(_):i.has(_)?i.get(_):n.has(String(o).trim())?n.get(String(o).trim()):null},t=new Map;f.forEach(o=>{const _=fe(o.doc_number);_&&t.set(_,o)});const e=new Map,p=(o,_,C,k,E)=>{if(!(C==null||C==="")){if(o[_]===void 0||o[_]===null||o[_]===""){o[_]=C;return}if(_==="paymentDays"){if(String(o[_]).trim()==="0"&&String(C).trim()!=="0"){o[_]=C;return}if(String(C).trim()==="0"&&String(o[_]).trim()!=="0")return}o[_]!==C&&o.errors.push(`Fila ${E}: valor inconsistente en ${k} ("${o[_]}" vs "${C}")`)}};for(let o=0;o<u.length;o++){const _=u[o]||{},C=o+2,k=q(_,["grupo","tx_group","comprobante","grupo_tx"]);if(!k)continue;e.has(k)||e.set(k,{group:k,txDate:"",txDesc:"",thirdDoc:"",paymentDays:"",branchCode:"",lines:[],errors:[]});const E=e.get(k);p(E,"txDate",q(_,["fecha","date","tx_date"]),"fecha",C),p(E,"txDesc",q(_,["descripcion","description","detalle"]),"descripcion",C),p(E,"paymentDays",q(_,["plazo_dias","payment_days","dias_pago"]),"plazo_dias",C),p(E,"branchCode",q(_,["sucursal","branch","branch_code","sucursal_codigo"]),"sucursal",C);const B=q(_,["tercero","tercero_doc","nit_tercero","doc_tercero"]);B&&!E.thirdDoc&&(E.thirdDoc=B);const I=q(_,["cuenta","account","codigo_cuenta","account_code"]),P=ge(q(_,["debito","debit"])),z=ge(q(_,["credito","credit"])),L=q(_,["tercero_linea","line_third","tercero_line"])||(B&&B!==E.thirdDoc?B:""),N=q(_,["descripcion_linea","line_description","detalle_linea"]),M=q(_,["doc_cruce","cross_doc_ref","documento_cruce"]),O=q(_,["fecha_doc_cruce","fecha_cruce","fecha_origen","fecha_factura_cruce","cross_doc_date"]),T=q(_,["fecha_vencimiento","due_date","vencimiento","fecha_vencimiento_cruce"]);E.lines.push({rowNo:C,accountCode:I,debit:P,credit:z,lineThirdDoc:L,lineDesc:N,crossDoc:M,crossDocDate:O,lineDueDate:T})}const b=new Map,x=[],y=new Set;for(const o of e.values()){const _=[...o.errors],C=String(o.group||"").trim(),k=C.split(/[-_\s]+/);let E="",B="";if(k.length>1)E=k[0].toUpperCase(),B=k.slice(1).join("-");else{const T=C.match(/^([A-Za-z]+)(\d+)$/);T?(E=T[1].toUpperCase(),B=T[2]):B=C}let I=null;E&&(I=r(E)),!I&&C&&(I=r(C)),o.txDate||_.push("Falta fecha del comprobante"),I||_.push(`Serie / Tipo de transacción no encontrado para: "${E||C}". Asegúrate de que el nombre del grupo inicie con la serie correspondiente (ej: RC-001, CE-102, FC-202601-000001).`),o.txDesc||_.push("Falta descripción del comprobante");let P="";if(I){const T=String(I.prefix||I.code||"TX").toUpperCase(),j=I.numbering_mode==="period",H=C.match(/^(?:([A-Za-z0-9]+)[-_])?(\d{6})[-_](\d+)$/);if(H){const G=H[2],U=parseInt(H[3],10),V=String(U).padStart(6,"0");P=`${T}-${G}-${V}`}else if(j){const U=(o.txDate||new Date().toISOString().slice(0,10)).slice(0,7).replace("-",""),V=C.match(/\d+/g);if(V&&V.length>0){const R=parseInt(V[V.length-1],10),X=String(R).padStart(6,"0");P=`${T}-${U}-${X}`}else P=`${T}-${U}-${C}`}else{let G=null;if(k.length>1){const U=B.match(/\d+/g);U&&U.length>0&&(G=parseInt(U[U.length-1],10))}else{const U=C.match(/\d+/);U&&(G=parseInt(U[0],10))}if(G!==null&&!isNaN(G)){const U=String(G).padStart(8,"0");P=`${T}-${U}`}else C.toUpperCase().startsWith(T)?P=C:P=`${T}-${C}`}}else P=C;P&&I&&(y.has(P)?_.push(`Número de comprobante duplicado en el archivo: ${P}`):y.add(P));let z=null;if(o.thirdDoc&&(z=t.get(fe(o.thirdDoc)),z||_.push(`Tercero no encontrado (encabezado): ${o.thirdDoc}`)),o.txDate){const T=o.txDate.slice(0,7);if(!b.has(T)){let j=!1;typeof isPeriodClosed=="function"&&(j=await isPeriodClosed(o.txDate)),b.set(T,j)}b.get(T)&&_.push(`El período ${T} no está habilitado o está cerrado`)}const S=[];for(const T of o.lines){const j=h.get(String(T.accountCode||"").trim());if(!T.accountCode){_.push(`Fila ${T.rowNo}: falta cuenta`);continue}if(!j){_.push(`Fila ${T.rowNo}: cuenta no encontrada (${T.accountCode})`);continue}w.has(j.id)||_.push(`Fila ${T.rowNo}: la cuenta ${j.code} es de mayor; usa una cuenta auxiliar`);const H=Number(T.debit||0)>0,G=Number(T.credit||0)>0;H&&G&&_.push(`Fila ${T.rowNo}: no puede tener débito y crédito al mismo tiempo`),!H&&!G&&_.push(`Fila ${T.rowNo}: debes registrar débito o crédito`);let U=null;T.lineThirdDoc&&(U=t.get(fe(T.lineThirdDoc)),U||_.push(`Fila ${T.rowNo}: tercero de línea no encontrado (${T.lineThirdDoc})`)),j.requires_third_party&&!(U!=null&&U.id||z!=null&&z.id)&&_.push(`Fila ${T.rowNo}: la cuenta ${j.code} requiere tercero`),T.crossDocDate&&!/^\d{4}-\d{2}-\d{2}$/.test(T.crossDocDate)&&_.push(`Fila ${T.rowNo}: fecha_doc_cruce inválida ("${T.crossDocDate}"). Formato esperado: YYYY-MM-DD`),T.lineDueDate&&!/^\d{4}-\d{2}-\d{2}$/.test(T.lineDueDate)&&_.push(`Fila ${T.rowNo}: fecha_vencimiento inválida ("${T.lineDueDate}"). Formato esperado: YYYY-MM-DD`);let V=T.lineDueDate||"";!V&&T.crossDocDate&&o.paymentDays&&(V=wt(T.crossDocDate,Number(o.paymentDays||0))),S.push({rowNo:T.rowNo,account_id:j.id,debit:Number(T.debit||0),credit:Number(T.credit||0),third_party_id:(U==null?void 0:U.id)||(z==null?void 0:z.id)||null,description:T.lineDesc||o.txDesc,cross_doc_ref:T.crossDoc||"",cross_doc_date:T.crossDocDate||"",due_date:V||""})}const L=S.reduce((T,j)=>(T.debit+=Number(j.debit||0),T.credit+=Number(j.credit||0),T),{debit:0,credit:0});S.length<2&&_.push("Se requieren al menos 2 líneas contables válidas"),(Math.abs(L.debit-L.credit)>1e-4||L.debit<=0)&&_.push("Comprobante descuadrado: débito y crédito no coinciden");let N=null;o.branchCode?(N=d.get(String(o.branchCode).trim().toUpperCase())||d.get(String(o.branchCode).trim())||null,N||(_.push(`Sucursal no encontrada en el sistema: "${o.branchCode}". Se usará la sucursal del selector.`),N=l)):N=l;const M=N?((c=s.find(T=>T.id===N))==null?void 0:c.name)||N:"—",O=o.paymentDays!==void 0&&o.paymentDays!==null&&String(o.paymentDays).trim()!=="";x.push({group:o.group,resolvedNumber:P,txDate:o.txDate,txTypeLabel:I?`${I.prefix} - ${I.name}`:"—",branchLabel:M,linesCount:S.length,debit:L.debit,credit:L.credit,mode:"create",existingId:null,existingStatus:null,hasExplicitPaymentDays:O,ok:_.length===0,errors:_,payload:_.length?null:{txData:{tx_type_id:I.id,number:P,date:o.txDate,description:o.txDesc,third_party_id:(z==null?void 0:z.id)||null,user_id:(A=pb.currentUser)==null?void 0:A.id,payment_days:parseInt(o.paymentDays,10)||0,cross_enabled:S.some(T=>!!T.cross_doc_ref),status:"active",branch_id:N||null},lines:S.map((T,j)=>({account_id:T.account_id,third_party_id:T.third_party_id,debit:T.debit,credit:T.credit,description:T.description,line_order:j+1,cross_doc_ref:T.cross_doc_ref,cross_doc_date:T.cross_doc_date||null,due_date:T.due_date||null,branch_id:N||null}))}})}const D=x.map(o=>o.resolvedNumber).filter(Boolean),F=await API.checkExistingTransactionsBulk(D);for(const o of x){const _=o.resolvedNumber?F[o.resolvedNumber]:null;if(_){if(o.mode="update",o.existingId=_.id,o.existingStatus=_.status,String(_.status||"").toLowerCase()==="voided"){o.errors.push(`El comprobante ${o.resolvedNumber} se encuentra ANULADO en el sistema y no puede modificarse`),o.ok=!1,o.payload=null;continue}if(_.date){const C=String(_.date).slice(0,10),k=C.slice(0,7);if(k&&!b.has(k)){let E=!1;typeof isPeriodClosed=="function"&&(E=await isPeriodClosed(C)),b.set(k,E)}if(k&&b.get(k)){o.errors.push(`El comprobante existente ${o.resolvedNumber} pertenece a un período contable cerrado (${k})`),o.ok=!1,o.payload=null;continue}}o.ok&&o.payload&&(o.payload.txData.id=_.id,o.payload.txData.allow_update=!0,o.hasExplicitPaymentDays||delete o.payload.txData.payment_days)}}return x.sort((o,_)=>String(o.group).localeCompare(String(_.group)))}let ye="all",ue=150;function ve(u,l=!0){var y,D,F;const s=$("#mass-tx-preview"),g=$("#mass-tx-preview-body"),v=$("#mass-tx-summary"),f=$("#btn-mass-tx-run"),d=$("#mass-tx-filter-bar"),a=$("#mass-tx-pagination-wrap");if(!s||!g||!v||!f)return;l&&(ye="all",ue=150);const w=$("#mass-tx-branch"),h=w&&((y=w.options[w.selectedIndex])==null?void 0:y.text)||"—",m=u.filter(c=>c.ok),i=m.filter(c=>c.mode!=="update"),n=m.filter(c=>c.mode==="update"),r=u.filter(c=>!c.ok),t=u.reduce((c,A)=>c+(A.linesCount||0),0),e=m.some(c=>(c.linesCount||0)>50);if(d){const c=(A,o,_,C,k,E)=>{const I=ye===A?`background:${C};color:${k};border:1px solid ${E};font-weight:700;box-shadow:0 1px 2px rgba(0,0,0,.05)`:"background:#F9FAFB;color:#6B7280;border:1px solid #E5E7EB;font-weight:500";return`<button type="button" data-tx-filter="${A}" class="px-2.5 py-1 rounded-full text-[11px] transition-all cursor-pointer" style="${I}">
        ${o} <span class="ml-1 font-mono">${_}</span>
      </button>`};d.innerHTML=[c("all","Todos",u.length,"#EEF2FF","#4338CA","#C7D2FE"),c("create","Nuevos (Crear)",i.length,"#EFF6FF","#1D4ED8","#BFDBFE"),c("update","Existentes (Actualizar)",n.length,"#FEF3C7","#B45309","#FDE68A"),r.length?c("error","Con Error",r.length,"#FEF2F2","#B91C1C","#FECACA"):""].join(""),d.querySelectorAll("[data-tx-filter]").forEach(A=>{A.addEventListener("click",()=>{const o=A.getAttribute("data-tx-filter");o&&(ye=o,ue=150,ve(u,!1))})})}const p=u.filter(c=>ye==="create"?c.ok&&c.mode!=="update":ye==="update"?c.ok&&c.mode==="update":ye==="error"?!c.ok:!0),b=p.slice(0,ue);if(g.innerHTML=b.map(c=>{const A=c.mode==="update",o=c.ok?A?"Existente en BD · Se actualizarán sus líneas contables":"Nuevo comprobante · Listo para crear":c.errors[0]||"Error de validación",_=c.branchLabel||h,C=c.ok&&c.linesCount>50?`<span title="Comprobante con muchas líneas — se procesará con modo atómico" style="margin-left:4px;background:#FEF3C7;color:#92400E;border-radius:4px;padding:1px 5px;font-size:.65rem;font-weight:600">⚡ ${c.linesCount} lín.</span>`:"";let k="";return c.ok?A?k='<span class="badge badge-orange" style="background:#FEF3C7;color:#B45309;border:1px solid #FDE68A"><i class="fas fa-arrows-rotate mr-1"></i>Actualizar</span>':k='<span class="badge badge-blue" style="background:#EFF6FF;color:#1D4ED8;border:1px solid #BFDBFE"><i class="fas fa-plus-circle mr-1"></i>Crear</span>':k='<span class="badge badge-red"><i class="fas fa-circle-xmark mr-1"></i>Error</span>',`
      <tr ${c.ok?A?'style="background:#FFFDF5"':"":'style="background:#FFF7F7"'}>
        <td><strong class="font-mono" style="color:#0D2137">${esc(c.resolvedNumber)}</strong><br><span class="text-gray-400" style="font-size:10px">${esc(c.group)}</span></td>
        <td>${esc(c.txDate||"—")}</td>
        <td>${esc(c.txTypeLabel||"—")}</td>
        <td>${esc(_)}</td>
        <td>${c.linesCount}${C}</td>
        <td>${fmt(c.debit)}</td>
        <td>${fmt(c.credit)}</td>
        <td>${k}</td>
        <td class="text-xs" style="max-width:360px;white-space:normal;color:${c.ok?A?"#92400E":"#374151":"#DC2626"}">${esc(o)}</td>
      </tr>`}).join(""),a)if(p.length>ue){const c=p.length-ue;a.classList.remove("hidden"),a.innerHTML=`
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs" style="background:#F8FAFC;border:1px solid #E2E8F0;color:#475569">
          <span>Mostrando <strong>${b.length}</strong> de <strong>${p.length}</strong> comprobantes en vista previa</span>
          <button type="button" id="btn-mass-tx-show-more" class="font-semibold underline cursor-pointer" style="color:#7C3AED">Mostrar +250</button>
          <button type="button" id="btn-mass-tx-show-all" class="font-semibold underline cursor-pointer" style="color:#059669">Mostrar todos (${c} restantes)</button>
        </div>`,(D=$("#btn-mass-tx-show-more"))==null||D.addEventListener("click",()=>{ue+=250,ve(u,!1)}),(F=$("#btn-mass-tx-show-all"))==null||F.addEventListener("click",()=>{ue=p.length,ve(u,!1)})}else a.classList.add("hidden"),a.innerHTML="";const x=m.length>20||e?`<div class="rounded-lg px-3 py-2 mt-2 text-xs flex items-center gap-2" style="background:#F0FDF4;border:1px solid #BBF7D0;color:#166534">
        <i class="fas fa-bolt" style="color:#059669"></i>
        <span>Modo de <strong>Alto Rendimiento por Macro-Lotes</strong> activo: ${m.length} comprobantes (${t} líneas) se procesarán en bloques transaccionales optimizados.</span>
       </div>`:"";v.innerHTML=`
    <div class="rounded-xl p-3 mt-1" style="background:#F8FAFC;border:1px solid #E2E8F0;color:#334155">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
        <span>Total archivo: <strong>${u.length}</strong> comprobante(s) (${t} líneas)</span>
        <span style="color:#1D4ED8"><i class="fas fa-plus-circle mr-1"></i>Por crear: <strong>${i.length}</strong></span>
        <span style="color:#B45309"><i class="fas fa-arrows-rotate mr-1"></i>Por actualizar: <strong>${n.length}</strong></span>
        ${r.length?`<span style="color:#B91C1C"><i class="fas fa-circle-xmark mr-1"></i>Con error (se omitirán): <strong>${r.length}</strong></span>`:'<span style="color:#166534"><i class="fas fa-circle-check mr-1"></i><strong>Sin errores · Listo para ejecutar</strong></span>'}
      </div>
    </div>
    ${x}`,s.classList.remove("hidden"),m.length?(f.classList.remove("hidden"),f.innerHTML=`<i class="fas fa-bolt mr-1"></i>Ejecutar (${i.length} crear, ${n.length} actualizar)`):f.classList.add("hidden")}async function Qe(u){if(De||!Array.isArray(u)||!u.length)return;const l=u.filter(r=>r.ok&&r.payload);if(!l.length)return showToast("No hay comprobantes válidos para importar o actualizar","warning");De=!0;const s=$("#btn-mass-tx-run"),g=$("#mass-tx-progress-wrap"),v=$("#mass-tx-progress-bar"),f=$("#mass-tx-progress-text"),d=$("#mass-tx-result-panel");d&&(d.classList.add("hidden"),d.innerHTML=""),s&&(s.disabled=!0,s.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Procesando lote...'),g==null||g.classList.remove("hidden");let a=0,w=0,h=0;const m=[],i=100,n=Math.ceil(l.length/i);try{for(let r=0;r<n;r++){const t=r*i,e=l.slice(t,t+i),p=Math.round(t/l.length*100);v&&(v.style.width=`${p}%`),f&&(f.textContent=n>1?`Procesando lote ${r+1} de ${n} (comprobantes ${t+1} a ${t+e.length} de ${l.length})...`:`Procesando ${l.length} comprobante(s) en modo atómico...`);const b=e.map(x=>({group:x.resolvedNumber||x.group,txData:{...x.payload.txData,allow_update:!0},lines:x.payload.lines}));try{const x=await API.bulkUpsertTransactionsBatch(b);a+=Number(x.created||0),w+=Number(x.updated||0),h+=Number(x.failed||0),Array.isArray(x.errors)&&x.errors.length&&m.push(...x.errors)}catch(x){h+=e.length,m.push(`Lote ${r+1}: ${(x==null?void 0:x.message)||String(x)}`)}}if(v&&(v.style.width="100%"),f&&(f.textContent=`Proceso finalizado: ${a} creados, ${w} actualizados${h?`, ${h} con error`:""}`),d){const r=h>0,t=r?"#FFFBEB":"#F0FDF4",e=r?"#FDE68A":"#BBF7D0",p=r?"#92400E":"#166534",b=r?"fa-triangle-exclamation text-amber-600":"fa-circle-check text-emerald-600",x=m.length?`<div class="mt-3 rounded-lg p-2.5 text-xs font-mono overflow-y-auto" style="max-height:160px;background:#FEF2F2;border:1px solid #FECACA;color:#991B1B">
            <p class="font-sans font-semibold mb-1" style="color:#7F1D1D">Detalle de errores (${m.length}):</p>
            <ul class="space-y-1 list-disc pl-4">
              ${m.map(y=>`<li>${esc(y)}</li>`).join("")}
            </ul>
           </div>`:"";d.innerHTML=`
        <div class="rounded-xl p-4 transition-all" style="background:${t};border:1px solid ${e}">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-2.5">
              <i class="fas ${b} text-lg"></i>
              <div>
                <h4 class="text-sm font-bold" style="color:${p}">Resultado de la Carga Masiva</h4>
                <p class="text-xs" style="color:#4B5563">Se procesaron <strong>${l.length}</strong> comprobantes válidos del archivo.</p>
              </div>
            </div>
            <div class="flex items-center gap-2 text-xs font-semibold">
              <span class="px-2.5 py-1 rounded-lg" style="background:#EFF6FF;color:#1D4ED8;border:1px solid #BFDBFE">Creados: ${a}</span>
              <span class="px-2.5 py-1 rounded-lg" style="background:#FEF3C7;color:#B45309;border:1px solid #FDE68A">Actualizados: ${w}</span>
              ${h?`<span class="px-2.5 py-1 rounded-lg" style="background:#FEF2F2;color:#B91C1C;border:1px solid #FECACA">Con Error: ${h}</span>`:""}
            </div>
          </div>
          ${x}
        </div>`,d.classList.remove("hidden")}await API.logAudit("IMPORT","transactions","bulk",`Carga masiva: ${a} creadas, ${w} actualizadas, ${h} con error de ${l.length} comprobantes válidos`),m.length&&console.warn("[CargaMasivaTx] Errores:",m),showToast(`Carga masiva finalizada: ${a} creados, ${w} actualizados${h?`, ${h} con error`:""}`,h?"warning":"success",6e3),ee()}finally{De=!1,s&&(s.disabled=!1,s.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar carga')}}function We(){ce({filename:"plantilla_carga_terceros",sheetName:"Plantilla de Terceros",headers:["doc_type","doc_number","person_type","type","razon_social","nombres","apellidos","commercial_name","email","email2","phone","phone2","contact_name","contact_phone","advisor","address","country","dept_code","city_code","tax_regime","credit_limit","max_invoices","payment_days","active","ciiu","gc","ar","ei","rf","prf","pi","piv","responsabilidades","is_retention_agent","bank_name","bank_account","bank_account_type","payment_method","notes"],rows:[{doc_type:"31",doc_number:"900123456",person_type:"JURIDICA",type:"CLIENTE",razon_social:"CERAMICAS CONSTRUHOGAR SAS",nombres:"",apellidos:"",commercial_name:"CONSTRUHOGAR",email:"construhogar@correo.com",email2:"facturas@construhogar.com",phone:"6076330000",phone2:"3001234567",contact_name:"CARLOS ORTIZ",contact_phone:"3001234567",advisor:"JULIAN PEREZ",address:"CR 8 73-25",country:"CO",dept_code:"68",city_code:"68001",tax_regime:"COMUN",credit_limit:5e6,max_invoices:3,payment_days:30,active:"Si",ciiu:"4752",gc:"No",ar:"No",ei:"No",rf:"NO",prf:0,pi:0,piv:0,responsabilidades:"05;13;15;48;52",is_retention_agent:"Si",bank_name:"BANCO BOGOTA",bank_account:"123456789",bank_account_type:"Ahorros",payment_method:"30",notes:"Cliente corporativo"},{doc_type:"13",doc_number:"1234567890",person_type:"NATURAL",type:"PROVEEDOR",razon_social:"",nombres:"JUAN CARLOS",apellidos:"PEREZ GOMEZ",commercial_name:"",email:"juan.perez@correo.com",email2:"",phone:"3109876543",phone2:"",contact_name:"",contact_phone:"",advisor:"",address:"CL 45 12-30",country:"CO",dept_code:"05",city_code:"05001",tax_regime:"NO_RESP",credit_limit:0,max_invoices:1,payment_days:0,active:"Si",ciiu:"4711",gc:"No",ar:"No",ei:"No",rf:"NO",prf:0,pi:0,piv:0,responsabilidades:"49",is_retention_agent:"No",bank_name:"",bank_account:"",bank_account_type:"Ahorros",payment_method:"10",notes:"Proveedor insumos locales"}],indications:[["doc_type","SÍ","Código Tipo Doc DIAN o Sigla",`Tipo de documento fiscal de identificación. Se admiten códigos DIAN o siglas:
- 31 o NIT: NIT
- 13 o CC: Cédula de ciudadanía
- 22 o CE: Cédula de extranjería
- 12 o TI: Tarjeta de identidad
- 11 o RC: Registro civil
- 21 o TE: Tarjeta de extranjería
- 41 o PAS: Pasaporte
- 42 o DIE: Documento extranjero
- 47 o PEP: Permiso Especial de Permanencia
- 48 o PPT: Permiso Protección Temporal
- 50 o EXT: NIT otro país
- 91 o NUIP: NUIP`,"31"],["doc_number","SÍ","Texto / Numérico","Número de identificación sin puntos, espacios, guiones ni dígito de verificación. El sistema calcula automáticamente el DV.","900123456"],["person_type","SÍ","Texto (NATURAL / JURIDICA)","Tipo de persona legal ante la DIAN. Valores permitidos: NATURAL o JURIDICA.","JURIDICA"],["type","SÍ","Texto (Rol)","Rol funcional principal del tercero. Valores permitidos: CLIENTE, PROVEEDOR, EMPLEADO, PROPIETARIO, OTRO.","CLIENTE"],["razon_social","SÍ (si JURIDICA)","Texto Libre","Razón social completa para personas jurídicas (empresa/organización).","CERAMICAS CONSTRUHOGAR SAS"],["nombres","SÍ (si NATURAL)","Texto Libre","Nombres de la persona natural.","JUAN CARLOS"],["apellidos","SÍ (si NATURAL)","Texto Libre","Apellidos de la persona natural.","PEREZ GOMEZ"],["commercial_name","NO","Texto Libre","Nombre o marca comercial conocida.","CONSTRUHOGAR"],["tax_regime","NO","Código Régimen",`Condición tributaria / Régimen del IVA DIAN. Valores permitidos:
- COMUN (o RESP_IVA): Responsable de IVA
- NO_RESP: No Responsable de IVA
- SIMPLIFICADO (o SIMPLE): Régimen Simple
- GRAN_CONTR: Gran Contribuyente`,"COMUN"],["responsabilidades","NO","Códigos separados por ; o ,",`Códigos de responsabilidades fiscales DIAN del RUT:
05: Renta Ordinario | 07: Retefuente | 09: ReteIVA | 13: Gran Contribuyente | 14: Informante Exógena | 15: Autorretenedor | 23: Agente Retención IVA | 47: Régimen Simple | 48: Responsable IVA | 49: No Responsable IVA | 52: Facturador Electrónico`,"05;13;15;48;52"],["dept_code","NO","Código DANE Dpto (2 dígitos)","Código DANE del Departamento colombiano (Ej: 11 Bogotá, 05 Antioquia, 68 Santander, 76 Valle).","68"],["city_code","NO","Código DANE Municipio (5 dígitos)","Código DANE del Municipio colombiano (Ej: 11001 Bogotá, 05001 Medellín, 68001 Bucaramanga).","68001"],["advisor","NO","Nombre o Doc del Asesor","Asesor comercial asignado (empleado). Puede ser el nombre completo o número de documento del empleado.","JULIAN PEREZ"],["email","NO","Correo Electrónico","Correo electrónico principal para facturación electrónica y notificaciones.","contacto@empresa.com"],["email2","NO","Correo Electrónico 2","Correo alternativo o secundario.","facturas@empresa.com"],["phone","NO","Teléfono / Celular","Teléfono principal de contacto.","6076330000"],["phone2","NO","Teléfono 2","Teléfono o celular secundario.","3001234567"],["address","NO","Dirección","Dirección física del domicilio fiscal.","CR 8 73-25"],["ciiu","NO","Código Numérico (4 dígitos)","Código de actividad económica principal CIIU según RUT.","4752"],["credit_limit","NO","Número Positivo","Cupo límite de crédito comercial en pesos COP.","5000000"],["payment_days","NO","Número de Días","Plazo de crédito comercial en días por defecto.","30"],["max_invoices","NO","Número Entero","Número máximo de facturas abiertas en mora/crédito permitidas.","3"],["bank_name","NO","Texto","Nombre de la entidad bancaria del tercero o empleado (ej: Bancolombia).","Bancolombia"],["bank_account","NO","Texto / Numérico","Número de cuenta bancaria.","123456789"],["bank_account_type","NO","Texto (Ahorros / Corriente)","Tipo de cuenta bancaria: Ahorros o Corriente.","Ahorros"],["payment_method","NO","Código DIAN (30, 47, 10, 42)","Método de pago: 30 (Transf. ACH), 47 (Transf. Mismo Banco), 10 (Efectivo), 42 (Consignación).","30"],["active","NO","Texto (Si / No)","Estado del tercero: Si o No (por defecto Si).","Si"]]})}async function Ze(){var w,h;if(!can("canWrite"))return showToast("No tienes permisos para importar terceros","error");openModal('<i class="fas fa-users mr-2" style="color:#1D4ED8"></i>Carga masiva de terceros',`
    <div class="mb-2">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>CSV</strong> o <strong>Excel (.xlsx/.xls)</strong> con los terceros a registrar.
        Si el documento ya existe, el tercero será <strong>actualizado</strong>; si no existe, será <strong>creado con su Sede Principal</strong>.
      </p>
      <div class="rounded-xl p-3 mb-3" style="background:#EFF6FF;border:1px solid #BFDBFE;max-height:220px;overflow-y:auto">
        <p class="text-xs font-semibold mb-1" style="color:#1D4ED8;text-transform:uppercase;letter-spacing:.05em">Columnas requeridas</p>
        <div class="flex flex-wrap gap-2 mb-2">
          ${["doc_type","doc_number","person_type","type"].map(m=>`<code class="text-xs px-2 py-0.5 rounded font-mono" style="background:#DBEAFE;color:#1E40AF">${m}</code>`).join("")}
        </div>
        <p class="text-xs font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Columnas opcionales</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${["razon_social","nombres","apellidos","commercial_name","email","email2","phone","phone2","contact_name","contact_phone","advisor","address","country","dept_code","city_code","tax_regime","credit_limit","max_invoices","payment_days","active","ciiu","gc","ar","ei","rf","prf","pi","piv","responsabilidades","is_retention_agent","bank_name","bank_account","bank_account_type","payment_method","notes"].map(m=>`<code class="text-[10px] px-1.5 py-0.5 rounded font-mono" style="background:#F3F4F6;color:#4B5563">${m}</code>`).join("")}
        </div>
        <p class="text-xs" style="color:#1E40AF">
          <strong>doc_type</strong>: Códigos DIAN (31=NIT, 13=CC, 22=CE, 12=TI, 11=RC, 21=TE, 41=Pasaporte, 42=Doc Ext, 47=PEP, 48=PPT, 50=NIT otro país, 91=NUIP) o siglas (NIT, CC, CE, TI, PEP, PPT).<br>
          <strong>person_type</strong>: NATURAL, JURIDICA.&nbsp;
          <strong>type</strong>: CLIENTE, PROVEEDOR, EMPLEADO, PROPIETARIO, OTRO.&nbsp;
          <strong>tax_regime</strong>: COMUN, SIMPLIFICADO, NO_RESP, GRAN_CONTR.
        </p>
      </div>

      <div id="mass-tp-drop-zone" class="rounded-2xl border-2 border-dashed flex flex-col items-center justify-center py-10 cursor-pointer transition-all" style="border-color:#D1D5DB;background:#FAFAFA">
        <i class="fas fa-cloud-arrow-up text-3xl mb-3" style="color:#9CA3AF"></i>
        <p class="text-sm font-medium" style="color:#374151">Arrastra tu archivo aquí o <span style="color:#7C3AED;text-decoration:underline">haz clic para seleccionar</span></p>
        <p class="text-xs mt-1" style="color:#9CA3AF">CSV · XLSX · XLS — máx. 8 MB</p>
        <input type="file" id="mass-tp-file-input" accept=".csv,.xlsx,.xls" class="hidden">
      </div>

      <div id="mass-tp-progress-wrap" class="hidden mt-4">
        <div class="w-full rounded-full h-2" style="background:#E5E7EB">
          <div id="mass-tp-progress-bar" class="h-2 rounded-full transition-all" style="background:linear-gradient(90deg,#1D4ED8,#7C3AED);width:0%"></div>
        </div>
        <p id="mass-tp-progress-text" class="text-xs mt-2" style="color:#6B7280">Preparando...</p>
      </div>

      <div id="mass-tp-preview" class="mt-4 hidden">
        <div class="flex items-center justify-between mb-2">
          <p class="text-sm font-semibold" style="color:#0D2137">Vista previa</p>
          <button class="btn btn-outline btn-sm" id="btn-mass-tp-clear"><i class="fas fa-xmark mr-1"></i>Limpiar</button>
        </div>
        <div class="rounded-xl border overflow-hidden" style="border-color:#F0F0F0;max-height:320px;overflow-y:auto">
          <table class="data-table text-xs" id="mass-tp-preview-table">
            <thead><tr>
              <th>#</th><th>Doc</th><th>DV</th><th>Nombre / Razón Social</th><th>Tipo Persona</th><th>Rol</th><th>Email</th><th>Estado</th><th>Detalle</th>
            </tr></thead>
            <tbody id="mass-tp-preview-body"></tbody>
          </table>
        </div>
        <div id="mass-tp-summary" class="mt-2 text-xs" style="color:#6B7280"></div>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-tp-run"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,!0);let u=[];const l=$("#mass-tp-drop-zone"),s=$("#mass-tp-file-input"),g=$("#btn-mass-tp-run"),v=$("#btn-mass-tp-clear"),f=()=>{var n;u=[],(n=$("#mass-tp-preview"))==null||n.classList.add("hidden"),g==null||g.classList.add("hidden");const m=$("#mass-tp-preview-body");m&&(m.innerHTML="");const i=$("#mass-tp-summary");i&&(i.innerHTML=""),s&&(s.value="")},d=()=>{l&&(l.style.borderColor="#D1D5DB",l.style.background="#FAFAFA")};l==null||l.addEventListener("click",()=>s==null?void 0:s.click()),l==null||l.addEventListener("dragover",m=>{m.preventDefault(),l&&(l.style.borderColor="#1D4ED8",l.style.background="#EFF6FF")}),l==null||l.addEventListener("dragleave",()=>d()),l==null||l.addEventListener("drop",m=>{var n,r;m.preventDefault(),d();const i=(r=(n=m.dataTransfer)==null?void 0:n.files)==null?void 0:r[0];i&&a(i)}),s==null||s.addEventListener("change",()=>{var i;const m=(i=s.files)==null?void 0:i[0];m&&a(m)}),(w=$("#btn-mass-assets-modal-tpl"))==null||w.addEventListener("click",re),(h=$("#btn-mass-assets-modal-tpl"))==null||h.addEventListener("click",re),v==null||v.addEventListener("click",f),g==null||g.addEventListener("click",()=>at(u));async function a(m){if(m.size>8*1024*1024)return showToast("El archivo supera el límite de 8 MB","error");const i=String(m.name.split(".").pop()||"").toLowerCase();let n=[];try{if(i==="csv")n=le(await m.text());else if(i==="xlsx"||i==="xls"){const r=ie(await m.arrayBuffer());n=Array.isArray(r)?r:(r==null?void 0:r.rows)||[]}else return showToast("Formato no soportado. Usa CSV, XLSX o XLS.","error")}catch(r){return showToast(`Error al leer el archivo: ${r.message}`,"error")}if(!n.length)return showToast("El archivo no contiene datos","warning");u=et(n),tt(u)}}function et(u){const l=new Set(["11","12","13","21","22","31","41","42","47","48","50","91","NIT","NITPE","CC","CE","TI","PAS","RC","PEP","PPT","DIE","TE","NUIP","EXT","NIT EXT"]),s=new Set(["NATURAL","JURIDICA"]),g=new Set(["CLIENTE","PROVEEDOR","EMPLEADO","PROPIETARIO","OTRO"]);return u.map((v,f)=>{const d=f+2,a=(...Z)=>{for(const te of Z){const se=v[Ce(te)];if(se!==void 0&&String(se).trim()!=="")return String(se).trim()}return""},w=(Z,te=!1)=>Z?!/^(no|0|false|inactivo|inactiva)$/i.test(Z):te,h=Z=>Z.replace(/^[/\s]+|[/\s]+$/g,"").trim();let m=a("doc_type","tipo_doc","tipo_documento").toUpperCase(),i=m;window.normalizeDocType&&(i=window.normalizeDocType(i));const n=a("doc_number","numero_doc","nit","documento","doc").replace(/[^0-9a-zA-Z]/g,""),r=a("person_type","tipo_persona","persona").toUpperCase()||"NATURAL";let t=a("type","tipo","rol").toUpperCase()||"CLIENTE";(t==="ACREEDOR"||t==="TRANSPORTISTA")&&(t="PROVEEDOR"),t==="VENDEDOR"&&(t="EMPLEADO");let e=h(a("razon_social","business_name","razon").toUpperCase()),p=h(a("nombres","first_name","nombre").toUpperCase()),b=h(a("apellidos","last_name","apellido").toUpperCase()),x=h(a("commercial_name","nombre_comercial","marca").toUpperCase());const y=r==="NATURAL";if(y&&(!p||!b)){const Z=x||e;if(Z){const te=Z.split(/\s+/).filter(Boolean);if(!p&&te.length>1){const se=Math.ceil(te.length/2);p=te.slice(0,se).join(" "),b||(b=te.slice(se).join(" "))}else p||(p=Z)}}const D=y?[p,b].filter(Boolean).join(" "):e||x,F=a("email","correo").trim(),c=a("email2","correo2").trim(),A=a("phone","telefono","tel").trim(),o=a("phone2","telefono2","celular2").trim(),_=a("contact_name","contacto","nombre_contacto").trim(),C=a("contact_phone","telefono_contacto","tel_contacto").trim(),k=a("advisor","asesor","vendedor").trim(),E=a("address","direccion").toUpperCase().trim();let B=a("dept_code","cod_dept","departamento_cod").replace(/[^0-9]/g,""),I=a("city_code","cod_mun","municipio_cod","ciudad_cod").replace(/[^0-9]/g,"");const P=B?B.padStart(2,"0"):"",z=I?I.padStart(5,"0"):"",S=a("country","pais").toUpperCase()||"CO",L=a("tax_regime","regimen","tax").toUpperCase();let N="";L==="RESP_IVA"||L==="COMUN"||L==="RESPONSABLE"||L==="RESPONSABLE_IVA"||L==="48"||L==="O-48"?N="COMUN":L==="SIMPLE"||L==="SIMPLIFICADO"||L==="REGIMEN_SIMPLE"||L==="47"||L==="O-47"?N="SIMPLIFICADO":L==="NO_RESP"||L==="NO_RESPONSABLE"||L==="NO_RESPONSABLE_IVA"||L==="R-99-PN"||L==="49"||L==="53"?N="NO_RESP":(L==="GRAN_CONTR"||L==="GRAN_CONTRIBUYENTE"||L==="13"||L==="O-13")&&(N="GRAN_CONTR");const M=parseFloat(a("credit_limit","cupo_credito","cupo").replace(/[^0-9.]/g,""))||0,O=parseInt(a("max_invoices","max_facturas","facturas_maximas"),10)||1,T=parseInt(a("payment_days","plazo_dias","plazo"),10)||0,j=w(a("active","activo","estado"),!0),H=a("ciiu","actividad_economica","actividad").trim(),G=w(a("gc","gran_contribuyente"),!1),U=w(a("ar","autorretenedor"),!1),V=w(a("ei","exento_iva","exento"),!1),R=a("rf","agente_retencion","retencion").toUpperCase()||"NO",X=parseFloat(a("prf","tarifa_retefuente","retefuente"))||0,J=parseFloat(a("pi","tarifa_reteica","reteica"))||0,ae=parseFloat(a("piv","tarifa_reteiva","reteiva"))||0,ne=a("responsabilidades","resp","responsabilidades_fiscales"),K=ne?ne.split(/[;,]/).map(Z=>Z.trim().toUpperCase()).filter(Boolean):[],Te=w(a("is_retention_agent","agente_retencion_fuente"),!1),Ee=a("bank_name","banco").trim(),$e=a("bank_account","cuenta_bancaria","cuenta").trim(),xe=a("bank_account_type","tipo_cuenta","tipo_cuenta_bancaria").trim().toLowerCase().includes("corriente")?"Corriente":"Ahorros",de=a("payment_method","metodo_pago","forma_pago").trim()||($e?"30":"10"),pe=a("notes","notas","observaciones").trim(),he=K.includes("13")||K.includes("O-13")||G;let Q=N;K.length>0&&(K.includes("13")||K.includes("O-13")?Q="GRAN_CONTR":K.includes("47")||K.includes("O-47")?Q="SIMPLIFICADO":K.includes("48")?Q="COMUN":(K.includes("49")||K.includes("53"))&&(Q="NO_RESP")),Q||(Q=r==="JURIDICA"?"COMUN":"NO_RESP");const Se=(["31","50","NIT","NITPE","EXT","NIT EXT"].includes(i)||["31","50","NIT","NITPE","EXT","NIT EXT"].includes(m))&&n&&typeof calcDV=="function"?calcDV(n):"";if(!m)return{ok:!1,rowNo:d,error:`Fila ${d}: falta doc_type`};if(!l.has(m)&&!l.has(i))return{ok:!1,rowNo:d,error:`Fila ${d}: doc_type inválido (${m})`};if(!n)return{ok:!1,rowNo:d,error:`Fila ${d}: falta doc_number`};if(!s.has(r))return{ok:!1,rowNo:d,error:`Fila ${d}: person_type inválido (${r})`};if(!g.has(t))return{ok:!1,rowNo:d,error:`Fila ${d}: type inválido (${t})`};if(y&&!p&&!b)return{ok:!1,rowNo:d,error:`Fila ${d}: persona natural requiere nombres o apellidos`};if(!y&&!e&&!x)return{ok:!1,rowNo:d,error:`Fila ${d}: persona jurídica requiere razon_social`};if(!D)return{ok:!1,rowNo:d,error:`Fila ${d}: no se pudo determinar el nombre o razón social`};let Y="",W="";if(P){const te=(window.GEO_DEPTS||(typeof GEO_DEPTS<"u"?GEO_DEPTS:[])).find(se=>se.code===P||se.name===P);if(!te)return{ok:!1,rowNo:d,error:`Fila ${d}: dept_code "${P}" no encontrado en catálogo DANE`};if(Y=te.name,z){const Ue=(typeof geoMunisByDept=="function"?geoMunisByDept(P):[]).find(Ve=>Ve.code===z||Ve.name===z);if(!Ue)return{ok:!1,rowNo:d,error:`Fila ${d}: city_code "${z}" no encontrado en depto ${P} (${Y})`};W=Ue.name}}return{ok:!0,rowNo:d,docNumber:n,docType:i,dv:Se,name:D,personType:r,tpType:t,email:F,active:j,payload:{doc_type:i,doc_number:n,dv:Se,person_type:r,type:t,first_name:p,last_name:b,business_name:e,commercial_name:x,name:D,email:F,email2:c,phone:A,phone2:o,contact_name:_,contact_phone:C,advisor:k,advisor_name:"",address:E,country:S,department:Y,dept_code:P,city:W,city_code:z,tax_regime:Q,credit_limit:M,max_invoices:O,payment_days:T,active:j,ciiu:H,gc:he,ar:U,ei:V,rf:R,prf:X,pi:J,piv:ae,resp:K,is_retention_agent:Te,bank_name:Ee,bank_account:$e,bank_account_type:xe,payment_method:de,notes:pe}}})}function tt(u){const l=$("#mass-tp-preview"),s=$("#mass-tp-preview-body"),g=$("#mass-tp-summary"),v=$("#btn-mass-tp-run");if(!l||!s||!g||!v)return;const f=u.filter(a=>a.ok),d=u.filter(a=>!a.ok);s.innerHTML=u.map(a=>{if(a.ok){const w=(typeof docTypeAbbr=="function"?docTypeAbbr(a.docType):a.docType)||a.docType;return`<tr>
        <td>${a.rowNo}</td>
        <td><span class="font-semibold" style="color:#1D4ED8">${esc(w)} ${esc(a.docNumber)}</span></td>
        <td><span class="font-mono text-xs font-bold" style="color:#D97706">${esc(a.dv?"-"+a.dv:"—")}</span></td>
        <td>${esc(a.name)}</td>
        <td>${esc(a.personType)}</td>
        <td>${esc(a.tpType)}</td>
        <td>${esc(a.email||"—")}</td>
        <td><span class="badge ${a.active?"badge-green":"badge-gray"}">${a.active?"Activo":"Inactivo"}</span></td>
        <td><span class="badge badge-green">OK</span></td>
      </tr>`}return`<tr style="background:#FFF7F7">
      <td>${a.rowNo}</td>
      <td colspan="7" class="text-xs" style="color:#EF4444">${esc(a.error||"Error")}</td>
      <td><span class="badge badge-red">Error</span></td>
    </tr>`}).join(""),g.innerHTML=`<span style="color:${d.length?"#B91C1C":"#166534"}">
    ${u.length} fila(s): ${f.length} válida(s), ${d.length} con error.
    ${d.length?"Las filas con error serán omitidas.":"Listo para ejecutar."}
  </span>`,l.classList.remove("hidden"),f.length?v.classList.remove("hidden"):v.classList.add("hidden")}async function at(u){if(be)return;const l=(u||[]).filter(t=>t.ok&&t.payload);if(!l.length)return showToast("No hay filas válidas para importar","warning");be=!0;const s=$("#btn-mass-tp-run"),g=$("#mass-tp-progress-wrap"),v=$("#mass-tp-progress-bar"),f=$("#mass-tp-progress-text");s&&(s.disabled=!0,s.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Importando...'),g==null||g.classList.remove("hidden");const d=new Map,a=new Map,w=new Map,h=new Map;try{(await pb.listAll("third_parties",{})).forEach(e=>{const p=String(e.doc_number||"").replace(/[^0-9a-zA-Z]/g,""),b=window.normalizeDocType?window.normalizeDocType(e.doc_type):e.doc_type;if(p&&(d.set(`${b}|${p}`,e),d.set(`${e.doc_type}|${p}`,e),a.set(p,e)),e.type==="EMPLEADO"){const x=`${e.doc_number?e.doc_number+" - ":""}${e.name||""}`.trim(),y={id:e.id,name:e.name,doc_number:e.doc_number,label:x};e.name&&w.set(String(e.name).trim().toUpperCase(),y),p&&h.set(p,y)}})}catch(t){showToast(`Error al cargar terceros existentes: ${t.message}`,"error"),be=!1,s&&(s.disabled=!1,s.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar carga');return}let m=0,i=0,n=0;const r=[];try{for(let t=0;t<l.length;t++){const e=l[t],p=Math.round((t+1)/l.length*100);if(v&&(v.style.width=`${p}%`),f&&(f.textContent=`Procesando ${t+1} de ${l.length}: ${e.name}`),e.payload.advisor){const F=String(e.payload.advisor).trim().toUpperCase(),c=F.replace(/[^0-9a-zA-Z]/g,""),A=h.get(c)||w.get(F);A?(e.payload.advisor=A.id,e.payload.advisor_name=A.label):/^[a-zA-Z0-9]{15}$/.test(e.payload.advisor)?(e.payload.advisor=e.payload.advisor,e.payload.advisor_name=e.payload.advisor_name||""):(e.payload.advisor_name=e.payload.advisor,e.payload.advisor="")}const b=e.payload.doc_type,x=e.payload.doc_number,y=`${b}|${x}`,D=d.get(y)||a.get(x);try{let F="";if(D)await pb.update("third_parties",D.id,e.payload),F=D.id,i++;else{const c=await pb.create("third_parties",e.payload);F=c.id,d.set(y,c),a.set(x,c),m++}if(F)try{const c=await pb.listAll("third_party_branches",{filter:`third_party_id = "${F}" && is_main = true`}).catch(()=>[]),A={third_party_id:F,code:"001",name:"Sede Principal",is_main:!0,country:e.payload.country||"CO",department:e.payload.department||"",dept_code:e.payload.dept_code||"",city:e.payload.city||"",city_code:e.payload.city_code||"",address:e.payload.address||"",phone:e.payload.phone||"",phone2:e.payload.phone2||"",email:e.payload.email||"",contact_name:e.payload.contact_name||"",advisor:e.payload.advisor||"",advisor_name:e.payload.advisor_name||"",pi:e.payload.pi||0,active:e.payload.active!==!1,notes:"Sede principal generada automáticamente"};c.length||await pb.create("third_party_branches",A)}catch(c){console.warn("[CargaMasivaTp] Aviso al sincronizar sucursal principal:",c)}}catch(F){n++,r.push(`Fila ${e.rowNo} (${e.docNumber}): ${F.message}`)}}v&&(v.style.width="100%"),f&&(f.textContent="Proceso finalizado"),await API.logAudit("IMPORT","third_parties","bulk",`Carga masiva: ${m} creados, ${i} actualizados, ${n} con error`),r.length&&console.warn("[CargaMasivaTp] Errores:",r),showToast(`Carga completada: ${m} creados, ${i} actualizados${n?`, ${n} con error`:""}`,n?"warning":"success",5500),ee()}finally{be=!1,s&&(s.disabled=!1,s.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar carga')}}function Be(){ce({filename:"plantilla_plan_cuentas",sheetName:"Plan de Cuentas",headers:["codigo","nombre","tipo","naturaleza","requiere_tercero","activa","maneja_cruce","maneja_retenciones","tipos_retencion","ret_rate_reterenta","ret_rate_reteiva","ret_rate_reteica"],rows:[{codigo:"1",nombre:"ACTIVO",tipo:"act",naturaleza:"debit",requiere_tercero:"No",activa:"Si",maneja_cruce:"No",maneja_retenciones:"No",tipos_retencion:"",ret_rate_reterenta:"",ret_rate_reteiva:"",ret_rate_reteica:""},{codigo:"11",nombre:"DISPONIBLE",tipo:"act",naturaleza:"debit",requiere_tercero:"No",activa:"Si",maneja_cruce:"No",maneja_retenciones:"No",tipos_retencion:"",ret_rate_reterenta:"",ret_rate_reteiva:"",ret_rate_reteica:""},{codigo:"1105",nombre:"CAJA",tipo:"act",naturaleza:"debit",requiere_tercero:"No",activa:"Si",maneja_cruce:"No",maneja_retenciones:"No",tipos_retencion:"",ret_rate_reterenta:"",ret_rate_reteiva:"",ret_rate_reteica:""},{codigo:"110505",nombre:"Caja General",tipo:"act",naturaleza:"debit",requiere_tercero:"No",activa:"Si",maneja_cruce:"Si",maneja_retenciones:"No",tipos_retencion:"",ret_rate_reterenta:"",ret_rate_reteiva:"",ret_rate_reteica:""},{codigo:"236505",nombre:"Retención en la fuente por pagar",tipo:"pas",naturaleza:"credit",requiere_tercero:"Si",activa:"Si",maneja_cruce:"No",maneja_retenciones:"Si",tipos_retencion:"reterenta",ret_rate_reterenta:3.5,ret_rate_reteiva:"",ret_rate_reteica:""},{codigo:"24080501",nombre:"Retención IVA por pagar",tipo:"pas",naturaleza:"credit",requiere_tercero:"Si",activa:"Si",maneja_cruce:"No",maneja_retenciones:"Si",tipos_retencion:"reteiva",ret_rate_reterenta:"",ret_rate_reteiva:15,ret_rate_reteica:""}],indications:[["codigo","SÍ","Texto Numérico","Código PUC oficial de la cuenta contable sin puntos ni espacios.","11050501"],["nombre","SÍ","Texto Libre","Nombre o denominación contable de la cuenta.","Caja General Sucursal Principal"],["tipo","SÍ","Código Tipo Cuenta",`Tipo de cuenta según catálogo base. Valores válidos:
- act: Activo
- pas: Pasivo
- pat: Patrimonio
- ing: Ingresos
- gas: Gastos
- cos: Costos
- odd: Cuentas de Orden Deudoras
- odc: Cuentas de Orden Acreedoras`,"act"],["naturaleza","NO","Texto (debit / credit)","Naturaleza contable. Valores: debit (Débito) o credit (Crédito). Si se omite, se deduce automáticamente según el primer dígito de la clase PUC.","debit"],["requiere_tercero","NO","Texto (Si / No)","Indica si la cuenta exige registrar documento de tercero en cada línea contable. Valores: Si o No.","Si"],["activa","NO","Texto (Si / No)","Estado de la cuenta. Valores: Si o No (Si omitido, asume Si).","Si"],["maneja_cruce","NO","Texto (Si / No)","Indica si la cuenta requiere registrar documento de cruce de cartera/factura. Valores: Si o No.","Si"],["maneja_retenciones","NO","Texto (Si / No)","Indica si la cuenta aplica cálculo automático de retenciones. Valores: Si o No.","No"],["tipos_retencion","NO","Texto (reterenta, reteiva, reteica)","Tipos de retención asociados separados por coma. Valores válidos: reterenta, reteiva, reteica.","reterenta"],["ret_rate_reterenta","NO","Número Porcentaje","Porcentaje de tarifa de Retención en la Fuente a título de Renta.","3.5"],["ret_rate_reteiva","NO","Número Porcentaje","Porcentaje de tarifa de Retención de IVA.","15"],["ret_rate_reteica","NO","Número Porcentaje","Porcentaje de tarifa de Retención de ICA.","0.7"]]})}function ot(u,l){const s=(...M)=>{for(const O of M){const T=u[O];if(T!==void 0&&T!=="")return String(T).trim()}return""},g=M=>/^(s[ií]|yes|1|true)$/i.test(M),v=M=>{const O=parseFloat(M);return Number.isFinite(O)?O:0},f=s("codigo","code","cod","cuenta"),d=s("nombre","name","descripcion","description"),a=s("tipo","type","tipo_cuenta","account_type");if(!f)return{ok:!1,error:"Falta el código"};if(!/^\d+$/.test(f))return{ok:!1,error:`Código "${f}" no es numérico`};if(!d)return{ok:!1,error:"Falta el nombre"};if(!a)return{ok:!1,error:"Falta el tipo de cuenta"};const w=a.toLowerCase().trim(),h=l.find(M=>String(M.code).toLowerCase()===w||M.name.toLowerCase().includes(w));if(!h)return{ok:!1,error:`Tipo "${a}" no encontrado en account_types`};const m=s("naturaleza","nature","nat"),i=s("nivel","level"),n=s("codigo_padre","parent_code","padre","parent"),r=s("requiere_tercero","requires_third_party","tercero","req_tercero"),t=s("activa","active","estado"),e=/^(c|cr|credit|credito|crédito)$/i.test(m)?"credit":"debit",b=i?Math.max(1,parseInt(i,10)||1):{1:1,2:2,4:3,6:4,8:5,10:6}[f.length]??f.length;let x=n;!x&&f.length>1&&(x=f.length===2?f.slice(0,1):f.slice(0,f.length-2));const y=g(r),D=!/^(no|0|false|inactiva|inactivo)$/i.test(t),F=s("maneja_retenciones","retenciones","maneja_ret"),c=s("maneja_cruce","cruce","doc_cruce"),A=s("tipos_retencion","tipos_ret","retencion_tipos"),o=s("ret_rate_reterenta","tasa_reterenta","rate_renta"),_=s("ret_rate_reteiva","tasa_reteiva","rate_iva"),C=s("ret_rate_reteica","tasa_reteica","rate_ica"),k=g(F),E=g(c),B=["reterenta","reteiva","reteica"],I=A?A.split(/[,;\s]+/).map(M=>M.toLowerCase().trim()).filter(M=>B.includes(M)):[],P=k?I.join(","):"",z=k&&I.includes("reterenta")?v(o):0,S=k&&I.includes("reteiva")?v(_):0,L=k&&I.includes("reteica")?v(C):0,N=[];return k&&!I.length&&N.push("maneja_retenciones=Si pero no se definieron tipos_retencion"),{ok:!0,warnings:N.length?N:void 0,payload:{code:f,name:d,account_type_id:h.id,nature:e,level:b,parent_code:x,requires_third_party:y,active:D,maneja_cruce:E,maneja_retenciones:k,tipos_retencion:P,ret_rate_reterenta:z,ret_rate_reteiva:S,ret_rate_reteica:L}}}async function st(){var h,m,i;if(!can("canWrite"))return showToast("No tienes permisos para importar cuentas","error");if(me)return showToast("Importación en curso, espera...","warning");const u=await pb.listAll("account_types",{sort:"code"}),l=["codigo","nombre","tipo"],s=["naturaleza","requiere_tercero","activa","maneja_cruce"],g=["maneja_retenciones","tipos_retencion","ret_rate_reterenta","ret_rate_reteiva","ret_rate_reteica"];openModal('<i class="fas fa-list-tree mr-2" style="color:#6D28D9"></i>Importar Plan de Cuentas',`
    <div class="mb-4">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>Excel (.xlsx)</strong> o <strong>CSV</strong> con las cuentas contables.
        Si el código ya existe, la cuenta se <strong>actualiza</strong>; si no, se <strong>crea</strong>.
        Los campos de <strong>nivel</strong> y <strong>código padre</strong> se calculan automáticamente desde el código PUC.
      </p>

      <!-- Panel de columnas -->
      <div class="rounded-xl p-3 mb-3" style="background:#F5F3FF;border:1px solid #DDD6FE">
        <p class="text-xs font-semibold mb-1" style="color:#6D28D9;text-transform:uppercase;letter-spacing:.05em">Columnas requeridas</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${l.map(n=>`<code class="text-xs px-2 py-0.5 rounded" style="background:#EDE9FE;color:#6D28D9;font-weight:700">${n}</code>`).join("")}
        </div>
        <p class="text-xs font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Opcionales — Generales</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${s.map(n=>`<code class="text-xs px-2 py-0.5 rounded" style="background:#F3F4F6;color:#6B7280">${n}</code>`).join("")}
        </div>
        <p class="text-xs font-semibold mb-1" style="color:#D97706;text-transform:uppercase;letter-spacing:.05em">Opcionales — Retenciones</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${g.map(n=>`<code class="text-xs px-2 py-0.5 rounded" style="background:#FFFBEB;color:#D97706">${n}</code>`).join("")}
        </div>
        <p class="text-xs mt-1" style="color:#6B7280">
          <strong>tipo</strong>: código de letras del tipo de cuenta (ej: <em>act</em>, <em>pas</em>, <em>pat</em>, <em>ing</em>, <em>gas</em>, <em>cos</em>, <em>odd</em>, <em>odc</em>).
          <strong>tipos_retencion</strong>: <em>reterenta</em>, <em>reteiva</em>, <em>reteica</em> separados por coma.
          Las tasas (<em>ret_rate_*</em>) van en porcentaje (ej: <em>3.5</em>).
        </p>
      </div>

      <button class="btn btn-outline btn-sm mb-4" id="btn-mass-acc-dl-tmpl">
        <i class="fas fa-file-csv mr-1" style="color:#059669"></i>Descargar plantilla CSV
      </button>

      <!-- Drop zone -->
      <div id="mass-acc-drop" class="rounded-2xl border-2 border-dashed flex flex-col items-center justify-center py-10 cursor-pointer transition-all" style="border-color:#D1D5DB;background:#FAFAFA">
        <i class="fas fa-cloud-arrow-up text-3xl mb-3" style="color:#9CA3AF"></i>
        <p class="text-sm font-medium" style="color:#374151">Arrastra tu archivo aquí o <span style="color:#6D28D9;text-decoration:underline">haz clic para seleccionar</span></p>
        <p class="text-xs mt-1" style="color:#9CA3AF">XLSX · XLS · CSV — máx. 5 MB</p>
        <input type="file" id="mass-acc-file-input" accept=".csv,.xlsx,.xls" class="hidden">
      </div>

      <!-- Vista previa -->
      <div id="mass-acc-preview" class="mt-4 hidden">
        <div class="flex items-center justify-between mb-2">
          <p class="text-sm font-semibold" style="color:#0D2137">Vista previa — <span id="mass-acc-count"></span></p>
          <button class="btn btn-outline btn-sm" id="btn-mass-acc-clear"><i class="fas fa-xmark mr-1"></i>Limpiar</button>
        </div>
        <div class="rounded-xl border overflow-hidden" style="border-color:#F0F0F0;max-height:320px;overflow-y:auto">
          <table class="data-table text-xs">
            <thead>
              <tr>
                <th>#</th>
                <th>Código</th>
                <th>Nombre</th>
                <th>Tipo</th>
                <th>Nat.</th>
                <th>Req.3ro</th>
                <th>Cruce</th>
                <th>Retenciones</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody id="mass-acc-preview-body"></tbody>
          </table>
        </div>
        <div id="mass-acc-summary" class="mt-2 text-xs" style="color:#6B7280"></div>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-acc-run"><i class="fas fa-bolt mr-1"></i>Ejecutar importación</button>`,!0);let v=[];const f=document.getElementById("mass-acc-drop"),d=document.getElementById("mass-acc-file-input");(h=document.getElementById("btn-mass-acc-dl-tmpl"))==null||h.addEventListener("click",Be),f==null||f.addEventListener("click",()=>d==null?void 0:d.click()),f==null||f.addEventListener("dragover",n=>{n.preventDefault(),f.style.borderColor="#6D28D9",f.style.background="#F5F3FF"}),f==null||f.addEventListener("dragleave",()=>{f.style.borderColor="#D1D5DB",f.style.background="#FAFAFA"}),f==null||f.addEventListener("drop",n=>{var t,e;n.preventDefault(),f.style.borderColor="#D1D5DB",f.style.background="#FAFAFA";const r=(e=(t=n.dataTransfer)==null?void 0:t.files)==null?void 0:e[0];r&&a(r)}),d==null||d.addEventListener("change",()=>{var n;(n=d.files)!=null&&n[0]&&a(d.files[0])}),(m=document.getElementById("btn-mass-acc-clear"))==null||m.addEventListener("click",()=>{var n,r;v=[],(n=document.getElementById("mass-acc-preview"))==null||n.classList.add("hidden"),(r=document.getElementById("btn-mass-acc-run"))==null||r.classList.add("hidden"),d&&(d.value="")});async function a(n){var e;if(n.size>5*1024*1024)return showToast("El archivo supera 5 MB","error");const r=(e=n.name.split(".").pop())==null?void 0:e.toLowerCase();let t=[];try{if(r==="csv")t=le(await n.text());else if(r==="xlsx"||r==="xls"){const p=ie(await n.arrayBuffer());t=Array.isArray(p)?p:(p==null?void 0:p.rows)||[]}else return showToast("Formato no soportado. Usa XLSX, XLS o CSV.","error")}catch(p){return showToast("Error al leer el archivo: "+p.message,"error")}if(!t.length)return showToast("El archivo no contiene filas de datos","warning");v=t.map((p,b)=>({idx:b+1,...ot(p,u)})),w(v)}function w(n){const r=document.getElementById("mass-acc-preview-body"),t=document.getElementById("mass-acc-count"),e=document.getElementById("mass-acc-summary"),p=document.getElementById("btn-mass-acc-run"),b=document.getElementById("mass-acc-preview");if(!r||!t||!e||!b)return;const x=n.filter(c=>c.ok),y=n.filter(c=>!c.ok),D=n.filter(c=>{var A;return c.ok&&((A=c.warnings)==null?void 0:A.length)});t.textContent=`${n.length} fila(s) — ${x.length} válidas, ${y.length} con error${D.length?`, ${D.length} con advertencias`:""}`,r.innerHTML=n.map((c,A)=>{var S,L;if(!c.ok)return`<tr style="background:#FFF7F7">
          <td style="color:#EF4444">${A+1}</td>
          <td colspan="7" style="color:#EF4444">
            <i class="fas fa-circle-xmark mr-1"></i>${esc(c.error)}
          </td>
          <td><span class="badge badge-red">Error</span></td>
        </tr>`;const o=c.payload,_=((S=u.find(N=>N.id===o.account_type_id))==null?void 0:S.name)??"?",C=o.nature==="credit"?'<span class="badge" style="background:#DCFCE7;color:#166534">Cr</span>':'<span class="badge" style="background:#EFF6FF;color:#1e40af">Db</span>',k=o.requires_third_party?'<span class="badge badge-orange" style="font-size:10px">Sí</span>':'<span style="color:#9CA3AF;font-size:11px">No</span>',E=o.maneja_cruce?'<span class="badge badge-blue" style="font-size:10px">Sí</span>':'<span style="color:#9CA3AF;font-size:11px">No</span>';let B='<span style="color:#9CA3AF;font-size:11px">No</span>';if(o.maneja_retenciones){const N={reterenta:"Renta",reteiva:"IVA",reteica:"ICA"},M={reterenta:o.ret_rate_reterenta,reteiva:o.ret_rate_reteiva,reteica:o.ret_rate_reteica},O=o.tipos_retencion?o.tipos_retencion.split(",").filter(Boolean):[];B=O.length?O.map(T=>{const j=M[T];return`<span class="badge badge-orange" style="font-size:10px;margin-right:2px">${N[T]??T}${j?` ${j}%`:""}</span>`}).join(""):'<span class="badge badge-orange" style="font-size:10px">Sí<i class="fas fa-triangle-exclamation ml-1" title="Sin tipos definidos"></i></span>'}const I=(L=c.warnings)==null?void 0:L.length,P=I?"background:#FFFBEB":"",z=I?esc(c.warnings.join(" | ")):"";return`<tr style="${P}">
        <td>${A+1}${I?` <i class="fas fa-triangle-exclamation" style="color:#D97706;font-size:10px" title="${z}"></i>`:""}</td>
        <td><span class="font-semibold" style="color:#6D28D9">${esc(o.code)}</span></td>
        <td>${esc(o.name)}</td>
        <td class="text-xs" style="max-width:100px;overflow:hidden;text-overflow:ellipsis">${esc(_)}</td>
        <td>${C}</td>
        <td>${k}</td>
        <td>${E}</td>
        <td>${B}</td>
        <td><span class="badge badge-green">OK</span></td>
      </tr>`}).join("");const F=[];y.length&&F.push(`<span style="color:#EF4444"><i class="fas fa-circle-xmark mr-1"></i>${y.length} fila(s) con error serán omitidas.</span>`),D.length&&F.push(`<span style="color:#D97706"><i class="fas fa-triangle-exclamation mr-1"></i>${D.length} fila(s) con advertencias (se importarán igual).</span>`),!y.length&&!D.length&&F.push('<span style="color:#22C55E"><i class="fas fa-circle-check mr-1"></i>Todas las filas son válidas.</span>'),e.innerHTML=F.join("  "),b.classList.remove("hidden"),x.length?p==null||p.classList.remove("hidden"):p==null||p.classList.add("hidden")}(i=document.getElementById("btn-mass-acc-run"))==null||i.addEventListener("click",async()=>{const n=v.filter(y=>y.ok);if(!n.length||me)return;me=!0;const r=document.getElementById("btn-mass-acc-run");r&&(r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Importando...');let t={};try{(await pb.listAll("accounts",{})).forEach(D=>{t[D.code]=D.id})}catch(y){showToast("Error al cargar cuentas existentes: "+y.message,"error"),me=!1,r&&(r.disabled=!1,r.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar importación');return}let e=0,p=0,b=0;for(const y of n)try{const D=y.payload;if(t[D.code])await pb.update("accounts",t[D.code],D),p++;else{const F=await pb.create("accounts",D);t[D.code]=F.id,e++}}catch{b++}await API.logAudit("IMPORT","Cuenta","bulk",`${e} creadas, ${p} actualizadas, ${b} errores — campos completos`),ee(),closeModal();let x=`Importación completada: ${e} creadas, ${p} actualizadas.`;b&&(x+=` ${b} con error.`),showToast(x,b?"warning":"success",5e3),me=!1})}function Ct(u){if(!u)return null;if(u instanceof Date)return isNaN(u.getTime())?null:u.toISOString().slice(0,10);const l=String(u).trim();if(!l)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(l))return l;const s=l.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);if(s){const f=s[1].padStart(2,"0"),d=s[2].padStart(2,"0");return`${s[3]}-${d}-${f}`}const g=l.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);if(g){const f=g[1],d=g[2].padStart(2,"0"),a=g[3].padStart(2,"0");return`${f}-${d}-${a}`}const v=Number(l);if(!isNaN(v)&&v>2e4&&v<9e4){const d=Math.floor(v-25569)*86400;return new Date(d*1e3).toISOString().split("T")[0]}return null}function Oe(){ce({filename:"plantilla_unidades_copropiedades",sheetName:"Unidades Copropiedad",headers:["codigo","nombre","tipo","torre","piso","apartamento","coef_participacion","cuota_admin","area_m2","fecha_entrega","doc_propietario","tipo_doc_propietario","doc_arrendatario","tipo_doc_arrendatario","activo","notas"],rows:[{codigo:"101",nombre:"Apartamento 101",tipo:"APARTAMENTO",torre:"Torre 1",piso:"1",apartamento:"101",coef_participacion:2.15,cuota_admin:0,area_m2:68.5,fecha_entrega:"2025-02-15",doc_propietario:"900123456",tipo_doc_propietario:"NIT",doc_arrendatario:"1098765432",tipo_doc_arrendatario:"CC",activo:"Si",notas:"Unidad residencial principal"},{codigo:"P-12",nombre:"Parqueadero Privado 12",tipo:"PARQUEADERO",torre:"Sótano 1",piso:"S1",apartamento:"P-12",coef_participacion:.32,cuota_admin:5e4,area_m2:12,fecha_entrega:"2025-01-01",doc_propietario:"900123456",tipo_doc_propietario:"NIT",doc_arrendatario:"",tipo_doc_arrendatario:"",activo:"Si",notas:"Parqueadero cubierto"},{codigo:"D-03",nombre:"Deposito 03",tipo:"DEPOSITO",torre:"Sótano 1",piso:"S1",apartamento:"D-03",coef_participacion:.15,cuota_admin:2e4,area_m2:5.2,fecha_entrega:"",doc_propietario:"900123456",tipo_doc_propietario:"NIT",doc_arrendatario:"",tipo_doc_arrendatario:"",activo:"Si",notas:"Depósito subterráneo"}],indications:[["codigo","SÍ","Texto Alfanumérico","Código único de identificación de la unidad habitacional o inmueble dentro de la copropiedad.","101"],["nombre","SÍ","Texto Libre","Nombre o descripción de la unidad habitacional.","Apartamento 101"],["tipo","NO","Texto (Tipo Unidad)","Tipo de inmueble PH. Valores permitidos: APARTAMENTO, CASA, LOCAL, OFICINA, PARQUEADERO, DEPOSITO, OTRO.","APARTAMENTO"],["torre","NO","Texto Libre","Identificador de Torre, Bloque o Edificio.","Torre 1"],["piso","NO","Texto Libre","Piso, nivel o planta del inmueble (Ej: 1, 2, PB, S1).","1"],["apartamento","NO","Texto Libre","Número interno de apartamento, local o espacio sin torre.","101"],["coef_participacion","NO","Número Decimal (0-100)","Coeficiente de copropiedad de la unidad (%) para expensas comunes. Si se omite, toma 0.","2.1500"],["cuota_admin","NO","Número Positivo","Valor fijo mensual COP de administración. Si es > 0, se factura este valor fijo en vez del coeficiente.","0"],["area_m2","NO","Número Decimal","Área privada construida del inmueble en metros cuadrados.","68.50"],["fecha_entrega","NO","Fecha (YYYY-MM-DD o DD/MM/AAAA)","Fecha de entrega material del inmueble. Si se indica, las expensas del mes de entrega se liquidarán proporcionalmente y meses anteriores no se causarán.","2025-02-15"],["doc_propietario","NO","NIT / Documento","Documento de identidad del tercero propietario (debe existir previamente en Terceros o registrarse con su tipo de doc).","900123456"],["tipo_doc_propietario","NO","Tipo Documento","Tipo de documento del propietario. Valores: CC, NIT, CE, PAS, TI.","NIT"],["doc_arrendatario","NO","NIT / Documento","Documento de identidad del arrendatario, residente u ocupante (debe existir previamente en Terceros).","1098765432"],["tipo_doc_arrendatario","NO","Tipo Documento","Tipo de documento del arrendatario. Valores: CC, NIT, CE, PAS, TI.","CC"],["activo","NO","Texto (Si / No)","Estado de la unidad habitacional. Valores: Si o No (Si omitido, asume Si).","Si"],["notas","NO","Texto Libre","Observaciones o notas adicionales de la unidad habitacional.","Unidad residencial principal"]]})}function rt(u,l,s){var C,k,E,B;const g=q(u,["codigo","code","unidad","unit_code"]),v=q(u,["nombre","name","descripcion"]),f=q(u,["tipo","unit_type","tipo_unidad"])||"APARTAMENTO",d=q(u,["torre","tower","bloque"]),a=q(u,["piso","floor","nivel","planta"]),w=q(u,["apartamento","apto","apartment","num_apto"]),h=ge(q(u,["coef_participacion","coef","coeficiente","porcentaje"])),m=ge(q(u,["cuota_admin","admin_fee","cuota_administracion","cuota_fija"])),i=ge(q(u,["area_m2","area","metros_cuadrados"])),n=q(u,["fecha_entrega","delivery_date","fecha_de_entrega","f_entrega","entrega"]),r=Ct(n),t=q(u,["doc_propietario","owner_doc","documento_propietario","propietario_doc"]),e=q(u,["tipo_doc_propietario","owner_doc_type","doc_type_propietario"]).toUpperCase(),p=q(u,["doc_arrendatario","arrendatario","doc_ocupante","occupant_doc","documento_arrendatario","residente_doc"]),b=q(u,["tipo_doc_arrendatario","occupant_doc_type","tipo_doc_ocupante"]).toUpperCase(),x=q(u,["activo","active","estado"]),y=q(u,["notas","nota","notes","observaciones"]);if(!g)return{ok:!1,error:"Falta el código de la unidad"};if(!v)return{ok:!1,error:`Falta el nombre para la unidad ${g}`};const D={APARTAMENTO:"APARTAMENTO",APTO:"APARTAMENTO",CASA:"CASA",LOCAL:"LOCAL",OFICINA:"OFICINA",PARQUEADERO:"PARQUEADERO",PARQ:"PARQUEADERO",GARAJE:"PARQUEADERO",DEPOSITO:"DEPOSITO",CUARTO_UTIL:"DEPOSITO",BODEGA:"OTRO",LOTE:"OTRO",OTRO:"OTRO"},F=String(f).toUpperCase().trim(),c=D[F]||(F?"OTRO":"APARTAMENTO");if(h<0||h>100)return{ok:!1,error:`Coeficiente fuera de rango (0-100) en ${g}: ${h}`};if(m<0)return{ok:!1,error:`Cuota administración negativa en ${g}`};if(i<0)return{ok:!1,error:`Área negativa en ${g}`};if(n&&!r)return{ok:!1,error:`Formato de fecha de entrega inválido en ${g}: "${n}". Usa YYYY-MM-DD o DD/MM/AAAA.`};let A=null;if(t){const I=fe(t);if(e&&(A=((C=s.get(`${e}|${I}`))==null?void 0:C.id)||null),A||(A=((k=l.get(I))==null?void 0:k.id)||null),!A)return{ok:!1,error:`No existe tercero propietario con documento ${t}`}}let o=null;if(p){const I=fe(p);if(b&&(o=((E=s.get(`${b}|${I}`))==null?void 0:E.id)||null),o||(o=((B=l.get(I))==null?void 0:B.id)||null),!o)return{ok:!1,error:`No existe tercero arrendatario/residente con documento ${p}`}}const _=!/^(no|0|false|inactiva|inactivo)$/i.test(x);return{ok:!0,payload:{code:g,name:v,unit_type:c,tower:d,floor:a,apartment:w,coef_participacion:h,admin_fee:m,area_m2:i,delivery_date:r,owner_id:A,occupant_id:o,notes:y,active:_}}}async function nt(){var m,i,n;if(!can("canWrite"))return showToast("No tienes permisos para importar unidades","error");if(_e)return showToast("Importación en curso, espera...","warning");openModal('<i class="fas fa-building-user mr-2" style="color:#0E7490"></i>Importar Unidades Copropiedades',`
    <div class="mb-4">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>CSV</strong> o <strong>Excel (.xlsx)</strong> con unidades habitacionales.
        Si el código ya existe se <strong>actualiza</strong>; si no existe se <strong>crea</strong>.
      </p>
      <div class="rounded-xl p-3 mb-3" style="background:#F0FDFA;border:1px solid #99F6E4">
        <p class="text-xs font-semibold mb-1" style="color:#0F766E;text-transform:uppercase;letter-spacing:.05em">Columnas requeridas y opcionales</p>
        <div class="flex flex-wrap gap-2">
          ${["codigo","nombre","tipo"].map(r=>`<code class="text-xs px-2 py-0.5 rounded" style="background:#CCFBF1;color:#0F766E">${r}</code>`).join("")}
          ${["torre","piso","apartamento","coef_participacion","cuota_admin","area_m2","fecha_entrega","doc_propietario","tipo_doc_propietario","doc_arrendatario","tipo_doc_arrendatario","activo","notas"].map(r=>`<code class="text-xs px-2 py-0.5 rounded" style="background:#F3F4F6;color:#6B7280">${r} <span style="font-size:.65rem">(opcional)</span></code>`).join("")}
        </div>
      </div>
      <button class="btn btn-outline btn-sm mb-4" id="btn-mass-ph-units-dl-tmpl"><i class="fas fa-download mr-1"></i>Descargar plantilla Excel</button>
      <div id="mass-ph-units-drop" class="rounded-2xl border-2 border-dashed flex flex-col items-center justify-center py-10 cursor-pointer transition-all" style="border-color:#D1D5DB;background:#FAFAFA">
        <i class="fas fa-cloud-arrow-up text-3xl mb-3" style="color:#9CA3AF"></i>
        <p class="text-sm font-medium" style="color:#374151">Arrastra tu archivo aquí o <span style="color:#0E7490;text-decoration:underline">haz clic para seleccionar</span></p>
        <p class="text-xs mt-1" style="color:#9CA3AF">CSV · XLSX · XLS — máx. 5 MB</p>
        <input type="file" id="mass-ph-units-file-input" accept=".csv,.xlsx,.xls" class="hidden">
      </div>

      <div id="mass-ph-units-preview" class="mt-4 hidden">
        <div class="flex items-center justify-between mb-2">
          <p class="text-sm font-semibold" style="color:#0D2137">Vista previa — <span id="mass-ph-units-count"></span></p>
          <button class="btn btn-outline btn-sm" id="btn-mass-ph-units-clear"><i class="fas fa-xmark mr-1"></i>Limpiar</button>
        </div>
        <div class="rounded-xl border overflow-hidden" style="border-color:#F0F0F0;max-height:300px;overflow-y:auto">
          <table class="data-table text-xs">
            <thead>
              <tr>
                <th>#</th>
                <th>Código</th>
                <th>Nombre</th>
                <th>Tipo</th>
                <th>Torre / Piso</th>
                <th>Apto</th>
                <th>F. Entrega</th>
                <th>Propietario / Residente</th>
                <th>Operación</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody id="mass-ph-units-preview-body"></tbody>
          </table>
        </div>
        <div id="mass-ph-units-summary" class="mt-2 text-xs" style="color:#6B7280"></div>
      </div>
    </div>`,`<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-ph-units-run"><i class="fas fa-bolt mr-1"></i>Ejecutar importación</button>`,!0);let u=[];const[l,s]=await Promise.all([API.getTerceros({}),pb.listAll("ph_properties",{sort:"code"})]),g=new Map,v=new Map;l.forEach(r=>{const t=fe(r.doc_number);if(!t)return;g.has(t)||g.set(t,r);const e=`${String(r.doc_type||"").toUpperCase()}|${t}`;v.has(e)||v.set(e,r)});const f=new Map(s.map(r=>[String(r.code||"").trim().toUpperCase(),r])),d=document.getElementById("mass-ph-units-drop"),a=document.getElementById("mass-ph-units-file-input");(m=document.getElementById("btn-mass-ph-units-dl-tmpl"))==null||m.addEventListener("click",Oe),d==null||d.addEventListener("click",()=>a==null?void 0:a.click()),d==null||d.addEventListener("dragover",r=>{r.preventDefault(),d.style.borderColor="#0E7490",d.style.background="#ECFEFF"}),d==null||d.addEventListener("dragleave",()=>{d.style.borderColor="#D1D5DB",d.style.background="#FAFAFA"}),d==null||d.addEventListener("drop",r=>{var e,p;r.preventDefault(),d.style.borderColor="#D1D5DB",d.style.background="#FAFAFA";const t=(p=(e=r.dataTransfer)==null?void 0:e.files)==null?void 0:p[0];t&&w(t)}),a==null||a.addEventListener("change",()=>{var t;const r=(t=a.files)==null?void 0:t[0];r&&w(r)}),(i=document.getElementById("btn-mass-ph-units-clear"))==null||i.addEventListener("click",()=>{var r,t;u=[],(r=document.getElementById("mass-ph-units-preview"))==null||r.classList.add("hidden"),(t=document.getElementById("btn-mass-ph-units-run"))==null||t.classList.add("hidden"),a&&(a.value="")});async function w(r){if(r.size>5*1024*1024)return showToast("El archivo supera 5 MB","error");const t=r.name.split(".").pop().toLowerCase();let e=[];try{if(t==="csv")e=le(await r.text());else if(t==="xlsx"||t==="xls"){const p=ie(await r.arrayBuffer());e=Array.isArray(p)?p:(p==null?void 0:p.rows)||[]}else return showToast("Formato no soportado. Usa CSV, XLSX o XLS.","error")}catch(p){return showToast("Error al leer el archivo: "+p.message,"error")}if(!e.length)return showToast("El archivo no contiene filas de datos","warning");u=e.map((p,b)=>{const x=rt(p,g,v);if(!x.ok)return{idx:b+1,...x};const y=String(x.payload.code||"").trim().toUpperCase(),D=f.get(y),F=x.payload.owner_id?l.find(A=>A.id===x.payload.owner_id):null,c=x.payload.occupant_id?l.find(A=>A.id===x.payload.occupant_id):null;return{idx:b+1,ok:!0,mode:D?"update":"create",existingId:(D==null?void 0:D.id)||null,ownerName:(F==null?void 0:F.name)||"—",occupantName:(c==null?void 0:c.name)||"—",payload:x.payload}}),h(u)}function h(r){const t=document.getElementById("mass-ph-units-preview-body"),e=document.getElementById("mass-ph-units-count"),p=document.getElementById("mass-ph-units-summary"),b=document.getElementById("btn-mass-ph-units-run"),x=document.getElementById("mass-ph-units-preview"),y=r.filter(F=>F.ok),D=r.filter(F=>!F.ok);e.textContent=`${r.length} fila(s) — ${y.length} válidas, ${D.length} con error`,t.innerHTML=r.map(F=>{if(!F.ok)return`<tr style="background:#FFF7F7">
          <td>${F.idx}</td>
          <td colspan="8" class="text-xs" style="color:#EF4444">${esc(F.error||"Fila inválida")}</td>
          <td><span class="badge badge-red">Error</span></td>
        </tr>`;const c=F.payload,A=F.mode==="update"?'<span class="badge badge-orange">Actualizar</span>':'<span class="badge badge-blue">Crear</span>',o=c.delivery_date?`<span class="badge badge-blue text-xs" title="Fecha de entrega material"><i class="fas fa-calendar-day mr-1"></i>${esc(c.delivery_date)}</span>`:'<span class="text-xs" style="color:#9CA3AF">—</span>',_=[c.tower,c.floor?`Piso ${c.floor}`:""].filter(Boolean),C=_.length?esc(_.join(" · ")):"—",k=`<div class="text-xs leading-tight">
        <div><span class="font-semibold text-gray-500">P:</span> ${esc(F.ownerName||"—")}</div>
        ${F.occupantName&&F.occupantName!=="—"?`<div class="text-gray-500 mt-0.5"><span class="font-semibold text-purple-600">A:</span> ${esc(F.occupantName)}</div>`:""}
      </div>`;return`<tr>
        <td>${F.idx}</td>
        <td><span class="font-semibold" style="color:#0E7490">${esc(c.code)}</span></td>
        <td>${esc(c.name)}</td>
        <td><span class="badge badge-gray">${esc(c.unit_type||"—")}</span></td>
        <td>${C}</td>
        <td>${esc(c.apartment||"—")}</td>
        <td>${o}</td>
        <td>${k}</td>
        <td>${A}</td>
        <td><span class="badge badge-green">OK</span></td>
      </tr>`}).join(""),p.innerHTML=D.length?`<span style="color:#EF4444"><i class="fas fa-triangle-exclamation mr-1"></i>${D.length} fila(s) con error serán omitidas.</span>`:'<span style="color:#22C55E"><i class="fas fa-circle-check mr-1"></i>Todas las filas son válidas.</span>',x.classList.remove("hidden"),y.length?b==null||b.classList.remove("hidden"):b==null||b.classList.add("hidden")}(n=document.getElementById("btn-mass-ph-units-run"))==null||n.addEventListener("click",async()=>{const r=u.filter(y=>y.ok);if(!r.length||_e)return;_e=!0;const t=document.getElementById("btn-mass-ph-units-run");t&&(t.disabled=!0,t.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Importando...');let e=0,p=0,b=0;const x=[];try{for(const y of r)try{if(y.mode==="update"&&y.existingId)await pb.update("ph_properties",y.existingId,y.payload),p++;else{const D=await pb.create("ph_properties",y.payload);y.existingId=D.id,e++}}catch(D){b++,x.push({code:y.payload.code,error:D.message||"Error desconocido"})}await API.logAudit("IMPORT","PhProperty","bulk",`Carga masiva unidades PH: ${e} creadas, ${p} actualizadas, ${b} con error`),x.length&&console.warn("[CargaMasivaPhUnits] Errores:",x),closeModal(),showToast(`Carga completada: ${e} creadas, ${p} actualizadas${b?`, ${b} con error`:""}`,b?"warning":"success",5500)}finally{_e=!1,t&&(t.disabled=!1,t.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar importación')}})}function je(){ce({filename:"plantilla_saldos_iniciales_ph",sheetName:"Saldos Iniciales PH",headers:["codigo_unidad","periodo_origen","fecha_vencimiento","concepto_codigo","concepto_nombre","valor_pendiente","doc_propietario","cuenta_cxc","cuenta_contrapartida"],rows:[{codigo_unidad:"101",periodo_origen:"2025-11",fecha_vencimiento:"2025-11-10",concepto_codigo:"ADMIN",concepto_nombre:"Cuota Ordinaria Administración",valor_pendiente:35e4,doc_propietario:"900123456",cuenta_cxc:"130505",cuenta_contrapartida:"380505"},{codigo_unidad:"101",periodo_origen:"2025-12",fecha_vencimiento:"2025-12-10",concepto_codigo:"ADMIN",concepto_nombre:"Cuota Ordinaria Administración",valor_pendiente:35e4,doc_propietario:"900123456",cuenta_cxc:"130505",cuenta_contrapartida:"380505"},{codigo_unidad:"101",periodo_origen:"2025-12",fecha_vencimiento:"2025-12-10",concepto_codigo:"MORA",concepto_nombre:"Intereses de Mora acumulados",valor_pendiente:15400,doc_propietario:"900123456",cuenta_cxc:"130505",cuenta_contrapartida:"380505"},{codigo_unidad:"201",periodo_origen:"2025-12",fecha_vencimiento:"2025-12-10",concepto_codigo:"ADMIN",concepto_nombre:"Cuota Ordinaria Administración",valor_pendiente:42e4,doc_propietario:"800654321",cuenta_cxc:"130505",cuenta_contrapartida:"380505"},{codigo_unidad:"201",periodo_origen:"2025-12",fecha_vencimiento:"2025-12-10",concepto_codigo:"EXTRA",concepto_nombre:"Cuota Extraordinaria Fachada",valor_pendiente:1e5,doc_propietario:"800654321",cuenta_cxc:"130505",cuenta_contrapartida:"380505"}],indications:[["codigo_unidad","SÍ","Texto Alfanumérico","Código único de la unidad habitacional o inmueble (debe existir previamente en ph_properties).","101"],["periodo_origen","SÍ","Formato YYYY-MM","Año y mes al que corresponde la cuota o cobro adeudado.","2025-11"],["fecha_vencimiento","NO","Formato YYYY-MM-DD","Fecha original de vencimiento del cobro. Si se omite, se asigna el día 10 del período.","2025-11-10"],["concepto_codigo","SÍ","Código Alfanumérico","Código corto del concepto. Ejemplos: ADMIN (Administración), EXTRA (Extraordinaria), PARQ (Parqueadero), MORA (Interés de mora), SANCION (Multa/Sanción).","ADMIN"],["concepto_nombre","NO","Texto Libre","Descripción legible del concepto para el estado de cuenta.","Cuota Ordinaria Administración"],["valor_pendiente","SÍ","Número (Positivo o Negativo)","Valor pendiente en pesos (COP). Admite valores positivos (cartera pendiente de cobro) o negativos (saldos a favor o anticipos históricos del copropietario).","350000"],["doc_propietario","NO","NIT / Documento","Documento de identidad del propietario para validación y verificación de cruce.","900123456"],["cuenta_cxc","NO","Código PUC Auxiliar","Cuenta contable deudora de cartera (por defecto toma la 130505 configurada en Copropiedades).","130505"],["cuenta_contrapartida","NO","Código PUC Auxiliar","Cuenta crédito de apertura / patrimonio (por defecto toma 380505 / 311505 o la indicada en el modal).","380505"]]})}async function it(){var y,D,F;if(!can("canWrite"))return showToast("No tienes permisos para importar saldos iniciales","error");if(we)return showToast("Importación en curso, espera...","warning");const[u,l,s,g,v]=await Promise.all([API.getPhProperties(!1).catch(()=>[]),API.getPhBillingConcepts(!1).catch(()=>[]),API.getAccounts(!0).catch(()=>[]),API.getTxTypes().catch(()=>[]),API.getSetting("ph_config_v1").catch(()=>null)]);let f={};try{f=v?JSON.parse(v):{}}catch{f={}}const d=String((f==null?void 0:f.cxc_code)||"130505").trim(),a=g.find(c=>c.code==="SI"||c.prefix==="SI")||g.find(c=>c.code==="CF"||c.prefix==="CF")||g.find(c=>c.code==="CC"||c.prefix==="CC")||g[0],w=new Date().toISOString().slice(0,10);openModal('<i class="fas fa-file-invoice-dollar mr-2" style="color:#7C3AED"></i>Carga Masiva de Saldos Iniciales PH (Cartera por Concepto)',`
    <div class="mb-4">
      <p class="text-sm mb-3" style="color:#374151">
        Carga la cartera pendiente histórica por unidad discriminando cada concepto adeudado (Administración, Extraordinarias, Parqueaderos, Mora).
        El sistema creará las <strong>Facturas PH históricas</strong> y, opcionalmente, el <strong>Asiento Contable de Apertura</strong> en balance.
      </p>

      <!-- Parámetros de Sincronización Contable -->
      <div class="rounded-xl p-4 mb-4" style="background:#F5F3FF;border:1px solid #DDD6FE">
        <div class="flex items-center gap-2 mb-3">
          <input type="checkbox" id="mass-ph-bal-sync-acc" checked class="rounded text-purple-600" style="width:16px;height:16px">
          <label for="mass-ph-bal-sync-acc" class="text-xs font-bold uppercase cursor-pointer" style="color:#6D28D9">
            Generar comprobante contable de apertura automáticamente (Débito 130505 vs Contrapartida)
          </label>
        </div>

        <div id="mass-ph-bal-acc-config" class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <label class="form-label font-semibold mb-1" style="color:#4B5563">Cuenta Contrapartida (Crédito)</label>
            <input id="mass-ph-bal-offset-account" class="form-input text-xs" value="380505" placeholder="Ej: 380505 o 311505">
            <span class="text-[10px]" style="color:#6B7280">Patrimonio / Saldos iniciales</span>
          </div>
          <div>
            <label class="form-label font-semibold mb-1" style="color:#4B5563">Fecha Asiento Contable</label>
            <input id="mass-ph-bal-tx-date" type="date" class="form-input text-xs" value="${w}">
          </div>
          <div>
            <label class="form-label font-semibold mb-1" style="color:#4B5563">Tipo de Transacción</label>
            <select id="mass-ph-bal-tx-type" class="form-select text-xs">
              ${g.map(c=>`<option value="${c.id}" ${c.id===(a==null?void 0:a.id)?"selected":""}>[${c.code||c.prefix}] ${c.name||c.code}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between gap-3 mb-3">
        <button class="btn btn-outline btn-sm" id="btn-mass-ph-bal-dl-tmpl">
          <i class="fas fa-download mr-1"></i> Descargar plantilla Excel (.xlsx)
        </button>
        <span class="text-xs" style="color:#6B7280">Unidades registradas en sistema: <strong>${u.length}</strong></span>
      </div>

      <!-- Zona Dropzone -->
      <div id="mass-ph-bal-drop" class="rounded-2xl border-2 border-dashed flex flex-col items-center justify-center py-8 cursor-pointer transition-all" style="border-color:#DDD6FE;background:#FAF5FF">
        <i class="fas fa-cloud-arrow-up text-3xl mb-2" style="color:#8B5CF6"></i>
        <p class="text-sm font-medium" style="color:#374151">Arrastra tu archivo aquí o <span style="color:#7C3AED;text-decoration:underline">haz clic para seleccionar</span></p>
        <p class="text-xs mt-1" style="color:#9CA3AF">Excel (.xlsx/.xls) o CSV — máx. 8 MB</p>
        <input type="file" id="mass-ph-bal-file-input" accept=".csv,.xlsx,.xls" class="hidden">
      </div>

      <!-- Barra de progreso -->
      <div id="mass-ph-bal-progress-wrap" class="hidden mt-4">
        <div class="w-full rounded-full h-2" style="background:#E5E7EB">
          <div id="mass-ph-bal-progress-bar" class="h-2 rounded-full transition-all" style="background:linear-gradient(90deg,#7C3AED,#10B981);width:0%"></div>
        </div>
        <p id="mass-ph-bal-progress-text" class="text-xs mt-2" style="color:#6B7280">Procesando...</p>
      </div>

      <!-- Vista previa -->
      <div id="mass-ph-bal-preview" class="mt-4 hidden">
        <div class="flex items-center justify-between mb-2">
          <p class="text-sm font-semibold" style="color:#0D2137">Vista Previa de Cartera de Apertura</p>
          <button class="btn btn-outline btn-sm" id="btn-mass-ph-bal-clear"><i class="fas fa-xmark mr-1"></i>Limpiar</button>
        </div>

        <div id="mass-ph-bal-kpis" class="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3"></div>

        <div class="rounded-xl border overflow-hidden" style="border-color:#F0F0F0;max-height:280px;overflow-y:auto">
          <table class="data-table text-xs" id="mass-ph-bal-preview-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Unidad</th>
                <th>Propietario</th>
                <th>Período</th>
                <th>Vencimiento</th>
                <th>Conceptos / Detalle</th>
                <th class="text-right">Total Factura</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody id="mass-ph-bal-preview-body"></tbody>
          </table>
        </div>
        <div id="mass-ph-bal-summary" class="mt-2 text-xs" style="color:#6B7280"></div>
      </div>
    </div>
    `,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary hidden" id="btn-mass-ph-bal-run" style="background:#7C3AED;border-color:#7C3AED">
      <i class="fas fa-bolt mr-1"></i> Ejecutar Carga de Saldos Iniciales
    </button>
    `,!0);const h=document.getElementById("mass-ph-bal-sync-acc"),m=document.getElementById("mass-ph-bal-acc-config");h==null||h.addEventListener("change",()=>{m&&(m.style.display=h.checked?"grid":"none")});const i=document.getElementById("mass-ph-bal-drop"),n=document.getElementById("mass-ph-bal-file-input");(y=document.getElementById("btn-mass-ph-bal-dl-tmpl"))==null||y.addEventListener("click",je),i==null||i.addEventListener("click",()=>n==null?void 0:n.click()),i==null||i.addEventListener("dragover",c=>{c.preventDefault(),i&&(i.style.borderColor="#7C3AED",i.style.background="#EDE9FE")}),i==null||i.addEventListener("dragleave",()=>{i&&(i.style.borderColor="#DDD6FE",i.style.background="#FAF5FF")}),i==null||i.addEventListener("drop",c=>{var o,_;c.preventDefault(),i&&(i.style.borderColor="#DDD6FE",i.style.background="#FAF5FF");const A=(_=(o=c.dataTransfer)==null?void 0:o.files)==null?void 0:_[0];A&&b(A)}),n==null||n.addEventListener("change",()=>{var A;const c=(A=n==null?void 0:n.files)==null?void 0:A[0];c&&b(c)}),(D=document.getElementById("btn-mass-ph-bal-clear"))==null||D.addEventListener("click",()=>{var c,A;r=[],(c=document.getElementById("mass-ph-bal-preview"))==null||c.classList.add("hidden"),(A=document.getElementById("btn-mass-ph-bal-run"))==null||A.classList.add("hidden"),n&&(n.value="")});let r=[];const t=new Map;u.forEach(c=>{t.set(String(c.code||"").trim().toUpperCase(),c),t.set(String(c.name||"").trim().toUpperCase(),c)});const e=new Map;l.forEach(c=>{e.set(String(c.code||"").trim().toUpperCase(),c),e.set(String(c.name||"").trim().toUpperCase(),c)});const p=new Map;s.forEach(c=>p.set(String(c.code||"").trim(),c));async function b(c){var _;if(c.size>8*1024*1024)return showToast("El archivo supera 8 MB","error");const A=((_=c.name.split(".").pop())==null?void 0:_.toLowerCase())||"";let o=[];try{if(A==="csv")o=le(await c.text());else if(A==="xlsx"||A==="xls"){const C=ie(await c.arrayBuffer());o=Array.isArray(C)?C:(C==null?void 0:C.rows)||[]}else return showToast("Formato no soportado. Usa CSV, XLSX o XLS.","error")}catch(C){return showToast("Error al leer el archivo: "+C.message,"error")}if(!o.length)return showToast("El archivo no contiene filas de datos","warning");r=Et(o,t,e,d),x(r)}function x(c){const A=document.getElementById("mass-ph-bal-preview-body"),o=document.getElementById("mass-ph-bal-summary"),_=document.getElementById("mass-ph-bal-kpis"),C=document.getElementById("btn-mass-ph-bal-run"),k=document.getElementById("mass-ph-bal-preview"),E=c.filter(S=>S.ok),B=c.filter(S=>!S.ok),I=E.reduce((S,L)=>S+(L.totalAmount||0),0),P=new Set(E.map(S=>S.propertyCode)).size,z=E.reduce((S,L)=>{var N;return S+(((N=L.lines)==null?void 0:N.length)||0)},0);_&&(_.innerHTML=`
        <div class="rounded-xl p-3" style="background:#F5F3FF;border:1px solid #DDD6FE">
          <p class="text-[11px] font-semibold" style="color:#6D28D9">Total Cartera Inicial</p>
          <p class="text-lg font-bold" style="color:#5B21B6">${fmt(I)}</p>
        </div>
        <div class="rounded-xl p-3" style="background:#EEF2FF;border:1px solid #C7D2FE">
          <p class="text-[11px] font-semibold" style="color:#4338CA">Unidades Únicas</p>
          <p class="text-lg font-bold" style="color:#3730A3">${P}</p>
        </div>
        <div class="rounded-xl p-3" style="background:#ECFDF5;border:1px solid #A7F3D0">
          <p class="text-[11px] font-semibold" style="color:#047857">Facturas a Crear</p>
          <p class="text-lg font-bold" style="color:#065F46">${E.length}</p>
        </div>
        <div class="rounded-xl p-3" style="background:#FFFBEB;border:1px solid #FDE68A">
          <p class="text-[11px] font-semibold" style="color:#B45309">Líneas por Concepto</p>
          <p class="text-lg font-bold" style="color:#92400E">${z}</p>
        </div>
      `),A&&(A.innerHTML=c.map((S,L)=>{if(!S.ok)return`<tr style="background:#FFF7F7">
            <td>${L+1}</td>
            <td><strong>${esc(S.propertyCode||"—")}</strong></td>
            <td colspan="5" class="text-xs" style="color:#EF4444">${esc(S.errors.join(" | "))}</td>
            <td><span class="badge badge-red">Error</span></td>
          </tr>`;const N=S.lines.map(j=>{const H=(j.amount||0)<0;return`<span class="inline-block px-1.5 py-0.5 rounded text-[10.5px] mr-1 mb-1 font-mono" style="background:${H?"#EFF6FF":"#F3F4F6"};color:${H?"#1D4ED8":"#374151"}">${esc(j.concept_code)}: ${fmt(j.amount)}</span>`}).join(""),M=(S.totalAmount||0)<0,O=M?"color:#1D4ED8":"color:#065F46",T=M?'<span class="badge badge-blue" title="Saldo a favor / Anticipo">A favor</span>':'<span class="badge badge-green">Válida</span>';return`<tr>
          <td>${L+1}</td>
          <td><span class="font-bold" style="color:#7C3AED">${esc(S.propertyName||S.propertyCode)}</span></td>
          <td>${esc(S.ownerName||"—")}</td>
          <td><span class="badge badge-blue">${esc(S.period)}</span></td>
          <td class="text-xs">${esc(S.dueDate)}</td>
          <td><div class="max-w-[280px] overflow-hidden">${N}</div></td>
          <td class="text-right font-bold" style="${O}">${fmt(S.totalAmount)}</td>
          <td>${T}</td>
        </tr>`}).join("")),o&&(o.innerHTML=B.length?`<span style="color:#EF4444"><i class="fas fa-triangle-exclamation mr-1"></i>${B.length} grupo(s) con error serán omitidos.</span>`:`<span style="color:#22C55E"><i class="fas fa-circle-check mr-1"></i>Todas las ${E.length} facturas de apertura son válidas.</span>`),k==null||k.classList.remove("hidden"),E.length&&C?C.classList.remove("hidden"):C&&C.classList.add("hidden")}(F=document.getElementById("btn-mass-ph-bal-run"))==null||F.addEventListener("click",async()=>{var z,S,L;const c=r.filter(N=>N.ok);if(!c.length||we)return;const A=(h==null?void 0:h.checked)===!0,o=((z=document.getElementById("mass-ph-bal-offset-account"))==null?void 0:z.value.trim())||"380505",_=((S=document.getElementById("mass-ph-bal-tx-date"))==null?void 0:S.value)||w,C=((L=document.getElementById("mass-ph-bal-tx-type"))==null?void 0:L.value)||(a==null?void 0:a.id)||"";let k="";if(A){const N=p.get(o);if(!N)return showToast(`La cuenta de contrapartida "${o}" no existe en el PUC.`,"error");k=N.id}we=!0;const E=document.getElementById("btn-mass-ph-bal-run");E&&(E.disabled=!0,E.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Procesando saldos iniciales...');const B=document.getElementById("mass-ph-bal-progress-wrap"),I=document.getElementById("mass-ph-bal-progress-bar"),P=document.getElementById("mass-ph-bal-progress-text");B==null||B.classList.remove("hidden");try{await $t({groups:c,doSyncAcc:A,selectedTxTypeId:C,resolvedOffsetAccId:k,offsetAccCode:o,txDateVal:_,accountByCode:p,defaultCxcCode:d,onProgress:(T,j,H)=>{const G=Math.round(T/j*100);I&&(I.style.width=`${G}%`),P&&(P.textContent=`${H} (${T}/${j})`)}}),closeModal();const N=c.filter(T=>(T.totalAmount||0)>0).length,M=c.filter(T=>(T.totalAmount||0)<0).length;let O="Carga de saldos iniciales PH completada con éxito.";N&&M?O+=` ${N} facturas de cartera causadas y ${M} saldos a favor (anticipos) registrados.`:N?O+=` ${N} facturas de cartera causadas.`:O+=` ${M} saldos a favor (anticipos) registrados.`,showToast(O,"success",6e3),ee()}catch(N){showToast(`Error al procesar saldos iniciales: ${N.message}`,"error",7e3)}finally{we=!1,E&&(E.disabled=!1,E.innerHTML='<i class="fas fa-bolt mr-1"></i> Ejecutar Carga de Saldos Iniciales')}})}function Et(u,l,s,g){var f,d,a,w;const v=new Map;for(let h=0;h<u.length;h++){const m=u[h]||{},i=h+2,n=q(m,["codigo_unidad","codigo","unidad","unit_code","inmueble","apto"]).toUpperCase(),r=q(m,["periodo_origen","periodo","period","mes"]),t=q(m,["fecha_vencimiento","vencimiento","due_date"]),e=q(m,["concepto_codigo","codigo_concepto","concepto","concept_code"]).toUpperCase(),p=q(m,["concepto_nombre","nombre_concepto","descripcion","detalle"]),b=ge(q(m,["valor_pendiente","saldo","valor","monto","amount","total"])),x=q(m,["doc_propietario","nit_propietario","propietario","owner_doc"]),y=q(m,["cuenta_cxc","cxc_code"])||g,D=q(m,["cuenta_contrapartida","contrapartida","offset_code"]);if(!n&&!r&&b===0)continue;let F=r;r&&/^\d{4}\d{2}$/.test(r)&&(F=`${r.slice(0,4)}-${r.slice(4,6)}`);const c=`${n}__${F}`;if(!v.has(c)){const k=l.get(n),E=[];n?k||E.push(`Fila ${i}: La unidad "${n}" no existe en Copropiedades`):E.push(`Fila ${i}: Falta código de unidad`),F?/^\d{4}-\d{2}$/.test(F)||E.push(`Fila ${i}: Período inválido ("${F}"). Debe ser YYYY-MM`):E.push(`Fila ${i}: Falta período de origen`);let B=t;!B&&F&&/^\d{4}-\d{2}$/.test(F)&&(B=`${F}-10`),v.set(c,{groupKey:c,propertyCode:n,propertyId:(k==null?void 0:k.id)||null,propertyName:(k==null?void 0:k.name)||n,ownerId:(k==null?void 0:k.owner_id)||null,ownerName:((d=(f=k==null?void 0:k.expand)==null?void 0:f.owner_id)==null?void 0:d.name)||(k==null?void 0:k.owner_name)||"—",ownerDoc:x||((w=(a=k==null?void 0:k.expand)==null?void 0:a.owner_id)==null?void 0:w.doc_number)||"",period:F,dueDate:B,cxcCode:y,contraCode:D,lines:[],errors:E,totalAmount:0,ok:E.length===0})}const A=v.get(c);b===0&&A.errors.push(`Fila ${i}: El monto no puede ser cero ($0) para el concepto ${e||"—"}`),!e&&!p&&A.errors.push(`Fila ${i}: Falta código o nombre de concepto`);const o=s.get(e)||(p?s.get(p.toUpperCase()):null),_=(o==null?void 0:o.code)||e||"GEN",C=p||(o==null?void 0:o.name)||`Cobro ${_}`;A.lines.push({rowNo:i,concept_id:(o==null?void 0:o.id)||null,concept_code:_,description:C,amount:b,account_code:y}),A.totalAmount+=b,A.ok=A.errors.length===0}return Array.from(v.values())}async function $t({groups:u,doSyncAcc:l,selectedTxTypeId:s,resolvedOffsetAccId:g,offsetAccCode:v,txDateVal:f,accountByCode:d,defaultCxcCode:a,onProgress:w}){var b;const h=u.length;let m=0;const i=await pb.listAll("ph_invoices",{perPage:200}).catch(()=>[]),n=new Set(i.map(x=>String(x.number||"").toUpperCase())),r=[],t=[],e=d.get(a)||Array.from(d.values()).find(x=>{var y;return(y=x.code)==null?void 0:y.startsWith("1305")});if(!e&&l)throw new Error(`Cuenta CxC ${a} no encontrada en PUC.`);let p=1;for(const x of u){if((x.totalAmount||0)<0){if(w(m,h,`Registrando saldo a favor para ${x.propertyName} (${x.period})`),e&&g)for(const C of x.lines){const k=Math.abs(Math.round(C.amount));if(k<=0)continue;const E=C.account_code&&d.get(C.account_code)?d.get(C.account_code).id:e.id;t.push({account_id:E,debit:0,credit:k,third_party_id:x.ownerId||null,description:`Apertura Saldo a Favor PH — ${x.propertyName} (${x.period}) ${C.description}`,cross_doc_ref:`ANT-${x.propertyId||""}`,cross_doc_date:`${x.period}-01`,due_date:x.dueDate||`${x.period}-10`,invoice_id:null}),t.push({account_id:g,debit:k,credit:0,third_party_id:x.ownerId||null,description:`Contrapartida Saldo a Favor ${x.propertyName} (${x.period}) ${C.description}`,cross_doc_ref:"",invoice_id:null})}m++;continue}w(m,h,`Creando factura PH para ${x.propertyName} (${x.period})`);const F=`SI-${String(x.period||"").replace("-","")}-`;let c="";for(;!c||n.has(c);){const C=String(p++).padStart(4,"0");c=`${F}${C}`}n.add(c);const A=Math.max(1,Math.round(x.totalAmount)),o=await pb.create("ph_invoices",{number:c,period:x.period,property_id:x.propertyId,date:`${x.period}-01`,due_date:x.dueDate||`${x.period}-10`,subtotal:A,total:A,status:"posted",notes:"Saldo inicial de cartera cargado masivamente"});r.push(o);let _=1;for(const C of x.lines){const k=Math.max(0,Math.round(C.amount));if(k>0&&await pb.create("ph_invoice_lines",{invoice_id:o.id,concept_id:C.concept_id,description:C.description,amount:k,line_order:_++,account_code:C.account_code||a}),l&&e&&g){const E=`${c}-${C.concept_code}`;t.push({account_id:e.id,debit:k,credit:0,third_party_id:x.ownerId||null,description:`Apertura Cartera PH ${c} ${C.description}`,cross_doc_ref:E,cross_doc_date:`${x.period}-01`,due_date:x.dueDate||`${x.period}-10`,invoice_id:o.id}),t.push({account_id:g,debit:0,credit:k,third_party_id:x.ownerId||null,description:`Contrapartida Apertura Cartera ${c} ${C.description}`,cross_doc_ref:"",invoice_id:o.id})}}m++}if((l||t.length>=2)&&t.length>=2){w(h,h,"Generando comprobante contable de apertura en balance...");const x=t.reduce((A,o)=>A+(o.debit||0),0),y=t.reduce((A,o)=>A+(o.credit||0),0);if(Math.abs(x-y)>1)throw new Error(`Descuadre contable detectado: Débitos ${x} vs Créditos ${y}`);const D={txData:{tx_type_id:s,number:"AUTO",date:f,description:`Saldos Iniciales PH — Cartera y saldos a favor (${u.length} unidades)`,user_id:((b=pb.currentUser)==null?void 0:b.id)||void 0,cross_enabled:!0,status:"active"},lines:t.map((A,o)=>({account_id:A.account_id,debit:A.debit,credit:A.credit,third_party_id:A.third_party_id,description:A.description,cross_doc_ref:A.cross_doc_ref||void 0,cross_doc_date:A.cross_doc_date||void 0,due_date:A.due_date||void 0,line_order:o+1}))},F=await fetch(`${pb.baseUrl}/api/gravy/bulk-tx`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:pb.authToken||""},body:JSON.stringify(D)});if(!F.ok){const A=await F.json().catch(()=>({}));throw new Error(A.message||`Error en servidor contable (${F.status})`)}const c=await F.json();if(c!=null&&c.id)for(const A of r)await pb.update("ph_invoices",A.id,{tx_id:c.id}).catch(()=>{})}await API.logAudit("IMPORT","PhBalances","bulk",`Saldos iniciales PH: ${u.length} facturas de apertura causadas por valor de ${fmt(u.reduce((x,y)=>x+(y.totalAmount||0),0))}`)}function At(){var h;openModal('<i class="fas fa-shuffle mr-2" style="color:#2563EB"></i>Reemplazo Masivo de Cuenta Contable',`
      <div class="space-y-4">
        <p class="text-sm" style="color:#4B5563;line-height:1.5">
          Reemplaza una cuenta contable por otra en las líneas de asientos del período indicado.
          Puedes aplicarlo a <strong>todos los terceros</strong> de la cuenta (modo masivo) o filtrar
          y seleccionar <strong>terceros específicos</strong> para mover solo sus movimientos.
        </p>

        <!-- Campos base -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="form-group">
            <label class="form-label font-semibold">Cuenta Origen (Código)</label>
            <input id="bulk-old-account" class="form-input" placeholder="Ej: 13050501" autocomplete="off">
          </div>
          <div class="form-group">
            <label class="form-label font-semibold">Cuenta Destino (Código)</label>
            <input id="bulk-new-account" class="form-input" placeholder="Ej: 13050502" autocomplete="off">
          </div>
          <div class="form-group">
            <label class="form-label font-semibold">Fecha Desde</label>
            <input id="bulk-date-from" type="date" class="form-input">
          </div>
          <div class="form-group">
            <label class="form-label font-semibold">Fecha Hasta</label>
            <input id="bulk-date-to" type="date" class="form-input">
          </div>
        </div>

        <!-- Toggle: Filtrar por tercero -->
        <div class="flex items-start gap-3 p-3 rounded-xl" style="background:#EFF6FF;border:1px solid #BFDBFE">
          <label class="flex items-center gap-2 cursor-pointer select-none mt-0.5" style="flex-shrink:0">
            <input type="checkbox" id="bulk-filter-by-tp" class="rounded" style="accent-color:#2563EB;width:16px;height:16px">
            <i class="fas fa-user-tag text-sm" style="color:#2563EB"></i>
            <span class="text-sm font-semibold" style="color:#1D4ED8">Filtrar por tercero(s)</span>
          </label>
          <span class="text-xs" style="color:#3B82F6;line-height:1.5">
            Al activar esta opción, solo se reasignarán los movimientos de los terceros que selecciones.
            Los demás terceros de la cuenta <strong>permanecerán intactos</strong>.
          </span>
        </div>

        <!-- Sección de terceros (oculta por defecto) -->
        <div id="bulk-tp-section" class="hidden space-y-3">
          <div class="flex items-center gap-3 flex-wrap">
            <button id="btn-bulk-preview-tp" class="btn btn-outline btn-sm" style="border-color:#2563EB;color:#2563EB">
              <i class="fas fa-magnifying-glass mr-1"></i> Previsualizar terceros
            </button>
            <span id="bulk-tp-status" class="text-xs" style="color:#6B7280"></span>
          </div>
          <div id="bulk-tp-table-wrap" class="hidden rounded-xl border overflow-hidden" style="max-height:270px;overflow-y:auto;border-color:#E5E7EB">
            <table class="data-table text-xs w-full">
              <thead>
                <tr>
                  <th style="width:36px;text-align:center">
                    <input type="checkbox" id="bulk-tp-select-all" title="Seleccionar / Deseleccionar todos" style="cursor:pointer;accent-color:#2563EB">
                  </th>
                  <th>NIT / Documento</th>
                  <th>Nombre del Tercero</th>
                  <th style="text-align:right"># Líneas</th>
                </tr>
              </thead>
              <tbody id="bulk-tp-tbody"></tbody>
            </table>
          </div>
          <p id="bulk-tp-selection-count" class="text-xs hidden" style="color:#2563EB"></p>
        </div>

        <!-- Advertencia -->
        <div class="p-3 rounded-lg text-xs flex gap-2 items-start" style="background:#FFFBEB; border:1px solid #FDE68A; color:#B45309">
          <i class="fas fa-triangle-exclamation mt-0.5 text-sm"></i>
          <div>
            <strong>Atención:</strong> Esta acción modificará permanentemente los registros contables históricos en el rango indicado.
            Se recomienda descargar una copia de respaldo antes de continuar.
          </div>
        </div>
      </div>
      `,`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-bulk-replace-execute" style="background:#2563EB; border-color:#2563EB">
        <i class="fas fa-shuffle mr-1"></i> Ejecutar Reemplazo
      </button>
      `,!1);const u=$("#bulk-filter-by-tp"),l=$("#bulk-tp-section"),s=$("#btn-bulk-preview-tp"),g=$("#bulk-tp-status"),v=$("#bulk-tp-table-wrap"),f=$("#bulk-tp-tbody"),d=$("#bulk-tp-select-all"),a=$("#bulk-tp-selection-count"),w=()=>{const m=document.querySelectorAll(".bulk-tp-check").length,i=document.querySelectorAll(".bulk-tp-check:checked").length;a&&(a.textContent=`${i} de ${m} tercero(s) seleccionado(s)`,a.classList.toggle("hidden",m===0)),d&&(d.indeterminate=i>0&&i<m)};u==null||u.addEventListener("change",()=>{const m=u.checked;l==null||l.classList.toggle("hidden",!m),m||(v==null||v.classList.add("hidden"),f&&(f.innerHTML=""),g&&(g.textContent=""),a==null||a.classList.add("hidden"))}),s==null||s.addEventListener("click",async()=>{var r;const m=getInputVal("bulk-old-account").trim(),i=getInputVal("bulk-date-from"),n=getInputVal("bulk-date-to");if(!m||!i||!n)return showToast("Completa la cuenta origen y el rango de fechas antes de previsualizar","warning");g&&(g.textContent="Cargando terceros…"),v==null||v.classList.add("hidden"),a==null||a.classList.add("hidden"),f&&(f.innerHTML="");try{const t=await pb.send(`/api/gravy/bulk-replace-account/preview?oldCode=${encodeURIComponent(m)}&startDate=${encodeURIComponent(i)}&endDate=${encodeURIComponent(n)}`,{method:"GET"});if(!(t!=null&&t.success)){g&&(g.textContent=(t==null?void 0:t.message)||"Error al cargar terceros.");return}if(!((r=t.terceros)!=null&&r.length)){g&&(g.textContent="No se encontraron terceros con movimientos en ese período para la cuenta indicada.");return}f&&(f.innerHTML=t.terceros.map(e=>`
          <tr>
            <td style="text-align:center">
              <input type="checkbox" class="bulk-tp-check" value="${esc(e.id)}" checked style="cursor:pointer;accent-color:#2563EB">
            </td>
            <td><span class="font-mono text-xs" style="color:#1E40AF">${esc(e.doc_number||"—")}</span></td>
            <td>${esc(e.name||"Sin nombre")}</td>
            <td style="text-align:right"><span class="badge badge-blue">${e.line_count}</span></td>
          </tr>
        `).join(""),f.querySelectorAll(".bulk-tp-check").forEach(e=>{e.addEventListener("change",()=>{const p=f.querySelectorAll(".bulk-tp-check"),b=f.querySelectorAll(".bulk-tp-check:checked");d&&(d.checked=b.length===p.length,d.indeterminate=b.length>0&&b.length<p.length),w()})})),g&&(g.textContent=`${t.total} tercero(s) encontrado(s) con movimientos.`),d&&(d.checked=!0,d.indeterminate=!1),v==null||v.classList.remove("hidden"),w()}catch(t){g&&(g.textContent=`Error: ${t.message}`),showToast("No se pudo cargar la lista de terceros","error")}}),d==null||d.addEventListener("change",()=>{const m=d.checked;document.querySelectorAll(".bulk-tp-check").forEach(i=>{i.checked=m}),w()}),(h=$("#btn-bulk-replace-execute"))==null||h.addEventListener("click",async()=>{const m=getInputVal("bulk-old-account").trim(),i=getInputVal("bulk-new-account").trim(),n=getInputVal("bulk-date-from"),r=getInputVal("bulk-date-to"),t=(u==null?void 0:u.checked)??!1;if(!m||!i||!n||!r)return showToast("Por favor completa todos los campos","warning");if(t){const e=Array.from(document.querySelectorAll(".bulk-tp-check:checked")).map(y=>y.value).filter(y=>y);if(!e.length)return showToast("Selecciona al menos un tercero de la lista antes de ejecutar","warning");const p=e.length,b=document.querySelectorAll(".bulk-tp-check").length,x=p===b?`<strong>todos los ${p}</strong> tercero(s)`:`<strong>${p}</strong> de ${b} tercero(s)`;confirmDialog("Confirmar Reemplazo por Tercero(s)",`¿Reasignar ${x} de la cuenta <strong>${esc(m)}</strong>
         a la cuenta <strong>${esc(i)}</strong>
         en el período del <strong>${n}</strong> al <strong>${r}</strong>?
         <br><br>Los demás terceros de la cuenta <strong>permanecerán intactos</strong>.
         <br>Esta acción no se puede deshacer automáticamente.`,async()=>{try{showToast("Procesando reemplazo filtrado por tercero(s)…","info");const y=await pb.send("/api/gravy/bulk-replace-account-by-third-party",{method:"POST",body:JSON.stringify({oldAccountCode:m,newAccountCode:i,startDate:n,endDate:r,thirdPartyIds:e}),headers:{"Content-Type":"application/json"}});y!=null&&y.success?(closeModal(),showToast(y.message,"success")):showToast(y.message||"Ocurrió un error inesperado","error")}catch(y){showToast(y.message||"Error al ejecutar el reemplazo por tercero","error")}})}else confirmDialog("Confirmar Reemplazo Masivo",`¿Reemplazar la cuenta <strong>${esc(m)}</strong> por la cuenta
         <strong>${esc(i)}</strong> en el lapso del
         <strong>${n}</strong> al <strong>${r}</strong>?
         <br><br>Esta acción moverá los movimientos de <strong>todos los terceros</strong> de la cuenta.
         No se puede deshacer de forma automática.`,async()=>{try{showToast("Procesando reemplazo en lote…","info");const e=await pb.send("/api/gravy/bulk-replace-account",{method:"POST",body:JSON.stringify({oldAccountCode:m,newAccountCode:i,startDate:n,endDate:r}),headers:{"Content-Type":"application/json"}});e&&e.success?(closeModal(),showToast(e.message,"success")):showToast(e.message||"Ocurrió un error inesperado","error")}catch(e){showToast(e.message||"Error al ejecutar el reemplazo","error")}})})}async function kt(){if(!(requireRole("admin")||requireRole("superadmin"))){showToast("Acceso denegado: Se requiere rol Administrador o Superadmin.","error");return}openModal('<i class="fas fa-user-pen mr-2" style="color:#4F46E5"></i>Reasignación masiva de terceros',`
      <div class="space-y-4 text-sm" style="color:#374151">
        <p class="text-xs" style="color:#4B5563;line-height:1.6">
          Transfiere masivamente todos o parte de los asientos contables y comprobantes causados
          por error a un <strong>tercero origen</strong> hacia el <strong>tercero destino</strong> correcto.
        </p>

        <!-- ── Buscadores Reactivos de Terceros ── -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Tercero Origen -->
          <div class="form-group relative">
            <label class="form-label font-semibold text-xs" style="color:#DC2626">
              <i class="fas fa-user-minus mr-1"></i>Tercero Origen (A sustituir) *
            </label>
            <input id="bulk-tp-old-search" class="form-input" placeholder="Buscar por NIT o Nombre..." autocomplete="off">
            <input type="hidden" id="bulk-tp-old-id">
            <div id="bulk-tp-old-dropdown" class="hidden absolute left-0 right-0 z-50 bg-white border border-gray-200 rounded-xl shadow-lg mt-1 max-h-48 overflow-y-auto text-xs"></div>
            <div id="bulk-tp-old-selected" class="hidden mt-1 p-2 rounded-lg text-xs flex justify-between items-center" style="background:#FEF2F2;border:1px solid #FECACA;color:#991B1B">
              <span id="bulk-tp-old-text" class="font-medium"></span>
              <button type="button" id="btn-bulk-tp-old-clear" class="text-xs underline hover:text-red-900">Cambiar</button>
            </div>
          </div>

          <!-- Tercero Destino -->
          <div class="form-group relative">
            <label class="form-label font-semibold text-xs" style="color:#16A34A">
              <i class="fas fa-user-check mr-1"></i>Tercero Destino (El correcto) *
            </label>
            <input id="bulk-tp-new-search" class="form-input" placeholder="Buscar por NIT o Nombre..." autocomplete="off">
            <input type="hidden" id="bulk-tp-new-id">
            <div id="bulk-tp-new-dropdown" class="hidden absolute left-0 right-0 z-50 bg-white border border-gray-200 rounded-xl shadow-lg mt-1 max-h-48 overflow-y-auto text-xs"></div>
            <div id="bulk-tp-new-selected" class="hidden mt-1 p-2 rounded-lg text-xs flex justify-between items-center" style="background:#F0FDF4;border:1px solid #BBF7D0;color:#166534">
              <span id="bulk-tp-new-text" class="font-medium"></span>
              <button type="button" id="btn-bulk-tp-new-clear" class="text-xs underline hover:text-green-900">Cambiar</button>
            </div>
          </div>
        </div>

        <!-- ── Rango de Fechas y Opción de Encabezados ── -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="form-group">
            <label class="form-label font-semibold text-xs">Fecha Desde *</label>
            <input id="bulk-tp-date-from" type="date" class="form-input">
          </div>
          <div class="form-group">
            <label class="form-label font-semibold text-xs">Fecha Hasta *</label>
            <input id="bulk-tp-date-to" type="date" class="form-input">
          </div>
        </div>

        <div class="flex items-center gap-2 p-2.5 rounded-lg border text-xs" style="background:#F9FAFB;border-color:#E5E7EB">
          <input type="checkbox" id="bulk-tp-update-headers" checked style="accent-color:#4F46E5;width:15px;height:15px">
          <label for="bulk-tp-update-headers" class="cursor-pointer select-none font-medium" style="color:#374151">
            Actualizar también el tercero en el encabezado de los comprobantes (<span class="font-mono text-[11px]">transactions</span>)
          </label>
        </div>

        <!-- ── Botón de Análisis / Preview ── -->
        <div class="flex items-center gap-3">
          <button id="btn-bulk-tp-analyze" class="btn btn-outline btn-sm" style="border-color:#4F46E5;color:#4F46E5">
            <i class="fas fa-magnifying-glass-chart mr-1"></i> Analizar movimientos del tercero
          </button>
          <span id="bulk-tp-analyze-status" class="text-xs" style="color:#6B7280"></span>
        </div>

        <!-- ── Resultado del Análisis (Resumen + Tabla) ── -->
        <div id="bulk-tp-analysis-wrap" class="hidden space-y-3">
          <!-- Alerta DIAN si aplica -->
          <div id="bulk-tp-dian-alert" class="hidden p-3 rounded-lg text-xs flex gap-2 items-start" style="background:#EFF6FF;border:1px solid #BFDBFE;color:#1E40AF">
            <i class="fas fa-circle-info mt-0.5 text-sm" style="color:#2563EB"></i>
            <div>
              <strong>Aviso de Documentos Electrónicos DIAN:</strong>
              Se detectaron <span id="bulk-tp-dian-count" class="font-bold">0</span> documento(s) con transmisión electrónica para este tercero en el período.
              Los documentos electrónicos emitidos formalmente ante la DIAN no se alteran para proteger la validez legal tributaria.
            </div>
          </div>

          <!-- Resumen de Métricas -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div class="p-2.5 rounded-xl border text-center" style="background:#F8FAFC;border-color:#E2E8F0">
              <span class="block text-[10px] uppercase font-semibold text-gray-500">Cuentas</span>
              <span id="bulk-tp-stat-accounts" class="text-base font-bold text-gray-800">0</span>
            </div>
            <div class="p-2.5 rounded-xl border text-center" style="background:#F8FAFC;border-color:#E2E8F0">
              <span class="block text-[10px] uppercase font-semibold text-gray-500">Líneas contables</span>
              <span id="bulk-tp-stat-lines" class="text-base font-bold text-indigo-600">0</span>
            </div>
            <div class="p-2.5 rounded-xl border text-center" style="background:#F8FAFC;border-color:#E2E8F0">
              <span class="block text-[10px] uppercase font-semibold text-gray-500">Comprobantes</span>
              <span id="bulk-tp-stat-headers" class="text-base font-bold text-gray-800">0</span>
            </div>
            <div class="p-2.5 rounded-xl border text-center" style="background:#F8FAFC;border-color:#E2E8F0">
              <span class="block text-[10px] uppercase font-semibold text-gray-500">Total Débitos</span>
              <span id="bulk-tp-stat-debit" class="text-xs font-bold text-emerald-600">$0</span>
            </div>
          </div>

          <!-- Tabla de Cuentas Afectadas -->
          <div class="rounded-xl border overflow-hidden" style="max-height:220px;overflow-y:auto;border-color:#E5E7EB">
            <table class="data-table text-xs w-full">
              <thead>
                <tr>
                  <th style="width:36px;text-align:center">
                    <input type="checkbox" id="bulk-tp-select-all-acc" title="Seleccionar todas" style="accent-color:#4F46E5;cursor:pointer">
                  </th>
                  <th>Cuenta Contable</th>
                  <th style="text-align:right"># Líneas</th>
                  <th style="text-align:right">Débito</th>
                  <th style="text-align:right">Crédito</th>
                </tr>
              </thead>
              <tbody id="bulk-tp-accounts-tbody"></tbody>
            </table>
          </div>
          <p id="bulk-tp-acc-sel-count" class="text-[11px]" style="color:#4F46E5"></p>
        </div>

        <!-- ── Advertencia de Riesgo ── -->
        <div class="p-3 rounded-xl text-xs flex gap-2 items-start" style="background:#FFFBEB;border:1px solid #FDE68A;color:#B45309">
          <i class="fas fa-triangle-exclamation mt-0.5 text-sm"></i>
          <div>
            <strong>Operación de alto impacto contable:</strong> Esta acción modificará permanentemente los registros históricos en la base de datos.
            Se aplicará un proceso de <strong>doble confirmación con código de seguridad</strong> antes de ejecutar.
          </div>
        </div>
      </div>
    `,`
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-bulk-tp-execute" style="background:#4F46E5;border-color:#4F46E5;color:#fff" disabled>
        <i class="fas fa-shuffle mr-1"></i> Proceder a Reasignar
      </button>
    `,!1);const l=$("#bulk-tp-old-search"),s=$("#bulk-tp-old-id"),g=$("#bulk-tp-old-dropdown"),v=$("#bulk-tp-old-selected"),f=$("#bulk-tp-old-text"),d=$("#btn-bulk-tp-old-clear"),a=$("#bulk-tp-new-search"),w=$("#bulk-tp-new-id"),h=$("#bulk-tp-new-dropdown"),m=$("#bulk-tp-new-selected"),i=$("#bulk-tp-new-text"),n=$("#btn-bulk-tp-new-clear"),r=$("#bulk-tp-date-from"),t=$("#bulk-tp-date-to"),e=$("#bulk-tp-update-headers"),p=$("#btn-bulk-tp-analyze"),b=$("#bulk-tp-analyze-status"),x=$("#bulk-tp-analysis-wrap"),y=$("#bulk-tp-dian-alert"),D=$("#bulk-tp-dian-count"),F=$("#bulk-tp-stat-accounts"),c=$("#bulk-tp-stat-lines"),A=$("#bulk-tp-stat-headers"),o=$("#bulk-tp-stat-debit"),_=$("#bulk-tp-accounts-tbody"),C=$("#bulk-tp-select-all-acc"),k=$("#bulk-tp-acc-sel-count"),E=$("#btn-bulk-tp-execute");let B=[];try{B=await API.getTerceros({})}catch{try{B=await pb.listAll("third_parties",{})}catch{}}const I=(S,L,N,M,O,T,j)=>{if(!S||!L||!N||!M||!O)return;let H=null;S.addEventListener("input",()=>{clearTimeout(H),H=setTimeout(()=>{const G=S.value.trim().toLowerCase();if(G.length<2){N.classList.add("hidden"),N.innerHTML="";return}const U=j?s==null?void 0:s.value:w==null?void 0:w.value,V=B.filter(R=>{if(R.id===U)return!1;const X=String(R.name||"").toLowerCase(),J=String(R.doc_number||"").toLowerCase();return X.includes(G)||J.includes(G)}).slice(0,15);if(!V.length){N.innerHTML='<div class="p-2.5 text-gray-400 text-center">No se encontraron terceros</div>',N.classList.remove("hidden");return}N.innerHTML=V.map(R=>`
          <div class="bulk-tp-item p-2 hover:bg-indigo-50 cursor-pointer border-b last:border-0 border-gray-100 flex items-center justify-between"
               data-id="${esc(R.id)}" data-doc="${esc(R.doc_number||"")}" data-name="${esc(R.name||"")}">
            <div>
              <span class="font-semibold text-gray-800">${esc(R.name||"Sin nombre")}</span>
              <span class="block text-[11px] text-gray-500 font-mono">NIT/Doc: ${esc(R.doc_number||"—")}</span>
            </div>
            <i class="fas fa-check text-indigo-600 text-xs opacity-0 hover:opacity-100"></i>
          </div>
        `).join(""),N.classList.remove("hidden"),N.querySelectorAll(".bulk-tp-item").forEach(R=>{R.addEventListener("click",()=>{const X=R.getAttribute("data-id")||"",J=R.getAttribute("data-doc")||"",ae=R.getAttribute("data-name")||"";L.value=X,O.textContent=`[${J}] ${ae}`,S.classList.add("hidden"),N.classList.add("hidden"),M.classList.remove("hidden"),P()})})},200)}),T==null||T.addEventListener("click",()=>{L.value="",S.value="",M.classList.add("hidden"),S.classList.remove("hidden"),S.focus(),P()})};I(l,s,g,v,f,d,!1),I(a,w,h,m,i,n,!0),document.addEventListener("click",S=>{!(g!=null&&g.contains(S.target))&&S.target!==l&&(g==null||g.classList.add("hidden")),!(h!=null&&h.contains(S.target))&&S.target!==a&&(h==null||h.classList.add("hidden"))});const P=()=>{x==null||x.classList.add("hidden"),b&&(b.textContent=""),_&&(_.innerHTML=""),E&&(E.disabled=!0)};r==null||r.addEventListener("change",P),t==null||t.addEventListener("change",P);const z=()=>{const S=document.querySelectorAll(".bulk-tp-acc-check").length,L=document.querySelectorAll(".bulk-tp-acc-check:checked").length;k&&(k.textContent=`${L} de ${S} cuenta(s) seleccionada(s) para reasignar`),C&&(C.indeterminate=L>0&&L<S),E&&(E.disabled=L===0)};p==null||p.addEventListener("click",async()=>{var O;const S=(s==null?void 0:s.value)||"",L=(w==null?void 0:w.value)||"",N=(r==null?void 0:r.value)||"",M=(t==null?void 0:t.value)||"";if(!S)return showToast("Selecciona el tercero de origen","warning");if(!L)return showToast("Selecciona el tercero de destino","warning");if(S===L)return showToast("El tercero origen y destino no pueden ser el mismo","warning");if(!N||!M)return showToast("Especifica el rango de fechas a analizar","warning");b&&(b.textContent="Analizando movimientos..."),P();try{const T=await pb.send(`/api/gravy/bulk-replace-third-party/preview?oldThirdPartyId=${encodeURIComponent(S)}&startDate=${N}&endDate=${M}`,{method:"GET"});if(!(T!=null&&T.success)){b&&(b.textContent=(T==null?void 0:T.message)||"Error al analizar movimientos.");return}const j=T.summary||{};if(F&&(F.textContent=String(j.total_accounts||0)),c&&(c.textContent=String(j.total_lines||0)),A&&(A.textContent=String(j.header_transactions||0)),o&&(o.textContent=fmt(j.total_debit||0)),j.electronic_dian_docs>0?(D&&(D.textContent=String(j.electronic_dian_docs)),y==null||y.classList.remove("hidden")):y==null||y.classList.add("hidden"),!((O=T.accounts)!=null&&O.length)&&!j.header_transactions){b&&(b.textContent="El tercero no tiene movimientos contables en el período indicado.");return}_&&(_.innerHTML=T.accounts.map(H=>`
          <tr>
            <td style="text-align:center">
              <input type="checkbox" class="bulk-tp-acc-check" value="${esc(H.id)}" checked style="accent-color:#4F46E5;cursor:pointer">
            </td>
            <td>
              <span class="font-mono font-semibold text-gray-800">${esc(H.code)}</span> — ${esc(H.name)}
            </td>
            <td style="text-align:right" class="font-semibold">${H.line_count}</td>
            <td style="text-align:right;color:#059669">${fmt(H.total_debit)}</td>
            <td style="text-align:right;color:#DC2626">${fmt(H.total_credit)}</td>
          </tr>
        `).join(""),_.querySelectorAll(".bulk-tp-acc-check").forEach(H=>{H.addEventListener("change",()=>{const G=_.querySelectorAll(".bulk-tp-acc-check"),U=_.querySelectorAll(".bulk-tp-acc-check:checked");C&&(C.checked=U.length===G.length,C.indeterminate=U.length>0&&U.length<G.length),z()})})),C&&(C.checked=!0,C.indeterminate=!1),x==null||x.classList.remove("hidden"),b&&(b.textContent="Análisis completado. Revisa las cuentas antes de continuar."),z()}catch(T){b&&(b.textContent=`Error: ${T.message}`),showToast("No se pudo analizar los movimientos del tercero","error")}}),C==null||C.addEventListener("change",()=>{const S=C.checked;document.querySelectorAll(".bulk-tp-acc-check").forEach(L=>{L.checked=S}),z()}),E==null||E.addEventListener("click",()=>{const S=(s==null?void 0:s.value)||"",L=(w==null?void 0:w.value)||"",N=(r==null?void 0:r.value)||"",M=(t==null?void 0:t.value)||"",O=(e==null?void 0:e.checked)??!0,T=Array.from(document.querySelectorAll(".bulk-tp-acc-check:checked")).map(R=>R.value).filter(R=>R);if(!T.length)return showToast("Debes seleccionar al menos una cuenta contable","warning");const j=(f==null?void 0:f.textContent)||"Tercero Origen",H=(i==null?void 0:i.textContent)||"Tercero Destino",G=String(Math.floor(1e3+Math.random()*9e3));openModal('<i class="fas fa-shield-halved mr-2" style="color:#DC2626"></i>Doble confirmación de seguridad requerida',`
        <div class="space-y-4 text-sm" style="color:#374151">
          <div class="p-3 rounded-xl border flex items-start gap-3" style="background:#FEF2F2;border-color:#FCA5A5;color:#991B1B">
            <i class="fas fa-triangle-exclamation text-lg mt-0.5 text-red-600"></i>
            <div>
              <p class="font-bold text-sm mb-1">¡Esta acción modificará asientos contables históricos!</p>
              <p class="text-xs leading-relaxed">
                Estás a punto de transferir los movimientos contables de manera definitiva.
                Esta modificación se registrará en el log de auditoría del sistema con tu usuario.
              </p>
            </div>
          </div>

          <div class="p-3 rounded-xl border text-xs space-y-1.5" style="background:#F9FAFB;border-color:#E5E7EB">
            <div><strong class="text-red-700">Origen a sustituir:</strong> ${esc(j)}</div>
            <div><strong class="text-green-700">Destino correcto:</strong> ${esc(H)}</div>
            <div><strong>Período contable:</strong> del ${N} al ${M}</div>
            <div><strong>Cuentas seleccionadas:</strong> ${T.length} cuenta(s) contable(s)</div>
            <div><strong>Actualizar comprobantes (encabezados):</strong> ${O?"SÍ":"NO"}</div>
          </div>

          <div class="p-3 rounded-xl border text-xs space-y-2" style="background:#FFFBEB;border-color:#FDE68A;color:#92400E">
            <p class="font-semibold">
              Para desbloquear el botón de confirmación, digita el siguiente código de seguridad:
              <span class="font-mono text-sm px-2 py-0.5 rounded font-bold ml-1" style="background:#FEF3C7;color:#B45309">${G}</span>
            </p>
            <input id="bulk-tp-security-code-input" class="form-input text-center font-mono font-bold text-base" placeholder="Escribe el código aquí..." maxlength="4" autocomplete="off">
          </div>
        </div>
      `,`
        <button class="btn btn-outline" onclick="closeModal()">Cancelar y Volver</button>
        <button class="btn btn-danger" id="btn-bulk-tp-final-confirm" style="background:#DC2626;border-color:#DC2626;color:#fff" disabled>
          <i class="fas fa-lock mr-1"></i> Confirmar y Reasignar Definitivamente
        </button>
      `,!1);const U=$("#bulk-tp-security-code-input"),V=$("#btn-bulk-tp-final-confirm");U==null||U.addEventListener("input",()=>{const R=U.value.trim()===G;V&&(V.disabled=!R,R?V.innerHTML='<i class="fas fa-unlock mr-1"></i> Confirmar y Reasignar Definitivamente':V.innerHTML='<i class="fas fa-lock mr-1"></i> Confirmar y Reasignar Definitivamente')}),V==null||V.addEventListener("click",async()=>{if((U==null?void 0:U.value.trim())!==G)return showToast("El código de seguridad no coincide","error");V.disabled=!0,V.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Reasignando movimientos...';try{const R={oldThirdPartyId:S,newThirdPartyId:L,startDate:N,endDate:M,accountIds:T,updateHeaders:O},X=await pb.send("/api/gravy/bulk-replace-third-party",{method:"POST",body:JSON.stringify(R),headers:{"Content-Type":"application/json"}});X!=null&&X.success?(closeModal(),showToast(X.message||"Reasignación de terceros completada con éxito","success",6e3)):(showToast(X.message||"Ocurrió un error en la reasignación","error"),V&&(V.disabled=!1))}catch(R){showToast(R.message||"Error al ejecutar la reasignación","error"),V&&(V.disabled=!1)}})})}async function ct(){var f,d,a,w;if(!requireRole("superadmin")){showToast("Acceso denegado: Esta herramienta está restringida exclusivamente a usuarios Superadmin.","error");return}showToast("Cargando tipos de documentos...","info");let l=[];try{l=await pb.listAll("transaction_types",{sort:"code"})}catch(h){showToast("Error al cargar tipos de transacción: "+h.message,"error");return}const s=l.map(h=>{const m=h.prefix?` [${esc(h.prefix)}]`:"",i=h.numbering_mode==="period"?" [Mensual]":" [Continuo]",n=h.consecutive!==void 0?` (Último: ${h.consecutive})`:"";return`<option value="${esc(h.id)}" data-prefix="${esc(h.prefix||h.code||"")}" data-padding="${esc(h.padding||(h.numbering_mode==="period"?6:8))}" data-mode="${esc(h.numbering_mode||"continuous")}">${esc(h.code)} — ${esc(h.name)}${m}${i}${n}</option>`}).join(""),g=window.getColombiaFirstDayOfMonth(),v=window.getColombiaLastDayOfMonth();openModal("Auditoría y Corrección de Numeración (Superadmin)",`
    <div class="flex flex-col gap-4">
      <div class="p-3 rounded-xl flex items-center justify-between text-xs" style="background:#F5F3FF;border:1px solid #DDD6FE;color:#6D28D9">
        <div class="flex items-center gap-2">
          <i class="fas fa-shield-halved text-base"></i>
          <span><strong>Módulo Exclusivo de Superadmin:</strong> Auditoría, corrección de consecutivos rotos y renumeración secuencial cronológica respetando la regla continua o mensual configurada.</span>
        </div>
        <span class="badge badge-purple text-[10px]">Modo Seguro con Previsualización</span>
      </div>

      <div class="rounded-xl p-4 flex flex-col gap-3" style="background:#F8F9FB;border:1px solid #E5E7EB">
        <!-- Categoría y Tipo de Documento -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Categoría de Documento <span class="text-red-500">*</span></label>
            <select id="renum-category" class="form-select w-full font-semibold">
              <option value="transactions">Comprobantes Contables / Transacciones</option>
              <option value="inventory_movements">Movimientos de Inventario (Kardex)</option>
            </select>
          </div>
          <div id="renum-tx-type-container">
            <div class="flex items-center justify-between mb-1">
              <label class="block text-xs font-bold uppercase" style="color:#374151">Tipo de Comprobante <span class="text-red-500">*</span></label>
              <span id="renum-mode-badge" class="text-[10px]"></span>
            </div>
            <select id="renum-tx-type" class="form-select w-full">
              <option value="">-- Selecciona un tipo --</option>
              ${s}
            </select>
          </div>
          <div id="renum-mov-type-container" class="hidden">
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Tipo de Movimiento Kardex <span class="text-red-500">*</span></label>
            <select id="renum-mov-type" class="form-select w-full">
              <option value="TODOS">Todos los Movimientos</option>
              <option value="AJUSTE_POSITIVO">Ajustes Positivos (Sobrantes)</option>
              <option value="AJUSTE_NEGATIVO">Ajustes Negativos (Faltantes)</option>
              <option value="ENTRADA">Entradas de Almacén</option>
              <option value="SALIDA">Salidas de Almacén</option>
              <option value="TRASLADO">Traslados entre Bodegas</option>
            </select>
          </div>
        </div>

        <!-- Lapso de Tiempo -->
        <div class="grid grid-cols-2 gap-3 pt-2" style="border-top:1px dashed #D1D5DB">
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Fecha Inicial (Lapso de Tiempo) <span class="text-red-500">*</span></label>
            <input type="date" id="renum-date-from" class="form-input w-full" value="${g}">
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Fecha Final (Lapso de Tiempo) <span class="text-red-500">*</span></label>
            <input type="date" id="renum-date-to" class="form-input w-full" value="${v}">
          </div>
        </div>

        <!-- Configuración de Numeración (Continuo vs Mensual) -->
        <div class="grid grid-cols-4 gap-3 pt-2" style="border-top:1px dashed #D1D5DB">
          <div class="col-span-2">
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Modalidad de Numeración <span class="text-red-500">*</span></label>
            <select id="renum-mode" class="form-select w-full font-semibold">
              <option value="auto">Respetar Configuración del Tipo (Recomendado)</option>
              <option value="period">Mensual por Período (PREFIJO-AAAAMM-000001)</option>
              <option value="continuous">Continuo Acumulado (PREFIJO-00000001)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Consecutivo Inicial <span class="text-red-500">*</span></label>
            <input type="number" id="renum-new-start" class="form-input w-full font-mono font-bold" min="1" step="1" value="1" placeholder="Ej: 1">
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Relleno (Padding)</label>
            <input type="number" id="renum-pad-digits" class="form-input w-full font-mono" min="1" max="10" value="8">
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3 pt-1">
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Prefijo Personalizado (Opcional)</label>
            <input type="text" id="renum-custom-prefix" class="form-input w-full font-mono uppercase" placeholder="(Auto del tipo seleccionado)">
          </div>
          <div class="flex items-center pt-5">
            <label class="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
              <input type="checkbox" id="renum-sync-docs" class="rounded text-purple-600 w-4 h-4" checked>
              <span>Sincronizar facturas y movimientos vinculados</span>
            </label>
          </div>
        </div>

        <div class="pt-2 flex justify-end">
          <button id="btn-renum-run-preview" class="btn btn-outline btn-sm font-semibold text-purple-700 border-purple-300 hover:bg-purple-50">
            <i class="fas fa-eye mr-1"></i> Previsualizar Documentos y Verificar Secuencia
          </button>
        </div>

        <!-- Área de Previsualización de Documentos -->
        <div id="renum-preview-box" class="hidden mt-2 p-3 rounded-lg border flex flex-col gap-2" style="background:#FFFFFF;border-color:#E5E7EB;max-height:280px;overflow-y:auto">
          <div id="renum-preview-summary" class="text-xs font-semibold flex items-center justify-between pb-2 border-b"></div>
          <div id="renum-preview-table-container"></div>
        </div>

        <div class="p-3 rounded-lg text-xs flex gap-2 items-start" style="background:#FFFBEB;border:1px solid #FDE68A;color:#B45309">
          <i class="fas fa-triangle-exclamation mt-0.5 text-sm"></i>
          <div>
            <strong>Advertencia de Auditoría:</strong> Esta acción reasignará la numeración de los documentos según la regla seleccionada (continuo o mensual) y actualizará la configuración oficial de la serie para emitir los siguientes con estricta correlatividad.
          </div>
        </div>
      </div>
    </div>
    `,`
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-renumber-tx-execute" style="background:#7C3AED;border-color:#7C3AED" disabled>
      <i class="fas fa-check-double mr-1"></i> Aplicar Corrección Definitiva
    </button>
    `,!0),(f=$("#renum-category"))==null||f.addEventListener("change",h=>{const m=h.target.value,i=$("#renum-tx-type-container"),n=$("#renum-mov-type-container"),r=$("#renum-mode-badge"),t=$("#renum-pad-digits");m==="transactions"?(i==null||i.classList.remove("hidden"),n==null||n.classList.add("hidden"),t&&(t.value="8")):(i==null||i.classList.add("hidden"),n==null||n.classList.remove("hidden"),r&&(r.innerHTML='<span class="badge badge-purple">Kardex Mensual</span>'),t&&(t.value="4"))}),(d=$("#renum-tx-type"))==null||d.addEventListener("change",h=>{var i;const m=(i=h.target.selectedOptions)==null?void 0:i[0];if(m){const n=m.getAttribute("data-prefix")||"",r=m.getAttribute("data-padding")||"8",t=m.getAttribute("data-mode")||"continuous",e=$("#renum-custom-prefix"),p=$("#renum-pad-digits"),b=$("#renum-mode-badge");e&&!e.value&&(e.placeholder=n),p&&(p.value=r),b&&(t==="period"?b.innerHTML='<span class="badge badge-purple text-[10px]"><i class="fas fa-calendar-days mr-1"></i>Modo: Mensual</span>':b.innerHTML='<span class="badge badge-blue text-[10px]"><i class="fas fa-arrow-down-1-9 mr-1"></i>Modo: Continuo</span>')}}),(a=$("#btn-renum-run-preview"))==null||a.addEventListener("click",async()=>{const h=getInputVal("renum-category"),m=getInputVal("renum-tx-type"),i=getInputVal("renum-mov-type"),n=getInputVal("renum-date-from").trim(),r=getInputVal("renum-date-to").trim(),t=getInputVal("renum-mode"),e=parseInt(getInputVal("renum-new-start").trim()||"1",10),p=parseInt(getInputVal("renum-pad-digits").trim()||"8",10),b=getInputVal("renum-custom-prefix").trim();if(h==="transactions"&&!m)return showToast("Debes seleccionar un tipo de transacción","warning");if(!n||!r)return showToast("Debes definir la fecha inicial y final del lapso","warning");try{showToast("Consultando documentos para previsualización...","info");const x=await fetch(`${pb.baseUrl}/api/gravy/renumber-transactions`,{method:"POST",body:JSON.stringify({mode:"preview",category:h,txTypeId:m,movType:i,startDate:n,endDate:r,numberingMode:t,newStartConsecutive:e,padDigits:p,customPrefix:b}),headers:{"Content-Type":"application/json",Authorization:pb.authToken||""}}),y=await x.json(),D=$("#renum-preview-box"),F=$("#renum-preview-summary"),c=$("#renum-preview-table-container"),A=$("#btn-renumber-tx-execute");if(!x.ok||!y.success){showToast(y.message||"Error al obtener la previsualización","error"),D==null||D.classList.add("hidden"),A&&(A.disabled=!0);return}if(y.count===0){showToast(y.message||"No se encontraron documentos en el lapso seleccionado.","info"),D==null||D.classList.add("hidden"),A&&(A.disabled=!0);return}D==null||D.classList.remove("hidden"),A&&(A.disabled=!1);const o=y.anomaliesCount>0?`<span class="badge badge-red text-[11px]"><i class="fas fa-triangle-exclamation mr-1"></i>${y.anomaliesCount} anomalías detectadas</span>`:'<span class="badge badge-green text-[11px]"><i class="fas fa-check mr-1"></i>Secuencia ordenada</span>',_=y.numberingMode==="period"?`<span class="badge badge-purple text-[10px]">Modo Aplicado: MENSUAL (${(y.monthsInvolved||[]).join(", ")})</span>`:'<span class="badge badge-blue text-[10px]">Modo Aplicado: CONTINUO</span>';if(F&&(F.innerHTML=`
          <div class="flex items-center gap-2">
            <span>Total: <strong>${y.count}</strong> | Nuevo Rango: <code class="text-purple-700 font-bold">${y.firstNewNumber} ... ${y.lastNewNumber}</code></span>
            ${_}
          </div>
          <div>${o}</div>
        `),c){const C=(y.preview||[]).slice(0,60).map(k=>{const E=k.isAnomalous?"bg-red-50 text-red-900 font-semibold":"hover:bg-gray-50",B=k.isAnomalous?'<span class="badge badge-red text-[9px] ml-1">Anomalía</span>':"";return`
            <tr class="${E} border-b border-gray-100 text-xs">
              <td class="p-1.5 font-mono">${esc(k.date)}</td>
              <td class="p-1.5 font-mono font-bold text-gray-500">${esc(k.periodTag||"")}</td>
              <td class="p-1.5 font-mono ${k.isAnomalous?"text-red-600":"text-gray-600"}">${esc(k.oldNumber)}${B}</td>
              <td class="p-1.5 font-mono font-bold text-green-700"><i class="fas fa-arrow-right text-[10px] mr-1 text-gray-400"></i>${esc(k.newNumber)}</td>
              <td class="p-1.5 text-gray-600 truncate max-w-[200px]" title="${esc(k.description)}">${esc(k.description)}</td>
            </tr>
          `}).join("");c.innerHTML=`
          <table class="w-full text-left">
            <thead>
              <tr class="text-[10px] text-gray-500 uppercase bg-gray-50 border-b">
                <th class="p-1.5">Fecha</th>
                <th class="p-1.5">Período</th>
                <th class="p-1.5">Número Actual</th>
                <th class="p-1.5">Nuevo Número</th>
                <th class="p-1.5">Detalle</th>
              </tr>
            </thead>
            <tbody>
              ${C}
            </tbody>
          </table>
          ${y.count>60?`<p class="text-[10px] text-gray-400 text-center pt-2">Mostrando los primeros 60 de ${y.count} documentos coincidentes...</p>`:""}
        `}showToast(`Se identificaron ${y.count} documentos (${y.anomaliesCount} con anomalías). Modo: ${y.numberingMode==="period"?"Mensual":"Continuo"}.`,"info")}catch(x){showToast(x.message||"Error al procesar la previsualización","error")}}),(w=$("#btn-renumber-tx-execute"))==null||w.addEventListener("click",async()=>{var y;const h=getInputVal("renum-category"),m=getInputVal("renum-tx-type"),i=getInputVal("renum-mov-type"),n=getInputVal("renum-date-from").trim(),r=getInputVal("renum-date-to").trim(),t=getInputVal("renum-mode"),e=parseInt(getInputVal("renum-new-start").trim()||"1",10),p=parseInt(getInputVal("renum-pad-digits").trim()||"8",10),b=getInputVal("renum-custom-prefix").trim(),x=((y=$("#renum-sync-docs"))==null?void 0:y.checked)??!0;confirmDialog("Confirmar Corrección Definitiva de Numeración",`¿Estás completamente seguro de aplicar la corrección de consecutivos?<br><br>
       - <strong>Categoría:</strong> ${h==="transactions"?"Comprobantes Contables":"Movimientos de Inventario"}<br>
       - <strong>Lapso:</strong> ${n} al ${r}<br>
       - <strong>Modalidad:</strong> ${t==="period"?"Mensual (AAAAMM)":t==="continuous"?"Continuo":"Según configuración del tipo"}<br>
       - <strong>Consecutivo Inicial:</strong> ${e}<br>
       - <strong>Sincronización de Documentos:</strong> ${x?"Sí (Facturas y Almacén)":"No"}<br><br>
       <span class="text-red-600 font-semibold">Esta acción modificará los números permanentemente en la base de datos y quedará registrada en auditoría.</span>`,async()=>{try{showToast("Aplicando corrección y renumeración masiva en el servidor...","info");const D=await fetch(`${pb.baseUrl}/api/gravy/renumber-transactions`,{method:"POST",body:JSON.stringify({mode:"execute",category:h,txTypeId:m,movType:i,startDate:n,endDate:r,numberingMode:t,newStartConsecutive:e,padDigits:p,customPrefix:b,syncRelatedDocs:x}),headers:{"Content-Type":"application/json",Authorization:pb.authToken||""}}),F=await D.json();D.ok&&F&&F.success?(closeModal(),showToast(F.message,"success",8e3),ee()):showToast(F&&F.message||"Error al ejecutar la renumeración","error")}catch(D){showToast(D.message||"Error de conexión al renumerar","error")}})})}async function lt(){if(!requireRole("superadmin")){showToast("Solo los usuarios SUPERADMIN pueden acceder a la renumeración de referencias","error");return}showToast("Cargando catálogo de productos...","info");let u=[],l={auto_code:!0,prefix:"",consecutive:1,digits:4};try{const[I,P]=await Promise.all([window.API.getProducts({activeOnly:!1}),window.API.getSetting("product_config_v1").catch(()=>null)]);if(u=I||[],P)try{l=JSON.parse(P)}catch{}}catch(I){showToast("Error al cargar productos: "+I.message,"error");return}if(!u.length){showToast("No hay productos registrados en el sistema","warning");return}const s=new Set;u.forEach(I=>{I.categoria&&String(I.categoria).trim()&&s.add(String(I.categoria).trim())});const v=Array.from(s).sort().map(I=>`<option value="${esc(I)}">${esc(I)}</option>`).join(""),f=l.prefix||"",d=l.digits!==void 0?l.digits:4;let a=[];openModal("Renumeración Masiva de Referencias (Superadmin)",`
    <div class="flex flex-col gap-4 max-h-[78vh] overflow-y-auto pr-1">
      <!-- Banner informativo / advertencia de seguridad -->
      <div class="p-3.5 rounded-xl border flex items-start gap-3 text-xs" style="background:#F5F3FF;border-color:#DDD6FE;color:#5B21B6">
        <i class="fas fa-shield-halved text-base mt-0.5" style="color:#7C3AED"></i>
        <div>
          <strong class="font-bold block text-sm mb-1" style="color:#4C1D95">Mantenimiento de Integridad Referencial</strong>
          Esta herramienta reasigna en lote el código visible de negocio (referencia) de los productos. 
          <strong>No altera</strong> existencias de kardex, transacciones contables, ventas históricas ni facturas DIAN emitidas.
        </div>
      </div>

      <!-- Panel de Configuración -->
      <div class="rounded-xl p-4 flex flex-col gap-3" style="background:#F8F9FB;border:1px solid #E5E7EB">
        <h4 class="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
          <i class="fas fa-sliders mr-1 text-purple-600"></i> Parámetros de la Renumeración
        </h4>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Prefijo (Opcional)</label>
            <input type="text" id="renum-prod-prefix" class="form-input w-full" placeholder="Ej: REF-, P-, o vacío" value="${esc(f)}">
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Número Inicial <span class="text-red-500">*</span></label>
            <input type="number" id="renum-prod-start-num" class="form-input w-full" value="1" min="1">
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Relleno de Ceros (Dígitos)</label>
            <select id="renum-prod-digits" class="form-select w-full">
              <option value="4" ${d===4?"selected":""}>4 dígitos (ej: 0001)</option>
              <option value="5" ${d===5?"selected":""}>5 dígitos (ej: 00001)</option>
              <option value="6" ${d===6?"selected":""}>6 dígitos (ej: 000001)</option>
              <option value="3" ${d===3?"selected":""}>3 dígitos (ej: 001)</option>
              <option value="0" ${d===0?"selected":""}>Sin ceros (ej: 1, 2, 10...)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Cantidad de Productos</label>
            <div class="flex items-center gap-2">
              <input type="number" id="renum-prod-limit" class="form-input w-full" value="700" min="1" max="100000">
            </div>
            <label class="inline-flex items-center gap-1.5 mt-1 text-xs text-gray-500 cursor-pointer">
              <input type="checkbox" id="renum-prod-all" class="form-checkbox"> Renumerar todo el catálogo (${u.length})
            </label>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-gray-200">
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Criterio de Ordenamiento</label>
            <select id="renum-prod-sort" class="form-select w-full">
              <option value="code_natural" selected>Código actual (Orden numérico natural)</option>
              <option value="name_asc">Nombre del producto (A → Z)</option>
              <option value="category_name">Categoría y luego Nombre</option>
              <option value="created_asc">Fecha de creación (Más antiguos primero)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Filtro por Categoría</label>
            <select id="renum-prod-category" class="form-select w-full">
              <option value="">-- Todas las categorías --</option>
              ${v}
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Estado de Productos</label>
            <select id="renum-prod-status" class="form-select w-full">
              <option value="all" selected>Todos (Activos e Inactivos)</option>
              <option value="active_only">Solo productos Activos</option>
            </select>
          </div>
        </div>

        <!-- Botones de Acción Previa -->
        <div class="flex justify-between items-center flex-wrap gap-2 pt-2">
          <button id="btn-renum-prod-generate-preview" class="btn btn-secondary btn-sm" style="background:#4F46E5;color:#fff;border-color:#4F46E5">
            <i class="fas fa-table-list mr-1"></i> 1. Generar Vista Previa
          </button>
          <button id="btn-renum-prod-download-csv" class="btn btn-outline btn-sm" disabled>
            <i class="fas fa-file-csv mr-1 text-emerald-600"></i> Descargar Mapeo (CSV)
          </button>
        </div>
      </div>

      <!-- Contenedor de Vista Previa -->
      <div id="renum-prod-preview-wrap" class="hidden flex flex-col gap-3">
        <!-- KPIs del Dry Run -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="p-3 rounded-xl bg-white border border-gray-200 flex items-center gap-3">
            <div class="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
              <i class="fas fa-boxes-stacked"></i>
            </div>
            <div>
              <p class="text-xs text-gray-500 font-semibold">Total a Renumerar</p>
              <p id="renum-kpi-count" class="text-base font-extrabold text-gray-900">0</p>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-white border border-gray-200 flex items-center gap-3">
            <div class="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-sm">
              <i class="fas fa-arrow-down-1-9"></i>
            </div>
            <div>
              <p class="text-xs text-gray-500 font-semibold">Rango Asignado</p>
              <p id="renum-kpi-range" class="text-sm font-bold text-gray-900 truncate max-w-[200px]">—</p>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-white border border-gray-200 flex items-center gap-3">
            <div class="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">
              <i class="fas fa-check-double"></i>
            </div>
            <div>
              <p class="text-xs text-gray-500 font-semibold">Validación Anti-Colisión</p>
              <p id="renum-kpi-validation" class="text-xs font-bold text-emerald-600">0 Duplicados detectados</p>
            </div>
          </div>
        </div>

        <!-- Tabla Scrollable -->
        <div class="border rounded-xl overflow-hidden bg-white shadow-xs">
          <div class="px-3 py-2 bg-gray-50 border-b flex justify-between items-center text-xs font-bold text-gray-600">
            <span><i class="fas fa-list mr-1"></i> Tabla de Equivalencias Propuestas</span>
            <span id="renum-preview-table-count" class="text-purple-700">0 registros</span>
          </div>
          <div class="overflow-x-auto max-h-60 overflow-y-auto">
            <table class="w-full text-xs text-left" id="renum-preview-table">
              <thead class="bg-gray-100 text-gray-700 sticky top-0 font-semibold">
                <tr>
                  <th class="px-3 py-2">#</th>
                  <th class="px-3 py-2">Referencia Actual</th>
                  <th class="px-3 py-2 text-purple-700">Nueva Referencia</th>
                  <th class="px-3 py-2">Nombre del Producto</th>
                  <th class="px-3 py-2">Categoría</th>
                  <th class="px-3 py-2">Tipo</th>
                  <th class="px-3 py-2">Estado</th>
                </tr>
              </thead>
              <tbody id="renum-preview-tbody" class="divide-y divide-gray-100">
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Panel de Ejecución y Confirmación de Seguridad -->
      <div id="renum-prod-exec-panel" class="hidden rounded-xl p-4 flex flex-col gap-3" style="background:#FEF2F2;border:1px solid #FECACA">
        <h4 class="text-xs font-bold uppercase tracking-wider text-red-700">
          <i class="fas fa-triangle-exclamation mr-1"></i> Confirmación de Ejecución Definitiva
        </h4>

        <label class="inline-flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer">
          <input type="checkbox" id="renum-sync-consecutive" class="form-checkbox text-purple-600" checked>
          Actualizar consecutivo de autocodificación en Configuración de Productos al siguiente número (<span id="renum-next-consecutive-lbl" class="font-bold text-purple-700">701</span>)
        </label>

        <div>
          <label class="block text-xs font-semibold text-gray-700 mb-1">
            Para autorizar y aplicar los cambios, escribe la palabra <span class="font-mono font-bold text-red-600 bg-red-100 px-1 rounded">RENUMERAR</span> a continuación:
          </label>
          <div class="flex gap-2 items-center">
            <input type="text" id="renum-confirm-text" class="form-input flex-1" placeholder="Escribe RENUMERAR aquí..." autocomplete="off">
            <button id="btn-renum-prod-execute" class="btn btn-primary" style="background:#7C3AED;border-color:#7C3AED" disabled>
              <i class="fas fa-bolt mr-1"></i> Aplicar Renumeración Masiva
            </button>
          </div>
        </div>
      </div>
    </div>
    `);const w=document.getElementById("renum-prod-prefix"),h=document.getElementById("renum-prod-start-num"),m=document.getElementById("renum-prod-digits"),i=document.getElementById("renum-prod-limit"),n=document.getElementById("renum-prod-all"),r=document.getElementById("renum-prod-sort"),t=document.getElementById("renum-prod-category"),e=document.getElementById("renum-prod-status"),p=document.getElementById("btn-renum-prod-generate-preview"),b=document.getElementById("btn-renum-prod-download-csv"),x=document.getElementById("renum-prod-preview-wrap"),y=document.getElementById("renum-prod-exec-panel"),D=document.getElementById("renum-preview-tbody"),F=document.getElementById("renum-kpi-count"),c=document.getElementById("renum-kpi-range"),A=document.getElementById("renum-kpi-validation"),o=document.getElementById("renum-preview-table-count"),_=document.getElementById("renum-next-consecutive-lbl"),C=document.getElementById("renum-confirm-text"),k=document.getElementById("renum-sync-consecutive"),E=document.getElementById("btn-renum-prod-execute");n==null||n.addEventListener("change",()=>{n.checked?(i.disabled=!0,i.value=String(u.length)):(i.disabled=!1,i.value="700")});function B(){const I=w.value.trim(),P=Math.max(1,parseInt(h.value,10)||1),z=parseInt(m.value,10)||0,S=n.checked?u.length:Math.max(1,parseInt(i.value,10)||u.length),L=r.value,N=t.value,M=e.value;let O=u.filter(R=>!(M==="active_only"&&!R.active||N&&R.categoria!==N));O.sort((R,X)=>{if(L==="name_asc")return String(R.name||"").localeCompare(String(X.name||""),"es",{sensitivity:"base"});if(L==="category_name"){const J=String(R.categoria||"").localeCompare(String(X.categoria||""),"es",{sensitivity:"base"});return J!==0?J:String(R.name||"").localeCompare(String(X.name||""),"es",{sensitivity:"base"})}else return L==="created_asc"?String(R.created||"").localeCompare(String(X.created||"")):String(R.code||"").localeCompare(String(X.code||""),"es",{numeric:!0,sensitivity:"base"})});const T=O.slice(0,S);if(!T.length){showToast("Ningún producto coincide con los filtros especificados","warning");return}const j=[],H=new Set;let G=0;for(let R=0;R<T.length;R++){const X=T[R],J=P+R,ae=z>0?String(J).padStart(z,"0"):String(J),ne=`${I}${ae}`;H.has(ne)&&G++,H.add(ne),j.push({id:X.id,oldCode:X.code||"—",newCode:ne,name:X.name||"Sin Nombre",categoria:X.categoria||"Sin Categoría",type:X.type||"BIEN",active:!!X.active})}a=j,F.textContent=`${j.length} productos`,j.length>0?c.textContent=`${j[0].newCode}  →  ${j[j.length-1].newCode}`:c.textContent="—",G>0?A.innerHTML=`<span class="text-red-600 font-bold"><i class="fas fa-circle-exclamation mr-1"></i> ${G} Código(s) duplicado(s)</span>`:A.innerHTML='<span class="text-emerald-600 font-bold"><i class="fas fa-circle-check mr-1"></i> Códigos únicos (0 conflictos)</span>',o.textContent=`${j.length} items asignados`;const U=P+j.length;_.textContent=String(U);let V="";j.forEach((R,X)=>{const ae=R.oldCode!==R.newCode?"font-bold text-purple-700 bg-purple-50/50":"text-gray-600";V+=`
        <tr class="hover:bg-gray-50 transition-colors">
          <td class="px-3 py-1.5 text-gray-400 font-mono">${X+1}</td>
          <td class="px-3 py-1.5 font-mono text-gray-700 font-medium">${esc(R.oldCode)}</td>
          <td class="px-3 py-1.5 font-mono ${ae}">${esc(R.newCode)}</td>
          <td class="px-3 py-1.5 font-medium text-gray-900 truncate max-w-[220px]" title="${esc(R.name)}">${esc(R.name)}</td>
          <td class="px-3 py-1.5 text-gray-500">${esc(R.categoria)}</td>
          <td class="px-3 py-1.5"><span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${R.type==="BIEN"?"bg-blue-100 text-blue-800":"bg-emerald-100 text-emerald-800"}">${esc(R.type)}</span></td>
          <td class="px-3 py-1.5"><span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${R.active?"bg-green-100 text-green-800":"bg-gray-100 text-gray-600"}">${R.active?"Activo":"Inactivo"}</span></td>
        </tr>
      `}),D.innerHTML=V,x.classList.remove("hidden"),y.classList.remove("hidden"),b.disabled=!1,showToast(`Vista previa generada con éxito (${j.length} productos)`,"success")}p==null||p.addEventListener("click",B),b==null||b.addEventListener("click",()=>{if(!a.length)return;const I=["#","ID_PocketBase","Codigo_Actual","Nuevo_Codigo","Nombre_Producto","Categoria","Tipo","Estado"],P=a.map((O,T)=>[T+1,O.id,`"${O.oldCode.replace(/"/g,'""')}"`,`"${O.newCode.replace(/"/g,'""')}"`,`"${O.name.replace(/"/g,'""')}"`,`"${O.categoria.replace(/"/g,'""')}"`,O.type,O.active?"Activo":"Inactivo"]),z="\uFEFF"+[I.join(","),...P.map(O=>O.join(","))].join(`\r
`),S=new Blob([z],{type:"text/csv;charset=utf-8;"}),L=URL.createObjectURL(S),N=document.createElement("a"),M=new Date().toISOString().slice(0,10);N.setAttribute("href",L),N.setAttribute("download",`Mapeo_Renumeracion_Referencias_${M}.csv`),document.body.appendChild(N),N.click(),document.body.removeChild(N),URL.revokeObjectURL(L),showToast("Archivo CSV de equivalencias descargado","info")}),C==null||C.addEventListener("input",()=>{C.value.trim().toUpperCase()==="RENUMERAR"&&a.length>0?E.disabled=!1:E.disabled=!0}),E==null||E.addEventListener("click",async()=>{if(!a.length){showToast("Primero genera la vista previa de la renumeración","warning");return}if(C.value.trim().toUpperCase()!=="RENUMERAR"){showToast("Debes escribir RENUMERAR para confirmar la operación","warning");return}const I=Math.max(1,parseInt(h.value,10)||1),P=w.value.trim(),z=parseInt(m.value,10)||0,S=I+a.length,L=k.checked;E.disabled=!0,E.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Aplicando cambios...';try{const N={items:a.map(O=>({id:O.id,newCode:O.newCode,oldCode:O.oldCode})),updateConsecutive:L,nextConsecutive:S,prefix:P,digits:z},M=await window.API.bulkRenumberProducts(N,(O,T,j)=>{E.innerHTML=`<i class="fas fa-spinner fa-spin mr-1"></i> ${j} (${O}/${T})...`});showToast((M==null?void 0:M.message)||"Renumeración masiva aplicada exitosamente","success"),setTimeout(()=>{closeModal()},1200)}catch(N){showToast("Error al ejecutar la renumeración: "+(N.message||N),"error"),E.disabled=!1,E.innerHTML='<i class="fas fa-bolt mr-1"></i> Aplicar Renumeración Masiva'}})}window._openRenumberProductsModal=lt;window._loadLastBackupInfo=Re;window.renderUtilidades=vt;window._executeMassTxImport=Qe;window._handleCreateBackup=Ie;window._massTxNormHeader=Ce;window._massTxParseCsv=le;window._massTxParseExcel=ie;window._openMassTxImportModal=Ke;window.BACKUP_VERSION=Me;window._massTxImportInProgress=De;window._massTxDocKey=fe;window._openMassAccImportModal=st;window._massTpBuildDraft=et;window._massPhUnitsImportInProgress=_e;window._downloadMassTpTemplate=We;window._downloadMassTxTemplate=Je;window._massTpImportInProgress=be;window._massTpImportInProgress=be;window.BACKUP_COLLECTIONS=Pe;window._massTxNum=ge;window._downloadMassPhUnitsTemplate=Oe;window._massTxPick=q;window._openMassTpImportModal=Ze;window._massPhUnitsNormalizeRow=rt;window._massAccImportInProgress=me;window._handleRestoreFileSelected=Xe;window._restoreInProgress=ke;window._massAccNormalizeRow=ot;window._openMassPhUnitsImportModal=nt;window._downloadMassAccTemplate=Be;window._downloadMassProductsTemplate=qe;window._openMassProductsImportModal=He;window._generateTemplateXlsx=ce;window._doRestore=Ye;window._backupInProgress=Ae;window._massTpRenderPreview=tt;window._massTxRenderPreview=ve;window._massTxBuildDraft=Le;window._loadSysInfo=ee;window._executeMassTpImport=at;window._openRenumberTxModal=ct;window._downloadMassPhBalancesTemplate=je;window._openMassPhBalancesImportModal=it;window._massPhBalancesImportInProgress=we;window._downloadMassFixedAssetsTemplate=re;window._openMassFixedAssetsImportModal=Ge;window._massFixedAssetsImportInProgress=dt;
