/**
 * Constantes y utilidades compartidas del Módulo de Importaciones.
 */

export interface ImportStatusDetail {
  label: string;
  badge: string;
}

export const IMPORT_STATUS: Record<string, ImportStatusDetail> = {
  planeacion:      { label: 'Planeación',           badge: 'badge-gray' },
  transito:        { label: 'En Tránsito',          badge: 'badge-blue' },
  nacionalizacion: { label: 'Nacionalización',      badge: 'badge-orange' },
  recibido:        { label: 'Recibido (Finalizado)', badge: 'badge-green' },
  anulado:         { label: 'Anulado',              badge: 'badge-red' },
};

export const INCOTERMS = ['FOB', 'CIF', 'EXW', 'CFR', 'CIP', 'CPT', 'DAP', 'DPU', 'DDP', 'FAS', 'FCA'];
export const CURRENCIES = ['USD', 'COP', 'EUR', 'CNY'];
export const TRANSPORTS = [
  { value: 'maritimo', label: '⚓ Marítimo' },
  { value: 'aereo', label: '✈️ Aéreo' },
  { value: 'terrestre', label: '🚛 Terrestre' },
  { value: 'courier', label: '📦 Courier' }
];

export interface ContainerTypeMeta {
  code: string;
  label: string;
  cbmCapacity: number;
  teu: number;
}

export interface ContainerPlanItem {
  type: string;
  qty: number;
}

export const CONTAINER_TYPES: ContainerTypeMeta[] = [
  { code: '20GP',   label: "20' Estándar (20GP)",      cbmCapacity: 33, teu: 1 },
  { code: '40GP',   label: "40' Estándar (40GP)",      cbmCapacity: 67, teu: 2 },
  { code: '40HC',   label: "40' High Cube (40HC)",     cbmCapacity: 76, teu: 2 },
  { code: '40REEF', label: "40' Refrigerado (40RF)",   cbmCapacity: 58, teu: 2 },
  { code: 'LCL',    label: 'Carga Suelta (LCL)',       cbmCapacity: 0,  teu: 0 },
  { code: 'AIR',    label: 'Carga Aérea / ULD',        cbmCapacity: 0,  teu: 0 },
];

export const DIAN_UNITS_MAP: Record<string, string> = {
  '94':  'Und',
  'NIU': 'Und',
  'UND': 'Und',
  'UN':  'Und',
  'PCS': 'Pza',
  'PZ':  'Pza',
  'KGM': 'Kg',
  'GRM': 'g',
  'MTR': 'm',
  'MTK': 'Mt2',
  'M2':  'Mt2',
  'MTQ': 'Mt3',
  'M3':  'Mt3',
  'CMT': 'cm',
  'CMK': 'cm2',
  'CMQ': 'cm3',
  'MMT': 'mm',
  'LTR': 'Lt',
  'MLT': 'ml',
  'LBR': 'Lb',
  'ONZ': 'Oz',
  'TNE': 'Ton',
  'WSD': 'Serv',
  'BX':  'Cj',
  'CJ':  'Cj',
  'PK':  'Paq',
  'PAQ': 'Paq',
  'SET': 'Set',
  'DZN': 'Doc',
  'FOT': 'Pie',
  'FTK': 'Pie2',
  'FTQ': 'Pie3',
  'INH': 'Pulg',
  'BO':  'Bot',
  'JR':  'Tarro',
  'Z3':  'Brl',
  'GL':  'Gal',
  'GN':  'Gal'
};

export function formatUnitOfMeasure(code: string): string {
  if (!code) return 'Und';
  const clean = String(code).trim().toUpperCase();
  return DIAN_UNITS_MAP[clean] || (clean === 'UND' ? 'Und' : code);
}

export function parseCOPText(text: string | null | undefined): number {
  if (!text) return 0;
  const clean = text.replace(/[^0-9,\.-]/g, '').trim();
  if (clean.includes(',') && clean.includes('.')) {
    return parseFloat(clean.replace(/\./g, '').replace(',', '.')) || 0;
  }
  if (clean.includes(',')) {
    return parseFloat(clean.replace(',', '.')) || 0;
  }
  return parseFloat(clean) || 0;
}

export const IMPORT_CONCEPTS_META: Record<string, { label: string; puc: string; name: string; icon: string; iconColor: string; iconBg: string }> = {
  fob: { label: '1. FOB Mercancía', puc: '220505', name: 'Proveedores del Exterior', icon: 'fas fa-ship', iconColor: 'text-indigo-600', iconBg: 'bg-indigo-50' },
  freight: { label: '2. Flete Internacional', puc: '233545', name: 'Costos y Gastos Fletes', icon: 'fas fa-plane-departure', iconColor: 'text-sky-600', iconBg: 'bg-sky-50' },
  insurance: { label: '3. Seguro Internacional', puc: '233555', name: 'Seguros y Pólizas Int.', icon: 'fas fa-shield-alt', iconColor: 'text-amber-600', iconBg: 'bg-amber-50' },
  customs: { label: '4. Aduana / DIAN / SIA', puc: '233595', name: 'Agenciamiento Aduanero y Aranceles', icon: 'fas fa-building-columns', iconColor: 'text-purple-600', iconBg: 'bg-purple-50' },
  local_carrier: { label: '5. Transporte Local', puc: '233545', name: 'Acarreos y Fletes Terrestres Locales', icon: 'fas fa-truck', iconColor: 'text-emerald-600', iconBg: 'bg-emerald-50' },
  local_other: { label: '6. Otros Gastos Portuarios', puc: '233595', name: 'Gastos Portuarios y Bodegaje', icon: 'fas fa-box', iconColor: 'text-orange-600', iconBg: 'bg-orange-50' },
  bank_fees: { label: '7. Gastos Bancarios / Comisiones', puc: '530515', name: 'Comisiones y Gastos Bancarios Int.', icon: 'fas fa-landmark', iconColor: 'text-rose-600', iconBg: 'bg-rose-50' },
  capitalization: { label: '8. Cierre y Capitalización a Bodega', puc: '143501', name: 'Mercancías no Fabricadas por la Empresa', icon: 'fas fa-warehouse', iconColor: 'text-emerald-700', iconBg: 'bg-emerald-100' },
};
