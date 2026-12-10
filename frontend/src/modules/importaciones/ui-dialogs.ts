/**
 * Diálogos accesibles alineados con web-design-system para reemplazar confirm() y prompt() nativos.
 */

export function openImpConfirmDialog(opts: {
  title: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
}): Promise<boolean> {
  return new Promise((resolve) => {
    const existing = document.getElementById('imp-dialog-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'imp-dialog-overlay';
    overlay.className = 'imp-drawer-backdrop';
    overlay.style.cssText = 'display:flex;align-items:center;justify-content:center;padding:16px;z-index:10050;';

    const esc = (window as any).esc || ((s: string) => String(s));
    overlay.innerHTML = `
      <div class="imp-surface rounded-2xl shadow-2xl max-w-md w-full p-5 space-y-4 anim-slide-up" role="dialog" aria-modal="true">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${opts.danger ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'}">
            <i class="fas ${opts.danger ? 'fa-triangle-exclamation' : 'fa-circle-question'} text-lg"></i>
          </div>
          <div class="flex-1">
            <h4 class="font-bold text-sm" style="color:var(--imp-text-main)">${esc(opts.title)}</h4>
            <p class="text-xs mt-1 leading-relaxed" style="color:var(--imp-text-muted)">${esc(opts.message)}</p>
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t" style="border-color:var(--imp-border-subtle)">
          <button type="button" class="btn btn-outline btn-sm imp-touch-target" id="imp-dlg-cancel">Cancelar</button>
          <button type="button" class="btn ${opts.danger ? 'btn-danger' : 'btn-primary'} btn-sm imp-touch-target" id="imp-dlg-ok">${esc(opts.confirmLabel || 'Confirmar')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    const cleanup = (val: boolean) => {
      overlay.remove();
      resolve(val);
    };
    overlay.querySelector('#imp-dlg-cancel')?.addEventListener('click', () => cleanup(false));
    overlay.querySelector('#imp-dlg-ok')?.addEventListener('click', () => cleanup(true));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) cleanup(false);
    });
  });
}

export function openImpPromptDialog(opts: {
  title: string;
  message: string;
  placeholder?: string;
  confirmLabel?: string;
}): Promise<string | null> {
  return new Promise((resolve) => {
    const existing = document.getElementById('imp-dialog-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'imp-dialog-overlay';
    overlay.className = 'imp-drawer-backdrop';
    overlay.style.cssText = 'display:flex;align-items:center;justify-content:center;padding:16px;z-index:10050;';

    const esc = (window as any).esc || ((s: string) => String(s));
    overlay.innerHTML = `
      <div class="imp-surface rounded-2xl shadow-2xl max-w-md w-full p-5 space-y-4 anim-slide-up" role="dialog" aria-modal="true">
        <div>
          <h4 class="font-bold text-sm" style="color:var(--imp-text-main)">${esc(opts.title)}</h4>
          <p class="text-xs mt-1 leading-relaxed" style="color:var(--imp-text-muted)">${esc(opts.message)}</p>
        </div>
        <textarea id="imp-dlg-input" class="form-input w-full text-xs" rows="3" placeholder="${esc(opts.placeholder || 'Escribe aquí...')}"></textarea>
        <div class="flex justify-end gap-2 pt-2 border-t" style="border-color:var(--imp-border-subtle)">
          <button type="button" class="btn btn-outline btn-sm imp-touch-target" id="imp-dlg-cancel">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm imp-touch-target" id="imp-dlg-ok">${esc(opts.confirmLabel || 'Aceptar')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    const input = overlay.querySelector('#imp-dlg-input') as HTMLTextAreaElement;
    input?.focus();

    const cleanup = (val: string | null) => {
      overlay.remove();
      resolve(val);
    };
    overlay.querySelector('#imp-dlg-cancel')?.addEventListener('click', () => cleanup(null));
    overlay.querySelector('#imp-dlg-ok')?.addEventListener('click', () => cleanup(input?.value ?? ''));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) cleanup(null);
    });
  });
}
