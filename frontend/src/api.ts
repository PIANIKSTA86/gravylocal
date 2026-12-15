/**
 * GRAVY v2.0 ï¿½ api.js
 * Capa de acceso a PocketBase REST API.
 * Reemplaza completamente a SQL.js / localStorage.
 */

'use strict';

/* -- URL base ï¿½ detecta automaticamente el servidor ------- */
// PB_URL is resolved dynamically via pb.baseUrl to support multi-tenant routing

/* -- Cliente minimo PocketBase (sin SDK externo) ----------- */
const pb = {
  _token: null,
  _user: null,
  _baseUrl: null,

  get baseUrl() { return this._baseUrl ?? (window as any).PB_URL ?? window.location.origin; },
  set baseUrl(v) { this._baseUrl = v; (window as any).PB_URL = v; },

  get authToken() { return this._token ?? localStorage.getItem('pb_token'); },
  set authToken(v) { this._token = v; if (v) localStorage.setItem('pb_token', v); else localStorage.removeItem('pb_token'); },

  get authStore() {
    const self = this;
    return {
      get token() { return self.authToken || localStorage.getItem('pb_token') || ''; },
      get model() { return self.currentUser; },
      get isValid() { return !!(self.authToken || localStorage.getItem('pb_token')); },
      clear() { self.authToken = null; self.currentUser = null; }
    };
  },

  get currentUser() {
    if (this._user) return this._user;
    try {
      return JSON.parse(localStorage.getItem('pb_user') ?? 'null');
    } catch {
      localStorage.removeItem('pb_user');
      return null;
    }
  },
  set currentUser(v) {
    this._user = v;
    if (v) {
      localStorage.setItem('pb_user', JSON.stringify(v));
      const uLabel = String(v.full_name || v.name || v.username || v.email || '').trim();
      if (uLabel) {
        localStorage.setItem('user_name', uLabel);
        sessionStorage.setItem('user_name', uLabel);
      }
    } else {
      localStorage.removeItem('pb_user');
      localStorage.removeItem('user_name');
      sessionStorage.removeItem('user_name');
    }
  },

  // Escapa valores usados dentro del DSL de filtros de PocketBase.
  escapeFilterValue(v) {
    return String(v ?? '')
      .replace(/\\/g, '\\\\')
      .replace(/"/g, '\\"')
      .replace(/\r?\n/g, ' ')
      .trim();
  },

  headers() {
    const h = { 'Content-Type': 'application/json' };
    if (this.authToken) h['Authorization'] = `Bearer ${this.authToken}`;
    return h;
  },

  /** GET /api/collections/:col/records con filtro y paginación */
  async list(collection, { filter = '', sort = '', page = 1, perPage = 200, expand = '', fields = '', skipTotal = false, ignoreBranch = false, ignoreCostCenter = false } = {}) {
    const branchScoped = ['transactions', 'tx_lines', 'invoices', 'purchase_invoices', 'inventory_movements', 'payroll_periods', 'pos_registers', 'pos_shifts', 'sales_orders', 'purchase_orders', 'niif_assets'];
    const activeBranchId = localStorage.getItem('active_branch_id');
    if (activeBranchId && activeBranchId !== 'TODAS' && activeBranchId !== 'ALL' && branchScoped.includes(collection) && !ignoreBranch) {
      const branchFilter = `branch_id = "${this.escapeFilterValue(activeBranchId)}"`;
      filter = filter ? `(${filter}) && ${branchFilter}` : branchFilter;
    }

    const costCenterScoped = ['tx_lines', 'inventory_movements', 'niif_assets'];
    const activeCostCenterId = localStorage.getItem('active_cost_center_id');
    if (activeCostCenterId && activeCostCenterId !== 'TODOS' && activeCostCenterId !== 'ALL' && costCenterScoped.includes(collection) && !ignoreCostCenter) {
      const ccFilter = `cost_center_id = "${this.escapeFilterValue(activeCostCenterId)}"`;
      filter = filter ? `(${filter}) && ${ccFilter}` : ccFilter;
    }

    const params = new URLSearchParams({ page: String(page), perPage: String(perPage) });
    if (filter) params.set('filter', filter);
    if (sort) params.set('sort', sort);
    if (expand) params.set('expand', expand);
    if (fields) params.set('fields', fields);
    if (skipTotal) params.set('skipTotal', '1');
    const res = await fetch(`${pb.baseUrl}/api/collections/${collection}/records?${params}`, {
      headers: this.headers(),
    });
    if (!res.ok) throw await this._err(res);
    return res.json(); // { page, perPage, totalItems, totalPages, items: [...] }
  },

  _catalogCache: new Map<string, { ts: number; data: any[] }>(),
  _inFlightListAll: new Map<string, Promise<any[]>>(),
  _cacheableCatalogs: new Set([
    'accounts', 'account_types', 'third_parties', 'products',
    'transaction_types', 'warehouses', 'branches', 'cost_centers',
    'settings', 'dian_resolutions', 'bank_accounts'
  ]),

  _invalidateCache(collection: string) {
    for (const key of Array.from(this._catalogCache.keys())) {
      if (String(key).includes(`::${collection}::`)) {
        this._catalogCache.delete(key as string);
      }
    }
  },

  /** GET todos los registros paginando en paralelo (con caché de catálogos e in-flight dedup) */
  async listAll(collection, options = {}) {
    const opts: any = options || {};
    const noCache = opts._noCache === true;
    const isCacheable = !noCache && this._cacheableCatalogs.has(collection);
    const cacheKey = `${this.baseUrl || ''}::${collection}::${JSON.stringify(opts)}`;

    if (isCacheable) {
      const cached = this._catalogCache.get(cacheKey);
      if (cached && (Date.now() - cached.ts) < 30000) {
        return cached.data;
      }
      const inFlight = this._inFlightListAll.get(cacheKey);
      if (inFlight) return inFlight;
    }

    const fetchPromise = (async () => {
      const perPage = opts.perPage || 500;
      const first = await this.list(collection, { ...opts, page: 1, perPage });
      const all = [...(first.items || [])];
      const totalPages = Number(first.totalPages || 1);

      if (totalPages > 1) {
        const BATCH_SIZE = 4;
        for (let start = 2; start <= totalPages; start += BATCH_SIZE) {
          const end = Math.min(totalPages, start + BATCH_SIZE - 1);
          const promises: Promise<any>[] = [];
          for (let p = start; p <= end; p++) {
            promises.push(this.list(collection, { ...opts, page: p, perPage, skipTotal: true }));
          }
          const results = await Promise.all(promises);
          for (const r of results) {
            if (r && r.items) all.push(...r.items);
          }
        }
      }

      if (isCacheable) {
        this._catalogCache.set(cacheKey, { ts: Date.now(), data: all });
      }
      return all;
    })();

    if (isCacheable) {
      this._inFlightListAll.set(cacheKey, fetchPromise);
      try {
        return await fetchPromise;
      } finally {
        this._inFlightListAll.delete(cacheKey);
      }
    }

    return fetchPromise;
  },

  /** GET /api/collections/:col/records/:id */
  async get(collection, id, { expand = '' } = {}) {
    const params = expand ? `?expand=${encodeURIComponent(expand)}` : '';
    const res = await fetch(`${pb.baseUrl}/api/collections/${collection}/records/${id}${params}`, {
      headers: this.headers(),
    });
    if (!res.ok) throw await this._err(res);
    return res.json();
  },

  /** Resuelve el branch_id efectivo: explícito > selector activo > default_branch_id del usuario */
  resolveDefaultBranchId(explicitBranchId?: any): string | null {
    const raw = String(explicitBranchId || '').trim();
    if (raw && /^[a-z0-9]{15}$/.test(raw)) return raw;
    const activeBranchId = localStorage.getItem('active_branch_id');
    if (activeBranchId && activeBranchId !== 'TODAS' && activeBranchId !== 'ALL' && /^[a-z0-9]{15}$/.test(activeBranchId)) {
      return activeBranchId;
    }
    const userDef = String(this.currentUser?.default_branch_id || '').trim();
    return /^[a-z0-9]{15}$/.test(userDef) ? userDef : null;
  },

  /** POST  crear registro */
  async create(collection, data) {
    if (data && typeof data === 'object' && !(data instanceof FormData)) {
      const relFields = ['owner_id', 'occupant_id', 'account_id', 'property_id', 'concept_id', 'invoice_id', 'branch_id', 'cost_center_id'];
      for (const field of relFields) {
        if (field in data && (data[field] === '' || data[field] === undefined)) {
          data[field] = null;
        }
      }
    }

    const branchScoped = [
      'transactions', 'tx_lines', 'invoices', 'purchase_invoices',
      'inventory_movements', 'payroll_periods', 'pos_registers',
      'pos_shifts', 'sales_orders', 'purchase_orders',
      'support_documents', 'ph_invoices', 'inmo_invoices',
      'merchandise_returns', 'financial_notes'
    ];
    if (branchScoped.includes(collection) && data && typeof data === 'object' && !(data instanceof FormData)) {
      const resolvedBranchId = this.resolveDefaultBranchId(data.branch_id);
      data.branch_id = resolvedBranchId;
    }

    if (data && typeof data === 'object' && !(data instanceof FormData)) {
      if (data.cost_center_id !== undefined && data.cost_center_id !== null && data.cost_center_id !== '' && !/^[a-z0-9]{15}$/.test(String(data.cost_center_id))) {
        data.cost_center_id = null;
      }
    }

    const isForm = data instanceof FormData;
    const headers = isForm ? (this.authToken ? { 'Authorization': `Bearer ${this.authToken}` } : {}) : this.headers();
    const body = isForm ? data : JSON.stringify(data);
    const res = await fetch(`${pb.baseUrl}/api/collections/${collection}/records`, {
      method: 'POST',
      headers: headers,
      body,
    });
    if (!res.ok) throw await this._err(res);
    this._invalidateCache(collection);
    return res.json();
  },

  /** PATCH  actualizar registro */
  async update(collection, id, data) {
    if (data && typeof data === 'object' && !(data instanceof FormData)) {
      const relFields = ['owner_id', 'occupant_id', 'account_id', 'property_id', 'concept_id', 'invoice_id', 'branch_id', 'cost_center_id'];
      for (const field of relFields) {
        if (field in data && (data[field] === '' || data[field] === undefined)) {
          data[field] = null;
        }
      }
    }

    const branchScoped = ['transactions', 'invoices', 'purchase_invoices', 'inventory_movements', 'payroll_periods', 'pos_registers', 'pos_shifts', 'sales_orders', 'purchase_orders'];
    if (branchScoped.includes(collection) && data && typeof data === 'object' && !(data instanceof FormData)) {
      if (data.branch_id !== undefined && data.branch_id !== null && data.branch_id !== '' && !/^[a-z0-9]{15}$/.test(String(data.branch_id))) {
        data.branch_id = null;
      }
    }

    if (data && typeof data === 'object' && !(data instanceof FormData)) {
      if (data.cost_center_id !== undefined && data.cost_center_id !== null && data.cost_center_id !== '' && !/^[a-z0-9]{15}$/.test(String(data.cost_center_id))) {
        data.cost_center_id = null;
      }
    }

    const isForm = data instanceof FormData;
    const headers = isForm ? (this.authToken ? { 'Authorization': `Bearer ${this.authToken}` } : {}) : this.headers();
    const body = isForm ? data : JSON.stringify(data);
    const res = await fetch(`${pb.baseUrl}/api/collections/${collection}/records/${id}`, {
      method: 'PATCH',
      headers: headers,
      body,
    });
    if (!res.ok) throw await this._err(res);
    this._invalidateCache(collection);
    return res.json();
  },

  /** DELETE  eliminar registro */
  async delete(collection, id) {
    const res = await fetch(`${pb.baseUrl}/api/collections/${collection}/records/${id}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    if (!res.ok && res.status !== 204) throw await this._err(res);
    this._invalidateCache(collection);
    return true;
  },

  /** Compatibilidad PocketBase SDK: pb.collection(col).getList / getOne / getFullList / create / update / delete / subscribe / unsubscribe */
  collection(collectionName) {
    return {
      getList: (page = 1, perPage = 200, options = {}) => this.list(collectionName, { page, perPage, ...options }),
      getFullList: (options = {}) => this.listAll(collectionName, options),
      getOne: (id, options = {}) => this.get(collectionName, id, options),
      create: (data) => this.create(collectionName, data),
      update: (id, data) => this.update(collectionName, id, data),
      delete: (id) => this.delete(collectionName, id),
      subscribe: async (_topic = '*', _callback = () => { }) => {
        // En cliente HTTP mínimo sin SSE nativo, delega a polling
        return () => { };
      },
      unsubscribe: async (_topic = '*') => { }
    };
  },

  /** Autenticaciï¿½n de usuario */
  async authWithPassword(email, password) {
    const res = await fetch(`${pb.baseUrl}/api/collections/users/auth-with-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identity: email, password }),
    });
    if (!res.ok) throw await this._err(res);
    const data = await res.json();
    this.authToken = data.token;
    this.currentUser = data.record;
    return data;
  },

  /** Verificar si el token actual sigue siendo valido */
  async authRefresh() {
    if (!this.authToken) return null;
    try {
      const parts = String(this.authToken).split('.');
      if (parts.length === 3) {
        const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
        const payload = JSON.parse(atob(b64));
        if (payload && typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) {
          this.authToken = null;
          this.currentUser = null;
          return null;
        }
      }
    } catch (_) {
      // Si el token está malformado, limpiar sesión sin enviar petición 401
      this.authToken = null;
      this.currentUser = null;
      return null;
    }
    const res = await fetch(`${pb.baseUrl}/api/collections/users/auth-refresh`, {
      method: 'POST',
      headers: this.headers(),
    });
    if (!res.ok) {
      this.authToken = null;
      this.currentUser = null;
      return null;
    }
    const data = await res.json();
    this.authToken = data.token;
    this.currentUser = data.record;
    return data;
  },

  /** Cerrar sesiï¿½n */
  logout() {
    this.authToken = null;
    this.currentUser = null;
  },

  /** Ping al servidor */
  async ping() {
    try {
      const res = await fetch(`${pb.baseUrl}/api/health`, { signal: AbortSignal.timeout(3000) });
      return res.ok;
    } catch { return false; }
  },

  /** Heartbeat autenticado para monitoreo de sesión activa única */
  async sessionHeartbeat() {
    if (!this.authToken) return null;
    try {
      const res = await fetch(`${this.baseUrl}/api/session/heartbeat`, {
        method: 'POST',
        headers: this.headers(),
        signal: AbortSignal.timeout(5000)
      });
      if (res.status === 401) {
        throw await this._err(res);
      }
      if (!res.ok) return null;
      return await res.json();
    } catch (err: any) {
      if (err?.status === 401) throw err;
      return null;
    }
  },

  /** Error helper */
  async _err(res) {
    let body: any = {};
    try { body = await res.json(); } catch { body = { message: res.statusText }; }

    // Si el servidor responde 401 Unauthorized y había token activo en el cliente:
    if (res.status === 401 && this.authToken) {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('gravy:session-expired', {
          detail: {
            status: 401,
            code: body?.code || 'UNAUTHORIZED',
            message: body?.message || 'Tu sesión ha finalizado o ha sido revocada por inicio de sesión en otro equipo.'
          }
        }));
      }
    }

    // Extraer errores por campo de la respuesta de validacion de PocketBase
    const fieldErrors = [];
    if (body && body.data && typeof body.data === 'object') {
      for (const [field, detail] of Object.entries(body.data)) {
        const fieldMsg = (detail as any) && (detail as any).message;
        if (fieldMsg) fieldErrors.push('[' + field + '] ' + fieldMsg);
      }
    }
    // Si hay errores de campo especificos, mostrarlos; si no, usar el mensaje generico
    const rawMsg = fieldErrors.length > 0
      ? fieldErrors.join(' | ')
      : (body && body.message) || 'Error desconocido';
    const msg = (typeof window !== 'undefined' && (window as any).translateText)
      ? (window as any).translateText(rawMsg)
      : rawMsg;
    const err: any = new Error(msg);
    err.status = res.status;
    err.data = body;
    return err;
  },

  /** Enviar solicitud HTTP genérica */
  async send(path, options: any = {}) {
    const url = path.startsWith('http') ? path : `${pb.baseUrl}${path}`;
    const headers = { ...this.headers(), ...options.headers };
    let body = options.body;
    if (body && typeof body === 'object' && !(body instanceof FormData) && !(body instanceof Blob) && !(body instanceof URLSearchParams)) {
      body = JSON.stringify(body);
      headers['Content-Type'] = 'application/json';
    }
    const res = await fetch(url, {
      method: options.method || 'GET',
      headers,
      body,
    });
    if (!res.ok) throw await this._err(res);
    return res.json();
  },

  /** Registro de evento de auditoría */
  async logAudit(action, entity, entityId = null, details = '', extra: any = {}) {
    try {
      if (!this.authToken) return;
      await fetch(`${this.baseUrl}/api/audit-event`, {
        method: 'POST',
        headers: this.headers(),
        body: JSON.stringify({
          action: String(action || ''),
          entity: String(entity || ''),
          entity_id: entityId ? String(entityId) : '',
          details: String(details || ''),
          doc_number: extra.doc_number ? String(extra.doc_number) : '',
          doc_label: extra.doc_label ? String(extra.doc_label) : '',
          amounts: extra.amounts || null,
          diff: extra.diff || null,
          snapshot: extra.snapshot || null,
        }),
      });
    } catch (_) {
      // Tolerar fallos sin romper flujos
    }
  },
};

/* -- Helpers internos de resoluciÃ³n de cuentas ---------------- */
const _apiAccountCache = {};
async function _apiFindAccByCode(code) {
  const key = String(code || '').trim();
  if (!key) throw new Error('Se requiere un cÃ³digo de cuenta vÃ¡lido.');
  if (_apiAccountCache[key]) return _apiAccountCache[key];
  const safeCode = pb.escapeFilterValue(key);
  const res = await pb.list('accounts', { filter: `code="${safeCode}"`, perPage: 1 });
  if (!res.items.length) throw new Error(`Cuenta ${key} no encontrada en el plan de cuentas.`);
  _apiAccountCache[key] = res.items[0];
  return res.items[0];
}

async function _apiResolvePayableAccountForThirdParty(thirdParty) {
  const code = String(thirdParty.type || '').toLowerCase();
  if (code.includes('exterior') || code.includes('extranjero')) {
    return await _apiFindAccByCode('220505'); // Proveedores del exterior
  }
  if (thirdParty.name.toLowerCase().includes('dian') || thirdParty.doc_number === '800197268') {
    return await _apiFindAccByCode('233595'); // DIAN / Otros
  }
  // Fallback general a proveedores nacionales o acreedores de flete
  try {
    return await _apiFindAccByCode('233545'); // Acreedores varios - Transportes
  } catch (_) {
    try {
      return await _apiFindAccByCode('233595');
    } catch (_) {
      return await _apiFindAccByCode('220501'); // Proveedores nacionales
    }
  }
}

/* -- In-Flight Mutex Maps para Idempotencia Estricta ------------- */
const _inFlightTransactions = new Map<string, Promise<any>>();
const _inFlightPostPh = new Map<string, Promise<any>>();
const _inFlightPostInvoice = new Map<string, Promise<any>>();
const _inFlightPostPurchase = new Map<string, Promise<any>>();

/* -- Helpers de API con logging de auditoria ---------------- */
const API = {

  // -- Settings ----------------------------------------------
  async getSetting(key) {
    try {
      const safeKey = pb.escapeFilterValue(key);
      const r = await pb.list('settings', { filter: `key="${safeKey}"`, perPage: 1 });
      return r.items[0]?.value ?? '';
    } catch { return ''; }
  },

  async setSetting(key, value) {
    try {
      const safeKey = pb.escapeFilterValue(key);
      const existing = await pb.list('settings', { filter: `key="${safeKey}"`, perPage: 1 });
      if (existing.items.length) {
        return await pb.update('settings', existing.items[0].id, { value });
      }
      return await pb.create('settings', { key, value });
    } catch (err) {
      const msg = String(err?.message || '').toLowerCase();
      if (err?.status === 400 || err?.status === 403 || msg.includes('allowed') || msg.includes('permission')) {
        throw new Error('No tienes permisos para modificar configuraciÃ³n global.');
      }
      throw err;
    }
  },

  async getCompanyInfo() {
    try {
      const [name, nit, address, phone, email] = await Promise.all([
        this.getSetting('company_name'),
        this.getSetting('company_nit'),
        this.getSetting('company_address'),
        this.getSetting('company_phone'),
        this.getSetting('company_email'),
      ]);
      return {
        name: name || 'GRAVY ERP',
        legal_name: name || 'GRAVY ERP',
        nit: nit || '',
        address: address || '',
        phone: phone || '',
        email: email || '',
      };
    } catch {
      return { name: 'GRAVY ERP', legal_name: 'GRAVY ERP', nit: '', address: '', phone: '', email: '' };
    }
  },

  // -- auditoria ---------------------------------------------
  async logAudit(action, entity, entityId = null, details = '', extra: any = {}) {
    try {
      if (!pb.authToken) return;
      await fetch(`${pb.baseUrl}/api/audit-event`, {
        method: 'POST',
        headers: pb.headers(),
        body: JSON.stringify({
          action: String(action || ''),
          entity: String(entity || ''),
          entity_id: entityId ? String(entityId) : '',
          details: String(details || ''),
          doc_number: extra.doc_number ? String(extra.doc_number) : '',
          doc_label: extra.doc_label ? String(extra.doc_label) : '',
          amounts: extra.amounts || null,
          diff: extra.diff || null,
          snapshot: extra.snapshot || null,
        }),
      });
    } catch (_) {
      // Nunca romper flujos de negocio por falla de auditoría.
    }
  },

  async getAuditLogs(opts = {}) {
    const {
      entity = '',
      entityId = '',
      actions = [],
      sort = '-event_at',
      limit = 100,
    } = opts;

    const filters = [];
    if (entity) filters.push(`entity="${pb.escapeFilterValue(entity)}"`);
    if (entityId) filters.push(`entity_id="${pb.escapeFilterValue(entityId)}"`);
    if (Array.isArray(actions) && actions.length) {
      const actionFilter = actions
        .map(a => `action="${pb.escapeFilterValue(a)}"`)
        .join(' || ');
      filters.push(`(${actionFilter})`);
    }

    return pb.listAll('audit_log', {
      filter: filters.join(' && ') || '',
      sort,
      perPage: Math.max(1, Math.min(200, Number(limit) || 100)),
    });
  },

  // -- Plan de Cuentas ---------------------------------------
  async getAccounts(activeOnly = true) {
    const filter = activeOnly ? 'active=true' : '';
    return pb.listAll('accounts', { filter, sort: 'code', expand: 'account_type_id' });
  },

  async getAccountSaldos(period = '', bookType = 'niif') {
    // Consume el endpoint optimizado que realiza la agregación directamente en el servidor SQLite
    try {
      const url = new URL(`${pb.baseUrl}/api/gravy/account-saldos`);
      if (period) {
        url.searchParams.append('period', period);
      }
      if (bookType) {
        url.searchParams.append('book_type', bookType);
      }
      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: pb.headers(),
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.error('[getAccountSaldos] Error con endpoint optimizado:', err);
    }

    // Fallback original si por alguna razón falla el endpoint optimizado
    let filter = 'tx_id.status="active"';
    if (bookType === 'niif') {
      filter += ' && tx_id.book_type != "local"';
    } else if (bookType === 'local') {
      filter += ' && tx_id.book_type != "niif"';
    }
    if (period && /^\d{4}-\d{2}$/.test(period)) {
      const [yearStr, monthStr] = period.split('-');
      const year = parseInt(yearStr, 10);
      const month = parseInt(monthStr, 10);
      const lastDay = new Date(year, month, 0).getDate();
      const startDate = `${year}-${String(month).padStart(2, '0')}-01`;
      const endDate = `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
      filter += ` && tx_id.date >= "${startDate}" && tx_id.date <= "${endDate}"`;
    }
    const lines = await pb.listAll('tx_lines', {
      expand: 'tx_id',
      filter,
    });
    const saldos = {};
    for (const line of lines) {
      if (!saldos[line.account_id]) saldos[line.account_id] = 0;
      saldos[line.account_id] += (line.debit ?? 0) - (line.credit ?? 0);
    }
    return saldos;  // { accountId: saldoNeto }
  },

  // -- Terceros ----------------------------------------------
  async getTerceros(opts = {}) {
    const { type = '', query = '' } = opts;
    let filter = 'active=true';
    if (type) {
      const safeType = pb.escapeFilterValue(type);
      filter += ` && type="${safeType}"`;
    }
    if (query) {
      const safeQuery = pb.escapeFilterValue(query);
      filter += ` && (name~"${safeQuery}" || doc_number~"${safeQuery}")`;
    }
    return pb.listAll('third_parties', { filter, sort: 'name' });
  },

  async getThirdPartyBranches(thirdPartyId) {
    if (!thirdPartyId) return [];
    try {
      const safeId = pb.escapeFilterValue(thirdPartyId);
      return await pb.listAll('third_party_branches', {
        filter: `third_party_id = "${safeId}" && active = true`,
        sort: '-is_main,code'
      });
    } catch { return []; }
  },

  // -- Tipos de transaccion ----------------------------------
  async getTxTypes() {
    return pb.listAll('transaction_types', { filter: 'active=true', sort: 'code' });
  },

  async nextConsecutive(txTypeId) {
    const tt = await pb.get('transaction_types', txTypeId);
    const next = (tt.consecutive ?? 0) + 1;
    await pb.update('transaction_types', txTypeId, { consecutive: next });
    return String(next).padStart(8, '0');
  },

  /** Obtiene la vista previa del siguiente consecutivo formateado según el tipo de transacción y su configuración */
  async previewNextTxConsecutive(txTypeId: string, docDate?: string) {
    if (!txTypeId) return { formattedNumber: '', prefix: '', nextNum: 0 };
    const tt = await pb.get('transaction_types', txTypeId);
    const prefix = String(tt.prefix || tt.code || 'TX').trim().toUpperCase() || 'TX';
    const dateVal = docDate || new Date().toISOString().slice(0, 10);

    if ((tt.numbering_mode || 'continuous') === 'period') {
      const periodTag = dateVal.slice(0, 7).replace('-', '');
      let counters: any = {};
      try {
        counters = typeof tt.period_counters === 'string' ? JSON.parse(tt.period_counters || '{}') : (tt.period_counters || {});
      } catch (_) { }
      const next = (Number(counters[periodTag]) || 0) + 1;
      return {
        formattedNumber: `${prefix}-${periodTag}-${String(next).padStart(6, '0')}`,
        prefix,
        nextNum: next,
        numberingMode: 'period'
      };
    } else {
      const next = (Number(tt.consecutive) || 0) + 1;
      return {
        formattedNumber: `${prefix}-${String(next).padStart(8, '0')}`,
        prefix,
        nextNum: next,
        numberingMode: 'continuous'
      };
    }
  },

  // -- Transacciones -----------------------------------------
  async createTransaction(txData, lines) {
    // txData: { tx_type_id, number, date, description, third_party_id?, cross_*, user_id, status, branch_id? }
    // lines: [{ account_id, debit, credit, description, line_order, branch_id? }]
    //
    // ESTRATEGIA: Usar endpoint bulk-tx (1 request atómico) para evitar timeout
    // con comprobantes de muchas líneas (ej: saldos iniciales con 100+ cuentas).
    // Si el endpoint no está disponible, hace fallback al método línea-por-línea.

    const txBranchId = pb.resolveDefaultBranchId(txData.branch_id);
    const isUpdateMode = Boolean(txData.id || txData.allow_update);

    // Generar o preservar clave de idempotencia determinista (solo para creaciones puras)
    const idempotencyKey = isUpdateMode
      ? `upd_${txData.id || txData.number || Date.now()}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
      : (txData.idempotency_key || (
        txData.cross_type && txData.cross_number
          ? `idemp_${txData.cross_type}_${txData.cross_number}`
          : (txData.description && txData.date && txData.tx_type_id
            ? `idemp_${txData.tx_type_id}_${txData.date}_${String(txData.description).replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 60)}`
            : `idemp_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`)
      ));

    // Evitar peticiones concurrentes idénticas en vuelo desde el cliente
    const lockKey = !isUpdateMode
      ? (idempotencyKey || (txData.cross_type && txData.cross_number ? `${txData.cross_type}:${txData.cross_number}` : ''))
      : '';
    if (lockKey && _inFlightTransactions.has(lockKey)) {
      return await _inFlightTransactions.get(lockKey);
    }

    const execPromise = (async () => {
      // ── Intentar endpoint bulk (recomendado para 5+ líneas) ──────────────────
      try {
        const res = await fetch(`${pb.baseUrl}/api/gravy/bulk-tx`, {
          method: 'POST',
          headers: pb.headers(),
          body: JSON.stringify({
            idempotency_key: idempotencyKey,
            allow_update: isUpdateMode,
            skip_pdf_archive: !!txData.skip_pdf_archive,
            txData: {
              ...txData,
              allow_update: isUpdateMode,
              idempotency_key: idempotencyKey,
              number: txData.number || 'AUTO',
              status: txData.status || 'active',
              branch_id: txBranchId,
            },
            lines: lines.map((line, i) => ({
              ...line,
              branch_id: line.branch_id || txBranchId || null,
              line_order: line.line_order ?? (i + 1),
            })),
          }),
        });

        if (res.ok) {
          return await res.json();
        }

        // Si el servidor devuelve 404, el endpoint no existe — usar fallback
        if (res.status === 404) {
          console.warn('[createTransaction] Endpoint bulk-tx no disponible, usando método línea a línea.');
          // Continúa al fallback abajo
        } else {
          // Otro error HTTP: lanzar para que el llamador lo maneje
          throw await pb._err(res);
        }
      } catch (bulkErr) {
        // Si el error fue un throw nuestro (no 404), re-lanzar
        if (bulkErr && bulkErr.status !== undefined && bulkErr.status !== 404) {
          throw bulkErr;
        }
        // Si fue un error de red puro (fetch failed), intentar fallback
        console.warn('[createTransaction] Bulk endpoint falló, usando fallback:', bulkErr?.message || bulkErr);
      }

      if (txData.id) {
        return await this.updateTransaction(txData.id, txData, lines);
      }

      // ── Fallback: si cross_type y cross_number están definidos, verificar si ya existe ──
      if (txData.cross_type && txData.cross_number && !txData.id) {
        try {
          const existingList = await pb.list('transactions', {
            filter: `cross_type="${pb.escapeFilterValue(txData.cross_type)}" && cross_number="${pb.escapeFilterValue(txData.cross_number)}" && status!="voided"`,
            perPage: 1
          });
          if (existingList.items.length > 0) {
            return existingList.items[0];
          }
        } catch (_) { }
      }

      // ── Fallback: crear cabecera + líneas una por una (método original) ───────
      const tx = await pb.create('transactions', {
        ...txData,
        number: txData.number || 'AUTO',
        status: txData.status || 'active',
        branch_id: txBranchId,
      });

      try {
        for (const line of lines) {
          await pb.create('tx_lines', {
            tx_id: tx.id,
            ...line,
            branch_id: line.branch_id || txBranchId || null
          });
        }
      } catch (lineErr) {
        // Evita dejar cabeceras huérfanas si falla la persistencia de una línea.
        try { await pb.delete('transactions', tx.id); } catch (_) { }
        throw lineErr;
      }

      try {
        await this.logAudit('CREATE', 'transactions', tx.id, `Transacción ${tx.number || ''} creada`);
      } catch (_) { }

      return tx;
    })();

    if (lockKey) {
      _inFlightTransactions.set(lockKey, execPromise);
    }

    try {
      return await execPromise;
    } finally {
      if (lockKey) {
        _inFlightTransactions.delete(lockKey);
      }
    }
  },

  async checkExistingTransactionsBulk(numbers: string[]): Promise<Record<string, { id: string; number: string; status: string; date: string }>> {
    const cleanNums = Array.from(new Set((numbers || []).map(n => String(n || '').trim()).filter(Boolean)));
    if (!cleanNums.length) return {};

    try {
      const res = await fetch(`${pb.baseUrl}/api/gravy/bulk-tx-check`, {
        method: 'POST',
        headers: pb.headers(),
        body: JSON.stringify({ numbers: cleanNums }),
      });
      if (res.ok) {
        const data = await res.json();
        return data?.existing || {};
      }
    } catch (_) { }

    // Fallback si el endpoint bulk-tx-check no está disponible
    const existing: Record<string, { id: string; number: string; status: string; date: string }> = {};
    const CHUNK = 30;
    for (let i = 0; i < cleanNums.length; i += CHUNK) {
      const slice = cleanNums.slice(i, i + CHUNK);
      const filterStr = slice.map(n => `number="${pb.escapeFilterValue(n)}"`).join(' || ');
      try {
        const rows = await pb.listAll('transactions', { filter: filterStr, ignoreBranch: true });
        rows.forEach((r: any) => {
          if (r && r.number) {
            existing[r.number] = { id: r.id, number: r.number, status: r.status, date: r.date };
          }
        });
      } catch (_) { }
    }
    return existing;
  },

  async bulkUpsertTransactionsBatch(items: Array<{ group?: string; txData: any; lines: any[] }>): Promise<{
    created: number;
    updated: number;
    failed: number;
    errors: string[];
    results: any[];
  }> {
    if (!Array.isArray(items) || !items.length) {
      return { created: 0, updated: 0, failed: 0, errors: [], results: [] };
    }

    try {
      const res = await fetch(`${pb.baseUrl}/api/gravy/bulk-tx-batch`, {
        method: 'POST',
        headers: pb.headers(),
        body: JSON.stringify({
          allow_update: true,
          skip_pdf_archive: true,
          items,
        }),
      });
      if (res.ok) {
        return await res.json();
      }
      if (res.status !== 404) {
        throw await pb._err(res);
      }
    } catch (err: any) {
      if (err && err.status !== undefined && err.status !== 404) {
        throw err;
      }
    }

    // Fallback individual si el endpoint bulk-tx-batch no estuviese activo
    let created = 0;
    let updated = 0;
    let failed = 0;
    const errors: string[] = [];
    const results: any[] = [];

    for (const item of items) {
      const label = item.group || item.txData?.number || 'Comprobante';
      try {
        const r = await this.createTransaction(
          { ...item.txData, allow_update: true, skip_pdf_archive: true },
          item.lines
        );
        if (r?._updated || item.txData?.id) updated++;
        else created++;
        results.push(r);
      } catch (e: any) {
        failed++;
        errors.push(`${label}: ${e?.message || String(e)}`);
      }
    }
    return { created, updated, failed, errors, results };
  },

  async getTransactions(opts = {}) {
    const { page = 1, perPage = 50, filter = '', sort = '-id' } = opts;
    try {
      return await pb.list('transactions', {
        page, perPage, filter, sort,
        expand: 'tx_type_id,third_party_id,user_id',
      });
    } catch (err) {
      if (sort !== '-id') {
        return pb.list('transactions', {
          page, perPage, filter, sort: '-id',
          expand: 'tx_type_id,third_party_id,user_id',
        });
      }
      throw err;
    }
  },

  async getTxLines(txId) {
    return pb.listAll('tx_lines', {
      filter: `tx_id="${txId}"`,
      sort: 'line_order',
      expand: 'account_id,third_party_id',
      ignoreBranch: true,
    });
  },

  async voidTransaction(txId, description = '') {
    const tx = await pb.get('transactions', txId);
    if (tx.status === 'voided') return tx;
    await pb.update('transactions', txId, { status: 'voided' });
    await this.logAudit('VOID', 'transactions', txId, description || `TransacciÃ³n ${tx.number} anulada`);
    return tx;
  },

  async approveTx(txId) {
    const tx = await pb.get('transactions', txId);
    if (tx.status !== 'draft') throw new Error('Solo se pueden aprobar transacciones en estado Borrador.');
    if (typeof (window as any).isPeriodClosed === 'function' && tx.date) {
      const closed = await (window as any).isPeriodClosed(tx.date);
      if (closed) throw new Error(`El período ${String(tx.date).slice(0, 7)} está cerrado. No se puede aprobar la transacción.`);
    }
    await pb.update('transactions', txId, { status: 'active' });
    await this.logAudit('APPROVE', 'transactions', txId, `TransacciÃ³n ${tx.number} aprobada`);
    return tx;
  },

  async revertTxToDraft(txId) {
    const tx = await pb.get('transactions', txId);
    if (tx.status !== 'active') throw new Error('Solo se pueden revertir transacciones Activas a Borrador.');
    if (typeof (window as any).isPeriodClosed === 'function' && tx.date) {
      const closed = await (window as any).isPeriodClosed(tx.date);
      if (closed) throw new Error(`El período ${String(tx.date).slice(0, 7)} está cerrado. No se puede revertir a Borrador.`);
    }
    await pb.update('transactions', txId, { status: 'draft' });
    await this.logAudit('REVERT_DRAFT', 'transactions', txId, `TransacciÃ³n ${tx.number} revertida a Borrador`);
    return tx;
  },

  async updateTransaction(txId, txData, lines) {
    const branchId = txData.branch_id || null;
    try {
      const res = await fetch(`${pb.baseUrl}/api/gravy/bulk-tx`, {
        method: 'POST',
        headers: pb.headers(),
        body: JSON.stringify({
          txData: {
            ...txData,
            id: txId,
            branch_id: branchId,
          },
          lines: lines.map((l: any, idx: number) => ({
            ...l,
            branch_id: l.branch_id || branchId || null,
            line_order: l.line_order ?? (idx + 1),
          })),
        }),
      });

      if (res.ok) {
        await this.logAudit('UPDATE', 'transactions', txId, 'Modificación desde consulta de transacciones');
        return await res.json();
      }

      if (res.status === 404) {
        console.warn('[updateTransaction] Endpoint bulk-tx no disponible, usando método fallback.');
      } else {
        throw await pb._err(res);
      }
    } catch (err: any) {
      if (err && err.status !== undefined && err.status !== 404) {
        throw err;
      }
      console.warn('[updateTransaction] Bulk endpoint falló, usando fallback:', err?.message || err);
    }

    // Fallback: Si el endpoint bulk-tx no estuviese disponible
    await pb.update('transactions', txId, txData);
    const safeId = pb.escapeFilterValue(txId);
    const oldLines = await pb.listAll('tx_lines', { filter: `tx_id="${safeId}"`, ignoreBranch: true });
    for (const l of oldLines) {
      try {
        await pb.delete('tx_lines', l.id);
      } catch (err: any) {
        if (err?.status !== 404 && err?.response?.code !== 404) throw err;
      }
    }
    for (const line of lines) {
      await pb.create('tx_lines', { tx_id: txId, ...line });
    }
    await this.logAudit('UPDATE', 'transactions', txId, 'Modificación desde consulta de transacciones');
  },


  async checkTxDependencies(txId, options: { ignoreEinvoiceBlock?: boolean } = {}) {
    const safe = pb.escapeFilterValue(txId);
    const blocks: string[] = [];
    const warnings: string[] = [];

    const userRole = String(pb.currentUser?.role || '').toLowerCase().trim();
    const isSuperAdminOrContador = options.ignoreEinvoiceBlock ?? ['superadmin', 'superadministrador', 'contador'].includes(userRole);

    // BLOQUEO: Solo documentos electrónicos ya enviados o aceptados por la DIAN (firmados = inmutables)
    try {
      const einv = await pb.list('einvoice_docs', {
        filter: `tx_id="${safe}" && (status="enviada" || status="aceptada")`,
        perPage: 1,
      });
      if (einv.totalItems > 0) {
        const doc = einv.items[0];
        const estado = doc.status === 'aceptada' ? 'Aceptada por DIAN' : 'Enviada a DIAN';
        if (isSuperAdminOrContador) {
          warnings.push(`Este comprobante tiene un documento electrónico DIAN con estado "${estado}". Como usuario ${userRole === 'contador' ? 'CONTADOR' : 'SUPERADMINISTRADOR'}, tienes permisos especiales para modificar esta transacción.`);
        } else {
          blocks.push(`Este comprobante tiene un documento electrónico DIAN con estado "${estado}". Los documentos fiscales ya transmitidos son inalterables por usuarios sin permisos de SUPERADMINISTRADOR o CONTADOR.`);
        }
      }
    } catch (_) { }

    // ADVERTENCIA: Período de nómina vinculado (informativo - no bloquea)
    try {
      const payP = await pb.list('payroll_periods', { filter: `tx_id="${safe}"`, perPage: 1 });
      if (payP.totalItems > 0) {
        const period = payP.items[0];
        const estadoLabel = { draft: 'Borrador', approved: 'Aprobado', paid: 'Pagado' }[period.status] || period.status;
        warnings.push(`Este comprobante es el asiento de nómina del período "${period.name}" (${estadoLabel}). Si lo modificas, el asiento contable de nómina quedará desincronizado con las liquidaciones.`);
      }
    } catch (_) { }

    // ADVERTENCIA: Movimientos bancarios conciliados (informativo - no bloquea)
    try {
      const txLines = await pb.listAll('tx_lines', { filter: `tx_id="${safe}"`, ignoreBranch: true });
      let reconCount = 0;
      if (txLines.length > 0) {
        // Consultar en lotes de máximo 15 IDs para evitar desbordar los límites de longitud de URL en PocketBase
        const CHUNK_SIZE = 15;
        for (let i = 0; i < txLines.length; i += CHUNK_SIZE) {
          const chunk = txLines.slice(i, i + CHUNK_SIZE);
          const lineFilter = chunk
            .map((l: any) => `tx_line_id="${pb.escapeFilterValue(l.id)}"`)
            .join(' || ');
          const bm = await pb.list('bank_movements', {
            filter: `(${lineFilter}) && reconciled=true`,
            perPage: 1,
          }).catch(() => ({ totalItems: 0 }));
          reconCount += (bm.totalItems || 0);
        }
      }
      if (reconCount > 0) {
        warnings.push(`Tiene ${reconCount} movimiento(s) bancario(s) conciliado(s). Revisa la conciliación bancaria después de modificar.`);
      }
    } catch (_) { }

    // ADVERTENCIA: Movimientos de inventario asociados
    try {
      const invMovs = await pb.listAll('inventory_movements', { filter: `tx_id="${safe}"` }).catch(() => []);
      const salesWithMov = await pb.listAll('invoices', { filter: `tx_id="${safe}" && inv_movement_id!=""` }).catch(() => []);
      const purchasesWithMov = await pb.listAll('purchase_invoices', { filter: `tx_id="${safe}" && inv_movement_id!=""` }).catch(() => []);
      const totalMovs = new Set([...invMovs.map((m: any) => m.id), ...salesWithMov.map((s: any) => s.inv_movement_id), ...purchasesWithMov.map((p: any) => p.inv_movement_id)]).size;
      if (totalMovs > 0) {
        warnings.push(`Se detectaron ${totalMovs} movimiento(s) de inventario asociado(s). La eliminación total revertirá el stock de productos en bodega y erradicará dichos movimientos de inventario.`);
      }
    } catch (_) { }

    return { blocks, warnings };
  },

  // -- Terceros ---------------------------------------------
  async getThirdParties(opts: any = {}) {
    return await pb.listAll('third_parties', { filter: 'active=true', sort: 'name', ...opts });
  },

  // -- Productos ---------------------------------------------
  async getProducts(opts = {}) {
    const { activeOnly = true, query = '', type = '' } = opts;
    let filter = activeOnly ? 'active=true' : '';
    if (type) {
      const safeType = pb.escapeFilterValue(type);
      filter += (filter ? ' && ' : '') + `type="${safeType}"`;
    }
    if (query) {
      const safeQ = pb.escapeFilterValue(query);
      filter += (filter ? ' && ' : '') + `(name~"${safeQ}" || code~"${safeQ}")`;
    }
    return pb.listAll('products', {
      filter,
      sort: 'code',
      expand: 'income_account_id,cost_account_id,inventory_account_id',
    });
  },

  // -- Dashboard KPIs ----------------------------------------
  async getDashboardKpis() {
    const [txCount, tpCount, acCount] = await Promise.all([
      pb.list('transactions', { perPage: 1 }),
      pb.list('third_parties', { filter: 'active=true', perPage: 1 }),
      pb.list('accounts', { filter: 'active=true', perPage: 1 }),
    ]);
    return {
      totalTx: txCount.totalItems,
      totalTp: tpCount.totalItems,
      totalAc: acCount.totalItems,
    };
  },

  async getDashboardSummary(branchId = '', advisorId = '', bookType = '') {
    const url = new URL(`${pb.baseUrl}/api/gravy/dashboard-summary`);
    if (branchId) {
      url.searchParams.append('branch_id', branchId);
    }
    if (advisorId) {
      url.searchParams.append('advisor_id', advisorId);
    }
    const currentBook = bookType || localStorage.getItem('report_book_type') || 'niif';
    if (currentBook) {
      url.searchParams.append('book_type', currentBook);
    }
    const res = await fetch(url.toString(), {
      method: 'GET',
      headers: pb.headers(),
    });
    if (!res.ok) {
      throw new Error(`Error obteniendo resumen de dashboard: ${await res.text()}`);
    }
    return await res.json();
  },

  // -- Inventarios -------------------------------------------

  /** Bodegas */
  async getWarehouses(activeOnly = true, branchId = '') {
    let filter = activeOnly ? 'active=true' : '';
    if (branchId) {
      const branchFilter = `(branch_id = "${pb.escapeFilterValue(branchId)}" || branch_id = "" || branch_id = null)`;
      filter = filter ? `(${filter}) && ${branchFilter}` : branchFilter;
    }
    return pb.listAll('warehouses', { filter, sort: 'code' });
  },

  /** Stock actual (kardex resumen) con expand a producto y bodega */
  async getInventoryStock(opts = {}) {
    const { warehouseId = '', productId = '' } = opts;
    let filter = '';
    if (warehouseId) filter += `warehouse_id="${pb.escapeFilterValue(warehouseId)}"`;
    if (productId) filter += (filter ? ' && ' : '') + `product_id="${pb.escapeFilterValue(productId)}"`;
    return pb.listAll('inventory_stock', {
      filter,
      sort: 'product_id',
      expand: 'product_id,warehouse_id',
    });
  },

  /** Stock de inventario proyectado a una fecha de corte (Kardex histórico) */
  async getInventoryStockAsOf(opts: { asOfDate: string; warehouseId?: string; category?: string; line?: string }) {
    const params = new URLSearchParams();
    if (opts.asOfDate) params.append('asOfDate', opts.asOfDate);
    if (opts.warehouseId) params.append('warehouseId', opts.warehouseId);
    if (opts.category) params.append('category', opts.category);
    if (opts.line) params.append('line', opts.line);

    const activeBranchId = localStorage.getItem('active_branch_id') || 'TODAS';
    if (activeBranchId && activeBranchId !== 'TODAS' && activeBranchId !== 'ALL') {
      params.append('branch_id', activeBranchId);
    }

    const res = await pb.send(`/api/gravy/report-inventory-as-of?${params.toString()}`, {
      method: 'GET'
    });
    return res.items || [];
  },

  /** Retorna si la configuración permite stock negativo en inventarios, POS o Ventas */
  async isNegativeStockAllowed(): Promise<boolean> {
    try {
      const invCfgRaw = await this.getSetting('inventory_settings_v1');
      if (invCfgRaw) {
        const parsed = JSON.parse(invCfgRaw);
        if (parsed?.allow_negative_stock === true) return true;
      }
    } catch (_) { }

    try {
      const posCfgRaw = await this.getSetting('pos_settings_v1');
      if (posCfgRaw) {
        const parsed = JSON.parse(posCfgRaw);
        if (parsed?.operational?.allow_negative_stock === true) return true;
      }
    } catch (_) { }

    try {
      const salesCfgRaw = await this.getSetting('sales_settings_v2');
      if (salesCfgRaw) {
        const parsed = JSON.parse(salesCfgRaw);
        if (parsed?.operational?.allow_negative_stock === true) return true;
      }
    } catch (_) { }

    return false;
  },

  /**
   * Obtiene la configuración contable y tributaria predeterminada para productos:
   * - Tarifa de IVA predeterminada (establecida en la configuración de Inventarios)
   * - Cuenta de ingresos (establecida en Facturación / sales_settings_v2)
   * - Cuenta de costo de ventas (establecida en Facturación / sales_settings_v2)
   * - Cuenta de inventarios (establecida en Facturación / sales_settings_v2)
   */
  async getDefaultProductAccountingAndTaxConfig() {
    const [salesCfgRaw, invCfgRaw, accounts] = await Promise.all([
      this.getSetting('sales_settings_v2').catch(() => null),
      this.getSetting('inventory_settings_v1').catch(() => null),
      this.getAccounts(false).catch(() => []),
    ]);

    let defaultIvaRate = 19;
    if (invCfgRaw) {
      try {
        const invCfg = JSON.parse(invCfgRaw);
        if (invCfg?.default_iva_rate !== undefined && invCfg?.default_iva_rate !== null && !isNaN(Number(invCfg.default_iva_rate))) {
          defaultIvaRate = Number(invCfg.default_iva_rate);
        }
      } catch (_) { }
    }

    let salesAccounts: any = {};
    if (salesCfgRaw) {
      try {
        const salesCfg = JSON.parse(salesCfgRaw);
        salesAccounts = salesCfg?.accounting?.accounts || {};
      } catch (_) { }
    }

    const accountList = (Array.isArray(accounts) ? accounts : [])
      .filter((a: any) => a.active && Number(a.level) >= 3)
      .sort((a: any, b: any) => String(a.code || '').localeCompare(String(b.code || '')));

    const findAccount = (codeStr: string, defaultPrefixes: string) => {
      const code = String(codeStr || '').trim();
      if (code) {
        // 1. Coincidencia exacta auxiliar nivel 5
        const exactL5 = accountList.find((a: any) => Number(a.level) === 5 && a.code === code);
        if (exactL5) return exactL5;

        // 2. Coincidencia exacta nivel menor -> buscar primer hijo nivel 5
        const exactAny = accountList.find((a: any) => a.code === code);
        if (exactAny) {
          if (Number(exactAny.level) === 5) return exactAny;
          const childL5 = accountList.find((a: any) => Number(a.level) === 5 && String(a.code || '').startsWith(code));
          if (childL5) return childL5;
        }

        // 3. Primer auxiliar nivel 5 que empiece con el código
        const prefMatch = accountList.find((a: any) => Number(a.level) === 5 && String(a.code || '').startsWith(code));
        if (prefMatch) return prefMatch;
      }

      // Fallback por prefijos de clase contable (ej: '41', '61', '14')
      const prefixes = defaultPrefixes.split(',');
      for (const pref of prefixes) {
        const fallback = accountList.find((a: any) => Number(a.level) === 5 && String(a.code || '').startsWith(pref.trim()));
        if (fallback) return fallback;
      }
      return null;
    };

    const targetIncomeCode = String(salesAccounts.income_fallback_code || salesAccounts.income_account_code || '41359501').trim();
    const targetCostCode = String(salesAccounts.cost_fallback_code || '61359501').trim();
    const targetInvCode = String(salesAccounts.inventory_fallback_code || salesAccounts.inventory_code || '14350501').trim();

    const incomeAcc = findAccount(targetIncomeCode, '41');
    const costAcc = findAccount(targetCostCode, '61');
    const invAcc = findAccount(targetInvCode, '14');

    return {
      defaultIvaRate,
      incomeAccountId: incomeAcc?.id || '',
      incomeAccountCode: incomeAcc?.code || targetIncomeCode,
      costAccountId: costAcc?.id || '',
      costAccountCode: costAcc?.code || targetCostCode,
      inventoryAccountId: invAcc?.id || '',
      inventoryAccountCode: invAcc?.code || targetInvCode,
      accounts: accountList,
    };
  },

  /** Recalcular todas las existencias y costos de inventario */
  async recalculateStock() {
    return pb.send('/api/gravy/recalculate-stock', { method: 'POST' });
  },

  /** Upsert de stock: si ya existe el registro producto+bodega lo actualiza; si no lo crea */
  async upsertStock(productId, warehouseId, deltaQty, newAvgCost = null, date = '', branchId = null) {
    const safeP = pb.escapeFilterValue(productId);
    const safeW = pb.escapeFilterValue(warehouseId);
    const existing = await pb.list('inventory_stock', {
      filter: `product_id="${safeP}" && warehouse_id="${safeW}"`,
      perPage: 1,
    });
    const today = date || new Date().toISOString().slice(0, 10);
    let finalAvgCostForProductUpdate = null;

    const allowNegative = await this.isNegativeStockAllowed();

    if (existing.items.length) {
      const rec = existing.items[0];
      const newQty = allowNegative
        ? (rec.qty_on_hand ?? 0) + deltaQty
        : Math.max(0, (rec.qty_on_hand ?? 0) + deltaQty);

      let avgCost = Number(rec.avg_cost ?? 0);
      if (deltaQty > 0 && newAvgCost !== null) {
        const currentQty = Number(rec.qty_on_hand ?? 0);
        const currentCost = Number(rec.avg_cost ?? 0);
        const totalNewQty = currentQty + deltaQty;

        if (currentQty < 0) {
          // Stock negativo resuelto por compra/entrada positiva:
          // El costo promedio de las unidades restantes se fija al costo de adquisición ingresado
          avgCost = newAvgCost;
        } else {
          if (totalNewQty > 0) {
            avgCost = Math.round((((currentQty * currentCost) + (deltaQty * newAvgCost)) / totalNewQty) * 100) / 100;
          } else {
            avgCost = newAvgCost;
          }
        }
        finalAvgCostForProductUpdate = avgCost;
      }

      await pb.update('inventory_stock', rec.id, {
        qty_on_hand: newQty, avg_cost: avgCost, last_mov_date: today,
      });
    } else {
      const initialCost = newAvgCost !== null ? newAvgCost : 0;
      const initialQty = allowNegative ? deltaQty : Math.max(0, deltaQty);
      await pb.create('inventory_stock', {
        product_id: productId, warehouse_id: warehouseId,
        qty_on_hand: initialQty,
        avg_cost: initialCost,
        last_mov_date: today,
      });
      if (deltaQty > 0 && newAvgCost !== null) {
        finalAvgCostForProductUpdate = initialCost;
      }
    }
    // Actualizar Ãºltimo costo en el producto cuando viene de una entrada con costo
    if (finalAvgCostForProductUpdate !== null && finalAvgCostForProductUpdate > 0) {
      await pb.update('products', productId, { cost_price: finalAvgCostForProductUpdate });
    }
    return;
  },

  /** Movimientos de inventario paginados */
  async getInventoryMovements(opts: any = {}) {
    const { page = 1, perPage = 50, filter = '', sort = '-date,-number' } = opts;
    const result = await pb.list('inventory_movements', {
      page, perPage, filter, sort,
      expand: 'warehouse_id,dest_warehouse_id,third_party_id,tx_id,concept_id',
    });

    const movs = result.items || [];
    if (!movs.length) return result;

    const pendingIds = movs
      .filter((m: any) => m.total_qty === undefined || m.total_cost === undefined || m.total_qty === null)
      .map((m: any) => m.id);

    if (pendingIds.length > 0) {
      const filterQuery = pendingIds.map((id: string) => `movement_id="${pb.escapeFilterValue(id)}"`).join('||');
      const allLines = await pb.listAll('inventory_movement_lines', {
        filter: filterQuery,
        fields: 'movement_id,qty,unit_cost',
      }).catch(() => []);

      const aggregatesMap = new Map<string, { totalQty: number; totalCost: number }>();
      for (const line of allLines) {
        const existing = aggregatesMap.get(line.movement_id) || { totalQty: 0, totalCost: 0 };
        const q = Number(line.qty || 0);
        const c = Number(line.unit_cost || 0);
        existing.totalQty += q;
        existing.totalCost += (q * c);
        aggregatesMap.set(line.movement_id, existing);
      }

      for (const mov of movs) {
        if (mov.total_qty === undefined || mov.total_qty === null) {
          const agg = aggregatesMap.get(mov.id) || { totalQty: 0, totalCost: 0 };
          mov.total_qty = agg.totalQty;
          mov.total_cost = agg.totalCost;
        }
      }
    }

    return result;
  },

  /** Mapea el tipo de movimiento a su prefijo de 3 letras (ENT, SAL, TRA, INV) */
  getInventoryTypePrefix(movType: string = ''): string {
    const tp = String(movType || '').trim().toUpperCase();
    if (tp === 'ENTRADA' || tp === 'AJUSTE_POSITIVO') return 'ENT';
    if (tp === 'SALIDA' || tp === 'AJUSTE_NEGATIVO') return 'SAL';
    if (tp === 'TRASLADO') return 'TRA';
    return 'INV';
  },

  /** Genera el consecutivo mensual de movimiento respetando el tipo (ej. ENT-202607-0001, SAL-202607-0001) */
  async getNextInventoryMovementNumber(dateStr: string = '', movType: string = '') {
    const d = dateStr || new Date().toISOString().slice(0, 10);
    const period = d.slice(0, 7).replace('-', '');
    const typePrefix = this.getInventoryTypePrefix(movType);
    const prefix = `${typePrefix}-${period}-`;

    const records = await pb.listAll('inventory_movements', {
      filter: `number ~ "${prefix}"`,
    }).catch(() => []);

    let maxSeq = 0;
    for (const r of records) {
      if (r.number && r.number.startsWith(prefix)) {
        const seqStr = r.number.slice(prefix.length);
        const seqNum = parseInt(seqStr, 10);
        if (!isNaN(seqNum) && seqNum > maxSeq) {
          maxSeq = seqNum;
        }
      }
    }

    const nextSeq = maxSeq + 1;
    return `${prefix}${String(nextSeq).padStart(4, '0')}`;
  },

  /** Renumerar movimientos existentes al formato mensual secuencial respetando el tipo (ENT, SAL, TRA, INV) */
  async renumberLegacyInventoryMovements() {
    const movs = await pb.listAll('inventory_movements').catch(() => []);

    if (!movs.length) return { updated: 0, total: 0 };

    // Ordenar cronológicamente en memoria por fecha y creación
    movs.sort((a: any, b: any) => {
      const dateA = a.date || (a.created ? a.created.slice(0, 10) : '');
      const dateB = b.date || (b.created ? b.created.slice(0, 10) : '');
      if (dateA !== dateB) return dateA.localeCompare(dateB);
      return (a.created || '').localeCompare(b.created || '');
    });

    const groupMap = new Map<string, any[]>();
    for (const m of movs) {
      const d = m.date || (m.created ? m.created.slice(0, 10) : new Date().toISOString().slice(0, 10));
      const period = d.slice(0, 7).replace('-', '');
      const typePrefix = this.getInventoryTypePrefix(m.mov_type);
      const key = `${typePrefix}-${period}`;

      if (!groupMap.has(key)) groupMap.set(key, []);
      groupMap.get(key)!.push(m);
    }

    let updatedCount = 0;
    for (const [key, items] of groupMap.entries()) {
      let seq = 1;
      for (const item of items) {
        const expectedNumber = `${key}-${String(seq).padStart(4, '0')}`;
        if (item.number !== expectedNumber) {
          await pb.update('inventory_movements', item.id, { number: expectedNumber });
          updatedCount++;
        }
        seq++;
      }
    }

    return { updated: updatedCount, total: movs.length };
  },

  /** Líneas de un movimiento */
  async getInventoryMovementLines(movementId: string) {
    const safe = pb.escapeFilterValue(movementId);
    return pb.listAll('inventory_movement_lines', {
      filter: `movement_id="${safe}"`,
      sort: 'line_order',
      expand: 'product_id',
    });
  },

  /** Validar que las cantidades de salida/traslado no superen el stock de origen */
  async validateOutgoingStock(warehouseId: string, lines: any[], movType: string) {
    const isOutbound = movType === 'SALIDA' || movType === 'TRASLADO' || movType === 'AJUSTE_NEGATIVO';
    if (!isOutbound || !warehouseId || !lines || !lines.length) return;

    // Consultar configuración operativa de inventarios
    const allowNegative = await this.isNegativeStockAllowed();

    // Si la configuración permite stock negativo, se autoriza la operación sin bloquear
    if (allowNegative) return;

    const stockMap = new Map<string, number>();
    const stockRows = await this.getInventoryStock({ warehouseId }).catch(() => []);
    for (const s of stockRows) {
      stockMap.set(s.product_id, Number(s.qty_on_hand || 0));
    }

    const requestedQtyMap = new Map<string, number>();
    for (const line of lines) {
      const pid = line.product_id;
      const q = Number(line.qty || 0);
      if (pid && q > 0) {
        requestedQtyMap.set(pid, (requestedQtyMap.get(pid) || 0) + q);
      }
    }

    const errors: string[] = [];
    for (const [pid, reqQty] of requestedQtyMap.entries()) {
      const available = stockMap.get(pid) || 0;
      if (reqQty > available) {
        const lineMatch = lines.find((l: any) => l.product_id === pid);
        const prod = lineMatch?.expand?.product_id;
        const prodName = prod ? `${prod.code} - ${prod.name}` : pid;
        errors.push(`• ${prodName}: Disponible: ${available}, Solicitado: ${reqQty}`);
      }
    }

    if (errors.length > 0) {
      throw new Error(`Stock insuficiente en la bodega origen para procesar la salida/traslado:\n${errors.join('\n')}`);
    }
  },

  /** Aplica un movimiento: actualiza stock + lotes + estibas (WMS) + genera asiento contable si procede */
  async applyInventoryMovement(movId: string) {
    const mov = await pb.get('inventory_movements', movId, { expand: 'warehouse_id,dest_warehouse_id' });
    if (mov.status === 'applied') throw new Error('El movimiento ya fue aplicado.');
    if (mov.status === 'voided') throw new Error('El movimiento está anulado.');

    const lines = await this.getInventoryMovementLines(movId);
    if (!lines.length) throw new Error('El movimiento no tiene líneas.');

    // Validación estricta de existencias origen antes de aplicar
    await this.validateOutgoingStock(mov.warehouse_id, lines, mov.mov_type);

    const today = mov.date || new Date().toISOString().slice(0, 10);
    const isIn = mov.mov_type === 'ENTRADA' || mov.mov_type === 'AJUSTE_POSITIVO';
    const isOut = mov.mov_type === 'SALIDA' || mov.mov_type === 'AJUSTE_NEGATIVO';
    const isTran = mov.mov_type === 'TRASLADO';

    // Cargar productos relacionados para verificar flags track_lots y track_pallets
    const prodIds = [...new Set(lines.map((l: any) => l.product_id).filter(Boolean))];
    const prods = await Promise.all(prodIds.map((pid: string) => pb.get('products', pid).catch(() => null)));
    const prodMap = new Map(prods.filter(Boolean).map((p: any) => [p.id, p]));

    for (const line of lines) {
      const delta = isIn ? line.qty : isOut ? -line.qty : 0;
      if (isTran) {
        // Obtener costo promedio en la bodega origen
        const sourceStock = await this.getInventoryStock({ warehouseId: mov.warehouse_id, productId: line.product_id }).catch(() => []);
        const sourceAvgCost = Number(sourceStock[0]?.avg_cost || 0);
        const lineCost = Number(line.unit_cost || 0);
        const transferCost = (lineCost > 0) ? lineCost : (sourceAvgCost > 0 ? sourceAvgCost : 0);

        await this.upsertStock(line.product_id, mov.warehouse_id, -line.qty, null, today, mov.branch_id || null);
        await this.upsertStock(line.product_id, mov.dest_warehouse_id, line.qty, transferCost, today, mov.branch_id || null);
      } else {
        await this.upsertStock(line.product_id, mov.warehouse_id, delta, line.unit_cost ?? null, today, mov.branch_id || null);
      }

      // ── Control condicional de Lotes y Estibas por producto ──
      const prod = prodMap.get(line.product_id);
      if (prod) {
        // 1. SALIDAS / VENTAS
        if (isOut) {
          // A. Lotes
          let isLotTracking = Boolean(prod.track_lots || line.lot_id);
          if (!isLotTracking && mov.warehouse_id) {
            try {
              const activeLotsCheck = await pb.listAll('inventory_lots', {
                filter: `product_id="${pb.escapeFilterValue(prod.id)}" && warehouse_id="${pb.escapeFilterValue(mov.warehouse_id)}" && status="active" && qty_on_hand > 0`,
                perPage: 1
              });
              if (activeLotsCheck.length > 0) {
                isLotTracking = true;
                pb.update('products', prod.id, { track_lots: true }).catch(() => { });
              }
            } catch (_) { }
          }

          if (isLotTracking) {
            if (line.lot_id) {
              try {
                const lot = await pb.get('inventory_lots', line.lot_id);
                const curQty = Number(lot.qty_on_hand || 0);
                const newQty = Math.max(0, curQty - line.qty);
                await pb.update('inventory_lots', lot.id, {
                  qty_on_hand: newQty,
                  status: newQty <= 0 ? 'depleted' : 'active'
                });
              } catch (err) {
                console.warn('[applyInventoryMovement] Error al descontar lote asignado:', err);
              }
            } else if (mov.warehouse_id) {
              // Asignación FEFO automática
              try {
                const lots = await pb.listAll('inventory_lots', {
                  filter: `product_id="${pb.escapeFilterValue(prod.id)}" && warehouse_id="${pb.escapeFilterValue(mov.warehouse_id)}" && status="active" && qty_on_hand > 0`,
                  sort: 'expiry_date,created'
                });
                let pendingQty = line.qty;
                for (const lot of lots) {
                  if (pendingQty <= 0) break;
                  const curQty = Number(lot.qty_on_hand || 0);
                  const deduct = Math.min(curQty, pendingQty);
                  const newQty = Math.max(0, curQty - deduct);
                  await pb.update('inventory_lots', lot.id, {
                    qty_on_hand: newQty,
                    status: newQty <= 0 ? 'depleted' : 'active'
                  });
                  pendingQty -= deduct;
                }
              } catch (err) {
                console.warn('[applyInventoryMovement] Error en FEFO auto:', err);
              }
            }
          }

          // B. Estibas / Pallets (WMS)
          let isPalletTracking = Boolean(prod.track_pallets || line.pallet_id);
          if (!isPalletTracking && mov.warehouse_id) {
            try {
              const activePltsCheck = await pb.listAll('inventory_pallets', {
                filter: `product_id="${pb.escapeFilterValue(prod.id)}" && warehouse_id="${pb.escapeFilterValue(mov.warehouse_id)}" && status!="depleted" && units_available > 0`,
                perPage: 1
              });
              if (activePltsCheck.length > 0) {
                isPalletTracking = true;
                pb.update('products', prod.id, { track_pallets: true }).catch(() => { });
              }
            } catch (_) { }
          }

          if (isPalletTracking) {
            if (line.pallet_id) {
              try {
                const plt = await pb.get('inventory_pallets', line.pallet_id);
                const curUnits = Number(plt.units_available || 0);
                const newUnits = Math.max(0, curUnits - line.qty);
                const uBox = Number(plt.units_per_box || 1);
                const newBoxes = Math.ceil(newUnits / uBox);
                await pb.update('inventory_pallets', plt.id, {
                  units_available: newUnits,
                  boxes_current: newBoxes,
                  status: newUnits <= 0 ? 'depleted' : 'partial'
                });
              } catch (err) {
                console.warn('[applyInventoryMovement] Error al descontar estiba asignada:', err);
              }
            } else if (mov.warehouse_id) {
              // Asignación automática de estibas (priorizando parciales y luego más antiguas)
              try {
                const pallets = await pb.listAll('inventory_pallets', {
                  filter: `product_id="${pb.escapeFilterValue(prod.id)}" && warehouse_id="${pb.escapeFilterValue(mov.warehouse_id)}" && status!="depleted" && units_available > 0`,
                  sort: 'status,created'
                });
                let pendingQty = line.qty;
                for (const plt of pallets) {
                  if (pendingQty <= 0) break;
                  const curUnits = Number(plt.units_available || 0);
                  const deduct = Math.min(curUnits, pendingQty);
                  const newUnits = Math.max(0, curUnits - deduct);
                  const uBox = Number(plt.units_per_box || 1);
                  const newBoxes = Math.ceil(newUnits / uBox);
                  await pb.update('inventory_pallets', plt.id, {
                    units_available: newUnits,
                    boxes_current: newBoxes,
                    status: newUnits <= 0 ? 'depleted' : 'partial'
                  });
                  pendingQty -= deduct;
                }
              } catch (err) {
                console.warn('[applyInventoryMovement] Error en asignación auto estibas:', err);
              }
            }
          }
        }

        // 2. ENTRADAS / DEVOLUCIONES / REINGRESOS
        if (isIn) {
          if (prod.track_lots && line.lot_id) {
            try {
              const lot = await pb.get('inventory_lots', line.lot_id);
              const newQty = Number(lot.qty_on_hand || 0) + line.qty;
              await pb.update('inventory_lots', lot.id, {
                qty_on_hand: newQty,
                status: 'active'
              });
            } catch (_) { }
          }
          if (prod.track_pallets && line.pallet_id) {
            try {
              const plt = await pb.get('inventory_pallets', line.pallet_id);
              const newUnits = Number(plt.units_available || 0) + line.qty;
              const uBox = Number(plt.units_per_box || 1);
              const newBoxes = Math.ceil(newUnits / uBox);
              const initialBoxes = Number(plt.boxes_initial || newBoxes);
              await pb.update('inventory_pallets', plt.id, {
                units_available: newUnits,
                boxes_current: newBoxes,
                status: newBoxes >= initialBoxes ? 'full' : 'partial'
              });
            } catch (_) { }
          }
        }
      }
    }

    await pb.update('inventory_movements', movId, { status: 'applied' });
    await this.logAudit('APPLY', 'InventoryMovement', movId, `${mov.mov_type} - ${mov.number}`);
    return mov;
  },

  /** Anula un movimiento aplicado revirtiendo stock, lotes y estibas */
  async voidInventoryMovement(movId, reason = '') {
    const mov = await pb.get('inventory_movements', movId);
    if (mov.status !== 'applied') throw new Error('Solo se pueden anular movimientos ya aplicados.');

    const lines = await this.getInventoryMovementLines(movId);
    const today = new Date().toISOString().slice(0, 10);
    const isIn = mov.mov_type === 'ENTRADA' || mov.mov_type === 'AJUSTE_POSITIVO';
    const isOut = mov.mov_type === 'SALIDA' || mov.mov_type === 'AJUSTE_NEGATIVO';
    const isTran = mov.mov_type === 'TRASLADO';

    for (const line of lines) {
      const delta = isIn ? -line.qty : isOut ? line.qty : 0;
      if (isTran) {
        await this.upsertStock(line.product_id, mov.warehouse_id, line.qty, null, today, mov.branch_id || null);
        await this.upsertStock(line.product_id, mov.dest_warehouse_id, -line.qty, null, today, mov.branch_id || null);
      } else {
        await this.upsertStock(line.product_id, mov.warehouse_id, delta, null, today, mov.branch_id || null);
      }

      // Revertir lotes y estibas si era una salida que se está anulando
      if (isOut) {
        if (line.lot_id) {
          try {
            const lot = await pb.get('inventory_lots', line.lot_id);
            const newQty = Number(lot.qty_on_hand || 0) + line.qty;
            await pb.update('inventory_lots', lot.id, { qty_on_hand: newQty, status: 'active' });
          } catch (_) { }
        }
        if (line.pallet_id) {
          try {
            const plt = await pb.get('inventory_pallets', line.pallet_id);
            const newUnits = Number(plt.units_available || 0) + line.qty;
            const uBox = Number(plt.units_per_box || 1);
            const newBoxes = Math.ceil(newUnits / uBox);
            const initialBoxes = Number(plt.boxes_initial || newBoxes);
            await pb.update('inventory_pallets', plt.id, {
              units_available: newUnits,
              boxes_current: newBoxes,
              status: newBoxes >= initialBoxes ? 'full' : 'partial'
            });
          } catch (_) { }
        }
      }
    }

    await pb.update('inventory_movements', movId, { status: 'voided' });
    if (mov.tx_id) {
      await this.voidTransaction(mov.tx_id, `Anulación automática por anulación de movimiento ${mov.number}`).catch(() => { });
    }
    await this.logAudit('VOID', 'InventoryMovement', movId, `Anulación ${mov.mov_type} - ${mov.number}${reason ? ` | Motivo: ${reason}` : ''}`);
  },

  /** Obtiene lotes activos y estibas físicas disponibles de un producto en una bodega para selección en ventas */
  async getAvailableLotsAndPallets(productId: string, warehouseId: string) {
    if (!productId || !warehouseId) return { lots: [], pallets: [] };
    const safeProd = pb.escapeFilterValue(productId);
    const safeWh = pb.escapeFilterValue(warehouseId);

    const [lots, pallets] = await Promise.all([
      pb.listAll('inventory_lots', {
        filter: `product_id="${safeProd}" && warehouse_id="${safeWh}" && status="active" && qty_on_hand > 0`,
        sort: 'expiry_date,created'
      }).catch(() => []),
      pb.listAll('inventory_pallets', {
        filter: `product_id="${safeProd}" && warehouse_id="${safeWh}" && status!="depleted" && units_available > 0`,
        sort: 'status,created'
      }).catch(() => [])
    ]);

    return { lots, pallets };
  },

  /** Valida si revertir un movimiento dejaría existencias negativas en bodega */
  async validateMovementReversal(movId: string) {
    const allowNegative = await this.isNegativeStockAllowed();
    if (allowNegative) return;

    const mov = await pb.get('inventory_movements', movId, { expand: 'warehouse_id,dest_warehouse_id' });
    const lines = await this.getInventoryMovementLines(movId);
    const isIn = mov.mov_type === 'ENTRADA' || mov.mov_type === 'AJUSTE_POSITIVO';
    const isTran = mov.mov_type === 'TRASLADO';

    const errors: string[] = [];

    for (const line of lines) {
      const prod = line.expand?.product_id;
      const prodName = prod ? `${prod.code} - ${prod.name}` : line.product_id;

      if (isIn) {
        const stockArr = await this.getInventoryStock({ warehouseId: mov.warehouse_id, productId: line.product_id }).catch(() => []);
        const currentQty = Number(stockArr[0]?.qty_on_hand || 0);
        if (currentQty - line.qty < 0) {
          errors.push(`• ${prodName}: Stock actual de ${currentQty} en bodega origen, se requieren ${line.qty} para revertir.`);
        }
      } else if (isTran) {
        const destStockArr = await this.getInventoryStock({ warehouseId: mov.dest_warehouse_id, productId: line.product_id }).catch(() => []);
        const destQty = Number(destStockArr[0]?.qty_on_hand || 0);
        if (destQty - line.qty < 0) {
          errors.push(`• ${prodName}: Stock actual de ${destQty} en bodega destino, se requieren ${line.qty} para revertir.`);
        }
      }
    }

    if (errors.length > 0) {
      throw new Error(`No se puede modificar/desaplicar el movimiento porque dejaría existencias negativas:\n${errors.join('\n')}`);
    }
  },

  /** Revierte el stock de un movimiento aplicado y cambia su estado a draft para permitir edición */
  async unapplyMovementForEdit(movId: string) {
    await this.validateMovementReversal(movId);

    const mov = await pb.get('inventory_movements', movId);
    const lines = await this.getInventoryMovementLines(movId);
    const today = new Date().toISOString().slice(0, 10);
    const isIn = mov.mov_type === 'ENTRADA' || mov.mov_type === 'AJUSTE_POSITIVO';
    const isOut = mov.mov_type === 'SALIDA' || mov.mov_type === 'AJUSTE_NEGATIVO';
    const isTran = mov.mov_type === 'TRASLADO';

    for (const line of lines) {
      const delta = isIn ? -line.qty : isOut ? line.qty : 0;
      if (isTran) {
        await this.upsertStock(line.product_id, mov.warehouse_id, line.qty, null, today, mov.branch_id || null);
        await this.upsertStock(line.product_id, mov.dest_warehouse_id, -line.qty, null, today, mov.branch_id || null);
      } else {
        await this.upsertStock(line.product_id, mov.warehouse_id, delta, null, today, mov.branch_id || null);
      }
    }

    await pb.update('inventory_movements', movId, { status: 'draft' });
    await this.logAudit('UNAPPLY_FOR_EDIT', 'InventoryMovement', movId, `Desaplicación para edición: ${mov.number}`);
    return mov;
  },

  /** Actualiza un movimiento en estado borrador (encabezado y reemplazo de líneas) */
  async updateInventoryMovement(movId: string, payload: any, linesData: any[]) {
    const mov = await pb.get('inventory_movements', movId);
    if (mov.status !== 'draft') {
      throw new Error('Solo se pueden actualizar movimientos en estado Borrador.');
    }

    const updatedMov = await pb.update('inventory_movements', movId, payload);

    const oldLines = await this.getInventoryMovementLines(movId);
    for (const line of oldLines) {
      await pb.delete('inventory_movement_lines', line.id);
    }

    for (const line of linesData) {
      await pb.create('inventory_movement_lines', {
        movement_id: movId,
        ...line,
      });
    }

    await this.logAudit('UPDATE', 'InventoryMovement', movId, `Actualización borrador: ${mov.number}`);
    return updatedMov;
  },

  /** Conceptos de Inventario */
  async getInventoryConcepts(opts: { activeOnly?: boolean; type?: string } = {}) {
    const filterParts: string[] = [];
    if (opts.activeOnly) filterParts.push('active=true');
    if (opts.type) filterParts.push(`(type="${pb.escapeFilterValue(opts.type)}" || type="AMBOS")`);
    const filter = filterParts.join(' && ');
    return pb.listAll('inventory_concepts', {
      filter,
      sort: 'code',
      expand: 'account_id',
    });
  },

  async createInventoryConcept(payload: any) {
    const record = await pb.create('inventory_concepts', payload);
    await this.logAudit('CREATE', 'InventoryConcept', record.id, `${record.code} — ${record.name}`);
    return record;
  },

  async updateInventoryConcept(id: string, payload: any) {
    const record = await pb.update('inventory_concepts', id, payload);
    await this.logAudit('UPDATE', 'InventoryConcept', record.id, `${record.code} — ${record.name}`);
    return record;
  },

  async deleteInventoryConcept(id: string) {
    await pb.delete('inventory_concepts', id);
    await this.logAudit('DELETE', 'InventoryConcept', id, `Eliminado concepto ${id}`);
  },

  /** Genera un asiento contable automático agrupado por cuenta para un movimiento de inventario */
  async createInventoryMovementTransaction(movId: string, counterpartAccountId: string | null = null, thirdPartyId: string | null = null, txTypeId: string | null = null) {
    const mov = await pb.get('inventory_movements', movId, { expand: 'warehouse_id,dest_warehouse_id,concept_id' });
    const lines = await this.getInventoryMovementLines(movId);
    if (!lines.length) throw new Error('El movimiento no tiene líneas para contabilizar.');

    let effectiveCounterpartAccId = counterpartAccountId;
    let conceptName = '';

    if (mov.concept_id) {
      try {
        const concept = mov.expand?.concept_id || await pb.get('inventory_concepts', mov.concept_id);
        if (concept && concept.account_id) {
          effectiveCounterpartAccId = concept.account_id;
          conceptName = concept.name || '';
        }
      } catch (_) { }
    }

    if (!effectiveCounterpartAccId) throw new Error('Se requiere una cuenta contable de contrapartida asociada al concepto o seleccionada.');

    const products = await this.getProducts({ activeOnly: false });
    const accounts = await this.getAccounts(true);
    const postableAccountIds = new Set(accounts.filter(a => a.active !== false).map(a => a.id));

    // Buscar cuenta de inventario fallback (ej. 143505 o la primera de activo grupo 14)
    const fallbackAccount = accounts.find(a => a.code.startsWith('1435') || a.code.startsWith('14'));
    const fallbackInventoryAccId = fallbackAccount?.id || null;

    const isIn = mov.mov_type === 'ENTRADA' || mov.mov_type === 'AJUSTE_POSITIVO';
    const isOut = mov.mov_type === 'SALIDA' || mov.mov_type === 'AJUSTE_NEGATIVO';

    // Agrupar montos totales por cuenta contable de inventario del producto
    const accountTotals = new Map<string, number>();
    let grandTotal = 0;

    for (const line of lines) {
      const prod = products.find(p => p.id === line.product_id);
      const accId = (prod?.inventory_account_id && postableAccountIds.has(prod.inventory_account_id))
        ? prod.inventory_account_id
        : fallbackInventoryAccId;

      if (!accId) {
        throw new Error(`El producto "${prod?.name || line.product_id}" no posee una cuenta de inventario asociada y no existe cuenta 1435 en el plan de cuentas.`);
      }

      const cost = Number(line.unit_cost ?? prod?.cost_price ?? 0);
      const subtotal = Math.round(Number(line.qty || 0) * cost * 100) / 100;

      if (subtotal > 0) {
        accountTotals.set(accId, Math.round(((accountTotals.get(accId) || 0) + subtotal) * 100) / 100);
        grandTotal = Math.round((grandTotal + subtotal) * 100) / 100;
      }
    }

    if (grandTotal <= 0) {
      throw new Error('El valor total del movimiento es $0.00. No se puede generar un comprobante contable sin valor.');
    }

    const txTypes = await this.getTxTypes();
    let txType = txTypeId ? txTypes.find(t => t.id === txTypeId) : null;
    if (!txType) {
      if (isIn) {
        txType = txTypes.find(t =>
          (t.prefix || '').toUpperCase() === 'EI' ||
          (t.prefix || '').toUpperCase() === 'ENT' ||
          (t.code || '').toUpperCase() === 'EI' ||
          (t.name || '').toLowerCase().includes('entrada')
        );
      } else if (isOut) {
        txType = txTypes.find(t =>
          (t.prefix || '').toUpperCase() === 'SI' ||
          (t.prefix || '').toUpperCase() === 'SAL' ||
          (t.code || '').toUpperCase() === 'SI' ||
          (t.name || '').toLowerCase().includes('salida')
        );
      }
      if (!txType) {
        txType = txTypes.find(t => t.code === 'AI' || t.code === 'AJ' || t.code === 'INV' || t.code === 'CI') || txTypes[0];
      }
    }
    if (!txType) throw new Error('No se encontró un tipo de comprobante de transacción activo.');

    const txLines: any[] = [];
    const movNumber = mov.number || mov.id;
    const effectiveThird = thirdPartyId || mov.third_party_id || null;
    const descPrefix = conceptName ? `[${conceptName}] ` : '';

    if (isIn) {
      // ENTRADA / AJUSTE POSITIVO:
      // Débito (+) a Cuentas de Inventario (agrupadas por cuenta)
      for (const [accId, amt] of accountTotals.entries()) {
        txLines.push({
          account_id: accId,
          debit: amt,
          credit: 0,
          third_party_id: effectiveThird,
          description: `${descPrefix}Inventario ${movNumber} - Entrada de mercancía`,
          line_order: txLines.length + 1,
        });
      }
      // Crédito (-) a Cuenta de Contrapartida
      txLines.push({
        account_id: effectiveCounterpartAccId,
        debit: 0,
        credit: grandTotal,
        third_party_id: effectiveThird,
        description: `${descPrefix}Contrapartida movimiento ${movNumber}`,
        line_order: txLines.length + 1,
      });
    } else if (isOut) {
      // SALIDA / AJUSTE NEGATIVO:
      // Débito (+) a Cuenta de Contrapartida
      txLines.push({
        account_id: effectiveCounterpartAccId,
        debit: grandTotal,
        credit: 0,
        third_party_id: effectiveThird,
        description: `${descPrefix}Contrapartida movimiento ${movNumber}`,
        line_order: 1,
      });
      // Crédito (-) a Cuentas de Inventario (agrupadas por cuenta)
      for (const [accId, amt] of accountTotals.entries()) {
        txLines.push({
          account_id: accId,
          debit: 0,
          credit: amt,
          third_party_id: effectiveThird,
          description: `${descPrefix}Inventario ${movNumber} - Salida de mercancía`,
          line_order: txLines.length + 1,
        });
      }
    } else {
      throw new Error('Los traslados entre bodegas no admiten cuenta de contrapartida.');
    }

    const txNumber = await this.nextConsecutive(txType.id);
    const tx = await this.createTransaction({
      tx_type_id: txType.id,
      number: txNumber,
      date: mov.date,
      description: `Asiento automático Movimiento ${movNumber} (${conceptName || mov.notes || mov.mov_type})`,
      third_party_id: effectiveThird,
      status: 'active',
      branch_id: mov.branch_id || null,
    }, txLines);

    await pb.update('inventory_movements', movId, { tx_id: tx.id });
    await this.logAudit('POST_TX', 'InventoryMovement', movId, `Contabilización automática -> TX ${tx.number}`);
    return tx;
  },

  // â”€â”€ Compras â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

  /** Lista paginada de facturas de compra (excluye documentos soporte desacoplados) */
  async getPurchaseInvoices(opts: any = {}) {
    let { page = 1, perPage = 50, filter = '', sort = '-date' } = opts;
    const excludeDs = '(number !~ "DS" && number !~ "NDS")';
    filter = filter ? `(${filter}) && ${excludeDs}` : excludeDs;
    return pb.list('purchase_invoices', {
      page, perPage, filter, sort,
      expand: 'supplier_id,warehouse_id,tx_type_id',
    });
  },

  /** LÃ­neas de una factura de compra con expand de producto y cuenta */
  async getPurchaseInvoiceLines(invoiceId) {
    const safe = pb.escapeFilterValue(invoiceId);
    return pb.listAll('purchase_invoice_lines', {
      filter: `invoice_id="${safe}"`,
      sort: 'line_order',
      expand: 'product_id,account_id',
    });
  },

  /** Crea cabecera + lÃ­neas de factura de compra en estado borrador */
  async createPurchaseInvoice(header, lines) {
    const txTypeId = String(header?.tx_type_id || '').trim();
    const txNumber = String(header?.tx_number || '').trim();
    if (!txTypeId) throw new Error('Debes seleccionar el tipo de comprobante contable en la compra.');
    if (!txNumber) throw new Error('Debes definir la numeraciÃ³n del comprobante contable en la compra.');

    // Calcular totales desde las líneas
    let subtotal = 0, ivaTot = 0, retTot = 0, ivaCostTot = 0;
    const headerIvaTreatment = String(header?.iva_treatment || 'DESCONTABLE').toUpperCase();

    for (const l of lines) {
      subtotal += Number(l.subtotal || 0);
      ivaTot += Number(l.iva_amount || 0);
      retTot += Number(l.ret_amount || 0);
      const lineIsCost = (headerIvaTreatment === 'MAYOR_COSTO') || (headerIvaTreatment === 'POR_LINEA' && !!l.iva_as_cost);
      if (lineIsCost) {
        ivaCostTot += Number(l.iva_amount || 0);
      }
    }
    const payableTotal = (subtotal + ivaTot) - retTot;
    const inv = await pb.create('purchase_invoices', {
      ...header,
      subtotal,
      iva_total: ivaTot,
      iva_treatment: headerIvaTreatment,
      iva_cost_total: ivaCostTot,
      total: payableTotal,
      ret_total: retTot,
      payable_total: payableTotal,
      status: 'draft',
    });

    // Refuerzo de persistencia para instalaciones donde el esquema pudo estar desfasado.
    if (!inv.tx_type_id || !inv.tx_number) {
      await pb.update('purchase_invoices', inv.id, {
        tx_type_id: txTypeId,
        tx_number: txNumber,
      });
    }

    const invStored = await pb.get('purchase_invoices', inv.id);
    if (!invStored.tx_type_id || !invStored.tx_number) {
      throw new Error('No se pudo persistir el comprobante contable de la compra. Reinicia PocketBase para aplicar migraciones y vuelve a intentar.');
    }

    for (let i = 0; i < lines.length; i++) {
      const lineIsCost = (headerIvaTreatment === 'MAYOR_COSTO') || (headerIvaTreatment === 'POR_LINEA' && !!lines[i].iva_as_cost);
      await pb.create('purchase_invoice_lines', {
        invoice_id: inv.id,
        line_order: i + 1,
        ...lines[i],
        iva_as_cost: lineIsCost,
      });
    }
    await this.logAudit('CREATE', 'PurchaseInvoice', inv.id, `Factura compra ${inv.number}`);
    return invStored;
  },

  /** Actualiza cabecera + líneas de factura de compra / documento soporte en estado borrador */
  async updatePurchaseInvoice(invoiceId, header, lines = []) {
    if (!invoiceId) throw new Error('ID de factura requerido para actualizar.');

    // Calcular totales desde las líneas si se proveen
    let subtotal = 0, ivaTot = 0, retTot = 0, ivaCostTot = 0;
    const headerIvaTreatment = String(header?.iva_treatment || 'DESCONTABLE').toUpperCase();

    if (lines && lines.length) {
      for (const l of lines) {
        subtotal += Number(l.subtotal || 0);
        ivaTot += Number(l.iva_amount || 0);
        retTot += Number(l.ret_amount || 0);
        const lineIsCost = (headerIvaTreatment === 'MAYOR_COSTO') || (headerIvaTreatment === 'POR_LINEA' && !!l.iva_as_cost);
        if (lineIsCost) {
          ivaCostTot += Number(l.iva_amount || 0);
        }
      }
    } else {
      subtotal = Number(header?.subtotal || 0);
      ivaTot = Number(header?.iva_total || 0);
      retTot = Number(header?.ret_total || 0);
    }
    const payableTotal = (subtotal + ivaTot) - retTot;

    const payload = {
      ...header,
      subtotal,
      iva_total: ivaTot,
      iva_treatment: headerIvaTreatment,
      iva_cost_total: ivaCostTot,
      total: payableTotal,
      ret_total: retTot,
      payable_total: payableTotal
    };

    await pb.update('purchase_invoices', invoiceId, payload);

    if (lines && lines.length) {
      const oldLines = await pb.listAll('purchase_invoice_lines', {
        filter: `invoice_id="${pb.escapeFilterValue(invoiceId)}"`
      });
      for (const ol of oldLines) {
        await pb.delete('purchase_invoice_lines', ol.id);
      }
      for (let i = 0; i < lines.length; i++) {
        const lineIsCost = (headerIvaTreatment === 'MAYOR_COSTO') || (headerIvaTreatment === 'POR_LINEA' && !!lines[i].iva_as_cost);
        await pb.create('purchase_invoice_lines', {
          invoice_id: invoiceId,
          line_order: i + 1,
          ...lines[i],
          iva_as_cost: lineIsCost
        });
      }
    }

    const updatedInv = await pb.get('purchase_invoices', invoiceId, { expand: 'supplier_id,warehouse_id,tx_type_id' });
    if (updatedInv.tx_id) {
      try {
        const txRec = await pb.get('transactions', updatedInv.tx_id).catch(() => null);
        if (txRec && txRec.status === 'draft') {
          const lineDescs = (lines || [])
            .map((l: any) => String(l.description || '').trim())
            .filter((d: string) => d.length > 0 && d !== 'Servicio / Gasto');
          const uNotes = (updatedInv.notes && String(updatedInv.notes).trim() !== 'Documento Soporte a No Obligado a Facturar')
            ? String(updatedInv.notes).trim()
            : '';
          let primaryDesc = '';
          if (lineDescs.length === 1) {
            primaryDesc = lineDescs[0];
          } else if (lineDescs.length > 1) {
            primaryDesc = lineDescs.slice(0, 2).join(' / ') + (lineDescs.length > 2 ? ' ...' : '');
          } else if (uNotes) {
            primaryDesc = uNotes;
          }
          if (primaryDesc) {
            await pb.update('transactions', updatedInv.tx_id, { description: primaryDesc });
          }
        }
      } catch (_) { }
    }
    await this.logAudit('UPDATE', 'PurchaseInvoice', invoiceId, `Actualizada compra/documento soporte ${updatedInv.number}`);
    return updatedInv;
  },

  /**
   * Contabiliza una factura de compra (draft â†’ posted):
   * 1. Genera asiento FC en transactions (status: draft, listo para aprobar)
   * 2. Para lÃ­neas de BIEN: crea movimiento ENTRADA y lo aplica al stock
   * 3. Actualiza la factura con tx_id, inv_movement_id, status=posted
   */
  async postPurchaseInvoice(invoiceId) {
    if (_inFlightPostPurchase.has(invoiceId)) {
      return _inFlightPostPurchase.get(invoiceId)!;
    }
    const exec = async () => {
      const self: any = (this && typeof this.getPurchaseInvoiceLines === 'function') ? this : API;
      let inv = null;
      try {
        inv = await pb.get('purchase_invoices', invoiceId, { expand: 'supplier_id,warehouse_id,tx_type_id' });
      } catch (_) {
        try {
          const list = await pb.listAll('purchase_invoices', { filter: `tx_id="${pb.escapeFilterValue(invoiceId)}"`, expand: 'supplier_id,warehouse_id,tx_type_id' });
          if (list.length) inv = list[0];
        } catch (_) { }
      }
      if (!inv) throw new Error('No se encontró la factura de compra o documento soporte especificado.');
      invoiceId = inv.id;

      if (inv.status === 'posted') {
        if (inv.tx_id) {
          const existingTx = await pb.get('transactions', inv.tx_id).catch(() => null);
          if (existingTx) return { inv, tx: existingTx };
        }
        throw new Error('La factura ya fue contabilizada.');
      }
      if (inv.status === 'voided') throw new Error('La factura está anulada.');

      const lines = await this.getPurchaseInvoiceLines(invoiceId);
      if (!lines.length) throw new Error('La factura no tiene lÃ­neas.');

      const txTypeCode = String(inv.expand?.tx_type_id?.code || '').toUpperCase();
      const txPrefix = String(inv.expand?.tx_type_id?.prefix || '').toUpperCase();
      const isCreditNote = txTypeCode === 'NDS' || txTypeCode === 'NC';
      const isDS = txTypeCode === 'DS' || txPrefix === 'DS' || txPrefix === 'DSE' || String(inv.number || '').startsWith('DS');
      const docLabel = isCreditNote ? 'Nota de Ajuste (Compra)' : (isDS ? 'Documento Soporte' : 'Compra');

      // Configuración contable: si es Documento Soporte usar 'doc_soporte_config_v1', si no 'purchase_config_v1'
      let purchaseCfg: any = {};
      const configKey = isDS ? 'doc_soporte_config_v1' : 'purchase_config_v1';
      try {
        const rawCfg = await this.getSetting(configKey);
        purchaseCfg = rawCfg ? JSON.parse(rawCfg) : {};
      } catch (_) {
        purchaseCfg = {};
      }
      if (isDS && (!purchaseCfg?.accounting?.accounts?.payable_code)) {
        try {
          const rawFallback = await self.getSetting('purchase_config_v1');
          if (rawFallback) {
            const parsedFallback = JSON.parse(rawFallback);
            purchaseCfg.accounting = {
              ...(parsedFallback.accounting || {}),
              ...(purchaseCfg.accounting || {}),
              accounts: {
                ...(parsedFallback.accounting?.accounts || {}),
                ...(purchaseCfg.accounting?.accounts || {})
              }
            };
          }
        } catch (_) { }
      }

      const cfgAccounting = purchaseCfg?.accounting || {};
      const cfgAccounts = cfgAccounting?.accounts || {};
      const cfgRetRules = Array.isArray(cfgAccounting?.withholding_rules) ? cfgAccounting.withholding_rules : [];
      const codePayable = String(cfgAccounts.payable_code || '22050501').trim();
      const codeCash = String(cfgAccounts.cash_account_code || '11050501').trim();
      const codeBank = String(cfgAccounts.bank_account_code || '11100501').trim();
      const codeExpFallback = String(cfgAccounts.expense_fallback_code || '51350501').trim();
      const ivaByRateCfg = (cfgAccounts.iva_by_rate && typeof cfgAccounts.iva_by_rate === 'object')
        ? cfgAccounts.iva_by_rate
        : {};

      // Modo de Pago: 1 = Contado, 2 = Crédito Comercial
      const paymentForm = String(inv.payment_form || (inv.payment_method === 'CREDITO' ? '2' : '1')).trim();
      const isCredit = (paymentForm === '2') || (String(inv.payment_method || '').toUpperCase() === 'CREDITO');
      const paymentDianCode = String(inv.payment_dian_code || (isCredit ? '30' : '10')).trim();
      const requiresBank = (paymentDianCode === '42' || paymentDianCode === '47' || paymentDianCode === '48' || paymentDianCode === '49') || (String(inv.payment_method || '').toUpperCase() === 'TRANSFERENCIA');

      let dueDate = inv.due_date || inv.date || new Date().toISOString().slice(0, 10);
      let creditDays = 0;
      if (isCredit) {
        if (inv.due_date && inv.date) {
          const diffTime = Math.abs(new Date(inv.due_date).getTime() - new Date(inv.date).getTime());
          creditDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 0;
        } else {
          creditDays = Number(purchaseCfg?.operational?.default_due_days || 30);
          try {
            const d = new Date((inv.date || new Date().toISOString().slice(0, 10)) + 'T00:00:00');
            d.setDate(d.getDate() + creditDays);
            dueDate = d.toISOString().slice(0, 10);
          } catch (_) { }
        }
      }

      // Documento de cruce para cuentas de proveedores / cartera
      let effectiveCrossDoc = String(inv.supplier_ref || '').trim();
      if (!effectiveCrossDoc) {
        effectiveCrossDoc = String(inv.number || inv.tx_number || (isDS ? 'DS' : 'FC')).trim();
      }

      const accountByIdCache: any = {};
      const accountByCodeCache: any = {};

      const getAccById = async (id: string) => {
        const key = String(id || '').trim();
        if (!key) throw new Error('Cuenta contable inválida en la compra.');
        if (!accountByIdCache[key]) accountByIdCache[key] = await pb.get('accounts', key);
        return accountByIdCache[key];
      };

      const findAccByCode = async (code: string) => {
        if (!String(code || '').trim()) throw new Error('Hay una cuenta sin código en la configuración de compras.');
        const key = String(code).trim();
        if (accountByCodeCache[key]) return accountByCodeCache[key];
        const safeCode = pb.escapeFilterValue(key);
        const res = await pb.list('accounts', { filter: `code="${safeCode}" && active=true`, perPage: 1 });
        let candidate = res.items.length ? res.items[0] : null;

        // Si la cuenta encontrada es de mayor (<= 4 dígitos) o no existe exacta, buscar un auxiliar activo (longitud >= 6)
        const candidateDigits = candidate ? String(candidate.code || '').replace(/\D/g, '') : '';
        if (!candidate || candidateDigits.length <= 4) {
          const prefixSafe = safeCode.length > 4 ? safeCode.substring(0, 4) : safeCode;
          const resPref = await pb.list('accounts', { filter: `code ~ "${prefixSafe}" && active=true`, sort: '-code', perPage: 20 });
          const bestAux = resPref.items.find((a: any) => String(a.code || '').replace(/\D/g, '').length >= 6);
          if (bestAux) {
            candidate = bestAux;
          } else if (!candidate) {
            throw new Error(`Cuenta contable ${key} no encontrada o inactiva en el plan de cuentas.`);
          }
        }

        accountByCodeCache[key] = candidate;
        accountByIdCache[candidate.id] = candidate;
        return candidate;
      };

      const buildTxLine = async ({
        accountId,
        thirdPartyId = null,
        debit = 0,
        credit = 0,
        description = '',
        crossDocRef = '',
        crossDocDate = null,
        dueDate = null,
        isIvaCost = false,
        costCenterId = null,
      }: any) => {
        const acc = await getAccById(accountId);
        if (acc.active === false) {
          throw new Error(`La cuenta contable ${acc.code} - ${acc.name} se encuentra inactiva.`);
        }

        // Validar nivel de imputabilidad (no se puede contabilizar en cuentas de mayor clase/grupo de <= 4 dígitos)
        const codeDigits = String(acc.code || '').replace(/\D/g, '');
        if (codeDigits.length <= 4) {
          throw new Error(`La cuenta contable ${acc.code} - ${acc.name} es una cuenta de mayor o grupo y no admite movimientos contables directos. Utiliza una subcuenta o auxiliar de último nivel.`);
        }

        // 1. Respetar requires_third_party
        let finalThirdPartyId = thirdPartyId;
        if (acc.requires_third_party && !finalThirdPartyId) {
          finalThirdPartyId = inv.supplier_id || null;
        }
        if (acc.requires_third_party && !finalThirdPartyId) {
          throw new Error(`La cuenta contable ${acc.code} - ${acc.name} requiere tercero obligatorio.`);
        }

        const line: any = {
          account_id: acc.id,
          third_party_id: finalThirdPartyId,
          debit: Math.round(debit * 100) / 100,
          credit: Math.round(credit * 100) / 100,
          description: String(description || ''),
          is_iva_cost: !!isIvaCost,
          line_order: txLines.length + 1,
        };

        if (costCenterId) {
          line.cost_center_id = costCenterId;
        }

        // 2. Respetar estrictamente maneja_cruce según propiedades de la cuenta
        const isAccCruce = Boolean(acc.maneja_cruce === true || acc.maneja_cruce === 1 || acc.maneja_cruce === 'true' || acc.maneja_cruce === '1');
        if (isAccCruce) {
          let ref = String(crossDocRef || effectiveCrossDoc || '').trim();
          if (!ref) {
            throw new Error(`La cuenta contable ${acc.code} - ${acc.name} requiere documento de cruce.`);
          }
          line.cross_doc_ref = ref;
          line.cross_doc_date = crossDocDate || inv.date || new Date().toISOString().slice(0, 10);
          line.due_date = dueDate || inv.due_date || line.cross_doc_date;
        } else {
          // Cuentas de gasto, costo, inventario, impuestos, etc., que NO manejan cruce
          line.cross_doc_ref = '';
          line.cross_doc_date = null;
          line.due_date = null;
        }

        return line;
      };

      const accProveedor = await findAccByCode(codePayable);
      const accExpFallback = await findAccByCode(codeExpFallback);
      const ivaAccountCache: any = {};

      // ── Construir líneas del asiento contable ──────────────────────────────
      const txLines: any[] = [];
      const bienLines: any[] = [];
      const ivaByRate: any = {};
      const retByAccount: any = {};
      const headerIvaTreatment = String(inv.iva_treatment || 'DESCONTABLE').toUpperCase();

      for (const line of lines) {
        const prod = line.expand?.product_id;
        let accountId;
        if (prod) {
          accountId = prod.type === 'BIEN'
            ? prod.inventory_account_id
            : (prod.cost_account_id || accExpFallback.id);
          if (prod.type === 'BIEN' && !accountId) {
            throw new Error(`El producto ${prod.code || ''} ${prod.name || ''} no tiene cuenta de inventario asignada.`.trim());
          }
        } else {
          if (!line.account_id) throw new Error(`Línea sin cuenta contable: "${line.description || '?'}"`);
          accountId = line.account_id;
        }

        const isIvaAsCost = (headerIvaTreatment === 'MAYOR_COSTO') || (headerIvaTreatment === 'POR_LINEA' && !!line.iva_as_cost);
        const lineSubtotal = Number(line.subtotal || 0);
        const ivaAmt = Number(line.iva_amount || 0);
        const effectiveDebit = isIvaAsCost ? (lineSubtotal + ivaAmt) : lineSubtotal;

        txLines.push(await buildTxLine({
          accountId,
          thirdPartyId: inv.supplier_id,
          debit: effectiveDebit,
          credit: 0,
          description: line.description || inv.expand?.supplier_id?.name || '',
          crossDocRef: '',
          crossDocDate: null,
          dueDate: null,
          isIvaCost: isIvaAsCost && ivaAmt > 0,
          costCenterId: (line as any).cost_center_id || (inv as any).cost_center_id || null,
        }));

        if (prod?.type === 'BIEN') {
          const unitCostForStock = (isIvaAsCost && Number(line.qty || 0) > 0)
            ? ((lineSubtotal + ivaAmt) / Number(line.qty))
            : Number(line.unit_price || 0);
          bienLines.push({ product_id: line.product_id, qty: line.qty, unit_cost: unitCostForStock, notes: line.description });
        }

        if (!isIvaAsCost && ivaAmt > 0) {
          const rateKey = String(Number(line.iva_rate || 0));
          ivaByRate[rateKey] = (ivaByRate[rateKey] || 0) + ivaAmt;
        }

        let retAmt = Number(line.ret_amount || 0);
        let retAccountCode = String(line.ret_account_code || '').trim();
        if (retAmt <= 0 && line.ret_rule_id) {
          const rule = cfgRetRules.find((r: any) => String(r.id || '') === String(line.ret_rule_id || ''));
          if (rule) {
            const baseType = String(line.ret_base_type || rule.base_type || 'SUBTOTAL').toUpperCase();
            const minBase = Number(rule.min_base || 0) || 0;
            const sub = Number(line.subtotal || 0);
            const iva = Number(line.iva_amount || 0);
            const tot = Number(line.total || (sub + iva));
            const base = baseType === 'IVA' ? iva : (baseType === 'TOTAL' ? tot : sub);
            const rate = Number(line.ret_rate || rule.rate || 0) || 0;
            if (base >= minBase && rate > 0) {
              retAmt = base * rate / 100;
              if (!retAccountCode) retAccountCode = String(rule.account_code || '').trim();
            }
          }
        }
        if (retAmt > 0) {
          if (!retAccountCode) {
            throw new Error(`La línea "${line.description || '?'}" tiene retención sin cuenta contable configurada.`);
          }
          retByAccount[retAccountCode] = (retByAccount[retAccountCode] || 0) + retAmt;
        }
      }

      // ── Retenciones de encabezado (modo global) ───────────────────────────
      {
        const aggSub = lines.reduce((s: number, l: any) => s + Number(l.subtotal || 0), 0);
        const aggIva = lines.reduce((s: number, l: any) => s + Number(l.iva_amount || 0), 0);
        const aggTotal = aggSub + aggIva;
        const hdrRules = [
          { id: String(inv.ret_rule_renta_id || '').trim(), kind: 'renta' },
          { id: String(inv.ret_rule_ica_id || '').trim(), kind: 'ica' },
          { id: String(inv.ret_rule_iva_id || '').trim(), kind: 'iva' },
        ];
        for (const { id, kind } of hdrRules) {
          if (!id) continue;
          const rule = cfgRetRules.find((r: any) => String(r.id || '') === id);
          if (!rule) continue;
          const minBase = Number(rule.min_base || 0) || 0;
          let base;
          if (kind === 'iva') {
            base = aggIva;
          } else {
            const baseType = String(rule.base_type || 'SUBTOTAL').toUpperCase();
            base = baseType === 'IVA' ? aggIva : (baseType === 'TOTAL' ? aggTotal : aggSub);
          }
          if (base <= 0 || base < minBase) continue;
          const rate = Number(rule.rate || 0) || 0;
          if (rate <= 0) continue;
          const amt = base * rate / 100;
          const code = String(rule.account_code || '').trim();
          if (!code) throw new Error(`La regla de retención "${rule.concept}" no tiene cuenta contable configurada.`);
          retByAccount[code] = (retByAccount[code] || 0) + amt;
        }
      }

      // IVA Descontable por tarifa
      for (const rateKey of Object.keys(ivaByRate)) {
        const amount = Number(ivaByRate[rateKey] || 0);
        if (amount <= 0) continue;
        let accCode = String(ivaByRateCfg[rateKey] || '').trim();
        if (!accCode && Number(rateKey) === 19) accCode = '24080201'; // Descontable 19%
        if (!accCode) {
          throw new Error(`No hay cuenta IVA configurada para la tarifa ${rateKey}%. Ajusta la configuración de Compras.`);
        }
        if (!ivaAccountCache[accCode]) ivaAccountCache[accCode] = await findAccByCode(accCode);
        txLines.push(await buildTxLine({
          accountId: ivaAccountCache[accCode].id,
          thirdPartyId: inv.supplier_id,
          debit: amount,
          credit: 0,
          description: `IVA ${rateKey}% compra ${inv.number}`,
          crossDocRef: '',
          crossDocDate: null,
          dueDate: null,
        }));
      }

      // Retenciones por cuenta (crédito)
      let retTotal = 0;
      for (const accCode of Object.keys(retByAccount)) {
        const amount = Number(retByAccount[accCode] || 0);
        if (amount <= 0) continue;
        retTotal += amount;
        if (!ivaAccountCache[accCode]) ivaAccountCache[accCode] = await findAccByCode(accCode);
        txLines.push(await buildTxLine({
          accountId: ivaAccountCache[accCode].id,
          thirdPartyId: inv.supplier_id,
          debit: 0,
          credit: amount,
          description: `Retenciones compra ${inv.number}`,
          crossDocRef: '',
          crossDocDate: null,
          dueDate: null,
        }));
      }

      // Contrapartida: Crédito Proveedor o Contado (Caja/Banco)
      const sumDebits = txLines.reduce((acc, ln) => acc + (ln.debit || 0), 0);
      const sumCreditsExclSupplier = txLines.reduce((acc, ln) => acc + (ln.credit || 0), 0);
      const payableCredit = Math.max(0, Math.round((sumDebits - sumCreditsExclSupplier) * 100) / 100);

      let contrapartidaAccountId = accProveedor.id;
      let contrapartidaDesc = `${effectiveCrossDoc ? `Ref: ${effectiveCrossDoc} - ` : ''}${inv.expand?.supplier_id?.name || ''}`;

      if (!isCredit) {
        if (requiresBank) {
          let bankAccId = null;
          if (inv.bank_account_id) {
            try {
              const bRec = await pb.get('bank_accounts', inv.bank_account_id);
              bankAccId = bRec.account_id || null;
            } catch (_) { }
          }
          if (!bankAccId) {
            try {
              const bAcc = await findAccByCode(codeBank);
              bankAccId = bAcc.id;
            } catch (_) {
              try {
                const bFallback = await findAccByCode('111005');
                bankAccId = bFallback.id;
              } catch (_) {
                bankAccId = accProveedor.id;
              }
            }
          }
          contrapartidaAccountId = bankAccId;
          contrapartidaDesc = `Pago banco ${docLabel} ${inv.number} - ${inv.expand?.supplier_id?.name || ''}`;
        } else {
          let cashAccId = null;
          try {
            const cAcc = await findAccByCode(codeCash);
            cashAccId = cAcc.id;
          } catch (_) {
            try {
              const cFallback = await findAccByCode('110505');
              cashAccId = cFallback.id;
            } catch (_) {
              cashAccId = accProveedor.id;
            }
          }
          contrapartidaAccountId = cashAccId;
          contrapartidaDesc = `Pago contado efectivo ${docLabel} ${inv.number} - ${inv.expand?.supplier_id?.name || ''}`;
        }
      }

      txLines.push(await buildTxLine({
        accountId: contrapartidaAccountId,
        thirdPartyId: inv.supplier_id,
        debit: 0,
        credit: payableCredit,
        description: contrapartidaDesc,
        crossDocRef: isCredit ? effectiveCrossDoc : '',
        crossDocDate: inv.date,
        dueDate: isCredit ? dueDate : inv.date,
      }));

      if (isCreditNote) {
        for (const ln of txLines) {
          const temp = ln.debit;
          ln.debit = ln.credit;
          ln.credit = temp;
        }
      }

      // ── Crear transacción contable ─────────────────────────────────────────
      let effectiveTxTypeId = String(inv.tx_type_id || '').trim();
      let effectiveTxNumber = String(inv.tx_number || '').trim();

      if (!effectiveTxTypeId) {
        const candidates: string[] = [];
        const fromTxNumber = effectiveTxNumber.split('-')[0] || '';
        const fromInvNumber = String(inv.number || '').split('-')[0] || '';
        if (fromTxNumber) candidates.push(fromTxNumber);
        if (fromInvNumber && fromInvNumber !== fromTxNumber) candidates.push(fromInvNumber);

        for (const token of candidates) {
          const safe = pb.escapeFilterValue(token);
          const found = await pb.list('transaction_types', {
            filter: `active=true && (prefix="${safe}" || code="${safe}")`,
            perPage: 1,
          });
          if (found.items.length) {
            effectiveTxTypeId = found.items[0].id;
            break;
          }
        }
      }

      if (!effectiveTxTypeId) throw new Error('La factura no tiene tipo de comprobante contable. Edítala y selecciónalo.');
      if (!effectiveTxNumber) effectiveTxNumber = 'AUTO';

      if (!inv.tx_type_id || !inv.tx_number) {
        await pb.update('purchase_invoices', invoiceId, {
          tx_type_id: effectiveTxTypeId,
          tx_number: effectiveTxNumber,
        });
      }

      const txStatus = purchaseCfg?.operational?.immediate_posting ? 'active' : 'draft';

      // Glosa contable: Prioridad al concepto digitado en líneas o notas del usuario
      const lineDescriptions = lines
        .map((l: any) => String(l.description || '').trim())
        .filter((d: string) => d.length > 0 && d !== 'Servicio / Gasto');

      const userNotes = (inv.notes && String(inv.notes).trim() !== 'Documento Soporte a No Obligado a Facturar')
        ? String(inv.notes).trim()
        : '';

      let primaryDescription = '';
      if (lineDescriptions.length === 1) {
        primaryDescription = lineDescriptions[0];
      } else if (lineDescriptions.length > 1) {
        primaryDescription = lineDescriptions.slice(0, 2).join(' / ') + (lineDescriptions.length > 2 ? ' ...' : '');
      } else if (userNotes) {
        primaryDescription = userNotes;
      }

      const fallbackDescription = `${docLabel} ${inv.number} - ${inv.expand?.supplier_id?.name || ''}`;
      const txDescription = (primaryDescription || fallbackDescription).trim();

      const tx = await this.createTransaction({
        tx_type_id: effectiveTxTypeId,
        number: effectiveTxNumber,
        date: inv.date,
        description: txDescription,
        third_party_id: inv.supplier_id,
        payment_days: isCredit ? creditDays : 0,
        cross_enabled: isCredit,
        cross_type: 'purchase_invoices',
        cross_number: isCredit ? effectiveCrossDoc : inv.number,
        idempotency_key: `idemp_pur_${inv.number || invoiceId}`,
        status: txStatus,
        branch_id: inv.branch_id || null,
      }, txLines);

      // ── Movimiento de inventario para bienes ──────────────────────────────
      let invMovId = null;
      if (bienLines.length && inv.warehouse_id) {
        const today = inv.date || new Date().toISOString().slice(0, 10);
        const movType = isCreditNote ? 'SALIDA' : 'ENTRADA';
        const movNumber = await this.getNextInventoryMovementNumber(today, movType);
        const mov = await pb.create('inventory_movements', {
          number: movNumber,
          mov_type: movType,
          date: inv.date,
          warehouse_id: inv.warehouse_id,
          third_party_id: inv.supplier_id,
          notes: `${docLabel} ${inv.number}`,
          status: 'draft',
          tx_id: tx.id,
          branch_id: inv.branch_id || null,
        });
        for (let i = 0; i < bienLines.length; i++) {
          await pb.create('inventory_movement_lines', { movement_id: mov.id, line_order: i + 1, ...bienLines[i] });
        }
        await this.applyInventoryMovement(mov.id);
        invMovId = mov.id;
      }

      // Actualizar factura de compra con estado contabilizado y campos de cruce
      const isDraftNumber = !inv.number || inv.number.startsWith('BORR-') || inv.number.startsWith('FC-BORR-') || inv.number.startsWith('TEMP-');
      await pb.update('purchase_invoices', invoiceId, {
        status: 'posted',
        ...(isDraftNumber && tx.number ? { number: tx.number } : {}),
        tx_id: tx.id,
        tx_number: tx.number,
        inv_movement_id: invMovId,
        ret_total: retTotal,
        payable_total: payableCredit,
        payment_form: paymentForm,
        payment_method: isCredit ? 'CREDITO' : (requiresBank ? 'TRANSFERENCIA' : 'EFECTIVO'),
        payment_dian_code: paymentDianCode,
        due_date: isCredit ? dueDate : inv.date,
        supplier_ref: effectiveCrossDoc,
      });
      await this.logAudit('POST', 'PurchaseInvoice', invoiceId, `Contabilizada ${tx.number || inv.number}`);
      return { inv, tx };
    };

    const p = exec();
    _inFlightPostPurchase.set(invoiceId, p);
    try {
      return await p;
    } finally {
      _inFlightPostPurchase.delete(invoiceId);
    }
  },

  async getPurchaseMutationBlocks(invoiceId) {
    const inv = await pb.get('purchase_invoices', invoiceId, { expand: 'supplier_id,warehouse_id' });
    const blocks = [];
    const details = {
      crossRefs: [],
      downstreamTx: [],
      stockShortages: [],
    };

    if (inv.tx_id) {
      const deps = await this.checkTxDependencies(inv.tx_id);
      blocks.push(...deps.blocks);

      const txLines = await this.getTxLines(inv.tx_id).catch(() => []);
      const crossRefs = new Set();
      if (String(inv.supplier_ref || '').trim()) crossRefs.add(String(inv.supplier_ref || '').trim());
      txLines.forEach((line) => {
        const ref = String(line.cross_doc_ref || '').trim();
        if (ref) crossRefs.add(ref);
      });
      details.crossRefs = [...crossRefs];

      if (inv.supplier_id && crossRefs.size) {
        for (const ref of crossRefs) {
          const rows = await pb.listAll('tx_lines', {
            filter: `third_party_id="${pb.escapeFilterValue(inv.supplier_id)}" && cross_doc_ref="${pb.escapeFilterValue(ref)}"`,
            expand: 'account_id,tx_id',
            sort: '-id',
          });
          const related = rows.filter((line) => {
            if (!line || line.tx_id === inv.tx_id) return false;
            if ((line.expand?.tx_id?.status || '') === 'voided') return false;
            return String(line.cross_doc_ref || '').trim() === ref;
          });
          if (related.length) {
            details.downstreamTx.push(...related.map(line => ({
              ref,
              txNumber: line.expand?.tx_id?.number || line.tx_id,
              txDate: line.expand?.tx_id?.date || '',
              account: line.expand?.account_id?.code || line.account_id,
              amount: Number(line.debit || 0) || Number(line.credit || 0) || 0,
            })));
          }
        }
      }

      if (details.downstreamTx.length) {
        const sample = details.downstreamTx.slice(0, 3)
          .map(item => `${item.txNumber}${item.txDate ? ` (${item.txDate})` : ''}`)
          .join(', ');
        blocks.push(`La compra ya tiene pagos o cruces posteriores sobre el documento ${details.crossRefs.join(', ')}. Transacciones detectadas: ${sample}${details.downstreamTx.length > 3 ? 'â€¦' : ''}.`);
      }
    }

    const allowNegative = await this.isNegativeStockAllowed();
    if (inv.inv_movement_id && !allowNegative) {
      const mov = await pb.get('inventory_movements', inv.inv_movement_id).catch(() => null);
      const movementWarehouseId = mov?.warehouse_id || inv.warehouse_id || '';
      const movLines = await this.getInventoryMovementLines(inv.inv_movement_id).catch(() => []);
      for (const line of movLines) {
        const stockRows = movementWarehouseId
          ? await this.getInventoryStock({ warehouseId: movementWarehouseId, productId: line.product_id }).catch(() => [])
          : [];
        const qtyOnHand = Number(stockRows[0]?.qty_on_hand || 0);
        const requiredQty = Number(line.qty || 0);
        if (qtyOnHand + 0.0001 < requiredQty) {
          details.stockShortages.push({
            product: line.expand?.product_id?.name || line.product_id,
            requiredQty,
            qtyOnHand,
          });
        }
      }
      if (details.stockShortages.length) {
        const sample = details.stockShortages
          .slice(0, 3)
          .map(item => `${item.product} (disp. ${fmtN(item.qtyOnHand)} / compra ${fmtN(item.requiredQty)})`)
          .join(', ');
        blocks.push(`La entrada de inventario ya tuvo efectos posteriores y no se puede revertir sin descuadrar stock. Productos afectados: ${sample}${details.stockShortages.length > 3 ? 'â€¦' : ''}.`);
      }
    }

    return { inv, blocks, details };
  },

  async rollbackPurchasePosting(invoiceId, actionLabel = 'anular', reason = '') {
    const inv = await pb.get('purchase_invoices', invoiceId);
    if (inv.status !== 'posted') {
      return {
        inv,
        txVoided: false,
        movementVoided: false,
      };
    }

    if (typeof isPeriodClosed === 'function') {
      const closed = await isPeriodClosed(inv.date);
      if (closed) throw new Error(`El perÃ­odo ${(inv.date || '').slice(0, 7)} estÃ¡ cerrado. No se puede ${actionLabel} la compra.`);
    }

    const mutationCheck = await this.getPurchaseMutationBlocks(invoiceId);
    if (mutationCheck.blocks.length) throw new Error(mutationCheck.blocks[0]);

    if (inv.tx_id) {
      const tx = await pb.get('transactions', inv.tx_id).catch(() => null);
      if (tx && tx.status !== 'voided') {
        await this.voidTransaction(inv.tx_id, `${actionLabel} compra ${inv.number}${reason ? ` | Motivo: ${reason}` : ''}`);
      }
    }

    if (inv.inv_movement_id) {
      const mov = await pb.get('inventory_movements', inv.inv_movement_id).catch(() => null);
      if (mov && mov.status === 'applied') {
        await this.voidInventoryMovement(inv.inv_movement_id, reason);
      } else if (mov && mov.status !== 'voided') {
        await pb.update('inventory_movements', inv.inv_movement_id, { status: 'voided' });
        await this.logAudit('VOID', 'InventoryMovement', inv.inv_movement_id, `Anulación ${mov.mov_type || 'MOV'} - ${mov.number || ''}${reason ? ` | Motivo: ${reason}` : ''}`.trim());
      }
    }

    return {
      inv,
      txVoided: !!inv.tx_id,
      movementVoided: !!inv.inv_movement_id,
    };
  },

  async reopenPurchaseInvoice(invoiceId, reason = '') {
    const safeReason = String(reason || '').trim();
    if (!safeReason) throw new Error('Debes indicar el motivo de reapertura.');
    const result = await this.rollbackPurchasePosting(invoiceId, 'reabrir', safeReason);
    const inv = result.inv;
    if (inv.status === 'voided') throw new Error('La factura estÃ¡ anulada y no se puede reabrir.');
    if (inv.status === 'draft') throw new Error('La factura ya estÃ¡ en borrador.');

    await pb.update('purchase_invoices', invoiceId, {
      status: 'draft',
      tx_id: null,
      inv_movement_id: null,
    });
    await this.logAudit('REOPEN', 'PurchaseInvoice', invoiceId, `Reabierta ${inv.number} para correcciÃ³n | Motivo: ${safeReason}`);
    return pb.get('purchase_invoices', invoiceId, { expand: 'supplier_id,warehouse_id,tx_type_id' });
  },

  /** Anula una factura de compra manteniendo trazabilidad y revirtiendo efectos si ya fue contabilizada. */
  async voidPurchaseInvoice(invoiceId, reason = '') {
    const safeReason = String(reason || '').trim();
    if (!safeReason) throw new Error('Debes indicar el motivo de anulaciÃ³n.');
    const inv = await pb.get('purchase_invoices', invoiceId);
    if (inv.status === 'voided') throw new Error('La factura ya estÃ¡ anulada.');
    if (inv.status === 'posted') {
      await this.rollbackPurchasePosting(invoiceId, 'anular', safeReason);
    }
    await pb.update('purchase_invoices', invoiceId, { status: 'voided' });
    await this.logAudit('VOID', 'PurchaseInvoice', invoiceId, `Anulada ${inv.number} | Motivo: ${safeReason}`);
  },

  // ── Documento Soporte Electrónico (DS / NDS) — Módulo Desacoplado ──

  /** Calcula el siguiente consecutivo disponible cruzando dian_resolutions y support_documents */
  async getNextSupportDocumentNumber(resolutionId: string | null = null, prefixHint = '') {
    let resolution: any = null;
    if (resolutionId) {
      resolution = await pb.get('dian_resolutions', resolutionId).catch(() => null);
    }
    const cleanHint = String(prefixHint || '').trim();
    if (!resolution && cleanHint) {
      const rList = await pb.list('dian_resolutions', {
        filter: `active=true && prefix="${pb.escapeFilterValue(cleanHint)}"`,
        perPage: 1,
      }).catch(() => ({ items: [] }));
      resolution = rList?.items?.[0] || null;
    }

    const prefix = String(resolution?.prefix || cleanHint || '').trim();
    const minFrom = Number(resolution?.number_from || 1);
    let maxUsed = Math.max(Number(resolution?.current_number || 0), minFrom - 1);

    try {
      const filter = prefix
        ? `number ~ "${pb.escapeFilterValue(prefix)}"`
        : 'number != ""';
      const docs = await pb.listAll('support_documents', { filter, fields: 'number' }).catch(() => []);
      for (const d of docs) {
        const s = String(d?.number || '').trim();
        if (!s || s.startsWith('BORR-') || s.startsWith('TEMP-')) continue;
        if (prefix && !s.toUpperCase().startsWith(prefix.toUpperCase())) continue;
        const m = s.match(/(\d+)$/);
        if (m) {
          const val = parseInt(m[1], 10);
          if (!isNaN(val) && val > maxUsed) maxUsed = val;
        }
      }
    } catch (_) { }

    const nextNum = maxUsed + 1;
    const formatted = prefix ? `${prefix}-${String(nextNum).padStart(8, '0')}` : String(nextNum).padStart(8, '0');
    return { nextNum, formatted, resolution };
  },

  /** Actualiza current_number en dian_resolutions si el número asignado es mayor */
  async advanceSupportDocumentResolution(resolutionId: string | null, docNumber: string) {
    const raw = String(docNumber || '').trim();
    if (!raw || raw === 'AUTO' || raw.startsWith('BORR-') || raw.startsWith('TEMP-')) return;
    const m = raw.match(/(\d+)$/);
    if (!m) return;
    const numInt = parseInt(m[1], 10);
    if (isNaN(numInt) || numInt <= 0) return;

    try {
      let res: any = null;
      if (resolutionId) {
        res = await pb.get('dian_resolutions', resolutionId).catch(() => null);
      }
      if (!res) {
        const prefixMatch = raw.match(/^([A-Za-z0-9]+)-/);
        if (prefixMatch) {
          const rList = await pb.list('dian_resolutions', {
            filter: `active=true && prefix="${pb.escapeFilterValue(prefixMatch[1])}"`,
            perPage: 1,
          }).catch(() => ({ items: [] }));
          res = rList?.items?.[0] || null;
        }
      }
      if (res && numInt > (Number(res.current_number) || 0)) {
        await pb.update('dian_resolutions', res.id, { current_number: numInt });
      }
    } catch (_) { }
  },

  async createSupportDocument(header: any, lines: any[]) {
    const self: any = (this && typeof this.logAudit === 'function') ? this : API;
    let docNumber = String(header?.number || '').trim();
    if (!docNumber) throw new Error('El documento soporte debe tener un número asignado.');

    // Evitar colisiones o número 'AUTO' verificando si ya existe en support_documents
    const needsAuto = (docNumber === 'AUTO');
    const dupList = !needsAuto
      ? await pb.list('support_documents', {
          filter: `number="${pb.escapeFilterValue(docNumber)}"`,
          perPage: 1,
        }).catch(() => ({ items: [] }))
      : { items: [] };
    const duplicate = dupList?.items?.[0] || null;
    if (needsAuto || duplicate) {
      const prefixHint = docNumber.includes('-') ? docNumber.split('-')[0] : '';
      const nextInfo = await self.getNextSupportDocumentNumber(header?.dian_resolution_id || null, prefixHint);
      docNumber = nextInfo.formatted;
    }

    let subtotal = 0;
    let retTot = Number(header?.ret_total || 0);
    for (const l of lines) {
      subtotal += Number(l.subtotal || l.total || 0);
    }
    const payableTotal = Math.max(0, subtotal - retTot);

    const doc = await pb.create('support_documents', {
      ...header,
      number: docNumber,
      tx_number: (header?.tx_number && header.tx_number !== 'AUTO' && !duplicate) ? header.tx_number : docNumber,
      supplier_ref: (header?.supplier_ref && header.supplier_ref !== 'AUTO' && !duplicate) ? header.supplier_ref : docNumber,
      doc_type: header.doc_type || 'DS',
      subtotal,
      total: subtotal,
      ret_total: retTot,
      payable_total: payableTotal,
      status: header.status || 'draft',
      status_dian: header.status_dian || 'borrador',
    });

    for (let i = 0; i < lines.length; i++) {
      await pb.create('support_document_lines', {
        document_id: doc.id,
        line_order: i + 1,
        ...lines[i],
      });
    }

    await self.advanceSupportDocumentResolution(header?.dian_resolution_id || null, doc.number);
    await self.logAudit('CREATE', 'SupportDocument', doc.id, `Creado borrador de Documento Soporte ${doc.number}`);
    return doc;
  },

  async updateSupportDocument(id: string, header: any, lines: any[]) {
    const self: any = (this && typeof this.logAudit === 'function') ? this : API;
    let subtotal = 0;
    let retTot = Number(header?.ret_total || 0);
    for (const l of lines) {
      subtotal += Number(l.subtotal || l.total || 0);
    }
    const payableTotal = Math.max(0, subtotal - retTot);

    await pb.update('support_documents', id, {
      ...header,
      subtotal,
      total: subtotal,
      ret_total: retTot,
      payable_total: payableTotal,
    });

    // Reemplazar líneas
    const oldLines = await pb.listAll('support_document_lines', {
      filter: `document_id="${pb.escapeFilterValue(id)}"`,
    });
    for (const ol of oldLines) {
      await pb.delete('support_document_lines', ol.id);
    }
    for (let i = 0; i < lines.length; i++) {
      await pb.create('support_document_lines', {
        document_id: id,
        line_order: i + 1,
        ...lines[i],
      });
    }

    await self.logAudit('UPDATE', 'SupportDocument', id, `Actualizado Documento Soporte ${header.number || id}`);

    // Sincronizar comprobante contable si ya existe tx_id
    try {
      const existingDoc = await pb.get('support_documents', id).catch(() => null);
      if (existingDoc && existingDoc.tx_id) {
        const userNotes = (header.notes && String(header.notes).trim() !== 'Documento Soporte a No Obligado a Facturar')
          ? String(header.notes).trim()
          : '';
        const lineDescs = lines.map((l: any) => String(l.description || '').trim()).filter(Boolean);
        let linesSummary = '';
        if (lineDescs.length === 1) {
          linesSummary = lineDescs[0];
        } else if (lineDescs.length > 1) {
          linesSummary = lineDescs.slice(0, 2).join(' / ') + (lineDescs.length > 2 ? ' ...' : '');
        }
        const docLabel = (header.doc_type === 'NDS') ? 'Nota de Ajuste (DS)' : 'Documento Soporte';
        const fallbackDesc = `${docLabel} ${header.number || existingDoc.number || 'DS'} - ${existingDoc.expand?.supplier_id?.name || ''}`;
        const newTxDesc = (userNotes || linesSummary || fallbackDesc).trim();

        await pb.update('transactions', existingDoc.tx_id, {
          description: newTxDesc,
          date: header.date || existingDoc.date,
        });

        // Actualizar línea de gasto en el asiento si hay 1 línea de detalle
        if (lines.length === 1 && lines[0].description) {
          const txLines = await pb.listAll('tx_lines', { filter: `tx_id="${pb.escapeFilterValue(existingDoc.tx_id)}"` }).catch(() => []);
          const debitLine = txLines.find((tl: any) => Number(tl.debit || 0) > 0);
          if (debitLine && debitLine.description !== lines[0].description) {
            await pb.update('tx_lines', debitLine.id, { description: lines[0].description });
          }
        }
      }
    } catch (syncErr) {
      console.warn('[DS] No se pudo sincronizar transacción contable vinculada:', syncErr);
    }

    return pb.get('support_documents', id, { expand: 'supplier_id,tx_type_id,cost_center_id' });
  },

  async getSupportDocument(id: string) {
    return pb.get('support_documents', id, { expand: 'supplier_id,tx_type_id,cost_center_id,bank_account_id' });
  },

  async getSupportDocumentLines(documentId: string) {
    const safe = pb.escapeFilterValue(documentId);
    return pb.listAll('support_document_lines', {
      filter: `document_id="${safe}"`,
      sort: 'line_order',
      expand: 'account_id,product_id',
    });
  },

  async postSupportDocument(documentId: string) {
    const self: any = (this && typeof this.getSupportDocumentLines === 'function') ? this : API;
    let doc: any = null;
    try {
      doc = await pb.get('support_documents', documentId, { expand: 'supplier_id,tx_type_id,cost_center_id' });
    } catch (_) {
      try {
        const list = await pb.listAll('support_documents', { filter: `tx_id="${pb.escapeFilterValue(documentId)}"`, expand: 'supplier_id,tx_type_id,cost_center_id' });
        if (list.length) doc = list[0];
      } catch (_) { }
    }
    if (!doc) {
      // Compatibilidad con registros legacy en purchase_invoices
      return self.postPurchaseInvoice(documentId);
    }

    if (doc.status === 'posted') {
      if (doc.tx_id) {
        const existingTx = await pb.get('transactions', doc.tx_id).catch(() => null);
        if (existingTx) return { doc, tx: existingTx };
      }
      throw new Error('El documento soporte ya fue contabilizado.');
    }
    if (doc.status === 'voided') throw new Error('El documento soporte está anulado.');

    const lines = await self.getSupportDocumentLines(doc.id);
    if (!lines.length) throw new Error('El documento soporte no tiene líneas de detalle.');

    const txTypeCode = String(doc.expand?.tx_type_id?.code || '').toUpperCase();
    const isNDS = (txTypeCode === 'NDS' || doc.doc_type === 'NDS');
    const docLabel = isNDS ? 'Nota de Ajuste (DS)' : 'Documento Soporte';

    let dsCfg: any = {};
    try {
      const rawCfg = await self.getSetting('doc_soporte_config_v1');
      dsCfg = rawCfg ? JSON.parse(rawCfg) : {};
    } catch (_) {
      dsCfg = {};
    }
    if (!dsCfg?.accounting?.accounts?.payable_code) {
      try {
        const rawFallback = await this.getSetting('purchase_config_v1');
        if (rawFallback) {
          const parsed = JSON.parse(rawFallback);
          dsCfg.accounting = {
            ...(parsed.accounting || {}),
            ...(dsCfg.accounting || {}),
            accounts: {
              ...(parsed.accounting?.accounts || {}),
              ...(dsCfg.accounting?.accounts || {}),
            },
          };
        }
      } catch (_) { }
    }

    const cfgAccounting = dsCfg?.accounting || {};
    const cfgAccounts = cfgAccounting?.accounts || {};
    const cfgRetRules = Array.isArray(cfgAccounting?.withholding_rules) ? cfgAccounting.withholding_rules : [];
    const codePayable = String(cfgAccounts.payable_code || '22050501').trim();
    const codeCash = String(cfgAccounts.cash_account_code || '11050501').trim();
    const codeBank = String(cfgAccounts.bank_account_code || '11100501').trim();
    const codeExpFallback = String(cfgAccounts.expense_fallback_code || '51350501').trim();

    const paymentForm = String(doc.payment_form || (doc.payment_method === 'CREDITO' ? '2' : '1')).trim();
    const isCredit = (paymentForm === '2') || (String(doc.payment_method || '').toUpperCase() === 'CREDITO');
    const paymentDianCode = String(doc.payment_dian_code || (isCredit ? '30' : '10')).trim();
    const requiresBank = (paymentDianCode === '42' || paymentDianCode === '47' || paymentDianCode === '48' || paymentDianCode === '49') || (String(doc.payment_method || '').toUpperCase() === 'TRANSFERENCIA');

    let dueDate = doc.due_date || doc.date || new Date().toISOString().slice(0, 10);
    let creditDays = 0;
    if (isCredit) {
      if (doc.due_date && doc.date) {
        const diffTime = Math.abs(new Date(doc.due_date).getTime() - new Date(doc.date).getTime());
        creditDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 0;
      } else {
        creditDays = Number(dsCfg?.operational?.default_due_days || 30);
      }
    }

    let effectiveCrossDoc = String(doc.supplier_ref || doc.number || 'DS').trim();

    const accountByIdCache: any = {};
    const accountByCodeCache: any = {};

    const getAccById = async (id: string) => {
      const key = String(id || '').trim();
      if (!key) throw new Error('Cuenta contable no especificada en una de las líneas.');
      if (!accountByIdCache[key]) accountByIdCache[key] = await pb.get('accounts', key);
      return accountByIdCache[key];
    };

    const findAccByCode = async (code: string) => {
      const key = String(code).trim();
      if (accountByCodeCache[key]) return accountByCodeCache[key];
      const safeCode = pb.escapeFilterValue(key);
      const res = await pb.list('accounts', { filter: `code="${safeCode}" && active=true`, perPage: 1 });
      let candidate = res.items.length ? res.items[0] : null;
      if (!candidate || String(candidate.code || '').replace(/\D/g, '').length <= 4) {
        const prefixSafe = safeCode.length > 4 ? safeCode.substring(0, 4) : safeCode;
        const resPref = await pb.list('accounts', { filter: `code ~ "${prefixSafe}" && active=true`, sort: '-code', perPage: 20 });
        const bestAux = resPref.items.find((a: any) => String(a.code || '').replace(/\D/g, '').length >= 6);
        if (bestAux) candidate = bestAux;
        else if (!candidate) throw new Error(`Cuenta contable ${key} no encontrada en el plan de cuentas.`);
      }
      accountByCodeCache[key] = candidate;
      accountByIdCache[candidate.id] = candidate;
      return candidate;
    };

    const buildTxLine = async ({
      accountId,
      thirdPartyId = null,
      debit = 0,
      credit = 0,
      description = '',
      crossDocRef = '',
      crossDocDate = null,
      dueDate = null,
      costCenterId = null,
    }: any) => {
      const acc = await getAccById(accountId);
      if (acc.active === false) throw new Error(`La cuenta contable ${acc.code} está inactiva.`);
      return {
        account_id: acc.id,
        third_party_id: thirdPartyId,
        debit: Math.round(debit * 100) / 100,
        credit: Math.round(credit * 100) / 100,
        description: description || `${docLabel} ${doc.number}`,
        cross_doc_ref: crossDocRef,
        cross_doc_date: crossDocDate,
        due_date: dueDate,
        cost_center_id: costCenterId || doc.cost_center_id || null,
      };
    };

    let accProveedor: any = null;
    let accCajaBanco: any = null;
    if (isCredit) {
      accProveedor = await findAccByCode(codePayable);
    } else if (requiresBank) {
      if (doc.bank_account_id) {
        try {
          const bankRec = await pb.get('bank_accounts', doc.bank_account_id);
          if (bankRec?.account_id) accCajaBanco = await getAccById(bankRec.account_id);
        } catch (_) { }
      }
      if (!accCajaBanco) accCajaBanco = await findAccByCode(codeBank);
    } else {
      accCajaBanco = await findAccByCode(codeCash);
    }

    const txLines: any[] = [];
    let aggSub = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const lineSub = Number(line.subtotal || line.total || 0);
      aggSub += lineSub;

      let lineAccountId = line.account_id;
      if (!lineAccountId && line.expand?.product_id?.expense_account_id) {
        lineAccountId = line.expand.product_id.expense_account_id;
      }
      if (!lineAccountId) {
        const fallbackAcc = await findAccByCode(codeExpFallback);
        lineAccountId = fallbackAcc.id;
      }

      txLines.push(await buildTxLine({
        accountId: lineAccountId,
        thirdPartyId: doc.supplier_id,
        debit: lineSub,
        credit: 0,
        description: line.description || `${docLabel} ${doc.number} línea ${i + 1}`,
        crossDocRef: effectiveCrossDoc,
        crossDocDate: doc.date,
        dueDate: isCredit ? dueDate : doc.date,
        costCenterId: doc.cost_center_id,
      }));
    }

    // Retenciones fiscales
    const retByAccount: Record<string, number> = {};
    const hdrRules = [
      { id: String(doc.ret_rule_renta_id || '').trim(), kind: 'renta' },
      { id: String(doc.ret_rule_ica_id || '').trim(), kind: 'ica' },
    ];
    for (const { id } of hdrRules) {
      if (!id) continue;
      const rule = cfgRetRules.find((r: any) => String(r.id || '') === id);
      if (!rule) continue;
      const minBase = Number(rule.min_base || 0) || 0;
      if (aggSub <= 0 || aggSub < minBase) continue;
      const rate = Number(rule.rate || 0) || 0;
      if (rate <= 0) continue;
      const amt = aggSub * rate / 100;
      const code = String(rule.account_code || '').trim();
      if (!code) throw new Error(`La regla de retención "${rule.concept}" no tiene cuenta contable configurada.`);
      retByAccount[code] = (retByAccount[code] || 0) + amt;
    }

    let retTotal = 0;
    for (const accCode of Object.keys(retByAccount)) {
      const amount = Number(retByAccount[accCode] || 0);
      if (amount <= 0) continue;
      retTotal += amount;
      const retAcc = await findAccByCode(accCode);
      txLines.push(await buildTxLine({
        accountId: retAcc.id,
        thirdPartyId: doc.supplier_id,
        debit: 0,
        credit: amount,
        description: `Retención en la fuente ${docLabel} ${doc.number}`,
        crossDocRef: '',
        crossDocDate: null,
        dueDate: null,
      }));
    }

    const sumDebits = txLines.reduce((acc, ln) => acc + (ln.debit || 0), 0);
    const sumCreditsExclSupplier = txLines.reduce((acc, ln) => acc + (ln.credit || 0), 0);
    const payableCredit = Math.max(0, Math.round((sumDebits - sumCreditsExclSupplier) * 100) / 100);

    const contrapartidaAcc = isCredit ? accProveedor : accCajaBanco;
    const contrapartidaDesc = `${effectiveCrossDoc ? `Ref: ${effectiveCrossDoc} - ` : ''}${doc.expand?.supplier_id?.name || ''}`;

    txLines.push(await buildTxLine({
      accountId: contrapartidaAcc.id,
      thirdPartyId: doc.supplier_id,
      debit: 0,
      credit: payableCredit,
      description: contrapartidaDesc,
      crossDocRef: isCredit ? effectiveCrossDoc : '',
      crossDocDate: doc.date,
      dueDate: isCredit ? dueDate : doc.date,
    }));

    if (isNDS) {
      for (const ln of txLines) {
        const temp = ln.debit;
        ln.debit = ln.credit;
        ln.credit = temp;
      }
    }

    let effectiveTxTypeId = String(doc.tx_type_id || '').trim();
    let effectiveTxNumber = String(doc.tx_number || doc.number || 'AUTO').trim();

    if (!effectiveTxTypeId) {
      const found = await pb.list('transaction_types', {
        filter: `active=true && (prefix="DS" || code="DS")`,
        perPage: 1,
      });
      if (found.items.length) effectiveTxTypeId = found.items[0].id;
    }
    if (!effectiveTxTypeId) throw new Error('El documento soporte no tiene tipo de comprobante contable asignado.');

    const userNotes = (doc.notes && String(doc.notes).trim() !== 'Documento Soporte a No Obligado a Facturar')
      ? String(doc.notes).trim()
      : '';
    const lineDescriptions = lines.map((l: any) => String(l.description || '').trim()).filter(Boolean);
    let linesSummary = '';
    if (lineDescriptions.length === 1) {
      linesSummary = lineDescriptions[0];
    } else if (lineDescriptions.length > 1) {
      linesSummary = lineDescriptions.slice(0, 2).join(' / ') + (lineDescriptions.length > 2 ? ' ...' : '');
    }
    const fallbackDesc = `${docLabel} ${doc.number} - ${doc.expand?.supplier_id?.name || ''}`;
    const effectiveTxDescription = (userNotes || linesSummary || fallbackDesc).trim();

    const tx = await self.createTransaction({
      tx_type_id: effectiveTxTypeId,
      number: effectiveTxNumber,
      date: doc.date,
      description: effectiveTxDescription,
      third_party_id: doc.supplier_id,
      payment_days: isCredit ? creditDays : 0,
      cross_enabled: isCredit,
      cross_type: 'support_documents',
      cross_number: isCredit ? effectiveCrossDoc : doc.number,
      idempotency_key: `idemp_ds_${doc.number || doc.id}`,
      status: dsCfg?.operational?.immediate_posting ? 'active' : 'draft',
      branch_id: doc.branch_id || null,
    }, txLines);

    await pb.update('support_documents', doc.id, {
      status: 'posted',
      tx_id: tx.id,
      tx_number: tx.number,
      ret_total: retTotal,
      payable_total: payableCredit,
      payment_form: paymentForm,
      payment_method: isCredit ? 'CREDITO' : (requiresBank ? 'TRANSFERENCIA' : 'EFECTIVO'),
      payment_dian_code: paymentDianCode,
      due_date: isCredit ? dueDate : doc.date,
      supplier_ref: effectiveCrossDoc,
    });

    await self.advanceSupportDocumentResolution(doc.dian_resolution_id || null, tx.number || doc.number);
    await self.logAudit('POST', 'SupportDocument', doc.id, `Contabilizado Documento Soporte ${tx.number || doc.number}`);
    return { doc, tx };
  },

  async voidSupportDocument(documentId: string, reason = '') {
    const self: any = (this && typeof this.voidTransaction === 'function') ? this : API;
    const safeReason = String(reason || '').trim();
    if (!safeReason) throw new Error('Debes indicar el motivo de anulación del documento soporte.');

    let doc: any = null;
    try {
      doc = await pb.get('support_documents', documentId);
    } catch (_) {
      return self.voidPurchaseInvoice(documentId, reason);
    }

    if (doc.status === 'voided') throw new Error('El documento soporte ya está anulado.');

    if (doc.status === 'posted' && doc.tx_id) {
      await self.voidTransaction(doc.tx_id, safeReason);
    }

    await pb.update('support_documents', doc.id, { status: 'voided' });
    await self.logAudit('VOID', 'SupportDocument', doc.id, `Anulado ${doc.number} | Motivo: ${safeReason}`);
  },

  // â”€â”€ Ventas y POS (Comercial) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

  /** Lista paginada de facturas de venta / recibos POS */
  async getInvoices(opts: any = {}) {
    let { page = 1, perPage = 50, filter = '', sort = '-date' } = opts;
    if (pb.currentUser?.role === 'vendedor') {
      const uid = pb.currentUser.id;
      const sellerFilter = `(seller_id="${uid}" || user_id="${uid}")`;
      filter = filter ? `(${filter}) && ${sellerFilter}` : sellerFilter;
    }
    return pb.list('invoices', {
      page, perPage, filter, sort,
      expand: 'customer_id,warehouse_id,tx_type_id,pos_shift_id,seller_id',
    });
  },

  /** LÃ­neas de una factura de venta con expand de producto y cuenta */
  async getInvoiceLines(invoiceId) {
    const safe = pb.escapeFilterValue(invoiceId);
    return pb.listAll('invoice_lines', {
      filter: `invoice_id="${safe}"`,
      sort: 'line_order',
      expand: 'product_id,account_id',
    });
  },

  /** Crea cabecera + líneas de factura de venta en estado borrador */
  /** Crea cabecera + líneas de factura de venta en estado borrador */
  async createInvoice(header: any, lines: any[]) {
    const dp = typeof (window as any).getDecimalPlaces === 'function' ? (window as any).getDecimalPlaces() : 2;
    const rDec = (v: number) => typeof (window as any).roundDecimals === 'function' ? (window as any).roundDecimals(v, dp) : Math.round((Number(v || 0) + Number.EPSILON) * Math.pow(10, dp)) / Math.pow(10, dp);

    let subtotal = 0, ivaTot = 0;
    const cleanedLines = [];
    for (const l of lines) {
      const lSub = rDec(l.subtotal || 0);
      const lIva = rDec(l.iva_amount || 0);
      const lQty = rDec(l.qty || 0);
      const lPrice = rDec(l.unit_price || 0);
      const lTot = rDec(l.total || (lSub + lIva));
      subtotal += lSub;
      ivaTot += lIva;
      cleanedLines.push({
        ...l,
        qty: lQty,
        unit_price: lPrice,
        subtotal: lSub,
        iva_amount: lIva,
        total: lTot,
      });
    }
    subtotal = rDec(subtotal);
    ivaTot = rDec(ivaTot);
    const discountAmt = rDec(header.discount_amount || 0);
    const freightAmt = rDec(header.freight_amount || 0);
    const retTot = rDec(header.ret_total || 0);
    const isPOS = !!header.pos_shift_id;
    const total = isPOS
      ? rDec(subtotal - discountAmt + ivaTot + freightAmt)
      : rDec(subtotal + ivaTot + freightAmt);
    const payableTotal = rDec(total - retTot);

    const cleanedHeader: any = {};
    for (const [k, v] of Object.entries(header)) {
      if (v === '' || v === undefined) {
        cleanedHeader[k] = null;
      } else {
        cleanedHeader[k] = v;
      }
    }
    delete cleanedHeader.dian_resolution_id;

    let inv;
    try {
      inv = await pb.create('invoices', {
        ...cleanedHeader,
        subtotal,
        iva_total: ivaTot,
        total,
        ret_total: retTot,
        payable_total: payableTotal,
        discount_amount: discountAmt,
        freight_amount: freightAmt,
        status: 'draft',
      });
    } catch (err: any) {
      console.error("PocketBase error al crear factura:", err);
      const responseData = err?.response?.data || {};
      const dataKeys = Object.keys(responseData);
      if (dataKeys.length > 0) {
        const details = Object.entries(responseData)
          .map(([k, d]: [string, any]) => `${k}: ${d?.message || JSON.stringify(d)}`)
          .join(', ');
        throw new Error(`Validación de factura falló: ${details}`);
      }
      if (!pb.currentUser) {
        throw new Error('Sesión de usuario no válida o expirada. Por favor recarga la página e inicia sesión nuevamente.');
      }
      throw new Error(err?.message || `No se pudo crear la factura ${header.number}. Revisa el consecutivo o la conexión.`);
    }

    for (let i = 0; i < cleanedLines.length; i++) {
      const rawLine = cleanedLines[i];
      const linePayload: any = {};
      for (const [k, v] of Object.entries(rawLine)) {
        linePayload[k] = (v === '' || v === undefined) ? null : v;
      }
      try {
        await pb.create('invoice_lines', {
          invoice_id: inv.id,
          line_order: i + 1,
          ...linePayload,
        });
      } catch (err: any) {
        console.error("PocketBase error al crear línea de factura:", err, linePayload);
        const responseData = err?.response?.data || {};
        const details = Object.entries(responseData)
          .map(([k, d]: [string, any]) => `${k}: ${d?.message || JSON.stringify(d)}`)
          .join(', ');
        throw new Error(`Error al crear la línea ${i + 1}: ${details || err.message}`);
      }
    }
    await this.logAudit('CREATE', 'Invoice', inv.id, `Factura venta ${inv.number}`);
    return inv;
  },

  /**
   * Contabiliza una factura de venta (draft â†’ posted):
   * 1. Valida existencias en tiempo real para bienes.
   * 2. Genera asiento FV/POS en transactions (debitos CxC/Caja â†” ingresos + iva).
   * 3. Registra el costo de ventas (COGS) para bienes fÃ­sicos.
   * 4. Para lÃ­neas de BIEN: crea movimiento SALIDA y lo aplica al stock.
   * 5. Actualiza la factura con tx_id, inv_movement_id, status=posted.
   */
  async postInvoice(invoiceId) {
    if (_inFlightPostInvoice.has(invoiceId)) {
      return _inFlightPostInvoice.get(invoiceId)!;
    }
    const exec = async () => {
      const inv = await pb.get('invoices', invoiceId, { expand: 'customer_id,warehouse_id,tx_type_id' });
      if (inv.status === 'posted') {
        if (inv.tx_id) {
          const existingTx = await pb.get('transactions', inv.tx_id).catch(() => null);
          if (existingTx) return { inv, tx: existingTx };
        }
        throw new Error('La factura ya fue contabilizada.');
      }
      if (inv.status === 'voided') throw new Error('La factura está anulada.');

      const dp = typeof (window as any).getDecimalPlaces === 'function' ? (window as any).getDecimalPlaces() : 2;
      const rDec = (v: any) => typeof (window as any).roundDecimals === 'function' ? (window as any).roundDecimals(v, dp) : Math.round((Number(v || 0) + Number.EPSILON) * Math.pow(10, dp)) / Math.pow(10, dp);

      const txTypeCode = String(inv.expand?.tx_type_id?.code || '').toUpperCase();
      const txTypeName = String(inv.expand?.tx_type_id?.name || '').toUpperCase();
      const isCreditNote = txTypeCode === 'NC' || txTypeName.includes('CRÉDITO') || txTypeName.includes('CREDITO');
      const docLabel = isCreditNote ? 'Nota Crédito' : (inv.pos_shift_id ? 'Venta POS' : 'Venta');

      const lines = await this.getInvoiceLines(invoiceId);
      if (!lines.length) throw new Error('La factura no tiene líneas.');

      // Cargar productos para expandir
      const products = await this.getProducts({ activeOnly: false });

      const allowNegative = await this.isNegativeStockAllowed();

      let salesConfig = { operational: { allow_negative_stock: false } };
      try {
        const rawCfg = await this.getSetting('sales_settings_v2');
        if (rawCfg) salesConfig = JSON.parse(rawCfg);
      } catch (_) { }

      const isPOS = !!inv.pos_shift_id;
      let posConfig: any = null;
      if (isPOS) {
        try {
          const rawPosCfg = await this.getSetting('pos_settings_v1');
          if (rawPosCfg) posConfig = JSON.parse(rawPosCfg);
        } catch (_) { }
      }
      const pendingDeliveryMode = !!inv.has_pending_delivery || inv.delivery_fulfillment_status === 'PENDIENTE_ENTREGA';
      const fmtN = (v: any) => Number(v || 0).toLocaleString('es-CO', { maximumFractionDigits: 4 });
      const immediatePosting = isPOS || !!salesConfig?.operational?.immediate_posting || !!salesConfig?.operational?.dian_dependent_posting;
      const isImportReservationMode = inv.delivery_fulfillment_status === 'RESERVADO_IMPORTACION' || !!inv.is_import_reservation;

      if (isImportReservationMode) {
        await this.createImportReservationForInvoice(invoiceId, { createDelivery: true, allowExisting: true });
      }

      // ── Validar stock en tiempo real y preparar COGS (Soporte Multi-Bodega) ──
      const movLinesByWh: { [whId: string]: any[] } = {};
      for (const line of lines) {
        const prod = products.find(p => p.id === line.product_id);
        if (prod && prod.type === 'BIEN') {
          if (isImportReservationMode) {
            continue;
          }
          const effectiveWhId = line.warehouse_id || inv.warehouse_id;
          if (!effectiveWhId) {
            throw new Error(`Se requiere seleccionar una bodega origen para el producto inventariable ${prod.code || ''} ${prod.name || ''}.`);
          }
          if (!movLinesByWh[effectiveWhId]) {
            movLinesByWh[effectiveWhId] = [];
          }

          if (prod.is_combo) {
            const comps = await pb.listAll('product_components', { filter: `parent_id="${pb.escapeFilterValue(prod.id)}"`, expand: 'component_id' });
            if (!comps.length) {
              throw new Error(`El combo "${prod.name}" no tiene componentes configurados.`);
            }
            for (const comp of comps) {
              const compProd = products.find(p => p.id === comp.component_id);
              const compName = compProd ? compProd.name : (comp.expand?.component_id?.name || 'Componente');
              const compCode = compProd ? compProd.code : (comp.expand?.component_id?.code || '');
              const compQty = rDec(line.qty * comp.qty);
              const stockRows = await this.getInventoryStock({ warehouseId: effectiveWhId, productId: comp.component_id }).catch(() => []);
              const qtyOnHand = Number(stockRows[0]?.qty_on_hand || 0);
              if (!allowNegative && qtyOnHand + 0.0001 < compQty) {
                throw new Error(`Existencias insuficientes para el componente "${compName}" (necesario para el combo "${prod.name}") en la bodega seleccionada. Solicitado: ${fmtN(compQty)}, Disponible: ${fmtN(qtyOnHand)}.`);
              }
              const avgCost = Number(stockRows[0]?.avg_cost || (compProd ? compProd.cost_price : 0) || 0);
              movLinesByWh[effectiveWhId].push({
                product_id: comp.component_id,
                qty: compQty,
                unit_cost: rDec(avgCost),
                notes: line.description || `Componente Combo: ${prod.name} (${docLabel} ${inv.number})`,
              });
            }
          } else {
            const stockRows = await this.getInventoryStock({ warehouseId: effectiveWhId, productId: line.product_id }).catch(() => []);
            const qtyOnHand = Number(stockRows[0]?.qty_on_hand || 0);
            const lineQty = rDec(line.qty);
            if (!isCreditNote && !allowNegative && qtyOnHand + 0.0001 < lineQty) {
              throw new Error(`Existencias insuficientes para el producto "${prod.name}" en la bodega seleccionada. Solicitado: ${fmtN(lineQty)}, Disponible: ${fmtN(qtyOnHand)}.`);
            }
            const avgCost = Number(stockRows[0]?.avg_cost || prod.cost_price || 0);
            const isLineLoss = isCreditNote && (line.is_loss === true || line.is_loss === 'true');
            if (isLineLoss) {
              console.log(`[GRAVY] Producto "${prod.name}" marcado como pérdida/gasto en Nota Crédito. Se omite movimiento de inventario.`);
            } else {
              movLinesByWh[effectiveWhId].push({
                product_id: line.product_id,
                qty: lineQty,
                unit_cost: rDec(avgCost),
                notes: line.description || `${docLabel} ${inv.number}`,
                lot_id: line.lot_id || null,
                lot_number: line.lot_number || '',
                pallet_id: line.pallet_id || null,
                pallet_code: line.pallet_code || '',
                boxes_qty: Number(line.boxes_qty || 0),
              });
            }
          }
        }
      }

      const accountByIdCache = {};
      const accountByCodeCache = {};

      const getAccById = async (id) => {
        const key = String(id || '').trim();
        if (!key) throw new Error('Cuenta contable inválida en la venta.');
        if (!accountByIdCache[key]) accountByIdCache[key] = await pb.get('accounts', key);
        return accountByIdCache[key];
      };

      const findAccByCode = async (code) => {
        const key = String(code || '').trim();
        if (!key) throw new Error('Se requiere un código de cuenta válido.');
        if (accountByCodeCache[key]) return accountByCodeCache[key];
        const safeCode = pb.escapeFilterValue(key);
        const res = await pb.list('accounts', { filter: `code="${safeCode}"`, perPage: 1 });
        if (!res.items.length) throw new Error(`Cuenta ${key} no encontrada en el plan de cuentas.`);
        accountByCodeCache[key] = res.items[0];
        accountByIdCache[res.items[0].id] = res.items[0];
        return res.items[0];
      };

      const buildTxLine = async ({ accountId, thirdPartyId = null, debit = 0, credit = 0, description = '', crossDocRef = '' }) => {
        const acc = await getAccById(accountId);
        let finalThirdPartyId = thirdPartyId;
        if (acc.requires_third_party && !finalThirdPartyId) {
          finalThirdPartyId = inv.customer_id || null;
        }
        const line: any = {
          account_id: acc.id,
          third_party_id: finalThirdPartyId,
          debit: rDec(debit),
          credit: rDec(credit),
          description,
          line_order: txLines.length + 1,
        };
        const manejaCruce = Boolean(
          acc.maneja_cruce === true ||
          acc.maneja_cruce === 1 ||
          acc.maneja_cruce === 'true' ||
          acc.maneja_cruce === '1'
        );
        if (manejaCruce && String(crossDocRef || '').trim()) {
          line.cross_doc_ref = String(crossDocRef || '').trim();
          line.cross_doc_date = inv.date || new Date().toISOString().slice(0, 10);
          line.due_date = inv.due_date || line.cross_doc_date;
        }
        return line;
      };

      const txLines = [];

      // Helper para resolver la cuenta contable según forma de pago y jerarquía (POS -> Tesorería -> Fallback)
      const resolvePaymentAccount = async (method) => {
        if (isPOS && posConfig?.accounting?.accounts) {
          const accs = posConfig.accounting.accounts;
          let code = "";
          if (method === 'EFECTIVO') code = accs.payment_accounts?.efectivo_code || accs.cash_code;
          else if (method === 'TRANSFERENCIA') code = accs.payment_accounts?.transferencia_code;
          else if (method === 'CREDITO') code = accs.payment_accounts?.credito_code;

          if (code) {
            try {
              const acc = await findAccByCode(code);
              if (acc) return acc.id;
            } catch (_) { }
          }
        }

        if (method === 'CREDITO') {
          try {
            const rawSalesCfg = await this.getSetting('sales_settings_v2');
            if (rawSalesCfg) {
              const sc = JSON.parse(rawSalesCfg);
              const code = sc?.accounting?.accounts?.receivable_code;
              if (code) {
                const acc = await findAccByCode(code);
                if (acc) return acc.id;
              }
            }
          } catch (_) { }
          const acc = await findAccByCode('130505');
          return acc.id;
        } else if (method === 'TRANSFERENCIA') {
          if (inv.bank_account_id) {
            try {
              const bankAcc = await pb.get('bank_accounts', inv.bank_account_id, { expand: 'account_id' });
              if (bankAcc && bankAcc.expand?.account_id?.id) {
                return bankAcc.expand.account_id.id;
              } else if (bankAcc && bankAcc.account_id) {
                return bankAcc.account_id;
              }
            } catch (err) {
              console.warn("Fallo al obtener cuenta bancaria desde inv.bank_account_id:", err);
            }
          }
          let bankAccId = "";
          try {
            const tesoSettings = await pb.list('treasury_settings', { perPage: 1 });
            if (tesoSettings.items.length) bankAccId = tesoSettings.items[0].default_bank_account_id;
          } catch (_) { }
          if (bankAccId) return bankAccId;
          const acc = await findAccByCode('111005');
          return acc.id;
        } else { // EFECTIVO o cualquier otro
          try {
            const rawSalesCfg = await this.getSetting('sales_settings_v2');
            if (rawSalesCfg) {
              const sc = JSON.parse(rawSalesCfg);
              const code = sc?.accounting?.accounts?.cash_code;
              if (code) {
                const acc = await findAccByCode(code);
                if (acc) return acc.id;
              }
            }
          } catch (_) { }
          let cashAccId = "";
          try {
            const tesoSettings = await pb.list('treasury_settings', { perPage: 1 });
            if (tesoSettings.items.length) cashAccId = tesoSettings.items[0].default_cash_account_id;
          } catch (_) { }
          if (cashAccId) return cashAccId;
          const acc = await findAccByCode('110505');
          return acc.id;
        }
      };

      const resolveDiscountAccount = async () => {
        // 1. POS config
        if (isPOS && posConfig?.accounting?.accounts?.discount_code) {
          try {
            const acc = await findAccByCode(posConfig.accounting.accounts.discount_code);
            if (acc) return acc.id;
          } catch (_) { }
        }
        // 2. Sales config fallback
        try {
          const rawSalesCfg = await this.getSetting('sales_settings_v2');
          if (rawSalesCfg) {
            const sc = JSON.parse(rawSalesCfg);
            const code = sc?.accounting?.accounts?.discount_code;
            if (code) {
              const acc = await findAccByCode(code);
              if (acc) return acc.id;
            }
          }
        } catch (_) { }
        // 3. Fallbacks
        const fallbacks = ['530535', '4175', '53053501', '417501'];
        for (const code of fallbacks) {
          try {
            const acc = await findAccByCode(code);
            if (acc) return acc.id;
          } catch (_) { }
        }
        throw new Error('No se pudo determinar una cuenta contable para el Descuento. Por favor configure "discount_code" en los parámetros del POS o Ventas.');
      };

      const resolveFreightAccount = async () => {
        // 1. POS config
        if (isPOS && posConfig?.accounting?.accounts?.freight_code) {
          try {
            const acc = await findAccByCode(posConfig.accounting.accounts.freight_code);
            if (acc) return acc.id;
          } catch (_) { }
        }
        // 2. Sales config fallback
        try {
          const rawSalesCfg = await this.getSetting('sales_settings_v2');
          if (rawSalesCfg) {
            const sc = JSON.parse(rawSalesCfg);
            const code = sc?.accounting?.accounts?.freight_code;
            if (code) {
              const acc = await findAccByCode(code);
              if (acc) return acc.id;
            }
          }
        } catch (_) { }
        // 3. Fallbacks
        const fallbacks = ['429550', '4145', '429595', '414595', '42959501', '41459501'];
        for (const code of fallbacks) {
          try {
            const acc = await findAccByCode(code);
            if (acc) return acc.id;
          } catch (_) { }
        }
        throw new Error('No se pudo determinar una cuenta contable para el Flete. Por favor configure "freight_code" en los parámetros del POS o Ventas.');
      };

      // ── Obtener parámetros de ventas para verificar regla de Tercero Especial ──
      let specialThirdPartyId = '';
      let specialAccountCode = '';
      try {
        const rawSalesCfg = await this.getSetting('sales_settings_v2');
        if (rawSalesCfg) {
          const sc = JSON.parse(rawSalesCfg);
          specialThirdPartyId = String(sc?.accounting?.accounts?.special_third_party_id || '').trim();
          specialAccountCode = String(sc?.accounting?.accounts?.special_account_code || '').trim();
        }
      } catch (_) { }

      const isSpecialThirdParty = Boolean(
        specialThirdPartyId &&
        specialAccountCode &&
        inv.customer_id === specialThirdPartyId
      );

      // ── Registrar débito por recaudo/CxC / Cuenta Preestablecida ──────────────
      if (isSpecialThirdParty) {
        const specialAcc = await findAccByCode(specialAccountCode);
        txLines.push(await buildTxLine({
          accountId: specialAcc.id,
          thirdPartyId: inv.customer_id,
          debit: rDec(inv.payable_total),
          credit: 0,
          description: `${docLabel} ${inv.number} (Contabilización Especial Tercero)`,
          crossDocRef: inv.number,
        }));
      } else if (inv.payment_method === 'MIXTO') {
        let split = {};
        try {
          split = typeof inv.payment_split === 'string' ? JSON.parse(inv.payment_split) : (inv.payment_split || {});
        } catch (_) { }

        for (const method of Object.keys(split)) {
          const amount = rDec(split[method] || 0);
          if (amount > 0) {
            const paymentAccId = await resolvePaymentAccount(method);
            txLines.push(await buildTxLine({
              accountId: paymentAccId,
              thirdPartyId: inv.customer_id,
              debit: amount,
              credit: 0,
              description: `${docLabel} ${inv.number} Pago mixto - ${method}`,
              crossDocRef: inv.number,
            }));
          }
        }
      } else {
        const paymentAccId = await resolvePaymentAccount(inv.payment_method);
        txLines.push(await buildTxLine({
          accountId: paymentAccId,
          thirdPartyId: inv.customer_id,
          debit: rDec(inv.payable_total),
          credit: 0,
          description: `${docLabel} ${inv.number} ${inv.payment_method}`,
          crossDocRef: inv.number,
        }));
      }

      // ── Crédito de Flete (si existe freight_amount) ────────────────────────
      const freightAmt = rDec(inv.freight_amount || 0);
      if (freightAmt > 0) {
        const freightAccId = await resolveFreightAccount();
        txLines.push(await buildTxLine({
          accountId: freightAccId,
          thirdPartyId: inv.customer_id,
          debit: 0,
          credit: freightAmt,
          description: `Flete cobrado venta ${inv.number}`,
          crossDocRef: inv.number,
        }));
      }

      // ── Construir créditos de ingresos e IVA ──────────────────────────────
      let fallbackIncomeCode = '413505';
      if (isPOS && posConfig?.accounting?.accounts?.sales_code) {
        fallbackIncomeCode = posConfig.accounting.accounts.sales_code;
      } else {
        try {
          const rawSalesCfg = await this.getSetting('sales_settings_v2');
          if (rawSalesCfg) {
            const sc = JSON.parse(rawSalesCfg);
            if (sc?.accounting?.accounts?.income_fallback_code) {
              fallbackIncomeCode = sc.accounting.accounts.income_fallback_code;
            }
          }
        } catch (_) { }
      }
      const defaultIncome = await findAccByCode(fallbackIncomeCode);

      const resolveIvaAccount = async (rate) => {
        const rateStr = String(rate || 0);
        if (isPOS && posConfig?.accounting?.accounts?.iva_by_rate?.[rateStr]) {
          try {
            const acc = await findAccByCode(posConfig.accounting.accounts.iva_by_rate[rateStr]);
            if (acc) return acc.id;
          } catch (_) { }
        }
        try {
          const rawSalesCfg = await this.getSetting('sales_settings_v2');
          if (rawSalesCfg) {
            const sc = JSON.parse(rawSalesCfg);
            const salesCode = sc?.accounting?.accounts?.iva_by_rate?.[rateStr];
            if (salesCode) {
              const acc = await findAccByCode(salesCode);
              if (acc) return acc.id;
            }
          }
        } catch (_) { }

        for (const fb of ['240805', '240801', '2408', '233501']) {
          try {
            const acc = await findAccByCode(fb);
            if (acc) return acc.id;
          } catch (_) { }
        }
        throw new Error('No se encontró cuenta contable para IVA Generado (2408).');
      };

      // ── Registro de Ingresos e IVA Consolidados ───────────────────────────
      const incomeGroups: { [accId: string]: number } = {};
      const ivaGroups: { [key: string]: { ivaAccId: string, rate: number, amount: number } } = {};
      let totalLineDiscount = 0;

      // Detectar si es Nota Crédito y si corresponde a Anulación (Concepto DIAN 2)
      const dianMatch = String(inv.notes || '').match(/\[Ajuste DIAN:\s*(\d+)\]/i);
      const dianConceptVal = String(inv.dian_concept || (dianMatch ? dianMatch[1] : '')).trim();
      const isAnnulment = isCreditNote && (
        dianConceptVal === '2' ||
        String(inv.notes || '').toUpperCase().includes('[AJUSTE DIAN: 2]') ||
        String(inv.notes || '').toLowerCase().includes('anulación') ||
        String(inv.notes || '').toLowerCase().includes('anulacion')
      );

      // Cargar líneas de factura original si existe referencia cruzada para reversión exacta
      let origInvoiceLines: any[] = [];
      if (isCreditNote && inv.cross_doc_ref) {
        try {
          const safeRef = pb.escapeFilterValue(String(inv.cross_doc_ref).trim());
          const origInvs = await pb.list('invoices', { filter: `number="${safeRef}"`, perPage: 1 });
          if (origInvs.items.length) {
            origInvoiceLines = await this.getInvoiceLines(origInvs.items[0].id).catch(() => []);
          }
        } catch (_) { }
      }

      // Resolve refund account if it's a Credit Note (and NOT concept '2' - Anulación de venta)
      let refundAccount = null;
      if (isCreditNote && !isAnnulment) {
        try {
          const rawSalesCfg = await this.getSetting('sales_settings_v2');
          if (rawSalesCfg) {
            const sc = JSON.parse(rawSalesCfg);
            const refCode = sc?.refund_policy?.refund_account_code || sc?.accounting?.accounts?.refund_code;
            if (refCode) {
              refundAccount = await findAccByCode(refCode);
            }
          }
        } catch (_) { }
        if (!refundAccount) {
          try {
            refundAccount = await findAccByCode('417505'); // fallback nacional devoluciones
          } catch (_) { }
        }
      }

      for (const line of lines) {
        const prod = products.find(p => p.id === line.product_id);
        let incomeAccId = line.account_id;
        if (isCreditNote && !isAnnulment && refundAccount) {
          // En devolución ordinaria se imputa a la cuenta de devoluciones (Clase 4175)
          incomeAccId = refundAccount.id;
        } else {
          // En anulación (o venta regular) se reversa EXACTAMENTE el código de ingreso original
          if (!incomeAccId && origInvoiceLines.length > 0) {
            const matchedOrigLine = origInvoiceLines.find((ol: any) => ol.product_id === line.product_id && ol.account_id);
            if (matchedOrigLine) {
              incomeAccId = matchedOrigLine.account_id;
            }
          }
          if (!incomeAccId && prod) {
            incomeAccId = prod.income_account_id || defaultIncome.id;
          }
          if (!incomeAccId) {
            incomeAccId = defaultIncome.id;
          }
        }

        const subtotal = rDec(line.subtotal || 0);
        const qty = rDec(line.qty || 0);
        const unitPrice = rDec(line.unit_price || 0);

        // Distinguir entre descuento comercial real y diferencias residuales de redondeo de centavos:
        // Solo reconocer descuento de línea si la línea explícitamente tiene porcentaje/valor de descuento,
        // o si la diferencia entre precio base y subtotal es significativa (>= $1.00 COP) y no mero residuo de división de IVA.
        const hasExplicitLineDiscount = Boolean(
          Number(line.discount_pct || 0) > 0 ||
          Number(line.discount_rate || 0) > 0 ||
          Number(line.discount_amount || 0) > 0
        );
        const rawDiscount = (qty * unitPrice) - subtotal;
        let lineDiscount = 0;
        if (hasExplicitLineDiscount) {
          lineDiscount = Math.max(0, rDec(rawDiscount));
        } else if (rawDiscount >= 1.0) {
          lineDiscount = rDec(rawDiscount);
        }

        if (lineDiscount > 0) {
          totalLineDiscount += lineDiscount;
        }
        const grossLineSub = rDec(subtotal + Math.max(0, lineDiscount));
        if (grossLineSub > 0) {
          incomeGroups[incomeAccId] = rDec((incomeGroups[incomeAccId] || 0) + grossLineSub);
        }

        const ivaAmount = rDec(line.iva_amount || 0);
        if (ivaAmount > 0) {
          const rate = line.iva_rate || 0;
          const ivaAccId = await resolveIvaAccount(rate);
          const groupKey = `${ivaAccId}_${rate}`;
          if (!ivaGroups[groupKey]) {
            ivaGroups[groupKey] = {
              ivaAccId,
              rate,
              amount: 0
            };
          }
          ivaGroups[groupKey].amount = rDec(ivaGroups[groupKey].amount + ivaAmount);
        }
      }

      // Unificación de Descuento (Header + Acumulado de Líneas sin duplicar)
      const headerDiscount = rDec(inv.discount_amount || 0);
      const effectiveDiscount = rDec(
        (headerDiscount >= 0.50 ? headerDiscount : 0) +
        (totalLineDiscount >= 1.0 ? totalLineDiscount : 0)
      );

      // Débito de Descuento (UNICA LÍNEA si existe descuento comercial real)
      if (effectiveDiscount >= 0.50) {
        const discountAccId = await resolveDiscountAccount();
        txLines.push(await buildTxLine({
          accountId: discountAccId,
          thirdPartyId: inv.customer_id,
          debit: effectiveDiscount,
          credit: 0,
          description: `Descuento concedido venta ${inv.number}`,
          crossDocRef: inv.number,
        }));
      }

      // 1. Agregar créditos consolidados de ingresos (o reversión en caso de NC)
      let incomeDesc = `Ingresos por ventas consolidados - ${inv.number}`;
      if (isCreditNote) {
        if (isAnnulment) {
          incomeDesc = `Reversión ingresos por anulación venta ${inv.number}${inv.cross_doc_ref ? ' (Ref: ' + inv.cross_doc_ref + ')' : ''}`;
        } else {
          incomeDesc = `Devolución en ventas - ${inv.number}${inv.cross_doc_ref ? ' (Ref: ' + inv.cross_doc_ref + ')' : ''}`;
        }
      }

      for (const incomeAccId of Object.keys(incomeGroups)) {
        const amount = rDec(incomeGroups[incomeAccId]);
        if (amount > 0) {
          txLines.push(await buildTxLine({
            accountId: incomeAccId,
            thirdPartyId: inv.customer_id,
            debit: 0,
            credit: amount,
            description: incomeDesc,
            crossDocRef: inv.number,
          }));
        }
      }

      // 2. Agregar créditos consolidados de IVA
      for (const key of Object.keys(ivaGroups)) {
        const { ivaAccId, rate, amount } = ivaGroups[key];
        const ivaAmt = rDec(amount);
        if (ivaAmt > 0) {
          txLines.push(await buildTxLine({
            accountId: ivaAccId,
            thirdPartyId: inv.customer_id,
            debit: 0,
            credit: ivaAmt,
            description: `IVA Generado ${rate}% venta ${inv.number}`,
            crossDocRef: inv.number,
          }));
        }
      }

      // ── Crédito de impuestos especiales POS (INC / Bolsas / ICUI-IBUA) ──
      let posTaxMetaParsed: any = null;
      const posTaxMatch = String(inv.notes || '').match(/\[POS_TAX_META:(.*?)\]/);
      if (posTaxMatch && posTaxMatch[1]) {
        try { posTaxMetaParsed = JSON.parse(posTaxMatch[1]); } catch (_) {}
      }
      const incTotalAmt = rDec(posTaxMetaParsed?.incTotal || lines.reduce((a: number, l: any) => a + Number(l.inc_amount || 0), 0));
      const bagTotalAmt = rDec(posTaxMetaParsed?.bagTaxTotal || lines.reduce((a: number, l: any) => a + Number(l.bag_tax_amount || 0), 0));
      const otherTaxTotalAmt = rDec(posTaxMetaParsed?.otherTaxTotal || lines.reduce((a: number, l: any) => a + Number(l.other_tax_amount || 0), 0));

      const resolveOtherTaxAccount = async (prefCode: string, fallbacks: string[]) => {
        const list = [prefCode, ...fallbacks].filter(Boolean);
        for (const c of list) {
          try {
            const acc = await findAccByCode(c);
            if (acc) return acc.id;
          } catch (_) { }
        }
        return await resolveIvaAccount(0);
      };

      if (incTotalAmt > 0) {
        const incAccId = await resolveOtherTaxAccount(posConfig?.accounting?.accounts?.inc_code || '249505', ['249505', '249501', '2495', '240805']);
        txLines.push(await buildTxLine({
          accountId: incAccId,
          thirdPartyId: inv.customer_id,
          debit: 0,
          credit: incTotalAmt,
          description: `Impoconsumo (INC) venta ${inv.number}`,
          crossDocRef: inv.number,
        }));
      }
      if (bagTotalAmt > 0) {
        const bagAccId = await resolveOtherTaxAccount(posConfig?.accounting?.accounts?.bag_tax_code || '249510', ['249510', '249505', '2495', '240805']);
        txLines.push(await buildTxLine({
          accountId: bagAccId,
          thirdPartyId: inv.customer_id,
          debit: 0,
          credit: bagTotalAmt,
          description: `Impuesto Bolsas Plásticas venta ${inv.number}`,
          crossDocRef: inv.number,
        }));
      }
      if (otherTaxTotalAmt > 0) {
        const otherAccId = await resolveOtherTaxAccount(posConfig?.accounting?.accounts?.other_tax_code || '249515', ['249515', '249505', '2495', '240805']);
        txLines.push(await buildTxLine({
          accountId: otherAccId,
          thirdPartyId: inv.customer_id,
          debit: 0,
          credit: otherTaxTotalAmt,
          description: `Otros impuestos (ICUI/IBUA) venta ${inv.number}`,
          crossDocRef: inv.number,
        }));
      }

      // ── Desglose de retenciones aplicadas (Débito - Activo) ─────────────
      if (rDec(inv.ret_total || 0) > 0) {
        const mapToSalesRetAccount = (code) => {
          const c = String(code || '').trim();
          return c || '135515';
        };

        let salesCfg = {};
        try {
          const rawCfg = await this.getSetting('sales_settings_v2');
          salesCfg = rawCfg ? JSON.parse(rawCfg) : {};
        } catch (_) { }
        const cfgRetRules = Array.isArray(salesCfg?.accounting?.withholding_rules) ? salesCfg.accounting.withholding_rules : [];

        // Fallback de reglas si es Nota Crédito y no vinieron en la cabecera
        if (isCreditNote && !inv.ret_rule_renta_id && !inv.ret_rule_ica_id && !inv.ret_rule_iva_id && inv.cross_doc_ref) {
          try {
            const safeRef = pb.escapeFilterValue(String(inv.cross_doc_ref).trim());
            const origInvs = await pb.list('invoices', { filter: `number="${safeRef}"`, perPage: 1 });
            if (origInvs.items.length) {
              const orig = origInvs.items[0];
              inv.ret_rule_renta_id = orig.ret_rule_renta_id;
              inv.ret_rule_ica_id = orig.ret_rule_ica_id;
              inv.ret_rule_iva_id = orig.ret_rule_iva_id;
              inv.ret_mode = orig.ret_mode || inv.ret_mode;
            }
          } catch (_) { }
        }

        const isLineMode = inv.ret_mode === 'line';
        if (isLineMode) {
          const retByAccount: { [code: string]: { concept: string, amount: number } } = {};
          for (const line of lines) {
            if (line.ret_rule_id) {
              const rule = cfgRetRules.find((r: any) => String(r.id || '') === String(line.ret_rule_id || ''));
              if (rule) {
                const minBase = Number(rule.min_base || 0) || 0;
                const lineSub = rDec(line.subtotal || 0);
                const lineIva = rDec(line.iva_amount || 0);
                const baseType = String(rule.base_type || 'SUBTOTAL').toUpperCase();
                const targetBase = baseType === 'IVA' ? lineIva : (baseType === 'TOTAL' ? rDec(lineSub + lineIva) : lineSub);
                // En Nota Crédito NO se exige base mínima (Art. 1.2.4.16 DUT 1625/2016)
                if (targetBase > 0 && (isCreditNote || targetBase >= minBase)) {
                  const amt = rDec(targetBase * Number(rule.rate || 0) / 100);
                  if (amt > 0) {
                    const acct = mapToSalesRetAccount(rule.account_code);
                    if (!retByAccount[acct]) retByAccount[acct] = { concept: rule.concept || 'Retención', amount: 0 };
                    retByAccount[acct].amount = rDec(retByAccount[acct].amount + amt);
                  }
                }
              }
            }
          }
          for (const acct of Object.keys(retByAccount)) {
            const item = retByAccount[acct];
            if (item.amount > 0) {
              const acc = await findAccByCode(acct);
              txLines.push(await buildTxLine({
                accountId: acc.id,
                thirdPartyId: inv.customer_id,
                debit: item.amount,
                credit: 0,
                description: isCreditNote
                  ? `Reversión retención ${item.concept} por devolución venta ${inv.number}${inv.cross_doc_ref ? ' (Ref: ' + inv.cross_doc_ref + ')' : ''}`
                  : `Retención ${item.concept} a favor`,
                crossDocRef: inv.number,
              }));
            }
          }
        } else {
          const aggSub = rDec(inv.subtotal || 0);
          const aggIva = rDec(inv.iva_total || 0);
          const aggTotal = rDec(aggSub + aggIva);

          const hdrRules = [
            { id: String(inv.ret_rule_renta_id || '').trim(), kind: 'renta' },
            { id: String(inv.ret_rule_ica_id || '').trim(), kind: 'ica' },
            { id: String(inv.ret_rule_iva_id || '').trim(), kind: 'iva' },
          ];

          for (const { id, kind } of hdrRules) {
            if (!id) continue;
            const rule = cfgRetRules.find(r => String(r.id || '') === id);
            if (!rule) continue;
            const minBase = Number(rule.min_base || 0) || 0;
            let base = kind === 'iva' ? aggIva : (String(rule.base_type).toUpperCase() === 'TOTAL' ? aggTotal : aggSub);
            // En Nota Crédito NO se evalúa base < minBase porque los valores ya fueron retenidos
            if (base <= 0 || (!isCreditNote && base < minBase)) continue;
            const amt = rDec(base * Number(rule.rate || 0) / 100);
            if (amt <= 0) continue;

            const assetCode = mapToSalesRetAccount(rule.account_code || '135515');
            const acc = await findAccByCode(assetCode);
            txLines.push(await buildTxLine({
              accountId: acc.id,
              thirdPartyId: inv.customer_id,
              debit: amt,
              credit: 0,
              description: isCreditNote
                ? `Reversión retención ${rule.concept} a favor por devolución venta ${inv.number}${inv.cross_doc_ref ? ' (Ref: ' + inv.cross_doc_ref + ')' : ''}`
                : `Retención ${rule.concept} a favor`,
              crossDocRef: inv.number,
            }));
          }
        }
      }

      // ── Registro de Costo de Ventas (COGS) / Pérdida por Devolución ────
      const defaultCogsAcc = await findAccByCode('613505');
      const defaultInvAcc = await findAccByCode('143005');

      const resolveLossAccount = async () => {
        try {
          const rawSalesCfg = await this.getSetting('sales_settings_v2');
          if (rawSalesCfg) {
            const sc = JSON.parse(rawSalesCfg);
            const code = sc?.refund_policy?.inventory_loss_account_code || sc?.accounting?.accounts?.inventory_loss_code;
            if (code) {
              const acc = await findAccByCode(code);
              if (acc) return acc.id;
            }
          }
        } catch (_) { }
        const fallbacks = ['531520', '519595', '5315', '529595', '613595'];
        for (const code of fallbacks) {
          try {
            const acc = await findAccByCode(code);
            if (acc) return acc.id;
          } catch (_) { }
        }
        return defaultCogsAcc.id;
      };

      const lossAccId = isCreditNote ? await resolveLossAccount() : defaultCogsAcc.id;
      const cogsGroups: { [key: string]: { cogsAccId: string, invAccId: string, isLoss: boolean, amount: number } } = {};

      for (const line of lines) {
        const prod = products.find(p => p.id === line.product_id);
        if (!prod || prod.type !== 'BIEN' || isImportReservationMode) continue;

        const effectiveWhId = line.warehouse_id || inv.warehouse_id;
        const stockRows = effectiveWhId ? await this.getInventoryStock({ warehouseId: effectiveWhId, productId: line.product_id }).catch(() => []) : [];
        const avgCost = Number(stockRows[0]?.avg_cost || prod.cost_price || 0);
        const lineQty = rDec(line.qty);
        const cogsAmt = rDec(lineQty * avgCost);

        if (cogsAmt > 0) {
          const cogsAccId = prod?.cost_account_id || defaultCogsAcc.id;
          const isLoss = isCreditNote && (line.is_loss === true || line.is_loss === 'true');
          let invAccId = isLoss ? lossAccId : (prod?.inventory_account_id || defaultInvAcc.id);

          if (prod?.is_consigned && !isLoss) {
            try {
              const consignAcc = await findAccByCode('238095');
              if (consignAcc) invAccId = consignAcc.id;
            } catch (_) { }
          }

          if (cogsAccId === invAccId) {
            console.log(`[GRAVY] Omitida línea de COGS ya que la cuenta de costo e inventario/gasto son idénticas: ${cogsAccId}`);
            continue;
          }

          const groupKey = `${cogsAccId}_${invAccId}`;
          if (!cogsGroups[groupKey]) {
            cogsGroups[groupKey] = {
              cogsAccId,
              invAccId,
              isLoss,
              amount: 0
            };
          }
          cogsGroups[groupKey].amount = rDec(cogsGroups[groupKey].amount + cogsAmt);
        }
      }

      for (const groupKey of Object.keys(cogsGroups)) {
        const { cogsAccId, invAccId, isLoss, amount } = cogsGroups[groupKey];
        const cogsVal = rDec(amount);
        if (cogsVal > 0) {
          txLines.push(await buildTxLine({
            accountId: cogsAccId,
            thirdPartyId: inv.customer_id,
            debit: cogsVal,
            credit: 0,
            description: `Costo de Ventas consolidado - ${inv.number}`,
            crossDocRef: inv.number,
          }));

          txLines.push(await buildTxLine({
            accountId: invAccId,
            thirdPartyId: inv.customer_id,
            debit: 0,
            credit: cogsVal,
            description: isLoss ? `Gasto por pérdida/deterioro inventario - ${inv.number}` : `Baja Inventario COGS consolidada - ${inv.number}`,
            crossDocRef: inv.number,
          }));
        }
      }

      // Invertir naturaleza contable si es Nota Crédito
      if (isCreditNote) {
        for (const ln of txLines) {
          const temp = ln.debit;
          ln.debit = ln.credit;
          ln.credit = temp;
        }
      }

      // ── Auditoría y Cuadre Exacto a Nivel Decimal (Débitos == Créditos) ─────
      let sumDebits = 0;
      let sumCredits = 0;
      for (const ln of txLines) {
        ln.debit = rDec(ln.debit);
        ln.credit = rDec(ln.credit);
        sumDebits += ln.debit;
        sumCredits += ln.credit;
      }
      sumDebits = rDec(sumDebits);
      sumCredits = rDec(sumCredits);
      const diff = rDec(sumDebits - sumCredits);

      if (Math.abs(diff) > 0 && Math.abs(diff) <= Math.pow(10, -dp + 2)) {
        if (diff > 0) {
          // Débitos > Créditos: ajustar sobre la primera línea de crédito relevante (ingresos)
          let primaryCreditLine = txLines.find(l => l.credit > 0);
          if (primaryCreditLine) {
            primaryCreditLine.credit = rDec(primaryCreditLine.credit + diff);
          }
        } else {
          // Créditos > Débitos: ajustar sobre la primera línea de débito relevante (CxC / cobro)
          let primaryDebitLine = txLines.find(l => l.debit > 0);
          if (primaryDebitLine) {
            primaryDebitLine.debit = rDec(primaryDebitLine.debit + Math.abs(diff));
          }
        }
      }

      // ── Crear Transacción Contable ──────────────────────────────────
      let effectiveTxTypeId = String(inv.tx_type_id || '').trim();
      if (!effectiveTxTypeId) {
        const code = (inv.pos_shift_id && !inv.is_electronic) ? 'POS' : 'FV';

        // Intentar buscar por el prefijo del número de factura para asociarla a la serie contable correspondiente
        const invNum = String(inv.number || "").trim();
        const prefixCandidate = invNum.includes("-") ? invNum.split("-")[0].toUpperCase() : "";

        let found = null;
        if (prefixCandidate) {
          try {
            const safePrefix = pb.escapeFilterValue(prefixCandidate);
            found = await pb.list('transaction_types', {
              filter: `active=true && code="${code}" && prefix="${safePrefix}"`,
              perPage: 1,
            });
          } catch (_) { }
        }

        // Fallback si no se encontró serie específica con ese prefijo
        if (!found || !found.items.length) {
          found = await pb.list('transaction_types', {
            filter: `active=true && code="${code}"`,
            perPage: 1,
          });
        }

        if (found && found.items.length) {
          effectiveTxTypeId = found.items[0].id;
        }
      }
      if (!effectiveTxTypeId) throw new Error('No se encontró el tipo de transacción contable (FV/POS) en el sistema.');

      const txNumber = String(inv.tx_number || inv.number || 'AUTO').trim();

      let txCreated = null;
      const createdMovements: any[] = [];
      const createdMovIds: string[] = [];
      try {
        // Buscar si ya existe una transacción vinculada o en borrador con este número
        let existingTx = null;
        if (inv.tx_id) {
          try {
            existingTx = await pb.get('transactions', inv.tx_id);
          } catch (_) { }
        }
        if (!existingTx && txNumber && txNumber !== 'AUTO') {
          try {
            const safeNum = pb.escapeFilterValue(txNumber);
            const existingList = await pb.list('transactions', { filter: `number="${safeNum}"`, perPage: 1 });
            if (existingList.items.length) {
              existingTx = existingList.items[0];
            }
          } catch (_) { }
        }

        const txPayload: any = {
          tx_type_id: effectiveTxTypeId,
          number: txNumber,
          date: inv.date,
          description: `${docLabel} ${inv.number} - ${inv.expand?.customer_id?.name || ''}`,
          third_party_id: inv.customer_id,
          payment_days: 0,
          cross_enabled: true,
          cross_type: 'invoices',
          cross_number: inv.number,
          cross_amount: inv.payable_total,
          cross_purpose: 'Causar',
          status: immediatePosting ? 'active' : 'draft',
          branch_id: inv.branch_id || null,
        };

        if (existingTx) {
          txPayload.id = existingTx.id;
          txPayload.status = immediatePosting ? 'active' : 'draft';
          await this.updateTransaction(existingTx.id, txPayload, txLines);
          txCreated = await pb.get('transactions', existingTx.id);
        } else {
          txCreated = await this.createTransaction(txPayload, txLines);
        }

        // ── Movimientos de Inventario (Soporte Multi-Bodega) ──────────────────
        let invMovId = inv.inv_movement_id || null;

        if (invMovId) {
          const existingMov = await pb.get('inventory_movements', invMovId).catch(() => null);
          if (existingMov && existingMov.status === 'applied') {
            console.log(`[GRAVY] Reutilizando movimiento de inventario previamente aplicado (${invMovId}) para la factura ${inv.number}`);
            createdMovIds.push(invMovId);
          } else {
            invMovId = null;
          }
        }

        if (!invMovId && Object.keys(movLinesByWh).length > 0) {
          const today = inv.date || new Date().toISOString().slice(0, 10);
          const movType = isCreditNote ? 'ENTRADA' : 'SALIDA';

          for (const whId of Object.keys(movLinesByWh)) {
            const whLines = movLinesByWh[whId];
            if (!whLines || !whLines.length) continue;

            const movNumber = await this.getNextInventoryMovementNumber(today, movType);
            const movCreated = await pb.create('inventory_movements', {
              number: movNumber,
              mov_type: movType,
              date: inv.date,
              warehouse_id: whId,
              third_party_id: inv.customer_id,
              notes: `${docLabel} ${inv.number}`,
              status: 'draft',
              tx_id: txCreated.id,
              branch_id: inv.branch_id || null,
            });

            for (let i = 0; i < whLines.length; i++) {
              await pb.create('inventory_movement_lines', { movement_id: movCreated.id, line_order: i + 1, ...whLines[i] });
            }
            await this.applyInventoryMovement(movCreated.id);
            createdMovements.push(movCreated);
            createdMovIds.push(movCreated.id);
          }
          invMovId = createdMovIds[0] || null;
        }

        // ── Actualizar Factura Comercial ─────────────────────────────────
        const updatePayload: any = {
          status: 'posted',
          tx_id: txCreated.id,
          inv_movement_id: invMovId,
          tx_type_id: effectiveTxTypeId,
          tx_number: txNumber,
        };
        if (createdMovIds.length > 0) {
          updatePayload.inv_movement_ids = createdMovIds;
        }

        const updatedInvRec = await pb.update('invoices', invoiceId, updatePayload);

        if (updatedInvRec && updatedInvRec.number && updatedInvRec.number !== txNumber && !updatedInvRec.number.startsWith('BORR-')) {
          try {
            await pb.update('transactions', txCreated.id, { number: updatedInvRec.number });
          } catch (_) { }
        }
        if (inv.sales_order_id) {
          const soPatch: any = {
            status: 'invoiced',
            invoice_id: invoiceId
          };
          if (pendingDeliveryMode) {
            soPatch.has_pending_delivery = true;
            soPatch.fulfillment_status = 'PENDIENTE_ENTREGA';
          }
          await pb.update('sales_orders', inv.sales_order_id, soPatch);
          await this.logAudit('UPDATE_STATUS', 'SalesOrder', inv.sales_order_id, `Pedido marcado como facturado por factura ${inv.number}`);
        }
        await this.logAudit('POST', 'Invoice', invoiceId, `Contabilizada ${inv.number} → TX ${txCreated.number}`);
        return { inv, tx: txCreated };
      } catch (postErr) {
        // ROLLBACK atómico en caso de fallo intermedio
        if (createdMovements && createdMovements.length > 0) {
          for (const movCreated of createdMovements) {
            try {
              const currentMov = await pb.get('inventory_movements', movCreated.id).catch(() => null);
              if (currentMov && currentMov.status === 'applied') {
                await this.voidInventoryMovement(movCreated.id, 'Rollback por fallo de contabilización');
              }
              const mLines = await pb.listAll('inventory_movement_lines', { filter: `movement_id="${pb.escapeFilterValue(movCreated.id)}"` }).catch(() => []);
              for (const ml of mLines) {
                await pb.delete('inventory_movement_lines', ml.id).catch(() => { });
              }
              await pb.delete('inventory_movements', movCreated.id).catch(() => { });
            } catch (_) { }
          }
        }
        if (txCreated) {
          try {
            await pb.update('transactions', txCreated.id, { status: 'voided' }).catch(() => { });
          } catch (_) { }
        }
        if (pendingDeliveryMode) {
          await this.releaseReservationsByInvoice(invoiceId, 'Rollback por error de contabilizacion').catch(() => { });
        }
        throw postErr;
      }
    };

    const p = exec();
    _inFlightPostInvoice.set(invoiceId, p);
    try {
      return await p;
    } finally {
      _inFlightPostInvoice.delete(invoiceId);
    }
  },

  /** Pre-valida que la factura tenga todos los datos requeridos para ser emitida ante la DIAN antes de alterar inventario o contabilidad */
  async validateInvoiceForDianEmit(invoiceId: string) {
    const inv = await pb.get('invoices', invoiceId, { expand: 'customer_id,tx_type_id' });
    if (!inv) throw new Error('La factura especificada no existe.');
    if (inv.status === 'voided') throw new Error('La factura está anulada y no se puede emitir.');

    const lines = await this.getInvoiceLines(invoiceId);
    if (!lines || !lines.length) {
      throw new Error(`La factura ${inv.number || ''} no tiene líneas registradas.`);
    }

    const customer = inv.expand?.customer_id || (inv.customer_id ? await pb.get('third_parties', inv.customer_id).catch(() => null) : null);
    if (!customer) {
      throw new Error(`Debe asociar un cliente (tercero) a la factura ${inv.number || ''} antes de emitir a la DIAN.`);
    }
    const docNumber = String(customer.doc_number || customer.nit || '').trim();
    if (!docNumber) {
      throw new Error(`El cliente "${customer.name || 'Consumidor'}" no tiene número de documento (NIT/CC) registrado.`);
    }

    // Verificar si hay productos físicos que requieran bodega
    const products = await this.getProducts({ activeOnly: false });
    const hasPhysical = lines.some(l => {
      const p = products.find(prod => prod.id === l.product_id);
      return p && p.type === 'BIEN';
    });
    if (hasPhysical && !inv.warehouse_id) {
      throw new Error(`Selecciona una bodega origen para el despacho de los productos de la factura ${inv.number || ''}.`);
    }

    // Pre-validar resolución DIAN
    const txNumber = String(inv.tx_number || inv.number || '').trim();
    const prefixCandidate = txNumber.includes('-') ? txNumber.split('-')[0].toUpperCase() : '';
    let filterStr = 'active=true && (document_type="FV" || document_type="POS")';
    if (prefixCandidate) {
      filterStr += ` && prefix="${pb.escapeFilterValue(prefixCandidate)}"`;
    }
    const resList = await pb.list('dian_resolutions', { filter: filterStr, perPage: 1 }).catch(() => ({ items: [] }));
    if (!resList.items.length) {
      const fallbackRes = await pb.list('dian_resolutions', { filter: 'active=true && (document_type="FV" || document_type="POS")', perPage: 1 }).catch(() => ({ items: [] }));
      if (!fallbackRes.items.length) {
        throw new Error('No hay una resolución DIAN activa configurada en el sistema para Factura de Venta (FV).');
      }
    }
    return { valid: true, inv, customer, lines };
  },

  /** Revierte los efectos contables e inventario de una factura (Soporte Multi-Bodega) */
  async rollbackInvoicePosting(invoiceId, actionLabel = 'anular', reason = '') {
    const inv = await pb.get('invoices', invoiceId);
    if (inv.status !== 'posted' && !inv.tx_id && !inv.inv_movement_id && !(Array.isArray(inv.inv_movement_ids) && inv.inv_movement_ids.length)) {
      return { inv, txVoided: false, movementVoided: false };
    }

    if (typeof isPeriodClosed === 'function') {
      const closed = await isPeriodClosed(inv.date);
      if (closed) throw new Error(`El período ${(inv.date || '').slice(0, 7)} está cerrado. No se puede ${actionLabel} la venta.`);
    }

    if (inv.tx_id) {
      const tx = await pb.get('transactions', inv.tx_id).catch(() => null);
      if (tx && tx.status !== 'voided') {
        await pb.update('transactions', tx.id, { status: 'voided' }).catch(() => { });
        console.log(`[GRAVY] Anulada transacción vinculada a la factura: ${inv.number}`);
      }
    }

    // Identificar todos los movimientos de inventario asociados (soporte multi-bodega)
    const movIdsToVoid = new Set<string>();
    if (inv.inv_movement_id) movIdsToVoid.add(inv.inv_movement_id);
    if (inv.inv_movement_ids) {
      const ids = Array.isArray(inv.inv_movement_ids)
        ? inv.inv_movement_ids
        : (typeof inv.inv_movement_ids === 'string' ? JSON.parse(inv.inv_movement_ids || '[]') : []);
      ids.forEach((id: string) => id && movIdsToVoid.add(id));
    }
    if (inv.tx_id) {
      try {
        const linkedMovs = await pb.listAll('inventory_movements', { filter: `tx_id="${pb.escapeFilterValue(inv.tx_id)}"` }).catch(() => []);
        linkedMovs.forEach((m: any) => movIdsToVoid.add(m.id));
      } catch (_) { }
    }

    let movementsVoidedCount = 0;
    for (const movId of movIdsToVoid) {
      try {
        const mov = await pb.get('inventory_movements', movId).catch(() => null);
        if (mov && mov.status === 'applied') {
          await this.voidInventoryMovement(movId, reason);
          movementsVoidedCount++;
        } else if (mov && mov.status !== 'voided') {
          await pb.update('inventory_movements', movId, { status: 'voided' });
          await this.logAudit('VOID', 'InventoryMovement', movId, `Anulación ${mov.mov_type || 'MOV'} - ${mov.number || ''}${reason ? ` | Motivo: ${reason}` : ''}`.trim());
          movementsVoidedCount++;
        }
      } catch (err) {
        console.warn(`[rollbackInvoicePosting] Error al anular movimiento ${movId}:`, err);
      }
    }

    if (inv.sales_order_id) {
      await pb.update('sales_orders', inv.sales_order_id, {
        status: 'pending',
        invoice_id: null,
        has_pending_delivery: false,
        fulfillment_status: 'SIN_GESTION',
      });
      await this.logAudit('UPDATE_STATUS', 'SalesOrder', inv.sales_order_id, `Pedido devuelto a pendiente por anulación/reapertura de factura ${inv.number}`);
    }

    await this.releaseReservationsByInvoice(invoiceId, `${actionLabel} venta ${inv.number}${reason ? ` | ${reason}` : ''}`).catch(() => { });

    return {
      inv,
      txVoided: !!inv.tx_id,
      movementVoided: movementsVoidedCount > 0,
    };
  },

  /** Anula una factura de venta */
  async voidInvoice(invoiceId, reason = '') {
    const safeReason = String(reason || '').trim();
    if (!safeReason) throw new Error('Debes indicar el motivo de anulación.');
    const inv = await pb.get('invoices', invoiceId);
    if (inv.status === 'voided') throw new Error('La factura ya está anulada.');
    if (inv.status === 'posted') {
      await this.rollbackInvoicePosting(invoiceId, 'anular', safeReason);
    } else {
      await this.releaseReservationsByInvoice(invoiceId, `anular venta ${inv.number} | ${safeReason}`).catch(() => { });
    }
    await pb.update('invoices', invoiceId, { status: 'voided' });
    await this.logAudit('VOID', 'Invoice', invoiceId, `Anulada factura ${inv.number} | Motivo: ${safeReason}`);
  },

  /** Devuelve una factura de venta contabilizada a borrador (si no fue validada en DIAN ni tiene abonos) */
  async revertInvoiceToDraft(invoiceId, reason = '') {
    const safeReason = String(reason || '').trim();
    if (!safeReason) throw new Error('Debes indicar el motivo de la reversión a borrador.');
    if (safeReason.length < 8) throw new Error('El motivo debe ser más descriptivo (mínimo 8 caracteres).');

    const inv = await pb.get('invoices', invoiceId, { expand: 'customer_id,tx_type_id' });
    if (inv.status !== 'posted') {
      throw new Error('Solo se pueden devolver a borrador facturas que se encuentren en estado Contabilizada.');
    }

    if (typeof isPeriodClosed === 'function') {
      const closed = await isPeriodClosed(inv.date);
      if (closed) throw new Error(`El período ${(inv.date || '').slice(0, 7)} está cerrado. No se puede revertir la venta a borrador.`);
    }

    // 1. Validar que no haya sido emitida o aceptada ante la DIAN
    if (inv.tx_id) {
      try {
        const einv = await pb.list('einvoice_docs', {
          filter: `tx_id="${pb.escapeFilterValue(inv.tx_id)}" && (status="enviada" || status="aceptada")`,
          perPage: 1
        });
        if (einv && einv.items && einv.items.length > 0) {
          throw new Error(`La factura ${inv.number} ya fue transmitida o validada ante la DIAN. Por normativa fiscal colombiana no se puede devolver a borrador; debes emitir una Nota Crédito.`);
        }
      } catch (err: any) {
        if (err.message && err.message.includes('DIAN')) throw err;
      }
    }

    // 2. Validar que no registre abonos o pagos en Tesorería / Cartera
    if (inv.number) {
      try {
        const txLines = await pb.listAll('tx_lines', {
          filter: `cross_doc_ref="${pb.escapeFilterValue(inv.number)}" && (credit > 0 || debit > 0) && (tx_id.status = "posted" || tx_id.status = "active")`,
          expand: 'tx_id'
        });
        const paymentLines = (txLines || []).filter((tl: any) => tl.tx_id && tl.tx_id !== inv.tx_id && Number(tl.credit || 0) > 0);
        if (paymentLines.length > 0) {
          const totalAbonado = paymentLines.reduce((sum: number, l: any) => sum + Number(l.credit || 0), 0);
          throw new Error(`La factura ${inv.number} registra abonos o pagos en Cartera/Tesorería por $ ${totalAbonado.toLocaleString('es-CO')}. Para devolverla a borrador, primero debes anular los recibos de caja asociados.`);
        }
      } catch (err: any) {
        if (err.message && (err.message.includes('abonos') || err.message.includes('recibos de caja'))) throw err;
      }
    }

    // 3. Revertir transacción contable, inventario en Kardex y pedidos asociados
    await this.rollbackInvoicePosting(invoiceId, 'revertir a borrador', safeReason);

    // 4. Actualizar factura a borrador conservando su consecutivo intacto
    await pb.update('invoices', invoiceId, {
      status: 'draft',
      tx_id: '',
      tx_number: '',
      inv_movement_id: '',
      inv_movement_ids: [],
    });

    // 5. Registrar evento en historial de auditoría
    await this.logAudit('UPDATE_STATUS', 'Invoice', invoiceId, `Factura ${inv.number} revertida a BORRADOR. Motivo: ${safeReason}`);
    return { success: true, inv };
  },

  /** Cambia el método de pago de una factura contabilizada y actualiza el asiento contable */
  async changeInvoicePaymentMethod(invoiceId, newMethod, newSplit = null, reason = '', bankAccountId = null) {
    const safeReason = String(reason || '').trim();
    if (!safeReason) throw new Error('Debes indicar el motivo del cambio de forma de pago.');
    if (safeReason.length < 8) throw new Error('El motivo debe ser mÃ¡s descriptivo (mÃ­nimo 8 caracteres).');

    const inv = await pb.get('invoices', invoiceId, { expand: 'customer_id,tx_type_id' });
    if (inv.status !== 'posted') {
      throw new Error('Solo se puede cambiar la forma de pago en facturas contabilizadas.');
    }

    if (typeof isPeriodClosed === 'function') {
      const closed = await isPeriodClosed(inv.date);
      if (closed) throw new Error(`El perÃ­odo ${(inv.date || '').slice(0, 7)} estÃ¡ cerrado. No se puede modificar la forma de pago.`);
    }

    const oldMethod = inv.payment_method;
    const oldSplit = typeof inv.payment_split === 'string' ? inv.payment_split : JSON.stringify(inv.payment_split || {});

    // Preparar configuraciones de POS y ventas para resolver cuentas contables
    const isPOS = !!inv.pos_shift_id;
    let posConfig = { operational: { allow_negative_stock: false } };
    try {
      const rawCfg = await this.getSetting('pos_settings_v1');
      if (rawCfg) posConfig = JSON.parse(rawCfg);
    } catch (_) { }

    const findAccByCode = async (code) => {
      const key = String(code || '').trim();
      if (!key) throw new Error('Se requiere un cÃ³digo de cuenta vÃ¡lido.');
      const safeCode = pb.escapeFilterValue(key);
      const res = await pb.list('accounts', { filter: `code="${safeCode}"`, perPage: 1 });
      if (!res.items.length) throw new Error(`Cuenta ${key} no encontrada en el plan de cuentas.`);
      return res.items[0];
    };

    const resolvePaymentAccount = async (method) => {
      if (isPOS && posConfig?.accounting?.accounts) {
        const accs = posConfig.accounting.accounts;
        let code = "";
        if (method === 'EFECTIVO') code = accs.payment_accounts?.efectivo_code || accs.cash_code;
        else if (method === 'TRANSFERENCIA') code = accs.payment_accounts?.transferencia_code;
        else if (method === 'CREDITO') code = accs.payment_accounts?.credito_code;

        if (code) {
          try {
            const acc = await findAccByCode(code);
            if (acc) return acc.id;
          } catch (_) { }
        }
      }

      if (method === 'CREDITO') {
        try {
          const rawSalesCfg = await this.getSetting('sales_settings_v2');
          if (rawSalesCfg) {
            const sc = JSON.parse(rawSalesCfg);
            const code = sc?.accounting?.accounts?.receivable_code;
            if (code) {
              const acc = await findAccByCode(code);
              if (acc) return acc.id;
            }
          }
        } catch (_) { }
        const acc = await findAccByCode('130505');
        return acc.id;
      } else if (method === 'TRANSFERENCIA') {
        const actualBankAccountId = bankAccountId || inv.bank_account_id;
        if (actualBankAccountId) {
          try {
            const bankAcc = await pb.get('bank_accounts', actualBankAccountId, { expand: 'account_id' });
            if (bankAcc && bankAcc.expand?.account_id?.id) {
              return bankAcc.expand.account_id.id;
            } else if (bankAcc && bankAcc.account_id) {
              return bankAcc.account_id;
            }
          } catch (err) {
            console.warn("Fallo al obtener cuenta bancaria en changeInvoicePaymentMethod:", err);
          }
        }
        let bankAccId = "";
        try {
          const tesoSettings = await pb.list('treasury_settings', { perPage: 1 });
          if (tesoSettings.items.length) bankAccId = tesoSettings.items[0].default_bank_account_id;
        } catch (_) { }
        if (bankAccId) return bankAccId;
        const acc = await findAccByCode('111005');
        return acc.id;
      } else { // EFECTIVO o cualquier otro
        try {
          const rawSalesCfg = await this.getSetting('sales_settings_v2');
          if (rawSalesCfg) {
            const sc = JSON.parse(rawSalesCfg);
            const code = sc?.accounting?.accounts?.cash_code;
            if (code) {
              const acc = await findAccByCode(code);
              if (acc) return acc.id;
            }
          }
        } catch (_) { }
        let cashAccId = "";
        try {
          const tesoSettings = await pb.list('treasury_settings', { perPage: 1 });
          if (tesoSettings.items.length) cashAccId = tesoSettings.items[0].default_cash_account_id;
        } catch (_) { }
        if (cashAccId) return cashAccId;
        const acc = await findAccByCode('110505');
        return acc.id;
      }
    };

    // Actualizar la factura
    const parsedSplit = newMethod === 'MIXTO' ? (typeof newSplit === 'string' ? newSplit : JSON.stringify(newSplit)) : null;
    await pb.update('invoices', invoiceId, {
      payment_method: newMethod,
      payment_split: parsedSplit,
      bank_account_id: bankAccountId
    });

    // Si tiene transacciÃ³n contable asociada, actualizar las lÃ­neas de pago
    if (inv.tx_id) {
      const tx = await pb.get('transactions', inv.tx_id);
      const lines = await pb.listAll('tx_lines', { filter: `tx_id="${pb.escapeFilterValue(inv.tx_id)}"`, ignoreBranch: true });

      // Identificar lÃ­neas de pago existentes
      const numUpper = inv.number.toUpperCase();
      const paymentLines = lines.filter(l => {
        const d = (l.description || '').toUpperCase();
        return d.includes(numUpper) && (
          d.includes('EFECTIVO') ||
          d.includes('TRANSFERENCIA') ||
          d.includes('CREDITO') ||
          d.includes('CRÃ‰DITO') ||
          d.includes('MIXTO') ||
          d.includes('PAGO MIXTO')
        );
      });

      if (paymentLines.length > 0) {
        // Eliminar las lÃ­neas de pago viejas (tolerante a 404 por ediciÃ³n concurrente)
        for (const pl of paymentLines) {
          try {
            await pb.delete('tx_lines', pl.id);
          } catch (err: any) {
            if (err?.status !== 404 && err?.response?.code !== 404) throw err;
          }
        }

        // Determinar si es nota de crÃ©dito
        const txTypeCode = String(inv.expand?.tx_type_id?.code || '').toUpperCase();
        const txTypeName = String(inv.expand?.tx_type_id?.name || '').toUpperCase();
        const isCreditNote = txTypeCode === 'NC' || txTypeName.includes('CRÃ‰DITO') || txTypeName.includes('CREDITO');
        const docLabel = isCreditNote ? 'Nota CrÃ©dito' : (isPOS ? 'Venta POS' : 'Venta');

        // Determinar un line_order base
        let maxOrder = lines.reduce((max, l) => l.line_order > max ? l.line_order : max, 0);
        let nextLineOrder = maxOrder + 1;

        // Crear las nuevas lÃ­neas de pago
        if (newMethod === 'MIXTO') {
          const splitObj = typeof newSplit === 'string' ? JSON.parse(newSplit) : (newSplit || {});
          for (const method of Object.keys(splitObj)) {
            const amount = Number(splitObj[method] || 0);
            if (amount > 0) {
              const paymentAccId = await resolvePaymentAccount(method);
              const acc = await pb.get('accounts', paymentAccId);
              const line = {
                tx_id: inv.tx_id,
                account_id: paymentAccId,
                third_party_id: inv.customer_id,
                debit: isCreditNote ? 0 : amount,
                credit: isCreditNote ? amount : 0,
                description: `${docLabel} ${inv.number} Pago mixto - ${method}`,
                line_order: nextLineOrder++,
              };
              const isCruceLine = Boolean(acc.maneja_cruce === true || acc.maneja_cruce === 1 || acc.maneja_cruce === 'true' || acc.maneja_cruce === '1');
              if (isCruceLine) {
                line.cross_doc_ref = inv.number;
              }
              await pb.create('tx_lines', line);
            }
          }
        } else {
          const paymentAccId = await resolvePaymentAccount(newMethod);
          const acc = await pb.get('accounts', paymentAccId);
          const line = {
            tx_id: inv.tx_id,
            account_id: paymentAccId,
            third_party_id: inv.customer_id,
            debit: isCreditNote ? 0 : inv.payable_total,
            credit: isCreditNote ? inv.payable_total : 0,
            description: `${docLabel} ${inv.number} ${newMethod}`,
            line_order: nextLineOrder++,
          };
          const isCruceSingle = Boolean(acc.maneja_cruce === true || acc.maneja_cruce === 1 || acc.maneja_cruce === 'true' || acc.maneja_cruce === '1');
          if (isCruceSingle) {
            line.cross_doc_ref = inv.number;
          }
          await pb.create('tx_lines', line);
        }
      }
    }

    // Registrar en auditorÃ­a
    await this.logAudit('CHANGE_PAYMENT_METHOD', 'Invoice', invoiceId,
      `Forma de pago corregida: ${oldMethod} -> ${newMethod}. Motivo: ${safeReason}`
    );

    return { success: true };
  },

  // â”€â”€ Copropiedades (F8) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

  /** Lista todas las unidades habitacionales */
  async getPhProperties(activeOnly = true) {
    const filter = activeOnly ? 'active=true' : '';
    return pb.listAll('ph_properties', {
      filter,
      sort: 'code',
      expand: 'owner_id,occupant_id',
    });
  },

  /** Zonas comunes */
  async getPhCommonAreas(activeOnly = true) {
    const filter = activeOnly ? 'active=true' : '';
    return pb.listAll('ph_common_areas', { filter, sort: 'code' });
  },

  /** Conceptos de facturaciÃ³n PH */
  async getPhBillingConcepts(activeOnly = true) {
    const filter = activeOnly ? 'active=true' : '';
    return pb.listAll('ph_billing_concepts', {
      filter,
      sort: 'code',
      expand: 'account_id,cxc_account_id',
    });
  },

  /** Facturas PH paginadas */
  async getPhInvoices(opts = {}) {
    const { page = 1, perPage = 50, filter = '', sort = '-date' } = opts;
    return pb.list('ph_invoices', {
      page, perPage, filter, sort,
      expand: 'property_id,property_id.owner_id',
    });
  },

  /** LÃ­neas de una factura PH */
  async getPhInvoiceLines(invoiceId) {
    const safe = pb.escapeFilterValue(invoiceId);
    return pb.listAll('ph_invoice_lines', {
      filter: `invoice_id="${safe}"`,
      sort: 'line_order',
      expand: 'concept_id,concept_id.account_id',
    });
  },

  /**
   * Genera facturas en borrador para todas las unidades activas en un perÃ­odo YYYY-MM.
   * Omite unidades que ya tienen factura para ese perÃ­odo.
   */
  async generatePhInvoices(period, dueDate = '') {
    // ── 0. Intentar motor nativo backend de alto rendimiento (1 solo request atómico) ──
    try {
      const res = await fetch(`${pb.baseUrl}/api/ph/generate-period`, {
        method: 'POST',
        headers: pb.headers(),
        body: JSON.stringify({ period, dueDate }),
      });
      if (res.ok) {
        const data = await res.json();
        return Number(data?.count || 0);
      }
      if (res.status !== 404) {
        throw await pb._err(res);
      }
    } catch (backendErr: any) {
      if (backendErr && backendErr.status !== undefined && backendErr.status !== 404) {
        throw backendErr;
      }
      console.warn('[generatePhInvoices] Endpoint nativo no disponible, usando fallback cliente:', backendErr?.message || backendErr);
    }

    const safePeriod = pb.escapeFilterValue(period);
    const [properties, concepts, rawCfg, rawFooterNote] = await Promise.all([
      this.getPhProperties(true),
      this.getPhBillingConcepts(true),
      this.getSetting('ph_config_v1'),
      this.getSetting('ph_invoice_footer_note').catch(() => ''),
    ]);
    if (!properties.length) throw new Error('No hay unidades activas registradas.');
    if (!concepts.length) throw new Error('No hay conceptos de facturación activos.');

    let phCfg = {};
    try { phCfg = rawCfg ? JSON.parse(rawCfg) : {}; } catch (_) { phCfg = {}; }
    const lateFeeRate = Number(phCfg?.late_fee_rate || 0);
    const incomeCode = String(phCfg?.income_code || '413505').trim();
    const lateFeeIncomeCode = String(phCfg?.late_fee_income_code || incomeCode).trim();
    let moraConcept = (concepts || []).find(c => String(c?.code || '').trim().toUpperCase() === 'MORA');
    if (!moraConcept) {
      try {
        const existingMora = await pb.listAll('ph_billing_concepts', { filter: 'code="MORA"' });
        if (existingMora.length > 0) {
          moraConcept = existingMora[0];
          if (!moraConcept.active) {
            await pb.update('ph_billing_concepts', moraConcept.id, { active: true }).catch(() => { });
          }
        } else {
          try {
            moraConcept = await pb.create('ph_billing_concepts', {
              code: 'MORA',
              name: 'INTERESES DE MORA',
              description: 'Intereses de mora por pagos de administración vencidos',
              amount: 0,
              is_variable: true,
              applies_coef: false,
              active: true,
            });
          } catch (errCreate0) {
            console.warn('[generatePhInvoices] Reintentando asegurar MORA con fallback de monto:', errCreate0);
            moraConcept = await pb.create('ph_billing_concepts', {
              code: 'MORA',
              name: 'INTERESES DE MORA',
              description: 'Intereses de mora por pagos de administración vencidos',
              amount: 0.0001,
              is_variable: true,
              applies_coef: false,
              active: true,
            });
          }
        }
      } catch (errMora) {
        console.warn('No se pudo asegurar concepto MORA:', errMora);
      }
    }
    const lateConceptIds = Array.isArray(phCfg?.late_fee_concepts)
      ? phCfg.late_fee_concepts.map(v => String(v || '')).filter(Boolean)
      : [];
    const lateConceptSet = new Set(lateConceptIds);
    const norm = (v) => String(v || '').trim().toLowerCase();
    const lateConceptNameSet = new Set(
      (concepts || [])
        .filter(c => lateConceptSet.has(String(c.id || '')))
        .map(c => norm(c.name))
        .filter(Boolean)
    );

    // Calcular número de secuencia base CF consultando facturas existentes
    const existingFilter = `period="${safePeriod}"`;
    const existing = await pb.listAll('ph_invoices', { filter: existingFilter, perPage: 200 });
    const existingPropIds = new Set(existing.map(i => i.property_id));

    const toCreate = properties.filter(p => !existingPropIds.has(p.id));
    if (!toCreate.length) throw new Error(`Todas las unidades ya tienen factura para el período ${period}.`);

    const periodCode = period.replace('-', '');
    const prefix = `CF-${periodCode}-`;
    const allInvoices = await pb.listAll('ph_invoices', { filter: `number ~ "${prefix}"`, perPage: 200 })
      .catch(() => pb.listAll('ph_invoices', { perPage: 200 }));
    let maxSeq = 0;
    const existingNumbers = new Set<string>();
    for (const inv of allInvoices) {
      if (inv.number) existingNumbers.add(inv.number);
      if (inv.number && inv.number.startsWith(prefix)) {
        const numPart = parseInt(inv.number.slice(prefix.length), 10);
        if (!isNaN(numPart) && numPart > maxSeq) {
          maxSeq = numPart;
        }
      }
    }

    // Pre-cargar en memoria todas las facturas pendientes de períodos anteriores una sola vez en lote
    const overdueByPropId = new Map<string, any[]>();
    if (lateFeeRate > 0 && lateConceptSet.size) {
      try {
        const allOverdue = await pb.listAll('ph_invoices', {
          filter: `period!="${safePeriod}" && status!="paid" && status!="voided"`,
          perPage: 500,
        });
        for (const oi of (allOverdue || [])) {
          if (!overdueByPropId.has(oi.property_id)) overdueByPropId.set(oi.property_id, []);
          overdueByPropId.get(oi.property_id)!.push(oi);
        }
      } catch (errOverdue) {
        console.warn('[generatePhInvoices] Error pre-cargando facturas pendientes:', errOverdue);
      }
    }

    const dateStr = period + '-01';
    const dueDateStr = dueDate || (period + '-10');
    let created = 0;

    for (const prop of toCreate) {
      // 1. Validación de Fecha de Entrega Material (delivery_date)
      const rawDelivery = String(prop.delivery_date || '').trim().slice(0, 10);
      let isDeliveryMonth = false;
      let billableDays = 0;
      let totalDaysInMonth = 30;
      let deliveryProportion = 1;

      if (rawDelivery && /^\d{4}-\d{2}-\d{2}$/.test(rawDelivery)) {
        const deliveryPeriod = rawDelivery.slice(0, 7);
        // Si el período a liquidar es anterior a la fecha de entrega, no se le factura al propietario
        if (period < deliveryPeriod) {
          continue;
        }
        // Si el período coincide exactamente con el mes de entrega, se causa proporcionalmente una sola vez
        if (period === deliveryPeriod) {
          isDeliveryMonth = true;
          const [dYear, dMonth, dDay] = rawDelivery.split('-').map(Number);
          totalDaysInMonth = new Date(dYear, dMonth, 0).getDate();
          // Días a cobrar desde la entrega: si dDay <= 1 mes completo, si dDay > 1 días restantes hasta fin de mes
          billableDays = dDay <= 1 ? totalDaysInMonth : Math.max(1, totalDaysInMonth - dDay);
          deliveryProportion = Math.min(1, Math.max(0.01, billableDays / totalDaysInMonth));
        }
      }

      // Fecha de corte de mora: inicio del período que se está liquidando.
      // Así la mora no depende del día real de ejecución del proceso.
      const asOfStr = `${period}-01`;
      const asOf = new Date(`${asOfStr}T00:00:00`);

      // Calcular líneas y total para esta unidad
      const lines = [];
      let total = 0;
      let order = 1;
      for (const c of concepts) {
        let amount = Number(c.amount || 0);
        const isAdmConcept = String(c.code || '').trim().toUpperCase() === 'ADM' ||
          String(c.name || '').trim().toUpperCase().includes('ADMINISTRA');

        // Si la unidad tiene cuota fija personalizada configurada en admin_fee
        if (isAdmConcept && Number(prop.admin_fee || 0) > 0) {
          amount = Number(prop.admin_fee);
        } else if (c.applies_coef && prop.coef_participacion > 0) {
          amount = amount * (prop.coef_participacion / 100);
        }

        // Si es el mes de entrega, se cobra proporcionalmente la expensa de administración
        let desc = c.name;
        if (isDeliveryMonth && (isAdmConcept || (!c.is_variable && String(c.code || '').toUpperCase() !== 'MORA'))) {
          amount = amount * deliveryProportion;
          desc = `${c.name} (Proporcional ${billableDays}/${totalDaysInMonth} días - Entrega: ${rawDelivery})`;
        }

        if (amount <= 0) continue;
        const roundedAmount = Math.round(amount);
        total += roundedAmount;
        lines.push({
          concept_id: c.id,
          description: desc,
          amount: roundedAmount,
          line_order: order++,
        });
      }

      // Interés de mora por conceptos configurados (sobre facturas vencidas no pagadas).
      if (lateFeeRate > 0 && lateConceptSet.size) {
        const overdueInvoices = overdueByPropId.get(prop.id) || [];

        if (overdueInvoices.length > 0) {
          // Consultar cartera contable real de esta unidad para no liquidar mora sobre facturas saldadas
          let unitBalMap: Record<string, any> = {};
          try {
            const balUrl = `${pb.baseUrl}/api/ph/unit-balance?propertyId=${encodeURIComponent(prop.id)}`;
            const balRes = await fetch(balUrl, { headers: pb.headers() });
            if (balRes.ok) {
              const balData = await balRes.json();
              if (Array.isArray(balData?.invoices)) {
                balData.invoices.forEach((b: any) => { unitBalMap[b.invoiceId] = b; });
              }
            }
          } catch (balErr) {
            console.warn(`[generatePhInvoices] No se pudo verificar saldo contable para propiedad ${prop.id}:`, balErr);
          }

          // Fallback directo a contabilidad (tx_lines) si el endpoint backend no devolvió datos
          if (Object.keys(unitBalMap).length === 0 && overdueInvoices.length > 0) {
            try {
              for (const oldInv of overdueInvoices) {
                const safeInvNum = pb.escapeFilterValue(oldInv.number);
                const credits = await pb.listAll('tx_lines', {
                  filter: `(cross_doc_ref="${safeInvNum}" || cross_doc_ref~"${safeInvNum}-") && credit > 0`
                }).catch(() => []);
                const totalPaid = (credits || []).reduce((s: number, c: any) => s + (Number(c.credit) || 0), 0);
                const invTotal = Number(oldInv.total || 0);
                const pendingAmount = Math.max(0, invTotal - totalPaid);
                unitBalMap[oldInv.id] = {
                  invoiceId: oldInv.id,
                  invoiceNumber: oldInv.number,
                  period: oldInv.period,
                  total: invTotal,
                  paidAmount: totalPaid,
                  pendingAmount: pendingAmount,
                  isSettled: pendingAmount < 0.01
                };
              }
            } catch (fbErr) {
              console.warn(`[generatePhInvoices] Error en fallback contable:`, fbErr);
            }
          }

          let lateAmount = 0;
          let netAccountingDebt = 999999;
          let unitAnticipoDisponible = 0;
          try {
            const ownerIdSafe = prop.owner_id ? pb.escapeFilterValue(prop.owner_id) : '';
            const [c13Lines, c28Lines] = await Promise.all([
              pb.listAll('tx_lines', {
                filter: `account_id.code ~ "13%" && tx_id.status = "active" && tx_id.date < "${asOfStr}" && (cross_doc_ref ~ "${safeProp}" || third_party_id = "${ownerIdSafe}")`
              }).catch(() => []),
              pb.listAll('tx_lines', {
                filter: `account_id.code ~ "28%" && tx_id.status = "active" && tx_id.date < "${asOfStr}" && (cross_doc_ref ~ "${safeProp}" || third_party_id = "${ownerIdSafe}")`
              }).catch(() => [])
            ]);
            const deb13 = (c13Lines || []).reduce((s: number, l: any) => s + (Number(l.debit) || 0) - (Number(l.credit) || 0), 0);
            const cred28 = (c28Lines || []).reduce((s: number, l: any) => s + (Number(l.credit) || 0) - (Number(l.debit) || 0), 0);
            netAccountingDebt = Math.max(0, deb13 - cred28);
            unitAnticipoDisponible = Math.max(0, cred28 - deb13) + Math.max(0, -deb13);
          } catch (_) { }

          // Si la deuda contable neta antes de este período es 0, no hay mora posible
          if (netAccountingDebt >= 0.01) {
            for (const oldInv of overdueInvoices) {
              if (!oldInv?.due_date) continue;
              const due = new Date(`${oldInv.due_date}T00:00:00`);
              if (Number.isNaN(due.getTime())) continue;
              if (due.getTime() >= asOf.getTime()) continue;

              // Verificar si ya fue pagada contablemente
              const balInfo = unitBalMap[oldInv.id];
              if (balInfo) {
                if (balInfo.isSettled || Number(balInfo.pendingAmount || 0) < 0.01) {
                  // Factura completamente cubierta en contabilidad: omitir del cálculo de mora
                  continue;
                }
              }

              const invTotal = Number(oldInv.total || 0);
              const pendingBalance = balInfo ? Number(balInfo.pendingAmount || 0) : invTotal;

              // Si el copropietario contaba con saldo a favor en anticipos (cuenta 28) suficiente para cubrir la factura, omitir mora
              if (unitAnticipoDisponible >= pendingBalance - 0.01) {
                unitAnticipoDisponible -= pendingBalance;
                continue;
              }

              // Factor de proporción si hubo pagos parciales: la mora se liquida ÚNICAMENTE sobre el capital insoluto
              const proportionFactor = (invTotal > 0.01 && pendingBalance < invTotal) ? (pendingBalance / invTotal) : 1;

              const safeOldInv = pb.escapeFilterValue(oldInv.id);
              const oldLines = await pb.listAll('ph_invoice_lines', {
                filter: `invoice_id="${safeOldInv}"`,
                perPage: 200,
              });

              for (const oldLn of oldLines) {
                const conceptId = String(oldLn?.concept_id || '');
                const descNorm = norm(oldLn?.description);
                const selectedById = conceptId && lateConceptSet.has(conceptId);
                const selectedByDesc = !conceptId && lateConceptNameSet.has(descNorm);
                if (!selectedById && !selectedByDesc) continue;
                const fullPrincipal = Number(oldLn.amount || 0);
                if (fullPrincipal <= 0) continue;
                // Mora sobre la porción de capital efectivamente pendiente
                const unpaidPrincipal = fullPrincipal * proportionFactor;
                if (unpaidPrincipal < 0.01) continue;
                lateAmount += unpaidPrincipal * (lateFeeRate / 100);
              }
            }
          }

          if (lateAmount > 0) {
            const roundedLate = Math.round(lateAmount);
            total += roundedLate;
            lines.push({
              concept_id: (moraConcept && moraConcept.id) ? moraConcept.id : undefined,
              description: `Interés de mora a ${asOfStr}`,
              amount: roundedLate,
              line_order: order++,
              account_code: lateFeeIncomeCode,
            });
          }
        }
      }

      if (!lines.length) continue;

      maxSeq++;
      let seq = String(maxSeq).padStart(6, '0');
      let number = `${prefix}${seq}`;
      while (existingNumbers.has(number)) {
        maxSeq++;
        seq = String(maxSeq).padStart(6, '0');
        number = `${prefix}${seq}`;
      }
      existingNumbers.add(number);

      const safeTotal = Math.max(0, Math.round(total) || 0);

      let inv;
      try {
        inv = await pb.create('ph_invoices', {
          number,
          period,
          property_id: prop.id,
          date: dateStr,
          due_date: dueDateStr,
          subtotal: safeTotal,
          total: safeTotal,
          status: 'draft',
          notes: String(phCfg?.invoice_footer_note || rawFooterNote || '').trim(),
        });
      } catch (err: any) {
        const details = err?.data?.data ? JSON.stringify(err.data.data) : (err.message || 'Error desconocido');
        console.error(`[generatePhInvoices] Error al crear factura ${number} para propiedad ${prop.name || prop.id}:`, details, err);
        throw new Error(`Error al crear la factura ${number}: ${details}`);
      }

      if (lines.length > 0) {
        await Promise.all(lines.map(ln => {
          const payload: any = { invoice_id: inv.id, ...ln };
          if (!payload.concept_id) delete payload.concept_id;
          return pb.create('ph_invoice_lines', payload);
        }));
      }
      created++;
    }

    await this.logAudit('GENERATE', 'PhInvoices', period, `Generadas ${created} facturas PH para ${period}`);
    return created;
  },

  /**
   * Cartera PH por concepto a fecha de corte.
   * Considera facturas no pagadas y no anuladas.
   */
  async getPhPortfolioByConcept(cutoffDate = '') {
    const asOf = String(cutoffDate || new Date().toISOString().slice(0, 10)).trim();
    const safeAsOf = pb.escapeFilterValue(asOf);
    const invoices = await pb.listAll('ph_invoices', {
      filter: `status!="paid" && status!="voided" && date<="${safeAsOf}"`,
      perPage: 200,
      expand: 'property_id',
    });

    const byConcept = new Map();
    for (const inv of invoices) {
      const safeInv = pb.escapeFilterValue(inv.id);
      const lines = await pb.listAll('ph_invoice_lines', {
        filter: `invoice_id="${safeInv}"`,
        perPage: 200,
        expand: 'concept_id',
      });
      const isOverdue = !!inv.due_date && String(inv.due_date) < asOf;

      for (const ln of lines) {
        const conceptId = String(ln.concept_id || 'SIN_CONCEPTO');
        const conceptName = ln.expand?.concept_id?.name || ln.description || 'Sin concepto';
        const key = `${conceptId}`;
        if (!byConcept.has(key)) {
          byConcept.set(key, {
            concept_id: conceptId === 'SIN_CONCEPTO' ? null : conceptId,
            concept_name: conceptName,
            total: 0,
            overdue: 0,
            lines: 0,
          });
        }
        const bucket = byConcept.get(key);
        const amount = Number(ln.amount || 0);
        bucket.total += amount;
        bucket.lines += 1;
        if (isOverdue) bucket.overdue += amount;
      }
    }

    return Array.from(byConcept.values())
      .sort((a, b) => String(a.concept_name || '').localeCompare(String(b.concept_name || '')));
  },

  /**
   * Contabiliza en lote la liquidación de un período PH.
   * Solo procesa facturas en draft; omite posted/paid/voided.
   */
  async postPhInvoicesByPeriod(period) {
    // ── 0. Intentar motor nativo backend de alto rendimiento (1 solo request atómico) ──
    try {
      const res = await fetch(`${pb.baseUrl}/api/ph/post-period`, {
        method: 'POST',
        headers: pb.headers(),
        body: JSON.stringify({ period }),
      });
      if (res.ok) {
        return await res.json();
      }
      if (res.status !== 404) {
        throw await pb._err(res);
      }
    } catch (backendErr: any) {
      if (backendErr && backendErr.status !== undefined && backendErr.status !== 404) {
        throw backendErr;
      }
      console.warn('[postPhInvoicesByPeriod] Endpoint nativo no disponible, usando fallback cliente:', backendErr?.message || backendErr);
    }

    const safePeriod = pb.escapeFilterValue(period);
    const invoices = await pb.listAll('ph_invoices', { filter: `period="${safePeriod}"`, perPage: 200 });
    if (!invoices.length) throw new Error(`No hay facturas para el período ${period}.`);

    let posted = 0;
    let skipped = 0;
    let failed = 0;
    const failures = [];

    for (const inv of invoices) {
      if (inv.status !== 'draft') {
        skipped++;
        continue;
      }
      try {
        await this.postPhInvoice(inv.id);
        posted++;
      } catch (err) {
        failed++;
        failures.push(`${inv.number || inv.id}: ${err?.message || 'Error'}`);
      }
    }

    await this.logAudit(
      'POST_PERIOD',
      'PhInvoices',
      period,
      `Período ${period}: contabilizadas ${posted}, omitidas ${skipped}, fallidas ${failed}`,
    );

    return { period, total: invoices.length, posted, skipped, failed, failures };
  },

  /**
   * Descontabiliza una sola factura PH (posted/paid -> draft).
   * Elimina completamente el comprobante contable asociado en el módulo de contabilidad.
   */
  async unpostPhInvoice(invoiceId) {
    const inv = await pb.get('ph_invoices', invoiceId);
    if (inv.status === 'draft') throw new Error('La factura ya está en borrador.');
    if (inv.status === 'voided') throw new Error('La factura está anulada y no se puede descontabilizar.');

    let txDeleted = false;
    let txIdToDelete = inv.tx_id;
    if (!txIdToDelete && inv.number) {
      try {
        const foundTx = await pb.getFirstListItem('transactions', `cross_type="ph_invoices" && cross_number="${pb.escapeFilterValue(inv.number)}"`);
        if (foundTx) txIdToDelete = foundTx.id;
      } catch (_) { }
    }

    if (txIdToDelete) {
      try {
        await pb.delete('transactions', txIdToDelete);
        txDeleted = true;
      } catch (delErr) {
        console.warn(`No se pudo eliminar físicamente la transacción ${txIdToDelete}, anulando...`, delErr);
        try {
          await pb.update('transactions', txIdToDelete, { status: 'voided' });
        } catch (_) { }
      }
    }

    // Buscar y revertir transacciones de cruce de anticipos vinculadas a esta factura
    try {
      if (inv.number) {
        const cruceLines = await pb.listAll('tx_lines', {
          filter: `cross_doc_ref="${pb.escapeFilterValue(inv.number)}" && tx_id != "${txIdToDelete || 'none'}"`
        }).catch(() => []);
        const cruceTxIds = Array.from(new Set(cruceLines.map((l: any) => l.tx_id).filter(Boolean)));
        for (const ctxId of cruceTxIds) {
          try {
            await pb.delete('transactions', ctxId as string);
          } catch (_) {
            try { await pb.update('transactions', ctxId as string, { status: 'voided' }); } catch (_2) { }
          }
        }
      }
    } catch (errCruceDel) {
      console.warn(`[unpostPhInvoice] Aviso limpiando cruces de anticipos de factura ${inv.number}:`, errCruceDel);
    }

    await pb.update('ph_invoices', invoiceId, { status: 'draft', tx_id: null });
    await this.logAudit('UNPOST', 'PhInvoice', invoiceId, `Descontabilizada ${inv.number || invoiceId} | TX eliminada: ${txDeleted}`);
    return { invoiceId, txDeleted };
  },

  /**
   * Descontabiliza completamente la liquidación de un período PH.
   * - Elimina permanentemente los comprobantes contables en el módulo de contabilidad.
   * - Regresa las facturas a borrador (draft) y desvincula tx_id.
   */
  async unpostPhInvoicesByPeriod(period, force = false) {
    // ── 0. Intentar motor nativo backend de alto rendimiento ──
    try {
      const res = await fetch(`${pb.baseUrl}/api/ph/unpost-period`, {
        method: 'POST',
        headers: pb.headers(),
        body: JSON.stringify({ period, force: !!force }),
      });
      if (res.ok) {
        return await res.json();
      }
      if (res.status !== 404) {
        throw await pb._err(res);
      }
    } catch (backendErr: any) {
      if (backendErr && backendErr.status !== undefined && backendErr.status !== 404) {
        throw backendErr;
      }
      console.warn('[unpostPhInvoicesByPeriod] Endpoint nativo no disponible, usando fallback cliente:', backendErr?.message || backendErr);
    }

    const safePeriod = pb.escapeFilterValue(period);
    const invoices = await pb.listAll('ph_invoices', { filter: `period="${safePeriod}"`, perPage: 200 });
    if (!invoices.length) throw new Error(`No hay facturas para el período ${period}.`);

    const paidInvoices = invoices.filter((i: any) => i.status === 'paid');
    if (paidInvoices.length > 0 && !force) {
      const firstNum = paidInvoices[0].number || paidInvoices[0].id;
      throw new Error(`No se puede descontabilizar el período ${period} porque contiene ${paidInvoices.length} factura(s) con pagos/recaudos registrados (ej. ${firstNum}). Reversa los recibos de caja primero.`);
    }

    let reverted = 0;
    let skipped = 0;
    let txDeleted = 0;
    let txVoided = 0;
    const txIdsToDelete = new Set<string>();

    for (const inv of invoices) {
      if (inv.status === 'draft' || inv.status === 'voided' || (!force && inv.status === 'paid')) {
        skipped++;
        if (inv.tx_id && inv.status !== 'paid') txIdsToDelete.add(inv.tx_id);
        continue;
      }

      if (inv.tx_id) {
        txIdsToDelete.add(inv.tx_id);
      } else if (inv.number) {
        try {
          const foundTx = await pb.getFirstListItem('transactions', `cross_type="ph_invoices" && cross_number="${pb.escapeFilterValue(inv.number)}"`);
          if (foundTx) txIdsToDelete.add(foundTx.id);
        } catch (_) { }
      }

      await pb.update('ph_invoices', inv.id, { status: 'draft', tx_id: null });
      reverted++;
    }

    // Buscar también cualquier transacción huérfana de este período con cross_type="ph_invoices"
    try {
      const orphanTxs = await pb.listAll('transactions', {
        filter: `cross_type="ph_invoices" && date >= "${safePeriod}-01" && date <= "${safePeriod}-31"`,
        perPage: 200
      });
      for (const otx of orphanTxs) {
        txIdsToDelete.add(otx.id);
      }
    } catch (_) { }

    // Eliminar físicamente los comprobantes en el módulo de contabilidad
    for (const txId of txIdsToDelete) {
      try {
        await pb.delete('transactions', txId);
        txDeleted++;
      } catch (delErr) {
        console.warn(`No se pudo eliminar físicamente la transacción ${txId}, anulando...`, delErr);
        try {
          await pb.update('transactions', txId, { status: 'voided' });
          txVoided++;
        } catch (_) { }
      }
    }

    await this.logAudit(
      'UNPOST_PERIOD',
      'PhInvoices',
      period,
      `Período ${period}: descontabilizadas ${reverted}, omitidas ${skipped}, TX eliminadas ${txDeleted}, TX anuladas ${txVoided}`,
    );

    return { period, total: invoices.length, reverted, skipped, txDeleted, txVoided };
  },

  /**
   * Elimina toda la liquidación de un período PH.
   * - Elimina permanentemente todos los comprobantes contables asociados en contabilidad.
   * - Elimina cabeceras y líneas de facturas del período.
   */
  async deletePhInvoicesByPeriod(period, force = false) {
    // ── 0. Intentar motor nativo backend de alto rendimiento ──
    try {
      const res = await fetch(`${pb.baseUrl}/api/ph/delete-period`, {
        method: 'POST',
        headers: pb.headers(),
        body: JSON.stringify({ period, force: !!force }),
      });
      if (res.ok) {
        return await res.json();
      }
      if (res.status !== 404) {
        throw await pb._err(res);
      }
    } catch (backendErr: any) {
      if (backendErr && backendErr.status !== undefined && backendErr.status !== 404) {
        throw backendErr;
      }
      console.warn('[deletePhInvoicesByPeriod] Endpoint nativo no disponible, usando fallback cliente:', backendErr?.message || backendErr);
    }

    const safePeriod = pb.escapeFilterValue(period);
    const invoices = await pb.listAll('ph_invoices', { filter: `period="${safePeriod}"`, perPage: 200 });

    const paidInvoices = invoices.filter((i: any) => i.status === 'paid');
    if (paidInvoices.length > 0 && !force) {
      const firstNum = paidInvoices[0].number || paidInvoices[0].id;
      throw new Error(`No se puede eliminar el período ${period} porque contiene ${paidInvoices.length} factura(s) con recaudos registrados (ej. ${firstNum}). Debes anular los recibos de caja antes de eliminar el período.`);
    }

    const txIdsToDelete = new Set<string>();

    for (const inv of invoices) {
      if (inv.tx_id) {
        txIdsToDelete.add(inv.tx_id);
      } else if (inv.number) {
        try {
          const foundTx = await pb.getFirstListItem('transactions', `cross_type="ph_invoices" && cross_number="${pb.escapeFilterValue(inv.number)}"`);
          if (foundTx) txIdsToDelete.add(foundTx.id);
        } catch (_) { }
      }
    }

    // Buscar transacciones con cross_type='ph_invoices' en el rango de fechas del período
    try {
      const periodTxs = await pb.listAll('transactions', {
        filter: `cross_type="ph_invoices" && date >= "${safePeriod}-01" && date <= "${safePeriod}-31"`,
        perPage: 200
      });
      for (const ptx of periodTxs) {
        txIdsToDelete.add(ptx.id);
      }
    } catch (_) { }

    if (!invoices.length && txIdsToDelete.size === 0) {
      throw new Error(`No hay facturas ni transacciones para el período ${period}.`);
    }

    let deleted = 0;
    let txDeleted = 0;
    let txVoided = 0;

    // 1. Eliminar permanentemente los comprobantes contables en contabilidad
    for (const txId of txIdsToDelete) {
      try {
        await pb.delete('transactions', txId);
        txDeleted++;
      } catch (delErr) {
        console.warn(`No se pudo eliminar físicamente la transacción ${txId}, anulando...`, delErr);
        try {
          await pb.update('transactions', txId, { status: 'voided' });
          txVoided++;
        } catch (_) { }
      }
    }

    // 2. Eliminar facturas del período (sus líneas se eliminan en cascada)
    for (const inv of invoices) {
      await pb.delete('ph_invoices', inv.id);
      deleted++;
    }

    await this.logAudit(
      'DELETE_PERIOD',
      'PhInvoices',
      period,
      `Período ${period}: facturas eliminadas ${deleted}, TX eliminadas ${txDeleted}, TX anuladas ${txVoided}`,
    );

    return { period, total: invoices.length, deleted, txDeleted, txVoided };
  },

  /**
   * Obtiene el tipo de comprobante configurado para Cruce de Anticipos en PH.
   * Prioridad:
   * 1. ph_config_v1.cruce_anticipo_tx_type_id
   * 2. Transaction type con código NC (Nota de Contabilidad)
   * 3. Transaction type con código CC (Comprobante Contable)
   * 4. Transaction type con código AJ o CA
   * 5. Primer tipo de transacción activo
   */
  async getPhCruceTxTypeId(): Promise<string> {
    try {
      const rawCfg = await this.getSetting('ph_config_v1').catch(() => '');
      if (rawCfg) {
        const cfg = JSON.parse(rawCfg);
        if (cfg.cruce_anticipo_tx_type_id) {
          const exists = await pb.get('transaction_types', cfg.cruce_anticipo_tx_type_id).catch(() => null);
          if (exists && exists.active) return exists.id;
        }
      }
    } catch (_) { }

    // Fallbacks inteligentes en orden de idoneidad contable
    const candidates = ['NC', 'CC', 'AJ', 'CA'];
    for (const code of candidates) {
      try {
        const found = await pb.list('transaction_types', {
          filter: `code="${code}" && active=true`,
          perPage: 1
        });
        if (found.items.length > 0) return found.items[0].id;
      } catch (_) { }
    }

    try {
      const byName = await pb.list('transaction_types', {
        filter: 'active=true && (name~"Nota" || name~"Comprobante" || name~"Ajuste")',
        perPage: 1
      });
      if (byName.items.length > 0) return byName.items[0].id;
      const anyActive = await pb.list('transaction_types', { filter: 'active=true', perPage: 1 });
      if (anyActive.items.length > 0) return anyActive.items[0].id;
    } catch (_) { }

    return '';
  },

  /**
   * Contabiliza una factura PH (draft → posted).
   * Genera un asiento: DÃ©bito CxC propietario / CrÃ©dito ingresos por concepto.
   */
  async postPhInvoice(invoiceId) {
    if (_inFlightPostPh.has(invoiceId)) {
      return await _inFlightPostPh.get(invoiceId)!;
    }
    const execPromise = (async () => {
      const inv = await pb.get('ph_invoices', invoiceId, {
        expand: 'property_id,property_id.owner_id',
      });
      // Idempotencia: Si ya está contabilizada, retornar el comprobante existente sin duplicar
      if (inv.status === 'posted' || inv.tx_id) {
        if (inv.tx_id) {
          try {
            const existingTx = await pb.get('transactions', inv.tx_id);
            return { inv, tx: existingTx, _alreadyPosted: true };
          } catch (_) { }
        }
        return { inv, tx: null, _alreadyPosted: true };
      }
      if (inv.status === 'voided') throw new Error('La factura está anulada.');

      // Idempotencia: Verificar si ya existe comprobante asociado por número de documento
      if (inv.number) {
        try {
          const existingTx = await pb.getFirstListItem('transactions', `cross_type="ph_invoices" && cross_number="${pb.escapeFilterValue(inv.number)}" && status!="voided"`);
          if (existingTx) {
            await pb.update('ph_invoices', invoiceId, { status: 'posted', tx_id: existingTx.id }).catch(() => { });
            return { inv, tx: existingTx, _alreadyPosted: true };
          }
        } catch (_) { }
      }

      const lines = await this.getPhInvoiceLines(invoiceId);
      if (!lines.length) throw new Error('La factura no tiene líneas.');

      // Leer configuraciÃ³n contable PH
      let phCfg = {};
      try {
        const raw = await this.getSetting('ph_config_v1');
        phCfg = raw ? JSON.parse(raw) : {};
      } catch (_) { phCfg = {}; }

      const cxcCode = String(phCfg.cxc_code || '130505').trim();
      const incomeCode = String(phCfg.income_code || '413505').trim();
      const lateFeeIncomeCode = String(phCfg.late_fee_income_code || incomeCode).trim();
      const crossRef = String(inv.number || '').trim();

      // Buscar tipo de transacciÃ³n CF
      const cfTypes = await pb.list('transaction_types', {
        filter: 'code="CF" && active=true',
        perPage: 1,
      });
      if (!cfTypes.items.length) throw new Error('Tipo de transacciÃ³n CF no encontrado. Reinicia PocketBase para aplicar la migraciÃ³n.');
      const txType = cfTypes.items[0];

      // Propietario de la unidad (para third_party en asiento)
      const property = inv.expand?.property_id;
      const ownerId = property?.owner_id || null;
      const propTag = (property?.code || property?.name) ? `[${property.code || property.name}] ` : '';

      const accountByIdCache = {};
      const accountByCodeCache = {};
      const getAccById = async (id) => {
        const key = String(id || '').trim();
        if (!key) throw new Error('Cuenta contable inválida.');
        if (!accountByIdCache[key]) accountByIdCache[key] = await pb.get('accounts', key);
        return accountByIdCache[key];
      };
      const findAccByCode = async (code) => {
        const key = String(code || '').trim();
        if (!key) throw new Error('Código de cuenta inválido.');
        if (accountByCodeCache[key]) return accountByCodeCache[key];
        const safeCode = pb.escapeFilterValue(key);
        const res = await pb.list('accounts', { filter: `code="${safeCode}"`, perPage: 1 });
        if (!res.items.length) throw new Error(`Cuenta "${key}" no encontrada.`);
        const acc = res.items[0];
        accountByCodeCache[key] = acc;
        accountByIdCache[acc.id] = acc;
        return acc;
      };

      // Buscar cuentas base por código
      const cxcAccount = await findAccByCode(cxcCode);
      const incomeDefaultAccount = await findAccByCode(incomeCode);

      // Determinar el código de concepto de una línea con prioridad en el código del concepto
      const resolveLineConceptCode = (ln) => {
        // 1. Si está vinculado a un concepto del catálogo, su código manda
        const conceptCode = String(ln.expand?.concept_id?.code || '').trim().toUpperCase();
        if (conceptCode) return conceptCode;

        // 2. Si la línea tiene account_code asignado y coincide con la cuenta de mora configurada
        if (ln.account_code && String(ln.account_code).trim() === lateFeeIncomeCode) {
          return 'MORA';
        }

        // 3. Prefijo formal [CODIGO] (ej. [MORA], [INT])
        const m = String(ln.description || '').match(/^\[([A-Z0-9_-]+)\]/);
        if (m) return m[1].toUpperCase();

        // 4. Detección por texto normalizado sin acentos
        const normDesc = String(ln.description || '')
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
        if (normDesc.includes('interes') || normDesc.includes('mora')) {
          return 'MORA';
        }

        return 'GEN';
      };

      const buildTxLine = async ({ accountId, debit = 0, credit = 0, description = '', thirdPartyId = null, crossDocRef = '' }) => {
        const acc = await getAccById(accountId);
        const line = {
          account_id: acc.id,
          debit: Number(debit || 0),
          credit: Number(credit || 0),
          description: String(description || ''),
          line_order: 0,
        };

        if (acc.requires_third_party) {
          const resolvedThird = thirdPartyId || ownerId || null;
          if (!resolvedThird) {
            throw new Error(`La cuenta ${acc.code} - ${acc.name} requiere tercero y la unidad no tiene propietario.`);
          }
          line.third_party_id = resolvedThird;
        } else {
          line.third_party_id = thirdPartyId || null;
        }

        const isAccCruce = Boolean(acc.maneja_cruce === true || acc.maneja_cruce === 1 || acc.maneja_cruce === 'true' || acc.maneja_cruce === '1');
        if (isAccCruce) {
          const ref = String(crossDocRef || crossRef || '').trim();
          if (!ref) {
            throw new Error(`La cuenta ${acc.code} - ${acc.name} requiere documento de cruce.`);
          }
          line.cross_doc_ref = ref;
        }

        return line;
      };

      // Construir líneas del asiento contable
      const txLines = [];

      // Líneas de ingreso por concepto (crédito)
      for (const ln of lines) {
        const concept = ln.expand?.concept_id;
        const conceptCode = resolveLineConceptCode(ln);
        const refPorConcepto = `${crossRef}-${conceptCode}`;

        let incomeAccountId = incomeDefaultAccount.id;
        if (ln.account_code) {
          // Override directo en la línea
          const overrideAcc = await findAccByCode(ln.account_code);
          incomeAccountId = overrideAcc.id;
        } else if (conceptCode === 'MORA') {
          // Concepto de mora -> cuenta de ingreso para intereses de mora
          const lateAcc = await findAccByCode(lateFeeIncomeCode);
          incomeAccountId = lateAcc.id;
        } else if (concept?.account_id) {
          // Cuenta específica del concepto
          incomeAccountId = concept.account_id;
        }

        const rawDesc = String(ln.description || '').trim();
        const finalDesc = rawDesc.startsWith('[') ? rawDesc : `${propTag}${rawDesc}`;

        txLines.push(await buildTxLine({
          accountId: incomeAccountId,
          debit: 0,
          credit: Number(ln.amount || 0),
          description: finalDesc,
          thirdPartyId: ownerId || null,
          crossDocRef: refPorConcepto,
        }));
      }

      // Línea de débito a CxC (una línea por cada concepto para permitir trazabilidad en recaudo)
      for (const ln of lines) {
        const conceptCode = resolveLineConceptCode(ln);
        const refPorConcepto = `${crossRef}-${conceptCode}`;
        const rawDesc = String(ln.description || '').trim();
        const finalDesc = rawDesc.startsWith('[') ? rawDesc : `${propTag}${rawDesc}`;

        txLines.unshift(await buildTxLine({
          accountId: cxcAccount.id,
          debit: Number(ln.amount || 0),
          credit: 0,
          description: finalDesc,
          thirdPartyId: ownerId || null,
          crossDocRef: refPorConcepto,
        }));
      }
      // Reordenar
      txLines.forEach((l, i) => { l.line_order = i + 1; });

      // Validar sumas de partida doble
      const totalDebit = txLines.reduce((sum, l) => sum + (l.debit || 0), 0);
      const totalCredit = txLines.reduce((sum, l) => sum + (l.credit || 0), 0);
      if (Math.abs(totalDebit - totalCredit) > 1.0) {
        throw new Error(`Descuadre contable detectado en factura PH. Débito: ${totalDebit}, Crédito: ${totalCredit}.`);
      }

      // Crear transacción contable atómica (vía bulk-tx)
      const userId = pb.currentUser?.id || '';
      const txPayload: any = {
        tx_type_id: txType.id,
        number: 'AUTO',
        date: inv.date,
        description: `${property?.name || inv.property_id} - Factura PH ${inv.number}`,
        third_party_id: ownerId || null,
        status: 'active',
        user_id: userId || undefined,
        branch_id: inv.branch_id || null,
        cross_enabled: txLines.some(l => !!l.cross_doc_ref),
        cross_type: 'ph_invoices',
        cross_number: inv.number,
        cross_amount: inv.total || 0,
        cross_purpose: 'Causar',
        idempotency_key: `idemp_ph_inv_${inv.number || invoiceId}`,
      };

      const tx = await this.createTransaction(txPayload, txLines);

      // Actualizar factura
      await pb.update('ph_invoices', invoiceId, { status: 'posted', tx_id: tx.id });
      await this.logAudit('POST', 'PhInvoice', invoiceId, `Contabilizada ${inv.number} -> TX ${tx.number}`);

      // Auto-cruce de saldo a favor de anticipos si existe saldo acumulado previo para esta unidad
      try {
        if (ownerId && inv.property_id) {
          const metodoSaldosFavor = phCfg.metodo_saldos_favor || 'CARTERA_DIRECTA';
          // En CARTERA_DIRECTA no se genera comprobante artificial contra cuenta 28:
          // La factura causa débito a cartera (1345) e ingreso (4170), neteando directamente
          // el saldo crédito que ya reside en la cartera de la unidad sin afectar cuentas de pasivo.
          if (metodoSaldosFavor === 'ANTICIPOS_PASIVO_2805') {
            const safeOwner = pb.escapeFilterValue(ownerId);
            const safeProp = pb.escapeFilterValue(inv.property_id);
            const antLines = await pb.listAll('tx_lines', {
              filter: `(cross_doc_ref="ANT-${safeProp}" || third_party_id="${safeOwner}") && (account_id.code ~ "2805%" || account_id.code ~ "28%")`,
              expand: 'tx_id,account_id'
            }).catch(() => []);

            let saldoAnticipo = 0;
            for (const al of antLines) {
              if (al.expand?.tx_id?.status === 'voided') continue;
              saldoAnticipo += (Number(al.credit) || 0) - (Number(al.debit) || 0);
            }

            if (saldoAnticipo > 0.01) {
              const cruceTxTypeId = await this.getPhCruceTxTypeId();
              if (cruceTxTypeId) {
                const contraAccId = cxcAccount?.id || (txLines[0]?.account_id || '');
                const cruceTx = await pb.create('transactions', {
                  tx_type_id: cruceTxTypeId,
                  number: 'AUTO',
                  date: inv.date || new Date().toISOString().slice(0, 10),
                  third_party_id: ownerId,
                  description: `${property?.name || inv.property_id} - Cruce anticipo pasivo factura PH ${inv.number} (Saldo a favor)`,
                  status: 'active',
                  teso_mode: 'auto',
                  teso_params: JSON.stringify({
                    third_party_id: ownerId,
                    ph_property_id: inv.property_id,
                    amount: 0,
                    contrapartida_account_id: contraAccId,
                    cruzar_anticipos: true,
                    is_cruce_anticipo: true,
                    reglas: { primeroVencido: true, primeroMora: true }
                  })
                });
                await this.logAudit('CRUCE_ANTICIPO', 'PhInvoice', invoiceId, `Auto-cruce anticipo factura ${inv.number} -> TX ${cruceTx.number || cruceTx.id} (Saldo a favor aplicado)`);
              }
            }
          }
        }
      } catch (errCruce) {
        console.warn(`[Auto-Cruce Anticipo] Aviso en factura ${inv.number}:`, errCruce);
      }

      return pb.get('ph_invoices', invoiceId, { expand: 'property_id' });
    })();

    _inFlightPostPh.set(invoiceId, execPromise);
    try {
      return await execPromise;
    } finally {
      _inFlightPostPh.delete(invoiceId);
    }
  },

  /** Anula una factura PH: revierte el asiento si existe */
  async voidPhInvoice(invoiceId, reason = '') {
    const safeReason = String(reason || '').trim();
    if (!safeReason) throw new Error('Debes indicar el motivo de anulaciÃ³n.');
    const inv = await pb.get('ph_invoices', invoiceId);
    if (inv.status === 'voided') throw new Error('La factura ya estÃ¡ anulada.');

    if (inv.status === 'posted' && inv.tx_id) {
      // Anular la transacciÃ³n contable
      await pb.update('transactions', inv.tx_id, { status: 'voided' });
    }
    await pb.update('ph_invoices', invoiceId, { status: 'voided', tx_id: null });
    await this.logAudit('VOID', 'PhInvoice', invoiceId, `Anulada ${inv.number} | Motivo: ${safeReason}`);
  },

  /** Marca una factura PH como pagada */
  async markPhInvoicePaid(invoiceId) {
    const inv = await pb.get('ph_invoices', invoiceId);
    if (inv.status !== 'posted') throw new Error('Solo se pueden marcar como pagadas las facturas contabilizadas.');
    await pb.update('ph_invoices', invoiceId, { status: 'paid' });
    await this.logAudit('PAID', 'PhInvoice', invoiceId, `Marcada como pagada ${inv.number}`);
  },

  /**
   * Registra el pago / recaudo contable de una factura PH generando el comprobante RC correspondiente.
   * Debita a cuenta de Tesorería (11%) y acredita a Cartera (13%) cruzando por concepto o total.
   */
  async payPhInvoice(invoiceId: string, opts: any = {}) {
    const inv = await pb.get('ph_invoices', invoiceId, {
      expand: 'property_id,property_id.owner_id',
    });
    if (inv.status === 'paid') throw new Error('La factura ya está marcada como pagada.');
    if (inv.status === 'voided') throw new Error('No se puede recaudar una factura anulada.');
    if (inv.status === 'draft') throw new Error('Debes contabilizar la factura antes de registrar su recaudo.');

    const invTotal = Number(inv.total || 0);
    if (invTotal <= 0) throw new Error('El valor de la factura es inválido.');

    const property = inv.expand?.property_id;
    const ownerId = property?.owner_id || null;
    const invNumber = String(inv.number || '').trim();
    const paymentDate = String(opts.date || new Date().toISOString().slice(0, 10)).trim();

    // Modo opcional: solo cambiar estado sin asiento contable (migración / histórico)
    if (opts.skipAccounting) {
      await pb.update('ph_invoices', invoiceId, { status: 'paid' });
      await this.logAudit('PAID_MANUAL', 'PhInvoice', invoiceId, `Factura ${invNumber} marcada como pagada sin asiento.`);
      return { success: true, invoiceId };
    }

    const paymentAccId = String(opts.paymentAccountId || '').trim();
    if (!paymentAccId) throw new Error('Debes seleccionar la cuenta de Caja o Bancos donde ingresó el dinero.');

    const paymentAcc = await pb.get('accounts', paymentAccId);
    if (!paymentAcc || !String(paymentAcc.code || '').startsWith('11')) {
      throw new Error('La cuenta de pago seleccionada debe ser de Disponible / Tesorería (clase 11).');
    }

    // Obtener cuenta de cartera configurada en PH (default 130505)
    let phCfg: any = {};
    try {
      const rawCfg = await this.getSetting('ph_config_v1');
      phCfg = rawCfg ? JSON.parse(rawCfg) : {};
    } catch (_) { }
    const cxcCode = String(phCfg.cxc_code || '130505').trim();

    const cxcAccRes = await pb.list('accounts', {
      filter: `code="${pb.escapeFilterValue(cxcCode)}"`,
      perPage: 1
    });
    if (!cxcAccRes.items.length) {
      throw new Error(`Cuenta de cartera ${cxcCode} no encontrada en el catálogo contable.`);
    }
    const cxcAcc = cxcAccRes.items[0];

    // Buscar tipo de transacción para Recibo de Caja (RC)
    let rcTypeId = '';
    const rcTypes = await pb.list('transaction_types', {
      filter: 'code="RC" && active=true',
      perPage: 1
    });
    if (rcTypes.items.length) {
      rcTypeId = rcTypes.items[0].id;
    } else {
      const anyRc = await pb.list('transaction_types', {
        filter: 'active=true && (code="RC" || prefix="RC" || name~"Recibo" || name~"Caja")',
        perPage: 1
      });
      if (anyRc.items.length) rcTypeId = anyRc.items[0].id;
    }
    if (!rcTypeId) {
      throw new Error('Tipo de comprobante Recibo de Caja (RC) no encontrado.');
    }

    const lines = await this.getPhInvoiceLines(invoiceId);
    const txLines: any[] = [];
    let lineOrder = 1;

    const refNote = opts.reference ? ` - Ref: ${String(opts.reference).trim()}` : '';
    const descPago = `Recaudo Factura ${invNumber} - ${property?.name || property?.code || ''}${refNote}`;

    // 1. Débito a Disponible (Caja / Bancos) por el total
    txLines.push({
      account_id: paymentAcc.id,
      debit: invTotal,
      credit: 0,
      description: descPago,
      third_party_id: ownerId || null,
      cross_doc_ref: invNumber,
      line_order: lineOrder++,
    });

    // 2. Crédito a Cartera (CxC 13) por cada concepto para trazabilidad
    if (lines.length > 0) {
      for (const ln of lines) {
        const lnAmt = Number(ln.amount || 0);
        if (lnAmt <= 0) continue;
        const cCode = String(ln.expand?.concept_id?.code || '').trim().toUpperCase();
        const normDesc = String(ln.description || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const isMora = cCode === 'MORA' || normDesc.includes('interes') || normDesc.includes('mora');
        const conceptCode = (cCode || (isMora ? 'MORA' : (normDesc.includes('admin') ? 'ADM' : 'GEN'))).toUpperCase();
        const refPorConcepto = `${invNumber}-${conceptCode}`;

        txLines.push({
          account_id: cxcAcc.id,
          debit: 0,
          credit: lnAmt,
          description: `Pago [${conceptCode}] Factura ${invNumber} - ${property?.name || ''}`,
          third_party_id: ownerId || null,
          cross_doc_ref: refPorConcepto,
          line_order: lineOrder++,
        });
      }
    } else {
      txLines.push({
        account_id: cxcAcc.id,
        debit: 0,
        credit: invTotal,
        description: descPago,
        third_party_id: ownerId || null,
        cross_doc_ref: invNumber,
        line_order: lineOrder++,
      });
    }

    const userId = pb.currentUser?.id || '';
    const tx = await this.createTransaction({
      tx_type_id: rcTypeId,
      number: 'AUTO',
      date: paymentDate,
      description: descPago,
      third_party_id: ownerId || null,
      status: 'active',
      user_id: userId || undefined,
      cross_enabled: true,
      cross_type: 'ph_invoices',
      cross_number: invNumber,
      cross_amount: invTotal,
      cross_purpose: 'Recaudo',
    }, txLines);

    await pb.update('ph_invoices', invoiceId, { status: 'paid' });
    await this.logAudit('PAID_TX', 'PhInvoice', invoiceId, `Factura ${invNumber} recaudada -> RC ${tx.number || tx.id} ($${invTotal})`);

    return { success: true, invoiceId, txId: tx.id, txNumber: tx.number };
  },

  /** Envia factura o estado de cuenta PH por correo individual */
  async sendPhInvoiceEmail(invoiceId, type = 'invoice', email = '', subject = '', message = '') {
    const res = await fetch(`${pb.baseUrl}/api/ph/send-invoice-email`, {
      method: 'POST',
      headers: pb.headers(),
      body: JSON.stringify({ invoiceId, type, email, subject, message }),
    });
    if (!res.ok) throw await pb._err(res);
    return res.json();
  },

  /** Envia correos masivos de facturación PH para un período o un lote específico de facturas */
  async sendPhBulkEmails(period: string, type = 'invoice', subject = '', message = '', notice = '', onlyPending = true, invoiceIds: string[] = []) {
    const cleanPeriod = String(period || '').trim();
    if (!cleanPeriod) throw new Error('El período de facturación es requerido (formato YYYY-MM).');
    const url = `${pb.baseUrl}/api/ph/send-bulk-emails?period=${encodeURIComponent(cleanPeriod)}&onlyPending=${onlyPending ? 'true' : 'false'}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: pb.headers(),
      body: JSON.stringify({
        period: cleanPeriod,
        type,
        subject,
        message,
        notice,
        onlyPending: !!onlyPending,
        invoiceIds: Array.isArray(invoiceIds) && invoiceIds.length > 0 ? invoiceIds : undefined
      }),
    });
    if (!res.ok) throw await pb._err(res);
    return res.json();
  },

  /** Descarga individual de factura o estado de cuenta PH en PDF */
  async downloadPhInvoicePdf(invoiceId, type = 'invoice') {
    const res = await fetch(`${pb.baseUrl}/api/ph/download-invoice-pdf`, {
      method: 'POST',
      headers: pb.headers(),
      body: JSON.stringify({ invoiceId, type }),
    });
    if (!res.ok) throw await pb._err(res);
    return res.json();
  },

  /** Descarga unificada de todas las facturas o estados de cuenta PH de un período en un solo PDF multipágina */
  async downloadPhPeriodPdf(period, type = 'statement') {
    const cleanPeriod = String(period || '').trim();
    if (!cleanPeriod) throw new Error('El período de facturación es requerido (formato YYYY-MM).');
    const res = await fetch(`${pb.baseUrl}/api/ph/download-period-pdf`, {
      method: 'POST',
      headers: pb.headers(),
      body: JSON.stringify({ period: cleanPeriod, type }),
    });
    if (!res.ok) throw await pb._err(res);
    return res.json();
  },

  /** Genera el PDF oficial de una cuenta o estado de cuenta PH a través del backend/proxy seguro */
  async generatePhStatementPdfDirect(statementData: any, filename = 'cuenta_cobro') {
    const targetUrl = (this && this.baseUrl) ? `${this.baseUrl}/api/ph/generate-pdf` : '/api/ph/generate-pdf';
    const res = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(this && this.authToken ? { 'Authorization': `Bearer ${this.authToken}` } : {})
      },
      body: JSON.stringify({
        filename,
        format: 'base64',
        statementData
      })
    });
    if (!res.ok) {
      const errTxt = await res.text().catch(() => '');
      throw new Error(`Error en el orquestador (${res.status}): ${errTxt || res.statusText}`);
    }
    return res.json();
  },

  /** Reservas */
  async getPhReservations(opts = {}) {
    const { page = 1, perPage = 100, filter = '', sort = '-date' } = opts;
    return pb.list('ph_reservations', {
      page, perPage, filter, sort,
      expand: 'area_id,property_id',
    });
  },

  async billPhReservationDeposit(reservationId) {
    const token = pb.authToken || localStorage.getItem('pb_token') || '';
    const res = await fetch(`${pb.baseUrl || ''}/api/ph/reservations/bill-deposit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ reservationId }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      throw new Error(data.message || `Error ${res.status} al cargar reserva a factura.`);
    }
    return data;
  },

  /** Votaciones y Asambleas PH */
  async getPhAssemblies(opts = {}) {
    const { page = 1, perPage = 50, filter = '', sort = '-scheduled_at' } = opts;
    return pb.list('ph_assemblies', { page, perPage, filter, sort });
  },

  async getPhAssemblySummary(assemblyId) {
    const token = pb.authToken || localStorage.getItem('pb_token') || '';
    const res = await fetch(`${pb.baseUrl || ''}/api/ph/assemblies/${encodeURIComponent(assemblyId)}/summary`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      throw new Error(data.message || `Error ${res.status} al cargar resumen de asamblea.`);
    }
    return data;
  },

  async getPhPolls(assemblyId) {
    return pb.listAll('ph_polls', {
      filter: `assembly_id="${pb.escapeFilterValue(assemblyId)}"`,
    });
  },

  async getPhProxies(assemblyId) {
    return pb.listAll('ph_proxies', {
      filter: `assembly_id="${pb.escapeFilterValue(assemblyId)}"`,
      expand: 'property_id',
    });
  },

  async getPhAssemblyAttendees(assemblyId) {
    return pb.listAll('ph_assembly_attendees', {
      filter: `assembly_id="${pb.escapeFilterValue(assemblyId)}"`,
      expand: 'property_id',
      sort: '-checkin_at',
    });
  },

  /** Gestión Documental y Cartelera Digital PH */
  async getPhAnnouncements(opts = {}) {
    const { page = 1, perPage = 50, filter = '', sort = '-is_pinned,-published_at' } = opts;
    return pb.list('ph_announcements', { page, perPage, filter, sort });
  },

  async getPhDocuments(opts = {}) {
    const { page = 1, perPage = 50, filter = '', sort = '-fiscal_year,-published_at' } = opts;
    return pb.list('ph_documents', { page, perPage, filter, sort });
  },

  async getPhNoticeReads(recordType, recordId) {
    return pb.listAll('ph_notice_reads', {
      filter: `record_type="${pb.escapeFilterValue(recordType)}" && record_id="${pb.escapeFilterValue(recordId)}"`,
      expand: 'user_id,property_id',
      sort: '-read_at',
    });
  },

  async getPhMobileUsersByProperty(propertyId) {
    return pb.listAll('ph_mobile_users', {
      filter: `property_ids ~ "${pb.escapeFilterValue(propertyId)}"`,
      expand: 'third_party_id',
    });
  },

  /** PQRs paginadas */
  async getPhPqrs(opts = {}) {
    const { page = 1, perPage = 50, filter = '', sort = '-created' } = opts;
    try {
      return await pb.list('ph_pqrs', {
        page, perPage, filter, sort,
        expand: 'property_id',
      });
    } catch (_) {
      try {
        return await pb.list('ph_pqrs', {
          page, perPage, filter,
          expand: 'property_id',
        });
      } catch (_2) {
        return { items: [], totalItems: 0, page, perPage };
      }
    }
  },

  /** Genera nÃºmero de PQR con prefijo PQR-YYYYMMDD-NNNN */
  async nextPhPqrNumber() {
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const res = await pb.list('ph_pqrs', { perPage: 1 });
    const count = (res.totalItems || 0) + 1;
    return `PQR-${today}-${String(count).padStart(4, '0')}`;
  },

  /** Cobros individuales paginados */
  /**
   * AÃ±ade lÃ­neas de conceptos individuales a una factura en borrador.
   * lines: [{ description, amount, account_code }]
   * Recalcula el total de la factura.
   */
  async addPhIndividualLinesToInvoice(invoiceId, lines) {
    const inv = await pb.get('ph_invoices', invoiceId);
    if (inv.status !== 'draft') throw new Error('Solo se pueden modificar facturas en estado Borrador.');
    const existingLines = await this.getPhInvoiceLines(invoiceId);
    let lineOrder = Math.max(0, ...existingLines.map(l => Number(l.line_order || 0))) + 1;
    for (const ln of lines) {
      await pb.create('ph_invoice_lines', {
        invoice_id: invoiceId,
        concept_id: null,
        description: String(ln.description || ''),
        amount: Math.round(Number(ln.amount || 0)),
        account_code: String(ln.account_code || ''),
        line_order: lineOrder++,
      });
    }
    // Recalcular total
    const allLines = await this.getPhInvoiceLines(invoiceId);
    const newTotal = allLines.reduce((s, l) => s + Number(l.amount || 0), 0);
    await pb.update('ph_invoices', invoiceId, { subtotal: newTotal, total: newTotal });
    return newTotal;
  },

  /**
   * Edita una línea o concepto de factura PH en borrador y recalcula total.
   */
  async updatePhDraftInvoiceLine(lineId, { description = '', amount = 0, account_code = '' } = {}) {
    const line = await pb.get('ph_invoice_lines', lineId);
    const inv = await pb.get('ph_invoices', line.invoice_id);
    if (inv.status !== 'draft') throw new Error('Solo se pueden editar líneas de facturas en borrador.');
    const updatePayload: any = {
      amount: Math.round(Number(amount || 0)),
    };
    if (description) updatePayload.description = String(description).trim();
    if (account_code !== undefined) updatePayload.account_code = String(account_code || '').trim() || null;
    await pb.update('ph_invoice_lines', lineId, updatePayload);
    const allLines = await this.getPhInvoiceLines(inv.id);
    const newTotal = allLines.reduce((s, l) => s + Number(l.amount || 0), 0);
    await pb.update('ph_invoices', inv.id, { subtotal: newTotal, total: newTotal });
    try {
      await this.logAudit('UPDATE_PH_DRAFT_LINE', 'PhInvoice', inv.id, `Modificado concepto en borrador ${inv.number}: "${updatePayload.description || line.description}" a valor $${updatePayload.amount}`);
    } catch (_) { }
    return { invoiceId: inv.id, total: newTotal };
  },

  /**
   * Elimina una línea o concepto de factura PH en borrador y recalcula total.
   */
  async deletePhDraftInvoiceLine(lineId) {
    const line = await pb.get('ph_invoice_lines', lineId);
    const inv = await pb.get('ph_invoices', line.invoice_id);
    if (inv.status !== 'draft') throw new Error('Solo se pueden eliminar líneas de facturas en borrador.');
    await pb.delete('ph_invoice_lines', lineId);
    const allLines = await this.getPhInvoiceLines(inv.id);
    const newTotal = allLines.reduce((s, l) => s + Number(l.amount || 0), 0);
    await pb.update('ph_invoices', inv.id, { subtotal: newTotal, total: newTotal });
    try {
      await this.logAudit('DELETE_PH_DRAFT_LINE', 'PhInvoice', inv.id, `Eliminado concepto en borrador ${inv.number}: "${line.description}" ($${line.amount})`);
    } catch (_) { }
    return { invoiceId: inv.id, total: newTotal };
  },

  async getPhIndividualCharges(opts = {}) {
    const { page = 1, perPage = 100, filter = '', sort = '' } = opts;
    const params = { page, perPage, filter };
    if (sort) params.sort = sort;
    try {
      return await pb.list('ph_individual_charges', params);
    } catch (_) {
      try {
        return await pb.list('ph_individual_charges', { page, perPage, filter });
      } catch (_2) {
        try {
          // Fallback para esquemas legacy donde el filtro/campo aÃºn no existe.
          return await pb.list('ph_individual_charges', { page, perPage });
        } catch (_3) {
          return { items: [], totalItems: 0, page, perPage };
        }
      }
    }
  },

  /**
   * Calcula dias de mora desde una fecha de vencimiento respecto a una fecha de corte.
   * dueDate: 'YYYY-MM-DD', cutoffDate: 'YYYY-MM-DD' (opcional, por defecto hoy)
   */
  calculateDaysOverdue(dueDate, cutoffDate = null) {
    if (!dueDate) return 0;
    const due = new Date(`${dueDate}T00:00:00Z`);
    let ref = null;
    if (cutoffDate) {
      ref = new Date(`${cutoffDate}T23:59:59Z`);
    } else {
      ref = new Date();
    }
    const diffMs = ref.getTime() - due.getTime();
    return Math.floor(diffMs / (1000 * 60 * 60 * 24));
  },

  /**
   * Normaliza etiquetas de concepto para reportes de cartera.
   * Evita separar el mismo concepto por sufijos de fecha (ej. "Interes de mora a 2026-06-01")
   * o notas de prorrateo/proporcional según entrega material (ej. "Cuota de administración (Proporcional 15/30 días - Entrega: ...)").
   */
  normalizePhCarteraConceptLabel(rawLabel) {
    const txt = String(rawLabel || '').trim();
    if (!txt) return 'Concepto';

    const norm = txt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    // 1. Unifica variantes de interés de mora con fecha de corte incrustada.
    if (norm.includes('interes') && norm.includes('mora')) return 'Interés de mora';

    // 2. Unifica cualquier concepto de administración (incluyendo prorrateos por días/entrega)
    if (norm.includes('administra')) {
      return 'Cuota de administración';
    }

    // 3. Limpiar cualquier texto de prorrateo/proporcional entre paréntesis para otros conceptos
    const cleaned = txt.replace(/\s*\((?:proporcional|prorrateo)[^)]*\)/gi, '').trim();
    if (cleaned) return cleaned;

    return txt;
  },

  _phCarteraCache: new Map<string, { timestamp: number; data: any }>(),
  _phCarteraInFlight: new Map<string, Promise<any>>(),

  clearPhCarteraCache() {
    this._phCarteraCache.clear();
    this._phCarteraInFlight.clear();
  },

  async _getPhCarteraDataset(propertyId, fromPeriod = '', toPeriod = '', forceRefresh = false) {
    const safePropertyId = pb.escapeFilterValue(propertyId);
    const safeFrom = pb.escapeFilterValue(fromPeriod);
    const safeTo = pb.escapeFilterValue(toPeriod);
    const cacheKey = `${safePropertyId}__${safeFrom}__${safeTo}`;
    const now = Date.now();
    const CACHE_TTL_MS = 60000; // 60 segundos de persistencia en memoria

    if (!forceRefresh) {
      const cached = this._phCarteraCache.get(cacheKey);
      if (cached && (now - cached.timestamp < CACHE_TTL_MS)) {
        return cached.data;
      }
      if (this._phCarteraInFlight.has(cacheKey)) {
        return this._phCarteraInFlight.get(cacheKey);
      }
    }

    const fetchPromise = (async () => {
      // Filtro base: facturas no anuladas y debidamente contabilizadas (con tx_id activo)
      let filter = `status!="voided" && tx_id!=""`;
      if (propertyId) filter += ` && property_id="${safePropertyId}"`;
      // El período es una cadena YYYY-MM, sirve para filtrar lotes de facturación
      if (fromPeriod) filter += ` && period>="${safeFrom}"`;
      if (toPeriod) filter += ` && period<="${safeTo}"`;

      let invoices = [];
      try {
        const res = await pb.listAll('ph_invoices', { filter, sort: '-date', perPage: 500 });
        // Asegurar unicidad de facturas por ID y que tengan asiento contable válido
        const uniqueMap = new Map();
        (res || []).forEach(inv => {
          if (inv && inv.id && inv.tx_id && String(inv.tx_id).trim() !== '') {
            uniqueMap.set(inv.id, inv);
          }
        });
        invoices = Array.from(uniqueMap.values());
      } catch (_) { invoices = []; }

      // Determinar fecha de corte real (cutoffDate) para cálculos de mora y saldos
      let cutoffDate = null;
      if (toPeriod) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(toPeriod)) {
          cutoffDate = toPeriod;
        } else if (/^\d{4}-\d{2}$/.test(toPeriod)) {
          const [y, m] = toPeriod.split('-').map(Number);
          const lastDay = new Date(y, m, 0).getDate();
          cutoffDate = `${y}-${String(m).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
        }
      }
      const refDate = cutoffDate || new Date().toISOString().slice(0, 10);

      const allInvoices = [...invoices];

      // Mapa global de número de factura a property_id (para cruce de anticipos a períodos futuros sin límite de período)
      const invPropMap = new Map<string, string>();
      try {
        const allInvoicesLight = await pb.listAll('ph_invoices', {
          fields: 'id,number,property_id',
          filter: 'status!="voided"',
          perPage: 500,
        }).catch(() => []);
        for (const i of (allInvoicesLight || [])) {
          if (i && i.number && i.property_id) {
            invPropMap.set(String(i.number).toUpperCase().trim(), String(i.property_id).toLowerCase());
          }
        }
      } catch (_) { }

      // Filtrar facturas que fueron emitidas después de la fecha de corte si se especificó
      if (cutoffDate) {
        invoices = invoices.filter(inv => {
          const invDate = (inv.date || inv.created || '').slice(0, 10);
          return invDate <= cutoffDate;
        });
      }

      if (invoices.length === 0) return { invoices: [], rows: [] };

      // 1. Obtener todas las líneas de las facturas (OPTIMIZADO: Batch masivo sin N+1)
      const invoiceIds = new Set(invoices.map(i => i.id));
      let allInvLines: any[] = [];
      if (invoices.length <= 15) {
        // Para pocas facturas (ej. filtro por una sola unidad), consultar en paralelo
        const lineArrays = await Promise.all(
          invoices.map(inv => this.getPhInvoiceLines(inv.id).catch(() => []))
        );
        allInvLines = lineArrays.flat();
      } else {
        // Para reporte general, traer en bloques masivos de 500
        try {
          const rawLines = await pb.listAll('ph_invoice_lines', {
            perPage: 500,
            sort: 'line_order',
            expand: 'concept_id,concept_id.account_id',
          });
          allInvLines = (rawLines || []).filter((ln: any) => invoiceIds.has(ln.invoice_id));
        } catch (bulkErr) {
          console.warn('Fallback en consulta masiva de líneas PH:', bulkErr);
          const chunkSize = 25;
          for (let i = 0; i < invoices.length; i += chunkSize) {
            const chunk = invoices.slice(i, i + chunkSize);
            const chunkRes = await Promise.all(chunk.map(inv => this.getPhInvoiceLines(inv.id).catch(() => [])));
            for (const lns of chunkRes) allInvLines.push(...lns);
          }
        }
      }

      // Pre-indexar líneas por invoice_id para búsqueda O(1)
      const linesByInvoiceId = new Map<string, any[]>();
      for (const ln of allInvLines) {
        const arr = linesByInvoiceId.get(ln.invoice_id);
        if (arr) arr.push(ln);
        else linesByInvoiceId.set(ln.invoice_id, [ln]);
      }

      // 2. Obtener ABONOS de Tesorería (tx_lines que cruzan estas facturas o anticipos directos)
      // Buscamos líneas contables de tipo Recibo de Caja o ajustes que afecten el saldo de cartera (13%)
      const invNumbers = invoices.map(i => String(i.number || "").toUpperCase()).filter(Boolean);
      const causalityTxIds = new Set(invoices.map(i => i.tx_id).filter(Boolean));
      const abonosMap = new Map(); // key: cross_doc_ref, value: total_abono
      const advancesByPropMap = new Map<string, number>(); // key: property_id, value: unassigned advance pool

      const properties = await this.getPhProperties(false).catch(() => []);
      const propById = new Map(properties.map((p: any) => [String(p.id).toLowerCase(), p]));

      if (invNumbers.length > 0 || properties.length > 0) {
        // Traemos líneas contables que afecten cartera (cuenta 13%) con fecha <= corte
        const txLines = await pb.listAll("tx_lines", {
          filter: `account_id.code ~ "13%" && tx_id.date <= "${refDate}" && (tx_id.status = "posted" || tx_id.status = "active")`,
          expand: "tx_id,account_id",
          perPage: 500
        });

        for (const tl of txLines) {
          // Solo se omiten los débitos de causación original de las facturas (que ya están representados en invoice.total)
          // Los créditos en comprobantes de saldo inicial (AP) o recaudos son abonos/anticipos legítimos
          const txIdStr = String(tl.tx_id || (tl.expand?.tx_id?.id) || "");
          const isDebit = Number(tl.debit || 0) > 0;
          const txNum = String(tl.expand?.tx_id?.number || "").toUpperCase();
          const isCausationDebit = isDebit && causalityTxIds.has(txIdStr) && !txNum.startsWith("RC-");
          if (isCausationDebit) continue;

          // En cuenta 13%, los créditos son abonos (+) y los débitos de cruce/compensación restan abonos previos (-)
          const valAbono = Number(tl.credit || 0) - Number(tl.debit || 0);
          if (Math.abs(valAbono) < 0.0001) continue;

          const ref = String(tl.cross_doc_ref || "").trim().toUpperCase();

          // Buscamos si esta referencia pertenece a alguna de nuestras facturas en el corte
          const matchedInv = invNumbers.find(num => ref === num || ref.startsWith(num + "-"));

          if (matchedInv) {
            abonosMap.set(ref, (abonosMap.get(ref) || 0) + valAbono);
          } else if (ref.startsWith("ANTICIPO-")) {
            // Soporte Cartera Directa: anticipo pre-asignado a cuota futura (ANTICIPO-YYYYMM-{propId})
            const parts = ref.split("-");
            if (parts.length >= 3) {
              const pCode = parts[1];
              const pId = parts.slice(2).join("-");
              const targetInv = invoices.find(inv => {
                const invPCode = String(inv.period || "").replace("-", "");
                return invPCode === pCode && String(inv.property_id).toUpperCase() === pId.toUpperCase();
              });
              if (targetInv && targetInv.number) {
                const invNum = String(targetInv.number).trim().toUpperCase();
                abonosMap.set(invNum, (abonosMap.get(invNum) || 0) + valAbono);
              } else {
                const pidKey = pId.toLowerCase();
                advancesByPropMap.set(pidKey, (advancesByPropMap.get(pidKey) || 0) + valAbono);
              }
            }
          } else if (ref.startsWith("ANT-")) {
            // Soporte saldo inicial de anticipos por unidad (ANT-{propId})
            const pidKey = ref.substring(4).toLowerCase();
            advancesByPropMap.set(pidKey, (advancesByPropMap.get(pidKey) || 0) + valAbono);
          } else if (ref.startsWith("CF-")) {
            // Si es un recaudo que cruza una factura posterior a la fecha de corte,
            // ese recaudo representa un anticipo a favor del inmueble al corte actual
            const baseInvNum = ref.split("-").slice(0, 3).join("-");
            const pidFromMap = invPropMap.get(baseInvNum);
            if (pidFromMap) {
              advancesByPropMap.set(pidFromMap, (advancesByPropMap.get(pidFromMap) || 0) + valAbono);
            } else {
              const rawInv = (allInvoices || []).find((i: any) => String(i.number || "").trim().toUpperCase() === baseInvNum);
              if (rawInv && rawInv.property_id) {
                const pidKey = String(rawInv.property_id).toLowerCase();
                advancesByPropMap.set(pidKey, (advancesByPropMap.get(pidKey) || 0) + valAbono);
              } else if (tl.description) {
                for (const p of properties) {
                  if (tl.description.includes(`Unidad ${p.code}`) || (p.name && tl.description.includes(p.name)) || (p.code && tl.description.includes(`- ${p.code}`))) {
                    const pidKey = String(p.id).toLowerCase();
                    advancesByPropMap.set(pidKey, (advancesByPropMap.get(pidKey) || 0) + valAbono);
                    break;
                  }
                }
              }
            }
          } else if (tl.description) {
            // Fallback por descripción explícita de unidad (ej: "Unidad 2603" o "Apartamento. B-603")
            for (const p of properties) {
              if (tl.description.includes(`Unidad ${p.code}`) || (p.name && tl.description.includes(p.name)) || (p.code && tl.description.includes(`- ${p.code}`))) {
                const pidKey = String(p.id).toLowerCase();
                advancesByPropMap.set(pidKey, (advancesByPropMap.get(pidKey) || 0) + valAbono);
                break;
              }
            }
          }
        }
      }

      // Obtener saldos a favor adicionales en cuentas 28% si existieren
      try {
        const ant28Lines = await pb.listAll("tx_lines", {
          filter: `account_id.code ~ "28%" && tx_id.date <= "${refDate}" && (tx_id.status = "posted" || tx_id.status = "active")`,
          expand: "account_id",
          perPage: 500
        }).catch(() => []);
        for (const al of (ant28Lines || [])) {
          const rawRef = String(al.cross_doc_ref || "").trim();
          let pId = "";
          if (rawRef.startsWith("ANT-")) {
            pId = rawRef.substring(4);
          } else if (rawRef.startsWith("ANTICIPO-")) {
            pId = rawRef.split("-").slice(2).join("-");
          }
          const net = (Number(al.credit) || 0) - (Number(al.debit) || 0);
          if (pId && net > 0) {
            const pidKey = pId.toLowerCase();
            advancesByPropMap.set(pidKey, (advancesByPropMap.get(pidKey) || 0) + net);
          }
        }
      } catch (_) { }

      // Ordenar facturas cronológicamente para aplicación FIFO estricta de pagos y anticipos
      invoices.sort((a, b) => {
        const dA = String(a.date || a.created || "");
        const dB = String(b.date || b.created || "");
        return dA.localeCompare(dB) || String(a.number || "").localeCompare(String(b.number || ""));
      });

      const rows = [];
      for (const inv of invoices) {
        const prop = propById.get(String(inv.property_id || '').toLowerCase());
        const owner = prop?.expand?.owner_id;
        const invLines = linesByInvoiceId.get(inv.id) || [];

        const invNumber = String(inv.number || "").trim().toUpperCase();
        const fechaDoc = String(inv.date || inv.created || "").slice(0, 10);
        const venc = String(inv.due_date || "").slice(0, 10);
        const diasMoraRaw = this.calculateDaysOverdue(inv.due_date, cutoffDate);

        // Control de abono general para distribuir entre líneas
        let generalAbono = abonosMap.get(invNumber) || 0;

        // Saldo a favor de anticipos disponible para esta unidad (FIFO)
        const pIdKey = String(inv.property_id || "").toLowerCase();
        let propAdvancePool = advancesByPropMap.get(pIdKey) || 0;

        for (const line of invLines) {
          const originalAmount = Number(line.amount || 0);

          // 1. Intentar abono específico por concepto (ej: CF-001-ADMIN)
          const cCode = String(line.expand?.concept_id?.code || "").trim().toUpperCase();
          const normDesc = String(line.description || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
          const isMora = cCode === "MORA" || normDesc.includes("interes") || normDesc.includes("mora");
          const conceptCode = (cCode || (isMora ? "MORA" : (normDesc.includes("admin") ? "ADM" : "GEN"))).toUpperCase();
          const specificRef = `${invNumber}-${conceptCode}`;
          let abonoAplicado = abonosMap.get(specificRef) || 0;

          // 2. Si hay abono general remanente, aplicarlo a esta línea
          if (generalAbono > 0) {
            const porAplicar = Math.min(generalAbono, Math.max(0, originalAmount - abonoAplicado));
            abonoAplicado += porAplicar;
            generalAbono -= porAplicar;
          }

          // Si el abono acumulado excede el valor de la línea (sobrepago),
          // el excedente alimenta la bolsa de anticipos (propAdvancePool) de la unidad
          if (abonoAplicado > originalAmount) {
            const surplus = abonoAplicado - originalAmount;
            abonoAplicado = originalAmount;
            propAdvancePool += surplus;
            advancesByPropMap.set(pIdKey, propAdvancePool);
          }

          let currentBalance = originalAmount - abonoAplicado;

          // 3. Si hay anticipo disponible para la unidad, amortizar FIFO en la línea
          if (propAdvancePool > 0 && currentBalance > 0) {
            const porAmortizar = Math.min(propAdvancePool, currentBalance);
            currentBalance -= porAmortizar;
            abonoAplicado += porAmortizar;
            propAdvancePool -= porAmortizar;
            advancesByPropMap.set(pIdKey, propAdvancePool);
          }

          let estado = "por_vencer";
          if (currentBalance < 1) {
            estado = "cancelado";
          } else if (inv.status === "draft") {
            estado = "borrador";
          } else if (diasMoraRaw >= 0) {
            estado = "vencido";
          }

          const rawConcepto = line.expand?.concept_id?.name || line.description || line.account_code || "Concepto";
          const normalizedConcepto = this.normalizePhCarteraConceptLabel(rawConcepto);
          const normalizedConceptId = line.concept_id
            ? String(line.concept_id)
            : String(normalizedConcepto || line.account_code || "OTROS").toUpperCase();

          rows.push({
            invoice: inv,
            line,
            amount: currentBalance, // Saldo para el reporte
            originalAmount: originalAmount, // Valor base inicial
            abono: abonoAplicado, // Valor pagado
            saldoAnticipo: 0,
            plazoDias: 0,
            diasMora: Math.max(0, diasMoraRaw),
            diasMoraRaw,
            fechaDoc,
            dueDate: venc,
            estado,
            propertyId: inv.property_id,
            propertyCode: String(prop?.code || ""),
            propertyName: String(prop?.name || ""),
            ownerId: String(prop?.owner_id || owner?.id || ""),
            ownerName: String(owner?.name || "").trim(),
            ownerDoc: String(owner?.doc_number || "").trim(),
            conceptoId: normalizedConceptId,
            concepto: normalizedConcepto,
          });
        }

        // Si quedó saldo de anticipo o abono libre para la unidad, se guarda en el pool
        if (generalAbono > 0) {
          propAdvancePool += generalAbono;
        }
        advancesByPropMap.set(pIdKey, propAdvancePool);
      }

      // 4. Incorporar saldos a favor (anticipos no absorbidos en cuenta 134595)
      // Se unifican directamente bajo el concepto 'Cuota de administración' (ADM)
      const admConceptId = allInvLines.find(l => {
        const norm = String(l.description || l.expand?.concept_id?.name || '').toLowerCase();
        return norm.includes('administra');
      })?.concept_id || 'CUOTA DE ADMINISTRACION';

      for (const [pIdKey, remAdvance] of advancesByPropMap.entries()) {
        if (remAdvance > 0.01) {
          if (propertyId && String(propertyId).toLowerCase() !== pIdKey) {
            continue;
          }
          const prop = propById.get(pIdKey) || properties.find((p: any) => String(p.id).toLowerCase() === pIdKey);
          const owner = prop?.expand?.owner_id;

          rows.push({
            invoice: {
              id: `ADV-${pIdKey}`,
              number: 'ANTICIPO',
              period: 'Anticipo',
              status: 'posted',
              total: 0,
            },
            line: {
              description: 'Anticipo Cuota de Administración',
            },
            amount: -remAdvance, // Saldo a favor acreedor (negativo)
            originalAmount: 0,
            abono: remAdvance,
            saldoAnticipo: remAdvance,
            diasMora: 0,
            diasMoraRaw: -1,
            fechaDoc: cutoffDate || new Date().toISOString().slice(0, 10),
            dueDate: '',
            estado: 'saldo_a_favor',
            propertyId: prop?.id || pIdKey,
            propertyCode: String(prop?.code || ''),
            propertyName: String(prop?.name || ''),
            ownerId: String(prop?.owner_id || owner?.id || ''),
            ownerName: String(owner?.name || '').trim(),
            ownerDoc: String(owner?.doc_number || '').trim(),
            conceptoId: admConceptId,
            concepto: 'Cuota de administración',
          });
        }
      }

      return { invoices, rows };
    })();

    this._phCarteraInFlight.set(cacheKey, fetchPromise);
    try {
      const result = await fetchPromise;
      this._phCarteraCache.set(cacheKey, { timestamp: Date.now(), data: result });
      return result;
    } finally {
      this._phCarteraInFlight.delete(cacheKey);
    }
  },

  /**
   * Cartera consolidada por concepto de una unidad.
   * Retorna: [{concepto, conceptoId, totalVencido, totalPorVencer, totalCancelado, totalPendiente, diasMoraMax}]
   */
  async getPhCarteraByUnit(propertyId, fromPeriod = '', toPeriod = '') {
    const { rows } = await this._getPhCarteraDataset(propertyId, fromPeriod, toPeriod);
    const cartera = {};
    for (const r of rows) {
      if (!cartera[r.conceptoId]) {
        cartera[r.conceptoId] = {
          conceptoId: r.conceptoId,
          concepto: r.concepto,
          totalVencido: 0,
          totalPorVencer: 0,
          totalCancelado: 0,
          totalPendiente: 0,
          diasMoraMax: 0,
        };
      }
      if (r.estado === 'cancelado') {
        cartera[r.conceptoId].totalCancelado += r.amount;
      } else if (r.estado === 'vencido') {
        cartera[r.conceptoId].totalVencido += r.amount;
        cartera[r.conceptoId].totalPendiente += r.amount;
        cartera[r.conceptoId].diasMoraMax = Math.max(cartera[r.conceptoId].diasMoraMax, r.diasMora);
      } else {
        cartera[r.conceptoId].totalPorVencer += r.amount;
        cartera[r.conceptoId].totalPendiente += r.amount;
      }
    }
    return Object.values(cartera).sort((a, b) => String(a.concepto).localeCompare(String(b.concepto), 'es'));
  },

  /**
   * Partidas por concepto (fila individual por linea de factura).
   * opts: { conceptoId?: string, estado?: 'all'|'por_vencer'|'vencido'|'cancelado'|'borrador' }
   */
  async getPhCarteraOpenParties(propertyId, fromPeriod = '', toPeriod = '', opts = {}) {
    const { rows } = await this._getPhCarteraDataset(propertyId, fromPeriod, toPeriod);
    const conceptoFilter = String(opts.conceptoId || '').trim();
    const estadoFilter = String(opts.estado || 'all').trim();
    const parties = rows
      .filter((r) => !conceptoFilter || String(r.conceptoId) === conceptoFilter)
      .filter((r) => estadoFilter === 'all' || r.estado === estadoFilter)
      .map((r) => ({
        invoiceId: r.invoice.id,
        invoiceNumber: r.invoice.number,
        periodo: r.invoice.period,
        propertyId: r.propertyId,
        propertyCode: r.propertyCode,
        propertyName: r.propertyName,
        ownerId: r.ownerId,
        ownerName: r.ownerName,
        ownerDoc: r.ownerDoc,
        concepto: r.concepto,
        conceptoId: r.conceptoId,
        amount: r.amount,
        fechaDoc: r.fechaDoc,
        plazoDias: r.plazoDias,
        dueDate: r.dueDate,
        diasMora: r.diasMora,
        diasMoraRaw: r.diasMoraRaw,
        saldoAnticipo: r.saldoAnticipo,
        estado: r.estado,
      }))
      .sort((a, b) => {
        const u = String(a.propertyCode || '').localeCompare(String(b.propertyCode || ''));
        if (u !== 0) return u;
        const p = String(a.periodo || '').localeCompare(String(b.periodo || ''));
        if (p !== 0) return p;
        return String(a.invoiceNumber || '').localeCompare(String(b.invoiceNumber || ''));
      });
    return parties;
  },

  /**
   * Partidas abiertas de cartera PH filtradas por Tercero / Copropietario (para abonos por concepto).
   */
  async getPhCarteraOpenPartiesByThird(thirdId, toPeriod = '', opts: any = {}) {
    const safeThirdId = String(thirdId || '').trim();
    if (!safeThirdId) return [];

    // 1. Obtener propiedades vinculadas al propietario
    let propIds = new Set<string>();
    try {
      const props = await pb.listAll('ph_properties', {
        filter: `owner_id="${pb.escapeFilterValue(safeThirdId)}"`,
      });
      (props || []).forEach((p: any) => propIds.add(p.id));
    } catch (_) { }

    // 2. Obtener dataset de cartera para estas propiedades o por owner_id
    let allRows: any[] = [];
    if (propIds.size > 0) {
      for (const pid of propIds) {
        try {
          const { rows } = await this._getPhCarteraDataset(pid, '', toPeriod);
          if (rows && rows.length) allRows.push(...rows);
        } catch (_) { }
      }
    } else {
      const { rows } = await this._getPhCarteraDataset('', '', toPeriod);
      allRows = (rows || []).filter((r: any) => r.ownerId === safeThirdId);
    }

    const conceptoFilter = String(opts.conceptoId || '').trim();
    const estadoFilter = String(opts.estado || 'all').trim();

    const parties = allRows
      .filter((r: any) => !conceptoFilter || String(r.conceptoId) === conceptoFilter)
      .filter((r: any) => estadoFilter === 'all' || r.estado === estadoFilter)
      .filter((r: any) => r.estado !== 'cancelado' && r.estado !== 'borrador' && Number(r.amount || 0) > 0.01)
      .map((r: any) => {
        const cCode = String(r.line?.expand?.concept_id?.code || '').trim().toUpperCase();
        const normDesc = String(r.line?.description || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const isMora = cCode === 'MORA' || normDesc.includes('interes') || normDesc.includes('mora');
        const conceptCode = (cCode || (isMora ? 'MORA' : (normDesc.includes('admin') ? 'ADM' : (normDesc.includes('extra') ? 'EXT' : 'GEN')))).toUpperCase();
        const specificRef = `${r.invoice.number}-${conceptCode}`;

        return {
          invoiceId: r.invoice.id,
          invoiceNumber: r.invoice.number,
          periodo: r.invoice.period,
          propertyId: r.propertyId,
          propertyCode: r.propertyCode,
          propertyName: r.propertyName,
          ownerId: r.ownerId,
          ownerName: r.ownerName,
          ownerDoc: r.ownerDoc,
          concepto: r.concepto,
          conceptoId: r.conceptoId,
          conceptCode: conceptCode,
          crossDocRef: specificRef,
          amount: Number(r.amount || 0),
          originalAmount: Number(r.originalAmount || 0),
          abono: Number(r.abono || 0),
          saldoAnticipo: Number(r.saldoAnticipo || 0),
          fechaDoc: r.fechaDoc,
          plazoDias: r.plazoDias,
          dueDate: r.dueDate,
          diasMora: r.diasMora,
          estado: r.estado,
          lineId: r.line?.id || '',
        };
      })
      .sort((a: any, b: any) => {
        const p = String(a.periodo || '').localeCompare(String(b.periodo || ''));
        if (p !== 0) return p;
        return String(a.invoiceNumber || '').localeCompare(String(b.invoiceNumber || ''));
      });

    return parties;
  },

  /**
   * Control de integridad para cartera PH de una unidad.
   * Verifica cuadre global y diferencias por factura (total factura vs suma de lineas).
   */
  /**
   * Consulta ultra-optimizada de todo el paquete de Cartera PH en una sola pasada.
   * Elimina consultas redundantes y procesa en memoria:
   * 1) Partidas abiertas (openParties)
   * 2) Saldos consolidados por concepto (cartera)
   * 3) Integridad operativa (integrity)
   * 4) Integridad contable del sistema (sysIntegrity)
   */
  async getPhCarteraBundle(propertyId = '', fromPeriod = '', toPeriod = '', opts: any = {}) {
    const forceRefresh = !!opts.forceRefresh;
    if (forceRefresh) {
      this.clearPhCarteraCache();
    }

    const [dataset, sysIntegrity] = await Promise.all([
      this._getPhCarteraDataset(propertyId, fromPeriod, toPeriod, forceRefresh),
      this.getPhSystemIntegrity(toPeriod).catch(() => null),
    ]);

    const { invoices, rows } = dataset;

    // 1. Cartera agrupada por concepto
    const carteraMap: Record<string, any> = {};
    for (const r of rows) {
      if (!carteraMap[r.conceptoId]) {
        carteraMap[r.conceptoId] = {
          conceptoId: r.conceptoId,
          concepto: r.concepto,
          totalVencido: 0,
          totalPorVencer: 0,
          totalCancelado: 0,
          totalPendiente: 0,
          diasMoraMax: 0,
        };
      }
      if (r.estado === 'cancelado') {
        carteraMap[r.conceptoId].totalCancelado += r.amount;
      } else if (r.estado === 'vencido') {
        carteraMap[r.conceptoId].totalVencido += r.amount;
        carteraMap[r.conceptoId].totalPendiente += r.amount;
        carteraMap[r.conceptoId].diasMoraMax = Math.max(carteraMap[r.conceptoId].diasMoraMax, r.diasMora);
      } else {
        carteraMap[r.conceptoId].totalPorVencer += r.amount;
        carteraMap[r.conceptoId].totalPendiente += r.amount;
      }
    }
    const cartera = Object.values(carteraMap).sort((a: any, b: any) => String(a.concepto).localeCompare(String(b.concepto), 'es'));

    // 2. Open parties completas
    const openParties = rows.map((r: any) => ({
      invoiceId: r.invoice?.id,
      invoiceNumber: r.invoice?.number,
      periodo: r.invoice?.period,
      propertyId: r.propertyId,
      propertyCode: r.propertyCode,
      propertyName: r.propertyName,
      ownerId: r.ownerId,
      ownerName: r.ownerName,
      ownerDoc: r.ownerDoc,
      concepto: r.concepto,
      conceptoId: r.conceptoId,
      amount: r.amount,
      fechaDoc: r.fechaDoc,
      plazoDias: r.plazoDias,
      dueDate: r.dueDate,
      diasMora: r.diasMora,
      diasMoraRaw: r.diasMoraRaw,
      saldoAnticipo: r.saldoAnticipo,
      estado: r.estado,
    })).sort((a: any, b: any) => {
      const u = String(a.propertyCode || '').localeCompare(String(b.propertyCode || ''));
      if (u !== 0) return u;
      const p = String(a.periodo || '').localeCompare(String(b.periodo || ''));
      if (p !== 0) return p;
      return String(a.invoiceNumber || '').localeCompare(String(b.invoiceNumber || ''));
    });

    // 3. Integridad operativa
    const totals = {
      invoices: invoices.length,
      lines: rows.length,
      totalFacturas: 0,
      totalOriginalLines: 0,
      totalPendiente: 0,
      totalCancelado: 0,
      totalAbonosParciales: 0,
      totalRecaudado: 0,
      diferenciaGlobal: 0,
      totalLineas: 0,
    };
    for (const inv of invoices) totals.totalFacturas += Number(inv.total || 0);
    for (const r of rows) {
      if (r.estado === 'saldo_a_favor') continue;
      totals.totalOriginalLines += Number(r.originalAmount || 0);
      totals.totalLineas += Number(r.amount || 0);
      const abono = Number(r.abono || 0);
      if (r.estado === 'cancelado') {
        totals.totalCancelado += abono > 0 ? abono : Number(r.originalAmount || 0);
      } else {
        totals.totalPendiente += Number(r.amount || 0);
        if (abono > 0) totals.totalAbonosParciales += abono;
      }
    }
    totals.totalFacturas = Math.round(totals.totalFacturas * 100) / 100;
    totals.totalOriginalLines = Math.round(totals.totalOriginalLines * 100) / 100;
    totals.totalCancelado = Math.round(totals.totalCancelado * 100) / 100;
    totals.totalAbonosParciales = Math.round(totals.totalAbonosParciales * 100) / 100;
    totals.totalRecaudado = Math.round((totals.totalCancelado + totals.totalAbonosParciales) * 100) / 100;
    totals.totalPendiente = Math.round(totals.totalPendiente * 100) / 100;
    totals.totalLineas = Math.round(totals.totalLineas * 100) / 100;
    totals.diferenciaGlobal = Math.round((totals.totalFacturas - totals.totalOriginalLines) * 100) / 100;

    const byInvoice: Record<string, any> = {};
    for (const r of rows) {
      if (r.estado === 'saldo_a_favor') continue;
      const id = r.invoice?.id;
      if (!id) continue;
      if (!byInvoice[id]) {
        byInvoice[id] = {
          invoiceId: id,
          number: r.invoice?.number,
          period: r.invoice?.period,
          status: r.invoice?.status,
          totalFactura: Number(r.invoice?.total || 0),
          totalOriginalLines: 0,
          diferencia: 0,
        };
      }
      byInvoice[id].totalOriginalLines += Number(r.originalAmount || 0);
    }

    const mismatches = Object.values(byInvoice)
      .map((m: any) => {
        m.diferencia = Math.round((m.totalFactura - (m.totalOriginalLines || 0)) * 100) / 100;
        return m;
      })
      .filter((m: any) => Math.abs(m.diferencia) > 1)
      .sort((a: any, b: any) => Math.abs(b.diferencia) - Math.abs(a.diferencia));

    const integrity = {
      totals,
      mismatches,
      isBalanced: Math.abs(totals.diferenciaGlobal) <= 1 && mismatches.length === 0,
    };

    return {
      openParties,
      cartera,
      integrity,
      sysIntegrity,
    };
  },

  async getPhCarteraIntegrity(propertyId, fromPeriod = '', toPeriod = '') {
    const { invoices, rows } = await this._getPhCarteraDataset(propertyId, fromPeriod, toPeriod);
    const totals = {
      invoices: invoices.length,
      lines: rows.length,
      totalFacturas: 0,
      totalOriginalLines: 0,
      totalPendiente: 0,
      totalCancelado: 0,
      totalAbonosParciales: 0,
      totalRecaudado: 0,
      diferenciaGlobal: 0,
      totalLineas: 0,
    };

    for (const inv of invoices) totals.totalFacturas += Number(inv.total || 0);
    for (const r of rows) {
      if (r.estado === 'saldo_a_favor') continue;
      totals.totalOriginalLines += Number(r.originalAmount || 0);
      totals.totalLineas += Number(r.amount || 0);
      const abono = Number(r.abono || 0);
      if (r.estado === 'cancelado') {
        totals.totalCancelado += abono > 0 ? abono : Number(r.originalAmount || 0);
      } else {
        totals.totalPendiente += Number(r.amount || 0);
        if (abono > 0) {
          totals.totalAbonosParciales += abono;
        }
      }
    }

    totals.totalFacturas = Math.round(totals.totalFacturas * 100) / 100;
    totals.totalOriginalLines = Math.round(totals.totalOriginalLines * 100) / 100;
    totals.totalCancelado = Math.round(totals.totalCancelado * 100) / 100;
    totals.totalAbonosParciales = Math.round(totals.totalAbonosParciales * 100) / 100;
    totals.totalRecaudado = Math.round((totals.totalCancelado + totals.totalAbonosParciales) * 100) / 100;
    totals.totalPendiente = Math.round(totals.totalPendiente * 100) / 100;
    totals.totalLineas = Math.round(totals.totalLineas * 100) / 100;

    // La integridad se chequea contra el valor ORIGINAL de las líneas
    totals.diferenciaGlobal = Math.round((totals.totalFacturas - totals.totalOriginalLines) * 100) / 100;

    const byInvoice = {};
    for (const r of rows) {
      if (r.estado === 'saldo_a_favor') continue;
      const id = r.invoice.id;
      if (!byInvoice[id]) {
        byInvoice[id] = {
          invoiceId: id,
          number: r.invoice.number,
          period: r.invoice.period,
          status: r.invoice.status,
          totalFactura: Number(r.invoice.total || 0),
          totalOriginalLines: 0,
          diferencia: 0,
        };
      }
      byInvoice[id].totalOriginalLines += Number(r.originalAmount || 0);
    }

    const mismatches = Object.values(byInvoice)
      .map((m: any) => {
        m.diferencia = Math.round((m.totalFactura - (m.totalOriginalLines || 0)) * 100) / 100;
        return m;
      })
      .filter((m: any) => Math.abs(m.diferencia) > 1)
      .sort((a: any, b: any) => Math.abs(b.diferencia) - Math.abs(a.diferencia));

    return {
      totals,
      mismatches,
      isBalanced: Math.abs(totals.diferenciaGlobal) <= 1 && mismatches.length === 0,
    };
  },

  /**
   * Auditoría de integridad contable de todo el sistema en tiempo real.
   * Valida cuadre 100% de todas las unidades habitacionales: Cartera PH vs Libro Auxiliar 13459501.
   * Si se provee cutoffDate, audita la foto exacta a esa fecha de corte.
   */
  async getPhSystemIntegrity(cutoffDate = '') {
    const url = cutoffDate
      ? `${pb.baseUrl}/api/ph/integrity-check?cutoff_date=${encodeURIComponent(cutoffDate)}`
      : `${pb.baseUrl}/api/ph/integrity-check`;
    const res = await fetch(url, {
      headers: {
        ...((pb as any).authToken ? { Authorization: `Bearer ${(pb as any).authToken}` } : {}),
      },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Error ${res.status} al verificar integridad del sistema`);
    }
    return res.json();
  },
  // -- Presupuestos (PH) -------------------------------------
  async getPhBudgets(year = null) {
    let filter = '';
    if (year) filter = `year=${Number(year)}`;
    return pb.listAll('ph_budgets', { filter, sort: '-year' });
  },

  async getPhBudgetLines(budgetId) {
    return pb.listAll('ph_budget_lines', {
      filter: `budget_id="${pb.escapeFilterValue(budgetId)}"`,
      expand: 'account_id',
    });
  },

  async savePhBudget(budget, lines) {
    let budgetId = budget.id;
    const payload = { ...budget };
    delete payload.id;
    delete payload.created;
    delete payload.updated;
    delete payload.expand;

    if (budgetId) {
      await pb.update('ph_budgets', budgetId, payload);
    } else {
      const created = await pb.create('ph_budgets', payload);
      budgetId = created.id;
    }

    // Update lines: delete all and recreate (simplest way for a local app)
    const existing = await pb.listAll('ph_budget_lines', { filter: `budget_id="${pb.escapeFilterValue(budgetId)}"` });
    for (const l of existing) await pb.delete('ph_budget_lines', l.id);

    for (const line of lines) {
      const lp = { ...line, budget_id: budgetId };
      delete lp.id;
      delete lp.expand;
      await pb.create('ph_budget_lines', lp);
    }
    return budgetId;
  },

  async getBudgetExecution(budgetId, year) {
    const lines = await this.getPhBudgetLines(budgetId);
    const startDate = `${year}-01-01`;
    const endDate = `${year}-12-31`;

    // Fetch all accounts in the database to map child sub-accounts
    const allAccounts = await this.getAccounts(false).catch(() => []);

    // Create a mapping of each budget line to its matching sub-account IDs
    const lineSubAccountMap = new Map();
    const allSubAccountIds = new Set();

    lines.forEach(l => {
      const code = l.expand?.account_id?.code;
      let matchIds = [l.account_id];
      if (code) {
        const matched = allAccounts.filter(a => a.code && a.code.startsWith(code));
        if (matched.length > 0) {
          matchIds = matched.map(a => a.id);
        }
      }
      lineSubAccountMap.set(l.id, matchIds);
      matchIds.forEach(id => allSubAccountIds.add(id));
    });

    const uniqueAccountIds = Array.from(allSubAccountIds);
    if (!uniqueAccountIds.length) return lines.map(l => ({ ...l, executed: 0, monthly_executed: new Array(12).fill(0) }));

    const accCodeMap = new Map<string, string>();
    allAccounts.forEach((a: any) => {
      if (a.id && a.code) accCodeMap.set(a.id, String(a.code).trim());
    });

    const filter = `tx_id.date >= "${startDate}" && tx_id.date <= "${endDate}" && tx_id.status="active"`;

    // Chunking en lotes de 25 para evitar error HTTP 414 URI Too Long en PocketBase
    const CHUNK_SIZE = 25;
    const txLines: any[] = [];
    for (let i = 0; i < uniqueAccountIds.length; i += CHUNK_SIZE) {
      const chunk = uniqueAccountIds.slice(i, i + CHUNK_SIZE);
      const accountFilter = chunk.map(id => `account_id="${id}"`).join(' || ');
      const fullFilter = `(${accountFilter}) && ${filter}`;
      const batch = await pb.listAll('tx_lines', { filter: fullFilter, expand: 'tx_id' }).catch(() => []);
      txLines.push(...batch);
    }

    const executionMap: Record<string, number[]> = {}; // accountId -> [jan, feb, ... dec]
    for (const tl of txLines) {
      const dStr = tl.expand?.tx_id?.date;
      if (!dStr) continue;
      const month = new Date(dStr + 'T00:00:00Z').getUTCMonth();
      if (month < 0 || month >= 12) continue;
      if (!executionMap[tl.account_id]) executionMap[tl.account_id] = new Array(12).fill(0);

      // Naturaleza contable:
      // Si la cuenta es de Ingresos (Clase 4), la ejecución es Crédito - Débito.
      // Si es de Gastos / Costos (Clase 5 o 6), la ejecución es Débito - Crédito.
      const aCode = accCodeMap.get(tl.account_id) || '';
      const isIngreso = aCode.startsWith('4');
      const val = isIngreso
        ? (Number(tl.credit) || 0) - (Number(tl.debit) || 0)
        : (Number(tl.debit) || 0) - (Number(tl.credit) || 0);

      executionMap[tl.account_id][month] += val;
    }

    return lines.map(l => {
      const matchedIds = lineSubAccountMap.get(l.id) || [l.account_id];
      const execArr = new Array(12).fill(0);

      for (const accId of matchedIds) {
        const accVals = executionMap[accId];
        if (accVals) {
          for (let m = 0; m < 12; m++) {
            execArr[m] += accVals[m];
          }
        }
      }

      const totalExec = execArr.reduce((a, b) => a + b, 0);
      return {
        ...l,
        executed: totalExec,
        monthly_executed: execArr
      };
    });
  },

  async getBudgetExecutionDetail(budgetId, year) {
    const lines = await this.getPhBudgetLines(budgetId);
    const startDate = `${year}-01-01`;
    const endDate = `${year}-12-31`;

    // Fetch all accounts in the database to map child sub-accounts
    const allAccounts = await this.getAccounts(false).catch(() => []);

    // Create a mapping of each budget line to its matching sub-account IDs
    const lineSubAccountMap = new Map();
    const allSubAccountIds = new Set();

    lines.forEach(l => {
      const code = l.expand?.account_id?.code;
      let matchIds = [l.account_id];
      if (code) {
        const matched = allAccounts.filter(a => a.code && a.code.startsWith(code));
        if (matched.length > 0) {
          matchIds = matched.map(a => a.id);
        }
      }
      lineSubAccountMap.set(l.id, matchIds);
      matchIds.forEach(id => allSubAccountIds.add(id));
    });

    const uniqueAccountIds = Array.from(allSubAccountIds);
    if (!uniqueAccountIds.length) {
      return {
        budgetLines: lines.map(l => ({ ...l, executed: 0, monthly_executed: new Array(12).fill(0) })),
        txLines: []
      };
    }

    const accCodeMap = new Map<string, string>();
    allAccounts.forEach((a: any) => {
      if (a.id && a.code) accCodeMap.set(a.id, String(a.code).trim());
    });

    const filter = `tx_id.date >= "${startDate}" && tx_id.date <= "${endDate}" && tx_id.status="active"`;

    // Chunking en lotes de 25 para evitar HTTP 414
    const CHUNK_SIZE = 25;
    const txLines: any[] = [];
    for (let i = 0; i < uniqueAccountIds.length; i += CHUNK_SIZE) {
      const chunk = uniqueAccountIds.slice(i, i + CHUNK_SIZE);
      const accountFilter = chunk.map(id => `account_id="${id}"`).join(' || ');
      const fullFilter = `(${accountFilter}) && ${filter}`;
      const batch = await pb.listAll('tx_lines', {
        filter: fullFilter,
        expand: 'tx_id,account_id,third_party_id'
      }).catch(() => []);
      txLines.push(...batch);
    }

    const executionMap: Record<string, number[]> = {}; // accountId -> [jan, feb, ... dec]
    for (const tl of txLines) {
      const dStr = tl.expand?.tx_id?.date;
      if (!dStr) continue;
      const month = new Date(dStr + 'T00:00:00Z').getUTCMonth();
      if (month < 0 || month >= 12) continue;
      if (!executionMap[tl.account_id]) executionMap[tl.account_id] = new Array(12).fill(0);

      const aCode = accCodeMap.get(tl.account_id) || '';
      const isIngreso = aCode.startsWith('4');
      const val = isIngreso
        ? (Number(tl.credit) || 0) - (Number(tl.debit) || 0)
        : (Number(tl.debit) || 0) - (Number(tl.credit) || 0);

      executionMap[tl.account_id][month] += val;
    }

    const budgetLines = lines.map(l => {
      const matchedIds = lineSubAccountMap.get(l.id) || [l.account_id];
      const execArr = new Array(12).fill(0);

      for (const accId of matchedIds) {
        const accVals = executionMap[accId];
        if (accVals) {
          for (let m = 0; m < 12; m++) {
            execArr[m] += accVals[m];
          }
        }
      }

      const totalExec = execArr.reduce((a, b) => a + b, 0);
      return {
        ...l,
        executed: totalExec,
        monthly_executed: execArr
      };
    });

    return { budgetLines, txLines };
  },

  // -- InformaciÃ³n ExÃ³gena (DIAN) ----------------------------
  async getExogenaConcepts(format = '1001') {
    return pb.listAll('exogena_concepts', { filter: `format_type="${format}"`, sort: 'code' });
  },

  async saveExogenaConcept(concept) {
    if (concept.id) return pb.update('exogena_concepts', concept.id, concept);
    return pb.create('exogena_concepts', concept);
  },

  async generateExogenaDataset(year, formatId, mappings) {
    const startDate = `${year}-01-01`;
    const endDate = `${year}-12-31`;

    const txLines = await pb.listAll('tx_lines', {
      filter: `tx_id.date >= "${startDate}" && tx_id.date <= "${endDate}" && tx_id.status="active"`,
      expand: 'tx_id,account_id,third_party_id'
    });

    const results = {};
    for (const tl of txLines) {
      const acc = tl.expand?.account_id;
      if (!acc) continue;
      const accCode = acc.code;

      // Find concept match using mappings passed from frontend
      let matchedConcept = null;
      const formatMappings = mappings[formatId] || {};
      for (const [concept, accounts] of Object.entries(formatMappings)) {
        if ((accounts as string[]).some(a => accCode.startsWith(a))) {
          matchedConcept = concept;
          break;
        }
      }

      if (!matchedConcept) continue;

      const third = tl.expand?.third_party_id;
      if (!third) continue;

      const isIvaCost = !!tl.is_iva_cost;
      const key = `${third.id}-${matchedConcept}-${accCode}-${isIvaCost ? 'COST' : 'NOCOST'}`;
      if (!results[key]) {
        results[key] = {
          third,
          conceptCode: matchedConcept,
          accountCode: accCode,
          accountName: acc.name,
          isIvaCost,
          debit: 0,
          credit: 0,
          net: 0
        };
      }

      results[key].debit += tl.debit || 0;
      results[key].credit += tl.credit || 0;
      results[key].net += (tl.debit || 0) - (tl.credit || 0);
    }

    return Object.values(results);
  },

  // â”€â”€ Pedidos y Cotizaciones â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

  /** Lista paginada de pedidos de venta */
  async getSalesOrders(opts: any = {}) {
    let { page = 1, perPage = 50, filter = '', sort = '-date' } = opts;
    if (pb.currentUser?.role === 'vendedor') {
      const uid = pb.currentUser.id;
      const sellerFilter = `(user_id="${uid}" || seller_id="${uid}")`;
      filter = filter ? `(${filter}) && ${sellerFilter}` : sellerFilter;
    }
    return pb.list('sales_orders', {
      page, perPage, filter, sort,
      expand: 'customer_id,warehouse_id,invoice_id,user_id,seller_id',
    });
  },

  /** LÃ­neas de un pedido de venta con expand de producto y cuenta */
  async getSalesOrderLines(orderId) {
    const safe = pb.escapeFilterValue(orderId);
    return pb.listAll('sales_order_lines', {
      filter: `sales_order_id="${safe}"`,
      sort: 'line_order',
      expand: 'product_id,account_id',
    });
  },

  /** Crea cabecera + lÃ­neas de pedido de venta en estado pendiente */
  async createSalesOrder(header, lines) {
    let subtotal = 0, ivaTot = 0;
    for (const l of lines) {
      subtotal += l.subtotal || 0;
      ivaTot += l.iva_amount || 0;
    }
    const discountAmt = Number(header.discount_amount || 0);
    const total = subtotal - discountAmt + ivaTot;

    // Obtener consecutivo según tipo
    let orderNum = header.number;
    const isQuotation = header.order_type === 'COTIZACION' || (orderNum && String(orderNum).startsWith('COT-'));
    if (!orderNum || orderNum === 'AUTO' || orderNum === 'COT-AUTO' || orderNum === 'PED-AUTO') {
      orderNum = isQuotation ? await this.nextQuotationConsecutive() : await this.nextOrderConsecutive();
    }

    const order = await pb.create('sales_orders', {
      ...header,
      number: orderNum,
      subtotal,
      iva_total: ivaTot,
      total,
      status: 'pending',
      user_id: pb.currentUser?.id
    });

    for (let i = 0; i < lines.length; i++) {
      await pb.create('sales_order_lines', {
        sales_order_id: order.id,
        line_order: i + 1,
        ...lines[i],
      });
    }
    await this.logAudit('CREATE', 'SalesOrder', order.id, `Pedido creado ${order.number}`);
    return order;
  },

  /** Actualiza cabecera + lÃ­neas de un pedido de venta pendiente */
  async updateSalesOrder(orderId, header, lines) {
    let subtotal = 0, ivaTot = 0;
    for (const l of lines) {
      subtotal += l.subtotal || 0;
      ivaTot += l.iva_amount || 0;
    }
    const discountAmt = Number(header.discount_amount || 0);
    const total = subtotal - discountAmt + ivaTot;

    await pb.update('sales_orders', orderId, {
      ...header,
      subtotal,
      iva_total: ivaTot,
      total,
    });

    // Eliminar lÃ­neas viejas
    const oldLines = await pb.listAll('sales_order_lines', { filter: `sales_order_id="${pb.escapeFilterValue(orderId)}"` });
    for (const l of oldLines) {
      await pb.delete('sales_order_lines', l.id);
    }

    // Crear lÃ­neas nuevas
    for (let i = 0; i < lines.length; i++) {
      await pb.create('sales_order_lines', {
        sales_order_id: orderId,
        line_order: i + 1,
        ...lines[i],
      });
    }

    await this.logAudit('UPDATE', 'SalesOrder', orderId, `Pedido actualizado ${header.number || ''}`);
    return pb.get('sales_orders', orderId);
  },

  /** Anula un pedido de venta cambiando su estado a cancelled */
  async cancelSalesOrder(orderId, reason = '') {
    const order = await pb.get('sales_orders', orderId);
    if (order.status !== 'pending') {
      throw new Error(`Solo se pueden anular pedidos en estado Pendiente. Estado actual: ${order.status}`);
    }
    await pb.update('sales_orders', orderId, { status: 'cancelled' });
    await this.logAudit('VOID', 'SalesOrder', orderId, `Pedido anulado ${order.number} | Motivo: ${reason}`);
    return pb.get('sales_orders', orderId);
  },

  /** Obtiene y avanza el siguiente consecutivo de pedido */
  async nextOrderConsecutive() {
    let currentConsecutive = 0;
    let recordId = "";
    try {
      const res = await pb.list('settings', { filter: 'key="order_consecutive"', perPage: 1 });
      if (res.items && res.items.length) {
        currentConsecutive = parseInt(res.items[0].value || '0', 10);
        recordId = res.items[0].id;
      }
    } catch (_) { }

    // Fallback: calcular a partir del mayor número en sales_orders si settings no es accesible
    if (currentConsecutive === 0) {
      try {
        const lastOrders = await pb.list('sales_orders', { sort: '-created', perPage: 1 });
        if (lastOrders.items && lastOrders.items.length) {
          const lastNumStr = String(lastOrders.items[0].number || '').replace(/\D/g, '');
          currentConsecutive = parseInt(lastNumStr || '0', 10);
        }
      } catch (_) { }
    }

    const next = currentConsecutive + 1;
    const nextStr = String(next);

    try {
      if (recordId) {
        await pb.update('settings', recordId, { value: nextStr });
      } else {
        await pb.create('settings', { key: 'order_consecutive', value: nextStr });
      }
    } catch (_) {
      // Ignorar si el rol vendedor no tiene permisos de escritura en la colección settings
    }

    return `PED-${String(next).padStart(8, '0')}`;
  },

  /** Obtiene y avanza el siguiente consecutivo de cotización */
  async nextQuotationConsecutive() {
    let currentConsecutive = 0;
    let recordId = "";
    try {
      const res = await pb.list('settings', { filter: 'key="quotation_consecutive"', perPage: 1 });
      if (res.items && res.items.length) {
        currentConsecutive = parseInt(res.items[0].value || '0', 10);
        recordId = res.items[0].id;
      }
    } catch (_) { }

    // Fallback: calcular a partir del mayor número de cotizaciones
    if (currentConsecutive === 0) {
      try {
        const lastQuotes = await pb.list('sales_orders', { filter: 'number ~ "COT-"', sort: '-created', perPage: 1 });
        if (lastQuotes.items && lastQuotes.items.length) {
          const lastNumStr = String(lastQuotes.items[0].number || '').replace(/\D/g, '');
          currentConsecutive = parseInt(lastNumStr || '0', 10);
        }
      } catch (_) { }
    }

    const next = currentConsecutive + 1;
    const nextStr = String(next);

    try {
      if (recordId) {
        await pb.update('settings', recordId, { value: nextStr });
      } else {
        await pb.create('settings', { key: 'quotation_consecutive', value: nextStr });
      }
    } catch (_) { }

    return `COT-${String(next).padStart(8, '0')}`;
  },

  // ── GESTIÓN DE COTIZACIONES COMERCIALES (INDEPENDIENTE) ─────────────────
  async getQuotations({ page = 1, perPage = 100, filter = '', sort = '-date,-created' }: any = {}) {
    return await pb.list('quotations', {
      page,
      perPage,
      filter,
      sort,
      expand: 'customer_id,seller_id,user_id,sales_order_id,invoice_id,deal_id'
    });
  },

  async getQuotation(id: string) {
    return await pb.get('quotations', id, {
      expand: 'customer_id,seller_id,user_id,sales_order_id,invoice_id,deal_id'
    });
  },

  async getQuotationLines(quotationId: string) {
    return await pb.listAll('quotation_lines', {
      filter: `quotation_id="${pb.escapeFilterValue(quotationId)}"`,
      sort: 'line_order',
      expand: 'product_id'
    });
  },

  async createQuotation(header: any, lines: any[]) {
    let subtotal = 0, ivaTot = 0;
    for (const l of lines) {
      subtotal += Number(l.subtotal || 0);
      ivaTot += Number(l.iva_amount || 0);
    }
    const discountAmt = Number(header.discount_amount || 0);
    const total = subtotal - discountAmt + ivaTot;

    let quoteNum = header.number;
    if (!quoteNum || quoteNum === 'AUTO' || quoteNum === 'COT-AUTO') {
      quoteNum = await this.nextQuotationConsecutive();
    }

    const quotation = await pb.create('quotations', {
      ...header,
      number: quoteNum,
      subtotal,
      iva_total: ivaTot,
      total,
      status: header.status || 'draft',
      user_id: pb.currentUser?.id
    });

    for (let i = 0; i < lines.length; i++) {
      await pb.create('quotation_lines', {
        quotation_id: quotation.id,
        line_order: i + 1,
        ...lines[i],
      });
    }

    await this.logAudit('CREATE', 'Quotation', quotation.id, `Cotización creada ${quotation.number}`);
    return quotation;
  },

  async updateQuotation(quotationId: string, header: any, lines: any[]) {
    let subtotal = 0, ivaTot = 0;
    for (const l of lines) {
      subtotal += Number(l.subtotal || 0);
      ivaTot += Number(l.iva_amount || 0);
    }
    const discountAmt = Number(header.discount_amount || 0);
    const total = subtotal - discountAmt + ivaTot;

    await pb.update('quotations', quotationId, {
      ...header,
      subtotal,
      iva_total: ivaTot,
      total,
    });

    const oldLines = await pb.listAll('quotation_lines', { filter: `quotation_id="${pb.escapeFilterValue(quotationId)}"` });
    for (const l of oldLines) {
      await pb.delete('quotation_lines', l.id);
    }

    for (let i = 0; i < lines.length; i++) {
      await pb.create('quotation_lines', {
        quotation_id: quotationId,
        line_order: i + 1,
        ...lines[i],
      });
    }

    await this.logAudit('UPDATE', 'Quotation', quotationId, `Cotización actualizada ${header.number || quotationId}`);
    return await this.getQuotation(quotationId);
  },

  async deleteQuotation(quotationId: string) {
    const quote = await pb.get('quotations', quotationId).catch(() => null);
    const oldLines = await pb.listAll('quotation_lines', { filter: `quotation_id="${pb.escapeFilterValue(quotationId)}"` });
    for (const l of oldLines) {
      await pb.delete('quotation_lines', l.id);
    }
    const res = await pb.delete('quotations', quotationId);
    await this.logAudit('DELETE', 'Quotation', quotationId, `Cotización eliminada ${quote?.number || quotationId}`);
    return res;
  },

  async convertQuotationToOrder(quotationId: string) {
    const quote = await this.getQuotation(quotationId);
    const quoteLines = await this.getQuotationLines(quotationId);

    const orderLines = quoteLines.map((ql: any) => ({
      product_id: ql.product_id,
      description: ql.description,
      item_notes: ql.item_notes || '',
      qty: ql.qty,
      unit_price: ql.unit_price,
      iva_rate: ql.iva_rate,
      iva_amount: ql.iva_amount,
      discount_pct: ql.discount_pct || 0,
      subtotal: ql.subtotal,
      total: ql.total,
    }));

    const orderHeader = {
      customer_id: quote.customer_id,
      seller_id: quote.seller_id,
      warehouse_id: quote.warehouse_id || '',
      date: new Date().toISOString().slice(0, 10),
      notes: `Generado desde Cotización ${quote.number}. ${quote.notes || ''}`.trim(),
      order_type: 'PEDIDO',
      discount_amount: quote.discount_amount || 0,
    };

    const newOrder = await this.createSalesOrder(orderHeader, orderLines);

    await pb.update('quotations', quotationId, {
      sales_order_id: newOrder.id,
      status: 'converted_order',
    });

    await this.logAudit('CONVERT', 'Quotation', quotationId, `Cotización ${quote.number} convertida a Pedido ${newOrder.number}`);
    return newOrder;
  },

  // ── MÉTODOS WHATSAPP AUTOMATIZADO (OPENWA) ──────────────────────────
  async getWhatsAppStatus() {
    try {
      const res = await fetch(`${pb.baseUrl}/api/whatsapp/status`, {
        headers: pb.headers()
      });
      return await res.json();
    } catch (err: any) {
      return { connected: false, status: 'DISCONNECTED', error: err.message };
    }
  },

  async getWhatsAppQr() {
    try {
      const res = await fetch(`${pb.baseUrl}/api/whatsapp/qr`, {
        headers: pb.headers()
      });
      return await res.json();
    } catch (err: any) {
      return { qr: null, error: err.message };
    }
  },

  async initWhatsApp(force = false) {
    const res = await fetch(`${pb.baseUrl}/api/whatsapp/init`, {
      method: 'POST',
      headers: { ...pb.headers(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ force })
    });
    return await res.json();
  },

  async logoutWhatsApp() {
    const res = await fetch(`${pb.baseUrl}/api/whatsapp/logout`, {
      method: 'POST',
      headers: pb.headers()
    });
    return await res.json();
  },

  async sendPdfViaWhatsApp(phone: string, filename: string, caption: string, pdfBase64: string) {
    const res = await fetch(`${pb.baseUrl}/api/whatsapp/send-pdf`, {
      method: 'POST',
      headers: { ...pb.headers(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone, filename, caption, pdfBase64 })
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || errData.message || 'Error en el servidor al enviar documento por WhatsApp');
    }
    return await res.json();
  },

  /** Elimina borrador de factura de venta y restablece pedidos asociados */
  async deleteInvoiceDraft(invoiceId) {
    const inv = await pb.get('invoices', invoiceId);
    if (inv.status !== 'draft') throw new Error('Solo se pueden eliminar facturas en estado Borrador.');
    await this.releaseReservationsByInvoice(invoiceId, `eliminar borrador de factura ${inv.number}`).catch(() => { });
    if (inv.sales_order_id) {
      await pb.update('sales_orders', inv.sales_order_id, {
        status: 'pending',
        invoice_id: null,
        has_pending_delivery: false,
        fulfillment_status: 'SIN_GESTION',
      });
      await this.logAudit('UPDATE_STATUS', 'SalesOrder', inv.sales_order_id, `Pedido devuelto a pendiente por eliminaciÃ³n de borrador de factura`);
    }
    // Eliminar lÃ­neas de factura
    const lines = await this.getInvoiceLines(invoiceId);
    for (const l of lines) {
      await pb.delete('invoice_lines', l.id);
    }
    // Eliminar cabecera
    await pb.delete('invoices', invoiceId);
    await this.logAudit('DELETE', 'Invoice', invoiceId, `Eliminado borrador de factura ${inv.number}`);
  },

  // ── Órdenes de Compra (PO) ──────────────────────────────────────────

  /** Lista paginada de órdenes de compra */
  async getPurchaseOrders(opts: any = {}) {
    let { page = 1, perPage = 50, filter = '', sort = '-date' } = opts;
    // Sanitizar sort para evitar 400 si se envía un campo inexistente como 'created'
    if (typeof sort === 'string' && sort.includes('created')) {
      sort = sort.replace(/,?-?created,?/g, '').replace(/^,|,$/g, '') || '-date';
    }
    return pb.list('purchase_orders', {
      page, perPage, filter, sort,
      expand: 'supplier_id,warehouse_id,invoice_id,user_id',
    });
  },

  /** Líneas de una orden de compra con expand de producto */
  async getPurchaseOrderLines(orderId: string) {
    const safe = pb.escapeFilterValue(orderId);
    return pb.listAll('purchase_order_lines', {
      filter: `purchase_order_id="${safe}"`,
      sort: 'line_order',
      expand: 'product_id',
    });
  },

  /** Configuración de consecutivo de órdenes de compra */
  async getPurchaseOrderConfig() {
    try {
      const raw = await this.getSetting('purchase_order_settings_v1');
      if (raw) return JSON.parse(raw);
    } catch (_) { }
    return { prefix: 'OC', next_number: 1, padding: 4 };
  },

  async savePurchaseOrderConfig(cfg: { prefix: string; next_number: number; padding: number }) {
    await this.setSetting('purchase_order_settings_v1', JSON.stringify(cfg));
  },

  /** Obtiene y avanza el consecutivo de orden de compra */
  async nextPurchaseOrderConsecutive() {
    let cfg = await this.getPurchaseOrderConfig();
    const prefix = (cfg.prefix || 'OC').trim().toUpperCase();
    const padding = Math.max(1, Number(cfg.padding) || 4);
    let nextNum = Math.max(1, Number(cfg.next_number) || 1);

    // Fallback: si el consecutivo es 1, verificar si ya existen órdenes para no colisionar
    if (nextNum === 1) {
      try {
        const last = await pb.list('purchase_orders', { sort: '-date,-id', perPage: 1 });
        if (last.items && last.items.length) {
          const numStr = String(last.items[0].number || '').replace(/\D/g, '');
          const parsed = parseInt(numStr || '0', 10);
          if (parsed >= nextNum) nextNum = parsed + 1;
        }
      } catch (_) { }
    }

    const consecutiveStr = `${prefix}-${String(nextNum).padStart(padding, '0')}`;

    // Avanzar contador
    cfg.next_number = nextNum + 1;
    await this.savePurchaseOrderConfig(cfg).catch(() => { });

    return consecutiveStr;
  },

  /** Crea orden de compra con cabecera y líneas en estado pending */
  async createPurchaseOrder(header: any, lines: any[]) {
    let subtotal = 0, ivaTot = 0;
    for (const l of lines) {
      subtotal += Number(l.subtotal || 0);
      ivaTot += Number(l.iva_amount || 0);
    }
    const discountAmt = Number(header.discount_amount || 0);
    const total = subtotal - discountAmt + ivaTot;

    let orderNum = header.number;
    if (!orderNum || orderNum === 'AUTO') {
      orderNum = await this.nextPurchaseOrderConsecutive();
    }

    const order = await pb.create('purchase_orders', {
      ...header,
      number: orderNum,
      subtotal,
      iva_total: ivaTot,
      total,
      status: 'pending',
      user_id: pb.currentUser?.id
    });

    for (let i = 0; i < lines.length; i++) {
      await pb.create('purchase_order_lines', {
        purchase_order_id: order.id,
        line_order: i + 1,
        ...lines[i]
      });
    }

    await this.logAudit('CREATE', 'PurchaseOrder', order.id, `Orden de compra creada ${order.number}`);
    return order;
  },

  /** Actualiza orden de compra y sus líneas */
  async updatePurchaseOrder(orderId: string, header: any, lines: any[]) {
    let subtotal = 0, ivaTot = 0;
    for (const l of lines) {
      subtotal += Number(l.subtotal || 0);
      ivaTot += Number(l.iva_amount || 0);
    }
    const discountAmt = Number(header.discount_amount || 0);
    const total = subtotal - discountAmt + ivaTot;

    await pb.update('purchase_orders', orderId, {
      ...header,
      subtotal,
      iva_total: ivaTot,
      total,
    });

    // Reemplazar líneas
    const oldLines = await pb.listAll('purchase_order_lines', {
      filter: `purchase_order_id="${pb.escapeFilterValue(orderId)}"`
    });
    for (const l of oldLines) {
      await pb.delete('purchase_order_lines', l.id);
    }

    for (let i = 0; i < lines.length; i++) {
      await pb.create('purchase_order_lines', {
        purchase_order_id: orderId,
        line_order: i + 1,
        ...lines[i]
      });
    }

    await this.logAudit('UPDATE', 'PurchaseOrder', orderId, `Orden de compra actualizada ${header.number || ''}`);
    return pb.get('purchase_orders', orderId);
  },

  /** Anula una orden de compra */
  async cancelPurchaseOrder(orderId: string, reason = '') {
    const order = await pb.get('purchase_orders', orderId);
    if (order.status !== 'pending') {
      throw new Error(`Solo se pueden anular órdenes en estado Pendiente. Estado actual: ${order.status}`);
    }
    await pb.update('purchase_orders', orderId, { status: 'cancelled' });
    await this.logAudit('VOID', 'PurchaseOrder', orderId, `Orden de compra anulada ${order.number} | Motivo: ${reason}`);
    return pb.get('purchase_orders', orderId);
  },

  // ── Importaciones ──────────────────────────────────────────────────

  /** Lista paginada de importaciones */
  async getImports(opts: any = {}) {
    const { page = 1, perPage = 50, filter = '', sort = '-date_created' } = opts;
    return pb.list('imports', {
      page, perPage, filter, sort,
      expand: 'supplier_id,forwarder_supplier_id,user_id,purchase_invoice_id',
    });
  },

  /** Líneas de una importación */
  async getImportLines(importId: string) {
    const safe = pb.escapeFilterValue(importId);
    return pb.listAll('import_lines', {
      filter: `import_id="${safe}"`,
      sort: 'line_order',
      expand: 'product_id,supplier_id,import_invoice_id',
    });
  },

  /** Facturas comerciales de proveedores internacionales (Importación Consolidada) */
  async getImportInvoices(importId: string) {
    const safe = pb.escapeFilterValue(importId);
    return pb.listAll('import_invoices', {
      filter: `import_id="${safe}"`,
      sort: 'created',
      expand: 'supplier_id,tx_fob_id',
    });
  },

  async createImportInvoice(importIdOrData: string | any, dataOrFile?: any, file?: File | null) {
    let importId = '';
    let data: any = {};
    let actualFile: File | null | undefined = null;

    if (typeof importIdOrData === 'string') {
      importId = importIdOrData;
      data = dataOrFile || {};
      actualFile = file;
    } else if (importIdOrData && typeof importIdOrData === 'object') {
      data = importIdOrData;
      importId = data.import_id || '';
      actualFile = dataOrFile;
    }

    const formData = new FormData();
    if (importId) formData.append('import_id', importId);
    for (const key of Object.keys(data)) {
      if (key !== 'import_id' && data[key] !== undefined && data[key] !== null) {
        formData.append(key, String(data[key]));
      }
    }
    if (actualFile) {
      formData.append('invoice_file', actualFile);
    }
    return pb.create('import_invoices', formData);
  },

  async updateImportInvoice(invoiceId: string, data: any, file?: File | null) {
    const formData = new FormData();
    for (const key of Object.keys(data)) {
      if (data[key] !== undefined && data[key] !== null) {
        formData.append(key, String(data[key]));
      }
    }
    if (file) {
      formData.append('invoice_file', file);
    } else if (file === null) {
      formData.append('invoice_file', '');
    }
    return pb.update('import_invoices', invoiceId, formData);
  },

  async deleteImportInvoice(invoiceId: string) {
    const inv = await pb.get('import_invoices', invoiceId);
    if (inv.tx_fob_id) {
      throw new Error('No se puede eliminar una factura comercial que ya tiene causación contable activa.');
    }
    return pb.delete('import_invoices', invoiceId);
  },

  /** Configuraciones de palletizado / estibas */
  async getImportPalletConfigs(importId: string) {
    const safe = pb.escapeFilterValue(importId);
    return pb.listAll('import_pallet_configs', {
      filter: `import_id="${safe}"`,
      sort: 'created',
      expand: 'product_id,import_line_id',
    });
  },

  async saveImportPalletConfigs(importId: string, configs: any[]) {
    const existing = await this.getImportPalletConfigs(importId);
    const existingIds = new Set(existing.map((e: any) => e.id));
    const keepIds = new Set();

    for (const cfg of configs) {
      const payload: any = {
        import_id: importId,
        product_id: cfg.product_id,
        pallet_qty: Number(cfg.pallet_qty || 1),
        boxes_per_pallet: Number(cfg.boxes_per_pallet || 1),
        units_per_box: Number(cfg.units_per_box || 1),
        total_boxes: Number(cfg.pallet_qty || 1) * Number(cfg.boxes_per_pallet || 1),
        total_units: Number(cfg.pallet_qty || 1) * Number(cfg.boxes_per_pallet || 1) * Number(cfg.units_per_box || 1),
        pallet_type: cfg.pallet_type || 'ESTANDAR_120x100',
        height_cm: Number(cfg.height_cm || 0),
        gross_weight_kg: Number(cfg.gross_weight_kg || 0),
        lot_number: cfg.lot_number || '',
        notes: cfg.notes || '',
      };
      if (cfg.import_line_id) {
        payload.import_line_id = cfg.import_line_id;
      }
      if (cfg.id && existingIds.has(cfg.id)) {
        await pb.update('import_pallet_configs', cfg.id, payload);
        keepIds.add(cfg.id);
      } else {
        const created = await pb.create('import_pallet_configs', payload);
        keepIds.add(created.id);
      }
    }

    for (const old of existing) {
      if (!keepIds.has(old.id)) {
        try {
          await pb.delete('import_pallet_configs', old.id);
        } catch (delErr: any) {
          const status = delErr?.status || delErr?.statusCode || delErr?.response?.code || delErr?.status_code;
          if (status !== 404) {
            console.warn(`[saveImportPalletConfigs] Advertencia al eliminar pallet_config huérfano ${old.id}:`, delErr);
          }
        }
      }
    }
  },

  /** Configuraciones de Lotes de Importación */
  async getImportLotConfigs(importId: string) {
    const safe = pb.escapeFilterValue(importId);
    return pb.listAll('import_lot_configs', {
      filter: `import_id="${safe}"`,
      sort: 'created',
      expand: 'product_id,import_line_id',
    });
  },

  async saveImportLotConfigs(importId: string, configs: any[]) {
    const existing = await this.getImportLotConfigs(importId).catch(() => []);
    const existingIds = new Set(existing.map((e: any) => e.id));
    const keepIds = new Set();

    for (const cfg of configs) {
      const payload: any = {
        import_id: importId,
        product_id: cfg.product_id,
        lot_number: String(cfg.lot_number || '').trim(),
        qty: Number(cfg.qty || 0),
        manufacturing_date: cfg.manufacturing_date || '',
        expiry_date: cfg.expiry_date || '',
        notes: cfg.notes || '',
      };
      if (cfg.import_line_id) {
        payload.import_line_id = cfg.import_line_id;
      }
      if (cfg.id && existingIds.has(cfg.id)) {
        await pb.update('import_lot_configs', cfg.id, payload);
        keepIds.add(cfg.id);
      } else {
        const created = await pb.create('import_lot_configs', payload);
        keepIds.add(created.id);
      }
    }

    for (const old of existing) {
      if (!keepIds.has(old.id)) {
        await pb.delete('import_lot_configs', old.id).catch(() => { });
      }
    }
  },

  /** Consulta de Lotes de Inventario */
  async getInventoryLots(opts: any = {}) {
    const { productId = '', warehouseId = '', status = '', filter = '' } = opts;
    const conds: string[] = [];
    if (productId) conds.push(`product_id="${pb.escapeFilterValue(productId)}"`);
    if (warehouseId) conds.push(`warehouse_id="${pb.escapeFilterValue(warehouseId)}"`);
    if (status) conds.push(`status="${pb.escapeFilterValue(status)}"`);
    if (filter) conds.push(`(${filter})`);
    return pb.listAll('inventory_lots', {
      filter: conds.join(' && '),
      sort: 'expiry_date,manufacturing_date,created',
      expand: 'product_id,warehouse_id,supplier_id,import_id',
    });
  },

  /** Consulta y Gestión de Estibas / Pallets WMS */
  async getInventoryPallets(opts: any = {}) {
    const { warehouseId = '', productId = '', importId = '', status = '', filter = '' } = opts;
    const conds: string[] = [];
    if (warehouseId) conds.push(`warehouse_id="${pb.escapeFilterValue(warehouseId)}"`);
    if (productId) conds.push(`product_id="${pb.escapeFilterValue(productId)}"`);
    if (importId) conds.push(`import_id="${pb.escapeFilterValue(importId)}"`);
    if (status) conds.push(`status="${pb.escapeFilterValue(status)}"`);
    if (filter) conds.push(`(${filter})`);
    return pb.listAll('inventory_pallets', {
      filter: conds.join(' && '),
      sort: 'pallet_code',
      expand: 'product_id,warehouse_id,lot_id,import_id',
    });
  },

  async updateInventoryPallet(palletId: string, data: any) {
    return pb.update('inventory_pallets', palletId, data);
  },

  async updateInventoryLot(lotId: string, data: any) {
    return pb.update('inventory_lots', lotId, data);
  },

  /** Crea una importaciÃ³n con FormData para soporte de archivos */
  /**
   * Sincroniza propiedades adicionales (pesos unitarios, dimensiones, aduanas y empaque)
   * desde líneas de importación hacia el maestro `products`, sin sobrescribir con vacíos.
   */
  async syncImportLinesToProducts(lines: any[], palletConfigs: any[] = [], markTraceability = false) {
    if (!Array.isArray(lines) || !lines.length) return;
    for (const l of lines) {
      const prodId = String(l?.product_id || '').trim();
      if (!prodId) continue;

      const qty = Number(l.qty || 0);
      const patch: Record<string, any> = {};

      if (markTraceability) {
        patch.track_lots = true;
        patch.track_pallets = true;
      }

      const pesoNetoTot = Number(l.peso_neto_total || 0);
      const pesoBrutoTot = Number(l.peso_bruto_total || 0);
      if (pesoNetoTot > 0 && pesoBrutoTot > 0 && pesoBrutoTot >= pesoNetoTot && qty > 0) {
        patch.peso_neto = Math.round((pesoNetoTot / qty) * 1000) / 1000;
        patch.peso_bruto = Math.round((pesoBrutoTot / qty) * 1000) / 1000;
      }

      const largo = Number(l.largo_cm || 0);
      const ancho = Number(l.ancho_cm || 0);
      const alto = Number(l.alto_cm || 0);
      if (largo > 0) patch.largo_cm = largo;
      if (ancho > 0) patch.ancho_cm = ancho;
      if (alto > 0) patch.alto_cm = alto;

      const posArancel = String(l.posicion_arancelaria || '').trim();
      if (posArancel) patch.posicion_arancelaria = posArancel;

      const arancelRate = Number(l.arancel_rate);
      if (Number.isFinite(arancelRate) && arancelRate >= 0 && l.arancel_rate !== undefined && l.arancel_rate !== null && l.arancel_rate !== '') {
        patch.arancel_rate_default = arancelRate;
      }

      const paisOrigen = String(l.pais_origen || '').trim();
      if (paisOrigen) patch.pais_origen = paisOrigen;

      if (Array.isArray(palletConfigs) && palletConfigs.length) {
        const linePallets = palletConfigs.filter((pc: any) =>
          (l.id && pc.import_line_id === l.id) || (!pc.import_line_id && pc.product_id === prodId)
        );
        const firstPallet = linePallets[0];
        if (firstPallet) {
          const boxesPerPallet = Number(firstPallet.boxes_per_pallet || 0);
          const unitsPerBox = Number(firstPallet.units_per_box || 0);
          if (boxesPerPallet > 0) patch.cajas_en_pallet = boxesPerPallet;
          if (unitsPerBox > 0) patch.und_empaque = unitsPerBox;
        }
      }

      if (Object.keys(patch).length > 0) {
        await pb.update('products', prodId, patch).catch((err: any) => {
          console.warn(`[syncImportLinesToProducts] Aviso al sincronizar producto ${prodId}:`, err);
        });
      }
    }
  },

  async createImport(header: any, lines: any[], files: any = {}) {
    const formData = new FormData();
    // Incluir header; filtrar null, undefined y NaN para evitar valores invalidos en PocketBase
    for (const key of Object.keys(header)) {
      const val = header[key];
      if (val === undefined || val === null) continue;
      if (typeof val === 'number' && isNaN(val)) continue;
      formData.append(key, String(val));
    }
    if (files.bl_document) {
      formData.append('bl_document', files.bl_document);
    }
    const tStr = typeof (window as any).todayStr === 'function' ? (window as any).todayStr() : new Date().toISOString().slice(0, 10);
    formData.append('date_created', tStr);
    formData.append('user_id', pb.currentUser?.id || '');
    // fob_total ya viene en el header; no se re-appende para evitar duplicados en FormData

    const record = await pb.create('imports', formData);

    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      const lineData = new FormData();
      lineData.append('import_id', record.id);
      lineData.append('line_order', String(i + 1));
      lineData.append('product_id', l.product_id);
      lineData.append('qty', String(l.qty || 0));
      lineData.append('fob_price', String(l.fob_price || 0));
      lineData.append('arancel_rate', String(l.arancel_rate || 0));
      lineData.append('arancel_amount', String(l.arancel_amount || 0));
      lineData.append('iva_rate', String(l.iva_rate || 0));
      lineData.append('iva_amount', String(l.iva_amount || 0));
      lineData.append('prorated_cost', String(l.prorated_cost || 0));
      lineData.append('unit_cost_cop', String(l.unit_cost_cop || 0));
      lineData.append('total_cop', String(l.total_cop || 0));
      if (l.manifest_number) {
        lineData.append('manifest_number', l.manifest_number);
      }
      if (l.pais_origen) {
        lineData.append('pais_origen', l.pais_origen);
      }
      if (l.certificado_origen_num) {
        lineData.append('certificado_origen_num', l.certificado_origen_num);
      }
      if (l.posicion_arancelaria) {
        lineData.append('posicion_arancelaria', l.posicion_arancelaria);
      }
      if (l.peso_neto_total !== undefined && l.peso_neto_total !== null) {
        lineData.append('peso_neto_total', String(l.peso_neto_total));
      }
      if (l.peso_bruto_total !== undefined && l.peso_bruto_total !== null) {
        lineData.append('peso_bruto_total', String(l.peso_bruto_total));
      }
      if (l.largo_cm !== undefined && l.largo_cm !== null) {
        lineData.append('largo_cm', String(l.largo_cm));
      }
      if (l.ancho_cm !== undefined && l.ancho_cm !== null) {
        lineData.append('ancho_cm', String(l.ancho_cm));
      }
      if (l.alto_cm !== undefined && l.alto_cm !== null) {
        lineData.append('alto_cm', String(l.alto_cm));
      }
      if (l.cubic_meters_total !== undefined && l.cubic_meters_total !== null) {
        lineData.append('cubic_meters_total', String(l.cubic_meters_total));
      }
      if (l.supplier_id) {
        lineData.append('supplier_id', l.supplier_id);
      }
      if (l.import_invoice_id) {
        lineData.append('import_invoice_id', l.import_invoice_id);
      }
      if (l.lot_number) {
        lineData.append('lot_number', l.lot_number);
      }
      if (l.manufacturing_date) {
        lineData.append('manufacturing_date', l.manufacturing_date);
      }
      if (l.expiry_date) {
        lineData.append('expiry_date', l.expiry_date);
      }
      if (files[`manifest_file_${i}`]) {
        lineData.append('manifest_file', files[`manifest_file_${i}`]);
      }
      await pb.create('import_lines', lineData);
    }

    await this.syncImportLinesToProducts(lines, [], false);
    await this.logAudit('CREATE', 'Import', record.id, `ImportaciÃ³n creada ${record.number}`);
    return record;
  },

  /** Actualiza cabecera, líneas e incorpora nuevos adjuntos subidos */
  async updateImport(importId: string, header: any, lines: any[], files: any = {}) {
    const formData = new FormData();
    for (const key of Object.keys(header)) {
      const val = header[key];
      if (val === undefined) continue;
      if (val === null) {
        formData.append(key, '');
        continue;
      }
      if (typeof val === 'number' && isNaN(val)) {
        formData.append(key, '0');
        continue;
      }
      formData.append(key, String(val));
    }
    if (files.bl_document) {
      formData.append('bl_document', files.bl_document);
    } else if (files.bl_document === null) {
      formData.append('bl_document', '');
    }

    const record = await pb.update('imports', importId, formData);

    const oldLines = await pb.listAll('import_lines', { filter: `import_id="${pb.escapeFilterValue(importId)}"` });
    const oldLinesMap: any = {};
    oldLines.forEach((l: any) => { oldLinesMap[l.id] = l; });

    const keepIds = new Set();

    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      const lineData = new FormData();
      lineData.append('import_id', importId);
      lineData.append('line_order', String(i + 1));
      lineData.append('product_id', l.product_id);
      lineData.append('qty', String(l.qty || 0));
      lineData.append('fob_price', String(l.fob_price || 0));
      lineData.append('arancel_rate', String(l.arancel_rate || 0));
      lineData.append('arancel_amount', String(l.arancel_amount || 0));
      lineData.append('iva_rate', String(l.iva_rate || 0));
      lineData.append('iva_amount', String(l.iva_amount || 0));
      lineData.append('prorated_cost', String(l.prorated_cost || 0));
      lineData.append('unit_cost_cop', String(l.unit_cost_cop || 0));
      lineData.append('total_cop', String(l.total_cop || 0));
      lineData.append('manifest_number', l.manifest_number || '');
      lineData.append('pais_origen', l.pais_origen || '');
      lineData.append('certificado_origen_num', l.certificado_origen_num || '');
      lineData.append('posicion_arancelaria', l.posicion_arancelaria || '');
      lineData.append('peso_neto_total', String(l.peso_neto_total || 0));
      lineData.append('peso_bruto_total', String(l.peso_bruto_total || 0));
      lineData.append('largo_cm', String(l.largo_cm || 0));
      lineData.append('ancho_cm', String(l.ancho_cm || 0));
      lineData.append('alto_cm', String(l.alto_cm || 0));
      lineData.append('cubic_meters_total', String(l.cubic_meters_total || 0));
      lineData.append('supplier_id', l.supplier_id || '');
      lineData.append('import_invoice_id', l.import_invoice_id || '');
      lineData.append('lot_number', l.lot_number || '');
      lineData.append('manufacturing_date', l.manufacturing_date || '');
      lineData.append('expiry_date', l.expiry_date || '');

      if (files[`manifest_file_${i}`]) {
        lineData.append('manifest_file', files[`manifest_file_${i}`]);
      } else if (files[`manifest_file_${i}`] === null) {
        lineData.append('manifest_file', '');
      }

      if (l.id && oldLinesMap[l.id]) {
        await pb.update('import_lines', l.id, lineData);
        keepIds.add(l.id);
      } else {
        const newL = await pb.create('import_lines', lineData);
        keepIds.add(newL.id);
      }
    }

    for (const oldId of Object.keys(oldLinesMap)) {
      if (!keepIds.has(oldId)) {
        try {
          await pb.delete('import_lines', oldId);
        } catch (delErr: any) {
          // Idempotencia: Si la línea ya no existe (404), el objetivo de eliminación ya está cumplido
          const status = delErr?.status || delErr?.statusCode || delErr?.response?.code || delErr?.status_code;
          if (status !== 404) {
            console.warn(`[updateImport] Advertencia al eliminar import_line huérfana ${oldId}:`, delErr);
          }
        }
      }
    }

    await this.syncImportLinesToProducts(lines, [], false);
    await this.logAudit('UPDATE', 'Import', importId, `ImportaciÃ³n actualizada ${record.number}`);
    return pb.get('imports', importId);
  },

  /** Anula una importaciÃ³n en estado borrador/transito */
  async cancelImport(importId: string, reason: string = '') {
    const imp = await pb.get('imports', importId);
    if (imp.status === 'recibido') {
      throw new Error('No se puede anular una importaciÃ³n ya finalizada.');
    }
    await pb.update('imports', importId, { status: 'anulado' });
    await this.logAudit('VOID', 'Import', importId, `ImportaciÃ³n anulada ${imp.number} | Motivo: ${reason}`);
    return pb.get('imports', importId);
  },

  /** Genera el consecutivo IMP-XXXXXX */
  async nextImportConsecutive() {
    let currentConsecutive = 0;
    let recordId = "";
    try {
      const res = await pb.list('settings', { filter: 'key="import_consecutive"', perPage: 1 });
      if (res.items.length) {
        currentConsecutive = parseInt(res.items[0].value || '0', 10);
        recordId = res.items[0].id;
      }
    } catch (_) { }

    const next = currentConsecutive + 1;
    const nextStr = String(next);

    if (recordId) {
      await pb.update('settings', recordId, { value: nextStr });
    } else {
      await pb.create('settings', { key: 'import_consecutive', value: nextStr });
    }

    return `IMP-${String(next).padStart(6, '0')}`;
  },

  /** Genera consecutivo RES-XXXXXX para reservas de importacion */
  async nextSalesReservationConsecutive() {
    let currentConsecutive = 0;
    let recordId = "";
    try {
      const res = await pb.list('settings', { filter: 'key="sales_reservation_consecutive"', perPage: 1 });
      if (res.items && res.items.length) {
        currentConsecutive = parseInt(res.items[0].value || '0', 10);
        recordId = res.items[0].id;
      }
    } catch (_) { }

    if (currentConsecutive === 0) {
      try {
        const lastRes = await pb.list('sales_reservations', { sort: '-created', perPage: 1 });
        if (lastRes.items && lastRes.items.length) {
          const lastNumStr = String(lastRes.items[0].number || '').replace(/\D/g, '');
          currentConsecutive = parseInt(lastNumStr || '0', 10);
        }
      } catch (_) { }
    }

    const next = currentConsecutive + 1;
    const nextStr = String(next);
    try {
      if (recordId) {
        await pb.update('settings', recordId, { value: nextStr });
      } else {
        await pb.create('settings', { key: 'sales_reservation_consecutive', value: nextStr });
      }
    } catch (_) { }

    return `RES-${String(next).padStart(6, '0')}`;
  },

  /** Genera consecutivo DESP-XXXXX para entregas programadas desde facturacion */
  async nextDeliveryConsecutive() {
    let currentConsecutive = 0;
    let recordId = "";
    try {
      const res = await pb.list('settings', { filter: 'key="delivery_consecutive"', perPage: 1 });
      if (res.items && res.items.length) {
        currentConsecutive = parseInt(res.items[0].value || '0', 10);
        recordId = res.items[0].id;
      }
    } catch (_) { }

    const next = currentConsecutive + 1;
    const nextStr = String(next);
    try {
      if (recordId) {
        await pb.update('settings', recordId, { value: nextStr });
      } else {
        await pb.create('settings', { key: 'delivery_consecutive', value: nextStr });
      }
    } catch (_) { }

    return `DESP-${String(next).padStart(5, '0')}`;
  },

  /** Consulta el stock en camino por producto en importaciones activas */
  async getIncomingStockForProduct(productId) {
    const safe = pb.escapeFilterValue(productId);
    const incoming = await pb.listAll('import_lines', {
      filter: `product_id="${safe}" && (import_id.status="transito" || import_id.status="nacionalizacion")`,
      expand: 'import_id',
    });

    if (!incoming.length) return incoming;

    const reservationLines = await pb.listAll('sales_reservation_lines', {
      filter: `import_line_id!="" && (status="active" || status="partial") && (reservation_id.status="active" || reservation_id.status="partial")`,
      expand: 'reservation_id',
    }).catch(() => []);

    const committedByImportLine: any = {};
    for (const r of reservationLines) {
      const il = String(r.import_line_id || '').trim();
      if (!il) continue;
      const committed = Math.max(0, Number(r.qty_reserved || 0) - Number(r.qty_dispatched || 0) - Number(r.qty_released || 0));
      committedByImportLine[il] = (committedByImportLine[il] || 0) + committed;
    }

    return incoming.map((line: any) => {
      const qty = Number(line.qty || 0);
      const committed = Number(committedByImportLine[line.id] || 0);
      return {
        ...line,
        qty_committed: committed,
        qty_available: Math.max(0, qty - committed),
      };
    });
  },

  /** Crea reserva de importacion para una factura marcada como pendiente por entrega. */
  async createImportReservationForInvoice(invoiceId, opts = {}) {
    const options = {
      createDelivery: opts.createDelivery !== false,
      allowExisting: opts.allowExisting !== false,
    };

    const inv = await pb.get('invoices', invoiceId, { expand: 'customer_id' });
    if (!inv.has_pending_delivery) return null;

    const existing = await pb.listAll('sales_reservations', {
      filter: `invoice_id="${pb.escapeFilterValue(invoiceId)}" && status!="released" && status!="cancelled"`,
      sort: '-created',
    }).catch(() => []);

    if (existing.length && options.allowExisting) {
      return existing[0];
    }

    const [invLines, products] = await Promise.all([
      this.getInvoiceLines(invoiceId),
      this.getProducts({ activeOnly: false }),
    ]);

    const goodsLines = invLines
      .map((l: any) => {
        const p = products.find((x: any) => x.id === l.product_id);
        return { line: l, product: p };
      })
      .filter((x: any) => x.product && x.product.type === 'BIEN' && Number(x.line.qty || 0) > 0);

    if (!goodsLines.length) {
      return null;
    }

    const allocations: any[] = [];

    for (const item of goodsLines) {
      const line = item.line;
      const product = item.product;
      let needed = Number(line.qty || 0);
      const incoming = await this.getIncomingStockForProduct(product.id);
      const sorted = [...incoming].sort((a: any, b: any) => {
        const etaA = String(a.expand?.import_id?.estimated_arrival || '9999-99-99');
        const etaB = String(b.expand?.import_id?.estimated_arrival || '9999-99-99');
        return etaA.localeCompare(etaB);
      });

      for (const lot of sorted) {
        if (needed <= 0) break;
        const available = Number(lot.qty_available ?? lot.qty ?? 0);
        if (available <= 0) continue;
        const take = Math.min(needed, available);
        allocations.push({
          invoice_line_id: line.id,
          product_id: product.id,
          import_id: lot.import_id,
          import_line_id: lot.id,
          qty: take,
          eta: lot.expand?.import_id?.estimated_arrival || '',
          product_name: product.name,
        });
        needed -= take;
      }

      if (needed > 0) {
        throw new Error(`No hay disponibilidad en importacion suficiente para ${product.name}. Faltan ${fmtN(needed)} unidades por reservar.`);
      }
    }

    const number = await this.nextSalesReservationConsecutive();
    const reservation = await pb.create('sales_reservations', {
      number,
      customer_id: inv.customer_id,
      sales_order_id: inv.sales_order_id || null,
      invoice_id: invoiceId,
      status: 'active',
      notes: `Reserva auto por factura ${inv.number}`,
    });

    let lineOrder = 1;
    const createdReservationLines: any[] = [];
    for (const a of allocations) {
      const rl = await pb.create('sales_reservation_lines', {
        reservation_id: reservation.id,
        line_order: lineOrder++,
        product_id: a.product_id,
        import_id: a.import_id,
        import_line_id: a.import_line_id,
        qty_reserved: a.qty,
        qty_dispatched: 0,
        qty_released: 0,
        eta_snapshot: a.eta || null,
        status: 'active',
        notes: `Factura ${inv.number}`,
      });
      createdReservationLines.push({ ...rl, invoice_line_id: a.invoice_line_id, product_name: a.product_name });
    }

    await pb.update('invoices', invoiceId, {
      has_pending_delivery: true,
      delivery_fulfillment_status: 'PENDIENTE',
    });

    if (inv.sales_order_id) {
      await pb.update('sales_orders', inv.sales_order_id, {
        has_pending_delivery: true,
        fulfillment_status: 'RESERVADO_IMPORTACION',
      }).catch(() => { });
    }

    if (options.createDelivery) {
      const existingDelivery = await pb.listAll('logistica_deliveries', {
        filter: `invoice_id="${pb.escapeFilterValue(invoiceId)}" && status!="CANCELADO"`,
        sort: '-created',
      }).catch(() => []);

      if (!existingDelivery.length) {
        const dNumber = await this.nextDeliveryConsecutive();
        const customer = inv.expand?.customer_id || null;
        const del = await pb.create('logistica_deliveries', {
          number: dNumber,
          date: inv.due_date || inv.date,
          client_id: inv.customer_id,
          vehicle_id: null,
          address: customer?.address || 'Pendiente definir con cliente',
          status: 'PENDIENTE',
          weight: null,
          notes: `Generado automatico por factura ${inv.number}`,
          items: createdReservationLines.map((x: any) => `${fmtN(x.qty_reserved)} x ${x.product_name || x.product_id}`).join(' | '),
          sales_order_id: inv.sales_order_id || null,
          invoice_id: invoiceId,
        });

        let dLineOrder = 1;
        for (const x of createdReservationLines) {
          await pb.create('logistica_delivery_lines', {
            delivery_id: del.id,
            line_order: dLineOrder++,
            product_id: x.product_id,
            invoice_line_id: x.invoice_line_id || null,
            reservation_line_id: x.id,
            qty_planned: x.qty_reserved,
            qty_delivered: 0,
            notes: `Reserva ${reservation.number}`,
          }).catch(() => { });
        }
      }
    }

    await this.logAudit('CREATE', 'SalesReservation', reservation.id, `Reserva ${number} creada para factura ${inv.number}`);
    return reservation;
  },

  /** Libera reservas activas de una factura (anulacion, rollback o eliminacion). */
  async releaseReservationsByInvoice(invoiceId, reason = '') {
    const reservations = await pb.listAll('sales_reservations', {
      filter: `invoice_id="${pb.escapeFilterValue(invoiceId)}" && (status="active" || status="partial" || status="completed")`,
    }).catch(() => []);

    for (const r of reservations) {
      const lines = await pb.listAll('sales_reservation_lines', {
        filter: `reservation_id="${pb.escapeFilterValue(r.id)}"`,
      }).catch(() => []);

      for (const l of lines) {
        const remaining = Math.max(0, Number(l.qty_reserved || 0) - Number(l.qty_dispatched || 0) - Number(l.qty_released || 0));
        const newReleased = Number(l.qty_released || 0) + remaining;
        const isCompleted = Number(l.qty_dispatched || 0) >= Number(l.qty_reserved || 0);
        await pb.update('sales_reservation_lines', l.id, {
          qty_released: newReleased,
          status: isCompleted ? 'completed' : 'released',
          notes: reason ? `${l.notes || ''} | ${reason}` : l.notes,
        });
      }

      await pb.update('sales_reservations', r.id, {
        status: 'released',
        notes: reason ? `${r.notes || ''} | ${reason}` : r.notes,
      });

      await this.logAudit('RELEASE', 'SalesReservation', r.id, `Reserva ${r.number} liberada${reason ? ` | ${reason}` : ''}`);
    }
  },

  /** Obtener la configuración del módulo de importaciones */
  async getImportConfig() {
    const defaultCfg = {
      costing: {
        mode: 'direct' // 'direct' = causación directa tradicional; 'inverse' = contabilización inversa
      },
      accounting: {
        accounts: {
          transito_account_code: '143505',
          inventario_account_code: '143501',
          anticipo_account_code: '133025',
          iva_account_code: '240810',
          fob_payable_account_code: '220505',
          freight_payable_account_code: '233545',
          insurance_payable_account_code: '233555',
          customs_payable_account_code: '233595',
          arancel_payable_account_code: '233595',
          local_carrier_payable_account_code: '233545',
          local_other_payable_account_code: '233595'
        }
      }
    };
    try {
      const raw = await this.getSetting('import_config_v1');
      if (!raw) return defaultCfg;
      const parsed = JSON.parse(raw);
      parsed.costing = parsed.costing || { mode: 'direct' };
      parsed.costing.mode = parsed.costing.mode || 'direct';

      if (parsed.accounting && parsed.accounting.accounts) {
        const accs = parsed.accounting.accounts;
        accs.transito_account_code = accs.transito_account_code || '143505';
        accs.inventario_account_code = accs.inventario_account_code || '143501';
        accs.anticipo_account_code = accs.anticipo_account_code || '133025';
        accs.iva_account_code = accs.iva_account_code || '240810';
        accs.fob_payable_account_code = accs.fob_payable_account_code || '220505';
        accs.freight_payable_account_code = accs.freight_payable_account_code || '233545';
        accs.insurance_payable_account_code = accs.insurance_payable_account_code || '233555';
        accs.customs_payable_account_code = accs.customs_payable_account_code || '233595';
        accs.arancel_payable_account_code = accs.arancel_payable_account_code || '233595';
        accs.local_carrier_payable_account_code = accs.local_carrier_payable_account_code || '233545';
        accs.local_other_payable_account_code = accs.local_other_payable_account_code || '233595';
      } else {
        return defaultCfg;
      }
      return parsed;
    } catch {
      return defaultCfg;
    }
  },

  /** Guardar la configuración del módulo de importaciones */
  async saveImportConfig(cfg) {
    await this.setSetting('import_config_v1', JSON.stringify(cfg));
    await this.logAudit('CONFIG', 'ImportConfig', null, 'Configuración de importaciones actualizada');
    return cfg;
  },

  /** Obtiene las líneas contables vinculadas a una importación */
  async getImportTxLines(importId: string) {
    if (!importId) return [];
    try {
      const filterStr = `import_id="${pb.escapeFilterValue(importId)}"`;

      const lines = await pb.listAll('tx_lines', {
        filter: filterStr,
        expand: 'tx_id,account_id,third_party_id,cost_center_id',
        sort: 'line_order,id',
        ignoreBranch: true,
        ignoreCostCenter: true
      });

      // Retornar líneas con concepto de importación asociado, excluyendo transacciones anuladas/canceladas
      return lines.filter((l: any) => {
        if (!l.import_concept || String(l.import_concept).trim() === '') return false;
        const txStatus = l.expand?.tx_id?.status;
        if (txStatus === 'voided' || txStatus === 'cancelled') return false;
        return true;
      });
    } catch (err) {
      console.warn('[getImportTxLines] Error al listar líneas:', err);
      return [];
    }
  },

  /** Vincula una línea contable preexistente a una importación y etapa */
  async linkTxLineToImport(txLineId: string, importId: string, importConcept: string, invoiceRef: string = '', trm: number = 0) {
    if (!txLineId) throw new Error('ID de la línea contable requerido');
    if (!importId) throw new Error('ID de la importación requerido');
    if (!importConcept) throw new Error('Concepto de importación requerido');

    const payload: any = {
      import_id: importId,
      import_concept: importConcept
    };
    if (invoiceRef) payload.import_invoice_ref = invoiceRef;
    if (trm > 0) payload.import_trm = trm;

    const updated = await pb.update('tx_lines', txLineId, payload);
    // Asegurar que la cabecera de la transacción también quede asociada a la importación
    if (updated.tx_id) {
      try {
        await pb.update('transactions', updated.tx_id, {
          is_import: true,
          import_id: importId,
          ...(invoiceRef ? { import_invoice_ref: invoiceRef } : {}),
          ...(trm > 0 ? { import_trm: trm } : {})
        });
      } catch (_) { }
    }
    return updated;
  },

  /** Desvincula una línea contable de una importación */
  async unlinkTxLineFromImport(txLineId: string) {
    if (!txLineId) throw new Error('ID de la línea contable requerido');
    return await pb.update('tx_lines', txLineId, {
      import_id: null,
      import_concept: null,
      import_invoice_ref: '',
      import_trm: null
    });
  },

  /** Obtiene todos los pagos / egresos vinculados a una importación y a todos sus terceros */
  async getImportPayments(importId: string) {
    if (!importId) return [];
    try {
      const safeId = pb.escapeFilterValue(importId);

      // Obtener datos de la importación para match de número consecutivo
      let impData: any = null;
      try {
        impData = await pb.get('imports', importId);
      } catch (_) { }
      const impNum = impData?.number || '';
      const cleanNum = impNum.replace(/\D/g, '');

      // 1. Buscar transacciones con import_id explícito (ignorando sucursal para visibilidad total de tesorería)
      const txs = await pb.listAll('transactions', {
        filter: `import_id = "${safeId}" && status != "cancelled" && status != "voided"`,
        expand: 'tx_type_id,third_party_id',
        sort: '-date',
        ignoreBranch: true
      });

      const txMap = new Map<string, any>();
      txs.forEach((t: any) => txMap.set(t.id, t));

      // 2. Buscar comprobantes de egreso / giro / notas que mencionen el consecutivo
      if (cleanNum) {
        try {
          const textFilter = `(description ~ "IMP ${cleanNum}" || description ~ "IMP-${cleanNum}" || description ~ "${impNum}") && status != "cancelled" && status != "voided"`;
          const textTxs = await pb.listAll('transactions', {
            filter: textFilter,
            expand: 'tx_type_id,third_party_id',
            sort: '-date',
            ignoreBranch: true
          });
          textTxs.forEach((t: any) => {
            if (!txMap.has(t.id)) txMap.set(t.id, t);
          });
        } catch (_) { }
      }

      // 3. Buscar líneas explícitas de pago vinculadas a la importación
      try {
        const paymentLines = await pb.listAll('tx_lines', {
          filter: `import_id = "${safeId}" && import_concept = "payment"`,
          expand: 'account_id,third_party_id,tx_id',
          ignoreBranch: true,
          ignoreCostCenter: true
        });

        for (const pl of paymentLines) {
          if (pl.tx_id && !txMap.has(pl.tx_id)) {
            try {
              const fetchedTx = await pb.get('transactions', pl.tx_id, { expand: 'tx_type_id,third_party_id' });
              if (fetchedTx && fetchedTx.status !== 'cancelled' && fetchedTx.status !== 'voided') {
                txMap.set(pl.tx_id, fetchedTx);
              }
            } catch (_) { }
          }
        }
      } catch (_) { }

      const enriched: any[] = [];
      for (const [txId, t] of txMap.entries()) {
        try {
          const lines = await pb.listAll('tx_lines', {
            filter: `tx_id = "${txId}"`,
            expand: 'account_id,third_party_id',
            ignoreBranch: true,
            ignoreCostCenter: true
          });

          const txTypeCode = t.expand?.tx_type_id?.code || '';
          const isCE = txTypeCode === 'CE' || txTypeCode === 'NA';
          const hasExplicitPaymentLine = lines.some((l: any) => l.import_concept === 'payment');
          const hasBankOutflow = lines.some((l: any) => Number(l.credit || 0) > 0 && l.expand?.account_id?.code?.startsWith('11'));
          const hasPayableDebit = lines.some((l: any) => Number(l.debit || 0) > 0 && (l.expand?.account_id?.code?.startsWith('22') || l.expand?.account_id?.code?.startsWith('23') || l.expand?.account_id?.code?.startsWith('1330')));

          // Excluir causaciones puras de costo (compras / facturas sin salida de banco) y asientos de capitalización
          const isCapitalization = lines.some((l: any) => l.import_concept === 'capitalization');
          if (isCapitalization) continue;

          const isPureCostCausation = !isCE && !hasBankOutflow && !hasExplicitPaymentLine;
          if (isPureCostCausation) continue;

          let paidAmount = 0;
          if (hasExplicitPaymentLine) {
            paidAmount = lines.filter((l: any) => l.import_concept === 'payment')
              .reduce((s: number, l: any) => s + Math.max(Number(l.debit || 0), Number(l.credit || 0)), 0);
          } else if (hasBankOutflow) {
            paidAmount = lines.filter((l: any) => Number(l.credit || 0) > 0 && l.expand?.account_id?.code?.startsWith('11'))
              .reduce((s: number, l: any) => s + Number(l.credit || 0), 0);
          } else if (hasPayableDebit) {
            paidAmount = lines.filter((l: any) => Number(l.debit || 0) > 0 && (l.expand?.account_id?.code?.startsWith('22') || l.expand?.account_id?.code?.startsWith('23') || l.expand?.account_id?.code?.startsWith('1330')))
              .reduce((s: number, l: any) => s + Number(l.debit || 0), 0);
          } else {
            paidAmount = Math.max(
              lines.reduce((s: number, l: any) => s + Number(l.debit || 0), 0),
              lines.reduce((s: number, l: any) => s + Number(l.credit || 0), 0)
            );
          }

          if (paidAmount <= 0) continue;

          const bankAccounts = lines.filter((l: any) => l.expand?.account_id?.code?.startsWith('11'))
            .map((l: any) => `${l.expand?.account_id?.code || ''} ${l.expand?.account_id?.name || ''}`.trim())
            .filter((v: any, i: any, a: any) => v && a.indexOf(v) === i);

          // Determinar tercero beneficiario y su rol en la importación
          const lineWithTp = lines.find((l: any) => l.expand?.third_party_id) || null;
          const tp = t.expand?.third_party_id || lineWithTp?.expand?.third_party_id;
          const tpName = (tp?.name || '').toUpperCase();

          let role = 'Tercero / Proveedor';
          let conceptKey = 'other';

          if (tpName.includes('COBOCE') || (impData?.supplier_id && tp?.id === impData.supplier_id)) {
            role = 'Proveedor Mercancía (Exterior)';
            conceptKey = 'fob';
          } else if (tpName.includes('ANDES') || tpName.includes('MEDITERRANEAN') || tpName.includes('MSC') || tpName.includes('NAV')) {
            role = 'Naviera / Flete Internacional';
            conceptKey = 'freight';
          } else if (tpName.includes('DIAN') || tpName.includes('IMPUESTOS Y ADUANAS') || tpName.includes('AGENCIA DE ADUANA') || tpName.includes('GRUPO ES & R')) {
            role = 'Aduana / DIAN / Aranceles';
            conceptKey = 'customs';
          } else if (tpName.includes('OCCIDENTAL') || tpName.includes('TRANSPORTE') || tpName.includes('LOGISTICA')) {
            role = 'Transporte Terrestre Local';
            conceptKey = 'local_carrier';
          } else if (tpName.includes('PORTUARIA') || tpName.includes('PUERTO') || tpName.includes('SPRBUN')) {
            role = 'Operador Portuario';
            conceptKey = 'local_other';
          } else if (tpName.includes('BANCO') || tpName.includes('BANCOLOMBIA')) {
            role = 'Gastos Bancarios / SWIFT';
            conceptKey = 'bank_fees';
          }

          enriched.push({
            ...t,
            lines,
            paidAmount,
            thirdParty: tp,
            thirdPartyName: tp?.name || 'Tercero',
            thirdPartyRole: role,
            conceptKey,
            bankAccountsText: bankAccounts.join(', ') || 'Caja / Banco General'
          });
        } catch (_) { }
      }

      return enriched;
    } catch (err) {
      console.warn('[getImportPayments] Error:', err);
      return [];
    }
  },

  /** Vincula una transacción de pago/egreso a una importación (Informativo, no afecta costo) */
  async linkPaymentToImport(txId: string, importId: string, customAmount?: number) {
    if (!txId) throw new Error('ID de la transacción requerido');
    if (!importId) throw new Error('ID de la importación requerido');
    const updated = await pb.update('transactions', txId, {
      import_id: importId,
      is_import: true
    });
    try {
      const lines = await pb.listAll('tx_lines', { filter: `tx_id = "${txId}"` });
      for (const line of lines) {
        if (!line.import_concept || line.import_concept === 'payment') {
          await pb.update('tx_lines', line.id, {
            import_id: importId,
            import_concept: 'payment'
          });
        }
      }
    } catch (_) { }
    return updated;
  },

  /** Desvincula un pago de una importación */
  async unlinkPaymentFromImport(txId: string) {
    if (!txId) throw new Error('ID de la transacción requerido');
    const updated = await pb.update('transactions', txId, {
      import_id: null
    });
    try {
      const lines = await pb.listAll('tx_lines', { filter: `tx_id = "${txId}"` });
      for (const line of lines) {
        if (line.import_concept === 'payment' || !line.import_concept) {
          await pb.update('tx_lines', line.id, { import_id: null, import_concept: null });
        }
      }
    } catch (_) { }
    return updated;
  },

  /** Busca comprobantes de egreso / pagos candidatos para vincular a la importación */
  async searchCandidatePaymentsForImport(opts: any = {}) {
    try {
      let filter = `status != "cancelled"`;
      if (opts.importId) {
        filter += ` && import_id != "${pb.escapeFilterValue(opts.importId)}"`;
      }
      if (opts.thirdPartyId) {
        filter += ` && third_party_id = "${pb.escapeFilterValue(opts.thirdPartyId)}"`;
      }
      const res = await pb.list('transactions', {
        filter,
        expand: 'tx_type_id,third_party_id',
        sort: '-date',
        perPage: opts.limit || 80
      });
      const items = res.items || [];
      const costConcepts = new Set(['fob', 'freight', 'insurance', 'customs', 'local_carrier', 'local_other', 'bank_fees']);

      const enriched = await Promise.all(items.map(async (t: any) => {
        try {
          const lines = await pb.listAll('tx_lines', { filter: `tx_id = "${t.id}"`, expand: 'account_id' });
          // Si ya tiene causación de costo de importación, no es candidato a ser pago
          if (lines.some((l: any) => costConcepts.has(l.import_concept))) {
            return null;
          }
          const totalDebit = lines.reduce((s: number, l: any) => s + Number(l.debit || 0), 0);
          const totalCredit = lines.reduce((s: number, l: any) => s + Number(l.credit || 0), 0);
          const bankCredit = lines.filter((l: any) => l.credit > 0 && l.expand?.account_id?.code?.startsWith('11')).reduce((s: number, l: any) => s + Number(l.credit || 0), 0);
          const provDebit = lines.filter((l: any) => l.debit > 0 && (l.expand?.account_id?.code?.startsWith('22') || l.expand?.account_id?.code?.startsWith('23'))).reduce((s: number, l: any) => s + Number(l.debit || 0), 0);
          const amt = bankCredit || provDebit || (lines.length ? Math.max(totalDebit, totalCredit) : 0);
          return { ...t, _amount: amt, lines };
        } catch (_) {
          return { ...t, _amount: 0, lines: [] };
        }
      }));
      return enriched.filter(Boolean);
    } catch (err) {
      console.warn('[searchCandidatePaymentsForImport] Error:', err);
      return [];
    }
  },

  /** Busca movimientos contables candidatos para vincular a una importación */
  async searchCandidateTxLinesForImport(opts: any = {}) {
    try {
      let transitAccId = '';
      if (opts.importId) {
        try {
          const imp = await pb.get('imports', opts.importId);
          if (imp && imp.number) {
            const cfg = await this.getImportConfig();
            const baseCode = cfg.accounting?.accounts?.transito_account_code || '146505';
            const expectedCode = this.getImportTransitAccountCode(baseCode, imp.number);
            const safeCode = pb.escapeFilterValue(expectedCode);
            const accRes = await pb.list('accounts', { filter: `code="${safeCode}"`, perPage: 1 });
            if (accRes.items && accRes.items.length) {
              transitAccId = accRes.items[0].id;
            }
          }
        } catch (_) { }
      }

      let transitItems: any[] = [];
      if (transitAccId) {
        try {
          const tRes = await pb.list('tx_lines', {
            filter: `account_id = "${pb.escapeFilterValue(transitAccId)}" && (import_id = "" || import_id = null || import_concept = "" || import_concept = null)`,
            expand: 'tx_id,account_id,third_party_id',
            sort: '-created',
            perPage: 50
          });
          transitItems = tRes.items || [];
        } catch (_) { }
      }

      const otherParts: string[] = ['(import_id = "" || import_id = null || import_concept = "" || import_concept = null)'];
      if (opts.thirdPartyId) {
        otherParts.push(`third_party_id = "${pb.escapeFilterValue(opts.thirdPartyId)}"`);
      }
      if (transitAccId) {
        otherParts.push(`account_id != "${pb.escapeFilterValue(transitAccId)}"`);
      }
      const otherFilter = otherParts.join(' && ');

      const oRes = await pb.list('tx_lines', {
        filter: otherFilter,
        expand: 'tx_id,account_id,third_party_id',
        sort: '-created',
        perPage: opts.limit || 50
      });
      const otherItems = oRes.items || [];

      const combined = [...transitItems, ...otherItems];
      const finalItems = combined.filter((l: any) => !l.import_id || !l.import_concept);
      return finalItems;
    } catch (err) {
      console.warn('[searchCandidateTxLinesForImport] Error:', err);
      return [];
    }
  },

  /** Formatea el cÃ³digo de la cuenta contable de trÃ¡nsito para una importaciÃ³n especÃ­fica (ej: 146505 + 099 = 146505099) */
  getImportTransitAccountCode(baseCode: string, importNumber: string): string {
    const base = (baseCode || '146505').trim();
    const rawNum = String(importNumber || '').trim();
    const digits = rawNum.replace(/^[^\d]+/, '').trim() || rawNum.replace(/\D/g, '') || rawNum;
    return `${base}${digits}`;
  },

  /** Obtiene y valida la existencia de la cuenta PUC de trÃ¡nsito especÃ­fica para una importaciÃ³n */
  async getImportTransitAccount(importNumber: string) {
    if (!importNumber) throw new Error('Se requiere el nÃºmero de la importaciÃ³n para validar la cuenta de trÃ¡nsito.');
    const cfg = await this.getImportConfig();
    const baseCode = cfg.accounting?.accounts?.transito_account_code || '146505';
    const expectedCode = this.getImportTransitAccountCode(baseCode, importNumber);

    const safeCode = pb.escapeFilterValue(expectedCode);
    const res = await pb.list('accounts', { filter: `code="${safeCode}"`, perPage: 1 });
    if (!res.items.length) {
      throw new Error(`No existe la cuenta contable "${expectedCode}" en el PUC para MercancÃ­as en TrÃ¡nsito de la importaciÃ³n ${importNumber}. Por favor crÃ©ala en el Plan Ãšnico de Cuentas (PUC) antes de registrar causaciones o movimientos.`);
    }
    return res.items[0];
  },

  /** Obtiene todos los datos para armar el reporte de trazabilidad de una importaciÃ³n */
  async getImportTraceabilityData(importId: string) {
    const [imp, lines] = await Promise.all([
      pb.get('imports', importId, { expand: 'supplier_id,user_id,purchase_invoice_id,tx_fob_id,tx_freight_id,tx_insurance_id,tx_customs_id,tx_local_carrier_id,tx_local_other_id' }),
      this.getImportLines(importId)
    ]);

    const importNumber = imp.number;
    const invoiceNums = [
      imp.supplier_invoice_num,
      imp.freight_invoice_num,
      imp.insurance_invoice_num,
      imp.customs_invoice_num,
      imp.local_carrier_invoice_num,
      imp.local_other_invoice_num
    ].filter(Boolean);

    const txIds = [
      imp.tx_fob_id,
      imp.tx_freight_id,
      imp.tx_insurance_id,
      imp.tx_customs_id,
      imp.tx_local_carrier_id,
      imp.tx_local_other_id
    ].filter(Boolean);

    const filters = [`cross_doc_ref="${pb.escapeFilterValue(importNumber)}"`];

    if (txIds.length) {
      const idsFilter = txIds.map(id => `tx_id="${pb.escapeFilterValue(id)}"`).join(' || ');
      filters.push(`(${idsFilter})`);
    }

    if (invoiceNums.length) {
      const invsFilter = invoiceNums.map(num => `cross_doc_ref="${pb.escapeFilterValue(num)}"`).join(' || ');
      filters.push(`(${invsFilter})`);
    }

    const filterString = filters.join(' || ');
    const txLines = filterString ? await pb.listAll('tx_lines', {
      filter: filterString,
      expand: 'tx_id,account_id,third_party_id'
    }) : [];

    const transactionsMap: any = {};
    for (const tl of txLines) {
      const tx = tl.expand?.tx_id;
      if (!tx || tx.status === 'voided') continue;
      if (!transactionsMap[tx.id]) {
        transactionsMap[tx.id] = {
          id: tx.id,
          number: tx.number,
          date: tx.date,
          description: tx.description,
          lines: []
        };
      }
      transactionsMap[tx.id].lines.push({
        account_code: tl.expand?.account_id?.code || '',
        account_name: tl.expand?.account_id?.name || '',
        debit: tl.debit || 0,
        credit: tl.credit || 0,
        third_party_name: tl.expand?.third_party_id?.name || '',
        description: tl.description || ''
      });
    }
    const transactions = Object.values(transactionsMap);

    const purchaseInvoices = await pb.listAll('purchase_invoices', {
      filter: `import_id="${pb.escapeFilterValue(importId)}" && status!="voided"`,
      expand: 'supplier_id,warehouse_id'
    });

    return {
      import: imp,
      lines,
      transactions,
      purchaseInvoices
    };
  },

  /** Causa contabilidad individual de una etapa de importación */
  async postImportStage(importId: string, stageName: string, supplierId: string, invoiceNum: string, amount: number, opts: any = {}) {
    if (!importId) throw new Error('Se requiere el ID de la importación.');
    if (!stageName) throw new Error('Se requiere el nombre de la etapa.');
    if (!supplierId) throw new Error('Se requiere el ID del proveedor.');
    if (!invoiceNum) throw new Error('Se requiere el número de factura/soporte.');
    if (amount <= 0) throw new Error('El monto a causar debe ser mayor a cero.');

    const imp = await pb.get('imports', importId);

    const mappings: Record<string, { txField: string; supplierField: string; invoiceField: string; label: string }> = {
      fob: { txField: 'tx_fob_id', supplierField: 'supplier_id', invoiceField: 'supplier_invoice_num', label: 'FOB Mercancía' },
      freight: { txField: 'tx_freight_id', supplierField: 'freight_supplier_id', invoiceField: 'freight_invoice_num', label: 'Flete Internacional' },
      insurance: { txField: 'tx_insurance_id', supplierField: 'insurance_supplier_id', invoiceField: 'insurance_invoice_num', label: 'Seguro Internacional' },
      customs: { txField: 'tx_customs_id', supplierField: 'customs_supplier_id', invoiceField: 'customs_invoice_num', label: 'Aduanas / DIAN' },
      local_carrier: { txField: 'tx_local_carrier_id', supplierField: 'local_carrier_id', invoiceField: 'local_carrier_invoice_num', label: 'Transporte Local' },
      local_other: { txField: 'tx_local_other_id', supplierField: 'local_other_supplier_id', invoiceField: 'local_other_invoice_num', label: 'Otros Gastos' },
      bank_fees: { txField: 'tx_bank_fees_id', supplierField: 'bank_fees_supplier_id', invoiceField: 'bank_fees_invoice_num', label: 'Gastos Bancarios / Comisiones' },
    };

    const map = mappings[stageName];
    if (!map) throw new Error(`Etapa '${stageName}' no es válida.`);

    let targetInvoiceRecord: any = null;
    if (stageName === 'fob' && opts.invoiceId) {
      targetInvoiceRecord = await pb.get('import_invoices', opts.invoiceId);
      if (targetInvoiceRecord.tx_fob_id) {
        throw new Error(`La factura comercial ${targetInvoiceRecord.invoice_number} ya tiene causación contable.`);
      }
    } else if (imp[map.txField] && !opts.allowMultiple) {
      throw new Error(`La etapa ${map.label} ya tiene una causación contable registrada.`);
    }

    const cfg = await this.getImportConfig();
    const accTransito = await this.getImportTransitAccount(imp.number);

    const accountsCfg = cfg.accounting?.accounts || {};
    const stageAccountMapping: Record<string, string> = {
      fob: accountsCfg.fob_payable_account_code || '220505',
      freight: accountsCfg.freight_payable_account_code || '233545',
      insurance: accountsCfg.insurance_payable_account_code || '233555',
      customs: accountsCfg.customs_payable_account_code || '233595',
      local_carrier: accountsCfg.local_carrier_payable_account_code || '233545',
      local_other: accountsCfg.local_other_payable_account_code || '233595',
      bank_fees: accountsCfg.bank_fees_payable_account_code || '233595'
    };

    const targetAccountCode = stageAccountMapping[stageName];
    let accPayable = await _apiFindAccByCode(targetAccountCode).catch(async () => {
      const thirdParty = await pb.get('third_parties', supplierId);
      return await _apiResolvePayableAccountForThirdParty(thirdParty);
    });

    const txTypes = await pb.listAll('transaction_types', { filter: 'code="FC"', perPage: 1 });
    if (!txTypes.length) throw new Error('Tipo de transacción FC (Factura de Compra) no encontrado en el sistema.');
    const txTypeId = txTypes[0].id;

    let lines: any[] = [];
    if (stageName === 'customs' && !opts.allowMultiple) {
      const arancelAmt = imp.arancel_total || 0;
      const customsAmt = imp.gastos_nacionalizacion || 0;
      const customsCode = accountsCfg.customs_payable_account_code || '233595';
      const arancelCode = accountsCfg.arancel_payable_account_code || '233595';

      if (arancelAmt > 0 && customsAmt > 0 && customsCode !== arancelCode && Math.abs(arancelAmt + customsAmt - amount) < 1.0) {
        const accCustoms = await _apiFindAccByCode(customsCode).catch(async () => accPayable);
        const accArancel = await _apiFindAccByCode(arancelCode).catch(async () => accPayable);
        lines = [
          {
            account_id: accTransito.id,
            third_party_id: supplierId,
            debit: amount,
            credit: 0,
            description: `Causación Aduana/DIAN - Importación ${imp.number}`,
            line_order: 1,
            import_id: importId,
            import_concept: stageName,
            import_invoice_ref: invoiceNum
          },
          {
            account_id: accCustoms.id,
            third_party_id: supplierId,
            debit: 0,
            credit: customsAmt,
            description: `Gastos Nac. - Importación ${imp.number} | Factura ${invoiceNum}${opts.comment ? ` | ${opts.comment}` : ''}`,
            line_order: 2,
            cross_doc_ref: invoiceNum,
            import_id: importId,
            import_concept: stageName,
            import_invoice_ref: invoiceNum
          },
          {
            account_id: accArancel.id,
            third_party_id: supplierId,
            debit: 0,
            credit: arancelAmt,
            description: `Aranceles DIAN - Importación ${imp.number}`,
            line_order: 3,
            cross_doc_ref: invoiceNum,
            import_id: importId,
            import_concept: stageName,
            import_invoice_ref: invoiceNum
          }
        ];
      }
    }

    if (!lines.length) {
      lines = [
        {
          account_id: accTransito.id,
          third_party_id: supplierId,
          debit: amount,
          credit: 0,
          description: `Causación ${map.label} - Importación ${imp.number}`,
          line_order: 1,
          import_id: importId,
          import_concept: stageName,
          import_invoice_ref: invoiceNum
        },
        {
          account_id: accPayable.id,
          third_party_id: supplierId,
          debit: 0,
          credit: amount,
          description: `Causación ${map.label} - Importación ${imp.number} | Factura ${invoiceNum}${opts.comment ? ` | ${opts.comment}` : ''}`,
          line_order: 2,
          cross_doc_ref: invoiceNum,
          import_id: importId,
          import_concept: stageName,
          import_invoice_ref: invoiceNum
        }
      ];
    }

    const txData = {
      tx_type_id: txTypeId,
      number: 'AUTO',
      date: new Date().toISOString().slice(0, 10),
      description: `Causación ${map.label} Importación ${imp.number}${opts.invoiceId ? ` - Factura ${invoiceNum}` : ''}${opts.comment ? ` | ${opts.comment}` : ''}`,
      third_party_id: supplierId,
      status: 'active',
      is_import: true,
      import_id: importId,
      import_concept: stageName,
      import_invoice_ref: invoiceNum
    };

    const tx = await this.createTransaction(txData, lines);

    if (stageName === 'fob' && opts.invoiceId) {
      await pb.update('import_invoices', opts.invoiceId, { tx_fob_id: tx.id });
      // Si todas las facturas de la importación consolidada ya fueron causadas, reflejarlo en la cabecera
      try {
        const allInvs = await pb.listAll('import_invoices', { filter: `import_id="${pb.escapeFilterValue(importId)}"` });
        const allCaused = allInvs.length > 0 && allInvs.every((iv: any) => iv.id === opts.invoiceId || !!iv.tx_fob_id);
        if (allCaused && !imp.tx_fob_id) {
          await pb.update('imports', importId, { tx_fob_id: tx.id });
        }
      } catch (_) { }
    } else {
      const updateData: Record<string, any> = {};
      if (!imp[map.txField]) {
        updateData[map.txField] = tx.id;
        updateData[map.supplierField] = supplierId;
        updateData[map.invoiceField] = invoiceNum;
      }
      if (opts.stageExpenses) {
        updateData.stage_expenses = typeof opts.stageExpenses === 'string' ? opts.stageExpenses : JSON.stringify(opts.stageExpenses);
      }
      if (Object.keys(updateData).length > 0) {
        try {
          await pb.update('imports', importId, updateData);
        } catch (e) {
          // Si falla por stage_expenses no existiendo en PB, removerlo y actualizar campos básicos
          if (updateData.stage_expenses) {
            delete updateData.stage_expenses;
            if (Object.keys(updateData).length > 0) {
              await pb.update('imports', importId, updateData).catch(() => { });
            }
          }
        }
      }
    }

    await this.logAudit('POST_STAGE', 'imports', importId, `Causación contable etapa ${map.label} realizada. Transacción: ${tx.number}`);

    return tx;
  },

  /** Registra nota de ajuste contable por diferencia en costo */
  async postImportAdjustment(importId: string, stageName: string, deltaAmount: number, invoiceNum: string, reason: string = '') {
    if (!importId) throw new Error('Se requiere el ID de la importaciÃ³n.');
    if (!stageName) throw new Error('Se requiere el nombre de la etapa.');
    if (deltaAmount === 0) throw new Error('El monto de ajuste no puede ser cero.');

    const imp = await pb.get('imports', importId);

    const mappings: Record<string, { txField: string; supplierField: string; invoiceField: string; label: string }> = {
      fob: { txField: 'tx_fob_id', supplierField: 'supplier_id', invoiceField: 'supplier_invoice_num', label: 'FOB MercancÃ­a' },
      freight: { txField: 'tx_freight_id', supplierField: 'freight_supplier_id', invoiceField: 'freight_invoice_num', label: 'Flete Internacional' },
      insurance: { txField: 'tx_insurance_id', supplierField: 'insurance_supplier_id', invoiceField: 'insurance_invoice_num', label: 'Seguro Internacional' },
      customs: { txField: 'tx_customs_id', supplierField: 'customs_supplier_id', invoiceField: 'customs_invoice_num', label: 'Aduanas / DIAN' },
      local_carrier: { txField: 'tx_local_carrier_id', supplierField: 'local_carrier_id', invoiceField: 'local_carrier_invoice_num', label: 'Transporte Local' },
      local_other: { txField: 'tx_local_other_id', supplierField: 'local_other_supplier_id', invoiceField: 'local_other_invoice_num', label: 'Otros Gastos' },
    };

    const map = mappings[stageName];
    if (!map) throw new Error(`Etapa '${stageName}' no es vÃ¡lida.`);

    if (!imp[map.txField]) {
      throw new Error(`No se puede realizar un ajuste en ${map.label} porque aÃºn no ha sido causada.`);
    }

    const supplierId = imp[map.supplierField];
    if (!supplierId) throw new Error(`No se encontrÃ³ un proveedor asociado a la etapa ${map.label}.`);

    const cfg = await this.getImportConfig();
    const accTransito = await this.getImportTransitAccount(imp.number);

    const accountsCfg = cfg.accounting?.accounts || {};
    const stageAccountMapping: Record<string, string> = {
      fob: accountsCfg.fob_payable_account_code || '220505',
      freight: accountsCfg.freight_payable_account_code || '233545',
      insurance: accountsCfg.insurance_payable_account_code || '233555',
      customs: accountsCfg.customs_payable_account_code || '233595',
      local_carrier: accountsCfg.local_carrier_payable_account_code || '233545',
      local_other: accountsCfg.local_other_payable_account_code || '233595'
    };

    const targetAccountCode = stageAccountMapping[stageName];
    const accPayable = await _apiFindAccByCode(targetAccountCode).catch(async () => {
      const thirdParty = await pb.get('third_parties', supplierId);
      return await _apiResolvePayableAccountForThirdParty(thirdParty);
    });

    let txTypeId = '';
    const txTypes = await pb.listAll('transaction_types', { filter: 'code="NC"', perPage: 1 });
    if (txTypes.length) {
      txTypeId = txTypes[0].id;
    } else {
      const txTypesFC = await pb.listAll('transaction_types', { filter: 'code="FC"', perPage: 1 });
      if (txTypesFC.length) txTypeId = txTypesFC[0].id;
    }

    if (!txTypeId) throw new Error('No se encontrÃ³ ningÃºn tipo de transacciÃ³n contable vÃ¡lido para el ajuste (NC o FC).');

    const absDelta = Math.abs(deltaAmount);
    const isIncrease = deltaAmount > 0;

    const lines = [
      {
        account_id: accTransito.id,
        third_party_id: supplierId,
        debit: isIncrease ? absDelta : 0,
        credit: isIncrease ? 0 : absDelta,
        description: `Nota de Ajuste ${map.label} - ImportaciÃ³n ${imp.number}. Motivo: ${reason}`,
        line_order: 1
      },
      {
        account_id: accPayable.id,
        third_party_id: supplierId,
        debit: isIncrease ? 0 : absDelta,
        credit: isIncrease ? absDelta : 0,
        description: `Nota de Ajuste ${map.label} - ImportaciÃ³n ${imp.number} | Factura ${invoiceNum}. Motivo: ${reason}`,
        line_order: 2,
        cross_doc_ref: invoiceNum
      }
    ];

    const txData = {
      tx_type_id: txTypeId,
      number: 'AUTO',
      date: new Date().toISOString().slice(0, 10),
      description: `Ajuste Contable ${map.label} ImportaciÃ³n ${imp.number} | Factura ${invoiceNum}`,
      third_party_id: supplierId,
      status: 'active'
    };

    const tx = await this.createTransaction(txData, lines);
    await this.logAudit('POST_ADJUSTMENT', 'imports', importId, `Ajuste contable realizado en etapa ${map.label}. Diferencia: ${deltaAmount}. TransacciÃ³n: ${tx.number}`);

    return tx;
  },

  /** Finaliza la importación, traslada costo de Tránsito a Inventario y registra stock respetando estrictamente el % por proveedor */
  /**
   * Resuelve el registro en `third_parties` correspondiente a la empresa propia (ej. DOMESTIKO SAS)
   * usando company_nit, settings.company.nit o company_name. Nunca hace fallback a proveedores.
   */
  async resolveCompanyThirdParty(): Promise<any | null> {
    try {
      const companyNit = (await this.getSetting('company_nit').catch(() => '')) || '';
      const cleanNit = String(companyNit || '').replace(/\D/g, '');
      if (cleanNit) {
        const foundThird = await pb.list('third_parties', {
          filter: `doc_number ~ "${pb.escapeFilterValue(cleanNit)}" || doc_number = "${pb.escapeFilterValue(cleanNit)}"`,
          perPage: 1
        }).catch(() => ({ items: [] }));
        if (foundThird.items && foundThird.items.length) {
          return foundThird.items[0];
        }
      }
      const rawComp = await this.getSetting('company').catch(() => '');
      if (rawComp) {
        const compObj = typeof rawComp === 'string' ? JSON.parse(rawComp) : rawComp;
        const cNit = String(compObj?.nit || '').replace(/\D/g, '');
        if (cNit) {
          const foundByCNit = await pb.list('third_parties', {
            filter: `doc_number ~ "${pb.escapeFilterValue(cNit)}" || doc_number = "${pb.escapeFilterValue(cNit)}"`,
            perPage: 1
          }).catch(() => ({ items: [] }));
          if (foundByCNit.items && foundByCNit.items.length) {
            return foundByCNit.items[0];
          }
        }
      }
      const companyName = (await this.getSetting('company_name').catch(() => '')) || '';
      const searchWord = String(companyName).trim().split(/\s+/)[0] || '';
      if (searchWord && searchWord.length >= 3) {
        const foundByName = await pb.list('third_parties', {
          filter: `name ~ "${pb.escapeFilterValue(searchWord)}" || commercial_name ~ "${pb.escapeFilterValue(searchWord)}"`,
          perPage: 1
        }).catch(() => ({ items: [] }));
        if (foundByName.items && foundByName.items.length) {
          return foundByName.items[0];
        }
      }
    } catch (e) {
      console.warn('[resolveCompanyThirdParty] Aviso al resolver tercero de la empresa importadora:', e);
    }
    return null;
  },

  async capitalizeImport(
    importId: string,
    warehouseId: string,
    txTypeId: string,
    txNumber: string,
    customInvoicePcts?: Record<string, number>,
    lineInvoiceAssignments?: Record<string, string>
  ) {
    if (!importId) throw new Error('Se requiere el ID de la importación.');
    if (!warehouseId) throw new Error('Se requiere la bodega de destino.');
    if (!txTypeId) throw new Error('Se requiere el tipo de transacción contable.');
    if (!txNumber) throw new Error('Se requiere el número del comprobante contable.');

    const imp = await pb.get('imports', importId);
    if (imp.status === 'recibido') {
      throw new Error('Esta importación ya ha sido finalizada y capitalizada.');
    }
    const lines = await this.getImportLines(importId);
    if (!lines.length) {
      throw new Error('La importación no contiene productos para capitalizar.');
    }

    const cfg = await this.getImportConfig();
    const inventarioCode = cfg.accounting?.accounts?.inventario_account_code || '143501';

    const accTransito = await this.getImportTransitAccount(imp.number);
    const accInventario = await _apiFindAccByCode(inventarioCode);

    const totalAmount = imp.total || 0;
    if (totalAmount <= 0) {
      throw new Error('El valor total acumulado de la importación debe ser mayor a cero para capitalizar.');
    }

    // El cierre en contabilidad y movimiento de entrada a bodega debe pertenecer estrictamente a la empresa importadora
    const companyThirdParty = await this.resolveCompanyThirdParty();
    if (!companyThirdParty?.id) {
      throw new Error('No se encontró el tercero propio de la empresa importadora en Terceros (coincidente con el NIT/nombre configurado en Empresa). Regístralo antes de capitalizar para no asignar el cierre al proveedor internacional.');
    }
    const thirdPartyCapitalize = companyThirdParty.id;

    const wh = await pb.get('warehouses', warehouseId).catch(() => null);
    const whBranchId = wh?.branch_id || null;

    const txLines = [
      {
        account_id: accInventario.id,
        third_party_id: thirdPartyCapitalize,
        debit: totalAmount,
        credit: 0,
        description: `Capitalización Importación ${imp.number} - Ingreso a Bodega`,
        line_order: 1,
        branch_id: whBranchId,
        import_id: importId,
        import_concept: 'capitalization',
        import_invoice_ref: imp.supplier_invoice_num || ''
      },
      {
        account_id: accTransito.id,
        third_party_id: thirdPartyCapitalize,
        debit: 0,
        credit: totalAmount,
        description: `Capitalización Importación ${imp.number} - Cierre Cuenta Tránsito`,
        line_order: 2,
        branch_id: whBranchId,
        import_id: importId,
        import_concept: 'capitalization',
        import_invoice_ref: imp.supplier_invoice_num || ''
      }
    ];

    const txData = {
      tx_type_id: txTypeId,
      number: txNumber,
      date: new Date().toISOString().slice(0, 10),
      description: `Capitalización Importación ${imp.number}`,
      third_party_id: thirdPartyCapitalize,
      status: 'active',
      branch_id: whBranchId,
      is_import: true,
      import_id: importId,
      import_invoice_ref: imp.supplier_invoice_num || ''
    };

    const tx = await this.createTransaction(txData, txLines);

    // Sincronizar y persistir el consecutivo en transaction_types para respetar la serie contable
    try {
      const tt = await pb.get('transaction_types', txTypeId);
      const effectiveNum = tx.number || txNumber;
      const numMatch = String(effectiveNum).match(/(\d+)$/);
      if (numMatch) {
        const numVal = parseInt(numMatch[1], 10);
        if (numVal > Number(tt.consecutive || 0)) {
          await pb.update('transaction_types', txTypeId, { consecutive: numVal });
        }
      }
    } catch (ttErr) {
      console.warn('[capitalizeImport] Aviso al sincronizar consecutivo en transaction_types:', ttErr);
    }

    const movToday = new Date().toISOString().slice(0, 10);
    const movNumber = await this.getNextInventoryMovementNumber(movToday, 'ENTRADA');
    const movData = {
      number: movNumber,
      mov_type: 'ENTRADA',
      date: movToday,
      warehouse_id: warehouseId,
      branch_id: whBranchId,
      third_party_id: thirdPartyCapitalize,
      notes: `Ingreso físico por capitalización de Importación ${imp.number}. Transacción contable: ${tx.number}`,
      status: 'draft',
      tx_id: tx.id
    };

    const mov = await pb.create('inventory_movements', movData);

    // =========================================================================
    // CÁLCULO ESTRICTO DE COSTO INDIVIDUAL POR PRODUCTO AL CIERRE (CONSOLIDADO):
    // El porcentaje asignado por cada proveedor/factura comercial (cost_distribution_pct)
    // define el pool real de costo que le corresponde a sus productos.
    // Esto prevalece estrictamente sobre el prorrateo previo original.
    // =========================================================================
    const importInvoices = await this.getImportInvoices(importId).catch(() => []);
    const isConsolidatedEffective = Boolean(imp.is_consolidated) || (importInvoices && importInvoices.length > 0);

    // 1. Aplicar reasignaciones de factura por línea si se indicaron en el diálogo
    if (lineInvoiceAssignments && Object.keys(lineInvoiceAssignments).length > 0) {
      for (const l of lines) {
        if (lineInvoiceAssignments[l.id]) {
          l.import_invoice_id = lineInvoiceAssignments[l.id];
          const matchedInv = importInvoices.find((i: any) => i.id === l.import_invoice_id);
          if (matchedInv) {
            l.supplier_id = matchedInv.supplier_id || matchedInv.third_party_id || l.supplier_id;
          }
        }
      }
    }

    // 2. Persistir porcentajes personalizados de distribución si se recibieron desde el cierre
    if (customInvoicePcts && Object.keys(customInvoicePcts).length > 0) {
      for (const inv of importInvoices) {
        if (customInvoicePcts[inv.id] !== undefined) {
          const newPct = Number(customInvoicePcts[inv.id]) || 0;
          inv.cost_distribution_pct = newPct;
          await pb.update('import_invoices', inv.id, { cost_distribution_pct: newPct }).catch(() => { });
        }
      }
    }

    if (isConsolidatedEffective && importInvoices.length > 0) {
      try {
        const invoicesWithPct = importInvoices.filter((iv: any) => Number(iv.cost_distribution_pct) > 0);

        if (invoicesWithPct.length > 0) {
          const totalPct = invoicesWithPct.reduce((s: number, iv: any) => s + Number(iv.cost_distribution_pct), 0);

          if (totalPct > 0) {
            const totalImportCOP = totalAmount;

            for (const inv of invoicesWithPct) {
              const invPct = Number(inv.cost_distribution_pct);
              const normalizedRatio = totalPct === 100 ? (invPct / 100) : (invPct / totalPct);
              const invCostPool = totalImportCOP * normalizedRatio;

              // Líneas asociadas a esta factura o al proveedor de la factura
              const invLines = lines.filter((l: any) =>
                l.import_invoice_id === inv.id ||
                (!l.import_invoice_id && l.supplier_id && (l.supplier_id === inv.supplier_id || l.supplier_id === inv.third_party_id))
              );

              if (invLines.length > 0) {
                let totalMetric = 0;
                if (imp.proration_method === 'GROSS_WEIGHT') {
                  totalMetric = invLines.reduce((s: number, l: any) => s + (Number(l.peso_bruto_total) || 0), 0);
                } else if (imp.proration_method === 'CUBIC_VOLUME') {
                  totalMetric = invLines.reduce((s: number, l: any) => s + (Number(l.cubic_meters_total) || 0), 0);
                }
                if (totalMetric <= 0) {
                  totalMetric = invLines.reduce((s: number, l: any) => s + (Number(l.qty || 0) * Number(l.fob_price || 0)), 0);
                }

                for (const l of invLines) {
                  let lineMetric = 0;
                  if (imp.proration_method === 'GROSS_WEIGHT') {
                    lineMetric = Number(l.peso_bruto_total) || 0;
                  } else if (imp.proration_method === 'CUBIC_VOLUME') {
                    lineMetric = Number(l.cubic_meters_total) || 0;
                  }
                  if (lineMetric <= 0) {
                    lineMetric = Number(l.qty || 0) * Number(l.fob_price || 0);
                  }

                  const lineRatio = totalMetric > 0 ? (lineMetric / totalMetric) : (1 / invLines.length);
                  const assignedLineTotalCOP = Math.round(invCostPool * lineRatio);
                  const assignedUnitCostCOP = Number(l.qty || 0) > 0 ? Math.round((assignedLineTotalCOP / Number(l.qty)) * 100) / 100 : 0;

                  l.unit_cost_cop = assignedUnitCostCOP;
                  l.total_cop = assignedLineTotalCOP;

                  // Actualizar en import_lines en SQLite/PB de forma segura (sin campos inexistentes)
                  await pb.update('import_lines', l.id, {
                    unit_cost_cop: assignedUnitCostCOP,
                    total_cop: assignedLineTotalCOP,
                    import_invoice_id: inv.id,
                    supplier_id: inv.supplier_id || inv.third_party_id || l.supplier_id || ''
                  }).catch((updErr: any) => {
                    console.warn(`[CapitalizeImport] Aviso al actualizar import_line ${l.id}:`, updErr);
                  });
                }
              }
            }

            // Ajuste de centavos de cuadre exacto con el total de la importación
            const currentSumLines = lines.reduce((s: number, l: any) => s + (Number(l.total_cop) || 0), 0);
            const diffCents = totalImportCOP - currentSumLines;
            if (Math.abs(diffCents) > 0 && Math.abs(diffCents) < 100 && lines.length > 0) {
              lines[0].total_cop = (Number(lines[0].total_cop) || 0) + diffCents;
              lines[0].unit_cost_cop = Number(lines[0].qty || 0) > 0 ? Math.round((lines[0].total_cop / Number(lines[0].qty)) * 100) / 100 : lines[0].unit_cost_cop;
              await pb.update('import_lines', lines[0].id, {
                total_cop: lines[0].total_cop,
                unit_cost_cop: lines[0].unit_cost_cop
              }).catch(() => { });
            }
          }
        }
      } catch (distErr) {
        console.error('[CapitalizeImport] Error aplicando distribución manual de costos por proveedor:', distErr);
        throw new Error('Error al calcular el prorrateo real según porcentaje del proveedor: ' + (distErr as any)?.message);
      }
    }

    // Cuadre exacto obligatorio entre el costo contable capitalizado (totalAmount) y las líneas de inventario:
    const initialLinesSum = lines.reduce((s: number, l: any) => s + (Number(l.total_cop) || (Number(l.qty || 0) * Number(l.unit_cost_cop || 0))), 0);
    if (Math.abs(initialLinesSum - totalAmount) > 1 && initialLinesSum > 0) {
      const scaleRatio = totalAmount / initialLinesSum;
      let accumScaledTotal = 0;
      for (let i = 0; i < lines.length; i++) {
        const l = lines[i];
        if (i === lines.length - 1) {
          l.total_cop = totalAmount - accumScaledTotal;
        } else {
          l.total_cop = Math.round((Number(l.total_cop) || (Number(l.qty || 0) * Number(l.unit_cost_cop || 0))) * scaleRatio);
          accumScaledTotal += l.total_cop;
        }
        l.unit_cost_cop = Number(l.qty || 0) > 0 ? (Math.round((l.total_cop / Number(l.qty)) * 100) / 100) : 0;
        await pb.update('import_lines', l.id, {
          total_cop: l.total_cop,
          unit_cost_cop: l.unit_cost_cop
        }).catch(() => { });
      }
    }

    const [lotConfigs, palletConfigsForSync] = await Promise.all([
      this.getImportLotConfigs(importId).catch(() => []),
      pb.listAll('import_pallet_configs', {
        filter: `import_id="${pb.escapeFilterValue(importId)}"`,
        sort: 'created'
      }).catch(() => []),
    ]);

    await this.syncImportLinesToProducts(lines, palletConfigsForSync, true);

    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      await pb.create('inventory_movement_lines', {
        movement_id: mov.id,
        product_id: l.product_id,
        qty: l.qty,
        unit_cost: l.unit_cost_cop || 0,
        notes: `Importación ${imp.number} - Línea ${i + 1}${l.lot_number ? ` (Lote: ${l.lot_number})` : ''}`,
        line_order: i + 1
      });

      // Registrar o actualizar lotes en inventory_lots (multi-lote o fallback legacy)
      const lineLots = lotConfigs.filter((lc: any) => lc.import_line_id === l.id || (!lc.import_line_id && lc.product_id === l.product_id));

      if (lineLots.length > 0) {
        for (const lotCfg of lineLots) {
          const lotNum = String(lotCfg.lot_number || '').trim();
          const lotQty = Number(lotCfg.qty || 0);
          if (!lotNum || lotQty <= 0) continue;

          try {
            const existingLots = await pb.listAll('inventory_lots', {
              filter: `product_id="${pb.escapeFilterValue(l.product_id)}" && warehouse_id="${pb.escapeFilterValue(warehouseId)}" && lot_number="${pb.escapeFilterValue(lotNum)}"`,
              perPage: 1
            });
            if (existingLots.length) {
              const exLot = existingLots[0];
              const isSameImport = exLot.import_id === importId;
              const currentLotQty = isSameImport ? 0 : Number(exLot.qty_on_hand || 0);
              const addQty = lotQty;
              const newQty = currentLotQty + addQty;
              const newCost = newQty > 0 ? (((currentLotQty * Number(exLot.unit_cost || 0)) + (addQty * Number(l.unit_cost_cop || 0))) / newQty) : Number(l.unit_cost_cop || 0);
              await pb.update('inventory_lots', exLot.id, {
                initial_qty: isSameImport ? lotQty : Number(exLot.initial_qty || 0) + lotQty,
                qty_on_hand: newQty,
                unit_cost: Math.round(newCost * 100) / 100,
                status: newQty <= 0 ? 'depleted' : 'active',
                import_id: importId
              });
            } else {
              await pb.create('inventory_lots', {
                product_id: l.product_id,
                warehouse_id: warehouseId,
                lot_number: lotNum,
                manufacturing_date: lotCfg.manufacturing_date || '',
                expiry_date: lotCfg.expiry_date || '',
                initial_qty: lotQty,
                qty_on_hand: lotQty,
                unit_cost: Number(l.unit_cost_cop || 0),
                import_id: importId,
                supplier_id: l.supplier_id || imp.supplier_id || '',
                status: 'active'
              });
            }
          } catch (lotErr) {
            console.warn(`[CapitalizeImport] Aviso al actualizar inventory_lots para lote ${lotNum}:`, lotErr);
          }
        }
      } else if (l.lot_number) {
        // Fallback para importaciones legacy sin desglose multi-lote
        try {
          const existingLots = await pb.listAll('inventory_lots', {
            filter: `product_id="${pb.escapeFilterValue(l.product_id)}" && warehouse_id="${pb.escapeFilterValue(warehouseId)}" && lot_number="${pb.escapeFilterValue(l.lot_number)}"`,
            perPage: 1
          });
          if (existingLots.length) {
            const exLot = existingLots[0];
            const isSameImport = exLot.import_id === importId;
            const currentLotQty = isSameImport ? 0 : Number(exLot.qty_on_hand || 0);
            const addQty = Number(l.qty || 0);
            const newQty = currentLotQty + addQty;
            const newCost = newQty > 0 ? (((currentLotQty * Number(exLot.unit_cost || 0)) + (addQty * Number(l.unit_cost_cop || 0))) / newQty) : Number(l.unit_cost_cop || 0);
            await pb.update('inventory_lots', exLot.id, {
              initial_qty: isSameImport ? Number(l.qty || 0) : Number(exLot.initial_qty || 0) + Number(l.qty || 0),
              qty_on_hand: newQty,
              unit_cost: Math.round(newCost * 100) / 100,
              status: newQty <= 0 ? 'depleted' : 'active',
              import_id: importId
            });
          } else {
            await pb.create('inventory_lots', {
              product_id: l.product_id,
              warehouse_id: warehouseId,
              lot_number: l.lot_number,
              manufacturing_date: l.manufacturing_date || '',
              expiry_date: l.expiry_date || '',
              initial_qty: Number(l.qty || 0),
              qty_on_hand: Number(l.qty || 0),
              unit_cost: Number(l.unit_cost_cop || 0),
              import_id: importId,
              supplier_id: l.supplier_id || imp.supplier_id || '',
              status: 'active'
            });
          }
        } catch (lotErr) {
          console.warn('[CapitalizeImport] Aviso al actualizar inventory_lots:', lotErr);
        }
      }
    }

    // Generar estibas físicas en inventory_pallets si existen configuraciones de palletizado
    try {
      const palletConfigs = await pb.listAll('import_pallet_configs', {
        filter: `import_id="${pb.escapeFilterValue(importId)}"`,
        sort: 'created'
      });
      if (palletConfigs.length) {
        // Limpiar estibas previas huérfanas de este import_id para garantizar idempotencia
        const existingPallets = await pb.listAll('inventory_pallets', {
          filter: `import_id="${pb.escapeFilterValue(importId)}"`
        }).catch(() => []);
        for (const ep of existingPallets) {
          await pb.delete('inventory_pallets', ep.id).catch(() => { });
        }

        const impCleanNum = String(imp.number || '').replace(/^[^\d]+/, '') || '001';
        let palletSeq = 1;
        for (const cfg of palletConfigs) {
          const numPallets = Number(cfg.pallet_qty || 1);
          let matchingLotId = '';
          if (cfg.lot_number) {
            const lotMatch = await pb.listAll('inventory_lots', {
              filter: `product_id="${pb.escapeFilterValue(cfg.product_id)}" && warehouse_id="${pb.escapeFilterValue(warehouseId)}" && lot_number="${pb.escapeFilterValue(cfg.lot_number)}"`,
              perPage: 1
            }).catch(() => []);
            if (lotMatch.length) matchingLotId = lotMatch[0].id;
          }

          for (let p = 1; p <= numPallets; p++) {
            const palletCode = `PLT-${impCleanNum}-${String(palletSeq).padStart(3, '0')}`;
            await pb.create('inventory_pallets', {
              pallet_code: palletCode,
              warehouse_id: warehouseId,
              location_code: '',
              product_id: cfg.product_id,
              lot_id: matchingLotId || null,
              boxes_initial: Number(cfg.boxes_per_pallet || 0),
              boxes_current: Number(cfg.boxes_per_pallet || 0),
              units_per_box: Number(cfg.units_per_box || 1),
              units_available: Number(cfg.boxes_per_pallet || 0) * Number(cfg.units_per_box || 1),
              pallet_type: cfg.pallet_type || 'ESTANDAR_120x100',
              height_cm: Number(cfg.height_cm || 0),
              gross_weight_kg: Number(cfg.gross_weight_kg || 0),
              import_id: importId,
              status: 'full',
              notes: `Estiba ${p} de ${numPallets}${cfg.lot_number ? ` | Lote: ${cfg.lot_number}` : ''}`
            }).catch(() => { });
            palletSeq++;
          }
        }
      }
    } catch (palletErr) {
      console.warn('[CapitalizeImport] Aviso al generar inventory_pallets:', palletErr);
    }

    await this.applyInventoryMovement(mov.id);

    // ── RECONCILIACIÓN POST-CAPITALIZACIÓN CON STOCK REAL DE BODEGA ──
    // Si la bodega ya tenía ventas previas (stock físico inferior a lo importado),
    // reconciliar lotes y estibas recién creados mediante FEFO para reflejar la realidad física.
    for (const l of lines) {
      try {
        const stockRows = await this.getInventoryStock({ warehouseId, productId: l.product_id }).catch(() => []);
        const realStock = Math.max(0, Number(stockRows[0]?.qty_on_hand || 0));

        // Obtener todos los lotes de este producto en la bodega
        const prodLots = await pb.listAll('inventory_lots', {
          filter: `product_id="${pb.escapeFilterValue(l.product_id)}" && warehouse_id="${pb.escapeFilterValue(warehouseId)}"`,
          sort: 'created'
        });

        const totalLotStock = prodLots.reduce((acc: number, lt: any) => acc + Number(lt.qty_on_hand || 0), 0);
        if (totalLotStock > realStock) {
          let unitsToDeduct = totalLotStock - realStock;
          for (const lt of prodLots) {
            if (unitsToDeduct <= 0) break;
            const curQ = Number(lt.qty_on_hand || 0);
            const deduct = Math.min(curQ, unitsToDeduct);
            const nQ = Math.max(0, curQ - deduct);
            await pb.update('inventory_lots', lt.id, {
              qty_on_hand: nQ,
              status: nQ <= 0 ? 'depleted' : 'active'
            });
            unitsToDeduct -= deduct;
          }
        }

        // Reconciliar estibas
        const prodPallets = await pb.listAll('inventory_pallets', {
          filter: `product_id="${pb.escapeFilterValue(l.product_id)}" && warehouse_id="${pb.escapeFilterValue(warehouseId)}"`,
          sort: 'pallet_code,created'
        });
        const totalPltUnits = prodPallets.reduce((acc: number, pl: any) => acc + Number(pl.units_available || 0), 0);
        if (totalPltUnits > realStock) {
          let unitsToDeduct = totalPltUnits - realStock;
          for (const pl of prodPallets) {
            if (unitsToDeduct <= 0) break;
            const curU = Number(pl.units_available || 0);
            const deduct = Math.min(curU, unitsToDeduct);
            const nU = Math.max(0, curU - deduct);
            const uBox = Number(pl.units_per_box || 1);
            const nB = Math.ceil(nU / uBox);
            await pb.update('inventory_pallets', pl.id, {
              units_available: nU,
              boxes_current: nB,
              status: nU <= 0 ? 'depleted' : (nB < Number(pl.boxes_initial || nB) ? 'partial' : 'full')
            });
            unitsToDeduct -= deduct;
          }
        }
      } catch (recErr) {
        console.warn(`[CapitalizeImport] Aviso en reconciliación de lote/estiba para ${l.product_id}:`, recErr);
      }
    }

    await pb.update('imports', importId, {
      status: 'recibido',
      capitalization_tx_id: tx.id,
      capitalization_mov_id: mov.id
    });

    await this.logAudit('CAPITALIZE', 'imports', importId, `Importación capitalizada y trasladada a bodega. Transacción: ${tx.number}. Movimiento: ${mov.number}`);

    return { tx, mov };
  },

  /** Pre-flight check para evaluar si una importación capitalizada puede ser reabierta de forma segura */
  async checkImportReopenPreflight(importId: string) {
    const imp = await pb.get('imports', importId, { expand: 'supplier_id' });
    if (imp.status !== 'recibido') {
      throw new Error(`La importación ${imp.number} no está en estado "recibido". Estado actual: ${imp.status}`);
    }

    // 1. Identificar Movimiento de Inventario de CAPITALIZACIÓN (exclusivo de bodega)
    let mov: any = null;
    if (imp.capitalization_mov_id) {
      mov = await pb.get('inventory_movements', imp.capitalization_mov_id).catch(() => null);
    }
    if (!mov) {
      const foundMovs = await pb.listAll('inventory_movements', {
        filter: `notes ~ "Capitalización" && notes ~ "${imp.number}" && status="applied"`,
        sort: '-id',
        perPage: 1
      }).catch(() => []);
      if (foundMovs.length) mov = foundMovs[0];
    }

    // 2. Identificar Transacción Contable de CAPITALIZACIÓN (1435 vs 1465)
    // IMPORTANTE: Únicamente se anula el asiento de capitalización (ingreso físico a inventario).
    // Las causaciones de FOB, fletes, seguros, aranceles y facturas comerciales NO se tocan.
    let tx: any = null;
    const targetTxId = imp.capitalization_tx_id || mov?.tx_id || null;
    if (targetTxId) {
      tx = await pb.get('transactions', targetTxId).catch(() => null);
    }
    if (!tx) {
      const foundTxs = await pb.listAll('transactions', {
        filter: `description ~ "Capitalización" && (import_id="${pb.escapeFilterValue(imp.id)}" || description ~ "${imp.number}") && status!="voided"`,
        sort: '-id',
        perPage: 1
      }).catch(() => []);
      if (foundTxs.length) tx = foundTxs[0];
    }

    const issues: string[] = [];
    const warnings: string[] = [];
    const stockChecks: Array<{
      productId: string;
      code: string;
      name: string;
      requiredQty: number;
      currentStock: number;
      sufficient: boolean;
    }> = [];

    // 3. Evaluar existencias de inventario
    if (mov) {
      const movLines = await this.getInventoryMovementLines(mov.id);
      const allowNegative = await this.isNegativeStockAllowed();

      for (const line of movLines) {
        const prod = line.expand?.product_id || (line.product_id ? await pb.get('products', line.product_id).catch(() => null) : null);
        const prodName = prod ? `${prod.code || ''} - ${prod.name || ''}`.trim() : line.product_id;
        const stockArr = await this.getInventoryStock({ warehouseId: mov.warehouse_id, productId: line.product_id }).catch(() => []);
        const currentQty = Number(stockArr[0]?.qty_on_hand || 0);
        const requiredQty = Number(line.qty || 0);
        const sufficient = allowNegative || (currentQty - requiredQty >= 0);

        stockChecks.push({
          productId: line.product_id,
          code: prod?.code || '',
          name: prod?.name || line.product_id,
          requiredQty,
          currentStock: currentQty,
          sufficient
        });

        if (!sufficient) {
          issues.push(`• ${prodName}: Stock actual de ${currentQty} en bodega, se requieren ${requiredQty} para revertir sin generar saldo negativo.`);
        }
      }
    } else {
      warnings.push('No se localizó un movimiento de inventario activo asociado. Se revertirá la contabilidad y estado del expediente.');
    }

    // 4. Evaluar Reservas Comerciales Asociadas
    const resLines = await pb.listAll('sales_reservation_lines', {
      filter: `import_id="${pb.escapeFilterValue(importId)}" && status="ready_to_dispatch"`,
      expand: 'reservation_id'
    }).catch(() => []);

    if (resLines.length > 0) {
      warnings.push(`Hay ${resLines.length} línea(s) de reserva de clientes en estado "Lista para Despacho" que serán pausadas temporalmente.`);
    }

    // 5. Evaluar Lotes y Estibas WMS
    const lots = await pb.listAll('inventory_lots', {
      filter: `import_id="${pb.escapeFilterValue(importId)}"`
    }).catch(() => []);

    for (const lot of lots) {
      const qOnHand = Number(lot.qty_on_hand || 0);
      const qInit = Number(lot.initial_qty || 0);
      if (qOnHand < qInit) {
        issues.push(`• Lote ${lot.lot_number}: Saldo actual en bodega (${qOnHand}) es inferior al ingresado por la importación (${qInit}), lo que indica salidas o ventas de este lote.`);
      }
    }

    const pallets = await pb.listAll('inventory_pallets', {
      filter: `import_id="${pb.escapeFilterValue(importId)}"`
    }).catch(() => []);

    return {
      canReopen: issues.length === 0,
      issues,
      warnings,
      movement: mov,
      movements: mov ? [mov] : [],
      transaction: tx,
      transactions: tx ? [tx] : [],
      stockChecks,
      affectedReservationsCount: resLines.length,
      lotsCount: lots.length,
      palletsCount: pallets.length,
      importData: imp
    };
  },

  /** Ejecuta la reapertura y descapitalización controlada de la importación */
  async reopenCapitalizedImport(importId: string, reason: string) {
    if (!reason || reason.trim().length < 5) {
      throw new Error('Debes indicar un motivo de reapertura claro para la auditoría (mínimo 5 caracteres).');
    }

    const preflight = await this.checkImportReopenPreflight(importId);
    if (!preflight.canReopen) {
      throw new Error(`No es posible reabrir la importación debido a los siguientes conflictos de inventario:\n${preflight.issues.join('\n')}`);
    }

    const imp = preflight.importData;
    const mov = preflight.movement;
    const tx = preflight.transaction;

    // A. Revertir movimiento físico de bodega de capitalización
    if (mov && mov.status === 'applied') {
      await this.unapplyMovementForEdit(mov.id);
      await pb.update('inventory_movements', mov.id, {
        status: 'voided',
        notes: `${mov.notes || ''} | [ANULADO POR REAPERTURA: ${reason.trim()}]`.trim()
      }).catch(() => { });
    }

    // B. Revertir Lotes asociados (eliminar o agotar los creados por la importación)
    try {
      const lots = await pb.listAll('inventory_lots', {
        filter: `import_id="${pb.escapeFilterValue(importId)}"`
      });
      for (const lot of lots) {
        try {
          await pb.delete('inventory_lots', lot.id);
        } catch {
          // Si no se puede eliminar por integridad referencial, actualizar a depleted (válido en schema PB)
          await pb.update('inventory_lots', lot.id, {
            status: 'depleted',
            qty_on_hand: 0,
            notes: `${lot.notes || ''} | Revertido por reapertura de importación ${imp.number}`.trim()
          }).catch(() => { });
        }
      }
    } catch (lotErr) {
      console.warn('[reopenCapitalizedImport] Advertencia al ajustar lotes:', lotErr);
    }

    // C. Revertir Estibas / Pallets WMS
    try {
      const pallets = await pb.listAll('inventory_pallets', {
        filter: `import_id="${pb.escapeFilterValue(importId)}"`
      });
      for (const plt of pallets) {
        await pb.delete('inventory_pallets', plt.id).catch(() => { });
      }
    } catch (pltErr) {
      console.warn('[reopenCapitalizedImport] Advertencia al limpiar estibas:', pltErr);
    }

    // D. Revertir Contabilidad: Anular ÚNICAMENTE el asiento de capitalización (1435 Bodega vs 1465 Tránsito)
    // NUNCA anular causaciones de compras FOB, fletes, seguros, aduana ni facturas comerciales
    if (tx && tx.status !== 'voided') {
      await this.voidTransaction(tx.id, `Anulación de capitalización por reapertura de importación ${imp.number}. Motivo: ${reason.trim()}`);
    }

    // E. Pausar Reservas Comerciales Asociadas
    try {
      const reservationLines = await pb.listAll('sales_reservation_lines', {
        filter: `import_id="${pb.escapeFilterValue(importId)}" && status="ready_to_dispatch"`,
      });
      const affectedResIds = new Set<string>();
      for (const rl of reservationLines) {
        affectedResIds.add(rl.reservation_id);
        await pb.update('sales_reservation_lines', rl.id, {
          status: 'active',
          notes: `${rl.notes || ''} | Pausado por reapertura de importación ${imp.number}`.trim(),
        }).catch(() => { });
      }
      for (const resId of affectedResIds) {
        await pb.update('sales_reservations', resId, {
          notes: `Mercancía en pausa temporal por reapertura y reajuste de importación ${imp.number}.`,
        }).catch(() => { });
      }
    } catch (resErr) {
      console.warn('[reopenCapitalizedImport] Advertencia al pausar reservas:', resErr);
    }

    // F. Actualizar cabecera de la Importación a estado nacionalización
    const newCount = (Number(imp.reopened_count) || 0) + 1;
    const dateStr = new Date().toISOString().slice(0, 19).replace('T', ' ');
    const noteEntry = `[REAPERTURA #${newCount} - ${dateStr}]: ${reason.trim()}`;

    await pb.update('imports', importId, {
      status: 'nacionalizacion',
      capitalization_tx_id: '',
      capitalization_mov_id: '',
      reopened_count: newCount,
      reopened_reason: reason.trim(),
      reopened_at: dateStr,
      notes: imp.notes ? `${imp.notes}\n${noteEntry}` : noteEntry
    });

    await this.logAudit('REOPEN', 'imports', importId, `Importación reabierta: ${imp.number} (Intento #${newCount}) | Motivo: ${reason.trim()}`);

    return {
      success: true,
      importNumber: imp.number,
      reopenedCount: newCount,
      voidedTxNumber: tx?.number || null,
      unappliedMovNumber: mov?.number || null
    };
  },

  // â”€â”€ Inmobiliarias (F9) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

  async getInmoProperties(activeOnly = true) {
    const filter = activeOnly ? 'active=true' : '';
    return pb.listAll('inmo_properties', {
      filter,
      sort: 'code',
      expand: 'owner_id',
    });
  },

  async getInmoContracts(activeOnly = true, typeFilter?: 'EMITIDO' | 'RECIBIDO' | 'ALL') {
    let filter = activeOnly ? 'active=true' : '';
    const selectedType = typeFilter || 'EMITIDO';
    if (selectedType !== 'ALL') {
      const typeExpr = selectedType === 'EMITIDO'
        ? 'type != "RECIBIDO"'
        : `type="${selectedType}"`;
      filter = filter ? `(${filter}) && ${typeExpr}` : typeExpr;
    }
    return pb.listAll('inmo_contracts', {
      filter,
      sort: 'number',
      expand: 'property_id,property_id.owner_id,tenant_id,lessor_id',
    });
  },

  async getInmoInvoices(opts = {}) {
    const { page = 1, perPage = 50, filter = '', sort = '-date' } = opts;
    return pb.list('inmo_invoices', {
      page, perPage, filter, sort,
      expand: 'contract_id,contract_id.property_id,contract_id.property_id.owner_id,contract_id.tenant_id',
    });
  },

  async getInmoInvoiceLines(invoiceId) {
    const safe = pb.escapeFilterValue(invoiceId);
    return pb.listAll('inmo_invoice_lines', {
      filter: `invoice_id="${safe}"`,
      sort: 'line_order',
    });
  },

  async getInmoMaintenances(opts: any = {}) {
    const { filter = '', sort = '-scheduled_date' } = opts;
    return pb.listAll('inmo_maintenance', {
      filter,
      sort,
      expand: 'property_id,contract_id,provider_id',
    });
  },

  async getInmoDocuments(opts: any = {}) {
    const { filter = '', sort = '-id' } = opts;
    return pb.listAll('inmo_documents', {
      filter,
      sort,
      expand: 'property_id,contract_id',
    });
  },

  async generateInmoInvoices(period, dueDate = '') {
    const safePeriod = pb.escapeFilterValue(period);
    const contracts = await this.getInmoContracts(true);
    if (!contracts.length) throw new Error('No hay contratos activos registrados.');

    // Validar facturas ya existentes para este período (excluyendo anuladas)
    const existing = await pb.listAll('inmo_invoices', {
      filter: `period="${safePeriod}"`,
      perPage: 200,
    });
    const existingContractIds = new Set(existing.filter(i => i.status !== 'voided').map(i => i.contract_id));

    // Filtrar contratos vigentes cuyas fechas cubran el período solicitado (formato: YYYY-MM)
    const toCreate = contracts.filter(c => {
      if (c.status !== 'VIGENTE' || existingContractIds.has(c.id)) return false;
      if (c.start_date && c.start_date.slice(0, 7) > period) return false;
      if (c.end_date && c.end_date.slice(0, 7) < period) return false;
      return true;
    });

    if (!toCreate.length) throw new Error(`Todos los contratos vigentes ya tienen factura activa o están fuera de rango para el período ${period}.`);

    // Leer configuraciones de Inmobiliaria y Facturación General (prices_include_iva)
    let inmoCfg: any = {};
    try {
      const rawInmoCfg = await this.getSetting('inmo_config_v1');
      if (rawInmoCfg) inmoCfg = JSON.parse(rawInmoCfg);
    } catch (_) { }

    let generalPricesIncludeIva = false;
    try {
      const rawSalesCfg = await this.getSetting('sales_config_v1');
      if (rawSalesCfg) {
        const parsedSales = JSON.parse(rawSalesCfg);
        generalPricesIncludeIva = !!parsedSales?.operational?.prices_include_iva;
      }
    } catch (_) { }

    const pricesIncludeIva = inmoCfg.prices_include_tax !== undefined
      ? !!inmoCfg.prices_include_tax
      : generalPricesIncludeIva;

    const dateStr = period + '-01';
    const dueDateStr = dueDate || (period + '-10');
    let created = 0;

    for (const contract of toCreate) {
      const prop = contract.expand?.property_id;
      const commRate = prop?.commission_rate !== undefined && prop?.commission_rate !== null ? Number(prop.commission_rate) : 0;
      const monthlyRent = Number(contract.monthly_rent || 0);

      // Consultar mantenimientos completados y no deducidos para este contrato/inmueble
      let pendingMnts: any[] = [];
      try {
        const propIdFilter = prop?.id ? `property_id="${prop.id}"` : '';
        const contIdFilter = `contract_id="${contract.id}"`;
        const orFilter = propIdFilter ? `(${contIdFilter} || ${propIdFilter})` : contIdFilter;
        pendingMnts = await pb.listAll('inmo_maintenance', {
          filter: `status="COMPLETADO" && (is_deducted=false || is_deducted=null) && ${orFilter}`
        });
      } catch (_) {
        pendingMnts = [];
      }

      // Calcular montos de mantenimientos a favor/cargo de inquilino o propietario
      let ownerMntDeductions = 0;
      let tenantMntCharges = 0;
      const ownerMntList: any[] = [];
      const tenantMntList: any[] = [];

      for (const m of pendingMnts) {
        const cost = Number(m.actual_cost || m.estimated_cost || 0);
        if (cost <= 0) continue;
        if (m.charged_to === 'PROPIETARIO') {
          ownerMntDeductions += cost;
          ownerMntList.push(m);
        } else if (m.charged_to === 'INQUILINO') {
          tenantMntCharges += cost;
          tenantMntList.push(m);
        }
      }

      let rentBase = monthlyRent;
      let taxAmount = 0;
      let totalAmount = monthlyRent + tenantMntCharges;
      let commissionAmount = 0;
      let netToOwner = 0;

      if (commRate > 0) {
        // CASO A: MANDATO / INTERMEDIACIÓN (Comisión > 0%)
        commissionAmount = Math.round(monthlyRent * (commRate / 100));
        // Deducir comisión y mantenimientos al propietario
        netToOwner = Math.max(0, monthlyRent - commissionAmount - ownerMntDeductions);
        rentBase = monthlyRent;
        taxAmount = 0;
      } else {
        // CASO B: ARRENDAMIENTO ESTÁNDAR DIRECTO (COMISIÓN 0%)
        const rentHasIva = !!inmoCfg.rent_has_iva;
        const rentIvaRate = rentHasIva ? (parseFloat(inmoCfg.rent_iva_rate) || 19) : 0;

        if (rentHasIva && rentIvaRate > 0) {
          if (pricesIncludeIva) {
            // PRECIOS TIENEN IVA INCLUIDO (TAX-IN)
            const rentWithTax = monthlyRent;
            rentBase = Math.round(rentWithTax / (1 + (rentIvaRate / 100)));
            taxAmount = rentWithTax - rentBase;
            totalAmount = rentWithTax + tenantMntCharges;
          } else {
            // PRECIOS NO INCLUYEN IVA (TAX-OUT)
            rentBase = monthlyRent;
            taxAmount = Math.round(rentBase * (rentIvaRate / 100));
            totalAmount = rentBase + taxAmount + tenantMntCharges;
          }
        } else {
          rentBase = monthlyRent;
          taxAmount = 0;
          totalAmount = monthlyRent + tenantMntCharges;
        }
        commissionAmount = 0;
        netToOwner = 0;
      }

      // Generar consecutivo de factura
      const randomPart = String(Date.now()).slice(-4);
      const invoiceNum = `IA-${period.replace('-', '')}-${randomPart}-${created + 1}`;

      const notesArr = [`Facturación canon de arrendamiento período ${period}. Inmueble: ${prop?.title || ''}.`];
      if (ownerMntDeductions > 0) {
        notesArr.push(`Deducciones mantenimiento a propietario: -$${ownerMntDeductions.toLocaleString('es-CO')}.`);
      }
      if (tenantMntCharges > 0) {
        notesArr.push(`Cobros adicionales mantenimiento a inquilino: +$${tenantMntCharges.toLocaleString('es-CO')}.`);
      }

      const inv = await pb.create('inmo_invoices', {
        number: invoiceNum,
        period: safePeriod,
        contract_id: contract.id,
        date: dateStr,
        due_date: dueDateStr,
        rent_amount: rentBase,
        other_amount: tenantMntCharges,
        tax_amount: taxAmount,
        commission_amount: commissionAmount,
        net_to_owner: netToOwner,
        total: totalAmount,
        status: 'draft',
        notes: notesArr.join(' '),
      });

      let currentOrder = 1;
      // Línea principal de canon
      await pb.create('inmo_invoice_lines', {
        invoice_id: inv.id,
        description: 'Canon de arrendamiento',
        amount: rentBase,
        line_order: currentOrder++,
      });

      // Línea de IVA si aplica
      if (taxAmount > 0) {
        await pb.create('inmo_invoice_lines', {
          invoice_id: inv.id,
          description: `IVA Arrendamiento (${inmoCfg.rent_iva_rate || 19}%)`,
          amount: taxAmount,
          line_order: currentOrder++,
        });
      }

      // Líneas de cobro a inquilino por reparaciones
      for (const tm of tenantMntList) {
        await pb.create('inmo_invoice_lines', {
          invoice_id: inv.id,
          description: `Reparación / Mantenimiento: ${tm.title || tm.code}`,
          amount: Number(tm.actual_cost || tm.estimated_cost || 0),
          line_order: currentOrder++,
        });
        // Marcar orden como deducida/facturada
        await pb.update('inmo_maintenance', tm.id, { is_deducted: true }).catch(() => null);
      }

      // Marcar órdenes deducidas al propietario
      for (const om of ownerMntList) {
        await pb.update('inmo_maintenance', om.id, { is_deducted: true }).catch(() => null);
      }

      created++;
    }

    return created;
  },

  async sendInmoInvoicesToSales(period) {
    const safePeriod = pb.escapeFilterValue(period);
    const inmoList = await pb.listAll('inmo_invoices', {
      filter: `period="${safePeriod}"`,
      expand: 'contract_id,contract_id.property_id,contract_id.property_id.owner_id,contract_id.tenant_id',
      perPage: 200,
    });
    const validInmo = inmoList.filter((i: any) => i.status !== 'voided');
    if (!validInmo.length) {
      throw new Error(`No hay facturas de arrendamiento para el período ${period}.`);
    }

    const [fvTypesRes, fvResList, warehousesRes, productsRes, existingSales] = await Promise.all([
      pb.list('transaction_types', { filter: 'code="FV" && active=true', perPage: 1 }).catch(() => ({ items: [] })),
      pb.listAll('dian_resolutions', { filter: 'document_type="FV" && active=true' }).catch(() => []),
      pb.list('warehouses', { perPage: 10 }).catch(() => ({ items: [] })),
      pb.list('products', { filter: 'active=true', perPage: 50 }).catch(() => ({ items: [] })),
      pb.listAll('invoices', { fields: 'id,number,cross_doc_ref', perPage: 500 }).catch(() => []),
    ]);

    const fvTxType = fvTypesRes.items?.[0];
    if (!fvTxType) throw new Error('No se encontró un tipo de transacción FV activo para Facturación Comercial.');

    const fvRes = fvResList?.[0] || null;
    const prefix = (fvRes?.prefix || fvTxType.prefix || 'FE').trim();
    let nextNum = Math.max(Number(fvRes?.current_number || 0), 0) + 1;
    const usedNumbers = new Set(existingSales.map((s: any) => String(s.number || '').trim()));
    const alreadySentRefs = new Set(existingSales.map((s: any) => String(s.cross_doc_ref || '').trim()).filter(Boolean));

    const prodItems = productsRes.items || [];
    const defaultServiceProd = prodItems.find((p: any) => String(p.type || p.product_type || '').toUpperCase() === 'SERVICIO') || prodItems[0] || null;
    const defaultWh = warehousesRes.items?.[0]?.id || '';

    const calcDv = (nitRaw: string) => {
      const clean = String(nitRaw || '').replace(/[^0-9]/g, '');
      if (!clean) return '';
      const weights = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
      let sum = 0;
      for (let i = 0; i < clean.length && i < weights.length; i++) {
        sum += parseInt(clean.charAt(clean.length - 1 - i), 10) * weights[i];
      }
      const rem = sum % 11;
      return String(rem > 1 ? 11 - rem : rem);
    };

    let created = 0;
    let skipped = 0;

    for (const inv of validInmo) {
      if (alreadySentRefs.has(inv.number)) {
        skipped++;
        continue;
      }

      const contract = inv.expand?.contract_id;
      const prop = contract?.expand?.property_id;
      const owner = prop?.expand?.owner_id;
      const tenantId = contract?.tenant_id || contract?.expand?.tenant_id?.id;
      if (!tenantId) continue;

      while (usedNumbers.has(`${prefix}-${String(nextNum).padStart(8, '0')}`)) {
        nextNum++;
      }
      const feNumber = `${prefix}-${String(nextNum).padStart(8, '0')}`;
      usedNumbers.add(feNumber);
      nextNum++;

      const isMandate = (inv.commission_amount || 0) > 0 && owner;
      let specialTag = '';
      if (isMandate) {
        const mNit = String(owner.doc_number || '').split('-')[0].replace(/[^0-9]/g, '');
        const mDv = owner.dv ? String(owner.dv) : calcDv(mNit);
        const mandateObj = {
          type: 'mandate',
          mandanteNit: mNit,
          mandanteDv: mDv,
          mandanteName: owner.name || 'Mandante',
          incomeCode: '1',
          contractNumber: contract?.number || '',
          contractDate: (contract?.start_date || '').slice(0, 10)
        };
        specialTag = `[DIAN_SPECIAL_OP:${JSON.stringify(mandateObj)}] `;
      }

      const inmoLines = await this.getInmoInvoiceLines(inv.id);
      const rentAmt = Number(inv.rent_amount || 0) + Number(inv.other_amount || 0);
      const ivaAmt = isMandate ? 0 : Number(inv.iva_amount || 0);
      const totalAmt = isMandate ? rentAmt : Number(inv.total || (rentAmt + ivaAmt));

      const salesInv = await pb.create('invoices', {
        number: feNumber,
        date: inv.date || `${period}-01`,
        due_date: inv.due_date || `${period}-10`,
        customer_id: tenantId,
        warehouse_id: defaultWh || null,
        tx_type_id: fvTxType.id,
        status: 'draft',
        is_electronic: true,
        payment_method: 'CREDITO',
        payment_form: '2',
        payment_dian_code: '42',
        subtotal: rentAmt,
        iva_total: ivaAmt,
        discount_amount: 0,
        total: totalAmt,
        payable_total: totalAmt,
        cross_doc_ref: inv.number,
        notes: `${specialTag}Arrendamiento ${prop?.title || ''} (${inv.number}) — Período ${period}`
      });

      const linesToCreate = inmoLines.length > 0
        ? inmoLines
        : [{ description: `Canon de arrendamiento ${prop?.title || ''} (${period})`, amount: rentAmt }];

      for (let i = 0; i < linesToCreate.length; i++) {
        const l = linesToCreate[i];
        const lAmt = Number(l.amount || 0);
        const lIvaRate = (!isMandate && ivaAmt > 0 && rentAmt > 0) ? Math.round((ivaAmt / rentAmt) * 100) : 0;
        const lIvaAmt = lIvaRate > 0 ? Math.round((lAmt * lIvaRate / 100) * 100) / 100 : 0;
        await pb.create('invoice_lines', {
          invoice_id: salesInv.id,
          product_id: defaultServiceProd?.id || null,
          description: l.description || 'Canon de arrendamiento',
          qty: 1,
          unit_price: lAmt,
          discount_pct: 0,
          discount_rate: 0,
          subtotal: lAmt,
          iva_rate: lIvaRate,
          iva_amount: lIvaAmt,
          total: Math.round((lAmt + lIvaAmt) * 100) / 100,
          line_order: i + 1
        });
      }

      created++;
    }

    return { created, skipped };
  },

  async postInmoInvoicesByPeriod(period) {
    const safePeriod = pb.escapeFilterValue(period);
    const invoices = await pb.listAll('inmo_invoices', { filter: `period="${safePeriod}"`, perPage: 200 });
    if (!invoices.length) throw new Error(`No hay facturas para el perÃ­odo ${period}.`);

    let posted = 0;
    let skipped = 0;
    let failed = 0;
    const failures = [];

    for (const inv of invoices) {
      if (inv.status !== 'draft') {
        skipped++;
        continue;
      }
      try {
        await this.postInmoInvoice(inv.id);
        posted++;
      } catch (err) {
        failed++;
        failures.push(`${inv.number || inv.id}: ${err?.message || 'Error'}`);
      }
    }

    await this.logAudit(
      'POST_PERIOD',
      'InmoInvoices',
      period,
      `PerÃ­odo ${period}: contabilizadas ${posted}, omitidas ${skipped}, fallidas ${failed}`,
    );

    return { period, total: invoices.length, posted, skipped, failed, failures };
  },

  async unpostInmoInvoice(invoiceId) {
    const inv = await pb.get('inmo_invoices', invoiceId);
    if (inv.status === 'draft') throw new Error('La factura ya estÃ¡ en borrador.');
    if (inv.status === 'voided') throw new Error('La factura estÃ¡ anulada.');

    let txAction = 'none';
    if (inv.tx_id) {
      try {
        await pb.update('transactions', inv.tx_id, { status: 'draft' });
        txAction = 'draft';
      } catch (_) {
        await pb.update('transactions', inv.tx_id, { status: 'voided' });
        txAction = 'voided';
      }
    }

    await pb.update('inmo_invoices', invoiceId, { status: 'draft', tx_id: null });
    await this.logAudit('UNPOST', 'InmoInvoice', invoiceId, `Descontabilizada ${inv.number || invoiceId} | TX->${txAction}`);
    return { invoiceId, txAction };
  },

  async unpostInmoInvoicesByPeriod(period) {
    const safePeriod = pb.escapeFilterValue(period);
    const invoices = await pb.listAll('inmo_invoices', { filter: `period="${safePeriod}"`, perPage: 200 });
    if (!invoices.length) throw new Error(`No hay facturas para el perÃ­odo ${period}.`);

    let reverted = 0;
    let skipped = 0;
    let txDraft = 0;
    let txVoided = 0;

    for (const inv of invoices) {
      if (inv.status === 'draft' || inv.status === 'voided') {
        skipped++;
        continue;
      }

      if (inv.tx_id) {
        try {
          await pb.update('transactions', inv.tx_id, { status: 'draft' });
          txDraft++;
        } catch (_) {
          await pb.update('transactions', inv.tx_id, { status: 'voided' });
          txVoided++;
        }
      }

      await pb.update('inmo_invoices', inv.id, { status: 'draft', tx_id: null });
      reverted++;
    }

    await this.logAudit(
      'UNPOST_PERIOD',
      'InmoInvoices',
      period,
      `Período ${period}: descontabilizadas ${reverted}, omitidas ${skipped}, TX a Borrador: ${txDraft}, TX Anuladas: ${txVoided}`,
    );

    return { period, total: invoices.length, reverted, skipped, txDraft, txVoided };
  },

  async deleteInmoInvoice(invoiceId: string) {
    const inv = await pb.get('inmo_invoices', invoiceId, {
      expand: 'contract_id,contract_id.property_id'
    });
    if (inv.status === 'paid') throw new Error('No se puede eliminar una factura ya pagada.');
    if (inv.status === 'posted') {
      throw new Error('La factura está contabilizada. Descontabilízala a borrador antes de eliminarla.');
    }
    // Liberar mantenimientos marcados como deducidos vinculados a este contrato/inmueble
    try {
      const contractId = inv.contract_id;
      const propId = inv.expand?.contract_id?.property_id;
      const filter = `is_deducted=true && (${contractId ? `contract_id="${contractId}"` : ''}${contractId && propId ? ' || ' : ''}${propId ? `property_id="${propId}"` : ''})`;
      if (contractId || propId) {
        const mnts = await pb.listAll('inmo_maintenance', { filter });
        for (const m of mnts) {
          await pb.update('inmo_maintenance', m.id, { is_deducted: false }).catch(() => null);
        }
      }
    } catch (_) { }

    await pb.delete('inmo_invoices', invoiceId);
    await this.logAudit('DELETE', 'InmoInvoice', invoiceId, `Factura ${inv.number || invoiceId} eliminada`);
    return true;
  },

  async deleteInmoInvoicesByPeriod(period) {
    const safePeriod = pb.escapeFilterValue(period);
    const invoices = await pb.listAll('inmo_invoices', { filter: `period="${safePeriod}"`, perPage: 200 });
    if (!invoices.length) throw new Error(`No hay facturas para el período ${period}.`);

    let deleted = 0;
    let txDeleted = 0;
    let txVoided = 0;

    for (const inv of invoices) {
      if (inv.tx_id) {
        try {
          await pb.delete('transactions', inv.tx_id);
          txDeleted++;
        } catch (_) {
          await pb.update('transactions', inv.tx_id, { status: 'voided' });
          txVoided++;
        }
      }

      // Liberar mantenimientos que hubiesen sido deducidos
      try {
        const contractId = inv.contract_id;
        if (contractId) {
          const mnts = await pb.listAll('inmo_maintenance', { filter: `contract_id="${contractId}" && is_deducted=true` });
          for (const m of mnts) {
            await pb.update('inmo_maintenance', m.id, { is_deducted: false }).catch(() => null);
          }
        }
      } catch (_) { }

      await pb.delete('inmo_invoices', inv.id);
      deleted++;
    }

    await this.logAudit(
      'DELETE_PERIOD',
      'InmoInvoices',
      period,
      `Período ${period}: facturas eliminadas ${deleted}, TX eliminadas ${txDeleted}, TX anuladas ${txVoided}`,
    );

    return { period, total: invoices.length, deleted, txDeleted, txVoided };
  },

  async postInmoInvoice(invoiceId, selectedResolutionId = '') {
    const inv = await pb.get('inmo_invoices', invoiceId, {
      expand: 'contract_id,contract_id.property_id,contract_id.property_id.owner_id,contract_id.tenant_id',
    });
    // Idempotencia pura: Si ya está contabilizada, retornar el comprobante existente sin duplicar
    if (inv.status === 'posted' || inv.tx_id) {
      if (inv.tx_id) {
        try {
          const existingTx = await pb.get('transactions', inv.tx_id);
          return { inv, tx: existingTx, _alreadyPosted: true };
        } catch (_) { }
      }
      return { inv, tx: null, _alreadyPosted: true };
    }
    if (inv.status === 'voided') throw new Error('La factura está anulada.');

    const lines = await this.getInmoInvoiceLines(invoiceId);
    if (!lines.length) throw new Error('La factura no tiene líneas.');

    // Leer configuración contable Inmobiliarias
    let inmoCfg: any = {};
    try {
      const raw = await this.getSetting('inmo_config_v1');
      inmoCfg = raw ? JSON.parse(raw) : {};
    } catch (_) { inmoCfg = {}; }

    const activeResolutionId = selectedResolutionId || inmoCfg.dian_resolution_id || '';

    const cxcTenantCode = String(inmoCfg.cxc_tenant_code || '130505').trim();
    const commissionIncomeCode = String(inmoCfg.commission_income_code || '413505').trim();
    const cxpOwnerCode = String(inmoCfg.cxp_owner_code || '220505').trim();

    // Buscar tipo de transacción IA
    const iaTypes = await pb.list('transaction_types', {
      filter: 'code="IA" && active=true',
      perPage: 1,
    });
    if (!iaTypes.items.length) throw new Error('Tipo de transacción IA no encontrado. Reinicia PocketBase para aplicar la migración.');
    const txType = iaTypes.items[0];

    // Terceros involucrados
    const tenantId = inv.expand?.contract_id?.expand?.tenant_id?.id || null;
    const ownerId = inv.expand?.contract_id?.expand?.property_id?.expand?.owner_id?.id || null;

    const accountByIdCache = {};
    const accountByCodeCache = {};
    const getAccById = async (id) => {
      const key = String(id || '').trim();
      if (!key) throw new Error('Cuenta contable inválida.');
      if (!accountByIdCache[key]) accountByIdCache[key] = await pb.get('accounts', key);
      return accountByIdCache[key];
    };
    const findAccByCode = async (code) => {
      const key = String(code || '').trim();
      if (!key) throw new Error('Código de cuenta inválido.');
      if (accountByCodeCache[key]) return accountByCodeCache[key];
      const safeCode = pb.escapeFilterValue(key);
      const res = await pb.list('accounts', { filter: `code="${safeCode}"`, perPage: 1 });
      if (res.items.length) {
        const acc = res.items[0];
        accountByCodeCache[key] = acc;
        accountByIdCache[acc.id] = acc;
        return acc;
      }
      // Fallback: Si no existe el código exacto, buscar cuenta auxiliar que empiece con este código (ej: 130505 -> 13050501)
      const prefixRes = await pb.list('accounts', { filter: `code ~ "${safeCode}"`, sort: 'code', perPage: 1 });
      if (prefixRes.items.length) {
        const acc = prefixRes.items[0];
        accountByCodeCache[key] = acc;
        accountByIdCache[acc.id] = acc;
        return acc;
      }
      throw new Error(`Cuenta contable "${code}" no encontrada en el Plan Único de Cuentas (PUC).`);
    };

    const txLines = [];
    const isMandato = (inv.commission_amount || 0) > 0;

    if (isMandato) {
      // ── CASO A: FACTURA POR MANDATO / INTERMEDIACIÓN ──
      const commissionHasIva = !!inmoCfg.commission_has_iva;
      const ivaCommissionCode = String(inmoCfg.iva_commission_code || '240810').trim();

      const cxcTenantAcc = await findAccByCode(cxcTenantCode);
      const commissionIncomeAcc = await findAccByCode(commissionIncomeCode);
      const cxpOwnerAcc = await findAccByCode(cxpOwnerCode);

      txLines.push({
        account_id: cxcTenantAcc.id,
        third_party_id: tenantId,
        debit: inv.total || 0,
        credit: 0,
        description: `Canon Inmueble ${inv.expand?.contract_id?.expand?.property_id?.title || ''} período ${inv.period}`,
        line_order: 1,
        cross_doc_ref: inv.number,
      });

      let ownerPayout = inv.net_to_owner || 0;
      let commissionIvaAmount = 0;

      if (commissionHasIva && inv.commission_amount > 0) {
        commissionIvaAmount = Math.round(inv.commission_amount * 0.19);
        ownerPayout = Math.max(0, ownerPayout - commissionIvaAmount);
      }

      txLines.push({
        account_id: commissionIncomeAcc.id,
        third_party_id: ownerId,
        debit: 0,
        credit: inv.commission_amount || 0,
        description: `Comisión Administración Inmobiliaria - Factura ${inv.number}`,
        line_order: 2,
      });

      let currentLineOrder = 3;

      if (commissionIvaAmount > 0) {
        const ivaCommissionAcc = await findAccByCode(ivaCommissionCode);
        txLines.push({
          account_id: ivaCommissionAcc.id,
          third_party_id: ownerId,
          debit: 0,
          credit: commissionIvaAmount,
          description: `IVA Comisión Administración 19% - Factura ${inv.number}`,
          line_order: currentLineOrder++,
        });
      }

      txLines.push({
        account_id: cxpOwnerAcc.id,
        third_party_id: ownerId,
        debit: 0,
        credit: ownerPayout,
        description: `Neto Propietario por Canon - Factura ${inv.number}`,
        line_order: currentLineOrder++,
        cross_doc_ref: inv.number,
      });

      // Compensación / Recuperación de Mantenimientos (si hubo deducciones al propietario o cobros adicionales al inquilino)
      const currentCredits = txLines.reduce((s, l) => s + (l.credit || 0), 0);
      const pendingDiff = (inv.total || 0) - currentCredits;
      if (pendingDiff > 0.01) {
        let mntOffsetAcc = commissionIncomeAcc;
        const mntRecoveryCode = String(inmoCfg.maintenance_recovery_code || '425035').trim();
        try {
          mntOffsetAcc = await findAccByCode(mntRecoveryCode);
        } catch (_) { }

        txLines.push({
          account_id: mntOffsetAcc.id,
          third_party_id: ownerId,
          debit: 0,
          credit: pendingDiff,
          description: `Recuperación / Compensación Mantenimiento - Factura ${inv.number}`,
          line_order: currentLineOrder++,
        });
      }

    } else {
      // ── CASO B: ARRENDAMIENTO ESTÁNDAR / GESTIÓN DIRECTA (COMISIÓN 0%) ──
      const rentHasIva = !!inmoCfg.rent_has_iva;
      const rentIvaRate = rentHasIva ? (parseFloat(inmoCfg.rent_iva_rate) || 19) : 0;
      const rentIvaCode = String(inmoCfg.rent_iva_code || '240805').trim();
      const rentIncomeCode = String(inmoCfg.rent_income_code || '415505').trim();

      const cxcTenantAcc = await findAccByCode(cxcTenantCode);
      const rentIncomeAcc = await findAccByCode(rentIncomeCode);

      const baseRent = (inv.rent_amount || 0) + (inv.other_amount || 0);
      const ivaRent = (rentHasIva && rentIvaRate > 0) ? Math.round((inv.rent_amount || 0) * (rentIvaRate / 100)) : 0;
      const totalInv = inv.total || (baseRent + ivaRent);

      // 1. Débito a CxC Inquilino por el Total (Base + IVA + Otros)
      txLines.push({
        account_id: cxcTenantAcc.id,
        third_party_id: tenantId,
        debit: totalInv,
        credit: 0,
        description: `Arrendamiento Estándar Inmueble ${inv.expand?.contract_id?.expand?.property_id?.title || ''} período ${inv.period}`,
        line_order: 1,
        cross_doc_ref: inv.number,
      });

      // 2. Crédito a Ingreso por Arrendamiento (Base)
      txLines.push({
        account_id: rentIncomeAcc.id,
        third_party_id: tenantId,
        debit: 0,
        credit: inv.rent_amount || baseRent,
        description: `Ingreso por Arrendamiento Estándar - Factura ${inv.number}`,
        line_order: 2,
      });

      let currentLineOrder = 3;

      // 3. Crédito a IVA Arrendamiento (si aplica)
      if (ivaRent > 0) {
        const rentIvaAcc = await findAccByCode(rentIvaCode);
        txLines.push({
          account_id: rentIvaAcc.id,
          third_party_id: tenantId,
          debit: 0,
          credit: ivaRent,
          description: `IVA Arrendamiento ${rentIvaRate}% - Factura ${inv.number}`,
          line_order: currentLineOrder++,
        });
      }

      // 4. Crédito por otros cobros (Mantenimiento cobrado a inquilino)
      if ((inv.other_amount || 0) > 0) {
        let mntAcc = rentIncomeAcc;
        try {
          mntAcc = await findAccByCode(inmoCfg.maintenance_recovery_code || '425035');
        } catch (_) { }
        txLines.push({
          account_id: mntAcc.id,
          third_party_id: tenantId,
          debit: 0,
          credit: inv.other_amount,
          description: `Cobro Reparaciones / Mantenimiento - Factura ${inv.number}`,
          line_order: currentLineOrder++,
        });
      }
    }

    // Validar sumas de partida doble
    const totalDebit = txLines.reduce((sum, l) => sum + (l.debit || 0), 0);
    const totalCredit = txLines.reduce((sum, l) => sum + (l.credit || 0), 0);
    if (Math.abs(totalDebit - totalCredit) > 1.0) {
      throw new Error(`Descuadre contable detectado. Débito: ${totalDebit}, Crédito: ${totalCredit}.`);
    }

    const txPayload: any = {
      tx_type_id: txType.id,
      number: 'AUTO',
      date: inv.date,
      description: `Facturación Arriendo ${inv.number} - Inmueble: ${inv.expand?.contract_id?.expand?.property_id?.title || ''}`,
      third_party_id: tenantId,
      status: 'active',
      branch_id: inv.branch_id || null,
      cross_enabled: true,
      cross_type: 'inmo_invoices',
      cross_number: inv.number,
      cross_amount: inv.total || 0,
      cross_purpose: 'Causar',
      idempotency_key: `inmo_post_${inv.id}`,
    };
    if (activeResolutionId) {
      txPayload.dian_resolution_id = activeResolutionId;
    }

    const tx = await this.createTransaction(txPayload, txLines);

    await pb.update('inmo_invoices', invoiceId, {
      status: 'posted',
      tx_id: tx.id,
    });

    await this.logAudit('POST', 'InmoInvoice', invoiceId, `Contabilizada ${inv.number} -> TX ${tx.number}`);
    return { inv, tx };
  },

  // ── Liquidaciones de Consignación ───────────────────────────
  async getConsignmentSettlements(opts = {}) {
    const { page = 1, perPage = 50, filter = '', sort = '-date' } = opts;
    return pb.list('consignment_settlements', {
      page, perPage, filter, sort,
      expand: 'third_party_id,invoice_id,purchase_invoice_id,warehouse_id',
    });
  },

  async getConsignmentSettlementLines(settlementId) {
    const safe = pb.escapeFilterValue(settlementId);
    return pb.listAll('consignment_settlement_lines', {
      filter: `settlement_id="${safe}"`,
      expand: 'product_id',
    });
  },

  async createConsignmentSettlement(settlement, lines) {
    const todayStr = (settlement.date || new Date().toISOString().slice(0, 10)).replaceAll('-', '');
    const rand = String(Date.now()).slice(-4);
    const num = `LIQ-${todayStr}-${rand}`;

    const record = await pb.create('consignment_settlements', {
      ...settlement,
      number: num,
      status: 'draft',
    });

    for (const line of lines) {
      await pb.create('consignment_settlement_lines', {
        settlement_id: record.id,
        ...line,
      });
    }

    await this.logAudit('CREATE', 'ConsignmentSettlement', record.id, `Liquidación ${record.type} ${num}`);
    return record;
  },

  async postConsignmentSettlement(settlementId) {
    const settle = await pb.get('consignment_settlements', settlementId, { expand: 'third_party_id' });
    if (settle.status === 'posted') throw new Error('La liquidación ya fue procesada.');
    if (settle.status === 'voided') throw new Error('La liquidación está anulada.');

    const lines = await this.getConsignmentSettlementLines(settlementId);
    if (!lines.length) throw new Error('La liquidación no tiene líneas.');

    const today = settle.date || new Date().toISOString().slice(0, 10);
    const isOut = settle.type === 'OUTBOUND';

    if (isOut) {
      // Outbound Settlement: Generar factura de venta para el cliente
      let fvTxType = await pb.listAll('transaction_types', { filter: 'code="FV" && active=true' });
      if (!fvTxType.length) {
        fvTxType = await pb.listAll('transaction_types', { filter: 'active=true' });
      }
      if (!fvTxType.length) throw new Error('No se encontró un tipo de comprobante de venta (FV) activo.');

      const rand = String(Date.now()).slice(-4);
      const invoiceNumber = `FV-${today.replaceAll('-', '')}-${rand}`;

      const header = {
        number: invoiceNumber,
        date: today,
        customer_id: settle.third_party_id,
        payment_method: 'CREDITO',
        payment_days: 30,
        tx_type_id: fvTxType[0].id,
        tx_number: invoiceNumber,
        notes: `Liquidación de Consignación ${settle.number}`,
        warehouse_id: settle.warehouse_id || null,
        branch_id: settle.branch_id || null,
      };

      const invLines = [];
      for (const line of lines) {
        if (line.qty_sold <= 0) continue;
        const prod = line.expand?.product_id;
        invLines.push({
          product_id: line.product_id,
          qty: line.qty_sold,
          unit_price: line.unit_cost,
          subtotal: line.qty_sold * line.unit_cost,
          iva_rate: prod?.iva_rate || 0,
          iva_amount: Math.round((line.qty_sold * line.unit_cost * (prod?.iva_rate || 0) / 100) * 100) / 100,
          description: `Consignación - ${prod?.name || ''}`,
        });
      }

      if (invLines.length > 0) {
        const inv = await this.createInvoice(header, invLines);
        await this.postInvoice(inv.id);
        await pb.update('consignment_settlements', settlementId, {
          status: 'posted',
          invoice_id: inv.id,
        });
      } else {
        await pb.update('consignment_settlements', settlementId, { status: 'posted' });
      }

    } else {
      // Inbound Settlement: Generar factura de compra del proveedor
      let fcTxType = await pb.listAll('transaction_types', { filter: 'code="FC" && active=true' });
      if (!fcTxType.length) {
        fcTxType = await pb.listAll('transaction_types', { filter: 'code="CO" && active=true' });
      }
      if (!fcTxType.length) {
        fcTxType = await pb.listAll('transaction_types', { filter: 'active=true' });
      }
      if (!fcTxType.length) throw new Error('No se encontró un tipo de comprobante de compra (FC/CO) activo.');

      const rand = String(Date.now()).slice(-4);
      const purchaseNumber = `FC-${today.replaceAll('-', '')}-${rand}`;

      const header = {
        number: purchaseNumber,
        date: today,
        supplier_id: settle.third_party_id,
        payment_method: 'CREDITO',
        payment_days: 30,
        tx_type_id: fcTxType[0].id,
        tx_number: purchaseNumber,
        notes: `Liquidación de Consignación ${settle.number}`,
        warehouse_id: settle.warehouse_id || null,
        branch_id: settle.branch_id || null,
      };

      const purLines = [];
      for (const line of lines) {
        if (line.qty_sold <= 0) continue;
        const prod = line.expand?.product_id;
        purLines.push({
          product_id: line.product_id,
          qty: line.qty_sold,
          unit_cost: line.unit_cost,
          subtotal: line.qty_sold * line.unit_cost,
          iva_rate: prod?.iva_rate || 0,
          iva_amount: Math.round((line.qty_sold * line.unit_cost * (prod?.iva_rate || 0) / 100) * 100) / 100,
          description: `Liquidación Consignación - ${prod?.name || ''}`,
        });
      }

      if (purLines.length > 0) {
        const pinv = await this.createPurchaseInvoice(header, purLines);
        await this.postPurchaseInvoice(pinv.id);

        // Reclasificar débito de inventario (14) a cuenta puente de consignaciones (238095)
        if (pinv.tx_id) {
          const txLines = await pb.listAll('tx_lines', { filter: `transaction_id="${pinv.tx_id}"` });
          for (const tl of txLines) {
            const acc = await pb.get('accounts', tl.account_id);
            if (acc.code.startsWith('14')) {
              try {
                const bridgeAcc = await _apiFindAccByCode('238095');
                if (bridgeAcc) {
                  await pb.update('tx_lines', tl.id, { account_id: bridgeAcc.id });
                }
              } catch (_) { }
            }
          }
        }

        await pb.update('consignment_settlements', settlementId, {
          status: 'posted',
          purchase_invoice_id: pinv.id,
        });
      } else {
        await pb.update('consignment_settlements', settlementId, { status: 'posted' });
      }
    }

    // Devoluciones físicas (TRASLADO automático de la bodega de consignación a la bodega principal de retorno)
    const transferLines = [];
    for (const line of lines) {
      if (line.qty_returned > 0) {
        transferLines.push({
          product_id: line.product_id,
          qty: line.qty_returned,
          unit_cost: line.unit_cost,
        });
      }
    }
    if (transferLines.length > 0) {
      const destWh = settle.return_warehouse_id || (await this.getWarehouses(true)).find(w => !w.is_consignment)?.id;
      if (destWh) {
        const trNum = await this.getNextInventoryMovementNumber(today, 'TRASLADO');
        const mov = await pb.create('inventory_movements', {
          number: trNum,
          mov_type: 'TRASLADO',
          date: today,
          warehouse_id: settle.warehouse_id,
          dest_warehouse_id: destWh,
          notes: `Devolución de Consignación ${settle.number}`,
          status: 'draft',
          branch_id: settle.branch_id || null,
        });
        for (let i = 0; i < transferLines.length; i++) {
          await pb.create('inventory_movement_lines', {
            movement_id: mov.id,
            line_order: i + 1,
            ...transferLines[i]
          });
        }
        await this.applyInventoryMovement(mov.id);
      }
    }

    await this.logAudit('POST', 'ConsignmentSettlement', settlementId, `Aplicada liquidación ${settle.number}`);
    return;
  },

  async voidConsignmentSettlement(settlementId) {
    const settle = await pb.get('consignment_settlements', settlementId);
    if (settle.status !== 'posted') throw new Error('Solo se pueden anular liquidaciones ya contabilizadas.');

    if (settle.invoice_id) {
      await this.voidInvoice(settle.invoice_id, `Anulación de Liquidación ${settle.number}`);
    }
    if (settle.purchase_invoice_id) {
      await this.voidPurchaseInvoice(settle.purchase_invoice_id, `Anulación de Liquidación ${settle.number}`);
    }

    await pb.update('consignment_settlements', settlementId, { status: 'voided' });
    await this.logAudit('VOID', 'ConsignmentSettlement', settlementId, `Anulada liquidación ${settle.number}`);
  },

  /**
   * Archiva físicamente el soporte de una transacción aprobada en el servidor (PDF en carpeta de BD)
   */
  async archiveTransactionPdf(txId: string) {
    const res = await fetch(`${pb.baseUrl}/api/gravy/archive-pdf`, {
      method: 'POST',
      headers: pb.headers(),
      body: JSON.stringify({ tx_id: txId })
    });
    if (!res.ok) throw await pb._err(res);
    return res.json();
  },

  /**
   * Renumeración masiva de referencias de productos (Exclusivo SUPERADMIN)
   * Con fallback automático cliente a cliente si el endpoint de backend no está disponible (404).
   */
  async bulkRenumberProducts(payload: {
    items: Array<{ id: string; newCode: string; oldCode?: string }>;
    updateConsecutive?: boolean;
    nextConsecutive?: number;
    prefix?: string;
    digits?: number;
  }, onProgress?: (current: number, total: number, phase: string) => void) {
    try {
      const res = await fetch(`${pb.baseUrl}/api/gravy/bulk-renumber-products`, {
        method: 'POST',
        headers: pb.headers(),
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        return await res.json();
      }
      if (res.status !== 404) {
        throw await pb._err(res);
      }
      console.warn('[bulkRenumberProducts] Endpoint /api/gravy/bulk-renumber-products retornó 404. Usando fallback por cliente PocketBase...');
    } catch (err: any) {
      if (err?.status && err.status !== 404) throw err;
      console.warn('[bulkRenumberProducts] Endpoint no disponible o no reiniciado aún, procediendo con fallback seguro:', err);
    }

    // ── FALLBACK CLIENTE DIRECTO (Robusto, en 2 fases atómicas) ───────────
    const items = payload.items || [];
    const total = items.length;
    const nowTs = Date.now();

    // Fase 1: Asignar códigos temporales para evitar colisión de claves únicas
    for (let i = 0; i < total; i++) {
      const it = items[i];
      if (onProgress) onProgress(i + 1, total, 'Fase 1/2: Asignando claves temporales');
      const safeType = String((it as any).type || '').toUpperCase().includes('SERV') ? 'SERVICIO' : 'BIEN';
      await pb.update('products', it.id, { code: `__TMP_REN__${it.id}_${nowTs}`, type: safeType });
    }

    // Fase 2: Asignar nuevos códigos definitivos
    for (let i = 0; i < total; i++) {
      const it = items[i];
      if (onProgress) onProgress(i + 1, total, 'Fase 2/2: Aplicando nuevas referencias');
      const safeType = String((it as any).type || '').toUpperCase().includes('SERV') ? 'SERVICIO' : 'BIEN';
      await pb.update('products', it.id, { code: String(it.newCode).trim(), type: safeType });
    }

    // Fase 3: Sincronizar consecutivo en settings si se solicitó
    if (payload.updateConsecutive) {
      try {
        const rawCfg = await this.getSetting('product_config_v1');
        let currentCfg: any = { auto_code: true, prefix: payload.prefix || '', digits: payload.digits || 4, consecutive: payload.nextConsecutive || (total + 1) };
        if (rawCfg) {
          try {
            const parsed = JSON.parse(rawCfg);
            currentCfg = { ...parsed, prefix: payload.prefix !== undefined ? payload.prefix : parsed.prefix, digits: payload.digits !== undefined ? payload.digits : parsed.digits, consecutive: payload.nextConsecutive || (total + 1) };
          } catch (_) { }
        }
        await this.setSetting('product_config_v1', JSON.stringify(currentCfg));
      } catch (cfgErr) {
        console.warn('[bulkRenumberProducts] Advertencia sincronizando product_config_v1:', cfgErr);
      }
    }

    // Fase 4: Registro en log de auditoría
    try {
      const firstCode = items[0]?.newCode || '';
      const lastCode = items[total - 1]?.newCode || '';
      await this.logAudit('RENUMBER', 'Producto', 'bulk', `Renumeración masiva de ${total} productos aplicada (Rango: ${firstCode} a ${lastCode}).`);
    } catch (_) { }

    return {
      success: true,
      count: total,
      message: `Se renumeraron exitosamente ${total} referencias de productos.`
    };
  },

  // ──────────────────────────────────────────────────────────
  // ──────────────────────────────────────────────────────────
  // GESTIÓN CENTRALIZADA DE DEVOLUCIONES DE MERCANCÍAS
  // ──────────────────────────────────────────────────────────
  async getMerchandiseReturns(params: any = {}) {
    let from = params.from || '';
    let to = params.to || '';

    if (!from && params.filter) {
      const matchFrom = String(params.filter).match(/date\s*>=\s*"([^"]+)"/);
      if (matchFrom) from = matchFrom[1].trim();
    }
    if (!to && params.filter) {
      const matchTo = String(params.filter).match(/date\s*<=\s*"([^"]+)"/);
      if (matchTo) to = matchTo[1].trim().split(' ')[0];
    }

    // 1. Devoluciones del módulo propio (merchandise_returns)
    let retFilter = '';
    if (from && to) retFilter = `date >= "${from}" && date <= "${to} 23:59:59"`;
    else if (from) retFilter = `date >= "${from}"`;
    else if (to) retFilter = `date <= "${to} 23:59:59"`;

    const listDirect = await pb.list('merchandise_returns', {
      page: 1,
      perPage: 500,
      filter: retFilter,
      sort: '-date,-number',
      expand: 'third_party_id,warehouse_id,loss_warehouse_id,invoice_id,purchase_invoice_id,tx_id,inv_movement_id,user_id',
    }).catch(() => ({ items: [] }));

    const mappedDirect = (listDirect.items || []).map((r: any) => ({
      ...r,
      origin_source: 'MERCHANDISE_RETURN',
    }));

    // 2. Facturas de Venta que son Notas Crédito (NC)
    let invFilter = `(number ~ "NC" || tx_type_id.code = "NC" || parent_invoice_id != "")`;
    if (from && to) invFilter += ` && date >= "${from}" && date <= "${to} 23:59:59"`;
    else if (from) invFilter += ` && date >= "${from}"`;
    else if (to) invFilter += ` && date <= "${to} 23:59:59"`;

    const listInvoices = await pb.list('invoices', {
      page: 1,
      perPage: 500,
      filter: invFilter,
      sort: '-date,-number',
      expand: 'customer_id,warehouse_id,tx_type_id,parent_invoice_id',
    }).catch(() => ({ items: [] }));

    const mappedInvoices = (listInvoices.items || [])
      .filter((inv: any) => !mappedDirect.some((d: any) => d.invoice_id === inv.id || d.number === inv.number))
      .map((inv: any) => {
        const dianMatch = String(inv.notes || '').match(/\[Ajuste DIAN:\s*(\d+)\]/i);
        const dianVal = dianMatch ? dianMatch[1] : '';
        let reasonCode = 'OTRO';
        if (dianVal === '1') reasonCode = 'CALIDAD_DEFECTO';
        else if (dianVal === '2') reasonCode = 'DISCONFORMIDAD_PRECIO';
        else if (dianVal === '3') reasonCode = 'DISCONFORMIDAD_PRECIO';

        let origDocNum = inv.cross_doc_ref || '';
        if (!origDocNum && inv.notes) {
          const matchNum = inv.notes.match(/Factura Electrónica N°\s*([A-Za-z0-9\-]+)/i);
          if (matchNum) origDocNum = matchNum[1];
        }
        if (!origDocNum && inv.expand?.parent_invoice_id?.number) {
          origDocNum = inv.expand.parent_invoice_id.number;
        }

        return {
          id: inv.id,
          number: inv.number,
          return_type: 'VENTA',
          date: inv.date,
          status: inv.status || 'posted',
          third_party_id: inv.customer_id,
          warehouse_id: inv.warehouse_id,
          reason_code: reasonCode,
          reason_notes: inv.notes || '',
          subtotal: Number(inv.subtotal || 0),
          iva_total: Number(inv.iva_total || 0),
          ret_total: Number(inv.ret_total || 0),
          total: Number(inv.payable_total ?? inv.total ?? 0),
          settlement_mode: 'CRUCE_DOC_ORIGINAL',
          tx_id: inv.tx_id,
          inv_movement_id: inv.inv_movement_id,
          origin_source: 'INVOICE_NC',
          expand: {
            third_party_id: inv.expand?.customer_id,
            warehouse_id: inv.expand?.warehouse_id,
            invoice_id: { number: origDocNum, id: inv.parent_invoice_id },
          }
        };
      });

    // 3. Facturas de Compra que son Notas de Ajuste / Crédito (NDS / NC)
    let purFilter = `(number ~ "NC" || number ~ "NDS" || tx_type_id.code = "NDS" || tx_type_id.code = "NC")`;
    if (from && to) purFilter += ` && date >= "${from}" && date <= "${to} 23:59:59"`;
    else if (from) purFilter += ` && date >= "${from}"`;
    else if (to) purFilter += ` && date <= "${to} 23:59:59"`;

    const listPurchases = await pb.list('purchase_invoices', {
      page: 1,
      perPage: 500,
      filter: purFilter,
      sort: '-date,-number',
      expand: 'supplier_id,warehouse_id,tx_type_id',
    }).catch(() => ({ items: [] }));

    const mappedPurchases = (listPurchases.items || [])
      .filter((pur: any) => !mappedDirect.some((d: any) => d.purchase_invoice_id === pur.id || d.number === pur.number))
      .map((pur: any) => ({
        id: pur.id,
        number: pur.number,
        return_type: 'COMPRA',
        date: pur.date,
        status: pur.status || 'posted',
        third_party_id: pur.supplier_id,
        warehouse_id: pur.warehouse_id,
        reason_code: 'CALIDAD_DEFECTO',
        reason_notes: pur.notes || '',
        subtotal: Number(pur.subtotal || 0),
        iva_total: Number(pur.iva_total || 0),
        ret_total: Number(pur.ret_total || 0),
        total: Number(pur.payable_total ?? pur.total ?? 0),
        settlement_mode: 'CRUCE_DOC_ORIGINAL',
        tx_id: pur.tx_id,
        inv_movement_id: pur.inv_movement_id,
        origin_source: 'PURCHASE_NC',
        expand: {
          third_party_id: pur.expand?.supplier_id,
          warehouse_id: pur.expand?.warehouse_id,
          purchase_invoice_id: { number: pur.supplier_ref || 'Compra Proveedor' },
        }
      }));

    const all = [...mappedDirect, ...mappedInvoices, ...mappedPurchases];
    all.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.number || '').localeCompare(a.number || ''));

    return {
      items: all,
      totalItems: all.length,
      totalPages: 1,
      page: 1,
      perPage: all.length,
    };
  },

  async getMerchandiseReturn(id: string) {
    try {
      const ret = await pb.get('merchandise_returns', id, {
        expand: 'third_party_id,warehouse_id,loss_warehouse_id,invoice_id,purchase_invoice_id,tx_id,inv_movement_id,user_id',
      });
      const lines = await pb.listAll('merchandise_return_lines', {
        filter: `return_id="${pb.escapeFilterValue(id)}"`,
        sort: 'line_order',
        expand: 'product_id,account_id,target_warehouse_id',
      });
      return { ...ret, lines, origin_source: 'MERCHANDISE_RETURN' };
    } catch (_) {
      // Si no está en merchandise_returns, buscar en invoices (NC de venta)
      try {
        const inv = await pb.get('invoices', id, {
          expand: 'customer_id,warehouse_id,tx_type_id,parent_invoice_id',
        });
        const invLines = await this.getInvoiceLines(id);
        const mappedLines = invLines.map((l: any) => ({
          product_id: l.product_id,
          qty_returned: l.qty,
          unit_price: l.unit_price,
          subtotal: l.subtotal,
          total: l.total,
          physical_condition: 'BUENO_REINGRESABLE',
          expand: { product_id: l.expand?.product_id },
        }));
        let origDocNum = inv.cross_doc_ref || '';
        if (!origDocNum && inv.notes) {
          const matchNum = inv.notes.match(/Factura Electrónica N°\s*([A-Za-z0-9\-]+)/i);
          if (matchNum) origDocNum = matchNum[1];
        }
        return {
          id: inv.id,
          number: inv.number,
          return_type: 'VENTA',
          date: inv.date,
          status: inv.status || 'posted',
          third_party_id: inv.customer_id,
          warehouse_id: inv.warehouse_id,
          reason_code: 'CALIDAD_DEFECTO',
          reason_notes: inv.notes || '',
          subtotal: inv.subtotal,
          iva_total: inv.iva_total,
          total: inv.payable_total ?? inv.total ?? 0,
          settlement_mode: 'CRUCE_DOC_ORIGINAL',
          tx_id: inv.tx_id,
          inv_movement_id: inv.inv_movement_id,
          lines: mappedLines,
          origin_source: 'INVOICE_NC',
          expand: {
            third_party_id: inv.expand?.customer_id,
            warehouse_id: inv.expand?.warehouse_id,
            invoice_id: { number: origDocNum, id: inv.parent_invoice_id },
          }
        };
      } catch (err2) {
        // Buscar en purchase_invoices
        const pur = await pb.get('purchase_invoices', id, {
          expand: 'supplier_id,warehouse_id,tx_type_id',
        });
        const purLines = await this.getPurchaseInvoiceLines(id);
        const mappedLines = purLines.map((l: any) => ({
          product_id: l.product_id,
          qty_returned: l.qty,
          unit_price: l.unit_price,
          subtotal: l.subtotal,
          total: l.total,
          physical_condition: 'BUENO_REINGRESABLE',
          expand: { product_id: l.expand?.product_id },
        }));
        return {
          id: pur.id,
          number: pur.number,
          return_type: 'COMPRA',
          date: pur.date,
          status: pur.status || 'posted',
          third_party_id: pur.supplier_id,
          warehouse_id: pur.warehouse_id,
          reason_code: 'CALIDAD_DEFECTO',
          reason_notes: pur.notes || '',
          subtotal: pur.subtotal,
          iva_total: pur.iva_total,
          total: pur.payable_total ?? pur.total ?? 0,
          settlement_mode: 'CRUCE_DOC_ORIGINAL',
          tx_id: pur.tx_id,
          inv_movement_id: pur.inv_movement_id,
          lines: mappedLines,
          origin_source: 'PURCHASE_NC',
          expand: {
            third_party_id: pur.expand?.supplier_id,
            warehouse_id: pur.expand?.warehouse_id,
            purchase_invoice_id: { number: pur.supplier_ref || 'Compra Proveedor' },
          }
        };
      }
    }
  },

  async getNextReturnNumber(returnType: 'VENTA' | 'COMPRA' = 'VENTA') {
    const prefix = returnType === 'VENTA' ? 'DEV-V' : 'DEV-C';
    try {
      const last = await pb.list('merchandise_returns', {
        filter: `number ~ "${prefix}"`,
        sort: '-number',
        perPage: 1,
      });
      if (last.items.length) {
        const match = String(last.items[0].number || '').match(/(\d+)$/);
        if (match) {
          const nextVal = parseInt(match[1], 10) + 1;
          return `${prefix}-${String(nextVal).padStart(5, '0')}`;
        }
      }
    } catch (_) { }
    return `${prefix}-00001`;
  },

  async getReturnableInvoiceLines(type: 'VENTA' | 'COMPRA', invoiceId: string) {
    if (type === 'VENTA') {
      const inv = await pb.get('invoices', invoiceId, { expand: 'customer_id,warehouse_id' });
      const lines = await this.getInvoiceLines(invoiceId);
      const prevReturns = await pb.listAll('merchandise_returns', {
        filter: `invoice_id="${pb.escapeFilterValue(invoiceId)}" && status!="voided"`,
      });
      const returnedByProduct: Record<string, number> = {};
      for (const pr of prevReturns) {
        const prLines = await pb.listAll('merchandise_return_lines', { filter: `return_id="${pr.id}"` });
        prLines.forEach((prl: any) => {
          const k = prl.product_id || prl.account_id || '';
          returnedByProduct[k] = (returnedByProduct[k] || 0) + Number(prl.qty_returned || 0);
        });
      }
      return {
        invoice: inv,
        lines: lines.map((l: any) => {
          const k = l.product_id || l.account_id || '';
          const prevQty = returnedByProduct[k] || 0;
          const maxQty = Math.max(0, Number(l.qty || 0) - prevQty);
          return {
            ...l,
            qty_previously_returned: prevQty,
            qty_available_to_return: maxQty,
          };
        }),
      };
    } else {
      const pur = await pb.get('purchase_invoices', invoiceId, { expand: 'supplier_id,warehouse_id' });
      const lines = await this.getPurchaseInvoiceLines(invoiceId);
      const prevReturns = await pb.listAll('merchandise_returns', {
        filter: `purchase_invoice_id="${pb.escapeFilterValue(invoiceId)}" && status!="voided"`,
      });
      const returnedByProduct: Record<string, number> = {};
      for (const pr of prevReturns) {
        const prLines = await pb.listAll('merchandise_return_lines', { filter: `return_id="${pr.id}"` });
        prLines.forEach((prl: any) => {
          const k = prl.product_id || prl.account_id || '';
          returnedByProduct[k] = (returnedByProduct[k] || 0) + Number(prl.qty_returned || 0);
        });
      }
      return {
        invoice: pur,
        lines: lines.map((l: any) => {
          const k = l.product_id || l.account_id || '';
          const prevQty = returnedByProduct[k] || 0;
          const maxQty = Math.max(0, Number(l.qty || 0) - prevQty);
          return {
            ...l,
            qty_previously_returned: prevQty,
            qty_available_to_return: maxQty,
          };
        }),
      };
    }
  },

  async createMerchandiseReturn(data: any, lines: any[]) {
    if (!data.number) {
      data.number = await this.getNextReturnNumber(data.return_type || 'VENTA');
    }
    const rec = await pb.create('merchandise_returns', data);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      await pb.create('merchandise_return_lines', {
        return_id: rec.id,
        line_order: i + 1,
        ...line,
      });
    }
    await this.logAudit('CREATE', 'Devoluciones', rec.id, `Devolución ${rec.number} (${rec.return_type}) registrada en borrador.`);
    return rec;
  },

  async updateMerchandiseReturn(id: string, data: any, lines?: any[]) {
    const rec = await pb.update('merchandise_returns', id, data);
    if (Array.isArray(lines)) {
      const existing = await pb.listAll('merchandise_return_lines', { filter: `return_id="${pb.escapeFilterValue(id)}"` });
      for (const ex of existing) {
        await pb.delete('merchandise_return_lines', ex.id);
      }
      for (let i = 0; i < lines.length; i++) {
        await pb.create('merchandise_return_lines', {
          return_id: id,
          line_order: i + 1,
          ...lines[i],
        });
      }
    }
    await this.logAudit('UPDATE', 'Devoluciones', id, `Devolución ${rec.number} actualizada.`);
    return rec;
  },

  async postMerchandiseReturn(returnId: string) {
    const ret = await this.getMerchandiseReturn(returnId);
    if (ret.status === 'posted') throw new Error('Esta devolución ya fue contabilizada.');
    if (ret.status === 'voided') throw new Error('Esta devolución se encuentra anulada.');
    if (!ret.lines || !ret.lines.length) throw new Error('La devolución no contiene líneas de productos.');

    const dp = typeof (window as any).getDecimalPlaces === 'function' ? (window as any).getDecimalPlaces() : 2;
    const rDec = (v: any) => typeof (window as any).roundDecimals === 'function' ? (window as any).roundDecimals(v, dp) : Math.round((Number(v || 0) + Number.EPSILON) * Math.pow(10, dp)) / Math.pow(10, dp);

    let returnsConfig: any = {};
    try {
      const rawCfg = await this.getSetting('returns_settings_v1');
      if (rawCfg) returnsConfig = JSON.parse(rawCfg);
    } catch (_) { }
    let salesConfig: any = {};
    try {
      const rawSalesCfg = await this.getSetting('sales_settings_v2');
      if (rawSalesCfg) salesConfig = JSON.parse(rawSalesCfg);
    } catch (_) { }

    const retAccCfg = returnsConfig.accounting || returnsConfig || {};
    const salesRefundPolicy = salesConfig.refund_policy || {};
    const salesAccCfg = salesConfig.accounting?.accounts || {};

    const isSale = ret.return_type === 'VENTA';
    const docLabel = isSale ? 'Devolución de Venta' : 'Devolución a Proveedor';
    const products = await this.getProducts({ activeOnly: false });

    const findAccByCode = async (code: string) => {
      const key = String(code || '').trim();
      if (!key) throw new Error('Código de cuenta requerido.');
      const res = await pb.list('accounts', { filter: `code="${pb.escapeFilterValue(key)}"`, perPage: 1 });
      if (!res.items.length) throw new Error(`Cuenta ${key} no encontrada.`);
      return res.items[0];
    };

    const txLines: any[] = [];
    const buildTxLine = async ({ accountId, thirdPartyId = null, debit = 0, credit = 0, description = '', crossDocRef = '' }: any) => {
      let accRec = accountId;
      if (typeof accountId === 'string' && accountId.length < 15 && !accountId.includes('-')) {
        accRec = await findAccByCode(accountId);
      } else if (typeof accountId === 'string') {
        accRec = await pb.get('accounts', accountId);
      }
      return {
        account_id: accRec.id,
        third_party_id: thirdPartyId || ret.third_party_id || null,
        debit: rDec(debit),
        credit: rDec(credit),
        description,
        line_order: txLines.length + 1,
        cross_doc_ref: crossDocRef || ret.number,
        cross_doc_date: ret.date,
        due_date: ret.date,
      };
    };

    let effectiveTxTypeId = '';
    if (isSale && salesRefundPolicy.default_tx_type_id) {
      effectiveTxTypeId = salesRefundPolicy.default_tx_type_id;
    }
    if (!effectiveTxTypeId) {
      let txTypeCode = isSale ? 'NC' : 'NDS';
      let txTypeRes = await pb.list('transaction_types', { filter: `active=true && code="${txTypeCode}"`, perPage: 1 });
      if (!txTypeRes.items.length && !isSale) {
        txTypeRes = await pb.list('transaction_types', { filter: `active=true && (code="CM" || code="NC" || code="AJ")`, perPage: 1 });
      }
      if (!txTypeRes.items.length) {
        txTypeRes = await pb.list('transaction_types', { filter: `active=true`, perPage: 1 });
      }
      effectiveTxTypeId = txTypeRes.items[0]?.id;
    }

    const crossRef = ret.settlement_mode === 'CRUCE_DOC_ORIGINAL'
      ? (ret.expand?.invoice_id?.number || ret.expand?.purchase_invoice_id?.number || ret.number)
      : ret.number;

    if (isSale) {
      // 1. Débito a Devoluciones en Ventas (417505)
      const salesRefundCode = retAccCfg.refund_sale_code || salesRefundPolicy.refund_account_code || salesAccCfg.refund_code || '417505';
      const refAcc = await findAccByCode(salesRefundCode);
      txLines.push(await buildTxLine({
        accountId: refAcc.id,
        thirdPartyId: ret.third_party_id,
        debit: ret.subtotal,
        credit: 0,
        description: `Devolución en ventas ${ret.number}${ret.expand?.invoice_id?.number ? ' s/Fac ' + ret.expand.invoice_id.number : ''}`,
        crossDocRef: crossRef,
      }));

      // 2. Débito a IVA Reversado (240805)
      if (ret.iva_total > 0) {
        const ivaAcc = await findAccByCode(retAccCfg.iva_sale_code || '240805');
        txLines.push(await buildTxLine({
          accountId: ivaAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: ret.iva_total,
          credit: 0,
          description: `IVA reversado por devolución ${ret.number}`,
          crossDocRef: crossRef,
        }));
      }

      // 2B. Débito a INC / Bolsas / ICUI reversados si aplica
      const retTaxMatch = String(ret.reason_notes || '').match(/\[RET_TAX_META:(.*?)\]/);
      if (retTaxMatch && retTaxMatch[1]) {
        try {
          const rtm = JSON.parse(retTaxMatch[1]);
          const revOtherTaxes = [
            { amt: rDec(rtm.incSum || 0), codes: ['249505', '249501', '240805'], label: 'INC reversado' },
            { amt: rDec(rtm.bagSum || 0), codes: ['249510', '249505', '240805'], label: 'Imp. Bolsas reversado' },
            { amt: rDec(rtm.otherTaxSum || 0), codes: ['249515', '249505', '240805'], label: 'ICUI/IBUA reversado' },
          ];
          for (const ot of revOtherTaxes) {
            if (ot.amt > 0) {
              let otAcc = null;
              for (const c of ot.codes) {
                try { otAcc = await findAccByCode(c); if (otAcc) break; } catch (_) {}
              }
              if (otAcc) {
                txLines.push(await buildTxLine({
                  accountId: otAcc.id,
                  thirdPartyId: ret.third_party_id,
                  debit: ot.amt,
                  credit: 0,
                  description: `${ot.label} por devolución ${ret.number}`,
                  crossDocRef: crossRef,
                }));
              }
            }
          }
        } catch (_) {}
      }

      // 3. Crédito a Retenciones reversadas
      if (ret.ret_total > 0) {
        const retAcc = await findAccByCode('135515');
        txLines.push(await buildTxLine({
          accountId: retAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: 0,
          credit: ret.ret_total,
          description: `Reversión retención a favor por devolución ${ret.number}`,
          crossDocRef: crossRef,
        }));
      }

      // 4. Contrapartida Financiera (Crédito a Cartera / Anticipo / Caja)
      if (ret.settlement_mode === 'SALDO_A_FAVOR') {
        const antAcc = await findAccByCode(retAccCfg.advance_customer_code || '280505');
        txLines.push(await buildTxLine({
          accountId: antAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: 0,
          credit: ret.total,
          description: `Saldo a favor generado por devolución ${ret.number}`,
          crossDocRef: ret.number,
        }));
      } else if (ret.settlement_mode === 'REEMBOLSO_INMEDIATO') {
        const cashAcc = await findAccByCode(retAccCfg.cash_code || salesAccCfg.cash_code || '110505');
        txLines.push(await buildTxLine({
          accountId: cashAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: 0,
          credit: ret.total,
          description: `Reembolso de caja por devolución ${ret.number}`,
          crossDocRef: ret.number,
        }));
      } else {
        const cxcAcc = await findAccByCode(retAccCfg.cxc_code || salesAccCfg.receivable_code || '130505');
        txLines.push(await buildTxLine({
          accountId: cxcAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: 0,
          credit: ret.total,
          description: `Abono/Cruce CxC por devolución ${ret.number}`,
          crossDocRef: crossRef,
        }));
      }

      // 5. Costo de Ventas e Inventario
      let totalRestockCost = 0;
      let totalLossCost = 0;
      for (const line of ret.lines) {
        const prod = products.find(p => p.id === line.product_id);
        if (!prod || prod.type !== 'BIEN') continue;
        const lineCost = rDec(Number(line.unit_cost || prod.cost_price || 0) * Number(line.qty_returned || 0));
        if (line.physical_condition === 'AVERIA_PERDIDA') {
          totalLossCost = rDec(totalLossCost + lineCost);
        } else {
          totalRestockCost = rDec(totalRestockCost + lineCost);
        }
      }

      if (totalRestockCost > 0) {
        const cogsAcc = await findAccByCode(returnsConfig.cogs_code || '613505');
        const invAcc = await findAccByCode(returnsConfig.inventory_code || '143505');
        txLines.push(await buildTxLine({
          accountId: invAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: totalRestockCost,
          credit: 0,
          description: `Reingreso inventario por devolución ${ret.number}`,
          crossDocRef: ret.number,
        }));
        txLines.push(await buildTxLine({
          accountId: cogsAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: 0,
          credit: totalRestockCost,
          description: `Reversión costo de ventas por devolución ${ret.number}`,
          crossDocRef: ret.number,
        }));
      }

      if (totalLossCost > 0) {
        const lossAcc = await findAccByCode(returnsConfig.loss_code || '531520');
        const cogsAcc = await findAccByCode(returnsConfig.cogs_code || '613505');
        txLines.push(await buildTxLine({
          accountId: lossAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: totalLossCost,
          credit: 0,
          description: `Gasto pérdida/avería por devolución ${ret.number}`,
          crossDocRef: ret.number,
        }));
        txLines.push(await buildTxLine({
          accountId: cogsAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: 0,
          credit: totalLossCost,
          description: `Reversión costo de ventas por mercancía dañada ${ret.number}`,
          crossDocRef: ret.number,
        }));
      }
    } else {
      // COMPRAS: Devolución a Proveedor
      const purRefundCode = returnsConfig.refund_purchase_code || '622505';
      const refAcc = await findAccByCode(purRefundCode);
      txLines.push(await buildTxLine({
        accountId: refAcc.id,
        thirdPartyId: ret.third_party_id,
        debit: 0,
        credit: ret.subtotal,
        description: `Devolución a proveedor ${ret.number}${ret.expand?.purchase_invoice_id?.number ? ' s/Compra ' + ret.expand.purchase_invoice_id.number : ''}`,
        crossDocRef: crossRef,
      }));

      if (ret.iva_total > 0) {
        const ivaAcc = await findAccByCode(returnsConfig.iva_purchase_code || '240810');
        txLines.push(await buildTxLine({
          accountId: ivaAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: 0,
          credit: ret.iva_total,
          description: `IVA descontable reversado por devolución compra ${ret.number}`,
          crossDocRef: crossRef,
        }));
      }

      if (ret.ret_total > 0) {
        const retAcc = await findAccByCode('236540');
        txLines.push(await buildTxLine({
          accountId: retAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: ret.ret_total,
          credit: 0,
          description: `Reversión retención practicada al proveedor ${ret.number}`,
          crossDocRef: crossRef,
        }));
      }

      if (ret.settlement_mode === 'SALDO_A_FAVOR') {
        const antAcc = await findAccByCode(returnsConfig.advance_supplier_code || '133005');
        txLines.push(await buildTxLine({
          accountId: antAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: ret.total,
          credit: 0,
          description: `Anticipo/Saldo a favor con proveedor por devolución ${ret.number}`,
          crossDocRef: ret.number,
        }));
      } else {
        const cxpAcc = await findAccByCode(returnsConfig.cxp_code || '220505');
        txLines.push(await buildTxLine({
          accountId: cxpAcc.id,
          thirdPartyId: ret.third_party_id,
          debit: ret.total,
          credit: 0,
          description: `Rebaja CxP a proveedor por devolución ${ret.number}`,
          crossDocRef: crossRef,
        }));
      }
    }

    const txPayload: any = {
      tx_type_id: effectiveTxTypeId,
      number: ret.number,
      date: ret.date,
      description: `${docLabel} ${ret.number} - ${ret.expand?.third_party_id?.name || ''}`,
      third_party_id: ret.third_party_id,
      payment_days: 0,
      cross_enabled: true,
      cross_type: isSale ? 'invoices' : 'purchase_invoices',
      cross_number: crossRef,
      cross_amount: ret.total,
      cross_purpose: 'Devolución',
      status: 'active',
      branch_id: ret.branch_id || null,
    };
    const txCreated = await this.createTransaction(txPayload, txLines);

    let invMovId = null;
    const invLinesToMove: any[] = [];
    for (const l of ret.lines) {
      const prod = products.find(p => p.id === l.product_id);
      if (!prod || prod.type !== 'BIEN') continue;
      if (isSale && l.physical_condition === 'AVERIA_PERDIDA') continue;
      invLinesToMove.push({
        product_id: l.product_id,
        qty: Number(l.qty_returned || 0),
        unit_cost: Number(l.unit_cost || prod.cost_price || 0),
        subtotal: rDec(Number(l.qty_returned || 0) * Number(l.unit_cost || prod.cost_price || 0)),
      });
    }

    if (invLinesToMove.length > 0) {
      const movType = isSale ? 'ENTRADA' : 'SALIDA';
      const targetWh = ret.warehouse_id;
      const movNumber = await this.getNextInventoryMovementNumber(ret.date, movType);
      const movCreated = await pb.create('inventory_movements', {
        number: movNumber,
        mov_type: movType,
        date: ret.date,
        warehouse_id: targetWh,
        third_party_id: ret.third_party_id,
        notes: `${docLabel} ${ret.number}`,
        status: 'draft',
        tx_id: txCreated.id,
        branch_id: ret.branch_id || null,
      });
      for (let i = 0; i < invLinesToMove.length; i++) {
        await pb.create('inventory_movement_lines', {
          movement_id: movCreated.id,
          line_order: i + 1,
          ...invLinesToMove[i],
        });
      }
      await this.applyInventoryMovement(movCreated.id);
      invMovId = movCreated.id;
    }

    await pb.update('merchandise_returns', returnId, {
      status: 'posted',
      tx_id: txCreated.id,
      inv_movement_id: invMovId,
    });

    await this.logAudit('POST', 'Devoluciones', returnId, `${docLabel} ${ret.number} contabilizada exitosamente con Kardex y asiento contable.`);
    return { success: true, txId: txCreated.id, invMovementId: invMovId };
  },

  async voidMerchandiseReturn(returnId: string, reason: string) {
    const ret = await this.getMerchandiseReturn(returnId);
    if (ret.status === 'voided') throw new Error('Esta devolución ya se encuentra anulada.');
    if (ret.status === 'posted') {
      if (ret.inv_movement_id) {
        try {
          await this.revertInventoryMovement(ret.inv_movement_id);
        } catch (e: any) {
          console.warn('Error revirtiendo inventario:', e.message);
        }
      }
      if (ret.tx_id) {
        try {
          await this.voidTransaction(ret.tx_id, reason || 'Anulación de devolución');
        } catch (e: any) {
          console.warn('Error anulando transacción contable:', e.message);
        }
      }
    }
    await pb.update('merchandise_returns', returnId, {
      status: 'voided',
      reason_notes: `${ret.reason_notes || ''}\n[ANULADA]: ${reason || 'Sin motivo'}`.trim(),
    });
    await this.logAudit('VOID', 'Devoluciones', returnId, `Devolución ${ret.number} anulada.`);
    return { success: true };
  },
};

// --- VITE MIGRATION GLOBALS ---
(window as any).pb = pb;
(window as any).API = API;
(window as any).PB_URL = (window as any).PB_URL || window.location.origin;

export { API, pb };
