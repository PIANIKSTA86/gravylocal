/**
 * GRAVY v2.0 — auth.ts
 * Autenticacion, sesion, control de acceso por rol y licencias de módulos.
 */

'use strict';

import PocketBase from 'pocketbase';

/* -- Permisos por rol --------------------------------------- */
const PERMISSIONS = {
  superadmin: { canWrite: true, canDelete: true, canManageUsers: true, canViewAudit: true, canExport: true, canApprove: true, canEditDocs: true },
  administrador: { canWrite: true, canDelete: true, canManageUsers: true, canViewAudit: true, canExport: true, canApprove: true, canEditDocs: true },
  admin: { canWrite: true, canDelete: true, canManageUsers: true, canViewAudit: true, canExport: true, canApprove: true, canEditDocs: true },
  contador: { canWrite: true, canDelete: true, canManageUsers: false, canViewAudit: false, canExport: true, canApprove: true, canEditDocs: true },
  auxiliar: { canWrite: true, canDelete: false, canManageUsers: false, canViewAudit: false, canExport: true, canApprove: false, canEditDocs: false },
  cajero: { canWrite: true, canDelete: false, canManageUsers: false, canViewAudit: false, canExport: true, canApprove: false, canEditDocs: false },
  vendedor: { canWrite: true, canDelete: false, canManageUsers: false, canViewAudit: false, canExport: true, canApprove: false, canEditDocs: false },
  auditor: { canWrite: false, canDelete: false, canManageUsers: false, canViewAudit: true, canExport: true, canApprove: false, canEditDocs: false },
  viewer: { canWrite: false, canDelete: false, canManageUsers: false, canViewAudit: false, canExport: true, canApprove: false, canEditDocs: false },
  propietario: { canWrite: false, canDelete: false, canManageUsers: false, canViewAudit: false, canExport: true, canApprove: false, canEditDocs: false },
};

/* -- Licencias de módulos ----------------------------------- */
// Set con los module_keys activos para esta instalación.
// Se carga en showApp() consultando /api/gravy/my-licenses o desde la empresa activa en el HUB.
let ENABLED_MODULES: Set<string> = new Set(['core']);

async function loadLicenses(): Promise<void> {
  try {
    const activeCompany = JSON.parse(localStorage.getItem('gravy_active_company') || '{}');
    const hubKeys: string[] = Array.isArray(activeCompany.modules) ? activeCompany.modules : [];
    let localKeys: string[] = [];

    // Consultar licencias locales del Tenant para sincronizar el estado real
    try {
      const res = await fetch(`${(window as any).PB_URL || window.location.origin}/api/gravy/my-licenses`, {
        headers: pb?.authToken ? { 'Authorization': `Bearer ${pb.authToken}` } : {}
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.modules)) {
          localKeys = data.modules.map((m: any) => m.module_key);
        }
      }
    } catch (_) { }

    // Fusión inteligente: Si el HUB tiene módulos asignados, se unen con los locales
    // para que un tenant desactualizado no revoque permisos del HUB, ni el HUB ignore altas locales.
    const merged = new Set(['core', ...hubKeys, ...localKeys]);
    ENABLED_MODULES = merged;
    (window as any).ENABLED_MODULES = ENABLED_MODULES;

    // Actualizar activeCompany con la unión para mantener consistencia y evitar regresiones al recargar
    if (activeCompany && activeCompany.company_id) {
      activeCompany.modules = [...merged];
      localStorage.setItem('gravy_active_company', JSON.stringify(activeCompany));
    }

    if (localStorage.getItem('gravy_debug') === '1') {
      console.log('[GRAVY HUB] Módulos activos (sincronizados):', [...ENABLED_MODULES].join(', '));
    }
  } catch (err) {
    console.warn('[GRAVY HUB] Error al cargar licencias locales:', err);
    ENABLED_MODULES = new Set(['core']);
    (window as any).ENABLED_MODULES = ENABLED_MODULES;
  }
}

function enableModule(moduleKey: string): void {
  ENABLED_MODULES.add(moduleKey);
  (window as any).ENABLED_MODULES = ENABLED_MODULES;
}

function disableModule(moduleKey: string): void {
  ENABLED_MODULES.delete(moduleKey);
  (window as any).ENABLED_MODULES = ENABLED_MODULES;
}

/** Verifica si un módulo está activo en la licencia actual */
function hasModule(moduleKey: string): boolean {
  return ENABLED_MODULES.has(moduleKey) || ENABLED_MODULES.has('full');
}

/** Aplica visibilidad del sidebar según módulos habilitados y rol del usuario */
function applyModuleVisibility(): void {
  // Mapa de page → módulo requerido (undefined = siempre visible)
  const MODULE_OF_PAGE: Record<string, string> = {
    'consulta-tx': 'contabilidad',
    'nueva-tx': 'contabilidad',
    'cierre': 'contabilidad',
    'facturacion-dian': 'contabilidad',
    'documentos-electronicos': 'contabilidad',
    'doc-soporte': 'contabilidad',
    'exogena': 'contabilidad',
    'ventas': 'comercial',
    'pedidos': 'comercial',
    'mis-reservas': 'comercial',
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
    'reservas-logistica': 'importaciones',
    'inmobiliarias': 'inmobiliarias',
    'inmo-contratos': 'inmobiliarias',
    'inmo-mantenimientos': 'inmobiliarias',
    'inmo-expedientes': 'inmobiliarias',
    'inmo-liquidacion': 'inmobiliarias',
    'construccion': 'construccion',
    'const-presupuesto': 'construccion',
    'const-requisiciones': 'construccion',
    'const-actas': 'construccion',
    'tienda-virtual': 'tienda-virtual',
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

  const isSidebarCollapsed = $('#sidebar')?.classList.contains('collapsed');

  // 1. Determinar visibilidad básica por licencia y rol para cada ítem
  const role = pb.currentUser?.role ?? 'viewer';
  const isCajero = role === 'cajero';
  const isVendedor = role === 'vendedor';
  const isPropietario = role === 'propietario';

  // Páginas permitidas por rol restringido
  const CAJERO_PAGES = new Set(['pos', 'dashboard']);
  const VENDEDOR_PAGES = new Set(['pos', 'ventas', 'pedidos', 'comisiones', 'crm', 'tienda-virtual', 'spa', 'spa-belleza', 'mis-reservas', 'productos', 'dashboard']);
  const PROPIETARIO_PAGES = new Set(['copro-reservas', 'copro-pqrs', 'dashboard']);

  $$('#nav-menu .nav-item').forEach((item: any) => {
    const page = item.dataset.page as string;
    const required = MODULE_OF_PAGE[page] || item.dataset.module;

    // Cajero: acceso restringido solo a su conjunto de páginas
    if (isCajero) {
      const allowed = CAJERO_PAGES.has(page);
      if (allowed) {
        item.classList.remove('locked');
        item.removeAttribute('data-locked');
        item.style.display = '';
      } else {
        item.classList.add('locked');
        item.setAttribute('data-locked', 'role');
        item.style.display = 'none';
      }
      return;
    }

    // Vendedor: acceso restringido a su conjunto de páginas
    if (isVendedor) {
      const allowed = VENDEDOR_PAGES.has(page);
      if (allowed) {
        item.classList.remove('locked');
        item.removeAttribute('data-locked');
        item.style.display = '';
      } else {
        item.classList.add('locked');
        item.setAttribute('data-locked', 'role');
        item.style.display = 'none';
      }
      return;
    }

    // Propietario: acceso restringido a su conjunto de páginas
    if (isPropietario) {
      const allowed = PROPIETARIO_PAGES.has(page);
      if (allowed) {
        item.classList.remove('locked');
        item.removeAttribute('data-locked');
        item.style.display = '';
      } else {
        item.classList.add('locked');
        item.setAttribute('data-locked', 'role');
        item.style.display = 'none';
      }
      return;
    }

    let hasLic = true;
    if (required) {
      hasLic = hasModule(required);
    }

    let allowed = hasLic;
    if (page === 'usuarios') allowed = true;
    if (page === 'auditoria') allowed = can('canViewAudit');

    if (page === 'superadmin') allowed = (role === 'superadmin');
    if (page === 'licencias') allowed = ['admin', 'superadmin'].includes(role);

    if (allowed) {
      item.classList.remove('locked');
      item.removeAttribute('data-locked');
      item.style.display = '';
    } else {
      item.classList.add('locked');
      item.setAttribute('data-locked', required || 'role');
      item.style.display = 'none';
    }
  });

  // 2. Controlar visibilidad de las secciones (headers) y colapsarlas si corresponde
  let currentSectionCollapsed = false;
  $$('#nav-menu > *').forEach((el: any) => {
    if (el.classList.contains('nav-section')) {
      // Determinar si la sección tiene al menos un item visible (licenciado y por rol)
      let next = el.nextElementSibling;
      let hasVisibleItems = false;
      while (next && !next.classList.contains('nav-section')) {
        if (next.classList.contains('nav-item')) {
          const page = next.dataset.page;
          // Para roles restringidos: solo sus páginas permitidas
          if (isCajero) {
            if (CAJERO_PAGES.has(page)) { hasVisibleItems = true; break; }
            next = next.nextElementSibling;
            continue;
          }
          if (isVendedor) {
            if (VENDEDOR_PAGES.has(page)) { hasVisibleItems = true; break; }
            next = next.nextElementSibling;
            continue;
          }
          if (isPropietario) {
            if (PROPIETARIO_PAGES.has(page)) { hasVisibleItems = true; break; }
            next = next.nextElementSibling;
            continue;
          }
          const required = MODULE_OF_PAGE[page] || next.dataset.module;
          const hasLic = required ? hasModule(required) : true;
          let allowed = hasLic;
          if (page === 'usuarios') allowed = can('canManageUsers');
          if (page === 'auditoria') allowed = can('canViewAudit');
          if (page === 'superadmin') allowed = (role === 'superadmin');
          if (page === 'licencias') allowed = (role === 'admin');

          if (allowed) {
            hasVisibleItems = true;
            break;
          }
        }
        next = next.nextElementSibling;
      }

      if (hasVisibleItems) {
        el.style.display = '';
        el.classList.remove('nav-section-hidden');
        // Si la sección es visible, verificar si está colapsada por el usuario
        const sectionId = el.dataset.section || el.textContent.trim().toLowerCase().replace(/\s+/g, '-');
        el.dataset.section = sectionId; // Asegurar dataset.section

        // Por defecto, colapsada si no hay preferencia en localStorage
        if (localStorage.getItem(`section-collapsed-${sectionId}`) === null) {
          localStorage.setItem(`section-collapsed-${sectionId}`, '1');
        }

        const collapsed = localStorage.getItem(`section-collapsed-${sectionId}`) === '1';
        currentSectionCollapsed = collapsed;

        // Rotar el chevron
        const chevron = el.querySelector('.fa-chevron-down, .section-chevron');
        if (chevron) {
          chevron.style.transform = (collapsed && !isSidebarCollapsed) ? 'rotate(-90deg)' : '';
        }

        // Estilizar sección activa si contiene el ítem activo
        let isSectionActive = false;
        let sib = el.nextElementSibling;
        while (sib && !sib.classList.contains('nav-section')) {
          if (sib.classList.contains('nav-item') && sib.classList.contains('active')) {
            isSectionActive = true;
            break;
          }
          sib = sib.nextElementSibling;
        }

        if (isSectionActive) {
          el.classList.add('active-section');
        } else {
          el.classList.remove('active-section');
        }
      } else {
        el.style.setProperty('display', 'none', 'important');
        el.classList.add('nav-section-hidden');
        currentSectionCollapsed = false;
        el.classList.remove('active-section');
      }
    } else if (el.classList.contains('nav-item')) {
      // Si el item ya está oculto por licencia/rol, dejarlo oculto
      if (el.style.display === 'none' || el.classList.contains('nav-item-hidden')) return;

      // Si pertenece a una sección colapsada y el sidebar no está colapsado en desktop, ocultarlo
      if (currentSectionCollapsed && !isSidebarCollapsed) {
        el.style.display = 'none';
      } else {
        el.style.display = '';
      }
    }
  });

  // 3. Aplicar visibilidad a los elementos del dropdown del navbar
  if ($('#dropdown-nav-auditoria')) {
    $('#dropdown-nav-auditoria').style.display = can('canViewAudit') ? '' : 'none';
  }
  const dropdownNavUsuarios = $('#dropdown-nav-usuarios');
  if (dropdownNavUsuarios) {
    dropdownNavUsuarios.style.display = '';
    const span = dropdownNavUsuarios.querySelector('span');
    if (span) {
      span.textContent = ['admin', 'superadmin'].includes(role) ? 'Usuarios' : 'Mi Perfil';
    }
  }
}

function can(permission) {
  const role = pb.currentUser?.role ?? 'viewer';
  // Para canEditDocs, el campo individual `can_edit_docs` del usuario
  // puede sobreescribir el valor por defecto del rol (override granular).
  if (permission === 'canEditDocs' && pb.currentUser && typeof pb.currentUser.can_edit_docs === 'boolean') {
    return pb.currentUser.can_edit_docs;
  }
  return !!(PERMISSIONS[role]?.[permission]);
}

function requireRole(...roles) {
  const role = pb.currentUser?.role ?? 'viewer';
  return roles.includes(role);
}

/* -- Flujo Multi-Empresa (HUB) ------------------------------- */
const getHubUrl = (): string => {
  if ((window as any).__GRAVY_HUB_URL) {
    return (window as any).__GRAVY_HUB_URL;
  }
  const { protocol, hostname, port } = window.location;
  if (port) {
    return `${protocol}//${hostname}:8089`;
  }
  const isIp = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);
  if (isIp) {
    return `${protocol}//${hostname}:8089`;
  }
  const parts = hostname.split('.');
  if (parts.length >= 3) {
    const sub = parts[0].toLowerCase();
    const rootDomain = parts.slice(1).join('.');
    if (sub === 'cloud') {
      return `${protocol}//hub-cloud.${rootDomain}`;
    }
    if (sub === 'domestiko' || sub === 'app' || sub === 'hub' || sub === 'sistema' || sub === 'erp') {
      return `${protocol}//hub.${rootDomain}`;
    }
    if (sub.startsWith('hub-')) {
      return `${protocol}//${hostname}`;
    }
    return `${protocol}//hub-${sub}.${rootDomain}`;
  }
  return `${protocol}//hub.${hostname}`;
};

const HUB_URL = getHubUrl();
(window as any).HUB_URL = HUB_URL;

function resolveCompanyUrl(url: string): string {
  if (!url) return window.location.origin;
  const currentHost = window.location.hostname;
  const currentProto = window.location.protocol;
  const isIp = /^(\d{1,3}\.){3}\d{1,3}$/.test(currentHost);

  try {
    const urlObj = new URL(url);
    if (urlObj.hostname === "localhost" || urlObj.hostname === "127.0.0.1") {
      if (currentHost !== "localhost" && currentHost !== "127.0.0.1") {
        if (window.location.port || isIp) {
          // Modo LAN / Local con puerto explícito o Servidor por IP
          const tenantPort = urlObj.port || (window.location.port || '8090');
          return `${currentProto}//${currentHost}:${tenantPort}`;
        } else {
          // Modo Cloud / Cloudflare Tunnel (HTTPS puerto 443 sin puerto explícito)
          const parts = currentHost.split('.');
          const rootDomain = parts.length >= 2 ? parts.slice(-2).join('.') : currentHost;
          const tenantPort = urlObj.port || '8090';

          // Obtener el prefijo de la app principal si venimos desde hub- o hub
          let appSub = parts[0];
          if (appSub.startsWith('hub-')) {
            appSub = appSub.replace(/^hub-/, '');
          } else if (appSub === 'hub') {
            appSub = 'cloud';
          }

          // Empresa 8090 es la principal/demo
          if (tenantPort === '8090') {
            return `${currentProto}//${appSub}.${rootDomain}`;
          } else {
            // Empresas adicionales en puertos 8091+ mapeadas como ePORT (ej: e8095.gravy-ms.com)
            return `${currentProto}//e${tenantPort}.${rootDomain}`;
          }
        }
      }
    }
    return url;
  } catch (_) {
    return url;
  }
}

interface CompanyAccess {
  access_id: string;
  company_id: string;
  company_name: string;
  company_url: string;
  company_color: string;
  role: string;
  company_email: string;
  company_pass: string;
  modules: string[];
}

let _isLoggingIn = false;

async function doLogin() {
  if (_isLoggingIn) return;
  const email = (getInputVal('login-email') || '').trim();
  const rawPass = $('#login-pass')?.value ?? '';
  const errEl = $('#login-error');
  const errTxt = $('#login-error-text');

  const showError = (msg: string) => {
    if (errTxt) errTxt.textContent = msg;
    else if (errEl) errEl.textContent = msg;
    errEl?.classList.remove('hidden');
  };

  errEl?.classList.add('hidden');

  if (!email || !rawPass) {
    showError('Por favor ingresa tu correo electrónico y contraseña.');
    return;
  }

  // Guardar o borrar correo recordado
  const rememberCheckbox = document.getElementById('login-remember') as HTMLInputElement;
  if (rememberCheckbox && rememberCheckbox.checked) {
    localStorage.setItem('gravy_remembered_email', email);
  } else {
    localStorage.removeItem('gravy_remembered_email');
  }

  _isLoggingIn = true;
  const btn = $('#btn-login');
  if (btn) btn.disabled = true;
  btn.innerHTML = `
    <span class="flex items-center justify-center w-full gap-2">
      <i class="fas fa-spinner fa-spin" aria-hidden="true"></i>
      <span>Ingresando...</span>
    </span>
  `;

  try {
    // 1. Login contra el HUB
    const res = await fetch(`${HUB_URL}/api/collections/hub_users/auth-with-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identity: email, password: rawPass }),
    });

    if (!res.ok) {
      if (res.status === 400) {
        throw new Error('Credenciales incorrectas. Verifica tu correo y contraseña.');
      } else {
        throw new Error(`Error de conexión con el HUB (${res.status}). Intenta nuevamente.`);
      }
    }
    const data = await res.json();
    const hubToken = data.token;
    localStorage.setItem('gravy_hub_token', hubToken);
    if (data.record) {
      const hubLabel = String(data.record.full_name || data.record.name || data.record.username || data.record.email || '').trim();
      if (hubLabel) {
        localStorage.setItem('user_name', hubLabel);
        sessionStorage.setItem('user_name', hubLabel);
        localStorage.setItem('hub_user_name', hubLabel);
      }
    }

    // 2. Obtener empresas asignadas
    const resComp = await fetch(`${HUB_URL}/api/hub/my-companies`, {
      headers: { 'Authorization': `Bearer ${hubToken}` }
    });

    if (!resComp.ok) throw new Error('Error al obtener la lista de empresas asignadas');
    const dataComp = await resComp.json();
    const companies: CompanyAccess[] = dataComp.companies || [];

    if (companies.length === 0) {
      throw new Error('Tu usuario no tiene empresas asignadas en este servidor.');
    }

    // 3. Mostrar selector
    renderCompanySelector(companies);
  } catch (err: any) {
    showError(err.message || 'Error inesperado durante la autenticación');
  } finally {
    _isLoggingIn = false;
    if (btn) btn.disabled = false;
    btn.innerHTML = `<i class="fas fa-arrow-right-to-bracket text-xs"></i> <span id="btn-login-label">Iniciar Sesión</span>`;
  }
}

/**
 * Autenticación federada directa con el motor de PocketBase mediante OAuth2 de Google.
 */
async function loginWithGoogle(): Promise<void> {
  if (_isLoggingIn) return;
  const btn = document.getElementById('btn-google-login') as HTMLButtonElement;
  const originalHtml = btn ? btn.innerHTML : '';
  const errEl = $('#login-error');
  const errTxt = $('#login-error-text');

  const showError = (msg: string) => {
    if (errTxt) errTxt.textContent = msg;
    else if (errEl) errEl.textContent = msg;
    errEl?.classList.remove('hidden');
  };

  errEl?.classList.add('hidden');

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `
      <i class="fas fa-spinner fa-spin text-xs"></i>
      <span>Conectando con Google (PocketBase)...</span>
    `;
  }

  _isLoggingIn = true;

  try {
    // 1. Resolver el endpoint base de PocketBase
    let targetUrl = (window as any).PB_URL || pb.baseUrl || window.location.origin;
    const { port, hostname, protocol } = window.location;
    if (port === '5173' || port === '3000') {
      targetUrl = `${protocol}//${hostname}:8090`;
    }

    const client = new PocketBase(targetUrl);

    // 2. Ejecutar authWithOAuth2 nativo de PocketBase
    let authData: any = null;
    try {
      authData = await client.collection('users').authWithOAuth2({ provider: 'google' });
    } catch (eUsers: any) {
      if (eUsers?.status === 404 || String(eUsers?.message || '').toLowerCase().includes('collection')) {
        authData = await client.collection('hub_users').authWithOAuth2({ provider: 'google' });
      } else {
        throw eUsers;
      }
    }

    if (!authData || !authData.token) {
      throw new Error('No se recibió la sesión OAuth2 desde PocketBase.');
    }

    // 3. Persistir sesión PocketBase en cliente global
    pb.authToken = authData.token;
    pb.currentUser = authData.record;
    localStorage.setItem('pb_token', authData.token);
    localStorage.setItem('pb_user', JSON.stringify(authData.record));

    const userLabel = String(
      authData.record.full_name ||
      authData.record.name ||
      authData.meta?.name ||
      authData.record.username ||
      authData.record.email ||
      'Usuario Google'
    ).trim();

    localStorage.setItem('user_name', userLabel);
    sessionStorage.setItem('user_name', userLabel);

    // 4. Determinar si hay empresas asignadas (HUB) o sesión directa
    let hasCompanySelector = false;
    try {
      const resComp = await fetch(`${targetUrl}/api/hub/my-companies`, {
        headers: { 'Authorization': `Bearer ${authData.token}` }
      });
      if (resComp.ok) {
        const dataComp = await resComp.json();
        const companies: CompanyAccess[] = dataComp.companies || [];
        if (companies.length > 0) {
          localStorage.setItem('gravy_hub_token', authData.token);
          renderCompanySelector(companies);
          hasCompanySelector = true;
        }
      }
    } catch (_) { }

    if (!hasCompanySelector) {
      let activeCo = JSON.parse(localStorage.getItem('gravy_active_company') || '{}');
      if (!activeCo.company_name) {
        activeCo = {
          company_id: 'default',
          company_name: 'GRAVY Core',
          company_url: targetUrl,
          role: authData.record.role || 'admin',
          modules: ['core', 'contabilidad', 'comercial', 'inventarios', 'nomina']
        };
        localStorage.setItem('gravy_active_company', JSON.stringify(activeCo));
      }

      ENABLED_MODULES = new Set(['core', ...(activeCo.modules || ['contabilidad', 'comercial', 'inventarios'])]);
      (window as any).ENABLED_MODULES = ENABLED_MODULES;

      startInactivityTracker();
      showApp();
    }

    if (typeof showToast === 'function') {
      showToast(`Autenticado con éxito: ${userLabel}`, 'success');
    }
  } catch (err: any) {
    console.error('[GRAVY Auth] Error en autenticación con Google:', err);
    let msg = err?.message || 'Error inesperado durante la autenticación';
    if (msg.includes('Failed to authenticate') || msg.includes('cancelled') || msg.includes('closed') || msg.includes('window')) {
      msg = 'Autenticación con Google cancelada o ventana cerrada.';
    } else if (msg.includes('Missing OAuth2') || msg.includes('not enabled') || msg.includes('disabled') || msg.includes('not configured')) {
      msg = 'Google OAuth2 no está habilitado en PocketBase. Configúralo en PocketBase Admin > Settings > Auth providers > Google.';
    }
    showError(msg);
  } finally {
    _isLoggingIn = false;
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = originalHtml;
    }
  }
}

let _currentHubCompanies: CompanyAccess[] = [];

function renderCompanyCards(companiesToRender: CompanyAccess[]): string {
  if (companiesToRender.length === 0) {
    return `
      <div style="grid-column: 1 / -1; padding: 48px 20px; background: var(--bg-elev); border-radius: 16px; border: 1.5px dashed var(--border-soft); text-align: center;">
        <i class="fas fa-building-circle-xmark text-3xl text-slate-300 mb-3 block"></i>
        <h4 style="font-weight: 700; color: var(--text-strong); font-size: 15px; margin-bottom: 4px;">No se encontraron empresas</h4>
        <p style="color: var(--text-muted); font-size: 13px;">No hay razones sociales que coincidan con el término de búsqueda.</p>
      </div>
    `;
  }

  return companiesToRender.map(co => {
    const cardColor = co.company_color || "#9A3DE0";
    const initials = (co.company_name || 'EM')
      .split(' ')
      .slice(0, 2)
      .map(w => w[0])
      .join('')
      .toUpperCase();

    return `
      <div class="company-card" 
           style="background:#FFFFFF;border:1px solid #E5E7EB;border-radius:10px;overflow:hidden;cursor:pointer;transition:border-color 0.18s ease, box-shadow 0.18s ease, transform 0.15s ease;display:flex;flex-direction:column;text-align:left;position:relative;box-shadow:0 1px 3px rgba(0,0,0,0.04)"
           onmouseenter="this.style.transform='translateY(-2px)'; this.style.borderColor='#9A3DE0'; this.style.boxShadow='0 8px 24px -4px rgba(154,61,224,0.18)';"
           onmouseleave="this.style.transform='none'; this.style.borderColor='#E5E7EB'; this.style.boxShadow='0 1px 3px rgba(0,0,0,0.04)';"
           onclick="selectCompany(${JSON.stringify(co).replace(/"/g, '&quot;')})">
        
        <!-- Línea superior con color corporativo -->
        <div style="height:4px;width:100%;background-color:${cardColor}"></div>
        
        <div style="padding:22px;display:flex;flex-direction:column;flex:1">
          <!-- Cabecera de la tarjeta: Avatar de iniciales y Rol -->
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
            <div style="width:36px;height:36px;border-radius:6px;background:${cardColor}15;color:${cardColor};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;border:1px solid ${cardColor}30">
              ${initials}
            </div>
            <span style="font-size:10px;font-weight:700;text-transform:uppercase;color:#5D5D5D;background:#F8F9FA;padding:3px 8px;border-radius:4px;border:1px solid #E5E7EB">
              <i class="fas fa-user-shield text-[9px] mr-1"></i>${co.role}
            </span>
          </div>

          <!-- Razón social -->
          <h3 style="font-size:15px;font-weight:800;color:#1E1E1E;margin:0 0 6px;line-height:1.35;letter-spacing:-0.2px">${co.company_name}</h3>
          
          <!-- Módulos autorizados -->
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:auto;padding-top:14px">
            ${(co.modules || []).map(m => `
              <span style="font-size:9.5px;font-weight:700;color:#9A3DE0;background:#F4E9FE;padding:2px 7px;border-radius:4px;border:1px solid #EBD7FD;text-transform:uppercase">${m}</span>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderCompanySelector(companies: CompanyAccess[]) {
  _currentHubCompanies = companies;
  $$('.screen').forEach(s => { s.classList.remove('active'); s.style.display = 'none'; });

  let selectorScreen = $('#screen-company-select');
  if (!selectorScreen) {
    selectorScreen = document.createElement('div');
    selectorScreen.id = 'screen-company-select';
    selectorScreen.className = 'screen w-full min-h-screen flex items-center justify-center p-4';
    document.body.appendChild(selectorScreen);
  }

  selectorScreen.style.background = '#F8F9FA';
  selectorScreen.style.overflowY = 'auto';

  selectorScreen.innerHTML = `
    <div style="max-width: 1040px; width: 100%; padding: 40px 20px; text-align: center;">
      
      <!-- Encabezado Editorial -->
      <div style="margin-bottom: 32px; animation: fadeIn 0.35s ease">
        <div style="width:52px;height:52px;border-radius:10px;background:#FFFFFF;margin:0 auto 16px;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(0,0,0,0.05);border:1px solid #EAEAEA">
          <img src="/assets/gravy-logo.png" style="width:30px;height:30px;object-fit:contain;" onerror="this.src='/gravy-Icono.ico'">
        </div>
        <h1 style="font-size:26px;font-weight:900;color:#1E1E1E;letter-spacing:-0.4px;margin:0 0 6px">
          GRAVY <span style="color:#9A3DE0">HUB</span>
        </h1>
        <p style="font-size:13px;color:#5D5D5D;margin:0">Selecciona la razón social o empresa con la que trabajarás</p>
      </div>

      <!-- Buscador en tiempo real de empresas -->
      <div class="hub-search-box" style="margin: 0 auto 28px;">
        <div class="relative">
          <i class="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" aria-hidden="true"></i>
          <input type="text" id="hub-company-search" class="hub-search-input"
            style="width:100%;height:44px;padding-left:42px;padding-right:16px;border-radius:8px;border:1px solid #D5D7DA;background:#FFFFFF;color:#1E1E1E;font-size:13px;outline:none;"
            placeholder="Buscar por nombre de empresa o rol..." autocomplete="off">
        </div>
      </div>

      <!-- Grid de Empresas -->
      <div id="hub-companies-grid" style="display:grid;grid-template-columns:repeat(auto-fill, minmax(290px, 1fr));gap:18px;margin-bottom:36px;justify-content:center">
        ${renderCompanyCards(companies)}
      </div>

      <!-- Footer / Desconexión -->
      <div style="animation:fadeIn 0.5s ease;margin-top:16px">
        <button onclick="doHubLogout()" class="inline-flex items-center gap-2 font-bold text-xs py-2 px-4 rounded-lg transition-colors border border-gray-200 hover:bg-gray-100" style="color:#5D5D5D;background:#FFFFFF">
          <i class="fas fa-right-from-bracket"></i> Cerrar sesión de usuario
        </button>
      </div>
    </div>
  `;

  selectorScreen.style.display = 'flex';
  selectorScreen.classList.add('active');

  // Enlazar búsqueda instantánea
  const searchInp = document.getElementById('hub-company-search') as HTMLInputElement;
  const gridEl = document.getElementById('hub-companies-grid');
  if (searchInp && gridEl) {
    searchInp.addEventListener('input', (e: any) => {
      const q = (e.target.value || '').toLowerCase().trim();
      const filtered = _currentHubCompanies.filter(c =>
        (c.company_name || '').toLowerCase().includes(q) ||
        (c.role || '').toLowerCase().includes(q)
      );
      gridEl.innerHTML = renderCompanyCards(filtered);
    });
  }
}

/* -- Control de Inactividad de Sesión ---------------------- */
const INACTIVITY_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutos de inactividad
let _inactivityCheckInterval: any = null;
let _lastActivityTime = Date.now();
let _lastActivitySaveTime = 0;
let _isActivityTrackerBound = false;

function handleUserActivity() {
  const now = Date.now();
  _lastActivityTime = now;
  // Guardar en localStorage máximo 1 vez cada 5 segundos para sincronizar entre pestañas
  if (now - _lastActivitySaveTime > 5000) {
    _lastActivitySaveTime = now;
    localStorage.setItem('gravy_last_activity', String(now));
  }
}

function startInactivityTracker() {
  const now = Date.now();
  _lastActivityTime = now;
  _lastActivitySaveTime = now;
  localStorage.setItem('gravy_last_activity', String(now));

  if (!_isActivityTrackerBound) {
    _isActivityTrackerBound = true;
    const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'click'];
    events.forEach(evt => {
      window.addEventListener(evt, handleUserActivity, { passive: true });
    });
  }

  if (_inactivityCheckInterval) clearInterval(_inactivityCheckInterval);

  _inactivityCheckInterval = setInterval(async () => {
    if (!pb.currentUser || !pb.authToken) return;

    const storedLast = parseInt(localStorage.getItem('gravy_last_activity') || '0', 10);
    const lastActivity = Math.max(_lastActivityTime, storedLast || 0);
    const idleMs = Date.now() - lastActivity;

    if (idleMs >= INACTIVITY_TIMEOUT_MS) {
      console.warn('[GRAVY Auth] Sesión expirada por inactividad:', Math.round(idleMs / 1000), 'segundos.');
      stopInactivityTracker();
      const minutes = Math.max(1, Math.round(idleMs / 60000));
      await doLogout(`Cierre de sesión automático por inactividad (${minutes} min sin movimientos)`);
      setTimeout(() => {
        if (typeof (window as any).showToast === 'function') {
          (window as any).showToast('Tu sesión ha finalizado automáticamente por inactividad.', 'warning');
        }
      }, 200);
    }
  }, 10000); // Evalúa cada 10 segundos
}

function stopInactivityTracker() {
  if (_inactivityCheckInterval) {
    clearInterval(_inactivityCheckInterval);
    _inactivityCheckInterval = null;
  }
}

async function selectCompany(co: CompanyAccess) {
  // Crear overlay de conexión premium
  const loader = document.createElement('div');
  loader.id = 'company-connect-loader';
  loader.style.cssText = 'position:fixed;inset:0;background:rgba(255,255,255,0.88);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;color:var(--text-strong);animation:fadeIn 0.3s ease';
  loader.innerHTML = `
    <div style="width: 50px; height: 50px; border: 4px solid var(--border-soft); border-top-color: ${co.company_color || '#2446B8'}; border-radius: 50%; animation: spin 1s linear infinite; box-shadow: 0 0 24px ${(co.company_color || '#2446B8')}30;"></div>
    <div style="text-align:center">
      <p style="font-size:15px;font-weight:800;margin:0 0 4px;letter-spacing:-0.2px">Estableciendo conexión segura</p>
      <p style="font-size:12px;color:var(--text-muted);margin:0">Conectando con ${co.company_name}...</p>
    </div>
  `;
  document.body.appendChild(loader);

  try {
    // Configurar la URL de PocketBase para la empresa seleccionada
    const resolvedUrl = resolveCompanyUrl(co.company_url);
    (window as any).PB_URL = resolvedUrl;
    pb.baseUrl = resolvedUrl;

    // Iniciar sesión en el Tenant usando Token Exchange (SSO)
    const hubToken = localStorage.getItem('gravy_hub_token') || '';
    const resSso = await fetch(`${resolvedUrl}/api/tenant/auth-via-hub`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hub_token: hubToken })
    });

    if (!resSso.ok) {
      const errData = await resSso.json();
      throw new Error(errData.message || 'Error en la autenticación por token en el tenant');
    }

    const dataSso = await resSso.json();

    // Guardar la sesión local en el cliente personalizado pb
    pb.authToken = dataSso.token;
    pb.currentUser = dataSso.record;
    if (dataSso.record) {
      const uLabel = String(dataSso.record.full_name || dataSso.record.name || dataSso.record.username || dataSso.record.email || '').trim();
      if (uLabel) {
        localStorage.setItem('user_name', uLabel);
        sessionStorage.setItem('user_name', uLabel);
      }
    }

    // Configurar el contexto local
    ENABLED_MODULES = new Set(['core', ...(co.modules || [])]);
    (window as any).ENABLED_MODULES = ENABLED_MODULES;
    localStorage.setItem('gravy_active_company', JSON.stringify(co));
    localStorage.removeItem('active_branch_id');
    localStorage.removeItem('active_cost_center_id');
    if (pb?._catalogCache instanceof Map) pb._catalogCache.clear();
    if (pb?._inFlightListAll instanceof Map) pb._inFlightListAll.clear();
    if (typeof (window as any).clearTabsState === 'function') {
      (window as any).clearTabsState();
    }
    if (typeof (window as any).syncActiveCompanyCache === 'function') {
      (window as any).syncActiveCompanyCache({
        clear: true,
        companyName: co.company_name || '',
        companyNit: (co as any).company_nit || (co as any).nit || '',
        companyAddress: (co as any).company_address || ''
      });
    }

    // Registrar evento de LOGIN en la auditoría
    try {
      const userLabel = pb.currentUser?.name || pb.currentUser?.email || 'Usuario';
      await pb.logAudit(
        'LOGIN',
        'sistema',
        pb.currentUser?.id || '',
        `Inicio de sesión exitoso en ${co.company_name} (${userLabel})`
      );
    } catch (_) { }

    // Iniciar monitoreo de inactividad
    startInactivityTracker();

    // Remover cargador
    document.getElementById('company-connect-loader')?.remove();

    // Mostrar App
    $('#screen-company-select').style.display = 'none';
    showApp();
  } catch (err: any) {
    document.getElementById('company-connect-loader')?.remove();
    showToast('Error conectando a la base de datos de la empresa: ' + err.message, 'error');
  }
}

async function doHubLogout() {
  stopInactivityTracker();
  if (pb.currentUser && pb.authToken) {
    try {
      await pb.logAudit('LOGOUT', 'sistema', pb.currentUser.id || '', 'Cierre de sesión global');
    } catch (_) { }
  }
  pb.logout();
  if (typeof (window as any).syncActiveCompanyCache === 'function') {
    (window as any).syncActiveCompanyCache({ clear: true });
  }
  localStorage.removeItem('gravy_hub_token');
  localStorage.removeItem('gravy_active_company');
  localStorage.removeItem('gravy_last_activity');
  localStorage.removeItem('active_branch_id');
  const compSel = document.getElementById('screen-company-select');
  if (compSel) compSel.style.display = 'none';
  const appSel = document.getElementById('screen-app');
  if (appSel) appSel.style.display = 'none';
  if (typeof (window as any).clearTabsState === 'function') {
    (window as any).clearTabsState();
  }
  showLogin();
}

/* -- Validar que el Hub Token sigue siendo válido ---------- */
async function validateHubToken(hubToken: string): Promise<boolean> {
  try {
    const res = await fetch(`${HUB_URL}/api/hub/my-companies`, {
      headers: { 'Authorization': `Bearer ${hubToken}` }
    });
    return res.ok;
  } catch (_) {
    return false;
  }
}

/* -- Logout de la Empresa (Vuelve al selector o Login) ---- */
async function doLogout(reason: string | Event = 'Cierre de sesión manual') {
  stopInactivityTracker();

  // Normalizar: si se llama como handler de DOM recibe un MouseEvent, no un string
  const reasonStr = typeof reason === 'string' ? reason : 'Cierre de sesión manual';

  // Determinar si es un cierre automático (inactividad) para forzar salida total
  const isAutoLogout = reasonStr.toLowerCase().includes('inactividad');

  if (pb.currentUser && pb.authToken) {
    try {
      await pb.logAudit('LOGOUT', 'sistema', pb.currentUser.id || '', reasonStr);
    } catch (_) { }
  }
  pb.logout();
  if (typeof (window as any).syncActiveCompanyCache === 'function') {
    (window as any).syncActiveCompanyCache({ clear: true });
  }
  localStorage.removeItem('active_branch_id');
  localStorage.removeItem('gravy_last_activity');
  if (typeof (window as any).clearTabsState === 'function') {
    (window as any).clearTabsState();
  }
  const branchSel = document.getElementById('global-branch-selector');
  if (branchSel) branchSel.style.display = 'none';

  // Si el cierre es por inactividad, siempre cerrar la sesión del HUB también
  if (isAutoLogout) {
    console.warn('[GRAVY Auth] Cierre por inactividad — invalidando sesión del HUB.');
    localStorage.removeItem('gravy_hub_token');
    localStorage.removeItem('gravy_active_company');
    const compSel = document.getElementById('screen-company-select');
    if (compSel) compSel.style.display = 'none';
    const appSel = document.getElementById('screen-app');
    if (appSel) appSel.style.display = 'none';
    showLogin();
    return;
  }

  // Cierre manual desde dentro de la empresa: volver al selector si el hub token sigue activo
  const hubToken = localStorage.getItem('gravy_hub_token');
  if (hubToken) {
    const hubValid = await validateHubToken(hubToken);
    if (hubValid) {
      try {
        const resComp = await fetch(`${HUB_URL}/api/hub/my-companies`, {
          headers: { 'Authorization': `Bearer ${hubToken}` }
        });
        if (resComp.ok) {
          const dataComp = await resComp.json();
          renderCompanySelector(dataComp.companies || []);
          const appSel = document.getElementById('screen-app');
          if (appSel) appSel.style.display = 'none';
          return;
        }
      } catch (_) { }
    }
    // Hub token inválido o expirado — limpiar y pedir login
    localStorage.removeItem('gravy_hub_token');
    localStorage.removeItem('gravy_active_company');
  }
  showLogin();
}

/* -- Mostrar pantalla de login ----------------------------- */
function showLogin() {
  $$('.screen').forEach(s => { s.classList.remove('active'); s.style.display = 'none'; });
  const branchSel = document.getElementById('global-branch-selector');
  if (branchSel) branchSel.style.display = 'none';

  const ls = $('#screen-login');
  ls.style.display = 'flex';
  ls.classList.add('active');

  // Recuperar correo recordado
  const savedEmail = localStorage.getItem('gravy_remembered_email') || '';
  const remCheck = document.getElementById('login-remember') as HTMLInputElement;

  // 1. Saludo dinámico contextual
  const hour = new Date().getHours();
  let timeGreeting = 'Buenos días';
  if (hour >= 12 && hour < 19) timeGreeting = 'Buenas tardes';
  else if (hour >= 19 || hour < 5) timeGreeting = 'Buenas noches';

  const greetingTitle = document.getElementById('login-greeting-title');
  const greetingSubtitle = document.getElementById('login-greeting-subtitle');

  if (savedEmail) {
    setInputVal('login-email', savedEmail);
    if (remCheck) remCheck.checked = true;
    if (greetingTitle) greetingTitle.textContent = 'Bienvenido de nuevo';
    if (greetingSubtitle) greetingSubtitle.textContent = 'Ingresa tu contraseña para continuar con tu sesión contable';
    setTimeout(() => $('#login-pass')?.focus(), 80);
  } else {
    setInputVal('login-email', '');
    if (remCheck) remCheck.checked = false;
    if (greetingTitle) greetingTitle.textContent = timeGreeting;
    if (greetingSubtitle) greetingSubtitle.textContent = 'Ingresa tus credenciales para acceder a la plataforma contable';
    setTimeout(() => $('#login-email')?.focus(), 80);
  }

  setInputVal('login-pass', '');
  if ($('#login-pass')) $('#login-pass').value = '';
  $('#login-error')?.classList.add('hidden');

  // 2. Detección y diagnóstico de conectividad (Red Local LAN vs. Nube)
  const host = window.location.hostname || 'localhost';
  const isLocal = host === 'localhost' || host === '127.0.0.1' || /^192\.168\./.test(host) || /^10\./.test(host) || /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(host);
  const connIndicator = document.getElementById('login-conn-indicator');
  const serverUrlEl = document.getElementById('login-server-url');

  if (connIndicator) {
    connIndicator.textContent = isLocal ? 'Red Local (Alta Velocidad)' : 'Conexión Remota (Túnel Cifrado)';
    connIndicator.title = isLocal ? 'Operando directamente en la red local de la empresa' : 'Operando a través de túnel remoto';
  }
  if (serverUrlEl) {
    serverUrlEl.textContent = window.location.host || '127.0.0.1';
  }

  // 3. Vincular detector de Bloq Mayús (Caps Lock)
  const passInput = $('#login-pass') as HTMLInputElement;
  const capsWarning = $('#caps-lock-warning');
  if (passInput && capsWarning && !(passInput as any)._capsBound) {
    (passInput as any)._capsBound = true;
    const updateCaps = (e: KeyboardEvent) => {
      if (e.getModifierState && e.getModifierState('CapsLock')) {
        capsWarning.classList.add('active');
      } else {
        capsWarning.classList.remove('active');
      }
    };
    passInput.addEventListener('keydown', updateCaps);
    passInput.addEventListener('keyup', updateCaps);
    passInput.addEventListener('blur', () => capsWarning.classList.remove('active'));
  }

  // 4. Vincular botón de ayuda o mesa de soporte
  const helpBtn = document.getElementById('btn-login-help');
  if (helpBtn && !(helpBtn as any)._helpBound) {
    (helpBtn as any)._helpBound = true;
    helpBtn.addEventListener('click', () => {
      if (typeof (window as any).showToast === 'function') {
        (window as any).showToast('Para restablecer tu contraseña o solicitar permisos, contacta al Administrador de GRAVY de tu empresa.', 'info');
      } else {
        alert('Para restablecer tu contraseña o solicitar permisos, contacta al Administrador de GRAVY de tu empresa.');
      }
    });
  }
}

/* -- Inicializar selector global de sucursal ----------------- */
async function initGlobalBranchSelector() {
  const selector = document.getElementById('global-branch-selector') as HTMLSelectElement;
  if (!selector) return;

  const user = pb.currentUser;
  if (!user) {
    selector.style.display = 'none';
    return;
  }

  try {
    // 1. Obtener todas las sucursales activas (ignoramos el filtro dinámico de sucursal en la query)
    const allBranches = await pb.listAll('branches', { filter: 'active=true', ignoreBranch: true });

    // 2. Filtrar por allowed_branches si existe restricción
    let allowedBranches = allBranches;
    if (user.allowed_branches && user.allowed_branches.length > 0) {
      allowedBranches = allBranches.filter((b: any) => user.allowed_branches.includes(b.id));
    }

    // 3. Limpiar y rellenar selector
    selector.innerHTML = '';

    // Si no hay restricción de usuario (o es admin/superadmin/contador), se añade "TODAS"
    const hasRestriction = user.allowed_branches && user.allowed_branches.length > 0;
    const isAdmin = ['superadmin', 'admin', 'contador'].includes(user.role);

    if (!hasRestriction || isAdmin) {
      const optAll = document.createElement('option');
      optAll.value = 'TODAS';
      optAll.textContent = 'TODAS LAS SUCURSALES';
      selector.appendChild(optAll);
    }

    allowedBranches.forEach((b: any) => {
      const opt = document.createElement('option');
      opt.value = b.id;
      opt.textContent = `${b.code} - ${b.name}`;
      selector.appendChild(opt);
    });

    // 4. Determinar selección activa (priorizando sucursal predefinida del usuario)
    let activeBranchId = localStorage.getItem('active_branch_id');

    // Validar que la opción guardada sea válida
    const options = Array.from(selector.options).map(o => o.value);
    if (!activeBranchId || !options.includes(activeBranchId)) {
      if (user.default_branch_id && options.includes(user.default_branch_id)) {
        activeBranchId = user.default_branch_id;
      } else if (options.length > 0) {
        activeBranchId = options[0];
      } else {
        activeBranchId = 'TODAS';
      }
      localStorage.setItem('active_branch_id', activeBranchId);
    }

    selector.value = activeBranchId;
    selector.style.display = 'inline-block';

    // 5. Enlazar evento de cambio
    selector.onchange = (e: any) => {
      const newVal = e.target.value;
      localStorage.setItem('active_branch_id', newVal);

      // Recargar la pantalla actual para refrescar los datos bajo el nuevo filtro
      const curPage = (window as any).currentPage || 'dashboard';
      if (typeof (window as any).navigate === 'function') {
        (window as any).navigate(curPage);
      }
    };

  } catch (err) {
    console.error('[GRAVY] Error inicializando selector de sucursales:', err);
    selector.style.display = 'none';
  }
}

/* -- Inicializar selector global de centros de costo ----------------- */
async function initGlobalCostCenterSelector() {
  const selector = document.getElementById('global-cost-center-selector') as HTMLSelectElement;
  if (!selector) return;

  const user = pb.currentUser;
  if (!user) {
    selector.style.display = 'none';
    return;
  }

  try {
    const allCC = await pb.listAll('cost_centers', { filter: 'active=true', sort: 'code', ignoreCostCenter: true });
    selector.innerHTML = '';

    const optAll = document.createElement('option');
    optAll.value = 'TODOS';
    optAll.textContent = 'TODOS LOS CENTROS DE COSTO';
    selector.appendChild(optAll);

    allCC.forEach((cc: any) => {
      const opt = document.createElement('option');
      opt.value = cc.id;
      opt.textContent = `${cc.code} - ${cc.name}`;
      selector.appendChild(opt);
    });

    let activeCostCenterId = localStorage.getItem('active_cost_center_id');
    const options = Array.from(selector.options).map(o => o.value);
    if (!activeCostCenterId || !options.includes(activeCostCenterId)) {
      activeCostCenterId = 'TODOS';
      localStorage.setItem('active_cost_center_id', activeCostCenterId);
    }

    selector.value = activeCostCenterId;
    selector.style.display = 'inline-block';

    selector.onchange = (e: any) => {
      const newVal = e.target.value;
      localStorage.setItem('active_cost_center_id', newVal);
      const curPage = (window as any).currentPage || 'dashboard';
      if (typeof (window as any).navigate === 'function') {
        (window as any).navigate(curPage);
      }
    };
  } catch (err) {
    console.error('[GRAVY] Error inicializando selector de centros de costo:', err);
    selector.style.display = 'none';
  }
}

/* -- Mostrar app principal --------------------------------- */
async function showApp() {
  const user = pb.currentUser;
  if (!user) { showLogin(); return; }

  // Verificar si la sesión previa ya superó el tiempo límite de inactividad
  const storedLast = parseInt(localStorage.getItem('gravy_last_activity') || '0', 10);
  if (storedLast > 0 && (Date.now() - storedLast) >= INACTIVITY_TIMEOUT_MS) {
    const minutes = Math.max(1, Math.round((Date.now() - storedLast) / 60000));
    console.warn('[GRAVY Auth] Sesión expirada por inactividad al iniciar la app.');
    await doLogout(`Cierre de sesión automático por inactividad al reabrir (${minutes} min sin movimientos)`);
    setTimeout(() => {
      if (typeof (window as any).showToast === 'function') {
        (window as any).showToast('Tu sesión anterior caducó por inactividad.', 'warning');
      }
    }, 200);
    return;
  }

  // Iniciar monitoreo de inactividad
  startInactivityTracker();

  // Recuperar licencias locales y configurar URL del servidor
  await loadLicenses();
  const activeCompany = JSON.parse(localStorage.getItem('gravy_active_company') || '{}');
  if (activeCompany && activeCompany.company_url) {
    const resolvedUrl = resolveCompanyUrl(activeCompany.company_url);
    (window as any).PB_URL = resolvedUrl;
    pb.baseUrl = resolvedUrl;
  }

  try {
    const decVal = await (window as any).API?.getSetting('decimal_places');
    if (decVal !== undefined && decVal !== '' && typeof (window as any).setDecimalPlaces === 'function') {
      (window as any).setDecimalPlaces(decVal);
    }
  } catch (_) { }

  // Actualizar navbar dropdown
  if ($('#navbar-username')) $('#navbar-username').textContent = user.full_name || user.email;
  if ($('#dropdown-username')) $('#dropdown-username').textContent = user.full_name || user.email;
  if ($('#dropdown-role')) $('#dropdown-role').textContent = roleLabel(user.role ?? 'viewer');
  if ($('#navbar-avatar')) $('#navbar-avatar').textContent = (user.full_name || user.email).charAt(0).toUpperCase();

  // El superadmin del tenant es superadmin del HUB
  if (activeCompany.role === 'admin' && user.email === 'admin@gravy.local') {
    // Override temporal de rol visual si es el superadmin global
    // (el backend valida permisos de todos modos, esto es visual)
  }

  // Aplicar visibilidad de módulos según licencia + rol
  applyModuleVisibility();

  // Inicializar selectores globales de sucursal y centros de costo
  await initGlobalBranchSelector();
  await initGlobalCostCenterSelector();

  // Topbar
  $('#topbar-company').textContent = activeCompany.company_name || 'GRAVY';
  $('#topbar-date').textContent = new Date().toLocaleDateString('es-CO', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  if (typeof (window as any).syncActiveCompanyCache === 'function') {
    (window as any).syncActiveCompanyCache({
      clear: true,
      companyName: activeCompany.company_name || '',
      companyNit: activeCompany.company_nit || activeCompany.nit || '',
      companyAddress: activeCompany.company_address || ''
    });
  }

  // Hidratar en segundo plano los datos reales de la empresa desde settings del tenant activo
  (async () => {
    try {
      const apiObj = (window as any).API;
      if (!apiObj || typeof apiObj.getSetting !== 'function') return;
      const [cName, cNit, cDv, cAddr, cCity, cCountry] = await Promise.all([
        apiObj.getSetting('company_name').catch(() => ''),
        apiObj.getSetting('company_nit').catch(() => ''),
        apiObj.getSetting('company_dv').catch(() => ''),
        apiObj.getSetting('company_address').catch(() => ''),
        apiObj.getSetting('company_city').catch(() => ''),
        apiObj.getSetting('company_country').catch(() => ''),
      ]);
      const finalName = String(cName || activeCompany.company_name || '').trim();
      let finalNit = String(cNit || activeCompany.company_nit || activeCompany.nit || '').trim();
      const dvStr = String(cDv || '').trim();
      if (finalNit && dvStr && !finalNit.includes('-')) {
        finalNit = `${finalNit}-${dvStr}`;
      }
      const finalAddress = [cAddr, cCity, cCountry]
        .map((v: any) => String(v || '').trim())
        .filter(Boolean)
        .join(' · ');
      if (typeof (window as any).syncActiveCompanyCache === 'function') {
        (window as any).syncActiveCompanyCache({
          companyName: finalName,
          companyNit: finalNit,
          companyAddress: finalAddress,
        });
      }
      if (finalName && $('#topbar-company')) {
        $('#topbar-company').textContent = finalName;
      }
    } catch (_) { }
  })();

  // Apply user topbar color
  const topbarEl = document.querySelector('.topbar') as HTMLElement;
  if (topbarEl) {
    if (user.topbar_color) {
      topbarEl.style.background = user.topbar_color;
    } else {
      topbarEl.style.background = '';
    }
  }

  // Ocultar login, mostrar app
  $$('.screen').forEach(s => { s.classList.remove('active'); s.style.display = 'none'; });
  const appEl = $('#screen-app');
  if (appEl) {
    appEl.style.display = 'flex';
    appEl.classList.add('active');
    const userRole = user.role || 'viewer';
    appEl.setAttribute('data-role', userRole);
    document.body.setAttribute('data-role', userRole);
    if (typeof (window as any).initRoleBottomNav === 'function') {
      (window as any).initRoleBottomNav(userRole);
    }
  }

  // Cargar alertas de vencimientos de forma global al iniciar
  if (typeof (window as any).checkUpcomingVencimientos === 'function') {
    (window as any).checkUpcomingVencimientos();
  }

  if (typeof (window as any).restoreTabsState === 'function') {
    const restored = (window as any).restoreTabsState();
    if (!restored) {
      navigate('dashboard', true);
    }
  } else {
    navigate('dashboard', true);
  }
}

/* -- Toggle contraseña visible ----------------------------- */
function togglePassVisibility() {
  const inp = $('#login-pass');
  const icon = $('#btn-toggle-pass')?.querySelector('i');
  if (!inp) return;
  if (inp.type === 'password') {
    inp.type = 'text';
    if (icon) { icon.className = 'fas fa-eye-slash'; }
  } else {
    inp.type = 'password';
    if (icon) { icon.className = 'fas fa-eye'; }
  }
}

/* -- Control de Sesión Única y Conexión -------------------- */
let _connCheckInterval: any = null;
let _isDisplacedModalOpen = false;

function showSessionDisplacedModal(info?: { message?: string; ip?: string; time?: string }) {
  if (_isDisplacedModalOpen || document.getElementById('modal-session-displaced')) return;
  _isDisplacedModalOpen = true;

  // Detener inmediatamente monitoreo de inactividad y heartbeat
  stopInactivityTracker();
  if (_connCheckInterval) {
    clearInterval(_connCheckInterval);
    _connCheckInterval = null;
  }

  // Desactivar token en memoria para cortar peticiones subsecuentes
  pb.authToken = null;
  pb.currentUser = null;

  const modal = document.createElement('div');
  modal.id = 'modal-session-displaced';
  modal.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 99999999;
    background: rgba(15, 23, 42, 0.78);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: fadeIn 0.25s ease-out;
  `;

  const msg = info?.message || 'Tu sesión en este equipo ha sido cerrada automáticamente porque tu cuenta ha iniciado sesión en otro equipo de la red.';
  const currentIp = info?.ip || localStorage.getItem('gravy_last_known_ip') || '';
  const currentTime = info?.time || new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  modal.innerHTML = `
    <div style="
      max-width: 490px;
      width: 100%;
      background: #FFFFFF;
      border-radius: 24px;
      box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(239, 68, 68, 0.2);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      text-align: center;
      font-family: inherit;
    ">
      <div style="background: linear-gradient(135deg, #EF4444 0%, #B91C1C 100%); padding: 28px 24px; color: #FFFFFF;">
        <div style="
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 14px;
          font-size: 28px;
          box-shadow: 0 4px 14px rgba(0,0,0,0.15);
        ">
          <i class="fas fa-shield-halved"></i>
        </div>
        <h2 style="font-size: 21px; font-weight: 800; margin: 0; letter-spacing: -0.4px;">
          Sesión Cerrada en este Equipo
        </h2>
        <p style="font-size: 13px; margin: 6px 0 0; opacity: 0.92; font-weight: 500;">
          Control de Concurrencia e Integridad Contable
        </p>
      </div>

      <div style="padding: 28px 24px; display: flex; flex-direction: column; gap: 16px;">
        <p style="font-size: 14px; color: #334155; line-height: 1.55; margin: 0;">
          ${msg}
        </p>

        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 14px; padding: 14px 16px; text-align: left; font-size: 13px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
            <span style="color: #64748B; font-weight: 600;"><i class="fas fa-clock mr-1"></i> Detectado a las:</span>
            <span style="color: #0F172A; font-weight: 700;">${currentTime}</span>
          </div>
          ${currentIp ? `
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span style="color: #64748B; font-weight: 600;"><i class="fas fa-network-wired mr-1"></i> Estación / IP:</span>
            <span style="color: #0F172A; font-weight: 700; font-family: monospace;">${currentIp}</span>
          </div>` : ''}
        </div>

        <div style="background: #FEF2F2; border: 1px solid #FEE2E2; border-radius: 12px; padding: 12px 14px; text-align: left; font-size: 12px; color: #991B1B; line-height: 1.45;">
          <i class="fas fa-info-circle mr-1"></i>
          Para salvaguardar la consistencia de comprobantes, turnos de caja y existencias en bodega, solo se permite <strong>una sesión activa simultánea por usuario</strong>.
        </div>

        <button id="btn-session-displaced-ack" style="
          width: 100%;
          background: #0F172A;
          color: #FFFFFF;
          border: none;
          padding: 13px 20px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
          margin-top: 6px;
        " onmouseover="this.style.background='#1E293B'" onmouseout="this.style.background='#0F172A'">
          <i class="fas fa-arrow-right-to-bracket"></i>
          Entendido, Ir a Iniciar Sesión
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const btnAck = document.getElementById('btn-session-displaced-ack');
  if (btnAck) {
    btnAck.onclick = () => {
      _isDisplacedModalOpen = false;
      modal.remove();

      // Limpiar por completo el almacenamiento de sesión
      localStorage.removeItem('pb_token');
      localStorage.removeItem('pb_user');
      localStorage.removeItem('gravy_hub_token');
      localStorage.removeItem('gravy_active_company');
      localStorage.removeItem('gravy_last_activity');
      localStorage.removeItem('active_branch_id');
      localStorage.removeItem('active_cost_center_id');
      localStorage.removeItem('gravy_active_session_id');

      if (typeof (window as any).clearTabsState === 'function') {
        (window as any).clearTabsState();
      }

      const compSel = document.getElementById('screen-company-select');
      if (compSel) compSel.style.display = 'none';
      const appSel = document.getElementById('screen-app');
      if (appSel) appSel.style.display = 'none';

      showLogin();
    };
  }
}

// Listener para eventos de sesión revocada/expirada emitidos desde api.ts
if (typeof window !== 'undefined') {
  window.addEventListener('gravy:session-expired', (evt: any) => {
    const detail = evt?.detail || {};
    showSessionDisplacedModal({
      message: detail.message,
    });
  });
}

function startConnCheck() {
  if (_connCheckInterval) clearInterval(_connCheckInterval);
  _connCheckInterval = setInterval(async () => {
    // 1. Verificación básica de estado de red
    const online = await pb.ping();
    const ind = $('#conn-indicator');
    if (ind) {
      const dot = ind.querySelector('div');
      const label = ind.querySelector('span');
      if (online) {
        if (dot) dot.className = 'w-2 h-2 rounded-full bg-green-400';
        if (label) label.textContent = 'En linea';
      } else {
        if (dot) dot.className = 'w-2 h-2 rounded-full bg-red-400';
        if (label) label.textContent = 'Sin conexion';
      }
    }

    // 2. Heartbeat autenticado si hay usuario conectado
    if (online && pb.authToken && pb.currentUser && !_isDisplacedModalOpen) {
      try {
        const hbData = await (pb as any).sessionHeartbeat();
        if (hbData) {
          if (hbData.last_login_ip) {
            localStorage.setItem('gravy_last_known_ip', hbData.last_login_ip);
          }
          if (hbData.active_session_id) {
            localStorage.setItem('gravy_active_session_id', hbData.active_session_id);
          }
        }
      } catch (err: any) {
        if (err?.status === 401) {
          console.warn('[GRAVY Session] Sesión invalidada en el backend:', err);
          showSessionDisplacedModal({
            message: err?.message || 'Tu sesión ha sido revocada porque se inició sesión en otro equipo de la red.'
          });
        }
      }
    }
  }, 15000);
}

// --- VITE MIGRATION GLOBALS ---
(window as any).can = can;
(window as any).PERMISSIONS = PERMISSIONS;
(window as any).showLogin = showLogin;
(window as any).requireRole = requireRole;
(window as any).doLogout = doLogout;
(window as any).startConnCheck = startConnCheck;
(window as any).doLogin = doLogin;
(window as any).showApp = showApp;
(window as any).togglePassVisibility = togglePassVisibility;
(window as any).selectCompany = selectCompany;
(window as any).doHubLogout = doHubLogout;
(window as any)._connCheckInterval = _connCheckInterval;
(window as any).ENABLED_MODULES = ENABLED_MODULES;
(window as any).hasModule = hasModule;
(window as any).loadLicenses = loadLicenses;
(window as any).enableModule = enableModule;
(window as any).disableModule = disableModule;
(window as any).applyModuleVisibility = applyModuleVisibility;
(window as any).HUB_URL = HUB_URL;
(window as any).initGlobalBranchSelector = initGlobalBranchSelector;
(window as any).resolveCompanyUrl = resolveCompanyUrl;
(window as any).startInactivityTracker = startInactivityTracker;
(window as any).stopInactivityTracker = stopInactivityTracker;
(window as any).INACTIVITY_TIMEOUT_MS = INACTIVITY_TIMEOUT_MS;
(window as any).showSessionDisplacedModal = showSessionDisplacedModal;
(window as any).loginWithGoogle = loginWithGoogle;


