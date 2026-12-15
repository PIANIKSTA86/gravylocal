const Pe=[{name:"settings",label:"Configuración general"},{name:"treasury_settings",label:"Configuración de tesorería"},{name:"licenses",label:"Licencias"},{name:"geo_countries",label:"Países"},{name:"geo_departments",label:"Departamentos"},{name:"geo_municipalities",label:"Municipios"},{name:"branches",label:"Sucursales"},{name:"dian_resolutions",label:"Resoluciones DIAN"},{name:"exogena_concepts",label:"Conceptos de exógena"},{name:"financial_notes",label:"Notas financieras"},{name:"warehouses",label:"Bodegas / Almacenes"},{name:"cash_concepts",label:"Conceptos de caja / tesorería"},{name:"homologation_rules",label:"Reglas de homologación contable"},{name:"agenda_vencimientos",label:"Agenda de vencimientos tributarios"},{name:"account_types",label:"Tipos de cuenta contable"},{name:"accounts",label:"Plan único de cuentas (PUC)"},{name:"cost_centers",label:"Centros de costo"},{name:"third_parties",label:"Terceros (Clientes/Proveedores/Empleados)"},{name:"transaction_types",label:"Tipos de transacción"},{name:"users",label:"Usuarios y roles"},{name:"commission_rules",label:"Reglas de comisión"},{name:"niif_settings",label:"Configuración NIIF"},{name:"niif_policies",label:"Políticas contables NIIF"},{name:"niif_asset_categories",label:"Categorías de activos fijos NIIF"},{name:"niif_assets",label:"Activos fijos NIIF"},{name:"niif_asset_events",label:"Novedades y depreciaciones NIIF"},{name:"niif_asset_inventories",label:"Tomas físicas de activos NIIF"},{name:"niif_leases",label:"Arrendamientos NIIF 16"},{name:"products",label:"Productos y servicios"},{name:"product_components",label:"Componentes y listas de materiales"},{name:"inventory_stock",label:"Stock actual"},{name:"listas_precios",label:"Listas de precios"},{name:"precios_producto",label:"Precios de producto por lista"},{name:"transactions",label:"Transacciones y comprobantes"},{name:"tx_lines",label:"Líneas de movimiento contable"},{name:"payments",label:"Comprobantes de pago / Recibos de caja"},{name:"bank_accounts",label:"Cuentas bancarias"},{name:"bank_movements",label:"Movimientos bancarios"},{name:"payroll_periods",label:"Períodos de nómina"},{name:"payroll_lines",label:"Liquidación de nómina"},{name:"payroll_documents",label:"Documentos acumulados de nómina"},{name:"payroll_novelties",label:"Novedades de nómina"},{name:"electronic_payrolls",label:"Nómina electrónica DIAN"},{name:"einvoice_docs",label:"Documentos facturación electrónica"},{name:"electronic_documents",label:"Registro de documentos electrónicos"},{name:"electronic_document_items",label:"Ítems de documentos electrónicos"},{name:"electronic_document_taxes",label:"Impuestos de documentos electrónicos"},{name:"inventory_movements",label:"Movimientos de inventario"},{name:"inventory_movement_lines",label:"Detalle de movimientos de inventario"},{name:"purchase_invoices",label:"Facturas de compra"},{name:"purchase_invoice_lines",label:"Detalle de facturas de compra"},{name:"consignment_settlements",label:"Liquidaciones de consignación"},{name:"consignment_settlement_lines",label:"Detalle de consignaciones"},{name:"pos_registers",label:"Cajas registradoras POS"},{name:"pos_shifts",label:"Turnos POS"},{name:"invoices",label:"Facturas de venta / POS"},{name:"invoice_lines",label:"Detalle de facturas de venta"},{name:"sales_orders",label:"Pedidos de venta"},{name:"sales_order_lines",label:"Detalle de pedidos"},{name:"sales_reservations",label:"Reservas y cotizaciones"},{name:"sales_reservation_lines",label:"Detalle de reservas"},{name:"clientes",label:"Directorio de clientes de ventas"},{name:"spa_clients",label:"Clientes de estética / SPA"},{name:"pets",label:"Mascotas"},{name:"appointments",label:"Citas médicas / Agenda"},{name:"ph_properties",label:"Propiedades / Unidades PH"},{name:"ph_common_areas",label:"Zonas comunes PH"},{name:"ph_billing_concepts",label:"Conceptos de cobro PH"},{name:"ph_budgets",label:"Presupuestos PH"},{name:"ph_budget_lines",label:"Líneas de presupuesto PH"},{name:"ph_invoices",label:"Facturas PH"},{name:"ph_invoice_lines",label:"Detalle de facturas PH"},{name:"ph_reservations",label:"Reservas de zonas comunes PH"},{name:"ph_pqrs",label:"PQRS PH"},{name:"ph_individual_charges",label:"Cobros individuales PH"},{name:"inmo_properties",label:"Inmuebles"},{name:"inmo_contracts",label:"Contratos de arrendamiento"},{name:"inmo_invoices",label:"Facturas inmobiliarias"},{name:"inmo_invoice_lines",label:"Detalle de facturas inmobiliarias"},{name:"inmo_property_history",label:"Historial de inmuebles"},{name:"crm_deals",label:"Oportunidades CRM"},{name:"crm_interactions",label:"Interacciones CRM"},{name:"logistica_vehicles",label:"Vehículos de logística"},{name:"logistica_deliveries",label:"Despachos / Entregas"},{name:"logistica_delivery_lines",label:"Detalle de despachos"},{name:"imports",label:"Importaciones"},{name:"import_lines",label:"Detalle de importaciones"},{name:"audit_log",label:"Registro de auditoría"}],Me="2.0";let De=!1,Fe=!1,Te=!1,xe=!1,ve=!1,$e=!1,Ae=!1,pt=!1;function ue(u){if(typeof window.XLSX>"u"){showToast("La librería de Excel (XLSX) no se encuentra disponible","error");return}const l=window.XLSX,n=l.utils.book_new(),f=u.headers.map(o=>typeof o=="object"?o.key:o),v=l.utils.json_to_sheet(u.rows,{header:f});v["!cols"]=f.map(()=>({wch:24})),l.utils.book_append_sheet(n,v,u.sheetName||"Plantilla de Carga");const g=[["CAMPO / COLUMNA","REQUERIDO","TIPO / FORMATO","DESCRIPCIÓN Y VALORES PERMITIDOS","EJEMPLO"],...u.indications],d=l.utils.aoa_to_sheet(g);d["!cols"]=[{wch:25},{wch:14},{wch:22},{wch:70},{wch:35}],l.utils.book_append_sheet(n,d,"Indicaciones"),l.writeFile(n,`${u.filename}.xlsx`)}function qe(){ue({filename:"plantilla_carga_productos",sheetName:"Plantilla de Productos",headers:["codigo","nombre","tipo","unidad","presentacion","categoria","linea","iva","precio_base","precio_venta_2","precio_venta_3","costo","activo","unspsc","ean","peso","cajas_en_pallet","und_empaque","peso_x_und_empaque","descripcion","posicion_arancelaria","arancel_rate_default","pais_origen","marca","modelo","visto_bueno_required","visto_bueno_entidad","registro_sanitario","peso_neto","peso_bruto","largo_cm","ancho_cm","alto_cm","stock_min","stock_max","cuenta_ingresos","cuenta_costos","cuenta_inventarios","is_combo"],rows:[{codigo:"P-001",nombre:"Detergente Multiuso 1L",tipo:"BIEN",unidad:"94",presentacion:"Caja x 12",categoria:"Aseo",linea:"Hogar",iva:19,precio_base:12e3,precio_venta_2:11500,precio_venta_3:11e3,costo:8e3,activo:"Si",unspsc:"44121618",ean:"7702010123456",peso:1.2,cajas_en_pallet:10,und_empaque:12,peso_x_und_empaque:.1,descripcion:"Detergente líquido concentrado",posicion_arancelaria:"3402200000",arancel_rate_default:10,pais_origen:"Colombia",marca:"LimpiaMax",modelo:"PRO-1L",visto_bueno_required:"No",visto_bueno_entidad:"",registro_sanitario:"NSO-12345",peso_neto:1,peso_bruto:1.2,largo_cm:20,ancho_cm:15,alto_cm:10,stock_min:5,stock_max:100,cuenta_ingresos:"41350201",cuenta_costos:"61359501",cuenta_inventarios:"14350501",is_combo:"No"},{codigo:"S-002",nombre:"Servicio de Mantenimiento Preventivo",tipo:"SERVICIO",unidad:"WSD",presentacion:"",categoria:"Servicios",linea:"Soporte",iva:0,precio_base:15e4,precio_venta_2:0,precio_venta_3:0,costo:0,activo:"Si",unspsc:"72101500",ean:"",peso:"",cajas_en_pallet:"",und_empaque:"",peso_x_und_empaque:"",descripcion:"Inspección técnica anual",posicion_arancelaria:"",arancel_rate_default:"",pais_origen:"",marca:"",modelo:"",visto_bueno_required:"No",visto_bueno_entidad:"",registro_sanitario:"",peso_neto:"",peso_bruto:"",largo_cm:"",ancho_cm:"",alto_cm:"",stock_min:"",stock_max:"",cuenta_ingresos:"41350201",cuenta_costos:"",cuenta_inventarios:"",is_combo:"No"},{codigo:"P-003",nombre:"Materia Prima Granel (Kg)",tipo:"BIEN",unidad:"KGM",presentacion:"Saco x 25 Kg",categoria:"Insumos",linea:"Industrial",iva:5,precio_base:4500,precio_venta_2:4200,precio_venta_3:4e3,costo:3100,activo:"Si",unspsc:"12352100",ean:"",peso:25,cajas_en_pallet:40,und_empaque:1,peso_x_und_empaque:25,descripcion:"Insumo químico en polvo",posicion_arancelaria:"",arancel_rate_default:"",pais_origen:"Colombia",marca:"Quimic",modelo:"",visto_bueno_required:"No",visto_bueno_entidad:"",registro_sanitario:"",peso_neto:25,peso_bruto:25.2,largo_cm:50,ancho_cm:40,alto_cm:25,stock_min:10,stock_max:500,cuenta_ingresos:"41350201",cuenta_costos:"61359501",cuenta_inventarios:"14350501",is_combo:"No"}],indications:[["codigo","SÍ","Texto Alfanumérico","Código único de identificación del producto o servicio. Si el código ya existe, la información del producto será actualizada.","P-001"],["nombre","SÍ","Texto Libre","Nombre o descripción comercial completa del ítem.","Detergente Multiuso 1L"],["tipo","SÍ","Texto (BIEN / SERVICIO)","Indica la naturaleza del ítem. Valores válidos: BIEN (para bienes tangibles con control de inventario) o SERVICIO (servicios/honorarios).","BIEN"],["unidad","SÍ","Código DIAN UBL 2.1",`Código oficial de Unidad de Medida DIAN / UBL 2.1 (REQUERIDO). Catálogo oficial:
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
• TNE: Tonelada métrica`,"94"],["presentacion","NO","Texto Libre","Forma de presentación comercial del ítem.","Caja x 12 unidades"],["categoria","NO","Texto Libre","Categoría general de clasificación del catálogo.","Aseo"],["linea","NO","Texto Libre","Subgrupo o línea de producto.","Hogar"],["iva","NO","Número (0, 5, 19)","Tarifa del Impuesto a las Ventas aplicable. Si se omite, toma 0 por defecto.","19"],["precio_base","NO","Número Positivo","Precio de venta público principal (Tarifa 1 / General).","12000"],["precio_venta_2","NO","Número Positivo","Precio alternativo / Mayorista.","11500"],["precio_venta_3","NO","Número Positivo","Precio alternativo / Especial.","11000"],["costo","NO","Número Positivo","Costo unitario de adquisición o producción inicial.","8000"],["activo","NO","Texto (Si / No)","Estado del producto. Valores: Si o No (Si omitido, asume Si).","Si"],["unspsc","NO","Texto Numérico","Código de clasificación de bienes y servicios de Naciones Unidas (DIAN / Factura Electrónica).","44121618"],["ean","NO","Texto Numérico","Código de barras de producto (EAN-13 / UPC).","7702010123456"],["cuenta_ingresos","NO","Código PUC Auxiliar","Código de cuenta contable de ventas (clase 4). Debe existir como auxiliar activa.","41350201"],["cuenta_costos","NO","Código PUC Auxiliar","Código de cuenta contable de costos (clase 6). Debe existir como auxiliar activa.","61359501"],["cuenta_inventarios","NO","Código PUC Auxiliar","Código de cuenta contable de inventario (clase 14). Debe existir como auxiliar activa.","14350501"],["is_combo","NO","Texto (Si / No)","Indica si es un kit o producto compuesto.","No"]]})}async function He(){var c,i;if(!can("canWrite"))return showToast("No tienes permisos para importar productos","error");if(window._massProductsImportInProgress)return showToast("Importación en curso, espera...","warning");const u=["codigo","nombre","tipo","unidad"],l=["presentacion","categoria","linea","iva","precio_base","precio_venta_2","precio_venta_3","costo","activo","unspsc","ean","descripcion","is_combo"],n=["peso","cajas_en_pallet","und_empaque","peso_x_und_empaque","peso_neto","peso_bruto","largo_cm","ancho_cm","alto_cm","stock_min","stock_max","cuenta_ingresos","cuenta_costos","cuenta_inventarios","posicion_arancelaria","arancel_rate_default","pais_origen","marca","modelo","visto_bueno_required","visto_bueno_entidad","registro_sanitario","factor_margen","tipo_margen","regla_redondeo","auto_calc_precio"];openModal('<i class="fas fa-boxes-stacked mr-2" style="color:#CA8A04"></i>Carga masiva de productos',`<div class="mb-2">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>Excel (.xlsx/.xls)</strong> o <strong>CSV</strong> con los productos a registrar o actualizar.<br>
        Si el <strong>código</strong> ya existe, el producto será <strong>actualizado</strong>; si no existe, será <strong>creado</strong>.
      </p>
      <div class="rounded-xl p-3 mb-3 text-xs" style="background:#FEF9C3;border:1px solid #FDE68A">
        <p class="font-semibold mb-1" style="color:#CA8A04;text-transform:uppercase;letter-spacing:.05em">Columnas requeridas</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${u.map(s=>`<code class="px-2 py-0.5 rounded" style="background:#FEF3C7;color:#CA8A04">${s}</code>`).join("")}
        </div>
        <p class="font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Columnas opcionales (básicas y precios)</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${l.map(s=>`<code class="px-2 py-0.5 rounded" style="background:#F3F4F6;color:#6B7280">${s}</code>`).join("")}
        </div>
        <p class="font-semibold mb-1" style="color:#1E3A8A;text-transform:uppercase;letter-spacing:.05em">Columnas opcionales (logística e importaciones)</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${n.map(s=>`<code class="px-2 py-0.5 rounded" style="background:#E0F2FE;color:#0369A1">${s}</code>`).join("")}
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
     <button class="btn btn-primary hidden" id="btn-mass-products-run"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,!0);let f=[];const v=$("#mass-products-drop-zone"),g=$("#mass-products-file-input"),d=$("#btn-mass-products-run"),o=$("#btn-mass-products-clear"),C=()=>{var e;f=[],(e=$("#mass-products-preview"))==null||e.classList.add("hidden"),d==null||d.classList.add("hidden");const s=$("#mass-products-preview-body");s&&(s.innerHTML="");const t=$("#mass-products-summary");t&&(t.innerHTML=""),g&&(g.value="")},y=()=>{v&&(v.style.borderColor="#FDE68A",v.style.background="#FFFBEB")};v==null||v.addEventListener("click",()=>g==null?void 0:g.click()),v==null||v.addEventListener("dragover",s=>{s.preventDefault(),v.style.borderColor="#CA8A04",v.style.background="#FEF9C3"}),v==null||v.addEventListener("dragleave",()=>y()),v==null||v.addEventListener("drop",s=>{var e,p;s.preventDefault(),y();const t=(p=(e=s.dataTransfer)==null?void 0:e.files)==null?void 0:p[0];t&&b(t)}),g==null||g.addEventListener("change",()=>{var t;const s=(t=g.files)==null?void 0:t[0];s&&b(s)}),(c=$("#btn-mass-assets-modal-tpl"))==null||c.addEventListener("click",le),(i=$("#btn-mass-assets-modal-tpl"))==null||i.addEventListener("click",le),o==null||o.addEventListener("click",C),d==null||d.addEventListener("click",()=>bt(f));async function b(s){if(s.size>8*1024*1024)return showToast("El archivo supera el límite de 8 MB","error");const t=String(s.name.split(".").pop()||"").toLowerCase();let e=[];try{if(t==="csv")e=me(await s.text());else if(t==="xlsx"||t==="xls"){const p=de(await s.arrayBuffer());e=Array.isArray(p)?p:(p==null?void 0:p.rows)||[]}else return showToast("Formato no soportado. Usa CSV, XLSX o XLS.","error")}catch(p){return showToast(`Error al leer el archivo: ${p.message}`,"error")}if(!e.length)return showToast("El archivo no contiene datos","warning");f=await ut(e),mt(f)}}async function ut(u){const[l,n]=await Promise.all([pb.listAll("products",{}),API.getDefaultProductAccountingAndTaxConfig().catch(()=>null)]),f=new Map(l.map(i=>[String(i.code||"").toUpperCase(),i])),v=new Set(["BIEN","SERVICIO"]),g=typeof PRODUCT_UNITS<"u"?PRODUCT_UNITS:[],d=new Set(Array.isArray(g)&&g.length>0&&typeof g[0]=="object"?g.map(i=>i.code):g),o=new Set([0,5,19]),C=await pb.listAll("accounts",{}),y=new Map(C.map(i=>[String(i.code||"").trim(),i.id])),b=new Set(C.map(i=>i.id)),c=i=>i?b.has(i)?i:y.get(i)||"":"";return u.map((i,s)=>{const t=s+2,e=(...R)=>{for(const M of R){const T=i[ke(M)];if(T!==void 0&&String(T).trim()!=="")return String(T).trim()}return""},p=e("codigo","code","código").toUpperCase(),m=e("nombre","name"),x=e("tipo","type").toUpperCase(),_=e("unidad","unit").toUpperCase(),F=e("iva","iva_rate","tarifa_iva"),h=Number(F!==""?F:(n==null?void 0:n.defaultIvaRate)??19),r=e("activo","active","estado").toLowerCase(),A=!/^(no|0|false|inactivo|inactiva)$/i.test(r),a=e("visto_bueno_required","visto_bueno_req","visto_bueno").toLowerCase(),w=/^(si|sí|yes|1|true)$/i.test(a),E=e("is_combo","combo","es_combo").toLowerCase(),D=/^(si|sí|yes|1|true)$/i.test(E);if(!p)return{ok:!1,rowNo:t,error:`Fila ${t}: falta código`};if(!m)return{ok:!1,rowNo:t,error:`Fila ${t}: falta nombre`};if(!v.has(x))return{ok:!1,rowNo:t,error:`Fila ${t}: tipo inválido (${x})`};if(!d.has(_))return{ok:!1,rowNo:t,error:`Fila ${t}: unidad inválida (${_}). Use códigos DIAN: 94, KGM, WSD, BX, etc.`};if(!o.has(h))return{ok:!1,rowNo:t,error:`Fila ${t}: IVA inválido (${h})`};const k=toNullableNumber(e("largo_cm")),B=toNullableNumber(e("ancho_cm")),L=toNullableNumber(e("alto_cm")),P=[k,B,L],z=P.filter(R=>R!=null&&Number(R)>0).length;if(P.some(R=>R!=null&&Number(R)<0))return{ok:!1,rowNo:t,error:`Fila ${t}: Largo, Ancho y Alto no pueden ser negativos.`};if(z>0&&z<3)return{ok:!1,rowNo:t,error:`Fila ${t}: Para cubicaje debes diligenciar Largo, Ancho y Alto completos; o dejar los tres vacíos.`};const I={code:p,name:m,type:x,unit:_,presentacion:e("presentacion"),categoria:e("categoria"),linea:e("linea"),iva_rate:h,base_price:parseFloat(e("precio_base"))||0,precio_venta_2:toNullableNumber(e("precio_venta_2")),precio_venta_3:toNullableNumber(e("precio_venta_3")),cost_price:parseFloat(e("costo"))||0,active:A,unspsc_code:e("unspsc"),ean_code:e("ean"),peso:toNullableNumber(e("peso")),cajas_en_pallet:toNullableNumber(e("cajas_en_pallet")),und_empaque:toNullableNumber(e("und_empaque")),peso_x_und_empaque:toNullableNumber(e("peso_x_und_empaque")),description:e("descripcion"),posicion_arancelaria:e("posicion_arancelaria","posicion_arancelaria_default"),arancel_rate_default:toNullableNumber(e("arancel_rate_default","arancel_rate")),pais_origen:e("pais_origen"),marca:e("marca"),modelo:e("modelo"),visto_bueno_required:w,visto_bueno_entidad:e("visto_bueno_entidad"),registro_sanitario:e("registro_sanitario"),peso_neto:toNullableNumber(e("peso_neto")),peso_bruto:toNullableNumber(e("peso_bruto")),largo_cm:k,ancho_cm:B,alto_cm:L,stock_min:toNullableNumber(e("stock_min")),stock_max:toNullableNumber(e("stock_max")),income_account_id:c(e("cuenta_ingresos","cuenta_ingreso","income_account"))||(n==null?void 0:n.incomeAccountId)||"",cost_account_id:c(e("cuenta_costos","cuenta_costo","cost_account"))||(n==null?void 0:n.costAccountId)||"",inventory_account_id:x==="BIEN"&&(c(e("cuenta_inventarios","cuenta_inventario","inventory_account"))||(n==null?void 0:n.inventoryAccountId))||"",is_combo:D,margin_factor:toNullableNumber(e("factor_margen","margin_factor")),margin_type:e("tipo_margen","margin_type")||"MARKUP_COST",rounding_type:e("regla_redondeo","rounding_type")||"NEAREST_100",auto_calc_price:String(e("auto_calc_precio","auto_calc_price")).trim().toLowerCase()==="si"||String(e("auto_calc_precio","auto_calc_price")).trim().toLowerCase()==="true"},S=f.has(p);return{ok:!0,rowNo:t,code:p,name:m,type:x,unit:_,iva:h,price:I.base_price,active:A,mode:S?"update":"create",existingId:S?f.get(p).id:null,payload:I}})}function mt(u){const l=$("#mass-products-preview"),n=$("#mass-products-preview-body"),f=$("#mass-products-summary"),v=$("#btn-mass-products-run");if(!l||!n||!f||!v)return;const g=u.filter(o=>o.ok),d=u.filter(o=>!o.ok);n.innerHTML=u.map(o=>o.ok?`<tr>
        <td>${o.rowNo}</td>
        <td><span class="font-semibold" style="color:#CA8A04">${esc(o.code)}</span></td>
        <td>${esc(o.name)}</td>
        <td>${esc(o.type)}</td>
        <td>${esc(o.unit)}</td>
        <td>${o.iva}</td>
        <td>${fmt(o.price)}</td>
        <td><span class="badge ${o.active?"badge-green":"badge-gray"}">${o.active?"Activo":"Inactivo"}</span></td>
        <td><span class="badge ${o.mode==="update"?"badge-orange":"badge-blue"}">${o.mode==="update"?"Actualizar":"Crear"}</span></td>
      </tr>`:`<tr style="background:#FFF7F7">
      <td>${o.rowNo}</td>
      <td colspan="7" class="text-xs" style="color:#EF4444">${esc(o.error||"Error")}</td>
      <td><span class="badge badge-red">Error</span></td>
    </tr>`).join(""),f.innerHTML=`<span style="color:${d.length?"#B91C1C":"#166534"}">
    ${u.length} fila(s): ${g.length} válida(s), ${d.length} con error.
    ${d.length?"Las filas con error serán omitidas.":"Listo para ejecutar."}
  </span>`,l.classList.remove("hidden"),g.length?v.classList.remove("hidden"):v.classList.add("hidden")}async function bt(u){if(window._massProductsImportInProgress)return;const l=(u||[]).filter(b=>b.ok&&b.payload);if(!l.length)return showToast("No hay filas válidas para importar","warning");window._massProductsImportInProgress=!0;const n=$("#btn-mass-products-run"),f=$("#mass-products-progress-wrap"),v=$("#mass-products-progress-bar"),g=$("#mass-products-progress-text");n&&(n.disabled=!0,n.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Importando...'),f==null||f.classList.remove("hidden");let d=0,o=0,C=0;const y=[];try{for(let b=0;b<l.length;b++){const c=l[b],i=b/l.length*100;v&&(v.style.width=`${i}%`),g&&(g.textContent=`Procesando ${b+1} de ${l.length}: ${c.code}`);try{c.mode==="update"&&c.existingId?(await pb.update("products",c.existingId,c.payload),o++):(await pb.create("products",c.payload),d++)}catch(s){C++,y.push(`Fila ${c.rowNo} (${c.code}): ${s.message}`)}}v&&(v.style.width="100%"),g&&(g.textContent="Proceso finalizado"),await API.logAudit("IMPORT","products","bulk",`${d} creados, ${o} actualizados, ${C} con error`),y.length&&console.warn("[CargaMasivaProductos] Errores:",y),showToast(`Carga completada: ${d} creados, ${o} actualizados${C?`, ${C} con error`:""}`,C?"warning":"success",5500),oe(),closeModal()}finally{window._massProductsImportInProgress=!1,n&&(n.disabled=!1,n.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar carga')}}function le(){ue({filename:"plantilla_carga_activos_fijos",sheetName:"Catálogo de Activos Fijos",headers:["codigo","nombre","categoria","costo","es_depreciable","depreciacion_inmediata_50uvt","vida_util_niif","vida_util_fiscal","valor_residual","metodo_depreciacion","depr_acum_inicial_niif","depr_acum_inicial_fiscal","periodo_corte_depreciacion","centro_costos","responsable","proveedor","ubicacion","fecha_compra","fecha_puesta_servicio","factura_numero","marca","modelo","serie","placa_qr","estado","activo_padre"],rows:[{codigo:"ACT-001",nombre:"Portátil Lenovo ThinkPad E14 Gen 4 Core i7 16GB",categoria:"COMP",costo:485e4,es_depreciable:"SI",depreciacion_inmediata_50uvt:"NO",vida_util_niif:60,vida_util_fiscal:60,valor_residual:485e3,metodo_depreciacion:"linea_recta",depr_acum_inicial_niif:0,depr_acum_inicial_fiscal:0,periodo_corte_depreciacion:"2025-12",centro_costos:"ADM-01",responsable:"admin@empresa.com",proveedor:"900123456",ubicacion:"Sede Principal - Oficina 302",fecha_compra:"2025-01-15",fecha_puesta_servicio:"2025-02-01",factura_numero:"FE-10892",marca:"Lenovo",modelo:"ThinkPad E14 Gen 4",serie:"PF-4X9901Z",placa_qr:"PLACA-001",estado:"activo",activo_padre:""},{codigo:"VEH-002",nombre:"Camioneta Changan Deepal S05 Eléctrica",categoria:"VEH",costo:13399e4,es_depreciable:"SI",depreciacion_inmediata_50uvt:"NO",vida_util_niif:60,vida_util_fiscal:60,valor_residual:1e6,metodo_depreciacion:"linea_recta",depr_acum_inicial_niif:6649500,depr_acum_inicial_fiscal:6649500,periodo_corte_depreciacion:"2025-12",centro_costos:"LOG-01",responsable:"",proveedor:"890987654",ubicacion:"Parqueadero Parque Industrial Sede Norte",fecha_compra:"2024-08-10",fecha_puesta_servicio:"2024-08-20",factura_numero:"FAC-88934",marca:"Foton",modelo:"Aumark BJ1051",serie:"9FB4887321049",placa_qr:"WXZ-456",estado:"activo",activo_padre:""},{codigo:"MAQ-003",nombre:"Compresor Industrial de Tornillo 15 HP con Tanque 500L",categoria:"MAQ",costo:32e6,es_depreciable:"SI",depreciacion_inmediata_50uvt:"NO",vida_util_niif:120,vida_util_fiscal:120,valor_residual:0,metodo_depreciacion:"linea_recta",centro_costos:"PROD-01",responsable:"",proveedor:"",ubicacion:"Planta de Operaciones - Nave A",fecha_compra:"2024-11-05",fecha_puesta_servicio:"2024-11-15",factura_numero:"FE-7762",marca:"Schulz",modelo:"SRP 4015",serie:"SC-998822",placa_qr:"MAQ-003",estado:"activo",activo_padre:""}],indications:[["codigo","SÍ","Texto Alfanumérico","Código o placa de inventario única del activo. Si ya existe en el sistema, la ficha del activo será ACTUALIZADA; si no existe, será CREADO.","ACT-001"],["nombre","SÍ","Texto Libre","Descripción o nombre comercial completo del activo fijo.","Portátil Lenovo ThinkPad E14 Gen 4"],["categoria","SÍ","Código o Nombre","Código (ej: COMP, VEH, MAQ) o nombre de la Categoría de Activos Fijos existente en el módulo NIIF.","COMP"],["costo","SÍ","Número Positivo (> 0)","Costo histórico de adquisición del activo en pesos colombianos ($ COP).","4850000"],["es_depreciable","NO (Default: SI)","Texto (SI/NO)","Indica si el activo es depreciable. Si es NO (terrenos, lotes, obras de arte), no genera cuota contable.","SI"],["depreciacion_inmediata_50uvt","NO (Default: NO)","Texto (SI/NO)","Depreciación acelerada al 100% en el mismo mes de compra para activos de menor cuantía (Costo <= 50 UVT, Art. 1.2.1.18.5 DUR 1625/2016). Si es SI y supera 50 UVT, se rechazará la fila.","NO"],["vida_util_niif","NO (Auto)","Número Entero (Meses)","Vida útil contable bajo NIIF en meses. Si se omite, toma la vida útil por defecto de la categoría.","60"],["vida_util_fiscal","NO (Auto)","Número Entero (Meses)","Vida útil tributaria fiscal en meses (Estatuto Tributario Art. 137). Si se omite, toma la de la categoría o la vida útil NIIF.","60"],["valor_residual","NO (Auto)","Número (>= 0)","Valor de salvamento o residual NIIF ($ COP). Si se omite, se calcula con el % por defecto de la categoría o 0.","485000"],["metodo_depreciacion","NO","Texto","Método de cálculo. Valores admitidos: linea_recta, saldos_decrecientes, unidades_produccion (Default: linea_recta).","linea_recta"],["depr_acum_inicial_niif","NO (Opcional)","Número (>= 0)","Depreciación acumulada contable al corte de migración/saldo inicial (ej: dic/2025). Alícuota individual de esta placa.","6649500"],["depr_acum_inicial_fiscal","NO (Opcional)","Número (>= 0)","Depreciación acumulada tributaria fiscal al corte. Si se omite, toma el valor NIIF.","6649500"],["periodo_corte_depreciacion","NO (Opcional)","Texto AAAA-MM","Periodo contable del saldo inicial (ej: 2025-12). GRAVY calculará cuotas pendientes a partir del mes siguiente.","2025-12"],["centro_costos","NO","Código o Nombre","Código o nombre del Centro de Costos registrado en GRAVY (ej: ADM-01, 01, Ventas).","ADM-01"],["responsable","NO","Email, Cédula o Nombre","Usuario responsable o custodio del activo registrado en el sistema.","admin@empresa.com"],["proveedor","NO","NIT o Documento","Número de identificación o NIT del proveedor en el directorio de terceros.","900123456"],["ubicacion","NO","Texto Libre","Ubicación física del bien (oficina, piso, bodega, sede).","Sede Principal - Oficina 302"],["fecha_compra","NO","Fecha (YYYY-MM-DD)","Fecha de adquisición de la factura de compra. Los activos deprecian proporcionalmente por días calendario en el mes de compra/servicio.","2025-01-15"],["fecha_puesta_servicio","NO","Fecha (YYYY-MM-DD)","Fecha de puesta en marcha o inicio de depreciación. Si se define, rige la proporción de días del primer mes (NIC 16). Si se omite, toma la fecha de compra.","2025-02-01"],["factura_numero","NO","Texto","Número de factura o documento de soporte de la compra.","FE-10892"],["marca","NO","Texto","Marca del fabricante del equipo o vehículo.","Lenovo"],["modelo","NO","Texto","Modelo específico del bien.","ThinkPad E14 Gen 4"],["serie","NO","Texto","Número de serie de fábrica o chasis.","PF-4X9901Z"],["placa_qr","NO","Texto","Identificador de placa metálica, código de barras o QR físico. Si se omite, toma el código del activo.","PLACA-001"],["estado","NO","Texto","Estado operativo: activo, suspendido, en reparacion, retirado, vendido (Default: activo).","activo"],["activo_padre","NO","Código Alfanumérico","Código del activo principal si este ítem es una parte, accesorio o componente capitalizable.",""]]})}async function Ge(u){var i,s;if(!can("canWrite"))return showToast("No tienes permisos para registrar o importar activos fijos","error");if(window._massFixedAssetsImportInProgress)return showToast("Importación de activos en curso, por favor espera...","warning");const l=["codigo","nombre","categoria","costo"],n=["es_depreciable","depreciacion_inmediata_50uvt","vida_util_niif","vida_util_fiscal","valor_residual","metodo_depreciacion","depr_acum_inicial_niif","depr_acum_inicial_fiscal","periodo_corte_depreciacion","centro_costos"],f=["responsable","proveedor","ubicacion","fecha_compra","fecha_puesta_servicio","factura_numero","marca","modelo","serie","placa_qr","estado","activo_padre"];openModal('<i class="fas fa-boxes-stacked mr-2" style="color:#059669"></i>Carga masiva de activos fijos',`<div class="mb-2">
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
          ${n.map(t=>`<code class="px-2 py-0.5 rounded font-mono" style="background:#DBEAFE;color:#1D4ED8">${t}</code>`).join("")}
        </div>
        <p class="font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Columnas administrativas, técnicas y custodia (opcionales)</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${f.map(t=>`<code class="px-2 py-0.5 rounded font-mono" style="background:#F3F4F6;color:#4B5563">${t}</code>`).join("")}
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
     <button class="btn btn-primary hidden" id="btn-mass-assets-run" style="background:#059669;border-color:#059669"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,!0);let v=[];const g=$("#mass-assets-drop-zone"),d=$("#mass-assets-file-input"),o=$("#btn-mass-assets-run"),C=$("#btn-mass-assets-clear"),y=()=>{var p;v=[],(p=$("#mass-assets-preview"))==null||p.classList.add("hidden"),o==null||o.classList.add("hidden");const t=$("#mass-assets-preview-body");t&&(t.innerHTML="");const e=$("#mass-assets-summary");e&&(e.innerHTML=""),d&&(d.value="")},b=()=>{g&&(g.style.borderColor="#A7F3D0",g.style.background="#F0FDF4")};g==null||g.addEventListener("click",()=>d==null?void 0:d.click()),g==null||g.addEventListener("dragover",t=>{t.preventDefault(),g.style.borderColor="#059669",g.style.background="#D1FAE5"}),g==null||g.addEventListener("dragleave",()=>b()),g==null||g.addEventListener("drop",t=>{var p,m;t.preventDefault(),b();const e=(m=(p=t.dataTransfer)==null?void 0:p.files)==null?void 0:m[0];e&&c(e)}),d==null||d.addEventListener("change",()=>{var e;const t=(e=d.files)==null?void 0:e[0];t&&c(t)}),(i=$("#btn-mass-assets-modal-tpl"))==null||i.addEventListener("click",le),(s=$("#btn-mass-assets-modal-tpl"))==null||s.addEventListener("click",le),C==null||C.addEventListener("click",y),o==null||o.addEventListener("click",()=>vt(v,u==null?void 0:u.onComplete));async function c(t){if(t.size>8*1024*1024)return showToast("El archivo supera el límite permitido de 8 MB","error");const e=String(t.name.split(".").pop()||"").toLowerCase();let p=[];try{if(e==="csv")p=me(await t.text());else if(e==="xlsx"||e==="xls"){const m=de(await t.arrayBuffer());p=Array.isArray(m)?m:(m==null?void 0:m.rows)||[]}else return showToast("Formato no soportado. Debe ser CSV, XLSX o XLS.","error")}catch(m){return showToast(`Error al leer el archivo: ${m.message}`,"error")}if(!p.length)return showToast("El archivo no contiene filas de datos","warning");v=await ft(p),gt(v)}}async function ft(u){const[l,n,f,v,g]=await Promise.all([pb.listAll("niif_assets",{}),pb.listAll("niif_asset_categories",{}),pb.listAll("cost_centers",{}),pb.listAll("third_parties",{}),pb.listAll("users",{})]),d=new Map(l.map(m=>[String(m.code||"").trim().toUpperCase(),m])),o=new Map,C=new Map;for(const m of n)m.code&&o.set(String(m.code).trim().toUpperCase(),m),m.name&&C.set(String(m.name).trim().toUpperCase(),m);const y=new Map,b=new Map;for(const m of f)m.code&&y.set(String(m.code).trim().toUpperCase(),m),m.name&&b.set(String(m.name).trim().toUpperCase(),m);const c=new Map,i=new Map;for(const m of v){const x=String(m.doc_number||"").replace(/[^0-9a-zA-Z]/g,"").toUpperCase();x&&c.set(x,m),m.name&&i.set(String(m.name).trim().toUpperCase(),m)}const s=new Map,t=new Map;for(const m of g)m.email&&s.set(String(m.email).trim().toLowerCase(),m),m.name&&t.set(String(m.name).trim().toUpperCase(),m);const e=new Set(["linea_recta","saldos_decrecientes","unidades_produccion"]),p=m=>{if(!m)return null;if(m instanceof Date&&!isNaN(m.getTime()))return m.toISOString().split("T")[0];const x=String(m).trim();if(!x)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(x))return x;const _=x.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);if(_){const h=_[1].padStart(2,"0"),r=_[2].padStart(2,"0");return`${_[3]}-${r}-${h}`}const F=Number(x);if(!isNaN(F)&&F>2e4&&F<9e4){const r=Math.floor(F-25569)*86400;return new Date(r*1e3).toISOString().split("T")[0]}return x};return u.map((m,x)=>{const _=x+2,F=(...J)=>{for(const ee of J){const ie=m[ke(ee)];if(ie!==void 0&&String(ie).trim()!=="")return String(ie).trim()}return""},h=F("codigo","code","placa","código").toUpperCase(),r=F("nombre","name","descripcion","descripción"),A=F("categoria","category","categoría","cat"),a=F("costo","cost","costo_adquisicion","valor");if(!h)return{ok:!1,rowNo:_,error:`Fila ${_}: Falta el código o placa del activo.`};if(!r)return{ok:!1,rowNo:_,error:`Fila ${_}: Falta el nombre del activo.`};if(!A)return{ok:!1,rowNo:_,error:`Fila ${_}: Falta especificar la categoría del activo.`};const w=parseFloat(a.replace(/[^0-9.-]/g,""));if(isNaN(w)||w<=0)return{ok:!1,rowNo:_,error:`Fila ${_}: Costo de adquisición inválido (${a}). Debe ser un número mayor a cero.`};const E=A.toUpperCase(),D=o.get(E)||C.get(E);if(!D)return{ok:!1,rowNo:_,error:`Fila ${_}: La categoría "${A}" no existe en la parametrización NIIF.`};const k=d.get(h),B=k?"update":"create",L=F("es_depreciable","depreciable","is_depreciable").toLowerCase().trim();let P=!0;L==="no"||L==="false"||L==="0"?P=!1:k&&L===""&&(P=k.is_depreciable!==!1);const z=F("vida_util_niif","useful_life_niif","vida_niif","meses_niif");let N=P?z?parseInt(z,10):D.useful_life_niif_default||60:(k==null?void 0:k.useful_life_niif)||120;(isNaN(N)||N<=0)&&(N=60);const I=F("vida_util_fiscal","useful_life_fiscal","vida_fiscal","meses_fiscal");let S=P?I?parseInt(I,10):D.useful_life_fiscal_default||N:(k==null?void 0:k.useful_life_fiscal)||N;(isNaN(S)||S<=0)&&(S=N);const R=F("valor_residual","residual_value","salvamento");let M=0;P&&(R!==""?M=parseFloat(R.replace(/[^0-9.-]/g,""))||0:D.residual_value_percent_default?M=Math.round(w*(D.residual_value_percent_default/100)):k&&(M=k.residual_value||0));const T=F("depr_acum_inicial_niif","saldo_inicial_depr_niif","depr_inicial_niif","depr_inicial","initial_depreciation_niif"),j=F("depr_acum_inicial_fiscal","saldo_inicial_depr_fiscal","depr_inicial_fiscal","initial_depreciation_fiscal");let H=0,X=0;P&&(T!==""?H=parseFloat(T.replace(/[^0-9.-]/g,""))||0:k&&(H=Number(k.initial_depreciation_niif)||0),j!==""?X=parseFloat(j.replace(/[^0-9.-]/g,""))||0:T!==""?X=H:k&&(X=Number(k.initial_depreciation_fiscal)||H));const U=F("periodo_corte_depreciacion","periodo_corte","ultimo_periodo_depr","ultimo_cierre","last_depreciation_period").trim();let q=null;if(P)if(U)if(/^\d{4}-\d{2}$/.test(U))q=U;else if(/^\d{4}[\/\-]\d{1,2}/.test(U)){const J=U.split(/[\/\-]/);q=`${J[0]}-${J[1].padStart(2,"0")}`}else if(/^\d{1,2}[\/\-]\d{4}/.test(U)){const J=U.split(/[\/\-]/);q=`${J[1]}-${J[0].padStart(2,"0")}`}else{const J=p(U);J&&(q=J.substring(0,7))}else H>0||X>0?q=(k==null?void 0:k.last_depreciation_period)||"2025-12":k!=null&&k.last_depreciation_period&&(q=k.last_depreciation_period);let O=F("metodo_depreciacion","depreciation_method","metodo").toLowerCase().replace(/\s+/g,"_");(!O||!e.has(O))&&(O=D.depreciation_method_default||"linea_recta");let Y=null,K="—";const Q=F("centro_costos","cost_center","centro_costo","cc");if(Q){const J=Q.toUpperCase(),ee=y.get(J)||b.get(J);ee&&(Y=ee.id,K=ee.code||ee.name)}let W=null;const V=F("responsable","owner","custodio","empleado");if(V){const J=s.get(V.toLowerCase()),ee=t.get(V.toUpperCase()),ie=J||ee;ie&&(W=ie.id)}let pe=null;const ne=F("proveedor","provider","tercero","nit");if(ne){const J=ne.replace(/[^0-9a-zA-Z]/g,"").toUpperCase(),ee=c.get(J)||i.get(ne.toUpperCase());ee&&(pe=ee.id)}let se=null;const we=F("activo_padre","parent_asset","componente_de").toUpperCase();we&&d.has(we)&&(se=d.get(we).id);const te=p(F("fecha_compra","purchase_date","fecha_factura","fecha_adquisicion")),Ne=p(F("fecha_puesta_servicio","start_service_date","puesta_en_servicio","fecha_servicio"))||te,be=F("depreciacion_inmediata_50uvt","depreciacion_inmediata","is_immediate_depreciation","menor_cuantia_50uvt").toLowerCase().trim();let fe=!1;if(P&&((be==="si"||be==="sí"||be==="true"||be==="1"||be===""&&(k!=null&&k.is_immediate_depreciation))&&(fe=!0),fe)){const J=window.getUvtForDateOrYear,ie=(typeof J=="function"?J(te||Ne):52374)*50;if(w>ie)return{ok:!1,rowNo:_,error:`Fila ${_}: El activo "${h}" tiene deprec. inmediata <= 50 UVT en SI, pero su costo ($ ${w.toLocaleString("es-CO")}) supera el tope normativo de 50 UVT ($ ${ie.toLocaleString("es-CO")}).`};N=1,S=1,M=0}const Ce=F("estado","status").toLowerCase().trim();let Z="active";/^(suspendido|suspendida|suspended)$/i.test(Ce)?Z="suspended":/^(reparacion|en reparacion|en_reparacion|in_repair)$/i.test(Ce)?Z="in_repair":/^(retirado|retirada|baja|dado de baja|retired)$/i.test(Ce)?Z="retired":/^(vendido|vendida|sold)$/i.test(Ce)&&(Z="sold");const ze=Z!=="retired",Se={code:h,name:r,category_id:D.id,cost:w,is_depreciable:P,is_immediate_depreciation:fe,useful_life_niif:N,useful_life_fiscal:S,residual_value:M,initial_depreciation_niif:H,initial_depreciation_fiscal:X,last_depreciation_period:q,depreciation_method:P?O:"linea_recta",cost_center_id:Y,owner_id:W,provider_id:pe,parent_asset_id:se,location:F("ubicacion","location"),invoice_number:F("factura_numero","invoice_number","nro_factura","factura"),invoice_date:te,purchase_date:te,start_service_date:Ne,brand:F("marca","brand"),model:F("modelo","model"),serial_number:F("serie","serial_number","serial"),qr_code:F("placa_qr","qr_code","placa")||h,status:Z,active:ze};return{ok:!0,rowNo:_,code:h,name:r,category:D.name,cost:w,is_depreciable:P,is_immediate_depreciation:fe,useful_life_niif:N,initial_depreciation_niif:H,last_depreciation_period:q,costCenterDisplay:K,status:Z,mode:B,existingId:k?k.id:null,payload:Se}})}function gt(u){const l=$("#mass-assets-preview"),n=$("#mass-assets-preview-body"),f=$("#mass-assets-summary"),v=$("#btn-mass-assets-run");if(!l||!n||!f||!v)return;const g=u.filter(C=>C.ok),d=u.filter(C=>!C.ok),o={active:'<span class="badge badge-green">Activo</span>',suspended:'<span class="badge badge-gray">Suspendido</span>',in_repair:'<span class="badge badge-orange">Reparación</span>',retired:'<span class="badge badge-red">Retirado</span>',sold:'<span class="badge badge-blue">Vendido</span>'};n.innerHTML=u.map(C=>C.ok?`<tr>
        <td>${C.rowNo}</td>
        <td><strong class="font-mono text-indigo-900">${esc(C.code)}</strong></td>
        <td><div class="font-medium text-gray-800 text-xs">${esc(C.name)}</div></td>
        <td><span class="text-xs text-gray-600">${esc(C.category)}</span></td>
        <td class="font-semibold">${fmt(C.cost)}</td>
        <td>${C.is_depreciable===!1?'<span class="text-gray-400">No depr.</span>':C.is_immediate_depreciation?'<span class="badge badge-indigo font-bold">1m (≤50 UVT)</span>':`${C.useful_life_niif} m`}</td>
        <td>${C.is_depreciable===!1?'<span class="text-gray-400">—</span>':C.initial_depreciation_niif?`<strong class="text-emerald-700">${fmt(C.initial_depreciation_niif)}</strong>`:"$ 0"}</td>
        <td>${C.is_depreciable===!1?'<span class="text-gray-400">—</span>':C.last_depreciation_period?`<span class="badge badge-purple font-mono">${esc(C.last_depreciation_period)}</span>`:'<span class="text-gray-400">Sin corte</span>'}</td>
        <td><span class="text-xxs text-gray-500">${esc(C.costCenterDisplay)}</span></td>
        <td>${o[C.status]||`<span class="badge badge-green">${esc(window.translateStatus?window.translateStatus(C.status):C.status)}</span>`}</td>
        <td><span class="badge ${C.mode==="update"?"badge-orange":"badge-blue"}">${C.mode==="update"?"Actualizar":"Crear"}</span></td>
      </tr>`:`<tr style="background:#FEF2F2">
      <td>${C.rowNo}</td>
      <td colspan="9" class="text-xs font-medium" style="color:#DC2626">${esc(C.error||"Error en la fila")}</td>
      <td><span class="badge badge-red">Error</span></td>
    </tr>`).join(""),f.innerHTML=`<span style="color:${d.length?"#B91C1C":"#166534"}">
    <strong>${u.length}</strong> fila(s) procesadas: <strong>${g.length}</strong> válida(s), <strong>${d.length}</strong> con error.
    ${d.length?"Las filas con error serán omitidas durante la importación.":"Todos los registros están listos para ejecutarse."}
  </span>`,l.classList.remove("hidden"),g.length?v.classList.remove("hidden"):v.classList.add("hidden")}async function vt(u,l){if(window._massFixedAssetsImportInProgress)return;const n=(u||[]).filter(c=>c.ok&&c.payload);if(!n.length)return showToast("No hay registros válidos para importar","warning");window._massFixedAssetsImportInProgress=!0;const f=$("#btn-mass-assets-run"),v=$("#mass-assets-progress-wrap"),g=$("#mass-assets-progress-bar"),d=$("#mass-assets-progress-text");f&&(f.disabled=!0,f.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Importando activos...'),v==null||v.classList.remove("hidden");let o=0,C=0,y=0;const b=[];try{for(let c=0;c<n.length;c++){const i=n[c],s=Math.round(c/n.length*100);g&&(g.style.width=`${s}%`),d&&(d.textContent=`Procesando ${c+1} de ${n.length}: [${i.code}] ${i.name}`);try{i.mode==="update"&&i.existingId?(await pb.update("niif_assets",i.existingId,i.payload),C++):(await pb.create("niif_assets",i.payload),o++)}catch(t){y++,b.push(`Fila ${i.rowNo} (${i.code}): ${t.message}`)}}if(g&&(g.style.width="100%"),d&&(d.textContent="Carga de activos completada"),await API.logAudit("IMPORT","niif_assets","bulk",`${o} activos creados, ${C} actualizados, ${y} con error`),b.length&&console.warn("[CargaMasivaActivosFijos] Errores en importación:",b),showToast(`Catálogo de activos cargado: ${o} creados, ${C} actualizados${y?`, ${y} con error`:""}`,y?"warning":"success",6e3),oe(),closeModal(),typeof l=="function")try{await l()}catch(c){console.error("Error al ejecutar onComplete de carga de activos:",c)}}finally{window._massFixedAssetsImportInProgress=!1,f&&(f.disabled=!1,f.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar carga')}}async function xt(u){var o,C,y,b,c,i,s,t,e,p,m,x,_,F,h,r,A,a,w,E,D,k,B,L,P,z,N,I,S;const l=requireRole("superadmin"),n=requireRole("admin")||l,v=String(((o=pb.currentUser)==null?void 0:o.role)||"").toLowerCase().trim()==="contador"||requireRole("contador"),g=n||v,d=l;u.innerHTML=`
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

        ${n?`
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

        ${d?`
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

        ${n?`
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

        ${g?`
        <!-- ── Tarjeta: Ajuste y reasignación de Sucursal y Centro de Costo ── -->
        <div class="stat-card teal" id="util-card-bulk-branch-cc" style="border-left-color: #0D9488;">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   style="background:rgba(13,148,136,.12)">
                <i class="fas fa-code-branch" style="color:#0D9488;font-size:18px"></i>
              </div>
              <div>
                <h3 class="font-bold text-base" style="color:#0D2137">Sucursales y Centros de Costo</h3>
                <p class="text-xs" style="color:#0D9488;font-weight:600">CONTADOR / ADMIN / SUPERADMIN</p>
              </div>
            </div>
          </div>

          <p class="text-sm mb-4" style="color:#4B5563;line-height:1.6">
            Ajusta o reasigna sucursales y centros de costo en grupos de comprobantes contables (incluyendo transacciones sin sucursal asignada), con previsualización selectiva, control de períodos cerrados y sincronización opcional al documento origen.
          </p>

          <div class="flex gap-3 flex-wrap">
            <button id="btn-bulk-branch-cc-open" class="btn btn-primary btn-sm" style="background:#0D9488;border-color:#0D9488;color:#fff">
              <i class="fas fa-code-branch mr-1"></i> Ajustar Sucursal / C.C.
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
    </div>`,De=!1,Fe=!1,Te=!1,xe=!1,ve=!1,$e=!1,Ae=!1,Re(),oe(),(C=$("#btn-backup-create"))==null||C.addEventListener("click",()=>Ie({configOnly:!1})),(y=$("#btn-backup-config-only"))==null||y.addEventListener("click",()=>Ie({configOnly:!0})),(b=$("#btn-backup-restore"))==null||b.addEventListener("click",()=>{var R;return(R=$("#backup-file-input"))==null?void 0:R.click()}),(c=$("#backup-file-input"))==null||c.addEventListener("change",Xe),(i=$("#btn-mass-tx-template"))==null||i.addEventListener("click",Je),(s=$("#btn-mass-tx-open"))==null||s.addEventListener("click",Ke),(t=$("#btn-mass-tp-template"))==null||t.addEventListener("click",We),(e=$("#btn-mass-tp-open"))==null||e.addEventListener("click",Ze),(p=$("#btn-mass-acc-template"))==null||p.addEventListener("click",Be),(m=$("#btn-mass-acc-open"))==null||m.addEventListener("click",st),(x=$("#btn-mass-ph-units-template"))==null||x.addEventListener("click",Oe),(_=$("#btn-mass-ph-units-open"))==null||_.addEventListener("click",nt),(F=$("#btn-mass-ph-bal-template"))==null||F.addEventListener("click",je),(h=$("#btn-mass-ph-bal-open"))==null||h.addEventListener("click",it),(r=$("#btn-mass-products-template"))==null||r.addEventListener("click",qe),(A=$("#btn-mass-products-open"))==null||A.addEventListener("click",He),(a=$("#btn-mass-assets-template"))==null||a.addEventListener("click",le),(w=$("#btn-mass-assets-open"))==null||w.addEventListener("click",()=>Ge()),(E=$("#btn-inv-toma-fisica"))==null||E.addEventListener("click",()=>{typeof window._openTomaFisicaModal=="function"&&window._openTomaFisicaModal()}),(D=$("#btn-inv-reval-cost"))==null||D.addEventListener("click",()=>{typeof window._openRevalorizacionModal=="function"&&window._openRevalorizacionModal()}),(k=$("#btn-inv-mass-stock"))==null||k.addEventListener("click",()=>{typeof window._openImportInventarioModal=="function"&&window._openImportInventarioModal()}),d&&((B=$("#btn-renumber-tx-open"))==null||B.addEventListener("click",ct)),l&&((L=$("#btn-clear-db-execute"))==null||L.addEventListener("click",ht),(P=$("#btn-renumber-products-open"))==null||P.addEventListener("click",lt)),n&&((z=$("#btn-clear-period-open"))==null||z.addEventListener("click",_t),(N=$("#btn-bulk-replace-open"))==null||N.addEventListener("click",kt),(I=$("#btn-bulk-replace-tp-open"))==null||I.addEventListener("click",Dt)),g&&((S=$("#btn-bulk-branch-cc-open"))==null||S.addEventListener("click",dt))}function Re(){const u=localStorage.getItem("gravy_last_backup")||localStorage.getItem("contaco_last_backup");if(u)try{const l=JSON.parse(u),n=$("#backup-last-info"),f=$("#backup-last-text");n&&f&&(f.textContent=`Último respaldo: ${l.label} — ${l.records} registros`,n.classList.remove("hidden"))}catch{}}async function oe(){const u=$("#sysinfo-content");if(!u)return;const l=await Promise.all(["accounts","third_parties","transactions","tx_lines"].map(async f=>{try{const v=await pb.list(f,{perPage:1,page:1});return{col:f,total:v.totalItems}}catch{return{col:f,total:"—"}}})),n={accounts:"Cuentas contables",third_parties:"Terceros",transactions:"Transacciones",tx_lines:"Líneas contables"};u.innerHTML=l.map(f=>`
    <div class="flex items-center justify-between py-2 border-b last:border-0" style="border-color:#F3F4F6">
      <span class="text-sm" style="color:#374151">${n[f.col]}</span>
      <span class="font-bold text-sm" style="color:#E87D1E">${typeof f.total=="number"?f.total.toLocaleString("es-CO"):f.total}</span>
    </div>
  `).join("")+`
    <div class="flex items-center justify-between pt-3 mt-1">
      <span class="text-xs" style="color:#9CA3AF">Versión GRAVY</span>
      <span class="badge badge-orange">v${Me}</span>
    </div>`}async function Ie(u){var e;if(De)return;De=!0;const l=(u==null?void 0:u.configOnly)===!0,n=l?$("#btn-backup-config-only"):$("#btn-backup-create"),f=n?n.innerHTML:"";n&&(n.disabled=!0,n.innerHTML='<i class="fas fa-spinner fa-spin"></i> Generando...');const v=$("#backup-progress-wrap"),g=$("#backup-progress-bar"),d=$("#backup-progress-label"),o=$("#backup-progress-pct");v&&v.classList.remove("hidden");const C=(p,m)=>{d&&(d.textContent=p),g&&(g.style.width=`${m}%`),o&&(o.textContent=`${Math.round(m)}%`)},y=new Set(["third_parties","users","pets","commission_rules","transactions","tx_lines","payments","bank_movements","payroll_lines","payroll_documents","payroll_novelties","electronic_payrolls","einvoice_docs","electronic_documents","electronic_document_items","electronic_document_taxes","inventory_movements","inventory_movement_lines","inventory_stock","consignment_settlements","consignment_settlement_lines","purchase_invoices","purchase_invoice_lines","pos_shifts","invoices","invoice_lines","sales_orders","sales_order_lines","sales_reservations","sales_reservation_lines","appointments","ph_invoices","ph_invoice_lines","ph_reservations","ph_pqrs","ph_individual_charges","inmo_contracts","inmo_invoices","inmo_invoice_lines","inmo_property_history","crm_deals","crm_interactions","logistica_deliveries","logistica_delivery_lines","imports","import_lines","audit_log","agenda_vencimientos","niif_asset_events","niif_asset_inventories","niif_assets","niif_leases","clientes","spa_clients"]);let b=[...Pe];try{const p=await pb.collections.getFullList({sort:"name"}),m=new Set(b.map(x=>x.name));for(const x of p)x.name&&!x.name.startsWith("_")&&!m.has(x.name)&&b.push({name:x.name,label:`Colección: ${x.name}`})}catch{}const c=b.filter(p=>!(l&&y.has(p.name)||p.name==="audit_log"&&!can("canViewAudit")));let i="GRAVY";try{const p=JSON.parse(localStorage.getItem("gravy_active_company")||"{}");p&&p.company_name&&(i=p.company_name)}catch(p){console.warn("[Backup] Error al leer la empresa activa de localStorage:",p)}const s={_meta:{version:Me,created_at:window.nowStr(),app:"GRAVY",company:l?`${i} (Plantilla de Parametrización)`:i,type:l?"config_template":"full",user:((e=pb.currentUser)==null?void 0:e.email)??"desconocido"},collections:{}};let t=0;try{for(let A=0;A<c.length;A++){const a=c[A],w=A/c.length*95;C(`Exportando: ${a.label}...`,w);try{const E=await pb.listAll(a.name);s.collections[a.name]=E,t+=E.length}catch(E){s.collections[a.name]=[],console.warn(`[Backup] Colección omitida (${a.name}):`,E.message)}}C("Generando archivo...",97);const p=i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9_-]/g,"_").replace(/_+/g,"_").replace(/^_+|_+$/g,""),m=JSON.stringify(s),x=new Blob([m],{type:"application/json"}),_=URL.createObjectURL(x),F=document.createElement("a"),h=window.nowStr().slice(0,16).replace(" ","_").replace(":","-");F.href=_,l?F.download=`${p}_plantilla_config_${h}.json`:F.download=`${p}_backup_${h}.json`,document.body.appendChild(F),F.click(),document.body.removeChild(F),URL.revokeObjectURL(_),C("Completado",100);const r=JSON.stringify({label:new Date().toLocaleString("es-CO",{dateStyle:"short",timeStyle:"short"}),records:t});localStorage.setItem("gravy_last_backup",r),Re(),await API.logAudit("BACKUP_CREATED","sistema",null,l?`Respaldo de parametrización manual: ${t} registros exportados`:`Respaldo manual completo: ${t} registros exportados`),showToast(`Respaldo creado exitosamente — ${t.toLocaleString("es-CO")} registros`,"success")}catch(p){showToast(`Error al generar respaldo: ${p.message}`,"error"),console.error("[Backup]",p)}finally{De=!1,n&&(n.disabled=!1,n.innerHTML=f),v&&setTimeout(()=>v==null?void 0:v.classList.add("hidden"),2e3)}}async function Xe(u){var y,b;const l=(y=u.target.files)==null?void 0:y[0];if(!l)return;if(u.target.value="",!can("canWrite")||!can("canDelete")){showToast("No tienes permiso para restaurar un respaldo","error");return}let n;try{const c=await l.text();n=JSON.parse(c)}catch{showToast("El archivo no es un respaldo válido (JSON malformado)","error");return}if(!((b=n._meta)!=null&&b.version)||!n.collections){showToast("El archivo no corresponde a un respaldo de GRAVY","error");return}const f=n._meta,v=Object.keys(n.collections).length,g=Object.values(n.collections).reduce((c,i)=>c+((i==null?void 0:i.length)??0),0),d=(l.size/(1024*1024)).toFixed(2),o=Object.entries(n.collections).map(([c,i])=>{const s=Array.isArray(i)?i:[],t=Pe.find(e=>e.name===c);return{name:c,label:t?t.label:c,count:s.length}}).filter(c=>c.count>0).sort((c,i)=>i.count-c.count),C=o.length>0?`<div class="mt-3 pt-3" style="border-top:1px solid #E5E7EB">
         <p class="text-xs font-bold uppercase mb-2" style="color:#4B5563">Desglose de colecciones a restaurar (${o.length})</p>
         <div class="max-h-40 overflow-y-auto rounded-lg p-2" style="background:#FFFFFF;border:1px solid #E5E7EB">
           <table class="w-full text-xs">
             <thead>
               <tr style="border-bottom:1px solid #F3F4F6;color:#6B7280;text-align:left">
                 <th class="pb-1">Módulo / Colección</th>
                 <th class="pb-1 text-right">Registros</th>
               </tr>
             </thead>
             <tbody>
               ${o.map(c=>`
                 <tr style="border-bottom:1px solid #F9FAFB">
                   <td class="py-1" style="color:#1F2937">${esc(c.label)} <span style="color:#9CA3AF;font-size:10px">(${esc(c.name)})</span></td>
                   <td class="py-1 text-right font-bold" style="color:#7C3AED">${c.count.toLocaleString("es-CO")}</td>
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
          <span style="color:#6B7280">Versión:</span><strong style="color:#0D2137">${esc(f.version)}</strong>
          ${f.company?`<span style="color:#6B7280">Empresa / Base:</span><strong style="color:#0D2137">${esc(f.company)}</strong>`:""}
          <span style="color:#6B7280">Fecha:</span><strong style="color:#0D2137">${esc(new Date(f.created_at).toLocaleString("es-CO"))}</strong>
          <span style="color:#6B7280">Generado por:</span><strong style="color:#0D2137">${esc(f.user)}</strong>
          <span style="color:#6B7280">Colecciones:</span><strong style="color:#0D2137">${v}</strong>
          <span style="color:#6B7280">Registros totales:</span><strong style="color:#E87D1E">${g.toLocaleString("es-CO")}</strong>
          <span style="color:#6B7280">Tamaño archivo:</span><strong style="color:#0D2137">${d} MB</strong>
        </div>
        ${C}
      </div>
      <p class="text-sm text-center" style="color:#374151">¿Deseas continuar con el proceso de restauración masiva?</p>
    </div>`,[{label:"Cancelar",class:"btn-outline",action:()=>closeModal()},{label:"Restaurar",class:"btn-danger",action:()=>Ye(n)}])}async function Ye(u){if(!Fe){Fe=!0,closeModal(),openModal("Restaurando respaldo...",`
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
    </div>`,[]);try{const l=JSON.stringify(u),n=await fetch(`${pb.baseUrl}/api/gravy/restore`,{method:"POST",headers:pb.headers(),body:l}),f=await n.text();let v={};try{v=f?JSON.parse(f):{}}catch{v={message:f||`Error HTTP ${n.status}`}}if(!n.ok)throw n.status===413?new Error("El respaldo excede el límite de tamaño permitido por el servidor (HTTP 413)."):new Error(v.message||`Error HTTP ${n.status} durante la restauración`);closeModal();const g=`Restauración completada con éxito — ${v.restored||0} registros restaurados, ${v.skipped||0} omitidos`;showToast(g,(v.skipped||0)>0?"warning":"success",6e3)}catch(l){closeModal();const f=l instanceof TypeError&&/fetch|network/i.test(l.message||"")?"Se perdió la conexión con el servidor durante la restauración. Verifica que el servicio en puerto 8090 esté activo y revisa si el respaldo supera la capacidad del equipo.":(l==null?void 0:l.message)||"Error desconocido durante la restauración";showToast(`Error al restaurar: ${f}`,"error",8e3),console.error("[Restore Error]",l)}finally{Fe=!1,oe()}}}function ht(){if(!requireRole("superadmin")){showToast("Solo los usuarios SUPERADMIN pueden realizar esta acción","error");return}openModal("Limpieza de base de datos",`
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
    </div>`,[{label:"Cancelar",class:"btn-outline",action:()=>closeModal()},{label:"Sí, vaciar base de datos",class:"btn-danger",action:()=>{var l;const u=(l=$("#clear-db-confirm-input"))==null?void 0:l.value;if(String(u).trim().toUpperCase()!=="ELIMINAR"){showToast("Confirmación incorrecta","error");return}yt()}}])}async function yt(){closeModal(),showToast("Iniciando limpieza de la base de datos...","info");try{const u=await fetch(`${pb.baseUrl}/api/gravy/clear-data`,{method:"POST",headers:pb.headers()}),l=await u.json();if(!u.ok)throw new Error(l.message||"Error desconocido durante la limpieza");showToast(`Base de datos limpiada con éxito: ${l.cleared||0} registros eliminados`,"success",6e3)}catch(u){showToast(`Error al limpiar la base de datos: ${u.message}`,"error",6e3),console.error("[Clear Database Error]",u)}finally{oe()}}async function _t(){var s,t,e;const u=requireRole("superadmin");if(!(requireRole("admin")||u)){showToast("Solo los usuarios administradores pueden realizar esta acción","error");return}let n=[];try{n=await pb.listAll("transaction_types",{sort:"code,name"})}catch(p){console.warn("[Clear Period] Error fetching txTypes:",p)}const f=new Date,v=f.getFullYear(),g=String(f.getMonth()+1).padStart(2,"0"),d=new Date(v,f.getMonth()+1,0).getDate(),o=`${v}-${g}-01`,C=`${v}-${g}-${String(d).padStart(2,"0")}`,y=n.map(p=>`<option value="${p.id}" ${p.code==="NM"?"selected":""}>[${p.code}] ${p.name||p.code}</option>`).join("");openModal('<i class="fas fa-calendar-xmark mr-2" style="color:#F59E0B"></i>Limpieza y eliminación por período',`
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
            <input type="date" id="clear-period-start" class="form-input" value="${o}" style="border: 1px solid #D1D5DB; border-radius: 8px; padding: 8px; width: 100%;">
          </div>
          <div class="form-group">
            <label class="form-label font-bold text-xs" style="color:#374151">Fecha Final</label>
            <input type="date" id="clear-period-end" class="form-input" value="${C}" style="border: 1px solid #D1D5DB; border-radius: 8px; padding: 8px; width: 100%;">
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
            ${y}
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
    </div>`,[{label:"Cancelar",class:"btn-outline",action:()=>closeModal()},{label:"Borrar por período",class:"btn-warning",action:()=>{var a,w,E,D,k,B,L,P,z,N,I,S;const p=(a=$("#clear-period-confirm-input"))==null?void 0:a.value;if(String(p).trim().toUpperCase()!=="REINICIAR"){showToast("Confirmación incorrecta","error");return}const m=(w=$("#clear-period-start"))==null?void 0:w.value,x=(E=$("#clear-period-end"))==null?void 0:E.value;if(!m||!x){showToast("Fechas requeridas","error");return}const _=(D=$("#chk-clear-tx"))==null?void 0:D.checked,F=(k=$('input[name="cp-txtype-mode"]:checked'))==null?void 0:k.value;let h=[];if(_&&F==="specific"){const R=$("#cp-txtype-select");if(R&&(h=Array.from(R.selectedOptions).map(M=>M.value)),h.length===0){showToast('Selecciona al menos un tipo de transacción o elige "Todos los tipos"',"warning");return}}const r={transactions:_,tx_type_ids:h,reset_payroll:(B=$("#chk-cp-reset-payroll"))==null?void 0:B.checked,clear_payroll_lines:(L=$("#chk-cp-clear-payroll-lines"))==null?void 0:L.checked,invoices:(P=$("#chk-clear-invoices"))==null?void 0:P.checked,purchase_invoices:(z=$("#chk-clear-pinvoices"))==null?void 0:z.checked,inventory_movements:(N=$("#chk-clear-invmovements"))==null?void 0:N.checked,bank_movements:(I=$("#chk-clear-bank"))==null?void 0:I.checked,payroll:(S=$("#chk-clear-payroll"))==null?void 0:S.checked};if(!(r.transactions||r.invoices||r.purchase_invoices||r.inventory_movements||r.bank_movements||r.payroll||r.reset_payroll)){showToast("Debes seleccionar al menos un componente a limpiar","error");return}wt(m,x,r)}}]);const b=$('input[name="cp-txtype-mode"][value="all"]'),c=$('input[name="cp-txtype-mode"][value="specific"]'),i=$("#cp-txtype-select-wrap");b==null||b.addEventListener("change",()=>i==null?void 0:i.classList.add("hidden")),c==null||c.addEventListener("change",()=>i==null?void 0:i.classList.remove("hidden")),(s=$("#btn-cp-preset-this-month"))==null||s.addEventListener("click",()=>{const p=new Date,m=p.getFullYear(),x=String(p.getMonth()+1).padStart(2,"0"),_=new Date(m,p.getMonth()+1,0).getDate();$("#clear-period-start").value=`${m}-${x}-01`,$("#clear-period-end").value=`${m}-${x}-${String(_).padStart(2,"0")}`}),(t=$("#btn-cp-preset-last-month"))==null||t.addEventListener("click",()=>{const p=new Date;p.setMonth(p.getMonth()-1);const m=p.getFullYear(),x=String(p.getMonth()+1).padStart(2,"0"),_=new Date(m,p.getMonth()+1,0).getDate();$("#clear-period-start").value=`${m}-${x}-01`,$("#clear-period-end").value=`${m}-${x}-${String(_).padStart(2,"0")}`}),(e=$("#btn-cp-preset-this-year"))==null||e.addEventListener("click",()=>{const p=new Date().getFullYear();$("#clear-period-start").value=`${p}-01-01`,$("#clear-period-end").value=`${p}-12-31`})}async function wt(u,l,n){closeModal(),showToast(`Iniciando limpieza desde ${u} hasta ${l}...`,"info");try{const f=await fetch(`${pb.baseUrl}/api/gravy/clear-period`,{method:"POST",headers:pb.headers(),body:JSON.stringify({startDate:u,endDate:l,selections:n})}),v=await f.json();if(!f.ok)throw new Error(v.message||"Error desconocido durante la limpieza");showToast(`Limpieza completada: ${v.cleared||0} registros eliminados.`,"success",6e3)}catch(f){showToast(`Error al limpiar el período: ${f.message}`,"error",6e3),console.error("[Clear Period Error]",f)}finally{oe()}}function Ct(u,l){if(!u)return"";const n=new Date(`${u}T00:00:00`);if(isNaN(n.getTime()))return"";n.setDate(n.getDate()+Number(l||0));const f=n.getFullYear(),v=String(n.getMonth()+1).padStart(2,"0"),g=String(n.getDate()).padStart(2,"0");return`${f}-${v}-${g}`}function Je(){ue({filename:"plantilla_carga_transacciones",sheetName:"Plantilla de Transacciones",headers:["grupo","fecha","descripcion","tercero","plazo_dias","cuenta","debito","credito","tercero_linea","descripcion_linea","doc_cruce","fecha_doc_cruce","fecha_vencimiento","sucursal"],rows:[{grupo:"RC-00000001",fecha:"2026-05-01",descripcion:"Registro recaudo factura FV-1001",tercero:"900123456",plazo_dias:0,cuenta:"11100501",debito:15e5,credito:0,tercero_linea:"900123456",descripcion_linea:"Ingreso a banco recaudo",doc_cruce:"FV-1001",fecha_doc_cruce:"2026-01-15",fecha_vencimiento:"2026-02-14",sucursal:"SUC01"},{grupo:"RC-00000001",fecha:"2026-05-01",descripcion:"Registro recaudo factura FV-1001",tercero:"900123456",plazo_dias:0,cuenta:"13050501",debito:0,credito:15e5,tercero_linea:"900123456",descripcion_linea:"Cruce cartera cliente",doc_cruce:"FV-1001",fecha_doc_cruce:"2026-01-15",fecha_vencimiento:"2026-02-14",sucursal:"SUC01"},{grupo:"CE-00000002",fecha:"2026-05-02",descripcion:"Pago proveedor factura FC-888",tercero:"901234567",plazo_dias:30,cuenta:"22050101",debito:45e4,credito:0,tercero_linea:"901234567",descripcion_linea:"Cruce CxP proveedor",doc_cruce:"FC-888",fecha_doc_cruce:"2026-03-01",fecha_vencimiento:"2026-03-31",sucursal:""},{grupo:"CE-00000002",fecha:"2026-05-02",descripcion:"Pago proveedor factura FC-888",tercero:"901234567",plazo_dias:30,cuenta:"11100501",debito:0,credito:45e4,tercero_linea:"901234567",descripcion_linea:"Salida de banco por pago",doc_cruce:"FC-888",fecha_doc_cruce:"2026-03-01",fecha_vencimiento:"2026-03-31",sucursal:""}],indications:[["grupo","SÍ","Texto Alfanumérico","Identificador único del comprobante. Permite agrupar múltiples líneas en una sola transacción contable. Debe iniciar con el prefijo o código del Tipo de Transacción configurado (ej. Modo Continuo: RC-00000001, CE-00000002; Modo Mensual: FC-202601-000001, CC-202601-000002, o simplemente el número secuencial si inicia con el prefijo).","RC-00000001"],["fecha","SÍ","Fecha (YYYY-MM-DD)","Fecha del comprobante contable. El período debe estar abierto en el sistema.","2026-05-01"],["descripcion","SÍ","Texto Libre","Concepto general o encabezado del comprobante contable.","Registro de recaudo cliente"],["cuenta","SÍ","Código PUC Auxiliar","Código numérico de la cuenta contable auxiliar (debe ser cuenta de movimiento, no de mayor).","11100501"],["debito","SÍ (Débito o Crédito)","Número Positivo","Valor del movimiento en el débito. Una misma línea no puede tener valor en Débito y Crédito simultáneamente.","1500000"],["credito","SÍ (Débito o Crédito)","Número Positivo","Valor del movimiento en el crédito. Una misma línea no puede tener valor en Débito y Crédito simultáneamente.","0"],["tercero","NO / CONDICIONAL","NIT / Documento","Documento del tercero del encabezado. Si la cuenta requiere tercero, debe especificarse en el encabezado o en tercero_linea.","900123456"],["tercero_linea","NO","NIT / Documento","Documento del tercero específico de la línea contable. Sobrescribe al tercero del encabezado.","900123456"],["descripcion_linea","NO","Texto Libre","Detalle o leyenda específica de la línea contable. Si se omite, toma la descripción general.","Ingreso por recaudo de cartera"],["doc_cruce","NO","Texto Alfanumérico","Número de factura o documento de referencia para cruce de cartera (CxC / CxP).","FV-1001"],["fecha_doc_cruce","NO","Fecha (YYYY-MM-DD)","Fecha original de emisión de la factura o documento de cruce. Permite que los reportes y envejecimiento de cartera calculen la antigüedad exacta desde la fecha de origen del saldo.","2026-01-15"],["fecha_vencimiento","NO","Fecha (YYYY-MM-DD)","Fecha exacta de vencimiento de la cartera o documento de cruce. Si se omite pero se diligencia fecha_doc_cruce y plazo_dias, se calcula automáticamente.","2026-02-14"],["sucursal","NO","Código Sucursal","Código de la sucursal asignada al comprobante. Si se deja en blanco, utiliza la sucursal seleccionada en el modal.","SUC01"]]})}async function Ke(){var _,F,h,r,A;if(!can("canWrite"))return showToast("No tienes permisos para importar transacciones","error");let u=[];try{u=await pb.listAll("branches",{filter:"active=true",ignoreBranch:!0})}catch{}const l=pb.currentUser;let n=u;(_=l==null?void 0:l.allowed_branches)!=null&&_.length&&(n=u.filter(a=>l.allowed_branches.includes(a.id)));const f=localStorage.getItem("active_branch_id")||"TODAS",v=f!=="TODAS"?f:(l==null?void 0:l.default_branch_id)||((F=n[0])==null?void 0:F.id)||"",g=n.map(a=>`<option value="${esc(a.id)}" ${a.id===v?"selected":""}>${esc(a.code)} - ${esc(a.name)}</option>`).join(""),d=n.length?`<div class="rounded-xl p-3 mb-3 flex items-center gap-3" style="background:#F5F3FF;border:1px solid #DDD6FE">
        <i class="fas fa-building-user" style="color:#7C3AED;font-size:1.1rem"></i>
        <div style="flex:1">
          <label class="text-xs font-semibold block mb-1" style="color:#5B21B6;text-transform:uppercase;letter-spacing:.05em">Sucursal destino</label>
          <select id="mass-tx-branch" class="form-input" style="font-size:13px;padding:5px 10px">
            ${g}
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
     <button class="btn btn-primary hidden" id="btn-mass-tx-run"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,!0);let o=[],C=null;const y=$("#mass-tx-drop-zone"),b=$("#mass-tx-file-input"),c=$("#btn-mass-tx-run"),i=$("#btn-mass-tx-clear"),s=$("#mass-tx-sheet-wrap"),t=$("#mass-tx-sheet-select"),e=()=>{var a;return((a=$("#mass-tx-branch"))==null?void 0:a.value)||v||null},p=()=>{var B,L;o=[],C=null,s==null||s.classList.add("hidden"),t&&(t.innerHTML=""),(B=$("#mass-tx-preview"))==null||B.classList.add("hidden"),(L=$("#mass-tx-progress-wrap"))==null||L.classList.add("hidden");const a=$("#mass-tx-result-panel");a&&(a.classList.add("hidden"),a.innerHTML=""),c==null||c.classList.add("hidden");const w=$("#mass-tx-preview-body");w&&(w.innerHTML="");const E=$("#mass-tx-summary");E&&(E.innerHTML="");const D=$("#mass-tx-filter-bar");D&&(D.innerHTML="");const k=$("#mass-tx-pagination-wrap");k&&(k.classList.add("hidden"),k.innerHTML=""),b&&(b.value="")},m=()=>{y&&(y.style.borderColor="#D1D5DB",y.style.background="#FAFAFA")};y==null||y.addEventListener("click",()=>b==null?void 0:b.click()),y==null||y.addEventListener("dragover",a=>{a.preventDefault(),y&&(y.style.borderColor="#7C3AED",y.style.background="#F5F3FF")}),y==null||y.addEventListener("dragleave",()=>m()),y==null||y.addEventListener("drop",a=>{var E,D;a.preventDefault(),m();const w=(D=(E=a.dataTransfer)==null?void 0:E.files)==null?void 0:D[0];w&&x(w)}),(h=$("#mass-tx-branch"))==null||h.addEventListener("change",()=>{o.length&&_e(o)}),t==null||t.addEventListener("change",async()=>{if(!C||!t.value)return;showToast(`Cargando hoja "${t.value}"...`,"info",2e3);const a=de(C,t.value);o=await Le(a.rows,e(),n),_e(o)}),b==null||b.addEventListener("change",()=>{var w;const a=(w=b.files)==null?void 0:w[0];a&&x(a)}),(r=$("#btn-mass-assets-modal-tpl"))==null||r.addEventListener("click",le),(A=$("#btn-mass-assets-modal-tpl"))==null||A.addEventListener("click",le),i==null||i.addEventListener("click",p),c==null||c.addEventListener("click",()=>Qe(o));async function x(a){if(a.size>8*1024*1024)return showToast("El archivo supera el límite de 8 MB","error");const w=String(a.name.split(".").pop()||"").toLowerCase();let E=[];try{if(w==="csv")s==null||s.classList.add("hidden"),E=me(await a.text());else if(w==="xlsx"||w==="xls"){const D=await a.arrayBuffer();C=D;const k=de(D);E=k.rows,k.sheets&&k.sheets.length>1?t&&s&&(t.innerHTML=k.sheets.map(B=>`<option value="${esc(B)}" ${B===k.activeSheet?"selected":""}>${esc(B)}</option>`).join(""),s.classList.remove("hidden")):s==null||s.classList.add("hidden")}else return showToast("Formato no soportado. Usa CSV, XLSX o XLS.","error")}catch(D){return showToast(`Error al leer el archivo: ${D.message}`,"error")}if(!E.length)return showToast("El archivo o la hoja seleccionada no contiene datos","warning");E.length>100&&showToast(`Procesando ${E.length} filas, por favor espera...`,"info",3e3),o=await Le(E,e(),n),_e(o)}}function ke(u){return String(u||"").replace(/\s*\(.*?\)/g,"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"_").trim()}function me(u){const l=String(u||"").replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`).filter(v=>v.trim());if(!l.length)return[];const n=v=>{const g=[];let d="",o=!1;for(let C=0;C<v.length;C++){const y=v[C];if(y==='"'){o&&v[C+1]==='"'?(d+='"',C++):o=!o;continue}if(y===","&&!o){g.push(d.trim()),d="";continue}d+=y}return g.push(d.trim()),g},f=n(l[0]).map(ke);return l.slice(1).map(v=>{const g=n(v),d={};return f.forEach((o,C)=>{d[o]=String(g[C]??"").trim()}),d})}function de(u,l=null){const n=window.XLSX.read(u,{type:"array",cellDates:!0}),f=n.SheetNames||[];let v=l;if(!v||!n.Sheets[v]){const y=["datos","terceros","productos","cuentas","unidades","movimientos","inventario","plantilla","hoja1","sheet1"];for(const b of y){const c=f.find(i=>i.toLowerCase().includes(b)&&!i.toLowerCase().includes("indicacion")&&!i.toLowerCase().includes("instruccion"));if(c&&n.Sheets[c]&&window.XLSX.utils.sheet_to_json(n.Sheets[c],{defval:""}).length>0){v=c;break}}if(!v)for(const b of f){if(b.toLowerCase().includes("indicacion")||b.toLowerCase().includes("instruccion")||b.toLowerCase().includes("guia"))continue;const c=n.Sheets[b];if(!c)continue;if(window.XLSX.utils.sheet_to_json(c,{defval:""}).length>0){v=b;break}}v||(v=f.find(b=>!b.toLowerCase().includes("indicacion"))||f[0]||"")}const g=v?n.Sheets[v]:n.Sheets[f[0]],d=g?window.XLSX.utils.sheet_to_json(g,{defval:""}):[],o=y=>{if(y instanceof Date){if(isNaN(y.getTime()))return"";const b=y.getFullYear(),c=String(y.getMonth()+1).padStart(2,"0"),i=String(y.getDate()).padStart(2,"0");return`${b}-${c}-${i}`}return String(y??"").trim()},C=d.map(y=>{const b={};return Object.entries(y).forEach(([c,i])=>{b[ke(c)]=o(i)}),b});return{sheets:f,activeSheet:v,rows:C}}function G(u,l){for(const n of l){const f=u[n];if(f!==void 0&&String(f).trim()!=="")return String(f).trim()}return""}function he(u){return String(u||"").replace(/[^0-9a-z]/gi,"").toUpperCase()}function ye(u){if(u==null||u==="")return 0;let l=String(u).trim();if(!l)return 0;l.includes(",")&&l.includes(".")?l=l.replace(/,/g,""):l.includes(",")&&!l.includes(".")&&(l=l.replace(/,/g,".")),l=l.replace(/[^0-9.\-]/g,"");const n=Number(l);return Number.isFinite(n)?n:0}async function Le(u,l=null,n=[]){var r,A;const[f,v,g]=await Promise.all([API.getAccounts(!0),API.getTxTypes(),API.getTerceros({})]),d=new Map;n.forEach(a=>{a.code&&d.set(String(a.code).trim().toUpperCase(),a.id),d.set(String(a.id).trim(),a.id)});const o=new Set(f.map(a=>a.parent_code).filter(Boolean)),C=new Set(f.filter(a=>!o.has(a.code)).map(a=>a.id)),y=new Map(f.map(a=>[String(a.code||"").trim(),a])),b=new Map,c=new Map,i=new Map;v.forEach(a=>{const w=String(a.prefix||"").trim().toUpperCase(),E=String(a.code||"").trim().toUpperCase(),D=String(a.id||"").trim();if(w&&b.set(w,a),D&&i.set(D,a),E){const k=c.get(E);(!k||w===E&&String(k.prefix||"").trim().toUpperCase()!==E)&&c.set(E,a)}});const s=a=>{if(!a)return null;const w=String(a).trim().toUpperCase();return b.has(w)?b.get(w):c.has(w)?c.get(w):i.has(String(a).trim())?i.get(String(a).trim()):null},t=new Map;g.forEach(a=>{const w=he(a.doc_number);w&&t.set(w,a)});const e=new Map,p=(a,w,E,D,k)=>{if(!(E==null||E==="")){if(a[w]===void 0||a[w]===null||a[w]===""){a[w]=E;return}if(w==="paymentDays"){if(String(a[w]).trim()==="0"&&String(E).trim()!=="0"){a[w]=E;return}if(String(E).trim()==="0"&&String(a[w]).trim()!=="0")return}a[w]!==E&&a.errors.push(`Fila ${k}: valor inconsistente en ${D} ("${a[w]}" vs "${E}")`)}};for(let a=0;a<u.length;a++){const w=u[a]||{},E=a+2,D=G(w,["grupo","tx_group","comprobante","grupo_tx"]);if(!D)continue;e.has(D)||e.set(D,{group:D,txDate:"",txDesc:"",thirdDoc:"",paymentDays:"",branchCode:"",lines:[],errors:[]});const k=e.get(D);p(k,"txDate",G(w,["fecha","date","tx_date"]),"fecha",E),p(k,"txDesc",G(w,["descripcion","description","detalle"]),"descripcion",E),p(k,"paymentDays",G(w,["plazo_dias","payment_days","dias_pago"]),"plazo_dias",E),p(k,"branchCode",G(w,["sucursal","branch","branch_code","sucursal_codigo"]),"sucursal",E);const B=G(w,["tercero","tercero_doc","nit_tercero","doc_tercero"]);B&&!k.thirdDoc&&(k.thirdDoc=B);const L=G(w,["cuenta","account","codigo_cuenta","account_code"]),P=ye(G(w,["debito","debit"])),z=ye(G(w,["credito","credit"])),I=G(w,["tercero_linea","line_third","tercero_line"])||(B&&B!==k.thirdDoc?B:""),S=G(w,["descripcion_linea","line_description","detalle_linea"]),R=G(w,["doc_cruce","cross_doc_ref","documento_cruce"]),M=G(w,["fecha_doc_cruce","fecha_cruce","fecha_origen","fecha_factura_cruce","cross_doc_date"]),T=G(w,["fecha_vencimiento","due_date","vencimiento","fecha_vencimiento_cruce"]);k.lines.push({rowNo:E,accountCode:L,debit:P,credit:z,lineThirdDoc:I,lineDesc:S,crossDoc:R,crossDocDate:M,lineDueDate:T})}const m=new Map,x=[],_=new Set;for(const a of e.values()){const w=[...a.errors],E=String(a.group||"").trim(),D=E.split(/[-_\s]+/);let k="",B="";if(D.length>1)k=D[0].toUpperCase(),B=D.slice(1).join("-");else{const T=E.match(/^([A-Za-z]+)(\d+)$/);T?(k=T[1].toUpperCase(),B=T[2]):B=E}let L=null;k&&(L=s(k)),!L&&E&&(L=s(E)),a.txDate||w.push("Falta fecha del comprobante"),L||w.push(`Serie / Tipo de transacción no encontrado para: "${k||E}". Asegúrate de que el nombre del grupo inicie con la serie correspondiente (ej: RC-001, CE-102, FC-202601-000001).`),a.txDesc||w.push("Falta descripción del comprobante");let P="";if(L){const T=String(L.prefix||L.code||"TX").toUpperCase(),j=L.numbering_mode==="period",H=E.match(/^(?:([A-Za-z0-9]+)[-_])?(\d{6})[-_](\d+)$/);if(H){const X=H[2],U=parseInt(H[3],10),q=String(U).padStart(6,"0");P=`${T}-${X}-${q}`}else if(j){const U=(a.txDate||new Date().toISOString().slice(0,10)).slice(0,7).replace("-",""),q=E.match(/\d+/g);if(q&&q.length>0){const O=parseInt(q[q.length-1],10),Y=String(O).padStart(6,"0");P=`${T}-${U}-${Y}`}else P=`${T}-${U}-${E}`}else{let X=null;if(D.length>1){const U=B.match(/\d+/g);U&&U.length>0&&(X=parseInt(U[U.length-1],10))}else{const U=E.match(/\d+/);U&&(X=parseInt(U[0],10))}if(X!==null&&!isNaN(X)){const U=String(X).padStart(8,"0");P=`${T}-${U}`}else E.toUpperCase().startsWith(T)?P=E:P=`${T}-${E}`}}else P=E;P&&L&&(_.has(P)?w.push(`Número de comprobante duplicado en el archivo: ${P}`):_.add(P));let z=null;if(a.thirdDoc&&(z=t.get(he(a.thirdDoc)),z||w.push(`Tercero no encontrado (encabezado): ${a.thirdDoc}`)),a.txDate){const T=a.txDate.slice(0,7);if(!m.has(T)){let j=!1;typeof isPeriodClosed=="function"&&(j=await isPeriodClosed(a.txDate)),m.set(T,j)}m.get(T)&&w.push(`El período ${T} no está habilitado o está cerrado`)}const N=[];for(const T of a.lines){const j=y.get(String(T.accountCode||"").trim());if(!T.accountCode){w.push(`Fila ${T.rowNo}: falta cuenta`);continue}if(!j){w.push(`Fila ${T.rowNo}: cuenta no encontrada (${T.accountCode})`);continue}C.has(j.id)||w.push(`Fila ${T.rowNo}: la cuenta ${j.code} es de mayor; usa una cuenta auxiliar`);const H=Number(T.debit||0)>0,X=Number(T.credit||0)>0;H&&X&&w.push(`Fila ${T.rowNo}: no puede tener débito y crédito al mismo tiempo`),!H&&!X&&w.push(`Fila ${T.rowNo}: debes registrar débito o crédito`);let U=null;T.lineThirdDoc&&(U=t.get(he(T.lineThirdDoc)),U||w.push(`Fila ${T.rowNo}: tercero de línea no encontrado (${T.lineThirdDoc})`)),j.requires_third_party&&!(U!=null&&U.id||z!=null&&z.id)&&w.push(`Fila ${T.rowNo}: la cuenta ${j.code} requiere tercero`),T.crossDocDate&&!/^\d{4}-\d{2}-\d{2}$/.test(T.crossDocDate)&&w.push(`Fila ${T.rowNo}: fecha_doc_cruce inválida ("${T.crossDocDate}"). Formato esperado: YYYY-MM-DD`),T.lineDueDate&&!/^\d{4}-\d{2}-\d{2}$/.test(T.lineDueDate)&&w.push(`Fila ${T.rowNo}: fecha_vencimiento inválida ("${T.lineDueDate}"). Formato esperado: YYYY-MM-DD`);let q=T.lineDueDate||"";!q&&T.crossDocDate&&a.paymentDays&&(q=Ct(T.crossDocDate,Number(a.paymentDays||0))),N.push({rowNo:T.rowNo,account_id:j.id,debit:Number(T.debit||0),credit:Number(T.credit||0),third_party_id:(U==null?void 0:U.id)||(z==null?void 0:z.id)||null,description:T.lineDesc||a.txDesc,cross_doc_ref:T.crossDoc||"",cross_doc_date:T.crossDocDate||"",due_date:q||""})}const I=N.reduce((T,j)=>(T.debit+=Number(j.debit||0),T.credit+=Number(j.credit||0),T),{debit:0,credit:0});N.length<2&&w.push("Se requieren al menos 2 líneas contables válidas"),(Math.abs(I.debit-I.credit)>1e-4||I.debit<=0)&&w.push("Comprobante descuadrado: débito y crédito no coinciden");let S=null;a.branchCode?(S=d.get(String(a.branchCode).trim().toUpperCase())||d.get(String(a.branchCode).trim())||null,S||(w.push(`Sucursal no encontrada en el sistema: "${a.branchCode}". Se usará la sucursal del selector.`),S=l)):S=l;const R=S?((r=n.find(T=>T.id===S))==null?void 0:r.name)||S:"—",M=a.paymentDays!==void 0&&a.paymentDays!==null&&String(a.paymentDays).trim()!=="";x.push({group:a.group,resolvedNumber:P,txDate:a.txDate,txTypeLabel:L?`${L.prefix} - ${L.name}`:"—",branchLabel:R,linesCount:N.length,debit:I.debit,credit:I.credit,mode:"create",existingId:null,existingStatus:null,hasExplicitPaymentDays:M,ok:w.length===0,errors:w,payload:w.length?null:{txData:{tx_type_id:L.id,number:P,date:a.txDate,description:a.txDesc,third_party_id:(z==null?void 0:z.id)||null,user_id:(A=pb.currentUser)==null?void 0:A.id,payment_days:parseInt(a.paymentDays,10)||0,cross_enabled:N.some(T=>!!T.cross_doc_ref),status:"active",branch_id:S||null},lines:N.map((T,j)=>({account_id:T.account_id,third_party_id:T.third_party_id,debit:T.debit,credit:T.credit,description:T.description,line_order:j+1,cross_doc_ref:T.cross_doc_ref,cross_doc_date:T.cross_doc_date||null,due_date:T.due_date||null,branch_id:S||null}))}})}const F=x.map(a=>a.resolvedNumber).filter(Boolean),h=await API.checkExistingTransactionsBulk(F);for(const a of x){const w=a.resolvedNumber?h[a.resolvedNumber]:null;if(w){if(a.mode="update",a.existingId=w.id,a.existingStatus=w.status,String(w.status||"").toLowerCase()==="voided"){a.errors.push(`El comprobante ${a.resolvedNumber} se encuentra ANULADO en el sistema y no puede modificarse`),a.ok=!1,a.payload=null;continue}if(w.date){const E=String(w.date).slice(0,10),D=E.slice(0,7);if(D&&!m.has(D)){let k=!1;typeof isPeriodClosed=="function"&&(k=await isPeriodClosed(E)),m.set(D,k)}if(D&&m.get(D)){a.errors.push(`El comprobante existente ${a.resolvedNumber} pertenece a un período contable cerrado (${D})`),a.ok=!1,a.payload=null;continue}}a.ok&&a.payload&&(a.payload.txData.id=w.id,a.payload.txData.allow_update=!0,a.hasExplicitPaymentDays||delete a.payload.txData.payment_days)}}return x.sort((a,w)=>String(a.group).localeCompare(String(w.group)))}let Ee="all",ge=150;function _e(u,l=!0){var _,F,h;const n=$("#mass-tx-preview"),f=$("#mass-tx-preview-body"),v=$("#mass-tx-summary"),g=$("#btn-mass-tx-run"),d=$("#mass-tx-filter-bar"),o=$("#mass-tx-pagination-wrap");if(!n||!f||!v||!g)return;l&&(Ee="all",ge=150);const C=$("#mass-tx-branch"),y=C&&((_=C.options[C.selectedIndex])==null?void 0:_.text)||"—",b=u.filter(r=>r.ok),c=b.filter(r=>r.mode!=="update"),i=b.filter(r=>r.mode==="update"),s=u.filter(r=>!r.ok),t=u.reduce((r,A)=>r+(A.linesCount||0),0),e=b.some(r=>(r.linesCount||0)>50);if(d){const r=(A,a,w,E,D,k)=>{const L=Ee===A?`background:${E};color:${D};border:1px solid ${k};font-weight:700;box-shadow:0 1px 2px rgba(0,0,0,.05)`:"background:#F9FAFB;color:#6B7280;border:1px solid #E5E7EB;font-weight:500";return`<button type="button" data-tx-filter="${A}" class="px-2.5 py-1 rounded-full text-[11px] transition-all cursor-pointer" style="${L}">
        ${a} <span class="ml-1 font-mono">${w}</span>
      </button>`};d.innerHTML=[r("all","Todos",u.length,"#EEF2FF","#4338CA","#C7D2FE"),r("create","Nuevos (Crear)",c.length,"#EFF6FF","#1D4ED8","#BFDBFE"),r("update","Existentes (Actualizar)",i.length,"#FEF3C7","#B45309","#FDE68A"),s.length?r("error","Con Error",s.length,"#FEF2F2","#B91C1C","#FECACA"):""].join(""),d.querySelectorAll("[data-tx-filter]").forEach(A=>{A.addEventListener("click",()=>{const a=A.getAttribute("data-tx-filter");a&&(Ee=a,ge=150,_e(u,!1))})})}const p=u.filter(r=>Ee==="create"?r.ok&&r.mode!=="update":Ee==="update"?r.ok&&r.mode==="update":Ee==="error"?!r.ok:!0),m=p.slice(0,ge);if(f.innerHTML=m.map(r=>{const A=r.mode==="update",a=r.ok?A?"Existente en BD · Se actualizarán sus líneas contables":"Nuevo comprobante · Listo para crear":r.errors[0]||"Error de validación",w=r.branchLabel||y,E=r.ok&&r.linesCount>50?`<span title="Comprobante con muchas líneas — se procesará con modo atómico" style="margin-left:4px;background:#FEF3C7;color:#92400E;border-radius:4px;padding:1px 5px;font-size:.65rem;font-weight:600">⚡ ${r.linesCount} lín.</span>`:"";let D="";return r.ok?A?D='<span class="badge badge-orange" style="background:#FEF3C7;color:#B45309;border:1px solid #FDE68A"><i class="fas fa-arrows-rotate mr-1"></i>Actualizar</span>':D='<span class="badge badge-blue" style="background:#EFF6FF;color:#1D4ED8;border:1px solid #BFDBFE"><i class="fas fa-plus-circle mr-1"></i>Crear</span>':D='<span class="badge badge-red"><i class="fas fa-circle-xmark mr-1"></i>Error</span>',`
      <tr ${r.ok?A?'style="background:#FFFDF5"':"":'style="background:#FFF7F7"'}>
        <td><strong class="font-mono" style="color:#0D2137">${esc(r.resolvedNumber)}</strong><br><span class="text-gray-400" style="font-size:10px">${esc(r.group)}</span></td>
        <td>${esc(r.txDate||"—")}</td>
        <td>${esc(r.txTypeLabel||"—")}</td>
        <td>${esc(w)}</td>
        <td>${r.linesCount}${E}</td>
        <td>${fmt(r.debit)}</td>
        <td>${fmt(r.credit)}</td>
        <td>${D}</td>
        <td class="text-xs" style="max-width:360px;white-space:normal;color:${r.ok?A?"#92400E":"#374151":"#DC2626"}">${esc(a)}</td>
      </tr>`}).join(""),o)if(p.length>ge){const r=p.length-ge;o.classList.remove("hidden"),o.innerHTML=`
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs" style="background:#F8FAFC;border:1px solid #E2E8F0;color:#475569">
          <span>Mostrando <strong>${m.length}</strong> de <strong>${p.length}</strong> comprobantes en vista previa</span>
          <button type="button" id="btn-mass-tx-show-more" class="font-semibold underline cursor-pointer" style="color:#7C3AED">Mostrar +250</button>
          <button type="button" id="btn-mass-tx-show-all" class="font-semibold underline cursor-pointer" style="color:#059669">Mostrar todos (${r} restantes)</button>
        </div>`,(F=$("#btn-mass-tx-show-more"))==null||F.addEventListener("click",()=>{ge+=250,_e(u,!1)}),(h=$("#btn-mass-tx-show-all"))==null||h.addEventListener("click",()=>{ge=p.length,_e(u,!1)})}else o.classList.add("hidden"),o.innerHTML="";const x=b.length>20||e?`<div class="rounded-lg px-3 py-2 mt-2 text-xs flex items-center gap-2" style="background:#F0FDF4;border:1px solid #BBF7D0;color:#166534">
        <i class="fas fa-bolt" style="color:#059669"></i>
        <span>Modo de <strong>Alto Rendimiento por Macro-Lotes</strong> activo: ${b.length} comprobantes (${t} líneas) se procesarán en bloques transaccionales optimizados.</span>
       </div>`:"";v.innerHTML=`
    <div class="rounded-xl p-3 mt-1" style="background:#F8FAFC;border:1px solid #E2E8F0;color:#334155">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
        <span>Total archivo: <strong>${u.length}</strong> comprobante(s) (${t} líneas)</span>
        <span style="color:#1D4ED8"><i class="fas fa-plus-circle mr-1"></i>Por crear: <strong>${c.length}</strong></span>
        <span style="color:#B45309"><i class="fas fa-arrows-rotate mr-1"></i>Por actualizar: <strong>${i.length}</strong></span>
        ${s.length?`<span style="color:#B91C1C"><i class="fas fa-circle-xmark mr-1"></i>Con error (se omitirán): <strong>${s.length}</strong></span>`:'<span style="color:#166534"><i class="fas fa-circle-check mr-1"></i><strong>Sin errores · Listo para ejecutar</strong></span>'}
      </div>
    </div>
    ${x}`,n.classList.remove("hidden"),b.length?(g.classList.remove("hidden"),g.innerHTML=`<i class="fas fa-bolt mr-1"></i>Ejecutar (${c.length} crear, ${i.length} actualizar)`):g.classList.add("hidden")}async function Qe(u){if(Te||!Array.isArray(u)||!u.length)return;const l=u.filter(s=>s.ok&&s.payload);if(!l.length)return showToast("No hay comprobantes válidos para importar o actualizar","warning");Te=!0;const n=$("#btn-mass-tx-run"),f=$("#mass-tx-progress-wrap"),v=$("#mass-tx-progress-bar"),g=$("#mass-tx-progress-text"),d=$("#mass-tx-result-panel");d&&(d.classList.add("hidden"),d.innerHTML=""),n&&(n.disabled=!0,n.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Procesando lote...'),f==null||f.classList.remove("hidden");let o=0,C=0,y=0;const b=[],c=100,i=Math.ceil(l.length/c);try{for(let s=0;s<i;s++){const t=s*c,e=l.slice(t,t+c),p=Math.round(t/l.length*100);v&&(v.style.width=`${p}%`),g&&(g.textContent=i>1?`Procesando lote ${s+1} de ${i} (comprobantes ${t+1} a ${t+e.length} de ${l.length})...`:`Procesando ${l.length} comprobante(s) en modo atómico...`);const m=e.map(x=>({group:x.resolvedNumber||x.group,txData:{...x.payload.txData,allow_update:!0},lines:x.payload.lines}));try{const x=await API.bulkUpsertTransactionsBatch(m);o+=Number(x.created||0),C+=Number(x.updated||0),y+=Number(x.failed||0),Array.isArray(x.errors)&&x.errors.length&&b.push(...x.errors)}catch(x){y+=e.length,b.push(`Lote ${s+1}: ${(x==null?void 0:x.message)||String(x)}`)}}if(v&&(v.style.width="100%"),g&&(g.textContent=`Proceso finalizado: ${o} creados, ${C} actualizados${y?`, ${y} con error`:""}`),d){const s=y>0,t=s?"#FFFBEB":"#F0FDF4",e=s?"#FDE68A":"#BBF7D0",p=s?"#92400E":"#166534",m=s?"fa-triangle-exclamation text-amber-600":"fa-circle-check text-emerald-600",x=b.length?`<div class="mt-3 rounded-lg p-2.5 text-xs font-mono overflow-y-auto" style="max-height:160px;background:#FEF2F2;border:1px solid #FECACA;color:#991B1B">
            <p class="font-sans font-semibold mb-1" style="color:#7F1D1D">Detalle de errores (${b.length}):</p>
            <ul class="space-y-1 list-disc pl-4">
              ${b.map(_=>`<li>${esc(_)}</li>`).join("")}
            </ul>
           </div>`:"";d.innerHTML=`
        <div class="rounded-xl p-4 transition-all" style="background:${t};border:1px solid ${e}">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-2.5">
              <i class="fas ${m} text-lg"></i>
              <div>
                <h4 class="text-sm font-bold" style="color:${p}">Resultado de la Carga Masiva</h4>
                <p class="text-xs" style="color:#4B5563">Se procesaron <strong>${l.length}</strong> comprobantes válidos del archivo.</p>
              </div>
            </div>
            <div class="flex items-center gap-2 text-xs font-semibold">
              <span class="px-2.5 py-1 rounded-lg" style="background:#EFF6FF;color:#1D4ED8;border:1px solid #BFDBFE">Creados: ${o}</span>
              <span class="px-2.5 py-1 rounded-lg" style="background:#FEF3C7;color:#B45309;border:1px solid #FDE68A">Actualizados: ${C}</span>
              ${y?`<span class="px-2.5 py-1 rounded-lg" style="background:#FEF2F2;color:#B91C1C;border:1px solid #FECACA">Con Error: ${y}</span>`:""}
            </div>
          </div>
          ${x}
        </div>`,d.classList.remove("hidden")}await API.logAudit("IMPORT","transactions","bulk",`Carga masiva: ${o} creadas, ${C} actualizadas, ${y} con error de ${l.length} comprobantes válidos`),b.length&&console.warn("[CargaMasivaTx] Errores:",b),showToast(`Carga masiva finalizada: ${o} creados, ${C} actualizados${y?`, ${y} con error`:""}`,y?"warning":"success",6e3),oe()}finally{Te=!1,n&&(n.disabled=!1,n.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar carga')}}function We(){ue({filename:"plantilla_carga_terceros",sheetName:"Plantilla de Terceros",headers:["doc_type","doc_number","person_type","type","razon_social","nombres","apellidos","commercial_name","email","email2","phone","phone2","contact_name","contact_phone","advisor","address","country","dept_code","city_code","tax_regime","credit_limit","max_invoices","payment_days","active","ciiu","gc","ar","ei","rf","prf","pi","piv","responsabilidades","is_retention_agent","bank_name","bank_account","bank_account_type","payment_method","notes"],rows:[{doc_type:"31",doc_number:"900123456",person_type:"JURIDICA",type:"CLIENTE",razon_social:"CERAMICAS CONSTRUHOGAR SAS",nombres:"",apellidos:"",commercial_name:"CONSTRUHOGAR",email:"construhogar@correo.com",email2:"facturas@construhogar.com",phone:"6076330000",phone2:"3001234567",contact_name:"CARLOS ORTIZ",contact_phone:"3001234567",advisor:"JULIAN PEREZ",address:"CR 8 73-25",country:"CO",dept_code:"68",city_code:"68001",tax_regime:"COMUN",credit_limit:5e6,max_invoices:3,payment_days:30,active:"Si",ciiu:"4752",gc:"No",ar:"No",ei:"No",rf:"NO",prf:0,pi:0,piv:0,responsabilidades:"05;13;15;48;52",is_retention_agent:"Si",bank_name:"BANCO BOGOTA",bank_account:"123456789",bank_account_type:"Ahorros",payment_method:"30",notes:"Cliente corporativo"},{doc_type:"13",doc_number:"1234567890",person_type:"NATURAL",type:"PROVEEDOR",razon_social:"",nombres:"JUAN CARLOS",apellidos:"PEREZ GOMEZ",commercial_name:"",email:"juan.perez@correo.com",email2:"",phone:"3109876543",phone2:"",contact_name:"",contact_phone:"",advisor:"",address:"CL 45 12-30",country:"CO",dept_code:"05",city_code:"05001",tax_regime:"NO_RESP",credit_limit:0,max_invoices:1,payment_days:0,active:"Si",ciiu:"4711",gc:"No",ar:"No",ei:"No",rf:"NO",prf:0,pi:0,piv:0,responsabilidades:"49",is_retention_agent:"No",bank_name:"",bank_account:"",bank_account_type:"Ahorros",payment_method:"10",notes:"Proveedor insumos locales"}],indications:[["doc_type","SÍ","Código Tipo Doc DIAN o Sigla",`Tipo de documento fiscal de identificación. Se admiten códigos DIAN o siglas:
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
05: Renta Ordinario | 07: Retefuente | 09: ReteIVA | 13: Gran Contribuyente | 14: Informante Exógena | 15: Autorretenedor | 23: Agente Retención IVA | 47: Régimen Simple | 48: Responsable IVA | 49: No Responsable IVA | 52: Facturador Electrónico`,"05;13;15;48;52"],["dept_code","NO","Código DANE Dpto (2 dígitos)","Código DANE del Departamento colombiano (Ej: 11 Bogotá, 05 Antioquia, 68 Santander, 76 Valle).","68"],["city_code","NO","Código DANE Municipio (5 dígitos)","Código DANE del Municipio colombiano (Ej: 11001 Bogotá, 05001 Medellín, 68001 Bucaramanga).","68001"],["advisor","NO","Nombre o Doc del Asesor","Asesor comercial asignado (empleado). Puede ser el nombre completo o número de documento del empleado.","JULIAN PEREZ"],["email","NO","Correo Electrónico","Correo electrónico principal para facturación electrónica y notificaciones.","contacto@empresa.com"],["email2","NO","Correo Electrónico 2","Correo alternativo o secundario.","facturas@empresa.com"],["phone","NO","Teléfono / Celular","Teléfono principal de contacto.","6076330000"],["phone2","NO","Teléfono 2","Teléfono o celular secundario.","3001234567"],["address","NO","Dirección","Dirección física del domicilio fiscal.","CR 8 73-25"],["ciiu","NO","Código Numérico (4 dígitos)","Código de actividad económica principal CIIU según RUT.","4752"],["credit_limit","NO","Número Positivo","Cupo límite de crédito comercial en pesos COP.","5000000"],["payment_days","NO","Número de Días","Plazo de crédito comercial en días por defecto.","30"],["max_invoices","NO","Número Entero","Número máximo de facturas abiertas en mora/crédito permitidas.","3"],["bank_name","NO","Texto","Nombre de la entidad bancaria del tercero o empleado (ej: Bancolombia).","Bancolombia"],["bank_account","NO","Texto / Numérico","Número de cuenta bancaria.","123456789"],["bank_account_type","NO","Texto (Ahorros / Corriente)","Tipo de cuenta bancaria: Ahorros o Corriente.","Ahorros"],["payment_method","NO","Código DIAN (30, 47, 10, 42)","Método de pago: 30 (Transf. ACH), 47 (Transf. Mismo Banco), 10 (Efectivo), 42 (Consignación).","30"],["active","NO","Texto (Si / No)","Estado del tercero: Si o No (por defecto Si).","Si"]]})}async function Ze(){var C,y;if(!can("canWrite"))return showToast("No tienes permisos para importar terceros","error");openModal('<i class="fas fa-users mr-2" style="color:#1D4ED8"></i>Carga masiva de terceros',`
    <div class="mb-2">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>CSV</strong> o <strong>Excel (.xlsx/.xls)</strong> con los terceros a registrar.
        Si el documento ya existe, el tercero será <strong>actualizado</strong>; si no existe, será <strong>creado con su Sede Principal</strong>.
      </p>
      <div class="rounded-xl p-3 mb-3" style="background:#EFF6FF;border:1px solid #BFDBFE;max-height:220px;overflow-y:auto">
        <p class="text-xs font-semibold mb-1" style="color:#1D4ED8;text-transform:uppercase;letter-spacing:.05em">Columnas requeridas</p>
        <div class="flex flex-wrap gap-2 mb-2">
          ${["doc_type","doc_number","person_type","type"].map(b=>`<code class="text-xs px-2 py-0.5 rounded font-mono" style="background:#DBEAFE;color:#1E40AF">${b}</code>`).join("")}
        </div>
        <p class="text-xs font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Columnas opcionales</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${["razon_social","nombres","apellidos","commercial_name","email","email2","phone","phone2","contact_name","contact_phone","advisor","address","country","dept_code","city_code","tax_regime","credit_limit","max_invoices","payment_days","active","ciiu","gc","ar","ei","rf","prf","pi","piv","responsabilidades","is_retention_agent","bank_name","bank_account","bank_account_type","payment_method","notes"].map(b=>`<code class="text-[10px] px-1.5 py-0.5 rounded font-mono" style="background:#F3F4F6;color:#4B5563">${b}</code>`).join("")}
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
     <button class="btn btn-primary hidden" id="btn-mass-tp-run"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,!0);let u=[];const l=$("#mass-tp-drop-zone"),n=$("#mass-tp-file-input"),f=$("#btn-mass-tp-run"),v=$("#btn-mass-tp-clear"),g=()=>{var i;u=[],(i=$("#mass-tp-preview"))==null||i.classList.add("hidden"),f==null||f.classList.add("hidden");const b=$("#mass-tp-preview-body");b&&(b.innerHTML="");const c=$("#mass-tp-summary");c&&(c.innerHTML=""),n&&(n.value="")},d=()=>{l&&(l.style.borderColor="#D1D5DB",l.style.background="#FAFAFA")};l==null||l.addEventListener("click",()=>n==null?void 0:n.click()),l==null||l.addEventListener("dragover",b=>{b.preventDefault(),l&&(l.style.borderColor="#1D4ED8",l.style.background="#EFF6FF")}),l==null||l.addEventListener("dragleave",()=>d()),l==null||l.addEventListener("drop",b=>{var i,s;b.preventDefault(),d();const c=(s=(i=b.dataTransfer)==null?void 0:i.files)==null?void 0:s[0];c&&o(c)}),n==null||n.addEventListener("change",()=>{var c;const b=(c=n.files)==null?void 0:c[0];b&&o(b)}),(C=$("#btn-mass-assets-modal-tpl"))==null||C.addEventListener("click",le),(y=$("#btn-mass-assets-modal-tpl"))==null||y.addEventListener("click",le),v==null||v.addEventListener("click",g),f==null||f.addEventListener("click",()=>at(u));async function o(b){if(b.size>8*1024*1024)return showToast("El archivo supera el límite de 8 MB","error");const c=String(b.name.split(".").pop()||"").toLowerCase();let i=[];try{if(c==="csv")i=me(await b.text());else if(c==="xlsx"||c==="xls"){const s=de(await b.arrayBuffer());i=Array.isArray(s)?s:(s==null?void 0:s.rows)||[]}else return showToast("Formato no soportado. Usa CSV, XLSX o XLS.","error")}catch(s){return showToast(`Error al leer el archivo: ${s.message}`,"error")}if(!i.length)return showToast("El archivo no contiene datos","warning");u=et(i),tt(u)}}function et(u){const l=new Set(["11","12","13","21","22","31","41","42","47","48","50","91","NIT","NITPE","CC","CE","TI","PAS","RC","PEP","PPT","DIE","TE","NUIP","EXT","NIT EXT"]),n=new Set(["NATURAL","JURIDICA"]),f=new Set(["CLIENTE","PROVEEDOR","EMPLEADO","PROPIETARIO","OTRO"]);return u.map((v,g)=>{const d=g+2,o=(...ae)=>{for(const re of ae){const ce=v[ke(re)];if(ce!==void 0&&String(ce).trim()!=="")return String(ce).trim()}return""},C=(ae,re=!1)=>ae?!/^(no|0|false|inactivo|inactiva)$/i.test(ae):re,y=ae=>ae.replace(/^[/\s]+|[/\s]+$/g,"").trim();let b=o("doc_type","tipo_doc","tipo_documento").toUpperCase(),c=b;window.normalizeDocType&&(c=window.normalizeDocType(c));const i=o("doc_number","numero_doc","nit","documento","doc").replace(/[^0-9a-zA-Z]/g,""),s=o("person_type","tipo_persona","persona").toUpperCase()||"NATURAL";let t=o("type","tipo","rol").toUpperCase()||"CLIENTE";(t==="ACREEDOR"||t==="TRANSPORTISTA")&&(t="PROVEEDOR"),t==="VENDEDOR"&&(t="EMPLEADO");let e=y(o("razon_social","business_name","razon").toUpperCase()),p=y(o("nombres","first_name","nombre").toUpperCase()),m=y(o("apellidos","last_name","apellido").toUpperCase()),x=y(o("commercial_name","nombre_comercial","marca").toUpperCase());const _=s==="NATURAL";if(_&&(!p||!m)){const ae=x||e;if(ae){const re=ae.split(/\s+/).filter(Boolean);if(!p&&re.length>1){const ce=Math.ceil(re.length/2);p=re.slice(0,ce).join(" "),m||(m=re.slice(ce).join(" "))}else p||(p=ae)}}const F=_?[p,m].filter(Boolean).join(" "):e||x,h=o("email","correo").trim(),r=o("email2","correo2").trim(),A=o("phone","telefono","tel").trim(),a=o("phone2","telefono2","celular2").trim(),w=o("contact_name","contacto","nombre_contacto").trim(),E=o("contact_phone","telefono_contacto","tel_contacto").trim(),D=o("advisor","asesor","vendedor").trim(),k=o("address","direccion").toUpperCase().trim();let B=o("dept_code","cod_dept","departamento_cod").replace(/[^0-9]/g,""),L=o("city_code","cod_mun","municipio_cod","ciudad_cod").replace(/[^0-9]/g,"");const P=B?B.padStart(2,"0"):"",z=L?L.padStart(5,"0"):"",N=o("country","pais").toUpperCase()||"CO",I=o("tax_regime","regimen","tax").toUpperCase();let S="";I==="RESP_IVA"||I==="COMUN"||I==="RESPONSABLE"||I==="RESPONSABLE_IVA"||I==="48"||I==="O-48"?S="COMUN":I==="SIMPLE"||I==="SIMPLIFICADO"||I==="REGIMEN_SIMPLE"||I==="47"||I==="O-47"?S="SIMPLIFICADO":I==="NO_RESP"||I==="NO_RESPONSABLE"||I==="NO_RESPONSABLE_IVA"||I==="R-99-PN"||I==="49"||I==="53"?S="NO_RESP":(I==="GRAN_CONTR"||I==="GRAN_CONTRIBUYENTE"||I==="13"||I==="O-13")&&(S="GRAN_CONTR");const R=parseFloat(o("credit_limit","cupo_credito","cupo").replace(/[^0-9.]/g,""))||0,M=parseInt(o("max_invoices","max_facturas","facturas_maximas"),10)||1,T=parseInt(o("payment_days","plazo_dias","plazo"),10)||0,j=C(o("active","activo","estado"),!0),H=o("ciiu","actividad_economica","actividad").trim(),X=C(o("gc","gran_contribuyente"),!1),U=C(o("ar","autorretenedor"),!1),q=C(o("ei","exento_iva","exento"),!1),O=o("rf","agente_retencion","retencion").toUpperCase()||"NO",Y=parseFloat(o("prf","tarifa_retefuente","retefuente"))||0,K=parseFloat(o("pi","tarifa_reteica","reteica"))||0,Q=parseFloat(o("piv","tarifa_reteiva","reteiva"))||0,W=o("responsabilidades","resp","responsabilidades_fiscales"),V=W?W.split(/[;,]/).map(ae=>ae.trim().toUpperCase()).filter(Boolean):[],pe=C(o("is_retention_agent","agente_retencion_fuente"),!1),ne=o("bank_name","banco").trim(),se=o("bank_account","cuenta_bancaria","cuenta").trim(),te=o("bank_account_type","tipo_cuenta","tipo_cuenta_bancaria").trim().toLowerCase().includes("corriente")?"Corriente":"Ahorros",be=o("payment_method","metodo_pago","forma_pago").trim()||(se?"30":"10"),fe=o("notes","notas","observaciones").trim(),Ce=V.includes("13")||V.includes("O-13")||X;let Z=S;V.length>0&&(V.includes("13")||V.includes("O-13")?Z="GRAN_CONTR":V.includes("47")||V.includes("O-47")?Z="SIMPLIFICADO":V.includes("48")?Z="COMUN":(V.includes("49")||V.includes("53"))&&(Z="NO_RESP")),Z||(Z=s==="JURIDICA"?"COMUN":"NO_RESP");const Se=(["31","50","NIT","NITPE","EXT","NIT EXT"].includes(c)||["31","50","NIT","NITPE","EXT","NIT EXT"].includes(b))&&i&&typeof calcDV=="function"?calcDV(i):"";if(!b)return{ok:!1,rowNo:d,error:`Fila ${d}: falta doc_type`};if(!l.has(b)&&!l.has(c))return{ok:!1,rowNo:d,error:`Fila ${d}: doc_type inválido (${b})`};if(!i)return{ok:!1,rowNo:d,error:`Fila ${d}: falta doc_number`};if(!n.has(s))return{ok:!1,rowNo:d,error:`Fila ${d}: person_type inválido (${s})`};if(!f.has(t))return{ok:!1,rowNo:d,error:`Fila ${d}: type inválido (${t})`};if(_&&!p&&!m)return{ok:!1,rowNo:d,error:`Fila ${d}: persona natural requiere nombres o apellidos`};if(!_&&!e&&!x)return{ok:!1,rowNo:d,error:`Fila ${d}: persona jurídica requiere razon_social`};if(!F)return{ok:!1,rowNo:d,error:`Fila ${d}: no se pudo determinar el nombre o razón social`};let J="",ee="";if(P){const re=(window.GEO_DEPTS||(typeof GEO_DEPTS<"u"?GEO_DEPTS:[])).find(ce=>ce.code===P||ce.name===P);if(!re)return{ok:!1,rowNo:d,error:`Fila ${d}: dept_code "${P}" no encontrado en catálogo DANE`};if(J=re.name,z){const Ue=(typeof geoMunisByDept=="function"?geoMunisByDept(P):[]).find(Ve=>Ve.code===z||Ve.name===z);if(!Ue)return{ok:!1,rowNo:d,error:`Fila ${d}: city_code "${z}" no encontrado en depto ${P} (${J})`};ee=Ue.name}}return{ok:!0,rowNo:d,docNumber:i,docType:c,dv:Se,name:F,personType:s,tpType:t,email:h,active:j,payload:{doc_type:c,doc_number:i,dv:Se,person_type:s,type:t,first_name:p,last_name:m,business_name:e,commercial_name:x,name:F,email:h,email2:r,phone:A,phone2:a,contact_name:w,contact_phone:E,advisor:D,advisor_name:"",address:k,country:N,department:J,dept_code:P,city:ee,city_code:z,tax_regime:Z,credit_limit:R,max_invoices:M,payment_days:T,active:j,ciiu:H,gc:Ce,ar:U,ei:q,rf:O,prf:Y,pi:K,piv:Q,resp:V,is_retention_agent:pe,bank_name:ne,bank_account:se,bank_account_type:te,payment_method:be,notes:fe}}})}function tt(u){const l=$("#mass-tp-preview"),n=$("#mass-tp-preview-body"),f=$("#mass-tp-summary"),v=$("#btn-mass-tp-run");if(!l||!n||!f||!v)return;const g=u.filter(o=>o.ok),d=u.filter(o=>!o.ok);n.innerHTML=u.map(o=>{if(o.ok){const C=(typeof docTypeAbbr=="function"?docTypeAbbr(o.docType):o.docType)||o.docType;return`<tr>
        <td>${o.rowNo}</td>
        <td><span class="font-semibold" style="color:#1D4ED8">${esc(C)} ${esc(o.docNumber)}</span></td>
        <td><span class="font-mono text-xs font-bold" style="color:#D97706">${esc(o.dv?"-"+o.dv:"—")}</span></td>
        <td>${esc(o.name)}</td>
        <td>${esc(o.personType)}</td>
        <td>${esc(o.tpType)}</td>
        <td>${esc(o.email||"—")}</td>
        <td><span class="badge ${o.active?"badge-green":"badge-gray"}">${o.active?"Activo":"Inactivo"}</span></td>
        <td><span class="badge badge-green">OK</span></td>
      </tr>`}return`<tr style="background:#FFF7F7">
      <td>${o.rowNo}</td>
      <td colspan="7" class="text-xs" style="color:#EF4444">${esc(o.error||"Error")}</td>
      <td><span class="badge badge-red">Error</span></td>
    </tr>`}).join(""),f.innerHTML=`<span style="color:${d.length?"#B91C1C":"#166534"}">
    ${u.length} fila(s): ${g.length} válida(s), ${d.length} con error.
    ${d.length?"Las filas con error serán omitidas.":"Listo para ejecutar."}
  </span>`,l.classList.remove("hidden"),g.length?v.classList.remove("hidden"):v.classList.add("hidden")}async function at(u){if(xe)return;const l=(u||[]).filter(t=>t.ok&&t.payload);if(!l.length)return showToast("No hay filas válidas para importar","warning");xe=!0;const n=$("#btn-mass-tp-run"),f=$("#mass-tp-progress-wrap"),v=$("#mass-tp-progress-bar"),g=$("#mass-tp-progress-text");n&&(n.disabled=!0,n.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Importando...'),f==null||f.classList.remove("hidden");const d=new Map,o=new Map,C=new Map,y=new Map;try{(await pb.listAll("third_parties",{})).forEach(e=>{const p=String(e.doc_number||"").replace(/[^0-9a-zA-Z]/g,""),m=window.normalizeDocType?window.normalizeDocType(e.doc_type):e.doc_type;if(p&&(d.set(`${m}|${p}`,e),d.set(`${e.doc_type}|${p}`,e),o.set(p,e)),e.type==="EMPLEADO"){const x=`${e.doc_number?e.doc_number+" - ":""}${e.name||""}`.trim(),_={id:e.id,name:e.name,doc_number:e.doc_number,label:x};e.name&&C.set(String(e.name).trim().toUpperCase(),_),p&&y.set(p,_)}})}catch(t){showToast(`Error al cargar terceros existentes: ${t.message}`,"error"),xe=!1,n&&(n.disabled=!1,n.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar carga');return}let b=0,c=0,i=0;const s=[];try{for(let t=0;t<l.length;t++){const e=l[t],p=Math.round((t+1)/l.length*100);if(v&&(v.style.width=`${p}%`),g&&(g.textContent=`Procesando ${t+1} de ${l.length}: ${e.name}`),e.payload.advisor){const h=String(e.payload.advisor).trim().toUpperCase(),r=h.replace(/[^0-9a-zA-Z]/g,""),A=y.get(r)||C.get(h);A?(e.payload.advisor=A.id,e.payload.advisor_name=A.label):/^[a-zA-Z0-9]{15}$/.test(e.payload.advisor)?(e.payload.advisor=e.payload.advisor,e.payload.advisor_name=e.payload.advisor_name||""):(e.payload.advisor_name=e.payload.advisor,e.payload.advisor="")}const m=e.payload.doc_type,x=e.payload.doc_number,_=`${m}|${x}`,F=d.get(_)||o.get(x);try{let h="";if(F)await pb.update("third_parties",F.id,e.payload),h=F.id,c++;else{const r=await pb.create("third_parties",e.payload);h=r.id,d.set(_,r),o.set(x,r),b++}if(h)try{const r=await pb.listAll("third_party_branches",{filter:`third_party_id = "${h}" && is_main = true`}).catch(()=>[]),A={third_party_id:h,code:"001",name:"Sede Principal",is_main:!0,country:e.payload.country||"CO",department:e.payload.department||"",dept_code:e.payload.dept_code||"",city:e.payload.city||"",city_code:e.payload.city_code||"",address:e.payload.address||"",phone:e.payload.phone||"",phone2:e.payload.phone2||"",email:e.payload.email||"",contact_name:e.payload.contact_name||"",advisor:e.payload.advisor||"",advisor_name:e.payload.advisor_name||"",pi:e.payload.pi||0,active:e.payload.active!==!1,notes:"Sede principal generada automáticamente"};r.length||await pb.create("third_party_branches",A)}catch(r){console.warn("[CargaMasivaTp] Aviso al sincronizar sucursal principal:",r)}}catch(h){i++,s.push(`Fila ${e.rowNo} (${e.docNumber}): ${h.message}`)}}v&&(v.style.width="100%"),g&&(g.textContent="Proceso finalizado"),await API.logAudit("IMPORT","third_parties","bulk",`Carga masiva: ${b} creados, ${c} actualizados, ${i} con error`),s.length&&console.warn("[CargaMasivaTp] Errores:",s),showToast(`Carga completada: ${b} creados, ${c} actualizados${i?`, ${i} con error`:""}`,i?"warning":"success",5500),oe()}finally{xe=!1,n&&(n.disabled=!1,n.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar carga')}}function Be(){ue({filename:"plantilla_plan_cuentas",sheetName:"Plan de Cuentas",headers:["codigo","nombre","tipo","naturaleza","requiere_tercero","activa","maneja_cruce","maneja_retenciones","tipos_retencion","ret_rate_reterenta","ret_rate_reteiva","ret_rate_reteica"],rows:[{codigo:"1",nombre:"ACTIVO",tipo:"act",naturaleza:"debit",requiere_tercero:"No",activa:"Si",maneja_cruce:"No",maneja_retenciones:"No",tipos_retencion:"",ret_rate_reterenta:"",ret_rate_reteiva:"",ret_rate_reteica:""},{codigo:"11",nombre:"DISPONIBLE",tipo:"act",naturaleza:"debit",requiere_tercero:"No",activa:"Si",maneja_cruce:"No",maneja_retenciones:"No",tipos_retencion:"",ret_rate_reterenta:"",ret_rate_reteiva:"",ret_rate_reteica:""},{codigo:"1105",nombre:"CAJA",tipo:"act",naturaleza:"debit",requiere_tercero:"No",activa:"Si",maneja_cruce:"No",maneja_retenciones:"No",tipos_retencion:"",ret_rate_reterenta:"",ret_rate_reteiva:"",ret_rate_reteica:""},{codigo:"110505",nombre:"Caja General",tipo:"act",naturaleza:"debit",requiere_tercero:"No",activa:"Si",maneja_cruce:"Si",maneja_retenciones:"No",tipos_retencion:"",ret_rate_reterenta:"",ret_rate_reteiva:"",ret_rate_reteica:""},{codigo:"236505",nombre:"Retención en la fuente por pagar",tipo:"pas",naturaleza:"credit",requiere_tercero:"Si",activa:"Si",maneja_cruce:"No",maneja_retenciones:"Si",tipos_retencion:"reterenta",ret_rate_reterenta:3.5,ret_rate_reteiva:"",ret_rate_reteica:""},{codigo:"24080501",nombre:"Retención IVA por pagar",tipo:"pas",naturaleza:"credit",requiere_tercero:"Si",activa:"Si",maneja_cruce:"No",maneja_retenciones:"Si",tipos_retencion:"reteiva",ret_rate_reterenta:"",ret_rate_reteiva:15,ret_rate_reteica:""}],indications:[["codigo","SÍ","Texto Numérico","Código PUC oficial de la cuenta contable sin puntos ni espacios.","11050501"],["nombre","SÍ","Texto Libre","Nombre o denominación contable de la cuenta.","Caja General Sucursal Principal"],["tipo","SÍ","Código Tipo Cuenta",`Tipo de cuenta según catálogo base. Valores válidos:
- act: Activo
- pas: Pasivo
- pat: Patrimonio
- ing: Ingresos
- gas: Gastos
- cos: Costos
- odd: Cuentas de Orden Deudoras
- odc: Cuentas de Orden Acreedoras`,"act"],["naturaleza","NO","Texto (debit / credit)","Naturaleza contable. Valores: debit (Débito) o credit (Crédito). Si se omite, se deduce automáticamente según el primer dígito de la clase PUC.","debit"],["requiere_tercero","NO","Texto (Si / No)","Indica si la cuenta exige registrar documento de tercero en cada línea contable. Valores: Si o No.","Si"],["activa","NO","Texto (Si / No)","Estado de la cuenta. Valores: Si o No (Si omitido, asume Si).","Si"],["maneja_cruce","NO","Texto (Si / No)","Indica si la cuenta requiere registrar documento de cruce de cartera/factura. Valores: Si o No.","Si"],["maneja_retenciones","NO","Texto (Si / No)","Indica si la cuenta aplica cálculo automático de retenciones. Valores: Si o No.","No"],["tipos_retencion","NO","Texto (reterenta, reteiva, reteica)","Tipos de retención asociados separados por coma. Valores válidos: reterenta, reteiva, reteica.","reterenta"],["ret_rate_reterenta","NO","Número Porcentaje","Porcentaje de tarifa de Retención en la Fuente a título de Renta.","3.5"],["ret_rate_reteiva","NO","Número Porcentaje","Porcentaje de tarifa de Retención de IVA.","15"],["ret_rate_reteica","NO","Número Porcentaje","Porcentaje de tarifa de Retención de ICA.","0.7"]]})}function ot(u,l){const n=(...R)=>{for(const M of R){const T=u[M];if(T!==void 0&&T!=="")return String(T).trim()}return""},f=R=>/^(s[ií]|yes|1|true)$/i.test(R),v=R=>{const M=parseFloat(R);return Number.isFinite(M)?M:0},g=n("codigo","code","cod","cuenta"),d=n("nombre","name","descripcion","description"),o=n("tipo","type","tipo_cuenta","account_type");if(!g)return{ok:!1,error:"Falta el código"};if(!/^\d+$/.test(g))return{ok:!1,error:`Código "${g}" no es numérico`};if(!d)return{ok:!1,error:"Falta el nombre"};if(!o)return{ok:!1,error:"Falta el tipo de cuenta"};const C=o.toLowerCase().trim(),y=l.find(R=>String(R.code).toLowerCase()===C||R.name.toLowerCase().includes(C));if(!y)return{ok:!1,error:`Tipo "${o}" no encontrado en account_types`};const b=n("naturaleza","nature","nat"),c=n("nivel","level"),i=n("codigo_padre","parent_code","padre","parent"),s=n("requiere_tercero","requires_third_party","tercero","req_tercero"),t=n("activa","active","estado"),e=/^(c|cr|credit|credito|crédito)$/i.test(b)?"credit":"debit",m=c?Math.max(1,parseInt(c,10)||1):{1:1,2:2,4:3,6:4,8:5,10:6}[g.length]??g.length;let x=i;!x&&g.length>1&&(x=g.length===2?g.slice(0,1):g.slice(0,g.length-2));const _=f(s),F=!/^(no|0|false|inactiva|inactivo)$/i.test(t),h=n("maneja_retenciones","retenciones","maneja_ret"),r=n("maneja_cruce","cruce","doc_cruce"),A=n("tipos_retencion","tipos_ret","retencion_tipos"),a=n("ret_rate_reterenta","tasa_reterenta","rate_renta"),w=n("ret_rate_reteiva","tasa_reteiva","rate_iva"),E=n("ret_rate_reteica","tasa_reteica","rate_ica"),D=f(h),k=f(r),B=["reterenta","reteiva","reteica"],L=A?A.split(/[,;\s]+/).map(R=>R.toLowerCase().trim()).filter(R=>B.includes(R)):[],P=D?L.join(","):"",z=D&&L.includes("reterenta")?v(a):0,N=D&&L.includes("reteiva")?v(w):0,I=D&&L.includes("reteica")?v(E):0,S=[];return D&&!L.length&&S.push("maneja_retenciones=Si pero no se definieron tipos_retencion"),{ok:!0,warnings:S.length?S:void 0,payload:{code:g,name:d,account_type_id:y.id,nature:e,level:m,parent_code:x,requires_third_party:_,active:F,maneja_cruce:k,maneja_retenciones:D,tipos_retencion:P,ret_rate_reterenta:z,ret_rate_reteiva:N,ret_rate_reteica:I}}}async function st(){var y,b,c;if(!can("canWrite"))return showToast("No tienes permisos para importar cuentas","error");if(ve)return showToast("Importación en curso, espera...","warning");const u=await pb.listAll("account_types",{sort:"code"}),l=["codigo","nombre","tipo"],n=["naturaleza","requiere_tercero","activa","maneja_cruce"],f=["maneja_retenciones","tipos_retencion","ret_rate_reterenta","ret_rate_reteiva","ret_rate_reteica"];openModal('<i class="fas fa-list-tree mr-2" style="color:#6D28D9"></i>Importar Plan de Cuentas',`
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
          ${l.map(i=>`<code class="text-xs px-2 py-0.5 rounded" style="background:#EDE9FE;color:#6D28D9;font-weight:700">${i}</code>`).join("")}
        </div>
        <p class="text-xs font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Opcionales — Generales</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${n.map(i=>`<code class="text-xs px-2 py-0.5 rounded" style="background:#F3F4F6;color:#6B7280">${i}</code>`).join("")}
        </div>
        <p class="text-xs font-semibold mb-1" style="color:#D97706;text-transform:uppercase;letter-spacing:.05em">Opcionales — Retenciones</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${f.map(i=>`<code class="text-xs px-2 py-0.5 rounded" style="background:#FFFBEB;color:#D97706">${i}</code>`).join("")}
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
     <button class="btn btn-primary hidden" id="btn-mass-acc-run"><i class="fas fa-bolt mr-1"></i>Ejecutar importación</button>`,!0);let v=[];const g=document.getElementById("mass-acc-drop"),d=document.getElementById("mass-acc-file-input");(y=document.getElementById("btn-mass-acc-dl-tmpl"))==null||y.addEventListener("click",Be),g==null||g.addEventListener("click",()=>d==null?void 0:d.click()),g==null||g.addEventListener("dragover",i=>{i.preventDefault(),g.style.borderColor="#6D28D9",g.style.background="#F5F3FF"}),g==null||g.addEventListener("dragleave",()=>{g.style.borderColor="#D1D5DB",g.style.background="#FAFAFA"}),g==null||g.addEventListener("drop",i=>{var t,e;i.preventDefault(),g.style.borderColor="#D1D5DB",g.style.background="#FAFAFA";const s=(e=(t=i.dataTransfer)==null?void 0:t.files)==null?void 0:e[0];s&&o(s)}),d==null||d.addEventListener("change",()=>{var i;(i=d.files)!=null&&i[0]&&o(d.files[0])}),(b=document.getElementById("btn-mass-acc-clear"))==null||b.addEventListener("click",()=>{var i,s;v=[],(i=document.getElementById("mass-acc-preview"))==null||i.classList.add("hidden"),(s=document.getElementById("btn-mass-acc-run"))==null||s.classList.add("hidden"),d&&(d.value="")});async function o(i){var e;if(i.size>5*1024*1024)return showToast("El archivo supera 5 MB","error");const s=(e=i.name.split(".").pop())==null?void 0:e.toLowerCase();let t=[];try{if(s==="csv")t=me(await i.text());else if(s==="xlsx"||s==="xls"){const p=de(await i.arrayBuffer());t=Array.isArray(p)?p:(p==null?void 0:p.rows)||[]}else return showToast("Formato no soportado. Usa XLSX, XLS o CSV.","error")}catch(p){return showToast("Error al leer el archivo: "+p.message,"error")}if(!t.length)return showToast("El archivo no contiene filas de datos","warning");v=t.map((p,m)=>({idx:m+1,...ot(p,u)})),C(v)}function C(i){const s=document.getElementById("mass-acc-preview-body"),t=document.getElementById("mass-acc-count"),e=document.getElementById("mass-acc-summary"),p=document.getElementById("btn-mass-acc-run"),m=document.getElementById("mass-acc-preview");if(!s||!t||!e||!m)return;const x=i.filter(r=>r.ok),_=i.filter(r=>!r.ok),F=i.filter(r=>{var A;return r.ok&&((A=r.warnings)==null?void 0:A.length)});t.textContent=`${i.length} fila(s) — ${x.length} válidas, ${_.length} con error${F.length?`, ${F.length} con advertencias`:""}`,s.innerHTML=i.map((r,A)=>{var N,I;if(!r.ok)return`<tr style="background:#FFF7F7">
          <td style="color:#EF4444">${A+1}</td>
          <td colspan="7" style="color:#EF4444">
            <i class="fas fa-circle-xmark mr-1"></i>${esc(r.error)}
          </td>
          <td><span class="badge badge-red">Error</span></td>
        </tr>`;const a=r.payload,w=((N=u.find(S=>S.id===a.account_type_id))==null?void 0:N.name)??"?",E=a.nature==="credit"?'<span class="badge" style="background:#DCFCE7;color:#166534">Cr</span>':'<span class="badge" style="background:#EFF6FF;color:#1e40af">Db</span>',D=a.requires_third_party?'<span class="badge badge-orange" style="font-size:10px">Sí</span>':'<span style="color:#9CA3AF;font-size:11px">No</span>',k=a.maneja_cruce?'<span class="badge badge-blue" style="font-size:10px">Sí</span>':'<span style="color:#9CA3AF;font-size:11px">No</span>';let B='<span style="color:#9CA3AF;font-size:11px">No</span>';if(a.maneja_retenciones){const S={reterenta:"Renta",reteiva:"IVA",reteica:"ICA"},R={reterenta:a.ret_rate_reterenta,reteiva:a.ret_rate_reteiva,reteica:a.ret_rate_reteica},M=a.tipos_retencion?a.tipos_retencion.split(",").filter(Boolean):[];B=M.length?M.map(T=>{const j=R[T];return`<span class="badge badge-orange" style="font-size:10px;margin-right:2px">${S[T]??T}${j?` ${j}%`:""}</span>`}).join(""):'<span class="badge badge-orange" style="font-size:10px">Sí<i class="fas fa-triangle-exclamation ml-1" title="Sin tipos definidos"></i></span>'}const L=(I=r.warnings)==null?void 0:I.length,P=L?"background:#FFFBEB":"",z=L?esc(r.warnings.join(" | ")):"";return`<tr style="${P}">
        <td>${A+1}${L?` <i class="fas fa-triangle-exclamation" style="color:#D97706;font-size:10px" title="${z}"></i>`:""}</td>
        <td><span class="font-semibold" style="color:#6D28D9">${esc(a.code)}</span></td>
        <td>${esc(a.name)}</td>
        <td class="text-xs" style="max-width:100px;overflow:hidden;text-overflow:ellipsis">${esc(w)}</td>
        <td>${E}</td>
        <td>${D}</td>
        <td>${k}</td>
        <td>${B}</td>
        <td><span class="badge badge-green">OK</span></td>
      </tr>`}).join("");const h=[];_.length&&h.push(`<span style="color:#EF4444"><i class="fas fa-circle-xmark mr-1"></i>${_.length} fila(s) con error serán omitidas.</span>`),F.length&&h.push(`<span style="color:#D97706"><i class="fas fa-triangle-exclamation mr-1"></i>${F.length} fila(s) con advertencias (se importarán igual).</span>`),!_.length&&!F.length&&h.push('<span style="color:#22C55E"><i class="fas fa-circle-check mr-1"></i>Todas las filas son válidas.</span>'),e.innerHTML=h.join("  "),m.classList.remove("hidden"),x.length?p==null||p.classList.remove("hidden"):p==null||p.classList.add("hidden")}(c=document.getElementById("btn-mass-acc-run"))==null||c.addEventListener("click",async()=>{const i=v.filter(_=>_.ok);if(!i.length||ve)return;ve=!0;const s=document.getElementById("btn-mass-acc-run");s&&(s.disabled=!0,s.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Importando...');let t={};try{(await pb.listAll("accounts",{})).forEach(F=>{t[F.code]=F.id})}catch(_){showToast("Error al cargar cuentas existentes: "+_.message,"error"),ve=!1,s&&(s.disabled=!1,s.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar importación');return}let e=0,p=0,m=0;for(const _ of i)try{const F=_.payload;if(t[F.code])await pb.update("accounts",t[F.code],F),p++;else{const h=await pb.create("accounts",F);t[F.code]=h.id,e++}}catch{m++}await API.logAudit("IMPORT","Cuenta","bulk",`${e} creadas, ${p} actualizadas, ${m} errores — campos completos`),oe(),closeModal();let x=`Importación completada: ${e} creadas, ${p} actualizadas.`;m&&(x+=` ${m} con error.`),showToast(x,m?"warning":"success",5e3),ve=!1})}function Et(u){if(!u)return null;if(u instanceof Date)return isNaN(u.getTime())?null:u.toISOString().slice(0,10);const l=String(u).trim();if(!l)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(l))return l;const n=l.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);if(n){const g=n[1].padStart(2,"0"),d=n[2].padStart(2,"0");return`${n[3]}-${d}-${g}`}const f=l.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);if(f){const g=f[1],d=f[2].padStart(2,"0"),o=f[3].padStart(2,"0");return`${g}-${d}-${o}`}const v=Number(l);if(!isNaN(v)&&v>2e4&&v<9e4){const d=Math.floor(v-25569)*86400;return new Date(d*1e3).toISOString().split("T")[0]}return null}function Oe(){ue({filename:"plantilla_unidades_copropiedades",sheetName:"Unidades Copropiedad",headers:["codigo","nombre","tipo","torre","piso","apartamento","coef_participacion","cuota_admin","area_m2","fecha_entrega","doc_propietario","tipo_doc_propietario","doc_arrendatario","tipo_doc_arrendatario","activo","notas"],rows:[{codigo:"101",nombre:"Apartamento 101",tipo:"APARTAMENTO",torre:"Torre 1",piso:"1",apartamento:"101",coef_participacion:2.15,cuota_admin:0,area_m2:68.5,fecha_entrega:"2025-02-15",doc_propietario:"900123456",tipo_doc_propietario:"NIT",doc_arrendatario:"1098765432",tipo_doc_arrendatario:"CC",activo:"Si",notas:"Unidad residencial principal"},{codigo:"P-12",nombre:"Parqueadero Privado 12",tipo:"PARQUEADERO",torre:"Sótano 1",piso:"S1",apartamento:"P-12",coef_participacion:.32,cuota_admin:5e4,area_m2:12,fecha_entrega:"2025-01-01",doc_propietario:"900123456",tipo_doc_propietario:"NIT",doc_arrendatario:"",tipo_doc_arrendatario:"",activo:"Si",notas:"Parqueadero cubierto"},{codigo:"D-03",nombre:"Deposito 03",tipo:"DEPOSITO",torre:"Sótano 1",piso:"S1",apartamento:"D-03",coef_participacion:.15,cuota_admin:2e4,area_m2:5.2,fecha_entrega:"",doc_propietario:"900123456",tipo_doc_propietario:"NIT",doc_arrendatario:"",tipo_doc_arrendatario:"",activo:"Si",notas:"Depósito subterráneo"}],indications:[["codigo","SÍ","Texto Alfanumérico","Código único de identificación de la unidad habitacional o inmueble dentro de la copropiedad.","101"],["nombre","SÍ","Texto Libre","Nombre o descripción de la unidad habitacional.","Apartamento 101"],["tipo","NO","Texto (Tipo Unidad)","Tipo de inmueble PH. Valores permitidos: APARTAMENTO, CASA, LOCAL, OFICINA, PARQUEADERO, DEPOSITO, OTRO.","APARTAMENTO"],["torre","NO","Texto Libre","Identificador de Torre, Bloque o Edificio.","Torre 1"],["piso","NO","Texto Libre","Piso, nivel o planta del inmueble (Ej: 1, 2, PB, S1).","1"],["apartamento","NO","Texto Libre","Número interno de apartamento, local o espacio sin torre.","101"],["coef_participacion","NO","Número Decimal (0-100)","Coeficiente de copropiedad de la unidad (%) para expensas comunes. Si se omite, toma 0.","2.1500"],["cuota_admin","NO","Número Positivo","Valor fijo mensual COP de administración. Si es > 0, se factura este valor fijo en vez del coeficiente.","0"],["area_m2","NO","Número Decimal","Área privada construida del inmueble en metros cuadrados.","68.50"],["fecha_entrega","NO","Fecha (YYYY-MM-DD o DD/MM/AAAA)","Fecha de entrega material del inmueble. Si se indica, las expensas del mes de entrega se liquidarán proporcionalmente y meses anteriores no se causarán.","2025-02-15"],["doc_propietario","NO","NIT / Documento","Documento de identidad del tercero propietario (debe existir previamente en Terceros o registrarse con su tipo de doc).","900123456"],["tipo_doc_propietario","NO","Tipo Documento","Tipo de documento del propietario. Valores: CC, NIT, CE, PAS, TI.","NIT"],["doc_arrendatario","NO","NIT / Documento","Documento de identidad del arrendatario, residente u ocupante (debe existir previamente en Terceros).","1098765432"],["tipo_doc_arrendatario","NO","Tipo Documento","Tipo de documento del arrendatario. Valores: CC, NIT, CE, PAS, TI.","CC"],["activo","NO","Texto (Si / No)","Estado de la unidad habitacional. Valores: Si o No (Si omitido, asume Si).","Si"],["notas","NO","Texto Libre","Observaciones o notas adicionales de la unidad habitacional.","Unidad residencial principal"]]})}function rt(u,l,n){var E,D,k,B;const f=G(u,["codigo","code","unidad","unit_code"]),v=G(u,["nombre","name","descripcion"]),g=G(u,["tipo","unit_type","tipo_unidad"])||"APARTAMENTO",d=G(u,["torre","tower","bloque"]),o=G(u,["piso","floor","nivel","planta"]),C=G(u,["apartamento","apto","apartment","num_apto"]),y=ye(G(u,["coef_participacion","coef","coeficiente","porcentaje"])),b=ye(G(u,["cuota_admin","admin_fee","cuota_administracion","cuota_fija"])),c=ye(G(u,["area_m2","area","metros_cuadrados"])),i=G(u,["fecha_entrega","delivery_date","fecha_de_entrega","f_entrega","entrega"]),s=Et(i),t=G(u,["doc_propietario","owner_doc","documento_propietario","propietario_doc"]),e=G(u,["tipo_doc_propietario","owner_doc_type","doc_type_propietario"]).toUpperCase(),p=G(u,["doc_arrendatario","arrendatario","doc_ocupante","occupant_doc","documento_arrendatario","residente_doc"]),m=G(u,["tipo_doc_arrendatario","occupant_doc_type","tipo_doc_ocupante"]).toUpperCase(),x=G(u,["activo","active","estado"]),_=G(u,["notas","nota","notes","observaciones"]);if(!f)return{ok:!1,error:"Falta el código de la unidad"};if(!v)return{ok:!1,error:`Falta el nombre para la unidad ${f}`};const F={APARTAMENTO:"APARTAMENTO",APTO:"APARTAMENTO",CASA:"CASA",LOCAL:"LOCAL",OFICINA:"OFICINA",PARQUEADERO:"PARQUEADERO",PARQ:"PARQUEADERO",GARAJE:"PARQUEADERO",DEPOSITO:"DEPOSITO",CUARTO_UTIL:"DEPOSITO",BODEGA:"OTRO",LOTE:"OTRO",OTRO:"OTRO"},h=String(g).toUpperCase().trim(),r=F[h]||(h?"OTRO":"APARTAMENTO");if(y<0||y>100)return{ok:!1,error:`Coeficiente fuera de rango (0-100) en ${f}: ${y}`};if(b<0)return{ok:!1,error:`Cuota administración negativa en ${f}`};if(c<0)return{ok:!1,error:`Área negativa en ${f}`};if(i&&!s)return{ok:!1,error:`Formato de fecha de entrega inválido en ${f}: "${i}". Usa YYYY-MM-DD o DD/MM/AAAA.`};let A=null;if(t){const L=he(t);if(e&&(A=((E=n.get(`${e}|${L}`))==null?void 0:E.id)||null),A||(A=((D=l.get(L))==null?void 0:D.id)||null),!A)return{ok:!1,error:`No existe tercero propietario con documento ${t}`}}let a=null;if(p){const L=he(p);if(m&&(a=((k=n.get(`${m}|${L}`))==null?void 0:k.id)||null),a||(a=((B=l.get(L))==null?void 0:B.id)||null),!a)return{ok:!1,error:`No existe tercero arrendatario/residente con documento ${p}`}}const w=!/^(no|0|false|inactiva|inactivo)$/i.test(x);return{ok:!0,payload:{code:f,name:v,unit_type:r,tower:d,floor:o,apartment:C,coef_participacion:y,admin_fee:b,area_m2:c,delivery_date:s,owner_id:A,occupant_id:a,notes:_,active:w}}}async function nt(){var b,c,i;if(!can("canWrite"))return showToast("No tienes permisos para importar unidades","error");if($e)return showToast("Importación en curso, espera...","warning");openModal('<i class="fas fa-building-user mr-2" style="color:#0E7490"></i>Importar Unidades Copropiedades',`
    <div class="mb-4">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>CSV</strong> o <strong>Excel (.xlsx)</strong> con unidades habitacionales.
        Si el código ya existe se <strong>actualiza</strong>; si no existe se <strong>crea</strong>.
      </p>
      <div class="rounded-xl p-3 mb-3" style="background:#F0FDFA;border:1px solid #99F6E4">
        <p class="text-xs font-semibold mb-1" style="color:#0F766E;text-transform:uppercase;letter-spacing:.05em">Columnas requeridas y opcionales</p>
        <div class="flex flex-wrap gap-2">
          ${["codigo","nombre","tipo"].map(s=>`<code class="text-xs px-2 py-0.5 rounded" style="background:#CCFBF1;color:#0F766E">${s}</code>`).join("")}
          ${["torre","piso","apartamento","coef_participacion","cuota_admin","area_m2","fecha_entrega","doc_propietario","tipo_doc_propietario","doc_arrendatario","tipo_doc_arrendatario","activo","notas"].map(s=>`<code class="text-xs px-2 py-0.5 rounded" style="background:#F3F4F6;color:#6B7280">${s} <span style="font-size:.65rem">(opcional)</span></code>`).join("")}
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
     <button class="btn btn-primary hidden" id="btn-mass-ph-units-run"><i class="fas fa-bolt mr-1"></i>Ejecutar importación</button>`,!0);let u=[];const[l,n]=await Promise.all([API.getTerceros({}),pb.listAll("ph_properties",{sort:"code"})]),f=new Map,v=new Map;l.forEach(s=>{const t=he(s.doc_number);if(!t)return;f.has(t)||f.set(t,s);const e=`${String(s.doc_type||"").toUpperCase()}|${t}`;v.has(e)||v.set(e,s)});const g=new Map(n.map(s=>[String(s.code||"").trim().toUpperCase(),s])),d=document.getElementById("mass-ph-units-drop"),o=document.getElementById("mass-ph-units-file-input");(b=document.getElementById("btn-mass-ph-units-dl-tmpl"))==null||b.addEventListener("click",Oe),d==null||d.addEventListener("click",()=>o==null?void 0:o.click()),d==null||d.addEventListener("dragover",s=>{s.preventDefault(),d.style.borderColor="#0E7490",d.style.background="#ECFEFF"}),d==null||d.addEventListener("dragleave",()=>{d.style.borderColor="#D1D5DB",d.style.background="#FAFAFA"}),d==null||d.addEventListener("drop",s=>{var e,p;s.preventDefault(),d.style.borderColor="#D1D5DB",d.style.background="#FAFAFA";const t=(p=(e=s.dataTransfer)==null?void 0:e.files)==null?void 0:p[0];t&&C(t)}),o==null||o.addEventListener("change",()=>{var t;const s=(t=o.files)==null?void 0:t[0];s&&C(s)}),(c=document.getElementById("btn-mass-ph-units-clear"))==null||c.addEventListener("click",()=>{var s,t;u=[],(s=document.getElementById("mass-ph-units-preview"))==null||s.classList.add("hidden"),(t=document.getElementById("btn-mass-ph-units-run"))==null||t.classList.add("hidden"),o&&(o.value="")});async function C(s){if(s.size>5*1024*1024)return showToast("El archivo supera 5 MB","error");const t=s.name.split(".").pop().toLowerCase();let e=[];try{if(t==="csv")e=me(await s.text());else if(t==="xlsx"||t==="xls"){const p=de(await s.arrayBuffer());e=Array.isArray(p)?p:(p==null?void 0:p.rows)||[]}else return showToast("Formato no soportado. Usa CSV, XLSX o XLS.","error")}catch(p){return showToast("Error al leer el archivo: "+p.message,"error")}if(!e.length)return showToast("El archivo no contiene filas de datos","warning");u=e.map((p,m)=>{const x=rt(p,f,v);if(!x.ok)return{idx:m+1,...x};const _=String(x.payload.code||"").trim().toUpperCase(),F=g.get(_),h=x.payload.owner_id?l.find(A=>A.id===x.payload.owner_id):null,r=x.payload.occupant_id?l.find(A=>A.id===x.payload.occupant_id):null;return{idx:m+1,ok:!0,mode:F?"update":"create",existingId:(F==null?void 0:F.id)||null,ownerName:(h==null?void 0:h.name)||"—",occupantName:(r==null?void 0:r.name)||"—",payload:x.payload}}),y(u)}function y(s){const t=document.getElementById("mass-ph-units-preview-body"),e=document.getElementById("mass-ph-units-count"),p=document.getElementById("mass-ph-units-summary"),m=document.getElementById("btn-mass-ph-units-run"),x=document.getElementById("mass-ph-units-preview"),_=s.filter(h=>h.ok),F=s.filter(h=>!h.ok);e.textContent=`${s.length} fila(s) — ${_.length} válidas, ${F.length} con error`,t.innerHTML=s.map(h=>{if(!h.ok)return`<tr style="background:#FFF7F7">
          <td>${h.idx}</td>
          <td colspan="8" class="text-xs" style="color:#EF4444">${esc(h.error||"Fila inválida")}</td>
          <td><span class="badge badge-red">Error</span></td>
        </tr>`;const r=h.payload,A=h.mode==="update"?'<span class="badge badge-orange">Actualizar</span>':'<span class="badge badge-blue">Crear</span>',a=r.delivery_date?`<span class="badge badge-blue text-xs" title="Fecha de entrega material"><i class="fas fa-calendar-day mr-1"></i>${esc(r.delivery_date)}</span>`:'<span class="text-xs" style="color:#9CA3AF">—</span>',w=[r.tower,r.floor?`Piso ${r.floor}`:""].filter(Boolean),E=w.length?esc(w.join(" · ")):"—",D=`<div class="text-xs leading-tight">
        <div><span class="font-semibold text-gray-500">P:</span> ${esc(h.ownerName||"—")}</div>
        ${h.occupantName&&h.occupantName!=="—"?`<div class="text-gray-500 mt-0.5"><span class="font-semibold text-purple-600">A:</span> ${esc(h.occupantName)}</div>`:""}
      </div>`;return`<tr>
        <td>${h.idx}</td>
        <td><span class="font-semibold" style="color:#0E7490">${esc(r.code)}</span></td>
        <td>${esc(r.name)}</td>
        <td><span class="badge badge-gray">${esc(r.unit_type||"—")}</span></td>
        <td>${E}</td>
        <td>${esc(r.apartment||"—")}</td>
        <td>${a}</td>
        <td>${D}</td>
        <td>${A}</td>
        <td><span class="badge badge-green">OK</span></td>
      </tr>`}).join(""),p.innerHTML=F.length?`<span style="color:#EF4444"><i class="fas fa-triangle-exclamation mr-1"></i>${F.length} fila(s) con error serán omitidas.</span>`:'<span style="color:#22C55E"><i class="fas fa-circle-check mr-1"></i>Todas las filas son válidas.</span>',x.classList.remove("hidden"),_.length?m==null||m.classList.remove("hidden"):m==null||m.classList.add("hidden")}(i=document.getElementById("btn-mass-ph-units-run"))==null||i.addEventListener("click",async()=>{const s=u.filter(_=>_.ok);if(!s.length||$e)return;$e=!0;const t=document.getElementById("btn-mass-ph-units-run");t&&(t.disabled=!0,t.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Importando...');let e=0,p=0,m=0;const x=[];try{for(const _ of s)try{if(_.mode==="update"&&_.existingId)await pb.update("ph_properties",_.existingId,_.payload),p++;else{const F=await pb.create("ph_properties",_.payload);_.existingId=F.id,e++}}catch(F){m++,x.push({code:_.payload.code,error:F.message||"Error desconocido"})}await API.logAudit("IMPORT","PhProperty","bulk",`Carga masiva unidades PH: ${e} creadas, ${p} actualizadas, ${m} con error`),x.length&&console.warn("[CargaMasivaPhUnits] Errores:",x),closeModal(),showToast(`Carga completada: ${e} creadas, ${p} actualizadas${m?`, ${m} con error`:""}`,m?"warning":"success",5500)}finally{$e=!1,t&&(t.disabled=!1,t.innerHTML='<i class="fas fa-bolt mr-1"></i>Ejecutar importación')}})}function je(){ue({filename:"plantilla_saldos_iniciales_ph",sheetName:"Saldos Iniciales PH",headers:["codigo_unidad","periodo_origen","fecha_vencimiento","concepto_codigo","concepto_nombre","valor_pendiente","doc_propietario","cuenta_cxc","cuenta_contrapartida"],rows:[{codigo_unidad:"101",periodo_origen:"2025-11",fecha_vencimiento:"2025-11-10",concepto_codigo:"ADMIN",concepto_nombre:"Cuota Ordinaria Administración",valor_pendiente:35e4,doc_propietario:"900123456",cuenta_cxc:"130505",cuenta_contrapartida:"380505"},{codigo_unidad:"101",periodo_origen:"2025-12",fecha_vencimiento:"2025-12-10",concepto_codigo:"ADMIN",concepto_nombre:"Cuota Ordinaria Administración",valor_pendiente:35e4,doc_propietario:"900123456",cuenta_cxc:"130505",cuenta_contrapartida:"380505"},{codigo_unidad:"101",periodo_origen:"2025-12",fecha_vencimiento:"2025-12-10",concepto_codigo:"MORA",concepto_nombre:"Intereses de Mora acumulados",valor_pendiente:15400,doc_propietario:"900123456",cuenta_cxc:"130505",cuenta_contrapartida:"380505"},{codigo_unidad:"201",periodo_origen:"2025-12",fecha_vencimiento:"2025-12-10",concepto_codigo:"ADMIN",concepto_nombre:"Cuota Ordinaria Administración",valor_pendiente:42e4,doc_propietario:"800654321",cuenta_cxc:"130505",cuenta_contrapartida:"380505"},{codigo_unidad:"201",periodo_origen:"2025-12",fecha_vencimiento:"2025-12-10",concepto_codigo:"EXTRA",concepto_nombre:"Cuota Extraordinaria Fachada",valor_pendiente:1e5,doc_propietario:"800654321",cuenta_cxc:"130505",cuenta_contrapartida:"380505"}],indications:[["codigo_unidad","SÍ","Texto Alfanumérico","Código único de la unidad habitacional o inmueble (debe existir previamente en ph_properties).","101"],["periodo_origen","SÍ","Formato YYYY-MM","Año y mes al que corresponde la cuota o cobro adeudado.","2025-11"],["fecha_vencimiento","NO","Formato YYYY-MM-DD","Fecha original de vencimiento del cobro. Si se omite, se asigna el día 10 del período.","2025-11-10"],["concepto_codigo","SÍ","Código Alfanumérico","Código corto del concepto. Ejemplos: ADMIN (Administración), EXTRA (Extraordinaria), PARQ (Parqueadero), MORA (Interés de mora), SANCION (Multa/Sanción).","ADMIN"],["concepto_nombre","NO","Texto Libre","Descripción legible del concepto para el estado de cuenta.","Cuota Ordinaria Administración"],["valor_pendiente","SÍ","Número (Positivo o Negativo)","Valor pendiente en pesos (COP). Admite valores positivos (cartera pendiente de cobro) o negativos (saldos a favor o anticipos históricos del copropietario).","350000"],["doc_propietario","NO","NIT / Documento","Documento de identidad del propietario para validación y verificación de cruce.","900123456"],["cuenta_cxc","NO","Código PUC Auxiliar","Cuenta contable deudora de cartera (por defecto toma la 130505 configurada en Copropiedades).","130505"],["cuenta_contrapartida","NO","Código PUC Auxiliar","Cuenta crédito de apertura / patrimonio (por defecto toma 380505 / 311505 o la indicada en el modal).","380505"]]})}async function it(){var _,F,h;if(!can("canWrite"))return showToast("No tienes permisos para importar saldos iniciales","error");if(Ae)return showToast("Importación en curso, espera...","warning");const[u,l,n,f,v]=await Promise.all([API.getPhProperties(!1).catch(()=>[]),API.getPhBillingConcepts(!1).catch(()=>[]),API.getAccounts(!0).catch(()=>[]),API.getTxTypes().catch(()=>[]),API.getSetting("ph_config_v1").catch(()=>null)]);let g={};try{g=v?JSON.parse(v):{}}catch{g={}}const d=String((g==null?void 0:g.cxc_code)||"130505").trim(),o=f.find(r=>r.code==="SI"||r.prefix==="SI")||f.find(r=>r.code==="CF"||r.prefix==="CF")||f.find(r=>r.code==="CC"||r.prefix==="CC")||f[0],C=new Date().toISOString().slice(0,10);openModal('<i class="fas fa-file-invoice-dollar mr-2" style="color:#7C3AED"></i>Carga Masiva de Saldos Iniciales PH (Cartera por Concepto)',`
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
            <input id="mass-ph-bal-tx-date" type="date" class="form-input text-xs" value="${C}">
          </div>
          <div>
            <label class="form-label font-semibold mb-1" style="color:#4B5563">Tipo de Transacción</label>
            <select id="mass-ph-bal-tx-type" class="form-select text-xs">
              ${f.map(r=>`<option value="${r.id}" ${r.id===(o==null?void 0:o.id)?"selected":""}>[${r.code||r.prefix}] ${r.name||r.code}</option>`).join("")}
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
    `,!0);const y=document.getElementById("mass-ph-bal-sync-acc"),b=document.getElementById("mass-ph-bal-acc-config");y==null||y.addEventListener("change",()=>{b&&(b.style.display=y.checked?"grid":"none")});const c=document.getElementById("mass-ph-bal-drop"),i=document.getElementById("mass-ph-bal-file-input");(_=document.getElementById("btn-mass-ph-bal-dl-tmpl"))==null||_.addEventListener("click",je),c==null||c.addEventListener("click",()=>i==null?void 0:i.click()),c==null||c.addEventListener("dragover",r=>{r.preventDefault(),c&&(c.style.borderColor="#7C3AED",c.style.background="#EDE9FE")}),c==null||c.addEventListener("dragleave",()=>{c&&(c.style.borderColor="#DDD6FE",c.style.background="#FAF5FF")}),c==null||c.addEventListener("drop",r=>{var a,w;r.preventDefault(),c&&(c.style.borderColor="#DDD6FE",c.style.background="#FAF5FF");const A=(w=(a=r.dataTransfer)==null?void 0:a.files)==null?void 0:w[0];A&&m(A)}),i==null||i.addEventListener("change",()=>{var A;const r=(A=i==null?void 0:i.files)==null?void 0:A[0];r&&m(r)}),(F=document.getElementById("btn-mass-ph-bal-clear"))==null||F.addEventListener("click",()=>{var r,A;s=[],(r=document.getElementById("mass-ph-bal-preview"))==null||r.classList.add("hidden"),(A=document.getElementById("btn-mass-ph-bal-run"))==null||A.classList.add("hidden"),i&&(i.value="")});let s=[];const t=new Map;u.forEach(r=>{t.set(String(r.code||"").trim().toUpperCase(),r),t.set(String(r.name||"").trim().toUpperCase(),r)});const e=new Map;l.forEach(r=>{e.set(String(r.code||"").trim().toUpperCase(),r),e.set(String(r.name||"").trim().toUpperCase(),r)});const p=new Map;n.forEach(r=>p.set(String(r.code||"").trim(),r));async function m(r){var w;if(r.size>8*1024*1024)return showToast("El archivo supera 8 MB","error");const A=((w=r.name.split(".").pop())==null?void 0:w.toLowerCase())||"";let a=[];try{if(A==="csv")a=me(await r.text());else if(A==="xlsx"||A==="xls"){const E=de(await r.arrayBuffer());a=Array.isArray(E)?E:(E==null?void 0:E.rows)||[]}else return showToast("Formato no soportado. Usa CSV, XLSX o XLS.","error")}catch(E){return showToast("Error al leer el archivo: "+E.message,"error")}if(!a.length)return showToast("El archivo no contiene filas de datos","warning");s=$t(a,t,e,d),x(s)}function x(r){const A=document.getElementById("mass-ph-bal-preview-body"),a=document.getElementById("mass-ph-bal-summary"),w=document.getElementById("mass-ph-bal-kpis"),E=document.getElementById("btn-mass-ph-bal-run"),D=document.getElementById("mass-ph-bal-preview"),k=r.filter(N=>N.ok),B=r.filter(N=>!N.ok),L=k.reduce((N,I)=>N+(I.totalAmount||0),0),P=new Set(k.map(N=>N.propertyCode)).size,z=k.reduce((N,I)=>{var S;return N+(((S=I.lines)==null?void 0:S.length)||0)},0);w&&(w.innerHTML=`
        <div class="rounded-xl p-3" style="background:#F5F3FF;border:1px solid #DDD6FE">
          <p class="text-[11px] font-semibold" style="color:#6D28D9">Total Cartera Inicial</p>
          <p class="text-lg font-bold" style="color:#5B21B6">${fmt(L)}</p>
        </div>
        <div class="rounded-xl p-3" style="background:#EEF2FF;border:1px solid #C7D2FE">
          <p class="text-[11px] font-semibold" style="color:#4338CA">Unidades Únicas</p>
          <p class="text-lg font-bold" style="color:#3730A3">${P}</p>
        </div>
        <div class="rounded-xl p-3" style="background:#ECFDF5;border:1px solid #A7F3D0">
          <p class="text-[11px] font-semibold" style="color:#047857">Facturas a Crear</p>
          <p class="text-lg font-bold" style="color:#065F46">${k.length}</p>
        </div>
        <div class="rounded-xl p-3" style="background:#FFFBEB;border:1px solid #FDE68A">
          <p class="text-[11px] font-semibold" style="color:#B45309">Líneas por Concepto</p>
          <p class="text-lg font-bold" style="color:#92400E">${z}</p>
        </div>
      `),A&&(A.innerHTML=r.map((N,I)=>{if(!N.ok)return`<tr style="background:#FFF7F7">
            <td>${I+1}</td>
            <td><strong>${esc(N.propertyCode||"—")}</strong></td>
            <td colspan="5" class="text-xs" style="color:#EF4444">${esc(N.errors.join(" | "))}</td>
            <td><span class="badge badge-red">Error</span></td>
          </tr>`;const S=N.lines.map(j=>{const H=(j.amount||0)<0;return`<span class="inline-block px-1.5 py-0.5 rounded text-[10.5px] mr-1 mb-1 font-mono" style="background:${H?"#EFF6FF":"#F3F4F6"};color:${H?"#1D4ED8":"#374151"}">${esc(j.concept_code)}: ${fmt(j.amount)}</span>`}).join(""),R=(N.totalAmount||0)<0,M=R?"color:#1D4ED8":"color:#065F46",T=R?'<span class="badge badge-blue" title="Saldo a favor / Anticipo">A favor</span>':'<span class="badge badge-green">Válida</span>';return`<tr>
          <td>${I+1}</td>
          <td><span class="font-bold" style="color:#7C3AED">${esc(N.propertyName||N.propertyCode)}</span></td>
          <td>${esc(N.ownerName||"—")}</td>
          <td><span class="badge badge-blue">${esc(N.period)}</span></td>
          <td class="text-xs">${esc(N.dueDate)}</td>
          <td><div class="max-w-[280px] overflow-hidden">${S}</div></td>
          <td class="text-right font-bold" style="${M}">${fmt(N.totalAmount)}</td>
          <td>${T}</td>
        </tr>`}).join("")),a&&(a.innerHTML=B.length?`<span style="color:#EF4444"><i class="fas fa-triangle-exclamation mr-1"></i>${B.length} grupo(s) con error serán omitidos.</span>`:`<span style="color:#22C55E"><i class="fas fa-circle-check mr-1"></i>Todas las ${k.length} facturas de apertura son válidas.</span>`),D==null||D.classList.remove("hidden"),k.length&&E?E.classList.remove("hidden"):E&&E.classList.add("hidden")}(h=document.getElementById("btn-mass-ph-bal-run"))==null||h.addEventListener("click",async()=>{var z,N,I;const r=s.filter(S=>S.ok);if(!r.length||Ae)return;const A=(y==null?void 0:y.checked)===!0,a=((z=document.getElementById("mass-ph-bal-offset-account"))==null?void 0:z.value.trim())||"380505",w=((N=document.getElementById("mass-ph-bal-tx-date"))==null?void 0:N.value)||C,E=((I=document.getElementById("mass-ph-bal-tx-type"))==null?void 0:I.value)||(o==null?void 0:o.id)||"";let D="";if(A){const S=p.get(a);if(!S)return showToast(`La cuenta de contrapartida "${a}" no existe en el PUC.`,"error");D=S.id}Ae=!0;const k=document.getElementById("btn-mass-ph-bal-run");k&&(k.disabled=!0,k.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Procesando saldos iniciales...');const B=document.getElementById("mass-ph-bal-progress-wrap"),L=document.getElementById("mass-ph-bal-progress-bar"),P=document.getElementById("mass-ph-bal-progress-text");B==null||B.classList.remove("hidden");try{await At({groups:r,doSyncAcc:A,selectedTxTypeId:E,resolvedOffsetAccId:D,offsetAccCode:a,txDateVal:w,accountByCode:p,defaultCxcCode:d,onProgress:(T,j,H)=>{const X=Math.round(T/j*100);L&&(L.style.width=`${X}%`),P&&(P.textContent=`${H} (${T}/${j})`)}}),closeModal();const S=r.filter(T=>(T.totalAmount||0)>0).length,R=r.filter(T=>(T.totalAmount||0)<0).length;let M="Carga de saldos iniciales PH completada con éxito.";S&&R?M+=` ${S} facturas de cartera causadas y ${R} saldos a favor (anticipos) registrados.`:S?M+=` ${S} facturas de cartera causadas.`:M+=` ${R} saldos a favor (anticipos) registrados.`,showToast(M,"success",6e3),oe()}catch(S){showToast(`Error al procesar saldos iniciales: ${S.message}`,"error",7e3)}finally{Ae=!1,k&&(k.disabled=!1,k.innerHTML='<i class="fas fa-bolt mr-1"></i> Ejecutar Carga de Saldos Iniciales')}})}function $t(u,l,n,f){var g,d,o,C;const v=new Map;for(let y=0;y<u.length;y++){const b=u[y]||{},c=y+2,i=G(b,["codigo_unidad","codigo","unidad","unit_code","inmueble","apto"]).toUpperCase(),s=G(b,["periodo_origen","periodo","period","mes"]),t=G(b,["fecha_vencimiento","vencimiento","due_date"]),e=G(b,["concepto_codigo","codigo_concepto","concepto","concept_code"]).toUpperCase(),p=G(b,["concepto_nombre","nombre_concepto","descripcion","detalle"]),m=ye(G(b,["valor_pendiente","saldo","valor","monto","amount","total"])),x=G(b,["doc_propietario","nit_propietario","propietario","owner_doc"]),_=G(b,["cuenta_cxc","cxc_code"])||f,F=G(b,["cuenta_contrapartida","contrapartida","offset_code"]);if(!i&&!s&&m===0)continue;let h=s;s&&/^\d{4}\d{2}$/.test(s)&&(h=`${s.slice(0,4)}-${s.slice(4,6)}`);const r=`${i}__${h}`;if(!v.has(r)){const D=l.get(i),k=[];i?D||k.push(`Fila ${c}: La unidad "${i}" no existe en Copropiedades`):k.push(`Fila ${c}: Falta código de unidad`),h?/^\d{4}-\d{2}$/.test(h)||k.push(`Fila ${c}: Período inválido ("${h}"). Debe ser YYYY-MM`):k.push(`Fila ${c}: Falta período de origen`);let B=t;!B&&h&&/^\d{4}-\d{2}$/.test(h)&&(B=`${h}-10`),v.set(r,{groupKey:r,propertyCode:i,propertyId:(D==null?void 0:D.id)||null,propertyName:(D==null?void 0:D.name)||i,ownerId:(D==null?void 0:D.owner_id)||null,ownerName:((d=(g=D==null?void 0:D.expand)==null?void 0:g.owner_id)==null?void 0:d.name)||(D==null?void 0:D.owner_name)||"—",ownerDoc:x||((C=(o=D==null?void 0:D.expand)==null?void 0:o.owner_id)==null?void 0:C.doc_number)||"",period:h,dueDate:B,cxcCode:_,contraCode:F,lines:[],errors:k,totalAmount:0,ok:k.length===0})}const A=v.get(r);m===0&&A.errors.push(`Fila ${c}: El monto no puede ser cero ($0) para el concepto ${e||"—"}`),!e&&!p&&A.errors.push(`Fila ${c}: Falta código o nombre de concepto`);const a=n.get(e)||(p?n.get(p.toUpperCase()):null),w=(a==null?void 0:a.code)||e||"GEN",E=p||(a==null?void 0:a.name)||`Cobro ${w}`;A.lines.push({rowNo:c,concept_id:(a==null?void 0:a.id)||null,concept_code:w,description:E,amount:m,account_code:_}),A.totalAmount+=m,A.ok=A.errors.length===0}return Array.from(v.values())}async function At({groups:u,doSyncAcc:l,selectedTxTypeId:n,resolvedOffsetAccId:f,offsetAccCode:v,txDateVal:g,accountByCode:d,defaultCxcCode:o,onProgress:C}){var m;const y=u.length;let b=0;const c=await pb.listAll("ph_invoices",{perPage:200}).catch(()=>[]),i=new Set(c.map(x=>String(x.number||"").toUpperCase())),s=[],t=[],e=d.get(o)||Array.from(d.values()).find(x=>{var _;return(_=x.code)==null?void 0:_.startsWith("1305")});if(!e&&l)throw new Error(`Cuenta CxC ${o} no encontrada en PUC.`);let p=1;for(const x of u){if((x.totalAmount||0)<0){if(C(b,y,`Registrando saldo a favor para ${x.propertyName} (${x.period})`),e&&f)for(const E of x.lines){const D=Math.abs(Math.round(E.amount));if(D<=0)continue;const k=E.account_code&&d.get(E.account_code)?d.get(E.account_code).id:e.id;t.push({account_id:k,debit:0,credit:D,third_party_id:x.ownerId||null,description:`Apertura Saldo a Favor PH — ${x.propertyName} (${x.period}) ${E.description}`,cross_doc_ref:`ANT-${x.propertyId||""}`,cross_doc_date:`${x.period}-01`,due_date:x.dueDate||`${x.period}-10`,invoice_id:null}),t.push({account_id:f,debit:D,credit:0,third_party_id:x.ownerId||null,description:`Contrapartida Saldo a Favor ${x.propertyName} (${x.period}) ${E.description}`,cross_doc_ref:"",invoice_id:null})}b++;continue}C(b,y,`Creando factura PH para ${x.propertyName} (${x.period})`);const h=`SI-${String(x.period||"").replace("-","")}-`;let r="";for(;!r||i.has(r);){const E=String(p++).padStart(4,"0");r=`${h}${E}`}i.add(r);const A=Math.max(1,Math.round(x.totalAmount)),a=await pb.create("ph_invoices",{number:r,period:x.period,property_id:x.propertyId,date:`${x.period}-01`,due_date:x.dueDate||`${x.period}-10`,subtotal:A,total:A,status:"posted",notes:"Saldo inicial de cartera cargado masivamente"});s.push(a);let w=1;for(const E of x.lines){const D=Math.max(0,Math.round(E.amount));if(D>0&&await pb.create("ph_invoice_lines",{invoice_id:a.id,concept_id:E.concept_id,description:E.description,amount:D,line_order:w++,account_code:E.account_code||o}),l&&e&&f){const k=`${r}-${E.concept_code}`;t.push({account_id:e.id,debit:D,credit:0,third_party_id:x.ownerId||null,description:`Apertura Cartera PH ${r} ${E.description}`,cross_doc_ref:k,cross_doc_date:`${x.period}-01`,due_date:x.dueDate||`${x.period}-10`,invoice_id:a.id}),t.push({account_id:f,debit:0,credit:D,third_party_id:x.ownerId||null,description:`Contrapartida Apertura Cartera ${r} ${E.description}`,cross_doc_ref:"",invoice_id:a.id})}}b++}if((l||t.length>=2)&&t.length>=2){C(y,y,"Generando comprobante contable de apertura en balance...");const x=t.reduce((A,a)=>A+(a.debit||0),0),_=t.reduce((A,a)=>A+(a.credit||0),0);if(Math.abs(x-_)>1)throw new Error(`Descuadre contable detectado: Débitos ${x} vs Créditos ${_}`);const F={txData:{tx_type_id:n,number:"AUTO",date:g,description:`Saldos Iniciales PH — Cartera y saldos a favor (${u.length} unidades)`,user_id:((m=pb.currentUser)==null?void 0:m.id)||void 0,cross_enabled:!0,status:"active"},lines:t.map((A,a)=>({account_id:A.account_id,debit:A.debit,credit:A.credit,third_party_id:A.third_party_id,description:A.description,cross_doc_ref:A.cross_doc_ref||void 0,cross_doc_date:A.cross_doc_date||void 0,due_date:A.due_date||void 0,line_order:a+1}))},h=await fetch(`${pb.baseUrl}/api/gravy/bulk-tx`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:pb.authToken||""},body:JSON.stringify(F)});if(!h.ok){const A=await h.json().catch(()=>({}));throw new Error(A.message||`Error en servidor contable (${h.status})`)}const r=await h.json();if(r!=null&&r.id)for(const A of s)await pb.update("ph_invoices",A.id,{tx_id:r.id}).catch(()=>{})}await API.logAudit("IMPORT","PhBalances","bulk",`Saldos iniciales PH: ${u.length} facturas de apertura causadas por valor de ${fmt(u.reduce((x,_)=>x+(_.totalAmount||0),0))}`)}function kt(){var y;openModal('<i class="fas fa-shuffle mr-2" style="color:#2563EB"></i>Reemplazo Masivo de Cuenta Contable',`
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
      `,!1);const u=$("#bulk-filter-by-tp"),l=$("#bulk-tp-section"),n=$("#btn-bulk-preview-tp"),f=$("#bulk-tp-status"),v=$("#bulk-tp-table-wrap"),g=$("#bulk-tp-tbody"),d=$("#bulk-tp-select-all"),o=$("#bulk-tp-selection-count"),C=()=>{const b=document.querySelectorAll(".bulk-tp-check").length,c=document.querySelectorAll(".bulk-tp-check:checked").length;o&&(o.textContent=`${c} de ${b} tercero(s) seleccionado(s)`,o.classList.toggle("hidden",b===0)),d&&(d.indeterminate=c>0&&c<b)};u==null||u.addEventListener("change",()=>{const b=u.checked;l==null||l.classList.toggle("hidden",!b),b||(v==null||v.classList.add("hidden"),g&&(g.innerHTML=""),f&&(f.textContent=""),o==null||o.classList.add("hidden"))}),n==null||n.addEventListener("click",async()=>{var s;const b=getInputVal("bulk-old-account").trim(),c=getInputVal("bulk-date-from"),i=getInputVal("bulk-date-to");if(!b||!c||!i)return showToast("Completa la cuenta origen y el rango de fechas antes de previsualizar","warning");f&&(f.textContent="Cargando terceros…"),v==null||v.classList.add("hidden"),o==null||o.classList.add("hidden"),g&&(g.innerHTML="");try{const t=await pb.send(`/api/gravy/bulk-replace-account/preview?oldCode=${encodeURIComponent(b)}&startDate=${encodeURIComponent(c)}&endDate=${encodeURIComponent(i)}`,{method:"GET"});if(!(t!=null&&t.success)){f&&(f.textContent=(t==null?void 0:t.message)||"Error al cargar terceros.");return}if(!((s=t.terceros)!=null&&s.length)){f&&(f.textContent="No se encontraron terceros con movimientos en ese período para la cuenta indicada.");return}g&&(g.innerHTML=t.terceros.map(e=>`
          <tr>
            <td style="text-align:center">
              <input type="checkbox" class="bulk-tp-check" value="${esc(e.id)}" checked style="cursor:pointer;accent-color:#2563EB">
            </td>
            <td><span class="font-mono text-xs" style="color:#1E40AF">${esc(e.doc_number||"—")}</span></td>
            <td>${esc(e.name||"Sin nombre")}</td>
            <td style="text-align:right"><span class="badge badge-blue">${e.line_count}</span></td>
          </tr>
        `).join(""),g.querySelectorAll(".bulk-tp-check").forEach(e=>{e.addEventListener("change",()=>{const p=g.querySelectorAll(".bulk-tp-check"),m=g.querySelectorAll(".bulk-tp-check:checked");d&&(d.checked=m.length===p.length,d.indeterminate=m.length>0&&m.length<p.length),C()})})),f&&(f.textContent=`${t.total} tercero(s) encontrado(s) con movimientos.`),d&&(d.checked=!0,d.indeterminate=!1),v==null||v.classList.remove("hidden"),C()}catch(t){f&&(f.textContent=`Error: ${t.message}`),showToast("No se pudo cargar la lista de terceros","error")}}),d==null||d.addEventListener("change",()=>{const b=d.checked;document.querySelectorAll(".bulk-tp-check").forEach(c=>{c.checked=b}),C()}),(y=$("#btn-bulk-replace-execute"))==null||y.addEventListener("click",async()=>{const b=getInputVal("bulk-old-account").trim(),c=getInputVal("bulk-new-account").trim(),i=getInputVal("bulk-date-from"),s=getInputVal("bulk-date-to"),t=(u==null?void 0:u.checked)??!1;if(!b||!c||!i||!s)return showToast("Por favor completa todos los campos","warning");if(t){const e=Array.from(document.querySelectorAll(".bulk-tp-check:checked")).map(_=>_.value).filter(_=>_);if(!e.length)return showToast("Selecciona al menos un tercero de la lista antes de ejecutar","warning");const p=e.length,m=document.querySelectorAll(".bulk-tp-check").length,x=p===m?`<strong>todos los ${p}</strong> tercero(s)`:`<strong>${p}</strong> de ${m} tercero(s)`;confirmDialog("Confirmar Reemplazo por Tercero(s)",`¿Reasignar ${x} de la cuenta <strong>${esc(b)}</strong>
         a la cuenta <strong>${esc(c)}</strong>
         en el período del <strong>${i}</strong> al <strong>${s}</strong>?
         <br><br>Los demás terceros de la cuenta <strong>permanecerán intactos</strong>.
         <br>Esta acción no se puede deshacer automáticamente.`,async()=>{try{showToast("Procesando reemplazo filtrado por tercero(s)…","info");const _=await pb.send("/api/gravy/bulk-replace-account-by-third-party",{method:"POST",body:JSON.stringify({oldAccountCode:b,newAccountCode:c,startDate:i,endDate:s,thirdPartyIds:e}),headers:{"Content-Type":"application/json"}});_!=null&&_.success?(closeModal(),showToast(_.message,"success")):showToast(_.message||"Ocurrió un error inesperado","error")}catch(_){showToast(_.message||"Error al ejecutar el reemplazo por tercero","error")}})}else confirmDialog("Confirmar Reemplazo Masivo",`¿Reemplazar la cuenta <strong>${esc(b)}</strong> por la cuenta
         <strong>${esc(c)}</strong> en el lapso del
         <strong>${i}</strong> al <strong>${s}</strong>?
         <br><br>Esta acción moverá los movimientos de <strong>todos los terceros</strong> de la cuenta.
         No se puede deshacer de forma automática.`,async()=>{try{showToast("Procesando reemplazo en lote…","info");const e=await pb.send("/api/gravy/bulk-replace-account",{method:"POST",body:JSON.stringify({oldAccountCode:b,newAccountCode:c,startDate:i,endDate:s}),headers:{"Content-Type":"application/json"}});e&&e.success?(closeModal(),showToast(e.message,"success")):showToast(e.message||"Ocurrió un error inesperado","error")}catch(e){showToast(e.message||"Error al ejecutar el reemplazo","error")}})})}async function Dt(){if(!(requireRole("admin")||requireRole("superadmin"))){showToast("Acceso denegado: Se requiere rol Administrador o Superadmin.","error");return}openModal('<i class="fas fa-user-pen mr-2" style="color:#4F46E5"></i>Reasignación masiva de terceros',`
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
    `,!1);const l=$("#bulk-tp-old-search"),n=$("#bulk-tp-old-id"),f=$("#bulk-tp-old-dropdown"),v=$("#bulk-tp-old-selected"),g=$("#bulk-tp-old-text"),d=$("#btn-bulk-tp-old-clear"),o=$("#bulk-tp-new-search"),C=$("#bulk-tp-new-id"),y=$("#bulk-tp-new-dropdown"),b=$("#bulk-tp-new-selected"),c=$("#bulk-tp-new-text"),i=$("#btn-bulk-tp-new-clear"),s=$("#bulk-tp-date-from"),t=$("#bulk-tp-date-to"),e=$("#bulk-tp-update-headers"),p=$("#btn-bulk-tp-analyze"),m=$("#bulk-tp-analyze-status"),x=$("#bulk-tp-analysis-wrap"),_=$("#bulk-tp-dian-alert"),F=$("#bulk-tp-dian-count"),h=$("#bulk-tp-stat-accounts"),r=$("#bulk-tp-stat-lines"),A=$("#bulk-tp-stat-headers"),a=$("#bulk-tp-stat-debit"),w=$("#bulk-tp-accounts-tbody"),E=$("#bulk-tp-select-all-acc"),D=$("#bulk-tp-acc-sel-count"),k=$("#btn-bulk-tp-execute");let B=[];try{B=await API.getTerceros({})}catch{try{B=await pb.listAll("third_parties",{})}catch{}}const L=(N,I,S,R,M,T,j)=>{if(!N||!I||!S||!R||!M)return;let H=null;N.addEventListener("input",()=>{clearTimeout(H),H=setTimeout(()=>{const X=N.value.trim().toLowerCase();if(X.length<2){S.classList.add("hidden"),S.innerHTML="";return}const U=j?n==null?void 0:n.value:C==null?void 0:C.value,q=B.filter(O=>{if(O.id===U)return!1;const Y=String(O.name||"").toLowerCase(),K=String(O.doc_number||"").toLowerCase();return Y.includes(X)||K.includes(X)}).slice(0,15);if(!q.length){S.innerHTML='<div class="p-2.5 text-gray-400 text-center">No se encontraron terceros</div>',S.classList.remove("hidden");return}S.innerHTML=q.map(O=>`
          <div class="bulk-tp-item p-2 hover:bg-indigo-50 cursor-pointer border-b last:border-0 border-gray-100 flex items-center justify-between"
               data-id="${esc(O.id)}" data-doc="${esc(O.doc_number||"")}" data-name="${esc(O.name||"")}">
            <div>
              <span class="font-semibold text-gray-800">${esc(O.name||"Sin nombre")}</span>
              <span class="block text-[11px] text-gray-500 font-mono">NIT/Doc: ${esc(O.doc_number||"—")}</span>
            </div>
            <i class="fas fa-check text-indigo-600 text-xs opacity-0 hover:opacity-100"></i>
          </div>
        `).join(""),S.classList.remove("hidden"),S.querySelectorAll(".bulk-tp-item").forEach(O=>{O.addEventListener("click",()=>{const Y=O.getAttribute("data-id")||"",K=O.getAttribute("data-doc")||"",Q=O.getAttribute("data-name")||"";I.value=Y,M.textContent=`[${K}] ${Q}`,N.classList.add("hidden"),S.classList.add("hidden"),R.classList.remove("hidden"),P()})})},200)}),T==null||T.addEventListener("click",()=>{I.value="",N.value="",R.classList.add("hidden"),N.classList.remove("hidden"),N.focus(),P()})};L(l,n,f,v,g,d,!1),L(o,C,y,b,c,i,!0),document.addEventListener("click",N=>{!(f!=null&&f.contains(N.target))&&N.target!==l&&(f==null||f.classList.add("hidden")),!(y!=null&&y.contains(N.target))&&N.target!==o&&(y==null||y.classList.add("hidden"))});const P=()=>{x==null||x.classList.add("hidden"),m&&(m.textContent=""),w&&(w.innerHTML=""),k&&(k.disabled=!0)};s==null||s.addEventListener("change",P),t==null||t.addEventListener("change",P);const z=()=>{const N=document.querySelectorAll(".bulk-tp-acc-check").length,I=document.querySelectorAll(".bulk-tp-acc-check:checked").length;D&&(D.textContent=`${I} de ${N} cuenta(s) seleccionada(s) para reasignar`),E&&(E.indeterminate=I>0&&I<N),k&&(k.disabled=I===0)};p==null||p.addEventListener("click",async()=>{var M;const N=(n==null?void 0:n.value)||"",I=(C==null?void 0:C.value)||"",S=(s==null?void 0:s.value)||"",R=(t==null?void 0:t.value)||"";if(!N)return showToast("Selecciona el tercero de origen","warning");if(!I)return showToast("Selecciona el tercero de destino","warning");if(N===I)return showToast("El tercero origen y destino no pueden ser el mismo","warning");if(!S||!R)return showToast("Especifica el rango de fechas a analizar","warning");m&&(m.textContent="Analizando movimientos..."),P();try{const T=await pb.send(`/api/gravy/bulk-replace-third-party/preview?oldThirdPartyId=${encodeURIComponent(N)}&startDate=${S}&endDate=${R}`,{method:"GET"});if(!(T!=null&&T.success)){m&&(m.textContent=(T==null?void 0:T.message)||"Error al analizar movimientos.");return}const j=T.summary||{};if(h&&(h.textContent=String(j.total_accounts||0)),r&&(r.textContent=String(j.total_lines||0)),A&&(A.textContent=String(j.header_transactions||0)),a&&(a.textContent=fmt(j.total_debit||0)),j.electronic_dian_docs>0?(F&&(F.textContent=String(j.electronic_dian_docs)),_==null||_.classList.remove("hidden")):_==null||_.classList.add("hidden"),!((M=T.accounts)!=null&&M.length)&&!j.header_transactions){m&&(m.textContent="El tercero no tiene movimientos contables en el período indicado.");return}w&&(w.innerHTML=T.accounts.map(H=>`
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
        `).join(""),w.querySelectorAll(".bulk-tp-acc-check").forEach(H=>{H.addEventListener("change",()=>{const X=w.querySelectorAll(".bulk-tp-acc-check"),U=w.querySelectorAll(".bulk-tp-acc-check:checked");E&&(E.checked=U.length===X.length,E.indeterminate=U.length>0&&U.length<X.length),z()})})),E&&(E.checked=!0,E.indeterminate=!1),x==null||x.classList.remove("hidden"),m&&(m.textContent="Análisis completado. Revisa las cuentas antes de continuar."),z()}catch(T){m&&(m.textContent=`Error: ${T.message}`),showToast("No se pudo analizar los movimientos del tercero","error")}}),E==null||E.addEventListener("change",()=>{const N=E.checked;document.querySelectorAll(".bulk-tp-acc-check").forEach(I=>{I.checked=N}),z()}),k==null||k.addEventListener("click",()=>{const N=(n==null?void 0:n.value)||"",I=(C==null?void 0:C.value)||"",S=(s==null?void 0:s.value)||"",R=(t==null?void 0:t.value)||"",M=(e==null?void 0:e.checked)??!0,T=Array.from(document.querySelectorAll(".bulk-tp-acc-check:checked")).map(O=>O.value).filter(O=>O);if(!T.length)return showToast("Debes seleccionar al menos una cuenta contable","warning");const j=(g==null?void 0:g.textContent)||"Tercero Origen",H=(c==null?void 0:c.textContent)||"Tercero Destino",X=String(Math.floor(1e3+Math.random()*9e3));openModal('<i class="fas fa-shield-halved mr-2" style="color:#DC2626"></i>Doble confirmación de seguridad requerida',`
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
            <div><strong>Período contable:</strong> del ${S} al ${R}</div>
            <div><strong>Cuentas seleccionadas:</strong> ${T.length} cuenta(s) contable(s)</div>
            <div><strong>Actualizar comprobantes (encabezados):</strong> ${M?"SÍ":"NO"}</div>
          </div>

          <div class="p-3 rounded-xl border text-xs space-y-2" style="background:#FFFBEB;border-color:#FDE68A;color:#92400E">
            <p class="font-semibold">
              Para desbloquear el botón de confirmación, digita el siguiente código de seguridad:
              <span class="font-mono text-sm px-2 py-0.5 rounded font-bold ml-1" style="background:#FEF3C7;color:#B45309">${X}</span>
            </p>
            <input id="bulk-tp-security-code-input" class="form-input text-center font-mono font-bold text-base" placeholder="Escribe el código aquí..." maxlength="4" autocomplete="off">
          </div>
        </div>
      `,`
        <button class="btn btn-outline" onclick="closeModal()">Cancelar y Volver</button>
        <button class="btn btn-danger" id="btn-bulk-tp-final-confirm" style="background:#DC2626;border-color:#DC2626;color:#fff" disabled>
          <i class="fas fa-lock mr-1"></i> Confirmar y Reasignar Definitivamente
        </button>
      `,!1);const U=$("#bulk-tp-security-code-input"),q=$("#btn-bulk-tp-final-confirm");U==null||U.addEventListener("input",()=>{const O=U.value.trim()===X;q&&(q.disabled=!O,O?q.innerHTML='<i class="fas fa-unlock mr-1"></i> Confirmar y Reasignar Definitivamente':q.innerHTML='<i class="fas fa-lock mr-1"></i> Confirmar y Reasignar Definitivamente')}),q==null||q.addEventListener("click",async()=>{if((U==null?void 0:U.value.trim())!==X)return showToast("El código de seguridad no coincide","error");q.disabled=!0,q.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Reasignando movimientos...';try{const O={oldThirdPartyId:N,newThirdPartyId:I,startDate:S,endDate:R,accountIds:T,updateHeaders:M},Y=await pb.send("/api/gravy/bulk-replace-third-party",{method:"POST",body:JSON.stringify(O),headers:{"Content-Type":"application/json"}});Y!=null&&Y.success?(closeModal(),showToast(Y.message||"Reasignación de terceros completada con éxito","success",6e3)):(showToast(Y.message||"Ocurrió un error en la reasignación","error"),q&&(q.disabled=!1))}catch(O){showToast(O.message||"Error al ejecutar la reasignación","error"),q&&(q.disabled=!1)}})})}async function ct(){var g,d,o,C;if(!requireRole("superadmin")){showToast("Acceso denegado: Esta herramienta está restringida exclusivamente a usuarios Superadmin.","error");return}showToast("Cargando tipos de documentos...","info");let l=[];try{l=await pb.listAll("transaction_types",{sort:"code"})}catch(y){showToast("Error al cargar tipos de transacción: "+y.message,"error");return}const n=l.map(y=>{const b=y.prefix?` [${esc(y.prefix)}]`:"",c=y.numbering_mode==="period"?" [Mensual]":" [Continuo]",i=y.consecutive!==void 0?` (Último: ${y.consecutive})`:"";return`<option value="${esc(y.id)}" data-prefix="${esc(y.prefix||y.code||"")}" data-padding="${esc(y.padding||(y.numbering_mode==="period"?6:8))}" data-mode="${esc(y.numbering_mode||"continuous")}">${esc(y.code)} — ${esc(y.name)}${b}${c}${i}</option>`}).join(""),f=window.getColombiaFirstDayOfMonth(),v=window.getColombiaLastDayOfMonth();openModal("Auditoría y Corrección de Numeración (Superadmin)",`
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
              ${n}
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
            <input type="date" id="renum-date-from" class="form-input w-full" value="${f}">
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
    `,!0),(g=$("#renum-category"))==null||g.addEventListener("change",y=>{const b=y.target.value,c=$("#renum-tx-type-container"),i=$("#renum-mov-type-container"),s=$("#renum-mode-badge"),t=$("#renum-pad-digits");b==="transactions"?(c==null||c.classList.remove("hidden"),i==null||i.classList.add("hidden"),t&&(t.value="8")):(c==null||c.classList.add("hidden"),i==null||i.classList.remove("hidden"),s&&(s.innerHTML='<span class="badge badge-purple">Kardex Mensual</span>'),t&&(t.value="4"))}),(d=$("#renum-tx-type"))==null||d.addEventListener("change",y=>{var c;const b=(c=y.target.selectedOptions)==null?void 0:c[0];if(b){const i=b.getAttribute("data-prefix")||"",s=b.getAttribute("data-padding")||"8",t=b.getAttribute("data-mode")||"continuous",e=$("#renum-custom-prefix"),p=$("#renum-pad-digits"),m=$("#renum-mode-badge");e&&!e.value&&(e.placeholder=i),p&&(p.value=s),m&&(t==="period"?m.innerHTML='<span class="badge badge-purple text-[10px]"><i class="fas fa-calendar-days mr-1"></i>Modo: Mensual</span>':m.innerHTML='<span class="badge badge-blue text-[10px]"><i class="fas fa-arrow-down-1-9 mr-1"></i>Modo: Continuo</span>')}}),(o=$("#btn-renum-run-preview"))==null||o.addEventListener("click",async()=>{const y=getInputVal("renum-category"),b=getInputVal("renum-tx-type"),c=getInputVal("renum-mov-type"),i=getInputVal("renum-date-from").trim(),s=getInputVal("renum-date-to").trim(),t=getInputVal("renum-mode"),e=parseInt(getInputVal("renum-new-start").trim()||"1",10),p=parseInt(getInputVal("renum-pad-digits").trim()||"8",10),m=getInputVal("renum-custom-prefix").trim();if(y==="transactions"&&!b)return showToast("Debes seleccionar un tipo de transacción","warning");if(!i||!s)return showToast("Debes definir la fecha inicial y final del lapso","warning");try{showToast("Consultando documentos para previsualización...","info");const x=await fetch(`${pb.baseUrl}/api/gravy/renumber-transactions`,{method:"POST",body:JSON.stringify({mode:"preview",category:y,txTypeId:b,movType:c,startDate:i,endDate:s,numberingMode:t,newStartConsecutive:e,padDigits:p,customPrefix:m}),headers:{"Content-Type":"application/json",Authorization:pb.authToken||""}}),_=await x.json(),F=$("#renum-preview-box"),h=$("#renum-preview-summary"),r=$("#renum-preview-table-container"),A=$("#btn-renumber-tx-execute");if(!x.ok||!_.success){showToast(_.message||"Error al obtener la previsualización","error"),F==null||F.classList.add("hidden"),A&&(A.disabled=!0);return}if(_.count===0){showToast(_.message||"No se encontraron documentos en el lapso seleccionado.","info"),F==null||F.classList.add("hidden"),A&&(A.disabled=!0);return}F==null||F.classList.remove("hidden"),A&&(A.disabled=!1);const a=_.anomaliesCount>0?`<span class="badge badge-red text-[11px]"><i class="fas fa-triangle-exclamation mr-1"></i>${_.anomaliesCount} anomalías detectadas</span>`:'<span class="badge badge-green text-[11px]"><i class="fas fa-check mr-1"></i>Secuencia ordenada</span>',w=_.numberingMode==="period"?`<span class="badge badge-purple text-[10px]">Modo Aplicado: MENSUAL (${(_.monthsInvolved||[]).join(", ")})</span>`:'<span class="badge badge-blue text-[10px]">Modo Aplicado: CONTINUO</span>';if(h&&(h.innerHTML=`
          <div class="flex items-center gap-2">
            <span>Total: <strong>${_.count}</strong> | Nuevo Rango: <code class="text-purple-700 font-bold">${_.firstNewNumber} ... ${_.lastNewNumber}</code></span>
            ${w}
          </div>
          <div>${a}</div>
        `),r){const E=(_.preview||[]).slice(0,60).map(D=>{const k=D.isAnomalous?"bg-red-50 text-red-900 font-semibold":"hover:bg-gray-50",B=D.isAnomalous?'<span class="badge badge-red text-[9px] ml-1">Anomalía</span>':"";return`
            <tr class="${k} border-b border-gray-100 text-xs">
              <td class="p-1.5 font-mono">${esc(D.date)}</td>
              <td class="p-1.5 font-mono font-bold text-gray-500">${esc(D.periodTag||"")}</td>
              <td class="p-1.5 font-mono ${D.isAnomalous?"text-red-600":"text-gray-600"}">${esc(D.oldNumber)}${B}</td>
              <td class="p-1.5 font-mono font-bold text-green-700"><i class="fas fa-arrow-right text-[10px] mr-1 text-gray-400"></i>${esc(D.newNumber)}</td>
              <td class="p-1.5 text-gray-600 truncate max-w-[200px]" title="${esc(D.description)}">${esc(D.description)}</td>
            </tr>
          `}).join("");r.innerHTML=`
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
              ${E}
            </tbody>
          </table>
          ${_.count>60?`<p class="text-[10px] text-gray-400 text-center pt-2">Mostrando los primeros 60 de ${_.count} documentos coincidentes...</p>`:""}
        `}showToast(`Se identificaron ${_.count} documentos (${_.anomaliesCount} con anomalías). Modo: ${_.numberingMode==="period"?"Mensual":"Continuo"}.`,"info")}catch(x){showToast(x.message||"Error al procesar la previsualización","error")}}),(C=$("#btn-renumber-tx-execute"))==null||C.addEventListener("click",async()=>{var _;const y=getInputVal("renum-category"),b=getInputVal("renum-tx-type"),c=getInputVal("renum-mov-type"),i=getInputVal("renum-date-from").trim(),s=getInputVal("renum-date-to").trim(),t=getInputVal("renum-mode"),e=parseInt(getInputVal("renum-new-start").trim()||"1",10),p=parseInt(getInputVal("renum-pad-digits").trim()||"8",10),m=getInputVal("renum-custom-prefix").trim(),x=((_=$("#renum-sync-docs"))==null?void 0:_.checked)??!0;confirmDialog("Confirmar Corrección Definitiva de Numeración",`¿Estás completamente seguro de aplicar la corrección de consecutivos?<br><br>
       - <strong>Categoría:</strong> ${y==="transactions"?"Comprobantes Contables":"Movimientos de Inventario"}<br>
       - <strong>Lapso:</strong> ${i} al ${s}<br>
       - <strong>Modalidad:</strong> ${t==="period"?"Mensual (AAAAMM)":t==="continuous"?"Continuo":"Según configuración del tipo"}<br>
       - <strong>Consecutivo Inicial:</strong> ${e}<br>
       - <strong>Sincronización de Documentos:</strong> ${x?"Sí (Facturas y Almacén)":"No"}<br><br>
       <span class="text-red-600 font-semibold">Esta acción modificará los números permanentemente en la base de datos y quedará registrada en auditoría.</span>`,async()=>{try{showToast("Aplicando corrección y renumeración masiva en el servidor...","info");const F=await fetch(`${pb.baseUrl}/api/gravy/renumber-transactions`,{method:"POST",body:JSON.stringify({mode:"execute",category:y,txTypeId:b,movType:c,startDate:i,endDate:s,numberingMode:t,newStartConsecutive:e,padDigits:p,customPrefix:m,syncRelatedDocs:x}),headers:{"Content-Type":"application/json",Authorization:pb.authToken||""}}),h=await F.json();F.ok&&h&&h.success?(closeModal(),showToast(h.message,"success",8e3),oe()):showToast(h&&h.message||"Error al ejecutar la renumeración","error")}catch(F){showToast(F.message||"Error de conexión al renumerar","error")}})})}async function lt(){if(!requireRole("superadmin")){showToast("Solo los usuarios SUPERADMIN pueden acceder a la renumeración de referencias","error");return}showToast("Cargando catálogo de productos...","info");let u=[],l={auto_code:!0,prefix:"",consecutive:1,digits:4};try{const[L,P]=await Promise.all([window.API.getProducts({activeOnly:!1}),window.API.getSetting("product_config_v1").catch(()=>null)]);if(u=L||[],P)try{l=JSON.parse(P)}catch{}}catch(L){showToast("Error al cargar productos: "+L.message,"error");return}if(!u.length){showToast("No hay productos registrados en el sistema","warning");return}const n=new Set;u.forEach(L=>{L.categoria&&String(L.categoria).trim()&&n.add(String(L.categoria).trim())});const v=Array.from(n).sort().map(L=>`<option value="${esc(L)}">${esc(L)}</option>`).join(""),g=l.prefix||"",d=l.digits!==void 0?l.digits:4;let o=[];openModal("Renumeración Masiva de Referencias (Superadmin)",`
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
            <input type="text" id="renum-prod-prefix" class="form-input w-full" placeholder="Ej: REF-, P-, o vacío" value="${esc(g)}">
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
    `);const C=document.getElementById("renum-prod-prefix"),y=document.getElementById("renum-prod-start-num"),b=document.getElementById("renum-prod-digits"),c=document.getElementById("renum-prod-limit"),i=document.getElementById("renum-prod-all"),s=document.getElementById("renum-prod-sort"),t=document.getElementById("renum-prod-category"),e=document.getElementById("renum-prod-status"),p=document.getElementById("btn-renum-prod-generate-preview"),m=document.getElementById("btn-renum-prod-download-csv"),x=document.getElementById("renum-prod-preview-wrap"),_=document.getElementById("renum-prod-exec-panel"),F=document.getElementById("renum-preview-tbody"),h=document.getElementById("renum-kpi-count"),r=document.getElementById("renum-kpi-range"),A=document.getElementById("renum-kpi-validation"),a=document.getElementById("renum-preview-table-count"),w=document.getElementById("renum-next-consecutive-lbl"),E=document.getElementById("renum-confirm-text"),D=document.getElementById("renum-sync-consecutive"),k=document.getElementById("btn-renum-prod-execute");i==null||i.addEventListener("change",()=>{i.checked?(c.disabled=!0,c.value=String(u.length)):(c.disabled=!1,c.value="700")});function B(){const L=C.value.trim(),P=Math.max(1,parseInt(y.value,10)||1),z=parseInt(b.value,10)||0,N=i.checked?u.length:Math.max(1,parseInt(c.value,10)||u.length),I=s.value,S=t.value,R=e.value;let M=u.filter(O=>!(R==="active_only"&&!O.active||S&&O.categoria!==S));M.sort((O,Y)=>{if(I==="name_asc")return String(O.name||"").localeCompare(String(Y.name||""),"es",{sensitivity:"base"});if(I==="category_name"){const K=String(O.categoria||"").localeCompare(String(Y.categoria||""),"es",{sensitivity:"base"});return K!==0?K:String(O.name||"").localeCompare(String(Y.name||""),"es",{sensitivity:"base"})}else return I==="created_asc"?String(O.created||"").localeCompare(String(Y.created||"")):String(O.code||"").localeCompare(String(Y.code||""),"es",{numeric:!0,sensitivity:"base"})});const T=M.slice(0,N);if(!T.length){showToast("Ningún producto coincide con los filtros especificados","warning");return}const j=[],H=new Set;let X=0;for(let O=0;O<T.length;O++){const Y=T[O],K=P+O,Q=z>0?String(K).padStart(z,"0"):String(K),W=`${L}${Q}`;H.has(W)&&X++,H.add(W),j.push({id:Y.id,oldCode:Y.code||"—",newCode:W,name:Y.name||"Sin Nombre",categoria:Y.categoria||"Sin Categoría",type:Y.type||"BIEN",active:!!Y.active})}o=j,h.textContent=`${j.length} productos`,j.length>0?r.textContent=`${j[0].newCode}  →  ${j[j.length-1].newCode}`:r.textContent="—",X>0?A.innerHTML=`<span class="text-red-600 font-bold"><i class="fas fa-circle-exclamation mr-1"></i> ${X} Código(s) duplicado(s)</span>`:A.innerHTML='<span class="text-emerald-600 font-bold"><i class="fas fa-circle-check mr-1"></i> Códigos únicos (0 conflictos)</span>',a.textContent=`${j.length} items asignados`;const U=P+j.length;w.textContent=String(U);let q="";j.forEach((O,Y)=>{const Q=O.oldCode!==O.newCode?"font-bold text-purple-700 bg-purple-50/50":"text-gray-600";q+=`
        <tr class="hover:bg-gray-50 transition-colors">
          <td class="px-3 py-1.5 text-gray-400 font-mono">${Y+1}</td>
          <td class="px-3 py-1.5 font-mono text-gray-700 font-medium">${esc(O.oldCode)}</td>
          <td class="px-3 py-1.5 font-mono ${Q}">${esc(O.newCode)}</td>
          <td class="px-3 py-1.5 font-medium text-gray-900 truncate max-w-[220px]" title="${esc(O.name)}">${esc(O.name)}</td>
          <td class="px-3 py-1.5 text-gray-500">${esc(O.categoria)}</td>
          <td class="px-3 py-1.5"><span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${O.type==="BIEN"?"bg-blue-100 text-blue-800":"bg-emerald-100 text-emerald-800"}">${esc(O.type)}</span></td>
          <td class="px-3 py-1.5"><span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${O.active?"bg-green-100 text-green-800":"bg-gray-100 text-gray-600"}">${O.active?"Activo":"Inactivo"}</span></td>
        </tr>
      `}),F.innerHTML=q,x.classList.remove("hidden"),_.classList.remove("hidden"),m.disabled=!1,showToast(`Vista previa generada con éxito (${j.length} productos)`,"success")}p==null||p.addEventListener("click",B),m==null||m.addEventListener("click",()=>{if(!o.length)return;const L=["#","ID_PocketBase","Codigo_Actual","Nuevo_Codigo","Nombre_Producto","Categoria","Tipo","Estado"],P=o.map((M,T)=>[T+1,M.id,`"${M.oldCode.replace(/"/g,'""')}"`,`"${M.newCode.replace(/"/g,'""')}"`,`"${M.name.replace(/"/g,'""')}"`,`"${M.categoria.replace(/"/g,'""')}"`,M.type,M.active?"Activo":"Inactivo"]),z="\uFEFF"+[L.join(","),...P.map(M=>M.join(","))].join(`\r
`),N=new Blob([z],{type:"text/csv;charset=utf-8;"}),I=URL.createObjectURL(N),S=document.createElement("a"),R=new Date().toISOString().slice(0,10);S.setAttribute("href",I),S.setAttribute("download",`Mapeo_Renumeracion_Referencias_${R}.csv`),document.body.appendChild(S),S.click(),document.body.removeChild(S),URL.revokeObjectURL(I),showToast("Archivo CSV de equivalencias descargado","info")}),E==null||E.addEventListener("input",()=>{E.value.trim().toUpperCase()==="RENUMERAR"&&o.length>0?k.disabled=!1:k.disabled=!0}),k==null||k.addEventListener("click",async()=>{if(!o.length){showToast("Primero genera la vista previa de la renumeración","warning");return}if(E.value.trim().toUpperCase()!=="RENUMERAR"){showToast("Debes escribir RENUMERAR para confirmar la operación","warning");return}const L=Math.max(1,parseInt(y.value,10)||1),P=C.value.trim(),z=parseInt(b.value,10)||0,N=L+o.length,I=D.checked;k.disabled=!0,k.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Aplicando cambios...';try{const S={items:o.map(M=>({id:M.id,newCode:M.newCode,oldCode:M.oldCode})),updateConsecutive:I,nextConsecutive:N,prefix:P,digits:z},R=await window.API.bulkRenumberProducts(S,(M,T,j)=>{k.innerHTML=`<i class="fas fa-spinner fa-spin mr-1"></i> ${j} (${M}/${T})...`});showToast((R==null?void 0:R.message)||"Renumeración masiva aplicada exitosamente","success"),setTimeout(()=>{closeModal()},1200)}catch(S){showToast("Error al ejecutar la renumeración: "+(S.message||S),"error"),k.disabled=!1,k.innerHTML='<i class="fas fa-bolt mr-1"></i> Aplicar Renumeración Masiva'}})}async function dt(){var m,x,_,F;const u=String(((m=pb.currentUser)==null?void 0:m.role)||"").toLowerCase().trim(),l=u==="superadmin"||requireRole("superadmin");if(!(l||u==="admin"||u==="contador"||requireRole("admin")||requireRole("contador"))){showToast("Acceso denegado: Se requiere perfil Contador, Administrador o Superadmin.","error");return}let f=[],v=[],g=[];try{[f,v,g]=await Promise.all([pb.listAll("branches",{sort:"name"}),pb.listAll("cost_centers",{sort:"code"}),pb.listAll("transaction_types",{sort:"code"})])}catch(h){showToast("Error cargando catálogos de sucursales/centros de costo: "+((h==null?void 0:h.message)||h),"error");return}const d=f.filter(h=>h.active!==!1).map(h=>`<option value="${esc(h.id)}">${esc((h.code?h.code+" - ":"")+(h.name||h.id))}</option>`).join(""),o=f.map(h=>`<option value="${esc(h.id)}">${esc((h.code?h.code+" - ":"")+(h.name||h.id))}</option>`).join(""),C=v.filter(h=>h.active!==!1).map(h=>`<option value="${esc(h.id)}">${esc((h.code?h.code+" - ":"")+(h.name||h.id))}</option>`).join(""),y=v.map(h=>`<option value="${esc(h.id)}">${esc((h.code?h.code+" - ":"")+(h.name||h.id))}</option>`).join(""),b=g.map(h=>`<option value="${esc(h.id)}">${esc((h.code?h.code+" - ":"")+(h.name||h.id))}</option>`).join(""),c=new Date().toISOString().slice(0,10),i=c.slice(0,8)+"01";openModal('<i class="fas fa-code-branch mr-2" style="color:#0D9488"></i>Ajuste y Reasignación Masiva de Sucursal y Centro de Costo',`
      <div class="space-y-4 text-sm" style="color:#374151">
        <p class="text-xs" style="color:#4B5563;line-height:1.5">
          Filtra grupos de comprobantes contables (por ejemplo, documentos que quedaron <strong>sin sucursal</strong> o con un centro de costo errado), selecciona los registros en la tabla y reasigna la <strong>Sucursal</strong> y/o el <strong>Centro de Costo</strong> de forma segura.
        </p>

        <!-- ── Panel de Filtros ── -->
        <div class="p-3.5 rounded-xl border space-y-3" style="background:#F8FAFC;border-color:#E2E8F0">
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Fecha Desde</label>
              <input id="bcc-filter-date-from" type="date" class="form-input text-xs" value="${i}">
            </div>
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Fecha Hasta</label>
              <input id="bcc-filter-date-to" type="date" class="form-input text-xs" value="${c}">
            </div>
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Tipo de Comprobante</label>
              <select id="bcc-filter-tx-type" class="form-input text-xs">
                <option value="">Todos los tipos</option>
                ${b}
              </select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Estado</label>
              <select id="bcc-filter-status" class="form-input text-xs">
                <option value="non_voided" selected>Activos y Borradores (sin anulados)</option>
                <option value="active">Solo Activos</option>
                <option value="draft">Solo Borradores</option>
                <option value="all">Todos (incl. Anulados)</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Sucursal Actual</label>
              <select id="bcc-filter-branch" class="form-input text-xs">
                <option value="__EMPTY__" selected>⚠ Sin sucursal asignada</option>
                <option value="">Cualquier sucursal</option>
                ${o}
              </select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Centro de Costo Actual</label>
              <select id="bcc-filter-cc" class="form-input text-xs">
                <option value="">Cualquier centro de costo</option>
                <option value="__EMPTY__">⚠ Sin centro de costo</option>
                ${y}
              </select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Consecutivo (Desde / Hasta)</label>
              <div class="flex gap-1.5">
                <input id="bcc-filter-num-from" type="text" class="form-input text-xs" placeholder="Desde">
                <input id="bcc-filter-num-to" type="text" class="form-input text-xs" placeholder="Hasta">
              </div>
            </div>
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Búsqueda rápida</label>
              <input id="bcc-filter-search" type="text" class="form-input text-xs" placeholder="Número, tercero o detalle...">
            </div>
          </div>

          <div class="flex items-center justify-between gap-3 pt-1">
            <span id="bcc-preview-status" class="text-xs" style="color:#64748B">Configura los filtros y presiona Previsualizar.</span>
            <button type="button" id="btn-bcc-preview" class="btn btn-outline btn-sm" style="border-color:#0D9488;color:#0D9488">
              <i class="fas fa-magnifying-glass mr-1"></i> Previsualizar documentos
            </button>
          </div>
        </div>

        <!-- ── Resumen y Alertas ── -->
        <div id="bcc-results-wrap" class="hidden space-y-3">
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
            <div class="p-2 rounded-lg border bg-white">
              <div class="text-[11px] text-gray-500">Documentos</div>
              <div id="bcc-kpi-docs" class="font-bold text-sm text-gray-900">0</div>
            </div>
            <div class="p-2 rounded-lg border" style="background:#FEF2F2;border-color:#FECACA">
              <div class="text-[11px]" style="color:#991B1B">Sin Sucursal</div>
              <div id="bcc-kpi-no-branch" class="font-bold text-sm" style="color:#DC2626">0</div>
            </div>
            <div class="p-2 rounded-lg border" style="background:#FFFBEB;border-color:#FDE68A">
              <div class="text-[11px]" style="color:#92400E">Líneas sin C.C.</div>
              <div id="bcc-kpi-no-cc" class="font-bold text-sm" style="color:#D97706">0</div>
            </div>
            <div class="p-2 rounded-lg border" style="background:#F3F4F6;border-color:#D1D5DB">
              <div class="text-[11px] text-gray-600">Período Cerrado</div>
              <div id="bcc-kpi-closed" class="font-bold text-sm text-gray-800">0</div>
            </div>
            <div class="p-2 rounded-lg border" style="background:#EFF6FF;border-color:#BFDBFE">
              <div class="text-[11px]" style="color:#1E40AF">Docs. DIAN</div>
              <div id="bcc-kpi-dian" class="font-bold text-sm" style="color:#2563EB">0</div>
            </div>
          </div>

          <div id="bcc-dian-alert" class="hidden p-2.5 rounded-lg text-xs flex gap-2 items-start" style="background:#EFF6FF;border:1px solid #BFDBFE;color:#1E40AF">
            <i class="fas fa-circle-info mt-0.5"></i>
            <div>
              <strong>Documentos Electrónicos DIAN:</strong> Algunos comprobantes seleccionados corresponden a documentos transmitidos a la DIAN. Reasignar su sucursal o centro de costo interno no altera los valores fiscales ni el XML/CUFE validado.
            </div>
          </div>

          <div id="bcc-closed-alert" class="hidden p-2.5 rounded-lg text-xs flex gap-2 items-start" style="background:#FEF2F2;border:1px solid #FECACA;color:#991B1B">
            <i class="fas fa-lock mt-0.5"></i>
            <div>
              <strong>Períodos Contables Cerrados:</strong> Hay documentos en períodos cerrados. Por normativa contable serán omitidos automáticamente${l?" a menos que marques la casilla de autorización Superadmin":""}.
            </div>
          </div>

          <!-- ── Tabla de Previsualización ── -->
          <div class="border rounded-xl overflow-hidden" style="border-color:#E5E7EB">
            <div class="flex items-center justify-between px-3 py-2 text-xs border-b" style="background:#F9FAFB;border-color:#E5E7EB">
              <label class="flex items-center gap-2 cursor-pointer font-semibold" style="color:#0D2137">
                <input type="checkbox" id="bcc-select-all" style="accent-color:#0D9488;width:15px;height:15px">
                <span>Seleccionar todos los visibles</span>
              </label>
              <span id="bcc-selected-count" class="font-semibold" style="color:#0D9488">0 seleccionados</span>
            </div>
            <div class="max-h-64 overflow-y-auto">
              <table class="w-full text-xs border-collapse">
                <thead style="background:#F3F4F6;position:sticky;top:0;z-index:1">
                  <tr class="text-left text-gray-600 border-b">
                    <th class="p-2 w-8"></th>
                    <th class="p-2">Fecha</th>
                    <th class="p-2">Comprobante</th>
                    <th class="p-2">Tercero / Detalle</th>
                    <th class="p-2">Sucursal Actual</th>
                    <th class="p-2">Centro de Costo</th>
                    <th class="p-2">Control</th>
                  </tr>
                </thead>
                <tbody id="bcc-table-body" class="divide-y divide-gray-100"></tbody>
              </table>
            </div>
          </div>

          <!-- ── Panel de Destino y Opciones ── -->
          <div class="p-3.5 rounded-xl border space-y-3" style="background:#F0FDFA;border-color:#99F6E4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="form-group mb-0">
                <label class="form-label text-xs font-semibold" style="color:#0F766E">
                  <i class="fas fa-building mr-1"></i>Nueva Sucursal Destino (Opcional)
                </label>
                <select id="bcc-target-branch" class="form-input text-xs">
                  <option value="">— No modificar sucursal —</option>
                  ${d}
                </select>
              </div>
              <div class="form-group mb-0">
                <label class="form-label text-xs font-semibold" style="color:#0F766E">
                  <i class="fas fa-sitemap mr-1"></i>Nuevo Centro de Costo Destino (Opcional)
                </label>
                <select id="bcc-target-cc" class="form-input text-xs">
                  <option value="">— No modificar centro de costo —</option>
                  ${C}
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <label class="font-semibold block mb-1" style="color:#115E59">Alcance sobre líneas contables (tx_lines):</label>
                <select id="bcc-apply-mode" class="form-input text-xs">
                  <option value="empty_or_filtered" selected>Solo líneas vacías o que coincidan con el filtro actual</option>
                  <option value="all_lines">Todas las líneas de los documentos seleccionados</option>
                </select>
              </div>
              <div class="flex flex-col justify-center gap-1.5 pt-2 md:pt-4">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" id="bcc-sync-source" checked style="accent-color:#0D9488;width:15px;height:15px">
                  <span>Sincronizar sucursal en documento origen vinculado</span>
                </label>
                ${l?`
                <label id="bcc-override-closed-wrap" class="hidden flex items-center gap-2 cursor-pointer" style="color:#991B1B">
                  <input type="checkbox" id="bcc-override-closed" style="accent-color:#DC2626;width:15px;height:15px">
                  <span class="font-semibold">Autorizar ajuste en períodos cerrados (Superadmin)</span>
                </label>
                `:""}
              </div>
            </div>
          </div>
        </div>
      </div>
    `,`
      <button type="button" class="btn btn-outline" onclick="closeModal()">Cerrar</button>
      <button type="button" class="btn btn-primary" id="btn-bcc-execute" disabled style="background:#0D9488;border-color:#0D9488;color:#fff">
        <i class="fas fa-check-double mr-1"></i> Aplicar Reasignación
      </button>
    `,!0);let s=[];const t=new Set,e=()=>{const h=$("#bcc-selected-count"),r=$("#btn-bcc-execute"),A=$("#bcc-select-all");h&&(h.textContent=`${t.size} seleccionado(s)`),r&&(r.disabled=t.size===0),A&&(A.checked=s.length>0&&t.size===s.length,A.indeterminate=t.size>0&&t.size<s.length)},p=async()=>{var I,S,R,M,T,j,H,X,U,q,O,Y;const h=$("#bcc-preview-status"),r=$("#btn-bcc-preview"),A=$("#bcc-results-wrap"),a=$("#bcc-table-body"),w=((I=$("#bcc-filter-date-from"))==null?void 0:I.value)||"",E=((S=$("#bcc-filter-date-to"))==null?void 0:S.value)||"",D=((R=$("#bcc-filter-tx-type"))==null?void 0:R.value)||"",k=((M=$("#bcc-filter-status"))==null?void 0:M.value)||"non_voided",B=((T=$("#bcc-filter-branch"))==null?void 0:T.value)||"",L=((j=$("#bcc-filter-cc"))==null?void 0:j.value)||"",P=((H=$("#bcc-filter-num-from"))==null?void 0:H.value.trim())||"",z=((X=$("#bcc-filter-num-to"))==null?void 0:X.value.trim())||"",N=((U=$("#bcc-filter-search"))==null?void 0:U.value.trim())||"";if(w&&E&&w>E){showToast("La fecha inicial no puede ser posterior a la fecha final","warning");return}r&&(r.disabled=!0),h&&(h.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i>Consultando comprobantes...');try{const K=new URLSearchParams({startDate:w,endDate:E,txTypeId:D,status:k,currentBranchId:B,currentCostCenterId:L,numberFrom:P,numberTo:z,search:N}),Q=await pb.send(`/api/gravy/bulk-assign-branch-cc/preview?${K.toString()}`,{method:"GET"});s=Array.isArray(Q.items)?Q.items:[],t.clear();const W=Q.summary||{};$("#bcc-kpi-docs")&&($("#bcc-kpi-docs").textContent=String(Q.total_matching??s.length)),$("#bcc-kpi-no-branch")&&($("#bcc-kpi-no-branch").textContent=String(W.docs_without_branch??0)),$("#bcc-kpi-no-cc")&&($("#bcc-kpi-no-cc").textContent=String(W.lines_without_cc??0)),$("#bcc-kpi-closed")&&($("#bcc-kpi-closed").textContent=String(W.closed_period_docs??0)),$("#bcc-kpi-dian")&&($("#bcc-kpi-dian").textContent=String(W.dian_docs??0)),(q=$("#bcc-dian-alert"))==null||q.classList.toggle("hidden",!(W.dian_docs>0)),(O=$("#bcc-closed-alert"))==null||O.classList.toggle("hidden",!(W.closed_period_docs>0)),(Y=$("#bcc-override-closed-wrap"))==null||Y.classList.toggle("hidden",!(W.closed_period_docs>0)),A&&A.classList.remove("hidden"),h&&(h.textContent=Q.truncated?`Mostrando los primeros ${s.length} de ${Q.total_matching} documentos encontrados.`:`${s.length} documento(s) encontrado(s).`),a&&(s.length===0?a.innerHTML='<tr><td colspan="7" class="p-4 text-center text-gray-400">No se encontraron comprobantes con los filtros seleccionados.</td></tr>':(a.innerHTML=s.map(V=>{const pe=V.header_missing_branch?'<span class="px-1.5 py-0.5 rounded bg-red-100 text-red-700 font-semibold">Sin sucursal</span>':`<span class="text-gray-800">${esc(V.branch_name||V.branch_id)}</span>`,ne=V.lines_without_branch>0?`<div class="text-[10px] text-red-600">${V.lines_without_branch}/${V.total_lines} lín. sin suc.</div>`:"",se=V.cost_centers_summary?`<span class="text-gray-800">${esc(V.cost_centers_summary)}</span>`:'<span class="text-gray-400 italic">Sin C.C.</span>',we=V.lines_without_cc>0?`<div class="text-[10px] text-amber-600">${V.lines_without_cc}/${V.total_lines} lín. sin C.C.</div>`:"",te=[];return V.is_closed_period&&te.push('<span class="px-1.5 py-0.5 rounded bg-gray-200 text-gray-800 font-semibold" title="Período contable cerrado"><i class="fas fa-lock mr-0.5"></i>Cerrado</span>'),V.is_dian_doc&&te.push('<span class="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 font-semibold" title="Documento electrónico DIAN">DIAN</span>'),V.linked_source&&te.push(`<span class="px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200" title="Origen vinculado">${esc(V.linked_source)}</span>`),String(V.status||"").toLowerCase()==="voided"?te.push('<span class="px-1.5 py-0.5 rounded bg-red-100 text-red-700">Anulado</span>'):String(V.status||"").toLowerCase()==="draft"&&te.push('<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">Borrador</span>'),`
              <tr class="hover:bg-teal-50/40">
                <td class="p-2 text-center">
                  <input type="checkbox" class="bcc-row-cb" data-id="${esc(V.id)}" style="accent-color:#0D9488;width:14px;height:14px">
                </td>
                <td class="p-2 whitespace-nowrap font-mono">${esc(V.date)}</td>
                <td class="p-2 whitespace-nowrap">
                  <div class="font-semibold text-gray-900">${esc((V.tx_type_code?V.tx_type_code+"-":"")+V.number)}</div>
                  <div class="text-[10px] text-gray-500">${esc(V.tx_type_name)}</div>
                </td>
                <td class="p-2 max-w-[200px]">
                  <div class="font-medium text-gray-800 truncate" title="${esc(V.third_party_name)}">${esc(V.third_party_name||"—")}</div>
                  <div class="text-[10px] text-gray-500 truncate" title="${esc(V.description)}">${esc(V.description||"")}</div>
                </td>
                <td class="p-2">${pe}${ne}</td>
                <td class="p-2">${se}${we}</td>
                <td class="p-2"><div class="flex flex-wrap gap-1">${te.join("")}</div></td>
              </tr>
            `}).join(""),a.querySelectorAll(".bcc-row-cb").forEach(V=>{V.addEventListener("change",pe=>{const ne=pe.target,se=ne.dataset.id||"";se&&(ne.checked?t.add(se):t.delete(se),e())})}))),e()}catch(K){showToast("Error al previsualizar: "+((K==null?void 0:K.message)||K),"error"),h&&(h.textContent="Error al consultar documentos.")}finally{r&&(r.disabled=!1)}};(x=$("#btn-bcc-preview"))==null||x.addEventListener("click",p),(_=$("#bcc-select-all"))==null||_.addEventListener("change",h=>{const r=h.target.checked;t.clear(),document.querySelectorAll("#bcc-table-body .bcc-row-cb").forEach(A=>{const a=A;a.checked=r,r&&a.dataset.id&&t.add(a.dataset.id)}),e()}),(F=$("#btn-bcc-execute"))==null||F.addEventListener("click",async()=>{var B,L,P,z,N,I,S,R;if(t.size===0){showToast("Selecciona al menos un documento de la tabla","warning");return}const h=((B=$("#bcc-target-branch"))==null?void 0:B.value)||"",r=((L=$("#bcc-target-cc"))==null?void 0:L.value)||"";if(!h&&!r){showToast("Debes elegir una Sucursal destino y/o un Centro de Costo destino","warning");return}const A=((P=$("#bcc-apply-mode"))==null?void 0:P.value)||"empty_or_filtered",a=((z=$("#bcc-sync-source"))==null?void 0:z.checked)!==!1,w=l&&!!((N=$("#bcc-override-closed"))!=null&&N.checked),E=((I=$("#bcc-filter-branch"))==null?void 0:I.value)||"",D=((S=$("#bcc-filter-cc"))==null?void 0:S.value)||"",k=$("#btn-bcc-execute");k&&(k.disabled=!0,k.innerHTML='<i class="fas fa-spinner fa-spin mr-1"></i> Procesando...');try{const M=await pb.send("/api/gravy/bulk-assign-branch-cc",{method:"POST",body:{txIds:Array.from(t),targetBranchId:h,targetCostCenterId:r,applyMode:A,syncSourceDocs:a,overrideClosedPeriod:w,filterContext:{currentBranchId:E,currentCostCenterId:D}}});showToast(M.message||"Reasignación completada con éxito","success"),await p()}catch(M){showToast("Error al ejecutar ajuste: "+(((R=M==null?void 0:M.data)==null?void 0:R.message)||(M==null?void 0:M.message)||M),"error")}finally{k&&(k.innerHTML='<i class="fas fa-check-double mr-1"></i> Aplicar Reasignación',e())}})}window._openBulkAssignBranchCcModal=dt;window._openRenumberProductsModal=lt;window._loadLastBackupInfo=Re;window.renderUtilidades=xt;window._executeMassTxImport=Qe;window._handleCreateBackup=Ie;window._massTxNormHeader=ke;window._massTxParseCsv=me;window._massTxParseExcel=de;window._openMassTxImportModal=Ke;window.BACKUP_VERSION=Me;window._massTxImportInProgress=Te;window._massTxDocKey=he;window._openMassAccImportModal=st;window._massTpBuildDraft=et;window._massPhUnitsImportInProgress=$e;window._downloadMassTpTemplate=We;window._downloadMassTxTemplate=Je;window._massTpImportInProgress=xe;window._massTpImportInProgress=xe;window.BACKUP_COLLECTIONS=Pe;window._massTxNum=ye;window._downloadMassPhUnitsTemplate=Oe;window._massTxPick=G;window._openMassTpImportModal=Ze;window._massPhUnitsNormalizeRow=rt;window._massAccImportInProgress=ve;window._handleRestoreFileSelected=Xe;window._restoreInProgress=Fe;window._massAccNormalizeRow=ot;window._openMassPhUnitsImportModal=nt;window._downloadMassAccTemplate=Be;window._downloadMassProductsTemplate=qe;window._openMassProductsImportModal=He;window._generateTemplateXlsx=ue;window._doRestore=Ye;window._backupInProgress=De;window._massTpRenderPreview=tt;window._massTxRenderPreview=_e;window._massTxBuildDraft=Le;window._loadSysInfo=oe;window._executeMassTpImport=at;window._openRenumberTxModal=ct;window._downloadMassPhBalancesTemplate=je;window._openMassPhBalancesImportModal=it;window._massPhBalancesImportInProgress=Ae;window._downloadMassFixedAssetsTemplate=le;window._openMassFixedAssetsImportModal=Ge;window._massFixedAssetsImportInProgress=pt;
