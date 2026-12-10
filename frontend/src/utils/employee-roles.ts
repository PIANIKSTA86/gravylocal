/**
 * GRAVY v2.0 — employee-roles.ts
 * Catálogo centralizado y utilidades de filtrado para roles operativos de empleados (third_parties).
 */

export type EmployeeRole =
  | 'VENDEDOR'
  | 'CAJERO'
  | 'CONDUCTOR'
  | 'ESTILISTA'
  | 'OPERATIVO'
  | 'ADMINISTRATIVO';

export interface EmployeeRoleMeta {
  id: EmployeeRole;
  label: string;
  shortLabel: string;
  icon: string;
  badgeClass: string;
}

export const EMPLOYEE_ROLES: EmployeeRoleMeta[] = [
  {
    id: 'VENDEDOR',
    label: 'Vendedor / Asesor Comercial',
    shortLabel: 'Vendedor',
    icon: 'fa-briefcase',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 'CAJERO',
    label: 'Cajero POS',
    shortLabel: 'Cajero',
    icon: 'fa-cash-register',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'CONDUCTOR',
    label: 'Conductor / Repartidor',
    shortLabel: 'Conductor',
    icon: 'fa-truck',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    id: 'ESTILISTA',
    label: 'Estilista / Profesional Spa',
    shortLabel: 'Estilista',
    icon: 'fa-scissors',
    badgeClass: 'bg-pink-50 text-pink-700 border-pink-200',
  },
  {
    id: 'OPERATIVO',
    label: 'Operativo / Bodega / Planta',
    shortLabel: 'Operativo',
    icon: 'fa-helmet-safety',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
  },
  {
    id: 'ADMINISTRATIVO',
    label: 'Administrativo / Contable',
    shortLabel: 'Administrativo',
    icon: 'fa-building-user',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
];

export const EMPLOYEE_ROLE_MAP: Record<string, EmployeeRoleMeta> = Object.fromEntries(
  EMPLOYEE_ROLES.map((r) => [r.id, r])
);

/** Normaliza el campo employee_roles (array, string JSON o string simple) a un arreglo de roles. */
export function parseEmployeeRoles(tp: any): EmployeeRole[] {
  if (!tp) return [];
  const raw = tp.employee_roles;
  if (Array.isArray(raw)) {
    return raw.map((x) => String(x || '').trim().toUpperCase()).filter(Boolean) as EmployeeRole[];
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((x) => String(x || '').trim().toUpperCase()).filter(Boolean) as EmployeeRole[];
        }
      } catch {
        return [];
      }
    }
    return [trimmed.toUpperCase() as EmployeeRole];
  }
  return [];
}

/** Verifica si un tercero EMPLEADO posee al menos uno de los roles operativos indicados. */
export function hasEmployeeRole(tp: any, roles: EmployeeRole | EmployeeRole[]): boolean {
  if (!tp || tp.type !== 'EMPLEADO') return false;
  const assigned = parseEmployeeRoles(tp);
  if (!assigned.length) return false;
  const targets = Array.isArray(roles) ? roles : [roles];
  return targets.some((t) => assigned.includes(t));
}

/** Filtra una lista de terceros dejando únicamente empleados activos con alguno de los roles indicados. */
export function filterEmployeesByRole<T = any>(list: T[], roles: EmployeeRole | EmployeeRole[]): T[] {
  if (!Array.isArray(list)) return [];
  return list.filter((item: any) => item && item.active !== false && hasEmployeeRole(item, roles));
}

/** Construye un filtro PocketBase para consultar empleados activos con alguno de los roles dados. */
export function pbEmployeeRoleFilter(roles: EmployeeRole | EmployeeRole[]): string {
  const targets = Array.isArray(roles) ? roles : [roles];
  const roleExpr = targets.map((r) => `employee_roles ~ "${r}"`).join(' || ');
  return `type="EMPLEADO" && active=true && (${roleExpr})`;
}

/** Renderiza badges HTML compactos de los roles operativos de un empleado. */
export function renderEmployeeRoleBadges(tp: any): string {
  if (!tp || tp.type !== 'EMPLEADO') return '';
  const roles = parseEmployeeRoles(tp);
  if (!roles.length) {
    return `<span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-500 border border-slate-200 mt-1">Sin rol operativo</span>`;
  }
  return `<div class="flex flex-wrap gap-1 mt-1">${roles
    .map((r) => {
      const meta = EMPLOYEE_ROLE_MAP[r];
      const cls = meta?.badgeClass || 'bg-slate-100 text-slate-700 border-slate-200';
      const lbl = meta?.shortLabel || r;
      return `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold border ${cls}">${lbl}</span>`;
    })
    .join('')}</div>`;
}

const NOMINA_GROUPS_KEY = 'payroll_accounting_config_v1_employee_groups';
const NOMINA_RULES_KEY = 'payroll_accounting_config_v1_employee_rules';
const NOMINA_CHUNK_MAX = 4000;

async function _readChunkedSetting(pb: any, baseKey: string, fallback: any) {
  try {
    const safePrefix = pb.escapeFilterValue(`${baseKey}_part_`);
    const chunkRes = await pb.list('settings', { perPage: 200, page: 1, filter: `key~"${safePrefix}"` });
    const chunkRows = (chunkRes?.items || [])
      .filter((r: any) => String(r.key || '').startsWith(`${baseKey}_part_`))
      .sort((a: any, b: any) => String(a.key || '').localeCompare(String(b.key || '')));
    if (chunkRows.length) {
      const merged = chunkRows.map((r: any) => String(r.value || '')).join('');
      return JSON.parse(merged || 'null') ?? fallback;
    }
    const safeKey = pb.escapeFilterValue(baseKey);
    const res = await pb.list('settings', { perPage: 1, page: 1, filter: `key="${safeKey}"` });
    const found = res?.items?.[0];
    return found?.value ? JSON.parse(found.value) : fallback;
  } catch {
    return fallback;
  }
}

async function _upsertSetting(pb: any, key: string, value: string) {
  const safeKey = pb.escapeFilterValue(key);
  const existing = await pb.list('settings', { perPage: 1, page: 1, filter: `key="${safeKey}"` });
  const found = existing?.items?.[0] || null;
  if (found?.id) {
    return pb.update('settings', found.id, { value });
  }
  return pb.create('settings', { key, value });
}

async function _writeChunkedSetting(pb: any, baseKey: string, data: any) {
  const text = JSON.stringify(data);
  const chunkPrefix = `${baseKey}_part_`;
  const safePrefix = pb.escapeFilterValue(chunkPrefix);
  const existingChunksRes = await pb.list('settings', { perPage: 200, page: 1, filter: `key~"${safePrefix}"` });
  const existingChunkRows = (existingChunksRes?.items || []).filter((r: any) =>
    String(r.key || '').startsWith(chunkPrefix)
  );

  if (text.length <= NOMINA_CHUNK_MAX) {
    await _upsertSetting(pb, baseKey, text);
    for (const row of existingChunkRows) {
      await pb.delete('settings', row.id).catch(() => {});
    }
    return;
  }

  const chunks: string[] = [];
  for (let i = 0; i < text.length; i += NOMINA_CHUNK_MAX) {
    chunks.push(text.slice(i, i + NOMINA_CHUNK_MAX));
  }
  for (let i = 0; i < chunks.length; i++) {
    const key = `${baseKey}_part_${String(i + 1).padStart(3, '0')}`;
    await _upsertSetting(pb, key, chunks[i]);
  }
  for (let i = chunks.length; i < existingChunkRows.length; i++) {
    const staleKey = `${baseKey}_part_${String(i + 1).padStart(3, '0')}`;
    const safe = pb.escapeFilterValue(staleKey);
    const res = await pb.list('settings', { perPage: 1, page: 1, filter: `key="${safe}"` });
    if (res?.items?.[0]?.id) await pb.delete('settings', res.items[0].id).catch(() => {});
  }
  const safeBase = pb.escapeFilterValue(baseKey);
  const baseRes = await pb.list('settings', { perPage: 1, page: 1, filter: `key="${safeBase}"` });
  if (baseRes?.items?.[0]?.id) await pb.delete('settings', baseRes.items[0].id).catch(() => {});
}

/** Obtiene los grupos de nómina configurados en payroll_accounting_config_v1_employee_groups. */
export async function fetchNominaEmployeeGroups(pb: any): Promise<Array<{ id: string; name: string }>> {
  const groups = await _readChunkedSetting(pb, NOMINA_GROUPS_KEY, []);
  return Array.isArray(groups) ? groups.filter((g: any) => g && g.id && g.name) : [];
}

/** Sincroniza cargo (position) y grupo de nómina (group_id) desde Terceros hacia Nómina. */
export async function syncEmployeeProfileToNomina(
  pb: any,
  employeeId: string,
  jobTitle: string,
  payrollGroup: string
): Promise<void> {
  if (!pb || !employeeId) return;
  try {
    const rules = await _readChunkedSetting(pb, NOMINA_RULES_KEY, []);
    const list = Array.isArray(rules) ? rules.slice() : [];
    const idx = list.findIndex((r: any) => r && r.employee_id === employeeId);
    const cleanTitle = String(jobTitle || '').trim();
    const cleanGroup = String(payrollGroup || '').trim();

    if (idx >= 0) {
      const current = { ...list[idx] };
      if (cleanTitle) current.position = cleanTitle;
      else delete current.position;
      if (cleanGroup) current.group_id = cleanGroup;
      else delete current.group_id;
      list[idx] = current;
    } else if (cleanTitle || cleanGroup) {
      const entry: any = { employee_id: employeeId };
      if (cleanTitle) entry.position = cleanTitle;
      if (cleanGroup) entry.group_id = cleanGroup;
      list.push(entry);
    } else {
      return;
    }

    await _writeChunkedSetting(pb, NOMINA_RULES_KEY, list);
  } catch (err) {
    console.warn('[GRAVY] No se pudo sincronizar perfil laboral hacia Nómina:', err);
  }
}
