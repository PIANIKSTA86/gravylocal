import './style.css';

import './geodata.ts';
import './utils.ts';
import './api.ts';
import './auth.ts';
import './router.ts';

// ── Sistema Global de Ayuda Contextual (gravyInfoTip) ──
(function initGravyInfoTips() {
  const escAttr = (s: string) => String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  (window as any).gravyInfoTip = (
    titleOrOpts: string | {
      title: string;
      whatIs?: string;
      purpose?: string;
      howItWorks?: string;
      normative?: string;
      bullets?: string[];
    },
    purpose?: string,
    howItWorks?: string,
    whatIs?: string
  ) => {
    const opts =
      typeof titleOrOpts === 'object' && titleOrOpts !== null
        ? {
            title: String(titleOrOpts.title || ''),
            whatIs: String(titleOrOpts.whatIs || ''),
            purpose: String(titleOrOpts.purpose || ''),
            howItWorks: String(titleOrOpts.howItWorks || ''),
            normative: String(titleOrOpts.normative || ''),
            bullets: Array.isArray(titleOrOpts.bullets) ? titleOrOpts.bullets.map(String).filter(Boolean) : [],
          }
        : {
            title: String(titleOrOpts || ''),
            purpose: purpose || '',
            howItWorks: howItWorks || '',
            whatIs: whatIs || '',
            normative: '',
            bullets: [] as string[],
          };
    const bulletsAttr = opts.bullets.length ? ` data-info-bullets="${escAttr(JSON.stringify(opts.bullets))}"` : '';
    const normAttr = opts.normative ? ` data-info-normative="${escAttr(opts.normative)}"` : '';
    return `<button type="button" class="gravy-info-btn" aria-expanded="false" aria-label="Información sobre ${escAttr(opts.title)}" data-info-title="${escAttr(opts.title)}" data-info-what="${escAttr(opts.whatIs)}" data-info-purpose="${escAttr(opts.purpose)}" data-info-how="${escAttr(opts.howItWorks)}"${normAttr}${bulletsAttr}><i class="fas fa-circle-info" aria-hidden="true"></i></button>`;
  };

  let activeBtn: HTMLElement | null = null;
  let popoverEl: HTMLElement | null = null;
  let hoverCloseTimer: any = null;

  const closePopover = () => {
    if (popoverEl) {
      popoverEl.remove();
      popoverEl = null;
    }
    if (activeBtn) {
      activeBtn.setAttribute('aria-expanded', 'false');
      activeBtn = null;
    }
  };

  const openPopover = (btn: HTMLElement) => {
    clearTimeout(hoverCloseTimer);
    if (activeBtn === btn && popoverEl) return;
    closePopover();

    const title = btn.dataset.infoTitle || 'Información';
    const what = btn.dataset.infoWhat || '';
    const purpose = btn.dataset.infoPurpose || '';
    const how = btn.dataset.infoHow || '';
    const normative = btn.dataset.infoNormative || '';
    let bullets: string[] = [];
    if (btn.dataset.infoBullets) {
      try {
        const parsed = JSON.parse(btn.dataset.infoBullets);
        if (Array.isArray(parsed)) bullets = parsed.map(String);
      } catch {
        bullets = [];
      }
    }

    const el = document.createElement('div');
    el.className = 'gravy-info-popover';
    el.setAttribute('role', 'tooltip');
    el.innerHTML = `
      <div class="gravy-info-popover-title">
        <span><i class="fas fa-circle-info text-indigo-600 mr-1.5"></i>${escAttr(title)}</span>
        <button type="button" class="gravy-info-close" data-info-close="1" aria-label="Cerrar">&times;</button>
      </div>
      ${normative ? `<div class="gravy-info-normative"><i class="fas fa-scale-balanced mr-1"></i>${escAttr(normative)}</div>` : ''}
      ${what ? `<div class="gravy-info-popover-row"><strong>Qué es:</strong> ${escAttr(what)}</div>` : ''}
      ${purpose ? `<div class="gravy-info-popover-row"><strong>Para qué sirve:</strong> ${escAttr(purpose)}</div>` : ''}
      ${how ? `<div class="gravy-info-popover-row"><strong>Cómo funciona:</strong> ${escAttr(how)}</div>` : ''}
      ${bullets.length ? `<ul class="gravy-info-bullets">${bullets.map(b => `<li>${escAttr(b)}</li>`).join('')}</ul>` : ''}
    `;
    document.body.appendChild(el);

    const rect = btn.getBoundingClientRect();
    const popRect = el.getBoundingClientRect();
    const margin = 10;

    let top = rect.bottom + 8;
    if (top + popRect.height > window.innerHeight - margin) {
      top = Math.max(margin, rect.top - popRect.height - 8);
    }
    let left = rect.left - popRect.width / 2 + rect.width / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - popRect.width - margin));

    el.style.top = `${Math.round(top)}px`;
    el.style.left = `${Math.round(left)}px`;

    el.addEventListener('mouseenter', () => clearTimeout(hoverCloseTimer));
    el.addEventListener('mouseleave', () => {
      hoverCloseTimer = setTimeout(closePopover, 160);
    });

    activeBtn = btn;
    popoverEl = el;
    btn.setAttribute('aria-expanded', 'true');
  };

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target.closest('[data-info-close="1"]')) {
      e.preventDefault();
      e.stopPropagation();
      closePopover();
      return;
    }
    const btn = target.closest('.gravy-info-btn') as HTMLElement | null;
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      if (activeBtn === btn && popoverEl) closePopover();
      else openPopover(btn);
      return;
    }
    if (popoverEl && !target.closest('.gravy-info-popover')) {
      closePopover();
    }
  });

  document.addEventListener('mouseover', (e) => {
    const target = e.target as HTMLElement | null;
    const btn = target?.closest('.gravy-info-btn') as HTMLElement | null;
    if (btn) openPopover(btn);
  });

  document.addEventListener('mouseout', (e) => {
    const target = e.target as HTMLElement | null;
    const btn = target?.closest('.gravy-info-btn') as HTMLElement | null;
    if (btn) {
      hoverCloseTimer = setTimeout(closePopover, 180);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePopover();
  });
})();


import './modules/dashboard.ts';
import './modules/plan-cuentas.ts';
import './modules/cost-centers.ts';
import './modules/terceros.ts';
import './modules/tipos-tx.ts';
import './modules/transacciones.ts';
import './modules/configuracion.ts';
import './modules/auditoria.ts';
import './modules/usuarios.ts';
import './modules/facturacion-dian.ts';
import './modules/doc-soporte.ts';
import './modules/cierre.ts';
import './modules/productos.ts';
import './modules/compras.ts';
import './modules/ordenes-compra.ts';
import './modules/compra-sugerida.ts';
import './modules/whatsapp-modal.ts';
import './modules/mobile-link-modal.ts';
import './modules/cotizaciones.ts';
import './modules/pedidos.ts';
import './modules/ventas.ts';
import './modules/resoluciones.ts';
import './modules/licencias.ts';
import './modules/superadmin.ts';
import './modules/despachos.ts';
import './modules/seguimiento-modal.ts';

import './app.ts';
