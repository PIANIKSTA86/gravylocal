/**
 * GRAVY v2.0 — superadmin.ts
 * Panel exclusivo para el rol "superadmin" (Gestión del Sistema).
 */

'use strict';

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
    if (sub === 'domestiko' || sub === 'app' || sub === 'hub' || sub === 'cloud' || sub === 'sistema' || sub === 'erp') {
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

async function renderSuperadmin(container: HTMLElement): Promise<void> {
  const getContainer = (window as any).getPageContainer || ((x: any, k: string) => x || document.getElementById('tab-pane-' + k));
  container = getContainer(container, 'superadmin');
  if (!container) return;

  const role = pb?.currentUser?.role ?? 'viewer';
  if (role !== 'superadmin') {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center anim-fade" style="min-height:60vh;gap:16px">
        <i class="fas fa-shield-halved" style="font-size:40px;color:#EF4444"></i>
        <p class="font-bold" style="color:#374151">Acceso Denegado</p>
        <p class="text-sm" style="color:#9CA3AF">El panel SuperAdministrador es exclusivo para los gestores del sistema GRAVY.</p>
        <button class="btn btn-outline" onclick="navigate('dashboard')"><i class="fas fa-house"></i> Volver</button>
      </div>`;
    return;
  }

  container.innerHTML = `
    <div class="anim-slide-up" id="superadmin-root">
      <!-- Header -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap;gap:12px;background:#1e1e2d;color:white;padding:24px;border-radius:16px;">
        <div style="display:flex;align-items:center;gap:16px">
          <div style="width:50px;height:50px;border-radius:12px;background:linear-gradient(135deg,#7C3AED,#2446B8);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 16px rgba(36,70,184,0.3)">
            <i class="fas fa-crown" style="font-size:24px;color:white"></i>
          </div>
          <div>
            <h2 style="font-size:22px;font-weight:800;margin-bottom:4px;letter-spacing:-0.5px">Panel SuperAdmin</h2>
            <p style="font-size:13px;color:#a0a0b8;margin:0">Gestión global de la instancia GRAVY</p>
          </div>
        </div>
        <div style="display:flex;gap:10px">
          <button class="btn" style="background:rgba(255,255,255,0.1);color:white;border:1px solid rgba(255,255,255,0.2)" onclick="(window.reloadTab ? window.reloadTab('superadmin') : renderSuperadmin())">
            <i class="fas fa-rotate-right"></i> Refrescar
          </button>
        </div>
      </div>

      <!-- Navigation Tabs -->
      <div style="display:flex;gap:4px;margin-bottom:24px;border-bottom:2px solid #E5E7EB;padding-bottom:0">
        <button class="sa-tab active" data-tab="empresas" style="padding:12px 20px;font-weight:700;font-size:14px;color:#2446B8;border-bottom:3px solid #2446B8;margin-bottom:-2px;background:none;border-top:none;border-left:none;border-right:none;cursor:pointer"><i class="fas fa-building mr-2"></i>Empresas</button>
        <button class="sa-tab" data-tab="sesiones" style="padding:12px 20px;font-weight:600;font-size:14px;color:#6B7280;border-bottom:3px solid transparent;margin-bottom:-2px;background:none;border-top:none;border-left:none;border-right:none;cursor:pointer"><i class="fas fa-users-viewfinder mr-2"></i>Usuarios Activos <span id="sa-tab-online-badge" style="display:inline-block;padding:2px 7px;font-size:11px;font-weight:800;border-radius:20px;background:#ECFDF5;color:#10B981;margin-left:6px">0</span></button>
        <button class="sa-tab" data-tab="licencias" style="padding:12px 20px;font-weight:600;font-size:14px;color:#6B7280;border-bottom:3px solid transparent;margin-bottom:-2px;background:none;border-top:none;border-left:none;border-right:none;cursor:pointer"><i class="fas fa-key mr-2"></i>Licencias</button>
        <button class="sa-tab" data-tab="sistema" style="padding:12px 20px;font-weight:600;font-size:14px;color:#6B7280;border-bottom:3px solid transparent;margin-bottom:-2px;background:none;border-top:none;border-left:none;border-right:none;cursor:pointer"><i class="fas fa-server mr-2"></i>Sistema</button>
      </div>

      <!-- Tab Contents -->
      <div id="sa-tab-empresas" class="sa-tab-content">
        <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:24px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
            <h3 style="font-size:16px;font-weight:700;color:#111827">Información de la Empresa Actual</h3>
            <span style="font-size:11px;font-weight:700;padding:4px 10px;background:#ECFDF5;color:#10B981;border-radius:20px"><i class="fas fa-check-circle mr-1"></i>Instancia Activa</span>
          </div>
          <div id="sa-company-info" style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
            <div style="font-size:14px;color:#6B7280"><i class="fas fa-spinner fa-spin"></i> Cargando datos...</div>
          </div>
          
          <!-- Directorio de Empresas Locales en el HUB -->
          <div id="sa-hub-companies" style="margin-top:28px;border-top:1px solid #F3F4F6;padding-top:24px">
            <h4 style="font-size:14px;font-weight:700;color:#111827;margin-bottom:12px"><i class="fas fa-folder-tree mr-2" style="color:#2446B8"></i>Empresas en la Instancia Local</h4>
            <div style="font-size:13px;color:#6B7280"><i class="fas fa-spinner fa-spin"></i> Cargando empresas...</div>
          </div>
          
          <div style="margin-top:28px;padding:16px;background:#F9FAFB;border:1px dashed #D1D5DB;border-radius:12px;display:flex;justify-content:space-between;align-items:center">
            <div>
              <h4 style="font-size:13px;font-weight:700;color:#4B5563;margin-bottom:4px"><i class="fas fa-plus-circle mr-2"></i>Aprovisionamiento Multiempresa</h4>
              <p style="font-size:12px;color:#6B7280;margin:0">Crea una nueva base de datos totalmente aislada (nuevo puerto y directorios).</p>
            </div>
            <button class="btn btn-primary" onclick="showCreateCompanyModal()"><i class="fas fa-plus mr-2"></i>Nueva Empresa</button>
          </div>
        </div>
      </div>
      
      <!-- Modal Nueva Empresa Rediseñado Premium -->
      <div id="sa-create-company-modal" style="display:none;position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(5,8,20,0.5);backdrop-filter:blur(8px);z-index:9999;align-items:center;justify-content:center;animation:fadeIn 0.3s ease">
        <div style="background:white;border-radius:24px;border:1px solid rgba(0,0,0,0.08);width:90%;max-width:550px;padding:32px;box-shadow:0 25px 50px -12px rgba(0, 0, 0, 0.25);animation:slideInUp 0.3s ease">
          
          <!-- Header -->
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;border-bottom:1px solid #F3F4F6;padding-bottom:16px">
            <div style="width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg,#7C3AED,#2446B8);display:flex;align-items:center;justify-content:center;color:white;box-shadow:0 4px 10px rgba(36,70,184,0.2)">
              <i class="fas fa-building" style="font-size:18px"></i>
            </div>
            <div>
              <h3 style="font-size:18px;font-weight:800;color:#111827;margin:0">Aprovisionar Empresa</h3>
              <p style="font-size:12px;color:#6B7280;margin:0">Crea una instancia aislada y asocia un Administrador.</p>
            </div>
          </div>

          <!-- Campos de Empresa -->
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
            <div class="form-group" style="margin:0">
              <label class="form-label" style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.5px">Razón Social</label>
              <input type="text" id="new-comp-name" class="form-input w-full" placeholder="Ej: Mi Empresa S.A.S." style="border-radius:10px;padding:10px 14px">
            </div>
            <div class="form-group" style="margin:0">
              <label class="form-label" style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.5px">NIT / Identificación</label>
              <input type="text" id="new-comp-nit" class="form-input w-full" placeholder="Ej: 900.123.456-7" style="border-radius:10px;padding:10px 14px">
            </div>
          </div>

          <!-- Color Picker y Vista Previa -->
          <div style="display:grid;grid-template-columns:140px 1fr;gap:16px;margin-bottom:16px;align-items:center">
            <div class="form-group" style="margin:0">
              <label class="form-label" style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.5px">Tema de Marca</label>
              <input type="color" id="new-comp-color" value="#2446B8" class="w-full" style="height:44px;border-radius:10px;border:1px solid #D1D5DB;cursor:pointer;padding:2px" oninput="document.getElementById('new-comp-preview-badge').style.backgroundColor = this.value; document.getElementById('new-comp-preview-stripe').style.backgroundColor = this.value;">
            </div>
            <div id="new-comp-preview-card" style="border:1px solid #E5E7EB;border-radius:12px;background:#F9FAFB;padding:12px;display:flex;align-items:center;gap:12px;height:44px;margin-top:18px">
              <div id="new-comp-preview-stripe" style="width:6px;height:24px;border-radius:3px;background:#2446B8;transition:background 0.2s"></div>
              <div>
                <span id="new-comp-preview-badge" style="font-size:11px;font-weight:700;padding:2px 8px;background:#2446B8;color:white;border-radius:20px;transition:background 0.2s">Previsualizar Marca</span>
              </div>
            </div>
          </div>

          <!-- Credenciales Administrador -->
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;border-top:1px solid #F3F4F6;padding-top:16px">
            <div class="form-group" style="margin:0">
              <label class="form-label" style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.5px">Clave Administrador</label>
              <input type="password" id="new-comp-admin-pass" class="form-input w-full" placeholder="Mínimo 8 caracteres" style="border-radius:10px;padding:10px 14px">
            </div>
            <div class="form-group" style="margin:0">
              <label class="form-label" style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.5px">Confirmar Clave</label>
              <input type="password" id="new-comp-admin-pass2" class="form-input w-full" placeholder="Repite contraseña" style="border-radius:10px;padding:10px 14px">
            </div>
          </div>

          <!-- Módulos en Cuadrícula Visual -->
          <div class="form-group" style="margin-bottom:20px">
            <label class="form-label" style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.5px;display:block;margin-bottom:10px">Módulos Iniciales</label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-height:260px;overflow-y:auto;padding-right:4px">
              
              <!-- Card Contabilidad -->
              <div class="sa-module-choice" style="border:2px solid #2446B8;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:#F0F4FF;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="contabilidad" checked style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(36,70,184,0.1);display:flex;align-items:center;justify-content:center;color:#2446B8;flex-shrink:0"><i class="fas fa-calculator"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Contabilidad</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Balances, DIAN, impuestos</p>
                </div>
              </div>

              <!-- Card Comercial -->
              <div class="sa-module-choice" style="border:2px solid #2446B8;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:#F0F4FF;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="comercial" checked style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(12,114,143,0.1);display:flex;align-items:center;justify-content:center;color:#0C728F;flex-shrink:0"><i class="fas fa-store"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Comercial</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Ventas, facturación, POS</p>
                </div>
              </div>

              <!-- Card Inventarios -->
              <div class="sa-module-choice" style="border:2px solid #2446B8;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:#F0F4FF;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="inventarios" checked style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(16,185,129,0.1);display:flex;align-items:center;justify-content:center;color:#10B981;flex-shrink:0"><i class="fas fa-warehouse"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Inventarios</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Stock, lotes, kardex</p>
                </div>
              </div>

              <!-- Card Tesorería -->
              <div class="sa-module-choice" style="border:2px solid #2446B8;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:#F0F4FF;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="tesoreria" checked style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(245,158,11,0.1);display:flex;align-items:center;justify-content:center;color:#F59E0B;flex-shrink:0"><i class="fas fa-landmark"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Tesorería</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Recaudos, egresos, bancos</p>
                </div>
              </div>

              <!-- Card Importaciones -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="importaciones" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(2,132,199,0.1);display:flex;align-items:center;justify-content:center;color:#0284C7;flex-shrink:0"><i class="fas fa-ship"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Importaciones</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Comercio exterior y contenedores</p>
                </div>
              </div>

              <!-- Card Logística -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="logistica" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(59,130,246,0.1);display:flex;align-items:center;justify-content:center;color:#3B82F6;flex-shrink:0"><i class="fas fa-truck-fast"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Logística</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Embalaje, despachos y rutas</p>
                </div>
              </div>

              <!-- Card CRM (Ventas) [Especial] -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="crm" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(236,72,153,0.1);display:flex;align-items:center;justify-content:center;color:#EC4899;flex-shrink:0"><i class="fas fa-funnel-dollar"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Seguimiento CRM <span style="font-size:9px;color:#EC4899;background:#FDF2F8;padding:1px 4px;border-radius:4px">Especial</span></p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Pipeline comercial dinámico</p>
                </div>
              </div>

              <!-- Card Tienda Virtual [Especial] -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="tienda-virtual" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(20,184,166,0.1);display:flex;align-items:center;justify-content:center;color:#14B8A6;flex-shrink:0"><i class="fas fa-basket-shopping"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Tienda Virtual <span style="font-size:9px;color:#EC4899;background:#FDF2F8;padding:1px 4px;border-radius:4px">Especial</span></p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Catálogo web y e-commerce</p>
                </div>
              </div>

              <!-- Card Spa Mascotas [Especial] -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="spa" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(244,63,94,0.1);display:flex;align-items:center;justify-content:center;color:#F43F5E;flex-shrink:0"><i class="fas fa-dog"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Spa Mascotas <span style="font-size:9px;color:#EC4899;background:#FDF2F8;padding:1px 4px;border-radius:4px">Especial</span></p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Veterinaria y peluquería</p>
                </div>
              </div>

              <!-- Card Spa Belleza [Especial] -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="spa-belleza" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(236,72,153,0.1);display:flex;align-items:center;justify-content:center;color:#EC4899;flex-shrink:0"><i class="fas fa-spa"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Spa Belleza <span style="font-size:9px;color:#EC4899;background:#FDF2F8;padding:1px 4px;border-radius:4px">Especial</span></p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Estética y cosmetología</p>
                </div>
              </div>

              <!-- Card Construcción -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="construccion" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(217,119,6,0.1);display:flex;align-items:center;justify-content:center;color:#D97706;flex-shrink:0"><i class="fas fa-helmet-safety"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Construcción</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Obras, APU, Actas y AIU</p>
                </div>
              </div>

              <!-- Card Nómina -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="nomina" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(127,124,255,0.1);display:flex;align-items:center;justify-content:center;color:#7C3AED;flex-shrink:0"><i class="fas fa-id-card"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Nómina</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Empleados, liquidación</p>
                </div>
              </div>

              <!-- Card Copropiedades -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="copropiedades" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(245,158,11,0.1);display:flex;align-items:center;justify-content:center;color:#F59E0B;flex-shrink:0"><i class="fas fa-city"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Copropiedades</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">PH, expensas, cartera</p>
                </div>
              </div>

              <!-- Card Activos Fijos -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="activos_fijos" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(16,185,129,0.1);display:flex;align-items:center;justify-content:center;color:#10B981;flex-shrink:0"><i class="fas fa-boxes-stacked"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Activos Fijos</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Depreciación, inventario QR</p>
                </div>
              </div>

              <!-- Card Conciliación Bancaria -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="conciliacion" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(99,102,241,0.1);display:flex;align-items:center;justify-content:center;color:#6366F1;flex-shrink:0"><i class="fas fa-scale-balanced"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Conciliación</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Cotejo extractos bancarios</p>
                </div>
              </div>

              <!-- Card NIIF (IFRS) -->
              <div class="sa-module-choice" style="border:2px solid #E5E7EB;border-radius:12px;padding:10px;cursor:pointer;display:flex;align-items:center;gap:10px;background:white;transition:all 0.2s" onclick="const cb = this.querySelector('input'); cb.checked = !cb.checked; this.style.borderColor = cb.checked ? '#2446B8' : '#E5E7EB'; this.style.backgroundColor = cb.checked ? '#F0F4FF' : 'white';">
                <input type="checkbox" class="new-comp-mod" value="niif" style="display:none">
                <div style="width:30px;height:30px;border-radius:8px;background:rgba(36,70,184,0.1);display:flex;align-items:center;justify-content:center;color:#2446B8;flex-shrink:0"><i class="fas fa-calculator"></i></div>
                <div>
                  <p style="font-size:12px;font-weight:700;margin:0;color:#111827">Normas NIIF</p>
                  <p style="font-size:10px;color:#6B7280;margin:0">Políticas y NIIF 16</p>
                </div>
              </div>

            </div>
          </div>

          <!-- Acciones -->
          <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:24px;border-top:1px solid #F3F4F6;padding-top:16px">
            <button class="btn btn-outline" style="border-radius:10px" onclick="document.getElementById('sa-create-company-modal').style.display='none'">Cancelar</button>
            <button class="btn btn-primary" id="btn-create-company" style="border-radius:10px" onclick="submitCreateCompany()">Crear e Inicializar</button>
          </div>
        </div>
      </div>

      <!-- Modal Eliminar Empresa Rediseñado Premium -->
      <div id="sa-delete-company-modal" style="display:none;position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(5,8,20,0.5);backdrop-filter:blur(8px);z-index:9999;align-items:center;justify-content:center;animation:fadeIn 0.3s ease">
        <div style="background:white;border-radius:24px;border:1px solid rgba(0,0,0,0.08);width:90%;max-width:550px;padding:32px;box-shadow:0 25px 50px -12px rgba(0, 0, 0, 0.25);animation:slideInUp 0.3s ease">
          
          <!-- Header -->
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;border-bottom:1px solid #F3F4F6;padding-bottom:16px">
            <div style="width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg,#FCA5A5,#EF4444);display:flex;align-items:center;justify-content:center;color:white;box-shadow:0 4px 10px rgba(239,68,68,0.2)">
              <i class="fas fa-trash-can" style="font-size:18px"></i>
            </div>
            <div>
              <h3 style="font-size:18px;font-weight:800;color:#111827;margin:0">Eliminar Empresa</h3>
              <p style="font-size:12px;color:#EF4444;margin:0;font-weight:700">Esta acción borrará físicamente la base de datos y todos sus datos.</p>
            </div>
          </div>

          <!-- Advertencia Detallada -->
          <div style="padding:16px;background:#FEF2F2;border:1px solid #FEE2E2;border-radius:12px;margin-bottom:20px;font-size:13px;line-height:1.6;color:#991B1B">
            <p style="margin:0 0 8px;font-weight:800"><i class="fas fa-triangle-exclamation mr-1"></i> ADVERTENCIA IRREVERSIBLE</p>
            <p style="margin:0">Esta acción eliminará de forma permanente los archivos físicos de la base de datos de la empresa, todas sus transacciones, usuarios locales, y las cuentas del HUB de aquellos usuarios que pertenezcan únicamente a esta empresa de forma irreversible.</p>
          </div>

          <!-- Campos de Confirmación -->
          <input type="hidden" id="delete-comp-id">
          <input type="hidden" id="delete-comp-nit-val">
          
          <div class="form-group" style="margin-bottom:16px">
            <label class="form-label" id="delete-comp-label" style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.5px">Escribe el NIT de la empresa para confirmar</label>
            <input type="text" id="delete-comp-nit-input" class="form-input w-full" placeholder="Ingresa el NIT aquí" style="border-radius:10px;padding:10px 14px">
          </div>
          
          <div class="form-group" style="margin-bottom:20px">
            <label class="form-label" style="font-size:11px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.5px">Escribe la palabra "ELIMINAR" para proceder</label>
            <input type="text" id="delete-comp-confirm-word" class="form-input w-full" placeholder="Escribe ELIMINAR en mayúsculas" style="border-radius:10px;padding:10px 14px">
          </div>

          <!-- Acciones -->
          <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:24px;border-top:1px solid #F3F4F6;padding-top:16px">
            <button class="btn btn-outline" style="border-radius:10px" onclick="document.getElementById('sa-delete-company-modal').style.display='none'">Cancelar</button>
            <button class="btn" id="btn-delete-company-submit" style="border-radius:10px;background:#EF4444;color:white;cursor:pointer" onclick="submitDeleteCompany()">Eliminar Definitivamente</button>
          </div>
        </div>
      </div>

      <div id="sa-tab-licencias" class="sa-tab-content" style="display:none">
        <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:24px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;flex-wrap:wrap;gap:12px">
            <div>
              <h3 style="font-size:16px;font-weight:700;color:#111827">Control de Licencias por Módulo</h3>
              <p style="font-size:13px;color:#6B7280;margin:0">Activa o restringe módulos y reasocia los permisos de acceso para los usuarios.</p>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
              <div style="display:flex;align-items:center;gap:6px">
                <label for="sa-license-company-select" style="font-size:12px;font-weight:700;color:#4B5563">Empresa:</label>
                <select id="sa-license-company-select" class="form-input" style="padding:6px 12px;font-size:13px;border-radius:8px;font-weight:600;min-width:200px" onchange="(window as any).saOnCompanyLicenseChange(this.value)">
                  <option value="">Cargando empresas...</option>
                </select>
              </div>
              <button class="btn btn-outline btn-sm" id="btn-sync-user-perms" onclick="(window as any).saSyncUserPermissions()" style="border-radius:8px" title="Sincronizar y reasociar permisos de usuarios con módulos activos">
                <i class="fas fa-rotate mr-1"></i> Reasociar Permisos
              </button>
            </div>
          </div>
          <div id="sa-licenses-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px">
            <div style="font-size:14px;color:#6B7280"><i class="fas fa-spinner fa-spin"></i> Cargando módulos...</div>
          </div>
        </div>
      </div>

      <div id="sa-tab-sistema" class="sa-tab-content" style="display:none">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
          <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:24px">
            <h3 style="font-size:16px;font-weight:700;color:#111827;margin-bottom:20px"><i class="fas fa-server mr-2" style="color:#7C3AED"></i>Entorno de Ejecución</h3>
            <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px;font-size:13px">
              <li style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid #F3F4F6">
                <span style="color:#6B7280">Versión de GRAVY</span>
                <span style="font-weight:700;color:#111827">v2.0 Local</span>
              </li>
              <li style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid #F3F4F6">
                <span style="color:#6B7280">Motor de Base de Datos</span>
                <span style="font-weight:700;color:#111827">PocketBase JSVM (v0.23+)</span>
              </li>
              <li style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid #F3F4F6">
                <span style="color:#6B7280">Modo de Despliegue</span>
                <span style="font-weight:700;color:#111827">Single-Tenant (On-Premise)</span>
              </li>
              <li style="display:flex;justify-content:space-between">
                <span style="color:#6B7280">URL de la API</span>
                <span style="font-weight:600;color:#2446B8">${esc((window as any).PB_URL || window.location.origin)}</span>
              </li>
            </ul>
          </div>
          
          <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:24px">
            <h3 style="font-size:16px;font-weight:700;color:#111827;margin-bottom:20px"><i class="fas fa-database mr-2" style="color:#10B981"></i>Estado de Base de Datos</h3>
            <div id="sa-db-stats" style="font-size:13px;color:#6B7280"><i class="fas fa-spinner fa-spin"></i> Obteniendo métricas...</div>
          </div>
        </div>

        <!-- Modo Servidor Desatendido (Windows Server + Cloudflare Tunnel) -->
        <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:24px;margin-top:24px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;border-bottom:1px solid #F3F4F6;padding-bottom:16px">
            <div>
              <h3 style="font-size:16px;font-weight:800;color:#111827;margin:0 0 4px 0">
                <i class="fas fa-cloud-arrow-up mr-2" style="color:#2446B8"></i>Modo Servidor Desatendido (Windows Server + Cloudflare)
              </h3>
              <p style="font-size:12px;color:#6B7280;margin:0">
                Permite que GRAVY y Cloudflare Tunnel arranquen automáticamente al encender el servidor, sin iniciar sesión de usuario.
              </p>
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              <span id="sa-srv-mode-badge" style="font-size:11px;font-weight:700;padding:5px 12px;border-radius:20px;background:#F3F4F6;color:#6B7280">Verificando...</span>
              <button class="btn btn-outline btn-sm" onclick="window._loadSAServerStatus && window._loadSAServerStatus()">
                <i class="fas fa-rotate-right mr-1"></i> Diagnosticar
              </button>
            </div>
          </div>

          <div id="sa-server-autostart-panel" style="font-size:13px;color:#6B7280">
            <i class="fas fa-spinner fa-spin"></i> Consultando servicios de Windows y puertos locales...
          </div>
        </div>
      </div>

      <!-- Tab 4: Usuarios Activos en Tiempo Real -->
      <div id="sa-tab-sesiones" class="sa-tab-content" style="display:none">
        <div id="sa-active-sessions-root">
          <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:32px;text-align:center;color:#6B7280">
            <i class="fas fa-spinner fa-spin text-2xl text-purple-600 mb-2 block"></i>
            Cargando sesiones activas en tiempo real...
          </div>
        </div>
      </div>
    </div>
  `;

  // Tab Switching Logic
  container.querySelectorAll('.sa-tab').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = (e.currentTarget as HTMLElement).dataset.tab;
      // Update buttons
      container.querySelectorAll('.sa-tab').forEach(b => {
        (b as HTMLElement).style.color = '#6B7280';
        (b as HTMLElement).style.fontWeight = '600';
        (b as HTMLElement).style.borderBottomColor = 'transparent';
      });
      (e.currentTarget as HTMLElement).style.color = '#2446B8';
      (e.currentTarget as HTMLElement).style.fontWeight = '700';
      (e.currentTarget as HTMLElement).style.borderBottomColor = '#2446B8';
      
      // Update contents
      container.querySelectorAll('.sa-tab-content').forEach(content => {
        (content as HTMLElement).style.display = 'none';
      });
      const tabContent = container.querySelector(`#sa-tab-${target}`);
      if (tabContent) (tabContent as HTMLElement).style.display = 'block';

      if (target === 'sesiones') {
        _loadSAActiveSessions();
        _startSASessionsAutoRefresh();
      } else {
        _stopSASessionsAutoRefresh();
      }
      if (target === 'sistema') {
        _loadSAServerStatus();
      }
    });
  });

  // Fetch Data
  await Promise.all([
    _loadSACompany(),
    _loadSALicenses(),
    _loadSADbStats(),
    _loadSAActiveSessions()
  ]);
}

// ==========================================
// DATA LOADERS
// ==========================================

async function _loadSACompany() {
  const container = document.getElementById('sa-company-info');
  if (!container) return;
  
  try {
    const settings = await pb.listAll('settings');
    const map: Record<string, string> = {};
    settings.forEach(s => map[s.key] = s.value);
    
    container.innerHTML = `
      <div style="padding:16px;border:1px solid #E5E7EB;border-radius:12px;background:#F9FAFB">
        <p style="font-size:12px;color:#6B7280;margin-bottom:4px;text-transform:uppercase;font-weight:600;letter-spacing:0.5px">Razón Social</p>
        <p style="font-size:16px;font-weight:700;color:#111827;margin:0">${esc(map['company_name'] || 'No definida')}</p>
      </div>
      <div style="padding:16px;border:1px solid #E5E7EB;border-radius:12px;background:#F9FAFB">
        <p style="font-size:12px;color:#6B7280;margin-bottom:4px;text-transform:uppercase;font-weight:600;letter-spacing:0.5px">NIT / Identificación</p>
        <p style="font-size:16px;font-weight:700;color:#111827;margin:0">${esc(map['company_nit'] || 'No definido')}</p>
      </div>
      <div style="padding:16px;border:1px solid #E5E7EB;border-radius:12px;background:#F9FAFB">
        <p style="font-size:12px;color:#6B7280;margin-bottom:4px;text-transform:uppercase;font-weight:600;letter-spacing:0.5px">Dirección</p>
        <p style="font-size:14px;font-weight:600;color:#374151;margin:0">${esc(map['company_address'] || 'No definida')}</p>
      </div>
      <div style="padding:16px;border:1px solid #E5E7EB;border-radius:12px;background:#F9FAFB">
        <p style="font-size:12px;color:#6B7280;margin-bottom:4px;text-transform:uppercase;font-weight:600;letter-spacing:0.5px">Contacto</p>
        <p style="font-size:14px;font-weight:600;color:#374151;margin:0">${esc(map['company_phone'] || '')} <br/> <span style="font-weight:400;color:#6B7280">${esc(map['company_email'] || '')}</span></p>
      </div>
    `;
  } catch (err) {
    container.innerHTML = `<div style="grid-column:1/-1;color:#EF4444;font-size:13px">Error al cargar empresa: ${esc(String(err))}</div>`;
  }

  // Cargar empresas registradas en el HUB
  const hubContainer = document.getElementById('sa-hub-companies');
  if (hubContainer) {
    try {
      const hubToken = localStorage.getItem('gravy_hub_token');
      if (!hubToken) throw new Error('No hay sesión en el HUB');
      
      const res = await fetch(`${HUB_URL}/api/hub/my-companies`, {
        headers: { 'Authorization': `Bearer ${hubToken}` }
      });
      if (!res.ok) throw new Error('Error al conectar con el HUB');
      const data = await res.json();
      const companies = data.companies || [];
      
      const activeCompany = JSON.parse(localStorage.getItem('gravy_active_company') || '{}');
      if (companies.length === 0) {
        hubContainer.innerHTML = `
          <h4 style="font-size:14px;font-weight:700;color:#111827;margin-bottom:12px"><i class="fas fa-folder-tree mr-2" style="color:#2446B8"></i>Empresas en la Instancia Local</h4>
          <div style="font-size:13px;color:#6B7280">No hay otras empresas registradas en este servidor.</div>
        `;
      } else {
        const listHtml = companies.map((c: any) => {
          const isCurrentActive = c.company_id === activeCompany.company_id;
          return `
          <div style="padding:12px;border:1px solid #E5E7EB;border-radius:12px;background:#F9FAFB;display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:12px">
            <div style="display:flex;align-items:center;gap:12px">
              <div style="width:10px;height:10px;border-radius:50%;background-color:${c.company_color}"></div>
              <div>
                <p style="font-size:14px;font-weight:700;color:#111827;margin:0">${esc(c.company_name)}</p>
                <p style="font-size:11px;color:#6B7280;margin:0">URL: <span style="font-mono">${esc(c.company_url)}</span> | Rol: <strong>${esc(c.role.toUpperCase())}</strong></p>
              </div>
            </div>
            ${isCurrentActive ? 
              `<span style="font-size:11px;font-weight:700;padding:4px 10px;background:#ECFDF5;color:#10B981;border-radius:20px"><i class="fas fa-circle-check mr-1"></i>Activa (Actual)</span>` :
              `<button class="btn" style="background:#FEE2E2;color:#EF4444;border:1px solid #FCA5A5;padding:6px 12px;font-size:12px;border-radius:8px;font-weight:700;cursor:pointer" onclick="confirmDeleteCompany('${c.company_id}', '${esc(c.company_name)}', '${esc(c.company_nit || '900000000')}')"><i class="fas fa-trash-can mr-1"></i>Eliminar</button>`
            }
          </div>
          `;
        }).join('');
        
        hubContainer.innerHTML = `
          <h4 style="font-size:14px;font-weight:700;color:#111827;margin-bottom:12px"><i class="fas fa-folder-tree mr-2" style="color:#2446B8"></i>Empresas en la Instancia Local</h4>
          <div style="max-height:300px;overflow-y:auto">${listHtml}</div>
        `;
      }
    } catch (err: any) {
      hubContainer.innerHTML = `
        <h4 style="font-size:14px;font-weight:700;color:#111827;margin-bottom:12px"><i class="fas fa-folder-tree mr-2" style="color:#2446B8"></i>Empresas en la Instancia Local</h4>
        <div style="font-size:13px;color:#EF4444">Error al cargar directorio del HUB: ${esc(err.message)}</div>
      `;
    }
  }
}

async function _loadSALicenses(targetCompanyId?: string) {
  const container = document.getElementById('sa-licenses-grid');
  if (!container) return;

  const MODULE_META: Record<string, { label: string; icon: string; color: string; isSpecial?: boolean; desc?: string }> = {
    core:          { label: 'Core (Base)',   icon: 'fa-cube',       color: '#10B981', desc: 'Panel base del sistema' },
    contabilidad:  { label: 'Contabilidad',  icon: 'fa-calculator', color: '#2446B8', desc: 'Balances, libros y DIAN' },
    comercial:     { label: 'Comercial',     icon: 'fa-store',      color: '#0C728F', desc: 'Ventas, compras, POS' },
    inventarios:   { label: 'Inventarios',   icon: 'fa-warehouse',  color: '#10B981', desc: 'Existencias y kardex' },
    tesoreria:     { label: 'Tesorería',     icon: 'fa-landmark',   color: '#F59E0B', desc: 'Cajas y bancos' },
    conciliacion:  { label: 'Conciliación Bancaria', icon: 'fa-scale-balanced', color: '#6366F1', desc: 'Cotejo de extractos' },
    nomina:        { label: 'Nómina',        icon: 'fa-id-card',    color: '#7C3AED', desc: 'Empleados y liquidaciones' },
    importaciones: { label: 'Importaciones', icon: 'fa-ship',       color: '#0284C7', desc: 'Comercio exterior y contenedores' },
    logistica:     { label: 'Logística',     icon: 'fa-truck-fast', color: '#3B82F6', desc: 'Despachos, flota y telemetría de rutas' },
    copropiedades: { label: 'Copropiedades', icon: 'fa-city',       color: '#F59E0B', desc: 'Propiedad horizontal' },
    inmobiliarias: { label: 'Inmobiliaria',  icon: 'fa-house-chimney-window', color: '#EC4899', desc: 'Contratos y arriendos' },
    construccion:  { label: 'Construcción',  icon: 'fa-helmet-safety', color: '#D97706', desc: 'Obras, APU, Actas y AIU' },
    niif:          { label: 'Normas NIIF',   icon: 'fa-scale-balanced', color: '#2446B8', desc: 'Políticas y NIIF 16' },
    activos_fijos: { label: 'Activos Fijos', icon: 'fa-boxes-stacked', color: '#10B981', desc: 'Depreciación contable' },
    crm:           { label: 'Seguimiento CRM',  icon: 'fa-funnel-dollar', color: '#EC4899', isSpecial: true, desc: 'Pipeline comercial' },
    'tienda-virtual': { label: 'Tienda Virtual', icon: 'fa-basket-shopping', color: '#14B8A6', isSpecial: true, desc: 'E-commerce web' },
    spa:           { label: 'Spa Mascotas (Veterinaria)', icon: 'fa-dog', color: '#F43F5E', isSpecial: true, desc: 'Citas y peluquería canina' },
    'spa-belleza': { label: 'Spa Belleza Humana',         icon: 'fa-spa', color: '#EC4899', isSpecial: true, desc: 'Estética y ficha clínica' },
  };

  try {
    const hubToken = localStorage.getItem('gravy_hub_token');
    const activeCompany = JSON.parse(localStorage.getItem('gravy_active_company') || '{}');
    if (!hubToken) throw new Error('No hay sesión en el HUB');

    // 1. Obtener lista de empresas del HUB y poblar el selector
    let companies: any[] = [];
    try {
      const resComp = await fetch(`${HUB_URL}/api/hub/my-companies`, {
        headers: { 'Authorization': `Bearer ${hubToken}` }
      });
      if (resComp.ok) {
        const dComp = await resComp.json();
        companies = dComp.companies || [];
      }
    } catch (_) {}

    const companySelect = document.getElementById('sa-license-company-select') as HTMLSelectElement | null;
    if (companySelect && companies.length > 0) {
      const currentSelectedVal = targetCompanyId || companySelect.value || activeCompany.company_id;
      companySelect.innerHTML = companies.map(c => `
        <option value="${esc(c.company_id)}" ${c.company_id === currentSelectedVal ? 'selected' : ''}>
          ${esc(c.company_name)} (${esc(c.company_nit || 'NIT N/A')})
        </option>
      `).join('');
    }

    const effectiveCompanyId = targetCompanyId || companySelect?.value || activeCompany.company_id;
    if (!effectiveCompanyId) throw new Error('No se ha seleccionado ninguna empresa');

    const res = await fetch(`${HUB_URL}/api/collections/licenses/records?filter=(company_id='${effectiveCompanyId}')`, {
      headers: { 'Authorization': `Bearer ${hubToken}` }
    });
    const data = await res.json();
    
    // Convert to map
    const licMap: Record<string, any> = {};
    (data.items || []).forEach((m: any) => licMap[m.module_key] = m);

    const ORDER = [
      'core', 'contabilidad', 'comercial', 'inventarios', 'tesoreria', 'conciliacion', 'nomina', 'importaciones', 'logistica',
      'activos_fijos', 'niif', 'copropiedades', 'inmobiliarias', 'construccion',
      'crm', 'tienda-virtual', 'spa', 'spa-belleza'
    ];
    
    container.innerHTML = ORDER.map(key => {
      const meta = MODULE_META[key];
      if (!meta) return '';
      const lic = licMap[key] || { enabled: false, plan: 'none', expires_at: null };
      const enabled = lic.enabled;
      const isCore = key === 'core';

      return `
        <div style="padding:16px;border:1px solid ${enabled ? meta.color+'40' : '#E5E7EB'};border-radius:12px;background:${enabled ? meta.color+'0A' : '#F9FAFB'};display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div style="display:flex;align-items:center;gap:10px">
              <div style="width:36px;height:36px;border-radius:10px;background:${enabled ? meta.color+'20' : '#E5E7EB'};display:flex;align-items:center;justify-content:center;color:${enabled ? meta.color : '#9CA3AF'};flex-shrink:0">
                <i class="fas ${meta.icon}"></i>
              </div>
              <div>
                <div style="display:flex;align-items:center;gap:6px">
                  <h4 style="font-size:13px;font-weight:700;color:${enabled ? '#111827' : '#6B7280'};margin:0">${esc(meta.label)}</h4>
                  ${meta.isSpecial ? `<span style="font-size:9px;font-weight:800;color:#EC4899;background:#FDF2F8;border:1px solid #FBCFE8;padding:1px 5px;border-radius:4px">ESPECIAL</span>` : ''}
                </div>
                <p style="font-size:11px;color:#6B7280;margin:0">${esc(meta.desc || '')}</p>
              </div>
            </div>
            ${isCore ? 
              `<span style="font-size:11px;font-weight:700;color:#10B981;background:#ECFDF5;padding:4px 8px;border-radius:6px">Obligatorio</span>` :
              `<label style="position:relative;display:inline-block;width:40px;height:22px;cursor:pointer">
                 <input type="checkbox" id="sa-toggle-${key}" style="opacity:0;width:0;height:0" onchange="(window.saToggleLicense ? window.saToggleLicense('${key}', this.checked, '${effectiveCompanyId}') : null)" ${enabled ? 'checked' : ''}>
                 <span style="position:absolute;inset:0;border-radius:11px;background:${enabled ? meta.color : '#D1D5DB'};transition:.3s"></span>
                 <span style="position:absolute;top:3px;left:${enabled ? '21px' : '3px'};width:16px;height:16px;background:#fff;border-radius:50%;transition:.3s"></span>
               </label>`
            }
          </div>
        </div>
      `;
    }).join('');
  } catch (err) {
    container.innerHTML = `<div style="color:#EF4444;font-size:13px">Error al cargar licencias desde el HUB: ${esc(String(err))}</div>`;
  }
}

async function saOnCompanyLicenseChange(companyId: string) {
  await _loadSALicenses(companyId);
}

async function saSyncUserPermissions() {
  const btn = document.getElementById('btn-sync-user-perms') as HTMLButtonElement | null;
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Reasociando...';
  }
  try {
    if (typeof (window as any).loadLicenses === 'function') {
      await (window as any).loadLicenses();
    }
    if (typeof (window as any).applyModuleVisibility === 'function') {
      (window as any).applyModuleVisibility();
    }
    showToast('Permisos de usuarios y visibilidad de módulos reasociados exitosamente.', 'success');
  } catch (err: any) {
    showToast(err.message || 'Error al reasociar permisos', 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-rotate mr-1"></i> Reasociar Permisos';
    }
  }
}

async function _loadSADbStats() {
  const container = document.getElementById('sa-db-stats');
  if (!container) return;

  try {
    const collections = ['transactions', 'purchase_invoices', 'inventory_movements', 'third_parties'];
    
    let html = `<ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px">`;
    
    for (const col of collections) {
      try {
        const res = await pb.list(col, { page: 1, perPage: 1 });
        html += `
          <li style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid #F3F4F6">
            <span style="color:#6B7280;text-transform:capitalize">${col.replace('_', ' ')}</span>
            <span style="font-weight:700;color:#111827">${res.totalItems} registros</span>
          </li>`;
      } catch (_) {
        html += `
          <li style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid #F3F4F6">
            <span style="color:#6B7280;text-transform:capitalize">${col.replace('_', ' ')}</span>
            <span style="font-weight:600;color:#EF4444">Sin acceso / No existe</span>
          </li>`;
      }
    }
    html += `</ul>`;
    container.innerHTML = html;
  } catch (err) {
    container.innerHTML = `<div style="color:#EF4444">Error al cargar métricas: ${esc(String(err))}</div>`;
  }
}

async function saToggleLicense(moduleKey: string, enabled: boolean, targetCompanyId?: string) {
  const toggle = document.getElementById(`sa-toggle-${moduleKey}`) as HTMLInputElement | null;
  if (toggle) {
    toggle.checked = !enabled; // Revertir visualmente mientras confirma el diálogo
  }

  const activeCompany = JSON.parse(localStorage.getItem('gravy_active_company') || '{}');
  const companySelect = document.getElementById('sa-license-company-select') as HTMLSelectElement | null;
  const companyId = targetCompanyId || companySelect?.value || activeCompany.company_id;
  const compName = (companySelect && companySelect.selectedOptions[0]) ? companySelect.selectedOptions[0].text : (activeCompany.name || activeCompany.company_name || 'la empresa seleccionada');

  const alertText = enabled
    ? `¿Estás seguro de que deseas <strong>habilitar</strong> el módulo <strong>${moduleKey}</strong> para <strong>${esc(compName)}</strong> en el HUB y en la base de datos local?`
    : `¿Estás seguro de que deseas <strong>deshabilitar</strong> el módulo <strong>${moduleKey}</strong> para <strong>${esc(compName)}</strong>?<br><br><span style="color:#EF4444;font-weight:700;"><i class="fas fa-triangle-exclamation"></i> ADVERTENCIA:</span> Esto retirará el acceso a este módulo y afectará a los permisos de los usuarios del tenant.`;

  (window as any).confirmDialog(
    `Confirmar licencia: ${moduleKey.toUpperCase()}`,
    alertText,
    async () => {
      if (toggle) {
        toggle.checked = enabled;
        toggle.disabled = true;
      }
      try {
        const hubToken = localStorage.getItem('gravy_hub_token');
        if (!hubToken || !companyId) throw new Error('No hay sesión activa en el HUB o empresa no definida');

        // 1. Guardar en el HUB central
        const resHub = await fetch(`${HUB_URL}/api/hub/toggle-license`, {
          method:  'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${hubToken}` },
          body: JSON.stringify({ company_id: companyId, module_key: moduleKey, enabled }),
        });
        const dataHub = await resHub.json();
        if (!resHub.ok) throw new Error(dataHub.message || 'Error desconocido del HUB');

        // 2. Si es la empresa activa actual, sincronizar con la base de datos local del tenant y actualizar permisos
        const isCurrentActive = companyId === activeCompany.company_id;
        if (isCurrentActive) {
          try {
            const resTenant = await fetch(
              `${(window as any).PB_URL || window.location.origin}/api/gravy/toggle-license`,
              {
                method:  'POST',
                headers: {
                  'Content-Type':  'application/json',
                  'Authorization': `Bearer ${pb.authToken}`,
                },
                body: JSON.stringify({ module_key: moduleKey, enabled }),
              }
            );
            if (!resTenant.ok) {
              const errTenant = await resTenant.json();
              console.warn('[saToggleLicense] Advertencia sincronizando tenant:', errTenant);
            }
          } catch (tErr) {
            console.warn('[saToggleLicense] Error conectando con API local del tenant:', tErr);
          }

          // 3. Actualizar memoria y sesión local
          if (enabled) {
            if (typeof (window as any).enableModule === 'function') {
              (window as any).enableModule(moduleKey);
            } else if (typeof ENABLED_MODULES !== 'undefined') {
              ENABLED_MODULES.add(moduleKey);
            }
            if (!activeCompany.modules) activeCompany.modules = [];
            if (!activeCompany.modules.includes(moduleKey)) activeCompany.modules.push(moduleKey);
          } else {
            if (typeof (window as any).disableModule === 'function') {
              (window as any).disableModule(moduleKey);
            } else if (typeof ENABLED_MODULES !== 'undefined') {
              ENABLED_MODULES.delete(moduleKey);
            }
            if (activeCompany.modules) {
              activeCompany.modules = activeCompany.modules.filter((m: string) => m !== moduleKey);
            }
          }
          
          localStorage.setItem('gravy_active_company', JSON.stringify(activeCompany));

          // Reasociar permisos y visibilidad en el sidebar en tiempo real
          if (typeof applyModuleVisibility === 'function') applyModuleVisibility();
        }

        showToast(`Módulo "${moduleKey}" ${enabled ? 'habilitado' : 'deshabilitado'} exitosamente. Permisos actualizados.`, 'success');

        // Refrescar el grid con los datos confirmados
        await _loadSALicenses(companyId);
      } catch (err: any) {
        showToast(err.message || 'Error al actualizar licencia', 'error');
        if (toggle) {
          toggle.checked = !enabled;
          toggle.disabled = false;
        }
        await _loadSALicenses(companyId);
      }
    },
    !enabled
  );
}

// Global Exports
(window as any).renderSuperadmin = renderSuperadmin;
(window as any).saToggleLicense = saToggleLicense;
(window as any).saOnCompanyLicenseChange = saOnCompanyLicenseChange;
(window as any).saSyncUserPermissions = saSyncUserPermissions;

(window as any).showCreateCompanyModal = function() {
  const modal = document.getElementById('sa-create-company-modal');
  if (modal) modal.style.display = 'flex';
};

(window as any).submitCreateCompany = async function() {
  const name = (document.getElementById('new-comp-name') as HTMLInputElement).value;
  const nit = (document.getElementById('new-comp-nit') as HTMLInputElement).value;
  const color = (document.getElementById('new-comp-color') as HTMLInputElement).value;
  const password = (document.getElementById('new-comp-admin-pass') as HTMLInputElement).value;
  const passwordConfirm = (document.getElementById('new-comp-admin-pass2') as HTMLInputElement).value;
  
  const modules: string[] = [];
  document.querySelectorAll('.new-comp-mod:checked').forEach(cb => {
    modules.push((cb as HTMLInputElement).value);
  });
  modules.push('core');

  if (!name.trim()) {
    showToast('La Razón Social es obligatoria.', 'warning');
    return;
  }

  if (!password) {
    showToast('La contraseña del administrador es obligatoria.', 'warning');
    return;
  }

  if (password.length < 8) {
    showToast('La contraseña debe tener al menos 8 caracteres.', 'warning');
    return;
  }

  if (password !== passwordConfirm) {
    showToast('Las contraseñas no coinciden.', 'warning');
    return;
  }

  const btn = document.getElementById('btn-create-company') as HTMLButtonElement;
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Creando... (Esto puede tomar unos segundos)';

  try {
    const res = await fetch(`${HUB_URL}/api/hub/create-company`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('gravy_hub_token')}`
      },
      body: JSON.stringify({ name, nit, color, password, modules })
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Error desconocido');
    }

    showToast('Empresa creada e inicializada exitosamente. Ya puedes acceder a ella desde el selector global.', 'success');
    document.getElementById('sa-create-company-modal')!.style.display = 'none';
    
    // Limpiar campos
    (document.getElementById('new-comp-name') as HTMLInputElement).value = '';
    (document.getElementById('new-comp-nit') as HTMLInputElement).value = '';
    (document.getElementById('new-comp-admin-pass') as HTMLInputElement).value = '';
    (document.getElementById('new-comp-admin-pass2') as HTMLInputElement).value = '';
    
    const activeTabBtn = document.querySelector('.sa-tab.active') as HTMLElement;
    if (activeTabBtn) activeTabBtn.click();

  } catch (err: any) {
    showToast('Error al crear la empresa: ' + err.message, 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Crear e Inicializar';
  }
};

(window as any).confirmDeleteCompany = function(companyId: string, name: string, nit: string) {
  const modal = document.getElementById('sa-delete-company-modal');
  if (!modal) return;
  
  (document.getElementById('delete-comp-id') as HTMLInputElement).value = companyId;
  (document.getElementById('delete-comp-nit-val') as HTMLInputElement).value = nit;
  (document.getElementById('delete-comp-nit-input') as HTMLInputElement).value = '';
  (document.getElementById('delete-comp-confirm-word') as HTMLInputElement).value = '';
  
  const label = document.getElementById('delete-comp-label');
  if (label) {
    label.innerHTML = `Escribe el NIT de la empresa <strong>"${esc(name)}"</strong> para confirmar: <br><span style="color:#6B7280;text-transform:none">NIT a escribir: <strong>${esc(nit)}</strong></span>`;
  }
  
  modal.style.display = 'flex';
};

(window as any).submitDeleteCompany = async function() {
  const companyId = (document.getElementById('delete-comp-id') as HTMLInputElement).value;
  const targetNit = (document.getElementById('delete-comp-nit-val') as HTMLInputElement).value;
  const typedNit = (document.getElementById('delete-comp-nit-input') as HTMLInputElement).value;
  const typedConfirmWord = (document.getElementById('delete-comp-confirm-word') as HTMLInputElement).value;

  if (typedNit.trim() !== targetNit.trim()) {
    showToast('El NIT ingresado no coincide con el de la empresa.', 'warning');
    return;
  }

  if (typedConfirmWord.trim() !== 'ELIMINAR') {
    showToast('Debes escribir la palabra ELIMINAR en mayúsculas.', 'warning');
    return;
  }

  const btn = document.getElementById('btn-delete-company-submit') as HTMLButtonElement;
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Eliminando...';

  try {
    const res = await fetch(`${HUB_URL}/api/hub/delete-company`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('gravy_hub_token')}`
      },
      body: JSON.stringify({ company_id: companyId })
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Error desconocido');
    }

    showToast('La empresa y sus recursos han sido eliminados por completo.', 'success');
    document.getElementById('sa-delete-company-modal')!.style.display = 'none';
    
    // Recargar pestaña activa
    const activeTabBtn = document.querySelector('.sa-tab.active') as HTMLElement;
    if (activeTabBtn) activeTabBtn.click();

  } catch (err: any) {
    showToast('Error al eliminar la empresa: ' + err.message, 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Eliminar Definitivamente';
  }
};

// ==========================================
// 4. MONITOREO DE USUARIOS ACTIVOS EN TIEMPO REAL
// ==========================================

let _saActiveSessionsInterval: any = null;
let _saSessionsCache: any[] = [];

function _startSASessionsAutoRefresh() {
  _stopSASessionsAutoRefresh();
  const toggle = document.getElementById('sa-autorefresh-toggle') as HTMLInputElement;
  if (!toggle || toggle.checked) {
    _saActiveSessionsInterval = setInterval(() => {
      const activeTab = document.querySelector('.sa-tab.active') as HTMLElement;
      if (activeTab && activeTab.dataset.tab === 'sesiones') {
        _loadSAActiveSessions(true);
      } else {
        _stopSASessionsAutoRefresh();
      }
    }, 15000);
  }
}

function _stopSASessionsAutoRefresh() {
  if (_saActiveSessionsInterval) {
    clearInterval(_saActiveSessionsInterval);
    _saActiveSessionsInterval = null;
  }
}

async function _loadSAActiveSessions(silent: boolean = false) {
  const root = document.getElementById('sa-active-sessions-root');
  if (!root) return;

  if (!silent && !root.querySelector('#sa-sessions-table-body')) {
    root.innerHTML = `
      <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:32px;text-align:center;color:#6B7280">
        <i class="fas fa-spinner fa-spin text-2xl text-purple-600 mb-2 block"></i>
        Obteniendo usuarios y sesiones activas en tiempo real...
      </div>
    `;
  }

  const esc = (window as any).esc || ((s: any) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));
  const pb = (window as any).pb;

  try {
    const res = await fetch(`${pb.baseUrl}/api/superadmin/active-sessions`, {
      headers: pb.headers()
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || 'Error consultando sesiones activas');
    }

    const data = await res.json();
    const summary = data.summary || { total_users: 0, online_count: 0, idle_count: 0, offline_count: 0, server_time: '' };
    _saSessionsCache = data.users || [];

    // Actualizar badge en la pestaña
    const badgeEl = document.getElementById('sa-tab-online-badge');
    if (badgeEl) {
      badgeEl.textContent = String(summary.online_count || 0);
      badgeEl.style.backgroundColor = summary.online_count > 0 ? '#ECFDF5' : '#F3F4F6';
      badgeEl.style.color = summary.online_count > 0 ? '#10B981' : '#6B7280';
    }

    // Renderizar estructura completa si es primera carga o refresco general
    const existingTable = document.getElementById('sa-sessions-table-body');
    if (!existingTable) {
      root.innerHTML = `
        <div class="space-y-6">
          
          <!-- Banner Header con KPIs -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <!-- KPI 1: En Línea -->
            <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:20px;box-shadow:0 1px 3px rgba(0,0,0,0.05);position:relative;overflow:hidden">
              <div style="position:absolute;top:0;left:0;right:0;height:4px;background:#10B981"></div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                <span style="font-size:11px;font-weight:800;text-transform:uppercase;color:#065F46;letter-spacing:0.5px">En Línea (Tiempo Real)</span>
                <span style="position:relative;display:flex;width:10px;height:10px">
                  <span style="animation:ping 1s cubic-bezier(0,0,0.2,1) infinite;position:absolute;display:inline-flex;height:100%;width:100%;border-radius:9999px;background:#34D399;opacity:0.75"></span>
                  <span style="position:relative;display:inline-flex;border-radius:9999px;width:10px;height:10px;background:#10B981"></span>
                </span>
              </div>
              <div id="sa-kpi-online" style="font-size:28px;font-weight:900;color:#111827;font-family:monospace">${summary.online_count}</div>
              <div style="font-size:11px;color:#059669;font-weight:600;margin-top:4px">Latido activo hace &lt;3 min</div>
            </div>

            <!-- KPI 2: Inactivos Recientes -->
            <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:20px;box-shadow:0 1px 3px rgba(0,0,0,0.05);position:relative;overflow:hidden">
              <div style="position:absolute;top:0;left:0;right:0;height:4px;background:#F59E0B"></div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                <span style="font-size:11px;font-weight:800;text-transform:uppercase;color:#92400E;letter-spacing:0.5px">En Espera / Inactivos</span>
                <div style="width:24px;height:24px;border-radius:8px;background:#FEF3C7;color:#D97706;display:flex;align-items:center;justify-content:center;font-size:11px">
                  <i class="fas fa-hourglass-half"></i>
                </div>
              </div>
              <div id="sa-kpi-idle" style="font-size:28px;font-weight:900;color:#111827;font-family:monospace">${summary.idle_count}</div>
              <div style="font-size:11px;color:#D97706;font-weight:600;margin-top:4px">Sin actividad entre 3 y 15 min</div>
            </div>

            <!-- KPI 3: Desconectados -->
            <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:20px;box-shadow:0 1px 3px rgba(0,0,0,0.05);position:relative;overflow:hidden">
              <div style="position:absolute;top:0;left:0;right:0;height:4px;background:#9CA3AF"></div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                <span style="font-size:11px;font-weight:800;text-transform:uppercase;color:#4B5563;letter-spacing:0.5px">Desconectados</span>
                <div style="width:24px;height:24px;border-radius:8px;background:#F3F4F6;color:#6B7280;display:flex;align-items:center;justify-content:center;font-size:11px">
                  <i class="fas fa-power-off"></i>
                </div>
              </div>
              <div id="sa-kpi-offline" style="font-size:28px;font-weight:900;color:#111827;font-family:monospace">${summary.offline_count}</div>
              <div style="font-size:11px;color:#6B7280;font-weight:600;margin-top:4px">Sin sesión activa reciente</div>
            </div>

            <!-- KPI 4: Total Cuentas -->
            <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:20px;box-shadow:0 1px 3px rgba(0,0,0,0.05);position:relative;overflow:hidden">
              <div style="position:absolute;top:0;left:0;right:0;height:4px;background:#7C3AED"></div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                <span style="font-size:11px;font-weight:800;text-transform:uppercase;color:#5B21B6;letter-spacing:0.5px">Total Usuarios</span>
                <div style="width:24px;height:24px;border-radius:8px;background:#F5F3FF;color:#7C3AED;display:flex;align-items:center;justify-content:center;font-size:11px">
                  <i class="fas fa-users"></i>
                </div>
              </div>
              <div id="sa-kpi-total" style="font-size:28px;font-weight:900;color:#111827;font-family:monospace">${summary.total_users}</div>
              <div style="font-size:11px;color:#6D28D9;font-weight:600;margin-top:4px">Cuentas activas en esta instancia</div>
            </div>

          </div>

          <!-- Barra de Filtros y Control -->
          <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;padding:16px 20px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
            
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;flex:1">
              <!-- Búsqueda en Vivo -->
              <div style="position:relative;min-width:240px;flex:1;max-width:320px">
                <i class="fas fa-magnifying-glass" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#9CA3AF;font-size:12px"></i>
                <input type="text" id="sa-sessions-search" class="form-input" placeholder="Buscar por nombre, email o IP..." style="padding-left:32px;font-size:12px;border-radius:10px;width:100%">
              </div>

              <!-- Filtro por Estado -->
              <select id="sa-sessions-filter-status" class="form-input" style="font-size:12px;border-radius:10px;padding:7px 12px;font-weight:600;color:#374151">
                <option value="ALL">Todos los Estados</option>
                <option value="online">🟢 Solo En Línea</option>
                <option value="idle">🟡 Solo Inactivos</option>
                <option value="offline">⚪ Solo Desconectados</option>
              </select>

              <!-- Filtro por Rol -->
              <select id="sa-sessions-filter-role" class="form-input" style="font-size:12px;border-radius:10px;padding:7px 12px;font-weight:600;color:#374151">
                <option value="ALL">Todos los Roles</option>
                <option value="superadmin">SuperAdmin</option>
                <option value="administrador">Administrador</option>
                <option value="contador">Contador</option>
                <option value="auxiliar">Auxiliar</option>
                <option value="vendedor">Vendedor</option>
                <option value="cajero">Cajero</option>
                <option value="auditor">Auditor</option>
              </select>
            </div>

            <!-- Controles de Refresco -->
            <div style="display:flex;align-items:center;gap:14px">
              <label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:#4B5563;cursor:pointer;user-select:none">
                <input type="checkbox" id="sa-autorefresh-toggle" checked style="accent-color:#10B981;cursor:pointer">
                <span>Auto-refresco (15s)</span>
              </label>

              <button class="btn btn-secondary btn-sm" id="btn-sa-refresh-sessions" style="border-radius:10px;font-size:12px;font-weight:700;display:flex;align-items:center;gap:6px" onclick="_loadSAActiveSessions(false)">
                <i class="fas fa-rotate-right"></i> Refrescar
              </button>
            </div>

          </div>

          <!-- Tabla de Sesiones Activas -->
          <div style="background:white;border:1px solid #E5E7EB;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.05)">
            <div class="table-responsive" style="max-height:600px;overflow-y:auto">
              <table style="width:100%;border-collapse:collapse;text-align:left;font-size:13px">
                <thead>
                  <tr style="background:#F9FAFB;border-bottom:1px solid #E5E7EB;color:#4B5563;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px">
                    <th style="padding:14px 18px">Usuario</th>
                    <th style="padding:14px 18px">Rol en Sistema</th>
                    <th style="padding:14px 18px">Estado de Sesión</th>
                    <th style="padding:14px 18px">Sede / Sucursal</th>
                    <th style="padding:14px 18px">Dirección IP</th>
                    <th style="padding:14px 18px">Última Actividad</th>
                    <th style="padding:14px 18px;text-align:right">Acciones</th>
                  </tr>
                </thead>
                <tbody id="sa-sessions-table-body"></tbody>
              </table>
            </div>
          </div>

        </div>
      `;

      // Listeners de filtros
      const searchInp = document.getElementById('sa-sessions-search') as HTMLInputElement;
      const statusSel = document.getElementById('sa-sessions-filter-status') as HTMLSelectElement;
      const roleSel = document.getElementById('sa-sessions-filter-role') as HTMLSelectElement;
      const autoToggle = document.getElementById('sa-autorefresh-toggle') as HTMLInputElement;

      const triggerFilter = () => {
        _filterAndRenderSASessions(searchInp?.value || '', statusSel?.value || 'ALL', roleSel?.value || 'ALL');
      };

      searchInp?.addEventListener('input', triggerFilter);
      statusSel?.addEventListener('change', triggerFilter);
      roleSel?.addEventListener('change', triggerFilter);
      autoToggle?.addEventListener('change', () => {
        if (autoToggle.checked) {
          _startSASessionsAutoRefresh();
        } else {
          _stopSASessionsAutoRefresh();
        }
      });
    } else {
      // Actualizar contadores si la tabla ya existía
      const kpiOnline = document.getElementById('sa-kpi-online');
      const kpiIdle = document.getElementById('sa-kpi-idle');
      const kpiOffline = document.getElementById('sa-kpi-offline');
      const kpiTotal = document.getElementById('sa-kpi-total');
      if (kpiOnline) kpiOnline.textContent = String(summary.online_count || 0);
      if (kpiIdle) kpiIdle.textContent = String(summary.idle_count || 0);
      if (kpiOffline) kpiOffline.textContent = String(summary.offline_count || 0);
      if (kpiTotal) kpiTotal.textContent = String(summary.total_users || 0);
    }

    // Renderizar datos en la tabla con los filtros actuales
    const sInp = (document.getElementById('sa-sessions-search') as HTMLInputElement)?.value || '';
    const stSel = (document.getElementById('sa-sessions-filter-status') as HTMLSelectElement)?.value || 'ALL';
    const rSel = (document.getElementById('sa-sessions-filter-role') as HTMLSelectElement)?.value || 'ALL';
    _filterAndRenderSASessions(sInp, stSel, rSel);

  } catch (err: any) {
    console.error('[GRAVY SuperAdmin] Error cargando sesiones:', err);
    if (!silent) {
      root.innerHTML = `
        <div style="background:#FEF2F2;border:1px solid #FEE2E2;border-radius:16px;padding:24px;text-align:center;color:#991B1B">
          <i class="fas fa-circle-exclamation text-2xl mb-2 block text-red-500"></i>
          <h4 style="font-size:14px;font-weight:700;margin-bottom:4px">Error al consultar sesiones en tiempo real</h4>
          <p style="font-size:12px;color:#B91C1C;margin-bottom:12px">${esc(err.message)}</p>
          <button class="btn btn-outline" style="border-radius:10px;font-size:12px" onclick="_loadSAActiveSessions(false)">Reintentar</button>
        </div>
      `;
    }
  }
}

function _filterAndRenderSASessions(search: string, statusFilter: string, roleFilter: string) {
  const tbody = document.getElementById('sa-sessions-table-body');
  if (!tbody) return;

  const esc = (window as any).esc || ((s: any) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));
  const sTerm = (search || '').toLowerCase().trim();

  let filtered = _saSessionsCache.filter(u => {
    if (statusFilter !== 'ALL' && u.status !== statusFilter) return false;
    if (roleFilter !== 'ALL') {
      const uRoles = Array.isArray(u.roles) ? u.roles : [u.roles];
      if (!uRoles.includes(roleFilter)) return false;
    }
    if (sTerm) {
      const matchName = (u.full_name || '').toLowerCase().includes(sTerm);
      const matchEmail = (u.email || '').toLowerCase().includes(sTerm);
      const matchIp = (u.last_login_ip || '').toLowerCase().includes(sTerm);
      if (!matchName && !matchEmail && !matchIp) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="padding:48px 20px;text-align:center;color:#9CA3AF">
          <i class="fas fa-users-slash text-3xl mb-2 text-slate-300 block"></i>
          <p style="font-weight:700;color:#6B7280;margin-bottom:2px">No se encontraron usuarios coincidentes</p>
          <p style="font-size:11px;color:#9CA3AF">Prueba cambiando los filtros de búsqueda o estado.</p>
        </td>
      </tr>
    `;
    return;
  }

  const roleColorMap: Record<string, { bg: string; text: string; border: string }> = {
    superadmin:    { bg: '#F5F3FF', text: '#6D28D9', border: '#DDD6FE' },
    administrador: { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' },
    admin:         { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' },
    contador:      { bg: '#ECFDF5', text: '#047857', border: '#A7F3D0' },
    auxiliar:      { bg: '#FFFBEB', text: '#B45309', border: '#FDE68A' },
    cajero:        { bg: '#EEF2FF', text: '#4338CA', border: '#C7D2FE' },
    vendedor:      { bg: '#F0FDFA', text: '#0F766E', border: '#99F6E4' },
    auditor:       { bg: '#F8FAFC', text: '#475569', border: '#CBD5E1' },
    propietario:   { bg: '#FAF5FF', text: '#7E22CE', border: '#E9D5FF' },
  };

  tbody.innerHTML = filtered.map(u => {
    // Formato de tiempo relativo
    let timeAgoText = '';
    if (u.seconds_ago !== null && u.seconds_ago !== undefined) {
      if (u.seconds_ago < 60) timeAgoText = `Hace ${u.seconds_ago} seg`;
      else if (u.seconds_ago < 3600) timeAgoText = `Hace ${Math.floor(u.seconds_ago / 60)} min`;
      else if (u.seconds_ago < 86400) timeAgoText = `Hace ${Math.floor(u.seconds_ago / 3600)} h`;
      else timeAgoText = `Hace ${Math.floor(u.seconds_ago / 86400)} d`;
    }

    // Badge de estado
    let statusBadgeHtml = '';
    if (u.status === 'online') {
      statusBadgeHtml = `
        <span style="display:inline-flex;align-items:center;gap:6px;padding:3px 10px;background:#ECFDF5;color:#065F46;border:1px solid #A7F3D0;border-radius:20px;font-size:11px;font-weight:800">
          <span style="position:relative;display:flex;width:8px;height:8px">
            <span style="animation:ping 1s cubic-bezier(0,0,0.2,1) infinite;position:absolute;display:inline-flex;height:100%;width:100%;border-radius:9999px;background:#34D399;opacity:0.75"></span>
            <span style="position:relative;display:inline-flex;border-radius:9999px;width:8px;height:8px;background:#10B981"></span>
          </span>
          En Línea ${timeAgoText ? `<span style="opacity:0.8;font-weight:600">(${timeAgoText})</span>` : ''}
        </span>
      `;
    } else if (u.status === 'idle') {
      statusBadgeHtml = `
        <span style="display:inline-flex;align-items:center;gap:6px;padding:3px 10px;background:#FFFBEB;color:#92400E;border:1px solid #FDE68A;border-radius:20px;font-size:11px;font-weight:700">
          <span style="width:8px;height:8px;border-radius:9999px;background:#F59E0B"></span>
          Inactivo ${timeAgoText ? `<span style="opacity:0.8;font-weight:600">(${timeAgoText})</span>` : ''}
        </span>
      `;
    } else {
      statusBadgeHtml = `
        <span style="display:inline-flex;align-items:center;gap:6px;padding:3px 10px;background:#F3F4F6;color:#4B5563;border:1px solid #E5E7EB;border-radius:20px;font-size:11px;font-weight:600">
          <span style="width:8px;height:8px;border-radius:9999px;background:#9CA3AF"></span>
          Desconectado
        </span>
      `;
    }

    // Badges de roles
    const uRoles = Array.isArray(u.roles) ? u.roles : (u.roles ? [u.roles] : ['viewer']);
    const rolesHtml = uRoles.map((r: string) => {
      const rc = roleColorMap[r] || { bg: '#F3F4F6', text: '#4B5563', border: '#E5E7EB' };
      return `<span style="display:inline-block;padding:2px 8px;background:${rc.bg};color:${rc.text};border:1px solid ${rc.border};border-radius:8px;font-size:10px;font-weight:800;text-transform:uppercase">${esc(r)}</span>`;
    }).join(' ');

    // Iniciales
    const initials = (u.full_name || u.name || u.email || 'U').split(' ').slice(0, 2).map((w: string) => w[0]?.toUpperCase()).join('');

    // IP limpia
    let cleanIp = u.last_login_ip || 'No registrada';
    if (cleanIp === '0000:0000:0000:0000:0000:0000:0000:0001' || cleanIp === '::1' || cleanIp === '127.0.0.1') {
      cleanIp = 'Servidor Local (LAN)';
    }

    return `
      <tr style="border-bottom:1px solid #F3F4F6;transition:background 0.15s" onmouseover="this.style.background='#F9FAFB'" onmouseout="this.style.background='white'">
        
        <!-- Usuario -->
        <td style="padding:14px 18px">
          <div style="display:flex;align-items:center;gap:12px">
            <div style="width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,#7C3AED,#2446B8);color:white;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;box-shadow:0 2px 4px rgba(36,70,184,0.15);flex-shrink:0">
              ${initials}
            </div>
            <div style="min-width:0">
              <div style="font-weight:700;color:#111827;display:flex;align-items:center;gap:6px">
                <span class="truncate">${esc(u.full_name)}</span>
                ${u.is_current_user ? '<span style="font-size:9px;font-weight:800;background:#EDE9FE;color:#7C3AED;padding:1px 6px;border-radius:6px">TÚ</span>' : ''}
              </div>
              <div style="font-size:11px;color:#6B7280;font-family:monospace" class="truncate">${esc(u.email)}</div>
            </div>
          </div>
        </td>

        <!-- Rol -->
        <td style="padding:14px 18px">
          <div style="display:flex;flex-wrap:wrap;gap:4px">
            ${rolesHtml}
          </div>
        </td>

        <!-- Estado -->
        <td style="padding:14px 18px">
          ${statusBadgeHtml}
        </td>

        <!-- Sede / Sucursal -->
        <td style="padding:14px 18px">
          <div style="font-size:12px;font-weight:600;color:#374151;display:flex;align-items:center;gap:6px">
            <i class="fas fa-building text-slate-400 text-xs"></i>
            <span>${esc(u.branch_name)}</span>
          </div>
        </td>

        <!-- IP -->
        <td style="padding:14px 18px">
          <div style="font-size:11px;font-family:monospace;font-weight:600;color:#4B5563;display:flex;align-items:center;gap:6px">
            <i class="fas fa-network-wired text-slate-400 text-xs"></i>
            <span>${esc(cleanIp)}</span>
          </div>
        </td>

        <!-- Última Actividad / Ingreso -->
        <td style="padding:14px 18px">
          <div style="font-size:11px;color:#111827;font-weight:600">
            ${u.last_activity_at ? `<i class="fas fa-wave-square text-emerald-500 mr-1"></i>${esc(u.last_activity_at.slice(11, 19))}` : '<span style="color:#9CA3AF">--:--:--</span>'}
          </div>
          <div style="font-size:10px;color:#6B7280">
            Ingreso: ${u.last_login_at ? esc(u.last_login_at.slice(0, 16)) : 'Nunca'}
          </div>
        </td>

        <!-- Acciones -->
        <td style="padding:14px 18px;text-align:right">
          ${u.is_current_user ? `
            <span style="font-size:11px;font-weight:700;color:#7C3AED;background:#F5F3FF;padding:4px 10px;border-radius:10px;border:1px solid #DDD6FE;display:inline-block">
              <i class="fas fa-shield mr-1"></i>Sesión en Uso
            </span>
          ` : (u.status === 'online' || u.status === 'idle') ? `
            <button class="btn btn-sm" style="background:#FEF2F2;color:#DC2626;border:1px solid #FCA5A5;border-radius:10px;font-size:11px;font-weight:700;padding:5px 12px;transition:all 0.15s;cursor:pointer" onmouseover="this.style.background='#FEE2E2'" onmouseout="this.style.background='#FEF2F2'" onclick="terminateUserSession('${u.id}', '${esc(u.full_name)}')">
              <i class="fas fa-right-from-bracket mr-1"></i> Forzar Cierre
            </button>
          ` : `
            <span style="font-size:11px;color:#9CA3AF;font-style:italic">Inactivo</span>
          `}
        </td>

      </tr>
    `;
  }).join('');
}

async function terminateUserSession(userId: string, userName: string) {
  if (!confirm(`¿Estás seguro de cerrar forzosamente la sesión de "${userName}"?\n\nEl usuario será desconectado inmediatamente en su próximo latido o intento de acción.`)) {
    return;
  }

  const pb = (window as any).pb;
  const showToast = (window as any).showToast || alert;

  try {
    const res = await fetch(`${pb.baseUrl}/api/superadmin/terminate-session`, {
      method: 'POST',
      headers: pb.headers(),
      body: JSON.stringify({ user_id: userId })
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Error al cerrar sesión');
    }

    showToast(`Sesión de "${userName}" cerrada forzosamente con éxito.`, 'success');
    _loadSAActiveSessions(false);
  } catch (err: any) {
    showToast(`Error al forzar desconexión: ${err.message}`, 'error');
  }
}

// Exponer globalmente
(window as any).terminateUserSession = terminateUserSession;
(window as any)._loadSAActiveSessions = _loadSAActiveSessions;
(window as any)._loadSAServerStatus = _loadSAServerStatus;
(window as any)._saveSAServerConfig = _saveSAServerConfig;

async function _loadSAServerStatus() {
  const panel = document.getElementById('sa-server-autostart-panel');
  const badge = document.getElementById('sa-srv-mode-badge');
  if (!panel) return;

  try {
    const res = await fetch(`${pb.baseUrl}/api/superadmin/server-status`, {
      method: 'GET',
      headers: pb.headers()
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'No se pudo consultar el estado del servidor');
    }

    if (badge) {
      if (data.autostart) {
        badge.style.background = '#ECFDF5';
        badge.style.color = '#059669';
        badge.innerHTML = '<i class="fas fa-circle-check mr-1"></i> Auto-Arranque Activo';
      } else {
        badge.style.background = '#FEF3C7';
        badge.style.color = '#D97706';
        badge.innerHTML = '<i class="fas fa-triangle-exclamation mr-1"></i> Modo Manual / Escritorio';
      }
    }

    const svcPill = (svc: any, label: string) => {
      const running = svc?.status === 'Running';
      const installed = svc?.status && svc.status !== 'NotInstalled';
      const bg = running ? '#ECFDF5' : installed ? '#FEF3C7' : '#FEF2F2';
      const col = running ? '#059669' : installed ? '#D97706' : '#DC2626';
      const txt = running ? 'Activo (Auto)' : installed ? `${svc.status}` : 'No Instalado';
      return `
        <div style="padding:12px 14px;border:1px solid #E5E7EB;border-radius:12px;background:#F9FAFB;display:flex;justify-content:space-between;align-items:center">
          <span style="font-weight:600;color:#111827">${esc(label)}</span>
          <span style="font-size:11px;font-weight:700;padding:3px 10px;border-radius:16px;background:${bg};color:${col}">${esc(txt)}</span>
        </div>`;
    };

    const portPill = (p: any, label: string) => {
      const ok = Boolean(p?.listening);
      return `
        <div style="padding:10px 14px;border:1px solid #E5E7EB;border-radius:10px;display:flex;justify-content:space-between;align-items:center">
          <span style="color:#374151;font-weight:600">${esc(label)} <code style="font-size:11px;color:#6B7280">:${p?.port || '-'}</code></span>
          <span style="font-size:11px;font-weight:700;color:${ok ? '#059669' : '#DC2626'}">
            <i class="fas ${ok ? 'fa-circle-check' : 'fa-circle-xmark'} mr-1"></i>${ok ? 'Escuchando' : 'Inactivo'}
          </span>
        </div>`;
    };

    panel.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:18px">
        <div style="display:flex;flex-direction:column;gap:10px">
          <p style="font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;margin:0">Servicios Nativos de Windows (Sin Login)</p>
          ${svcPill(data.services?.pm2, 'Servicio PM2 (Motor GRAVY)')}
          ${svcPill(data.services?.cloudflared, 'Servicio Cloudflare Tunnel')}
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <p style="font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;margin:0">Salud de Puertos Locales</p>
          ${portPill(data.ports?.main, 'App Contable (PocketBase)')}
          ${portPill(data.ports?.hub, 'GRAVY HUB Central')}
          ${portPill(data.ports?.orchestrator, 'Orquestador / Firma DIAN')}
        </div>
      </div>

      <div style="padding:16px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px">
          <label for="sa-cf-token-input" style="font-size:12px;font-weight:700;color:#1E293B;margin:0">
            Cloudflare Tunnel Token (Zero Trust)
          </label>
          <span style="font-size:11px;font-weight:600;color:${data.cloudflare?.hasToken ? '#059669' : '#D97706'}">
            ${data.cloudflare?.hasToken ? `Configurado (${esc(data.cloudflare.tokenPreview)})` : 'Sin Token configurado'}
          </span>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <input type="password" id="sa-cf-token-input" class="form-input" style="flex:1;min-width:240px;border-radius:10px;padding:9px 12px"
            placeholder="${data.cloudflare?.hasToken ? 'Pegar nuevo Token para reemplazar el actual...' : 'Pegar Tunnel Token de Cloudflare Zero Trust (eyJh...)'}">
          <button class="btn btn-outline" onclick="window._saveSAServerConfig('save-token')">
            <i class="fas fa-floppy-disk mr-1"></i> Guardar Token
          </button>
          <button class="btn btn-primary" onclick="window._saveSAServerConfig('activate-server-mode')">
            <i class="fas fa-bolt mr-1"></i> Activar Auto-Arranque
          </button>
          ${data.autostart ? `
          <button class="btn" style="background:#FEF2F2;color:#DC2626;border:1px solid #FCA5A5" onclick="window._saveSAServerConfig('deactivate-server-mode')">
            <i class="fas fa-power-off mr-1"></i> Desactivar
          </button>` : ''}
        </div>
        <p style="font-size:11px;color:#64748B;margin:10px 0 0 0">
          <i class="fas fa-circle-info mr-1"></i>Si GRAVY no corre aún con permisos de Administrador, ejecute <code>activar-modo-servidor.bat</code> como Administrador en el Windows Server para registrar los servicios por primera vez.
        </p>
      </div>
    `;
  } catch (err: any) {
    if (badge) {
      badge.style.background = '#FEF2F2';
      badge.style.color = '#DC2626';
      badge.textContent = 'Sin Conexión';
    }
    panel.innerHTML = `
      <div style="padding:14px;background:#FEF2F2;border:1px solid #FECACA;border-radius:12px;color:#991B1B;font-size:13px">
        <i class="fas fa-triangle-exclamation mr-2"></i>${esc(err.message)}
      </div>`;
  }
}

async function _saveSAServerConfig(action: 'save-token' | 'activate-server-mode' | 'deactivate-server-mode') {
  const tokenInput = document.getElementById('sa-cf-token-input') as HTMLInputElement | null;
  const token = tokenInput?.value?.trim() || '';
  const showToast = (window as any).showToast || alert;

  if (action === 'save-token' && !token) {
    showToast('Ingresa un Cloudflare Tunnel Token válido antes de guardar.', 'warning');
    return;
  }
  if (action === 'deactivate-server-mode' && !confirm('¿Deseas desactivar el arranque automático sin inicio de sesión en este servidor?')) {
    return;
  }

  try {
    showToast('Aplicando configuración en el servidor...', 'info');
    const res = await fetch(`${pb.baseUrl}/api/superadmin/server-config`, {
      method: 'POST',
      headers: pb.headers(),
      body: JSON.stringify({ cloudflareToken: token, action })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'No se pudo aplicar la configuración');
    }
    showToast(data.message || 'Configuración aplicada.', 'success');
    if (tokenInput) tokenInput.value = '';
    await _loadSAServerStatus();
  } catch (err: any) {
    showToast(err.message || 'Error configurando servidor', 'error');
  }
}

