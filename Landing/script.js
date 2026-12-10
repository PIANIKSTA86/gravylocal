/**
 * GRAVY Landing Page — Lógica Interactiva Modular (ES6 Vanilla)
 * 1. Navegación móvil
 * 2. Visor curado de 16 pantallas WebP por categoría + Lightbox
 * 3. Modales técnicos del Ecosistema DIAN 360° para contadores
 * 4. Wizard modular de Diagnóstico Express hacia WhatsApp
 * 5. Acordeón FAQ
 */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '573233273136';

  /* ========================================================================
     1. MENÚ MÓVIL & DROPDOWN MÓDULOS
     ======================================================================== */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navDropdown = document.getElementById('nav-modules-dropdown');
  const navModulesBtn = document.getElementById('nav-modules-btn');

  function closeModulesDropdown() {
    if (!navDropdown || !navModulesBtn) return;
    navDropdown.classList.remove('open');
    navModulesBtn.setAttribute('aria-expanded', 'false');
  }

  if (navModulesBtn && navDropdown) {
    navModulesBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navDropdown.classList.toggle('open');
      navModulesBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!navDropdown.contains(e.target)) closeModulesDropdown();
    });
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        closeModulesDropdown();
      });
    });
  }

  /* ========================================================================
     2. LIGHTBOX PARA PANTALLAS
     ======================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Pantalla de GRAVY';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    const handler = () => openLightbox(el.dataset.lightbox, el.dataset.caption);
    el.addEventListener('click', handler);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  });

  /* ========================================================================
     3. CARRUSEL AUTOMÁTICO CENTRALIZADO EN EL HERO (14 PANTALLAS LIMPIAS)
     ======================================================================== */
  const HERO_SLIDES = [
    {
      module: 'Comercial & POS',
      title: 'Dashboard Financiero',
      src: './screenshots/comercial-dashboard.webp',
    },
    {
      module: 'Comercial & POS',
      title: 'Facturación Comercial',
      src: './screenshots/comercial-facturacion.webp',
    },
    {
      module: 'Comercial & POS',
      title: 'Punto de Venta POS Offline',
      src: './screenshots/comercial-pos.webp',
    },
    {
      module: 'Módulos Especializados',
      title: 'Gestión de Importaciones',
      src: './screenshots/importaciones-gestion.webp',
    },
    {
      module: 'Módulos Especializados',
      title: 'Control de Asistencia RRHH',
      src: './screenshots/nomina-asistencia.webp',
    },
    {
      module: 'Módulos Especializados',
      title: 'Nómina Electrónica DIAN',
      src: './screenshots/nomina-electronica.webp',
    },
    {
      module: 'Módulos Especializados',
      title: 'Presupuesto Copropiedades PH',
      src: './screenshots/copropiedades-presupuesto.webp',
    },
    {
      module: 'Módulos Especializados',
      title: 'PQRs Copropiedades PH',
      src: './screenshots/copropiedades-pqrs.webp',
    },
    {
      module: 'Módulos Especializados',
      title: 'Gestión Documental PH',
      src: './screenshots/copropiedades-documental.webp',
    },
    {
      module: 'Módulos Especializados',
      title: 'Liquidación Inmobiliaria',
      src: './screenshots/inmobiliarias-liquidacion.webp',
    },
    {
      module: 'Módulos Especializados',
      title: 'Mantenimientos de Inmuebles',
      src: './screenshots/inmobiliarias-mantenimientos.webp',
    },
    {
      module: 'DIAN 360°',
      title: 'Buzón RADIAN y Acuses',
      src: './screenshots/dian-radian.webp',
    },
    {
      module: 'DIAN 360°',
      title: 'Validación Documentos DIAN',
      src: './screenshots/dian-validacion.webp',
    },
    {
      module: 'DIAN 360°',
      title: 'Documento Soporte (DSE)',
      src: './screenshots/dian-dse.webp',
    },
  ];

  const heroCarousel = document.getElementById('hero-carousel');
  const heroSlideImg = document.getElementById('hero-slide-img');
  const heroSlideModule = document.getElementById('hero-slide-module');
  const heroSlideTitle = document.getElementById('hero-slide-title');
  const heroSlideTrigger = document.getElementById('hero-slide-trigger');
  const heroDotsWrap = document.getElementById('hero-carousel-dots');
  const heroPrevBtn = document.getElementById('hero-prev');
  const heroNextBtn = document.getElementById('hero-next');

  let heroIndex = 0;
  let heroTimer = null;
  const HERO_INTERVAL_MS = 3500;

  function renderHeroDots() {
    if (!heroDotsWrap) return;
    heroDotsWrap.innerHTML = '';
    HERO_SLIDES.forEach((slide, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `hero-dot-btn${idx === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Ver ${slide.title}`);
      dot.addEventListener('click', () => {
        showHeroSlide(idx);
        restartHeroAutoplay();
      });
      heroDotsWrap.appendChild(dot);
    });
  }

  function showHeroSlide(index) {
    if (!heroSlideImg || HERO_SLIDES.length === 0) return;
    heroIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    const slide = HERO_SLIDES[heroIndex];

    heroSlideImg.classList.add('is-fading');
    setTimeout(() => {
      heroSlideImg.src = slide.src;
      heroSlideImg.alt = `${slide.module} — ${slide.title}`;
      if (heroSlideModule) heroSlideModule.textContent = slide.module;
      if (heroSlideTitle) heroSlideTitle.textContent = slide.title;
      heroSlideImg.classList.remove('is-fading');
    }, 140);

    if (heroDotsWrap) {
      heroDotsWrap.querySelectorAll('.hero-dot-btn').forEach((dot, idx) => {
        dot.classList.toggle('active', idx === heroIndex);
      });
    }
  }

  function startHeroAutoplay() {
    stopHeroAutoplay();
    heroTimer = setInterval(() => showHeroSlide(heroIndex + 1), HERO_INTERVAL_MS);
  }

  function stopHeroAutoplay() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  function restartHeroAutoplay() {
    startHeroAutoplay();
  }

  if (heroCarousel && heroSlideImg) {
    renderHeroDots();
    startHeroAutoplay();

    heroCarousel.addEventListener('mouseenter', stopHeroAutoplay);
    heroCarousel.addEventListener('mouseleave', startHeroAutoplay);
    heroCarousel.addEventListener('focusin', stopHeroAutoplay);
    heroCarousel.addEventListener('focusout', startHeroAutoplay);

    if (heroPrevBtn) {
      heroPrevBtn.addEventListener('click', () => {
        showHeroSlide(heroIndex - 1);
        restartHeroAutoplay();
      });
    }
    if (heroNextBtn) {
      heroNextBtn.addEventListener('click', () => {
        showHeroSlide(heroIndex + 1);
        restartHeroAutoplay();
      });
    }
    if (heroSlideTrigger) {
      const openSlide = () => {
        const s = HERO_SLIDES[heroIndex];
        openLightbox(s.src, `${s.module} · ${s.title}`);
      };
      heroSlideTrigger.addEventListener('click', openSlide);
      heroSlideTrigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openSlide();
        }
      });
    }
  }

  /* ========================================================================
     4. MODALES TÉCNICOS DIAN PARA CONTADORES
     ======================================================================== */
  const DIAN_SPECS = {
    estandar: {
      badge: 'Facturación Electrónica UBL 2.1',
      title: 'Facturación Estándar y Notas Electrónicas',
      summary: 'Validación previa ante la DIAN con generación de CUFE, representación gráfica PDF/QR y causación contable automática al PUC.',
      specs: [
        'Anexo Técnico Facturación Electrónica v1.9 (UBL 2.1).',
        'Emisión de Notas Crédito, Notas Débito y contingencia.',
        'Contabilización simultánea de ingresos (41), IVA (2408), retenciones (1355/2365) y cartera (1305).',
      ],
    },
    pos: {
      badge: 'Resolución DIAN 000165 & 000008',
      title: 'Documento Equivalente Electrónico POS',
      summary: 'Cumplimiento del calendario POS electrónico sin sacrificar la velocidad de caja en red local LAN.',
      specs: [
        'Generación de CUDE y código QR verificable en portal DIAN.',
        'Operación offline-first en red local con cola de transmisión automática.',
        'Conversión directa a Factura Electrónica cuando el cliente requiere soporte fiscal nominal.',
      ],
    },
    radian: {
      badge: 'Resolución 000085 · Buzón Tributario',
      title: 'Acuses de Recibo y Eventos RADIAN',
      summary: 'Recepción automatizada de facturas de proveedores vía XML/IMAP y emisión de los eventos exigidos para deducibilidad.',
      specs: [
        'Evento 030: Acuse de recibo de factura electrónica.',
        'Evento 032: Recibo del bien o prestación del servicio.',
        'Evento 033: Aceptación expresa / título valor y contabilización directa al ERP.',
      ],
    },
    mandatos: {
      badge: 'Contratos de Mandato · Art. 1.6.1.4.9 DUR',
      title: 'Facturación Electrónica bajo Mandato',
      summary: 'Estructuración XML diferenciada entre ingresos propios (comisión/honorarios) e ingresos recibidos para terceros (mandantes).',
      specs: [
        'Identificación del mandante (NIT/razón social) por ítem en el XML UBL 2.1.',
        'Separación contable automática entre cuentas por pagar a mandantes (2815) e ingresos propios (41).',
        'Diseñado para inmobiliarias, administradoras y agencias.',
      ],
    },
    salud: {
      badge: 'Resolución 2275 / Sector Salud',
      title: 'Facturación Electrónica Sector Salud',
      summary: 'Inclusión de campos adicionales del sector salud en el XML UBL 2.1 articulados con el flujo RIPS.',
      specs: [
        'Soporte para códigos de prestador, modalidad de contratación, cobertura y copagos/cuotas moderadoras.',
        'Validación de interoperabilidad entre factura electrónica y soportes clínicos/RIPS.',
        'Trazabilidad de glosas y cartera EPS/IPS.',
      ],
    },
    dse: {
      badge: 'Resolución 000167 · DSE / NDS',
      title: 'Documento Soporte en Adquisiciones (DSE)',
      summary: 'Soporte fiscal electrónico para compras y servicios adquiridos a personas o entidades no obligadas a facturar.',
      specs: [
        'Generación de CUDS, firma digital y transmisión individual o acumulada a la DIAN.',
        'Emisión de Notas de Ajuste al Documento Soporte Electrónico.',
        'Integración directa con retención en la fuente y medios magnéticos (Exógena).',
      ],
    },
    nomina: {
      badge: 'Resolución 000013 · Soporte de Pago',
      title: 'Nómina Electrónica Individual (CUNE)',
      summary: 'Transmisión mensual de devengos y deducciones por empleado para garantizar la deducibilidad de costos laborales.',
      specs: [
        'Generación de CUNE individual y Notas de Ajuste (reemplazo o eliminación).',
        'Inclusión automática de horas extras, recargos, vacaciones y dotaciones (CST Art. 230).',
        'Conciliación con planilla PILA e información exógena (Formato 2276).',
      ],
    },
  };

  const MODULE_SPECS = {
    'imp-simulador': {
      badge: 'Importaciones · Preliquidación',
      title: 'Simulador & Preliquidación de Costos',
      summary: 'Estudio de viabilidad comercial 100% aislado de la contabilidad para proyectar costos landed antes de comprar.',
      specs: [
        'Simulación de escenarios con TRM proyectada, número de contenedores y fletes internacionales en USD.',
        'Cálculo automático de bolsa de costos en COP y costo unitario estimado por referencia.',
        'Carga masiva desde plantillas Excel de referencia para análisis rápido de márgenes.',
        'Aprobación de escenario viable para convertirlo en orden de importación real.',
      ],
    },
    'imp-transito': {
      badge: 'Importaciones · Aduana & CIF',
      title: 'Tránsito Internacional, Aduana & Costeo',
      summary: 'Control operativo desde el embarque en origen hasta la nacionalización y capitalización en bodega.',
      specs: [
        'Registro de proveedor internacional, documento de transporte (B/L o AWB), medio (marítimo/aéreo) y ETA.',
        'Seguimiento de estados: Planeación, En Tránsito, Nacionalización DIAN y Recibido/Capitalizado.',
        'Prorrateo exacto de aranceles, seguros y gastos aduaneros sobre el Kardex PEPS.',
        'Reservas de mercancía en tránsito y facturación anticipada con reserva integrada.',
      ],
    },
    'log-flota': {
      badge: 'Logística · Bodega & Vehículos',
      title: 'Embalaje & Control de Flota',
      summary: 'Alistamiento físico de pedidos y administración de vehículos disponibles para despacho.',
      specs: [
        'Control de embalaje y verificación de unidades antes de cargar al vehículo.',
        'Cálculo automático de peso despachado en kilogramos frente a capacidad de flota.',
        'Gestión de vehículos propios o terceros con estado de disponibilidad en tiempo real.',
        'Integración directa con facturación y reservas de bodega.',
      ],
    },
    'log-rutas': {
      badge: 'Logística · Despachos & Campo',
      title: 'Rutas & Monitoreo de Entregas',
      summary: 'Planificación masiva de visitas y entregas sincronizada con la App Móvil de Rutas de Despacho.',
      specs: [
        'Asignador y planificador masivo de rutas por zona, ciudad, vendedor o vehículo.',
        'Monitoreo satelital y tablero de control de entregas activas vs. realizadas.',
        'Confirmación digital en destino desde la App Móvil Rutas de Despacho.',
        'Trazabilidad completa de novedades y tiempos de entrega por cliente.',
      ],
    },
    'ph-cartera': {
      badge: 'Copropiedades · Ley 675',
      title: 'Facturación Masiva & Cartera PH',
      summary: 'Liquidación automatizada de cuotas de administración y recaudo sin errores manuales.',
      specs: [
        'Facturación masiva mensual de expensas comunes por coeficiente de copropiedad.',
        'Cálculo automático de intereses de mora y descuentos por pronto pago.',
        'Generación de recibos de caja, estados de cuenta y paz y salvos por unidad/torre.',
        'Consulta inmediata para residentes desde la App Móvil de Propietarios.',
      ],
    },
    'ph-presupuesto': {
      badge: 'Copropiedades · Finanzas PH',
      title: 'Presupuesto & Fondo de Imprevistos',
      summary: 'Planeación anual y control estricto de ejecución presupuestal bajo normativa de Propiedad Horizontal.',
      specs: [
        'Carga del presupuesto anual aprobado en asamblea y comparación mensual ejecutado vs. presupuestado.',
        'Reserva automática y control contable del fondo de imprevistos legal (Ley 675).',
        'Conciliación bancaria y reportes financieros listos para consejo de administración.',
        'Trazabilidad total en contabilidad NIIF y cuentas PUC.',
      ],
    },
    'ph-comunidad': {
      badge: 'Copropiedades · Comunidad',
      title: 'PQRs, Reservas & Votaciones',
      summary: 'Herramientas digitales para mejorar la convivencia y agilizar la respuesta de la administración.',
      specs: [
        'Radicación y seguimiento de PQRs con semaforización de vencimientos legales (Ley 1755).',
        'Calendario de reservas de zonas comunes (salón social, BBQ, cancha) sin cruces de horario.',
        'Módulo de votaciones electrónicas para asambleas ordinarias y extraordinarias por coeficiente.',
        'Interacción directa en tiempo real desde la App Móvil Propietarios.',
      ],
    },
    'ph-documental': {
      badge: 'Copropiedades · Transparencia',
      title: 'Gestión Documental & Cartelera PH',
      summary: 'Comunicación oficial centralizada entre la administración y todos los copropietarios.',
      specs: [
        'Publicación de comunicados urgentes y avisos operativos segmentados por torre o general.',
        'Biblioteca documental organizada para actas de asamblea, reglamentos y estados financieros.',
        'Control de vigencia y fijación en cabecera de cartelera digital.',
        'Notificación y lectura instantánea en la App Móvil Propietarios.',
      ],
    },
    'inm-inmuebles': {
      badge: 'Inmobiliarias · Portafolio',
      title: 'Portafolio de Inmuebles & Expedientes',
      summary: 'Control centralizado de propiedades en administración, características y documentación legal.',
      specs: [
        'Ficha técnica por inmueble (dirección, matrícula, canon base, administración, propietario).',
        'Expedientes digitales con escrituras, certificados de tradición, inventarios de entrega y fotos.',
        'Control de disponibilidad: ocupado, disponible, en mantenimiento o en proceso de entrega.',
        'Búsqueda rápida por código, propietario, inquilino o dirección.',
      ],
    },
    'inm-contratos': {
      badge: 'Inmobiliarias · Arrendamiento',
      title: 'Contratos de Arrendamiento',
      summary: 'Administración del ciclo completo de contratos entre arrendadores, arrendatarios y codeudores.',
      specs: [
        'Control de fechas de inicio, vencimiento, prórrogas automáticas y alertas de renovación.',
        'Cálculo automático de incrementos anuales por IPC o porcentaje pactado.',
        'Registro de pólizas de seguro de arrendamiento, depósitos y garantías.',
        'Historial completo de novedades y terminaciones de contrato.',
      ],
    },
    'inm-liquidacion': {
      badge: 'Inmobiliarias · Mandatos DIAN',
      title: 'Liquidación Mensual & Mandatos',
      summary: 'Cálculo masivo mensual de arriendos, comisiones y pagos a propietarios con cumplimiento DIAN.',
      specs: [
        'Generación masiva de facturas de arrendamiento por período con un clic.',
        'Cálculo automático de canon base, IVA de arriendo, comisión inmobiliaria y neto a pagar al dueño.',
        'Contabilización y descontabilización controlada por período contable.',
        'Integración nativa con Facturación Electrónica de Mandatos (ingresos propios vs. terceros).',
      ],
    },
    'inm-mantenimientos': {
      badge: 'Inmobiliarias · Reparaciones',
      title: 'Mantenimientos de Inmuebles',
      summary: 'Gestión ordenada de reparaciones locativas y asignación clara de costos.',
      specs: [
        'Creación de órdenes de mantenimiento con técnico o proveedor asignado y fecha programada.',
        'Seguimiento de estados: programado, en curso y completado.',
        'Comparativo de costo estimado vs. costo real de la reparación.',
        'Imputación directa del gasto a cargo del propietario, inquilino o inmobiliaria.',
      ],
    },
    'nom-asistencia': {
      badge: 'Nómina · CST / Ley 2101',
      title: 'Control de Asistencia & Turnos',
      summary: 'Pre-liquidación horaria automatizada bajo la reducción gradual de jornada laboral (Ley 2101).',
      specs: [
        'Importador de logs de relojes huelleros y marcaciones biométricas.',
        'Cálculo automático de jornadas, horas efectivas, extras diurnas/nocturnas (HED/HEN) y recargos.',
        'Alertas tempranas de ausencias, retardos o inconsistencias antes de aprobar.',
        'Traslado directo de horas aprobadas a las novedades del período de nómina.',
      ],
    },
    'nom-contratos': {
      badge: 'Nómina · Talento Humano',
      title: 'Empleados, Contratos & Vacaciones',
      summary: 'Administración integral del ciclo laboral del colaborador desde su ingreso hasta el retiro.',
      specs: [
        'Expediente del empleado, salario, grupo de nómina, EPS, AFP, ARL y caja de compensación.',
        'Control de contratos (término fijo, indefinido, obra o labor, aprendizaje) y prórrogas.',
        'Registro de novedades mensuales: incapacidades, licencias, bonificaciones y deducciones.',
        'Libro de vacaciones con saldos causados, disfrutados y provisiones contables NIIF.',
      ],
    },
    'nom-dotacion': {
      badge: 'Nómina · CST Art. 230',
      title: 'Distribución Masiva de Dotaciones',
      summary: 'Asocia facturas de compra o documentos soporte a la entrega de dotación en especie con respaldo fiscal.',
      specs: [
        'Filtro automático de empleados con derecho legal (salario ≤ 2 SMMLV según CST Art. 230).',
        'Equidistribución automática o asignación manual desde la factura del proveedor.',
        'Cuadre al 100% entre valor de factura, total asignado y saldo disponible.',
        'Generación automática en el XML de Nómina Electrónica DIAN para deducibilidad (E.T. Art. 107 y 108).',
      ],
    },
    'nom-liquidacion': {
      badge: 'Nómina · PILA & DIAN CUNE',
      title: 'Liquidación, PILA & Nómina Electrónica',
      summary: 'Cierre de nómina quincenal o mensual con seguridad social y transmisión individual DIAN.',
      specs: [
        'Liquidación periódica y liquidación definitiva de contrato (cesantías, primas, vacaciones, indemnización).',
        'Listado de revisión para planilla PILA (salud, pensión, ARL, parafiscales) sin errores.',
        'Generación y firma de Nómina Electrónica Individual UBL 2.1 con CUNE único por trabajador.',
        'Contabilización automática de costos laborales, provisiones y cuentas por pagar.',
      ],
    },
  };

  const dianModal = document.getElementById('dian-modal');
  const dianModalClose = document.getElementById('dian-modal-close');
  const dianModalBadge = document.getElementById('dian-modal-badge');
  const dianModalTitle = document.getElementById('dian-modal-title');
  const dianModalSummary = document.getElementById('dian-modal-summary');
  const dianModalSpecs = document.getElementById('dian-modal-specs');
  const dianModalCta = document.getElementById('dian-modal-cta');

  function openSpecModal(data, ctaLabel) {
    if (!data || !dianModal) return;
    dianModalBadge.textContent = data.badge;
    dianModalTitle.textContent = data.title;
    dianModalSummary.textContent = data.summary;
    dianModalSpecs.innerHTML = `<ul>${data.specs.map((s) => `<li>${s}</li>`).join('')}</ul>`;
    if (dianModalCta) dianModalCta.textContent = ctaLabel;
    dianModal.hidden = false;
    dianModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDianModal() {
    if (!dianModal) return;
    dianModal.hidden = true;
    dianModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-dian-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openSpecModal(DIAN_SPECS[btn.dataset.dianModal], 'Solicitar Demo Contable'));
  });

  document.querySelectorAll('[data-module-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openSpecModal(MODULE_SPECS[btn.dataset.moduleModal], 'Solicitar Demo de este módulo'));
  });

  if (dianModalClose) dianModalClose.addEventListener('click', closeDianModal);
  if (dianModalCta) dianModalCta.addEventListener('click', closeDianModal);
  if (dianModal) {
    dianModal.addEventListener('click', (e) => {
      if (e.target === dianModal) closeDianModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeDianModal();
      closeModulesDropdown();
    }
  });

  /* ========================================================================
     5. WIZARD MODULAR DE DIAGNÓSTICO EXPRESS -> WHATSAPP
     ======================================================================== */
  const wizardState = {
    sector: '',
    addons: new Set(),
  };

  const stepPanels = [
    document.getElementById('step-1'),
    document.getElementById('step-2'),
    document.getElementById('step-3'),
  ];
  const stepPills = [
    document.getElementById('wizard-node-1'),
    document.getElementById('wizard-node-2'),
    document.getElementById('wizard-node-3'),
  ];

  function goToStep(stepNum) {
    stepPanels.forEach((panel, idx) => {
      if (panel) panel.classList.toggle('active', idx === stepNum - 1);
    });
    stepPills.forEach((pill, idx) => {
      if (!pill) return;
      pill.classList.toggle('active', idx === stepNum - 1);
      pill.classList.toggle('done', idx < stepNum - 1);
    });
  }

  const btnNext1 = document.getElementById('btn-next-1');
  const btnPrev2 = document.getElementById('btn-prev-2');
  const btnNext2 = document.getElementById('btn-next-2');
  const btnPrev3 = document.getElementById('btn-prev-3');

  document.querySelectorAll('[data-wizard-sector]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-wizard-sector]').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      wizardState.sector = btn.dataset.wizardSector;
      if (btnNext1) btnNext1.disabled = false;
    });
  });

  document.querySelectorAll('[data-addon]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const val = chip.dataset.addon;
      if (wizardState.addons.has(val)) {
        wizardState.addons.delete(val);
        chip.classList.remove('selected');
      } else {
        wizardState.addons.add(val);
        chip.classList.add('selected');
      }
    });
  });

  if (btnNext1) btnNext1.addEventListener('click', () => goToStep(2));
  if (btnPrev2) btnPrev2.addEventListener('click', () => goToStep(1));
  if (btnNext2) btnNext2.addEventListener('click', () => goToStep(3));
  if (btnPrev3) btnPrev3.addEventListener('click', () => goToStep(2));

  const wizardForm = document.getElementById('wizard-form');
  if (wizardForm) {
    wizardForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('w-name')?.value || '').trim();
      const phone = (document.getElementById('w-phone')?.value || '').trim();
      const company = (document.getElementById('w-company')?.value || '').trim() || 'No especificada';
      const city = (document.getElementById('w-city')?.value || '').trim() || 'Colombia';

      if (!name || !phone) {
        alert('Por favor ingresa tu nombre y número de WhatsApp.');
        return;
      }

      const addonsText = wizardState.addons.size > 0
        ? Array.from(wizardState.addons).join(', ')
        : 'Asesoría general del ecosistema';

      const msg = [
        'Hola equipo *GRAVY*, solicito una demo personalizada:',
        '',
        `*Nombre:* ${name}`,
        `*WhatsApp:* ${phone}`,
        `*Empresa:* ${company}`,
        `*Ciudad:* ${city}`,
        `*Actividad:* ${wizardState.sector || 'Por definir'}`,
        `*Módulos / Apps:* ${addonsText}`,
      ].join('\n');

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  /* ========================================================================
     6. ACORDEÓN FAQ
     ======================================================================== */
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });

  /* ========================================================================
     7. SCROLL REVEAL (CON STAGGER) & SCROLL SPY DE NAVEGACIÓN
     ======================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = [];

  document.querySelectorAll('.section-header, .wizard-card, .footer-grid > div').forEach((el) => {
    el.classList.add('reveal-target');
    revealItems.push(el);
  });

  document.querySelectorAll('.split-layout').forEach((layout) => {
    const isReverse = layout.classList.contains('split-layout--reverse');
    const copy = layout.querySelector('.split-copy');
    const media = layout.querySelector('.split-media');
    if (copy) {
      copy.classList.add('reveal-target', isReverse ? 'reveal-right' : 'reveal-left');
      revealItems.push(copy);
    }
    if (media) {
      media.classList.add('reveal-target', isReverse ? 'reveal-left' : 'reveal-right');
      media.style.setProperty('--reveal-delay', '120ms');
      revealItems.push(media);
    }
  });

  const staggerGroups = [
    '.feature-stack .feature-row',
    '.compact-cards-stack .compact-card',
    '.dark-stack .dark-compact-card',
    '.dian-grid .dian-card',
    '.faq-list .faq-item',
  ];

  staggerGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, idx) => {
      const parent = el.parentElement;
      const siblings = parent ? Array.from(parent.children) : [el];
      const localIndex = Math.max(0, siblings.indexOf(el));
      el.classList.add('reveal-target');
      el.style.setProperty('--reveal-delay', `${Math.min(localIndex, 6) * 70}ms`);
      revealItems.push(el);
    });
  });

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // Scroll Spy para enlaces directos de navegación
  const navLinks = Array.from(document.querySelectorAll('.nav-menu a.nav-link[href^="#"]'));
  if ('IntersectionObserver' in window && navLinks.length > 0) {
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }
});
