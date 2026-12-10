/**
 * GRAVY v2.0 — mobile-link-modal.ts
 * Modal interactivo de Vinculación de Aplicaciones Móviles por Código QR (100% Offline-Ready).
 * Soporta arquitectura unificada:
 *   - Híbrido (Conmutación automática Wi-Fi LAN Bodega <-> HTTPS Nube / Cloudflare Tunnel)
 *   - Solo Nube (Oracle Cloud / VPS SaaS directo por HTTPS)
 *   - Solo Red Local (Operación cerrada en bodega por IP LAN)
 */

'use strict';

import QRCode from 'qrcode';

export type MobileLinkMode = 'hybrid' | 'cloud' | 'lan';

export interface MobileConnectionPayload {
  v: 2;
  app: 'gravy-erp';
  mode: MobileLinkMode;
  name: string;
  nit: string;
  port: number;
  wan?: string;
  lan?: string;
  hub?: string;
}

const STYLE_ELEMENT_ID = 'gravy-mobile-qr-styles';

function injectMobileQrStyles(): void {
  if (document.getElementById(STYLE_ELEMENT_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ELEMENT_ID;
  style.textContent = `
    .mqr-shell {
      display: grid;
      grid-template-columns: minmax(268px, 5fr) minmax(0, 7fr);
      gap: 22px;
      align-items: start;
      color: #0F172A;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    }
    @media (max-width: 760px) {
      .mqr-shell {
        grid-template-columns: 1fr;
        gap: 16px;
      }
    }
    .mqr-pass-card {
      background: #FCFBF8;
      border: 1px solid hsl(220, 18%, 88%);
      border-radius: 18px;
      padding: 20px;
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.94),
        0 1px 2px rgba(15, 23, 42, 0.05),
        0 10px 24px -6px rgba(15, 23, 42, 0.08),
        0 22px 44px -14px rgba(109, 40, 217, 0.09);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      position: relative;
    }
    .mqr-qr-stage {
      width: 224px;
      height: 224px;
      background: #FFFFFF;
      border: 1px solid hsl(214, 26%, 90%);
      border-radius: 16px;
      padding: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px -2px rgba(15, 23, 42, 0.06);
      margin: 12px 0 14px;
    }
    .mqr-qr-stage svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .mqr-mode-group {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
      background: #F1F5F9;
      padding: 5px;
      border-radius: 13px;
      border: 1px solid #E2E8F0;
    }
    @media (max-width: 520px) {
      .mqr-mode-group {
        grid-template-columns: 1fr;
      }
    }
    .mqr-mode-btn {
      min-height: 44px;
      border-radius: 9px;
      border: 1px solid transparent;
      background: transparent;
      color: #475569;
      font-size: 12px;
      font-weight: 600;
      padding: 6px 10px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      line-height: 1.2;
      transition:
        transform 0.15s cubic-bezier(0.16, 1, 0.3, 1),
        background-color 0.15s ease,
        color 0.15s ease,
        box-shadow 0.16s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .mqr-mode-btn:hover {
      color: #0F172A;
      background: rgba(255, 255, 255, 0.55);
    }
    .mqr-mode-btn:active {
      transform: scale(0.97);
    }
    .mqr-mode-btn.active {
      background: #FFFFFF;
      color: #0F172A;
      border-color: #CBD5E1;
      box-shadow: 0 2px 6px -1px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.04);
    }
    .mqr-tactile-btn {
      min-height: 40px;
      transition: transform 0.14s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.15s ease, background-color 0.15s ease;
    }
    .mqr-tactile-btn:active {
      transform: scale(0.97);
    }
    .mqr-num {
      font-variant-numeric: tabular-nums;
    }
    .mqr-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 9999px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.01em;
    }
    .mqr-pill-hybrid {
      background: hsl(252, 85%, 96%);
      color: hsl(258, 72%, 42%);
      border: 1px solid hsl(252, 75%, 88%);
    }
    .mqr-pill-cloud {
      background: hsl(152, 65%, 95%);
      color: hsl(154, 72%, 28%);
      border: 1px solid hsl(152, 55%, 82%);
    }
    .mqr-pill-lan {
      background: hsl(204, 88%, 95%);
      color: hsl(206, 78%, 34%);
      border: 1px solid hsl(204, 76%, 84%);
    }
    .mqr-url-input {
      width: 100%;
      height: 38px;
      border-radius: 10px;
      border: 1px solid #CBD5E1;
      background: #FFFFFF;
      padding: 0 11px;
      font-size: 12.5px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      color: #0F172A;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .mqr-url-input:focus {
      outline: none;
      border-color: #6D28D9;
      box-shadow: 0 0 0 3px rgba(109, 40, 217, 0.12);
    }
  `;
  document.head.appendChild(style);
}

function cleanUrl(raw: string): string {
  const trimmed = String(raw || '').trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (!/^https?:\/\//i.test(trimmed)) {
    return (trimmed.includes('192.168.') || trimmed.includes('10.') || trimmed.includes('localhost') || /:\d+$/.test(trimmed))
      ? `http://${trimmed}`
      : `https://${trimmed}`;
  }
  return trimmed;
}

function isLoopbackHost(urlStr: string): boolean {
  try {
    const u = new URL(urlStr);
    return u.hostname === 'localhost' || u.hostname === '127.0.0.1';
  } catch {
    return false;
  }
}

function isPrivateLanHost(urlStr: string): boolean {
  try {
    const u = new URL(urlStr);
    const h = u.hostname;
    return /^192\.168\./.test(h) || /^10\./.test(h) || /^172\.(1[6-9]|2\d|3[0-1])\./.test(h);
  } catch {
    return false;
  }
}

function encodeBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => { binary += String.fromCharCode(b); });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function detectEnvironmentDefaults(savedWan: string, savedLan: string, savedHub: string, savedMode: string) {
  const currentBase = cleanUrl((window as any).PB_URL || (window as any).pb?.baseUrl || window.location.origin);
  const currentHub = cleanUrl((window as any).HUB_URL || '');

  let parsedPort = 8090;
  try {
    const u = new URL(currentBase);
    if (u.port) {
      parsedPort = parseInt(u.port, 10) || 8090;
    } else {
      const m = u.hostname.match(/^e(\d{4,5})\./i);
      if (m) parsedPort = parseInt(m[1], 10);
    }
  } catch (_) {}

  const currentIsHttpsDomain = currentBase.startsWith('https://') && !isPrivateLanHost(currentBase) && !isLoopbackHost(currentBase);
  const currentIsLanIp = isPrivateLanHost(currentBase);

  const wanUrl = cleanUrl(savedWan || (currentIsHttpsDomain ? currentBase : ''));
  const lanUrl = cleanUrl(savedLan || (currentIsLanIp ? currentBase : (isLoopbackHost(currentBase) ? currentBase : '')));
  const hubUrl = cleanUrl(savedHub || currentHub);

  let mode: MobileLinkMode = 'hybrid';
  if (savedMode === 'cloud' || savedMode === 'lan' || savedMode === 'hybrid') {
    mode = savedMode;
  } else if (wanUrl && (!lanUrl || isLoopbackHost(lanUrl))) {
    mode = 'cloud';
  } else if (!wanUrl && lanUrl) {
    mode = 'lan';
  }

  return { wanUrl, lanUrl, hubUrl, port: parsedPort, mode, currentIsHttpsDomain };
}

async function measureEndpointPing(baseUrl: string): Promise<{ ok: boolean; ms: number }> {
  if (!baseUrl) return { ok: false, ms: 0 };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 2600);
  const t0 = performance.now();
  try {
    const res = await fetch(`${cleanUrl(baseUrl)}/api/health`, {
      method: 'GET',
      signal: ctrl.signal,
      cache: 'no-store'
    });
    clearTimeout(timer);
    return { ok: res.ok, ms: Math.max(1, Math.round(performance.now() - t0)) };
  } catch {
    clearTimeout(timer);
    return { ok: false, ms: 0 };
  }
}

/**
 * Abre el modal de Vinculación de App Móvil por Código QR (Web Design System + Human Interface).
 */
export async function openMobileLinkModal(): Promise<void> {
  injectMobileQrStyles();

  const API = (window as any).API;
  const pb = (window as any).pb;
  const esc = (window as any).esc || ((s: any) => String(s ?? ''));
  const canEdit = typeof (window as any).can === 'function' ? (window as any).can('canWrite') : true;

  const activeCompany = (() => {
    try {
      return JSON.parse(localStorage.getItem('gravy_active_company') || '{}');
    } catch {
      return {};
    }
  })();

  const [
    settingName,
    settingNit,
    savedWan,
    savedLan,
    savedHub,
    savedMode
  ] = await Promise.all([
    API?.getSetting?.('company_name').catch(() => '') || '',
    API?.getSetting?.('company_nit').catch(() => '') || '',
    API?.getSetting?.('mobile_wan_url').catch(() => '') || '',
    API?.getSetting?.('mobile_lan_url').catch(() => '') || '',
    API?.getSetting?.('mobile_hub_url').catch(() => '') || '',
    API?.getSetting?.('mobile_link_mode').catch(() => '') || ''
  ]);

  const companyName = String(settingName || activeCompany.company_name || 'Empresa GRAVY').trim();
  const companyNit = String(settingNit || activeCompany.company_nit || '—').trim();
  const defaults = detectEnvironmentDefaults(savedWan, savedLan, savedHub, savedMode);

  let currentMode: MobileLinkMode = defaults.mode;

  const bodyHtml = `
    <div class="mqr-shell py-1">
      <!-- ANCLA VISUAL IZQUIERDA (42%): TARJETA FÍSICA DE VINCULACIÓN QR -->
      <div class="mqr-pass-card">
        <div id="mqr-mode-pill" class="mqr-pill mqr-pill-hybrid mb-2">
          <span class="w-1.5 h-1.5 rounded-full bg-current"></span>
          <span>Híbrido · LAN + Nube</span>
        </div>

        <div class="font-bold text-sm text-slate-900 leading-tight max-w-[230px]" style="text-wrap: balance;">
          ${esc(companyName)}
        </div>
        <div class="text-[11px] text-slate-500 mt-0.5 mqr-num">
          NIT ${esc(companyNit)} · Instancia :${defaults.port}
        </div>

        <div id="mqr-svg-box" class="mqr-qr-stage" aria-label="Código QR de conexión móvil">
          <i class="fas fa-spinner fa-spin text-slate-400 text-xl"></i>
        </div>

        <p class="text-[11.5px] text-slate-600 leading-relaxed max-w-[240px]" style="text-wrap: pretty;">
          Abre la App Móvil <strong>GRAVY</strong>, toca <strong>Vincular empresa</strong> y apunta la cámara a este recuadro.
        </p>

        <div class="w-full grid grid-cols-2 gap-2 mt-3.5 pt-3 border-t border-slate-200/80">
          <button type="button" id="btn-mqr-copy-code" class="btn btn-outline btn-sm mqr-tactile-btn text-xs flex items-center justify-center gap-1.5">
            <i class="fas fa-copy text-slate-600"></i>
            <span>Copiar clave</span>
          </button>
          <button type="button" id="btn-mqr-download-png" class="btn btn-secondary btn-sm mqr-tactile-btn text-xs flex items-center justify-center gap-1.5">
            <i class="fas fa-download"></i>
            <span>Tarjeta PNG</span>
          </button>
        </div>
      </div>

      <!-- COLUMNA DERECHA (58%): CONFIGURADOR DE RUTAS Y VERIFICADOR EN VIVO -->
      <div class="space-y-3.5">
        <div>
          <label class="block text-xs font-bold text-slate-800 mb-1.5">
            1. ¿Dónde usarán el celular tus equipos?
          </label>
          <div class="mqr-mode-group" role="tablist" aria-label="Modo de conexión móvil">
            <button type="button" class="mqr-mode-btn ${currentMode === 'hybrid' ? 'active' : ''}" data-mqr-mode="hybrid">
              <span><i class="fas fa-arrows-left-right-to-line mr-1 text-violet-600"></i>Híbrido</span>
              <span class="text-[10px] font-normal text-slate-500">Bodega Wi-Fi + Calle 4G</span>
            </button>
            <button type="button" class="mqr-mode-btn ${currentMode === 'cloud' ? 'active' : ''}" data-mqr-mode="cloud">
              <span><i class="fas fa-cloud mr-1 text-emerald-600"></i>Solo Nube</span>
              <span class="text-[10px] font-normal text-slate-500">Oracle VPS / HTTPS</span>
            </button>
            <button type="button" class="mqr-mode-btn ${currentMode === 'lan' ? 'active' : ''}" data-mqr-mode="lan">
              <span><i class="fas fa-wifi mr-1 text-sky-600"></i>Solo Bodega</span>
              <span class="text-[10px] font-normal text-slate-500">Red Wi-Fi Local (LAN)</span>
            </button>
          </div>
        </div>

        <div id="mqr-loopback-warning" class="hidden p-3 rounded-xl border border-amber-200 bg-amber-50/90 text-[11.5px] text-amber-950 leading-relaxed">
          <div class="font-bold flex items-center gap-1.5 text-amber-900 mb-0.5">
            <i class="fas fa-triangle-exclamation text-amber-600"></i>
            <span>Reemplaza "localhost" por la IP Wi-Fi del servidor</span>
          </div>
          Un celular no puede conectarse a <code>localhost</code> ni <code>127.0.0.1</code> porque buscaría dentro del propio teléfono. Escribe la IP de red local de este equipo (por ejemplo <code>http://192.168.1.50:${defaults.port}</code>).
        </div>

        <div class="bg-slate-50/80 border border-slate-200 rounded-2xl p-3.5 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-800">2. Rutas codificadas en el QR</span>
            <button type="button" id="btn-mqr-ping" class="text-[11px] font-semibold text-violet-700 hover:text-violet-900 cursor-pointer bg-violet-50 hover:bg-violet-100 border border-violet-200 px-2.5 py-1 rounded-lg transition-colors">
              <i class="fas fa-satellite-dish mr-1"></i>Probar respuesta
            </button>
          </div>

          <div id="mqr-field-wan">
            <div class="flex items-center justify-between mb-1">
              <label for="mqr-input-wan" class="text-[11.5px] font-semibold text-slate-700">
                URL Nube / Cloudflare Tunnel (4G afuera de oficina)
              </label>
              <span id="mqr-ping-wan" class="text-[10.5px] text-slate-400 mqr-num"></span>
            </div>
            <input id="mqr-input-wan" type="url" class="mqr-url-input" value="${esc(defaults.wanUrl)}" placeholder="https://app.tu-dominio.com" />
          </div>

          <div id="mqr-field-lan">
            <div class="flex items-center justify-between mb-1">
              <label for="mqr-input-lan" class="text-[11.5px] font-semibold text-slate-700">
                URL Red Local Wi-Fi (Dentro de bodega u oficina)
              </label>
              <span id="mqr-ping-lan" class="text-[10.5px] text-slate-400 mqr-num"></span>
            </div>
            <input id="mqr-input-lan" type="url" class="mqr-url-input" value="${esc(defaults.lanUrl)}" placeholder="http://192.168.1.50:${defaults.port}" />
          </div>

          <div>
            <div class="flex items-center justify-between mb-1">
              <label for="mqr-input-hub" class="text-[11.5px] font-semibold text-slate-700">
                URL HUB Multi-Empresa (Opcional para asesores multi-compañía)
              </label>
              <span id="mqr-ping-hub" class="text-[10.5px] text-slate-400 mqr-num"></span>
            </div>
            <input id="mqr-input-hub" type="url" class="mqr-url-input" value="${esc(defaults.hubUrl)}" placeholder="https://hub.tu-dominio.com" />
          </div>
        </div>

        <div class="p-3 rounded-xl border border-slate-200 bg-white flex items-start gap-2.5 text-[11.5px] text-slate-600">
          <i class="fas fa-shield-halved text-slate-500 mt-0.5"></i>
          <div class="leading-relaxed">
            <strong>Un solo desarrollo Web + Móvil:</strong> este QR solo comparte las direcciones de conexión de la empresa (nunca incluye contraseñas ni tokens). Cada vendedor, conductor, cajero o copropietario inicia sesión después con su propio usuario.
          </div>
        </div>

        <details class="group text-[11px] text-slate-500">
          <summary class="cursor-pointer font-semibold text-slate-600 hover:text-slate-900 select-none">
            Ver carga técnica JSON para equipo móvil (NetworkManager v2)
          </summary>
          <pre id="mqr-json-preview" class="mt-2 p-2.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-[10.5px] overflow-x-auto leading-relaxed"></pre>
        </details>
      </div>
    </div>
  `;

  const footerHtml = `
    <div class="flex flex-wrap items-center justify-between w-full gap-2">
      <span class="text-[11px] text-slate-400 hidden sm:inline">Generado localmente sin enviar datos a terceros</span>
      <div class="flex items-center gap-2 ml-auto">
        ${canEdit ? `<button type="button" id="btn-mqr-save-defaults" class="btn btn-primary btn-sm mqr-tactile-btn"><i class="fas fa-floppy-disk mr-1"></i>Guardar rutas en esta empresa</button>` : ''}
        <button type="button" class="btn btn-outline btn-sm mqr-tactile-btn" onclick="closeModal()">Cerrar</button>
      </div>
    </div>
  `;

  (window as any).openModal('Vincular Aplicación Móvil por Código QR', bodyHtml, footerHtml, false, null, true);

  // Referencias del DOM recién montado
  const svgBox = document.getElementById('mqr-svg-box');
  const modePill = document.getElementById('mqr-mode-pill');
  const warnBox = document.getElementById('mqr-loopback-warning');
  const fieldWan = document.getElementById('mqr-field-wan');
  const fieldLan = document.getElementById('mqr-field-lan');
  const inputWan = document.getElementById('mqr-input-wan') as HTMLInputElement | null;
  const inputLan = document.getElementById('mqr-input-lan') as HTMLInputElement | null;
  const inputHub = document.getElementById('mqr-input-hub') as HTMLInputElement | null;
  const jsonPreview = document.getElementById('mqr-json-preview');

  const buildPayload = (): MobileConnectionPayload => {
    const wan = cleanUrl(inputWan?.value || '');
    const lan = cleanUrl(inputLan?.value || '');
    const hub = cleanUrl(inputHub?.value || '');

    const payload: MobileConnectionPayload = {
      v: 2,
      app: 'gravy-erp',
      mode: currentMode,
      name: companyName,
      nit: companyNit,
      port: defaults.port
    };
    if ((currentMode === 'hybrid' || currentMode === 'cloud') && wan) payload.wan = wan;
    if ((currentMode === 'hybrid' || currentMode === 'lan') && lan) payload.lan = lan;
    if (hub && !isLoopbackHost(hub)) payload.hub = hub;
    return payload;
  };

  const refreshQrAndUi = async () => {
    if (fieldWan) fieldWan.style.display = currentMode === 'lan' ? 'none' : 'block';
    if (fieldLan) fieldLan.style.display = currentMode === 'cloud' ? 'none' : 'block';

    if (modePill) {
      if (currentMode === 'hybrid') {
        modePill.className = 'mqr-pill mqr-pill-hybrid mb-2';
        modePill.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-current"></span><span>Híbrido · LAN + Nube</span>';
      } else if (currentMode === 'cloud') {
        modePill.className = 'mqr-pill mqr-pill-cloud mb-2';
        modePill.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-current"></span><span>Nube Directa · HTTPS</span>';
      } else {
        modePill.className = 'mqr-pill mqr-pill-lan mb-2';
        modePill.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-current"></span><span>Solo Bodega · Wi-Fi LAN</span>';
      }
    }

    const lanVal = cleanUrl(inputLan?.value || '');
    const showLoopbackWarn = (currentMode === 'hybrid' || currentMode === 'lan') && (!lanVal || isLoopbackHost(lanVal));
    if (warnBox) {
      warnBox.classList.toggle('hidden', !showLoopbackWarn);
    }

    const payload = buildPayload();
    const jsonCompact = JSON.stringify(payload);
    if (jsonPreview) {
      jsonPreview.textContent = JSON.stringify(payload, null, 2);
    }

    if (!svgBox) return;
    const hasValidTarget = Boolean(payload.wan || (payload.lan && !isLoopbackHost(payload.lan)));
    if (!hasValidTarget) {
      svgBox.innerHTML = `
        <div class="text-center px-3 space-y-1.5">
          <i class="fas fa-plug-circle-exclamation text-2xl text-amber-500"></i>
          <div class="text-[11px] font-semibold text-slate-700">Falta una dirección alcanzable</div>
          <div class="text-[10px] text-slate-400">Ingresa la URL HTTPS de nube o la IP Wi-Fi local (ej. 192.168.1.50:${defaults.port}) para generar el QR.</div>
        </div>
      `;
      return;
    }

    try {
      const svgMarkup = await QRCode.toString(jsonCompact, {
        type: 'svg',
        errorCorrectionLevel: 'M',
        margin: 1,
        color: {
          dark: '#0F172A',
          light: '#FFFFFF'
        }
      });
      svgBox.innerHTML = svgMarkup;
    } catch (err: any) {
      svgBox.innerHTML = `<span class="text-xs text-rose-600">Error QR: ${esc(err.message)}</span>`;
    }
  };

  // Botones de selección de modo
  document.querySelectorAll('[data-mqr-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = (btn as HTMLElement).getAttribute('data-mqr-mode') as MobileLinkMode;
      if (!m) return;
      currentMode = m;
      document.querySelectorAll('[data-mqr-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      refreshQrAndUi();
    });
  });

  [inputWan, inputLan, inputHub].forEach((inp) => {
    inp?.addEventListener('input', () => {
      refreshQrAndUi();
    });
  });

  // Botón de prueba de latencia en vivo
  document.getElementById('btn-mqr-ping')?.addEventListener('click', async () => {
    const runCheck = async (urlVal: string, badgeId: string) => {
      const el = document.getElementById(badgeId);
      if (!el) return;
      const cleaned = cleanUrl(urlVal);
      if (!cleaned) {
        el.innerHTML = '<span class="text-slate-400">Sin configurar</span>';
        return;
      }
      el.innerHTML = '<i class="fas fa-spinner fa-spin text-slate-400"></i> Probando...';
      const res = await measureEndpointPing(cleaned);
      if (res.ok) {
        el.innerHTML = `<span class="text-emerald-700 font-semibold"><i class="fas fa-circle-check mr-0.5"></i>Activo · ${res.ms} ms</span>`;
      } else {
        el.innerHTML = `<span class="text-amber-700 font-semibold"><i class="fas fa-circle-exclamation mr-0.5"></i>Sin respuesta desde este navegador</span>`;
      }
    };

    await Promise.all([
      currentMode !== 'lan' ? runCheck(inputWan?.value || '', 'mqr-ping-wan') : Promise.resolve(),
      currentMode !== 'cloud' ? runCheck(inputLan?.value || '', 'mqr-ping-lan') : Promise.resolve(),
      inputHub?.value ? runCheck(inputHub.value, 'mqr-ping-hub') : Promise.resolve()
    ]);
  });

  // Copiar clave compacta para enviar por WhatsApp o correo a vendedores fuera de sede
  document.getElementById('btn-mqr-copy-code')?.addEventListener('click', async () => {
    const payload = buildPayload();
    if (!payload.wan && (!payload.lan || isLoopbackHost(payload.lan))) {
      (window as any).showToast?.('Configura primero una URL HTTPS o IP LAN válida antes de copiar la clave', 'warning');
      return;
    }
    const linkCode = `gravy://connect?c=${encodeBase64Url(JSON.stringify(payload))}`;
    try {
      await navigator.clipboard.writeText(linkCode);
      (window as any).showToast?.('Clave de vinculación copiada al portapapeles', 'success');
    } catch {
      (window as any).showToast?.('No se pudo acceder al portapapeles del navegador', 'error');
    }
  });

  // Descargar tarjeta PNG imprimible / compartible por WhatsApp
  document.getElementById('btn-mqr-download-png')?.addEventListener('click', async () => {
    const payload = buildPayload();
    if (!payload.wan && (!payload.lan || isLoopbackHost(payload.lan))) {
      (window as any).showToast?.('Ingresa una URL HTTPS o IP LAN válida antes de descargar la tarjeta', 'warning');
      return;
    }

    try {
      const qrDataUrl = await QRCode.toDataURL(JSON.stringify(payload), {
        errorCorrectionLevel: 'M',
        margin: 1,
        width: 520,
        color: { dark: '#0F172A', light: '#FFFFFF' }
      });

      const canvas = document.createElement('canvas');
      canvas.width = 840;
      canvas.height = 1040;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Fondo cálido editorial (anti-halation)
      ctx.fillStyle = '#FAF9F5';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Marco interior
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 3;
      ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

      // Encabezado
      ctx.fillStyle = '#6D28D9';
      ctx.font = '700 22px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('GRAVY ERP · ACCESO MÓVIL OFICIAL', canvas.width / 2, 108);

      ctx.fillStyle = '#0F172A';
      ctx.font = '800 34px system-ui, -apple-system, sans-serif';
      ctx.fillText(companyName.slice(0, 38), canvas.width / 2, 162);

      ctx.fillStyle = '#64748B';
      ctx.font = '600 21px system-ui, -apple-system, sans-serif';
      const modeLabel = currentMode === 'hybrid' ? 'Modo Híbrido (Wi-Fi Bodega + Nube 4G)' : currentMode === 'cloud' ? 'Modo Nube Directa (HTTPS)' : 'Modo Red Local Bodega (Wi-Fi LAN)';
      ctx.fillText(`NIT ${companyNit}  ·  ${modeLabel}`, canvas.width / 2, 202);

      // Caja blanca del QR
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(150, 240, 540, 540);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 2;
      ctx.strokeRect(150, 240, 540, 540);

      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('No se pudo renderizar el QR'));
        img.src = qrDataUrl;
      });
      ctx.drawImage(img, 160, 250, 520, 520);

      // Instrucciones inferiores
      ctx.fillStyle = '#1E293B';
      ctx.font = '700 22px system-ui, -apple-system, sans-serif';
      ctx.fillText('Escanea desde la App Móvil GRAVY -> "Vincular empresa"', canvas.width / 2, 838);

      ctx.fillStyle = '#475569';
      ctx.font = '500 18px ui-monospace, monospace';
      const primaryRoute = payload.wan || payload.lan || '';
      const secondaryRoute = payload.wan && payload.lan ? `LAN: ${payload.lan}` : '';
      ctx.fillText(primaryRoute.slice(0, 58), canvas.width / 2, 885);
      if (secondaryRoute) {
        ctx.fillText(secondaryRoute.slice(0, 58), canvas.width / 2, 916);
      }

      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 16px system-ui, -apple-system, sans-serif';
      ctx.fillText('Este código solo configura el servidor destino. Requiere usuario y contraseña.', canvas.width / 2, 968);

      const safeFile = companyName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 32) || 'empresa';
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `QR_Movil_GRAVY_${safeFile}.png`;
      a.click();
      (window as any).showToast?.('Tarjeta QR descargada en PNG lista para compartir o imprimir', 'success');
    } catch (err: any) {
      (window as any).showToast?.('Error al generar tarjeta PNG: ' + err.message, 'error');
    }
  });

  // Guardar rutas predeterminadas en la colección settings de la empresa
  document.getElementById('btn-mqr-save-defaults')?.addEventListener('click', async () => {
    if (!API?.setSetting) return;
    try {
      const wan = cleanUrl(inputWan?.value || '');
      const lan = cleanUrl(inputLan?.value || '');
      const hub = cleanUrl(inputHub?.value || '');
      await Promise.all([
        API.setSetting('mobile_wan_url', wan),
        API.setSetting('mobile_lan_url', lan),
        API.setSetting('mobile_hub_url', hub),
        API.setSetting('mobile_link_mode', currentMode)
      ]);
      (window as any).showToast?.('Rutas móviles guardadas para esta empresa', 'success');
    } catch (err: any) {
      (window as any).showToast?.('No se pudieron guardar las rutas: ' + (err.message || err), 'error');
    }
  });

  await refreshQrAndUi();
}

(window as any).openMobileLinkModal = openMobileLinkModal;
