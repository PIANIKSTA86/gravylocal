/**
 * GRAVY v2.0 — router.ts
 * Navegación SPA Multi-Tab entre módulos con preservación de estado DOM,
 * control de acceso por rol, licenciamiento y límite estricto de 8 pestañas.
 */

'use strict';

declare var $: any;
declare var $$: any;
declare var pb: any;
declare var can: any;
declare var hasModule: any;
declare var esc: any;
declare var showToast: any;
declare var renderDashboard: any;
declare var renderPlanCuentas: any;
declare var renderTerceros: any;
declare var renderTiposTx: any;
declare var renderConsultaTx: any;
declare var renderReportes: any;
declare var renderAuditoria: any;
declare var renderUsuarios: any;
declare var renderConfiguracion: any;
declare var renderUtilidades: any;
declare var renderConciliacion: any;
declare var renderNomina: any;
declare var renderFacturacionDIAN: any;
declare var renderDocumentosElectronicos: any;
declare var renderCierre: any;
declare var renderProductos: any;
declare var renderInventario: any;
declare var renderCompras: any;
declare var renderVentas: any;
declare var renderCotizaciones: any;
declare var renderPedidos: any;
declare var renderPOS: any;
declare var renderPhFacturacionPage: any;
declare var renderPhCarteraPage: any;
declare var renderPhPresupuestoPage: any;
declare var renderPhUnidadesPage: any;
declare var renderPhReservasPage: any;
declare var renderPhPqrsPage: any;
declare var renderPhVotacionesPage: any;
declare var renderPhDocumentosPage: any;
declare var renderExogena: any;
declare var renderLicencias: any;
declare var renderSuperadmin: any;
declare var renderResoluciones: any;
declare var renderImportaciones: any;
declare var renderComisiones: any;
declare var renderInmobiliarias: any;
declare var renderCRM: any;
declare var renderDespachos: any;
declare var renderRutasVisitas: any;
declare var renderMisReservasVendedor: any;
declare var renderOrdenesCompra: any;
declare var renderDevoluciones: any;
declare var renderLegalCenter: any;

const MAX_TABS = 8;

const PAGE_TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  'plan-cuentas': 'Plan de Cuentas',
  'cost-centers': 'Centros de Costo',
  'documentos-electronicos': 'Buzón RADIAN',
  'doc-soporte': 'Documento Soporte Electrónico',
  terceros: 'Terceros',
  'tipos-tx': 'Tipos de Transacción',
  'nueva-tx': 'Transacciones',
  'consulta-tx': 'Consulta de Transacciones',
  reportes: 'Reportes',
  auditoria: 'Auditoría',
  usuarios: 'Usuarios',
  configuracion: 'Configuración',
  utilidades: 'Utilidades',
  conciliacion: 'Conciliación Bancaria',
  'agenda-pagos': 'Agenda de Pagos',
  'copro-facturacion': 'Facturación PH',
  'copro-cartera': 'Cartera PH',
  'copro-presupuesto': 'Presupuesto PH',
  'copro-unidades': 'Unidades PH',
  'copro-reservas': 'Reservas PH',
  'copro-pqrs': 'PQRs PH',
  'copro-votaciones': 'Votaciones PH',
  'copro-documentos': 'Gestión Documental PH',
  nomina: 'Nómina',
  'nomina-empleados': 'Empleados',
  'nomina-contratos': 'Contratos',
  'nomina-periodos': 'Periodos',
  'nomina-novedades': 'Novedades',
  'nomina-distribucion-dotacion': 'Distribución Dotación',
  'nomina-liquidacion': 'Liquidación',
  'nomina-liquidacion-definitiva': 'Liquidación Definitiva',
  'nomina-vacaciones': 'Libro de Vacaciones',
  'nomina-asistencia': 'Control de Asistencia',
  'nomina-registro-ingreso': 'Registro de Ingreso',
  'nomina-turnos': 'Turnos',
  'nomina-electronica-p': 'Nómina Electrónica',
  'facturacion-dian': 'Validación de documentos DIAN',
  'cierre': 'Cierre Contable',
  productos: 'Productos y Servicios',
  'inventario-stock': 'Stock de Inventario',
  'inventario-lotes': 'Lotes y Vencimientos',
  'inventario-pallets': 'Embalaje',
  embalaje: 'Embalaje',
  'inventario-movimientos': 'Movimientos de Inventario',
  'inventario-kardex': 'Kardex Valorizado',
  'inventario-bodegas': 'Gestión de Bodegas',
  'inventario-consignaciones': 'Inventario en Consignación',
  'inventario-devoluciones': 'Devoluciones de Mercancías',
  inventario: 'Stock de Inventario',
  compras: 'Compras de Bienes y Servicios',
  'ordenes-compra': 'Órdenes de Compra',
  'compra-sugerida': 'Compra Sugerida',
  devoluciones: 'Devoluciones de Mercancías',
  ventas: 'Ventas y Facturación Comercial',
  cotizaciones: 'Cotizaciones Comerciales',
  pedidos: 'Pedidos de Venta',
  'mis-reservas': 'Mis Reservas de Preventa',
  'reservas-logistica': 'Reservas de Importación',
  'tienda-virtual': 'Tienda Virtual',
  pos: 'Punto de Venta POS',
  spa: 'Spa de Mascotas',
  'spa-belleza': 'Spa de Belleza Humana',
  recaudos: 'Recaudos (RC)',
  egresos: 'Egresos (CE)',
  'cuentas-bancarias': 'Cuentas Bancarias',
  exogena: 'Información Exógena DIAN',
  licencias: 'Licencias y Módulos',
  superadmin: 'Panel SuperAdministrador',
  resoluciones: 'Resoluciones y Consecutivos DIAN',
  importaciones: 'Gestión de Importaciones',
  preliquidaciones: 'Preliquidación & Viabilidad',
  comisiones: 'Comisiones a Vendedores',
  inmobiliarias: 'Gestión Inmobiliaria',
  'inmo-contratos': 'Contratos de Arrendamiento',
  'inmo-mantenimientos': 'Mantenimientos de Inmuebles',
  'inmo-expedientes': 'Expedientes Inmobiliarios',
  construccion: 'Obras y Construcción',
  'const-presupuesto': 'Presupuesto y APU',
  'const-requisiciones': 'Requisiciones de Obra',
  'const-actas': 'Actas de Avance y AIU',
  'inmo-liquidacion': 'Liquidación de Arrendamiento',
  crm: 'Seguimiento de Ventas (CRM)',
  despachos: 'Gestión de Despachos y Entregas',
  'rutas-monitoreo': 'Monitoreo Satelital en Tiempo Real',
  'rutas-control': 'Tablero de Control & Seguimiento',
  'rutas-planificador': 'Asignador & Planificador Masivo',
  'mis-rutas': 'Tablero de Control & Seguimiento',
  'rutas-gestion': 'Tablero de Control & Seguimiento',
  'rutas-vendedores': 'Tablero de Control & Seguimiento',
  niif: 'Gestión NIIF (IFRS)',
  'niif-diagnostico': 'Diagnóstico NIIF',
  'niif-politicas': 'Políticas Contables NIIF',
  'niif-mapeo': 'Mapeo y Catálogo NIIF',
  'niif-arrendamientos': 'Arrendamientos NIIF 16',
  'fixed-assets-catalogo': 'Catálogo de Activos',
  'fixed-assets-categorias': 'Categorías y Mapeo',
  'fixed-assets-depreciacion': 'Depreciación Mensual',
  'fixed-assets-inventario': 'Inventario QR',
  'niif-impuesto': 'Impuesto Diferido NIIF',
  'niif-revelaciones': 'Notas y Revelaciones NIIF',
  'niif-estados': 'Estados Financieros NIIF',
  'centro-legal': 'Centro Legal & Compliance',
};

const PAGE_ICONS: Record<string, string> = {
  dashboard: 'fa-gauge-high',
  'plan-cuentas': 'fa-sitemap',
  'cost-centers': 'fa-folder-tree',
  terceros: 'fa-users',
  'tipos-tx': 'fa-list-check',
  'consulta-tx': 'fa-magnifying-glass',
  'facturacion-dian': 'fa-file-invoice',
  'documentos-electronicos': 'fa-inbox',
  'doc-soporte': 'fa-file-signature',
  cierre: 'fa-calendar-check',
  exogena: 'fa-file-invoice-dollar',
  productos: 'fa-box-open',
  'inventario-stock': 'fa-boxes-stacked',
  'inventario-lotes': 'fa-barcode',
  'inventario-pallets': 'fa-pallet',
  embalaje: 'fa-pallet',
  'inventario-movimientos': 'fa-arrows-rotate',
  'inventario-kardex': 'fa-table-list',
  'inventario-bodegas': 'fa-warehouse',
  'inventario-consignaciones': 'fa-handshake',
  'inventario-devoluciones': 'fa-arrow-right-arrow-left',
  inventario: 'fa-warehouse',
  compras: 'fa-cart-flatbed',
  'ordenes-compra': 'fa-clipboard-list',
  'compra-sugerida': 'fa-wand-magic-sparkles',
  devoluciones: 'fa-arrow-right-arrow-left',
  crm: 'fa-funnel-dollar',
  cotizaciones: 'fa-file-invoice-dollar',
  pedidos: 'fa-cart-shopping',
  ventas: 'fa-receipt',
  pos: 'fa-cash-register',
  spa: 'fa-dog',
  'spa-belleza': 'fa-spa',
  comisiones: 'fa-percent',
  recaudos: 'fa-hand-holding-dollar',
  egresos: 'fa-money-bill-transfer',
  'cuentas-bancarias': 'fa-building-columns',
  conciliacion: 'fa-scale-balanced',
  'agenda-pagos': 'fa-calendar-day',
  'copro-facturacion': 'fa-file-invoice-dollar',
  'copro-cartera': 'fa-wallet',
  'copro-presupuesto': 'fa-sack-dollar',
  'copro-unidades': 'fa-building',
  'copro-reservas': 'fa-calendar-days',
  'copro-pqrs': 'fa-comments',
  'copro-votaciones': 'fa-check-to-slot',
  'copro-documentos': 'fa-folder-open',
  inmobiliarias: 'fa-house-chimney-window',
  'inmo-contratos': 'fa-file-signature',
  'inmo-mantenimientos': 'fa-screwdriver-wrench',
  'inmo-expedientes': 'fa-folder-open',
  construccion: 'fa-helmet-safety',
  'const-presupuesto': 'fa-calculator',
  'const-requisiciones': 'fa-boxes-packing',
  'const-actas': 'fa-file-invoice-dollar',
  'inmo-liquidacion': 'fa-file-invoice-dollar',
  importaciones: 'fa-ship',
  preliquidaciones: 'fa-calculator',
  'mis-reservas': 'fa-boxes-packing',
  'reservas-logistica': 'fa-clipboard-check',
  despachos: 'fa-truck',
  'rutas-monitoreo': 'fa-satellite-dish',
  'rutas-control': 'fa-chart-line',
  'rutas-planificador': 'fa-calendar-plus',
  'mis-rutas': 'fa-chart-line',
  'rutas-gestion': 'fa-chart-line',
  'rutas-vendedores': 'fa-chart-line',
  'nomina-empleados': 'fa-users-gear',
  'nomina-contratos': 'fa-file-contract',
  'nomina-periodos': 'fa-calendar-days',
  'nomina-novedades': 'fa-notes-medical',
  'nomina-distribucion-dotacion': 'fa-shirt',
  'nomina-liquidacion': 'fa-calculator',
  'nomina-liquidacion-definitiva': 'fa-user-slash',
  'nomina-vacaciones': 'fa-umbrella-beach',
  'nomina-asistencia': 'fa-fingerprint',
  'nomina-registro-ingreso': 'fa-tablet-screen-button',
  'nomina-turnos': 'fa-clock',
  'nomina-electronica-p': 'fa-file-invoice-dollar',
  'niif-diagnostico': 'fa-stethoscope',
  'niif-politicas': 'fa-book',
  'niif-mapeo': 'fa-sitemap',
  'niif-impuesto': 'fa-percent',
  'niif-revelaciones': 'fa-pen-to-square',
  'niif-estados': 'fa-file-invoice-dollar',
  'fixed-assets-catalogo': 'fa-list-check',
  'fixed-assets-categorias': 'fa-folder-tree',
  'fixed-assets-depreciacion': 'fa-calculator',
  'fixed-assets-inventario': 'fa-qrcode',
  reportes: 'fa-chart-pie',
  resoluciones: 'fa-file-signature',
  utilidades: 'fa-toolbox',
  superadmin: 'fa-crown',
  usuarios: 'fa-user-gear',
  auditoria: 'fa-clipboard-list',
  configuracion: 'fa-sliders',
  licencias: 'fa-key',
  'centro-legal': 'fa-scale-balanced',
};

const MODULE_LICENSE: Record<string, string> = {
  'consulta-tx': 'contabilidad',
  'nueva-tx': 'contabilidad',
  'cierre': 'contabilidad',
  'facturacion-dian': 'contabilidad',
  'exogena': 'contabilidad',
  'documentos-electronicos': 'contabilidad',
  'doc-soporte': 'contabilidad',
  'ventas': 'comercial',
  'cotizaciones': 'comercial',
  'pedidos': 'comercial',
  'mis-reservas': 'comercial',
  'reservas-logistica': 'importaciones',
  'tienda-virtual': 'tienda-virtual',
  'compras': 'inventarios',
  'productos': 'inventarios',
  'inventario': 'inventarios',
  'inventario-stock': 'inventarios',
  'inventario-lotes': 'inventarios',
  'inventario-pallets': 'logistica',
  'embalaje': 'logistica',
  'inventario-movimientos': 'inventarios',
  'inventario-kardex': 'inventarios',
  'inventario-bodegas': 'inventarios',
  'inventario-consignaciones': 'inventarios',
  'inventario-devoluciones': 'inventarios',
  'devoluciones': 'inventarios',
  'compra-sugerida': 'inventarios',
  'ordenes-compra': 'inventarios',
  'pos': 'comercial',
  'comisiones': 'comercial',
  'spa': 'spa',
  'spa-belleza': 'spa-belleza',
  'recaudos': 'tesoreria',
  'egresos': 'tesoreria',
  'cuentas-bancarias': 'tesoreria',
  'agenda-pagos': 'tesoreria',
  'conciliacion': 'conciliacion',
  'nomina': 'nomina',
  'nomina-empleados': 'nomina',
  'nomina-contratos': 'nomina',
  'nomina-periodos': 'nomina',
  'nomina-novedades': 'nomina',
  'nomina-distribucion-dotacion': 'nomina',
  'nomina-liquidacion': 'nomina',
  'nomina-liquidacion-definitiva': 'nomina',
  'nomina-vacaciones': 'nomina',
  'nomina-asistencia': 'nomina',
  'nomina-registro-ingreso': 'nomina',
  'nomina-turnos': 'nomina',
  'nomina-electronica-p': 'nomina',
  'copro-facturacion': 'copropiedades',
  'copro-cartera': 'copropiedades',
  'copro-presupuesto': 'copropiedades',
  'copro-unidades': 'copropiedades',
  'copro-reservas': 'copropiedades',
  'copro-pqrs': 'copropiedades',
  'copro-votaciones': 'copropiedades',
  'copro-documentos': 'copropiedades',
  'importaciones': 'importaciones',
  'preliquidaciones': 'importaciones',
  'inmobiliarias': 'inmobiliarias',
  'inmo-contratos': 'inmobiliarias',
  'inmo-mantenimientos': 'inmobiliarias',
  'inmo-expedientes': 'inmobiliarias',
  'inmo-liquidacion': 'inmobiliarias',
  'construccion': 'construccion',
  'const-presupuesto': 'construccion',
  'const-requisiciones': 'construccion',
  'const-actas': 'construccion',
  'crm': 'crm',
  'despachos': 'logistica',
  'rutas-monitoreo': 'logistica',
  'rutas-control': 'logistica',
  'rutas-planificador': 'logistica',
  'mis-rutas': 'logistica',
  'rutas-gestion': 'logistica',
  'rutas-vendedores': 'logistica',
  'niif': 'niif',
  'niif-diagnostico': 'niif',
  'niif-politicas': 'niif',
  'niif-mapeo': 'niif',
  'niif-arrendamientos': 'niif',
  'fixed-assets-catalogo': 'activos_fijos',
  'fixed-assets-categorias': 'activos_fijos',
  'fixed-assets-depreciacion': 'activos_fijos',
  'fixed-assets-inventario': 'activos_fijos',
  'niif-impuesto': 'niif',
  'niif-revelaciones': 'niif',
  'niif-estados': 'niif',
};

const MODULE_LABELS: Record<string, string> = {
  contabilidad: 'Contabilidad',
  comercial: 'Comercial (Ventas, Compras, POS, Inventario)',
  nomina: 'Nómina',
  copropiedades: 'Copropiedades',
  inmobiliarias: 'Gestión Inmobiliaria',
  construccion: 'Construcción y Obras',
  importaciones: 'Importaciones',
  logistica: 'Logística',
  inventarios: 'Inventarios y Catálogo',
  tesoreria: 'Tesorería y Bancos',
  'tienda-virtual': 'Tienda Virtual',
  spa: 'Spa Mascotas (Veterinaria y Peluquería Canina)',
  'spa-belleza': 'Spa Belleza Humana (Estética y Peluquería)',
  conciliacion: 'Conciliación Bancaria',
  niif: 'NIIF (Normas Internacionales)',
  activos_fijos: 'Activos Fijos',
  crm: 'CRM (Ventas)',
  full: 'Full',
};

const _loadedLazyModules = new Set<string>();
const LAZY_MODULE_LOADERS: Record<string, () => Promise<any>> = {
  reportes: () => import('./modules/reportes.ts'),
  conciliacion: () => import('./modules/conciliacion.ts'),
  nomina: () => import('./modules/nomina.ts'),
  'nomina-empleados': () => import('./modules/nomina.ts'),
  'nomina-contratos': () => import('./modules/nomina.ts'),
  'nomina-periodos': () => import('./modules/nomina.ts'),
  'nomina-novedades': () => import('./modules/nomina.ts'),
  'nomina-distribucion-dotacion': () => import('./modules/nomina.ts'),
  'nomina-liquidacion': () => import('./modules/nomina.ts'),
  'nomina-liquidacion-definitiva': () => import('./modules/nomina.ts'),
  'nomina-vacaciones': () => import('./modules/nomina.ts'),
  'nomina-asistencia': () => import('./modules/asistencia.ts'),
  'nomina-registro-ingreso': () => import('./modules/asistencia.ts'),
  'nomina-turnos': () => import('./modules/asistencia.ts'),
  'nomina-electronica-p': () => import('./modules/nomina.ts'),
  'documentos-electronicos': () => import('./modules/documentos-electronicos.ts'),
  utilidades: () => import('./modules/utilidades.ts'),
  'inventario-stock': () => import('./modules/inventario.ts'),
  'inventario-lotes': () => import('./modules/inventario.ts'),
  'inventario-pallets': () => import('./modules/inventario.ts'),
  embalaje: () => import('./modules/inventario.ts'),
  'inventario-movimientos': () => import('./modules/inventario.ts'),
  'inventario-kardex': () => import('./modules/inventario.ts'),
  'inventario-bodegas': () => import('./modules/inventario.ts'),
  'inventario-consignaciones': () => import('./modules/inventario.ts'),
  'inventario-devoluciones': () => Promise.all([import('./modules/inventario.ts'), import('./modules/devoluciones.ts')]),
  'mis-reservas': () => import('./modules/reservas-logistica.ts'),
  'reservas-logistica': () => import('./modules/reservas-logistica.ts'),
  pos: () => import('./modules/pos.ts'),
  spa: () => import('./modules/spa.ts'),
  'spa-belleza': () => import('./modules/spa-belleza.ts'),
  'copro-facturacion': () => import('./modules/copropiedades.ts'),
  'copro-cartera': () => import('./modules/copropiedades.ts'),
  'copro-presupuesto': () => import('./modules/copropiedades.ts'),
  'copro-unidades': () => import('./modules/copropiedades.ts'),
  'copro-reservas': () => import('./modules/copropiedades.ts'),
  'copro-pqrs': () => import('./modules/copropiedades.ts'),
  'copro-votaciones': () => import('./modules/copropiedades.ts'),
  'copro-documentos': () => import('./modules/copropiedades.ts'),
  recaudos: () => import('./modules/tesoreria.ts'),
  egresos: () => import('./modules/tesoreria.ts'),
  'cuentas-bancarias': () => import('./modules/tesoreria.ts'),
  'agenda-pagos': () => import('./modules/agenda-pagos.ts'),
  exogena: () => import('./modules/exogena.ts'),
  importaciones: () => import('./modules/importaciones.ts'),
  preliquidaciones: () => import('./modules/preliquidaciones.ts'),
  comisiones: () => import('./modules/comisiones.ts'),
  inmobiliarias: () => import('./modules/inmobiliarias.ts'),
  'inmo-contratos': () => import('./modules/inmobiliarias.ts'),
  'inmo-mantenimientos': () => import('./modules/inmobiliarias.ts'),
  'inmo-expedientes': () => import('./modules/inmobiliarias.ts'),
  'inmo-liquidacion': () => import('./modules/inmobiliarias.ts'),
  construccion: () => import('./modules/construccion.ts'),
  'const-presupuesto': () => import('./modules/construccion.ts'),
  'const-licitaciones': () => import('./modules/construccion.ts'),
  'const-actas': () => import('./modules/construccion.ts'),
  'const-subcontratos': () => import('./modules/construccion.ts'),
  'const-requisiciones': () => import('./modules/construccion.ts'),
  crm: () => import('./modules/crm.ts'),
  'rutas-visitas': () => import('./modules/rutas-visitas.ts'),
  'rutas-monitoreo': () => import('./modules/rutas-visitas.ts'),
  'rutas-control': () => import('./modules/rutas-visitas.ts'),
  'rutas-planificador': () => import('./modules/rutas-visitas.ts'),
  'mis-rutas': () => import('./modules/rutas-visitas.ts'),
  'rutas-gestion': () => import('./modules/rutas-visitas.ts'),
  'rutas-vendedores': () => import('./modules/rutas-visitas.ts'),
  niif: () => import('./modules/niif.ts'),
  'niif-diagnostico': () => import('./modules/niif.ts'),
  'niif-politicas': () => import('./modules/niif.ts'),
  'niif-mapeo': () => import('./modules/niif.ts'),
  'niif-arrendamientos': () => import('./modules/niif.ts'),
  'niif-impuesto': () => import('./modules/niif.ts'),
  'niif-revelaciones': () => import('./modules/niif.ts'),
  'niif-estados': () => import('./modules/niif.ts'),
  'fixed-assets-catalogo': () => import('./modules/niif.ts'),
  'fixed-assets-categorias': () => import('./modules/niif.ts'),
  'fixed-assets-depreciacion': () => import('./modules/niif.ts'),
  'fixed-assets-inventario': () => import('./modules/niif.ts'),
  'legal-center': () => import('./modules/legal-center.ts'),
  'centro-legal': () => import('./modules/legal-center.ts'),
};

const PAGE_RENDERERS: Record<string, (container: HTMLElement) => void> = {
  dashboard: (c) => typeof renderDashboard === 'function' && renderDashboard(c),
  'plan-cuentas': (c) => typeof renderPlanCuentas === 'function' && renderPlanCuentas(c),
  'cost-centers': (c) => typeof (window as any).renderCostCenters === 'function' && (window as any).renderCostCenters(c),
  terceros: (c) => typeof renderTerceros === 'function' && renderTerceros(c),
  'tipos-tx': (c) => typeof renderTiposTx === 'function' && renderTiposTx(c),
  'nueva-tx': (c) => typeof (window as any).openNuevaTxModal === 'function' && (window as any).openNuevaTxModal(c),
  'consulta-tx': (c) => typeof renderConsultaTx === 'function' && renderConsultaTx(c),
  reportes: (c) => typeof renderReportes === 'function' && renderReportes(c),
  auditoria: (c) => typeof renderAuditoria === 'function' && renderAuditoria(c),
  usuarios: (c) => typeof renderUsuarios === 'function' && renderUsuarios(c),
  configuracion: (c) => typeof renderConfiguracion === 'function' && renderConfiguracion(c),
  utilidades: (c) => typeof renderUtilidades === 'function' && renderUtilidades(c),
  conciliacion: (c) => typeof renderConciliacion === 'function' && renderConciliacion(c),
  nomina: (c) => typeof renderNomina === 'function' && renderNomina(c),
  'nomina-empleados': (c) => typeof (window as any).renderNominaEmpleados === 'function' && (window as any).renderNominaEmpleados(c),
  'nomina-contratos': (c) => typeof (window as any).renderNominaContratos === 'function' && (window as any).renderNominaContratos(c),
  'nomina-periodos': (c) => typeof (window as any).renderNominaPeriodosPage === 'function' && (window as any).renderNominaPeriodosPage(c),
  'nomina-novedades': (c) => typeof (window as any).renderNominaNovedadesPage === 'function' && (window as any).renderNominaNovedadesPage(c),
  'nomina-distribucion-dotacion': (c) => typeof (window as any).renderNominaDistribucionDotacionPage === 'function' && (window as any).renderNominaDistribucionDotacionPage(c),
  'nomina-liquidacion': (c) => typeof (window as any).renderNominaLiquidacionPage === 'function' && (window as any).renderNominaLiquidacionPage(c),
  'nomina-liquidacion-definitiva': (c) => typeof (window as any).renderNominaLiquidacionDefinitivaPage === 'function' && (window as any).renderNominaLiquidacionDefinitivaPage(c),
  'nomina-vacaciones': (c) => typeof (window as any).renderNominaVacacionesPage === 'function' && (window as any).renderNominaVacacionesPage(c),
  'nomina-asistencia': (c) => typeof (window as any).renderNominaAsistenciaPage === 'function' && (window as any).renderNominaAsistenciaPage(c),
  'nomina-registro-ingreso': (c) => typeof (window as any).renderNominaRegistroIngresoPage === 'function' && (window as any).renderNominaRegistroIngresoPage(c),
  'nomina-turnos': (c) => typeof (window as any).renderNominaTurnosPage === 'function' && (window as any).renderNominaTurnosPage(c),
  'nomina-electronica-p': (c) => typeof (window as any).renderNominaElectronicaPage === 'function' && (window as any).renderNominaElectronicaPage(c),
  'facturacion-dian': (c) => typeof renderFacturacionDIAN === 'function' && renderFacturacionDIAN(c),
  'documentos-electronicos': (c) => typeof renderDocumentosElectronicos === 'function' && renderDocumentosElectronicos(c),
  'doc-soporte': (c) => typeof (window as any).renderDocSoporte === 'function' && (window as any).renderDocSoporte(c),
  'cierre': (c) => typeof renderCierre === 'function' && renderCierre(c),
  productos: (c) => typeof renderProductos === 'function' && renderProductos(c),
  'inventario-stock': (c) => typeof (window as any).renderInventarioSection === 'function' ? (window as any).renderInventarioSection(c, 'stock') : (typeof renderInventario === 'function' && renderInventario(c, 'stock')),
  'inventario-lotes': (c) => typeof (window as any).renderInventarioSection === 'function' ? (window as any).renderInventarioSection(c, 'lotes') : (typeof renderInventario === 'function' && renderInventario(c, 'lotes')),
  'inventario-pallets': (c) => typeof (window as any).renderInventarioSection === 'function' ? (window as any).renderInventarioSection(c, 'pallets') : (typeof renderInventario === 'function' && renderInventario(c, 'pallets')),
  embalaje: (c) => typeof (window as any).renderInventarioSection === 'function' ? (window as any).renderInventarioSection(c, 'pallets') : (typeof renderInventario === 'function' && renderInventario(c, 'pallets')),
  'inventario-movimientos': (c) => typeof (window as any).renderInventarioSection === 'function' ? (window as any).renderInventarioSection(c, 'movimientos') : (typeof renderInventario === 'function' && renderInventario(c, 'movimientos')),
  'inventario-kardex': (c) => typeof (window as any).renderInventarioSection === 'function' ? (window as any).renderInventarioSection(c, 'kardex') : (typeof renderInventario === 'function' && renderInventario(c, 'kardex')),
  'inventario-bodegas': (c) => typeof (window as any).renderInventarioSection === 'function' ? (window as any).renderInventarioSection(c, 'bodegas') : (typeof renderInventario === 'function' && renderInventario(c, 'bodegas')),
  'inventario-consignaciones': (c) => typeof (window as any).renderInventarioSection === 'function' ? (window as any).renderInventarioSection(c, 'consignaciones') : (typeof renderInventario === 'function' && renderInventario(c, 'consignaciones')),
  'inventario-devoluciones': (c) => typeof (window as any).renderInventarioSection === 'function' ? (window as any).renderInventarioSection(c, 'devoluciones') : (typeof (window as any).renderDevoluciones === 'function' && (window as any).renderDevoluciones(c)),
  inventario: () => navigate('inventario-stock'),
  compras: (c) => typeof renderCompras === 'function' && renderCompras(c),
  'ordenes-compra': (c) => typeof (window as any).renderOrdenesCompra === 'function' ? (window as any).renderOrdenesCompra(c) : (typeof renderOrdenesCompra === 'function' && renderOrdenesCompra(c)),
  'compra-sugerida': (c) => typeof (window as any).renderCompraSugerida === 'function' && (window as any).renderCompraSugerida(c),
  devoluciones: () => navigate('inventario-devoluciones'),
  ventas: (c) => typeof renderVentas === 'function' && renderVentas(c),
  cotizaciones: (c) => typeof (window as any).renderCotizaciones === 'function' ? (window as any).renderCotizaciones(c) : (typeof renderCotizaciones === 'function' && renderCotizaciones(c)),
  pedidos: (c) => typeof renderPedidos === 'function' && renderPedidos(c),
  'mis-reservas': (c) => typeof renderMisReservasVendedor === 'function' ? renderMisReservasVendedor(c) : (typeof (window as any).renderReservasImportacion === 'function' && (window as any).renderReservasImportacion(c)),
  'reservas-logistica': (c) => typeof (window as any).renderReservasImportacion === 'function' && (window as any).renderReservasImportacion(c),
  'tienda-virtual': () => { },
  pos: (c) => typeof renderPOS === 'function' && renderPOS(c),
  spa: (c) => typeof (window as any).renderSpa === 'function' && (window as any).renderSpa(c),
  'spa-belleza': (c) => typeof (window as any).renderSpaBelleza === 'function' && (window as any).renderSpaBelleza(c),
  copropiedades: () => navigate('copro-facturacion'),
  'copro-facturacion': (c) => typeof renderPhFacturacionPage === 'function' && renderPhFacturacionPage(c),
  'copro-cartera': (c) => typeof renderPhCarteraPage === 'function' && renderPhCarteraPage(c),
  'copro-presupuesto': (c) => typeof renderPhPresupuestoPage === 'function' && renderPhPresupuestoPage(c),
  'copro-unidades': (c) => typeof renderPhUnidadesPage === 'function' && renderPhUnidadesPage(c),
  'copro-reservas': (c) => typeof renderPhReservasPage === 'function' && renderPhReservasPage(c),
  'copro-pqrs': (c) => typeof renderPhPqrsPage === 'function' && renderPhPqrsPage(c),
  'copro-votaciones': (c) => typeof renderPhVotacionesPage === 'function' && renderPhVotacionesPage(c),
  'copro-documentos': (c) => typeof renderPhDocumentosPage === 'function' && renderPhDocumentosPage(c),
  recaudos: (c) => typeof (window as any).showRecaudosScreen === 'function' && (window as any).showRecaudosScreen(c),
  egresos: (c) => typeof (window as any).showEgresosScreen === 'function' && (window as any).showEgresosScreen(c),
  'cuentas-bancarias': (c) => typeof (window as any).showBankAccountsScreen === 'function' && (window as any).showBankAccountsScreen(c),
  'agenda-pagos': (c) => typeof (window as any).renderAgendaPagos === 'function' && (window as any).renderAgendaPagos(c),
  exogena: (c) => typeof renderExogena === 'function' && renderExogena(c),
  licencias: (c) => typeof renderLicencias === 'function' && renderLicencias(c),
  superadmin: (c) => typeof renderSuperadmin === 'function' && renderSuperadmin(c),
  resoluciones: (c) => typeof renderResoluciones === 'function' && renderResoluciones(c),
  importaciones: (c) => typeof renderImportaciones === 'function' && renderImportaciones(c),
  preliquidaciones: (c) => typeof (window as any).renderPreliquidaciones === 'function' && (window as any).renderPreliquidaciones(c),
  comisiones: (c) => typeof renderComisiones === 'function' && renderComisiones(c),
  inmobiliarias: (c) => typeof renderInmobiliarias === 'function' && renderInmobiliarias(c),
  construccion: (c) => typeof (window as any).renderConstruccion === 'function' && (window as any).renderConstruccion(c),
  'const-presupuesto': (c) => typeof (window as any).renderConstPresupuestoPage === 'function' && (window as any).renderConstPresupuestoPage(c),
  'const-requisiciones': (c) => typeof (window as any).renderConstRequisicionesPage === 'function' && (window as any).renderConstRequisicionesPage(c),
  'const-actas': (c) => typeof (window as any).renderConstActasPage === 'function' && (window as any).renderConstActasPage(c),
  'inmo-contratos': (c) => typeof (window as any).renderInmoContratosPage === 'function' && (window as any).renderInmoContratosPage(c),
  'inmo-mantenimientos': (c) => typeof (window as any).renderInmoMantenimientosPage === 'function' && (window as any).renderInmoMantenimientosPage(c),
  'inmo-expedientes': (c) => typeof (window as any).renderInmoExpedientesPage === 'function' && (window as any).renderInmoExpedientesPage(c),
  'inmo-liquidacion': (c) => typeof (window as any).renderInmoLiquidacionPage === 'function' && (window as any).renderInmoLiquidacionPage(c),
  crm: (c) => typeof renderCRM === 'function' && renderCRM(c),
  despachos: (c) => typeof renderDespachos === 'function' && renderDespachos(c),
  'rutas-monitoreo': (c) => typeof (window as any).renderRutasMonitoreo === 'function' ? (window as any).renderRutasMonitoreo(c) : null,
  'rutas-control': (c) => typeof (window as any).renderRutasControl === 'function' ? (window as any).renderRutasControl(c) : (typeof (window as any).renderControlRutasAdmin === 'function' && (window as any).renderControlRutasAdmin(c)),
  'rutas-planificador': (c) => typeof (window as any).renderRutasPlanificador === 'function' ? (window as any).renderRutasPlanificador(c) : null,
  'mis-rutas': (c) => typeof (window as any).renderRutasControl === 'function' ? (window as any).renderRutasControl(c) : (typeof (window as any).renderControlRutasAdmin === 'function' && (window as any).renderControlRutasAdmin(c)),
  'rutas-gestion': (c) => typeof (window as any).renderRutasControl === 'function' ? (window as any).renderRutasControl(c) : (typeof (window as any).renderControlRutasAdmin === 'function' && (window as any).renderControlRutasAdmin(c)),
  'rutas-vendedores': (c) => typeof (window as any).renderRutasControl === 'function' ? (window as any).renderRutasControl(c) : (typeof (window as any).renderControlRutasAdmin === 'function' && (window as any).renderControlRutasAdmin(c)),
  niif: () => navigate('niif-diagnostico'),
  'niif-diagnostico': (c) => typeof (window as any).renderNIIF === 'function' && (window as any).renderNIIF(c, 'diagnostico'),
  'niif-politicas': (c) => typeof (window as any).renderNIIF === 'function' && (window as any).renderNIIF(c, 'politicas'),
  'niif-mapeo': (c) => typeof (window as any).renderNIIF === 'function' && (window as any).renderNIIF(c, 'mapeo'),
  'niif-arrendamientos': (c) => typeof (window as any).renderNIIF === 'function' && (window as any).renderNIIF(c, 'arrendamientos'),
  'fixed-assets-catalogo': (c) => typeof (window as any).renderTabActivosSidebar === 'function' && (window as any).renderTabActivosSidebar(c, 'catalogo'),
  'fixed-assets-categorias': (c) => typeof (window as any).renderTabActivosSidebar === 'function' && (window as any).renderTabActivosSidebar(c, 'categorias'),
  'fixed-assets-depreciacion': (c) => typeof (window as any).renderTabActivosSidebar === 'function' && (window as any).renderTabActivosSidebar(c, 'depreciacion'),
  'fixed-assets-inventario': (c) => typeof (window as any).renderTabActivosSidebar === 'function' && (window as any).renderTabActivosSidebar(c, 'inventario'),
  'niif-impuesto': (c) => typeof (window as any).renderNIIF === 'function' && (window as any).renderNIIF(c, 'impuesto'),
  'niif-revelaciones': (c) => typeof (window as any).renderNIIF === 'function' && (window as any).renderNIIF(c, 'revelaciones'),
  'niif-estados': (c) => typeof (window as any).renderNIIF === 'function' && (window as any).renderNIIF(c, 'estados'),
  'centro-legal': (c) => typeof renderLegalCenter === 'function' && renderLegalCenter(c),
};

interface TabItem {
  page: string;
  title: string;
  icon: string;
  pane: HTMLElement;
}

let openTabs: TabItem[] = [];
let currentPage: string = 'dashboard';

/** Guarda la lista de pestañas abiertas y la pestaña activa en sessionStorage */
function saveTabsState(): void {
  if (typeof sessionStorage === 'undefined') return;
  try {
    const serialized = openTabs.map(t => ({
      page: t.page,
      title: t.title,
      icon: t.icon,
    }));
    sessionStorage.setItem('gravy_open_tabs', JSON.stringify(serialized));
    sessionStorage.setItem('gravy_current_page', currentPage);
  } catch (e) {
    console.warn('[Router] Error guardando estado de pestañas:', e);
  }
}

/** Restaura el estado de las pestañas previas al recargar la página */
function restoreTabsState(): boolean {
  if (typeof sessionStorage === 'undefined') return false;
  try {
    const rawTabs = sessionStorage.getItem('gravy_open_tabs');
    const savedPage = sessionStorage.getItem('gravy_current_page');
    if (!rawTabs) return false;

    const list: Array<{ page: string; title?: string; icon?: string }> = JSON.parse(rawTabs);
    if (!Array.isArray(list) || list.length === 0) return false;

    openTabs = [];
    const pageContent = $('#page-content');
    if (pageContent) pageContent.innerHTML = '';

    list.forEach(item => {
      if (!item.page) return;
      if (item.page.startsWith('doc-')) {
        const docRaw = sessionStorage.getItem(`gravy_doc_tab_${item.page}`);
        if (docRaw) {
          try {
            const docData = JSON.parse(docRaw);
            openDocumentTab(docData.pageKey, docData.title, docData.icon, docData.formHtml, docData.footerHtml);
            return;
          } catch (_) { }
        }
      }
      if (PAGE_RENDERERS[item.page]) {
        navigate(item.page);
      }
    });

    const targetPage = savedPage && openTabs.some(t => t.page === savedPage) ? savedPage : (openTabs[0]?.page || 'dashboard');
    navigate(targetPage);
    return openTabs.length > 0;
  } catch (e) {
    console.warn('[Router] Error restaurando estado de pestañas:', e);
    return false;
  }
}

/** Limpia la memoria de pestañas en DOM, memoria y sessionStorage al cerrar sesión o cambiar de empresa */
function clearTabsState(): void {
  openTabs = [];
  currentPage = 'dashboard';
  (window as any).currentPage = 'dashboard';
  const pageContent = $('#page-content');
  if (pageContent) pageContent.innerHTML = '';
  if (typeof renderTabBar === 'function') renderTabBar();

  if (typeof sessionStorage === 'undefined') return;
  try {
    sessionStorage.removeItem('gravy_open_tabs');
    sessionStorage.removeItem('gravy_current_page');
    Object.keys(sessionStorage).forEach(k => {
      if (k.startsWith('gravy_doc_tab_')) sessionStorage.removeItem(k);
    });
  } catch (_) { }
}

/** Renderiza la pantalla de módulo bloqueado por licencia */
function showLockedModulePage(page: string, requiredModule: string, container?: HTMLElement): void {
  const content = container || $('#page-content');
  if (!content) return;

  const moduleLabel = (MODULE_LABELS as any)[requiredModule] || requiredModule;
  const pageTitle = (PAGE_TITLES as any)[page] || page;
  const isAdmin = pb?.currentUser?.role === 'admin';

  content.innerHTML = `
    <div class="flex flex-col items-center justify-center anim-fade" style="min-height:60vh;gap:20px;text-align:center;padding:40px 20px">
      <div style="
        width:88px;height:88px;border-radius:28px;
        background:linear-gradient(135deg,rgba(127,124,255,.15),rgba(100,225,255,.10));
        border:1.5px solid rgba(127,124,255,.25);
        display:flex;align-items:center;justify-content:center;
        box-shadow:0 0 40px rgba(127,124,255,.15);
        animation:fadeIn .5s ease">
        <i class="fas fa-lock" style="font-size:34px;color:#7C3AED"></i>
      </div>
      <div style="max-width:440px">
        <h2 style="font-size:22px;font-weight:800;color:#0B1635;margin-bottom:10px">
          Módulo no disponible
        </h2>
        <p style="font-size:14px;color:#61708F;line-height:1.7;margin-bottom:6px">
          <strong style="color:#374151">${esc(pageTitle)}</strong> requiere el módulo
          <span style="
            display:inline-block;padding:2px 12px;border-radius:20px;
            background:#EDE9FE;color:#7C3AED;font-weight:700;font-size:12px;
            margin:0 4px">${esc(moduleLabel)}</span>
          que no está habilitado en tu licencia actual.
        </p>
        <p style="font-size:13px;color:#9CA3AF;line-height:1.6">
          Contacta a tu proveedor GRAVY para activar este módulo.
        </p>
      </div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:8px">
        <button class="btn btn-outline" onclick="navigate('dashboard')">
          <i class="fas fa-house"></i> Ir al Dashboard
        </button>
        ${isAdmin ? `
        <button class="btn btn-secondary" onclick="navigate('licencias')">
          <i class="fas fa-key"></i> Ver Licencias
        </button>` : ''}
      </div>
    </div>`;
}

/** Renderiza y actualiza la barra visual de pestañas superior */
function renderTabBar(): void {
  const listContainer = $('#gravy-tabs-list');
  const counterEl = $('#gravy-tabs-counter');

  if (!listContainer) return;

  if (counterEl) {
    counterEl.textContent = `${openTabs.length} / ${MAX_TABS} Tabs`;
    counterEl.classList.toggle('limit-reached', openTabs.length >= MAX_TABS);
  }

  listContainer.innerHTML = openTabs.map(tab => {
    const isActive = tab.page === currentPage;
    const isDashboard = tab.page === 'dashboard';
    return `
      <div class="gravy-tab-pill ${isActive ? 'active' : ''}" onclick="navigate('${tab.page}')" title="${esc(tab.title)}">
        <i class="fas ${tab.icon} text-xs"></i>
        <span>${esc(tab.title)}</span>
        ${!isDashboard ? `
          <span class="gravy-tab-close" onclick="closeTab('${tab.page}', event)" title="Cerrar pestaña">
            <i class="fas fa-times"></i>
          </span>` : ''}
      </div>
    `;
  }).join('');
}

/** Cierra una pestaña abierta liberando su contenedor DOM */
function closeTab(page: string, event?: Event): void {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }

  if (page === 'dashboard') return; // El dashboard no se cierra

  const tabIndex = openTabs.findIndex(t => t.page === page);
  if (tabIndex === -1) return;

  const tabToClose = openTabs[tabIndex];
  if (tabToClose.pane && tabToClose.pane.parentNode) {
    tabToClose.pane.parentNode.removeChild(tabToClose.pane);
  }

  openTabs.splice(tabIndex, 1);

  if (page === 'rutas-monitoreo') {
    if (typeof (window as any)._activeRutasLiveMapCleanup === 'function') {
      try { (window as any)._activeRutasLiveMapCleanup(); } catch (_) { }
      (window as any)._activeRutasLiveMapCleanup = null;
    }
  }

  if (page.startsWith('doc-')) {
    delete PAGE_RENDERERS[page];
    delete PAGE_TITLES[page];
    delete PAGE_ICONS[page];
    if (typeof sessionStorage !== 'undefined') {
      try { sessionStorage.removeItem(`gravy_doc_tab_${page}`); } catch (_) { }
    }
  }

  saveTabsState();

  if (currentPage === page) {
    const nextTab = openTabs[Math.max(0, tabIndex - 1)] || openTabs[0];
    if (nextTab) {
      navigate(nextTab.page);
    } else {
      navigate('dashboard');
    }
  } else {
    renderTabBar();
  }
}

/** Alterna la visibilidad del menú desplegable de opciones de pestañas */
function toggleTabsOptionsMenu(event?: Event): void {
  if (event) event.stopPropagation();
  const menu = document.getElementById('gravy-tabs-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

/** Oculta el menú desplegable de opciones de pestañas */
function hideTabsOptionsMenu(): void {
  const menu = document.getElementById('gravy-tabs-menu');
  if (menu) {
    menu.classList.add('hidden');
  }
}

// Escuchador global para cerrar el menú desplegable si se hace clic fuera
if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const menuBtn = document.getElementById('gravy-tabs-menu-btn');
    const menu = document.getElementById('gravy-tabs-menu');
    if (menu && !menu.classList.contains('hidden')) {
      const target = e.target as Node;
      if (menuBtn && !menuBtn.contains(target) && !menu.contains(target)) {
        menu.classList.add('hidden');
      }
    }
  });
}

/** Cierra todas las pestañas excepto la especificada (por defecto la activa) */
function closeOtherTabs(page?: string): void {
  const targetPage = typeof page === 'string' && page ? page : (currentPage || (window as any).currentPage || 'dashboard');
  const tabsToKeep = openTabs.filter(t => t.page === targetPage || t.page === 'dashboard');
  const tabsToRemove = openTabs.filter(t => t.page !== targetPage && t.page !== 'dashboard');

  tabsToRemove.forEach(tab => {
    if (tab.pane && tab.pane.parentNode) {
      tab.pane.parentNode.removeChild(tab.pane);
    }
    if (tab.page.startsWith('doc-')) {
      delete PAGE_RENDERERS[tab.page];
      delete PAGE_TITLES[tab.page];
      delete PAGE_ICONS[tab.page];
    }
  });

  openTabs = tabsToKeep;
  navigate(targetPage);
  hideTabsOptionsMenu();
}

/** Cierra todas las pestañas volviendo al Dashboard */
function closeAllTabs(): void {
  const tabsToKeep = openTabs.filter(t => t.page === 'dashboard');
  const tabsToRemove = openTabs.filter(t => t.page !== 'dashboard');

  tabsToRemove.forEach(tab => {
    if (tab.pane && tab.pane.parentNode) {
      tab.pane.parentNode.removeChild(tab.pane);
    }
    if (tab.page.startsWith('doc-')) {
      delete PAGE_RENDERERS[tab.page];
      delete PAGE_TITLES[tab.page];
      delete PAGE_ICONS[tab.page];
    }
  });

  openTabs = tabsToKeep;
  navigate('dashboard');
  hideTabsOptionsMenu();
}

/**
 * Función Principal de Navegación SPA por Pestañas
 */
function navigate(page: string, forceReload: boolean = false): void {
  // Manejo especial de redirección a tienda virtual externa
  if (page === 'tienda-virtual') {
    window.open('/store.html', '_blank');
    return;
  }

  // Alias y redirecciones
  if (page === 'importacion') page = 'importaciones';
  if (page === 'reserva-importacion' || page === 'reservas-importacion') page = 'reservas-logistica';
  if (page === 'nueva-tx') page = 'consulta-tx';
  if (page === 'copropiedades') page = 'copro-facturacion';
  if (page === 'niif') page = 'niif-diagnostico';
  if (page === 'inventario') page = 'inventario-stock';
  if (page === 'embalaje') page = 'inventario-pallets';
  if (page === 'mis-rutas' || page === 'rutas-vendedores' || page === 'rutas-gestion') page = 'rutas-control';

  if (!PAGE_RENDERERS[page]) { page = 'dashboard'; }

  // Control global de clase POS y sucursales
  document.body.classList.remove('pos-active-page');
  const selector = document.getElementById('global-branch-selector') as HTMLSelectElement;
  if (selector && page !== 'pos') {
    selector.disabled = false;
  }

  // Verificar licencias de módulo
  const requiredModule = (MODULE_LICENSE as any)[page];
  if (requiredModule && typeof hasModule === 'function' && !hasModule(requiredModule)) {
    currentPage = page;
    (window as any).currentPage = page;
    $('#page-title').textContent = (PAGE_TITLES as any)[page] ?? page;
    showLockedModulePage(page, requiredModule);
    return;
  }

  // Verificar permisos por rol
  if (page === 'usuarios' && typeof can === 'function' && !can('canManageUsers')) {
    if (typeof showToast === 'function') showToast('No tienes permiso para acceder a esta sección', 'error');
    return;
  }
  if (page === 'auditoria' && typeof can === 'function' && !can('canViewAudit')) {
    if (typeof showToast === 'function') showToast('No tienes permiso para acceder a esta sección', 'error');
    return;
  }

  // Verificar si la pestaña ya existe y si su contenedor pane sigue adjunto al DOM
  let tab = openTabs.find(t => t.page === page);

  if (!tab || !tab.pane || !tab.pane.parentNode) {
    // Verificar límite de 8 pestañas abiertas (solo si es una pestaña totalmente nueva)
    if (!tab && openTabs.length >= MAX_TABS) {
      if (typeof showToast === 'function') {
        showToast(`Límite máximo de ${MAX_TABS} pestañas alcanzado. Cierra una pestaña antes de abrir otra.`, 'warning');
      }
      return;
    }

    // Crear o renovar el contenedor pane DOM para la pestaña
    const pageContent = document.getElementById('page-content');
    if (!pageContent) return;

    // Saneamiento de integridad estructural: purgar cualquier nodo huérfano fuera de un tab-pane
    Array.from(pageContent.childNodes).forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;
        if (!el.classList.contains('tab-pane')) {
          console.warn('[Router] Purgando nodo huérfano fuera de tab-pane:', el);
          el.remove();
        }
      } else if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
        node.remove();
      }
    });

    const pane = document.createElement('div');
    pane.id = `tab-pane-${page}`;
    pane.className = `tab-pane tab-pane-${page}`;
    pageContent.appendChild(pane);

    if (tab) {
      tab.pane = pane;
    } else {
      tab = {
        page,
        title: PAGE_TITLES[page] || page,
        icon: PAGE_ICONS[page] || 'fa-folder',
        pane
      };
      openTabs.push(tab);
    }
  }

  // Activar la pestaña solicitada y ocultar las demás ANTES de renderizar
  // Esto garantiza que getActivePane() y $() reconozcan de inmediato el pane como activo
  currentPage = page;
  (window as any).currentPage = page;

  openTabs.forEach(t => {
    if (t.pane) {
      t.pane.classList.toggle('active', t.page === page);
    }
  });

  // Renderizar la vista dentro del pane si es nuevo o si se forzó la recarga
  const targetTab = openTabs.find(t => t.page === page);
  const targetPane = targetTab?.pane;
  const isNewPane = targetPane && (!targetPane.hasChildNodes() || targetPane.innerHTML.trim() === '');
  if ((forceReload || isNewPane) && targetPane) {
    const loader = LAZY_MODULE_LOADERS[page];
    if (loader && !_loadedLazyModules.has(page)) {
      targetPane.innerHTML = `<div class="flex flex-col items-center justify-center" style="height:55vh;gap:12px;color:#6B7280"><i class="fas fa-spinner fa-spin text-2xl text-indigo-600"></i><span class="text-sm font-medium">Cargando módulo...</span></div>`;
      loader()
        .then(() => {
          _loadedLazyModules.add(page);
          if (typeof PAGE_RENDERERS[page] === 'function') {
            PAGE_RENDERERS[page](targetPane);
          }
        })
        .catch((err: any) => {
          console.error(`[Router] Error cargando chunk de ${page}:`, err);
          targetPane.innerHTML = `
            <div class="flex flex-col items-center justify-center" style="height:60vh;gap:16px">
              <i class="fas fa-circle-exclamation text-4xl" style="color:#EF4444"></i>
              <p class="font-semibold" style="color:#374151">Error al cargar el módulo</p>
              <p class="text-sm" style="color:#9CA3AF">${esc(err?.message || 'Error de red')}</p>
              <button class="btn btn-outline" onclick="navigate('${page}', true)"><i class="fas fa-rotate-right"></i> Reintentar</button>
            </div>`;
        });
    } else {
      try {
        if (typeof PAGE_RENDERERS[page] === 'function') {
          PAGE_RENDERERS[page](targetPane);
        }
      } catch (err: any) {
        console.error(`[Router] Error renderizando ${page}:`, err);
        targetPane.innerHTML = `
          <div class="flex flex-col items-center justify-center" style="height:60vh;gap:16px">
            <i class="fas fa-circle-exclamation text-4xl" style="color:#EF4444"></i>
            <p class="font-semibold" style="color:#374151">Error al cargar el módulo</p>
            <p class="text-sm" style="color:#9CA3AF">${esc(err.message)}</p>
            <button class="btn btn-outline" onclick="navigate('${page}')"><i class="fas fa-rotate-right"></i> Reintentar</button>
          </div>`;
      }
    }
  }

  // Activar modo POS si aplica
  if (page === 'pos') {
    document.body.classList.add('pos-active-page');
  }

  // Actualizar Sidebar activo y Bottom Navigation Móvil
  $$('#nav-menu .nav-item').forEach((n: any) => n.classList.toggle('active', n.dataset.page === page));
  $$('#mobile-bottom-nav .mob-nav-btn').forEach((n: any) => n.classList.toggle('active', n.dataset.page === page));

  // Auto-expandir menú lateral
  const activeItem = document.querySelector(`#nav-menu .nav-item[data-page="${page}"]`);
  if (activeItem && !document.getElementById('sidebar')?.classList.contains('collapsed')) {
    let prev = activeItem.previousElementSibling;
    while (prev && !prev.classList.contains('nav-section')) {
      prev = prev.previousElementSibling;
    }
    if (prev) {
      const activeSectionId = (prev as HTMLElement).dataset.section;
      if (activeSectionId) {
        document.querySelectorAll('#nav-menu .nav-section').forEach((sec: any) => {
          const secId = sec.dataset.section;
          if (secId) {
            localStorage.setItem(`section-collapsed-${secId}`, secId === activeSectionId ? '0' : '1');
          }
        });
      }
    }
  }

  if (typeof (window as any).applyModuleVisibility === 'function') {
    (window as any).applyModuleVisibility();
  }

  $('#page-title').textContent = PAGE_TITLES[page] ?? page;
  $('#sidebar')?.classList.remove('open');

  // Renderizar la barra de pestañas visual
  renderTabBar();
  saveTabsState();
}

/**
 * Abre o registra una pestaña de documento independiente a pantalla completa
 */
function openDocumentTab(pageKey: string, title: string, icon: string, formHtml: string, footerHtml: string, onMounted?: () => void) {
  PAGE_TITLES[pageKey] = title;
  PAGE_ICONS[pageKey] = icon || 'fa-file-signature';

  if (typeof sessionStorage !== 'undefined') {
    try {
      sessionStorage.setItem(`gravy_doc_tab_${pageKey}`, JSON.stringify({ pageKey, title, icon, formHtml, footerHtml }));
    } catch (_) { }
  }

  // Si la pestaña ya existía en openTabs, renovar su contenedor
  const existingIndex = openTabs.findIndex(t => t.page === pageKey);
  if (existingIndex !== -1) {
    const oldTab = openTabs[existingIndex];
    if (oldTab.pane && oldTab.pane.parentNode) {
      oldTab.pane.parentNode.removeChild(oldTab.pane);
    }
    openTabs.splice(existingIndex, 1);
  }

  PAGE_RENDERERS[pageKey] = (pane: HTMLElement) => {
    if (!pane) {
      console.warn(`[openDocumentTab] Pane is null for ${pageKey}`);
      return;
    }
    pane.innerHTML = `
      <div class="bg-white rounded-2xl border p-6 shadow-sm mb-6 anim-fade" style="border-color:#E2E8F0">
        <div class="flex items-center justify-between pb-4 mb-5 border-b border-gray-200">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 text-lg">
              <i class="fas ${icon || 'fa-file-signature'}"></i>
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-900">${esc(title)}</h3>
              <p class="text-xs text-gray-500">Formulario a pantalla completa — Puedes alternar entre pestañas sin perder tus cambios</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="btn btn-outline btn-sm" onclick="closeTab('${pageKey}')">
              <i class="fas fa-times mr-1"></i> Cerrar Pestaña
            </button>
          </div>
        </div>

        <div class="form-body-area py-2">
          ${formHtml}
        </div>

        <div class="form-footer-area pt-4 mt-6 border-t border-gray-200 flex items-center justify-between">
          ${footerHtml}
        </div>
      </div>
    `;

    if (typeof onMounted === 'function') {
      try { onMounted(); } catch (e) { console.error("onMounted error:", e); }
    }
  };

  navigate(pageKey);
}

function reloadTab(page?: string): void {
  const targetPage = page || currentPage || (window as any).currentPage || 'dashboard';
  navigate(targetPage, true);
}

function getTabPane(pageKey: string): HTMLElement | null {
  const targetPage = pageKey || currentPage || (window as any).currentPage || 'dashboard';
  const tab = openTabs.find(t => t.page === targetPage);
  if (tab && tab.pane && tab.pane.parentNode) {
    return tab.pane;
  }
  const existingPane = document.getElementById(`tab-pane-${targetPage}`);
  if (existingPane) return existingPane;
  const activePane = document.querySelector('#page-content .tab-pane.active') as HTMLElement;
  return activePane || null;
}

// --- GLOBALS EXPORTS ---
(window as any).PAGE_RENDERERS = PAGE_RENDERERS;
(window as any).currentPage = currentPage;
(window as any).PAGE_TITLES = PAGE_TITLES;
(window as any).MODULE_LICENSE = MODULE_LICENSE;
(window as any).MODULE_LABELS = MODULE_LABELS;
(window as any).showLockedModulePage = showLockedModulePage;
(window as any).navigate = navigate;
(window as any).reloadTab = reloadTab;
(window as any).refreshCurrentTab = reloadTab;
(window as any).getTabPane = getTabPane;
(window as any).closeTab = closeTab;
(window as any).closeOtherTabs = closeOtherTabs;
(window as any).closeAllTabs = closeAllTabs;
(window as any).openDocumentTab = openDocumentTab;
(window as any).toggleTabsOptionsMenu = toggleTabsOptionsMenu;
(window as any).hideTabsOptionsMenu = hideTabsOptionsMenu;
(window as any).saveTabsState = saveTabsState;
(window as any).restoreTabsState = restoreTabsState;
(window as any).clearTabsState = clearTabsState;
