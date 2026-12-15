/**
* GRAVY v2.0 — utilidades.js
* Módulo de Utilidades: herramientas de administración y mantenimiento.
*/
'use strict';

/* ── Colecciones que forman parte del backup ─────────────── */
const BACKUP_COLLECTIONS = [
  // Configuración y Parametrización Básica
  { name: 'settings', label: 'Configuración general' },
  { name: 'treasury_settings', label: 'Configuración de tesorería' },
  { name: 'licenses', label: 'Licencias' },
  { name: 'geo_countries', label: 'Países' },
  { name: 'geo_departments', label: 'Departamentos' },
  { name: 'geo_municipalities', label: 'Municipios' },
  { name: 'branches', label: 'Sucursales' },
  { name: 'dian_resolutions', label: 'Resoluciones DIAN' },
  { name: 'exogena_concepts', label: 'Conceptos de exógena' },
  { name: 'financial_notes', label: 'Notas financieras' },
  { name: 'warehouses', label: 'Bodegas / Almacenes' },
  { name: 'cash_concepts', label: 'Conceptos de caja / tesorería' },
  { name: 'homologation_rules', label: 'Reglas de homologación contable' },
  { name: 'agenda_vencimientos', label: 'Agenda de vencimientos tributarios' },

  // Contabilidad, NIIF y Centros de Costo
  { name: 'account_types', label: 'Tipos de cuenta contable' },
  { name: 'accounts', label: 'Plan único de cuentas (PUC)' },
  { name: 'cost_centers', label: 'Centros de costo' },
  { name: 'third_parties', label: 'Terceros (Clientes/Proveedores/Empleados)' },
  { name: 'transaction_types', label: 'Tipos de transacción' },
  { name: 'users', label: 'Usuarios y roles' },
  { name: 'commission_rules', label: 'Reglas de comisión' },
  { name: 'niif_settings', label: 'Configuración NIIF' },
  { name: 'niif_policies', label: 'Políticas contables NIIF' },
  { name: 'niif_asset_categories', label: 'Categorías de activos fijos NIIF' },
  { name: 'niif_assets', label: 'Activos fijos NIIF' },
  { name: 'niif_asset_events', label: 'Novedades y depreciaciones NIIF' },
  { name: 'niif_asset_inventories', label: 'Tomas físicas de activos NIIF' },
  { name: 'niif_leases', label: 'Arrendamientos NIIF 16' },

  // Productos, Precios y Stock
  { name: 'products', label: 'Productos y servicios' },
  { name: 'product_components', label: 'Componentes y listas de materiales' },
  { name: 'inventory_stock', label: 'Stock actual' },
  { name: 'listas_precios', label: 'Listas de precios' },
  { name: 'precios_producto', label: 'Precios de producto por lista' },

  // Operaciones Contables, Financieras y Pagos
  { name: 'transactions', label: 'Transacciones y comprobantes' },
  { name: 'tx_lines', label: 'Líneas de movimiento contable' },
  { name: 'payments', label: 'Comprobantes de pago / Recibos de caja' },
  { name: 'bank_accounts', label: 'Cuentas bancarias' },
  { name: 'bank_movements', label: 'Movimientos bancarios' },

  // Nómina y Nómina Electrónica
  { name: 'payroll_periods', label: 'Períodos de nómina' },
  { name: 'payroll_lines', label: 'Liquidación de nómina' },
  { name: 'payroll_documents', label: 'Documentos acumulados de nómina' },
  { name: 'payroll_novelties', label: 'Novedades de nómina' },
  { name: 'electronic_payrolls', label: 'Nómina electrónica DIAN' },

  // Facturación Electrónica y Documentos DIAN
  { name: 'einvoice_docs', label: 'Documentos facturación electrónica' },
  { name: 'electronic_documents', label: 'Registro de documentos electrónicos' },
  { name: 'electronic_document_items', label: 'Ítems de documentos electrónicos' },
  { name: 'electronic_document_taxes', label: 'Impuestos de documentos electrónicos' },

  // Compras, Inventarios y Consignación
  { name: 'inventory_movements', label: 'Movimientos de inventario' },
  { name: 'inventory_movement_lines', label: 'Detalle de movimientos de inventario' },
  { name: 'purchase_invoices', label: 'Facturas de compra' },
  { name: 'purchase_invoice_lines', label: 'Detalle de facturas de compra' },
  { name: 'consignment_settlements', label: 'Liquidaciones de consignación' },
  { name: 'consignment_settlement_lines', label: 'Detalle de consignaciones' },

  // Ventas, POS y Clientes Directos
  { name: 'pos_registers', label: 'Cajas registradoras POS' },
  { name: 'pos_shifts', label: 'Turnos POS' },
  { name: 'invoices', label: 'Facturas de venta / POS' },
  { name: 'invoice_lines', label: 'Detalle de facturas de venta' },
  { name: 'sales_orders', label: 'Pedidos de venta' },
  { name: 'sales_order_lines', label: 'Detalle de pedidos' },
  { name: 'sales_reservations', label: 'Reservas y cotizaciones' },
  { name: 'sales_reservation_lines', label: 'Detalle de reservas' },
  { name: 'clientes', label: 'Directorio de clientes de ventas' },
  { name: 'spa_clients', label: 'Clientes de estética / SPA' },

  // Clientes y Mascotas / Agenda
  { name: 'pets', label: 'Mascotas' },
  { name: 'appointments', label: 'Citas médicas / Agenda' },

  // Módulo: Copropiedades (PH)
  { name: 'ph_properties', label: 'Propiedades / Unidades PH' },
  { name: 'ph_common_areas', label: 'Zonas comunes PH' },
  { name: 'ph_billing_concepts', label: 'Conceptos de cobro PH' },
  { name: 'ph_budgets', label: 'Presupuestos PH' },
  { name: 'ph_budget_lines', label: 'Líneas de presupuesto PH' },
  { name: 'ph_invoices', label: 'Facturas PH' },
  { name: 'ph_invoice_lines', label: 'Detalle de facturas PH' },
  { name: 'ph_reservations', label: 'Reservas de zonas comunes PH' },
  { name: 'ph_pqrs', label: 'PQRS PH' },
  { name: 'ph_individual_charges', label: 'Cobros individuales PH' },

  // Módulo: Inmobiliarias
  { name: 'inmo_properties', label: 'Inmuebles' },
  { name: 'inmo_contracts', label: 'Contratos de arrendamiento' },
  { name: 'inmo_invoices', label: 'Facturas inmobiliarias' },
  { name: 'inmo_invoice_lines', label: 'Detalle de facturas inmobiliarias' },
  { name: 'inmo_property_history', label: 'Historial de inmuebles' },

  // Módulo: CRM
  { name: 'crm_deals', label: 'Oportunidades CRM' },
  { name: 'crm_interactions', label: 'Interacciones CRM' },

  // Módulo: Logística y Entregas
  { name: 'logistica_vehicles', label: 'Vehículos de logística' },
  { name: 'logistica_deliveries', label: 'Despachos / Entregas' },
  { name: 'logistica_delivery_lines', label: 'Detalle de despachos' },

  // Módulo: Importaciones
  { name: 'imports', label: 'Importaciones' },
  { name: 'import_lines', label: 'Detalle de importaciones' },

  // Auditoría
  { name: 'audit_log', label: 'Registro de auditoría' },
];

const BACKUP_VERSION = '2.0';

/* ── Estado del módulo ───────────────────────────────────── */
let _backupInProgress = false;
let _restoreInProgress = false;
let _massTxImportInProgress = false;
let _massTpImportInProgress = false;
let _massAccImportInProgress = false;
let _massPhUnitsImportInProgress = false;
let _massPhBalancesImportInProgress = false;
let _massFixedAssetsImportInProgress = false;

/* ── Helper para Generación de Plantillas Excel Multi-hoja (con 'Indicaciones') ── */
function _generateTemplateXlsx(config: {
  filename: string;
  sheetName?: string;
  headers: Array<{ key: string; label: string } | string>;
  rows: any[];
  indications: Array<[string, string, string, string, string]>;
}) {
  if (typeof (window as any).XLSX === 'undefined') {
    showToast('La librería de Excel (XLSX) no se encuentra disponible', 'error');
    return;
  }
  const XLSX = (window as any).XLSX;
  const wb = XLSX.utils.book_new();

  // 1. Hoja principal de datos / plantilla
  const headerKeys = config.headers.map(h => (typeof h === 'object' ? h.key : h));
  const wsData = XLSX.utils.json_to_sheet(config.rows, { header: headerKeys });
  wsData['!cols'] = headerKeys.map(() => ({ wch: 24 }));
  XLSX.utils.book_append_sheet(wb, wsData, config.sheetName || 'Plantilla de Carga');

  // 2. Hoja de Indicaciones y Guía de Uso
  const indicationsData = [
    ['CAMPO / COLUMNA', 'REQUERIDO', 'TIPO / FORMATO', 'DESCRIPCIÓN Y VALORES PERMITIDOS', 'EJEMPLO'],
    ...config.indications
  ];
  const wsIndications = XLSX.utils.aoa_to_sheet(indicationsData);
  wsIndications['!cols'] = [
    { wch: 25 },
    { wch: 14 },
    { wch: 22 },
    { wch: 70 },
    { wch: 35 }
  ];
  XLSX.utils.book_append_sheet(wb, wsIndications, 'Indicaciones');

  XLSX.writeFile(wb, `${config.filename}.xlsx`);
}

/* ══════════════════════════════════════════════════════════
   CARGA MASIVA DE PRODUCTOS
══════════════════════════════════════════════════════════ */
function _downloadMassProductsTemplate() {
  const headers = [
    'codigo', 'nombre', 'tipo', 'unidad', 'presentacion', 'categoria', 'linea',
    'iva', 'precio_base', 'precio_venta_2', 'precio_venta_3', 'costo', 'activo',
    'unspsc', 'ean', 'peso', 'cajas_en_pallet', 'und_empaque', 'peso_x_und_empaque',
    'descripcion', 'posicion_arancelaria', 'arancel_rate_default', 'pais_origen',
    'marca', 'modelo', 'visto_bueno_required', 'visto_bueno_entidad',
    'registro_sanitario', 'peso_neto', 'peso_bruto', 'largo_cm', 'ancho_cm',
    'alto_cm', 'stock_min', 'stock_max', 'cuenta_ingresos', 'cuenta_costos',
    'cuenta_inventarios', 'is_combo'
  ];

  const rows = [
    {
      codigo: 'P-001', nombre: 'Detergente Multiuso 1L', tipo: 'BIEN', unidad: '94',
      presentacion: 'Caja x 12', categoria: 'Aseo', linea: 'Hogar', iva: 19,
      precio_base: 12000, precio_venta_2: 11500, precio_venta_3: 11000, costo: 8000,
      activo: 'Si', unspsc: '44121618', ean: '7702010123456', peso: 1.2, cajas_en_pallet: 10,
      und_empaque: 12, peso_x_und_empaque: 0.1, descripcion: 'Detergente líquido concentrado',
      posicion_arancelaria: '3402200000', arancel_rate_default: 10, pais_origen: 'Colombia',
      marca: 'LimpiaMax', modelo: 'PRO-1L', visto_bueno_required: 'No', visto_bueno_entidad: '',
      registro_sanitario: 'NSO-12345', peso_neto: 1.0, peso_bruto: 1.2, largo_cm: 20,
      ancho_cm: 15, alto_cm: 10, stock_min: 5, stock_max: 100, cuenta_ingresos: '41350201',
      cuenta_costos: '61359501', cuenta_inventarios: '14350501', is_combo: 'No'
    },
    {
      codigo: 'S-002', nombre: 'Servicio de Mantenimiento Preventivo', tipo: 'SERVICIO', unidad: 'WSD',
      presentacion: '', categoria: 'Servicios', linea: 'Soporte', iva: 0,
      precio_base: 150000, precio_venta_2: 0, precio_venta_3: 0, costo: 0,
      activo: 'Si', unspsc: '72101500', ean: '', peso: '', cajas_en_pallet: '',
      und_empaque: '', peso_x_und_empaque: '', descripcion: 'Inspección técnica anual',
      posicion_arancelaria: '', arancel_rate_default: '', pais_origen: '', marca: '',
      modelo: '', visto_bueno_required: 'No', visto_bueno_entidad: '', registro_sanitario: '',
      peso_neto: '', peso_bruto: '', largo_cm: '', ancho_cm: '', alto_cm: '',
      stock_min: '', stock_max: '', cuenta_ingresos: '41350201', cuenta_costos: '',
      cuenta_inventarios: '', is_combo: 'No'
    },
    {
      codigo: 'P-003', nombre: 'Materia Prima Granel (Kg)', tipo: 'BIEN', unidad: 'KGM',
      presentacion: 'Saco x 25 Kg', categoria: 'Insumos', linea: 'Industrial', iva: 5,
      precio_base: 4500, precio_venta_2: 4200, precio_venta_3: 4000, costo: 3100,
      activo: 'Si', unspsc: '12352100', ean: '', peso: 25.0, cajas_en_pallet: 40,
      und_empaque: 1, peso_x_und_empaque: 25.0, descripcion: 'Insumo químico en polvo',
      posicion_arancelaria: '', arancel_rate_default: '', pais_origen: 'Colombia',
      marca: 'Quimic', modelo: '', visto_bueno_required: 'No', visto_bueno_entidad: '',
      registro_sanitario: '', peso_neto: 25.0, peso_bruto: 25.2, largo_cm: 50,
      ancho_cm: 40, alto_cm: 25, stock_min: 10, stock_max: 500, cuenta_ingresos: '41350201',
      cuenta_costos: '61359501', cuenta_inventarios: '14350501', is_combo: 'No'
    }
  ];

  const indications: Array<[string, string, string, string, string]> = [
    ['codigo', 'SÍ', 'Texto Alfanumérico', 'Código único de identificación del producto o servicio. Si el código ya existe, la información del producto será actualizada.', 'P-001'],
    ['nombre', 'SÍ', 'Texto Libre', 'Nombre o descripción comercial completa del ítem.', 'Detergente Multiuso 1L'],
    ['tipo', 'SÍ', 'Texto (BIEN / SERVICIO)', 'Indica la naturaleza del ítem. Valores válidos: BIEN (para bienes tangibles con control de inventario) o SERVICIO (servicios/honorarios).', 'BIEN'],
    ['unidad', 'SÍ', 'Código DIAN UBL 2.1', 'Código oficial de Unidad de Medida DIAN / UBL 2.1 (REQUERIDO). Catálogo oficial:\n• 94: Unidad\n• WSD: Servicio\n• KGM: Kilogramo\n• BX: Caja\n• LTR: Litro\n• MTR: Metro\n• GRM: Gramo\n• BO: Botella\n• PK: Paquete\n• DZN: Docena\n• LBR: Libra\n• MTK: Metro cuadrado\n• MTQ: Metro cúbico\n• GN: Galón bruto\n• CZ: Combo\n• SET: Set (Juego)\n• TNE: Tonelada métrica', '94'],
    ['presentacion', 'NO', 'Texto Libre', 'Forma de presentación comercial del ítem.', 'Caja x 12 unidades'],
    ['categoria', 'NO', 'Texto Libre', 'Categoría general de clasificación del catálogo.', 'Aseo'],
    ['linea', 'NO', 'Texto Libre', 'Subgrupo o línea de producto.', 'Hogar'],
    ['iva', 'NO', 'Número (0, 5, 19)', 'Tarifa del Impuesto a las Ventas aplicable. Si se omite, toma 0 por defecto.', '19'],
    ['precio_base', 'NO', 'Número Positivo', 'Precio de venta público principal (Tarifa 1 / General).', '12000'],
    ['precio_venta_2', 'NO', 'Número Positivo', 'Precio alternativo / Mayorista.', '11500'],
    ['precio_venta_3', 'NO', 'Número Positivo', 'Precio alternativo / Especial.', '11000'],
    ['costo', 'NO', 'Número Positivo', 'Costo unitario de adquisición o producción inicial.', '8000'],
    ['activo', 'NO', 'Texto (Si / No)', 'Estado del producto. Valores: Si o No (Si omitido, asume Si).', 'Si'],
    ['unspsc', 'NO', 'Texto Numérico', 'Código de clasificación de bienes y servicios de Naciones Unidas (DIAN / Factura Electrónica).', '44121618'],
    ['ean', 'NO', 'Texto Numérico', 'Código de barras de producto (EAN-13 / UPC).', '7702010123456'],
    ['cuenta_ingresos', 'NO', 'Código PUC Auxiliar', 'Código de cuenta contable de ventas (clase 4). Debe existir como auxiliar activa.', '41350201'],
    ['cuenta_costos', 'NO', 'Código PUC Auxiliar', 'Código de cuenta contable de costos (clase 6). Debe existir como auxiliar activa.', '61359501'],
    ['cuenta_inventarios', 'NO', 'Código PUC Auxiliar', 'Código de cuenta contable de inventario (clase 14). Debe existir como auxiliar activa.', '14350501'],
    ['is_combo', 'NO', 'Texto (Si / No)', 'Indica si es un kit o producto compuesto.', 'No']
  ];

  _generateTemplateXlsx({
    filename: 'plantilla_carga_productos',
    sheetName: 'Plantilla de Productos',
    headers,
    rows,
    indications
  });
}

async function _openMassProductsImportModal() {
  if (!can('canWrite')) return showToast('No tienes permisos para importar productos', 'error');
  if ((window as any)._massProductsImportInProgress) return showToast('Importación en curso, espera...', 'warning');

  const reqCols = ['codigo', 'nombre', 'tipo', 'unidad'];
  const optColsBase = ['presentacion', 'categoria', 'linea', 'iva', 'precio_base', 'precio_venta_2', 'precio_venta_3', 'costo', 'activo', 'unspsc', 'ean', 'descripcion', 'is_combo'];
  const optColsImport = ['peso', 'cajas_en_pallet', 'und_empaque', 'peso_x_und_empaque', 'peso_neto', 'peso_bruto', 'largo_cm', 'ancho_cm', 'alto_cm', 'stock_min', 'stock_max', 'cuenta_ingresos', 'cuenta_costos', 'cuenta_inventarios', 'posicion_arancelaria', 'arancel_rate_default', 'pais_origen', 'marca', 'modelo', 'visto_bueno_required', 'visto_bueno_entidad', 'registro_sanitario', 'factor_margen', 'tipo_margen', 'regla_redondeo', 'auto_calc_precio'];


  openModal(
    '<i class="fas fa-boxes-stacked mr-2" style="color:#CA8A04"></i>Carga masiva de productos',
    `<div class="mb-2">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>Excel (.xlsx/.xls)</strong> o <strong>CSV</strong> con los productos a registrar o actualizar.<br>
        Si el <strong>código</strong> ya existe, el producto será <strong>actualizado</strong>; si no existe, será <strong>creado</strong>.
      </p>
      <div class="rounded-xl p-3 mb-3 text-xs" style="background:#FEF9C3;border:1px solid #FDE68A">
        <p class="font-semibold mb-1" style="color:#CA8A04;text-transform:uppercase;letter-spacing:.05em">Columnas requeridas</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${reqCols.map(c => `<code class="px-2 py-0.5 rounded" style="background:#FEF3C7;color:#CA8A04">${c}</code>`).join('')}
        </div>
        <p class="font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Columnas opcionales (básicas y precios)</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${optColsBase.map(c => `<code class="px-2 py-0.5 rounded" style="background:#F3F4F6;color:#6B7280">${c}</code>`).join('')}
        </div>
        <p class="font-semibold mb-1" style="color:#1E3A8A;text-transform:uppercase;letter-spacing:.05em">Columnas opcionales (logística e importaciones)</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${optColsImport.map(c => `<code class="px-2 py-0.5 rounded" style="background:#E0F2FE;color:#0369A1">${c}</code>`).join('')}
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
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-products-run"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,
    true
  );

  let parsedRows = [];
  const dropZone = $('#mass-products-drop-zone');
  const fileInput = $('#mass-products-file-input');
  const runBtn = $('#btn-mass-products-run');
  const clearBtn = $('#btn-mass-products-clear');

  const resetPreview = () => {
    parsedRows = [];
    $('#mass-products-preview')?.classList.add('hidden');
    runBtn?.classList.add('hidden');
    const body = $('#mass-products-preview-body');
    if (body) body.innerHTML = '';
    const summary = $('#mass-products-summary');
    if (summary) summary.innerHTML = '';
    if (fileInput) fileInput.value = '';
  };
  const setDropDefault = () => {
    if (!dropZone) return;
    dropZone.style.borderColor = '#FDE68A';
    dropZone.style.background = '#FFFBEB';
  };
  dropZone?.addEventListener('click', () => fileInput?.click());
  dropZone?.addEventListener('dragover', e => {
    e.preventDefault();
    dropZone.style.borderColor = '#CA8A04';
    dropZone.style.background = '#FEF9C3';
  });
  dropZone?.addEventListener('dragleave', () => setDropDefault());
  dropZone?.addEventListener('drop', e => {
    e.preventDefault();
    setDropDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file) processFile(file);
  });
  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) processFile(file);
  });
  $('#btn-mass-assets-modal-tpl')?.addEventListener('click', _downloadMassFixedAssetsTemplate);
  $('#btn-mass-assets-modal-tpl')?.addEventListener('click', _downloadMassFixedAssetsTemplate);
  clearBtn?.addEventListener('click', resetPreview);
  runBtn?.addEventListener('click', () => _executeMassProductsImport(parsedRows));

  async function processFile(file) {
    if (file.size > 8 * 1024 * 1024) return showToast('El archivo supera el límite de 8 MB', 'error');
    const ext = String(file.name.split('.').pop() || '').toLowerCase();
    let rawRows = [];
    try {
      if (ext === 'csv') {
        rawRows = _massTxParseCsv(await file.text());
      } else if (ext === 'xlsx' || ext === 'xls') {
        const parsed = _massTxParseExcel(await file.arrayBuffer());
        rawRows = Array.isArray(parsed) ? parsed : (parsed?.rows || []);
      } else {
        return showToast('Formato no soportado. Usa CSV, XLSX o XLS.', 'error');
      }
    } catch (err: any) {
      return showToast(`Error al leer el archivo: ${err.message}`, 'error');
    }
    if (!rawRows.length) return showToast('El archivo no contiene datos', 'warning');
    parsedRows = await _massProductsBuildDraft(rawRows);
    _massProductsRenderPreview(parsedRows);
  }
}

async function _massProductsBuildDraft(rawRows) {
  // Cargar productos existentes para update/insert y configuración contable/tributaria por defecto
  const [existing, defaultProductConfig] = await Promise.all([
    pb.listAll('products', {}),
    API.getDefaultProductAccountingAndTaxConfig().catch(() => null),
  ]);
  const byCode = new Map(existing.map(p => [String(p.code || '').toUpperCase(), p]));
  const validTypes = new Set(['BIEN', 'SERVICIO']);
  const validUnits = (typeof PRODUCT_UNITS !== 'undefined' ? PRODUCT_UNITS : []);

  // Extraer solo los códigos DIAN para validación
  const validUnitCodes = new Set(
    Array.isArray(validUnits) && validUnits.length > 0 && typeof validUnits[0] === 'object'
      ? (validUnits as any[]).map((u: any) => u.code)
      : (validUnits as string[])
  );
  const validIva = new Set([0, 5, 19]);

  // Cargar cuentas para mapear por código contable o ID
  const accounts = await pb.listAll('accounts', {});
  const accountByCode = new Map(accounts.map(a => [String(a.code || '').trim(), a.id]));
  const accountIds = new Set(accounts.map(a => a.id));
  const resolveAccount = (val) => {
    if (!val) return '';
    if (accountIds.has(val)) return val;
    return accountByCode.get(val) || '';
  };

  return rawRows.map((raw, i) => {
    const rowNo = i + 2;
    const get = (...keys) => {
      for (const k of keys) {
        const v = raw[_massTxNormHeader(k)];
        if (v !== undefined && String(v).trim() !== '') return String(v).trim();
      }
      return '';
    };
    const code = get('codigo', 'code', 'código').toUpperCase();
    const name = get('nombre', 'name');
    const type = get('tipo', 'type').toUpperCase();
    const unit = get('unidad', 'unit').toUpperCase();
    const ivaRaw = get('iva', 'iva_rate', 'tarifa_iva');
    const iva = ivaRaw !== '' ? Number(ivaRaw) : Number(defaultProductConfig?.defaultIvaRate ?? 19);
    const activeRaw = get('activo', 'active', 'estado').toLowerCase();
    const active = !/^(no|0|false|inactivo|inactiva)$/i.test(activeRaw);

    const vbReqRaw = get('visto_bueno_required', 'visto_bueno_req', 'visto_bueno').toLowerCase();
    const visto_bueno_required = /^(si|sí|yes|1|true)$/i.test(vbReqRaw);

    const comboRaw = get('is_combo', 'combo', 'es_combo').toLowerCase();
    const is_combo = /^(si|sí|yes|1|true)$/i.test(comboRaw);

    // Validaciones mínimas
    if (!code) return { ok: false, rowNo, error: `Fila ${rowNo}: falta código` };
    if (!name) return { ok: false, rowNo, error: `Fila ${rowNo}: falta nombre` };
    if (!validTypes.has(type)) return { ok: false, rowNo, error: `Fila ${rowNo}: tipo inválido (${type})` };
    if (!validUnitCodes.has(unit)) return { ok: false, rowNo, error: `Fila ${rowNo}: unidad inválida (${unit}). Use códigos DIAN: 94, KGM, WSD, BX, etc.` };
    if (!validIva.has(iva)) return { ok: false, rowNo, error: `Fila ${rowNo}: IVA inválido (${iva})` };
    // Validar consistencia de cubicaje
    const largo_cm = toNullableNumber(get('largo_cm'));
    const ancho_cm = toNullableNumber(get('ancho_cm'));
    const alto_cm = toNullableNumber(get('alto_cm'));
    const dimsRaw = [largo_cm, ancho_cm, alto_cm];
    const dimsFilledCount = dimsRaw.filter(v => v !== null && v !== undefined && Number(v) > 0).length;
    const hasNegative = dimsRaw.some(v => v !== null && v !== undefined && Number(v) < 0);

    if (hasNegative) {
      return { ok: false, rowNo, error: `Fila ${rowNo}: Largo, Ancho y Alto no pueden ser negativos.` };
    }
    if (dimsFilledCount > 0 && dimsFilledCount < 3) {
      return { ok: false, rowNo, error: `Fila ${rowNo}: Para cubicaje debes diligenciar Largo, Ancho y Alto completos; o dejar los tres vacíos.` };
    }

    // Payload
    const payload = {
      code,
      name,
      type,
      unit,
      presentacion: get('presentacion'),
      categoria: get('categoria'),
      linea: get('linea'),
      iva_rate: iva,
      base_price: parseFloat(get('precio_base')) || 0,
      precio_venta_2: toNullableNumber(get('precio_venta_2')),
      precio_venta_3: toNullableNumber(get('precio_venta_3')),
      cost_price: parseFloat(get('costo')) || 0,
      active,
      unspsc_code: get('unspsc'),
      ean_code: get('ean'),
      peso: toNullableNumber(get('peso')),
      cajas_en_pallet: toNullableNumber(get('cajas_en_pallet')),
      und_empaque: toNullableNumber(get('und_empaque')),
      peso_x_und_empaque: toNullableNumber(get('peso_x_und_empaque')),
      description: get('descripcion'),
      posicion_arancelaria: get('posicion_arancelaria', 'posicion_arancelaria_default'),
      arancel_rate_default: toNullableNumber(get('arancel_rate_default', 'arancel_rate')),
      pais_origen: get('pais_origen'),
      marca: get('marca'),
      modelo: get('modelo'),
      visto_bueno_required,
      visto_bueno_entidad: get('visto_bueno_entidad'),
      registro_sanitario: get('registro_sanitario'),
      peso_neto: toNullableNumber(get('peso_neto')),
      peso_bruto: toNullableNumber(get('peso_bruto')),
      largo_cm,
      ancho_cm,
      alto_cm,
      stock_min: toNullableNumber(get('stock_min')),
      stock_max: toNullableNumber(get('stock_max')),
      income_account_id: resolveAccount(get('cuenta_ingresos', 'cuenta_ingreso', 'income_account')) || defaultProductConfig?.incomeAccountId || '',
      cost_account_id: resolveAccount(get('cuenta_costos', 'cuenta_costo', 'cost_account')) || defaultProductConfig?.costAccountId || '',
      inventory_account_id: type === 'BIEN' ? (resolveAccount(get('cuenta_inventarios', 'cuenta_inventario', 'inventory_account')) || defaultProductConfig?.inventoryAccountId || '') : '',
      is_combo,
      margin_factor: toNullableNumber(get('factor_margen', 'margin_factor')),
      margin_type: get('tipo_margen', 'margin_type') || 'MARKUP_COST',
      rounding_type: get('regla_redondeo', 'rounding_type') || 'NEAREST_100',
      auto_calc_price: String(get('auto_calc_precio', 'auto_calc_price')).trim().toLowerCase() === 'si' || String(get('auto_calc_precio', 'auto_calc_price')).trim().toLowerCase() === 'true',
    };

    const exists = byCode.has(code);
    return {
      ok: true,
      rowNo,
      code,
      name,
      type,
      unit,
      iva,
      price: payload.base_price,
      active,
      mode: exists ? 'update' : 'create',
      existingId: exists ? byCode.get(code).id : null,
      payload,
    };
  });
}

function _massProductsRenderPreview(rows) {
  const preview = $('#mass-products-preview');
  const tbody = $('#mass-products-preview-body');
  const summary = $('#mass-products-summary');
  const runBtn = $('#btn-mass-products-run');
  if (!preview || !tbody || !summary || !runBtn) return;
  const okRows = rows.filter(r => r.ok);
  const badRows = rows.filter(r => !r.ok);
  tbody.innerHTML = rows.map(r => {
    if (r.ok) {
      return `<tr>
        <td>${r.rowNo}</td>
        <td><span class="font-semibold" style="color:#CA8A04">${esc(r.code)}</span></td>
        <td>${esc(r.name)}</td>
        <td>${esc(r.type)}</td>
        <td>${esc(r.unit)}</td>
        <td>${r.iva}</td>
        <td>${fmt(r.price)}</td>
        <td><span class="badge ${r.active ? 'badge-green' : 'badge-gray'}">${r.active ? 'Activo' : 'Inactivo'}</span></td>
        <td><span class="badge ${r.mode === 'update' ? 'badge-orange' : 'badge-blue'}">${r.mode === 'update' ? 'Actualizar' : 'Crear'}</span></td>
      </tr>`;
    }
    return `<tr style="background:#FFF7F7">
      <td>${r.rowNo}</td>
      <td colspan="7" class="text-xs" style="color:#EF4444">${esc(r.error || 'Error')}</td>
      <td><span class="badge badge-red">Error</span></td>
    </tr>`;
  }).join('');
  summary.innerHTML = `<span style="color:${badRows.length ? '#B91C1C' : '#166534'}">
    ${rows.length} fila(s): ${okRows.length} válida(s), ${badRows.length} con error.
    ${badRows.length ? 'Las filas con error serán omitidas.' : 'Listo para ejecutar.'}
  </span>`;
  preview.classList.remove('hidden');
  if (okRows.length) runBtn.classList.remove('hidden');
  else runBtn.classList.add('hidden');
}

async function _executeMassProductsImport(rows) {
  if ((window as any)._massProductsImportInProgress) return;
  const valids = (rows || []).filter(r => r.ok && r.payload);
  if (!valids.length) return showToast('No hay filas válidas para importar', 'warning');
  (window as any)._massProductsImportInProgress = true;
  const runBtn = $('#btn-mass-products-run');
  const progressWrap = $('#mass-products-progress-wrap');
  const progressBar = $('#mass-products-progress-bar');
  const progressText = $('#mass-products-progress-text');
  if (runBtn) { runBtn.disabled = true; runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Importando...'; }
  progressWrap?.classList.remove('hidden');
  let created = 0, updated = 0, failed = 0;
  const failedRows = [];
  try {
    for (let i = 0; i < valids.length; i++) {
      const row = valids[i];
      const pct = (i / valids.length) * 100;
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (progressText) progressText.textContent = `Procesando ${i + 1} de ${valids.length}: ${row.code}`;
      try {
        if (row.mode === 'update' && row.existingId) {
          await pb.update('products', row.existingId, row.payload);
          updated++;
        } else {
          await pb.create('products', row.payload);
          created++;
        }
      } catch (err) {
        failed++;
        failedRows.push(`Fila ${row.rowNo} (${row.code}): ${err.message}`);
      }
    }
    if (progressBar) progressBar.style.width = '100%';
    if (progressText) progressText.textContent = 'Proceso finalizado';
    await API.logAudit('IMPORT', 'products', 'bulk', `${created} creados, ${updated} actualizados, ${failed} con error`);
    if (failedRows.length) console.warn('[CargaMasivaProductos] Errores:', failedRows);
    showToast(
      `Carga completada: ${created} creados, ${updated} actualizados${failed ? `, ${failed} con error` : ''}`,
      failed ? 'warning' : 'success',
      5500
    );
    _loadSysInfo();
    closeModal();
  } finally {
    (window as any)._massProductsImportInProgress = false;
    if (runBtn) { runBtn.disabled = false; runBtn.innerHTML = '<i class="fas fa-bolt mr-1"></i>Ejecutar carga'; }
  }
}

/* ══════════════════════════════════════════════════════════
   CARGA MASIVA DE ACTIVOS FIJOS (NIIF / NIC 16)
══════════════════════════════════════════════════════════ */
function _downloadMassFixedAssetsTemplate() {
  const headers = [
    'codigo', 'nombre', 'categoria', 'costo', 'es_depreciable', 'depreciacion_inmediata_50uvt', 'vida_util_niif', 'vida_util_fiscal',
    'valor_residual', 'metodo_depreciacion', 'depr_acum_inicial_niif', 'depr_acum_inicial_fiscal',
    'periodo_corte_depreciacion', 'centro_costos', 'responsable',
    'proveedor', 'ubicacion', 'fecha_compra', 'fecha_puesta_servicio', 'factura_numero',
    'marca', 'modelo', 'serie', 'placa_qr', 'estado', 'activo_padre'
  ];

  const rows = [
    {
      codigo: 'ACT-001',
      nombre: 'Portátil Lenovo ThinkPad E14 Gen 4 Core i7 16GB',
      categoria: 'COMP',
      costo: 4850000,
      es_depreciable: 'SI',
      depreciacion_inmediata_50uvt: 'NO',
      vida_util_niif: 60,
      vida_util_fiscal: 60,
      valor_residual: 485000,
      metodo_depreciacion: 'linea_recta',
      depr_acum_inicial_niif: 0,
      depr_acum_inicial_fiscal: 0,
      periodo_corte_depreciacion: '2025-12',
      centro_costos: 'ADM-01',
      responsable: 'admin@empresa.com',
      proveedor: '900123456',
      ubicacion: 'Sede Principal - Oficina 302',
      fecha_compra: '2025-01-15',
      fecha_puesta_servicio: '2025-02-01',
      factura_numero: 'FE-10892',
      marca: 'Lenovo',
      modelo: 'ThinkPad E14 Gen 4',
      serie: 'PF-4X9901Z',
      placa_qr: 'PLACA-001',
      estado: 'activo',
      activo_padre: ''
    },
    {
      codigo: 'VEH-002',
      nombre: 'Camioneta Changan Deepal S05 Eléctrica',
      categoria: 'VEH',
      costo: 133990000,
      es_depreciable: 'SI',
      depreciacion_inmediata_50uvt: 'NO',
      vida_util_niif: 60,
      vida_util_fiscal: 60,
      valor_residual: 1000000,
      metodo_depreciacion: 'linea_recta',
      depr_acum_inicial_niif: 6649500,
      depr_acum_inicial_fiscal: 6649500,
      periodo_corte_depreciacion: '2025-12',
      centro_costos: 'LOG-01',
      responsable: '',
      proveedor: '890987654',
      ubicacion: 'Parqueadero Parque Industrial Sede Norte',
      fecha_compra: '2024-08-10',
      fecha_puesta_servicio: '2024-08-20',
      factura_numero: 'FAC-88934',
      marca: 'Foton',
      modelo: 'Aumark BJ1051',
      serie: '9FB4887321049',
      placa_qr: 'WXZ-456',
      estado: 'activo',
      activo_padre: ''
    },
    {
      codigo: 'MAQ-003',
      nombre: 'Compresor Industrial de Tornillo 15 HP con Tanque 500L',
      categoria: 'MAQ',
      costo: 32000000,
      es_depreciable: 'SI',
      depreciacion_inmediata_50uvt: 'NO',
      vida_util_niif: 120,
      vida_util_fiscal: 120,
      valor_residual: 0,
      metodo_depreciacion: 'linea_recta',
      centro_costos: 'PROD-01',
      responsable: '',
      proveedor: '',
      ubicacion: 'Planta de Operaciones - Nave A',
      fecha_compra: '2024-11-05',
      fecha_puesta_servicio: '2024-11-15',
      factura_numero: 'FE-7762',
      marca: 'Schulz',
      modelo: 'SRP 4015',
      serie: 'SC-998822',
      placa_qr: 'MAQ-003',
      estado: 'activo',
      activo_padre: ''
    }
  ];

  const indications: Array<[string, string, string, string, string]> = [
    ['codigo', 'SÍ', 'Texto Alfanumérico', 'Código o placa de inventario única del activo. Si ya existe en el sistema, la ficha del activo será ACTUALIZADA; si no existe, será CREADO.', 'ACT-001'],
    ['nombre', 'SÍ', 'Texto Libre', 'Descripción o nombre comercial completo del activo fijo.', 'Portátil Lenovo ThinkPad E14 Gen 4'],
    ['categoria', 'SÍ', 'Código o Nombre', 'Código (ej: COMP, VEH, MAQ) o nombre de la Categoría de Activos Fijos existente en el módulo NIIF.', 'COMP'],
    ['costo', 'SÍ', 'Número Positivo (> 0)', 'Costo histórico de adquisición del activo en pesos colombianos ($ COP).', '4850000'],
    ['es_depreciable', 'NO (Default: SI)', 'Texto (SI/NO)', 'Indica si el activo es depreciable. Si es NO (terrenos, lotes, obras de arte), no genera cuota contable.', 'SI'],
    ['depreciacion_inmediata_50uvt', 'NO (Default: NO)', 'Texto (SI/NO)', 'Depreciación acelerada al 100% en el mismo mes de compra para activos de menor cuantía (Costo <= 50 UVT, Art. 1.2.1.18.5 DUR 1625/2016). Si es SI y supera 50 UVT, se rechazará la fila.', 'NO'],
    ['vida_util_niif', 'NO (Auto)', 'Número Entero (Meses)', 'Vida útil contable bajo NIIF en meses. Si se omite, toma la vida útil por defecto de la categoría.', '60'],
    ['vida_util_fiscal', 'NO (Auto)', 'Número Entero (Meses)', 'Vida útil tributaria fiscal en meses (Estatuto Tributario Art. 137). Si se omite, toma la de la categoría o la vida útil NIIF.', '60'],
    ['valor_residual', 'NO (Auto)', 'Número (>= 0)', 'Valor de salvamento o residual NIIF ($ COP). Si se omite, se calcula con el % por defecto de la categoría o 0.', '485000'],
    ['metodo_depreciacion', 'NO', 'Texto', 'Método de cálculo. Valores admitidos: linea_recta, saldos_decrecientes, unidades_produccion (Default: linea_recta).', 'linea_recta'],
    ['depr_acum_inicial_niif', 'NO (Opcional)', 'Número (>= 0)', 'Depreciación acumulada contable al corte de migración/saldo inicial (ej: dic/2025). Alícuota individual de esta placa.', '6649500'],
    ['depr_acum_inicial_fiscal', 'NO (Opcional)', 'Número (>= 0)', 'Depreciación acumulada tributaria fiscal al corte. Si se omite, toma el valor NIIF.', '6649500'],
    ['periodo_corte_depreciacion', 'NO (Opcional)', 'Texto AAAA-MM', 'Periodo contable del saldo inicial (ej: 2025-12). GRAVY calculará cuotas pendientes a partir del mes siguiente.', '2025-12'],
    ['centro_costos', 'NO', 'Código o Nombre', 'Código o nombre del Centro de Costos registrado en GRAVY (ej: ADM-01, 01, Ventas).', 'ADM-01'],
    ['responsable', 'NO', 'Email, Cédula o Nombre', 'Usuario responsable o custodio del activo registrado en el sistema.', 'admin@empresa.com'],
    ['proveedor', 'NO', 'NIT o Documento', 'Número de identificación o NIT del proveedor en el directorio de terceros.', '900123456'],
    ['ubicacion', 'NO', 'Texto Libre', 'Ubicación física del bien (oficina, piso, bodega, sede).', 'Sede Principal - Oficina 302'],
    ['fecha_compra', 'NO', 'Fecha (YYYY-MM-DD)', 'Fecha de adquisición de la factura de compra. Los activos deprecian proporcionalmente por días calendario en el mes de compra/servicio.', '2025-01-15'],
    ['fecha_puesta_servicio', 'NO', 'Fecha (YYYY-MM-DD)', 'Fecha de puesta en marcha o inicio de depreciación. Si se define, rige la proporción de días del primer mes (NIC 16). Si se omite, toma la fecha de compra.', '2025-02-01'],
    ['factura_numero', 'NO', 'Texto', 'Número de factura o documento de soporte de la compra.', 'FE-10892'],
    ['marca', 'NO', 'Texto', 'Marca del fabricante del equipo o vehículo.', 'Lenovo'],
    ['modelo', 'NO', 'Texto', 'Modelo específico del bien.', 'ThinkPad E14 Gen 4'],
    ['serie', 'NO', 'Texto', 'Número de serie de fábrica o chasis.', 'PF-4X9901Z'],
    ['placa_qr', 'NO', 'Texto', 'Identificador de placa metálica, código de barras o QR físico. Si se omite, toma el código del activo.', 'PLACA-001'],
    ['estado', 'NO', 'Texto', 'Estado operativo: activo, suspendido, en reparacion, retirado, vendido (Default: activo).', 'activo'],
    ['activo_padre', 'NO', 'Código Alfanumérico', 'Código del activo principal si este ítem es una parte, accesorio o componente capitalizable.', '']
  ];

  _generateTemplateXlsx({
    filename: 'plantilla_carga_activos_fijos',
    sheetName: 'Catálogo de Activos Fijos',
    headers,
    rows,
    indications
  });
}

async function _openMassFixedAssetsImportModal(options?: { onComplete?: () => Promise<void> | void }) {
  if (!can('canWrite')) return showToast('No tienes permisos para registrar o importar activos fijos', 'error');
  if ((window as any)._massFixedAssetsImportInProgress) return showToast('Importación de activos en curso, por favor espera...', 'warning');

  const reqCols = ['codigo', 'nombre', 'categoria', 'costo'];
  const optColsFin = ['es_depreciable', 'depreciacion_inmediata_50uvt', 'vida_util_niif', 'vida_util_fiscal', 'valor_residual', 'metodo_depreciacion', 'depr_acum_inicial_niif', 'depr_acum_inicial_fiscal', 'periodo_corte_depreciacion', 'centro_costos'];
  const optColsAdmin = ['responsable', 'proveedor', 'ubicacion', 'fecha_compra', 'fecha_puesta_servicio', 'factura_numero', 'marca', 'modelo', 'serie', 'placa_qr', 'estado', 'activo_padre'];

  openModal(
    '<i class="fas fa-boxes-stacked mr-2" style="color:#059669"></i>Carga masiva de activos fijos',
    `<div class="mb-2">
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
          ${reqCols.map(c => `<code class="px-2 py-0.5 rounded font-mono font-semibold" style="background:#D1FAE5;color:#047857">${c}</code>`).join('')}
        </div>
        <p class="font-semibold mb-1" style="color:#1E3A8A;text-transform:uppercase;letter-spacing:.05em">Columnas financieras y depreciación (opcionales / con defaults de categoría)</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${optColsFin.map(c => `<code class="px-2 py-0.5 rounded font-mono" style="background:#DBEAFE;color:#1D4ED8">${c}</code>`).join('')}
        </div>
        <p class="font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Columnas administrativas, técnicas y custodia (opcionales)</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${optColsAdmin.map(c => `<code class="px-2 py-0.5 rounded font-mono" style="background:#F3F4F6;color:#4B5563">${c}</code>`).join('')}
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
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-assets-run" style="background:#059669;border-color:#059669"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,
    true
  );

  let parsedRows: any[] = [];
  const dropZone = $('#mass-assets-drop-zone');
  const fileInput = $('#mass-assets-file-input') as HTMLInputElement | null;
  const runBtn = $('#btn-mass-assets-run') as HTMLButtonElement | null;
  const clearBtn = $('#btn-mass-assets-clear');

  const resetPreview = () => {
    parsedRows = [];
    $('#mass-assets-preview')?.classList.add('hidden');
    runBtn?.classList.add('hidden');
    const body = $('#mass-assets-preview-body');
    if (body) body.innerHTML = '';
    const summary = $('#mass-assets-summary');
    if (summary) summary.innerHTML = '';
    if (fileInput) fileInput.value = '';
  };

  const setDropDefault = () => {
    if (!dropZone) return;
    dropZone.style.borderColor = '#A7F3D0';
    dropZone.style.background = '#F0FDF4';
  };

  dropZone?.addEventListener('click', () => fileInput?.click());
  dropZone?.addEventListener('dragover', e => {
    e.preventDefault();
    dropZone.style.borderColor = '#059669';
    dropZone.style.background = '#D1FAE5';
  });
  dropZone?.addEventListener('dragleave', () => setDropDefault());
  dropZone?.addEventListener('drop', e => {
    e.preventDefault();
    setDropDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file) processFile(file);
  });
  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) processFile(file);
  });
  $('#btn-mass-assets-modal-tpl')?.addEventListener('click', _downloadMassFixedAssetsTemplate);
  $('#btn-mass-assets-modal-tpl')?.addEventListener('click', _downloadMassFixedAssetsTemplate);
  clearBtn?.addEventListener('click', resetPreview);
  runBtn?.addEventListener('click', () => _executeMassFixedAssetsImport(parsedRows, options?.onComplete));

  async function processFile(file: File) {
    if (file.size > 8 * 1024 * 1024) return showToast('El archivo supera el límite permitido de 8 MB', 'error');
    const ext = String(file.name.split('.').pop() || '').toLowerCase();
    let rawRows: any[] = [];
    try {
      if (ext === 'csv') {
        rawRows = _massTxParseCsv(await file.text());
      } else if (ext === 'xlsx' || ext === 'xls') {
        const parsed = _massTxParseExcel(await file.arrayBuffer());
        rawRows = Array.isArray(parsed) ? parsed : (parsed?.rows || []);
      } else {
        return showToast('Formato no soportado. Debe ser CSV, XLSX o XLS.', 'error');
      }
    } catch (err: any) {
      return showToast(`Error al leer el archivo: ${err.message}`, 'error');
    }
    if (!rawRows.length) return showToast('El archivo no contiene filas de datos', 'warning');
    
    parsedRows = await _massFixedAssetsBuildDraft(rawRows);
    _massFixedAssetsRenderPreview(parsedRows);
  }
}

async function _massFixedAssetsBuildDraft(rawRows: any[]) {
  // 1. Precarga paralela de colecciones de referencia para mapeos rápidos en memoria
  const [existingAssets, categories, costCenters, thirdParties, users] = await Promise.all([
    pb.listAll('niif_assets', {}),
    pb.listAll('niif_asset_categories', {}),
    pb.listAll('cost_centers', {}),
    pb.listAll('third_parties', {}),
    pb.listAll('users', {})
  ]);

  // Mapas por código o nombre normalizado
  const assetsByCode = new Map<string, any>(existingAssets.map((a: any) => [String(a.code || '').trim().toUpperCase(), a]));
  
  const categoryByCode = new Map<string, any>();
  const categoryByName = new Map<string, any>();
  for (const c of categories) {
    if (c.code) categoryByCode.set(String(c.code).trim().toUpperCase(), c);
    if (c.name) categoryByName.set(String(c.name).trim().toUpperCase(), c);
  }

  const ccByCode = new Map<string, any>();
  const ccByName = new Map<string, any>();
  for (const cc of costCenters) {
    if (cc.code) ccByCode.set(String(cc.code).trim().toUpperCase(), cc);
    if (cc.name) ccByName.set(String(cc.name).trim().toUpperCase(), cc);
  }

  const tpByDoc = new Map<string, any>();
  const tpByName = new Map<string, any>();
  for (const tp of thirdParties) {
    const rawDoc = String(tp.doc_number || '').replace(/[^0-9a-zA-Z]/g, '').toUpperCase();
    if (rawDoc) tpByDoc.set(rawDoc, tp);
    if (tp.name) tpByName.set(String(tp.name).trim().toUpperCase(), tp);
  }

  const userByEmail = new Map<string, any>();
  const userByName = new Map<string, any>();
  for (const u of users) {
    if (u.email) userByEmail.set(String(u.email).trim().toLowerCase(), u);
    if (u.name) userByName.set(String(u.name).trim().toUpperCase(), u);
  }

  const validMethods = new Set(['linea_recta', 'saldos_decrecientes', 'unidades_produccion']);

  // Normalizador de fechas para Excel (soporta YYYY-MM-DD, DD/MM/YYYY, Date object o serial de Excel)
  const parseDateString = (val: any): string | null => {
    if (!val) return null;
    if (val instanceof Date && !isNaN(val.getTime())) {
      return val.toISOString().split('T')[0];
    }
    const s = String(val).trim();
    if (!s) return null;
    // Si viene como YYYY-MM-DD
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    // Si viene como DD/MM/YYYY o DD-MM-YYYY
    const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (dmy) {
      const day = dmy[1].padStart(2, '0');
      const month = dmy[2].padStart(2, '0');
      const year = dmy[3];
      return `${year}-${month}-${day}`;
    }
    // Si es un número serial de Excel
    const num = Number(s);
    if (!isNaN(num) && num > 20000 && num < 90000) {
      const utcDays = Math.floor(num - 25569);
      const utcValue = utcDays * 86400;
      const dateInfo = new Date(utcValue * 1000);
      return dateInfo.toISOString().split('T')[0];
    }
    return s;
  };

  return rawRows.map((raw, i) => {
    const rowNo = i + 2;
    const get = (...keys: string[]) => {
      for (const k of keys) {
        const v = raw[_massTxNormHeader(k)];
        if (v !== undefined && String(v).trim() !== '') return String(v).trim();
      }
      return '';
    };

    const code = get('codigo', 'code', 'placa', 'código').toUpperCase();
    const name = get('nombre', 'name', 'descripcion', 'descripción');
    const catRaw = get('categoria', 'category', 'categoría', 'cat');
    const costRaw = get('costo', 'cost', 'costo_adquisicion', 'valor');

    if (!code) return { ok: false, rowNo, error: `Fila ${rowNo}: Falta el código o placa del activo.` };
    if (!name) return { ok: false, rowNo, error: `Fila ${rowNo}: Falta el nombre del activo.` };
    if (!catRaw) return { ok: false, rowNo, error: `Fila ${rowNo}: Falta especificar la categoría del activo.` };
    
    const cost = parseFloat(costRaw.replace(/[^0-9.-]/g, ''));
    if (isNaN(cost) || cost <= 0) {
      return { ok: false, rowNo, error: `Fila ${rowNo}: Costo de adquisición inválido (${costRaw}). Debe ser un número mayor a cero.` };
    }

    // Resolver Categoría NIIF
    const catNorm = catRaw.toUpperCase();
    const resolvedCat = categoryByCode.get(catNorm) || categoryByName.get(catNorm);
    if (!resolvedCat) {
      return { ok: false, rowNo, error: `Fila ${rowNo}: La categoría "${catRaw}" no existe en la parametrización NIIF.` };
    }

    // Comprobar si ya existe para upsert
    const existing = assetsByCode.get(code);
    const mode = existing ? 'update' : 'create';

    // Determinar si es depreciable
    const depreciableRaw = get('es_depreciable', 'depreciable', 'is_depreciable').toLowerCase().trim();
    let is_depreciable = true;
    if (depreciableRaw === 'no' || depreciableRaw === 'false' || depreciableRaw === '0') {
      is_depreciable = false;
    } else if (existing && depreciableRaw === '') {
      is_depreciable = existing.is_depreciable !== false;
    }

    // Resolver Vidas Útiles (Prioridad: fila Excel > default de categoría > fallback)
    const lifeNiifRaw = get('vida_util_niif', 'useful_life_niif', 'vida_niif', 'meses_niif');
    let useful_life_niif = is_depreciable
      ? (lifeNiifRaw ? parseInt(lifeNiifRaw, 10) : (resolvedCat.useful_life_niif_default || 60))
      : (existing?.useful_life_niif || 120);
    if (isNaN(useful_life_niif) || useful_life_niif <= 0) useful_life_niif = 60;

    const lifeFiscalRaw = get('vida_util_fiscal', 'useful_life_fiscal', 'vida_fiscal', 'meses_fiscal');
    let useful_life_fiscal = is_depreciable
      ? (lifeFiscalRaw ? parseInt(lifeFiscalRaw, 10) : (resolvedCat.useful_life_fiscal_default || useful_life_niif))
      : (existing?.useful_life_fiscal || useful_life_niif);
    if (isNaN(useful_life_fiscal) || useful_life_fiscal <= 0) useful_life_fiscal = useful_life_niif;

    // Resolver Valor Residual
    const residualRaw = get('valor_residual', 'residual_value', 'salvamento');
    let residual_value = 0;
    if (is_depreciable) {
      if (residualRaw !== '') {
        residual_value = parseFloat(residualRaw.replace(/[^0-9.-]/g, '')) || 0;
      } else if (resolvedCat.residual_value_percent_default) {
        residual_value = Math.round(cost * (resolvedCat.residual_value_percent_default / 100));
      } else if (existing) {
        residual_value = existing.residual_value || 0;
      }
    }

    // Resolver Depreciación Acumulada Inicial (NIIF y Fiscal)
    const initDeprNiifRaw = get('depr_acum_inicial_niif', 'saldo_inicial_depr_niif', 'depr_inicial_niif', 'depr_inicial', 'initial_depreciation_niif');
    const initDeprFiscalRaw = get('depr_acum_inicial_fiscal', 'saldo_inicial_depr_fiscal', 'depr_inicial_fiscal', 'initial_depreciation_fiscal');

    let initial_depreciation_niif = 0;
    let initial_depreciation_fiscal = 0;

    if (is_depreciable) {
      if (initDeprNiifRaw !== '') {
        initial_depreciation_niif = parseFloat(initDeprNiifRaw.replace(/[^0-9.-]/g, '')) || 0;
      } else if (existing) {
        initial_depreciation_niif = Number(existing.initial_depreciation_niif) || 0;
      }

      if (initDeprFiscalRaw !== '') {
        initial_depreciation_fiscal = parseFloat(initDeprFiscalRaw.replace(/[^0-9.-]/g, '')) || 0;
      } else if (initDeprNiifRaw !== '') {
        initial_depreciation_fiscal = initial_depreciation_niif;
      } else if (existing) {
        initial_depreciation_fiscal = Number(existing.initial_depreciation_fiscal) || initial_depreciation_niif;
      }
    }

    // Resolver Periodo de Corte de Depreciación Inicial (ej: 2025-12)
    const cutoffRaw = get('periodo_corte_depreciacion', 'periodo_corte', 'ultimo_periodo_depr', 'ultimo_cierre', 'last_depreciation_period').trim();
    let last_depreciation_period: string | null = null;
    if (is_depreciable) {
      if (cutoffRaw) {
        if (/^\d{4}-\d{2}$/.test(cutoffRaw)) {
          last_depreciation_period = cutoffRaw;
        } else if (/^\d{4}[\/\-]\d{1,2}/.test(cutoffRaw)) {
          const parts = cutoffRaw.split(/[\/\-]/);
          last_depreciation_period = `${parts[0]}-${parts[1].padStart(2, '0')}`;
        } else if (/^\d{1,2}[\/\-]\d{4}/.test(cutoffRaw)) {
          const parts = cutoffRaw.split(/[\/\-]/);
          last_depreciation_period = `${parts[1]}-${parts[0].padStart(2, '0')}`;
        } else {
          const parsedD = parseDateString(cutoffRaw);
          if (parsedD) last_depreciation_period = parsedD.substring(0, 7);
        }
      } else if (initial_depreciation_niif > 0 || initial_depreciation_fiscal > 0) {
        last_depreciation_period = existing?.last_depreciation_period || '2025-12';
      } else if (existing?.last_depreciation_period) {
        last_depreciation_period = existing.last_depreciation_period;
      }
    }

    // Resolver Método de Depreciación
    let methodRaw = get('metodo_depreciacion', 'depreciation_method', 'metodo').toLowerCase().replace(/\s+/g, '_');
    if (!methodRaw || !validMethods.has(methodRaw)) {
      methodRaw = resolvedCat.depreciation_method_default || 'linea_recta';
    }

    // Resolver Centro de Costos
    let cost_center_id: string | null = null;
    let costCenterDisplay = '—';
    const ccRaw = get('centro_costos', 'cost_center', 'centro_costo', 'cc');
    if (ccRaw) {
      const ccNorm = ccRaw.toUpperCase();
      const resolvedCc = ccByCode.get(ccNorm) || ccByName.get(ccNorm);
      if (resolvedCc) {
        cost_center_id = resolvedCc.id;
        costCenterDisplay = resolvedCc.code || resolvedCc.name;
      }
    }

    // Resolver Responsable / Custodio
    let owner_id: string | null = null;
    const ownerRaw = get('responsable', 'owner', 'custodio', 'empleado');
    if (ownerRaw) {
      const uEmail = userByEmail.get(ownerRaw.toLowerCase());
      const uName = userByName.get(ownerRaw.toUpperCase());
      const resolvedUser = uEmail || uName;
      if (resolvedUser) owner_id = resolvedUser.id;
    }

    // Resolver Proveedor (Tercero)
    let provider_id: string | null = null;
    const providerRaw = get('proveedor', 'provider', 'tercero', 'nit');
    if (providerRaw) {
      const cleanDoc = providerRaw.replace(/[^0-9a-zA-Z]/g, '').toUpperCase();
      const resolvedTp = tpByDoc.get(cleanDoc) || tpByName.get(providerRaw.toUpperCase());
      if (resolvedTp) provider_id = resolvedTp.id;
    }

    // Resolver Activo Padre
    let parent_asset_id: string | null = null;
    const parentCodeRaw = get('activo_padre', 'parent_asset', 'componente_de').toUpperCase();
    if (parentCodeRaw && assetsByCode.has(parentCodeRaw)) {
      parent_asset_id = assetsByCode.get(parentCodeRaw).id;
    }

    // Fechas
    const purchase_date = parseDateString(get('fecha_compra', 'purchase_date', 'fecha_factura', 'fecha_adquisicion'));
    const start_service_date = parseDateString(get('fecha_puesta_servicio', 'start_service_date', 'puesta_en_servicio', 'fecha_servicio')) || purchase_date;

    // Determinar Depreciación Inmediata <= 50 UVT (Art. 1.2.1.18.5 DUR 1625/2016)
    const immRaw = get('depreciacion_inmediata_50uvt', 'depreciacion_inmediata', 'is_immediate_depreciation', 'menor_cuantia_50uvt').toLowerCase().trim();
    let is_immediate_depreciation = false;
    if (is_depreciable) {
      if (immRaw === 'si' || immRaw === 'sí' || immRaw === 'true' || immRaw === '1') {
        is_immediate_depreciation = true;
      } else if (immRaw === '' && existing?.is_immediate_depreciation) {
        is_immediate_depreciation = true;
      }
      if (is_immediate_depreciation) {
        const uvtFn = (window as any).getUvtForDateOrYear;
        const uvtVal = typeof uvtFn === 'function' ? uvtFn(purchase_date || start_service_date) : 52374;
        const max50Uvt = uvtVal * 50;
        if (cost > max50Uvt) {
          return {
            ok: false,
            rowNo,
            error: `Fila ${rowNo}: El activo "${code}" tiene deprec. inmediata <= 50 UVT en SI, pero su costo ($ ${cost.toLocaleString('es-CO')}) supera el tope normativo de 50 UVT ($ ${max50Uvt.toLocaleString('es-CO')}).`
          };
        }
        useful_life_niif = 1;
        useful_life_fiscal = 1;
        residual_value = 0;
      }
    }

    // Estado Operativo
    const statusRaw = get('estado', 'status').toLowerCase().trim();
    let status = 'active';
    if (/^(suspendido|suspendida|suspended)$/i.test(statusRaw)) status = 'suspended';
    else if (/^(reparacion|en reparacion|en_reparacion|in_repair)$/i.test(statusRaw)) status = 'in_repair';
    else if (/^(retirado|retirada|baja|dado de baja|retired)$/i.test(statusRaw)) status = 'retired';
    else if (/^(vendido|vendida|sold)$/i.test(statusRaw)) status = 'sold';

    const active = status !== 'retired';

    const payload = {
      code,
      name,
      category_id: resolvedCat.id,
      cost,
      is_depreciable,
      is_immediate_depreciation,
      useful_life_niif,
      useful_life_fiscal,
      residual_value,
      initial_depreciation_niif,
      initial_depreciation_fiscal,
      last_depreciation_period,
      depreciation_method: is_depreciable ? methodRaw : 'linea_recta',
      cost_center_id,
      owner_id,
      provider_id,
      parent_asset_id,
      location: get('ubicacion', 'location'),
      invoice_number: get('factura_numero', 'invoice_number', 'nro_factura', 'factura'),
      invoice_date: purchase_date,
      purchase_date,
      start_service_date,
      brand: get('marca', 'brand'),
      model: get('modelo', 'model'),
      serial_number: get('serie', 'serial_number', 'serial'),
      qr_code: get('placa_qr', 'qr_code', 'placa') || code,
      status,
      active
    };

    return {
      ok: true,
      rowNo,
      code,
      name,
      category: resolvedCat.name,
      cost,
      is_depreciable,
      is_immediate_depreciation,
      useful_life_niif,
      initial_depreciation_niif,
      last_depreciation_period,
      costCenterDisplay,
      status,
      mode,
      existingId: existing ? existing.id : null,
      payload
    };
  });
}

function _massFixedAssetsRenderPreview(rows: any[]) {
  const preview = $('#mass-assets-preview');
  const tbody = $('#mass-assets-preview-body');
  const summary = $('#mass-assets-summary');
  const runBtn = $('#btn-mass-assets-run');
  if (!preview || !tbody || !summary || !runBtn) return;

  const okRows = rows.filter(r => r.ok);
  const badRows = rows.filter(r => !r.ok);

  const statusMap: Record<string, string> = {
    active: '<span class="badge badge-green">Activo</span>',
    suspended: '<span class="badge badge-gray">Suspendido</span>',
    in_repair: '<span class="badge badge-orange">Reparación</span>',
    retired: '<span class="badge badge-red">Retirado</span>',
    sold: '<span class="badge badge-blue">Vendido</span>'
  };

  tbody.innerHTML = rows.map(r => {
    if (r.ok) {
      return `<tr>
        <td>${r.rowNo}</td>
        <td><strong class="font-mono text-indigo-900">${esc(r.code)}</strong></td>
        <td><div class="font-medium text-gray-800 text-xs">${esc(r.name)}</div></td>
        <td><span class="text-xs text-gray-600">${esc(r.category)}</span></td>
        <td class="font-semibold">${fmt(r.cost)}</td>
        <td>${r.is_depreciable === false ? '<span class="text-gray-400">No depr.</span>' : (r.is_immediate_depreciation ? '<span class="badge badge-indigo font-bold">1m (≤50 UVT)</span>' : `${r.useful_life_niif} m`)}</td>
        <td>${r.is_depreciable === false ? '<span class="text-gray-400">—</span>' : (r.initial_depreciation_niif ? `<strong class="text-emerald-700">${fmt(r.initial_depreciation_niif)}</strong>` : '$ 0')}</td>
        <td>${r.is_depreciable === false ? '<span class="text-gray-400">—</span>' : (r.last_depreciation_period ? `<span class="badge badge-purple font-mono">${esc(r.last_depreciation_period)}</span>` : '<span class="text-gray-400">Sin corte</span>')}</td>
        <td><span class="text-xxs text-gray-500">${esc(r.costCenterDisplay)}</span></td>
        <td>${statusMap[r.status] || `<span class="badge badge-green">${esc((window as any).translateStatus ? (window as any).translateStatus(r.status) : r.status)}</span>`}</td>
        <td><span class="badge ${r.mode === 'update' ? 'badge-orange' : 'badge-blue'}">${r.mode === 'update' ? 'Actualizar' : 'Crear'}</span></td>
      </tr>`;
    }
    return `<tr style="background:#FEF2F2">
      <td>${r.rowNo}</td>
      <td colspan="9" class="text-xs font-medium" style="color:#DC2626">${esc(r.error || 'Error en la fila')}</td>
      <td><span class="badge badge-red">Error</span></td>
    </tr>`;
  }).join('');

  summary.innerHTML = `<span style="color:${badRows.length ? '#B91C1C' : '#166534'}">
    <strong>${rows.length}</strong> fila(s) procesadas: <strong>${okRows.length}</strong> válida(s), <strong>${badRows.length}</strong> con error.
    ${badRows.length ? 'Las filas con error serán omitidas durante la importación.' : 'Todos los registros están listos para ejecutarse.'}
  </span>`;

  preview.classList.remove('hidden');
  if (okRows.length) runBtn.classList.remove('hidden');
  else runBtn.classList.add('hidden');
}

async function _executeMassFixedAssetsImport(rows: any[], onComplete?: () => Promise<void> | void) {
  if ((window as any)._massFixedAssetsImportInProgress) return;
  const valids = (rows || []).filter(r => r.ok && r.payload);
  if (!valids.length) return showToast('No hay registros válidos para importar', 'warning');

  (window as any)._massFixedAssetsImportInProgress = true;
  const runBtn = $('#btn-mass-assets-run') as HTMLButtonElement | null;
  const progressWrap = $('#mass-assets-progress-wrap');
  const progressBar = $('#mass-assets-progress-bar');
  const progressText = $('#mass-assets-progress-text');

  if (runBtn) {
    runBtn.disabled = true;
    runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Importando activos...';
  }
  progressWrap?.classList.remove('hidden');

  let created = 0, updated = 0, failed = 0;
  const failedRows: string[] = [];

  try {
    for (let i = 0; i < valids.length; i++) {
      const row = valids[i];
      const pct = Math.round((i / valids.length) * 100);
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (progressText) progressText.textContent = `Procesando ${i + 1} de ${valids.length}: [${row.code}] ${row.name}`;

      try {
        if (row.mode === 'update' && row.existingId) {
          await pb.update('niif_assets', row.existingId, row.payload);
          updated++;
        } else {
          await pb.create('niif_assets', row.payload);
          created++;
        }
      } catch (err: any) {
        failed++;
        failedRows.push(`Fila ${row.rowNo} (${row.code}): ${err.message}`);
      }
    }

    if (progressBar) progressBar.style.width = '100%';
    if (progressText) progressText.textContent = 'Carga de activos completada';

    await API.logAudit('IMPORT', 'niif_assets', 'bulk', `${created} activos creados, ${updated} actualizados, ${failed} con error`);
    if (failedRows.length) console.warn('[CargaMasivaActivosFijos] Errores en importación:', failedRows);

    showToast(
      `Catálogo de activos cargado: ${created} creados, ${updated} actualizados${failed ? `, ${failed} con error` : ''}`,
      failed ? 'warning' : 'success',
      6000
    );

    _loadSysInfo();
    closeModal();

    if (typeof onComplete === 'function') {
      try {
        await onComplete();
      } catch (err: any) {
        console.error('Error al ejecutar onComplete de carga de activos:', err);
      }
    }
  } finally {
    (window as any)._massFixedAssetsImportInProgress = false;
    if (runBtn) {
      runBtn.disabled = false;
      runBtn.innerHTML = '<i class="fas fa-bolt mr-1"></i>Ejecutar carga';
    }
  }
}

/* ══════════════════════════════════════════════════════════
   RENDER PRINCIPAL
══════════════════════════════════════════════════════════ */
async function renderUtilidades(container) {
  const isSuperAdmin = requireRole('superadmin');
  const isAdmin = requireRole('admin') || isSuperAdmin;
  const userRole = String(pb.currentUser?.role || '').toLowerCase().trim();
  const isContador = userRole === 'contador' || requireRole('contador');
  const canAdjustBranchCC = isAdmin || isContador;
  const canRenumber = isSuperAdmin;

  container.innerHTML = `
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
            ${isSuperAdmin ? `
              <button id="btn-backup-config-only" class="btn btn-primary btn-sm" style="background:#7C3AED;border-color:#7C3AED">
                <i class="fas fa-screwdriver-wrench"></i> Respaldo de parametrización (Plantilla)
              </button>
            ` : ''}
            <button id="btn-backup-restore" class="btn btn-outline btn-sm">
              <i class="fas fa-upload"></i> Restaurar respaldo
            </button>
          </div>
          <!-- Input oculto para selección de archivo -->
          <input type="file" id="backup-file-input" accept=".json" class="hidden">
        </div>

        ${isSuperAdmin ? `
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
        ` : ''}

        ${isAdmin ? `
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
        ` : ''}

        ${canRenumber ? `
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
        ` : ''}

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

        ${isAdmin ? `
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
        ` : ''}

        ${canAdjustBranchCC ? `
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
        ` : ''}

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
    </div>`;

  _backupInProgress = false;
  _restoreInProgress = false;
  _massTxImportInProgress = false;
  _massTpImportInProgress = false;
  _massAccImportInProgress = false;
  _massPhUnitsImportInProgress = false;
  _massPhBalancesImportInProgress = false;

  // Cargar última info de respaldo guardada localmente
  _loadLastBackupInfo();

  // Cargar estadísticas del sistema
  _loadSysInfo();

  // Listeners
  $('#btn-backup-create')?.addEventListener('click', () => _handleCreateBackup({ configOnly: false }));
  $('#btn-backup-config-only')?.addEventListener('click', () => _handleCreateBackup({ configOnly: true }));
  $('#btn-backup-restore')?.addEventListener('click', () => $('#backup-file-input')?.click());
  $('#backup-file-input')?.addEventListener('change', _handleRestoreFileSelected);

  $('#btn-mass-tx-template')?.addEventListener('click', _downloadMassTxTemplate);
  $('#btn-mass-tx-open')?.addEventListener('click', _openMassTxImportModal);
  $('#btn-mass-tp-template')?.addEventListener('click', _downloadMassTpTemplate);
  $('#btn-mass-tp-open')?.addEventListener('click', _openMassTpImportModal);
  $('#btn-mass-acc-template')?.addEventListener('click', _downloadMassAccTemplate);
  $('#btn-mass-acc-open')?.addEventListener('click', _openMassAccImportModal);
  $('#btn-mass-ph-units-template')?.addEventListener('click', _downloadMassPhUnitsTemplate);
  $('#btn-mass-ph-units-open')?.addEventListener('click', _openMassPhUnitsImportModal);
  $('#btn-mass-ph-bal-template')?.addEventListener('click', _downloadMassPhBalancesTemplate);
  $('#btn-mass-ph-bal-open')?.addEventListener('click', _openMassPhBalancesImportModal);
  $('#btn-mass-products-template')?.addEventListener('click', _downloadMassProductsTemplate);
  $('#btn-mass-products-open')?.addEventListener('click', _openMassProductsImportModal);
  $('#btn-mass-assets-template')?.addEventListener('click', _downloadMassFixedAssetsTemplate);
  $('#btn-mass-assets-open')?.addEventListener('click', () => _openMassFixedAssetsImportModal());

  // Listeners de Utilidades de Inventario
  $('#btn-inv-toma-fisica')?.addEventListener('click', () => {
    if (typeof (window as any)._openTomaFisicaModal === 'function') {
      (window as any)._openTomaFisicaModal();
    }
  });
  $('#btn-inv-reval-cost')?.addEventListener('click', () => {
    if (typeof (window as any)._openRevalorizacionModal === 'function') {
      (window as any)._openRevalorizacionModal();
    }
  });
  $('#btn-inv-mass-stock')?.addEventListener('click', () => {
    if (typeof (window as any)._openImportInventarioModal === 'function') {
      (window as any)._openImportInventarioModal();
    }
  });

  if (canRenumber) {
    $('#btn-renumber-tx-open')?.addEventListener('click', _openRenumberTxModal);
  }
  if (isSuperAdmin) {
    $('#btn-clear-db-execute')?.addEventListener('click', _handleClearDatabase);
    $('#btn-renumber-products-open')?.addEventListener('click', _openRenumberProductsModal);
  }
  if (isAdmin) {
    $('#btn-clear-period-open')?.addEventListener('click', _handleClearPeriod);
    $('#btn-bulk-replace-open')?.addEventListener('click', _openBulkReplaceModal);
    $('#btn-bulk-replace-tp-open')?.addEventListener('click', _openBulkReplaceThirdPartyModal);
  }
  if (canAdjustBranchCC) {
    $('#btn-bulk-branch-cc-open')?.addEventListener('click', _openBulkAssignBranchCcModal);
  }
}

/* ── Información del último backup (localStorage) ──────── */
function _loadLastBackupInfo() {
  const last = localStorage.getItem('gravy_last_backup') || localStorage.getItem('contaco_last_backup');
  if (!last) return;
  try {
    const info = JSON.parse(last);
    const el = $('#backup-last-info');
    const txt = $('#backup-last-text');
    if (el && txt) {
      txt.textContent = `Último respaldo: ${info.label} — ${info.records} registros`;
      el.classList.remove('hidden');
    }
  } catch { /* ignore */ }
}

/* ── Estadísticas del sistema ───────────────────────────── */
async function _loadSysInfo() {
  const el = $('#sysinfo-content');
  if (!el) return;

  const stats = await Promise.all(
    ['accounts', 'third_parties', 'transactions', 'tx_lines'].map(async col => {
      try {
        const r = await pb.list(col, { perPage: 1, page: 1 });
        return { col, total: r.totalItems };
      } catch { return { col, total: '—' }; }
    })
  );

  const labels = {
    accounts: 'Cuentas contables',
    third_parties: 'Terceros',
    transactions: 'Transacciones',
    tx_lines: 'Líneas contables',
  };

  el.innerHTML = stats.map(s => `
    <div class="flex items-center justify-between py-2 border-b last:border-0" style="border-color:#F3F4F6">
      <span class="text-sm" style="color:#374151">${labels[s.col]}</span>
      <span class="font-bold text-sm" style="color:#E87D1E">${typeof s.total === 'number' ? s.total.toLocaleString('es-CO') : s.total}</span>
    </div>
  `).join('') + `
    <div class="flex items-center justify-between pt-3 mt-1">
      <span class="text-xs" style="color:#9CA3AF">Versión GRAVY</span>
      <span class="badge badge-orange">v${BACKUP_VERSION}</span>
    </div>`;
}

/* ══════════════════════════════════════════════════════════
   CREAR BACKUP
══════════════════════════════════════════════════════════ */
async function _handleCreateBackup(options?: { configOnly?: boolean }) {
  if (_backupInProgress) return;
  _backupInProgress = true;

  const configOnly = options?.configOnly === true;
  const btn = configOnly ? $('#btn-backup-config-only') : $('#btn-backup-create');
  const btnOriginalHTML = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generando...'; }

  const progressWrap = $('#backup-progress-wrap');
  const progressBar = $('#backup-progress-bar');
  const progressLabel = $('#backup-progress-label');
  const progressPct = $('#backup-progress-pct');

  if (progressWrap) progressWrap.classList.remove('hidden');

  const setProgress = (label, pct) => {
    if (progressLabel) progressLabel.textContent = label;
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (progressPct) progressPct.textContent = `${Math.round(pct)}%`;
  };

  // Colecciones a excluir en el respaldo especial de parametrización (Plantilla)
  const excludedInConfigOnly = new Set([
    'third_parties', 'users', 'pets', 'commission_rules',
    'transactions', 'tx_lines', 'payments', 'bank_movements', 'payroll_lines',
    'payroll_documents', 'payroll_novelties', 'electronic_payrolls',
    'einvoice_docs', 'electronic_documents', 'electronic_document_items',
    'electronic_document_taxes', 'inventory_movements', 'inventory_movement_lines',
    'inventory_stock', 'consignment_settlements', 'consignment_settlement_lines',
    'purchase_invoices', 'purchase_invoice_lines', 'pos_shifts', 'invoices',
    'invoice_lines', 'sales_orders', 'sales_order_lines', 'sales_reservations',
    'sales_reservation_lines', 'appointments', 'ph_invoices', 'ph_invoice_lines',
    'ph_reservations', 'ph_pqrs', 'ph_individual_charges', 'inmo_contracts',
    'inmo_invoices', 'inmo_invoice_lines', 'inmo_property_history', 'crm_deals',
    'crm_interactions', 'logistica_deliveries', 'logistica_delivery_lines',
    'imports', 'import_lines', 'audit_log', 'agenda_vencimientos',
    'niif_asset_events', 'niif_asset_inventories', 'niif_assets', 'niif_leases',
    'clientes', 'spa_clients'
  ]);

  // Lista base de colecciones
  let collectionsToExport = [...BACKUP_COLLECTIONS];

  // Auto-descubrimiento dinámico: consultar la API de colecciones para detectar tablas nuevas
  try {
    const allCols = await pb.collections.getFullList({ sort: 'name' });
    const knownNames = new Set(collectionsToExport.map(c => c.name));
    for (const colDef of allCols) {
      if (colDef.name && !colDef.name.startsWith('_') && !knownNames.has(colDef.name)) {
        collectionsToExport.push({
          name: colDef.name,
          label: `Colección: ${colDef.name}`
        });
      }
    }
  } catch (discErr) {
    // Si no hay acceso a la API de colecciones (rol no admin), usar la lista estática
  }

  // Colecciones accesibles al usuario
  const accessible = collectionsToExport.filter(c => {
    if (configOnly && excludedInConfigOnly.has(c.name)) return false;
    if (c.name === 'audit_log' && !can('canViewAudit')) return false;
    return true;
  });

  // Obtener el nombre de la empresa activa desde localStorage
  let dbName = 'GRAVY';
  try {
    const activeCompany = JSON.parse(localStorage.getItem('gravy_active_company') || '{}');
    if (activeCompany && activeCompany.company_name) {
      dbName = activeCompany.company_name;
    }
  } catch (e) {
    console.warn('[Backup] Error al leer la empresa activa de localStorage:', e);
  }

  const backup = {
    _meta: {
      version: BACKUP_VERSION,
      created_at: (window as any).nowStr(),
      app: 'GRAVY',
      company: configOnly ? `${dbName} (Plantilla de Parametrización)` : dbName,
      type: configOnly ? 'config_template' : 'full',
      user: pb.currentUser?.email ?? 'desconocido',
    },
    collections: {},
  };

  let totalRecords = 0;

  try {
    for (let i = 0; i < accessible.length; i++) {
      const col = accessible[i];
      const pct = ((i / accessible.length) * 95);
      setProgress(`Exportando: ${col.label}...`, pct);

      try {
        const rows = await pb.listAll(col.name);
        backup.collections[col.name] = rows;
        totalRecords += rows.length;
      } catch (err) {
        // Colección no existe o sin permiso: omitir silenciosamente
        backup.collections[col.name] = [];
        console.warn(`[Backup] Colección omitida (${col.name}):`, err.message);
      }
    }

    setProgress('Generando archivo...', 97);

    // Sanitizar el nombre para el archivo
    const sanitizedDbName = dbName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_+|_+$/g, '');

    // Serializar en formato compacto para reducir peso del archivo y acelerar transferencia
    const json = JSON.stringify(backup);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const dateStr = (window as any).nowStr().slice(0, 16).replace(' ', '_').replace(':', '-');
    anchor.href = url;
    if (configOnly) {
      anchor.download = `${sanitizedDbName}_plantilla_config_${dateStr}.json`;
    } else {
      anchor.download = `${sanitizedDbName}_backup_${dateStr}.json`;
    }
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    setProgress('Completado', 100);

    // Guardar metadata del último backup
    const backupInfo = JSON.stringify({
      label: new Date().toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' }),
      records: totalRecords,
    });
    localStorage.setItem('gravy_last_backup', backupInfo);
    _loadLastBackupInfo();

    await API.logAudit('BACKUP_CREATED', 'sistema', null,
      configOnly ? `Respaldo de parametrización manual: ${totalRecords} registros exportados` : `Respaldo manual completo: ${totalRecords} registros exportados`);

    showToast(`Respaldo creado exitosamente — ${totalRecords.toLocaleString('es-CO')} registros`, 'success');

  } catch (err) {
    showToast(`Error al generar respaldo: ${err.message}`, 'error');
    console.error('[Backup]', err);
  } finally {
    _backupInProgress = false;
    if (btn) { btn.disabled = false; btn.innerHTML = btnOriginalHTML; }
    if (progressWrap) {
      setTimeout(() => progressWrap?.classList.add('hidden'), 2000);
    }
  }
}

/* ══════════════════════════════════════════════════════════
   RESTAURAR BACKUP
══════════════════════════════════════════════════════════ */
async function _handleRestoreFileSelected(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  // Limpiar el input para permitir reselección
  e.target.value = '';

  if (!can('canWrite') || !can('canDelete')) {
    showToast('No tienes permiso para restaurar un respaldo', 'error');
    return;
  }

  // Leer y validar el archivo primero
  let backup;
  try {
    const text = await file.text();
    backup = JSON.parse(text);
  } catch {
    showToast('El archivo no es un respaldo válido (JSON malformado)', 'error');
    return;
  }

  if (!backup._meta?.version || !backup.collections) {
    showToast('El archivo no corresponde a un respaldo de GRAVY', 'error');
    return;
  }

  // Confirmar con el usuario
  const meta = backup._meta;
  const colCount = Object.keys(backup.collections).length;
  const recCount = Object.values(backup.collections).reduce((s, r) => s + (r?.length ?? 0), 0);
  const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);

  // Crear desglose de colecciones con datos
  const collectionsSummary = Object.entries(backup.collections)
    .map(([colName, rows]) => {
      const arr = Array.isArray(rows) ? rows : [];
      const known = BACKUP_COLLECTIONS.find(c => c.name === colName);
      return {
        name: colName,
        label: known ? known.label : colName,
        count: arr.length
      };
    })
    .filter(item => item.count > 0)
    .sort((a, b) => b.count - a.count);

  const breakdownHTML = collectionsSummary.length > 0
    ? `<div class="mt-3 pt-3" style="border-top:1px solid #E5E7EB">
         <p class="text-xs font-bold uppercase mb-2" style="color:#4B5563">Desglose de colecciones a restaurar (${collectionsSummary.length})</p>
         <div class="max-h-40 overflow-y-auto rounded-lg p-2" style="background:#FFFFFF;border:1px solid #E5E7EB">
           <table class="w-full text-xs">
             <thead>
               <tr style="border-bottom:1px solid #F3F4F6;color:#6B7280;text-align:left">
                 <th class="pb-1">Módulo / Colección</th>
                 <th class="pb-1 text-right">Registros</th>
               </tr>
             </thead>
             <tbody>
               ${collectionsSummary.map(c => `
                 <tr style="border-bottom:1px solid #F9FAFB">
                   <td class="py-1" style="color:#1F2937">${esc(c.label)} <span style="color:#9CA3AF;font-size:10px">(${esc(c.name)})</span></td>
                   <td class="py-1 text-right font-bold" style="color:#7C3AED">${c.count.toLocaleString('es-CO')}</td>
                 </tr>
               `).join('')}
             </tbody>
           </table>
         </div>
       </div>`
    : '';

  openModal('Confirmar restauración de datos', `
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
          <span style="color:#6B7280">Versión:</span><strong style="color:#0D2137">${esc(meta.version)}</strong>
          ${meta.company ? `<span style="color:#6B7280">Empresa / Base:</span><strong style="color:#0D2137">${esc(meta.company)}</strong>` : ''}
          <span style="color:#6B7280">Fecha:</span><strong style="color:#0D2137">${esc(new Date(meta.created_at).toLocaleString('es-CO'))}</strong>
          <span style="color:#6B7280">Generado por:</span><strong style="color:#0D2137">${esc(meta.user)}</strong>
          <span style="color:#6B7280">Colecciones:</span><strong style="color:#0D2137">${colCount}</strong>
          <span style="color:#6B7280">Registros totales:</span><strong style="color:#E87D1E">${recCount.toLocaleString('es-CO')}</strong>
          <span style="color:#6B7280">Tamaño archivo:</span><strong style="color:#0D2137">${fileSizeMB} MB</strong>
        </div>
        ${breakdownHTML}
      </div>
      <p class="text-sm text-center" style="color:#374151">¿Deseas continuar con el proceso de restauración masiva?</p>
    </div>`,
    [
      { label: 'Cancelar', class: 'btn-outline', action: () => closeModal() },
      { label: 'Restaurar', class: 'btn-danger', action: () => _doRestore(backup) },
    ]);
}

async function _doRestore(backup) {
  if (_restoreInProgress) return;
  _restoreInProgress = true;
  closeModal();

  openModal('Restaurando respaldo...', `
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
    </div>`, []);

  try {
    const payload = JSON.stringify(backup);
    const res = await fetch(`${pb.baseUrl}/api/gravy/restore`, {
      method: 'POST',
      headers: pb.headers(),
      body: payload
    });

    const rawText = await res.text();
    let data: any = {};
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch {
      data = { message: rawText || `Error HTTP ${res.status}` };
    }

    if (!res.ok) {
      if (res.status === 413) {
        throw new Error('El respaldo excede el límite de tamaño permitido por el servidor (HTTP 413).');
      }
      throw new Error(data.message || `Error HTTP ${res.status} durante la restauración`);
    }

    closeModal();
    const msg = `Restauración completada con éxito — ${data.restored || 0} registros restaurados, ${data.skipped || 0} omitidos`;
    showToast(msg, (data.skipped || 0) > 0 ? 'warning' : 'success', 6000);
  } catch (err: any) {
    closeModal();
    const isNetworkErr = err instanceof TypeError && /fetch|network/i.test(err.message || '');
    const userMsg = isNetworkErr
      ? 'Se perdió la conexión con el servidor durante la restauración. Verifica que el servicio en puerto 8090 esté activo y revisa si el respaldo supera la capacidad del equipo.'
      : (err?.message || 'Error desconocido durante la restauración');
    showToast(`Error al restaurar: ${userMsg}`, 'error', 8000);
    console.error('[Restore Error]', err);
  } finally {
    _restoreInProgress = false;
    _loadSysInfo();
  }
}

/* ══════════════════════════════════════════════════════════
   LIMPIEZA DE BASE DE DATOS (SOLO SUPERADMIN)
══════════════════════════════════════════════════════════ */
function _handleClearDatabase() {
  if (!requireRole('superadmin')) {
    showToast('Solo los usuarios SUPERADMIN pueden realizar esta acción', 'error');
    return;
  }

  openModal('Limpieza de base de datos', `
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
    </div>`,
    [
      { label: 'Cancelar', class: 'btn-outline', action: () => closeModal() },
      {
        label: 'Sí, vaciar base de datos',
        class: 'btn-danger',
        action: () => {
          const val = ($('#clear-db-confirm-input') as HTMLInputElement)?.value;
          if (String(val).trim().toUpperCase() !== 'ELIMINAR') {
            showToast('Confirmación incorrecta', 'error');
            return;
          }
          _doClearDatabase();
        }
      },
    ]);
}

async function _doClearDatabase() {
  closeModal();
  showToast('Iniciando limpieza de la base de datos...', 'info');

  try {
    const res = await fetch(`${pb.baseUrl}/api/gravy/clear-data`, {
      method: 'POST',
      headers: pb.headers()
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Error desconocido durante la limpieza');
    }

    showToast(`Base de datos limpiada con éxito: ${data.cleared || 0} registros eliminados`, 'success', 6000);
  } catch (err: any) {
    showToast(`Error al limpiar la base de datos: ${err.message}`, 'error', 6000);
    console.error('[Clear Database Error]', err);
  } finally {
    _loadSysInfo();
  }
}

/* ── Limpieza por período (ADMIN/SUPERADMIN) ──────────────── */
async function _handleClearPeriod() {
  const isSuperAdmin = requireRole('superadmin');
  const isAdmin = requireRole('admin') || isSuperAdmin;
  if (!isAdmin) {
    showToast('Solo los usuarios administradores pueden realizar esta acción', 'error');
    return;
  }

  let txTypes: any[] = [];
  try {
    txTypes = await pb.listAll('transaction_types', { sort: 'code,name' });
  } catch (e) {
    console.warn('[Clear Period] Error fetching txTypes:', e);
  }

  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const lastDay = new Date(y, now.getMonth() + 1, 0).getDate();
  const defaultStart = `${y}-${m}-01`;
  const defaultEnd = `${y}-${m}-${String(lastDay).padStart(2, '0')}`;

  const txTypesOptionsHtml = txTypes.map(t =>
    `<option value="${t.id}" ${t.code === 'NM' ? 'selected' : ''}>[${t.code}] ${t.name || t.code}</option>`
  ).join('');

  openModal('<i class="fas fa-calendar-xmark mr-2" style="color:#F59E0B"></i>Limpieza y eliminación por período', `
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
            <input type="date" id="clear-period-start" class="form-input" value="${defaultStart}" style="border: 1px solid #D1D5DB; border-radius: 8px; padding: 8px; width: 100%;">
          </div>
          <div class="form-group">
            <label class="form-label font-bold text-xs" style="color:#374151">Fecha Final</label>
            <input type="date" id="clear-period-end" class="form-input" value="${defaultEnd}" style="border: 1px solid #D1D5DB; border-radius: 8px; padding: 8px; width: 100%;">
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
            ${txTypesOptionsHtml}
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
    </div>`,
    [
      { label: 'Cancelar', class: 'btn-outline', action: () => closeModal() },
      {
        label: 'Borrar por período',
        class: 'btn-warning',
        action: () => {
          const val = ($('#clear-period-confirm-input') as HTMLInputElement)?.value;
          if (String(val).trim().toUpperCase() !== 'REINICIAR') {
            showToast('Confirmación incorrecta', 'error');
            return;
          }

          const startDate = ($('#clear-period-start') as HTMLInputElement)?.value;
          const endDate = ($('#clear-period-end') as HTMLInputElement)?.value;

          if (!startDate || !endDate) {
            showToast('Fechas requeridas', 'error');
            return;
          }

          const isTxChecked = ($('#chk-clear-tx') as HTMLInputElement)?.checked;
          const txTypeMode = ($('input[name="cp-txtype-mode"]:checked') as HTMLInputElement)?.value;
          let selectedTxTypeIds: string[] = [];

          if (isTxChecked && txTypeMode === 'specific') {
            const selectEl = $('#cp-txtype-select') as HTMLSelectElement;
            if (selectEl) {
              selectedTxTypeIds = Array.from(selectEl.selectedOptions).map(opt => opt.value);
            }
            if (selectedTxTypeIds.length === 0) {
              showToast('Selecciona al menos un tipo de transacción o elige "Todos los tipos"', 'warning');
              return;
            }
          }

          const selections = {
            transactions: isTxChecked,
            tx_type_ids: selectedTxTypeIds,
            reset_payroll: ($('#chk-cp-reset-payroll') as HTMLInputElement)?.checked,
            clear_payroll_lines: ($('#chk-cp-clear-payroll-lines') as HTMLInputElement)?.checked,
            invoices: ($('#chk-clear-invoices') as HTMLInputElement)?.checked,
            purchase_invoices: ($('#chk-clear-pinvoices') as HTMLInputElement)?.checked,
            inventory_movements: ($('#chk-clear-invmovements') as HTMLInputElement)?.checked,
            bank_movements: ($('#chk-clear-bank') as HTMLInputElement)?.checked,
            payroll: ($('#chk-clear-payroll') as HTMLInputElement)?.checked
          };

          const hasSelection = selections.transactions || selections.invoices || selections.purchase_invoices ||
            selections.inventory_movements || selections.bank_movements || selections.payroll || selections.reset_payroll;
          if (!hasSelection) {
            showToast('Debes seleccionar al menos un componente a limpiar', 'error');
            return;
          }

          _doClearPeriod(startDate, endDate, selections);
        }
      },
    ]);

  // Event listeners en el modal
  const radioAll = $('input[name="cp-txtype-mode"][value="all"]');
  const radioSpecific = $('input[name="cp-txtype-mode"][value="specific"]');
  const wrapSelect = $('#cp-txtype-select-wrap');

  radioAll?.addEventListener('change', () => wrapSelect?.classList.add('hidden'));
  radioSpecific?.addEventListener('change', () => wrapSelect?.classList.remove('hidden'));

  // Handlers para Presets de fechas
  $('#btn-cp-preset-this-month')?.addEventListener('click', () => {
    const n = new Date();
    const Y = n.getFullYear();
    const M = String(n.getMonth() + 1).padStart(2, '0');
    const L = new Date(Y, n.getMonth() + 1, 0).getDate();
    ($('#clear-period-start') as HTMLInputElement).value = `${Y}-${M}-01`;
    ($('#clear-period-end') as HTMLInputElement).value = `${Y}-${M}-${String(L).padStart(2, '0')}`;
  });

  $('#btn-cp-preset-last-month')?.addEventListener('click', () => {
    const n = new Date();
    n.setMonth(n.getMonth() - 1);
    const Y = n.getFullYear();
    const M = String(n.getMonth() + 1).padStart(2, '0');
    const L = new Date(Y, n.getMonth() + 1, 0).getDate();
    ($('#clear-period-start') as HTMLInputElement).value = `${Y}-${M}-01`;
    ($('#clear-period-end') as HTMLInputElement).value = `${Y}-${M}-${String(L).padStart(2, '0')}`;
  });

  $('#btn-cp-preset-this-year')?.addEventListener('click', () => {
    const Y = new Date().getFullYear();
    ($('#clear-period-start') as HTMLInputElement).value = `${Y}-01-01`;
    ($('#clear-period-end') as HTMLInputElement).value = `${Y}-12-31`;
  });
}

async function _doClearPeriod(startDate: string, endDate: string, selections: any) {
  closeModal();
  showToast(`Iniciando limpieza desde ${startDate} hasta ${endDate}...`, 'info');

  try {
    const res = await fetch(`${pb.baseUrl}/api/gravy/clear-period`, {
      method: 'POST',
      headers: pb.headers(),
      body: JSON.stringify({ startDate, endDate, selections })
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Error desconocido durante la limpieza');
    }

    showToast(`Limpieza completada: ${data.cleared || 0} registros eliminados.`, 'success', 6000);
  } catch (err: any) {
    showToast(`Error al limpiar el período: ${err.message}`, 'error', 6000);
    console.error('[Clear Period Error]', err);
  } finally {
    _loadSysInfo();
  }
}


/* ══════════════════════════════════════════════════════════
   CARGA MASIVA DE TRANSACCIONES
══════════════════════════════════════════════════════════ */
function _addDaysStr(dateStr: string, days: number): string {
  if (!dateStr) return '';
  const d = new Date(`${dateStr}T00:00:00`);
  if (isNaN(d.getTime())) return '';
  d.setDate(d.getDate() + Number(days || 0));
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const r = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${r}`;
}

function _downloadMassTxTemplate() {
  const headers = [
    'grupo', 'fecha', 'descripcion', 'tercero', 'plazo_dias',
    'cuenta', 'debito', 'credito', 'tercero_linea', 'descripcion_linea',
    'doc_cruce', 'fecha_doc_cruce', 'fecha_vencimiento', 'sucursal'
  ];

  const rows = [
    { grupo: 'RC-00000001', fecha: '2026-05-01', descripcion: 'Registro recaudo factura FV-1001', tercero: '900123456', plazo_dias: 0, cuenta: '11100501', debito: 1500000, credito: 0, tercero_linea: '900123456', descripcion_linea: 'Ingreso a banco recaudo', doc_cruce: 'FV-1001', fecha_doc_cruce: '2026-01-15', fecha_vencimiento: '2026-02-14', sucursal: 'SUC01' },
    { grupo: 'RC-00000001', fecha: '2026-05-01', descripcion: 'Registro recaudo factura FV-1001', tercero: '900123456', plazo_dias: 0, cuenta: '13050501', debito: 0, credito: 1500000, tercero_linea: '900123456', descripcion_linea: 'Cruce cartera cliente', doc_cruce: 'FV-1001', fecha_doc_cruce: '2026-01-15', fecha_vencimiento: '2026-02-14', sucursal: 'SUC01' },
    { grupo: 'CE-00000002', fecha: '2026-05-02', descripcion: 'Pago proveedor factura FC-888', tercero: '901234567', plazo_dias: 30, cuenta: '22050101', debito: 450000, credito: 0, tercero_linea: '901234567', descripcion_linea: 'Cruce CxP proveedor', doc_cruce: 'FC-888', fecha_doc_cruce: '2026-03-01', fecha_vencimiento: '2026-03-31', sucursal: '' },
    { grupo: 'CE-00000002', fecha: '2026-05-02', descripcion: 'Pago proveedor factura FC-888', tercero: '901234567', plazo_dias: 30, cuenta: '11100501', debito: 0, credito: 450000, tercero_linea: '901234567', descripcion_linea: 'Salida de banco por pago', doc_cruce: 'FC-888', fecha_doc_cruce: '2026-03-01', fecha_vencimiento: '2026-03-31', sucursal: '' }
  ];

  const indications: Array<[string, string, string, string, string]> = [
    ['grupo', 'SÍ', 'Texto Alfanumérico', 'Identificador único del comprobante. Permite agrupar múltiples líneas en una sola transacción contable. Debe iniciar con el prefijo o código del Tipo de Transacción configurado (ej. Modo Continuo: RC-00000001, CE-00000002; Modo Mensual: FC-202601-000001, CC-202601-000002, o simplemente el número secuencial si inicia con el prefijo).', 'RC-00000001'],
    ['fecha', 'SÍ', 'Fecha (YYYY-MM-DD)', 'Fecha del comprobante contable. El período debe estar abierto en el sistema.', '2026-05-01'],
    ['descripcion', 'SÍ', 'Texto Libre', 'Concepto general o encabezado del comprobante contable.', 'Registro de recaudo cliente'],
    ['cuenta', 'SÍ', 'Código PUC Auxiliar', 'Código numérico de la cuenta contable auxiliar (debe ser cuenta de movimiento, no de mayor).', '11100501'],
    ['debito', 'SÍ (Débito o Crédito)', 'Número Positivo', 'Valor del movimiento en el débito. Una misma línea no puede tener valor en Débito y Crédito simultáneamente.', '1500000'],
    ['credito', 'SÍ (Débito o Crédito)', 'Número Positivo', 'Valor del movimiento en el crédito. Una misma línea no puede tener valor en Débito y Crédito simultáneamente.', '0'],
    ['tercero', 'NO / CONDICIONAL', 'NIT / Documento', 'Documento del tercero del encabezado. Si la cuenta requiere tercero, debe especificarse en el encabezado o en tercero_linea.', '900123456'],
    ['tercero_linea', 'NO', 'NIT / Documento', 'Documento del tercero específico de la línea contable. Sobrescribe al tercero del encabezado.', '900123456'],
    ['descripcion_linea', 'NO', 'Texto Libre', 'Detalle o leyenda específica de la línea contable. Si se omite, toma la descripción general.', 'Ingreso por recaudo de cartera'],
    ['doc_cruce', 'NO', 'Texto Alfanumérico', 'Número de factura o documento de referencia para cruce de cartera (CxC / CxP).', 'FV-1001'],
    ['fecha_doc_cruce', 'NO', 'Fecha (YYYY-MM-DD)', 'Fecha original de emisión de la factura o documento de cruce. Permite que los reportes y envejecimiento de cartera calculen la antigüedad exacta desde la fecha de origen del saldo.', '2026-01-15'],
    ['fecha_vencimiento', 'NO', 'Fecha (YYYY-MM-DD)', 'Fecha exacta de vencimiento de la cartera o documento de cruce. Si se omite pero se diligencia fecha_doc_cruce y plazo_dias, se calcula automáticamente.', '2026-02-14'],
    ['sucursal', 'NO', 'Código Sucursal', 'Código de la sucursal asignada al comprobante. Si se deja en blanco, utiliza la sucursal seleccionada en el modal.', 'SUC01']
  ];

  _generateTemplateXlsx({
    filename: 'plantilla_carga_transacciones',
    sheetName: 'Plantilla de Transacciones',
    headers,
    rows,
    indications
  });
}

async function _openMassTxImportModal() {
  if (!can('canWrite')) return showToast('No tienes permisos para importar transacciones', 'error');

  // ── Cargar sucursales antes de abrir el modal ──────────────
  let allBranches = [];
  try {
    allBranches = await pb.listAll('branches', { filter: 'active=true', ignoreBranch: true });
  } catch (_) { /* sin sucursales */ }
  const user = pb.currentUser;
  let allowedBranches = allBranches;
  if (user?.allowed_branches?.length) {
    allowedBranches = allBranches.filter((b: any) => user.allowed_branches.includes(b.id));
  }
  const activeBranchId = localStorage.getItem('active_branch_id') || 'TODAS';
  const defaultBranchId = activeBranchId !== 'TODAS'
    ? activeBranchId
    : (user?.default_branch_id || allowedBranches[0]?.id || '');

  const branchOptions = allowedBranches.map((b: any) =>
    `<option value="${esc(b.id)}" ${b.id === defaultBranchId ? 'selected' : ''}>${esc(b.code)} - ${esc(b.name)}</option>`
  ).join('');

  const branchSelector = allowedBranches.length
    ? `<div class="rounded-xl p-3 mb-3 flex items-center gap-3" style="background:#F5F3FF;border:1px solid #DDD6FE">
        <i class="fas fa-building-user" style="color:#7C3AED;font-size:1.1rem"></i>
        <div style="flex:1">
          <label class="text-xs font-semibold block mb-1" style="color:#5B21B6;text-transform:uppercase;letter-spacing:.05em">Sucursal destino</label>
          <select id="mass-tx-branch" class="form-input" style="font-size:13px;padding:5px 10px">
            ${branchOptions}
          </select>
        </div>
        <p class="text-xs" style="color:#7C3AED;max-width:200px">Aplica a todos los comprobantes sin sucursal propia en el archivo.</p>
      </div>`
    : `<div class="rounded-xl p-3 mb-3" style="background:#FEF9C3;border:1px solid #FDE68A">
        <p class="text-xs" style="color:#92400E"><i class="fas fa-triangle-exclamation mr-1"></i>No hay sucursales activas configuradas. Los comprobantes se crearán sin sucursal.</p>
      </div>`;

  openModal(
    '<i class="fas fa-file-import mr-2" style="color:#059669"></i>Carga masiva de transacciones',
    `
    <div class="mb-2">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>CSV</strong> o <strong>Excel (.xlsx/.xls)</strong> con líneas contables agrupadas por comprobante.<br>
        Si el <strong>comprobante</strong> ya existe en el sistema, sus líneas serán <strong>actualizadas automáticamente</strong>; si no existe, será <strong>creado</strong>.
      </p>

      ${branchSelector}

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
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-tx-run"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,
    true
  );

  let parsedGroups = [];
  let currentFileBuffer: ArrayBuffer | null = null;

  const dropZone = $('#mass-tx-drop-zone');
  const fileInput = $('#mass-tx-file-input') as HTMLInputElement;
  const runBtn = $('#btn-mass-tx-run');
  const clearBtn = $('#btn-mass-tx-clear');
  const sheetWrap = $('#mass-tx-sheet-wrap');
  const sheetSelect = $('#mass-tx-sheet-select') as HTMLSelectElement;

  const getSelectedBranchId = () =>
    ($('#mass-tx-branch') as HTMLSelectElement)?.value || defaultBranchId || null;

  const resetPreview = () => {
    parsedGroups = [];
    currentFileBuffer = null;
    sheetWrap?.classList.add('hidden');
    if (sheetSelect) sheetSelect.innerHTML = '';
    $('#mass-tx-preview')?.classList.add('hidden');
    $('#mass-tx-progress-wrap')?.classList.add('hidden');
    const resPanel = $('#mass-tx-result-panel');
    if (resPanel) {
      resPanel.classList.add('hidden');
      resPanel.innerHTML = '';
    }
    runBtn?.classList.add('hidden');
    const body = $('#mass-tx-preview-body');
    if (body) body.innerHTML = '';
    const summary = $('#mass-tx-summary');
    if (summary) summary.innerHTML = '';
    const filterBar = $('#mass-tx-filter-bar');
    if (filterBar) filterBar.innerHTML = '';
    const pagWrap = $('#mass-tx-pagination-wrap');
    if (pagWrap) {
      pagWrap.classList.add('hidden');
      pagWrap.innerHTML = '';
    }
    if (fileInput) fileInput.value = '';
  };

  const setDropDefault = () => {
    if (!dropZone) return;
    dropZone.style.borderColor = '#D1D5DB';
    dropZone.style.background = '#FAFAFA';
  };

  dropZone?.addEventListener('click', () => fileInput?.click());
  dropZone?.addEventListener('dragover', e => {
    e.preventDefault();
    if (!dropZone) return;
    dropZone.style.borderColor = '#7C3AED';
    dropZone.style.background = '#F5F3FF';
  });
  dropZone?.addEventListener('dragleave', () => setDropDefault());
  dropZone?.addEventListener('drop', e => {
    e.preventDefault();
    setDropDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file) processFile(file);
  });

  // Re-parse when branch changes so preview reflects the new branch label
  $('#mass-tx-branch')?.addEventListener('change', () => {
    if (parsedGroups.length) {
      _massTxRenderPreview(parsedGroups);
    }
  });

  sheetSelect?.addEventListener('change', async () => {
    if (!currentFileBuffer || !sheetSelect.value) return;
    showToast(`Cargando hoja "${sheetSelect.value}"...`, 'info', 2000);
    const parsed = _massTxParseExcel(currentFileBuffer, sheetSelect.value);
    parsedGroups = await _massTxBuildDraft(parsed.rows, getSelectedBranchId(), allowedBranches);
    _massTxRenderPreview(parsedGroups);
  });

  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) processFile(file);
  });

  $('#btn-mass-assets-modal-tpl')?.addEventListener('click', _downloadMassFixedAssetsTemplate);
  $('#btn-mass-assets-modal-tpl')?.addEventListener('click', _downloadMassFixedAssetsTemplate);
  clearBtn?.addEventListener('click', resetPreview);
  runBtn?.addEventListener('click', () => _executeMassTxImport(parsedGroups));

  async function processFile(file: File) {
    if (file.size > 8 * 1024 * 1024) return showToast('El archivo supera el límite de 8 MB', 'error');

    const ext = String(file.name.split('.').pop() || '').toLowerCase();
    let rawRows = [];

    try {
      if (ext === 'csv') {
        sheetWrap?.classList.add('hidden');
        rawRows = _massTxParseCsv(await file.text());
      } else if (ext === 'xlsx' || ext === 'xls') {
        const buffer = await file.arrayBuffer();
        currentFileBuffer = buffer;
        const parsed = _massTxParseExcel(buffer);
        rawRows = parsed.rows;

        // Configurar selector de hojas si hay múltiples hojas
        if (parsed.sheets && parsed.sheets.length > 1) {
          if (sheetSelect && sheetWrap) {
            sheetSelect.innerHTML = parsed.sheets.map((s: string) =>
              `<option value="${esc(s)}" ${s === parsed.activeSheet ? 'selected' : ''}>${esc(s)}</option>`
            ).join('');
            sheetWrap.classList.remove('hidden');
          }
        } else {
          sheetWrap?.classList.add('hidden');
        }
      } else {
        return showToast('Formato no soportado. Usa CSV, XLSX o XLS.', 'error');
      }
    } catch (err: any) {
      return showToast(`Error al leer el archivo: ${err.message}`, 'error');
    }

    if (!rawRows.length) return showToast('El archivo o la hoja seleccionada no contiene datos', 'warning');

    // Feedback de progreso para archivos grandes
    if (rawRows.length > 100) {
      showToast(`Procesando ${rawRows.length} filas, por favor espera...`, 'info', 3000);
    }

    parsedGroups = await _massTxBuildDraft(rawRows, getSelectedBranchId(), allowedBranches);
    _massTxRenderPreview(parsedGroups);
  }
}

function _massTxNormHeader(key) {
  return String(key || '')
    .replace(/\s*\(.*?\)/g, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '_')
    .trim();
}

function _massTxParseCsv(text) {
  const lines = String(text || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .filter(l => l.trim());
  if (!lines.length) return [];

  const split = (line) => {
    const fields = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
        continue;
      }
      if (ch === ',' && !inQuotes) {
        fields.push(cur.trim());
        cur = '';
        continue;
      }
      cur += ch;
    }
    fields.push(cur.trim());
    return fields;
  };

  const headers = split(lines[0]).map(_massTxNormHeader);
  return lines.slice(1).map(line => {
    const vals = split(line);
    const row = {};
    headers.forEach((h, i) => { row[h] = String(vals[i] ?? '').trim(); });
    return row;
  });
}

function _massTxParseExcel(arrayBuffer: ArrayBuffer, requestedSheet: string | null = null) {
  // cellDates:true → XLSX convierte celdas de fecha a objetos Date en vez de número serial
  const wb = (window as any).XLSX.read(arrayBuffer, { type: 'array', cellDates: true });
  const sheetNames: string[] = wb.SheetNames || [];

  // Si no se solicita una hoja específica, elegir inteligentemente la mejor hoja
  let chosenSheet = requestedSheet;
  if (!chosenSheet || !wb.Sheets[chosenSheet]) {
    // 1. Buscar hojas prioritarias con datos
    const priorityKeywords = ['datos', 'terceros', 'productos', 'cuentas', 'unidades', 'movimientos', 'inventario', 'plantilla', 'hoja1', 'sheet1'];
    for (const kw of priorityKeywords) {
      const match = sheetNames.find(n => n.toLowerCase().includes(kw) && !n.toLowerCase().includes('indicacion') && !n.toLowerCase().includes('instruccion'));
      if (match && wb.Sheets[match]) {
        const testRows: any[] = (window as any).XLSX.utils.sheet_to_json(wb.Sheets[match], { defval: '' });
        if (testRows.length > 0) {
          chosenSheet = match;
          break;
        }
      }
    }

    // 2. Si no se encontró por palabra clave, buscar la primera hoja con filas que no sea informativa
    if (!chosenSheet) {
      for (const name of sheetNames) {
        if (name.toLowerCase().includes('indicacion') || name.toLowerCase().includes('instruccion') || name.toLowerCase().includes('guia')) continue;
        const testWs = wb.Sheets[name];
        if (!testWs) continue;
        const testRows: any[] = (window as any).XLSX.utils.sheet_to_json(testWs, { defval: '' });
        if (testRows.length > 0) {
          chosenSheet = name;
          break;
        }
      }
    }

    // 3. Fallback: primera hoja disponible
    if (!chosenSheet) {
      chosenSheet = sheetNames.find(n => !n.toLowerCase().includes('indicacion')) || sheetNames[0] || '';
    }
  }

  const ws = chosenSheet ? wb.Sheets[chosenSheet] : wb.Sheets[sheetNames[0]];
  const rows = ws ? (window as any).XLSX.utils.sheet_to_json(ws, { defval: '' }) : [];

  // Convierte un valor de celda a string legible.
  const cellToStr = (v) => {
    if (v instanceof Date) {
      if (isNaN(v.getTime())) return '';
      const y = v.getFullYear();
      const m = String(v.getMonth() + 1).padStart(2, '0');
      const d = String(v.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
    return String(v ?? '').trim();
  };

  const parsedRows = rows.map(r => {
    const row = {};
    Object.entries(r).forEach(([k, v]) => {
      row[_massTxNormHeader(k)] = cellToStr(v);
    });
    return row;
  });

  return {
    sheets: sheetNames,
    activeSheet: chosenSheet,
    rows: parsedRows,
  };
}

function _massTxPick(raw, keys) {
  for (const k of keys) {
    const v = raw[k];
    if (v !== undefined && String(v).trim() !== '') return String(v).trim();
  }
  return '';
}

function _massTxDocKey(v) {
  return String(v || '').replace(/[^0-9a-z]/gi, '').toUpperCase();
}

function _massTxNum(v) {
  if (v === null || v === undefined || v === '') return 0;
  let s = String(v).trim();
  if (!s) return 0;
  if (s.includes(',') && s.includes('.')) {
    s = s.replace(/,/g, '');
  } else if (s.includes(',') && !s.includes('.')) {
    s = s.replace(/,/g, '.');
  }
  s = s.replace(/[^0-9.\-]/g, '');
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
}

async function _massTxBuildDraft(rawRows, fallbackBranchId = null, knownBranches = []) {
  const [accounts, txTypes, terceros] = await Promise.all([
    API.getAccounts(true),
    API.getTxTypes(),
    API.getTerceros({}),
  ]);

  // Índice de sucursales por código (para resolver columna 'sucursal' del archivo)
  const branchByCode = new Map();
  (knownBranches as any[]).forEach(b => {
    if (b.code) branchByCode.set(String(b.code).trim().toUpperCase(), b.id);
    branchByCode.set(String(b.id).trim(), b.id); // también por ID directo
  });

  const parentCodes = new Set(accounts.map(a => a.parent_code).filter(Boolean));
  const postableIds = new Set(accounts.filter(a => !parentCodes.has(a.code)).map(a => a.id));
  const accByCode = new Map(accounts.map(a => [String(a.code || '').trim(), a]));

  const txTypeByPrefix = new Map();
  const txTypeByCode = new Map();
  const txTypeById = new Map();

  txTypes.forEach(t => {
    const prefixKey = String(t.prefix || '').trim().toUpperCase();
    const codeKey = String(t.code || '').trim().toUpperCase();
    const idKey = String(t.id || '').trim();

    if (prefixKey) {
      txTypeByPrefix.set(prefixKey, t);
    }
    if (idKey) {
      txTypeById.set(idKey, t);
    }
    if (codeKey) {
      const existing = txTypeByCode.get(codeKey);
      // Priorizar la serie donde prefix === code o si aún no hay ninguna asignada
      if (!existing || (prefixKey === codeKey && String(existing.prefix || '').trim().toUpperCase() !== codeKey)) {
        txTypeByCode.set(codeKey, t);
      }
    }
  });

  const getTxType = (key) => {
    if (!key) return null;
    const k = String(key).trim().toUpperCase();
    // Prioridad 1: Coincidencia EXACTA por Prefijo/Serie (ej: NC, NCNM, NCFE, NCFC, FV, FE, CG, EF)
    if (txTypeByPrefix.has(k)) return txTypeByPrefix.get(k);
    // Prioridad 2: Coincidencia por Código de tipo general (ej: NC -> serie principal de NC)
    if (txTypeByCode.has(k)) return txTypeByCode.get(k);
    // Prioridad 3: Coincidencia por ID de PocketBase
    if (txTypeById.has(String(key).trim())) return txTypeById.get(String(key).trim());
    return null;
  };

  const thirdByDoc = new Map();
  terceros.forEach(t => {
    const key = _massTxDocKey(t.doc_number);
    if (key) thirdByDoc.set(key, t);
  });

  const groups = new Map();
  const upsertHdr = (g, field, val, label, rowNo) => {
    if (val === undefined || val === null || val === '') return;
    if (g[field] === undefined || g[field] === null || g[field] === '') {
      g[field] = val;
      return;
    }
    // Para paymentDays: si un valor es '0' y otro es > 0, tomar el plazo efectivo sin conflicto
    if (field === 'paymentDays') {
      if (String(g[field]).trim() === '0' && String(val).trim() !== '0') {
        g[field] = val;
        return;
      }
      if (String(val).trim() === '0' && String(g[field]).trim() !== '0') {
        return;
      }
    }
    if (g[field] !== val) {
      g.errors.push(`Fila ${rowNo}: valor inconsistente en ${label} ("${g[field]}" vs "${val}")`);
    }
  };

  for (let i = 0; i < rawRows.length; i++) {
    const raw = rawRows[i] || {};
    const rowNo = i + 2;
    const group = _massTxPick(raw, ['grupo', 'tx_group', 'comprobante', 'grupo_tx']);
    if (!group) continue;

    if (!groups.has(group)) {
      groups.set(group, {
        group,
        txDate: '',
        txDesc: '',
        thirdDoc: '',
        paymentDays: '',
        branchCode: '',   // código/id de sucursal leído del archivo
        lines: [],
        errors: [],
      });
    }

    const g = groups.get(group);
    upsertHdr(g, 'txDate', _massTxPick(raw, ['fecha', 'date', 'tx_date']), 'fecha', rowNo);
    upsertHdr(g, 'txDesc', _massTxPick(raw, ['descripcion', 'description', 'detalle']), 'descripcion', rowNo);
    upsertHdr(g, 'paymentDays', _massTxPick(raw, ['plazo_dias', 'payment_days', 'dias_pago']), 'plazo_dias', rowNo);
    upsertHdr(g, 'branchCode', _massTxPick(raw, ['sucursal', 'branch', 'branch_code', 'sucursal_codigo']), 'sucursal', rowNo);

    // Tercero de cabecera: se toma el PRIMER valor no vacío del grupo.
    // Si filas posteriores tienen un tercero diferente NO se trata como error:
    // en saldos iniciales y comprobantes multi-tercero es normal que cada línea
    // tenga su propio tercero. El valor diferente se usará como tercero_linea.
    const rowTerceroHdr = _massTxPick(raw, ['tercero', 'tercero_doc', 'nit_tercero', 'doc_tercero']);
    if (rowTerceroHdr && !g.thirdDoc) {
      g.thirdDoc = rowTerceroHdr; // Primer valor define el tercero de cabecera
    }

    const accountCode = _massTxPick(raw, ['cuenta', 'account', 'codigo_cuenta', 'account_code']);
    const debit = _massTxNum(_massTxPick(raw, ['debito', 'debit']));
    const credit = _massTxNum(_massTxPick(raw, ['credito', 'credit']));
    // Si hay tercero_linea explícito, usarlo; si no, usar el tercero de la fila
    // (cuando difiere del de cabecera, cada línea tiene su propio tercero)
    const explicitLineThird = _massTxPick(raw, ['tercero_linea', 'line_third', 'tercero_line']);
    const lineThirdDoc = explicitLineThird
      || (rowTerceroHdr && rowTerceroHdr !== g.thirdDoc ? rowTerceroHdr : '');
    const lineDesc = _massTxPick(raw, ['descripcion_linea', 'line_description', 'detalle_linea']);
    const crossDoc = _massTxPick(raw, ['doc_cruce', 'cross_doc_ref', 'documento_cruce']);
    const crossDocDate = _massTxPick(raw, ['fecha_doc_cruce', 'fecha_cruce', 'fecha_origen', 'fecha_factura_cruce', 'cross_doc_date']);
    const lineDueDate = _massTxPick(raw, ['fecha_vencimiento', 'due_date', 'vencimiento', 'fecha_vencimiento_cruce']);

    g.lines.push({
      rowNo,
      accountCode,
      debit,
      credit,
      lineThirdDoc,
      lineDesc,
      crossDoc,
      crossDocDate,
      lineDueDate
    });
  }

  const periodCache = new Map();
  const result = [];
  const seenNumbers = new Set();

  for (const g of groups.values()) {
    const groupErrors = [...g.errors];

    // ── Resolución de Tipo de Transacción y Consecutivo por la Serie del Grupo ──
    const groupStr = String(g.group || '').trim();

    // Intentamos separar prefijo y número del grupo (ej: "RC-001" -> "RC" y "001", o "FC-202601-000001" -> "FC" y "202601-000001")
    const parts = groupStr.split(/[-_\s]+/);
    let groupPrefix = '';
    let groupNumberStr = '';

    if (parts.length > 1) {
      groupPrefix = parts[0].toUpperCase();
      groupNumberStr = parts.slice(1).join('-');
    } else {
      // Intentar separar letras seguidas de dígitos (ej: "CD100" -> "CD" y "100")
      const matchLettersDigits = groupStr.match(/^([A-Za-z]+)(\d+)$/);
      if (matchLettersDigits) {
        groupPrefix = matchLettersDigits[1].toUpperCase();
        groupNumberStr = matchLettersDigits[2];
      } else {
        groupNumberStr = groupStr;
      }
    }

    // Buscar el tipo de transacción correspondiente a la serie (prefijo del grupo)
    let txType = null;
    if (groupPrefix) {
      txType = getTxType(groupPrefix);
    }

    // Si no se resolvió por prefijo, probar con el grupo completo
    if (!txType && groupStr) {
      txType = getTxType(groupStr);
    }

    if (!g.txDate) groupErrors.push('Falta fecha del comprobante');
    if (!txType) {
      groupErrors.push(`Serie / Tipo de transacción no encontrado para: "${groupPrefix || groupStr}". Asegúrate de que el nombre del grupo inicie con la serie correspondiente (ej: RC-001, CE-102, FC-202601-000001).`);
    }
    if (!g.txDesc) groupErrors.push('Falta descripción del comprobante');

    // Construir el número final formateado según el formato del grupo o modo del tipo
    let resolvedNumber = '';
    if (txType) {
      const prefix = String(txType.prefix || txType.code || 'TX').toUpperCase();
      const isPeriodMode = (txType.numbering_mode === 'period');

      // 1. Si el grupo ya contiene formato mensual explícito PREFIJO-YYYYMM-SEQ o YYYYMM-SEQ (ej: FC-202601-000001 o 202601-000001)
      const periodPattern = groupStr.match(/^(?:([A-Za-z0-9]+)[-_])?(\d{6})[-_](\d+)$/);
      if (periodPattern) {
        const periodTag = periodPattern[2];
        const seqNum = parseInt(periodPattern[3], 10);
        const paddedSeq = String(seqNum).padStart(6, '0');
        resolvedNumber = `${prefix}-${periodTag}-${paddedSeq}`;
      } else if (isPeriodMode) {
        // 2. Si está en modo mensual pero el grupo no tiene los 6 dígitos explícitos (ej: FC-1 o FC-000001), inferir período desde la fecha
        const dateStr = g.txDate || new Date().toISOString().slice(0, 10);
        const periodTag = dateStr.slice(0, 7).replace('-', '');
        const allNums = groupStr.match(/\d+/g);
        if (allNums && allNums.length > 0) {
          const seqNum = parseInt(allNums[allNums.length - 1], 10);
          const paddedSeq = String(seqNum).padStart(6, '0');
          resolvedNumber = `${prefix}-${periodTag}-${paddedSeq}`;
        } else {
          resolvedNumber = `${prefix}-${periodTag}-${groupStr}`;
        }
      } else {
        // 3. Modo Continuo: PREFIJO-00000001 (8 dígitos secuencia)
        let numVal = null;
        if (parts.length > 1) {
          const allNums = groupNumberStr.match(/\d+/g);
          if (allNums && allNums.length > 0) {
            numVal = parseInt(allNums[allNums.length - 1], 10);
          }
        } else {
          const numMatch = groupStr.match(/\d+/);
          if (numMatch) numVal = parseInt(numMatch[0], 10);
        }

        if (numVal !== null && !isNaN(numVal)) {
          const paddedNum = String(numVal).padStart(8, '0');
          resolvedNumber = `${prefix}-${paddedNum}`;
        } else {
          if (groupStr.toUpperCase().startsWith(prefix)) {
            resolvedNumber = groupStr;
          } else {
            resolvedNumber = `${prefix}-${groupStr}`;
          }
        }
      }
    } else {
      resolvedNumber = groupStr;
    }

    // Validar duplicados de número en el mismo archivo
    if (resolvedNumber && txType) {
      if (seenNumbers.has(resolvedNumber)) {
        groupErrors.push(`Número de comprobante duplicado en el archivo: ${resolvedNumber}`);
      } else {
        seenNumbers.add(resolvedNumber);
      }
    }

    let txThird = null;
    if (g.thirdDoc) {
      txThird = thirdByDoc.get(_massTxDocKey(g.thirdDoc));
      if (!txThird) groupErrors.push(`Tercero no encontrado (encabezado): ${g.thirdDoc}`);
    }

    if (g.txDate) {
      const periodKey = g.txDate.slice(0, 7);
      if (!periodCache.has(periodKey)) {
        let isClosed = false;
        if (typeof isPeriodClosed === 'function') {
          isClosed = await isPeriodClosed(g.txDate);
        }
        periodCache.set(periodKey, isClosed);
      }
      if (periodCache.get(periodKey)) {
        groupErrors.push(`El período ${periodKey} no está habilitado o está cerrado`);
      }
    }

    const validLines = [];
    for (const line of g.lines) {
      const acc = accByCode.get(String(line.accountCode || '').trim());
      if (!line.accountCode) {
        groupErrors.push(`Fila ${line.rowNo}: falta cuenta`);
        continue;
      }
      if (!acc) {
        groupErrors.push(`Fila ${line.rowNo}: cuenta no encontrada (${line.accountCode})`);
        continue;
      }
      if (!postableIds.has(acc.id)) {
        groupErrors.push(`Fila ${line.rowNo}: la cuenta ${acc.code} es de mayor; usa una cuenta auxiliar`);
      }

      const hasDebit = Number(line.debit || 0) > 0;
      const hasCredit = Number(line.credit || 0) > 0;
      if (hasDebit && hasCredit) {
        groupErrors.push(`Fila ${line.rowNo}: no puede tener débito y crédito al mismo tiempo`);
      }
      if (!hasDebit && !hasCredit) {
        groupErrors.push(`Fila ${line.rowNo}: debes registrar débito o crédito`);
      }

      let lineThird = null;
      if (line.lineThirdDoc) {
        lineThird = thirdByDoc.get(_massTxDocKey(line.lineThirdDoc));
        if (!lineThird) {
          groupErrors.push(`Fila ${line.rowNo}: tercero de línea no encontrado (${line.lineThirdDoc})`);
        }
      }

      if (acc.requires_third_party && !(lineThird?.id || txThird?.id)) {
        groupErrors.push(`Fila ${line.rowNo}: la cuenta ${acc.code} requiere tercero`);
      }

      if (line.crossDocDate && !/^\d{4}-\d{2}-\d{2}$/.test(line.crossDocDate)) {
        groupErrors.push(`Fila ${line.rowNo}: fecha_doc_cruce inválida ("${line.crossDocDate}"). Formato esperado: YYYY-MM-DD`);
      }
      if (line.lineDueDate && !/^\d{4}-\d{2}-\d{2}$/.test(line.lineDueDate)) {
        groupErrors.push(`Fila ${line.rowNo}: fecha_vencimiento inválida ("${line.lineDueDate}"). Formato esperado: YYYY-MM-DD`);
      }

      let computedDueDate = line.lineDueDate || '';
      if (!computedDueDate && line.crossDocDate && g.paymentDays) {
        computedDueDate = _addDaysStr(line.crossDocDate, Number(g.paymentDays || 0));
      }

      validLines.push({
        rowNo: line.rowNo,
        account_id: acc.id,
        debit: Number(line.debit || 0),
        credit: Number(line.credit || 0),
        third_party_id: lineThird?.id || txThird?.id || null,
        description: line.lineDesc || g.txDesc,
        cross_doc_ref: line.crossDoc || '',
        cross_doc_date: line.crossDocDate || '',
        due_date: computedDueDate || '',
      });
    }

    const totals = validLines.reduce((acc, l) => {
      acc.debit += Number(l.debit || 0);
      acc.credit += Number(l.credit || 0);
      return acc;
    }, { debit: 0, credit: 0 });

    if (validLines.length < 2) groupErrors.push('Se requieren al menos 2 líneas contables válidas');
    if (Math.abs(totals.debit - totals.credit) > 0.0001 || totals.debit <= 0) {
      groupErrors.push('Comprobante descuadrado: débito y crédito no coinciden');
    }

    // ── Resolver sucursal del grupo ──────────────────────────
    let resolvedBranchId: string | null = null;
    if (g.branchCode) {
      resolvedBranchId = branchByCode.get(String(g.branchCode).trim().toUpperCase())
        || branchByCode.get(String(g.branchCode).trim())
        || null;
      if (!resolvedBranchId) {
        groupErrors.push(`Sucursal no encontrada en el sistema: "${g.branchCode}". Se usará la sucursal del selector.`);
        resolvedBranchId = fallbackBranchId;
      }
    } else {
      resolvedBranchId = fallbackBranchId;
    }

    // Etiqueta visible de sucursal para la vista previa
    const branchLabel = resolvedBranchId
      ? ((knownBranches as any[]).find(b => b.id === resolvedBranchId)?.name || resolvedBranchId)
      : '—';

    const hasExplicitPaymentDays = g.paymentDays !== undefined && g.paymentDays !== null && String(g.paymentDays).trim() !== '';

    result.push({
      group: g.group,
      resolvedNumber,
      txDate: g.txDate,
      txTypeLabel: txType ? `${txType.prefix} - ${txType.name}` : '—',
      branchLabel,
      linesCount: validLines.length,
      debit: totals.debit,
      credit: totals.credit,
      mode: 'create',
      existingId: null,
      existingStatus: null,
      hasExplicitPaymentDays,
      ok: groupErrors.length === 0,
      errors: groupErrors,
      payload: groupErrors.length ? null : {
        txData: {
          tx_type_id: txType.id,
          number: resolvedNumber,
          date: g.txDate,
          description: g.txDesc,
          third_party_id: txThird?.id || null,
          user_id: pb.currentUser?.id,
          payment_days: parseInt(g.paymentDays, 10) || 0,
          cross_enabled: validLines.some(l => !!l.cross_doc_ref),
          status: 'active',
          branch_id: resolvedBranchId || null,
        },
        lines: validLines.map((l, i) => ({
          account_id: l.account_id,
          third_party_id: l.third_party_id,
          debit: l.debit,
          credit: l.credit,
          description: l.description,
          line_order: i + 1,
          cross_doc_ref: l.cross_doc_ref,
          cross_doc_date: l.cross_doc_date || null,
          due_date: l.due_date || null,
          branch_id: resolvedBranchId || null,
        })),
      },
    });
  }

  // ── Pre-chequeo masivo en 1 sola petición para detectar comprobantes existentes (Upsert) ──
  const allResolvedNumbers = result.map(r => r.resolvedNumber).filter(Boolean);
  const existingMap = await API.checkExistingTransactionsBulk(allResolvedNumbers);

  for (const r of result) {
    const ex = r.resolvedNumber ? existingMap[r.resolvedNumber] : null;
    if (!ex) continue;

    r.mode = 'update';
    r.existingId = ex.id;
    r.existingStatus = ex.status;

    if (String(ex.status || '').toLowerCase() === 'voided') {
      r.errors.push(`El comprobante ${r.resolvedNumber} se encuentra ANULADO en el sistema y no puede modificarse`);
      r.ok = false;
      r.payload = null;
      continue;
    }

    if (ex.date) {
      const exDateStr = String(ex.date).slice(0, 10);
      const exPeriodKey = exDateStr.slice(0, 7);
      if (exPeriodKey && !periodCache.has(exPeriodKey)) {
        let isClosed = false;
        if (typeof isPeriodClosed === 'function') {
          isClosed = await isPeriodClosed(exDateStr);
        }
        periodCache.set(exPeriodKey, isClosed);
      }
      if (exPeriodKey && periodCache.get(exPeriodKey)) {
        r.errors.push(`El comprobante existente ${r.resolvedNumber} pertenece a un período contable cerrado (${exPeriodKey})`);
        r.ok = false;
        r.payload = null;
        continue;
      }
    }

    if (r.ok && r.payload) {
      r.payload.txData.id = ex.id;
      r.payload.txData.allow_update = true;
      if (!r.hasExplicitPaymentDays) {
        delete r.payload.txData.payment_days;
      }
    }
  }

  // Orden estable para facilitar revisión visual
  return result.sort((a, b) => String(a.group).localeCompare(String(b.group)));
}

let _massTxActiveFilter: 'all' | 'create' | 'update' | 'error' = 'all';
let _massTxRenderLimit = 150;

function _massTxRenderPreview(groups, resetFilter = true) {
  const preview = $('#mass-tx-preview');
  const tbody = $('#mass-tx-preview-body');
  const summary = $('#mass-tx-summary');
  const runBtn = $('#btn-mass-tx-run');
  const filterBar = $('#mass-tx-filter-bar');
  const pagWrap = $('#mass-tx-pagination-wrap');
  if (!preview || !tbody || !summary || !runBtn) return;

  if (resetFilter) {
    _massTxActiveFilter = 'all';
    _massTxRenderLimit = 150;
  }

  // Etiqueta de sucursal actualmente seleccionada en el selector del modal
  const branchSel = $('#mass-tx-branch') as HTMLSelectElement;
  const selectedBranchLabel = branchSel
    ? (branchSel.options[branchSel.selectedIndex]?.text || '—')
    : '—';

  const okGroups = groups.filter(g => g.ok);
  const createGroups = okGroups.filter(g => g.mode !== 'update');
  const updateGroups = okGroups.filter(g => g.mode === 'update');
  const badGroups = groups.filter(g => !g.ok);
  const totalLines = groups.reduce((s, g) => s + (g.linesCount || 0), 0);
  const bigVoucher = okGroups.some(g => (g.linesCount || 0) > 50);

  // Renderizar barra de filtros rápidos (/web-design-system)
  if (filterBar) {
    const makeFilterBtn = (key: 'all' | 'create' | 'update' | 'error', label: string, count: number, activeBg: string, activeColor: string, activeBorder: string) => {
      const isAct = _massTxActiveFilter === key;
      const style = isAct
        ? `background:${activeBg};color:${activeColor};border:1px solid ${activeBorder};font-weight:700;box-shadow:0 1px 2px rgba(0,0,0,.05)`
        : `background:#F9FAFB;color:#6B7280;border:1px solid #E5E7EB;font-weight:500`;
      return `<button type="button" data-tx-filter="${key}" class="px-2.5 py-1 rounded-full text-[11px] transition-all cursor-pointer" style="${style}">
        ${label} <span class="ml-1 font-mono">${count}</span>
      </button>`;
    };

    filterBar.innerHTML = [
      makeFilterBtn('all', 'Todos', groups.length, '#EEF2FF', '#4338CA', '#C7D2FE'),
      makeFilterBtn('create', 'Nuevos (Crear)', createGroups.length, '#EFF6FF', '#1D4ED8', '#BFDBFE'),
      makeFilterBtn('update', 'Existentes (Actualizar)', updateGroups.length, '#FEF3C7', '#B45309', '#FDE68A'),
      badGroups.length ? makeFilterBtn('error', 'Con Error', badGroups.length, '#FEF2F2', '#B91C1C', '#FECACA') : '',
    ].join('');

    filterBar.querySelectorAll('[data-tx-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = (btn as HTMLElement).getAttribute('data-tx-filter') as any;
        if (f) {
          _massTxActiveFilter = f;
          _massTxRenderLimit = 150;
          _massTxRenderPreview(groups, false);
        }
      });
    });
  }

  const filteredGroups = groups.filter(g => {
    if (_massTxActiveFilter === 'create') return g.ok && g.mode !== 'update';
    if (_massTxActiveFilter === 'update') return g.ok && g.mode === 'update';
    if (_massTxActiveFilter === 'error') return !g.ok;
    return true;
  });

  const visibleGroups = filteredGroups.slice(0, _massTxRenderLimit);

  tbody.innerHTML = visibleGroups.map(g => {
    const isUpdate = g.mode === 'update';
    const detail = g.ok
      ? (isUpdate ? 'Existente en BD · Se actualizarán sus líneas contables' : 'Nuevo comprobante · Listo para crear')
      : (g.errors[0] || 'Error de validación');
    const branchDisplay = g.branchLabel || selectedBranchLabel;
    const linesBadge = g.ok && g.linesCount > 50
      ? `<span title="Comprobante con muchas líneas — se procesará con modo atómico" style="margin-left:4px;background:#FEF3C7;color:#92400E;border-radius:4px;padding:1px 5px;font-size:.65rem;font-weight:600">⚡ ${g.linesCount} lín.</span>`
      : '';

    let statusBadgeHtml = '';
    if (!g.ok) {
      statusBadgeHtml = '<span class="badge badge-red"><i class="fas fa-circle-xmark mr-1"></i>Error</span>';
    } else if (isUpdate) {
      statusBadgeHtml = '<span class="badge badge-orange" style="background:#FEF3C7;color:#B45309;border:1px solid #FDE68A"><i class="fas fa-arrows-rotate mr-1"></i>Actualizar</span>';
    } else {
      statusBadgeHtml = '<span class="badge badge-blue" style="background:#EFF6FF;color:#1D4ED8;border:1px solid #BFDBFE"><i class="fas fa-plus-circle mr-1"></i>Crear</span>';
    }

    const rowBg = !g.ok
      ? 'style="background:#FFF7F7"'
      : (isUpdate ? 'style="background:#FFFDF5"' : '');

    return `
      <tr ${rowBg}>
        <td><strong class="font-mono" style="color:#0D2137">${esc(g.resolvedNumber)}</strong><br><span class="text-gray-400" style="font-size:10px">${esc(g.group)}</span></td>
        <td>${esc(g.txDate || '—')}</td>
        <td>${esc(g.txTypeLabel || '—')}</td>
        <td>${esc(branchDisplay)}</td>
        <td>${g.linesCount}${linesBadge}</td>
        <td>${fmt(g.debit)}</td>
        <td>${fmt(g.credit)}</td>
        <td>${statusBadgeHtml}</td>
        <td class="text-xs" style="max-width:360px;white-space:normal;color:${!g.ok ? '#DC2626' : (isUpdate ? '#92400E' : '#374151')}">${esc(detail)}</td>
      </tr>`;
  }).join('');

  if (pagWrap) {
    if (filteredGroups.length > _massTxRenderLimit) {
      const remaining = filteredGroups.length - _massTxRenderLimit;
      pagWrap.classList.remove('hidden');
      pagWrap.innerHTML = `
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs" style="background:#F8FAFC;border:1px solid #E2E8F0;color:#475569">
          <span>Mostrando <strong>${visibleGroups.length}</strong> de <strong>${filteredGroups.length}</strong> comprobantes en vista previa</span>
          <button type="button" id="btn-mass-tx-show-more" class="font-semibold underline cursor-pointer" style="color:#7C3AED">Mostrar +250</button>
          <button type="button" id="btn-mass-tx-show-all" class="font-semibold underline cursor-pointer" style="color:#059669">Mostrar todos (${remaining} restantes)</button>
        </div>`;
      $('#btn-mass-tx-show-more')?.addEventListener('click', () => {
        _massTxRenderLimit += 250;
        _massTxRenderPreview(groups, false);
      });
      $('#btn-mass-tx-show-all')?.addEventListener('click', () => {
        _massTxRenderLimit = filteredGroups.length;
        _massTxRenderPreview(groups, false);
      });
    } else {
      pagWrap.classList.add('hidden');
      pagWrap.innerHTML = '';
    }
  }

  // Aviso de procesamiento por macro-lotes o comprobante grande
  const batchInfo = okGroups.length > 20 || bigVoucher
    ? `<div class="rounded-lg px-3 py-2 mt-2 text-xs flex items-center gap-2" style="background:#F0FDF4;border:1px solid #BBF7D0;color:#166534">
        <i class="fas fa-bolt" style="color:#059669"></i>
        <span>Modo de <strong>Alto Rendimiento por Macro-Lotes</strong> activo: ${okGroups.length} comprobantes (${totalLines} líneas) se procesarán en bloques transaccionales optimizados.</span>
       </div>`
    : '';

  summary.innerHTML = `
    <div class="rounded-xl p-3 mt-1" style="background:#F8FAFC;border:1px solid #E2E8F0;color:#334155">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
        <span>Total archivo: <strong>${groups.length}</strong> comprobante(s) (${totalLines} líneas)</span>
        <span style="color:#1D4ED8"><i class="fas fa-plus-circle mr-1"></i>Por crear: <strong>${createGroups.length}</strong></span>
        <span style="color:#B45309"><i class="fas fa-arrows-rotate mr-1"></i>Por actualizar: <strong>${updateGroups.length}</strong></span>
        ${badGroups.length ? `<span style="color:#B91C1C"><i class="fas fa-circle-xmark mr-1"></i>Con error (se omitirán): <strong>${badGroups.length}</strong></span>` : '<span style="color:#166534"><i class="fas fa-circle-check mr-1"></i><strong>Sin errores · Listo para ejecutar</strong></span>'}
      </div>
    </div>
    ${batchInfo}`;

  preview.classList.remove('hidden');
  if (okGroups.length) {
    runBtn.classList.remove('hidden');
    runBtn.innerHTML = `<i class="fas fa-bolt mr-1"></i>Ejecutar (${createGroups.length} crear, ${updateGroups.length} actualizar)`;
  } else {
    runBtn.classList.add('hidden');
  }
}

async function _executeMassTxImport(groups) {
  if (_massTxImportInProgress) return;
  if (!Array.isArray(groups) || !groups.length) return;

  const valids = groups.filter(g => g.ok && g.payload);
  if (!valids.length) return showToast('No hay comprobantes válidos para importar o actualizar', 'warning');

  _massTxImportInProgress = true;

  const runBtn = $('#btn-mass-tx-run') as HTMLButtonElement | null;
  const progressWrap = $('#mass-tx-progress-wrap');
  const progressBar = $('#mass-tx-progress-bar');
  const progressText = $('#mass-tx-progress-text');
  const resPanel = $('#mass-tx-result-panel');

  if (resPanel) {
    resPanel.classList.add('hidden');
    resPanel.innerHTML = '';
  }
  if (runBtn) {
    runBtn.disabled = true;
    runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Procesando lote...';
  }
  progressWrap?.classList.remove('hidden');

  let created = 0;
  let updated = 0;
  let failed = 0;
  const failedGroups: string[] = [];

  // Tamaño de macro-lote adaptativo (100 comprobantes por petición HTTP/transacción SQLite)
  const BATCH_SIZE = 100;
  const totalBatches = Math.ceil(valids.length / BATCH_SIZE);

  try {
    for (let b = 0; b < totalBatches; b++) {
      const startIdx = b * BATCH_SIZE;
      const slice = valids.slice(startIdx, startIdx + BATCH_SIZE);
      const pct = Math.round((startIdx / valids.length) * 100);
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (progressText) {
        progressText.textContent = totalBatches > 1
          ? `Procesando lote ${b + 1} de ${totalBatches} (comprobantes ${startIdx + 1} a ${startIdx + slice.length} de ${valids.length})...`
          : `Procesando ${valids.length} comprobante(s) en modo atómico...`;
      }

      const batchPayload = slice.map(draft => ({
        group: draft.resolvedNumber || draft.group,
        txData: {
          ...draft.payload.txData,
          allow_update: true,
        },
        lines: draft.payload.lines,
      }));

      try {
        const batchRes = await API.bulkUpsertTransactionsBatch(batchPayload);
        created += Number(batchRes.created || 0);
        updated += Number(batchRes.updated || 0);
        failed += Number(batchRes.failed || 0);
        if (Array.isArray(batchRes.errors) && batchRes.errors.length) {
          failedGroups.push(...batchRes.errors);
        }
      } catch (batchErr: any) {
        failed += slice.length;
        failedGroups.push(`Lote ${b + 1}: ${batchErr?.message || String(batchErr)}`);
      }
    }

    if (progressBar) progressBar.style.width = '100%';
    if (progressText) {
      progressText.textContent = `Proceso finalizado: ${created} creados, ${updated} actualizados${failed ? `, ${failed} con error` : ''}`;
    }

    // Mostrar panel visual de resultados y errores directamente en la UI (/web-design-system)
    if (resPanel) {
      const hasErrors = failed > 0;
      const panelBg = hasErrors ? '#FFFBEB' : '#F0FDF4';
      const panelBorder = hasErrors ? '#FDE68A' : '#BBF7D0';
      const titleColor = hasErrors ? '#92400E' : '#166534';
      const iconClass = hasErrors ? 'fa-triangle-exclamation text-amber-600' : 'fa-circle-check text-emerald-600';

      const errorsListHtml = failedGroups.length
        ? `<div class="mt-3 rounded-lg p-2.5 text-xs font-mono overflow-y-auto" style="max-height:160px;background:#FEF2F2;border:1px solid #FECACA;color:#991B1B">
            <p class="font-sans font-semibold mb-1" style="color:#7F1D1D">Detalle de errores (${failedGroups.length}):</p>
            <ul class="space-y-1 list-disc pl-4">
              ${failedGroups.map(e => `<li>${esc(e)}</li>`).join('')}
            </ul>
           </div>`
        : '';

      resPanel.innerHTML = `
        <div class="rounded-xl p-4 transition-all" style="background:${panelBg};border:1px solid ${panelBorder}">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-2.5">
              <i class="fas ${iconClass} text-lg"></i>
              <div>
                <h4 class="text-sm font-bold" style="color:${titleColor}">Resultado de la Carga Masiva</h4>
                <p class="text-xs" style="color:#4B5563">Se procesaron <strong>${valids.length}</strong> comprobantes válidos del archivo.</p>
              </div>
            </div>
            <div class="flex items-center gap-2 text-xs font-semibold">
              <span class="px-2.5 py-1 rounded-lg" style="background:#EFF6FF;color:#1D4ED8;border:1px solid #BFDBFE">Creados: ${created}</span>
              <span class="px-2.5 py-1 rounded-lg" style="background:#FEF3C7;color:#B45309;border:1px solid #FDE68A">Actualizados: ${updated}</span>
              ${failed ? `<span class="px-2.5 py-1 rounded-lg" style="background:#FEF2F2;color:#B91C1C;border:1px solid #FECACA">Con Error: ${failed}</span>` : ''}
            </div>
          </div>
          ${errorsListHtml}
        </div>`;
      resPanel.classList.remove('hidden');
    }

    await API.logAudit(
      'IMPORT',
      'transactions',
      'bulk',
      `Carga masiva: ${created} creadas, ${updated} actualizadas, ${failed} con error de ${valids.length} comprobantes válidos`
    );

    if (failedGroups.length) {
      console.warn('[CargaMasivaTx] Errores:', failedGroups);
    }

    showToast(
      `Carga masiva finalizada: ${created} creados, ${updated} actualizados${failed ? `, ${failed} con error` : ''}`,
      failed ? 'warning' : 'success',
      6000
    );

    _loadSysInfo();
  } finally {
    _massTxImportInProgress = false;
    if (runBtn) {
      runBtn.disabled = false;
      runBtn.innerHTML = '<i class="fas fa-bolt mr-1"></i>Ejecutar carga';
    }
  }
}

/* ══════════════════════════════════════════════════════════
   CARGA MASIVA DE TERCEROS
══════════════════════════════════════════════════════════ */
function _downloadMassTpTemplate() {
  const headers = [
    'doc_type', 'doc_number', 'person_type', 'type', 'razon_social',
    'nombres', 'apellidos', 'commercial_name', 'email', 'email2',
    'phone', 'phone2', 'contact_name', 'contact_phone', 'advisor',
    'address', 'country', 'dept_code', 'city_code', 'tax_regime',
    'credit_limit', 'max_invoices', 'payment_days', 'active', 'ciiu',
    'gc', 'ar', 'ei', 'rf', 'prf',
    'pi', 'piv', 'responsabilidades', 'is_retention_agent', 'bank_name',
    'bank_account', 'bank_account_type', 'payment_method', 'notes'
  ];

  const rows = [
    {
      doc_type: '31', doc_number: '900123456', person_type: 'JURIDICA', type: 'CLIENTE',
      razon_social: 'CERAMICAS CONSTRUHOGAR SAS', nombres: '', apellidos: '',
      commercial_name: 'CONSTRUHOGAR', email: 'construhogar@correo.com', email2: 'facturas@construhogar.com',
      phone: '6076330000', phone2: '3001234567', contact_name: 'CARLOS ORTIZ', contact_phone: '3001234567',
      advisor: 'JULIAN PEREZ', address: 'CR 8 73-25', country: 'CO', dept_code: '68',
      city_code: '68001', tax_regime: 'COMUN', credit_limit: 5000000, max_invoices: 3,
      payment_days: 30, active: 'Si', ciiu: '4752', gc: 'No', ar: 'No',
      ei: 'No', rf: 'NO', prf: 0, pi: 0, piv: 0, responsabilidades: '05;13;15;48;52',
      is_retention_agent: 'Si', bank_name: 'BANCO BOGOTA', bank_account: '123456789',
      bank_account_type: 'Ahorros', payment_method: '30', notes: 'Cliente corporativo'
    },
    {
      doc_type: '13', doc_number: '1234567890', person_type: 'NATURAL', type: 'PROVEEDOR',
      razon_social: '', nombres: 'JUAN CARLOS', apellidos: 'PEREZ GOMEZ',
      commercial_name: '', email: 'juan.perez@correo.com', email2: '',
      phone: '3109876543', phone2: '', contact_name: '', contact_phone: '',
      advisor: '', address: 'CL 45 12-30', country: 'CO', dept_code: '05',
      city_code: '05001', tax_regime: 'NO_RESP', credit_limit: 0, max_invoices: 1,
      payment_days: 0, active: 'Si', ciiu: '4711', gc: 'No', ar: 'No',
      ei: 'No', rf: 'NO', prf: 0, pi: 0, piv: 0, responsabilidades: '49',
      is_retention_agent: 'No', bank_name: '', bank_account: '',
      bank_account_type: 'Ahorros', payment_method: '10', notes: 'Proveedor insumos locales'
    }
  ];

  const indications: Array<[string, string, string, string, string]> = [
    ['doc_type', 'SÍ', 'Código Tipo Doc DIAN o Sigla', 'Tipo de documento fiscal de identificación. Se admiten códigos DIAN o siglas:\n- 31 o NIT: NIT\n- 13 o CC: Cédula de ciudadanía\n- 22 o CE: Cédula de extranjería\n- 12 o TI: Tarjeta de identidad\n- 11 o RC: Registro civil\n- 21 o TE: Tarjeta de extranjería\n- 41 o PAS: Pasaporte\n- 42 o DIE: Documento extranjero\n- 47 o PEP: Permiso Especial de Permanencia\n- 48 o PPT: Permiso Protección Temporal\n- 50 o EXT: NIT otro país\n- 91 o NUIP: NUIP', '31'],
    ['doc_number', 'SÍ', 'Texto / Numérico', 'Número de identificación sin puntos, espacios, guiones ni dígito de verificación. El sistema calcula automáticamente el DV.', '900123456'],
    ['person_type', 'SÍ', 'Texto (NATURAL / JURIDICA)', 'Tipo de persona legal ante la DIAN. Valores permitidos: NATURAL o JURIDICA.', 'JURIDICA'],
    ['type', 'SÍ', 'Texto (Rol)', 'Rol funcional principal del tercero. Valores permitidos: CLIENTE, PROVEEDOR, EMPLEADO, PROPIETARIO, OTRO.', 'CLIENTE'],
    ['razon_social', 'SÍ (si JURIDICA)', 'Texto Libre', 'Razón social completa para personas jurídicas (empresa/organización).', 'CERAMICAS CONSTRUHOGAR SAS'],
    ['nombres', 'SÍ (si NATURAL)', 'Texto Libre', 'Nombres de la persona natural.', 'JUAN CARLOS'],
    ['apellidos', 'SÍ (si NATURAL)', 'Texto Libre', 'Apellidos de la persona natural.', 'PEREZ GOMEZ'],
    ['commercial_name', 'NO', 'Texto Libre', 'Nombre o marca comercial conocida.', 'CONSTRUHOGAR'],
    ['tax_regime', 'NO', 'Código Régimen', 'Condición tributaria / Régimen del IVA DIAN. Valores permitidos:\n- COMUN (o RESP_IVA): Responsable de IVA\n- NO_RESP: No Responsable de IVA\n- SIMPLIFICADO (o SIMPLE): Régimen Simple\n- GRAN_CONTR: Gran Contribuyente', 'COMUN'],
    ['responsabilidades', 'NO', 'Códigos separados por ; o ,', 'Códigos de responsabilidades fiscales DIAN del RUT:\n05: Renta Ordinario | 07: Retefuente | 09: ReteIVA | 13: Gran Contribuyente | 14: Informante Exógena | 15: Autorretenedor | 23: Agente Retención IVA | 47: Régimen Simple | 48: Responsable IVA | 49: No Responsable IVA | 52: Facturador Electrónico', '05;13;15;48;52'],
    ['dept_code', 'NO', 'Código DANE Dpto (2 dígitos)', 'Código DANE del Departamento colombiano (Ej: 11 Bogotá, 05 Antioquia, 68 Santander, 76 Valle).', '68'],
    ['city_code', 'NO', 'Código DANE Municipio (5 dígitos)', 'Código DANE del Municipio colombiano (Ej: 11001 Bogotá, 05001 Medellín, 68001 Bucaramanga).', '68001'],
    ['advisor', 'NO', 'Nombre o Doc del Asesor', 'Asesor comercial asignado (empleado). Puede ser el nombre completo o número de documento del empleado.', 'JULIAN PEREZ'],
    ['email', 'NO', 'Correo Electrónico', 'Correo electrónico principal para facturación electrónica y notificaciones.', 'contacto@empresa.com'],
    ['email2', 'NO', 'Correo Electrónico 2', 'Correo alternativo o secundario.', 'facturas@empresa.com'],
    ['phone', 'NO', 'Teléfono / Celular', 'Teléfono principal de contacto.', '6076330000'],
    ['phone2', 'NO', 'Teléfono 2', 'Teléfono o celular secundario.', '3001234567'],
    ['address', 'NO', 'Dirección', 'Dirección física del domicilio fiscal.', 'CR 8 73-25'],
    ['ciiu', 'NO', 'Código Numérico (4 dígitos)', 'Código de actividad económica principal CIIU según RUT.', '4752'],
    ['credit_limit', 'NO', 'Número Positivo', 'Cupo límite de crédito comercial en pesos COP.', '5000000'],
    ['payment_days', 'NO', 'Número de Días', 'Plazo de crédito comercial en días por defecto.', '30'],
    ['max_invoices', 'NO', 'Número Entero', 'Número máximo de facturas abiertas en mora/crédito permitidas.', '3'],
    ['bank_name', 'NO', 'Texto', 'Nombre de la entidad bancaria del tercero o empleado (ej: Bancolombia).', 'Bancolombia'],
    ['bank_account', 'NO', 'Texto / Numérico', 'Número de cuenta bancaria.', '123456789'],
    ['bank_account_type', 'NO', 'Texto (Ahorros / Corriente)', 'Tipo de cuenta bancaria: Ahorros o Corriente.', 'Ahorros'],
    ['payment_method', 'NO', 'Código DIAN (30, 47, 10, 42)', 'Método de pago: 30 (Transf. ACH), 47 (Transf. Mismo Banco), 10 (Efectivo), 42 (Consignación).', '30'],
    ['active', 'NO', 'Texto (Si / No)', 'Estado del tercero: Si o No (por defecto Si).', 'Si']
  ];

  _generateTemplateXlsx({
    filename: 'plantilla_carga_terceros',
    sheetName: 'Plantilla de Terceros',
    headers,
    rows,
    indications
  });
}

async function _openMassTpImportModal() {
  if (!can('canWrite')) return showToast('No tienes permisos para importar terceros', 'error');

  openModal(
    '<i class="fas fa-users mr-2" style="color:#1D4ED8"></i>Carga masiva de terceros',
    `
    <div class="mb-2">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>CSV</strong> o <strong>Excel (.xlsx/.xls)</strong> con los terceros a registrar.
        Si el documento ya existe, el tercero será <strong>actualizado</strong>; si no existe, será <strong>creado con su Sede Principal</strong>.
      </p>
      <div class="rounded-xl p-3 mb-3" style="background:#EFF6FF;border:1px solid #BFDBFE;max-height:220px;overflow-y:auto">
        <p class="text-xs font-semibold mb-1" style="color:#1D4ED8;text-transform:uppercase;letter-spacing:.05em">Columnas requeridas</p>
        <div class="flex flex-wrap gap-2 mb-2">
          ${['doc_type', 'doc_number', 'person_type', 'type'].map(c => `<code class="text-xs px-2 py-0.5 rounded font-mono" style="background:#DBEAFE;color:#1E40AF">${c}</code>`).join('')}
        </div>
        <p class="text-xs font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Columnas opcionales</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${['razon_social', 'nombres', 'apellidos', 'commercial_name', 'email', 'email2', 'phone', 'phone2', 'contact_name', 'contact_phone', 'advisor', 'address', 'country', 'dept_code', 'city_code', 'tax_regime', 'credit_limit', 'max_invoices', 'payment_days', 'active', 'ciiu', 'gc', 'ar', 'ei', 'rf', 'prf', 'pi', 'piv', 'responsabilidades', 'is_retention_agent', 'bank_name', 'bank_account', 'bank_account_type', 'payment_method', 'notes'].map(c => `<code class="text-[10px] px-1.5 py-0.5 rounded font-mono" style="background:#F3F4F6;color:#4B5563">${c}</code>`).join('')}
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
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-tp-run"><i class="fas fa-bolt mr-1"></i>Ejecutar carga</button>`,
    true
  );

  let parsedRows = [];

  const dropZone = $('#mass-tp-drop-zone');
  const fileInput = $('#mass-tp-file-input');
  const runBtn = $('#btn-mass-tp-run');
  const clearBtn = $('#btn-mass-tp-clear');

  const resetPreview = () => {
    parsedRows = [];
    $('#mass-tp-preview')?.classList.add('hidden');
    runBtn?.classList.add('hidden');
    const body = $('#mass-tp-preview-body');
    if (body) body.innerHTML = '';
    const summary = $('#mass-tp-summary');
    if (summary) summary.innerHTML = '';
    if (fileInput) fileInput.value = '';
  };

  const dropDefault = () => {
    if (!dropZone) return;
    dropZone.style.borderColor = '#D1D5DB';
    dropZone.style.background = '#FAFAFA';
  };

  dropZone?.addEventListener('click', () => fileInput?.click());
  dropZone?.addEventListener('dragover', e => {
    e.preventDefault();
    if (!dropZone) return;
    dropZone.style.borderColor = '#1D4ED8';
    dropZone.style.background = '#EFF6FF';
  });
  dropZone?.addEventListener('dragleave', () => dropDefault());
  dropZone?.addEventListener('drop', e => {
    e.preventDefault();
    dropDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file) processFile(file);
  });
  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) processFile(file);
  });
  $('#btn-mass-assets-modal-tpl')?.addEventListener('click', _downloadMassFixedAssetsTemplate);
  $('#btn-mass-assets-modal-tpl')?.addEventListener('click', _downloadMassFixedAssetsTemplate);
  clearBtn?.addEventListener('click', resetPreview);
  runBtn?.addEventListener('click', () => _executeMassTpImport(parsedRows));

  async function processFile(file) {
    if (file.size > 8 * 1024 * 1024) return showToast('El archivo supera el límite de 8 MB', 'error');
    const ext = String(file.name.split('.').pop() || '').toLowerCase();
    let rawRows = [];
    try {
      if (ext === 'csv') {
        rawRows = _massTxParseCsv(await file.text());
      } else if (ext === 'xlsx' || ext === 'xls') {
        const parsed = _massTxParseExcel(await file.arrayBuffer());
        rawRows = Array.isArray(parsed) ? parsed : (parsed?.rows || []);
      } else {
        return showToast('Formato no soportado. Usa CSV, XLSX o XLS.', 'error');
      }
    } catch (err: any) {
      return showToast(`Error al leer el archivo: ${err.message}`, 'error');
    }
    if (!rawRows.length) return showToast('El archivo no contiene datos', 'warning');
    parsedRows = _massTpBuildDraft(rawRows);
    _massTpRenderPreview(parsedRows);
  }
}

/* Normaliza una fila a un draft de tercero { ok, payload, error, rowNo } */
function _massTpBuildDraft(rawRows) {
  const VALID_DOC_TYPES = new Set([
    '11', '12', '13', '21', '22', '31', '41', '42', '47', '48', '50', '91',
    'NIT', 'NITPE', 'CC', 'CE', 'TI', 'PAS', 'RC', 'PEP', 'PPT', 'DIE', 'TE', 'NUIP', 'EXT', 'NIT EXT'
  ]);
  const VALID_PERSON_TYPES = new Set(['NATURAL', 'JURIDICA']);
  const VALID_TP_TYPES = new Set(['CLIENTE', 'PROVEEDOR', 'EMPLEADO', 'PROPIETARIO', 'OTRO']);

  return rawRows.map((raw, i) => {
    const rowNo = i + 2; // +2 porque fila 1 es cabecera
    const get = (...keys) => {
      for (const k of keys) {
        const v = raw[_massTxNormHeader(k)];
        if (v !== undefined && String(v).trim() !== '') return String(v).trim();
      }
      return '';
    };

    const parseBool = (val, defaultVal = false) => {
      if (!val) return defaultVal;
      return !/^(no|0|false|inactivo|inactiva)$/i.test(val);
    };

    // Sanitizador de texto
    const _snz = (v: string) => v.replace(/^[/\s]+|[/\s]+$/g, '').trim();

    let docTypeRaw = get('doc_type', 'tipo_doc', 'tipo_documento').toUpperCase();
    let docType = docTypeRaw;
    if ((window as any).normalizeDocType) {
      docType = (window as any).normalizeDocType(docType);
    }
    const docNumber = get('doc_number', 'numero_doc', 'nit', 'documento', 'doc').replace(/[^0-9a-zA-Z]/g, '');
    const personType = get('person_type', 'tipo_persona', 'persona').toUpperCase() || 'NATURAL';
    let tpType = get('type', 'tipo', 'rol').toUpperCase() || 'CLIENTE';
    if (tpType === 'ACREEDOR' || tpType === 'TRANSPORTISTA') tpType = 'PROVEEDOR';
    if (tpType === 'VENDEDOR') tpType = 'EMPLEADO';

    // Nombre y Apellidos
    let bizName = _snz(get('razon_social', 'business_name', 'razon').toUpperCase());
    let firstName = _snz(get('nombres', 'first_name', 'nombre').toUpperCase());
    let lastName = _snz(get('apellidos', 'last_name', 'apellido').toUpperCase());
    let comName = _snz(get('commercial_name', 'nombre_comercial', 'marca').toUpperCase());
    const isNatural = personType === 'NATURAL';

    // Si es persona natural y solo vino el nombre completo en un solo campo
    if (isNatural && (!firstName || !lastName)) {
      const fullFallback = comName || bizName;
      if (fullFallback) {
        const parts = fullFallback.split(/\s+/).filter(Boolean);
        if (!firstName && parts.length > 1) {
          const mid = Math.ceil(parts.length / 2);
          firstName = parts.slice(0, mid).join(' ');
          if (!lastName) lastName = parts.slice(mid).join(' ');
        } else if (!firstName) {
          firstName = fullFallback;
        }
      }
    }

    const name = isNatural
      ? [firstName, lastName].filter(Boolean).join(' ')
      : (bizName || comName);

    // Opcionales de Contacto
    const email = get('email', 'correo').trim();
    const email2 = get('email2', 'correo2').trim();
    const phone = get('phone', 'telefono', 'tel').trim();
    const phone2 = get('phone2', 'telefono2', 'celular2').trim();
    const contactName = get('contact_name', 'contacto', 'nombre_contacto').trim();
    const contactPhone = get('contact_phone', 'telefono_contacto', 'tel_contacto').trim();
    const advisorRaw = get('advisor', 'asesor', 'vendedor').trim();
    const address = get('address', 'direccion').toUpperCase().trim();

    // DANE Geografía con padding de ceros a la izquierda (evita pérdida de '05' -> '5' en Excel)
    let rawDeptCode = get('dept_code', 'cod_dept', 'departamento_cod').replace(/[^0-9]/g, '');
    let rawCityCode = get('city_code', 'cod_mun', 'municipio_cod', 'ciudad_cod').replace(/[^0-9]/g, '');
    const deptCode = rawDeptCode ? rawDeptCode.padStart(2, '0') : '';
    const cityCode = rawCityCode ? rawCityCode.padStart(5, '0') : '';
    const country = get('country', 'pais').toUpperCase() || (deptCode ? 'CO' : 'CO');

    // Régimen Tributario
    const taxRegimeRaw = get('tax_regime', 'regimen', 'tax').toUpperCase();
    let taxRegime = '';
    if (taxRegimeRaw === 'RESP_IVA' || taxRegimeRaw === 'COMUN' || taxRegimeRaw === 'RESPONSABLE' || taxRegimeRaw === 'RESPONSABLE_IVA' || taxRegimeRaw === '48' || taxRegimeRaw === 'O-48') {
      taxRegime = 'COMUN';
    } else if (taxRegimeRaw === 'SIMPLE' || taxRegimeRaw === 'SIMPLIFICADO' || taxRegimeRaw === 'REGIMEN_SIMPLE' || taxRegimeRaw === '47' || taxRegimeRaw === 'O-47') {
      taxRegime = 'SIMPLIFICADO';
    } else if (taxRegimeRaw === 'NO_RESP' || taxRegimeRaw === 'NO_RESPONSABLE' || taxRegimeRaw === 'NO_RESPONSABLE_IVA' || taxRegimeRaw === 'R-99-PN' || taxRegimeRaw === '49' || taxRegimeRaw === '53') {
      taxRegime = 'NO_RESP';
    } else if (taxRegimeRaw === 'GRAN_CONTR' || taxRegimeRaw === 'GRAN_CONTRIBUYENTE' || taxRegimeRaw === '13' || taxRegimeRaw === 'O-13') {
      taxRegime = 'GRAN_CONTR';
    }

    const creditLimit = parseFloat(get('credit_limit', 'cupo_credito', 'cupo').replace(/[^0-9.]/g, '')) || 0;
    const maxInvoices = parseInt(get('max_invoices', 'max_facturas', 'facturas_maximas'), 10) || 1;
    const payDays = parseInt(get('payment_days', 'plazo_dias', 'plazo'), 10) || 0;
    const active = parseBool(get('active', 'activo', 'estado'), true);
    const ciiu = get('ciiu', 'actividad_economica', 'actividad').trim();
    const gc = parseBool(get('gc', 'gran_contribuyente'), false);
    const ar = parseBool(get('ar', 'autorretenedor'), false);
    const ei = parseBool(get('ei', 'exento_iva', 'exento'), false);
    const rf = get('rf', 'agente_retencion', 'retencion').toUpperCase() || 'NO';
    const prf = parseFloat(get('prf', 'tarifa_retefuente', 'retefuente')) || 0;
    const pi = parseFloat(get('pi', 'tarifa_reteica', 'reteica')) || 0;
    const piv = parseFloat(get('piv', 'tarifa_reteiva', 'reteiva')) || 0;
    const respStr = get('responsabilidades', 'resp', 'responsabilidades_fiscales');
    const resp = respStr ? respStr.split(/[;,]/).map(x => x.trim().toUpperCase()).filter(Boolean) : [];
    const isRetentionAgent = parseBool(get('is_retention_agent', 'agente_retencion_fuente'), false);
    const bankName = get('bank_name', 'banco').trim();
    const bankAccount = get('bank_account', 'cuenta_bancaria', 'cuenta').trim();
    const rawBankType = get('bank_account_type', 'tipo_cuenta', 'tipo_cuenta_bancaria').trim();
    const bankAccountType = rawBankType.toLowerCase().includes('corriente') ? 'Corriente' : 'Ahorros';
    const rawPaymentMethod = get('payment_method', 'metodo_pago', 'forma_pago').trim();
    const paymentMethod = rawPaymentMethod || (bankAccount ? '30' : '10');
    const notes = get('notes', 'notas', 'observaciones').trim();

    // Sincronizar gc y tax_regime con responsabilidades
    const isGc = resp.includes('13') || resp.includes('O-13') || gc;
    let finalTaxRegime = taxRegime;
    if (resp.length > 0) {
      if (resp.includes('13') || resp.includes('O-13')) {
        finalTaxRegime = 'GRAN_CONTR';
      } else if (resp.includes('47') || resp.includes('O-47')) {
        finalTaxRegime = 'SIMPLIFICADO';
      } else if (resp.includes('48')) {
        finalTaxRegime = 'COMUN';
      } else if (resp.includes('49') || resp.includes('53')) {
        finalTaxRegime = 'NO_RESP';
      }
    }
    if (!finalTaxRegime) {
      finalTaxRegime = personType === 'JURIDICA' ? 'COMUN' : 'NO_RESP';
    }

    // Cálculo automático del Dígito de Verificación (DV) para NITs
    const isNitDoc = ['31', '50', 'NIT', 'NITPE', 'EXT', 'NIT EXT'].includes(docType) || ['31', '50', 'NIT', 'NITPE', 'EXT', 'NIT EXT'].includes(docTypeRaw);
    const dv = (isNitDoc && docNumber && typeof calcDV === 'function') ? calcDV(docNumber) : '';

    // Validaciones
    if (!docTypeRaw) return { ok: false, rowNo, error: `Fila ${rowNo}: falta doc_type` };
    if (!VALID_DOC_TYPES.has(docTypeRaw) && !VALID_DOC_TYPES.has(docType))
      return { ok: false, rowNo, error: `Fila ${rowNo}: doc_type inválido (${docTypeRaw})` };
    if (!docNumber) return { ok: false, rowNo, error: `Fila ${rowNo}: falta doc_number` };
    if (!VALID_PERSON_TYPES.has(personType))
      return { ok: false, rowNo, error: `Fila ${rowNo}: person_type inválido (${personType})` };
    if (!VALID_TP_TYPES.has(tpType))
      return { ok: false, rowNo, error: `Fila ${rowNo}: type inválido (${tpType})` };
    if (isNatural && !firstName && !lastName)
      return { ok: false, rowNo, error: `Fila ${rowNo}: persona natural requiere nombres o apellidos` };
    if (!isNatural && !bizName && !comName)
      return { ok: false, rowNo, error: `Fila ${rowNo}: persona jurídica requiere razon_social` };
    if (!name)
      return { ok: false, rowNo, error: `Fila ${rowNo}: no se pudo determinar el nombre o razón social` };

    // Validar dept_code y city_code si se suministran
    let dept = '';
    let city = '';
    if (deptCode) {
      const depts = (window as any).GEO_DEPTS || (typeof GEO_DEPTS !== 'undefined' ? GEO_DEPTS : []);
      const deptRec = depts.find((d: any) => d.code === deptCode || d.name === deptCode);
      if (!deptRec)
        return { ok: false, rowNo, error: `Fila ${rowNo}: dept_code "${deptCode}" no encontrado en catálogo DANE` };
      dept = deptRec.name;
      if (cityCode) {
        const munis = typeof geoMunisByDept === 'function' ? geoMunisByDept(deptCode) : [];
        const muni = munis.find((m: any) => m.code === cityCode || m.name === cityCode);
        if (!muni)
          return { ok: false, rowNo, error: `Fila ${rowNo}: city_code "${cityCode}" no encontrado en depto ${deptCode} (${dept})` };
        city = muni.name;
      }
    }

    const payload: any = {
      doc_type: docType,
      doc_number: docNumber,
      dv,
      person_type: personType,
      type: tpType,
      first_name: firstName,
      last_name: lastName,
      business_name: bizName,
      commercial_name: comName,
      name,
      email,
      email2,
      phone,
      phone2,
      contact_name: contactName,
      contact_phone: contactPhone,
      advisor: advisorRaw, // resuelto a ID dinámicamente en _executeMassTpImport
      advisor_name: '',
      address,
      country,
      department: dept,
      dept_code: deptCode,
      city,
      city_code: cityCode,
      tax_regime: finalTaxRegime,
      credit_limit: creditLimit,
      max_invoices: maxInvoices,
      payment_days: payDays,
      active,
      ciiu,
      gc: isGc,
      ar,
      ei,
      rf,
      prf,
      pi,
      piv,
      resp,
      is_retention_agent: isRetentionAgent,
      bank_name: bankName,
      bank_account: bankAccount,
      bank_account_type: bankAccountType,
      payment_method: paymentMethod,
      notes,
    };

    return {
      ok: true,
      rowNo,
      docNumber,
      docType,
      dv,
      name,
      personType,
      tpType,
      email,
      active,
      payload,
    };
  });
}

function _massTpRenderPreview(rows) {
  const preview = $('#mass-tp-preview');
  const tbody = $('#mass-tp-preview-body');
  const summary = $('#mass-tp-summary');
  const runBtn = $('#btn-mass-tp-run');
  if (!preview || !tbody || !summary || !runBtn) return;

  const okRows = rows.filter(r => r.ok);
  const badRows = rows.filter(r => !r.ok);

  tbody.innerHTML = rows.map(r => {
    if (r.ok) {
      const abbr = (typeof docTypeAbbr === 'function' ? docTypeAbbr(r.docType) : r.docType) || r.docType;
      return `<tr>
        <td>${r.rowNo}</td>
        <td><span class="font-semibold" style="color:#1D4ED8">${esc(abbr)} ${esc(r.docNumber)}</span></td>
        <td><span class="font-mono text-xs font-bold" style="color:#D97706">${esc(r.dv ? '-' + r.dv : '—')}</span></td>
        <td>${esc(r.name)}</td>
        <td>${esc(r.personType)}</td>
        <td>${esc(r.tpType)}</td>
        <td>${esc(r.email || '—')}</td>
        <td><span class="badge ${r.active ? 'badge-green' : 'badge-gray'}">${r.active ? 'Activo' : 'Inactivo'}</span></td>
        <td><span class="badge badge-green">OK</span></td>
      </tr>`;
    }
    return `<tr style="background:#FFF7F7">
      <td>${r.rowNo}</td>
      <td colspan="7" class="text-xs" style="color:#EF4444">${esc(r.error || 'Error')}</td>
      <td><span class="badge badge-red">Error</span></td>
    </tr>`;
  }).join('');

  summary.innerHTML = `<span style="color:${badRows.length ? '#B91C1C' : '#166534'}">
    ${rows.length} fila(s): ${okRows.length} válida(s), ${badRows.length} con error.
    ${badRows.length ? 'Las filas con error serán omitidas.' : 'Listo para ejecutar.'}
  </span>`;

  preview.classList.remove('hidden');
  if (okRows.length) runBtn.classList.remove('hidden');
  else runBtn.classList.add('hidden');
}

async function _executeMassTpImport(rows) {
  if (_massTpImportInProgress) return;
  const valids = (rows || []).filter(r => r.ok && r.payload);
  if (!valids.length) return showToast('No hay filas válidas para importar', 'warning');

  _massTpImportInProgress = true;

  const runBtn = $('#btn-mass-tp-run');
  const progressWrap = $('#mass-tp-progress-wrap');
  const progressBar = $('#mass-tp-progress-bar');
  const progressText = $('#mass-tp-progress-text');

  if (runBtn) { runBtn.disabled = true; runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Importando...'; }
  progressWrap?.classList.remove('hidden');

  // Cargar terceros existentes para decidir create vs update y resolver advisor
  const existingByDoc = new Map<string, any>();
  const existingByDocNumberOnly = new Map<string, any>();
  const employeesByName = new Map<string, any>();
  const employeesByDoc = new Map<string, any>();

  try {
    const all = await pb.listAll('third_parties', {});
    all.forEach((t: any) => {
      const docClean = String(t.doc_number || '').replace(/[^0-9a-zA-Z]/g, '');
      const normType = (window as any).normalizeDocType ? (window as any).normalizeDocType(t.doc_type) : t.doc_type;
      if (docClean) {
        existingByDoc.set(`${normType}|${docClean}`, t);
        existingByDoc.set(`${t.doc_type}|${docClean}`, t);
        existingByDocNumberOnly.set(docClean, t);
      }
      if (t.type === 'EMPLEADO') {
        const empLabel = `${t.doc_number ? t.doc_number + ' - ' : ''}${t.name || ''}`.trim();
        const empObj = { id: t.id, name: t.name, doc_number: t.doc_number, label: empLabel };
        if (t.name) employeesByName.set(String(t.name).trim().toUpperCase(), empObj);
        if (docClean) employeesByDoc.set(docClean, empObj);
      }
    });
  } catch (err: any) {
    showToast(`Error al cargar terceros existentes: ${err.message}`, 'error');
    _massTpImportInProgress = false;
    if (runBtn) { runBtn.disabled = false; runBtn.innerHTML = '<i class="fas fa-bolt mr-1"></i>Ejecutar carga'; }
    return;
  }

  let created = 0, updated = 0, failed = 0;
  const failedRows = [];

  try {
    for (let i = 0; i < valids.length; i++) {
      const draft = valids[i];
      const pct = Math.round(((i + 1) / valids.length) * 100);
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (progressText) progressText.textContent = `Procesando ${i + 1} de ${valids.length}: ${draft.name}`;

      // Resolución de Asesor Comercial
      if (draft.payload.advisor) {
        const advStr = String(draft.payload.advisor).trim().toUpperCase();
        const advDoc = advStr.replace(/[^0-9a-zA-Z]/g, '');
        const matchedEmp = employeesByDoc.get(advDoc) || employeesByName.get(advStr);
        if (matchedEmp) {
          draft.payload.advisor = matchedEmp.id;
          draft.payload.advisor_name = matchedEmp.label;
        } else if (/^[a-zA-Z0-9]{15}$/.test(draft.payload.advisor)) {
          draft.payload.advisor = draft.payload.advisor;
          draft.payload.advisor_name = draft.payload.advisor_name || '';
        } else {
          draft.payload.advisor_name = draft.payload.advisor;
          draft.payload.advisor = '';
        }
      }

      const normDocType = draft.payload.doc_type;
      const docNumClean = draft.payload.doc_number;
      const key = `${normDocType}|${docNumClean}`;
      const existingRecord = existingByDoc.get(key) || existingByDocNumberOnly.get(docNumClean);

      try {
        let savedId = '';
        if (existingRecord) {
          await pb.update('third_parties', existingRecord.id, draft.payload);
          savedId = existingRecord.id;
          updated++;
        } else {
          const rec = await pb.create('third_parties', draft.payload);
          savedId = rec.id;
          existingByDoc.set(key, rec);
          existingByDocNumberOnly.set(docNumClean, rec);
          created++;
        }

        // Auto-sincronización / creación de Sede Principal en third_party_branches
        if (savedId) {
          try {
            const branches = await pb.listAll('third_party_branches', {
              filter: `third_party_id = "${savedId}" && is_main = true`
            }).catch(() => []);

            const branchPayload = {
              third_party_id: savedId,
              code: '001',
              name: 'Sede Principal',
              is_main: true,
              country: draft.payload.country || 'CO',
              department: draft.payload.department || '',
              dept_code: draft.payload.dept_code || '',
              city: draft.payload.city || '',
              city_code: draft.payload.city_code || '',
              address: draft.payload.address || '',
              phone: draft.payload.phone || '',
              phone2: draft.payload.phone2 || '',
              email: draft.payload.email || '',
              contact_name: draft.payload.contact_name || '',
              advisor: draft.payload.advisor || '',
              advisor_name: draft.payload.advisor_name || '',
              pi: draft.payload.pi || 0,
              active: draft.payload.active !== false,
              notes: 'Sede principal generada automáticamente'
            };

            if (!branches.length) {
              await pb.create('third_party_branches', branchPayload);
            }
          } catch (branchErr) {
            console.warn('[CargaMasivaTp] Aviso al sincronizar sucursal principal:', branchErr);
          }
        }
      } catch (err: any) {
        failed++;
        failedRows.push(`Fila ${draft.rowNo} (${draft.docNumber}): ${err.message}`);
      }
    }

    if (progressBar) progressBar.style.width = '100%';
    if (progressText) progressText.textContent = 'Proceso finalizado';

    await API.logAudit(
      'IMPORT', 'third_parties', 'bulk',
      `Carga masiva: ${created} creados, ${updated} actualizados, ${failed} con error`
    );

    if (failedRows.length) console.warn('[CargaMasivaTp] Errores:', failedRows);

    showToast(
      `Carga completada: ${created} creados, ${updated} actualizados${failed ? `, ${failed} con error` : ''}`,
      failed ? 'warning' : 'success',
      5500
    );

    _loadSysInfo();
  } finally {
    _massTpImportInProgress = false;
    if (runBtn) { runBtn.disabled = false; runBtn.innerHTML = '<i class="fas fa-bolt mr-1"></i>Ejecutar carga'; }
  }
}

/* ══════════════════════════════════════════════════════════
   CARGA MASIVA DE CUENTAS (Plan de Cuentas)
══════════════════════════════════════════════════════════ */

/** Descarga plantilla Excel de ejemplo con la pestaña 'Indicaciones' y campos de la BDD de cuentas contables. */
function _downloadMassAccTemplate() {
  const headers = [
    'codigo', 'nombre', 'tipo', 'naturaleza', 'requiere_tercero',
    'activa', 'maneja_cruce', 'maneja_retenciones', 'tipos_retencion',
    'ret_rate_reterenta', 'ret_rate_reteiva', 'ret_rate_reteica'
  ];

  const rows = [
    { codigo: '1', nombre: 'ACTIVO', tipo: 'act', naturaleza: 'debit', requiere_tercero: 'No', activa: 'Si', maneja_cruce: 'No', maneja_retenciones: 'No', tipos_retencion: '', ret_rate_reterenta: '', ret_rate_reteiva: '', ret_rate_reteica: '' },
    { codigo: '11', nombre: 'DISPONIBLE', tipo: 'act', naturaleza: 'debit', requiere_tercero: 'No', activa: 'Si', maneja_cruce: 'No', maneja_retenciones: 'No', tipos_retencion: '', ret_rate_reterenta: '', ret_rate_reteiva: '', ret_rate_reteica: '' },
    { codigo: '1105', nombre: 'CAJA', tipo: 'act', naturaleza: 'debit', requiere_tercero: 'No', activa: 'Si', maneja_cruce: 'No', maneja_retenciones: 'No', tipos_retencion: '', ret_rate_reterenta: '', ret_rate_reteiva: '', ret_rate_reteica: '' },
    { codigo: '110505', nombre: 'Caja General', tipo: 'act', naturaleza: 'debit', requiere_tercero: 'No', activa: 'Si', maneja_cruce: 'Si', maneja_retenciones: 'No', tipos_retencion: '', ret_rate_reterenta: '', ret_rate_reteiva: '', ret_rate_reteica: '' },
    { codigo: '236505', nombre: 'Retención en la fuente por pagar', tipo: 'pas', naturaleza: 'credit', requiere_tercero: 'Si', activa: 'Si', maneja_cruce: 'No', maneja_retenciones: 'Si', tipos_retencion: 'reterenta', ret_rate_reterenta: 3.5, ret_rate_reteiva: '', ret_rate_reteica: '' },
    { codigo: '24080501', nombre: 'Retención IVA por pagar', tipo: 'pas', naturaleza: 'credit', requiere_tercero: 'Si', activa: 'Si', maneja_cruce: 'No', maneja_retenciones: 'Si', tipos_retencion: 'reteiva', ret_rate_reterenta: '', ret_rate_reteiva: 15, ret_rate_reteica: '' }
  ];

  const indications: Array<[string, string, string, string, string]> = [
    ['codigo', 'SÍ', 'Texto Numérico', 'Código PUC oficial de la cuenta contable sin puntos ni espacios.', '11050501'],
    ['nombre', 'SÍ', 'Texto Libre', 'Nombre o denominación contable de la cuenta.', 'Caja General Sucursal Principal'],
    ['tipo', 'SÍ', 'Código Tipo Cuenta', 'Tipo de cuenta según catálogo base. Valores válidos:\n- act: Activo\n- pas: Pasivo\n- pat: Patrimonio\n- ing: Ingresos\n- gas: Gastos\n- cos: Costos\n- odd: Cuentas de Orden Deudoras\n- odc: Cuentas de Orden Acreedoras', 'act'],
    ['naturaleza', 'NO', 'Texto (debit / credit)', 'Naturaleza contable. Valores: debit (Débito) o credit (Crédito). Si se omite, se deduce automáticamente según el primer dígito de la clase PUC.', 'debit'],
    ['requiere_tercero', 'NO', 'Texto (Si / No)', 'Indica si la cuenta exige registrar documento de tercero en cada línea contable. Valores: Si o No.', 'Si'],
    ['activa', 'NO', 'Texto (Si / No)', 'Estado de la cuenta. Valores: Si o No (Si omitido, asume Si).', 'Si'],
    ['maneja_cruce', 'NO', 'Texto (Si / No)', 'Indica si la cuenta requiere registrar documento de cruce de cartera/factura. Valores: Si o No.', 'Si'],
    ['maneja_retenciones', 'NO', 'Texto (Si / No)', 'Indica si la cuenta aplica cálculo automático de retenciones. Valores: Si o No.', 'No'],
    ['tipos_retencion', 'NO', 'Texto (reterenta, reteiva, reteica)', 'Tipos de retención asociados separados por coma. Valores válidos: reterenta, reteiva, reteica.', 'reterenta'],
    ['ret_rate_reterenta', 'NO', 'Número Porcentaje', 'Porcentaje de tarifa de Retención en la Fuente a título de Renta.', '3.5'],
    ['ret_rate_reteiva', 'NO', 'Número Porcentaje', 'Porcentaje de tarifa de Retención de IVA.', '15'],
    ['ret_rate_reteica', 'NO', 'Número Porcentaje', 'Porcentaje de tarifa de Retención de ICA.', '0.7']
  ];

  _generateTemplateXlsx({
    filename: 'plantilla_plan_cuentas',
    sheetName: 'Plan de Cuentas',
    headers,
    rows,
    indications
  });
}

/**
 * Normaliza una fila cruda a payload completo de cuenta contable.
 * Soporta TODOS los campos de la BDD: incluyendo retenciones y cruce.
 * Los campos de retención son opcionales y tienen valores por defecto seguros.
 * Retorna { ok, payload, error, warnings? }.
 */
function _massAccNormalizeRow(raw, accTypes) {
  const get = (...keys) => {
    for (const k of keys) { const v = raw[k]; if (v !== undefined && v !== '') return String(v).trim(); }
    return '';
  };
  const parseBool = (val: string) => /^(s[ií]|yes|1|true)$/i.test(val);
  const parseFloat0 = (val: string) => { const n = parseFloat(val); return Number.isFinite(n) ? n : 0; };

  // ── Campos obligatorios
  const code = get('codigo', 'code', 'cod', 'cuenta');
  const name = get('nombre', 'name', 'descripcion', 'description');
  const tipoRaw = get('tipo', 'type', 'tipo_cuenta', 'account_type');

  if (!code) return { ok: false, error: 'Falta el código' };
  if (!/^\d+$/.test(code)) return { ok: false, error: `Código "${code}" no es numérico` };
  if (!name) return { ok: false, error: 'Falta el nombre' };
  if (!tipoRaw) return { ok: false, error: 'Falta el tipo de cuenta' };

  const tipoNorm = tipoRaw.toLowerCase().trim();
  const accType = accTypes.find(t =>
    String(t.code).toLowerCase() === tipoNorm ||
    t.name.toLowerCase().includes(tipoNorm)
  );
  if (!accType) return { ok: false, error: `Tipo "${tipoRaw}" no encontrado en account_types` };

  // ── Campos opcionales básicos
  const natRaw = get('naturaleza', 'nature', 'nat');
  const levelRaw = get('nivel', 'level');
  const parentCode = get('codigo_padre', 'parent_code', 'padre', 'parent');
  const thirdRaw = get('requiere_tercero', 'requires_third_party', 'tercero', 'req_tercero');
  const activeRaw = get('activa', 'active', 'estado');

  const nature = /^(c|cr|credit|credito|crédito)$/i.test(natRaw) ? 'credit' : 'debit';
  const LEVEL_MAP: Record<number, number> = { 1: 1, 2: 2, 4: 3, 6: 4, 8: 5, 10: 6 };
  const level = levelRaw ? Math.max(1, parseInt(levelRaw, 10) || 1) : (LEVEL_MAP[code.length] ?? code.length);
  // Calcular parent_code automáticamente si no se provee (según estructura PUC colombiano)
  let resolvedParent = parentCode;
  if (!resolvedParent && code.length > 1) {
    resolvedParent = code.length === 2 ? code.slice(0, 1) : code.slice(0, code.length - 2);
  }
  const requiresThird = parseBool(thirdRaw);
  const active = !/^(no|0|false|inactiva|inactivo)$/i.test(activeRaw);

  // ── Campos de comportamiento contable (NUEVOS)
  const manejaRaw = get('maneja_retenciones', 'retenciones', 'maneja_ret');
  const crucRaw = get('maneja_cruce', 'cruce', 'doc_cruce');
  const tiposRetRaw = get('tipos_retencion', 'tipos_ret', 'retencion_tipos');
  const rateRentaRaw = get('ret_rate_reterenta', 'tasa_reterenta', 'rate_renta');
  const rateIvaRaw = get('ret_rate_reteiva', 'tasa_reteiva', 'rate_iva');
  const rateIcaRaw = get('ret_rate_reteica', 'tasa_reteica', 'rate_ica');

  const manejaRetenciones = parseBool(manejaRaw);
  const manejaCruce = parseBool(crucRaw);

  // Normalizar tipos_retencion: admite 'reterenta,reteiva,reteica' o 'reterenta reteiva reteica'
  const VALID_TIPOS = ['reterenta', 'reteiva', 'reteica'];
  const tiposArr = tiposRetRaw
    ? tiposRetRaw.split(/[,;\s]+/).map(t => t.toLowerCase().trim()).filter(t => VALID_TIPOS.includes(t))
    : [];
  const tiposRetencion = manejaRetenciones ? tiposArr.join(',') : '';

  const retRateReterenta = manejaRetenciones && tiposArr.includes('reterenta') ? parseFloat0(rateRentaRaw) : 0;
  const retRateReteiva = manejaRetenciones && tiposArr.includes('reteiva') ? parseFloat0(rateIvaRaw) : 0;
  const retRateReteica = manejaRetenciones && tiposArr.includes('reteica') ? parseFloat0(rateIcaRaw) : 0;

  // Advertencias no bloqueantes
  const warnings: string[] = [];
  if (manejaRetenciones && !tiposArr.length) {
    warnings.push('maneja_retenciones=Si pero no se definieron tipos_retencion');
  }

  return {
    ok: true,
    warnings: warnings.length ? warnings : undefined,
    payload: {
      code,
      name,
      account_type_id: accType.id,
      nature,
      level,
      parent_code: resolvedParent,
      requires_third_party: requiresThird,
      active,
      // Campos de comportamiento contable
      maneja_cruce: manejaCruce,
      maneja_retenciones: manejaRetenciones,
      tipos_retencion: tiposRetencion,
      ret_rate_reterenta: retRateReterenta,
      ret_rate_reteiva: retRateReteiva,
      ret_rate_reteica: retRateReteica,
    },
  };
}

/** Abre el modal de importación masiva de cuentas — soporta TODOS los campos de la BDD. */
async function _openMassAccImportModal() {
  if (!can('canWrite')) return showToast('No tienes permisos para importar cuentas', 'error');
  if (_massAccImportInProgress) return showToast('Importación en curso, espera...', 'warning');

  const accTypes = await pb.listAll('account_types', { sort: 'code' });

  const reqCols = ['codigo', 'nombre', 'tipo'];
  const optColsBase = ['naturaleza', 'requiere_tercero', 'activa', 'maneja_cruce'];
  const optColsRet = ['maneja_retenciones', 'tipos_retencion', 'ret_rate_reterenta', 'ret_rate_reteiva', 'ret_rate_reteica'];

  openModal(
    '<i class="fas fa-list-tree mr-2" style="color:#6D28D9"></i>Importar Plan de Cuentas',
    `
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
          ${reqCols.map(c => `<code class="text-xs px-2 py-0.5 rounded" style="background:#EDE9FE;color:#6D28D9;font-weight:700">${c}</code>`).join('')}
        </div>
        <p class="text-xs font-semibold mb-1" style="color:#4B5563;text-transform:uppercase;letter-spacing:.05em">Opcionales — Generales</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${optColsBase.map(c => `<code class="text-xs px-2 py-0.5 rounded" style="background:#F3F4F6;color:#6B7280">${c}</code>`).join('')}
        </div>
        <p class="text-xs font-semibold mb-1" style="color:#D97706;text-transform:uppercase;letter-spacing:.05em">Opcionales — Retenciones</p>
        <div class="flex flex-wrap gap-1.5 mb-2">
          ${optColsRet.map(c => `<code class="text-xs px-2 py-0.5 rounded" style="background:#FFFBEB;color:#D97706">${c}</code>`).join('')}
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
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-acc-run"><i class="fas fa-bolt mr-1"></i>Ejecutar importación</button>`,
    true
  );

  let parsedRows = [];

  const dropZone = document.getElementById('mass-acc-drop');
  const fileInput = document.getElementById('mass-acc-file-input') as HTMLInputElement;

  document.getElementById('btn-mass-acc-dl-tmpl')?.addEventListener('click', _downloadMassAccTemplate);

  dropZone?.addEventListener('click', () => fileInput?.click());
  dropZone?.addEventListener('dragover', e => {
    e.preventDefault();
    (dropZone as HTMLElement).style.borderColor = '#6D28D9';
    (dropZone as HTMLElement).style.background = '#F5F3FF';
  });
  dropZone?.addEventListener('dragleave', () => {
    (dropZone as HTMLElement).style.borderColor = '#D1D5DB';
    (dropZone as HTMLElement).style.background = '#FAFAFA';
  });
  dropZone?.addEventListener('drop', e => {
    e.preventDefault();
    (dropZone as HTMLElement).style.borderColor = '#D1D5DB';
    (dropZone as HTMLElement).style.background = '#FAFAFA';
    const file = (e as DragEvent).dataTransfer?.files?.[0];
    if (file) processFile(file);
  });
  fileInput?.addEventListener('change', () => { if (fileInput.files?.[0]) processFile(fileInput.files[0]); });

  document.getElementById('btn-mass-acc-clear')?.addEventListener('click', () => {
    parsedRows = [];
    document.getElementById('mass-acc-preview')?.classList.add('hidden');
    document.getElementById('btn-mass-acc-run')?.classList.add('hidden');
    if (fileInput) fileInput.value = '';
  });

  async function processFile(file: File) {
    if (file.size > 5 * 1024 * 1024) return showToast('El archivo supera 5 MB', 'error');
    const ext = file.name.split('.').pop()?.toLowerCase();
    let rawRows: any[] = [];
    try {
      if (ext === 'csv') {
        rawRows = _massTxParseCsv(await file.text());
      } else if (ext === 'xlsx' || ext === 'xls') {
        const parsed = _massTxParseExcel(await file.arrayBuffer());
        rawRows = Array.isArray(parsed) ? parsed : (parsed?.rows || []);
      } else {
        return showToast('Formato no soportado. Usa XLSX, XLS o CSV.', 'error');
      }
    } catch (e: any) {
      return showToast('Error al leer el archivo: ' + e.message, 'error');
    }
    if (!rawRows.length) return showToast('El archivo no contiene filas de datos', 'warning');
    parsedRows = rawRows.map((r, i) => ({ idx: i + 1, ..._massAccNormalizeRow(r, accTypes) }));
    renderPreview(parsedRows);
  }

  function renderPreview(rows: any[]) {
    const tbody = document.getElementById('mass-acc-preview-body');
    const count = document.getElementById('mass-acc-count');
    const summary = document.getElementById('mass-acc-summary');
    const runBtn = document.getElementById('btn-mass-acc-run');
    const preview = document.getElementById('mass-acc-preview');
    if (!tbody || !count || !summary || !preview) return;

    const okRows = rows.filter(r => r.ok);
    const errRows = rows.filter(r => !r.ok);
    const warnRows = rows.filter(r => r.ok && r.warnings?.length);
    count.textContent = `${rows.length} fila(s) — ${okRows.length} válidas, ${errRows.length} con error${warnRows.length ? `, ${warnRows.length} con advertencias` : ''}`;

    tbody.innerHTML = rows.map((r, i) => {
      if (!r.ok) {
        return `<tr style="background:#FFF7F7">
          <td style="color:#EF4444">${i + 1}</td>
          <td colspan="7" style="color:#EF4444">
            <i class="fas fa-circle-xmark mr-1"></i>${esc(r.error)}
          </td>
          <td><span class="badge badge-red">Error</span></td>
        </tr>`;
      }

      const p = r.payload;
      const typeName = accTypes.find((t: any) => t.id === p.account_type_id)?.name ?? '?';

      // Badge naturaleza
      const natBadge = p.nature === 'credit'
        ? `<span class="badge" style="background:#DCFCE7;color:#166534">Cr</span>`
        : `<span class="badge" style="background:#EFF6FF;color:#1e40af">Db</span>`;

      // Badge req. tercero
      const tercBadge = p.requires_third_party
        ? `<span class="badge badge-orange" style="font-size:10px">Sí</span>`
        : `<span style="color:#9CA3AF;font-size:11px">No</span>`;

      // Badge cruce
      const cruceBadge = p.maneja_cruce
        ? `<span class="badge badge-blue" style="font-size:10px">Sí</span>`
        : `<span style="color:#9CA3AF;font-size:11px">No</span>`;

      // Retenciones compactas
      let retCell = `<span style="color:#9CA3AF;font-size:11px">No</span>`;
      if (p.maneja_retenciones) {
        const LABELS: Record<string, string> = { reterenta: 'Renta', reteiva: 'IVA', reteica: 'ICA' };
        const RATES: Record<string, number> = {
          reterenta: p.ret_rate_reterenta,
          reteiva: p.ret_rate_reteiva,
          reteica: p.ret_rate_reteica,
        };
        const tipos = p.tipos_retencion ? p.tipos_retencion.split(',').filter(Boolean) : [];
        retCell = tipos.length
          ? tipos.map((t: string) => {
            const rate = RATES[t];
            return `<span class="badge badge-orange" style="font-size:10px;margin-right:2px">${LABELS[t] ?? t}${rate ? ` ${rate}%` : ''}</span>`;
          }).join('')
          : `<span class="badge badge-orange" style="font-size:10px">Sí<i class="fas fa-triangle-exclamation ml-1" title="Sin tipos definidos"></i></span>`;
      }

      // Fila con posible advertencia
      const hasWarn = r.warnings?.length;
      const rowStyle = hasWarn ? 'background:#FFFBEB' : '';
      const warnTitle = hasWarn ? esc(r.warnings.join(' | ')) : '';

      return `<tr style="${rowStyle}">
        <td>${i + 1}${hasWarn ? ` <i class="fas fa-triangle-exclamation" style="color:#D97706;font-size:10px" title="${warnTitle}"></i>` : ''}</td>
        <td><span class="font-semibold" style="color:#6D28D9">${esc(p.code)}</span></td>
        <td>${esc(p.name)}</td>
        <td class="text-xs" style="max-width:100px;overflow:hidden;text-overflow:ellipsis">${esc(typeName)}</td>
        <td>${natBadge}</td>
        <td>${tercBadge}</td>
        <td>${cruceBadge}</td>
        <td>${retCell}</td>
        <td><span class="badge badge-green">OK</span></td>
      </tr>`;
    }).join('');

    // Summary bar
    const parts: string[] = [];
    if (errRows.length) parts.push(`<span style="color:#EF4444"><i class="fas fa-circle-xmark mr-1"></i>${errRows.length} fila(s) con error serán omitidas.</span>`);
    if (warnRows.length) parts.push(`<span style="color:#D97706"><i class="fas fa-triangle-exclamation mr-1"></i>${warnRows.length} fila(s) con advertencias (se importarán igual).</span>`);
    if (!errRows.length && !warnRows.length) parts.push(`<span style="color:#22C55E"><i class="fas fa-circle-check mr-1"></i>Todas las filas son válidas.</span>`);
    summary.innerHTML = parts.join('  ');

    preview.classList.remove('hidden');
    if (okRows.length) runBtn?.classList.remove('hidden');
    else runBtn?.classList.add('hidden');
  }

  document.getElementById('btn-mass-acc-run')?.addEventListener('click', async () => {
    const okRows = parsedRows.filter(r => r.ok);
    if (!okRows.length || _massAccImportInProgress) return;
    _massAccImportInProgress = true;
    const runBtn = document.getElementById('btn-mass-acc-run') as HTMLButtonElement | null;
    if (runBtn) { runBtn.disabled = true; runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Importando...'; }

    // Precarga el mapa código→id para decidir crear vs actualizar
    let existingMap: Record<string, string> = {};
    try {
      const all = await pb.listAll('accounts', {});
      all.forEach((a: any) => { existingMap[a.code] = a.id; });
    } catch (e: any) {
      showToast('Error al cargar cuentas existentes: ' + e.message, 'error');
      _massAccImportInProgress = false;
      if (runBtn) { runBtn.disabled = false; runBtn.innerHTML = '<i class="fas fa-bolt mr-1"></i>Ejecutar importación'; }
      return;
    }

    let created = 0, updated = 0, errors = 0;
    for (const row of okRows) {
      try {
        const payload = row.payload;
        if (existingMap[payload.code]) {
          await pb.update('accounts', existingMap[payload.code], payload);
          updated++;
        } else {
          const rec = await pb.create('accounts', payload);
          existingMap[payload.code] = rec.id;
          created++;
        }
      } catch { errors++; }
    }

    await API.logAudit('IMPORT', 'Cuenta', 'bulk',
      `${created} creadas, ${updated} actualizadas, ${errors} errores — campos completos`);
    _loadSysInfo();
    closeModal();
    let msg = `Importación completada: ${created} creadas, ${updated} actualizadas.`;
    if (errors) msg += ` ${errors} con error.`;
    showToast(msg, errors ? 'warning' : 'success', 5000);
    _massAccImportInProgress = false;
  });
}

/* ══════════════════════════════════════════════════════════
   CARGA MASIVA DE UNIDADES HABITACIONALES (COPROPIEDADES)
══════════════════════════════════════════════════════════ */

function _massPhNormalizeDate(val: any): string | null {
  if (!val) return null;
  if (val instanceof Date) {
    if (isNaN(val.getTime())) return null;
    return val.toISOString().slice(0, 10);
  }
  const s = String(val).trim();
  if (!s) return null;
  // YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  // DD/MM/YYYY o DD-MM-YYYY
  const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (dmy) {
    const day = dmy[1].padStart(2, '0');
    const month = dmy[2].padStart(2, '0');
    const year = dmy[3];
    return `${year}-${month}-${day}`;
  }
  // YYYY/MM/DD
  const ymd = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
  if (ymd) {
    const year = ymd[1];
    const month = ymd[2].padStart(2, '0');
    const day = ymd[3].padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  // Número serial Excel (1900 date system)
  const num = Number(s);
  if (!isNaN(num) && num > 20000 && num < 90000) {
    const utcDays = Math.floor(num - 25569);
    const utcValue = utcDays * 86400;
    const dateInfo = new Date(utcValue * 1000);
    return dateInfo.toISOString().split('T')[0];
  }
  return null;
}

function _downloadMassPhUnitsTemplate() {
  const headers = [
    'codigo', 'nombre', 'tipo', 'torre', 'piso', 'apartamento',
    'coef_participacion', 'cuota_admin', 'area_m2', 'fecha_entrega',
    'doc_propietario', 'tipo_doc_propietario',
    'doc_arrendatario', 'tipo_doc_arrendatario',
    'activo', 'notas'
  ];

  const rows = [
    {
      codigo: '101',
      nombre: 'Apartamento 101',
      tipo: 'APARTAMENTO',
      torre: 'Torre 1',
      piso: '1',
      apartamento: '101',
      coef_participacion: 2.1500,
      cuota_admin: 0,
      area_m2: 68.50,
      fecha_entrega: '2025-02-15',
      doc_propietario: '900123456',
      tipo_doc_propietario: 'NIT',
      doc_arrendatario: '1098765432',
      tipo_doc_arrendatario: 'CC',
      activo: 'Si',
      notas: 'Unidad residencial principal'
    },
    {
      codigo: 'P-12',
      nombre: 'Parqueadero Privado 12',
      tipo: 'PARQUEADERO',
      torre: 'Sótano 1',
      piso: 'S1',
      apartamento: 'P-12',
      coef_participacion: 0.3200,
      cuota_admin: 50000,
      area_m2: 12.00,
      fecha_entrega: '2025-01-01',
      doc_propietario: '900123456',
      tipo_doc_propietario: 'NIT',
      doc_arrendatario: '',
      tipo_doc_arrendatario: '',
      activo: 'Si',
      notas: 'Parqueadero cubierto'
    },
    {
      codigo: 'D-03',
      nombre: 'Deposito 03',
      tipo: 'DEPOSITO',
      torre: 'Sótano 1',
      piso: 'S1',
      apartamento: 'D-03',
      coef_participacion: 0.1500,
      cuota_admin: 20000,
      area_m2: 5.20,
      fecha_entrega: '',
      doc_propietario: '900123456',
      tipo_doc_propietario: 'NIT',
      doc_arrendatario: '',
      tipo_doc_arrendatario: '',
      activo: 'Si',
      notas: 'Depósito subterráneo'
    }
  ];

  const indications: Array<[string, string, string, string, string]> = [
    ['codigo', 'SÍ', 'Texto Alfanumérico', 'Código único de identificación de la unidad habitacional o inmueble dentro de la copropiedad.', '101'],
    ['nombre', 'SÍ', 'Texto Libre', 'Nombre o descripción de la unidad habitacional.', 'Apartamento 101'],
    ['tipo', 'NO', 'Texto (Tipo Unidad)', 'Tipo de inmueble PH. Valores permitidos: APARTAMENTO, CASA, LOCAL, OFICINA, PARQUEADERO, DEPOSITO, OTRO.', 'APARTAMENTO'],
    ['torre', 'NO', 'Texto Libre', 'Identificador de Torre, Bloque o Edificio.', 'Torre 1'],
    ['piso', 'NO', 'Texto Libre', 'Piso, nivel o planta del inmueble (Ej: 1, 2, PB, S1).', '1'],
    ['apartamento', 'NO', 'Texto Libre', 'Número interno de apartamento, local o espacio sin torre.', '101'],
    ['coef_participacion', 'NO', 'Número Decimal (0-100)', 'Coeficiente de copropiedad de la unidad (%) para expensas comunes. Si se omite, toma 0.', '2.1500'],
    ['cuota_admin', 'NO', 'Número Positivo', 'Valor fijo mensual COP de administración. Si es > 0, se factura este valor fijo en vez del coeficiente.', '0'],
    ['area_m2', 'NO', 'Número Decimal', 'Área privada construida del inmueble en metros cuadrados.', '68.50'],
    ['fecha_entrega', 'NO', 'Fecha (YYYY-MM-DD o DD/MM/AAAA)', 'Fecha de entrega material del inmueble. Si se indica, las expensas del mes de entrega se liquidarán proporcionalmente y meses anteriores no se causarán.', '2025-02-15'],
    ['doc_propietario', 'NO', 'NIT / Documento', 'Documento de identidad del tercero propietario (debe existir previamente en Terceros o registrarse con su tipo de doc).', '900123456'],
    ['tipo_doc_propietario', 'NO', 'Tipo Documento', 'Tipo de documento del propietario. Valores: CC, NIT, CE, PAS, TI.', 'NIT'],
    ['doc_arrendatario', 'NO', 'NIT / Documento', 'Documento de identidad del arrendatario, residente u ocupante (debe existir previamente en Terceros).', '1098765432'],
    ['tipo_doc_arrendatario', 'NO', 'Tipo Documento', 'Tipo de documento del arrendatario. Valores: CC, NIT, CE, PAS, TI.', 'CC'],
    ['activo', 'NO', 'Texto (Si / No)', 'Estado de la unidad habitacional. Valores: Si o No (Si omitido, asume Si).', 'Si'],
    ['notas', 'NO', 'Texto Libre', 'Observaciones o notas adicionales de la unidad habitacional.', 'Unidad residencial principal']
  ];

  _generateTemplateXlsx({
    filename: 'plantilla_unidades_copropiedades',
    sheetName: 'Unidades Copropiedad',
    headers,
    rows,
    indications
  });
}

function _massPhUnitsNormalizeRow(raw, ownersByDoc, ownersByDocTypeDoc) {
  const code = _massTxPick(raw, ['codigo', 'code', 'unidad', 'unit_code']);
  const name = _massTxPick(raw, ['nombre', 'name', 'descripcion']);
  const unitTypeRaw = _massTxPick(raw, ['tipo', 'unit_type', 'tipo_unidad']) || 'APARTAMENTO';
  const tower = _massTxPick(raw, ['torre', 'tower', 'bloque']);
  const floor = _massTxPick(raw, ['piso', 'floor', 'nivel', 'planta']);
  const apartment = _massTxPick(raw, ['apartamento', 'apto', 'apartment', 'num_apto']);
  const coef = _massTxNum(_massTxPick(raw, ['coef_participacion', 'coef', 'coeficiente', 'porcentaje']));
  const adminFee = _massTxNum(_massTxPick(raw, ['cuota_admin', 'admin_fee', 'cuota_administracion', 'cuota_fija']));
  const area = _massTxNum(_massTxPick(raw, ['area_m2', 'area', 'metros_cuadrados']));

  // Fecha de entrega material
  const rawDelivery = _massTxPick(raw, ['fecha_entrega', 'delivery_date', 'fecha_de_entrega', 'f_entrega', 'entrega']);
  const deliveryDate = _massPhNormalizeDate(rawDelivery);

  const ownerDoc = _massTxPick(raw, ['doc_propietario', 'owner_doc', 'documento_propietario', 'propietario_doc']);
  const ownerDocType = _massTxPick(raw, ['tipo_doc_propietario', 'owner_doc_type', 'doc_type_propietario']).toUpperCase();

  const occupantDoc = _massTxPick(raw, ['doc_arrendatario', 'arrendatario', 'doc_ocupante', 'occupant_doc', 'documento_arrendatario', 'residente_doc']);
  const occupantDocType = _massTxPick(raw, ['tipo_doc_arrendatario', 'occupant_doc_type', 'tipo_doc_ocupante']).toUpperCase();

  const activeRaw = _massTxPick(raw, ['activo', 'active', 'estado']);
  const notes = _massTxPick(raw, ['notas', 'nota', 'notes', 'observaciones']);

  if (!code) return { ok: false, error: 'Falta el código de la unidad' };
  if (!name) return { ok: false, error: `Falta el nombre para la unidad ${code}` };

  // Mapeo flexible de tipos con fallback seguro a OTRO
  const typeMap: Record<string, string> = {
    'APARTAMENTO': 'APARTAMENTO',
    'APTO': 'APARTAMENTO',
    'CASA': 'CASA',
    'LOCAL': 'LOCAL',
    'OFICINA': 'OFICINA',
    'PARQUEADERO': 'PARQUEADERO',
    'PARQ': 'PARQUEADERO',
    'GARAJE': 'PARQUEADERO',
    'DEPOSITO': 'DEPOSITO',
    'CUARTO_UTIL': 'DEPOSITO',
    'BODEGA': 'OTRO',
    'LOTE': 'OTRO',
    'OTRO': 'OTRO',
  };
  const cleanType = String(unitTypeRaw || '').toUpperCase().trim();
  const unitType = typeMap[cleanType] || (cleanType ? 'OTRO' : 'APARTAMENTO');

  if (coef < 0 || coef > 100) {
    return { ok: false, error: `Coeficiente fuera de rango (0-100) en ${code}: ${coef}` };
  }
  if (adminFee < 0) return { ok: false, error: `Cuota administración negativa en ${code}` };
  if (area < 0) return { ok: false, error: `Área negativa en ${code}` };

  if (rawDelivery && !deliveryDate) {
    return { ok: false, error: `Formato de fecha de entrega inválido en ${code}: "${rawDelivery}". Usa YYYY-MM-DD o DD/MM/AAAA.` };
  }

  let ownerId = null;
  if (ownerDoc) {
    const ownerDocKey = _massTxDocKey(ownerDoc);
    if (ownerDocType) {
      ownerId = ownersByDocTypeDoc.get(`${ownerDocType}|${ownerDocKey}`)?.id || null;
    }
    if (!ownerId) ownerId = ownersByDoc.get(ownerDocKey)?.id || null;
    if (!ownerId) return { ok: false, error: `No existe tercero propietario con documento ${ownerDoc}` };
  }

  let occupantId = null;
  if (occupantDoc) {
    const occDocKey = _massTxDocKey(occupantDoc);
    if (occupantDocType) {
      occupantId = ownersByDocTypeDoc.get(`${occupantDocType}|${occDocKey}`)?.id || null;
    }
    if (!occupantId) occupantId = ownersByDoc.get(occDocKey)?.id || null;
    if (!occupantId) return { ok: false, error: `No existe tercero arrendatario/residente con documento ${occupantDoc}` };
  }

  const active = !/^(no|0|false|inactiva|inactivo)$/i.test(activeRaw);

  return {
    ok: true,
    payload: {
      code,
      name,
      unit_type: unitType,
      tower,
      floor,
      apartment,
      coef_participacion: coef,
      admin_fee: adminFee,
      area_m2: area,
      delivery_date: deliveryDate,
      owner_id: ownerId,
      occupant_id: occupantId,
      notes,
      active,
    },
  };
}

async function _openMassPhUnitsImportModal() {
  if (!can('canWrite')) return showToast('No tienes permisos para importar unidades', 'error');
  if (_massPhUnitsImportInProgress) return showToast('Importación en curso, espera...', 'warning');

  openModal(
    '<i class="fas fa-building-user mr-2" style="color:#0E7490"></i>Importar Unidades Copropiedades',
    `
    <div class="mb-4">
      <p class="text-sm mb-3" style="color:#374151">
        Carga un archivo <strong>CSV</strong> o <strong>Excel (.xlsx)</strong> con unidades habitacionales.
        Si el código ya existe se <strong>actualiza</strong>; si no existe se <strong>crea</strong>.
      </p>
      <div class="rounded-xl p-3 mb-3" style="background:#F0FDFA;border:1px solid #99F6E4">
        <p class="text-xs font-semibold mb-1" style="color:#0F766E;text-transform:uppercase;letter-spacing:.05em">Columnas requeridas y opcionales</p>
        <div class="flex flex-wrap gap-2">
          ${['codigo', 'nombre', 'tipo'].map(c => `<code class="text-xs px-2 py-0.5 rounded" style="background:#CCFBF1;color:#0F766E">${c}</code>`).join('')}
          ${['torre', 'piso', 'apartamento', 'coef_participacion', 'cuota_admin', 'area_m2', 'fecha_entrega', 'doc_propietario', 'tipo_doc_propietario', 'doc_arrendatario', 'tipo_doc_arrendatario', 'activo', 'notas'].map(c => `<code class="text-xs px-2 py-0.5 rounded" style="background:#F3F4F6;color:#6B7280">${c} <span style="font-size:.65rem">(opcional)</span></code>`).join('')}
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
    </div>`,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-primary hidden" id="btn-mass-ph-units-run"><i class="fas fa-bolt mr-1"></i>Ejecutar importación</button>`,
    true
  );

  let parsedRows = [];

  const [terceros, existingUnits] = await Promise.all([
    API.getTerceros({}),
    pb.listAll('ph_properties', { sort: 'code' }),
  ]);

  const ownersByDoc = new Map();
  const ownersByDocTypeDoc = new Map();
  terceros.forEach(t => {
    const key = _massTxDocKey(t.doc_number);
    if (!key) return;
    if (!ownersByDoc.has(key)) ownersByDoc.set(key, t);
    const typed = `${String(t.doc_type || '').toUpperCase()}|${key}`;
    if (!ownersByDocTypeDoc.has(typed)) ownersByDocTypeDoc.set(typed, t);
  });

  const unitByCode = new Map(existingUnits.map(u => [String(u.code || '').trim().toUpperCase(), u]));

  const dropZone = document.getElementById('mass-ph-units-drop');
  const fileInput = document.getElementById('mass-ph-units-file-input');

  document.getElementById('btn-mass-ph-units-dl-tmpl')?.addEventListener('click', _downloadMassPhUnitsTemplate);

  dropZone?.addEventListener('click', () => fileInput?.click());
  dropZone?.addEventListener('dragover', e => {
    e.preventDefault();
    dropZone.style.borderColor = '#0E7490';
    dropZone.style.background = '#ECFEFF';
  });
  dropZone?.addEventListener('dragleave', () => {
    dropZone.style.borderColor = '#D1D5DB';
    dropZone.style.background = '#FAFAFA';
  });
  dropZone?.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.style.borderColor = '#D1D5DB';
    dropZone.style.background = '#FAFAFA';
    const file = e.dataTransfer?.files?.[0];
    if (file) processFile(file);
  });
  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) processFile(file);
  });

  document.getElementById('btn-mass-ph-units-clear')?.addEventListener('click', () => {
    parsedRows = [];
    document.getElementById('mass-ph-units-preview')?.classList.add('hidden');
    document.getElementById('btn-mass-ph-units-run')?.classList.add('hidden');
    if (fileInput) fileInput.value = '';
  });

  async function processFile(file) {
    if (file.size > 5 * 1024 * 1024) return showToast('El archivo supera 5 MB', 'error');
    const ext = file.name.split('.').pop().toLowerCase();
    let rawRows = [];
    try {
      if (ext === 'csv') {
        rawRows = _massTxParseCsv(await file.text());
      } else if (ext === 'xlsx' || ext === 'xls') {
        const parsed = _massTxParseExcel(await file.arrayBuffer());
        rawRows = Array.isArray(parsed) ? parsed : (parsed?.rows || []);
      } else {
        return showToast('Formato no soportado. Usa CSV, XLSX o XLS.', 'error');
      }
    } catch (e: any) {
      return showToast('Error al leer el archivo: ' + e.message, 'error');
    }
    if (!rawRows.length) return showToast('El archivo no contiene filas de datos', 'warning');

    parsedRows = rawRows.map((r, i) => {
      const norm = _massPhUnitsNormalizeRow(r, ownersByDoc, ownersByDocTypeDoc);
      if (!norm.ok) return { idx: i + 1, ...norm };
      const codeKey = String(norm.payload.code || '').trim().toUpperCase();
      const existing = unitByCode.get(codeKey);
      const ownerObj = norm.payload.owner_id ? terceros.find(t => t.id === norm.payload.owner_id) : null;
      const occObj = norm.payload.occupant_id ? terceros.find(t => t.id === norm.payload.occupant_id) : null;
      return {
        idx: i + 1,
        ok: true,
        mode: existing ? 'update' : 'create',
        existingId: existing?.id || null,
        ownerName: ownerObj?.name || '—',
        occupantName: occObj?.name || '—',
        payload: norm.payload,
      };
    });

    renderPreview(parsedRows);
  }

  function renderPreview(rows) {
    const tbody = document.getElementById('mass-ph-units-preview-body');
    const count = document.getElementById('mass-ph-units-count');
    const summary = document.getElementById('mass-ph-units-summary');
    const runBtn = document.getElementById('btn-mass-ph-units-run');
    const preview = document.getElementById('mass-ph-units-preview');

    const okRows = rows.filter(r => r.ok);
    const errRows = rows.filter(r => !r.ok);
    count.textContent = `${rows.length} fila(s) — ${okRows.length} válidas, ${errRows.length} con error`;

    tbody.innerHTML = rows.map(r => {
      if (!r.ok) {
        return `<tr style="background:#FFF7F7">
          <td>${r.idx}</td>
          <td colspan="8" class="text-xs" style="color:#EF4444">${esc(r.error || 'Fila inválida')}</td>
          <td><span class="badge badge-red">Error</span></td>
        </tr>`;
      }
      const p = r.payload;
      const opBadge = r.mode === 'update'
        ? '<span class="badge badge-orange">Actualizar</span>'
        : '<span class="badge badge-blue">Crear</span>';

      const dDateBadge = p.delivery_date
        ? `<span class="badge badge-blue text-xs" title="Fecha de entrega material"><i class="fas fa-calendar-day mr-1"></i>${esc(p.delivery_date)}</span>`
        : '<span class="text-xs" style="color:#9CA3AF">—</span>';

      const locParts = [p.tower, p.floor ? `Piso ${p.floor}` : ''].filter(Boolean);
      const locStr = locParts.length ? esc(locParts.join(' · ')) : '—';

      const personasHtml = `<div class="text-xs leading-tight">
        <div><span class="font-semibold text-gray-500">P:</span> ${esc(r.ownerName || '—')}</div>
        ${r.occupantName && r.occupantName !== '—' ? `<div class="text-gray-500 mt-0.5"><span class="font-semibold text-purple-600">A:</span> ${esc(r.occupantName)}</div>` : ''}
      </div>`;

      return `<tr>
        <td>${r.idx}</td>
        <td><span class="font-semibold" style="color:#0E7490">${esc(p.code)}</span></td>
        <td>${esc(p.name)}</td>
        <td><span class="badge badge-gray">${esc(p.unit_type || '—')}</span></td>
        <td>${locStr}</td>
        <td>${esc(p.apartment || '—')}</td>
        <td>${dDateBadge}</td>
        <td>${personasHtml}</td>
        <td>${opBadge}</td>
        <td><span class="badge badge-green">OK</span></td>
      </tr>`;
    }).join('');

    summary.innerHTML = errRows.length
      ? `<span style="color:#EF4444"><i class="fas fa-triangle-exclamation mr-1"></i>${errRows.length} fila(s) con error serán omitidas.</span>`
      : `<span style="color:#22C55E"><i class="fas fa-circle-check mr-1"></i>Todas las filas son válidas.</span>`;

    preview.classList.remove('hidden');
    if (okRows.length) runBtn?.classList.remove('hidden');
    else runBtn?.classList.add('hidden');
  }

  document.getElementById('btn-mass-ph-units-run')?.addEventListener('click', async () => {
    const okRows = parsedRows.filter(r => r.ok);
    if (!okRows.length || _massPhUnitsImportInProgress) return;

    _massPhUnitsImportInProgress = true;
    const runBtn = document.getElementById('btn-mass-ph-units-run');
    if (runBtn) {
      runBtn.disabled = true;
      runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Importando...';
    }

    let created = 0;
    let updated = 0;
    let failed = 0;
    const failedRows = [];

    try {
      for (const row of okRows) {
        try {
          if (row.mode === 'update' && row.existingId) {
            await pb.update('ph_properties', row.existingId, row.payload);
            updated++;
          } else {
            const rec = await pb.create('ph_properties', row.payload);
            row.existingId = rec.id;
            created++;
          }
        } catch (e) {
          failed++;
          failedRows.push({ code: row.payload.code, error: e.message || 'Error desconocido' });
        }
      }

      await API.logAudit(
        'IMPORT', 'PhProperty', 'bulk',
        `Carga masiva unidades PH: ${created} creadas, ${updated} actualizadas, ${failed} con error`
      );

      if (failedRows.length) console.warn('[CargaMasivaPhUnits] Errores:', failedRows);

      closeModal();
      showToast(
        `Carga completada: ${created} creadas, ${updated} actualizadas${failed ? `, ${failed} con error` : ''}`,
        failed ? 'warning' : 'success',
        5500
      );
    } finally {
      _massPhUnitsImportInProgress = false;
      if (runBtn) {
        runBtn.disabled = false;
        runBtn.innerHTML = '<i class="fas fa-bolt mr-1"></i>Ejecutar importación';
      }
    }
  });
}

/* ══════════════════════════════════════════════════════════
   CARGA MASIVA DE SALDOS INICIALES PH (CARTERA POR CONCEPTO)
══════════════════════════════════════════════════════════ */

function _downloadMassPhBalancesTemplate() {
  const headers = [
    'codigo_unidad', 'periodo_origen', 'fecha_vencimiento',
    'concepto_codigo', 'concepto_nombre', 'valor_pendiente',
    'doc_propietario', 'cuenta_cxc', 'cuenta_contrapartida'
  ];

  const rows = [
    {
      codigo_unidad: '101',
      periodo_origen: '2025-11',
      fecha_vencimiento: '2025-11-10',
      concepto_codigo: 'ADMIN',
      concepto_nombre: 'Cuota Ordinaria Administración',
      valor_pendiente: 350000,
      doc_propietario: '900123456',
      cuenta_cxc: '130505',
      cuenta_contrapartida: '380505'
    },
    {
      codigo_unidad: '101',
      periodo_origen: '2025-12',
      fecha_vencimiento: '2025-12-10',
      concepto_codigo: 'ADMIN',
      concepto_nombre: 'Cuota Ordinaria Administración',
      valor_pendiente: 350000,
      doc_propietario: '900123456',
      cuenta_cxc: '130505',
      cuenta_contrapartida: '380505'
    },
    {
      codigo_unidad: '101',
      periodo_origen: '2025-12',
      fecha_vencimiento: '2025-12-10',
      concepto_codigo: 'MORA',
      concepto_nombre: 'Intereses de Mora acumulados',
      valor_pendiente: 15400,
      doc_propietario: '900123456',
      cuenta_cxc: '130505',
      cuenta_contrapartida: '380505'
    },
    {
      codigo_unidad: '201',
      periodo_origen: '2025-12',
      fecha_vencimiento: '2025-12-10',
      concepto_codigo: 'ADMIN',
      concepto_nombre: 'Cuota Ordinaria Administración',
      valor_pendiente: 420000,
      doc_propietario: '800654321',
      cuenta_cxc: '130505',
      cuenta_contrapartida: '380505'
    },
    {
      codigo_unidad: '201',
      periodo_origen: '2025-12',
      fecha_vencimiento: '2025-12-10',
      concepto_codigo: 'EXTRA',
      concepto_nombre: 'Cuota Extraordinaria Fachada',
      valor_pendiente: 100000,
      doc_propietario: '800654321',
      cuenta_cxc: '130505',
      cuenta_contrapartida: '380505'
    }
  ];

  const indications: Array<[string, string, string, string, string]> = [
    ['codigo_unidad', 'SÍ', 'Texto Alfanumérico', 'Código único de la unidad habitacional o inmueble (debe existir previamente en ph_properties).', '101'],
    ['periodo_origen', 'SÍ', 'Formato YYYY-MM', 'Año y mes al que corresponde la cuota o cobro adeudado.', '2025-11'],
    ['fecha_vencimiento', 'NO', 'Formato YYYY-MM-DD', 'Fecha original de vencimiento del cobro. Si se omite, se asigna el día 10 del período.', '2025-11-10'],
    ['concepto_codigo', 'SÍ', 'Código Alfanumérico', 'Código corto del concepto. Ejemplos: ADMIN (Administración), EXTRA (Extraordinaria), PARQ (Parqueadero), MORA (Interés de mora), SANCION (Multa/Sanción).', 'ADMIN'],
    ['concepto_nombre', 'NO', 'Texto Libre', 'Descripción legible del concepto para el estado de cuenta.', 'Cuota Ordinaria Administración'],
    ['valor_pendiente', 'SÍ', 'Número (Positivo o Negativo)', 'Valor pendiente en pesos (COP). Admite valores positivos (cartera pendiente de cobro) o negativos (saldos a favor o anticipos históricos del copropietario).', '350000'],
    ['doc_propietario', 'NO', 'NIT / Documento', 'Documento de identidad del propietario para validación y verificación de cruce.', '900123456'],
    ['cuenta_cxc', 'NO', 'Código PUC Auxiliar', 'Cuenta contable deudora de cartera (por defecto toma la 130505 configurada en Copropiedades).', '130505'],
    ['cuenta_contrapartida', 'NO', 'Código PUC Auxiliar', 'Cuenta crédito de apertura / patrimonio (por defecto toma 380505 / 311505 o la indicada en el modal).', '380505']
  ];

  _generateTemplateXlsx({
    filename: 'plantilla_saldos_iniciales_ph',
    sheetName: 'Saldos Iniciales PH',
    headers,
    rows,
    indications
  });
}

async function _openMassPhBalancesImportModal() {
  if (!can('canWrite')) return showToast('No tienes permisos para importar saldos iniciales', 'error');
  if (_massPhBalancesImportInProgress) return showToast('Importación en curso, espera...', 'warning');

  const [properties, concepts, accounts, txTypes, rawCfg] = await Promise.all([
    API.getPhProperties(false).catch(() => []),
    API.getPhBillingConcepts(false).catch(() => []),
    API.getAccounts(true).catch(() => []),
    API.getTxTypes().catch(() => []),
    API.getSetting('ph_config_v1').catch(() => null),
  ]);

  let phCfg: any = {};
  try { phCfg = rawCfg ? JSON.parse(rawCfg) : {}; } catch (_) { phCfg = {}; }
  const defaultCxcCode = String(phCfg?.cxc_code || '130505').trim();

  // Buscar tipos de transacción sugeridos para saldos iniciales
  const siType = txTypes.find(t => t.code === 'SI' || t.prefix === 'SI')
    || txTypes.find(t => t.code === 'CF' || t.prefix === 'CF')
    || txTypes.find(t => t.code === 'CC' || t.prefix === 'CC')
    || txTypes[0];

  const todayStr = new Date().toISOString().slice(0, 10);

  openModal(
    '<i class="fas fa-file-invoice-dollar mr-2" style="color:#7C3AED"></i>Carga Masiva de Saldos Iniciales PH (Cartera por Concepto)',
    `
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
            <input id="mass-ph-bal-tx-date" type="date" class="form-input text-xs" value="${todayStr}">
          </div>
          <div>
            <label class="form-label font-semibold mb-1" style="color:#4B5563">Tipo de Transacción</label>
            <select id="mass-ph-bal-tx-type" class="form-select text-xs">
              ${txTypes.map(t => `<option value="${t.id}" ${t.id === siType?.id ? 'selected' : ''}>[${t.code || t.prefix}] ${t.name || t.code}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between gap-3 mb-3">
        <button class="btn btn-outline btn-sm" id="btn-mass-ph-bal-dl-tmpl">
          <i class="fas fa-download mr-1"></i> Descargar plantilla Excel (.xlsx)
        </button>
        <span class="text-xs" style="color:#6B7280">Unidades registradas en sistema: <strong>${properties.length}</strong></span>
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
    `,
    `
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary hidden" id="btn-mass-ph-bal-run" style="background:#7C3AED;border-color:#7C3AED">
      <i class="fas fa-bolt mr-1"></i> Ejecutar Carga de Saldos Iniciales
    </button>
    `,
    true
  );

  const syncAccCheckbox = document.getElementById('mass-ph-bal-sync-acc') as HTMLInputElement | null;
  const accConfigBox = document.getElementById('mass-ph-bal-acc-config');
  syncAccCheckbox?.addEventListener('change', () => {
    if (accConfigBox) accConfigBox.style.display = syncAccCheckbox.checked ? 'grid' : 'none';
  });

  const dropZone = document.getElementById('mass-ph-bal-drop');
  const fileInput = document.getElementById('mass-ph-bal-file-input') as HTMLInputElement | null;

  document.getElementById('btn-mass-ph-bal-dl-tmpl')?.addEventListener('click', _downloadMassPhBalancesTemplate);

  dropZone?.addEventListener('click', () => fileInput?.click());
  dropZone?.addEventListener('dragover', e => {
    e.preventDefault();
    if (dropZone) { dropZone.style.borderColor = '#7C3AED'; dropZone.style.background = '#EDE9FE'; }
  });
  dropZone?.addEventListener('dragleave', () => {
    if (dropZone) { dropZone.style.borderColor = '#DDD6FE'; dropZone.style.background = '#FAF5FF'; }
  });
  dropZone?.addEventListener('drop', e => {
    e.preventDefault();
    if (dropZone) { dropZone.style.borderColor = '#DDD6FE'; dropZone.style.background = '#FAF5FF'; }
    const file = e.dataTransfer?.files?.[0];
    if (file) processFile(file);
  });
  fileInput?.addEventListener('change', () => {
    const file = fileInput?.files?.[0];
    if (file) processFile(file);
  });

  document.getElementById('btn-mass-ph-bal-clear')?.addEventListener('click', () => {
    parsedGroups = [];
    document.getElementById('mass-ph-bal-preview')?.classList.add('hidden');
    document.getElementById('btn-mass-ph-bal-run')?.classList.add('hidden');
    if (fileInput) fileInput.value = '';
  });

  let parsedGroups: any[] = [];

  const propByCode = new Map<string, any>();
  properties.forEach(p => {
    propByCode.set(String(p.code || '').trim().toUpperCase(), p);
    propByCode.set(String(p.name || '').trim().toUpperCase(), p);
  });

  const conceptByCode = new Map<string, any>();
  concepts.forEach(c => {
    conceptByCode.set(String(c.code || '').trim().toUpperCase(), c);
    conceptByCode.set(String(c.name || '').trim().toUpperCase(), c);
  });

  const accountByCode = new Map<string, any>();
  accounts.forEach(a => accountByCode.set(String(a.code || '').trim(), a));

  async function processFile(file: File) {
    if (file.size > 8 * 1024 * 1024) return showToast('El archivo supera 8 MB', 'error');
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    let rawRows: any[] = [];
    try {
      if (ext === 'csv') {
        rawRows = _massTxParseCsv(await file.text());
      } else if (ext === 'xlsx' || ext === 'xls') {
        const parsed = _massTxParseExcel(await file.arrayBuffer());
        rawRows = Array.isArray(parsed) ? parsed : (parsed?.rows || []);
      } else {
        return showToast('Formato no soportado. Usa CSV, XLSX o XLS.', 'error');
      }
    } catch (e: any) {
      return showToast('Error al leer el archivo: ' + e.message, 'error');
    }

    if (!rawRows.length) return showToast('El archivo no contiene filas de datos', 'warning');

    parsedGroups = _massPhBalancesBuildDraft(rawRows, propByCode, conceptByCode, defaultCxcCode);
    renderPreview(parsedGroups);
  }

  function renderPreview(groups: any[]) {
    const tbody = document.getElementById('mass-ph-bal-preview-body');
    const summary = document.getElementById('mass-ph-bal-summary');
    const kpisBox = document.getElementById('mass-ph-bal-kpis');
    const runBtn = document.getElementById('btn-mass-ph-bal-run');
    const preview = document.getElementById('mass-ph-bal-preview');

    const validGroups = groups.filter(g => g.ok);
    const errorGroups = groups.filter(g => !g.ok);

    const totalCartera = validGroups.reduce((s, g) => s + (g.totalAmount || 0), 0);
    const totalUnits = new Set(validGroups.map(g => g.propertyCode)).size;
    const totalLinesCount = validGroups.reduce((s, g) => s + (g.lines?.length || 0), 0);

    if (kpisBox) {
      kpisBox.innerHTML = `
        <div class="rounded-xl p-3" style="background:#F5F3FF;border:1px solid #DDD6FE">
          <p class="text-[11px] font-semibold" style="color:#6D28D9">Total Cartera Inicial</p>
          <p class="text-lg font-bold" style="color:#5B21B6">${fmt(totalCartera)}</p>
        </div>
        <div class="rounded-xl p-3" style="background:#EEF2FF;border:1px solid #C7D2FE">
          <p class="text-[11px] font-semibold" style="color:#4338CA">Unidades Únicas</p>
          <p class="text-lg font-bold" style="color:#3730A3">${totalUnits}</p>
        </div>
        <div class="rounded-xl p-3" style="background:#ECFDF5;border:1px solid #A7F3D0">
          <p class="text-[11px] font-semibold" style="color:#047857">Facturas a Crear</p>
          <p class="text-lg font-bold" style="color:#065F46">${validGroups.length}</p>
        </div>
        <div class="rounded-xl p-3" style="background:#FFFBEB;border:1px solid #FDE68A">
          <p class="text-[11px] font-semibold" style="color:#B45309">Líneas por Concepto</p>
          <p class="text-lg font-bold" style="color:#92400E">${totalLinesCount}</p>
        </div>
      `;
    }

    if (tbody) {
      tbody.innerHTML = groups.map((g, idx) => {
        if (!g.ok) {
          return `<tr style="background:#FFF7F7">
            <td>${idx + 1}</td>
            <td><strong>${esc(g.propertyCode || '—')}</strong></td>
            <td colspan="5" class="text-xs" style="color:#EF4444">${esc(g.errors.join(' | '))}</td>
            <td><span class="badge badge-red">Error</span></td>
          </tr>`;
        }

        const conceptsBadges = g.lines.map((l: any) => {
          const isNeg = (l.amount || 0) < 0;
          return `<span class="inline-block px-1.5 py-0.5 rounded text-[10.5px] mr-1 mb-1 font-mono" style="background:${isNeg ? '#EFF6FF' : '#F3F4F6'};color:${isNeg ? '#1D4ED8' : '#374151'}">${esc(l.concept_code)}: ${fmt(l.amount)}</span>`;
        }).join('');

        const isNegTotal = (g.totalAmount || 0) < 0;
        const totalStyle = isNegTotal ? 'color:#1D4ED8' : 'color:#065F46';
        const badgeHtml = isNegTotal
          ? '<span class="badge badge-blue" title="Saldo a favor / Anticipo">A favor</span>'
          : '<span class="badge badge-green">Válida</span>';

        return `<tr>
          <td>${idx + 1}</td>
          <td><span class="font-bold" style="color:#7C3AED">${esc(g.propertyName || g.propertyCode)}</span></td>
          <td>${esc(g.ownerName || '—')}</td>
          <td><span class="badge badge-blue">${esc(g.period)}</span></td>
          <td class="text-xs">${esc(g.dueDate)}</td>
          <td><div class="max-w-[280px] overflow-hidden">${conceptsBadges}</div></td>
          <td class="text-right font-bold" style="${totalStyle}">${fmt(g.totalAmount)}</td>
          <td>${badgeHtml}</td>
        </tr>`;
      }).join('');
    }

    if (summary) {
      summary.innerHTML = errorGroups.length
        ? `<span style="color:#EF4444"><i class="fas fa-triangle-exclamation mr-1"></i>${errorGroups.length} grupo(s) con error serán omitidos.</span>`
        : `<span style="color:#22C55E"><i class="fas fa-circle-check mr-1"></i>Todas las ${validGroups.length} facturas de apertura son válidas.</span>`;
    }

    preview?.classList.remove('hidden');
    if (validGroups.length && runBtn) runBtn.classList.remove('hidden');
    else if (runBtn) runBtn.classList.add('hidden');
  }

  document.getElementById('btn-mass-ph-bal-run')?.addEventListener('click', async () => {
    const validGroups = parsedGroups.filter(g => g.ok);
    if (!validGroups.length || _massPhBalancesImportInProgress) return;

    const doSyncAcc = syncAccCheckbox?.checked === true;
    const offsetAccCode = (document.getElementById('mass-ph-bal-offset-account') as HTMLInputElement)?.value.trim() || '380505';
    const txDateVal = (document.getElementById('mass-ph-bal-tx-date') as HTMLInputElement)?.value || todayStr;
    const selectedTxTypeId = (document.getElementById('mass-ph-bal-tx-type') as HTMLSelectElement)?.value || siType?.id || '';

    let resolvedOffsetAccId = '';
    if (doSyncAcc) {
      const acc = accountByCode.get(offsetAccCode);
      if (!acc) {
        return showToast(`La cuenta de contrapartida "${offsetAccCode}" no existe en el PUC.`, 'error');
      }
      resolvedOffsetAccId = acc.id;
    }

    _massPhBalancesImportInProgress = true;
    const runBtn = document.getElementById('btn-mass-ph-bal-run') as HTMLButtonElement | null;
    if (runBtn) {
      runBtn.disabled = true;
      runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Procesando saldos iniciales...';
    }

    const progressWrap = document.getElementById('mass-ph-bal-progress-wrap');
    const progressBar = document.getElementById('mass-ph-bal-progress-bar');
    const progressText = document.getElementById('mass-ph-bal-progress-text');
    progressWrap?.classList.remove('hidden');

    try {
      await _executeMassPhBalancesImport({
        groups: validGroups,
        doSyncAcc,
        selectedTxTypeId,
        resolvedOffsetAccId,
        offsetAccCode,
        txDateVal,
        accountByCode,
        defaultCxcCode,
        onProgress: (done: number, total: number, label: string) => {
          const pct = Math.round((done / total) * 100);
          if (progressBar) progressBar.style.width = `${pct}%`;
          if (progressText) progressText.textContent = `${label} (${done}/${total})`;
        }
      });

      closeModal();
      const posCount = validGroups.filter(g => (g.totalAmount || 0) > 0).length;
      const negCount = validGroups.filter(g => (g.totalAmount || 0) < 0).length;
      let successMsg = 'Carga de saldos iniciales PH completada con éxito.';
      if (posCount && negCount) {
        successMsg += ` ${posCount} facturas de cartera causadas y ${negCount} saldos a favor (anticipos) registrados.`;
      } else if (posCount) {
        successMsg += ` ${posCount} facturas de cartera causadas.`;
      } else {
        successMsg += ` ${negCount} saldos a favor (anticipos) registrados.`;
      }
      showToast(successMsg, 'success', 6000);
      _loadSysInfo();
    } catch (err: any) {
      showToast(`Error al procesar saldos iniciales: ${err.message}`, 'error', 7000);
    } finally {
      _massPhBalancesImportInProgress = false;
      if (runBtn) {
        runBtn.disabled = false;
        runBtn.innerHTML = '<i class="fas fa-bolt mr-1"></i> Ejecutar Carga de Saldos Iniciales';
      }
    }
  });
}

function _massPhBalancesBuildDraft(
  rawRows: any[],
  propByCode: Map<string, any>,
  conceptByCode: Map<string, any>,
  defaultCxcCode: string
) {
  const groupsMap = new Map<string, any>();

  for (let i = 0; i < rawRows.length; i++) {
    const raw = rawRows[i] || {};
    const rowNo = i + 2;

    const unitCode = _massTxPick(raw, ['codigo_unidad', 'codigo', 'unidad', 'unit_code', 'inmueble', 'apto']).toUpperCase();
    const periodRaw = _massTxPick(raw, ['periodo_origen', 'periodo', 'period', 'mes']);
    const dueDateRaw = _massTxPick(raw, ['fecha_vencimiento', 'vencimiento', 'due_date']);
    const conceptCode = _massTxPick(raw, ['concepto_codigo', 'codigo_concepto', 'concepto', 'concept_code']).toUpperCase();
    const conceptName = _massTxPick(raw, ['concepto_nombre', 'nombre_concepto', 'descripcion', 'detalle']);
    const amount = _massTxNum(_massTxPick(raw, ['valor_pendiente', 'saldo', 'valor', 'monto', 'amount', 'total']));
    const ownerDoc = _massTxPick(raw, ['doc_propietario', 'nit_propietario', 'propietario', 'owner_doc']);
    const cxcCode = _massTxPick(raw, ['cuenta_cxc', 'cxc_code']) || defaultCxcCode;
    const contraCode = _massTxPick(raw, ['cuenta_contrapartida', 'contrapartida', 'offset_code']);

    if (!unitCode && !periodRaw && amount === 0) continue;

    // Normalizar período YYYY-MM
    let period = periodRaw;
    if (periodRaw && /^\d{4}\d{2}$/.test(periodRaw)) {
      period = `${periodRaw.slice(0, 4)}-${periodRaw.slice(4, 6)}`;
    }

    const groupKey = `${unitCode}__${period}`;

    if (!groupsMap.has(groupKey)) {
      const prop = propByCode.get(unitCode);
      const errors: string[] = [];

      if (!unitCode) errors.push(`Fila ${rowNo}: Falta código de unidad`);
      else if (!prop) errors.push(`Fila ${rowNo}: La unidad "${unitCode}" no existe en Copropiedades`);

      if (!period) errors.push(`Fila ${rowNo}: Falta período de origen`);
      else if (!/^\d{4}-\d{2}$/.test(period)) errors.push(`Fila ${rowNo}: Período inválido ("${period}"). Debe ser YYYY-MM`);

      // Determinar vencimiento por defecto (día 10 del período)
      let dueDate = dueDateRaw;
      if (!dueDate && period && /^\d{4}-\d{2}$/.test(period)) {
        dueDate = `${period}-10`;
      }

      groupsMap.set(groupKey, {
        groupKey,
        propertyCode: unitCode,
        propertyId: prop?.id || null,
        propertyName: prop?.name || unitCode,
        ownerId: prop?.owner_id || null,
        ownerName: prop?.expand?.owner_id?.name || prop?.owner_name || '—',
        ownerDoc: ownerDoc || prop?.expand?.owner_id?.doc_number || '',
        period,
        dueDate,
        cxcCode,
        contraCode,
        lines: [],
        errors,
        totalAmount: 0,
        ok: errors.length === 0,
      });
    }

    const g = groupsMap.get(groupKey);

    if (amount === 0) {
      g.errors.push(`Fila ${rowNo}: El monto no puede ser cero ($0) para el concepto ${conceptCode || '—'}`);
    }
    if (!conceptCode && !conceptName) {
      g.errors.push(`Fila ${rowNo}: Falta código o nombre de concepto`);
    }

    const matchedConcept = conceptByCode.get(conceptCode) || (conceptName ? conceptByCode.get(conceptName.toUpperCase()) : null);
    const finalConceptCode = matchedConcept?.code || conceptCode || 'GEN';
    const finalConceptName = conceptName || matchedConcept?.name || `Cobro ${finalConceptCode}`;

    g.lines.push({
      rowNo,
      concept_id: matchedConcept?.id || null,
      concept_code: finalConceptCode,
      description: finalConceptName,
      amount,
      account_code: cxcCode,
    });

    g.totalAmount += amount;
    g.ok = g.errors.length === 0;
  }

  return Array.from(groupsMap.values());
}

async function _executeMassPhBalancesImport({
  groups,
  doSyncAcc,
  selectedTxTypeId,
  resolvedOffsetAccId,
  offsetAccCode,
  txDateVal,
  accountByCode,
  defaultCxcCode,
  onProgress
}: any) {
  const total = groups.length;
  let done = 0;

  // Cargar facturas existentes para generar consecutivo único y seguro
  const existingInvoices = await pb.listAll('ph_invoices', { perPage: 200 }).catch(() => []);
  const existingNumbers = new Set(existingInvoices.map(i => String(i.number || '').toUpperCase()));

  const createdInvoiceRecords: any[] = [];
  const allTxLines: any[] = [];

  // Resolver cuenta CxC
  const cxcAcc = accountByCode.get(defaultCxcCode) || Array.from(accountByCode.values()).find((a: any) => a.code?.startsWith('1305'));
  if (!cxcAcc && doSyncAcc) throw new Error(`Cuenta CxC ${defaultCxcCode} no encontrada en PUC.`);

  let seqCounter = 1;

  for (const g of groups) {
    const isNegativeGroup = (g.totalAmount || 0) < 0;

    if (isNegativeGroup) {
      onProgress(done, total, `Registrando saldo a favor para ${g.propertyName} (${g.period})`);

      // Un saldo a favor en apertura no es una factura por cobrar (ph_invoices requiere total > 0).
      // Se registra en contabilidad como crédito a la cuenta 1305/2805 con referencia canónica ANT-<propId>,
      // lo que permite a Copropiedades y Tesorería detectarlo y auto-cruzarlo en facturas siguientes.
      if (cxcAcc && resolvedOffsetAccId) {
        for (const ln of g.lines) {
          const absAmt = Math.abs(Math.round(ln.amount));
          if (absAmt <= 0) continue;

          const targetAccId = (ln.account_code && accountByCode.get(ln.account_code))
            ? accountByCode.get(ln.account_code).id
            : cxcAcc.id;

          allTxLines.push({
            account_id: targetAccId,
            debit: 0,
            credit: absAmt,
            third_party_id: g.ownerId || null,
            description: `Apertura Saldo a Favor PH — ${g.propertyName} (${g.period}) ${ln.description}`,
            cross_doc_ref: `ANT-${g.propertyId || ''}`,
            cross_doc_date: `${g.period}-01`,
            due_date: g.dueDate || `${g.period}-10`,
            invoice_id: null,
          });

          allTxLines.push({
            account_id: resolvedOffsetAccId,
            debit: absAmt,
            credit: 0,
            third_party_id: g.ownerId || null,
            description: `Contrapartida Saldo a Favor ${g.propertyName} (${g.period}) ${ln.description}`,
            cross_doc_ref: '',
            invoice_id: null,
          });
        }
      }

      done++;
      continue;
    }

    // Facturación normal para unidades con saldo positivo adeudado
    onProgress(done, total, `Creando factura PH para ${g.propertyName} (${g.period})`);

    const periodClean = String(g.period || '').replace('-', '');
    const prefix = `SI-${periodClean}-`;

    let invoiceNumber = '';
    while (!invoiceNumber || existingNumbers.has(invoiceNumber)) {
      const padded = String(seqCounter++).padStart(4, '0');
      invoiceNumber = `${prefix}${padded}`;
    }
    existingNumbers.add(invoiceNumber);

    const invTotal = Math.max(1, Math.round(g.totalAmount));
    const invRec = await pb.create('ph_invoices', {
      number: invoiceNumber,
      period: g.period,
      property_id: g.propertyId,
      date: `${g.period}-01`,
      due_date: g.dueDate || `${g.period}-10`,
      subtotal: invTotal,
      total: invTotal,
      status: 'posted',
      notes: 'Saldo inicial de cartera cargado masivamente',
    });

    createdInvoiceRecords.push(invRec);

    // 2. Crear registros ph_invoice_lines
    let order = 1;
    for (const ln of g.lines) {
      const lineAmt = Math.max(0, Math.round(ln.amount));
      if (lineAmt > 0) {
        await pb.create('ph_invoice_lines', {
          invoice_id: invRec.id,
          concept_id: ln.concept_id,
          description: ln.description,
          amount: lineAmt,
          line_order: order++,
          account_code: ln.account_code || defaultCxcCode,
        });
      }

      // 3. Preparar líneas contables si se sincroniza con contabilidad
      if (doSyncAcc && cxcAcc && resolvedOffsetAccId) {
        const lineCrossDocRef = `${invoiceNumber}-${ln.concept_code}`;

        allTxLines.push({
          account_id: cxcAcc.id,
          debit: lineAmt,
          credit: 0,
          third_party_id: g.ownerId || null,
          description: `Apertura Cartera PH ${invoiceNumber} ${ln.description}`,
          cross_doc_ref: lineCrossDocRef,
          cross_doc_date: `${g.period}-01`,
          due_date: g.dueDate || `${g.period}-10`,
          invoice_id: invRec.id,
        });

        allTxLines.push({
          account_id: resolvedOffsetAccId,
          debit: 0,
          credit: lineAmt,
          third_party_id: g.ownerId || null,
          description: `Contrapartida Apertura Cartera ${invoiceNumber} ${ln.description}`,
          cross_doc_ref: '',
          invoice_id: invRec.id,
        });
      }
    }

    done++;
  }

  // 4. Si se solicitó sincronización contable o hay saldos a favor, registrar la transacción masiva atómica
  if ((doSyncAcc || allTxLines.length >= 2) && allTxLines.length >= 2) {
    onProgress(total, total, 'Generando comprobante contable de apertura en balance...');

    const totalDebit = allTxLines.reduce((s, l) => s + (l.debit || 0), 0);
    const totalCredit = allTxLines.reduce((s, l) => s + (l.credit || 0), 0);

    if (Math.abs(totalDebit - totalCredit) > 1.0) {
      throw new Error(`Descuadre contable detectado: Débitos ${totalDebit} vs Créditos ${totalCredit}`);
    }

    const txPayload = {
      txData: {
        tx_type_id: selectedTxTypeId,
        number: 'AUTO',
        date: txDateVal,
        description: `Saldos Iniciales PH — Cartera y saldos a favor (${groups.length} unidades)`,
        user_id: pb.currentUser?.id || undefined,
        cross_enabled: true,
        status: 'active',
      },
      lines: allTxLines.map((l, i) => ({
        account_id: l.account_id,
        debit: l.debit,
        credit: l.credit,
        third_party_id: l.third_party_id,
        description: l.description,
        cross_doc_ref: l.cross_doc_ref || undefined,
        cross_doc_date: l.cross_doc_date || undefined,
        due_date: l.due_date || undefined,
        line_order: i + 1,
      })),
    };

    // Llamar a bulk-tx atómico
    const txRes = await fetch(`${pb.baseUrl}/api/gravy/bulk-tx`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': pb.authToken || '',
      },
      body: JSON.stringify(txPayload),
    });

    if (!txRes.ok) {
      const errData = await txRes.json().catch(() => ({}));
      throw new Error(errData.message || `Error en servidor contable (${txRes.status})`);
    }

    const createdTx = await txRes.json();

    // Asociar tx_id a todas las facturas PH creadas
    if (createdTx?.id) {
      for (const inv of createdInvoiceRecords) {
        await pb.update('ph_invoices', inv.id, { tx_id: createdTx.id }).catch(() => {});
      }
    }
  }

  await API.logAudit(
    'IMPORT', 'PhBalances', 'bulk',
    `Saldos iniciales PH: ${groups.length} facturas de apertura causadas por valor de ${fmt(groups.reduce((s: number, g: any) => s + (g.totalAmount || 0), 0))}`
  );
}

function _openBulkReplaceModal() {
  openModal(
    '<i class="fas fa-shuffle mr-2" style="color:#2563EB"></i>Reemplazo Masivo de Cuenta Contable',
    `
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
      `,
    `
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-bulk-replace-execute" style="background:#2563EB; border-color:#2563EB">
        <i class="fas fa-shuffle mr-1"></i> Ejecutar Reemplazo
      </button>
      `,
    false
  );

  /* Referencias a elementos del modal */
  const filterToggle    = $('#bulk-filter-by-tp')      as HTMLInputElement | null;
  const tpSection       = $('#bulk-tp-section');
  const previewBtn      = $('#btn-bulk-preview-tp');
  const tpStatus        = $('#bulk-tp-status');
  const tpTableWrap     = $('#bulk-tp-table-wrap');
  const tpTbody         = $('#bulk-tp-tbody');
  const selectAllCb     = $('#bulk-tp-select-all')     as HTMLInputElement | null;
  const selectionCount  = $('#bulk-tp-selection-count');

  /* Helper: actualiza el contador de selección */
  const _updateSelCount = () => {
    const total   = document.querySelectorAll<HTMLInputElement>('.bulk-tp-check').length;
    const checked = document.querySelectorAll<HTMLInputElement>('.bulk-tp-check:checked').length;
    if (selectionCount) {
      selectionCount.textContent = `${checked} de ${total} tercero(s) seleccionado(s)`;
      selectionCount.classList.toggle('hidden', total === 0);
    }
    if (selectAllCb) selectAllCb.indeterminate = checked > 0 && checked < total;
  };

  /* Toggle ON/OFF */
  filterToggle?.addEventListener('change', () => {
    const on = filterToggle.checked;
    tpSection?.classList.toggle('hidden', !on);
    if (!on) {
      tpTableWrap?.classList.add('hidden');
      if (tpTbody)  tpTbody.innerHTML = '';
      if (tpStatus) tpStatus.textContent = '';
      selectionCount?.classList.add('hidden');
    }
  });

  /* Previsualizar terceros */
  previewBtn?.addEventListener('click', async () => {
    const oldCode   = getInputVal('bulk-old-account').trim();
    const startDate = getInputVal('bulk-date-from');
    const endDate   = getInputVal('bulk-date-to');

    if (!oldCode || !startDate || !endDate) {
      return showToast('Completa la cuenta origen y el rango de fechas antes de previsualizar', 'warning');
    }

    if (tpStatus) tpStatus.textContent = 'Cargando terceros…';
    tpTableWrap?.classList.add('hidden');
    selectionCount?.classList.add('hidden');
    if (tpTbody) tpTbody.innerHTML = '';

    try {
      const res = await pb.send(
        `/api/gravy/bulk-replace-account/preview?oldCode=${encodeURIComponent(oldCode)}&startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}`,
        { method: 'GET' }
      );

      if (!res?.success) {
        if (tpStatus) tpStatus.textContent = res?.message || 'Error al cargar terceros.';
        return;
      }
      if (!res.terceros?.length) {
        if (tpStatus) tpStatus.textContent = 'No se encontraron terceros con movimientos en ese período para la cuenta indicada.';
        return;
      }

      if (tpTbody) {
        tpTbody.innerHTML = (res.terceros as any[]).map(tp => `
          <tr>
            <td style="text-align:center">
              <input type="checkbox" class="bulk-tp-check" value="${esc(tp.id)}" checked style="cursor:pointer;accent-color:#2563EB">
            </td>
            <td><span class="font-mono text-xs" style="color:#1E40AF">${esc(tp.doc_number || '—')}</span></td>
            <td>${esc(tp.name || 'Sin nombre')}</td>
            <td style="text-align:right"><span class="badge badge-blue">${tp.line_count}</span></td>
          </tr>
        `).join('');

        tpTbody.querySelectorAll<HTMLInputElement>('.bulk-tp-check').forEach(cb => {
          cb.addEventListener('change', () => {
            const all     = tpTbody!.querySelectorAll<HTMLInputElement>('.bulk-tp-check');
            const checked = tpTbody!.querySelectorAll<HTMLInputElement>('.bulk-tp-check:checked');
            if (selectAllCb) {
              selectAllCb.checked       = checked.length === all.length;
              selectAllCb.indeterminate = checked.length > 0 && checked.length < all.length;
            }
            _updateSelCount();
          });
        });
      }

      if (tpStatus) tpStatus.textContent = `${res.total} tercero(s) encontrado(s) con movimientos.`;
      if (selectAllCb) { selectAllCb.checked = true; selectAllCb.indeterminate = false; }
      tpTableWrap?.classList.remove('hidden');
      _updateSelCount();

    } catch (err: any) {
      if (tpStatus) tpStatus.textContent = `Error: ${err.message}`;
      showToast('No se pudo cargar la lista de terceros', 'error');
    }
  });

  /* Seleccionar / deseleccionar todos */
  selectAllCb?.addEventListener('change', () => {
    const shouldCheck = selectAllCb.checked;
    document.querySelectorAll<HTMLInputElement>('.bulk-tp-check')
      .forEach(cb => { cb.checked = shouldCheck; });
    _updateSelCount();
  });

  /* Ejecutar reemplazo — bifurca según modo */
  $('#btn-bulk-replace-execute')?.addEventListener('click', async () => {
    const oldAccountCode = getInputVal('bulk-old-account').trim();
    const newAccountCode = getInputVal('bulk-new-account').trim();
    const startDate      = getInputVal('bulk-date-from');
    const endDate        = getInputVal('bulk-date-to');
    const isByTp         = (filterToggle as HTMLInputElement | null)?.checked ?? false;

    if (!oldAccountCode || !newAccountCode || !startDate || !endDate) {
      return showToast('Por favor completa todos los campos', 'warning');
    }

    if (isByTp) {
      /* MODO FILTRADO POR TERCERO(S) */
      const selectedIds = Array.from(
        document.querySelectorAll<HTMLInputElement>('.bulk-tp-check:checked')
      ).map(cb => cb.value).filter(v => v);

      if (!selectedIds.length) {
        return showToast('Selecciona al menos un tercero de la lista antes de ejecutar', 'warning');
      }

      const totalChecked = selectedIds.length;
      const totalInTable = document.querySelectorAll('.bulk-tp-check').length;
      const selLabel     = totalChecked === totalInTable
        ? `<strong>todos los ${totalChecked}</strong> tercero(s)`
        : `<strong>${totalChecked}</strong> de ${totalInTable} tercero(s)`;

      confirmDialog(
        'Confirmar Reemplazo por Tercero(s)',
        `¿Reasignar ${selLabel} de la cuenta <strong>${esc(oldAccountCode)}</strong>
         a la cuenta <strong>${esc(newAccountCode)}</strong>
         en el período del <strong>${startDate}</strong> al <strong>${endDate}</strong>?
         <br><br>Los demás terceros de la cuenta <strong>permanecerán intactos</strong>.
         <br>Esta acción no se puede deshacer automáticamente.`,
        async () => {
          try {
            showToast('Procesando reemplazo filtrado por tercero(s)…', 'info');
            const res = await pb.send('/api/gravy/bulk-replace-account-by-third-party', {
              method:  'POST',
              body:    JSON.stringify({ oldAccountCode, newAccountCode, startDate, endDate, thirdPartyIds: selectedIds }),
              headers: { 'Content-Type': 'application/json' }
            });
            if (res?.success) {
              closeModal();
              showToast(res.message, 'success');
            } else {
              showToast(res.message || 'Ocurrió un error inesperado', 'error');
            }
          } catch (err: any) {
            showToast(err.message || 'Error al ejecutar el reemplazo por tercero', 'error');
          }
        }
      );

    } else {
      /* MODO MASIVO (todos los terceros — comportamiento original) */
      confirmDialog(
        'Confirmar Reemplazo Masivo',
        `¿Reemplazar la cuenta <strong>${esc(oldAccountCode)}</strong> por la cuenta
         <strong>${esc(newAccountCode)}</strong> en el lapso del
         <strong>${startDate}</strong> al <strong>${endDate}</strong>?
         <br><br>Esta acción moverá los movimientos de <strong>todos los terceros</strong> de la cuenta.
         No se puede deshacer de forma automática.`,
        async () => {
          try {
            showToast('Procesando reemplazo en lote…', 'info');
            const res = await pb.send('/api/gravy/bulk-replace-account', {
              method:  'POST',
              body:    JSON.stringify({ oldAccountCode, newAccountCode, startDate, endDate }),
              headers: { 'Content-Type': 'application/json' }
            });
            if (res && res.success) {
              closeModal();
              showToast(res.message, 'success');
            } else {
              showToast(res.message || 'Ocurrió un error inesperado', 'error');
            }
          } catch (err: any) {
            showToast(err.message || 'Error al ejecutar el reemplazo', 'error');
          }
        }
      );
    }
  });
}

/* ══════════════════════════════════════════════════════════
   RENUMERACIÓN MASIVA DE DOCUMENTOS POR TIPO Y FECHA
══════════════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════════════
   REASIGNACIÓN MASIVA DE TERCEROS EN MOVIMIENTOS CONTABLES
   Con Doble Confirmación de Seguridad y Desglose por Cuentas
══════════════════════════════════════════════════════════ */
async function _openBulkReplaceThirdPartyModal() {
  const isAdmin = requireRole('admin') || requireRole('superadmin');
  if (!isAdmin) {
    showToast('Acceso denegado: Se requiere rol Administrador o Superadmin.', 'error');
    return;
  }

  openModal(
    '<i class="fas fa-user-pen mr-2" style="color:#4F46E5"></i>Reasignación masiva de terceros',
    `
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
    `,
    `
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" id="btn-bulk-tp-execute" style="background:#4F46E5;border-color:#4F46E5;color:#fff" disabled>
        <i class="fas fa-shuffle mr-1"></i> Proceder a Reasignar
      </button>
    `,
    false
  );

  /* ── Elementos del Modal ── */
  const oldSearchInput = $('#bulk-tp-old-search') as HTMLInputElement | null;
  const oldIdInput     = $('#bulk-tp-old-id')     as HTMLInputElement | null;
  const oldDropdown    = $('#bulk-tp-old-dropdown');
  const oldSelectedBox = $('#bulk-tp-old-selected');
  const oldSelectedTxt = $('#bulk-tp-old-text');
  const oldClearBtn    = $('#btn-bulk-tp-old-clear');

  const newSearchInput = $('#bulk-tp-new-search') as HTMLInputElement | null;
  const newIdInput     = $('#bulk-tp-new-id')     as HTMLInputElement | null;
  const newDropdown    = $('#bulk-tp-new-dropdown');
  const newSelectedBox = $('#bulk-tp-new-selected');
  const newSelectedTxt = $('#bulk-tp-new-text');
  const newClearBtn    = $('#btn-bulk-tp-new-clear');

  const dateFromInput  = $('#bulk-tp-date-from')   as HTMLInputElement | null;
  const dateToInput    = $('#bulk-tp-date-to')     as HTMLInputElement | null;
  const headersCb      = $('#bulk-tp-update-headers') as HTMLInputElement | null;

  const analyzeBtn     = $('#btn-bulk-tp-analyze');
  const analyzeStatus  = $('#bulk-tp-analyze-status');
  const analysisWrap   = $('#bulk-tp-analysis-wrap');
  const dianAlert      = $('#bulk-tp-dian-alert');
  const dianCountSpan  = $('#bulk-tp-dian-count');

  const statAccounts   = $('#bulk-tp-stat-accounts');
  const statLines      = $('#bulk-tp-stat-lines');
  const statHeaders    = $('#bulk-tp-stat-headers');
  const statDebit      = $('#bulk-tp-stat-debit');

  const accountsTbody  = $('#bulk-tp-accounts-tbody');
  const selectAllAccCb = $('#bulk-tp-select-all-acc') as HTMLInputElement | null;
  const accSelCountTxt = $('#bulk-tp-acc-sel-count');
  const executeBtn     = $('#btn-bulk-tp-execute') as HTMLButtonElement | null;

  // Cache en memoria de terceros para búsqueda instantánea
  let tercerosCache: any[] = [];
  try {
    tercerosCache = await API.getTerceros({});
  } catch (_) {
    try { tercerosCache = await pb.listAll('third_parties', {}); } catch (__) {}
  }

  // Helper de búsqueda reactiva
  const _setupThirdPartySearch = (
    searchInput: HTMLInputElement | null,
    idInput: HTMLInputElement | null,
    dropdown: HTMLElement | null,
    selectedBox: HTMLElement | null,
    selectedTxt: HTMLElement | null,
    clearBtn: HTMLElement | null,
    isTarget: boolean
  ) => {
    if (!searchInput || !idInput || !dropdown || !selectedBox || !selectedTxt) return;

    let debounceTimer: any = null;

    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const query = searchInput.value.trim().toLowerCase();
        if (query.length < 2) {
          dropdown.classList.add('hidden');
          dropdown.innerHTML = '';
          return;
        }

        const currentOtherId = isTarget ? oldIdInput?.value : newIdInput?.value;
        const matches = tercerosCache.filter(t => {
          if (t.id === currentOtherId) return false;
          const name = String(t.name || '').toLowerCase();
          const doc  = String(t.doc_number || '').toLowerCase();
          return name.includes(query) || doc.includes(query);
        }).slice(0, 15);

        if (!matches.length) {
          dropdown.innerHTML = '<div class="p-2.5 text-gray-400 text-center">No se encontraron terceros</div>';
          dropdown.classList.remove('hidden');
          return;
        }

        dropdown.innerHTML = matches.map(t => `
          <div class="bulk-tp-item p-2 hover:bg-indigo-50 cursor-pointer border-b last:border-0 border-gray-100 flex items-center justify-between"
               data-id="${esc(t.id)}" data-doc="${esc(t.doc_number || '')}" data-name="${esc(t.name || '')}">
            <div>
              <span class="font-semibold text-gray-800">${esc(t.name || 'Sin nombre')}</span>
              <span class="block text-[11px] text-gray-500 font-mono">NIT/Doc: ${esc(t.doc_number || '—')}</span>
            </div>
            <i class="fas fa-check text-indigo-600 text-xs opacity-0 hover:opacity-100"></i>
          </div>
        `).join('');
        dropdown.classList.remove('hidden');

        dropdown.querySelectorAll('.bulk-tp-item').forEach(el => {
          el.addEventListener('click', () => {
            const id   = el.getAttribute('data-id') || '';
            const doc  = el.getAttribute('data-doc') || '';
            const name = el.getAttribute('data-name') || '';

            idInput.value = id;
            selectedTxt.textContent = `[${doc}] ${name}`;
            searchInput.classList.add('hidden');
            dropdown.classList.add('hidden');
            selectedBox.classList.remove('hidden');
            _resetAnalysis();
          });
        });
      }, 200);
    });

    clearBtn?.addEventListener('click', () => {
      idInput.value = '';
      searchInput.value = '';
      selectedBox.classList.add('hidden');
      searchInput.classList.remove('hidden');
      searchInput.focus();
      _resetAnalysis();
    });
  };

  _setupThirdPartySearch(oldSearchInput, oldIdInput, oldDropdown, oldSelectedBox, oldSelectedTxt, oldClearBtn, false);
  _setupThirdPartySearch(newSearchInput, newIdInput, newDropdown, newSelectedBox, newSelectedTxt, newClearBtn, true);

  // Cerrar dropdowns si se hace clic fuera
  document.addEventListener('click', (ev: MouseEvent) => {
    if (!oldDropdown?.contains(ev.target as Node) && ev.target !== oldSearchInput) {
      oldDropdown?.classList.add('hidden');
    }
    if (!newDropdown?.contains(ev.target as Node) && ev.target !== newSearchInput) {
      newDropdown?.classList.add('hidden');
    }
  });

  const _resetAnalysis = () => {
    analysisWrap?.classList.add('hidden');
    if (analyzeStatus) analyzeStatus.textContent = '';
    if (accountsTbody) accountsTbody.innerHTML = '';
    if (executeBtn) executeBtn.disabled = true;
  };

  dateFromInput?.addEventListener('change', _resetAnalysis);
  dateToInput?.addEventListener('change', _resetAnalysis);

  // Helper de contador de selección de cuentas
  const _updateAccSelCount = () => {
    const total   = document.querySelectorAll<HTMLInputElement>('.bulk-tp-acc-check').length;
    const checked = document.querySelectorAll<HTMLInputElement>('.bulk-tp-acc-check:checked').length;
    if (accSelCountTxt) {
      accSelCountTxt.textContent = `${checked} de ${total} cuenta(s) seleccionada(s) para reasignar`;
    }
    if (selectAllAccCb) selectAllAccCb.indeterminate = checked > 0 && checked < total;
    if (executeBtn) executeBtn.disabled = (checked === 0);
  };

  /* ── Analizar Movimientos ── */
  analyzeBtn?.addEventListener('click', async () => {
    const oldId     = oldIdInput?.value || '';
    const newId     = newIdInput?.value || '';
    const startDate = dateFromInput?.value || '';
    const endDate   = dateToInput?.value || '';

    if (!oldId) return showToast('Selecciona el tercero de origen', 'warning');
    if (!newId) return showToast('Selecciona el tercero de destino', 'warning');
    if (oldId === newId) return showToast('El tercero origen y destino no pueden ser el mismo', 'warning');
    if (!startDate || !endDate) return showToast('Especifica el rango de fechas a analizar', 'warning');

    if (analyzeStatus) analyzeStatus.textContent = 'Analizando movimientos...';
    _resetAnalysis();

    try {
      const res = await pb.send(
        `/api/gravy/bulk-replace-third-party/preview?oldThirdPartyId=${encodeURIComponent(oldId)}&startDate=${startDate}&endDate=${endDate}`,
        { method: 'GET' }
      );

      if (!res?.success) {
        if (analyzeStatus) analyzeStatus.textContent = res?.message || 'Error al analizar movimientos.';
        return;
      }

      const sum = res.summary || {};
      if (statAccounts) statAccounts.textContent = String(sum.total_accounts || 0);
      if (statLines)    statLines.textContent    = String(sum.total_lines || 0);
      if (statHeaders)  statHeaders.textContent  = String(sum.header_transactions || 0);
      if (statDebit)    statDebit.textContent    = fmt(sum.total_debit || 0);

      if (sum.electronic_dian_docs > 0) {
        if (dianCountSpan) dianCountSpan.textContent = String(sum.electronic_dian_docs);
        dianAlert?.classList.remove('hidden');
      } else {
        dianAlert?.classList.add('hidden');
      }

      if (!res.accounts?.length && !sum.header_transactions) {
        if (analyzeStatus) analyzeStatus.textContent = 'El tercero no tiene movimientos contables en el período indicado.';
        return;
      }

      // Renderizar tabla de cuentas
      if (accountsTbody) {
        accountsTbody.innerHTML = (res.accounts as any[]).map(a => `
          <tr>
            <td style="text-align:center">
              <input type="checkbox" class="bulk-tp-acc-check" value="${esc(a.id)}" checked style="accent-color:#4F46E5;cursor:pointer">
            </td>
            <td>
              <span class="font-mono font-semibold text-gray-800">${esc(a.code)}</span> — ${esc(a.name)}
            </td>
            <td style="text-align:right" class="font-semibold">${a.line_count}</td>
            <td style="text-align:right;color:#059669">${fmt(a.total_debit)}</td>
            <td style="text-align:right;color:#DC2626">${fmt(a.total_credit)}</td>
          </tr>
        `).join('');

        accountsTbody.querySelectorAll<HTMLInputElement>('.bulk-tp-acc-check').forEach(cb => {
          cb.addEventListener('change', () => {
            const all   = accountsTbody!.querySelectorAll<HTMLInputElement>('.bulk-tp-acc-check');
            const chk   = accountsTbody!.querySelectorAll<HTMLInputElement>('.bulk-tp-acc-check:checked');
            if (selectAllAccCb) {
              selectAllAccCb.checked       = chk.length === all.length;
              selectAllAccCb.indeterminate = chk.length > 0 && chk.length < all.length;
            }
            _updateAccSelCount();
          });
        });
      }

      if (selectAllAccCb) { selectAllAccCb.checked = true; selectAllAccCb.indeterminate = false; }
      analysisWrap?.classList.remove('hidden');
      if (analyzeStatus) analyzeStatus.textContent = 'Análisis completado. Revisa las cuentas antes de continuar.';
      _updateAccSelCount();

    } catch (err: any) {
      if (analyzeStatus) analyzeStatus.textContent = `Error: ${err.message}`;
      showToast('No se pudo analizar los movimientos del tercero', 'error');
    }
  });

  selectAllAccCb?.addEventListener('change', () => {
    const shouldCheck = selectAllAccCb.checked;
    document.querySelectorAll<HTMLInputElement>('.bulk-tp-acc-check')
      .forEach(cb => { cb.checked = shouldCheck; });
    _updateAccSelCount();
  });

  /* ── Proceder a Reasignar con DOBLE CONFIRMACIÓN DE SEGURIDAD ── */
  executeBtn?.addEventListener('click', () => {
    const oldId     = oldIdInput?.value || '';
    const newId     = newIdInput?.value || '';
    const startDate = dateFromInput?.value || '';
    const endDate   = dateToInput?.value || '';
    const updateHdr = headersCb?.checked ?? true;

    const selectedAccIds = Array.from(
      document.querySelectorAll<HTMLInputElement>('.bulk-tp-acc-check:checked')
    ).map(cb => cb.value).filter(v => v);

    if (!selectedAccIds.length) {
      return showToast('Debes seleccionar al menos una cuenta contable', 'warning');
    }

    const oldLabel = oldSelectedTxt?.textContent || 'Tercero Origen';
    const newLabel = newSelectedTxt?.textContent || 'Tercero Destino';

    // Generar código de seguridad de 4 dígitos
    const securityCode = String(Math.floor(1000 + Math.random() * 9000));

    // ── MODAL DE DOBLE CONFIRMACIÓN CRÍTICA ──
    openModal(
      '<i class="fas fa-shield-halved mr-2" style="color:#DC2626"></i>Doble confirmación de seguridad requerida',
      `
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
            <div><strong class="text-red-700">Origen a sustituir:</strong> ${esc(oldLabel)}</div>
            <div><strong class="text-green-700">Destino correcto:</strong> ${esc(newLabel)}</div>
            <div><strong>Período contable:</strong> del ${startDate} al ${endDate}</div>
            <div><strong>Cuentas seleccionadas:</strong> ${selectedAccIds.length} cuenta(s) contable(s)</div>
            <div><strong>Actualizar comprobantes (encabezados):</strong> ${updateHdr ? 'SÍ' : 'NO'}</div>
          </div>

          <div class="p-3 rounded-xl border text-xs space-y-2" style="background:#FFFBEB;border-color:#FDE68A;color:#92400E">
            <p class="font-semibold">
              Para desbloquear el botón de confirmación, digita el siguiente código de seguridad:
              <span class="font-mono text-sm px-2 py-0.5 rounded font-bold ml-1" style="background:#FEF3C7;color:#B45309">${securityCode}</span>
            </p>
            <input id="bulk-tp-security-code-input" class="form-input text-center font-mono font-bold text-base" placeholder="Escribe el código aquí..." maxlength="4" autocomplete="off">
          </div>
        </div>
      `,
      `
        <button class="btn btn-outline" onclick="closeModal()">Cancelar y Volver</button>
        <button class="btn btn-danger" id="btn-bulk-tp-final-confirm" style="background:#DC2626;border-color:#DC2626;color:#fff" disabled>
          <i class="fas fa-lock mr-1"></i> Confirmar y Reasignar Definitivamente
        </button>
      `,
      false
    );

    const codeInput = $('#bulk-tp-security-code-input') as HTMLInputElement | null;
    const finalBtn  = $('#btn-bulk-tp-final-confirm')  as HTMLButtonElement | null;

    codeInput?.addEventListener('input', () => {
      const isMatch = (codeInput.value.trim() === securityCode);
      if (finalBtn) {
        finalBtn.disabled = !isMatch;
        if (isMatch) {
          finalBtn.innerHTML = '<i class="fas fa-unlock mr-1"></i> Confirmar y Reasignar Definitivamente';
        } else {
          finalBtn.innerHTML = '<i class="fas fa-lock mr-1"></i> Confirmar y Reasignar Definitivamente';
        }
      }
    });

    finalBtn?.addEventListener('click', async () => {
      if (codeInput?.value.trim() !== securityCode) {
        return showToast('El código de seguridad no coincide', 'error');
      }

      finalBtn.disabled = true;
      finalBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Reasignando movimientos...';

      try {
        const payload = {
          oldThirdPartyId: oldId,
          newThirdPartyId: newId,
          startDate: startDate,
          endDate: endDate,
          accountIds: selectedAccIds,
          updateHeaders: updateHdr
        };

        const res = await pb.send('/api/gravy/bulk-replace-third-party', {
          method: 'POST',
          body: JSON.stringify(payload),
          headers: { 'Content-Type': 'application/json' }
        });

        if (res?.success) {
          closeModal();
          showToast(res.message || 'Reasignación de terceros completada con éxito', 'success', 6000);
        } else {
          showToast(res.message || 'Ocurrió un error en la reasignación', 'error');
          if (finalBtn) finalBtn.disabled = false;
        }
      } catch (err: any) {
        showToast(err.message || 'Error al ejecutar la reasignación', 'error');
        if (finalBtn) finalBtn.disabled = false;
      }
    });
  });
}


async function _openRenumberTxModal() {
  const isSuperAdmin = requireRole('superadmin');
  if (!isSuperAdmin) {
    showToast('Acceso denegado: Esta herramienta está restringida exclusivamente a usuarios Superadmin.', 'error');
    return;
  }

  showToast('Cargando tipos de documentos...', 'info');
  let txTypes: any[] = [];
  try {
    txTypes = await pb.listAll('transaction_types', { sort: 'code' });
  } catch (err: any) {
    showToast('Error al cargar tipos de transacción: ' + err.message, 'error');
    return;
  }

  const txOptionsHtml = txTypes.map(t => {
    const pfx = t.prefix ? ` [${esc(t.prefix)}]` : '';
    const modeTag = t.numbering_mode === 'period' ? ' [Mensual]' : ' [Continuo]';
    const consec = t.consecutive !== undefined ? ` (Último: ${t.consecutive})` : '';
    return `<option value="${esc(t.id)}" data-prefix="${esc(t.prefix || t.code || '')}" data-padding="${esc(t.padding || (t.numbering_mode === 'period' ? 6 : 8))}" data-mode="${esc(t.numbering_mode || 'continuous')}">${esc(t.code)} — ${esc(t.name)}${pfx}${modeTag}${consec}</option>`;
  }).join('');

  // Fechas por defecto: primer y último día del mes actual (Hora Colombia)
  const firstDay = (window as any).getColombiaFirstDayOfMonth();
  const lastDay = (window as any).getColombiaLastDayOfMonth();

  openModal(
    'Auditoría y Corrección de Numeración (Superadmin)',
    `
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
              ${txOptionsHtml}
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
            <input type="date" id="renum-date-from" class="form-input w-full" value="${firstDay}">
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Fecha Final (Lapso de Tiempo) <span class="text-red-500">*</span></label>
            <input type="date" id="renum-date-to" class="form-input w-full" value="${lastDay}">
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
    `,
    `
    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" id="btn-renumber-tx-execute" style="background:#7C3AED;border-color:#7C3AED" disabled>
      <i class="fas fa-check-double mr-1"></i> Aplicar Corrección Definitiva
    </button>
    `,
    true
  );

  // Toggle entre Categoría Contable e Inventario
  $('#renum-category')?.addEventListener('change', (ev: any) => {
    const val = ev.target.value;
    const txCont = $('#renum-tx-type-container');
    const movCont = $('#renum-mov-type-container');
    const modeBadge = $('#renum-mode-badge');
    const padInput = $('#renum-pad-digits') as HTMLInputElement;

    if (val === 'transactions') {
      txCont?.classList.remove('hidden');
      movCont?.classList.add('hidden');
      if (padInput) padInput.value = '8';
    } else {
      txCont?.classList.add('hidden');
      movCont?.classList.remove('hidden');
      if (modeBadge) modeBadge.innerHTML = '<span class="badge badge-purple">Kardex Mensual</span>';
      if (padInput) padInput.value = '4';
    }
  });

  // Autocompletar configuración al cambiar el tipo de transacción
  $('#renum-tx-type')?.addEventListener('change', (ev: any) => {
    const selOpt = ev.target.selectedOptions?.[0];
    if (selOpt) {
      const pfx = selOpt.getAttribute('data-prefix') || '';
      const pad = selOpt.getAttribute('data-padding') || '8';
      const mode = selOpt.getAttribute('data-mode') || 'continuous';
      const customPfx = $('#renum-custom-prefix') as HTMLInputElement;
      const padInput = $('#renum-pad-digits') as HTMLInputElement;
      const modeBadge = $('#renum-mode-badge');

      if (customPfx && !customPfx.value) customPfx.placeholder = pfx;
      if (padInput) padInput.value = pad;

      if (modeBadge) {
        if (mode === 'period') {
          modeBadge.innerHTML = '<span class="badge badge-purple text-[10px]"><i class="fas fa-calendar-days mr-1"></i>Modo: Mensual</span>';
        } else {
          modeBadge.innerHTML = '<span class="badge badge-blue text-[10px]"><i class="fas fa-arrow-down-1-9 mr-1"></i>Modo: Continuo</span>';
        }
      }
    }
  });

  // Handler para Previsualizar
  $('#btn-renum-run-preview')?.addEventListener('click', async () => {
    const category = getInputVal('renum-category');
    const txTypeId = getInputVal('renum-tx-type');
    const movType = getInputVal('renum-mov-type');
    const startDate = getInputVal('renum-date-from').trim();
    const endDate = getInputVal('renum-date-to').trim();
    const numberingMode = getInputVal('renum-mode');
    const newStartConsecutive = parseInt(getInputVal('renum-new-start').trim() || '1', 10);
    const padDigits = parseInt(getInputVal('renum-pad-digits').trim() || '8', 10);
    const customPrefix = getInputVal('renum-custom-prefix').trim();

    if (category === 'transactions' && !txTypeId) {
      return showToast('Debes seleccionar un tipo de transacción', 'warning');
    }
    if (!startDate || !endDate) {
      return showToast('Debes definir la fecha inicial y final del lapso', 'warning');
    }

    try {
      showToast('Consultando documentos para previsualización...', 'info');
      const res = await fetch(`${pb.baseUrl}/api/gravy/renumber-transactions`, {
        method: 'POST',
        body: JSON.stringify({
          mode: 'preview',
          category,
          txTypeId,
          movType,
          startDate,
          endDate,
          numberingMode,
          newStartConsecutive,
          padDigits,
          customPrefix
        }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': pb.authToken || ''
        }
      });

      const data = await res.json();
      const pBox = $('#renum-preview-box');
      const pSummary = $('#renum-preview-summary');
      const pTable = $('#renum-preview-table-container');
      const execBtn = $('#btn-renumber-tx-execute') as HTMLButtonElement;

      if (!res.ok || !data.success) {
        showToast(data.message || 'Error al obtener la previsualización', 'error');
        pBox?.classList.add('hidden');
        if (execBtn) execBtn.disabled = true;
        return;
      }

      if (data.count === 0) {
        showToast(data.message || 'No se encontraron documentos en el lapso seleccionado.', 'info');
        pBox?.classList.add('hidden');
        if (execBtn) execBtn.disabled = true;
        return;
      }

      pBox?.classList.remove('hidden');
      if (execBtn) execBtn.disabled = false;

      const anomBadge = data.anomaliesCount > 0
        ? `<span class="badge badge-red text-[11px]"><i class="fas fa-triangle-exclamation mr-1"></i>${data.anomaliesCount} anomalías detectadas</span>`
        : `<span class="badge badge-green text-[11px]"><i class="fas fa-check mr-1"></i>Secuencia ordenada</span>`;

      const modeLabel = data.numberingMode === 'period'
        ? `<span class="badge badge-purple text-[10px]">Modo Aplicado: MENSUAL (${(data.monthsInvolved || []).join(', ')})</span>`
        : `<span class="badge badge-blue text-[10px]">Modo Aplicado: CONTINUO</span>`;

      if (pSummary) {
        pSummary.innerHTML = `
          <div class="flex items-center gap-2">
            <span>Total: <strong>${data.count}</strong> | Nuevo Rango: <code class="text-purple-700 font-bold">${data.firstNewNumber} ... ${data.lastNewNumber}</code></span>
            ${modeLabel}
          </div>
          <div>${anomBadge}</div>
        `;
      }

      if (pTable) {
        const rowsHtml = (data.preview || []).slice(0, 60).map((r: any) => {
          const rowCls = r.isAnomalous ? 'bg-red-50 text-red-900 font-semibold' : 'hover:bg-gray-50';
          const badgeAnom = r.isAnomalous ? '<span class="badge badge-red text-[9px] ml-1">Anomalía</span>' : '';
          return `
            <tr class="${rowCls} border-b border-gray-100 text-xs">
              <td class="p-1.5 font-mono">${esc(r.date)}</td>
              <td class="p-1.5 font-mono font-bold text-gray-500">${esc(r.periodTag || '')}</td>
              <td class="p-1.5 font-mono ${r.isAnomalous ? 'text-red-600' : 'text-gray-600'}">${esc(r.oldNumber)}${badgeAnom}</td>
              <td class="p-1.5 font-mono font-bold text-green-700"><i class="fas fa-arrow-right text-[10px] mr-1 text-gray-400"></i>${esc(r.newNumber)}</td>
              <td class="p-1.5 text-gray-600 truncate max-w-[200px]" title="${esc(r.description)}">${esc(r.description)}</td>
            </tr>
          `;
        }).join('');

        pTable.innerHTML = `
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
              ${rowsHtml}
            </tbody>
          </table>
          ${data.count > 60 ? `<p class="text-[10px] text-gray-400 text-center pt-2">Mostrando los primeros 60 de ${data.count} documentos coincidentes...</p>` : ''}
        `;
      }

      showToast(`Se identificaron ${data.count} documentos (${data.anomaliesCount} con anomalías). Modo: ${data.numberingMode === 'period' ? 'Mensual' : 'Continuo'}.`, 'info');

    } catch (err: any) {
      showToast(err.message || 'Error al procesar la previsualización', 'error');
    }
  });

  // Handler para Ejecución Definitiva
  $('#btn-renumber-tx-execute')?.addEventListener('click', async () => {
    const category = getInputVal('renum-category');
    const txTypeId = getInputVal('renum-tx-type');
    const movType = getInputVal('renum-mov-type');
    const startDate = getInputVal('renum-date-from').trim();
    const endDate = getInputVal('renum-date-to').trim();
    const numberingMode = getInputVal('renum-mode');
    const newStartConsecutive = parseInt(getInputVal('renum-new-start').trim() || '1', 10);
    const padDigits = parseInt(getInputVal('renum-pad-digits').trim() || '8', 10);
    const customPrefix = getInputVal('renum-custom-prefix').trim();
    const syncRelatedDocs = ($('#renum-sync-docs') as HTMLInputElement)?.checked ?? true;

    confirmDialog(
      'Confirmar Corrección Definitiva de Numeración',
      `¿Estás completamente seguro de aplicar la corrección de consecutivos?<br><br>
       - <strong>Categoría:</strong> ${category === 'transactions' ? 'Comprobantes Contables' : 'Movimientos de Inventario'}<br>
       - <strong>Lapso:</strong> ${startDate} al ${endDate}<br>
       - <strong>Modalidad:</strong> ${numberingMode === 'period' ? 'Mensual (AAAAMM)' : numberingMode === 'continuous' ? 'Continuo' : 'Según configuración del tipo'}<br>
       - <strong>Consecutivo Inicial:</strong> ${newStartConsecutive}<br>
       - <strong>Sincronización de Documentos:</strong> ${syncRelatedDocs ? 'Sí (Facturas y Almacén)' : 'No'}<br><br>
       <span class="text-red-600 font-semibold">Esta acción modificará los números permanentemente en la base de datos y quedará registrada en auditoría.</span>`,
      async () => {
        try {
          showToast('Aplicando corrección y renumeración masiva en el servidor...', 'info');
          const res = await fetch(`${pb.baseUrl}/api/gravy/renumber-transactions`, {
            method: 'POST',
            body: JSON.stringify({
              mode: 'execute',
              category,
              txTypeId,
              movType,
              startDate,
              endDate,
              numberingMode,
              newStartConsecutive,
              padDigits,
              customPrefix,
              syncRelatedDocs
            }),
            headers: {
              'Content-Type': 'application/json',
              'Authorization': pb.authToken || ''
            }
          });

          const data = await res.json();
          if (res.ok && data && data.success) {
            closeModal();
            showToast(data.message, 'success', 8000);
            _loadSysInfo();
          } else {
            showToast((data && data.message) || 'Error al ejecutar la renumeración', 'error');
          }
        } catch (err: any) {
          showToast(err.message || 'Error de conexión al renumerar', 'error');
        }
      }
    );
  });
}

// initKeyboardAutocomplete movido a src/utils.ts para disponibilidad global inmediata

/* ══════════════════════════════════════════════════════════
   RENUMERACIÓN MASIVA DE REFERENCIAS DE PRODUCTOS (SOLO SUPERADMIN)
══════════════════════════════════════════════════════════ */
async function _openRenumberProductsModal() {
  if (!requireRole('superadmin')) {
    showToast('Solo los usuarios SUPERADMIN pueden acceder a la renumeración de referencias', 'error');
    return;
  }

  showToast('Cargando catálogo de productos...', 'info');

  let allProducts: any[] = [];
  let currentConfig: any = { auto_code: true, prefix: '', consecutive: 1, digits: 4 };

  try {
    const [prods, rawCfg] = await Promise.all([
      (window as any).API.getProducts({ activeOnly: false }),
      (window as any).API.getSetting('product_config_v1').catch(() => null),
    ]);
    allProducts = prods || [];
    if (rawCfg) {
      try { currentConfig = JSON.parse(rawCfg); } catch (_) {}
    }
  } catch (err: any) {
    showToast('Error al cargar productos: ' + err.message, 'error');
    return;
  }

  if (!allProducts.length) {
    showToast('No hay productos registrados en el sistema', 'warning');
    return;
  }

  // Extraer categorías únicas
  const categoriesSet = new Set<string>();
  allProducts.forEach(p => {
    if (p.categoria && String(p.categoria).trim()) {
      categoriesSet.add(String(p.categoria).trim());
    }
  });
  const categoriesList = Array.from(categoriesSet).sort();
  const catOptionsHtml = categoriesList.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');

  const defaultPrefix = currentConfig.prefix || '';
  const defaultDigits = currentConfig.digits !== undefined ? currentConfig.digits : 4;

  let currentPreviewMapping: Array<{
    id: string;
    oldCode: string;
    newCode: string;
    name: string;
    categoria: string;
    type: string;
    active: boolean;
  }> = [];

  openModal(
    'Renumeración Masiva de Referencias (Superadmin)',
    `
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
            <input type="text" id="renum-prod-prefix" class="form-input w-full" placeholder="Ej: REF-, P-, o vacío" value="${esc(defaultPrefix)}">
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Número Inicial <span class="text-red-500">*</span></label>
            <input type="number" id="renum-prod-start-num" class="form-input w-full" value="1" min="1">
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Relleno de Ceros (Dígitos)</label>
            <select id="renum-prod-digits" class="form-select w-full">
              <option value="4" ${defaultDigits === 4 ? 'selected' : ''}>4 dígitos (ej: 0001)</option>
              <option value="5" ${defaultDigits === 5 ? 'selected' : ''}>5 dígitos (ej: 00001)</option>
              <option value="6" ${defaultDigits === 6 ? 'selected' : ''}>6 dígitos (ej: 000001)</option>
              <option value="3" ${defaultDigits === 3 ? 'selected' : ''}>3 dígitos (ej: 001)</option>
              <option value="0" ${defaultDigits === 0 ? 'selected' : ''}>Sin ceros (ej: 1, 2, 10...)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold uppercase mb-1" style="color:#374151">Cantidad de Productos</label>
            <div class="flex items-center gap-2">
              <input type="number" id="renum-prod-limit" class="form-input w-full" value="700" min="1" max="100000">
            </div>
            <label class="inline-flex items-center gap-1.5 mt-1 text-xs text-gray-500 cursor-pointer">
              <input type="checkbox" id="renum-prod-all" class="form-checkbox"> Renumerar todo el catálogo (${allProducts.length})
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
              ${catOptionsHtml}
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
    `
  );

  // Elementos del DOM
  const prefixInput = document.getElementById('renum-prod-prefix') as HTMLInputElement;
  const startNumInput = document.getElementById('renum-prod-start-num') as HTMLInputElement;
  const digitsSelect = document.getElementById('renum-prod-digits') as HTMLSelectElement;
  const limitInput = document.getElementById('renum-prod-limit') as HTMLInputElement;
  const allCheckbox = document.getElementById('renum-prod-all') as HTMLInputElement;
  const sortSelect = document.getElementById('renum-prod-sort') as HTMLSelectElement;
  const catSelect = document.getElementById('renum-prod-category') as HTMLSelectElement;
  const statusSelect = document.getElementById('renum-prod-status') as HTMLSelectElement;

  const btnPreview = document.getElementById('btn-renum-prod-generate-preview') as HTMLButtonElement;
  const btnDownloadCsv = document.getElementById('btn-renum-prod-download-csv') as HTMLButtonElement;
  const previewWrap = document.getElementById('renum-prod-preview-wrap') as HTMLDivElement;
  const execPanel = document.getElementById('renum-prod-exec-panel') as HTMLDivElement;
  const previewTbody = document.getElementById('renum-preview-tbody') as HTMLTableSectionElement;
  const kpiCount = document.getElementById('renum-kpi-count') as HTMLParagraphElement;
  const kpiRange = document.getElementById('renum-kpi-range') as HTMLParagraphElement;
  const kpiValidation = document.getElementById('renum-kpi-validation') as HTMLParagraphElement;
  const tableCountLbl = document.getElementById('renum-preview-table-count') as HTMLElement;
  const nextConsecLbl = document.getElementById('renum-next-consecutive-lbl') as HTMLElement;
  const confirmTextInput = document.getElementById('renum-confirm-text') as HTMLInputElement;
  const syncConsecutiveChk = document.getElementById('renum-sync-consecutive') as HTMLInputElement;
  const btnExecute = document.getElementById('btn-renum-prod-execute') as HTMLButtonElement;

  // Manejar checkbox "Renumerar todo"
  allCheckbox?.addEventListener('change', () => {
    if (allCheckbox.checked) {
      limitInput.disabled = true;
      limitInput.value = String(allProducts.length);
    } else {
      limitInput.disabled = false;
      limitInput.value = '700';
    }
  });

  // Función para construir la vista previa
  function buildPreview() {
    const pfx = prefixInput.value.trim();
    const startNum = Math.max(1, parseInt(startNumInput.value, 10) || 1);
    const digits = parseInt(digitsSelect.value, 10) || 0;
    const limit = allCheckbox.checked ? allProducts.length : Math.max(1, parseInt(limitInput.value, 10) || allProducts.length);
    const sortCriterion = sortSelect.value;
    const catFilter = catSelect.value;
    const statusFilter = statusSelect.value;

    // 1. Filtrar productos
    let filtered = allProducts.filter(p => {
      if (statusFilter === 'active_only' && !p.active) return false;
      if (catFilter && p.categoria !== catFilter) return false;
      return true;
    });

    // 2. Ordenar productos según el criterio seleccionado
    filtered.sort((a, b) => {
      if (sortCriterion === 'name_asc') {
        return String(a.name || '').localeCompare(String(b.name || ''), 'es', { sensitivity: 'base' });
      } else if (sortCriterion === 'category_name') {
        const catCmp = String(a.categoria || '').localeCompare(String(b.categoria || ''), 'es', { sensitivity: 'base' });
        if (catCmp !== 0) return catCmp;
        return String(a.name || '').localeCompare(String(b.name || ''), 'es', { sensitivity: 'base' });
      } else if (sortCriterion === 'created_asc') {
        return String(a.created || '').localeCompare(String(b.created || ''));
      } else {
        // code_natural (por defecto)
        return String(a.code || '').localeCompare(String(b.code || ''), 'es', { numeric: true, sensitivity: 'base' });
      }
    });

    // 3. Limitar a la cantidad configurada
    const toProcess = filtered.slice(0, limit);

    if (!toProcess.length) {
      showToast('Ningún producto coincide con los filtros especificados', 'warning');
      return;
    }

    // 4. Asignar los nuevos códigos correlativos
    const mapping: typeof currentPreviewMapping = [];
    const usedCodes = new Set<string>();
    let duplicateCount = 0;

    for (let i = 0; i < toProcess.length; i++) {
      const p = toProcess[i];
      const seqNum = startNum + i;
      const numFormatted = digits > 0 ? String(seqNum).padStart(digits, '0') : String(seqNum);
      const newCode = `${pfx}${numFormatted}`;

      if (usedCodes.has(newCode)) {
        duplicateCount++;
      }
      usedCodes.add(newCode);

      mapping.push({
        id: p.id,
        oldCode: p.code || '—',
        newCode: newCode,
        name: p.name || 'Sin Nombre',
        categoria: p.categoria || 'Sin Categoría',
        type: p.type || 'BIEN',
        active: !!p.active,
      });
    }

    currentPreviewMapping = mapping;

    // 5. Renderizar KPIs y Tabla
    kpiCount.textContent = `${mapping.length} productos`;
    if (mapping.length > 0) {
      kpiRange.textContent = `${mapping[0].newCode}  →  ${mapping[mapping.length - 1].newCode}`;
    } else {
      kpiRange.textContent = '—';
    }

    if (duplicateCount > 0) {
      kpiValidation.innerHTML = `<span class="text-red-600 font-bold"><i class="fas fa-circle-exclamation mr-1"></i> ${duplicateCount} Código(s) duplicado(s)</span>`;
    } else {
      kpiValidation.innerHTML = `<span class="text-emerald-600 font-bold"><i class="fas fa-circle-check mr-1"></i> Códigos únicos (0 conflictos)</span>`;
    }

    tableCountLbl.textContent = `${mapping.length} items asignados`;
    const nextVal = startNum + mapping.length;
    nextConsecLbl.textContent = String(nextVal);

    // Llenar tabla de vista previa
    let tbodyHtml = '';
    mapping.forEach((m, idx) => {
      const isDifferent = m.oldCode !== m.newCode;
      const highlightClass = isDifferent ? 'font-bold text-purple-700 bg-purple-50/50' : 'text-gray-600';
      tbodyHtml += `
        <tr class="hover:bg-gray-50 transition-colors">
          <td class="px-3 py-1.5 text-gray-400 font-mono">${idx + 1}</td>
          <td class="px-3 py-1.5 font-mono text-gray-700 font-medium">${esc(m.oldCode)}</td>
          <td class="px-3 py-1.5 font-mono ${highlightClass}">${esc(m.newCode)}</td>
          <td class="px-3 py-1.5 font-medium text-gray-900 truncate max-w-[220px]" title="${esc(m.name)}">${esc(m.name)}</td>
          <td class="px-3 py-1.5 text-gray-500">${esc(m.categoria)}</td>
          <td class="px-3 py-1.5"><span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${m.type === 'BIEN' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'}">${esc(m.type)}</span></td>
          <td class="px-3 py-1.5"><span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${m.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}">${m.active ? 'Activo' : 'Inactivo'}</span></td>
        </tr>
      `;
    });
    previewTbody.innerHTML = tbodyHtml;

    previewWrap.classList.remove('hidden');
    execPanel.classList.remove('hidden');
    btnDownloadCsv.disabled = false;

    showToast(`Vista previa generada con éxito (${mapping.length} productos)`, 'success');
  }

  btnPreview?.addEventListener('click', buildPreview);

  // Exportar Mapeo a CSV
  btnDownloadCsv?.addEventListener('click', () => {
    if (!currentPreviewMapping.length) return;
    const header = ['#', 'ID_PocketBase', 'Codigo_Actual', 'Nuevo_Codigo', 'Nombre_Producto', 'Categoria', 'Tipo', 'Estado'];
    const rows = currentPreviewMapping.map((m, idx) => [
      idx + 1,
      m.id,
      `"${m.oldCode.replace(/"/g, '""')}"`,
      `"${m.newCode.replace(/"/g, '""')}"`,
      `"${m.name.replace(/"/g, '""')}"`,
      `"${m.categoria.replace(/"/g, '""')}"`,
      m.type,
      m.active ? 'Activo' : 'Inactivo'
    ]);

    const csvContent = '\uFEFF' + [header.join(','), ...rows.map(r => r.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    link.setAttribute('href', url);
    link.setAttribute('download', `Mapeo_Renumeracion_Referencias_${dateStr}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Archivo CSV de equivalencias descargado', 'info');
  });

  // Validar texto de confirmación
  confirmTextInput?.addEventListener('input', () => {
    const val = confirmTextInput.value.trim().toUpperCase();
    if (val === 'RENUMERAR' && currentPreviewMapping.length > 0) {
      btnExecute.disabled = false;
    } else {
      btnExecute.disabled = true;
    }
  });

  // Ejecución final
  btnExecute?.addEventListener('click', async () => {
    if (!currentPreviewMapping.length) {
      showToast('Primero genera la vista previa de la renumeración', 'warning');
      return;
    }

    if (confirmTextInput.value.trim().toUpperCase() !== 'RENUMERAR') {
      showToast('Debes escribir RENUMERAR para confirmar la operación', 'warning');
      return;
    }

    const startNum = Math.max(1, parseInt(startNumInput.value, 10) || 1);
    const pfx = prefixInput.value.trim();
    const digits = parseInt(digitsSelect.value, 10) || 0;
    const nextConsecutive = startNum + currentPreviewMapping.length;
    const updateConsecutive = syncConsecutiveChk.checked;

    btnExecute.disabled = true;
    btnExecute.innerHTML = `<i class="fas fa-spinner fa-spin mr-1"></i> Aplicando cambios...`;

    try {
      const payload = {
        items: currentPreviewMapping.map(m => ({ id: m.id, newCode: m.newCode, oldCode: m.oldCode })),
        updateConsecutive,
        nextConsecutive,
        prefix: pfx,
        digits
      };

      const result = await (window as any).API.bulkRenumberProducts(payload, (curr: number, tot: number, phase: string) => {
        btnExecute.innerHTML = `<i class="fas fa-spinner fa-spin mr-1"></i> ${phase} (${curr}/${tot})...`;
      });

      showToast(result?.message || 'Renumeración masiva aplicada exitosamente', 'success');

      // Cerrar modal tras 1 segundo
      setTimeout(() => {
        closeModal();
      }, 1200);

    } catch (err: any) {
      showToast('Error al ejecutar la renumeración: ' + (err.message || err), 'error');
      btnExecute.disabled = false;
      btnExecute.innerHTML = `<i class="fas fa-bolt mr-1"></i> Aplicar Renumeración Masiva`;
    }
  });
}

/* ══════════════════════════════════════════════════════════
   AJUSTE Y REASIGNACIÓN MASIVA DE SUCURSAL Y CENTRO DE COSTO
══════════════════════════════════════════════════════════ */
async function _openBulkAssignBranchCcModal() {
  const userRole = String(pb.currentUser?.role || '').toLowerCase().trim();
  const isSuperAdmin = userRole === 'superadmin' || requireRole('superadmin');
  const isAllowed = isSuperAdmin || userRole === 'admin' || userRole === 'contador' || requireRole('admin') || requireRole('contador');
  if (!isAllowed) {
    showToast('Acceso denegado: Se requiere perfil Contador, Administrador o Superadmin.', 'error');
    return;
  }

  let branches: any[] = [];
  let costCenters: any[] = [];
  let txTypes: any[] = [];
  try {
    [branches, costCenters, txTypes] = await Promise.all([
      pb.listAll('branches', { sort: 'name' }),
      pb.listAll('cost_centers', { sort: 'code' }),
      pb.listAll('transaction_types', { sort: 'code' }),
    ]);
  } catch (err: any) {
    showToast('Error cargando catálogos de sucursales/centros de costo: ' + (err?.message || err), 'error');
    return;
  }

  const branchOptions = branches
    .filter((b: any) => b.active !== false)
    .map((b: any) => `<option value="${esc(b.id)}">${esc((b.code ? b.code + ' - ' : '') + (b.name || b.id))}</option>`)
    .join('');

  const allBranchFilterOptions = branches
    .map((b: any) => `<option value="${esc(b.id)}">${esc((b.code ? b.code + ' - ' : '') + (b.name || b.id))}</option>`)
    .join('');

  const ccOptions = costCenters
    .filter((c: any) => c.active !== false)
    .map((c: any) => `<option value="${esc(c.id)}">${esc((c.code ? c.code + ' - ' : '') + (c.name || c.id))}</option>`)
    .join('');

  const allCcFilterOptions = costCenters
    .map((c: any) => `<option value="${esc(c.id)}">${esc((c.code ? c.code + ' - ' : '') + (c.name || c.id))}</option>`)
    .join('');

  const txTypeOptions = txTypes
    .map((t: any) => `<option value="${esc(t.id)}">${esc((t.code ? t.code + ' - ' : '') + (t.name || t.id))}</option>`)
    .join('');

  const today = new Date().toISOString().slice(0, 10);
  const firstDayOfMonth = today.slice(0, 8) + '01';

  openModal(
    '<i class="fas fa-code-branch mr-2" style="color:#0D9488"></i>Ajuste y Reasignación Masiva de Sucursal y Centro de Costo',
    `
      <div class="space-y-4 text-sm" style="color:#374151">
        <p class="text-xs" style="color:#4B5563;line-height:1.5">
          Filtra grupos de comprobantes contables (por ejemplo, documentos que quedaron <strong>sin sucursal</strong> o con un centro de costo errado), selecciona los registros en la tabla y reasigna la <strong>Sucursal</strong> y/o el <strong>Centro de Costo</strong> de forma segura.
        </p>

        <!-- ── Panel de Filtros ── -->
        <div class="p-3.5 rounded-xl border space-y-3" style="background:#F8FAFC;border-color:#E2E8F0">
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Fecha Desde</label>
              <input id="bcc-filter-date-from" type="date" class="form-input text-xs" value="${firstDayOfMonth}">
            </div>
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Fecha Hasta</label>
              <input id="bcc-filter-date-to" type="date" class="form-input text-xs" value="${today}">
            </div>
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Tipo de Comprobante</label>
              <select id="bcc-filter-tx-type" class="form-input text-xs">
                <option value="">Todos los tipos</option>
                ${txTypeOptions}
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
                ${allBranchFilterOptions}
              </select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label text-xs font-semibold">Centro de Costo Actual</label>
              <select id="bcc-filter-cc" class="form-input text-xs">
                <option value="">Cualquier centro de costo</option>
                <option value="__EMPTY__">⚠ Sin centro de costo</option>
                ${allCcFilterOptions}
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
              <strong>Períodos Contables Cerrados:</strong> Hay documentos en períodos cerrados. Por normativa contable serán omitidos automáticamente${isSuperAdmin ? ' a menos que marques la casilla de autorización Superadmin' : ''}.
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
                  ${branchOptions}
                </select>
              </div>
              <div class="form-group mb-0">
                <label class="form-label text-xs font-semibold" style="color:#0F766E">
                  <i class="fas fa-sitemap mr-1"></i>Nuevo Centro de Costo Destino (Opcional)
                </label>
                <select id="bcc-target-cc" class="form-input text-xs">
                  <option value="">— No modificar centro de costo —</option>
                  ${ccOptions}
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
                ${isSuperAdmin ? `
                <label id="bcc-override-closed-wrap" class="hidden flex items-center gap-2 cursor-pointer" style="color:#991B1B">
                  <input type="checkbox" id="bcc-override-closed" style="accent-color:#DC2626;width:15px;height:15px">
                  <span class="font-semibold">Autorizar ajuste en períodos cerrados (Superadmin)</span>
                </label>
                ` : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    `
      <button type="button" class="btn btn-outline" onclick="closeModal()">Cerrar</button>
      <button type="button" class="btn btn-primary" id="btn-bcc-execute" disabled style="background:#0D9488;border-color:#0D9488;color:#fff">
        <i class="fas fa-check-double mr-1"></i> Aplicar Reasignación
      </button>
    `,
    true
  );

  let currentItems: any[] = [];
  const selectedIds = new Set<string>();

  const updateSelectionUi = () => {
    const countEl = $('#bcc-selected-count');
    const execBtn = $('#btn-bcc-execute') as HTMLButtonElement | null;
    const selectAllEl = $('#bcc-select-all') as HTMLInputElement | null;
    if (countEl) countEl.textContent = `${selectedIds.size} seleccionado(s)`;
    if (execBtn) execBtn.disabled = selectedIds.size === 0;
    if (selectAllEl) {
      selectAllEl.checked = currentItems.length > 0 && selectedIds.size === currentItems.length;
      selectAllEl.indeterminate = selectedIds.size > 0 && selectedIds.size < currentItems.length;
    }
  };

  const loadPreview = async () => {
    const statusEl = $('#bcc-preview-status');
    const btnPreview = $('#btn-bcc-preview') as HTMLButtonElement | null;
    const wrapEl = $('#bcc-results-wrap');
    const tbody = $('#bcc-table-body');

    const dateFrom = ($('#bcc-filter-date-from') as HTMLInputElement)?.value || '';
    const dateTo = ($('#bcc-filter-date-to') as HTMLInputElement)?.value || '';
    const txTypeId = ($('#bcc-filter-tx-type') as HTMLSelectElement)?.value || '';
    const statusFilter = ($('#bcc-filter-status') as HTMLSelectElement)?.value || 'non_voided';
    const currentBranchId = ($('#bcc-filter-branch') as HTMLSelectElement)?.value || '';
    const currentCostCenterId = ($('#bcc-filter-cc') as HTMLSelectElement)?.value || '';
    const numberFrom = ($('#bcc-filter-num-from') as HTMLInputElement)?.value.trim() || '';
    const numberTo = ($('#bcc-filter-num-to') as HTMLInputElement)?.value.trim() || '';
    const search = ($('#bcc-filter-search') as HTMLInputElement)?.value.trim() || '';

    if (dateFrom && dateTo && dateFrom > dateTo) {
      showToast('La fecha inicial no puede ser posterior a la fecha final', 'warning');
      return;
    }

    if (btnPreview) btnPreview.disabled = true;
    if (statusEl) statusEl.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Consultando comprobantes...';

    try {
      const qs = new URLSearchParams({
        startDate: dateFrom,
        endDate: dateTo,
        txTypeId,
        status: statusFilter,
        currentBranchId,
        currentCostCenterId,
        numberFrom,
        numberTo,
        search,
      });

      const res = await pb.send(`/api/gravy/bulk-assign-branch-cc/preview?${qs.toString()}`, { method: 'GET' });
      currentItems = Array.isArray(res.items) ? res.items : [];
      selectedIds.clear();

      const sum = res.summary || {};
      if ($('#bcc-kpi-docs')) $('#bcc-kpi-docs')!.textContent = String(res.total_matching ?? currentItems.length);
      if ($('#bcc-kpi-no-branch')) $('#bcc-kpi-no-branch')!.textContent = String(sum.docs_without_branch ?? 0);
      if ($('#bcc-kpi-no-cc')) $('#bcc-kpi-no-cc')!.textContent = String(sum.lines_without_cc ?? 0);
      if ($('#bcc-kpi-closed')) $('#bcc-kpi-closed')!.textContent = String(sum.closed_period_docs ?? 0);
      if ($('#bcc-kpi-dian')) $('#bcc-kpi-dian')!.textContent = String(sum.dian_docs ?? 0);

      $('#bcc-dian-alert')?.classList.toggle('hidden', !(sum.dian_docs > 0));
      $('#bcc-closed-alert')?.classList.toggle('hidden', !(sum.closed_period_docs > 0));
      $('#bcc-override-closed-wrap')?.classList.toggle('hidden', !(sum.closed_period_docs > 0));

      if (wrapEl) wrapEl.classList.remove('hidden');

      if (statusEl) {
        statusEl.textContent = res.truncated
          ? `Mostrando los primeros ${currentItems.length} de ${res.total_matching} documentos encontrados.`
          : `${currentItems.length} documento(s) encontrado(s).`;
      }

      if (tbody) {
        if (currentItems.length === 0) {
          tbody.innerHTML = `<tr><td colspan="7" class="p-4 text-center text-gray-400">No se encontraron comprobantes con los filtros seleccionados.</td></tr>`;
        } else {
          tbody.innerHTML = currentItems.map((item: any) => {
            const branchBadge = item.header_missing_branch
              ? `<span class="px-1.5 py-0.5 rounded bg-red-100 text-red-700 font-semibold">Sin sucursal</span>`
              : `<span class="text-gray-800">${esc(item.branch_name || item.branch_id)}</span>`;
            const lineBranchWarn = item.lines_without_branch > 0
              ? `<div class="text-[10px] text-red-600">${item.lines_without_branch}/${item.total_lines} lín. sin suc.</div>`
              : '';

            const ccText = item.cost_centers_summary
              ? `<span class="text-gray-800">${esc(item.cost_centers_summary)}</span>`
              : `<span class="text-gray-400 italic">Sin C.C.</span>`;
            const lineCcWarn = item.lines_without_cc > 0
              ? `<div class="text-[10px] text-amber-600">${item.lines_without_cc}/${item.total_lines} lín. sin C.C.</div>`
              : '';

            const badges: string[] = [];
            if (item.is_closed_period) {
              badges.push(`<span class="px-1.5 py-0.5 rounded bg-gray-200 text-gray-800 font-semibold" title="Período contable cerrado"><i class="fas fa-lock mr-0.5"></i>Cerrado</span>`);
            }
            if (item.is_dian_doc) {
              badges.push(`<span class="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 font-semibold" title="Documento electrónico DIAN">DIAN</span>`);
            }
            if (item.linked_source) {
              badges.push(`<span class="px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200" title="Origen vinculado">${esc(item.linked_source)}</span>`);
            }
            if (String(item.status || '').toLowerCase() === 'voided') {
              badges.push(`<span class="px-1.5 py-0.5 rounded bg-red-100 text-red-700">Anulado</span>`);
            } else if (String(item.status || '').toLowerCase() === 'draft') {
              badges.push(`<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">Borrador</span>`);
            }

            return `
              <tr class="hover:bg-teal-50/40">
                <td class="p-2 text-center">
                  <input type="checkbox" class="bcc-row-cb" data-id="${esc(item.id)}" style="accent-color:#0D9488;width:14px;height:14px">
                </td>
                <td class="p-2 whitespace-nowrap font-mono">${esc(item.date)}</td>
                <td class="p-2 whitespace-nowrap">
                  <div class="font-semibold text-gray-900">${esc((item.tx_type_code ? item.tx_type_code + '-' : '') + item.number)}</div>
                  <div class="text-[10px] text-gray-500">${esc(item.tx_type_name)}</div>
                </td>
                <td class="p-2 max-w-[200px]">
                  <div class="font-medium text-gray-800 truncate" title="${esc(item.third_party_name)}">${esc(item.third_party_name || '—')}</div>
                  <div class="text-[10px] text-gray-500 truncate" title="${esc(item.description)}">${esc(item.description || '')}</div>
                </td>
                <td class="p-2">${branchBadge}${lineBranchWarn}</td>
                <td class="p-2">${ccText}${lineCcWarn}</td>
                <td class="p-2"><div class="flex flex-wrap gap-1">${badges.join('')}</div></td>
              </tr>
            `;
          }).join('');

          tbody.querySelectorAll('.bcc-row-cb').forEach((cb) => {
            cb.addEventListener('change', (ev) => {
              const target = ev.target as HTMLInputElement;
              const id = target.dataset.id || '';
              if (!id) return;
              if (target.checked) selectedIds.add(id);
              else selectedIds.delete(id);
              updateSelectionUi();
            });
          });
        }
      }

      updateSelectionUi();
    } catch (err: any) {
      showToast('Error al previsualizar: ' + (err?.message || err), 'error');
      if (statusEl) statusEl.textContent = 'Error al consultar documentos.';
    } finally {
      if (btnPreview) btnPreview.disabled = false;
    }
  };

  $('#btn-bcc-preview')?.addEventListener('click', loadPreview);

  $('#bcc-select-all')?.addEventListener('change', (ev) => {
    const checked = (ev.target as HTMLInputElement).checked;
    selectedIds.clear();
    document.querySelectorAll('#bcc-table-body .bcc-row-cb').forEach((el) => {
      const cb = el as HTMLInputElement;
      cb.checked = checked;
      if (checked && cb.dataset.id) selectedIds.add(cb.dataset.id);
    });
    updateSelectionUi();
  });

  $('#btn-bcc-execute')?.addEventListener('click', async () => {
    if (selectedIds.size === 0) {
      showToast('Selecciona al menos un documento de la tabla', 'warning');
      return;
    }
    const targetBranchId = ($('#bcc-target-branch') as HTMLSelectElement)?.value || '';
    const targetCostCenterId = ($('#bcc-target-cc') as HTMLSelectElement)?.value || '';
    if (!targetBranchId && !targetCostCenterId) {
      showToast('Debes elegir una Sucursal destino y/o un Centro de Costo destino', 'warning');
      return;
    }

    const applyMode = ($('#bcc-apply-mode') as HTMLSelectElement)?.value || 'empty_or_filtered';
    const syncSourceDocs = ($('#bcc-sync-source') as HTMLInputElement)?.checked !== false;
    const overrideClosedPeriod = isSuperAdmin && Boolean(($('#bcc-override-closed') as HTMLInputElement)?.checked);
    const currentBranchId = ($('#bcc-filter-branch') as HTMLSelectElement)?.value || '';
    const currentCostCenterId = ($('#bcc-filter-cc') as HTMLSelectElement)?.value || '';

    const execBtn = $('#btn-bcc-execute') as HTMLButtonElement | null;
    if (execBtn) {
      execBtn.disabled = true;
      execBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Procesando...';
    }

    try {
      const res = await pb.send('/api/gravy/bulk-assign-branch-cc', {
        method: 'POST',
        body: {
          txIds: Array.from(selectedIds),
          targetBranchId,
          targetCostCenterId,
          applyMode,
          syncSourceDocs,
          overrideClosedPeriod,
          filterContext: {
            currentBranchId,
            currentCostCenterId,
          },
        },
      });
      showToast(res.message || 'Reasignación completada con éxito', 'success');
      await loadPreview();
    } catch (err: any) {
      showToast('Error al ejecutar ajuste: ' + (err?.data?.message || err?.message || err), 'error');
    } finally {
      if (execBtn) {
        execBtn.innerHTML = '<i class="fas fa-check-double mr-1"></i> Aplicar Reasignación';
        updateSelectionUi();
      }
    }
  });
}

// --- VITE MIGRATION GLOBALS ---
(window as any)._openBulkAssignBranchCcModal = _openBulkAssignBranchCcModal;
(window as any)._openRenumberProductsModal = _openRenumberProductsModal;
(window as any)._loadLastBackupInfo = _loadLastBackupInfo;
(window as any).renderUtilidades = renderUtilidades;
(window as any)._executeMassTxImport = _executeMassTxImport;
(window as any)._handleCreateBackup = _handleCreateBackup;
(window as any)._massTxNormHeader = _massTxNormHeader;
(window as any)._massTxParseCsv = _massTxParseCsv;
(window as any)._massTxParseExcel = _massTxParseExcel;
(window as any)._openMassTxImportModal = _openMassTxImportModal;
(window as any).BACKUP_VERSION = BACKUP_VERSION;
(window as any)._massTxImportInProgress = _massTxImportInProgress;
(window as any)._massTxDocKey = _massTxDocKey;
(window as any)._openMassAccImportModal = _openMassAccImportModal;
(window as any)._massTpBuildDraft = _massTpBuildDraft;
(window as any)._massPhUnitsImportInProgress = _massPhUnitsImportInProgress;
(window as any)._downloadMassTpTemplate = _downloadMassTpTemplate;
(window as any)._downloadMassTxTemplate = _downloadMassTxTemplate;
(window as any)._massTpImportInProgress = _massTpImportInProgress;
(window as any)._massTpImportInProgress = _massTpImportInProgress;
(window as any).BACKUP_COLLECTIONS = BACKUP_COLLECTIONS;
(window as any)._massTxNum = _massTxNum;
(window as any)._downloadMassPhUnitsTemplate = _downloadMassPhUnitsTemplate;
(window as any)._massTxPick = _massTxPick;
(window as any)._openMassTpImportModal = _openMassTpImportModal;
(window as any)._massPhUnitsNormalizeRow = _massPhUnitsNormalizeRow;
(window as any)._massAccImportInProgress = _massAccImportInProgress;
(window as any)._handleRestoreFileSelected = _handleRestoreFileSelected;
(window as any)._restoreInProgress = _restoreInProgress;
(window as any)._massAccNormalizeRow = _massAccNormalizeRow;
(window as any)._openMassPhUnitsImportModal = _openMassPhUnitsImportModal;
(window as any)._downloadMassAccTemplate = _downloadMassAccTemplate;
(window as any)._downloadMassProductsTemplate = _downloadMassProductsTemplate;
(window as any)._openMassProductsImportModal = _openMassProductsImportModal;
(window as any)._generateTemplateXlsx = _generateTemplateXlsx;
(window as any)._doRestore = _doRestore;
(window as any)._backupInProgress = _backupInProgress;
(window as any)._massTpRenderPreview = _massTpRenderPreview;
(window as any)._massTxRenderPreview = _massTxRenderPreview;
(window as any)._massTxBuildDraft = _massTxBuildDraft;
(window as any)._loadSysInfo = _loadSysInfo;
(window as any)._executeMassTpImport = _executeMassTpImport;
(window as any)._openRenumberTxModal = _openRenumberTxModal;
(window as any)._downloadMassPhBalancesTemplate = _downloadMassPhBalancesTemplate;
(window as any)._openMassPhBalancesImportModal = _openMassPhBalancesImportModal;
(window as any)._massPhBalancesImportInProgress = _massPhBalancesImportInProgress;
(window as any)._downloadMassFixedAssetsTemplate = _downloadMassFixedAssetsTemplate;
(window as any)._openMassFixedAssetsImportModal = _openMassFixedAssetsImportModal;
(window as any)._massFixedAssetsImportInProgress = _massFixedAssetsImportInProgress;

